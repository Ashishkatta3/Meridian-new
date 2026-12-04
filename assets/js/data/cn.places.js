/* ===========================================================
   CHINA — regions and places

   Same packed-array shape as everything else in the atlas:

     id -> [ name, region, kind, lat, lon, prominence, land[], who[], flags[], blurb ]

   Its own namespace (CN_PLACES / cnPlaceGet), registered with
   core/atlas.js.

   China is the largest country in this atlas by a wide margin and
   the one where the scale is hardest to hold in the head. It is
   five thousand two hundred kilometres from Kashgar to Shanghai,
   which is roughly Lisbon to Moscow, and it runs from permafrost
   in the northeast to coral in the South China Sea. One time zone
   covers the whole thing, which means a Xinjiang breakfast happens
   at ten in the morning by the clock and the sun comes up over
   Kashgar at nearly nine.

   These thirty-three regions follow the provinces, because that is
   how everything else in the country is organised: the trains, the
   permits, the dialects and above all the food. The high-speed
   network has changed what is possible more than any other single
   fact about travelling here. Beijing to Shanghai is four and a
   half hours on the ground, Xi'an is four and a half from Beijing,
   and the places that are still genuinely difficult are the ones
   the railway has not reached: western Sichuan, most of Tibet, the
   southern Xinjiang desert and the Yunnan borderlands.

   The seasons matter and they vary enormously. The north is
   continental: Beijing is below freezing from December to February
   and over thirty-five in July, with a short good spring and a
   better autumn. The Yangtze cities are humid and unpleasant in
   summer and damp and cold in winter without much heating. The
   far south is subtropical and has a typhoon season. The plateau
   is high, dry and bright, with sun that burns at four thousand
   metres and nights below freezing in any month.

   The vocabulary is worth having. Shan is a mountain, hu a lake,
   he and jiang both rivers, dong a cave and xia a gorge. A si is
   a Buddhist temple, a miao or gong a Taoist one, a ta a pagoda
   and a lou a gate tower. Hutong are the lanes of old Beijing and
   siheyuan the courtyard houses on them; a tulou is a Hakka
   earthen roundhouse and a yurt in Mongolian is a ger. Baijiu is
   the grain spirit, and refusing the first glass is harder than
   drinking it.
   =========================================================== */

/* ---------- what a place IS, Chinese edition ---------- */
const CN_KIND = {
  city:      'City',
  town:      'Town',
  village:   'Village',
  quarter:   'City quarter',
  hutong:    'Hutong lanes',
  market:    'Market',
  temple:    'Temple',
  monastery: 'Monastery',
  mosque:    'Mosque',
  church:    'Church',
  pagoda:    'Pagoda',
  palace:    'Palace',
  garden:    'Classical garden',
  museum:    'Museum',
  site:      'Archaeological site',
  tomb:      'Tombs',
  grottoes:  'Buddhist grottoes',
  wall:      'The Great Wall',
  walls:     'City walls',
  fort:      'Fortress',
  bridge:    'Bridge',
  mountain:  'Mountain',
  peak:      'Peak',
  plateau:   'Plateau',
  gorge:     'Gorge',
  canyon:    'Canyon',
  valley:    'Valley',
  cave:      'Cave',
  karst:     'Karst',
  desert:    'Desert',
  dunes:     'Dunes',
  grassland: 'Grassland',
  lake:      'Lake',
  river:     'River',
  falls:     'Waterfall',
  spring:    'Hot spring',
  terrace:   'Rice terraces',
  plantation:'Tea country',
  forest:    'Forest',
  park:      'National park',
  reserve:   'Reserve',
  island:    'Island',
  beach:     'Beach',
  bay:       'Bay',
  harbour:   'Harbour',
  trail:     'Trail',
  viewpoint: 'Viewpoint',
  canal:     'Canal town',
  oasis:     'Oasis',
  glacier:   'Glacier',
  region:    'Region',
  tower:     'Tower',
  ruins:     'Ruins',
  ferry:     'Ferry crossing'
};

/* ---------- what a place is known FOR ---------- */
const CN_FLAG = {
  unesco:    ['UNESCO',           'On the World Heritage list'],
  imperial:  ['Imperial',         'Built by or for the court'],
  wall:      ['The Great Wall',   'A section of it, and not all sections are alike'],
  buddhist:  ['Buddhist',         'A working temple, not a monument'],
  taoist:    ['Taoist',           'One of the mountains or temples of the tradition'],
  confucian: ['Confucian',        'The temples and academies of the scholar tradition'],
  tibetan:   ['Tibetan Buddhist', 'A living monastery, often outside Tibet'],
  islam:     ['Islamic',          'Hui or Uyghur, and the mosques of each are different'],
  grottoes:  ['Grottoes',         'Buddhist caves cut and painted into cliffs'],
  silkroad:  ['Silk Road',        'A stop on the road, and it shows'],
  history:   ['History',          'Something happened here'],
  war:       ['Wartime',          'The invasion, the civil war, or both'],
  revolution:['Revolutionary',    'The Party’s own history, as it tells it'],
  museum:    ['Museum',           'A collection worth the trip'],
  garden:    ['Classical garden', 'Rocks, water and borrowed views'],
  oldtown:   ['Old town',         'Lanes and courtyards, and some of it rebuilt'],
  hutong:    ['Hutong',          'The lanes, and people still living on them'],
  canal:     ['Canal town',       'Water instead of streets'],
  colonial:  ['Concession era',   'European-built, and the buildings left'],
  market:    ['Market',           'A working market, not a souvenir street'],
  food:      ['Food city',        'A reason to come on its own'],
  streetfood:['Street food',      'Eaten standing up, and better for it'],
  spicy:     ['Serious chilli',   'Sichuan or Hunan, and they mean it'],
  dimsum:    ['Dim sum',          'From the trolley, and from early'],
  tea:       ['Tea',              'Grown here, and drunk here'],
  noodles:   ['Noodles',          'Pulled, cut or pressed, and a local shape'],
  dumplings: ['Dumplings',        'A regional kind, and worth the queue'],
  nightlife: ['Nightlife',        'Still going at two in the morning'],
  shopping:  ['Shopping',         'A destination in itself'],
  skyline:   ['Skyline',          'Worth looking at, and from the right side'],
  modern:    ['Modern design',    'Built recently, and worth looking at'],
  hike:      ['Hiking',           'A walk with a view at the end'],
  stairs:    ['Stone stairs',     'Thousands of them, cut into the mountain'],
  cablecar:  ['Cable car',        'The way up, and a view on the way'],
  climb:     ['Summit climb',     'An overnight, or a guide, or both'],
  trek:      ['Trekking',         'Days of it, and a permit in places'],
  ski:       ['Skiing',           'Lifts, and snow from December'],
  karst:     ['Karst',            'Limestone towers, and the best of them'],
  gorge:     ['Gorge',            'Walls close together and a long way up'],
  cave:      ['Caves',            'Underground, and large'],
  desert:    ['Desert',           'Sand, gravel or both'],
  dunes:     ['Dunes',            'High enough to climb'],
  grassland: ['Grassland',        'Open country, and horses on it'],
  lake:      ['Lakeside',         'The water is the reason'],
  river:     ['On a river',       'A boat is part of it'],
  terrace:   ['Terraces',         'Worked by hand, and centuries old'],
  rural:     ['Farm country',     'Terraces, orchards and slow roads'],
  minority:  ['Minority culture', 'One of the fifty-five, and distinct'],
  crafts:    ['Crafts',           'Makers you can watch at the bench'],
  silk:      ['Silk',             'Reeled, woven or embroidered here'],
  porcelain: ['Porcelain',        'Kilns that have been firing for centuries'],
  opera:     ['Opera',            'A regional form, sung in a local dialect'],
  festival:  ['Festival',         'Worth timing a trip around'],
  film:      ['On screen',        'A film was shot here'],
  pandas:    ['Pandas',           'Wild, or in a breeding centre'],
  wildlife:  ['Wildlife',         'Animals you came to see'],
  birds:     ['Birdwatching',     'Worth carrying the binoculars'],
  flowers:   ['Blossom',          'A few weeks, and worth timing for'],
  autumn:    ['Autumn colour',    'The reason to come in October'],
  snow:      ['Snow country',     'Deep in winter, and some roads closed'],
  altitude:  ['Altitude',         'High enough to need a day to adjust'],
  beach:     ['Beach',            'Sand worth the journey'],
  swim:      ['Swimming',         'Water you will actually get into'],
  diving:    ['Diving',           'Worth bringing a certificate for'],
  island:    ['Island hopping',   'The boat is half the point'],
  ferry:     ['By ferry',         'Reached on the water'],
  trains:    ['By rail',          'The train is the better way in'],
  sleeper:   ['Sleeper train',    'An overnight, and part of the trip'],
  viewpoint: ['Viewpoint',        'The reason people climb the hill'],
  sunrise:   ['Sunrise',          'People get up for it'],
  sunset:    ['Sunset',           'People stop and watch it'],
  quiet:     ['Quiet',            'Still has empty mornings'],
  crowds:    ['Very busy',        'Go midweek, and out of the holidays'],
  holidays:  ['Avoid the holidays','Golden Week and new year fill it completely'],
  permit:    ['Permit needed',    'Arranged in advance, not on the day'],
  border:    ['Near the border',  'Check the current rules before going'],
  remote:    ['Remote',           'Getting there is most of the effort'],
  night:     ['After dark',       'It changes completely at night'],
  smog:      ['Air quality',      'Worth checking the reading before a long day out'],
  rebuilt:   ['Reconstructed',    'Not all of what you see is old'],
  sea:       ['On the sea',       'The water is part of the view'],
  waterfall: ['Waterfall',        'Worth the walk in'],
  spa:       ['Hot springs',      'Hot water, and somewhere to sit in it'],
  skyscraper:['Tall buildings',   'Among the tallest anywhere'],
  park:      ['National park', 'Gated, ticketed and worth a full day'],
  walls:     ['City walls', 'Still complete enough to walk'],
  pagoda:    ['Pagoda', 'A tower you can usually climb'],
  boat:      ['By boat', 'The water is how you see it'],
  camping:   ['Camping', 'A tent, or a bed in a yurt'],
  canyon:    ['Canyon', 'Walls close together and a long way up'],
  tomb:      ['Tombs', 'Dug, or deliberately left sealed'],
  tombs:     ['Tomb complex', 'Several of them, spread over farmland'],
  church:    ['Church', 'Built by missionaries or a concession'],
  seafood:   ['Seafood', 'Landed that morning'],
  memorial:  ['Memorial', 'Built to remember something difficult'],
  jungle:    ['Rainforest', 'Wet, loud and full of insects'],
  mangrove:  ['Mangrove', 'Tidal forest, walked on boardwalk'],
  bridge:    ['Bridge', 'Worth crossing slowly'],
  volcanic:  ['Volcanic', 'Cones, lava or hot ground'],
  snorkel:   ['Snorkelling', 'Reef within swimming distance'],
  site:      ['Archaeological site', 'Excavated, and open to walk through'],
  spring:    ['Hot springs', 'Hot water, and somewhere to sit in it'],
  limestone: ['Limestone', 'Pillars, pavements and caves'],
  walk:      ['An easy walk', 'Level ground, an hour or two'],
  bai:       ['Bai culture', 'Whitewashed houses and marble work'],
  cafe:      ['Cafes', 'Somewhere to sit for an afternoon'],
  cycle:     ['By bicycle', 'Flat enough, and rentals at the gate'],
  village:   ['Village', 'Small enough to walk end to end'],
  naxi:      ['Naxi culture', 'Their own script, music and architecture'],
  canals:    ['Water channels', 'Streets with water running beside them'],
  glacier:   ['Glacier', 'Ice you can get close to'],
  meadow:    ['Alpine meadow', 'Grass and flowers above the treeline'],
  guesthouse:['Guesthouses', 'Family-run, and the only beds there are'],
  monastery: ['Monastery', 'A working one, with monks in it'],
  frescoes:  ['Wall paintings', 'Original, and often unlit'],
  hani:      ['Hani culture', 'The people who cut the terraces'],
  mist:      ['Morning mist', 'Fills the valley, and clears by nine'],
  tropical:  ['Tropical', 'Warm all year, and wet half of it'],
  dai:       ['Dai culture', 'Closer to Thailand than to Beijing'],
  elephants: ['Wild elephants', 'Present, though not reliably seen'],
  drive:     ['A drive', 'The road is most of the point'],
  mosuo:     ['Mosuo culture', 'Matrilineal, and still so'],
  pilgrim:   ['Pilgrimage', 'People come to walk a circuit, not to look'],
  palace:    ['Palace', 'Court architecture, at scale'],
  debate:    ['Monastic debate', 'Held in the open, most afternoons'],
  camp:      ['Overnight camp', 'A tent or a yurt, and cold at night'],
  stars:     ['Night sky', 'Dark enough to see the Milky Way'],
  fort:      ['Fortress', 'Walls built to hold a frontier'],
  mosque:    ['Mosque', 'A working one, and the style is local'],
  fountain:  ['Fountain show', 'Set times, and crowded for them'],
  free:      ['No ticket', 'Free to walk in'],
  exposed:   ['Exposed sections', 'Chains, planks and a long drop'],
  relic:     ['Relic', 'An object people come a long way to see'],
  statues:   ['Stone statues', 'Carved figures lining an approach'],
  caves:     ['Cave dwellings', 'Cut into loess, and lived in'],
  loess:     ['Loess country', 'Wind-blown soil, cut into cliffs and gullies'],
  timed:     ['Timed ticket', 'Booked in advance, and enforced'],
  camel:     ['Camel ride', 'Short, and the usual way up a dune'],
  ruins:     ['Ruins', 'Left standing, and not rebuilt'],
  colours:   ['Coloured rock', 'Banded strata, best in low light'],
  geology:   ['Geology', 'The rock is the reason'],
  walkway:   ['Cliff walkway', 'Bolted to the rock, and narrow'],
  temple:    ['Temple', 'Still in use, with incense going'],
  halal:     ['Halal food', 'Hui or Uyghur kitchens'],
  butter:    ['Butter sculpture', 'Made in coloured yak butter, remade yearly'],
  salt:      ['Salt flats', 'Worked, and reflective when wet'],
  reflection:['Reflections', 'A mirror surface, in the right conditions'],
  forest:    ['Forest', 'Trees enough to change the light'],
  adventure: ['Active', 'Something to do rather than look at'],
  uyghur:    ['Uyghur culture', 'Turkic, Muslim, and its own cuisine'],
  livestock: ['Livestock market', 'Animals changing hands, early'],
  kyrgyz:    ['Kyrgyz herders', 'Yurts, and horses on the pasture'],
  tajik:     ['Tajik culture', 'Persian-speaking, on the Pamir side'],
  grapes:    ['Vineyards', 'Trellises, and raisins drying in sheds'],
  heat:      ['Extreme heat', 'Over forty in summer, and no shade'],
  karez:     ['Karez channels', 'Underground water, dug by hand'],
  minaret:   ['Minaret', 'Brickwork worth standing under'],
  mummies:   ['The Tarim mummies', 'Preserved by dry salt, and very old'],
  tuva:      ['Tuvan villages', 'Log houses, in the Altai'],
  kazakh:    ['Kazakh herders', 'Up to the summer pasture in June'],
  horse:     ['Horse riding', 'Hired by the hour on the grass'],
  tram:      ['Funicular tram', 'Steep, and running since the 1880s'],
  cheap:     ['Costs almost nothing', 'One of the best-value things to do'],
  crossing:  ['A crossing', 'Short, and the view is the point'],
  escalator: ['The escalator', 'Outdoor, and eight hundred metres long'],
  neon:      ['Neon', 'Signs stacked over the street'],
  portuguese:['Portuguese era', 'Pavements, churches and egg tarts']
};

/* ---------- the thirty-three regions ---------- */
const CN_REGIONS = {
  BJS: ['Beijing', '北京', 'urban',
    'Twenty-two million people on a grid laid out on a north-south axis in 1420, with the largest palace complex on earth in the middle of it and the Great Wall ninety minutes north.'],
  TJN: ['Tianjin', '天津', 'urban',
    'Beijing’s port, thirty minutes away on the fast train, with nine former European concessions along a river and an architecture that exists nowhere else in China.'],
  HEB: ['Hebei', '河北', 'rural',
    'The province that wraps around the capital, holding the best wild sections of the Great Wall, the Qing summer retreat at Chengde and the Ming tombs.'],
  SXI: ['Shanxi', '山西', 'historic',
    'A coal province that happens to hold the oldest timber buildings in China, the Yungang grottoes, a walled Ming city and a temple glued to a cliff face.'],
  NMG: ['Inner Mongolia', '内蒙古', 'grassland',
    'Grassland in the east and the Gobi in the west, with Genghis Khan’s cenotaph, singing dunes at Badain Jaran and a city built for a million people that nobody moved into.'],
  LNG: ['Liaoning', '辽宁', 'urban',
    'The Manchu homeland, with the palace the Qing ruled from before they took Beijing, the port at Dalian and the eastern end of the Ming wall running into the sea.'],
  JIL: ['Jilin', '吉林', 'snow',
    'The northeast’s mountain province, with a crater lake on the Korean border, the best skiing in China and rime ice on the trees along the Songhua in January.'],
  HLJ: ['Heilongjiang', '黑龙江', 'snow',
    'The far northeast, where it reaches minus thirty, with a Russian-built city on the Songhua, an ice festival built out of river blocks and Siberian tigers in a reserve.'],
  SHA: ['Shanghai', '上海', 'urban',
    'Twenty-six million people either side of a river, with a mile of 1920s banking houses on one bank and the tallest skyline in China on the other.'],
  JSU: ['Jiangsu', '江苏', 'canal',
    'The lower Yangtze: Suzhou’s classical gardens and silk, Nanjing’s Ming walls and its tomb, and the canal towns the Grand Canal was dug to serve.'],
  ZHJ: ['Zhejiang', '浙江', 'water',
    'West Lake at Hangzhou, the tea terraces behind it, the Buddhist island of Putuoshan offshore, and the water towns of the delta north of Ningbo.'],
  ANH: ['Anhui', '安徽', 'mountain',
    'Huangshan, the granite range that every Chinese landscape painting descends from, with the Hui merchant villages and white-walled courtyard houses below it.'],
  FUJ: ['Fujian', '福建', 'rural',
    'The southeast coast facing Taiwan: Hakka earthen roundhouses inland, a colonial island at Xiamen, and the oolong mountains of Wuyishan.'],
  JXI: ['Jiangxi', '江西', 'rural',
    'The province everybody passes through, holding the porcelain kilns at Jingdezhen, the rape-flower villages of Wuyuan and the sandstone pillars of Sanqingshan.'],
  SDG: ['Shandong', '山东', 'coast',
    'Confucius was born here and Taishan, the first of the sacred mountains, is climbed here, with a German-built brewery city on the coast below.'],
  HEN: ['Henan', '河南', 'historic',
    'The old centre of the Chinese world: the Longmen grottoes at Luoyang, the Shaolin temple, and four ancient capitals within two hours of each other.'],
  HUB: ['Hubei', '湖北', 'river',
    'The middle Yangtze, with the dam that drowned the gorges, the Taoist peaks of Wudangshan and the city the 1911 revolution started in.'],
  HUN: ['Hunan', '湖南', 'karst',
    'Mao’s province, and the sandstone pillars at Zhangjiajie that Avatar borrowed, with Fenghuang’s stilt houses on a river and chilli in everything.'],
  GDG: ['Guangdong', '广东', 'urban',
    'The Cantonese south: Guangzhou’s food and its two-thousand-year trading history, Shenzhen built from nothing since 1980, and the watchtowers of Kaiping.'],
  GXI: ['Guangxi', '广西', 'karst',
    'The limestone towers of the Li river between Guilin and Yangshuo, the Longji terraces above them, and the largest waterfall in Asia on the Vietnamese border.'],
  HAI: ['Hainan', '海南', 'beach',
    'A tropical island the size of Belgium at the southern end of the country, with resorts on the south coast, rainforest in the middle and Li villages in it.'],
  CQG: ['Chongqing', '重庆', 'urban',
    'Thirty million people in a municipality built on hills above the confluence of two rivers, with the hottest hotpot in China and a Buddhist cliff an hour out.'],
  SCH: ['Sichuan', '四川', 'mountain',
    'A fertile basin ringed by mountains, with the pandas, the giant Buddha at Leshan, and a western half that is Tibetan plateau at four thousand metres.'],
  GZH: ['Guizhou', '贵州', 'karst',
    'The poorest and greenest province: karst, waterfalls, and the densest concentration of Miao and Dong villages in the country.'],
  YUN: ['Yunnan', '云南', 'mountain',
    'The most varied province in China: the Tibetan north at Shangri-La, old towns at Lijiang and Dali, rice terraces in the south and twenty-five of the fifty-five minorities.'],
  XZG: ['Tibet', '西藏', 'plateau',
    'The plateau at four thousand metres, with the Potala above Lhasa, the monasteries of Shigatse and Gyantse, and the north face of Everest at the end of a road.'],
  SHX: ['Shaanxi', '陕西', 'historic',
    'Xi’an was the eastern end of the Silk Road and the capital for a thousand years, with the terracotta army twenty-five miles out and the loess plateau to the north.'],
  GSU: ['Gansu', '甘肃', 'desert',
    'A thousand-kilometre corridor between two deserts that the Silk Road ran down, with the Mogao caves at Dunhuang and the wall’s western end at Jiayuguan.'],
  QHI: ['Qinghai', '青海', 'plateau',
    'The northeastern plateau, with the largest salt lake in China, a Tibetan monastery town, and the railway to Lhasa running across it at five thousand metres.'],
  NXA: ['Ningxia', '宁夏', 'desert',
    'A small Hui Muslim region on the Yellow River between desert and mountain, with the tombs of a vanished empire and a wine industry nobody expects.'],
  XJG: ['Xinjiang', '新疆', 'desert',
    'A sixth of China, Turkic and Muslim, with the Taklamakan in the middle, the Tian Shan above it, and Kashgar closer to Baghdad than to Beijing.'],
  HKG: ['Hong Kong', '香港', 'urban',
    'Seven and a half million people on a harbour, with the densest skyline on earth, and three quarters of the territory still country park behind it.'],
  MAC: ['Macau', '澳門', 'urban',
    'Portuguese for four hundred and forty-two years, now the largest gambling economy in the world, with a baroque church facade and the best pastries in Asia.']
};

/* ---------- the places ---------- */
const CN_PLACES = {

  /* ===== BEIJING ===== */
  'BJS-forbidden-city': ['The Forbidden City','BJS','palace',39.9163,116.3972,10,['urban'],['family','couple','solo'],['unesco','imperial','museum','history','crowds','holidays'],
    'Nine hundred and eighty buildings on seventy-two hectares, the court of twenty-four emperors from 1420 to 1912, and the largest surviving palace complex in the world.'],
  'BJS-great-wall-mutianyu': ['Mutianyu','BJS','wall',40.4319,116.5704,9,['mountain','forest'],['family','couple','solo'],['unesco','wall','hike','cablecar','viewpoint','crowds'],
    'The best-restored accessible section of the wall, ninety minutes north, with twenty-two watchtowers on a forested ridge, a cable car up and a toboggan down.'],
  'BJS-great-wall-jinshanling': ['Jinshanling','BJS','wall',40.6780,117.2440,9,['mountain'],['couple','solo','friends'],['unesco','wall','hike','quiet','viewpoint'],
    'Two and a half hours northeast, where the restoration stops partway along and the walk continues onto unrepaired wall, which is the section worth the extra drive.'],
  'BJS-temple-of-heaven': ['The Temple of Heaven','BJS','temple',39.8822,116.4066,8,['urban'],['family','couple','solo'],['unesco','imperial','taoist','quiet','history'],
    'The altar complex where the emperor made the annual sacrifice for the harvest, with a round hall of 1420 built entirely of wood without nails, in a park the city exercises in.'],
  'BJS-summer-palace': ['The Summer Palace','BJS','palace',39.9999,116.2755,9,['urban','water'],['family','couple','solo'],['unesco','imperial','garden','lake','crowds'],
    'Two hundred and ninety hectares of lake and hill laid out as a landscape garden for the court, with a seven-hundred-metre covered walkway along the water.'],
  'BJS-hutongs': ['The hutongs','BJS','hutong',39.9400,116.3950,8,['urban'],['couple','solo','family'],['hutong','oldtown','streetfood','quiet','history'],
    'The grey-walled lanes of courtyard houses that most of the old city was, now reduced to a few protected districts around the Drum Tower and the lakes.'],
  'BJS-tiananmen': ['Tiananmen Square','BJS','quarter',39.9055,116.3976,7,['urban'],['family','solo','couple'],['revolution','history','imperial','crowds'],
    'Forty-four hectares of paving, the largest public square in the world, with the Great Hall on one side, Mao’s mausoleum in the middle and the palace gate at the north end.'],
  'BJS-798': ['798 Art District','BJS','quarter',39.9840,116.4950,6,['urban'],['couple','solo','friends'],['modern','museum','quiet','shopping'],
    'A disused East German-built electronics factory in the northeast that artists moved into from 2002, now galleries, studios and the odd luxury shop.'],
  'BJS-lama-temple': ['The Lama Temple','BJS','temple',39.9470,116.4110,7,['urban'],['couple','solo','family'],['tibetan','buddhist','imperial','quiet'],
    'A Tibetan Buddhist monastery in the middle of Beijing, still working, with an eighteen-metre Maitreya carved from a single sandalwood trunk.'],
  'BJS-ming-tombs': ['The Ming Tombs','BJS','tomb',40.2500,116.2300,6,['rural','mountain'],['couple','solo','family'],['unesco','imperial','history','quiet'],
    'Thirteen emperors buried in a valley north of the city, approached along a seven-kilometre spirit way lined with stone animals, with one tomb excavated and open.'],
  'BJS-houhai': ['Houhai & the lakes','BJS','quarter',39.9390,116.3830,7,['urban','water'],['couple','friends','family'],['hutong','nightlife','night','food','lake'],
    'Three connected lakes north of the palace with hutongs around them, which are quiet in the morning, full of bars by nine, and skated on in January.'],
  'BJS-jingshan': ['Jingshan Park','BJS','viewpoint',39.9250,116.3940,6,['urban'],['family','couple','solo'],['viewpoint','imperial','quiet','sunset'],
    'An artificial hill directly north of the palace, built from the earth dug out of its moat, with the only view that shows you the whole of the Forbidden City at once.'],
  'BJS-national-museum': ['The National Museum','BJS','museum',39.9050,116.4010,7,['urban'],['solo','couple','family'],['museum','history','imperial','revolution'],
    'The largest museum building in the world on Tiananmen Square, with a very good bronze and ceramics sequence and a modern history wing written from one point of view.'],
  'BJS-peking-duck': ['Peking duck','BJS','market',39.9100,116.4150,7,['urban'],['family','couple','friends'],['food','imperial','streetfood'],
    'A bird raised for the purpose, air-dried, hung in a fruitwood oven and carved at the table into skin, meat and pancake, which takes forty minutes to order and an hour to eat.'],
  'BJS-panjiayuan': ['Panjiayuan','BJS','market',39.8760,116.4580,5,['urban'],['solo','couple','family'],['market','crafts','shopping','quiet'],
    'The antique and curio market in the southeast, three thousand stalls at the weekend, where most of it is reproduction and the fun is in the sorting.'],
  'BJS-fragrant-hills': ['The Fragrant Hills','BJS','park',39.9960,116.1900,6,['mountain','forest'],['family','couple','solo'],['autumn','hike','viewpoint','crowds','cablecar'],
    'A park in the western hills with a Qing hunting lodge, a Tibetan-style temple and maples that turn in the last fortnight of October, when the whole city comes.'],
  'BJS-capital-museum': ['The Capital Museum','BJS','museum',39.9070,116.3270,5,['urban'],['solo','couple','family'],['museum','history','hutong','quiet'],
    'A city museum that is much better than the national one on the subject of Beijing itself: the water supply, the wall, the hutong and the folk customs.'],
  'BJS-nanluoguxiang': ['Nanluoguxiang','BJS','hutong',39.9370,116.4030,6,['urban'],['family','couple','friends'],['hutong','shopping','streetfood','crowds','night'],
    'The most commercialised of the hutongs, eight hundred metres of shops and snack stalls, with sixteen quieter lanes running off it that are the actual reason to come.'],
  'BJS-olympic-park': ['The Olympic Park','BJS','quarter',40.0030,116.3900,5,['urban'],['family','couple','solo'],['modern','skyline','night','quiet'],
    'The 2008 stadium and swimming hall, which are genuinely good buildings and almost empty on a weekday, with the 2022 winter venues beside them.'],
  'BJS-cbd-skyline': ['The CBD','BJS','quarter',39.9140,116.4610,5,['urban'],['solo','couple','friends'],['modern','skyline','skyscraper','night','nightlife'],
    'The business district east of the centre, with the CCTV headquarters that loops over itself and the city’s tallest tower above a subway interchange.'],
  'BJS-yuanmingyuan': ['Yuanmingyuan','BJS','park',40.0080,116.2980,5,['urban','water'],['solo','couple','family'],['imperial','history','war','quiet','park'],
    'The old Summer Palace, a garden of three hundred and fifty hectares that British and French troops looted and burned in 1860, left as ruins on purpose.'],
  'BJS-dashilan': ['Dashilan & Qianmen','BJS','quarter',39.8950,116.3950,5,['urban'],['family','couple','solo'],['oldtown','market','streetfood','rebuilt','history'],
    'The old commercial street south of Tiananmen, with century-old shops selling tea, silk, shoes and medicine, and a rebuilt frontage that divides opinion.'],

  /* ===== TIANJIN ===== */
  'TJN-wudadao': ['Wudadao','TJN','quarter',39.1120,117.2010,6,['urban'],['couple','solo','family'],['colonial','quiet','history','modern'],
    'Five avenues of 1920s villas in British, French, Italian and German styles, built in the concessions, and the best-preserved colonial-era district in China.'],
  'TJN-italian-quarter': ['The Italian quarter','TJN','quarter',39.1420,117.2050,5,['urban','water'],['couple','family','solo'],['colonial','night','food','history'],
    'The only Italian concession Italy ever had in Asia, a few blocks of 1900s townhouses by the river, restored and now mostly restaurants.'],
  'TJN-ancient-culture-street': ['Ancient Culture Street','TJN','market',39.1480,117.1900,4,['urban','water'],['family','couple','solo'],['market','crafts','rebuilt','streetfood'],
    'A rebuilt Qing-style shopping street by the river selling clay figures, kites and dough sculpture, which are the three crafts the city is actually known for.'],
  'TJN-panshan': ['Panshan','TJN','mountain',40.0300,117.2500,4,['mountain','forest'],['family','couple','solo'],['buddhist','hike','stairs','quiet','viewpoint'],
    'A mountain an hour north with temples up it, which the Qianlong emperor visited thirty-two times, and which almost no foreign visitor has heard of.'],

  /* ===== HEBEI ===== */
  'HEB-chengde': ['Chengde','HEB','palace',40.9870,117.9390,8,['mountain','rural'],['couple','family','solo'],['unesco','imperial','tibetan','quiet','history'],
    'The Qing summer capital, a five-hundred-hectare walled park with a palace in it and eight outlying temples around, including a copy of the Potala at a third scale.'],
  'HEB-putuo-zongcheng': ['Putuo Zongcheng','HEB','monastery',40.9990,117.9290,7,['mountain'],['couple','solo','family'],['unesco','tibetan','imperial','quiet'],
    'The Little Potala at Chengde, built in 1771 for the Qianlong emperor’s sixtieth birthday and to receive the Mongol and Tibetan nobility, at a third of Lhasa’s scale.'],
  'HEB-jiankou': ['Jiankou','HEB','wall',40.4480,116.4580,8,['mountain','forest'],['friends','solo','couple'],['wall','hike','quiet','viewpoint','remote'],
    'Unrestored wall northwest of Mutianyu, white brick collapsing into forest, with a steep scramble on loose stone and no barriers anywhere. Serious walking.'],
  'HEB-gubeikou': ['Gubeikou','HEB','wall',40.6900,117.1600,7,['mountain','rural'],['solo','couple','friends'],['wall','hike','quiet','history','rural'],
    'A wall section with a village built into it and a Ming garrison town beside it, which saw fighting in 1933, and where the walk is along ridge and through farmland.'],
  'HEB-shanhaiguan': ['Shanhaiguan','HEB','fort',40.0100,119.7500,6,['water','urban'],['family','couple','solo'],['wall','history','sea','walls'],
    'The eastern end of the Ming wall, where it runs into the Bohai Sea at the Old Dragon’s Head, with a walled garrison town behind it called the First Pass under Heaven.'],
  'HEB-zhengding': ['Zhengding','HEB','temple',38.1450,114.5700,5,['rural','urban'],['solo','couple'],['buddhist','history','pagoda','quiet'],
    'A town with four Tang and Song pagodas of four different types within a few streets, and a temple holding a twenty-two-metre bronze Guanyin from 971.'],
  'HEB-qingdong-tombs': ['The Eastern Qing Tombs','HEB','tomb',40.1990,117.6600,5,['rural','mountain'],['couple','solo'],['unesco','imperial','history','quiet'],
    'Five emperors and fifteen empresses buried in a valley east of Beijing, with Cixi’s tomb open and carved in a detail the Ming tombs never attempted.'],
  'HEB-baiyangdian': ['Baiyangdian','HEB','lake',38.8900,115.9800,4,['water','rural'],['family','couple','solo'],['lake','boat','birds','quiet','war'],
    'A three-hundred-square-kilometre reed marsh south of Beijing with villages on islands in it, a guerrilla history from the 1940s, and punt trips through the channels.'],

  /* ===== SHANXI ===== */
  'SXI-pingyao': ['Pingyao','SXI','town',37.7820,112.1740,9,['rural','urban'],['couple','family','solo'],['unesco','oldtown','walls','quiet','history','crafts'],
    'A complete Ming walled city, six kilometres of rampart around four thousand courtyard houses, which was China’s banking centre in the nineteenth century.'],
  'SXI-yungang': ['The Yungang Grottoes','SXI','grottoes',40.1100,113.1330,9,['rural'],['couple','family','solo'],['unesco','grottoes','buddhist','history','silkroad'],
    'Fifty-three caves cut into sandstone from 460, holding fifty-one thousand statues, including a seventeen-metre seated Buddha, and the first great Buddhist art in China.'],
  'SXI-hanging-temple': ['The Hanging Temple','SXI','temple',39.6670,113.7050,8,['mountain'],['couple','family','solo'],['buddhist','taoist','confucian','viewpoint','crowds'],
    'Forty halls pinned to a cliff face fifty metres above a gorge on oak beams, built in 491, and the only temple in China that honours all three traditions at once.'],
  'SXI-wutaishan': ['Wutaishan','SXI','mountain',39.0100,113.5900,8,['mountain','forest'],['solo','couple','family'],['unesco','buddhist','tibetan','stairs','quiet','altitude'],
    'The most sacred Buddhist mountain in China, five flat peaks at around three thousand metres with over fifty working monasteries, both Chinese and Tibetan, in the valley.'],
  'SXI-foguang': ['Foguang Temple','SXI','temple',38.8700,113.3900,7,['rural','mountain'],['solo','couple'],['buddhist','history','quiet','remote'],
    'A hall of 857 that is the oldest substantial timber building in China, found by Liang Sicheng in 1937, with its original Tang statues still inside it.'],
  'SXI-datong': ['Datong','SXI','city',40.0760,113.3000,5,['urban'],['solo','couple','family'],['buddhist','rebuilt','walls','noodles','history'],
    'A coal city that rebuilt its entire Ming wall and old quarter from scratch in the 2010s, which is either admirable or absurd, and the base for Yungang and the Hanging Temple.'],
  'SXI-mount-heng': ['Northern Hengshan','SXI','mountain',39.6700,113.7400,5,['mountain'],['couple','solo','friends'],['taoist','hike','stairs','viewpoint','quiet'],
    'The northern of the five Taoist sacred mountains, with temples up a two-thousand-metre ridge and the Hanging Temple at the mouth of its gorge.'],
  'SXI-qiao-family': ['The Qiao family compound','SXI','village',37.5800,112.3100,5,['rural'],['family','couple','solo'],['oldtown','history','film','crafts'],
    'A merchant family’s walled compound of three hundred and thirteen rooms in six courtyards, used as the location for Raise the Red Lantern.'],
  'SXI-taiyuan': ['Taiyuan & Jinci','SXI','temple',37.7080,112.4420,5,['urban','rural'],['solo','couple','family'],['buddhist','taoist','museum','history','noodles'],
    'The provincial capital, with the Jinci temple complex on its edge holding Song-dynasty halls and painted clay attendant figures from 1087 that are the best of their period.'],
  'SXI-mianshan': ['Mianshan','SXI','mountain',36.8300,111.7500,4,['mountain','canyon'],['family','couple','friends'],['taoist','hike','cablecar','waterfall','quiet'],
    'A gorge system with temples built into caves in the cliffs, cable cars between them, and a waterfall at the head of it, almost unknown outside the province.'],

  /* ===== INNER MONGOLIA ===== */
  'NMG-xilamuren': ['The Xilamuren grassland','NMG','grassland',41.3500,111.2000,6,['rural'],['family','friends','couple'],['grassland','minority','camping','quiet','rural'],
    'Open steppe two hours north of Hohhot where the ger camps are, with horses, wrestling and a great deal of mutton, and grass that is green only from June to August.'],
  'NMG-badain-jaran': ['Badain Jaran','NMG','dunes',39.7800,102.4000,8,['desert'],['friends','solo','couple'],['desert','dunes','remote','lake','quiet','camping'],
    'The third largest desert in China, with dunes to five hundred metres that are among the tallest on earth, and over a hundred spring-fed lakes between them.'],
  'NMG-hohhot': ['Hohhot','NMG','city',40.8420,111.7490,5,['urban'],['solo','couple','family'],['islam','buddhist','minority','museum','food'],
    'The provincial capital, with a Tibetan-style monastery, a Hui Muslim quarter, a good museum of the grassland cultures and the best milk tea in China.'],
  'NMG-genghis-khan': ['The Genghis Khan Mausoleum','NMG','site',39.3600,109.7900,5,['rural'],['family','solo','couple'],['history','minority','museum','quiet'],
    'A cenotaph rather than a grave, since nobody knows where he is buried, with a 1950s hall in Mongolian style and a very large modern complex beside it.'],
  'NMG-ordos': ['Ordos & Kangbashi','NMG','city',39.6080,109.7810,4,['urban','desert'],['solo','couple'],['modern','quiet','desert','history'],
    'A district built from coal money in the 2000s for a million people, with squares, museums and opera houses, which stood almost empty for a decade and is slowly filling.'],
  'NMG-hulunbuir': ['Hulunbuir','NMG','grassland',49.2000,119.7000,6,['rural','forest'],['family','friends','couple'],['grassland','minority','remote','birds','camping'],
    'The best grassland in China, in the far northeast near the Russian border, with rivers winding through it, Ewenki reindeer herders and a short summer.'],
  'NMG-resonant-sand': ['Resonant Sand Gorge','NMG','dunes',39.8500,109.5000,4,['desert'],['family','friends'],['dunes','desert','crowds'],
    'A dune at the edge of the Kubuqi desert that hums when sand slides down it, with camel rides, sand-boarding and a cable car, aimed squarely at domestic coach tours.'],

  /* ===== LIAONING ===== */
  'LNG-shenyang-palace': ['Shenyang Imperial Palace','LNG','palace',41.7990,123.4540,6,['urban'],['solo','couple','family'],['unesco','imperial','history','museum'],
    'The palace the Manchus ruled from before they took Beijing in 1644, smaller than the Forbidden City and more Manchu in plan, with a tent-shaped throne hall.'],
  'LNG-dalian': ['Dalian','LNG','city',38.9140,121.6180,5,['urban','water'],['family','couple','friends'],['colonial','sea','beach','food','modern'],
    'A port built by Russia and run by Japan for forty years, with a Russian street, a European square, cliff paths along the coast and the best seafood in the northeast.'],
  'LNG-lushun': ['Lüshun','LNG','fort',38.8100,121.2600,5,['water','urban'],['solo','couple'],['war','history','colonial','sea'],
    'Port Arthur, where the 1904 siege was fought, with the battlefield hills, a Russian-built prison the Japanese then used, and a naval base that was closed to foreigners until 2009.'],
  'LNG-bingyu': ['Bingyu Valley','LNG','canyon',40.4200,122.6500,4,['canyon','water','forest'],['family','couple','friends'],['canyon','autumn','river','boat','quiet'],
    'A gorge of granite pillars and still water north of Dalian, boated through, which is at its best in the second half of October.'],
  'LNG-benxi': ['Benxi Water Cave','LNG','cave',41.3600,124.1500,4,['canyon','water'],['family','couple','solo'],['cave','river','boat','quiet'],
    'A limestone cave with a three-kilometre underground river that you go up by boat, which keeps nine degrees all year and is the longest of its kind in China.'],

  /* ===== JILIN ===== */
  'JIL-changbaishan': ['Changbaishan','JIL','lake',42.0000,128.0570,8,['mountain','water','forest'],['couple','family','friends'],['lake','viewpoint','hike','snow','border','spa'],
    'A caldera lake at twenty-two hundred metres on the North Korean border, half in each country, with the deepest water in China and cloud over it most days.'],
  'JIL-rime': ['The Songhua rime','JIL','viewpoint',43.8700,126.5500,6,['water','forest'],['couple','solo','family'],['snow','quiet','sunrise','autumn'],
    'Where the river stays unfrozen below a dam and the vapour freezes onto the willows along the bank, which happens on about sixty mornings between December and February.'],
  'JIL-beidahu': ['Beidahu','JIL','mountain',43.5700,127.3500,5,['mountain','forest'],['friends','family','couple'],['ski','snow','hike'],
    'One of the two serious ski areas in China, with real vertical, real snow from December to March, and a fraction of the crowds of the Beijing resorts.'],
  'JIL-jilin-city': ['Jilin city','JIL','city',43.8380,126.5490,4,['urban','water'],['solo','couple','family'],['snow','food','quiet','river'],
    'A city on a bend of the Songhua, the base for the rime and the ski areas, with a meteorite museum holding the largest stone meteorite ever recovered.'],
  'JIL-ji-an': ['Ji’an','JIL','tomb',41.1200,126.1900,5,['rural','water'],['solo','couple'],['unesco','history','tomb','border','quiet'],
    'The Goguryeo capital on the Yalu, with stepped stone tombs, painted burial chambers and a six-metre stele of 414 recording the kingdom’s conquests.'],

  /* ===== HEILONGJIANG ===== */
  'HLJ-harbin-ice': ['The Harbin Ice Festival','HLJ','city',45.7700,126.6300,8,['urban','water'],['family','couple','friends'],['snow','festival','night','crowds','modern'],
    'Full-scale buildings cut from Songhua river ice and lit from inside, assembled each January on a site of six hundred thousand square metres at minus twenty-five.'],
  'HLJ-harbin': ['Harbin','HLJ','city',45.8030,126.5350,6,['urban','water'],['solo','couple','family'],['colonial','church','food','snow','history'],
    'A city Russia built in 1898 for the railway, with an onion-domed cathedral, a cobbled central street, Russian bread and a serious vodka habit in January.'],
  'HLJ-siberian-tigers': ['The Siberian Tiger Park','HLJ','reserve',45.8600,126.4800,5,['forest'],['family','solo','couple'],['wildlife','quiet'],
    'A breeding centre north of Harbin holding several hundred Amur tigers, visited in a caged bus, which raises questions the signage does not answer.'],
  'HLJ-wudalianchi': ['Wudalianchi','HLJ','lake',48.7200,126.1300,5,['volcanic','water','forest'],['couple','family','solo'],['lake','spa','quiet','birds','autumn'],
    'Five lakes dammed by lava flows with fourteen volcanic cones around them, mineral springs people drink from, and almost no foreign visitors.'],
  'HLJ-mohe': ['Mohe','HLJ','town',52.9700,122.5300,5,['forest','rural'],['solo','friends','couple'],['remote','border','snow','quiet','night'],
    'The northernmost town in China on the Russian border, where it reaches minus forty, with the aurora occasionally visible and the shortest night of the year in June.'],
  'HLJ-yabuli': ['Yabuli','HLJ','mountain',44.4000,128.6300,4,['mountain','forest'],['friends','family'],['ski','snow','quiet'],
    'The largest ski resort in China by area, built for the 1996 Asian Winter Games, with a long season and a lot of empty piste midweek.'],

  /* ===== SHANGHAI ===== */
  'SHA-bund': ['The Bund','SHA','quarter',31.2400,121.4900,9,['urban','water'],['couple','family','solo'],['colonial','skyline','night','history','crowds'],
    'A mile and a half of 1920s banks, trading houses and hotels along the Huangpu, built when this was the fifth-largest city in the world, facing the new skyline across the water.'],
  'SHA-pudong': ['Pudong & the towers','SHA','quarter',31.2350,121.5050,8,['urban','water'],['family','couple','friends'],['skyline','skyscraper','modern','night','viewpoint'],
    'Farmland in 1990, now the skyline on the postcards, with the six-hundred-and-thirty-two-metre Shanghai Tower, a pearl-shaped television mast and an observation deck on each.'],
  'SHA-yu-garden': ['Yu Garden','SHA','garden',31.2270,121.4920,7,['urban'],['family','couple','solo'],['garden','oldtown','crowds','crafts','streetfood'],
    'A Ming merchant’s garden of 1559 in the old city, two hectares of rockery, pools and pavilions, with a bazaar around it that is rebuilt and very busy.'],
  'SHA-french-concession': ['The former French Concession','SHA','quarter',31.2150,121.4600,8,['urban'],['couple','solo','friends'],['colonial','quiet','food','nightlife','shopping'],
    'Plane-tree streets of 1920s villas and shikumen terraces south of the centre, now the best eating, drinking and walking in the city.'],
  'SHA-shanghai-museum': ['The Shanghai Museum','SHA','museum',31.2290,121.4750,8,['urban'],['solo','couple','family'],['museum','history','porcelain','quiet'],
    'The best-curated collection in China: bronzes, ceramics, painting, calligraphy, seals and furniture, each in its own gallery, and free.'],
  'SHA-tianzifang': ['Tianzifang','SHA','quarter',31.2080,121.4660,6,['urban'],['couple','solo','friends'],['oldtown','crafts','shopping','food','crowds'],
    'A block of 1930s shikumen lanes in the old concession converted into studios, galleries and small shops, which is crowded and still better than Xintiandi.'],
  'SHA-zhujiajiao': ['Zhujiajiao','SHA','canal',31.1120,121.0520,6,['water','rural'],['family','couple','solo'],['canal','oldtown','boat','crowds','rebuilt'],
    'A canal town an hour west inside the municipality, with thirty-six stone bridges, one of them a five-arch span of 1571, and a lot of day visitors.'],
  'SHA-power-station': ['The Power Station of Art','SHA','museum',31.1900,121.4860,6,['urban','water'],['solo','couple'],['modern','museum','quiet','river'],
    'A 1985 coal power station on the south bank turned into China’s first state-run contemporary art museum, with a chimney kept as a thermometer.'],
  'SHA-west-bund': ['The West Bund','SHA','quarter',31.1800,121.4500,6,['urban','water'],['couple','solo','friends'],['modern','museum','river','quiet','night'],
    'A former industrial riverfront south of the centre, now a run of private art museums, a long promenade and the quietest good walk in Shanghai.'],
  'SHA-nanjing-road': ['Nanjing Road','SHA','market',31.2350,121.4750,5,['urban'],['family','friends'],['shopping','crowds','night','streetfood'],
    'The main shopping street from the Bund to People’s Square, pedestrianised for part of it, which is two million people a day at the weekend.'],
  'SHA-jing-an': ['Jing’an Temple & the lanes','SHA','temple',31.2250,121.4450,5,['urban'],['solo','couple','family'],['buddhist','modern','quiet','shopping'],
    'A working Buddhist temple rebuilt in 1983 with a fifteen-tonne silver Buddha, standing directly among office towers, with the old lane housing a street behind.'],
  'SHA-longhua': ['Longhua Temple','SHA','temple',31.1760,121.4480,5,['urban'],['solo','couple','family'],['buddhist','history','quiet','pagoda'],
    'The oldest and largest temple in the city, with a brick pagoda of 977 beside it, a memorial to those executed here in the 1920s and 30s, and very few visitors.'],
  'SHA-moganshan': ['M50 & Suzhou Creek','SHA','quarter',31.2500,121.4500,5,['urban','water'],['solo','couple'],['modern','museum','river','quiet'],
    'A former textile mill on the creek that became the city’s first gallery district, with the warehouse conversions along the water either side of it.'],
  'SHA-sheshan': ['Sheshan','SHA','church',31.0900,121.1900,4,['rural','forest'],['solo','couple','family'],['church','viewpoint','quiet','history'],
    'A basilica of 1925 on the only hill in the Shanghai plain, a Marian pilgrimage site with an observatory beside it that has been recording since 1900.'],
  'SHA-shanghai-food': ['Shanghai food','SHA','market',31.2200,121.4700,7,['urban'],['family','couple','friends'],['food','streetfood','dumplings','seafood'],
    'Soup dumplings taken from the steamer with a straw, pan-fried shengjianbao, hairy crab from October to December, and a sweetness in the braising the rest of China teases it for.'],
  'SHA-propaganda-museum': ['The Propaganda Poster Centre','SHA','museum',31.2050,121.4320,5,['urban'],['solo','couple'],['museum','revolution','history','quiet'],
    'A private collection of several thousand posters from 1949 to 1979 in the basement of an apartment block, which is both a design archive and a political history.'],

  /* ===== JIANGSU ===== */
  'JSU-suzhou-gardens': ['The Suzhou gardens','JSU','garden',31.3230,120.6290,9,['urban','water'],['couple','family','solo'],['unesco','garden','quiet','history','crowds'],
    'Nine classical gardens on the UNESCO list in one city, built by scholars and merchants from the eleventh century on, of which the Humble Administrator’s is the largest.'],
  'JSU-suzhou': ['Suzhou','JSU','city',31.2990,120.5850,8,['urban','water'],['couple','family','solo'],['canal','silk','oldtown','food','crafts'],
    'A canal city of two and a half thousand years, the silk capital of China, with Pingjiang Road’s water lanes on one side and a glass business district on the other.'],
  'JSU-tongli': ['Tongli','JSU','canal',31.1620,120.7200,6,['water','rural'],['couple','family','solo'],['canal','oldtown','boat','garden','quiet'],
    'A canal town outside Suzhou with forty-nine stone bridges, a Qing garden, and enough back lanes that you can get away from the tour groups in ten minutes.'],
  'JSU-nanjing': ['Nanjing','JSU','city',32.0600,118.7960,8,['urban','water'],['solo','couple','family'],['walls','history','war','museum','food','imperial'],
    'The southern capital, six times in its history, with the longest city wall in the world, the Ming founder’s tomb and the memorial to the 1937 massacre.'],
  'JSU-nanjing-wall': ['The Nanjing city wall','JSU','walls',32.0500,118.7800,7,['urban'],['couple','solo','family'],['walls','imperial','viewpoint','history','quiet'],
    'Twenty-five of the original thirty-five kilometres still standing, built from 1366 with the brickmakers’ names stamped on them, and walkable in long sections.'],
  'JSU-nanjing-massacre': ['The Nanjing Massacre Memorial','JSU','museum',32.0330,118.7410,7,['urban'],['solo','couple'],['war','museum','memorial','history'],
    'Built over a mass grave, documenting the six weeks after the city fell in December 1937, and among the most affecting museums in the country.'],
  'JSU-ming-xiaoling': ['The Ming Xiaoling','JSU','tomb',32.0600,118.8400,6,['forest','urban'],['couple','family','solo'],['unesco','imperial','history','autumn','quiet'],
    'The tomb of the Ming founder on Purple Mountain, with a spirit way that curves rather than running straight, lined with stone elephants and camels.'],
  'JSU-yangzhou': ['Yangzhou','JSU','city',32.3940,119.4130,6,['urban','water'],['couple','solo','family'],['canal','garden','food','quiet','history'],
    'A Grand Canal city that was the salt-trade capital, with the Slender West Lake, a garden of bamboo and rock, and the best breakfast dim sum north of Guangzhou.'],
  'JSU-zhouzhuang': ['Zhouzhuang','JSU','canal',31.1150,120.8500,6,['water','rural'],['family','couple','solo'],['canal','oldtown','boat','crowds','rebuilt'],
    'The best-known of the canal towns and the most visited, with two Ming bridges crossing at right angles, which is the image on every poster for the region.'],
  'JSU-wuxi': ['Wuxi & Lake Tai','JSU','lake',31.4910,120.3120,5,['water','urban'],['family','couple','solo'],['lake','garden','tea','quiet','boat'],
    'A city on the third largest freshwater lake in China, with a lakeside park of plum blossom in March and the rock gardens the lake’s limestone supplied.'],
  'JSU-xuzhou': ['Xuzhou','JSU','tomb',34.2610,117.1850,4,['urban','rural'],['solo','couple'],['tomb','museum','history','quiet'],
    'A city at an old strategic crossroads, with Han dynasty tombs cut into rock, a terracotta army of its own at a tenth scale, and almost no visitors.'],
  'JSU-lianyungang': ['Lianyungang & Yuntaishan','JSU','mountain',34.6000,119.2200,3,['mountain','water'],['family','solo'],['hike','sea','quiet','history'],
    'A port with a mountain behind it that is said to be the Monkey King’s home in Journey to the West, with temples up it and a view over the Yellow Sea.'],

  /* ===== ZHEJIANG ===== */
  'ZHJ-west-lake': ['West Lake','ZHJ','lake',30.2420,120.1490,9,['water','urban'],['couple','family','solo'],['unesco','lake','garden','quiet','crowds','flowers'],
    'Six square kilometres of water in the middle of Hangzhou with causeways, islands and pagodas placed on it over a thousand years, and the model for lake gardens across Asia.'],
  'ZHJ-hangzhou': ['Hangzhou','ZHJ','city',30.2740,120.1550,8,['urban','water'],['couple','family','solo'],['canal','tea','food','modern','history'],
    'The Southern Song capital, which Marco Polo called the finest city in the world, now also the headquarters of most of Chinese e-commerce.'],
  'ZHJ-longjing': ['Longjing & the tea terraces','ZHJ','plantation',30.2300,120.1100,7,['rural','mountain'],['couple','solo','family'],['tea','rural','quiet','hike'],
    'The hills behind West Lake that grow dragon-well green tea, picked for about three weeks from late March, with villages among the terraces you can walk between.'],
  'ZHJ-lingyin': ['Lingyin Temple','ZHJ','temple',30.2410,120.0990,7,['forest','mountain'],['family','couple','solo'],['buddhist','history','grottoes','crowds'],
    'A temple founded in 328 in a wooded valley, with three hundred and thirty-eight carvings from the tenth to fourteenth centuries in the limestone cliffs opposite.'],
  'ZHJ-wuzhen': ['Wuzhen','ZHJ','canal',30.7420,120.4900,7,['water','rural'],['couple','family','solo'],['canal','oldtown','night','rebuilt','crafts'],
    'The most thoroughly restored of the canal towns, ticketed and managed, with the residents moved out of the east sector and a very good theatre festival in October.'],
  'ZHJ-xitang': ['Xitang','ZHJ','canal',30.9450,120.8900,6,['water','rural'],['couple','family','friends'],['canal','oldtown','night','boat','film'],
    'A canal town with over a kilometre of covered riverside walkway, which is where Mission Impossible III was shot, and which is best after the day trippers leave.'],
  'ZHJ-putuoshan': ['Putuoshan','ZHJ','island',30.0100,122.3900,7,['island','water'],['solo','couple','family'],['buddhist','island','ferry','quiet','beach'],
    'An island off Ningbo that is one of the four sacred Buddhist mountains, with over thirty monasteries, a thirty-three-metre bronze Guanyin and beaches between them.'],
  'ZHJ-tiantai': ['Tiantaishan','ZHJ','mountain',29.1400,121.0300,5,['mountain','forest'],['solo','couple'],['buddhist','hike','quiet','waterfall','history'],
    'The mountain the Tiantai school of Buddhism is named after, with the Guoqing temple of 598 at its foot, and a reputation in Japan and Korea that it lacks at home.'],
  'ZHJ-nanxun': ['Nanxun','ZHJ','canal',30.8700,120.4200,5,['water','rural'],['couple','solo','family'],['canal','oldtown','silk','quiet','colonial'],
    'A silk-trade canal town with merchants’ mansions that mix Chinese courtyards and European ballrooms, far less visited than Wuzhen an hour away.'],
  'ZHJ-qiandao': ['Qiandao Lake','ZHJ','lake',29.6000,119.0300,5,['water','forest'],['family','couple','friends'],['lake','boat','island','quiet','swim'],
    'A reservoir of 1959 with over a thousand islands in it, formed when two county towns were flooded, which divers now visit on the bottom.'],
  'ZHJ-shaoxing': ['Shaoxing','ZHJ','town',29.9950,120.5800,5,['urban','water'],['solo','couple','family'],['canal','food','history','quiet','crafts'],
    'A canal town known for yellow rice wine, stinky tofu and being Lu Xun’s birthplace, with the writer’s former home and school both kept as they were.'],
  'ZHJ-xianju': ['Xianju','ZHJ','mountain',28.8500,120.7300,4,['mountain','canyon'],['friends','couple','solo'],['hike','viewpoint','quiet','waterfall'],
    'A range of rock pinnacles and plank walks pinned to cliff faces in the south of the province, which almost no foreign visitor reaches.'],
  'ZHJ-ningbo': ['Ningbo & Tianyi Ge','ZHJ','museum',29.8680,121.5440,4,['urban','water'],['solo','couple'],['museum','history','quiet','ferry'],
    'A port city whose Tianyi Ge, built in 1561, is the oldest surviving private library in Asia, with its original garden and about thirty thousand volumes.'],

  /* ===== ANHUI ===== */
  'ANH-huangshan': ['Huangshan','ANH','mountain',30.1340,118.1600,10,['mountain','forest'],['couple','family','friends'],['unesco','hike','stairs','cablecar','sunrise','crowds','viewpoint'],
    'The granite range that every Chinese landscape painting is descended from: pinnacles, pines growing out of rock and a sea of cloud below the summits most mornings.'],
  'ANH-hongcun': ['Hongcun','ANH','village',29.9100,117.9900,8,['rural','water'],['couple','family','solo'],['unesco','oldtown','rural','film','quiet','crafts'],
    'A Hui merchant village laid out in the shape of an ox, with a crescent pond at its heart, white walls and black tile, which Crouching Tiger opened in.'],
  'ANH-xidi': ['Xidi','ANH','village',29.9100,117.9800,7,['rural'],['couple','solo','family'],['unesco','oldtown','rural','crafts','quiet'],
    'The other UNESCO Hui village, a single long street with a Ming memorial arch at the entrance and a hundred and twenty-four surviving courtyard houses on it.'],
  'ANH-jiuhuashan': ['Jiuhuashan','ANH','mountain',30.4800,117.8000,6,['mountain','forest'],['solo','couple','family'],['buddhist','stairs','quiet','hike','cablecar'],
    'The fourth of the sacred Buddhist mountains, with around ninety temples on it, far quieter than Huangshan two hours away, and a working monastic population.'],
  'ANH-tunxi': ['Tunxi & the old street','ANH','town',29.7100,118.3100,5,['urban','water'],['family','couple','solo'],['oldtown','crafts','market','food','trains'],
    'The town at the foot of Huangshan, with a Song-era street of shops selling ink stones, brushes and tea, and the station everything in the region runs from.'],
  'ANH-chengkan': ['Chengkan','ANH','village',29.8700,118.2300,5,['rural'],['solo','couple'],['oldtown','rural','quiet','history','crafts'],
    'A Hui village laid out on bagua geomantic principles with a stream through it, far less restored and far less visited than Hongcun, with a 1500s ancestral hall.'],
  'ANH-tachuan': ['Tachuan','ANH','village',29.9300,117.9900,5,['rural','forest'],['couple','solo','family'],['autumn','rural','quiet','viewpoint'],
    'A small village a walk from Hongcun with a grove of ancient maples and tallow trees behind it that turns in the second half of November.'],
  'ANH-qiyun': ['Qiyunshan','ANH','mountain',29.8000,118.0500,4,['mountain'],['solo','couple'],['taoist','hike','cablecar','quiet','viewpoint'],
    'A Taoist mountain of red sandstone near Huangshan with cliff inscriptions and temples in caves, which gets almost nobody because of what is next door.'],
  'ANH-hefei': ['Hefei','ANH','city',31.8210,117.2270,3,['urban','water'],['solo'],['museum','modern','history','trains'],
    'The provincial capital, a rail interchange for the region, with a good provincial museum and a Three Kingdoms site, and otherwise a place you change trains.'],

  /* ===== FUJIAN ===== */
  'FUJ-tulou': ['The Hakka tulou','FUJ','village',24.5900,117.0200,8,['rural','mountain'],['couple','family','solo'],['unesco','oldtown','rural','minority','quiet','crafts'],
    'Earthen roundhouses up to five storeys and seventy metres across, built as fortified clan dwellings from the fourteenth century, with forty-six on the UNESCO list.'],
  'FUJ-gulangyu': ['Gulangyu','FUJ','island',24.4470,118.0670,8,['island','water'],['couple','family','solo'],['unesco','colonial','island','ferry','quiet','crowds'],
    'A car-free island off Xiamen that held thirteen foreign consulates, with villas in every European style, a piano museum and a great many day visitors.'],
  'FUJ-xiamen': ['Xiamen','FUJ','city',24.4798,118.0894,7,['urban','water'],['couple','family','friends'],['colonial','food','sea','modern','beach','quiet'],
    'A clean subtropical port city facing Taiwan, with a ring road along the sea, a university on the beach and the best street food on the southeast coast.'],
  'FUJ-wuyishan': ['Wuyishan','FUJ','mountain',27.7200,117.9700,8,['mountain','forest','water'],['couple','solo','family'],['unesco','tea','river','hike','boat','quiet'],
    'Red sandstone peaks over a green river, rafted down on bamboo, with the cliffs that grow the rock oolongs and a Han dynasty city site at the foot.'],
  'FUJ-quanzhou': ['Quanzhou','FUJ','city',24.8740,118.6760,7,['urban','water'],['solo','couple','family'],['unesco','islam','buddhist','history','silkroad','food'],
    'The Zayton that Marco Polo called the greatest port in the world, with a mosque of 1009, a Hindu-influenced temple, a Taoist statue and a UNESCO listing covering twenty-two sites.'],
  'FUJ-fuzhou': ['Fuzhou & Sanfang Qixiang','FUJ','quarter',26.0740,119.2960,5,['urban'],['solo','couple','family'],['oldtown','food','history','crafts'],
    'The provincial capital, with a restored quarter of three lanes and seven alleys of whitewashed Ming and Qing houses, and fish-ball soup at every corner.'],
  'FUJ-taining': ['Taining','FUJ','canyon',26.9000,117.1700,5,['canyon','water','forest'],['couple','family','friends'],['canyon','boat','cave','quiet','river'],
    'A danxia landform park in the northwest of the province with narrow red gorges boated through and caves at the water line, and almost no foreign visitors.'],
  'FUJ-chongwu': ['Chongwu','FUJ','walls',24.8800,118.9200,4,['water','urban'],['solo','couple','family'],['walls','sea','history','quiet'],
    'A Ming garrison town of 1387 with two and a half kilometres of granite sea wall still standing, and a village inside it where people still live.'],
  'FUJ-nanjing-tulou': ['Tianluokeng','FUJ','village',24.5600,117.3500,7,['rural','mountain'],['couple','family','solo'],['unesco','oldtown','viewpoint','rural','quiet'],
    'Five tulou in one hollow, four round around one square, seen from a viewpoint above, which is the photograph that made the earthen houses known outside China.'],
  'FUJ-pingtan': ['Pingtan','FUJ','island',25.5000,119.7900,4,['island','water'],['couple','family','friends'],['island','beach','sea','quiet','night'],
    'The closest point in China to Taiwan, a windswept island of stone villages and long beaches, with blue bioluminescence in the surf in late spring.'],

  /* ===== JIANGXI ===== */
  'JXI-jingdezhen': ['Jingdezhen','JXI','city',29.2680,117.1780,7,['urban','water'],['solo','couple','family'],['porcelain','crafts','history','market','museum'],
    'The porcelain capital for a thousand years, which supplied the imperial court and then the world, with kilns, workshops, a ceramics market and the sound of it everywhere.'],
  'JXI-wuyuan': ['Wuyuan','JXI','village',29.2500,117.8600,7,['rural','mountain'],['couple','family','solo'],['rural','flowers','oldtown','autumn','quiet','crafts'],
    'A county of Hui-style villages among terraced hills, which fills with rape flower in late March and early April and with maple and persimmon in November.'],
  'JXI-sanqingshan': ['Sanqingshan','JXI','mountain',28.9100,118.0600,7,['mountain','forest'],['couple','friends','solo'],['unesco','taoist','hike','cablecar','viewpoint','quiet'],
    'Granite pillars and plank paths along cliff faces at fifteen hundred metres, a UNESCO site, a Taoist mountain, and far emptier than Huangshan two hours away.'],
  'JXI-lushan': ['Lushan','JXI','mountain',29.5700,115.9900,5,['mountain','forest'],['couple','family','solo'],['hike','history','quiet','autumn','viewpoint'],
    'A mountain above the Yangtze that was a missionary hill station and then a Party conference retreat, with villas, waterfalls and a great deal of cloud.'],
  'JXI-longhushan': ['Longhushan','JXI','mountain',28.1000,117.0000,5,['mountain','water'],['couple','solo','family'],['unesco','taoist','river','boat','quiet'],
    'The birthplace of Taoism as an organised religion, red sandstone over a river, with two-thousand-year-old cliff tombs and a raft trip under them.'],
  'JXI-nanchang': ['Nanchang','JXI','city',28.6820,115.8580,3,['urban','water'],['solo'],['revolution','museum','history','food'],
    'The provincial capital, where the 1927 uprising that founded the Red Army began, with a large museum about it and a Tang pavilion rebuilt on the river.'],

  /* ===== SHANDONG ===== */
  'SDG-taishan': ['Taishan','SDG','mountain',36.2560,117.1010,9,['mountain'],['couple','family','solo'],['unesco','taoist','stairs','sunrise','cablecar','crowds','viewpoint'],
    'The first of the five sacred Taoist mountains, climbed by emperors for two thousand years, up six thousand six hundred and sixty stone steps to a temple on the summit.'],
  'SDG-qufu': ['Qufu','SDG','temple',35.5970,116.9910,8,['rural','urban'],['family','couple','solo'],['unesco','confucian','history','quiet','festival'],
    'Confucius was born here and is buried here, with a temple complex, the mansion his descendants lived in for seventy-six generations, and the family cemetery.'],
  'SDG-qingdao': ['Qingdao','SDG','city',36.0670,120.3830,7,['urban','water'],['couple','family','friends'],['colonial','beach','food','sea','seafood','night'],
    'A German colony from 1898 to 1914, which left a cathedral, a governor’s residence, red-tiled roofs and a brewery that is still the biggest in China.'],
  'SDG-laoshan': ['Laoshan','SDG','mountain',36.1700,120.6300,6,['mountain','water'],['couple','family','solo'],['taoist','hike','sea','cablecar','viewpoint','tea'],
    'A granite mountain rising straight out of the sea east of Qingdao, a Taoist centre since the Han, with temples in the valleys and tea grown on the lower slopes.'],
  'SDG-penglai': ['Penglai','SDG','fort',37.8200,120.7600,5,['water','urban'],['family','couple','solo'],['history','sea','walls','quiet'],
    'A Ming naval fortress on a headland at the tip of the peninsula, associated in legend with the islands of the immortals, with a mirage occasionally reported offshore.'],
  'SDG-zibo': ['Zibo','SDG','city',36.8130,118.0550,4,['urban'],['friends','family','solo'],['streetfood','food','museum','history'],
    'An industrial city that became a national sensation in 2023 for its barbecue, where you grill skewers at the table and wrap them in a flatbread with a spring onion.'],
  'SDG-weihai': ['Weihai & Liugong Island','SDG','island',37.5100,122.1200,4,['island','water'],['solo','couple','family'],['war','history','sea','ferry','quiet'],
    'The base of the Qing northern fleet, destroyed by Japan in 1895, with the island fortifications and a museum that explains how that defeat reshaped the country.'],
  'SDG-jinan': ['Jinan','SDG','spring',36.6510,117.1200,4,['urban','water'],['solo','couple','family'],['spa','museum','quiet','food'],
    'The provincial capital, built over artesian springs that rise in the middle of the city, with a lake fed by them and a Song-era pavilion on it.'],
  'SDG-yantai': ['Yantai & the Changyu cellars','SDG','town',37.4600,121.4400,3,['urban','water'],['solo','couple'],['colonial','sea','seafood','history'],
    'A treaty port on the north coast with China’s oldest winery, founded in 1892, whose underground cellars are still in use and open.'],

  /* ===== HENAN ===== */
  'HEN-longmen': ['The Longmen Grottoes','HEN','grottoes',34.5560,112.4680,9,['rural','water'],['couple','family','solo'],['unesco','grottoes','buddhist','history','crowds'],
    'Two thousand three hundred caves cut into limestone cliffs on both sides of a river from 493 to the Tang, holding over a hundred thousand Buddhist figures.'],
  'HEN-shaolin': ['The Shaolin Temple','HEN','monastery',34.5070,112.9350,8,['mountain','forest'],['family','couple','solo'],['unesco','buddhist','history','crowds','rebuilt'],
    'Founded in 495, the home of Chan Buddhism and of the martial tradition that grew with it, with a pagoda forest of two hundred and forty-eight brick tombs behind it.'],
  'HEN-songshan': ['Songshan','HEN','mountain',34.5000,113.0300,6,['mountain'],['couple','solo','friends'],['taoist','hike','stairs','viewpoint','quiet'],
    'The central mountain of the five sacred Taoist peaks, with the Shaolin temple on one flank, an observatory from 1276 and plank walks along the ridges.'],
  'HEN-luoyang': ['Luoyang','HEN','city',34.6190,112.4540,6,['urban','water'],['solo','couple','family'],['history','museum','flowers','buddhist','food'],
    'The capital of thirteen dynasties, with the White Horse Temple that brought Buddhism to China in 68, a very good museum, and a peony festival in April.'],
  'HEN-kaifeng': ['Kaifeng','HEN','city',34.7970,114.3070,6,['urban','water'],['solo','couple','family'],['history','streetfood','night','market','pagoda'],
    'The Northern Song capital, which the Yellow River has buried six times, with an iron-glazed pagoda of 1049 and the best night food market in central China.'],
  'HEN-yin-xu': ['Yinxu','HEN','site',36.1300,114.3100,6,['rural'],['solo','couple'],['unesco','history','museum','quiet'],
    'The last Shang capital at Anyang, where the oracle bones were found that are the earliest Chinese writing, with the chariot burials and a new museum of 2024.'],
  'HEN-yuntaishan': ['Yuntaishan','HEN','canyon',35.4000,113.4000,6,['canyon','water','mountain'],['family','couple','friends'],['canyon','waterfall','hike','autumn','crowds'],
    'A red sandstone gorge park with a three-hundred-and-fourteen-metre waterfall, the tallest in China, and a boardwalk through a slot canyon of cold green water.'],
  'HEN-zhengzhou': ['Zhengzhou','HEN','museum',34.7470,113.6250,4,['urban'],['solo','couple','family'],['museum','history','trains','food'],
    'The provincial capital and the biggest rail junction in China, with a provincial museum that holds the best Shang and Zhou bronzes outside Beijing.'],
  'HEN-guoliang': ['Guoliang','HEN','village',35.7600,113.6900,6,['mountain','canyon'],['friends','couple','solo'],['viewpoint','rural','quiet','remote','hike'],
    'A village on a cliff shelf reached through a tunnel the villagers cut through twelve hundred metres of rock by hand between 1972 and 1977.'],

  /* ===== HUBEI ===== */
  'HUB-wudangshan': ['Wudangshan','HUB','mountain',32.4000,111.0000,8,['mountain','forest'],['couple','solo','family'],['unesco','taoist','stairs','cablecar','quiet','viewpoint'],
    'The Taoist mountain that taijiquan is traced to, with a golden hall of 1416 on the summit and a complex of palaces and monasteries built by the Ming court below.'],
  'HUB-three-gorges': ['The Three Gorges','HUB','gorge',30.8000,110.5000,8,['water','canyon','mountain'],['couple','family','solo'],['gorge','river','boat','history','viewpoint'],
    'Two hundred kilometres of the Yangtze between Chongqing and Yichang, now a hundred metres deeper than they were, cruised in three or four days.'],
  'HUB-three-gorges-dam': ['The Three Gorges Dam','HUB','site',30.8230,111.0030,6,['water'],['family','solo','couple'],['modern','history','river','viewpoint'],
    'The largest power station on earth by capacity, two and a quarter kilometres across, which displaced one and a half million people and raised the river by a hundred metres.'],
  'HUB-wuhan': ['Wuhan','HUB','city',30.5928,114.3055,6,['urban','water'],['solo','couple','family'],['history','food','museum','river','revolution'],
    'Three cities on two rivers, where the 1911 revolution started, with the best noodles for breakfast in China and a provincial museum holding a complete set of Warring States bells.'],
  'HUB-yellow-crane': ['The Yellow Crane Tower','HUB','pagoda',30.5450,114.3020,5,['urban','water'],['family','couple','solo'],['history','viewpoint','rebuilt','river'],
    'A tower on a hill above the Yangtze in Wuhan, written about since the third century, rebuilt in concrete in 1985 after the previous twelve versions burned or fell down.'],
  'HUB-shennongjia': ['Shennongjia','HUB','forest',31.7400,110.3000,6,['forest','mountain'],['solo','couple','friends'],['unesco','jungle','wildlife','birds','quiet','remote'],
    'A UNESCO forest reserve with the greatest temperate plant diversity in the world, golden snub-nosed monkeys, and a long-running local tradition of a wild man in it.'],
  'HUB-enshi': ['The Enshi grand canyon','HUB','canyon',30.1700,109.4000,6,['canyon','mountain'],['couple','friends','family'],['canyon','karst','hike','quiet','minority'],
    'A limestone canyon in the Tujia southwest of the province with a single stone pillar a hundred and fifty metres high standing in it, and cliff walkways round the rim.'],

  /* ===== HUNAN ===== */
  'HUN-zhangjiajie': ['Zhangjiajie','HUN','park',29.3150,110.4350,9,['mountain','forest'],['family','couple','friends'],['unesco','karst','viewpoint','cablecar','film','crowds','hike'],
    'Three thousand quartzite sandstone pillars up to four hundred metres tall in forest, which the floating mountains in Avatar were drawn from.'],
  'HUN-tianmen': ['Tianmenshan','HUN','mountain',29.0500,110.4800,8,['mountain'],['family','couple','friends'],['cablecar','viewpoint','stairs','crowds','karst'],
    'A mountain with a natural arch a hundred and thirty metres high near the top, reached by the longest cable car in the world and a road of ninety-nine hairpins.'],
  'HUN-fenghuang': ['Fenghuang','HUN','town',27.9480,109.5990,8,['water','rural'],['couple','family','solo'],['oldtown','minority','night','river','crowds','boat'],
    'A Miao and Tujia river town of stilt houses on the Tuo, with covered bridges and a ticketed old quarter that is extremely pretty and extremely busy.'],
  'HUN-changsha': ['Changsha','HUN','city',28.2280,112.9390,5,['urban','water'],['solo','couple','friends'],['food','spicy','museum','night','revolution'],
    'The provincial capital, where Mao went to school, with a museum holding a Han tomb occupant preserved in liquid since 163 BC and the hottest street food in China.'],
  'HUN-shaoshan': ['Shaoshan','HUN','village',27.9200,112.5300,4,['rural'],['solo','family','couple'],['revolution','history','rural','quiet'],
    'Mao’s birthplace, a farmhouse in a valley an hour and a half from Changsha, kept as it was, with a museum and a great many domestic pilgrims.'],
  'HUN-dehang': ['Dehang','HUN','village',28.4700,109.6000,6,['canyon','mountain','rural'],['couple','solo','friends'],['minority','hike','waterfall','quiet','rural'],
    'A Miao village in a canyon of sandstone towers northwest of the province, with waterfalls, terraces and a fraction of Fenghuang’s visitors an hour away.'],
  'HUN-hengshan': ['Southern Hengshan','HUN','mountain',27.2500,112.6900,5,['mountain','forest'],['couple','solo','family'],['taoist','buddhist','stairs','cablecar','quiet'],
    'The southern sacred Taoist mountain, with Buddhist and Taoist temples sharing the same slope, and a long paved climb through subtropical forest.'],
  'HUN-furong': ['Furong','HUN','town',28.7900,109.9700,5,['water','rural'],['couple','family','solo'],['oldtown','waterfall','minority','river','quiet'],
    'A Tujia town built on a cliff above a waterfall, with the old quarter on stone terraces beside the falling water, and much quieter than Fenghuang.'],
  'HUN-yueyang': ['Yueyang & Dongting Lake','HUN','lake',29.3570,113.1290,4,['water','urban'],['solo','couple','family'],['lake','history','birds','quiet','river'],
    'A tower of 1045 on the shore of the second largest freshwater lake in China, which shrinks by two thirds between the flood and the dry season.'],
  'HUN-hongjiang': ['Hongjiang','HUN','town',27.1100,109.9900,4,['water','rural'],['solo','couple'],['oldtown','history','quiet','river','crafts'],
    'A Ming and Qing trading town of three hundred and eighty courtyard buildings on the Yuan river, largely unrestored and almost entirely unvisited.'],

  /* ===== GUANGDONG ===== */
  'GDG-guangzhou': ['Guangzhou','GDG','city',23.1291,113.2644,8,['urban','water'],['solo','couple','family'],['food','dimsum','history','modern','market','river'],
    'Canton, which has traded with the outside world for two thousand years, eighteen million people, and the best food in China by the account of most of China.'],
  'GDG-dimsum': ['Cantonese dim sum','GDG','market',23.1200,113.2500,8,['urban'],['family','couple','friends'],['dimsum','food','streetfood'],
    'Taken from about seven in the morning in a loud tea house, ordered from a trolley or a card, and in Guangzhou it is breakfast rather than a Sunday treat.'],
  'GDG-shamian': ['Shamian Island','GDG','quarter',23.1070,113.2410,6,['urban','water'],['couple','solo','family'],['colonial','quiet','history','river'],
    'A sandbank in the Pearl River that was the foreign concession, with banyan-lined streets of consulates and churches, and almost no traffic on it.'],
  'GDG-kaiping': ['The Kaiping diaolou','GDG','village',22.3800,112.6900,7,['rural'],['couple','solo','family'],['unesco','oldtown','history','rural','quiet'],
    'Over eighteen hundred fortified towers built in the countryside from the 1900s with money sent home by emigrants, mixing Chinese, Roman and Islamic detail at random.'],
  'GDG-chaozhou': ['Chaozhou','GDG','town',23.6560,116.6220,6,['urban','water'],['solo','couple','family'],['food','oldtown','crafts','history','walls'],
    'A town with its own language, its own opera and a cuisine that Hong Kong and Singapore run on, with a bridge of 1170 whose central section is pontoons.'],
  'GDG-shenzhen': ['Shenzhen','GDG','city',22.5431,114.0579,6,['urban','water'],['solo','friends','family'],['modern','shopping','skyline','food','night'],
    'A fishing county of thirty thousand people in 1979 and a city of seventeen and a half million now, which is the fastest urban growth in human history.'],
  'GDG-danxiashan': ['Danxiashan','GDG','mountain',25.0200,113.7400,6,['mountain','forest','water'],['couple','family','friends'],['unesco','hike','viewpoint','river','quiet'],
    'The red sandstone landform that danxia is named after, a UNESCO site of cliffs and pillars over a river, with plank walks and a raft trip at the bottom.'],
  'GDG-foshan': ['Foshan','GDG','temple',23.0210,113.1210,5,['urban'],['solo','couple','family'],['taoist','crafts','opera','history','porcelain'],
    'A city beside Guangzhou with an eleventh-century ancestral temple, the Shiwan kilns that have fired since the Ming, and the martial arts the region is known for.'],
  'GDG-zhuhai': ['Zhuhai & the islands','GDG','island',22.2700,113.5760,4,['water','island','urban'],['family','couple','friends'],['sea','island','ferry','beach','modern'],
    'A coastal city opposite Macau with a long promenade and about a hundred and forty islands offshore, a few of which have ferries and almost nobody on them.'],
  'GDG-meizhou': ['Meizhou','GDG','village',24.2990,116.1220,4,['rural','mountain'],['solo','couple'],['oldtown','minority','food','rural','quiet'],
    'The Hakka heartland, with weiwu enclosed houses in the hills, a distinct cuisine built on salt-baked chicken and stuffed tofu, and emigrant family halls.'],
  'GDG-nanling': ['Nanling','GDG','park',24.9200,113.0200,4,['forest','mountain'],['solo','couple','family'],['jungle','autumn','birds','waterfall','quiet'],
    'The largest piece of intact forest left in the province, on the Hunan border, with waterfalls and the best autumn colour in southern China.'],
  'GDG-zhanjiang': ['Zhanjiang & the mangroves','GDG','reserve',21.2000,110.4000,3,['water','forest'],['solo','family'],['mangrove','birds','sea','quiet'],
    'The southwestern peninsula, with the largest mangrove reserve in China, a long run of quiet beaches and the ferry across to Hainan.'],

  /* ===== GUANGXI ===== */
  'GXI-li-river': ['The Li River','GXI','river',24.9700,110.4500,10,['water','mountain'],['couple','family','solo'],['karst','river','boat','viewpoint','crowds'],
    'Eighty-three kilometres between Guilin and Yangshuo past limestone towers standing out of paddy, which is the landscape on the twenty-yuan note.'],
  'GXI-yangshuo': ['Yangshuo','GXI','town',24.7780,110.4960,9,['mountain','water','rural'],['couple','friends','family'],['karst','rural','hike','river','food','night'],
    'A town among the towers at the downstream end of the Li, with cycling through the paddy, rock climbing on the limestone and a long backpacker history.'],
  'GXI-longji': ['The Longji terraces','GXI','terrace',25.7800,110.1100,8,['mountain','rural'],['couple','family','solo'],['terrace','minority','hike','viewpoint','quiet','rural'],
    'Rice terraces built by Zhuang and Yao villagers from the Yuan dynasty on slopes up to seventy degrees, flooded in May and gold in late September.'],
  'GXI-guilin': ['Guilin','GXI','city',25.2740,110.2990,7,['urban','mountain','water'],['family','couple','solo'],['karst','river','night','food','viewpoint'],
    'The city at the head of the Li, with karst hills inside the city limits, two lit pagodas on a lake and the airport and station everything in the region runs through.'],
  'GXI-detian': ['The Detian Falls','GXI','falls',22.8600,106.7200,7,['water','mountain','forest'],['family','couple','friends'],['waterfall','border','karst','quiet'],
    'The largest transnational waterfall in Asia, two hundred metres wide on the Vietnamese border, which you can walk to the middle of and stand in both countries.'],
  'GXI-mingshi': ['Mingshi','GXI','karst',22.9100,106.7800,6,['mountain','water','rural'],['couple','family','solo'],['karst','rural','river','quiet','boat'],
    'A valley of limestone towers over a clear green river near the Vietnamese border, with bamboo rafts and rice fields, and a fraction of Yangshuo’s traffic.'],
  'GXI-huangyao': ['Huangyao','GXI','town',24.3400,111.2100,6,['mountain','water','rural'],['couple','solo','family'],['oldtown','karst','quiet','river','crafts'],
    'A Song-era town of flagstone lanes among karst towers, with banyan trees in the squares and ancestral halls, which almost nobody has heard of.'],
  'GXI-sanjiang': ['Sanjiang & the Dong villages','GXI','village',25.7800,109.6000,6,['mountain','rural','water'],['solo','couple','family'],['minority','crafts','bridge','quiet','rural'],
    'Dong country in the north, with drum towers and covered wind-and-rain bridges built entirely of interlocking timber without nails, including the 1912 Chengyang bridge.'],
  'GXI-beihai': ['Beihai & Weizhou','GXI','island',21.0300,109.1200,5,['water','island','volcanic'],['family','couple','friends'],['beach','island','volcanic','seafood','ferry'],
    'A port on the Gulf of Tonkin with a long silver-sand beach, a colonial street, and a volcanic island an hour offshore with cliffs and a Catholic church on it.'],
  'GXI-bama': ['Bama','GXI','village',24.1400,107.2500,4,['mountain','rural','water'],['solo','couple'],['karst','rural','quiet','river','cave'],
    'A county with an unusual number of people over a hundred, which has brought a steady flow of domestic health visitors, in a landscape of karst and clear river.'],
  'GXI-weizhou': ['Nanning & the border road','GXI','city',22.8170,108.3660,3,['urban','water'],['solo'],['food','border','modern','trains'],
    'The provincial capital, the hub for the Vietnamese border and the Detian falls, with a subtropical botanical garden and a very good night market.'],
  'GXI-yulong': ['The Yulong river','GXI','river',24.8100,110.4100,7,['mountain','water','rural'],['couple','family','friends'],['karst','river','boat','rural','quiet'],
    'A tributary of the Li above Yangshuo, shallower and far quieter, rafted on bamboo past old stone bridges with the towers close on both sides.'],

  /* ===== HAINAN ===== */
  'HAI-sanya': ['Sanya','HAI','city',18.2528,109.5119,6,['water','urban'],['family','couple','honeymoon'],['beach','sea','swim','crowds','modern'],
    'The resort city at the southern tip, on the same latitude as Hawaii, with three bays of hotels and the only genuinely tropical beach holiday inside China.'],
  'HAI-yalong': ['Yalong Bay','HAI','beach',18.2200,109.6400,6,['water'],['family','couple','honeymoon'],['beach','swim','sea','crowds'],
    'Seven kilometres of white sand east of Sanya, the best beach on the island, lined with resorts and with reef at the eastern end.'],
  'HAI-wuzhizhou': ['Wuzhizhou Island','HAI','island',18.3100,109.7600,5,['island','water'],['family','couple','friends'],['island','diving','snorkel','swim','crowds'],
    'A small island twenty minutes off the east coast with the clearest water in Hainan, which is where the island’s diving happens and where every tour goes.'],
  'HAI-wuzhishan': ['Wuzhishan','HAI','mountain',18.9100,109.6700,5,['mountain','forest'],['solo','couple','friends'],['jungle','hike','minority','quiet','birds'],
    'The island’s interior: nineteen hundred metres of rainforest, Li and Miao villages around it, and the only part of Hainan nobody builds hotels in.'],
  'HAI-haikou': ['Haikou','HAI','city',20.0440,110.1920,4,['urban','water'],['solo','couple','family'],['colonial','food','streetfood','volcanic','ferry'],
    'The island capital in the north, with an arcaded colonial shopping street, a volcanic field just outside, and coffee shops that open at six in the morning.'],
  'HAI-boao': ['Boao & the east coast','HAI','beach',19.1500,110.5800,4,['water','rural'],['couple','family','solo'],['beach','quiet','river','sea'],
    'A quiet stretch on the east coast where a river and the sea run parallel behind a sand spit, with far fewer people than the south.'],

  /* ===== CHONGQING ===== */
  'CQG-chongqing': ['Chongqing','CQG','city',29.5630,106.5510,7,['urban','water'],['solo','couple','friends'],['food','spicy','skyline','night','river','modern'],
    'Thirty-two million people in the municipality, built up and down hillsides above two rivers, where a street can be on the ground floor and the twentieth at once.'],
  'CQG-hotpot': ['Chongqing hotpot','CQG','market',29.5600,106.5700,7,['urban'],['friends','family','couple'],['spicy','food','night','streetfood'],
    'A cauldron of beef tallow, dried chilli and Sichuan pepper split into compartments, eaten for three hours in a loud room, and the hottest version in the country.'],
  'CQG-dazu': ['The Dazu rock carvings','CQG','grottoes',29.7000,105.7000,8,['rural','mountain'],['couple','solo','family'],['unesco','grottoes','buddhist','taoist','quiet','history'],
    'Fifty thousand carvings cut into hillsides from the ninth to thirteenth centuries, mixing Buddhist, Taoist and Confucian subjects, with a thirty-one-metre reclining Buddha.'],
  'CQG-wulong': ['Wulong','CQG','karst',29.3300,107.7500,6,['mountain','canyon','forest'],['family','couple','friends'],['unesco','karst','canyon','cave','film','quiet'],
    'Three natural limestone bridges over a gorge, a sinkhole you descend into and one of the largest cave chambers in the world, used in a Transformers film.'],
  'CQG-ciqikou': ['Ciqikou','CQG','town',29.5800,106.4500,5,['urban','water'],['family','couple','friends'],['oldtown','streetfood','crowds','river','crafts'],
    'A Ming and Qing porcelain port on the Jialing inside the city, now a crowded lane of snack stalls, with quieter streets and tea houses above it.'],
  'CQG-fengdu': ['Fengdu','CQG','temple',29.8600,107.7300,4,['water','mountain'],['family','solo','couple'],['taoist','river','boat','history','quiet'],
    'The ghost city on the Yangtze, a hill of Taoist temples about the underworld and its bureaucracy, whose lower town was flooded by the dam in 2009.'],

  /* ===== SICHUAN ===== */
  'SCH-jiuzhaigou': ['Jiuzhaigou','SCH','valley',33.2600,103.9200,9,['mountain','water','forest'],['family','couple','solo'],['unesco','lake','autumn','waterfall','crowds','altitude'],
    'A Y-shaped valley at between two and three thousand metres holding over a hundred lakes of a blue that comes from dissolved calcium carbonate, with Tibetan villages in it.'],
  'SCH-huanglong': ['Huanglong','SCH','terrace',32.7500,103.8200,8,['mountain','water'],['couple','family','solo'],['unesco','spa','altitude','hike','quiet'],
    'Three thousand terraced travertine pools climbing a valley to thirty-six hundred metres, which is higher than most people realise until they start walking up it.'],
  'SCH-chengdu': ['Chengdu','SCH','city',30.5728,104.0668,8,['urban'],['solo','couple','family'],['food','spicy','pandas','tea','night','modern'],
    'The provincial capital, twenty-one million people, famously relaxed about everything, with teahouses, hotpot and the pandas on the northern edge of the city.'],
  'SCH-panda-base': ['The Chengdu panda base','SCH','reserve',30.7330,104.1460,8,['urban','forest'],['family','couple','solo'],['pandas','wildlife','crowds','quiet'],
    'A breeding and research centre on the city’s edge holding well over a hundred giant pandas, which are awake and feeding first thing in the morning and asleep by ten.'],
  'SCH-leshan': ['The Leshan Buddha','SCH','site',29.5450,103.7700,8,['water','mountain'],['family','couple','solo'],['unesco','buddhist','river','boat','history','crowds'],
    'A seventy-one-metre Buddha carved into a cliff at a river confluence between 713 and 803 to calm the water, with a stairway down beside it and boats below.'],
  'SCH-emeishan': ['Emeishan','SCH','mountain',29.5200,103.3300,8,['mountain','forest'],['couple','solo','friends'],['unesco','buddhist','stairs','sunrise','cablecar','altitude','wildlife'],
    'The highest of the four sacred Buddhist mountains at three thousand and ninety-nine metres, with monasteries you sleep in, aggressive macaques, and cloud below the summit.'],
  'SCH-daocheng-yading': ['Daocheng Yading','SCH','park',28.4300,100.3300,8,['mountain','forest','water'],['friends','couple','solo'],['tibetan','altitude','hike','viewpoint','remote','quiet'],
    'Three snow peaks over a valley of lakes and meadow at four thousand metres in western Sichuan, a Tibetan pilgrimage circuit, and a long drive from anywhere.'],
  'SCH-siguniang': ['Siguniangshan','SCH','mountain',31.1000,102.9000,7,['mountain'],['friends','solo','couple'],['climb','trek','altitude','viewpoint','quiet','snow'],
    'Four peaks to six thousand two hundred and fifty metres, the highest in the Qionglai range, with valley walks at four thousand and serious climbing above.'],
  'SCH-langmusi': ['Langmusi','SCH','monastery',34.0900,102.6400,6,['mountain','rural'],['solo','couple','friends'],['tibetan','altitude','grassland','quiet','hike'],
    'A Tibetan monastery town at thirty-three hundred metres on the Gansu border, with two large monasteries, grassland above it and a sky-burial site nearby.'],
  'SCH-kangding': ['Kangding & the Tagong grassland','SCH','grassland',30.0500,101.9600,6,['mountain','rural'],['solo','couple','friends'],['tibetan','grassland','altitude','minority','quiet'],
    'The old frontier between China and Tibet at twenty-six hundred metres, with a grassland and a gold-roofed monastery two hours west at Tagong.'],
  'SCH-litang': ['Litang','SCH','town',30.0000,100.2700,6,['mountain','rural'],['solo','friends'],['tibetan','altitude','grassland','remote','festival','quiet'],
    'One of the highest towns in the world at four thousand and fourteen metres, deeply Tibetan, with a large monastery and a horse festival at the start of August.'],
  'SCH-dujiangyan': ['Dujiangyan','SCH','site',30.9900,103.6100,6,['water','urban'],['family','couple','solo'],['unesco','history','river','quiet','taoist'],
    'An irrigation system built in 256 BC that splits the Min river without a dam and still waters the whole Chengdu plain, which is why Sichuan has the food it has.'],
  'SCH-sanxingdui': ['Sanxingdui','SCH','museum',30.9900,104.2000,7,['rural'],['solo','couple','family'],['museum','history','quiet','site'],
    'Bronze masks, a two-and-a-half-metre standing figure and a bronze tree from a civilisation of about 1200 BC that no text mentions, in a museum rebuilt in 2023.'],
  'SCH-bipenggou': ['Bipenggou','SCH','valley',31.3500,102.8500,5,['mountain','forest','water'],['couple','family','friends'],['autumn','altitude','hike','quiet','snow'],
    'A valley at three thousand metres northwest of Chengdu with larch and birch that turn in the last fortnight of October, and a fraction of Jiuzhaigou’s visitors.'],
  'SCH-hailuogou': ['Hailuogou','SCH','glacier',29.5800,101.9000,5,['mountain','forest'],['couple','family','friends'],['altitude','spa','hike','snow','quiet'],
    'A glacier that comes down to twenty-eight hundred metres under Gongga Shan, with hot springs in the forest below it and a cable car to the ice.'],
  'SCH-zigong': ['Zigong','SCH','museum',29.3390,104.7790,4,['urban'],['family','solo','couple'],['museum','history','festival','food','crafts'],
    'A salt city with wells drilled a kilometre deep by bamboo cable in the eleventh century, a dinosaur museum built over a fossil bed, and a lantern festival each new year.'],
  'SCH-moxi': ['Moxi & the Gongga road','SCH','town',29.6700,102.1200,4,['mountain','forest'],['solo','couple'],['tibetan','altitude','history','quiet','viewpoint'],
    'A small town on the old tea-horse road below Gongga Shan where the Long March leadership met in 1935, with the church they met in still standing.'],

  /* ===== GUIZHOU ===== */
  'GZH-xijiang': ['Xijiang','GZH','village',26.5000,108.1800,7,['mountain','rural'],['couple','family','solo'],['minority','crafts','night','viewpoint','rural','crowds'],
    'The largest Miao village in China, over a thousand wooden houses stacked up two hillsides, with silver-work, indigo and a great deal of rice wine.'],
  'GZH-zhaoxing': ['Zhaoxing','GZH','village',25.9100,109.1700,7,['mountain','rural'],['couple','solo','family'],['minority','bridge','quiet','rural','crafts'],
    'A Dong village of about eight hundred households with five drum towers and five wind-and-rain bridges, terraces above it, and far fewer visitors than Xijiang.'],
  'GZH-huangguoshu': ['Huangguoshu','GZH','falls',25.9900,105.6400,7,['water','mountain','forest'],['family','couple','friends'],['waterfall','karst','crowds','viewpoint'],
    'Seventy-eight metres high and eighty-one wide, the largest waterfall in Asia, which you can walk behind through a cave in the cliff.'],
  'GZH-libo': ['Libo','GZH','karst',25.4100,107.8800,6,['mountain','water','forest'],['couple','family','friends'],['unesco','karst','river','swim','quiet','jungle'],
    'A UNESCO karst park of small lakes, rapids and forest in the south, with water you swim in and a landscape less photographed than Guilin’s and arguably better.'],
  'GZH-zhenyuan': ['Zhenyuan','GZH','town',27.0500,108.4200,5,['water','mountain','urban'],['couple','solo','family'],['oldtown','river','karst','quiet','night'],
    'A Ming river town in a karst gorge with a bend of the Wuyang through it, temples built into the cliff and the old lanes largely unrestored.'],
  'GZH-guiyang': ['Guiyang & Qingyan','GZH','city',26.6470,106.6300,4,['urban','mountain'],['solo','couple','family'],['food','spicy','oldtown','market','quiet'],
    'The provincial capital, with a Ming garrison town at Qingyan half an hour south, a sour fish hotpot the province is known for, and the airport for everything else.'],
  'GZH-anshun': ['Anshun & the Tunpu villages','GZH','village',26.2500,105.9300,4,['rural','mountain'],['solo','couple'],['oldtown','history','opera','minority','quiet'],
    'Stone villages built by Ming garrison families who have kept their fourteenth-century dress and a masked opera that exists only here.'],
  'GZH-jiabang': ['Jiabang','GZH','terrace',25.7600,108.7500,5,['mountain','rural'],['couple','solo','friends'],['terrace','minority','viewpoint','sunrise','quiet'],
    'Terraces on steep hillsides in the Miao southeast that fill with mist at dawn, which almost nobody photographs because of how far it is from a railway.'],

  /* ===== YUNNAN ===== */
  'YUN-kunming': ['Kunming','YUN','city',25.0389,102.7183,6,['urban'],['solo','couple','family'],['spring','food','market','flowers','modern'],
    'Nineteen hundred metres up and mild all year, which is why it is called the spring city, with a flower market, a lake and the airport for the whole southwest.'],
  'YUN-stone-forest': ['The Stone Forest','YUN','site',24.8100,103.3300,6,['mountain','rural'],['family','couple','friends'],['unesco','limestone','crowds','minority','walk'],
    'Three hundred square kilometres of limestone pillars standing in ranks south of Kunming, a seabed from 270 million years ago now weathered into something like a maze.'],
  'YUN-dali': ['Dali','YUN','town',25.6060,100.2680,7,['water','mountain','urban'],['couple','solo','friends'],['oldtown','bai','lake','cafe','quiet','night'],
    'The old walled town of the Bai people between a nineteen-kilometre lake and a four-thousand-metre ridge, with marble workshops and a long street of cafes.'],
  'YUN-erhai': ['Erhai Lake','YUN','lake',25.7800,100.1900,6,['water','rural'],['couple','family','friends'],['lake','cycle','bai','village','quiet','sunrise'],
    'A lake shaped like an ear with a flat road the whole way round it, villages of whitewashed Bai houses on the shore, and fishing boats out before dawn.'],
  'YUN-cangshan': ['Cangshan','YUN','mountain',25.6800,100.1300,5,['mountain','forest'],['friends','couple','solo'],['hike','cablecar','viewpoint','altitude','flowers'],
    'The ridge behind Dali, nineteen peaks over three thousand five hundred metres, with a cable car up and a level path along the face at two thousand six hundred.'],
  'YUN-lijiang': ['Lijiang','YUN','town',26.8550,100.2270,8,['mountain','urban','water'],['couple','family','friends'],['unesco','oldtown','naxi','canals','crowds','night'],
    'A Naxi town of cobbles and water channels below a snow mountain, rebuilt after the 1996 earthquake and now very busy, though the lanes empty out after ten at night.'],
  'YUN-yulong': ['Yulong Snow Mountain','YUN','mountain',27.1000,100.1800,7,['mountain'],['friends','couple','family'],['altitude','cablecar','snow','glacier','viewpoint','meadow'],
    'Five thousand five hundred and ninety-six metres and never climbed, with a cable car to forty-five hundred where the air is thin enough to make people dizzy.'],
  'YUN-tiger-leaping': ['Tiger Leaping Gorge','YUN','gorge',27.2200,100.0800,8,['mountain','canyon','water'],['friends','solo','couple'],['trek','canyon','river','guesthouse','viewpoint','quiet'],
    'The Jinsha river squeezed between two snow ranges with the water two kilometres below the peaks, walked in two days along a high trail with guesthouses on it.'],
  'YUN-shangri-la': ['Shangri-La','YUN','town',27.8200,99.7000,6,['mountain','rural'],['solo','couple','friends'],['tibetan','altitude','monastery','grassland','quiet'],
    'Formerly Zhongdian, renamed in 2001, at thirty-two hundred metres on the edge of the Tibetan plateau, with a large monastery and yak pasture around the town.'],
  'YUN-meili': ['Meili Snow Mountain & Yubeng','YUN','mountain',28.4200,98.6800,7,['mountain','forest'],['friends','solo','couple'],['tibetan','trek','altitude','glacier','viewpoint','remote'],
    'Kawagebo at six thousand seven hundred and forty metres, sacred and unclimbed, with a two-day walk in to the village of Yubeng beneath its glacier.'],
  'YUN-baisha': ['Baisha & Shuhe','YUN','village',26.9300,100.2200,5,['rural','mountain'],['couple','solo','family'],['naxi','frescoes','quiet','oldtown','crafts'],
    'Two older Naxi settlements north of Lijiang, one with fifteenth-century murals that mix Buddhist, Taoist and Tibetan figures in a single wall.'],
  'YUN-yuanyang': ['The Yuanyang terraces','YUN','terrace',23.1000,102.7500,7,['mountain','rural'],['couple','solo','friends'],['unesco','terrace','hani','sunrise','mist','quiet'],
    'Seventeen thousand hectares of terraces cut by the Hani over thirteen centuries, best when they hold water from December to March and catch the light at dawn.'],
  'YUN-jianshui': ['Jianshui','YUN','town',23.6200,102.8200,4,['urban','rural'],['solo','couple','family'],['oldtown','confucian','garden','quiet','food'],
    'A Ming town with the second largest Confucian temple in China, a Qing family garden of forty courtyards, and a tofu it dries and grills on the street.'],
  'YUN-xishuangbanna': ['Xishuangbanna','YUN','region',22.0070,100.7970,6,['forest','rural'],['family','couple','friends'],['tropical','dai','tea','jungle','food','market'],
    'The tropical south on the Laos and Myanmar border, Dai rather than Han in culture, with rainforest, the pu-erh tea hills and a water-splashing new year in April.'],
  'YUN-wild-elephant': ['The Wild Elephant Valley','YUN','reserve',22.1800,100.8700,4,['forest'],['family','friends','couple'],['wildlife','jungle','elephants','walk'],
    'A reserve north of Jinghong in the last stretch of Chinese rainforest where about three hundred wild Asian elephants live, though seeing one is a matter of luck.'],
  'YUN-nujiang': ['The Nujiang valley','YUN','valley',26.9000,98.8500,5,['mountain','canyon','water'],['solo','friends','couple'],['canyon','remote','minority','river','quiet','drive'],
    'The Salween running three hundred kilometres between the Gaoligong and Biluo ranges, with Lisu and Nu villages, cable crossings and almost no other visitors.'],
  'YUN-lugu': ['Lugu Lake','YUN','lake',27.7000,100.7800,5,['water','mountain'],['couple','solo','friends'],['lake','mosuo','altitude','quiet','boat'],
    'A lake at twenty-seven hundred metres on the Sichuan border, home of the matrilineal Mosuo, with dugout canoes and a road right around the shore.'],
  'YUN-tengchong': ['Tengchong & Heshun','YUN','town',25.0200,98.4900,5,['volcanic','rural'],['couple','solo','family'],['volcanic','spa','oldtown','autumn','history','quiet'],
    'A volcanic field and hot springs near the Myanmar border, with an old merchant village at Heshun and the cemetery of the Chinese expeditionary force of 1944.'],

  /* ===== TIBET ===== */
  'XZG-lhasa': ['Lhasa','XZG','city',29.6520,91.1720,8,['mountain','urban'],['couple','solo','friends'],['tibetan','altitude','permit','monastery','pilgrim','quiet'],
    'The Tibetan capital at thirty-six hundred and fifty metres, where arriving by air means two days of headaches, and where pilgrims walk circuits all day.'],
  'XZG-potala': ['The Potala Palace','XZG','palace',29.6578,91.1170,9,['urban','mountain'],['couple','family','solo'],['unesco','tibetan','palace','altitude','history','crowds'],
    'A thousand rooms on a rock above the city, winter residence of the Dalai Lamas from 1649, entered on a timed ticket with an hour to get through it.'],
  'XZG-jokhang': ['The Jokhang','XZG','temple',29.6530,91.1310,9,['urban'],['couple','solo','family'],['tibetan','pilgrim','history','buddhist','crowds'],
    'The holiest temple in Tibet, founded in the seventh century, holding a Buddha image brought by a Tang princess, with prostrating pilgrims at the door from dawn.'],
  'XZG-barkhor': ['The Barkhor','XZG','market',29.6540,91.1330,8,['urban'],['couple','solo','family'],['pilgrim','market','tibetan','crafts','night'],
    'The clockwise circuit around the Jokhang, part pilgrimage route and part market, walked by tens of thousands a day with prayer wheels turning in their hands.'],
  'XZG-drepung': ['Drepung monastery','XZG','monastery',29.6760,91.0500,7,['mountain'],['solo','couple','family'],['tibetan','monastery','debate','altitude','quiet'],
    'Once the largest monastery in the world with ten thousand monks, built into a hillside west of Lhasa, with a debating courtyard still used in the afternoon.'],
  'XZG-ganden': ['Ganden monastery','XZG','monastery',29.7600,91.4800,6,['mountain'],['solo','couple','friends'],['tibetan','monastery','altitude','hike','quiet','viewpoint'],
    'Founded in 1409 at forty-three hundred metres on a ridge an hour east of Lhasa, destroyed in the 1960s and rebuilt, with a high circuit walk around it.'],
  'XZG-namtso': ['Namtso','XZG','lake',30.7500,90.6000,8,['water','mountain','rural'],['couple','friends','solo'],['lake','altitude','tibetan','camp','stars','quiet'],
    'A salt lake of forty-seven hundred square kilometres at four thousand seven hundred metres, with a seven-thousand-metre range behind it and nights cold in July.'],
  'XZG-yamdrok': ['Yamdrok Tso','XZG','lake',28.9400,90.7000,7,['water','mountain'],['couple','family','solo'],['lake','altitude','drive','viewpoint','tibetan'],
    'A turquoise lake on the road south from Lhasa, seen first from a pass at forty-eight hundred metres with the whole length of it below.'],
  'XZG-shigatse': ['Shigatse & Tashilhunpo','XZG','monastery',29.2670,88.8800,7,['mountain','urban'],['solo','couple','family'],['tibetan','monastery','altitude','history','pilgrim'],
    'The second city, seat of the Panchen Lamas, whose monastery holds a twenty-six-metre gilt Maitreya and survived the 1960s largely intact.'],
  'XZG-gyantse': ['Gyantse','XZG','town',28.9500,89.6000,6,['mountain','rural'],['solo','couple','family'],['tibetan','fort','monastery','history','quiet'],
    'A small town under a hill fort where Tibetan troops held out against a British column in 1904, with a tiered chapel of seventy-seven shrines beside it.'],
  'XZG-rongbuk': ['Rongbuk & Everest base camp','XZG','mountain',28.1500,86.8500,8,['mountain','desert'],['friends','couple','solo'],['altitude','viewpoint','permit','glacier','remote','stars'],
    'The northern approach, reached by road to five thousand two hundred metres, with the whole north face in view and the highest monastery in the world below it.'],
  'XZG-kailash': ['Mount Kailash','XZG','mountain',31.0670,81.3120,8,['mountain','desert'],['solo','friends'],['pilgrim','trek','altitude','remote','permit','quiet'],
    'Sacred to four religions and never climbed, circled on a fifty-two-kilometre walk over a pass at fifty-six hundred metres that takes pilgrims three days.'],

  /* ===== SHAANXI ===== */
  'SHX-xian': ['Xi’an','SHX','city',34.3416,108.9398,8,['urban'],['solo','couple','family'],['history','food','walls','night','market','modern'],
    'Capital of thirteen dynasties and the eastern end of the Silk Road, with its Ming walls complete and a food culture built on wheat rather than rice.'],
  'SHX-terracotta': ['The Terracotta Army','SHX','site',34.3845,109.2785,10,['rural'],['family','couple','solo'],['unesco','history','museum','crowds','site'],
    'Eight thousand figures buried about 210 BC to guard the first emperor, found by well-diggers in 1974, each face different and each originally painted.'],
  'SHX-city-wall': ['The Xi’an city wall','SHX','walls',34.2600,108.9500,7,['urban'],['family','couple','friends'],['walls','cycle','history','sunset','viewpoint'],
    'Fourteen kilometres of Ming rampart twelve metres high and wide enough at the top to cycle round, which takes a little under two hours at an easy pace.'],
  'SHX-muslim-quarter': ['The Muslim Quarter','SHX','market',34.2660,108.9400,7,['urban'],['friends','family','couple'],['streetfood','market','mosque','night','crowds','food'],
    'The Hui district behind the Drum Tower, with lamb skewers, hand-pulled noodles and persimmon cakes, and a Ming mosque laid out like a Chinese temple.'],
  'SHX-wild-goose': ['The Big Wild Goose Pagoda','SHX','pagoda',34.2185,108.9640,6,['urban'],['family','couple','solo'],['buddhist','pagoda','history','fountain','night'],
    'Built in 652 for the monk Xuanzang to house the sutras he carried back from India, sixty-four metres high and leaning slightly to the west.'],
  'SHX-history-museum': ['The Shaanxi History Museum','SHX','museum',34.2290,108.9440,7,['urban'],['solo','couple','family'],['museum','history','free','crowds'],
    'The best collection of Zhou, Qin, Han and Tang material anywhere, including the Hejiacun hoard of gold and silver found under a building site in 1970.'],
  'SHX-huashan': ['Huashan','SHX','mountain',34.4800,110.0800,8,['mountain'],['friends','solo','couple'],['stairs','cablecar','viewpoint','taoist','exposed','sunrise'],
    'The western sacred mountain, two thousand one hundred and fifty-four metres of granite with chain-and-plank sections, climbed overnight by people who want the sunrise.'],
  'SHX-famen': ['Famen Temple','SHX','temple',34.4400,107.8900,5,['rural'],['couple','family','solo'],['buddhist','relic','history','museum','quiet'],
    'A crypt sealed in 874 and opened in 1987, holding a finger bone attributed to the Buddha along with Tang silver, glass and silk.'],
  'SHX-hanyangling': ['Hanyangling','SHX','site',34.4400,108.9400,5,['rural'],['solo','couple','family'],['history','museum','site','quiet','tombs'],
    'The tomb of the Han emperor Jing, with a museum built over the pits so you walk on glass above thousands of foot-high figures in situ.'],
  'SHX-qianling': ['Qianling','SHX','tomb',34.5800,108.2200,4,['rural','mountain'],['solo','couple'],['tombs','history','quiet','walk','statues'],
    'The joint tomb of the Tang emperor Gaozong and the empress Wu Zetian, never opened, approached by an avenue of stone officials and headless foreign envoys.'],
  'SHX-yanan': ['Yan’an','SHX','city',36.5900,109.4900,4,['rural','urban'],['solo','family','couple'],['history','caves','museum','quiet'],
    'The loess town where the Communist Party spent thirteen years after the Long March, with the cave dwellings its leadership used kept as they were.'],
  'SHX-hukou': ['The Hukou falls','SHX','falls',36.1500,110.4400,5,['water','desert'],['family','friends','couple'],['waterfall','river','viewpoint','loess'],
    'The Yellow River forced from three hundred metres wide into a gorge of twenty, thick with silt, loudest in the spring melt and again after the summer rain.'],
  'SHX-bell-tower': ['The Bell and Drum Towers','SHX','tower',34.2600,108.9450,5,['urban'],['family','couple','solo'],['history','viewpoint','night','crowds'],
    'Two Ming towers facing each other at the centre of the old city, one rung at dawn and the other beaten at dusk, both lit after dark.'],

  /* ===== GANSU ===== */
  'GSU-mogao': ['The Mogao caves','GSU','grottoes',40.0400,94.8000,9,['desert'],['couple','solo','family'],['unesco','grottoes','buddhist','silkroad','history','timed'],
    'Four hundred and ninety-two painted caves cut into a cliff between the fourth and fourteenth centuries, shown eight at a time on a rotating timed ticket.'],
  'GSU-mingsha': ['Mingsha Shan & Crescent Lake','GSU','dunes',40.0900,94.6700,7,['desert'],['couple','family','friends'],['dunes','sunset','camel','spring','crowds'],
    'Dunes a hundred metres high right at the edge of Dunhuang, with a crescent-shaped spring at their foot that has not been buried in two thousand years.'],
  'GSU-yumen': ['The Jade Gate & Yadan','GSU','site',40.3600,93.8700,6,['desert'],['solo','couple','friends'],['silkroad','ruins','desert','remote','quiet','drive'],
    'A Han frontier post of mud brick where the Silk Road left Chinese control, with a wind-carved rock desert an hour further out towards the Lop Nur.'],
  'GSU-jiayuguan': ['Jiayuguan','GSU','fort',39.8000,98.2300,6,['desert','mountain'],['family','couple','solo'],['wall','fort','history','desert','viewpoint'],
    'The western end of the Ming Great Wall, a fort between a snow range and a black ridge, with a stretch of wall running up a hillside above it.'],
  'GSU-zhangye-danxia': ['The Zhangye Danxia','GSU','site',38.9600,100.1200,7,['desert','mountain'],['family','couple','friends'],['colours','viewpoint','sunset','crowds','geology'],
    'Sandstone laid down over twenty-four million years and tilted on edge, striped red, ochre and grey, and best after rain or in the last hour of light.'],
  'GSU-mati-si': ['Mati Si','GSU','grottoes',38.4300,100.6700,5,['mountain'],['solo','couple','friends'],['grottoes','buddhist','tibetan','altitude','quiet','stairs'],
    'Caves cut into a cliff in the Qilian foothills, climbed by tunnels and ladders inside the rock, with Tibetan villages and grassland above.'],
  'GSU-lanzhou': ['Lanzhou','GSU','city',36.0610,103.8340,4,['urban','water'],['solo','couple','family'],['food','noodles','river','market','night'],
    'A long thin city squeezed along the Yellow River, and the home of beef noodle soup, which is eaten for breakfast and sold out by eleven.'],
  'GSU-labrang': ['Labrang monastery','GSU','monastery',35.1900,102.5100,7,['mountain','rural'],['solo','couple','friends'],['tibetan','monastery','pilgrim','altitude','quiet','festival'],
    'One of the six great Gelugpa monasteries, at twenty-nine hundred metres in a Tibetan town, with a three-kilometre circuit of prayer wheels around it.'],
  'GSU-maijishan': ['Maijishan','GSU','grottoes',34.3500,105.9800,6,['mountain','forest'],['solo','couple','family'],['grottoes','buddhist','walkway','quiet','history'],
    'Nearly two hundred caves on a sandstone bluff reached by walkways bolted to the cliff, with clay figures from the fourth century onwards.'],
  'GSU-giant-buddha': ['The Zhangye Giant Buddha','GSU','temple',38.9200,100.4500,4,['urban'],['solo','couple','family'],['buddhist','history','quiet','temple'],
    'A thirty-five-metre reclining Buddha of clay on a wooden frame, made in 1098, the largest indoor one in China and still in its original hall.'],
  'GSU-zhagana': ['Zhagana','GSU','village',34.2300,103.1800,5,['mountain','forest'],['couple','friends','solo'],['tibetan','viewpoint','hike','quiet','village','remote'],
    'A Tibetan village under limestone walls in the southern Gannan, with barley terraces below and a horseshoe of peaks closing the valley.'],
  'GSU-bingling': ['Binglingsi','GSU','grottoes',35.8000,103.0500,4,['water','canyon'],['solo','couple'],['grottoes','buddhist','boat','quiet','canyon'],
    'A hundred and eighty-three niches in a gorge reachable only by boat across a reservoir, with a twenty-seven-metre Tang Buddha at the centre.'],

  /* ===== QINGHAI ===== */
  'QHI-xining': ['Xining','QHI','city',36.6170,101.7780,4,['urban','mountain'],['solo','couple','family'],['altitude','mosque','food','market','halal'],
    'The provincial capital at twenty-three hundred metres, Hui and Tibetan as much as Han, and the place almost everyone acclimatises before going higher.'],
  'QHI-kumbum': ['Kumbum monastery','QHI','monastery',36.4900,101.5700,7,['mountain'],['couple','solo','family'],['tibetan','monastery','pilgrim','butter','quiet','history'],
    'Built in 1577 at the birthplace of Tsongkhapa, with nine halls, a stupa of gilded tile and sculptures made in coloured yak butter that are redone each year.'],
  'QHI-qinghai-lake': ['Qinghai Lake','QHI','lake',36.9000,100.1800,7,['water','rural','mountain'],['couple','family','friends'],['lake','altitude','grassland','cycle','birds','flowers'],
    'The largest lake in China, salt and over four thousand square kilometres, at thirty-two hundred metres, with rape fields yellow around it in July.'],
  'QHI-bird-island': ['Bird Island','QHI','reserve',37.0000,99.8000,5,['water','rural'],['family','solo','couple'],['birds','spring','quiet','altitude','wildlife'],
    'A breeding ground at the western end of the lake where bar-headed geese, cormorants and gulls arrive from March, with the geese flying over the Himalaya to get here.'],
  'QHI-chaka': ['Chaka salt lake','QHI','lake',36.7000,99.0800,6,['desert','water'],['couple','family','friends'],['salt','reflection','crowds','altitude','viewpoint'],
    'A shallow salt pan that reflects like a mirror when there is a centimetre of brine on it, worked for salt since the Han and busy from midday.'],
  'QHI-qilian': ['Qilian & Zhuoer Shan','QHI','grassland',38.1800,100.2500,5,['mountain','rural'],['couple','friends','solo'],['grassland','altitude','drive','quiet','snow','viewpoint'],
    'High pasture at three thousand metres between snow ranges on the Gansu border, with yak and sheep on it from June and passes that close in winter.'],
  'QHI-yushu': ['Yushu & Jiegu','QHI','town',33.0100,97.0100,5,['mountain','rural'],['solo','friends'],['tibetan','altitude','remote','monastery','festival','quiet'],
    'A Khampa town at thirty-seven hundred metres rebuilt after the 2010 earthquake, with a hillside of carved mani stones nearby and a horse festival in late July.'],
  'QHI-mengda': ['Mengda','QHI','reserve',35.8300,102.6000,4,['forest','water','mountain'],['family','couple','solo'],['forest','lake','quiet','hike','birds'],
    'A pocket of wet forest in an otherwise dry province, with a small lake in it, reached from the Salar town of Xunhua on the Yellow River.'],

  /* ===== NINGXIA ===== */
  'NXA-yinchuan': ['Yinchuan','NXA','city',38.4870,106.2300,4,['urban','desert'],['solo','couple','family'],['mosque','food','market','modern','quiet'],
    'The Hui capital between the Yellow River and the Helan mountains, with a wine industry on the gravel plain outside and lamb that needs no seasoning.'],
  'NXA-western-xia': ['The Western Xia tombs','NXA','tomb',38.4200,105.9700,5,['desert','mountain'],['solo','couple','family'],['tombs','history','desert','quiet','site'],
    'Nine imperial tombs and two hundred and fifty lesser ones on gravel below the Helan range, left by a Tangut empire that Genghis Khan erased in 1227.'],
  'NXA-shapotou': ['Shapotou','NXA','dunes',37.4600,105.0000,5,['desert','water'],['family','friends','couple'],['dunes','river','camel','adventure','viewpoint'],
    'The point where the Tengger desert meets the Yellow River, with dunes running down to the water and a research station that has been pinning them in place since 1956.'],
  'NXA-xumishan': ['Xumishan','NXA','grottoes',36.1500,106.2000,4,['desert','mountain'],['solo','couple'],['grottoes','buddhist','quiet','history','hike'],
    'A hundred and thirty-two caves spread over eight sandstone hills, including a twenty-metre Tang Buddha sitting in the open where its hall has gone.'],
  'NXA-shuidonggou': ['Shuidonggou','NXA','site',38.3300,106.5000,3,['desert','canyon'],['family','couple','friends'],['history','canyon','ruins','desert','quiet'],
    'A Palaeolithic site dug in 1923 next to a Ming frontier village of tunnels and watchtowers, with a loess canyon you ride through on a cart.'],

  /* ===== XINJIANG ===== */
  'XJG-kashgar': ['Kashgar','XJG','city',39.4700,75.9900,7,['desert','urban'],['solo','couple','friends'],['uyghur','silkroad','market','food','oldtown','mosque'],
    'The old Silk Road junction below the Pamirs, closer to Baghdad than to Beijing, with a rebuilt old town of mud brick and a food culture of bread and lamb.'],
  'XJG-id-kah': ['The Id Kah mosque','XJG','mosque',39.4720,75.9830,6,['urban'],['solo','couple','family'],['mosque','uyghur','history','quiet'],
    'The largest mosque in China, founded in 1442 on the main square of Kashgar, with a yellow-tiled gate and a poplar courtyard behind it.'],
  'XJG-kashgar-bazaar': ['The Kashgar Sunday bazaar','XJG','market',39.4800,76.0100,6,['urban'],['solo','friends','couple'],['market','uyghur','livestock','food','crowds','crafts'],
    'A livestock market on the edge of town where sheep, cattle and the occasional camel change hands, and the city market that runs beside it every day.'],
  'XJG-karakul': ['Karakul Lake','XJG','lake',38.4400,75.0500,7,['mountain','water','desert'],['couple','friends','solo'],['altitude','lake','kyrgyz','viewpoint','drive','quiet'],
    'A lake at three thousand six hundred metres on the Karakoram Highway with Muztagh Ata reflected in it, and Kyrgyz yurts along the shore.'],
  'XJG-tashkurgan': ['Tashkurgan','XJG','town',37.7700,75.2300,5,['mountain','rural'],['solo','couple','friends'],['altitude','tajik','fort','remote','grassland','quiet'],
    'The last town before Pakistan at thirty-two hundred metres, Tajik rather than Uyghur, with a ruined stone fort above a wide grass flat.'],
  'XJG-turpan': ['Turpan','XJG','town',42.9500,89.1900,6,['desert'],['solo','couple','family'],['desert','grapes','heat','silkroad','karez','ruins'],
    'A hundred and fifty-four metres below sea level and the hottest place in China, cooled by underground channels that have brought snowmelt to the vines for centuries.'],
  'XJG-jiaohe': ['Jiaohe','XJG','ruins',42.9500,89.0600,6,['desert'],['couple','solo','family'],['ruins','silkroad','history','heat','quiet','site'],
    'A city carved down into a loess island between two rivers, occupied for over a thousand years and abandoned after the Mongols, with the streets still sunk in place.'],
  'XJG-emin': ['The Emin minaret & Grape Valley','XJG','site',42.9300,89.2100,5,['desert'],['family','couple','solo'],['minaret','grapes','heat','history','quiet'],
    'A forty-four-metre brick minaret of 1777 patterned in fifteen different bonds, and a watered gorge of vine trellises in the hills above the town.'],
  'XJG-urumqi': ['Ürümqi','XJG','city',43.8250,87.6160,4,['urban','mountain'],['solo','couple','family'],['museum','market','food','modern','mummies'],
    'The furthest city in the world from any sea, with a provincial museum holding the Tarim mummies and a bazaar for the whole region’s dried fruit.'],
  'XJG-kanas': ['Kanas Lake','XJG','lake',48.7700,87.0200,7,['forest','water','mountain'],['family','couple','friends'],['lake','autumn','forest','tuva','quiet','viewpoint'],
    'A glacial lake in the Altai on the Russian and Mongolian border, with larch and birch around it that turn gold in the last ten days of September.'],
  'XJG-hemu': ['Hemu','XJG','village',48.6000,87.4000,6,['forest','mountain','rural'],['couple','solo','friends'],['tuva','village','autumn','mist','quiet','viewpoint'],
    'A Tuvan village of log houses in a valley near Kanas, with meadow around it and mist in the river at dawn through most of the autumn.'],
  'XJG-sayram': ['Sayram Lake','XJG','lake',44.6000,81.2000,5,['water','mountain','rural'],['couple','family','friends'],['lake','altitude','grassland','flowers','kazakh','drive'],
    'An alpine lake at two thousand metres in the Ili valley, with Kazakh pasture around it, wildflowers in June and ice on it until April.'],
  'XJG-narat': ['The Narat grassland','XJG','grassland',43.3300,84.1000,5,['rural','mountain'],['family','couple','friends'],['grassland','kazakh','horse','flowers','quiet','altitude'],
    'High summer pasture in the Tian Shan at eighteen hundred metres, grazed by Kazakh herders who move up in June and down again in September.'],

  /* ===== HONG KONG ===== */
  'HKG-victoria-peak': ['Victoria Peak','HKG','viewpoint',22.2759,114.1455,8,['urban','mountain'],['couple','family','friends'],['viewpoint','tram','skyline','night','crowds'],
    'Five hundred and fifty-two metres above the harbour, reached by a tram that has run since 1888, and worth timing for the half hour after sunset.'],
  'HKG-star-ferry': ['The Star Ferry & the harbour','HKG','ferry',22.2940,114.1690,8,['urban','water'],['family','couple','solo'],['ferry','skyline','cheap','night','crossing'],
    'Eight minutes across Victoria Harbour on a green and white boat for the price of a cup of tea, and still the best way to see both skylines.'],
  'HKG-central': ['Central & Sheung Wan','HKG','quarter',22.2850,114.1540,7,['urban'],['solo','couple','friends'],['walk','food','market','escalator','night','modern'],
    'Banks and bars above, dried-seafood shops and antique dealers below, joined by an outdoor escalator eight hundred metres long that runs downhill until ten in the morning.'],
  'HKG-temple-street': ['Temple Street & Mong Kok','HKG','market',22.3110,114.1700,7,['urban'],['friends','solo','couple'],['market','night','streetfood','crowds','neon'],
    'Night market stalls, fortune tellers and open-air Cantonese opera on the Kowloon side, in among the most densely populated streets on earth.'],
  'HKG-tian-tan': ['Lantau & the Tian Tan Buddha','HKG','island',22.2540,113.9050,7,['island','mountain','forest'],['family','couple','friends'],['buddhist','cablecar','hike','island','monastery','crowds'],
    'A thirty-four-metre bronze Buddha on a hilltop above a monastery, reached by a twenty-five-minute cable car over water and ridge from Tung Chung.'],
  'HKG-dragons-back': ['The Dragon’s Back','HKG','trail',22.2400,114.2420,6,['mountain','water','forest'],['friends','couple','solo'],['hike','viewpoint','beach','sea','quiet'],
    'A ridge walk on the southeast of Hong Kong Island, under three hours end to end, finishing at a beach with the open sea on one side all the way.'],
  'HKG-cheung-chau': ['Cheung Chau','HKG','island',22.2100,114.0280,5,['island','water'],['couple','family','friends'],['island','ferry','seafood','beach','quiet','festival'],
    'A dumbbell-shaped island forty minutes out with no cars on it, seafood along the waterfront and a bun festival with climbing towers in May.'],

  /* ===== MACAU ===== */
  'MAC-senado': ['Senado Square & the historic centre','MAC','quarter',22.1930,113.5390,7,['urban'],['couple','family','solo'],['unesco','portuguese','colonial','food','walk','crowds'],
    'A wave-patterned Portuguese pavement at the centre of a UNESCO area of churches, temples and painted houses from four centuries of Macanese trade.'],
  'MAC-st-pauls': ['The Ruins of St Paul’s & Monte Fort','MAC','ruins',22.1980,113.5410,7,['urban'],['couple','family','solo'],['unesco','ruins','portuguese','viewpoint','museum','crowds'],
    'The granite facade of a Jesuit church that burned in 1835, standing alone at the top of a stair, with a seventeenth-century fort on the hill beside it.'],
  'MAC-coloane': ['Coloane & Taipa','MAC','village',22.1160,113.5590,5,['island','water','rural'],['couple','family','solo'],['portuguese','village','food','beach','quiet','walk'],
    'The southern islands, with a Portuguese village square, an egg tart shop people queue at, and beaches of dark sand on the far side.'],
};

/* ---------- the registry contract ---------- */

const CN_PLACE_IDS = Object.keys(CN_PLACES).sort((a, b) => {
  const pa = CN_PLACES[a], pb = CN_PLACES[b];
  return (pb[5] - pa[5]) || pa[0].localeCompare(pb[0]);
});

function cnPlaceGet(id){
  const p = CN_PLACES[id];
  return p ? { id: id, name: p[0], abbr: p[1], kind: p[2], lat: p[3], lon: p[4],
               prom: p[5], land: p[6], who: p[7], flags: p[8], blurb: p[9],
               country: 'CN' } : null;
}

function cnRegionName(code){ return (CN_REGIONS[code] || [])[0] || code; }
function cnKindLabel(k){ return CN_KIND[k] || k; }

function cnRegionPlaces(code){
  return CN_PLACE_IDS.filter(id => CN_PLACES[id][1] === code);
}

function cnKmApart(a, b){
  if (!a || !b) return null;
  const R = 6371, rad = Math.PI / 180;
  const dLat = (b.lat - a.lat) * rad, dLon = (b.lon - a.lon) * rad;
  const s = Math.sin(dLat / 2) ** 2
          + Math.cos(a.lat * rad) * Math.cos(b.lat * rad) * Math.sin(dLon / 2) ** 2;
  return 2 * R * Math.asin(Math.sqrt(s));
}

/* ---------- one clock, five thousand kilometres ----------

   The whole country runs on UTC+8, set to Beijing, and has done
   since 1949. Beijing sits at about 116 degrees east, which is
   almost exactly where UTC+8 belongs, so the clock there is
   honest. Everywhere west of it the sun runs late, and by Kashgar
   at 76 degrees the gap is two hours and forty minutes. Xinjiang
   deals with this by running its own unofficial clock two hours
   behind, so lunch at one o'clock Beijing time is eleven to a
   local family, and the schools, trains and government offices
   do not all agree on which one they mean.

   The useful number is the difference between the clock and the
   sun, in minutes: four minutes per degree of longitude away
   from the 120th meridian, which is what UTC+8 is drawn on.      */

function cnSolarOffsetMin(p){
  if (!p) return 0;
  return Math.round((120 - p.lon) * 4);
}

function cnClockVsSun(p){
  if (!p) return null;
  const m = cnSolarOffsetMin(p);
  if (m < 25) return null;
  const h = Math.floor(m / 60), r = m % 60;
  const span = h ? (h + (h === 1 ? ' hour' : ' hours') + (r ? ' and ' + r + ' minutes' : '')) : (m + ' minutes');
  let note = 'The whole country keeps Beijing time, and here that puts the clock '
           + span + ' ahead of the sun, so midday by the clock is late morning overhead.';
  if (p.abbr === 'XJG') {
    note += ' Xinjiang works around it with an unofficial local clock two hours behind, '
          + 'so always ask which time a train, a tour or a dinner is quoted in.';
  } else if (m >= 90) {
    note += ' Expect late sunrises in winter and light in the sky past ten in June.';
  }
  return note;
}

/* ---------- height ----------

   Altitude is the single thing most likely to spoil a trip here,
   and it is not confined to Tibet. Western Sichuan, Qinghai and
   northern Yunnan all have roads over four thousand metres, and
   Lhasa airport at thirty-six hundred is higher than anything in
   the Alps with a runway on it.                                   */

const CN_ELEV = {
  XZG: 4000, QHI: 3000, YUN: 1800, SCH: 600, GSU: 1600,
  NXA: 1100, XJG: 800, NMG: 1100, SXI: 900, SHX: 500, GZH: 1100,
  CQG: 300, HLJ: 150, JIL: 200, LNG: 100, HEB: 100, BJS: 50,
  TJN: 10, SHA: 5, JSU: 20, ZHJ: 50, ANH: 50, FUJ: 100, JXI: 50,
  SDG: 50, HEN: 100, HUB: 50, HUN: 100, GDG: 30, GXI: 150,
  HAI: 20, HKG: 30, MAC: 10
};

const CN_ELEV_PLACE = {
  'XZG-lhasa': 3650, 'XZG-potala': 3700, 'XZG-jokhang': 3650,
  'XZG-barkhor': 3650, 'XZG-drepung': 3800, 'XZG-ganden': 4300,
  'XZG-namtso': 4718, 'XZG-yamdrok': 4441, 'XZG-shigatse': 3840,
  'XZG-gyantse': 3977, 'XZG-rongbuk': 5150, 'XZG-kailash': 4600,
  'SCH-daocheng-yading': 4100, 'SCH-litang': 4014, 'SCH-langmusi': 3300,
  'SCH-kangding': 2560, 'SCH-siguniang': 3200, 'SCH-jiuzhaigou': 2400,
  'SCH-huanglong': 3300, 'SCH-bipenggou': 3000, 'SCH-hailuogou': 2800,
  'SCH-emeishan': 3099, 'SCH-moxi': 1800, 'SCH-chengdu': 500,
  'QHI-xining': 2275, 'QHI-kumbum': 2600, 'QHI-qinghai-lake': 3205,
  'QHI-bird-island': 3200, 'QHI-chaka': 3059, 'QHI-qilian': 3000,
  'QHI-yushu': 3700, 'QHI-mengda': 2000,
  'YUN-shangri-la': 3200, 'YUN-meili': 3200, 'YUN-yulong': 4500,
  'YUN-lugu': 2690, 'YUN-cangshan': 2600, 'YUN-dali': 1970,
  'YUN-lijiang': 2400, 'YUN-kunming': 1890, 'YUN-xishuangbanna': 550,
  'YUN-wild-elephant': 600, 'YUN-yuanyang': 1600, 'YUN-tiger-leaping': 2000,
  'GSU-labrang': 2900, 'GSU-zhagana': 3000, 'GSU-mati-si': 2500,
  'XJG-karakul': 3600, 'XJG-tashkurgan': 3200, 'XJG-turpan': -50,
  'XJG-jiaohe': -20, 'XJG-emin': 30, 'XJG-sayram': 2070, 'XJG-narat': 1800,
  'XJG-kanas': 1370, 'XJG-hemu': 1200,
  'SHX-huashan': 2154, 'ANH-huangshan': 1864, 'SDG-taishan': 1545,
  'HUN-zhangjiajie': 1100, 'JXI-lushan': 1474, 'FUJ-wuyishan': 700,
  'SCH-leshan': 400, 'GZH-xijiang': 850, 'GZH-jiabang': 900
};

function cnElevation(p){
  if (!p) return 0;
  if (CN_ELEV_PLACE[p.id] !== undefined) return CN_ELEV_PLACE[p.id];
  return CN_ELEV[p.abbr] || 0;
}

/* Two thresholds, because they mean different things. Above 2500
   most people feel it; above 3500 a day of doing nothing is the
   difference between a good week and a wasted one. */
function cnIsHighland(p){ return cnElevation(p) >= 2500; }
function cnIsVeryHigh(p){ return cnElevation(p) >= 3500; }

/* ---------- the coast and which sea ---------- */

const CN_SEA = {
  LNG: 'the Bohai Gulf and the Yellow Sea', TJN: 'the Bohai Gulf',
  HEB: 'the Bohai Gulf', SDG: 'the Bohai Gulf and the Yellow Sea',
  JSU: 'the Yellow Sea', SHA: 'the mouth of the Yangtze',
  ZHJ: 'the East China Sea', FUJ: 'the Taiwan Strait',
  GDG: 'the South China Sea', GXI: 'the Gulf of Tonkin',
  HAI: 'the South China Sea', HKG: 'the South China Sea',
  MAC: 'the Pearl River estuary'
};

const CN_INLAND = {
  BJS: 1, SXI: 1, NMG: 1, JIL: 1, HLJ: 1, ANH: 1, JXI: 1, HEN: 1,
  HUB: 1, HUN: 1, CQG: 1, SCH: 1, GZH: 1, YUN: 1, XZG: 1, SHX: 1,
  GSU: 1, QHI: 1, NXA: 1, XJG: 1
};

const CN_COASTAL_KIND = { beach: 1, island: 1, bay: 1, harbour: 1, ferry: 1 };

function cnIsCoastal(p){
  if (!p) return false;
  if (CN_INLAND[p.abbr]) return false;
  if (CN_COASTAL_KIND[p.kind]) return true;
  const f = p.flags || [];
  return ['beach', 'swim', 'diving', 'snorkel', 'ferry', 'island', 'sea', 'seafood']
    .some(x => f.indexOf(x) !== -1);
}

function cnSeaOf(p){
  if (!p || !cnIsCoastal(p)) return null;
  return CN_SEA[p.abbr] || 'the sea';
}

/* The whole southeast coast takes typhoons, and the season is
   long: a storm can arrive any time from June, the peak is late
   July to the middle of September, and the tail runs into October.
   Hainan, Guangdong, Fujian and Zhejiang get the most. */
const CN_TYPHOON = { HAI: 3, GDG: 3, FUJ: 3, ZHJ: 2, HKG: 3, MAC: 3,
                     GXI: 2, SHA: 2, JSU: 1, SDG: 1, LNG: 1 };

function cnTyphoonRisk(p){ return (p && CN_TYPHOON[p.abbr]) || 0; }

/* ---------- north of the line, south of the line ----------

   The Qinling mountains and the Huai river draw the only line in
   China that explains more than the provincial borders do. North
   of it buildings have central heating, turned on by municipal
   decision in the middle of November and off again in the middle
   of March. South of it they do not, which is why Shanghai and
   Chengdu in January can feel colder indoors than Beijing.        */

function cnIsNorth(p){ return !!p && p.lat >= 33.5; }

function cnHeatingNote(p, date){
  if (!p) return null;
  const m = (date || new Date()).getMonth() + 1;
  const cold = (m >= 11 || m <= 3);
  if (!cold) return null;
  if (cnIsNorth(p)) {
    return 'North of the Qinling and Huai line, so buildings have municipal heating, '
         + 'on from about the middle of November to the middle of March. '
         + 'Indoors is warm and very dry.';
  }
  return 'South of the heating line, so there is no central heating in most buildings. '
       + 'Damp cold gets into rooms here in a way it does not further north, '
       + 'and a hotel with its own heating is worth paying for.';
}

/* ---------- air quality ----------

   The north China plain in winter is the worst of it, and the
   pattern is a few clear days after a cold front followed by a
   build-up under still air. It is much better than it was a
   decade ago but still worth checking before committing a day to
   a view.                                                         */

const CN_SMOG = { BJS: 3, TJN: 3, HEB: 3, SXI: 3, HEN: 3, SDG: 2,
                  SHX: 2, NXA: 2, LNG: 2, JIL: 1, HLJ: 1, JSU: 2,
                  ANH: 2, HUB: 1, SHA: 1, CQG: 2, SCH: 2 };

function cnSmogSeason(p, date){
  if (!p) return null;
  const score = CN_SMOG[p.abbr] || 0;
  if (!score) return null;
  const m = (date || new Date()).getMonth() + 1;
  if (m >= 4 && m <= 9) return null;
  const base = 'Winter air here can be poor for days at a stretch, '
             + 'usually clearing the day after a cold front comes through.';
  return score >= 3 ? base + ' Worth checking the reading before planning a long day outdoors.' : base;
}

/* ---------- the holidays ----------

   Two periods fill every train, hotel and ticketed site in the
   country at once. Golden Week is the first seven days of
   October, fixed. Spring Festival moves with the lunar calendar,
   somewhere between the 21st of January and the 20th of February,
   and the travel season around it runs for about forty days. The
   first week of May is a third, shorter version.                  */

function cnHolidaySeason(date){
  const d = date || new Date();
  const m = d.getMonth() + 1, day = d.getDate();
  if (m === 10 && day <= 7) {
    return 'Golden Week, the first seven days of October, when the whole country travels at once. '
         + 'Trains and the famous sites are at capacity and prices roughly double.';
  }
  if (m === 5 && day <= 5) {
    return 'The May holiday, five days, and busy in the same way as October though for less time.';
  }
  if ((m === 1 && day >= 21) || m === 2) {
    return 'Spring Festival season. The holiday itself moves each year, but the travel rush around it '
         + 'runs about forty days, museums and restaurants close for several days, '
         + 'and the cities empty while the countryside fills.';
  }
  return null;
}

/* ---------- permits ----------

   Tibet needs a Tibet Travel Permit for any foreign visitor, which
   has to be arranged through an agency with a booked itinerary,
   and more paperwork again for Everest, Kailash and anywhere off
   the main road. Parts of western Sichuan and Qinghai that are
   Tibetan in culture do not, which is why they are the usual
   answer for anyone short of time. Southern Xinjiang border
   areas have their own checks.                                     */

function cnNeedsPermit(p){
  if (!p) return false;
  if (p.abbr === 'XZG') return true;
  return (p.flags || []).indexOf('permit') !== -1;
}

function cnPermitNote(p){
  if (!p || !cnNeedsPermit(p)) return null;
  if (p.abbr === 'XZG') {
    let s = 'Tibet needs a Tibet Travel Permit, arranged in advance through an agency '
          + 'with a fixed itinerary and a guide, and it cannot be done on arrival. '
          + 'Allow two to three weeks for it.';
    if (p.id === 'XZG-rongbuk' || p.id === 'XZG-kailash') {
      s += ' This one needs an additional alien travel permit and, for Kailash, a military permit too.';
    }
    return s;
  }
  return 'A permit or a registered guide is needed here, arranged before you travel rather than on the day.';
}

/* ---------- landscape kinds, for the live panel ---------- */

function cnIsKarst(p){
  if (!p) return false;
  return p.kind === 'karst' || (p.flags || []).indexOf('karst') !== -1;
}
function cnIsDesert(p){
  if (!p) return false;
  if (['desert', 'dunes', 'oasis'].indexOf(p.kind) !== -1) return true;
  return (p.land || []).indexOf('desert') !== -1;
}
function cnIsGrottoes(p){
  if (!p) return false;
  return p.kind === 'grottoes' || (p.flags || []).indexOf('grottoes') !== -1;
}
function cnIsGrassland(p){
  if (!p) return false;
  return p.kind === 'grassland' || (p.flags || []).indexOf('grassland') !== -1;
}
function cnIsWall(p){
  if (!p) return false;
  return p.kind === 'wall' || (p.flags || []).indexOf('wall') !== -1;
}
function cnIsSnowy(p){
  if (!p) return false;
  if (cnElevation(p) >= 1500) return true;
  if (p.lat >= 42) return true;
  return (p.flags || []).indexOf('snow') !== -1 || (p.flags || []).indexOf('ski') !== -1;
}
function cnIsSubtropical(p){ return !!p && p.lat < 25; }
function cnIsSeismic(p){
  if (!p) return false;
  return ['SCH', 'YUN', 'XZG', 'QHI', 'XJG', 'GSU', 'TJN', 'HEB', 'NXA']
    .indexOf(p.abbr) !== -1;
}

/* the shared alias the page module and the planner both call */
function cnMaybeCoastal(p){ return cnIsCoastal(p); }
