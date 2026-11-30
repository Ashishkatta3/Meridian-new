/* ===========================================================
   FRANCE — regions and places

   Same packed-array shape as everything else in the atlas:

     id -> [ name, region, kind, lat, lon, prominence, land[], who[], flags[], blurb ]

   Its own namespace (FR_PLACES / frPlaceGet), so nothing here
   touches the US map, the US search index or the planner until
   the atlases are deliberately joined.

   France has thirteen metropolitan regions since the 2016 merger,
   and most of them are the right size for a heading. Three are
   not, so they are adjusted: Paris is pulled out of Île-de-France
   because nobody plans a trip to the region and means the city,
   Provence-Alpes-Côte d'Azur is split at the coast because
   Avignon and Antibes are different holidays, and the Loire
   châteaux are kept together as the circuit people drive rather
   than scattered across two administrative regions.

   Region codes are three letters and avoid every code already
   taken by the other countries in the atlas.

   The vocabulary is France's own, and it is mostly about
   categories the French state has defined and enforces. An AOC is
   a controlled designation of origin. A plus beau village is one
   of about one hundred and seventy-five on a list that a village
   can be struck off. A bastide is a planned medieval new town,
   usually thirteenth century, usually on a grid round a square.
   =========================================================== */

/* ---------- what a place IS, French edition ---------- */
const FR_KIND = {
  city:      'City',
  town:      'Town',
  village:   'Village',
  district:  'Quarter',
  chateau:   'Château',
  palace:    'Palace',
  cathedral: 'Cathedral',
  abbey:     'Abbey',
  church:    'Church',
  museum:    'Museum',
  gallery:   'Gallery',
  ruin:      'Ruins',
  prehistory:'Prehistoric site',
  fort:      'Fortress',
  battle:    'Battlefield',
  garden:    'Garden',
  vineyard:  'Vineyard',
  market:    'Market',
  mountain:  'Mountain',
  volcano:   'Volcano',
  glacier:   'Glacier',
  gorge:     'Gorge',
  cave:      'Cave',
  lake:      'Lake',
  river:     'River',
  marsh:     'Wetland',
  forest:    'Forest',
  beach:     'Beach',
  coast:     'Coast',
  island:    'Island',
  cliff:     'Cliff',
  np:        'National park',
  reserve:   'Regional park',
  spa:       'Spa town',
  ski:       'Ski resort',
  trek:      'Long-distance path',
  rural:     'Countryside',
  region:    'Region'
};

/* ---------- why you would go ---------- */
const FR_FLAG = {
  unesco:    ['UNESCO',           'On the World Heritage list'],
  chateau:   ['Château',          'A castle or a country house you go inside'],
  gothic:    ['Gothic',           'The thirteenth century, and it shows'],
  roman:     ['Roman',            'Gaul, and the stone is still standing'],
  medieval:  ['Medieval',         'A centre that predates the gunpowder age'],
  renaissance:['Renaissance',     'The sixteenth century, usually Italian-influenced'],
  prehistory:['Prehistoric',      'Painted caves, dolmens or standing stones'],
  beauvillage:['Plus beau village','On the official list of most beautiful villages'],
  bastide:   ['Bastide',          'A planned medieval new town on a grid'],
  art:       ['Art',              'A collection worth the trip'],
  museum:    ['Museum',           'A collection worth the trip on its own'],
  impressionist:['Impressionists','Painted here, and the light explains why'],
  modern:    ['Modern',           'Architecture and design from the last century'],
  wine:      ['Wine',             'An appellation, and somewhere to taste it'],
  champagne: ['Champagne',        'The region that may use the word'],
  cider:     ['Cider',            'Apples, calvados and the farms that make both'],
  food:      ['Food',             'Worth planning meals around'],
  market:    ['Market',           'A real one, where people shop'],
  cheese:    ['Cheese',           'A named one, made within sight of here'],
  seafood:   ['Seafood',          'Oysters, mussels or whatever came in this morning'],
  garden:    ['Gardens',          'The planting is the point'],
  beach:     ['Beach',            'Sand and swimming'],
  surf:      ['Surf',             'Real swell, and a break with a name'],
  sailing:   ['Sailing',          'A harbour and somewhere to go from it'],
  coastal:   ['Coastal',          'The sea is the whole point'],
  island:    ['Island',           'Reached by boat or a causeway'],
  cliff:     ['Cliffs',           'A vertical drop and a path along it'],
  hiking:    ['Hiking',           'Real walking, not a viewpoint car park'],
  climbing:  ['Climbing',         'Rock, or a serious alpine objective'],
  ski:       ['Skiing',           'Lift-served snow, with a season'],
  alpine:    ['Alpine',           'High mountains, and they behave like it'],
  glacier:   ['Glacier',          'Ice you can walk to or onto'],
  volcanic:  ['Volcanic',         'Extinct cones, and the shape of the land shows it'],
  gorge:     ['Gorge',            'Cut rock and a way through it'],
  cave:      ['Caves',            'Open to walk into'],
  cycling:   ['Cycling',          'A route, a col or a canal path'],
  kayak:     ['Paddling',         'A river worth getting on'],
  wildlife:  ['Wildlife',         'Animals are the draw'],
  birding:   ['Birds',            'Flamingos, raptors or a serious colony'],
  forest:    ['Forest',           'Old trees and paths through them'],
  lavender:  ['Lavender',         'Six weeks of it, and then it is cut'],
  spa:       ['Thermal spa',      'Water the state recognises as medicinal'],
  war:       ['Wartime',          'The two world wars, remembered or still visible'],
  pilgrim:   ['Pilgrimage',       'A route or a destination, usually Compostela'],
  historic:  ['Historic',         'A centre that has been kept'],
  nightlife: ['Nightlife',        'The evening is the reason'],
  film:      ['On film',          'You have already seen it on a screen'],
  train:     ['Train',            'A line worth riding for itself'],
  road:      ['Driving',          'The road is the reason'],
  park:      ['Protected',        'A national or regional park'],
  remote:    ['Remote',           'A long way from the next town'],
  crowds:    ['Go early',         'Busy enough that the hour matters'],
  rural:     ['Countryside',      'Fields, hedges and a long way between them'],
  family:    ['For children',     'Built with them in mind'],
  shopping:  ['Shopping',         'Worth the suitcase space'],
  darksky:   ['Dark skies',       'No light pollution to speak of'],
  tides:     ['Tidal',            'The tide changes what you can do and when'],
  palace:    ['Palace',           'Built for a court, and the scale shows it'],
  abbey:     ['Abbey',            'Monastic, and the buildings survive'],
  church:    ['Church',           'The building itself is the reason'],
  fort:      ['Fortress',         'Walls built to be attacked'],
  ruin:      ['Ruins',            'A site you walk around'],
  mountain:  ['Mountain',         'The height is the point'],
  river:     ['River',            'The way through, or the reason'],
  lake:      ['Lake',             'Water you can get out on'],
  falls:     ['Waterfall',        'A named fall, not a trickle'],
  crafts:    ['Crafts',           'Makers and their workshops']
};

/* ---------- regions ----------
   [ English name, French name, character, what it is ] */
const FR_REGIONS = {
  PAR: ['Paris', 'Paris', 'urban',
    'Two million people inside the ring road and twelve in the region, with more major museums in walking distance of each other than anywhere else on earth.'],
  IDF: ['Around Paris', 'Île-de-France', 'rural',
    'The day trips: Versailles, Fontainebleau, Chantilly and Vaux-le-Vicomte, plus Monet’s garden an hour west and the cathedral at Chartres.'],
  NOR: ['Normandy', 'Normandie', 'coastal',
    'The landing beaches, Mont-Saint-Michel on its tidal flat, the Bayeux tapestry, Rouen’s cathedral, cider, cream and the chalk cliffs at Étretat.'],
  BRE: ['Brittany', 'Bretagne', 'coastal',
    'Granite, a Celtic language still spoken, standing stones at Carnac older than the pyramids, walled ports and some of the biggest tides in Europe.'],
  LOI: ['The Loire Valley', 'Val de Loire', 'rural',
    'Three hundred châteaux along a river the kings used as a corridor, from the moated fantasy of Chenonceau to the four hundred and forty rooms of Chambord.'],
  PDL: ['Atlantic Loire', 'Pays de la Loire', 'coastal',
    'Nantes with its mechanical elephant, the salt marshes at Guérande, long flat beaches on the Vendée coast and the island of Noirmoutier.'],
  NAQ: ['Nouvelle-Aquitaine', 'Nouvelle-Aquitaine', 'rural',
    'Bordeaux and its vineyards, the painted caves and foie gras of the Dordogne, the dune at Pilat, Biarritz and the Basque country behind it.'],
  OCC: ['Occitanie', 'Occitanie', 'rural',
    'Carcassonne’s walls, the Canal du Midi, the Pyrenees, the gorges of the Tarn, and Toulouse in pink brick with a space museum on the edge.'],
  PRO: ['Provence', 'Provence', 'rural',
    'Roman theatres still in use, hill villages, lavender on the Valensole plateau for six weeks, Avignon, Aix, and the Camargue with its horses and flamingos.'],
  COT: ['Côte d’Azur', 'Côte d’Azur', 'coastal',
    'Nice, Cannes, Antibes and the corniches between them, with Matisse and Chagall museums, Monaco in the middle and the Mercantour behind.'],
  COR: ['Corsica', 'Corse', 'mountain',
    'A mountain range in the sea, with the hardest long-distance path in Europe down the spine of it and beaches on every side.'],
  AUR: ['Auvergne-Rhône-Alpes', 'Auvergne-Rhône-Alpes', 'mountain',
    'Mont Blanc and Chamonix, Annecy on its lake, Lyon with the best eating in France, and a chain of extinct volcanoes in the middle of the country.'],
  BFC: ['Burgundy & Franche-Comté', 'Bourgogne-Franche-Comté', 'rural',
    'The most expensive vineyards in the world on a single slope, Romanesque abbeys, a hospice with a glazed tile roof, and the Jura beyond.'],
  GES: ['Grand Est', 'Grand Est', 'rural',
    'Alsace with its timber villages and wine road, Strasbourg’s cathedral and parliament, the champagne cellars at Reims and Épernay, and Verdun.'],
  HDF: ['Hauts-de-France', 'Hauts-de-France', 'coastal',
    'The Somme battlefields and their cemeteries, the chalk cliffs of the Opal Coast, Lille’s Flemish centre and the belfries on the UNESCO list.']
};

/* ---------- places ---------- */
const FR_PLACES = {

  /* ===================== PARIS ===================== */
  'PAR-louvre': ['Musée du Louvre','PAR','museum',48.8606,2.3376,10,['urban'],['couple','family','solo'],['museum','art','crowds','historic','unesco'],
    'The largest art museum in the world, in a palace begun as a fortress in 1190, with thirty-five thousand objects shown and far more in store.'],
  'PAR-eiffel-tower': ['Tour Eiffel','PAR','district',48.8584,2.2945,10,['urban'],['couple','family','friends'],['historic','crowds','modern'],
    'Built for the 1889 exhibition and meant to come down in twenty years, kept because the army wanted the aerial, and repainted every seven.'],
  'PAR-notre-dame': ['Notre-Dame de Paris','PAR','cathedral',48.8530,2.3499,9,['urban'],['couple','family','solo'],['gothic','unesco','historic','crowds','church'],
    'Begun in 1163, gutted by fire in 2019 and reopened in December 2024, with the vaults rebuilt and the interior stone cleaned to a colour nobody alive had seen.'],
  'PAR-orsay': ['Musée d’Orsay','PAR','museum',48.8600,2.3266,9,['urban'],['couple','solo','family'],['museum','art','impressionist','historic'],
    'The world’s great impressionist collection in a railway station of 1900, with the original clock faces looking out over the Seine.'],
  'PAR-montmartre': ['Montmartre','PAR','district',48.8865,2.3406,9,['urban'],['couple','friends','solo'],['historic','art','nightlife','crowds','food'],
    'A village on a hill the city grew around, with a white basilica on top, a vineyard still harvested, and the last windmills in Paris.'],
  'PAR-marais': ['Le Marais','PAR','district',48.8570,2.3600,8,['urban'],['couple','friends','solo'],['historic','food','shopping','museum','nightlife','art'],
    'The aristocratic quarter the revolution left alone, now the best-preserved pre-Haussmann streets in the city, with the Place des Vosges at the heart.'],
  'PAR-sainte-chapelle': ['Sainte-Chapelle','PAR','church',48.8554,2.3450,9,['urban'],['couple','solo','family'],['gothic','historic','art','crowds','church'],
    'Built in seven years to hold the crown of thorns, with six hundred square metres of thirteenth-century glass and almost no wall between the windows.'],
  'PAR-musee-rodin': ['Musée Rodin','PAR','museum',48.8553,2.3158,7,['urban'],['couple','solo'],['art','museum','garden','historic'],
    'The hôtel Rodin rented and filled with his own work, with The Thinker and The Gates of Hell in a three-hectare garden behind it.'],
  'PAR-pere-lachaise': ['Père-Lachaise','PAR','district',48.8614,2.3933,7,['urban'],['solo','couple','friends'],['historic','art','crowds'],
    'The largest cemetery in the city and the most visited in the world, with Wilde, Chopin, Morrison and seventy thousand others under the plane trees.'],
  'PAR-pompidou': ['Centre Pompidou','PAR','gallery',48.8607,2.3522,8,['urban'],['couple','friends','solo'],['art','modern','museum','crowds'],
    'The pipes and escalators on the outside so the galleries inside are clear, holding the largest modern art collection in Europe. Closed for a long renovation.'],
  'PAR-seine-quays': ['The Seine quays','PAR','river',48.8566,2.3410,8,['urban','water'],['couple','friends','family'],['unesco','historic','nightlife','food'],
    'Ten kilometres of riverbank on the World Heritage list, with the bouquinistes’ green boxes, and summer evenings when the whole city sits on the stone.'],
  'PAR-latin-quarter': ['Quartier Latin','PAR','district',48.8490,2.3470,7,['urban'],['solo','couple','friends'],['historic','food','nightlife','museum'],
    'Students have been here since the twelfth century, which is why it is called Latin, with the Panthéon on the hill and the Luxembourg gardens beyond.'],
  'PAR-opera-garnier': ['Palais Garnier','PAR','palace',48.8720,2.3316,7,['urban'],['couple','family','solo'],['historic','art','museum'],
    'The 1875 opera house, all gold and red velvet, with a Chagall ceiling added in 1964 and a lake underneath that the fire brigade trains in.'],
  'PAR-sacre-coeur': ['Sacré-Cœur','PAR','church',48.8870,2.3430,7,['urban'],['family','couple','solo'],['historic','church','crowds'],
    'Travertine that whitens in the rain, finished in 1914 as penance for the Commune, with the highest point in the city and the dome above that.'],
  'PAR-musee-picasso': ['Musée Picasso','PAR','museum',48.8599,2.3626,6,['urban'],['couple','solo'],['art','museum','historic'],
    'Five thousand works Picasso kept himself, accepted by the state in lieu of death duties, in a seventeenth-century Marais mansion.'],
  'PAR-canal-saint-martin': ['Canal Saint-Martin','PAR','district',48.8710,2.3660,6,['urban','water'],['friends','couple','solo'],['nightlife','food','historic','modern'],
    'Iron footbridges and locks on a canal Napoleon ordered, now the stretch where Paris sits on the bank with a bottle on a warm evening.'],
  'PAR-bois-de-vincennes': ['Bois de Vincennes','PAR','forest',48.8283,2.4350,5,['urban','forest'],['family','couple','solo'],['park','forest','historic','family'],
    'The largest park in the city, with a medieval castle keep, a zoo, a lake and a Buddhist temple, which is more than it sounds.'],
  'PAR-catacombes': ['Catacombes de Paris','PAR','cave',48.8338,2.3324,6,['urban'],['friends','couple','solo'],['historic','cave','crowds','museum'],
    'Six million people’s bones stacked in old limestone quarries, moved there from the eighteenth century when the cemeteries overflowed into cellars.'],
  'PAR-musee-quai-branly': ['Musée du Quai Branly','PAR','museum',48.8610,2.2980,6,['urban'],['couple','solo','family'],['art','museum','modern','garden'],
    'Jean Nouvel’s building for the arts of Africa, Asia, Oceania and the Americas, with a living wall of fifteen thousand plants on the street front.'],
  'PAR-galeries-passages': ['The covered passages','PAR','district',48.8700,2.3420,5,['urban'],['couple','solo','friends'],['historic','shopping','food','art'],
    'Glass-roofed shopping arcades of the 1820s and 1830s, about twenty left of a hundred and fifty, with mosaic floors and shops that have not moved.'],

  /* ===================== AROUND PARIS ===================== */
  'IDF-versailles': ['Château de Versailles','IDF','palace',48.8049,2.1204,10,['rural'],['couple','family','friends'],['unesco','palace','chateau','garden','historic','crowds','art'],
    'Louis XIV moved the court here in 1682 to keep the nobility where he could see them, into two thousand rooms and eight hundred hectares of garden.'],
  'IDF-giverny': ['Giverny','IDF','garden',49.0756,1.5339,8,['rural'],['couple','family','solo'],['impressionist','garden','art','historic','crowds'],
    'Monet’s house and the water garden he dug and planted himself, with the lily pond and the Japanese bridge he painted some two hundred and fifty times.'],
  'IDF-chartres': ['Cathédrale de Chartres','IDF','cathedral',48.4475,1.4878,8,['rural'],['couple','solo','family'],['gothic','unesco','historic','church','art'],
    'The most complete medieval cathedral in France, with a hundred and seventy-two original windows in a blue nobody has reproduced and a labyrinth in the floor.'],
  'IDF-fontainebleau': ['Château de Fontainebleau','IDF','palace',48.4021,2.6999,7,['forest','rural'],['couple','family','solo'],['unesco','chateau','palace','forest','historic','art'],
    'Lived in by every French monarch for seven centuries, which is why it is a pile of styles rather than one, with a forest of climbing boulders around it.'],
  'IDF-vaux-le-vicomte': ['Vaux-le-Vicomte','IDF','chateau',48.5656,2.7140,7,['rural'],['couple','family'],['chateau','garden','historic','art'],
    'The house whose party in 1661 so annoyed Louis XIV that he jailed the owner and hired the same three men to build Versailles.'],
  'IDF-chantilly': ['Château de Chantilly','IDF','chateau',49.1939,2.4850,6,['rural','forest'],['couple','family','solo'],['chateau','art','garden','museum','historic'],
    'The second-best collection of old master paintings in France after the Louvre, with Le Nôtre gardens and the grandest stables ever built for horses.'],
  'IDF-provins': ['Provins','IDF','town',48.5600,3.2990,6,['rural'],['family','couple','solo'],['unesco','medieval','historic','family','rural'],
    'A fair town of the Champagne counts with its twelfth-century walls intact, underground galleries, and jousting through the summer.'],
  'IDF-auvers-sur-oise': ['Auvers-sur-Oise','IDF','village',49.0700,2.1700,6,['rural'],['couple','solo'],['impressionist','art','historic','rural'],
    'Van Gogh painted seventy-odd canvases here in seventy days and then shot himself in a wheatfield; the room he died in is kept empty.'],
  'IDF-rambouillet': ['Forêt de Rambouillet','IDF','forest',48.6400,1.8300,4,['forest','rural'],['family','couple','solo'],['forest','hiking','park','wildlife'],
    'Twenty thousand hectares of oak and beech west of the city, with a presidential château, a dairy built for Marie-Antoinette and deer in the rut in autumn.'],
  'IDF-disneyland-paris': ['Disneyland Paris','IDF','district',48.8722,2.7758,6,['rural'],['family','group'],['family','crowds','modern'],
    'The most visited theme park in Europe, half an hour from the city on the RER, which is either the point of the trip or something to be aware of.'],

  /* ===================== NORMANDY ===================== */
  'NOR-mont-saint-michel': ['Mont-Saint-Michel','NOR','abbey',48.6361,-1.5115,10,['water','island'],['couple','family','friends'],['unesco','abbey','medieval','tides','island','crowds','historic'],
    'An abbey on a rock in a bay with the fastest tides in Europe, which turn it into an island a few times a year and have drowned the unwary for centuries.'],
  'NOR-d-day-beaches': ['The D-Day beaches','NOR','coast',49.3400,-0.8500,9,['beach','water'],['family','couple','solo'],['war','historic','beach','museum','coastal'],
    'Eighty kilometres of coast from Utah to Sword, with the Mulberry harbour at Arromanches, the battery at Longues and the cemeteries behind.'],
  'NOR-bayeux': ['Bayeux','NOR','town',49.2764,-0.7024,8,['rural'],['couple','family','solo'],['medieval','museum','historic','gothic','war','food'],
    'The tapestry is seventy metres of embroidered propaganda from the 1070s, shown in a single curving room, and the town was the first liberated in 1944.'],
  'NOR-etretat': ['Étretat','NOR','cliff',49.7070,0.2050,8,['water'],['couple','family','friends'],['cliff','impressionist','hiking','coastal','crowds','beach'],
    'Three chalk arches and a needle that Monet painted over and over, with a clifftop path either side of a shingle beach.'],
  'NOR-rouen': ['Rouen','NOR','city',49.4431,1.0993,7,['urban','water'],['couple','solo','family'],['gothic','medieval','historic','impressionist','food','museum','church'],
    'Where Joan of Arc was burned in 1431, with half-timbered streets, a cathedral front Monet painted in thirty different lights and an astronomical clock.'],
  'NOR-honfleur': ['Honfleur','NOR','town',49.4190,0.2330,7,['water'],['couple','family','solo'],['impressionist','coastal','historic','food','seafood','art','crowds'],
    'A slate-fronted harbour where the Seine meets the sea, painted by Boudin and Monet, with the largest wooden church in France built by shipwrights.'],
  'NOR-deauville-trouville': ['Deauville & Trouville','NOR','town',49.3600,0.0750,6,['beach','water'],['couple','family','friends'],['beach','coastal','historic','seafood','film'],
    'Two resorts either side of a river mouth, one with the boardwalk and the parasols, the other with the fish market and the working boats.'],
  'NOR-cherbourg-cotentin': ['Cotentin peninsula','NOR','coast',49.5000,-1.5000,6,['water','rural'],['couple','solo','family'],['coastal','hiking','war','rural','cliff','remote'],
    'A granite peninsula sticking into the Channel, with the cliffs at Nez de Jobourg, the Cherbourg transatlantic terminal and some very empty beaches.'],
  'NOR-giverny-vernon': ['Château Gaillard','NOR','fort',49.2370,1.4030,5,['rural','water'],['couple','solo','family'],['medieval','historic','ruin','hiking','river'],
    'Richard the Lionheart built this above the Seine in two years in 1198, and Philippe Auguste took it in 1204, which lost the English Normandy.'],
  'NOR-camembert-pays-auge': ['Pays d’Auge','NOR','village',49.0500,0.1500,6,['rural'],['couple','family','solo'],['cheese','cider','rural','food','medieval','beauvillage'],
    'Timber-framed manor farms, apple orchards, four named cheeses including Camembert and Livarot, and a cider route between them.'],
  'NOR-falaise': ['Falaise','NOR','fort',48.8930,-0.1980,5,['rural'],['family','solo','couple'],['medieval','historic','war','chateau'],
    'William the Conqueror was born in this castle, and in August 1944 the town was destroyed closing the pocket that ended the Normandy campaign.'],

  /* ===================== BRITTANY ===================== */
  'BRE-carnac': ['Carnac','BRE','prehistory',47.5940,-3.0790,8,['water','rural'],['couple','family','solo'],['prehistory','historic','beach','coastal','rural'],
    'More than three thousand standing stones in rows several kilometres long, raised between 4500 and 3300 BC, which is older than Stonehenge or the pyramids.'],
  'BRE-saint-malo': ['Saint-Malo','BRE','town',48.6493,-2.0257,8,['water','beach'],['couple','family','friends'],['medieval','coastal','tides','beach','seafood','historic','war'],
    'A walled corsair port rebuilt stone by stone after 1944, with a tidal range of thirteen metres that uncovers islands you can walk to and then cannot.'],
  'BRE-pointe-du-raz': ['Pointe du Raz','BRE','cliff',48.0380,-4.7390,7,['water'],['couple','family','solo'],['cliff','coastal','hiking','park','remote'],
    'Seventy metres of granite at the western end of Brittany, with a lighthouse in a race of water offshore that has wrecked a great many ships.'],
  'BRE-dinan': ['Dinan','BRE','town',48.4550,-2.0470,7,['rural','water'],['couple','family','solo'],['medieval','historic','beauvillage','food','rural'],
    'Three kilometres of walls, a cobbled street of timber houses dropping to a river port, and a castle keep you can climb.'],
  'BRE-belle-ile': ['Belle-Île-en-Mer','BRE','island',47.3300,-3.1600,7,['island','water','beach'],['couple','family','friends'],['island','coastal','hiking','beach','cliff','sailing'],
    'The largest Breton island, an hour by ferry, with needles of rock on the wild side, sheltered beaches on the other and a citadel at the port.'],
  'BRE-quimper': ['Quimper','BRE','city',47.9960,-4.1020,6,['urban','water'],['couple','family','solo'],['gothic','historic','medieval','food','market','museum'],
    'The old capital of Cornouaille, with a cathedral whose nave bends, faience workshops since 1690 and the Breton festival in July.'],
  'BRE-cote-de-granit-rose': ['Côte de Granit Rose','BRE','coast',48.8300,-3.4900,7,['water','beach'],['couple','family','friends'],['coastal','hiking','beach','cliff','birding'],
    'Pink granite boulders the size of houses piled along the shore at Ploumanac’h, with a customs path running through them.'],
  'BRE-vannes-golfe': ['Golfe du Morbihan','BRE','coast',47.5800,-2.8300,7,['water','island'],['couple','family','friends'],['sailing','island','coastal','birding','prehistory','seafood'],
    'An inland sea with around forty islands in it, oyster beds, a walled town at Vannes and a cairn on Gavrinis older than the Egyptian pyramids.'],
  'BRE-brocéliande': ['Forêt de Brocéliande','BRE','forest',48.0200,-2.1700,5,['forest','rural'],['family','couple','friends'],['forest','historic','hiking','rural'],
    'Paimpont forest, which Arthurian tradition places Merlin’s tomb and the Fountain of Youth in, with signed walks to both.'],
  'BRE-concarneau': ['Concarneau','BRE','town',47.8720,-3.9200,6,['water','beach'],['family','couple','solo'],['medieval','seafood','coastal','historic','beach'],
    'A walled town on an island in the harbour, with one of the biggest fishing fleets in France landing tuna and langoustine beside it.'],
  'BRE-ouessant': ['Ouessant','BRE','island',48.4600,-5.0900,5,['island','water'],['solo','couple','friends'],['island','remote','cliff','coastal','hiking','birding'],
    'The westernmost point of France, two hours out, with five lighthouses, no trees to speak of and a shipping lane that has killed thousands.'],
  'BRE-locronan': ['Locronan','BRE','village',48.0970,-4.2090,6,['rural'],['couple','family','solo'],['beauvillage','medieval','historic','film','crafts'],
    'A granite square of sixteenth-century merchant houses built on sailcloth money, with no overhead wires, which is why films keep being shot here.'],

  /* ===================== THE LOIRE VALLEY ===================== */
  'LOI-chambord': ['Château de Chambord','LOI','chateau',47.6161,1.5170,9,['rural','forest'],['couple','family','friends'],['unesco','chateau','renaissance','historic','garden','crowds'],
    'Four hundred and forty rooms, three hundred and sixty-five chimneys and a double-helix staircase Leonardo may have had a hand in, built as a hunting lodge.'],
  'LOI-chenonceau': ['Château de Chenonceau','LOI','chateau',47.3249,1.0705,9,['rural','water'],['couple','family','solo'],['unesco','chateau','renaissance','garden','historic','crowds'],
    'Built across the Cher on arches, run by a succession of women, and used as a hospital in the first war and a crossing into the free zone in the second.'],
  'LOI-amboise': ['Amboise & Clos Lucé','LOI','chateau',47.4130,0.9850,8,['rural','water'],['couple','family','solo'],['chateau','renaissance','unesco','historic','museum'],
    'The royal château above the Loire, with Leonardo buried in its chapel and the manor he spent his last three years in a few hundred metres away.'],
  'LOI-villandry': ['Château de Villandry','LOI','garden',47.3400,0.5140,8,['rural'],['couple','family','solo'],['garden','chateau','unesco','renaissance','historic'],
    'Six formal gardens on three terraces, including an ornamental vegetable garden of nine squares replanted twice a year in a pattern.'],
  'LOI-tours': ['Tours','LOI','city',47.3941,0.6848,6,['urban','water'],['couple','family','solo'],['gothic','historic','food','market','museum','medieval'],
    'The valley’s capital, with a square of half-timbered houses, a cathedral of stained glass from four centuries and the best food market in the region.'],
  'LOI-azay-le-rideau': ['Azay-le-Rideau','LOI','chateau',47.2600,0.4670,7,['rural','water'],['couple','family','solo'],['chateau','renaissance','unesco','garden','historic'],
    'A small Renaissance house standing in its own reflection on an island in the Indre, built in ten years and confiscated before it was finished.'],
  'LOI-chinon': ['Chinon','LOI','town',47.1670,0.2410,6,['rural','water'],['couple','solo','family'],['medieval','wine','chateau','historic','food'],
    'Where Joan of Arc picked the disguised dauphin out of his own court in 1429, with a fortress above and a red wine appellation around it.'],
  'LOI-blois': ['Blois','LOI','chateau',47.5860,1.3310,6,['rural','water'],['couple','family','solo'],['chateau','renaissance','historic','museum','unesco'],
    'Four wings in four styles round one courtyard, with the spiral staircase of François I and the room where the Duke of Guise was murdered in 1588.'],
  'LOI-cheverny': ['Château de Cheverny','LOI','chateau',47.5000,1.4580,6,['rural'],['family','couple'],['chateau','historic','garden','family'],
    'Lived in by the same family since 1634 and barely altered, with a hunting pack of a hundred hounds, and the model for Hergé’s Marlinspike Hall.'],
  'LOI-fontevraud': ['Abbaye de Fontevraud','LOI','abbey',47.1820,0.0510,7,['rural'],['couple','solo','family'],['abbey','unesco','medieval','historic','art'],
    'The largest monastic city in Europe, ruled by abbesses, with Eleanor of Aquitaine, Henry II and Richard the Lionheart lying in painted effigy.'],
  'LOI-bourges': ['Bourges','LOI','cathedral',47.0820,2.3990,6,['urban'],['couple','solo','family'],['gothic','unesco','historic','medieval','church','garden'],
    'A cathedral with five portals and no transept, which makes the inside feel like one enormous space, plus the palace of Jacques Cœur beside it.'],
  'LOI-saumur': ['Saumur','LOI','town',47.2600,-0.0770,5,['rural','water'],['couple','family','solo'],['chateau','wine','unesco','historic','food'],
    'A white château over the river, the national riding school, sparkling wine in tuffeau caves and troglodyte villages cut into the same rock.'],
  'LOI-loches': ['Loches','LOI','town',47.1280,0.9960,5,['rural'],['couple','solo','family'],['medieval','chateau','historic','rural'],
    'A walled medieval town with one of the oldest stone keeps in Europe, from about 1035, and the cells Louis XI kept prisoners in for years.'],

  /* ===================== ATLANTIC LOIRE ===================== */
  'PDL-nantes': ['Nantes','PDL','city',47.2184,-1.5536,7,['urban','water'],['family','couple','friends'],['art','modern','museum','food','historic','family','nightlife'],
    'A twelve-metre mechanical elephant walks the old shipyards with passengers on its back, which tells you most of what you need to know about the city.'],
  'PDL-guerande': ['Guérande & the salt marshes','PDL','town',47.3280,-2.4290,7,['water','rural'],['couple','family','solo'],['medieval','coastal','historic','food','birding','rural'],
    'A walled town above two thousand hectares of salt pans worked by hand since the ninth century, with fleur de sel raked off the surface.'],
  'PDL-noirmoutier': ['Île de Noirmoutier','PDL','island',46.9900,-2.2500,6,['island','beach','water'],['family','couple','friends'],['island','beach','coastal','tides','seafood','cycling'],
    'Reached at low tide by the Passage du Gois, a four-kilometre causeway that the sea covers twice a day, with rescue towers along it.'],
  'PDL-les-sables-dolonne': ['Les Sables-d’Olonne','PDL','town',46.4970,-1.7830,5,['beach','water'],['family','couple','friends'],['beach','sailing','coastal','seafood'],
    'A curve of sand with a working fishing port behind it, and the start and finish of the Vendée Globe, the solo round-the-world race.'],
  'PDL-marais-poitevin': ['Marais Poitevin','PDL','marsh',46.3300,-0.7000,6,['water','rural'],['family','couple','solo'],['kayak','park','birding','rural','wildlife'],
    'Green Venice: eight hundred kilometres of canals under ash and poplar, punted flat-bottomed, with duckweed so thick the water looks like a lawn.'],
  'PDL-puy-du-fou': ['Puy du Fou','PDL','district',46.8900,-0.9300,7,['rural'],['family','group','couple'],['family','historic','crowds','modern'],
    'A historical show park with no rides, Roman chariot races in a real arena and a night spectacle with over a thousand performers.'],
  'PDL-le-mans': ['Le Mans','PDL','city',48.0060,0.1990,5,['urban'],['friends','family','solo'],['historic','medieval','museum','modern'],
    'The twenty-four hour race in June, and a Roman-walled old town on the hill that is among the best preserved in France and almost unvisited.'],
  'PDL-angers': ['Angers','PDL','chateau',47.4710,-0.5540,6,['urban','water'],['couple','family','solo'],['medieval','chateau','art','museum','historic'],
    'A black schist fortress of seventeen towers holding the Apocalypse Tapestry, a hundred metres of fourteenth-century weaving in a purpose-built gallery.'],
  'PDL-ile-dyeu': ['Île d’Yeu','PDL','island',46.7200,-2.3400,5,['island','water','beach'],['couple','family','friends'],['island','cycling','beach','coastal','hiking'],
    'An hour out from the Vendée, ten kilometres long, done entirely by bicycle, with a wild coast on one side and white beaches on the other.'],
  'PDL-saint-nazaire': ['Saint-Nazaire','PDL','town',47.2740,-2.2130,4,['water','urban'],['family','solo','couple'],['war','museum','historic','modern','coastal'],
    'The U-boat pens the RAF could not break, now walked through as a museum, beside the yard that built the France and the Queen Mary 2.'],

  /* ===================== NOUVELLE-AQUITAINE ===================== */
  'NAQ-bordeaux': ['Bordeaux','NAQ','city',44.8378,-0.5792,9,['urban','water'],['couple','friends','family'],['unesco','wine','food','historic','modern','museum','nightlife'],
    'Eighteenth-century limestone along a river bend, cleaned in the 2000s from black to honey, with the largest urban World Heritage area in the world.'],
  'NAQ-saint-emilion': ['Saint-Émilion','NAQ','village',44.8940,-0.1560,8,['rural'],['couple','friends','solo'],['unesco','wine','medieval','historic','food','cave'],
    'A limestone village over a church carved out of the rock in one piece, surrounded by some of the most expensive vineyards in the world.'],
  'NAQ-lascaux': ['Lascaux','NAQ','prehistory',45.0530,1.1750,9,['rural','forest'],['couple','family','solo'],['prehistory','unesco','historic','museum','cave','crowds'],
    'Seventeen thousand years of painted bulls, horses and deer, closed since 1963 because our breath was killing them, now shown as a millimetre-accurate copy.'],
  'NAQ-dune-du-pilat': ['Dune du Pilat','NAQ','coast',44.5880,-1.2140,8,['beach','water'],['family','couple','friends'],['beach','coastal','hiking','crowds','park'],
    'The tallest sand dune in Europe at about a hundred and six metres and moving inland by a few metres a year, swallowing the pines behind it.'],
  'NAQ-sarlat': ['Sarlat-la-Canéda','NAQ','town',44.8890,1.2170,8,['rural'],['couple','family','solo'],['medieval','historic','food','market','rural','crowds'],
    'The densest surviving medieval centre in France, in golden stone, with a Saturday market of walnuts, foie gras and truffles in season.'],
  'NAQ-biarritz': ['Biarritz','NAQ','town',43.4832,-1.5586,8,['beach','water'],['couple','friends','family'],['surf','beach','coastal','food','nightlife','historic'],
    'An imperial resort that became the birthplace of European surfing in 1957, with a rock chapel on a footbridge and very good Basque food.'],
  'NAQ-dordogne-valley': ['The Dordogne valley','NAQ','river',44.8300,1.2000,8,['rural','water'],['family','couple','friends'],['beauvillage','kayak','medieval','chateau','rural','food','prehistory'],
    'Cliff villages, castles facing each other across the river from the Hundred Years War, and canoes you paddle down past all of it.'],
  'NAQ-rocamadour': ['Rocamadour','NAQ','village',44.7990,1.6180,8,['rural','water'],['couple','family','solo'],['pilgrim','medieval','beauvillage','cliff','historic','crowds'],
    'A pilgrimage town built in stages up a cliff face, with two hundred and sixteen steps that the devout once climbed on their knees.'],
  'NAQ-saint-jean-de-luz': ['Saint-Jean-de-Luz','NAQ','town',43.3890,-1.6600,6,['beach','water'],['family','couple','solo'],['beach','seafood','historic','coastal','food'],
    'A sheltered Basque fishing town where Louis XIV married the Spanish infanta in 1660, with the best swimming beach on this coast.'],
  'NAQ-la-rochelle': ['La Rochelle','NAQ','city',46.1600,-1.1510,7,['water','urban'],['family','couple','friends'],['medieval','coastal','sailing','seafood','historic','museum','family'],
    'Three medieval towers guarding a harbour mouth, arcaded streets behind, the biggest aquarium in Europe and the yacht marina to match.'],
  'NAQ-ile-de-re': ['Île de Ré','NAQ','island',46.2000,-1.3800,7,['island','beach','water'],['family','couple','friends'],['island','cycling','beach','coastal','seafood','rural'],
    'White houses with green shutters and hollyhocks in the gutters, a hundred kilometres of cycle path, salt pans and oyster beds, over a bridge from La Rochelle.'],
  'NAQ-eyzies-vezere': ['Vézère valley caves','NAQ','prehistory',44.9360,1.0100,8,['rural','forest'],['couple','family','solo'],['prehistory','unesco','cave','museum','historic'],
    'Fifteen painted caves and twenty-five decorated shelters in one valley, including Font-de-Gaume, the last polychrome cave still open to the public.'],
  'NAQ-cognac': ['Cognac','NAQ','town',45.6950,-0.3290,5,['rural','water'],['couple','friends','solo'],['food','historic','rural','museum'],
    'Where the double distillation and the oak ageing happen, with the great houses offering tours and a black fungus staining every wall in town.'],
  'NAQ-poitiers-futuroscope': ['Poitiers','NAQ','city',46.5800,0.3400,5,['urban'],['family','couple','solo'],['medieval','historic','church','family','modern'],
    'A Romanesque church front covered in carving, one of the oldest Christian buildings in France beside it, and a 1980s screen-technology park outside.'],
  'NAQ-pyrenees-ossau': ['Vallée d’Ossau','NAQ','mountain',42.8500,-0.4300,6,['mountain','forest'],['friends','family','couple'],['hiking','alpine','park','wildlife','train','rural'],
    'A Béarn valley under the Pic du Midi d’Ossau, with a rack railway to a lake at two thousand metres and griffon vultures overhead.'],

  /* ===================== OCCITANIE ===================== */
  'OCC-carcassonne': ['Carcassonne','OCC','fort',43.2060,2.3640,9,['rural'],['family','couple','friends'],['unesco','medieval','fort','historic','crowds','film'],
    'Fifty-two towers and a double ring of walls, restored by Viollet-le-Duc in the nineteenth century with roofs the south of France had never seen.'],
  'OCC-pont-du-gard': ['Pont du Gard','OCC','ruin',43.9475,4.5353,9,['rural','water'],['family','couple','solo'],['roman','unesco','historic','river','kayak','crowds'],
    'A three-tier aqueduct bridge forty-nine metres high, built without mortar in the first century to carry water fifty kilometres to Nîmes.'],
  'OCC-gorges-du-tarn': ['Gorges du Tarn','OCC','gorge',44.3300,3.2500,8,['canyon','mountain','water'],['family','friends','couple'],['gorge','kayak','hiking','road','unesco','park','rural'],
    'Fifty kilometres of limestone canyon up to five hundred metres deep, with a road along the bottom, vultures reintroduced above and canoes on the river.'],
  'OCC-toulouse': ['Toulouse','OCC','city',43.6047,1.4442,7,['urban','water'],['friends','couple','family'],['historic','food','nightlife','museum','modern','market'],
    'The pink city, in brick because there is no stone, with the largest Romanesque church in Europe, a space museum and where Airbus is assembled.'],
  'OCC-canal-du-midi': ['Canal du Midi','OCC','river',43.3000,2.0000,7,['water','rural'],['couple','family','friends'],['unesco','cycling','kayak','historic','rural','road'],
    'Two hundred and forty kilometres from Toulouse to the Mediterranean, dug in the 1660s, shaded by plane trees that disease is now forcing out.'],
  'OCC-nimes': ['Nîmes','OCC','city',43.8367,4.3601,7,['urban'],['couple','family','solo'],['roman','historic','museum','food','modern'],
    'The best preserved Roman amphitheatre anywhere, still used for concerts, and a temple so intact that Jefferson copied it for the Virginia capitol.'],
  'OCC-albi': ['Albi','OCC','city',43.9290,2.1480,7,['urban','water'],['couple','solo','family'],['unesco','gothic','art','museum','historic','medieval'],
    'A brick cathedral built like a fortress after the Cathar wars, with the largest Toulouse-Lautrec collection in the world in the bishop’s palace beside it.'],
  'OCC-collioure': ['Collioure','OCC','town',42.5250,3.0830,7,['water','beach'],['couple','friends','family'],['coastal','art','beach','food','wine','historic'],
    'Where Matisse and Derain invented Fauvism in 1905, with a bell tower that was a lighthouse, anchovies, and terraced vineyards behind.'],
  'OCC-cirque-de-gavarnie': ['Cirque de Gavarnie','OCC','mountain',42.6960,-0.0090,8,['mountain'],['friends','family','couple'],['unesco','hiking','alpine','park','remote'],
    'A glacial amphitheatre fourteen hundred metres high and three kilometres across, with the highest waterfall in France dropping into it.'],
  'OCC-montpellier': ['Montpellier','OCC','city',43.6108,3.8767,6,['urban'],['friends','couple','family'],['historic','nightlife','modern','food','museum'],
    'The oldest working medical school in the world, a medieval tangle of streets, and some very confident modern quarters built on the edge of them.'],
  'OCC-conques': ['Conques','OCC','abbey',44.5980,2.3980,7,['rural'],['couple','solo','family'],['unesco','pilgrim','beauvillage','medieval','abbey','art'],
    'A Romanesque abbey on the Compostela route with a tympanum of a hundred and twenty-four carved figures and a gold reliquary of Sainte Foy.'],
  'OCC-cathar-castles': ['The Cathar castles','OCC','fort',42.8700,2.4000,7,['mountain','rural'],['friends','couple','solo'],['medieval','fort','hiking','historic','remote','road'],
    'Montségur, Peyrepertuse, Quéribus and the rest, on limestone ridges in the Corbières, taken one by one in the crusade against the Cathars.'],
  'OCC-camargue': ['The Camargue','OCC','marsh',43.5200,4.4000,8,['water','rural','beach'],['family','couple','solo'],['birding','wildlife','park','rural','beach','darksky'],
    'The Rhône delta, with white horses, black bulls, twenty thousand flamingos and salt pans that turn pink, mostly in Provence but reached from here.'],
  'OCC-lourdes': ['Lourdes','OCC','church',43.0950,-0.0460,6,['mountain'],['family','solo','group'],['pilgrim','historic','church','crowds','mountain'],
    'Six million visitors a year to a grotto where a fourteen-year-old reported eighteen apparitions in 1858, which makes it second only to Rome.'],
  'OCC-saint-cirq-lapopie': ['Saint-Cirq-Lapopie','OCC','village',44.4650,1.6780,7,['rural','water'],['couple','solo','family'],['beauvillage','medieval','kayak','historic','rural'],
    'A village of thirteen listed buildings on a cliff a hundred metres above the Lot, which André Breton bought a house in and never left.'],

  /* ===================== PROVENCE ===================== */
  'PRO-avignon': ['Avignon','PRO','city',43.9493,4.8055,8,['urban','water'],['couple','family','solo'],['unesco','medieval','historic','palace','museum','food'],
    'Seven popes ruled from here between 1309 and 1377, from the largest Gothic palace in the world, inside four kilometres of walls.'],
  'PRO-gordes-luberon': ['Gordes & the Luberon','PRO','village',43.9110,5.2000,8,['rural','mountain'],['couple','family','friends'],['beauvillage','rural','lavender','food','market','medieval','road'],
    'Stone villages stacked on outcrops above the Calavon, with ochre cliffs at Roussillon, a Cistercian abbey in lavender and markets most mornings.'],
  'PRO-valensole': ['Plateau de Valensole','PRO','rural',43.8370,5.9830,8,['rural'],['couple','friends','family'],['lavender','rural','road','darksky'],
    'Eight hundred square kilometres of lavender that flowers from about the twentieth of June and is cut in the third week of July, and then it is wheat.'],
  'PRO-verdon': ['Gorges du Verdon','PRO','gorge',43.7490,6.3330,9,['canyon','mountain','water'],['friends','family','couple'],['gorge','kayak','hiking','climbing','road','park'],
    'The deepest canyon in Europe at seven hundred metres, with water the colour of antifreeze from glacial silt, and a road round both rims.'],
  'PRO-aix-en-provence': ['Aix-en-Provence','PRO','city',43.5297,5.4474,7,['urban'],['couple','solo','family'],['historic','art','food','market','impressionist','museum'],
    'A thousand fountains, plane-tree avenues, and the mountain Cézanne painted more than eighty times visible from the end of most streets.'],
  'PRO-arles': ['Arles','PRO','city',43.6768,4.6277,7,['urban','water'],['couple','solo','family'],['roman','unesco','art','impressionist','historic','museum','market'],
    'A Roman amphitheatre still holding bullfights, the necropolis Van Gogh painted, and the photography festival that takes over the town in July.'],
  'PRO-marseille': ['Marseille','PRO','city',43.2965,5.3698,8,['urban','water'],['friends','couple','family'],['coastal','food','seafood','modern','museum','nightlife','historic'],
    'Founded by Greeks around 600 BC and the oldest city in France, with a fishing port in the middle of it and limestone creeks on the edge.'],
  'PRO-calanques': ['Les Calanques','PRO','coast',43.2100,5.4400,8,['water'],['friends','couple','family'],['coastal','hiking','climbing','park','beach','cliff'],
    'Twenty kilometres of white limestone inlets between Marseille and Cassis, in a national park, reached on foot or by boat and not by car.'],
  'PRO-saint-remy': ['Saint-Rémy-de-Provence','PRO','town',43.7880,4.8320,7,['rural'],['couple','family','solo'],['roman','impressionist','market','food','rural','historic'],
    'Van Gogh painted a hundred and fifty canvases in the asylum here in a year, with a Roman town and a triumphal arch a few minutes away.'],
  'PRO-les-baux': ['Les Baux-de-Provence','PRO','village',43.7440,4.7950,7,['rural','mountain'],['family','couple','friends'],['beauvillage','medieval','fort','art','crowds','rural'],
    'A ruined fortress on a limestone spur, with a quarry below where paintings are projected floor to ceiling across fourteen metres of rock.'],
  'PRO-mont-ventoux': ['Mont Ventoux','PRO','mountain',44.1740,5.2780,7,['mountain'],['friends','solo','couple'],['cycling','hiking','road','alpine','darksky','remote'],
    'One thousand nine hundred and nine metres of bare white limestone above the vines, the hardest climb the Tour de France uses, and the wind that names it.'],
  'PRO-roussillon-ochre': ['Roussillon & the ochre trail','PRO','village',43.9020,5.2930,6,['rural'],['couple','family','solo'],['beauvillage','rural','hiking','art','crafts'],
    'Ochre quarried here until 1930 in seventeen shades, with a trail through the cliffs and a village painted in nothing else.'],
  'PRO-camargue-saintes': ['Saintes-Maries-de-la-Mer','PRO','town',43.4520,4.4280,6,['beach','water'],['family','couple','solo'],['birding','beach','rural','historic','wildlife'],
    'A fortified church on the delta, the Roma pilgrimage to Sara in May, and flamingos on the étangs in every direction.'],
  'PRO-sault-lavender': ['Sault','PRO','village',44.0910,5.4100,5,['rural','mountain'],['couple','solo','family'],['lavender','rural','market','road','darksky'],
    'Lavender at eight hundred metres, which flowers two to three weeks later than Valensole, so this is where to go if you arrive in late July.'],
  'PRO-cassis': ['Cassis','PRO','town',43.2140,5.5370,6,['water','beach'],['couple','family','friends'],['coastal','wine','beach','seafood','hiking','cliff'],
    'A fishing harbour under the highest sea cliff in France, with white wine made on the slopes above and the calanques starting at the edge of town.'],

  /* ===================== CÔTE D'AZUR ===================== */
  'COT-nice': ['Nice','COT','city',43.7102,7.2620,8,['water','urban','beach'],['couple','family','friends'],['unesco','coastal','art','food','market','beach','historic','nightlife'],
    'An Italian old town against a French promenade, with a flower market, socca cooked on copper plates and two of the best single-artist museums in France.'],
  'COT-eze': ['Èze','COT','village',43.7280,7.3620,7,['water'],['couple','family','solo'],['beauvillage','medieval','coastal','garden','crowds','cliff'],
    'A village on a four hundred and twenty-seven metre crag with a cactus garden in the ruined castle and the whole coast below.'],
  'COT-antibes': ['Antibes & Juan-les-Pins','COT','town',43.5800,7.1250,7,['water','beach'],['couple','family','friends'],['art','coastal','beach','historic','sailing','nightlife'],
    'A walled port where Picasso worked in the castle for six months in 1946 and left everything he made, next to the biggest yacht harbour in Europe.'],
  'COT-cannes': ['Cannes','COT','city',43.5528,7.0174,6,['water','beach'],['couple','friends','group'],['beach','coastal','nightlife','film','shopping','island'],
    'The Croisette, the festival in May, and two islands fifteen minutes offshore where the Man in the Iron Mask was held and nobody builds anything.'],
  'COT-saint-paul-de-vence': ['Saint-Paul-de-Vence','COT','village',43.6960,7.1220,7,['rural','water'],['couple','solo','family'],['medieval','art','beauvillage','crowds','historic','garden'],
    'A walled hill village the post-war painters adopted, with the Fondation Maeght below it, which may be the best small modern art museum in Europe.'],
  'COT-monaco': ['Monaco','COT','city',43.7384,7.4246,7,['water','urban'],['couple','friends','family'],['coastal','nightlife','modern','museum','shopping','historic'],
    'Two square kilometres of principality, with the casino, the aquarium Cousteau ran for thirty years and a grand prix round the streets in May.'],
  'COT-menton': ['Menton','COT','town',43.7750,7.5030,6,['water','beach'],['couple','family','solo'],['coastal','garden','beach','food','historic','art'],
    'The last town before Italy and the warmest in France, with lemon groves, a February lemon festival and a Cocteau museum on the front.'],
  'COT-mercantour': ['Parc national du Mercantour','COT','np',44.1000,7.0000,7,['mountain','forest'],['friends','family','couple'],['park','hiking','alpine','wildlife','prehistory','darksky','remote'],
    'Wolves, chamois and ibex an hour from the beach, with forty thousand Bronze Age rock engravings in the Vallée des Merveilles.'],
  'COT-saint-tropez': ['Saint-Tropez','COT','town',43.2670,6.6400,6,['water','beach'],['couple','friends','group'],['beach','coastal','nightlife','sailing','shopping','historic'],
    'A fishing village Brigitte Bardot made famous in 1956, with Pampelonne beach round the headland and a citadel above the port.'],
  'COT-gorges-du-loup': ['Gorges du Loup','COT','gorge',43.7300,6.9900,5,['canyon','mountain','water'],['friends','family','couple'],['gorge','hiking','road','kayak','falls'],
    'A narrow limestone canyon half an hour inland with waterfalls, a road cut into the wall and the perched village of Gourdon above it.'],
  'COT-porquerolles': ['Porquerolles','COT','island',43.0030,6.2000,6,['island','beach','water'],['couple','family','friends'],['island','beach','cycling','park','coastal'],
    'A national park island off Hyères with no cars, white sand on the north shore, cliffs on the south, and bicycles as the only way round.'],
  'COT-grasse': ['Grasse','COT','town',43.6590,6.9250,5,['rural','mountain'],['couple','family','solo'],['historic','museum','garden','rural','shopping'],
    'The perfume capital since the sixteenth century, with three houses running workshops where you blend your own, and a museum of the trade.'],

  /* ===================== CORSICA ===================== */
  'COR-bonifacio': ['Bonifacio','COR','town',41.3870,9.1590,8,['water'],['couple','family','friends'],['cliff','coastal','medieval','sailing','historic','beach'],
    'A citadel on a limestone cliff being undercut by the sea, with a staircase of one hundred and eighty-seven steps cut down the face of it.'],
  'COR-gr20': ['GR20','COR','trek',42.2000,9.0000,8,['mountain'],['friends','solo'],['hiking','alpine','remote','park','climbing','darksky'],
    'The hardest waymarked long-distance path in Europe: a hundred and eighty kilometres down the island’s spine in fifteen stages, with ten thousand metres of climb.'],
  'COR-calanques-piana': ['Calanques de Piana','COR','coast',42.2460,8.6330,8,['water'],['couple','family','friends'],['unesco','coastal','cliff','road','hiking','park'],
    'Red granite eroded into towers and arches dropping four hundred metres into the Gulf of Porto, with a road threading through the middle of them.'],
  'COR-scandola': ['Réserve de Scandola','COR','reserve',42.3650,8.5500,7,['water','island'],['couple','friends','solo'],['unesco','park','coastal','wildlife','birding','remote'],
    'A volcanic peninsula reachable only by sea, with ospreys nesting on the cliffs, and landing forbidden anywhere on it.'],
  'COR-ajaccio': ['Ajaccio','COR','city',41.9270,8.7370,6,['water','urban','beach'],['family','couple','solo'],['historic','museum','coastal','beach','food','art'],
    'Napoleon was born here in 1769, in a house you can visit, and the Fesch museum holds the largest collection of Italian painting in France after the Louvre.'],
  'COR-corte': ['Corte','COR','town',42.3060,9.1500,6,['mountain'],['friends','couple','solo'],['historic','hiking','alpine','museum','rural'],
    'The mountain capital of the brief Corsican republic, with the island’s university and two gorges running up into the range behind it.'],
  'COR-palombaggia': ['Palombaggia','COR','beach',41.5700,9.3200,7,['beach','water'],['couple','family','friends'],['beach','coastal','crowds'],
    'Umbrella pines on red rocks above white sand and water that goes through four shades of blue, which is the beach on all the posters.'],
  'COR-cap-corse': ['Cap Corse','COR','coast',42.9500,9.4500,6,['water','mountain'],['couple','solo','friends'],['coastal','road','hiking','wine','rural','remote'],
    'The forty-kilometre finger at the north end, with Genoese watchtowers, terraced vineyards and a road that takes a whole day to drive properly.'],
  'COR-restonica': ['Gorges de la Restonica','COR','gorge',42.2700,9.0700,6,['canyon','mountain','water'],['friends','family','couple'],['gorge','hiking','alpine','park','kayak'],
    'A granite valley above Corte with natural pools on the way up and two glacial lakes at around two thousand metres at the head of it.'],
  'COR-bavella': ['Aiguilles de Bavella','COR','mountain',41.7950,9.2270,6,['mountain','forest'],['friends','couple','solo'],['hiking','climbing','alpine','road','park'],
    'Seven red granite needles over a pass at twelve hundred metres, with laricio pines below and the GR20 crossing right through them.'],

  /* ===================== AUVERGNE-RHÔNE-ALPES ===================== */
  'AUR-chamonix': ['Chamonix & Mont Blanc','AUR','mountain',45.9237,6.8694,10,['mountain'],['friends','couple','family'],['alpine','glacier','ski','hiking','climbing','train','crowds'],
    'Europe’s highest mountain at four thousand eight hundred and five metres, with a cable car to three thousand eight hundred and a valley that invented alpinism.'],
  'AUR-annecy': ['Annecy','AUR','town',45.8992,6.1294,8,['water','mountain'],['couple','family','friends'],['lake','medieval','food','cycling','historic','market'],
    'Canals through a medieval centre and a lake clean enough to drink, with a cycle path round most of it and mountains straight out of the water.'],
  'AUR-lyon': ['Lyon','AUR','city',45.7640,4.8357,8,['urban','water'],['couple','friends','family'],['unesco','food','historic','renaissance','museum','market','nightlife'],
    'The gastronomic capital, with bouchons serving offal, a Renaissance quarter of covered passages, Roman theatres on the hill and two rivers.'],
  'AUR-puy-de-dome': ['Chaîne des Puys','AUR','volcano',45.7720,2.9640,8,['mountain','volcanic','forest'],['family','friends','couple'],['unesco','volcanic','hiking','train','park','road'],
    'Eighty extinct volcanoes in a line thirty kilometres long, with a rack railway to the top of the largest and a hang-glider launch off it.'],
  'AUR-gorges-ardeche': ['Gorges de l’Ardèche','AUR','gorge',44.3800,4.4300,8,['canyon','water','rural'],['friends','family','couple'],['gorge','kayak','hiking','road','park','prehistory'],
    'Thirty kilometres of limestone canyon under a natural arch fifty-four metres high, paddled in two days with a night camping on the river.'],
  'AUR-chauvet': ['Grotte Chauvet','AUR','prehistory',44.3880,4.4150,8,['rural'],['couple','family','solo'],['prehistory','unesco','cave','museum','historic'],
    'Paintings thirty-six thousand years old, the oldest known, sealed by a rockfall and found in 1994, shown as a full-size replica nearby.'],
  'AUR-megeve-val': ['Val d’Isère & Tignes','AUR','ski',45.4480,6.9800,7,['mountain'],['friends','family','couple'],['ski','alpine','glacier','hiking','remote'],
    'Three hundred kilometres of linked piste with a glacier that keeps a run open into the summer, at the top of the Tarentaise.'],
  'AUR-le-puy-en-velay': ['Le Puy-en-Velay','AUR','town',45.0430,3.8850,7,['volcanic','mountain'],['couple','solo','family'],['pilgrim','volcanic','medieval','historic','church','unesco'],
    'A chapel on a volcanic plug eighty-five metres above the town, a cathedral with a black Virgin, and the start of the Compostela route from France.'],
  'AUR-vercors': ['Massif du Vercors','AUR','reserve',44.9500,5.4500,6,['mountain','forest'],['friends','family','couple'],['park','hiking','cave','war','road','remote','darksky'],
    'A limestone fortress of cliffs and caves above Grenoble, with roads cut into overhangs and a resistance history that the Germans answered brutally in 1944.'],
  'AUR-pérouges': ['Pérouges','AUR','village',45.9050,5.1760,5,['rural'],['couple','family','solo'],['beauvillage','medieval','historic','film','food'],
    'A walled medieval village on a hill near Lyon, with cobbles, no modern buildings inside the gates, and a sugar tart it is known for.'],
  'AUR-lac-leman-evian': ['Évian & Lac Léman','AUR','lake',46.4000,6.5900,5,['water','mountain'],['couple','family','solo'],['lake','spa','historic','sailing','garden'],
    'The French shore of Lake Geneva, with belle époque spa hotels, the water bottled since 1826 and paddle steamers across to Switzerland.'],
  'AUR-aiguille-du-midi': ['Aiguille du Midi','AUR','mountain',45.8790,6.8870,8,['mountain'],['couple','family','friends'],['alpine','glacier','crowds','climbing','hiking'],
    'A cable car from Chamonix to three thousand eight hundred and forty-two metres in twenty minutes, with a glass box to step into over a thousand-metre drop.'],
  'AUR-mer-de-glace': ['Mer de Glace','AUR','glacier',45.8860,6.9330,7,['mountain'],['family','couple','friends'],['glacier','train','alpine','crowds','hiking'],
    'The longest glacier in France, reached by a rack railway of 1908, with an ice cave recut every year and markers showing how far it has retreated.'],

  /* ===================== BURGUNDY & FRANCHE-COMTÉ ===================== */
  'BFC-beaune': ['Beaune','BFC','town',47.0220,4.8390,8,['rural'],['couple','friends','solo'],['wine','unesco','medieval','food','historic','museum'],
    'The wine capital of Burgundy, with a fifteenth-century hospice under a roof of glazed tiles in geometric patterns and cellars under most of the town.'],
  'BFC-cote-de-nuits': ['Côte de Nuits','BFC','vineyard',47.1700,4.9500,8,['rural'],['couple','friends','solo'],['wine','unesco','rural','road','food','cycling'],
    'Twenty kilometres of slope producing the most expensive wine in the world, divided into climats so small some are the size of a tennis court.'],
  'BFC-vezelay': ['Vézelay','BFC','abbey',47.4660,3.7470,7,['rural'],['couple','solo','family'],['unesco','pilgrim','abbey','medieval','beauvillage','historic'],
    'A Romanesque basilica on a hill where the Second Crusade was preached in 1146, with a nave built so the solstice sun lays a line of light down the middle.'],
  'BFC-dijon': ['Dijon','BFC','city',47.3220,5.0415,7,['urban'],['couple','family','solo'],['medieval','food','museum','historic','market','unesco'],
    'The ducal capital, with painted tile roofs, one of the oldest museums in France in the palace, and a market hall designed by Gustave Eiffel.'],
  'BFC-fontenay': ['Abbaye de Fontenay','BFC','abbey',47.6400,4.3900,6,['rural','forest'],['couple','solo','family'],['unesco','abbey','medieval','historic','garden'],
    'The oldest surviving Cistercian abbey, founded in 1118, complete with its forge, dormitory and a church of total austerity and no decoration at all.'],
  'BFC-saline-royale': ['Saline Royale d’Arc-et-Senans','BFC','museum',47.0330,5.7760,6,['rural','forest'],['couple','solo','family'],['unesco','historic','modern','museum','garden'],
    'An eighteenth-century salt works laid out as a half circle, built as the first stage of an ideal city that was never finished.'],
  'BFC-besancon': ['Besançon','BFC','city',47.2380,6.0240,6,['urban','water'],['solo','couple','family'],['unesco','fort','historic','museum','medieval'],
    'A Vauban citadel on a loop of the Doubs, with the oldest public museum in France, a clock of thirty thousand parts and watchmaking history.'],
  'BFC-cascades-du-herisson': ['Cascades du Hérisson','BFC','gorge',46.6100,5.8700,6,['forest','water','mountain'],['family','friends','couple'],['hiking','falls','forest','park','kayak'],
    'Seven waterfalls over three and a half kilometres in the Jura, with a path up past all of them and a drop of two hundred and eighty metres in total.'],
  'BFC-noyers-sur-serein': ['Noyers-sur-Serein','BFC','village',47.6950,3.9950,5,['rural','water'],['couple','solo','family'],['beauvillage','medieval','historic','rural','art'],
    'Sixteen towers of its walls still standing round a village of timber houses on a river loop, with almost no traffic and a modern art museum.'],
  'BFC-cluny': ['Abbaye de Cluny','BFC','abbey',46.4340,4.6590,6,['rural'],['couple','solo','family'],['medieval','abbey','historic','museum','church'],
    'The largest church in Christendom until St Peter’s was rebuilt, pulled down for building stone after the revolution, with about a tenth of it left.'],
  'BFC-baume-les-messieurs': ['Baume-les-Messieurs','BFC','village',46.7050,5.6450,6,['rural','canyon','water'],['couple','family','solo'],['beauvillage','abbey','gorge','cave','hiking','falls'],
    'An abbey at the junction of three blind valleys, with a cave system under the cliff and a waterfall that comes out of the rock in spring.'],

  /* ===================== GRAND EST ===================== */
  'GES-strasbourg': ['Strasbourg','GES','city',48.5734,7.7521,8,['urban','water'],['couple','family','friends'],['unesco','gothic','medieval','food','historic','market','museum'],
    'A pink sandstone cathedral that was the tallest building in the world for over two centuries, with an astronomical clock and a quarter of canals and timber.'],
  'GES-colmar': ['Colmar','GES','town',48.0790,7.3580,8,['rural','urban'],['couple','family','solo'],['medieval','wine','food','art','historic','crowds'],
    'Timber houses in every colour along a canal, with the Isenheim altarpiece in a former convent, which is one of the most disturbing paintings in Europe.'],
  'GES-alsace-wine-route': ['Route des Vins d’Alsace','GES','vineyard',48.1500,7.3500,8,['rural'],['couple','friends','family'],['wine','rural','road','beauvillage','medieval','food','cycling'],
    'A hundred and seventy kilometres from Marlenheim to Thann through fifty-odd wine villages, most of them walled, most of them full of geraniums.'],
  'GES-reims': ['Reims','GES','city',49.2583,4.0317,8,['urban'],['couple','family','solo'],['unesco','gothic','champagne','historic','church','museum'],
    'Where the kings of France were crowned, in a cathedral of two thousand three hundred statues, with champagne cellars in Roman chalk pits beneath.'],
  'GES-epernay': ['Épernay','GES','town',49.0430,3.9590,7,['rural'],['couple','friends','solo'],['champagne','wine','rural','food','historic'],
    'The Avenue de Champagne has a hundred and ten kilometres of cellars under it holding two hundred million bottles, which is a great deal of pressure.'],
  'GES-riquewihr': ['Riquewihr','GES','village',48.1670,7.2980,7,['rural'],['couple','family','solo'],['beauvillage','medieval','wine','crowds','historic'],
    'A walled wine village that came through both wars untouched, which is why it looks like the sixteenth century with the signage of the twenty-first.'],
  'GES-verdun': ['Verdun','GES','battle',49.1600,5.3800,7,['rural','forest'],['solo','couple','family'],['war','historic','museum','forest','remote'],
    'Three hundred days in 1916, around seven hundred thousand casualties, nine villages that were never rebuilt, and a ossuary holding the bones of a hundred and thirty thousand.'],
  'GES-nancy': ['Nancy','GES','city',48.6921,6.1844,6,['urban'],['couple','solo','family'],['unesco','historic','art','museum','modern'],
    'Place Stanislas is an eighteenth-century square of gilded iron gates that is among the finest in Europe, and the city invented art nouveau glass.'],
  'GES-haut-koenigsbourg': ['Château du Haut-Kœnigsbourg','GES','chateau',48.2490,7.3440,6,['mountain','forest'],['family','couple','solo'],['chateau','medieval','historic','crowds','forest'],
    'A ruined castle at seven hundred and fifty metres rebuilt by Kaiser Wilhelm II from 1900, which is either restoration or invention depending on who you ask.'],
  'GES-metz': ['Metz','GES','city',49.1193,6.1757,5,['urban','water'],['solo','couple','family'],['gothic','art','modern','museum','historic','food'],
    'A cathedral with the largest area of stained glass in the world, including windows by Chagall, and a Pompidou outpost under a hat-shaped roof.'],
  'GES-eguisheim': ['Eguisheim','GES','village',48.0430,7.3060,6,['rural'],['couple','family','solo'],['beauvillage','medieval','wine','historic','food'],
    'Concentric rings of streets following the shape of the old castle walls, with a fountain in the middle and storks on the roofs.'],
  'GES-ballons-des-vosges': ['Ballons des Vosges','GES','reserve',47.9000,6.9000,5,['mountain','forest'],['friends','family','couple'],['park','hiking','forest','ski','road','rural'],
    'Rounded granite summits above the Alsace plain, with high pasture, Munster cheese made on it and a ridge road built for the first war.'],

  /* ===================== HAUTS-DE-FRANCE ===================== */
  'HDF-somme-battlefields': ['The Somme','HDF','battle',50.0100,2.6800,7,['rural'],['solo','couple','family'],['war','historic','museum','rural','remote'],
    'The first day in July 1916 cost the British army fifty-seven thousand casualties, and the cemeteries, craters and memorials run for forty kilometres.'],
  'HDF-lille': ['Lille','HDF','city',50.6292,3.0573,6,['urban'],['friends','couple','family'],['historic','food','nightlife','museum','market','art'],
    'Flemish brick and stone in the old town, the second largest fine art museum in France, and a flea market in September that takes over the whole city.'],
  'HDF-baie-de-somme': ['Baie de Somme','HDF','marsh',50.2000,1.5800,7,['water'],['family','couple','solo'],['birding','wildlife','coastal','tides','park','beach'],
    'Seventy square kilometres of sand and salt marsh with the largest seal colony in France on it, crossed on foot with a guide at low tide.'],
  'HDF-cote-dopale': ['Côte d’Opale','HDF','coast',50.8800,1.6000,7,['water','beach'],['family','couple','friends'],['cliff','coastal','beach','hiking','park','war'],
    'The two capes, Gris-Nez and Blanc-Nez, with England visible on a clear day, dunes, and the remains of the Atlantic Wall in the sand.'],
  'HDF-amiens': ['Amiens','HDF','cathedral',49.8940,2.3020,7,['urban','water'],['couple','family','solo'],['unesco','gothic','historic','church','museum','garden'],
    'The largest cathedral in France by volume, twice the size of Notre-Dame, with a laser-mapped colour projection restoring the original paint at night.'],
  'HDF-arras': ['Arras','HDF','town',50.2910,2.7770,6,['urban'],['couple','family','solo'],['war','historic','unesco','medieval','museum'],
    'Two Flemish baroque squares rebuilt after near-total destruction, with chalk tunnels under the city that held twenty-four thousand soldiers in 1917.'],
  'HDF-compiegne': ['Compiègne','HDF','palace',49.4180,2.8280,5,['rural','forest'],['couple','family','solo'],['palace','chateau','historic','war','forest','museum'],
    'A royal palace with Napoleon III’s apartments, and in the forest the clearing where the 1918 armistice was signed and the 1940 one imposed.'],
  'HDF-vimy-ridge': ['Vimy Ridge','HDF','battle',50.3790,2.7740,6,['rural'],['solo','couple','family'],['war','historic','museum','rural'],
    'Canadian ground in perpetuity, with preserved trenches a few metres apart, tunnels you walk through and a memorial on the crest the Canadians took in 1917.'],
  'HDF-nausicaa': ['Nausicaá, Boulogne-sur-Mer','HDF','museum',50.7270,1.5940,5,['water','urban'],['family','group','couple'],['family','museum','coastal','modern'],
    'The largest aquarium in Europe, built around a single tank of ten thousand cubic metres holding a shoal you watch from underneath.'],
  'HDF-chantilly-senlis': ['Senlis','HDF','town',49.2070,2.5870,4,['rural','forest'],['couple','solo','family'],['medieval','gothic','historic','forest','film'],
    'Gallo-Roman walls, a cathedral of 1153 and cobbled lanes that film crews use constantly, half an hour from the airport and largely overlooked.']

};

/* ---------- ids, sorted by prominence then name ---------- */
const FR_PLACE_IDS = Object.keys(FR_PLACES).sort((a, b) => {
  const d = (FR_PLACES[b][5] || 0) - (FR_PLACES[a][5] || 0);
  return d !== 0 ? d : FR_PLACES[a][0].localeCompare(FR_PLACES[b][0]);
});

function frPlaceGet(id){
  const p = FR_PLACES[id];
  return p ? { id: id, name: p[0], abbr: p[1], kind: p[2], lat: p[3], lon: p[4],
               prom: p[5], land: p[6], who: p[7], flags: p[8], blurb: p[9],
               country: 'FR' } : null;
}

function frRegionName(code){ return (FR_REGIONS[code] || [])[0] || code; }
function frKindLabel(k){ return FR_KIND[k] || k; }

function frRegionPlaces(code){
  return FR_PLACE_IDS.filter(id => FR_PLACES[id][1] === code)
    .sort((a, b) => (FR_PLACES[b][5] || 0) - (FR_PLACES[a][5] || 0));
}

function frKmApart(a, b){
  if (!a || !b) return Infinity;
  const R = 6371, rad = Math.PI / 180;
  const dLat = (b.lat - a.lat) * rad, dLon = (b.lon - a.lon) * rad;
  const s = Math.sin(dLat / 2) ** 2 +
            Math.cos(a.lat * rad) * Math.cos(b.lat * rad) * Math.sin(dLon / 2) ** 2;
  return 2 * R * Math.asin(Math.sqrt(s));
}

/* ---------- geography helpers ----------

   France has three coasts that behave nothing alike, a mountain
   season at both ends of the country, and a handful of things
   that happen on a calendar rather than on a map: lavender for
   six weeks, the grape harvest, and the August shutdown. The live
   panel needs all of them, so they are worked out here. */

const FR_COAST = [
  /* Channel and North Sea, east to west */
  [51.03,2.37],[50.95,1.85],[50.73,1.60],[50.12,1.63],[49.70,0.21],[49.49,0.11],
  [49.42,-0.24],[49.34,-0.84],[49.68,-1.62],[48.84,-1.57],[48.65,-2.03],
  /* Atlantic, north to south */
  [48.72,-3.45],[48.57,-4.49],[48.04,-4.74],[47.87,-3.92],[47.55,-2.86],
  [47.28,-2.21],[46.50,-1.78],[46.16,-1.15],[45.63,-1.06],[44.66,-1.17],
  [44.59,-1.21],[43.69,-1.44],[43.39,-1.66],
  /* Mediterranean, west to east */
  [42.52,3.08],[42.86,3.03],[43.28,3.49],[43.40,4.10],[43.45,4.43],
  [43.30,5.37],[43.21,5.44],[43.12,6.13],[43.27,6.64],[43.42,6.77],
  [43.55,7.02],[43.58,7.13],[43.71,7.26],[43.77,7.50],
  /* Corsica */
  [42.95,9.45],[42.70,9.45],[42.25,8.63],[41.92,8.74],[41.59,8.88],
  [41.39,9.16],[41.57,9.32],[42.55,9.53]
];

function frKmToCoast(p){
  if (!p) return Infinity;
  let best = Infinity;
  for (const c of FR_COAST){
    const d = frKmApart(p, { lat: c[0], lon: c[1] });
    if (d < best) best = d;
  }
  return best;
}

/* Kinds that stay inland however close the map puts them: a
   cathedral in a port is still a cathedral. */
const FR_INLAND_KIND = {
  chateau:1, palace:1, cathedral:1, abbey:1, church:1, museum:1, gallery:1,
  prehistory:1, cave:1, gorge:1, mountain:1, volcano:1, glacier:1, vineyard:1,
  forest:1, lake:1, battle:1, spa:1, ski:1, garden:1, market:1
};

/* Regions with no coastline at all. */
const FR_LANDLOCKED = { PAR:1, IDF:1, LOI:1, BFC:1, GES:1 };

function frMaybeCoastal(p){
  if (!p) return false;
  const f = p.flags || [];
  if (f.indexOf('coastal') !== -1 || f.indexOf('beach') !== -1
      || f.indexOf('surf') !== -1 || f.indexOf('sailing') !== -1
      || f.indexOf('tides') !== -1) return true;
  if (FR_LANDLOCKED[p.abbr]) return false;
  if (FR_INLAND_KIND[p.kind]) return false;
  if (['beach','coast','island','cliff'].indexOf(p.kind) !== -1) return true;
  return frKmToCoast(p) < 20;
}

/* Which water, since the Channel, the Atlantic and the
   Mediterranean differ by about ten degrees in August and by a
   great deal more than that in tidal range. */
function frSeaOf(p){
  if (!p) return 'the sea';
  if (p.abbr === 'COR') return 'the Mediterranean';
  if (p.abbr === 'COT' || p.abbr === 'PRO') return 'the Mediterranean';
  if (p.abbr === 'OCC') return p.lon > 1.5 ? 'the Mediterranean' : 'the Atlantic';
  if (p.abbr === 'HDF') return 'the Channel';
  if (p.abbr === 'NOR') return 'the Channel';
  if (p.abbr === 'BRE') return p.lat > 48.4 ? 'the Channel' : 'the Atlantic';
  return 'the Atlantic';
}

/* The Channel and Atlantic coasts have some of the largest tides
   in the world: the Mont-Saint-Michel bay runs to fourteen metres
   and the bore crosses the sand faster than a person can walk.
   The Mediterranean barely moves. */
function frIsBigTide(p){
  if (!p) return false;
  if (!frMaybeCoastal(p)) return false;
  const sea = frSeaOf(p);
  return sea === 'the Channel' || sea === 'the Atlantic';
}

/* High mountains, where the season is the thing and the road over
   the pass may simply not be open. */
function frIsAlpine(p){
  if (!p) return false;
  const f = p.flags || [];
  if (f.indexOf('alpine') !== -1 || f.indexOf('glacier') !== -1 || f.indexOf('ski') !== -1) return true;
  return ['mountain','glacier','ski'].indexOf(p.kind) !== -1 &&
         ['AUR','OCC','COT','COR','NAQ'].indexOf(p.abbr) !== -1;
}

/* The mistral, which blows down the Rhône valley for three, six
   or nine days at a stretch at over a hundred kilometres an hour,
   clears the sky completely and makes twenty degrees feel like
   twelve. It is a Provence and Camargue fact, not a general one. */
function frIsMistralBelt(p){
  if (!p) return false;
  if (['PRO','OCC'].indexOf(p.abbr) === -1) return false;
  return p.lon > 3.8 && p.lon < 6.3 && p.lat > 43.0 && p.lat < 44.6;
}

/* Lavender, which is a six-week question and the single most
   common reason a Provence trip is booked for the wrong fortnight.
   Valensole flowers from about 20 June; Sault, three hundred
   metres higher, runs two to three weeks later. */
function frIsLavender(p){
  return !!p && (p.flags || []).indexOf('lavender') !== -1;
}
function frLavenderLate(p){
  /* The high plateau around Sault and the Vercors edge. */
  return frIsLavender(p) && p.lat > 44.0;
}

/* Wine country, where September and early October mean the
   harvest: cellars shut to visitors, tractors on every lane and
   the best weeks of the year to be there anyway. */
function frIsWineCountry(p){
  if (!p) return false;
  const f = p.flags || [];
  return f.indexOf('wine') !== -1 || f.indexOf('champagne') !== -1 || p.kind === 'vineyard';
}

/* Places where the hour of arrival is the difference between the
   visit and the queue. */
function frIsBusySite(p){
  return !!p && (p.flags || []).indexOf('crowds') !== -1;
}
