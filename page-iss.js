/* ORBITE — page /wheretheiss : ISS en direct */

const ISS_TRAIL_SPAN = 92 * 60;   // secondes
const ISS_TRAIL_STEP = 180;       // 1 point historique toutes les 3 min
let issTrail = [];                // [{ t, lon, lat }] triés par t

function addTrailPoints(points) {
  const byT = new Map(issTrail.map((p) => [p.t, p]));
  points.forEach((p) => byT.set(p.t, p));
  issTrail = Array.from(byT.values()).sort((a, b) => a.t - b.t);
  const last = issTrail.length ? issTrail[issTrail.length - 1].t : 0;
  issTrail = issTrail.filter((p) => p.t >= last - ISS_TRAIL_SPAN);
  renderTrail();
}

function renderTrail() {
  const el = document.getElementById("iss-trail");
  if (!el) return;
  let d = "";
  issTrail.forEach((p, i) => {
    const x = (p.lon + 180).toFixed(2);
    const y = (90 - p.lat).toFixed(2);
    const jump = i === 0 || Math.abs(p.lon - issTrail[i - 1].lon) > 180; // passage de la ligne de changement de date
    d += (jump ? "M" : "L") + x + "," + y;
  });
  el.setAttribute("d", d);
}

function loadTrailHistory() {
  const now = Math.floor(Date.now() / 1000);
  const stamps = [];
  for (let t = now - ISS_TRAIL_SPAN; t < now; t += ISS_TRAIL_STEP) stamps.push(t);
  const chunks = [];
  for (let i = 0; i < stamps.length; i += 10) chunks.push(stamps.slice(i, i + 10)); // 10 max par requête
  chunks.reduce((chain, chunk) => chain.then(() =>
    fetch("https://api.wheretheiss.at/v1/satellites/25544/positions?units=kilometers&timestamps=" + chunk.join(","))
      .then((res) => { if (!res.ok) throw new Error("positions"); return res.json(); })
      .then((arr) => addTrailPoints(arr.map((o) => ({ t: o.timestamp, lon: o.longitude, lat: o.latitude }))))
      .then(() => new Promise((r) => setTimeout(r, 1100))) // reste sous la limite de requêtes
      .catch(() => {})
  ), Promise.resolve());
}

function updateISS() {
  fetch("https://api.wheretheiss.at/v1/satellites/25544")
    .then((res) => {
      if (!res.ok) throw new Error("Réponse invalide");
      return res.json();
    })
    .then((data) => {
      document.getElementById("iss-lat").textContent = data.latitude.toFixed(2) + "°";
      document.getElementById("iss-lon").textContent = data.longitude.toFixed(2) + "°";
      document.getElementById("iss-alt").textContent = Math.round(data.altitude) + " km";
      document.getElementById("iss-speed").textContent =
        Math.round(data.velocity).toLocaleString("fr-FR") + " km/h";
      document.getElementById("iss-visibility").textContent =
        data.visibility === "daylight" ? "Face éclairée" : "Dans l'ombre de la Terre";
      document.getElementById("iss-updated").textContent = new Date(data.timestamp * 1000).toLocaleTimeString("fr-FR");

      const x = data.longitude + 180;
      const y = 90 - data.latitude;
      const dot = document.getElementById("iss-dot");
      const glow = document.getElementById("iss-dot-glow");
      dot.setAttribute("cx", x);
      dot.setAttribute("cy", y);
      glow.setAttribute("cx", x);
      glow.setAttribute("cy", y);
      addTrailPoints([{ t: data.timestamp, lon: data.longitude, lat: data.latitude }]);
      const eclipsed = data.visibility !== "daylight";
      dot.classList.toggle("eclipsed", eclipsed);
      glow.classList.toggle("eclipsed", eclipsed);

      document.getElementById("iss-error").classList.add("hidden");
    })
    .catch(() => {
      document.getElementById("iss-error").classList.remove("hidden");
    });
}

function initISS() {
  updateISS();
  loadTrailHistory();
  setInterval(() => {
    if (!document.hidden) updateISS();
  }, 5000);
}


initISS();

/* ============================================================
   Orbite — Passages de l'ISS au-dessus d'une ville
   À ajouter à la fin de page-iss.js (après initISS();).
   Ne touche pas au direct existant (carte, statistiques, 5 s).
   Dépendance : satellite.js chargé avant page-iss.js.
   ============================================================ */

const ISS_PASS_MIN_ELEVATION = 10; // degrés au-dessus de l'horizon
const ISS_PASS_DAYS = 3;           // horizon de prédiction
const ISS_PASS_STEP_SECONDS = 30;  // pas de balayage initial
const ISS_PASS_MAX_RESULTS = 10;

function issPassDegToRad(deg) { return deg * Math.PI / 180; }
function issPassRadToDeg(rad) { return rad * 180 / Math.PI; }

function issPassNormalizeAngle(rad) {
  while (rad > Math.PI) rad -= 2 * Math.PI;
  while (rad < -Math.PI) rad += 2 * Math.PI;
  return rad;
}

/* Position approchée du Soleil : ascension droite, déclinaison
   et vecteur unitaire en coordonnées inertielles (ECI).
   Précision largement suffisante pour un verdict de visibilité. */
function issPassSun(date) {
  const julian = date.getTime() / 86400000 + 2440587.5;
  const n = julian - 2451545.0; // jours depuis J2000
  const meanLongitude = issPassDegToRad((280.460 + 0.9856474 * n) % 360);
  const anomaly = issPassDegToRad((357.528 + 0.9856003 * n) % 360);
  const eclipticLongitude = meanLongitude
    + issPassDegToRad(1.915) * Math.sin(anomaly)
    + issPassDegToRad(0.020) * Math.sin(2 * anomaly);
  const obliquity = issPassDegToRad(23.439 - 0.0000004 * n);
  const rightAscension = Math.atan2(
    Math.cos(obliquity) * Math.sin(eclipticLongitude),
    Math.cos(eclipticLongitude)
  );
  const declination = Math.asin(Math.sin(obliquity) * Math.sin(eclipticLongitude));
  return {
    rightAscension: rightAscension,
    declination: declination,
    directionEci: {
      x: Math.cos(declination) * Math.cos(rightAscension),
      y: Math.cos(declination) * Math.sin(rightAscension),
      z: Math.sin(declination)
    }
  };
}

/* Temps sidéral moyen de Greenwich, en radians. */
function issPassGmst(date) {
  const julian = date.getTime() / 86400000 + 2440587.5;
  const centuries = (julian - 2451545.0) / 36525;
  let degrees = 280.46061837
    + 360.98564736629 * (julian - 2451545.0)
    + 0.000387933 * centuries * centuries;
  degrees = ((degrees % 360) + 360) % 360;
  return issPassDegToRad(degrees);
}

/* Hauteur du Soleil au-dessus de l'horizon de l'observateur, en degrés.
   Négative = Soleil couché. -6° = fin du crépuscule civil. */
function issPassSunElevation(date, latitudeDeg, longitudeDeg) {
  const sun = issPassSun(date);
  const gmst = issPassGmst(date);
  const hourAngle = issPassNormalizeAngle(
    gmst + issPassDegToRad(longitudeDeg) - sun.rightAscension
  );
  const latitude = issPassDegToRad(latitudeDeg);
  const sinAltitude = Math.sin(latitude) * Math.sin(sun.declination)
    + Math.cos(latitude) * Math.cos(sun.declination) * Math.cos(hourAngle);
  return issPassRadToDeg(Math.asin(Math.max(-1, Math.min(1, sinAltitude))));
}

/* L'ISS est-elle dans l'ombre de la Terre ? (cylindre d'ombre) */
function issPassIsEclipsed(positionEci, sunDirectionEci) {
  const dot = positionEci.x * sunDirectionEci.x
    + positionEci.y * sunDirectionEci.y
    + positionEci.z * sunDirectionEci.z;
  if (dot >= 0) return false; // côté jour
  const distanceSquared = positionEci.x * positionEci.x
    + positionEci.y * positionEci.y
    + positionEci.z * positionEci.z;
  const perpendicular = Math.sqrt(Math.max(0, distanceSquared - dot * dot));
  return perpendicular < 6371; // rayon terrestre moyen, km
}

function issPassLook(satrec, observerGd, date) {
  const state = satellite.propagate(satrec, date);
  if (!state || !state.position) return null;
  const gmst = satellite.gstime(date);
  const positionEcf = satellite.eciToEcf(state.position, gmst);
  const look = satellite.ecfToLookAngles(observerGd, positionEcf);
  let azimuth = issPassRadToDeg(look.azimuth) % 360;
  if (azimuth < 0) azimuth += 360;
  return {
    date: date,
    elevation: issPassRadToDeg(look.elevation),
    azimuth: azimuth,
    positionEci: state.position
  };
}

function issPassCardinal(azimuthDeg) {
  const names = ['nord', 'nord-est', 'est', 'sud-est', 'sud', 'sud-ouest', 'ouest', 'nord-ouest'];
  return names[Math.round(azimuthDeg / 45) % 8];
}

function issPassVerdict(maxElevation, sunElevation, eclipsed) {
  if (eclipsed) {
    return { label: 'Non visible', detail: "l'ISS sera dans l'ombre de la Terre" };
  }
  if (sunElevation > 0) {
    return { label: 'Non visible', detail: 'il fera encore jour' };
  }
  if (sunElevation > -6) {
    return { label: 'Difficile', detail: 'crépuscule encore clair, station éclairée' };
  }
  if (maxElevation < 20) {
    return { label: 'Difficile', detail: 'passage bas sur l’horizon, station éclairée, ciel sombre' };
  }
  return { label: 'Visible à l’œil nu', detail: 'station éclairée par le Soleil, ciel sombre au sol' };
}

/* Cherche les passages dont le maximum dépasse le seuil.
   Balayage grossier, puis raffinement par dichotomie (début/fin)
   et recherche du maximum (l'élévation est unimodale sur un passage). */
function issPassFind(satrec, place, fromDate) {
  const observerGd = {
    latitude: issPassDegToRad(place.latitude),
    longitude: issPassDegToRad(place.longitude),
    height: (place.elevation || 0) / 1000 // km
  };
  const startMs = (fromDate || new Date()).getTime();
  const endMs = startMs + ISS_PASS_DAYS * 24 * 3600 * 1000;
  const stepMs = ISS_PASS_STEP_SECONDS * 1000;
  const elevationAt = function (ms) {
    const look = issPassLook(satrec, observerGd, new Date(ms));
    return look ? look.elevation : -90;
  };

  const segments = [];
  let current = null;
  let previousMs = startMs;
  let previousElevation = elevationAt(startMs);

  for (let ms = startMs + stepMs; ms <= endMs; ms += stepMs) {
    const elevation = elevationAt(ms);
    const above = elevation >= ISS_PASS_MIN_ELEVATION;
    if (above && !current) {
      current = { beforeMs: previousMs, firstMs: ms, lastMs: ms, afterMs: null };
    } else if (above && current) {
      current.lastMs = ms;
    } else if (!above && current) {
      current.afterMs = ms;
      segments.push(current);
      current = null;
    }
    previousMs = ms;
    previousElevation = elevation;
  }
  if (current) { current.afterMs = endMs; segments.push(current); }
  void previousElevation;

  function refineCrossing(belowMs, aboveMs) {
    let lo = belowMs, hi = aboveMs;
    for (let i = 0; i < 16; i++) {
      const mid = (lo + hi) / 2;
      if (elevationAt(mid) >= ISS_PASS_MIN_ELEVATION) hi = mid; else lo = mid;
    }
    return hi;
  }

  const passes = [];
  for (const segment of segments) {
    const inProgress = segment.beforeMs === startMs
      && elevationAt(startMs) >= ISS_PASS_MIN_ELEVATION;
    const passStartMs = inProgress ? startMs
      : refineCrossing(segment.beforeMs, segment.firstMs);
    const passEndMs = segment.afterMs >= endMs ? endMs
      : refineCrossing(segment.afterMs, segment.lastMs);

    // Maximum d'élévation : recherche ternaire entre début et fin.
    let lo = passStartMs, hi = passEndMs;
    for (let i = 0; i < 28; i++) {
      const m1 = lo + (hi - lo) / 3;
      const m2 = hi - (hi - lo) / 3;
      if (elevationAt(m1) < elevationAt(m2)) lo = m1; else hi = m2;
    }
    const maxMs = (lo + hi) / 2;
    const maxLook = issPassLook(satrec, observerGd, new Date(maxMs));
    if (!maxLook || maxLook.elevation < ISS_PASS_MIN_ELEVATION) continue;

    const sunElevation = issPassSunElevation(new Date(maxMs), place.latitude, place.longitude);
    const eclipsed = issPassIsEclipsed(maxLook.positionEci, issPassSun(new Date(maxMs)).directionEci);
    passes.push({
      start: new Date(passStartMs),
      max: new Date(maxMs),
      end: new Date(passEndMs),
      inProgress: inProgress,
      maxElevation: maxLook.elevation,
      azimuthAtMax: maxLook.azimuth,
      directionAtMax: issPassCardinal(maxLook.azimuth),
      sunElevation: sunElevation,
      eclipsed: eclipsed,
      verdict: issPassVerdict(maxLook.elevation, sunElevation, eclipsed)
    });
    if (passes.length >= ISS_PASS_MAX_RESULTS) break;
  }
  return passes;
}

async function issPassGeocode(city) {
  const url = 'https://geocoding-api.open-meteo.com/v1/search?count=5&language=fr&format=json&name='
    + encodeURIComponent(city);
  const response = await fetch(url);
  if (!response.ok) throw new Error('geocoding');
  const data = await response.json();
  if (!data.results || data.results.length === 0) return null;
  return data.results[0];
}

async function issPassFetchSatrec() {
  const response = await fetch('https://api.wheretheiss.at/v1/satellites/25544/tles');
  if (!response.ok) throw new Error('tle');
  const data = await response.json();
  if (!data.line1 || !data.line2) throw new Error('tle');
  return satellite.twoline2satrec(data.line1, data.line2);
}

function issPassFormatDay(date, timeZone) {
  return new Intl.DateTimeFormat('fr-FR', {
    weekday: 'long', day: 'numeric', month: 'long', timeZone: timeZone
  }).format(date);
}

function issPassFormatTime(date, timeZone) {
  return new Intl.DateTimeFormat('fr-FR', {
    hour: '2-digit', minute: '2-digit', second: '2-digit', timeZone: timeZone
  }).format(date);
}

function issPassRender(container, place, passes) {
  container.textContent = '';
  const timeZone = place.timezone || 'Europe/Paris';

  const intro = document.createElement('p');
  intro.className = 'iss-pass-intro';
  const placeLabel = [place.name, place.admin1, place.country]
    .filter(Boolean).join(', ');
  intro.textContent = passes.length
    ? 'Prochains passages au-dessus de ' + placeLabel
      + ' (heures locales de la ville, passages montant à au moins '
      + ISS_PASS_MIN_ELEVATION + '° au-dessus de l’horizon) :'
    : 'Aucun passage montant à au moins ' + ISS_PASS_MIN_ELEVATION
      + '° au-dessus de ' + placeLabel + ' dans les ' + ISS_PASS_DAYS + ' prochains jours.';
  container.appendChild(intro);

  passes.forEach(function (pass) {
    const card = document.createElement('article');
    card.className = 'iss-pass-card';

    const title = document.createElement('h3');
    title.textContent = issPassFormatDay(pass.max, timeZone)
      + ' — maximum à ' + issPassFormatTime(pass.max, timeZone);
    card.appendChild(title);

    const lines = [
      (pass.inProgress ? 'Passage en cours, fin vers ' : 'Début vers ')
        + (pass.inProgress ? issPassFormatTime(pass.end, timeZone)
          : issPassFormatTime(pass.start, timeZone)
            + ', fin vers ' + issPassFormatTime(pass.end, timeZone)),
      'Hauteur maximale : ' + Math.round(pass.maxElevation)
        + '° au-dessus de l’horizon, vers le ' + pass.directionAtMax,
      pass.verdict.label + ' : ' + pass.verdict.detail + '.'
    ];
    lines.forEach(function (line) {
      const p = document.createElement('p');
      p.textContent = line;
      card.appendChild(p);
    });
    container.appendChild(card);
  });
}

function initIssCityPass() {
  const form = document.getElementById('iss-city-form');
  const input = document.getElementById('iss-city-input');
  const button = document.getElementById('iss-city-button');
  const status = document.getElementById('iss-city-status');
  const results = document.getElementById('iss-city-results');
  if (!form || !input || !button || !status || !results) return;

  form.addEventListener('submit', async function (event) {
    event.preventDefault();
    const city = input.value.trim();
    if (city.length < 2) {
      status.textContent = 'Entre le nom d’une ville (au moins deux lettres).';
      return;
    }
    if (typeof satellite === 'undefined') {
      status.textContent = 'Le module de calcul orbital n’a pas pu se charger. Réessaie dans un instant.';
      return;
    }
    button.disabled = true;
    status.textContent = 'Recherche de la ville et calcul des passages…';
    results.textContent = '';
    try {
      const place = await issPassGeocode(city);
      if (!place) {
        status.textContent = 'Ville introuvable : vérifie l’orthographe, ou ajoute le pays (ex. « Paris, France »).';
        return;
      }
      const satrec = await issPassFetchSatrec();
      const passes = issPassFind(satrec, place, new Date());
      status.textContent = '';
      issPassRender(results, place, passes);
    } catch (error) {
      status.textContent = 'Impossible de calculer les passages pour le moment. Réessaie dans un instant.';
    } finally {
      button.disabled = false;
    }
  });
}

initIssCityPass();
