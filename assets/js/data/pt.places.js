/* ===========================================================
   PORTUGAL — regions and places

   Same packed-array shape as everything else in the atlas:

     id -> [ name, region, kind, lat, lon, prominence, land[], who[], flags[], blurb ]

   Its own namespace (PT_PLACES / ptPlaceGet), so nothing here
   touches the US map, the US search index or the planner until
   the atlases are deliberately joined.

   Portugal's official statistical regions are too coarse for a
   country this shape: the Centro region alone runs from the
   Atlantic beaches to the Spanish border and takes in the highest
   mountain on the mainland. So the twelve regions here follow
   what people actually do: Lisbon separately from the coast an
   hour west, the Douro separately from Porto, and both Atlantic
   archipelagos on their own because they are a flight away.

   Region codes are three letters and avoid every code already
   taken by the other countries in the atlas.

   The vocabulary is Portugal's own. A pousada is a state-founded
   hotel in a convent or a castle. Azulejos are the painted tiles
   that cover churches, stations and whole house fronts. Fado is
   the song, and there are two kinds, Lisbon's and Coimbra's, and
   people will tell you which one they prefer.
   =========================================================== */

/* ---------- what a place IS, Portuguese edition ---------- */
const PT_KIND = {
  city:      'City',
  town:      'Town',
  village:   'Village',
  district:  'Quarter',
  palace:    'Palace',
  castle:    'Castle',
  monastery: 'Monastery',
  convent:   'Convent',
  church:    'Church',
  cathedral: 'Cathedral',
  museum:    'Museum',
  ruin:      'Ruins',
  prehistory:'Prehistoric site',
  fort:      'Fortress',
  beach:     'Beach',
  coast:     'Coast',
  cliff:     'Cliff',
  island:    'Island',
  lagoon:    'Lagoon',
  cave:      'Cave',
  caldera:   'Caldera',
  volcano:   'Volcano',
  mountain:  'Mountain',
  valley:    'Valley',
  river:     'River',
  lake:      'Lake',
  falls:     'Waterfall',
  spring:    'Hot spring',
  forest:    'Forest',
  vineyard:  'Vineyard',
  np:        'National park',
  reserve:   'Natural park',
  spa:       'Spa town',
  market:    'Market',
  levada:    'Levada walk',
  region:    'Region'
};

/* ---------- why you would go ---------- */
const PT_FLAG = {
  unesco:    ['UNESCO',           'On the World Heritage list'],
  manueline: ['Manueline',        'The ropes, knots and sea monsters of the 1500s'],
  azulejo:   ['Azulejos',         'Painted tile, by the acre'],
  moorish:   ['Moorish',          'Five centuries of al-Andalus, still visible'],
  roman:     ['Roman',            'Lusitania, and the stone is still standing'],
  medieval:  ['Medieval',         'A centre that predates the gunpowder age'],
  prehistory:['Prehistoric',      'Rock art, dolmens or standing stones'],
  castle:    ['Castle',           'Walls you can get up onto'],
  palace:    ['Palace',           'Built for a court, and the scale shows it'],
  monastery: ['Monastery',        'Monastic, and the buildings survive'],
  church:    ['Church',           'The building itself is the reason'],
  museum:    ['Museum',           'A collection worth the trip on its own'],
  art:       ['Art',              'A collection worth the trip'],
  modern:    ['Modern',           'Architecture and design from the last century'],
  streetart: ['Street art',       'Painted walls that are the reason to walk here'],
  fado:      ['Fado',             'Sung properly, in a room that listens'],
  music:     ['Live music',       'A scene, rather than a bar with a speaker'],
  food:      ['Food',             'Worth planning meals around'],
  seafood:   ['Seafood',          'Whatever came in this morning'],
  wine:      ['Wine',             'An appellation, and somewhere to taste it'],
  port:      ['Port wine',        'The lodges, the quintas or both'],
  market:    ['Market',           'A real one, where people shop'],
  beach:     ['Beach',            'Sand and swimming'],
  surf:      ['Surf',             'Real swell, and a break with a name'],
  bigwave:   ['Big wave',         'The kind that gets towed into'],
  dive:      ['Diving',           'Worth getting in with a tank'],
  whales:    ['Whales',           'Reliable enough to plan around'],
  dolphins:  ['Dolphins',         'Resident, not a matter of luck'],
  coastal:   ['Coastal',          'The sea is the whole point'],
  cliff:     ['Cliffs',           'A vertical drop and a path along it'],
  island:    ['Island',           'Reached by boat or a flight'],
  volcanic:  ['Volcanic',         'Craters, lava and ground that still steams'],
  springs:   ['Hot springs',      'Geothermal water you get into'],
  hiking:    ['Hiking',           'Real walking, not a viewpoint car park'],
  levada:    ['Levada',           'A irrigation channel with a path beside it'],
  climbing:  ['Climbing',         'Rock, or a serious scramble'],
  cycling:   ['Cycling',          'A route worth the gears'],
  kayak:     ['Paddling',         'A river or a coast worth getting on'],
  wildlife:  ['Wildlife',         'Animals are the draw'],
  birding:   ['Birds',            'Storks, raptors or a serious colony'],
  forest:    ['Forest',           'Laurel, cork oak or planted pine'],
  park:      ['Protected',        'A national or natural park'],
  rural:     ['Countryside',      'Cork oaks, vines and a long way between them'],
  remote:    ['Remote',           'A long way from the next town'],
  historic:  ['Historic',         'A centre that has been kept'],
  pilgrim:   ['Pilgrimage',       'A route or a destination'],
  festival:  ['Festival',         'A date that takes over the town'],
  nightlife: ['Nightlife',        'The evening is the reason'],
  spa:       ['Thermal spa',      'Water the state recognises as medicinal'],
  tram:      ['Tram',             'A line worth riding for itself'],
  road:      ['Driving',          'The road is the reason'],
  crowds:    ['Go early',         'Busy enough that the hour matters'],
  darksky:   ['Dark skies',       'No light pollution to speak of'],
  family:    ['For children',     'Built with them in mind'],
  heat:      ['Heat',             'Plan the day around the middle of it'],
  golf:      ['Golf',             'Courses people fly in for'],
  tiles:     ['Tilework',         'Not decoration; the point of the building'],
  lake:      ['Lake',             'Water you can get out on'],
  river:     ['River',            'The way through, or the reason'],
  falls:     ['Waterfall',        'A named fall, not a trickle'],
  cave:      ['Caves',            'Open to walk or paddle into'],
  garden:    ['Gardens',          'The planting is the point'],
  fort:      ['Fortress',         'Walls built to be attacked'],
  ruins:     ['Ruins',            'A site you walk around'],
  war:       ['Wartime',          'A battle, or what it left behind'],
  crafts:    ['Crafts',           'Makers and their workshops'],
  train:     ['Train',            'A line worth riding for itself'],
  shopping:  ['Shopping',         'Worth the suitcase space']
};

/* ---------- regions ----------
   [ English name, Portuguese name, character, what it is ] */
const PT_REGIONS = {
  LIS: ['Lisbon', 'Lisboa', 'urban',
    'Seven hills, yellow trams, a river wide enough to look like the sea, and the only European capital facing west into the Atlantic.'],
  SIN: ['Sintra & the coast', 'Sintra e a Costa', 'coastal',
    'A damp wooded hill of romantic palaces half an hour from the capital, the westernmost point of mainland Europe, and the surf and seafood at Cascais and Guincho.'],
  ALE: ['Alentejo', 'Alentejo', 'rural',
    'A third of the country and five per cent of the people: cork oak, wheat, whitewashed hill towns, megaliths older than Stonehenge and a wild coast nobody built on.'],
  ALG: ['Algarve', 'Algarve', 'coastal',
    'Ochre cliffs and sea caves in the west, flat sandbar islands in the east, three hundred days of sun, and a hinterland that empties out ten minutes inland.'],
  POR: ['Porto', 'Porto', 'urban',
    'Granite, tiles and iron on a gorge above the Douro, with the port lodges on the far bank and a working city that has not been prettified.'],
  DOU: ['The Douro valley', 'Douro', 'rural',
    'The oldest demarcated wine region in the world, terraced by hand into schist so steep the vines are held up by dry stone walls.'],
  MIN: ['The Minho', 'Minho', 'rural',
    'Green, wet and the oldest part of the country: Braga’s baroque, the first capital at Guimarães, vinho verde, and the only national park in Portugal.'],
  TMD: ['Trás-os-Montes', 'Trás-os-Montes', 'mountain',
    'Behind the mountains, which is what the name means: granite villages, Palaeolithic rock carvings in the Côa valley, and the emptiest roads in the country.'],
  BEI: ['The Beiras', 'Beiras', 'mountain',
    'Coimbra and its university, the lagoon and canals at Aveiro, schist villages in the hills, and the highest mountain on the mainland at Serra da Estrela.'],
  CEN: ['Estremadura', 'Estremadura e Ribatejo', 'historic',
    'Three of the great monastic buildings of Europe within an hour of each other, the walled town of Óbidos, Fátima, and the big wave at Nazaré.'],
  MDR: ['Madeira', 'Madeira', 'island',
    'A volcanic island in the Atlantic with laurel forest on the UNESCO list, irrigation channels you walk beside for miles, and no flat ground anywhere.'],
  AZO: ['The Azores', 'Açores', 'island',
    'Nine islands a third of the way to North America, with crater lakes, hot springs, hydrangea hedges and the best whale watching in Europe.']
};

/* ---------- places ---------- */
const PT_PLACES = {

  /* ===================== LISBON ===================== */
  'LIS-alfama': ['Alfama','LIS','district',38.7120,-9.1300,9,['urban'],['couple','solo','friends'],['fado','moorish','historic','tram','food','music','crowds'],
    'The quarter the 1755 earthquake left standing, because it sits on bedrock, with lanes too narrow for cars and washing strung between the windows.'],
  'LIS-belem': ['Belém','LIS','district',38.6970,-9.2060,9,['urban','water'],['couple','family','solo'],['unesco','manueline','monastery','museum','food','historic','crowds'],
    'Where the ships left for India, with a monastery paid for by the pepper tax, a tower in the river and the original custard tart recipe since 1837.'],
  'LIS-jeronimos': ['Mosteiro dos Jerónimos','LIS','monastery',38.6979,-9.2065,9,['urban'],['couple','family','solo'],['unesco','manueline','monastery','historic','crowds','church'],
    'Two hundred years of carving in soft limestone, with ropes, artichokes and sea monsters in the cloister, and Vasco da Gama in the church.'],
  'LIS-torre-de-belem': ['Torre de Belém','LIS','fort',38.6916,-9.2160,8,['urban','water'],['family','couple','solo'],['unesco','manueline','historic','crowds','fort'],
    'A 1514 river fort that was once surrounded by water, with a rhinoceros carved into the base from an animal sent to the king in 1515.'],
  'LIS-baixa-chiado': ['Baixa & Chiado','LIS','district',38.7110,-9.1400,8,['urban'],['couple','solo','family'],['historic','shopping','food','tram','nightlife','azulejo'],
    'Rebuilt on a grid after 1755 using Europe’s first earthquake-resistant frame, with a lift by a student of Eiffel connecting the two levels.'],
  'LIS-bairro-alto': ['Bairro Alto','LIS','district',38.7130,-9.1450,7,['urban'],['friends','couple','solo'],['nightlife','fado','food','music','historic'],
    'Quiet all day and then from about ten at night the whole grid becomes one bar, with people drinking in the street until the small hours.'],
  'LIS-tram-28': ['Tram 28','LIS','district',38.7100,-9.1350,7,['urban'],['family','couple','friends'],['tram','historic','crowds'],
    'A 1930s wooden Remodelado grinding from Martim Moniz to Campo Ourique through streets a bus would not fit down, standing room only by nine.'],
  'LIS-lx-factory': ['LX Factory','LIS','district',38.7020,-9.1790,6,['urban'],['friends','couple','solo'],['modern','food','streetart','nightlife','shopping','art'],
    'A nineteenth-century thread and fabric complex under the bridge, now studios, a bookshop in a print works and a roof bar.'],
  'LIS-gulbenkian': ['Museu Calouste Gulbenkian','LIS','museum',38.7375,-9.1540,8,['urban'],['couple','solo','family'],['art','museum','modern','park'],
    'One man’s collection, from Egyptian bronzes to Lalique, in a 1969 modernist building in a garden, which is among the best small museums anywhere.'],
  'LIS-azulejo-museum': ['Museu Nacional do Azulejo','LIS','museum',38.7250,-9.1140,7,['urban'],['couple','solo','family'],['azulejo','tiles','museum','art','historic','church'],
    'Five centuries of tile in a convent, including a twenty-three metre panel of the city as it was before the earthquake flattened it.'],
  'LIS-castelo-sao-jorge': ['Castelo de São Jorge','LIS','castle',38.7139,-9.1335,7,['urban'],['family','couple','solo'],['castle','moorish','historic','crowds'],
    'A Moorish citadel taken in 1147, on the highest hill, with eleven towers to walk and the whole city and river laid out below.'],
  'LIS-time-out-market': ['Time Out Market','LIS','market',38.7070,-9.1460,6,['urban'],['friends','family','couple'],['food','market','crowds','modern'],
    'Half of the 1892 Ribeira market given over to stalls run by named chefs, which started here in 2014 and has since been copied worldwide.'],
  'LIS-parque-das-nacoes': ['Parque das Nações','LIS','district',38.7680,-9.0960,6,['urban','water'],['family','couple','group'],['modern','family','museum','food'],
    'The 1998 Expo site on reclaimed industrial land, with one of the largest aquariums in Europe and a cable car along the river.'],
  'LIS-cristo-rei': ['Cristo Rei & Almada','LIS','church',38.6780,-9.1710,5,['urban','water'],['couple','family','solo'],['historic','church','modern'],
    'A twenty-eight metre Christ on an eighty-metre plinth across the river, built in thanks for Portugal staying out of the second war.'],

  /* ===================== SINTRA & THE COAST ===================== */
  'SIN-pena-palace': ['Palácio da Pena','SIN','palace',38.7876,-9.3904,9,['mountain','forest'],['family','couple','friends'],['unesco','palace','historic','crowds','forest','park'],
    'A romantic fantasy of 1854 in yellow, red and tile, built on a ruined monastery by a German prince for a Portuguese queen.'],
  'SIN-quinta-da-regaleira': ['Quinta da Regaleira','SIN','palace',38.7960,-9.3960,8,['forest'],['couple','friends','family'],['unesco','palace','garden','historic','crowds','forest'],
    'An initiation well twenty-seven metres deep with a spiral stair down it, in a garden of grottoes, towers and symbols nobody fully agrees on.'],
  'SIN-sintra-town': ['Sintra','SIN','town',38.7980,-9.3880,8,['mountain','forest'],['couple','family','solo'],['unesco','historic','palace','crowds','food','forest'],
    'Byron called it glorious Eden, which has not helped the parking. A damp microclimate thirty minutes from Lisbon that the court escaped to all summer.'],
  'SIN-cabo-da-roca': ['Cabo da Roca','SIN','cliff',38.7800,-9.4990,7,['water'],['couple','family','friends'],['cliff','coastal','crowds','hiking'],
    'The westernmost point of mainland Europe, a hundred metres of cliff with a lighthouse on it and a great deal of wind.'],
  'SIN-cascais': ['Cascais','SIN','town',38.6970,-9.4210,7,['water','beach'],['family','couple','friends'],['beach','coastal','seafood','food','cycling','nightlife'],
    'A fishing village the royal family took up in 1870, now a marina town with small beaches, a cycle path to Guincho and a good museum or two.'],
  'SIN-praia-do-guincho': ['Praia do Guincho','SIN','beach',38.7320,-9.4720,7,['beach','water'],['friends','couple','solo'],['surf','beach','coastal','park'],
    'A wide dune beach that the north wind blows across almost every afternoon, which makes it a windsurfing venue and a difficult place to read a book.'],
  'SIN-palacio-nacional': ['Palácio Nacional de Sintra','SIN','palace',38.7975,-9.3907,7,['mountain'],['couple','family','solo'],['unesco','palace','moorish','azulejo','tiles','historic'],
    'Two conical kitchen chimneys over a palace lived in by Portuguese royalty for five hundred years, with the oldest tilework in the country.'],
  'SIN-castelo-dos-mouros': ['Castelo dos Mouros','SIN','castle',38.7920,-9.3890,6,['mountain','forest'],['family','friends','couple'],['moorish','castle','hiking','historic','forest','park'],
    'Ninth-century walls running along two ridges above the town, climbed for the view down onto the Pena palace and out to the sea.'],
  'SIN-monserrate': ['Palácio de Monserrate','SIN','palace',38.7930,-9.4120,6,['forest'],['couple','solo','family'],['palace','garden','historic','forest','park'],
    'A Moorish-Gothic-Indian villa of 1858 in a thirty-hectare garden planted by continent, which is the quiet alternative to Pena.'],
  'SIN-ericeira': ['Ericeira','SIN','town',38.9630,-9.4160,7,['water','beach'],['friends','couple','family'],['surf','beach','seafood','coastal','food'],
    'A World Surfing Reserve, one of only a handful, with seven named breaks in four kilometres and a whitewashed fishing town above them.'],
  'SIN-mafra': ['Palácio de Mafra','SIN','palace',38.9370,-9.3260,6,['rural'],['couple','family','solo'],['unesco','palace','monastery','historic','museum','church'],
    'Forty thousand square metres built on Brazilian gold, with a library of thirty-six thousand volumes guarded from insects by a colony of bats.'],
  'SIN-arrabida': ['Serra da Arrábida','SIN','reserve',38.4800,-9.0000,7,['mountain','beach','water'],['couple','family','friends'],['park','beach','coastal','hiking','dive','wine'],
    'Limestone hills dropping into water the colour of the Mediterranean, with the best beaches near Lisbon and a convent on the ridge.'],

  /* ===================== ALENTEJO ===================== */
  'ALE-evora': ['Évora','ALE','city',38.5714,-7.9135,9,['rural'],['couple','solo','family'],['unesco','roman','medieval','historic','food','wine','church','heat'],
    'A Roman temple, a cathedral, a chapel lined with the bones of five thousand monks, and an aqueduct that houses are built into, all inside the walls.'],
  'ALE-monsaraz': ['Monsaraz','ALE','village',38.4430,-7.3800,8,['rural'],['couple','solo','family'],['medieval','castle','darksky','historic','rural','wine'],
    'A walled village on a quartzite ridge above the largest artificial lake in Europe, in a certified dark sky reserve with no street lighting to speak of.'],
  'ALE-marvao': ['Marvão','ALE','village',39.3940,-7.3760,8,['mountain','rural'],['couple','solo','friends'],['medieval','castle','remote','historic','rural','hiking'],
    'A granite village inside its walls on a crag at eight hundred and sixty-five metres, with Spain on one side and the Alentejo plain on the other.'],
  'ALE-costa-vicentina': ['Costa Vicentina','ALE','coast',37.5000,-8.8000,8,['water','beach'],['friends','couple','solo'],['surf','beach','cliff','park','hiking','remote','coastal'],
    'A hundred kilometres of protected Atlantic coast with cliffs, empty beaches at the bottom of them, and a path along the top called the Rota Vicentina.'],
  'ALE-almendres': ['Cromeleque dos Almendres','ALE','prehistory',38.5570,-8.0600,7,['rural'],['solo','couple','family'],['prehistory','historic','rural','darksky','remote'],
    'Ninety-five granite stones in two ovals, raised around 6000 BC, which makes them two thousand years older than Stonehenge, in a cork oak grove.'],
  'ALE-comporta': ['Comporta','ALE','beach',38.3800,-8.7900,7,['beach','water'],['couple','family','friends'],['beach','coastal','rural','food','birding'],
    'Rice paddies, storks and sixty kilometres of empty Atlantic sand an hour from Lisbon, discovered by the fashionable and still mostly low-rise.'],
  'ALE-monsanto': ['Monsanto','ALE','village',40.0380,-7.1150,7,['mountain','rural'],['couple','solo','friends'],['medieval','remote','rural','historic','castle','hiking'],
    'A village built among and under granite boulders the size of houses, with roofs wedged between them and one of them balanced over a doorway.'],
  'ALE-vila-nova-milfontes': ['Vila Nova de Milfontes','ALE','town',37.7250,-8.7830,6,['water','beach'],['family','couple','friends'],['beach','coastal','surf','seafood','park'],
    'Where the Mira estuary meets the sea, with a calm river beach on one side and the Atlantic on the other, which suits families and surfers equally.'],
  'ALE-estremoz-borba': ['Estremoz & the marble towns','ALE','town',38.8430,-7.5860,6,['rural'],['couple','solo','family'],['medieval','rural','market','wine','historic','heat'],
    'Three towns built on one of the largest marble deposits in the world, where the pavements, the doorsteps and the bus shelters are all marble.'],
  'ALE-mertola': ['Mértola','ALE','town',37.6400,-7.6620,6,['rural','water'],['solo','couple','family'],['moorish','roman','medieval','historic','rural','remote','birding'],
    'A hill town above the Guadiana whose parish church was a mosque and still has the mihrab, with Roman, Islamic and medieval museums in the streets.'],
  'ALE-alqueva': ['Lago Alqueva','ALE','lake',38.2000,-7.5000,6,['water','rural'],['couple','family','friends'],['darksky','lake','kayak','rural','remote'],
    'Two hundred and fifty square kilometres of reservoir, the largest in Europe, and the heart of the world’s first certified starlight tourism destination.'],
  'ALE-porto-covo-pessegueiro': ['Porto Covo & Ilha do Pessegueiro','ALE','village',37.8530,-8.7900,5,['water','beach'],['couple','family','solo'],['beach','coastal','fort','seafood','rural','park'],
    'A white village of single-storey fishermen’s houses on the cliff, with a ruined fort on an island just offshore that Camões wrote about.'],

  /* ===================== ALGARVE ===================== */
  'ALG-benagil': ['Benagil & the sea caves','ALG','cave',37.0860,-8.4250,8,['water'],['couple','family','friends'],['cave','coastal','kayak','cliff','crowds','beach'],
    'A domed cave with a hole in the roof and a beach inside it, reachable only from the water, and now by kayak or guided boat rather than by swimming.'],
  'ALG-ponta-da-piedade': ['Ponta da Piedade','ALG','cliff',37.0810,-8.6680,8,['water'],['couple','family','friends'],['cliff','coastal','kayak','hiking','beach'],
    'Ochre stacks, arches and grottoes at the end of the headland below Lagos, with a staircase of a hundred and eighty steps down to the boats.'],
  'ALG-lagos': ['Lagos','ALG','town',37.1020,-8.6730,7,['water','beach'],['friends','couple','family'],['beach','coastal','nightlife','historic','seafood','surf'],
    'A walled town that was the base for the voyages down the African coast, and also the site of the first European slave market, which the museum does not avoid.'],
  'ALG-tavira': ['Tavira','ALG','town',37.1270,-7.6500,7,['water'],['couple','family','solo'],['moorish','historic','food','azulejo','coastal','island','seafood'],
    'Thirty-seven churches, a Roman bridge, pyramid roofs found nowhere else in Portugal, and an island beach ten minutes away by ferry.'],
  'ALG-ria-formosa': ['Ria Formosa','ALG','lagoon',37.0200,-7.8500,7,['water','beach'],['family','couple','solo'],['birding','park','island','beach','wildlife','kayak'],
    'Sixty kilometres of lagoon behind five barrier islands, with flamingos, seahorses, clam beds and ferries out to sand with nothing on it.'],
  'ALG-sagres': ['Sagres & Cabo de São Vicente','ALG','cliff',37.0230,-8.9970,7,['water'],['friends','couple','solo'],['cliff','surf','coastal','historic','remote','park'],
    'The southwest corner of Europe, with a fortress on the headland, a lighthouse on the cape and the Atlantic arriving from two directions.'],
  'ALG-praia-da-marinha': ['Praia da Marinha','ALG','beach',37.0890,-8.4120,7,['beach','water'],['couple','family','friends'],['beach','cliff','coastal','hiking','crowds'],
    'The beach on every Algarve poster, with two arches in the rock offshore and a clifftop path running east towards Benagil.'],
  'ALG-monchique': ['Serra de Monchique','ALG','mountain',37.3170,-8.5550,6,['mountain','forest'],['couple','solo','family'],['hiking','spa','forest','rural','remote','road'],
    'The Algarve’s mountain at nine hundred and two metres, with thermal springs the Romans used, cork and eucalyptus, and twenty degrees of cool.'],
  'ALG-alvor-silves': ['Silves','ALG','town',37.1890,-8.4380,6,['rural'],['couple','solo','family'],['moorish','castle','medieval','historic','rural'],
    'The Moorish capital of the Algarve, with a red sandstone castle above an inland town that was a port until the river silted up.'],
  'ALG-praia-da-rocha': ['Praia da Rocha','ALG','beach',37.1180,-8.5370,5,['beach','water'],['friends','family','group'],['beach','nightlife','coastal','crowds','golf'],
    'A wide beach under ochre cliffs with a resort strip above it, which is the Algarve at its busiest and makes no apology for it.'],
  'ALG-alte-querenca': ['Alte & the barrocal','ALG','village',37.2350,-8.1720,5,['rural','mountain'],['couple','solo','family'],['rural','historic','remote','hiking','azulejo'],
    'Whitewashed villages in the limestone hills ten minutes inland, with springs, almond blossom in February and almost no visitors.'],
  'ALG-praia-da-bordeira': ['Praia da Bordeira & Carrapateira','ALG','beach',37.1880,-8.9030,6,['beach','water'],['friends','couple','solo'],['surf','beach','coastal','park','remote'],
    'A kilometre of sand behind a dune and a river at the back of it, on the wild west coast, with consistent swell and no development.'],

  /* ===================== PORTO ===================== */
  'POR-ribeira': ['Ribeira','POR','district',41.1405,-8.6130,9,['urban','water'],['couple','family','friends'],['unesco','historic','food','azulejo','crowds','music'],
    'Six floors of houses stacked on the quay under the Luís I bridge, with laundry on the fronts and the port boats moored in front of them.'],
  'POR-livraria-lello': ['Livraria Lello','POR','museum',41.1470,-8.6150,7,['urban'],['couple','family','solo'],['historic','art','crowds','modern'],
    'A 1906 bookshop with a crimson staircase and a stained glass ceiling, which charges admission against the ticket price of a book.'],
  'POR-vila-nova-de-gaia': ['Vila Nova de Gaia','POR','district',41.1370,-8.6130,8,['urban','water'],['couple','friends','family'],['port','wine','food','historic','crowds'],
    'The far bank, where every port house has had its lodges since 1756, because the wine was shipped from here rather than from the vineyards.'],
  'POR-sao-bento': ['Estação de São Bento','POR','district',41.1455,-8.6107,7,['urban'],['family','couple','solo'],['azulejo','tiles','historic','art','crowds'],
    'Twenty thousand tiles in the booking hall, painted over eleven years from 1905, showing Portuguese history and the arrival of the railway.'],
  'POR-serralves': ['Serralves','POR','museum',41.1590,-8.6590,7,['urban'],['couple','solo','family'],['art','modern','museum','garden','park'],
    'A pink art deco villa of 1940 and a Siza-designed contemporary gallery in eighteen hectares of park, with a treetop walk over the whole thing.'],
  'POR-clerigos': ['Torre dos Clérigos','POR','church',41.1457,-8.6146,6,['urban'],['family','couple','solo'],['church','historic','crowds'],
    'Seventy-six metres of granite baroque, two hundred and twenty-five steps, and the thing you orientate yourself by from anywhere in the city.'],
  'POR-matosinhos': ['Matosinhos','POR','district',41.1830,-8.6900,6,['water','beach'],['family','friends','couple'],['seafood','beach','coastal','food','surf'],
    'Where Porto eats fish, grilled on the pavement outside the restaurants, with a long beach and a Siza tea house out on the rocks.'],
  'POR-bolhao-market': ['Mercado do Bolhão','POR','market',41.1490,-8.6060,6,['urban'],['solo','couple','family'],['market','food','historic','modern'],
    'The city’s food market since 1839, reopened in 2022 after a long rebuild, with the same traders and considerably better drainage.'],
  'POR-casa-da-musica': ['Casa da Música','POR','museum',41.1590,-8.6300,6,['urban'],['couple','friends','solo'],['modern','music','art'],
    'Rem Koolhaas’s faceted white concrete shoebox of 2005, with a main hall glazed at both ends so the city is the backdrop to the orchestra.'],
  'POR-foz-do-douro': ['Foz do Douro','POR','district',41.1500,-8.6800,5,['water','urban'],['couple','family','solo'],['coastal','food','beach','historic'],
    'Where the river meets the Atlantic, with a boardwalk, a lighthouse on the breakwater and the city’s grandest nineteenth-century houses.'],

  /* ===================== THE DOURO VALLEY ===================== */
  'DOU-pinhao': ['Pinhão','DOU','village',41.1900,-7.5450,8,['rural','water'],['couple','friends','solo'],['port','wine','unesco','rural','train','river','azulejo'],
    'The centre of the port country, with a railway station tiled with harvest scenes and quintas terraced up both sides of the river above it.'],
  'DOU-douro-train': ['Linha do Douro','DOU','river',41.1500,-7.7000,8,['rural','water'],['couple','family','solo'],['train','unesco','rural','river','road'],
    'The last stretch from Régua to Pocinho runs on a ledge at the water’s edge for a hundred kilometres, which is among the great European railway rides.'],
  'DOU-quinta-do-crasto': ['The quintas','DOU','vineyard',41.1700,-7.6000,8,['rural'],['couple','friends','solo'],['port','wine','unesco','rural','food'],
    'Working estates on the terraces that take visitors for tastings, lunch and occasionally the foot treading, which still happens in granite tanks.'],
  'DOU-peso-da-regua': ['Peso da Régua','DOU','town',41.1620,-7.7890,6,['rural','water'],['solo','couple','family'],['port','wine','museum','train','river','unesco'],
    'Where the demarcated region is administered and where the barrels used to be loaded onto rabelo boats for the run down to Gaia.'],
  'DOU-lamego': ['Lamego','DOU','town',41.0960,-7.8100,6,['rural','mountain'],['couple','family','solo'],['church','azulejo','pilgrim','historic','wine','tiles'],
    'A baroque staircase of six hundred and eighty-six steps in nine flights, tiled in blue and white, climbing to a sanctuary above the town.'],
  'DOU-sao-joao-pesqueira': ['São João da Pesqueira','DOU','village',41.1400,-7.4000,5,['rural'],['couple','solo','friends'],['port','wine','rural','unesco','darksky','remote'],
    'The oldest demarcation stones in the region are in this parish, marking the 1756 boundary, and the viewpoint at São Salvador do Mundo is the best in the valley.'],
  'DOU-foz-coa-douro': ['Vale do Douro Superior','DOU','valley',41.0800,-7.1000,6,['rural','water'],['solo','couple','friends'],['remote','rural','river','birding','darksky','park'],
    'Above Pocinho the terraces give way to schist gorges, almond groves and a stretch of river that griffon vultures and black storks nest along.'],
  'DOU-mesao-frio': ['Mesão Frio & the Marão road','DOU','valley',41.1600,-7.8700,5,['rural','mountain'],['couple','solo','friends'],['road','rural','wine','unesco','hiking'],
    'The pass where the Atlantic weather stops and the Douro climate starts, which is why the vineyards begin exactly here and not a kilometre west.'],

  /* ===================== THE MINHO ===================== */
  'MIN-guimaraes': ['Guimarães','MIN','city',41.4420,-8.2960,8,['rural','urban'],['couple','family','solo'],['unesco','medieval','castle','historic','food','museum'],
    'Where Portugal was founded, which the city wall announces in large letters, with a tenth-century castle and a ducal palace below it.'],
  'MIN-braga': ['Braga','MIN','city',41.5450,-8.4260,7,['urban'],['couple','family','solo'],['church','historic','food','pilgrim','festival','museum'],
    'The religious capital, with the oldest cathedral in the country and an Easter week that is the most elaborate in Portugal.'],
  'MIN-bom-jesus': ['Bom Jesus do Monte','MIN','church',41.5540,-8.3770,8,['mountain','forest'],['couple','family','solo'],['unesco','church','pilgrim','historic','forest','tram'],
    'A baroque stairway of five hundred and seventy-seven steps zigzagging up through chapels, with a water-counterweight funicular of 1882 beside it.'],
  'MIN-peneda-geres': ['Parque Nacional da Peneda-Gerês','MIN','np',41.7500,-8.1500,8,['mountain','forest','water'],['friends','family','couple'],['park','hiking','falls','wildlife','remote','rural','darksky'],
    'The only national park in Portugal, with granite moorland, Iron Age settlements, wolves, wild ponies and a great many waterfalls to swim under.'],
  'MIN-viana-do-castelo': ['Viana do Castelo','MIN','town',41.6950,-8.8300,6,['water','urban'],['couple','family','solo'],['historic','beach','coastal','festival','church','food'],
    'A Renaissance square, a basilica on the hill reached by funicular, gold filigree jewellery and the biggest folk festival in the north in August.'],
  'MIN-ponte-de-lima': ['Ponte de Lima','MIN','town',41.7670,-8.5830,6,['rural','water'],['couple','solo','family'],['medieval','roman','rural','wine','market','historic'],
    'The oldest town in Portugal, with a Roman and medieval bridge across the Lima and a fortnightly market running since 1125.'],
  'MIN-citania-briteiros': ['Citânia de Briteiros','MIN','prehistory',41.5270,-8.3100,5,['mountain','rural'],['solo','couple','family'],['prehistory','ruins','historic','hiking','rural'],
    'An Iron Age hill settlement of round stone houses with its paved streets and drainage intact, occupied until the Romans came.'],
  'MIN-barcelos': ['Barcelos','MIN','town',41.5310,-8.6180,5,['rural'],['family','solo','couple'],['market','rural','historic','festival','crafts'],
    'A Thursday market that has run since 1412 and takes over the whole central square, and the origin of the painted cockerel sold across Portugal.'],
  'MIN-valenca': ['Valença do Minho','MIN','fort',42.0300,-8.6400,5,['rural','water'],['family','couple','solo'],['fort','medieval','historic','rural'],
    'A double ring of seventeenth-century star fortifications on the Spanish border, with a town inside them and Galicia across the bridge.'],
  'MIN-amarante': ['Amarante','MIN','town',41.2680,-8.0810,5,['rural','water'],['couple','solo','family'],['historic','food','church','rural','river','wine'],
    'A granite bridge, a monastery over the river, and a confectionery tradition of frankly suggestive cakes tied to a pre-Christian fertility saint.'],

  /* ===================== TRÁS-OS-MONTES ===================== */
  'TMD-coa-valley': ['Vale do Côa','TMD','prehistory',41.0800,-7.1100,8,['rural','water'],['solo','couple','family'],['unesco','prehistory','museum','river','remote','darksky'],
    'Thousands of Palaeolithic engravings on schist along seventeen kilometres of river, found in 1994 when a dam was already under construction and cancelled.'],
  'TMD-braganca': ['Bragança','TMD','town',41.8060,-6.7570,6,['mountain','rural'],['solo','couple','family'],['medieval','castle','remote','historic','museum','rural'],
    'A walled citadel on a hill in the far northeast corner, with a twelfth-century town hall that is the oldest civic building in Portugal.'],
  'TMD-montesinho': ['Parque Natural de Montesinho','TMD','reserve',41.9500,-6.8000,6,['mountain','forest'],['solo','friends','couple'],['park','wildlife','remote','rural','hiking','darksky'],
    'Seventy-five thousand hectares of oak and chestnut on the Spanish border, with Iberian wolves, communal villages and smoked pork from the hills.'],
  'TMD-chaves': ['Chaves','TMD','spa',41.7400,-7.4700,5,['rural','water'],['solo','couple','family'],['roman','spa','springs','historic','rural','food'],
    'A Roman bridge still carrying traffic, thermal water coming out of the ground at seventy-three degrees, and the best cured ham in the country.'],
  'TMD-vila-real-mateus': ['Casa de Mateus','TMD','palace',41.2970,-7.7300,6,['rural'],['couple','family','solo'],['palace','garden','historic','wine','art'],
    'The baroque house on the rosé bottle, with a cedar tunnel in the garden clipped since the 1940s and a working library and music programme.'],
  'TMD-miranda-do-douro': ['Miranda do Douro','TMD','town',41.4960,-6.2730,5,['rural','water'],['solo','couple','friends'],['remote','medieval','river','birding','park','rural'],
    'A border town where Mirandese is an official language, above a gorge of the Douro that griffon vultures nest in and boats run through.'],
  'TMD-serra-do-alvao': ['Serra do Alvão','TMD','reserve',41.3500,-7.8000,4,['mountain','forest'],['solo','friends','couple'],['park','hiking','falls','rural','remote'],
    'Granite uplands with the Fisgas de Ermelo falls dropping about two hundred metres in stages, and villages where rye is still threshed on stone.'],
  'TMD-torre-de-moncorvo': ['Torre de Moncorvo','TMD','town',41.1740,-7.0530,4,['rural','mountain'],['solo','couple'],['rural','remote','historic','darksky','church'],
    'An almond-growing town with a church too big for it, built when this was the iron road, and blossom across the whole district in February.'],

  /* ===================== THE BEIRAS ===================== */
  'BEI-coimbra': ['Coimbra','BEI','city',40.2033,-8.4103,8,['urban','water'],['couple','solo','family'],['unesco','historic','fado','museum','church','food','music'],
    'The university was founded in 1290 and its baroque library of 1728 is still gilded, dark and kept at humidity by a colony of bats that eat the insects.'],
  'BEI-serra-da-estrela': ['Serra da Estrela','BEI','mountain',40.3220,-7.6150,8,['mountain'],['friends','family','couple'],['park','hiking','remote','rural','road','darksky'],
    'The highest ground on the mainland at one thousand nine hundred and ninety-three metres, with glacial valleys, the only ski lift in Portugal and a sheep cheese.'],
  'BEI-aveiro': ['Aveiro','BEI','city',40.6410,-8.6530,7,['water'],['family','couple','friends'],['historic','food','coastal','kayak','azulejo','tiles'],
    'Salt pans and a lagoon crossed by painted moliceiro boats, with art nouveau house fronts and an egg-yolk sweet sold in little barrels.'],
  'BEI-conimbriga': ['Conímbriga','BEI','ruin',40.0990,-8.4920,7,['rural'],['solo','couple','family'],['roman','ruins','museum','historic','rural'],
    'The best Roman site in Portugal, with mosaic floors still in place and a wall the inhabitants built through their own houses when the Suebi came.'],
  'BEI-piodao': ['Piódão','BEI','village',40.2290,-7.8220,7,['mountain','forest'],['couple','solo','friends'],['remote','rural','historic','hiking','darksky'],
    'A schist village stacked on a slope in the Serra do Açor, with blue window frames because blue paint was the only colour the shop stocked.'],
  'BEI-buçaco': ['Mata do Buçaco','BEI','forest',40.3760,-8.3660,6,['forest','mountain'],['couple','family','solo'],['forest','palace','historic','hiking','park','war'],
    'A walled monastic forest of seven hundred tree species planted from the 1600s, with a neo-Manueline palace hotel dropped in the middle of it.'],
  'BEI-monsanto-beira': ['Sortelha','BEI','village',40.3200,-7.2300,6,['mountain','rural'],['couple','solo','family'],['medieval','castle','remote','rural','historic'],
    'A walled village inside its twelfth-century ring, with a castle on granite above and almost nothing built outside the gate since.'],
  'BEI-figueira-da-foz': ['Figueira da Foz','BEI','town',40.1500,-8.8600,5,['beach','water'],['family','friends','couple'],['beach','surf','coastal','nightlife','seafood'],
    'One of the widest beaches in Europe, so wide they put a boardwalk across it, with a casino behind and a serious surf break at the north end.'],
  'BEI-viseu': ['Viseu','BEI','city',40.6610,-7.9100,5,['rural','urban'],['solo','couple','family'],['historic','museum','wine','azulejo','food','church'],
    'A granite cathedral with a knotted Manueline vault, the Grão Vasco museum of sixteenth-century painting beside it, and Dão wine country around.'],
  'BEI-aldeias-do-xisto': ['Aldeias do Xisto','BEI','village',40.0500,-7.9000,6,['mountain','forest'],['couple','friends','solo'],['remote','rural','hiking','historic','kayak','darksky'],
    'Twenty-seven schist villages in the central hills restored as a network, with river beaches dammed in the streams below several of them.'],

  /* ===================== ESTREMADURA ===================== */
  'CEN-obidos': ['Óbidos','CEN','village',39.3600,-9.1570,8,['rural'],['couple','family','solo'],['medieval','castle','historic','crowds','festival','food'],
    'A walled town given to the queens of Portugal as a wedding present for four centuries, with a walkable rampart and no handrail on it.'],
  'CEN-nazare': ['Nazaré','CEN','town',39.6010,-9.0700,8,['water','beach'],['friends','family','couple'],['bigwave','surf','beach','coastal','cliff','seafood','crowds'],
    'An underwater canyon five thousand metres deep funnels swell into Praia do Norte, where the biggest waves ever surfed have been ridden.'],
  'CEN-batalha': ['Mosteiro da Batalha','CEN','monastery',39.6590,-8.8250,8,['rural'],['couple','family','solo'],['unesco','monastery','medieval','historic','church','manueline'],
    'Built over a century and a half in thanks for a victory in 1385, with roofless chapels that were never finished and the tomb of Henry the Navigator.'],
  'CEN-alcobaca': ['Mosteiro de Alcobaça','CEN','monastery',39.5480,-8.9790,7,['rural'],['couple','solo','family'],['unesco','monastery','medieval','historic','church'],
    'The largest church in Portugal, Cistercian and almost without ornament, holding the tombs of Pedro and Inês, placed foot to foot so they rise facing each other.'],
  'CEN-tomar': ['Convento de Cristo, Tomar','CEN','convent',39.6040,-8.4180,8,['rural'],['couple','family','solo'],['unesco','monastery','manueline','medieval','historic','church'],
    'The Templar headquarters in Portugal, with a round oratory modelled on the Holy Sepulchre and a window of carved ropes, coral and cork that is the Manueline in one object.'],
  'CEN-fatima': ['Fátima','CEN','church',39.6320,-8.6710,6,['rural'],['family','solo','group'],['pilgrim','church','crowds','modern','historic'],
    'Reported apparitions to three shepherd children in 1917, now one of the largest Catholic shrines in the world, with millions arriving on 13 May and 13 October.'],
  'CEN-peniche-berlengas': ['Peniche & the Berlengas','CEN','island',39.4100,-9.5100,7,['water','island','beach'],['friends','couple','family'],['surf','island','dive','birding','park','coastal','beach'],
    'A fishing town with a world tour surf break at Supertubos, and a granite island reserve an hour offshore with a fort on it you can sleep in.'],
  'CEN-mafra-queluz': ['Palácio de Queluz','CEN','palace',38.7500,-9.2590,6,['rural','urban'],['couple','family','solo'],['palace','garden','historic','azulejo','tiles'],
    'A rococo summer palace of 1747 with a tiled canal the court sailed boats on, and formal gardens that are the best surviving in Portugal.'],
  'CEN-leiria-pinhal': ['Pinhal de Leiria','CEN','forest',39.8000,-8.9800,4,['forest','water'],['family','couple','solo'],['forest','beach','park','cycling','coastal'],
    'A maritime pine forest planted from the thirteenth century to stop the dunes and supply the ships, badly burned in 2017 and now replanting.'],
  'CEN-grutas-mira-daire': ['Grutas de Mira de Aire','CEN','cave',39.5400,-8.6900,5,['rural'],['family','couple','friends'],['cave','family','historic'],
    'The largest show cave in Portugal, a hundred and ten metres down through eleven chambers, with an underground lake at the bottom.'],

  /* ===================== MADEIRA ===================== */
  'MDR-funchal': ['Funchal','MDR','city',32.6500,-16.9080,8,['island','water','urban'],['couple','family','solo'],['island','food','market','wine','historic','garden','coastal'],
    'Built up an amphitheatre of hills, with a cable car to the village above and wicker toboggans steered down the street by men in straw hats.'],
  'MDR-pico-do-arieiro': ['Pico do Arieiro to Pico Ruivo','MDR','mountain',32.7350,-16.9280,9,['island','mountain'],['friends','couple','solo'],['hiking','island','remote','darksky','park'],
    'Seven kilometres of ridge above the cloud between the two highest peaks, through tunnels and up stairs cut into the rock, which is the best walk on the island.'],
  'MDR-laurisilva': ['Laurisilva','MDR','forest',32.7600,-17.0000,8,['island','forest'],['couple','solo','family'],['unesco','forest','levada','hiking','island','park','wildlife'],
    'The largest surviving laurel forest in the world, a relic of what covered southern Europe twenty million years ago, on the UNESCO list.'],
  'MDR-levada-25-fontes': ['Levada das 25 Fontes','MDR','levada',32.7570,-17.1300,8,['island','forest'],['couple','family','friends'],['levada','hiking','falls','forest','island','park','crowds'],
    'An irrigation channel from the 1800s walked to a bowl of springs and a waterfall, through laurel forest on a path with a drop on one side.'],
  'MDR-porto-moniz': ['Porto Moniz','MDR','coast',32.8670,-17.1690,7,['island','water'],['family','couple','friends'],['volcanic','coastal','island','dive','beach'],
    'Natural pools in black lava on the north coast, filled and emptied by the Atlantic, with the surf breaking over the rim of them.'],
  'MDR-cabo-girao': ['Cabo Girão','MDR','cliff',32.6560,-17.0100,7,['island','water'],['family','couple','solo'],['cliff','coastal','island','crowds'],
    'Five hundred and eighty metres straight down to the sea, the highest cliff in Europe, with a glass platform out over the edge of it.'],
  'MDR-santana': ['Santana','MDR','village',32.8000,-16.8800,6,['island','rural'],['family','couple','solo'],['island','historic','rural','hiking','park'],
    'Triangular thatched houses in red, white and blue, built this way so the rain ran off, with a few kept as they were and the rest as shops.'],
  'MDR-ponta-de-sao-lourenco': ['Ponta de São Lourenço','MDR','cliff',32.7430,-16.6900,7,['island','water'],['friends','couple','family'],['hiking','cliff','coastal','island','park','remote'],
    'The dry eastern tip, red and ochre rather than green, with an eight-kilometre out-and-back along a narrowing spine of rock.'],
  'MDR-monte-palace': ['Monte Palace','MDR','palace',32.6700,-16.9000,6,['island','forest'],['couple','family','solo'],['garden','island','historic','art'],
    'A tropical garden on the hill above Funchal with Japanese koi ponds, Portuguese tile panels and a collection of African stone sculpture.'],
  'MDR-porto-santo': ['Porto Santo','MDR','island',33.0700,-16.3400,6,['island','beach','water'],['family','couple','friends'],['island','beach','golf','coastal','remote'],
    'Madeira’s flat sandy neighbour, nine kilometres of beach, reached by a two and a half hour ferry, where Columbus lived for a while.'],

  /* ===================== THE AZORES ===================== */
  'AZO-sete-cidades': ['Sete Cidades','AZO','caldera',37.8610,-25.7900,9,['island','volcanic','water'],['couple','family','friends'],['volcanic','island','hiking','lake','park','cycling'],
    'Twin crater lakes, one green and one blue, in a caldera five kilometres across on São Miguel, with a rim road and a ruined hotel above them.'],
  'AZO-furnas': ['Furnas','AZO','volcano',37.7700,-25.3100,8,['island','volcanic'],['couple','family','solo'],['volcanic','springs','food','island','garden','lake'],
    'A caldera of boiling springs where stew is buried in the ground for six hours to cook, plus thermal pools and a botanical garden from 1780.'],
  'AZO-pico-mountain': ['Montanha do Pico','AZO','volcano',38.4690,-28.3990,8,['island','volcanic','mountain'],['friends','solo'],['volcanic','hiking','climbing','island','remote','darksky','park'],
    'The highest point in Portugal at two thousand three hundred and fifty-one metres, climbed in a long day with a registered guide and a tracker.'],
  'AZO-pico-vineyards': ['Pico vineyards','AZO','vineyard',38.5200,-28.5300,8,['island','volcanic'],['couple','solo','family'],['unesco','wine','island','volcanic','rural','historic'],
    'Vines grown in thousands of small walled lava enclosures called currais, built by hand to shelter them from the salt wind, on the World Heritage list.'],
  'AZO-whale-watching': ['Azores whale watching','AZO','island',38.5300,-28.6300,9,['island','water'],['couple','family','friends'],['whales','dolphins','wildlife','island','birding'],
    'Around twenty-eight cetacean species pass through, a third of all those known, with sperm whales resident and blue whales in spring.'],
  'AZO-angra-do-heroismo': ['Angra do Heroísmo','AZO','city',38.6560,-27.2160,7,['island','water','urban'],['couple','family','solo'],['unesco','historic','island','coastal','fort','museum'],
    'On Terceira, a sixteenth-century port laid out on a grid for the Atlantic treasure fleets, with two fortresses guarding the bay.'],
  'AZO-lagoa-do-fogo': ['Lagoa do Fogo','AZO','lake',37.7700,-25.4700,7,['island','volcanic','water'],['couple','friends','solo'],['volcanic','lake','hiking','island','park','remote'],
    'A crater lake in the middle of São Miguel with no building anywhere near it, reached down a steep path, and in cloud about half the time.'],
  'AZO-flores': ['Flores','AZO','island',39.4500,-31.2000,7,['island','water'],['couple','solo','friends'],['island','remote','falls','hiking','park','darksky'],
    'The westernmost point of Europe, with waterfalls off every cliff, crater lakes on top and a population under four thousand.'],
  'AZO-ponta-delgada': ['Ponta Delgada','AZO','city',37.7400,-25.6700,6,['island','water','urban'],['family','couple','solo'],['island','historic','food','coastal','museum','nightlife'],
    'The main town of São Miguel, with black and white basalt pavements, a pineapple plantation in greenhouses and the airport everything arrives through.'],
  'AZO-ilha-do-corvo': ['Corvo','AZO','island',39.7000,-31.1100,6,['island','volcanic'],['solo','couple','friends'],['island','remote','volcanic','birding','darksky','hiking'],
    'Four hundred people in one village on a single volcano, the smallest island, which American vagrant birds blow onto every autumn.'],
  'AZO-faial-capelinhos': ['Capelinhos','AZO','volcano',38.5970,-28.8360,7,['island','volcanic'],['solo','couple','family'],['volcanic','island','museum','remote','coastal','historic'],
    'A 1957 eruption that buried a lighthouse to its second floor and added two square kilometres to Faial, with a visitor centre dug into the ash.'],
  'AZO-santa-maria': ['Santa Maria','AZO','island',36.9700,-25.1000,5,['island','beach','water'],['family','couple','solo'],['island','beach','remote','dive','hiking','darksky'],
    'The oldest and driest of the islands, and the only one with real sandy beaches, with fossil cliffs that show it was once under the sea.']

};

/* ---------- ids, sorted by prominence then name ---------- */
const PT_PLACE_IDS = Object.keys(PT_PLACES).sort((a, b) => {
  const d = (PT_PLACES[b][5] || 0) - (PT_PLACES[a][5] || 0);
  return d !== 0 ? d : PT_PLACES[a][0].localeCompare(PT_PLACES[b][0]);
});

function ptPlaceGet(id){
  const p = PT_PLACES[id];
  return p ? { id: id, name: p[0], abbr: p[1], kind: p[2], lat: p[3], lon: p[4],
               prom: p[5], land: p[6], who: p[7], flags: p[8], blurb: p[9],
               country: 'PT' } : null;
}

function ptRegionName(code){ return (PT_REGIONS[code] || [])[0] || code; }
function ptKindLabel(k){ return PT_KIND[k] || k; }

function ptRegionPlaces(code){
  return PT_PLACE_IDS.filter(id => PT_PLACES[id][1] === code)
    .sort((a, b) => (PT_PLACES[b][5] || 0) - (PT_PLACES[a][5] || 0));
}

function ptKmApart(a, b){
  if (!a || !b) return Infinity;
  const R = 6371, rad = Math.PI / 180;
  const dLat = (b.lat - a.lat) * rad, dLon = (b.lon - a.lon) * rad;
  const s = Math.sin(dLat / 2) ** 2 +
            Math.cos(a.lat * rad) * Math.cos(b.lat * rad) * Math.sin(dLon / 2) ** 2;
  return 2 * R * Math.asin(Math.sqrt(s));
}

/* ---------- geography helpers ----------

   Portugal is narrow enough that almost everywhere on the
   mainland is within a couple of hours of the Atlantic, and the
   Atlantic is the thing: it is cold, it has real swell, and it
   keeps the coast fifteen degrees cooler than the interior on an
   August afternoon. The two island groups are a different
   country meteorologically and get their own handling. */

/* The islands, where the weather changes by the hour, the sea is
   warmer than the mainland's and nothing is more than a few
   kilometres from salt water. */
function ptIsIsland(p){
  return !!p && (p.abbr === 'MDR' || p.abbr === 'AZO');
}

const PT_INLAND_KIND = {
  palace:1, castle:1, monastery:1, convent:1, church:1, cathedral:1, museum:1,
  prehistory:1, cave:1, mountain:1, valley:1, vineyard:1, forest:1, spa:1,
  market:1, levada:1, caldera:1, volcano:1, lake:1
};

/* Regions with no coast at all. */
const PT_LANDLOCKED = { DOU:1, TMD:1 };

function ptMaybeCoastal(p){
  if (!p) return false;
  const f = p.flags || [];
  if (f.indexOf('coastal') !== -1 || f.indexOf('beach') !== -1
      || f.indexOf('surf') !== -1 || f.indexOf('bigwave') !== -1
      || f.indexOf('dive') !== -1) return true;
  if (PT_LANDLOCKED[p.abbr]) return false;
  if (PT_INLAND_KIND[p.kind]) return false;
  if (['beach','coast','island','cliff','lagoon'].indexOf(p.kind) !== -1) return true;
  /* On the islands, everywhere that is not up a mountain is coastal. */
  if (ptIsIsland(p)) return true;
  return ptKmToCoast(p) < 15;
}

/* A coarse outline of the mainland coast, good to a few tens of
   kilometres, which is all the sea panel needs to decide whether
   to appear. */
const PT_COAST = [
  [41.87,-8.87],[41.69,-8.85],[41.38,-8.78],[41.15,-8.68],[40.64,-8.75],
  [40.15,-8.87],[39.75,-9.05],[39.60,-9.07],[39.36,-9.38],[38.97,-9.42],
  [38.78,-9.50],[38.69,-9.42],[38.70,-9.18],[38.48,-8.98],[38.44,-8.79],
  [38.07,-8.80],[37.85,-8.79],[37.72,-8.78],[37.51,-8.79],[37.19,-8.90],
  [37.02,-9.00],[37.08,-8.67],[37.09,-8.41],[37.12,-8.00],[37.13,-7.65],
  [37.17,-7.40]
];

function ptKmToCoast(p){
  if (!p) return Infinity;
  let best = Infinity;
  for (const c of PT_COAST){
    const d = ptKmApart(p, { lat: c[0], lon: c[1] });
    if (d < best) best = d;
  }
  return best;
}

/* All one ocean, but the Algarve's south-facing stretch sits in
   the Gulf of Cádiz and runs several degrees warmer than the west
   coast, which is the difference between swimming and not. */
function ptSeaOf(p){
  if (!p) return 'the Atlantic';
  if (p.abbr === 'ALG' && p.lon > -8.9 && p.lat < 37.2) return 'the Gulf of Cádiz';
  if (p.abbr === 'MDR') return 'the Atlantic off Madeira';
  if (p.abbr === 'AZO') return 'the mid-Atlantic';
  return 'the Atlantic';
}

/* Nortada: the north wind that gets up most summer afternoons on
   the west coast, turns a hot morning into a cold afternoon and
   blows the surf out. It is the reason the beach umbrellas here
   have windbreaks built around them. */
function ptIsNortadaCoast(p){
  if (!p) return false;
  if (ptIsIsland(p)) return false;
  if (!ptMaybeCoastal(p)) return false;
  /* The west-facing coast, from the Minho down to Cabo de São
     Vicente. The south-facing Algarve is sheltered from it. */
  return !(p.abbr === 'ALG' && p.lon > -8.9);
}

/* Where the Atlantic arrives with enough power to matter: the
   big-wave reefs and the exposed west-coast beaches. */
function ptIsBigSwell(p){
  if (!p) return false;
  const f = p.flags || [];
  return f.indexOf('bigwave') !== -1 || (f.indexOf('surf') !== -1 && ptIsNortadaCoast(p));
}

/* The interior, where there is no sea breeze and an August
   afternoon in the Alentejo runs past forty degrees. */
function ptIsInteriorHeat(p){
  if (!p) return false;
  if (ptIsIsland(p)) return false;
  if ((p.flags || []).indexOf('heat') !== -1) return true;
  if (ptMaybeCoastal(p)) return false;
  return ['ALE','DOU','TMD','BEI'].indexOf(p.abbr) !== -1;
}

/* Height, which on the mainland means the Serra da Estrela and
   little else, and on the islands means the walk starts above the
   cloud and can be ten degrees colder than the hotel. */
function ptIsHighGround(p){
  if (!p) return false;
  const f = p.flags || [];
  if (['mountain','caldera','volcano'].indexOf(p.kind) !== -1) return true;
  return f.indexOf('hiking') !== -1 && (p.abbr === 'BEI' || ptIsIsland(p));
}

/* Levada walks, which are the Madeiran institution: irrigation
   channels from the sixteenth century onward with a maintenance
   path beside them, often with a long drop and no railing, and
   frequently closed after rain. */
function ptIsLevada(p){
  return !!p && (p.kind === 'levada' || (p.flags || []).indexOf('levada') !== -1);
}

/* Wine country, where September and October mean the harvest and
   in the Douro that still involves feet. */
function ptIsWineCountry(p){
  if (!p) return false;
  const f = p.flags || [];
  return f.indexOf('wine') !== -1 || f.indexOf('port') !== -1 || p.kind === 'vineyard';
}

/* Whale and dolphin water, which in the Azores has a hard season
   and is the reason people book April and May. */
function ptIsCetaceanWater(p){
  if (!p) return false;
  const f = p.flags || [];
  return f.indexOf('whales') !== -1 || f.indexOf('dolphins') !== -1;
}
