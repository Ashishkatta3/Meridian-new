/* ===========================================================
   THAILAND — regions and places

   Same packed-array shape as everything else in the atlas:

     id -> [ name, region, kind, lat, lon, prominence, land[], who[], flags[], blurb ]

   Its own namespace (TH_PLACES / thPlaceGet), registered with
   core/atlas.js, which is what puts these places in the search
   box, the planner and the trip list.

   Thailand has seventy-seven provinces and nobody travels by
   them. The fifteen regions here follow how the country actually
   divides: the two coasts are separated because their weather is
   six months out of step with each other, the north is split
   between the Chiang Mai valley and the harder country west and
   east of it, and Isan gets its own region because it is a third
   of the land area and feels like a different country.

   Region codes are three letters and avoid every code already
   taken by the other countries in the atlas.

   The vocabulary is Thailand's own. A wat is a Buddhist temple
   compound rather than a single building; a chedi is the bell
   shaped stupa inside it and a prang the corn-cob tower that came
   from the Khmer. A bot is the ordination hall, the holiest part,
   and a viharn the assembly hall where people actually sit. Ko
   means island and Ao means bay, so Ko Phi Phi and Ao Nang are
   already saying what they are. Doi is a northern mountain, Khao
   a southern one, and a soi is the side lane off a main road,
   which is where almost everything in a Thai city happens.
   =========================================================== */

/* ---------- what a place IS, Thai edition ---------- */
const TH_KIND = {
  city:      'City',
  town:      'Town',
  village:   'Village',
  quarter:   'City quarter',
  market:    'Market',
  wat:       'Temple',
  ruin:      'Ruined city',
  palace:    'Palace',
  museum:    'Museum',
  shrine:    'Shrine',
  cave:      'Cave',
  mountain:  'Mountain',
  park:      'National park',
  marine:    'Marine park',
  falls:     'Waterfall',
  river:     'River',
  lake:      'Lake',
  island:    'Island',
  beach:     'Beach',
  bay:       'Bay',
  reef:      'Reef',
  lagoon:    'Lagoon',
  spring:    'Hot spring',
  sanctuary: 'Wildlife sanctuary',
  bridge:    'Bridge',
  border:    'Border town',
  plantation:'Plantation',
  mangrove:  'Mangrove forest',
  viewpoint: 'Viewpoint'
};

/* ---------- what a place is known FOR ---------- */
const TH_FLAG = {
  unesco:    ['UNESCO',          'On the World Heritage list'],
  wat:       ['Temple',          'A working temple, not a monument'],
  ruins:     ['Ruins',           'A city that stopped and was left'],
  khmer:     ['Khmer',           'Built when the Angkor empire reached here'],
  lanna:     ['Lanna',           'The northern kingdom, and its own architecture'],
  monks:     ['Monastery',       'Monks live here, and it shows'],
  market:    ['Market',          'A working market, not a souvenir street'],
  nightmarket:['Night market',   'The town changes at six in the evening'],
  food:      ['Food town',       'A reason to come on its own'],
  streetfood:['Street food',     'Eaten standing up, and better for it'],
  nightlife: ['Nightlife',       'Still going at two in the morning'],
  backpacker:['Backpacker',      'Cheap beds and a long memory of them'],
  diving:    ['Diving',          'Worth bringing a certificate for'],
  snorkel:   ['Snorkelling',     'Reef you can reach from the sand'],
  swim:      ['Swimming',        'Water you will actually get into'],
  sunset:    ['Sunset',          'People stop and watch it'],
  kayak:     ['Kayaking',        'Caves, mangroves and sea cliffs'],
  climb:     ['Climbing',        'Bolted limestone, and plenty of it'],
  trek:      ['Trekking',        'Days on foot, not an afternoon'],
  hike:      ['Hiking',          'A walk with a view at the end'],
  wildlife:  ['Wildlife',        'Animals you came to see'],
  birds:     ['Birdwatching',    'Worth carrying the binoculars'],
  elephants: ['Elephants',       'Sanctuaries that do not ride them'],
  waterfall: ['Waterfall',       'Worth the walk in'],
  cave:      ['Caves',           'Limestone, and a long way in'],
  viewpoint: ['Viewpoint',       'The reason people climb the hill'],
  hills:     ['Hill country',    'Cool air and terraced slopes'],
  coffee:    ['Coffee',          'Grown on the slope above the town'],
  tea:       ['Tea',             'Terraces, and somewhere to drink it'],
  crafts:    ['Crafts',          'Makers you can watch at the bench'],
  silk:      ['Silk',            'Woven here, and still on the loom'],
  festival:  ['Festival',        'Worth timing a trip around'],
  museum:    ['Museum',          'A collection worth the trip'],
  art:       ['Art',             'A collection worth the trip'],
  history:   ['History',         'Something happened here'],
  war:       ['Wartime',         'The Second World War, and its graves'],
  royal:     ['Royal',           'Built by or for the palace'],
  spa:       ['Spa',             'Hot water, and somewhere to sit in it'],
  islands:   ['Island hopping',  'The boat is half the point'],
  boat:      ['By boat',         'Reached on the water, or best seen from it'],
  longtail:  ['Longtail boat',   'The hired boat with the car engine on a pole'],
  quiet:     ['Quiet',           'Still has empty mornings'],
  crowds:    ['Busy',            'Go early or go in low season'],
  rainy:     ['Wet season',      'Months when the rain decides the day'],
  jungle:    ['Jungle',          'Proper rainforest, and the noise of it'],
  rice:      ['Rice country',    'Terraces or paddy, and the colour changes'],
  floating:  ['Floating market', 'Trade done from boats, early'],
  trains:    ['By rail',         'The train is the better way in'],
  border:    ['Border',          'A frontier, and the trade that comes with it'],
  hilltribe: ['Hill communities', 'Akha, Karen, Hmong and Lisu villages'],
  mangrove:  ['Mangrove',        'Tidal forest you go into by boat'],
  limestone: ['Karst',           'The towers that make the postcards'],
  fullmoon:  ['Full moon',       'The party, and the week around it'],
  beach:     ['Beach',           'Sand worth the journey'],
  reef:      ['Reef',            'Coral close enough to reach'],
  lagoon:    ['Lagoon',          'Still water inside the rock'],
  river:     ['Riverside',       'The river is the reason'],
  forest:    ['Forest',          'Old growth, trails and shade'],
  camping:   ['Camping',         'Worth sleeping outside for']
};

/* ---------- the fifteen regions ---------- */
const TH_REGIONS = {
  BKK: ['Bangkok', 'กรุงเทพมหานคร', 'urban',
    'Eleven million people on a river delta, with the Grand Palace and Wat Pho at one end of the old city and rooftop bars at the other, and the best street food in Asia in between.'],
  AYU: ['Ayutthaya & the central plain', 'ภาคกลาง', 'rural',
    'The ruined capital that was bigger than London in 1700, an hour up the river from Bangkok, with the floating markets and the summer palace nearby.'],
  KAN: ['Kanchanaburi & the west', 'กาญจนบุรี', 'forest',
    'The River Kwai, the cemeteries and the railway the prisoners built, with Erawan waterfall and the Burmese border forest behind it.'],
  SUK: ['Sukhothai & the lower north', 'สุโขทัย', 'rural',
    'The first Thai capital, now a park of lotus ponds and seated Buddhas, with Si Satchanalai and the old kiln towns up the river.'],
  CHM: ['Chiang Mai & the northern hills', 'เชียงใหม่', 'mountain',
    'The Lanna capital inside its square moat, three hundred temples, the highest mountain in the country behind it and coffee country on the slopes.'],
  CRI: ['Chiang Rai & the golden triangle', 'เชียงราย', 'mountain',
    'Where Thailand, Laos and Myanmar meet on the Mekong, with the White Temple, tea terraces and the hill roads around Mae Salong.'],
  MHS: ['Mae Hong Son & the northwest', 'แม่ฮ่องสอน', 'mountain',
    'The loop road of 1,864 bends into the mountains along the Myanmar border, through Pai and Burmese-style temples to the end of the road at Mae Sariang.'],
  ISN: ['Isan, the northeast', 'อีสาน', 'rural',
    'A third of the country and the least visited part of it: Khmer temples older than Angkor Wat, the Mekong along the top, and the food everyone else copies.'],
  PAT: ['Pattaya & the eastern seaboard', 'ชลบุรี', 'beach',
    'Two hours from Bangkok, which is the whole reason it exists, with Ko Samet and the quieter beaches of Rayong just along the coast.'],
  CHG: ['Ko Chang & the far east', 'ตราด', 'island',
    'The second largest island in the country and the archipelago behind it, running to the Cambodian border and still mostly forest.'],
  HUA: ['Hua Hin & the upper gulf', 'หัวหิน', 'beach',
    'The original Thai seaside resort, built around the royal summer palace, with limestone parks and the narrowest part of the country behind it.'],
  SAM: ['Ko Samui & the lower gulf', 'เกาะสมุย', 'island',
    'Three islands with three characters: Samui comfortable, Pha Ngan for the full moon, Tao for learning to dive. Dry when the Andaman is wet.'],
  PHU: ['Phuket & the northern Andaman', 'ภูเก็ต', 'island',
    'The big island with an old tin-mining town on it, the limestone bays of Phang Nga behind, and the Similans offshore for the clearest water in the country.'],
  KRB: ['Krabi & the southern Andaman', 'กระบี่', 'beach',
    'Limestone towers straight out of the sea, Railay reachable only by boat, Phi Phi offshore and Lanta further south for people who want it slower.'],
  TRG: ['Trang & the deep south', 'ตรัง', 'island',
    'The last stretch of the Andaman before Malaysia: emerald caves, islands with almost nobody on them, and a food culture of its own.']
};

/* ---------- the places ---------- */
const TH_PLACES = {

  /* ===== BANGKOK ===== */
  'BKK-grand-palace': ['The Grand Palace','BKK','palace',13.7500,100.4915,10,['urban'],['family','couple','solo'],['royal','wat','history','crowds','unesco'],
    'The walled compound the kings built in 1782 when the capital moved across the river, still used for coronations, and so crowded by ten in the morning that the only sensible arrival is at eight.'],
  'BKK-wat-phra-kaew': ['Wat Phra Kaew','BKK','wat',13.7515,100.4927,10,['urban'],['family','couple','solo'],['wat','royal','history','crowds'],
    'The royal chapel inside the palace walls, holding a jade Buddha sixty-six centimetres high whose three seasonal costumes the king changes himself.'],
  'BKK-wat-pho': ['Wat Pho','BKK','wat',13.7465,100.4927,9,['urban'],['family','couple','solo'],['wat','history','spa','crowds'],
    'A forty-six metre reclining Buddha with mother-of-pearl soles, and the school where Thai massage was codified, which still teaches and still practises on visitors.'],
  'BKK-wat-arun': ['Wat Arun','BKK','wat',13.7437,100.4889,9,['urban','water'],['couple','solo','family'],['wat','sunset','boat','history'],
    'The Temple of Dawn, best at dusk from the far bank, its prang encrusted with broken Chinese porcelain that arrived as ballast in trading ships.'],
  'BKK-chatuchak': ['Chatuchak Weekend Market','BKK','market',13.7999,100.5503,8,['urban'],['friends','solo','group'],['market','crowds','food','crafts'],
    'Fifteen thousand stalls over thirty-five acres, open Saturday and Sunday, arranged in numbered sections that nobody navigates successfully on a first visit.'],
  'BKK-chinatown': ['Yaowarat, Chinatown','BKK','quarter',13.7398,100.5097,9,['urban'],['friends','solo','couple'],['streetfood','food','nightmarket','crowds'],
    'Gold shops by day and a street kitchen by night, when the woks come out onto Yaowarat Road and the queues form for crab omelette and kway chap.'],
  'BKK-khao-san': ['Khao San Road','BKK','quarter',13.7590,100.4977,6,['urban'],['friends','solo','group'],['backpacker','nightlife','crowds','streetfood'],
    'Three hundred metres that launched a million gap years, now as much a Thai night out as a foreign one, and best understood as a spectacle rather than a destination.'],
  'BKK-jim-thompson': ['Jim Thompson House','BKK','museum',13.7492,100.5283,8,['urban'],['couple','solo','family'],['museum','silk','crafts','history'],
    'Six teak houses assembled into one by the American who revived Thai silk after the war, left as it was the day in 1967 he walked into the Malaysian jungle and vanished.'],
  'BKK-wat-saket': ['Wat Saket, the Golden Mount','BKK','wat',13.7538,100.5068,7,['urban'],['solo','couple','family'],['wat','viewpoint','festival'],
    'Three hundred and forty-four steps spiralling up an artificial hill to a golden chedi, and the only real view over the old city, best an hour before sunset.'],
  'BKK-chao-phraya': ['The Chao Phraya','BKK','river',13.7300,100.5000,8,['urban','water'],['family','couple','solo'],['boat','river','sunset'],
    'The river the city was built to face before it turned its back, and still the quickest way between the old quarters on the orange-flag express boats.'],
  'BKK-wat-suthat': ['Wat Suthat & the Giant Swing','BKK','wat',13.7515,100.5013,7,['urban'],['solo','couple'],['wat','history','quiet'],
    'One of the oldest and least visited of the first-rank temples, with a vast viharn of murals and a red teak frame outside where brahmins once swung for rice.'],
  'BKK-lumphini': ['Lumphini Park','BKK','park',13.7307,100.5418,7,['urban'],['family','solo','couple'],['quiet','birds','wildlife'],
    'The city’s lungs, with monitor lizards two metres long in the lakes, tai chi at dawn and public aerobics at dusk that anyone may join.'],
  'BKK-talat-noi': ['Talat Noi','BKK','quarter',13.7358,100.5128,7,['urban'],['solo','couple','friends'],['streetfood','art','quiet','history'],
    'The lane-width quarter below Chinatown where car parts are stripped in shophouse doorways, now with coffee and murals among them and no tour buses yet.'],
  'BKK-wat-mahathat-amulet': ['The amulet market','BKK','market',13.7563,100.4911,6,['urban'],['solo','couple'],['market','quiet','wat'],
    'Hundreds of dealers along Maharat Road selling protective amulets by the tray, examined through jeweller’s loupes, with prices into the hundreds of thousands.'],
  'BKK-bang-krachao': ['Bang Krachao','BKK','island',13.6900,100.5500,8,['urban','forest','water'],['couple','friends','family'],['quiet','birds','boat','rice'],
    'A loop of the river almost closed into an island, kept as mangrove and orchard, crossed on raised concrete paths by bicycle and five minutes from the city by ferry.'],
  'BKK-siam': ['Siam & Pathum Wan','BKK','quarter',13.7459,100.5340,7,['urban'],['friends','family','group'],['crowds','food','art'],
    'The shopping core, six malls deep, where the whole city comes for air conditioning, and where the Bangkok Art and Culture Centre sits over the Skytrain station.'],
  'BKK-wat-benchamabophit': ['Wat Benchamabophit','BKK','wat',13.7667,100.5141,7,['urban'],['solo','couple','family'],['wat','royal','quiet','art'],
    'The marble temple of 1899, Carrara stone and stained glass on a Thai frame, with fifty-three bronze Buddhas in the cloister collected from across Asia.'],
  'BKK-khlong-boats': ['The Thonburi khlongs','BKK','river',13.7570,100.4700,7,['urban','water'],['family','couple','solo'],['boat','longtail','history','quiet'],
    'The canal network on the west bank, still lived on, with houses on stilts and monitor lizards swimming between them, an hour by hired longtail.'],
  'BKK-erawan-shrine': ['Erawan Shrine','BKK','shrine',13.7443,100.5404,6,['urban'],['solo','couple'],['history','crowds','quiet'],
    'A four-faced Brahma on a busy corner, built to break a construction curse in 1956, and busy at every hour with dancers hired by people whose wishes came true.'],
  'BKK-rattanakosin': ['Rattanakosin','BKK','quarter',13.7540,100.4950,8,['urban'],['couple','solo','family'],['history','wat','royal'],
    'The old royal island between the river and the first canal, which holds most of what people come to Bangkok to see and can be walked across in forty minutes.'],

  /* ===== AYUTTHAYA & THE CENTRAL PLAIN ===== */
  'AYU-ayutthaya': ['Ayutthaya','AYU','ruin',14.3532,100.5689,10,['urban','rural'],['couple','family','solo'],['unesco','ruins','history','trains'],
    'The capital for four hundred and seventeen years and one of the largest cities on earth until the Burmese burned it in 1767, now brick towers and headless Buddhas across an island.'],
  'AYU-wat-mahathat': ['Wat Mahathat','AYU','ruin',14.3569,100.5679,9,['rural'],['couple','family','solo'],['unesco','ruins','history'],
    'Where a sandstone Buddha head sits grown into the roots of a banyan, the single most photographed object in Thailand, and the rest of the compound almost empty.'],
  'AYU-wat-chaiwatthanaram': ['Wat Chaiwatthanaram','AYU','ruin',14.3419,100.5456,9,['rural','water'],['couple','solo'],['unesco','ruins','sunset','history'],
    'A Khmer-style prang ringed by eight chapels on the river bank west of the island, built in 1630, and the one ruin that is better at sunset than at dawn.'],
  'AYU-bang-pa-in': ['Bang Pa-In Palace','AYU','palace',14.2317,100.5786,7,['rural','water'],['family','couple'],['royal','history','quiet'],
    'The royal summer retreat, rebuilt in the 1870s as a collision of Chinese, Gothic and Italianate pavilions around a lake, with a Thai pavilion in the middle of it.'],
  'AYU-damnoen-saduak': ['Damnoen Saduak','AYU','market',13.5203,99.9589,7,['rural','water'],['family','group','couple'],['floating','market','boat','crowds'],
    'The floating market everyone has seen a photograph of, a hundred kilometres southwest of Bangkok, and worth doing only before eight when the trade is still real.'],
  'AYU-amphawa': ['Amphawa','AYU','market',13.4253,99.9553,8,['rural','water'],['couple','family','friends'],['floating','market','food','boat'],
    'The weekend floating market locals go to instead, in the evening rather than the morning, with grilled river prawn from the boats and fireflies in the trees afterwards.'],
  'AYU-maeklong': ['Maeklong railway market','AYU','market',13.4098,99.9986,7,['rural'],['family','friends','group'],['market','trains','crowds'],
    'A fresh market laid out on a live railway line, where the awnings come down and the produce is pulled back eight times a day as the train passes through at walking pace.'],
  'AYU-lopburi': ['Lopburi','AYU','town',14.7995,100.6534,7,['urban'],['family','friends','solo'],['khmer','history','wildlife','ruins'],
    'A Khmer provincial capital with a thirteenth-century prang in the middle of it, now overrun by several hundred macaques who have the run of the old town.'],
  'AYU-phra-nakhon-khiri': ['Phra Nakhon Khiri','AYU','palace',13.1109,99.9394,7,['rural','mountain'],['couple','family'],['royal','viewpoint','history'],
    'A hilltop palace above Phetchaburi reached by funicular, with an observatory, three summits of buildings and macaques on all the paths between them.'],
  'AYU-phetchaburi': ['Phetchaburi','AYU','town',13.1119,99.9397,6,['urban'],['solo','couple'],['wat','food','quiet','history'],
    'A quiet provincial town of old temples and palm-sugar sweets, passed through by everyone heading south and stopped in by very few.'],

  /* ===== KANCHANABURI & THE WEST ===== */
  'KAN-kanchanaburi': ['Kanchanaburi','KAN','town',14.0227,99.5328,8,['urban','water'],['family','couple','solo'],['war','history','river','trains'],
    'The town on the Kwai, with the war cemetery in the middle of it, raft houses along the river and the museums that explain what happened on the railway.'],
  'KAN-bridge-kwai': ['The Bridge on the River Kwai','KAN','bridge',14.0414,99.5036,8,['water','rural'],['family','couple','solo'],['war','history','trains','crowds'],
    'The black steel bridge of the Death Railway, rebuilt after bombing, which trains still cross twice a day and pedestrians the rest of the time.'],
  'KAN-hellfire-pass': ['Hellfire Pass','KAN','ruin',14.3542,98.9478,8,['forest','mountain'],['solo','couple','family'],['war','history','hike','quiet'],
    'A cutting hacked seventeen metres deep through rock by prisoners working on torchlight through the night, with an Australian-run museum and a walk down the old formation.'],
  'KAN-erawan': ['Erawan Falls','KAN','falls',14.3700,99.1444,9,['forest','water'],['family','friends','couple'],['waterfall','swim','hike','crowds'],
    'Seven tiers of limestone pools up a forest path, each swimmable, with fish that will nibble your feet in the lower ones and far fewer people in the upper.'],
  'KAN-sai-yok': ['Sai Yok National Park','KAN','park',14.4231,98.8542,7,['forest','water'],['couple','solo','family'],['waterfall','wildlife','jungle','quiet'],
    'Teak forest along the Kwai Noi with a waterfall that drops straight into the river, bat caves, and the raft houses that are the main reason to stay.'],
  'KAN-three-pagodas': ['Three Pagodas Pass','KAN','border',15.3167,98.3833,6,['mountain','forest'],['solo','couple'],['border','history','quiet'],
    'The old invasion route into Siam and the end of the Death Railway’s intended line, now a small border market where Mon and Karen traders cross.'],
  'KAN-sangkhlaburi': ['Sangkhlaburi','KAN','town',15.1500,98.4500,7,['water','forest'],['couple','solo'],['quiet','boat','border','hilltribe'],
    'A Mon town at the top of a reservoir, joined to its village by the longest wooden bridge in the country, with a drowned temple that surfaces in the dry season.'],
  'KAN-prasat-mueang-sing': ['Prasat Mueang Sing','KAN','ruin',14.0306,99.2258,6,['rural'],['solo','couple'],['khmer','ruins','quiet','history'],
    'The westernmost Khmer temple ever built, a laterite sanctuary on the river from about 1200, and usually empty enough to have to yourself.'],
  'KAN-elephants-kan': ['The Kanchanaburi elephant sanctuaries','KAN','sanctuary',14.1500,99.2000,7,['forest'],['family','couple','friends'],['elephants','wildlife'],
    'Several genuine no-riding, no-bathing projects in the valleys west of town, where the animals are observed from a distance rather than handled.'],

  /* ===== SUKHOTHAI & THE LOWER NORTH ===== */
  'SUK-sukhothai': ['Sukhothai Historical Park','SUK','ruin',17.0206,99.7036,10,['rural'],['couple','family','solo'],['unesco','ruins','history','quiet'],
    'The first Thai capital, laid out in the thirteenth century and abandoned gently rather than sacked, so the lotus ponds, walking Buddhas and brick chedis survive among lawns.'],
  'SUK-wat-si-chum': ['Wat Si Chum','SUK','ruin',17.0294,99.6936,8,['rural'],['couple','solo','family'],['unesco','ruins','history'],
    'A fifteen-metre seated Buddha squeezed into a roofless brick box so tight that only the face and one gilded hand are visible through the slot in the wall.'],
  'SUK-si-satchanalai': ['Si Satchanalai','SUK','ruin',17.4264,99.7836,8,['rural','forest'],['couple','solo'],['unesco','ruins','quiet','history'],
    'Sukhothai’s sister city an hour up the Yom, with elephant-buttressed chedis in forest and a fraction of the visitors, best seen from a bicycle.'],
  'SUK-sawankhalok-kilns': ['The Sawankhalok kilns','SUK','museum',17.4700,99.7900,6,['rural'],['solo','couple'],['history','crafts','quiet','museum'],
    'The dragon kilns that fired celadon for export across Asia in the fourteenth century, excavated in place with the wasters still stacked where they fell.'],
  'SUK-kamphaeng-phet': ['Kamphaeng Phet','SUK','ruin',16.4833,99.5167,7,['rural','forest'],['solo','couple'],['unesco','ruins','quiet','history'],
    'The third city of the Sukhothai league, its laterite temples standing in open forest north of a working town, and almost nobody there on a weekday.'],
  'SUK-phitsanulok': ['Phitsanulok','SUK','city',16.8211,100.2659,6,['urban','water'],['solo','family'],['wat','food','trains'],
    'A river city and rail junction whose Wat Yai holds the Phra Buddha Chinnarat, widely held to be the most beautiful Buddha image in the country.'],
  'SUK-phu-hin-rong-kla': ['Phu Hin Rong Kla','SUK','park',16.9833,101.0167,6,['mountain','forest'],['solo','couple'],['history','hike','quiet','viewpoint'],
    'The mountain headquarters of the communist insurgency until 1982, now a park where the school, the hospital and the air-raid shelters are left in the pine forest.'],
  'SUK-tak-bhumibol': ['Bhumibol Dam & lake','SUK','lake',17.2381,99.0014,5,['water','mountain'],['family','friends'],['boat','quiet','swim'],
    'A reservoir a hundred and fifty kilometres long behind the country’s tallest dam, with raft houses on it and almost no foreign visitors.'],
  'SUK-umphang': ['Umphang & Thi Lo Su','SUK','falls',16.0206,98.8667,7,['forest','mountain','water'],['solo','couple','friends'],['waterfall','jungle','trek','quiet'],
    'The largest waterfall in Thailand, two hundred metres across, at the end of a road of twelve hundred bends and then a raft trip, which keeps the numbers down.'],

  /* ===== CHIANG MAI & THE NORTHERN HILLS ===== */
  'CHM-chiang-mai-old-city': ['Chiang Mai old city','CHM','quarter',18.7877,98.9931,10,['urban'],['couple','solo','family'],['lanna','wat','food','nightmarket'],
    'A square kilometre inside a moat and the remains of a 1296 wall, holding about thirty working temples, and small enough that you will walk it several times a day.'],
  'CHM-doi-suthep': ['Wat Phra That Doi Suthep','CHM','wat',18.8049,98.9217,9,['mountain','urban'],['family','couple','solo'],['wat','lanna','viewpoint','crowds'],
    'The city’s temple on the mountain, up three hundred and six naga-flanked steps, with a gold chedi said to hold a shoulder bone of the Buddha and the whole valley below it.'],
  'CHM-wat-chedi-luang': ['Wat Chedi Luang','CHM','wat',18.7870,98.9864,8,['urban'],['couple','solo','family'],['wat','lanna','history','monks'],
    'A brick chedi that stood eighty metres until an earthquake in 1545 took the top off, left unrestored, with monks who sit for an hour each afternoon to be asked anything.'],
  'CHM-wat-phra-singh': ['Wat Phra Singh','CHM','wat',18.7889,98.9817,8,['urban'],['couple','family','solo'],['wat','lanna','art','festival'],
    'The grandest Lanna temple in the city, with a small wooden viharn behind the main hall whose murals show northern life in the 1820s in extraordinary detail.'],
  'CHM-doi-inthanon': ['Doi Inthanon','CHM','mountain',18.5884,98.4867,9,['mountain','forest'],['family','couple','friends'],['hike','viewpoint','waterfall','birds'],
    'The highest point in Thailand at 2,565 metres, cold enough for frost in January, with cloud forest, two royal chedis near the summit and Karen coffee villages below.'],
  'CHM-nimman': ['Nimmanhaemin','CHM','quarter',18.7960,98.9670,7,['urban'],['friends','couple','solo'],['food','coffee','nightlife','art'],
    'The university quarter west of the moat, where most of the coffee roasting, design shops and slow bars are, and where the city feels least like a tourist town.'],
  'CHM-sunday-walking-street': ['The Sunday Walking Street','CHM','market',18.7870,98.9900,8,['urban'],['family','friends','couple'],['market','crafts','streetfood','crowds'],
    'Ratchadamnoen closed to traffic from four each Sunday, running the length of the old city, with the temple courtyards along it turned into food halls.'],
  'CHM-elephant-nature-park': ['Elephant Nature Park','CHM','sanctuary',19.2167,98.8500,8,['forest','mountain'],['family','couple','friends'],['elephants','wildlife'],
    'The sanctuary that changed how Thailand treats working elephants: no riding, no bathing with tourists, and a herd of rescued animals observed from a walkway.'],
  'CHM-mae-kampong': ['Mae Kampong','CHM','village',18.8667,99.3500,7,['mountain','forest'],['couple','solo','family'],['hills','coffee','quiet','waterfall'],
    'A tea and coffee village at 1,300 metres an hour east of the city, built along a stream, with homestays in the wooden houses and mist most mornings.'],
  'CHM-doi-pui-hmong': ['Doi Pui','CHM','village',18.8167,98.8833,6,['mountain','forest'],['family','couple'],['hilltribe','viewpoint','quiet'],
    'A Hmong village above Doi Suthep with terraced flower gardens, a small opium museum and a view down the far side of the ridge away from the city.'],
  'CHM-bua-thong': ['Bua Thong, the sticky waterfall','CHM','falls',19.1333,98.9167,7,['forest','water'],['family','friends','couple'],['waterfall','swim','hike'],
    'Limestone deposits give the rock enough grip to walk straight up the falls without ropes, which sounds improbable until you try it.'],
  'CHM-chiang-dao': ['Chiang Dao','CHM','mountain',19.3942,98.9242,7,['mountain','forest'],['solo','couple','friends'],['cave','hike','quiet','birds'],
    'A limestone massif that is the third highest mountain in the country, with a cave system running more than ten kilometres into it and a quiet valley of homestays below.'],
  'CHM-lamphun': ['Lamphun','CHM','town',18.5744,99.0087,6,['urban','rural'],['solo','couple'],['wat','lanna','history','quiet'],
    'Older than Chiang Mai by six centuries, the capital of the Mon kingdom of Haripunchai, with a gold chedi of 897 and a longan harvest in August.'],
  'CHM-lampang': ['Lampang','CHM','town',18.2888,99.4909,7,['urban','water'],['couple','solo','family'],['lanna','wat','quiet','crafts'],
    'A teak town on the Wang river with horse carriages still working the streets and Wat Phra That Lampang Luang, the most complete wooden Lanna temple left.'],
  'CHM-wat-umong': ['Wat Umong','CHM','wat',18.7847,98.9494,7,['urban','forest'],['solo','couple'],['wat','monks','quiet','forest'],
    'A forest monastery from 1297 built around brick tunnels, with proverbs nailed to the trees and a meditation practice open to anyone who turns up.'],
  'CHM-wat-phra-that-doi-kham': ['Wat Phra That Doi Kham','CHM','wat',18.7333,98.9167,6,['mountain','urban'],['couple','solo'],['wat','viewpoint','quiet'],
    'The seventeen-metre white Buddha on the hill south of the city, older than Doi Suthep and far quieter, with the airport runway laid out below.'],
  'CHM-san-kamphaeng': ['San Kamphaeng','CHM','village',18.7450,99.1167,6,['rural'],['family','couple'],['crafts','silk','spa'],
    'The craft road east of the city: silk weaving, celadon, lacquer and umbrella painting in working workshops, with hot springs at the end of it.'],
  'CHM-doi-saket': ['Doi Saket','CHM','town',18.8667,99.1333,5,['rural','water'],['solo','couple'],['quiet','wat','rice'],
    'A small town in the paddy northeast of the city with a hilltop temple over a reservoir, and the kind of back roads that are the reason to rent a motorbike.'],
  'CHM-huay-tung-tao': ['Huay Tung Tao','CHM','lake',18.8667,98.9167,6,['water','mountain'],['family','friends','couple'],['swim','quiet','sunset'],
    'A reservoir under Doi Suthep ringed by bamboo huts on stilts where lunch is delivered to your table in the water, and where the city goes on a hot afternoon.'],
  'CHM-yi-peng': ['Yi Peng & Loi Krathong','CHM','town',18.7880,98.9850,8,['urban','water'],['couple','friends','family'],['festival','crowds','sunset'],
    'The November full moon when lanterns go up over the city and floats go down the Ping, and the one week of the year when every bed in Chiang Mai is taken.'],

  /* ===== CHIANG RAI & THE GOLDEN TRIANGLE ===== */
  'CRI-wat-rong-khun': ['Wat Rong Khun, the White Temple','CRI','wat',19.8244,99.7631,9,['rural'],['couple','family','friends'],['art','wat','crowds'],
    'An artist’s still-unfinished temple in white plaster and mirror glass, with a bridge over a pit of reaching hands and murals that take in superheroes and space flight.'],
  'CRI-baan-dam': ['Baan Dam, the Black House','CRI','museum',20.0167,99.8667,7,['rural'],['couple','solo','friends'],['art','museum','quiet'],
    'Forty black buildings holding one artist’s collection of bones, hides and horn, deliberately the opposite of the White Temple, and considerably stranger.'],
  'CRI-chiang-rai': ['Chiang Rai','CRI','city',19.9105,99.8406,7,['urban'],['solo','couple','family'],['nightmarket','food','lanna','quiet'],
    'A smaller, slower northern city used mostly as a base, with a good night bazaar, the original Emerald Buddha temple and the mountains starting immediately behind.'],
  'CRI-golden-triangle': ['The Golden Triangle','CRI','border',20.3539,100.0817,7,['water','rural'],['family','couple','group'],['border','history','boat','museum'],
    'The confluence where Thailand, Laos and Myanmar meet on the Mekong, with an honest opium museum that is far better than the viewpoint and the souvenir stalls.'],
  'CRI-mae-salong': ['Mae Salong','CRI','village',20.1667,99.6333,8,['mountain','forest'],['couple','solo','friends'],['tea','hills','hilltribe','quiet'],
    'A Yunnanese town at 1,200 metres settled by Kuomintang soldiers who could not go home in 1949, where the language is Mandarin and the crop is oolong.'],
  'CRI-doi-mae-salong-tea': ['The Mae Salong tea terraces','CRI','plantation',20.1750,99.6250,7,['mountain'],['couple','solo'],['tea','hills','viewpoint','quiet'],
    'Terraces rolling over the ridges around the town, pickable to visitors in the morning, with tastings in the shops below that take an hour if you let them.'],
  'CRI-phu-chi-fa': ['Phu Chi Fa','CRI','mountain',19.8500,100.4333,8,['mountain'],['couple','friends','solo'],['viewpoint','hike','quiet'],
    'A cliff on the Lao border where a sea of cloud fills the valley below at dawn from November to February, reached by a thirty-minute climb in the dark.'],
  'CRI-chiang-khong': ['Chiang Khong','CRI','border',20.2667,100.4000,6,['water','rural'],['solo','couple'],['border','river','quiet'],
    'The Mekong crossing into Laos and the start of the slow boat to Luang Prabang, with a riverside strip of guesthouses watching the far bank.'],
  'CRI-khun-korn': ['Khun Korn Falls','CRI','falls',19.8333,99.6667,6,['forest','water'],['couple','family','solo'],['waterfall','hike','quiet','jungle'],
    'Seventy metres of single drop at the end of a bamboo-forest walk of about thirty minutes, and usually empty on weekdays.'],
  'CRI-singha-park': ['Singha Park','CRI','plantation',19.8667,99.7833,6,['rural','mountain'],['family','friends','couple'],['tea','viewpoint','hills'],
    'A working tea and fruit estate of eight thousand acres opened to visitors, crossed by bicycle or on the farm tram, with a balloon festival each February.'],

  /* ===== MAE HONG SON & THE NORTHWEST ===== */
  'MHS-pai': ['Pai','MHS','town',19.3583,98.4408,8,['mountain','forest'],['friends','solo','couple'],['backpacker','quiet','spa','hills'],
    'A valley town three hours of hairpins from Chiang Mai that became the north’s hippy stop, with hot springs, a canyon and a walking street that appears at dusk.'],
  'MHS-mae-hong-son': ['Mae Hong Son','MHS','town',19.3020,97.9654,7,['mountain','forest'],['solo','couple'],['quiet','wat','hills','border'],
    'The most remote provincial capital in the country, in a bowl of mountains that fills with mist most mornings, with Burmese-style temples around a small lake.'],
  'MHS-pai-canyon': ['Pai Canyon','MHS','mountain',19.3333,98.4667,7,['mountain','forest'],['friends','couple','solo'],['viewpoint','sunset','hike'],
    'A ridge of eroded red earth with paths a metre wide and long drops either side, which is more exposed than it sounds and best walked in daylight.'],
  'MHS-ban-rak-thai': ['Ban Rak Thai','MHS','village',19.5000,97.9167,7,['mountain'],['couple','solo'],['tea','quiet','border','hills'],
    'Another Yunnanese tea village, this one on a lake a few hundred metres from the Myanmar border, with clay guesthouses and almost no reason to hurry.'],
  'MHS-tham-lod': ['Tham Lod','MHS','cave',19.5667,98.2833,7,['forest','water'],['family','couple','friends'],['cave','boat','wildlife'],
    'A river cave crossed on bamboo rafts by lamplight, with teak coffins fifteen hundred years old on ledges and a swift colony that pours out at dusk.'],
  'MHS-mae-sariang': ['Mae Sariang','MHS','town',18.1667,97.9333,6,['mountain','water'],['solo','couple'],['quiet','border','river','hilltribe'],
    'The quiet end of the loop, a Karen and Shan town on the Yuam river where very few travellers stop, which is the entire attraction.'],
  'MHS-su-tong-pae': ['Su Tong Pae bridge','MHS','bridge',19.4833,98.0167,6,['rural','water'],['couple','solo','family'],['rice','quiet','wat'],
    'A five-hundred-metre bamboo footbridge built by villagers so monks could cross the paddy on alms rounds, rebuilt each year after the rains.'],
  'MHS-doi-mae-u-kho': ['Doi Mae U Kho','MHS','mountain',18.5000,98.0500,6,['mountain'],['couple','solo','friends'],['viewpoint','hills','quiet'],
    'Hillsides that turn solid yellow with Mexican sunflower for three weeks each November, which is the one time anybody drives up here.'],

  /* ===== ISAN, THE NORTHEAST ===== */
  'ISN-phanom-rung': ['Phanom Rung','ISN','ruin',14.5319,102.9400,9,['rural','volcanic'],['couple','solo','family'],['khmer','ruins','history','quiet'],
    'A Khmer sanctuary on an extinct volcano, built over three centuries to 1150, with a processional causeway aligned so that the sun shines through all fifteen doorways twice a year.'],
  'ISN-phimai': ['Phimai','ISN','ruin',15.2206,102.4947,8,['rural'],['couple','solo','family'],['khmer','ruins','history','quiet'],
    'The largest Khmer temple in Thailand and older than Angkor Wat, laid out facing southeast towards Angkor itself, in the middle of a small working town.'],
  'ISN-khao-yai': ['Khao Yai National Park','ISN','park',14.4397,101.3722,9,['forest','mountain'],['family','couple','friends'],['wildlife','jungle','waterfall','birds','unesco'],
    'The oldest national park in the country and still the best for animals: wild elephant, gibbon, hornbill, and a waterfall that featured in The Beach.'],
  'ISN-khon-kaen': ['Khon Kaen','ISN','city',16.4322,102.8236,6,['urban','water'],['solo','family'],['food','museum','silk','nightmarket'],
    'The practical capital of Isan, a university city with a good provincial museum, a lake to walk round and the region’s best introduction to its food.'],
  'ISN-ubon': ['Ubon Ratchathani','ISN','city',15.2448,104.8473,6,['urban','water'],['solo','couple'],['festival','food','wat','river'],
    'The eastern city on the Mun river, known for the candle festival in July when wax sculptures the size of lorries are paraded through the streets.'],
  'ISN-pha-taem': ['Pha Taem','ISN','park',15.4000,105.5333,7,['canyon','water','forest'],['couple','solo'],['history','viewpoint','quiet','hike'],
    'Cliff paintings three thousand years old above the Mekong, with the river a long way below and the first sunrise in Thailand striking the rock face.'],
  'ISN-nong-khai': ['Nong Khai','ISN','town',17.8782,102.7418,7,['water','urban'],['solo','couple','family'],['river','border','quiet','food'],
    'A riverside town facing Vientiane across the Mekong, with a sculpture park of enormous and frankly unsettling concrete deities on the edge of it.'],
  'ISN-sala-keoku': ['Sala Keoku','ISN','shrine',17.8667,102.7833,7,['rural'],['couple','friends','solo'],['art','quiet','history'],
    'Two hundred concrete figures up to twenty-five metres tall, built from the 1970s by a mystic who mixed Buddhist and Hindu imagery into something entirely his own.'],
  'ISN-phu-kradueng': ['Phu Kradueng','ISN','mountain',16.8667,101.8333,8,['mountain','forest'],['friends','couple','solo'],['hike','viewpoint','camping','quiet'],
    'A sandstone plateau reached only on foot, a hard five-kilometre climb and then thirty kilometres of pine and meadow on top, closed through the rains.'],
  'ISN-chiang-khan': ['Chiang Khan','ISN','town',17.9000,101.6667,7,['water','rural'],['couple','family','solo'],['quiet','river','nightmarket','sunset'],
    'A street of teak shophouses along the Mekong that became a weekend favourite for Thai visitors, with alms rounds at dawn and a walking street at night.'],
  'ISN-ban-chiang': ['Ban Chiang','ISN','museum',17.4000,103.2333,7,['rural'],['solo','couple','family'],['unesco','museum','history','quiet'],
    'A Bronze Age settlement excavated in place, with painted pots from as early as 2100 BC and a site museum that makes the case for Southeast Asian metallurgy.'],
  'ISN-red-lotus-sea': ['The Red Lotus Sea','ISN','lake',17.1833,103.4667,7,['water'],['couple','family','friends'],['boat','sunset','birds','quiet'],
    'A shallow lake near Udon Thani that fills with pink water lilies from December to February, crossed by longtail at dawn before the flowers close.'],
  'ISN-surin-elephants': ['Surin','ISN','town',14.8818,103.4936,6,['rural'],['family','couple'],['elephants','silk','festival','crafts'],
    'The elephant province, with a round-up each November that is as much a fair as a spectacle, and some of the finest silk weaving in the country in the villages around.'],
  'ISN-prasat-sdok': ['Prasat Sikhoraphum','ISN','ruin',14.9333,103.8000,5,['rural'],['solo','couple'],['khmer','ruins','quiet'],
    'Five brick towers on one laterite platform with twelfth-century carving of Shiva dancing, standing in a village with a pond and no entrance queue.'],

  /* ===== PATTAYA & THE EASTERN SEABOARD ===== */
  'PAT-pattaya': ['Pattaya','PAT','city',12.9236,100.8825,6,['beach','urban'],['friends','group','family'],['nightlife','beach','crowds','food'],
    'Two hours from Bangkok and shaped entirely by that fact: a loud, frank resort city that is also where a lot of Thai families go for a weekend by the sea.'],
  'PAT-ko-samet': ['Ko Samet','PAT','island',12.5667,101.4500,8,['island','beach'],['friends','couple','family'],['beach','swim','islands','crowds'],
    'The nearest proper island to Bangkok, inside a national park, with white sand on the east coast and a two-hour journey that makes a weekend possible.'],
  'PAT-sanctuary-of-truth': ['The Sanctuary of Truth','PAT','shrine',12.9736,100.8892,7,['urban','water'],['couple','family','solo'],['art','crafts','history'],
    'An all-teak temple-palace on the shore, built without nails since 1981 and still unfinished, carved over every surface with Hindu and Buddhist figures.'],
  'PAT-ko-si-chang': ['Ko Si Chang','PAT','island',13.1500,100.8000,6,['island'],['couple','solo','family'],['quiet','boat','history','swim'],
    'A small island off Si Racha with a ruined royal palace, a Chinese temple in the cliffs and almost none of the development of the mainland opposite.'],
  'PAT-rayong-beaches': ['The Rayong coast','PAT','beach',12.6500,101.2833,5,['beach'],['family','couple'],['beach','quiet','food','swim'],
    'A long run of ordinary, pleasant Thai beach east of Pattaya where the resorts are domestic and the seafood is the reason people drive down.'],
  'PAT-nong-nooch': ['Nong Nooch','PAT','park',12.7667,100.9333,6,['rural'],['family','group'],['quiet','crafts'],
    'Five hundred acres of botanical garden with the largest cycad collection in the world, laid out in a series of frankly eccentric formal schemes.'],
  'PAT-chanthaburi': ['Chanthaburi','PAT','town',12.6103,102.1038,6,['urban','water'],['solo','couple'],['history','food','crafts','quiet'],
    'A gem-trading town with a Vietnamese Catholic quarter and the largest cathedral in Thailand, busiest on Friday and Saturday when the sapphire market runs.'],
  'PAT-khao-kitchakut': ['Khao Khitchakut','PAT','mountain',12.8333,102.1167,5,['mountain','forest'],['solo','couple'],['hike','wat','quiet','viewpoint'],
    'A pilgrimage mountain open only from February to April, when tens of thousands climb overnight to a rock said to bear the Buddha’s footprint.'],

  /* ===== KO CHANG & THE FAR EAST ===== */
  'CHG-ko-chang': ['Ko Chang','CHG','island',12.0500,102.3333,8,['island','forest','beach'],['couple','family','friends'],['beach','jungle','waterfall','islands'],
    'The second largest island in Thailand and still three-quarters rainforest, with the beaches on the west coast and a mountain spine that nobody has built on.'],
  'CHG-ko-kut': ['Ko Kut','CHG','island',11.6667,102.5667,8,['island','beach'],['couple','honeymoon','family'],['beach','quiet','swim','waterfall'],
    'The last Thai island before Cambodia, with coconut plantations, two waterfalls and a deliberate absence of nightlife, which is why people choose it.'],
  'CHG-ko-mak': ['Ko Mak','CHG','island',11.8167,102.4833,7,['island','beach'],['couple','family','solo'],['quiet','beach','swim','kayak'],
    'A flat, privately owned island between Chang and Kut, small enough to cycle round, where the owners agreed decades ago not to let it get loud.'],
  'CHG-ko-wai': ['Ko Wai','CHG','island',11.9167,102.3500,6,['island','water'],['couple','solo'],['snorkel','quiet','reef','swim'],
    'A tiny island with the best reef in the archipelago straight off the beach, a handful of bungalows and no roads at all.'],
  'CHG-klong-plu': ['Klong Plu Falls','CHG','falls',12.0500,102.3167,6,['forest','water'],['family','couple','friends'],['waterfall','swim','jungle','hike'],
    'The main waterfall on Ko Chang, a twenty-minute walk through forest to a deep pool with a cliff at the back of it that people jump from.'],
  'CHG-trat': ['Trat','CHG','town',12.2436,102.5151,5,['urban'],['solo','couple'],['quiet','market','food','border'],
    'The mainland town everyone passes through for the ferries, with a good covered market and an old wooden quarter that rewards an afternoon.'],
  'CHG-ban-salak-phet': ['Salak Phet','CHG','village',11.9333,102.3833,5,['island','water'],['couple','solo'],['quiet','boat','mangrove','food'],
    'A fishing village on stilts at the southeast corner of Ko Chang, with seafood restaurants over the water and kayaks into the mangrove behind.'],

  /* ===== HUA HIN & THE UPPER GULF ===== */
  'HUA-hua-hin': ['Hua Hin','HUA','town',12.5684,99.9577,7,['beach','urban'],['family','couple','solo'],['beach','royal','nightmarket','food'],
    'The first Thai beach resort, made by the railway in the 1920s and by the king’s summer palace, and still more domestic than foreign.'],
  'HUA-khao-sam-roi-yot': ['Khao Sam Roi Yot','HUA','park',12.1833,99.9667,8,['mountain','beach','water'],['couple','family','solo'],['cave','birds','hike','viewpoint'],
    'Limestone peaks rising straight off a marsh and a beach, with Phraya Nakhon cave where a royal pavilion stands in a shaft of light through a collapsed roof.'],
  'HUA-pranburi': ['Pranburi','HUA','beach',12.3833,99.9833,6,['beach','forest'],['couple','family'],['beach','quiet','mangrove','birds'],
    'The stretch south of Hua Hin where the mangrove forest park meets a long empty beach, and where the quieter resorts went.'],
  'HUA-cha-am': ['Cha-am','HUA','beach',12.8000,99.9667,5,['beach'],['family','group'],['beach','food','quiet'],
    'A plain Thai beach town north of Hua Hin, busy at weekends with Bangkok families eating on mats under the casuarinas and empty midweek.'],
  'HUA-phraya-nakhon': ['Phraya Nakhon Cave','HUA','cave',12.1944,99.9833,8,['mountain','beach'],['couple','family','friends'],['cave','hike','viewpoint'],
    'A royal pavilion of 1890 standing in a cavern whose roof has fallen in, lit by a shaft of sun for about an hour mid-morning, reached by boat and then a steep climb.'],
  'HUA-kui-buri': ['Kui Buri National Park','HUA','park',12.1000,99.6167,7,['forest','mountain'],['family','couple','friends'],['wildlife','elephants','birds','quiet'],
    'The surest place in Thailand to see wild elephant, in herds of twenty or more coming out to the pineapple edges in the late afternoon.'],
  'HUA-ban-krut': ['Ban Krut','HUA','beach',11.3667,99.5333,6,['beach'],['couple','family','solo'],['beach','quiet','swim','sunset'],
    'Twelve kilometres of almost empty sand under a hill with a gold chedi on it, four hours from Bangkok and visited almost entirely by Thais.'],
  'HUA-prachuap': ['Prachuap Khiri Khan','HUA','town',11.8122,99.7975,6,['beach','urban'],['solo','couple','family'],['quiet','food','viewpoint','wildlife'],
    'A bay town where the country is only eleven kilometres wide, with a monkey-covered hill, a crescent of fishing boats and seafood eaten on the promenade.'],

  /* ===== KO SAMUI & THE LOWER GULF ===== */
  'SAM-ko-samui': ['Ko Samui','SAM','island',9.5120,100.0136,9,['island','beach'],['couple','family','honeymoon'],['beach','swim','nightlife','food'],
    'The comfortable island, with an airport, proper hotels and a ring road, where Chaweng is loud and the south and west coasts are not.'],
  'SAM-ko-pha-ngan': ['Ko Pha Ngan','SAM','island',9.7500,100.0333,8,['island','beach','forest'],['friends','couple','solo'],['fullmoon','beach','quiet','swim'],
    'Known worldwide for one beach on one night a month, and for the rest of it a quieter, hillier island than Samui with empty northern bays.'],
  'SAM-ko-tao': ['Ko Tao','SAM','island',10.0956,99.8403,9,['island','water','beach'],['friends','solo','couple'],['diving','snorkel','reef','swim'],
    'A granite island eight kilometres long that certifies more divers than almost anywhere on earth, because the water is warm, shallow and forgiving.'],
  'SAM-ang-thong': ['Ang Thong Marine Park','SAM','marine',9.6167,99.6667,9,['island','water'],['family','couple','friends'],['boat','kayak','viewpoint','swim'],
    'Forty-two limestone islands northwest of Samui, with a hidden saltwater lake inside one of them and a viewpoint climb that is steeper than it looks.'],
  'SAM-haad-rin': ['Haad Rin','SAM','beach',9.6750,100.0667,6,['beach','island'],['friends','group'],['fullmoon','nightlife','beach','crowds'],
    'The beach at the southern tip of Pha Ngan where the full moon party happens, and which for the three days either side is a building site of sound systems.'],
  'SAM-bottle-beach': ['Bottle Beach','SAM','beach',9.8167,100.0167,7,['beach','island'],['couple','solo'],['quiet','beach','swim','boat'],
    'A bay on the north coast of Pha Ngan with no road to it, reached by longtail or a hard hour over the headland, and quiet because of it.'],
  'SAM-sail-rock': ['Sail Rock','SAM','reef',9.8333,99.9667,8,['water','water'],['friends','couple','solo'],['diving','reef','wildlife'],
    'A pinnacle between Tao and Pha Ngan with a vertical chimney through it, and the best chance in the gulf of a whale shark between March and May.'],
  'SAM-na-muang': ['Na Muang Falls','SAM','falls',9.4667,99.9833,6,['island','forest','water'],['family','couple','friends'],['waterfall','swim','jungle'],
    'Two waterfalls in the middle of Samui, the lower easy and swimmable, the upper a thirty-metre drop up a rough path that most people skip.'],
  'SAM-big-buddha': ['The Big Buddha, Samui','SAM','wat',9.5667,100.0667,6,['island','urban'],['family','couple','solo'],['wat','viewpoint','crowds'],
    'A twelve-metre gold Buddha of 1972 on a causeway islet at the northeast corner, visible from the aircraft on the way in and busy at sunset.'],
  'SAM-ko-nang-yuan': ['Ko Nang Yuan','SAM','island',10.1167,99.8167,7,['island','beach','water'],['couple','friends','family'],['snorkel','viewpoint','swim','crowds'],
    'Three granite islets joined by a sandbar you can walk across, off Ko Tao, with a short steep climb to the view everybody has seen.'],
  'SAM-thong-nai-pan': ['Thong Nai Pan','SAM','beach',9.7833,100.0667,7,['beach','island'],['couple','honeymoon','family'],['beach','quiet','swim','sunset'],
    'Two linked bays on the northeast of Pha Ngan, the better of them backed by forest rather than road, and the island’s answer to Samui’s resorts.'],
  'SAM-chumphon': ['Chumphon','SAM','town',10.4930,99.1800,5,['beach','urban'],['solo','couple'],['boat','quiet','food'],
    'The mainland junction for the gulf islands, with a long undeveloped coast of its own that almost nobody stops for on the way to the ferry.'],

  /* ===== PHUKET & THE NORTHERN ANDAMAN ===== */
  'PHU-phuket-old-town': ['Phuket old town','PHU','quarter',7.8839,98.3886,8,['urban','island'],['couple','solo','family'],['history','food','art','crafts'],
    'Sino-Portuguese shophouses in sherbet colours from the tin-mining boom, now the most interesting part of the island and the part most visitors miss.'],
  'PHU-patong': ['Patong','PHU','beach',7.8964,98.2960,6,['beach','island'],['friends','group'],['nightlife','beach','crowds','food'],
    'The loud one: three kilometres of sand with Bangla Road behind it, and the reason a good many people either love or avoid Phuket entirely.'],
  'PHU-kata-karon': ['Kata & Karon','PHU','beach',7.8167,98.2970,7,['beach','island'],['family','couple','friends'],['beach','swim','sunset','food'],
    'The two long bays south of Patong, calmer and more family-minded, with surfable waves from May to October and good swimming the rest of the year.'],
  'PHU-phang-nga-bay': ['Phang Nga Bay','PHU','bay',8.2731,98.5017,10,['water','island'],['family','couple','friends'],['limestone','kayak','boat','crowds'],
    'Four hundred limestone towers standing out of shallow green water, hollow at the base, so that a kayak can paddle into the middle of an island at low tide.'],
  'PHU-james-bond-island': ['Khao Phing Kan','PHU','island',8.2747,98.5017,7,['island','water'],['family','group'],['limestone','boat','crowds'],
    'The leaning pinnacle from The Man with the Golden Gun, now so visited that the landing is managed in shifts, and better seen from the water than stood on.'],
  'PHU-similan': ['The Similan Islands','PHU','marine',8.6500,97.6500,9,['island','water','beach'],['friends','couple','solo'],['diving','snorkel','reef','swim'],
    'Nine granite islands eighty kilometres offshore with the clearest water in Thailand, open from mid-October to mid-May and closed outright for the monsoon.'],
  'PHU-surin-islands': ['The Surin Islands','PHU','marine',9.4167,97.8667,8,['island','water'],['couple','friends','solo'],['snorkel','reef','quiet','wildlife'],
    'Further north and less visited than the Similans, with shallow coral you can snorkel from the beach and a Moken sea-nomad village on one of them.'],
  'PHU-khao-lak': ['Khao Lak','PHU','beach',8.6333,98.2333,7,['beach','forest'],['couple','family','honeymoon'],['beach','diving','quiet','swim'],
    'The mainland strip north of Phuket, rebuilt after 2004, which is where most Similan liveaboards leave from and where the beaches are long and low-rise.'],
  'PHU-ao-phang-nga-kayak': ['Ao Phang Nga sea caves','PHU','cave',8.2500,98.5500,8,['water','island'],['couple','family','friends'],['kayak','limestone','quiet','boat'],
    'The hongs, collapsed cave roofs that leave a lagoon inside an island, enterable only by kayak at the right state of tide and silent once you are in.'],
  'PHU-ko-yao-noi': ['Ko Yao Noi','PHU','island',8.1167,98.6000,7,['island','beach','rural'],['couple','family','honeymoon'],['quiet','rice','boat','swim'],
    'A Muslim fishing island in the middle of Phang Nga Bay with rice paddy, water buffalo and a view of limestone towers in every direction.'],
  'PHU-promthep': ['Laem Promthep','PHU','viewpoint',7.7619,98.3047,6,['island','beach'],['couple','family','group'],['sunset','viewpoint','crowds'],
    'The southern cape of Phuket, where the whole island converges at six in the evening to watch the sun go into the Andaman.'],
  'PHU-big-buddha-phuket': ['The Big Buddha, Phuket','PHU','wat',7.8278,98.3119,6,['island','mountain'],['family','couple'],['wat','viewpoint','crowds'],
    'Forty-five metres of white marble on a hilltop at the centre of the island, still being finished by donation, with a view of both coasts from the terrace.'],
  'PHU-ao-po-mangrove': ['The Phuket mangroves','PHU','mangrove',8.0333,98.4333,5,['water','forest'],['couple','family','solo'],['mangrove','kayak','birds','quiet'],
    'The tidal forest along the island’s northeast shore, with boardwalks and kayak routes, and the one part of Phuket where you will hear nothing at all.'],
  'PHU-naithon': ['Nai Thon & Nai Yang','PHU','beach',8.0833,98.2833,6,['beach','island'],['couple','family'],['beach','quiet','swim','sunset'],
    'The two northern beaches inside the national park, backed by casuarina rather than hotels, and much quieter than anywhere south of the airport.'],
  'PHU-ranong': ['Ranong','PHU','town',9.9658,98.6348,5,['urban','water'],['solo','couple'],['spa','border','quiet'],
    'A hot-spring town on the Myanmar border, wet enough to be called the rainiest province in Thailand, and the crossing point for Kawthaung.'],

  /* ===== KRABI & THE SOUTHERN ANDAMAN ===== */
  'KRB-railay': ['Railay','KRB','beach',8.0111,98.8375,9,['beach','mountain'],['couple','friends','honeymoon'],['climb','beach','limestone','boat'],
    'A peninsula cut off from the road by limestone walls, so every arrival is by longtail, with world-class bolted climbing on one side and good sand on the other.'],
  'KRB-ao-nang': ['Ao Nang','KRB','beach',8.0319,98.8217,6,['beach'],['family','friends','couple'],['beach','boat','food','crowds'],
    'The mainland base for the whole area, a working resort strip rather than a beauty spot, from which every boat to everywhere else leaves.'],
  'KRB-ko-phi-phi': ['Ko Phi Phi','KRB','island',7.7407,98.7784,9,['island','beach','water'],['friends','couple','group'],['islands','snorkel','nightlife','crowds'],
    'Two islands joined by a sandbar between two cliffs, as beautiful as the photographs and as busy as them too, with the party on Don and nothing at all on Leh.'],
  'KRB-maya-bay': ['Maya Bay','KRB','bay',7.6778,98.7658,8,['beach','island'],['couple','friends','family'],['limestone','crowds','swim','boat'],
    'The bay from The Beach, closed outright from 2018 to 2022 so the coral could recover, and now open again on a timed, capped, no-swimming-at-the-beach basis.'],
  'KRB-ko-lanta': ['Ko Lanta','KRB','island',7.6167,99.0333,8,['island','beach'],['family','couple','honeymoon'],['beach','quiet','sunset','swim'],
    'A long flat island of nine west-facing beaches that get progressively quieter southwards, with an old Chinese-Muslim port town on the east side.'],
  'KRB-four-islands': ['The four islands tour','KRB','marine',7.9500,98.8000,7,['island','water','beach'],['family','friends','couple'],['boat','snorkel','islands','crowds'],
    'Chicken Island, Tup, Poda and Phra Nang in one longtail day, with a sandbar between three of them that appears at low tide and is walked across.'],
  'KRB-tiger-cave': ['Tiger Cave Temple','KRB','wat',8.1264,98.9239,7,['mountain','forest'],['solo','friends','couple'],['wat','viewpoint','hike','monks'],
    'One thousand two hundred and thirty-seven steps up a limestone tower to a gold Buddha and a view over the whole province, which takes most people an hour.'],
  'KRB-emerald-pool': ['The Emerald Pool','KRB','spring',7.9167,99.2667,7,['forest','water'],['family','couple','friends'],['swim','jungle','spa','waterfall'],
    'A spring-fed pool the colour of bottle glass in the Khao Phra Bang Khram forest, with a hot pool further up the path and gibbons overhead.'],
  'KRB-khlong-root': ['Khlong Root','KRB','lagoon',8.1833,98.7667,6,['water','forest'],['couple','family','solo'],['kayak','quiet','limestone','swim'],
    'A clear freshwater lagoon surrounded by limestone and reached by paddling up a creek, far enough from Ao Nang to be quiet most mornings.'],
  'KRB-ko-jum': ['Ko Jum','KRB','island',7.8000,99.0167,6,['island','beach'],['couple','solo'],['quiet','beach','sunset','swim'],
    'Between Krabi and Lanta, with no bank, no nightlife and a long west-facing beach, which is precisely the point of going.'],
  'KRB-khao-sok': ['Khao Sok National Park','KRB','park',8.9167,98.5333,9,['forest','mountain','water'],['couple','friends','family'],['jungle','wildlife','boat','limestone'],
    'Rainforest older than the Amazon on a drowned valley, where floating bungalows sit under limestone cliffs on a lake made by a dam in 1982.'],
  'KRB-cheow-lan': ['Cheow Lan Lake','KRB','lake',8.9667,98.7500,9,['water','mountain','forest'],['couple','friends','honeymoon'],['boat','limestone','jungle','quiet'],
    'The reservoir inside Khao Sok, with towers standing out of green water, raft houses tied to the cliffs and a dawn boat to look for gibbon and hornbill.'],
  'KRB-krabi-town': ['Krabi Town','KRB','town',8.0863,98.9063,5,['urban','water'],['solo','couple'],['nightmarket','food','boat','quiet'],
    'The provincial town up the estuary, with a riverside night market and mangrove boat trips, and far cheaper beds than anywhere on the coast.'],
  'KRB-ko-hong': ['Ko Hong','KRB','island',8.1000,98.6833,7,['island','water','beach'],['couple','family','friends'],['kayak','lagoon','snorkel','swim'],
    'An island with a lagoon in the middle of it entered through a gap a boat can just pass, and a beach on the far side that most tours skip.'],

  /* ===== TRANG & THE DEEP SOUTH ===== */
  'TRG-ko-mook': ['Ko Mook & the Emerald Cave','TRG','island',7.3500,99.2833,8,['island','beach','water'],['couple','friends','family'],['cave','swim','quiet','snorkel'],
    'A sea cave entered by swimming eighty metres through the dark, coming out in a sinkhole beach surrounded by cliffs on all sides.'],
  'TRG-ko-kradan': ['Ko Kradan','TRG','island',7.3167,99.2500,8,['island','beach','water'],['couple','honeymoon','solo'],['beach','snorkel','quiet','swim'],
    'A national park island with one beach, almost no development and reef within wading distance, regularly listed among the best beaches in the country.'],
  'TRG-ko-libong': ['Ko Libong','TRG','island',7.2500,99.3833,7,['island','water'],['couple','solo','family'],['wildlife','quiet','birds','mangrove'],
    'The largest island in Trang and a dugong sanctuary, with seagrass beds that hold about two hundred of them, seen from a longtail at low tide.'],
  'TRG-ko-lipe': ['Ko Lipe','TRG','island',6.4889,99.3028,8,['island','beach','water'],['couple','friends','honeymoon'],['beach','snorkel','swim','islands'],
    'The last island before Malaysia, inside Tarutao marine park, with three beaches, a walking street between them and water that is genuinely turquoise.'],
  'TRG-tarutao': ['Tarutao','TRG','marine',6.6167,99.6500,7,['island','forest','beach'],['solo','couple','friends'],['quiet','jungle','history','camping'],
    'A prison island until 1948, now almost entirely rainforest, with camping, a long empty beach and the ruins of the penal colony in the trees.'],
  'TRG-hat-yai': ['Hat Yai','TRG','city',7.0086,100.4747,5,['urban'],['friends','solo','group'],['food','market','nightlife','border'],
    'The commercial city of the far south, a shopping destination for Malaysians and Singaporeans, with the best and least-known Thai-Chinese food in the country.']
};

/* ---------- accessors ----------

   Ordered by prominence so that the region pages and the atlas
   both lead with the places people have heard of. */
const TH_PLACE_IDS = Object.keys(TH_PLACES).sort((a, b) => {
  const pa = TH_PLACES[a], pb = TH_PLACES[b];
  return (pb[5] - pa[5]) || pa[0].localeCompare(pb[0]);
});

function thPlaceGet(id){
  const p = TH_PLACES[id];
  return p ? { id: id, name: p[0], abbr: p[1], kind: p[2], lat: p[3], lon: p[4],
               prom: p[5], land: p[6], who: p[7], flags: p[8], blurb: p[9],
               country: 'TH' } : null;
}

function thRegionName(code){ return (TH_REGIONS[code] || [])[0] || code; }
function thKindLabel(k){ return TH_KIND[k] || k; }

function thRegionPlaces(code){
  return TH_PLACE_IDS.filter(id => TH_PLACES[id][1] === code);
}

function thKmApart(a, b){
  if (!a || !b) return null;
  const R = 6371, rad = Math.PI / 180;
  const dLat = (b.lat - a.lat) * rad, dLon = (b.lon - a.lon) * rad;
  const s = Math.sin(dLat / 2) ** 2
          + Math.cos(a.lat * rad) * Math.cos(b.lat * rad) * Math.sin(dLon / 2) ** 2;
  return 2 * R * Math.asin(Math.sqrt(s));
}

/* ---------- the two coasts ----------

   The single most useful fact about travelling in Thailand, and
   the one that catches people out: the Andaman and the gulf are
   roughly six months out of step. The southwest monsoon soaks the
   Andaman from May to October while the gulf islands are at their
   best; then the northeast monsoon turns on the gulf from October
   to December, with November the wettest month on Samui, while
   the Andaman dries out. A traveller who books Phuket in
   September and Samui in November has managed to find the rain
   twice.                                                        */
const TH_ANDAMAN = { PHU: 1, KRB: 1, TRG: 1 };
const TH_GULF    = { SAM: 1, HUA: 1, PAT: 1, CHG: 1 };

/* Inland regions have no coast to speak of, whatever a single
   place in them might look like on the map. */
const TH_LANDLOCKED = { BKK: 0, AYU: 1, KAN: 1, SUK: 1, CHM: 1, CRI: 1, MHS: 1, ISN: 1 };

const TH_COASTAL_KIND = {
  beach: 1, bay: 1, island: 1, reef: 1, marine: 1, lagoon: 1, mangrove: 1
};

function thIsAndaman(p){ return !!(p && TH_ANDAMAN[p.abbr]); }
function thIsGulf(p){ return !!(p && TH_GULF[p.abbr]); }

/* Is this place actually on the sea? A region being coastal is not
   enough: Phuket old town and Krabi Town are both inland in every
   sense that matters to a swimmer. */
function thIsCoastal(p){
  if (!p) return false;
  if (TH_LANDLOCKED[p.abbr]) return false;
  if (TH_COASTAL_KIND[p.kind]) return true;
  const f = p.flags || [];
  return ['beach', 'snorkel', 'diving', 'swim', 'islands'].some(x => f.indexOf(x) !== -1);
}

/* Which sea, for the water temperature and the swell. */
function thSeaOf(p){
  if (!p || !thIsCoastal(p)) return null;
  if (thIsAndaman(p)) return 'the Andaman Sea';
  if (p.abbr === 'CHG' || p.abbr === 'PAT') return 'the upper Gulf of Thailand';
  return 'the Gulf of Thailand';
}

/* ---------- height ----------

   Thailand is a hot country with cold corners, and the corners are
   the ones people underpack for. Only places that are genuinely
   high are listed; everything else is treated as lowland.        */
const TH_ELEV = {
  'CHM-doi-inthanon': 2565, 'CHM-mae-kampong': 1300, 'CHM-doi-pui-hmong': 1685,
  'CHM-chiang-dao': 1200,   'CRI-mae-salong': 1200,  'CRI-doi-mae-salong-tea': 1250,
  'CRI-phu-chi-fa': 1628,   'MHS-ban-rak-thai': 1100, 'MHS-pai': 580,
  'MHS-mae-hong-son': 270,  'MHS-doi-mae-u-kho': 1600, 'ISN-phu-kradueng': 1316,
  'SUK-phu-hin-rong-kla': 1617, 'ISN-khao-yai': 800,  'PAT-khao-kitchakut': 1050,
  'CHM-wat-umong': 330,     'CHM-doi-suthep': 1053
};

function thElevation(p){ return (p && TH_ELEV[p.id]) || 0; }
function thIsHighland(p){ return thElevation(p) >= 900; }

/* ---------- the burning season ----------

   February to April in the north, when field stubble and forest
   are burned and the Chiang Mai valley fills with smoke that
   regularly puts it at the top of the world air-quality tables.
   It is the one thing nobody mentions when recommending the cool
   season, and it is the reason to check the air before booking.  */
const TH_BURN_REGIONS = { CHM: 1, CRI: 1, MHS: 1, SUK: 1 };

function thIsBurnSeasonProne(p){ return !!(p && TH_BURN_REGIONS[p.abbr]); }

/* ---------- temples with a dress code ----------

   Shoulders and knees covered, shoes off inside the bot. Enforced
   properly at the Grand Palace, which turns people away, and more
   loosely elsewhere, but the rule is the same everywhere.        */
function thIsTemple(p){
  if (!p) return false;
  return p.kind === 'wat' || p.kind === 'shrine' || p.kind === 'palace'
      || (p.flags || []).indexOf('wat') !== -1;
}

/* Open sites with no shade, where the hour of arrival decides
   whether the visit is a pleasure or an endurance test. */
function thIsOpenSite(p){
  if (!p) return false;
  return ['ruin', 'beach', 'bay', 'reef', 'marine', 'mountain'].indexOf(p.kind) !== -1
      || (p.flags || []).indexOf('ruins') !== -1;
}

/* Marine parks that close for the monsoon. The Similans and Surins
   shut outright from about mid-May to mid-October, which is a
   closed gate rather than a rainy day, and catches people who have
   flown a long way for it. */
const TH_MONSOON_CLOSED = {
  'PHU-similan': ['mid-October', 'mid-May'],
  'PHU-surin-islands': ['mid-October', 'mid-May'],
  'TRG-tarutao': ['mid-November', 'mid-May'],
  'ISN-phu-kradueng': ['October', 'May']
};

function thClosedSeason(p){ return (p && TH_MONSOON_CLOSED[p.id]) || null; }

/* The shared place-page layout asks every country the same
   question under the same name, so this is the alias it looks
   for. thIsCoastal is the implementation; this is the contract. */
function thMaybeCoastal(p){ return thIsCoastal(p); }
