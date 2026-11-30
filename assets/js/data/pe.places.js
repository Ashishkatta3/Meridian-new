/* ===========================================================
   PERU — regions and places

   Same packed-array shape as everything else in the atlas:

     id -> [ name, region, kind, lat, lon, prominence, land[], who[], flags[], blurb ]

   Its own namespace (PE_PLACES / pePlaceGet), so nothing here
   touches the US map, the US search index or the planner until
   the atlases are deliberately joined.

   Peru has twenty-five administrative departments, which is not
   how anybody travels. The fourteen regions here follow the three
   bands the country actually divides into - costa, sierra, selva -
   and then split them by the circuits people string together: the
   Sacred Valley separately from Cusco because it is a base in its
   own right, the Cordillera Blanca separately from the rest of
   Áncash because people come for the mountains and nothing else.

   Region codes are three letters and avoid every code already
   taken by the other countries in the atlas.

   Altitude is the organising fact of this file. Lima is at sea
   level, Cusco is at three thousand four hundred, and the pass on
   the way to Puno is at four thousand three hundred and change.
   Soroche is altitude sickness; it is a medical matter rather
   than a figure of speech, and the helpers at the bottom of this
   file exist so the live panel can say so.
   =========================================================== */

/* ---------- what a place IS, Peruvian edition ---------- */
const PE_KIND = {
  city:      'City',
  town:      'Town',
  village:   'Village',
  district:  'Neighbourhood',
  ruin:      'Archaeological site',
  citadel:   'Citadel',
  temple:    'Temple',
  tomb:      'Tombs',
  geoglyph:  'Geoglyphs',
  church:    'Church',
  convent:   'Convent',
  museum:    'Museum',
  market:    'Market',
  trek:      'Trek',
  mountain:  'Mountain',
  volcano:   'Volcano',
  canyon:    'Canyon',
  lake:      'Lake',
  lagoon:    'Lagoon',
  river:     'River',
  falls:     'Waterfall',
  spring:    'Hot spring',
  glacier:   'Glacier',
  desert:    'Desert',
  oasis:     'Oasis',
  forest:    'Cloud forest',
  jungle:    'Rainforest',
  reserve:   'Reserve',
  np:        'National park',
  beach:     'Beach',
  coast:     'Coast',
  island:    'Island',
  terraces:  'Terraces',
  salt:      'Salt pans',
  region:    'Region'
};

/* ---------- why you would go ---------- */
const PE_FLAG = {
  inca:      ['Inca',             'Built by the Inca, and the stonework shows it'],
  preinca:   ['Pre-Inca',         'Moche, Nazca, Chimú, Wari or older'],
  chachapoya:['Chachapoya',       'The cloud forest people of the north'],
  colonial:  ['Colonial',         'Three centuries of the viceroyalty, still standing'],
  unesco:    ['UNESCO',           'On the World Heritage list'],
  ruins:     ['Ruins',            'A site you walk around'],
  terraces:  ['Terracing',        'Andenes cut into the hillside, often still farmed'],
  museum:    ['Museum',           'A collection worth the trip on its own'],
  textiles:  ['Textiles',         'Weaving you can watch being done'],
  crafts:    ['Crafts',           'Potters, silversmiths and their workshops'],
  market:    ['Market',           'A real one, where people shop'],
  food:      ['Food',             'Worth planning meals around'],
  pisco:     ['Pisco',            'Grape brandy, in the valleys that may use the word'],
  trek:      ['Trekking',         'Several days with a pack or a mule'],
  hiking:    ['Hiking',           'Real walking, not a viewpoint car park'],
  climbing:  ['Climbing',         'Rock, ice or a summit push'],
  altitude:  ['Altitude',         'High enough to need a day before you do anything'],
  extreme:   ['Very high',        'Over four thousand metres, where it matters a lot'],
  glacier:   ['Glacier',          'Ice you can walk to or onto'],
  lake:      ['Lake',             'Water you can get out on'],
  lagoon:    ['Lagoon',           'Glacial, and usually an unlikely colour'],
  canyon:    ['Canyon',           'Cut rock and a way into it'],
  falls:     ['Waterfall',        'A named fall, not a trickle'],
  springs:   ['Hot springs',      'Geothermal water you get into'],
  condor:    ['Condors',          'Reliable enough to plan a morning around'],
  wildlife:  ['Wildlife',         'Animals are the draw'],
  birding:   ['Birds',            'Peru has more species than almost anywhere'],
  jungle:    ['Rainforest',       'Amazon lowland or cloud forest'],
  river:     ['River',            'The way in, or the reason'],
  desert:    ['Desert',           'Sand, rock and almost no rain ever'],
  dunes:     ['Dunes',            'Sandboarding and buggies'],
  surf:      ['Surf',             'Real swell, and a break with a name'],
  beach:     ['Beach',            'Sand and swimming'],
  dive:      ['Diving',           'Worth getting in with a tank'],
  islands:   ['Islands',          'Reached by boat'],
  mine:      ['Mining',           'Silver or gold, and the town it built'],
  train:     ['Train',            'A line worth riding for itself'],
  road:      ['Driving',          'The road is the reason'],
  remote:    ['Remote',           'A long way from the next fuel pump'],
  park:      ['Protected',        'A national park or a reserve'],
  darksky:   ['Dark skies',       'No light pollution to speak of'],
  historic:  ['Historic',         'A centre that has been kept'],
  festival:  ['Festival',         'A date that takes over the town'],
  nightlife: ['Nightlife',        'The evening is the reason'],
  art:       ['Art',              'A collection worth the trip'],
  rural:     ['Countryside',      'Fields, llamas and a long way between them'],
  crowds:    ['Go early',         'Busy enough that the hour matters'],
  permit:    ['Permit needed',    'Numbers are capped and it sells out'],
  mummies:   ['Mummies',          'Preserved by cold, salt or sand'],
  heat:      ['Heat',             'Plan the day around the middle of it'],
  church:    ['Church',           'The building itself is the reason'],
  forest:    ['Forest',           'Cloud forest, or trees at a height that surprises'],
  tomb:      ['Tombs',            'Burials you can see, in cliffs or in the sand'],
  modern:    ['Modern',           'Architecture and design from the last century'],
  resort:    ['Resort',           'Built for visitors, and does it well']
};

/* ---------- regions ----------
   [ English name, Spanish name, character, what it is ] */
const PE_REGIONS = {
  LMA: ['Lima', 'Lima', 'urban',
    'Ten million people on a desert cliff over the Pacific, with the best restaurants in South America, a colonial centre and almost no rain ever.'],
  CUS: ['Cusco', 'Cusco', 'historic',
    'The Inca capital at three thousand four hundred metres, with walls the Spanish built on top of and could not take apart, and everything in the south radiating from it.'],
  SAC: ['The Sacred Valley', 'Valle Sagrado', 'rural',
    'The Urubamba between Pisac and Ollantaytambo, six hundred metres lower than Cusco and the sensible place to acclimatise, with Machu Picchu at the end of it.'],
  TIT: ['Titicaca & the altiplano', 'Puno y el altiplano', 'lake',
    'The highest navigable lake in the world at three thousand eight hundred and twelve metres, with reed islands on it, and the Aymara plateau around it.'],
  AQP: ['Arequipa & Colca', 'Arequipa y el Colca', 'volcanic',
    'A white volcanic-stone city under three volcanoes, and a canyon twice the depth of the Grand Canyon two hours away with condors in it every morning.'],
  ICA: ['Ica, Nazca & Paracas', 'Ica, Nazca y Paracas', 'desert',
    'Desert that gets a few millimetres of rain a decade, which is why the lines, the textiles and the mummies survived, plus dunes, pisco and a seabird peninsula.'],
  AYA: ['Ayacucho & the central Andes', 'Ayacucho y la sierra central', 'historic',
    'Thirty-three churches in one town, the most serious Holy Week in Peru, the Wari capital nearby, and a long road east to the jungle.'],
  ANC: ['Cordillera Blanca', 'Áncash', 'mountain',
    'The highest tropical mountain range on earth, with sixteen peaks over six thousand metres inside a national park, and Huaraz at the bottom of it.'],
  TRU: ['Trujillo & the north coast', 'La Libertad', 'coastal',
    'The largest adobe city ever built at Chan Chan, Moche pyramids beside it, a surf town at Huanchaco and reed boats still fished from.'],
  LAM: ['Lambayeque', 'Lambayeque', 'coastal',
    'The Lord of Sipán, found unlooted in 1987 and the richest tomb ever excavated in the Americas, with two outstanding museums built for what came out of it.'],
  PIU: ['Piura & Tumbes', 'Piura y Tumbes', 'coastal',
    'Warm water all year, which the rest of the Peruvian coast does not have, with Máncora, mangroves on the Ecuadorian border and a long left at Chicama.'],
  CAJ: ['Cajamarca & Chachapoyas', 'Cajamarca y Amazonas', 'mountain',
    'Where Atahualpa was taken, and north of it the Chachapoya cloud forest with the fortress of Kuélap, sarcophagi on cliffs and the Gocta falls.'],
  IQU: ['Iquitos & the Amazon', 'Loreto', 'jungle',
    'The largest city in the world unreachable by road, on the Amazon itself, with lodges up the tributaries and the Pacaya-Samiria reserve beyond.'],
  MDD: ['Madre de Dios', 'Madre de Dios', 'jungle',
    'Tambopata and Manú, which between them hold some of the highest recorded biodiversity anywhere, reached by river from Puerto Maldonado or Cusco.']
};

/* ---------- places ---------- */
const PE_PLACES = {

  /* ===================== LIMA ===================== */
  'LMA-centro-historico': ['Centro Histórico de Lima','LMA','district',-12.0464,-77.0428,8,['urban'],['solo','couple','family'],['unesco','colonial','historic','church','museum','crowds'],
    'The viceregal capital of Spanish South America, with carved wooden balconies, the Plaza Mayor and catacombs under San Francisco holding seventy thousand people.'],
  'LMA-miraflores': ['Miraflores','LMA','district',-12.1211,-77.0300,8,['urban','beach'],['couple','family','friends'],['food','nightlife','surf','beach','modern','art'],
    'Clifftop parks above the Pacific with paragliders launching off them, the best concentration of restaurants in the city and a Lima-only sea mist most mornings.'],
  'LMA-barranco': ['Barranco','LMA','district',-12.1490,-77.0210,7,['urban','beach'],['couple','friends','solo'],['art','nightlife','music','food','historic','modern'],
    'The bohemian district, with republican mansions in various states, street art, a bridge of sighs and the bars that stay open latest in Lima.'],
  'LMA-larco-museum': ['Museo Larco','LMA','museum',-12.0710,-77.0700,8,['urban'],['couple','solo','family'],['museum','preinca','art','historic'],
    'Forty-five thousand pre-Columbian pots in an eighteenth-century mansion, with open storerooms you walk through and a famously frank erotic gallery.'],
  'LMA-huaca-pucllana': ['Huaca Pucllana','LMA','ruin',-12.1110,-77.0330,6,['urban'],['solo','couple','family'],['preinca','ruins','historic','museum'],
    'An adobe pyramid of the Lima culture from around 400 AD, stranded in the middle of Miraflores, built from millions of small bricks set on edge.'],
  'LMA-pachacamac': ['Pachacámac','LMA','ruin',-12.2570,-76.9000,7,['desert'],['solo','couple','family'],['preinca','inca','ruins','museum','desert','historic'],
    'An oracle visited for fifteen hundred years and still consulted under the Inca, forty kilometres south, with a modern museum that is very good.'],
  'LMA-circuito-magico': ['Circuito Mágico del Agua','LMA','district',-12.0700,-77.0340,5,['urban'],['family','couple','group'],['crowds','nightlife','modern'],
    'Thirteen illuminated fountains in a city park, with a laser show on a water screen, which is cheerfully unserious and wildly popular.'],
  'LMA-callao-monumental': ['Callao Monumental','LMA','district',-12.0640,-77.1480,5,['urban','beach'],['friends','couple','solo'],['art','historic','food','modern'],
    'A regeneration project in the old port, with murals across whole buildings, galleries in republican houses and a fortress that held out against independence.'],
  'LMA-lomas-lachay': ['Lomas de Lachay','LMA','reserve',-11.3700,-77.3600,5,['desert','rural'],['friends','solo','family'],['park','hiking','birding','desert','wildlife'],
    'Desert hills that turn green between June and October on fog alone, with no rainfall at all, two hours north of the city.'],
  'LMA-paracas-road': ['Asia & the southern beaches','LMA','beach',-12.7800,-76.5000,4,['beach','desert'],['friends','family','couple'],['beach','surf','nightlife','resort'],
    'A hundred kilometres of desert coast south of Lima that the city decamps to between January and March, and that is largely shut the rest of the year.'],

  /* ===================== CUSCO ===================== */
  'CUS-cusco-city': ['Cusco','CUS','city',-13.5319,-71.9675,10,['mountain','urban'],['couple','friends','family'],['inca','unesco','colonial','altitude','food','market','historic','museum','festival'],
    'The Inca capital at three thousand four hundred metres, laid out as a puma, with Spanish churches standing on Inca walls that no earthquake has moved.'],
  'CUS-sacsayhuaman': ['Sacsayhuamán','CUS','citadel',-13.5100,-71.9820,9,['mountain'],['couple','family','friends'],['inca','unesco','ruins','altitude','historic','festival'],
    'Zigzag walls of blocks up to a hundred and twenty tonnes, fitted without mortar closely enough to refuse a knife blade, on the hill above the city.'],
  'CUS-qorikancha': ['Qorikancha','CUS','temple',-13.5200,-71.9760,8,['urban'],['solo','couple','family'],['inca','colonial','ruins','historic','museum'],
    'The Inca sun temple, once sheeted in gold, with a Dominican convent built directly onto its walls, which the 1950 earthquake left standing while the convent fell.'],
  'CUS-san-blas': ['San Blas','CUS','district',-13.5150,-71.9740,7,['urban','mountain'],['couple','solo','friends'],['crafts','art','food','nightlife','historic','altitude'],
    'The artisan quarter up a steep flight of steps, with workshops, a pulpit carved from a single piece of cedar and the best view over the roofs.'],
  'CUS-rainbow-mountain': ['Vinicunca','CUS','mountain',-13.8690,-71.3030,8,['mountain'],['friends','couple','solo'],['extreme','altitude','hiking','crowds','rural'],
    'Striped red, ochre and turquoise by mineral layers, at five thousand two hundred metres, which is high enough that the walk defeats a good many people.'],
  'CUS-humantay': ['Laguna Humantay','CUS','lagoon',-13.3600,-72.5800,7,['mountain'],['friends','couple'],['lagoon','extreme','altitude','hiking','glacier'],
    'A turquoise glacial lake at four thousand two hundred metres below the Humantay glacier, an hour of hard uphill from the road at Soraypampa.'],
  'CUS-salkantay': ['Salkantay trek','CUS','trek',-13.3330,-72.5440,8,['mountain'],['friends','solo','couple'],['trek','extreme','altitude','glacier','hiking','remote'],
    'Five days from Mollepata to Machu Picchu over a pass of four thousand six hundred and thirty metres, with no permit needed, which is why it is busy.'],
  'CUS-tipon': ['Tipón','CUS','terraces',-13.5680,-71.7830,6,['mountain'],['solo','couple','family'],['inca','terraces','ruins','altitude','historic'],
    'Inca terracing built around a water system of channels and fountains that still runs, which is why engineers come here rather than archaeologists.'],
  'CUS-pikillacta': ['Pikillacta','CUS','ruin',-13.6100,-71.7100,5,['mountain'],['solo','couple'],['preinca','ruins','altitude','historic'],
    'A Wari administrative city of seven hundred buildings on a strict grid, built four centuries before the Inca and abandoned around 1100.'],
  'CUS-andahuaylillas': ['Andahuaylillas','CUS','church',-13.6830,-71.6830,6,['mountain','rural'],['couple','solo','family'],['colonial','church','art','historic','rural'],
    'The Sistine Chapel of the Andes: a plain adobe church whose interior is covered in seventeenth-century painting and gold leaf.'],
  'CUS-choquequirao': ['Choquequirao','CUS','citadel',-13.3930,-72.8750,7,['mountain'],['friends','solo'],['inca','trek','remote','ruins','extreme','hiking','terraces'],
    'A city the size of Machu Picchu with llamas picked out in white stone on its terraces, reached only by a two-day walk in and two days out.'],
  'CUS-ausangate': ['Ausangate','CUS','mountain',-13.7920,-71.2300,7,['mountain'],['friends','solo'],['trek','extreme','altitude','glacier','remote','lagoon','springs'],
    'A six thousand three hundred metre peak holy to the people who live under it, circled in five or six days past turquoise lakes and alpaca herds.'],
  'CUS-maras-moray': ['Maras & Moray','CUS','salt',-13.3300,-72.1500,8,['mountain'],['couple','family','friends'],['inca','terraces','ruins','altitude','historic','rural'],
    'Concentric agricultural terraces with up to fifteen degrees of temperature difference between top and bottom, and salt pans worked since before the Inca.'],

  /* ===================== THE SACRED VALLEY ===================== */
  'SAC-machu-picchu': ['Machu Picchu','SAC','citadel',-13.1631,-72.5450,10,['mountain','forest'],['couple','family','friends'],['inca','unesco','ruins','permit','crowds','hiking','terraces','historic'],
    'A royal estate on a ridge above the Urubamba, never found by the Spanish, abandoned within a century of being built and never explained in writing.'],
  'SAC-inca-trail': ['The Inca Trail','SAC','trek',-13.2000,-72.4500,9,['mountain','forest'],['friends','couple','solo'],['inca','trek','permit','altitude','hiking','ruins','extreme'],
    'Forty-three kilometres over four days on original Inca paving, past five sites, over a pass of four thousand two hundred metres, with five hundred permits a day.'],
  'SAC-ollantaytambo': ['Ollantaytambo','SAC','town',-13.2580,-72.2650,9,['mountain'],['couple','family','friends'],['inca','ruins','terraces','historic','train','altitude'],
    'The only Inca town still lived in on its original plan, with water running in the street channels, and a temple of six monoliths above it.'],
  'SAC-pisac': ['Pisac','SAC','ruin',-13.4200,-71.8450,8,['mountain'],['couple','family','solo'],['inca','ruins','terraces','market','crafts','altitude'],
    'Terraces curving round a whole mountainside under a hilltop temple, with the largest cemetery in the Inca world in the cliff opposite and a market below.'],
  'SAC-chinchero': ['Chinchero','SAC','village',-13.3920,-72.0500,7,['mountain','rural'],['couple','family','solo'],['inca','textiles','market','colonial','altitude','rural','crafts'],
    'A weaving village at three thousand eight hundred metres on Inca foundations, where cooperatives demonstrate dyeing with cochineal and plants.'],
  'SAC-urubamba': ['Urubamba','SAC','town',-13.3050,-72.1170,6,['mountain','rural'],['couple','family'],['rural','food','altitude','market'],
    'The valley’s market town at two thousand eight hundred and seventy metres, which is low enough to sleep properly and the usual recommendation for a first night.'],
  'SAC-aguas-calientes': ['Aguas Calientes','SAC','town',-13.1550,-72.5250,6,['mountain','forest'],['family','couple','friends'],['train','springs','crowds','food'],
    'Machu Picchu Pueblo, wedged in a gorge under the site, reached only by train or on foot, with hot springs and a great many restaurants.'],
  'SAC-huayna-picchu': ['Huayna Picchu','SAC','mountain',-13.1560,-72.5470,8,['mountain'],['friends','couple','solo'],['inca','permit','hiking','ruins','crowds'],
    'The peak in every photograph of Machu Picchu, climbed on Inca steps cut into the rock, with a separate ticket and a hard cap on numbers.'],
  'SAC-moray-salineras': ['Salineras de Maras','SAC','salt',-13.2960,-72.1560,7,['mountain'],['couple','family','solo'],['inca','historic','rural','crafts','altitude'],
    'Three thousand salt pans stepped down a hillside, fed by a warm salt spring, worked by the same families for generations and still sold by the bag.'],
  'SAC-lares-trek': ['Lares trek','SAC','trek',-13.1000,-72.0000,6,['mountain'],['friends','couple','solo'],['trek','extreme','altitude','textiles','springs','rural','remote'],
    'Three or four days through weaving villages over passes above four thousand metres, with hot springs at the end and no permit required.'],
  'SAC-huchuy-qosqo': ['Huchuy Qosqo','SAC','ruin',-13.4200,-72.0200,5,['mountain'],['friends','solo','couple'],['inca','ruins','hiking','altitude','terraces','remote'],
    'Little Cusco, a royal estate on a shelf six hundred metres above the valley, reached on a day walk that very few people do.'],

  /* ===================== TITICACA & THE ALTIPLANO ===================== */
  'TIT-lake-titicaca': ['Lake Titicaca','TIT','lake',-15.7500,-69.3400,9,['water','mountain'],['couple','family','friends'],['lake','extreme','altitude','islands','textiles','rural','historic'],
    'Eight thousand square kilometres at three thousand eight hundred and twelve metres, shared with Bolivia, cold, blindingly bright and very deep blue.'],
  'TIT-uros': ['Islas Uros','TIT','island',-15.8300,-69.9700,8,['water'],['family','couple','group'],['islands','lake','crafts','altitude','crowds','historic'],
    'Floating islands built from layered totora reed, rebuilt constantly from the top as the bottom rots, inhabited since before the Inca.'],
  'TIT-taquile': ['Isla Taquile','TIT','island',-15.7700,-69.6900,7,['water'],['couple','solo','family'],['islands','textiles','unesco','lake','altitude','rural'],
    'An island where men knit and women weave, with the textile tradition on the UNESCO intangible list, and a community that runs its own tourism.'],
  'TIT-amantani': ['Isla Amantaní','TIT','island',-15.6600,-69.7200,6,['water'],['couple','solo','friends'],['islands','lake','rural','altitude','darksky','textiles'],
    'The quieter island, with homestays, two temple hills at four thousand one hundred and fifty metres, no hotels and no street lighting.'],
  'TIT-puno': ['Puno','TIT','city',-15.8402,-70.0219,6,['water','mountain'],['solo','family','couple'],['altitude','extreme','festival','market','food','lake'],
    'The lake port and the base for everything on it, cold and functional, with the Candelaria festival in February that fills the whole town.'],
  'TIT-sillustani': ['Sillustani','TIT','tomb',-15.7200,-70.1600,7,['mountain'],['couple','solo','family'],['preinca','ruins','extreme','altitude','historic'],
    'Cylindrical stone burial towers up to twelve metres high on a peninsula in a lake, built by the Colla before the Inca and wider at the top than the base.'],
  'TIT-pucara': ['Pucará','TIT','village',-15.0400,-70.3700,4,['mountain','rural'],['solo','couple'],['preinca','crafts','rural','altitude','museum'],
    'Where the little ceramic bulls on Andean rooftops are made, with a pre-Inca site and a small museum of carved stone monoliths.'],
  'TIT-lampa': ['Lampa','TIT','town',-15.3600,-70.3700,4,['mountain','rural'],['solo','couple'],['colonial','church','altitude','rural','historic'],
    'The pink city, with a church holding a copy of Michelangelo’s Pietà and a crypt lined with the bones of the people who built it.'],
  'TIT-aguas-calientes-putina': ['Baños de Putina','TIT','spring',-15.4600,-69.8700,4,['mountain'],['couple','family','solo'],['springs','altitude','rural','extreme'],
    'Thermal pools on the altiplano north of the lake, which is a considerable relief at this height and almost entirely local.'],

  /* ===================== AREQUIPA & COLCA ===================== */
  'AQP-arequipa': ['Arequipa','AQP','city',-16.4090,-71.5375,9,['volcanic','mountain'],['couple','family','solo'],['unesco','colonial','food','altitude','historic','church','museum'],
    'Built in sillar, the white volcanic stone, under three volcanoes, with the best food outside Lima and a fierce sense of being its own country.'],
  'AQP-santa-catalina': ['Monasterio de Santa Catalina','AQP','convent',-16.3950,-71.5370,8,['urban'],['couple','solo','family'],['colonial','historic','church','art','museum'],
    'A walled city within the city, twenty thousand square metres of streets painted ochre and blue, closed to outsiders from 1580 until 1970.'],
  'AQP-colca-canyon': ['Colca Canyon','AQP','canyon',-15.6100,-71.8600,9,['mountain','canyon'],['couple','friends','family'],['canyon','condor','extreme','altitude','terraces','hiking','springs','rural'],
    'Three thousand two hundred metres deep, twice the Grand Canyon, with pre-Inca terracing still farmed down the sides and condors most mornings.'],
  'AQP-cruz-del-condor': ['Cruz del Cóndor','AQP','canyon',-15.6070,-71.9800,8,['canyon','mountain'],['family','couple','friends'],['condor','canyon','crowds','altitude','extreme'],
    'The viewpoint where Andean condors ride the thermals out of the canyon between about eight and ten in the morning, at three metres of wingspan.'],
  'AQP-juanita-mummy': ['Museo Santuarios Andinos','AQP','museum',-16.3990,-71.5380,7,['urban'],['solo','couple','family'],['inca','museum','mummies','historic'],
    'Juanita, a girl sacrificed on Ampato around 1450 and frozen until a 1995 eruption melted the ice, kept at twenty degrees below in a glass case.'],
  'AQP-misti': ['El Misti','AQP','volcano',-16.2940,-71.4090,7,['volcanic','mountain'],['friends','solo'],['climbing','extreme','altitude','hiking','remote'],
    'A near-perfect cone of five thousand eight hundred and twenty-two metres over the city, climbed in two days with no technical difficulty and a great deal of scree.'],
  'AQP-chivay': ['Chivay','AQP','town',-15.6380,-71.6000,6,['mountain'],['family','couple','solo'],['springs','altitude','extreme','market','rural'],
    'The canyon’s market town at three thousand six hundred and thirty-five metres, with hot springs on the river and a pass of four thousand nine hundred on the way in.'],
  'AQP-salinas-aguada': ['Salinas y Aguada Blanca','AQP','reserve',-16.2000,-71.1000,6,['mountain','desert'],['solo','couple','friends'],['park','wildlife','extreme','altitude','birding','darksky'],
    'A high reserve of vicuña, flamingos on a salt lake and volcanoes on every side, crossed by the road from Arequipa to Colca.'],
  'AQP-cotahuasi': ['Cotahuasi Canyon','AQP','canyon',-15.2100,-72.8900,6,['canyon','mountain'],['friends','solo'],['canyon','remote','hiking','falls','extreme','springs'],
    'Deeper than Colca at three thousand five hundred metres, twelve hours from Arequipa on a bad road, with waterfalls and almost no visitors.'],
  'AQP-toro-muerto': ['Toro Muerto','AQP','ruin',-16.2200,-72.5000,5,['desert'],['solo','couple'],['preinca','desert','ruins','remote','heat','historic'],
    'Around two thousand six hundred blocks of white volcanic rock carved with figures, llamas and dancers, scattered over several square kilometres of desert.'],
  'AQP-mejia-lagoons': ['Lagunas de Mejía','AQP','reserve',-17.1300,-71.8300,4,['water','desert','beach'],['solo','family','couple'],['birding','park','wildlife','beach','desert'],
    'Coastal lagoons behind a beach south of Arequipa, with around two hundred bird species including a great many migrants from North America.'],

  /* ===================== ICA, NAZCA & PARACAS ===================== */
  'ICA-nazca-lines': ['Nazca Lines','ICA','geoglyph',-14.7390,-75.1300,9,['desert'],['couple','friends','family'],['preinca','unesco','desert','ruins','heat','historic'],
    'Hundreds of figures and straight lines scraped into the desert between 500 BC and 500 AD, preserved by a climate with almost no rain or wind.'],
  'ICA-huacachina': ['Huacachina','ICA','oasis',-14.0870,-75.7630,8,['desert'],['friends','couple','group'],['dunes','desert','nightlife','heat','crowds'],
    'A palm-ringed lagoon in dunes two hundred metres high, with buggies and sandboards, which is a genuine oasis and also entirely a resort.'],
  'ICA-paracas': ['Paracas','ICA','reserve',-13.8350,-76.2500,8,['desert','beach'],['family','couple','friends'],['park','birding','wildlife','desert','islands','beach'],
    'A desert peninsula running into the sea, with red sand beaches, a candelabra geoglyph on a cliff and the boats out to the Ballestas.'],
  'ICA-ballestas': ['Islas Ballestas','ICA','island',-13.7400,-76.3980,7,['water','island'],['family','couple','friends'],['wildlife','birding','islands','park','crowds'],
    'Sea lions, Humboldt penguins and several hundred thousand guano birds on rock stacks, visited by boat without landing.'],
  'ICA-ica-pisco': ['Ica & the pisco bodegas','ICA','town',-14.0678,-75.7286,6,['desert'],['couple','friends','group'],['pisco','desert','food','rural','museum'],
    'The pisco capital, with bodegas from the colonial period still treading grapes in February, and a museum of Paracas textiles and skulls.'],
  'ICA-chauchilla': ['Chauchilla','ICA','tomb',-14.8300,-74.9500,6,['desert'],['solo','couple','friends'],['preinca','mummies','desert','ruins','heat'],
    'Open tombs in the desert near Nazca with mummies still in them, seated, with hair and textiles intact after fifteen hundred years.'],
  'ICA-cahuachi': ['Cahuachi','ICA','ruin',-14.8200,-75.1200,5,['desert'],['solo','couple'],['preinca','ruins','desert','remote','heat'],
    'The Nazca ceremonial capital, twenty-four square kilometres of adobe mounds, visited by pilgrims rather than lived in and abandoned around 500 AD.'],
  'ICA-tambo-colorado': ['Tambo Colorado','ICA','ruin',-13.6600,-75.8000,5,['desert'],['solo','couple','family'],['inca','ruins','desert','historic','heat'],
    'One of the best preserved coastal Inca sites, with original red and yellow paint still on the adobe walls, on the road up to Ayacucho.'],
  'ICA-pisco-town': ['Pisco','ICA','town',-13.7100,-76.2000,4,['desert','beach'],['solo','family'],['pisco','historic','beach','heat'],
    'The port the drink is named after, badly damaged by the 2007 earthquake and still rebuilding, with the Paracas turn-off just south.'],
  'ICA-cerro-blanco': ['Cerro Blanco','ICA','mountain',-14.6900,-75.0200,5,['desert'],['friends','solo'],['dunes','desert','hiking','heat','remote'],
    'One of the highest sand dunes in the world at around two thousand and eighty metres above sea level, climbed in four hours and sandboarded down in minutes.'],

  /* ===================== AYACUCHO & THE CENTRAL ANDES ===================== */
  'AYA-ayacucho': ['Ayacucho','AYA','city',-13.1588,-74.2239,7,['mountain'],['couple','solo','family'],['colonial','festival','crafts','altitude','historic','church','market'],
    'Thirty-three churches for a city this size, the most serious Holy Week in the country, and a craft tradition in retablos and carved stone.'],
  'AYA-wari': ['Wari','AYA','ruin',-13.0500,-74.1300,6,['mountain'],['solo','couple','family'],['preinca','ruins','altitude','historic'],
    'The capital of the empire that ran most of Peru four centuries before the Inca, with walls still standing to several metres among cactus.'],
  'AYA-quinua': ['Quinua','AYA','village',-13.0600,-74.1400,5,['mountain','rural'],['couple','solo','family'],['crafts','historic','rural','altitude'],
    'Where the battle that ended Spanish rule in South America was fought in 1824, with a ceramics tradition of little churches for rooftops.'],
  'AYA-vilcashuaman': ['Vilcashuamán','AYA','ruin',-13.6500,-73.9500,5,['mountain'],['solo','friends'],['inca','ruins','altitude','remote','historic'],
    'An Inca provincial capital with the only intact ushnu, a stepped pyramid platform, left anywhere, under a colonial church built on the sun temple.'],
  'AYA-millpu': ['Millpu','AYA','lagoon',-13.6700,-74.0000,6,['mountain','water'],['friends','couple','solo'],['lagoon','hiking','altitude','remote','rural'],
    'A chain of about twenty turquoise travertine pools stepped down a dry canyon, three hours from Ayacucho, almost unknown until a few years ago.'],
  'AYA-huancayo': ['Huancayo','AYA','city',-12.0650,-75.2050,5,['mountain'],['solo','family','couple'],['train','market','crafts','altitude','food','rural'],
    'The Mantaro valley capital, reached by one of the highest passenger railways in the world from Lima, crossing four thousand seven hundred and eighty metres.'],
  'AYA-huancavelica': ['Huancavelica','AYA','town',-12.7860,-74.9730,4,['mountain'],['solo','couple'],['colonial','mine','altitude','extreme','springs','historic'],
    'A mercury mining town at three thousand six hundred and seventy metres whose mines poisoned generations of forced labourers under the Spanish.'],
  'AYA-concepcion-ocopa': ['Convento de Ocopa','AYA','convent',-11.9100,-75.3200,4,['mountain','rural'],['solo','couple','family'],['colonial','church','museum','historic','altitude'],
    'A Franciscan missionary base from 1725 in the Mantaro valley, with a library of twenty-five thousand volumes and a museum of Amazonian collections.'],

  /* ===================== CORDILLERA BLANCA ===================== */
  'ANC-huaraz': ['Huaraz','ANC','city',-9.5278,-77.5278,7,['mountain'],['friends','solo','couple'],['altitude','trek','climbing','hiking','food','rural'],
    'The base for the range at three thousand and fifty metres, rebuilt after the 1970 earthquake, functional rather than pretty, and full of climbers.'],
  'ANC-laguna-69': ['Laguna 69','ANC','lagoon',-9.0100,-77.6100,8,['mountain'],['friends','couple','solo'],['lagoon','extreme','altitude','hiking','glacier','park'],
    'A turquoise lake at four thousand six hundred metres under the north face of Chacraraju, reached on a hard day walk that gains seven hundred metres.'],
  'ANC-huascaran': ['Parque Nacional Huascarán','ANC','np',-9.1200,-77.6100,9,['mountain'],['friends','solo','couple'],['unesco','park','trek','glacier','extreme','climbing','wildlife','darksky'],
    'Sixteen peaks over six thousand metres in three hundred and forty thousand hectares, including Huascarán at six thousand seven hundred and sixty-eight.'],
  'ANC-santa-cruz-trek': ['Santa Cruz trek','ANC','trek',-8.9000,-77.6000,8,['mountain'],['friends','solo','couple'],['trek','extreme','altitude','glacier','park','remote','hiking'],
    'Four days over the Punta Unión pass at four thousand seven hundred and fifty metres, with Alpamayo above it, which is the classic walk here.'],
  'ANC-pastoruri': ['Glaciar Pastoruri','ANC','glacier',-9.8900,-77.1900,6,['mountain'],['family','friends','couple'],['glacier','extreme','altitude','park','hiking'],
    'A glacier you can walk to at five thousand metres, which has lost more than half its area since 1980 and is now presented as a climate change route.'],
  'ANC-chavin-de-huantar': ['Chavín de Huántar','ANC','temple',-9.5940,-77.1770,8,['mountain'],['couple','solo','family'],['preinca','unesco','ruins','altitude','historic','museum'],
    'A temple of underground galleries from 1200 BC with a four-metre carved monolith still in place at the centre of them, in total darkness.'],
  'ANC-laguna-paron': ['Laguna Parón','ANC','lagoon',-9.0500,-77.6900,7,['mountain'],['friends','couple','family'],['lagoon','extreme','altitude','glacier','park','hiking'],
    'The largest lake in the range at four thousand one hundred and eighty-five metres, reached by road, with the pyramid of Artesonraju at the head of it.'],
  'ANC-huayhuash': ['Cordillera Huayhuash','ANC','trek',-10.2800,-76.9000,8,['mountain'],['friends','solo'],['trek','extreme','remote','glacier','altitude','climbing','darksky'],
    'A circuit of eight to twelve days around a compact range including Siulá Grande, where Joe Simpson broke his leg, with passes near five thousand metres.'],
  'ANC-caral': ['Caral','ANC','ruin',-10.8930,-77.5200,7,['desert'],['solo','couple','family'],['preinca','unesco','ruins','desert','historic','heat'],
    'The oldest city in the Americas, built around 2600 BC and contemporary with the Egyptian pyramids, with six platform mounds and sunken plazas.'],
  'ANC-sechin': ['Sechín','ANC','ruin',-9.4800,-78.2600,5,['desert'],['solo','couple'],['preinca','ruins','desert','historic','heat'],
    'A temple faced with carved stone warriors and dismembered bodies from around 1600 BC, which is the earliest Peruvian monumental art of this kind.'],
  'ANC-chacas': ['Chacas','ANC','village',-9.1600,-77.3600,5,['mountain'],['couple','solo','family'],['crafts','altitude','rural','church','historic'],
    'A village on the far side of the range reached through the Punta Olímpica tunnel at four thousand seven hundred metres, with a woodcarving school.'],

  /* ===================== TRUJILLO & THE NORTH COAST ===================== */
  'TRU-chan-chan': ['Chan Chan','TRU','ruin',-8.1060,-79.0750,9,['desert','beach'],['couple','family','solo'],['preinca','unesco','ruins','desert','historic','heat'],
    'The largest adobe city ever built, twenty square kilometres of Chimú walls carved with fish and seabirds, held together by almost no rain and threatened by the rain it now gets.'],
  'TRU-huacas-del-sol-luna': ['Huacas del Sol y de la Luna','TRU','temple',-8.1330,-78.9900,8,['desert'],['couple','solo','family'],['preinca','ruins','art','desert','museum','heat'],
    'Moche pyramids with painted friezes of their decapitator god in red, white, black and yellow, uncovered layer by layer since 1991.'],
  'TRU-trujillo': ['Trujillo','TRU','city',-8.1091,-79.0215,6,['desert','urban'],['solo','couple','family'],['colonial','historic','food','museum','heat'],
    'A colonial centre of pastel mansions and wrought-iron window grilles, with a marinera dance festival in January and the ruins all around it.'],
  'TRU-huanchaco': ['Huanchaco','TRU','town',-8.0800,-79.1200,7,['beach'],['friends','couple','solo'],['surf','beach','food','historic','heat'],
    'A surf town where fishermen still go out on caballitos de totora, the reed craft pictured on Moche pots two thousand years ago.'],
  'TRU-chicama': ['Puerto Chicama','TRU','beach',-7.7000,-79.4400,7,['beach','desert'],['friends','solo'],['surf','beach','remote','desert'],
    'The longest left-hand wave in the world, which on a good swell runs for over two kilometres and takes several minutes to ride.'],
  'TRU-el-brujo': ['El Brujo & the Lady of Cao','TRU','temple',-7.9300,-79.2700,7,['desert','beach'],['solo','couple','family'],['preinca','ruins','museum','mummies','desert','heat'],
    'A Moche complex where a tattooed woman buried with weapons and gold was found in 2006, overturning what was assumed about Moche rulers.'],
  'TRU-otuzco': ['Otuzco','TRU','town',-7.9000,-78.5700,4,['mountain'],['solo','family'],['altitude','festival','rural','church','historic'],
    'A highland pilgrimage town above Trujillo, with a December festival for the Virgin that brings in tens of thousands of walkers.'],
  'TRU-pacasmayo': ['Pacasmayo','TRU','town',-7.4000,-79.5700,5,['beach','desert'],['friends','couple','solo'],['surf','beach','historic','desert'],
    'A kitesurfing and longboard town on a reliable wind, with a nineteenth-century pier and a long left of its own.'],

  /* ===================== LAMBAYEQUE ===================== */
  'LAM-sipan': ['Huaca Rajada & Sipán','LAM','tomb',-6.8000,-79.6000,8,['desert'],['solo','couple','family'],['preinca','ruins','museum','desert','heat','historic'],
    'Where the Lord of Sipán was found unlooted in 1987, the richest tomb ever excavated in the Americas, with replicas in the tomb and the gold in Lambayeque.'],
  'LAM-tumbas-reales': ['Museo Tumbas Reales','LAM','museum',-6.7000,-79.9100,9,['desert','urban'],['couple','family','solo'],['preinca','museum','art','historic'],
    'A windowless pyramid of a building where you start at the top and descend as the excavation did, with the Lord of Sipán laid out as he was found.'],
  'LAM-tucume': ['Túcume','LAM','ruin',-6.5200,-79.8500,7,['desert'],['solo','couple','family'],['preinca','ruins','desert','museum','heat'],
    'Twenty-six adobe pyramids around a sacred hill, excavated by Thor Heyerdahl among others, with a museum he helped design.'],
  'LAM-sican-museum': ['Museo Nacional Sicán','LAM','museum',-6.4400,-79.8300,6,['desert','urban'],['solo','couple','family'],['preinca','museum','historic','art'],
    'At Ferreñafe, on the Lambayeque culture that followed the Moche, with reconstructed shaft tombs and a great deal of worked gold.'],
  'LAM-chaparri': ['Chaparrí','LAM','reserve',-6.5500,-79.4000,6,['desert','forest'],['friends','couple','family'],['wildlife','birding','park','desert','remote'],
    'The first private conservation area in Peru, run by a peasant community, with spectacled bears, white-winged guans and dry forest.'],
  'LAM-chiclayo-market': ['Mercado Modelo, Chiclayo','LAM','market',-6.7700,-79.8400,5,['desert','urban'],['solo','friends','couple'],['market','food','crafts','heat'],
    'A large working market with a section of herbalists and curanderos selling amulets, San Pedro cactus and dried animals.'],
  'LAM-pimentel': ['Pimentel','LAM','beach',-6.8400,-79.9400,4,['beach','desert'],['family','couple','solo'],['beach','surf','food','heat'],
    'Chiclayo’s beach, with a long pier and reed boats, which is quiet most of the year and full in January and February.'],

  /* ===================== PIURA & TUMBES ===================== */
  'PIU-mancora': ['Máncora','PIU','town',-4.1030,-81.0460,8,['beach','desert'],['friends','couple','solo'],['beach','surf','nightlife','food','heat','dive'],
    'Warm water all year, which the rest of the Peruvian coast does not get, with a left point break and a long beach of bars and hostels.'],
  'PIU-vichayito': ['Vichayito & Los Órganos','PIU','beach',-4.1700,-81.1200,6,['beach','desert'],['couple','family','group'],['beach','resort','heat','wildlife','dive'],
    'The quieter beaches just south of Máncora, with kitesurfing, humpbacks offshore from July to October and bungalows rather than hostels.'],
  'PIU-cabo-blanco': ['Cabo Blanco','PIU','beach',-4.2500,-81.2200,6,['beach','desert'],['friends','solo','couple'],['surf','beach','historic','heat'],
    'A barrelling left over a rock shelf, and the fishing club where Hemingway stayed in 1956 waiting for a black marlin.'],
  'PIU-tumbes-mangroves': ['Manglares de Tumbes','PIU','reserve',-3.4300,-80.3000,6,['water','forest'],['solo','couple','family'],['park','birding','wildlife','remote','heat'],
    'The only mangroves in Peru, on the Ecuadorian border, with crocodiles, black conch gathered in the mud and boat channels through the roots.'],
  'PIU-punta-sal': ['Punta Sal','PIU','beach',-3.9700,-80.9700,5,['beach','desert'],['family','couple','group'],['beach','resort','heat','wildlife'],
    'A seven-kilometre curve of calm warm water in Tumbes, the most swimmable beach in Peru, with resorts and very little else.'],
  'PIU-catacaos': ['Catacaos','PIU','village',-5.2600,-80.6800,5,['desert'],['couple','solo','family'],['crafts','market','food','heat','historic'],
    'A filigree silver and straw-weaving town outside Piura, with picanterías serving seco de chavelo and chicha in gourds.'],
  'PIU-huancabamba': ['Huancabamba & Las Huaringas','PIU','lake',-5.2400,-79.4500,5,['mountain'],['solo','friends'],['altitude','remote','rural','lagoon','historic'],
    'High lakes in the northern sierra where curanderos have held healing ceremonies for centuries, with people travelling from across the country.'],
  'PIU-colan': ['Colán','PIU','beach',-5.0000,-81.0700,4,['beach','desert'],['family','couple','solo'],['beach','historic','heat','church'],
    'A long shallow beach with stilt houses and the oldest church on the Pacific coast of South America, built in 1536 on a Tallán temple.'],

  /* ===================== CAJAMARCA & CHACHAPOYAS ===================== */
  'CAJ-kuelap': ['Kuélap','CAJ','citadel',-6.4180,-77.9230,9,['mountain','forest'],['couple','friends','solo'],['chachapoya','ruins','altitude','forest','historic','remote'],
    'A walled Chachapoya city at three thousand metres with four hundred round houses inside and walls nineteen metres high, built from 600 AD.'],
  'CAJ-gocta': ['Catarata de Gocta','CAJ','falls',-6.0300,-77.8900,8,['forest','mountain'],['friends','couple','family'],['falls','forest','hiking','remote','birding'],
    'Seven hundred and seventy-one metres in two drops, reported to the outside world only in 2005, reached on a five-hour walk through cloud forest.'],
  'CAJ-karajia': ['Sarcófagos de Karajía','CAJ','tomb',-6.1800,-78.0300,7,['mountain','forest'],['couple','solo','friends'],['chachapoya','tomb','remote','historic','hiking'],
    'Six clay sarcophagi two and a half metres tall on a cliff ledge, with human skulls on their heads, set there around 1460 and never reached since.'],
  'CAJ-chachapoyas': ['Chachapoyas','CAJ','town',-6.2310,-77.8690,6,['mountain','forest'],['solo','couple','friends'],['colonial','altitude','forest','food','historic'],
    'A quiet colonial town at two thousand three hundred and thirty-five metres that is the base for everything in the Utcubamba valley.'],
  'CAJ-revash': ['Revash','CAJ','tomb',-6.5700,-77.7500,6,['mountain'],['couple','solo','friends'],['chachapoya','tomb','hiking','remote','historic'],
    'Chachapoya burial houses painted red and cream, built into a cliff face like a row of little gabled cottages, seen from a path opposite.'],
  'CAJ-leymebamba': ['Leymebamba','CAJ','museum',-6.7100,-77.8000,6,['mountain','forest'],['solo','couple','family'],['chachapoya','museum','mummies','forest','altitude'],
    'A museum built for the two hundred and nineteen mummies recovered from cliff tombs at Laguna de los Cóndores in 1997, kept in a climate-controlled room.'],
  'CAJ-cajamarca-city': ['Cajamarca','CAJ','city',-7.1617,-78.5128,6,['mountain'],['couple','family','solo'],['colonial','altitude','historic','springs','festival','food'],
    'Where Atahualpa was captured in 1532 and filled a room with gold for a ransom that was taken anyway, with the room still there.'],
  'CAJ-cumbemayo': ['Cumbemayo','CAJ','ruin',-7.2000,-78.5800,6,['mountain'],['couple','solo','friends'],['preinca','ruins','altitude','hiking','rural'],
    'An aqueduct cut nine kilometres through volcanic rock around 1500 BC, with right-angle turns to slow the water, among eroded rock pillars.'],
  'CAJ-banos-del-inca': ['Baños del Inca','CAJ','spring',-7.1600,-78.4600,5,['mountain'],['family','couple','solo'],['springs','inca','historic','altitude'],
    'The hot springs Atahualpa was bathing in when the Spanish arrived, still running at over seventy degrees and still used by everybody.'],
  'CAJ-yumbilla': ['Catarata Yumbilla','CAJ','falls',-5.9200,-77.9000,5,['forest','mountain'],['friends','solo','couple'],['falls','forest','hiking','remote','birding'],
    'Eight hundred and ninety-five metres in four drops, which by some measures makes it one of the highest in the world, and almost nobody goes.'],
  'CAJ-huembo': ['Huembo & the marvellous spatuletail','CAJ','reserve',-6.0300,-77.9500,5,['forest'],['solo','couple','family'],['birding','forest','wildlife','park','remote'],
    'A small reserve for a hummingbird found nowhere else, whose two outer tail feathers end in racquets it waves in front of the female.'],

  /* ===================== IQUITOS & THE AMAZON ===================== */
  'IQU-iquitos': ['Iquitos','IQU','city',-3.7437,-73.2516,7,['forest','water'],['friends','couple','solo'],['jungle','river','food','remote','heat','historic','market'],
    'The largest city in the world you cannot drive to, built on the rubber boom, with a Gustave Eiffel iron house and motorcycle rickshaws everywhere.'],
  'IQU-belen-market': ['Mercado de Belén','IQU','market',-3.7600,-73.2400,6,['water','urban'],['solo','friends','couple'],['market','food','river','heat','jungle'],
    'An Amazon market selling grubs, fish, turtle, bark and a wall of medicinal plants, beside a floating district that rises five metres with the river.'],
  'IQU-pacaya-samiria': ['Pacaya-Samiria','IQU','reserve',-5.2500,-74.5000,8,['forest','water'],['friends','couple','solo'],['park','jungle','wildlife','birding','river','remote'],
    'Twenty thousand square kilometres of flooded forest, the largest protected area in Peru, with pink river dolphins, manatees and black caiman.'],
  'IQU-allpahuayo-mishana': ['Allpahuayo-Mishana','IQU','reserve',-3.9500,-73.4300,6,['forest'],['solo','couple','friends'],['birding','park','jungle','wildlife','heat'],
    'White-sand forest reserve near the city with the highest recorded bird diversity of any protected area on earth, including several species found nowhere else.'],
  'IQU-nauta-amazon': ['Nauta & the Amazon source','IQU','river',-4.5100,-73.5800,6,['water','forest'],['couple','family','friends'],['river','jungle','remote','wildlife','birding'],
    'Where the Marañón and Ucayali meet to become the Amazon proper, two hours by road from Iquitos and the departure point for most cruises.'],
  'IQU-pilpintuwasi': ['Pilpintuwasi','IQU','reserve',-3.6900,-73.1700,5,['forest'],['family','couple','solo'],['wildlife','jungle','park','heat'],
    'A butterfly farm and rescue centre across the river at Padre Cocha, with confiscated monkeys, a manatee and an anteater that greets people.'],
  'IQU-quistococha': ['Quistococha','IQU','lake',-3.8200,-73.3200,4,['water','forest'],['family','group'],['lake','jungle','wildlife','heat'],
    'A lagoon with a sand beach and a small zoo of Amazon species outside the city, which is where Iquitos goes on a Sunday.'],
  'IQU-tamshiyacu-tahuayo': ['Tamshiyacu-Tahuayo','IQU','reserve',-4.3300,-73.2000,6,['forest','water'],['friends','couple','solo'],['jungle','wildlife','birding','remote','park','river'],
    'A community reserve up the Tahuayo with uakari monkeys, a canopy walkway and lodges that run research as well as visits.'],

  /* ===================== MADRE DE DIOS ===================== */
  'MDD-tambopata': ['Tambopata','MDD','reserve',-12.8300,-69.2800,8,['forest','water'],['couple','friends','family'],['jungle','wildlife','birding','park','river','remote','heat'],
    'Lodges up the Tambopata and Madre de Dios with a macaw clay lick, oxbow lakes with giant otters, and a canopy tower above the trees.'],
  'MDD-manu': ['Parque Nacional del Manu','MDD','np',-11.9000,-71.4000,9,['forest','mountain'],['friends','solo','couple'],['unesco','park','jungle','wildlife','birding','remote','river'],
    'From cloud forest at four thousand metres down to lowland rainforest, with more recorded bird species than any other protected area in the world.'],
  'MDD-puerto-maldonado': ['Puerto Maldonado','MDD','city',-12.6000,-69.1800,5,['forest','water'],['solo','friends','couple'],['river','jungle','heat','food','remote'],
    'The jungle port where everything for Tambopata leaves from, hot, flat and loud with motorbikes, with a bridge to Brazil beyond it.'],
  'MDD-sandoval': ['Lago Sandoval','MDD','lake',-12.5900,-69.0400,7,['water','forest'],['couple','family','friends'],['jungle','wildlife','birding','lake','park','heat'],
    'An oxbow lake an hour from Puerto Maldonado with a family of giant otters, hoatzins in the trees and black caiman along the edges.'],
  'MDD-chuncho-clay-lick': ['Colpa Chuncho','MDD','reserve',-13.1300,-69.6000,7,['forest','water'],['couple','friends','solo'],['birding','wildlife','jungle','river','remote','park'],
    'A river bank where several hundred macaws and parrots come at dawn to eat clay, which is one of the great wildlife spectacles in South America.'],
  'MDD-cocha-cashu': ['Cocha Cashu','MDD','reserve',-11.8900,-71.4000,6,['forest','water'],['solo','friends'],['jungle','wildlife','birding','remote','park','river'],
    'A biological station deep inside Manu, among the most studied patches of rainforest anywhere, reached only by several days on the river.'],
  'MDD-wired-amazon': ['Refugio Amazonas','MDD','jungle',-12.8700,-69.4100,6,['forest'],['family','couple','friends'],['jungle','wildlife','birding','park','heat','river'],
    'A lodge four hours up the Tambopata inside a Brazil nut concession, with research projects guests take part in and a canopy tower.'],
  'MDD-tres-chimbadas': ['Lago Tres Chimbadas','MDD','lake',-12.8000,-69.3300,5,['water','forest'],['couple','family','solo'],['lake','wildlife','jungle','birding','park'],
    'Another oxbow with giant otters, paddled on a catamaran raft at first light, which is when the otters are fishing.']

};

/* ---------- ids, sorted by prominence then name ---------- */
const PE_PLACE_IDS = Object.keys(PE_PLACES).sort((a, b) => {
  const d = (PE_PLACES[b][5] || 0) - (PE_PLACES[a][5] || 0);
  return d !== 0 ? d : PE_PLACES[a][0].localeCompare(PE_PLACES[b][0]);
});

function pePlaceGet(id){
  const p = PE_PLACES[id];
  return p ? { id: id, name: p[0], abbr: p[1], kind: p[2], lat: p[3], lon: p[4],
               prom: p[5], land: p[6], who: p[7], flags: p[8], blurb: p[9],
               country: 'PE' } : null;
}

function peRegionName(code){ return (PE_REGIONS[code] || [])[0] || code; }
function peKindLabel(k){ return PE_KIND[k] || k; }

function peRegionPlaces(code){
  return PE_PLACE_IDS.filter(id => PE_PLACES[id][1] === code)
    .sort((a, b) => (PE_PLACES[b][5] || 0) - (PE_PLACES[a][5] || 0));
}

function peKmApart(a, b){
  if (!a || !b) return Infinity;
  const R = 6371, rad = Math.PI / 180;
  const dLat = (b.lat - a.lat) * rad, dLon = (b.lon - a.lon) * rad;
  const s = Math.sin(dLat / 2) ** 2 +
            Math.cos(a.lat * rad) * Math.cos(b.lat * rad) * Math.sin(dLon / 2) ** 2;
  return 2 * R * Math.asin(Math.sqrt(s));
}

/* ---------- geography helpers ----------

   Peru divides into three bands that behave nothing alike. The
   costa is desert and gets essentially no rain. The sierra is
   high, with a wet season from December to March that closes
   trails and a dry season that is also the cold one. The selva is
   rainforest, where the river level moves by ten metres between
   seasons and decides where a boat can go.

   Altitude is the one that hurts people, so it gets the most
   detail: the live panel needs to know not just that a place is
   high but roughly how high, because the advice at three thousand
   metres and at four thousand eight hundred is different advice. */

/* Rough metres above sea level, since the packed record has no
   elevation field and adding one would mean touching every entry
   in the atlas. These are the figures the live panel quotes, so
   they are the published heights of the places rather than the
   exact point under the pin. */
const PE_ELEV = {
  'CUS-cusco-city': 3399, 'CUS-sacsayhuaman': 3701, 'CUS-qorikancha': 3399,
  'CUS-san-blas': 3450, 'CUS-rainbow-mountain': 5036, 'CUS-humantay': 4200,
  'CUS-salkantay': 3900, 'CUS-tipon': 3560, 'CUS-pikillacta': 3250,
  'CUS-andahuaylillas': 3122, 'CUS-choquequirao': 3050, 'CUS-ausangate': 4800,
  'CUS-maras-moray': 3500,
  'SAC-machu-picchu': 2430, 'SAC-inca-trail': 3200, 'SAC-ollantaytambo': 2792,
  'SAC-pisac': 2972, 'SAC-chinchero': 3762, 'SAC-urubamba': 2871,
  'SAC-aguas-calientes': 2040, 'SAC-huayna-picchu': 2693, 'SAC-moray-salineras': 3380,
  'SAC-lares-trek': 4200, 'SAC-huchuy-qosqo': 3650,
  'TIT-lake-titicaca': 3812, 'TIT-uros': 3812, 'TIT-taquile': 3950,
  'TIT-amantani': 4150, 'TIT-puno': 3827, 'TIT-sillustani': 3890,
  'TIT-pucara': 3900, 'TIT-lampa': 3892, 'TIT-aguas-calientes-putina': 3878,
  'AQP-arequipa': 2335, 'AQP-santa-catalina': 2335, 'AQP-colca-canyon': 3300,
  'AQP-cruz-del-condor': 3287, 'AQP-juanita-mummy': 2335, 'AQP-misti': 5822,
  'AQP-chivay': 3635, 'AQP-salinas-aguada': 4300, 'AQP-cotahuasi': 2680,
  'ANC-huaraz': 3052, 'ANC-laguna-69': 4604, 'ANC-huascaran': 4500,
  'ANC-santa-cruz-trek': 4200, 'ANC-pastoruri': 5000, 'ANC-chavin-de-huantar': 3180,
  'ANC-laguna-paron': 4185, 'ANC-huayhuash': 4300, 'ANC-chacas': 3360,
  'AYA-ayacucho': 2761, 'AYA-wari': 2800, 'AYA-quinua': 3300,
  'AYA-vilcashuaman': 3470, 'AYA-millpu': 3600, 'AYA-huancayo': 3271,
  'AYA-huancavelica': 3676, 'AYA-concepcion-ocopa': 3283,
  'CAJ-kuelap': 3000, 'CAJ-chachapoyas': 2335, 'CAJ-cajamarca-city': 2750,
  'CAJ-cumbemayo': 3500, 'CAJ-banos-del-inca': 2667, 'CAJ-leymebamba': 2200,
  'CAJ-karajia': 2400, 'CAJ-revash': 2800,
  'PIU-huancabamba': 1933,
  'LMA-lomas-lachay': 600
};

function peElevation(p){
  if (!p) return 0;
  const m = PE_ELEV[p.id];
  if (m) return m;
  /* No figure on file, so fall back on what the region implies.
     Better a band than a blank. */
  if (['IQU','MDD'].indexOf(p.abbr) !== -1) return 150;
  if (['LMA','ICA','TRU','LAM','PIU'].indexOf(p.abbr) !== -1) return 50;
  if ((p.flags || []).indexOf('extreme') !== -1) return 4200;
  if ((p.flags || []).indexOf('altitude') !== -1) return 3300;
  if (['CUS','SAC','TIT','ANC','AYA','CAJ','AQP'].indexOf(p.abbr) !== -1) return 3000;
  return 400;
}

function peIsHighAltitude(p){ return peElevation(p) >= 2500; }
function peIsVeryHigh(p){ return peElevation(p) >= 4000; }

/* The three bands, which decide what the season means. */
function peZone(p){
  if (!p) return 'costa';
  if (['IQU','MDD'].indexOf(p.abbr) !== -1) return 'selva';
  if ((p.flags || []).indexOf('jungle') !== -1) return 'selva';
  if (peElevation(p) >= 1500) return 'sierra';
  return 'costa';
}

/* Coast. Peru has one, on the Pacific, and it is cold: the
   Humboldt current runs up from the Antarctic, which is why Lima
   swims in a wetsuit and Máncora does not. */
function peMaybeCoastal(p){
  if (!p) return false;
  const f = p.flags || [];
  if (f.indexOf('beach') !== -1 || f.indexOf('surf') !== -1 || f.indexOf('dive') !== -1) return true;
  if (['beach','coast','island'].indexOf(p.kind) !== -1) return true;
  if (peZone(p) !== 'costa') return false;
  return ['LMA','ICA','TRU','LAM','PIU'].indexOf(p.abbr) !== -1 && p.lon < -76.5;
}

function peSeaOf(p){
  if (!p) return 'the sea';
  /* North of about five degrees south the Humboldt gives way to
     warm equatorial water, which is the whole reason the north
     coast has a beach season and Lima does not. */
  return (p.lat > -5.5) ? 'the warm Pacific' : 'the Pacific';
}

/* Where altitude sickness is a real prospect rather than a
   talking point, and where coca tea gets offered on arrival. */
function peSoroche(p){
  const m = peElevation(p);
  if (m >= 4500) return 'severe';
  if (m >= 3500) return 'serious';
  if (m >= 2800) return 'moderate';
  if (m >= 2000) return 'mild';
  return 'none';
}

/* Sites and trails that shut, cap numbers, or are simply a bad
   idea in the Andean wet season from roughly December to March.
   The Inca Trail closes for all of February every year. */
function peWetSeasonAffected(p){
  if (!p) return false;
  if (peZone(p) !== 'sierra') return false;
  const f = p.flags || [];
  return f.indexOf('trek') !== -1 || f.indexOf('hiking') !== -1 ||
         f.indexOf('climbing') !== -1 || p.kind === 'trek';
}

/* The capped sites, where a ticket bought on the day does not
   exist and the booking window is months rather than weeks. */
function peNeedsPermit(p){
  return !!p && (p.flags || []).indexOf('permit') !== -1;
}

/* River level country, where the season moves the water by about
   ten metres and changes what a boat can reach. */
function peIsRiverSeason(p){
  return !!p && peZone(p) === 'selva';
}

/* Lima's own weather problem: a marine layer called the garúa
   that sits on the city from roughly May to November, grey all
   day, with no rain under it. */
function peIsGaruaBelt(p){
  if (!p) return false;
  if (p.abbr !== 'LMA') return false;
  return peElevation(p) < 1000;
}
