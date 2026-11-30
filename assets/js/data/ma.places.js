/* ===========================================================
   MOROCCO — regions and places

   Same packed-array shape as everything else in the atlas:

     id -> [ name, region, kind, lat, lon, prominence, land[], who[], flags[], blurb ]

   Its own namespace (MA_PLACES / maPlaceGet), so nothing here
   touches the US map, the US search index or the planner until
   the atlases are deliberately joined.

   Morocco's twelve administrative regions were drawn in 2015 and
   are not how anybody travels: one of them runs from Marrakesh to
   the edge of the Sahara and takes in both the High Atlas and the
   pre-Saharan oases. The fifteen regions here follow the routes
   instead, and the three Atlas ranges are kept apart because they
   are three different mountain seasons.

   Region codes are three letters and avoid every code already
   taken by the other countries in the atlas.

   The vocabulary is Morocco's own. A medina is the walled old
   town; a souk is the market inside it; a riad is a house built
   round a courtyard, which is where most visitors now sleep. A
   ksar is a fortified village and a kasbah the citadel inside it,
   both built of rammed earth that needs replastering every few
   years or it goes back to being earth. An erg is a sand sea and
   a hammada the stone desert that is far more of the Sahara than
   the dunes are.
   =========================================================== */

/* ---------- what a place IS, Moroccan edition ---------- */
const MA_KIND = {
  city:      'City',
  town:      'Town',
  village:   'Village',
  medina:    'Medina',
  souk:      'Souk',
  kasbah:    'Kasbah',
  ksar:      'Fortified village',
  riad:      'Riad quarter',
  mosque:    'Mosque',
  medersa:   'Medersa',
  tomb:      'Tombs',
  palace:    'Palace',
  museum:    'Museum',
  ruin:      'Roman site',
  fort:      'Fortress',
  garden:    'Garden',
  tannery:   'Tannery',
  mountain:  'Mountain',
  pass:      'Mountain pass',
  gorge:     'Gorge',
  valley:    'Valley',
  oasis:     'Oasis',
  dunes:     'Sand sea',
  desert:    'Desert',
  lake:      'Lake',
  falls:     'Waterfall',
  spring:    'Hot spring',
  forest:    'Forest',
  beach:     'Beach',
  coast:     'Coast',
  island:    'Island',
  lagoon:    'Lagoon',
  np:        'National park',
  reserve:   'Reserve',
  rural:     'Countryside',
  region:    'Region'
};

/* ---------- why you would go ---------- */
const MA_FLAG = {
  unesco:    ['UNESCO',           'On the World Heritage list'],
  medina:    ['Medina',           'A walled old town you get lost in'],
  souk:      ['Souk',             'A working market, not a souvenir street'],
  kasbah:    ['Kasbah',           'Rammed earth, towers and crenellations'],
  imperial:  ['Imperial city',    'One of the four that have been capital'],
  andalusi:  ['Andalusi',         'Built by refugees from Spain, and it shows'],
  roman:     ['Roman',            'Mauretania Tingitana, and the stone stands'],
  berber:    ['Amazigh',          'Berber, in the usual English, and still spoken'],
  jewish:    ['Mellah',           'The Jewish quarter, and what is left of it'],
  mosque:    ['Mosque',           'Visible from outside, and sometimes within'],
  medersa:   ['Medersa',          'A Quranic college, and the carving is the point'],
  museum:    ['Museum',           'A collection worth the trip on its own'],
  art:       ['Art',              'A collection worth the trip'],
  crafts:    ['Crafts',           'Makers you can watch at the bench'],
  leather:   ['Leather',          'The tanneries, and the smell of them'],
  carpets:   ['Carpets',          'Woven here, and the knots differ by tribe'],
  pottery:   ['Pottery',          'A named tradition with workshops'],
  food:      ['Food',             'Worth planning meals around'],
  mint:      ['Mint tea',         'The ritual, not the drink'],
  argan:     ['Argan',            'Pressed here, and the trees are protected'],
  market:    ['Market',           'A weekly country souk, which is different'],
  garden:    ['Gardens',          'The planting is the point'],
  palace:    ['Palace',           'Built for a sultan, and the scale shows it'],
  desert:    ['Desert',           'Sand, stone and very little shade'],
  dunes:     ['Dunes',            'An erg, with real sand mountains'],
  camel:     ['Camel trek',       'Overnight, in a camp, properly'],
  oasis:     ['Oasis',            'Palms, a river under them and shade'],
  gorge:     ['Gorge',            'Cut rock and a way through it'],
  mountain:  ['Mountain',         'The height is the point'],
  hiking:    ['Hiking',           'Real walking, not a viewpoint car park'],
  climbing:  ['Climbing',         'Rock, or a summit push'],
  ski:       ['Skiing',           'Snow, which surprises people'],
  falls:     ['Waterfall',        'A named fall, not a trickle'],
  springs:   ['Hot springs',      'Water out of the rock, and people in it'],
  forest:    ['Forest',           'Cedar, cork oak or argan'],
  wildlife:  ['Wildlife',         'Animals are the draw'],
  birding:   ['Birds',            'Flamingos, raptors or a desert specialty'],
  beach:     ['Beach',            'Sand and swimming'],
  surf:      ['Surf',             'Real swell, and a break with a name'],
  windsurf:  ['Wind sports',      'The trade wind blows almost every day'],
  coastal:   ['Coastal',          'The sea is the whole point'],
  island:    ['Island',           'Reached by boat'],
  lagoon:    ['Lagoon',           'Shallow, sheltered and full of birds'],
  road:      ['Driving',          'The road is the reason'],
  pass:      ['Mountain pass',    'High, hairpinned and sometimes shut'],
  train:     ['Train',            'A line worth riding for itself'],
  remote:    ['Remote',           'A long way from the next fuel pump'],
  darksky:   ['Dark skies',       'No light pollution to speak of'],
  historic:  ['Historic',         'A centre that has been kept'],
  film:      ['On film',          'You have already seen it on a screen'],
  festival:  ['Festival',         'A date that takes over the town'],
  music:     ['Live music',       'Gnawa, Andalusi or Amazigh, played properly'],
  hammam:    ['Hammam',           'The bath house, and the scrub that goes with it'],
  heat:      ['Heat',             'Plan the day around the middle of it'],
  crowds:    ['Go early',         'Busy enough that the hour matters'],
  hassle:    ['Persistent touts', 'Firm and friendly is the way through it'],
  rural:     ['Countryside',      'Fields, flocks and a long way between them'],
  modern:    ['Modern',           'Architecture and design from the last century'],
  nightlife: ['Nightlife',        'The evening is the reason'],
  park:      ['Protected',        'A national park or a reserve'],
  ruin:      ['Ruins',            'A site you walk around'],
  cave:      ['Caves',            'Open to walk into'],
  tomb:      ['Tombs',            'Burials you can see'],
  fort:      ['Fortress',         'Walls built to be attacked'],
  cliff:     ['Cliffs',           'A vertical drop and a path along it'],
  lake:      ['Lake',             'Water you can get out on'],
  prehistory:['Prehistoric',      'Rock carvings, and older than anything built'],
  resort:    ['Resort',           'Built for visitors, and does it well'],
  shopping:  ['Shopping',         'Worth the suitcase space']
};

/* ---------- regions ----------
   [ English name, local name, character, what it is ] */
const MA_REGIONS = {
  MRK: ['Marrakesh', 'Marrakech', 'urban',
    'A red earth city under the High Atlas, with the largest souk in the country, a square that becomes a food market at dusk and gardens behind every wall.'],
  FES: ['Fes & Meknes', 'Fès et Meknès', 'historic',
    'The oldest continuously inhabited medina in the world, with nine thousand lanes and no cars in any of them, plus Meknes and Volubilis an hour away.'],
  RAB: ['Rabat & Salé', 'Rabat et Salé', 'urban',
    'The administrative capital, with an unfinished twelfth-century minaret, a blue and white kasbah over the river mouth and a Zaha Hadid theatre.'],
  CAS: ['Casablanca', 'Casablanca', 'urban',
    'Four million people, the economic engine, art deco and Mauresque architecture from the protectorate, and a mosque with a minaret two hundred metres high.'],
  TAN: ['Tangier & the north', 'Tanger et le nord', 'coastal',
    'Where the Mediterranean meets the Atlantic, with a medina on the hill, a long literary expatriate history, and Spanish-built Tetouan along the coast.'],
  CHE: ['Chefchaouen & the Rif', 'Chefchaouen et le Rif', 'mountain',
    'A town painted every shade of blue on a mountainside, with the Talassemtane cedar forest and the Akchour waterfalls behind it.'],
  ATH: ['The High Atlas', 'Haut Atlas', 'mountain',
    'North Africa’s highest range, with Toubkal at four thousand one hundred and sixty-seven metres, Amazigh villages up the valleys and snow until June.'],
  ATM: ['The Middle Atlas', 'Moyen Atlas', 'forest',
    'Cedar forest with Barbary macaques in it, volcanic lakes, trout rivers, and an alpine-looking town the French built to escape the heat.'],
  ATA: ['The Anti-Atlas', 'Anti-Atlas', 'desert',
    'Pink granite and almond terraces around Tafraoute, painted rocks, and the emptiest good walking country in Morocco.'],
  DAD: ['Dades, Todra & Ouarzazate', 'Vallée du Dadès', 'desert',
    'The road of a thousand kasbahs, two gorges cut into limestone, the film studios at Ouarzazate and Aït Benhaddou above the river.'],
  SAH: ['The Sahara', 'Sahara', 'desert',
    'Erg Chebbi and Erg Chigaga, the two real sand seas, with the Draa oases on the way to one and a long stony plain to the other.'],
  ESS: ['Essaouira & the Atlantic', 'Essaouira et la côte', 'coastal',
    'A walled eighteenth-century port on a windy beach, with gnawa music, argan country inland and a run of surf towns south of it.'],
  AGA: ['Agadir & the Souss', 'Agadir et le Souss', 'coastal',
    'Rebuilt from nothing after the 1960 earthquake as a beach resort, with Paradise Valley behind it and the Souss-Massa flamingo estuary south.'],
  OUJ: ['The east', 'L’Oriental', 'desert',
    'Oujda on the Algerian border, the Beni Snassen gorges, the Saidia beach strip and the oasis at Figuig, which almost nobody reaches.'],
  DAK: ['Dakhla & the far south', 'Dakhla et le sud', 'coastal',
    'A lagoon on a desert peninsula where the trade wind blows three hundred days a year, which has made it one of the kitesurfing capitals of the world.']
};

/* ---------- places ---------- */
const MA_PLACES = {

  /* ===================== MARRAKESH ===================== */
  'MRK-jemaa-el-fna': ['Jemaa el-Fna','MRK','souk',31.6258,-7.9891,10,['urban'],['friends','couple','family'],['unesco','souk','food','music','crowds','hassle','medina','heat'],
    'Empty-looking by day and a hundred food stalls, storytellers, musicians and snake charmers by dusk, which UNESCO listed as intangible heritage in 2001.'],
  'MRK-medina-souks': ['The Marrakesh souks','MRK','souk',31.6300,-7.9870,9,['urban'],['couple','friends','solo'],['souk','crafts','carpets','leather','medina','crowds','hassle','unesco'],
    'Eighteen trade souks running north from the square, still arranged by craft, with the dyers’ lane and the ironmongers where they have always been.'],
  'MRK-koutoubia': ['Koutoubia Mosque','MRK','mosque',31.6236,-7.9930,8,['urban'],['couple','family','solo'],['mosque','historic','unesco','medina'],
    'A seventy-seven metre minaret of 1195 that every other Almohad tower copied, including the Giralda in Seville and the Hassan Tower in Rabat.'],
  'MRK-bahia-palace': ['Bahia Palace','MRK','palace',31.6217,-7.9830,8,['urban'],['couple','family','solo'],['palace','historic','crafts','medina','crowds'],
    'A hundred and fifty rooms built in the 1860s and 1890s for a grand vizier who had been a slave, with painted cedar ceilings in every one.'],
  'MRK-jardin-majorelle': ['Jardin Majorelle','MRK','garden',31.6417,-8.0030,8,['urban'],['couple','family','solo'],['garden','art','modern','crowds','museum'],
    'Cobalt blue buildings in a cactus garden planted by a French painter from 1923, bought by Yves Saint Laurent in 1980 and open ever since.'],
  'MRK-ben-youssef': ['Medersa Ben Youssef','MRK','medersa',31.6320,-7.9870,8,['urban'],['couple','solo','family'],['medersa','historic','crafts','medina','unesco'],
    'A sixteenth-century Quranic college for nine hundred students, with carved cedar, stucco and zellij in every surface of the courtyard.'],
  'MRK-saadian-tombs': ['Saadian Tombs','MRK','tomb',31.6177,-7.9890,7,['urban'],['couple','solo','family'],['historic','tomb','medina','crowds'],
    'Sealed up around 1700 and forgotten until an aerial survey found them in 1917, with a chamber of twelve marble columns over a sultan’s grave.'],
  'MRK-yves-saint-laurent': ['Musée Yves Saint Laurent','MRK','museum',31.6410,-8.0030,7,['urban'],['couple','solo','friends'],['museum','art','modern','crowds'],
    'A terracotta brick building of 2017 next to the Majorelle garden, holding five thousand garments and rotating about fifty at a time.'],
  'MRK-el-badi': ['El Badi Palace','MRK','palace',31.6180,-7.9860,6,['urban'],['couple','family','solo'],['palace','historic','ruin','medina','birding'],
    'Stripped to its walls within a century of being finished, when a later sultan took the marble to Meknes, with storks nesting on what is left.'],
  'MRK-menara-gardens': ['Menara Gardens','MRK','garden',31.6130,-8.0190,5,['urban'],['family','couple','solo'],['garden','historic','heat'],
    'A twelfth-century olive grove round a reservoir with a pavilion at one end, which is where the city walks in the evening.'],
  'MRK-gueliz': ['Gueliz','MRK','city',31.6400,-8.0100,6,['urban'],['couple','friends','solo'],['modern','food','nightlife','art','shopping'],
    'The new town the French laid out in 1913, with galleries, cafés, concept stores and the only wide pavements in Marrakesh.'],
  'MRK-ourika-valley': ['Ourika Valley','MRK','valley',31.2500,-7.7700,6,['mountain'],['family','friends','couple'],['berber','hiking','falls','rural','mountain','road'],
    'The closest Atlas valley to the city, an hour up, with a river, seven waterfalls at Setti Fatma and a great many riverside restaurants.'],
  'MRK-agafay': ['Agafay Desert','MRK','desert',31.3600,-8.2000,6,['desert'],['couple','friends','group'],['desert','camel','darksky','remote','heat'],
    'A stone desert of bare hills forty minutes from the city, with no sand at all, which is where the camps are if the Sahara is too far.'],

  /* ===================== FES & MEKNES ===================== */
  'FES-fes-el-bali': ['Fes el-Bali','FES','medina',34.0631,-4.9780,10,['urban'],['couple','solo','friends'],['unesco','medina','souk','crafts','historic','crowds','hassle'],
    'The largest car-free urban area in the world: around nine thousand lanes, founded in 789, and a place where you will get lost on purpose and then not on purpose.'],
  'FES-chouara-tannery': ['Chouara Tannery','FES','tannery',34.0660,-4.9700,8,['urban'],['couple','friends','solo'],['leather','crafts','medina','crowds','historic','hassle'],
    'Stone vats of dye and lime worked by hand since the eleventh century, seen from the terraces of the leather shops that surround it.'],
  'FES-al-qarawiyyin': ['Al-Qarawiyyin','FES','mosque',34.0647,-4.9733,8,['urban'],['solo','couple','family'],['mosque','historic','unesco','medina','museum'],
    'Founded in 859 by Fatima al-Fihri, and recognised as the oldest existing degree-granting university in the world, with a library you can now visit.'],
  'FES-bou-inania': ['Medersa Bou Inania','FES','medersa',34.0630,-4.9800,7,['urban'],['couple','solo','family'],['medersa','historic','crafts','medina'],
    'The only medersa in Fes with its own minaret, from the 1350s, with a water clock on the wall opposite that nobody has worked out how to restart.'],
  'FES-volubilis': ['Volubilis','FES','ruin',34.0740,-5.5540,8,['rural'],['couple','family','solo'],['unesco','roman','ruin','historic','heat','rural'],
    'The best Roman site in Morocco, with mosaic floors still in the ground where they were laid and a basilica standing to its upper windows.'],
  'FES-meknes': ['Meknes','FES','city',33.8930,-5.5470,7,['urban'],['couple','family','solo'],['imperial','unesco','medina','historic','souk','food'],
    'Moulay Ismail moved the capital here in 1672 and built forty kilometres of wall, granaries for twelve thousand horses and a gate of some ambition.'],
  'FES-moulay-idriss': ['Moulay Idriss Zerhoun','FES','town',34.0550,-5.5250,7,['mountain','rural'],['couple','solo','family'],['historic','medina','rural','mountain','festival'],
    'The holiest town in Morocco, built round the tomb of the man who founded the first Muslim dynasty here in 788, on two hills above Volubilis.'],
  'FES-bab-boujloud': ['Bab Boujloud','FES','medina',34.0620,-4.9830,6,['urban'],['couple','friends','solo'],['medina','historic','food','crowds','souk'],
    'The blue gate of 1913, blue on the outside for Fes and green on the inside for Islam, which is where most people first walk into the medina.'],
  'FES-dar-batha': ['Dar Batha Museum','FES','museum',34.0610,-4.9820,5,['urban'],['solo','couple','family'],['museum','crafts','pottery','historic','garden'],
    'A nineteenth-century palace holding the Fes blue ceramics, carved wood taken from collapsing medersas, and an Andalusi garden to sit in.'],
  'FES-sefrou': ['Sefrou','FES','town',33.8300,-4.8300,5,['mountain','rural'],['solo','couple','family'],['jewish','medina','rural','festival','falls'],
    'A small medina in the foothills with a well-preserved mellah, a waterfall above it, and a cherry festival in June that is nearly a century old.'],

  /* ===================== RABAT & SALÉ ===================== */
  'RAB-kasbah-oudayas': ['Kasbah des Oudayas','RAB','kasbah',34.0300,-6.8370,8,['urban','water'],['couple','family','solo'],['unesco','kasbah','andalusi','historic','garden','coastal'],
    'A twelfth-century citadel over the river mouth, with lanes painted blue and white by Andalusi refugees and a garden the French laid out inside.'],
  'RAB-hassan-tower': ['Hassan Tower','RAB','mosque',34.0240,-6.8220,7,['urban'],['couple','family','solo'],['unesco','mosque','historic','ruin'],
    'The minaret of a mosque begun in 1195 that would have been the largest in the world, abandoned at forty-four metres when the sultan died.'],
  'RAB-chellah': ['Chellah','RAB','ruin',34.0070,-6.8210,7,['urban','rural'],['couple','solo','family'],['roman','ruin','historic','garden','birding'],
    'A Roman town, then a Merinid necropolis, now a walled garden of fig trees and broken minarets with a very large colony of storks on top.'],
  'RAB-rabat-medina': ['Rabat medina','RAB','medina',34.0260,-6.8370,6,['urban'],['solo','couple','family'],['medina','souk','crafts','carpets','food'],
    'Smaller, flatter and far less pressured than Fes or Marrakesh, laid out by Andalusi refugees on a grid, which is unusual here.'],
  'RAB-mohammed-vi-museum': ['Musée Mohammed VI','RAB','museum',34.0200,-6.8330,6,['urban'],['couple','solo','family'],['museum','art','modern'],
    'The first museum built in Morocco since independence, opened in 2014, holding the national collection of modern and contemporary art.'],
  'RAB-sale-medina': ['Salé','RAB','medina',34.0530,-6.8140,5,['urban','water'],['solo','couple','family'],['medina','historic','crafts','pottery','coastal'],
    'Across the river and a different city, a corsair republic in the seventeenth century, with a medersa of 1341 and a pottery quarter.'],
  'RAB-grand-theatre': ['Grand Théâtre de Rabat','RAB','museum',34.0180,-6.8260,5,['urban'],['couple','friends','solo'],['modern','art','music'],
    'Zaha Hadid’s last major design, a white concrete curve on the river bank seating eighteen hundred, finished after her death.'],
  'RAB-plage-temara': ['Temara & the Rabat beaches','RAB','beach',33.9200,-6.9100,4,['water','beach'],['family','couple','friends'],['beach','coastal','surf'],
    'A run of Atlantic beaches south of the capital, with reliable surf, cold water and a lot of Rabat on them at the weekend.'],

  /* ===================== CASABLANCA ===================== */
  'CAS-hassan-ii-mosque': ['Hassan II Mosque','CAS','mosque',33.6080,-7.6330,9,['urban','water'],['family','couple','solo'],['mosque','modern','coastal','crowds','historic'],
    'Finished in 1993 with a two hundred and ten metre minaret, room for twenty-five thousand inside, a glass floor over the sea and guided tours for non-Muslims.'],
  'CAS-art-deco-centre': ['Casablanca art deco','CAS','city',33.5930,-7.6180,7,['urban'],['solo','couple','friends'],['modern','historic','museum','art'],
    'A whole downtown of 1920s and 1930s Mauresque and art deco built under the protectorate, much of it faded and some of it being restored.'],
  'CAS-old-medina': ['Casablanca old medina','CAS','medina',33.6030,-7.6180,5,['urban','water'],['solo','couple'],['medina','souk','food','coastal'],
    'Small, eighteenth-century and entirely unpolished, wedged between the port and the new town, where the city actually buys its fish.'],
  'CAS-corniche-ain-diab': ['Corniche Aïn Diab','CAS','coast',33.5950,-7.6700,5,['water','beach'],['friends','family','couple'],['coastal','beach','nightlife','food','surf'],
    'The seafront strip west of the mosque, with beach clubs, the city’s nightlife and a long Atlantic break at the end of it.'],
  'CAS-mahkama-du-pacha': ['Mahkama du Pacha','CAS','palace',33.5800,-7.6190,5,['urban'],['couple','solo','family'],['crafts','historic','modern','palace'],
    'A 1950s courthouse and reception hall built in traditional technique by Fes craftsmen, with sixty-four rooms of carved cedar and zellij.'],
  'CAS-villa-des-arts': ['Villa des Arts','CAS','museum',33.5890,-7.6350,4,['urban'],['solo','couple'],['art','museum','modern','garden'],
    'An art deco villa of 1934 turned gallery, showing Moroccan modern painting, with a garden that is one of the quietest places in the city.'],

  /* ===================== TANGIER & THE NORTH ===================== */
  'TAN-tangier-medina': ['Tangier medina','TAN','medina',35.7870,-5.8120,7,['urban','water'],['couple','solo','friends'],['medina','souk','historic','coastal','food','music'],
    'An international zone from 1923 to 1956, governed by nine powers at once, which is why Burroughs, Bowles and a great many others washed up here.'],
  'TAN-cap-spartel': ['Cap Spartel & the Caves of Hercules','TAN','coast',35.7900,-5.9200,7,['water','beach'],['family','couple','friends'],['coastal','cave','historic','beach','crowds'],
    'The northwest corner of Africa, where the Mediterranean and the Atlantic meet, with a sea cave whose mouth is shaped like a map of Africa.'],
  'TAN-tetouan': ['Tetouan','TAN','medina',35.5760,-5.3680,7,['mountain','urban'],['couple','solo','family'],['unesco','medina','andalusi','crafts','historic','souk'],
    'The whitest medina in Morocco, built by refugees from Granada, with a Spanish colonial new town beside it and an art school from 1945.'],
  'TAN-asilah': ['Asilah','TAN','town',35.4650,-6.0350,7,['water','beach'],['couple','family','solo'],['medina','coastal','art','beach','festival','historic'],
    'A Portuguese-walled town on the Atlantic where the medina walls are repainted by invited muralists every August and then left for a year.'],
  'TAN-larache-lixus': ['Larache & Lixus','TAN','ruin',35.2000,-6.1500,5,['water','rural'],['solo','couple','family'],['roman','ruin','coastal','historic','medina'],
    'A Phoenician and Roman town above a river mouth, with garum factories where the fish sauce was made, and a Spanish-built port town below.'],
  'TAN-al-hoceima': ['Al Hoceima','TAN','coast',35.2500,-3.9300,6,['water','beach','mountain'],['family','couple','friends'],['beach','coastal','park','remote','birding'],
    'A Mediterranean bay backed by a national park of limestone cliffs, with ospreys on them and some of the clearest water in the country.'],
  'TAN-cap-malabata': ['Cap Malabata','TAN','coast',35.8100,-5.7400,4,['water','beach'],['couple','family','solo'],['coastal','beach','historic'],
    'The headland east of Tangier with a ruined folly castle, a lighthouse and Spain visible across fourteen kilometres of strait.'],
  'TAN-ksar-el-kebir': ['Moulay Bousselham','TAN','lagoon',34.8800,-6.2900,5,['water'],['solo','couple','family'],['birding','lagoon','coastal','wildlife','rural'],
    'The Merja Zerga lagoon, a Ramsar site, with flamingos, spoonbills and the last Moroccan wintering ground of the slender-billed curlew.'],

  /* ===================== CHEFCHAOUEN & THE RIF ===================== */
  'CHE-chefchaouen': ['Chefchaouen','CHE','medina',35.1710,-5.2700,9,['mountain'],['couple','friends','family'],['medina','crafts','mountain','crowds','historic','hiking','food'],
    'Painted in every blue from powder to indigo, repainted constantly, on a steep slope in the Rif with two peaks behind it.'],
  'CHE-akchour': ['Akchour waterfalls','CHE','falls',35.2900,-5.1900,8,['mountain','forest'],['friends','family','couple'],['falls','hiking','forest','park','rural'],
    'A river walk from the dam to a big cascade, with a natural rock bridge called God’s Bridge on a separate path up the other branch.'],
  'CHE-talassemtane': ['Talassemtane National Park','CHE','np',35.1500,-5.1500,6,['mountain','forest'],['friends','solo','couple'],['park','hiking','forest','remote','wildlife','mountain'],
    'Moroccan fir found nowhere else, cedar and cork oak over limestone, with Barbary macaques and the trails that Chefchaouen is the gateway to.'],
  'CHE-jebel-el-kelaa': ['Jebel el-Kelaa','CHE','mountain',35.1900,-5.2600,6,['mountain'],['friends','solo'],['hiking','mountain','rural','park'],
    'The peak directly above Chefchaouen at one thousand six hundred and sixteen metres, a long steep day up and back, with the whole Rif from the top.'],
  'CHE-spanish-mosque': ['The Spanish Mosque','CHE','mosque',35.1680,-5.2620,6,['mountain'],['couple','friends','solo'],['hiking','historic','mountain','crowds'],
    'A 1920s mosque on the hill opposite, never used, reached in twenty minutes uphill, which is where the town goes to watch the sun go down.'],
  'CHE-ouazzane': ['Ouazzane','CHE','town',34.7900,-5.5800,4,['mountain','rural'],['solo','couple'],['historic','rural','crafts','jewish','medina'],
    'A green and white hill town that was a centre of a Sufi order, with a long Jewish pilgrimage tradition and olive oil pressed everywhere.'],

  /* ===================== THE HIGH ATLAS ===================== */
  'ATH-toubkal': ['Jebel Toubkal','ATH','mountain',31.0600,-7.9150,9,['mountain'],['friends','solo','couple'],['mountain','hiking','climbing','berber','park','remote','darksky'],
    'The highest peak in North Africa at four thousand one hundred and sixty-seven metres, two days up and back from Imlil, with crampons needed until May.'],
  'ATH-imlil': ['Imlil','ATH','village',31.1370,-7.9190,8,['mountain'],['friends','family','couple'],['berber','hiking','mountain','rural','park','food'],
    'A walnut-growing village at one thousand seven hundred and forty metres that is the trailhead for Toubkal, with mules still doing the carrying.'],
  'ATH-tizi-n-tichka': ['Tizi n’Tichka','ATH','pass',31.2900,-7.3700,8,['mountain'],['friends','couple','family'],['pass','road','mountain','berber','remote'],
    'The two thousand two hundred and sixty metre pass from Marrakesh to the south, rebuilt in the 2010s, with the Sahara side opening up at the top.'],
  'ATH-ait-bougmez': ['Aït Bougmez','ATH','valley',31.6700,-6.4000,8,['mountain','rural'],['friends','couple','solo'],['berber','hiking','rural','remote','mountain','darksky'],
    'The happy valley, a green trench of terraced fields and flat-roofed earth villages at one thousand eight hundred metres, reached down one road.'],
  'ATH-ouzoud': ['Ouzoud Falls','ATH','falls',32.0150,-6.7190,8,['mountain','forest'],['family','friends','couple'],['falls','wildlife','hiking','crowds','rural'],
    'A hundred and ten metres in three tiers into a gorge, with Barbary macaques in the olive trees and rafts that take you under the spray.'],
  'ATH-toubkal-np': ['Toubkal National Park','ATH','np',31.1000,-7.9000,7,['mountain'],['friends','solo','couple'],['park','hiking','mountain','berber','ski','remote','darksky'],
    'Morocco’s first national park, from 1942, with the Toubkal massif, the Tazaghart plateau and a ski touring season from February.'],
  'ATH-telouet': ['Telouet Kasbah','ATH','kasbah',31.2900,-7.2300,7,['mountain'],['couple','solo','family'],['kasbah','historic','remote','road','mountain','berber'],
    'The Glaoui family ruled the south from here until 1956, and the painted and stuccoed reception rooms survive while the rest melts back into earth.'],
  'ATH-oukaimeden': ['Oukaïmeden','ATH','mountain',31.1950,-7.8580,6,['mountain'],['friends','family','couple'],['ski','mountain','hiking','berber','prehistory','darksky'],
    'Africa’s highest ski resort at over three thousand metres, with Bronze Age rock carvings of elephants and rhinoceros on the slabs below the lift.'],
  'ATH-setti-fatma': ['Setti Fatma','ATH','village',31.2240,-7.6700,5,['mountain'],['family','friends','couple'],['falls','hiking','berber','rural','mountain'],
    'At the head of the Ourika valley, with seven waterfalls up a scramble behind it and a great many tagine restaurants built over the river.'],
  'ATH-m-goun': ['M’Goun massif','ATH','mountain',31.5200,-6.4000,6,['mountain'],['friends','solo'],['mountain','hiking','remote','berber','gorge','darksky'],
    'The second highest in Morocco at four thousand and seventy-one metres, with a five-day traverse through gorges where you walk in the river.'],
  'ATH-tin-mal': ['Tin Mal Mosque','ATH','mosque',30.9800,-8.3400,6,['mountain'],['solo','couple','family'],['mosque','historic','remote','berber','mountain'],
    'The twelfth-century Almohad mosque where the dynasty began, roofless, in a side valley, and one of only a few in Morocco non-Muslims may enter.'],

  /* ===================== THE MIDDLE ATLAS ===================== */
  'ATM-ifrane': ['Ifrane','ATM','town',33.5330,-5.1060,6,['mountain','forest'],['family','couple','solo'],['forest','mountain','ski','modern','rural'],
    'Built by the French in 1929 with pitched roofs and gardens, at one thousand six hundred and sixty-five metres, where it snows properly every winter.'],
  'ATM-cedar-forest': ['Cèdre Gouraud & the Azrou cedars','ATM','forest',33.4200,-5.1800,7,['mountain','forest'],['family','couple','friends'],['forest','wildlife','rural','mountain','hiking'],
    'The largest cedar forest in Africa, with Barbary macaques along the road, which people feed and should not, and trees over eight hundred years old.'],
  'ATM-ouzoud-middle': ['Ouzoud to Bin el Ouidane','ATM','lake',32.1000,-6.4600,5,['mountain','water'],['couple','family','friends'],['lake','mountain','road','rural','remote'],
    'A turquoise reservoir under the Atlas with a dam of 1953, used for watersports, on the road between the falls and Beni Mellal.'],
  'ATM-aguelmame-sidi-ali': ['Aguelmame Sidi Ali','ATM','lake',33.0600,-5.0000,5,['mountain','water'],['solo','couple','friends'],['lake','birding','remote','rural','darksky','mountain'],
    'A volcanic crater lake at two thousand metres on the high plateau, with nomad tents around it in summer and almost nothing built.'],
  'ATM-sources-oum-rbia': ['Sources de l’Oum er-Rbia','ATM','spring',32.9000,-5.2000,5,['mountain','forest'],['family','friends','couple'],['falls','forest','rural','hiking','mountain'],
    'Forty springs coming out of a cliff face at once to form the country’s longest river, with a path and a lot of plank restaurants.'],
  'ATM-khenifra': ['Khenifra & Ajdir','ATM','town',32.9400,-5.6700,4,['mountain','forest'],['solo','couple'],['berber','rural','forest','park','remote'],
    'A red-painted Amazigh town on the Oum er-Rbia, the capital of the Zayane confederation that held out against the French until 1921.'],
  'ATM-moulay-yacoub': ['Moulay Yacoub','ATM','spring',34.0800,-5.1800,4,['mountain','rural'],['solo','couple','family'],['springs','rural','historic'],
    'Thermal baths twenty kilometres from Fes where the water comes out at fifty-four degrees, used for skin and rheumatic complaints and very local.'],

  /* ===================== THE ANTI-ATLAS ===================== */
  'ATA-tafraoute': ['Tafraoute','ATA','town',29.7200,-8.9700,8,['mountain','desert'],['friends','couple','solo'],['berber','mountain','hiking','climbing','rural','remote','darksky'],
    'Pink granite boulders the size of buildings around an almond valley, with villages in the rocks and a February blossom festival.'],
  'ATA-painted-rocks': ['Les Pierres Bleues','ATA','desert',29.6800,-9.0100,6,['desert','mountain'],['friends','couple','solo'],['desert','art','hiking','remote','rural'],
    'A Belgian artist painted a field of boulders blue in 1984 with eighteen tonnes of paint, and the colour is kept up by locals.'],
  'ATA-ait-mansour': ['Aït Mansour gorge','ATA','gorge',29.5700,-8.9700,6,['mountain','desert'],['couple','friends','solo'],['gorge','oasis','road','remote','rural','berber'],
    'A palm oasis along the bottom of a red gorge south of Tafraoute, with earth villages in the walls and a single track through it.'],
  'ATA-tiznit': ['Tiznit','ATA','town',29.6970,-9.7320,5,['desert','water'],['solo','couple','family'],['medina','crafts','souk','historic','rural'],
    'Five kilometres of pisé wall round a silver town, where the jewellery souk is the main business and has been since the 1880s.'],
  'ATA-sidi-ifni': ['Sidi Ifni','ATA','town',29.3800,-10.1700,6,['water','beach'],['couple','solo','friends'],['coastal','beach','surf','modern','historic','remote'],
    'A Spanish art deco town on a cliff, held by Spain until 1969, with faded blue and white buildings and an enormous beach below.'],
  'ATA-legzira': ['Legzira beach','ATA','beach',29.4300,-10.0400,6,['water','beach'],['couple','friends','solo'],['beach','coastal','surf','remote','cliff'],
    'Red sandstone arches over the sand at low tide, one of which fell in 2016, on a long empty beach south of Sidi Ifni.'],
  'ATA-amtoudi': ['Amtoudi','ATA','ksar',29.2500,-9.1700,5,['mountain','desert'],['solo','friends','couple'],['kasbah','remote','hiking','oasis','berber','darksky'],
    'A granary fortress on a crag above a palm gorge, built to hold the valley’s grain and defensible for a year, reached on foot or by mule.'],
  'ATA-tata': ['Tata & the Akka oases','ATA','oasis',29.7500,-7.9700,4,['desert','water'],['solo','friends'],['oasis','desert','remote','prehistory','heat','darksky'],
    'A chain of palm oases along the southern edge of the Anti-Atlas, with prehistoric rock carvings in the hills and very few visitors.'],

  /* ===================== DADES, TODRA & OUARZAZATE ===================== */
  'DAD-ait-benhaddou': ['Aït Benhaddou','DAD','ksar',31.0470,-7.1310,10,['desert','mountain'],['couple','family','friends'],['unesco','kasbah','film','historic','crowds','desert','heat'],
    'A fortified earth village stacked up a hillside above the river, used in a long list of films, with a handful of families still living in it.'],
  'DAD-todra-gorge': ['Todra Gorge','DAD','gorge',31.5900,-5.5900,9,['mountain','desert'],['friends','couple','family'],['gorge','climbing','hiking','oasis','road','desert'],
    'Limestone walls three hundred metres high closing to ten metres apart, with a road and a stream through the bottom and bolted routes on both sides.'],
  'DAD-dades-gorge': ['Dades Gorge','DAD','gorge',31.5500,-5.9500,8,['mountain','desert'],['couple','friends','family'],['gorge','road','kasbah','hiking','darksky','rural'],
    'A road of tight hairpins climbing through red rock and eroded formations called monkey fingers, with kasbahs at every bend of the valley.'],
  'DAD-ouarzazate': ['Ouarzazate','DAD','town',30.9200,-6.9100,7,['desert'],['family','couple','solo'],['film','kasbah','desert','historic','heat','museum'],
    'The film capital, with two working studios, a seventeenth-century Glaoui kasbah at Taourirt and the road to everywhere in the south.'],
  'DAD-skoura': ['Skoura','DAD','oasis',31.0600,-6.5500,7,['desert','water'],['couple','solo','family'],['oasis','kasbah','rural','darksky','birding','heat'],
    'A palm grove of forty square kilometres with kasbahs hidden inside it, including Amerhidil, which is on the fifty-dirham note.'],
  'DAD-noor-solar': ['Noor Ouarzazate','DAD','desert',31.0300,-6.8700,5,['desert'],['solo','family','friends'],['modern','desert','heat','remote'],
    'One of the largest concentrated solar plants in the world, with a two hundred and forty-seven metre tower and mirrors across three thousand hectares.'],
  'DAD-valley-roses': ['Valley of Roses','DAD','valley',31.2300,-6.1300,6,['mountain','desert'],['couple','family','friends'],['rural','festival','oasis','hiking','road'],
    'Damask roses grown along the Dades for distillation, picked by hand in May, with a festival at Kelaat M’Gouna at the end of the harvest.'],
  'DAD-tamdaght': ['Tamdaght','DAD','kasbah',31.0700,-7.1300,5,['desert','mountain'],['solo','couple'],['kasbah','film','remote','historic','rural'],
    'A Glaoui kasbah with storks on the towers a few kilometres above Aït Benhaddou, mostly collapsing, and almost nobody there.'],
  'DAD-tizi-n-tinififft': ['Tizi n’Tinififft','DAD','pass',30.8000,-6.7000,4,['mountain','desert'],['friends','couple','solo'],['pass','road','desert','remote'],
    'The seventeen hundred metre pass between Ouarzazate and Agdz where the Draa valley first appears below in a line of green.'],

  /* ===================== THE SAHARA ===================== */
  'SAH-erg-chebbi': ['Erg Chebbi','SAH','dunes',31.1000,-4.0100,10,['desert'],['couple','friends','family'],['dunes','camel','desert','darksky','heat','remote'],
    'Twenty-two kilometres of sand sea with dunes up to a hundred and fifty metres, reached from Merzouga, which is the accessible Sahara.'],
  'SAH-erg-chigaga': ['Erg Chigaga','SAH','dunes',29.9000,-6.0000,9,['desert'],['friends','couple','solo'],['dunes','camel','desert','darksky','remote','heat'],
    'Larger, higher and much harder to reach than Chebbi, two hours of off-road from M’Hamid, with far fewer camps and no road at all.'],
  'SAH-merzouga': ['Merzouga','SAH','village',31.0990,-4.0130,8,['desert'],['family','couple','friends'],['desert','camel','dunes','music','darksky','heat'],
    'The village at the foot of Erg Chebbi, with gnawa musicians descended from enslaved West Africans and a seasonal salt lake full of flamingos.'],
  'SAH-draa-valley': ['Draa Valley','SAH','oasis',30.3000,-6.2000,8,['desert','water'],['couple','friends','solo'],['oasis','kasbah','road','desert','rural','heat','darksky'],
    'Two hundred kilometres of palm groves and earth ksour along Morocco’s longest river, between Agdz and M’Hamid, with the desert on both sides.'],
  'SAH-tinghir': ['Tinghir','SAH','oasis',31.5140,-5.5330,6,['desert','water'],['solo','couple','family'],['oasis','kasbah','rural','jewish','heat'],
    'A thirty-kilometre palm oasis below the Todra gorge, with an abandoned kasbah quarter above it and a mellah inside that.'],
  'SAH-rissani': ['Rissani','SAH','town',31.2800,-4.2700,6,['desert'],['solo','friends','couple'],['souk','market','historic','desert','heat','rural'],
    'The last of a chain of caravan capitals, with a donkey-park souk three days a week and the ruins of Sijilmassa, the gold entrepôt, beside it.'],
  'SAH-khamlia': ['Khamlia','SAH','village',31.0500,-4.0000,5,['desert'],['couple','family','friends'],['music','desert','berber','remote','heat'],
    'A village south of Merzouga founded by descendants of enslaved people from Mali, where gnawa is played every afternoon in a bare room.'],
  'SAH-mhamid': ['M’Hamid el Ghizlane','SAH','village',29.8260,-5.7230,6,['desert','water'],['friends','couple','solo'],['desert','camel','oasis','remote','darksky','heat','festival'],
    'The end of the tarmac, where the Draa disappears into the sand, with a desert music festival in March and Chigaga two hours beyond.'],
  'SAH-figuig': ['Figuig','SAH','oasis',32.1100,-1.2300,5,['desert','water'],['solo','couple'],['oasis','remote','historic','heat','darksky','rural'],
    'Seven fortified ksour round two hundred thousand palms against the Algerian border, with the frontier closed and the town left on its own.'],
  'SAH-zagora': ['Zagora','SAH','town',30.3320,-5.8380,5,['desert','water'],['family','couple','friends'],['desert','camel','oasis','heat','historic'],
    'The sign that said Timbuktu, fifty-two days, by camel, which is gone now, in a date-growing town that is the usual first desert stop.'],

  /* ===================== ESSAOUIRA & THE ATLANTIC ===================== */
  'ESS-essaouira': ['Essaouira','ESS','medina',31.5130,-9.7700,9,['water','beach'],['couple','friends','family'],['unesco','medina','coastal','music','windsurf','food','crafts','festival'],
    'An eighteenth-century grid inside sea walls, designed by a French engineer, with a working fishing port, blue boats and wind almost every day.'],
  'ESS-essaouira-beach': ['Essaouira beach','ESS','beach',31.5000,-9.7700,7,['beach','water'],['friends','family','couple'],['beach','windsurf','surf','coastal'],
    'Eight kilometres of flat sand with the trade wind blowing along it, which makes it one of the most reliable windsurf and kite spots in Africa.'],
  'ESS-sidi-kaouki': ['Sidi Kaouki','ESS','beach',31.3500,-9.8000,6,['beach','water'],['friends','couple','solo'],['surf','beach','coastal','remote','rural'],
    'A long exposed beach twenty-five kilometres south with a marabout tomb on the point, consistent swell and very little built behind it.'],
  'ESS-taghazout': ['Taghazout','ESS','village',30.5440,-9.7100,8,['water','beach'],['friends','couple','solo'],['surf','beach','coastal','food','nightlife'],
    'A fishing village that became Morocco’s surf capital, with Anchor Point and Killer Point either side and a season from September to April.'],
  'ESS-argan-country': ['The argan forest','ESS','forest',30.9000,-9.4000,6,['rural','desert'],['couple','family','solo'],['argan','forest','rural','crafts','wildlife'],
    'Eight hundred thousand hectares of a tree that grows nowhere else, a UNESCO biosphere reserve, with women’s cooperatives pressing the oil by hand.'],
  'ESS-oualidia': ['Oualidia','ESS','lagoon',32.7300,-9.0300,6,['water','beach'],['couple','family','solo'],['lagoon','beach','coastal','birding','food','surf'],
    'A sheltered crescent lagoon behind a reef, which is where Morocco’s oysters are grown and where the royal family used to summer.'],
  'ESS-safi': ['Safi','ESS','town',32.3000,-9.2400,5,['water','urban'],['solo','couple','family'],['pottery','crafts','surf','coastal','historic','medina'],
    'The pottery capital, with a hill of kilns above the medina, a Portuguese fortress on the sea and a heavy right-hand point break north of town.'],
  'ESS-imsouane': ['Imsouane','ESS','village',30.8400,-9.8200,6,['water','beach'],['friends','couple','solo'],['surf','beach','coastal','remote','rural'],
    'A bay with one of the longest right-hand waves in Africa, rideable for several hundred metres, in a village of blue fishing boats.'],
  'ESS-el-jadida': ['El Jadida','ESS','fort',33.2560,-8.5060,6,['water','urban'],['family','couple','solo'],['unesco','fort','historic','coastal','beach','medina'],
    'A Portuguese sea fortress of 1514 with a vaulted underground cistern whose pillars and skylight reflect in a few centimetres of water.'],

  /* ===================== AGADIR & THE SOUSS ===================== */
  'AGA-agadir': ['Agadir','AGA','city',30.4278,-9.5981,6,['water','beach'],['family','couple','group'],['beach','coastal','modern','nightlife','food'],
    'Flattened by an earthquake in 1960 that killed a third of the population, rebuilt entirely as a resort, with ten kilometres of sheltered sand.'],
  'AGA-paradise-valley': ['Paradise Valley','AGA','gorge',30.6600,-9.5000,7,['mountain','forest'],['friends','family','couple'],['gorge','hiking','falls','rural','berber','road'],
    'A palm gorge in the Atlas foothills with pools cut into the rock, reached up a winding road from Taghazout, and best after winter rain.'],
  'AGA-souss-massa': ['Souss-Massa National Park','AGA','np',30.1000,-9.6500,7,['water','desert'],['solo','couple','family'],['park','birding','wildlife','coastal','remote','lagoon'],
    'Dunes and two river mouths holding the last wild northern bald ibises in the world, around six hundred of them, plus oryx in a fenced reserve.'],
  'AGA-taroudant': ['Taroudant','AGA','medina',30.4700,-8.8800,6,['desert','rural'],['couple','solo','family'],['medina','souk','historic','rural','heat','crafts'],
    'Seven kilometres of intact red earth walls round a market town, often called little Marrakesh, with none of the pressure of the real one.'],
  'AGA-tiout': ['Tiout oasis','AGA','oasis',30.4000,-8.6600,5,['water','desert'],['couple','family','solo'],['oasis','kasbah','rural','prehistory','heat'],
    'A palm oasis under a ruined kasbah east of Taroudant, with Neolithic rock carvings above it and a waterway you can walk the length of.'],
  'AGA-imouzzer-ida-outanane': ['Imouzzer Ida Outanane','AGA','falls',30.6700,-9.4800,5,['mountain','forest'],['friends','couple','family'],['falls','rural','hiking','argan','berber','road'],
    'A honey-producing village above Paradise Valley with a waterfall that runs hard in spring and is a cliff face by August.'],
  'AGA-crocoparc': ['Agadir old kasbah','AGA','kasbah',30.4400,-9.6300,5,['water','urban'],['family','couple','solo'],['kasbah','historic','coastal','modern'],
    'The 1540 hilltop fort that survived the earthquake when the town below did not, reopened in 2023 with a cable car up to it.'],
  'AGA-massa-beach': ['Plage de Massa','AGA','beach',30.0500,-9.6700,4,['beach','water'],['solo','couple','family'],['beach','birding','remote','coastal','park'],
    'An empty river-mouth beach inside the national park, with birds on the lagoon behind and no development of any kind.'],

  /* ===================== THE EAST ===================== */
  'OUJ-saidia': ['Saidia','OUJ','beach',35.0900,-2.2300,5,['water','beach'],['family','couple','friends'],['beach','coastal','resort','birding'],
    'Fourteen kilometres of Mediterranean sand on the Algerian border, backed by a marina development and a wetland reserve at the river mouth.'],
  'OUJ-beni-snassen': ['Beni Snassen gorges','OUJ','gorge',34.8300,-2.4000,5,['mountain','forest'],['solo','friends','couple'],['gorge','hiking','cave','remote','forest','road'],
    'The Zegzel and Charaa gorges cut through a limestone massif, with the Pigeon Cave where a hundred-thousand-year-old human jaw was found.'],
  'OUJ-oujda': ['Oujda','OUJ','city',34.6800,-1.9100,4,['desert','urban'],['solo','couple'],['medina','historic','music','food','souk'],
    'The eastern capital, Moroccan and Algerian by turns for a thousand years, with a raï music scene that crosses a border that is shut.'],
  'OUJ-berkane': ['Berkane & the Moulouya','OUJ','rural',34.9200,-2.3200,4,['rural','water'],['solo','family','couple'],['rural','birding','food','wildlife'],
    'Citrus country on the Moulouya, whose estuary is a Ramsar wetland with flamingos, terns and the last of the Mediterranean dune systems.'],
  'OUJ-debdou': ['Debdou','OUJ','town',33.9900,-3.0300,4,['mountain','rural'],['solo','couple'],['jewish','remote','rural','historic','mountain'],
    'A cliff-side town that was almost entirely Jewish into the 1950s, with the cemetery and the synagogue still there and the community gone.'],
  'OUJ-tazekka': ['Tazekka National Park','OUJ','np',34.1000,-4.2000,5,['mountain','forest'],['friends','solo','family'],['park','forest','cave','hiking','remote','wildlife'],
    'Cork oak and cedar on a limestone massif, with the Friouato cave, a shaft of about a hundred and eighty metres with five hundred steps down it.'],

  /* ===================== DAKHLA & THE FAR SOUTH ===================== */
  'DAK-dakhla-lagoon': ['Dakhla lagoon','DAK','lagoon',23.7000,-15.9400,8,['water','desert'],['friends','couple','solo'],['windsurf','lagoon','coastal','remote','birding','darksky'],
    'Forty kilometres of flat warm water behind a desert peninsula, with side-shore wind three hundred days a year and flamingos on the shallows.'],
  'DAK-dakhla-town': ['Dakhla','DAK','town',23.6850,-15.9570,6,['water','desert'],['friends','couple','solo'],['coastal','food','remote','heat','modern'],
    'A Spanish-built town on a sand spit, twelve hundred kilometres south of Agadir, where the fishing fleet lands octopus and the oysters are famous.'],
  'DAK-white-dune': ['The White Dune','DAK','dunes',23.9000,-15.8500,7,['desert','water'],['couple','friends','family'],['dunes','desert','lagoon','remote','darksky','heat'],
    'A sand dune standing in the lagoon, reachable on foot at low tide, which is the photograph everyone comes back from Dakhla with.'],
  'DAK-imlili': ['Imlili sebkha','DAK','desert',23.4000,-15.9000,5,['desert'],['solo','friends'],['desert','remote','wildlife','heat','darksky'],
    'A depression of about a hundred and seventy small salt pools in the desert, each holding fish that are marine species, ten kilometres from the sea.'],
  'DAK-laayoune': ['Laayoune','DAK','city',27.1500,-13.2000,4,['desert','water'],['solo'],['desert','remote','modern','heat'],
    'The largest city in Western Sahara, Spanish until 1975, with a Saharan climate, a long fog season and very few visitors who are not working.'],
  'DAK-tarfaya': ['Tarfaya','DAK','coast',27.9400,-12.9200,4,['water','desert'],['solo','couple'],['coastal','historic','remote','birding','museum'],
    'Where Saint-Exupéry ran the airmail stopover in 1927 and wrote Southern Mail, with a small museum and a wrecked ship on the beach.'],
  'DAK-plage-foum-labouir': ['Foum Labouir','DAK','beach',23.9300,-15.8100,5,['beach','water','desert'],['friends','couple','solo'],['surf','beach','coastal','remote','windsurf'],
    'A right-hand point break on the Atlantic side of the Dakhla peninsula, long, consistent and almost never crowded.']

};

/* ---------- ids, sorted by prominence then name ---------- */
const MA_PLACE_IDS = Object.keys(MA_PLACES).sort((a, b) => {
  const d = (MA_PLACES[b][5] || 0) - (MA_PLACES[a][5] || 0);
  return d !== 0 ? d : MA_PLACES[a][0].localeCompare(MA_PLACES[b][0]);
});

function maPlaceGet(id){
  const p = MA_PLACES[id];
  return p ? { id: id, name: p[0], abbr: p[1], kind: p[2], lat: p[3], lon: p[4],
               prom: p[5], land: p[6], who: p[7], flags: p[8], blurb: p[9],
               country: 'MA' } : null;
}

function maRegionName(code){ return (MA_REGIONS[code] || [])[0] || code; }
function maKindLabel(k){ return MA_KIND[k] || k; }

function maRegionPlaces(code){
  return MA_PLACE_IDS.filter(id => MA_PLACES[id][1] === code)
    .sort((a, b) => (MA_PLACES[b][5] || 0) - (MA_PLACES[a][5] || 0));
}

function maKmApart(a, b){
  if (!a || !b) return Infinity;
  const R = 6371, rad = Math.PI / 180;
  const dLat = (b.lat - a.lat) * rad, dLon = (b.lon - a.lon) * rad;
  const s = Math.sin(dLat / 2) ** 2 +
            Math.cos(a.lat * rad) * Math.cos(b.lat * rad) * Math.sin(dLon / 2) ** 2;
  return 2 * R * Math.asin(Math.sqrt(s));
}

/* ---------- geography helpers ----------

   Morocco runs from a Mediterranean coast to the Sahara in about
   six hundred kilometres, with a four-thousand-metre range in the
   middle of it. On a single day in April, Merzouga can be at
   thirty-five degrees while there is snow on the Toubkal refuge.
   The live panel needs to know which of those it is looking at.

   The other fact that matters here is the religious calendar.
   Ramadan moves back about eleven days a year against the
   Gregorian one, and it changes opening hours, what is served
   during daylight and how busy the evening is, so it is worked
   out rather than guessed at. */

const MA_COAST = [
  /* Mediterranean, west to east */
  [35.89,-5.31],[35.58,-5.27],[35.25,-4.28],[35.25,-3.93],[35.15,-2.93],
  [35.09,-2.23],
  /* Atlantic, north to south */
  [35.79,-5.92],[35.47,-6.03],[35.19,-6.15],[34.88,-6.29],[34.25,-6.60],
  [34.03,-6.84],[33.70,-7.39],[33.60,-7.63],[33.26,-8.51],[32.73,-9.03],
  [32.30,-9.24],[31.51,-9.77],[30.84,-9.82],[30.54,-9.71],[30.43,-9.60],
  [30.05,-9.67],[29.38,-10.17],[28.44,-11.34],[27.94,-12.92],[27.15,-13.20],
  [25.10,-14.82],[23.69,-15.96],[22.75,-16.03]
];

function maKmToCoast(p){
  if (!p) return Infinity;
  let best = Infinity;
  for (const c of MA_COAST){
    const d = maKmApart(p, { lat: c[0], lon: c[1] });
    if (d < best) best = d;
  }
  return best;
}

const MA_INLAND_KIND = {
  medina:1, souk:1, kasbah:1, ksar:1, riad:1, mosque:1, medersa:1, tomb:1,
  palace:1, museum:1, ruin:1, garden:1, tannery:1, mountain:1, pass:1,
  gorge:1, valley:1, oasis:1, dunes:1, desert:1, lake:1, falls:1, spring:1,
  forest:1
};

/* Regions with no coast at all. */
const MA_LANDLOCKED = { MRK:1, FES:1, CHE:1, ATH:1, ATM:1, DAD:1, SAH:1 };

function maMaybeCoastal(p){
  if (!p) return false;
  const f = p.flags || [];
  if (f.indexOf('coastal') !== -1 || f.indexOf('beach') !== -1
      || f.indexOf('surf') !== -1 || f.indexOf('windsurf') !== -1) return true;
  if (MA_LANDLOCKED[p.abbr]) return false;
  if (MA_INLAND_KIND[p.kind]) return false;
  if (['beach','coast','island','lagoon'].indexOf(p.kind) !== -1) return true;
  return maKmToCoast(p) < 20;
}

/* Which water. The Mediterranean side is warmer, calmer and has
   almost no tide; the Atlantic is cold, has real swell and drops
   three metres twice a day, which is why the surf towns are all
   on one coast and the swimming beaches on the other. */
function maSeaOf(p){
  if (!p) return 'the sea';
  if (p.abbr === 'OUJ') return 'the Mediterranean';
  if (p.abbr === 'TAN'){
    /* Tangier sits on the corner. East of about 5.6 degrees west
       is the strait and the Mediterranean proper. */
    return p.lon > -5.75 ? 'the Mediterranean' : 'the Atlantic';
  }
  if (p.abbr === 'CHE') return 'the Mediterranean';
  return 'the Atlantic';
}

/* Rough metres above sea level, since the packed record has no
   elevation field. These are the published heights of the places
   rather than the exact point under the pin, which is what the
   live panel quotes. */
const MA_ELEV = {
  'ATH-toubkal': 4167, 'ATH-imlil': 1740, 'ATH-tizi-n-tichka': 2260,
  'ATH-ait-bougmez': 1800, 'ATH-oukaimeden': 2600, 'ATH-toubkal-np': 2500,
  'ATH-telouet': 1800, 'ATH-m-goun': 3500, 'ATH-setti-fatma': 1500,
  'ATH-tin-mal': 1250, 'ATH-ouzoud': 1060,
  'ATM-ifrane': 1665, 'ATM-cedar-forest': 1800, 'ATM-aguelmame-sidi-ali': 2080,
  'ATM-sources-oum-rbia': 1200, 'ATM-khenifra': 830,
  'ATA-tafraoute': 1000, 'ATA-painted-rocks': 1100, 'ATA-amtoudi': 900,
  'CHE-chefchaouen': 564, 'CHE-jebel-el-kelaa': 1616, 'CHE-talassemtane': 1500,
  'DAD-dades-gorge': 1600, 'DAD-todra-gorge': 1400, 'DAD-ouarzazate': 1160,
  'DAD-ait-benhaddou': 1300, 'DAD-skoura': 1250, 'DAD-valley-roses': 1450,
  'DAD-tizi-n-tinififft': 1700,
  'FES-fes-el-bali': 400, 'FES-meknes': 550, 'FES-ifrane': 1665,
  'MRK-jemaa-el-fna': 466, 'MRK-ourika-valley': 1000, 'MRK-agafay': 600,
  'SAH-merzouga': 800, 'SAH-erg-chebbi': 850, 'SAH-erg-chigaga': 600,
  'SAH-figuig': 900, 'SAH-zagora': 720,
  'AGA-taroudant': 250, 'AGA-paradise-valley': 500,
  'OUJ-oujda': 470, 'OUJ-tazekka': 1500
};

function maElevation(p){
  if (!p) return 0;
  const m = MA_ELEV[p.id];
  if (m) return m;
  if (maMaybeCoastal(p)) return 20;
  if (p.abbr === 'ATH') return 2000;
  if (p.abbr === 'ATM') return 1600;
  if (p.abbr === 'ATA') return 900;
  if (['mountain','pass'].indexOf(p.kind) !== -1) return 2000;
  if (p.abbr === 'SAH' || p.abbr === 'DAD') return 900;
  return 400;
}

function maIsHighAltitude(p){ return maElevation(p) >= 1500; }

/* The mountain ranges, where the season is the thing: snow on
   the High Atlas passes from December to April, and the Toubkal
   summit needs crampons into May. */
function maIsMountain(p){
  if (!p) return false;
  if (['ATH','ATM'].indexOf(p.abbr) !== -1) return true;
  const f = p.flags || [];
  return f.indexOf('mountain') !== -1 || f.indexOf('pass') !== -1 ||
         ['mountain','pass'].indexOf(p.kind) !== -1;
}

/* Desert, where the middle of the day in summer is not a thing
   to be out in and the nights in January go below freezing. */
function maIsDesert(p){
  if (!p) return false;
  if (['SAH','DAK'].indexOf(p.abbr) !== -1) return true;
  if (p.abbr === 'DAD' && !maIsHighAltitude(p)) return true;
  const f = p.flags || [];
  return f.indexOf('desert') !== -1 || f.indexOf('dunes') !== -1;
}

/* The pre-Saharan furnace, where July and August routinely pass
   forty-five degrees and the advice is simply not to come then. */
function maIsFurnace(p){
  if (!p) return false;
  if (maIsHighAltitude(p)) return false;
  if (maMaybeCoastal(p)) return false;
  return ['SAH','DAD'].indexOf(p.abbr) !== -1 ||
         (p.flags || []).indexOf('heat') !== -1;
}

/* The chergui, a hot dry wind off the Sahara that can add fifteen
   degrees to a Marrakesh or Atlantic-coast afternoon in a few
   hours, and which fills the air with dust while it blows. */
function maIsCherguiProne(p){
  if (!p) return false;
  return ['MRK','ESS','AGA','DAD','SAH','ATA','CAS'].indexOf(p.abbr) !== -1;
}

/* Medinas, where the practical question is not the weather but
   whether the souks are open: most shut for Friday midday prayers
   and a good many close altogether on Friday afternoon. */
function maIsMedina(p){
  if (!p) return false;
  const f = p.flags || [];
  return f.indexOf('medina') !== -1 || f.indexOf('souk') !== -1 ||
         ['medina','souk','kasbah'].indexOf(p.kind) !== -1;
}

/* Open sites with no shade, where the hour you arrive decides
   whether the visit is a pleasure or an ordeal. */
function maIsOpenSite(p){
  if (!p) return false;
  return ['ruin','ksar','dunes','desert','oasis','gorge'].indexOf(p.kind) !== -1;
}

/* The trade wind coast, where the wind is the attraction rather
   than the weather: Essaouira and Dakhla both blow hard almost
   every afternoon from spring to autumn. */
function maIsWindCoast(p){
  if (!p) return false;
  if ((p.flags || []).indexOf('windsurf') !== -1) return true;
  return p.abbr === 'DAK' || (p.abbr === 'ESS' && maMaybeCoastal(p));
}
