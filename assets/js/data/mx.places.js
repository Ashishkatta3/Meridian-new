/* ===========================================================
   MEXICO — regions and places

   Same packed-array shape as everything else in the atlas:

     id -> [ name, region, kind, lat, lon, prominence, land[], who[], flags[], blurb ]

   Its own namespace (MX_PLACES / mxPlaceGet), so nothing here
   touches the US map, the US search index or the planner until
   the atlases are deliberately joined.

   Mexico has thirty-two states, which is too many headings for a
   page somebody reads on a phone, and several of them make no
   sense on their own to a visitor. So the states are grouped into
   twenty-one travel regions along the lines people actually move:
   the Bajío as one colonial circuit, the two Bajas separately
   because they are a day apart by road, Quintana Roo split off
   from Yucatán because the Caribbean coast is a different holiday
   from the Maya interior.

   Region codes are three letters and avoid every code already
   taken by the other countries in the atlas.

   The vocabulary is Mexico's own. A cenote is a limestone
   sinkhole filled with groundwater. A pueblo mágico is a federal
   designation for a town kept for its character, and there are a
   hundred and seventy-odd of them, so it is a hint rather than a
   promise. Zona arqueológica is the official term for a
   pre-Hispanic site, which is why this file calls them ruins and
   the pages call them what the signs do.
   =========================================================== */

/* ---------- what a place IS, Mexican edition ---------- */
const MX_KIND = {
  city:      'City',
  town:      'Town',
  village:   'Village',
  district:  'Neighbourhood',
  ruin:      'Archaeological site',
  pyramid:   'Pyramid complex',
  church:    'Church',
  convent:   'Convent',
  museum:    'Museum',
  mural:     'Murals',
  market:    'Market',
  hacienda:  'Hacienda',
  mine:      'Mining town',
  cenote:    'Cenote',
  beach:     'Beach',
  coast:     'Coast',
  island:    'Island',
  lagoon:    'Lagoon',
  reef:      'Reef',
  canyon:    'Canyon',
  volcano:   'Volcano',
  mountain:  'Mountain',
  waterfall: 'Waterfall',
  cave:      'Cave',
  desert:    'Desert',
  forest:    'Forest',
  lake:      'Lake',
  river:     'River',
  spring:    'Hot spring',
  np:        'National park',
  reserve:   'Biosphere reserve',
  distillery:'Distillery',
  region:    'Region'
};

/* ---------- why you would go ---------- */
const MX_FLAG = {
  maya:      ['Maya',            'Built by the Maya, and the signs say so'],
  aztec:     ['Mexica',          'Aztec, in the usual English'],
  zapotec:   ['Zapotec',         'The Oaxaca valley civilisation'],
  mixtec:    ['Mixtec',          'The Oaxaca highland one'],
  olmec:     ['Olmec',           'The oldest of them, on the Gulf'],
  colonial:  ['Colonial',        'Three centuries of New Spain, still standing'],
  magico:    ['Pueblo mágico',   'On the federal list of kept towns'],
  unesco:    ['UNESCO',          'On the World Heritage list'],
  ruins:     ['Ruins',           'A site you walk around'],
  pyramid:   ['Pyramid',         'Something you can climb or stand under'],
  mural:     ['Murals',          'Rivera, Orozco, Siqueiros or their successors'],
  art:       ['Art',             'A collection worth the trip'],
  museum:    ['Museum',          'A collection worth the trip on its own'],
  music:     ['Live music',      'Mariachi, son jarocho, banda or a sound system'],
  food:      ['Food',            'Worth planning meals around'],
  market:    ['Market',          'A real one, where people shop'],
  mezcal:    ['Mezcal',          'Distilled agave, and somewhere to taste it'],
  tequila:   ['Tequila',         'Blue agave, in the region that may use the word'],
  wine:      ['Wine',            'Mexican wine, which surprises people'],
  beach:     ['Beach',           'Sand and swimming'],
  surf:      ['Surf',            'Real swell, and a break with a name'],
  dive:      ['Diving',          'Worth getting in with a tank'],
  snorkel:   ['Snorkelling',     'Mask and fins are enough'],
  cenote:    ['Cenote',          'Fresh water in a limestone sinkhole'],
  reef:      ['Reef',            'Living coral, and rules about touching it'],
  wildlife:  ['Wildlife',        'Animals are the draw'],
  whales:    ['Whales',          'Reliable enough to plan a season around'],
  birding:   ['Birds',           'Flamingos, raptors or a serious colony'],
  turtles:   ['Turtles',         'A nesting or hatching beach'],
  monarch:   ['Monarchs',        'The overwintering butterfly forests'],
  hiking:    ['Hiking',          'Real walking, not a viewpoint car park'],
  climbing:  ['Climbing',        'Rock or a volcano summit'],
  volcanic:  ['Volcanic',        'Lava, craters and ground that still moves'],
  canyon:    ['Canyon',          'Cut rock and a way into it'],
  cave:      ['Caves',           'Open to walk or swim into'],
  falls:     ['Waterfall',       'A named fall, not a trickle'],
  springs:   ['Hot springs',     'Geothermal water you get into'],
  rafting:   ['Rafting',         'Moving water and a guide'],
  train:     ['Train',           'A line worth riding for itself'],
  road:      ['Driving',         'The road is the reason'],
  park:      ['Protected',       'A national park or a biosphere reserve'],
  darksky:   ['Dark skies',      'No light pollution to speak of'],
  silver:    ['Silver',          'A mining town, and the metal is still worked'],
  textiles:  ['Textiles',        'Weaving or embroidery you can watch'],
  crafts:    ['Crafts',          'Potters, carvers and their workshops'],
  muertos:   ['Day of the Dead', 'Somewhere it is observed rather than staged'],
  carnival:  ['Carnival',        'A February that takes over the town'],
  lucha:     ['Lucha libre',     'Masked wrestling, with a crowd'],
  nightlife: ['Nightlife',       'The evening is the reason'],
  modern:    ['Modern',          'Architecture and design from the last century'],
  historic:  ['Historic',        'A centre that has been kept'],
  church:    ['Church',          'The building itself is the reason'],
  distillery:['Distillery',      'Somewhere that makes it, not just sells it'],
  resort:    ['Resort',          'Built for visitors, and does it well'],
  remote:    ['Remote',          'A long way from the next fuel pump'],
  altitude:  ['Altitude',        'High enough that it changes the first day'],
  heat:      ['Heat',            'Plan the day around the middle of it'],
  crowds:    ['Go early',        'Busy enough that the hour matters'],
  rural:     ['Countryside',     'Farms, agave and a long way between them'],
  lake:      ['Lake',            'Water you can get out on'],
  island:    ['Island',          'Reached by boat or a small plane'],
  desert:    ['Desert',          'Cactus, rock and very little shade'],
  forest:    ['Forest',          'Cloud forest, pine or jungle'],
  film:      ['On film',         'You have already seen it on a screen']
};

/* ---------- regions ----------
   [ English name, Spanish name, character, what it is ] */
const MX_REGIONS = {
  CDX: ['Mexico City', 'Ciudad de México', 'urban',
    'Twenty-two million people on a drained lake bed at two thousand two hundred metres, with an Aztec capital underneath it, more museums than anywhere in the Americas and the best eating in the country.'],
  MOR: ['Around the capital', 'Estado de México y Morelos', 'rural',
    'The day trips: Teotihuacán, the silver of Taxco, the volcano monasteries, and the warm valleys at Cuernavaca and Tepoztlán that the capital escapes to at weekends.'],
  PUE: ['Puebla & Tlaxcala', 'Puebla y Tlaxcala', 'colonial',
    'Talavera tile, five hundred churches, the largest pyramid on earth by volume at Cholula, and mole poblano, which is the dish the rest of the country measures itself against.'],
  GTO: ['The Bajío', 'El Bajío', 'colonial',
    'The silver-rich colonial heartland: Guanajuato in its ravine, San Miguel de Allende, Querétaro and the missions, all within two hours of each other.'],
  SLP: ['Huasteca & the centre', 'San Luis Potosí e Hidalgo', 'rural',
    'A ghost town in the desert, a surrealist garden in the jungle, turquoise rivers in the Huasteca and the basalt prisms at Huasca.'],
  MIC: ['Michoacán', 'Michoacán', 'rural',
    'Pátzcuaro and its lake, the Purépecha towns, the monarch butterfly forests, and the Day of the Dead as it is actually kept rather than performed.'],
  JAL: ['Jalisco & Colima', 'Jalisco y Colima', 'rural',
    'Guadalajara, mariachi, the agave fields around Tequila, Lake Chapala, and the long drop of the Sierra Madre to Puerto Vallarta.'],
  NAY: ['Nayarit & Sinaloa', 'Nayarit y Sinaloa', 'coastal',
    'The Pacific coast north of Vallarta: Sayulita and San Pancho, the Marietas islands, Mexcaltitán on its lagoon, and Mazatlán with the longest seafront in the country.'],
  ZAC: ['Zacatecas & the north centre', 'Zacatecas, Aguascalientes y Durango', 'colonial',
    'Pink stone at altitude, silver mines you go down into, a cable car over a colonial city, and the desert film country around Durango.'],
  NVL: ['The northeast', 'Nuevo León, Coahuila y Tamaulipas', 'urban',
    'Monterrey under the Cerro de la Silla, with limestone canyons and the best climbing in Mexico an hour away, plus the wine and the desert at Parras and Cuatro Ciénegas.'],
  CHI: ['Chihuahua', 'Chihuahua', 'mountain',
    'The Copper Canyon, four times the size of the Grand Canyon, the train that crosses it, the Rarámuri communities in it, and Paquimé out in the desert.'],
  SON: ['Sonora', 'Sonora', 'desert',
    'Saguaro desert meeting the Sea of Cortez, the Pinacate volcanic field, and the Seri coast at Bahía de Kino.'],
  BCN: ['Baja California', 'Baja California', 'coastal',
    'The wine valley at Guadalupe, Ensenada, the Pacific surf at Todos Santos island and the cave paintings in the sierra.'],
  BCS: ['Baja California Sur', 'Baja California Sur', 'coastal',
    'Grey whales in the lagoons, the Sea of Cortez at Espíritu Santo, the oasis at Mulegé, Todos Santos, and the cape at Los Cabos.'],
  GRO: ['Guerrero', 'Guerrero', 'coastal',
    'Acapulco and its divers, Taxco up in the silver hills, and the quieter Costa Grande at Zihuatanejo and Troncones.'],
  OAX: ['Oaxaca', 'Oaxaca', 'rural',
    'The best food and the best crafts in Mexico, Zapotec cities on the hills above the valley, mezcal in the villages, and a coast at Huatulco and Mazunte that is still mostly low-rise.'],
  CHP: ['Chiapas', 'Chiapas', 'forest',
    'Highland Maya towns around San Cristóbal, Palenque in the jungle, the Sumidero canyon, and the waterfalls and lakes along the Guatemalan border.'],
  VER: ['Veracruz & Tabasco', 'Veracruz y Tabasco', 'coastal',
    'The Gulf: the Olmec heads, El Tajín, coffee country at Coatepec, Pico de Orizaba, and a port city that plays son jarocho until four in the morning.'],
  CMP: ['Campeche', 'Campeche', 'coastal',
    'A walled city painted in sherbet colours, Calakmul deep in the biosphere reserve, and the Río Bec sites almost nobody visits.'],
  YUC: ['Yucatán', 'Yucatán', 'rural',
    'Mérida, Chichén Itzá and Uxmal, hundreds of cenotes, flamingos at Celestún and Río Lagartos, and the henequen haciendas in between.'],
  RIV: ['The Caribbean coast', 'Quintana Roo', 'coastal',
    'Cancún, Tulum, Playa del Carmen, Cozumel and Holbox, the second longest barrier reef in the world, and Sian Ka’an behind it.']
};

/* ---------- places ---------- */
const MX_PLACES = {

  /* ===================== MEXICO CITY ===================== */
  'CDX-centro-historico': ['Centro Histórico','CDX','district',19.4340,-99.1360,10,['urban'],['solo','couple','friends'],['colonial','unesco','aztec','historic','museum','food','market','crowds','altitude'],
    'The largest colonial centre in the Americas, built on the Aztec capital with its stones, sinking unevenly into the lake bed underneath.'],
  'CDX-templo-mayor': ['Templo Mayor','CDX','ruin',19.4350,-99.1316,9,['urban'],['solo','couple','family'],['aztec','ruins','unesco','museum','historic'],
    'The main Mexica temple, found in 1978 by electricity workers laying cable beside the cathedral, with a museum of what came out of it.'],
  'CDX-zocalo': ['Zócalo','CDX','district',19.4326,-99.1332,9,['urban'],['solo','couple','family'],['colonial','historic','aztec','crowds'],
    'One of the largest squares in the world, with the cathedral on one side, the national palace on another, and something going on in it most days.'],
  'CDX-anthropology': ['Museo Nacional de Antropología','CDX','museum',19.4260,-99.1863,10,['urban'],['solo','couple','family'],['museum','aztec','maya','art','crowds'],
    'The best archaeological museum in the Americas and arguably anywhere, with the Aztec sun stone, the Maya rooms and a building that is itself a masterpiece.'],
  'CDX-chapultepec': ['Bosque de Chapultepec','CDX','district',19.4204,-99.1817,8,['urban','forest'],['family','couple','solo'],['historic','museum','art','park'],
    'Twice the size of Central Park, with a castle on the hill the Aztecs also used, three major museums and a lake, all inside the city.'],
  'CDX-coyoacan': ['Coyoacán','CDX','district',19.3500,-99.1620,9,['urban'],['couple','solo','family'],['colonial','art','food','market','music','historic'],
    'A village the city grew around, with cobbles, a market famous for tostadas, and the blue house where Frida Kahlo was born and died.'],
  'CDX-frida-kahlo': ['Museo Frida Kahlo','CDX','museum',19.3553,-99.1625,9,['urban'],['couple','solo','friends'],['art','museum','crowds','historic'],
    'The Casa Azul in Coyoacán, left much as it was, with her studio, her corsets and her wardrobe. Tickets go weeks in advance and there is no walking in.'],
  'CDX-roma-condesa': ['Roma & Condesa','CDX','district',19.4120,-99.1700,8,['urban'],['couple','friends','solo'],['food','nightlife','modern','art','historic'],
    'Art nouveau and art deco streets built for the Porfirian middle class, badly hit in 1985 and again in 2017, and now where the city eats and drinks.'],
  'CDX-xochimilco': ['Xochimilco','CDX','lagoon',19.2600,-99.1030,8,['water','urban'],['friends','family','group'],['unesco','music','food','historic','birding'],
    'What is left of the lake, worked in floating gardens since before the Spanish, with painted boats, mariachi for hire and a great deal of beer.'],
  'CDX-palacio-bellas-artes': ['Palacio de Bellas Artes','CDX','museum',19.4352,-99.1413,8,['urban'],['couple','solo','family'],['art','mural','museum','historic','modern'],
    'Marble outside, art deco inside, murals by Rivera, Orozco and Siqueiros upstairs, and a Tiffany glass curtain of the volcanoes on the stage.'],
  'CDX-national-palace': ['Palacio Nacional','CDX','museum',19.4326,-99.1313,7,['urban'],['solo','couple','family'],['mural','historic','colonial','museum'],
    'Rivera’s stairway murals, painted over sixteen years, telling the whole history of Mexico from Tenochtitlán to the revolution on three walls.'],
  'CDX-soumaya-jumex': ['Soumaya & Jumex','CDX','museum',19.4406,-99.2047,7,['urban'],['couple','solo','friends'],['art','museum','modern'],
    'Two private collections facing each other in Polanco: a shimmering hourglass of hexagonal tiles, and a sawtooth concrete gallery of contemporary work.'],
  'CDX-mercado-merced': ['Mercado de La Merced','CDX','market',19.4253,-99.1246,6,['urban'],['solo','friends'],['market','food','crowds','historic'],
    'The biggest food market in the city and the one the restaurants buy from, with a chilli hall that will make your eyes water from the aisle.'],
  'CDX-arena-mexico': ['Arena México','CDX','district',19.4234,-99.1540,6,['urban'],['friends','group','family'],['lucha','nightlife','music'],
    'The cathedral of lucha libre, Friday nights, sixteen thousand seats, masks, folding chairs and a crowd that has strong opinions about who is cheating.'],
  'CDX-ciudad-universitaria': ['Ciudad Universitaria','CDX','district',19.3200,-99.1860,7,['urban'],['solo','couple','family'],['unesco','mural','modern','art','historic'],
    'The 1950s campus of the national university, a World Heritage site, with O’Gorman’s mosaic library and lava fields left deliberately unbuilt.'],
  'CDX-basilica-guadalupe': ['Basílica de Guadalupe','CDX','church',19.4847,-99.1177,7,['urban'],['family','solo','group'],['historic','colonial','crowds'],
    'The most visited Catholic shrine in the world after the Vatican, with the original image on a moving walkway and the old basilica sinking beside it.'],
  'CDX-polanco': ['Polanco','CDX','district',19.4330,-99.1950,6,['urban'],['couple','friends'],['food','nightlife','modern','art'],
    'Where the expensive restaurants are, including two that appear on world lists, plus the museums and the anthropology collection a short walk away.'],
  'CDX-torre-latino': ['Torre Latinoamericana','CDX','district',19.4339,-99.1405,6,['urban'],['couple','family','solo'],['historic','modern','crowds'],
    'The 1956 tower that survived the earthquakes that flattened newer buildings, with an observation deck that puts the whole valley and both volcanoes in view.'],
  'CDX-san-angel': ['San Ángel','CDX','district',19.3460,-99.1900,6,['urban'],['couple','solo','family'],['colonial','art','market','food','historic'],
    'Cobbled, walled and quiet, with a Saturday art market in the Plaza San Jacinto and the Rivera and Kahlo studio houses by Juan O’Gorman.'],
  'CDX-tlatelolco': ['Tlatelolco','CDX','ruin',19.4510,-99.1370,5,['urban'],['solo','couple'],['aztec','ruins','historic','colonial'],
    'The Plaza of the Three Cultures: a Mexica market site, a Spanish church built from its stones, and 1960s housing, with the 1968 massacre remembered on the wall.'],

  /* ===================== AROUND THE CAPITAL ===================== */
  'MOR-teotihuacan': ['Teotihuacán','MOR','pyramid',19.6925,-98.8438,10,['rural'],['family','couple','friends'],['pyramid','ruins','unesco','crowds','historic','heat'],
    'A city of a hundred thousand people that was already ruins when the Aztecs found it and named it, with two enormous pyramids on a four-kilometre avenue.'],
  'MOR-taxco': ['Taxco','MOR','town',18.5566,-99.6050,8,['mountain'],['couple','solo','family'],['silver','colonial','magico','historic','crafts'],
    'White houses stacked on a hillside so steep the streets are stairs, with a baroque church paid for by one silver strike and silver shops on every corner.'],
  'MOR-tepoztlan': ['Tepoztlán','MOR','town',18.9850,-99.0990,7,['mountain'],['couple','friends','solo'],['magico','hiking','market','food','historic','crafts'],
    'A valley town under a wall of cliffs, with a pyramid on top of one of them, a weekend market and a long-standing reputation among people who believe in energy.'],
  'MOR-cuernavaca': ['Cuernavaca','MOR','city',18.9186,-99.2342,6,['rural'],['family','couple'],['colonial','historic','mural','food'],
    'The city of eternal spring, where the capital has kept weekend houses since Cortés built his palace here, with a Rivera mural in it.'],
  'MOR-xochicalco': ['Xochicalco','MOR','ruin',18.8040,-99.2960,7,['rural'],['solo','couple','family'],['ruins','unesco','pyramid','historic'],
    'A fortified hilltop city of around 700 AD with a feathered serpent pyramid, a ball court and an observatory cave with a shaft cut for the sun.'],
  'MOR-popocatepetl': ['Popocatépetl & Iztaccíhuatl','MOR','volcano',19.0224,-98.6278,8,['mountain','volcanic'],['friends','solo'],['volcanic','hiking','climbing','altitude','park'],
    'Two volcanoes over five thousand metres on the valley rim. Popocatépetl is active and closed; Iztaccíhuatl is climbable and takes two days.'],
  'MOR-valle-de-bravo': ['Valle de Bravo','MOR','town',19.1950,-100.1310,6,['water','mountain'],['couple','family','friends'],['magico','lake','monarch','food'],
    'A lake town in the pine hills two hours west, with sailing, paragliding off the ridge and the monarch sanctuaries within reach.'],
  'MOR-tepotzotlan': ['Tepotzotlán','MOR','convent',19.7190,-99.2240,6,['rural'],['couple','solo','family'],['colonial','magico','church','museum','art'],
    'A Jesuit college whose church front is the most extravagant Churrigueresque facade in Mexico, with the viceregal art museum behind it.'],
  'MOR-malinalco': ['Malinalco','MOR','ruin',18.9470,-99.4950,6,['mountain'],['couple','solo'],['aztec','ruins','magico','hiking','historic'],
    'An Aztec temple cut directly into the rock of the hillside, one of very few monolithic buildings in the Americas, up four hundred steps.'],
  'MOR-las-estacas': ['Las Estacas','MOR','spring',18.7310,-99.2000,5,['water'],['family','friends','group'],['springs','snorkel','park'],
    'A spring-fed river so clear you can read the bottom at four metres, running through a park where people float down it all day.'],
  'MOR-grutas-cacahuamilpa': ['Grutas de Cacahuamilpa','MOR','cave',18.6680,-99.5080,6,['mountain'],['family','friends','couple'],['cave','park','hiking'],
    'One of the largest cave systems open in the world, with chambers up to eighty metres high and a lit walk of about two kilometres through them.'],
  'MOR-nevado-de-toluca': ['Nevado de Toluca','MOR','volcano',19.1086,-99.7578,6,['mountain','volcanic'],['friends','solo'],['volcanic','hiking','altitude','darksky','park'],
    'A dormant volcano with two crater lakes at four thousand two hundred metres, reachable by road to within an hour’s walk of the rim.'],

  /* ===================== PUEBLA & TLAXCALA ===================== */
  'PUE-puebla': ['Puebla','PUE','city',19.0414,-98.2063,9,['urban'],['couple','family','solo'],['colonial','unesco','food','church','market','historic','crafts'],
    'Founded on empty ground in 1531 so it would owe nothing to an indigenous city, with tiled facades, seventy churches and the best food in central Mexico.'],
  'PUE-cholula': ['Cholula','PUE','pyramid',19.0579,-98.3062,8,['rural'],['couple','friends','family'],['pyramid','ruins','magico','church','nightlife','historic'],
    'The largest pyramid on earth by volume, now a grassy hill with a church on top, and a town below with a startling number of bars.'],
  'PUE-cuetzalan': ['Cuetzalan','PUE','town',20.0190,-97.5200,7,['mountain','forest'],['couple','solo','friends'],['magico','market','crafts','falls','cave','textiles'],
    'A stone town in the cloud forest of the northern sierra, often in mist, with a Sunday market where Nahua women come in to trade.'],
  'PUE-atlixco': ['Atlixco','PUE','town',18.9070,-98.4340,5,['rural'],['family','couple'],['magico','colonial','food','rural'],
    'A flower-growing town under Popocatépetl, with a hill of chapels above it and a September festival of regional dance.'],
  'PUE-cantona': ['Cantona','PUE','ruin',19.5990,-97.4950,6,['desert','rural'],['solo','couple'],['ruins','remote','historic','heat'],
    'A city of paved streets and twenty-four ball courts on a lava flow, abandoned around 1000 AD, with almost nobody there on any given day.'],
  'PUE-africam': ['Africam Safari','PUE','reserve',18.9330,-98.1330,5,['rural'],['family','group'],['wildlife','park'],
    'A drive-through conservation park outside Puebla, open since 1972, with breeding programmes for several species that are gone in the wild.'],
  'PUE-tlaxcala': ['Tlaxcala','PUE','city',19.3180,-98.2370,5,['urban'],['solo','couple','family'],['colonial','historic','church','mural','museum'],
    'The capital of the state that allied with Cortés, with an ochre main square, a sixteenth-century church with a Mudéjar ceiling and murals of the whole story.'],
  'PUE-cacaxtla': ['Cacaxtla','PUE','ruin',19.2440,-98.3450,6,['rural'],['solo','couple'],['ruins','historic','art'],
    'The best-preserved pre-Hispanic murals in Mexico, battle scenes in blue and red under a vast roof, painted around 650 AD and only found in 1975.'],
  'PUE-val-quirico': ['Val’Quirico','PUE','village',19.3800,-98.3100,4,['rural'],['couple','family','group'],['food','modern','resort'],
    'A purpose-built Tuscan village in Tlaxcala, completely artificial and entirely popular, with restaurants, hotels and no pretence otherwise.'],
  'PUE-zacatlan': ['Zacatlán','PUE','town',19.9300,-97.9600,5,['mountain','forest'],['family','couple'],['magico','falls','food','rural'],
    'Apple country in the northern sierra, with a clock factory, a glass-floored walkway over a gorge and cider in every shop.'],
  'PUE-la-malinche': ['La Malinche','PUE','volcano',19.2311,-98.0319,5,['mountain','forest'],['friends','solo','family'],['volcanic','hiking','altitude','park','forest'],
    'A dormant volcano of four thousand four hundred metres between Puebla and Tlaxcala, with pine forest to three thousand five hundred and a long scree finish.'],

  /* ===================== THE BAJÍO ===================== */
  'GTO-guanajuato': ['Guanajuato','GTO','city',21.0190,-101.2574,9,['mountain'],['couple','friends','solo'],['colonial','unesco','silver','music','historic','nightlife','museum'],
    'A silver city crammed into a ravine, with its traffic in tunnels under the streets, a university on a flight of steps and student singers working the alleys at night.'],
  'GTO-san-miguel-allende': ['San Miguel de Allende','GTO','town',20.9140,-100.7440,9,['rural'],['couple','solo','friends'],['colonial','unesco','art','food','crafts','historic','magico'],
    'A pink neo-Gothic parish church on a square of ochre houses, a long-established foreign art colony, and rooftop bars at every level of the hill.'],
  'GTO-queretaro': ['Querétaro','GTO','city',20.5888,-100.3899,7,['urban'],['couple','family','solo'],['colonial','unesco','historic','food','wine','museum'],
    'A World Heritage centre with a seventy-four-arch aqueduct, a grid of pedestrian streets and wine country starting half an hour out of town.'],
  'GTO-sierra-gorda': ['Sierra Gorda missions','GTO','church',21.1600,-99.4800,7,['mountain','forest'],['couple','solo','friends'],['unesco','colonial','church','hiking','rural','road'],
    'Five Franciscan mission churches of the 1750s in the Querétaro mountains, with facades where indigenous and Christian imagery were carved together.'],
  'GTO-bernal': ['Peña de Bernal','GTO','mountain',20.7450,-99.9480,6,['mountain','rural'],['couple','family','friends'],['magico','hiking','climbing','wine','food'],
    'One of the largest monoliths in the world at three hundred and fifty metres, with a path most of the way up and a wine and cheese route around the base.'],
  'GTO-dolores-hidalgo': ['Dolores Hidalgo','GTO','town',21.1560,-100.9330,5,['rural'],['family','solo','couple'],['historic','colonial','crafts','magico','food'],
    'Where the priest Hidalgo rang the bell in 1810 and started the war of independence, now a ceramics town with ice cream in alarming flavours.'],
  'GTO-mineral-de-pozos': ['Mineral de Pozos','GTO','mine',21.2200,-100.5000,6,['desert','rural'],['couple','solo'],['magico','silver','historic','crafts','darksky'],
    'A mining town that emptied out after the revolution, with roofless smelters and furnaces in the scrub and a few hundred people living among them.'],
  'GTO-san-luis-potosi': ['San Luis Potosí','GTO','city',22.1565,-100.9855,5,['urban'],['solo','couple','family'],['colonial','unesco','historic','museum','church'],
    'A silver capital with a World Heritage centre, a mask museum, and a baroque chapel at Aranzazú that almost nobody who passes through looks for.'],
  'GTO-atotonilco': ['Santuario de Atotonilco','GTO','church',20.9900,-100.8050,6,['rural'],['solo','couple','family'],['unesco','colonial','church','art','historic'],
    'The Sistine Chapel of Mexico: a plain shell near San Miguel whose interior is covered floor to vault in eighteenth-century painting.'],
  'GTO-celaya': ['Celaya','GTO','town',20.5230,-100.8150,4,['rural'],['solo','family'],['colonial','food','historic'],
    'A Bajío market town known for cajeta, the goat-milk caramel, and for Tresguerras, the neoclassical architect who rebuilt much of this region.'],
  'GTO-guanajuato-momias': ['Museo de las Momias','GTO','museum',21.0150,-101.2700,5,['urban'],['friends','group'],['museum','historic','crowds'],
    'Bodies disinterred between 1865 and 1958 when families stopped paying the burial tax, naturally mummified by the soil, now behind glass.'],
  'GTO-cristo-rey': ['Cristo Rey del Cubilete','GTO','mountain',21.0430,-101.4500,5,['mountain'],['family','solo'],['hiking','historic','road'],
    'A twenty-metre bronze Christ on a hill at two thousand seven hundred metres, claimed as the geographic centre of the country, with the whole Bajío below.'],
  'GTO-tequisquiapan': ['Tequisquiapan','GTO','town',20.5200,-99.8900,4,['rural'],['couple','family'],['magico','wine','crafts','springs','food'],
    'A spa and wicker town on the Querétaro wine and cheese route, with thermal water, a white arcaded square and a June wine festival.'],

  /* ===================== HUASTECA & THE CENTRE ===================== */
  'SLP-huasteca-potosina': ['Huasteca Potosina','SLP','waterfall',21.5940,-99.0050,8,['forest','water'],['friends','family','couple'],['falls','rafting','hiking','park','forest','cave'],
    'Turquoise rivers dropping through jungle in a series of waterfalls and travertine pools, with rafting, jumping and a lot of driving between them.'],
  'SLP-tamul': ['Cascada de Tamul','SLP','waterfall',21.7500,-99.1800,7,['forest','water'],['friends','couple','group'],['falls','rafting','hiking','forest'],
    'A hundred and five metres into the Santa María gorge, reached by paddling a wooden boat upstream for two hours, which is half the point.'],
  'SLP-xilitla': ['Xilitla & Las Pozas','SLP','forest',21.3900,-98.9900,8,['forest','water'],['couple','solo','friends'],['art','forest','falls','hiking','magico'],
    'Edward James spent decades building concrete surrealist structures in the jungle here: staircases to nowhere, doorways in mid-air, and orchids.'],
  'SLP-real-de-catorce': ['Real de Catorce','SLP','mine',23.6880,-100.8900,7,['desert','mountain'],['couple','solo','friends'],['magico','silver','historic','desert','darksky','remote'],
    'A silver town at two thousand seven hundred metres reached through a two-and-a-half kilometre tunnel, half ruined, with cobbles and a lot of sky.'],
  'SLP-media-luna': ['Laguna de la Media Luna','SLP','spring',21.8650,-100.0300,6,['water','desert'],['friends','family','couple'],['springs','dive','snorkel','park'],
    'A crescent spring of thirty-degree water in the semi-desert, clear to the bottom, with mammoth bones found in it and divers down most weekends.'],
  'SLP-huasca': ['Huasca de Ocampo','SLP','village',20.2030,-98.5750,6,['mountain','forest'],['couple','family'],['magico','falls','rural','forest','hiking'],
    'The first town given the pueblo mágico label, in Hidalgo, with basalt prisms in a ravine below a waterfall and old haciendas around it.'],
  'SLP-tolantongo': ['Grutas de Tolantongo','SLP','spring',20.6460,-98.9800,7,['mountain','water'],['friends','couple','family'],['springs','canyon','hiking','crowds'],
    'Turquoise thermal water running out of a canyon wall into pools cut into the cliff face, with a cave you can wade into behind the falls.'],
  'SLP-prismas-basalticos': ['Prismas Basálticos','SLP','canyon',20.2200,-98.5600,5,['mountain'],['family','couple','solo'],['canyon','falls','hiking','park'],
    'Forty-metre columns of basalt in a gorge at Santa María Regla, with water falling over the top of them and a swing bridge across.'],

  /* ===================== MICHOACÁN ===================== */
  'MIC-patzcuaro': ['Pátzcuaro','MIC','town',19.5130,-101.6100,8,['water','mountain'],['couple','family','solo'],['magico','colonial','muertos','crafts','market','lake','historic'],
    'A Purépecha lake town of white walls and red tiles, with the most serious Day of the Dead observance in the country on the islands offshore.'],
  'MIC-monarch-sanctuaries': ['Monarch butterfly sanctuaries','MIC','reserve',19.5940,-100.2800,9,['mountain','forest'],['family','couple','friends'],['monarch','unesco','wildlife','hiking','forest','altitude','park'],
    'Hundreds of millions of monarchs cover the fir trees at three thousand metres from November to March, having flown here from Canada.'],
  'MIC-morelia': ['Morelia','MIC','city',19.7008,-101.1844,7,['urban'],['couple','family','solo'],['colonial','unesco','food','historic','music','church'],
    'Pink stone throughout, an aqueduct of two hundred and fifty arches, a cathedral that takes up a whole block and a well-regarded film festival.'],
  'MIC-janitzio': ['Janitzio','MIC','island',19.5850,-101.6450,7,['water'],['couple','family','friends'],['island','muertos','lake','crafts','historic'],
    'An island of fishermen in Lake Pátzcuaro with a statue of Morelos on top, and candlelit graves all night on the first of November.'],
  'MIC-paricutin': ['Paricutín','MIC','volcano',19.4930,-102.2510,7,['volcanic','rural'],['friends','couple','solo'],['volcanic','hiking','historic','rural'],
    'A volcano that came up in a cornfield in 1943 and buried two villages, with one church tower still standing out of the lava.'],
  'MIC-tzintzuntzan': ['Tzintzuntzan','MIC','ruin',19.6280,-101.5770,6,['water'],['solo','couple','family'],['ruins','magico','crafts','historic','colonial'],
    'The Purépecha capital, with five round pyramids called yácatas on a terrace above the lake, and a sixteenth-century convent with ancient olive trees.'],
  'MIC-santa-clara-cobre': ['Santa Clara del Cobre','MIC','village',19.4060,-101.6400,5,['mountain'],['couple','solo','family'],['magico','crafts','historic'],
    'Copper has been beaten by hand here since before the Spanish arrived, and still is, in workshops you can walk into off the street.'],
  'MIC-uruapan': ['Uruapan','MIC','town',19.4110,-102.0560,5,['forest'],['family','couple'],['falls','park','crafts','food','forest'],
    'The avocado capital, with a national park of springs and waterfalls inside the town and lacquerware workshops that have been here four centuries.'],
  'MIC-cuitzeo': ['Cuitzeo','MIC','village',19.9700,-101.1400,4,['water'],['solo','couple'],['magico','colonial','lake','birding','church'],
    'An Augustinian monastery of 1550 on a causeway across a shallow lake, with pelicans on it in winter and very little else going on.'],
  'MIC-angangueo': ['Angangueo','MIC','mine',19.6200,-100.3100,5,['mountain','forest'],['couple','family','friends'],['magico','monarch','silver','forest','altitude'],
    'A former mining town at two thousand six hundred metres, the usual base for the monarch sanctuaries, with steep streets and cold mornings.'],

  /* ===================== JALISCO & COLIMA ===================== */
  'JAL-guadalajara': ['Guadalajara','JAL','city',20.6597,-103.3496,8,['urban'],['couple','friends','family'],['colonial','music','food','mural','historic','nightlife','market'],
    'The second city, where mariachi, tequila and charrería all come from, with Orozco’s furious murals in the Hospicio Cabañas and a very good food scene.'],
  'JAL-tequila': ['Tequila','JAL','town',20.8800,-103.8360,8,['rural'],['friends','couple','group'],['tequila','unesco','magico','distillery','rural','train'],
    'Blue agave fields to the horizon, a World Heritage landscape, distilleries you can tour and a train from Guadalajara that serves drinks the whole way.'],
  'JAL-puerto-vallarta': ['Puerto Vallarta','JAL','city',20.6534,-105.2253,8,['beach','mountain'],['couple','family','friends'],['beach','resort','nightlife','food','surf','whales'],
    'A fishing town that Hollywood found in 1963 and never left, with a cobbled old centre, a long malecón of sculptures and jungle right behind the hotels.'],
  'JAL-chapala-ajijic': ['Lake Chapala & Ajijic','JAL','lake',20.2950,-103.2600,6,['water','rural'],['couple','family','solo'],['lake','magico','art','food','birding'],
    'The largest lake in Mexico, with a long-standing North American retirement community on the north shore and white pelicans in winter.'],
  'JAL-tlaquepaque': ['Tlaquepaque','JAL','district',20.6400,-103.2930,6,['urban'],['couple','family','friends'],['crafts','market','food','music','historic'],
    'A ceramics and glass town absorbed by Guadalajara, with pedestrian streets of workshops and a pavilion where mariachi plays over lunch.'],
  'JAL-mazamitla': ['Mazamitla','JAL','town',19.9150,-103.0200,5,['mountain','forest'],['family','couple'],['magico','forest','hiking','falls','rural'],
    'An alpine-looking town in the pine sierra south of the lake, with cabins, horses and cold nights, which is where Guadalajara goes for a weekend.'],
  'JAL-costalegre': ['Costalegre','JAL','coast',19.5500,-105.0500,6,['beach'],['couple','family','friends'],['beach','resort','surf','turtles','remote'],
    'Two hundred kilometres of coast south of Vallarta with a handful of bays, a few serious hotels and long stretches of nothing between them.'],
  'JAL-san-sebastian': ['San Sebastián del Oeste','JAL','mine',20.7600,-104.8500,5,['mountain','forest'],['couple','solo'],['magico','silver','historic','rural','forest'],
    'A silver town in the mountains above Vallarta, a cold hour and a half up a good road, with coffee grown around it and almost no traffic.'],
  'JAL-colima-volcan': ['Volcán de Colima','JAL','volcano',19.5140,-103.6170,6,['volcanic','mountain'],['friends','solo'],['volcanic','hiking','park','altitude'],
    'The most active volcano in Mexico, with a dead twin beside it, best seen from the Nevado de Colima opposite since the active cone is closed.'],
  'JAL-comala': ['Comala','JAL','village',19.3250,-103.7580,5,['rural','volcanic'],['couple','solo','family'],['magico','colonial','food','historic','rural'],
    'All-white arcaded houses under the volcano, the setting Rulfo used for Pedro Páramo, with ponche drunk in the square from mid-afternoon.'],
  'JAL-manzanillo': ['Manzanillo','JAL','city',19.1130,-104.3380,5,['beach'],['family','couple','friends'],['beach','dive','resort','surf'],
    'A working port in Colima with two big bays beside it, sailfish offshore and the black sand at Playa La Audiencia for snorkelling.'],
  'JAL-guachimontones': ['Guachimontones','JAL','ruin',20.6950,-103.8350,6,['rural'],['solo','couple','family'],['ruins','unesco','historic','pyramid'],
    'Circular stepped pyramids of the Teuchitlán tradition, a form found nowhere else in Mesoamerica, excavated only from the 1990s.'],
  'JAL-tapalpa': ['Tapalpa','JAL','town',19.9450,-103.7600,5,['mountain','forest'],['couple','family','friends'],['magico','forest','hiking','rural','food'],
    'A highland town of wooden balconies and white adobe, with a valley of enormous free-standing boulders half an hour away.'],

  /* ===================== NAYARIT & SINALOA ===================== */
  'NAY-sayulita': ['Sayulita','NAY','town',20.8690,-105.4420,7,['beach'],['friends','couple','solo'],['surf','beach','magico','food','nightlife','crafts'],
    'A surf town of bunting and taco stands forty minutes north of Vallarta, long since discovered, and still a good beginner wave.'],
  'NAY-san-pancho': ['San Pancho','NAY','village',20.9000,-105.4600,6,['beach'],['couple','family','solo'],['beach','turtles','food','surf','rural'],
    'Sayulita’s quieter neighbour, with one main street to the sand, a turtle release programme and a polo field nobody expects.'],
  'NAY-islas-marietas': ['Islas Marietas','NAY','island',20.7000,-105.5667,7,['island','beach'],['couple','friends','family'],['island','snorkel','birding','park','whales'],
    'A protected archipelago with a hidden beach inside a collapsed crater, reached by swimming through a tunnel, with a strict daily limit on visitors.'],
  'NAY-punta-mita': ['Punta Mita','NAY','coast',20.7700,-105.5100,6,['beach'],['couple','family','group'],['beach','resort','surf','whales','dive'],
    'The headland at the top of Banderas Bay, mostly private resorts and golf, with a left-hand point break and whales passing in winter.'],
  'NAY-mexcaltitan': ['Mexcaltitán','NAY','island',21.9080,-105.4750,6,['island','water'],['solo','couple'],['island','magico','historic','birding','food'],
    'A circular island village in a lagoon, laid out in four quarters, claimed by some as the Aztlán the Mexica left, and flooded by boat streets in summer.'],
  'NAY-san-blas': ['San Blas','NAY','town',21.5400,-105.2850,5,['beach','forest'],['solo','couple','family'],['birding','surf','historic','wildlife','beach'],
    'An old Spanish naval port with mangrove boat trips, one of the longest waves in the world on a good swell, and famously determined sandflies.'],
  'NAY-mazatlan': ['Mazatlán','NAY','city',23.2494,-106.4111,7,['beach'],['family','couple','friends'],['beach','carnival','food','music','historic','nightlife'],
    'In Sinaloa, with a restored nineteenth-century centre, a twenty-one kilometre seafront, cliff divers, and the third largest carnival in the world.'],
  'NAY-copala': ['Copala','NAY','village',23.4000,-105.9000,4,['mountain'],['couple','solo'],['magico','silver','historic','rural'],
    'A small mining village in the Sinaloa sierra on the road to Durango, with a 1748 church and a famous banana cream pie.'],
  'NAY-isla-de-la-piedra': ['Isla de la Piedra','NAY','island',23.1800,-106.3900,4,['beach','island'],['family','couple','friends'],['beach','island','food','rural'],
    'A peninsula reached by a five-minute boat from Mazatlán, with coconut groves, horses on the sand and seafood under palapas.'],
  'NAY-marismas-nacionales': ['Marismas Nacionales','NAY','reserve',22.1000,-105.6000,5,['water','forest'],['solo','couple','family'],['birding','wildlife','park','remote'],
    'The largest mangrove system on the Mexican Pacific, a biosphere reserve and Ramsar site, with crocodiles, jaguars in the back of it and a great many birds.'],

  /* ===================== ZACATECAS & THE NORTH CENTRE ===================== */
  'ZAC-zacatecas': ['Zacatecas','ZAC','city',22.7709,-102.5832,8,['mountain','desert'],['couple','solo','family'],['colonial','unesco','silver','museum','altitude','historic','art'],
    'Pink cantera stone at two thousand four hundred metres, a cathedral front of extraordinary density, a cable car over the roofs and a mine you walk into.'],
  'ZAC-jerez': ['Jerez de García Salinas','ZAC','town',22.6500,-102.9900,5,['rural'],['solo','couple','family'],['magico','colonial','music','historic'],
    'A charro town with a French-influenced theatre and garden, the birthplace of the poet Ramón López Velarde, and a spring fair of some size.'],
  'ZAC-la-quemada': ['La Quemada','ZAC','ruin',22.4000,-102.8200,5,['desert','mountain'],['solo','couple'],['ruins','historic','desert','remote'],
    'A fortified hilltop city on the Chichimec frontier, with a hall of columns and a long defensive wall, and no agreement on who built it.'],
  'ZAC-mina-eden': ['Mina El Edén','ZAC','mine',22.7800,-102.5900,6,['mountain'],['family','friends','couple'],['silver','museum','historic','cave'],
    'A silver mine worked from 1586, entered by a small train, with a bar several levels down and the water still running through it.'],
  'ZAC-aguascalientes': ['Aguascalientes','ZAC','city',21.8853,-102.2916,5,['urban'],['family','couple','solo'],['colonial','museum','art','historic','food'],
    'Named for its hot springs, with a museum devoted to Posada, whose skeleton prints became the visual language of the Day of the Dead.'],
  'ZAC-real-de-asientos': ['Real de Asientos','ZAC','mine',22.2300,-102.0900,4,['desert'],['solo','couple'],['magico','silver','historic','cave'],
    'A mining village in Aguascalientes with catacombs under the parish church and a cactus garden, visited by almost nobody.'],
  'ZAC-durango': ['Durango','ZAC','city',24.0277,-104.6532,5,['desert','urban'],['family','couple','solo'],['colonial','film','historic','museum','desert'],
    'A colonial centre with an iron mountain beside it and a long history as a Western film set, with two surviving studio towns outside.'],
  'ZAC-espinazo-diablo': ['Espinazo del Diablo','ZAC','mountain',23.6500,-105.5000,5,['mountain','forest'],['friends','couple','solo'],['road','forest','hiking','remote'],
    'The old Durango to Mazatlán road over the Sierra Madre, with drops on both sides and a bridge on the new highway that is the highest in the Americas.'],
  'ZAC-sierra-organos': ['Sierra de Órganos','ZAC','np',23.7800,-103.8300,4,['desert','mountain'],['friends','family','couple'],['park','hiking','desert','film','darksky'],
    'Columns of rock standing like organ pipes in a small national park in Zacatecas, used in a long list of films, with camping and very dark nights.'],

  /* ===================== THE NORTHEAST ===================== */
  'NVL-monterrey': ['Monterrey','NVL','city',25.6866,-100.3161,7,['mountain','urban'],['family','couple','friends'],['modern','museum','food','climbing','hiking','art'],
    'The industrial capital under the saddle-shaped Cerro de la Silla, with a long civic park, a strong contemporary art museum and cabrito on every menu.'],
  'NVL-huasteca-canyon': ['Cañón de la Huasteca','NVL','canyon',25.6300,-100.4500,6,['mountain','desert'],['friends','family','solo'],['climbing','canyon','hiking','park','desert'],
    'Vertical limestone walls twenty minutes from the city, with hundreds of bolted routes and a road running along the bottom of the gorge.'],
  'NVL-potrero-chico': ['Potrero Chico','NVL','canyon',25.9300,-100.4800,6,['mountain','desert'],['friends','solo','couple'],['climbing','canyon','hiking','desert'],
    'One of the best sport climbing areas in the world, with multi-pitch limestone to six hundred metres and a winter season that fills the campgrounds.'],
  'NVL-cola-de-caballo': ['Cascada Cola de Caballo','NVL','waterfall',25.3700,-100.1700,5,['mountain','forest'],['family','couple'],['falls','hiking','park','forest'],
    'A twenty-five metre fall in the sierra south of Monterrey, reached on a short paved path, with horses and a lot of ice cream at the bottom.'],
  'NVL-parras': ['Parras de la Fuente','NVL','town',25.4400,-102.1800,5,['desert','rural'],['couple','family','solo'],['wine','magico','food','historic','desert'],
    'A desert oasis in Coahuila with the oldest winery in the Americas, founded in 1597 and still making wine, plus walnut groves and swimming pools.'],
  'NVL-cuatro-cienegas': ['Cuatro Ciénegas','NVL','reserve',26.9900,-102.0600,7,['desert','water'],['solo','couple','family'],['park','wildlife','desert','darksky','remote'],
    'Hundreds of spring-fed pools in the Chihuahuan desert containing stromatolites and dozens of species found nowhere else, which NASA has studied for Mars analogues.'],
  'NVL-saltillo': ['Saltillo','NVL','city',25.4260,-100.9970,4,['desert','urban'],['solo','family'],['colonial','museum','crafts','textiles','historic'],
    'The Coahuila capital, with a desert museum, a cathedral of unusual quality and the sarape, the woven blanket that is named after the city.'],
  'NVL-grutas-garcia': ['Grutas de García','NVL','cave',25.8300,-100.5900,5,['mountain','desert'],['family','friends'],['cave','park','hiking'],
    'A cave system reached by cable car, with sixteen chambers of formations, sea fossils in the rock and a constant temperature inside.'],
  'NVL-real-de-catorce-nl': ['Bustamante','NVL','village',26.5500,-100.5000,4,['desert','mountain'],['couple','solo'],['magico','cave','rural','desert'],
    'A small town north of Monterrey known for its palm-fibre work and a cave of considerable size in the sierra behind it.'],

  /* ===================== CHIHUAHUA ===================== */
  'CHI-copper-canyon': ['Copper Canyon','CHI','canyon',27.3500,-107.7000,9,['mountain','canyon'],['friends','family','couple'],['canyon','train','hiking','remote','darksky','road'],
    'Six connected canyons deeper and four times larger than the Grand Canyon, with Rarámuri settlements in them and a railway along the rim.'],
  'CHI-chepe-train': ['El Chepe railway','CHI','town',27.5000,-107.5000,8,['mountain','canyon'],['family','couple','friends'],['train','canyon','road','remote'],
    'Six hundred and fifty kilometres from Chihuahua to the sea at Los Mochis, across thirty-seven bridges and through eighty-six tunnels, built over ninety years.'],
  'CHI-creel': ['Creel','CHI','town',27.7510,-107.6340,6,['mountain','forest'],['friends','family','couple'],['magico','canyon','hiking','rural','forest','altitude'],
    'A logging town on the canyon rim at two thousand three hundred metres, the usual base, with rock formations, a waterfall and Rarámuri craft stalls.'],
  'CHI-urique-batopilas': ['Urique & Batopilas','CHI','village',27.2100,-107.7400,6,['canyon','mountain'],['friends','solo','couple'],['canyon','remote','silver','road','heat','hiking'],
    'Two old silver towns on the canyon floor, reached down switchback roads that drop nearly two thousand metres, warm all year while the rim is freezing.'],
  'CHI-basaseachi': ['Cascada de Basaseachi','CHI','waterfall',28.1930,-108.2100,6,['mountain','forest'],['friends','family','couple'],['falls','park','hiking','forest'],
    'Two hundred and forty-six metres in a single drop, the second highest in Mexico, with viewpoints on both the rim and the canyon floor.'],
  'CHI-paquime': ['Paquimé','CHI','ruin',30.3700,-107.9500,6,['desert'],['solo','couple','family'],['unesco','ruins','desert','historic','remote'],
    'An adobe city at Casas Grandes that traded macaws and turquoise between Mesoamerica and the American southwest, abandoned around 1450.'],
  'CHI-chihuahua-city': ['Chihuahua','CHI','city',28.6330,-106.0690,4,['desert','urban'],['solo','family'],['historic','museum','desert','food'],
    'The state capital, with Pancho Villa’s house kept as a museum, the cathedral, and the starting point for the train.'],

  /* ===================== SONORA ===================== */
  'SON-el-pinacate': ['El Pinacate','SON','reserve',31.7720,-113.5000,7,['desert','volcanic'],['friends','solo','couple'],['unesco','volcanic','desert','darksky','remote','park','hiking'],
    'A volcanic field of giant craters and black lava in the Sonoran desert, used for Apollo training, with dunes running off it to the Gulf.'],
  'SON-bahia-kino': ['Bahía de Kino','SON','coast',28.8200,-111.9300,5,['beach','desert'],['couple','family','solo'],['beach','birding','remote','dive','desert'],
    'A long quiet beach on the Sea of Cortez and the mainland home of the Comcaac, the Seri, whose ironwood carving is sold here.'],
  'SON-alamos': ['Álamos','SON','town',27.0270,-108.9370,6,['mountain','desert'],['couple','solo','family'],['magico','colonial','historic','birding','rural'],
    'A silver town in the foothills with a long-established American and Canadian winter community, arcaded streets and a January music festival.'],
  'SON-puerto-penasco': ['Puerto Peñasco','SON','town',31.3200,-113.5400,5,['beach','desert'],['family','friends','couple'],['beach','desert','resort','dive'],
    'Rocky Point to its Arizona weekenders, four hours from Phoenix, with a long shallow tidal beach and a serious tidal range.'],
  'SON-san-carlos': ['San Carlos','SON','coast',27.9600,-111.0500,5,['beach','desert','mountain'],['couple','family','friends'],['dive','beach','desert','hiking'],
    'A bay under the twin peaks of Tetakawi, with clear water, good diving and the desert running straight into the sea.'],
  'SON-isla-tiburon': ['Isla Tiburón','SON','island',29.0000,-112.4000,5,['island','desert'],['solo','friends'],['island','wildlife','remote','park','desert'],
    'The largest island in Mexico, a Seri territory and reserve, with bighorn sheep, mule deer and access only by permit through the community.'],

  /* ===================== BAJA CALIFORNIA ===================== */
  'BCN-valle-guadalupe': ['Valle de Guadalupe','BCN','town',32.0900,-116.5800,8,['rural'],['couple','friends','group'],['wine','food','rural','modern','resort'],
    'Ninety per cent of Mexican wine comes from this dry valley, with about a hundred and fifty wineries and a run of restaurants that draw people from San Diego.'],
  'BCN-ensenada': ['Ensenada','BCN','city',31.8670,-116.5960,6,['beach'],['family','friends','couple'],['food','wine','surf','music','beach'],
    'A port on a wide bay with a fish market that invented the fish taco as most people know it, and a blowhole down the coast.'],
  'BCN-isla-todos-santos': ['Isla Todos Santos','BCN','island',31.8000,-116.8000,6,['island','beach'],['friends','solo'],['surf','island','dive','remote'],
    'A big-wave spot off Ensenada where the swell can reach twenty metres, surfed by tow-in crews, with sea lions on the rocks the rest of the year.'],
  'BCN-sierra-san-francisco': ['Sierra de San Francisco','BCN','cave',27.6000,-113.0000,7,['desert','mountain'],['solo','couple','friends'],['unesco','cave','art','remote','desert','hiking'],
    'Cave paintings up to seven thousand five hundred years old in desert canyons, human and animal figures two metres tall, reached only with a guide and a mule.'],
  'BCN-mexicali': ['Mexicali','BCN','city',32.6250,-115.4520,4,['desert','urban'],['solo','friends'],['food','desert','heat'],
    'The border capital, with a Chinatown dating from the cotton boom and a Chinese-Mexican cuisine that exists nowhere else.'],
  'BCN-san-felipe': ['San Felipe','BCN','town',31.0250,-114.8350,4,['beach','desert'],['family','friends','couple'],['beach','desert','food','remote'],
    'A shrimping town on the upper Gulf with a tidal range of six metres and the usual claim to have invented the fish taco.'],
  'BCN-constitucion-1857': ['Parque Constitución de 1857','BCN','np',32.0500,-115.9000,4,['mountain','forest'],['friends','family','solo'],['park','hiking','forest','darksky','altitude'],
    'Pine forest and a lake at over seventeen hundred metres in the Sierra de Juárez, with snow some winters and an observatory on the ridge beyond.'],
  'BCN-tijuana': ['Tijuana','BCN','city',32.5149,-117.0382,5,['urban'],['friends','solo','couple'],['food','nightlife','art','modern','crowds'],
    'The busiest land border crossing in the world, with a food scene that has become a reason to come rather than a thing to endure.'],

  /* ===================== BAJA CALIFORNIA SUR ===================== */
  'BCS-la-paz': ['La Paz','BCS','city',24.1426,-110.3128,7,['beach','desert'],['couple','family','friends'],['beach','dive','whales','food','wildlife','island'],
    'The state capital on a sheltered bay, with a long malecón, whale sharks in the harbour in winter and the boats to Espíritu Santo.'],
  'BCS-espiritu-santo': ['Isla Espíritu Santo','BCS','island',24.4800,-110.3400,8,['island','beach'],['couple','friends','family'],['island','snorkel','dive','wildlife','unesco','park'],
    'Pink and ochre cliffs over turquoise bays, a World Heritage island, with a sea lion colony at the north end you can swim with.'],
  'BCS-magdalena-bay': ['Bahía Magdalena','BCS','lagoon',24.6000,-112.1000,8,['water','desert'],['family','couple','friends'],['whales','wildlife','birding','remote','park'],
    'Grey whales come here from the Arctic to calve from January to March, and the mothers bring the calves to the boats to be touched.'],
  'BCS-todos-santos': ['Todos Santos','BCS','town',23.4450,-110.2230,7,['beach','desert'],['couple','solo','friends'],['magico','surf','art','food','beach','turtles'],
    'A mango and sugar town an hour from Cabo that became an art town, with surf beaches either side and a hotel that people insist is the one in the song.'],
  'BCS-cabo-san-lucas': ['Cabo San Lucas','BCS','city',22.8905,-109.9167,7,['beach','desert'],['friends','couple','group'],['beach','resort','nightlife','dive','whales','food'],
    'The arch at Land’s End where the Pacific meets the Gulf, with sportfishing, a marina, and a nightlife that is not subtle.'],
  'BCS-san-jose-del-cabo': ['San José del Cabo','BCS','town',23.0600,-109.7000,6,['beach','desert'],['couple','family'],['art','food','beach','historic','birding'],
    'The older and quieter of the two Cabos, with a mission church, a gallery district with Thursday art walks and an estuary full of birds.'],
  'BCS-loreto': ['Loreto','BCS','town',26.0120,-111.3430,6,['beach','desert','mountain'],['couple','family','solo'],['magico','dive','island','park','historic','whales'],
    'The first Spanish settlement in the Californias, with a 1697 mission, five islands offshore in a marine park and blue whales in the channel in spring.'],
  'BCS-mulege': ['Mulegé','BCS','village',26.8880,-111.9800,5,['beach','desert'],['couple','solo','family'],['dive','historic','beach','desert','cave'],
    'A date palm oasis on a river mouth, with a mission above it and the beaches of Bahía Concepción, which are among the best on the Gulf.'],
  'BCS-bahia-concepcion': ['Bahía Concepción','BCS','coast',26.6000,-111.8000,6,['beach','desert'],['couple','friends','family'],['beach','dive','remote','desert','darksky'],
    'Forty kilometres of turquoise bays with the desert mountains behind, where you can camp on the sand within metres of the water.'],
  'BCS-cabo-pulmo': ['Cabo Pulmo','BCS','reef',23.4400,-109.4200,7,['beach','water'],['couple','friends','solo'],['dive','snorkel','reef','park','wildlife','remote'],
    'The only hard coral reef on the North American Pacific, a no-take park since 1995, where fish biomass recovered by over four hundred per cent.'],
  'BCS-sierra-la-laguna': ['Sierra de la Laguna','BCS','reserve',23.5400,-109.9800,5,['mountain','forest'],['friends','solo'],['park','hiking','forest','remote','wildlife'],
    'An oak and pine island on top of the cape mountains, a biosphere reserve, with a two-day walk up to a meadow that was once a lake.'],

  /* ===================== GUERRERO ===================== */
  'GRO-acapulco': ['Acapulco','GRO','city',16.8531,-99.8237,6,['beach'],['friends','family','couple'],['beach','nightlife','resort','historic','food'],
    'The original Mexican resort, where Hollywood came in the fifties, with cliff divers at La Quebrada and a bay that still looks the part at night.'],
  'GRO-zihuatanejo': ['Zihuatanejo','GRO','town',17.6380,-101.5510,7,['beach'],['couple','family','solo'],['beach','food','surf','dive','resort'],
    'A fishing town on a protected bay with four beaches around it, beside the planned resort of Ixtapa, and better for keeping the two separate.'],
  'GRO-troncones': ['Troncones','GRO','village',17.7800,-101.7300,6,['beach'],['couple','friends','solo'],['surf','beach','turtles','food','rural'],
    'Five kilometres of beach north of Zihuatanejo with a point break, a few small hotels, no town to speak of and turtle releases in autumn.'],
  'GRO-la-quebrada': ['La Quebrada','GRO','coast',16.8480,-99.9150,6,['beach'],['family','friends','couple'],['historic','crowds','nightlife'],
    'Divers have jumped thirty-five metres into a narrow inlet here since 1934, timing the swell, five times a day and once with torches.'],
  'GRO-pie-de-la-cuesta': ['Pie de la Cuesta','GRO','beach',16.9200,-99.9800,5,['beach','water'],['couple','friends','family'],['beach','birding','surf','lake'],
    'A sandbar between the Pacific and a lagoon just north of Acapulco, with heavy surf on one side and flat water for boats on the other.'],
  'GRO-barra-de-potosi': ['Barra de Potosí','GRO','lagoon',17.5500,-101.4500,5,['beach','water'],['couple','family','solo'],['birding','beach','food','rural','wildlife'],
    'A lagoon and long empty beach twenty minutes from Zihuatanejo, with enramadas serving fish and a serious population of waterbirds.'],
  'GRO-grutas-juxtlahuaca': ['Grutas de Juxtlahuaca','GRO','cave',17.4300,-99.1500,5,['mountain'],['friends','solo','couple'],['cave','olmec','art','remote','historic'],
    'A cave with Olmec paintings over a kilometre inside, among the oldest in the Americas, reached on a long walk in with a guide and a lamp.'],
  'GRO-xochipala': ['Xochipala','GRO','ruin',17.7900,-99.6500,4,['mountain'],['solo'],['ruins','remote','historic','rural'],
    'A small hilltop site in the Guerrero highlands known for the ceramic figures taken from it, with terraces, a ball court and no crowds at all.'],

  /* ===================== OAXACA ===================== */
  'OAX-oaxaca-city': ['Oaxaca de Juárez','OAX','city',17.0732,-96.7266,10,['urban','mountain'],['couple','solo','friends'],['colonial','unesco','food','mezcal','market','crafts','muertos','music','art'],
    'The best food city in Mexico, with a green stone cathedral, Santo Domingo’s gilded interior, seven moles and a market smell of chocolate and chapulines.'],
  'OAX-monte-alban': ['Monte Albán','OAX','ruin',17.0436,-96.7678,9,['mountain'],['couple','family','solo'],['zapotec','unesco','ruins','pyramid','historic','heat'],
    'A Zapotec capital on a levelled mountain top above the valley, occupied for thirteen hundred years, with carved figures nobody has fully explained.'],
  'OAX-hierve-el-agua': ['Hierve el Agua','OAX','spring',16.8660,-96.2760,8,['mountain'],['friends','couple','family'],['springs','hiking','crowds'],
    'Mineral springs that have built two petrified waterfalls down the cliff over millennia, with pools on the edge and the valley a long way below.'],
  'OAX-mitla': ['Mitla','OAX','ruin',16.9270,-96.3590,7,['rural'],['solo','couple','family'],['zapotec','unesco','ruins','crafts','historic','mezcal'],
    'Geometric stone mosaic covering the walls, fitted without mortar in fourteen distinct patterns, on a site that was religious rather than royal.'],
  'OAX-tule-tree': ['Árbol del Tule','OAX','village',17.0460,-96.6360,6,['rural'],['family','couple','solo'],['historic','rural','crowds'],
    'A Montezuma cypress with the stoutest trunk of any tree on earth, over fourteen metres across, around two thousand years old, in a churchyard.'],
  'OAX-teotitlan': ['Teotitlán del Valle','OAX','village',17.0290,-96.5200,7,['rural'],['couple','solo','family'],['textiles','crafts','rural','food','zapotec'],
    'A Zapotec weaving village where families still dye with cochineal and indigo and will show you the whole process before selling you anything.'],
  'OAX-puerto-escondido': ['Puerto Escondido','OAX','town',15.8720,-97.0770,8,['beach'],['friends','couple','solo'],['surf','beach','nightlife','food','turtles'],
    'Zicatela has one of the heaviest beach breaks in the world, and the town behind it has grown into the Pacific coast’s centre of gravity.'],
  'OAX-mazunte-zipolite': ['Mazunte & Zipolite','OAX','beach',15.6650,-96.5540,7,['beach'],['couple','solo','friends'],['beach','turtles','surf','food','rural'],
    'Two small bays an hour east, one with a turtle centre after the slaughterhouse closed in 1990, the other Mexico’s only legal nude beach.'],
  'OAX-huatulco': ['Huatulco','OAX','coast',15.7700,-96.1300,6,['beach'],['family','couple','group'],['beach','dive','snorkel','park','resort'],
    'Nine bays and thirty-six beaches developed under an environmental plan, with a national park over most of it and reefs in the sheltered corners.'],
  'OAX-santa-maria-tonameca': ['San Agustinillo','OAX','village',15.6700,-96.5500,5,['beach'],['couple','family','solo'],['beach','surf','turtles','food','rural'],
    'A single crescent of sand between Mazunte and Zipolite with a dozen places to stay, a swimmable middle and a surf break at each end.'],
  'OAX-santo-domingo-yanhuitlan': ['Yanhuitlán','OAX','convent',17.5200,-97.3400,5,['mountain','rural'],['solo','couple'],['colonial','church','mixtec','historic','art'],
    'A Dominican monastery of 1550 of startling scale for a village this size, on the Mixtec route, with a restored retable inside.'],
  'OAX-san-jose-pacifico': ['San José del Pacífico','OAX','village',16.1700,-96.5000,5,['mountain','forest'],['couple','friends','solo'],['forest','hiking','rural','altitude','darksky'],
    'A ridge village in the cloud at two thousand five hundred metres on the road to the coast, known for mushrooms and for the view below the clouds.'],
  'OAX-pueblos-mancomunados': ['Pueblos Mancomunados','OAX','village',17.2500,-96.5000,6,['mountain','forest'],['friends','solo','couple'],['hiking','forest','rural','park','altitude'],
    'Eight Zapotec villages in the Sierra Norte sharing a hundred kilometres of trails, run as a community tourism network with cabins at each.'],
  'OAX-santiago-apoala': ['Santiago Apoala','OAX','village',17.6500,-97.3500,5,['mountain','water'],['friends','solo'],['hiking','falls','mixtec','remote','rural','canyon'],
    'A valley in the Mixteca that the Mixtec creation story places their origin in, with a waterfall, a cave and a community guesthouse.'],
  'OAX-matatlan': ['Santiago Matatlán','OAX','village',16.8600,-96.3800,6,['rural'],['friends','couple','solo'],['mezcal','rural','crafts','food'],
    'The self-declared world capital of mezcal, with palenques along the road where agave is roasted in pits and distilled in clay.'],
  'OAX-lagunas-chacahua': ['Lagunas de Chacahua','OAX','np',15.9700,-97.6800,6,['beach','water'],['friends','couple','solo'],['park','birding','surf','remote','wildlife','beach'],
    'A national park of lagoons and sandbars west of Puerto Escondido, with bioluminescence on dark nights, crocodiles, and a settlement of Afro-Mexican fishing families.'],

  /* ===================== CHIAPAS ===================== */
  'CHP-palenque': ['Palenque','CHP','ruin',17.4840,-92.0460,10,['forest'],['couple','family','friends'],['maya','unesco','ruins','pyramid','forest','heat','wildlife'],
    'Classic Maya architecture at its finest, with Pakal’s tomb under the Temple of the Inscriptions and howler monkeys in the trees over the plaza.'],
  'CHP-san-cristobal': ['San Cristóbal de las Casas','CHP','city',16.7370,-92.6380,9,['mountain'],['couple','solo','friends'],['colonial','magico','maya','textiles','food','market','altitude','historic'],
    'A highland town at two thousand two hundred metres with painted colonnades, Tzotzil and Tzeltal markets, amber, and cold bright mornings.'],
  'CHP-sumidero': ['Cañón del Sumidero','CHP','canyon',16.8400,-93.0800,8,['canyon','water'],['family','couple','friends'],['canyon','park','wildlife','birding','rafting'],
    'Walls a thousand metres high over the Grijalva, run by boat from Chiapa de Corzo, with crocodiles on the banks and a mossy formation like a Christmas tree.'],
  'CHP-agua-azul': ['Cascadas de Agua Azul','CHP','waterfall',17.2540,-92.1150,8,['forest','water'],['family','friends','couple'],['falls','forest','park','crowds'],
    'A long series of turquoise travertine cascades on the road from Palenque, swimmable in the dry season and chocolate-coloured after rain.'],
  'CHP-montebello': ['Lagos de Montebello','CHP','lake',16.1100,-91.6800,7,['water','forest'],['family','friends','couple'],['park','lake','forest','hiking','birding'],
    'Around sixty lakes on the Guatemalan border, each a different colour from the minerals in it, in pine and oak forest.'],
  'CHP-chiflon': ['Cascadas El Chiflón','CHP','waterfall',16.0100,-92.2600,7,['forest','water'],['family','couple','friends'],['falls','forest','park','hiking'],
    'Five falls on the San Vicente, the biggest a hundred and twenty metres into a pool so blue it looks dyed, with a zip line over the gorge.'],
  'CHP-yaxchilan': ['Yaxchilán','CHP','ruin',16.9000,-90.9600,7,['forest','water'],['friends','couple','solo'],['maya','ruins','forest','remote','wildlife','park'],
    'A Maya city on a bend of the Usumacinta reached only by boat, with carved lintels still in place and howler monkeys that sound like something much larger.'],
  'CHP-bonampak': ['Bonampak','CHP','ruin',16.7040,-91.0640,7,['forest'],['couple','solo','friends'],['maya','ruins','art','forest','remote'],
    'Three small rooms holding the best surviving Maya murals, showing a battle, the torture of prisoners and a court ceremony in full colour.'],
  'CHP-san-juan-chamula': ['San Juan Chamula','CHP','village',16.7900,-92.6900,7,['mountain'],['couple','solo','friends'],['maya','historic','textiles','market','altitude'],
    'A Tzotzil town with an autonomous government and a church where the floor is pine needles, the saints are dressed in mirrors and no photographs are allowed.'],
  'CHP-zinacantan': ['Zinacantán','CHP','village',16.7600,-92.7200,5,['mountain'],['couple','solo','family'],['textiles','maya','crafts','market','altitude'],
    'A Tzotzil weaving town near Chamula, known for flower growing and for embroidery in a density of colour that has to be seen up close.'],
  'CHP-tonina': ['Toniná','CHP','ruin',17.0300,-92.0100,6,['mountain','forest'],['solo','couple','friends'],['maya','ruins','pyramid','historic'],
    'A terraced acropolis seventy-five metres high near Ocosingo, taller than anything at Palenque, from the city that captured Palenque’s king in 711.'],
  'CHP-selva-lacandona': ['Selva Lacandona','CHP','reserve',16.7500,-91.0000,6,['forest'],['friends','solo','couple'],['forest','wildlife','park','remote','birding','maya'],
    'The largest rainforest left in North America, much reduced, with Lacandón communities running trips into the Montes Azules reserve.'],
  'CHP-chiapa-de-corzo': ['Chiapa de Corzo','CHP','town',16.7060,-93.0100,5,['water'],['family','couple','solo'],['magico','colonial','carnival','historic','music'],
    'A riverside town with a sixteenth-century brick fountain shaped like the Spanish crown, and a January festival of masked parachico dancers.'],

  /* ===================== VERACRUZ & TABASCO ===================== */
  'VER-veracruz-city': ['Veracruz','VER','city',19.1738,-96.1342,7,['beach','urban'],['friends','couple','family'],['music','carnival','food','historic','nightlife','beach'],
    'The first Spanish city in the Americas and still a working port, with son jarocho in the square until the early hours and a fort built against pirates.'],
  'VER-el-tajin': ['El Tajín','VER','ruin',20.4470,-97.3780,8,['forest'],['couple','family','solo'],['unesco','ruins','pyramid','historic','heat'],
    'The Pyramid of the Niches has three hundred and sixty-five recesses, one for each day, in a Totonac city of seventeen ball courts.'],
  'VER-xalapa': ['Xalapa','VER','city',19.5300,-96.9200,6,['mountain','forest'],['solo','couple','family'],['museum','olmec','food','art','forest','music'],
    'The state capital in coffee country, often in mist, with an anthropology museum second only to the capital’s and seven colossal Olmec heads in it.'],
  'VER-coatepec': ['Coatepec','VER','town',19.4500,-96.9600,6,['mountain','forest'],['couple','solo','family'],['magico','food','forest','rural','falls'],
    'The coffee town, with roasters on every street, a river gorge at the edge of it and the cloud forest reserve above.'],
  'VER-pico-de-orizaba': ['Pico de Orizaba','VER','volcano',19.0300,-97.2700,8,['mountain','volcanic'],['friends','solo'],['volcanic','climbing','hiking','altitude','park','remote'],
    'The highest mountain in Mexico at five thousand six hundred and thirty-six metres, with a glacier on it and a season from November to March.'],
  'VER-la-antigua': ['La Antigua','VER','village',19.3200,-96.3300,5,['water','beach'],['solo','couple','family'],['historic','colonial','food','rural'],
    'Where Cortés is said to have scuttled his ships, with a house now swallowed by strangler figs and a ceiba tree the ropes were tied to.'],
  'VER-tlacotalpan': ['Tlacotalpan','VER','town',18.6100,-95.6600,6,['water'],['couple','solo','family'],['unesco','colonial','music','historic','food'],
    'A river town of wide arcaded streets painted in every colour the owners felt like, a World Heritage site, and the home ground of son jarocho.'],
  'VER-catemaco': ['Catemaco','VER','lake',18.4200,-95.1100,5,['water','forest'],['couple','friends','family'],['lake','forest','wildlife','birding','historic'],
    'A crater lake in the Tuxtlas with monkeys on an island in it, a reserve of the northernmost rainforest in the Americas, and a long association with witchcraft.'],
  'VER-la-venta': ['La Venta Park Museum','VER','museum',18.0000,-92.9300,6,['forest','urban'],['solo','couple','family'],['olmec','museum','ruins','historic','heat'],
    'In Villahermosa, Tabasco: the Olmec monuments moved here from La Venta in the 1950s when oil drilling threatened the site, set out in a park.'],
  'VER-agua-selva': ['Agua Selva','VER','waterfall',17.4000,-93.4000,4,['forest','water'],['friends','solo','couple'],['falls','forest','hiking','remote','rural'],
    'A ring of waterfalls and rock formations in the Tabasco hills, run by the communities there, with very few people on any of the paths.'],
  'VER-comalcalco': ['Comalcalco','VER','ruin',18.2700,-93.2000,5,['forest'],['solo','couple','family'],['maya','ruins','historic','heat'],
    'The only Maya city built of fired brick, because there is no stone in the Tabasco plain, with oyster-shell mortar and makers’ marks on the bricks.'],

  /* ===================== CAMPECHE ===================== */
  'CMP-campeche-city': ['Campeche','CMP','city',19.8301,-90.5349,7,['beach','urban'],['couple','family','solo'],['unesco','colonial','historic','food','beach','museum'],
    'A walled city painted in sherbet colours, fortified against pirates in the seventeenth century, with the bastions and two outlying forts still standing.'],
  'CMP-calakmul': ['Calakmul','CMP','ruin',18.1050,-89.8110,8,['forest'],['friends','couple','solo'],['maya','unesco','ruins','pyramid','forest','wildlife','remote','park'],
    'One of the two Maya superpowers, sixty kilometres inside a biosphere reserve, with a pyramid you climb above unbroken jungle and jaguars in it.'],
  'CMP-edzna': ['Edzná','CMP','ruin',19.5970,-90.2290,6,['forest'],['solo','couple','family'],['maya','ruins','pyramid','historic','heat'],
    'A five-storey palace-pyramid an hour from Campeche, with a hydraulic system of canals and reservoirs and usually almost nobody on the site.'],
  'CMP-becan-chicanna': ['Becán & Chicanná','CMP','ruin',18.5200,-89.4700,6,['forest'],['solo','couple','friends'],['maya','ruins','forest','remote','historic'],
    'Río Bec sites on the Chetumal road, one ringed by a dry moat, the other with a doorway built as the open jaws of an earth monster.'],
  'CMP-isla-aguada': ['Isla Aguada','CMP','coast',18.7900,-91.4900,4,['beach','water'],['couple','family','solo'],['birding','wildlife','beach','rural'],
    'A fishing village on the bar between the Gulf and the Términos lagoon, with dolphins in the channel and very little else.'],
  'CMP-balamku': ['Balamkú','CMP','ruin',18.5500,-89.9500,5,['forest'],['solo','couple'],['maya','ruins','forest','remote','art'],
    'A small site with a seventeen-metre stucco frieze of toads, jaguars and kings kept in a dark room, found intact in 1990.'],

  /* ===================== YUCATÁN ===================== */
  'YUC-merida': ['Mérida','YUC','city',20.9674,-89.5926,9,['urban'],['couple','family','solo'],['colonial','food','music','market','historic','museum','heat'],
    'Built on the Maya city of T’hó with its stones, with a grand boulevard of henequen mansions, free music most nights and the best cochinita in the country.'],
  'YUC-chichen-itza': ['Chichén Itzá','YUC','ruin',20.6843,-88.5678,10,['forest'],['family','couple','friends'],['maya','unesco','ruins','pyramid','crowds','heat','cenote'],
    'El Castillo throws a serpent of shadow down its own staircase at the equinoxes, in a city that fused Maya and central Mexican ideas.'],
  'YUC-uxmal': ['Uxmal','YUC','ruin',20.3600,-89.7710,9,['forest'],['couple','family','solo'],['maya','unesco','ruins','pyramid','historic','heat'],
    'The finest Puuc architecture: a rounded pyramid, a quadrangle of long facades covered in stone mosaic, and far fewer people than Chichén Itzá.'],
  'YUC-celestun': ['Celestún','YUC','reserve',20.8580,-90.4000,8,['water','beach'],['family','couple','solo'],['birding','wildlife','park','beach','rural'],
    'Flamingos in thousands on a shallow estuary, best from November to March, with a petrified forest and a freshwater spring in the mangrove.'],
  'YUC-rio-lagartos': ['Río Lagartos','YUC','reserve',21.5970,-88.1600,7,['water'],['couple','family','solo'],['birding','wildlife','park','remote'],
    'The other flamingo estuary, on the north coast, with pink salt flats at Las Coloradas beside it and crocodiles in the channels.'],
  'YUC-izamal': ['Izamal','YUC','town',20.9300,-89.0200,7,['rural'],['couple','family','solo'],['magico','colonial','maya','church','crafts','historic'],
    'The yellow city: every building painted ochre, a monastery with the largest atrium after the Vatican, built on top of a Maya pyramid.'],
  'YUC-cenote-ik-kil': ['Cenote Ik Kil','YUC','cenote',20.6800,-88.5700,7,['water'],['family','friends','couple'],['cenote','crowds','snorkel'],
    'A round open cenote twenty-six metres down with vines hanging to the water, five minutes from Chichén Itzá and busy from mid-morning.'],
  'YUC-cuzama-cenotes': ['Cuzamá cenotes','YUC','cenote',20.7200,-89.3000,7,['water'],['friends','family','couple'],['cenote','snorkel','rural','historic'],
    'Three cave cenotes on an old henequen estate, reached on horse-drawn rail trolleys along the plantation tracks, with ladders down into the dark.'],
  'YUC-valladolid': ['Valladolid','YUC','town',20.6890,-88.2010,7,['rural'],['couple','solo','family'],['magico','colonial','cenote','food','historic','market'],
    'A colonial town between Mérida and the coast with a cenote in the middle of it, good cheap food and a convent on the edge of the grid.'],
  'YUC-ek-balam': ['Ek Balam','YUC','ruin',20.8900,-88.1300,7,['forest'],['couple','solo','family'],['maya','ruins','pyramid','cenote','historic'],
    'A city whose acropolis you may still climb, with a stucco doorway of a monster’s jaws and winged figures that survived under a later wall.'],
  'YUC-hacienda-sotuta': ['Hacienda Sotuta de Peón','YUC','hacienda',20.6500,-89.4500,5,['rural'],['family','couple','group'],['historic','rural','cenote','museum'],
    'A working henequen estate restored to show how the fibre was cut, crushed and baled, with a trolley to a cenote at the end.'],
  'YUC-dzibilchaltun': ['Dzibilchaltún','YUC','ruin',21.0900,-89.5900,5,['forest'],['solo','couple','family'],['maya','ruins','cenote','historic','heat'],
    'A site just outside Mérida with a temple the equinox sun shines straight through and an open cenote that people swim in.'],
  'YUC-progreso': ['Progreso','YUC','town',21.2800,-89.6600,4,['beach'],['family','friends','couple'],['beach','food','rural'],
    'Mérida’s beach, half an hour north, with the longest pier in Mexico at six and a half kilometres and a seafront of fish restaurants.'],
  'YUC-ruta-puuc': ['Ruta Puuc','YUC','ruin',20.2000,-89.6000,6,['forest'],['couple','solo','friends'],['maya','ruins','road','historic','heat'],
    'Kabáh, Sayil, Xlapak and Labná in one morning south of Uxmal, all Puuc, all quiet, with an arch at Labná that is the best single thing on it.'],
  'YUC-loltun': ['Grutas de Loltún','YUC','cave',20.2500,-89.4500,6,['forest'],['family','couple','solo'],['cave','maya','historic','art'],
    'The largest cave system in Yucatán, with handprints and paintings, chambers used for seven thousand years and columns that ring when struck.'],
  'YUC-sisal': ['Sisal','YUC','village',21.1600,-90.0300,4,['beach','water'],['couple','solo','family'],['beach','birding','historic','rural'],
    'The port that gave the fibre its name, now a quiet beach village with a fort, flamingos in the lagoon behind and almost no development.'],

  /* ===================== THE CARIBBEAN COAST ===================== */
  'RIV-tulum': ['Tulum','RIV','ruin',20.2140,-87.4290,9,['beach','forest'],['couple','friends','family'],['maya','ruins','beach','cenote','food','nightlife','crowds'],
    'The only major Maya city built on the coast, on a cliff over turquoise water, with a beach strip behind it that has become a scene of its own.'],
  'RIV-cancun': ['Cancún','RIV','city',21.1619,-86.8515,8,['beach'],['family','friends','group'],['beach','resort','nightlife','dive','snorkel','reef'],
    'A sandbar chosen by computer in 1970 for a resort that did not yet exist, now twenty-five kilometres of hotels on some very good sand.'],
  'RIV-cozumel': ['Cozumel','RIV','island',20.4230,-86.9223,8,['island','beach'],['couple','family','friends'],['dive','reef','island','snorkel','beach','maya'],
    'The best wall diving in the country, on the Mesoamerican reef, with strong drift currents and a Maya pilgrimage site to Ixchel inland.'],
  'RIV-playa-del-carmen': ['Playa del Carmen','RIV','town',20.6296,-87.0739,7,['beach'],['friends','couple','family'],['beach','nightlife','food','dive','resort'],
    'A fishing village that became the busiest stretch of the Riviera, with a pedestrian avenue of bars and the ferry to Cozumel at the end of it.'],
  'RIV-holbox': ['Isla Holbox','RIV','island',21.5240,-87.3780,8,['island','beach'],['couple','friends','solo'],['island','beach','wildlife','birding','food','rural'],
    'A sand island north of the peninsula with no cars, shallow warm water, whale sharks offshore from June to September and bioluminescence on dark nights.'],
  'RIV-sian-kaan': ['Sian Ka’an','RIV','reserve',19.7500,-87.6000,8,['water','forest','beach'],['couple','friends','solo'],['unesco','park','wildlife','birding','remote','snorkel'],
    'Five thousand square kilometres of wetland, reef and forest south of Tulum, with a Maya canal you can float down and very few roads.'],
  'RIV-cenote-dos-ojos': ['Cenote Dos Ojos','RIV','cenote',20.3200,-87.3900,8,['water'],['friends','couple','family'],['cenote','dive','snorkel','cave'],
    'Part of one of the longest underwater cave systems in the world, with two linked sinkholes, clear fresh water and a bat cave at the back.'],
  'RIV-gran-cenote': ['Gran Cenote','RIV','cenote',20.2400,-87.4700,7,['water'],['family','couple','friends'],['cenote','snorkel','cave','crowds'],
    'An open and cavern cenote on the Cobá road with turtles, small fish and formations you can snorkel under, busy by nine in the morning.'],
  'RIV-coba': ['Cobá','RIV','ruin',20.4950,-87.7360,7,['forest'],['couple','family','friends'],['maya','ruins','pyramid','forest','cenote','heat'],
    'A sprawling city in the forest linked by raised stone roads, with a forty-two metre pyramid and bicycles to get between the groups.'],
  'RIV-isla-mujeres': ['Isla Mujeres','RIV','island',21.2330,-86.7310,7,['island','beach'],['couple','family','friends'],['island','beach','snorkel','dive','food'],
    'Eight kilometres long, twenty minutes from Cancún, with Playa Norte at one end and an underwater sculpture museum off the other.'],
  'RIV-akumal': ['Akumal','RIV','beach',20.3950,-87.3150,6,['beach','water'],['family','couple','friends'],['snorkel','turtles','reef','beach','wildlife'],
    'A bay where green turtles graze on seagrass close in, now with guides, limits and a rope line, which was overdue.'],
  'RIV-bacalar': ['Bacalar','RIV','lake',18.6780,-88.3900,8,['water'],['couple','friends','family'],['lake','snorkel','magico','historic','birding'],
    'The lagoon of seven colours, forty-two kilometres of fresh water over white limestone, with stromatolites along the shore and a pirate fort in the town.'],
  'RIV-xcaret-xel-ha': ['Xcaret & Xel-Há','RIV','lagoon',20.5800,-87.1200,6,['water','beach'],['family','group'],['snorkel','resort','crowds','cenote','wildlife'],
    'Two large eco-parks built around natural inlets, heavily engineered, which are either the easy way to do all of it or the opposite of the point.'],
  'RIV-punta-allen': ['Punta Allen','RIV','village',19.7800,-87.4700,6,['beach','water'],['couple','solo','friends'],['remote','wildlife','birding','snorkel','rural','park'],
    'A lobster fishing village at the end of a very bad road through Sian Ka’an, with a lagoon of bonefish and almost no electricity until recently.'],
  'RIV-mahahual': ['Mahahual','RIV','village',18.7200,-87.7100,5,['beach','water'],['couple','friends','family'],['dive','reef','beach','snorkel','rural'],
    'A low-rise beach village on the Costa Maya with the Chinchorro atoll offshore, the largest in the northern hemisphere, two hours out by boat.']

};

/* ---------- ids, sorted by prominence then name ---------- */
const MX_PLACE_IDS = Object.keys(MX_PLACES).sort((a, b) => {
  const d = (MX_PLACES[b][5] || 0) - (MX_PLACES[a][5] || 0);
  return d !== 0 ? d : MX_PLACES[a][0].localeCompare(MX_PLACES[b][0]);
});

function mxPlaceGet(id){
  const p = MX_PLACES[id];
  return p ? { id: id, name: p[0], abbr: p[1], kind: p[2], lat: p[3], lon: p[4],
               prom: p[5], land: p[6], who: p[7], flags: p[8], blurb: p[9],
               country: 'MX' } : null;
}

function mxRegionName(code){ return (MX_REGIONS[code] || [])[0] || code; }
function mxKindLabel(k){ return MX_KIND[k] || k; }

/* Places in one region, best known first. */
function mxRegionPlaces(code){
  return MX_PLACE_IDS.filter(id => MX_PLACES[id][1] === code)
    .sort((a, b) => (MX_PLACES[b][5] || 0) - (MX_PLACES[a][5] || 0));
}

function mxKmApart(a, b){
  if (!a || !b) return Infinity;
  const R = 6371, rad = Math.PI / 180;
  const dLat = (b.lat - a.lat) * rad, dLon = (b.lon - a.lon) * rad;
  const s = Math.sin(dLat / 2) ** 2 +
            Math.cos(a.lat * rad) * Math.cos(b.lat * rad) * Math.sin(dLon / 2) ** 2;
  return 2 * R * Math.asin(Math.sqrt(s));
}

/* ---------- geography helpers ----------

   Mexico has nine thousand kilometres of coast on two oceans that
   behave nothing alike, and an interior plateau that sits between
   one and a half and two and a half kilometres up. Both facts
   change what the live panel should say, so both get a helper. */

/* Distance to salt water, worked out against a coarse outline of
   the two coasts and the Gulf. Good to a few tens of kilometres,
   which is all the sea panel needs in order to decide whether to
   appear at all. */
const MX_COAST = [
  /* Pacific, north to south */
  [32.53,-117.12],[31.86,-116.62],[30.56,-116.08],[28.95,-114.45],[27.86,-115.07],
  [26.02,-112.12],[24.14,-110.31],[22.88,-109.91],[23.19,-106.42],[21.52,-105.23],
  [20.65,-105.23],[19.11,-104.34],[17.98,-102.20],[16.85,-99.82],[15.87,-97.08],
  [15.67,-96.55],[15.95,-95.07],[14.90,-92.26],
  /* Gulf of California, inner shore */
  [31.32,-113.54],[29.30,-112.30],[27.96,-111.05],[25.57,-109.05],[23.20,-106.42],
  /* Gulf of Mexico and Caribbean, north to south */
  [25.95,-97.16],[23.72,-97.78],[22.26,-97.84],[20.97,-97.39],[19.17,-96.13],
  [18.65,-95.10],[18.43,-94.42],[18.60,-92.65],[18.65,-91.80],[19.83,-90.53],
  [20.70,-90.42],[21.28,-89.66],[21.60,-88.16],[21.50,-87.00],[21.16,-86.85],
  [20.63,-87.07],[20.21,-87.43],[19.60,-87.46],[18.72,-87.71],[18.51,-88.30]
];

function mxKmToCoast(p){
  if (!p) return Infinity;
  let best = Infinity;
  for (const c of MX_COAST){
    const d = mxKmApart(p, { lat: c[0], lon: c[1] });
    if (d < best) best = d;
  }
  return best;
}

/* Kinds that are inland however close the map says they are: a
   volcano twenty kilometres from the Pacific is still not a beach,
   and a cenote is fresh groundwater in a hole in the ground. */
const MX_INLAND_KIND = {
  volcano:1, mountain:1, canyon:1, cave:1, cenote:1, desert:1, ruin:1,
  pyramid:1, mine:1, spring:1, hacienda:1, distillery:1, forest:1, lake:1
};

/* Regions with no coast at all. */
const MX_LANDLOCKED = { CDX:1, MOR:1, PUE:1, GTO:1, SLP:1, ZAC:1 };

function mxMaybeCoastal(p){
  if (!p) return false;
  const f = p.flags || [];
  if (f.indexOf('beach') !== -1 || f.indexOf('surf') !== -1
      || f.indexOf('reef') !== -1 || f.indexOf('dive') !== -1) return true;
  if (MX_LANDLOCKED[p.abbr]) return false;
  if (MX_INLAND_KIND[p.kind]) return false;
  if (['beach','coast','island','reef','lagoon'].indexOf(p.kind) !== -1) return true;
  return mxKmToCoast(p) < 25;
}

/* Which water, because the Pacific, the Gulf of California, the
   Gulf of Mexico and the Caribbean have different temperatures,
   different swell and different seasons, and calling all four
   "the sea" would be useless. */
function mxSeaOf(p){
  if (!p) return 'the sea';
  if (p.abbr === 'RIV') return 'the Caribbean';
  if (p.abbr === 'YUC' || p.abbr === 'CMP' || p.abbr === 'VER') return 'the Gulf of Mexico';
  if (p.abbr === 'BCS' || p.abbr === 'SON'){
    /* The cape and the Pacific side of Baja Sur face the open
       ocean; everything on the inner shore is the Gulf. */
    return p.lon > -111.5 ? 'the Gulf of California' : 'the Pacific';
  }
  if (p.abbr === 'BCN') return p.lon > -114.5 ? 'the Gulf of California' : 'the Pacific';
  if (p.abbr === 'NVL') return 'the Gulf of Mexico';
  return 'the Pacific';
}

/* The central plateau and the volcanic belt, where the thin air is
   the first thing a visitor notices and the nights are cold even
   in May. Mexico City is at two thousand two hundred and forty. */
function mxIsHighAltitude(p){
  if (!p) return false;
  if ((p.flags || []).indexOf('altitude') !== -1) return true;
  return ['CDX','MOR','PUE','GTO','SLP','ZAC','MIC'].indexOf(p.abbr) !== -1;
}

/* The tropical lowlands, where the middle of the day is the thing
   to plan around and an archaeological site has no shade at all. */
function mxIsHot(p){
  if (!p) return false;
  if ((p.flags || []).indexOf('heat') !== -1) return true;
  if (mxIsHighAltitude(p)) return false;
  return ['YUC','CMP','RIV','CHP','VER','GRO','SON','BCN','BCS'].indexOf(p.abbr) !== -1;
}

/* Open archaeological sites, where the hour you arrive decides
   whether the visit is a pleasure or an endurance test. */
function mxIsOpenSite(p){
  if (!p) return false;
  return ['ruin','pyramid'].indexOf(p.kind) !== -1;
}

/* The hurricane coasts. The Atlantic season runs from June to
   November and the eastern Pacific from mid May; the interior and
   the Gulf of California get the rain without the wind. */
function mxIsHurricaneCoast(p){
  if (!p) return false;
  if (!mxMaybeCoastal(p)) return false;
  return ['RIV','YUC','CMP','VER','GRO','OAX','JAL','NAY','BCS'].indexOf(p.abbr) !== -1;
}

/* Where the monarchs are, which is a six-week question rather than
   a place question. */
function mxIsMonarchSite(p){
  return !!p && (p.flags || []).indexOf('monarch') !== -1;
}

/* Grey and blue whale water, which has a hard season on both
   coasts and is the reason people come in February. */
function mxIsWhaleWater(p){
  return !!p && (p.flags || []).indexOf('whales') !== -1;
}
