/* ===========================================================
   FRANCE — the written guides

   One entry per place: three paragraphs of introduction, six
   things to see, and the four practical lines the place page
   renders as a table. Loaded on demand by core/lazy.js rather
   than on first paint, because it is large and almost nobody
   opens every place.

   FR_WIKI is the override list for the photo lookup: the
   title to ask Wikipedia for when the place name alone would
   land on the wrong article or on a disambiguation page.
   =========================================================== */

const FR_WIKI = {
  "PAR-louvre": "Louvre",
  "PAR-eiffel-tower": "Eiffel Tower",
  "PAR-notre-dame": "Notre-Dame de Paris",
  "PAR-orsay": "Musée d’Orsay",
  "PAR-montmartre": "Montmartre",
  "PAR-marais": "Le Marais",
  "PAR-sainte-chapelle": "Sainte-Chapelle",
  "PAR-musee-rodin": "Musée Rodin",
  "PAR-pere-lachaise": "Père Lachaise Cemetery",
  "PAR-pompidou": "Centre Pompidou",
  "PAR-seine-quays": "Banks of the Seine",
  "PAR-latin-quarter": "Latin Quarter, Paris",
  "PAR-opera-garnier": "Palais Garnier",
  "PAR-sacre-coeur": "Sacré-Cœur, Paris",
  "PAR-musee-picasso": "Musée Picasso",
  "PAR-canal-saint-martin": "Canal Saint-Martin",
  "PAR-bois-de-vincennes": "Bois de Vincennes",
  "PAR-catacombes": "Catacombs of Paris",
  "PAR-musee-quai-branly": "Musée du quai Branly – Jacques Chirac",
  "PAR-galeries-passages": "Covered passages of Paris",
  "IDF-versailles": "Palace of Versailles",
  "IDF-giverny": "Giverny",
  "IDF-chartres": "Chartres Cathedral",
  "IDF-fontainebleau": "Palace of Fontainebleau",
  "IDF-vaux-le-vicomte": "Vaux-le-Vicomte",
  "IDF-chantilly": "Château de Chantilly",
  "IDF-provins": "Provins",
  "IDF-auvers-sur-oise": "Auvers-sur-Oise",
  "IDF-rambouillet": "Forest of Rambouillet",
  "IDF-disneyland-paris": "Disneyland Paris",
  "NOR-mont-saint-michel": "Mont-Saint-Michel",
  "NOR-d-day-beaches": "Normandy landings",
  "NOR-bayeux": "Bayeux",
  "NOR-etretat": "Étretat",
  "NOR-rouen": "Rouen",
  "NOR-honfleur": "Honfleur",
  "NOR-deauville-trouville": "Deauville",
  "NOR-cherbourg-cotentin": "Cotentin Peninsula",
  "NOR-giverny-vernon": "Château Gaillard",
  "NOR-camembert-pays-auge": "Pays d’Auge",
  "NOR-falaise": "Falaise, Calvados",
  "BRE-carnac": "Carnac stones",
  "BRE-saint-malo": "Saint-Malo",
  "BRE-pointe-du-raz": "Pointe du Raz",
  "BRE-dinan": "Dinan",
  "BRE-belle-ile": "Belle Île",
  "BRE-quimper": "Quimper",
  "BRE-cote-de-granit-rose": "Ploumanac’h",
  "BRE-vannes-golfe": "Gulf of Morbihan",
  "BRE-brocéliande": "Paimpont forest",
  "BRE-concarneau": "Concarneau",
  "BRE-ouessant": "Ushant",
  "BRE-locronan": "Locronan",
  "LOI-chambord": "Château de Chambord",
  "LOI-chenonceau": "Château de Chenonceau",
  "LOI-amboise": "Château d’Amboise",
  "LOI-villandry": "Château de Villandry",
  "LOI-tours": "Tours, France",
  "LOI-azay-le-rideau": "Château d’Azay-le-Rideau",
  "LOI-chinon": "Chinon",
  "LOI-blois": "Château de Blois",
  "LOI-cheverny": "Château de Cheverny",
  "LOI-fontevraud": "Fontevraud Abbey",
  "LOI-bourges": "Bourges Cathedral",
  "LOI-saumur": "Saumur",
  "LOI-loches": "Loches",
  "PDL-nantes": "Nantes",
  "PDL-guerande": "Guérande",
  "PDL-noirmoutier": "Noirmoutier",
  "PDL-les-sables-dolonne": "Les Sables-d’Olonne",
  "PDL-marais-poitevin": "Marais Poitevin",
  "PDL-puy-du-fou": "Puy du Fou",
  "PDL-le-mans": "Le Mans",
  "PDL-angers": "Angers",
  "PDL-ile-dyeu": "Île d’Yeu",
  "PDL-saint-nazaire": "Saint-Nazaire",
  "NAQ-bordeaux": "Bordeaux",
  "NAQ-saint-emilion": "Saint-Émilion",
  "NAQ-lascaux": "Lascaux",
  "NAQ-dune-du-pilat": "Dune of Pilat",
  "NAQ-sarlat": "Sarlat-la-Canéda",
  "NAQ-biarritz": "Biarritz",
  "NAQ-dordogne-valley": "Dordogne",
  "NAQ-rocamadour": "Rocamadour",
  "NAQ-saint-jean-de-luz": "Saint-Jean-de-Luz",
  "NAQ-la-rochelle": "La Rochelle",
  "NAQ-ile-de-re": "Île de Ré",
  "NAQ-eyzies-vezere": "Vézère",
  "NAQ-cognac": "Cognac, France",
  "NAQ-poitiers-futuroscope": "Poitiers",
  "NAQ-pyrenees-ossau": "Ossau Valley",
  "OCC-carcassonne": "Carcassonne",
  "OCC-pont-du-gard": "Pont du Gard",
  "OCC-gorges-du-tarn": "Gorges du Tarn",
  "OCC-toulouse": "Toulouse",
  "OCC-canal-du-midi": "Canal du Midi",
  "OCC-nimes": "Nîmes",
  "OCC-albi": "Albi",
  "OCC-collioure": "Collioure",
  "OCC-cirque-de-gavarnie": "Cirque de Gavarnie",
  "OCC-montpellier": "Montpellier",
  "OCC-conques": "Conques",
  "OCC-cathar-castles": "Château de Peyrepertuse",
  "OCC-camargue": "Camargue",
  "OCC-lourdes": "Lourdes",
  "OCC-saint-cirq-lapopie": "Saint-Cirq-Lapopie",
  "PRO-avignon": "Avignon",
  "PRO-gordes-luberon": "Gordes",
  "PRO-valensole": "Valensole",
  "PRO-verdon": "Verdon Gorge",
  "PRO-aix-en-provence": "Aix-en-Provence",
  "PRO-arles": "Arles",
  "PRO-marseille": "Marseille",
  "PRO-calanques": "Calanques National Park",
  "PRO-saint-remy": "Saint-Rémy-de-Provence",
  "PRO-les-baux": "Les Baux-de-Provence",
  "PRO-mont-ventoux": "Mont Ventoux",
  "PRO-roussillon-ochre": "Roussillon, Vaucluse",
  "PRO-camargue-saintes": "Saintes-Maries-de-la-Mer",
  "PRO-sault-lavender": "Sault, Vaucluse",
  "PRO-cassis": "Cassis",
  "COT-nice": "Nice",
  "COT-eze": "Èze",
  "COT-antibes": "Antibes",
  "COT-cannes": "Cannes",
  "COT-saint-paul-de-vence": "Saint-Paul-de-Vence",
  "COT-monaco": "Monaco",
  "COT-menton": "Menton",
  "COT-mercantour": "Mercantour National Park",
  "COT-saint-tropez": "Saint-Tropez",
  "COT-gorges-du-loup": "Gourdon, Alpes-Maritimes",
  "COT-porquerolles": "Porquerolles",
  "COT-grasse": "Grasse",
  "COR-bonifacio": "Bonifacio, Corse-du-Sud",
  "COR-gr20": "GR 20",
  "COR-calanques-piana": "Calanques de Piana",
  "COR-scandola": "Scandola Nature Reserve",
  "COR-ajaccio": "Ajaccio",
  "COR-corte": "Corte, Haute-Corse",
  "COR-palombaggia": "Porto-Vecchio",
  "COR-cap-corse": "Cap Corse",
  "COR-restonica": "Restonica",
  "COR-bavella": "Aiguilles de Bavella",
  "AUR-chamonix": "Chamonix",
  "AUR-annecy": "Annecy",
  "AUR-lyon": "Lyon",
  "AUR-puy-de-dome": "Chaîne des Puys",
  "AUR-gorges-ardeche": "Ardèche Gorges",
  "AUR-chauvet": "Chauvet Cave",
  "AUR-megeve-val": "Val-d’Isère",
  "AUR-le-puy-en-velay": "Le Puy-en-Velay",
  "AUR-vercors": "Vercors Massif",
  "AUR-pérouges": "Pérouges",
  "AUR-lac-leman-evian": "Évian-les-Bains",
  "AUR-aiguille-du-midi": "Aiguille du Midi",
  "AUR-mer-de-glace": "Mer de Glace",
  "BFC-beaune": "Beaune",
  "BFC-cote-de-nuits": "Côte de Nuits",
  "BFC-vezelay": "Vézelay",
  "BFC-dijon": "Dijon",
  "BFC-fontenay": "Fontenay Abbey",
  "BFC-saline-royale": "Royal Saltworks at Arc-et-Senans",
  "BFC-besancon": "Besançon",
  "BFC-cascades-du-herisson": "Hérisson (river)",
  "BFC-noyers-sur-serein": "Noyers, Yonne",
  "BFC-cluny": "Cluny Abbey",
  "BFC-baume-les-messieurs": "Baume-les-Messieurs",
  "GES-strasbourg": "Strasbourg",
  "GES-colmar": "Colmar",
  "GES-alsace-wine-route": "Alsace wine route",
  "GES-reims": "Reims",
  "GES-epernay": "Épernay",
  "GES-riquewihr": "Riquewihr",
  "GES-verdun": "Battle of Verdun",
  "GES-nancy": "Nancy, France",
  "GES-haut-koenigsbourg": "Haut-Kœnigsbourg Castle",
  "GES-metz": "Metz",
  "GES-eguisheim": "Eguisheim",
  "GES-ballons-des-vosges": "Ballons des Vosges Regional Natural Park",
  "HDF-somme-battlefields": "Battle of the Somme",
  "HDF-lille": "Lille",
  "HDF-baie-de-somme": "Bay of the Somme",
  "HDF-cote-dopale": "Côte d’Opale",
  "HDF-amiens": "Amiens Cathedral",
  "HDF-arras": "Arras",
  "HDF-compiegne": "Château de Compiègne",
  "HDF-vimy-ridge": "Canadian National Vimy Memorial",
  "HDF-nausicaa": "Nausicaá",
  "HDF-chantilly-senlis": "Senlis, Oise"
};

const FR_GUIDE = {
'PAR-louvre': {
  intro: [
    'The Louvre holds around thirty-five thousand works on display out of a collection of more than six hundred thousand, across three wings and four floors of what was a medieval fortress, then a royal palace, and since 1793 a public museum. It is the most visited museum in the world and it is impossible to see in a day.',
    'The building itself is the first thing to understand. Philippe Auguste put a fortress here in 1190; the foundations of its keep are in the basement and can be walked round. Successive kings rebuilt and extended it until Louis XIV moved to Versailles and left it to artists, and Mitterrand added the Pei pyramid in 1989 over a new underground entrance.',
    'The sensible approach is to pick two or three things and accept that you will miss the rest. The Mona Lisa draws a crowd of several hundred at all times and is viewed from four metres behind a barrier; the Winged Victory on the Daru staircase, the Egyptian wing and the French nineteenth-century paintings reward attention far more.'
  ],
  see: [
    { n: 'The Winged Victory of Samothrace',
      t: 'Denon, Daru staircase',
      d: 'Second century BC, headless, caught mid-stride on a ship’s prow, and the single most dramatic object in the building.' },
    { n: 'The Mona Lisa',
      t: 'Denon, first floor',
      d: 'Behind glass with a permanent crowd. Worth seeing once to understand the phenomenon rather than the painting.' },
    { n: 'The medieval Louvre',
      t: 'Sully, lower ground',
      d: 'The foundations of the twelfth-century keep and moat, excavated and walkable, which almost nobody visits.' },
    { n: 'The Egyptian collection',
      t: 'Sully',
      d: 'The largest outside Cairo, built on Champollion’s work, with the Seated Scribe and the Great Sphinx of Tanis.' },
    { n: 'Géricault and Delacroix',
      t: 'Denon, first floor',
      d: 'The Raft of the Medusa and Liberty Leading the People, both enormous, in the red rooms beyond the Italians.' },
    { n: 'The Richelieu courtyards',
      t: 'Richelieu, ground floor',
      d: 'The Marly and Puget courts, glass-roofed and full of French sculpture, and among the quietest spaces here.' }
  ],
  when: 'Wednesday and Friday evenings until nine forty-five are the quietest hours. Closed Tuesdays.',
  stay: 'Three hours on a first visit. Longer and you stop seeing anything.',
  move: 'Palais-Royal–Musée du Louvre on lines one and seven. Book a timed slot online; the queue without one is long.',
  eat: 'Avoid the pyramid food court. Walk to the rue Saint-Honoré or across to the Palais-Royal arcades.'
},

'PAR-eiffel-tower': {
  intro: [
    'The Eiffel Tower was built for the 1889 Exposition Universelle to mark the centenary of the Revolution, in two years two months and five days, from eighteen thousand iron pieces and two and a half million rivets. It was the tallest structure in the world until 1930 and was meant to be dismantled after twenty years.',
    'It survived because Gustave Eiffel put a radio antenna on it. The military value of a three-hundred-metre transmitter settled the argument, and the tower has been a broadcast mast ever since, which is why the current height of three hundred and thirty metres keeps changing as aerials are added.',
    'There are three levels. The second, at a hundred and fifteen metres, has the better view of Paris because you can still read the streets; the summit at two hundred and seventy-six is about the altitude rather than the detail, and has Eiffel’s reconstructed office with wax figures of him and Thomas Edison.'
  ],
  see: [
    { n: 'The second floor',
      d: 'A hundred and fifteen metres, which is the best viewing level because the city is still legible from it.' },
    { n: 'The summit',
      d: 'Two hundred and seventy-six metres, by a second lift, with Eiffel’s reconstructed office at the top.' },
    { n: 'The glass floor',
      d: 'On the first level, looking straight down fifty-seven metres through the ironwork.' },
    { n: 'The stairs',
      d: 'Six hundred and seventy-four steps to the second floor, cheaper, quicker than the lift queue and far more interesting.' },
    { n: 'The hourly sparkle',
      d: 'Five minutes of flashing lights on the hour after dark, best watched from the Trocadéro or the Champ de Mars.' },
    { n: 'The seventy-two names',
      d: 'French scientists and engineers engraved round the first level, painted over in 1937 and restored in 1986.' }
  ],
  when: 'Early morning or late evening. June to August queues run to two hours without a booking.',
  stay: 'Two hours including the ascent.',
  move: 'Bir-Hakeim on line six or Trocadéro on nine, which gives the better approach view. Book a timed ticket.',
  eat: 'Madame Brasserie on the first floor, or the Jules Verne at the top, both booked weeks ahead. Otherwise the rue Saint-Dominique.'
},

'PAR-montmartre': {
  intro: [
    'Montmartre is the hill in the north of Paris, a hundred and thirty metres high, which was a village of windmills and gypsum quarries outside the city until 1860 and became the centre of European painting between about 1880 and 1914.',
    'Renoir, Toulouse-Lautrec, Picasso, Modigliani, Utrillo and Van Gogh all worked here, drawn by cheap rents and tax-free wine, and the Bateau-Lavoir studio is where Picasso painted Les Demoiselles d’Avignon. The Place du Tertre, where the easels now are, is a tourist operation; the painting happened in the streets around it.',
    'Away from the square and the funicular it is still a steep village of staircases, vine-covered walls and small squares that empties completely at night. The rue Lepic, the Place Dalida, the Allée des Brouillards and the vineyard on the rue des Saules are where that survives.'
  ],
  see: [
    { n: 'Sacré-Cœur',
      d: 'The basilica at the summit, with the dome climbable for the best open view in Paris after the tower.' },
    { n: 'Place du Tertre',
      d: 'The painters’ square, entirely commercial now, which is worth crossing once and leaving.' },
    { n: 'The vineyard',
      d: 'Clos Montmartre on the rue des Saules, about fifteen hundred vines, harvested with a festival each October.' },
    { n: 'Le Mur des Je t’aime',
      d: 'In the Square Jehan Rictus: I love you written in three hundred and eleven languages on enamelled tiles.' },
    { n: 'Musée de Montmartre',
      d: 'In the house Renoir and Utrillo lived in, with the Renoir gardens behind, which is the quietest good hour here.' },
    { n: 'The two windmills',
      d: 'Moulin de la Galette and Moulin Radet on the rue Lepic, the last of thirty, both painted repeatedly.' }
  ],
  when: 'Early morning before the coaches, or after nine at night when it empties.',
  stay: 'Half a day.',
  move: 'Abbesses on line twelve, which has a hundred-step spiral staircase, or the funicular from Anvers.',
  eat: 'The rue des Abbesses and the rue Lepic. Avoid anything with a photographic menu near the Tertre.'
},

'PAR-orsay': {
  intro: [
    'The Musée d’Orsay is in the Gare d’Orsay, a railway station built for the 1900 Exposition and closed to long-distance trains in 1939 because its platforms were too short. It was nearly demolished, was used as a film set and an auction house, and reopened as a museum in 1986.',
    'It holds French art from 1848 to 1914, which puts it chronologically between the Louvre and the Pompidou and gives it the greatest collection of Impressionist and Post-Impressionist painting anywhere. The fifth floor, under the roof, is where that is hung.',
    'The building does a great deal of the work. The great hall is still a station, the barrel-vaulted glass roof is still over it, and the two enormous clocks remain, one of which can be looked at from behind on the fifth floor with Montmartre visible through the face.'
  ],
  see: [
    { n: 'The Impressionist galleries',
      t: 'fifth floor',
      d: 'Monet, Renoir, Degas, Pissarro, Sisley and Manet, in daylight under the roof, which is the heart of the museum.' },
    { n: 'Van Gogh',
      t: 'fifth floor',
      d: 'The self-portrait of 1889, the Arles bedroom and Starry Night Over the Rhône, in two small rooms.' },
    { n: 'The clock',
      t: 'fifth floor',
      d: 'Looked at from behind, with Montmartre and Sacré-Cœur framed through the glass face.' },
    { n: 'Courbet',
      t: 'ground floor',
      d: 'A Burial at Ornans and The Origin of the World, the second of which still causes visitors to stop short.' },
    { n: 'The Pavillon Amont',
      d: 'Architecture and decorative arts, with the model of the Opéra quarter under a glass floor you walk on.' },
    { n: 'The restaurant',
      d: 'The original station restaurant, with chandeliers and ceiling paintings, which is worth seeing even without eating.' }
  ],
  when: 'Thursday evening until nine forty-five is the best time. Closed Mondays.',
  stay: 'Two and a half hours.',
  move: 'Musée d’Orsay on the RER C, or Solférino on line twelve. Book ahead.',
  eat: 'The Café Campana behind the clock, or the old station restaurant on the first floor.'
},

'PAR-notre-dame': {
  intro: [
    'Notre-Dame was begun in 1163 and largely finished by 1260, and it is the building that established the Gothic in Paris: the flying buttress used structurally at scale, the rose windows, and a west front whose proportions were copied across northern Europe for a century.',
    'On 15 April 2019 fire destroyed the roof, the nineteenth-century spire and part of the vaulting. The stone structure, the towers, the three rose windows and the great organ survived. Reconstruction to the pre-fire design was completed and the cathedral reopened in December 2024, with the interior stone cleaned to a pallor nobody now alive had seen.',
    'It is a working cathedral and entry is free, which means queues. The archaeological crypt under the parvis, the towers with their gallery of chimeras, and the point zero marker in the square from which all French road distances are measured are all part of the same visit.'
  ],
  see: [
    { n: 'The west front',
      d: 'Three portals, the gallery of kings and the twin towers, with the proportions that defined French Gothic.' },
    { n: 'The rose windows',
      d: 'All three survived the fire. The north rose retains most of its thirteenth-century glass.' },
    { n: 'The cleaned interior',
      d: 'The stone washed back to near-white during restoration, which is how the building looked when new.' },
    { n: 'The towers',
      d: 'Four hundred steps to the gallery of chimeras and the Emmanuel bell, booked separately and well ahead.' },
    { n: 'The crypte archéologique',
      d: 'Under the parvis: Roman and medieval Paris in section, which is a good half hour and usually empty.' },
    { n: 'Point zéro',
      d: 'A bronze marker in the square from which every road distance in France is measured.' }
  ],
  when: 'Early morning. Expect a queue at any hour; the towers need a separate timed booking.',
  stay: 'An hour and a half, two with the towers.',
  move: 'Cité on line four, or Saint-Michel on the RER B and C.',
  eat: 'Cross to the Île Saint-Louis for Berthillon ice cream and the restaurants on the rue Saint-Louis-en-l’Île.'
},

'PAR-sainte-chapelle': {
  intro: [
    'The Sainte-Chapelle was built by Louis IX between 1238 and 1248 as a reliquary for the Crown of Thorns, which he had bought from the Latin emperor of Constantinople for a sum greater than the cost of the building itself. It took seven years, which for a Gothic structure is extraordinarily quick.',
    'The upper chapel is the point. Fifteen windows of fifteen metres each, with two-thirds of the glass original to the thirteenth century, carry more than a thousand scenes running from Genesis to the arrival of the relics in Paris. The stone between them has been reduced almost to nothing, which was the structural ambition.',
    'It sits inside the Palais de Justice on the Île de la Cité, which means airport-style security and a queue. The lower chapel, for the palace servants, is dark and painted; the stair up to the upper chapel is deliberately mean so that the arrival is a shock.'
  ],
  see: [
    { n: 'The upper chapel',
      d: 'Fifteen windows of fifteen metres with over a thousand scenes, two-thirds of it original thirteenth-century glass.' },
    { n: 'The rose window',
      d: 'Fifteenth-century, flamboyant, on the west wall, which lights in the late afternoon.' },
    { n: 'The reading order',
      d: 'Bottom left to top right, window by window, from Genesis to the relics reaching Paris. A guide sheet helps.' },
    { n: 'The lower chapel',
      d: 'Painted in blue and gold with fleurs-de-lys, low and dark, which is the deliberate contrast to what follows.' },
    { n: 'The apostles',
      d: 'Twelve statues against the piers, six of them originals, carrying consecration crosses.' },
    { n: 'The Conciergerie',
      d: 'Next door on a combined ticket: the medieval palace and the revolutionary prison where Marie-Antoinette was held.' }
  ],
  when: 'A bright morning or late afternoon, when the glass is lit. Avoid a grey day if you can choose.',
  stay: 'An hour.',
  move: 'Cité on line four. Book a timed slot; security queues are slow.',
  eat: 'The Place Dauphine two minutes away, which is one of the quietest squares in central Paris.'
},

'PAR-pompidou': {
  intro: [
    'The Centre Pompidou opened in 1977 to a design by Renzo Piano and Richard Rogers that put the structure, the ducts and the escalators on the outside so that the interior could be clear floor plate. The colour coding is functional: blue for air, green for water, yellow for electricity, red for circulation.',
    'It was widely hated on completion and is now one of the most influential buildings of the twentieth century. Inside is the Musée National d’Art Moderne, the largest modern art collection in Europe, running from 1905 to the present across two floors, plus a public library and a research institute for music.',
    'A major closure for renovation is in progress, running to around 2030, with parts of the collection shown elsewhere. Check what is open before planning a visit. The escalator up the west face and the top-floor terrace view across the rooftops remain among the best free-feeling things in Paris.'
  ],
  see: [
    { n: 'The building',
      d: 'Structure, ducts and escalators on the outside, colour-coded by function, which was the whole architectural argument.' },
    { n: 'The modern collection',
      d: 'Matisse, Picasso, Kandinsky, Braque, Duchamp and Brancusi on the upper floor, 1905 to 1960.' },
    { n: 'The contemporary floor',
      d: 'Postwar to now, rotated frequently, which is where the museum takes more risks.' },
    { n: 'The escalator and terrace',
      d: 'Up the west face in a glass tube, with a rooftop view over the Marais to Montmartre.' },
    { n: 'Atelier Brancusi',
      d: 'His studio reconstructed as a separate pavilion on the piazza, free, and often empty.' },
    { n: 'Stravinsky fountain',
      d: 'Behind the building: Niki de Saint Phalle and Jean Tinguely’s moving sculptures in a shallow basin.' }
  ],
  when: 'Check current opening; a long renovation closure is under way. Closed Tuesdays when open.',
  stay: 'Two and a half hours.',
  move: 'Rambuteau on line eleven or Châtelet on several.',
  eat: 'Georges on the roof for the view, or the rue Montorgueil five minutes west for better food.'
},

'PAR-marais': {
  intro: [
    'The Marais was marshland drained by religious orders, then the aristocratic quarter of Paris in the seventeenth century, when the hôtels particuliers that still line its streets were built. The court left for the Faubourg Saint-Germain and Versailles, and the district became industrial and poor.',
    'That neglect is why it survived. Haussmann’s boulevards largely missed it, so the street plan is medieval and the seventeenth-century houses are intact, and when restoration began in the 1960s there was something left to restore. It is now the best-preserved pre-revolutionary quarter in the city.',
    'It is also two living communities. The rue des Rosiers has been the Jewish quarter since the nineteenth century, with bookshops, bakeries and falafel; and the streets around the rue Sainte-Croix-de-la-Bretonnerie are the centre of gay Paris. Both are matter-of-fact about it.'
  ],
  see: [
    { n: 'Place des Vosges',
      d: 'Built 1605 to 1612, thirty-six matching pavilions round a square, and the model for every European place that followed.' },
    { n: 'Musée Carnavalet',
      d: 'The history of Paris in two hôtels particuliers, free, enormous and one of the best museums in the city.' },
    { n: 'Musée Picasso',
      d: 'In the Hôtel Salé, with five thousand works given by the family in lieu of inheritance tax.' },
    { n: 'Rue des Rosiers',
      d: 'The Jewish quarter, with bakeries, bookshops and the falafel places that queue down the street at lunch.' },
    { n: 'The hôtels particuliers',
      d: 'Courtyards off the rue des Francs-Bourgeois and the rue de Sévigné, most of which can be walked into.' },
    { n: 'Marché des Enfants Rouges',
      d: 'The oldest covered market in Paris, from 1628, now mostly food stalls and busy at lunch.' }
  ],
  when: 'Year round. Sunday is the one day the whole district is open and busy, since much of it closes Monday instead.',
  stay: 'A full day.',
  move: 'Saint-Paul on line one, or Rambuteau on eleven. The district is entirely walkable.',
  eat: 'Falafel on the rue des Rosiers, the covered market at lunch, and the rue de Bretagne for everything else.'
},

'PAR-seine-quays': {
  intro: [
    'The Seine runs thirteen kilometres through Paris and its banks between the Pont de Sully and the Pont d’Iéna are a UNESCO world heritage site, which is unusual in being a stretch of riverside rather than a monument.',
    'The lower quays were motorway for forty years. The Voie Georges-Pompidou on the right bank opened in 1967 and was closed to traffic in sections from 2013, and the left bank became the Berges de Seine in 2012, which means several kilometres of the river can now be walked at water level.',
    'That is the best way to understand the city. The bridges are the structure of it: the Pont Neuf of 1607, which despite the name is the oldest, the Pont Alexandre III with its gilt nymphs, the Pont des Arts, and the Pont de Bir-Hakeim where the métro crosses on an upper deck.'
  ],
  see: [
    { n: 'The lower quays',
      d: 'Several kilometres walkable at water level on both banks, with the traffic removed since 2013.' },
    { n: 'Pont Neuf',
      d: 'Finished in 1607, the oldest standing bridge in Paris, with the Square du Vert-Galant at its western tip.' },
    { n: 'Pont Alexandre III',
      d: 'Built for the 1900 Exposition, with gilded nymphs and winged horses, and the most ornate in the city.' },
    { n: 'The bouquinistes',
      d: 'Green boxes of secondhand books along the right bank, trading here since the sixteenth century.' },
    { n: 'Île Saint-Louis',
      d: 'Laid out in one piece in the seventeenth century, quiet, with Berthillon and the quay walk around it.' },
    { n: 'A Bateau-Mouche at dusk',
      d: 'An hour on the water as the lights come on, which is touristic and entirely worth it once.' }
  ],
  when: 'Year round. Summer evenings, when the quays fill with people eating on the stone.',
  stay: 'Two or three hours walking.',
  move: 'Any riverside métro: Pont Neuf, Louvre-Rivoli, Saint-Michel, Invalides.',
  eat: 'Buy bread, cheese and wine and sit on the quay, which is what Parisians do.'
},

'PAR-musee-rodin': {
  intro: [
    'The Musée Rodin is in the Hôtel Biron, a 1730s mansion in the seventh arrondissement that Rodin rented studio space in from 1908 and eventually gave his entire output to the state in exchange for its being turned into a museum of his work.',
    'The collection is around six thousand sculptures and seven thousand drawings, plus the paintings Rodin bought, which include three Van Goghs and a Monet. The Thinker, the Burghers of Calais, Balzac and the unfinished Gates of Hell are all in the garden.',
    'The three-hectare garden is as important as the house, which is unusual among Paris museums: bronzes placed among clipped hedges and roses, with the Invalides dome behind. There is also a room of Camille Claudel, whose work was not shown here for decades and should be seen alongside his.'
  ],
  see: [
    { n: 'The Gates of Hell',
      d: 'In the garden: the unfinished commission Rodin worked on for thirty-seven years, from which many separate works were taken.' },
    { n: 'The Thinker',
      d: 'Originally the poet above the Gates, enlarged and cast separately, in the garden on the right.' },
    { n: 'The Burghers of Calais',
      d: 'Six figures at ground level with no plinth, which was the radical decision and is still the most affecting group here.' },
    { n: 'The Kiss',
      d: 'Inside, in marble, removed from the Gates because it was too serene for the subject.' },
    { n: 'Camille Claudel',
      d: 'A dedicated room, including The Age of Maturity, which reads unavoidably as a comment on their relationship.' },
    { n: 'The garden',
      d: 'Three hectares of hedges, roses and bronzes with the Invalides dome behind, and a café in it.' }
  ],
  when: 'Year round. The garden is best in May and June when the roses are out. Closed Mondays.',
  stay: 'Two hours.',
  move: 'Varenne on line thirteen, immediately outside.',
  eat: 'The garden café, or the rue de Varenne and rue du Bac nearby.'
},

'PAR-opera-garnier': {
  intro: [
    'The Palais Garnier was built between 1861 and 1875 by Charles Garnier, who won the competition as an unknown thirty-five-year-old, and it is the most elaborate theatre in Europe: nearly two thousand seats, a stage that can take four hundred and fifty performers, and almost two thousand five hundred square metres of foyer and staircase.',
    'The point of the design was never the auditorium. Garnier built a machine for being seen in: the grand staircase is a stage in itself, the Grand Foyer is a gallery seventy-nine metres long with mirrors and gilt, and the auditorium itself is relatively small because the social business happened outside it.',
    'The lake under the building is real. The water table flooded the foundations during construction and Garnier built a concrete cistern to hold it, which the fire brigade still train in. Leroux built The Phantom of the Opera on it. Chagall painted the auditorium ceiling in 1964, over an earlier one that survives underneath.'
  ],
  see: [
    { n: 'The grand staircase',
      d: 'Thirty metres of white, green and red marble, built so that arriving was the performance.' },
    { n: 'The Grand Foyer',
      d: 'Seventy-nine metres of gilt, mirrors and ceiling painting, modelled on a gallery at a château.' },
    { n: 'The Chagall ceiling',
      d: 'Painted in 1964 over the original, which still exists beneath it, and divides opinion to this day.' },
    { n: 'The auditorium',
      d: 'Red velvet and gold with a seven-tonne chandelier, visitable when no rehearsal is running.' },
    { n: 'The library-museum',
      d: 'Three centuries of opera archive, with models, costumes and set designs, included in the ticket.' },
    { n: 'The underground lake',
      d: 'A real cistern built to hold the water table, closed to visitors, and the origin of the Phantom.' }
  ],
  when: 'Year round. Daytime visits can be cut short by rehearsals; check the day’s notice on arrival.',
  stay: 'An hour and a half.',
  move: 'Opéra on lines three, seven and eight.',
  eat: 'The Café de la Paix opposite for the setting, or the passages five minutes north for better value.'
},

'PAR-pere-lachaise': {
  intro: [
    'Père-Lachaise opened in 1804 on a hill in the east of Paris, at a point when the city’s churchyards were full and overflowing, and it was initially a failure because nobody wanted to be buried so far out. The administration moved La Fontaine and Molière in to fix the reputation, and it worked.',
    'It now holds around seventy thousand graves across forty-four hectares and takes around three and a half million visitors a year. The layout is a landscaped garden with cobbled avenues and chestnut trees rather than a grid, which means getting lost is part of it. Take a map at the gate.',
    'The famous residents are Jim Morrison, Oscar Wilde, Chopin, Edith Piaf, Balzac, Proust, Gertrude Stein and Maria Callas, among a great many others. The Mur des Fédérés in the south-east corner is where the last Communards were shot in 1871 and is the most politically charged spot in the cemetery.'
  ],
  see: [
    { n: 'Oscar Wilde',
      t: 'division 89',
      d: 'Jacob Epstein’s winged sphinx, now glazed to stop the lipstick kisses that were eroding the stone.' },
    { n: 'Jim Morrison',
      t: 'division 6',
      d: 'Small, fenced, permanently guarded, and still the most visited grave here.' },
    { n: 'Chopin',
      t: 'division 11',
      d: 'With a muse and a medallion, almost always covered in fresh flowers, and his heart is in Warsaw.' },
    { n: 'Le Mur des Fédérés',
      t: 'division 76',
      d: 'Where the last Communards were shot in May 1871, and the focus of left-wing commemoration ever since.' },
    { n: 'Victor Noir',
      t: 'division 92',
      d: 'A recumbent bronze journalist whose fertility legend has polished one part of the statue bright.' },
    { n: 'The avenues',
      d: 'Cobbled and tree-lined, with crumbling nineteenth-century chapels, which are worth more than the celebrity list.' }
  ],
  when: 'Year round. Autumn, when the chestnuts turn, is the best of it. Mornings are quietest.',
  stay: 'Two hours.',
  move: 'Père Lachaise on lines two and three, or Gambetta on three for the upper gate.',
  eat: 'The rue de Bagnolet and the Charonne quarter, five minutes south-east.'
},

'PAR-latin-quarter': {
  intro: [
    'The Quartier Latin is named for the language the students spoke there, which they did from the twelfth century until 1793. The Sorbonne was founded in 1257, the quarter has been academic ever since, and the Roman street grid under it is older than that again.',
    'It was the centre of the May 1968 events, when the boulevard Saint-Michel was torn up for paving stones to throw at the police, and the city subsequently asphalted most of it. The bookshops, cinemas and cafés that survive from that period are concentrated on the rue des Écoles and around the Place de la Contrescarpe.',
    'The main tourist streets, rue de la Huchette and rue Saint-Séverin, are a trap of identical Greek restaurants. Two streets inland, the rue Mouffetard market, the Arènes de Lutèce and the Grande Mosquée tea room are the quarter as it actually works.'
  ],
  see: [
    { n: 'The Panthéon',
      d: 'A church turned mausoleum, with Voltaire, Rousseau, Hugo, Zola, Marie Curie and Dumas in the crypt.' },
    { n: 'Rue Mouffetard',
      d: 'A market street with a Roman origin, running downhill, busiest on Sunday mornings.' },
    { n: 'The Arènes de Lutèce',
      d: 'A second-century Roman amphitheatre in a quiet square, free and now used for football and boules.' },
    { n: 'Shakespeare and Company',
      d: 'The Whitman bookshop of 1951, successor in name to Sylvia Beach’s, with beds for writers upstairs.' },
    { n: 'La Grande Mosquée',
      d: 'Built in the 1920s, with a courtyard tea room and hammam, which is the best mint tea in Paris.' },
    { n: 'Jardin des Plantes',
      d: 'The botanical garden with a nineteenth-century menagerie and the Grande Galerie de l’Évolution.' }
  ],
  when: 'Year round. Term time gives the quarter its character back.',
  stay: 'A full day.',
  move: 'Cluny–La Sorbonne on line ten, or Place Monge for the Mouffetard end.',
  eat: 'Rue Mouffetard and the rue Descartes. Avoid the Huchette and Saint-Séverin entirely.'
},

'PAR-sacre-coeur': {
  intro: [
    'Sacré-Cœur was begun in 1875 and finished in 1914, built by national subscription as an act of penance after the defeat of 1870 and the Commune, which makes it a political building as much as a religious one. The left has always read it that way.',
    'It is in a Romano-Byzantine style that was deliberately unlike anything else in Paris, and it is white because the Château-Landon travertine it is built from bleaches in rain and secretes calcite. The basilica stands on the highest point in the city and is visible from most of it.',
    'Inside there has been continuous eucharistic adoration since 1885, without interruption through two world wars, which is believed to be the longest unbroken such observance anywhere. The dome, two hundred and thirty-four steps up, gives the widest view in Paris.'
  ],
  see: [
    { n: 'The dome',
      d: 'Two hundred and thirty-four steps, with a view across the whole city and, on a clear day, thirty kilometres beyond.' },
    { n: 'The apse mosaic',
      d: 'Four hundred and seventy-five square metres of Christ in Glory, among the largest mosaics in the world.' },
    { n: 'The perpetual adoration',
      d: 'Unbroken since 1885, day and night, which visitors are asked to respect by keeping silence.' },
    { n: 'The crypt',
      d: 'Below the basilica, with a model of the construction and the story of the subscription.' },
    { n: 'The Savoyarde bell',
      d: 'Nineteen tonnes, one of the heaviest in the world, cast in Annecy and hauled up the hill in 1895.' },
    { n: 'The steps and funicular',
      d: 'The approach from the Square Louise-Michel, with buskers and the city opening up behind you.' }
  ],
  when: 'Year round. Sunrise from the steps, or late evening when the crowd thins.',
  stay: 'An hour and a half with the dome.',
  move: 'Anvers on line two then the funicular, or Abbesses on twelve and walk up through the village.',
  eat: 'Walk down the north side to the rue des Abbesses rather than eating on the hill.'
},

'PAR-canal-saint-martin': {
  intro: [
    'The Canal Saint-Martin was ordered by Napoleon in 1802 to bring fresh water into the city and to shorten the river route, opened in 1825, and covered over in part under the boulevard Richard-Lenoir in the 1860s because the industrial banks had become a slum.',
    'It runs four and a half kilometres with nine locks and two swing bridges, dropping twenty-five metres, and the locks still operate for the leisure traffic. The iron footbridges over them are the ones everyone photographs, and the one at the rue de la Grange-aux-Belles appears in Amélie.',
    'The surrounding tenth arrondissement went from industrial to cheap to fashionable over about fifteen years, and the canal banks are now where young Paris sits out on summer evenings with bottles and takeaway. It is one of the least monumental and most sociable parts of the city.'
  ],
  see: [
    { n: 'The locks',
      d: 'Nine of them, still worked, with the iron footbridges that swing open for boats.' },
    { n: 'The quays at dusk',
      d: 'Where half the tenth arrondissement sits out in summer with bottles and food from the shops behind.' },
    { n: 'Hôtel du Nord',
      d: 'The 1938 Carné film’s facade on the quai de Jemmapes, now a restaurant trading on the fact.' },
    { n: 'The boat trip',
      d: 'Two and a half hours from the Bastille marina through the covered section and the locks to La Villette.' },
    { n: 'Rue de Marseille and rue Beaurepaire',
      d: 'Independent shops, bookshops and coffee, which is what the district now trades on.' },
    { n: 'Bassin de la Villette',
      d: 'At the northern end: the largest artificial lake in Paris, with swimming in summer and two cinemas.' }
  ],
  when: 'Year round. May to September evenings, which is when the canal is at its best.',
  stay: 'An afternoon and evening.',
  move: 'Jacques Bonsergent or République on line five, or Jaurès for the northern end.',
  eat: 'Buy from the shops on the rue Bichat and sit on the quay, or the restaurants on the rue de Lancry.'
},

'PAR-catacombes': {
  intro: [
    'The Catacombes hold the remains of around six million people in a section of the old limestone quarries under the fourteenth arrondissement, twenty metres down. The stone for much of central Paris came out of these tunnels, and the city above has subsided into them repeatedly.',
    'The bones were moved here from 1786 onwards when the Cimetière des Innocents, which had been in use for ten centuries, collapsed into a neighbouring cellar. Churchyard clearances continued for decades, and the remains were stacked by the quarry inspectorate into the walls of femurs and skulls that visitors now walk between.',
    'The visit is about one and a half kilometres long, down and up a hundred and thirty steps each way, at a constant fourteen degrees. Only a small fraction of the three hundred kilometres of quarry is open; the rest is closed, patrolled, and entered illegally by cataphiles.'
  ],
  see: [
    { n: 'The ossuary walls',
      d: 'Femurs and skulls stacked into patterns by the quarry inspectorate, kilometre after kilometre.' },
    { n: 'The threshold inscription',
      d: '"Arrête, c’est ici l’empire de la mort", carved over the entrance to the bones.' },
    { n: 'The Port-Mahon sculpture',
      d: 'A quarryman’s carving of a Minorcan fortress, made underground in his own time in the 1780s.' },
    { n: 'The quarry sections',
      d: 'The tunnels before the ossuary, with the inspectorate’s street markers matching the roads overhead.' },
    { n: 'The Samaritan fountain',
      d: 'A quarry well used by the workers, still holding clear water.' },
    { n: 'The conditions',
      d: 'Fourteen degrees, damp underfoot, a hundred and thirty steps each way, and no lift. Not for everyone.' }
  ],
  when: 'Year round, same temperature in any month. Book a timed slot; the walk-up queue is hours.',
  stay: 'An hour and a quarter.',
  move: 'Denfert-Rochereau on lines four and six.',
  eat: 'Nothing underground. The rue Daguerre market street is five minutes away and good.'
},

'PAR-musee-quai-branly': {
  intro: [
    'The Musée du Quai Branly opened in 2006 to hold the ethnographic collections that had been split between the Musée de l’Homme and the Musée des Arts d’Afrique et d’Océanie: around three hundred thousand objects from Africa, Asia, Oceania and the Americas, of which some three and a half thousand are shown at a time.',
    'Jean Nouvel’s building is raised on piles behind a glass wall and a wild garden, with a living wall of fifteen thousand plants on the river side, and the interior is deliberately dim and unpartitioned, approached up a long white ramp. Objects are lit individually in near-darkness.',
    'The museum exists inside an argument it does not hide from. A good deal of the collection arrived through colonial expropriation, restitution claims are active, and several Benin and Senegalese objects have been returned since 2021. The displays increasingly say where things came from and how.'
  ],
  see: [
    { n: 'The Oceania galleries',
      d: 'Malangan carvings, Asmat poles and Aboriginal bark painting, in the darkest and best-lit part of the museum.' },
    { n: 'The Africa galleries',
      d: 'Dogon and Bamana sculpture, Benin bronzes and Ethiopian painting, with the provenance questions attached.' },
    { n: 'The green wall',
      d: 'Fifteen thousand plants on the river facade by Patrick Blanc, which is the best known thing about the building.' },
    { n: 'The garden',
      d: 'A hectare and a half of deliberately unmanicured planting between the glass wall and the museum, free to enter.' },
    { n: 'The ramp',
      d: 'A long curving white approach past a glass tower of instruments, which sets up the dark galleries above.' },
    { n: 'The rooftop restaurant',
      d: 'Les Ombres, under the Eiffel Tower’s ironwork, which is the view you pay for.' }
  ],
  when: 'Year round. Thursday evenings until ten. Closed Mondays.',
  stay: 'Two and a half hours.',
  move: 'Alma-Marceau on line nine, or Pont de l’Alma on the RER C.',
  eat: 'Les Ombres on the roof, or the café in the garden, which is cheaper and pleasant.'
},

'PAR-musee-picasso': {
  intro: [
    'The Musée Picasso is in the Hôtel Salé, a 1659 mansion in the Marais built for a salt-tax collector, and it holds around five thousand works and the artist’s personal archive, which came to the state in lieu of inheritance tax after his death in 1973 and again after Jacqueline’s in 1990.',
    'Because it was assembled from what Picasso kept rather than what he sold, the collection is unusually revealing: studies, failures, sculptures he never exhibited, and the works he would not part with. It covers every period from the Blue through to the last paintings.',
    'It also holds his own collection of other artists, which includes Cézanne, Matisse, Degas, Rousseau and Braque, and the archive of photographs, letters and notebooks. The building reopened in 2014 after a five-year renovation that took it back to the seventeenth-century structure.'
  ],
  see: [
    { n: 'The early rooms',
      d: 'Blue and Rose period work, including the 1901 self-portrait, which he kept all his life.' },
    { n: 'The sculptures',
      d: 'Including the Bull’s Head made from a bicycle saddle and handlebars, and the plaster Woman series.' },
    { n: 'His own collection',
      d: 'Cézanne, Matisse, Degas, Rousseau and Braque, bought or exchanged, which shows who he was arguing with.' },
    { n: 'The staircase',
      d: 'The original seventeenth-century stair of the Hôtel Salé, carved and vaulted, which is the best thing in the building.' },
    { n: 'The archive material',
      d: 'Notebooks, photographs and letters, rotated through the displays, which few artist museums can offer.' },
    { n: 'The late work',
      d: 'The 1960s and 1970s paintings, fast and rough, which the market dismissed and the museum takes seriously.' }
  ],
  when: 'Year round. Closed Mondays. Quietest on weekday mornings.',
  stay: 'Two hours.',
  move: 'Saint-Paul on line one or Chemin Vert on line eight.',
  eat: 'The rue de Bretagne and the Marché des Enfants Rouges, five minutes north.'
},

'PAR-bois-de-vincennes': {
  intro: [
    'The Bois de Vincennes is nine hundred and ninety-five hectares on the eastern edge of Paris, which makes it the largest public park in the city, nearly three times the size of Central Park. It was a royal hunting forest, then a military training ground, and was given to the city by Napoleon III in 1860.',
    'At its northern corner is the Château de Vincennes, a fourteenth-century fortress with a fifty-two metre keep that is the tallest medieval donjon in Europe, used as a royal residence, then a porcelain works, then a prison, and now open to visitors with the Sainte-Chapelle de Vincennes beside it.',
    'The rest is four lakes, a hippodrome, a Buddhist temple, the Parc Floral, a working farm and the Paris zoo, which was rebuilt in 2014 around biozones rather than cages. Parisians use it for running, rowing and Sunday afternoons, and almost no visitors go at all.'
  ],
  see: [
    { n: 'The Château de Vincennes',
      d: 'A fifty-two metre keep, the tallest medieval donjon in Europe, with its Sainte-Chapelle and curtain wall.' },
    { n: 'Parc Zoologique de Paris',
      d: 'Rebuilt in 2014 around five biozones, with the original sixty-five metre concrete rock kept as its landmark.' },
    { n: 'Lac Daumesnil',
      d: 'With two islands, rowing boats, and a grotto and artificial cliff built for the 1860s layout.' },
    { n: 'Parc Floral',
      d: 'Thirty-one hectares of gardens inside the wood, with a serious bonsai collection and seasonal plantings.' },
    { n: 'The Buddhist temple',
      d: 'In a 1931 colonial exposition pavilion, holding one of the largest Buddha figures in Europe.' },
    { n: 'Ferme de Paris',
      d: 'A working five-hectare farm inside the city limits, free, and aimed squarely at Parisian children.' }
  ],
  when: 'Year round. April to October for the Parc Floral. Weekends are when Parisians use it.',
  stay: 'Half a day, more with the zoo.',
  move: 'Château de Vincennes on line one, or Porte Dorée on line eight for the zoo and the lake.',
  eat: 'Cafés at the lakes and the Parc Floral, or the restaurants around the château.'
},

'PAR-galeries-passages': {
  intro: [
    'The covered passages of Paris were built mainly between 1800 and 1850, glass-roofed shopping arcades cut through blocks of buildings, which were the answer to streets that had no pavements and no drainage. There were around a hundred and fifty; about twenty survive.',
    'They were the first purpose-built retail environment anywhere and the model for the department store that killed them, and Walter Benjamin made them the centre of his unfinished study of nineteenth-century Paris. Haussmann’s wide boulevards with pavements removed the need for them.',
    'The survivors are concentrated in the second and ninth arrondissements and can be walked as a chain in an afternoon, from the Galerie Véro-Dodat up through the Galerie Vivienne and the Passage des Panoramas to the Passage Jouffroy and the Passage Verdeau. They hold old bookshops, stamp dealers, toy shops and tea rooms.'
  ],
  see: [
    { n: 'Galerie Vivienne',
      d: 'Opened 1826, mosaic floors and a glass vault, with the Jousseaume bookshop and the best of the restorations.' },
    { n: 'Passage des Panoramas',
      d: 'From 1800, the oldest, named for two rotundas that once stood at its entrance, now full of stamp dealers and bistros.' },
    { n: 'Passage Jouffroy',
      d: 'With the Musée Grévin waxworks, the Hôtel Chopin and a cane shop that has been there since the 1920s.' },
    { n: 'Galerie Véro-Dodat',
      d: 'Black and white marble floor, brass and painted ceilings, and the least changed of all of them.' },
    { n: 'Passage Verdeau',
      d: 'The quietest, at the end of the chain, with print dealers and secondhand cameras.' },
    { n: 'Passage du Grand-Cerf',
      d: 'Near Étienne Marcel, with the highest glass roof at twelve metres, and designers at street level.' }
  ],
  when: 'Year round, and particularly useful in rain. Most close in the evening and some on Sundays.',
  stay: 'An afternoon to walk the chain.',
  move: 'Bourse or Grands Boulevards on line nine, with the passages within ten minutes of each other.',
  eat: 'Racines or the bistros in the Panoramas, and the tea rooms in Vivienne.'
},

'IDF-versailles': {
  intro: [
    'Versailles was a hunting lodge until Louis XIV decided in 1661 to move the French court out of Paris and into a building that would make the monarchy visible and the nobility dependent. Construction ran for five decades, employed some thirty-six thousand people at its height, and the court moved in permanently in 1682.',
    'The political logic was the architecture. Nobles who wanted favour had to live at Versailles, attend the king’s rising and retiring, and spend their fortunes on appearances rather than on provincial power bases. Around three thousand people lived in the palace, many in attic rooms, and the whole apparatus was designed to be watched.',
    'The estate is eight hundred hectares. The palace itself takes two hours at a brisk pace, the gardens with their fifty fountains take another two, and the Trianon palaces and Marie-Antoinette’s hamlet, where she withdrew from exactly the ritual her husband’s great-grandfather had built, are a separate half day.'
  ],
  see: [
    { n: 'The Galerie des Glaces',
      d: 'Seventy-three metres, three hundred and fifty-seven mirrors, where the German Empire was proclaimed in 1871 and the 1919 treaty signed.' },
    { n: 'The King’s and Queen’s apartments',
      d: 'The state rooms where the lever and coucher rituals were performed daily in public.' },
    { n: 'The gardens',
      d: 'Le Nôtre’s fifty fountains and eight hundred hectares, with the Grandes Eaux shows on summer weekends.' },
    { n: 'The Grand and Petit Trianon',
      d: 'The retreats at the far end of the park, the second given to Marie-Antoinette as somewhere out of sight.' },
    { n: 'The Hameau de la Reine',
      d: 'Marie-Antoinette’s working model village with a dairy and a mill, which did her reputation no good at all.' },
    { n: 'The Grand Canal',
      d: 'One point six kilometres, with rowing boats and bicycles, which is how to cover the estate without exhaustion.' }
  ],
  when: 'April to October for the fountains. Closed Mondays. Tuesday is the worst day, as the Paris museums are shut.',
  stay: 'A full day, arriving at opening.',
  move: 'RER C to Versailles Château–Rive Gauche, forty minutes from central Paris. Book a timed palace slot.',
  eat: 'Angelina in the palace, or walk out to the Place du Marché Notre-Dame in the town, which is much better.'
},

'IDF-chartres': {
  intro: [
    'Chartres cathedral was rebuilt between 1194 and 1220 after a fire destroyed the Romanesque church, and the speed of that rebuild is why it is coherent in a way few Gothic cathedrals are: it was designed and finished as one thing, by one workshop, in twenty-six years.',
    'It has the most complete medieval glass in the world: around a hundred and seventy-two windows, roughly two-thirds of them thirteenth-century originals, including the three west lancets that survived the fire. The blue in them, which has never been reproduced, comes from the specific sodium and cobalt chemistry of the period.',
    'The labyrinth on the nave floor, twelve metres across with a path of two hundred and sixty-one metres, was walked as a substitute pilgrimage and is uncovered on Fridays from Lent to the autumn. The cathedral also holds the Sancta Camisa, a length of silk venerated as the Virgin’s veil, which is what made Chartres a pilgrimage site.'
  ],
  see: [
    { n: 'The glass',
      d: 'Around a hundred and seventy-two windows, two-thirds original thirteenth century, including the Blue Virgin.' },
    { n: 'The labyrinth',
      d: 'Twelve metres across on the nave floor, uncovered on Fridays from Lent to October.' },
    { n: 'The Royal Portal',
      d: 'On the west front, survived the fire, with column statues from the 1140s that changed European sculpture.' },
    { n: 'The choir screen',
      d: 'Forty sculpted groups carved over two centuries round the ambulatory, which most visitors walk past.' },
    { n: 'The crypt',
      d: 'The largest in France, eleventh century, with a well that predates the church, visited on a guided tour only.' },
    { n: 'The north tower',
      d: 'Three hundred steps for a view over the cathedral roof and the Beauce plain.' }
  ],
  when: 'A bright day for the glass. The Chartres en Lumières projections run on summer evenings.',
  stay: 'Three hours.',
  move: 'An hour and ten by train from Paris Montparnasse, then a ten-minute walk uphill.',
  eat: 'The old town below the cathedral, around the Place Billard and the rue des Changes.'
},

'IDF-giverny': {
  intro: [
    'Monet rented the house at Giverny in 1883, bought it in 1890, and spent the next forty-three years turning two hectares of it into the subject of his own painting. He died there in 1926, and the garden is the only major artwork of the period that has to be replanted every year to exist at all.',
    'There are two parts. The Clos Normand in front of the house is a formal grid of beds planted for continuous colour from April to October, deliberately crowded. The water garden beyond, dug from a diverted arm of the Epte, is the one with the Japanese bridge, the wisteria and the water lilies that produced the Nymphéas.',
    'The house is kept as he had it, with the yellow dining room, the blue kitchen and his collection of Japanese prints on the walls. It is also extremely busy: around six hundred thousand visitors a year through a two-hectare garden, concentrated between April and October, which is the whole open season.'
  ],
  see: [
    { n: 'The water garden',
      d: 'The lily pond, the Japanese bridge and the wisteria, which is the subject of the late Nymphéas canvases.' },
    { n: 'The Clos Normand',
      d: 'The formal beds in front of the house, planted for continuous flowering from April to October.' },
    { n: 'The house',
      d: 'The yellow dining room, the blue kitchen and his Japanese print collection, kept as he left it.' },
    { n: 'The studio',
      d: 'His third and largest, built for the Nymphéas panels, now the shop, but the volume is still legible.' },
    { n: 'Musée des Impressionnismes',
      d: 'A few minutes’ walk, with changing exhibitions on the Giverny colony and the wider movement.' },
    { n: 'The timing',
      d: 'First entry or the last two hours. In the middle of a May day the bridge is a queue.' }
  ],
  when: 'Open April to the start of November only. May and June for the wisteria and irises, July for the lilies.',
  stay: 'Two and a half hours.',
  move: 'Fifty minutes by train from Paris Saint-Lazare to Vernon, then a shuttle, taxi or bicycle for seven kilometres.',
  eat: 'Restaurants in the village, or the Musée des Impressionnismes café, which has a garden.'
},

'IDF-fontainebleau': {
  intro: [
    'Fontainebleau was a royal residence for eight centuries, from Louis VII to Napoleon III, which makes it the only French palace continuously inhabited by the monarchy for that long. Every ruler added something, so the building is a sequence of styles rather than a single statement.',
    'The important phase is François I, who brought Italian artists north in the 1530s to decorate the gallery that bears his name and in doing so created the first French Renaissance interior. Rosso Fiorentino and Primaticcio’s work there established what became the School of Fontainebleau.',
    'Napoleon chose it over Versailles, called it the house of the centuries, and abdicated in its Cour d’Honneur in 1814, saying goodbye to his guard on the horseshoe staircase. His apartments and throne room survive, the only Napoleonic throne room left in France. The forest around it is twenty-five thousand hectares and is the best bouldering in northern Europe.'
  ],
  see: [
    { n: 'Galerie François I',
      d: 'The first French Renaissance interior, painted and stuccoed in the 1530s by Italians brought north for it.' },
    { n: 'The ballroom',
      d: 'Thirty metres, with a coffered ceiling and Primaticcio frescoes, built under François I and finished under Henri II.' },
    { n: 'Napoleon’s apartments',
      d: 'Including the only surviving Napoleonic throne room in France and the table he signed the abdication on.' },
    { n: 'The horseshoe staircase',
      d: 'In the Cour d’Honneur, where he took leave of the Old Guard in April 1814.' },
    { n: 'The forest',
      d: 'Twenty-five thousand hectares of sandstone boulders and oak, with the best bouldering in northern Europe.' },
    { n: 'Barbizon',
      d: 'The painters’ village on the forest edge, where Millet and Rousseau worked and open-air painting began.' }
  ],
  when: 'Year round. Closed Tuesdays. The forest is best in autumn.',
  stay: 'Half a day for the palace, a full day with the forest.',
  move: 'Forty minutes by train from Paris Gare de Lyon to Fontainebleau-Avon, then a bus.',
  eat: 'The town centre, which is a proper town with a market, five minutes from the gates.'
},

'IDF-vaux-le-vicomte': {
  intro: [
    'Vaux-le-Vicomte was built between 1658 and 1661 for Nicolas Fouquet, Louis XIV’s finance superintendent, who hired Le Vau as architect, Le Brun as painter and Le Nôtre as garden designer. It was the first time those three worked together, and the result is the prototype for Versailles.',
    'On 17 August 1661 Fouquet held a party for the king: six thousand guests, a Molière premiere, fireworks and a service of solid gold plate. Nineteen days later he was arrested for embezzlement, tried, and imprisoned for life. Louis took the three designers, a good deal of the furniture and the orange trees, and started Versailles.',
    'Whether the party caused the arrest is argued; Colbert had been building the case for some time. What is certain is that Vaux is more coherent than Versailles because it was built in three years rather than fifty, it is privately owned and restored by one family since 1875, and it has a fraction of the visitors.'
  ],
  see: [
    { n: 'The gardens',
      d: 'Le Nôtre’s first major work, with forced perspective and water that only resolves from specific points.' },
    { n: 'The Grand Salon',
      d: 'Oval, under the dome, with Le Brun’s ceiling left unfinished when Fouquet was arrested.' },
    { n: 'The grottoes and the Gerbe',
      d: 'At the far end of the garden, where the design reveals that the distances were not what they appeared.' },
    { n: 'The kitchens and cellars',
      d: 'Below stairs, with the equipment for the kind of dinner that destroyed its owner.' },
    { n: 'The candlelit evenings',
      d: 'Two thousand candles through the house and gardens on Saturday evenings in summer, which is the way to see it.' },
    { n: 'The carriage museum',
      d: 'In the stables, with nineteenth-century coaches and harness, included in the ticket.' }
  ],
  when: 'Mid-March to early November, plus a Christmas opening. Saturday evenings in summer for the candles.',
  stay: 'Four hours.',
  move: 'Forty minutes by train from Paris Gare de Lyon to Verneuil-l’Étang, then a shuttle. A car is easier.',
  eat: 'Two restaurants on the estate, one in the old stables.'
},

'IDF-auvers-sur-oise': {
  intro: [
    'Van Gogh arrived at Auvers-sur-Oise on 20 May 1890 from the asylum at Saint-Rémy, took a room above the Auberge Ravoux for three francs fifty a night, and in seventy days painted around seventy-five canvases. On 27 July he shot himself in a field outside the village and died two days later in that room.',
    'The village has not changed enough to break the connection. The church he painted is there, the town hall is there, the wheat fields are there, and around twenty markers through the streets put a reproduction where each canvas was made, which is an unusually direct thing to be able to do.',
    'Pissarro, Cézanne, Daubigny and Corot all worked here before him, drawn by the Oise valley light, which is why Dr Gachet, an amateur painter and homeopath, was in the village at all and why Theo sent his brother to him. Van Gogh and Theo are buried side by side in the cemetery above the fields.'
  ],
  see: [
    { n: 'The Auberge Ravoux',
      d: 'His room preserved empty, as it has been since his death, which is the most affecting room in France.' },
    { n: 'The church',
      d: 'Notre-Dame d’Auvers, painted in June 1890, and recognisable from the canvas without effort.' },
    { n: 'The wheat fields',
      d: 'Above the village, the subject of the last canvases, and where he shot himself.' },
    { n: 'The graves',
      d: 'Vincent and Theo side by side in the cemetery, covered in ivy taken from Gachet’s garden.' },
    { n: 'The Maison du Docteur Gachet',
      d: 'Where he was treated and where he painted the Gachet portrait, now open as a museum.' },
    { n: 'The canvas markers',
      d: 'Around twenty reproductions placed where each was painted, which makes the village a walkable sequence.' }
  ],
  when: 'April to October, when the museums and the auberge are open. Summer for the wheat.',
  stay: 'Half a day.',
  move: 'An hour from Paris Gare du Nord or Saint-Lazare with one change, with a direct train on summer weekends.',
  eat: 'The Auberge Ravoux restaurant downstairs, which does a fixed menu in the original dining room.'
},

'IDF-chantilly': {
  intro: [
    'Chantilly is two things: the Musée Condé, which holds the second-largest collection of pre-1850 paintings in France after the Louvre, and the Grandes Écuries, a stable block built in 1719 for two hundred and forty horses and five hundred hounds because its owner believed he would be reincarnated as a horse.',
    'The collection was assembled by Henri d’Orléans, Duc d’Aumale, who left it to the Institut de France on condition that nothing ever be moved or lent. That is why the paintings are still hung salon-style, frame to frame, in the order he chose, which is a nineteenth-century display preserved as such.',
    'It also holds the Très Riches Heures du Duc de Berry, the most celebrated illuminated manuscript in existence, shown in facsimile with the original kept dark. The estate has Le Nôtre gardens, a hamlet that inspired Marie-Antoinette’s, and a racecourse that hosts the Prix du Jockey Club.'
  ],
  see: [
    { n: 'The Musée Condé',
      d: 'Raphael, Botticelli, Clouet, Poussin and Ingres, hung salon-style exactly as the Duc left them, by his will.' },
    { n: 'Les Très Riches Heures',
      d: 'The great illuminated manuscript, shown in facsimile, with the original preserved in the dark.' },
    { n: 'The Grandes Écuries',
      d: 'A 1719 stable for two hundred and forty horses, with equestrian demonstrations in the central ring.' },
    { n: 'The Le Nôtre gardens',
      d: 'Canals, parterres and a Grand Canal longer than the one at Versailles.' },
    { n: 'The Hameau',
      d: 'A rustic hamlet of 1775 that Marie-Antoinette copied at Trianon, with a dairy serving cream.' },
    { n: 'The cream',
      d: 'Crème Chantilly was named here, and the hamlet dairy still serves it, which is the correct way to finish.' }
  ],
  when: 'Year round. Closed Tuesdays in winter. June for the Prix de Diane.',
  stay: 'Five hours.',
  move: 'Twenty-five minutes by train from Paris Gare du Nord to Chantilly-Gouvieux, then a walk or shuttle.',
  eat: 'La Capitainerie in the château basement, or the hamlet for cream and pastries.'
},

'IDF-disneyland-paris': {
  intro: [
    'Disneyland Paris opened in April 1992 as Euro Disney, on two thousand two hundred and thirty hectares east of Paris, and it is now the most visited theme park in Europe with around fifteen million visitors a year. It is also the largest single-site employer in the Île-de-France.',
    'It did not start well. French intellectuals called it a cultural Chernobyl, attendance missed projections badly, the hotels were empty and the company nearly went under in 1994. What fixed it was dropping the alcohol ban, repricing, renaming, and accepting that European visitors stay longer and spend differently.',
    'There are two parks. Disneyland Park is the castle one, with a Sleeping Beauty castle that is taller and more stylised than the American versions and has a dragon in the basement. Walt Disney Studios Park is the second gate, rebuilt around Marvel and Frozen areas, and is the weaker of the two.'
  ],
  see: [
    { n: 'Le Château de la Belle au Bois Dormant',
      d: 'Taller and more stylised than its American counterparts, with stained glass upstairs and a dragon beneath.' },
    { n: 'Phantom Manor',
      d: 'The Paris version of the Haunted Mansion, with a darker western storyline that exists nowhere else.' },
    { n: 'Pirates of the Caribbean',
      d: 'Widely held to be the best version of the ride in any Disney park, with the sequence reversed.' },
    { n: 'Big Thunder Mountain',
      d: 'Built on an island in the lake, with a tunnel under the water, which the other versions do not have.' },
    { n: 'Walt Disney Studios Park',
      d: 'The second gate, with the Avengers Campus and Ratatouille ride, and a long rebuilding programme under way.' },
    { n: 'Disney Village',
      d: 'Between the parks and the hotels, free to enter, with restaurants and a cinema.' }
  ],
  when: 'Avoid French and British school holidays and July and August. Midweek in term time is a different experience.',
  stay: 'Two days for both parks, or one long day for Disneyland Park alone.',
  move: 'RER A to Marne-la-Vallée–Chessy, forty minutes from central Paris, with TGV services direct from several cities.',
  eat: 'Book a table service restaurant in advance. The counter service queues at lunch are long.'
},

'IDF-provins': {
  intro: [
    'Provins was one of the great fair towns of medieval Champagne, where merchants from Flanders and Italy met twice a year under the protection of the Counts of Champagne, and the wealth of those fairs paid for the walls, the towers and the underground warehouses that are still there.',
    'The fortifications are the best preserved medieval town walls in the Île-de-France: around one and a quarter kilometres of the original five, with twenty-two towers, and the twelfth-century Tour César on the high ground. The town is a UNESCO site on the strength of them.',
    'Underneath there are several kilometres of tunnels cut into the chalk, used as cellars, warehouses and later as meeting rooms by eighteenth-century guilds who left graffiti on the walls. Provins also gave Europe the red rose, brought back from Damascus in the thirteenth century, and the Lancastrian emblem comes from here.'
  ],
  see: [
    { n: 'The ramparts',
      d: 'Around a kilometre and a quarter of twelfth-century wall with twenty-two towers, walkable along the outside.' },
    { n: 'La Tour César',
      d: 'A twelfth-century keep on the high ground, climbable, with a view over the Brie plain.' },
    { n: 'The souterrains',
      d: 'Chalk tunnels under the upper town, used as warehouses and guild rooms, with centuries of graffiti.' },
    { n: 'La Grange aux Dîmes',
      d: 'A twelfth-century merchants’ hall with a vaulted undercroft, now showing the fairs.' },
    { n: 'The medieval shows',
      d: 'Falconry, jousting and siege machines, run through the summer, which are well done rather than embarrassing.' },
    { n: 'The rose garden',
      d: 'The Provins rose, brought from Damascus in the thirteenth century, and the source of the Lancastrian red rose.' }
  ],
  when: 'April to October for the shows and the gardens. The medieval festival is in June.',
  stay: 'A full day.',
  move: 'An hour and twenty by train from Paris Gare de l’Est.',
  eat: 'Restaurants in the upper town, and the local niflettes, which are a pastry particular to Provins.'
},

'IDF-rambouillet': {
  intro: [
    'The Forêt de Rambouillet is around twenty-two thousand hectares of oak, beech and pine fifty kilometres south-west of Paris, the remnant of a royal hunting forest, with some two hundred ponds and lakes in it and a network of marked paths that makes it the easiest proper walking within reach of the city.',
    'The château at its centre was bought by Louis XVI in 1783 and is still a presidential residence, which is why parts of it are closed. In its park he built the Laiterie de la Reine, a model dairy in the form of a Doric temple with a marble grotto, as a gift for Marie-Antoinette, who was reportedly unimpressed.',
    'The Bergerie Nationale, founded in 1786, holds the Mérinos de Rambouillet, a sheep flock descended directly from Spanish merinos given to Louis XVI and bred without outside blood since, which makes it one of the oldest continuously maintained flocks in the world. There is also a working farm open to visitors.'
  ],
  see: [
    { n: 'The forest paths',
      d: 'Marked routes through twenty-two thousand hectares, with ponds and heath, and genuinely few people on them.' },
    { n: 'La Laiterie de la Reine',
      d: 'A Doric temple dairy with a marble grotto, built for Marie-Antoinette in the château park.' },
    { n: 'The Bergerie Nationale',
      d: 'The merino flock established in 1786 and bred without outside blood since, with a working farm attached.' },
    { n: 'The château',
      d: 'A presidential residence, partly open, with the room Napoleon stayed in on his way back from Waterloo.' },
    { n: 'Espace Rambouillet',
      d: 'A wildlife park in the forest with deer, boar and a raptor flying display.' },
    { n: 'The Vallée de Chevreuse',
      d: 'Immediately north: the regional park with Port-Royal, the Château de Breteuil and good cycling.' }
  ],
  when: 'Year round. Autumn for colour and the deer rut; spring for the woodland flowers.',
  stay: 'A full day.',
  move: 'Thirty-five minutes by train from Paris Montparnasse to Rambouillet.',
  eat: 'The town centre, or carry food for the forest.'
},

'NOR-mont-saint-michel': {
  intro: [
    'Mont-Saint-Michel is a granite island eighty metres high in a bay where the tidal range reaches fourteen metres, which is among the largest in Europe. The abbey on top has been built and rebuilt since 708, when a bishop of Avranches founded an oratory after, by his account, the archangel Michael burned a hole in his skull to make the point.',
    'The engineering is what makes it remarkable. The Romanesque abbey church is built on three crypts that carry its transepts out over the rock face, and the thirteenth-century Merveille stacks a cloister, a refectory, a knights’ hall and an almonry in three storeys up the north side. The spire reaches a hundred and seventy metres above sea level.',
    'It is also the most visited site in France outside Paris, with around two and a half million people a year through a village street two metres wide in places. The causeway was replaced in 2014 with a bridge that lets the tide scour the bay, so the mount becomes a true island several times a year.'
  ],
  see: [
    { n: 'The abbey church',
      d: 'Romanesque nave and flamboyant choir, built on three crypts that carry the weight out over the rock.' },
    { n: 'La Merveille',
      d: 'The thirteenth-century north range, with the cloister and refectory stacked three storeys up the cliff.' },
    { n: 'The cloister',
      d: 'Two hundred and twenty-seven columns in staggered rows, apparently floating, with the bay beyond.' },
    { n: 'The grande roue',
      d: 'A treadwheel from the period when the abbey was a prison, worked by men to haul supplies up the rock.' },
    { n: 'The spring tides',
      d: 'Thirty-six to forty-eight hours after a new or full moon, when the water surrounds the mount entirely.' },
    { n: 'The bay crossing',
      d: 'Guided walks barefoot across the sands, which is the historic approach and needs a guide for the quicksand.' }
  ],
  when: 'Check the tide tables and go for a big one. Evening visits in summer, when the day coaches have left.',
  stay: 'Half a day, or stay on the mount overnight to have it at dawn.',
  move: 'Park at the visitor centre and take the shuttle or walk the two and a half kilometres. Trains to Rennes or Avranches.',
  eat: 'The village restaurants are expensive and mediocre. La Mère Poulard’s omelette is a performance rather than a meal.'
},

'NOR-d-day-beaches': {
  intro: [
    'On 6 June 1944 around a hundred and fifty-six thousand Allied troops landed on eighty kilometres of Norman coast between the Orne and the Cotentin, across five beaches given the codenames Utah, Omaha, Gold, Juno and Sword. It was the largest amphibious operation ever mounted.',
    'The landscape still carries it. The Pointe du Hoc cliff is a field of craters with its casemates intact, the Mulberry harbour caissons at Arromanches sit in the water offshore, the Longues-sur-Mer battery still has its guns in place, and Omaha, where the American first and twenty-ninth divisions took the heaviest casualties of the day, is a long flat beach with a bluff behind it that explains why.',
    'There are twenty-seven war cemeteries in Normandy. The American cemetery at Colleville-sur-Mer holds nine thousand three hundred and eighty-eight graves above Omaha; the German cemetery at La Cambe holds over twenty-one thousand. Doing the coast properly takes two days and a car.'
  ],
  see: [
    { n: 'Pointe du Hoc',
      d: 'A cliff taken by Rangers climbing with ropes, still a field of craters with the casemates in place.' },
    { n: 'Omaha Beach and Colleville',
      d: 'The American cemetery of nine thousand three hundred and eighty-eight graves on the bluff above the beach.' },
    { n: 'Arromanches',
      d: 'Where Mulberry B was built, with the caissons still visible offshore and a museum explaining the harbour.' },
    { n: 'Longues-sur-Mer',
      d: 'The only German battery on the coast with its original guns still in the casemates.' },
    { n: 'Pegasus Bridge',
      d: 'Taken by glider troops ten minutes after midnight, the first action of the invasion, with the original bridge beside the museum.' },
    { n: 'Mémorial de Caen',
      d: 'The best single museum on the campaign and on the wider war, which is the right place to begin.' }
  ],
  when: 'April to October. Early June for the commemorations, which fill every hotel for fifty kilometres.',
  stay: 'Two days.',
  move: 'A car is essential; the sites are spread over eighty kilometres with little public transport. Guided day tours run from Bayeux and Caen.',
  eat: 'Bayeux, Port-en-Bessin for fish, and the farm restaurants inland.'
},

'NOR-bayeux': {
  intro: [
    'Bayeux was the first French town liberated after D-Day, on 7 June 1944, and because the German garrison withdrew rather than fought, it came through the Normandy campaign essentially undamaged, which is why its medieval centre is intact when Caen and Saint-Lô were flattened.',
    'It holds the Bayeux Tapestry, which is not a tapestry but an embroidery: sixty-eight and a half metres of wool on linen, made within about twenty years of 1066, telling the Norman account of the conquest of England in fifty-eight scenes with a Latin commentary. It is the most important narrative artwork to survive from the eleventh century.',
    'The cathedral it was made for is Norman Romanesque below and Gothic above, and the town around it is lace-making, water mills on the Aure and stone houses. It is also the best base for the landing beaches, which are fifteen minutes north.'
  ],
  see: [
    { n: 'The Bayeux Tapestry',
      d: 'Sixty-eight and a half metres of eleventh-century embroidery, with an audio guide that walks the length of it.' },
    { n: 'The cathedral',
      d: 'Romanesque crypt and nave arcades under a Gothic upper church, with the original tapestry display place.' },
    { n: 'The old town',
      d: 'Stone and timber houses along the Aure with water wheels, undamaged in 1944.' },
    { n: 'The British war cemetery',
      d: 'Four thousand six hundred and forty-eight graves, the largest Commonwealth cemetery in France.' },
    { n: 'Musée Mémorial de la Bataille de Normandie',
      d: 'On the eighty-day campaign that followed the landings, which the beach museums largely skip.' },
    { n: 'The lace',
      d: 'A conservatory in the old bishop’s palace where Bayeux lace is still made and demonstrated.' }
  ],
  when: 'Year round. Book the tapestry ahead in summer. A long closure for the museum’s renovation is planned; check.',
  stay: 'Two nights as the base for the beaches.',
  move: 'Two hours by train from Paris Saint-Lazare. The town is walkable; the beaches need a car or a tour.',
  eat: 'The rue Saint-Jean and the rue Saint-Martin. Normandy cream, cider and the Bayeux andouille.'
},

'NOR-etretat': {
  intro: [
    'The cliffs at Étretat are chalk, up to ninety metres, and the sea has cut three arches and a needle out of them: the Porte d’Aval with the Aiguille beside it to the west, and the Porte d’Amont to the east. The shape of them is why Monet painted the place more than eighty times.',
    'Boudin, Courbet, Monet and Matisse all worked here, and Maupassant grew up in the town and said the Porte d’Aval looked like an elephant putting its trunk in the water, which once said cannot be unseen. Maurice Leblanc set the Arsène Lupin novel L’Aiguille Creuse in the needle.',
    'The walk is the point. A path climbs each side of the bay onto the clifftop, with the falaise d’Aval to the south-west past the golf course and the chapel of Notre-Dame-de-la-Garde on the north-east headland. The beach itself is shingle and the water is cold.'
  ],
  see: [
    { n: 'The Porte d’Aval and the Aiguille',
      d: 'The arch and the seventy-metre needle to the south-west, best from the clifftop above or at low tide from the beach.' },
    { n: 'The Porte d’Amont',
      d: 'The northern arch, under the chapel headland, with the Manneporte beyond it.' },
    { n: 'The clifftop walk',
      d: 'Paths up both sides of the bay onto ninety metres of chalk, which is where the views actually are.' },
    { n: 'Notre-Dame-de-la-Garde',
      d: 'A seamen’s chapel on the north headland, rebuilt after the war, with the bay below it.' },
    { n: 'Les Jardins d’Étretat',
      d: 'Clipped topiary gardens on the cliff with contemporary sculpture, laid out over an actress’s 1905 garden.' },
    { n: 'Low tide',
      d: 'When the shore platform opens up and you can walk under the Porte d’Aval. Check the times before going.' }
  ],
  when: 'April to October. Weekdays, because summer weekends bring the whole of Rouen and Le Havre.',
  stay: 'Half a day.',
  move: 'Two hours by train from Paris to Le Havre or Bréauté, then a bus. A car is much easier.',
  eat: 'The town has a line of restaurants on the seafront. Fish, moules and Normandy cider.'
},

'NOR-honfleur': {
  intro: [
    'Honfleur is a port at the mouth of the Seine whose Vieux Bassin, dug in 1681, is lined with tall narrow slate-fronted houses of five and six storeys, built that way because ground rent was charged on frontage. It is one of the most painted harbours in Europe.',
    'Boudin was born here and taught the young Monet to paint outdoors on this quay, which is a reasonable claim to being where Impressionism began. The Saint-Siméon farm outside the town was where Boudin, Jongkind, Courbet and Monet all stayed in the 1860s.',
    'The church of Sainte-Catherine is the other remarkable thing: the largest timber church in France, built by shipwrights after the Hundred Years War using shipbuilding technique, with a double nave like two upturned hulls and a bell tower standing separately across the square.'
  ],
  see: [
    { n: 'The Vieux Bassin',
      d: 'Tall slate-fronted houses round a 1681 dock, which is the image of Normandy for most people.' },
    { n: 'Sainte-Catherine',
      d: 'The largest timber church in France, built by shipwrights with a double nave like two upturned hulls.' },
    { n: 'Musée Eugène Boudin',
      d: 'Boudin, Jongkind, Monet and Dufy, with the Normandy coast as the through line.' },
    { n: 'The Greniers à Sel',
      d: 'Two seventeenth-century salt warehouses, used for concerts and exhibitions, with enormous timber roofs.' },
    { n: 'The Côte de Grâce',
      d: 'The hill above with a chapel and a view over the Seine estuary and the Pont de Normandie.' },
    { n: 'The Pont de Normandie',
      d: 'Eight hundred and fifty-six metres of cable-stayed span across the estuary, which was the longest in the world in 1995.' }
  ],
  when: 'April to October. Honfleur is extremely busy in July and August; go in May or September.',
  stay: 'A night.',
  move: 'Two hours from Paris by train to Deauville or Le Havre, then a bus. A car is simpler.',
  eat: 'Fish and shellfish on the quay, which is overpriced, or the side streets, which are not.'
},

'NOR-rouen': {
  intro: [
    'Rouen was the capital of the Duchy of Normandy and one of the largest cities in medieval Europe, and it is where Joan of Arc was tried and burned in 1431, in the Place du Vieux-Marché, where a modern church with a roof shaped like a flame now marks the spot.',
    'The cathedral is the tallest in France at a hundred and fifty-one metres, and Monet painted its west front over thirty times in 1892 and 1893, working from a window opposite at different hours to record the light rather than the building. The Musée des Beaux-Arts holds one of those canvases.',
    'The old centre has around two thousand timber-framed houses, the fourteenth-century Gros-Horloge spanning a street on an arch, and the Aître Saint-Maclou, a plague cemetery whose timber galleries are carved with skulls and bones. Half of it was destroyed in 1944 and rebuilt in the original materials.'
  ],
  see: [
    { n: 'The cathedral',
      d: 'A hundred and fifty-one metres, the tallest in France, with the west front Monet painted thirty times.' },
    { n: 'The Gros-Horloge',
      d: 'A fourteenth-century astronomical clock on an arch over the street, with the works and the belfry climbable.' },
    { n: 'Aître Saint-Maclou',
      d: 'A plague cemetery with timber galleries carved with skulls, bones and gravediggers’ tools.' },
    { n: 'Place du Vieux-Marché',
      d: 'Where Joan was burned in 1431, with a modern church whose roof is shaped as a flame.' },
    { n: 'Musée des Beaux-Arts',
      d: 'One of the best collections outside Paris, with Caravaggio, Velázquez, Monet and a Géricault room.' },
    { n: 'Saint-Maclou and Saint-Ouen',
      d: 'Two flamboyant Gothic churches, the second with an interior larger than the cathedral’s.' }
  ],
  when: 'Year round. The Armada tall ships festival comes every four to six years and fills the city.',
  stay: 'Two nights.',
  move: 'An hour and a quarter by train from Paris Saint-Lazare. The centre is walkable.',
  eat: 'Canard à la rouennaise, Normandy cheeses and cider. The rue Martainville and the market square.'
},

'NOR-cherbourg-cotentin': {
  intro: [
    'The Cotentin is the peninsula that sticks out of Normandy towards England, and its north and west coasts are the emptiest part of the region: granite headlands, long empty beaches, hedged bocage inland, and a landscape that has more in common with Cornwall than with the rest of Normandy.',
    'Cherbourg at the top has the largest artificial harbour in the world, begun under Louis XVI and finished in 1853, and the transatlantic terminal built in 1933, which is now the Cité de la Mer. It holds Le Redoutable, a decommissioned ballistic missile submarine that visitors walk through, and a Titanic exhibition, since Cherbourg was her last European port of call.',
    'South and west, the Nez de Jobourg cliffs are among the highest in Europe at a hundred and twenty-eight metres, the Cap de la Hague is wild and almost empty, and Barneville-Carteret and the west coast beaches are long enough to lose everyone on.'
  ],
  see: [
    { n: 'La Cité de la Mer',
      d: 'In the 1933 transatlantic terminal, with the submarine Le Redoutable walked through end to end.' },
    { n: 'Nez de Jobourg',
      d: 'Cliffs of a hundred and twenty-eight metres at the end of the Hague, with a coast path along the top.' },
    { n: 'Cap de la Hague',
      d: 'Granite, heath and almost no buildings, which is the emptiest landscape in Normandy.' },
    { n: 'Barfleur and Saint-Vaast',
      d: 'Two small granite ports on the east coast, the second with Tatihou island reachable at low tide.' },
    { n: 'The west coast beaches',
      d: 'Long dune beaches from Barneville-Carteret south, with wind and almost nobody.' },
    { n: 'Utah Beach',
      d: 'At the southern end of the peninsula, with a good museum and the Sainte-Mère-Église airborne sites inland.' }
  ],
  when: 'May to September. The coast is exposed and the weather is Atlantic in any month.',
  stay: 'Two or three nights.',
  move: 'Three hours by train from Paris to Cherbourg. A car is necessary for the coast.',
  eat: 'Saint-Vaast oysters, Barfleur mussels, and the Cotentin lamb raised on the salt meadows.'
},

'NOR-deauville-trouville': {
  intro: [
    'Deauville and Trouville face each other across the mouth of the Touques and have been resorts since the 1860s, when the Duc de Morny put a railway here and built a town for Parisians to be seen in. They remain, in different ways, exactly that.',
    'Deauville is the planned one: a casino, two racecourses, polo grounds, half-timbered villas and the Planches, a boardwalk of 1923 along the sand with beach huts named after the film stars who have come for the American film festival since 1975. It is expensive and knows it.',
    'Trouville across the bridge is the older and more ordinary town, with a working fishing port, a fish market on the quay, and a beach that Boudin and Monet both painted in the 1860s. Most people prefer it. The two together are an hour and a half from Paris, which is the whole business model.'
  ],
  see: [
    { n: 'Les Planches',
      d: 'Deauville’s 1923 boardwalk, with the parasols and the beach huts named for film stars.' },
    { n: 'Trouville fish market',
      d: 'On the quay, with oysters and shellfish eaten standing up at the counters behind the stalls.' },
    { n: 'The racecourses',
      d: 'Clairefontaine and La Touques, with the August meetings and the yearling sales that draw international money.' },
    { n: 'The villas',
      d: 'Belle époque half-timbering through both towns, which is the style that spread along this whole coast.' },
    { n: 'The casino',
      d: 'Opened 1912, the setting for a good deal of French cinema, and still operating in full.' },
    { n: 'The American film festival',
      d: 'Early September since 1975, which fills Deauville and is the town’s best week.' }
  ],
  when: 'June to September for the beach. August for the races, September for the festival.',
  stay: 'A night or a weekend.',
  move: 'Two hours by direct train from Paris Saint-Lazare to Trouville-Deauville.',
  eat: 'Trouville for fish at honest prices, Deauville for the dining rooms. Normandy cream and cider in both.'
},

'NOR-camembert-pays-auge': {
  intro: [
    'The Pays d’Auge is the Normandy of the imagination: hedged pasture, apple orchards, half-timbered farms with brick infill, and cattle. It also produces three of the four great Normandy cheeses, Camembert, Livarot and Pont-l’Évêque, and the only appellation calvados in the region.',
    'Camembert the village is tiny and has a museum and a working farm dairy. The cheese was supposedly developed there by Marie Harel in 1791 on the advice of a priest she was sheltering from the Revolution, which is a good story that is probably partly true; the round wooden box that let it travel came a century later.',
    'The pleasure of the area is driving the cider route between Cambremer and Beuvron-en-Auge, stopping at farms that sell cider, pommeau and calvados from the door. Beuvron and Beaumont-en-Auge are among the best-preserved timber villages in France.'
  ],
  see: [
    { n: 'Beuvron-en-Auge',
      d: 'A square of half-timbered houses with a covered market hall, which is the picture-book village of the region.' },
    { n: 'The Route du Cidre',
      d: 'Forty kilometres signed between Cambremer and Beuvron, with farms selling cider, pommeau and calvados.' },
    { n: 'Camembert',
      d: 'The village, with the Maison du Camembert and the Durand farm dairy, which still makes it by hand and by ladle.' },
    { n: 'Livarot',
      d: 'For the cheese bound with five strips of sedge, which is why it is called the colonel.' },
    { n: 'Château de Crèvecœur',
      d: 'A moated timber-framed manor with a working forge and a restored twelfth-century motte.' },
    { n: 'Saint-Pierre-sur-Dives',
      d: 'An eleventh-century market hall rebuilt after 1944, with a large Monday market under it.' }
  ],
  when: 'April to October. September and October for the apple harvest and the pressing.',
  stay: 'Two nights.',
  move: 'A car is essential. Lisieux is the rail head, an hour and three quarters from Paris.',
  eat: 'Tripes à la mode de Caen, teurgoule, the four cheeses and the cider. Farm restaurants rather than towns.'
},

'NOR-giverny-vernon': {
  intro: [
    'Château Gaillard was built by Richard the Lionheart in 1197 and 1198 above Les Andelys on the Seine, in under two years, to block the French king from the lower river and from Rouen. Richard is said to have boasted he could hold it if its walls were made of butter.',
    'It was the most advanced fortification in Europe when it was built, with concentric baileys, a machicolated inner curtain and no blind angles, and it was a demonstration of what Richard had learned on crusade. Philippe Auguste took it in 1204 after an eight-month siege, by mining and by getting men in through a latrine chute.',
    'What is left is a ruin on a chalk spur with the Seine looping two hundred metres below, which is one of the great views in Normandy. The walk up from Le Petit Andely takes twenty minutes and the ruin is open in the warmer half of the year.'
  ],
  see: [
    { n: 'The keep',
      d: 'The inner bailey with its machicolated curtain, which was the most advanced design in Europe in 1198.' },
    { n: 'The view',
      d: 'The Seine looping two hundred metres below with the chalk cliffs opposite, which is the reason to climb.' },
    { n: 'The siege works',
      d: 'The outer bailey and the ditches that Philippe Auguste’s engineers mined through in 1204.' },
    { n: 'Le Petit Andely',
      d: 'The riverside village below, with a Gothic church and timber houses, where the walk starts.' },
    { n: 'The Seine loop',
      d: 'A viewpoint on the opposite bank at the Côte des Deux Amants, reached by car, with the whole meander.' },
    { n: 'Giverny',
      d: 'Twenty-five minutes upstream, which is how most visitors combine the two.' }
  ],
  when: 'The ruin opens from spring to autumn. The view works year round from outside the walls.',
  stay: 'Two hours.',
  move: 'An hour from Paris by train to Vernon then a bus, or by car.',
  eat: 'Le Petit Andely by the river, which has several restaurants with terraces.'
},

'NOR-falaise': {
  intro: [
    'Falaise is where William the Conqueror was born, in or around 1028, in the castle on the rock that gives the town its name. The keep that stands there now is his son Henry I’s, built around 1123, with a second square keep added later and a round Philippe Auguste tower after the French took Normandy.',
    'The castle was restored in the 1990s in a way that caused considerable argument, with modern materials used openly rather than imitating the medieval work. Whatever the merits of that, the interiors are legible in a way most ruined keeps are not.',
    'The town was almost entirely destroyed in August 1944 in the closing of the Falaise pocket, in which the German Seventh Army was encircled and some ten thousand men were killed and fifty thousand captured. The Mémorial des Civils covers what the Normandy campaign did to the population, which the beach museums largely do not.'
  ],
  see: [
    { n: 'The keep',
      d: 'Henry I’s around 1123, with a second keep and a Philippe Auguste tower, restored in deliberately modern materials.' },
    { n: 'Mémorial des Civils',
      d: 'On what the 1944 campaign did to Norman civilians, which is the subject nobody else covers.' },
    { n: 'The Falaise pocket',
      d: 'The battlefield east of town, with markers along the roads where the encirclement closed in August 1944.' },
    { n: 'The William statue',
      d: 'An equestrian bronze in the square below the castle, with the first six dukes of Normandy round the base.' },
    { n: 'La Fontaine d’Arlette',
      d: 'Where William’s mother was, by the legend, seen washing linen by Duke Robert.' },
    { n: 'Automates Avenue',
      d: 'A collection of animated Paris department store window displays from the 1920s to the 1950s, which is odd and good.' }
  ],
  when: 'April to October for the castle. Year round for the memorial.',
  stay: 'Half a day.',
  move: 'Forty minutes by car or bus from Caen.',
  eat: 'The town centre. This is tripes and cider country.'
},

'BRE-carnac': {
  intro: [
    'The alignments at Carnac are around three thousand standing stones set in parallel rows over four kilometres, erected between roughly 4500 and 3300 BC, which makes them the largest concentration of megaliths anywhere in the world and considerably older than Stonehenge in its finished form.',
    'What they were for is not known. The rows run broadly east to west, they are graded by height with the tallest at the western ends, and they are too long and too many to be a single monument built to a single plan; the current reading is centuries of accumulation with a ceremonial and probably processional function.',
    'There are three main groups, Ménec, Kermario and Kerlescan, plus the Saint-Michel tumulus, the Table des Marchands at Locmariaquer with a carved ceiling slab, and the Grand Menhir Brisé nearby, which at twenty metres and some three hundred tonnes was the largest single stone ever raised in prehistoric Europe before it fell.'
  ],
  see: [
    { n: 'The Ménec alignment',
      d: 'Over a thousand stones in eleven rows, a kilometre long, with a stone circle at each end.' },
    { n: 'Kermario',
      d: 'The most dramatic of the three groups, with the largest stones and a dolmen at its eastern end.' },
    { n: 'Table des Marchands',
      d: 'At Locmariaquer: a dolmen with a carved ceiling slab that is part of a broken menhir reused.' },
    { n: 'Le Grand Menhir Brisé',
      d: 'Twenty metres and around three hundred tonnes, now in four pieces, and the largest stone ever raised in prehistoric Europe.' },
    { n: 'Tumulus Saint-Michel',
      d: 'A mound a hundred and twenty-five metres long in the town, with a chapel on top and a view over the alignments.' },
    { n: 'The access rules',
      d: 'Fenced from April to September with guided visits only; open to walk among in the winter months.' }
  ],
  when: 'October to March to walk among the stones freely. April to September means a guided visit.',
  stay: 'Half a day.',
  move: 'Train to Auray, then a bus, or by car. Bicycles are a good way to link the three alignments.',
  eat: 'Carnac-Plage in summer, or La Trinité-sur-Mer for oysters.'
},

'BRE-saint-malo': {
  intro: [
    'Saint-Malo is a walled city on a granite island joined to the shore by a causeway, and it was the base of the corsairs: privateers licensed by the French crown to take English and Dutch shipping, who made the town rich enough to be effectively independent for a period in the seventeenth century.',
    'Eighty per cent of the intramuros was destroyed in August 1944 during a two-week siege, and what stands now was rebuilt over a dozen years in the original granite to the original street plan, which was done well enough that most visitors do not realise. The ramparts themselves survived and can be walked right round.',
    'The tide here is among the biggest in Europe, with a range of over thirteen metres, which uncovers a vast shore and the islands of Grand Bé, where Chateaubriand is buried, and Petit Bé with its fort. Both can be walked to at low water and not at high.'
  ],
  see: [
    { n: 'The ramparts',
      d: 'A complete circuit of about two kilometres above the city, which is the best introduction and is free.' },
    { n: 'Le Grand Bé',
      d: 'Chateaubriand’s grave on an island facing the open sea, reachable on foot at low tide only.' },
    { n: 'The tides',
      d: 'Over thirteen metres, among the largest in Europe, which transforms the whole bay twice a day.' },
    { n: 'The cathedral',
      d: 'Saint-Vincent, Romanesque and Gothic, rebuilt after 1944, with a Jacques Cartier memorial.' },
    { n: 'Fort National',
      d: 'Vauban’s fort on a rock offshore, open at low tide, with the bay from the seaward side.' },
    { n: 'The Solidor tower and Dinard',
      d: 'Across the estuary, reached by the ferry, with belle époque villas and a coast path.' }
  ],
  when: 'April to October. Check tide tables if you want the islands. The autumn equinox tides are the biggest.',
  stay: 'Two nights.',
  move: 'Two and a half hours by TGV from Paris Montparnasse. The walled city is pedestrian.',
  eat: 'Oysters from Cancale, galettes, and the Breton butter. Avoid the main intramuros tourist streets.'
},

'BRE-belle-ile': {
  intro: [
    'Belle-Île-en-Mer is the largest of the Breton islands, eighty-four square kilometres, fourteen kilometres off Quiberon, and it has a wild Atlantic coast on one side and a sheltered inner coast on the other, which is why it supports both serious cliff walking and four harbours.',
    'The Côte Sauvage on the west is schist cut into needles, caves and the Aiguilles de Port-Coton, which Monet painted thirty-nine times in 1886 on a visit he had meant to make brief. Sarah Bernhardt bought a fort at the Pointe des Poulains and spent her summers there for thirty years.',
    'Le Palais, the main port, is behind a Vauban citadel. Sauzon is the prettier harbour. The island has around a hundred kilometres of coast path, which can be walked in four or five days, and it is the best thing to do here. Bicycles work for the interior but not for the cliffs.'
  ],
  see: [
    { n: 'The Aiguilles de Port-Coton',
      d: 'Schist needles in the surf on the Côte Sauvage, painted by Monet thirty-nine times.' },
    { n: 'The coast path',
      d: 'Around a hundred kilometres right round the island, walkable in four or five days.' },
    { n: 'The Citadelle Vauban',
      d: 'At Le Palais, a seventeenth-century fortress with a museum and a hotel inside the walls.' },
    { n: 'Pointe des Poulains',
      d: 'The north-western tip, with a lighthouse and Sarah Bernhardt’s fort, which is now a museum.' },
    { n: 'Sauzon',
      d: 'A harbour of coloured houses on the north coast, which is the prettiest village on the island.' },
    { n: 'Plage de Donnant',
      d: 'A surf beach on the wild coast with a strong undertow, spectacular and genuinely dangerous to swim.' }
  ],
  when: 'May to September. July and August bring the Paris holiday crowd and the ferries book out.',
  stay: 'Three nights minimum; a day trip wastes the journey.',
  move: 'Forty-five minutes by ferry from Quiberon. Book vehicle space weeks ahead or go without a car.',
  eat: 'Fish in Sauzon and Le Palais, and the island lamb and the Belle-Île lobster.'
},

'BRE-cote-de-granit-rose': {
  intro: [
    'The Côte de Granit Rose runs for about thirty kilometres along the north coast of Brittany between Trébeurden and Perros-Guirec, and the granite there really is pink: a two-hundred-and-eighty-million-year-old intrusion whose feldspar gives it the colour, weathered into rounded boulders the size of houses.',
    'The best of it is at Ploumanac’h, where the Sentier des Douaniers, the old customs officers’ path, runs for several kilometres between the boulders and the sea, past a lighthouse built of the same pink stone and a chaos of forms that have all been given names.',
    'Offshore are the Sept-Îles, the most important seabird reserve in France, with around twenty thousand pairs of northern gannets on Rouzic, plus puffins, razorbills and grey seals. Boats run from Perros-Guirec and land on Île aux Moines only.'
  ],
  see: [
    { n: 'Ploumanac’h',
      d: 'The pink granite chaos and the Sentier des Douaniers along it, which is the heart of the coast.' },
    { n: 'The Sept-Îles',
      d: 'France’s main seabird reserve, with twenty thousand pairs of gannets and a puffin colony.' },
    { n: 'The Phare de Mean Ruz',
      d: 'A lighthouse built from the pink granite it stands on, which is the most photographed point here.' },
    { n: 'Trégastel',
      d: 'Beaches between granite boulders, with an aquarium built underneath one of them.' },
    { n: 'The sunset light',
      d: 'When the granite goes from pink to orange to red, which is the best half hour of the day here.' },
    { n: 'Tréguier',
      d: 'Inland: a cathedral town with a timber-framed centre and the tomb of Saint Yves, patron of lawyers.' }
  ],
  when: 'May to September. Late evening for the colour in the stone.',
  stay: 'Two nights.',
  move: 'Train to Lannion, three and a half hours from Paris, then bus or car.',
  eat: 'Perros-Guirec and Ploumanac’h for fish, and the Paimpol coast for its scallops and cotriade.'
},

'BRE-dinan': {
  intro: [
    'Dinan stands on a ridge seventy-five metres above the Rance, with nearly three kilometres of medieval wall still complete round it and a fourteenth-century castle keep at one corner. It is among the best-preserved walled towns in France and it was never bombed.',
    'The old streets have around a hundred and thirty timber-framed houses, several with overhanging upper storeys carried on posts to make covered walkways, which is a form that survives in quantity almost nowhere else. The rue du Jerzual runs steeply down from the town to the port, cobbled and lined with workshops.',
    'Bertrand du Guesclin, the fourteenth-century constable of France, won a judicial duel in the main square here, and his heart is in the church of Saint-Sauveur. The Rance below is navigable to Saint-Malo, which can be done by boat on the tide.'
  ],
  see: [
    { n: 'The ramparts',
      d: 'Nearly three kilometres complete, with the Tour de l’Horloge climbable for the view over the roofs.' },
    { n: 'Rue du Jerzual',
      d: 'A steep cobbled street of timber houses and workshops running down to the port, which is the walk to do.' },
    { n: 'The castle keep',
      d: 'Fourteenth century, thirty-four metres, with a museum of the town inside it.' },
    { n: 'The timber houses',
      d: 'Around a hundred and thirty, several with overhanging storeys on posts forming covered walkways.' },
    { n: 'Saint-Sauveur',
      d: 'Romanesque and flamboyant, holding du Guesclin’s heart in the north transept.' },
    { n: 'The Rance',
      d: 'Navigable down to Saint-Malo, with boats running on the tide, and a towpath for walking or cycling.' }
  ],
  when: 'April to October. The Fête des Remparts is held in July every two years and is worth timing for.',
  stay: 'A night.',
  move: 'Three hours by train from Paris via Rennes or Dol. The town is steep and walkable.',
  eat: 'Galettes and crêpes in the old town, and the Rance port restaurants below.'
},

'BRE-vannes-golfe': {
  intro: [
    'The Golfe du Morbihan is an inland sea of about a hundred square kilometres with a mouth less than a kilometre wide, which produces currents of up to nine knots on the tide and a scatter of islands that local tradition numbers as one for each day of the year. The real count is around forty.',
    'Two are inhabited and reachable: the Île aux Moines, which is the largest and has a mild enough microclimate for palms and camellias, and the Île d’Arz. The rest are private, including Gavrinis, which has a neolithic cairn whose chamber is carved on almost every surface and is among the most important megalithic monuments in Europe.',
    'Vannes at the head of the gulf is a walled town with half-timbered houses, a cathedral and ramparts with formal gardens along the outside. The gulf is a bird reserve of international standing, with tens of thousands of waders and wildfowl in winter.'
  ],
  see: [
    { n: 'Cairn de Gavrinis',
      d: 'A neolithic chamber carved on nearly every slab, reached by boat from Larmor-Baden, and extraordinary.' },
    { n: 'Île aux Moines',
      d: 'The largest island, mild enough for palms and camellias, walkable or cyclable in a day.' },
    { n: 'Vannes old town',
      d: 'Walls, timber-framed houses, a cathedral and the gardens along the outside of the ramparts.' },
    { n: 'The boat circuit',
      d: 'A half or full day round the islands from Vannes or Port-Navalo, which is how the gulf is best understood.' },
    { n: 'The birds',
      d: 'Tens of thousands of waders and wildfowl in winter, which makes this one of the top French reserves.' },
    { n: 'The currents',
      d: 'Up to nine knots at the mouth, which is why sea kayaking here needs local knowledge.' }
  ],
  when: 'May to September for the boats and islands. Winter for the birds.',
  stay: 'Two nights.',
  move: 'Two and a half hours by TGV from Paris to Vannes. Boats from the Vannes quay.',
  eat: 'Oysters from the gulf, which are grown in it, and the Vannes market on Wednesdays and Saturdays.'
},

'BRE-pointe-du-raz': {
  intro: [
    'The Pointe du Raz is the western end of continental France in all but a few hundred metres, a granite headland seventy-two metres high running out into the Raz de Sein, a strait where the tidal race is violent enough that a Breton proverb says nobody passes it without fear or grief.',
    'The Phare de la Vieille stands in the middle of that race on a rock, and keeping it manned was among the hardest postings in the French lighthouse service until it was automated in 1995; relief crews were sometimes stranded for weeks. The Île de Sein lies eight kilometres beyond, flat, treeless and barely above sea level.',
    'The headland was being destroyed by its own popularity by the 1990s, with car parks on the point itself and the vegetation worn away. It was cleared, the car park moved back eight hundred metres, and the heath allowed to recover, which has worked.'
  ],
  see: [
    { n: 'The point',
      d: 'Seventy-two metres of granite over the race, reached on a path from the car park eight hundred metres back.' },
    { n: 'The Raz de Sein',
      d: 'The tidal race between the headland and the island, which on a spring tide in a wind is genuinely frightening to watch.' },
    { n: 'Phare de la Vieille',
      d: 'On a rock in the middle of the race, automated in 1995 after decades as the worst posting in the service.' },
    { n: 'The Baie des Trépassés',
      d: 'The bay of the dead to the north, named for the bodies that wash in, with a surf beach.' },
    { n: 'Île de Sein',
      d: 'Eight kilometres out, flat and treeless, whose entire male population joined de Gaulle in 1940.' },
    { n: 'The coast path',
      d: 'North to the Pointe du Van and the Chapelle Saint-They, which is quieter and nearly as good.' }
  ],
  when: 'Year round. A windy day is better than a calm one. Early or late to avoid the coach parties.',
  stay: 'Three hours.',
  move: 'By car from Quimper, an hour and a quarter. Buses run in summer.',
  eat: 'Audierne for fish, or the restaurants at the visitor centre, which are adequate.'
},

'BRE-concarneau': {
  intro: [
    'Concarneau is the third fishing port of France by tonnage and the first for tuna, and in the middle of its harbour sits the Ville Close, a walled town on an island of about three hectares, fortified from the fourteenth century and finished by Vauban.',
    'The walls can be walked, the single main street is now entirely shops and crêperies, and the Musée de la Pêche inside the walls is a serious museum of the industry, with a 1950s trawler moored alongside that visitors go through from the engine room up.',
    'Outside the walls the port is working rather than picturesque, with the fish auction running in the early morning and a fleet that goes to the Atlantic and the Indian Ocean. The Festival des Filets Bleus in August dates from 1905 and was founded to support sardine fishermen after the stocks collapsed.'
  ],
  see: [
    { n: 'La Ville Close',
      d: 'A walled island town of three hectares in the middle of the harbour, with a complete rampart walk.' },
    { n: 'Musée de la Pêche',
      d: 'Inside the walls, with a 1950s trawler moored outside that you go through from the engine room up.' },
    { n: 'The fish auction',
      d: 'Early morning at the working port, visitable on a guided tour, which is the real business of the town.' },
    { n: 'The ramparts',
      d: 'Vauban’s work on earlier walls, with the harbour on one side and the bay on the other.' },
    { n: 'Festival des Filets Bleus',
      d: 'In August since 1905, founded for destitute sardine fishermen and now a large Breton music festival.' },
    { n: 'Pont-Aven',
      d: 'Twenty minutes away, where Gauguin worked and the Pont-Aven school formed, with a good museum.' }
  ],
  when: 'May to September. August for the festival, which fills the town.',
  stay: 'A night.',
  move: 'Four and a half hours by train from Paris via Quimper, then a bus.',
  eat: 'Tuna, sardines and the Breton shellfish. The port side rather than the Ville Close street.'
},

'BRE-locronan': {
  intro: [
    'Locronan is a village of granite houses round a square with a fifteenth-century church, and it looks the way it does because the linen trade that built it collapsed and nobody had the money to modernise anything for two hundred years. There are no overhead cables and no modern shopfronts.',
    'It made sailcloth for the French, English and Spanish navies from the fifteenth to the eighteenth century, and the merchants’ houses on the square are the proceeds. When the trade went, the village emptied, and it was rediscovered by painters and then by film directors; Tess, Chouans and a good deal else was shot here.',
    'The Troménie is the reason the village exists where it does. It is a pardon, a Breton religious procession, walked in a twelve-kilometre circuit every sixth year around a route that follows what appears to be a much older sacred boundary, with twelve stations. The next ones fall on a six-year cycle.'
  ],
  see: [
    { n: 'The square',
      d: 'Granite merchants’ houses from the linen trade, with no cables or modern shopfronts anywhere in sight.' },
    { n: 'Église Saint-Ronan',
      d: 'Fifteenth century, with the Pénity chapel beside it holding Ronan’s carved tomb.' },
    { n: 'The Grande Troménie',
      d: 'A twelve-kilometre procession every sixth year round a route that looks far older than the Christian one.' },
    { n: 'The weaving workshops',
      d: 'Still working in the village, along with glass and other crafts, which is what keeps it from being a film set.' },
    { n: 'The Montagne de Locronan',
      d: 'Above the village, with a chapel and a view over the Bay of Douarnenez.' },
    { n: 'The light',
      d: 'Early or late, when the granite warms and the coaches have gone, which changes the village entirely.' }
  ],
  when: 'April to October. Early morning or evening, because it is small and gets very full.',
  stay: 'Two hours.',
  move: 'Twenty-five minutes by car from Quimper or Douarnenez.',
  eat: 'Crêperies on the square, and the kouign-amann, which is a Breton butter cake from this part of Finistère.'
},

'BRE-quimper': {
  intro: [
    'Quimper is the historic capital of Cornouaille, the Breton-speaking south-west of the peninsula, built where the Steir and the Odet meet, which is what the name means. It is the most Breton of the Breton cities and the one where the language is most audible.',
    'The cathedral of Saint-Corentin has a nave that bends about six degrees off the axis of the choir, which was built that way in the thirteenth century, probably to fit the marshy ground and an older chapel. Its twin spires were added in 1856 with a statue of King Gradlon between them.',
    'The faience has been made here since 1690, hand-painted with Breton figures and floral borders, and two of the original factories still operate. The Festival de Cornouaille each July is the largest Breton cultural festival, with several thousand musicians and dancers in costume.'
  ],
  see: [
    { n: 'Cathédrale Saint-Corentin',
      d: 'Thirteenth-century Gothic with a nave that bends six degrees off axis, and nineteenth-century spires.' },
    { n: 'The faience workshops',
      d: 'Made here since 1690 and still hand-painted, with factory tours and the Musée de la Faïence.' },
    { n: 'Musée des Beaux-Arts',
      d: 'With the Pont-Aven school, Breton painting and a Max Jacob room, which is better than the city’s size suggests.' },
    { n: 'The old town',
      d: 'Timber-framed houses on the rue Kéréon and around the cathedral, with the Steir running through.' },
    { n: 'Festival de Cornouaille',
      d: 'Late July, the largest Breton festival, with thousands of musicians and dancers in regional costume.' },
    { n: 'The Odet',
      d: 'Navigable down to Bénodet, with boat trips through what is called the most beautiful river in France locally.' }
  ],
  when: 'May to September. Late July for the festival.',
  stay: 'A night.',
  move: 'Four hours by TGV from Paris Montparnasse.',
  eat: 'Crêpes and galettes, the Cornouaille cider, and the Quimper strawberries in season.'
},

'BRE-brocéliande': {
  intro: [
    'The Forêt de Paimpont, about seven thousand hectares west of Rennes, has been identified since the twelfth century with Brocéliande, the forest of the Arthurian romances, and whether or not that identification has any basis, the local topography has been named for it for eight hundred years.',
    'So there is the Val sans Retour, where Morgan le Fay trapped unfaithful knights; the Fontaine de Barenton, where pouring water on the step was said to raise a storm; the Tombeau de Merlin, which is a collapsed neolithic gallery grave; and the Château de Comper, which is said to stand on the lake where Viviane raised Lancelot.',
    'It is a genuinely good forest for walking regardless of the legends: oak and beech, heath, ponds, schist outcrops, and the Église de Tréhorenteuc with a Holy Grail window and a set of stations of the cross that mix Arthurian and Christian imagery, installed by an eccentric priest in the 1940s.'
  ],
  see: [
    { n: 'Le Val sans Retour',
      d: 'A rocky valley with the Miroir aux Fées pool and the Arbre d’Or sculpture, which is the best walk here.' },
    { n: 'Église de Tréhorenteuc',
      d: 'With a Grail window and Arthurian stations of the cross, put in by a priest in the 1940s.' },
    { n: 'Fontaine de Barenton',
      d: 'In the woods above Folle-Pensée, where water on the step was said to raise a storm.' },
    { n: 'Le Tombeau de Merlin',
      d: 'A collapsed neolithic gallery grave, now a low pair of slabs where people leave notes.' },
    { n: 'Château de Comper',
      d: 'With the Centre de l’Imaginaire Arthurien and a lake said to be Viviane’s.' },
    { n: 'The forest itself',
      d: 'Seven thousand hectares of oak, beech and heath with marked paths, which is worth the day on its own.' }
  ],
  when: 'April to October. Autumn is best for the colour and the mist.',
  stay: 'A full day.',
  move: 'Forty-five minutes by car from Rennes. Public transport is thin.',
  eat: 'Paimpont village and Tréhorenteuc have crêperies and auberges.'
},

'BRE-ouessant': {
  intro: [
    'Ouessant is the westernmost point of France, twenty kilometres off Finistère across the Fromveur passage, where the tidal current runs at up to nine knots. It is fifteen square kilometres, treeless, and the whole island is a biosphere reserve.',
    'Five major lighthouses stand on or around it, which is a measure of how dangerous the water is: the Créac’h, which is among the most powerful in the world and houses a lighthouse museum, plus Nividic, La Jument, Kéréon and Le Stiff. The photograph of a keeper standing in the doorway of La Jument with a wave breaking over the tower was taken here in 1989.',
    'The island keeps a small black sheep that grazes loose on the common land from February to All Saints, and a tradition of the proella, a wax cross used in funeral rites for men lost at sea whose bodies never came back. The houses are low, white with blue or green trim, and set gable-end to the wind.'
  ],
  see: [
    { n: 'Phare du Créac’h',
      d: 'Among the most powerful lighthouses in the world, with the Musée des Phares et Balises in its base.' },
    { n: 'The coast path',
      d: 'Around forty-five kilometres of it, treeless and exposed, which is the whole point of coming.' },
    { n: 'Phare de la Jument',
      d: 'On a rock offshore, the subject of the Guichard photograph of a keeper and a breaking wave.' },
    { n: 'The Pointe de Pern',
      d: 'The western tip, a chaos of rock with the Nividic lighthouse beyond it, and nothing after that but ocean.' },
    { n: 'The black sheep',
      d: 'Grazing loose on the commons from February to November, a small island breed of their own.' },
    { n: 'Écomusée Niou Uhella',
      d: 'Two island houses furnished with the shipwreck timber the islanders built with, painted blue and white.' }
  ],
  when: 'May to September. The crossing is rough and sometimes cancelled outside that.',
  stay: 'Two nights; a day trip gives you four hours.',
  move: 'Two and a quarter hours by ferry from Le Conquet, or fifteen minutes by air from Brest. Bicycles on the island.',
  eat: 'Lamb cooked in a ragoût underground at Lampaul, and the island’s few restaurants.'
},

'LOI-chambord': {
  intro: [
    'Chambord was begun in 1519 for François I as a hunting lodge, which in his usage meant four hundred and forty rooms, two hundred and eighty-two fireplaces and eighty-four staircases on a ground plan of a keep with four towers inside a larger enclosure. He spent perhaps seven weeks of his life in it.',
    'The double-helix staircase at the centre is the famous element: two spirals winding round the same axis so that people going up and people coming down see each other through the openings but never meet. Leonardo was at Amboise as François’s guest until his death in 1519 and the attribution to him is traditional rather than documented.',
    'The roofline is the other thing. Eight hundred carved capitals, chimneys, dormers and lantern turrets crowd the top of the building into something closer to a townscape than a roof, and the terrace was built so that the court could stand on it and watch the hunt in the five thousand four hundred hectares of walled park below.'
  ],
  see: [
    { n: 'The double-helix staircase',
      d: 'Two spirals on one axis, so that people ascending and descending see each other and never meet.' },
    { n: 'The roof terrace',
      d: 'A forest of chimneys, turrets and dormers, built for the court to watch the hunt from.' },
    { n: 'The park',
      d: 'Five thousand four hundred hectares inside a thirty-two kilometre wall, with deer and boar, and bicycles for hire.' },
    { n: 'The formal gardens',
      d: 'Restored in 2017 to the eighteenth-century plan from archaeology and archive drawings.' },
    { n: 'The salamander',
      d: 'François I’s emblem, carved around three hundred times through the building.' },
    { n: 'The wartime story',
      d: 'The Louvre’s collection, the Mona Lisa included, was stored here in 1939, which the château now explains.' }
  ],
  when: 'Year round. Spring and autumn for the park and the deer rut in September and October.',
  stay: 'Three hours, more with the park.',
  move: 'By car from Blois, twenty minutes. A shuttle runs from Blois station in season.',
  eat: 'Restaurants at the gate, or carry food for the park, which has picnic areas.'
},

'LOI-chenonceau': {
  intro: [
    'Chenonceau is built across the Cher on the piers of a fortified mill, with a gallery of sixty metres spanning the river on five arches, and it is the most visited château in France after Versailles. It is also known as the château des dames for the six women who successively shaped it.',
    'Katherine Briçonnet built the first house from 1513; Diane de Poitiers, Henri II’s mistress, added the bridge; Catherine de Médicis, his widow, took it from her on his death and built the gallery on the bridge; Louise de Lorraine mourned in it in a black-painted room; Madame Dupin saved it in the Revolution; and Madame Pelouze restored it in the nineteenth century.',
    'In the Second World War the Cher was the demarcation line between occupied and Vichy France, which meant the gallery had one end in each zone, and it was used to get people across. The château was bombed in 1940 and again in 1944.'
  ],
  see: [
    { n: 'The gallery over the Cher',
      d: 'Sixty metres on five arches, built by Catherine de Médicis, with black and white tiling and both ends over water.' },
    { n: 'Diane de Poitiers’ garden',
      d: 'On the east, formal and raised above the flood level, which is the larger of the two parterres.' },
    { n: 'The kitchens',
      d: 'In the piers of the bridge, below water level, with the original ranges, larders and a butcher’s block.' },
    { n: 'The flowers',
      d: 'Arranged throughout by the château’s own florists from its cutting garden, which is unusual and noticeable.' },
    { n: 'Louise de Lorraine’s room',
      d: 'Painted black with silver tears and bones, for the mourning she kept for eleven years after Henri III’s murder.' },
    { n: 'The demarcation line',
      d: 'The Cher divided occupied from Vichy France, so the gallery crossed the border and was used for escapes.' }
  ],
  when: 'Year round. Spring and early summer for the gardens. Go at opening; it is extremely busy by eleven.',
  stay: 'Two and a half hours.',
  move: 'Twenty-five minutes by train from Tours to Chenonceaux, which drops at the gate.',
  eat: 'L’Orangerie on the estate, or the village of Chenonceaux five minutes away.'
},

'LOI-amboise': {
  intro: [
    'Amboise was the royal residence through the early Renaissance, and it is where the Italian wars came home: Charles VIII brought Italian craftsmen back after 1495, and François I spent his childhood here and later brought Leonardo da Vinci to the manor of Clos Lucé, a few hundred metres up the hill.',
    'Leonardo arrived in 1516 with the Mona Lisa among his baggage and died at Clos Lucé in 1519. He is buried in the Chapelle Saint-Hubert in the château grounds, though the identification of the remains is not certain, the original chapel having been destroyed and the bones moved.',
    'The château itself is a fragment of what it was; most was demolished after the Revolution. What remains is the royal lodging, the chapel and the Tour des Minimes, a tower with a ramp wide enough for horsemen to ride up it, plus a terrace over the Loire. The 1560 Amboise conspiracy ended with Protestant conspirators hanged from the balcony.'
  ],
  see: [
    { n: 'Chapelle Saint-Hubert',
      d: 'Flamboyant Gothic on the terrace, holding what are taken to be Leonardo’s remains.' },
    { n: 'Le Clos Lucé',
      d: 'Leonardo’s last house, with his bedroom, workshops and models of his machines built from the drawings.' },
    { n: 'The Tour des Minimes',
      d: 'A spiral ramp wide enough to ride a horse up, built so that the court could reach the terrace mounted.' },
    { n: 'The terrace',
      d: 'Over the Loire and the town, which is where the balcony hangings of 1560 took place.' },
    { n: 'The royal lodging',
      d: 'The surviving wing, with Gothic and Renaissance rooms and furniture of both periods.' },
    { n: 'The pagoda of Chanteloup',
      d: 'Three kilometres away: a forty-four metre seven-storey Chinese pagoda of 1775, all that survives of a vanished château.' }
  ],
  when: 'April to October. Clos Lucé is best in the morning before the groups.',
  stay: 'A full day for both.',
  move: 'An hour and three quarters by train from Paris Austerlitz, or twenty minutes from Tours.',
  eat: 'The town has good restaurants along the river and the rue Nationale. Touraine wines and the goat cheeses.'
},

'LOI-villandry': {
  intro: [
    'Villandry is visited for its gardens rather than its house, and specifically for the Renaissance kitchen garden: nine squares of vegetables and flowers in geometric beds, replanted twice a year, which is the most elaborate ornamental potager anywhere.',
    'The gardens are a reconstruction. Joachim Carvallo, a Spanish doctor who bought the estate in 1906, tore out the nineteenth-century English park and rebuilt the sixteenth-century layout from engravings and archaeology, and his descendants still own and run the place. The planting is organic and the figures are substantial: around a hundred and fifteen thousand plants a year.',
    'Above the potager there are the ornamental gardens of love, in four parterres representing tender, passionate, fickle and tragic love in box and yew, a water garden, a maze, a sun garden and a herb garden, with a belvedere above that lets you read the whole plan at once.'
  ],
  see: [
    { n: 'The kitchen garden',
      d: 'Nine squares of vegetables and flowers in geometric beds, replanted twice a year, around a hundred and fifteen thousand plants.' },
    { n: 'The gardens of love',
      d: 'Four box parterres for tender, passionate, fickle and tragic love, each legible once explained.' },
    { n: 'The belvedere',
      d: 'Above the terraces, from which the whole geometric plan resolves, which is essential to the visit.' },
    { n: 'The water garden',
      d: 'A classical mirror basin on the upper level, with the Cher valley beyond.' },
    { n: 'The maze and sun garden',
      d: 'Later additions, the second planted in the 2000s in loose drifts rather than geometry.' },
    { n: 'The house',
      d: 'Sixteenth century with eighteenth-century interiors and a Spanish-Moorish ceiling brought from Toledo.' }
  ],
  when: 'April to October, with the potager at its best from June to September. Night openings in July and August.',
  stay: 'Two and a half hours.',
  move: 'Twenty minutes by car west of Tours. The Loire à Vélo cycle route passes the gate.',
  eat: 'A restaurant on the estate, and the village of Villandry has a couple of options.'
},

'LOI-fontevraud': {
  intro: [
    'Fontevraud was founded around 1101 by Robert d’Arbrissel as a double monastery of men and women ruled by an abbess, which was unusual to the point of scandal, and it became the largest monastic city in Europe, with thirty-six abbesses over seven centuries, half of them of royal blood.',
    'It is the Plantagenet necropolis. Henry II, Eleanor of Aquitaine and Richard the Lionheart are all commemorated here with painted effigies, along with Isabelle of Angoulême; Eleanor retired to the abbey and died in it in 1204. The bodies were scattered at the Revolution but the effigies survive.',
    'After the Revolution it was a prison for a hundred and fifty years, until 1963, which is why the buildings survive at all and why they were in the state they were. The Romanesque kitchen, an octagonal tower with twenty chimneys built to smoke fish for a population of hundreds, is the strangest structure here.'
  ],
  see: [
    { n: 'The Plantagenet effigies',
      d: 'Henry II, Eleanor of Aquitaine, Richard the Lionheart and Isabelle of Angoulême, painted, in the abbey church.' },
    { n: 'The Romanesque kitchen',
      d: 'An octagonal tower with twenty chimneys, built to smoke fish, and unlike anything else in France.' },
    { n: 'The cloister',
      d: 'Renaissance, large, with a chapter house painted with sixteenth-century abbesses inserted into biblical scenes.' },
    { n: 'The abbey church',
      d: 'Twelfth-century Romanesque with a domed nave, stripped bare, which suits it.' },
    { n: 'The prison history',
      d: 'A hundred and fifty years as a penal institution until 1963, which the museum covers directly.' },
    { n: 'The modern art museum',
      d: 'In the old charity building, holding the Cligman collection, which is a good unexpected hour.' }
  ],
  when: 'Year round, with reduced winter hours. Spring and autumn are quietest.',
  stay: 'Three hours.',
  move: 'By car from Saumur, twenty minutes. Limited buses.',
  eat: 'The abbey has a restaurant in the old priory, which is ambitious and good, plus a bistro.'
},

'LOI-azay-le-rideau': {
  intro: [
    'Azay-le-Rideau was built between 1518 and 1527 for Gilles Berthelot, a treasurer to François I, on an island in the Indre, and it is the most purely decorative of the Loire châteaux: built for display with no defensive purpose whatever, and small enough to take in whole.',
    'Berthelot never finished it. He was implicated in the financial scandal that destroyed his colleague Semblançay, fled, and François I confiscated the house. The grand staircase, with straight flights under coffered ceilings rather than a spiral, was a new idea in France and came from Italy.',
    'The nineteenth-century owners added an English landscape park, which reflects the building in the Indre and is a large part of why it photographs the way it does. A restoration finished in 2017 returned the interiors to the Romantic-era decoration and put back a slate roof of the original pitch.'
  ],
  see: [
    { n: 'The reflection',
      d: 'The whole façade mirrored in the Indre from the park, which is the image the château is known for.' },
    { n: 'The grand staircase',
      d: 'Straight flights under coffered ceilings rather than a spiral, which was an Italian idea new to France in 1518.' },
    { n: 'The Renaissance façades',
      d: 'Decorative turrets and dormers with no defensive function at all, which is the point of the building.' },
    { n: 'The restored interiors',
      d: 'Returned in 2017 to their nineteenth-century Romantic decoration, with the furniture and hangings of that period.' },
    { n: 'The park',
      d: 'An English landscape garden of the 1820s, with the Indre diverted into channels round the house.' },
    { n: 'The village',
      d: 'Small, stone, with a Romanesque church façade, and five minutes from the gate.' }
  ],
  when: 'Year round. Summer evening sound-and-light shows in the park.',
  stay: 'Two hours.',
  move: 'Half an hour by train from Tours, then a fifteen-minute walk.',
  eat: 'The village restaurants, and the Touraine wines from the vineyards immediately around.'
},

'LOI-blois': {
  intro: [
    'The Château de Blois is four buildings in one courtyard, each from a different century: a thirteenth-century hall, Louis XII’s brick and stone wing of 1500, François I’s Renaissance wing with its open spiral staircase of 1520, and Gaston d’Orléans’s classical wing by Mansart of 1635. It is an architectural textbook in one place.',
    'It was also where the Duc de Guise was murdered in 1588 on Henri III’s orders, in the king’s own chamber, by a group of the royal bodyguard; the room is shown and the sequence explained. Catherine de Médicis died in the château a few weeks later.',
    'The town below is a river town of steep streets and stairs between the château and the Loire, and it is the best base for Chambord, Cheverny and Chaumont. The Maison de la Magie opposite the château, with mechanical dragons that emerge from the windows on the hour, is a museum to Jean Eugène Robert-Houdin, who was born here.'
  ],
  see: [
    { n: 'The François I staircase',
      d: 'An open spiral in a projecting octagonal cage on the courtyard façade, carved with salamanders.' },
    { n: 'The four wings',
      d: 'Gothic, late Gothic, Renaissance and classical round one courtyard, which is why the château is studied.' },
    { n: 'The Guise murder',
      d: 'The royal chamber where the duke was killed in 1588, with the sequence of events laid out.' },
    { n: 'Catherine de Médicis’ study',
      d: 'With two hundred and thirty-seven carved panels, four of them concealing hidden cupboards.' },
    { n: 'Maison de la Magie',
      d: 'Opposite, with mechanical dragons emerging from the façade on the hour, devoted to Robert-Houdin.' },
    { n: 'The old town',
      d: 'Steep stairs and timber houses down to the Loire, and the Pont Jacques-Gabriel across it.' }
  ],
  when: 'Year round. The sound-and-light show in the courtyard runs in summer.',
  stay: 'Half a day.',
  move: 'An hour and a half by train from Paris Austerlitz. Shuttles to Chambord and Cheverny from the station.',
  eat: 'The old town has good restaurants. This is the edge of Sologne, so game in autumn, and the local tarte Tatin.'
},

'LOI-bourges': {
  intro: [
    'Bourges cathedral was built between about 1195 and 1230 and is the one that solved the Gothic problem differently: no transept, five aisles stepping down in height, and double flying buttresses carrying the thrust out in two stages, which produces an interior of enormous width and an unbroken sweep from door to apse.',
    'Its twelfth and thirteenth-century glass is among the most complete in France, with twenty-two windows in the ambulatory chapels, and the astronomical clock of 1424 still works. The two west towers are deliberately unmatched, the south one having needed a buttress after the north tower collapsed in 1506.',
    'The town behind it has the Palais Jacques-Cœur, built in the 1440s for a merchant who financed Charles VII’s reconquest and was then ruined by his creditors, and several hundred timber-framed houses. The marais, allotment gardens worked since the Middle Ages, run along the river below the cathedral.'
  ],
  see: [
    { n: 'The cathedral interior',
      d: 'Five aisles stepping down in height with no transept, which gives an unbroken sweep of a hundred and twenty metres.' },
    { n: 'The thirteenth-century glass',
      d: 'Twenty-two windows in the ambulatory, among the most complete medieval glazing programmes in France.' },
    { n: 'The astronomical clock',
      d: 'From 1424, still working, showing the date, the moon and the position of the sun in the zodiac.' },
    { n: 'The crypt',
      d: 'The largest in France, holding the recumbent effigy of Jean de Berry and fragments of the rood screen.' },
    { n: 'Palais Jacques-Cœur',
      d: 'A 1440s merchant’s mansion of remarkable ambition, built by the man who funded the reconquest and was ruined for it.' },
    { n: 'Les Marais',
      d: 'A hundred and thirty-five hectares of allotment gardens along the Yèvre, worked since the Middle Ages, with footpaths.' }
  ],
  when: 'Year round. Les Nuits Lumière projections on the buildings in summer evenings. The Printemps de Bourges music festival is in April.',
  stay: 'A full day.',
  move: 'Two hours by train from Paris Austerlitz.',
  eat: 'Sancerre and Menetou-Salon wines, Crottin de Chavignol goat cheese, and the Berry lentils.'
},

'LOI-cheverny': {
  intro: [
    'Cheverny was built between 1620 and 1634 in one campaign, in Bourré stone that whitens with age, and has been in the same family for six centuries. It is the most completely furnished of the Loire châteaux, because it was never confiscated and the contents were never dispersed.',
    'That means the interiors are the visit: a seventeenth-century painted ceiling in the dining room, a tapestry-hung guard room, a king’s bedchamber with its original Persian silk hangings, and furniture that has stood in the same rooms since it was made. Few French houses of this period can show that.',
    'Hergé used it as the model for Marlinspike Hall in the Tintin books, removing the two outer wings, and there is a Tintin exhibition on the estate under licence. The kennels hold around a hundred hounds for the estate hunt, and the feeding at five in the afternoon is a set piece that visitors watch.'
  ],
  see: [
    { n: 'The interiors',
      d: 'Furnished continuously since the 1630s, with original hangings and furniture, which is rare for the period.' },
    { n: 'The dining room',
      d: 'With a painted ceiling and thirty-four panels of the story of Don Quixote by Jean Mosnier.' },
    { n: 'The king’s bedchamber',
      d: 'With its original Persian silk wall hangings, which have never been replaced.' },
    { n: 'La soupe des chiens',
      d: 'The hounds fed at five in the afternoon, which is an ordered and slightly alarming performance.' },
    { n: 'The Tintin exhibition',
      d: 'Under licence on the estate, since Hergé modelled Marlinspike Hall on this façade minus its wings.' },
    { n: 'The park',
      d: 'A hundred hectares with a canal, an electric boat and golf carts for the far end.' }
  ],
  when: 'Year round. Be there for five o’clock if you want the hounds.',
  stay: 'Two and a half hours.',
  move: 'Fifteen minutes by car from Blois, or the seasonal shuttle from Blois station.',
  eat: 'The estate has an orangery restaurant, and Cour-Cheverny has its own wine appellation from the Romorantin grape.'
},

'LOI-chinon': {
  intro: [
    'Chinon is a stone town along the Vienne under a ridge carrying nearly five hundred metres of fortress, and it is where Joan of Arc came in February 1429 to identify Charles VII among his courtiers, which is the episode that began her campaign. The great hall she did it in is a ruin with one wall and a fireplace left.',
    'The fortress is really three: Fort Saint-Georges, the Château du Milieu and the Fort du Coudray, built and rebuilt from the tenth century by the counts of Blois, Henry II of England, who died here in 1189, and Philippe Auguste. Templars were imprisoned in the Coudray tower in 1308 and left graffiti on the walls.',
    'The old town below has timber-framed houses on the rue Voltaire and the Grand Carroi, and the Chinon appellation around it makes the best Cabernet Franc in the Loire. Rabelais was born a few kilometres away and set a good deal of Gargantua in these villages.'
  ],
  see: [
    { n: 'The royal fortress',
      d: 'Three linked castles along the ridge, with the hall where Joan identified Charles VII in 1429.' },
    { n: 'The Coudray tower',
      d: 'Where Templars were held in 1308, with graffiti they cut into the walls still legible.' },
    { n: 'The old town',
      d: 'Timber houses on the rue Voltaire and round the Grand Carroi, under the castle rock.' },
    { n: 'The wine',
      d: 'Chinon Cabernet Franc, with cellars cut into the tuffeau in the town and tasting rooms on the rue Voltaire.' },
    { n: 'La Maison de la Rivière',
      d: 'On the Vienne, with the flat-bottomed toue boats that worked the river, and trips on them.' },
    { n: 'La Devinière',
      d: 'Rabelais’s birthplace six kilometres out, a small farmhouse museum, with the villages of Gargantua around it.' }
  ],
  when: 'April to October. The medieval market in early August is a good one.',
  stay: 'A night.',
  move: 'Fifty minutes by train from Tours. The town is walkable; a lift runs up to the fortress.',
  eat: 'Chinon wine, Sainte-Maure goat cheese and the river fish. The rue Voltaire has the best of it.'
},

'LOI-tours': {
  intro: [
    'Tours is the practical base for the Loire châteaux, a city of a hundred and thirty-five thousand with fast trains from Paris and a rail and bus network that reaches Chenonceau, Amboise, Azay and Villandry without a car. It also has a good deal of its own.',
    'The Place Plumereau in the old quarter is a square of fifteenth-century timber-framed houses that is now the centre of student nightlife, and the streets round it, the rue du Grand Marché and the rue Colbert, are the oldest part of the city. The cathedral has thirteenth to fifteenth-century glass and a Renaissance cloister beside it.',
    'Saint Martin of Tours, the fourth-century bishop who cut his cloak in half for a beggar, made the city one of the great pilgrimage destinations of medieval Europe. His basilica was destroyed at the Revolution; a nineteenth-century one stands over the crypt with his tomb, which still receives pilgrims.'
  ],
  see: [
    { n: 'Place Plumereau',
      d: 'Fifteenth-century timber houses round a square, which is where the city eats and drinks.' },
    { n: 'Cathédrale Saint-Gatien',
      d: 'Flamboyant west front, thirteenth to fifteenth-century glass, and the Psalette cloister alongside.' },
    { n: 'Basilique Saint-Martin',
      d: 'Nineteenth century over the crypt with Martin’s tomb, which has been a pilgrimage site for sixteen centuries.' },
    { n: 'Musée des Beaux-Arts',
      d: 'In the old archbishop’s palace, with Rembrandt, Rubens and Mantegna, and a cedar of Lebanon in the courtyard.' },
    { n: 'Les Halles',
      d: 'The covered market, which is one of the best in France for Touraine produce and cheese.' },
    { n: 'The Loire à Vélo',
      d: 'The cycle route along the river, which reaches Villandry and Amboise comfortably in a day each.' }
  ],
  when: 'Year round. April to October for the châteaux.',
  stay: 'Three nights as a base.',
  move: 'An hour by TGV from Paris Montparnasse. Trains and buses to most of the châteaux.',
  eat: 'Rillettes, rillons, Sainte-Maure and Vouvray. Les Halles and the streets around the rue Colbert.'
},

'LOI-loches': {
  intro: [
    'Loches is a walled town on the Indre with a thirty-six metre eleventh-century keep that is among the oldest and best-preserved stone donjons in Europe, built by Fulk Nerra, Count of Anjou, around 1013 at a point when almost everyone else was still building in timber.',
    'It became a royal prison, and the cells are the strongest part of the visit: Ludovico Sforza, Duke of Milan, was held here for four years until his death in 1508 and painted the walls of his cell, and the fillettes, suspended wooden cages used to hold prisoners, are reconstructed in the tower.',
    'The upper town also has the Logis Royal, where Joan of Arc came after Orléans to press Charles VII to be crowned at Reims, and the collegiate church of Saint-Ours with two hollow stone pyramids over the nave, which is a roofing solution found nowhere else.'
  ],
  see: [
    { n: 'The keep',
      d: 'Thirty-six metres, built around 1013, among the oldest stone donjons in Europe, with floors and stairs open.' },
    { n: 'The prison cells',
      d: 'Including Ludovico Sforza’s, whose wall paintings survive, and the reconstructed suspended cages.' },
    { n: 'Le Logis Royal',
      d: 'Where Joan of Arc pressed Charles VII to go to Reims, with Agnès Sorel’s tomb inside.' },
    { n: 'Saint-Ours',
      d: 'With two hollow stone pyramids over the nave, a twelfth-century solution used nowhere else.' },
    { n: 'The walled upper town',
      d: 'Entered through the Porte Royale, with a complete circuit of medieval wall round it.' },
    { n: 'The Saturday market',
      d: 'In the lower town, which is one of the best in Touraine.' }
  ],
  when: 'Year round. The sound-and-light show runs on summer evenings.',
  stay: 'Half a day.',
  move: 'Fifty minutes by train from Tours.',
  eat: 'The lower town, with Touraine wine and goat cheese. Saturday is market day and the best day to come.'
},

'LOI-saumur': {
  intro: [
    'Saumur sits on the Loire under a white tuffeau château that appears in the Très Riches Heures du Duc de Berry almost exactly as it still looks, and the town behind it is built from the same stone, quarried out of the hillsides in galleries that now hold wine and mushrooms.',
    'It is the home of the Cadre Noir, the French national riding school, founded in 1825 to retrain the cavalry after the Napoleonic wars and now the training body for the French equestrian team. Its demonstrations of classical dressage and the airs above the ground are open to the public on set dates.',
    'The wine is sparkling. Saumur Brut is made by the traditional method in kilometres of tuffeau cellars under the town and at Saint-Hilaire-Saint-Florent, and several of the houses run tours. Saumur-Champigny next door makes the serious red from Cabernet Franc.'
  ],
  see: [
    { n: 'The château',
      d: 'White tuffeau over the river, recognisable from the Très Riches Heures, with decorative arts and equine collections.' },
    { n: 'The Cadre Noir',
      d: 'The national riding school, with morning training visits and public demonstrations of classical dressage.' },
    { n: 'The sparkling wine cellars',
      d: 'Kilometres of tuffeau galleries at Saint-Hilaire-Saint-Florent, with tours and tastings at several houses.' },
    { n: 'Musée des Blindés',
      d: 'One of the largest tank museums in the world, with around two hundred running vehicles.' },
    { n: 'The troglodyte villages',
      d: 'Rochemenier and Doué-la-Fontaine, where whole farms were dug into the tuffeau rather than built on it.' },
    { n: 'Saumur-Champigny',
      d: 'The red appellation immediately east, with growers open for tasting in the villages.' }
  ],
  when: 'April to October. Check Cadre Noir dates well ahead; demonstrations are limited and sell out.',
  stay: 'Two nights.',
  move: 'An hour and a half by TGV from Paris Montparnasse.',
  eat: 'Fouées, which are small hollow breads stuffed at the table, often eaten in the troglodyte restaurants.'
},

'PDL-guerande': {
  intro: [
    'Guérande is a complete walled town, one of only a handful in France with its circuit unbroken: one thousand four hundred and thirty-four metres of fourteenth and fifteenth-century wall with four gates and six towers, inside which the street plan has not changed.',
    'It was built on salt. The marshes south of the town have been worked since at least the ninth century, in a system of ponds that lets seawater in on the spring tide and evaporates it through a sequence of basins until it crystallises in the oeillets, where the paludiers rake it off by hand with a wooden las.',
    'Two products come out: the grey salt raked from the clay floor, and the fleur de sel, which forms as a thin crust on the surface on hot still afternoons and is skimmed off before it sinks. Around two thousand hectares are still worked by several hundred paludiers, and the technique has not changed materially in a thousand years.'
  ],
  see: [
    { n: 'The ramparts',
      d: 'One thousand four hundred and thirty-four metres unbroken, with four gates, walkable on the outside circuit.' },
    { n: 'The salt marshes',
      d: 'Two thousand hectares of worked ponds south of the town, with paths and guided visits by the paludiers.' },
    { n: 'The fleur de sel',
      d: 'Skimmed off the surface by hand on hot still afternoons, which is the premium product and the best thing to buy.' },
    { n: 'Porte Saint-Michel',
      d: 'The main gate, with a museum of the town inside the gatehouse.' },
    { n: 'The Brière marshes',
      d: 'North-east: nineteen thousand hectares of reed and peat marsh, worked by flat-bottomed chaland boats.' },
    { n: 'La Baule',
      d: 'Fifteen minutes south: a nine-kilometre beach and a belle époque resort, which is the other half of this coast.' }
  ],
  when: 'June to September for the salt harvest, which runs in the dry months only.',
  stay: 'A full day.',
  move: 'Three and a half hours by train from Paris to La Baule or Guérande, then a short bus or bicycle ride.',
  eat: 'Salt-marsh lamb, local oysters from Le Croisic, and the salt itself.'
},

'PDL-nantes': {
  intro: [
    'Nantes was Brittany’s capital until the administrative reorganisation of 1941 put it in a different region, which is an argument that has not gone away. It was also the largest slave-trading port in France, through which around five hundred and fifty thousand Africans were shipped, and the city confronts that directly in a memorial on the quay.',
    'Its remaking since the 1990s has been among the more interesting pieces of European urban regeneration. The shipyards on the Île de Nantes closed in 1987 and the site now holds Les Machines de l’Île, where a company of engineers and theatre makers build enormous mechanical animals: a twelve-metre elephant that carries fifty passengers, and a three-storey carousel of sea creatures.',
    'The Château des Ducs de Bretagne in the centre holds the city museum, and the Passage Pommeraye of 1843 is a three-level shopping arcade on a slope that is among the most elaborate in France. The Voyage à Nantes marks a green line on the pavement linking the whole lot.'
  ],
  see: [
    { n: 'Les Machines de l’Île',
      d: 'A twelve-metre mechanical elephant carrying fifty people, plus the Carrousel des Mondes Marins.' },
    { n: 'Château des Ducs de Bretagne',
      d: 'With a free rampart walk and an excellent city museum, including the slave trade rooms.' },
    { n: 'Passage Pommeraye',
      d: 'An 1843 arcade on three levels down a slope, with statues on the balustrades.' },
    { n: 'Mémorial de l’Abolition de l’Esclavage',
      d: 'On the quay, underground along the river wall, which is sober and extremely well done.' },
    { n: 'Le Lieu Unique',
      d: 'The old LU biscuit factory, now an arts centre with a climbable tower and a hammam.' },
    { n: 'The green line',
      d: 'Painted on the pavement, twelve kilometres linking the city’s art installations and sites.' }
  ],
  when: 'Year round. Le Voyage à Nantes runs from early July to early September.',
  stay: 'Two nights.',
  move: 'Two hours by TGV from Paris Montparnasse. Trams cover the city.',
  eat: 'Muscadet, beurre blanc, which was invented nearby, and the Bouffay quarter for restaurants.'
},

'PDL-puy-du-fou': {
  intro: [
    'Puy du Fou is a historical theme park in the Vendée with no rides. It began in 1977 as a volunteer-run night show about local history, the Cinéscénie, which is still performed by around two thousand four hundred local volunteers on a thirteen-hectare stage and remains the largest night show in the world.',
    'The day park, opened in 1989, runs large-scale live shows in purpose-built arenas: a Roman stadium with chariot racing, a Viking longship rising out of a lake, a Merovingian castle siege, a Musketeer show with horses indoors. The production values are high and the park is regularly voted among the best in the world.',
    'It is also politically freighted. The founder was Philippe de Villiers, a Vendéen politician of the sovereigntist right, and the park’s treatment of the Vendée uprising and of French history generally has drawn criticism from historians. Visitors can enjoy the shows and still know that.'
  ],
  see: [
    { n: 'La Cinéscénie',
      d: 'The night show on a thirteen-hectare stage with two thousand four hundred local volunteers, the largest of its kind.' },
    { n: 'Le Signe du Triomphe',
      d: 'Chariot racing and gladiatorial combat in a purpose-built Roman stadium of six thousand seats.' },
    { n: 'Les Vikings',
      d: 'A longship that rises out of a lake, which is the single most impressive piece of staging in the park.' },
    { n: 'Le Bal des Oiseaux Fantômes',
      d: 'Several hundred birds of prey flying over and through the audience in a ruined amphitheatre.' },
    { n: 'Le Mime et l’Étoile',
      d: 'A belle époque show in a reconstructed 1900 street, which is the most recent of the large productions.' },
    { n: 'The villages',
      d: 'Reconstructed medieval and eighteenth-century streets with craftspeople working in them between shows.' }
  ],
  when: 'April to September, with limited autumn dates. The Cinéscénie needs a separate ticket and books out.',
  stay: 'Two days, with a night on site for the Cinéscénie.',
  move: 'By car, an hour from Nantes. A shuttle runs from Angers and Nantes stations in season.',
  eat: 'Several restaurants in the park at every level, all themed, which need booking on the day.'
},

'PDL-angers': {
  intro: [
    'The Château d’Angers is a black schist fortress with seventeen towers and half a kilometre of curtain wall, built for Blanche of Castile in the 1230s, and it exists now largely as a container for one object: the Apocalypse Tapestry.',
    'That is one hundred and four metres of woven wool made between 1377 and 1382 for Louis I of Anjou, illustrating the Book of Revelation across six original pieces of which about a hundred metres survive. It is the largest and oldest medieval tapestry set in existence, and it is shown in a purpose-built low-light gallery.',
    'The city around it is the capital of Anjou, with a cathedral, a good fine arts museum and the Hôpital Saint-Jean, a twelfth-century hospital hall holding Jean Lurçat’s Chant du Monde, a twentieth-century tapestry cycle made as an answer to the Apocalypse. The two should be seen on the same day.'
  ],
  see: [
    { n: 'The Apocalypse Tapestry',
      d: 'A hundred metres of 1370s woven Revelation, the largest and oldest medieval tapestry set anywhere.' },
    { n: 'The château',
      d: 'Seventeen towers in black schist with white tufa banding, with a rampart walk over the Maine.' },
    { n: 'Le Chant du Monde',
      d: 'Lurçat’s 1950s tapestry cycle in the twelfth-century hospital hall, made deliberately as a reply to the Apocalypse.' },
    { n: 'Musée des Beaux-Arts',
      d: 'In a fifteenth-century mansion, with a strong eighteenth-century collection and the city history above.' },
    { n: 'Cathédrale Saint-Maurice',
      d: 'With the earliest Angevin vaulting and twelfth-century glass in the nave.' },
    { n: 'Terra Botanica',
      d: 'A botanical park on the edge of town, in a region that grows a large share of French nursery plants.' }
  ],
  when: 'Year round. The tapestry gallery is kept dark and cool in any season.',
  stay: 'A full day.',
  move: 'An hour and a half by TGV from Paris Montparnasse.',
  eat: 'Anjou wines, the rillauds and the crémet d’Anjou. The streets behind the cathedral.'
},

'PDL-noirmoutier': {
  intro: [
    'Noirmoutier is joined to the mainland by the Passage du Gois, a four and a half kilometre paved causeway across the mudflats that is under two metres of water at high tide and passable for about three hours either side of low water. There are rescue towers along it for people who misjudge it, and they are used.',
    'There is also a bridge, built in 1971, which is how most people arrive. The island itself is forty-nine square kilometres of salt marsh, oyster beds, dune, pine wood and potato fields, and the potato is a serious matter: the Bonnotte, grown on seaweed-manured plots and dug by hand in May, is among the most expensive in the world.',
    'It has a castle at Noirmoutier-en-l’Île, a long dune beach at La Guérinière, the Bois de la Chaise with holm oaks and belle époque villas, and around two thousand hectares of salt marsh still worked. The light is noticeably better than on the mainland, which is why painters came.'
  ],
  see: [
    { n: 'Le Passage du Gois',
      d: 'Four and a half kilometres of causeway under the sea at high tide, with rescue towers along it. Check the tables.' },
    { n: 'The salt marshes',
      d: 'Two thousand hectares worked by hand, with paths through them and salt sold at the door.' },
    { n: 'The château',
      d: 'A twelfth-century keep in the main town, with a museum and a view over the whole island.' },
    { n: 'Bois de la Chaise',
      d: 'Holm oak and mimosa with belle époque villas and the Plage des Dames, which is the prettiest corner.' },
    { n: 'The Bonnotte potato',
      d: 'Dug by hand in May from seaweed-manured plots, and among the most expensive potatoes in the world.' },
    { n: 'The oyster beds',
      d: 'On the east side, with tasting cabins on the shore selling what was pulled that morning.' }
  ],
  when: 'May to September. May for the potato harvest and the mimosa.',
  stay: 'Two nights.',
  move: 'By car over the bridge, or the Gois at low tide. Trains to Nantes then a bus.',
  eat: 'Oysters, the Bonnotte potatoes in May, and the salt-marsh lamb.'
},

'PDL-marais-poitevin': {
  intro: [
    'The Marais Poitevin is around a hundred thousand hectares of drained marshland between Niort and the Atlantic, of which the inner part, the Marais Mouillé, is a maze of channels under a canopy of ash and poplar that has been called the Venise Verte since the nineteenth century.',
    'The drainage was begun by five abbeys in the thirteenth century and continued for six hundred years, cutting a hierarchy of channels from the main canals down to the conches, which are field ditches wide enough for a flat-bottomed punt. For centuries those punts were the only way to move cattle, hay and people, and cows were ferried standing in them.',
    'Visitors take a punt from Coulon, Arçais or La Garette, either poled by a guide or hired to row themselves, and spend two hours under the canopy in near-silence. The marsh gas trick, where a guide stirs the bottom and sets light to the methane on the surface, is performed on most guided trips.'
  ],
  see: [
    { n: 'A punt trip',
      d: 'Two hours poled under the ash canopy, from Coulon, Arçais or La Garette, guided or rowed yourself.' },
    { n: 'The marsh gas',
      d: 'Methane stirred up from the bottom and lit on the surface, which guides do and which never fails to work.' },
    { n: 'Coulon',
      d: 'The main village, with a marsh museum and the best choice of boatmen.' },
    { n: 'The cycling',
      d: 'Flat paths on the levees for hundreds of kilometres, which is the other good way to see the marsh.' },
    { n: 'The Marais Desséché',
      d: 'The outer drained marsh towards the sea, open and treeless, which is a completely different landscape.' },
    { n: 'The Baie de l’Aiguillon',
      d: 'At the seaward end: mudflats with mussel beds and tens of thousands of wintering birds.' }
  ],
  when: 'April to October, with May and June the greenest. Boats do not run in winter.',
  stay: 'A full day, or a night at Coulon or Arçais.',
  move: 'By car from Niort, twenty minutes. Trains to Niort, two and a half hours from Paris.',
  eat: 'Eels, snails, angelica and the Vendée ham. Coulon and Arçais both have good restaurants.'
},

'PDL-ile-dyeu': {
  intro: [
    'The Île d’Yeu is twenty-three square kilometres twenty kilometres off the Vendée coast, and it is two islands in one: a granite south-western coast of cliffs and coves that looks like Brittany, and a flat sandy north-east with dunes, pine and long beaches that looks like the Landes.',
    'Port-Joinville is the main harbour, the fishing fleet works out of it, and the island has around four thousand eight hundred residents in winter and many times that in August. Bicycles are the way to get around; cars are restricted and unnecessary on an island eleven kilometres long.',
    'The Vieux Château is a tenth to sixteenth-century fortress on a rock on the wild coast, reached across a drawbridge, and it is the best thing here. Marshal Pétain was imprisoned on the island from 1945 and died in 1951; his grave is in the Port-Joinville cemetery and is still a point of contention.'
  ],
  see: [
    { n: 'Le Vieux Château',
      d: 'A fortress on a rock on the wild south-west coast, entered across a drawbridge, in a spectacular position.' },
    { n: 'The Côte Sauvage',
      d: 'Granite cliffs and coves on the south-west, with a coast path along the whole of it.' },
    { n: 'The northern beaches',
      d: 'Long sand backed by dune and pine, which is where the swimming is.' },
    { n: 'Port de la Meule',
      d: 'A narrow cleft in the cliffs with a chapel above, used by the lobster boats, and the island’s best picture.' },
    { n: 'Cycling the island',
      d: 'Around eleven kilometres end to end on marked paths, which covers everything in a day.' },
    { n: 'Pétain’s grave',
      d: 'In the Port-Joinville cemetery, facing the sea, and still periodically the subject of argument.' }
  ],
  when: 'May to September. August is extremely busy and the ferries fill.',
  stay: 'Two nights.',
  move: 'Forty minutes by fast ferry from Fromentine, or an hour from Saint-Gilles. Hire bicycles at the port.',
  eat: 'Lobster, tuna and the island’s own potatoes. Port-Joinville and La Meule.'
},

'PDL-le-mans': {
  intro: [
    'Le Mans has been running a twenty-four hour motor race since 1923, on a thirteen and a half kilometre circuit that uses public roads for most of its length, including the six-kilometre Mulsanne straight where cars once reached over four hundred kilometres an hour before chicanes were added in 1990.',
    'The race is the oldest endurance event in the world and remains the one manufacturers care most about winning. Around two hundred and fifty thousand people come, the campsites are part of the experience, and the atmosphere through the night in the woods at Tertre Rouge and Arnage is unlike any other sporting event.',
    'The rest of the year the city has one of the best-preserved Gallo-Roman walls in Europe, nearly half a kilometre of it in patterned brick and stone, enclosing the Cité Plantagenêt: a hill of timber-framed and Renaissance houses with a cathedral at the top that has twelfth-century glass and a choir of extraordinary height.'
  ],
  see: [
    { n: 'The 24 Hours',
      d: 'Mid-June, around two hundred and fifty thousand spectators, on a circuit that is public road for most of its length.' },
    { n: 'Musée des 24 Heures',
      d: 'At the circuit, with a hundred and fifteen cars including most of the significant winners.' },
    { n: 'The Gallo-Roman wall',
      d: 'Nearly half a kilometre in patterned brick and stone, among the best preserved in Europe.' },
    { n: 'Cathédrale Saint-Julien',
      d: 'Romanesque nave, a Gothic choir of great height, and twelfth-century glass including a very early Ascension.' },
    { n: 'La Cité Plantagenêt',
      d: 'The old town on the hill, timber-framed and Renaissance, where a good deal of French period cinema is shot.' },
    { n: 'The Bugatti circuit',
      d: 'The permanent shorter track inside the main circuit, used for the motorcycle Grand Prix and track days.' }
  ],
  when: 'Mid-June for the race, with tickets and accommodation booked six months out. Year round for the old city.',
  stay: 'A night, or four days for the race.',
  move: 'An hour by TGV from Paris Montparnasse. Trams to the circuit.',
  eat: 'Rillettes du Mans, which the city claims as its own, and the Cité Plantagenêt restaurants.'
},

'PDL-les-sables-dolonne': {
  intro: [
    'Les Sables-d’Olonne has a beach of three kilometres in a bay that faces south, which on this coast is unusual and means it is sheltered and the water is warmer than at the open beaches either side. It has been a resort since the railway arrived in 1866.',
    'It is also the start and finish of the Vendée Globe, the single-handed non-stop round-the-world race held every four years, which is the hardest event in sailing: around forty skippers leave the channel between crowds of hundreds of thousands and the winners return after about seventy days.',
    'Behind the beach the Quartier de l’Île Penotte has house walls covered in mosaics made from shells by a local artist over decades, and La Chaume across the channel is the old fishing quarter with a priory tower and a working port. The salt marshes and the Olonne forest are immediately inland.'
  ],
  see: [
    { n: 'La Grande Plage',
      d: 'Three kilometres of sand in a south-facing bay, sheltered and with a promenade the length of it.' },
    { n: 'The Vendée Globe',
      d: 'Every four years, with the start in November and the finish in late January, which fills the town.' },
    { n: 'Quartier de l’Île Penotte',
      d: 'House walls covered in shell mosaics made over decades by one local artist, free and in the streets.' },
    { n: 'La Chaume',
      d: 'The old fishing quarter across the channel, with the Tour d’Arundel and a working port.' },
    { n: 'The fish auction',
      d: 'At the port, with one of the larger fleets on the Atlantic coast, visitable on a guided tour.' },
    { n: 'Les Salines and the Olonne forest',
      d: 'Salt marsh and pine wood immediately inland, with cycle paths and birdlife.' }
  ],
  when: 'June to September for the beach. November or January in a Vendée Globe year.',
  stay: 'Two nights.',
  move: 'Three and a half hours by TGV from Paris Montparnasse.',
  eat: 'Sardines, tuna and the Vendée ham and brioche. The port quays rather than the promenade.'
},

'PDL-saint-nazaire': {
  intro: [
    'Saint-Nazaire builds the largest ships in the world. The Chantiers de l’Atlantique yard has produced the Normandie, the France and most recently cruise ships of over three hundred and sixty metres, and the yard can be visited on a guided tour that is the best industrial sightseeing in France.',
    'The city was almost entirely destroyed in 1943 and 1944 because of the submarine base the Germans built here: a concrete bunker of forty thousand square metres with a roof up to nine metres thick, which proved impossible to destroy by bombing and is therefore still standing in the middle of the town.',
    'That bunker now holds the Escal’Atlantic, a museum built inside it as the interior of a transatlantic liner, and the roof is open as a public terrace. Alongside it the Espadon, a 1950s French submarine, is moored in the lock and can be walked through.'
  ],
  see: [
    { n: 'The submarine base',
      d: 'Forty thousand square metres of concrete with a nine-metre roof, unbombable in 1944 and still here, with a public roof terrace.' },
    { n: 'Escal’Atlantic',
      d: 'Built inside the bunker as the interior of a liner, from the cabins to the engine room, and very well done.' },
    { n: 'The shipyard tour',
      d: 'Guided visits to the yard that builds the largest cruise ships in the world, which need booking ahead.' },
    { n: 'Le Espadon',
      d: 'A 1950s French submarine in the lock, walked through end to end.' },
    { n: 'The Pont de Saint-Nazaire',
      d: 'Three thousand three hundred and fifty-six metres across the Loire, which was the longest cable-stayed bridge in the world in 1975.' },
    { n: 'Operation Chariot',
      d: 'The 1942 British commando raid that rammed a destroyer into the dry dock gate, commemorated on the quay.' }
  ],
  when: 'Year round. Book the shipyard tour in advance; dates depend on what is in build.',
  stay: 'Half a day.',
  move: 'Two and a half hours by TGV from Paris, or thirty minutes from Nantes.',
  eat: 'The port and the beach front, with Guérande salt and Atlantic fish.'
},

'NAQ-bordeaux': {
  intro: [
    'Bordeaux has around three hundred and fifty listed buildings and the largest protected urban area in France after Paris, nearly all of it eighteenth-century limestone built on the proceeds of wine and of the colonial trade. The whole centre is a UNESCO site, listed as an exceptional urban ensemble.',
    'For most of the twentieth century it was black with soot and cut off from its own river by a working port. The remaking from 1995 onwards cleaned the façades, removed the quayside industry, put in a tram system with ground-level power supply so there are no overhead wires in the historic centre, and laid the Miroir d’Eau in front of the Place de la Bourse.',
    'It is also the wine capital, with the Médoc, Saint-Émilion, Pessac-Léognan and Sauternes all within an hour. La Cité du Vin, a building shaped like wine swirling in a glass, covers the world’s wine rather than only the local, which was a deliberate choice.'
  ],
  see: [
    { n: 'Place de la Bourse and the Miroir d’Eau',
      d: 'An eighteenth-century façade reflected in two centimetres of water, which is the city’s defining image.' },
    { n: 'La Cité du Vin',
      d: 'On the wine of the world rather than only Bordeaux, with a tasting on the top floor and a river view.' },
    { n: 'The Grand Théâtre',
      d: 'Victor Louis, 1780, with twelve Corinthian columns and a staircase that Garnier borrowed for the Paris opera.' },
    { n: 'Cathédrale Saint-André',
      d: 'With the separate Pey Berland tower, climbable, and the best view over the roofs.' },
    { n: 'Rue Sainte-Catherine',
      d: 'One point two kilometres, among the longest pedestrian shopping streets in Europe.' },
    { n: 'Bassins des Lumières',
      d: 'Digital art projected on the walls of a wartime submarine base, which is the largest such venue in the world.' }
  ],
  when: 'Year round. June to October for the vineyards. The Fête le Vin is held in June every two years.',
  stay: 'Three nights.',
  move: 'Two hours by TGV from Paris Montparnasse. Trams through the centre.',
  eat: 'Entrecôte à la bordelaise, lamprey, oysters from Arcachon and canelés. The Chartrons and Saint-Pierre quarters.'
},

'NAQ-lascaux': {
  intro: [
    'Lascaux was found in September 1940 by four teenagers and a dog, and what they found was around nine hundred animal figures painted and engraved on the walls of a cave in the Vézère valley some seventeen thousand years ago: horses, aurochs, stags, bison and one bear, in red, yellow and black.',
    'It opened to visitors in 1948 and closed in 1963, because around a thousand people a day breathing in it had produced algae and calcite growth that was destroying the paint. The original cave has been closed ever since and is monitored continuously; a fungal outbreak in 2001 nearly lost it altogether.',
    'What visitors see is a facsimile, and the current one, Lascaux IV, opened in 2016 and reproduces the whole cave to within a millimetre using laser scans and hand-painted surfaces by a workshop of artists. It is not the original, and it is nonetheless one of the best museum experiences in France.'
  ],
  see: [
    { n: 'The Hall of the Bulls',
      d: 'The main chamber, with aurochs up to five metres, reproduced at full scale and in the original low light.' },
    { n: 'The Axial Gallery',
      d: 'Narrow, with the swimming stags and the falling horse, which is the finest painting in the cave.' },
    { n: 'The Shaft scene',
      d: 'A man with a bird’s head, a disembowelled bison and a rhinoceros, which is the only narrative image here.' },
    { n: 'The workshop story',
      d: 'How the facsimile was made from laser scans and painted by hand, explained in the galleries after the cave.' },
    { n: 'The pigments',
      d: 'Ochre, haematite and manganese, applied by brush, pad and blown through tubes, demonstrated in the museum.' },
    { n: 'Lascaux II',
      d: 'The 1983 partial facsimile at the original site, still open, which is smaller and quieter.' }
  ],
  when: 'Year round, with reduced winter hours. Book ahead; summer slots sell out days in advance.',
  stay: 'Two and a half hours.',
  move: 'By car from Sarlat, forty minutes, or from Montignac, five minutes.',
  eat: 'Montignac village, five minutes away, which has several good Périgord restaurants.'
},

'NAQ-biarritz': {
  intro: [
    'Biarritz was a whaling village until the 1850s, when Napoleon III built a villa there for the Empress Eugénie, who had holidayed on this coast as a child, and the European aristocracy followed. The villa is now the Hôtel du Palais, and the belle époque town around it was built in thirty years.',
    'Surfing arrived in 1956, when the screenwriter Peter Viertel brought a board over for the filming of The Sun Also Rises, and Europe’s surf culture started here. The Côte des Basques, a long beach under a cliff, is where it happened and is still the best longboard wave in France.',
    'The Basque element is real rather than decorative. This is Labourd, one of the seven Basque provinces, the language is spoken, pelota is played in the fronton, and the food is Basque rather than generically French. Spain is thirty minutes down the coast.'
  ],
  see: [
    { n: 'La Côte des Basques',
      d: 'The long beach under the cliff where European surfing began in 1956, and still the best longboard break.' },
    { n: 'Le Rocher de la Vierge',
      d: 'A rock reached by a footbridge attributed to Eiffel’s workshop, with the whole bay from it.' },
    { n: 'The Grande Plage',
      d: 'In front of the casino and the Hôtel du Palais, which is the belle époque town at its most obvious.' },
    { n: 'Les Halles',
      d: 'The covered market, which is among the best in France, with Basque cheese, ham and peppers.' },
    { n: 'Musée de la Mer',
      d: 'An art deco aquarium on the headland, with a Bay of Biscay focus and seals on the roof.' },
    { n: 'The Basque villages',
      d: 'Espelette for peppers, Ainhoa and Sare inland, all within half an hour and all worth the drive.' }
  ],
  when: 'May to October. July and August are extremely busy. September is the best month for both surf and weather.',
  stay: 'Three nights.',
  move: 'Four and a quarter hours by TGV from Paris Montparnasse, or fly to Biarritz.',
  eat: 'Basque: piperade, axoa, Espelette pepper, Ossau-Iraty cheese, and the gâteau basque. Les Halles and the streets around it.'
},

'NAQ-dune-du-pilat': {
  intro: [
    'The Dune du Pilat is the tallest sand dune in Europe: around a hundred and two metres at the time of writing, two point seven kilometres long and five hundred metres wide, holding some sixty million cubic metres of sand. The height changes year to year because the dune is moving.',
    'It moves east at between one and five metres a year, pushed by the westerly wind, and it is burying the pine forest behind it; dead trunks emerge from the sand on the inland face. Measured over the past century the dune has grown taller and advanced several hundred metres, and the road and car park have been moved more than once.',
    'From the crest there is the Atlantic and the Banc d’Arguin sandbank on one side and the Landes forest on the other, and the contrast is the whole appeal. Paragliders launch from the top, and the descent on the seaward face is a matter of running down a hundred metres of soft sand.'
  ],
  see: [
    { n: 'The crest',
      d: 'A hundred and two metres, with the ocean on one side and the forest on the other, reached by a stairway in season.' },
    { n: 'The buried forest',
      d: 'Dead pine trunks emerging from the inland face as the dune advances over the woodland.' },
    { n: 'The Banc d’Arguin',
      d: 'A shifting sandbank offshore, a bird reserve, reachable by boat from Arcachon or Pyla.' },
    { n: 'Paragliding',
      d: 'Tandem flights off the crest in the right wind, which is the best way to see the scale of it.' },
    { n: 'The sunset',
      d: 'Straight out over the Atlantic from the top, which is what most people come for and is worth the climb.' },
    { n: 'Arcachon and the oysters',
      d: 'Twenty minutes away, with the oyster villages of Cap Ferret and L’Herbe round the bay.' }
  ],
  when: 'April to October. Sunset, and avoid the middle of a July day when the sand is too hot to stand on.',
  stay: 'Two hours.',
  move: 'An hour by car from Bordeaux, or train to Arcachon then a bus in season.',
  eat: 'Oysters at the bay villages, which is the thing to do here. Arcachon for restaurants.'
},

'NAQ-rocamadour': {
  intro: [
    'Rocamadour is built up the side of a cliff in the Alzou gorge in seven stages: the valley floor, the village street, the religious city of seven chapels, and the château on the plateau a hundred and twenty metres above. It has been a pilgrimage site since the twelfth century.',
    'The draw was and is the Black Madonna, a small walnut figure in the Chapelle Notre-Dame, which was credited with saving sailors and bringing the dead briefly back to life for baptism. Henry II of England, Saint Louis, Blanche of Castile and Saint Dominic all came, and the Grand Escalier of two hundred and sixteen steps was climbed by penitents on their knees.',
    'The body found under the chapel in 1166 was identified as Saint Amadour, whose identity has been variously claimed and never settled. The sanctuary was sacked in the Wars of Religion and heavily rebuilt in the nineteenth century, which is worth knowing while admiring it.'
  ],
  see: [
    { n: 'The Black Madonna',
      d: 'A small twelfth-century walnut figure in the Chapelle Notre-Dame, with a ship’s bell above it rung by miracles.' },
    { n: 'The Grand Escalier',
      d: 'Two hundred and sixteen steps from the village to the sanctuary, climbed on the knees by penitents.' },
    { n: 'Durandal',
      d: 'A sword embedded in the rock wall, claimed as Roland’s, which is almost certainly not.' },
    { n: 'The ramparts walk',
      d: 'On the plateau above, with the whole village stacked up the cliff below and the gorge beyond.' },
    { n: 'The Hospitalet viewpoint',
      d: 'Across the gorge, which is where the postcard view is taken from and is best in early light.' },
    { n: 'Gouffre de Padirac',
      d: 'Twenty minutes away: a hundred-metre shaft into a river cave, visited by boat, and the best cave in France.' }
  ],
  when: 'April to October. Early morning or evening; the single street is impassable at midday in August.',
  stay: 'Half a day.',
  move: 'By car. The nearest station is Rocamadour-Padirac, four kilometres out, on the Brive to Figeac line.',
  eat: 'Rocamadour goat cheese, which has its own appellation, and the Quercy lamb and walnut.'
},

'NAQ-saint-emilion': {
  intro: [
    'Saint-Émilion is a village of limestone on a hill east of Bordeaux, surrounded by five and a half thousand hectares of vineyard, and it was the first wine region to be listed by UNESCO as a cultural landscape. The wine is Merlot-dominant, which distinguishes it from the Cabernet of the Médoc across the river.',
    'The stone it is built from came out from underneath it, which left around two hundred kilometres of galleries under the village and the vines, now used as cellars. The Église Monolithe is cut into that rock: a church of thirty-eight metres hollowed out of solid limestone between the eleventh and twelfth centuries, with a bell tower standing on the ground above it.',
    'The classification system here is revised roughly every ten years, which produces a good deal of litigation and the occasional resignation of a famous estate from the process altogether. Tasting is straightforward: the village has dozens of shops and most châteaux take visitors by appointment.'
  ],
  see: [
    { n: 'L’Église Monolithe',
      d: 'A thirty-eight metre church hollowed out of solid rock, visited on a guided tour from the tourist office.' },
    { n: 'The bell tower',
      d: 'Standing on the ground above the underground church, climbable, with the vineyards all round.' },
    { n: 'The underground galleries',
      d: 'Around two hundred kilometres of quarry under the village and vines, now cellars, several open to visit.' },
    { n: 'The cloister of the Collégiale',
      d: 'Fourteenth century, quiet, and included with the tourist office tours.' },
    { n: 'The châteaux',
      d: 'Most take visitors by appointment. Ausone, Cheval Blanc, Angélus and Figeac are the names.' },
    { n: 'The macarons',
      d: 'Made here since 1620 to an Ursuline convent recipe, soft rather than the Paris kind.' }
  ],
  when: 'April to October. September and early October for the harvest. The village is small and fills fast.',
  stay: 'A full day, or a night to drink properly.',
  move: 'Thirty-five minutes by train from Bordeaux, then a short uphill walk.',
  eat: 'The village restaurants, which are good and priced accordingly. Lamprey, entrecôte and the Saint-Émilion wines.'
},

'NAQ-sarlat': {
  intro: [
    'Sarlat-la-Canéda has sixty-six protected buildings in a medieval centre of about eleven hectares, almost all of it in the golden limestone of the Périgord Noir with steep lauze stone-slab roofs, and it survived because the town stagnated economically for three centuries and nobody rebuilt anything.',
    'It was also the first place in France where the Malraux law of 1962 was applied, which funded restoration of whole urban quarters rather than individual monuments, and Sarlat was the pilot. That is why it looks as it does, and also why a good deal of it is restoration rather than survival.',
    'The Saturday market is the main event and is one of the great markets of France: foie gras, walnuts, truffles in winter, cèpes in autumn, cheeses, and in December a dedicated truffle market. The town is also the base for the Dordogne valley and the Vézère caves.'
  ],
  see: [
    { n: 'The Saturday market',
      d: 'Through the whole old town: foie gras, walnuts, truffles in winter, cèpes in autumn, and a large crowd.' },
    { n: 'Place de la Liberté',
      d: 'The main square, with the Hôtel de Maleville and the former church of Sainte-Marie, now the covered market.' },
    { n: 'The Lanterne des Morts',
      d: 'A twelfth-century conical stone tower behind the cathedral whose function is still not agreed.' },
    { n: 'The glass lift',
      d: 'Inside the Sainte-Marie bell tower, by Jean Nouvel, who is from Sarlat, giving a view over the roofs.' },
    { n: 'The lauze roofs',
      d: 'Stone slabs weighing up to five hundred kilos a square metre, which is why the roof timbers are so heavy.' },
    { n: 'The truffle market',
      d: 'December to February on Saturday mornings, with the Périgord black truffle sold by weight.' }
  ],
  when: 'April to October, with Saturday for the market. December for truffles. August is extremely crowded.',
  stay: 'Two nights as the base for the Dordogne.',
  move: 'By car; the nearest useful station is Sarlat, on a branch from Bergerac.',
  eat: 'Duck in every form, walnut oil, cèpes, truffle and the Bergerac and Cahors wines.'
},

'NAQ-dordogne-valley': {
  intro: [
    'The Dordogne between Souillac and Beynac is a river running through limestone cliffs with castles on top of them, and the density of those castles comes from the Hundred Years War, when the river was the frontier: Beynac held for France, Castelnaud for England, and they are in sight of each other across the valley.',
    'The valley also has five of the villages classified as among the most beautiful in France within twenty kilometres: La Roque-Gageac built under an overhang, Domme on a clifftop with a bastide grid, Beynac, Castelnaud and Limeuil. Several can be linked in a day by car or over two days by canoe.',
    'Canoeing is the best way to see it. The river is slow, shallow and almost entirely unobstructed, hire points put you in upstream and collect you downstream, and the view of the castles from the water is the one they were built to command.'
  ],
  see: [
    { n: 'Château de Beynac',
      d: 'On a hundred and fifty metres of cliff over the river, held for France, and the most dramatic site in the valley.' },
    { n: 'Château de Castelnaud',
      d: 'Opposite Beynac, held for England, now a museum of medieval warfare with working siege engines.' },
    { n: 'La Roque-Gageac',
      d: 'Built under a rock overhang on the river bank, with a troglodyte fort in the cliff above it.' },
    { n: 'Domme',
      d: 'A bastide on a clifftop with a grid plan, a market hall over a cave, and the valley laid out below.' },
    { n: 'Canoeing',
      d: 'Slow water and no obstacles, with hire points along the river, which is how to see the castles properly.' },
    { n: 'Les Jardins de Marqueyssac',
      d: 'Six kilometres of paths through a hundred and fifty thousand hand-clipped box plants, on a cliff above the river.' }
  ],
  when: 'May to September for the canoeing. June and September avoid the worst of the crowds.',
  stay: 'Three nights, based at Sarlat or in the valley.',
  move: 'A car is necessary. Canoe hire companies run shuttles.',
  eat: 'Duck confit, walnut salad, cabécou cheese and Bergerac wine. The village restaurants along the river.'
},

'NAQ-eyzies-vezere': {
  intro: [
    'The Vézère valley holds fifteen decorated caves and twenty-five other prehistoric sites listed by UNESCO in a stretch of about forty kilometres, which makes it the densest concentration of Palaeolithic art and occupation anywhere in the world. Les Eyzies-de-Tayac in the middle of it is where the Cro-Magnon skeletons were found in 1868.',
    'Lascaux is the famous one and is closed; what makes the valley remarkable is how many open caves there are with original art. Font-de-Gaume still has polychrome painting, which is now unique among publicly accessible caves in France; Les Combarelles has engravings; Rouffignac has a kilometre of gallery with mammoths, visited on a small electric train.',
    'Numbers at Font-de-Gaume are strictly limited to protect the pigment, with around eighty visitors a day in small groups, and tickets go on sale online and are gone within minutes. Planning months ahead is not optional if that is the one you want.'
  ],
  see: [
    { n: 'Font-de-Gaume',
      d: 'The only cave with original polychrome painting still open to the public in France. Book months ahead.' },
    { n: 'Rouffignac',
      d: 'A kilometre of gallery with around two hundred and fifty figures including mammoths, by small electric train.' },
    { n: 'Les Combarelles',
      d: 'Six hundred engravings in a narrow gallery, visited in groups of six, which is as intimate as it gets.' },
    { n: 'Musée National de Préhistoire',
      d: 'At Les Eyzies, with the best Palaeolithic collection in the world and the context for everything else.' },
    { n: 'Abri du Cap Blanc',
      d: 'A sculpted frieze of horses carved in high relief on a shelter wall, which is rare and extraordinary.' },
    { n: 'La Roque Saint-Christophe',
      d: 'A kilometre-long cliff shelter inhabited from the Palaeolithic to the Renaissance, on five levels.' }
  ],
  when: 'April to October. Book Font-de-Gaume the moment tickets release; it sells out in minutes.',
  stay: 'Two days to see three or four sites properly.',
  move: 'By car. Les Eyzies has a small station on the Périgueux to Agen line.',
  eat: 'Les Eyzies and Montignac. This is Périgord food: duck, walnut, truffle and cèpes.'
},

'NAQ-ile-de-re': {
  intro: [
    'The Île de Ré is thirty kilometres long and never more than five wide, connected to La Rochelle by a toll bridge of nearly three kilometres since 1988, and it is flat, white-walled, green-shuttered and almost entirely cycled rather than driven.',
    'There are a hundred and ten kilometres of cycle path on an island with no hills, which is the single best thing about it, linking ten villages, the salt marshes in the north, the oyster beds, the pine forest and the beaches on the south coast.',
    'Saint-Martin-de-Ré is the main town, fortified by Vauban in the 1680s with a complete star-shaped enceinte that is now UNESCO-listed, and from which convicts were shipped to the penal colonies in Guiana until 1938. The Phare des Baleines at the western tip is fifty-seven metres and climbable.'
  ],
  see: [
    { n: 'The cycle network',
      d: 'A hundred and ten kilometres of flat marked path linking every village, which is how the island is seen.' },
    { n: 'Saint-Martin-de-Ré',
      d: 'Vauban’s complete star fortification round a harbour town, UNESCO-listed, with a rampart walk.' },
    { n: 'The salt marshes',
      d: 'In the north around Loix and Ars, worked by hand, with a salt museum and paths through the ponds.' },
    { n: 'Phare des Baleines',
      d: 'Fifty-seven metres at the western tip, two hundred and fifty-seven steps, with the Atlantic from the top.' },
    { n: 'Ars-en-Ré',
      d: 'With a black-and-white steeple painted as a sea mark, and one of the prettiest village centres.' },
    { n: 'The oysters and the donkeys',
      d: 'Oyster cabins on the north shore, and the Baudet du Poitou donkeys famously kept in striped trousers.' }
  ],
  when: 'May to September. July and August fill completely and the bridge queues.',
  stay: 'Three nights.',
  move: 'Train to La Rochelle, then bus or taxi over the bridge. Hire bicycles on arrival and leave the car.',
  eat: 'Oysters, mouclade, the island potatoes and the Ré salt. Harbour restaurants at Saint-Martin and La Flotte.'
},

'NAQ-la-rochelle': {
  intro: [
    'La Rochelle’s old harbour is guarded by three medieval towers, which is what everyone photographs, and the city behind them was a Protestant stronghold that held out against Richelieu for fourteen months in 1627 and 1628. Around three-quarters of the population starved to death before it fell.',
    'It was also a major Atlantic trading port, including in the slave trade, and the arcaded streets of the centre, which run for several kilometres under stone and timber, were built on that money. The arcades are the practical pleasure of the city: you can cross it in rain without getting wet.',
    'It now has the largest marina on the Atlantic coast, an aquarium that is among the best in Europe, and a maritime museum with ships afloat. The Île de Ré is over the bridge, and the German submarine base at La Pallice, built for the Atlantic U-boat campaign, is still standing to the west.'
  ],
  see: [
    { n: 'The three towers',
      d: 'Saint-Nicolas, La Chaîne and the Tour de la Lanterne, all climbable, with a chain once slung between two of them.' },
    { n: 'The arcaded streets',
      d: 'Several kilometres of covered walkway through the old centre, which is unusual at this scale in France.' },
    { n: 'The aquarium',
      d: 'Among the best in Europe, with a large Atlantic and tropical collection and a shark tunnel.' },
    { n: 'Musée Maritime',
      d: 'Ships afloat in the old harbour, including a meteorological frigate you go through.' },
    { n: 'The siege of 1628',
      d: 'Explained at the towers and the city museum, with the dyke Richelieu built across the harbour mouth.' },
    { n: 'The submarine base at La Pallice',
      d: 'A concrete pen built for the U-boat campaign, used as the location for Das Boot, still standing.' }
  ],
  when: 'May to September. The Francofolies music festival is in July and fills the city.',
  stay: 'Two nights.',
  move: 'Two and a half hours by TGV from Paris Montparnasse.',
  eat: 'Oysters, mussels, Charentais melon and pineau. The Cours des Dames and the market hall.'
},

'NAQ-saint-jean-de-luz': {
  intro: [
    'Saint-Jean-de-Luz has the only sheltered beach on the Basque coast, protected by three breakwaters built after storms repeatedly destroyed the town in the seventeenth and eighteenth centuries, which is why it is a swimming resort rather than a surf one.',
    'It was a whaling and corsair port. Basque whalers from here were working the Newfoundland banks by the sixteenth century, and the privateers of the seventeenth were effective enough that the town was repeatedly targeted in reprisal. The merchants’ houses on the harbour front date from that period.',
    'Louis XIV married Maria Theresa of Spain in the church of Saint-Jean-Baptiste here in 1660, as part of the Treaty of the Pyrenees, and the door they left by was walled up afterwards so that nobody else could use it. The church interior, with three tiers of carved oak galleries and a gilded altarpiece, is the finest Basque church in France.'
  ],
  see: [
    { n: 'Église Saint-Jean-Baptiste',
      d: 'Three tiers of carved oak galleries and a gilded altarpiece, where Louis XIV married in 1660.' },
    { n: 'The walled-up door',
      d: 'On the south side, bricked up after the royal wedding so that nobody else would pass through it.' },
    { n: 'The sheltered beach',
      d: 'Behind three breakwaters, which makes it the only genuinely calm swimming on this coast.' },
    { n: 'Maison Louis XIV',
      d: 'The shipowner’s house on the harbour where the king stayed, with the original interiors.' },
    { n: 'Ciboure',
      d: 'Across the harbour, Ravel’s birthplace, with a Dutch-gabled quay and a church with an octagonal tower.' },
    { n: 'La Rhune',
      d: 'A rack railway of 1924 up a nine-hundred-metre peak on the border, with pottoks and vultures.' }
  ],
  when: 'June to September. September is the best month on this coast.',
  stay: 'Two nights.',
  move: 'Five hours by TGV from Paris, or fifteen minutes by train from Biarritz.',
  eat: 'Ttoro fish stew, txipirones, Espelette pepper and the macarons from Maison Adam, which Louis XIV ordered.'
},

'NAQ-pyrenees-ossau': {
  intro: [
    'The Vallée d’Ossau runs south from Pau into the high Pyrenees, ending at the Col du Pourtalet on the Spanish border, and it is dominated by the Pic du Midi d’Ossau, a two thousand eight hundred and eighty-four metre volcanic plug that stands alone and is the emblem of the French Pyrenees.',
    'It is one of the last strongholds of the Pyrenean brown bear, of which a small reintroduced population remains, and of the griffon and Egyptian vultures and the bearded vulture, which can be seen at the Falaise aux Vautours reserve at Aste-Béon with cameras on the nests.',
    'The Train d’Artouste is the other attraction: a narrow-gauge line built in the 1920s for dam construction, now the highest railway in Europe, running ten kilometres along a mountainside at around two thousand metres to a lake. The valley also has the Pic du Midi de Bigorre observatory one valley east.'
  ],
  see: [
    { n: 'Pic du Midi d’Ossau',
      d: 'Two thousand eight hundred and eighty-four metres of isolated volcanic plug, which dominates the whole valley.' },
    { n: 'Le Train d’Artouste',
      d: 'The highest railway in Europe, ten kilometres along a mountainside at two thousand metres to a lake.' },
    { n: 'La Falaise aux Vautours',
      d: 'A vulture reserve at Aste-Béon with live camera feeds from the nests on the cliff.' },
    { n: 'Lac de Bious-Artigues',
      d: 'The road head below the Pic, with walks from it including the circuit of the peak.' },
    { n: 'The Ossau cheese',
      d: 'Ossau-Iraty, made from sheep milk in the valley, with farms selling at the door in summer.' },
    { n: 'The bears',
      d: 'A small reintroduced population, rarely seen, and still the subject of considerable local argument.' }
  ],
  when: 'June to September for the high valleys. The Artouste train runs from late May to early October.',
  stay: 'Two or three nights.',
  move: 'By car from Pau, an hour to Laruns. Buses run up the valley.',
  eat: 'Garbure soup, Ossau-Iraty, Jurançon wine and the mountain lamb.'
},

'NAQ-cognac': {
  intro: [
    'Cognac is a grape brandy that can only be made in a delimited area round the town, from specified grapes, double-distilled in copper pot stills in a season that closes on 31 March, and aged in Limousin or Tronçais oak. The rules are strict and the industry is dominated by four large houses.',
    'The four are Hennessy, Rémy Martin, Martell and Courvoisier, and all of them run visits, which range from the slick to the genuinely technical. The town is built on the trade and the older buildings are black with the fungus that grows on the alcohol vapour evaporating from the cellars, which is called la part des anges.',
    'Beyond the big houses there are several hundred small producers in the six crus, of which Grande Champagne is the most prized, and the small ones are where the interest is. The town also has a Renaissance château where François I was born, now owned by Baron Otard.'
  ],
  see: [
    { n: 'The big four houses',
      d: 'Hennessy, Rémy Martin, Martell and Courvoisier, all with visits, from quick tours to technical tastings.' },
    { n: 'Château de Cognac',
      d: 'Where François I was born in 1494, now a working cellar belonging to Baron Otard, visited with a tasting.' },
    { n: 'The black walls',
      d: 'Fungus growing on evaporated alcohol across the old town, which is how you know where the cellars are.' },
    { n: 'The small producers',
      d: 'Several hundred in the six crus, with Grande Champagne the most prized, and far more interesting visits.' },
    { n: 'Musée des Arts du Cognac',
      d: 'On the making of it, from the vine to the barrel, which is worth doing before any tasting.' },
    { n: 'The Charente',
      d: 'Navigable, with boat trips and a towpath, and the stone was shipped down it to build the ports.' }
  ],
  when: 'Year round. Distillation runs from November to March, which is the interesting time to visit a working still.',
  stay: 'A night.',
  move: 'Three and a half hours by train from Paris via Angoulême.',
  eat: 'Charentais melon, Marennes oysters and the local butter and pineau.'
},

'NAQ-poitiers-futuroscope': {
  intro: [
    'Poitiers has one of the best concentrations of Romanesque architecture in France, which is a function of its importance in the eleventh and twelfth centuries under the dukes of Aquitaine, and of its subsequent decline, which left the buildings standing.',
    'Notre-Dame-la-Grande has a west front covered in carved figures across three tiers, which is among the most complete Romanesque sculptural programmes anywhere. The Baptistère Saint-Jean is the oldest Christian building in France, parts of it fourth-century, built when the city was Roman Pictavium.',
    'Futuroscope, ten kilometres north, opened in 1987 as a park of cinematic and immersive attractions rather than rides, which was a deliberate choice by the regional council. It is the second most visited theme park in France and has reinvented itself several times; the architecture of the 1980s pavilions is now its own period piece.'
  ],
  see: [
    { n: 'Notre-Dame-la-Grande',
      d: 'A Romanesque west front carved across three tiers, among the most complete programmes in Europe.' },
    { n: 'Baptistère Saint-Jean',
      d: 'Parts fourth-century, the oldest Christian building in France, with Merovingian sarcophagi.' },
    { n: 'Église Saint-Hilaire-le-Grand',
      d: 'Eleventh century, on the Compostela route, with an unusual seven-aisled nave solution to a roofing problem.' },
    { n: 'Futuroscope',
      d: 'Immersive cinema and simulator attractions rather than rides, ten kilometres north, and a 1980s design artefact.' },
    { n: 'The Palais des Ducs d’Aquitaine',
      d: 'With the Salle des Pas Perdus, a great hall of the twelfth century, inside the law courts.' },
    { n: 'Chauvigny',
      d: 'Twenty-five minutes east: five ruined castles on one ridge and a Romanesque church with carved capitals.' }
  ],
  when: 'Year round for the city. Futuroscope is best outside French school holidays.',
  stay: 'A night, two with Futuroscope.',
  move: 'An hour and a quarter by TGV from Paris Montparnasse, with a station at Futuroscope.',
  eat: 'Chabichou goat cheese, broyé du Poitou and the Haut-Poitou wines.'
},

'OCC-carcassonne': {
  intro: [
    'The Cité de Carcassonne is a double-walled hilltop town with fifty-two towers and three kilometres of rampart, and it is the largest fortified city in Europe. The inner wall is Gallo-Roman and Visigothic at the base, the outer is thirteenth-century, built after the Albigensian Crusade took the town from the Trencavel viscounts in 1209.',
    'It was abandoned as a fortress when the border moved to the Pyrenees in 1659, decayed into a slum, and was scheduled for demolition in 1849. Prosper Mérimée intervened and Viollet-le-Duc restored it from 1853, adding the conical slate roofs that are not local and that scholars have argued about ever since.',
    'The honest position is that Carcassonne is partly authentic and partly a nineteenth-century idea of the Middle Ages, and that it is nonetheless extraordinary. It is also extremely busy: around two million visitors a year through gates built for a few thousand residents.'
  ],
  see: [
    { n: 'The ramparts',
      d: 'Three kilometres of double wall with fifty-two towers, with a paid circuit along a long stretch of the inner one.' },
    { n: 'Château Comtal',
      d: 'The viscounts’ castle inside the walls, with its own moat, and the rampart access.' },
    { n: 'Basilique Saint-Nazaire',
      d: 'Romanesque nave with a Gothic choir and transept and some of the best thirteenth-century glass in the south.' },
    { n: 'The lices',
      d: 'The space between the two walls, walkable free of charge, and the best way to understand the defences.' },
    { n: 'The view from the Pont Vieux',
      d: 'From the lower town across the Aude, which is where the whole silhouette resolves and is best at dusk.' },
    { n: 'The Bastide Saint-Louis',
      d: 'The lower town, a thirteenth-century grid where people actually live, with a market hall and good restaurants.' }
  ],
  when: 'April to June and September to October. The 14 July fireworks over the Cité are famous and the town is impossible that night.',
  stay: 'A night, staying inside the walls to have it at dawn.',
  move: 'Train to Carcassonne, five and a half hours from Paris, then a twenty-minute walk uphill or a shuttle.',
  eat: 'Cassoulet, which Carcassonne claims along with Castelnaudary and Toulouse. Eat in the Bastide rather than the Cité.'
},

'OCC-pont-du-gard': {
  intro: [
    'The Pont du Gard is the tallest Roman aqueduct bridge standing, at forty-nine metres, and it carried water across the Gardon on three tiers of arches as part of a fifty-kilometre channel from a spring at Uzès to Nîmes, built in the first century AD.',
    'The engineering is the point. The whole fifty kilometres drops only about twelve metres, an average gradient of one in four thousand, which required survey accuracy that is hard to credit with the instruments available. The bridge itself is built without mortar, from blocks of up to six tonnes, with projecting stones left in place for the scaffolding.',
    'It survived because it was used as a road bridge through the Middle Ages, which gave people a reason to maintain it. The channel at the top can be walked on guided visits only; the lower deck is open, and the river below is swimmable and is where most visitors spend the afternoon.'
  ],
  see: [
    { n: 'The bridge',
      d: 'Forty-nine metres on three tiers, built without mortar from blocks of up to six tonnes.' },
    { n: 'The water channel',
      d: 'At the top, walkable on a guided visit, with the limescale deposits that show how long it ran.' },
    { n: 'The gradient',
      d: 'Twelve metres of fall over fifty kilometres, which is the real achievement and is explained in the museum.' },
    { n: 'The museum',
      d: 'On the right bank, covering Roman hydraulics properly, which makes the bridge make sense.' },
    { n: 'The river',
      d: 'Swimmable below the arches, with canoe hire upstream at Collias, which is the best way to arrive.' },
    { n: 'The scaffolding stones',
      d: 'Left projecting from the piers so that repairs could be staged, which they were for centuries.' }
  ],
  when: 'April to October. Early morning or evening in summer; it is very hot and very busy in the middle of the day.',
  stay: 'Three hours, longer with the river.',
  move: 'By car from Nîmes or Avignon, half an hour. Buses in summer.',
  eat: 'Restaurants on both banks. Carry a picnic for the riverside instead.'
},

'OCC-cirque-de-gavarnie': {
  intro: [
    'The Cirque de Gavarnie is a glacial amphitheatre in the high Pyrenees, about eight hundred metres deep and three to four kilometres across at the rim, with walls in three distinct limestone tiers and the Grande Cascade dropping four hundred and twenty-two metres down the back of it.',
    'It is on the Spanish border, inside the Pyrenees national park and the UNESCO Pyrénées-Mont Perdu site, with the Brèche de Roland, a natural gap forty metres wide and a hundred metres high in the ridge at two thousand eight hundred metres, which legend says Roland cut with his sword.',
    'The village at the mouth of the cirque is a tourist operation of souvenir shops and donkey rides, and the walk from it to the foot of the cascade takes about an hour and a half each way on a wide track. Going further, to the Refuge des Sarradets or the Brèche, is a serious mountain day.'
  ],
  see: [
    { n: 'The Grande Cascade',
      d: 'Four hundred and twenty-two metres down the back wall, the tallest in France, reached in ninety minutes on foot.' },
    { n: 'The cirque walls',
      d: 'Eight hundred metres in three limestone tiers, which is the view from the village and from the whole valley.' },
    { n: 'La Brèche de Roland',
      d: 'A forty by hundred metre gap in the ridge at two thousand eight hundred metres, a long day or an overnight at the refuge.' },
    { n: 'The Cirque de Troumouse',
      d: 'Next valley east, larger and far quieter, reached by a toll road to two thousand metres.' },
    { n: 'The Cirque d’Estaubé',
      d: 'The third of the three, reached on foot only, which is why almost nobody goes.' },
    { n: 'The Port de Boucharo',
      d: 'The road pass at two thousand two hundred and seventy metres, with walks along the border ridge.' }
  ],
  when: 'June to September. Snow closes the high routes outside that and the cascade is at its best in June.',
  stay: 'A full day, or two with a night at a refuge.',
  move: 'By car from Lourdes, an hour and a half. Buses in summer from Luz-Saint-Sauveur.',
  eat: 'The village has restaurants aimed at day visitors. Garbure and mountain lamb.'
},

'OCC-gorges-du-tarn': {
  intro: [
    'The Gorges du Tarn run for about fifty kilometres between Le Rozier and Ispagnac, cut four hundred to six hundred metres deep into the limestone of the Causses, which are high dry plateaux with almost no surface water because it all drains underground.',
    'The road along the bottom, built in the nineteenth century, is one of the great drives in France, with the river below and the walls above and villages built into niches in the cliff: Sainte-Enimie, Castelbouc under an overhang with a ruined castle, La Malène, and Saint-Chély-du-Tarn with a spring coming out of the rock behind the church.',
    'The best way through is on the water: canoes and kayaks from Sainte-Enimie or Les Vignes, with the Détroits section where the gorge narrows and the walls close in. The Point Sublime above gives the view from the rim, and the Causse Méjean above that holds the Aven Armand cave and a herd of reintroduced Przewalski horses.'
  ],
  see: [
    { n: 'The Détroits',
      d: 'Where the gorge narrows to its tightest, best from a canoe or on the boat trip from La Malène.' },
    { n: 'Point Sublime',
      d: 'On the rim, with four hundred metres of gorge below and the whole Détroits section visible.' },
    { n: 'Sainte-Enimie',
      d: 'A stone village in the gorge wall round a spring, which is the main base for canoeing.' },
    { n: 'Castelbouc',
      d: 'Houses under a rock overhang with a ruined castle on top, which looks impossible and is.' },
    { n: 'Aven Armand',
      d: 'On the causse above: a chamber a hundred metres long with stalagmites up to thirty metres, by funicular.' },
    { n: 'Canoeing',
      d: 'From Sainte-Enimie or Les Vignes, half or full day, with hire companies running shuttles back.' }
  ],
  when: 'May to September for canoeing. The road is open year round and is at its best in autumn.',
  stay: 'Two nights.',
  move: 'A car is necessary. Millau is the nearest town of any size, with the viaduct on the way in.',
  eat: 'Aligot, Roquefort from thirty minutes away, and the Causses lamb.'
},

'OCC-camargue': {
  intro: [
    'The Camargue is the Rhône delta: around a hundred and fifty thousand hectares of lagoon, salt marsh, reed bed and rice paddy between the two arms of the river, almost entirely flat, with the Mediterranean on one side and the Crau steppe on the other.',
    'It supports the largest breeding colony of greater flamingos in Europe, with ten to twenty thousand pairs on the Étang du Fangassier depending on the year, plus around four hundred other bird species. The Parc Ornithologique du Pont de Gau is where to see them without effort.',
    'It also has the white Camargue horses, which are born dark and lighten with age, and the black Camargue cattle, raised for the course camarguaise, a bullfighting form in which a rosette is taken from between the bull’s horns and the bull is not killed. Both are herded by gardians from the manades, which can be visited.'
  ],
  see: [
    { n: 'The flamingos',
      d: 'Ten to twenty thousand breeding pairs, with the Parc Ornithologique du Pont de Gau the easiest place to see them.' },
    { n: 'The salt works at Salin-de-Giraud',
      d: 'Pink evaporation ponds and a mountain of salt, visited by a small train in season.' },
    { n: 'Saintes-Maries-de-la-Mer',
      d: 'The fortified church where Sara is venerated, with the Roma pilgrimage on 24 and 25 May.' },
    { n: 'The manades',
      d: 'Working ranches with the horses and black cattle, several open for visits and rides.' },
    { n: 'Digue à la Mer',
      d: 'A twenty-kilometre sea dyke walkable or cyclable between the lagoons and the sea, with birds the whole way.' },
    { n: 'Aigues-Mortes',
      d: 'A complete thirteenth-century walled town on the western edge, built by Saint Louis as a crusader port.' }
  ],
  when: 'April to June for breeding birds and before the mosquitoes get serious. Late May for the pilgrimage.',
  stay: 'Two nights.',
  move: 'By car from Arles. Bicycles work well on the flat. Take insect repellent in any month.',
  eat: 'Camargue rice, bull meat in gardiane stew, telline clams and the Camargue red rice and salt.'
},

'OCC-albi': {
  intro: [
    'Albi cathedral is the largest brick building in the world: a hundred and thirteen metres long with walls up to several metres thick and a seventy-eight metre tower, built between 1282 and 1480 after the Albigensian Crusade as a deliberate statement of the Church’s reassertion over a region that had gone Cathar.',
    'From the outside it is a fortress with almost no windows. Inside it is covered with painting: an eighteenth-century ceiling, a Last Judgement of around 1500 across the west wall with the centre cut out in the seventeenth century to put in a chapel, and a rood screen in flamboyant stone lace.',
    'The town is brick as well, in the red of the Tarn clay, running down to the river with the Pont Vieux of 1035 still carrying traffic. Toulouse-Lautrec was born here and the Palais de la Berbie beside the cathedral holds the largest collection of his work anywhere.'
  ],
  see: [
    { n: 'The cathedral',
      d: 'A hundred and thirteen metres of brick, fortress-like outside and covered in painting inside.' },
    { n: 'The Last Judgement',
      d: 'Around 1500, across the west wall, with the centre removed in the 1690s for a chapel doorway.' },
    { n: 'The rood screen',
      d: 'Flamboyant stone carved to look like lace, with around two hundred painted statues on and around it.' },
    { n: 'Musée Toulouse-Lautrec',
      d: 'In the Palais de la Berbie, the largest collection of his work, including the Moulin Rouge posters.' },
    { n: 'The Pont Vieux',
      d: 'From 1035, still carrying traffic, with the cathedral and the brick town above it.' },
    { n: 'The Berbie gardens',
      d: 'Formal parterres on the old bishop’s palace terrace above the Tarn, free to walk.' }
  ],
  when: 'Year round. Spring and autumn are best; the Tarn valley is very hot in August.',
  stay: 'A night.',
  move: 'An hour by train from Toulouse. Six hours from Paris with a change.',
  eat: 'Gaillac wine from fifteen minutes away, Tarn lamb and the local tripous.'
},

'OCC-canal-du-midi': {
  intro: [
    'The Canal du Midi runs two hundred and forty kilometres from Toulouse to the Mediterranean at Sète, and it was built between 1667 and 1681 by Pierre-Paul Riquet, who financed much of it himself, died six months before it opened, and is buried in Toulouse cathedral.',
    'It is the oldest working canal in Europe and was the engineering achievement of its century. The problem was water: Riquet solved it by building a reservoir in the Montagne Noire and a forty-kilometre feeder channel to the summit level at Naurouze, which nobody had thought possible. There are sixty-three locks, a tunnel and several aqueducts.',
    'With the Canal de Garonne it links the Atlantic to the Mediterranean. It is now entirely leisure traffic, with hire boats from a dozen bases, and a towpath planted with plane trees that is being replanted because a canker fungus has killed tens of thousands of them.'
  ],
  see: [
    { n: 'The Fonseranes staircase',
      d: 'Eight locks in a flight at Béziers, dropping twenty-one metres, which is the most impressive structure on the canal.' },
    { n: 'The Seuil de Naurouze',
      d: 'The summit level and the feeder channel, with a monument to Riquet, where the engineering problem was solved.' },
    { n: 'The Malpas tunnel',
      d: 'A hundred and seventy-three metres through soft rock, dug in secret against the king’s orders, and the first canal tunnel.' },
    { n: 'The round lock at Agde',
      d: 'Circular, so that boats can turn and take one of three directions, which is unique.' },
    { n: 'Boating',
      d: 'Hire boats from Toulouse, Castelnaudary, Homps and elsewhere, with no licence required.' },
    { n: 'The towpath',
      d: 'Cyclable for most of the length, under the plane trees, which are being replanted after the canker.' }
  ],
  when: 'April to October. July and August are hot and the locks queue.',
  stay: 'A week by boat, or a day or two by bicycle.',
  move: 'Toulouse, Carcassonne, Narbonne and Béziers all have stations on or near the canal.',
  eat: 'Cassoulet at Castelnaudary, which claims to have invented it, and the Minervois and Corbières wines.'
},

'OCC-collioure': {
  intro: [
    'Collioure is a harbour under the Pyrenees where they come down into the Mediterranean, with a royal castle on the water, a church whose bell tower was the old harbour lighthouse, and terraced vineyards running up the hills behind it.',
    'Matisse and Derain spent the summer of 1905 here and the work they did became the first Fauve exhibition that autumn, which caused the scandal that gave the movement its name. Dufy, Signac, Braque and Picasso followed, and there is now a marked trail of reproductions set where the canvases were painted.',
    'The anchovies are the other thing. Collioure anchovies have been salted here since the Middle Ages and two small firms still do it by hand, and the wine is Banyuls, a fortified red made on terraces so steep that everything is done by hand or by mule.'
  ],
  see: [
    { n: 'Notre-Dame-des-Anges',
      d: 'On the water, with a bell tower that was the harbour lighthouse, and a baroque gilt altarpiece inside.' },
    { n: 'Le Château Royal',
      d: 'On the harbour, built by the kings of Majorca, fortified by Vauban, with the sea on three sides.' },
    { n: 'The Fauve trail',
      d: 'Reproductions of Matisse and Derain canvases set where they were painted, which works remarkably well.' },
    { n: 'The anchovies',
      d: 'Salted by hand by two remaining firms, both of which sell at the door and explain the process.' },
    { n: 'The Banyuls terraces',
      d: 'Vineyards on schist so steep that mules are still used, with tasting at the cellars along the coast.' },
    { n: 'The coast path',
      d: 'South towards Port-Vendres and Banyuls, with coves and the Pyrenees dropping into the sea.' }
  ],
  when: 'May to October. The Tramontane wind blows hard here in any season.',
  stay: 'Two nights.',
  move: 'Train to Collioure, five and a half hours from Paris via Perpignan.',
  eat: 'Anchovies, Banyuls, Collioure wine and the Catalan dishes. The harbour front and the back streets behind it.'
},

'OCC-conques': {
  intro: [
    'Conques is a village of about three hundred people in a steep wooded valley in the Aveyron, on the Via Podiensis pilgrim route to Compostela, and it exists because of a theft. In the ninth century a monk from here spent ten years in the monastery at Agen in order to steal the relics of Sainte Foy, a girl martyred in the fourth century, and bring them back.',
    'The relics made Conques rich, and the money built the abbey church of Sainte-Foy, a Romanesque pilgrimage church of around 1050 to 1120 with a tympanum over the west door carrying a hundred and twenty-four figures of the Last Judgement, with the colours partly surviving.',
    'The treasury holds the Majesty of Sainte Foy, a ninth-century reliquary statue covered in gold, gems and antique cameos with a Roman head reused as the face. It survived the Revolution because the villagers hid the pieces in their houses, and it is the only large Carolingian reliquary statue left in Europe.'
  ],
  see: [
    { n: 'The tympanum',
      d: 'A hundred and twenty-four figures of the Last Judgement over the west door, with original paint surviving in places.' },
    { n: 'The Majesty of Sainte Foy',
      d: 'A ninth-century gold reliquary statue with a reused Roman head, the only one of its kind left in Europe.' },
    { n: 'The treasury',
      d: 'Beyond the Majesty: reliquaries, processional crosses and the so-called A of Charlemagne.' },
    { n: 'The Soulages windows',
      d: 'A hundred and four windows by Pierre Soulages, from Rodez, in translucent colourless glass that changes with the light.' },
    { n: 'The village',
      d: 'Schist and slate houses on a slope, with no through traffic, which is what keeps it as it is.' },
    { n: 'The pilgrim route',
      d: 'The Via Podiensis passes through, and the Pont Romain below the village is on it.' }
  ],
  when: 'April to October. The village is very quiet in winter and some things close.',
  stay: 'A night, which gives you the village in the evening after the day visitors.',
  move: 'By car from Rodez, forty-five minutes. Public transport is minimal.',
  eat: 'Aligot, stuffed cabbage and the Marcillac wine from the next valley.'
},

'OCC-nimes': {
  intro: [
    'Nîmes has the best-preserved Roman amphitheatre in the world. Built around 70 AD for twenty-four thousand spectators, it survived because the Visigoths turned it into a fortress and it was then filled with houses for a thousand years, which protected the structure while ruining the interior.',
    'The Maison Carrée, a temple of around 2 AD, is the most complete Roman temple anywhere, and it survived for similar reasons: continuous use as a church, a town hall, a stable and a storehouse. Thomas Jefferson studied it for the Virginia State Capitol.',
    'The city was also the home of denim: serge de Nîmes, a twilled cotton, which Levi Strauss used and whose name contracted to denim. The Jardins de la Fontaine, laid out in 1745 round a Roman spring, are among the oldest public gardens in Europe, with the Tour Magne, a Roman tower, on the hill above.'
  ],
  see: [
    { n: 'Les Arènes',
      d: 'The best-preserved Roman amphitheatre anywhere, for twenty-four thousand, and still in use for events.' },
    { n: 'La Maison Carrée',
      d: 'The most complete Roman temple in existence, from around 2 AD, which Jefferson copied for Virginia.' },
    { n: 'Musée de la Romanité',
      d: 'Opposite the amphitheatre, opened 2018, with mosaics and the city’s Roman history, and a roof terrace.' },
    { n: 'Jardins de la Fontaine',
      d: 'Laid out in 1745 round the Roman spring, among the oldest public gardens in Europe.' },
    { n: 'La Tour Magne',
      d: 'A Roman tower on the hill in the gardens, climbable, with the whole city and the Rhône plain beyond.' },
    { n: 'The feria',
      d: 'Bullfighting and street festival at Pentecost and in September, which fills the city entirely.' }
  ],
  when: 'April to June and September to October. July and August are extremely hot.',
  stay: 'Two nights.',
  move: 'Three hours by TGV from Paris. The Pont du Gard and Arles are both half an hour away.',
  eat: 'Brandade de morue, which is the city’s dish, and the Costières de Nîmes wines.'
},

'OCC-saint-cirq-lapopie': {
  intro: [
    'Saint-Cirq-Lapopie sits on a cliff a hundred metres above the Lot, a village of around two hundred people with thirteen listed buildings, which were saved because André Breton bought a house here in 1950 and the Surrealists made it fashionable at exactly the point it was about to fall down.',
    'Before that it was a working village of woodturners who made the taps for wine barrels, which is why the houses have wide ground-floor workshop openings. The church is fifteenth-century on a Romanesque base, and above it the ruins of three castles belonging to three families who shared the rock.',
    'It is on the Lot valley road and the Compostela route, which means it is extremely busy in summer for a village with one street. Early morning, evening or the shoulder seasons are the difference between a remarkable place and a queue.'
  ],
  see: [
    { n: 'The village street',
      d: 'Timber and stone houses with workshop openings at ground level, stepping down the cliff.' },
    { n: 'The castle ruins',
      d: 'Above the village, free, with the Lot valley from the top and a hundred-metre drop below.' },
    { n: 'The church',
      d: 'Fifteenth century on a Romanesque base, fortified, with a bell tower over the valley.' },
    { n: 'The Breton house',
      d: 'Where André Breton spent his summers from 1950, which is why the village was saved.' },
    { n: 'The Lot',
      d: 'Below, navigable, with canoe hire and a towpath cut into the cliff at the Chemin de Halage.' },
    { n: 'Grotte du Pech Merle',
      d: 'Twenty minutes away: a cave with original Palaeolithic painting including spotted horses and human footprints.' }
  ],
  when: 'April to June and September to October. Early or late in the day in summer.',
  stay: 'Three hours, or a night to have it empty.',
  move: 'By car from Cahors, forty minutes. Buses are limited.',
  eat: 'Cahors wine, which is Malbec, duck, and the Rocamadour cheese.'
},

'OCC-cathar-castles': {
  intro: [
    'The so-called Cathar castles are a group of fortresses on peaks in the Corbières and the Fenouillèdes, south of Carcassonne, which were strongholds of the Occitan nobility during the Albigensian Crusade of 1209 to 1229 and were rebuilt by the French crown afterwards as border fortresses against Aragon.',
    'The name is a nineteenth-century invention and most of what stands is royal French work from after the Cathars were destroyed, which is worth knowing. What is not in doubt is the history: Montségur, where around two hundred and twenty perfecti were burned in March 1244 after a ten-month siege rather than renounce their faith.',
    'The sites are spectacular regardless of the label. Peyrepertuse runs three hundred metres along a knife-edge ridge at eight hundred metres; Quéribus is a single tower on a pinnacle; Puilaurens, Termes and Aguilar complete the five sons of Carcassonne. Each needs a steep walk up.'
  ],
  see: [
    { n: 'Peyrepertuse',
      d: 'Three hundred metres of fortification along a ridge at eight hundred metres, which is the most extraordinary of them.' },
    { n: 'Quéribus',
      d: 'A keep on a pinnacle at seven hundred and twenty-eight metres, with a vaulted hall inside and the Pyrenees beyond.' },
    { n: 'Montségur',
      d: 'Where around two hundred and twenty Cathars were burned in 1244, with a steep twenty-minute climb to the ruins.' },
    { n: 'Puilaurens',
      d: 'In forest at seven hundred metres, with a zigzag approach wall, and far fewer visitors than the others.' },
    { n: 'Lastours',
      d: 'Four castles on one ridge near Carcassonne, best seen from the viewpoint opposite.' },
    { n: 'The walks',
      d: 'Every site needs a steep climb of twenty to forty minutes, with no shade and strong wind. Take water.' }
  ],
  when: 'April to June and September to October. The sites are exposed and the Tramontane can be dangerous on the ridges.',
  stay: 'Two days to see three or four of them.',
  move: 'A car is essential. The sites are spread across sixty kilometres of mountain road.',
  eat: 'Village restaurants in Cucugnan, Duilhac and Lagrasse. Corbières and Fitou wines.'
},

'OCC-toulouse': {
  intro: [
    'Toulouse is built of brick, which is why it is called la Ville Rose, and it is the fourth city of France and the centre of European aerospace: Airbus assembles here, the European space agency has its French operations here, and around a hundred thousand people in the region work in the industry.',
    'The Basilique Saint-Sernin is the largest Romanesque church still standing, built from the eleventh century for the pilgrim traffic to Compostela, with a five-storey octagonal tower and an ambulatory designed to move crowds past the relics without stopping the mass.',
    'The city was the capital of the counts of Toulouse and the centre of Occitan culture, and the Place du Capitole with its brick façade and the Jacobins church, which has a single column fanning into twenty-two vault ribs, are the other two things to see. The Canal du Midi starts here.'
  ],
  see: [
    { n: 'Basilique Saint-Sernin',
      d: 'The largest Romanesque church standing, with a five-storey tower and an ambulatory built for pilgrim crowds.' },
    { n: 'Les Jacobins',
      d: 'A Dominican church with a single palm column fanning into twenty-two ribs, holding Thomas Aquinas’s relics.' },
    { n: 'Place du Capitole',
      d: 'The main square with the brick city hall, the Occitan cross in the paving and the cafés along one side.' },
    { n: 'Cité de l’Espace',
      d: 'With a full-size Ariane 5 and a Mir module, which is the best space museum in Europe.' },
    { n: 'The Airbus tour',
      d: 'Assembly line visits at Blagnac, booked well in advance with identity documents required.' },
    { n: 'Musée des Augustins',
      d: 'Romanesque sculpture in a fourteenth-century convent, which is the best collection of its kind anywhere.' }
  ],
  when: 'Year round. Spring and autumn; July and August are very hot.',
  stay: 'Two nights.',
  move: 'Four and a quarter hours by TGV from Paris Montparnasse. Metro and trams in the city.',
  eat: 'Cassoulet, saucisse de Toulouse, duck and the Fronton wines. The Victor Hugo covered market.'
},

'OCC-lourdes': {
  intro: [
    'In February 1858 a fourteen-year-old girl, Bernadette Soubirous, reported eighteen apparitions of the Virgin in a grotto at Massabielle outside Lourdes. The Church investigated for four years and accepted them, and the town now receives three to six million pilgrims a year, which makes it the busiest Marian shrine in the world.',
    'The sanctuary covers fifty-two hectares with twenty-two places of worship, including the underground Basilica of Saint Pius X, which holds twenty-five thousand people and is one of the largest churches in the world. The spring in the grotto feeds taps and baths, and around three hundred and fifty thousand people bathe each year.',
    'Seventy cures have been formally recognised by the medical bureau out of thousands of claims. Whatever a visitor makes of that, the thing to understand is the scale of the sick and disabled pilgrimage: Lourdes has more hotel beds than any French city outside Paris, built for people who arrive on stretchers.'
  ],
  see: [
    { n: 'The grotto',
      d: 'Where the apparitions were reported, with the spring, open day and night, with a queue to touch the rock.' },
    { n: 'The torchlight procession',
      d: 'Every evening from April to October, tens of thousands of candles through the sanctuary, which is the most affecting part.' },
    { n: 'Basilique Saint-Pie-X',
      d: 'Underground, for twenty-five thousand people, finished in 1958 and one of the largest churches anywhere.' },
    { n: 'The baths',
      d: 'Around three hundred and fifty thousand people bathe in the spring water each year, free, with long queues.' },
    { n: 'The château fort',
      d: 'On the rock above the town, predating the apparitions entirely, with a Pyrenean museum and a good view.' },
    { n: 'Le Pic du Jer',
      d: 'A funicular of 1900 to nine hundred metres, with the Pyrenees and the sanctuary below.' }
  ],
  when: 'April to October for the processions. The sanctuary is open year round but much is reduced in winter.',
  stay: 'A night.',
  move: 'Five and a half hours by TGV from Paris, or fly to Tarbes-Lourdes.',
  eat: 'The town is full of hotel dining rooms. Garbure and Pyrenean lamb at the better ones.'
},

'OCC-montpellier': {
  intro: [
    'Montpellier has the oldest continuously operating medical school in the world, founded in 1220, where Nostradamus studied and Rabelais took his degree, and the oldest botanical garden in France, planted in 1593 to supply it. The city is young as a result: around a third of the population is students.',
    'It has no Roman past, which is unusual on this coast; it was founded in the tenth century as a trading town and grew on spices and medicine. The Écusson, the old centre, is a dense knot of lanes with seventeenth and eighteenth-century mansions behind plain doors, and courtyards that can be seen on guided visits.',
    'From the 1980s Ricardo Bofill’s Antigone quarter extended the city eastward in postmodern neoclassicism on a monumental axis, which divides opinion and is worth walking once. The Musée Fabre is one of the best provincial collections in France, and the beach is ten kilometres away by tram and bicycle.'
  ],
  see: [
    { n: 'Place de la Comédie',
      d: 'The main square, the largest pedestrian space in Europe by some counts, with the opera on one side.' },
    { n: 'Musée Fabre',
      d: 'Courbet, Delacroix, Bazille and a Soulages room, which is among the best provincial museums in France.' },
    { n: 'Le Jardin des Plantes',
      d: 'Planted in 1593 for the medical school and the oldest botanical garden in France.' },
    { n: 'The Écusson',
      d: 'The old centre, with mansion courtyards behind plain doors, best seen on a guided walk.' },
    { n: 'Antigone',
      d: 'Bofill’s postmodern neoclassical quarter on a monumental axis, which is worth walking and arguing about.' },
    { n: 'The medical faculty',
      d: 'Founded 1220 and still operating, with an anatomy museum, which is the oldest such school in the world.' }
  ],
  when: 'Year round. Spring and autumn are best; August is hot and the students are gone.',
  stay: 'Two nights.',
  move: 'Three and a half hours by TGV from Paris. Trams through the city and to the edge of the beach.',
  eat: 'Oysters from Bouzigues on the Thau lagoon, the Pic Saint-Loup wines and the Languedoc cooking.'
},

'PRO-verdon': {
  intro: [
    'The Gorges du Verdon are twenty-five kilometres of limestone canyon up to seven hundred metres deep and between six and a hundred metres wide at the bottom, cut by a river that is turquoise from suspended glacial rock flour. It is the deepest gorge in Europe and the usual comparison is to the Grand Canyon, which it is nothing like at close range.',
    'The river was first descended in 1905 by Édouard-Alfred Martel, who took three days and lost most of his equipment. The Sentier Martel along the bottom is now a marked route of about fifteen kilometres with ladders and two tunnels, which takes six to eight hours and is the best walk in Provence.',
    'Above, two rim roads run the length of it: the Route des Crêtes on the north with fourteen viewpoints, and the Corniche Sublime on the south. At the western end the Lac de Sainte-Croix, an artificial lake of twenty-two square kilometres made in 1973, is where the river comes out and where the pedal boats are.'
  ],
  see: [
    { n: 'Sentier Martel',
      d: 'Fifteen kilometres along the canyon floor with ladders and tunnels, six to eight hours, and the best walk here.' },
    { n: 'La Route des Crêtes',
      d: 'Twenty-three kilometres round the north rim with fourteen viewpoints, driveable in one direction only in parts.' },
    { n: 'Point Sublime',
      d: 'Where the Couloir Samson section begins, with the full depth of the gorge below.' },
    { n: 'Lac de Sainte-Croix',
      d: 'At the western end, with electric boats and pedalos that can go a short way up into the canyon mouth.' },
    { n: 'Moustiers-Sainte-Marie',
      d: 'A village under a cliff with a chapel on a path above it, and a faience tradition since the seventeenth century.' },
    { n: 'The climbing',
      d: 'Fifteen hundred routes on the gorge walls, which makes this one of the major limestone venues in Europe.' }
  ],
  when: 'May to October. Take a torch and water for the Sentier Martel, and check that it is open.',
  stay: 'Three nights.',
  move: 'A car is necessary. Castellane and Moustiers are the two ends.',
  eat: 'Moustiers and La Palud for restaurants, and the Verdon trout.'
},

'PRO-avignon': {
  intro: [
    'Avignon was the seat of the papacy from 1309 to 1377, when seven popes ruled from here rather than Rome, and then of the antipopes of the Great Schism until 1403. The Palais des Papes they built is the largest Gothic palace in the world, fifteen thousand square metres of it inside walls up to four metres thick.',
    'The palace was stripped at the Revolution and used as a barracks, which means the rooms are mostly bare stone; what survives is the frescoed chapels and the Chambre du Cerf, a hunting-scene study painted for Clement VI. The scale is the real subject, and it takes two hours to walk.',
    'The Pont Saint-Bénézet, the bridge of the song, was built in the twelfth century with twenty-two arches across the Rhône, and the river took them one by one until four were left in 1668 and nobody rebuilt it. The Festival d’Avignon each July is the largest performing arts festival in the world by number of shows.'
  ],
  see: [
    { n: 'Le Palais des Papes',
      d: 'Fifteen thousand square metres of Gothic palace, mostly bare stone, with frescoed chapels surviving.' },
    { n: 'La Chambre du Cerf',
      d: 'Clement VI’s study, painted with hunting and fishing scenes, which is the best-preserved room in the palace.' },
    { n: 'Le Pont Saint-Bénézet',
      d: 'Four arches of a twenty-two arch twelfth-century bridge, which the Rhône removed over five centuries.' },
    { n: 'Le Rocher des Doms',
      d: 'The garden on the rock above the palace, with the Rhône, the bridge and Villeneuve opposite.' },
    { n: 'Le Festival d’Avignon',
      d: 'Early July, the official festival plus the Off, which together make it the largest performing arts event anywhere.' },
    { n: 'Villeneuve-lès-Avignon',
      d: 'Across the river, with the Fort Saint-André and the Chartreuse, and a view back at the papal city.' }
  ],
  when: 'April to June and September to October. July means the festival and no accommodation at any price.',
  stay: 'Two nights.',
  move: 'Two and a half hours by TGV from Paris, with a shuttle from the TGV station to the centre.',
  eat: 'Les Halles covered market, Châteauneuf-du-Pape fifteen minutes away, and the Provençal cooking.'
},

'PRO-gordes-luberon': {
  intro: [
    'Gordes is built in concentric terraces up a rock at the northern edge of the Luberon, in the pale stone it stands on, and it is the village that put this part of Provence on the map: Chagall and Vasarely lived here, and Peter Mayle’s books in the 1980s brought the rest.',
    'The Luberon is a limestone massif between Apt and Cavaillon with a dozen hill villages on it, a regional park, and a reputation that has made property here among the most expensive in rural France. The villages are genuinely beautiful and genuinely crowded in August, and the distinction between those two facts matters.',
    'The Abbaye de Sénanque, in a fold below Gordes, is a twelfth-century Cistercian house still occupied by monks, with a lavender field in front of it that is the single most photographed image of Provence. It flowers from late June to mid-July, which is the only time that photograph can be taken.'
  ],
  see: [
    { n: 'Abbaye de Sénanque',
      d: 'Twelfth-century Cistercian, still a working monastery, with the lavender field in front from late June to mid-July.' },
    { n: 'Gordes village',
      d: 'Terraced up a rock in pale stone, with a castle, and best seen from the road approaching from Cavaillon.' },
    { n: 'Le Village des Bories',
      d: 'Twenty dry-stone huts in corbelled construction, a form used here from prehistory into the nineteenth century.' },
    { n: 'The Luberon villages',
      d: 'Bonnieux, Lacoste, Ménerbes, Lourmarin and Roussillon, all within half an hour of each other.' },
    { n: 'Fontaine-de-Vaucluse',
      d: 'The largest spring in France, which comes out of a cliff and whose depth has never been fully measured.' },
    { n: 'The cycling',
      d: 'Marked routes across the massif, which is how to see the villages without parking in any of them.' }
  ],
  when: 'May to June and September. Late June and early July for lavender. August is to be avoided.',
  stay: 'Three nights.',
  move: 'A car is necessary. Avignon TGV is forty-five minutes away.',
  eat: 'Market days in each village, with Apt on Saturday the largest. Luberon wine, goat cheese and truffle in winter.'
},

'PRO-calanques': {
  intro: [
    'The Calanques are a twenty-kilometre stretch of limestone coast between Marseille and Cassis cut into narrow steep-sided inlets, the result of river valleys drowned when the sea rose after the last ice age. They became France’s tenth national park in 2012, the first to cover land, sea and a city at once.',
    'The water in them is an intense blue-green from the white limestone bottom, and the cliffs reach four hundred metres at Cap Canaille, the highest sea cliff in France. There are no roads to most of them: En-Vau, Port-Pin, Sugiton and Morgiou are reached on foot or by boat only.',
    'The walking is hard and hot. These are rock paths with no shade, and in high summer the fire risk closes the massif entirely on days of high wind, sometimes at a few hours’ notice. Access to En-Vau and Sugiton now requires a free booked permit in summer because the numbers were destroying the paths.'
  ],
  see: [
    { n: 'Calanque d’En-Vau',
      d: 'The narrowest and most dramatic, with a small beach at the head, reached in ninety minutes on foot from Cassis.' },
    { n: 'Calanque de Sugiton',
      d: 'Closest to Marseille, with a permit system in summer, and two small coves at the bottom.' },
    { n: 'Cap Canaille',
      d: 'Four hundred metres, the highest sea cliff in France, with the Route des Crêtes along the top.' },
    { n: 'Calanque de Port-Pin',
      d: 'Easier to reach than En-Vau, with pines down to the water, which makes it the best swim for the effort.' },
    { n: 'The boat trips',
      d: 'From Cassis and Marseille, which is how to see all of them in two hours without the walking.' },
    { n: 'The fire closures',
      d: 'The massif closes on high-risk days with little notice. Check the daily access map before setting out.' }
  ],
  when: 'April to June and September to October. July and August bring heat, crowds and closures.',
  stay: 'A day or two.',
  move: 'Buses and boats from Cassis or Marseille. The Luminy campus is the trailhead for Sugiton.',
  eat: 'Carry water and food; there is nothing in the calanques. Cassis or Marseille afterwards.'
},

'PRO-marseille': {
  intro: [
    'Marseille was founded by Greeks from Phocaea around 600 BC, which makes it the oldest city in France by about five centuries, and it has been a port of arrival ever since: Armenians, Italians, Corsicans, Algerians, Comorians and West Africans, in waves, which is what the city is.',
    'It is not a pretty Provençal town and does not try to be. The Vieux-Port is a working harbour with a fish market on the quay every morning, Le Panier behind it is the oldest quarter and was the hiding place and then the deportation site of the Jewish population in 1943, and the Cours Julien is covered in street art.',
    'The 2013 European Capital of Culture year transformed the waterfront, with the MuCEM connected to Fort Saint-Jean by a footbridge and the Villa Méditerranée beside it. Notre-Dame de la Garde on its hill is visible from everywhere and is where the city goes.'
  ],
  see: [
    { n: 'Notre-Dame de la Garde',
      d: 'On a hundred and sixty-two metres of limestone, with ex-voto models of ships inside and the whole city below.' },
    { n: 'Le MuCEM',
      d: 'On Mediterranean civilisations, in a concrete lattice box linked to Fort Saint-Jean by a high footbridge.' },
    { n: 'Le Panier',
      d: 'The oldest quarter, steep and narrow, with the Vieille Charité, a seventeenth-century almshouse, at its centre.' },
    { n: 'Château d’If',
      d: 'The island prison of The Count of Monte Cristo, twenty minutes by boat, with the Frioul islands beyond.' },
    { n: 'The fish market',
      d: 'Every morning on the Quai des Belges, which is small, loud and entirely real.' },
    { n: 'Cours Julien',
      d: 'Street art, independent shops and bars, which is where the city’s own scene is.' }
  ],
  when: 'April to June and September to October. The Mistral blows hard and cold in winter and spring.',
  stay: 'Three nights.',
  move: 'Three and a quarter hours by TGV from Paris. Metro, trams and buses, plus the ferry across the Vieux-Port.',
  eat: 'Bouillabaisse at a place that takes orders a day ahead, panisse, pieds et paquets and navettes. Not the Vieux-Port tourist row.'
},

'PRO-valensole': {
  intro: [
    'The Plateau de Valensole is around eight hundred square kilometres of farmland between the Durance and the Verdon at around five hundred metres, and it grows the largest concentration of lavender in France. In the first half of July the whole plateau is in flower.',
    'The crop is mostly lavandin, a sterile hybrid of true lavender and spike lavender that yields far more oil and grows in neat deep-purple rows, which is what most of the famous photographs show. True fine lavender, which is what perfume uses, grows higher up around Sault and looks scrappier.',
    'The flowering runs from around the twentieth of June to the twentieth of July, with the harvest in mid-July, and after that the fields are stubble. Arriving on the first of August is a common and entirely avoidable mistake. The fields are private property and working farmland, which the tour buses regularly forget.'
  ],
  see: [
    { n: 'The lavender rows',
      d: 'Deep purple across the whole plateau in the first half of July, mostly lavandin rather than true lavender.' },
    { n: 'The D8 and D6 roads',
      d: 'Between Valensole, Puimoisson and Riez, which is where the best fields and the fewest coaches are.' },
    { n: 'The distilleries',
      d: 'Several on the plateau open in July, where the oil is steam-distilled from the cut crop.' },
    { n: 'Valensole village',
      d: 'On the edge of the plateau, with a fountain, a Romanesque church and the lavender honey.' },
    { n: 'The harvest',
      d: 'Mid-July, with machines cutting the rows, which is worth seeing and marks the end of the flowering.' },
    { n: 'The etiquette',
      d: 'These are working fields in private ownership. Photograph from the verge and do not walk into the rows.' }
  ],
  when: 'Roughly 20 June to 20 July. Outside that window there is nothing to see.',
  stay: 'A day, usually combined with the Verdon.',
  move: 'A car is necessary. Manosque is the nearest station.',
  eat: 'Riez and Valensole villages, with the lavender honey and the Haute-Provence lamb.'
},

'PRO-aix-en-provence': {
  intro: [
    'Aix was founded by the Romans in 123 BC on hot springs, was the capital of Provence under the counts, and became a city of parliamentarians and lawyers in the seventeenth and eighteenth centuries, who built the Mazarin quarter and the mansions along the Cours Mirabeau.',
    'It has around a hundred fountains, which is where the name comes from, and plane trees over most of its streets, and it is the most elegant city in Provence and the least characterful of them, which is a fair trade depending on what you want.',
    'Cézanne was born here in 1839 and painted Montagne Sainte-Victoire, the limestone ridge east of the city, some eighty times. His studio on the Chemin des Lauves is kept as he left it in 1906, with the objects from the still lifes on the shelves, and the mountain can be walked from Vauvenargues.'
  ],
  see: [
    { n: 'L’Atelier Cézanne',
      d: 'His studio kept as it was in 1906, with the actual objects from the still lifes on the shelves.' },
    { n: 'Cours Mirabeau',
      d: 'Plane trees, fountains and eighteenth-century mansions, with the cafés on the sunny side.' },
    { n: 'Montagne Sainte-Victoire',
      d: 'The ridge Cézanne painted eighty times, walkable from Vauvenargues in a long day to the Croix de Provence.' },
    { n: 'The Mazarin quarter',
      d: 'A seventeenth-century grid of mansions south of the Cours, with the Quatre Dauphins fountain.' },
    { n: 'Cathédrale Saint-Sauveur',
      d: 'Romanesque, Gothic and baroque in one building, with a fifth-century baptistery and the Burning Bush triptych.' },
    { n: 'Le Festival d’Aix',
      d: 'Opera in July in the archbishop’s courtyard and the Grand Théâtre, which is among the best in Europe.' }
  ],
  when: 'April to June and September to October. July for the opera festival.',
  stay: 'Two nights.',
  move: 'Three hours by TGV from Paris, with a shuttle from the TGV station. The centre is pedestrian.',
  eat: 'Calissons, which are the local almond sweet, and the Provençal cooking. The daily market on Place Richelme.'
},

'PRO-arles': {
  intro: [
    'Arles has a Roman amphitheatre for twenty thousand, a theatre, cryptoporticoes under the forum, baths and a necropolis, which is what you get from a city that backed Caesar against Pompey and was rewarded with the trade that Marseille lost.',
    'Van Gogh arrived in February 1888 and in fifteen months produced around three hundred paintings and drawings, including the Café Terrace, the Yellow House, the Langlois bridge and the Starry Night Over the Rhône. He also cut off part of his ear here and was committed to the hospital, whose courtyard he painted and which is now a cultural centre.',
    'None of his Arles paintings are in Arles. What there is instead is the Fondation Van Gogh, which shows contemporary work in dialogue with one or two loans, and a marked trail of easels at the painting sites. The Rencontres de la Photographie each summer is the most important photography festival in the world.'
  ],
  see: [
    { n: 'Les Arènes',
      d: 'A Roman amphitheatre for twenty thousand, still used for bullfights and the Camargue courses.' },
    { n: 'Les Alyscamps',
      d: 'A Roman and medieval necropolis along an avenue of sarcophagi, painted by both Van Gogh and Gauguin.' },
    { n: 'The Van Gogh easels',
      d: 'Reproductions placed at the painting sites through the town, including the café and the hospital courtyard.' },
    { n: 'Les Rencontres d’Arles',
      d: 'July to September, the most significant photography festival in the world, across the whole town.' },
    { n: 'Le Musée Départemental Arles Antique',
      d: 'With a Rhône barge raised in 2011 and a bust that may be Caesar from life, which is an exceptional museum.' },
    { n: 'LUMA Arles',
      d: 'A Gehry tower in a former railway works, with contemporary art and a park, opened 2021.' }
  ],
  when: 'April to June and September to October. July to September for the photography festival.',
  stay: 'Two nights.',
  move: 'Four hours from Paris by TGV with a change, or twenty minutes from Avignon.',
  eat: 'Camargue bull in gardiane, rice, and the Saturday market along the boulevard, which is one of the best in France.'
},

'PRO-les-baux': {
  intro: [
    'Les Baux-de-Provence sits on a limestone outcrop in the Alpilles with a ruined fortress covering seven hectares at the top, and the lords of Baux who held it from the eleventh century claimed descent from the Magi and put a star of Bethlehem on their arms.',
    'They were troublesome enough that Richelieu had the castle demolished in 1632 and billed the inhabitants for the work. What is left is a large open site with siege engines reconstructed to working scale, a chapel, quarry caves and a four-hundred-metre drop on three sides.',
    'The mineral bauxite was identified here in 1821 and named after the village. The quarries it came out of now hold the Carrières des Lumières, where images are projected onto the rock walls of a chamber the size of a cathedral, which is the most effective thing of its kind anywhere.'
  ],
  see: [
    { n: 'Les Carrières des Lumières',
      d: 'Projections on the walls of an enormous quarry chamber, with a new programme each year, and genuinely overwhelming.' },
    { n: 'The château',
      d: 'Seven hectares of ruined fortress on the outcrop, with working siege engines and a sheer drop on three sides.' },
    { n: 'The village',
      d: 'One street of stone houses below the castle, entirely given over to shops, and busy to the point of impassable.' },
    { n: 'The Val d’Enfer',
      d: 'The quarried valley below, which Dante is said to have taken for his Inferno, with the Carrières in it.' },
    { n: 'The olive oil',
      d: 'The Vallée des Baux appellation, with mills around the village open for tasting.' },
    { n: 'The Alpilles',
      d: 'Limestone ridges with walking and cycling, and Saint-Rémy twenty minutes away.' }
  ],
  when: 'April to June and September to October. Early or late in the day; the village is overwhelmed by eleven.',
  stay: 'Half a day with the Carrières.',
  move: 'By car from Saint-Rémy or Arles, twenty minutes. Buses in season.',
  eat: 'The village restaurants are priced for the traffic. Maussane or Saint-Rémy instead.'
},

'PRO-mont-ventoux': {
  intro: [
    'Mont Ventoux is one thousand nine hundred and ten metres, stands alone with no neighbouring peak, and its summit is a bare dome of white limestone scree that looks like snow from a distance and gives the mountain its lunar reputation. The name means windy, and gusts of over three hundred kilometres an hour have been recorded.',
    'It is the hardest climb in the Tour de France that is not in the Alps or Pyrenees: twenty-one kilometres from Bédoin at an average of seven and a half per cent, with the last six above the tree line fully exposed. Tom Simpson died a kilometre and a half from the summit in 1967, and there is a memorial there covered in cyclists’ offerings.',
    'Petrarch wrote an account of climbing it in 1336 that is sometimes called the first piece of modern writing about landscape, whether or not he actually made the ascent. The mountain is a UNESCO biosphere reserve with an unusual flora, since its altitude range puts Mediterranean and alpine species on one slope.'
  ],
  see: [
    { n: 'The summit',
      d: 'One thousand nine hundred and ten metres of bare white scree with an observatory tower, and a view to the Alps.' },
    { n: 'The Bédoin climb',
      d: 'Twenty-one kilometres at seven and a half per cent, the Tour’s classic ascent, with the last six exposed.' },
    { n: 'The Simpson memorial',
      d: 'A kilometre and a half below the top, where he died in 1967, covered in bidons and caps left by cyclists.' },
    { n: 'The three roads',
      d: 'From Bédoin, Malaucène and Sault, of which Sault is the easiest and Bédoin the hardest.' },
    { n: 'The flora',
      d: 'Mediterranean to alpine on one slope, including a Greenland poppy found nowhere else in France.' },
    { n: 'The wind',
      d: 'Gusts over three hundred kilometres an hour recorded, and the summit road closes for it regularly.' }
  ],
  when: 'June to October. The summit road is closed by snow from roughly November to April.',
  stay: 'A day.',
  move: 'By car or bicycle from Bédoin, Malaucène or Sault. There is no public transport to the top.',
  eat: 'Bédoin and Malaucène at the bottom. Nothing reliable at the summit.'
},

'PRO-saint-remy': {
  intro: [
    'Saint-Rémy-de-Provence is a plane-shaded town at the foot of the Alpilles with a boulevard round the old centre and a Wednesday market that is among the best in Provence, and it has two things immediately outside it that are worth more than the town itself.',
    'The first is Glanum, a Greek and then Roman town excavated from 1921, with a forum, baths, houses and two monuments that were never buried: the Mausoleum of the Julii and a triumphal arch, standing beside the road and known as Les Antiques since the Middle Ages.',
    'The second is the monastery of Saint-Paul-de-Mausole, where Van Gogh admitted himself voluntarily in May 1889 after the Arles breakdown and stayed for a year, painting around a hundred and fifty canvases including the Irises, the Olive Trees and the Starry Night. His room is reconstructed and the cloister is intact.'
  ],
  see: [
    { n: 'Saint-Paul-de-Mausole',
      d: 'The asylum where Van Gogh spent a year from 1889, with his room reconstructed and the Romanesque cloister.' },
    { n: 'Glanum',
      d: 'A Greek and Roman town with a forum, baths and houses, excavated below the Alpilles.' },
    { n: 'Les Antiques',
      d: 'A mausoleum and a triumphal arch that were never buried, standing beside the road to Glanum.' },
    { n: 'The Wednesday market',
      d: 'Through the whole old town, among the best in Provence for produce, olive oil and fabric.' },
    { n: 'The Van Gogh trail',
      d: 'Reproductions at the painting sites between the town and the monastery, including the olive groves and the quarry.' },
    { n: 'The Alpilles walks',
      d: 'From the edge of town into limestone ridges and olive groves, with Les Baux reachable on foot.' }
  ],
  when: 'April to June and September to October. Wednesday for the market.',
  stay: 'Two nights.',
  move: 'By car from Avignon, half an hour. Buses from Avignon and Arles.',
  eat: 'Olive oil from the Vallée des Baux, Alpilles lamb, and the restaurants round the boulevard.'
},

'PRO-cassis': {
  intro: [
    'Cassis is a fishing port of coloured houses round a harbour under Cap Canaille, which at four hundred metres is the highest sea cliff in France, and it is the eastern gateway to the Calanques national park. Three of the calanques are walkable from the town.',
    'It also has its own wine appellation, which is one of the oldest in France, classified in 1936, and is mostly white from Marsanne and Clairette grown on terraces behind the town. Around a dozen domaines sell at the door and the wine does not travel much further than Marseille.',
    'The town is very busy in summer and parking is close to impossible, which is why most visitors arrive by train from Marseille and walk the three kilometres down from the station or take the bus. From the port, boats run to the calanques and the walking paths start at the Presqu’île.'
  ],
  see: [
    { n: 'Calanque d’En-Vau',
      d: 'Ninety minutes on foot from the Presqu’île, narrow and steep-sided with a beach at the head.' },
    { n: 'Calanque de Port-Miou and Port-Pin',
      d: 'Closer and easier, with Port-Pin the best swim for the walk involved.' },
    { n: 'Cap Canaille',
      d: 'Four hundred metres, with the Route des Crêtes along the top towards La Ciotat.' },
    { n: 'The harbour',
      d: 'Coloured houses, fishing boats and the restaurant row, which is the postcard and is priced accordingly.' },
    { n: 'The Cassis wine',
      d: 'A dozen domaines on the terraces behind, mostly white, with tasting at the door.' },
    { n: 'The boat trips',
      d: 'From the port, covering three, five, eight or nine calanques depending on how long you have.' }
  ],
  when: 'April to June and September to October. Check the Calanques fire-closure map in summer.',
  stay: 'Two nights.',
  move: 'Half an hour by train from Marseille, then a bus or a three-kilometre walk down to the port.',
  eat: 'Sea urchins in winter, fish on the port, and the Cassis white with them.'
},

'PRO-roussillon-ochre': {
  intro: [
    'Roussillon sits on the largest ochre deposit in Europe, and the village is built from it: the houses are rendered in seventeen shades from pale yellow through orange to deep red, all of it from the ground immediately underneath.',
    'The ochre was quarried industrially from the eighteenth century until 1930, when synthetic pigments took the market, and what is left is a landscape of cliffs, pinnacles and gullies in violent colour. The Sentier des Ocres is a marked trail of thirty or fifty minutes through the old workings, and the sand stains shoes permanently.',
    'At Rustrel, twenty minutes away, the Colorado Provençal is a larger and wilder set of workings with longer walks and fewer people. The Conservatoire des Ocres at Roussillon, in a former processing works, explains how the pigment was washed, settled, dried and milled.'
  ],
  see: [
    { n: 'Le Sentier des Ocres',
      d: 'A marked trail of thirty or fifty minutes through cliffs and pinnacles of ochre, in seventeen shades.' },
    { n: 'The village',
      d: 'Rendered in the local pigment, from pale yellow to deep red, with a viewpoint over the Luberon.' },
    { n: 'Le Conservatoire des Ocres',
      d: 'In the old works, explaining the washing, settling and milling, with workshops in pigment.' },
    { n: 'Colorado Provençal',
      d: 'At Rustrel: larger workings with longer trails, including the Cheminées de Fées, and far fewer visitors.' },
    { n: 'The light',
      d: 'Late afternoon, when the ochre goes from orange to red, which is the only time to photograph it.' },
    { n: 'The footwear warning',
      d: 'The sand stains permanently. Do not wear anything you mind about on the trail.' }
  ],
  when: 'April to October. Late afternoon for the colour. The trail closes in heavy rain.',
  stay: 'Three hours.',
  move: 'By car from Apt, fifteen minutes.',
  eat: 'Roussillon has restaurants with Luberon views. Apt market on Saturday for everything else.'
},

'PRO-camargue-saintes': {
  intro: [
    'Saintes-Maries-de-la-Mer is a white town on the Camargue coast built round a fortified Romanesque church with a crenellated roof and a well inside it, built that way because this was an exposed shore raided from the sea for centuries.',
    'The legend is that Mary Magdalene, Mary Salome, Mary Jacobe and their servant Sara landed here after the crucifixion. The two Marys are venerated in a reliquary lowered from the upper chapel during the May festival, and Sara, in the crypt, is the patron of the Roma.',
    'The pilgrimage on 24 and 25 May brings Roma from across Europe, and Sara’s statue is carried into the sea escorted by gardians on horseback. It is one of the few genuinely unmanaged large religious festivals left in western Europe and is extraordinary to be present at.'
  ],
  see: [
    { n: 'The fortified church',
      d: 'Romanesque with a crenellated roof and an internal well, with a roof terrace over the town and the Camargue.' },
    { n: 'Sara in the crypt',
      d: 'Patron of the Roma, her statue dressed in layers of cloaks left by pilgrims.' },
    { n: 'The May pilgrimage',
      d: 'On 24 and 25 May, with Sara carried into the sea escorted by gardians on horseback.' },
    { n: 'The beaches',
      d: 'Long, flat and windy, running east towards the Petit Rhône, which makes this a kitesurfing coast.' },
    { n: 'The Parc Ornithologique',
      d: 'Four kilometres north at Pont de Gau, with flamingos at close range on marked paths.' },
    { n: 'The horses',
      d: 'Ride-out from the manades around the town, which is the proper way to cross the marsh.' }
  ],
  when: 'April to June and September. 24 and 25 May for the pilgrimage, which requires booking far ahead.',
  stay: 'Two nights.',
  move: 'An hour by bus or car from Arles.',
  eat: 'Gardiane de taureau, Camargue rice and telline clams.'
},

'PRO-sault-lavender': {
  intro: [
    'Sault sits at seven hundred and sixty-five metres on a ridge above a basin on the eastern side of Mont Ventoux, and it grows true fine lavender, Lavandula angustifolia, rather than the lavandin hybrid of the lower plateaux. The altitude is the reason: fine lavender needs height and does not do well below six hundred metres.',
    'Fine lavender is what perfume uses, it yields far less oil per hectare, and it looks different in the field: paler, looser, less uniform than the dark regimented rows of lavandin. It also flowers later, from the start of July into the middle of August, which makes Sault the place to go when Valensole has already been cut.',
    'The village has a Wednesday market that has run since 1515, a lavender festival on 15 August with a cutting competition, and nougat made with the local honey and almonds. The basin below it, with Ventoux behind, is one of the best lavender landscapes in Provence and has a fraction of the traffic.'
  ],
  see: [
    { n: 'The fine lavender fields',
      d: 'True Lavandula angustifolia in the basin below the village, flowering from early July into mid-August.' },
    { n: 'The 15 August festival',
      d: 'With a hand-cutting competition using the traditional sickle, which is the village’s own event.' },
    { n: 'The Wednesday market',
      d: 'Running since 1515, with honey, nougat, lavender and the Ventoux produce.' },
    { n: 'The Sault distilleries',
      d: 'Smaller than those on Valensole, distilling fine lavender, with visits in the season.' },
    { n: 'Mont Ventoux',
      d: 'The Sault road is the easiest of the three ascents, twenty-six kilometres at a gentler gradient.' },
    { n: 'The Gorges de la Nesque',
      d: 'West of the village, a limestone canyon with a road along the rim and the Rocher du Cire viewpoint.' }
  ],
  when: 'Early July to mid-August for the lavender, which is later than Valensole. 15 August for the festival.',
  stay: 'A night.',
  move: 'By car from Carpentras, an hour.',
  eat: 'Sault nougat, Ventoux lamb, spelt from the Sault basin, and the Ventoux wines.'
},

'COT-nice': {
  intro: [
    'Nice belonged to the House of Savoy until 1860, when a plebiscite transferred it to France, which is why the old town looks Italian: ochre and red façades, shuttered windows, narrow lanes and a baroque cathedral, with a dialect and a food tradition that are Ligurian rather than Provençal.',
    'The Promenade des Anglais is named for the British who wintered here from the 1820s and paid for its construction, and the seven-kilometre Baie des Anges behind it is pebbles rather than sand, which surprises people. The blue chairs along it are a municipal fixture and are free.',
    'The city has two exceptional small museums, the Matisse and the Chagall, both in Cimiez on the hill where the Romans built their town. Matisse lived in Nice from 1917 until his death in 1954 and the collection covers the whole span, including the Vence chapel studies.'
  ],
  see: [
    { n: 'Vieux Nice',
      d: 'Italian in plan and in colour, with the Cours Saleya flower and produce market every morning but Monday.' },
    { n: 'Musée Matisse',
      d: 'In a Genoese villa in Cimiez, covering his whole career, with the Vence chapel studies.' },
    { n: 'Musée Chagall',
      d: 'Purpose-built for the Biblical Message cycle, seventeen large canvases, which is among the best museum rooms in France.' },
    { n: 'Colline du Château',
      d: 'Ninety-two metres above the old town with a waterfall and the whole bay, reached by lift or steps.' },
    { n: 'The Promenade des Anglais',
      d: 'Seven kilometres along a pebble bay, with the blue chairs, which are free.' },
    { n: 'The Nice carnival',
      d: 'Two weeks in February, among the largest in Europe, with the flower battles on the promenade.' }
  ],
  when: 'April to June and September to October. February for the carnival. July and August are very full.',
  stay: 'Three nights.',
  move: 'Five and a half hours by TGV from Paris, or fly to Nice. Trams and a good train line along the coast.',
  eat: 'Socca, pissaladière, pan bagnat, daube and the Niçoise salad done properly, which has no potato in it.'
},

'COT-antibes': {
  intro: [
    'Antibes has the largest marina on the Mediterranean, Port Vauban, where the superyachts moor on the Quai des Milliardaires, and behind it a walled old town inside Vauban’s ramparts with a covered market that is the best on this coast.',
    'The Château Grimaldi on the sea wall was where Picasso worked for six months in 1946, and he left the output to the town: twenty-three paintings and forty-four drawings, which became the first Picasso museum anywhere. The rooms look straight out at the water he was painting.',
    'Juan-les-Pins, on the other side of the Cap d’Antibes, is the 1920s half: Scott and Zelda Fitzgerald, Cole Porter and the invention of the summer Riviera season, which until then did not exist because everyone came in winter. It now has the jazz festival in July and a sand beach, which Antibes largely lacks.'
  ],
  see: [
    { n: 'Musée Picasso',
      d: 'In the Château Grimaldi where he worked in 1946, with the work he left to the town, facing the sea.' },
    { n: 'Le Marché Provençal',
      d: 'Covered, every morning in season, and the best produce market on the Côte d’Azur.' },
    { n: 'The ramparts',
      d: 'Vauban’s sea wall round the old town, walkable, with Fort Carré on the headland beyond.' },
    { n: 'Cap d’Antibes',
      d: 'The Sentier de Tirepoil round the headland, with villas behind walls and the sea below.' },
    { n: 'Juan-les-Pins',
      d: 'The 1920s resort where the Riviera summer season was invented, with the July jazz festival.' },
    { n: 'Quai des Milliardaires',
      d: 'Where the largest private yachts in the world moor, visible from the ramparts above.' }
  ],
  when: 'May to June and September. July for the jazz festival.',
  stay: 'Two nights.',
  move: 'Twenty minutes by train from Nice, which runs along the coast.',
  eat: 'The market in the morning and the old town restaurants. Socca and the Provençal fish.'
},

'COT-eze': {
  intro: [
    'Èze is a village on a rock four hundred and twenty-seven metres directly above the sea, with a single gate, no cars inside and a drop on three sides. It is the most vertical of the Riviera villages and one of the most visited places in France per square metre.',
    'At the top the Jardin Exotique is planted in the ruins of the twelfth-century castle with cacti and succulents, and from the terrace the view runs along the coast to Saint-Tropez on a clear day. The village below is medieval in plan and almost entirely galleries, perfumeries and restaurants.',
    'The Sentier Nietzsche climbs the cliff from Èze-sur-Mer in about an hour and a quarter of steep zigzags, which is how Nietzsche walked it while composing part of Thus Spoke Zarathustra. It is the right way to arrive and the wrong way to leave, since the descent is harder on the knees.'
  ],
  see: [
    { n: 'Le Jardin Exotique',
      d: 'Cacti and succulents in the ruined castle at four hundred and twenty-nine metres, with the coast from the terrace.' },
    { n: 'The village',
      d: 'Medieval in plan, car-free, one gate, with a drop on three sides and no level ground anywhere.' },
    { n: 'Le Sentier Nietzsche',
      d: 'An hour and a quarter of steep zigzags up from Èze-sur-Mer, which is how the philosopher came.' },
    { n: 'The Fragonard and Galimard works',
      d: 'Perfume factories below the village with free tours and explanation of the process.' },
    { n: 'Chapelle de la Sainte-Croix',
      d: 'The oldest building in the village, from 1306, small and plain among all the galleries.' },
    { n: 'The timing',
      d: 'Before ten or after six. Between those hours the village is a single-file queue through its one street.' }
  ],
  when: 'April to June and September to October. Early or late in the day in any month.',
  stay: 'Three hours.',
  move: 'Bus 82 or 112 from Nice, or train to Èze-sur-Mer and the Nietzsche path up.',
  eat: 'The village restaurants are expensive. Eat at Èze-sur-Mer or in Nice instead.'
},

'COT-monaco': {
  intro: [
    'Monaco is two point one square kilometres, which makes it the second smallest country in the world, with around thirty-eight thousand residents of whom fewer than a quarter are Monégasque citizens. The Grimaldis have held it since 1297, when François Grimaldi took the fortress disguised as a monk.',
    'The business model is residence: no income tax for residents, which is why the population density is the highest of any country and why the building has gone upwards and, on reclaimed land, outwards into the sea. Around a sixth of the territory is land that was not there in 1950.',
    'There are three things a visitor does. The Rocher, the old town on the headland, with the palace, the cathedral where Grace Kelly is buried and the Oceanographic Museum built into the cliff; the Casino de Monte-Carlo, which Monégasque citizens are forbidden to enter; and the Grand Prix circuit, which is public road for the other fifty-one weeks.'
  ],
  see: [
    { n: 'Musée Océanographique',
      d: 'Built into the cliff by Albert I in 1910, with a shark lagoon and a serious scientific collection.' },
    { n: 'Le Rocher',
      d: 'The old town on the headland, with the palace, the changing of the guard at eleven fifty-five, and the cathedral.' },
    { n: 'Casino de Monte-Carlo',
      d: 'Garnier’s 1878 building, which Monégasque citizens are legally barred from entering.' },
    { n: 'The Grand Prix circuit',
      d: 'Public road for most of the year, walkable: the tunnel, the harbour chicane and the Fairmont hairpin.' },
    { n: 'Le Jardin Exotique',
      d: 'Succulents on a cliff with a view over the whole principality, plus a cave below it.' },
    { n: 'The Grace Kelly tomb',
      d: 'In the cathedral, alongside the Grimaldi princes, and almost always covered in flowers.' }
  ],
  when: 'April to June and September to October. The Grand Prix is in late May and the principality is shut to normal use.',
  stay: 'A day.',
  move: 'Twenty-five minutes by train from Nice. The public lifts between levels save a great deal of climbing.',
  eat: 'Barbagiuan, which is the national dish, and the Condamine market, which is far cheaper than anywhere else here.'
},

'COT-mercantour': {
  intro: [
    'The Mercantour national park covers sixty-eight thousand hectares in the Alpes-Maritimes and Alpes-de-Haute-Provence, running from around five hundred metres to three thousand one hundred and forty-three at the Cime du Gélas, and it is where the Alps meet the Mediterranean, which gives it an unusual flora.',
    'The Vallée des Merveilles holds around forty thousand Bronze Age rock engravings on glacially polished rock around Mont Bégo at between two thousand and two thousand seven hundred metres: horned figures, daggers, ploughs and the so-called sorcerer. Access is regulated and a guide is required for the main sectors.',
    'The park has the first wolves to return to France naturally, which crossed from Italy in 1992 and have been contentious with graziers ever since, plus ibex, chamois, marmots and bearded vultures. The villages, Saint-Martin-Vésubie, Saint-Dalmas and Tende, are an hour and a half from Nice.'
  ],
  see: [
    { n: 'La Vallée des Merveilles',
      d: 'Around forty thousand Bronze Age engravings at two thousand metres, with a guide required for the main sectors.' },
    { n: 'Le Musée des Merveilles',
      d: 'At Tende, which explains the engravings and is the right preparation for going up.' },
    { n: 'Alpha, le parc des loups',
      d: 'At Saint-Martin-Vésubie, with wolf packs in large enclosures and the story of the natural return in 1992.' },
    { n: 'The Vallée de la Gordolasque',
      d: 'A road head at one thousand seven hundred metres with walks to lakes and the Merveilles from the west.' },
    { n: 'The Train des Merveilles',
      d: 'The Nice to Tende line, which climbs through tunnels and viaducts and is one of the great rail journeys in France.' },
    { n: 'The flora',
      d: 'Two thousand species, with around forty endemic to the massif, because Alpine and Mediterranean ranges overlap here.' }
  ],
  when: 'June to September for the high valleys. Snow covers the engravings outside that.',
  stay: 'Two or three nights.',
  move: 'By car or the Tende railway from Nice, an hour and a half to two hours.',
  eat: 'Village restaurants in Saint-Martin and Tende. Mountain cheese, lamb and the Sospel olive oil.'
},

'COT-saint-paul-de-vence': {
  intro: [
    'Saint-Paul-de-Vence is a walled hill village with sixteenth-century ramparts, and in the 1920s the proprietor of the Colombe d’Or inn began accepting paintings in lieu of payment from artists who could not settle their bills. The result is a private collection of Picasso, Matisse, Braque, Chagall, Léger and Miró hanging in a working restaurant.',
    'Chagall lived in the village from 1966 until his death in 1985 and is buried in the cemetery at the far end. Signac, Modigliani, Soutine and later Yves Montand and Simone Signoret, who married at the Colombe, made it the most artistically dense square kilometre on the Riviera.',
    'The Fondation Maeght, ten minutes’ walk outside the walls, is the reason to come. Opened in 1964 and designed by Josep Lluís Sert with Miró, Chagall, Giacometti and Braque contributing to the building itself, it is among the best modern art spaces in Europe and is in a pine wood.'
  ],
  see: [
    { n: 'La Fondation Maeght',
      d: 'Purpose-built in 1964 with Miró, Giacometti and Braque contributing to the architecture, in a pine wood.' },
    { n: 'La Colombe d’Or',
      d: 'The inn with Picasso, Matisse and Léger on the walls, taken in payment, still a working restaurant.' },
    { n: 'The ramparts',
      d: 'Sixteenth century, complete, with a circuit and views over the hills to the sea.' },
    { n: 'Chagall’s grave',
      d: 'In the cemetery at the southern end of the village, simple, usually with stones left on it.' },
    { n: 'The village street',
      d: 'One lane end to end, entirely galleries now, which is busy from mid-morning onwards.' },
    { n: 'The pétanque',
      d: 'On the square by the gate, which is where Montand played and where the locals still do.' }
  ],
  when: 'April to June and September to October. Early or late in the day.',
  stay: 'Half a day with the Fondation.',
  move: 'Bus 400 from Nice, an hour, or by car with parking outside the walls.',
  eat: 'The Colombe d’Or for the setting and the collection, booked ahead. Vence nearby for better value.'
},

'COT-cannes': {
  intro: [
    'Cannes was a fishing village until 1834, when Lord Brougham was turned back from Nice by a cholera quarantine, stopped here instead, liked it, built a villa and told everyone. Within twenty years the British had built a resort, and the Croisette was laid out along the bay.',
    'The film festival began in 1946 as a deliberate alternative to the Venice festival, which had been compromised under Mussolini, and is now the most important in the world. For eleven days in May the town is closed to anyone without a badge and the Palais des Festivals steps are the most photographed staircase on earth.',
    'Outside the festival it is a resort of sand beaches, mostly private and charged for, a covered market in the Forville, and the Suquet, the old quarter on the hill with a Romanesque church and a view over the roofs. The Îles de Lérins, fifteen minutes offshore, are the best thing here.'
  ],
  see: [
    { n: 'Île Sainte-Marguerite',
      d: 'Fifteen minutes offshore, with the fort where the Man in the Iron Mask was held, pine woods and clear water.' },
    { n: 'Île Saint-Honorat',
      d: 'The second island, a working Cistercian monastery since the fifth century, with vineyards and no cars.' },
    { n: 'Le Suquet',
      d: 'The old quarter up the hill, with a twelfth-century tower and the best view over the bay.' },
    { n: 'Marché Forville',
      d: 'Covered, every morning but Monday, which is where the restaurants buy.' },
    { n: 'La Croisette',
      d: 'Two kilometres of promenade with the grand hotels and the private beaches along it.' },
    { n: 'The festival',
      d: 'Eleven days in May, closed to the public, with the town effectively unusable for anything else.' }
  ],
  when: 'April to June and September to October. Avoid the festival fortnight in May unless you have a badge.',
  stay: 'Two nights.',
  move: 'Half an hour by train from Nice. Boats to the islands from the Vieux Port.',
  eat: 'The Forville market, the Suquet restaurants, and the Saint-Honorat wine made by the monks.'
},

'COT-menton': {
  intro: [
    'Menton is the last town before Italy and the warmest place in France, with a microclimate protected by mountains on three sides that allows citrus to fruit outdoors through the winter. The gardens here grow things that will not survive anywhere else in the country.',
    'The lemon is the town’s emblem and the Fête du Citron each February builds enormous figures out of citrus fruit in the Jardins Biovès, using around a hundred and forty tonnes of lemons and oranges wired to frames. It has run since 1934 and is a genuinely strange spectacle.',
    'The old town rises in tiers of ochre to a baroque church and a cemetery on the site of the castle, from which there is the whole coast. Jean Cocteau decorated the wedding hall of the town hall in 1957 and the Bastion museum holds his work; the gardens, of which there are around a dozen, are the other reason to come.'
  ],
  see: [
    { n: 'La Fête du Citron',
      d: 'February, with figures built from a hundred and forty tonnes of citrus in the Jardins Biovès, since 1934.' },
    { n: 'Le Vieux Menton',
      d: 'Tiers of ochre up to the baroque Saint-Michel and the cemetery, which has the best view on this coast.' },
    { n: 'La Salle des Mariages',
      d: 'Decorated by Cocteau in 1957 in the town hall, which is open to visitors between weddings.' },
    { n: 'Le Jardin Serre de la Madone',
      d: 'Lawrence Johnston’s terraced garden, which is the finest of the dozen here.' },
    { n: 'Le Jardin du Val Rahmeh',
      d: 'A botanical garden with subtropical species that fruit nowhere else in France.' },
    { n: 'Les Jardins Hanbury',
      d: 'Over the Italian border at Ventimiglia, a nineteenth-century acclimatisation garden, and worth the trip.' }
  ],
  when: 'February for the lemon festival. The gardens are best from March to June.',
  stay: 'Two nights.',
  move: 'Forty minutes by train from Nice, with Italy one stop further.',
  eat: 'The barbajuan, pichade, and the Menton lemon in everything. The covered market on the seafront.'
},

'COT-porquerolles': {
  intro: [
    'Porquerolles is the largest of the three Îles d’Hyères, seven kilometres by three, with around three hundred permanent residents and no private cars. It was bought in 1912 by a Belgian engineer, François Joseph Fournier, as a wedding present for his wife, and his family sold most of it to the French state in 1971.',
    'It is now almost entirely national park, with north-facing sand beaches of white quartz and clear water and a south coast of cliffs and coves. Bicycles are the only practical transport and can be hired at the port; the island is small enough to cover in a day and much better over two.',
    'The Fondation Carmignac opened in 2018 in a converted farmhouse, with a contemporary collection shown in rooms partly below ground and a sculpture garden, and visitors go round barefoot. The Conservatoire Botanique maintains collections of old Mediterranean fruit varieties on the island.'
  ],
  see: [
    { n: 'Plage Notre-Dame',
      d: 'White quartz sand and clear water on the north coast, reached by bicycle in twenty minutes, and often rated the best in Europe.' },
    { n: 'La Fondation Carmignac',
      d: 'Contemporary art in a converted farm, partly underground, which visitors tour barefoot.' },
    { n: 'Cycling the island',
      d: 'The only way around, with no cars, on tracks through pine and vineyard.' },
    { n: 'The south coast',
      d: 'Cliffs and small coves, with the Calanque de l’Oustaou de Diou, which has no sand and no crowd.' },
    { n: 'Le Phare',
      d: 'The lighthouse on the southern cliffs, with the whole island and the mainland from it.' },
    { n: 'The forts',
      d: 'Fort Sainte-Agathe above the port and several others, built from the sixteenth century against Barbary raids.' }
  ],
  when: 'May to June and September. July and August the ferries and beaches are full.',
  stay: 'Two nights, which is what separates this from a crowded day trip.',
  move: 'Fifteen minutes by ferry from La Tour Fondue on the Giens peninsula. Hire a bicycle at the port.',
  eat: 'The village square restaurants, and the island’s own wine from three domaines.'
},

'COT-saint-tropez': {
  intro: [
    'Saint-Tropez was a fishing village and a naval port, and it was painters who found it first: Signac arrived by boat in 1892 and stayed, and Matisse, Bonnard, Derain and Dufy followed. The Musée de l’Annonciade in a deconsecrated chapel holds the result and is one of the best small collections in France.',
    'What made it famous was Brigitte Bardot and And God Created Woman in 1956, after which the village became the summer destination of European celebrity, and it has been dealing with the consequences since. In August the population goes from four thousand to around a hundred thousand.',
    'The old port with its coloured houses and the Place des Lices with its Tuesday and Saturday market are still genuinely attractive, and the Pampelonne beach five kilometres south, where the beach clubs are, is a separate phenomenon. Out of season the village empties and is a different place entirely.'
  ],
  see: [
    { n: 'Musée de l’Annonciade',
      d: 'Signac, Matisse, Bonnard and Derain in a deconsecrated chapel, and one of the best small museums in France.' },
    { n: 'The Vieux Port',
      d: 'Coloured houses, fishing boats and the largest yachts, with the painters’ view from the quay.' },
    { n: 'Place des Lices',
      d: 'Plane trees, pétanque and a market on Tuesdays and Saturdays that is still a real one.' },
    { n: 'The Citadelle',
      d: 'Above the village, with a maritime history museum and the only wide view over the gulf.' },
    { n: 'Plage de Pampelonne',
      d: 'Five kilometres of sand with the beach clubs, where a sunbed costs what a hotel room does elsewhere.' },
    { n: 'The coast path',
      d: 'The Sentier du Littoral round the peninsula to Pampelonne, twelve kilometres, which is the best thing to do here.' }
  ],
  when: 'May, June, September and October. August is close to unusable and the road in queues for hours.',
  stay: 'Two nights.',
  move: 'By car, or boat from Sainte-Maxime, which avoids the road entirely. The nearest station is Saint-Raphaël.',
  eat: 'The tarte tropézienne, which was invented here, and the market on the Place des Lices.'
},

'COT-gorges-du-loup': {
  intro: [
    'The Gorges du Loup cut north from the coastal hills behind Grasse, narrow and deep, with a road along each side and a sequence of waterfalls, potholes and a village, Gourdon, on a cliff seven hundred and sixty metres directly above the river.',
    'The east side road passes the Cascade de Courmes, which drops around forty metres beside the road, and the Saut du Loup, a pothole where the river has cut a bowl into the rock. The road is narrow, cut into the rock face in places, with tunnels and no barriers, which makes the drive part of the attraction.',
    'Gourdon at the top is a small village of stone houses with a castle and a terrace that on a clear day takes in eighty kilometres of coast. Tourrettes-sur-Loup opposite is a violet-growing village with a March festival, and Le Bar-sur-Loup has a fifteenth-century danse macabre painting in its church.'
  ],
  see: [
    { n: 'Gourdon',
      d: 'On a cliff seven hundred and sixty metres above the gorge, with a terrace taking in eighty kilometres of coast.' },
    { n: 'Le Saut du Loup',
      d: 'A pothole where the river has cut a bowl in the rock, with a waterfall above it, on the paying side path.' },
    { n: 'Cascade de Courmes',
      d: 'Around forty metres straight down beside the east-side road, which can be walked behind.' },
    { n: 'The gorge road',
      d: 'Narrow, cut into the rock, with tunnels and no barriers, and part of the point of coming.' },
    { n: 'Tourrettes-sur-Loup',
      d: 'A violet-growing village on a spur, with a March festival and craft workshops in the lanes.' },
    { n: 'Le Bar-sur-Loup',
      d: 'With a fifteenth-century danse macabre painted on a panel in the church, which is grim and remarkable.' }
  ],
  when: 'April to October. The waterfalls are strongest in spring.',
  stay: 'Half a day.',
  move: 'By car from Grasse or Vence. The loop up one side and down the other takes about two hours with stops.',
  eat: 'Gourdon and Tourrettes have village restaurants with terraces over the gorge.'
},

'COT-grasse': {
  intro: [
    'Grasse has been the centre of the perfume industry since the sixteenth century, and it got there through leather. The town was a tanning centre, the smell was appalling, and a tanner named Galimard began scenting leather gloves for Catherine de Médicis, after which the perfume side outgrew the tanning entirely.',
    'Around half of French perfume production still comes from here, and three houses, Fragonard, Galimard and Molinard, run free factory tours with explanations of extraction: enfleurage, steam distillation and solvent extraction, and the work of the nose who composes the formula. Several offer workshops where visitors blend their own.',
    'The flowers are the local crop: May rose, jasmine, tuberose, orange blossom and violet, grown on terraces around the town. Chanel No. 5 uses Grasse jasmine and rose under a long-term agreement with the Mul family, whose fields can be seen on the Pégomas road.'
  ],
  see: [
    { n: 'The perfume houses',
      d: 'Fragonard, Galimard and Molinard, all with free tours explaining extraction and composition.' },
    { n: 'Musée International de la Parfumerie',
      d: 'On three thousand years of perfume, with a garden of the raw material plants below the town.' },
    { n: 'The blending workshops',
      d: 'Two hours composing your own formula with a perfumer, which the houses run and which is genuinely good.' },
    { n: 'The May rose',
      d: 'Harvested in the first half of May by hand, with the fields around Pégomas, which is the week to come.' },
    { n: 'The old town',
      d: 'Steep, dense, with ochre façades and a Romanesque cathedral holding three Rubens paintings.' },
    { n: 'Villa-Musée Fragonard',
      d: 'The painter was from Grasse, and his house holds work including the replicas of the Progress of Love panels.' }
  ],
  when: 'Year round. Early May for the rose harvest, August for jasmine, with the jasmine festival in early August.',
  stay: 'Half a day.',
  move: 'An hour and a quarter by train from Nice via Cannes.',
  eat: 'The old town restaurants, and the Provençal food of the hinterland rather than the coast.'
},

'COR-bonifacio': {
  intro: [
    'Bonifacio is built on a limestone promontory seventy metres above the sea at the southern tip of Corsica, with the old town on the cliff edge and the houses on the seaward side overhanging a face that the sea has undercut. Parts of it have fallen into the water and more will.',
    'The harbour is a fjord-like inlet a kilometre and a half long in the cliff, which is why the town is where it is, and the strait beyond it is twelve kilometres across to Sardinia. The Bouches de Bonifacio are among the most dangerous waters in the Mediterranean, with a current and a wind funnel between the two islands.',
    'The Escalier du Roi d’Aragon is a staircase of a hundred and eighty-seven steps cut down the cliff face to the water, traditionally said to have been dug in one night during the Aragonese siege of 1420, which it was not; it was a route to a freshwater well. It is extremely steep and worth doing.'
  ],
  see: [
    { n: 'L’Escalier du Roi d’Aragon',
      d: 'A hundred and eighty-seven steps cut down the cliff face to the sea, steep and spectacular.' },
    { n: 'The Haute Ville',
      d: 'The old town on the cliff with houses overhanging an undercut face, entered through a drawbridge gate.' },
    { n: 'The boat trip',
      d: 'Out of the inlet and along the cliffs to the sea caves and the Grain de Sable, which is the only way to see the town from below.' },
    { n: 'The Lavezzi islands',
      d: 'Granite islets in the strait, a nature reserve, with the clearest water in the Mediterranean and a cemetery of shipwreck dead.' },
    { n: 'The cliff walk',
      d: 'West along the top towards the Phare de Pertusato, with Sardinia across the strait.' },
    { n: 'The Bouches de Bonifacio',
      d: 'Twelve kilometres to Sardinia through a wind funnel, which makes this one of the hardest stretches of water in the Mediterranean.' }
  ],
  when: 'May to June and September to October. July and August are extremely busy and hot.',
  stay: 'Two nights.',
  move: 'By car from Ajaccio or Figari airport. Ferries to Sardinia from the port.',
  eat: 'Aubergines à la bonifacienne, the pain des morts, and Corsican charcuterie and brocciu cheese.'
},

'COR-calanques-piana': {
  intro: [
    'The Calanches de Piana are granite cliffs on the west coast of Corsica between Piana and Porto, weathered into pinnacles, arches and towers in red and orange granite that drop three hundred metres straight into the sea. They are a UNESCO site along with the Scandola reserve and the Gulf of Porto.',
    'The rock is taffoni, a granite that weathers into cavities and honeycombed shapes, and the formations have names: the dog’s head, the bishop, the heart. The D81 road runs through the middle of them for several kilometres on a ledge, which makes this one of the great coastal drives in Europe and a slow one, since it is single track in places.',
    'There are marked walks off the road, of which the Chemin des Muletiers and the Château Fort path are the best, and both take under an hour and a half return. The light matters enormously: the granite is at its most intense in the last hour before sunset.'
  ],
  see: [
    { n: 'The D81 drive',
      d: 'Several kilometres on a ledge through the formations, single track in places, and one of Europe’s great coast roads.' },
    { n: 'Le Château Fort',
      d: 'A granite platform above the sea reached in forty minutes from the road, with the best sunset view.' },
    { n: 'Le Chemin des Muletiers',
      d: 'An hour round from the Tête du Chien, the old mule track between Piana and Ota, through the pinnacles.' },
    { n: 'The sunset light',
      d: 'The last hour before sunset, when the granite goes from orange to deep red, which is the whole point.' },
    { n: 'Piana village',
      d: 'Above the calanches, white with a baroque church tower, and the base for the walks.' },
    { n: 'Plage d’Arone',
      d: 'Twelve kilometres beyond Piana on a winding road, a sand beach with very little development.' }
  ],
  when: 'May to June and September to October. Late afternoon for the colour. The road is slow in August.',
  stay: 'A day, with a night in Piana or Porto.',
  move: 'By car. Buses between Porto and Ajaccio pass through.',
  eat: 'Piana and Porto for Corsican food: wild boar, chestnut, brocciu and the island charcuterie.'
},

'COR-gr20': {
  intro: [
    'The GR20 runs one hundred and eighty kilometres along the spine of Corsica from Calenzana in the north-west to Conca in the south-east, with around ten thousand metres of ascent, and it is generally considered the hardest of the French long-distance paths.',
    'It is walked in fifteen or sixteen stages, usually north to south, which puts the hardest sections first. The northern half crosses granite at two thousand metres with scrambling, chains on the Cirque de la Solitude variant and exposure that catches out people who came for a walking holiday. The southern half is easier and more wooded.',
    'There are staffed refuges on every stage with bunks, a cooking area and basic provisions, which must be booked online and which fill months ahead for the summer. Camping is permitted only in the refuge enclosures. Water is not reliable on every section and several stages have no escape route once begun.'
  ],
  see: [
    { n: 'The northern stages',
      d: 'Granite at two thousand metres with scrambling and exposure, from Calenzana to Vizzavona, which is the hard half.' },
    { n: 'Lac de Nino',
      d: 'A lake at one thousand seven hundred and forty-three metres surrounded by pozzines, grassy peat hollows, with horses grazing.' },
    { n: 'Monte Cinto side trip',
      d: 'Corsica’s highest peak at two thousand seven hundred and six metres, a long day from the Haut Asco refuge.' },
    { n: 'The Aiguilles de Bavella',
      d: 'The granite needles on the southern half, which is the most photographed section of the route.' },
    { n: 'The refuges',
      d: 'Staffed, on every stage, with bunks and provisions, booked online months ahead.' },
    { n: 'The half options',
      d: 'North or south half separately, split at Vizzavona, which is how many people sensibly do it.' }
  ],
  when: 'June to September. Snow lingers on the northern stages into June and the refuges close in October.',
  stay: 'Fifteen or sixteen days for the full route, seven or eight for half.',
  move: 'Train or bus to Calenzana via Calvi, and out from Conca via Porto-Vecchio. The Vizzavona station splits the route.',
  eat: 'Refuge meals or carried food. The refuges sell basics but not enough to plan on.'
},

'COR-palombaggia': {
  intro: [
    'Palombaggia is a beach of about a kilometre and a half of white sand south of Porto-Vecchio, with red granite boulders at either end, umbrella pines along the back and water that shelves very gradually and is a pale turquoise. It is consistently named among the best beaches in Europe and is correspondingly full.',
    'The granite and the pines are what distinguish it from the generic Mediterranean beach. The boulders are taffoni, weathered into rounded shapes, and the pines come right down to the sand, which means shade, which almost no Corsican beach has.',
    'Santa Giulia next door is a shallow lagoon-like bay that is even calmer, and Rondinara between Porto-Vecchio and Bonifacio is a near-circular bay with a narrow mouth. All three are busy in August; in June or September they are close to what the photographs suggest.'
  ],
  see: [
    { n: 'The beach',
      d: 'A kilometre and a half of white sand with red granite at each end and umbrella pines for shade.' },
    { n: 'The shelving water',
      d: 'Very gradual and pale turquoise, which makes it unusually good for swimming and for children.' },
    { n: 'Santa Giulia',
      d: 'Next bay north, almost a lagoon, shallower and calmer still, with watersports.' },
    { n: 'Rondinara',
      d: 'A near-circular bay with a narrow mouth, halfway to Bonifacio, which is the quietest of the three.' },
    { n: 'The pines',
      d: 'Down to the sand at the back, which is the only natural shade on any Corsican beach of this size.' },
    { n: 'The timing',
      d: 'June or September. In August the parking fills by nine and the sand is wall to wall.' }
  ],
  when: 'June and September. May and October are quiet but the water is cool.',
  stay: 'A day, based at Porto-Vecchio.',
  move: 'Twenty minutes by car from Porto-Vecchio. Buses in season.',
  eat: 'Beach restaurants along the back, which are fine and expensive. Porto-Vecchio for better.'
},

'COR-scandola': {
  intro: [
    'The Réserve Naturelle de Scandola covers nineteen hundred hectares of land and a thousand of sea on the west coast of Corsica, and it was the first French reserve to protect both together, created in 1975. It is reachable only by boat; there is no road and landing is prohibited.',
    'The rock is volcanic porphyry, red and black, weathered into caves, arches and columns, and the cliffs drop to nine hundred metres below the surface, which is why the marine life is what it is: ospreys nesting on the cliffs, groupers, red coral, and one of the healthiest Posidonia seagrass meadows in the Mediterranean.',
    'Boats run from Porto, Calvi and Ajaccio, usually combined with the Calanches de Piana and a stop at Girolata, a hamlet of about twenty people with a Genoese tower, reachable only by boat or on a two-hour walk. That combination makes the best day out in Corsica.'
  ],
  see: [
    { n: 'The volcanic cliffs',
      d: 'Red and black porphyry weathered into caves, arches and columns, dropping hundreds of metres into the sea.' },
    { n: 'Girolata',
      d: 'A hamlet of about twenty people with a Genoese tower, no road access, reached by boat or a two-hour walk.' },
    { n: 'The ospreys',
      d: 'Nesting on the cliffs, which is one of the few remaining Mediterranean populations, pointed out by the boat crews.' },
    { n: 'The sea caves',
      d: 'Entered by the smaller boats when the sea allows, with the light coming up through the water.' },
    { n: 'The Posidonia meadows',
      d: 'Seagrass beds visible through the water, among the healthiest in the Mediterranean, and the reason for the protection.' },
    { n: 'The boat options',
      d: 'Small boats from Porto get into the caves; larger ones from Calvi and Ajaccio do not.' }
  ],
  when: 'May to October. The sea must be calm for the caves, so a morning departure is better.',
  stay: 'A half or full day.',
  move: 'Boats from Porto, which are closest, or Calvi and Ajaccio. There is no land access.',
  eat: 'Girolata has two or three restaurants, which the half-day trips stop at.'
},

'COR-bavella': {
  intro: [
    'The Aiguilles de Bavella are seven granite towers above the Col de Bavella at one thousand two hundred and eighteen metres, in the south of Corsica, and they are the most recognisable mountain silhouette on the island. The GR20 crosses the col, and a statue of the Virgin stands at the top of the pass.',
    'Around them is laricio pine forest, a Corsican endemic that grows to fifty metres and was used for Genoese ships’ masts, and the Trou de la Bombe, a natural hole eight metres across weathered through a rock wall, reached in an hour of walking from the col.',
    'The Alpine variant of the GR20 round the needles is a scrambling route with chains, which is serious and has killed people. The lower options, the Trou de la Bombe and the descent into the Purcaraccia canyon, are accessible to ordinary walkers, and Purcaraccia is one of the best canyoning descents in Europe.'
  ],
  see: [
    { n: 'The needles',
      d: 'Seven granite towers above the col, best in evening light from the pass or the Alpine variant path.' },
    { n: 'Le Trou de la Bombe',
      d: 'An eight-metre hole weathered through a rock wall, an hour’s walk from the col, and an easy objective.' },
    { n: 'Purcaraccia canyon',
      d: 'Natural slides and pools below the col, which is among the best canyoning in Europe, with guides from Zonza.' },
    { n: 'The laricio pines',
      d: 'A Corsican endemic growing to fifty metres, used for Genoese masts, in forest around the pass.' },
    { n: 'The Alpine variant',
      d: 'The GR20 scrambling route round the needles with chains, which is serious and should not be underestimated.' },
    { n: 'The col road',
      d: 'From Zonza or Solenzara, climbing through the pines, which is one of the best drives on the island.' }
  ],
  when: 'June to October. Snow on the col in winter and the canyoning needs summer water temperatures.',
  stay: 'A day, with a night at Zonza or Solenzara.',
  move: 'By car from Porto-Vecchio or Solenzara, an hour.',
  eat: 'The auberges at the col and in Zonza, doing wild boar, charcuterie and Corsican cheese.'
},

'COR-ajaccio': {
  intro: [
    'Ajaccio is the capital of Corsica and the birthplace of Napoleon Bonaparte, born there on 15 August 1769, fifteen months after Genoa sold the island to France, which is the only reason he was a French citizen at all.',
    'The Maison Bonaparte, the family house in the old town, is a museum covering four floors, and the city has a Napoleonic apparatus of statues, street names and a cathedral where he was baptised. The Palais Fesch holds the best collection of Italian painting in France outside the Louvre, assembled by his uncle Cardinal Fesch.',
    'The city itself is a working Mediterranean port with a citadel, a covered market, and the Îles Sanguinaires in the gulf, which are red granite islets that go the colour of blood at sunset. The Scandola reserve and the Calanches are reachable by boat from the harbour.'
  ],
  see: [
    { n: 'Palais Fesch',
      d: 'Botticelli, Titian, Veronese and more, the best Italian collection in France outside the Louvre.' },
    { n: 'Maison Bonaparte',
      d: 'The family house where he was born in 1769, over four floors, with the original furniture in part.' },
    { n: 'Les Îles Sanguinaires',
      d: 'Red granite islets at the mouth of the gulf, reached by boat, which go blood-coloured at sunset.' },
    { n: 'The covered market',
      d: 'On the Place César Campinchi every morning but Monday, with charcuterie, cheese and chestnut flour.' },
    { n: 'La Citadelle',
      d: 'Genoese, on the point by the harbour, partly military and partly open since 2022.' },
    { n: 'The boat trips',
      d: 'To Scandola and the Calanches de Piana, a full day, from the harbour.' }
  ],
  when: 'April to June and September to October. 15 August for the Napoleonic celebrations.',
  stay: 'Two nights.',
  move: 'Ferries from Marseille, Toulon and Nice, and flights from across France. The centre is walkable.',
  eat: 'Corsican charcuterie, brocciu, fiadone and the island wines. The market and the streets behind it.'
},

'COR-cap-corse': {
  intro: [
    'Cap Corse is the forty-kilometre peninsula pointing north from Bastia, with a spine of mountains down the middle reaching over a thousand metres and a road round the outside that is among the most alarming in France: narrow, cut into cliffs, with a long drop and no barrier for stretches.',
    'The east side is gentler, with vineyards at Patrimonio and the wine villages, and the west side is sheer, with Genoese towers on every headland. There are around thirty of those towers on the cap, built in the sixteenth century as a warning system against Barbary raids, and most can be walked to.',
    'At the top, the Sentier des Douaniers runs from Macinaggio to Barcaggio along the coast in about four hours through maquis and past the Tour de Santa Maria standing in the water. Nonza on the west coast has a black beach made of tailings from an asbestos mine that closed in 1965.'
  ],
  see: [
    { n: 'Le Sentier des Douaniers',
      d: 'Four hours from Macinaggio to Barcaggio along the northern coast, past towers and empty beaches.' },
    { n: 'Nonza',
      d: 'A village on a cliff with a black beach below it, the tailings of an asbestos mine closed in 1965.' },
    { n: 'The Genoese towers',
      d: 'Around thirty on the peninsula, built in the sixteenth century against Barbary raids, most walkable.' },
    { n: 'Patrimonio',
      d: 'The wine appellation on the eastern side, with growers open for tasting and a Niellucciu red worth the stop.' },
    { n: 'The west coast road',
      d: 'Cut into cliffs, narrow and exposed, which is the drive everyone remembers and some regret.' },
    { n: 'Erbalunga and Centuri',
      d: 'Two small harbours, the second a lobster port of coloured houses, both on the way round.' }
  ],
  when: 'May to October. The cap is windy in any season and the road is not for the nervous.',
  stay: 'Two nights.',
  move: 'By car from Bastia. The loop takes a full day with stops and should be driven clockwise for the easier side first.',
  eat: 'Lobster at Centuri, the Patrimonio wines, and Corsican charcuterie throughout.'
},

'COR-corte': {
  intro: [
    'Corte is in the middle of Corsica at around four hundred metres, with a citadel on a rock above the old town, and it was the capital of the independent Corsican republic between 1755 and 1769 under Pasquale Paoli, who founded a university here in 1765.',
    'That republic produced a constitution in 1755 that is sometimes claimed as the first in the modern sense, and which gave the vote to women, briefly. France ended it at the Battle of Ponte Novu in 1769. The university was closed and reopened only in 1981, and the town is now a student town again.',
    'It is the most Corsican of the island’s towns and the base for the Restonica and Tavignano gorges, which run west into the mountains from the edge of the old town. The Musée de la Corse in the citadel is the best museum on the island and covers the island’s own history rather than Napoleon’s.'
  ],
  see: [
    { n: 'Le Musée de la Corse',
      d: 'In the citadel, on Corsican society, pastoralism and history, which is the best museum on the island.' },
    { n: 'The citadel',
      d: 'On a rock above the town, with a nid d’aigle lookout at the top and a drop on three sides.' },
    { n: 'The old town',
      d: 'Steep granite lanes below the citadel, with the Place Gaffori and the bullet-marked Gaffori house.' },
    { n: 'The Gorges de la Restonica',
      d: 'West from the town into the mountains, with lakes at the head, which is the main excursion from here.' },
    { n: 'The Gorges du Tavignano',
      d: 'The other gorge, on foot only from the old town, which almost nobody walks.' },
    { n: 'The university',
      d: 'Founded by Paoli in 1765, closed in 1769, reopened in 1981, which is the town’s continuing story.' }
  ],
  when: 'May to October. Corte is cold in winter and much of the walking is snowbound.',
  stay: 'Two nights.',
  move: 'On the Bastia to Ajaccio railway, which is a slow and spectacular line.',
  eat: 'Mountain food: wild boar stew, charcuterie, brocciu and the Corte-style doughnuts.'
},

'COR-restonica': {
  intro: [
    'The Gorges de la Restonica run west from Corte for about fifteen kilometres into the Monte Rotondo massif, with a river of clear pools and granite slabs and laricio pine forest on both sides, and a road along it that ends at the Bergeries de Grotelle at one thousand three hundred and seventy metres.',
    'From the road head two glacial lakes are reached on foot: Lac de Melo in about an hour, with a short chained section on the last pitch, and Lac de Capitello another forty minutes above it at one thousand nine hundred and thirty metres, which is frozen for a good part of the year and is the more dramatic of the two.',
    'The road is narrow and the parking at the top is limited to a few hundred cars, so in July and August it is controlled and often closed by mid-morning, with a shuttle from Corte instead. The pools lower down the gorge are the other attraction and are extremely cold.'
  ],
  see: [
    { n: 'Lac de Capitello',
      d: 'At one thousand nine hundred and thirty metres, under a cliff, frozen much of the year, and the better of the two lakes.' },
    { n: 'Lac de Melo',
      d: 'An hour from the road head with a chained section at the end, which is the more popular objective.' },
    { n: 'The river pools',
      d: 'Granite basins along the gorge road, clear and extremely cold, which fill with swimmers in August.' },
    { n: 'The laricio pines',
      d: 'Corsican endemics on both sides of the gorge, some of them several hundred years old.' },
    { n: 'The Bergeries de Grotelle',
      d: 'Shepherds’ huts at the road head, selling cheese in summer, where the walking starts.' },
    { n: 'The access control',
      d: 'Limited parking at the top, with the road closed by mid-morning in summer and a shuttle from Corte instead.' }
  ],
  when: 'June to September. Snow on the lakes until late June and the road closes in winter.',
  stay: 'A full day.',
  move: 'By car or summer shuttle from Corte, half an hour up the gorge.',
  eat: 'Cheese from the bergeries at the top, and Corte for anything more.'
},

'AUR-chamonix': {
  intro: [
    'Chamonix sits at a thousand and thirty-five metres directly under Mont Blanc, which at four thousand eight hundred and five metres is the highest point in western Europe, and the valley is where mountaineering as a sport began. The first ascent was made from here in 1786 by Jacques Balmat and Michel Paccard, and the first winter Olympics were held here in 1924.',
    'The valley is unusually vertical. From the town the cable car to the Aiguille du Midi climbs two thousand eight hundred metres in twenty minutes, which is the largest vertical gain of any lift in the world, and the glaciers come down to within walking distance of the main street.',
    'It is also an extremely serious mountain environment with a high accident rate. The Mont Blanc massif kills dozens of people most years, the normal route up the mountain is a two-day expedition requiring a guide and acclimatisation, and the valley has a professional rescue service that is among the busiest in the world.'
  ],
  see: [
    { n: 'L’Aiguille du Midi',
      d: 'Three thousand eight hundred and forty-two metres by cable car, with a two thousand eight hundred metre vertical gain.' },
    { n: 'La Mer de Glace',
      d: 'By the Montenvers rack railway to the glacier, with an ice cave cut into it each year.' },
    { n: 'Le Brévent and La Flégère',
      d: 'On the opposite side, which is where you look back at Mont Blanc properly, with the Grand Balcon Sud between them.' },
    { n: 'Lac Blanc',
      d: 'A lake at two thousand three hundred and fifty-two metres with the whole massif reflected in it, two hours up from Flégère.' },
    { n: 'The Tour du Mont Blanc',
      d: 'A hundred and seventy kilometres round the massif through France, Italy and Switzerland in ten or eleven days.' },
    { n: 'The Maison de la Montagne',
      d: 'The guides’ office and the weather and conditions board, which anyone going high should read first.' }
  ],
  when: 'July to September for walking, December to April for skiing. June and October are quiet and many lifts are closed.',
  stay: 'Four nights.',
  move: 'An hour and a half from Geneva by road or shuttle. Trains from Saint-Gervais up the valley.',
  eat: 'Savoyard: fondue, raclette, tartiflette and diots. The town has a great many options at every level.'
},

'AUR-aiguille-du-midi': {
  intro: [
    'The Aiguille du Midi cable car climbs from Chamonix at a thousand and thirty-five metres to three thousand seven hundred and seventy-seven, with a final span of over two and a half kilometres without a single pylon, which when it opened in 1955 was the highest cable car in the world.',
    'At the top a lift inside the rock takes you to a terrace at three thousand eight hundred and forty-two metres with Mont Blanc apparently within reach, the Chamonix valley two thousand eight hundred metres below, and a view that takes in the Matterhorn and the Gran Paradiso.',
    'The Pas dans le Vide is a glass box cantilevered off the terrace with a thousand metres of air under the floor. In summer a second cable car, the Vallée Blanche line, runs five kilometres across the glacier to Pointe Helbronner in Italy in small four-person gondolas, which is among the most extraordinary lift rides anywhere.'
  ],
  see: [
    { n: 'The summit terrace',
      d: 'Three thousand eight hundred and forty-two metres, with Mont Blanc close enough to read the routes on it.' },
    { n: 'Le Pas dans le Vide',
      d: 'A glass box off the side of the terrace with a thousand metres of nothing underneath.' },
    { n: 'The Vallée Blanche cable car',
      d: 'Five kilometres across the glacier to Italy in four-person gondolas, summer only, and unforgettable.' },
    { n: 'The Vallée Blanche ski run',
      d: 'Twenty kilometres of off-piste glacier descent to Chamonix, which requires a guide without exception.' },
    { n: 'The tube',
      d: 'A tunnel through the rock to the north face, where climbers rope up at the top of the arête.' },
    { n: 'The altitude',
      d: 'Twenty minutes from a thousand metres to three thousand eight hundred, which makes a good proportion of visitors ill.' }
  ],
  when: 'June to September for the Italy crossing. Go on the first lifts; cloud builds through the morning.',
  stay: 'Three hours, longer with the Italy crossing.',
  move: 'The cable car from central Chamonix. Book a timed slot online; it sells out in summer.',
  eat: 'A café and restaurant at the top. Take warm clothing; it is below freezing up there in August.'
},

'AUR-annecy': {
  intro: [
    'Annecy sits at the top of a lake twenty-seven kilometres long which is among the cleanest in Europe, the result of a 1960s decision to build a ring sewer round it and pipe all the waste away rather than treat it locally. The water is drinkable and clear to several metres.',
    'The old town is built along canals off the Thiou, the lake’s outflow, with arcaded streets, the Palais de l’Île sitting in the middle of the river like a stone ship, and the château of the counts of Geneva above. The flower displays and the pastel houses have made it among the most photographed towns in France.',
    'The lake is the main business: a forty-kilometre cycle path round most of it on a disused railway, swimming beaches, paragliding off the Col de la Forclaz with the whole lake below, and the Semnoz above the town for walking and for a view to Mont Blanc.'
  ],
  see: [
    { n: 'Le Palais de l’Île',
      d: 'A twelfth-century building in the middle of the Thiou, shaped like a ship, and the town’s emblem.' },
    { n: 'The lake cycle path',
      d: 'Forty kilometres on a disused railway along the western shore, flat, and the best way to see the lake.' },
    { n: 'Paragliding at Forclaz',
      d: 'Tandem flights from the col above Doussard, with the whole lake below, which is the best flight in France.' },
    { n: 'The old town',
      d: 'Arcaded streets along the canals, with the Tuesday, Friday and Sunday market through the middle of it.' },
    { n: 'Le Château d’Annecy',
      d: 'Above the old town, with a regional museum and the lake from the terrace.' },
    { n: 'Le Semnoz',
      d: 'One thousand six hundred and ninety-nine metres above the town, by road or on foot, with Mont Blanc from the top.' }
  ],
  when: 'May to September for the lake. The Fête du Lac fireworks are in early August and fill the town.',
  stay: 'Three nights.',
  move: 'Three and three quarter hours by TGV from Paris, or forty minutes from Geneva.',
  eat: 'Savoyard cheeses, lake fish including féra and perch fillets, and the tartiflette.'
},

'AUR-puy-de-dome': {
  intro: [
    'The Chaîne des Puys is a line of around eighty volcanoes running thirty-two kilometres north to south in the Auvergne, the youngest of which erupted around six thousand years ago, and it became a UNESCO world heritage site in 2018 after a twelve-year campaign.',
    'The Puy de Dôme at one thousand four hundred and sixty-five metres is the highest and is a lava dome rather than a cone, with a Roman temple to Mercury on the summit excavated in the nineteenth century and an observatory. A rack railway, the Panoramique des Dômes, runs to the top in fifteen minutes.',
    'Round it the chain shows every type of volcanic form: the Puy de Pariou with a perfect nested crater you can walk down into, the Puy de la Vache and Lassolas with breached cones and a lava flow that dammed a river to make the Lac d’Aydat, and maars, which are craters formed by steam explosions and now hold lakes.'
  ],
  see: [
    { n: 'Le Puy de Dôme',
      d: 'One thousand four hundred and sixty-five metres by rack railway, with a Roman temple to Mercury on the top.' },
    { n: 'Le Puy de Pariou',
      d: 'A nested crater you walk down into, reached on foot in an hour, which is the best single volcano here.' },
    { n: 'Vulcania',
      d: 'A volcano science park built partly underground, which is good on the geology and aimed at families.' },
    { n: 'The Lac Pavin',
      d: 'Further south in the Monts Dore: a near-circular maar lake of extraordinary depth and colour.' },
    { n: 'Le Puy de Sancy',
      d: 'One thousand eight hundred and eighty-six metres, the highest in the Massif Central, by cable car and steps.' },
    { n: 'The paragliding',
      d: 'Off the Puy de Dôme in the right wind, which gives the clearest view of the whole chain.' }
  ],
  when: 'May to October. Clear mornings; the summit is often in cloud by afternoon.',
  stay: 'Two or three nights.',
  move: 'Clermont-Ferrand is three and a half hours by train from Paris, then a car or the rack railway shuttle.',
  eat: 'Auvergne cheeses, Saint-Nectaire, Cantal and Bleu d’Auvergne, truffade and the Salers beef.'
},

'AUR-gorges-ardeche': {
  intro: [
    'The Gorges de l’Ardèche run for about thirty kilometres from the Pont d’Arc to Saint-Martin, cut up to three hundred metres into limestone, and they begin with the Pont d’Arc itself: a natural arch sixty metres wide and fifty-four high that the river cut through a meander and now flows under.',
    'The classic way through is by canoe, which takes one day for the thirty-two kilometres or two with a night at one of the two bivouac sites on the river, which are the only permitted camping in the reserve. The water is slow with a few small rapids and is not technical, but the gorge has no road access in the middle.',
    'Above, the Route Touristique runs along the rim with eleven belvederes, of which the Serre de Tourre and the Grand Belvédère are the best. The Grotte Chauvet replica is at Vallon-Pont-d’Arc at the top of the gorge, and the Aven d’Orgnac cave is twenty minutes south.'
  ],
  see: [
    { n: 'Le Pont d’Arc',
      d: 'A natural arch sixty metres wide with the river running under it, at the head of the gorge.' },
    { n: 'The canoe descent',
      d: 'Thirty-two kilometres in one or two days, with two bivouac sites, and the only way to see the middle of the gorge.' },
    { n: 'The rim belvederes',
      d: 'Eleven of them on the Route Touristique, with the Serre de Tourre and the Grand Belvédère the best.' },
    { n: 'L’Aven d’Orgnac',
      d: 'A cave system with chambers up to fifty metres, reached by lift, which is among the best in France.' },
    { n: 'The reserve',
      d: 'Fifteen hundred hectares of national nature reserve with Bonelli’s eagles, beavers and griffon vultures.' },
    { n: 'The bivouacs',
      d: 'Gaud and Gournier, the only permitted camping in the gorge, which must be booked for a two-day descent.' }
  ],
  when: 'April to October for canoeing. July and August are extremely busy on the water.',
  stay: 'Two or three nights.',
  move: 'By car to Vallon-Pont-d’Arc. Canoe companies run shuttles back from Saint-Martin.',
  eat: 'Ardèche chestnut, picodon goat cheese, and the Côtes du Vivarais wines.'
},

'AUR-chauvet': {
  intro: [
    'The Grotte Chauvet was found in December 1994 by three cavers who moved a rockfall at the top of a cliff above the Ardèche, and inside was a cave sealed for around twenty-three thousand years containing some four hundred and fifty painted and engraved animals, the oldest of them around thirty-six thousand years old.',
    'That makes them roughly twice the age of Lascaux and among the oldest figurative art known anywhere. The subjects are different too: lions, bears, rhinoceroses, mammoths and panthers, which are predators and dangerous animals rather than the game of later caves, and the technique includes shading, perspective and apparent motion.',
    'The original has never been open and never will be; the discovery lessons of Lascaux were applied immediately. The replica, Grotte Chauvet 2, opened in 2015 and reproduces three thousand square metres including the Horse Panel and the Lion Panel, and it is the largest cave facsimile in the world.'
  ],
  see: [
    { n: 'The Horse Panel',
      d: 'Four horses in charcoal with shading and overlap, which is the single most famous image from the cave.' },
    { n: 'The Lion Panel',
      d: 'A pride of lions apparently hunting bison, rendered with motion, at the deepest point of the cave.' },
    { n: 'The predators',
      d: 'Lions, bears, rhinoceroses and panthers rather than game animals, which is what makes Chauvet different.' },
    { n: 'The bear hollows',
      d: 'Depressions in the floor where cave bears hibernated, reproduced with the claw marks on the walls.' },
    { n: 'The Aurignacian gallery',
      d: 'The museum beside the replica, on the ice-age fauna and the people who painted, which is well done.' },
    { n: 'The dating',
      d: 'Around thirty-six thousand years, roughly twice Lascaux, which is explained in the galleries.' }
  ],
  when: 'Year round, with reduced winter hours. Book ahead in summer.',
  stay: 'Two and a half hours.',
  move: 'By car, five minutes from Vallon-Pont-d’Arc.',
  eat: 'A restaurant on site, or Vallon-Pont-d’Arc five minutes away.'
},

'AUR-lyon': {
  intro: [
    'Lyon was Lugdunum, the capital of Roman Gaul, founded in 43 BC, and it has been a city of trade ever since: silk from the fifteenth century, which built the Croix-Rousse, and banking, printing and now biotechnology. The whole historic centre of five hundred hectares is a UNESCO site, which is among the largest listed urban areas in the world.',
    'The traboules are the particular thing. These are covered passages through buildings and courtyards, around four hundred of them in Vieux Lyon and the Croix-Rousse, built so that silk workers could carry cloth between floors and streets under cover. Several dozen are open to the public and are marked.',
    'It is also the gastronomic capital of France by most reckonings, with the bouchon tradition of small restaurants serving offal, pork and the heavier end of Lyonnais cooking, and the legacy of Paul Bocuse, whose three-star restaurant held its rating for fifty-five consecutive years.'
  ],
  see: [
    { n: 'Les traboules',
      d: 'Around four hundred covered passages through courtyards in Vieux Lyon and the Croix-Rousse, with several dozen open.' },
    { n: 'Fourvière',
      d: 'The basilica on the hill with a view over the city, reached by funicular, beside the Roman theatres.' },
    { n: 'Les théâtres romains',
      d: 'Two Roman theatres on Fourvière, used for the Nuits de Fourvière festival each summer.' },
    { n: 'Musée des Confluences',
      d: 'A deconstructivist building at the meeting of the Rhône and Saône, on science and society, and worth it for the building alone.' },
    { n: 'Les Halles Paul Bocuse',
      d: 'The covered market, with the city’s best charcuterie, cheese and the Bresse poultry.' },
    { n: 'The Fête des Lumières',
      d: 'Four nights in early December, with light installations across the city, which draws around two million people.' }
  ],
  when: 'Year round. Early December for the Fête des Lumières, which needs accommodation booked months ahead.',
  stay: 'Three nights.',
  move: 'Two hours by TGV from Paris. Metro, trams and two funiculars.',
  eat: 'A bouchon: quenelles, andouillette, tablier de sapeur, saucisson brioché and Saint-Marcellin. Beaujolais and Côtes du Rhône.'
},

'AUR-le-puy-en-velay': {
  intro: [
    'Le Puy-en-Velay is built among volcanic plugs, which are the solidified throats of eroded volcanoes, and the town has put something on top of each of them: a cathedral, a chapel on an eighty-five metre needle, and an enormous cast-iron Virgin made from melted-down Russian cannon captured at Sevastopol.',
    'It is also the starting point of the Via Podiensis, the most used of the four French pilgrim routes to Santiago de Compostela, which has been walked from here since the tenth century. A pilgrim mass is said each morning in the cathedral at seven, after which walkers leave by the west door and down the steps.',
    'The cathedral itself is Romanesque with Islamic influence in its banded stonework and its doors, which came from the trade routes, and it holds a Black Virgin. The Saint-Michel d’Aiguilhe chapel, reached by two hundred and sixty-eight steps cut into the rock needle, was built in 969.'
  ],
  see: [
    { n: 'Saint-Michel d’Aiguilhe',
      d: 'A chapel of 969 on an eighty-five metre volcanic needle, up two hundred and sixty-eight steps cut in the rock.' },
    { n: 'The cathedral',
      d: 'Romanesque with banded Islamic-influenced stonework, a Black Virgin and a cloister, at the top of a stepped street.' },
    { n: 'Notre-Dame de France',
      d: 'A sixteen-metre cast-iron Virgin made from cannon captured at Sevastopol, climbable inside, on the Rocher Corneille.' },
    { n: 'The pilgrim mass',
      d: 'Seven in the morning in the cathedral, after which walkers leave for Compostela by the west door.' },
    { n: 'The lace',
      d: 'Made here since the sixteenth century, with a conservatory where it is still worked by hand.' },
    { n: 'Verveine du Velay',
      d: 'A verbena liqueur made in the town since 1859, with a distillery open for visits.' }
  ],
  when: 'April to October. The town is cold and quiet in winter.',
  stay: 'Two nights.',
  move: 'Four and a half hours from Paris by train via Saint-Étienne or Lyon.',
  eat: 'Lentilles vertes du Puy, which have their own appellation, and the Velay cheeses.'
},

'AUR-mer-de-glace': {
  intro: [
    'The Mer de Glace is the longest glacier in France, about seven kilometres and two hundred metres thick, flowing off the north side of the Mont Blanc massif, and it is reached by the Montenvers rack railway from Chamonix, built in 1908 and still running.',
    'It is also the clearest demonstration in France of glacial retreat. The railway was built to arrive at the ice; visitors now descend around five hundred and eighty steps and a gondola to reach the surface, and markers on the rock wall show the year the ice stood at each level. The ice has lost around a hundred and fifty metres of thickness since 1850.',
    'An ice cave is cut into the glacier each spring, which has to be re-dug every year because the ice moves around seventy metres a year. A new gondola and glaciorium opened in 2024 and the whole site has been rebuilt around the retreat as the subject rather than a footnote.'
  ],
  see: [
    { n: 'The ice cave',
      d: 'Cut into the glacier each spring and re-dug every year because the ice moves seventy metres annually.' },
    { n: 'The retreat markers',
      d: 'Signs on the rock wall showing where the ice surface stood in each decade, which is the sobering part of the visit.' },
    { n: 'The Montenvers railway',
      d: 'A rack line of 1908 from Chamonix, twenty minutes, climbing to one thousand nine hundred and thirteen metres.' },
    { n: 'Le Glaciorium',
      d: 'On glaciology and the history of the glacier, rebuilt and reopened with the new gondola in 2024.' },
    { n: 'Les Drus and Les Grands Charmoz',
      d: 'The granite walls above the glacier, which are among the classic alpine climbing faces.' },
    { n: 'The Grand Balcon Nord',
      d: 'A walking traverse from Montenvers to Plan de l’Aiguille, two and a half hours above the valley.' }
  ],
  when: 'June to September for walking, and the railway runs most of the year. The ice cave closes briefly in spring.',
  stay: 'Three hours.',
  move: 'The Montenvers railway from Chamonix station.',
  eat: 'A restaurant and refuge at Montenvers, and the Grand Hôtel building from 1880 beside the station.'
},

'AUR-megeve-val': {
  intro: [
    'Val d’Isère and Tignes together form the Espace Killy, around three hundred kilometres of piste between one thousand five hundred and fifty and three thousand four hundred and fifty-six metres, which is high enough that the season runs from late November to early May and, on the Grande Motte glacier, into the summer.',
    'Val d’Isère is the older of the two, a village that became a resort, and it hosts the men’s World Cup on the Face de Bellevarde, which is one of the hardest downhill courses in the circuit. Tignes is a purpose-built resort of the 1950s and 1960s, which is less attractive and better placed for the glacier.',
    'The off-piste is why serious skiers come: the Face, the couloirs off the Tour du Charvet, the Vallon de la Sache in Tignes. A guide is necessary and the avalanche risk is real; the area has a long record of fatalities among people who went off-piste without one.'
  ],
  see: [
    { n: 'La Face de Bellevarde',
      d: 'The World Cup downhill course above Val, which is skiable by strong skiers when it is open to the public.' },
    { n: 'La Grande Motte glacier',
      d: 'Three thousand four hundred and fifty-six metres, reached by funicular, with summer skiing in some years.' },
    { n: 'Le Vallon de la Sache',
      d: 'A long off-piste descent in Tignes with over a thousand metres of vertical, which needs a guide.' },
    { n: 'La Daille to Val',
      d: 'The link between the two villages, which lets you ski the whole area from either end.' },
    { n: 'Le Fornet',
      d: 'The far end of Val’s domain, above the Isère gorge, with the quietest pistes and the Vanoise behind.' },
    { n: 'The summer walking',
      d: 'The Vanoise national park next door, with the Col de l’Iseran road and ibex on the high slopes.' }
  ],
  when: 'December to early May for skiing, with December and January coldest and March and April sunniest.',
  stay: 'A week.',
  move: 'By road from Geneva or Lyon, three to four hours, or train to Bourg-Saint-Maurice then bus.',
  eat: 'Savoyard in both villages, with a long list of mountain restaurants on the pistes.'
},

'AUR-vercors': {
  intro: [
    'The Vercors is a limestone massif south-west of Grenoble, around two hundred thousand hectares of plateau ringed by cliffs with only a handful of roads into it, which is why it became the centre of one of the largest maquis concentrations of the Second World War.',
    'In July 1944 the Vercors declared itself a free republic, and the Germans responded with an airborne assault on the plateau and reprisals against the villages. Several hundred fighters and civilians were killed, Vassieux-en-Vercors was destroyed, and the memorial and necropolis there are among the most affecting war sites in France.',
    'The roads in are the other thing. The Combe Laval and the Grands Goulets are nineteenth-century engineering cut into vertical cliff faces, with tunnels and overhangs, built for the forestry trade. The Hauts Plateaux reserve at the southern end is the largest nature reserve in France, with no roads at all.'
  ],
  see: [
    { n: 'La Combe Laval',
      d: 'A road cut into a vertical cliff face with tunnels and overhangs, which is among the most dramatic drives in France.' },
    { n: 'The Vassieux memorial',
      d: 'The Mémorial de la Résistance and the necropolis, on the July 1944 assault and the reprisals.' },
    { n: 'Les Hauts Plateaux',
      d: 'The largest nature reserve in France, seventeen thousand hectares with no roads and no buildings.' },
    { n: 'Le Mont Aiguille',
      d: 'A two thousand and eighty-seven metre table mountain, first climbed in 1492 on the king’s orders, which began mountaineering.' },
    { n: 'The Grotte de Choranche',
      d: 'A cave with thousands of fistulous stalactites, thin as straws and up to three metres long.' },
    { n: 'The caving',
      d: 'The Gouffre Berger near Engins was the first cave explored below a thousand metres, and the massif is riddled with systems.' }
  ],
  when: 'May to October for the roads and walking. The plateau is a Nordic skiing area in winter.',
  stay: 'Two or three nights.',
  move: 'By car from Grenoble or Valence. Public transport onto the plateau is limited.',
  eat: 'Bleu du Vercors-Sassenage cheese, ravioles du Royans and the walnut from the Grésivaudan.'
},

'AUR-lac-leman-evian': {
  intro: [
    'Évian-les-Bains sits on the French shore of Lake Geneva looking across at Switzerland, and the water that made it famous emerges from a spring on the Cachat estate after filtering for around fifteen years through glacial sand, which is why the mineral content is as consistent as it is.',
    'A local nobleman noticed in 1789 that drinking it appeared to help his kidney stones, the spring was bottled commercially from 1826, and the town built itself into a spa resort with a casino, a funicular up the hillside, and a belle époque and art nouveau architecture that is largely intact.',
    'The lake is the other half. Paddle steamers from the 1920s still run the Swiss shore service and call here, Lausanne is thirty-five minutes across the water, and the Chablais hills behind rise quickly into the pre-Alps with walking above the lake.'
  ],
  see: [
    { n: 'La Source Cachat',
      d: 'The public fountain in the town where the water comes out, free, and where locals fill bottles daily.' },
    { n: 'Palais Lumière',
      d: 'The 1902 thermal baths building, now an exhibition hall, which is the best of the belle époque architecture.' },
    { n: 'The paddle steamers',
      d: '1920s Belle Époque steamers on the Swiss lake service, calling at Évian, with Lausanne thirty-five minutes across.' },
    { n: 'The funicular',
      d: 'Restored, running up the hillside through the spa quarter, free to use.' },
    { n: 'Yvoire',
      d: 'Twenty minutes west: a medieval walled village on a point in the lake, with a labyrinth garden.' },
    { n: 'The Chablais walking',
      d: 'The pre-Alps immediately behind, with the Dent d’Oche and the Pic de Mémise above the lake.' }
  ],
  when: 'May to September. The lake and the mountains are both best then.',
  stay: 'Two nights.',
  move: 'Four hours from Paris via Geneva or Bellegarde, or by boat from Lausanne.',
  eat: 'Lake fish: féra, perch and omble chevalier. The Savoy wines from the Chablais.'
},

'AUR-pérouges': {
  intro: [
    'Pérouges is a walled medieval village on a hill above the Ain plain north-east of Lyon, with a circular street plan inside its ramparts, timber-framed and stone houses from the fourteenth to seventeenth centuries, and almost no modern intrusion of any kind.',
    'It survived by accident. The village was a prosperous weaving centre on the border between Savoy and the Dauphiné, lost that trade to industrialisation in the nineteenth century, and emptied: by 1910 the population had fallen to around eighty and buildings were being demolished for their stone. A preservation society formed in 1911 and bought what was left.',
    'The restoration is why it looks the way it does, and the village has been used as a film set repeatedly since the 1920s. It is small, around eight hectares, and takes an hour to walk, which is why most visitors combine it with lunch and the galette de Pérouges, a sugar tart served hot.'
  ],
  see: [
    { n: 'The Place du Tilleul',
      d: 'The main square with a lime tree planted in 1792 and the finest of the timber-framed houses round it.' },
    { n: 'The ramparts',
      d: 'Partly surviving, with the Porte d’En-Haut gate and a walk round the outside of the circuit.' },
    { n: 'La rue des Rondes',
      d: 'The circular street inside the walls, which is the medieval plan still legible in one loop.' },
    { n: 'The Maison des Princes',
      d: 'A fifteenth-century merchant’s house, now a museum, with a watchtower and a garden of medieval plants.' },
    { n: 'La galette de Pérouges',
      d: 'A thin sugar and butter tart served hot, invented at the Hostellerie in 1912, and eaten by everyone here.' },
    { n: 'The restoration story',
      d: 'The village was being demolished for stone in 1910 and was bought by a society in 1911, which is why it exists.' }
  ],
  when: 'April to October. Early or late in the day; it is small and fills quickly.',
  stay: 'Two hours with lunch.',
  move: 'Forty minutes by car from Lyon, or train to Meximieux then a twenty-minute walk.',
  eat: 'The galette, and the Bresse chicken from the next district, which has its own appellation.'
},

'BFC-beaune': {
  intro: [
    'Beaune is the wine capital of Burgundy, a walled town in the middle of the Côte d’Or with the négociant houses and their cellars under it, several kilometres of them cut into the limestone and holding a very large proportion of the region’s stock.',
    'The Hôtel-Dieu is the reason to come even if you do not drink. Nicolas Rolin, chancellor to the Duke of Burgundy, founded it as a charity hospital in 1443, with a glazed polychrome tile roof in geometric patterns, a paved hall of curtained beds for the poor and a Rogier van der Weyden Last Judgement altarpiece. It worked as a hospital until 1971.',
    'The hospital also owns vineyards, given to it over five centuries, and the third Sunday in November the Hospices de Beaune charity auction sells that year’s barrels, which sets the tone for Burgundy pricing. The surrounding weekend, Les Trois Glorieuses, is the busiest of the year.'
  ],
  see: [
    { n: 'L’Hôtel-Dieu',
      d: 'A 1443 charity hospital with a polychrome tile roof, the paved ward of curtained beds, and the pharmacy.' },
    { n: 'The Last Judgement',
      d: 'Van der Weyden’s fifteen-panel altarpiece in the Hôtel-Dieu, shown with a magnifying rail for the detail.' },
    { n: 'The cellars',
      d: 'Several kilometres under the town, with Patriarche, Bouchard and others running tastings.' },
    { n: 'The ramparts',
      d: 'A mostly complete circuit with bastions, walkable, with cellars cut into the base of them.' },
    { n: 'The Hospices auction',
      d: 'Third Sunday in November, selling the hospital’s own barrels for charity, which sets Burgundy’s prices.' },
    { n: 'The Saturday market',
      d: 'In the Place de la Halle, which is one of the better Burgundian markets.' }
  ],
  when: 'April to October. The third weekend in November for Les Trois Glorieuses, booked a year ahead.',
  stay: 'Two nights.',
  move: 'Two and a quarter hours by train from Paris Gare de Lyon via Dijon.',
  eat: 'Boeuf bourguignon, oeufs en meurette, jambon persillé and Époisses. The Burgundy wines by the glass everywhere.'
},

'BFC-cote-de-nuits': {
  intro: [
    'The Côte de Nuits is a strip of vineyard about twenty kilometres long and in places only a few hundred metres wide, running south from Dijon, and it produces the most expensive red wine in the world. Romanée-Conti is one point eight hectares; its output is around five thousand bottles a year.',
    'The reason is the geology. The slope exposes a sequence of limestone and marl bands at different heights, and the grand cru parcels sit in a narrow horizontal belt where the drainage, the depth of soil and the angle to the sun coincide. The boundaries were worked out over centuries by Cistercian monks and have barely changed.',
    'The Route des Grands Crus runs through Gevrey-Chambertin, Morey-Saint-Denis, Chambolle-Musigny, Vougeot and Vosne-Romanée, and the thing to understand is the scale: these are small villages with ordinary houses, and the vineyard whose name is on the bottle is a numbered strip the size of a football pitch behind a low wall.'
  ],
  see: [
    { n: 'La Romanée-Conti',
      d: 'One point eight hectares behind a stone cross, which anyone can stand beside, and which produces the world’s costliest wine.' },
    { n: 'Clos de Vougeot',
      d: 'A Cistercian walled vineyard of fifty hectares with a twelfth-century press house, open to visit.' },
    { n: 'The Route des Grands Crus',
      d: 'Sixty kilometres from Dijon to Santenay through the villages, driveable or better cycled.' },
    { n: 'Gevrey-Chambertin',
      d: 'Nine grands crus, more than any other village in Burgundy, with a château and cellars in the village.' },
    { n: 'The slope',
      d: 'The limestone and marl bands exposed at different heights, which is the whole explanation and is visible in the road cuts.' },
    { n: 'The cycle route',
      d: 'The Voie des Vignes on a disused railway through the vineyards, flat and almost traffic-free.' }
  ],
  when: 'May to October. September for the harvest, when the villages are working rather than receiving.',
  stay: 'Two nights, based at Beaune, Nuits-Saint-Georges or Dijon.',
  move: 'By car or bicycle. Trains to Dijon, Nuits-Saint-Georges and Beaune.',
  eat: 'The village restaurants, which are good and expensive. Book tastings at domaines in advance.'
},

'BFC-dijon': {
  intro: [
    'Dijon was the capital of the Dukes of Burgundy, who in the fourteenth and fifteenth centuries were richer than the kings of France and ruled an arc of territory from here to the North Sea, and the ducal palace and the tombs they built are the result.',
    'The tombs of Philip the Bold and John the Fearless in the Musée des Beaux-Arts are among the greatest works of late medieval sculpture: recumbent figures above a procession of forty alabaster mourners in hoods, each individually carved, which Claus Sluter and his workshop produced between 1385 and 1410.',
    'The old town survived the war intact and has around a hundred timber-framed houses. The Parcours de la Chouette is a marked route of twenty-two bronze owls set in the pavement linking the sights, named for a carved owl on the church of Notre-Dame that is touched for luck and has been worn smooth.'
  ],
  see: [
    { n: 'The ducal tombs',
      d: 'Philip the Bold and John the Fearless, with forty individually carved alabaster mourners, in the Musée des Beaux-Arts.' },
    { n: 'Le Palais des Ducs',
      d: 'With the Tour Philippe le Bon, three hundred and sixteen steps for a view over the roofs to the Côte.' },
    { n: 'Le Parcours de la Chouette',
      d: 'Twenty-two bronze owls in the pavement marking a route round the old town, with a map from the tourist office.' },
    { n: 'The owl of Notre-Dame',
      d: 'A carved owl on the north wall, touched with the left hand for luck, and worn almost shapeless.' },
    { n: 'Les Halles',
      d: 'An 1870s iron market hall by a pupil of Eiffel, with Burgundian produce on Tuesday, Friday and Saturday.' },
    { n: 'La Cité de la Gastronomie',
      d: 'Opened 2022 in the old hospital, on French food culture, with cellars and a restaurant row.' }
  ],
  when: 'Year round. The Fêtes de la Vigne are in late August and early September.',
  stay: 'Two nights.',
  move: 'An hour and a half by TGV from Paris Gare de Lyon. Trams in the city.',
  eat: 'Mustard from the remaining Dijon makers, gougères, jambon persillé, Époisses and the kir, which was invented here.'
},

'BFC-vezelay': {
  intro: [
    'The Basilique Sainte-Madeleine at Vézelay was one of the four great starting points of the pilgrimage to Compostela, and Bernard of Clairvaux preached the Second Crusade from the hill in 1146. Richard the Lionheart and Philippe Auguste met here before the Third.',
    'The nave is the finest Romanesque interior in France: alternating white and grey stone in the arches, carved capitals along the whole length, and a narthex tympanum of Christ sending out the apostles that is among the most important pieces of twelfth-century sculpture anywhere.',
    'The building is also an engineering argument. Viollet-le-Duc restored it from 1840, when it was close to collapse, which was his first major commission and made his reputation. At the summer solstice the nave windows throw a line of light discs down the centre of the floor, which is either designed or a very good accident.'
  ],
  see: [
    { n: 'The narthex tympanum',
      d: 'Christ sending out the apostles, around 1130, which is among the most significant Romanesque carvings in Europe.' },
    { n: 'The nave',
      d: 'Alternating white and grey stone with carved capitals the whole length, and the best Romanesque interior in France.' },
    { n: 'The solstice light',
      d: 'Discs of light falling in a line down the nave floor at midsummer noon, which may or may not be deliberate.' },
    { n: 'The capitals',
      d: 'Around a hundred carved ones, biblical and allegorical, with the mystic mill the best known.' },
    { n: 'The terrace',
      d: 'Behind the basilica, over the Morvan hills and the Cure valley, which is a good place to sit.' },
    { n: 'The village',
      d: 'One steep street up from the gate to the basilica, with the ramparts and a Zervos modern art museum.' }
  ],
  when: 'April to October. Midsummer for the light in the nave.',
  stay: 'Half a day, or a night to have the hill in the evening.',
  move: 'By car from Avallon, twenty minutes. Trains to Sermizelles then a taxi.',
  eat: 'The village restaurants, and the Vézelay white wine, which has its own appellation since 2017.'
},

'BFC-cluny': {
  intro: [
    'Cluny abbey was the largest church in Christendom for four and a half centuries, until Saint Peter’s in Rome overtook it: a hundred and eighty-seven metres long with five naves, two transepts and fifteen towers, built from 1088 and the head of an order with around a thousand daughter houses across Europe.',
    'It was sold as building stone after the Revolution and systematically demolished over thirty years. Around eight per cent remains: the south transept with its octagonal bell tower, part of the narthex, and the capitals of the choir, which are kept in the granary and are among the earliest Romanesque sculpture in France.',
    'What the site does well now is explain what was lost. A three-dimensional reconstruction is projected onto the surviving stone, which lets you stand in the fragment and see the whole, and the Musée d’Art et d’Archéologie holds the carvings taken off the building before it went.'
  ],
  see: [
    { n: 'The south transept',
      d: 'Thirty metres high with an octagonal bell tower, which is the largest surviving fragment of the church.' },
    { n: 'The choir capitals',
      d: 'In the granary: among the earliest Romanesque figurative carving in France, including the tones of plainchant.' },
    { n: 'The projected reconstruction',
      d: 'A three-dimensional model thrown onto the surviving stone, which is the only way to grasp the original scale.' },
    { n: 'The Tour des Fromages',
      d: 'A tower in the village, climbable, with the abbey footprint laid out below it.' },
    { n: 'The village',
      d: 'Romanesque houses from the twelfth and thirteenth centuries, which is unusual survival for domestic building.' },
    { n: 'The national stud',
      d: 'In the abbey buildings since 1806, with the Cluny horses, which is still a working operation.' }
  ],
  when: 'Year round, with reduced winter hours.',
  stay: 'Two and a half hours.',
  move: 'By car from Mâcon, half an hour. The Voie Verte cycle path from Mâcon to Cluny is excellent.',
  eat: 'The village, with Mâconnais goat cheese and the Mâcon and Pouilly-Fuissé wines.'
},

'BFC-fontenay': {
  intro: [
    'Fontenay was founded by Bernard of Clairvaux in 1118 and is the oldest surviving Cistercian abbey in the world, which matters because it shows what the Cistercians were arguing for: no towers, no sculpture, no stained glass, no figurative decoration of any kind, and proportion doing all the work.',
    'The church of 1147 is almost completely plain, lit only by clear glass, and the effect is the opposite of Cluny forty kilometres away, against whose magnificence the whole reform was directed. The dormitory above has a chestnut roof of the fifteenth century, and the forge is an early industrial building powered by a diverted stream.',
    'It survived because it became a paper mill after the Revolution, which kept the buildings roofed, and because the Aynard family bought it in 1906 and spent decades restoring it. It is still privately owned, which is unusual for a UNESCO site, and the gardens are part of the visit.'
  ],
  see: [
    { n: 'The abbey church',
      d: 'Of 1147, almost entirely undecorated, with clear glass and nothing but proportion, which is the Cistercian argument.' },
    { n: 'The cloister',
      d: 'Romanesque, with plain capitals and a vaulted walk, and generally very quiet.' },
    { n: 'The forge',
      d: 'One of the oldest industrial buildings in Europe, with a water-powered hammer reconstructed in it.' },
    { n: 'The dormitory',
      d: 'Above the cloister, under a fifteenth-century chestnut roof, with the monks’ sleeping space as one open hall.' },
    { n: 'The gardens',
      d: 'Laid out round the buildings with water channels, and awarded for their design, which are part of the ticket.' },
    { n: 'The contrast with Cluny',
      d: 'Forty kilometres away and everything Fontenay was built to reject, which is worth seeing on the same trip.' }
  ],
  when: 'Year round, with reduced winter hours. Spring and autumn for the gardens.',
  stay: 'Two hours.',
  move: 'By car from Montbard, ten minutes, which is an hour from Paris by TGV.',
  eat: 'Nothing substantial on site. Montbard or Semur-en-Auxois nearby.'
},

'BFC-baume-les-messieurs': {
  intro: [
    'Baume-les-Messieurs sits at the junction of three blind valleys in the Jura, which are called reculées: steep-sided limestone amphitheatres closed at the head, formed where an underground river has collapsed its own roof backwards over time.',
    'The village has a Benedictine abbey founded in the ninth century, from which Bernon left in 909 to found Cluny, with a sixteenth-century Flemish carved altarpiece in the church that is far better than the setting suggests. The abbey buildings are now partly a museum and partly residential.',
    'At the head of the valley the Grottes de Baume are caves with chambers up to eighty metres, from which the river emerges, and above them a waterfall, the Cascades des Tufs, drops over tiered limestone and is spectacular in spring and nearly dry in August. The clifftop road from Crançot gives the view down the whole reculée.'
  ],
  see: [
    { n: 'The reculée',
      d: 'The blind valley, best seen from the Belvédère des Roches de Baume above Crançot, with the village at the bottom.' },
    { n: 'The abbey',
      d: 'Ninth century, from which Cluny was founded in 909, with a Flemish carved altarpiece in the church.' },
    { n: 'Les Grottes de Baume',
      d: 'Caves with chambers up to eighty metres, from which the underground river emerges.' },
    { n: 'Les Cascades des Tufs',
      d: 'Tiered limestone falls at the valley head, spectacular in spring and dry by late summer.' },
    { n: 'The village',
      d: 'Stone houses round the abbey at the foot of the cliffs, with no through traffic to speak of.' },
    { n: 'The Jura vineyards',
      d: 'Château-Chalon with its vin jaune ten minutes away, which is one of the strangest and best wines in France.' }
  ],
  when: 'April to June for the waterfalls. The caves open from spring to autumn.',
  stay: 'Half a day.',
  move: 'By car from Lons-le-Saunier, twenty minutes.',
  eat: 'Comté cheese, Morbier, poulet au vin jaune and the Jura wines.'
},

'BFC-besancon': {
  intro: [
    'Besançon sits inside a loop of the Doubs with a rock closing the neck, which is a defensive position so obvious that Caesar wrote about it. Vauban fortified it after Louis XIV took the city from Spain in 1674, and the citadel on that rock is among his finest surviving works.',
    'The citadel covers eleven hectares with three successive lines of defence, and it now holds a zoo, an insectarium, an aquarium and the Musée de la Résistance et de la Déportation, which is one of the most serious museums on the subject in France and is in the citadel because a hundred resistance members were shot there.',
    'The city also invented French watchmaking, with around ninety per cent of French production at its peak, which is why the astronomical clock in the cathedral has thirty thousand parts and seventy dials. Victor Hugo and the Lumière brothers were born here.'
  ],
  see: [
    { n: 'La Citadelle',
      d: 'Eleven hectares of Vauban fortification on a rock above the river, with three defensive lines and long views.' },
    { n: 'Le Musée de la Résistance',
      d: 'In the citadel where a hundred resistance members were shot, and among the most serious such museums in France.' },
    { n: 'The astronomical clock',
      d: 'In the cathedral: thirty thousand parts and seventy dials, built in the 1860s, shown on guided visits.' },
    { n: 'Le Musée des Beaux-Arts',
      d: 'The oldest public museum in France, founded in 1694, with Bellini, Cranach and Courbet.' },
    { n: 'The Doubs loop',
      d: 'Walkable or boatable round the old town, with the river on three sides and the rock on the fourth.' },
    { n: 'Victor Hugo’s birthplace',
      d: 'On the Place Victor Hugo, a small museum focused on his political positions rather than his novels.' }
  ],
  when: 'April to October. The citadel is the main draw and is best in fine weather.',
  stay: 'Two nights.',
  move: 'Two and a half hours by TGV from Paris.',
  eat: 'Comté, Mont d’Or in winter, saucisse de Morteau and the Jura wines.'
},

'BFC-cascades-du-herisson': {
  intro: [
    'The Hérisson is a river in the Jura that drops two hundred and eighty metres over three and a half kilometres in a sequence of thirty-one waterfalls, of which seven are substantial, and the path along it is the most walked trail in the Jura.',
    'The two largest are the Éventail, at sixty-five metres, which spreads like a fan over a tiered cliff and is the first one from the lower car park, and the Grand Saut at sixty metres, which falls clear into a basin and can be walked behind in low water.',
    'The whole thing depends entirely on flow. In April and May after snowmelt it is thunderous; in August of a dry year several of the falls are a trickle and the river at the top disappears underground altogether. The path is around two hours each way with a good deal of up and down.'
  ],
  see: [
    { n: 'La Cascade de l’Éventail',
      d: 'Sixty-five metres spreading over a tiered cliff, the largest, and first from the lower car park.' },
    { n: 'Le Grand Saut',
      d: 'Sixty metres falling clear into a basin, which can be walked behind when the flow is low enough.' },
    { n: 'The full walk',
      d: 'Three and a half kilometres each way past all seven main falls, two hours up, with steps and mud.' },
    { n: 'La Maison des Cascades',
      d: 'At Ménétrux-en-Joux, on the geology and the old mills that used the river, which is a useful start.' },
    { n: 'The flow',
      d: 'April and May after snowmelt is the only time to see this at full strength. August can be close to nothing.' },
    { n: 'Lac de Chalain',
      d: 'Fifteen minutes away: a turquoise Jura lake with a beach and the remains of neolithic lake dwellings.' }
  ],
  when: 'April and May for volume. The paths are slippery and closed in winter ice.',
  stay: 'Half a day.',
  move: 'By car from Lons-le-Saunier, forty minutes, with car parks at both ends.',
  eat: 'Ménétrux and Doucier at the bottom, with Jura cheese and wine.'
},

'BFC-saline-royale': {
  intro: [
    'The Saline Royale at Arc-et-Senans was built between 1775 and 1779 by Claude-Nicolas Ledoux as a salt works laid out as a semicircle, with the director’s house at the centre of the arc and the workers’ buildings radiating from it, so that the whole plant could be watched from one window.',
    'It is the most complete surviving piece of Enlightenment industrial architecture and a UNESCO site. The salt came by a twenty-one kilometre wooden pipeline from Salins-les-Bains, where the brine was pumped from underground, and was evaporated here because the Chaux forest supplied the fuel.',
    'It never worked economically and closed in 1895. Ledoux went on to design an entire ideal city round it that was never built, and the drawings for that are shown in the buildings. The gardens were redesigned in the 2020s as a demonstration of planting for a warming climate.'
  ],
  see: [
    { n: 'The semicircular plan',
      d: 'Built so the director could watch every building from one window, which is the architectural argument made visible.' },
    { n: 'La Maison du Directeur',
      d: 'At the centre of the arc, with a colonnade and a chapel inside, and the Ledoux museum above.' },
    { n: 'The Ledoux drawings',
      d: 'For the ideal city of Chaux that was never built, which is the reason architects come here.' },
    { n: 'The evaporation halls',
      d: 'Where the brine was boiled, with the scale of the pans and the fuel consumption explained.' },
    { n: 'The gardens',
      d: 'Redesigned in the 2020s as a demonstration of planting for a hotter climate, which is the site’s current project.' },
    { n: 'Salins-les-Bains',
      d: 'Twenty minutes away, where the brine came from, with underground galleries and the original pumps, also UNESCO-listed.' }
  ],
  when: 'Year round, with reduced winter hours. Summer for the gardens and the festival programme.',
  stay: 'Two and a half hours.',
  move: 'Train to Arc-et-Senans, which stops beside the gate, from Besançon or Dole.',
  eat: 'A restaurant on site. Salins-les-Bains for more.'
},

'BFC-noyers-sur-serein': {
  intro: [
    'Noyers-sur-Serein is a village of around six hundred people inside a loop of the Serein, enclosed by a thirteenth-century wall with sixteen towers of the original twenty-three surviving, and it is among the least altered medieval villages in Burgundy.',
    'It was a significant place in the fourteenth and fifteenth centuries, with a castle and a mint, and then it stopped: the castle was demolished in 1599 on Henri IV’s orders and the village never recovered its position, which is why around eighty of its buildings are listed and almost nothing has been built since.',
    'The houses are timber-framed with carved posts, there are arcaded squares with stone pillars, and the whole thing takes half an hour to walk round. Chablis is twenty minutes north, the Abbaye de Fontenay forty minutes east, and the village itself has an unexpectedly good naive art museum.'
  ],
  see: [
    { n: 'The ramparts',
      d: 'Sixteen of the original twenty-three towers, with a riverside walk round the outside of the loop.' },
    { n: 'The timber-framed houses',
      d: 'Around eighty listed buildings with carved corner posts, most of them fifteenth and sixteenth century.' },
    { n: 'The arcaded squares',
      d: 'Place de l’Hôtel de Ville and Place du Marché au Blé, with stone arcades on both.' },
    { n: 'Musée des Arts Naïfs',
      d: 'In the old college, with a large naive and popular art collection, which is a genuine surprise here.' },
    { n: 'The castle site',
      d: 'On the hill above, demolished in 1599, with a path up and the village laid out below.' },
    { n: 'Chablis',
      d: 'Twenty minutes north, with the grand cru slope above the town and growers open for tasting.' }
  ],
  when: 'April to October. The village is very quiet and much is closed in winter.',
  stay: 'Two hours.',
  move: 'By car from Avallon or Chablis, twenty-five minutes. There is no useful public transport.',
  eat: 'Two or three restaurants in the village. Chablis for the wine and more choice.'
},

'GES-colmar': {
  intro: [
    'Colmar came through both world wars essentially undamaged, which in Alsace is remarkable, and its old town is a dense set of timber-framed houses in ochre, blue, pink and green along a canal quarter called La Petite Venise, where the market gardeners used to bring produce in by flat-bottomed boat.',
    'The reason to come, beyond the streets, is the Isenheim Altarpiece in the Musée Unterlinden. Painted by Matthias Grünewald between 1512 and 1516 for a monastery hospital treating ergotism, it shows a crucified Christ covered in the lesions of that disease, which was shown to patients as consolation. It is among the most disturbing and most important paintings in Europe.',
    'Colmar is also the birthplace of Auguste Bartholdi, who designed the Statue of Liberty, and there is a museum in his house plus a replica at the northern entrance to the city. The Christmas markets, of which there are six, are among the most visited in France.'
  ],
  see: [
    { n: 'The Isenheim Altarpiece',
      d: 'Grünewald, 1512 to 1516, with a Christ marked by the disease its hospital patients had, in the Musée Unterlinden.' },
    { n: 'La Petite Venise',
      d: 'The canal quarter with timber-framed houses on the water and flat-bottomed boat trips through it.' },
    { n: 'La Maison Pfister',
      d: 'From 1537, with a painted facade, an oriel and a wooden gallery, and the best house in the city.' },
    { n: 'Musée Bartholdi',
      d: 'In his birthplace, on the Statue of Liberty and the Lion of Belfort, with the working models.' },
    { n: 'The Quartier des Tanneurs',
      d: 'Tall narrow houses with open top floors where hides were dried, restored in the 1970s.' },
    { n: 'The Christmas markets',
      d: 'Six of them through the city from late November to late December, which fill every hotel in Alsace.' }
  ],
  when: 'April to June and September to October. Late November to December for the markets, booked far ahead.',
  stay: 'Two nights.',
  move: 'Two and three quarter hours by TGV from Paris Gare de l’Est.',
  eat: 'Choucroute, baeckeoffe, flammekueche, Munster cheese and the Alsace whites. The winstubs in the old town.'
},

'GES-reims': {
  intro: [
    'Reims cathedral is where the kings of France were crowned, thirty-three of them between 1027 and 1825, because Clovis was baptised on the site around 496 and the Capetians built their legitimacy on that. Joan of Arc brought Charles VII here in July 1429 for exactly that reason.',
    'The building of 1211 to 1275 is the high point of French Gothic sculpture, with around two thousand three hundred statues on it, including the Smiling Angel on the north portal, which lost its head to a shell in 1914 and was reattached. The cathedral was burned out by German shelling and rebuilt between the wars with American money.',
    'The other business is champagne. Reims has the largest houses, with cellars in Roman chalk quarries called crayères under the Butte Saint-Nicaise, and Veuve Clicquot, Taittinger, Pommery, Ruinart and Mumm all run tours in them. Ruinart, founded 1729, is the oldest house in the region.'
  ],
  see: [
    { n: 'The cathedral',
      d: 'Thirty-three coronations, two thousand three hundred statues, and Chagall windows in the axial chapel.' },
    { n: 'The Smiling Angel',
      d: 'On the north portal, beheaded by a shell in 1914 and reattached, which became a symbol of the war damage.' },
    { n: 'The champagne crayères',
      d: 'Roman chalk quarries used as cellars, which Taittinger, Ruinart and Pommery show on their tours.' },
    { n: 'Palais du Tau',
      d: 'The archbishop’s palace beside the cathedral, with the coronation regalia and the original statuary.' },
    { n: 'Basilique Saint-Remi',
      d: 'Eleventh century, holding the tomb of the bishop who baptised Clovis, and larger than it looks from outside.' },
    { n: 'Le Musée de la Reddition',
      d: 'The schoolroom where the German surrender was signed on 7 May 1945, preserved with the maps on the walls.' }
  ],
  when: 'Year round. Book champagne house tours ahead, particularly in September during the harvest.',
  stay: 'Two nights.',
  move: 'Forty-five minutes by TGV from Paris Gare de l’Est.',
  eat: 'Biscuits roses, jambon de Reims, Chaource cheese and a great deal of champagne by the glass.'
},

'GES-alsace-wine-route': {
  intro: [
    'The Route des Vins d’Alsace runs a hundred and seventy kilometres from Marlenheim to Thann along the lower slopes of the Vosges, through around a hundred and twenty villages, and it is the oldest signed wine route in France, established in 1953.',
    'Alsace is unusual in France in labelling by grape rather than by place: Riesling, Gewurztraminer, Pinot Gris, Muscat, Sylvaner and Pinot Blanc, with fifty-one grands crus identified by site. Almost all of it is white, and the late-harvest vendanges tardives and selection de grains nobles are among the great sweet wines of the world.',
    'The villages are the attraction as much as the wine: timber-framed, flower-covered, walled, with storks nesting on the roofs since a reintroduction programme brought the population back from near-extinction in the 1970s. Riquewihr, Eguisheim, Kaysersberg, Hunawihr and Ribeauvillé are the best of them.'
  ],
  see: [
    { n: 'The grand cru slopes',
      d: 'Fifty-one named sites on the Vosges foothills, with the Rangen at Thann the steepest and most volcanic.' },
    { n: 'The villages',
      d: 'Riquewihr, Eguisheim, Kaysersberg, Hunawihr and Ribeauvillé, all within twenty kilometres of each other.' },
    { n: 'The storks',
      d: 'Nesting on roofs and church towers, back from near-extinction after a 1970s reintroduction.' },
    { n: 'The cellars',
      d: 'Several hundred growers open for tasting, most without appointment, which is unusual in French wine regions.' },
    { n: 'The cycle route',
      d: 'Marked along the whole length, mostly on small roads and paths between the vines.' },
    { n: 'The harvest',
      d: 'September and October, with the vendanges tardives picked into November or December in some years.' }
  ],
  when: 'May to October, with September and October for the harvest. December for the Christmas markets in the villages.',
  stay: 'Three nights, based at Colmar or Riquewihr.',
  move: 'By car or bicycle. Trains run to Colmar, Sélestat and Obernai on the route.',
  eat: 'Tarte flambée, choucroute, coq au Riesling, Munster and the Alsace charcuterie. Winstubs in every village.'
},

'GES-strasbourg': {
  intro: [
    'Strasbourg is the seat of the European Parliament, the Council of Europe and the European Court of Human Rights, which is a consequence of its history: the city changed between France and Germany four times between 1870 and 1945, and putting the European institutions here was a deliberate statement.',
    'The Grande Île, the island formed by the Ill, is a UNESCO site, with the cathedral at its centre: a hundred and forty-two metres, built from 1176 to 1439, with a single completed tower that was the tallest building in the world until 1874, and an astronomical clock whose apostle procession runs at half past twelve each day.',
    'La Petite France, the old tanners’ and millers’ quarter, has the timber houses on the canals, and the Neustadt, built by the Germans after 1871 as a showpiece imperial quarter, was added to the UNESCO listing in 2017 as the other half of the city’s story.'
  ],
  see: [
    { n: 'The cathedral',
      d: 'A hundred and forty-two metres in pink Vosges sandstone, with one tower, climbable, and a carved west front.' },
    { n: 'The astronomical clock',
      d: 'With an apostle procession at half past twelve daily, which draws a crowd and needs a separate ticket.' },
    { n: 'La Petite France',
      d: 'The tanners’ quarter on the canals, with timber houses and the Ponts Couverts and Barrage Vauban beyond.' },
    { n: 'The Neustadt',
      d: 'The German imperial quarter of 1871 to 1918, UNESCO-listed since 2017, which is the other half of the city.' },
    { n: 'Musée Alsacien',
      d: 'On Alsatian domestic life, in three linked old houses, which is better than that description suggests.' },
    { n: 'The Christmas market',
      d: 'Running since 1570, the oldest in France, across a dozen squares from late November.' }
  ],
  when: 'April to June and September to October. Late November to December for the Christkindelsmärik.',
  stay: 'Three nights.',
  move: 'An hour and three quarters by TGV from Paris. Trams through the city.',
  eat: 'Choucroute garnie, baeckeoffe, flammekueche, tarte à l’oignon and Munster. The winstubs in the old town.'
},

'GES-epernay': {
  intro: [
    'Épernay has the Avenue de Champagne, a street with around a hundred and ten kilometres of cellars underneath it holding some two hundred million bottles, which is why it has been called the most drinkable address in the world. Moët et Chandon, Perrier-Jouët, Pol Roger, Mercier and de Castellane are all on it.',
    'It is the working capital of champagne, as against Reims which is the ceremonial one, and it sits at the junction of the three main growing areas: the Côte des Blancs to the south, which is chardonnay, the Montagne de Reims to the north, which is pinot noir, and the Vallée de la Marne to the west, which is pinot meunier.',
    'The Mercier cellars are visited on a small train through eighteen kilometres of gallery, and de Castellane has a tower you can climb. Hautvillers, where Dom Pérignon was cellarer and is buried, is five minutes north, and the Côte des Blancs grand cru villages are fifteen minutes south.'
  ],
  see: [
    { n: 'L’Avenue de Champagne',
      d: 'A hundred and ten kilometres of cellars under one street, with the major houses along it.' },
    { n: 'The Mercier cellars',
      d: 'Eighteen kilometres of gallery visited on a small train, which is the most entertaining of the tours.' },
    { n: 'Hautvillers',
      d: 'Five minutes north: the abbey where Dom Pérignon was cellarer, with his grave in the church.' },
    { n: 'The Côte des Blancs',
      d: 'Avize, Cramant, Le Mesnil and Oger, the chardonnay grand crus, fifteen minutes south.' },
    { n: 'Moët et Chandon',
      d: 'The largest house, with twenty-eight kilometres of cellars and the most polished of the visits.' },
    { n: 'The growers',
      d: 'Several hundred small récoltant-manipulants in the villages, which is where the interesting champagne is now.' }
  ],
  when: 'April to October. September for the harvest, when the villages are at work.',
  stay: 'Two nights.',
  move: 'An hour and a quarter by train from Paris Gare de l’Est.',
  eat: 'Champagne by the glass everywhere, with ratafia, Chaource and the Marne river fish.'
},

'GES-riquewihr': {
  intro: [
    'Riquewihr is a walled village on the Alsace wine route with its sixteenth-century ramparts intact, a single main street climbing to the Dolder gate tower of 1291, and timber-framed houses in ochre, blue and pink with vines coming right up to the walls on both sides.',
    'It survived the war untouched because the German retreat in 1944 went round it, and it has around sixty listed buildings. The Hansi museum, devoted to the illustrator Jean-Jacques Waltz who drew the Alsace of folk costume and storks for a French audience during the German annexation, is here, and his work is a large part of why the region is pictured as it is.',
    'It is also a serious wine village with two grands crus, Schoenenbourg and Sporen, and Hugel and Dopff have been making wine here for generations. And it is extremely busy: around two million visitors a year through a village of eleven hundred people, on one street.'
  ],
  see: [
    { n: 'Le Dolder',
      d: 'The 1291 gate tower at the top of the street, climbable, with a local history museum on its floors.' },
    { n: 'The main street',
      d: 'Timber-framed houses with carved beams and painted facades climbing from the gate to the tower.' },
    { n: 'The ramparts and vines',
      d: 'The sixteenth-century walls with vineyard pressing right up to them on both sides.' },
    { n: 'Musée Hansi',
      d: 'On Jean-Jacques Waltz, whose illustrations largely created the popular image of Alsace.' },
    { n: 'The grands crus',
      d: 'Schoenenbourg and Sporen on the slopes above, with Hugel and Dopff tasting rooms in the village.' },
    { n: 'The timing',
      d: 'Before ten or after six. Two million visitors a year pass down one street, and it shows.' }
  ],
  when: 'May to October, early or late in the day. December for the Christmas market.',
  stay: 'Three hours, or a night to have the street empty.',
  move: 'By car from Colmar, twenty minutes. Buses from Colmar in season.',
  eat: 'Winstubs on the main street, which are busy and fine. Alsace wine by the glass everywhere.'
},

'GES-verdun': {
  intro: [
    'The battle of Verdun ran from February to December 1916 over around twenty square kilometres, and it produced somewhere between seven hundred thousand and nine hundred thousand casualties on both sides. The German plan was explicitly to bleed the French army white at a point they would not abandon for reasons of prestige.',
    'The ground is still deformed. The Zone Rouge round the battlefield was declared unfit for human habitation and nine villages were never rebuilt; Fleury-devant-Douaumont changed hands sixteen times and exists now only as a set of markers in woodland showing where each house stood.',
    'The Ossuaire de Douaumont holds the remains of around a hundred and thirty thousand unidentified men of both armies, visible through windows at ground level, with a cemetery of sixteen thousand graves in front of it. Fort Douaumont and Fort Vaux can both be walked through.'
  ],
  see: [
    { n: 'L’Ossuaire de Douaumont',
      d: 'The remains of around a hundred and thirty thousand unidentified men of both armies, visible through ground-level windows.' },
    { n: 'Fort Douaumont',
      d: 'Walked through, cold and dripping, with the sealed casemate where over six hundred German soldiers died in an explosion.' },
    { n: 'Fleury-devant-Douaumont',
      d: 'A village that changed hands sixteen times and was never rebuilt, now markers in woodland.' },
    { n: 'Le Mémorial de Verdun',
      d: 'Rebuilt in 2016, on the battle from both sides, which is among the best war museums in Europe.' },
    { n: 'La Tranchée des Baïonnettes',
      d: 'Where a trench was buried with its occupants and their bayonets reportedly left protruding.' },
    { n: 'The ground',
      d: 'Shell craters in continuous overlapping sequence under beech woodland, which is the most eloquent part of the site.' }
  ],
  when: 'April to October. The forts are cold in any season; take a jacket.',
  stay: 'A full day.',
  move: 'By car from Verdun, which is an hour and a half from Paris by TGV to Meuse station then a shuttle.',
  eat: 'Verdun town. Nothing substantial on the battlefield.'
},

'GES-haut-koenigsbourg': {
  intro: [
    'The Château du Haut-Kœnigsbourg stands at seven hundred and fifty-seven metres on a spur of the Vosges with the whole Alsace plain, the Black Forest and the Alps visible from the keep, which is why there has been a castle on the site since the twelfth century.',
    'It was burned by the Swedes in 1633, left as a ruin for two and a half centuries, and then given to Kaiser Wilhelm II by the town of Sélestat in 1899. He rebuilt it between 1900 and 1908 as a monument to German presence in Alsace, which was its political purpose, and it was ceded to France in 1919.',
    'The restoration by Bodo Ebhardt is therefore a 1900s idea of a medieval castle, with painted interiors, a great hall, a weapons room and a keep, and it has been argued about ever since. Renoir filmed La Grande Illusion here in 1937. It receives over five hundred thousand visitors a year.'
  ],
  see: [
    { n: 'The keep and terrace',
      d: 'Seven hundred and fifty-seven metres, with the Alsace plain, the Black Forest and on clear days the Alps.' },
    { n: 'The restored interiors',
      d: 'Painted halls, a weapons room and furnishings from the 1900s reconstruction rather than the Middle Ages.' },
    { n: 'The restoration argument',
      d: 'What Ebhardt built in 1900 against what the ruin was, which the castle now explains rather than hides.' },
    { n: 'The imperial symbolism',
      d: 'Wilhelm II’s inscriptions and eagles, left in place, which are the point of the whole rebuilding.' },
    { n: 'La Grande Illusion',
      d: 'Renoir filmed here in 1937, which the castle notes and which gives the interiors a second association.' },
    { n: 'The Volerie des Aigles',
      d: 'A raptor display in the ruined castle of Kintzheim below, which is a good addition for families.' }
  ],
  when: 'Year round. Clear days for the view. Summer afternoons are extremely busy.',
  stay: 'Two hours.',
  move: 'By car from Sélestat, twenty minutes. A shuttle runs from Sélestat station in season.',
  eat: 'A restaurant at the castle. Kintzheim and Saint-Hippolyte below for better.'
},

'GES-eguisheim': {
  intro: [
    'Eguisheim is built in concentric rings round the site of an octagonal castle, which gives it a street plan unlike any other village in Alsace: three circular lanes inside the ramparts, with the houses facing outwards and the vines pressing against the walls.',
    'It is held to be the birthplace of Pope Leo IX, born there in 1002, and the chapel in the central square is built over the site. The village is also one of the oldest wine villages in Alsace, with records of viticulture from the eighth century, and has two grands crus on the hills above, Eichberg and Pfersigberg.',
    'Above it stand the Trois Châteaux, three ruined keeps on one ridge, reached in forty minutes on foot through the vines, which gives the best view of the circular plan. The village was voted the favourite village of the French in 2013 and the visitor numbers have reflected that since.'
  ],
  see: [
    { n: 'The circular lanes',
      d: 'Three concentric streets inside the ramparts, which is a plan found nowhere else in Alsace.' },
    { n: 'The Trois Châteaux',
      d: 'Three ruined keeps on one ridge above the village, forty minutes up through the vines, with the best view.' },
    { n: 'The central square',
      d: 'With the Saint Leo chapel and fountain, on the site of the castle the village grew round.' },
    { n: 'The grands crus',
      d: 'Eichberg and Pfersigberg on the slopes, with growers in the village open for tasting.' },
    { n: 'The painted houses',
      d: 'Timber-framed in yellow, pink and blue with flowers on every balcony, which is what the village trades on.' },
    { n: 'The stork nests',
      d: 'On the roofs, part of the Alsace reintroduction, which are occupied from February.' }
  ],
  when: 'May to October, early or late. December for the Christmas market, which is one of the better small ones.',
  stay: 'Two hours.',
  move: 'By car from Colmar, ten minutes. Buses from Colmar.',
  eat: 'Winstubs in the village and tasting rooms on the main lanes.'
},

'GES-nancy': {
  intro: [
    'The Place Stanislas at Nancy is among the finest eighteenth-century squares in Europe, laid out between 1752 and 1755 by Emmanuel Héré for Stanisław Leszczyński, the deposed king of Poland who was given Lorraine as a consolation and spent thirty years improving it.',
    'It is one hundred and twenty-five by one hundred metres, closed by the town hall and three palaces, with gilded wrought-iron gates and screens by Jean Lamour at the corners, and it links through a triumphal arch and a tree-lined place to the older ducal city. The whole ensemble is UNESCO-listed.',
    'Nancy was also a centre of art nouveau. The École de Nancy, around Émile Gallé, Louis Majorelle and the Daum glassworks, produced furniture, glass and ironwork from the 1890s, and the Musée de l’École de Nancy and the Villa Majorelle hold the best of it. Daum still operates.'
  ],
  see: [
    { n: 'Place Stanislas',
      d: 'A hundred and twenty-five by a hundred metres of 1750s architecture with gilded Lamour ironwork at the corners.' },
    { n: 'Musée de l’École de Nancy',
      d: 'In a collector’s villa, with Gallé glass, Majorelle furniture and Daum, arranged as interiors.' },
    { n: 'La Villa Majorelle',
      d: 'Majorelle’s own house of 1901, restored and reopened in 2020, which is the best art nouveau building in France.' },
    { n: 'Le Palais des Ducs de Lorraine',
      d: 'In the old city, with the Porterie doorway and the Lorraine history museum.' },
    { n: 'La Pépinière',
      d: 'The park behind the square, laid out on the old ramparts, with a Rodin among the trees.' },
    { n: 'The Daum collection',
      d: 'In the Musée des Beaux-Arts basement, with around three hundred pieces in the old fortification vaults.' }
  ],
  when: 'Year round. The summer evening projections on the Place Stanislas run in July and August.',
  stay: 'Two nights.',
  move: 'An hour and a half by TGV from Paris Gare de l’Est.',
  eat: 'Quiche lorraine, macarons de Nancy, bergamotes and the mirabelle plum in everything, including the eau de vie.'
},

'GES-ballons-des-vosges': {
  intro: [
    'The Ballons des Vosges are the rounded summits at the southern end of the Vosges, the highest being the Grand Ballon at one thousand four hundred and twenty-four metres, and the regional park round them covers around three thousand square kilometres on both the Alsace and Lorraine sides.',
    'The Route des Crêtes was built along the ridge during the First World War as a military supply road, which is why it runs where it does, and it gives seventy-seven kilometres of driving along the top with the Alsace plain on one side and the Lorraine plateau on the other, and the Alps visible on clear days.',
    'The high ground has chaumes, which are summit grasslands grazed since the Middle Ages and maintained by it, with marcaireries, the farm inns that make Munster cheese and serve the repas marcaire. The Hartmannswillerkopf below the Grand Ballon is a First World War battlefield where around thirty thousand men died.'
  ],
  see: [
    { n: 'La Route des Crêtes',
      d: 'Seventy-seven kilometres along the ridge, built as a wartime supply road, with both plains visible.' },
    { n: 'Le Grand Ballon',
      d: 'One thousand four hundred and twenty-four metres, a short walk from the road, with the Alps on clear days.' },
    { n: 'Le Hartmannswillerkopf',
      d: 'A First World War battlefield with around thirty thousand dead, with trenches, a crypt and a new museum.' },
    { n: 'The marcaireries',
      d: 'Farm inns on the chaumes making Munster and serving the repas marcaire, which is the thing to eat up here.' },
    { n: 'Lac Blanc and Lac Noir',
      d: 'Glacial lakes below the ridge, with walks between them and a climbing crag above.' },
    { n: 'The skiing',
      d: 'Modest but real at Le Markstein and La Bresse, with Nordic trails along the chaumes.' }
  ],
  when: 'June to October for the ridge road, which closes in snow. Winter for the Nordic skiing.',
  stay: 'Two nights.',
  move: 'By car. The Route des Crêtes is reached from Colmar, Munster or Thann.',
  eat: 'Repas marcaire at a farm inn: tourte, roigabrageldi potatoes, Munster and a bilberry tart.'
},

'GES-metz': {
  intro: [
    'Metz has the largest expanse of stained glass of any cathedral in the world, around six thousand five hundred square metres, from the thirteenth century through to windows by Chagall in the 1960s, which has earned the building the name of the Good Lord’s lantern.',
    'The city was German from 1871 to 1918 and the imperial quarter round the station is the result: a railway station of 1908 in Rhenish Romanesque, built on thirty thousand piles because the ground was marsh, and designed so that twenty thousand troops could be moved through it in a day.',
    'The Centre Pompidou-Metz, opened in 2010 under a woven timber roof by Shigeru Ban and Jean de Gastines, was the first decentralised branch of a French national museum and shows work from the Pompidou collection. The old town has yellow Jaumont limestone, which gives the whole city a particular colour.'
  ],
  see: [
    { n: 'The cathedral glass',
      d: 'Around six thousand five hundred square metres, thirteenth century to Chagall, which is the largest set anywhere.' },
    { n: 'Le Centre Pompidou-Metz',
      d: 'Under a woven timber roof by Shigeru Ban, showing the national collection, opened in 2010.' },
    { n: 'The station',
      d: 'A 1908 imperial German building on thirty thousand piles, designed for moving twenty thousand troops a day.' },
    { n: 'Porte des Allemands',
      d: 'A thirteenth-century fortified bridge gate over the Seille, which is the best of the medieval defences.' },
    { n: 'Saint-Pierre-aux-Nonnains',
      d: 'Fourth century in part, among the oldest churches in France, now used for exhibitions.' },
    { n: 'The Jaumont stone',
      d: 'The yellow limestone the whole city is built from, which is why Metz is a different colour from anywhere else.' }
  ],
  when: 'Year round. A bright day for the cathedral glass.',
  stay: 'Two nights.',
  move: 'An hour and a half by TGV from Paris Gare de l’Est.',
  eat: 'Quiche lorraine, mirabelle, pâté lorrain and the Moselle wines, which are small in volume and good.'
},

'HDF-amiens': {
  intro: [
    'Amiens cathedral is the largest in France by internal volume, around two hundred thousand cubic metres, which is roughly twice Notre-Dame de Paris. It was built between 1220 and 1270, remarkably fast for the size, which is why it is stylistically coherent throughout.',
    'The west front carries around three thousand figures, including the Beau Dieu on the central pillar, and was the subject of Ruskin’s book The Bible of Amiens. Laser cleaning in the 1990s revealed that the whole front had been painted, and the polychromy is now projected back onto it on summer and Christmas evenings, which is the best thing in the city.',
    'Behind the cathedral the Hortillonnages are around three hundred hectares of market gardens on islands in the Somme marshes, worked since Roman times and reached only by flat-bottomed boat. Jules Verne lived in Amiens for the last thirty-four years of his life and his house is a museum.'
  ],
  see: [
    { n: 'The cathedral',
      d: 'The largest in France by volume, around two hundred thousand cubic metres, built in fifty years and coherent throughout.' },
    { n: 'The polychromy projection',
      d: 'The original paint colours thrown back onto the west front on summer and Christmas evenings, free, and remarkable.' },
    { n: 'The Hortillonnages',
      d: 'Three hundred hectares of market gardens on marsh islands, worked for two thousand years, visited by punt.' },
    { n: 'Maison de Jules Verne',
      d: 'Where he lived for thirty-four years and wrote most of his later work, with his study and the tower room.' },
    { n: 'The labyrinth',
      d: 'In the cathedral nave floor, octagonal, restored in 1894 to the thirteenth-century design.' },
    { n: 'Le Quartier Saint-Leu',
      d: 'The old canal quarter behind the cathedral, with low coloured houses and the student bars.' }
  ],
  when: 'April to October. Summer evenings for the facade projection, and the Christmas market is among the largest in the north.',
  stay: 'A night.',
  move: 'An hour and a quarter by train from Paris Gare du Nord.',
  eat: 'Ficelle picarde, pâté de canard d’Amiens, and the macarons. The Saint-Leu quarter.'
},

'HDF-baie-de-somme': {
  intro: [
    'The Baie de Somme is a seventy-square-kilometre estuary on the Channel coast where the river meets the sea across sand and salt marsh, and the tidal range uncovers a very large area twice a day. It is one of the major bird sites in Europe, with around three hundred and sixty species recorded.',
    'It also holds the largest colony of harbour seals in France, several hundred of them, which haul out on the sandbanks at low tide and can be watched from the shore at Le Hourdel with a telescope or on a guided walk across the sands. Grey seals are there too in smaller numbers.',
    'Round the bay are Saint-Valery-sur-Somme, a walled medieval town where William of Normandy’s fleet assembled in 1066, Le Crotoy on the north side, and the Marquenterre bird reserve. A steam railway of 1887 still runs between the three in season.'
  ],
  see: [
    { n: 'The seals',
      d: 'Several hundred harbour seals on the sandbanks at low tide, watched from Le Hourdel or on a guided sand walk.' },
    { n: 'Parc du Marquenterre',
      d: 'A two hundred hectare bird reserve with hides, which is the best birding in northern France.' },
    { n: 'Saint-Valery-sur-Somme',
      d: 'A walled town on the bay where William’s fleet assembled in 1066, with a medieval upper town.' },
    { n: 'The Chemin de Fer de la Baie',
      d: 'An 1887 steam railway running between Le Crotoy, Noyelles and Saint-Valery in season.' },
    { n: 'The sand crossing',
      d: 'Guided walks across the bay at low tide, which must be done with a guide because of the channels and the speed of the tide.' },
    { n: 'The salicorne',
      d: 'Samphire from the salt marsh, picked in summer, and the salt-marsh lamb that grazes it.' }
  ],
  when: 'April to October. Spring and autumn for migration. Check tide times for the seals and the crossings.',
  stay: 'Two nights.',
  move: 'Two hours by train from Paris to Noyelles, then the local line or a car.',
  eat: 'Salt-marsh lamb, samphire, and the bay shellfish. Saint-Valery and Le Crotoy both have good restaurants.'
},

'HDF-cote-dopale': {
  intro: [
    'The Côte d’Opale runs about a hundred and twenty kilometres from the Belgian border to the Baie de Somme, and its centre is the two capes: Cap Blanc-Nez, which is chalk and a hundred and thirty-four metres high, and Cap Gris-Nez, which is sandstone and clay and marks the narrowest point of the Channel at twenty-eight kilometres from England.',
    'On a clear day the white cliffs of Dover are plainly visible from both, and the shipping is: this is the busiest stretch of water in the world, with around four hundred vessels a day through the strait, tracked from the signal station at Gris-Nez.',
    'The coast is also heavily marked by the Atlantic Wall. The Batterie Todt at Audinghen has a four-hundred-and-six-millimetre gun casemate open as a museum, and La Coupole and the Blockhaus d’Éperlecques inland were built for the V-weapon programme and are now museums of it.'
  ],
  see: [
    { n: 'Cap Blanc-Nez',
      d: 'A hundred and thirty-four metres of chalk with Dover visible across twenty-eight kilometres on a clear day.' },
    { n: 'Cap Gris-Nez',
      d: 'The narrowest point of the Channel, with a lighthouse and the signal station tracking four hundred ships a day.' },
    { n: 'La Coupole',
      d: 'A five-metre-thick concrete dome built for V-2 launches, now a museum on the weapons and the occupation.' },
    { n: 'Batterie Todt',
      d: 'A four-hundred-and-six-millimetre gun casemate at Audinghen, with the gun in place, open as a museum.' },
    { n: 'The two capes site',
      d: 'A Grand Site de France, with cliff paths, dune and heath between the two headlands.' },
    { n: 'Wissant and Wimereux',
      d: 'Beach towns between the capes, with kitesurfing and belle époque villas respectively.' }
  ],
  when: 'April to October. A clear day for the English coast. The wind here is constant.',
  stay: 'Two nights.',
  move: 'An hour and a half by TGV from Paris to Calais, then a car. The coast road links everything.',
  eat: 'Boulogne is the largest fishing port in France: fish, moules, and the Maroilles cheese inland.'
},

'HDF-somme-battlefields': {
  intro: [
    'The Somme offensive opened on 1 July 1916 and ran to 18 November, over a front of about forty kilometres, and on the first day the British Army took around fifty-seven thousand casualties, nineteen thousand of them killed, which remains its worst single day.',
    'The landscape is rolling arable farmland and the sites are spread across it, which is why the Circuit du Souvenir, a signed route of about ninety kilometres, exists. What makes it legible are the places where the ground was left: the Lochnagar Crater, ninety metres across from a mine detonated at seven twenty-eight on the first morning, and Beaumont-Hamel, where the Newfoundland Regiment’s trenches are preserved in the chalk.',
    'The Thiepval Memorial carries the names of seventy-two thousand men whose bodies were never found, which is more than the whole of the British Army lost in the Second World War in western Europe. It is the largest British war memorial anywhere.'
  ],
  see: [
    { n: 'Thiepval Memorial',
      d: 'Seventy-two thousand names of men whose bodies were never recovered, with a visitor centre below it.' },
    { n: 'Beaumont-Hamel',
      d: 'The Newfoundland Memorial Park, with trenches preserved in the chalk and the Danger Tree still marked.' },
    { n: 'Lochnagar Crater',
      d: 'Ninety metres across and twenty-one deep, from a mine fired at seven twenty-eight on 1 July 1916, privately preserved.' },
    { n: 'Historial de la Grande Guerre',
      d: 'At Péronne, which covers the war from German, French and British perspectives in parallel.' },
    { n: 'Ulster Tower and Delville Wood',
      d: 'The Irish and South African memorials, each with a preserved piece of the ground they fought over.' },
    { n: 'The cemeteries',
      d: 'Around four hundred and ten Commonwealth cemeteries in the department, most of them small and in fields.' }
  ],
  when: 'April to October. 1 July for the commemorations at Thiepval and Lochnagar.',
  stay: 'Two days.',
  move: 'A car is essential. Albert is the base, two hours from Paris by train via Amiens.',
  eat: 'Albert and Péronne. Picard food: ficelle, potjevleesch and the local beers.'
},

'HDF-arras': {
  intro: [
    'Arras has two linked squares, the Grand’Place and the Place des Héros, surrounded by a hundred and fifty-five Flemish baroque houses on arcades, built in brick and stone to a regulated design between the seventeenth and eighteenth centuries. It is among the finest urban ensembles in northern Europe.',
    'Ninety per cent of the town was destroyed in the First World War, when it was a kilometre or two behind the British front line for four years, and the squares were rebuilt from the original plans in the 1920s. Under them are the boves, chalk quarry tunnels from the tenth century onwards, which were used as shelters and barracks.',
    'The Carrière Wellington is a section of those tunnels extended by New Zealand miners in 1916 to hold twenty-four thousand soldiers, who emerged from them into the Battle of Arras in April 1917. It is open as a museum and is the strongest thing to see here.'
  ],
  see: [
    { n: 'The two squares',
      d: 'A hundred and fifty-five Flemish baroque houses on arcades, rebuilt from the original plans after 1918.' },
    { n: 'La Carrière Wellington',
      d: 'Chalk tunnels extended by New Zealand miners to hold twenty-four thousand men before the 1917 battle.' },
    { n: 'The belfry',
      d: 'Seventy-five metres, UNESCO-listed with the Flemish belfries, with a lift and steps to the top.' },
    { n: 'Les Boves',
      d: 'Tenth-century chalk cellars under the squares, visited from the town hall.' },
    { n: 'Notre-Dame-de-Lorette',
      d: 'Twenty minutes away: the largest French military cemetery, with forty thousand graves and the Ring of Remembrance naming six hundred thousand dead of all sides.' },
    { n: 'The Saturday market',
      d: 'Across both squares, which is one of the largest in northern France.' }
  ],
  when: 'Year round. The Main Square Festival is in early July and the Christmas market fills the squares.',
  stay: 'A night.',
  move: 'Fifty minutes by TGV from Paris Gare du Nord.',
  eat: 'Andouillette d’Arras, Maroilles, carbonnade and the regional beers. The arcades round the squares.'
},

'HDF-lille': {
  intro: [
    'Lille was Flemish and then Spanish before it was French, taken by Louis XIV in 1667 and fortified by Vauban immediately after, and the architecture shows it: Flemish brick and stone gables in the Vieux-Lille, a Spanish-period Vieille Bourse of 1653, and a Vauban citadel still used by the army.',
    'It was an industrial city of textiles that lost that industry and remade itself on services and on being twenty minutes from Brussels and eighty minutes from London by train, which makes it the best-connected city in France after Paris.',
    'The Braderie on the first weekend of September is the largest flea market in Europe: around a hundred kilometres of stalls through the streets, two to three million visitors over two days, and the city eats moules-frites for the duration, with restaurants piling the empty shells outside to compete on volume.'
  ],
  see: [
    { n: 'La Braderie',
      d: 'First weekend of September, around a hundred kilometres of stalls, and the largest flea market in Europe.' },
    { n: 'Le Vieux-Lille',
      d: 'Flemish brick and stone gables along narrow streets, with the Rue de la Monnaie and the Rue Esquermoise.' },
    { n: 'Palais des Beaux-Arts',
      d: 'The second largest fine arts museum in France after the Louvre, with Goya, Rubens and a hall of relief maps of fortified cities.' },
    { n: 'La Piscine, Roubaix',
      d: 'Twenty minutes by metro: a 1930s art deco swimming pool converted into an art museum, which is exceptional.' },
    { n: 'La Vieille Bourse',
      d: 'Built in 1653 under Spanish rule, a courtyard of twenty-four houses, now booksellers and chess players.' },
    { n: 'The citadel',
      d: 'Vauban’s, still a working army base, with a park and a zoo round the outside and the walls walkable.' }
  ],
  when: 'Year round. The first weekend of September for the Braderie, with accommodation booked months ahead.',
  stay: 'Two nights.',
  move: 'An hour by TGV from Paris, eighty minutes from London by Eurostar, thirty-five minutes from Brussels.',
  eat: 'Moules-frites, carbonnade flamande, potjevleesch, Maroilles and the Flemish beers. The Vieux-Lille.'
},

'HDF-vimy-ridge': {
  intro: [
    'Vimy Ridge was taken by the Canadian Corps between 9 and 12 April 1917, in an attack that had failed repeatedly for the French and British before them, and it cost around three thousand six hundred Canadian lives. It was the first time all four Canadian divisions fought together and it is central to Canadian national memory.',
    'France granted Canada around a hundred hectares of the ridge in perpetuity in 1922, and the site is Canadian territory in effect: Canadian students guide the visits, and the land has never been cleared of ordnance, which is why sheep graze the fenced areas rather than people mowing them.',
    'The memorial by Walter Allward, finished in 1936, has two thirty-metre pylons and twenty allegorical figures, and carries the names of eleven thousand two hundred and eighty-five Canadians killed in France with no known grave. The preserved trenches and a section of the subway tunnels are open on a guided visit.'
  ],
  see: [
    { n: 'The Allward memorial',
      d: 'Two thirty-metre pylons and twenty figures, with the names of eleven thousand two hundred and eighty-five missing Canadians.' },
    { n: 'The preserved trenches',
      d: 'Canadian and German lines a few metres apart, consolidated in concrete sandbags, with the craters between.' },
    { n: 'The subway tunnel',
      d: 'A section of the Grange tunnel open on a guided visit, dug so that troops could reach the front line unseen.' },
    { n: 'The grazing sheep',
      d: 'On the fenced areas, because the ground still holds unexploded ordnance and cannot be worked.' },
    { n: 'The visitor centre',
      d: 'On the battle and the Canadian experience of the war, staffed by Canadian student guides.' },
    { n: 'The view',
      d: 'From the ridge over the Douai plain, which is the entire military reason the position mattered.' }
  ],
  when: 'April to October for the tunnel tours. 9 April for the commemoration.',
  stay: 'Two and a half hours.',
  move: 'By car from Arras, fifteen minutes.',
  eat: 'Nothing on site. Arras, or the village of Souchez nearby.'
},

'HDF-compiegne': {
  intro: [
    'The Château de Compiègne was one of three royal residences alongside Versailles and Fontainebleau, rebuilt by Louis XV and furnished by Napoleon I and then by Napoleon III, whose Second Empire interiors here are the most complete anywhere.',
    'Napoleon III and Eugénie held the Séries de Compiègne each autumn, house parties of around a hundred guests at a time for a week each, for which the whole court moved here, and the apartments are presented as they were for those. There is also a transport museum in the stables with a hundred and fifty vehicles.',
    'In the forest nearby, the armistice ending the First World War was signed in a railway carriage at five fifteen in the morning on 11 November 1918. Hitler had the carriage brought back to the same clearing in June 1940 to take the French surrender, then shipped it to Germany, where it was destroyed in 1945. A replica stands in the clearing.'
  ],
  see: [
    { n: 'The Second Empire apartments',
      d: 'The most complete set anywhere, furnished for the autumn house parties of Napoleon III and Eugénie.' },
    { n: 'La Clairière de l’Armistice',
      d: 'Where the 1918 armistice and the 1940 French surrender were both signed, with a replica carriage.' },
    { n: 'Le Musée de la Voiture',
      d: 'A hundred and fifty vehicles in the stables, from carriages to early motor cars, including a Panhard that crossed Africa.' },
    { n: 'The park and forest',
      d: 'Fourteen thousand hectares of forest with rides radiating from the château, walkable and cyclable.' },
    { n: 'Pierrefonds',
      d: 'Fifteen minutes away: a castle entirely reimagined by Viollet-le-Duc for Napoleon III, which is a nineteenth-century fantasy and spectacular.' },
    { n: 'The Joan of Arc connection',
      d: 'She was captured at Compiègne in May 1430, which the town marks with a statue and a small museum.' }
  ],
  when: 'Year round. Closed Tuesdays. 11 November for the armistice commemoration.',
  stay: 'Half a day, a full day with Pierrefonds.',
  move: 'Forty-five minutes by train from Paris Gare du Nord.',
  eat: 'The town centre near the château. This is Picardy: ficelle, duck and Maroilles.'
},

'HDF-nausicaa': {
  intro: [
    'Nausicaá at Boulogne-sur-Mer is the largest aquarium in Europe, with around sixty thousand animals in ten thousand cubic metres of water, and its scale comes from a 2018 extension built round a single tank of a hundred metres by thirty-five and five metres deep, holding ten thousand cubic metres.',
    'That tank represents the open Pacific off Baja California, with manta rays, sharks and schooling fish, and is viewed through a window of twenty metres by five, which is among the largest in the world, and through a walkthrough tunnel. It is genuinely overwhelming for the first few minutes.',
    'Boulogne is the largest fishing port in France, processing a good deal of the national catch, and the aquarium is also a serious institution on marine conservation and on fisheries, with a strong line on what sustainable eating actually means. The town above has a complete walled upper city and a Napoleonic column.'
  ],
  see: [
    { n: 'The high seas tank',
      d: 'Ten thousand cubic metres with manta rays and sharks, seen through a twenty by five metre window.' },
    { n: 'The tunnel',
      d: 'Through the big tank, which puts the rays directly overhead.' },
    { n: 'The Californian lagoon',
      d: 'With sea lions and a touch pool, which is what the aquarium was originally built round in 1991.' },
    { n: 'The fisheries displays',
      d: 'On the Boulogne fleet and on what sustainability means in practice, which is unusually direct for an aquarium.' },
    { n: 'The Ville Haute',
      d: 'Boulogne’s walled upper town, with a complete rampart circuit, a castle museum and a domed basilica.' },
    { n: 'La Colonne de la Grande Armée',
      d: 'Fifty-three metres outside town, where Napoleon massed his army for an invasion of England that never sailed.' }
  ],
  when: 'Year round. Avoid French school holidays if possible; it gets very busy.',
  stay: 'Four hours.',
  move: 'Two and a half hours by train from Paris to Boulogne-Ville, then a short bus or walk.',
  eat: 'Boulogne is the fishing port: the quayside fish stalls and the restaurants in the Ville Haute.'
},

'HDF-chantilly-senlis': {
  intro: [
    'Senlis is a small walled town north of Paris with a Gallo-Roman enceinte, parts of it still standing with sixteen of twenty-eight towers, and a cathedral of 1153 whose west portal with the Coronation of the Virgin was the model for the same subject at Chartres, Notre-Dame and Reims.',
    'It was a royal town. Hugh Capet was elected king here in 987, which began the dynasty that ran France for eight centuries, and the ruins of the royal castle stand beside the cathedral with a hunting museum in the priory next to them.',
    'The streets are cobbled, almost nothing has been built since the eighteenth century, and the whole centre takes an hour to walk. The Chantilly estate is ten minutes away, the Ermenonville forest and the Abbaye de Chaalis the other side, and Paris is fifty minutes by road.'
  ],
  see: [
    { n: 'The cathedral',
      d: 'From 1153, with a west portal Coronation of the Virgin that set the pattern for Chartres and Reims.' },
    { n: 'The Gallo-Roman walls',
      d: 'Sixteen of the original twenty-eight towers surviving, with the circuit partly walkable.' },
    { n: 'The royal castle ruins',
      d: 'Beside the cathedral, where Hugh Capet was elected in 987, with the Musée de la Vénerie in the priory.' },
    { n: 'The old streets',
      d: 'Cobbled, with almost nothing built since the eighteenth century, which is why period films are shot here.' },
    { n: 'L’Abbaye de Chaalis',
      d: 'Fifteen minutes away: a ruined Cistercian abbey with a Jacquemart-André collection and a rose garden.' },
    { n: 'The Ermenonville forest',
      d: 'Three thousand hectares with Rousseau’s first grave at the Désert de Retz and the Mer de Sable park.' }
  ],
  when: 'Year round. Spring and autumn are best for the forest.',
  stay: 'Three hours.',
  move: 'By car from Paris, fifty minutes, or train to Chantilly then a bus.',
  eat: 'The old town restaurants. Chantilly cream, which comes from ten minutes away.'
}
};

/* Look-up used by the place page. */
function frGuide(id){ return FR_GUIDE[id] || null; }
function frGuideCount(){ return Object.keys(FR_GUIDE).length; }
