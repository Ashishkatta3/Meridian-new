/* ===========================================================
   INDONESIA — regions and places

   Same packed-array shape as everything else in the atlas:

     id -> [ name, region, kind, lat, lon, prominence, land[], who[], flags[], blurb ]

   Its own namespace (ID_PLACES / idPlaceGet), registered with
   core/atlas.js.

   Indonesia is the scale problem of this atlas. It is about five
   thousand one hundred kilometres from the north tip of Sumatra to
   the Papuan border, which is further than London to Kabul, spread
   across something over seventeen thousand islands and three time
   zones. Nobody sees it in a trip. These twenty-two regions are
   drawn so that each one is a fortnight that does not involve a
   long flight in the middle of it.

   The weather is the other thing people get wrong. Most of the
   country has a wet season and a dry one rather than four seasons,
   and the usual rule is dry from about May to September and wet
   from November to March. But it is a rule with large exceptions:
   the Moluccas and parts of Sulawesi are wet when Java is dry,
   because they sit on the other side of the monsoon, and Raja
   Ampat has its own calendar again. The equator runs through
   Sumatra, Borneo and Sulawesi, so day length barely changes and
   dawn is near six and dusk near six all year.

   The vocabulary is worth having. A pura is a Balinese temple and
   a candi a Javanese one, usually Hindu or Buddhist and usually
   ninth century. A masjid is a mosque, a kraton a sultan's palace
   and a pendopo the open pavilion in front of it. Gunung is a
   mountain, almost always a volcano; danau a lake, pulau an
   island, pantai a beach, air terjun a waterfall. A warung is a
   small family eating place, a rumah makan a larger one, and
   padang food is the West Sumatran kind where the dishes arrive
   stacked up the waiter's arm and you pay for what you touch.
   =========================================================== */

/* ---------- what a place IS, Indonesian edition ---------- */
const ID_KIND = {
  city:      'City',
  town:      'Town',
  village:   'Village',
  quarter:   'City quarter',
  market:    'Market',
  temple:    'Temple',
  mosque:    'Mosque',
  church:    'Church',
  palace:    'Palace',
  museum:    'Museum',
  site:      'Archaeological site',
  ruin:      'Ruins',
  fort:      'Fort',
  tomb:      'Tombs',
  volcano:   'Volcano',
  mountain:  'Mountain',
  crater:    'Crater',
  caldera:   'Caldera',
  plateau:   'Plateau',
  valley:    'Valley',
  canyon:    'Canyon',
  cave:      'Cave',
  lake:      'Lake',
  river:     'River',
  falls:     'Waterfall',
  spring:    'Hot spring',
  island:    'Island',
  islands:   'Island group',
  beach:     'Beach',
  bay:       'Bay',
  reef:      'Reef',
  strait:    'Strait',
  park:      'National park',
  reserve:   'Reserve',
  forest:    'Rainforest',
  mangrove:  'Mangrove',
  terrace:   'Rice terraces',
  plantation:'Plantation',
  harbour:   'Harbour',
  viewpoint: 'Viewpoint',
  trail:     'Trail',
  surf:      'Surf break',
  dive:      'Dive site',
  memorial:  'Memorial'
};

/* ---------- what a place is known FOR ---------- */
const ID_FLAG = {
  unesco:    ['UNESCO',           'On the World Heritage list'],
  hindu:     ['Hindu',            'A living Hindu tradition, mostly on Bali'],
  buddhist:  ['Buddhist',         'Ninth-century Java, and what it built'],
  islam:     ['Islamic',          'Mosques, and the courts that built them'],
  animist:   ['Older beliefs',    'Practices that predate all of the above'],
  temple:    ['Temple',           'A working temple, not a monument'],
  candi:     ['Candi',            'A Javanese Hindu or Buddhist temple'],
  palace:    ['Palace',           'Built for somebody who still rules here'],
  colonial:  ['Dutch colonial',   'Three centuries of it, and the buildings left'],
  history:   ['History',          'Something happened here'],
  war:       ['Wartime',          'The occupation, or the revolution after it'],
  museum:    ['Museum',           'A collection worth the trip'],
  market:    ['Market',           'A working market, not a souvenir street'],
  food:      ['Food town',        'A reason to come on its own'],
  streetfood:['Street food',      'Eaten standing up, and better for it'],
  padang:    ['Padang food',      'Stacked up the arm, and you pay for what you touch'],
  seafood:   ['Seafood',          'Landed that morning'],
  coffee:    ['Coffee',           'Grown here, and drunk here'],
  spice:     ['Spice',            'Nutmeg, clove, and the wars fought over them'],
  nightlife: ['Nightlife',        'Still going at two in the morning'],
  volcano:   ['Volcano',          'Active, and that is the point'],
  eruption:  ['Erupting',         'Check the alert level before you plan around it'],
  crater:    ['Crater',           'A cone you can walk into or around'],
  sunrise:   ['Sunrise',          'People get up at two in the morning for it'],
  sunset:    ['Sunset',           'People stop and watch it'],
  viewpoint: ['Viewpoint',        'The reason people climb the hill'],
  hike:      ['Hiking',           'A walk with a view at the end'],
  climb:     ['Summit climb',     'An overnight, and a guide'],
  trek:      ['Trekking',         'Days of it, with a guide and a porter'],
  beach:     ['Beach',            'Sand worth the journey'],
  swim:      ['Swimming',         'Water you will actually get into'],
  surf:      ['Surfing',          'A break worth travelling for'],
  diving:    ['Diving',           'Worth bringing a certificate for'],
  snorkel:   ['Snorkelling',      'Good enough from the surface'],
  liveaboard:['Liveaboard',       'Several days on a boat'],
  manta:     ['Manta rays',       'Seasonal, and worth the timing'],
  whaleshark:['Whale sharks',     'Seasonal, and worth the timing'],
  reef:      ['Coral',            'In genuine condition'],
  turtles:   ['Turtles',          'Nesting, or feeding on the reef'],
  dragons:   ['Komodo dragons',   'The only place they live'],
  orangutan: ['Orangutans',       'Wild, or rehabilitated and semi-wild'],
  primates:  ['Primates',         'Macaques, tarsiers, gibbons or proboscis monkeys'],
  birds:     ['Birdwatching',     'Worth carrying the binoculars'],
  wildlife:  ['Wildlife',         'Animals you came to see'],
  rafflesia: ['Rafflesia',        'The largest flower in the world, when it is out'],
  jungle:    ['Rainforest',       'Primary forest, where any is left'],
  river:     ['On a river',       'A boat is the way in'],
  lake:      ['Lakeside',         'The water is the reason'],
  island:    ['Island hopping',   'The boat is half the point'],
  ferry:     ['By ferry',         'Reached on the water'],
  boat:      ['On the water',     'A boat is the right way to see it'],
  rice:      ['Rice terraces',    'Worked by hand, and centuries old'],
  rural:     ['Farm country',     'Terraces, orchards and slow roads'],
  crafts:    ['Crafts',           'Makers you can watch at the bench'],
  batik:     ['Batik',            'Drawn by hand, not printed'],
  ikat:      ['Ikat',             'Tied and dyed before it is woven'],
  silver:    ['Silverwork',       'A village that does nothing else'],
  carving:   ['Carving',          'Wood or stone, and a long apprenticeship'],
  dance:     ['Dance',            'Performed for its own sake, not for a tour bus'],
  gamelan:   ['Gamelan',          'The orchestra, and it is loud'],
  wayang:    ['Wayang',           'Shadow puppets, and a performance runs all night'],
  ceremony:  ['Ceremonies',       'Still part of the calendar here'],
  funeral:   ['Funeral rites',    'Elaborate, public, and a long way from private grief'],
  festival:  ['Festival',         'Worth timing a trip around'],
  film:      ['On screen',        'A film was shot here'],
  trains:    ['By rail',          'The train is the better way in'],
  quiet:     ['Quiet',            'Still has empty mornings'],
  crowds:    ['Busy',             'Go early or go out of season'],
  wet:       ['Wet season',       'Check the months before booking'],
  malaria:   ['Malaria',          'Take the advice seriously here'],
  remote:    ['Remote',           'Getting there is most of the effort'],
  expensive: ['Costs more',       'The logistics are the price'],
  permit:    ['Permit needed',    'Arranged in advance, not on the day'],
  night:     ['After dark',       'It changes completely at night'],
  camping:   ['Camping',          'Worth sleeping outside for'],
  homestay:  ['Homestays',        'A family house, and the money stays local'],
  sea:       ['On the sea',       'The water is part of the view'],
  waterfall: ['Waterfall',        'Worth the walk in'],
  spa:       ['Hot springs',      'Hot water, and somewhere to sit in it'],
  mangrove:  ['Mangrove',         'The nursery the fish come from'],
  earthquake:['Earthquake zone',  'Rebuilt, and some of it still rebuilding'],
  tsunami:   ['2004',             'The wave, and what was rebuilt after it'],
  modern:    ['Modern design',    'Built recently, and worth looking at'],
  cave:      ['Caves',            'Underground, and worth the torch'],
  canyon:    ['Canyon',           'Walls close together and a long way up'],
  shopping:  ['Shopping',         'A destination in itself'],
  site:      ['Ancient site',     'Walls, gates and foundations still in place'],
  memorial:  ['Memorial',         'Built to remember something'],
  park:      ['National park',    'Protected, and the reason it is still there'],
  church:    ['Church',           'A working church, not a monument'],
  bridge:    ['Bridge',           'Worth stopping for']
};

/* ---------- the twenty-two regions ---------- */
const ID_REGIONS = {
  JKT: ['Jakarta', 'Jakarta', 'urban',
    'Eleven million people in the city and thirty in the metropolitan area, built on a swamp the Dutch drained, sinking a few centimetres a year, and almost nobody comes to see it.'],
  BAN: ['Banten & the west coast', 'Banten', 'water',
    'The far west of Java: the old pepper port of the sultanate, the surf at Panaitan, and Ujung Kulon, where the last sixty Javan rhinoceroses live.'],
  WJV: ['West Java & Bandung', 'Jawa Barat', 'volcano',
    'Sundanese Java, cooler and higher than the rest, with a crater you can drive to the rim of, tea plantations on every slope and a city of art deco at the centre.'],
  CJV: ['Central Java', 'Jawa Tengah', 'rural',
    'The old heart of the island: batik workshops in Solo, the Dieng temples on a plateau at two thousand metres, and the north coast ports the spice trade ran through.'],
  YOG: ['Yogyakarta & Borobudur', 'Yogyakarta', 'historic',
    'A sultanate that is still a sultanate, with the largest Buddhist monument in the world an hour northwest and the finest Hindu temples in Java an hour east.'],
  EJV: ['East Java & Bromo', 'Jawa Timur', 'volcano',
    'The volcanic end of the island: a caldera with three cones inside it, a crater that burns blue at night, and the ferry to Bali at the far end.'],
  BLI: ['Bali', 'Bali', 'island',
    'Four and a half million people and the only Hindu society in Southeast Asia, on an island you can drive across in three hours, with a temple for every hundred and fifty of them.'],
  LBK: ['Lombok & the Gilis', 'Lombok', 'island',
    'Bali’s drier neighbour, with a three-thousand-seven-hundred-metre volcano in the middle, three car-free islands off the northwest and waterfalls on the north slope.'],
  FLO: ['Flores & Komodo', 'Flores', 'island',
    'A long volcanic island east of Bali with three coloured crater lakes on one summit, spider-web rice fields, and the dragons on the islands off its west end.'],
  NTT: ['East Nusa Tenggara', 'Nusa Tenggara Timur', 'island',
    'Sumba, Timor, Alor and Rote: ikat weaving, megalithic villages with thatched towers, savanna rather than jungle, and the driest country in Indonesia.'],
  ACE: ['Aceh', 'Aceh', 'water',
    'The northern tip of Sumatra, the most devoutly Islamic province in the country, where the 2004 wave came ashore, with diving off Pulau Weh and coffee in the hills.'],
  NSU: ['North Sumatra & Lake Toba', 'Sumatera Utara', 'lake',
    'The largest volcanic lake on earth, filling a caldera that nearly ended the species seventy-four thousand years ago, with Batak villages round it and orangutans in the hills west.'],
  WSU: ['West Sumatra & Padang', 'Sumatera Barat', 'volcano',
    'Minangkabau country: a matrilineal society with buffalo-horn roofs, a highland valley of volcanoes and lakes, and the food that the rest of Indonesia eats.'],
  RIA: ['Riau & the islands', 'Riau', 'water',
    'The Malacca Strait side: oil, palm, the old Malay sultanate at Siak, and a scatter of islands an hour from Singapore that Singaporeans use at weekends.'],
  SSU: ['South Sumatra', 'Sumatera Selatan', 'river',
    'Palembang on the Musi river, which was the capital of a maritime empire for six hundred years, with megaliths on the Pasemah plateau above it.'],
  LPG: ['Lampung', 'Lampung', 'volcano',
    'The southern tip of Sumatra, two hours by ferry from Java, holding Krakatoa in the strait, elephants in the national park and the surf at Krui.'],
  BKA: ['Bangka Belitung', 'Bangka Belitung', 'beach',
    'Two tin islands east of Sumatra with granite boulders standing in clear water off white beaches, and almost no foreign visitors at all.'],
  KAL: ['Kalimantan', 'Kalimantan', 'forest',
    'The Indonesian two thirds of Borneo: orangutans at Tanjung Puting, Dayak longhouses up the Mahakam, and the new capital being built out of the forest.'],
  NSW: ['North Sulawesi', 'Sulawesi Utara', 'reef',
    'Bunaken’s walls, the muck diving at Lembeh, tarsiers in the Tangkoko forest and a Christian province that eats things the rest of the country does not.'],
  SSW: ['South Sulawesi & Toraja', 'Sulawesi Selatan', 'mountain',
    'Makassar and the Bugis boatbuilders on the coast, and the Toraja highlands inland, where funerals last days and the dead are kept at home until the family can afford one.'],
  MAL: ['Maluku', 'Maluku', 'island',
    'The Spice Islands: nutmeg and clove that Europe fought three wars over, now among the least visited and best-preserved reefs in the country.'],
  PAP: ['Papua & Raja Ampat', 'Papua', 'reef',
    'The most biodiverse reef on the planet off the western tip, and the Baliem valley in the highlands, which the outside world did not know about until 1938.']
};

/* ---------- the places ---------- */
const ID_PLACES = {

  /* ===== JAKARTA ===== */
  'JKT-kota-tua': ['Kota Tua','JKT','quarter',-6.1352,106.8133,7,['urban'],['solo','couple','family'],['colonial','history','museum','crowds'],
    'Old Batavia: the Dutch colonial square with the former city hall on it, now a museum, and the warehouses and drawbridge of the port quarter around it.'],
  'JKT-national-museum': ['The National Museum','JKT','museum',-6.1766,106.8222,8,['urban'],['solo','couple','family'],['museum','history','hindu','buddhist'],
    'The best collection in the country by a distance, from Dongson bronzes through Hindu-Buddhist statuary to the ethnographic halls, in a building of 1868 with an elephant outside.'],
  'JKT-monas': ['Monas','JKT','museum',-6.1754,106.8272,6,['urban'],['family','couple','solo'],['history','viewpoint','modern'],
    'A hundred-and-thirty-two-metre marble obelisk with a flame of gold leaf on top, built by Sukarno to mark independence, with a diorama museum in the base.'],
  'JKT-istiqlal': ['Istiqlal Mosque','JKT','mosque',-6.1700,106.8310,6,['urban'],['solo','couple','family'],['islam','modern','history'],
    'The largest mosque in Southeast Asia, finished in 1978, holding over two hundred thousand people, with a cathedral directly across the road and shared car parks at the festivals.'],
  'JKT-glodok': ['Glodok','JKT','quarter',-6.1460,106.8140,6,['urban'],['solo','couple','friends'],['market','streetfood','history','food'],
    'Jakarta’s Chinatown, a dense grid of lanes behind Kota Tua with the oldest temple in the city, a wet market, and herbalists who have been there for generations.'],
  'JKT-sunda-kelapa': ['Sunda Kelapa','JKT','harbour',-6.1270,106.8080,5,['urban','water'],['solo','couple'],['history','boat','colonial','quiet'],
    'The old port, still working, where wooden Bugis pinisi schooners load cement and timber by hand exactly as they did a century ago.'],
  'JKT-taman-mini': ['Taman Mini','JKT','museum',-6.3025,106.8951,5,['urban'],['family','couple'],['museum','crafts','history'],
    'A hundred-and-fifty-hectare park with a pavilion for each province built in its own architecture, which is dated, enormous and genuinely useful for understanding the country.'],
  'JKT-thousand-islands': ['The Thousand Islands','JKT','islands',-5.7500,106.5800,6,['island','water'],['family','couple','friends'],['island','ferry','snorkel','beach','swim'],
    'A chain of about a hundred and ten small islands in the bay north of the city, two hours by fast boat, which is where Jakarta goes to see clear water.'],
  'JKT-menteng': ['Menteng & the modern city','JKT','quarter',-6.1950,106.8330,5,['urban'],['solo','couple'],['colonial','modern','food','nightlife'],
    'The garden suburb the Dutch laid out in 1910, now embassies and the best restaurants in the country, with the galleries and bars of Kemang south of it.'],
  'JKT-jalan-jaksa': ['Jalan Jaksa & Pasar Baru','JKT','market',-6.1840,106.8300,4,['urban'],['solo','friends'],['streetfood','market','food','night'],
    'The old backpacker street and the covered market behind it, both faded, both still the cheapest good food in central Jakarta after dark.'],
  'JKT-ragunan': ['Ragunan & Setu Babakan','JKT','quarter',-6.3110,106.8200,4,['urban','rural'],['family','solo'],['wildlife','crafts','quiet','food'],
    'The zoo with a serious primate centre, and beyond it a preserved Betawi village where the original culture of the city is kept going on purpose.'],
  'JKT-ancol': ['Ancol & the north coast','JKT','beach',-6.1240,106.8370,4,['urban','water'],['family','friends'],['beach','sea','crowds','night'],
    'The city’s own waterfront: a theme park, an aquarium, an artificial beach and a sea wall holding back a bay that the city is slowly sinking below.'],

  /* ===== BANTEN & THE WEST COAST ===== */
  'BAN-ujung-kulon': ['Ujung Kulon','BAN','park',-6.7500,105.3500,8,['forest','water'],['solo','couple','friends'],['unesco','jungle','wildlife','remote','boat','permit'],
    'The southwest tip of Java, a UNESCO park of lowland rainforest and grazing lawns that holds the last population of Javan rhinoceros, about sixty animals.'],
  'BAN-krakatoa': ['Anak Krakatau','BAN','volcano',-6.1020,105.4230,8,['volcanic','water'],['couple','friends','solo'],['volcano','eruption','boat','history','island'],
    'The cone that grew out of the sea in 1927 inside the caldera of the 1883 eruption, which collapsed again in 2018 and set off a tsunami. Visited by boat, when it is quiet.'],
  'BAN-banten-lama': ['Banten Lama','BAN','site',-6.0380,106.1540,5,['urban','water'],['solo','couple'],['islam','history','colonial','quiet'],
    'The pepper port the Dutch and English fought over for a century, now a ruined palace, a 1566 mosque with a Chinese-built minaret, and a Dutch fort in a field.'],
  'BAN-sawarna': ['Sawarna','BAN','beach',-6.9830,106.3200,5,['water'],['couple','friends','solo'],['surf','beach','quiet','cave','homestay'],
    'A south-coast village behind a long beach with caves in the cliffs, reached down a bad road, which is why the surf there is still uncrowded.'],
  'BAN-panaitan': ['Panaitan','BAN','island',-6.5800,105.2200,5,['island','water'],['friends','solo'],['surf','remote','jungle','boat','expensive'],
    'An uninhabited island off Ujung Kulon with one of the heaviest waves in Indonesia on its west side, reached by charter and surfed from a boat.'],
  'BAN-baduy': ['The Baduy villages','BAN','village',-6.5500,106.2000,5,['forest','rural'],['solo','couple'],['animist','rural','trek','quiet','crafts'],
    'A community of about twelve thousand in the hills who have refused electricity, motor transport and schooling, with an inner group that admits no photography at all.'],
  'BAN-carita': ['Carita & the strait','BAN','beach',-6.3100,105.8300,4,['water'],['family','couple'],['beach','boat','sea','volcano'],
    'The west coast beach towns facing the Sunda Strait, which are where the boats to Krakatoa leave from and where Jakarta comes for a weekend.'],

  /* ===== WEST JAVA & BANDUNG ===== */
  'WJV-bandung': ['Bandung','WJV','city',-6.9175,107.6191,7,['urban','mountain'],['couple','solo','friends'],['colonial','food','coffee','modern','shopping'],
    'A city at seven hundred and fifty metres in a volcanic bowl, built by the Dutch as a hill station, with the best concentration of art deco in Asia and a serious coffee habit.'],
  'WJV-tangkuban-perahu': ['Tangkuban Perahu','WJV','crater',-6.7600,107.6000,7,['volcanic','mountain'],['family','couple','solo'],['volcano','crater','viewpoint','crowds','spa'],
    'A volcano you can drive to the rim of, with three craters, sulphur you can smell from the car park, and hot springs at Ciater down the road.'],
  'WJV-kawah-putih': ['Kawah Putih','WJV','crater',-7.1660,107.4020,7,['volcanic','mountain','forest'],['couple','family','solo'],['volcano','crater','viewpoint','crowds'],
    'A crater lake at twenty-four hundred metres whose water is white-turquoise from dissolved sulphur, with bleached dead trees round the edge and mist most mornings.'],
  'WJV-ciwidey': ['Ciwidey & the tea','WJV','plantation',-7.1200,107.3800,5,['mountain','rural'],['couple','family','solo'],['rural','spa','quiet','coffee'],
    'The highland south of Bandung: tea estates on every slope, strawberry farms, hot springs, and a road that climbs into cloud by mid-morning.'],
  'WJV-bogor': ['Bogor','WJV','city',-6.5971,106.8060,6,['urban','rural'],['family','couple','solo'],['colonial','museum','rural','wet'],
    'The Dutch hill capital an hour south of Jakarta, with an eighty-seven-hectare botanical garden of 1817, a presidential palace in it, and more thunderstorms than anywhere in Java.'],
  'WJV-pangandaran': ['Pangandaran','WJV','beach',-7.6900,108.6500,5,['water','forest'],['family','couple','friends'],['beach','swim','wildlife','surf'],
    'A south-coast resort on a narrow neck of land with a beach on each side, a small nature reserve on the headland and green canyon boat trips inland.'],
  'WJV-green-canyon': ['Green Canyon','WJV','canyon',-7.7000,108.5000,6,['canyon','water','forest'],['couple','family','friends'],['canyon','river','boat','swim'],
    'A limestone gorge on the Cijulang river entered by boat, narrowing until the walls meet overhead, with water the colour the name promises in the dry season.'],
  'WJV-papandayan': ['Papandayan','WJV','volcano',-7.3200,107.7300,6,['volcanic','mountain'],['friends','couple','solo'],['volcano','hike','camping','crater'],
    'An active volcano south of Garut with an easy walk to the crater field, a dead forest of white trunks and a flower meadow at twenty-three hundred metres to camp in.'],
  'WJV-cirebon': ['Cirebon','WJV','city',-6.7320,108.5523,5,['urban','water'],['solo','couple','family'],['islam','palace','batik','food','colonial'],
    'A north-coast port where Javanese, Sundanese, Chinese and Arab influence met, with two sultans’ palaces, a batik village and the best empal gentong in Java.'],
  'WJV-situ-patenggang': ['Situ Patenggang','WJV','lake',-7.1600,107.3600,4,['water','mountain'],['family','couple'],['lake','rural','quiet'],
    'A lake at fifteen hundred metres among the tea estates south of Bandung, with a legend attached to a rock in the middle of it and boats to row out to it.'],
  'WJV-saung-angklung': ['Saung Angklung Udjo','WJV','museum',-6.8990,107.6540,4,['urban'],['family','couple'],['crafts','dance','gamelan','quiet'],
    'A bamboo-instrument workshop and performance school in Bandung where the angklung is made, taught and played, which is a UNESCO intangible heritage listing.'],
  'WJV-gunung-padang': ['Gunung Padang','WJV','site',-6.9940,107.0560,5,['mountain','rural'],['solo','couple'],['animist','history','viewpoint','quiet'],
    'A terraced megalithic site on a hilltop in Cianjur, built of columnar basalt, whose date is the subject of a long and unresolved archaeological argument.'],

  /* ===== CENTRAL JAVA ===== */
  'CJV-solo': ['Solo','CJV','city',-7.5755,110.8243,6,['urban'],['solo','couple','family'],['palace','batik','gamelan','food','quiet'],
    'Surakarta, the other Javanese court city, with two palaces, the best batik market in the country and a reputation for being the more serious of the two.'],
  'CJV-dieng': ['The Dieng Plateau','CJV','plateau',-7.2060,109.9080,7,['mountain','volcanic'],['couple','solo','family'],['candi','hindu','volcano','sunrise','viewpoint'],
    'A volcanic caldera at two thousand metres holding the oldest Hindu temples in Java, sulphur vents, coloured lakes and a sunrise viewpoint above the cloud.'],
  'CJV-semarang': ['Semarang','CJV','city',-6.9667,110.4167,5,['urban','water'],['solo','couple','family'],['colonial','food','islam','history'],
    'The north coast’s main port, with a Dutch quarter of warehouses and a 1753 church, a large Chinatown, and lumpia that the city invented.'],
  'CJV-karimunjawa': ['Karimunjawa','CJV','islands',-5.8500,110.4500,7,['island','water'],['couple','friends','family'],['island','snorkel','reef','quiet','beach','ferry'],
    'An archipelago of twenty-seven islands four hours north of Java by ferry, a marine park, with reef off most of them and almost no development.'],
  'CJV-pekalongan': ['Pekalongan','CJV','town',-6.8886,109.6753,4,['urban','water'],['solo','couple'],['batik','crafts','market','food'],
    'The batik city, a UNESCO craft city, where the north-coast style using bright colours and Chinese and Arab motifs is drawn by hand in hundreds of workshops.'],
  'CJV-sangiran': ['Sangiran','CJV','site',-7.4530,110.8340,5,['rural'],['solo','couple','family'],['unesco','museum','history','quiet'],
    'The site where half the world’s known Homo erectus fossils have been found, with a very good modern museum built into the hillside above the excavations.'],
  'CJV-gedong-songo': ['Gedong Songo','CJV','site',-7.2060,110.3400,5,['mountain','volcanic'],['couple','family','solo'],['candi','hindu','viewpoint','spa','quiet'],
    'Nine small eighth-century Hindu temples strung along a ridge at twelve hundred metres on Mount Ungaran, with sulphur springs between them and Java laid out below.'],
  'CJV-ambarawa': ['Ambarawa','CJV','museum',-7.2650,110.4000,4,['rural','water'],['family','couple','solo'],['trains','colonial','history','museum'],
    'A railway museum in a station of 1873 with a working rack-and-pinion steam locomotive that still climbs the mountain section on a scheduled charter.'],
  'CJV-jepara': ['Jepara','CJV','town',-6.5900,110.6700,4,['urban','water'],['solo','couple'],['carving','crafts','history','sea'],
    'The furniture town, carving teak for four hundred years, and the home of Kartini, whose letters became the founding text of Indonesian feminism.'],
  'CJV-sukuh': ['Candi Sukuh','CJV','temple',-7.6280,111.1150,5,['mountain','rural'],['couple','solo'],['candi','hindu','viewpoint','quiet'],
    'A fifteenth-century hilltop temple on Mount Lawu built as a stepped pyramid with explicit fertility carving, which is unlike any other candi in Java.'],
  'CJV-rawa-pening': ['Rawa Pening','CJV','lake',-7.2900,110.4300,4,['water','rural'],['couple','family','solo'],['lake','birds','quiet','sunrise'],
    'A shallow lake between four volcanoes with fishermen working it from narrow boats at dawn, mist on the water, and water hyacinth slowly filling it in.'],

  /* ===== YOGYAKARTA & BOROBUDUR ===== */
  'YOG-borobudur': ['Borobudur','YOG','temple',-7.6079,110.2038,10,['rural','volcanic'],['family','couple','solo'],['unesco','buddhist','candi','sunrise','crowds','history'],
    'The largest Buddhist monument in the world, built about 800, nine stacked platforms carrying two thousand six hundred relief panels and five hundred and four Buddhas.'],
  'YOG-prambanan': ['Prambanan','YOG','temple',-7.7520,110.4915,9,['rural'],['family','couple','solo'],['unesco','hindu','candi','history','dance','crowds'],
    'The great Hindu complex of about 850, three tall temples to Shiva, Vishnu and Brahma with the Ramayana carved round the balustrades, and a ballet performed below them.'],
  'YOG-yogyakarta': ['Yogyakarta','YOG','city',-7.7956,110.3695,9,['urban'],['couple','family','solo'],['palace','batik','gamelan','food','crafts','wayang'],
    'A city of half a million that is still a sultanate with real constitutional powers, built on an axis from a volcano to the sea, and the cultural capital of Java.'],
  'YOG-kraton': ['The Kraton','YOG','palace',-7.8050,110.3640,7,['urban'],['family','couple','solo'],['palace','islam','gamelan','history','crafts'],
    'The sultan’s palace of 1756, a walled compound of pavilions still lived and worked in, with gamelan on Mondays and Thursdays and guides who are palace retainers.'],
  'YOG-taman-sari': ['Taman Sari','YOG','palace',-7.8100,110.3590,6,['urban'],['couple','family','solo'],['palace','history','quiet'],
    'The water castle behind the Kraton: bathing pools for the sultan’s household, an underground mosque with a circular stairway, and a quarter of silversmiths built into the ruins.'],
  'YOG-kotagede': ['Kotagede','YOG','quarter',-7.8290,110.3960,5,['urban'],['solo','couple'],['silver','crafts','islam','history','quiet'],
    'The first Mataram capital, now a quarter of narrow lanes with the founders’ graves at the centre and silver workshops that have been there since the 1930s.'],
  'YOG-merapi': ['Merapi','YOG','volcano',-7.5407,110.4457,8,['volcanic','mountain'],['friends','couple','solo'],['volcano','eruption','hike','sunrise','viewpoint'],
    'The most active volcano in Indonesia, two thousand nine hundred and thirty metres north of the city, which erupts every few years and killed over three hundred in 2010.'],
  'YOG-parangtritis': ['Parangtritis','YOG','beach',-8.0250,110.3310,5,['water'],['family','couple','friends'],['beach','sunset','ceremony','sea'],
    'The black-sand beach on the sultanate’s southern axis, with a dangerous undertow nobody swims in, horse carts on the sand and offerings made to the sea goddess.'],
  'YOG-ratu-boko': ['Ratu Boko','YOG','site',-7.7700,110.4890,5,['rural','mountain'],['couple','solo'],['candi','sunset','viewpoint','quiet','history'],
    'A hilltop palace site above Prambanan, mostly gateways and terraces, with the best sunset in the Yogyakarta area and a fraction of the visitors.'],
  'YOG-jomblang': ['Jomblang Cave','YOG','cave',-8.0280,110.6390,6,['canyon','forest'],['friends','couple','solo'],['cave','jungle','permit','viewpoint'],
    'A collapsed sinkhole in the Gunungkidul karst, descended on a rope sixty metres to a forest floor, where a shaft of light comes down at about ten in the morning.'],
  'YOG-pindul': ['Goa Pindul','YOG','cave',-7.9470,110.6480,4,['canyon','water'],['family','friends','couple'],['cave','river','boat','swim'],
    'A river cave floated through on an inner tube in about forty-five minutes, which is the easiest of the Gunungkidul caves and the busiest.'],
  'YOG-timang': ['Timang Beach','YOG','beach',-8.1500,110.6400,5,['water'],['friends','couple'],['beach','sea','viewpoint','quiet'],
    'A rock island off the Gunungkidul coast reached by a hand-hauled cable gondola the lobster fishermen built, which is now ridden mostly by visitors.'],
  'YOG-plaosan': ['Candi Plaosan','YOG','temple',-7.7430,110.5050,5,['rural'],['couple','solo'],['candi','buddhist','quiet','history'],
    'A ninth-century Buddhist complex a kilometre from Prambanan, twin main temples with over a hundred small stupas and perimeter shrines, and almost nobody there.'],
  'YOG-sambisari': ['Candi Sambisari','YOG','temple',-7.7620,110.4460,4,['rural'],['couple','solo','family'],['candi','hindu','quiet','history'],
    'A ninth-century Hindu temple found by a farmer in 1966 six and a half metres below ground level, buried by a Merapi eruption, now excavated in a sunken garden.'],
  'YOG-malioboro': ['Jalan Malioboro','YOG','market',-7.7930,110.3660,6,['urban'],['family','couple','friends'],['market','streetfood','shopping','crowds','night'],
    'The street from the station to the Kraton, batik and craft stalls down both sides, with the lesehan food mats appearing on the pavement after about nine.'],
  'YOG-selo': ['Selo & Merbabu','YOG','mountain',-7.5100,110.4400,5,['mountain','volcanic'],['friends','solo','couple'],['hike','climb','volcano','camping','viewpoint'],
    'The saddle village between Merapi and Merbabu at sixteen hundred metres, where the climbs up both start, with cabbage terraces and a cold night.'],
  'YOG-imogiri': ['Imogiri','YOG','tomb',-7.9200,110.3900,4,['rural','mountain'],['solo','couple'],['islam','history','quiet','ceremony'],
    'The royal cemetery of the Mataram sultans on a hill south of the city, up three hundred and forty-five steps, where visitors wear Javanese court dress to enter.'],
  'YOG-mendut': ['Candi Mendut & Pawon','YOG','temple',-7.6050,110.2300,5,['rural'],['couple','solo','family'],['candi','buddhist','quiet','history'],
    'Two small ninth-century temples on the axis east of Borobudur, with a three-metre seated Buddha inside Mendut that is the finest statue of the period in Java.'],

  /* ===== EAST JAVA & BROMO ===== */
  'EJV-bromo': ['Mount Bromo','EJV','volcano',-7.9425,112.9530,9,['volcanic','mountain'],['couple','family','friends'],['volcano','sunrise','crater','viewpoint','crowds'],
    'A smoking cone standing in a ten-kilometre caldera of grey ash with two other volcanoes beside it, watched at sunrise from the rim above, which is the image of Java.'],
  'EJV-ijen': ['Kawah Ijen','EJV','crater',-8.0580,114.2420,9,['volcanic','mountain'],['friends','couple','solo'],['volcano','crater','hike','sunrise','night'],
    'A crater holding the largest acidic lake in the world, with sulphur burning blue in the dark at the shore of it and miners carrying ninety-kilogram loads up the path.'],
  'EJV-surabaya': ['Surabaya','EJV','city',-7.2575,112.7521,5,['urban','water'],['solo','couple','family'],['history','war','colonial','food','islam'],
    'The second city and the main port, where the revolution’s hardest fighting happened in November 1945, with an Arab quarter, a Chinatown and a submarine on dry land.'],
  'EJV-madakaripura': ['Madakaripura','EJV','falls',-7.8900,113.0100,5,['forest','water'],['couple','family','friends'],['waterfall','jungle','quiet'],
    'A two-hundred-metre fall at the end of a slot canyon near Bromo, where you wade the last stretch and come out in a circular chamber with water coming down all round.'],
  'EJV-tumpak-sewu': ['Tumpak Sewu','EJV','falls',-8.2300,112.9200,7,['forest','water','canyon'],['friends','couple','solo'],['waterfall','jungle','hike','viewpoint'],
    'A hundred-and-twenty-metre curtain of water in a semicircle on the Semeru slopes, seen from a viewpoint across the gorge or from the river bed after a steep scramble down.'],
  'EJV-semeru': ['Semeru','EJV','volcano',-8.1080,112.9220,7,['volcanic','mountain'],['friends','solo'],['volcano','climb','camping','permit','eruption'],
    'The highest mountain in Java at three thousand six hundred and seventy-six metres, erupting every twenty minutes or so, climbed over two nights with a permit and a guide.'],
  'EJV-ranu-kumbolo': ['Ranu Kumbolo','EJV','lake',-8.0890,112.9330,6,['mountain','water','forest'],['friends','couple','solo'],['lake','camping','hike','sunrise','quiet'],
    'A lake at twenty-four hundred metres on the Semeru route, the standard first night’s camp, with frost on the tents and the mountain reflected at dawn.'],
  'EJV-malang': ['Malang','EJV','city',-7.9666,112.6326,5,['urban','mountain'],['couple','solo','family'],['colonial','food','coffee','quiet'],
    'A university city at five hundred metres with a Dutch-planned centre, cool evenings, the best apples in Java on the slopes above and the base for Bromo and Semeru.'],
  'EJV-batu': ['Batu','EJV','town',-7.8700,112.5200,4,['mountain','rural'],['family','couple'],['rural','spa','quiet','crowds'],
    'A hill town above Malang at nine hundred metres, with apple orchards, hot springs and a cluster of theme parks that Indonesian families come for.'],
  'EJV-trowulan': ['Trowulan','EJV','site',-7.5500,112.3800,6,['rural'],['solo','couple'],['history','hindu','museum','quiet','site'],
    'The capital of Majapahit, the empire that ran most of maritime Southeast Asia in the fourteenth century, now brick gates, bathing pools and a very good small museum.'],
  'EJV-sukamade': ['Sukamade','EJV','beach',-8.6000,113.8800,6,['water','forest'],['couple','friends','solo'],['turtles','jungle','remote','night','camping'],
    'A beach in Meru Betiri park reached by a long track and three river crossings, where green turtles come up to nest and rangers take visitors out after dark.'],
  'EJV-banyuwangi': ['Banyuwangi','EJV','town',-8.2190,114.3690,5,['urban','water'],['solo','couple','family'],['ferry','coffee','dance','food'],
    'The far eastern town, the ferry port for Bali, with Ijen above it, the Alas Purwo forest south and a strong Osing culture distinct from Javanese.'],
  'EJV-g-land': ['G-Land','EJV','surf',-8.7200,114.3400,6,['water','forest'],['friends','solo'],['surf','remote','jungle','expensive'],
    'Plengkung in Alas Purwo park: a long left-hand barrel over reef, one of the best waves in the world, with camps in the forest and nothing else.'],
  'EJV-baluran': ['Baluran','EJV','park',-7.8400,114.3800,5,['forest','rural'],['couple','family','solo'],['wildlife','birds','jungle','quiet','sea'],
    'A savanna park in the northeast corner with banteng, deer and water buffalo on open grass under a dead volcano, which gets called the Africa of Java.'],
  'EJV-madura': ['Madura','EJV','island',-7.0000,113.4000,5,['island','water'],['solo','couple'],['islam','island','quiet','ferry','festival'],
    'The island off the northeast coast, drier and more devout than Java, known for salt, tobacco and bull races held through the autumn.'],
  'EJV-sempu': ['Sempu & Sendang Biru','EJV','island',-8.4400,112.6800,5,['island','water','forest'],['couple','friends'],['island','snorkel','jungle','permit','quiet'],
    'A nature reserve island off the south coast with a lagoon in the middle of it, entered through a gap in the rock, reached by boat from the fishing village opposite.'],
  'EJV-penanjakan': ['Penanjakan','EJV','viewpoint',-7.9170,112.9450,7,['volcanic','mountain'],['couple','family','friends'],['sunrise','viewpoint','volcano','crowds'],
    'The rim viewpoint above the Bromo caldera at twenty-seven hundred metres, which is where the jeeps go at four in the morning and where the photographs are taken.'],
  'EJV-mojokerto': ['Pacet & the Penanggungan slopes','EJV','spring',-7.6600,112.5400,4,['mountain','forest'],['family','couple'],['spa','rural','hike','quiet'],
    'Hot springs and waterfalls on the flank of Penanggungan, a volcano with eighty-one terraced Hindu sites on it, an hour south of Surabaya.'],

  /* ===== BALI ===== */
  'BLI-ubud': ['Ubud','BLI','town',-8.5069,115.2625,9,['rural','forest'],['couple','family','solo'],['hindu','dance','crafts','rice','food','crowds'],
    'The cultural centre of the island in the foothills, a town of temples, dance stages, carving and painting villages and rice terraces, and the place Bali tourism changed most.'],
  'BLI-tegallalang': ['Tegallalang','BLI','terrace',-8.4310,115.2790,7,['rural'],['couple','family','solo'],['rice','viewpoint','crowds','rural'],
    'The rice terraces north of Ubud on the valley side, the most photographed in Bali, with a path down through them and a line of cafes along the road above.'],
  'BLI-jatiluwih': ['Jatiluwih','BLI','terrace',-8.3690,115.1320,7,['rural','mountain'],['couple','solo','family'],['unesco','rice','rural','quiet','hike'],
    'Six hundred hectares of terraces on the Batukaru slopes, UNESCO-listed for the subak irrigation system that runs them, and far quieter than Tegallalang.'],
  'BLI-besakih': ['Besakih','BLI','temple',-8.3740,115.4510,7,['mountain','volcanic'],['couple','family','solo'],['hindu','temple','ceremony','viewpoint'],
    'The mother temple of Bali, a complex of twenty-three temples climbing the south slope of Agung at a thousand metres, which the 1963 lava flow went round.'],
  'BLI-agung': ['Mount Agung','BLI','volcano',-8.3430,115.5080,7,['volcanic','mountain'],['friends','solo','couple'],['volcano','climb','sunrise','eruption','hindu'],
    'The island’s highest point at three thousand and thirty-one metres and the centre of its cosmology, climbed overnight, and erupting as recently as 2019.'],
  'BLI-batur': ['Mount Batur & the lake','BLI','volcano',-8.2420,115.3750,7,['volcanic','mountain','water'],['couple','friends','family'],['volcano','sunrise','hike','lake','spa','crowds'],
    'A cone inside a thirteen-kilometre caldera with a lake beside it, climbed before dawn in about two hours, which is the most-walked volcano in Indonesia.'],
  'BLI-tirta-empul': ['Tirta Empul','BLI','temple',-8.4150,115.3150,6,['rural'],['couple','family','solo'],['hindu','temple','ceremony','spa'],
    'A tenth-century bathing temple at Tampaksiring where spring water runs through thirty carved spouts, and Balinese families queue to be purified under them.'],
  'BLI-goa-gajah': ['Goa Gajah','BLI','site',-8.5230,115.2870,5,['rural'],['couple','family','solo'],['hindu','buddhist','history','quiet'],
    'The elephant cave outside Ubud, an eleventh-century meditation cave with a carved demon mouth for a doorway and a bathing pool excavated in front of it in 1954.'],
  'BLI-tanah-lot': ['Tanah Lot','BLI','temple',-8.6210,115.0870,7,['water'],['family','couple','friends'],['hindu','temple','sunset','sea','crowds'],
    'A temple on a rock in the sea off the southwest coast, cut off at high tide, which is the sunset the tour buses are timed around.'],
  'BLI-uluwatu': ['Uluwatu','BLI','temple',-8.8290,115.0850,8,['water'],['couple','family','friends'],['hindu','temple','sunset','surf','dance','crowds'],
    'A clifftop temple seventy metres above the Indian Ocean at the island’s southwest tip, with a kecak dance performed at sunset and monkeys that steal sunglasses.'],
  'BLI-canggu': ['Canggu','BLI','town',-8.6480,115.1380,7,['water'],['friends','couple','solo'],['surf','beach','nightlife','food','crowds','sunset'],
    'The black-sand coast north of Seminyak, which went from rice fields to the centre of the island’s surf, cafe and remote-work economy in about ten years.'],
  'BLI-seminyak': ['Seminyak','BLI','town',-8.6900,115.1680,6,['water'],['couple','friends','family'],['beach','nightlife','food','shopping','sunset'],
    'The upmarket strip north of Kuta: beach clubs, restaurants, boutiques and a long grey beach with a serious rip, which is where most of the island’s money goes.'],
  'BLI-kuta': ['Kuta','BLI','town',-8.7180,115.1690,5,['water'],['friends','family'],['surf','beach','nightlife','crowds','memorial'],
    'The beach that started Bali tourism in the 1970s, now a dense strip of bars and shops with a memorial to the 2002 bombing in the middle of it.'],
  'BLI-sanur': ['Sanur','BLI','town',-8.6880,115.2620,5,['water'],['family','couple'],['beach','swim','sunrise','quiet','sea'],
    'The east-coast resort, older and calmer than the west, with a reef-sheltered lagoon, a paved beach path for five kilometres and the fast boats to the islands.'],
  'BLI-nusa-penida': ['Nusa Penida','BLI','island',-8.7270,115.5440,8,['island','water'],['couple','friends','family'],['island','beach','snorkel','manta','viewpoint','crowds'],
    'A limestone island forty-five minutes southeast by fast boat, with cliffs on the west coast, manta rays off the south and roads that are genuinely bad.'],
  'BLI-nusa-lembongan': ['Nusa Lembongan','BLI','island',-8.6780,115.4500,7,['island','water'],['couple','friends','family'],['island','snorkel','surf','swim','quiet','diving'],
    'The smaller island inside Penida, reached in half an hour, with mangroves at one end, a reef break at the other and a mushroom-shaped bay in between.'],
  'BLI-amed': ['Amed','BLI','village',-8.3390,115.6650,7,['water','volcanic'],['couple','solo','friends'],['diving','snorkel','quiet','sea','sunrise'],
    'A string of fishing villages along the dry northeast coast under Agung, with black sand, jukung outriggers pulled up on it and a wall reef straight off the beach.'],
  'BLI-tulamben': ['Tulamben','BLI','dive',-8.2750,115.5920,7,['water','volcanic'],['couple','friends','solo'],['diving','snorkel','reef','sea'],
    'A black pebble beach on the northeast coast with the wreck of the USAT Liberty lying thirty metres offshore in five to thirty metres of water, swum to from the shore.'],
  'BLI-lovina': ['Lovina','BLI','town',-8.1650,115.0250,5,['water'],['family','couple','solo'],['sea','quiet','swim','wildlife','sunset'],
    'The north coast’s main resort, black sand, calm water, dolphin boats at dawn that are rather too keen, and a fraction of the south’s traffic.'],
  'BLI-munduk': ['Munduk','BLI','village',-8.2650,115.0720,6,['mountain','forest','rural'],['couple','solo','family'],['waterfall','rural','quiet','coffee','hike'],
    'A ridge village at eight hundred metres in the central highlands with colonial-era Dutch houses, clove and coffee on the slopes and three waterfalls within a walk.'],
  'BLI-bratan': ['Lake Bratan & Ulun Danu','BLI','temple',-8.2750,115.1670,7,['water','mountain'],['family','couple','solo'],['hindu','temple','lake','viewpoint','crowds'],
    'A temple on a platform in a crater lake at twelve hundred metres, which is the image on the fifty-thousand-rupiah note, with cold mornings and mist on the water.'],
  'BLI-sidemen': ['Sidemen','BLI','village',-8.4530,115.4420,6,['rural','mountain'],['couple','solo'],['rice','rural','quiet','ikat','viewpoint'],
    'A valley of terraces on the southeast slope of Agung, with weaving villages, a view of the volcano from the ridge and the Ubud of twenty years ago.'],
  'BLI-pemuteran': ['Pemuteran','BLI','village',-8.1420,114.6350,6,['water'],['couple','family','solo'],['diving','reef','quiet','snorkel','sea'],
    'A quiet bay in the far northwest with a community-run coral restoration project that is one of the most successful anywhere, and the boats to Menjangan.'],
  'BLI-menjangan': ['Menjangan','BLI','island',-8.1000,114.5100,7,['island','water'],['couple','friends','solo'],['diving','reef','snorkel','wildlife','park'],
    'An uninhabited island inside West Bali National Park with a wall that drops to sixty metres, the best visibility on the island and a deer population it is named for.'],
  'BLI-west-bali-park': ['West Bali National Park','BLI','park',-8.1300,114.5500,5,['forest','water'],['solo','couple','family'],['birds','jungle','wildlife','quiet','park'],
    'Nineteen thousand hectares in the northwest, the last habitat of the Bali starling, with savanna, mangrove and a reef offshore, and very few visitors.'],
  'BLI-medewi': ['Medewi','BLI','surf',-8.4190,114.8080,4,['water'],['friends','couple','solo'],['surf','quiet','beach'],
    'A long slow left over rounded stones on the southwest coast, black sand behind it, which is the uncrowded alternative to everything in the south.'],
  'BLI-bali-rice-ritual': ['The subak system','BLI','terrace',-8.4000,115.2000,6,['rural'],['solo','couple'],['unesco','rice','hindu','rural','ceremony'],
    'The thousand-year-old irrigation cooperatives that share water between terraces by consensus and ritual, UNESCO-listed in 2012, and the reason Bali looks as it does.'],
  'BLI-taman-ayun': ['Taman Ayun','BLI','temple',-8.5410,115.1710,6,['rural'],['couple','family','solo'],['unesco','hindu','temple','quiet'],
    'The royal temple of Mengwi, built in 1634 inside a moat with a row of eleven-tiered meru towers, and part of the UNESCO subak listing.'],
  'BLI-kecak': ['Kecak & the dance stages','BLI','village',-8.5100,115.2630,6,['rural'],['family','couple','solo'],['dance','gamelan','hindu','ceremony','night'],
    'Legong, barong and kecak performed nightly in Ubud’s palace courtyard and village halls, by companies from the village rather than a hotel troupe.'],
  'BLI-celuk': ['Celuk, Mas & Batuan','BLI','village',-8.5900,115.2600,5,['rural'],['couple','family','solo'],['silver','carving','crafts','quiet'],
    'Three villages on the Ubud road that each do one thing: silver at Celuk, woodcarving at Mas and painting at Batuan, with workshops open at the back of the shops.'],
  'BLI-bali-aga': ['Tenganan & the Bali Aga','BLI','village',-8.4740,115.5680,6,['rural'],['solo','couple'],['animist','crafts','ikat','quiet','ceremony'],
    'A walled village of the pre-Hindu Balinese with its own law, its own calendar, double-ikat weaving that exists in three places on earth, and a pandanus-leaf duel in June.'],
  'BLI-sekumpul': ['Sekumpul','BLI','falls',-8.1790,115.1810,6,['forest','water','mountain'],['friends','couple','solo'],['waterfall','jungle','hike','quiet'],
    'Seven falls in one gorge in the north, reached down several hundred steps and across a river, which is the best waterfall on the island and the hardest to reach.'],
  'BLI-bali-swing': ['Nungnung & the Petanu gorge','BLI','falls',-8.3400,115.2100,4,['forest','water'],['couple','friends','family'],['waterfall','jungle','quiet'],
    'A fifty-metre fall in the central highlands down five hundred steps, much less visited than the Ubud waterfalls and considerably more water in it.'],
  'BLI-nyepi': ['Nyepi','BLI','village',-8.6500,115.2200,6,['rural','urban'],['couple','solo','family'],['hindu','ceremony','festival','quiet'],
    'The Balinese new year, when the entire island stops for twenty-four hours: no flights, no traffic, no lights, nobody outdoors, preceded by a night of giant paraded effigies.'],

  /* ===== LOMBOK & THE GILIS ===== */
  'LBK-rinjani': ['Mount Rinjani','LBK','volcano',-8.4120,116.4580,8,['volcanic','mountain'],['friends','solo','couple'],['volcano','climb','trek','camping','lake','crater'],
    'Indonesia’s second volcano at three thousand seven hundred and twenty-six metres, with a crescent lake in the caldera and a new cone growing in it, climbed over three days.'],
  'LBK-segara-anak': ['Segara Anak','LBK','lake',-8.4100,116.4100,7,['mountain','water','volcanic'],['friends','solo','couple'],['lake','camping','spa','trek','quiet'],
    'The lake inside Rinjani’s caldera at two thousand metres, six kilometres across, with hot springs on the shore and the standard second camp of the trek beside it.'],
  'LBK-gili-trawangan': ['Gili Trawangan','LBK','island',-8.3500,116.0400,7,['island','water'],['friends','couple','family'],['island','diving','snorkel','nightlife','turtles','swim'],
    'The largest of the three car-free islands off the northwest coast, which you walk round in ninety minutes, with turtles on the house reef and a party at one end.'],
  'LBK-gili-air': ['Gili Air','LBK','island',-8.3620,116.0820,6,['island','water'],['couple','family','solo'],['island','snorkel','quiet','swim','turtles'],
    'The closest and most lived-in of the three Gilis, with a local village as well as guesthouses, shallow water all round and no traffic beyond bicycles and carts.'],
  'LBK-gili-meno': ['Gili Meno','LBK','island',-8.3520,116.0570,6,['island','water'],['couple','honeymoon','solo'],['island','quiet','snorkel','turtles','swim'],
    'The middle island and the quietest, with a salt lake in the centre, a turtle hatchery, an underwater sculpture circle off the west side and almost no nightlife.'],
  'LBK-senggigi': ['Senggigi','LBK','town',-8.4900,116.0400,5,['water'],['family','couple','solo'],['beach','sea','sunset','quiet'],
    'Lombok’s original resort strip on the west coast, quiet since the 2018 earthquake, with a long curved bay and Bali’s Agung on the horizon at sunset.'],
  'LBK-kuta-lombok': ['Kuta Lombok','LBK','town',-8.8900,116.2800,7,['water'],['friends','couple','family'],['surf','beach','swim','sea','quiet'],
    'The south coast’s centre: a row of horseshoe bays with white sand and turquoise water, a serious surf scene at Gerupuk and Mawi, and far less built than Bali’s Kuta.'],
  'LBK-selong-belanak': ['Selong Belanak','LBK','beach',-8.8800,116.1100,6,['water'],['family','couple','friends'],['beach','surf','swim','sunset','quiet'],
    'A wide white crescent on the south coast with a gentle beach break that is the best place in Indonesia to learn to surf, and cows on the sand in the evening.'],
  'LBK-tiu-kelep': ['Tiu Kelep & Sendang Gile','LBK','falls',-8.3100,116.4100,6,['forest','water','mountain'],['friends','couple','family'],['waterfall','jungle','swim','hike'],
    'Two falls on Rinjani’s north slope, the second reached by wading up a river and through an irrigation tunnel, with a plunge pool you can stand under.'],
  'LBK-sembalun': ['Sembalun','LBK','village',-8.3600,116.5300,5,['mountain','rural'],['solo','couple','friends'],['trek','rural','quiet','viewpoint'],
    'A valley at twelve hundred metres on Rinjani’s east side with garlic and strawberry fields, one of the two trek start points, and the mountain filling the window.'],
  'LBK-sasak': ['The Sasak villages','LBK','village',-8.7400,116.3000,5,['rural'],['solo','couple','family'],['crafts','ikat','animist','quiet','rural'],
    'Sade and Ende in the south: thatched Sasak houses with floors packed using buffalo dung, backstrap weaving demonstrated, and a culture that is Muslim with older layers under it.'],
  'LBK-mataram': ['Mataram & Lingsar','LBK','city',-8.5833,116.1167,4,['urban','rural'],['solo','couple'],['islam','hindu','market','food','temple'],
    'The provincial capital, with the Lingsar temple nearby where Balinese Hindus and Sasak Muslims worship in the same compound and throw rice cakes at each other each year.'],

  /* ===== FLORES & KOMODO ===== */
  'FLO-komodo': ['Komodo National Park','FLO','park',-8.5500,119.4500,10,['island','water'],['couple','family','friends'],['unesco','dragons','diving','liveaboard','manta','island','boat'],
    'Three big islands and dozens of small ones between Flores and Sumbawa, holding the only wild Komodo dragons and some of the best diving in Indonesia.'],
  'FLO-rinca': ['Rinca','FLO','island',-8.6800,119.7000,8,['island'],['couple','family','solo'],['dragons','wildlife','hike','boat','park'],
    'The closer of the two dragon islands and the easier day trip, drier and more open than Komodo, with buffalo, deer, macaques and about thirteen hundred dragons.'],
  'FLO-padar': ['Padar','FLO','island',-8.6530,119.5800,8,['island','water'],['couple','friends','family'],['viewpoint','hike','island','beach','boat'],
    'An island between Komodo and Rinca with three bays visible from one ridge, climbed in half an hour before dawn, which is the most photographed view in eastern Indonesia.'],
  'FLO-pink-beach': ['Pink Beach','FLO','beach',-8.5700,119.5400,6,['island','water'],['couple','family','friends'],['beach','snorkel','reef','swim','boat'],
    'Sand coloured by crushed red coral on Komodo’s east shore, with a reef a few metres out that is in better condition than most of the park’s dive sites.'],
  'FLO-labuan-bajo': ['Labuan Bajo','FLO','town',-8.4960,119.8880,7,['water','urban'],['couple','friends','family'],['boat','liveaboard','seafood','sunset','sea'],
    'The port at Flores’s western end, the base for everything in Komodo, which has gone from a fishing village to an airport and a marina in fifteen years.'],
  'FLO-kelimutu': ['Kelimutu','FLO','crater',-8.7700,121.8200,8,['volcanic','mountain'],['couple','solo','family'],['volcano','crater','sunrise','viewpoint','quiet'],
    'Three crater lakes on one summit at sixteen hundred metres that are different colours and change independently, which is the strangest sight in Indonesia.'],
  'FLO-moni': ['Moni','FLO','village',-8.7500,121.7800,5,['mountain','rural'],['solo','couple'],['quiet','rural','homestay','hike','waterfall'],
    'The village below Kelimutu where the climb starts at four in the morning, with hot springs, a waterfall and a handful of homestays along one road.'],
  'FLO-bajawa': ['Bajawa & the Ngada villages','FLO','village',-8.7900,120.9800,6,['mountain','rural'],['solo','couple'],['animist','crafts','quiet','rural','ikat'],
    'A highland town at eleven hundred metres with Ngada villages around it: paired ancestor shrines in the middle of each, megalithic tombs, and ikat woven at the door.'],
  'FLO-cancar': ['The spider-web fields','FLO','terrace',-8.6100,120.3300,6,['rural','mountain'],['couple','solo','family'],['rice','rural','viewpoint','quiet'],
    'Rice fields at Cancar divided in concentric circles radiating from a centre point, a Manggarai land-allocation system that exists nowhere else.'],
  'FLO-ruteng': ['Ruteng','FLO','town',-8.6100,120.4700,4,['mountain','rural'],['solo','couple'],['quiet','rural','church','hike'],
    'A Catholic highland town at twelve hundred metres in the middle of the island, cold at night, with the spider-web fields nearby and a monastery guesthouse.'],
  'FLO-liang-bua': ['Liang Bua','FLO','cave',-8.5300,120.4400,5,['canyon','rural'],['solo','couple'],['history','cave','quiet'],
    'The cave where Homo floresiensis was found in 2003, a metre-tall human species that lived here until about fifty thousand years ago, with a small site display.'],
  'FLO-maumere': ['Maumere','FLO','town',-8.6200,122.2100,4,['urban','water'],['solo','couple','family'],['diving','reef','ferry','sea','church'],
    'The eastern port, with a bay that was one of Indonesia’s great dive sites until the 1992 earthquake and tsunami, now recovering, and Catholic processions at Easter.'],
  'FLO-riung': ['Riung & the seventeen islands','FLO','islands',-8.4100,121.0600,5,['island','water'],['couple','family','friends'],['island','snorkel','boat','quiet','wildlife'],
    'A marine park on the north coast with about two dozen small islands, a flying fox colony on one of them, and nobody chartering boats but the local village.'],

  /* ===== EAST NUSA TENGGARA ===== */
  'NTT-sumba': ['Sumba','NTT','island',-9.6500,120.2600,7,['island','rural'],['couple','solo','friends'],['animist','ikat','remote','beach','quiet','rural'],
    'A dry island south of Flores with megalithic tombs in front of the houses, towering thatched roofs, the finest ikat in Indonesia and almost no visitors inland.'],
  'NTT-sumba-beaches': ['The Sumba coast','NTT','beach',-9.9700,120.1300,7,['water','island'],['couple','honeymoon','friends'],['beach','surf','quiet','remote','sea'],
    'Walakiri, Mandorak, Weekuri and Nihiwatu: empty white beaches, a saltwater lagoon in the rocks, and one of the most expensive hotels on earth on a surf break.'],
  'NTT-ratenggaro': ['Ratenggaro & the tower houses','NTT','village',-9.6700,118.9500,6,['rural','water'],['solo','couple'],['animist','rural','crafts','quiet'],
    'A southwest Sumba village of houses with thatched towers up to fifteen metres high, stone tombs in the open space between them, and the sea at the end of the street.'],
  'NTT-pasola': ['Pasola','NTT','village',-9.6000,119.1000,6,['rural'],['solo','couple'],['animist','festival','ceremony','quiet'],
    'A mounted spear-throwing ritual held in February and March in west Sumba to mark the rice planting, which is genuinely dangerous and not staged for anyone.'],
  'NTT-kupang': ['Kupang','NTT','city',-10.1718,123.6075,4,['urban','water'],['solo','couple'],['ferry','seafood','history','sea'],
    'The Timorese capital and the transport hub for the whole province, where Bligh landed after the Bounty mutiny, with ferries to half a dozen islands.'],
  'NTT-rote': ['Rote','NTT','island',-10.7500,123.1200,6,['island','water'],['friends','couple','solo'],['surf','beach','island','quiet','remote'],
    'The southernmost island in Indonesia, reached by ferry from Kupang, with a long left-hand point break at Nemberala and very little else.'],
  'NTT-alor': ['Alor','NTT','island',-8.2500,124.5500,6,['island','water'],['couple','friends','solo'],['diving','reef','remote','quiet','animist'],
    'An island east of Flores with steep walls and strong current diving, whale sightings in the strait, and highland villages that were headhunting within living memory.'],
  'NTT-lembata': ['Lembata & Lamalera','NTT','village',-8.5300,123.4000,5,['island','water'],['solo','couple'],['remote','sea','history','quiet','boat'],
    'A village on Lembata that hunts sperm whales from open boats with hand harpoons under an aboriginal subsistence exemption, which is a hard thing to watch and a real one.'],
  'NTT-timor-tengah': ['The Timorese highlands','NTT','village',-9.6000,124.3000,4,['mountain','rural'],['solo','couple'],['animist','ikat','rural','quiet','crafts'],
    'Boti and the villages around Soe at eight hundred metres, beehive-shaped lopo houses, ikat on the loom and a king who still governs by customary law.'],

  /* ===== ACEH ===== */
  'ACE-banda-aceh': ['Banda Aceh','ACE','city',5.5483,95.3238,6,['urban','water'],['solo','couple','family'],['islam','tsunami','history','museum','food'],
    'The provincial capital at the far northwest tip, where the 2004 wave killed over sixty thousand people in a morning, rebuilt around a mosque that survived it.'],
  'ACE-baiturrahman': ['Baiturrahman Mosque','ACE','mosque',5.5547,95.3170,6,['urban'],['family','couple','solo'],['islam','history','tsunami','colonial'],
    'The great mosque of Banda Aceh, built by the Dutch in 1881 to replace the one they burned, which stood through the 2004 wave and sheltered the people who reached it.'],
  'ACE-tsunami-museum': ['The Tsunami Museum','ACE','museum',5.5480,95.3150,6,['urban'],['solo','couple','family'],['tsunami','museum','memorial','history'],
    'A 2009 building by Ridwan Kamil with a dark flooded entrance corridor, a chamber of names, and the testimony of people who lived through the morning of 26 December 2004.'],
  'ACE-apung': ['The stranded ship','ACE','memorial',5.5620,95.3080,5,['urban'],['solo','couple','family'],['tsunami','memorial','history'],
    'A two-and-a-half-thousand-tonne power generator ship carried five kilometres inland by the wave and left on top of two houses, now a memorial where it stopped.'],
  'ACE-pulau-weh': ['Pulau Weh','ACE','island',5.8750,95.2800,8,['island','water'],['couple','friends','solo'],['diving','island','snorkel','reef','quiet','ferry'],
    'An island an hour north by ferry with volcanic walls dropping into clear water, the best diving in Sumatra, and a monument marking the westernmost point of Indonesia.'],
  'ACE-iboih': ['Iboih','ACE','village',5.8700,95.2600,6,['island','water','forest'],['couple','friends','solo'],['diving','snorkel','quiet','homestay','jungle'],
    'A village on Weh built along a path above the water with bungalows on stilts over the reef, no road through it and a rainforest behind.'],
  'ACE-gayo': ['The Gayo highlands','ACE','plantation',4.6200,96.8400,6,['mountain','rural','forest'],['solo','couple'],['coffee','rural','quiet','lake'],
    'The highlands around Takengon at twelve hundred metres, which grow the arabica that most speciality roasters sell as Sumatran, with a crater lake in the middle.'],
  'ACE-ketambe': ['Ketambe','ACE','forest',3.6800,97.6500,7,['forest','mountain'],['solo','couple','friends'],['orangutan','jungle','trek','wildlife','primates','quiet'],
    'A research station and trekking base on the Alas river inside Gunung Leuser, with wild orangutans rather than rehabilitated ones and far fewer visitors than Bukit Lawang.'],
  'ACE-lampuuk': ['Lampuuk','ACE','beach',5.4800,95.2400,5,['water'],['family','couple','friends'],['beach','surf','tsunami','sunset','swim'],
    'A long white beach twenty minutes from Banda Aceh that was destroyed completely in 2004 and rebuilt, with a surf break and a mosque that was the only building left.'],

  /* ===== NORTH SUMATRA & LAKE TOBA ===== */
  'NSU-lake-toba': ['Lake Toba','NSU','lake',2.6845,98.8756,9,['water','mountain','volcanic'],['couple','family','solo'],['lake','volcano','quiet','swim','rural','history'],
    'The largest volcanic lake on earth, a hundred kilometres long in a caldera left by an eruption seventy-four thousand years ago that may have nearly ended our species.'],
  'NSU-samosir': ['Samosir','NSU','island',2.5900,98.7200,8,['island','water','rural'],['couple','family','solo'],['lake','quiet','crafts','homestay','rural','swim'],
    'An island in Toba almost the size of Singapore, pushed up by the magma chamber refilling, with Batak villages, stone thrones and warm water to swim in.'],
  'NSU-tomok': ['Tomok & Ambarita','NSU','village',2.6300,98.8400,6,['island','water','rural'],['family','couple','solo'],['animist','crafts','history','market','quiet'],
    'Two Samosir villages with Batak king’s tombs, carved stone chairs where trials were held, and a market that sells more ulos cloth than souvenirs.'],
  'NSU-tuk-tuk': ['Tuk Tuk','NSU','village',2.6700,98.8300,6,['island','water'],['couple','solo','friends'],['lake','quiet','swim','homestay','food'],
    'The peninsula on Samosir where the guesthouses are, strung along a lane above the water, with jetties to swim from and a view across to the caldera wall.'],
  'NSU-sipiso-piso': ['Sipiso-piso','NSU','falls',2.9100,98.5100,6,['mountain','water'],['family','couple','solo'],['waterfall','viewpoint','lake','hike'],
    'A hundred-and-twenty-metre fall off the northern caldera rim into Toba, seen from a viewpoint above and reached by a steep half-hour down and a harder hour up.'],
  'NSU-bukit-lawang': ['Bukit Lawang','NSU','forest',3.5500,98.1300,8,['forest','water'],['couple','family','friends'],['orangutan','jungle','trek','river','primates','wildlife'],
    'A village on the Bohorok river at the edge of Gunung Leuser, with semi-wild orangutans from a former rehabilitation centre and treks of one to three days into the forest.'],
  'NSU-leuser': ['Gunung Leuser','NSU','park',3.7500,97.5000,8,['forest','mountain'],['solo','friends','couple'],['unesco','jungle','orangutan','wildlife','trek','remote','permit'],
    'Nearly eight thousand square kilometres of rainforest across Aceh and North Sumatra, the only place where orangutan, tiger, rhinoceros and elephant still share a habitat.'],
  'NSU-medan': ['Medan','NSU','city',3.5952,98.6722,5,['urban'],['solo','couple','family'],['colonial','food','islam','palace','market'],
    'Sumatra’s biggest city, built on tobacco money, with a sultan’s palace, a Dutch mosque, the best Indian and Chinese food in Sumatra and no real reason to linger.'],
  'NSU-berastagi': ['Berastagi','NSU','town',3.1900,98.5100,6,['mountain','volcanic'],['family','couple','friends'],['volcano','hike','rural','market','spa'],
    'A market town at thirteen hundred metres between two active volcanoes, with a fruit market, hot springs, and a two-hour climb up Sibayak that anyone can do.'],
  'NSU-sinabung': ['Sinabung','NSU','volcano',3.1700,98.3900,6,['volcanic','mountain'],['solo','couple'],['volcano','eruption','viewpoint'],
    'A volcano that woke in 2010 after four hundred years and has erupted repeatedly since, with villages permanently evacuated and an exclusion zone you watch it from.'],
  'NSU-nias': ['Nias','NSU','island',1.1000,97.6000,7,['island','water'],['friends','solo','couple'],['surf','animist','island','remote','beach','crafts'],
    'An island off the west coast with a world-class right-hand point break in the south, megalithic villages with stone jumping rituals in the hills, and its own language.'],
  'NSU-bawomataluo': ['Bawömataluo','NSU','village',0.5800,97.7800,6,['island','rural'],['solo','couple'],['animist','crafts','history','quiet','viewpoint'],
    'A hilltop village on Nias up eighty-eight stone steps, with a chief’s house of enormous ironwood timbers, stone monuments in the street and the two-metre stone jump.'],
  'NSU-parapat': ['Parapat','NSU','town',2.6600,98.9400,4,['water','urban'],['family','couple','solo'],['lake','ferry','quiet'],
    'The mainland town on Toba’s east shore where the Samosir ferry leaves from, which is a transit point with a view rather than a destination.'],
  'NSU-tangkahan': ['Tangkahan','NSU','forest',3.6900,98.0600,5,['forest','water'],['family','couple','solo'],['wildlife','jungle','river','quiet','swim'],
    'A village at the Leuser boundary with a Sumatran elephant patrol unit, where you bathe the working elephants in the river and trek with the rangers rather than ride.'],

  /* ===== WEST SUMATRA & PADANG ===== */
  'WSU-padang': ['Padang','WSU','city',-0.9471,100.4172,6,['urban','water'],['solo','couple','family'],['padang','food','sea','colonial','earthquake'],
    'The provincial capital on the Indian Ocean, and the origin of the food that every Indonesian city has a version of, with a Chinatown and a river mouth of old warehouses.'],
  'WSU-bukittinggi': ['Bukittinggi','WSU','town',-0.3050,100.3700,7,['mountain','rural'],['couple','solo','family'],['colonial','market','war','food','viewpoint','rural'],
    'A hill town at nine hundred and thirty metres between three volcanoes, with a Dutch fort, a clock tower, Japanese tunnels under it and the best market in Sumatra.'],
  'WSU-harau': ['Harau Valley','WSU','canyon',-0.1000,100.6700,7,['canyon','forest','rural'],['couple','friends','solo'],['canyon','waterfall','climb','rice','quiet'],
    'A flat-floored valley of rice fields between hundred-metre sandstone walls with waterfalls coming off them, a climbing scene and a handful of homestays.'],
  'WSU-sianok': ['Sianok Canyon','WSU','canyon',-0.3100,100.3500,6,['canyon','rural'],['couple','family','solo'],['canyon','viewpoint','rice','quiet','hike'],
    'A gorge a hundred metres deep running past Bukittinggi along a fault line, with rice terraces on the floor and a path down from the town into it.'],
  'WSU-maninjau': ['Lake Maninjau','WSU','lake',-0.3200,100.1900,6,['water','volcanic','mountain'],['couple','solo','family'],['lake','swim','quiet','rural','viewpoint'],
    'A caldera lake reached by a road of forty-four numbered hairpins down the crater wall, with fish farms on the water, warm swimming and very few visitors.'],
  'WSU-pagaruyung': ['Pagaruyung','WSU','palace',-0.4600,100.6200,6,['rural','mountain'],['family','couple','solo'],['palace','crafts','history','rural'],
    'A reconstruction of the Minangkabau royal palace, a vast timber building with upswept buffalo-horn gables, burned by lightning in 2007 and rebuilt by 2013.'],
  'WSU-mentawai': ['The Mentawai Islands','WSU','islands',-2.0000,99.6000,7,['island','water','forest'],['friends','solo','couple'],['surf','remote','jungle','animist','expensive','boat'],
    'A chain off the west coast with some of the most consistent reef waves on earth, surfed from boats and camps, and an interior people with tattooing and filed teeth.'],
  'WSU-siberut': ['Siberut','WSU','island',-1.4000,98.9000,5,['island','forest'],['solo','friends'],['animist','jungle','trek','remote','wildlife','permit'],
    'The largest Mentawai island, a UNESCO biosphere reserve, with four endemic primates and clan houses up the rivers reached by boat and several days of walking.'],
  'WSU-padang-panjang': ['Padang Panjang & the valley','WSU','town',-0.4600,100.4000,4,['mountain','rural'],['solo','couple'],['rural','crafts','food','trains'],
    'A small town in the saddle between Singgalang and Merapi at seven hundred metres, with a conservatory of Minangkabau arts and a railway museum.'],
  'WSU-merapi-sumatra': ['Marapi & Singgalang','WSU','volcano',-0.3800,100.4700,5,['volcanic','mountain'],['friends','solo'],['volcano','climb','eruption','viewpoint'],
    'The two volcanoes above the Agam valley, both climbable overnight, with Marapi erupting in 2023 and killing climbers who were on it, so check the status.'],
  'WSU-pariaman': ['Pariaman & the coast','WSU','beach',-0.6300,100.1200,4,['water'],['family','couple'],['beach','sea','festival','seafood'],
    'The coast north of Padang, with island day trips offshore, and a Shia-origin Tabuik festival in the Islamic month of Muharram that ends with floats thrown into the sea.'],
  'WSU-kerinci': ['Kerinci Seblat','WSU','park',-1.6970,101.2640,6,['mountain','forest','volcanic'],['solo','friends','couple'],['unesco','volcano','climb','jungle','wildlife','rafflesia'],
    'The largest park in Sumatra, with the island’s highest volcano at three thousand eight hundred and five metres, a tiger population, and rafflesia in flower on the lower slopes.'],

  /* ===== RIAU & THE ISLANDS ===== */
  'RIA-siak': ['Siak Sri Indrapura','RIA','palace',0.7960,102.0490,5,['urban','water'],['solo','couple','family'],['palace','islam','colonial','history','river','quiet'],
    'The Malay sultanate’s palace of 1889 on the Siak river, built by a German architect in a European style with Malay detail, and furnished with what the sultan imported.'],
  'RIA-pekanbaru': ['Pekanbaru','RIA','city',0.5071,101.4478,3,['urban','water'],['solo'],['islam','food','river'],
    'The oil city on the Siak, which is where the money in this province is, with a large mosque, a long riverfront and little reason to stop.'],
  'RIA-bintan': ['Bintan','RIA','island',1.0600,104.4500,5,['island','water'],['family','couple','friends'],['beach','island','ferry','swim','sea'],
    'A large island an hour by ferry from Singapore, with resorts along the north coast, mangrove tours on the east and a Malay old town at Tanjung Pinang.'],
  'RIA-penyengat': ['Pulau Penyengat','RIA','island',0.9200,104.4200,5,['island','water'],['solo','couple','family'],['islam','history','island','quiet','ferry'],
    'A small island off Tanjung Pinang that was the seat of the Riau-Lingga sultanate, with a yellow mosque of 1832 whose mortar was mixed with egg white.'],
  'RIA-anambas': ['The Anambas Islands','RIA','islands',3.2000,106.2000,5,['island','water'],['couple','friends','solo'],['island','snorkel','reef','remote','quiet','beach'],
    'An archipelago in the South China Sea reached by a long ferry or a small plane, with clear water, intact reef and essentially no tourism infrastructure.'],
  'RIA-rupat': ['Rupat','RIA','beach',1.8000,101.6000,3,['island','water'],['solo','couple'],['beach','quiet','remote','sea'],
    'An island off Dumai with a long empty beach on its north side facing the Malacca Strait, which gets a handful of Indonesian weekenders and nobody else.'],

  /* ===== SOUTH SUMATRA ===== */
  'SSU-palembang': ['Palembang','SSU','city',-2.9761,104.7754,5,['urban','water'],['solo','couple','family'],['history','food','river','islam','bridge'],
    'A city of a million and a half on the Musi, which was the capital of Srivijaya for six hundred years, with a landmark bridge and the best pempek in the country.'],
  'SSU-musi': ['The Musi river','SSU','river',-2.9900,104.7700,5,['water','urban'],['solo','couple','family'],['river','boat','history','night'],
    'The river Palembang is built along, still carrying barges of coal and palm oil, with stilt villages on the banks and boats across it for a few thousand rupiah.'],
  'SSU-pasemah': ['The Pasemah plateau','SSU','site',-4.0200,103.2000,5,['mountain','rural'],['solo','couple'],['animist','history','rural','quiet','coffee'],
    'Megalithic carved boulders on a highland plateau near Pagar Alam, of uncertain date, showing figures riding elephants and buffalo, scattered across coffee gardens.'],
  'SSU-dempo': ['Mount Dempo','SSU','volcano',-4.0300,103.1300,4,['volcanic','mountain','rural'],['friends','solo'],['volcano','climb','coffee','viewpoint'],
    'A volcano at three thousand one hundred and seventy-three metres above Pagar Alam with tea estates on its lower slopes and a crater lake near the top.'],
  'SSU-kemaro': ['Pulau Kemaro','SSU','island',-2.9500,104.8300,4,['water','urban'],['family','couple','solo'],['history','festival','river','quiet'],
    'A small island in the Musi with a Chinese temple on it and a legend about a drowned princess, which fills for the Cap Go Meh festival a fortnight after new year.'],
  'SSU-ranau': ['Lake Ranau','SSU','lake',-4.8600,103.9300,4,['water','volcanic','mountain'],['couple','family','solo'],['lake','spa','quiet','rural','swim'],
    'A caldera lake on the Lampung border with a volcano above it, hot springs on the shore, and a stillness that comes from being a long way from any road worth driving.'],

  /* ===== LAMPUNG ===== */
  'LPG-way-kambas': ['Way Kambas','LPG','park',-4.9200,105.7500,6,['forest','water'],['family','couple','solo'],['wildlife','jungle','birds','river','quiet'],
    'A lowland forest park with a Sumatran elephant conservation centre, a rhinoceros breeding sanctuary that is closed to visitors, and a river you go up at dawn for birds.'],
  'LPG-krui': ['Krui & the west coast','LPG','surf',-5.1800,103.9300,6,['water','forest'],['friends','couple','solo'],['surf','beach','quiet','remote','sea'],
    'A string of reef and point breaks down the southwest coast with a long season, which is the surf destination Indonesia has that is not yet crowded.'],
  'LPG-kiluan': ['Teluk Kiluan','LPG','bay',-5.7500,105.1800,5,['water','island'],['couple','family','friends'],['wildlife','boat','snorkel','quiet','beach'],
    'A bay on the south coast where dolphins come in numbers most mornings, visited from an outrigger, with a lagoon island at the mouth and homestays in the village.'],
  'LPG-bakauheni': ['Bakauheni & the strait','LPG','harbour',-5.8700,105.7500,3,['water'],['solo','family'],['ferry','sea','volcano'],
    'The ferry port for Java, two hours across the Sunda Strait, with Krakatoa out to the west and a constant stream of lorries through it.'],
  'LPG-pahawang': ['Pulau Pahawang','LPG','island',-5.6700,105.2200,5,['island','water'],['family','friends','couple'],['island','snorkel','beach','swim','quiet'],
    'A small island in Lampung Bay with a sandbar that joins two parts of it at low tide, shallow reef for snorkelling, and homestays rather than hotels.'],
  'LPG-lampung-city': ['Bandar Lampung','LPG','city',-5.4500,105.2667,3,['urban','water'],['solo'],['museum','food','sea'],
    'The provincial capital on a bay, with a tsunami monument from 1883 when the Krakatoa wave came ashore here, and the transport connections to everywhere else.'],

  /* ===== BANGKA BELITUNG ===== */
  'BKA-belitung': ['Belitung','BKA','island',-2.8700,107.6200,6,['island','water'],['family','couple','friends'],['beach','island','boat','swim','quiet','film'],
    'An island east of Sumatra with granite boulders the size of houses standing in clear shallow water off white beaches, which a 2008 film made domestically famous.'],
  'BKA-tanjung-tinggi': ['Tanjung Tinggi','BKA','beach',-2.5500,107.6500,6,['water','island'],['family','couple','friends'],['beach','swim','viewpoint','boat'],
    'The beach on Belitung where the boulders are biggest, piled into formations you climb and swim between, with water clear enough to see your feet at chest depth.'],
  'BKA-lengkuas': ['Pulau Lengkuas','BKA','island',-2.5400,107.6200,6,['island','water'],['couple','family','friends'],['island','snorkel','viewpoint','boat','beach'],
    'A tiny island off Belitung with a Dutch iron lighthouse of 1882 you climb for the view, reef on both sides and a boat trip that takes in four islands in a day.'],
  'BKA-bangka': ['Bangka','BKA','island',-2.1200,106.1100,4,['island','water'],['solo','couple','family'],['beach','island','food','quiet','history'],
    'The larger tin island, with a Chinese-Indonesian population that has been there for two hundred years, good beaches on the east and very few visitors.'],
  'BKA-tin-mines': ['The tin workings','BKA','site',-2.1500,106.1300,3,['island','rural'],['solo'],['history','quiet'],
    'The open pits and dredging ponds that both islands have been mined for since the eighteenth century, which is why the interior looks the way it does.'],
  'BKA-manggar': ['Manggar','BKA','town',-2.8800,108.2700,3,['island','water','urban'],['solo','couple'],['coffee','quiet','sea','food'],
    'A town on east Belitung that calls itself the city of a thousand coffee shops, where the local habit is to sit with a glass of kopi for most of the morning.'],

  /* ===== KALIMANTAN ===== */
  'KAL-tanjung-puting': ['Tanjung Puting','KAL','park',-2.7400,111.9400,8,['forest','water'],['couple','family','friends'],['orangutan','jungle','river','boat','wildlife','primates'],
    'A park on the south coast of Borneo visited from a klotok, a wooden houseboat you sleep on deck on, going up the Sekonyer river to orangutan feeding stations.'],
  'KAL-camp-leakey': ['Camp Leakey','KAL','forest',-2.7600,111.9500,7,['forest','water'],['couple','solo','family'],['orangutan','jungle','wildlife','primates','river'],
    'The research station Biruté Galdikas founded in 1971, the longest-running orangutan study anywhere, at the top of the Sekonyer with boardwalks into the forest.'],
  'KAL-mahakam': ['The Mahakam river','KAL','river',-0.5000,116.5000,6,['forest','water'],['solo','couple','friends'],['river','boat','remote','animist','wildlife','jungle'],
    'Nine hundred and eighty kilometres of river into the interior of East Kalimantan, travelled by public longboat, with Dayak villages and freshwater dolphins upstream.'],
  'KAL-derawan': ['The Derawan Islands','KAL','islands',2.2800,118.2400,7,['island','water'],['couple','friends','family'],['diving','snorkel','turtles','island','reef','remote'],
    'An archipelago off northeast Borneo with green turtles nesting on the beaches, a lake of stingless jellyfish on Kakaban and manta cleaning stations at Sangalaki.'],
  'KAL-banjarmasin': ['Banjarmasin','KAL','city',-3.3194,114.5906,5,['urban','water'],['solo','couple','family'],['market','river','boat','islam','food'],
    'A city built on the Barito delta with more canal than road in parts of it, and a floating market at Lok Baintan where the trading is done from canoes at dawn.'],
  'KAL-loksado': ['Loksado','KAL','village',-2.7800,115.4500,5,['mountain','forest','water'],['friends','solo','couple'],['trek','river','animist','quiet','homestay'],
    'A Dayak Meratus area in South Kalimantan with balai longhouses, waterfalls, and a bamboo raft trip down the Amandit river that the villagers built the rafts for.'],
  'KAL-kutai': ['Kutai & Tenggarong','KAL','museum',-0.4000,116.9700,4,['urban','water'],['solo','couple','family'],['palace','history','museum','river'],
    'The seat of the oldest Hindu kingdom in Indonesia, with a 1930s sultan’s palace on the Mahakam now holding the regalia and a large ethnographic collection.'],
  'KAL-pontianak': ['Pontianak','KAL','city',-0.0263,109.3425,4,['urban','water'],['solo','couple'],['river','islam','food','history'],
    'A city sitting exactly on the equator, with a monument marking it and a sultan’s wooden mosque of 1771 at the confluence of two rivers.'],
  'KAL-betung-kerihun': ['Betung Kerihun','KAL','park',0.9000,112.9000,4,['forest','mountain'],['solo','friends'],['jungle','remote','wildlife','permit','river','birds'],
    'Eight thousand square kilometres on the Sarawak border, among the least-visited parks anywhere, reached by river and requiring a permit and a serious plan.'],
  'KAL-balikpapan': ['Balikpapan & the new capital','KAL','city',-1.2654,116.8312,4,['urban','water','forest'],['solo','couple'],['modern','history','sea','wildlife'],
    'The oil city on the east coast, the gateway to the Mahakam, with proboscis monkeys in the mangrove nearby and Nusantara, the new national capital, being built inland.'],

  /* ===== NORTH SULAWESI ===== */
  'NSW-bunaken': ['Bunaken','NSW','park',1.6200,124.7600,8,['island','water'],['couple','friends','solo'],['diving','reef','snorkel','island','park','liveaboard'],
    'A marine park off Manado with walls dropping twelve hundred metres a few metres from the shore, which is why it has been a diving name since the 1980s.'],
  'NSW-lembeh': ['Lembeh Strait','NSW','dive',1.4500,125.2200,8,['water','island'],['couple','friends','solo'],['diving','reef','remote','wildlife'],
    'A strait of black volcanic sand where the diving is not scenery but creatures: mimic octopus, hairy frogfish, flamboyant cuttlefish, and the best muck diving anywhere.'],
  'NSW-tangkoko': ['Tangkoko','NSW','reserve',1.5300,125.1900,7,['forest','water'],['couple','solo','family'],['primates','wildlife','birds','jungle','quiet'],
    'A coastal reserve with spectral tarsiers that come out of their fig tree at dusk, crested black macaques, maleo birds and a volcano behind it.'],
  'NSW-manado': ['Manado','NSW','city',1.4748,124.8421,5,['urban','water'],['solo','couple','family'],['food','seafood','diving','church','sea'],
    'The provincial capital, Christian, with a cuisine that uses chilli at a level the rest of Indonesia finds alarming and ingredients it finds worse.'],
  'NSW-tomohon': ['Tomohon & the market','NSW','town',1.3300,124.8400,5,['mountain','volcanic'],['solo','couple'],['market','volcano','spa','food','rural'],
    'A highland town at seven hundred metres with two volcanoes beside it and a market that sells dog, bat, rat and python alongside the vegetables, openly and without ceremony.'],
  'NSW-mahawu': ['Mount Mahawu & Lokon','NSW','volcano',1.3600,124.8600,5,['volcanic','mountain'],['family','couple','friends'],['volcano','crater','hike','viewpoint'],
    'Two volcanoes above Tomohon: Mahawu has a road almost to the rim and a short climb, Lokon is more active and was erupting as recently as 2015.'],
  'NSW-linow': ['Lake Linow','NSW','lake',1.3000,124.8300,5,['volcanic','water'],['couple','family','solo'],['lake','crater','viewpoint','quiet'],
    'A sulphur lake near Tomohon that changes colour through the day between blue, green and brown depending on the light and the mineral content.'],
  'NSW-siladen': ['Siladen & Manado Tua','NSW','island',1.6300,124.8100,5,['island','water'],['couple','honeymoon','solo'],['island','diving','snorkel','quiet','beach'],
    'Two islands in the Bunaken park, one a quiet white-sand island with a handful of resorts, the other a classic volcanic cone you can climb in three hours.'],
  'NSW-togean': ['The Togean Islands','NSW','islands',-0.4000,122.0000,6,['island','water'],['couple','friends','solo'],['island','snorkel','reef','remote','quiet','homestay'],
    'An archipelago in the Gulf of Tomini with a jellyfish lake, atoll reef and a two-day journey to reach it, which keeps it as quiet as it is.'],

  /* ===== SOUTH SULAWESI & TORAJA ===== */
  'SSW-tana-toraja': ['Tana Toraja','SSW','village',-3.0000,119.8800,9,['mountain','rural'],['couple','solo','family'],['animist','funeral','ceremony','crafts','rural','quiet'],
    'A highland society where the dead are kept at home for months or years until the family can fund a funeral that lasts days and costs more than a house.'],
  'SSW-rantepao': ['Rantepao','SSW','town',-2.9700,119.9000,6,['mountain','rural'],['solo','couple','family'],['market','rural','funeral','food','crafts'],
    'The main Toraja town, the base for everything in the region, with a buffalo and pig market every six days where the animals for the funerals are traded.'],
  'SSW-lemo': ['Lemo & Londa','SSW','tomb',-3.0600,119.8700,7,['mountain','rural'],['couple','solo','family'],['animist','funeral','history','quiet'],
    'Cliff burials with carved wooden tau tau effigies standing in galleries in the rock face, and a cave at Londa stacked with coffins and bones.'],
  'SSW-kete-kesu': ['Kete Kesu','SSW','village',-3.0300,119.8900,7,['mountain','rural'],['family','couple','solo'],['animist','crafts','funeral','carving','rural'],
    'A Toraja village of tongkonan houses with boat-shaped roofs and buffalo horns stacked up the front post, with a hanging-coffin cliff behind it.'],
  'SSW-batutumonga': ['Batutumonga','SSW','viewpoint',-2.9000,119.8600,6,['mountain','rural'],['couple','solo','friends'],['viewpoint','rural','rice','quiet','homestay'],
    'A ridge at thirteen hundred metres on Sesean’s slope with the whole Rantepao valley below, megaliths in a circle, and homestays in tongkonan houses.'],
  'SSW-makassar': ['Makassar','SSW','city',-5.1477,119.4327,6,['urban','water'],['solo','couple','family'],['history','food','seafood','sunset','colonial'],
    'The biggest city in eastern Indonesia, the Bugis and Makassarese port that traded to Australia before Europeans did, with a Dutch fort and a sunset promenade.'],
  'SSW-rotterdam': ['Fort Rotterdam','SSW','fort',-5.1340,119.4060,5,['urban','water'],['solo','couple','family'],['colonial','museum','history','quiet'],
    'A Dutch fort of 1673 built on a Gowanese original in the shape of a turtle, holding a provincial museum and the cell where Diponegoro was imprisoned for twenty-six years.'],
  'SSW-bira': ['Bira','SSW','beach',-5.6100,120.4600,6,['water'],['couple','friends','family'],['beach','diving','swim','boat','quiet'],
    'A white-sand beach at the southeast tip with diving off Selayar, and the boatyards at Tanah Beru nearby where pinisi schooners are still built on the sand.'],
  'SSW-pinisi': ['The pinisi yards','SSW','harbour',-5.5600,120.3900,6,['water'],['solo','couple','family'],['crafts','boat','history','sea'],
    'Tanah Beru and Bonto Bahari, where Bugis shipwrights build two-masted wooden schooners by eye without plans, a UNESCO intangible heritage listing.'],
  'SSW-selayar': ['Selayar & Takabonerate','SSW','islands',-6.5000,120.9000,5,['island','water'],['couple','friends','solo'],['diving','reef','island','remote','snorkel'],
    'An island south of the mainland, and beyond it the third largest atoll in the world, with a marine park that almost nobody dives because of the journey.'],
  'SSW-bantimurung': ['Bantimurung & the karst','SSW','park',-5.0100,119.6800,5,['canyon','forest','water'],['family','couple','solo'],['waterfall','cave','jungle','swim','quiet'],
    'A tower karst park an hour from Makassar with waterfalls, caves, a butterfly population Wallace collected here, and a limestone landscape listed with UNESCO.'],
  'SSW-leang-leang': ['Leang-Leang','SSW','cave',-5.0000,119.6700,6,['canyon','forest'],['solo','couple','family'],['history','cave','animist','quiet'],
    'Caves in the Maros karst holding hand stencils and a painted pig that has been dated to about forty-five thousand years ago, among the oldest figurative art known.'],
  'SSW-sengkang': ['Sengkang & Lake Tempe','SSW','lake',-4.1300,120.0000,4,['water','rural'],['solo','couple'],['lake','birds','crafts','quiet','boat'],
    'A silk-weaving town on a shallow lake that floods and shrinks with the season, with floating houses on it and large numbers of waterbirds.'],
  'SSW-pare-pare': ['Pare-Pare & the coast road','SSW','town',-4.0130,119.6230,3,['urban','water'],['solo'],['sea','food','quiet'],
    'The port halfway up the west coast, where Habibie was born, and the road north from it that is the drive into the Toraja highlands.'],

  /* ===== MALUKU ===== */
  'MAL-banda': ['The Banda Islands','MAL','islands',-4.5800,129.8700,8,['island','water','volcanic'],['couple','solo','friends'],['spice','history','diving','remote','island','colonial'],
    'Ten small islands that were the only source of nutmeg on earth, which Europe fought three wars over and the Dutch traded Manhattan for, now reached by a weekly boat.'],
  'MAL-banda-neira': ['Bandaneira','MAL','town',-4.5250,129.8970,7,['island','water'],['solo','couple','family'],['colonial','spice','history','museum','quiet'],
    'The island town of the Bandas, with two Dutch forts, planters’ mansions, nutmeg groves still worked, and a volcano across the water you can climb before breakfast.'],
  'MAL-gunung-api': ['Gunung Api Banda','MAL','volcano',-4.5230,129.8710,6,['volcanic','island'],['friends','couple','solo'],['volcano','climb','viewpoint','diving','sunrise'],
    'The cone in the middle of the Banda caldera, six hundred and forty metres, climbed in two hours, with a 1988 lava flow on its flank that the coral has recolonised.'],
  'MAL-ambon': ['Ambon','MAL','city',-3.6954,128.1814,5,['urban','water','island'],['solo','couple','family'],['history','war','diving','seafood','church','islam'],
    'The provincial capital on a deep bay, with a war cemetery, a spice history, muck diving in the harbour and a reputation for the best singers in Indonesia.'],
  'MAL-saparua': ['Saparua & the Lease Islands','MAL','islands',-3.5800,128.6600,5,['island','water'],['couple','solo','family'],['island','snorkel','quiet','history','beach'],
    'Three islands east of Ambon with a Dutch fort, clove and nutmeg villages, white beaches and reef, and no tourism to speak of.'],
  'MAL-ora': ['Ora Beach','MAL','beach',-2.9700,129.5300,6,['water','island','forest'],['couple','honeymoon','family'],['beach','snorkel','reef','quiet','remote','swim'],
    'A bay on Seram’s north coast with over-water bungalows and a reef wall a few metres from the steps, backed by the forest of Manusela national park.'],
  'MAL-seram': ['Seram & Manusela','MAL','park',-3.1000,129.5000,5,['forest','mountain'],['solo','friends'],['jungle','birds','trek','remote','wildlife','permit'],
    'The big island north of Ambon, with a park across the middle of it, cockatoos and lories, and a traverse on foot that takes about a week with guides.'],
  'MAL-ternate': ['Ternate & Tidore','MAL','islands',0.7900,127.3800,6,['island','volcanic','water'],['solo','couple','family'],['spice','volcano','history','colonial','islam','island'],
    'Two volcanic cones in north Maluku that were the world’s only source of cloves, each with its own sultanate, three European forts and a volcano you climb.'],

  /* ===== PAPUA & RAJA AMPAT ===== */
  'PAP-raja-ampat': ['Raja Ampat','PAP','islands',-0.5000,130.5000,10,['island','water'],['couple','friends','honeymoon'],['diving','reef','liveaboard','snorkel','remote','expensive','birds'],
    'Fifteen hundred islands off the western tip of New Guinea holding the highest recorded marine biodiversity on earth, with three quarters of all known coral species.'],
  'PAP-wayag': ['Wayag','PAP','islands',-0.1500,130.0300,9,['island','water'],['couple','friends','solo'],['viewpoint','island','snorkel','remote','boat','expensive'],
    'A cluster of mushroom-shaped karst islands in the far north of Raja Ampat, climbed for the view that every photograph of the region is taken from.'],
  'PAP-misool': ['Misool','PAP','island',-2.0000,130.1000,8,['island','water'],['couple','friends','solo'],['diving','reef','remote','liveaboard','manta','quiet'],
    'The southern island group, furthest from anywhere, with soft coral walls, a private marine reserve and the best diving in Raja Ampat by most accounts.'],
  'PAP-arborek': ['Arborek','PAP','village',-0.5600,130.7700,7,['island','water'],['couple','family','solo'],['homestay','snorkel','manta','island','quiet','crafts'],
    'A village island of about two hundred people with a jetty that mantas pass under, homestays run by families, and a weaving cooperative making pandanus hats.'],
  'PAP-piaynemo': ['Piaynemo','PAP','viewpoint',-0.5700,130.2700,8,['island','water'],['couple','family','friends'],['viewpoint','island','snorkel','boat','crowds'],
    'A karst viewpoint up a boardwalk and three hundred steps over a group of small lagoons, which is the accessible version of the Wayag view.'],
  'PAP-kri': ['Kri & Mansuar','PAP','island',-0.5600,130.6900,7,['island','water'],['couple','friends','solo'],['diving','snorkel','reef','homestay','island'],
    'The central islands where most of the homestays and dive resorts are, with Cape Kri offshore, which holds the record for most fish species counted in one dive.'],
  'PAP-baliem': ['The Baliem Valley','PAP','valley',-4.1800,138.8800,8,['mountain','rural'],['solo','couple','friends'],['animist','trek','remote','rural','crafts','permit'],
    'A highland valley at sixteen hundred metres that the outside world did not know existed until an aircraft flew over it in 1938, holding about a hundred thousand Dani people.'],
  'PAP-wamena': ['Wamena','PAP','town',-4.1000,138.9500,6,['mountain','rural'],['solo','couple'],['remote','market','trek','permit','rural'],
    'The only town in the Baliem, reachable only by air, with a market where Dani men in traditional dress trade beside people with mobile phones.'],
  'PAP-dani': ['The Dani villages','PAP','village',-4.0500,138.8500,7,['mountain','rural'],['solo','couple'],['animist','rural','trek','crafts','quiet'],
    'Thatched honai compounds up the valley sides, pig feasts cooked in earth ovens, and smoked ancestral mummies kept in a few villages and shown for a fee.'],
  'PAP-trikora': ['Puncak Trikora & the high valleys','PAP','mountain',-4.2300,138.6900,5,['mountain'],['solo','friends'],['climb','trek','remote','permit','quiet'],
    'The second-highest peak in Indonesia at four thousand seven hundred and fifty metres, approached on foot from the Baliem over several days with a guide.'],
  'PAP-asmat': ['The Asmat','PAP','village',-5.6000,138.1000,6,['forest','water'],['solo'],['animist','carving','remote','river','boat','permit'],
    'A swamp forest region on the south coast reached by boat, whose woodcarving is in museums worldwide, and where Michael Rockefeller disappeared in 1961.'],
  'PAP-cenderawasih': ['Cenderawasih Bay','PAP','bay',-2.5000,134.5000,7,['water','island'],['couple','friends','solo'],['whaleshark','diving','remote','snorkel','reef','expensive'],
    'A bay on the north coast where whale sharks gather under the fishing platforms year round and can be snorkelled with, which almost nowhere else offers reliably.'],
  'PAP-sorong': ['Sorong','PAP','city',-0.8762,131.2558,4,['urban','water'],['solo','couple'],['ferry','boat','seafood','sea'],
    'The port at the western tip and the gateway to Raja Ampat, where the ferry and the liveaboards leave from, and where the permit is bought.'],
  'PAP-biak': ['Biak','PAP','island',-1.1800,136.0800,4,['island','water'],['solo','couple','family'],['war','island','snorkel','history','quiet'],
    'An island off the north coast with a serious 1944 battle history, caves where a Japanese garrison died, and reef on the north side almost nobody dives.'],
};

/* ---------- the registry contract ---------- */
const ID_PLACE_IDS = Object.keys(ID_PLACES).sort((a, b) => {
  const pa = ID_PLACES[a], pb = ID_PLACES[b];
  return (pb[5] - pa[5]) || pa[0].localeCompare(pb[0]);
});

function idPlaceGet(id){
  const p = ID_PLACES[id];
  return p ? { id: id, name: p[0], abbr: p[1], kind: p[2], lat: p[3], lon: p[4],
               prom: p[5], land: p[6], who: p[7], flags: p[8], blurb: p[9],
               country: 'ID' } : null;
}

function idRegionName(code){ return (ID_REGIONS[code] || [])[0] || code; }
function idKindLabel(k){ return ID_KIND[k] || k; }

function idRegionPlaces(code){
  return ID_PLACE_IDS.filter(id => ID_PLACES[id][1] === code);
}

function idKmApart(a, b){
  if (!a || !b) return null;
  const R = 6371, rad = Math.PI / 180;
  const dLat = (b.lat - a.lat) * rad, dLon = (b.lon - a.lon) * rad;
  const s = Math.sin(dLat / 2) ** 2
          + Math.cos(a.lat * rad) * Math.cos(b.lat * rad) * Math.sin(dLon / 2) ** 2;
  return 2 * R * Math.asin(Math.sqrt(s));
}

/* ---------- the monsoon, which is not one monsoon ----------

   The usual rule given for Indonesia is dry from May to September
   and wet from November to March. That is true for Java, Bali and
   most of Sumatra, and wrong for a large part of the country. The
   Moluccas run almost exactly opposite, with their wettest months
   in June and July, because they sit on the far side of the
   monsoon system. Northern Sulawesi is wet most of the year. Raja
   Ampat has its own calendar again, with the roughest water from
   July to September, which is when the diving season pauses.

   Each region therefore carries its own wet months rather than
   inheriting a national figure. This is the single most useful
   thing this file knows.                                         */
const ID_WET = {
  JKT: [11,12,1,2,3],     BAN: [11,12,1,2,3],     WJV: [11,12,1,2,3,4],
  CJV: [11,12,1,2,3],     YOG: [11,12,1,2,3],     EJV: [11,12,1,2,3],
  BLI: [11,12,1,2,3],     LBK: [11,12,1,2,3],     FLO: [12,1,2,3],
  NTT: [12,1,2],          ACE: [9,10,11,12,1],    NSU: [9,10,11,12,1,2,3,4],
  WSU: [10,11,12,1,2,3],  RIA: [10,11,12,1,2,3],  SSU: [11,12,1,2,3],
  LPG: [11,12,1,2,3],     BKA: [11,12,1,2,3],     KAL: [10,11,12,1,2,3,4],
  NSW: [11,12,1,2,3,4],   SSW: [12,1,2,3],        MAL: [5,6,7,8],
  PAP: [12,1,2,3,4]
};

function idWetMonths(p){ return (p && ID_WET[p.abbr]) || null; }

function idIsWetMonth(p, date){
  const w = idWetMonths(p);
  if (!w) return false;
  const m = (date || new Date()).getUTCMonth() + 1;
  return w.indexOf(m) !== -1;
}

/* Maluku and Papua are the two that catch people out, because a
   plan built around the national rule puts them there in the
   wrong half of the year. */
function idIsReverseMonsoon(p){ return !!p && p.abbr === 'MAL'; }

/* ---------- altitude ----------

   Java and Bali are both volcanic, which means a two-hour drive
   inland can be a thousand metres up and ten degrees cooler. The
   Baliem valley and the Toraja and Minangkabau highlands are cool
   all year and cold at night, which nobody expects of the equator. */
const ID_ELEV = {
  JKT: 8,    BAN: 30,   WJV: 750,  CJV: 200,  YOG: 115,  EJV: 90,
  BLI: 100,  LBK: 50,   FLO: 400,  NTT: 200,  ACE: 30,   NSU: 900,
  WSU: 600,  RIA: 20,   SSU: 10,   LPG: 50,   BKA: 20,   KAL: 20,
  NSW: 80,   SSW: 300,  MAL: 20,   PAP: 100
};

function idElevation(p){
  if (!p) return 0;
  const own = {
    'CJV-dieng': 2000,      'EJV-bromo': 2300,       'EJV-penanjakan': 2770,
    'EJV-ijen': 2380,       'EJV-ranu-kumbolo': 2400,'EJV-semeru': 2500,
    'YOG-merapi': 2000,     'YOG-selo': 1600,        'BLI-batur': 1700,
    'BLI-bratan': 1200,     'BLI-munduk': 800,       'BLI-agung': 2000,
    'LBK-rinjani': 2700,    'LBK-segara-anak': 2000, 'LBK-sembalun': 1150,
    'FLO-kelimutu': 1620,   'FLO-bajawa': 1100,      'FLO-ruteng': 1200,
    'SSW-tana-toraja': 900, 'SSW-batutumonga': 1300, 'PAP-baliem': 1600,
    'PAP-wamena': 1550,     'PAP-dani': 1700,        'PAP-trikora': 3000,
    'WSU-bukittinggi': 930, 'WSU-kerinci': 1500,     'ACE-gayo': 1200,
    'NSU-berastagi': 1300,  'WJV-kawah-putih': 2400, 'WJV-tangkuban-perahu': 1830,
    'SSU-dempo': 1000
  };
  if (own[p.id]) return own[p.id];
  return ID_ELEV[p.abbr] || 0;
}

function idIsHighland(p){ return idElevation(p) >= 900; }

/* ---------- which water ---------- */
const ID_SEA = {
  JKT: 'the Java Sea',        BAN: 'the Sunda Strait and the Indian Ocean',
  WJV: 'the Indian Ocean',    CJV: 'the Java Sea',
  YOG: 'the Indian Ocean',    EJV: 'the Indian Ocean and the Bali Strait',
  BLI: 'the Bali Sea and the Indian Ocean',
  LBK: 'the Lombok Strait and the Indian Ocean',
  FLO: 'the Flores and Savu Seas',
  NTT: 'the Savu and Timor Seas',
  ACE: 'the Indian Ocean and the Malacca Strait',
  NSU: 'the Malacca Strait and the Indian Ocean',
  WSU: 'the Indian Ocean',    RIA: 'the Malacca Strait and the South China Sea',
  SSU: 'the Bangka Strait',   LPG: 'the Sunda Strait and the Indian Ocean',
  BKA: 'the Java and South China Seas',
  KAL: 'the Java, Karimata and Sulawesi Seas',
  NSW: 'the Sulawesi and Molucca Seas',
  SSW: 'the Flores Sea and the Makassar Strait',
  MAL: 'the Banda Sea',       PAP: 'the Halmahera and Ceram Seas'
};

function idIsCoastal(p){
  if (!p) return false;
  const inland = {
    'WJV-bandung':1,'WJV-bogor':1,'WJV-tangkuban-perahu':1,'WJV-kawah-putih':1,
    'WJV-ciwidey':1,'WJV-papandayan':1,'WJV-situ-patenggang':1,'WJV-saung-angklung':1,
    'WJV-gunung-padang':1,'CJV-solo':1,'CJV-dieng':1,'CJV-sangiran':1,
    'CJV-gedong-songo':1,'CJV-ambarawa':1,'CJV-sukuh':1,'CJV-rawa-pening':1,
    'YOG-borobudur':1,'YOG-prambanan':1,'YOG-yogyakarta':1,'YOG-kraton':1,
    'YOG-taman-sari':1,'YOG-kotagede':1,'YOG-merapi':1,'YOG-ratu-boko':1,
    'YOG-jomblang':1,'YOG-pindul':1,'YOG-plaosan':1,'YOG-sambisari':1,
    'YOG-malioboro':1,'YOG-selo':1,'YOG-imogiri':1,'YOG-mendut':1,
    'EJV-bromo':1,'EJV-ijen':1,'EJV-madakaripura':1,'EJV-tumpak-sewu':1,
    'EJV-semeru':1,'EJV-ranu-kumbolo':1,'EJV-malang':1,'EJV-batu':1,
    'EJV-trowulan':1,'EJV-penanjakan':1,'EJV-mojokerto':1,
    'BLI-ubud':1,'BLI-tegallalang':1,'BLI-jatiluwih':1,'BLI-besakih':1,
    'BLI-agung':1,'BLI-batur':1,'BLI-tirta-empul':1,'BLI-goa-gajah':1,
    'BLI-munduk':1,'BLI-bratan':1,'BLI-sidemen':1,'BLI-west-bali-park':1,
    'BLI-bali-rice-ritual':1,'BLI-taman-ayun':1,'BLI-kecak':1,'BLI-celuk':1,
    'BLI-bali-aga':1,'BLI-sekumpul':1,'BLI-bali-swing':1,'BLI-nyepi':1,
    'LBK-rinjani':1,'LBK-segara-anak':1,'LBK-tiu-kelep':1,'LBK-sembalun':1,
    'LBK-sasak':1,'LBK-mataram':1,'FLO-kelimutu':1,'FLO-moni':1,
    'FLO-bajawa':1,'FLO-cancar':1,'FLO-ruteng':1,'FLO-liang-bua':1,
    'NTT-ratenggaro':0,'NTT-pasola':1,'NTT-timor-tengah':1,
    'ACE-gayo':1,'ACE-ketambe':1,'NSU-lake-toba':1,'NSU-samosir':1,
    'NSU-tomok':1,'NSU-tuk-tuk':1,'NSU-sipiso-piso':1,'NSU-bukit-lawang':1,
    'NSU-leuser':1,'NSU-medan':1,'NSU-berastagi':1,'NSU-sinabung':1,
    'NSU-bawomataluo':1,'NSU-parapat':1,'NSU-tangkahan':1,
    'WSU-bukittinggi':1,'WSU-harau':1,'WSU-sianok':1,'WSU-maninjau':1,
    'WSU-pagaruyung':1,'WSU-padang-panjang':1,'WSU-merapi-sumatra':1,
    'WSU-kerinci':1,'WSU-siberut':0,
    'RIA-pekanbaru':1,'SSU-pasemah':1,'SSU-dempo':1,'SSU-ranau':1,
    'LPG-way-kambas':1,'LPG-lampung-city':0,'BKA-tin-mines':1,
    'KAL-mahakam':1,'KAL-loksado':1,'KAL-kutai':1,'KAL-pontianak':1,
    'KAL-betung-kerihun':1,'KAL-camp-leakey':1,
    'NSW-tomohon':1,'NSW-mahawu':1,'NSW-linow':1,
    'SSW-tana-toraja':1,'SSW-rantepao':1,'SSW-lemo':1,'SSW-kete-kesu':1,
    'SSW-batutumonga':1,'SSW-bantimurung':1,'SSW-leang-leang':1,
    'SSW-sengkang':1,'MAL-seram':1,
    'PAP-baliem':1,'PAP-wamena':1,'PAP-dani':1,'PAP-trikora':1
  };
  if (inland[p.id]) return false;
  const water = ['water','island','beach'];
  return (p.land || []).some(l => water.indexOf(l) !== -1)
      || ['beach','bay','island','islands','reef','harbour','strait','dive','surf','mangrove'].indexOf(p.kind) !== -1;
}

function idSeaOf(p){ return (p && ID_SEA[p.abbr]) || null; }

/* ---------- volcanoes ----------

   Indonesia has about a hundred and thirty active volcanoes, more
   than anywhere, and several of the ones in this atlas are on a
   raised alert level in any given year. The alert runs one to
   four and the climbs close at three, usually at short notice, so
   this is checked rather than assumed.                           */
function idIsVolcano(p){
  if (!p) return false;
  return ['volcano','crater','caldera'].indexOf(p.kind) !== -1
      || (p.flags || []).indexOf('volcano') !== -1;
}

function idIsEruptive(p){
  return !!p && (p.flags || []).indexOf('eruption') !== -1;
}

/* ---------- the equator ----------

   Sumatra, Borneo and Sulawesi straddle it, so the day is twelve
   hours long in every month and sunrise and sunset barely move all
   year. There is no long evening anywhere in Indonesia.          */
function idIsEquatorial(p){ return !!p && Math.abs(p.lat) < 3; }

/* ---------- getting there ---------- */
function idIsRemote(p){
  if (!p) return false;
  return (p.flags || []).indexOf('remote') !== -1
      || (p.flags || []).indexOf('permit') !== -1;
}

/* ---------- malaria ----------

   Java and Bali are effectively clear. The risk is real in Papua,
   parts of Kalimantan, the eastern islands and the Moluccas, and
   the advice for those is different from the advice for a fortnight
   in Ubud.                                                        */
const ID_MALARIA = { PAP: 1, MAL: 1, KAL: 1, NTT: 1, FLO: 1, SSW: 0, NSW: 0 };
function idIsMalarial(p){
  if (!p) return false;
  return !!ID_MALARIA[p.abbr] || (p.flags || []).indexOf('malaria') !== -1;
}

/* ---------- diving seasons ----------

   The two big dive regions run on opposite calendars, which is the
   thing to get right. Raja Ampat is at its best from October to
   April and its roughest from July to September; Komodo is the
   other way round, best from April to November with the manta
   aggregations strongest in the middle of that.                   */
function idDiveSeason(p){
  if (!p) return null;
  if (p.abbr === 'PAP') return { best: [10,11,12,1,2,3,4], worst: [7,8,9],
    note: 'Raja Ampat dives best from October to April. July to September brings wind and swell and most liveaboards move elsewhere.' };
  if (p.abbr === 'FLO') return { best: [4,5,6,7,8,9,10,11], worst: [1,2],
    note: 'Komodo dives from April to November, with the manta season strongest from about July, and January and February largely closed by weather.' };
  if (p.abbr === 'MAL') return { best: [9,10,11,12,1,2,3,4], worst: [6,7],
    note: 'Banda and Ambon dive from September to April, which is the dry half of the year here and the opposite of Java’s.' };
  if (p.abbr === 'NSW') return { best: [3,4,5,6,7,8,9,10], worst: [1,2],
    note: 'Bunaken and Lembeh are divable all year, with the best visibility from March to October.' };
  if ((p.flags || []).indexOf('diving') === -1) return null;
  return { best: [5,6,7,8,9], worst: [1,2],
    note: 'Best in the dry months, with the water clearest once the rivers have stopped running brown.' };
}

/* ---------- temples ----------

   Balinese temples ask for a sarong and sash, provided at the
   gate, and close to visitors during a ceremony, which happens
   often and without notice. Menstruating women are asked not to
   enter, which is posted at the entrance to most of them.        */
function idIsTemple(p){
  if (!p) return false;
  return ['temple','mosque','site','tomb'].indexOf(p.kind) !== -1
      || (p.flags || []).indexOf('temple') !== -1
      || (p.flags || []).indexOf('candi') !== -1;
}

/* The shared place-page layout asks every country the same
   question under the same name, so this is the alias it looks
   for. idIsCoastal is the implementation; this is the contract. */
function idMaybeCoastal(p){ return idIsCoastal(p); }
