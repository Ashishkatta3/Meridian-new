/* ===========================================================
   TURKEY — regions and places

   Same packed-array shape as everything else in the atlas:

     id -> [ name, region, kind, lat, lon, prominence, land[], who[], flags[], blurb ]

   Its own namespace (TR_PLACES / trPlaceGet), registered with
   core/atlas.js.

   Turkey is large. It is about fifteen hundred kilometres from
   Edirne to the Iranian border, which is further than London to
   Rome, and the country holds four seas, two straits, a high
   central plateau and mountains over five thousand metres. Almost
   everything a visitor plans goes wrong at the same point: the
   assumption that Istanbul, Cappadocia and the Lycian coast are
   near each other. They are not. These sixteen regions are drawn
   so that each one is a week you could spend without a long drive.

   The climates are genuinely different. The Aegean and
   Mediterranean coasts are hot and dry in summer and mild in
   winter, which is the Turkey of the brochures. The central
   plateau around Ankara, Konya and Cappadocia is at a thousand
   metres and continental: forty degrees in July, below freezing
   and under snow in January. The Black Sea coast is wet all year,
   greener than anywhere else in the country, and the hills behind
   it are tea and hazelnut. The southeast is desert-edge, with
   summer temperatures that stop the day between noon and four.

   The vocabulary is worth having. A cami is a mosque and a
   medrese the school attached to it; a han or kervansaray is a
   courtyard inn on a trade road, a hamam a bathhouse and a
   turbe a domed tomb. A kale is a castle and a hisar a fortress.
   Lokanta means a working restaurant where you point at trays,
   ocakbasi a grill with the coals in the middle of the table, and
   meyhane a drinking house where the food arrives in small
   plates and nobody hurries. Çay is tea, served in a tulip glass
   roughly every twenty minutes, whether or not you asked.
   =========================================================== */

/* ---------- what a place IS, Turkish edition ---------- */
const TR_KIND = {
  city:      'City',
  town:      'Town',
  village:   'Village',
  quarter:   'City quarter',
  bazaar:    'Bazaar',
  mosque:    'Mosque',
  church:    'Church',
  monastery: 'Monastery',
  synagogue: 'Synagogue',
  palace:    'Palace',
  museum:    'Museum',
  ruin:      'Ancient city',
  site:      'Archaeological site',
  tomb:      'Tomb',
  castle:    'Castle',
  walls:     'City walls',
  han:       'Caravanserai',
  hamam:     'Bathhouse',
  bridge:    'Bridge',
  mountain:  'Mountain',
  pass:      'Pass',
  plateau:   'Plateau',
  valley:    'Valley',
  canyon:    'Canyon',
  cave:      'Cave',
  underground:'Underground city',
  terrace:   'Travertine terraces',
  lake:      'Lake',
  river:     'River',
  delta:     'Delta',
  spring:    'Hot spring',
  falls:     'Waterfall',
  island:    'Island',
  beach:     'Beach',
  bay:       'Bay',
  cape:      'Cape',
  park:      'National park',
  forest:    'Forest',
  steppe:    'Steppe',
  trail:     'Long-distance trail',
  viewpoint: 'Viewpoint',
  strait:    'Strait',
  harbour:   'Harbour',
  market:    'Market',
  plantation:'Tea country',
  yayla:     'Summer pasture',
  memorial:  'Memorial',
  crater:    'Crater'
};

/* ---------- what a place is known FOR ---------- */
const TR_FLAG = {
  unesco:    ['UNESCO',           'On the World Heritage list'],
  ottoman:   ['Ottoman',          'Built by the empire that ran this for six centuries'],
  byzantine: ['Byzantine',        'Constantinople and what it left behind'],
  roman:     ['Roman',            'A city with its streets still in it'],
  greek:     ['Greek',            'Ionian, Lycian or Hellenistic, and older than Rome'],
  hittite:   ['Hittite',          'The bronze-age empire of the plateau'],
  seljuk:    ['Seljuk',           'The Turkish dynasty before the Ottomans'],
  neolithic: ['Neolithic',        'Older than agriculture, in some cases'],
  mosque:    ['Mosque',           'A working mosque, not a monument'],
  church:    ['Church',           'Still standing, and sometimes still in use'],
  rockcut:   ['Rock-cut',         'Carved into the rock rather than built on it'],
  history:   ['History',          'Something happened here'],
  war:       ['Wartime',          'Gallipoli, the War of Independence, or both'],
  museum:    ['Museum',           'A collection worth the trip'],
  mosaic:    ['Mosaics',          'Floors and walls worth the detour'],
  bazaar:    ['Bazaar',           'A working market, not a souvenir street'],
  food:      ['Food town',        'A reason to come on its own'],
  kebab:     ['Grills',           'The coals are the point'],
  meze:      ['Meze',             'Small plates and no hurry'],
  seafood:   ['Seafood',          'Landed that morning'],
  wine:      ['Wine',             'Vineyards, and somewhere to taste'],
  tea:       ['Tea',              'Hillsides of it, and a glass every twenty minutes'],
  sweets:    ['Sweets',           'Baklava, kunefe or lokum, done properly'],
  coffee:    ['Coffee',           'Taken seriously, and taken slowly'],
  nightlife: ['Nightlife',        'Still going at two in the morning'],
  meyhane:   ['Meyhane',          'Raki, small plates and a long evening'],
  shopping:  ['Shopping',         'A destination in itself'],
  hamam:     ['Hamam',            'Marble, steam and a scrub'],
  spa:       ['Hot springs',      'Hot water, and somewhere to sit in it'],
  balloon:   ['Ballooning',       'Up before dawn, and worth it'],
  hike:      ['Hiking',           'A walk with a view at the end'],
  trail:     ['Long trail',       'Days of walking, waymarked'],
  climb:     ['Climbing',         'Bolted routes or real mountaineering'],
  ski:       ['Skiing',           'Lifts, and snow from December'],
  beach:     ['Beach',            'Sand worth the journey'],
  swim:      ['Swimming',         'Water you will actually get into'],
  diving:    ['Diving',           'Worth bringing a certificate for'],
  sail:      ['Sailing',          'The coast is best seen from a boat'],
  island:    ['Island hopping',   'The boat is half the point'],
  ferry:     ['By ferry',         'Reached on the water'],
  boat:      ['On the water',     'A boat is the right way to see it'],
  turtles:   ['Turtles',          'Loggerheads nest on this sand'],
  birds:     ['Birdwatching',     'Worth carrying the binoculars'],
  wildlife:  ['Wildlife',         'Animals you came to see'],
  flowers:   ['Wildflowers',      'A few weeks, and worth timing for'],
  volcanic:  ['Volcanic',         'Cones, tuff and lava'],
  cave:      ['Caves',            'Underground, and large'],
  viewpoint: ['Viewpoint',        'The reason people climb the hill'],
  sunrise:   ['Sunrise',          'People get up for it'],
  sunset:    ['Sunset',           'People stop and watch it'],
  quiet:     ['Quiet',            'Still has empty mornings'],
  crowds:    ['Busy',             'Go early or go out of season'],
  crafts:    ['Crafts',           'Makers you can watch at the bench'],
  carpets:   ['Carpets',          'Woven here, and sold here'],
  ceramics:  ['Ceramics',         'Kilns that have been firing for centuries'],
  music:     ['Music',            'Played live, and not for tourists'],
  sufi:      ['Sufi',             'The Mevlevi order and what it left'],
  festival:  ['Festival',         'Worth timing a trip around'],
  film:      ['On screen',        'A film was shot here'],
  trains:    ['By rail',          'The train is the better way in'],
  cablecar:  ['Cable car',        'The way up, and a view on the way'],
  wall:      ['City wall',        'Walkable, and most of the way round'],
  border:    ['Near the border',  'Check the current advice before going'],
  rural:     ['Farm country',     'Terraces, orchards and slow roads'],
  nomad:     ['Nomad country',    'Tents, flocks and summer pasture'],
  modern:    ['Modern design',    'Built recently, and worth looking at'],
  night:     ['After dark',       'It changes completely at night'],
  camping:   ['Camping',          'Worth sleeping outside for'],
  memorial:  ['Memorial',         'Built to remember something'],
  sea:       ['On the sea',       'The water is part of the view'],
  lake:      ['Lakeside',         'The water is the reason'],
  snow:      ['Snow country',     'Deep in winter, and closed in places'],
  hot:       ['Serious heat',     'The day stops in the afternoon'],
  earthquake:['Earthquake zone',  'Rebuilt, and some of it still rebuilding'],
  site:      ['Ancient site',     'Streets, walls and a theatre still in place'],
  castle:    ['Castle',           'Walls, gates and a garrison'],
  village:   ['Old village',      'Houses that were built to be lived in'],
  market:    ['Market',           'A working market, not a souvenir street'],
  river:     ['On a river',       'The water is part of the place'],
  canyon:    ['Canyon',           'Walls close together and a long way up'],
  forest:    ['Forest',           'Trees worth walking into'],
  mountain:  ['Mountain',         'High ground, and a view from it'],
  yayla:     ['Summer pasture',   'Timber houses that empty in October'],
  waterfall: ['Waterfall',        'Worth the walk in'],
  crater:    ['Crater',           'A cone you can walk into or around'],
  palace:    ['Palace',           'Built for somebody who ruled here'],
  bridge:    ['Bridge',           'Worth stopping the car for']
};

/* ---------- the sixteen regions ---------- */
const TR_REGIONS = {
  IST: ['Istanbul', 'İstanbul', 'urban',
    'Sixteen million people on two continents either side of a strait, with a Roman hippodrome, a Byzantine cathedral, an Ottoman palace and a container port all inside the city limits.'],
  THR: ['Thrace & the Marmara', 'Trakya', 'rural',
    'European Turkey: wheat, sunflowers and vineyards between Istanbul and the Greek border, with Edirne’s mosques at one end and the Gallipoli peninsula at the other.'],
  BUR: ['Bursa & the south Marmara', 'Bursa', 'mountain',
    'The first Ottoman capital, under a two-and-a-half-thousand-metre mountain with a cable car up it, surrounded by silk towns, thermal baths and the Iznik kilns.'],
  IZM: ['Izmir & the central Aegean', 'İzmir', 'ruin',
    'The third city on a long bay, with Ephesus an hour south, Pergamon an hour north and a coastline of Greek and Roman cities in between.'],
  BOD: ['Bodrum & the southern Aegean', 'Bodrum', 'beach',
    'The peninsula coast: a crusader castle over a harbour, white villages on the hills behind, and the gulets that work the bays between here and Fethiye.'],
  PAM: ['Pamukkale & the inland Aegean', 'Pamukkale', 'terrace',
    'White travertine terraces below a Roman spa city, with Aphrodisias an hour away and the Menderes valley running west to the sea.'],
  ANT: ['Antalya & the Lycian coast', 'Antalya', 'beach',
    'The best stretch of coast in the country: pine-backed limestone, Lycian tombs cut into cliffs, a five-hundred-kilometre waymarked trail, and water the colour of the brochures.'],
  ALY: ['Alanya & the eastern Mediterranean', 'Alanya', 'sea',
    'East of the Taurus spur: a Seljuk citadel on a headland, Roman harbours under the water, and the Çukurova plain running on towards Syria.'],
  CAP: ['Cappadocia', 'Kapadokya', 'volcanic',
    'Volcanic tuff eroded into cones and carved into churches, houses and whole underground cities, with two hundred balloons up over it most mornings.'],
  ANK: ['Ankara & central Anatolia', 'Ankara', 'steppe',
    'The capital on the plateau, holding the best archaeological museum in the country, with the Hittite capital at Hattusa two hours east and salt lake and steppe in between.'],
  KON: ['Konya & the Lycaonian plain', 'Konya', 'steppe',
    'The Seljuk capital and the burial place of Rumi, surrounded by flat irrigated plain, with Çatalhöyük to the south and the mountain lakes to the west.'],
  BLK: ['The western Black Sea', 'Batı Karadeniz', 'forest',
    'Wet, green and almost unvisited: Ottoman timber towns inland, a coast road with no resorts on it, and the Küre mountains behind.'],
  TRZ: ['Trabzon & the eastern Black Sea', 'Trabzon', 'plantation',
    'Tea terraces to the waterline, a monastery glued to a cliff above a gorge, and valleys that run up into the Pontic range towards Georgia.'],
  KAC: ['The Kaçkar & the northeast', 'Kaçkar', 'mountain',
    'A granite range to nearly four thousand metres with summer pasture villages under it, and the Georgian churches of the Tortum valleys on the far side.'],
  VAN: ['Van & the southeast', 'Van', 'lake',
    'Turkey’s largest lake at seventeen hundred metres, with an Armenian church on an island in it, a rock citadel over the town and Mount Ararat on the horizon.'],
  SNL: ['Şanlıurfa & the Euphrates', 'Şanlıurfa', 'steppe',
    'The oldest built thing in the world sits on a hill here, with Mardin’s stone town on a ridge to the east, Roman mosaics rescued from a reservoir, and the Euphrates in between.']
};

/* ---------- the places ---------- */
const TR_PLACES = {

  /* ===== ISTANBUL ===== */
  'IST-hagia-sophia': ['Hagia Sophia','IST','mosque',41.0086,28.9802,10,['urban'],['family','couple','solo'],['unesco','byzantine','ottoman','mosque','crowds'],
    'Built as a cathedral in 537 with a dome nobody could repeat for eight hundred years, converted to a mosque in 1453, made a museum in 1935 and a mosque again in 2020.'],
  'IST-blue-mosque': ['The Blue Mosque','IST','mosque',41.0054,28.9768,9,['urban'],['family','couple','solo'],['unesco','ottoman','mosque','crowds'],
    'Sultan Ahmet’s mosque of 1616, six minarets and twenty thousand Iznik tiles inside, built facing Hagia Sophia across a square and meant to answer it.'],
  'IST-topkapi': ['Topkapı Palace','IST','palace',41.0115,28.9834,10,['urban'],['family','couple','solo'],['unesco','ottoman','museum','history','crowds'],
    'The Ottoman court for four hundred years, four courtyards running out to the point where the Bosphorus meets the Sea of Marmara, with the harem and the treasury inside.'],
  'IST-grand-bazaar': ['The Grand Bazaar','IST','bazaar',41.0107,28.9681,9,['urban'],['family','couple','solo'],['ottoman','bazaar','shopping','crowds','carpets'],
    'Four thousand shops under sixty covered streets, trading since 1461, with the jewellers at the centre and the carpet dealers where they have always been.'],
  'IST-basilica-cistern': ['The Basilica Cistern','IST','site',41.0084,28.9779,8,['urban'],['couple','family','solo'],['byzantine','history','crowds'],
    'An underground reservoir of 532 holding eighty thousand cubic metres of water on three hundred and thirty-six columns, two of them standing on carved Medusa heads.'],
  'IST-suleymaniye': ['Süleymaniye Mosque','IST','mosque',41.0162,28.9639,9,['urban'],['couple','solo','family'],['unesco','ottoman','mosque','viewpoint','quiet'],
    'Sinan’s masterpiece of 1557 on the third hill, with the tombs of Süleyman and Roxelana behind it and a terrace looking down over the Golden Horn.'],
  'IST-spice-bazaar': ['The Spice Bazaar','IST','bazaar',41.0165,28.9707,8,['urban'],['family','couple','solo'],['ottoman','bazaar','food','sweets','crowds'],
    'Built in 1664 to fund the mosque next door, still selling spices, dried fruit, lokum and a great deal of saffron that is not saffron.'],
  'IST-bosphorus': ['The Bosphorus','IST','strait',41.1200,29.0600,10,['water','urban'],['couple','family','solo'],['boat','ferry','sea','viewpoint','sunset'],
    'Thirty-one kilometres of water between two continents, with a public ferry up it for the price of a bus ticket and villages, fortresses and palaces on both banks.'],
  'IST-galata-tower': ['Galata Tower','IST','viewpoint',41.0256,28.9741,8,['urban'],['couple','family','solo'],['byzantine','viewpoint','crowds','sunset'],
    'A Genoese watchtower of 1348 on the hill across the Golden Horn, with the whole old city, the strait and the Sea of Marmara from the gallery at the top.'],
  'IST-chora': ['The Chora Church','IST','church',41.0312,28.9394,8,['urban'],['couple','solo'],['byzantine','mosaic','church','quiet'],
    'A small Byzantine church in the western walls whose fourteenth-century mosaics and frescoes are the finest surviving anywhere, and are far better than Hagia Sophia’s.'],
  'IST-dolmabahce': ['Dolmabahçe Palace','IST','palace',41.0391,29.0001,8,['urban','water'],['couple','family','solo'],['ottoman','museum','history'],
    'The palace the Ottomans moved to in 1856 when Topkapı stopped being grand enough, European inside, on the water, and where Atatürk died in 1938.'],
  'IST-balat': ['Balat & Fener','IST','quarter',41.0290,28.9480,7,['urban'],['couple','solo'],['byzantine','quiet','crafts','church'],
    'The old Jewish and Greek quarters on the Golden Horn, steep lanes of painted timber houses, the Greek Orthodox Patriarchate, and antique shops rather than souvenirs.'],
  'IST-kadikoy': ['Kadıköy','IST','quarter',40.9900,29.0250,8,['urban'],['couple','solo','friends'],['food','meyhane','nightlife','market','ferry'],
    'The Asian side, reached by ferry in twenty minutes, with the best food market in the city, a street of meyhane and almost no tour groups.'],
  'IST-ortakoy': ['Ortaköy & the bridge','IST','quarter',41.0472,29.0269,7,['urban','water'],['couple','family','friends'],['ottoman','night','sea','food'],
    'A small mosque on the water directly under the first Bosphorus bridge, with the square behind it selling stuffed baked potatoes to half the city on a Saturday night.'],
  'IST-city-walls': ['The Theodosian Walls','IST','walls',41.0170,28.9330,7,['urban'],['solo','couple'],['byzantine','wall','history','quiet'],
    'Six and a half kilometres of fifth-century land wall from the Marmara to the Golden Horn, in triple lines, which held for a thousand years and fell in 1453.'],
  'IST-rumeli-hisari': ['Rumeli Hisarı','IST','castle',41.1011,29.0558,6,['water','urban'],['couple','solo','family'],['ottoman','history','sea','viewpoint'],
    'The fortress Mehmet II built in four months in 1452 at the narrowest point of the strait, to cut Constantinople off from the Black Sea before he attacked it.'],
  'IST-princes-islands': ['The Princes’ Islands','IST','island',40.8750,29.1270,7,['island','water'],['family','couple','friends'],['island','ferry','quiet','sea','swim'],
    'Four inhabited islands ninety minutes out in the Marmara with no cars on them, pine woods, Ottoman summer houses and a monastery on the highest hill.'],
  'IST-archaeology-museum': ['The Archaeological Museums','IST','museum',41.0117,28.9812,8,['urban'],['solo','couple','family'],['museum','roman','greek','history'],
    'Three buildings in the Topkapı grounds holding the Alexander Sarcophagus, the Sidon tombs, the Treaty of Kadesh and the Tiled Pavilion of 1472.'],
  'IST-pera': ['Beyoğlu & Pera','IST','quarter',41.0330,28.9770,8,['urban'],['couple','solo','friends'],['nightlife','meyhane','coffee','shopping','night'],
    'The nineteenth-century European quarter above Galata, with the Pera Museum, the arcades off İstiklal, the fish market lanes and most of the city’s drinking.'],
  'IST-cagaloglu-hamami': ['Cağaloğlu Hamamı','IST','hamam',41.0106,28.9752,6,['urban'],['couple','solo','friends'],['ottoman','hamam','quiet'],
    'A bathhouse of 1741 built to pay for a library, with separate marble chambers for men and women and a scrub that is firmer than most people expect.'],
  'IST-rustem-pasa': ['Rüstem Paşa Mosque','IST','mosque',41.0177,28.9698,6,['urban'],['couple','solo'],['ottoman','mosque','quiet'],
    'A small Sinan mosque above the Spice Bazaar, raised on a platform over shops, and lined inside with the best Iznik tilework in the city.'],
  'IST-eyup': ['Eyüp','IST','quarter',41.0480,28.9340,6,['urban'],['solo','couple','family'],['ottoman','mosque','viewpoint','quiet'],
    'The most devout quarter in the city, around the tomb of the Prophet’s standard-bearer, with a hill of Ottoman gravestones above it and a cable car to the top.'],
  'IST-istiklal': ['İstiklal Caddesi','IST','quarter',41.0340,28.9780,7,['urban'],['family','couple','friends'],['shopping','crowds','night','coffee'],
    'A pedestrian kilometre and a half from Taksim down to Galata with a hundred-year-old tram on it, more people per hour than almost any street in Europe.'],
  'IST-asian-bosphorus': ['The Asian shore','IST','quarter',41.0650,29.0620,6,['urban','water'],['couple','solo','family'],['sea','food','quiet','ferry','seafood'],
    'Kuzguncuk, Beylerbeyi, Çengelköy and Anadolu Kavağı strung along the water on the Asian side, each a village that the city has not quite absorbed.'],

  /* ===== THRACE & THE MARMARA ===== */
  'THR-edirne': ['Edirne','THR','city',41.6771,26.5557,8,['urban','rural'],['couple','solo','family'],['unesco','ottoman','mosque','food','quiet'],
    'The Ottoman capital before Istanbul, on the Greek and Bulgarian borders, holding Sinan’s own favourite building and a June wrestling festival fought in oil.'],
  'THR-selimiye': ['Selimiye Mosque','THR','mosque',41.6779,26.5595,8,['urban'],['couple','solo','family'],['unesco','ottoman','mosque','quiet'],
    'Sinan built this at eighty and called it his finest work: a dome wider than Hagia Sophia’s on eight piers, with four of the tallest minarets in the Ottoman world.'],
  'THR-gallipoli': ['The Gallipoli peninsula','THR','memorial',40.2300,26.2800,9,['rural','water'],['solo','couple','family'],['war','memorial','history','quiet','sea'],
    'The 1915 landings and the eight months that followed, with the trenches, the cemeteries of five nations and the beaches still where they were, on a quiet pine coast.'],
  'THR-troy': ['Troy','THR','ruin',39.9575,26.2389,7,['rural'],['family','couple','solo'],['unesco','greek','site','history'],
    'Nine cities stacked on one mound near the Dardanelles, excavated since 1871, with a museum of 2018 that finally makes the stratigraphy legible.'],
  'THR-canakkale': ['Çanakkale','THR','town',40.1467,26.4086,6,['urban','water'],['couple','solo','family'],['war','ferry','seafood','sea'],
    'The town on the Asian side of the Dardanelles, the base for both Gallipoli and Troy, with a waterfront promenade and the ferry crossing every hour.'],
  'THR-tekirdag': ['Tekirdağ & the Thracian vineyards','THR','town',40.9780,27.5110,5,['rural','water'],['couple','solo'],['wine','rural','sea','quiet'],
    'The Marmara coast west of Istanbul, with the best vineyards in Turkey on the slopes behind it and a local meatball that the whole country argues about.'],
  'THR-saros': ['The Gulf of Saros','THR','bay',40.5600,26.7500,5,['water','rural'],['couple','friends','solo'],['diving','swim','quiet','sea','beach'],
    'A deep clean gulf on the north side of the Gallipoli peninsula with no current, which makes it the best diving and the best swimming near Istanbul.'],

  /* ===== BURSA & THE SOUTH MARMARA ===== */
  'BUR-bursa': ['Bursa','BUR','city',40.1885,29.0610,8,['urban','mountain'],['family','couple','solo'],['unesco','ottoman','mosque','food','spa','cablecar'],
    'The first Ottoman capital, under a two-and-a-half-thousand-metre mountain, with the early sultans’ tombs, a silk market still trading and the dish Turkey argues about most.'],
  'BUR-ulu-cami': ['Ulu Cami','BUR','mosque',40.1836,29.0616,7,['urban'],['couple','solo','family'],['ottoman','mosque','quiet'],
    'Bursa’s great mosque of 1399, twenty domes on twelve piers, with a fountain in the middle of the prayer hall and enormous calligraphy panels on the walls.'],
  'BUR-green-tomb': ['The Green Mosque & Tomb','BUR','tomb',40.1830,29.0870,6,['urban'],['couple','solo'],['ottoman','unesco','quiet','ceramics'],
    'Mehmed I’s tomb of 1421 and the mosque beside it, both lined in green and blue Iznik-era tile, on the hill above the city in a quiet garden.'],
  'BUR-uludag': ['Uludağ','BUR','mountain',40.0700,29.2200,7,['mountain','forest'],['family','friends','couple'],['ski','hike','cablecar','snow','viewpoint'],
    'The mountain above Bursa, two thousand five hundred and forty-three metres, with the longest cable car in the world up it and Turkey’s oldest ski resort on top.'],
  'BUR-cumalikizik': ['Cumalıkızık','BUR','village',40.1920,29.1820,6,['rural','mountain'],['couple','family','solo'],['unesco','ottoman','village','quiet','rural'],
    'A seven-hundred-year-old village on Uludağ’s lower slope with about two hundred and seventy original timber and mudbrick houses still standing and lived in.'],
  'BUR-iznik': ['İznik','BUR','town',40.4290,29.7190,7,['rural','water'],['couple','solo','family'],['byzantine','ceramics','lake','history','quiet'],
    'Nicaea, where the creed was written in 325, on a lake inside intact Roman walls, and the town whose kilns produced the tile in every Ottoman mosque.'],
  'BUR-mudanya': ['Mudanya & the Marmara shore','BUR','town',40.3760,28.8870,5,['water','rural'],['couple','solo','family'],['sea','seafood','quiet','sunset'],
    'The coast north of Bursa, with a restored Greek quarter on the water, fish restaurants on the quay and the sun going down across the sea towards Istanbul.'],
  'BUR-eskisehir': ['Eskişehir','BUR','city',39.7767,30.5206,6,['urban'],['family','couple','friends'],['modern','museum','night','crafts','food'],
    'A university city on a river that rebuilt itself into the most liveable town in Turkey, with gondolas on the canal, a glass museum and meerschaum carvers.'],

  /* ===== IZMIR & THE CENTRAL AEGEAN ===== */
  'IZM-ephesus': ['Ephesus','IZM','ruin',37.9397,27.3417,10,['rural'],['family','couple','solo'],['unesco','roman','greek','site','mosaic','crowds'],
    'The best-preserved classical city in the eastern Mediterranean: a marble street down to a two-storey library facade, a theatre for twenty-four thousand, and terrace houses with their floors intact.'],
  'IZM-izmir': ['İzmir','IZM','city',38.4237,27.1428,8,['urban','water'],['couple','solo','friends'],['food','seafood','meyhane','sea','sunset','bazaar'],
    'Smyrna, the third city, built round a long bay with a waterfront promenade the whole way, a bazaar quarter behind it and the most relaxed atmosphere in Turkey.'],
  'IZM-pergamon': ['Pergamon','IZM','ruin',39.1320,27.1840,8,['rural','mountain'],['couple','solo','family'],['unesco','greek','roman','site','cablecar','viewpoint'],
    'A Hellenistic capital on a three-hundred-metre acropolis with the steepest theatre in the ancient world cut into the side of it, reached now by cable car.'],
  'IZM-sirince': ['Şirince','IZM','village',37.9490,27.4360,6,['rural','mountain'],['couple','solo','family'],['village','wine','quiet','rural'],
    'A hillside Greek village above Ephesus, emptied in the 1923 exchange and resettled, with stone houses, fruit wine sold at every door and a view down the valley.'],
  'IZM-alacati': ['Alaçatı','IZM','town',38.2800,26.3750,7,['water','rural'],['couple','friends','family'],['sail','beach','food','wine','quiet','sea'],
    'A stone town on the Çeşme peninsula with the most reliable wind in the Aegean off the beach below it, which has made it the windsurfing centre of the country.'],
  'IZM-cesme': ['Çeşme','IZM','town',38.3230,26.3060,6,['water'],['family','couple','friends'],['beach','swim','spa','ferry','sea'],
    'The peninsula at the far west, with a Genoese castle on the harbour, thermal springs that run into the sea at Şifne and the ferry to Chios an hour away.'],
  'IZM-foca': ['Foça','IZM','town',38.6700,26.7560,6,['water'],['couple','family','solo'],['sea','seafood','quiet','swim','wildlife'],
    'Phocaea, the city that founded Marseille, now a quiet fishing town on two bays with monk seals on the islands offshore and almost no development.'],
  'IZM-sardis': ['Sardis','IZM','ruin',38.4880,28.0400,6,['rural'],['couple','solo'],['greek','roman','site','quiet','history'],
    'The Lydian capital where coinage was invented, with a reconstructed Roman gymnasium facade, the largest synagogue of the ancient world and a temple of Artemis in a field.'],
  'IZM-priene': ['Priene','IZM','ruin',37.6600,27.2980,6,['rural','mountain'],['couple','solo'],['greek','site','quiet','viewpoint','hike'],
    'A Hellenistic grid city on a terrace under a cliff, laid out by the man who planned Alexandria, and the clearest surviving example of how a Greek city was organised.'],
  'IZM-miletus': ['Miletus','IZM','ruin',37.5300,27.2770,5,['rural'],['couple','solo'],['greek','roman','site','quiet'],
    'The greatest Ionian city, which produced the first philosophers, now five kilometres inland because the Menderes silted its four harbours up completely.'],
  'IZM-didyma': ['Didyma','IZM','site',37.3850,27.2560,6,['rural','water'],['couple','solo','family'],['greek','site','quiet'],
    'An oracle temple of Apollo on a scale that was never finished: a hundred and twenty-two columns planned, three still standing to full height, and the rest on the ground.'],
  'IZM-teos': ['Teos','IZM','ruin',38.1770,26.7900,5,['rural','water'],['couple','solo'],['greek','site','quiet','swim','sea'],
    'An Ionian city on a headland between two bays, largely unexcavated, with a temple of Dionysus in an olive grove and nobody there on a weekday.'],
  'IZM-bergama-asklepion': ['The Asklepion','IZM','site',39.1180,27.1700,6,['rural'],['couple','solo','family'],['roman','site','history','quiet'],
    'The Roman medical centre below Pergamon where Galen trained, with a sacred spring, a tunnel for suggestion therapy and a theatre for the patients.'],
  'IZM-kusadasi': ['Kuşadası','IZM','town',37.8600,27.2600,5,['water','urban'],['family','friends','couple'],['beach','crowds','ferry','sea'],
    'The cruise port for Ephesus, heavily built and frankly not the reason to come, with the ferry to Samos and the Dilek peninsula beaches south of it.'],

  /* ===== BODRUM & THE SOUTHERN AEGEAN ===== */
  'BOD-bodrum': ['Bodrum','BOD','town',37.0344,27.4305,8,['water','urban'],['couple','friends','family'],['sail','sea','nightlife','seafood','castle','crowds'],
    'Halicarnassus, where the Mausoleum stood, now a white town around a crusader castle with the gulet fleet moored in front of it and a serious summer season.'],
  'BOD-bodrum-castle': ['Bodrum Castle','BOD','castle',37.0320,27.4290,7,['water','urban'],['family','couple','solo'],['museum','history','sea','viewpoint'],
    'Built by the Knights of St John from 1402, partly out of the Mausoleum, and now holding the best museum of underwater archaeology in the world.'],
  'BOD-gumusluk': ['Gümüşlük','BOD','village',37.0470,27.2340,6,['water'],['couple','family','solo'],['sea','seafood','sunset','quiet','swim'],
    'The far west of the peninsula, built over sunken Myndos with the ruins in the shallows, restaurants with their tables in the water and no building above two storeys.'],
  'BOD-datca': ['Datça & the peninsula','BOD','town',36.7250,27.6880,6,['water','rural'],['couple','solo','family'],['quiet','sea','swim','rural','sail'],
    'A long thin peninsula running west with almond groves, a single road, small bays off it and Knidos at the very end where two seas meet.'],
  'BOD-knidos': ['Knidos','BOD','ruin',36.6860,27.3740,6,['water','rural'],['couple','solo'],['greek','site','sea','quiet','sunset'],
    'A Greek city on the point where the Aegean meets the Mediterranean, with two harbours, a sundial theatre and the base where the first nude Aphrodite stood.'],
  'BOD-marmaris': ['Marmaris','BOD','town',36.8550,28.2740,6,['water','forest'],['family','friends','couple'],['sail','beach','nightlife','sea','crowds'],
    'A deep pine-ringed bay with a large marina, a crowded strip behind it, and the Bozburun and Hisarönü peninsulas either side which are the actual attraction.'],
  'BOD-bozburun': ['Bozburun','BOD','village',36.6880,28.0420,5,['water'],['couple','solo','friends'],['sail','quiet','sea','seafood','swim'],
    'A boatbuilding village on a sheltered gulf where most of the gulet fleet was made, with a working yard, a dozen restaurants and almost no hotels.'],
  'BOD-selimiye': ['Selimiye','BOD','village',36.7050,28.0890,5,['water'],['couple','solo'],['quiet','sea','swim','seafood','sunset'],
    'A single row of houses on a bay you reach down a long hill, with a castle on the headland, clear water off the jetty and nothing to do after dinner.'],
  'BOD-pamucak': ['Akyaka & the Azmak','BOD','village',37.0520,28.3290,5,['water','rural'],['couple','family','solo'],['swim','sail','quiet','birds','river'],
    'A village of distinctive local architecture at the head of the Gökova gulf, with a spring-fed river running clear through reeds into the sea and reliable afternoon wind.'],
  'BOD-gokova': ['The Gökova gulf','BOD','bay',36.8300,28.1500,7,['water'],['couple','friends','family'],['sail','boat','swim','quiet','sea'],
    'A sixty-kilometre gulf of pine-backed bays with no road to most of them, which is why the gulets work it and why it is the best week on the Turkish coast.'],
  'BOD-pedasa': ['Pedasa & the peninsula hills','BOD','site',37.0580,27.4650,4,['mountain','rural'],['solo','couple'],['hike','greek','quiet','viewpoint'],
    'A Carian hill settlement above Bodrum with walls, tombs and a two-hour walk up through scrub to it, and the whole peninsula laid out from the top.'],
  'BOD-turgutreis': ['Turgutreis','BOD','town',36.9930,27.2560,4,['water'],['family','couple','friends'],['beach','sunset','sea','swim'],
    'The second town on the peninsula, west-facing with a long sandy beach and the best sunsets in Bodrum, looking out at the Greek islands.'],

  /* ===== PAMUKKALE & THE INLAND AEGEAN ===== */
  'PAM-pamukkale': ['Pamukkale','PAM','terrace',37.9203,29.1206,9,['rural','mountain'],['family','couple','solo'],['unesco','spa','swim','viewpoint','crowds'],
    'A hillside of white travertine terraces built up by calcium-laden hot water over thousands of years, walked barefoot, with a Roman city on the plateau above.'],
  'PAM-hierapolis': ['Hierapolis','PAM','ruin',37.9270,29.1280,8,['rural'],['couple','solo','family'],['unesco','roman','site','spa','history'],
    'The Roman spa city on top of Pamukkale, with a theatre, the largest necropolis in Anatolia, and a thermal pool you swim in among fallen columns.'],
  'PAM-aphrodisias': ['Aphrodisias','PAM','ruin',37.7080,28.7250,8,['rural'],['couple','solo','family'],['unesco','roman','site','museum','quiet'],
    'A marble city with its own quarry next door, which is why so much survives: a stadium for thirty thousand, a temple, and a sculpture school whose work fills the museum.'],
  'PAM-laodicea': ['Laodicea','PAM','ruin',37.8360,29.1070,5,['rural'],['couple','solo'],['roman','site','quiet','church'],
    'One of the seven churches of Revelation, excavated since 2002, with a stadium, two theatres, a long colonnaded street and almost nobody looking at it.'],
  'PAM-denizli': ['Denizli','PAM','city',37.7765,29.0864,4,['urban'],['solo','couple'],['trains','food','bazaar'],
    'The working city below Pamukkale, a textile centre with a large covered bazaar, which is where you change buses and where the hotels are cheaper.'],
  'PAM-salda': ['Lake Salda','PAM','lake',37.5450,29.6800,7,['water','rural'],['couple','family','friends'],['lake','swim','quiet','beach'],
    'A deep crater lake with white magnesium beaches and turquoise water, geologically similar enough to a Martian crater that NASA has studied it.'],
  'PAM-afrodisias-museum': ['The Sebasteion','PAM','museum',37.7090,28.7240,6,['rural'],['couple','solo'],['roman','museum','mosaic','quiet'],
    'The relief panels from Aphrodisias’s imperial temple, reassembled in the site museum: sixty-odd carved scenes of emperors, gods and conquered peoples.'],
  'PAM-kaklik': ['Kaklık Cave','PAM','cave',37.8390,29.4280,4,['rural'],['family','couple','solo'],['cave','spa','quiet'],
    'A collapsed cave with travertine terraces forming inside it from the same mineral water as Pamukkale, which locals call the underground Pamukkale.'],

  /* ===== ANTALYA & THE LYCIAN COAST ===== */
  'ANT-antalya': ['Antalya','ANT','city',36.8841,30.7056,8,['urban','water'],['family','couple','friends'],['beach','museum','sea','food','ottoman','crowds'],
    'The coast’s capital, with a walled Roman and Ottoman old town on a cliff above a yacht harbour, a very good museum, and two mountain ranges behind it.'],
  'ANT-kaleici': ['Kaleiçi','ANT','quarter',36.8840,30.7050,7,['urban','water'],['couple','solo','family'],['ottoman','roman','quiet','night','sea'],
    'Antalya’s old town inside the Roman wall: lanes of restored Ottoman houses, Hadrian’s Gate at the top and a small harbour at the bottom of the cliff.'],
  'ANT-antalya-museum': ['Antalya Museum','ANT','museum',36.8880,30.6730,7,['urban'],['solo','couple','family'],['museum','roman','greek','history'],
    'The second-best archaeological collection in Turkey, built from the Lycian and Pamphylian cities along this coast, with the Perge sculpture gallery at its centre.'],
  'ANT-olympos': ['Olympos & Çıralı','ANT','ruin',36.3950,30.4750,8,['water','forest','mountain'],['couple','friends','family'],['greek','roman','beach','swim','turtles','quiet'],
    'A Lycian city overgrown in a wooded gorge running down to a pebble beach, with treehouse guesthouses up the valley and turtles nesting on the sand next door.'],
  'ANT-chimaera': ['The Chimaera','ANT','site',36.4190,30.4730,6,['mountain','forest'],['couple','friends','family'],['hike','night','history','viewpoint'],
    'Natural gas seeping out of the rock on a hillside above Çıralı and burning continuously, as it has for at least two and a half thousand years. Go after dark.'],
  'ANT-kas': ['Kaş','ANT','town',36.2020,29.6390,8,['water'],['couple','friends','solo'],['diving','sea','swim','quiet','food','sail'],
    'A town built down a steep hill to a small harbour, with a Lycian sarcophagus in the main street, the best diving in Turkey offshore and no package hotels.'],
  'ANT-kekova': ['Kekova & the sunken city','ANT','island',36.1830,29.8550,8,['water','island'],['couple','family','friends'],['boat','greek','swim','sea','quiet'],
    'A long island with a Lycian and Byzantine town half under the water on its north shore, visible from a boat, with Simena’s castle on the mainland opposite.'],
  'ANT-patara': ['Patara','ANT','beach',36.2660,29.3140,7,['water','rural'],['couple','family','solo'],['beach','turtles','greek','site','swim','quiet'],
    'Eighteen kilometres of dune-backed sand, closed at night because the loggerheads nest on it, with a Lycian city and the earliest known lighthouse behind the dunes.'],
  'ANT-saklikent': ['Saklıkent Gorge','ANT','canyon',36.5000,29.3920,6,['mountain','water'],['family','friends','couple'],['hike','canyon','swim','quiet'],
    'An eighteen-kilometre gorge in the Taurus, a few metres wide in places and three hundred deep, entered by wading up a cold river from a boardwalk.'],
  'ANT-oludeniz': ['Ölüdeniz','ANT','bay',36.5480,29.1130,8,['water'],['couple','family','friends'],['swim','beach','viewpoint','crowds','sea'],
    'The lagoon on every poster of Turkey: a sheltered blue inlet behind a sand spit under a nineteen-hundred-metre mountain, with paragliders coming off the top all day.'],
  'ANT-fethiye': ['Fethiye','ANT','town',36.6570,29.1240,7,['water','urban'],['family','couple','friends'],['sail','sea','market','seafood','greek'],
    'A working town on a large bay with Lycian rock tombs in the cliff above it, a Tuesday market, and the boats out to the twelve islands leaving from the harbour.'],
  'ANT-kayakoy': ['Kayaköy','ANT','village',36.5750,29.0890,6,['rural','mountain'],['couple','solo','family'],['greek','history','quiet','hike'],
    'A Greek town of about three hundred and fifty houses and two churches abandoned in the 1923 population exchange and left standing empty on the hillside ever since.'],
  'ANT-lycian-way': ['The Lycian Way','ANT','trail',36.4000,29.6000,8,['mountain','water','forest'],['solo','couple','friends'],['trail','hike','sea','quiet','camping'],
    'Five hundred and forty kilometres waymarked from Fethiye to Antalya along the coast and over the Taurus, Turkey’s first long-distance path and still its best.'],
  'ANT-termessos': ['Termessos','ANT','ruin',36.9820,30.4650,6,['mountain','forest'],['solo','couple'],['greek','site','hike','quiet','viewpoint'],
    'A Pisidian city at a thousand metres in a pine forest that Alexander decided not to besiege, with a theatre on a cliff edge and tombs scattered through the trees.'],
  'ANT-perge': ['Perge','ANT','ruin',36.9610,30.8540,7,['rural'],['family','couple','solo'],['roman','site','history','quiet'],
    'A Pamphylian city with a colonnaded street three hundred metres long, a water channel down the middle of it, a stadium and a Hellenistic gate with round towers.'],
  'ANT-aspendos': ['Aspendos','ANT','ruin',36.9390,31.1720,7,['rural'],['family','couple','solo'],['roman','site','history','festival'],
    'The best-preserved Roman theatre anywhere, seating seven thousand with the stage wall intact, still used for opera in the summer, plus an aqueduct across the valley.'],
  'ANT-side': ['Side','ANT','ruin',36.7670,31.3890,6,['water','rural'],['family','couple','friends'],['roman','site','beach','sunset','crowds'],
    'A Roman harbour town on a promontory with a temple of Apollo on the point, a large theatre, and a modern resort built in and around the ruins.'],
  'ANT-koprulu': ['Köprülü Canyon','ANT','canyon',37.1500,31.1800,6,['mountain','water','forest'],['family','friends','couple'],['canyon','river','hike','quiet'],
    'A fourteen-kilometre canyon in the Taurus with a Roman bridge over it, cold green water for rafting and a cypress forest that grows nowhere else.'],

  /* ===== ALANYA & THE EASTERN MEDITERRANEAN ===== */
  'ALY-alanya': ['Alanya','ALY','town',36.5440,31.9990,7,['water','urban'],['family','couple','friends'],['seljuk','castle','beach','sea','crowds'],
    'A Seljuk citadel on a headland between two long beaches, with a thirteenth-century dockyard and a red tower on the harbour, and a great deal built since 1990.'],
  'ALY-alanya-castle': ['Alanya Castle','ALY','castle',36.5290,31.9870,7,['water','mountain'],['couple','family','solo'],['seljuk','viewpoint','history','sea'],
    'Six and a half kilometres of thirteenth-century wall around a two-hundred-and-fifty-metre headland, with a hundred and forty towers and the whole coast from the top.'],
  'ALY-anamur': ['Anamur & Anemurium','ALY','ruin',36.0200,32.8000,6,['water','rural'],['couple','solo','family'],['roman','site','beach','turtles','quiet'],
    'A Roman city on the southernmost point of Anatolia with its streets, baths and a necropolis of two-storey tombs running down to a beach where turtles nest.'],
  'ALY-mamure': ['Mamure Castle','ALY','castle',36.0870,32.8030,5,['water'],['family','couple','solo'],['seljuk','sea','history','quiet'],
    'A Crusader and Seljuk fortress built directly on the beach east of Anamur, with thirty-nine towers, a moat and the sea coming up to the outer wall.'],
  'ALY-kizkalesi': ['Kızkalesi','ALY','castle',36.4630,34.1480,6,['water'],['family','couple','friends'],['byzantine','swim','sea','castle','beach'],
    'A Byzantine castle on an island two hundred metres offshore with a second on the beach opposite, and a sandy bay between them that you swim across.'],
  'ALY-tarsus': ['Tarsus','ALY','town',36.9170,34.8950,5,['urban','rural'],['solo','couple','family'],['roman','history','church','quiet'],
    'Where Paul was born and Cleopatra met Antony, now a working Çukurova town with a Roman road excavated in the middle of it and a waterfall at the edge.'],
  'ALY-adana': ['Adana','ALY','city',37.0000,35.3213,6,['urban','rural'],['solo','couple','friends'],['kebab','food','ottoman','bridge','hot'],
    'The fifth city, on the Seyhan in the middle of the cotton plain, with a Roman bridge still carrying traffic, the largest mosque in Turkey and the kebab that bears its name.'],
  'ALY-antakya': ['Antakya','ALY','city',36.2000,36.1600,7,['urban','rural'],['solo','couple','family'],['mosaic','roman','food','history','earthquake'],
    'Antioch, where the followers of Jesus were first called Christians, with the best Roman mosaic collection in the world and a city centre severely damaged in 2023.'],

  /* ===== CAPPADOCIA ===== */
  'CAP-goreme': ['Göreme','CAP','town',38.6431,34.8286,9,['rural','volcanic'],['couple','family','friends'],['unesco','rockcut','balloon','hike','crowds','viewpoint'],
    'The centre of Cappadocia, a village of rock-cut houses and hotels in a bowl of tuff cones, with the open-air museum up the road and the balloons overhead at dawn.'],
  'CAP-goreme-museum': ['The Göreme Open Air Museum','CAP','site',38.6460,34.8450,8,['volcanic'],['family','couple','solo'],['unesco','rockcut','church','history','crowds'],
    'Ten rock-cut churches and a refectory monastery in one valley, with eleventh-century frescoes, of which the Dark Church is the best preserved and costs extra.'],
  'CAP-balloons': ['The balloons','CAP','viewpoint',38.6500,34.8300,9,['volcanic','rural'],['couple','family','friends'],['balloon','sunrise','viewpoint','crowds'],
    'Up to a hundred and fifty balloons on a clear morning, launching before sunrise from the valleys, which is both the thing everyone comes for and genuinely worth it.'],
  'CAP-ihlara': ['The Ihlara Valley','CAP','valley',38.2490,34.3080,7,['canyon','water','volcanic'],['couple','family','solo'],['hike','rockcut','church','quiet','river'],
    'A fourteen-kilometre gorge a hundred metres deep with a river at the bottom, poplars along it and about sixty rock-cut churches in the walls above the path.'],
  'CAP-derinkuyu': ['Derinkuyu','CAP','underground',38.3730,34.7340,8,['volcanic'],['family','couple','solo'],['unesco','rockcut','history','cave','crowds'],
    'An underground city eighty-five metres deep on eight levels, with stables, chapels, a school and ventilation shafts, which held perhaps twenty thousand people.'],
  'CAP-kaymakli': ['Kaymaklı','CAP','underground',38.4620,34.5970,6,['volcanic'],['family','couple','solo'],['rockcut','cave','history'],
    'The other large underground city, shallower than Derinkuyu but wider, with four levels open and tunnels low enough that you go through most of it bent over.'],
  'CAP-uchisar': ['Uçhisar Castle','CAP','castle',38.6300,34.8060,7,['volcanic'],['couple','family','solo'],['rockcut','viewpoint','sunset','history'],
    'The highest point in Cappadocia, a tuff outcrop honeycombed with rooms and tunnels, with the whole region and the volcano Erciyes from the top.'],
  'CAP-rose-valley': ['The Rose & Red Valleys','CAP','valley',38.6650,34.8600,8,['volcanic','rural'],['couple','friends','solo'],['hike','rockcut','sunset','quiet','church'],
    'Pink and orange tuff between Göreme and Çavuşin, with hidden churches in the sides of it and a path through that is the best two-hour walk in Cappadocia.'],
  'CAP-devrent': ['Devrent & Paşabağ','CAP','valley',38.6700,34.8900,6,['volcanic'],['family','couple','solo'],['rockcut','volcanic','quiet'],
    'Two valleys north of Göreme: one of bare eroded shapes with no buildings at all, the other of tall capped fairy chimneys with a hermitage cut into one of them.'],
  'CAP-avanos': ['Avanos','CAP','town',38.7150,34.8470,6,['rural','water'],['family','couple','solo'],['ceramics','crafts','river','quiet'],
    'A pottery town on the Kızılırmak, working the red clay from the river since the Hittites, with wheels you can sit at and a hair museum that is exactly what it sounds like.'],
  'CAP-soganli': ['Soğanlı','CAP','valley',38.3020,34.8480,5,['volcanic','rural'],['couple','solo'],['rockcut','church','quiet','hike'],
    'Two valleys an hour south of Göreme with about a dozen rock-cut churches, a few houses, a single restaurant, and essentially nobody there.'],
  'CAP-kayseri': ['Kayseri','CAP','city',38.7312,35.4787,6,['urban','mountain'],['solo','couple','family'],['seljuk','food','bazaar','ski','sweets'],
    'The industrial city under Mount Erciyes, with a Seljuk citadel in the middle, a covered bazaar, a ski resort on the volcano and the best pastırma in Turkey.'],
  'CAP-erciyes': ['Mount Erciyes','CAP','mountain',38.5330,35.4500,6,['mountain','volcanic'],['friends','couple','solo'],['ski','snow','climb','viewpoint'],
    'The volcano above Kayseri, three thousand eight hundred and sixty-four metres, with the biggest ski area in central Anatolia and a long walk to the summit in summer.'],
  'CAP-hacibektas': ['Hacıbektaş','CAP','tomb',38.9400,34.5600,5,['rural'],['solo','couple'],['sufi','history','quiet','museum'],
    'The shrine and former monastery of Hacı Bektaş Veli, founder of the order the Janissaries belonged to, and the centre of Alevi religious life in Turkey.'],

  /* ===== ANKARA & CENTRAL ANATOLIA ===== */
  'ANK-anatolian-civilisations': ['The Museum of Anatolian Civilisations','ANK','museum',39.9380,32.8640,9,['urban'],['solo','couple','family'],['museum','hittite','neolithic','history'],
    'The best museum in Turkey, in a restored Ottoman bedesten, running from Çatalhöyük through the Hittites to Phrygia, with the Hattusa and Alacahöyük material at its centre.'],
  'ANK-ankara': ['Ankara','ANK','city',39.9334,32.8597,7,['urban','rural'],['solo','couple','family'],['museum','modern','food','history'],
    'The capital since 1923, a planned city on the plateau with a Roman temple and a citadel in the middle of it and the whole machinery of the republic built around.'],
  'ANK-anitkabir': ['Anıtkabir','ANK','memorial',39.9250,32.8370,7,['urban'],['family','solo','couple'],['memorial','modern','history','museum'],
    'Atatürk’s mausoleum on a hill above the city, a colonnaded hall at the top of a long lion-flanked avenue, with a changing of the guard and a museum underneath.'],
  'ANK-hattusa': ['Hattusa','ANK','ruin',40.0200,34.6150,8,['rural'],['couple','solo','family'],['unesco','hittite','site','history','quiet'],
    'The Hittite capital, six kilometres of wall round a rocky site at a thousand metres, with lion and sphinx gates, a tunnel under the rampart and the royal archive.'],
  'ANK-yazilikaya': ['Yazılıkaya','ANK','site',40.0220,34.6350,7,['rural'],['couple','solo'],['hittite','rockcut','site','quiet'],
    'The Hittite rock sanctuary two kilometres from Hattusa: two open chambers with sixty-odd gods carved in procession on the walls, which is the entire pantheon in one place.'],
  'ANK-alacahoyuk': ['Alacahöyük','ANK','site',40.2290,34.6950,5,['rural'],['solo','couple'],['hittite','site','museum','quiet'],
    'A mound occupied from the fourth millennium BC, which produced the bronze standards and sun discs that are now the symbol of Ankara and the museum’s best objects.'],
  'ANK-tuz-golu': ['Lake Tuz','ANK','lake',38.7500,33.3800,6,['rural','water'],['couple','family','friends'],['lake','quiet','sunset','birds'],
    'The second largest lake in Turkey and one of the saltiest in the world, a few centimetres deep in summer and mostly a white crust you can walk out onto.'],
  'ANK-safranbolu-road': ['Gordion','ANK','site',39.6520,31.9930,5,['rural'],['couple','solo'],['site','history','quiet','unesco'],
    'The Phrygian capital where Midas ruled, with a burial mound you walk inside to a wooden chamber of about 740 BC, the oldest standing wooden building anywhere.'],
  'ANK-beypazari': ['Beypazarı','ANK','town',40.1670,31.9200,5,['rural','urban'],['family','couple','solo'],['ottoman','food','crafts','quiet'],
    'An Ottoman town of restored timber houses on a hillside an hour west of Ankara, known for silver filigree, carrots and a very large baklava made with forty layers.'],
  'ANK-kizilcahamam': ['Kızılcahamam','ANK','spring',40.4700,32.6500,4,['forest','mountain'],['couple','family','solo'],['spa','forest','quiet'],
    'A thermal town in pine forest north of Ankara, which is where the capital goes at a weekend to sit in hot water and walk in the trees.'],

  /* ===== KONYA & THE LYCAONIAN PLAIN ===== */
  'KON-konya': ['Konya','KON','city',37.8716,32.4846,7,['urban','rural'],['solo','couple','family'],['seljuk','sufi','food','history','quiet'],
    'The Seljuk capital and the most conservative large city in Turkey, built on flat irrigated plain, with Rumi’s tomb at the centre of it and a serious civic dignity.'],
  'KON-mevlana': ['The Mevlâna Museum','KON','tomb',37.8710,32.5040,8,['urban'],['solo','couple','family'],['sufi','seljuk','history','museum'],
    'Rumi’s tomb under a fluted turquoise dome, in the lodge of the order his son founded, with the dervish cells, the instruments and his own manuscripts around it.'],
  'KON-ince-minare': ['İnce Minare & the Seljuk museums','KON','museum',37.8740,32.4920,6,['urban'],['solo','couple'],['seljuk','museum','quiet'],
    'A thirteenth-century medrese with an extraordinary carved portal, holding the Seljuk stone and woodwork collection, beside the Karatay tile museum in another medrese.'],
  'KON-catalhoyuk': ['Çatalhöyük','KON','site',37.6670,32.8280,7,['rural'],['solo','couple'],['unesco','neolithic','site','history','quiet'],
    'A neolithic town of nine thousand years ago with no streets, entered through the roofs, where people buried their dead under the floors and painted the walls.'],
  'KON-beysehir': ['Lake Beyşehir','KON','lake',37.7000,31.6000,5,['water','mountain'],['couple','family','solo'],['lake','birds','quiet','seljuk'],
    'The largest freshwater lake in Turkey, ringed by mountains, with a Seljuk mosque on the shore whose roof is held up on forty-two wooden columns.'],
  'KON-sille': ['Sille','KON','village',37.9250,32.4340,5,['rural'],['couple','solo','family'],['byzantine','church','quiet','village'],
    'A Greek village eight kilometres from Konya where Turkish was written in Greek letters, with a Byzantine church of 327 and rock-cut chapels in the gorge above.'],
  'KON-kizildag': ['The Taşkent highlands','KON','plateau',37.0500,32.5000,4,['mountain','rural'],['solo','couple'],['nomad','quiet','rural','hike'],
    'The Taurus edge south of Konya: summer pasture, cedar forest, yayla villages that empty in October, and a road over the top to the coast at Alanya.'],

  /* ===== THE WESTERN BLACK SEA ===== */
  'BLK-safranbolu': ['Safranbolu','BLK','town',41.2560,32.6810,8,['rural','forest'],['couple','family','solo'],['unesco','ottoman','village','quiet','crafts'],
    'A complete Ottoman market town of about eight hundred protected timber houses in a wooded valley, with the bazaar, the hamam and the caravanserai all still there.'],
  'BLK-amasra': ['Amasra','BLK','town',41.7470,32.3870,6,['water','urban'],['couple','family','solo'],['sea','seafood','byzantine','quiet','sunset'],
    'A Byzantine and Genoese town on a double-bayed headland with a causeway to an island, a Roman bridge and the best seafood on the Black Sea coast.'],
  'BLK-kure': ['The Küre Mountains','BLK','park',41.6500,33.5000,5,['forest','mountain','canyon'],['solo','couple','friends'],['hike','forest','canyon','quiet','cave'],
    'A national park of beech and fir with the Valla canyon cut twelve hundred metres deep through it, one of the hardest and least visited walks in the country.'],
  'BLK-sinop': ['Sinop','BLK','town',42.0270,35.1510,5,['water','urban'],['couple','solo','family'],['sea','seafood','history','quiet','castle'],
    'The northernmost point of Turkey on a narrow peninsula, where Diogenes was born, with a fortress, a prison that is now a museum and no tourism to speak of.'],
  'BLK-kastamonu': ['Kastamonu','BLK','town',41.3770,33.7750,4,['urban','forest'],['solo','couple'],['ottoman','quiet','food','castle'],
    'An inland provincial town under a castle, with Ottoman mansions, a Seljuk mosque and the kind of main square where nothing has changed in forty years.'],
  'BLK-yedigoller': ['Yedigöller','BLK','park',40.9400,31.7500,6,['forest','water'],['couple','family','solo'],['forest','lake','quiet','camping'],
    'Seven lakes formed by landslides in a beech and oak forest, which turns completely in the last week of October and is the best autumn colour in Turkey.'],
  'BLK-zonguldak': ['The Zonguldak coal coast','BLK','town',41.4560,31.7980,3,['urban','water'],['solo'],['history','sea','quiet'],
    'The coal basin that industrialised the republic, a working port with pit heads in the hills behind it, and a stretch of coast road almost nobody drives.'],

  /* ===== TRABZON & THE EASTERN BLACK SEA ===== */
  'TRZ-sumela': ['Sumela Monastery','TRZ','monastery',40.6900,39.6580,9,['mountain','forest'],['couple','family','solo'],['byzantine','church','viewpoint','rockcut','crowds'],
    'A Greek Orthodox monastery built onto a cliff three hundred metres above a forested gorge in the fourth century, abandoned in 1923, with frescoes on the rock face.'],
  'TRZ-trabzon': ['Trabzon','TRZ','city',41.0015,39.7178,6,['urban','water'],['solo','couple','family'],['byzantine','sea','food','church','history'],
    'The Black Sea’s main city and the last Byzantine capital to fall, in 1461, with its own Hagia Sophia on the shore and the Pontic mountains straight up behind it.'],
  'TRZ-uzungol': ['Uzungöl','TRZ','lake',40.6200,40.2900,6,['mountain','forest','water'],['family','couple','friends'],['lake','mountain','quiet','crowds','viewpoint'],
    'A lake in a steep forested valley at a thousand metres with a mosque reflected in it, which was a Greek village and is now very heavily built and very popular.'],
  'TRZ-ayder': ['Ayder','TRZ','yayla',40.9500,41.0900,6,['mountain','forest'],['couple','family','friends'],['spa','hike','yayla','snow','quiet'],
    'A summer pasture village at fourteen hundred metres in the Kaçkar foothills, with hot springs, wooden chalets, and cloud coming up the valley most afternoons.'],
  'TRZ-rize': ['Rize & the tea hills','TRZ','plantation',41.0210,40.5170,6,['rural','mountain','water'],['couple','solo','family'],['tea','rural','quiet','sea'],
    'The province that grows all of Turkey’s tea, terraces running from the waterline to seven hundred metres, with a plantation above the town you can walk through.'],
  'TRZ-pokut': ['Pokut & Gito','TRZ','yayla',40.8300,40.9000,6,['mountain','forest'],['couple','solo','friends'],['yayla','viewpoint','hike','quiet','camping'],
    'Two highland pasture settlements of timber houses on spurs above the cloud at about two thousand metres, reached by a rough road, and the best view in the Pontics.'],
  'TRZ-zilkale': ['Zil Kale','TRZ','castle',40.9000,41.0200,5,['mountain','forest'],['couple','solo'],['byzantine','castle','viewpoint','quiet'],
    'A medieval castle on a crag in the middle of the Fırtına valley, with forest on all sides, the river below and nothing else for several kilometres.'],
  'TRZ-firtina': ['The Fırtına valley','TRZ','river',40.9200,41.0500,6,['mountain','forest','water'],['couple','friends','solo'],['river','hike','quiet','forest'],
    'A long green valley running up from the sea with Ottoman arched stone bridges across it, cold white water underneath, and tea and chestnut on both sides.'],
  'TRZ-hagia-sophia-trabzon': ['Trabzon Hagia Sophia','TRZ','church',40.9960,39.7000,5,['urban','water'],['couple','solo'],['byzantine','church','mosaic','quiet'],
    'A thirteenth-century Byzantine church on the shore west of the centre with its frescoes and floor mosaics intact, converted back to a mosque in 2013.'],

  /* ===== THE KAÇKAR & THE NORTHEAST ===== */
  'KAC-kackar': ['The Kaçkar range','KAC','mountain',40.8400,41.1600,7,['mountain'],['friends','solo','couple'],['hike','climb','snow','quiet','camping','flowers'],
    'A granite range running parallel to the Black Sea coast to three thousand nine hundred and thirty-seven metres, with glacial lakes, high pasture and no roads over it.'],
  'KAC-yusufeli': ['Yusufeli & the Barhal valley','KAC','valley',40.8200,41.5400,5,['mountain','water'],['solo','couple','friends'],['hike','river','quiet','rural','church'],
    'The southern approach to the Kaçkar, with a Georgian church of about 1000 used as a mosque at Barhal and a valley road that the new dam has partly drowned.'],
  'KAC-ishan': ['The Georgian churches','KAC','church',40.8700,41.8300,6,['mountain','rural'],['solo','couple'],['church','history','quiet','rockcut'],
    'A dozen tenth- and eleventh-century Georgian churches scattered through the Tortum and Oltu valleys, mostly unroofed, mostly empty, and all of them worth the drive.'],
  'KAC-tortum': ['Tortum Falls','KAC','falls',40.6800,41.6800,5,['mountain','water'],['family','couple','solo'],['waterfall','quiet','lake','viewpoint'],
    'A forty-eight-metre fall out of a landslide-dammed lake, at full volume in May and June and reduced to a trickle by late summer when the water is held for power.'],
  'KAC-erzurum': ['Erzurum','KAC','city',39.9000,41.2700,6,['urban','rural','mountain'],['solo','couple','family'],['seljuk','ski','snow','food','history'],
    'A city at nineteen hundred metres with serious winters, a cluster of Seljuk buildings including a twin-minaret medrese, and a ski resort on the mountain above.'],
  'KAC-ani': ['Ani','KAC','ruin',40.5070,43.5720,8,['rural'],['solo','couple'],['unesco','site','history','quiet','border','church'],
    'A medieval Armenian capital of a hundred thousand people on a plateau above a gorge that is now the Armenian border, abandoned after 1319 and standing almost empty.'],
  'KAC-kars': ['Kars','KAC','town',40.6080,43.0970,5,['rural','urban'],['solo','couple'],['history','food','trains','snow','quiet'],
    'A Russian-planned grid town at seventeen hundred metres near the Armenian border, the base for Ani, with its own cheese, honey and a long cold winter.'],

  /* ===== VAN & THE SOUTHEAST ===== */
  'VAN-van': ['Van','VAN','city',38.5012,43.4089,6,['urban','water'],['solo','couple','family'],['lake','food','history','earthquake'],
    'A city on the east shore of the lake at seventeen hundred metres, rebuilt after the 2011 earthquake, known across Turkey for its breakfast and its cats.'],
  'VAN-van-lake': ['Lake Van','VAN','lake',38.6000,42.9000,8,['water','mountain'],['couple','family','solo'],['lake','swim','birds','quiet','sunset'],
    'The largest lake in Turkey and the largest soda lake in the world, three times saltier than the sea, at seventeen hundred metres with volcanoes on two sides.'],
  'VAN-akdamar': ['Akdamar Island','VAN','church',38.3400,43.0400,8,['island','water'],['couple','solo','family'],['church','history','ferry','quiet','island'],
    'A tenth-century Armenian church on a small island in the lake, with the whole of Genesis carved in relief round the outside of it, reached by ferry in twenty minutes.'],
  'VAN-van-castle': ['Van Castle','VAN','castle',38.5080,43.3390,6,['water','urban'],['couple','solo','family'],['history','viewpoint','sunset','quiet'],
    'A rock citadel above the lake with Urartian cuneiform cut into the cliff, a nearly three-thousand-year-old royal tomb inside it, and the ruins of old Van below.'],
  'VAN-hosap': ['Hoşap Castle','VAN','castle',38.1600,43.8200,5,['mountain','rural'],['couple','solo'],['castle','history','quiet'],
    'A seventeenth-century Kurdish fortress on a crag above a village an hour southeast of Van, with a decorated gate and very little else for miles around.'],
  'VAN-ararat': ['Mount Ararat','VAN','mountain',39.7020,44.2980,7,['mountain'],['friends','solo','couple'],['climb','snow','viewpoint','border','quiet'],
    'Turkey’s highest mountain at five thousand one hundred and thirty-seven metres, a glaciated volcano standing alone above the Iğdır plain, climbed with a permit and a guide.'],
  'VAN-nemrut-crater': ['Nemrut Crater','VAN','crater',38.6400,42.2300,6,['mountain','volcanic','water'],['couple','solo','friends'],['crater','volcanic','lake','hike','quiet'],
    'A seven-kilometre caldera above the west end of Lake Van with a cold lake and a hot lake inside it, and a road to the rim that is open from June to October.'],
  'VAN-dogubayazit': ['Doğubayazıt & İshak Paşa','VAN','palace',39.5300,44.1200,6,['rural','mountain'],['couple','solo','family'],['ottoman','palace','viewpoint','quiet'],
    'A Kurdish palace of 1784 on a ridge under Ararat, mixing Ottoman, Persian, Seljuk and Armenian work, and one of the most striking buildings in eastern Turkey.'],
  'VAN-hakkari-road': ['The Cilo mountains','VAN','mountain',37.4000,43.9000,4,['mountain'],['solo','friends'],['climb','snow','quiet','border','hike'],
    'A glaciated range on the Iraqi border to four thousand one hundred and thirty-five metres, spectacular, remote, and subject to current security advice.'],

  /* ===== ŞANLIURFA & THE EUPHRATES ===== */
  'SNL-gobeklitepe': ['Göbeklitepe','SNL','site',37.2231,38.9224,9,['rural'],['couple','solo','family'],['unesco','neolithic','site','history','hot'],
    'Carved stone circles built eleven and a half thousand years ago by people who had not yet started farming, which is seven thousand years before Stonehenge.'],
  'SNL-sanliurfa': ['Şanlıurfa','SNL','city',37.1591,38.7969,7,['urban','rural'],['solo','couple','family'],['bazaar','food','history','hot','kebab'],
    'A pilgrimage city on the edge of the Syrian desert, with a carp pool where Abraham is said to have been born, a covered bazaar and forty-five degrees in July.'],
  'SNL-balikligol': ['Balıklıgöl','SNL','site',37.1500,38.7900,7,['urban'],['family','couple','solo'],['history','quiet','hot'],
    'Two pools of sacred carp below the citadel where Abraham was thrown from the walls, with mosques and a garden around them and families there all evening.'],
  'SNL-mardin': ['Mardin','SNL','town',37.3120,40.7350,8,['urban','rural'],['couple','solo','family'],['ottoman','quiet','viewpoint','food','church'],
    'A town of honey-coloured stone stacked up a ridge above the Mesopotamian plain, with Syriac monasteries around it and a view that runs sixty kilometres south.'],
  'SNL-deyrulzafaran': ['Deyrulzafaran','SNL','monastery',37.2960,40.8100,6,['rural'],['couple','solo'],['church','history','quiet'],
    'A Syriac Orthodox monastery of 493 outside Mardin, still occupied, built over a temple, with services in Aramaic and a crypt of patriarchs’ tombs.'],
  'SNL-zeugma': ['The Zeugma Mosaic Museum','SNL','museum',37.0620,37.3830,8,['urban'],['solo','couple','family'],['mosaic','roman','museum','history'],
    'In Gaziantep: the mosaics rescued from a Roman city before a reservoir covered it in 2000, which makes this the largest mosaic museum in the world.'],
  'SNL-gaziantep': ['Gaziantep','SNL','city',37.0660,37.3780,7,['urban','rural'],['solo','couple','family'],['food','sweets','bazaar','kebab','museum'],
    'The best food city in Turkey by common consent, with a copper bazaar, a citadel, and baklava made with the local pistachios that is a reason to come on its own.'],
  'SNL-halfeti': ['Halfeti','SNL','town',37.2470,37.8650,5,['water','rural'],['couple','family','solo'],['boat','lake','quiet','sunset'],
    'A half-drowned town on the Euphrates where the Birecik dam flooded the lower streets, so you take a boat out over the rooftops and the minaret standing in the water.'],
};

/* ---------- the registry contract ---------- */
const TR_PLACE_IDS = Object.keys(TR_PLACES).sort((a, b) => {
  const pa = TR_PLACES[a], pb = TR_PLACES[b];
  return (pb[5] - pa[5]) || pa[0].localeCompare(pb[0]);
});

function trPlaceGet(id){
  const p = TR_PLACES[id];
  return p ? { id: id, name: p[0], abbr: p[1], kind: p[2], lat: p[3], lon: p[4],
               prom: p[5], land: p[6], who: p[7], flags: p[8], blurb: p[9],
               country: 'TR' } : null;
}

function trRegionName(code){ return (TR_REGIONS[code] || [])[0] || code; }
function trKindLabel(k){ return TR_KIND[k] || k; }

function trRegionPlaces(code){
  return TR_PLACE_IDS.filter(id => TR_PLACES[id][1] === code);
}

function trKmApart(a, b){
  if (!a || !b) return null;
  const R = 6371, rad = Math.PI / 180;
  const dLat = (b.lat - a.lat) * rad, dLon = (b.lon - a.lon) * rad;
  const s = Math.sin(dLat / 2) ** 2
          + Math.cos(a.lat * rad) * Math.cos(b.lat * rad) * Math.sin(dLon / 2) ** 2;
  return 2 * R * Math.asin(Math.sqrt(s));
}

/* ---------- altitude ----------

   Almost every visitor underestimates this. The central plateau
   sits at about a thousand metres, Erzurum at nineteen hundred and
   Van at seventeen, which means a July evening in Cappadocia is
   pleasant and a January morning there is well below freezing
   while the coast is at fifteen degrees. Anything over about
   twelve hundred metres is treated as highland for the advice the
   live panel gives.                                              */
const TR_ELEV = {
  IST: 40,   THR: 60,   BUR: 150,  IZM: 30,   BOD: 20,   PAM: 350,
  ANT: 30,   ALY: 20,   CAP: 1100, ANK: 900,  KON: 1030, BLK: 300,
  TRZ: 200,  KAC: 1600, VAN: 1700, SNL: 500
};

function trElevation(p){
  if (!p) return 0;
  /* a handful of places sit far above their region's figure */
  const own = {
    'BUR-uludag': 2300, 'CAP-erciyes': 2200, 'KAC-kackar': 2500,
    'VAN-ararat': 2000, 'VAN-nemrut-crater': 2200, 'VAN-hakkari-road': 2000,
    'ANT-termessos': 1000, 'KON-kizildag': 1600, 'TRZ-pokut': 1900,
    'TRZ-ayder': 1350, 'TRZ-uzungol': 1100, 'KAC-erzurum': 1900,
    'KAC-kars': 1750, 'KAC-ani': 1450
  };
  if (own[p.id]) return own[p.id];
  return TR_ELEV[p.abbr] || 0;
}

function trIsHighland(p){ return trElevation(p) >= 1200; }

/* ---------- which sea ----------

   Turkey has four, and they behave differently. The Mediterranean
   is warm enough to swim in from May to November; the Aegean is a
   degree or two cooler and windier, which is why it is sailed
   rather than lain beside; the Marmara is enclosed, shallow and
   not clean near Istanbul; and the Black Sea is cold, rough and
   has no tide worth the name, with a current that runs west.     */
const TR_SEA = {
  IST: 'the Marmara and the Bosphorus',
  THR: 'the Aegean and the Dardanelles',
  BUR: 'the Sea of Marmara',
  IZM: 'the Aegean',
  BOD: 'the Aegean',
  ANT: 'the Mediterranean',
  ALY: 'the Mediterranean',
  BLK: 'the Black Sea',
  TRZ: 'the Black Sea'
};

function trIsCoastal(p){
  if (!p) return false;
  if (!TR_SEA[p.abbr]) return false;
  const inland = { 'BUR-eskisehir':1, 'BUR-iznik':1, 'BUR-uludag':1,
    'BUR-cumalikizik':1, 'BUR-bursa':1, 'BUR-ulu-cami':1, 'BUR-green-tomb':1,
    'IZM-sardis':1, 'IZM-pergamon':1, 'IZM-sirince':1, 'IZM-bergama-asklepion':1,
    'ANT-termessos':1, 'ANT-saklikent':1, 'ANT-koprulu':1, 'ANT-perge':1,
    'ANT-aspendos':1, 'ANT-kayakoy':1, 'ALY-tarsus':1, 'ALY-adana':1,
    'ALY-antakya':1, 'BLK-safranbolu':1, 'BLK-kure':1, 'BLK-kastamonu':1,
    'BLK-yedigoller':1, 'TRZ-sumela':1, 'TRZ-uzungol':1, 'TRZ-ayder':1,
    'TRZ-pokut':1, 'TRZ-zilkale':1, 'TRZ-firtina':1, 'THR-tekirdag':0 };
  if (inland[p.id]) return false;
  const water = ['water','island'];
  return (p.land || []).some(l => water.indexOf(l) !== -1)
      || ['beach','bay','cape','harbour','island','strait'].indexOf(p.kind) !== -1;
}

function trSeaOf(p){ return (p && TR_SEA[p.abbr]) || null; }

/* The Black Sea is the one where the water is genuinely cold and
   the swell is genuinely a problem, which changes the advice. */
function trIsBlackSea(p){ return !!p && (p.abbr === 'BLK' || p.abbr === 'TRZ'); }

/* ---------- serious summer heat ----------

   In the southeast the afternoon is not usable from late June to
   early September. Forty-five degrees in Şanlıurfa is an ordinary
   July day, Göbeklitepe has no shade at all, and the sensible
   pattern is to be out before ten and after five.                */
function trIsHot(p){
  if (!p) return false;
  return p.abbr === 'SNL' || p.abbr === 'ALY' || p.abbr === 'VAN'
      || (p.flags || []).indexOf('hot') !== -1;
}

/* ---------- snow ----------

   The eastern plateau closes. Passes shut, village roads go
   unploughed for days, and some of the Georgian churches and the
   Nemrut crater road are unreachable from November to May.       */
function trIsSnowy(p){
  if (!p) return false;
  return trElevation(p) >= 1400
      || (p.flags || []).indexOf('snow') !== -1
      || (p.flags || []).indexOf('ski') !== -1;
}

/* ---------- ballooning ----------

   Flights are cancelled for wind more often than visitors expect,
   roughly one morning in five over a year, and the whole fleet is
   grounded at once when they are. Two spare mornings is the
   sensible allowance.                                            */
function trIsBalloon(p){
  if (!p) return false;
  return p.abbr === 'CAP' && (p.flags || []).indexOf('balloon') !== -1;
}

/* ---------- working mosques ----------

   Closed to visitors during the five prayers and for about half an
   hour after the Friday sermon, and the dress rules are real:
   shoulders and knees covered for everyone, hair covered for
   women, shoes off at the door.                                   */
function trIsMosque(p){
  if (!p) return false;
  return p.kind === 'mosque' || p.kind === 'tomb'
      || (p.flags || []).indexOf('mosque') !== -1;
}

/* ---------- open archaeological sites ----------

   No shade, closing times that move with the season, and in
   several cases a long walk from the gate to anything. The hour
   after opening is both cooler and emptier.                       */
function trIsOpenSite(p){
  if (!p) return false;
  return ['ruin','site','walls','castle','terrace'].indexOf(p.kind) !== -1;
}

/* ---------- near a border ----------

   Ani sits on the Armenian line, Akdamar and Hoşap are close to
   Iran, the Cilo range is on the Iraqi border and Antakya is on
   the Syrian one. None of this makes them unvisitable; it makes
   checking the current advice part of planning.                   */
function trIsBorderZone(p){
  if (!p) return false;
  return (p.flags || []).indexOf('border') !== -1
      || p.abbr === 'VAN' || p.id === 'KAC-ani' || p.id === 'ALY-antakya';
}

/* The shared place-page layout asks every country the same
   question under the same name, so this is the alias it looks
   for. trIsCoastal is the implementation; this is the contract. */
function trMaybeCoastal(p){ return trIsCoastal(p); }
