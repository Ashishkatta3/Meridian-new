/* ===========================================================
   VIETNAM — regions and places

   Same packed-array shape as everything else in the atlas:

     id -> [ name, region, kind, lat, lon, prominence, land[], who[], flags[], blurb ]

   Its own namespace (VN_PLACES / vnPlaceGet), registered with
   core/atlas.js.

   Vietnam is seventeen hundred kilometres from end to end and
   about fifty wide in the middle, which is the single fact that
   shapes travelling in it. The fourteen regions here run down
   that length in order, because that is how almost everyone
   moves through the country, north to south or south to north.

   The weather does not run in order, though. The north has a
   real winter and a summer monsoon; the centre gets its rain in
   October and November, months after the north has had its; and
   the south has only a wet season and a dry one. There is no
   month when it is good everywhere, and the live panel says so.

   Region codes are three letters and avoid every code already
   taken by the other countries in the atlas.

   The vocabulary is Vietnam's own. A pho is the beef noodle
   soup and a bun cha the grilled pork one, and the difference
   matters north to south. A nha tho is a church, a chua a
   Buddhist pagoda and a den a temple to a person rather than a
   Buddha. Pho in a street name means street. Vinh is a bay, dao
   an island, nui a mountain and hang a cave, so Hang Son Doong
   is already telling you it is a cave.
   =========================================================== */

/* ---------- what a place IS, Vietnamese edition ---------- */
const VN_KIND = {
  city:      'City',
  town:      'Town',
  village:   'Village',
  quarter:   'City quarter',
  market:    'Market',
  pagoda:    'Pagoda',
  temple:    'Temple',
  church:    'Church',
  citadel:   'Citadel',
  tomb:      'Imperial tomb',
  ruin:      'Ruins',
  museum:    'Museum',
  memorial:  'Memorial',
  tunnel:    'Tunnels',
  cave:      'Cave',
  mountain:  'Mountain',
  pass:      'Mountain pass',
  park:      'National park',
  falls:     'Waterfall',
  river:     'River',
  lake:      'Lake',
  bay:       'Bay',
  island:    'Island',
  beach:     'Beach',
  dunes:     'Sand dunes',
  terraces:  'Rice terraces',
  delta:     'Delta',
  mangrove:  'Mangrove',
  spring:    'Hot spring',
  bridge:    'Bridge',
  border:    'Border crossing',
  plantation:'Plantation',
  viewpoint: 'Viewpoint'
};

/* ---------- what a place is known FOR ---------- */
const VN_FLAG = {
  unesco:    ['UNESCO',           'On the World Heritage list'],
  history:   ['History',          'Something happened here'],
  war:       ['Wartime',          'The war, and what it left'],
  french:    ['Colonial',         'Built under the French, and it shows'],
  imperial:  ['Imperial',         'Built by or for the Nguyen court'],
  cham:      ['Cham',             'The Hindu kingdom that was here first'],
  pagoda:    ['Pagoda',           'A working pagoda, not a monument'],
  museum:    ['Museum',           'A collection worth the trip'],
  art:       ['Art',              'A collection worth the trip'],
  market:    ['Market',           'A working market, not a souvenir street'],
  nightmarket:['Night market',    'The town changes after dark'],
  floating:  ['Floating market',  'Trade done from boats, early'],
  food:      ['Food town',        'A reason to come on its own'],
  streetfood:['Street food',      'Eaten on a plastic stool, and better for it'],
  coffee:    ['Coffee',           'Grown or roasted, and taken seriously'],
  nightlife: ['Nightlife',        'Still going at two in the morning'],
  beach:     ['Beach',            'Sand worth the journey'],
  swim:      ['Swimming',         'Water you will actually get into'],
  diving:    ['Diving',           'Worth bringing a certificate for'],
  snorkel:   ['Snorkelling',      'Reef you can reach from the sand'],
  reef:      ['Reef',             'Coral close enough to reach'],
  boat:      ['By boat',          'Reached on the water, or best seen from it'],
  kayak:     ['Kayaking',         'Caves, lagoons and limestone'],
  cave:      ['Caves',            'Limestone, and a long way in'],
  limestone: ['Karst',            'The towers that make the postcards'],
  trek:      ['Trekking',         'Days on foot, not an afternoon'],
  hike:      ['Hiking',           'A walk with a view at the end'],
  motorbike: ['Riding country',   'The road is the reason'],
  terraces:  ['Rice terraces',    'The colour changes with the month'],
  rice:      ['Rice country',     'Paddy, and the work in it'],
  hilltribe: ['Hill communities', 'Hmong, Dao, Tay and Thai villages'],
  wildlife:  ['Wildlife',         'Animals you came to see'],
  birds:     ['Birdwatching',     'Worth carrying the binoculars'],
  primates:  ['Primates',         'Langurs and gibbons, with patience'],
  waterfall: ['Waterfall',        'Worth the walk in'],
  viewpoint: ['Viewpoint',        'The reason people climb the hill'],
  sunset:    ['Sunset',           'People stop and watch it'],
  quiet:     ['Quiet',            'Still has empty mornings'],
  crowds:    ['Busy',             'Go early or go off season'],
  crafts:    ['Crafts',           'Makers you can watch at the bench'],
  silk:      ['Silk',             'Woven here, and still on the loom'],
  lanterns:  ['Lanterns',         'The town is lit by them'],
  tailors:   ['Tailoring',        'Made to measure, and quickly'],
  trains:    ['By rail',          'The train is the better way in'],
  border:    ['Border',           'A frontier, and the trade that comes with it'],
  island:    ['Island hopping',   'The boat is half the point'],
  dunes:     ['Dunes',            'Sand, and the wind that moves it'],
  festival:  ['Festival',         'Worth timing a trip around'],
  cablecar:  ['Cable car',        'The way up, and a view on the way'],
  spa:       ['Hot springs',      'Hot water, and somewhere to sit in it'],
  mangrove:  ['Mangrove',         'Tidal forest you go into by boat'],
  jungle:    ['Jungle',           'Proper rainforest, and the noise of it'],
  typhoon:   ['Typhoon season',   'Months when the storms decide the day'],
  camping:   ['Camping',          'Worth sleeping outside for'],
  river:     ['Riverside',        'The river is the reason'],
  ruins:     ['Ruins',            'A place that stopped and was left'],
  elephants: ['Elephants',        'Sanctuaries that do not ride them'],
  backpacker:['Backpacker',       'Cheap beds and a long memory of them']
};

/* ---------- the fourteen regions, north to south ---------- */
const VN_REGIONS = {
  HAN: ['Hanoi', 'Hà Nội', 'urban',
    'A thousand years old and still arranged around its lakes, with thirty-six guild streets in the old quarter, French avenues south of them and the best street food in the country on the pavement.'],
  HAG: ['Ha Giang & the far north', 'Hà Giang', 'mountain',
    'The last province before China, with a loop road over limestone passes that is the finest motorbike route in Southeast Asia and almost no package tourism.'],
  HAL: ['Ha Long & the northeast', 'Hạ Long', 'island',
    'Nearly two thousand limestone islands standing out of a shallow green bay, with Cat Ba and the quieter Lan Ha behind them and Bai Tu Long further out.'],
  SAP: ['Sapa & the northwest', 'Sa Pa', 'mountain',
    'Rice terraces climbing a thousand metres up the Muong Hoa valley under the highest mountain in Indochina, with Hmong and Dao villages along them.'],
  NBI: ['Ninh Binh & the Red River delta', 'Ninh Bình', 'water',
    'Limestone towers standing in flooded paddy, rowed through on sampans and crossed by caves, with the tenth-century capital of Hoa Lu among them.'],
  QBI: ['Quang Binh & Phong Nha', 'Quảng Bình', 'forest',
    'The largest caves on earth under a park of karst and jungle, with Son Doong big enough to hold a city block and Paradise Cave open to anyone.'],
  HUE: ['Hue & the old imperial centre', 'Huế', 'historic',
    'The Nguyen capital on the Perfume River, with a walled citadel, seven imperial tombs scattered up the valley and the most formal food in Vietnam.'],
  DNG: ['Da Nang & Hoi An', 'Đà Nẵng', 'beach',
    'A beach city with marble mountains behind it, the Hai Van pass to the north, and thirty kilometres south an old trading port lit entirely by lanterns.'],
  QNH: ['Quy Nhon & the south central coast', 'Quy Nhơn', 'beach',
    'The stretch almost everyone skips, with Cham towers on the hills, long empty beaches and a working fishing city that has not been rebuilt for visitors.'],
  NTR: ['Nha Trang & the Khanh Hoa coast', 'Nha Trang', 'beach',
    'Six kilometres of city beach with islands offshore, mud baths in the hills, and the quieter bays of Ninh Van and Doc Let either side of it.'],
  DAL: ['Da Lat & the central highlands', 'Đà Lạt', 'mountain',
    'A hill station at 1,500 metres built by the French to escape the heat, surrounded by coffee, pine forest and waterfalls, with the Easy Rider roads radiating out.'],
  SGN: ['Ho Chi Minh City', 'Thành phố Hồ Chí Minh', 'urban',
    'Still Saigon to most people who live there, nine million of them, with the war museums, the colonial core, Cho Lon and a rooftop bar scene that does not stop.'],
  MEK: ['The Mekong delta', 'Đồng bằng sông Cửu Long', 'water',
    'The river splitting into nine mouths across the flattest, wettest, most fertile land in the country, where the roads matter less than the channels.'],
  PQC: ['Phu Quoc & the southern islands', 'Phú Quốc', 'island',
    'The big island off the Cambodian coast with the best beaches in Vietnam, and Con Dao further out in the South China Sea, which has the best diving and the darkest history.']
};

/* ---------- the places, north to south ---------- */
const VN_PLACES = {

  /* ===== HANOI ===== */
  'HAN-old-quarter': ['The Old Quarter','HAN','quarter',21.0345,105.8510,10,['urban'],['solo','couple','friends'],['streetfood','market','history','crowds'],
    'Thirty-six streets each named for the guild that worked it, so that Hang Bac still sells silver and Hang Ma still sells paper, laid out before the French arrived and never straightened since.'],
  'HAN-hoan-kiem': ['Hoan Kiem Lake','HAN','lake',21.0287,105.8524,9,['urban','water'],['family','couple','solo'],['quiet','history','sunset','pagoda'],
    'The lake the city turns around, with a red bridge to an island temple, closed to traffic at weekends, and full of people exercising before six in the morning.'],
  'HAN-temple-of-literature': ['The Temple of Literature','HAN','temple',21.0286,105.8355,8,['urban'],['family','couple','solo'],['history','pagoda','quiet'],
    'Vietnam’s first university, founded in 1070, with the names of thirteen hundred doctoral graduates cut into stone stelae carried on the backs of tortoises.'],
  'HAN-ho-chi-minh-mausoleum': ['The Ho Chi Minh Mausoleum','HAN','memorial',21.0366,105.8347,8,['urban'],['family','solo','group'],['history','war','crowds'],
    'The embalmed body of a man who asked to be cremated, lying in a granite block guarded in white, with his stilt house and the one-pillar pagoda behind it.'],
  'HAN-train-street': ['Train Street','HAN','quarter',21.0254,105.8411,7,['urban'],['friends','couple','solo'],['trains','crowds','coffee'],
    'A residential lane with a live railway down the middle, where cafes set stools between the rails and pull them in twice a day for the Hanoi to Haiphong train.'],
  'HAN-west-lake': ['West Lake','HAN','lake',21.0570,105.8200,7,['urban','water'],['couple','family','solo'],['quiet','pagoda','sunset','food'],
    'Five times the size of Hoan Kiem and where most of the city’s expatriates live, with the oldest pagoda in Hanoi on a causeway out into it.'],
  'HAN-womens-museum': ['The Vietnamese Women’s Museum','HAN','museum',21.0238,105.8551,7,['urban'],['solo','couple','family'],['museum','history','war'],
    'The best museum in the city and the least visited of the big ones, covering marriage custom, street vending and the women who ran supplies down the Ho Chi Minh trail.'],
  'HAN-ethnology-museum': ['The Museum of Ethnology','HAN','museum',21.0407,105.7983,8,['urban'],['family','solo','couple'],['museum','hilltribe','crafts','history'],
    'Fifty-four ethnic groups explained properly, with full-size houses rebuilt in the grounds by the communities who build them, including a Bahnar roof fifteen metres high.'],
  'HAN-hoa-lo': ['Hoa Lo Prison','HAN','museum',21.0254,105.8467,7,['urban'],['solo','couple'],['history','war','museum'],
    'The French colonial prison the Americans later called the Hanoi Hilton, with a guillotine still in place and an exhibition that is frank about one era and not the other.'],
  'HAN-bun-cha': ['The bun cha lanes','HAN','market',21.0300,105.8480,7,['urban'],['friends','solo','couple'],['streetfood','food'],
    'Grilled pork patties in a bowl of sweet fish-sauce broth with cold noodles alongside, eaten at lunchtime only, from places that sell nothing else.'],
  'HAN-egg-coffee': ['Egg coffee','HAN','quarter',21.0330,105.8520,7,['urban'],['couple','solo','friends'],['coffee','food','quiet'],
    'Invented in 1946 when milk was short: egg yolk whipped with condensed milk into a custard and floated on black coffee, served in a bowl of hot water.'],
  'HAN-long-bien-bridge': ['Long Bien Bridge','HAN','bridge',21.0444,105.8600,6,['urban','water'],['solo','couple'],['history','french','sunset','trains'],
    'An Eiffel-designed cantilever of 1902 across the Red River, bombed repeatedly and patched with mismatched spans, still carrying trains, bicycles and a market underneath.'],
  'HAN-french-quarter': ['The French Quarter','HAN','quarter',21.0245,105.8575,7,['urban'],['couple','solo'],['french','history','art'],
    'Villas, the opera house and the tree-lined avenues south of the lake, built between 1888 and 1954 and now the most expensive address in the city.'],
  'HAN-water-puppets': ['The water puppet theatre','HAN','museum',21.0298,105.8546,7,['urban'],['family','couple','group'],['history','crafts','art'],
    'A delta village art performed in a waist-deep pool, where the puppeteers stand behind a screen and work the rods underwater, with a live pit orchestra.'],
  'HAN-dong-xuan': ['Dong Xuan Market','HAN','market',21.0383,105.8497,6,['urban'],['solo','friends','family'],['market','crowds','food'],
    'The city’s wholesale market in a three-storey French hall, which is where the old quarter shops actually buy their stock, with a food lane behind it.'],
  'HAN-bat-trang': ['Bat Trang','HAN','village',20.9800,105.9100,6,['rural','water'],['family','couple','solo'],['crafts','quiet','market'],
    'A ceramics village on the Red River that has been firing for six hundred years, where you can watch the wheels and throw a pot badly yourself.'],
  'HAN-duong-lam': ['Duong Lam','HAN','village',21.1333,105.4167,7,['rural'],['couple','solo','family'],['history','quiet','rice','crafts'],
    'An intact village of laterite-walled houses an hour west, some of them four hundred years old and still lived in, with soy sauce fermenting in jars in the yards.'],
  'HAN-perfume-pagoda': ['The Perfume Pagoda','HAN','pagoda',20.6167,105.7500,7,['mountain','water','forest'],['family','couple','group'],['pagoda','boat','festival','hike'],
    'A complex of shrines in a limestone massif reached by rowboat up the Yen stream and then a climb, which fills with a million pilgrims in the first three months of the lunar year.'],

  /* ===== HA GIANG & THE FAR NORTH ===== */
  'HAG-ha-giang-loop': ['The Ha Giang Loop','HAG','pass',23.0500,105.0000,10,['mountain'],['friends','solo','couple'],['motorbike','viewpoint','hilltribe','quiet'],
    'Three hundred and fifty kilometres over four days through limestone the colour of bone, with passes at fifteen hundred metres and villages that see a handful of outsiders a week.'],
  'HAG-ma-pi-leng': ['Ma Pi Leng Pass','HAG','pass',23.2667,105.3500,9,['mountain','water'],['friends','couple','solo'],['viewpoint','motorbike','quiet'],
    'The high point of the loop, where the road is cut into a cliff above the Nho Que river running in a gorge eight hundred metres below.'],
  'HAG-nho-que': ['The Nho Que river','HAG','river',23.2500,105.3667,8,['water','mountain'],['couple','friends','solo'],['boat','quiet','viewpoint'],
    'Jade-green water in the deepest gorge in Southeast Asia, run by small boat from a landing at the bottom of a very steep track off the pass.'],
  'HAG-dong-van': ['Dong Van','HAG','town',23.2772,105.3622,8,['mountain'],['solo','couple','friends'],['market','hilltribe','quiet','border'],
    'The old stone town on the plateau, with a Sunday market that draws Hmong, Tay and Lolo from the surrounding valleys in full dress.'],
  'HAG-lung-cu': ['Lung Cu flag tower','HAG','viewpoint',23.3667,105.3167,7,['mountain'],['solo','friends','couple'],['border','viewpoint','history'],
    'The northernmost point of Vietnam, a tower on a conical hill with a flag the size of a tennis court and China on three sides of the view.'],
  'HAG-meo-vac': ['Meo Vac','HAG','town',23.1500,105.4167,7,['mountain'],['solo','couple'],['market','hilltribe','quiet'],
    'A small town in a bowl of karst at the far end of the pass, whose Sunday livestock market is the real thing and starts before dawn.'],
  'HAG-hoang-su-phi': ['Hoang Su Phi','HAG','terraces',22.7333,104.6833,8,['mountain','rural'],['couple','solo','friends'],['terraces','trek','hilltribe','quiet'],
    'Terraces as fine as Sapa’s on a mountainside with almost nobody on it, best in late September when the rice is gold and before it is cut.'],
  'HAG-du-gia': ['Du Gia','HAG','village',22.8833,105.2500,7,['mountain','water'],['friends','solo','couple'],['quiet','waterfall','hilltribe','swim'],
    'A valley village on the quieter arm of the loop with a waterfall to swim in, homestays on the floor and no mobile signal to speak of.'],

  /* ===== HA LONG & THE NORTHEAST ===== */
  'HAL-ha-long-bay': ['Ha Long Bay','HAL','bay',20.9101,107.1839,10,['water','island'],['couple','family','honeymoon'],['unesco','limestone','boat','crowds'],
    'Nineteen hundred limestone islands in a shallow bay, drowned karst of the same kind as Guilin, and the single image most people carry of Vietnam.'],
  'HAL-lan-ha-bay': ['Lan Ha Bay','HAL','bay',20.7500,107.0833,9,['water','island'],['couple','friends','honeymoon'],['limestone','kayak','quiet','swim'],
    'The southern extension of the same drowned karst, in Cat Ba’s jurisdiction rather than Ha Long’s, with a fraction of the boats and beaches you can actually land on.'],
  'HAL-bai-tu-long': ['Bai Tu Long Bay','HAL','bay',21.0667,107.5000,8,['water','island'],['couple','solo','family'],['limestone','quiet','boat','kayak'],
    'The least visited third of the bay system, further northeast, where overnight boats are fewer and the islands are bigger and more wooded.'],
  'HAL-cat-ba': ['Cat Ba Island','HAL','island',20.7833,107.0500,8,['island','forest','beach'],['friends','couple','family'],['hike','beach','boat','jungle'],
    'The largest island in the bay, half of it national park, with the world’s last sixty golden-headed langurs on cliffs that climbers also use.'],
  'HAL-cat-ba-national-park': ['Cat Ba National Park','HAL','park',20.8000,106.9833,7,['forest','mountain'],['solo','couple','friends'],['hike','primates','jungle','wildlife'],
    'Limestone forest with a hard ridge walk to Ngu Lam peak and, with luck and a guide, a sight of the langurs that exist nowhere else on earth.'],
  'HAL-sung-sot': ['Sung Sot Cave','HAL','cave',20.8500,107.1000,7,['island','water'],['family','couple','group'],['cave','limestone','crowds','boat'],
    'The largest show cave in the bay, two chambers and a path through them, which every day boat stops at, so go on the first or the last tour.'],
  'HAL-ninh-binh-coast': ['Haiphong','HAL','city',20.8449,106.6881,5,['urban','water'],['solo','family'],['french','food','trains'],
    'The port city most people pass through for the ferry, with a surviving French core, good seafood and a flame-tree festival in May.'],
  'HAL-ba-be': ['Ba Be Lake','HAL','lake',22.4000,105.6167,7,['water','forest','mountain'],['couple','family','solo'],['boat','quiet','hilltribe','jungle'],
    'The largest natural lake in Vietnam, in forested limestone four hours north, with Tay stilt-house homestays and almost no foreign visitors.'],
  'HAL-bac-son': ['Bac Son valley','HAL','terraces',21.9000,106.3167,7,['mountain','rural'],['couple','solo'],['terraces','viewpoint','rice','quiet'],
    'A flat-bottomed valley of paddy ringed by limestone, photographed from a hill above it, gold in late July and again in November.'],
  'HAL-mong-cai': ['Mong Cai','HAL','border',21.5167,107.9667,4,['urban','water'],['solo'],['border','market','quiet'],
    'The Chinese frontier town at the far corner of the country, which is a trade crossing first and a destination a long way second.'],

  /* ===== SAPA & THE NORTHWEST ===== */
  'SAP-sapa': ['Sapa','SAP','town',22.3364,103.8440,9,['mountain'],['couple','friends','family'],['terraces','trek','hilltribe','crowds'],
    'A French hill station at 1,600 metres that has been built up hard, and is still the gateway to the finest rice terraces in the country.'],
  'SAP-muong-hoa': ['The Muong Hoa valley','SAP','terraces',22.3133,103.8597,9,['mountain','rural'],['couple','friends','solo'],['terraces','trek','hilltribe','rice'],
    'The valley below Sapa, terraced from the river to the ridgeline, walked between Hmong and Dao villages on paths rather than the road.'],
  'SAP-fansipan': ['Fansipan','SAP','mountain',22.3031,103.7753,8,['mountain'],['friends','couple','solo'],['hike','cablecar','viewpoint'],
    'The highest point in Indochina at 3,143 metres, two hard days on foot or fifteen minutes in the longest non-stop cable car ever built.'],
  'SAP-ta-van': ['Ta Van','SAP','village',22.3000,103.8833,8,['mountain','rural'],['couple','solo','family'],['hilltribe','terraces','quiet','trek'],
    'A Giay and Dao village an hour’s walk down the valley, where most of the good homestays are, and where Sapa’s noise does not reach.'],
  'SAP-cat-cat': ['Cat Cat','SAP','village',22.3267,103.8333,6,['mountain'],['family','group'],['hilltribe','waterfall','crowds','crafts'],
    'The nearest Hmong village to Sapa and consequently the most developed, with a waterfall, a ticket booth and a lot of staged weaving.'],
  'SAP-bac-ha': ['Bac Ha','SAP','town',22.5333,104.2833,8,['mountain','rural'],['couple','solo','friends'],['market','hilltribe','quiet'],
    'Three hours east of Sapa for a Sunday market where the Flower Hmong come down in skirts of layered pink and orange, and the trade is in buffalo and horses.'],
  'SAP-y-ty': ['Y Ty','SAP','village',22.6333,103.6333,8,['mountain','rural'],['solo','couple','friends'],['terraces','quiet','hilltribe','viewpoint'],
    'On the Chinese border at 2,000 metres, with terraces as good as the Muong Hoa’s, a Ha Nhi community and a cloud sea most winter mornings.'],
  'SAP-mu-cang-chai': ['Mu Cang Chai','SAP','terraces',21.8500,104.1167,9,['mountain','rural'],['couple','friends','solo'],['terraces','motorbike','rice','viewpoint'],
    'The most dramatic terraces in Vietnam, stacked up slopes of forty degrees on the road between Sapa and Hanoi, gold for about three weeks in late September.'],
  'SAP-khau-pha': ['Khau Pha Pass','SAP','pass',21.7667,104.2167,7,['mountain'],['friends','couple','solo'],['motorbike','viewpoint','terraces'],
    'Thirty kilometres of switchback above the Mu Cang Chai terraces, one of the four great northern passes and the one people paraglide off in September.'],
  'SAP-mai-chau': ['Mai Chau','SAP','village',20.6667,105.0833,7,['mountain','rural'],['family','couple','solo'],['rice','quiet','hilltribe','trek'],
    'A flat green valley of White Thai stilt houses three hours from Hanoi, cycled rather than trekked, and the easiest introduction to the northwest.'],

  /* ===== NINH BINH & THE RED RIVER DELTA ===== */
  'NBI-trang-an': ['Trang An','NBI','bay',20.2500,105.8833,9,['water','rural'],['couple','family','solo'],['unesco','limestone','boat','quiet'],
    'Limestone towers standing in flooded paddy, rowed through on a sampan by a woman using her feet on the oars, passing through nine water caves on the long route.'],
  'NBI-tam-coc': ['Tam Coc','NBI','bay',20.2167,105.9333,8,['water','rural'],['couple','family','friends'],['limestone','boat','rice','crowds'],
    'The older and busier of the two rowing routes, three caves on the Ngo Dong river, best in late May and early June when the paddy either side is gold.'],
  'NBI-mua-cave': ['Mua Cave','NBI','viewpoint',20.2342,105.9397,8,['mountain','rural'],['friends','couple','solo'],['viewpoint','hike','limestone','rice'],
    'Five hundred steps up a limestone tower to a dragon on the summit and the best view in the province, over the whole of Tam Coc laid out below.'],
  'NBI-bai-dinh': ['Bai Dinh Pagoda','NBI','pagoda',20.2667,105.8667,7,['rural','mountain'],['family','group','solo'],['pagoda','crowds','history'],
    'The largest Buddhist complex in Vietnam, finished in 2010 on a vast scale, with a corridor of five hundred stone arhats running five hundred metres up the hill.'],
  'NBI-hoa-lu': ['Hoa Lu','NBI','citadel',20.2833,105.9000,7,['rural'],['couple','solo','family'],['history','quiet','pagoda'],
    'The capital of Vietnam for forty-two years from 968, before the court moved to Hanoi, with two temples to the dynasties that ruled from here and very little else.'],
  'NBI-cuc-phuong': ['Cuc Phuong National Park','NBI','park',20.2500,105.6167,8,['forest','mountain'],['family','couple','solo'],['primates','wildlife','jungle','hike'],
    'The oldest national park in the country, with a primate rescue centre holding fifteen species of langur and loris, and a thousand-year-old tree at the end of a long walk.'],
  'NBI-van-long': ['Van Long','NBI','lake',20.3333,105.8667,7,['water','rural'],['couple','solo','family'],['boat','birds','primates','quiet'],
    'A wetland reserve of still water under limestone, rowed in silence, holding the largest population of Delacour’s langur left anywhere.'],
  'NBI-phat-diem': ['Phat Diem Cathedral','NBI','church',20.0833,106.1000,7,['rural'],['solo','couple'],['history','french','quiet'],
    'A Catholic cathedral of 1891 built entirely in Vietnamese temple form, in stone and ironwood, with a bell tower that looks like a pagoda.'],
  'NBI-thung-nham': ['Thung Nham bird garden','NBI','park',20.2167,105.9167,6,['forest','water'],['family','couple'],['birds','boat','quiet','cave'],
    'A valley where tens of thousands of egrets and herons come in to roost at dusk, watched from a boat on the lagoon below.'],
  'NBI-hang-mua-rice': ['The Ninh Binh paddy','NBI','terraces',20.2300,105.9200,7,['rural','water'],['couple','solo'],['rice','quiet','limestone','viewpoint'],
    'The flooded fields between the towers, which are mirror-flat and silver in March, gold in late May, and cut by the middle of June.'],

  /* ===== QUANG BINH & PHONG NHA ===== */
  'QBI-son-doong': ['Hang Son Doong','QBI','cave',17.5472,106.2875,10,['forest','mountain'],['friends','couple','solo'],['cave','jungle','camping','trek'],
    'The largest cave passage on earth, five kilometres long and two hundred metres high with its own jungle and clouds inside, visited by a few hundred people a year on a four-day permit.'],
  'QBI-phong-nha-cave': ['Phong Nha Cave','QBI','cave',17.5833,106.2833,8,['water','forest'],['family','couple','group'],['cave','boat','unesco','limestone'],
    'The cave the park is named for, entered by boat up an underground river for a kilometre and a half, with the engine cut and the oars out at the end.'],
  'QBI-paradise-cave': ['Paradise Cave','QBI','cave',17.5333,106.1833,9,['forest','mountain'],['family','couple','solo'],['cave','unesco','limestone','hike'],
    'Thirty-one kilometres of dry passage, the first kilometre on a boardwalk, with columns seventy metres high and the air at a steady twenty degrees.'],
  'QBI-hang-en': ['Hang En','QBI','cave',17.5500,106.2833,9,['forest','water'],['friends','couple','solo'],['cave','camping','trek','jungle'],
    'The third largest cave in the world, reached on a two-day trek through Bru-Van Kieu villages, and camped in on a sandbank under a hole in the roof.'],
  'QBI-dark-cave': ['Dark Cave','QBI','cave',17.5500,106.2500,7,['water','forest'],['friends','family','group'],['cave','kayak','swim','jungle'],
    'A zip line across the river, a swim into the entrance and then a crawl through waist-deep mud, which is as undignified and enjoyable as it sounds.'],
  'QBI-phong-nha-town': ['Phong Nha town','QBI','town',17.6017,106.2894,7,['rural','water'],['friends','couple','solo'],['quiet','food','rice','motorbike'],
    'A single street of homestays along the Son river that grew from nothing when the caves opened, and is the friendliest base in central Vietnam.'],
  'QBI-bong-lai': ['The Bong Lai valley','QBI','village',17.6000,106.3167,7,['rural','forest'],['friends','couple','family'],['quiet','food','motorbike','swim'],
    'A back road of duck farms and riverside bars east of town, cycled or ridden in an afternoon, ending at a swimming hole under a limestone wall.'],
  'QBI-vinh-moc': ['Vinh Moc tunnels','QBI','tunnel',17.0167,107.1000,8,['rural','water'],['solo','couple','family'],['war','history','quiet'],
    'Two kilometres of tunnel on three levels where an entire village of six hundred lived for six years under American bombing, and where seventeen children were born.'],

  /* ===== HUE & THE OLD IMPERIAL CENTRE ===== */
  'HUE-imperial-citadel': ['The Imperial Citadel','HUE','citadel',16.4700,107.5789,9,['urban','water'],['family','couple','solo'],['unesco','imperial','history','war'],
    'Ten square kilometres of walls, moats and palaces built from 1804, shelled to pieces in 1968 and being put back one hall at a time ever since.'],
  'HUE-forbidden-purple-city': ['The Forbidden Purple City','HUE','citadel',16.4694,107.5786,8,['urban'],['couple','solo'],['imperial','history','war','quiet'],
    'The emperor’s private quarters inside the citadel, of which almost nothing survived the battle for Hue, now mostly foundations in grass.'],
  'HUE-thien-mu': ['Thien Mu Pagoda','HUE','pagoda',16.4531,107.5450,8,['water','urban'],['family','couple','solo'],['pagoda','history','river','sunset'],
    'A seven-storey tower above the Perfume River from 1601, and the monastery that sent Thich Quang Duc to Saigon in 1963; the car he drove is still in the courtyard.'],
  'HUE-tomb-tu-duc': ['The tomb of Tu Duc','HUE','tomb',16.4572,107.5531,8,['forest','water'],['couple','solo','family'],['imperial','quiet','history'],
    'A walled park of lakes and pavilions the emperor used as a retreat for sixteen years before he was buried in it, and the most beautiful of the seven.'],
  'HUE-tomb-khai-dinh': ['The tomb of Khai Dinh','HUE','tomb',16.3997,107.5742,8,['mountain'],['couple','family','solo'],['imperial','art','history'],
    'Black concrete outside and a riot of glass and porcelain mosaic inside, finished in 1931, and either the gaudiest or the most interesting of the tombs.'],
  'HUE-tomb-minh-mang': ['The tomb of Minh Mang','HUE','tomb',16.3989,107.5531,7,['forest','water'],['couple','solo'],['imperial','quiet','history'],
    'The most formally Confucian of them, laid out on a single axis across three islands, finished in 1843 and usually the quietest to walk.'],
  'HUE-perfume-river': ['The Perfume River','HUE','river',16.4667,107.5833,7,['water','urban'],['couple','family','solo'],['boat','river','sunset','quiet'],
    'The river the city is arranged along, named for the orchards upstream that scent it in autumn, and the usual way to reach the tombs and the pagoda.'],
  'HUE-hue-food': ['Hue court food','HUE','market',16.4637,107.5909,8,['urban'],['couple','friends','solo'],['food','streetfood','imperial'],
    'The most refined cooking in Vietnam, developed to feed an emperor fifty dishes at a sitting, and now mostly eaten on plastic stools: bun bo Hue, banh beo, com hen.'],
  'HUE-dong-ba': ['Dong Ba Market','HUE','market',16.4713,107.5842,6,['urban','water'],['solo','family'],['market','food','crowds'],
    'The city’s main market on the river bank below the citadel, three floors of it, with a food court at the back that is the cheapest lunch in Hue.'],
  'HUE-thuan-an': ['Thuan An beach','HUE','beach',16.5667,107.6333,5,['beach'],['family','couple'],['beach','quiet','swim','food'],
    'The city’s beach fifteen kilometres out on the lagoon spit, busy with locals on summer evenings and empty the rest of the year.'],
  'HUE-bach-ma': ['Bach Ma National Park','HUE','park',16.1986,107.8500,7,['mountain','forest'],['couple','solo','friends'],['hike','waterfall','birds','jungle'],
    'A French hill station at 1,450 metres abandoned to the forest, with ruined villas in the trees, a five-lake waterfall walk and a summit view to the sea.'],
  'HUE-a-luoi': ['The A Luoi valley','HUE','village',16.2167,107.2833,5,['mountain','forest'],['solo','couple'],['war','history','quiet','hilltribe'],
    'A Ho Chi Minh trail valley on the Lao border, with Hamburger Hill in it, now a quiet farming district of Pa Co and Ta Oi villages.'],

  /* ===== DA NANG & HOI AN ===== */
  'DNG-hoi-an': ['Hoi An','DNG','town',15.8801,108.3380,10,['urban','water'],['couple','family','honeymoon'],['unesco','lanterns','food','tailors','crowds'],
    'A trading port that silted up in the eighteenth century and was therefore never modernised, leaving eight hundred timber shophouses, and lit entirely by silk lanterns after dark.'],
  'DNG-japanese-bridge': ['The Japanese Covered Bridge','DNG','bridge',15.8772,108.3261,8,['urban','water'],['couple','family','solo'],['unesco','history','crowds'],
    'A roofed bridge of 1593 with a small temple built into one side, guarded by stone monkeys at one end and dogs at the other, and printed on the 20,000 dong note.'],
  'DNG-an-bang': ['An Bang Beach','DNG','beach',15.9167,108.3333,7,['beach'],['couple','family','friends'],['beach','swim','food','sunset'],
    'Hoi An’s beach four kilometres from the old town, with bars on the sand and a shoreline that the sea takes and returns every few years.'],
  'DNG-my-son': ['My Son','DNG','ruin',15.7639,108.1236,9,['forest','rural'],['couple','solo','family'],['unesco','cham','ruins','history'],
    'Seventy Hindu brick towers built by the Cham between the fourth century and the thirteenth, bombed in 1969 and half-ruined, standing in a bowl of jungle.'],
  'DNG-da-nang': ['Da Nang','DNG','city',16.0544,108.2022,8,['urban','beach'],['family','friends','couple'],['beach','food','nightlife','french'],
    'The third city, with thirty kilometres of beach, a river lit by illuminated bridges and the best-run local government in the country, which shows.'],
  'DNG-marble-mountains': ['The Marble Mountains','DNG','mountain',16.0039,108.2639,8,['mountain','urban'],['family','couple','solo'],['cave','pagoda','viewpoint','history'],
    'Five limestone hills named for the elements, honeycombed with caves holding Buddhist and Hindu shrines, one of which was a Viet Cong field hospital.'],
  'DNG-ba-na-hills': ['Ba Na Hills','DNG','mountain',15.9950,107.9961,7,['mountain'],['family','group','friends'],['cablecar','viewpoint','crowds','french'],
    'A French hill station at 1,487 metres rebuilt as a theme park, reached by one of the longest cable cars in the world, and home to the Golden Bridge held by two stone hands.'],
  'DNG-hai-van': ['The Hai Van Pass','DNG','pass',16.2000,108.1333,9,['mountain','water'],['friends','couple','solo'],['motorbike','viewpoint','history','trains'],
    'Twenty-one kilometres over the spur that divides Vietnam’s weather in two, with a French and American fort on the top and the sea on both sides.'],
  'DNG-son-tra': ['Son Tra Peninsula','DNG','mountain',16.1167,108.2833,7,['forest','mountain','beach'],['couple','solo','family'],['primates','viewpoint','motorbike','wildlife'],
    'A forested headland above Da Nang holding the red-shanked douc langur, best looked for early on the loop road, with empty beaches below it.'],
  'DNG-cham-museum': ['The Museum of Cham Sculpture','DNG','museum',16.0608,108.2239,8,['urban'],['solo','couple','family'],['museum','cham','art','history'],
    'The best collection of Cham sandstone anywhere, in a French pavilion of 1915 built for the purpose, and the thing to see before going to My Son.'],
  'DNG-cu-lao-cham': ['Cu Lao Cham','DNG','island',15.9500,108.5167,7,['island','beach','water'],['couple','friends','family'],['snorkel','island','boat','swim'],
    'Eight islands half an hour offshore from Hoi An, a biosphere reserve where plastic bags are banned, with coral and a single fishing village.'],
  'DNG-tra-que': ['Tra Que herb village','DNG','village',15.9000,108.3333,6,['rural'],['family','couple','solo'],['rice','food','quiet','crafts'],
    'Market gardens between Hoi An and the beach, worked with seaweed fertiliser from the lagoon, where the cooking schools take you to pick first.'],
  'DNG-hoi-an-tailors': ['The Hoi An tailors','DNG','market',15.8790,108.3270,7,['urban'],['couple','friends','solo'],['tailors','crafts','silk','crowds'],
    'Several hundred shops that will make a suit in twenty-four hours, the good ones measuring properly and fitting twice, the rest doing neither.'],
  'DNG-thanh-ha': ['Thanh Ha pottery village','DNG','village',15.8778,108.3083,5,['rural','water'],['family','couple'],['crafts','quiet','market'],
    'A five-hundred-year-old pottery village upriver from Hoi An where the wheels are still kicked by foot and the kilns are wood-fired.'],
  'DNG-lang-co': ['Lang Co','DNG','beach',16.2500,108.0833,6,['beach','water'],['couple','family'],['beach','quiet','swim','sunset'],
    'A ten-kilometre sandbar between a lagoon and the sea at the foot of the Hai Van pass, with oyster farms behind it and almost no development.'],
  'DNG-my-khe': ['My Khe Beach','DNG','beach',16.0567,108.2472,7,['beach','urban'],['family','friends','couple'],['beach','swim','food','sunset'],
    'Da Nang’s own beach, called China Beach by American servicemen on leave, now a long clean city shore busy from five in the morning.'],

  /* ===== QUY NHON & THE SOUTH CENTRAL COAST ===== */
  'QNH-quy-nhon': ['Quy Nhon','QNH','city',13.7829,109.2196,7,['beach','urban'],['couple','solo','family'],['beach','food','quiet','swim'],
    'A working fishing city with a long municipal beach and no tour buses, which is why people who have been to Nha Trang come here instead.'],
  'QNH-ky-co': ['Ky Co','QNH','beach',13.7167,109.3167,7,['beach','island'],['couple','friends','family'],['beach','swim','boat','snorkel'],
    'A cove of white sand and clear water reached by boat around the headland or a very steep track, with a reef at one end of it.'],
  'QNH-eo-gio': ['Eo Gio','QNH','viewpoint',13.7500,109.3000,6,['water','mountain'],['couple','friends','solo'],['viewpoint','sunset','quiet'],
    'A wind-scoured cliff walk on a concrete path around a headland of black rock, with the South China Sea on three sides.'],
  'QNH-banh-it': ['The Banh It Cham towers','QNH','ruin',13.8667,109.1167,6,['rural'],['solo','couple'],['cham','ruins','history','quiet'],
    'Four brick towers on a hill from about 1100, among the best preserved Cham monuments anywhere, and usually empty.'],
  'QNH-tuy-hoa': ['Tuy Hoa & Phu Yen','QNH','beach',13.0882,109.3000,6,['beach','rural'],['couple','family','solo'],['beach','quiet','swim','food'],
    'The province between Quy Nhon and Nha Trang, with a long empty coast, a basalt rock field at Ganh Da Dia and very few foreign faces.'],
  'QNH-ganh-da-dia': ['Ganh Da Dia','QNH','viewpoint',13.4500,109.2833,6,['water','volcanic'],['couple','family','solo'],['quiet','viewpoint','swim'],
    'Thousands of hexagonal basalt columns packed into a shore platform, the same formation as the Giant’s Causeway, on a coast almost nobody visits.'],
  'QNH-quang-ngai': ['Quang Ngai & My Lai','QNH','memorial',15.1167,108.8000,6,['rural'],['solo','couple'],['war','history','quiet','museum'],
    'The memorial at Son My, on the ground where five hundred and four villagers were killed in March 1968, with the foundations of the houses marked.'],
  'QNH-ly-son': ['Ly Son Island','QNH','island',15.3833,109.1167,7,['island','volcanic','beach'],['couple','solo','friends'],['island','viewpoint','quiet','swim'],
    'A volcanic island of garlic fields thirty kilometres offshore, with two extinct craters to climb and a fierce local sense of its own history.'],

  /* ===== NHA TRANG & THE KHANH HOA COAST ===== */
  'NTR-nha-trang': ['Nha Trang','NTR','city',12.2388,109.1967,7,['beach','urban'],['friends','family','couple'],['beach','nightlife','diving','food'],
    'Six kilometres of city beach backed by high-rises, popular with Russian and Korean package travel, with the best diving on the mainland coast offshore.'],
  'NTR-po-nagar': ['Po Nagar','NTR','ruin',12.2653,109.1953,7,['urban','water'],['solo','couple','family'],['cham','ruins','history'],
    'Cham towers above the Cai river mouth, built between the seventh and twelfth centuries and still an active place of worship for Cham and Vietnamese alike.'],
  'NTR-hon-mun': ['Hon Mun','NTR','island',12.1667,109.3000,7,['island','water'],['friends','couple','solo'],['diving','snorkel','reef','boat'],
    'A marine reserve island half an hour out, with the most accessible coral on the mainland coast, though it has been hit hard by bleaching.'],
  'NTR-thap-ba': ['Thap Ba mud baths','NTR','spring',12.2667,109.1833,6,['urban'],['couple','family','friends'],['spa','quiet'],
    'Warm mineral mud in private tubs in the hills behind the city, which is a far better afternoon than it sounds and costs almost nothing.'],
  'NTR-doc-let': ['Doc Let','NTR','beach',12.4667,109.2333,6,['beach'],['couple','family'],['beach','quiet','swim','sunset'],
    'Eighteen kilometres of white sand and shallow water an hour north of the city, with salt pans behind it and far fewer people on it.'],
  'NTR-ninh-van': ['Ninh Van Bay','NTR','bay',12.3833,109.2833,7,['beach','water'],['couple','honeymoon'],['quiet','beach','swim','boat'],
    'A bay reachable only by boat, which is why the country’s most expensive resorts are in it and why there is nothing else there at all.'],
  'NTR-yang-bay': ['Yang Bay Falls','NTR','falls',12.0667,108.9333,5,['forest','water'],['family','friends'],['waterfall','swim','jungle'],
    'A waterfall park in the hills inland with hot springs, a Raglai village and a rather commercial presentation of both.'],
  'NTR-whale-island': ['Whale Island','NTR','island',12.6667,109.3667,6,['island','beach','water'],['couple','family','solo'],['quiet','diving','snorkel','swim'],
    'A single small resort on an island in Van Phong bay, reached by boat, with whale sharks passing between April and July in good years.'],
  'NTR-mui-ne': ['Mui Ne','NTR','beach',10.9333,108.2833,8,['beach','desert'],['friends','couple','family'],['beach','dunes','quiet','sunset'],
    'A fishing village that became a kitesurfing town, with a wind that blows hard from November to April and sand dunes immediately inland.'],
  'NTR-mui-ne-dunes': ['The Mui Ne dunes','NTR','dunes',11.0000,108.3500,7,['desert'],['friends','family','couple'],['dunes','sunset','quiet','viewpoint'],
    'Red dunes near the town and white dunes twenty-five kilometres further on, with a stream running through a small canyon between them.'],

  /* ===== DA LAT & THE CENTRAL HIGHLANDS ===== */
  'DAL-da-lat': ['Da Lat','DAL','city',11.9404,108.4583,8,['mountain','forest'],['couple','family','friends'],['french','coffee','quiet','food'],
    'A hill station at 1,500 metres with a permanent spring climate, pine forest, a market that sells artichokes and strawberries, and a great deal of kitsch.'],
  'DAL-easy-riders': ['The Easy Rider roads','DAL','pass',11.9000,108.4000,8,['mountain','forest'],['friends','solo','couple'],['motorbike','coffee','waterfall','viewpoint'],
    'The guided motorbike routes out of Da Lat that started in the 1990s, running to the coast or up the highlands past coffee, silk and waterfalls.'],
  'DAL-datanla': ['Datanla Falls','DAL','falls',11.9167,108.4333,6,['forest','water'],['family','friends','group'],['waterfall','jungle','hike'],
    'A waterfall reached by alpine coaster or on foot, with canyoning below it that is the main reason most people go.'],
  'DAL-elephant-falls': ['Elephant Falls','DAL','falls',11.8333,108.2667,6,['forest','water'],['couple','friends','solo'],['waterfall','jungle','hike'],
    'Thirty metres of water onto black boulders, with a slippery scramble down behind the curtain that is worth doing carefully.'],
  'DAL-crazy-house': ['The Crazy House','DAL','museum',11.9397,108.4319,6,['urban'],['friends','family','couple'],['art','quiet'],
    'A guesthouse built from the 1990s as an organic sprawl of concrete tree trunks and animal rooms by the daughter of a former president.'],
  'DAL-lang-biang': ['Lang Biang','DAL','mountain',12.0500,108.4333,7,['mountain','forest'],['friends','couple','family'],['hike','viewpoint','hilltribe'],
    'The twin peak above Da Lat at 2,167 metres, climbed in about two hours or driven in a jeep, with the K’Ho villages on the slopes below.'],
  'DAL-tuyen-lam': ['Tuyen Lam Lake','DAL','lake',11.9000,108.4167,6,['water','forest','mountain'],['couple','family','solo'],['quiet','boat','hike','camping'],
    'A pine-ringed reservoir south of the city with a Zen monastery above it and paths that nobody uses on a weekday.'],
  'DAL-buon-ma-thuot': ['Buon Ma Thuot','DAL','city',12.6667,108.0500,6,['urban','rural'],['solo','couple'],['coffee','history','museum','hilltribe'],
    'The coffee capital of Vietnam, which produces most of the country’s robusta, with an honest ethnographic museum and a March coffee festival.'],
  'DAL-yok-don': ['Yok Don National Park','DAL','park',12.8833,107.7000,7,['forest'],['couple','family','solo'],['elephants','wildlife','jungle','birds'],
    'Dry dipterocarp forest on the Cambodian border, now running an ethical elephant programme where the animals are walked with rather than ridden.'],
  'DAL-kon-tum': ['Kon Tum','DAL','town',14.3500,108.0000,6,['rural','water'],['solo','couple'],['hilltribe','french','quiet','history'],
    'A highland town with a wooden cathedral of 1913 and Bahnar communal houses with roofs twenty metres high in the villages around it.'],
  'DAL-pleiku': ['Pleiku & Bien Ho','DAL','lake',13.9833,108.0000,5,['volcanic','water','mountain'],['solo','couple'],['quiet','viewpoint','coffee','history'],
    'A crater lake outside a highland city that saw heavy fighting in 1965, now mostly visited for the coffee plantations and the quiet.'],
  'DAL-mang-den': ['Mang Den','DAL','town',14.6333,108.2833,5,['mountain','forest'],['couple','solo'],['quiet','coffee','hike','waterfall'],
    'A pine-forest town at 1,200 metres being promoted as a second Da Lat, which for the moment means it is a first Da Lat without the crowds.'],

  /* ===== HO CHI MINH CITY ===== */
  'SGN-war-remnants': ['The War Remnants Museum','SGN','museum',10.7797,106.6922,9,['urban'],['solo','couple','family'],['war','museum','history'],
    'Unsparing, one-sided and essential, with the photojournalists’ gallery upstairs and the effects of dioxin documented in a way that is hard to walk out of quickly.'],
  'SGN-cu-chi': ['The Cu Chi Tunnels','SGN','tunnel',11.1433,106.4642,9,['rural','forest'],['family','friends','solo'],['war','history','crowds'],
    'Two hundred and fifty kilometres of hand-dug tunnel on three levels, a section of it widened for visitors, and still a very tight crawl.'],
  'SGN-ben-thanh': ['Ben Thanh Market','SGN','market',10.7723,106.6980,7,['urban'],['family','friends','solo'],['market','food','crowds'],
    'The covered market of 1914 at the centre of the city, more souvenir than grocery now, with a street-food market that takes over the block at night.'],
  'SGN-notre-dame-saigon': ['Notre-Dame Cathedral','SGN','church',10.7797,106.6990,7,['urban'],['family','couple','solo'],['french','history'],
    'Built between 1863 and 1880 from bricks shipped out from Marseille, which have never been repainted and never faded, with the post office opposite.'],
  'SGN-central-post-office': ['The Central Post Office','SGN','museum',10.7799,106.6999,7,['urban'],['family','couple','solo'],['french','history','art'],
    'A vaulted hall of 1891 with painted maps of old Saigon and the telegraph lines of Indochina on the walls, and a working counter under them.'],
  'SGN-reunification-palace': ['The Reunification Palace','SGN','museum',10.7772,106.6958,8,['urban'],['family','solo','couple'],['war','history','museum'],
    'The presidential palace of South Vietnam, left exactly as it was on the April morning in 1975 when a tank came through the gate, down to the war room in the basement.'],
  'SGN-cho-lon': ['Cho Lon','SGN','quarter',10.7500,106.6500,8,['urban'],['solo','friends','couple'],['market','food','pagoda','history'],
    'The Chinese city, older than the French one, with the Binh Tay market at its centre and temples hung with coils of incense that burn for a month.'],
  'SGN-thien-hau': ['Thien Hau Temple','SGN','temple',10.7531,106.6589,7,['urban'],['solo','couple','family'],['pagoda','history','quiet'],
    'A Cantonese temple to the sea goddess from the early 1800s, with ceramic friezes along the roofline and the incense coils hanging in the open court.'],
  'SGN-bui-vien': ['Bui Vien','SGN','quarter',10.7667,106.6939,6,['urban'],['friends','group','solo'],['nightlife','backpacker','streetfood','crowds'],
    'The backpacker street, pedestrianised at night and extremely loud, which is either the point or the thing to avoid depending on the hour.'],
  'SGN-district-3': ['District 3','SGN','quarter',10.7850,106.6850,7,['urban'],['couple','solo'],['french','coffee','food','quiet'],
    'The villa district behind the cathedral, where the independent coffee roasters and the better small restaurants are, and where the city slows down.'],
  'SGN-jade-emperor': ['The Jade Emperor Pagoda','SGN','pagoda',10.7919,106.6944,7,['urban'],['solo','couple','family'],['pagoda','history','quiet'],
    'A Cantonese temple of 1909 packed with carved wooden figures of the hells and the heavens, smoke-blackened, and busy with people and turtles.'],
  'SGN-saigon-street-food': ['The Saigon street kitchens','SGN','market',10.7700,106.6800,8,['urban'],['friends','solo','couple'],['streetfood','food'],
    'Banh mi from a cart, com tam at a plastic table, hu tieu from a cyclo-mounted stall: the south eats sweeter than the north and almost entirely outdoors.'],
  'SGN-bitexco': ['Bitexco Skydeck','SGN','viewpoint',10.7717,106.7044,6,['urban'],['family','couple','group'],['viewpoint','sunset','crowds'],
    'The forty-ninth floor of the lotus-shaped tower, which is the cheapest way to understand how big and how flat the city actually is.'],
  'SGN-fine-arts-museum': ['The Fine Arts Museum','SGN','museum',10.7694,106.6975,7,['urban'],['solo','couple'],['art','museum','french','quiet'],
    'A 1929 Chinese-French mansion with the first lift in Saigon and three floors of Vietnamese painting, including propaganda art treated as art.'],
  'SGN-binh-tay': ['Binh Tay Market','SGN','market',10.7497,106.6353,6,['urban'],['solo','family'],['market','food','crowds'],
    'The wholesale market of Cho Lon in a 1928 courtyard building with a clock tower, where the city’s shops buy and almost no tourists go.'],
  'SGN-can-gio': ['Can Gio','SGN','mangrove',10.4167,106.9500,6,['forest','water'],['family','couple','solo'],['mangrove','wildlife','boat','birds'],
    'Forty thousand hectares of mangrove replanted after defoliation, two hours from the centre, with crab-eating macaques and a Viet Cong base in the trees.'],
  'SGN-cafe-apartment': ['The Cafe Apartment','SGN','quarter',10.7739,106.7039,6,['urban'],['friends','couple','solo'],['coffee','art','food'],
    'A nine-storey 1960s block on Nguyen Hue where every flat is now a cafe or a shop, reached by one small lift with a queue.'],
  'SGN-nguyen-hue': ['Nguyen Hue walking street','SGN','quarter',10.7731,106.7047,6,['urban'],['family','friends','group'],['crowds','nightlife','quiet'],
    'A canal filled in under the French and pedestrianised in 2015, running from the old city hall to the river, and where the city comes out in the evening.'],
  'SGN-vinh-nghiem': ['Vinh Nghiem Pagoda','SGN','pagoda',10.7906,106.6797,5,['urban'],['solo','family'],['pagoda','quiet','history'],
    'A large Japanese-influenced pagoda of 1971 with a seven-storey tower, busy at the lunar new year and calm the rest of the time.'],
  'SGN-ben-nghe': ['The Saigon River','SGN','river',10.7700,106.7100,6,['urban','water'],['couple','family','solo'],['boat','river','sunset'],
    'The river the city was built on, crossed by a tunnel and seen best from a small evening boat, with the container port traffic going the other way.'],

  /* ===== THE MEKONG DELTA ===== */
  'MEK-cai-rang': ['Cai Rang floating market','MEK','market',10.0167,105.7667,9,['water'],['family','couple','solo'],['floating','market','boat','food'],
    'The largest floating market left, a wholesale one, where each boat hangs its produce on a pole so buyers can read it from a distance. Over by eight.'],
  'MEK-can-tho': ['Can Tho','MEK','city',10.0452,105.7469,7,['urban','water'],['family','couple','solo'],['boat','food','market','river'],
    'The capital of the delta and the base for the floating markets, with a riverfront promenade and more going on than the smaller towns.'],
  'MEK-ben-tre': ['Ben Tre','MEK','delta',10.2333,106.3833,7,['water','rural'],['couple','family','solo'],['boat','quiet','rice','food'],
    'Coconut country on the narrowest channels, where the trips are by rowboat under palm arches rather than by motor launch, and closest to Saigon.'],
  'MEK-chau-doc': ['Chau Doc','MEK','town',10.7000,105.1167,7,['water','rural'],['solo','couple'],['border','market','boat','quiet'],
    'On the Cambodian border, with floating fish farms under the houses, a Cham Muslim village across the river and the boat to Phnom Penh leaving each morning.'],
  'MEK-sam-mountain': ['Sam Mountain','MEK','mountain',10.6833,105.0833,6,['mountain','rural'],['family','solo','couple'],['viewpoint','pagoda','quiet'],
    'A lone hill above the flood plain at Chau Doc with temples up it and a view across the paddy into Cambodia from the top.'],
  'MEK-tra-su': ['Tra Su cajuput forest','MEK','mangrove',10.5833,105.0500,7,['forest','water'],['couple','family','solo'],['boat','birds','quiet','jungle'],
    'A flooded forest punted through on a green carpet of duckweed, with a stork colony above, best from September to November when the water is high.'],
  'MEK-my-tho': ['My Tho','MEK','town',10.3600,106.3500,6,['water','rural'],['family','group'],['boat','river','food','crowds'],
    'The closest delta town to Saigon and therefore the most coach-tripped, with the four islands trip and coconut candy workshops.'],
  'MEK-vinh-long': ['Vinh Long','MEK','delta',10.2500,105.9667,6,['water','rural'],['couple','family','solo'],['boat','quiet','rice','food'],
    'A quieter base mid-delta with homestays on the islands, where the trips are to brick kilns and fruit orchards rather than souvenir stops.'],
  'MEK-sa-dec': ['Sa Dec','MEK','town',10.3000,105.7667,6,['water','rural'],['couple','solo'],['french','history','quiet','market'],
    'The flower-growing town where Marguerite Duras grew up, with the house of the lover in it and nurseries that supply the whole south.'],
  'MEK-ha-tien': ['Ha Tien','MEK','town',10.3833,104.4833,6,['water','beach'],['solo','couple'],['border','quiet','boat','beach'],
    'The far southwestern corner, a port of limestone hills and caves facing Cambodia, and the ferry port for Phu Quoc.'],
  'MEK-tram-chim': ['Tram Chim National Park','MEK','park',10.7167,105.5167,6,['water','rural'],['solo','couple'],['birds','boat','quiet','wildlife'],
    'A remnant of the Plain of Reeds wetland, with sarus cranes between December and May and almost no visitors in any month.'],
  'MEK-ca-mau': ['Ca Mau','MEK','mangrove',9.1769,105.1500,5,['forest','water'],['solo','couple'],['mangrove','boat','birds','quiet'],
    'The southernmost point of Vietnam, where mangrove is still gaining land on the sea, reached by a long boat ride through the channels.'],
  'MEK-soc-trang': ['Soc Trang','MEK','town',9.6033,105.9800,5,['rural','urban'],['solo','couple'],['pagoda','history','quiet','crafts'],
    'A Khmer-majority town with painted pagodas quite unlike the Vietnamese ones, including one where thousands of fruit bats roost in the trees.'],
  'MEK-phong-dien': ['Phong Dien floating market','MEK','market',9.9833,105.6833,6,['water'],['couple','solo','family'],['floating','boat','quiet','market'],
    'The smaller, more local floating market twenty kilometres from Can Tho, where the boats are rowed and there are no tour launches at all.'],

  /* ===== PHU QUOC & THE SOUTHERN ISLANDS ===== */
  'PQC-phu-quoc': ['Phu Quoc','PQC','island',10.2899,103.9840,8,['island','beach'],['family','couple','honeymoon'],['beach','swim','island','sunset'],
    'The largest island in Vietnam, closer to Cambodia than to the mainland, half national park and half development, with the best beaches in the country.'],
  'PQC-sao-beach': ['Sao Beach','PQC','beach',10.0500,104.0333,8,['beach','island'],['couple','family','honeymoon'],['beach','swim','sunset','crowds'],
    'A crescent of flour-white sand on the southeast coast with water that shelves gently for fifty metres, and the island’s most photographed stretch.'],
  'PQC-long-beach': ['Long Beach','PQC','beach',10.1833,103.9667,7,['beach','island'],['couple','family','friends'],['beach','sunset','swim','food'],
    'Twenty kilometres down the west coast facing the sunset, which is where most of the hotels and most of the evening are.'],
  'PQC-an-thoi': ['The An Thoi islands','PQC','island',10.0333,104.0167,7,['island','water','beach'],['friends','couple','family'],['snorkel','island','boat','swim'],
    'Fifteen islands off the southern tip reached by boat or by the longest sea cable car in the world, with reef and empty sand on the outer ones.'],
  'PQC-phu-quoc-park': ['Phu Quoc National Park','PQC','park',10.3833,104.0167,6,['forest','island'],['couple','solo','family'],['jungle','hike','wildlife','quiet'],
    'More than half the island, mostly untouched evergreen forest, with a few rough tracks across it and almost nobody using them.'],
  'PQC-ham-ninh': ['Ham Ninh','PQC','village',10.2000,104.0333,6,['water','island'],['couple','family','solo'],['food','quiet','boat','sunset'],
    'A fishing village on the quiet east coast with a long pier and crab eaten at the end of it, facing the mainland rather than the sunset.'],
  'PQC-fish-sauce': ['The Phu Quoc fish sauce houses','PQC','market',10.2167,103.9667,6,['island','urban'],['solo','couple','family'],['food','crafts','quiet'],
    'Warehouses of wooden vats three metres across, where anchovies and salt are left for a year, and which supply the protected-origin nuoc mam.'],
  'PQC-pepper-farms': ['The Phu Quoc pepper farms','PQC','plantation',10.2500,104.0000,5,['rural','island'],['family','couple'],['crafts','quiet','food'],
    'Vines on wooden poles across the middle of the island, producing the pepper that was the island’s export long before anybody came for the beaches.'],
  'PQC-con-dao': ['Con Dao','PQC','island',8.6833,106.6000,9,['island','beach','forest'],['couple','solo','honeymoon'],['diving','history','quiet','wildlife'],
    'Sixteen islands two hundred kilometres offshore, with the clearest water in Vietnam, nesting turtles, dugong, and a prison history that is the reason most Vietnamese come.'],
  'PQC-con-dao-prison': ['The Con Dao prisons','PQC','museum',8.6833,106.6167,8,['island'],['solo','couple'],['history','war','museum'],
    'French and then South Vietnamese prisons from 1862 to 1975, including the tiger cages, where twenty thousand people died and which are left as they were.'],
  'PQC-hang-duong': ['Hang Duong Cemetery','PQC','memorial',8.6950,106.6150,7,['island'],['solo','couple'],['history','quiet','war'],
    'Where the prison dead are buried, visited by Vietnamese families at midnight, which is when the offerings are laid at Vo Thi Sau’s grave.'],
  'PQC-con-dao-diving': ['The Con Dao reefs','PQC','island',8.7000,106.5833,8,['water','island'],['friends','couple','solo'],['diving','snorkel','reef','wildlife'],
    'The healthiest coral in Vietnam, protected by distance and a national park, with dugong in the seagrass and turtles ashore from May to October.'],
  'PQC-bai-dam-trau': ['Bai Dam Trau','PQC','beach',8.7333,106.6333,7,['beach','island'],['couple','family','solo'],['beach','swim','quiet','sunset'],
    'Con Dao’s best beach, at the end of the airport road, with aircraft coming in low over the headland and almost nobody on the sand.'],
  'PQC-nam-du': ['Nam Du','PQC','island',9.6833,104.3667,6,['island','beach'],['friends','couple','solo'],['island','quiet','swim','boat'],
    'Twenty-one islands off Rach Gia visited almost entirely by Vietnamese, with no resorts to speak of and a lighthouse climb on the main one.']
};

/* ---------- accessors ---------- */
const VN_PLACE_IDS = Object.keys(VN_PLACES).sort((a, b) => {
  const pa = VN_PLACES[a], pb = VN_PLACES[b];
  return (pb[5] - pa[5]) || pa[0].localeCompare(pb[0]);
});

function vnPlaceGet(id){
  const p = VN_PLACES[id];
  return p ? { id: id, name: p[0], abbr: p[1], kind: p[2], lat: p[3], lon: p[4],
               prom: p[5], land: p[6], who: p[7], flags: p[8], blurb: p[9],
               country: 'VN' } : null;
}

function vnRegionName(code){ return (VN_REGIONS[code] || [])[0] || code; }
function vnKindLabel(k){ return VN_KIND[k] || k; }

function vnRegionPlaces(code){
  return VN_PLACE_IDS.filter(id => VN_PLACES[id][1] === code);
}

function vnKmApart(a, b){
  if (!a || !b) return null;
  const R = 6371, rad = Math.PI / 180;
  const dLat = (b.lat - a.lat) * rad, dLon = (b.lon - a.lon) * rad;
  const s = Math.sin(dLat / 2) ** 2
          + Math.cos(a.lat * rad) * Math.cos(b.lat * rad) * Math.sin(dLon / 2) ** 2;
  return 2 * R * Math.asin(Math.sqrt(s));
}

/* ---------- the three climates ----------

   Vietnam is one country with three weather systems, and this is
   the fact that most often ruins a trip planned from a single
   "best time to go" line.

   The NORTH has four seasons and a real winter: Hanoi gets down
   to ten degrees in January and Sapa sees snow. Its rain comes
   with the southwest monsoon from May to September.

   The CENTRE is out of step with both ends. Its wet season is
   September to December, peaking in October and November, which
   is exactly when the north and the south are at their driest and
   when most people are therefore travelling. Hue is one of the
   wettest cities in Southeast Asia in those two months, and
   central Vietnam takes most of the country's typhoons.

   The SOUTH has only wet and dry: a dry season from December to
   April and an afternoon downpour from May to November that
   rarely lasts more than an hour.                                */
const VN_NORTH  = { HAN: 1, HAG: 1, HAL: 1, SAP: 1, NBI: 1 };
const VN_CENTRE = { QBI: 1, HUE: 1, DNG: 1, QNH: 1 };
const VN_SOUTH  = { NTR: 1, DAL: 1, SGN: 1, MEK: 1, PQC: 1 };

function vnZoneOf(p){
  if (!p) return null;
  if (VN_NORTH[p.abbr])  return 'north';
  if (VN_CENTRE[p.abbr]) return 'centre';
  if (VN_SOUTH[p.abbr])  return 'south';
  return null;
}

/* The months each zone is wet in, as a plain list, which the live
   panel turns into a sentence. */
function vnWetMonths(p){
  const z = vnZoneOf(p);
  if (z === 'north')  return [5, 6, 7, 8, 9];
  if (z === 'centre') return [9, 10, 11, 12];
  if (z === 'south')  return [5, 6, 7, 8, 9, 10, 11];
  return [];
}

/* ---------- typhoons ----------

   The season runs June to November and tracks south through it:
   the north is exposed earliest, the centre takes the worst of it
   in September and October, and the far south is almost never
   hit. Landfall closes Ha Long Bay and the Con Dao and Phu Quoc
   ferries for a day or two at a time.                            */
function vnTyphoonExposure(p){
  const z = vnZoneOf(p);
  if (z === 'centre') return 'high';
  if (z === 'north')  return 'moderate';
  return 'low';
}

/* ---------- the coast ---------- */
const VN_COASTAL_KIND = {
  beach: 1, bay: 1, island: 1, mangrove: 1, dunes: 1, delta: 1
};
const VN_LANDLOCKED = { HAG: 1, SAP: 1, DAL: 1, NBI: 1 };

function vnIsCoastal(p){
  if (!p) return false;
  if (VN_LANDLOCKED[p.abbr]) return false;
  if (VN_COASTAL_KIND[p.kind]) return true;
  const f = p.flags || [];
  return ['beach', 'snorkel', 'diving', 'swim', 'island', 'reef'].some(x => f.indexOf(x) !== -1);
}

function vnSeaOf(p){
  if (!p || !vnIsCoastal(p)) return null;
  if (p.abbr === 'PQC' || p.abbr === 'MEK') return 'the Gulf of Thailand';
  if (p.abbr === 'HAL') return 'the Gulf of Tonkin';
  return 'the South China Sea';
}

/* ---------- height ----------

   Vietnam's cold places are all in the northwest and the
   highlands, and both catch people who packed for the tropics.
   Sapa at 1,600 metres is genuinely cold from December to
   February, and Da Lat needs a jacket at night all year.        */
const VN_ELEV = {
  'SAP-sapa': 1600, 'SAP-fansipan': 3143, 'SAP-ta-van': 1200, 'SAP-cat-cat': 1500,
  'SAP-y-ty': 2000, 'SAP-bac-ha': 900, 'SAP-mu-cang-chai': 1000, 'SAP-khau-pha': 1200,
  'SAP-muong-hoa': 1200,
  'HAG-ha-giang-loop': 1200, 'HAG-ma-pi-leng': 1500, 'HAG-dong-van': 1025,
  'HAG-lung-cu': 1470, 'HAG-meo-vac': 1000, 'HAG-hoang-su-phi': 1100,
  'DAL-da-lat': 1500, 'DAL-lang-biang': 2167, 'DAL-mang-den': 1200,
  'DAL-kon-tum': 525, 'DAL-buon-ma-thuot': 500, 'DAL-pleiku': 800,
  'HUE-bach-ma': 1450, 'DNG-ba-na-hills': 1487, 'NBI-cuc-phuong': 300
};

function vnElevation(p){ return (p && VN_ELEV[p.id]) || 0; }
function vnIsHighland(p){ return vnElevation(p) >= 900; }

/* ---------- the rice calendar ----------

   The terraces are the reason people go to Sapa, Mu Cang Chai and
   Hoang Su Phi, and they look completely different depending on
   the month. Flooded and mirror-silver in late May and early
   June when the water goes on; green through the summer; gold for
   about three weeks from the middle of September; cut and brown
   after that. The north gets one crop a year up there, which is
   why the window is so narrow.                                   */
function vnIsTerraces(p){
  if (!p) return false;
  return p.kind === 'terraces' || (p.flags || []).indexOf('terraces') !== -1;
}

/* The delta and the lowland paddy run two or three crops and are
   therefore green at almost any time, which is worth saying so
   that nobody waits for a season that does not apply. */
function vnIsLowlandRice(p){
  if (!p) return false;
  if (vnIsTerraces(p)) return false;
  return (p.flags || []).indexOf('rice') !== -1 || p.abbr === 'MEK';
}

/* ---------- Tet ----------

   The lunar new year, and the one week in the year when the
   country stops. Transport sells out, a great many businesses
   close for three to five days, and prices rise. It falls between
   late January and the middle of February; the live panel works
   out the date rather than carrying a table of them.             */
function vnIsFloatingMarket(p){
  return !!(p && (p.flags || []).indexOf('floating') !== -1);
}

/* Caves that flood. Phong Nha's river caves close when the water
   is high, usually from about September to November, and Son Doong
   tours do not run at all outside February to August. */
const VN_CAVE_SEASON = {
  'QBI-son-doong': ['February', 'August'],
  'QBI-hang-en': ['February', 'August'],
  'QBI-phong-nha-cave': ['December', 'August'],
  'QBI-dark-cave': ['April', 'September']
};

function vnCaveSeason(p){ return (p && VN_CAVE_SEASON[p.id]) || null; }

/* The shared place-page layout asks every country the same
   question under the same name, so this is the alias it looks
   for. vnIsCoastal is the implementation; this is the contract. */
function vnMaybeCoastal(p){ return vnIsCoastal(p); }
