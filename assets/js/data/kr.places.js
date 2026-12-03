/* ===========================================================
   SOUTH KOREA — regions and places

   Same packed-array shape as everything else in the atlas:

     id -> [ name, region, kind, lat, lon, prominence, land[], who[], flags[], blurb ]

   Its own namespace (KR_PLACES / krPlaceGet), registered with
   core/atlas.js.

   Korea is a small country with a very good train network, which
   changes how it is travelled: almost everywhere in these
   fourteen regions is within three hours of Seoul on the KTX,
   and a great many people day-trip to places that would be
   overnight stops anywhere else. The regions below follow the
   provinces, because unusually that is also how Koreans
   themselves divide the country and how the food is described.

   Four real seasons, and they matter more here than in most of
   Asia. Spring is cherry blossom from late March in the south to
   mid-April in Seoul; summer is hot, humid and has a proper rainy
   season in late June and July; autumn is the best weeks of the
   year and the foliage runs south from the end of September;
   winter is dry, bright and genuinely cold, with the east coast
   and Gangwon under real snow.

   The vocabulary is Korea's own. A -sa ending means a Buddhist
   temple, so Bulguksa is already telling you what it is. A -san
   is a mountain and a -do an island or a province, depending on
   the character. A hanok is a traditional timber house with an
   underfloor heating system called ondol, and a bukchon is the
   quarter where they survive. Jjimjilbang is the bathhouse people
   sleep in and a pojangmacha the orange tent that sells drink and
   fried food after dark.
   =========================================================== */

/* ---------- what a place IS, Korean edition ---------- */
const KR_KIND = {
  city:      'City',
  town:      'Town',
  village:   'Village',
  quarter:   'City quarter',
  market:    'Market',
  palace:    'Palace',
  temple:    'Temple',
  shrine:    'Shrine',
  fortress:  'Fortress',
  tomb:      'Royal tombs',
  ruin:      'Ruins',
  museum:    'Museum',
  memorial:  'Memorial',
  hanok:     'Hanok village',
  mountain:  'Mountain',
  park:      'National park',
  falls:     'Waterfall',
  river:     'River',
  lake:      'Lake',
  island:    'Island',
  beach:     'Beach',
  cave:      'Lava tube',
  crater:    'Crater',
  spring:    'Hot spring',
  bathhouse: 'Bathhouse',
  bridge:    'Bridge',
  border:    'Border zone',
  trail:     'Trail',
  plantation:'Plantation',
  viewpoint: 'Viewpoint',
  tower:     'Tower',
  church:    'Church',
  forest:    'Arboretum',
  cablecar:  'Cable car'
};

/* ---------- what a place is known FOR ---------- */
const KR_FLAG = {
  unesco:    ['UNESCO',           'On the World Heritage list'],
  palace:    ['Palace',           'Built by or for the Joseon court'],
  temple:    ['Temple',           'A working temple, not a monument'],
  templestay:['Temple stay',      'You can sleep here, and get up at three'],
  hanok:     ['Hanok',            'Timber houses, and people still in them'],
  joseon:    ['Joseon',           'The dynasty that ran Korea for five centuries'],
  silla:     ['Silla',            'The kingdom that unified the peninsula'],
  baekje:    ['Baekje',           'The southwestern kingdom, and its tombs'],
  history:   ['History',          'Something happened here'],
  war:       ['Wartime',          'The Korean War, and what it left'],
  museum:    ['Museum',           'A collection worth the trip'],
  art:       ['Art',              'A collection worth the trip'],
  market:    ['Market',           'A working market, not a souvenir street'],
  streetfood:['Street food',      'Eaten standing up, and better for it'],
  food:      ['Food town',        'A reason to come on its own'],
  seafood:   ['Seafood',          'Landed that morning'],
  nightlife: ['Nightlife',        'Still going at two in the morning'],
  cafe:      ['Cafe country',     'The coffee is taken seriously'],
  shopping:  ['Shopping',         'A destination in itself'],
  blossom:   ['Cherry blossom',   'Worth timing a trip around'],
  foliage:   ['Autumn colour',    'The reason to come in October'],
  hike:      ['Hiking',           'A walk with a view at the end'],
  ridge:     ['Ridge walking',    'Granite, chains and a long day'],
  ski:       ['Skiing',           'Lifts, and snow from December'],
  beach:     ['Beach',            'Sand worth the journey'],
  swim:      ['Swimming',         'Water you will actually get into'],
  diving:    ['Diving',           'Worth bringing a certificate for'],
  island:    ['Island hopping',   'The boat is half the point'],
  ferry:     ['By ferry',         'Reached on the water'],
  volcanic:  ['Volcanic',         'Craters, lava tubes and basalt'],
  spa:       ['Hot springs',      'Hot water, and somewhere to sit in it'],
  bath:      ['Bathhouse',        'Scrubbed, steamed and then a sleep'],
  viewpoint: ['Viewpoint',        'The reason people climb the hill'],
  sunrise:   ['Sunrise',          'People get up for it'],
  sunset:    ['Sunset',           'People stop and watch it'],
  quiet:     ['Quiet',            'Still has empty mornings'],
  crowds:    ['Busy',             'Go early or go midweek'],
  crafts:    ['Crafts',           'Makers you can watch at the bench'],
  pottery:   ['Pottery',          'Kilns that have been firing for centuries'],
  tea:       ['Tea',              'Terraces, and somewhere to drink it'],
  bamboo:    ['Bamboo',           'A forest you walk into and go quiet in'],
  festival:  ['Festival',         'Worth timing a trip around'],
  film:      ['On screen',        'A film or a drama was shot here'],
  trains:    ['By rail',          'The train is the better way in'],
  cablecar:  ['Cable car',        'The way up, and a view on the way'],
  wall:      ['City wall',        'Walkable, and the whole way round'],
  dmz:       ['The DMZ',          'The border, and what it has preserved'],
  birds:     ['Birdwatching',     'Worth carrying the binoculars'],
  wildlife:  ['Wildlife',         'Animals you came to see'],
  rural:     ['Farm country',     'Terraces, orchards and slow roads'],
  modern:    ['Modern design',    'Built recently, and worth looking at'],
  night:     ['After dark',       'It changes completely at night'],
  camping:   ['Camping',          'Worth sleeping outside for'],
  memorial:  ['Memorial',         'Built to remember something'],
  sea:       ['On the sea',       'The water is part of the view'],
  waterfall: ['Waterfall',        'Worth the walk in'],
  fortress:  ['Fortress',         'Walls, gates and a garrison'],
  crater:    ['Crater',           'A cone you can walk into or around'],
  nightmarket:['Night market',    'The town changes after dark']
};

/* ---------- the fourteen regions ---------- */
const KR_REGIONS = {
  SEO: ['Seoul', '서울', 'urban',
    'Ten million people between a river and a ring of granite mountains, with five Joseon palaces in the middle, a hanok quarter above them and a hiking trail twenty minutes from any subway station.'],
  GYG: ['Gyeonggi & around Seoul', '경기도', 'rural',
    'The province that wraps around the capital, holding the walled city of Suwon, the royal tombs, the porcelain kilns and the folk village.'],
  INC: ['Incheon & the west sea islands', '인천', 'island',
    'The port and the airport, with the oldest Chinatown in Korea, and a scatter of tidal islands in the Yellow Sea reached by ferry from the terminal.'],
  DMZ: ['The DMZ & the border', '비무장지대', 'forest',
    'Four kilometres wide and two hundred and fifty long, sealed since 1953, which has made it the best-preserved temperate habitat in East Asia by accident.'],
  GAW: ['Gangwon & the east coast', '강원도', 'mountain',
    'The mountainous northeast, with Seoraksan at the centre of it, ski resorts that held the 2018 Olympics and a straight sandy coast facing the sunrise.'],
  CHC: ['Chungcheong', '충청도', 'rural',
    'The quiet middle of the country, with the Baekje capitals at Gongju and Buyeo, the Sobaek mountains and the hot springs at Daejeon.'],
  JLB: ['North Jeolla & Jeonju', '전라북도', 'rural',
    'The home of Korean food, with the largest surviving hanok village at its centre, bibimbap as a local dish rather than a national one, and the Jiri massif to the south.'],
  JLN: ['South Jeolla & the southwest islands', '전라남도', 'island',
    'Tea terraces, bamboo forest, the temple at Songgwangsa and more than two thousand islands off a ragged coast, most of them with nobody on them.'],
  GYB: ['North Gyeongsang & Andong', '경상북도', 'rural',
    'Confucian Korea: the academies, the clan villages still lived in, the mask dances, and Hahoe inside a bend of the river.'],
  GYJ: ['Gyeongju', '경주', 'historic',
    'The Silla capital for a thousand years, called a museum without walls, with royal burial mounds in the middle of the town and Bulguksa on the hill behind.'],
  DAE: ['Daegu', '대구', 'urban',
    'The third city, hot in summer and proud of it, with a medicine market four hundred years old, modern galleries and the Palgongsan ridge above.'],
  GYN: ['South Gyeongsang', '경상남도', 'water',
    'The south coast, with Tongyeong and the Hallyeo waterway, the temple at Haeinsa holding the Tripitaka, and Jinju’s fortress over the river.'],
  BUS: ['Busan', '부산', 'beach',
    'The second city and the biggest port, built up the sides of mountains onto beaches, with the largest fish market in the country and a hillside of painted houses.'],
  JEJ: ['Jeju', '제주도', 'volcanic',
    'A volcanic island off the south coast with a 1,947-metre shield volcano in the middle, lava tubes under it, a coastal trail all the way round and its own language.']
};

/* ---------- the places ---------- */
const KR_PLACES = {

  /* ===== SEOUL ===== */
  'SEO-gyeongbokgung': ['Gyeongbokgung','SEO','palace',37.5796,126.9770,10,['urban'],['family','couple','solo'],['palace','joseon','history','crowds'],
    'The main Joseon palace of 1395, razed by the Japanese twice and rebuilt both times, with a guard-changing ceremony at the gate and the mountain Bugaksan directly behind it.'],
  'SEO-changdeokgung': ['Changdeokgung & the Secret Garden','SEO','palace',37.5794,126.9910,9,['urban','forest'],['couple','family','solo'],['unesco','palace','joseon','quiet'],
    'The palace the kings actually preferred, laid out to follow the hill rather than a grid, with a thirty-hectare garden behind it that is visited only on a timed tour.'],
  'SEO-bukchon': ['Bukchon Hanok Village','SEO','hanok',37.5826,126.9830,8,['urban'],['couple','family','solo'],['hanok','joseon','quiet','crowds'],
    'Nine hundred timber houses on the slope between the two palaces, still lived in, which is why the signs ask visitors to be quiet after dark.'],
  'SEO-insadong': ['Insadong','SEO','quarter',37.5717,126.9858,7,['urban'],['family','couple','solo'],['crafts','art','food','shopping'],
    'The old antiques and brush-and-ink street, now a mix of genuine craft shops and tourist stalls, with tea houses hidden up alleys off it.'],
  'SEO-gwangjang': ['Gwangjang Market','SEO','market',37.5700,126.9997,8,['urban'],['friends','solo','family'],['streetfood','market','food','crowds'],
    'Korea’s oldest covered market, from 1905, and the best introduction to its street food: mung-bean pancakes, knife-cut noodles and raw beef, eaten elbow to elbow.'],
  'SEO-namsan': ['Namsan & N Seoul Tower','SEO','tower',37.5512,126.9882,8,['urban','mountain'],['couple','family','friends'],['viewpoint','sunset','cablecar','crowds'],
    'The hill in the middle of the city with a tower on it, reached on foot in thirty minutes or by cable car, and the place to understand the shape of Seoul.'],
  'SEO-hongdae': ['Hongdae','SEO','quarter',37.5563,126.9220,7,['urban'],['friends','solo','group'],['nightlife','night','cafe','art'],
    'The university quarter, the centre of indie music and street performance, and the part of the city that is busiest at two in the morning.'],
  'SEO-itaewon': ['Itaewon & Gyeongnidan','SEO','quarter',37.5345,126.9947,6,['urban'],['friends','couple','solo'],['nightlife','food','cafe'],
    'The old foreign quarter beside the former American garrison, now a long hillside of restaurants from everywhere, with the war memorial at the bottom.'],
  'SEO-dongdaemun': ['Dongdaemun & the DDP','SEO','quarter',37.5663,127.0092,7,['urban'],['friends','solo','family'],['modern','shopping','night','art'],
    'Zaha Hadid’s aluminium building with no straight lines, set among wholesale fabric markets that trade from ten at night until dawn.'],
  'SEO-seoul-fortress': ['The Seoul City Wall','SEO','trail',37.5900,126.9800,7,['urban','mountain'],['solo','couple','friends'],['wall','hike','viewpoint','joseon'],
    'Eighteen and a half kilometres of 1396 wall over four mountains, walkable the whole way round in a long day, with the city on one side the entire time.'],
  'SEO-bukhansan': ['Bukhansan','SEO','mountain',37.6586,126.9775,8,['mountain','forest'],['friends','solo','couple'],['hike','ridge','foliage','viewpoint'],
    'A granite national park inside the city limits, reached by subway, with three peaks over eight hundred metres and more visitors per hectare than any park on earth.'],
  'SEO-jongmyo': ['Jongmyo Shrine','SEO','shrine',37.5747,126.9944,7,['urban','forest'],['solo','couple'],['unesco','joseon','quiet','history'],
    'The Confucian shrine holding the tablets of the Joseon kings, a single hall a hundred metres long, and the most deliberately austere building in Korea.'],
  'SEO-ikseon-dong': ['Ikseon-dong','SEO','quarter',37.5740,126.9900,7,['urban'],['couple','friends','solo'],['hanok','cafe','food','quiet'],
    'A block of 1920s hanok alleys too narrow for cars, saved from redevelopment and now full of small restaurants and coffee bars.'],
  'SEO-han-river': ['The Han River parks','SEO','river',37.5260,126.9350,7,['urban','water'],['family','friends','couple'],['quiet','sunset','night'],
    'Forty kilometres of riverbank park through the middle of the city, where Seoul picnics on summer nights with fried chicken delivered to the grass.'],
  'SEO-national-museum': ['The National Museum of Korea','SEO','museum',37.5240,126.9803,8,['urban'],['family','solo','couple'],['museum','history','art'],
    'The sixth largest museum in the world, free, with a ten-storey Goryeo pagoda standing inside the main hall and a gold crown from Silla upstairs.'],
  'SEO-myeongdong': ['Myeongdong','SEO','quarter',37.5636,126.9826,6,['urban'],['family','friends','group'],['shopping','streetfood','crowds','night'],
    'The cosmetics and shopping street, with a food-cart lane down the middle of it after six, and more people per square metre than anywhere else in Korea.'],
  'SEO-seoul-forest': ['Seoul Forest','SEO','park',37.5444,127.0374,6,['urban','forest'],['family','couple','solo'],['quiet','blossom','foliage'],
    'A former racecourse and water-treatment works turned into a park beside the Han, with deer, a greenhouse and the city’s best cherry trees in April.'],
  'SEO-jjimjilbang': ['The Seoul bathhouses','SEO','bathhouse',37.5600,127.0000,7,['urban'],['friends','solo','family'],['bath','spa','quiet'],
    'Open all night, segregated for the baths and mixed for the heated floors upstairs, where a scrub removes a layer of you and the sleep afterwards is the point.'],
  'SEO-noryangjin': ['Noryangjin Fish Market','SEO','market',37.5147,126.9400,6,['urban'],['friends','family','solo'],['seafood','market','food','night'],
    'A wholesale fish market where you buy at a stall downstairs and carry it up to a restaurant that cooks it, open through the night.'],
  'SEO-deoksugung': ['Deoksugung','SEO','palace',37.5658,126.9751,6,['urban'],['couple','solo','family'],['palace','joseon','history','quiet'],
    'The smallest palace, where the last king lived after Korea lost its independence, with two western-style buildings among the Korean ones.'],

  /* ===== GYEONGGI & AROUND SEOUL ===== */
  'GYG-suwon-hwaseong': ['Hwaseong Fortress','GYG','fortress',37.2880,127.0140,9,['urban'],['family','couple','solo'],['unesco','wall','joseon','hike'],
    'Five and a half kilometres of wall built in 1796 by a king who wanted to move the capital, documented so completely that it was rebuilt exactly after the war.'],
  'GYG-korean-folk-village': ['The Korean Folk Village','GYG','village',37.2600,127.1200,7,['rural'],['family','group','couple'],['history','crafts','film','quiet'],
    'Two hundred and sixty relocated buildings from every province, worked rather than displayed, and where a good share of Korean historical drama is shot.'],
  'GYG-joseon-tombs': ['The Joseon Royal Tombs','GYG','tomb',37.6400,127.0900,7,['forest','rural'],['solo','couple','family'],['unesco','joseon','quiet','history'],
    'Forty burial mounds in woodland around Seoul, laid out to the same plan for five hundred years, and almost always empty of visitors.'],
  'GYG-icheon': ['Icheon','GYG','town',37.2792,127.4425,6,['rural'],['couple','solo','family'],['pottery','crafts','spa','food'],
    'The ceramics town, with three hundred working kilns, a biennale and a rice reputation good enough that it was sent to the royal table.'],
  'GYG-nami-island': ['Nami Island','GYG','island',37.7900,127.5250,7,['island','forest','water'],['couple','family','friends'],['film','foliage','blossom','quiet'],
    'A half-moon island in the Han with avenues of metasequoia and ginkgo, made famous by a 2002 drama and busiest in the October colour.'],
  'GYG-petite-france': ['Petite France & the Garden of Morning Calm','GYG','village',37.7700,127.5200,5,['rural','forest'],['family','couple'],['film','quiet','foliage'],
    'A French-themed village and a botanical garden near Nami, visited together, and lit for a winter light festival from December.'],
  'GYG-paju-book-city': ['Paju Book City','GYG','town',37.7100,126.7200,6,['rural'],['solo','couple'],['modern','art','quiet','cafe'],
    'A planned town of publishing houses north of Seoul, with architecture commissioned from a who’s who of Korean practice and a very good bookshop in each.'],
  'GYG-yangpyeong': ['Dumulmeori, Yangpyeong','GYG','river',37.5400,127.3100,6,['water','rural'],['couple','family','solo'],['sunrise','quiet','blossom'],
    'Where the north and south branches of the Han meet, with a four-hundred-year-old zelkova on the point and mist on the water at dawn.'],
  'GYG-everland': ['Everland','GYG','park',37.2940,127.2020,5,['rural'],['family','group','friends'],['crowds','quiet'],
    'The largest theme park in the country, with a wooden roller coaster that is genuinely frightening and a tulip festival in April.'],
  'GYG-ganghwa': ['Ganghwa Island','GYG','island',37.7470,126.4880,6,['island','rural'],['solo','couple','family'],['history','dmz','quiet','ferry'],
    'A large island at the Han estuary with dolmens from 1000 BC, coastal forts, and North Korea visible across the water on a clear day.'],

  /* ===== INCHEON & THE WEST SEA ISLANDS ===== */
  'INC-chinatown': ['Incheon Chinatown','INC','quarter',37.4750,126.6180,6,['urban'],['family','friends','solo'],['food','history','quiet'],
    'The oldest Chinatown in Korea, from 1884, and the birthplace of jjajangmyeon, the black-bean noodle dish that Koreans eat on moving day.'],
  'INC-songdo': ['Songdo','INC','quarter',37.3890,126.6430,5,['urban'],['family','couple'],['modern','quiet','cafe'],
    'A city built from nothing on reclaimed mud flats since 2003, with a central park, a canal and a strange emptiness that is itself the attraction.'],
  'INC-muuido': ['Muuido','INC','island',37.3900,126.4300,6,['island','beach'],['family','couple','friends'],['beach','quiet','ferry','seafood'],
    'An island a short ferry from the airport with a tidal beach and pine woods, which makes it the best long-layover escape in Korea.'],
  'INC-ganghwa-dolmens': ['The Ganghwa dolmens','INC','ruin',37.7600,126.4300,6,['rural'],['solo','couple','family'],['unesco','history','quiet'],
    'Bronze Age table dolmens, one of them with a capstone of fifty tonnes, part of the densest concentration of megaliths anywhere in the world.'],
  'INC-baengnyeong': ['Baengnyeongdo','INC','island',37.9650,124.6800,6,['island','beach'],['solo','couple'],['quiet','ferry','birds','dmz'],
    'The northernmost inhabited island, four hours by ferry and fifteen kilometres from North Korea, with a beach hard enough to land aircraft on.'],
  'INC-deokjeokdo': ['Deokjeokdo','INC','island',37.2300,126.1400,6,['island','beach','forest'],['family','couple','friends'],['beach','quiet','ferry','camping'],
    'An hour by fast ferry, with a two-kilometre beach backed by three-hundred-year-old pines and a hill walk across the middle.'],
  'INC-wolmido': ['Wolmido','INC','quarter',37.4750,126.5970,5,['urban','water'],['family','friends','group'],['seafood','sunset','night'],
    'The seafront strip where Incheon goes on a summer evening, with a landing-point memorial to 1950 and a great deal of fried clams.'],
  'INC-incheon-landing': ['The Incheon Landing Memorial','INC','memorial',37.4400,126.6400,5,['urban','water'],['solo','family'],['war','history','museum'],
    'The hall above the beach where MacArthur came ashore in September 1950 on a tide that only worked for a few hours a month.'],

  /* ===== THE DMZ & THE BORDER ===== */
  'DMZ-jsa': ['The Joint Security Area','DMZ','border',37.9550,126.6780,9,['forest'],['solo','couple','group'],['dmz','war','history'],
    'Panmunjom, where the blue huts straddle the line and the two sides stand metres apart, visited only on an approved tour and closed without notice.'],
  'DMZ-third-tunnel': ['The Third Infiltration Tunnel','DMZ','border',37.9200,126.7000,8,['forest'],['family','solo','group'],['dmz','war','history','crowds'],
    'One of four tunnels found under the line, seventy-three metres down and wide enough for thirty thousand soldiers an hour, walked down in a hard hat.'],
  'DMZ-dora-observatory': ['Dora Observatory','DMZ','viewpoint',37.9050,126.7000,8,['forest'],['family','solo','couple'],['dmz','viewpoint','war'],
    'The closest civilian view into North Korea, over the propaganda village of Kijong-dong and, on a clear day, the city of Kaesong.'],
  'DMZ-imjingak': ['Imjingak','DMZ','memorial',37.8870,126.7400,7,['water','rural'],['family','solo','couple'],['war','history','memorial'],
    'A park at the end of the road north, with a bombed bridge, a steam engine shot to pieces in 1950, and ribbons tied by families who cannot cross.'],
  'DMZ-cheorwon': ['Cheorwon','DMZ','border',38.1500,127.3100,7,['rural','water'],['solo','couple'],['birds','war','dmz','quiet'],
    'A plain on the eastern border where red-crowned cranes winter in the paddy, with the ruins of a 1930s workers’ party hall shelled in the war.'],
  'DMZ-goseong-unification': ['Goseong Unification Observatory','DMZ','viewpoint',38.5800,128.3600,6,['mountain','water'],['solo','family'],['dmz','viewpoint','quiet'],
    'The northeast corner, looking up the coast into the North with Kumgangsan visible behind it, and the only place the DMZ meets the sea.'],
  'DMZ-peace-trail': ['The DMZ Peace Trail','DMZ','trail',38.3000,128.0000,6,['forest','mountain'],['solo','couple','friends'],['dmz','hike','quiet','birds'],
    'Sections of the civilian control line opened to escorted walking since 2019, through forest that has had no public access for seventy years.'],

  /* ===== GANGWON & THE EAST COAST ===== */
  'GAW-seoraksan': ['Seoraksan','GAW','mountain',38.1194,128.4656,10,['mountain','forest'],['friends','couple','solo'],['hike','ridge','foliage','cablecar'],
    'Granite spires and ravines in the northeast, the most dramatic mountains in South Korea, and the first place the autumn colour arrives at the end of September.'],
  'GAW-ulsanbawi': ['Ulsanbawi','GAW','mountain',38.1400,128.4600,8,['mountain'],['friends','solo','couple'],['hike','ridge','viewpoint','foliage'],
    'Six granite domes above Seoraksan reached by eight hundred and eight steel steps, which is a short walk and a very steep one.'],
  'GAW-sokcho': ['Sokcho','GAW','city',38.2070,128.5920,7,['beach','urban'],['family','couple','solo'],['seafood','beach','food','quiet'],
    'The port under Seoraksan, with a fish market, a hand-pulled ferry across the inlet and a community descended from refugees who came south in 1950.'],
  'GAW-gangneung': ['Gangneung','GAW','city',37.7520,128.8760,7,['beach','urban'],['couple','family','solo'],['cafe','beach','joseon','food'],
    'The east coast city that hosted the 2018 ice events, with a coffee street that started the Korean roasting obsession and the oldest wooden house in the country.'],
  'GAW-jeongdongjin': ['Jeongdongjin','GAW','beach',37.6900,129.0330,7,['beach'],['couple','family','friends'],['sunrise','beach','trains','quiet'],
    'The railway station closest to the sea anywhere in the world, where trains arrive before dawn on New Year’s Day so that people can watch the first sunrise.'],
  'GAW-pyeongchang': ['Pyeongchang','GAW','town',37.3700,128.3900,6,['mountain'],['family','friends','couple'],['ski','hike','quiet','foliage'],
    'The 2018 Winter Olympics host, at seven hundred metres, with the ski resorts above it and a sheep farm on a ridge that people walk in summer.'],
  'GAW-odaesan': ['Odaesan','GAW','park',37.7940,128.5430,7,['mountain','forest'],['solo','couple','family'],['temple','templestay','hike','foliage'],
    'A gentler massif than Seoraksan, with a fir-lined approach to Woljeongsa and one of the country’s best-known temple stays.'],
  'GAW-naksansa': ['Naksansa','GAW','temple',38.1230,128.6290,6,['beach','mountain'],['couple','family','solo'],['temple','sunrise','viewpoint','sea'],
    'A temple of 671 on a headland above the sea, burned in a forest fire in 2005 and rebuilt, with a sixteen-metre stone Avalokitesvara over the water.'],
  'GAW-hwanseongul': ['Hwanseongul Cave','GAW','cave',37.2800,129.0500,6,['mountain'],['family','couple','friends'],['quiet','viewpoint'],
    'The largest limestone cave in Korea, six and a half kilometres long with an underground waterfall, reached by a steep forty-minute climb.'],
  'GAW-chuncheon': ['Chuncheon','GAW','city',37.8810,127.7300,6,['water','urban'],['friends','family','couple'],['food','quiet','trains','island'],
    'A lake city an hour from Seoul by train, known throughout Korea for dakgalbi, chicken stir-fried at the table with rice cake and cabbage.'],

  /* ===== CHUNGCHEONG ===== */
  'CHC-gongju': ['Gongju','CHC','town',36.4466,127.1190,7,['rural','water'],['solo','couple','family'],['unesco','baekje','history','quiet'],
    'A Baekje capital on the Geum river, with a hilltop fortress and the undisturbed tomb of King Muryeong, found by accident in 1971 while digging a drain.'],
  'CHC-buyeo': ['Buyeo','CHC','town',36.2750,126.9100,7,['rural','water'],['solo','couple'],['unesco','baekje','history','quiet'],
    'The last Baekje capital, which fell in 660, with a cliff above the river that three thousand court women are said to have jumped from, and a very good museum.'],
  'CHC-daejeon': ['Daejeon','CHC','city',36.3504,127.3845,5,['urban'],['family','solo'],['spa','food','museum','trains'],
    'The research city and rail junction in the middle of the country, with hot springs at Yuseong and a science museum that is better than it needs to be.'],
  'CHC-sobaeksan': ['Sobaeksan','CHC','mountain',36.9560,128.4850,7,['mountain','forest'],['friends','solo','couple'],['hike','ridge','foliage','quiet'],
    'A long ridge walk on the Chungcheong border, with royal azalea across the tops in late May and far fewer people than the eastern mountains.'],
  'CHC-danyang': ['Danyang','CHC','town',36.9850,128.3650,7,['water','mountain'],['couple','family','friends'],['viewpoint','cablecar','quiet','hike'],
    'A small town on a bend of the Namhan under limestone peaks, with a paragliding hill, caves and a riverside walk out to eight scenic points.'],
  'CHC-guinsa': ['Guinsa','CHC','temple',36.9800,128.4500,6,['mountain','forest'],['solo','couple'],['temple','quiet','templestay','hike'],
    'A Cheontae order temple built up both sides of a narrow valley in concrete and timber since 1945, which looks like nothing else in Korea.'],
  'CHC-magoksa': ['Magoksa','CHC','temple',36.5600,127.0100,6,['forest','water'],['couple','solo','family'],['unesco','temple','templestay','quiet'],
    'A temple in a bend of a stream near Gongju, on the World Heritage list with six others, and known for a spring walk under the cherry trees.'],
  'CHC-haemi': ['Haemi Fortress','CHC','fortress',36.7100,126.5900,5,['rural'],['solo','couple','family'],['history','wall','quiet'],
    'A low walled fort on the west coast where hundreds of Catholics were executed in the 1860s, now a quiet grass enclosure visited by pilgrims.'],
  'CHC-cheongju': ['Cheongju','CHC','city',36.6424,127.4890,5,['urban'],['solo','family'],['museum','history','food'],
    'Where the oldest surviving book printed with movable metal type was made in 1377, seventy-eight years before Gutenberg, with a museum devoted to it.'],
  'CHC-boryeong': ['Boryeong & Daecheon Beach','CHC','beach',36.3170,126.5120,6,['beach'],['friends','family','group'],['beach','festival','swim','seafood'],
    'A west-coast beach town that holds a mud festival each July, which has become one of the largest foreign-attended events in Korea.'],

  /* ===== NORTH JEOLLA & JEONJU ===== */
  'JLB-jeonju-hanok': ['Jeonju Hanok Village','JLB','hanok',35.8150,127.1530,9,['urban'],['family','couple','solo'],['hanok','food','crafts','crowds'],
    'Seven hundred traditional houses in one quarter, the largest such concentration in Korea, with hanbok rental, paper workshops and a great deal of food.'],
  'JLB-jeonju-bibimbap': ['Jeonju bibimbap','JLB','market',35.8140,127.1500,8,['urban'],['friends','couple','solo'],['food','streetfood'],
    'The dish in its home town, where it is made with beef tartare and a stock-cooked rice, and where the old restaurants serve little else.'],
  'JLB-jeondong-cathedral': ['Jeondong Cathedral','JLB','church',35.8140,127.1490,6,['urban'],['couple','solo','family'],['history','quiet'],
    'A Romanesque brick church of 1914 built on the spot where the first Korean Catholic martyrs were executed in 1791.'],
  'JLB-naejangsan': ['Naejangsan','JLB','park',35.4830,126.8880,8,['mountain','forest'],['family','couple','friends'],['foliage','hike','temple','crowds'],
    'The most famous autumn colour in the country, with a tunnel of maples on the approach that is full for about ten days in early November.'],
  'JLB-maisan': ['Maisan','JLB','mountain',35.7670,127.4000,7,['mountain'],['couple','solo','family'],['hike','temple','quiet','viewpoint'],
    'Two conglomerate peaks shaped like horse ears, with a temple beneath them surrounded by eighty stone pagodas stacked without mortar in the 1890s.'],
  'JLB-seonunsa': ['Seonunsa','JLB','temple',35.4970,126.5780,6,['forest','mountain'],['solo','couple'],['temple','foliage','quiet','hike'],
    'A temple of 577 in a valley of camellia, which flowers in April, and maple, which turns in November, with a good walk up to a rock-carved Buddha.'],
  'JLB-gunsan': ['Gunsan','JLB','town',35.9670,126.7370,6,['urban','water'],['solo','couple'],['history','food','quiet','film'],
    'A rice-exporting port under the Japanese occupation, with more colonial-era buildings standing than anywhere else and a bakery people queue for.'],
  'JLB-jirisan-north': ['Jirisan, the northern approach','JLB','mountain',35.3370,127.7300,8,['mountain','forest'],['friends','solo','couple'],['hike','ridge','foliage','camping'],
    'The first national park in Korea, a massif of twenty peaks over a thousand metres, with a three-day ridge traverse that is the classic Korean walk.'],
  'JLB-byeonsan': ['Byeonsanbando','JLB','park',35.6200,126.5300,6,['beach','mountain','forest'],['family','couple','solo'],['beach','hike','quiet','sunset'],
    'A national park where the mountains meet the Yellow Sea, with tidal flats, a waterfall walk and sunsets over the water rather than the land.'],
  'JLB-muju': ['Muju','JLB','town',36.0070,127.6610,5,['mountain','forest'],['family','friends','couple'],['ski','hike','quiet','foliage'],
    'A ski resort town in the Deogyusan range, with a gondola to a 1,520-metre ridge that is walked in summer and skied from December.'],

  /* ===== SOUTH JEOLLA & THE SOUTHWEST ISLANDS ===== */
  'JLN-boseong': ['Boseong tea fields','JLN','plantation',34.7700,127.0800,8,['rural','mountain'],['couple','family','solo'],['tea','viewpoint','quiet','film'],
    'Terraces of green tea climbing a hillside in regular stripes since 1939, lit for a festival in winter and walked through on stone steps.'],
  'JLN-damyang': ['Damyang bamboo forest','JLN','park',35.3230,126.9900,7,['forest'],['couple','family','solo'],['bamboo','quiet','foliage','cafe'],
    'Juknokwon, three hundred thousand square metres of bamboo on paths that go quiet and green, with a garden village of pavilions nearby.'],
  'JLN-songgwangsa': ['Songgwangsa','JLN','temple',35.0000,127.2800,7,['forest','mountain'],['solo','couple','family'],['temple','templestay','quiet','unesco'],
    'One of the three jewel temples, this one for the monastic community, where the temple stay is the real thing rather than a performance.'],
  'JLN-suncheon-bay': ['Suncheon Bay','JLN','park',34.8850,127.5090,8,['water','rural'],['family','couple','solo'],['birds','sunset','quiet','viewpoint'],
    'The largest reed bed in Korea on a tidal bay, with hooded cranes wintering in it and a hill path that looks down on the whole S-shaped channel.'],
  'JLN-yeosu': ['Yeosu','JLN','city',34.7604,127.6622,7,['beach','urban','island'],['couple','family','friends'],['seafood','night','island','cablecar'],
    'A harbour city on a peninsula with islands off it, a cable car across the water and a night view that Koreans will cross the country for.'],
  'JLN-jindo': ['Jindo','JLN','island',34.4870,126.2630,7,['island','water'],['family','couple','solo'],['festival','quiet','ferry','seafood'],
    'An island known for a native dog breed and for a tidal parting each spring when a 2.8-kilometre causeway of seabed appears for an hour.'],
  'JLN-cheongsando': ['Cheongsando','JLN','island',34.1700,126.8900,7,['island','rural'],['couple','solo','family'],['quiet','hike','ferry','rural'],
    'A slow-food island of terraced fields and stone walls, where the pace is the designated attraction and the ferry is the only way in.'],
  'JLN-heuksando': ['Heuksando','JLN','island',34.6800,125.4300,6,['island','water'],['solo','couple'],['ferry','quiet','seafood','hike'],
    'Two hours by fast ferry into the Yellow Sea, with a ring road round the island and skate fermented in the local way for anyone brave enough.'],
  'JLN-wando': ['Wando','JLN','island',34.3110,126.7550,6,['island','beach'],['family','couple','solo'],['seafood','beach','ferry','quiet'],
    'The seaweed and abalone capital of Korea, joined to the mainland by a bridge, and the jumping-off point for the smaller islands.'],
  'JLN-mokpo': ['Mokpo','JLN','city',34.8118,126.3922,6,['urban','water'],['solo','couple','family'],['seafood','history','cablecar','ferry'],
    'The port at the end of the southwestern line, with a hill of Japanese colonial buildings, a long cable car over the harbour and very good raw fish.'],
  'JLN-gwangju': ['Gwangju','JLN','city',35.1595,126.8526,6,['urban'],['solo','couple','family'],['art','history','food','museum'],
    'The sixth city, with a biennale that is the most serious contemporary art event in Asia and a May 18 memorial to the 1980 uprising.'],
  'JLN-hwasun-dolmens': ['The Hwasun dolmens','JLN','ruin',34.9800,126.9300,5,['rural','forest'],['solo','couple'],['unesco','history','quiet','hike'],
    'Six hundred megaliths strung along a ten-kilometre valley, including one capstone of two hundred and eighty tonnes still in the quarry.'],

  /* ===== NORTH GYEONGSANG & ANDONG ===== */
  'GYB-hahoe': ['Hahoe Folk Village','GYB','village',36.5390,128.5180,8,['rural','water'],['family','couple','solo'],['unesco','joseon','hanok','quiet'],
    'A clan village inside a loop of the Nakdong, lived in by the same family for six hundred years, with a mask dance that mocks the aristocracy who built it.'],
  'GYB-andong': ['Andong','GYB','town',36.5684,128.7294,7,['rural','water'],['solo','couple','family'],['joseon','food','history','quiet'],
    'The Confucian heartland, with a Joseon academy, a soju distilled to forty-five per cent and a salted mackerel dish that comes from being far from the sea.'],
  'GYB-dosan-seowon': ['Dosan Seowon','GYB','museum',36.7260,128.8460,6,['rural','water'],['solo','couple'],['unesco','joseon','quiet','history'],
    'The academy founded by Yi Hwang, who is on the thousand-won note, where the strict simplicity of the buildings is the entire architectural argument.'],
  'GYB-cheongnyangsan': ['Cheongnyangsan','GYB','mountain',36.8000,128.9100,6,['mountain','forest'],['solo','friends','couple'],['hike','foliage','quiet','viewpoint'],
    'A small sharp range of twelve peaks above the Nakdong, with a hanging bridge between two of them and almost nobody on the paths.'],
  'GYB-juwangsan': ['Juwangsan','GYB','park',36.3930,129.1700,7,['mountain','forest','water'],['couple','family','friends'],['hike','foliage','waterfall','quiet'],
    'The smallest national park, a gorge of rock walls and three waterfalls on an easy walk, and spectacular for about two weeks in late October.'],
  'GYB-pohang': ['Pohang','GYB','city',36.0190,129.3435,5,['beach','urban'],['family','solo','couple'],['sunrise','seafood','beach','quiet'],
    'A steel city on the east coast with a sunrise park at Homigot where two bronze hands reach out of the sea, and raw fish eaten off the boats.'],
  'GYB-ulleungdo': ['Ulleungdo','GYB','island',37.5000,130.8667,7,['island','mountain','volcanic'],['friends','couple','solo'],['ferry','hike','volcanic','quiet'],
    'A volcanic island three hours into the East Sea, with a road that was only completed in 2019, sheer cliffs and squid drying on every rack.'],
  'GYB-buseoksa': ['Buseoksa','GYB','temple',36.9900,128.6600,6,['mountain','forest'],['solo','couple'],['unesco','temple','quiet','foliage'],
    'A temple of 676 whose main hall from 1376 is one of the oldest wooden buildings in Korea, with a view down the valley from the terrace in front of it.'],
  'GYB-mungyeong': ['Mungyeong Saejae','GYB','trail',36.7500,128.0700,6,['mountain','forest'],['family','couple','solo'],['hike','joseon','quiet','film'],
    'The old pass between Seoul and the southeast, with three restored gates on an easy six-kilometre walk, and a drama set used for historical filming.'],
  'GYB-yeongju': ['Yeongju','GYB','town',36.8060,128.6240,5,['rural'],['solo','couple'],['joseon','quiet','history','rural'],
    'An apple-growing town with Sosu Seowon, the first of the Confucian academies, founded in 1543 and the model for all the others.'],

  /* ===== GYEONGJU ===== */
  'GYJ-bulguksa': ['Bulguksa','GYJ','temple',35.7900,129.3320,9,['mountain','forest'],['family','couple','solo'],['unesco','temple','silla','crowds'],
    'The Silla temple of 751, rebuilt but on its original stone terraces and bridges, which are the oldest things in it and the ones worth standing on.'],
  'GYJ-seokguram': ['Seokguram Grotto','GYJ','temple',35.7950,129.3490,9,['mountain'],['couple','solo','family'],['unesco','silla','history','sunrise'],
    'A granite Buddha of 774 in an artificial domed cave on the ridge above Bulguksa, facing the sunrise over the East Sea, seen now through glass.'],
  'GYJ-tumuli-park': ['Daereungwon tumuli','GYJ','tomb',35.8350,129.2120,8,['urban','rural'],['family','couple','solo'],['silla','history','quiet','blossom'],
    'Twenty-three grass-covered royal burial mounds in the middle of the town, one of them opened so you can walk inside and see the gold crown in place.'],
  'GYJ-cheomseongdae': ['Cheomseongdae','GYJ','ruin',35.8350,129.2190,7,['rural'],['family','couple','solo'],['silla','history','blossom'],
    'A bottle-shaped stone tower of 647, the oldest surviving astronomical observatory in East Asia, built from three hundred and sixty-two stones.'],
  'GYJ-anapji': ['Donggung & Wolji','GYJ','ruin',35.8350,129.2260,8,['water','rural'],['couple','family','solo'],['silla','night','quiet','history'],
    'A Silla pleasure pond with three reconstructed pavilions, floodlit after dark and reflected in the water, which is when almost everyone comes.'],
  'GYJ-namsan-gyeongju': ['Gyeongju Namsan','GYJ','mountain',35.7800,129.2200,8,['mountain','forest'],['solo','couple','friends'],['silla','hike','quiet','history'],
    'A low mountain carved all over with Buddhas, pagodas and rock reliefs across a thousand years, with a hundred and fifty sites on it and no crowds on any of them.'],
  'GYJ-gyeongju-museum': ['Gyeongju National Museum','GYJ','museum',35.8290,129.2280,8,['urban'],['family','solo','couple'],['museum','silla','art','history'],
    'Where the gold from the tombs actually is, along with the Emille Bell of 771, which is four metres high and has not been rung since 2003.'],
  'GYJ-yangdong': ['Yangdong Folk Village','GYJ','village',35.9970,129.2550,7,['rural'],['solo','couple','family'],['unesco','joseon','hanok','quiet'],
    'A hillside clan village of a hundred and sixty houses, listed with Hahoe, and the quieter of the two because it is harder to reach.'],
  'GYJ-bomun': ['Bomun Lake','GYJ','lake',35.8400,129.2800,6,['water','rural'],['family','couple'],['blossom','quiet','cafe'],
    'A resort lake east of the town ringed with cherry trees, which is where the April blossom crowds go and where most of the hotels are.'],
  'GYJ-golgulsa': ['Golgulsa','GYJ','temple',35.7500,129.4300,6,['mountain','forest'],['friends','solo','couple'],['temple','templestay','hike','quiet'],
    'A cave temple cut into limestone with a rock-carved Buddha near the top, known for a temple stay that teaches the martial art Sunmudo.'],

  /* ===== DAEGU ===== */
  'DAE-seomun-market': ['Seomun Market','DAE','market',35.8690,128.5790,7,['urban'],['friends','family','solo'],['market','streetfood','night','food'],
    'One of the three great markets of the Joseon era, still four thousand stalls, with a night market from seven that is the best street food in the southeast.'],
  'DAE-yangnyeongsi': ['Yangnyeongsi medicine market','DAE','market',35.8690,128.5900,6,['urban'],['solo','couple','family'],['market','history','museum','quiet'],
    'A herbal medicine market trading since 1658, with the smell of it two streets away and a museum that explains what is in the sacks.'],
  'DAE-palgongsan': ['Palgongsan','DAE','mountain',35.9900,128.6900,7,['mountain','forest'],['family','couple','friends'],['hike','temple','cablecar','foliage'],
    'The ridge above Daegu, with Donghwasa temple on the slope and a stone Buddha on the summit that students’ families climb to before exams.'],
  'DAE-kim-kwang-seok': ['Kim Kwang-seok Street','DAE','quarter',35.8600,128.6000,5,['urban'],['friends','couple','solo'],['art','night','cafe','quiet'],
    'A murals-and-music lane remembering a singer who died in 1996, which has turned a back alley into the city’s most-photographed street.'],
  'DAE-apsan': ['Apsan','DAE','mountain',35.8200,128.5800,5,['mountain','urban'],['family','couple','solo'],['viewpoint','cablecar','hike','night'],
    'The hill on the southern edge with a cable car to a view of the whole basin, best an hour before dark when the city lights come on.'],
  'DAE-modern-history': ['The Daegu modern history walk','DAE','quarter',35.8680,128.5940,6,['urban'],['solo','couple'],['history','quiet','art','food'],
    'A marked route through missionary houses, a 1930s department store and the alley where the March 1919 protests started in this city.'],
  'DAE-biseulsan': ['Biseulsan','DAE','mountain',35.7200,128.5200,6,['mountain'],['friends','couple','family'],['hike','quiet','viewpoint','foliage'],
    'A thousand-metre peak south of the city with thirty hectares of royal azalea that flower in the first half of May and a rock sea below them.'],
  'DAE-gyeongsan': ['Gatbawi','DAE','temple',35.9500,128.7300,6,['mountain'],['solo','family','couple'],['temple','hike','viewpoint','quiet'],
    'A stone Buddha wearing a flat mortarboard at 850 metres, reached by a thousand steps, and said to grant one wish to anyone who makes it up.'],

  /* ===== SOUTH GYEONGSANG ===== */
  'GYN-haeinsa': ['Haeinsa','GYN','temple',35.8010,128.0980,9,['mountain','forest'],['solo','couple','family'],['unesco','temple','history','quiet'],
    'The temple holding the Tripitaka Koreana, eighty-one thousand woodblocks cut in the thirteenth century, kept in two halls whose ventilation has preserved them for six hundred years.'],
  'GYN-tongyeong': ['Tongyeong','GYN','city',34.8544,128.4331,8,['island','beach','water'],['couple','family','friends'],['seafood','island','cablecar','ferry'],
    'A harbour town among a hundred and fifty islands, with a cable car up Mireuksan, and the base for the Hallyeo waterway ferries.'],
  'GYN-hallyeo-waterway': ['The Hallyeo waterway','GYN','island',34.8000,128.3000,8,['water','island'],['couple','family','solo'],['ferry','island','quiet','sunset'],
    'The channel between the mainland and the southern islands, Korea’s first national marine park, crossed by ferries that are the point of the journey.'],
  'GYN-geoje': ['Geoje','GYN','island',34.8800,128.6210,7,['island','beach'],['family','couple','friends'],['beach','history','ferry','quiet'],
    'The second largest island, joined by bridge, with shipyards at one end, a wind hill above a pebble beach at the other and a prisoner-of-war camp museum between.'],
  'GYN-oedo': ['Oedo Botania','GYN','island',34.7900,128.6800,6,['island'],['couple','family','group'],['quiet','ferry','sunset'],
    'A small private island off Geoje terraced into a Mediterranean garden by one family since 1969, reached only by tour boat.'],
  'GYN-jinju': ['Jinju','GYN','town',35.1800,128.1076,6,['urban','water'],['family','solo','couple'],['fortress','history','festival','food'],
    'A fortress town on the Nam river, besieged twice in the 1590s, with a lantern festival each October that floats thousands of them on the water.'],
  'GYN-namhae': ['Namhae','GYN','island',34.8370,127.8920,7,['island','beach','rural'],['couple','family','solo'],['quiet','rural','beach','viewpoint'],
    'A green island of terraced rice down to the sea, with a German village built by returned miners and nurses, and roads worth the drive alone.'],
  'GYN-gaya-tombs': ['The Gaya tombs, Gimhae','GYN','tomb',35.2340,128.8800,5,['urban','rural'],['solo','family'],['unesco','history','museum','quiet'],
    'Burial mounds of the Gaya confederacy, the fourth kingdom that is usually left out of the story, listed by UNESCO in 2023 with a museum beside them.'],
  'GYN-upo': ['Upo Wetland','GYN','lake',35.5600,128.4200,6,['water','rural'],['solo','couple','family'],['birds','quiet','sunrise','wildlife'],
    'The largest inland wetland in Korea, a hundred and forty thousand years old, with a boardwalk and mist on the water before sunrise.'],
  'GYN-tongdosa': ['Tongdosa','GYN','temple',35.4900,129.0600,7,['mountain','forest'],['solo','couple','family'],['unesco','temple','templestay','quiet'],
    'The third of the jewel temples, this one for the Buddha, which has no Buddha statue in its main hall because it holds his relics instead.'],

  /* ===== BUSAN ===== */
  'BUS-haeundae': ['Haeundae','BUS','beach',35.1587,129.1604,8,['beach','urban'],['family','friends','couple'],['beach','swim','nightlife','crowds'],
    'The most famous beach in Korea, a mile and a half of sand with towers behind it, which takes a million people on a summer weekend.'],
  'BUS-gamcheon': ['Gamcheon Culture Village','BUS','quarter',35.0975,129.0106,8,['urban','mountain'],['couple','family','friends'],['art','viewpoint','quiet','crowds'],
    'A refugee settlement on a hillside painted in blocks of colour since 2009, with art installations in the lanes and a view down to the sea.'],
  'BUS-jagalchi': ['Jagalchi Fish Market','BUS','market',35.0966,129.0306,8,['urban','water'],['friends','family','solo'],['seafood','market','food','crowds'],
    'The largest seafood market in Korea, run by the jagalchi ajumma who have worked it since the war, where you pick a fish and eat it upstairs.'],
  'BUS-gwangalli': ['Gwangalli Beach','BUS','beach',35.1532,129.1186,7,['beach','urban'],['couple','friends','family'],['beach','night','sunset','food'],
    'The beach with the suspension bridge across the bay, lit at night, and a seafront of bars that is where Busan actually goes in the evening.'],
  'BUS-haedong-yonggungsa': ['Haedong Yonggungsa','BUS','temple',35.1885,129.2234,8,['beach','urban'],['family','couple','solo'],['temple','sunrise','viewpoint','crowds'],
    'A temple built on the rocks at the sea’s edge in 1376, which is unusual in Korea where temples are almost always in mountains, and spectacular at sunrise.'],
  'BUS-taejongdae': ['Taejongdae','BUS','park',35.0533,129.0870,7,['water','forest','mountain'],['family','couple','solo'],['viewpoint','hike','quiet','sunset'],
    'A headland of pine and cliff at the south end of Yeongdo, with a lighthouse, a wave-cut platform below it and Japan visible on a very clear day.'],
  'BUS-bosu-book-street': ['Bosu Book Street','BUS','quarter',35.1020,129.0290,5,['urban'],['solo','couple'],['quiet','history','cafe'],
    'A lane of second-hand bookshops that started with refugees selling what they carried south in 1950, and about fifty of them survive.'],
  'BUS-beomeosa': ['Beomeosa','BUS','temple',35.2850,129.0690,7,['mountain','forest'],['solo','couple','family'],['temple','templestay','hike','quiet'],
    'A temple of 678 on the slope of Geumjeongsan, with a gate of four pillars on a single line of stone, and a wisteria valley above it.'],
  'BUS-geumjeong-fortress': ['Geumjeong Fortress','BUS','fortress',35.2550,129.0500,6,['mountain','forest'],['friends','solo','couple'],['wall','hike','viewpoint','quiet'],
    'Seventeen kilometres of wall around a mountain above the city, the longest in Korea, walked in a full day with four gates on the way.'],
  'BUS-huinnyeoul': ['Huinnyeoul Culture Village','BUS','quarter',35.0770,129.0400,6,['urban','water'],['couple','solo','friends'],['art','viewpoint','quiet','film'],
    'A cliffside lane of small houses above the harbour on Yeongdo, with a path along the sea wall below and a great deal of filming.'],
  'BUS-un-cemetery': ['The UN Memorial Cemetery','BUS','memorial',35.1240,129.0960,6,['urban'],['solo','family','couple'],['war','history','quiet','memorial'],
    'The only United Nations cemetery in the world, holding two thousand three hundred dead from eleven countries, laid out in national plots.'],
  'BUS-songdo-skywalk': ['Songdo Skywalk & cable car','BUS','viewpoint',35.0760,129.0190,6,['water','urban','beach'],['family','couple','friends'],['cablecar','viewpoint','beach','sunset'],
    'A glass-floored walkway over the sea and a cable car across the bay from Korea’s first public beach, opened in 1913.'],

  /* ===== JEJU ===== */
  'JEJ-hallasan': ['Hallasan','JEJ','mountain',33.3617,126.5292,9,['mountain','volcanic','forest'],['friends','solo','couple'],['hike','volcanic','crater','foliage'],
    'The highest mountain in South Korea at 1,947 metres, a shield volcano with a crater lake on top, climbed on two routes that must be started before noon.'],
  'JEJ-seongsan-ilchulbong': ['Seongsan Ilchulbong','JEJ','crater',33.4580,126.9420,9,['volcanic','water'],['family','couple','solo'],['unesco','sunrise','volcanic','viewpoint'],
    'A tuff cone that erupted out of the sea five thousand years ago, with a green bowl on top reached in twenty minutes, and the island’s sunrise point.'],
  'JEJ-manjanggul': ['Manjanggul Lava Tube','JEJ','cave',33.5283,126.7714,8,['volcanic'],['family','couple','solo'],['unesco','volcanic','quiet'],
    'One of the longest lava tubes in the world, with a kilometre open to walk, ending at a seven-metre lava column, and a steady ten degrees inside.'],
  'JEJ-olle-trail': ['The Jeju Olle Trail','JEJ','trail',33.3800,126.5500,9,['beach','rural','volcanic'],['solo','couple','friends'],['hike','quiet','sunset','rural'],
    'Four hundred and twenty-five kilometres in twenty-seven numbered routes right around the island, mostly on the coast, marked with blue and orange ribbons.'],
  'JEJ-udo': ['Udo','JEJ','island',33.5030,126.9530,7,['island','beach','volcanic'],['couple','family','friends'],['island','ferry','beach','quiet'],
    'A flat island fifteen minutes off the east coast, cycled round in three hours, with a beach of broken coral and peanut ice cream everywhere.'],
  'JEJ-jusangjeolli': ['Jusangjeolli Cliff','JEJ','viewpoint',33.2370,126.4270,7,['volcanic','water'],['family','couple','solo'],['volcanic','viewpoint','quiet'],
    'Hexagonal basalt columns up to twenty metres high where lava met the sea, with the swell breaking into them from a walkway above.'],
  'JEJ-cheonjiyeon': ['Cheonjiyeon Falls','JEJ','falls',33.2470,126.5540,6,['water','forest'],['family','couple','solo'],['quiet','night','volcanic'],
    'A twenty-two-metre fall into a pool in Seogwipo, floodlit after dark, with a subtropical gorge of ferns on the short walk in.'],
  'JEJ-seogwipo': ['Seogwipo','JEJ','city',33.2541,126.5600,7,['beach','urban','volcanic'],['couple','family','solo'],['seafood','diving','quiet','food'],
    'The southern city, warmer than the north and under Hallasan’s rain shadow, with a daily market, black pork and the haenyeo diving offshore.'],
  'JEJ-haenyeo': ['The haenyeo','JEJ','village',33.5300,126.8300,8,['water','volcanic'],['solo','couple','family'],['history','seafood','museum','quiet'],
    'The women who free-dive for abalone without tanks, some of them past eighty, listed by UNESCO as intangible heritage, with a museum on the east coast.'],
  'JEJ-camellia-hill': ['Camellia Hill','JEJ','park',33.2900,126.3600,6,['forest','rural'],['couple','family'],['quiet','foliage','cafe'],
    'Six thousand camellia trees of five hundred varieties that flower from November to April, which is precisely when the rest of the island is quiet.'],
  'JEJ-hyeopjae': ['Hyeopjae Beach','JEJ','beach',33.3940,126.2400,7,['beach','volcanic'],['family','couple','friends'],['beach','swim','sunset','quiet'],
    'White shell sand and shallow turquoise water on the west coast, looking across at the volcanic cone of Biyangdo a kilometre offshore.'],
  'JEJ-sangumburi': ['Sangumburi Crater','JEJ','crater',33.4330,126.6870,6,['volcanic','rural'],['family','couple','solo'],['volcanic','crater','quiet','foliage'],
    'A hundred-metre-deep crater with no cone around it, ringed by silver grass that turns in October, and flat enough to reach in ten minutes.'],
  'JEJ-dongmun-market': ['Dongmun Market','JEJ','market',33.5120,126.5270,6,['urban'],['family','friends','solo'],['market','seafood','streetfood','food'],
    'Jeju City’s main market, open until late, where the tangerines, the black pork and the hairtail fish all come from the island itself.'],
  'JEJ-jeju-stone-park': ['Jeju Stone Park','JEJ','museum',33.4400,126.6900,6,['volcanic','rural'],['solo','couple','family'],['museum','volcanic','quiet','art'],
    'A hundred hectares devoted to the island’s basalt and its creation myth, including a field of the dolhareubang grandfather statues.'],
  /* ===== additions, filling out the lighter regions ===== */
  'GYG-pocheon-art-valley': ['Pocheon Art Valley','GYG','viewpoint',37.9300,127.2700,5,['mountain','water'],['family','couple','friends'],['art','quiet','viewpoint','night'],
    'An abandoned granite quarry flooded into a jade-green lake and turned into a sculpture park, reached by monorail up the cut face.'],
  'GYG-namhansanseong': ['Namhansanseong','GYG','fortress',37.4790,127.1810,7,['mountain','forest'],['friends','family','solo'],['unesco','wall','hike','joseon'],
    'An emergency mountain capital whose twelve kilometres of wall were where a king held out for forty-seven days in 1637 before surrendering in the snow.'],
  'INC-jebudo': ['Jebudo','INC','island',37.1600,126.6100,5,['island','beach'],['family','couple','friends'],['quiet','sunset','seafood','ferry'],
    'An island joined to the mainland twice a day by a road that the tide covers, with clam digging on the flats either side of it.'],
  'INC-sorae': ['Sorae Ecology Park','INC','park',37.4000,126.7300,5,['water','rural'],['family','couple','solo'],['birds','sunset','quiet','seafood'],
    'Old salt pans turned into a reed and tidal reserve, with windmills, a wooden bridge and a fish market at the far end of it.'],
  'DMZ-paju-camp-greaves': ['Camp Greaves','DMZ','memorial',37.8900,126.7500,5,['rural','forest'],['solo','couple'],['dmz','war','history','quiet'],
    'An American base occupied from 1953 to 2004, left standing inside the civilian control line and opened as a youth hostel and gallery.'],
  'GAW-daegwallyeong': ['Daegwallyeong sheep farm','GAW','viewpoint',37.6900,128.7400,6,['mountain','rural'],['family','couple','friends'],['viewpoint','quiet','rural','hike'],
    'A ridge of open pasture at 1,100 metres walked on a one-kilometre loop, with wind turbines along the skyline and the sea twenty kilometres east.'],
  'GAW-jeongseon': ['Jeongseon','GAW','town',37.3800,128.6600,5,['mountain','water'],['solo','couple','family'],['market','rural','quiet','trains'],
    'A former mining valley with a five-day market, a rail bike down a disused line and the folk song Arirang named after the pass above it.'],
  'GAW-samcheok': ['Samcheok & the sea train','GAW','beach',37.4500,129.1700,5,['beach','water'],['family','couple','solo'],['trains','beach','sunrise','quiet'],
    'A coast town where a slow tourist train runs along the shoreline with the seats turned to face the water, and caves inland.'],
  'CHC-taeanhaean': ['Taeanhaean','CHC','park',36.7400,126.1300,6,['beach','forest'],['family','couple','solo'],['beach','quiet','sunset','birds'],
    'A hundred and thirty kilometres of west-coast national park, with dunes, pine woods and thirty separate beaches facing the sunset.'],
  'CHC-sudeoksa': ['Sudeoksa','CHC','temple',36.6600,126.6200,5,['mountain','forest'],['solo','couple'],['temple','templestay','quiet','history'],
    'A temple whose main hall of 1308 is one of the three oldest wooden buildings in Korea, with the timber frame left visible inside.'],
  'JLB-jeonju-nambu': ['Nambu Night Market','JLB','market',35.8130,127.1450,6,['urban'],['friends','family','solo'],['nightmarket','streetfood','food','night'],
    'A Friday and Saturday market in the arcades beside the hanok village, where the stalls are run as a cooperative by young traders.'],
  'JLB-deogyusan': ['Deogyusan','JLB','park',35.8600,127.7400,6,['mountain','forest'],['friends','couple','solo'],['hike','ski','foliage','quiet'],
    'A long ridge park with a gondola that runs all year, rime ice on the summit trees in January and an easy walk once you are up.'],
  'JLN-gangjin-celadon': ['Gangjin celadon kilns','JLN','village',34.6400,126.7700,5,['rural','water'],['solo','couple','family'],['pottery','crafts','history','quiet'],
    'Where most Goryeo celadon was fired between the ninth and fourteenth centuries, with excavated kiln sites and potters working the glaze again.'],
  'JLN-yudalsan': ['Yudalsan','JLN','mountain',34.7900,126.3800,5,['mountain','urban','water'],['solo','couple','family'],['hike','viewpoint','sunset','quiet'],
    'The rock hill over Mokpo harbour, climbed in forty minutes, with a view out over the thousand islands of the southwest at sunset.'],
  'GYB-bonghwa': ['Bonghwa & the Baekdudaegan','GYB','forest',36.9400,128.9100,5,['forest','mountain'],['solo','couple','family'],['quiet','hike','foliage','wildlife'],
    'A national arboretum on the spine of the peninsula, with a cold-climate greenhouse, a tiger forest and the quietest walking in the region.'],
  'GYB-gyeongju-sea': ['Yeongdeok','GYB','town',36.4150,129.3650,5,['beach','water'],['family','couple','solo'],['seafood','beach','sunrise','quiet'],
    'The snow crab port on the east coast, where the season runs from November to May and the main street is almost entirely crab restaurants.'],
  'GYJ-oksan-seowon': ['Oksan Seowon','GYJ','museum',36.0000,129.1700,5,['rural','water'],['solo','couple'],['unesco','joseon','quiet','history'],
    'A Confucian academy of 1573 beside a stream north of Gyeongju, listed with eight others in 2019, and usually completely empty.'],
  'GYN-sacheon': ['Sacheon Cable Car','GYN','cablecar',34.9300,128.0700,5,['water','island','mountain'],['family','couple','friends'],['cablecar','viewpoint','sunset','island'],
    'A two-and-a-half-kilometre cable car from a hill across the bay to an island, with glass-floored cabins over the water.'],
  'GYN-miryang': ['Miryang','GYN','town',35.4900,128.7500,5,['rural','water','mountain'],['solo','couple','family'],['joseon','quiet','hike','food'],
    'A river town with one of the three great pavilions of Korea on a bluff above the water, and an ice valley in the hills that stays frozen into summer.']
};

/* ---------- accessors ---------- */
const KR_PLACE_IDS = Object.keys(KR_PLACES).sort((a, b) => {
  const pa = KR_PLACES[a], pb = KR_PLACES[b];
  return (pb[5] - pa[5]) || pa[0].localeCompare(pb[0]);
});

function krPlaceGet(id){
  const p = KR_PLACES[id];
  return p ? { id: id, name: p[0], abbr: p[1], kind: p[2], lat: p[3], lon: p[4],
               prom: p[5], land: p[6], who: p[7], flags: p[8], blurb: p[9],
               country: 'KR' } : null;
}

function krRegionName(code){ return (KR_REGIONS[code] || [])[0] || code; }
function krKindLabel(k){ return KR_KIND[k] || k; }

function krRegionPlaces(code){
  return KR_PLACE_IDS.filter(id => KR_PLACES[id][1] === code);
}

function krKmApart(a, b){
  if (!a || !b) return null;
  const R = 6371, rad = Math.PI / 180;
  const dLat = (b.lat - a.lat) * rad, dLon = (b.lon - a.lon) * rad;
  const s = Math.sin(dLat / 2) ** 2
          + Math.cos(a.lat * rad) * Math.cos(b.lat * rad) * Math.sin(dLon / 2) ** 2;
  return 2 * R * Math.asin(Math.sqrt(s));
}

/* ---------- four real seasons ----------

   Korea has the most clearly marked seasons of any country in the
   atlas, and the two that people travel for both move across the
   country on a front, a few days at a time. Getting the date
   wrong by a week means seeing bare branches or brown leaves, so
   the live panel works from latitude rather than a single national
   date.

   BLOSSOM runs south to north: Jeju from about the third week of
   March, Busan and the south coast a few days later, Daegu and
   Gyeongju at the start of April, Seoul around the 5th to the
   10th. Full bloom lasts roughly a week in any one place.

   FOLIAGE runs the other way, north to south and high to low:
   Seoraksan from the last week of September, the central
   mountains through the middle of October, Naejangsan and the
   southern parks in the first ten days of November.              */

/* A rough day-of-year for peak blossom, from latitude. Jeju at
   33.4 degrees is about the 21st of March and Seoul at 37.6 about
   the 7th of April, which is a little over two days per degree. */
function krBlossomDay(p){
  if (!p) return null;
  const lat = p.lat;
  /* day 80 is 21 March in a non-leap year */
  return Math.round(80 + (lat - 33.4) * 4.0);
}

/* And for peak autumn colour, which also moves with height: a
   thousand metres is worth about ten days. */
function krFoliageDay(p){
  if (!p) return null;
  const lat = p.lat, m = krElevation(p);
  /* day 295 is 22 October */
  return Math.round(295 - (lat - 35.0) * 5.0 - (m / 100));
}

/* ---------- height ---------- */
const KR_ELEV = {
  'JEJ-hallasan': 1947, 'GAW-seoraksan': 1708, 'GAW-ulsanbawi': 873,
  'GAW-odaesan': 1563, 'GAW-pyeongchang': 700, 'GAW-daegwallyeong': 1100,
  'SEO-bukhansan': 836, 'SEO-namsan': 265,
  'CHC-sobaeksan': 1439, 'JLB-jirisan-north': 1915, 'JLB-naejangsan': 763,
  'JLB-deogyusan': 1614, 'JLB-muju': 1520, 'JLB-maisan': 686,
  'GYB-juwangsan': 721, 'GYB-cheongnyangsan': 870, 'GYB-ulleungdo': 984,
  'DAE-palgongsan': 1193, 'DAE-biseulsan': 1084, 'DAE-apsan': 660,
  'BUS-geumjeong-fortress': 801, 'GYN-haeinsa': 650,
  'GYJ-namsan-gyeongju': 494, 'GYJ-seokguram': 745,
  'GYG-namhansanseong': 500, 'CHC-danyang': 300, 'GYB-bonghwa': 700
};

function krElevation(p){ return (p && KR_ELEV[p.id]) || 0; }
function krIsMountain(p){
  if (!p) return false;
  return krElevation(p) >= 500 || p.kind === 'mountain' || p.kind === 'park';
}

/* ---------- the coast ---------- */
const KR_COASTAL_KIND = { beach: 1, island: 1 };
const KR_LANDLOCKED = { SEO: 1, GYG: 1, DMZ: 1, CHC: 0, DAE: 1, GYJ: 0, JLB: 0 };

function krIsCoastal(p){
  if (!p) return false;
  if (KR_LANDLOCKED[p.abbr]) return false;
  if (KR_COASTAL_KIND[p.kind]) return true;
  const f = p.flags || [];
  return ['beach', 'swim', 'diving', 'ferry', 'island', 'seafood'].some(x => f.indexOf(x) !== -1);
}

/* Which sea, which matters because the three are quite different:
   the East Sea is deep, clear, cold and has almost no tide; the
   Yellow Sea is shallow, muddy and has a tidal range of up to nine
   metres; the South Sea is warm and full of islands. */
function krSeaOf(p){
  if (!p || !krIsCoastal(p)) return null;
  if (p.abbr === 'GAW' || p.abbr === 'GYB') return 'the East Sea';
  if (p.abbr === 'INC' || p.abbr === 'CHC') return 'the Yellow Sea';
  if (p.abbr === 'JEJ') return 'the Jeju Strait';
  return 'the South Sea';
}

/* The Yellow Sea's tidal range is the largest in Asia and is the
   whole point of several places on this coast: Jindo's parting,
   the clam flats, and the causeway islands that are islands only
   half the time. */
function krIsBigTide(p){
  if (!p) return false;
  return krSeaOf(p) === 'the Yellow Sea'
      || ['JLN-jindo', 'INC-jebudo', 'GYG-ganghwa'].indexOf(p.id) !== -1;
}

/* ---------- temples you can sleep in ---------- */
function krHasTempleStay(p){
  return !!(p && (p.flags || []).indexOf('templestay') !== -1);
}

function krIsTemple(p){
  if (!p) return false;
  return p.kind === 'temple' || p.kind === 'shrine'
      || (p.flags || []).indexOf('temple') !== -1;
}

/* Palaces and heritage sites that close one day a week, which is
   usually Monday or Tuesday and catches people out. */
function krIsPalace(p){
  if (!p) return false;
  return p.kind === 'palace' || p.kind === 'museum' || p.kind === 'tomb'
      || (p.flags || []).indexOf('palace') !== -1;
}

/* ---------- yellow dust and fine particulates ----------

   Spring brings dust off the Gobi and the north China plain,
   worst from March to May, and the whole west of the country can
   sit under it for days. It is the one air-quality fact that
   changes what you do on a given morning, and the live panel reads
   the current reading rather than guessing from the month.       */
const KR_DUST_EXPOSED = { SEO: 1, GYG: 1, INC: 1, CHC: 1, DMZ: 1, JLB: 1, JLN: 1, DAE: 1 };

function krIsDustExposed(p){ return !!(p && KR_DUST_EXPOSED[p.abbr]); }

/* ---------- the DMZ ----------

   Tours are cancelled without notice for exercises, weather or
   anything happening on the other side, and the Joint Security
   Area has been closed to visitors for long stretches. Passport
   required, and a dress code that is actually enforced.          */
function krIsDmz(p){
  if (!p) return false;
  return p.abbr === 'DMZ' || (p.flags || []).indexOf('dmz') !== -1;
}

/* The shared place-page layout asks every country the same
   question under the same name, so this is the alias it looks
   for. krIsCoastal is the implementation; this is the contract. */
function krMaybeCoastal(p){ return krIsCoastal(p); }
