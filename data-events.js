/**
 * =========================================================================
 *  ÉVÉNEMENTS CÉLESTES — calendrier (/calendrier)
 * =========================================================================
 *  date : "AAAA-MM-JJ" (pour une nuit, la date du soir où ça commence)
 *  type : "eclipse" | "meteores" | "planete" | "lune" | "saison" | "lancement" | "ceremonie"
 *  visibilite : texte libre
 *  Ajoute simplement un objet dans le tableau, sans oublier la virgule.
 * =========================================================================
 */
const EVENTS = [
   {
    date: "2026-12-19",
    type: "lancement",
    titre: "Lancement Amazon Leo LF-04",
    description: "Une Falcon 9 de SpaceX lance des satellites Amazon Leo depuis Cap Canaveral, vers 9 h 53 heure de Paris.",
    visibilite: "En direct en ligne, non visible depuis la France"
   },
   {
    date: "2026-12-20",
    type: "lancement",
    titre: "Lancement MetOp-SG B1 par Ariane 62",
    description: "Ariane 62 lance le satellite météorologique européen MetOp-SG B1 depuis Kourou, vers 1 h 36 heure de Paris.",
    visibilite: "En direct en ligne, non visible depuis la France métropolitaine"
   },
   {
    date: "2026-12-20",
    type: "lancement",
    titre: "Starship Flight 16",
    description: "Vol d'essai du Starship de SpaceX depuis le Texas, vers 22 h 00 heure de Paris, avec des satellites Starlink à bord selon le manifeste actuel.",
    visibilite: "En direct en ligne, non visible depuis la France"
   },
   {
    date: "2026-12-21",
    type: "saison",
    titre: "Solstice d'hiver",
    description: "À 21 h 50, l'hiver astronomique commence dans l'hémisphère nord : c'est le jour le plus court et la nuit la plus longue de l'année.",
    visibilite: "France métropolitaine et hémisphère nord"
   },
   {
    date: "2026-12-21",
    type: "lune",
    titre: "La Lune occulte les Pléiades",
    description: "Dans la soirée, la Lune passe devant l'amas des Pléiades et en masque temporairement les étoiles.",
    visibilite: "Visible depuis la France si le ciel est dégagé, jumelles conseillées"
   },
   {
    date: "2026-12-22",
    type: "meteores",
    titre: "Maximum des Ursides",
    description: "Pic de la pluie d'étoiles filantes des Ursides vers 23 h 17. Activité modeste, environ 10 météores par heure au maximum théorique, et Lune presque pleine qui gênera beaucoup l'observation.",
    visibilite: "France métropolitaine, observation difficile à cause de la Lune"
   },
   {
    date: "2026-12-23",
    type: "lancement",
    titre: "Lancement IRIDE 1 par Vega-C",
    description: "Une Vega-C lance les premiers satellites d'observation de la Terre IRIDE depuis Kourou, vers 10 h 44 heure de Paris.",
    visibilite: "En direct en ligne, non visible depuis la France métropolitaine"
   },
   {
    date: "2026-12-24",
    type: "lune",
    titre: "Pleine Lune Froide, la plus proche de 2026",
    description: "Pleine Lune à 2 h 28, à environ 356 700 km de la Terre : c'est la pleine Lune la plus proche de l'année 2026, souvent appelée super Lune.",
    visibilite: "Visible toute la nuit depuis la France, à l'œil nu"
   },
   {
    date: "2026-12-27",
    type: "planete",
    titre: "Rapprochement de la Lune et de Jupiter",
    description: "La Lune rejoint Jupiter dans le ciel. Le couple est au mieux dans la nuit du 27 au 28 décembre, haut vers le sud en fin de nuit.",
    visibilite: "Visible depuis la France en fin de nuit, à l'œil nu et aux jumelles"
   },
   {
    date: "2026-12-28",
    type: "planete",
    titre: "La Lune près de Mars",
    description: "Après Jupiter, la Lune passe près de Mars, reconnaissable à sa teinte orangée.",
    visibilite: "Visible depuis la France en fin de nuit, à l'œil nu"
   },
   {
    date: "2026-12-30",
    type: "lune",
    titre: "Dernier quartier de Lune",
    description: "La Lune atteint son dernier quartier vers 20 h 00. Elle se lève vers minuit et reste visible jusqu'au matin.",
    visibilite: "Visible depuis la France en seconde partie de nuit"
   },
   {
    date: "2027-01-03",
    type: "planete",
    titre: "Vénus au plus loin du Soleil le matin",
    description: "Vénus atteint sa plus grande élongation du matin, à 47 degrés du Soleil. Elle domine le ciel de l'aube au sud-est, très brillante.",
    visibilite: "Visible depuis la France avant le lever du Soleil, à l'œil nu"
   },
   {
    date: "2027-01-03",
    type: "saison",
    titre: "La Terre au périhélie",
    description: "La Terre passe au plus près du Soleil sur son orbite, à environ 147 millions de kilomètres. Cela ne rend pas l'hiver plus doux : ce sont les saisons, liées à l'inclinaison de l'axe terrestre, qui comptent.",
    visibilite: "Événement global, non observable directement"
   },
   {
    date: "2027-01-04",
    type: "meteores",
    titre: "Maximum des Quadrantides",
    description: "Pic bref et intense dans la nuit du 3 au 4 janvier, vers 4 h 34. Jusqu'à 80 à 120 météores par heure au maximum théorique, avec une Lune en fin croissant qui ne gêne presque pas.",
    visibilite: "Très favorable depuis la France, avant l'aube, loin des lumières"
   },
   {
    date: "2027-01-07",
    type: "lune",
    titre: "Nouvelle Lune",
    description: "Nouvelle Lune à 21 h 25 : le ciel nocturne est au plus noir, idéal pour observer les étoiles et les objets du ciel profond.",
    visibilite: "France métropolitaine, ciel sombre toute la nuit"
   },
   {
    date: "2027-01-07",
    type: "planete",
    titre: "Opposition de Cérès",
    description: "La planète naine Cérès, dans la ceinture d'astéroïdes entre Mars et Jupiter, est à l'opposition et visible toute la nuit.",
    visibilite: "Visible depuis la France au télescope, avec une carte du ciel"
   },
   {
    date: "2027-01-14",
    type: "planete",
    titre: "Rapprochement de la Lune et de Saturne",
    description: "La Lune passe près de Saturne dans le ciel du soir.",
    visibilite: "Visible depuis la France en début de soirée, à l'œil nu et aux jumelles"
   },
   {
    date: "2027-01-15",
    type: "lune",
    titre: "Premier quartier de Lune",
    description: "Premier quartier à 21 h 35 : la moitié droite de la Lune est éclairée, parfaite pour observer ses cratères le long du terminateur.",
    visibilite: "Visible depuis la France en soirée, à l'œil nu et aux jumelles"
   },
   {
    date: "2027-01-19",
    type: "lancement",
    titre: "Lancement Starliner-1",
    description: "Une Atlas V doit lancer le vaisseau Starliner de Boeing vers la Station spatiale internationale depuis Cap Canaveral, vers 20 h 35 heure de Paris. Date provisoire, à confirmer.",
    visibilite: "En direct en ligne, non visible depuis la France"
   },
      {
    date: "2027-01-10",
    type: "lancement",
    titre: "Lancement de la station privée Haven-1 de Vast Space",
    description: "Début 2027, la société Vast Space doit lancer Haven-1, la toute première station orbitale privée. Ce module unique, envoyé en orbite par une Falcon 9 de SpaceX, servira de premier avant-poste commercial habité. Quelques semaines plus tard, une première mission privée rejoindra la mini-station à bord d'une capsule Crew Dragon. Date provisoire, à confirmer : Vast vise le premier trimestre 2027.",
    visibilite: "Aucune information pour le moment, lancement à suivre en direct en ligne"
   },
   {
      date: "2026-01-3",
      type: "meteores",
      titre: "Pic des Quadrantides",
      description: "Pic d'activité très intense attendu vers 4h25 (heure de Paris) dans d'excellentes conditions d'observation grâce à l'absence de Lune.",
      visibilite: "Très bonne dans de bonnes conditions météorologique et une pollution lumineuse très faible."
   },
   {
      date: "2026-12-27",
      type: "planete",
      titre: "Rapprochement de la Lune avec Jupiter et Mars",
      description: "Rapprochement de la Lune avec Jupiter et Mars dans la constellation du Lion, visible de la fin de soirée jusqu'au matin.",
      visibilite: "Plus simple en campagne, difficile en ville a cause de la polution lumineuse."
   },
   {
      date: "2026-11-12",
      type: "lancement",
      titre: "Flight 15 Starship",
      description: "Le prochain vol du Starship de SpaceX depuis la base de Starbase au Texas, selon les prévisions du trafic aérien (CADENA). Les véhicules pressentis sont le booster 22 (Super Heavy) et le Ship 42. SpaceX a un objectif majeur : tenter pour la première fois de <strong>rattraper les deux étages</strong> (le propulseur et le vaisseau) à l'aide des bras mécaniques de la tour de lancement ('Mechazilla').",
      visibilite: "Site officiel de SpaceX, son compte X (ex-Twitter) et NASASpaceflight (YouTube)",
   },
   {
      date: "2026-11-01",
      type: "lancement",
      titre: "Falcon Heavy / Astrobotic Griffin Lander",
      description: "Lancement de Bandwagon-5 à bord du lanceur Falcon 9 depuis le Kennedy Space Center, emportant l'atterrisseur lunaire Griffin et le rover FLIP d'Astrolab vers le pôle Sud de la Lune.",
      visibilite: "Site officiel de SpaceX, son compte X (ex-Twitter), NASA+ et NASA TV",
   },
   {
    date: "2026-10-27",
    type: "planete",
    titre: "Occultation des Pléiades par la Lune",
    description: "La Lune passe directement devant l'amas d'étoiles des Pléiades (M45), masquant successivement plusieurs de ses jeunes astres.",
    visibilite: "Conditions de visibilité : Très bonnes mais nécessitant des instruments. Le phénomène sera facilement repérable car la Lune servira de guide. Cependant, la Lune sera brillante (pleine à environ 75%), ce qui signifie que son éclat va masquer les étoiles les plus faibles à l'œil nu. Pour apprécier pleinement la disparition et la réapparition successive des étoiles bleues derrière le disque lunaire, l'utilisation de jumelles ou d'un petit télescope est fortement recommandé. Visible à partir de 00h jusqu'a 6h00 du matin (heure de Paris), mais le moment le plus spectaculaire est attendu aux alentours de 3h30 du matin.",
   },
   {
      date: "2026-10-19",
      type: "lancement",
      titre: "MMX : une exploration inédite des lunes de Mars",
      description: "Martian Moons eXploration est une mission conçue pour étudier les lunes de la planète rouge et ramener des échantillons de l’une d’elles, Phobos, ce qui n’a jamais été fait. Le décollage depuis le Japon est prévu à partir du 19 octobre.",
      visibilite: "Chaîne YouTube du CNES au alentours de 20h"
   },
   {
      date: "2026-10-20",
      type: "lancement",
      titre: "Bandwagon-5 (Falcon 9)",
      description: "Lancement de Bandwagon-5 à bord du lanceur Falcon 9 depuis la Cape Canaveral Space Force Station (Floride), une mission de convoiturage spatial (rideshare) sur orbite à inclinaison moyenne.",
      visibilite: "Site officiel de SpaceX, son compte X (ex-Twitter), NASA+ et NASA TV",
   },
   {
      date: "2026-10-15",
      type: "lancement",
      titre: "USSF-481 (Falcon 9)",
      description: "Lancement de USSF-481 à bord du lanceur Falcon 9 depuis la base de Vandenberg (Californie) pour la U.S. Space Force.",
      visibilite: "Site officiel de SpaceX, son compte X (ex-Twitter), NASA+ et NASA TV",
   },
   {
    date: "2026-10-08",
    type: "meteores",
    titre: "Essaim des Draconides",
    description: "Activité de la pluie d'étoiles filantes issue de la comète 21P/Giacobini-Zinner, visible en début de nuit dans le ciel nordique.",
    visibilite: "Les conditions en 2026 sont excellents : La Nouvelle Lune ayant lieu le 10 octobre, le ciel sera idéalement sombre et dénué de toute pollution lumineuse lunaire. Les Draconides sont des météores particulièrement lents et gracieux. Le taux prévu est modeste (environ 5 à 10 météores par heure), mais le spectacle reste très facile d'accès à l'œil nu puisqu'il n'y a pas besoin d'attendre l'aube. Visible dès le coucher du Soleil, pic prévu pour 3h00 du matin (heure de Paris).",
   },
   {
    date: "2026-09-01",
    type: "planete",
    titre: "Troisième sortie extravéhiculaire de Sophie Adenot",
    description: "Sophie Adenot, astronaute de l'ESA, effectuera sa troisième sortie extravéhiculaire lors de l'exercice américain Spacewalk 99. La retransmission en direct de la NASA débutera à 13h (heure de Paris) pour une durée d'environ six heures et demie.",
    visibilite: "A suivre en direct sur le site <a href='https://plus.nasa.gov/scheduled-video/u-s-spacewalk-99/'>live Nasa</a>" 
   },
   {
    date: "2026-08-28",
    type: "ceremonie",
    titre: "Cérémonie de remise des médailles d'honneur spatiale pour les astronautes d'Artemis II",
    description: "Le président des Etats-Unis Donald J. Trump remettra à chacun des membres d'équipage de la mission Artemis II de la NASA la médaille d'honneur spatiale du Congrès le vendredi 28 aoùt à 17h (heure de Paris), lors d'une cérémonie au centre spatial Johnson de l'agence à Houston.",
    visibilite: "A suivre en direct sur le site <a href='https://plus.nasa.gov/scheduled-video/artemis-ii-congressional-space-medal-of-honor-ceremony/'>live Nasa</a>" 
   },
   {
    date: "2026-12-24",
    type: "lune",
    titre: "Pleine Lune de Noël",
    description: "La Pleine Lune de Noël coïncide avec son 'périgée' (le point de son orbite le plus proche de la Terre). Elle apparaîtra légèrement plus grande et beaucoup plus brillante qu'une Pleine Lune classique au-dessus de l'horizon, offrant un spectacle magnifique à l'œil nu pour le réveillon.",
    visibilite: "Visible depuis l'ensemble du globe dès le coucher du Soleil."
  },
  {
    date: "2026-09-12",
    type: "lancement",
    titre: "Lancement de la fusée Falcon 9 pour la mission Crew-13",
    description: "Le lancement de la mission SpaceX Crew-12 est prévu au plus tôt dans la nuit du 12 au 13 septembre à 00h30 (heure de Paris). C'est une mission de rotation d'équipage standard vers l'ISS opérée par SpaceX pour le compte de la NASA. 4 astronautes assureront la relève. Ces derniers décolleront dans la fusée Falcon 9 dans la capsule Crew Dragon.",
    visibilite: "Pas encore de plateforme direct communiquée. Restez à l'affût des mises à jour d'Orbite."
  },
  {
    date: "2026-08-30",
    type: "lancement",
    titre: "Lancement du satellite Nancy Grace Roman",
    description: "Gros lancement de la NASA, nouveau téléscope spatial dédié notamment à l'énergie noire et à la découverte d'exoplanètes. Il décollera à bord de la fusée Falcon Heavy le 30 août à 12h20 (heure de Paris) depuis la Floride.",
    visibilite: "A suivre en direct sur le site <a href='https://plus.nasa.gov/scheduled-video/nancy-grace-roman-space-telescope-launch/'>live NASA</a>"
  },
  {
    date: "2026-01-10",
    type: "planete",
    titre: "Jupiter à l'opposition",
    description: "Jupiter est au plus près de la Terre et visible toute la nuit, à son éclat maximal. Le meilleur moment de l'année pour l'observer aux jumelles ou au télescope.",
    visibilite: "Visible depuis la France, toute la nuit"
  },
  {
    date: "2026-04-22",
    type: "meteores",
    titre: "Pluie de météores des Lyrides",
    description: "Pic dans la nuit du 22 au 23 avril : 15 à 20 météores par heure, avec une lune peu gênante cette année. Cet essaim produit parfois des bolides très lumineux.",
    visibilite: "Visible depuis la France, après minuit"
  },
  {
    date: "2026-08-12",
    type: "eclipse",
    titre: "Éclipse solaire totale",
    description: "L'événement astronomique majeur de 2026. La bande de totalité traverse l'Atlantique Nord, l'Islande, le Groenland et le nord de l'Espagne. Partielle depuis le reste de la France.",
    visibilite: "Partielle en France, totale au nord de l'Espagne"
  },
  {
    date: "2026-08-12",
    type: "meteores",
    titre: "Pluie de météores des Perséides",
    description: "Pic dans la nuit du 12 au 13 août, coïncidant avec la semaine de l'éclipse. Jusqu'à 100 météores par heure dans un ciel sans lune : une des meilleures éditions depuis longtemps.",
    visibilite: "Visible depuis toute la France, seconde partie de nuit"
  },
  {
    date: "2026-08-28",
    type: "eclipse",
    titre: "Éclipse partielle de Lune",
    description: "La Lune traverse partiellement l'ombre de la Terre vers 06h12, avec 93% de son diamètre obscurci.",
    visibilite: "Visible depuis la France"
  },
  {
    date: "2026-09-23",
    type: "saison",
    titre: "Équinoxe d'automne",
    description: "Le Soleil traverse l'équateur céleste : le jour et la nuit ont (presque) la même durée partout sur Terre.",
    visibilite: "Mondial"
  },
  {
    date: "2026-10-04",
    type: "planete",
    titre: "Saturne au plus près de la Terre",
    description: "Saturne est visible toute la nuit, à son éclat maximal de l'année. Un bon moment pour observer ses anneaux au télescope.",
    visibilite: "Visible depuis la France, toute la nuit"
  },
  {
    date: "2026-10-21",
    type: "meteores",
    titre: "Pluie de météores des Orionides",
    description: "Maximum dans la nuit du 21 au 22 octobre, environ 20 météores par heure dans de bonnes conditions.",
    visibilite: "Visible depuis la France"
  },
  {
    date: "2026-11-17",
    type: "meteores",
    titre: "Pluie de météores des Léonides",
    description: "Maximum dans la nuit du 17 au 18 novembre, environ 15 météores par heure dans de bonnes conditions.",
    visibilite: "Visible depuis la France"
  },
  {
    date: "2026-12-13",
    type: "meteores",
    titre: "Pluie de météores des Géminides",
    description: "Le grand rendez-vous météoritique de l'année : jusqu'à 120 météores par heure dans de bonnes conditions, avec des traînées longues et lentes, faciles à observer.",
    visibilite: "Visible depuis toute la France"
  },
  {
    date: "2026-12-21",
    type: "saison",
    titre: "Solstice d'hiver",
    description: "La nuit la plus longue de l'année dans l'hémisphère nord.",
    visibilite: "Mondial"
  },
  {
    date: "2026-12-22",
    type: "meteores",
    titre: "Pluie de météores des Ursides",
    description: "Maximum dans la nuit du 22 au 23 décembre, un essaim plus discret mais qui clôt bien l'année.",
    visibilite: "Visible depuis la France"
  }
];
