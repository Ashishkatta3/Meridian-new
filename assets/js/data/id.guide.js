/* ===========================================================
   INDONESIA — the written guide

   One entry per place in id.places.js, in the same shape as every
   other country in the atlas:

     intro   three paragraphs. What the place is, why it is the way
             it is, and the thing a reader would want to be told
             before deciding whether to go.
     see     six things to do, each with a line saying what it
             actually involves rather than how nice it is.
     when    which months, and why, which in this country means
             which monsoon the region is on rather than a national
             dry season, because the national rule is wrong for
             Sumatra and backwards in Maluku.
     stay    how long it is worth.
     move    how to get there and get around once you are, which
             across seventeen thousand islands is most of the
             planning.
     eat     what to eat, named, and where.

   House style, the same as the rest of the atlas: no em dashes,
   and none of the words that make travel writing sound like
   travel writing. Deliberately avoided: "nestled", "boasts",
   "hidden gem", "must-visit", and the construction where every
   sentence opens with a participle.

   ID_WIKI below is the photograph override list: the places whose
   name is not what the article is filed under. The usual reason
   is that the atlas carries the Indonesian compound and Wikipedia
   files the English, or the other way round.
   =========================================================== */

const ID_WIKI = {
  /* Only the places whose article is not filed under the name this
     atlas uses. Where the atlas name is already the article title
     (Borobudur, Prambanan, Ubud and most of the rest) the generic
     resolver finds it and no override is needed. */

  /* Java */
  'JKT-national-museum':   'National Museum of Indonesia',
  'JKT-kota-tua':          'Kota Tua Jakarta',
  'JKT-glodok':            'Glodok',
  'JKT-istiqlal':          'Istiqlal Mosque',
  'JKT-monas':             'National Monument (Indonesia)',
  'JKT-menteng':           'Menteng',
  'JKT-sunda-kelapa':      'Sunda Kelapa',
  'JKT-taman-mini':        'Taman Mini Indonesia Indah',
  'JKT-thousand-islands':  'Thousand Islands (Indonesia)',
  'JKT-ancol':             'Ancol Dreamland',
  'JKT-jalan-jaksa':       'Jalan Jaksa',
  'JKT-ragunan':           'Setu Babakan',

  'BAN-krakatoa':          'Anak Krakatoa',
  'BAN-ujung-kulon':       'Ujung Kulon National Park',
  'BAN-panaitan':          'Panaitan',
  'BAN-banten-lama':       'Banten (town)',
  'BAN-baduy':             'Kanekes people',
  'BAN-carita':            'Carita, Pandeglang',
  'BAN-sawarna':           'Sawarna',

  'WJV-bandung':           'Bandung',
  'WJV-kawah-putih':       'Kawah Putih',
  'WJV-tangkuban-perahu':  'Tangkuban Perahu',
  'WJV-green-canyon':      'Cukang Taneuh',
  'WJV-gunung-padang':     'Gunung Padang',
  'WJV-papandayan':        'Mount Papandayan',
  'WJV-cirebon':           'Cirebon',
  'WJV-ciwidey':           'Ciwidey',
  'WJV-bogor':             'Bogor Botanical Gardens',
  'WJV-pangandaran':       'Pangandaran',
  'WJV-saung-angklung':    'Saung Angklung Udjo',
  'WJV-situ-patenggang':   'Situ Patenggang',

  'CJV-dieng':             'Dieng Plateau',
  'CJV-karimunjawa':       'Karimunjawa',
  'CJV-solo':              'Surakarta',
  'CJV-sukuh':             'Candi Sukuh',
  'CJV-gedong-songo':      'Gedong Songo',
  'CJV-sangiran':          'Sangiran',
  'CJV-semarang':          'Semarang',
  'CJV-ambarawa':          'Indonesian Railway Museum',
  'CJV-jepara':            'Jepara',
  'CJV-pekalongan':        'Pekalongan',
  'CJV-rawa-pening':       'Rawa Pening',

  'YOG-yogyakarta':        'Yogyakarta',
  'YOG-merapi':            'Mount Merapi',
  'YOG-kraton':            'Kraton Ngayogyakarta Hadiningrat',
  'YOG-taman-sari':        'Taman Sari (Yogyakarta)',
  'YOG-malioboro':         'Malioboro',
  'YOG-jomblang':          'Jomblang Cave',
  'YOG-mendut':            'Mendut',
  'YOG-plaosan':           'Plaosan',
  'YOG-ratu-boko':         'Ratu Boko',
  'YOG-kotagede':          'Kotagede',
  'YOG-parangtritis':      'Parangtritis',
  'YOG-sambisari':         'Sambisari',
  'YOG-pindul':            'Pindul Cave',
  'YOG-imogiri':           'Imogiri',
  'YOG-timang':            'Timang Beach',

  'EJV-bromo':             'Mount Bromo',
  'EJV-ijen':              'Ijen',
  'EJV-semeru':            'Semeru',
  'EJV-penanjakan':        'Mount Penanjakan',
  'EJV-tumpak-sewu':       'Tumpak Sewu Waterfall',
  'EJV-madakaripura':      'Madakaripura Waterfall',
  'EJV-g-land':            'Plengkung Beach',
  'EJV-baluran':           'Baluran National Park',
  'EJV-sukamade':          'Meru Betiri National Park',
  'EJV-trowulan':          'Trowulan',
  'EJV-ranu-kumbolo':      'Ranu Kumbolo',
  'EJV-banyuwangi':        'Banyuwangi',
  'EJV-surabaya':          'Surabaya',
  'EJV-malang':            'Malang',
  'EJV-batu':              'Batu, East Java',
  'EJV-madura':            'Madura Island',
  'EJV-sempu':             'Sempu Island',
  'EJV-mojokerto':         'Mount Penanggungan',

  /* Bali and Nusa Tenggara */
  'BLI-ubud':              'Ubud',
  'BLI-uluwatu':           'Uluwatu Temple',
  'BLI-besakih':           'Besakih Temple',
  'BLI-bratan':            'Ulun Danu Beratan Temple',
  'BLI-tanah-lot':         'Tanah Lot',
  'BLI-taman-ayun':        'Taman Ayun Temple',
  'BLI-tirta-empul':       'Tirta Empul',
  'BLI-goa-gajah':         'Goa Gajah',
  'BLI-jatiluwih':         'Jatiluwih',
  'BLI-tegallalang':       'Tegallalang',
  'BLI-bali-rice-ritual':  'Subak',
  'BLI-agung':             'Mount Agung',
  'BLI-batur':             'Mount Batur',
  'BLI-nusa-penida':       'Nusa Penida',
  'BLI-nusa-lembongan':    'Nusa Lembongan',
  'BLI-menjangan':         'Menjangan Island',
  'BLI-west-bali-park':    'West Bali National Park',
  'BLI-bali-aga':          'Tenganan',
  'BLI-kecak':             'Kecak',
  'BLI-nyepi':             'Nyepi',
  'BLI-tulamben':          'USAT Liberty',
  'BLI-celuk':             'Mas, Bali',
  'BLI-sekumpul':          'Sekumpul Waterfall',
  'BLI-bali-swing':        'Nungnung Waterfall',
  'BLI-medewi':            'Medewi',

  'LBK-rinjani':           'Mount Rinjani',
  'LBK-segara-anak':       'Segara Anak',
  'LBK-gili-trawangan':    'Gili Trawangan',
  'LBK-gili-air':          'Gili Air',
  'LBK-gili-meno':         'Gili Meno',
  'LBK-kuta-lombok':       'Kuta, Lombok',
  'LBK-selong-belanak':    'Selong Belanak',
  'LBK-tiu-kelep':         'Sendang Gile and Tiu Kelep Waterfall',
  'LBK-sembalun':          'Sembalun',
  'LBK-senggigi':          'Senggigi',
  'LBK-mataram':           'Mataram, Lombok',
  'LBK-sasak':             'Sasak people',

  'FLO-komodo':            'Komodo National Park',
  'FLO-rinca':             'Rinca',
  'FLO-padar':             'Padar Island',
  'FLO-kelimutu':          'Kelimutu',
  'FLO-labuan-bajo':       'Labuan Bajo',
  'FLO-pink-beach':        'Pink Beach (Komodo)',
  'FLO-bajawa':            'Bajawa',
  'FLO-cancar':            'Cancar',
  'FLO-liang-bua':         'Liang Bua',
  'FLO-riung':             'Riung',
  'FLO-maumere':           'Maumere',
  'FLO-ruteng':            'Ruteng',
  'FLO-moni':              'Moni, Flores',

  'NTT-sumba':             'Sumba',
  'NTT-sumba-beaches':     'Sumba',
  'NTT-ratenggaro':        'Ratenggaro',
  'NTT-pasola':            'Pasola',
  'NTT-rote':              'Rote Island',
  'NTT-alor':              'Alor Island',
  'NTT-lembata':           'Lamalera',
  'NTT-kupang':            'Kupang',
  'NTT-timor-tengah':      'West Timor',

  /* Sumatra */
  'ACE-pulau-weh':         'Weh Island',
  'ACE-ketambe':           'Ketambe',
  'ACE-banda-aceh':        'Banda Aceh',
  'ACE-baiturrahman':      'Baiturrahman Grand Mosque',
  'ACE-tsunami-museum':    'Aceh Tsunami Museum',
  'ACE-apung':             'PLTD Apung',
  'ACE-iboih':             'Iboih',
  'ACE-lampuuk':           'Lampuuk',
  'ACE-gayo':              'Gayo people',

  'NSU-lake-toba':         'Lake Toba',
  'NSU-samosir':           'Samosir',
  'NSU-tuk-tuk':           'Tuktuk, Samosir',
  'NSU-tomok':             'Tomok',
  'NSU-bukit-lawang':      'Bukit Lawang',
  'NSU-leuser':            'Gunung Leuser National Park',
  'NSU-tangkahan':         'Tangkahan',
  'NSU-berastagi':         'Berastagi',
  'NSU-sinabung':          'Mount Sinabung',
  'NSU-sipiso-piso':       'Sipiso-piso',
  'NSU-nias':              'Nias',
  'NSU-bawomataluo':       'Bawomataluo',
  'NSU-medan':             'Medan',
  'NSU-parapat':           'Parapat',

  'WSU-bukittinggi':       'Bukittinggi',
  'WSU-harau':             'Harau Valley',
  'WSU-maninjau':          'Lake Maninjau',
  'WSU-sianok':            'Sianok Canyon',
  'WSU-pagaruyung':        'Pagaruyung Palace',
  'WSU-padang':            'Padang',
  'WSU-mentawai':          'Mentawai Islands',
  'WSU-siberut':           'Siberut',
  'WSU-kerinci':           'Kerinci Seblat National Park',
  'WSU-merapi-sumatra':    'Mount Marapi',
  'WSU-padang-panjang':    'Padang Panjang',
  'WSU-pariaman':          'Pariaman',

  'RIA-bintan':            'Bintan Island',
  'RIA-penyengat':         'Penyengat Island',
  'RIA-siak':              'Siak Sri Indrapura',
  'RIA-anambas':           'Anambas Islands',
  'RIA-pekanbaru':         'Pekanbaru',
  'RIA-rupat':             'Rupat Island',

  'SSU-palembang':         'Palembang',
  'SSU-musi':              'Musi River',
  'SSU-pasemah':           'Pasemah',
  'SSU-kemaro':            'Kemaro Island',
  'SSU-ranau':             'Lake Ranau',
  'SSU-dempo':             'Mount Dempo',

  'LPG-way-kambas':        'Way Kambas National Park',
  'LPG-krui':              'Krui',
  'LPG-kiluan':            'Kiluan Bay',
  'LPG-pahawang':          'Pahawang',
  'LPG-bakauheni':         'Bakauheni',
  'LPG-lampung-city':      'Bandar Lampung',

  'BKA-belitung':          'Belitung',
  'BKA-tanjung-tinggi':    'Tanjung Tinggi Beach',
  'BKA-lengkuas':          'Lengkuas Island',
  'BKA-bangka':            'Bangka Island',
  'BKA-manggar':           'Manggar, East Belitung',
  'BKA-tin-mines':         'Tin mining in Indonesia',

  /* Kalimantan */
  'KAL-tanjung-puting':    'Tanjung Puting',
  'KAL-camp-leakey':       'Camp Leakey',
  'KAL-derawan':           'Derawan Islands',
  'KAL-mahakam':           'Mahakam River',
  'KAL-loksado':           'Loksado',
  'KAL-banjarmasin':       'Banjarmasin',
  'KAL-balikpapan':        'Balikpapan',
  'KAL-betung-kerihun':    'Betung Kerihun National Park',
  'KAL-kutai':             'Tenggarong',
  'KAL-pontianak':         'Pontianak',

  /* Sulawesi */
  'NSW-bunaken':           'Bunaken',
  'NSW-lembeh':            'Lembeh Strait',
  'NSW-tangkoko':          'Tangkoko Batuangus Nature Reserve',
  'NSW-siladen':           'Siladen',
  'NSW-manado':            'Manado',
  'NSW-tomohon':           'Tomohon',
  'NSW-linow':             'Lake Linow',
  'NSW-mahawu':            'Mount Mahawu',
  'NSW-togean':            'Togian Islands',

  'SSW-tana-toraja':       'Tana Toraja',
  'SSW-kete-kesu':         'Kete Kesu',
  'SSW-lemo':              'Lemo, Tana Toraja',
  'SSW-batutumonga':       'Batutumonga',
  'SSW-rantepao':          'Rantepao',
  'SSW-makassar':          'Makassar',
  'SSW-rotterdam':         'Fort Rotterdam',
  'SSW-bira':              'Bira, Bulukumba',
  'SSW-pinisi':            'Pinisi',
  'SSW-leang-leang':       'Leang-Leang',
  'SSW-bantimurung':       'Bantimurung Bulusaraung National Park',
  'SSW-selayar':           'Taka Bonerate National Park',
  'SSW-sengkang':          'Lake Tempe',
  'SSW-pare-pare':         'Parepare',

  /* Maluku and Papua */
  'MAL-banda':             'Banda Islands',
  'MAL-banda-neira':       'Banda Neira',
  'MAL-gunung-api':        'Banda Api',
  'MAL-ora':               'Ora Beach',
  'MAL-seram':             'Manusela National Park',
  'MAL-saparua':           'Saparua',
  'MAL-ternate':           'Ternate',
  'MAL-ambon':             'Ambon, Maluku',

  'PAP-raja-ampat':        'Raja Ampat Islands',
  'PAP-wayag':             'Wayag',
  'PAP-piaynemo':          'Piaynemo',
  'PAP-misool':            'Misool',
  'PAP-kri':               'Kri Island',
  'PAP-arborek':           'Arborek',
  'PAP-cenderawasih':      'Cenderawasih Bay National Park',
  'PAP-baliem':            'Baliem Valley',
  'PAP-dani':              'Dani people',
  'PAP-wamena':            'Wamena',
  'PAP-asmat':             'Asmat people',
  'PAP-trikora':           'Puncak Trikora',
  'PAP-biak':              'Biak',
  'PAP-sorong':            'Sorong'
};

const ID_GUIDE = {
'YOG-borobudur': {
  intro: [
    'Borobudur is the largest Buddhist monument in the world, built around 800 AD by the Sailendra dynasty, and it is not a temple in the sense of having an interior. It is a solid stone mountain in nine stacked platforms, six square and three circular, with a single great stupa on top, and the whole thing is a diagram you walk rather than a building you enter.',
    'The route is the point. You go clockwise round each gallery before climbing to the next, which means walking about five kilometres in total, and the relief panels on the walls tell the story in sequence: the law of cause and effect on the lowest level, the life of the Buddha, then the pilgrimage of Sudhana through eleven hundred panels, then the upper terraces where the reliefs stop and there are seventy-two bell-shaped stupas with a Buddha inside each. The progression from narrative to emptiness is deliberate.',
    'It was abandoned around 1000, possibly after an eruption of Merapi, and was covered in ash and jungle until Raffles had it cleared in 1814. A major UNESCO restoration ran from 1975 to 1982 and took the whole monument apart. Since 2022 access to the upper terraces has been limited and requires a separate timed ticket with a guide and sandals, to control wear on the stone, so book that in advance if you want to get to the top.'
  ],
  see: [
    { n: 'The reliefs in sequence',
      d: 'Walk each gallery clockwise before going up. Around two and a half thousand panels, and the order is the meaning.' },
    { n: 'The upper terraces',
      d: 'Seventy-two perforated stupas with a Buddha in each. Separate timed ticket, guide and sandals required since 2022.' },
    { n: 'The hidden foundation',
      d: 'One corner is excavated to show the buried lowest level of reliefs, covered up during construction.' },
    { n: 'Sunrise',
      d: 'From the Punthuk Setumbu hill outside the grounds rather than the monument, which is the honest and cheaper option.' },
    { n: 'Mendut and Pawon',
      d: 'Two smaller temples three kilometres east on the same axis, with a three-metre seated Buddha in Mendut.' },
    { n: 'The Karmawibhangga Museum',
      d: 'In the grounds, with the restoration story and the reliefs of the covered lowest gallery.' }
  ],
  when: 'May to September, the dry season. Go at opening; by nine it is hot and the stone has no shade.',
  stay: 'Three hours, four with the upper terraces and the museums.',
  move: 'Forty kilometres northwest of Yogyakarta, ninety minutes by road. Book the upper terrace ticket online in advance.',
  eat: 'Borobudur village has warungs. Back in Yogyakarta for gudeg, the jackfruit stew the city is known for.'
},

'FLO-komodo': {
  intro: [
    'Komodo National Park covers three main islands and twenty-odd smaller ones between Flores and Sumbawa, and it exists for the dragons: Varanus komodoensis, the largest living lizard, up to three metres and seventy kilograms, which lives on these islands and nowhere else. There are about three thousand of them.',
    'They are genuinely dangerous and you walk with a ranger carrying a forked stick, which is less reassuring in person than it sounds. The bite delivers both venom and bacteria, bites are rare but have been fatal, and the rule is to stay with the group and not wander. They are most visible in the cooler hours and they are lethargic at midday, which is also when most boats arrive.',
    'The park is as significant underwater as above it. The straits here run hard with the Indonesian Throughflow, which brings nutrients and makes this one of the best dive regions in the world: manta rays at Karang Makassar, reef sharks, and visibility that is regularly thirty metres. Access is by boat from Labuan Bajo on Flores, either on a day trip or a liveaboard, and the entry fees and permit arrangements have changed repeatedly, so check before booking.'
  ],
  see: [
    { n: 'The dragons on Rinca',
      d: 'Rinca has them at higher density and fewer visitors than Komodo island. A ranger walk, early morning.' },
    { n: 'Manta Point',
      d: 'Karang Makassar, where mantas feed in the current. Snorkelling works; diving is better.' },
    { n: 'Padar viewpoint',
      d: 'A ridge climb of about half an hour with three bays below, which is the photograph of the whole region.' },
    { n: 'Pink Beach',
      d: 'Sand coloured by broken red coral, with good snorkelling straight off it.' },
    { n: 'A liveaboard',
      d: 'Three or four nights aboard reaches the southern and northern sites that day boats cannot.' },
    { n: 'The currents',
      d: 'Strong enough that most diving here is drift diving. Not a beginner destination, whatever the operator says.' }
  ],
  when: 'April to November. Komodo is in the dry belt, so it is brown and hot. December to February brings weather that cancels boats.',
  stay: 'Two days minimum from Labuan Bajo, four aboard.',
  move: 'Fly to Labuan Bajo on Flores, then by boat. Park fees change often; confirm the current rate and permit rules.',
  eat: 'Aboard, or in Labuan Bajo, which has grilled fish on the waterfront and a surprising number of good small restaurants.'
},

'PAP-raja-ampat': {
  intro: [
    'Raja Ampat is an archipelago of around fifteen hundred islands off the northwest tip of New Guinea, and it holds the highest recorded marine biodiversity on earth: about seventy-five per cent of all known coral species and over sixteen hundred species of fish, in an area at the centre of the Coral Triangle.',
    'The reason is geography. It sits where the Pacific and Indian Oceans exchange water, it was never glaciated or exposed during the ice ages, and the currents are tidal rather than oceanic, so the reefs have been continuously productive for a very long time. The practical effect for a diver or snorkeller is that even a shallow reef off a jetty has more going on than a good site elsewhere.',
    'It is also expensive and slow to reach: a flight to Sorong, a two-hour ferry to Waisai, then a boat. Accommodation is either homestays run by Papuan families, which are basic and cheap and where the money stays local, or a handful of resorts and liveaboards. There is a conservation levy that funds the marine park and is checked. The season matters: October to April is flat and clear, July to September brings wind and most liveaboards leave.'
  ],
  see: [
    { n: 'Piaynemo',
      d: 'A boardwalk and stair to a viewpoint over a lagoon of karst mushroom islands. The image of Raja Ampat.' },
    { n: 'Wayag',
      d: 'Further north and harder to reach, with the bigger version of the same landscape and far fewer people.' },
    { n: 'Cape Kri',
      d: 'A dive site that holds the record for most fish species counted in a single dive. Also snorkels well.' },
    { n: 'Manta Sandy',
      d: 'A cleaning station where reef mantas queue. You kneel behind a line of rocks and wait.' },
    { n: 'A Papuan homestay',
      d: 'Basic, cheap, on a beach, and the money stays in the village. The better way to do this than a resort.' },
    { n: 'Arborek',
      d: 'A village island with a jetty whose pilings are covered in fish and a mat-weaving cooperative.' }
  ],
  when: 'October to April. July to September brings wind and swell and most liveaboards move elsewhere.',
  stay: 'A week minimum. Getting here takes two days of the trip.',
  move: 'Fly to Sorong, ferry to Waisai, then a boat. Budget for the conservation levy, which is checked and is not optional.',
  eat: 'Whatever the homestay cooks, which is fish, rice and vegetables, three times a day, and better than it sounds.'
},

'EJV-ijen': {
  intro: [
    'Kawah Ijen is a volcanic crater in east Java holding a lake a kilometre across that is the largest body of highly acidic water in the world, with a pH around 0.3, which is strong enough to dissolve metal. It is turquoise, which is beautiful, and it is also what a lake of dilute sulphuric and hydrochloric acid looks like.',
    'The blue flames are the reason most people come. Sulphurous gas escaping from vents on the crater wall ignites on contact with air and burns with an electric blue flame up to five metres high, visible only in darkness, which is why the standard trip starts with a one in the morning pickup and a two-hour climb to arrive before three.',
    'The sulphur miners are the other thing, and the part that should change how you think about the trip. Men break solidified sulphur from the pipes at the vent, load eighty to ninety kilograms into baskets, and carry it up out of the crater and three kilometres down the mountain, twice a day, with cloths over their faces. They are paid by weight. Gas masks are now provided to visitors on most tours and are necessary; the miners mostly do not have them.'
  ],
  see: [
    { n: 'The blue flames',
      d: 'Burning sulphurous gas at the crater vents, visible only in the dark, which is why the trip starts at one in the morning.' },
    { n: 'The acid lake at dawn',
      d: 'A kilometre across and turquoise, pH about 0.3. The light comes up and the colour arrives in about twenty minutes.' },
    { n: 'The miners',
      d: 'Carrying eighty to ninety kilos of sulphur out of the crater twice a day. Watch, do not photograph intrusively, and tip.' },
    { n: 'The gas mask',
      d: 'Not optional. The gas at the vent is genuinely harmful and the wind shifts without warning.' },
    { n: 'The crater rim walk',
      d: 'Round the rim after sunrise, with the lake below and the whole Ijen caldera beyond.' },
    { n: 'The descent into the crater',
      d: 'A steep loose scramble to the lake edge, which is where the flames are and which is where the gas is worst.' }
  ],
  when: 'May to September. The trail closes in heavy rain and in periods of raised volcanic alert.',
  stay: 'A night at Banyuwangi or Bondowoso, with the climb starting at one in the morning.',
  move: 'From Banyuwangi, ninety minutes to the trailhead, then a two-hour climb. Warm layers; the rim is cold before dawn.',
  eat: 'Banyuwangi afterwards, for sego tempong, rice with fried fish and a chilli sambal that is the local point of pride.'
},

'NSU-lake-toba': {
  intro: [
    'Lake Toba is the largest volcanic lake in the world and it fills the caldera of the largest known eruption of the last twenty-five million years. The Toba event, about seventy-four thousand years ago, ejected something like twenty-eight hundred cubic kilometres of material and is argued to have caused a volcanic winter and a bottleneck in the human population, though the severity of that is disputed.',
    'The lake is a hundred kilometres long and five hundred metres deep, at nine hundred metres altitude, which makes it cool, and in the middle of it is Samosir, an island the size of Singapore that was pushed up by the resurgent dome. The scale is hard to register from the shore because it looks like a sea with hills behind it.',
    'The culture is Batak, not Javanese or Malay, and it is the reason the lake is interesting beyond the geology. The Toba Batak have their own language, a traditional house with a saddleback roof and carved gable, their own Christian churches since nineteenth-century German missions, a funeral tradition involving exhumation and reburial, and gondang music played on drums and a reed oboe. Tuk Tuk on Samosir is the backpacker village and the base.'
  ],
  see: [
    { n: 'Samosir',
      d: 'An island the size of Singapore in the middle of the lake, with the Batak villages, and the base at Tuk Tuk.' },
    { n: 'Ambarita',
      d: 'Stone chairs and an execution block in a village compound, where a king is said to have tried and eaten offenders.' },
    { n: 'Tomok',
      d: 'Batak stone sarcophagi with carved faces, and a row of souvenir stalls you have to walk through to reach them.' },
    { n: 'A traditional Batak house',
      d: 'Saddleback roof, carved and painted gable, built without nails. Several villages have original ones standing.' },
    { n: 'Sipiso-piso',
      d: 'A hundred-and-twenty-metre waterfall off the caldera rim on the north side, with the whole lake from above.' },
    { n: 'Swimming',
      d: 'The water is clean, cool and deep, and swimming off Samosir is one of the real pleasures here.' }
  ],
  when: 'May to September is drier, but this is North Sumatra and rain comes in any month. The lake is cool all year.',
  stay: 'Three nights on Samosir.',
  move: 'Fly to Medan or Silangit, then road to Parapat and a ferry to Tuk Tuk. Silangit is much closer.',
  eat: 'Batak food, which includes pork, unlike most of Indonesia: arsik, carp cooked with andaliman pepper, which numbs the mouth.'
},

'EJV-bromo': {
  intro: [
    'Mount Bromo is a small active cone sitting inside a much larger caldera, the Tengger, whose floor is a flat plain of volcanic sand ten kilometres across. The combination of the sand sea, the cluster of cones rising out of it and Semeru smoking in the background is the most photographed landscape in Indonesia.',
    'The standard trip is a sunrise one. A jeep collects you at three in the morning, drives to the Penanjakan viewpoint on the caldera rim at twenty-eight hundred metres, and you watch the light come up over the cones with several hundred other people. Then the jeep crosses the sand sea and you climb two hundred and fifty steps to the rim of Bromo itself and look down into a crater that is actively steaming and smells of sulphur.',
    'Two things are worth knowing. It is cold: the viewpoint before dawn is around five degrees and people arrive in shorts. And Bromo is an active volcano with a history of closing at short notice when the alert level rises, which happens every few years, so it is worth having an alternative plan for the day. The Tenggerese people who live in the caldera are Hindu and throw offerings into the crater once a year at Kasada.'
  ],
  see: [
    { n: 'Sunrise from Penanjakan',
      d: 'Twenty-eight hundred metres on the caldera rim, with the cones and Semeru behind. Cold, crowded, and worth it.' },
    { n: 'The Bromo crater rim',
      d: 'Across the sand sea and up two hundred and fifty steps, with an actively steaming crater below you.' },
    { n: 'The sand sea',
      d: 'Ten kilometres of flat volcanic sand on the caldera floor, crossed by jeep or on horseback or on foot.' },
    { n: 'The Hindu temple',
      d: 'Pura Luhur Poten, standing alone on the sand at the foot of Bromo, used by the Tenggerese.' },
    { n: 'The alternative viewpoints',
      d: 'Seruni and Kingkong Hill, which have the same view with a fraction of the people.' },
    { n: 'Kasada',
      d: 'The annual Tenggerese ceremony of throwing offerings into the crater, on a date set by their own calendar.' }
  ],
  when: 'May to September. Check the volcanic alert level; Bromo closes to visitors every few years.',
  stay: 'A night at Cemoro Lawang on the rim, with a three in the morning start.',
  move: 'From Probolinggo or Malang. Jeeps are arranged through any guesthouse. Bring a fleece, a hat and gloves.',
  eat: 'Guesthouse food at Cemoro Lawang, which is basic. Malang afterwards for proper east Javanese cooking.'
},

'YOG-prambanan': {
  intro: [
    'Prambanan is the largest Hindu temple complex in Indonesia, built from about 850 AD, roughly fifty years after Borobudur and twenty kilometres from it, which means the two great monuments of Java were built within a couple of generations of each other by rival dynasties of different religions.',
    'The design is vertical where Borobudur is horizontal. Three main temples to Shiva, Vishnu and Brahma stand in a row, with the Shiva temple forty-seven metres high and tapering to a point, and three smaller ones facing them for the gods’ mounts. The whole compound originally held two hundred and forty structures and most of them are still rubble in rows, because there is not enough original stone to put them back.',
    'The reliefs on the inner balustrade of the Shiva temple tell the Ramayana, read clockwise, and continue on the Brahma temple. They are the reason to walk the galleries rather than photograph the exteriors. A 2006 earthquake did significant damage and restoration has continued since. The complex is also the setting for a Ramayana ballet performed on an open-air stage with the temples lit behind it, which runs on dry-season evenings.'
  ],
  see: [
    { n: 'The Ramayana reliefs',
      d: 'On the Shiva temple inner balustrade, read clockwise, continuing onto Brahma. Walk the galleries slowly.' },
    { n: 'The Shiva temple',
      d: 'Forty-seven metres, with four chambers holding Shiva, Durga, Agastya and Ganesha.' },
    { n: 'The Durga statue',
      d: 'In the north chamber, known locally as Loro Jonggrang, the slender maiden, with a legend attached.' },
    { n: 'The Ramayana ballet',
      d: 'Performed on an open-air stage with the temples lit behind. Dry-season evenings, and worth booking.' },
    { n: 'Sewu temple',
      d: 'A Buddhist complex of two hundred and forty-nine structures a kilometre north, on the same ticket and nearly empty.' },
    { n: 'Ratu Boko',
      d: 'A hilltop palace site three kilometres south with a view over the plain to Merapi. Good at sunset.' }
  ],
  when: 'May to September. Late afternoon for the light on the stone and to avoid the heat.',
  stay: 'Three hours, longer with Sewu and Ratu Boko.',
  move: 'Twenty kilometres east of Yogyakarta, forty minutes by road or by the Trans Jogja bus.',
  eat: 'Back in Yogyakarta, or at one of the places near Ratu Boko which have the view at sunset.'
},

'SSW-tana-toraja': {
  intro: [
    'Tana Toraja is a highland region in south Sulawesi at around eight hundred to a thousand metres, and the Toraja people are known for two things: the tongkonan, an ancestral house with a boat-shaped roof sweeping up at both ends, and the funerals, which are among the most elaborate death rituals practised anywhere.',
    'A Toraja funeral is a multi-day event that may be held months or years after the death, during which the deceased is kept in the house and referred to as ill rather than dead until the ceremony. The ceremony itself involves hundreds of guests, buffalo fighting, and the sacrifice of buffalo and pigs, sometimes dozens of them, because the status of the funeral determines the status of the soul and of the family. The meat is distributed.',
    'Visitors are welcomed at funerals, which is genuinely the case and not a tourist arrangement, but it requires behaving like a guest: come with a local contact who can introduce you, bring a gift, usually cigarettes or sugar, dress darkly, and understand that you are at a funeral. The burial sites are the other half of it: cliff faces with galleries cut into them, wooden effigies called tau tau standing on balconies, and hanging graves. The season for the big ceremonies is July and August.'
  ],
  see: [
    { n: 'A funeral ceremony',
      d: 'July and August is the season. Go with a local contact, bring a gift, dress darkly, and behave as a guest.' },
    { n: 'Lemo',
      d: 'A cliff face of cut burial galleries with rows of wooden tau tau effigies standing on balconies.' },
    { n: 'Londa',
      d: 'A burial cave with coffins and skulls, entered with a lamp, and a guide who will take you deep in.' },
    { n: 'Kete Kesu',
      d: 'A village of original tongkonan with carved and painted facades, plus a burial site behind it.' },
    { n: 'The tongkonan',
      d: 'Boat-roofed ancestral houses with buffalo horns stacked on the front post, one pair per funeral held.' },
    { n: 'Batutumonga',
      d: 'High on the slopes of Sesean, with megalith circles, terraces, and the whole valley below.' }
  ],
  when: 'July and August for the ceremonies, which is also the dry season. The highlands are cool and wet the rest of the year.',
  stay: 'Three nights at Rantepao.',
  move: 'Fly to Makassar then eight hours by road, or to the new Toraja airport. A driver and guide locally, which is also how you get introduced.',
  eat: 'Pa’piong, meat and vegetables cooked in a bamboo tube over a fire, which is the Toraja dish and takes hours.'
},

'BLI-ubud': {
  intro: [
    'Ubud is a town in the hills of central Bali about an hour from the airport, and it was a royal seat and then an artists’ colony from the 1930s when Walter Spies and Rudolf Bonnet settled there and reshaped Balinese painting. It became internationally famous after Eat Pray Love in 2006 and has been dealing with the consequences since.',
    'What it still has is the thing that made it: a dense concentration of Balinese arts in a working context. There are gamelan orchestras practising in village compounds most evenings, legong and kecak performed nightly, woodcarving in Mas, silver in Celuk, painting in Batuan, and temples with festivals running on the two-hundred-and-ten-day Balinese calendar so there is nearly always something on.',
    'The traffic is the problem. The main street is a single road and it is gridlocked for much of the day, and the Monkey Forest and Tegallalang have become extremely busy. The way to use Ubud is to stay in one of the surrounding villages, walk the rice-field ridges in the morning, and treat the town as somewhere to eat and see a performance in the evening.'
  ],
  see: [
    { n: 'A dance performance',
      d: 'Legong, barong or kecak, nightly at several venues including the palace courtyard. The gamelan is the real draw.' },
    { n: 'The Campuhan ridge walk',
      d: 'A paved path along a ridge between two rivers, an hour out and back, and empty before eight in the morning.' },
    { n: 'The Sacred Monkey Forest',
      d: 'A temple complex in forest with several hundred macaques. They steal things and they bite. Carry nothing loose.' },
    { n: 'The Blanco and Puri Lukisan museums',
      d: 'For the 1930s painting revolution that made Ubud what it is, which almost no visitor looks at.' },
    { n: 'Goa Gajah',
      d: 'The Elephant Cave, eleventh century, with a carved entrance and bathing pools, five kilometres southeast.' },
    { n: 'The craft villages',
      d: 'Mas for woodcarving, Celuk for silver, Batuan for painting, all within fifteen minutes and all still working.' }
  ],
  when: 'April to October, the dry season. January and February are the wettest. The hills are cooler than the coast.',
  stay: 'Four nights, staying outside the centre.',
  move: 'An hour from Denpasar airport. Rent a scooter or use a driver; the main street is gridlocked most of the day.',
  eat: 'Babi guling, suckling pig, at Ibu Oka or better at one of the village warungs, and bebek betutu, duck slow-cooked in spices.'
},

'PAP-wayag': {
  intro: [
    'Wayag is a group of karst islands at the northern end of Raja Ampat, and it is the landscape that the whole archipelago is known for: limestone cones undercut at the waterline standing in a lagoon, dozens of them, in water that shades from clear to a milky turquoise over the sand.',
    'It is a long way out. Wayag is four to six hours by fast boat from Waisai depending on the sea, which means a very early start on a day trip or, better, a night aboard. Several liveaboards include it and a handful of homestays on Waigeo arrange overnight trips. The remoteness is exactly why it looks the way it does.',
    'The viewpoint is a scramble rather than a walk. You land on a small beach and climb a sharp limestone cone, around twenty minutes, using roots and rock with no steps and genuinely sharp handholds, and from the top you get the lagoon and the cones laid out below. There is a second, higher cone for anyone who wants it. There are also blacktip reef sharks in the shallows at the landing beach, which are harmless and which people swim with.'
  ],
  see: [
    { n: 'The viewpoint climb',
      d: 'Twenty minutes up a sharp limestone cone using roots and rock. Gloves help. The view is the reason you came out here.' },
    { n: 'The lagoon',
      d: 'Dozens of undercut karst cones in turquoise water, which is the image of Raja Ampat and is better in person.' },
    { n: 'The baby sharks',
      d: 'Blacktip reef shark pups in the shallows at the landing beach, harmless, and people swim among them.' },
    { n: 'The second summit',
      d: 'Higher and harder than the standard one, with a wider view, and almost nobody does it.' },
    { n: 'Snorkelling off the boat',
      d: 'The reef here is less dived than the central sites, which shows.' },
    { n: 'Staying overnight',
      d: 'A liveaboard or an overnight boat trip, which turns a brutal day trip into a good two days.' }
  ],
  when: 'October to April, when the sea is flat enough for the crossing. July to September it is often not.',
  stay: 'A long day from Waisai, or a night aboard, which is much better.',
  move: 'Four to six hours by fast boat from Waisai. Fuel costs make this the most expensive trip in the archipelago.',
  eat: 'Whatever the boat brings. Nothing out there at all.'
},

'YOG-yogyakarta': {
  intro: [
    'Yogyakarta is a city of about four hundred thousand in central Java and it is the cultural capital of the country. It is also the only part of Indonesia still ruled by a monarchy: the Sultan of Yogyakarta is the hereditary governor of the special region, a constitutional arrangement granted because the court supported the republic during the independence struggle when it could have sided with the Dutch.',
    'The kraton, the walled palace compound, is still the Sultan’s residence and part of it is open. Inside the walls is the Taman Sari water castle, a ruined eighteenth-century pleasure garden of bathing pools and underground passages, and the Kampung Kauman and Taman Sari neighbourhoods, which are lived in. Batik and silver are made here, gamelan is taught, and wayang kulit shadow puppetry is performed at several venues most nights.',
    'It is also the base for Borobudur and Prambanan, which is why most visitors come, and it is a university city with a large student population which makes it cheap and lively. Merapi, one of the most active volcanoes in the world, is thirty kilometres north and visible from the city on a clear morning. The food is the other reason to stay: gudeg, jackfruit stewed in coconut and palm sugar for hours, is the city dish.'
  ],
  see: [
    { n: 'The kraton',
      d: 'The Sultan’s palace, part of it open, with the court gamelan played on certain days and the royal collections.' },
    { n: 'Taman Sari',
      d: 'An eighteenth-century water palace of bathing pools and tunnels, ruinous, with a lived-in village around it.' },
    { n: 'A wayang kulit performance',
      d: 'Shadow puppetry with gamelan, several venues nightly. A full traditional performance runs all night.' },
    { n: 'Kota Gede',
      d: 'The old royal capital in the south of the city, now the silver quarter, with workshops you can watch.' },
    { n: 'Batik in Kauman',
      d: 'Hand-drawn batik tulis made in the lanes behind the palace, which is where the real work is rather than in the shops.' },
    { n: 'Merapi',
      d: 'Thirty kilometres north, with jeep tours to the 2010 eruption zone and a crater climb for the fit.' }
  ],
  when: 'May to September. January and February are the wet peak. The city is hot and humid all year.',
  stay: 'Three nights.',
  move: 'Fly to Yogyakarta International, forty kilometres out, or take the train from Jakarta, which is seven hours and good.',
  eat: 'Gudeg, jackfruit stewed for hours with coconut and palm sugar, eaten for breakfast. Gudeg Yu Djum is the usual answer.'
},

'BAN-krakatoa': {
  intro: [
    'Anak Krakatau, the child of Krakatoa, is the cone that has grown in the caldera left by the 1883 eruption, which was one of the loudest events in recorded history: heard four thousand six hundred kilometres away in Australia, and followed by tsunamis that killed over thirty-six thousand people. The original island largely disappeared.',
    'The new cone first broke the surface in 1927 and grew steadily until December 2018, when a flank collapsed into the sea during an eruption, generated a tsunami that killed over four hundred people on the Sunda Strait coasts, and reduced the island from three hundred and thirty-eight metres to about a hundred and ten. It has been rebuilding since.',
    'Visiting means a boat from Carita or Anyer on the Java coast, or from Sumatra, taking two to four hours each way across the Sunda Strait. Landing and climbing depend entirely on the current alert level and are frequently prohibited; when they are, boats circle at a distance, which is still worth doing. The surrounding islands, Rakata and Sertung, have regrown jungle and good snorkelling over black sand and coral.'
  ],
  see: [
    { n: 'The cone itself',
      d: 'Still growing, steaming, and often erupting mildly. Landing depends on the alert level and is often prohibited.' },
    { n: 'The 1883 caldera',
      d: 'The surrounding islands are the rim of the old volcano. Rakata’s cliff is a cross-section through it.' },
    { n: 'Snorkelling at Rakata',
      d: 'Black sand and coral regrown since 1883, which makes this a textbook study in ecological recolonisation.' },
    { n: 'The strait crossing',
      d: 'Two to four hours of open water. It is rough from November to March and trips get cancelled.' },
    { n: 'The alert level',
      d: 'Check it before booking. The volcanology agency closes access regularly and the operators do not always say so.' },
    { n: 'Ujung Kulon',
      d: 'The national park on the nearest Java coast, where the Javan rhino survives, and the obvious pairing.' }
  ],
  when: 'April to October for the sea. Access depends on volcanic activity rather than on season.',
  stay: 'A long day from the Java coast, or an overnight on a boat.',
  move: 'Boats from Carita or Anyer, three hours west of Jakarta by road. Confirm the alert level before paying.',
  eat: 'On the boat. Carita and Anyer have seafood warungs on the beach.'
},

'NSU-bukit-lawang': {
  intro: [
    'Bukit Lawang is a village on the Bohorok river at the eastern edge of Gunung Leuser National Park, and it is the easiest place in the world to see wild Sumatran orangutans. There are perhaps fourteen thousand left, all in Sumatra, and the population around Bukit Lawang includes animals released from a rehabilitation centre that operated here until 2001 and their descendants.',
    'That history matters because it is why sightings are reliable. The semi-wild animals are habituated to people, which makes a trek of a few hours a near certainty of seeing one, and it also makes them bolder than wild orangutans should be. There is a long-running argument about feeding and proximity: responsible guides keep a distance of ten metres and do not feed, and there are guides who do neither.',
    'The treks run from three hours to three days, going up into primary rainforest where Thomas’s leaf monkeys, gibbons, macaques and hornbills are common and where the longer trips get beyond the habituated range. The standard return from a multi-day trek is by inner tube down the Bohorok river, which is fast, wet and considerably more fun than walking out. The village was destroyed by a flash flood in 2003 that killed around two hundred people and has been rebuilt.'
  ],
  see: [
    { n: 'An orangutan trek',
      d: 'Three hours to three days. Choose a guide who keeps ten metres and does not feed; several do not.' },
    { n: 'Thomas’s leaf monkey',
      d: 'A punk-crested monkey found only in north Sumatra, and far more common on the trails than orangutans.' },
    { n: 'Tubing down the Bohorok',
      d: 'The standard way back from a multi-day trek. Fast, wet and better than walking out.' },
    { n: 'The longer treks',
      d: 'Two or three days gets you past the habituated range into genuinely wild forest, with gibbons and hornbills.' },
    { n: 'The bat cave',
      d: 'A limestone cave a short walk from the village, with a river running through it.' },
    { n: 'Tangkahan',
      d: 'Two hours away, a conservation response unit with former logging elephants, and far fewer visitors.' }
  ],
  when: 'May to September, which is drier. Leeches and rain are both normal in any month.',
  stay: 'Three nights, with a two-day trek.',
  move: 'Three to four hours from Medan by road. Guides are booked through guesthouses; ask about their distance policy.',
  eat: 'Guesthouse food along the river, which is simple and good, and nasi goreng for breakfast on a balcony over the water.'
},

'NSW-bunaken': {
  intro: [
    'Bunaken is a small island in a marine park off Manado in north Sulawesi, and it is one of the classic diving destinations of Asia. The reason is a wall: the reef drops almost vertically from a few metres to over a thousand, and because the drop-off is close to shore you can be on a wall covered in sponges, gorgonians and turtles within minutes of leaving a jetty.',
    'The park covers about eighty-nine thousand hectares and includes five islands. Visibility is regularly twenty-five to thirty-five metres, the water is twenty-eight degrees, and the turtle population is unusually large and unusually relaxed. The site names, Lekuan, Mandolin, Fukui, Sachiko’s Point, are familiar to anyone who has read about Indonesian diving.',
    'It is a dive destination rather than a beach one: the beaches are narrow, the accommodation is dive resorts and a few homestays, and if you do not dive or snorkel there is not a great deal to do. The usual pairing is with Lembeh Strait on the other side of Manado, which is the opposite kind of diving, muck diving on black sand for strange small creatures, and together they make the best two-centre dive trip in Indonesia.'
  ],
  see: [
    { n: 'The wall at Lekuan',
      d: 'A vertical drop from five metres to over a thousand, covered in sponge and gorgonian. The signature dive here.' },
    { n: 'The turtles',
      d: 'Green and hawksbill, in numbers and unusually unbothered by divers. Visible on a snorkel as well.' },
    { n: 'Snorkelling the drop-off',
      d: 'The wall starts in three or four metres, so snorkellers get the top of it, which is most of the colour.' },
    { n: 'Siladen',
      d: 'A smaller island in the park with quieter sites and a better beach than Bunaken itself.' },
    { n: 'Lembeh Strait',
      d: 'The other side of Manado, muck diving on black sand for frogfish, mimic octopus and hairy crabs.' },
    { n: 'Manado Tua',
      d: 'The extinct volcano cone that forms the backdrop to every photograph, climbable in about four hours.' }
  ],
  when: 'March to October for the best visibility. Divable all year; December to February is wettest.',
  stay: 'Four nights, or a week split with Lembeh.',
  move: 'Fly to Manado, then forty-five minutes by boat. Resorts arrange transfers.',
  eat: 'At the resort. Manado food is the hottest in Indonesia and worth trying: tinutuan porridge, and anything with rica-rica.'
},

'NSU-leuser': {
  intro: [
    'Gunung Leuser National Park covers about eight thousand square kilometres across Aceh and North Sumatra and it is the only place on earth where orangutans, tigers, rhinos and elephants still share the same forest. It is a UNESCO site, listed as the Tropical Rainforest Heritage of Sumatra, and it is also on the danger list because of logging, palm oil and road building.',
    'The mathematics of what is left is worth knowing. There are perhaps a hundred and fifty Sumatran tigers in Leuser, fewer than a hundred Sumatran rhinos in the world with a handful here, around five hundred elephants, and the largest remaining orangutan population. Seeing a tiger or a rhino is effectively impossible; seeing orangutans, gibbons, hornbills and macaques is routine.',
    'Access is from three main points. Bukit Lawang in the southeast is the easy one with habituated orangutans. Ketambe in the Alas valley in Aceh is the research station and gives genuinely wild forest with much lower sighting rates and much better walking. Tangkahan has the elephant conservation response unit. The deep interior requires multi-day expeditions with permits and is not a casual trip.'
  ],
  see: [
    { n: 'Ketambe',
      d: 'The research station in the Alas valley, with primary forest, wild rather than habituated apes, and real walking.' },
    { n: 'Bukit Lawang',
      d: 'The easy access point in the southeast, with semi-wild orangutans and near-certain sightings.' },
    { n: 'Tangkahan',
      d: 'A conservation response unit using former logging elephants for forest patrols, with far fewer visitors.' },
    { n: 'The Alas river',
      d: 'Rafting through the park from Ketambe, two days, which is the best way to see the forest from the water.' },
    { n: 'Rafflesia',
      d: 'The largest single flower in the world, found in the park, in bloom unpredictably and worth asking guides about.' },
    { n: 'The siamang',
      d: 'The largest gibbon, which calls at dawn in a duet audible for two kilometres. You will hear it before you see it.' }
  ],
  when: 'May to September is drier, though Aceh’s rain pattern differs from North Sumatra’s and it rains in most months.',
  stay: 'Four nights minimum, a week to do two access points.',
  move: 'Medan for Bukit Lawang and Tangkahan, Kutacane for Ketambe. Guides are mandatory in the park.',
  eat: 'Guesthouse food. Acehnese curry at Kutacane, which is distinct from the rest of Sumatra and much better.'
},

'FLO-kelimutu': {
  intro: [
    'Kelimutu is a volcano in central Flores with three crater lakes at its summit at about sixteen hundred metres, and the lakes are different colours and change colour independently over months and years. One is usually turquoise, one green, one black or dark red, and they have each been through most of the range.',
    'The mechanism is chemical rather than optical: each crater has its own set of fumaroles feeding different minerals and gases into the water, and the oxidation state of iron compounds in particular shifts the colour. Two of the lakes are adjacent, separated by a thin wall, and are often different colours at the same time, which is the part that makes no intuitive sense until the chemistry is explained.',
    'The local Lio people hold that the souls of the dead go into the lakes, sorted by how they lived, and the lakes have names reflecting that: the lake of old people, the lake of young men and maidens, the lake of the bewitched. Access is from Moni village, a thirty-minute drive up and a twenty-minute walk, and everyone goes for sunrise, when the mist often means you see nothing at all for the first hour.'
  ],
  see: [
    { n: 'The three lakes',
      d: 'Different colours, changing independently over months. Two sit side by side separated by a thin wall.' },
    { n: 'The viewpoint',
      d: 'A short climb from the car park with all three visible, which is where everyone is at six in the morning.' },
    { n: 'The mist',
      d: 'Fills the craters most mornings and clears between seven and nine. Allow for it rather than being disappointed.' },
    { n: 'Moni',
      d: 'The village below, with a hot spring, a waterfall and a weaving market, and the base for the trip.' },
    { n: 'The Lio weaving',
      d: 'Ikat cloth woven in the villages around Moni, with motifs specific to each, sold at the market.' },
    { n: 'The drive from Ende',
      d: 'Two hours through rice terraces and up the ridge, which is some of the best scenery on Flores.' }
  ],
  when: 'April to November. The road is poor in the wet season and the mornings are more often clouded out.',
  stay: 'A night at Moni, with a four thirty start.',
  move: 'Fifty kilometres from Ende, or four hours from Labuan Bajo. A car or a motorbike from Moni.',
  eat: 'Moni has a handful of warungs. Flores coffee is grown on these slopes and is worth buying.'
},

'NSW-lembeh': {
  intro: [
    'Lembeh Strait is a narrow channel between the Sulawesi mainland and Lembeh island, and it is the best muck diving site in the world. Muck diving means going down on black volcanic sand and rubble with almost no coral and looking very carefully at very small things, and it is a specialist taste that people either take to completely or do not.',
    'What is there is the strangest marine life anywhere: hairy frogfish, mimic octopus, flamboyant cuttlefish, wonderpus, Ambon scorpionfish, blue-ringed octopus, hairy shrimp, several species of pygmy seahorse, and the Pontohi and Coleman shrimp named after the local guides and photographers who found them. Several species were first described from this strait.',
    'The diving is shallow, slow and almost always with a guide whose job is to find things you would swim straight over. It is a photographer’s destination above all, and the resorts are set up for that with camera rooms and tanks. The usual trip pairs Lembeh with Bunaken on the other side of Manado, which gives walls and turtles alongside the muck, and the two are an hour and a half apart.'
  ],
  see: [
    { n: 'The mimic octopus',
      d: 'Which imitates a flounder, a lionfish and a sea snake. Lembeh is the most reliable place in the world to see one.' },
    { n: 'Hairy frogfish',
      d: 'Which walk on modified fins and lure prey. Common here and almost nowhere else.' },
    { n: 'Flamboyant cuttlefish',
      d: 'Ten centimetres, poisonous, and pulsing with colour. The single most photographed animal in the strait.' },
    { n: 'The guides',
      d: 'The spotting is the whole dive. The Lembeh guides find things you would swim straight past, and several species bear their names.' },
    { n: 'Night diving',
      d: 'Which is when the strangest things come out, including the Bobbit worm. Most resorts run it.' },
    { n: 'Bunaken',
      d: 'Ninety minutes away on the other side of Manado, with walls and turtles, which is the opposite kind of diving.' }
  ],
  when: 'All year. July to September is cooler and has the best conditions; the critter life does not have a season.',
  stay: 'Five nights minimum. Muck diving rewards repetition.',
  move: 'Fly to Manado, then ninety minutes by road and a short boat. Resorts arrange everything.',
  eat: 'At the resort. Manado cooking is the hottest in the country and the resorts tone it down, so ask for it properly made.'
},

'YOG-merapi': {
  intro: [
    'Merapi is thirty kilometres north of Yogyakarta, it is two thousand nine hundred and thirty metres high, and it is one of the most active volcanoes in the world. It has erupted in some form in most years since records began and has had major eruptions roughly every ten to fifteen years. The 2010 eruption killed over three hundred and fifty people and displaced three hundred and fifty thousand.',
    'The thing that makes Merapi dangerous is not lava but pyroclastic flows, locally called wedhus gembel, shaggy goat, after the appearance of the ash cloud. These are avalanches of hot gas and rock moving at well over a hundred kilometres an hour, and they are what destroyed the villages on the southern flank in 2010. The exclusion zones are real and are enforced.',
    'What visitors do is a jeep tour of the 2010 damage zone on the south side: the village of Kinahrejo where the volcano’s traditional gatekeeper died refusing to leave, a house where the contents were fused by heat and is kept as a museum, bunkers where two people suffocated, and the lava fields. Climbing to the summit was banned after 2010 and partial climbs to Pasar Bubar depend on the current alert level.'
  ],
  see: [
    { n: 'The jeep tour',
      d: 'Through the 2010 damage zone on the south flank: the destroyed villages, the lava fields and the bunkers.' },
    { n: 'The Sisa Hartaku museum',
      d: 'A house kept as the 2010 flow left it, with melted household objects and a cow’s skeleton. Genuinely affecting.' },
    { n: 'Kinahrejo',
      d: 'The village where Mbah Maridjan, the volcano’s traditional gatekeeper, died in 2010 refusing to evacuate.' },
    { n: 'The summit view from Kaliurang',
      d: 'On a clear morning, which in practice means before eight o’clock, from the southern slope villages.' },
    { n: 'Climbing',
      d: 'The summit has been closed since 2010. Partial climbs depend on the alert level; check with the volcanology agency.' },
    { n: 'The Merapi Museum',
      d: 'At Kaliurang, which explains the eruption history and the monitoring, and is a good hour in bad weather.' }
  ],
  when: 'May to September. Early morning for any chance of a clear summit. Check the alert level before going up.',
  stay: 'Half a day from Yogyakarta.',
  move: 'Thirty kilometres north of Yogyakarta. Jeep tours are booked at Kaliurang or through Yogyakarta guesthouses.',
  eat: 'Kaliurang has warungs doing jadah tempe, a sticky rice and tempeh snack that is specifically a mountain thing here.'
},

'PAP-misool': {
  intro: [
    'Misool is the southernmost of the four large islands of Raja Ampat, and it is both the best diving in the archipelago and the hardest to reach. It is four to five hours by boat from Sorong, there are no scheduled services, and accommodation is one well-known eco resort, a handful of homestays and liveaboards.',
    'The reason divers rate it above the central area is the no-take zone. A marine reserve was established here in 2005 by the resort in agreement with the local clans, who hold customary rights over the reefs, and twenty years of protection has produced fish biomass and shark numbers that are visibly different from the rest of the archipelago. Blacktip and grey reef sharks are common and oceanic mantas pass through.',
    'Above water the island is karst: undercut limestone cones, hidden lagoons reached through tunnels at low tide, and a cave with handprints and figures painted in red ochre, thought to be several thousand years old. The lagoons and the rock art are what the non-divers do, and they are worth the journey on their own.'
  ],
  see: [
    { n: 'Magic Mountain',
      d: 'A seamount with an oceanic manta cleaning station on top. The signature dive of southern Raja Ampat.' },
    { n: 'The no-take zone',
      d: 'Protected since 2005 by agreement with the local clans, and the difference in fish biomass is obvious underwater.' },
    { n: 'The rock art',
      d: 'Red ochre handprints and figures on a cliff face, several thousand years old, reached by boat.' },
    { n: 'The hidden lagoons',
      d: 'Reached through tunnels in the limestone at the right state of tide, with still water inside and cones all round.' },
    { n: 'Boo Windows',
      d: 'A dive site where two holes through a limestone islet frame the light, which is the most photographed site here.' },
    { n: 'The sharks',
      d: 'Blacktip and grey reef in numbers, which is what two decades of protection looks like.' }
  ],
  when: 'October to April. July to September the crossing is rough and most operators move north or stop.',
  stay: 'A week, because the journey is most of two days.',
  move: 'Four to five hours by boat from Sorong, arranged by the resort or liveaboard. There are no scheduled services.',
  eat: 'At the resort or aboard. There is nothing else on the island.'
},

'LBK-rinjani': {
  intro: [
    'Mount Rinjani is three thousand seven hundred and twenty-six metres, the second highest volcano in Indonesia, and the climb is the hardest thing most trekkers do in the country. It is not technical but it is relentless: steep volcanic scree, a crater rim camp at two thousand six hundred metres with nights near freezing, and a summit push on loose ash that slides back half a step for every step forward.',
    'The crater holds Segara Anak, a lake six kilometres across at two thousand metres, with a new cone, Barujari, growing inside it, and hot springs at the lake edge where the river runs out. The usual route is two or three days: up from Senaru or Sembalun to the rim, down to the lake, over the other rim and out. The three-day version with the summit is the full trip.',
    'It is run as a commercial trekking industry with porters carrying everything in woven baskets on shoulder poles, and the conditions those porters work in have been a matter of criticism. Choose an operator that pays and equips them properly. The mountain closes for the wet season, usually January to March, and closes at short notice for volcanic activity.'
  ],
  see: [
    { n: 'Segara Anak',
      d: 'A lake six kilometres across inside the crater at two thousand metres, with a new cone growing in it.' },
    { n: 'The summit at sunrise',
      d: 'Three thousand seven hundred and twenty-six metres, up loose ash in the dark, with Bali and Sumbawa from the top.' },
    { n: 'The hot springs',
      d: 'At the lake edge where the outflow runs, which is where you sit after the descent from the rim.' },
    { n: 'The rim camp',
      d: 'Two thousand six hundred metres, with the lake below and the summit above. Cold, windy and worth it.' },
    { n: 'The Sembalun approach',
      d: 'Longer and gentler on the way up than Senaru, with open grassland and the crater rim ahead of you all day.' },
    { n: 'Sendang Gile',
      d: 'Waterfalls at Senaru at the bottom of the mountain, which is where most people recover the next day.' }
  ],
  when: 'April to December. Closed roughly January to March for the wet season, and at short notice for volcanic activity.',
  stay: 'Three days for the full trek with the summit, two without.',
  move: 'Senaru or Sembalun on Lombok. Book an operator that pays and equips its porters; the differences are real.',
  eat: 'Whatever the porters cook at camp, which is more than you expect. Lombok ayam taliwang, grilled chilli chicken, afterwards.'
},

'BLI-nusa-penida': {
  intro: [
    'Nusa Penida is an island twenty kilometres off the southeast coast of Bali, and it is geologically and culturally different from the main island: dry limestone rather than volcanic, with cliffs on the south coast dropping two hundred metres into the sea, and a reputation in Balinese belief as the home of Ratu Gede Mecaling, a demon king, which is why it was historically a place of exile.',
    'It went from almost unvisited to extremely busy in about five years, driven entirely by two photographs: Kelingking Beach, where a headland shaped like a dinosaur’s neck runs out to a beach reachable by a brutal clamber down a cliff, and Diamond Beach on the east coast with a staircase cut into the rock. Both are now queued for.',
    'The island’s infrastructure has not caught up. The roads are narrow, steep and in poor repair, the scooter accident rate among visitors is high and the medical facilities are limited, and water supply is a genuine problem. The other half of the island is the diving: Manta Point has reef mantas year round, and Crystal Bay is where mola mola, the oceanic sunfish, come up from deep water between July and October.'
  ],
  see: [
    { n: 'Kelingking Beach',
      d: 'The headland everyone photographs. The climb down is steep, unprotected and genuinely dangerous in the wet.' },
    { n: 'Manta Point',
      d: 'Reef mantas at a cleaning station, year round, by boat. Snorkelling works and diving is better.' },
    { n: 'Crystal Bay',
      d: 'Where mola mola come up from deep water between July and October. Cold thermoclines and strong current.' },
    { n: 'Diamond Beach',
      d: 'On the east coast, with a staircase cut into the cliff, and the queue that goes with it.' },
    { n: 'Angel’s Billabong and Broken Beach',
      d: 'A natural pool and a collapsed sea arch on the west coast, both a short walk from the same car park.' },
    { n: 'The interior',
      d: 'Dry limestone villages with no tourism at all, ten minutes off the main loop, which is most of the island.' }
  ],
  when: 'April to October. The south coast is dangerous in swell and the roads are bad in rain.',
  stay: 'Two nights, which is better than the day trip everyone does.',
  move: 'Fast boat from Sanur, forty-five minutes. Hire a driver rather than a scooter; the roads and the accident rate justify it.',
  eat: 'Warungs in Toyapakeh and Ped. Carry water; supply on the island is limited.'
},

'FLO-padar': {
  intro: [
    'Padar is an island between Komodo and Rinca, and it is there for one thing: a ridge walk of about half an hour that ends with three bays visible at once, each curving away below you, one with white sand, one with black and one with grey. It is the single most reproduced image of eastern Indonesia.',
    'The climb is a stepped path, now largely made up with concrete and timber, rising about two hundred metres from the jetty through dry grass and scrub with no shade whatever. It takes twenty-five to forty minutes depending on fitness and heat, and everybody does it either at sunrise or at sunset, which means there is a queue at the viewpoint in season.',
    'The island has no water, no accommodation and no dragons: Komodo dragons were present historically and are now absent, probably because the deer population crashed. Boats stop here as part of the standard Komodo park itinerary from Labuan Bajo, usually at first light on a day trip or an overnight. The beaches are good for swimming and the pink-tinted one on the east side is worth the detour.'
  ],
  see: [
    { n: 'The ridge viewpoint',
      d: 'Half an hour up stepped path with no shade, ending with three bays in one view. The photograph of the region.' },
    { n: 'Sunrise',
      d: 'Which is what the overnight boats are for, arriving at the jetty before five and climbing in the dark.' },
    { n: 'The three bays',
      d: 'White, black and grey sand within a few hundred metres of each other, which is the odd part.' },
    { n: 'Swimming off the jetty',
      d: 'Clear, deep and usually calm, which is the reward for the climb back down.' },
    { n: 'The pink beach on the east side',
      d: 'Coloured by broken red coral, a short boat move round the island, with snorkelling off it.' },
    { n: 'No shade and no water',
      d: 'Carry both. The island has neither and people are regularly in trouble on the climb at midday.' }
  ],
  when: 'April to November. The park is in the dry belt so the island is brown, which is part of the look.',
  stay: 'Two hours, within a Komodo park trip.',
  move: 'By boat from Labuan Bajo, as part of a day trip or an overnight. There is no accommodation on the island.',
  eat: 'On the boat. Nothing on Padar at all.'
},

'PAP-piaynemo': {
  intro: [
    'Piaynemo is a viewpoint in the Fam islands in northern Raja Ampat, and it is the accessible version of the karst lagoon landscape that Wayag has at larger scale and four hours further out. A boardwalk and a stair of about three hundred steps climb a limestone cone to a platform, and below it is a lagoon with a cluster of undercut mushroom islands in water that shades from clear to pale green.',
    'It takes two to three hours by boat from Waisai, which makes it a comfortable day trip rather than an expedition, and the climb is ten minutes on built steps rather than a scramble. That combination is why almost every visitor to Raja Ampat does Piaynemo and relatively few do Wayag.',
    'There is a second platform a little higher with a different angle, a hidden lagoon nearby called Telaga Bintang, star lagoon, which is a star-shaped pool of still water seen from another short climb, and good snorkelling off the boat around the islets. The jetty at Piaynemo has a resident school of fish and a couple of blacktip pups in the shallows.'
  ],
  see: [
    { n: 'The main viewpoint',
      d: 'Three hundred built steps to a platform over a lagoon of mushroom islands. Ten minutes up.' },
    { n: 'Telaga Bintang',
      d: 'A star-shaped lagoon seen from a short rough climb nearby, which fewer people bother with.' },
    { n: 'Snorkelling the islets',
      d: 'Off the boat around the cones, with good coral in shallow water and almost no current.' },
    { n: 'The jetty',
      d: 'With a resident fish school and blacktip pups in the shallows underneath it.' },
    { n: 'The second platform',
      d: 'A little higher and further along, with a different angle on the lagoon and fewer people on it.' },
    { n: 'Comparing with Wayag',
      d: 'Same landscape, larger and emptier, four hours further out. Piaynemo is the version you can do in a day.' }
  ],
  when: 'October to April. July to September the crossing is often too rough.',
  stay: 'A full day from Waisai.',
  move: 'Two to three hours by boat from Waisai. Arranged through any homestay or resort. The conservation levy is checked.',
  eat: 'Packed by the boat. There is nothing on the island.'
},

'ACE-pulau-weh': {
  intro: [
    'Pulau Weh is a small volcanic island off the northern tip of Sumatra, and Kilometre Zero, the official westernmost point of Indonesia, is marked by a monument on it. It is in Aceh, which is the only province in Indonesia under sharia law, and that shapes a visit: alcohol is not sold, modest dress is expected outside the dive resorts, and Friday afternoons are quiet.',
    'The diving is the reason people come. The island sits where the Andaman Sea meets the Indian Ocean, the drop-offs are steep, and there is a volcanic vent at Pria Laot where bubbles come up through the sand. The best-known site is the wreck of the Sophie Rickmers, a German freighter scuttled in 1940, which lies between thirty and fifty-five metres and is a technical dive. Rubiah Sea Garden is the shallow one, good for snorkelling.',
    'Above water it is a quiet island of about twenty-five thousand people with a volcanic interior, hot springs, and two beach areas: Iboih, which is where the dive shops and the backpacker accommodation are, and Gapang, which is quieter. The 2004 tsunami hit Aceh harder than anywhere, with over a hundred and twenty thousand dead in the province, and the museum in Banda Aceh on the way through is worth the stop.'
  ],
  see: [
    { n: 'The diving at Iboih',
      d: 'Steep drop-offs where two oceans meet, with good visibility and far fewer divers than Bali or Sulawesi.' },
    { n: 'Rubiah Sea Garden',
      d: 'Shallow reef off a small island opposite Iboih, snorkelled from a boat, and the easy introduction.' },
    { n: 'Kilometre Zero',
      d: 'The official westernmost point of Indonesia, with a monument, at the far end of the island.' },
    { n: 'Pria Laot',
      d: 'A volcanic vent on the sea floor where gas bubbles up through the sand. A strange dive.' },
    { n: 'The Sophie Rickmers',
      d: 'A German freighter scuttled in 1940, lying between thirty and fifty-five metres. Technical divers only.' },
    { n: 'The Banda Aceh tsunami museum',
      d: 'On the way through on the mainland, which puts the whole province in context and should not be skipped.' }
  ],
  when: 'February to April and September to November. The wet season here runs September to January, which is the reverse of Java.',
  stay: 'Four nights.',
  move: 'Fly to Banda Aceh, then a forty-five minute fast ferry or two-hour slow one to Balohan.',
  eat: 'Acehnese curry, which is the best food in Sumatra, and mie Aceh, a thick spiced noodle dish. No alcohol on the island.'
},

'FLO-rinca': {
  intro: [
    'Rinca is the second large island of Komodo National Park and it is where most visitors actually see dragons, because the population density is higher than on Komodo island, the walking trails are shorter, and the boat journey from Labuan Bajo is only two hours rather than four.',
    'The landscape is savannah rather than forest: dry grass, lontar palms and bare hills, which makes the animals easier to spot and gives the island a look closer to east Africa than to the rest of Indonesia. The dragons congregate around the ranger station because of the kitchen, which is honest if slightly disappointing, and the longer trails get you to wild ones.',
    'There are three trail lengths and the medium one, about two hours, is the right choice: it climbs a ridge with the bay below and passes nests, which are mounds the females guard for months. Water buffalo, Timor deer, wild boar and long-tailed macaques are all common. A new visitor centre on raised walkways opened in 2022 and was criticised locally for its cost and its effect on the animals, which is a live argument worth knowing about.'
  ],
  see: [
    { n: 'The dragons',
      d: 'Higher density than Komodo island and shorter trails. Several are usually near the ranger station.' },
    { n: 'The medium trail',
      d: 'Two hours up a ridge and round, past nest mounds, with the bay below. The best of the three options.' },
    { n: 'The nests',
      d: 'Mounds the females dig and guard for months. The rangers will point out which are active.' },
    { n: 'The savannah',
      d: 'Dry grass and lontar palms, which looks more like east Africa than anywhere else in Indonesia.' },
    { n: 'The other wildlife',
      d: 'Water buffalo, Timor deer, boar and macaques, all common, and all of them dragon prey.' },
    { n: 'The new walkways',
      d: 'Opened 2022 and locally controversial. Ask about it; the argument about the park’s development is ongoing.' }
  ],
  when: 'April to November. The dry season is when the island is at its most savannah-like and the dragons most active.',
  stay: 'Three hours on the island, within a park trip.',
  move: 'Two hours by boat from Labuan Bajo. A ranger walk is compulsory. Park fees change, so confirm the current rate.',
  eat: 'On the boat. Labuan Bajo afterwards for grilled fish on the waterfront.'
},

'NSU-samosir': {
  intro: [
    'Samosir is an island in the middle of Lake Toba roughly the size of Singapore, pushed up by the resurgent dome of the caldera floor after the great eruption, and it is the heart of Toba Batak country. The population is Batak and Christian, which makes it quite unlike anywhere else in Sumatra, and the churches are as prominent as the mosques are elsewhere.',
    'Tuk Tuk is the peninsula on the east side where almost all the accommodation is, a cluster of guesthouses along the shore with gardens running down to the water, and it has been a travellers’ stop since the 1970s. The water is cool, clean and deep and you swim off jetties, which is the main thing people do.',
    'The island itself rewards a motorbike. There are Batak villages with traditional houses, the stone chairs at Ambarita, the sarcophagi at Tomok, a highland plateau in the middle at around twelve hundred metres with pine and grazing, hot springs at Pangururan where the island nearly meets the shore, and roads round the perimeter with almost no traffic. A loop takes most of a day.'
  ],
  see: [
    { n: 'Swimming off a jetty at Tuk Tuk',
      d: 'Cool, clean, deep lake water. The simplest and best thing to do on Samosir.' },
    { n: 'Ambarita',
      d: 'Stone chairs and an execution block in a village compound, with a guide who will tell you the cannibal version.' },
    { n: 'Tomok',
      d: 'Batak stone sarcophagi with carved faces, behind a long row of souvenir stalls.' },
    { n: 'The island loop by motorbike',
      d: 'Most of a day round the perimeter, through villages with no tourism and up onto the central plateau.' },
    { n: 'The highland plateau',
      d: 'Twelve hundred metres in the middle of the island, with pine, grazing and views down to the lake.' },
    { n: 'Pangururan hot springs',
      d: 'On the west side where the island nearly joins the shore, sulphurous and used by locals.' }
  ],
  when: 'May to September is drier. The lake is cool in any month because of the altitude.',
  stay: 'Three nights.',
  move: 'Ferry from Parapat to Tuk Tuk, about an hour, several a day. Silangit airport is two hours from Parapat.',
  eat: 'Batak food including pork, which is unusual in Indonesia. Arsik, carp with andaliman pepper, and saksang.'
},

'KAL-tanjung-puting': {
  intro: [
    'Tanjung Puting is a national park of about four thousand square kilometres in the southwest of Borneo, and it is where Birute Galdikas began studying orangutans in 1971, in a research camp she called Camp Leakey. It holds something like six thousand Bornean orangutans along with proboscis monkeys, gibbons, macaques, clouded leopard and over two hundred bird species.',
    'The way you see it is by klotok, a wooden houseboat named for the sound its engine makes, which you hire with a crew and a guide for two or three days. You go up the Sekonyer river at walking pace, sleep on the open upper deck under a mosquito net, and stop at feeding platforms where rangers put out bananas and the orangutans come in.',
    'The feeding stations are honest about what they are: a conservation tool for released and rehabilitated animals that also makes sightings reliable. Camp Leakey is the furthest up and has the longest-studied individuals, several of whom are named and have been known for decades. The river itself is the best part: proboscis monkeys in the trees at dusk, fireflies, and a black-water tributary with nipa palm closing overhead.'
  ],
  see: [
    { n: 'A klotok trip',
      d: 'Two or three days on a wooden houseboat up the Sekonyer, sleeping on deck. The only way to do this park.' },
    { n: 'Camp Leakey',
      d: 'The research station established in 1971, with the longest-studied wild orangutans in the world.' },
    { n: 'The feeding platforms',
      d: 'Three of them along the river, with afternoon feeds, which is where sightings are essentially guaranteed.' },
    { n: 'Proboscis monkeys',
      d: 'In the riverside trees towards dusk, endemic to Borneo, with a nose that defies description.' },
    { n: 'The black-water tributary',
      d: 'A narrow side channel with nipa palm closing overhead, which the klotok can just get up.' },
    { n: 'Sleeping on deck',
      d: 'Under a net on the open upper deck with the forest noise around you. This is what people remember.' }
  ],
  when: 'May to September. Kalimantan is wet for much of the year and the river rises substantially.',
  stay: 'Three days and two nights aboard.',
  move: 'Fly to Pangkalan Bun, then to Kumai where the klotoks are. Book the boat and guide in advance.',
  eat: 'Cooked aboard by the boat’s own cook, three meals a day, and much better than you would expect.'
},

'PAP-baliem': {
  intro: [
    'The Baliem Valley is a highland basin at about sixteen hundred metres in the central mountains of Papua, sixty kilometres long, and it was unknown to the outside world until an American zoological expedition flew over it in 1938 and found a densely farmed valley with a population of tens of thousands that nobody had recorded.',
    'The people are Dani, Lani and Yali, and the valley has been subject to missionary activity, Indonesian government integration programmes and resource conflict since the 1950s. Visitors should understand that they are in a politically sensitive region: a travel permit, the surat keterangan jalan, is required and is obtained in Wamena, and the security situation varies and should be checked before travelling.',
    'What draws people is the walking and the culture. Trails go between villages up side valleys where traditional round thatched houses, honai, are still built and used, suspension bridges of rattan cross the rivers, and the agriculture is intensive sweet potato cultivation on hand-dug terraces. The Baliem Valley Festival in August is a staged event with mock battles and pig feasts, criticised by some as a performance and valued by others as a reason the traditions are maintained.'
  ],
  see: [
    { n: 'Trekking the side valleys',
      d: 'Three to six days between villages, staying in honai, with rattan suspension bridges and hand-dug terraces.' },
    { n: 'The Dani villages',
      d: 'Round thatched honai in walled compounds, with men’s and women’s houses and a pig enclosure.' },
    { n: 'Wamena market',
      d: 'Where the valley trades: sweet potato, pig, tobacco and net bags. Ask before photographing anybody.' },
    { n: 'The mummies',
      d: 'Smoked ancestral mummies kept in a few villages, shown for a fee, which is a transaction worth being honest about.' },
    { n: 'The Baliem Valley Festival',
      d: 'August, with mock battles and pig feasts. Staged, and argued about, and the main reason the skills survive.' },
    { n: 'The permit',
      d: 'Required, obtained in Wamena, and checked. Confirm the current security position before you book flights.' }
  ],
  when: 'May to September is drier. The valley is at sixteen hundred metres so it is cool, and it rains most afternoons.',
  stay: 'A week, with four or five days trekking.',
  move: 'Fly to Wamena from Jayapura. Guides and porters arranged there, along with the travel permit.',
  eat: 'Sweet potato, which is the staple, and whatever your guide arranges. Wamena has a few simple places.'
},

'MAL-banda': {
  intro: [
    'The Banda Islands are a group of ten small volcanic islands in the middle of the Banda Sea, and for two centuries they were the only source of nutmeg and mace in the world. That made them, for a period, among the most valuable pieces of territory on earth, and the Dutch fought the English, the Portuguese and the islanders themselves for control of them.',
    'The history is brutal and specific. In 1621 Jan Pieterszoon Coen, the Dutch governor-general, broke Bandanese resistance by killing or deporting most of the population of Banda Neira, around fourteen thousand people, and replaced them with enslaved labourers working the groves under Dutch planters. The Treaty of Breda in 1667 saw England trade its claim on Run, one of these islands, for Manhattan.',
    'What is left is a remarkable landscape of colonial buildings, two Dutch forts, nutmeg groves under kanari trees, and the perfect cone of Gunung Api rising out of the sea beside the main town. It is also superb diving, on a wall that drops off within metres of the shore. It is hard to reach, which is why it is empty: flights to Banda Neira are small and irregular and the ferry from Ambon takes six to twelve hours.'
  ],
  see: [
    { n: 'Fort Belgica',
      d: 'A pentagonal Dutch fort of 1611 above Banda Neira, restored, with the whole archipelago from the bastions.' },
    { n: 'Gunung Api',
      d: 'A six-hundred-metre cone rising straight out of the sea, climbable in about three hours, last erupted 1988.' },
    { n: 'The nutmeg groves',
      d: 'Still worked, under kanari shade trees, on Banda Besar and Run. Growers will show you the processing.' },
    { n: 'Diving the wall',
      d: 'A drop-off within metres of the shore, with lava flows from 1988 now colonised by coral.' },
    { n: 'Run',
      d: 'The island England traded for Manhattan in 1667. A few hundred people, nutmeg, and nothing else.' },
    { n: 'The Hatta and Sjahrir houses',
      d: 'Where two of Indonesia’s founding figures were exiled in the 1930s, kept as museums.' }
  ],
  when: 'September to April, which is the dry season here and the reverse of Java. May to August is the wet monsoon.',
  stay: 'Four nights, and allow slack for transport.',
  move: 'Small flights or a six to twelve hour ferry from Ambon. Both are unreliable; build in spare days.',
  eat: 'Fish, and nutmeg in everything, including a nutmeg jam and a candied nutmeg fruit that is specific to the islands.'
},

'JKT-national-museum': {
  intro: [
    'The National Museum of Indonesia in Jakarta, known locally as the Elephant Museum after the bronze elephant Rama V of Siam gave it in 1871, holds the best collection of the archipelago’s material culture anywhere, from Java Man to the Hindu-Buddhist sculpture of central Java to the textiles and metalwork of every major island group.',
    'The sequence worth following is chronological. The prehistory gallery has casts of Homo erectus material from Sangiran and Trinil, including the skull Eugene Dubois found in 1891, which was the first fossil evidence of a human ancestor outside Europe. Then the Hindu-Buddhist stone sculpture, which is the strongest part: large pieces from Java and Sumatra including a four-metre Bhairava from Padang Roco.',
    'The ethnographic collections cover textiles, which is where Indonesia is strongest of all: ikat from Sumba and Flores, songket from Palembang, batik from Java, with the techniques explained. There is also a gold and treasure room with Javanese and Sumatran regalia. A fire in 2023 damaged part of the building and closed several galleries; it reopened progressively, so check what is accessible.'
  ],
  see: [
    { n: 'The Hindu-Buddhist sculpture',
      d: 'Large stone pieces from Java and Sumatra, including a four-metre Bhairava. The strongest part of the museum.' },
    { n: 'The Java Man material',
      d: 'Casts and finds from Sangiran and Trinil, including the 1891 skull that was the first hominin fossil found outside Europe.' },
    { n: 'The textiles',
      d: 'Ikat, songket and batik from across the archipelago, with the techniques explained properly.' },
    { n: 'The treasure room',
      d: 'Javanese and Sumatran gold regalia, on a separate controlled entry.' },
    { n: 'The Prajnaparamita',
      d: 'A thirteenth-century east Javanese figure of the goddess of transcendent wisdom, and the finest single object here.' },
    { n: 'The bronze elephant',
      d: 'Given by Rama V of Siam in 1871, which is why the museum has its local nickname.' }
  ],
  when: 'Any month, and it is indoors and air conditioned, which matters in Jakarta. Closed Mondays.',
  stay: 'Three hours.',
  move: 'On Merdeka Square, with its own MRT stop. Check which galleries are open after the 2023 fire.',
  eat: 'Into the old town at Kota Tua, or the Sabang street food area, which is twenty minutes away.'
},

'BAN-ujung-kulon': {
  intro: [
    'Ujung Kulon is a national park on the southwestern tip of Java and it is the last place on earth where the Javan rhinoceros survives. There are around seventy-five of them, all here, and the species was reduced to this single population by hunting and habitat loss. It was the first Indonesian site inscribed by UNESCO.',
    'Seeing one is effectively impossible and you should go without expecting it. The rhinos are in dense lowland forest in the interior, they are monitored by camera trap, and the areas they use are closed. What is open is the coast, the Peucang and Handeuleum islands, the Cidaon grazing ground where banteng, the wild cattle, come out at dawn and dusk, and the Cigenter river.',
    'The park also preserves the lowland rainforest that once covered most of Java and almost nowhere else does, partly because the 1883 Krakatoa eruption sterilised the peninsula and depopulated it. Access is by boat from Tamanjaya or Sumur, there is simple accommodation on Peucang island, and the standard trip is three days by boat, on foot and by canoe. Green turtles nest on the beaches.'
  ],
  see: [
    { n: 'Cidaon',
      d: 'A grazing clearing where banteng, the Javan wild cattle, and peafowl come out at dawn and dusk.' },
    { n: 'Peucang island',
      d: 'Where the park accommodation is, with deer and macaques on the lawns and good snorkelling off the beach.' },
    { n: 'The Cigenter river',
      d: 'Canoed upstream through mangrove and lowland forest, which is the best chance of seeing anything large.' },
    { n: 'The lowland rainforest',
      d: 'The last substantial tract on Java, which is the real significance of the park beyond the rhino.' },
    { n: 'Tanjung Layar',
      d: 'The southwestern point, with a lighthouse and the surf of the Indian Ocean, a long walk from Tamanjaya.' },
    { n: 'The rhinos',
      d: 'Seventy-five left, all here, monitored by camera trap, in closed areas. You will not see one, and that is the point.' }
  ],
  when: 'April to September. The sea crossing is rough and often cancelled from November to March.',
  stay: 'Three days and two nights.',
  move: 'Six to eight hours west of Jakarta by road to Tamanjaya or Sumur, then by boat. Permits and guides arranged at the park office.',
  eat: 'At the Peucang guesthouse, which is basic. Carry supplies if you are fussy.'
},

'BLI-uluwatu': {
  intro: [
    'Uluwatu is a temple on a cliff seventy metres above the Indian Ocean at the southwestern tip of Bali, and it is one of the six sad kahyangan, the temples the Balinese regard as the spiritual pillars of the island. The present structure dates mainly from the eleventh century and is attributed to the Javanese sage Empu Kuturan.',
    'The setting is the whole thing. The temple sits on the lip of the cliff with the swell breaking directly below, and a path runs along the clifftop in both directions with the ocean on one side. The inner courtyards are closed to non-worshippers, which is the case at every major Balinese temple, and what visitors see is the outer precinct and the walk.',
    'Two practical notes. The resident macaques are aggressive and professionally expert at taking sunglasses, hats, phones and anything else loose, and they will not give them back without a transaction involving a ranger and some fruit. And the kecak dance performed at the clifftop amphitheatre at sunset, a chanted Ramayana with a chorus of fifty men and no instruments, is genuinely worth doing, needs booking, and the queue starts well before the five thirty performance.'
  ],
  see: [
    { n: 'The kecak at sunset',
      d: 'A chanted Ramayana with fifty men and no instruments, in a clifftop amphitheatre. Book ahead; it sells out.' },
    { n: 'The clifftop path',
      d: 'Running both ways from the temple seventy metres above the swell, which is better than the temple itself.' },
    { n: 'The temple',
      d: 'Eleventh century, one of the six spiritual pillars of Bali. Inner courtyards are for worshippers only.' },
    { n: 'The surf below',
      d: 'Uluwatu is one of the great reef breaks in the world. Watch it from the cliff, or from the cave at Suluban.' },
    { n: 'The monkeys',
      d: 'Aggressive and expert thieves. Wear nothing loose and keep your phone away. They take sunglasses as a matter of course.' },
    { n: 'The Bukit beaches',
      d: 'Padang Padang, Bingin and Suluban, all within fifteen minutes, all reached down cliff stairs.' }
  ],
  when: 'April to October. Sunset, for both the light and the dance. Sarong provided at the gate.',
  stay: 'Three hours including the performance.',
  move: 'Forty-five minutes from Kuta on the Bukit peninsula. Traffic in the late afternoon is heavy; leave early.',
  eat: 'Jimbaran, twenty minutes north, where the seafood warungs put tables on the sand and grill what you point at.'
},

'BLI-amed': {
  intro: [
    'Amed is not one village but a string of about seven along ten kilometres of the northeast coast of Bali, in the rain shadow of Mount Agung, which makes it dry and brown where the rest of the island is green. The coast here is black volcanic sand and pebble, the water drops off fast, and the whole stretch is quiet in a way the south of Bali has not been for forty years.',
    'The industry is salt and fish. Salt is still made in pans along the shore by evaporating sea water in hollowed palm trunks, which is a labour-intensive traditional method now largely gone elsewhere, and the jukung, outrigger canoes with triangular sails, go out at four in the morning and are drawn up on the sand by seven.',
    'The diving is the main draw. The wreck of the USAT Liberty at Tulamben, fifteen minutes north, is a Second World War cargo ship lying in five to thirty metres about thirty metres off a pebble beach, which makes it the most accessible large wreck dive in Asia and one of the most dived sites in the world. Amed itself has a Japanese patrol boat wreck in shallow water, good drift diving, and a reef you can snorkel from the beach.'
  ],
  see: [
    { n: 'The USAT Liberty',
      d: 'A 1942 wreck in five to thirty metres, thirty metres off the beach at Tulamben. Shore entry, no boat needed.' },
    { n: 'The Japanese wreck',
      d: 'A patrol boat in shallow water off Banyuning, snorkellable, which almost nobody bothers with.' },
    { n: 'The salt pans',
      d: 'Sea water evaporated in hollowed palm trunks along the shore, a method largely gone elsewhere. Growers will explain it.' },
    { n: 'Sunrise over Lombok',
      d: 'Looking east across the strait with Rinjani on the horizon, from any of the black beaches.' },
    { n: 'The jukung fleet',
      d: 'Outriggers with triangular sails going out at four and drawn up on the sand by seven.' },
    { n: 'Jemeluk bay',
      d: 'The best snorkelling straight off a beach on this coast, with a reef within swimming distance.' }
  ],
  when: 'April to October. This coast is in rain shadow so it is drier than the rest of Bali year round.',
  stay: 'Four nights.',
  move: 'Three hours from the airport on the east coast road. A scooter for the string of villages; there is no other transport.',
  eat: 'Grilled fish at the warungs on the beach, bought off the boats that morning, which is as simple and as good as it sounds.'
},

'PAP-arborek': {
  intro: [
    'Arborek is a single village on a flat coral island about seven hectares in the Dampier Strait, in the middle of Raja Ampat, with around two hundred people on it, and it is the easiest introduction to a Papuan village that the archipelago offers. There are no vehicles, the paths are sand, and the whole island takes fifteen minutes to walk round.',
    'The jetty is the famous thing. Its pilings are covered in soft coral and sponge and the water under it holds a permanent school of fish dense enough to swim into, plus mantas passing through on the current and occasional blacktips. It snorkels as well as it dives, which is unusual, and it is a few steps from the beach.',
    'The village runs a homestay cooperative and a mat-weaving group that makes pandanus hats and baskets, and most of the money from visitors stays here, which is the argument for a homestay over a resort. Facilities are basic: a wooden room on stilts, a bucket shower, three meals of fish and rice, and no electricity for part of the day. Manta Sandy, the cleaning station, is twenty minutes away by boat.'
  ],
  see: [
    { n: 'The jetty',
      d: 'Pilings covered in soft coral with a permanent fish school under them. Snorkels as well as it dives.' },
    { n: 'Manta Sandy',
      d: 'Twenty minutes by boat. A cleaning station where you kneel behind a rock line and wait for reef mantas.' },
    { n: 'A homestay',
      d: 'A wooden room on stilts, a bucket shower, fish and rice three times a day, and the money stays in the village.' },
    { n: 'The weaving group',
      d: 'Pandanus hats and baskets made by the women’s cooperative, sold at the jetty.' },
    { n: 'Walking the island',
      d: 'Fifteen minutes all the way round, on sand paths, with no vehicles and no shops.' },
    { n: 'The Dampier Strait sites',
      d: 'Cape Kri, Sardine Reef and Blue Magic are all within half an hour, which is why people base here.' }
  ],
  when: 'October to April. July to September the strait gets wind and swell.',
  stay: 'Three nights.',
  move: 'An hour and a half by boat from Waisai. Homestays are booked through the Raja Ampat homestay association.',
  eat: 'Whatever the homestay cooks: fish, rice, vegetables, three times a day. Bring snacks if you want variety.'
},

'MAL-banda-neira': {
  intro: [
    'Bandaneira is the main town of the Banda Islands, with perhaps seven thousand people, and it is one of the most intact colonial townscapes in Indonesia because nothing has happened there economically for two hundred years. Dutch planters’ houses with tall shuttered windows, a church of 1852, two forts and the old nutmeg warehouses all stand along a waterfront looking across a narrow channel at the cone of Gunung Api.',
    'The history is heavy and it is not hidden. Fort Belgica above the town was built in 1611. In 1621 the Dutch governor-general Coen had forty-four Bandanese leaders beheaded in the courtyard of the other fort, Nassau, after killing or deporting most of the island’s population, and the site is marked. The Dutch then ran the nutmeg groves with enslaved labour for two centuries.',
    'In the 1930s the Dutch used Bandaneira as a place of internal exile and sent Mohammad Hatta and Sutan Sjahrir here, both of whom became founding figures of independent Indonesia; their houses are museums. The town is also where the diving starts, with a drop-off a few metres from the shore, and where the lava flow from the 1988 eruption of Gunung Api runs into the sea and has been colonised by fast-growing coral.'
  ],
  see: [
    { n: 'Fort Belgica',
      d: 'A pentagonal fort of 1611 on the hill, restored, with the archipelago and Gunung Api from the bastions.' },
    { n: 'Fort Nassau',
      d: 'Below it, ruinous, where the 1621 executions took place. The site is marked and the account is direct.' },
    { n: 'The Hatta and Sjahrir houses',
      d: 'Where two founders of independent Indonesia were exiled in the 1930s, kept as they were.' },
    { n: 'The waterfront',
      d: 'Planters’ houses and warehouses facing the channel, with Gunung Api directly opposite.' },
    { n: 'The 1988 lava flow',
      d: 'Running into the sea on Gunung Api, now covered in fast-grown coral, which is a textbook recolonisation site.' },
    { n: 'The nutmeg',
      d: 'Still grown on Banda Besar across the channel. Growers will show the drying and the mace separation.' }
  ],
  when: 'September to April. The wet monsoon here is May to August, which is the reverse of Java.',
  stay: 'Four nights.',
  move: 'Small irregular flights or a six to twelve hour ferry from Ambon. Build in spare days; both get cancelled.',
  eat: 'Fish, and everything with nutmeg in it, including the jam and the candied fruit, which are made nowhere else.'
},

'WJV-bandung': {
  intro: [
    'Bandung is a city of two and a half million at seven hundred and fifty metres in a volcanic basin in west Java, which makes it noticeably cooler than Jakarta and is why the Dutch built it as a hill station and planned to move the colonial capital here. It never happened, but the architecture did: Bandung has the largest concentration of art deco buildings in the tropics.',
    'The 1920s and 1930s work is the thing to look at. Villa Isola, Gedung Sate with its skewer-shaped finial, the Savoy Homann hotel, the Preanger, and the Jaarbeurs exhibition halls were designed by Dutch architects working in a tropical modernism that does not exist anywhere else in this quantity. Several are open and the hotels can be stayed in.',
    'The city is also the Indonesian centre for textiles and for food, and the 1955 Asian-African Conference, the first gathering of newly independent Asian and African states, was held here, with a museum in the building where it met. The volcanic country around the basin has Tangkuban Perahu, the Kawah Putih crater lake, tea plantations and hot springs, all within an hour and a half, which is what most visitors actually come for.'
  ],
  see: [
    { n: 'The art deco',
      d: 'Gedung Sate, Villa Isola, the Savoy Homann and the Preanger. The largest concentration in the tropics.' },
    { n: 'The Asian-African Conference Museum',
      d: 'In the building where the 1955 conference met, which was the start of the non-aligned movement.' },
    { n: 'The Geology Museum',
      d: 'A 1928 Dutch building with the Java Man fossils, volcanic material and a very good dinosaur hall.' },
    { n: 'Kawah Putih',
      d: 'An hour south, a white crater lake of sulphurous water at twenty-four hundred metres with no vegetation round it.' },
    { n: 'Tangkuban Perahu',
      d: 'Half an hour north, a crater you can drive to the rim of, with fumaroles and a legend about an overturned boat.' },
    { n: 'The factory outlets',
      d: 'Jalan Riau and Cihampelas, which is why half the domestic visitors come. Genuinely cheap clothing.' }
  ],
  when: 'May to September. The basin is cool all year and wet from November to March.',
  stay: 'Two nights.',
  move: 'Three hours from Jakarta by road, or ninety minutes on the high-speed train opened in 2023.',
  eat: 'Batagor and siomay, both Bandung inventions, and nasi timbel. The coffee from the surrounding slopes is serious.'
},

'BLI-besakih': {
  intro: [
    'Besakih is the mother temple of Bali, a complex of twenty-three separate temples on the southern slope of Mount Agung at about a thousand metres, and it has been in use since at least the fourteenth century with elements going back much further. It is the holiest site on the island and the one all Balinese Hindus regard as central.',
    'The main temple, Pura Penataran Agung, is built on six terraces climbing the slope with a split gate at the bottom and a long stair, and the whole complex is aligned on the mountain. When Agung erupted in 1963, killing over a thousand people, the lava flows passed within metres of the temple on both sides and did not touch it, which the Balinese read as a sign and which is part of why the place carries the weight it does.',
    'It also has a reputation as the most difficult temple in Bali to visit, because of a long-standing problem with unofficial guides, compulsory donations and people claiming that you cannot enter without hiring them. Since 2023 the management has been reorganised with a single ticket, a shuttle and official guides, which has improved it. Non-worshippers cannot enter the inner courtyards, which is the case at every major Balinese temple.'
  ],
  see: [
    { n: 'Pura Penataran Agung',
      d: 'The main temple on six terraces up the slope, with the split gate and the long stair, aligned on the mountain.' },
    { n: 'The 1963 lava flows',
      d: 'Which passed either side of the complex without touching it, and which is part of the temple’s standing.' },
    { n: 'The alignment on Agung',
      d: 'Every courtyard faces the summit. Once you see it the whole plan makes sense.' },
    { n: 'The upper temples',
      d: 'Several of the twenty-three are further up the slope and reached on foot, with almost nobody at them.' },
    { n: 'A festival',
      d: 'There are around seventy ceremonies a year here. If one is on, it transforms the visit.' },
    { n: 'The current arrangements',
      d: 'One ticket, a shuttle and official guides since 2023. Decline anyone offering services outside that.' }
  ],
  when: 'April to October. Morning, before the cloud comes down on the mountain. Sarong and sash required.',
  stay: 'Two hours.',
  move: 'Two hours from Ubud on the slopes of Agung. Buy the official ticket at the car park and use the shuttle.',
  eat: 'Warungs at the car park. Better to eat at Sidemen or Bangli on the way.'
},

'WSU-bukittinggi': {
  intro: [
    'Bukittinggi is a town of about a hundred thousand at nine hundred metres in the Minangkabau highlands of west Sumatra, and it is the cultural centre of the Minangkabau, who are the largest matrilineal society in the world: property and family name pass through the female line, and the traditional house, the rumah gadang with its upswept buffalo-horn roof, belongs to the women of the lineage.',
    'The town sits between two volcanoes, Singgalang and Marapi, with the Sianok canyon cutting a hundred metres deep right at its edge, and the climate at this altitude is cool and wet. The clock tower, Jam Gadang, built by the Dutch in 1926 with a Minangkabau roof added after independence, is the town’s symbol and the centre of everything.',
    'The Japanese occupation left an extensive tunnel system under the town, dug by forced labour, which is open and is grim. The surrounding country is the real draw: the Harau valley with its granite cliffs, Lake Maninjau in a caldera reached by a road of forty-four numbered hairpins, the rumah gadang villages, and Pagaruyung palace, a reconstruction of the Minangkabau royal house. Minangkabau food, which is what Padang restaurants serve everywhere in Indonesia, is at its source here.'
  ],
  see: [
    { n: 'The Sianok canyon',
      d: 'A hundred metres deep at the edge of the town, with a path down into it and a village on the floor.' },
    { n: 'Pagaruyung palace',
      d: 'A reconstruction of the Minangkabau royal house, with the full upswept roof and the carved facade.' },
    { n: 'Lake Maninjau',
      d: 'A caldera lake reached by a road of forty-four numbered hairpins, which is the drive as much as the lake.' },
    { n: 'The Japanese tunnels',
      d: 'Dug under the town by forced labour during the occupation, open to walk through, and genuinely grim.' },
    { n: 'The rumah gadang villages',
      d: 'Matrilineal houses with buffalo-horn roofs, still lived in, in the villages around the town.' },
    { n: 'The Harau valley',
      d: 'An hour east, with vertical granite walls, waterfalls and rice terraces on the floor.' }
  ],
  when: 'May to September is drier, but west Sumatra is wet in most months and the highlands are wetter.',
  stay: 'Three nights.',
  move: 'Two hours from Padang airport by road. A motorbike or a driver for the surrounding country.',
  eat: 'This is the source of Padang food. Rendang here is dry and dark, not the wet curry sold abroad. Try dendeng balado too.'
},

'KAL-camp-leakey': {
  intro: [
    'Camp Leakey is the research station Birute Galdikas established in Tanjung Puting in 1971, named for Louis Leakey who sent her, and it has the longest continuous study of wild orangutans anywhere. Some of the individuals in the records have been known for over fifty years, across four generations, which is a dataset that exists nowhere else.',
    'It is the furthest station up the Sekonyer river, reached after several hours by klotok, and getting there is part of it: the river narrows, the water goes from brown to black, and nipa palm closes overhead. The camp has a boardwalk, a small information centre on the research, and a feeding platform twenty minutes into the forest.',
    'The orangutans here are rehabilitated animals and their wild-born descendants, and several of the older females are completely habituated: they walk the boardwalk, sit on the jetty, and will come close enough to be a problem. The rangers enforce a distance because of disease transmission, which goes both ways and is a real risk to apes. The forest around the camp is also the best place in the park for gibbons, hornbills and the false gharial, which is a crocodile with a narrow snout and is present in the river.'
  ],
  see: [
    { n: 'The feeding platform',
      d: 'Twenty minutes into the forest from the camp, with an afternoon feed and several named individuals.' },
    { n: 'The research centre',
      d: 'Small, with fifty years of family trees and photographs of animals known across four generations.' },
    { n: 'The boardwalk',
      d: 'Through peat swamp forest from the jetty, where the habituated females often are.' },
    { n: 'The black-water river',
      d: 'The last stretch of the approach, where the water turns black from tannins and the palm closes over.' },
    { n: 'The gibbons',
      d: 'Agile gibbons calling at dawn around the camp, which is the best place in the park to hear them.' },
    { n: 'The distance rule',
      d: 'Ten metres, enforced, because disease transmission goes both ways and is a genuine threat to the apes.' }
  ],
  when: 'May to September. The river level and the mosquitoes both vary a great deal with the rain.',
  stay: 'Half a day, within a two or three day klotok trip.',
  move: 'Several hours up the Sekonyer by klotok from Kumai. There is no other access.',
  eat: 'Aboard the boat. There is nothing at the camp.'
},

'BLI-canggu': {
  intro: [
    'Canggu is the stretch of coast north of Seminyak that went from rice fields to the most concentrated expatriate and digital-nomad district in Southeast Asia in about ten years. It has coworking spaces, specialty coffee, surf schools, vegan restaurants and a nightlife economy, and the rice fields that gave it its character are going under construction at a visible rate.',
    'Whether that appeals depends entirely on what you want from Bali. If you want cafes, gyms, a fast internet connection and other foreigners, this is the best place on the island for all four. If you want Bali, it is the wrong end of it. The traffic on the single road through is severe, the water quality at the beaches is a known problem after rain because of drainage, and the local village structure is under real strain.',
    'What it does have honestly is the surf. Echo Beach, Berawa and Batu Bolong are consistent, accessible beach and reef breaks with schools on the sand, and the black sand means the beaches look different from the south. Tanah Lot is twenty minutes north. The remaining rice fields inland at Nyanyi and Cemagi are worth a scooter ride and give an idea of what the whole area was.'
  ],
  see: [
    { n: 'The surf at Batu Bolong',
      d: 'A consistent reef break with schools on the sand, suitable for beginners, and busy from dawn.' },
    { n: 'Echo Beach',
      d: 'A heavier left-hander for experienced surfers, with a line of warungs along the black sand behind it.' },
    { n: 'The cafes',
      d: 'The highest concentration of specialty coffee and brunch in Asia, which is either the point or the problem.' },
    { n: 'The remaining rice fields',
      d: 'Inland at Nyanyi and Cemagi, on a scooter, which shows what the whole area was ten years ago.' },
    { n: 'Tanah Lot',
      d: 'Twenty minutes north, a temple on a rock offshore, best at low tide and at sunset.' },
    { n: 'The water after rain',
      d: 'Drainage means the beaches are not clean after heavy rain. Worth knowing before you get in.' }
  ],
  when: 'April to October for the surf and the weather. The traffic is bad in any month.',
  stay: 'Three nights, or longer if you came to work.',
  move: 'An hour from the airport in traffic. A scooter is effectively necessary; the single road is gridlocked.',
  eat: 'Anything international, very well done. For Balinese food go inland to a village warung rather than eating on the strip.'
},

'PAP-cenderawasih': {
  intro: [
    'Cenderawasih Bay is the largest marine national park in Indonesia, covering about fourteen thousand square kilometres on the northern coast of Papua, and the reason people go is whale sharks. They congregate around the bagan, the floating platform fishing rigs, and have learned to feed on the small baitfish in the nets, which means they stay in one place for hours.',
    'That is a genuinely unusual situation. Almost everywhere else whale shark encounters are brief and chance; here you can be in the water with several of them for an hour, repeatedly, over several days. The fishermen are paid by the operators and feed the sharks small fish, which is a form of provisioning and raises the usual questions about habituating wild animals, so it is worth going in with that in mind.',
    'The bay is a long way from anywhere: a flight to Nabire or Manokwari, then a boat, and the practical way to do it is a liveaboard. Beyond the whale sharks there are several Second World War wrecks, including a Japanese transport, and reefs that are much less dived than Raja Ampat because almost nobody comes. The bay is also where the cenderawasih, the birds of paradise the park is named for, live in the forest behind.'
  ],
  see: [
    { n: 'The whale sharks',
      d: 'Around the floating fishing platforms, for an hour at a time, repeatedly. Unique in how reliable it is.' },
    { n: 'The bagan',
      d: 'The fishing rigs themselves, which is where the whole encounter happens, and the fishermen who work them.' },
    { n: 'The wrecks',
      d: 'Several Second World War Japanese vessels in the bay, little dived and largely undocumented.' },
    { n: 'The reefs',
      d: 'Much less visited than Raja Ampat, with good hard coral and almost no other boats.' },
    { n: 'Birds of paradise',
      d: 'In the forest behind the bay, which is what the park is named for, with lekking sites inland.' },
    { n: 'The provisioning question',
      d: 'The sharks are fed to keep them there. Worth deciding how you feel about that before you book.' }
  ],
  when: 'May to October is the usual season, though whale sharks are present most of the year.',
  stay: 'A week, mostly aboard.',
  move: 'Fly to Nabire or Manokwari, then by boat. A liveaboard is the practical option.',
  eat: 'Aboard. There is almost nothing ashore.'
},

'LBK-gili-trawangan': {
  intro: [
    'Gili Trawangan is the largest of the three Gili islands off northwest Lombok, about three kilometres by two, with no motor vehicles on it: transport is bicycle, horse cart and foot, and you can walk round the whole island in about ninety minutes. It is the party island of the three and has been since the 1980s.',
    'The east side is where everything is: dive shops, bars, restaurants and most of the accommodation along a single sand track facing Lombok and Rinjani. The west and north coasts are quiet with better snorkelling and the sunset view towards Bali and Agung. There are turtles in the shallows off the north and west, reliably, which anybody can snorkel to from the beach.',
    'Set against that are two real problems. The island has no mains water: fresh water is shipped or desalinated, and the rubbish has to leave by boat, which it does not all do. And the party economy includes openly sold mushrooms and other drugs, which are illegal in Indonesia with severe penalties, and the policing of that has become less relaxed than it was.'
  ],
  see: [
    { n: 'The turtles',
      d: 'Green and hawksbill in the shallows off the north and west coasts, reliably, reachable on a snorkel from the beach.' },
    { n: 'Walking round the island',
      d: 'Ninety minutes, no vehicles, and the back half has almost nobody on it.' },
    { n: 'Sunset from the west side',
      d: 'Looking at Bali with Agung behind it, from a row of bars with beanbags on the sand.' },
    { n: 'The diving',
      d: 'Shark Point, Halik and Manta Point, all within twenty minutes, with reef sharks and good visibility.' },
    { n: 'Gili Meno',
      d: 'Fifteen minutes away by boat, the quiet one, with a salt lake and almost no nightlife.' },
    { n: 'The underwater sculptures',
      d: 'A ring of human figures by Jason deCaires Taylor off the west coast in three metres, snorkellable.' }
  ],
  when: 'April to October. Crossings get rough from December to February.',
  stay: 'Three nights.',
  move: 'Fast boats from Bali, two to three hours, or from Bangsal on Lombok in twenty minutes. No vehicles on the island.',
  eat: 'The night market on the east side, where local stalls grill fish and are cheaper than anything on the beach.'
},

'WSU-harau': {
  intro: [
    'The Harau valley is a flat-floored valley in the Minangkabau highlands of west Sumatra with vertical granite and sandstone walls up to a hundred and fifty metres high on both sides, rice paddies on the floor, and waterfalls coming off the cliffs. It is about forty minutes from Bukittinggi and almost nobody outside Indonesia has heard of it.',
    'The geology is unusual for Sumatra: these are hard sedimentary and igneous cliffs rather than limestone karst, which is why they are sheer and why there are bolted climbing routes on several faces. The valley is a nature reserve and the forest above holds siamang and gibbons, which you hear more than see.',
    'What people do is walk or ride a motorbike along the valley floor between the paddies, stop at the waterfalls, swim in the pools, and climb to the viewpoint at Puncak Harau on the rim for the whole valley from above. There are a handful of homestays on the floor, including some built in local style, and the Lembah Harau waterfall area has a small entry fee. It works best as an overnight rather than a day trip.'
  ],
  see: [
    { n: 'The cliffs from the valley floor',
      d: 'A hundred and fifty metres of vertical granite on both sides with rice paddies between. Walk it slowly.' },
    { n: 'Sarasah Bunta',
      d: 'The main waterfall group, with pools deep enough to swim in at the foot of the cliff.' },
    { n: 'Puncak Harau',
      d: 'A viewpoint on the rim reached by road or a steep walk, with the whole valley laid out below.' },
    { n: 'The climbing',
      d: 'Bolted routes on several faces, which is rare in Sumatra, and a small local climbing scene.' },
    { n: 'The siamang',
      d: 'Calling at dawn from the forest above the cliffs, in a duet you can hear two kilometres away.' },
    { n: 'Staying on the valley floor',
      d: 'A handful of homestays, some in local style, which turns this from a stop into the best night in west Sumatra.' }
  ],
  when: 'May to September is drier, but the waterfalls are better after rain and it rains here in most months.',
  stay: 'One or two nights.',
  move: 'Forty minutes east of Bukittinggi, near Payakumbuh. A motorbike or a driver.',
  eat: 'Homestay food, and Payakumbuh nearby is known within Sumatra for its beef rendang.'
},

'BLI-jatiluwih': {
  intro: [
    'Jatiluwih is about six hundred hectares of rice terraces on the southern slopes of the Batukaru range in central Bali, and it is a UNESCO site, listed not for the view but for the subak: the irrigation system that waters it. Subak is a cooperative institution dating from the ninth century in which water is allocated among farmers by a council attached to a water temple, with the schedule decided collectively and enforced religiously.',
    'That is the significant thing and it is what distinguishes Jatiluwih from the terraces at Tegallalang, which are smaller, closer to Ubud and much busier. Here the terraces run across a whole hillside at six hundred metres with the mountain behind, and you can walk paths through them for two or three hours without leaving cultivated ground or meeting a vendor.',
    'The rice grown is partly a local red variety that is harvested by hand, and the cycle means the terraces look completely different depending on when you come: flooded and reflective after planting, deep green in the middle of the growth, gold before harvest, and bare mud for a few weeks after. There is a modest entry fee, several warungs with terrace views, and a network of marked walking routes.'
  ],
  see: [
    { n: 'The walking routes',
      d: 'Marked paths through the terraces, two or three hours of them, with no vendors and almost nobody else.' },
    { n: 'The subak system',
      d: 'Ninth-century cooperative irrigation run through water temples, which is what the UNESCO listing is for.' },
    { n: 'The local red rice',
      d: 'Grown and harvested by hand here, and sold in the village, which is a different grain from the usual white.' },
    { n: 'The timing',
      d: 'Flooded, green, gold or bare mud depending on the cycle. Ask locally; the look changes completely.' },
    { n: 'Batukaru temple',
      d: 'Twenty minutes further up the mountain, in rainforest, and one of the quietest major temples in Bali.' },
    { n: 'Comparing with Tegallalang',
      d: 'Tegallalang is closer to Ubud, smaller and crowded. Jatiluwih is the one worth the drive.' }
  ],
  when: 'April to October. Early morning for the light and the quiet, and to avoid the afternoon cloud on Batukaru.',
  stay: 'Three hours, or a night at one of the terrace guesthouses.',
  move: 'Ninety minutes from Ubud on winding mountain roads. A driver or a scooter.',
  eat: 'A warung with a terrace view, and the local red rice, which they will serve you.'
},

'CJV-karimunjawa': {
  intro: [
    'Karimunjawa is an archipelago of twenty-seven islands in the Java Sea about eighty kilometres north of the Javanese coast, a national marine park, and it is the quiet beach destination for people who already know Java. Five of the islands are inhabited, with around ten thousand people in total, most of them on Karimunjawa itself.',
    'It takes effort to reach, which is the point. A ferry from Jepara takes two to six hours depending on the vessel, there is a small airstrip with irregular flights, and the crossing is cancelled in rough weather from December to February. That filters out most of the traffic and the islands have stayed low-key: homestays and small resorts, sandy tracks, no clubs.',
    'The water is the reason to come. Coral in shallow water you can snorkel from a beach or a boat, a reef shark enclosure that is either a conservation project or a tourist pen depending on who you ask, mangroves with a boardwalk, and several islands you can be dropped on for the day. The hilly interior of the main island has forest with the endemic Karimunjawa hawk-eagle in it.'
  ],
  see: [
    { n: 'Snorkelling the outer islands',
      d: 'A day boat round three or four of the uninhabited ones with shallow coral and sand bars.' },
    { n: 'The mangrove boardwalk',
      d: 'A kilometre and a half of walkway through mangrove on the main island, with a tower at the end.' },
    { n: 'Sunset from Bukit Love',
      d: 'A hill above the main village with the whole archipelago from the top.' },
    { n: 'Tanjung Gelam',
      d: 'The best beach on the main island, west-facing with leaning palms, and busy at sunset.' },
    { n: 'The shark enclosure',
      d: 'Reef sharks in a netted pen on Menjangan Besar. Divisive; decide for yourself whether to go.' },
    { n: 'The interior',
      d: 'Forest on the hilly middle of the main island with the endemic hawk-eagle and almost no paths.' }
  ],
  when: 'April to October. Crossings are frequently cancelled from December to February.',
  stay: 'Three nights, with a spare day for the ferry.',
  move: 'Ferry from Jepara, two to six hours depending on the boat. Flights to the airstrip are small and irregular.',
  eat: 'Grilled fish at the night market in the main village, which is cheap and excellent.'
},

'WJV-kawah-putih': {
  intro: [
    'Kawah Putih is a crater lake at about twenty-four hundred metres on Mount Patuha south of Bandung, and it is white: the water is highly acidic, saturated with sulphur, and the crater walls and the lake bed are bleached pale grey and white, with almost no vegetation anywhere near the water.',
    'The colour of the lake itself shifts between milky turquoise, pale green and almost white depending on the sulphur concentration, the weather and the light. It smells strongly of sulphur, and on days when the gas concentration rises the crater is closed or visits are limited to short periods, which is enforced.',
    'It was found by a Dutch botanist in 1837, after local people had avoided it on the grounds that birds flying over it died, which is roughly correct about the gas. It is now a well-managed site with a shuttle from the lower car park, a boardwalk round part of the shore and a viewing platform. At twenty-four hundred metres it is cold, often misty, and the standard advice is to go early before the cloud settles in.'
  ],
  see: [
    { n: 'The lake',
      d: 'Milky turquoise to white depending on the sulphur and the light, with bleached walls and no vegetation.' },
    { n: 'The boardwalk',
      d: 'Round part of the shore at water level, which is where the smell and the colour are strongest.' },
    { n: 'Going early',
      d: 'At twenty-four hundred metres the cloud usually comes in by mid-morning. Be there at opening.' },
    { n: 'The sulphur',
      d: 'Strong enough that the crater closes when the concentration rises. Masks are sold and are worth having.' },
    { n: 'The tea plantations',
      d: 'Rancabali, immediately below, which you drive through and which are worth stopping in.' },
    { n: 'Situ Patenggang',
      d: 'A freshwater lake nearby, which is the local picnic spot and a complete contrast.' }
  ],
  when: 'May to September. Early morning. Cold at this altitude, so bring a layer.',
  stay: 'Two hours.',
  move: 'Fifty kilometres south of Bandung, two hours by road. A shuttle runs from the lower car park to the crater.',
  eat: 'Warungs at the car park, and the tea plantation restaurants on the way back.'
},

'ACE-ketambe': {
  intro: [
    'Ketambe is a research station and a small settlement in the Alas valley in Aceh, on the eastern edge of Gunung Leuser, and it is the serious alternative to Bukit Lawang for seeing Sumatran forest. The station was established in 1971 and the orangutans here are wild rather than rehabilitated, which changes everything about what a trek is like.',
    'The difference is honest: sighting rates are much lower, perhaps one trek in two or three for orangutans, and the animals keep their distance when you do find them, which is how it should be. What you get in exchange is primary rainforest with no feeding platforms, a genuine forest soundscape, and walking that is harder and much better. Siamang, white-handed gibbon, Thomas’s leaf monkey, macaques and hornbills are all common.',
    'Treks run from one to seven days with guides from the village, camping in the forest on the longer ones. The Alas river is also rafted from here, a two-day run through the park. Aceh is under sharia law, so alcohol is not available and modest dress matters, and the valley is remote enough that the journey from Medan is a full day. The payoff is that in a week here you might meet five other foreigners.'
  ],
  see: [
    { n: 'A multi-day trek',
      d: 'Two to seven days in primary forest with camping, no feeding platforms, and wild rather than habituated apes.' },
    { n: 'The siamang duet',
      d: 'At dawn, from the canopy, audible two kilometres away. The defining sound of Sumatran forest.' },
    { n: 'The research station',
      d: 'Operating since 1971, and the guides are mostly people who have worked with the researchers.' },
    { n: 'Rafting the Alas',
      d: 'Two days down the river through the park, which is the best way to see the forest edge.' },
    { n: 'The hot springs',
      d: 'In the forest an hour from the village, which is where most treks finish.' },
    { n: 'The low sighting rate',
      d: 'Perhaps one trek in two or three for orangutans. Go for the forest and treat an ape as a bonus.' }
  ],
  when: 'May to September is drier, though Aceh’s wet season differs from the rest of Sumatra and rain is likely anyway.',
  stay: 'Four nights minimum.',
  move: 'A full day from Medan via Kutacane. Guides are arranged in the village. No alcohol; Aceh is under sharia law.',
  eat: 'Guesthouse food in the village, and Acehnese curry at Kutacane on the way through.'
},

'SSW-kete-kesu': {
  intro: [
    'Kete Kesu is a village three kilometres from Rantepao in Tana Toraja and it is the most visited traditional settlement in the region, which means it is also the most organised for visitors. What is there is genuine: a row of tongkonan, the boat-roofed ancestral houses, facing a row of rice barns across an open space, with carved and painted facades and stacks of buffalo horns on the front posts.',
    'The horns are a record. Each pair represents a buffalo sacrificed at a funeral held by that house, so a post with twenty pairs on it is a statement about the lineage’s standing over generations. The carving on the facades uses a fixed vocabulary of motifs, each with a meaning, and the guides will take them through.',
    'Behind the village is the burial site, and it is the reason to come. A cliff face with coffins stacked in galleries and hanging from beams, some of them collapsed with bones visible, plus modern family mausolea built into the rock, and a path up through it. There are also older coffins carved as boats. The whole visit is ninety minutes and it is the most efficient introduction to Toraja practice available.'
  ],
  see: [
    { n: 'The tongkonan row',
      d: 'Boat-roofed houses facing their rice barns, with carved facades and the buffalo horns stacked on the front posts.' },
    { n: 'The burial cliff',
      d: 'Behind the village, with coffins in galleries and hanging from beams, several collapsed and open.' },
    { n: 'The boat coffins',
      d: 'Older erong carved in the shape of boats, which is the earlier form of Toraja burial.' },
    { n: 'The carving motifs',
      d: 'A fixed vocabulary on the house facades, each with a meaning, which a guide will decode.' },
    { n: 'The horn count',
      d: 'One pair per buffalo sacrificed at that house’s funerals, which makes the post a public ledger of standing.' },
    { n: 'Londo and Lemo',
      d: 'Two more burial sites within twenty minutes, one a cave and one a cliff of tau tau effigies.' }
  ],
  when: 'July and August for the funeral season, April to October otherwise. The highlands are cool and often wet.',
  stay: 'Ninety minutes, within a Toraja trip.',
  move: 'Three kilometres from Rantepao, a short motorbike or bemo ride.',
  eat: 'Rantepao, for pa’piong cooked in bamboo, and Toraja coffee, which is grown on these slopes.'
},

'JKT-kota-tua': {
  intro: [
    'Kota Tua is the old Dutch town of Batavia, and for two centuries it was the headquarters of the Dutch East India Company and the centre of their Asian empire. It was laid out from 1619 with canals on an Amsterdam pattern, which turned out to be a catastrophic idea in the tropics: the canals bred malaria, the death rate among Europeans was appalling, and the Dutch eventually abandoned the lower town and moved south.',
    'What is left is a square, Fatahillah, with the old city hall on it, now the Jakarta History Museum, and a cluster of eighteenth and nineteenth-century buildings: the Wayang Museum in a former church, the Fine Art and Ceramics Museum, the Bank Indonesia and Bank Mandiri buildings, and Cafe Batavia in a 1805 house. Several more are derelict and under slow restoration.',
    'The better half is the port. Sunda Kelapa, a kilometre north, is still a working harbour for pinisi, the wooden two-masted Bugis cargo schooners that carry timber around the archipelago, and they are loaded and unloaded by hand along a kilometre of quay. The Maritime Museum is in the old VOC warehouses beside it. Glodok, the Chinatown immediately south, has temples, herbal medicine shops and the best street food in the city.'
  ],
  see: [
    { n: 'Sunda Kelapa',
      d: 'A working harbour of wooden pinisi schooners loaded by hand along a kilometre of quay. The best thing here.' },
    { n: 'Fatahillah square',
      d: 'The old city hall, now the Jakarta History Museum, with the colonial buildings round it and a cannon in the middle.' },
    { n: 'The Wayang Museum',
      d: 'Shadow and rod puppets from across the archipelago, in a building that was a Dutch church.' },
    { n: 'The Maritime Museum',
      d: 'In the old VOC warehouses by the port, with the trade that the whole city existed for.' },
    { n: 'Glodok',
      d: 'Chinatown immediately south, with temples, medicine shops and the best street food in Jakarta.' },
    { n: 'Cafe Batavia',
      d: 'In an 1805 building on the square, overpriced, and worth one drink upstairs for the room.' }
  ],
  when: 'May to September. Mornings; the square has no shade and Jakarta is humid all year.',
  stay: 'Half a day with the port and Glodok.',
  move: 'Jakarta Kota station is at the edge of the quarter. The port is a kilometre north, reachable by ojek.',
  eat: 'Glodok, for kwetiau, bakmi and the Chinese-Indonesian food the quarter has been making for three hundred years.'
},

'PAP-kri': {
  intro: [
    'Kri and Mansuar are two islands in the Dampier Strait at the centre of Raja Ampat, and they hold most of the archipelago’s homestays and the best-known dive sites. Cape Kri holds the record for the most fish species counted on a single dive, three hundred and seventy-four, set by the ichthyologist Gerald Allen in 2012.',
    'The reason this spot is so rich is the strait itself. Water moves through the Dampier between the Pacific and the Indian Ocean on the tide, it is funnelled past these islands, and the result is a reef that is permanently fed. The practical consequence is current, often strong, which makes most of the diving here drift diving and means a reef hook is standard equipment.',
    'Above water they are low coral and limestone islands with white beaches, Papuan villages and a string of homestays, which are wooden rooms on stilts over the water or just behind the beach, run by families, with three meals of fish and rice included. That is the way most people stay in Raja Ampat and it is better than the resorts for the same reason it is cheaper: the money stays here.'
  ],
  see: [
    { n: 'Cape Kri',
      d: 'The dive that holds the species-count record. Strong current, a reef hook, and more fish than you can process.' },
    { n: 'Sardine Reef',
      d: 'A bommie covered in baitfish with everything that eats them circling. Twenty minutes by boat.' },
    { n: 'Blue Magic',
      d: 'A seamount in the strait with mantas, sharks and barracuda, and current that makes it an advanced dive.' },
    { n: 'A homestay over the water',
      d: 'A wooden room on stilts, a bucket shower, and fish three times a day. The standard and best way to stay here.' },
    { n: 'Snorkelling off the beach',
      d: 'The reef starts a few metres out at most homestays, which means the best snorkelling is free and constant.' },
    { n: 'The current',
      d: 'Strong and tidal. Dive the slack if you are not experienced, and listen to the guides about timing.' }
  ],
  when: 'October to April. July to September the strait is windy and many homestays close.',
  stay: 'A week.',
  move: 'An hour to ninety minutes by boat from Waisai. Booked through the homestay association, which coordinates transfers.',
  eat: 'Whatever the homestay cooks. Fish, rice, vegetables, and sago in some villages.'
},

'LBK-kuta-lombok': {
  intro: [
    'Kuta Lombok is on the south coast of Lombok and it shares nothing with Kuta in Bali except the name. It is a small town at the head of a bay, surrounded by dry hills and a string of about a dozen separate bays along twenty kilometres of coast, most of them with nothing on them.',
    'The surf is the reason it exists as a destination. The south coast of Lombok faces the Indian Ocean swell directly and has a sequence of reef breaks: Gerupuk in the bay east, which works on almost any swell and has several peaks, Mawi further west for experienced surfers, and Selong Belanak, which is a beach break on sand and the best beginner wave in Indonesia.',
    'Development has accelerated sharply since the Mandalika project, a government special economic zone with a MotoGP circuit built in 2021 immediately east of the town, which has brought roads, hotels and a visible change in the character of the area along with a contested history of land acquisition. It is still far quieter than Bali and the hills and bays away from the main road are genuinely empty.'
  ],
  see: [
    { n: 'Selong Belanak',
      d: 'A sand beach break in a horseshoe bay, the best beginner wave in Indonesia, with boards and instructors on the sand.' },
    { n: 'Gerupuk',
      d: 'Several reef peaks in a bay east of town, reached by boat, which works on almost any swell.' },
    { n: 'Mawun and Tanjung Aan',
      d: 'Two horseshoe bays with white sand and little on them, within twenty minutes of the town.' },
    { n: 'Merese hill',
      d: 'A short grass climb above Tanjung Aan with both bays and the whole coast at sunset.' },
    { n: 'Mawi',
      d: 'A heavy left-hander for experienced surfers, down a rough track, with a reputation for localism and theft from cars.' },
    { n: 'The Sasak villages',
      d: 'Sade and Ende inland, with traditional thatched houses, which are set up for visitors but are genuinely old.' }
  ],
  when: 'May to September for the swell and the dry weather. The south coast is dry and brown compared with the north.',
  stay: 'Four nights.',
  move: 'Twenty minutes from Lombok airport, which is unusually convenient. A scooter for the bays.',
  eat: 'Ayam taliwang, grilled chilli chicken, and plecing kangkung. Both are Lombok dishes and the chilli is not moderated.'
},

'FLO-labuan-bajo': {
  intro: [
    'Labuan Bajo is a town of about seven thousand on the western tip of Flores, and it has gone from a fishing village to the gateway for Komodo National Park in about fifteen years. There are now direct flights from Jakarta and Bali, a reclaimed waterfront, a harbour full of liveaboards and phinisi charters, and a construction boom driven by the government designating it a priority tourism destination.',
    'Almost everyone is here for the boats. Day trips and two to four night cruises go out to Komodo, Rinca, Padar and the dive sites, and the quality varies enormously: there are well-run liveaboards and there are overcrowded day boats with poor safety records, and there have been fatal incidents. Check the operator rather than the price.',
    'The town itself has grown a reasonable restaurant scene, a hill with a sunset bar on it, and a market. The country inland is the part most visitors skip and should not: Flores is Catholic, mountainous, and almost untouched by tourism beyond the Komodo corridor, and the drive east towards Ruteng, Bajawa and the Kelimutu lakes is one of the best road journeys in Indonesia.'
  ],
  see: [
    { n: 'A Komodo boat trip',
      d: 'Day trips or two to four nights. Check the operator’s safety record rather than shopping on price.' },
    { n: 'Bukit Cinta or Sylvia Hill',
      d: 'Short climbs above the town for sunset over the islands, which is what the whole town does at six.' },
    { n: 'The harbour at dusk',
      d: 'Phinisi schooners and liveaboards coming in, which is the best twenty minutes of the day in the town.' },
    { n: 'Batu Cermin',
      d: 'A limestone cave five minutes inland with marine fossils in the roof, which is odd and quick.' },
    { n: 'Rangko cave',
      d: 'A collapsed cave with a saltwater pool you can swim in, an hour north and a short boat ride.' },
    { n: 'The road east',
      d: 'Towards Ruteng, Bajawa and Kelimutu, which is Flores proper and which almost nobody does.' }
  ],
  when: 'April to November. December to February brings weather that cancels boats.',
  stay: 'Two nights either side of a boat trip.',
  move: 'Direct flights from Jakarta, Bali and Labuan Bajo. The town is walkable; everything else is by boat or car.',
  eat: 'Grilled fish at the night market on the waterfront, bought by weight, which is the best value in town.'
},

'BLI-bratan': {
  intro: [
    'Pura Ulun Danu Beratan is a temple complex on the shore of Lake Bratan at twelve hundred metres in the Bedugul highlands of central Bali, and the famous part is a small eleven-tiered meru standing on a tiny island a few metres offshore, so that in the right water level it appears to float. It is on the fifty-thousand-rupiah note.',
    'The temple is dedicated to Dewi Danu, the goddess of the lake and of water, and it matters functionally rather than only scenically: the lake feeds the subak irrigation systems of a large part of central and southern Bali, and the water temple here sits at the top of that hierarchy. The complex was founded in 1633 and there are four separate temples in the grounds, Hindu and one Buddhist stupa.',
    'At this altitude it is cool, often misty, and considerably wetter than the coast, which is why the surrounding country is strawberries, vegetables and the botanic garden rather than rice. The site is heavily visited and the grounds have acquired a certain amount of photo-op furniture, but the morning mist before the coaches arrive is genuinely one of the best hours in Bali.'
  ],
  see: [
    { n: 'The floating meru',
      d: 'An eleven-tiered shrine on an island a few metres offshore. Go at opening for mist and no crowd.' },
    { n: 'The four temples',
      d: 'Hindu shrines and one Buddhist stupa in the same grounds, which most visitors walk past to reach the photo.' },
    { n: 'The subak connection',
      d: 'This lake feeds the irrigation of much of southern Bali and this temple sits at the top of that system.' },
    { n: 'The Bali Botanic Garden',
      d: 'Ten minutes away, a hundred and sixty hectares at fifteen hundred metres, with orchids and a tree-top course.' },
    { n: 'The twin lakes viewpoint',
      d: 'Above Buyan and Tamblingan on the road north, with both calderas in one view.' },
    { n: 'Jatiluwih',
      d: 'Forty minutes southwest, the UNESCO rice terraces, and the obvious pairing for a day from Ubud.' }
  ],
  when: 'April to October. Early morning for mist and before the coach traffic. Cool at this altitude; bring a layer.',
  stay: 'Ninety minutes.',
  move: 'Ninety minutes north of Ubud. Sarong and sash required, available at the gate.',
  eat: 'The Bedugul market for strawberries and highland vegetables, or a warung with a lake view.'
},

'SSW-lemo': {
  intro: [
    'Lemo and Londa are two Toraja burial sites a few kilometres apart near Rantepao, and between them they show the two main forms the practice takes. Lemo is a cliff face with square galleries cut into it at height, each holding bodies, with wooden effigies called tau tau standing on balconies in front, dressed and facing outward.',
    'The tau tau are the point at Lemo. They are carved for people of high status, they are dressed in real clothes which are changed, and the eyes are made so that the figure appears to be watching. There are several dozen on the cliff in rows, and a good many have been stolen over the years for the antiquities trade, which is why some galleries now have wire across them.',
    'Londa is the other form: a natural limestone cave on two levels with coffins stacked inside, bones and skulls on ledges, and cigarettes left as offerings. You go in with a guide carrying a pressure lamp and go deep enough that it requires some crouching. Both sites charge a small fee and both have a row of stalls at the entrance. They are genuinely used: these are active burial places and the families visit.'
  ],
  see: [
    { n: 'The tau tau at Lemo',
      d: 'Several dozen wooden effigies in rows on cliff balconies, dressed in real clothes, facing outward.' },
    { n: 'The cut galleries',
      d: 'Square chambers hacked into the cliff by hand, which takes months per grave and is still done.' },
    { n: 'Londa cave',
      d: 'A limestone cave on two levels with stacked coffins and skulls on ledges. A guide with a lamp takes you in.' },
    { n: 'The baby graves',
      d: 'At Kambira nearby, where infants were buried in cavities cut into a living tree which then grew over them.' },
    { n: 'The offerings',
      d: 'Cigarettes and betel left on the ledges, which is a reminder that these are in use rather than monuments.' },
    { n: 'The theft problem',
      d: 'Many tau tau have been stolen for the antiquities trade, which is why some galleries are wired shut.' }
  ],
  when: 'April to October, and July and August for the funeral season. The highlands are cool and often wet.',
  stay: 'Two hours for both.',
  move: 'A few kilometres from Rantepao, a short bemo or motorbike ride. Guides with lamps are at the Londa gate.',
  eat: 'Rantepao. Pa’piong, and the local coffee.'
},

'BLI-menjangan': {
  intro: [
    'Menjangan is a small uninhabited island inside West Bali National Park, off the northwest tip of the island, and it has the best diving and snorkelling in Bali. The reason is a wall: the reef drops from the shallows to about sixty metres on the north and west sides, it is covered in gorgonians and soft coral, and because it is inside a national park and away from the river outflows the visibility is reliably twenty to thirty metres.',
    'The name means deer island, after the Javan rusa deer that swim across from the mainland, and there are usually a few on it along with a pilgrimage temple on the eastern end. There is nothing else: no accommodation, no shops, no fresh water.',
    'The park around it is the other half of the trip. West Bali National Park is nineteen thousand hectares of dry monsoon forest, savannah and mangrove, and it is the last habitat of the Bali starling, a white bird with a blue eye mask that was reduced to fewer than ten individuals in the wild and has been brought back by a captive breeding programme to a precarious population of a few dozen. There is a breeding centre you can visit and a guided walk that gives a reasonable chance of a wild sighting.'
  ],
  see: [
    { n: 'The wall dive',
      d: 'A drop from the shallows to sixty metres covered in gorgonians, with twenty to thirty metre visibility.' },
    { n: 'Snorkelling the eastern shallows',
      d: 'Coral in two or three metres straight off the boat, which works as well as the diving for most people.' },
    { n: 'The Bali starling',
      d: 'Reduced to fewer than ten wild birds and brought back by captive breeding. A guided walk in the park gives a chance.' },
    { n: 'The Anchor wreck',
      d: 'A nineteenth-century wooden ship on a slope off the northwest corner, broken up, with an anchor and a boiler.' },
    { n: 'The deer',
      d: 'Javan rusa that swim over from the mainland, usually a few on the island, which is where the name comes from.' },
    { n: 'The monsoon forest',
      d: 'Dry deciduous forest and savannah in the park, which looks nothing like the rest of Bali.' }
  ],
  when: 'April to October for visibility. The park is driest and brownest in the same months.',
  stay: 'A day for the island, two nights to do the park as well.',
  move: 'Four hours from the south of Bali to Labuan Lalang, then thirty minutes by boat. Park permit and guide required.',
  eat: 'Warungs at Labuan Lalang. Nothing on the island, so carry water.'
},

'BLI-agung': {
  intro: [
    'Mount Agung is the highest point in Bali at three thousand and thirty-one metres and it is the spiritual centre of the island: Balinese orientation is expressed as kaja, towards the mountain, and kelod, away from it, and temple layouts and even sleeping positions follow that. The mother temple of Besakih is on its southern slope.',
    'It is an active volcano with a serious record. The 1963 eruption killed over a thousand people and the ash affected the global climate measurably. It erupted again from 2017 to 2019, which closed the airport for several days at a time and displaced over a hundred thousand people, and it remains at an elevated alert level periodically.',
    'When it is open there are two climbing routes. From Pura Pasar Agung on the southern side it is about four hours up to the crater rim at twenty-eight hundred metres, which is the shorter route. From Besakih it is six to seven hours to the true summit, which is harder and longer. Both start around midnight for a sunrise arrival. Guides are mandatory, the mountain closes for ceremonies as well as for volcanic activity, and nobody should attempt it without checking the current status.'
  ],
  see: [
    { n: 'The sunrise from the rim',
      d: 'Above the cloud at twenty-eight hundred metres with Rinjani on Lombok across the strait.' },
    { n: 'The Pasar Agung route',
      d: 'Four hours to the crater rim from the southern temple. The shorter and more common climb.' },
    { n: 'The Besakih route',
      d: 'Six to seven hours to the true summit, harder, and the one that reaches the actual high point.' },
    { n: 'The 1963 lava',
      d: 'Flows visible on the southern flank, which passed either side of Besakih without touching it.' },
    { n: 'Besakih',
      d: 'The mother temple on the southern slope, aligned on the summit, and worth a separate visit.' },
    { n: 'Checking the status',
      d: 'Not optional. The mountain has closed for years at a stretch and the alert level changes.' }
  ],
  when: 'April to October. Check the volcanic alert level and whether the mountain is open to climbers at all.',
  stay: 'A night at Selat or Sidemen with a midnight start.',
  move: 'Two hours from Ubud to either trailhead. A licensed guide is compulsory and is arranged locally.',
  eat: 'Sidemen, which is the best base on this side of the mountain and has good warungs and rice-field views.'
},

'BLI-batur': {
  intro: [
    'Mount Batur is a volcano inside a much larger caldera in the northeast of Bali, with a crescent lake occupying part of the caldera floor beside it, and the whole thing is a UNESCO Global Geopark. The outer caldera is thirteen kilometres across, formed by an eruption around thirty thousand years ago, and the active cone inside it is seventeen hundred metres high.',
    'The sunrise climb is the most popular trek in Bali: a two in the morning start, about two hours up a path of volcanic gravel, and sunrise from the crater rim with Agung and Rinjani on the horizon and the lake below. It is not difficult but it is loose underfoot and crowded, with several hundred people on the summit most mornings in season.',
    'Two things about the logistics. Guides are compulsory and the local guide association has a long-standing monopoly enforced in ways that have been reported as intimidatory, so go through the official arrangement rather than trying to climb alone. And the Kintamani viewpoint on the caldera rim, where every tour bus stops for lunch, has one of the great views in Indonesia and is independently worth the drive without climbing anything.'
  ],
  see: [
    { n: 'The sunrise climb',
      d: 'Two hours up volcanic gravel from a two in the morning start, with Agung and Rinjani from the rim.' },
    { n: 'The Kintamani viewpoint',
      d: 'On the caldera rim, with the cone, the lake and the whole thirteen-kilometre caldera. No climbing required.' },
    { n: 'The hot springs',
      d: 'On the lake shore at Toya Bungkah, fed by the volcano, which is where you go after the descent.' },
    { n: 'Trunyan',
      d: 'A village on the far shore of the lake where the dead are laid out in the open under a tree rather than buried.' },
    { n: 'The lava fields',
      d: 'From the 1963 and 1974 flows on the caldera floor, black and bare, crossed by the road.' },
    { n: 'The guide arrangement',
      d: 'Compulsory and monopolised. Book through the official association rather than attempting it independently.' }
  ],
  when: 'April to October. Clear mornings are much more likely in the dry season.',
  stay: 'A night at Toya Bungkah or a two in the morning pickup from Ubud.',
  move: 'Ninety minutes from Ubud. The climb is arranged through the guide association, usually via your accommodation.',
  eat: 'Kintamani for lake fish and the local arabica, which is grown on these slopes and is the best coffee in Bali.'
},

'NSU-nias': {
  intro: [
    'Nias is an island about a hundred and twenty kilometres off the west coast of Sumatra, roughly the size of Bali, and it has a culture entirely its own: megalithic, until recently headhunting, with stone-built villages on hilltops, enormous carved monoliths, and a tradition of stone jumping in which young men clear a two-metre pillar from a standing start.',
    'The villages are the significant thing. South Nias has settlements built as a single long paved avenue of stone with high wooden houses on both sides and the chief’s house at the head, raised on massive pillars with a steep roof. Bawomataluo is the best known and has about a hundred and forty original houses. The stone furniture in the avenues, seats, tables and monoliths, was quarried and dragged into place without wheels or draught animals.',
    'The other reason people come is the surf. Sorake and Lagundri in the south have a right-hand reef point that is one of the most consistent waves in the world, working on almost any swell from April to October, and the island was a surf destination from the 1970s. A 2004 earthquake and the 2005 one that followed lifted the reef by about a metre, which changed the wave and was initially thought to have ruined it. It did not.'
  ],
  see: [
    { n: 'Bawomataluo',
      d: 'A hilltop village with about a hundred and forty original houses on a stone avenue, and a stone jumping pillar.' },
    { n: 'The stone jumping',
      d: 'Young men clearing a two-metre stone pillar from a standing start, performed for visitors and historically a rite.' },
    { n: 'Sorake and Lagundri',
      d: 'A right-hand reef point in the south, consistent from April to October, and one of the best waves in Asia.' },
    { n: 'The megaliths',
      d: 'Carved monoliths, seats and tables in the village avenues, quarried and moved without wheels or animals.' },
    { n: 'Hilisimaetano',
      d: 'A second south Nias village, larger than Bawomataluo and much less visited.' },
    { n: 'The Nias Museum',
      d: 'At Gunungsitoli, with the material culture, the ancestor figures and an honest account of the headhunting period.' }
  ],
  when: 'April to October for the surf and the drier weather. Nias is wet in most months.',
  stay: 'Four nights.',
  move: 'Fly to Gunungsitoli or Binaka from Medan, then three hours south by road. A ferry from Sibolga takes ten hours.',
  eat: 'Simple warung food. The island grows its own cocoa and the pork dishes in the north are worth trying.'
},

'BLI-nusa-lembongan': {
  intro: [
    'Nusa Lembongan is the smallest and most developed of the three Nusa islands off southeast Bali, about eight square kilometres, and it is the easy version: a thirty-minute fast boat from Sanur, roads you can get round on a scooter, and enough accommodation and restaurants to spend a week without effort.',
    'It was a seaweed farming island and still partly is: the shallow channel between Lembongan and Ceningan next door is laid out in seaweed plots on bamboo frames, worked at low tide, and the drying racks are along the shore. That industry has shrunk as tourism has grown, which locals will tell you about.',
    'What people do is snorkel and dive. Manta Point off Nusa Penida is twenty minutes by boat, Crystal Bay has the mola mola between July and October, and there are three shallow snorkel sites in the channel. On the island there is Devil’s Tear, a cliff where swell explodes up through a blowhole, Dream Beach, and the yellow suspension bridge to Ceningan which is narrow, alarming and the main link between the two.'
  ],
  see: [
    { n: 'Devil’s Tear',
      d: 'A cliff where swell drives up through a blowhole and sheets back off the rock. Best on a big southwest swell.' },
    { n: 'The seaweed farms',
      d: 'Bamboo plots in the channel between Lembongan and Ceningan, worked at low tide, with drying racks ashore.' },
    { n: 'Manta Point',
      d: 'Twenty minutes by boat off Penida, with reef mantas at a cleaning station year round.' },
    { n: 'The yellow bridge to Ceningan',
      d: 'A narrow suspension bridge between the two islands, which collapsed once and was rebuilt, and is still alarming.' },
    { n: 'Mangrove Point',
      d: 'A drift snorkel or dive along the north coast reef, with the mangrove forest behind it.' },
    { n: 'Blue Lagoon on Ceningan',
      d: 'A cliff-ringed cove with water that is genuinely that colour, twenty minutes across the bridge.' }
  ],
  when: 'April to October. Crossings and the manta sites are both weather dependent.',
  stay: 'Three nights.',
  move: 'Thirty minutes by fast boat from Sanur. A scooter on the island; the roads are narrow but short.',
  eat: 'Warungs in Jungut Batu, and grilled fish on the beach at Mushroom Bay.'
},

'EJV-penanjakan': {
  intro: [
    'Penanjakan is the viewpoint on the northern rim of the Tengger caldera at twenty-seven hundred and seventy metres, and it is where the photograph of Bromo is taken from: the whole caldera floor of volcanic sand below, the cluster of cones rising out of it, and Semeru smoking in the background forty kilometres away.',
    'Getting there is an industry. Jeeps leave Cemoro Lawang and the other rim villages between three and four in the morning, drive up a steep road, and park in a lot below the viewpoint from which it is a ten-minute walk up steps. In season there are several hundred people on the platform and the good positions are taken an hour before the light.',
    'Two alternatives are worth knowing. Seruni Point and Kingkong Hill are lower viewpoints on the same rim with substantially the same view and a fraction of the crowd, and the jeep drivers will take you to either if you ask rather than following the default. And it is cold: twenty-seven hundred metres before dawn in the dry season is around five degrees with wind, and people routinely arrive in shorts and buy a blanket from the vendors at the top.'
  ],
  see: [
    { n: 'Sunrise over the caldera',
      d: 'Bromo, Batok and Semeru with the sand sea below. The light arrives over about twenty minutes.' },
    { n: 'Seruni Point',
      d: 'A lower viewpoint on the same rim with nearly the same view and a fraction of the people. Ask the driver.' },
    { n: 'Kingkong Hill',
      d: 'The other alternative, also quieter, and reached by a short walk from a different parking area.' },
    { n: 'Semeru erupting',
      d: 'Indonesia’s most active volcano puffs on a cycle of twenty to thirty minutes, visible from here on a clear morning.' },
    { n: 'The cold',
      d: 'Around five degrees before dawn with wind. Vendors sell blankets at the top because so many people need them.' },
    { n: 'Staying after sunrise',
      d: 'Most of the crowd leaves within fifteen minutes of the sun appearing. The light is better for the next hour.' }
  ],
  when: 'May to September for clear mornings. The viewpoint is open all year and clouded out often in the wet season.',
  stay: 'Two hours, within a Bromo trip.',
  move: 'Jeeps from Cemoro Lawang and the rim villages from three in the morning. Ten minutes on steps from the car park.',
  eat: 'Tea and fried snacks from the stalls at the viewpoint, which is all there is and is welcome.'
},

'LBK-segara-anak': {
  intro: [
    'Segara Anak is the crater lake inside Mount Rinjani, six kilometres across and about two hundred metres deep, sitting at two thousand metres with the crater walls rising six hundred metres above it on all sides. The name means child of the sea and the water is a deep blue-green.',
    'Inside the lake is Barujari, a new cone that has grown since the 1940s and erupted as recently as 2016, which means the lake is sitting on an active vent rather than a dormant one. The eruptions raise the water temperature and have killed fish, and they close the mountain.',
    'You get there as part of the Rinjani trek, descending from the crater rim at Senaru or Sembalun, which is about two hours down a steep and loose path. At the outflow there are hot springs where the water comes out at around forty degrees and runs into pools, and this is where trekkers sit after the descent and before the climb out. The lake holds introduced carp and tilapia and Sasak people come up to fish it, carrying the catch out on foot.'
  ],
  see: [
    { n: 'The hot springs',
      d: 'At the lake outflow, around forty degrees, running into pools. Where every trekker goes after the descent.' },
    { n: 'Barujari',
      d: 'The active cone inside the lake, grown since the 1940s and erupting as recently as 2016.' },
    { n: 'The crater walls',
      d: 'Six hundred metres above the water on all sides, which is what makes the lake feel the way it does.' },
    { n: 'The descent from the rim',
      d: 'Two hours down a steep loose path, and three hours back up, which is the hardest part of the trek.' },
    { n: 'The fishing',
      d: 'Sasak people come up to fish introduced carp and tilapia and carry the catch out on foot.' },
    { n: 'Camping by the water',
      d: 'Most itineraries camp a night at the lake, which is the best night of the trek.' }
  ],
  when: 'April to December. The mountain closes roughly January to March and for volcanic activity.',
  stay: 'A night, within a three-day Rinjani trek.',
  move: 'Only on foot, from the Senaru or Sembalun rim. Guides and porters are compulsory.',
  eat: 'Whatever the porters cook at the lake camp, which is cooked over wood and is remarkably good.'
},

'EJV-semeru': {
  intro: [
    'Semeru is the highest mountain in Java at three thousand six hundred and seventy-six metres and the most active volcano in the country, with a summit crater, Jonggring Saloko, that puts out an ash plume every twenty to thirty minutes almost continuously. The Javanese tradition holds it to be the home of the gods and the axis of the world.',
    'It is a dangerous mountain and that is not a formality. The 2021 pyroclastic flows killed over fifty people in the valleys below, there have been fatalities among climbers from gas and from falling rock in the summit gully, and the summit is officially closed to climbers much of the time. When it is open the standard trek is three days from Ranu Pani.',
    'Even without the summit the lower route is worth doing. Ranu Kumbolo, a lake at twenty-four hundred metres about four hours in, is a camping spot of unusual beauty with the cone above it and deer coming down to drink, and the Oro-oro Ombo savannah beyond it is open grass with Semeru at the end. Many trekkers now go to Kalimati at twenty-seven hundred metres, see the sunrise from there, and turn round, which is the sensible version.'
  ],
  see: [
    { n: 'Ranu Kumbolo',
      d: 'A lake at twenty-four hundred metres, four hours in, with the cone above it. The best camp in Java.' },
    { n: 'Oro-oro Ombo',
      d: 'Open savannah beyond the lake with Semeru at the end of it, which is the signature view of the trek.' },
    { n: 'The ash plume',
      d: 'Every twenty to thirty minutes, visible from the whole route, which is what makes this mountain different.' },
    { n: 'Kalimati',
      d: 'The last camp at twenty-seven hundred metres, and the sensible turning point when the summit is closed.' },
    { n: 'The summit',
      d: 'Officially closed much of the time, with real fatalities from gas and rockfall. Do not freelance this.' },
    { n: 'The permit',
      d: 'Booked online in advance with a quota, and the park closes the route for activity and for annual maintenance.' }
  ],
  when: 'May to September. Permits are quota-limited and booked online; the route closes in the wet season and for eruptions.',
  stay: 'Three days, two nights.',
  move: 'Ranu Pani trailhead, three hours from Malang. Permits in advance; guides effectively compulsory.',
  eat: 'Carried in. Malang afterwards, which has the best food in east Java.'
},

'NTT-sumba': {
  intro: [
    'Sumba is an island about the size of Jamaica between Flores and Australia, and it is the least changed place in Indonesia that is easy to reach. Much of the population practises Marapu, an ancestral religion with its own ritual calendar, alongside Christianity, and the traditional villages are built around megalithic stone tombs weighing many tonnes.',
    'The architecture is specific: a cluster of houses with towering thatched peaked roofs around a central plaza, the tombs set into the plaza itself, and the whole thing on a defensible hilltop. West Sumba has the best preserved villages. The tombs are still being made, with the slabs quarried, dragged by hundreds of people and raised over days, accompanied by buffalo sacrifice.',
    'Pasola is the thing Sumba is known for abroad: a ritual battle on horseback in February and March, timed to the arrival of the nyale sea worms, in which two sides throw blunted spears at each other at a gallop. Injuries happen and are considered to feed the land. The south coast has some of the best empty beaches in Indonesia, and an extremely expensive resort at Nihi has made the island quietly famous among people who can afford it.'
  ],
  see: [
    { n: 'The traditional villages',
      d: 'Peaked thatched houses round a plaza with megalithic tombs set in it. Ratenggaro and Tarung are the best.' },
    { n: 'Pasola',
      d: 'A ritual spear battle on horseback in February and March, timed by the nyale worms rather than a calendar.' },
    { n: 'The tomb building',
      d: 'Still done: slabs quarried, dragged by hundreds of people and raised over days with buffalo sacrifice.' },
    { n: 'Weekuri lagoon',
      d: 'A saltwater lake separated from the ocean by a rock bar on the west coast, pale turquoise and shallow.' },
    { n: 'The ikat weaving',
      d: 'East Sumba hinggi cloth, dyed with indigo and morinda over months, with motifs recording clan and status.' },
    { n: 'The south coast beaches',
      d: 'Long, empty and with serious surf. Almost nothing built on most of them.' }
  ],
  when: 'April to October. February and March for Pasola, which is also the wet season.',
  stay: 'Five nights.',
  move: 'Fly to Tambolaka in the west or Waingapu in the east. A car and driver; distances are long and roads mixed.',
  eat: 'Simple local food. The island’s own cashews and the Sumba coffee are both worth buying.'
},

'BLI-tanah-lot': {
  intro: [
    'Tanah Lot is a temple on a rock in the sea off the southwest coast of Bali, about twenty kilometres from Denpasar, and it is one of the seven sea temples that ring the island, each within sight of the next, built to form a chain of spiritual protection. It is attributed to the sixteenth-century Javanese priest Dang Hyang Nirartha.',
    'The rock is the whole image: a mushroom of eroded tuff with the temple on top, accessible on foot at low tide and cut off at high. Non-worshippers cannot go up into the temple itself. At the base there is a spring of fresh water in the sea rock, and a cave in which sea snakes live and which a priest will bless you at for a donation.',
    'It is extremely busy at sunset, which is when the light is behind the rock and the photograph works, and the approach is several hundred metres of market stalls. The honest advice is to come an hour before and walk north along the cliff path, where there are two more temples, Batu Bolong on an arch and Batu Mejan, and far fewer people. About a third of the rock is reinforced concrete after erosion threatened it in the 1980s.'
  ],
  see: [
    { n: 'The rock at low tide',
      d: 'When you can walk out to the base. Check the tide table; at high water you see it only from the shore.' },
    { n: 'Sunset',
      d: 'The light goes behind the rock and the silhouette is the photograph. Also when several thousand people are there.' },
    { n: 'The cliff path north',
      d: 'Towards Batu Bolong, a temple on a natural arch, with a fraction of the crowd and arguably a better view.' },
    { n: 'The freshwater spring',
      d: 'Coming out of the sea rock at the base, which is part of why the site was chosen.' },
    { n: 'The sea snake cave',
      d: 'At the foot of the rock, with a priest who will bless visitors for a donation. Make your own judgment.' },
    { n: 'The concrete',
      d: 'About a third of the rock was reinforced in the 1980s when erosion threatened to collapse it. Look for the joins.' }
  ],
  when: 'April to October. An hour before sunset, and check the tide. Sarong and sash required.',
  stay: 'Two hours.',
  move: 'Forty minutes from Kuta, twenty from Canggu. Traffic in the late afternoon is heavy, so leave early.',
  eat: 'Warungs along the approach, or back to Canggu. The cliff-edge cafes north of the temple are quieter.'
},

'NSW-tangkoko': {
  intro: [
    'Tangkoko is a nature reserve on the northeastern tip of Sulawesi covering about nine thousand hectares of lowland forest below a group of volcanoes, and it is the most reliable place in the world to see two animals: the spectral tarsier, the smallest primate in Sulawesi, and the crested black macaque.',
    'The tarsiers are the draw. They are nocturnal, about the size of a fist, with eyes each as large as their brain, and they sleep in family groups inside strangler figs and come out at dusk. Guides know which trees are in use, so you stand at the base of a fig at half past five and watch five or six of them emerge and start calling, which is a sound like a bird.',
    'The crested black macaque is endemic to this corner of Sulawesi, critically endangered, with a punk crest and a pink rump, and it is the species in the famous monkey selfie copyright case. Troops of fifty or more are habituated and are usually found within an hour. There are also hornbills, maleo, which is a bird that buries its eggs in hot volcanic sand to incubate them, and bear cuscus. Black sand beaches run along the reserve edge.'
  ],
  see: [
    { n: 'Spectral tarsiers at dusk',
      d: 'Emerging from strangler figs at about half past five, five or six at a time. Guides know the active trees.' },
    { n: 'The crested black macaque',
      d: 'Endemic to this corner of Sulawesi, critically endangered, habituated, and usually found within an hour.' },
    { n: 'The maleo',
      d: 'A bird that buries its eggs in hot volcanic sand to incubate. Nesting grounds on the beach, seen with luck.' },
    { n: 'The knobbed hornbill',
      d: 'Endemic, loud, and common in the canopy, which makes the forest sound unlike anywhere else.' },
    { n: 'The black beaches',
      d: 'Volcanic sand along the reserve edge, where the maleo nest and where the walk often finishes.' },
    { n: 'Night walks',
      d: 'For the tarsiers, cuscus and owls, which is when the forest is at its most active.' }
  ],
  when: 'All year. March to October is drier. Dusk is the key time whatever the season.',
  stay: 'Two nights, with a dusk and a dawn walk.',
  move: 'Two hours east of Manado. Guides are compulsory and are arranged at the Batuputih village gate.',
  eat: 'Homestays in Batuputih village, which do simple Minahasan food, and the fish is landed on the beach.'
},

'WJV-tangkuban-perahu': {
  intro: [
    'Tangkuban Perahu is a volcano thirty kilometres north of Bandung whose name means overturned boat, after a Sundanese legend in which a young man, tricked into trying to marry his own mother, kicks over the boat he has been building and it becomes the mountain. The profile from Bandung does look like an upturned hull.',
    'What makes it unusual among Indonesian volcanoes is that a road goes to the crater rim, so you can park and be looking into an active crater in two minutes. Ratu, the main crater, is about a kilometre and a half across with a sulphurous floor and fumaroles, and a path runs along part of the rim.',
    'Two smaller craters are accessible on foot. Domas, a twenty-minute walk down, has fumaroles and boiling mud at close range where guides boil eggs in the hot ground, and the gas there is strong enough that the crater is closed when concentrations rise. Upas is the third. The site is well managed with a shuttle from the lower gate, and the main problem is the persistent vendors and the crowds, which are heaviest at weekends.'
  ],
  see: [
    { n: 'Ratu crater',
      d: 'A kilometre and a half across with a sulphurous floor and fumaroles, reached by road in two minutes from the car park.' },
    { n: 'Domas crater',
      d: 'A twenty-minute walk down to fumaroles and boiling mud, where guides boil eggs in the ground.' },
    { n: 'The rim path',
      d: 'Along part of Ratu, which gets you away from the main viewing platform and the vendors.' },
    { n: 'The legend',
      d: 'The Sangkuriang story, which is the central Sundanese myth and explains the shape and the lake basin below.' },
    { n: 'Ciater hot springs',
      d: 'Twenty minutes down the far side, fed by the volcano, and busy with Indonesian families.' },
    { n: 'The tea plantations',
      d: 'On the slopes below, which you drive through and which are worth stopping in.' }
  ],
  when: 'May to September. Early morning before the cloud and the weekend crowds. Weekdays are far better.',
  stay: 'Two hours.',
  move: 'Thirty kilometres north of Bandung, an hour by road. A shuttle runs from the lower gate to the rim.',
  eat: 'Warungs at the rim. Lembang on the way down has better options and a famous floating market.'
},

'BLI-tegallalang': {
  intro: [
    'Tegallalang is a rice terrace valley ten kilometres north of Ubud, and it is the most photographed rice landscape in Indonesia. The terraces fall steeply on both sides of a narrow valley with palms along the floor, and the light in the early morning comes down the valley in a way that explains why it is on so many postcards.',
    'It is small. The whole thing is perhaps a kilometre of valley, and the road along the top is a line of cafes and shops with viewing platforms built out over the edge, which means the view is monetised in a way the UNESCO terraces at Jatiluwih are not. There are swings, nests and various other photo installations, and a donation is asked at several points on the path down.',
    'Whether that spoils it depends on when you come. At seven in the morning the cafes are opening, the farmers are working, and the valley is quiet; by ten it is coaches. The path down through the terraces and up the other side takes about an hour and is steep, and once you are off the top road it is genuinely beautiful. The subak irrigation system here is the same cooperative institution that gave Jatiluwih its listing.'
  ],
  see: [
    { n: 'The valley at seven in the morning',
      d: 'Before the coaches, when the farmers are out and the light comes down the valley. The only time to be here.' },
    { n: 'The walk down and up',
      d: 'An hour through the terraces and up the far side, steep, which gets you away from the road entirely.' },
    { n: 'The subak',
      d: 'The same ninth-century cooperative irrigation that the Jatiluwih listing is for, visible in the channels.' },
    { n: 'The Tegenungan waterfall',
      d: 'Twenty minutes south, a wide fall with a pool you can swim in, and busy for the same reasons.' },
    { n: 'The wood carving at Pujung',
      d: 'Just north, where the large garuda and door panels are carved, in workshops along the road.' },
    { n: 'Jatiluwih instead',
      d: 'Ninety minutes away, six hundred hectares, UNESCO listed and almost empty. The better terraces by a distance.' }
  ],
  when: 'April to October. Seven in the morning. The terraces look completely different depending on the planting cycle.',
  stay: 'Two hours.',
  move: 'Ten kilometres north of Ubud, twenty minutes by scooter. The road along the top is narrow and parking is difficult.',
  eat: 'Any of the terrace-edge cafes, which charge for the view and do a reasonable breakfast.'
},

'PAP-dani': {
  intro: [
    'The Dani are the largest group in the Baliem Valley, perhaps two hundred thousand people, and they were unknown to the outside world until 1938. Their villages are compounds of round houses with conical thatched roofs, called honai, built in groups behind a fence: a men’s house, several women’s houses, a cooking house and a pig enclosure, with the pigs as the central form of wealth.',
    'Dani agriculture is intensive sweet potato cultivation on hand-dug mounds and terraces with drainage ditches, worked with digging sticks, and it supports a dense population at sixteen hundred metres. Men traditionally wore only a gourd, the horim, and women a grass skirt, and some older people still do, particularly in the upper valleys away from the main road.',
    'A visit means walking between villages, which takes two to six days depending on the route, crossing rivers on rattan suspension bridges and sleeping in honai. It also means being honest about what the exchange is: villages charge for photographs and for displays, some of the dress is put on for visitors, and the relationship with the Indonesian state is politically fraught. A permit is required and the security position should be checked.'
  ],
  see: [
    { n: 'A village compound',
      d: 'Men’s and women’s honai, a cooking house and the pig enclosure, behind a fence, which is the whole social unit.' },
    { n: 'Trekking between villages',
      d: 'Two to six days up the side valleys, crossing rattan bridges, sleeping in honai.' },
    { n: 'The sweet potato terraces',
      d: 'Hand-dug mounds with drainage ditches, worked with digging sticks, supporting a dense highland population.' },
    { n: 'A pig feast',
      d: 'Cooked in a stone-lined earth oven with hot rocks and leaves. Arranged through a guide and expensive.' },
    { n: 'The mummies',
      d: 'Smoked ancestral mummies kept in a few villages, shown for a fee, which is a transaction rather than a visit.' },
    { n: 'The permit',
      d: 'The surat keterangan jalan, obtained in Wamena and checked. Confirm the security position before you travel.' }
  ],
  when: 'May to September is drier. The valley is cool at sixteen hundred metres and rains most afternoons.',
  stay: 'A week, with four or five days walking.',
  move: 'Fly to Wamena. Guides, porters and the permit all arranged there.',
  eat: 'Sweet potato, which is the staple, and whatever a guide carries. Wamena has a few simple places.'
},

'KAL-derawan': {
  intro: [
    'The Derawan Islands are an archipelago off the east coast of Kalimantan, and they are the best thing almost nobody has heard of in Indonesian diving. Four islands matter: Derawan itself, which has the accommodation, Sangalaki for mantas, Kakaban for a lake, and Maratua for the walls.',
    'Kakaban is the strange one. The island has a lake in its middle, a former lagoon lifted above sea level and now brackish, containing four species of jellyfish that have lost their sting because there are no predators in it. You swim among thousands of them and they bump into you harmlessly. There are only a handful of such lakes in the world, the best known being in Palau.',
    'Sangalaki has one of the largest green turtle nesting populations in Southeast Asia, with females coming ashore most nights of the year, and reef mantas feeding in the shallows off it. Maratua is a classic atoll with walls, a channel that runs hard on the tide, and barracuda in a tornado at Big Fish Country. Getting there means a flight to Berau and a two to three hour boat, which is why it stays quiet.'
  ],
  see: [
    { n: 'The stingless jellyfish lake',
      d: 'On Kakaban, four species that lost their sting for want of predators. Swim among thousands of them.' },
    { n: 'Sangalaki turtles',
      d: 'Green turtles coming ashore to nest most nights of the year, one of the largest populations in the region.' },
    { n: 'The mantas',
      d: 'Reef mantas feeding in the shallows off Sangalaki, visible on a snorkel as well as a dive.' },
    { n: 'Big Fish Country',
      d: 'A channel site at Maratua with a barracuda tornado on the incoming tide.' },
    { n: 'Derawan jetty',
      d: 'Turtles grazing in the shallows under the accommodation, which you can snorkel to from the steps.' },
    { n: 'The remoteness',
      d: 'A flight to Berau and a two to three hour boat, which is exactly why the reefs are in the state they are.' }
  ],
  when: 'March to October. December to February brings weather that cuts the boat crossings.',
  stay: 'Five nights.',
  move: 'Fly to Berau or Tarakan, then road to Tanjung Batu and two to three hours by boat.',
  eat: 'At the island accommodation, which is fish and rice and not much else.'
},

'CJV-dieng': {
  intro: [
    'The Dieng Plateau is a volcanic caldera at about two thousand metres in central Java, and it is the oldest Hindu site on the island: a group of small stone temples built from the seventh to the ninth centuries, which makes them earlier than Borobudur and Prambanan. Eight of what were once about four hundred survive.',
    'The temples are small, square and plain compared with what came later, and they are named after characters from the Mahabharata by later tradition rather than by their builders. Arjuna, the main group, stands in a field with the caldera walls around it. The plateau was a pilgrimage centre and the name comes from a Sanskrit phrase meaning the abode of the gods.',
    'The rest of the plateau is the volcano. Sikidang is a field of boiling mud and sulphur vents you walk among on boardwalks, Telaga Warna is a lake that changes colour with the sulphur content, and Candradimuka and Sileri are active craters. At two thousand metres it is cold: frost forms in the dry season and the Dieng ponds have iced over often enough to have a local name for it. Sunrise from Sikunir, a short climb, is the standard early start.'
  ],
  see: [
    { n: 'The Arjuna temple group',
      d: 'Seventh to ninth century, the oldest Hindu temples in Java, standing in a field inside the caldera.' },
    { n: 'Sikidang crater',
      d: 'A field of boiling mud and sulphur vents crossed by boardwalks, with the gas strong enough to notice.' },
    { n: 'Telaga Warna',
      d: 'A lake that shifts between turquoise, green and yellow with the sulphur concentration.' },
    { n: 'Sikunir sunrise',
      d: 'A twenty-minute climb for a cloud sea with Sindoro and Sumbing beyond. Cold and worth it.' },
    { n: 'The frost',
      d: 'At two thousand metres the dry season brings frost and occasionally ice on the ponds, which is remarkable for Java.' },
    { n: 'The dreadlocked children',
      d: 'A local phenomenon of children born with matted hair, held to be significant, with a cutting ceremony each year.' }
  ],
  when: 'May to September. Cold at this altitude in any month, and the frost comes in July and August.',
  stay: 'A night at Dieng village with a four in the morning start.',
  move: 'Two hours from Yogyakarta or ninety minutes from Wonosobo. A car or a motorbike.',
  eat: 'Carica, a highland papaya that grows only here, made into a syrup, and mie ongklok at Wonosobo.'
},

'YOG-kraton': {
  intro: [
    'The Kraton is the walled palace compound of the Sultan of Yogyakarta, founded in 1755 after the division of the Mataram kingdom, and it is still the Sultan’s residence and the seat of a working court. The current Sultan is also the governor of the special region, which is the only hereditary governorship in Indonesia.',
    'The compound is a kilometre square and contains a town inside the walls, with about twenty-five thousand people living in it. The palace proper, the part open to visitors, is a sequence of pavilions on a north-south axis that is itself significant: it runs from Merapi in the north through the palace to the south coast, aligning the court between the volcano and the sea, which are the two great forces in Javanese cosmology.',
    'What is open is the Pagelaran and the Siti Hinggil, the audience pavilions, a museum of court objects, carriages and gamelan, and some of the inner courts. The court gamelan is played on set days and there are dance and wayang performances in the mornings. Taman Sari, the ruined eighteenth-century water palace, is inside the same walls and is included in most itineraries. Guides are court servants in traditional dress and are included in the ticket.'
  ],
  see: [
    { n: 'The Siti Hinggil',
      d: 'The raised audience pavilion where the Sultan sat, with the regalia and the carved and gilded woodwork.' },
    { n: 'The gamelan',
      d: 'The court orchestra played on set days. Check the schedule; hearing it is worth timing the visit around.' },
    { n: 'Taman Sari',
      d: 'The eighteenth-century water palace inside the same walls, ruinous, with bathing pools and underground passages.' },
    { n: 'The axis',
      d: 'North to Merapi and south to the sea, with the palace between. The whole plan follows from it.' },
    { n: 'The museum',
      d: 'Court dress, carriages, gifts from European monarchs, and the Sultan’s own collection.' },
    { n: 'The kampung inside the walls',
      d: 'Twenty-five thousand people live in the compound. The lanes behind the palace are a working neighbourhood.' }
  ],
  when: 'May to September. Mornings, when the performances are on and before the heat.',
  stay: 'Two and a half hours with Taman Sari.',
  move: 'In the centre of Yogyakarta, walkable from Malioboro. Separate tickets for the Kraton and Taman Sari.',
  eat: 'Gudeg at one of the places behind the palace, and the Kauman batik lanes are on the way out.'
},

'WSU-mentawai': {
  intro: [
    'The Mentawai Islands are a chain of four large islands and many small ones about a hundred and fifty kilometres off the west coast of Sumatra, separated from the mainland long enough that the wildlife and the people both went their own way. There are four endemic primates, and the Mentawai people have their own language and, in the interior, their own religion.',
    'They are famous for surf. The islands sit directly in the path of swell generated in the Southern Ocean, the reefs are well shaped, and there are more than seventy named breaks within reach of a boat, which makes this one of the two or three best surf regions in the world. The industry is charter boats and a growing number of land camps, and it runs from April to October.',
    'The interior is a different trip. Siberut, the largest island, has a UNESCO biosphere reserve of rainforest and clan longhouses called uma, where traditional practice including full-body tattooing and the role of the sikerei, a shaman, has survived despite a century of missionary and government pressure. Trekking in from Muara Siberut with a guide takes three to seven days and is wet, muddy and genuinely remote.'
  ],
  see: [
    { n: 'The surf',
      d: 'Seventy-plus named breaks, among the best in the world, from April to October. Charter boats or land camps.' },
    { n: 'Siberut interior',
      d: 'Three to seven days trekking to clan longhouses in rainforest. Wet, muddy and the real reason to come here.' },
    { n: 'The uma',
      d: 'Clan longhouses with the skulls of hunted animals on the walls, which are the centre of Mentawai social life.' },
    { n: 'The sikerei',
      d: 'Shamans, tattooed, still practising, whose role has survived a century of pressure to abandon it.' },
    { n: 'The endemic primates',
      d: 'Four species found nowhere else, including the Kloss gibbon and the pig-tailed langur, all threatened.' },
    { n: 'The tattooing',
      d: 'Full-body geometric work done with a needle and soot, one of the oldest tattoo traditions in the world.' }
  ],
  when: 'April to October for surf. The islands are wet in every month; the interior trek is muddy whenever you go.',
  stay: 'Ten days for a surf charter, a week for Siberut.',
  move: 'Ferry from Padang to Siberut or Sipora, ten to twelve hours overnight, or a small flight. Surf charters leave from Padang.',
  eat: 'Aboard on a charter. In the interior it is sago, taro and whatever is caught, cooked in bamboo.'
},

'NTT-sumba-beaches': {
  intro: [
    'The south and west coasts of Sumba have some of the emptiest good beaches in Indonesia, and the reason is simply that almost nobody goes there. The island has two airports, long distances, mixed roads, and an economy that has nothing to do with tourism outside a handful of places.',
    'Walakiri in the east is the famous one, a shallow bay with mangroves standing in the water that are photographed in silhouette at sunset. Watu Parunu, Tarimbang and Pero are long surf beaches on the south coast with nothing on them. Nihiwatu, now an extremely expensive resort, sits on a private surf break that the hotel rations to ten surfers a day.',
    'The water is open ocean and the swell is serious: there are rips on most of these beaches and no lifeguards anywhere, which is worth taking seriously. Weekuri on the far west is the exception, a saltwater lagoon cut off from the sea by a rock bar, shallow, pale and safe to swim. The coast also has rock tombs and traditional villages within a few kilometres of several of the beaches, so the two things combine.'
  ],
  see: [
    { n: 'Walakiri at sunset',
      d: 'A shallow bay with mangroves standing in the water, silhouetted. The one Sumba image people have seen.' },
    { n: 'Weekuri lagoon',
      d: 'A saltwater lake behind a rock bar on the far west coast, shallow, pale turquoise and safe to swim.' },
    { n: 'Tarimbang',
      d: 'A horseshoe bay on the south coast with a surf break, a couple of homestays and nothing else.' },
    { n: 'Pero and Ratenggaro',
      d: 'A west coast beach with a traditional village of peaked houses and stone tombs immediately behind it.' },
    { n: 'Watu Parunu',
      d: 'A cliff and arch on the far east coast, with surf and almost no access.' },
    { n: 'The rips',
      d: 'Open ocean swell, strong rips and no lifeguards on any of these beaches. Take it seriously.' }
  ],
  when: 'April to October. The south coast surf is biggest from May to September.',
  stay: 'Five nights, combined with the villages inland.',
  move: 'Fly to Tambolaka for the west or Waingapu for the east. A car and driver; the island is large and the roads mixed.',
  eat: 'Homestay food. There is very little in the way of restaurants outside the two towns.'
},

'BLI-tulamben': {
  intro: [
    'Tulamben is a village on the northeast coast of Bali whose entire economy is one shipwreck. The USAT Liberty was an American cargo ship torpedoed by a Japanese submarine in 1942, beached at Tulamben, and left there until the 1963 eruption of Agung shifted it off the sand and down the slope, where it now lies in five to thirty metres about thirty metres from the shore.',
    'That proximity is what makes it one of the most dived wrecks in the world. There is no boat: you walk in off the pebble beach, often with a local woman carrying your tanks on her head, which is a long-established arrangement and an industry in the village. The wreck is a hundred and twenty metres long, broken, heavily encrusted, and full of fish.',
    'It gets busy. At eight in the morning in high season there can be sixty divers on it, which is why the serious advice is to dive it at six, before the day boats arrive from the south, or at night, when the bumphead parrotfish come in to sleep in the wreck in a school of twenty or thirty. There are two other good sites either side, the Drop Off and the Coral Garden, and the whole coast is black sand in rain shadow and drier than the rest of Bali.'
  ],
  see: [
    { n: 'The Liberty wreck',
      d: 'A hundred and twenty metres of 1942 cargo ship in five to thirty metres, thirty metres off the beach. No boat needed.' },
    { n: 'Diving it at six in the morning',
      d: 'Before the day boats arrive from the south. By eight there can be sixty people on it.' },
    { n: 'The bumphead parrotfish',
      d: 'A school of twenty or thirty that come in to sleep in the wreck. Best on an early morning or night dive.' },
    { n: 'The tank carriers',
      d: 'Local women who carry cylinders to the water on their heads, which is a long-standing village industry.' },
    { n: 'The Drop Off',
      d: 'A wall immediately east of the wreck, less dived and in some ways better.' },
    { n: 'Snorkelling it',
      d: 'The shallowest part of the wreck is at five metres, which means snorkellers get a real look at it.' }
  ],
  when: 'April to October for visibility. This coast is in rain shadow and is drier than the rest of Bali all year.',
  stay: 'Two nights, which gets you two early dives.',
  move: 'Three hours from the airport on the east coast road, fifteen minutes north of Amed.',
  eat: 'Warungs along the road, and grilled fish. Amed has more choice fifteen minutes south.'
},

'EJV-tumpak-sewu': {
  intro: [
    'Tumpak Sewu is a waterfall in east Java about a hundred and twenty metres high and shaped as a horseshoe, with water coming over the whole arc rather than in a single drop, which is where the name comes from: a thousand waterfalls. It is on the southern flank of Semeru and is fed by the rivers off it.',
    'There are two ways to see it and they are completely different. The viewpoint on the rim gives you the full horseshoe from above and takes ten minutes from the car park. Getting to the bottom involves a descent of about a hundred and twenty metres on bamboo ladders, ropes and mud, then wading up the river in the spray, and it takes an hour each way.',
    'The descent is genuinely steep and the ladders are maintained by local people rather than to any standard, and people have been hurt on it. It is also the point: standing in the river in the middle of the horseshoe with water coming down on three sides is one of the best things in Java. Go early, wear shoes you can wade in, expect to be soaked, and take a guide, which the village requires anyway. Goa Tetes, a cave with its own falls, is on the way down.'
  ],
  see: [
    { n: 'The rim viewpoint',
      d: 'Ten minutes from the car park, with the full hundred-and-twenty-metre horseshoe from above.' },
    { n: 'The descent to the base',
      d: 'An hour down bamboo ladders, ropes and mud, then wading up the river. Steep, wet and the whole reason to come.' },
    { n: 'Standing in the horseshoe',
      d: 'Water coming down on three sides in the spray. Expect to be completely soaked.' },
    { n: 'Goa Tetes',
      d: 'A cave with its own waterfall and travertine formations, on the route down, often skipped.' },
    { n: 'Going early',
      d: 'Seven in the morning, before the crowds on the ladders and before the cloud comes over Semeru behind.' },
    { n: 'The guide',
      d: 'Required by the village for the descent, and worth having regardless. The ladders are locally maintained.' }
  ],
  when: 'May to September. The falls are bigger in the wet season and the descent is then genuinely dangerous.',
  stay: 'Half a day.',
  move: 'Two hours from Malang, on the way to or from Bromo. A car; the last stretch is a rough lane.',
  eat: 'Warungs at the car park. Malang afterwards for east Javanese food.'
},

'NTT-alor': {
  intro: [
    'Alor is an island at the far eastern end of the Lesser Sundas, past Flores and Lembata, and it is where the Indonesian dive industry goes when it wants somewhere nobody else is. The Pantar Strait between Alor and Pantar funnels the Indonesian Throughflow, which makes the currents fierce and the reefs correspondingly productive.',
    'The diving is advanced. Sites like Clown Valley, a field of anemones with more clownfish than seems plausible, and the Great Wall of Texas, which is a current-swept wall, need competence and a reef hook. The water is also noticeably colder than elsewhere in Indonesia because of upwelling, which is why the coral is in the state it is and why you want a longer wetsuit than you expect.',
    'Above water Alor is mountainous, dry and culturally dense: over a dozen languages on one island, traditional villages in the hills at Takpala and Monbang with pyramidal thatched houses, and the moko, small bronze drums of uncertain origin that were used as bride price and are still held as heirlooms. There is almost no tourism infrastructure beyond Kalabahi, the town, and a handful of dive resorts.'
  ],
  see: [
    { n: 'Clown Valley',
      d: 'A field of anemones carpeting the bottom with clownfish in numbers that do not look real. Strong current.' },
    { n: 'The Pantar Strait',
      d: 'Where the Throughflow funnels between islands, which is why the diving here is what it is and why it is advanced.' },
    { n: 'Takpala',
      d: 'A traditional Abui village in the hills with pyramidal thatched houses, reached by a short steep road.' },
    { n: 'The moko',
      d: 'Small bronze drums of unknown origin used as bride price, still held as heirlooms and shown in the Kalabahi museum.' },
    { n: 'The cold water',
      d: 'Upwelling makes this noticeably colder than the rest of Indonesia. Bring more wetsuit than you think you need.' },
    { n: 'The languages',
      d: 'Over a dozen on one island, several of them non-Austronesian, which is unusual and much studied.' }
  ],
  when: 'April to November. The best visibility is July to October, when the water is also coldest.',
  stay: 'A week.',
  move: 'Fly to Kalabahi from Kupang, or a ferry from Larantuka on Flores. Dive resorts arrange transfers.',
  eat: 'At the resort, or in Kalabahi, which has a market and simple local places.'
},

'ACE-baiturrahman': {
  intro: [
    'The Baiturrahman Grand Mosque is the central mosque of Banda Aceh and the symbol of the province. The original was burned by Dutch troops in 1873 during the Aceh War, and the Dutch then built a replacement as a conciliatory gesture, finished in 1881, in a Mughal revival style with black domes and a single minaret. It was designed by a Dutch architect and it looks nothing like a traditional Acehnese mosque.',
    'It has been extended repeatedly and now has seven domes and eight minarets with capacity for around nine thousand people. In 2017 the forecourt was given a set of umbrella canopies on the Medina model, which doubled the prayer space and changed the appearance considerably. Opinion locally is divided about them.',
    'The reason the building carries the weight it does is 2004. The tsunami on 26 December killed over sixty thousand people in Banda Aceh alone, flooded the city centre, and the mosque survived with water in it and became the refuge for thousands of people in the days afterwards. Photographs of it standing in the flood are among the defining images of the disaster. It is a working mosque; visitors are welcome outside prayers with modest dress and robes provided at the gate.'
  ],
  see: [
    { n: 'The exterior',
      d: 'Seven black domes and eight minarets in a Mughal revival style, with a reflecting pool in front.' },
    { n: 'The umbrella canopies',
      d: 'Added in 2017 on the Medina model, which doubled the prayer space and divides local opinion.' },
    { n: 'The 2004 history',
      d: 'It survived the tsunami with water inside and became the refuge for thousands. The photographs are in the city museum.' },
    { n: 'The prayer hall',
      d: 'Open to visitors outside prayers, with robes provided at the gate and shoes off.' },
    { n: 'The Tsunami Museum',
      d: 'Ten minutes away, designed by Ridwan Kamil, with a dark flooded entrance corridor and the names of the dead.' },
    { n: 'The stranded ship',
      d: 'A boat carried five kilometres inland by the wave and left on top of a house, kept as a memorial.' }
  ],
  when: 'Any month. Outside the five prayers. Aceh is under sharia law; modest dress is not optional.',
  stay: 'An hour, three with the tsunami sites.',
  move: 'In the centre of Banda Aceh. No alcohol anywhere in the province.',
  eat: 'Acehnese curry and mie Aceh, which is the best food in Sumatra, and the coffee, which is served sanger.'
},

'FLO-bajawa': {
  intro: [
    'Bajawa is a town at about eleven hundred metres in the central highlands of Flores, cool and often misty, and it is the base for the Ngada villages, which are the most distinctive traditional settlements on the island. The Ngada are one of several ethnic groups on Flores with their own language and, alongside Catholicism, their own ancestral practice.',
    'A Ngada village is built as two rows of houses facing each other across a central space, and in that space stand two kinds of structure: the ngadhu, a carved wooden post under a conical thatched roof representing a male ancestor, and the bhaga, a small thatched house representing a female one. Each clan has a pair. There are also megalithic stone platforms used for sacrifice.',
    'Bena is the best known and is organised for visitors with a donation and a sarong. Luba next door is smaller and quieter, Gurusina was rebuilt after a fire in 2018, and Tololela requires a walk. Inerie, a near-perfect volcanic cone of two thousand two hundred and forty-five metres, stands directly behind Bena and can be climbed in about four hours from a start before dawn. The local arabica is some of the best in Indonesia.'
  ],
  see: [
    { n: 'Bena',
      d: 'Two rows of houses facing a plaza with ngadhu and bhaga ancestor structures and megalithic platforms.' },
    { n: 'Luba and Tololela',
      d: 'Smaller villages nearby, the second reached on foot, with a fraction of the visitors.' },
    { n: 'Inerie',
      d: 'A near-perfect cone of two thousand two hundred and forty-five metres behind Bena, climbed in about four hours.' },
    { n: 'The hot springs',
      d: 'At Soa and Malanage, the second being where a hot river meets a cold one and you choose your temperature.' },
    { n: 'The ngadhu and bhaga',
      d: 'Male and female ancestor structures in pairs, one per clan, which is the key to reading a Ngada village.' },
    { n: 'Bajawa coffee',
      d: 'Arabica from the slopes around the town, among the best in Indonesia, and sold in the market.' }
  ],
  when: 'April to November. The highlands are cool and misty and it rains hard from December to March.',
  stay: 'Two nights.',
  move: 'Four hours east of Labuan Bajo or two from Ende, on the Trans-Flores road. A car or a motorbike for the villages.',
  eat: 'Simple local food in Bajawa, the coffee, and the local arak, which is distilled from palm.'
},

'ACE-banda-aceh': {
  intro: [
    'Banda Aceh is the capital of Aceh, a city of about two hundred and fifty thousand at the northern tip of Sumatra, and it was the seat of the Sultanate of Aceh which was a major maritime power in the sixteenth and seventeenth centuries. It fought the Dutch for thirty years from 1873 in a war that cost both sides enormously.',
    'Two more recent things define it. The separatist conflict between GAM and the Indonesian state ran from 1976 to 2005 and killed perhaps fifteen thousand people. Then on 26 December 2004 the tsunami killed over sixty thousand people in the city alone, and the scale of the international response and the peace agreement that followed in 2005 are directly connected.',
    'The city has been rebuilt and the memorials are a large part of what there is to see: the Tsunami Museum, two ships carried inland and left where they came to rest, a mass grave, and the Baiturrahman mosque that survived and sheltered the survivors. Aceh has also been under sharia law since 2001, which means no alcohol, modest dress, separate queues in some places, and public caning as a judicial penalty, which visitors should know about before arriving.'
  ],
  see: [
    { n: 'The Tsunami Museum',
      d: 'Designed by Ridwan Kamil, entered through a dark flooded corridor, with the names of the dead on a tower.' },
    { n: 'Baiturrahman Mosque',
      d: 'Built by the Dutch in 1881 after burning the original, and the building that sheltered survivors in 2004.' },
    { n: 'The stranded ship at Lampulo',
      d: 'A boat carried inland and left on top of a house, which saved the people on it, kept as a memorial.' },
    { n: 'PLTD Apung',
      d: 'A two-thousand-six-hundred-tonne power barge carried five kilometres inland. The single most startling object here.' },
    { n: 'Gunongan',
      d: 'A seventeenth-century white sultanate structure built as a private garden for a Pahang princess.' },
    { n: 'Pulau Weh',
      d: 'An hour by ferry, with the diving, and the usual reason people pass through the city.' }
  ],
  when: 'Any month. The wet season here is September to January, which is the reverse of Java.',
  stay: 'Two nights.',
  move: 'Fly to Banda Aceh. No alcohol in the province. Modest dress is expected and enforced in some contexts.',
  eat: 'Mie Aceh, a thick spiced noodle dish, Acehnese curry, and sanger, which is coffee with condensed milk.'
},

'SSW-batutumonga': {
  intro: [
    'Batutumonga is a village on the southern slope of Mount Sesean at about thirteen hundred metres above Rantepao, and it is where you go in Tana Toraja for the view: the whole Sa’dan valley laid out below with terraces, tongkonan roofs scattered through them, and mist in the valley most mornings.',
    'It is also a megalithic site. There is a circle of standing stones at Bori Kalimbuang nearby, over a hundred menhirs up to three metres high, each erected at a funeral ceremony for a figure of high rank, with the earliest dating back several centuries. Some are still being added, which makes it one of the very few megalithic traditions anywhere that is continuous rather than archaeological.',
    'The village has a handful of simple guesthouses on the ridge with terraces facing the valley, which is the reason to stay rather than day-trip. Mount Sesean itself, at two thousand one hundred metres, is a two-hour climb from the village and is the highest point in the region. The road up from Rantepao passes several burial sites, tongkonan rows and a stretch of terracing that is as good as anything in Bali.'
  ],
  see: [
    { n: 'The valley at dawn',
      d: 'Mist filling the Sa’dan valley with terraces and tongkonan roofs emerging. The reason to stay overnight.' },
    { n: 'Bori Kalimbuang',
      d: 'Over a hundred standing stones, each raised at a high-status funeral, and still being added to.' },
    { n: 'Mount Sesean',
      d: 'Two thousand one hundred metres, a two-hour climb from the village, and the highest point in Toraja.' },
    { n: 'The road up',
      d: 'From Rantepao past burial sites, tongkonan rows and terracing, which is worth doing slowly.' },
    { n: 'Lokomata',
      d: 'Burial chambers cut into huge boulders beside the road above the village, which almost nobody stops at.' },
    { n: 'Staying on the ridge',
      d: 'A handful of guesthouses with terraces over the valley, simple and cold at night, and the best beds in Toraja.' }
  ],
  when: 'April to October. July and August for the funeral season. Cold at night at this altitude in any month.',
  stay: 'A night.',
  move: 'An hour and a half up from Rantepao on a steep winding road. A motorbike or a driver.',
  eat: 'Guesthouse dinners, which are home-cooked, and the Toraja coffee grown on these slopes.'
},

'NSU-bawomataluo': {
  intro: [
    'Bawomataluo is a village on a hilltop in south Nias reached by a flight of about a hundred and twenty stone steps, and it is the most complete traditional settlement on the island: around a hundred and forty original houses along a paved stone avenue three hundred metres long, with the chief’s house, the omo sebua, at the head of it.',
    'The omo sebua is the building to look at. It stands on massive ironwood pillars, has a steep roof rising to about sixteen metres, and the interior is a single hall with carved panels, hanging trophies and a gallery. It was built in the mid-nineteenth century without nails, using joinery designed to flex in earthquakes, which is why it survived the 2005 quake that damaged much of the island.',
    'In the avenue outside are stone seats, tables and monoliths moved into place without wheels or draught animals, and the stone jumping pillar: a two-metre column that young men clear from a standing start, which was historically a test of readiness for war and raiding and is now performed for visitors for a fee. Nias had a headhunting and slave-raiding culture until the early twentieth century, and the village layout, on a hill, up steps, with a single defensible avenue, follows directly from that.'
  ],
  see: [
    { n: 'The omo sebua',
      d: 'The chief’s house on ironwood pillars with a sixteen-metre roof, built without nails and designed to flex.' },
    { n: 'The stone avenue',
      d: 'Three hundred metres of paved street with a hundred and forty traditional houses on both sides.' },
    { n: 'The stone jumping',
      d: 'A two-metre pillar cleared from a standing start, historically a war test, now performed for a fee.' },
    { n: 'The megaliths',
      d: 'Stone seats, tables and monoliths in the avenue, moved into place without wheels or animals.' },
    { n: 'The steps up',
      d: 'About a hundred and twenty of them, which is the defensive logic of the whole settlement.' },
    { n: 'Hilisimaetano',
      d: 'A larger village twenty minutes away with more houses and almost no visitors.' }
  ],
  when: 'April to October is drier. Nias is wet in most months.',
  stay: 'Two hours, within a stay in south Nias.',
  move: 'An hour from Teluk Dalam in south Nias. A motorbike or a driver.',
  eat: 'Nothing in the village. Teluk Dalam or the Sorake surf camps.'
},

'BKA-belitung': {
  intro: [
    'Belitung is an island off the east coast of Sumatra in the Java Sea, and its coast is unlike anywhere else in Indonesia: granite boulders the size of houses, rounded and piled on each other, standing in shallow pale water on white sand. The granite is from a batholith that also produced the tin that was the island’s economy for two centuries.',
    'The tin mining shaped everything. The Dutch brought in Chinese labour from the nineteenth century, which is why about a quarter of the population is Chinese Indonesian and why the food has a strong Hakka element, and the industry left the island with pits, lakes and a mining museum. It also left it poor when tin prices fell.',
    'What brought visitors was a film. Laskar Pelangi, from a 2005 novel set on the island, was a national sensation in 2008, and the school in it became a destination. Tanjung Tinggi beach, with the biggest boulder field, was a filming location. The island now has direct flights, a growing beach economy, and island-hopping boat trips out to Lengkuas with its 1882 Dutch lighthouse that you can climb.'
  ],
  see: [
    { n: 'Tanjung Tinggi',
      d: 'The main boulder beach, with granite the size of houses standing in pale shallow water. The image of the island.' },
    { n: 'Lengkuas island',
      d: 'A 1882 Dutch cast-iron lighthouse you can climb, on a sand island with snorkelling off it.' },
    { n: 'The island-hopping trip',
      d: 'A day boat round four or five granite islands with swimming stops, which is what everyone does.' },
    { n: 'The Laskar Pelangi school',
      d: 'A reconstruction of the school from the novel and film, which is why Indonesian visitors come.' },
    { n: 'The tin history',
      d: 'A mining museum at Tanjung Pandan, and the pits and lakes the industry left across the island.' },
    { n: 'The Hakka food',
      d: 'Belitung has a strong Chinese Indonesian population and the noodle soup, mie Belitung, is the local dish.' }
  ],
  when: 'April to October. The Java Sea is calmer and the boat trips more reliable.',
  stay: 'Three nights.',
  move: 'Direct flights from Jakarta to Tanjung Pandan. A car or scooter; the island is small and flat.',
  eat: 'Mie Belitung, a noodle soup with prawn broth and potato, and the seafood, which is excellent and cheap.'
},

'NSU-berastagi': {
  intro: [
    'Berastagi is a market town at about thirteen hundred metres in the Karo highlands of north Sumatra, two hours from Medan, and it sits between two active volcanoes: Sibayak to the north and Sinabung to the south. The altitude makes it cool and the volcanic soil makes it the vegetable and fruit garden for the whole region.',
    'Sibayak is the one people climb. It is two thousand two hundred metres, the walk from the road takes about two hours, and the crater is a sulphurous bowl with fumaroles roaring out of the walls loudly enough to make conversation difficult. Hot springs at the bottom are where most people finish.',
    'Sinabung is the other story. It was dormant for four hundred years and then erupted in 2010 and has been erupting on and off since, with major events in 2014 and 2016 that killed people, destroyed villages and left a permanent exclusion zone. It is closed to climbers and it dominates the view south from the town. The Karo people have their own culture, with distinctive houses at Lingga and Dokan and a secondary burial ceremony, and the market in Berastagi is one of the best in Sumatra.'
  ],
  see: [
    { n: 'Climbing Sibayak',
      d: 'Two hours from the road to a crater with fumaroles loud enough to drown conversation. Hot springs at the bottom.' },
    { n: 'Sinabung',
      d: 'Erupting on and off since 2010, closed to climbers, with an exclusion zone, and visible from the whole town.' },
    { n: 'The fruit market',
      d: 'Passionfruit, marquisa, avocado and the local oranges, grown on the volcanic slopes. One of the best markets in Sumatra.' },
    { n: 'Lingga and Dokan',
      d: 'Karo villages with traditional multi-family houses on stilts with high gabled roofs, some over a century old.' },
    { n: 'Sipiso-piso',
      d: 'An hour south, a hundred-and-twenty-metre waterfall off the Toba caldera rim, with the whole lake behind it.' },
    { n: 'Gundaling hill',
      d: 'A short climb above the town with both volcanoes in one view, which is where the town goes at the weekend.' }
  ],
  when: 'May to September. Cool at this altitude year round and often misty.',
  stay: 'Two nights.',
  move: 'Two hours from Medan by road. A motorbike or a bemo for the villages.',
  eat: 'The market fruit, and Karo food which includes pork. Try the local passionfruit juice, which is a Berastagi thing.'
},

'SSW-bira': {
  intro: [
    'Bira is at the southern tip of the southwestern arm of Sulawesi, about four hours from Makassar, and it has the best beach on the island: a long stretch of fine white sand with clear water and a shelving bottom, facing east so the sunrise is over the water.',
    'The reason the place matters beyond the beach is boatbuilding. The Bugis and Konjo people of this coast have built the phinisi, a two-masted wooden cargo schooner, for centuries, and they still do, by eye and without plans, in open yards on the sand at Tanah Beru and Ara, fifteen minutes from Bira. The hulls are laid up from ironwood planks, dowelled rather than nailed, and the launching involves hundreds of people.',
    'The Bugis were the great seafarers of the archipelago and probably of the Indian Ocean, trading to Australia and Madagascar, and the word bogeyman may derive from their reputation. The diving off Bira is good, with Liukang Loe island opposite and walls and mantas further out at Selayar, and the whole area is far quieter than Bali or Lombok because it takes a day to get to.'
  ],
  see: [
    { n: 'The phinisi yards',
      d: 'At Tanah Beru and Ara, where wooden schooners are built by eye without plans. Walk in; nobody minds.' },
    { n: 'Bira beach',
      d: 'Long, white, fine-grained and east-facing, with a shelving bottom and the sunrise over the water.' },
    { n: 'Liukang Loe',
      d: 'An island opposite with a Bajau village and snorkelling, twenty minutes by boat.' },
    { n: 'The diving',
      d: 'Walls and drop-offs off the point, and further out at Selayar, with mantas in season.' },
    { n: 'Tanjung Bira point',
      d: 'The cliff at the end of the beach, with the strait and the ferry to Selayar below.' },
    { n: 'Sunrise',
      d: 'East-facing, which is unusual in Indonesia, so the beach gets the morning rather than the evening.' }
  ],
  when: 'April to October. The southeast monsoon brings wind to this coast from June to August.',
  stay: 'Three nights.',
  move: 'Four to five hours from Makassar by road. A car or a long bus. Scooters locally.',
  eat: 'Grilled fish on the beach, and in Makassar on the way through, coto Makassar and konro, which are both beef soups.'
},

'WJV-bogor': {
  intro: [
    'Bogor is a city of about a million forty kilometres south of Jakarta at two hundred and sixty metres, and it is known for two things: the botanic gardens and the rain. It is one of the wettest cities on earth of its size, with around three hundred and twenty thunderstorm days a year, and it was called Buitenzorg, without a care, by the Dutch who used it as a hill retreat from Batavia.',
    'The Bogor Botanic Garden is the reason to come. It was founded in 1817 by the Dutch, covers eighty-seven hectares in the centre of the city, holds about fifteen thousand species, and it is one of the most important tropical botanic collections in the world. Much of the research that established the rubber, oil palm, cinchona and tea industries across Southeast Asia was done here.',
    'Inside the garden is the Presidential Palace, built in 1745 as the Dutch governor-general’s residence, with a herd of spotted deer on the lawns descended from animals brought from Nepal in 1811. The palace needs advance permission to enter. There is also a corpse flower collection, a Rafflesia display when one is in bloom, and the grave of Olivia Raffles, Stamford Raffles’s first wife, who died here in 1814.'
  ],
  see: [
    { n: 'The Botanic Garden',
      d: 'Eighty-seven hectares, fifteen thousand species, founded 1817, and one of the great tropical collections.' },
    { n: 'The Amorphophallus',
      d: 'The titan arum, which flowers rarely and smells of carrion. The garden has several and will tell you if one is up.' },
    { n: 'The Presidential Palace',
      d: 'In the garden, 1745, with a herd of deer descended from animals brought from Nepal in 1811. Entry needs permission.' },
    { n: 'The orchid houses',
      d: 'Several, with a collection that includes species collected across the archipelago over two centuries.' },
    { n: 'The Zoological Museum',
      d: 'At the garden entrance, with a blue whale skeleton and specimens going back to the nineteenth century.' },
    { n: 'The rain',
      d: 'Three hundred and twenty thunderstorm days a year. Plan the garden for the morning; the afternoon will rain.' }
  ],
  when: 'June to September is marginally drier. It will rain in the afternoon whenever you go, so go early.',
  stay: 'Half a day, as a trip from Jakarta.',
  move: 'An hour from Jakarta on the commuter train, which is cheap and frequent. The garden is a short walk from the station.',
  eat: 'Bogor is known for asinan, a pickled vegetable salad, and soto Bogor. The street food around the garden is good.'
},

'EJV-g-land': {
  intro: [
    'G-Land is a left-hand reef point at Plengkung in Alas Purwo National Park on the southeastern tip of Java, and it is one of the best waves in the world. The reef is a long curved shelf facing the Southern Ocean swell with no obstruction, which produces a wave that can run for a kilometre and barrel for most of it.',
    'It was found in 1972 by surfers who had seen it from a plane, and because the only access was through national park forest, the development took the form of a handful of camps built on the beach behind the break, reached by boat from Bali or a long drive through the park. That is still how it works: there is no town, no road to the line-up, and you stay in a camp.',
    'The wave has several sections, from Kongs at the top through Money Trees to Speedies, which is the fastest and heaviest. It needs size to work and is best from May to September when the swell is consistent, and it is not a beginner wave in any section. The park itself is worth noticing: it has banteng, leopard, and a savannah at Sadengan where the wild cattle come out, which several camps run trips to.'
  ],
  see: [
    { n: 'Speedies',
      d: 'The fastest and heaviest section, which barrels the whole way. Experienced surfers only, and it is shallow.' },
    { n: 'Money Trees',
      d: 'The long middle section, which is the one that runs for several hundred metres and is the reason for the reputation.' },
    { n: 'Kongs',
      d: 'The top section, which works on smaller swell and is the most forgiving part of the wave.' },
    { n: 'The camps',
      d: 'Four or five on the beach behind the break, reached by boat from Bali. There is nothing else here.' },
    { n: 'Sadengan savannah',
      d: 'In the park, where banteng and deer come out morning and evening. Several camps run a trip.' },
    { n: 'The forest',
      d: 'Alas Purwo is one of the last lowland forests on Java, with leopard present and macaques on the beach.' }
  ],
  when: 'May to September for the swell. Outside that the wave is inconsistent and the camps mostly close.',
  stay: 'A week, which is what the camps are set up for.',
  move: 'Boat from Bali, about four hours, or a long drive through the park from Banyuwangi. Camps arrange it.',
  eat: 'At the camp, which is included. Nothing else for thirty kilometres.'
},

'LBK-gili-air': {
  intro: [
    'Gili Air is the closest of the three Gili islands to Lombok and the smallest, about a kilometre and a half across, and it is the compromise between Trawangan’s nightlife and Meno’s emptiness. Around eighteen hundred people live on it, mostly Sasak, and there is a working village as well as the tourist strip, which Trawangan does not really have.',
    'There are no motor vehicles. Transport is bicycle, horse cart and walking, and the island takes about an hour to circle on foot. The east side has the main concentration of accommodation and restaurants facing Lombok and Rinjani; the west side has the sunset and a handful of quiet places; the middle is coconut plantation and the village.',
    'The snorkelling is good and free: turtles graze in the shallows off the north and east, reachable from the beach, and there is a reef within fifty metres at several points. Diving is the same sites as Trawangan, twenty minutes by boat. The practical things to know are that there is no mains water, so fresh water is shipped or desalinated and showers are brackish, and there are no ATMs that can be relied on, so bring cash.'
  ],
  see: [
    { n: 'The turtles',
      d: 'Grazing in the shallows off the north and east coasts, reachable on a snorkel from the beach.' },
    { n: 'Walking round the island',
      d: 'An hour, no vehicles, through coconut plantation and the Sasak village on the inland side.' },
    { n: 'Sunset on the west side',
      d: 'Looking at Bali with Agung behind it, from a handful of quiet places rather than a strip of bars.' },
    { n: 'The village',
      d: 'Gili Air has a real working Sasak settlement in the middle, which the other two largely do not.' },
    { n: 'The diving',
      d: 'Shark Point, Halik and the other Gili sites, twenty minutes by boat, shared with Trawangan.' },
    { n: 'Bring cash',
      d: 'The ATMs are unreliable and the water is brackish. Both are normal here and worth planning for.' }
  ],
  when: 'April to October. Crossings get rough from December to February.',
  stay: 'Three nights.',
  move: 'Fast boat from Bali, or twenty minutes from Bangsal on Lombok. Bicycle or on foot on the island.',
  eat: 'Warungs in the village, which are much cheaper than the beachfront, and grilled fish at the night stalls.'
},

'LBK-gili-meno': {
  intro: [
    'Gili Meno is the middle and quietest of the three Gili islands, about two kilometres by one, with perhaps five hundred residents and almost no nightlife. It is where people go who have been to Trawangan and decided against it, and it is the honeymoon island of the three.',
    'The island has a brackish salt lake in the middle, which is the reason the interior is mangrove and scrub rather than plantation, and it produces a serious mosquito population at dusk. There is a turtle hatchery on the east beach, run privately, which releases hatchlings and which is worth a look with some scepticism about hatchery practice generally.',
    'The snorkelling is the best of the three. The reef off the north and west is close in and in good condition, turtles are reliable, and there is an underwater sculpture, Nest by Jason deCaires Taylor, a ring of forty-eight human figures in about three metres of water off the west coast, which has become a coral substrate and which you can snorkel over. There are no roads, no cars, no ATMs you should rely on, and the electricity is intermittent.'
  ],
  see: [
    { n: 'Nest',
      d: 'Forty-eight human figures by Jason deCaires Taylor in three metres of water off the west coast, now coral-covered.' },
    { n: 'The snorkelling',
      d: 'The best of the three islands, with close-in reef off the north and west and reliable turtles.' },
    { n: 'The salt lake',
      d: 'Brackish, in the middle of the island, with mangrove round it and a great many mosquitoes at dusk.' },
    { n: 'The turtle hatchery',
      d: 'On the east beach, privately run, releasing hatchlings. Worth seeing and worth a degree of scepticism.' },
    { n: 'Walking round',
      d: 'Ninety minutes on sand tracks, with long stretches where there is nobody at all.' },
    { n: 'The quiet',
      d: 'No nightlife, intermittent power, and that is the entire point of choosing Meno over the other two.' }
  ],
  when: 'April to October. Bring repellent for the lake mosquitoes in any season.',
  stay: 'Three nights.',
  move: 'Fast boat from Bali, or a hop from Trawangan or Air in ten minutes. Nothing motorised on the island.',
  eat: 'A handful of restaurants on the east and west beaches. The choice is limited, which is part of the deal.'
},

'JKT-glodok': {
  intro: [
    'Glodok is Jakarta’s Chinatown, immediately south of the old Dutch town, and it has been the Chinese quarter since 1740, when the Dutch confined the Chinese population to the area after a massacre in which around ten thousand people were killed in Batavia. That founding event is not much memorialised and is worth knowing.',
    'The Chinese Indonesian community was again the target in May 1998 during the riots that preceded Suharto’s fall, when Glodok was looted and burned and hundreds of people were killed, including in a shopping centre fire. Under Suharto, Chinese language, names and public religious practice had been restricted for three decades; those restrictions were lifted after 1998 and the lunar new year is now a public holiday.',
    'What is there now is the best street food in Jakarta and a dense quarter of herbal medicine shops, temples, electronics markets and old shophouses. Petak Sembilan is the main lane, with a wet market along it. Jin De Yuan, founded in 1650, is the oldest Chinese temple in the city and is heavy with incense and gold. The quarter is at its best in the early morning, when the market is running, and at lunchtime.'
  ],
  see: [
    { n: 'Petak Sembilan',
      d: 'The main lane, with a wet market along it, at its best between six and nine in the morning.' },
    { n: 'Jin De Yuan',
      d: 'Founded 1650, the oldest Chinese temple in Jakarta, rebuilt after a 2015 fire, and thick with incense.' },
    { n: 'The street food',
      d: 'The best in the city: kwetiau, bakmi, bakpao, and the kopi tiam coffee shops. Gang Gloria is the lane for it.' },
    { n: 'Pantjoran Tea House',
      d: 'A restored shophouse on the corner with free tea put out on the step, which is a long-standing local custom.' },
    { n: 'The medicine shops',
      d: 'Herbal and traditional pharmacies with wall-to-wall drawers, several of them a century old.' },
    { n: 'The 1740 and 1998 history',
      d: 'Not memorialised anywhere. Worth reading about before you come, because it explains the quarter.' }
  ],
  when: 'Any month. Early morning for the market, or lunchtime for the food. Lunar new year transforms it.',
  stay: 'Three hours.',
  move: 'Jakarta Kota station, then a short walk, or a TransJakarta bus. The lanes are narrow and best on foot.',
  eat: 'Gang Gloria for kopi and bakmi, Kedai Seafood for the Chinese Indonesian seafood, and anything from a cart.'
},

'WJV-green-canyon': {
  intro: [
    'Green Canyon, locally Cukang Taneuh, is a gorge on the Cijulang river near Pangandaran on the south coast of west Java, where the river has cut a narrow slot through limestone with walls that close overhead in places and water that is a strong green from the dissolved minerals.',
    'You go in by boat. Wooden outriggers take you up from the jetty for about twenty minutes to a point where the gorge narrows, and from there you get out and swim, wade and scramble upstream through the slot, under overhangs with water dripping from the roof, to a waterfall at the top. The whole thing takes about two hours.',
    'The water level determines what you get. In the dry season the river is clear, green and low enough to wade a long way up, which is the version in the photographs. After rain it is brown, fast and the upstream section is closed, and the boats stop at the entrance. The honest advice is to go in the dry season and early in the day, because by eleven there is a queue of boats at the narrows. Life jackets are provided and the local guides are good.'
  ],
  see: [
    { n: 'The boat up',
      d: 'Twenty minutes in a wooden outrigger from the jetty to the narrows, with the walls closing in.' },
    { n: 'Swimming the slot',
      d: 'Out of the boat and up through the gorge, wading and scrambling, under overhangs dripping water.' },
    { n: 'The green water',
      d: 'Which is dissolved limestone and is only that colour in the dry season. After rain it is brown.' },
    { n: 'Going early',
      d: 'Before eleven, when there is a queue of boats at the narrows and the slot is full of people.' },
    { n: 'Batu Karas',
      d: 'Twenty minutes away, a quiet surf beach with a point break that is good for beginners.' },
    { n: 'Pangandaran',
      d: 'The nearest town, with a beach, a small national park on the headland and a long domestic tourism history.' }
  ],
  when: 'June to September. After rain the upstream section closes and the water is brown.',
  stay: 'Half a day.',
  move: 'Thirty minutes from Pangandaran, which is seven to eight hours from Jakarta by road or train and bus.',
  eat: 'Pangandaran for grilled fish on the beach, which is the point of the town.'
},

'MAL-gunung-api': {
  intro: [
    'Gunung Api is a six-hundred-and-fifty-metre volcanic cone rising straight out of the sea directly opposite Banda Neira, across a channel a few hundred metres wide, and it is the thing you look at from everywhere in the Banda Islands. The whole archipelago is the rim of a much older caldera and this is the active centre of it.',
    'It last erupted in 1988, which killed three people and sent lava into the sea on the northwest side. That flow is the interesting part: it is now one of the best-studied coral recolonisation sites in the world, because the date is exactly known and the coral growth since can be measured. Diving over it shows hard coral that has grown in under forty years on bare lava.',
    'The climb is short and steep: about three hours up and two down on loose volcanic scree with no shade, starting before dawn to avoid the heat. From the summit you see the whole archipelago, the caldera shape becomes obvious, and there are fumaroles near the top. Boats from Banda Neira take five minutes and the climb starts at the landing.'
  ],
  see: [
    { n: 'The summit climb',
      d: 'Three hours up loose scree with no shade. Start before dawn, and the whole archipelago from the top.' },
    { n: 'The 1988 lava flow',
      d: 'Diving over coral that has grown on bare lava since a precisely dated eruption. A textbook recolonisation site.' },
    { n: 'The caldera shape',
      d: 'Obvious from the summit: the surrounding islands are the rim and this cone is the centre.' },
    { n: 'The fumaroles',
      d: 'Near the top, which is why the mountain is classed as active rather than dormant.' },
    { n: 'The view from Banda Neira',
      d: 'The cone across a channel a few hundred metres wide, which is the image of the Bandas.' },
    { n: 'The crossing',
      d: 'Five minutes by boat from the town, arranged the evening before for a pre-dawn start.' }
  ],
  when: 'September to April, the dry season here, which is the reverse of Java.',
  stay: 'Half a day for the climb.',
  move: 'Five minutes by boat from Banda Neira. Arrange a guide and the boat the night before.',
  eat: 'Back in Banda Neira. Carry water for the climb; there is none on the mountain.'
},

'ACE-iboih': {
  intro: [
    'Iboih is a village and bay on the western side of Pulau Weh, and it is where almost everyone who comes to the island stays. It is a strip of wooden bungalows and dive shops along a path above a bay, with jungle behind and a reef that starts a few metres from the shore.',
    'The reef is the reason. You can swim out from the steps of your bungalow and be over coral in two minutes, with good visibility and a drop-off not far out, which makes Iboih one of the few places where the snorkelling off the beach is genuinely worth the journey. Rubiah island opposite has the Sea Garden, a shallow coral area reached in five minutes by boat.',
    'The village is in Aceh, which means no alcohol anywhere and modest dress away from the immediate beach area, and the accommodation is basic by design: wooden rooms, cold water, fans rather than air conditioning, and intermittent power in some places. The path along the bay has no road, so everything is carried in. Monkeys raid the bungalows and will take food through an open window.'
  ],
  see: [
    { n: 'Snorkelling off the steps',
      d: 'The reef starts a few metres out, with a drop-off not far beyond, which is unusual and is the whole appeal.' },
    { n: 'Rubiah Sea Garden',
      d: 'Shallow coral on the island opposite, five minutes by boat, and the standard snorkel trip.' },
    { n: 'The diving',
      d: 'Several dive shops in the village, with walls, a volcanic vent at Pria Laot and drift sites off the point.' },
    { n: 'Kilometre Zero',
      d: 'The westernmost point of Indonesia, with a monument, half an hour away through the jungle.' },
    { n: 'The jungle path',
      d: 'Over the headland to Sumur Tiga on the east side, about ninety minutes, with monkeys and good forest.' },
    { n: 'Sunset from the bay',
      d: 'West-facing, with nothing between here and the Indian Ocean, from any of the bungalow decks.' }
  ],
  when: 'February to April and September to November. The wet season here is roughly September to January.',
  stay: 'Four nights.',
  move: 'Ferry from Banda Aceh to Balohan, then forty minutes by road. Everything in the village is carried in on foot.',
  eat: 'The bungalow restaurants, which are simple, and the Acehnese curry, which is worth ordering properly spiced.'
},

'JKT-istiqlal': {
  intro: [
    'Istiqlal is the largest mosque in Southeast Asia, finished in 1978 after seventeen years of construction, with a capacity of around two hundred thousand people. It sits on the northeastern corner of Merdeka Square in Jakarta, immediately across the road from the Catholic cathedral, which was a deliberate siting.',
    'The architecture is mid-century modern rather than traditional, and the symbolism is systematic: a single enormous dome forty-five metres across for the year of independence, 1945, a single minaret for the oneness of God, and twelve columns for the Prophet’s birthday. The architect, Frederich Silaban, was a Protestant Christian from north Sumatra who won an open competition, which Indonesians generally mention when they talk about the building.',
    'It is a working mosque and the main one for state occasions, and it is unusually welcoming to visitors: there is a volunteer guide service, robes are lent, and non-Muslims are taken into the prayer hall outside prayer times. A major restoration finished in 2021 and the building is in better condition than it has been for decades. The National Monument and the museums of Merdeka Square are all within a short walk.'
  ],
  see: [
    { n: 'The main dome',
      d: 'Forty-five metres across, for 1945, over a prayer hall that takes around two hundred thousand people.' },
    { n: 'The volunteer guides',
      d: 'Free, and they take non-Muslims into the prayer hall outside prayers. Robes are lent at the door.' },
    { n: 'The minaret',
      d: 'Ninety-six and a half metres, a single one for the oneness of God, with a stainless steel crescent on top.' },
    { n: 'The siting',
      d: 'Directly across the road from the Catholic cathedral, which was deliberate and is pointed out by everyone.' },
    { n: 'The architect',
      d: 'Frederich Silaban, a Protestant from north Sumatra, who won an open competition. Indonesians will tell you this.' },
    { n: 'Merdeka Square',
      d: 'Monas, the National Museum and the cathedral all within fifteen minutes on foot.' }
  ],
  when: 'Any month. Outside the five prayers and not during the Friday sermon. Modest dress; robes provided.',
  stay: 'An hour.',
  move: 'Istiqlal has its own MRT and commuter rail access on the edge of Merdeka Square.',
  eat: 'Jalan Sabang, ten minutes away, which is a street of satay and soto stalls that runs into the evening.'
},

'YOG-malioboro': {
  intro: [
    'Jalan Malioboro is the main street of Yogyakarta, running about two kilometres north from the kraton towards the railway station, and it is the ceremonial axis of the city as well as its commercial one. The line continues south through the palace to the sea and north to Merapi, which is the cosmological arrangement the whole city is built on.',
    'It has been the shopping street since the nineteenth century and it is still where Yogyakarta buys batik, silver, leather and souvenirs, from shops, from pavement stalls and from the Beringharjo market at the southern end, which is the real market and is where the good batik is rather than in the tourist shops.',
    'The street was pedestrianised in stages and the hawkers were moved into a purpose-built two-storey structure in 2022, which cleared the pavements and was controversial among the vendors. What is left on the street itself is becak drivers, buskers, and the lesehan food stalls that put mats out on the pavement in the evening and serve gudeg and ayam goreng until late. The Dutch fort of Vredeburg and the Sonobudoyo Museum are both on it.'
  ],
  see: [
    { n: 'Beringharjo market',
      d: 'The real market at the southern end, three floors, and where the good batik is sold by weight and quality.' },
    { n: 'The lesehan stalls',
      d: 'Mats on the pavement in the evening with gudeg and fried chicken, which is the Yogyakarta way of eating out.' },
    { n: 'Fort Vredeburg',
      d: 'A Dutch fort of 1760 on the street, now a museum of the independence struggle in dioramas.' },
    { n: 'The Sonobudoyo Museum',
      d: 'Javanese art, krises, wayang and gamelan, with an evening wayang kulit performance most nights.' },
    { n: 'The axis',
      d: 'The street is the ceremonial line from Merapi through the palace to the sea, which is the plan of the whole city.' },
    { n: 'Kota Gede',
      d: 'The silver quarter south of the centre, where the work on sale here is actually made.' }
  ],
  when: 'Any month. Evenings, when the street is pedestrian and the food stalls come out.',
  stay: 'An evening.',
  move: 'Yogyakarta station is at the northern end. The street is pedestrianised and walkable end to end.',
  eat: 'Gudeg from a lesehan mat on the pavement, and Yogyakarta’s own bakpia, a small mung bean pastry.'
},

'YOG-jomblang': {
  intro: [
    'Jomblang is a collapsed sinkhole in the karst country south of Yogyakarta, about sixty metres deep and a hundred and fifty across, with ancient forest growing on the floor that fell in with the roof when it collapsed. You get in by being lowered down a vertical shaft on a rope with a hand-operated winch.',
    'The descent is the first part of it. A team of local men work a block and tackle, four of them on the rope, and lower you sixty metres down a wall while you sit in a harness, which takes about three minutes and is more disconcerting than it sounds. At the bottom is a floor of ferns and large trees in permanent shade, with bats, and a river running through a cave at one side.',
    'The thing people come for is the light. Around ten in the morning the sun clears the lip of a second sinkhole, Grubug, connected to the first by a two-hundred-metre passage, and a single shaft of light comes down sixty metres onto the cave floor and the river. It lasts maybe twenty minutes and only works on a clear day in the dry season. Visitor numbers are capped and tickets go in advance.'
  ],
  see: [
    { n: 'The light shaft at Grubug',
      d: 'Around ten in the morning on a clear dry-season day, sixty metres of light onto the cave floor. Twenty minutes.' },
    { n: 'The winch descent',
      d: 'Sixty metres down a vertical wall on a hand-worked block and tackle, with four men on the rope.' },
    { n: 'The sinkhole forest',
      d: 'Ancient trees and ferns on the floor that fell in with the roof, in permanent shade.' },
    { n: 'The connecting passage',
      d: 'Two hundred metres of cave between the two sinkholes, with an underground river and bats.' },
    { n: 'Booking ahead',
      d: 'Numbers are capped and the slots sell out. The light only works in the dry season on a clear morning.' },
    { n: 'The Pindul cave',
      d: 'Nearby, a river cave floated through on an inner tube, which is the easy counterpart.' }
  ],
  when: 'May to September for the light. The sinkhole floods in the wet season and the descent closes.',
  stay: 'Four hours.',
  move: 'Two hours southeast of Yogyakarta. A car or a tour. Boots and clothes you can get muddy; the floor is mud.',
  eat: 'Warungs at the site. Wonosari on the way back has gudeg and the local tiwul.'
},

'BLI-kecak': {
  intro: [
    'The kecak is a Balinese performance in which a chorus of fifty to a hundred men, seated in concentric circles, chant an interlocking rhythmic pattern on the syllable chak, with no instruments at all, while the Ramayana is danced inside the circle. It is the most arresting thing to watch in Bali and it is also not ancient.',
    'It was developed in the 1930s, in the village of Bona and then at Bedulu, out of the vocal chorus used in sanghyang trance rituals, and the German painter Walter Spies, who was living in Ubud, was involved in shaping it into a theatrical form for visitors. That makes it a genuine Balinese invention of the modern era rather than either a tradition or a fake, which is an interesting category.',
    'Where you see it matters. The Uluwatu clifftop performance at sunset is the famous one and is good, with the sea behind the circle, but it is large and queued for. Pura Dalem Taman Kaja in Ubud, Bona village where it started, and several of the Ubud palace venues do it with less spectacle and more attention. The fire dance, in which a performer in trance walks through burning coconut husk, usually follows.'
  ],
  see: [
    { n: 'The chorus',
      d: 'Fifty to a hundred men in concentric circles chanting interlocking rhythms with no instruments. This is the point.' },
    { n: 'Uluwatu at sunset',
      d: 'The famous version, on a clifftop stage with the sea behind. Large, queued for, and worth it once.' },
    { n: 'Bona village',
      d: 'Where the form was developed in the 1930s, with a smaller and less theatrical performance.' },
    { n: 'Pura Dalem Taman Kaja',
      d: 'In Ubud, in a temple courtyard, which is the version most people who live in Bali would send you to.' },
    { n: 'The fire dance',
      d: 'Usually follows, with a performer in trance walking through burning coconut husk.' },
    { n: 'The 1930s history',
      d: 'Not ancient. Developed from trance ritual with Walter Spies involved, which makes it neither tradition nor fake.' }
  ],
  when: 'Any month. Performances are daily at several venues, mostly at six or seven in the evening.',
  stay: 'Ninety minutes.',
  move: 'Ubud venues are walkable. Uluwatu is forty-five minutes from Kuta and the traffic in the late afternoon is heavy.',
  eat: 'In Ubud afterwards, or at Jimbaran if you have been to Uluwatu, where the seafood warungs are on the sand.'
},

'WSU-kerinci': {
  intro: [
    'Kerinci Seblat is the largest national park in Sumatra, nearly fourteen thousand square kilometres running down the Barisan range through four provinces, and it holds the biggest Sumatran tiger population left, estimated at around a hundred and sixty-five to a hundred and ninety animals. It is part of the UNESCO Tropical Rainforest Heritage of Sumatra and is on the danger list.',
    'Mount Kerinci, at three thousand eight hundred and five metres, is the highest volcano in Indonesia and the highest point in Sumatra, and climbing it is the main reason trekkers come. It is two days up and one down from Kersik Tuo, through forest to a bare ash summit with a smoking crater, and it is cold at the top and frequently clouded.',
    'The park also has Lake Gunung Tujuh, the highest lake in Southeast Asia at nineteen hundred and fifty metres, in a caldera reached by a steep three-hour walk, and the Kerinci valley itself, which is a long cultivated basin at a thousand metres growing tea and cinnamon with villages in it. Tiger sightings effectively do not happen; what you get is forest, elephants on occasion, and a tiger conservation programme you can learn about.'
  ],
  see: [
    { n: 'Mount Kerinci',
      d: 'Three thousand eight hundred and five metres, the highest volcano in Indonesia, two days up from Kersik Tuo.' },
    { n: 'Lake Gunung Tujuh',
      d: 'The highest lake in Southeast Asia at nineteen fifty metres, three hours up a steep path, in a caldera.' },
    { n: 'The tea estates',
      d: 'At Kayu Aro below the volcano, among the largest single tea plantations in the world, laid out by the Dutch.' },
    { n: 'The tiger programme',
      d: 'Around a hundred and sixty-five to a hundred and ninety animals, monitored by patrols and camera traps.' },
    { n: 'The Kerinci valley',
      d: 'A cultivated basin at a thousand metres growing cinnamon and tea, with the volcano at the end of it.' },
    { n: 'Rafflesia and Amorphophallus',
      d: 'Both occur in the park and both flower unpredictably. Guides will know if one is up.' }
  ],
  when: 'May to September. The mountain is often clouded whatever the season and the summit is cold.',
  stay: 'Four nights for the volcano and the lake.',
  move: 'Fly to Padang, then eight to ten hours by road to Kersik Tuo. Guides are compulsory on the mountain.',
  eat: 'Homestay food at Kersik Tuo, and the local cinnamon, which is the valley’s main crop.'
},

'LPG-krui': {
  intro: [
    'Krui is a small town on the west coast of Lampung, at the southern end of Sumatra, and it is the centre of a surf coast that has been compared to Bali in the 1970s. There are around twenty breaks along sixty kilometres of coast, most of them reef points, and until about ten years ago almost nobody was there.',
    'Ujung Bocur, Mandiri, Jimmy’s Point and Way Jambu, which is called the Sumatran Pipeline and is a heavy barrelling left, are the main ones. They work on the same Southern Ocean swell that feeds the Mentawais, which is consistent from April to October, and the advantage over the Mentawais is that you can reach them by road and stay in a land camp rather than on a boat.',
    'The coast has more than surf. Bukit Barisan Selatan National Park comes down to the sea just south, with Sumatran rhino, elephant and tiger present, and there is a river trip at Kiluan Bay further east where spinner and bottlenose dolphins are reliably seen from an outrigger. The town itself is small and the accommodation is surf camps and homestays rather than hotels.'
  ],
  see: [
    { n: 'Ujung Bocur',
      d: 'The main left-hand point, consistent, and the break most of the camps are built around.' },
    { n: 'Way Jambu',
      d: 'The Sumatran Pipeline, a heavy barrelling left over shallow reef. Experienced surfers only.' },
    { n: 'Mandiri beach',
      d: 'A sand beach break, which is the one beginners and longboarders use.' },
    { n: 'Bukit Barisan Selatan',
      d: 'The national park south of the town, coming down to the sea, with rhino, elephant and tiger present.' },
    { n: 'Kiluan Bay',
      d: 'Further east, where spinner and bottlenose dolphins are seen from outriggers most mornings.' },
    { n: 'Pulau Pisang',
      d: 'A small island offshore with a surf break, a few hundred people and almost no visitors.' }
  ],
  when: 'April to October for the swell. The coast is wet from November to March.',
  stay: 'A week.',
  move: 'Fly to Bandar Lampung, then six to eight hours by road, or fly to Krui’s small airstrip. Camps arrange transfers.',
  eat: 'Camp food, and the local seafood. Lampung is known for its coffee and its pepper.'
},

'WSU-maninjau': {
  intro: [
    'Lake Maninjau is a caldera lake in west Sumatra, about sixteen kilometres long and a hundred and sixty-five metres deep, formed by an eruption some fifty thousand years ago, with the caldera rim standing several hundred metres above the water on all sides. It is in Minangkabau country an hour from Bukittinggi.',
    'The road down is the famous part. It descends the caldera wall in forty-four numbered hairpin bends, each with a sign, dropping about four hundred metres, and the views on the way down over the whole lake are the reason people make the trip. Motorcyclists treat it as an objective in itself.',
    'The lake shore has villages, rice terraces and a road all the way round of about seventy kilometres, which can be cycled or ridden in a day. Maninjau was the birthplace of several significant Indonesian figures including the writer Hamka, and it has a long tradition of emigration: a large part of the Minangkabau diaspora comes from these villages. The water quality has suffered from intensive floating cage fish farming, which is visible and is a local controversy.'
  ],
  see: [
    { n: 'The forty-four bends',
      d: 'The road down the caldera wall, each hairpin numbered, with the whole lake below. The main event.' },
    { n: 'Puncak Lawang',
      d: 'A viewpoint on the rim above the bends, with the lake five hundred metres below, and a paragliding launch.' },
    { n: 'The shore road',
      d: 'Seventy kilometres all the way round, cyclable in a long day, through villages and rice terraces.' },
    { n: 'Swimming',
      d: 'The water is deep and cool. The best spots are away from the fish farms on the eastern shore.' },
    { n: 'The Minangkabau villages',
      d: 'With rumah gadang houses and the matrilineal inheritance system, and a long emigration tradition.' },
    { n: 'The fish farms',
      d: 'Floating cages that have damaged the water quality, which is a live local argument and is visible from the road.' }
  ],
  when: 'May to September is drier. West Sumatra is wet in most months.',
  stay: 'One or two nights.',
  move: 'An hour from Bukittinggi down the forty-four bends. A motorbike or a driver.',
  eat: 'Lake fish, grilled, at the shore warungs, and Minangkabau food in the villages.'
},

'SSW-leang-leang': {
  intro: [
    'Leang-Leang is a group of caves in the limestone karst at Maros, an hour north of Makassar, and the rock art in them is among the oldest known anywhere in the world. Hand stencils and a painting of a babirusa, the Sulawesi wild pig, have been dated by uranium series on overlying calcite to at least forty-five thousand years.',
    'That dating, published from 2014 onwards, upended the previous assumption that figurative art began in Europe. A hunting scene found in a nearby cave at Leang Bulu Sipong in 2019 was dated to around forty-four thousand years and is argued to be the oldest known narrative image. The work is continuing and the dates have kept getting older.',
    'What you see at the managed site is modest: two caves, Pettae and Petta Kere, reached by steps, with hand stencils and the pig on the walls behind protective screens, in a park of karst towers with a stream through it. It is a short visit and the significance is intellectual rather than visual. The Rammang-Rammang karst, twenty minutes away, where you go up a river by boat between limestone towers to a hidden valley of rice fields, is the better half of a day out here.'
  ],
  see: [
    { n: 'The hand stencils',
      d: 'At least forty-five thousand years old, dated by calcite overlying them, in Leang Petta Kere.' },
    { n: 'The babirusa painting',
      d: 'A Sulawesi wild pig, which is among the oldest figurative images known anywhere.' },
    { n: 'The karst park',
      d: 'Limestone towers and a stream around the caves, with a short path between the two sites.' },
    { n: 'Rammang-Rammang',
      d: 'Twenty minutes away. A boat up a river between karst towers to a hidden valley of rice fields. The better half.' },
    { n: 'The Bantimurung falls',
      d: 'In the same karst, with butterflies in numbers that Alfred Russel Wallace wrote about.' },
    { n: 'The dating story',
      d: 'Published from 2014, it moved the origin of figurative art out of Europe. Worth reading before you go.' }
  ],
  when: 'Any month. The karst is hot and the caves are a short walk in the open.',
  stay: 'Two hours, or half a day with Rammang-Rammang.',
  move: 'An hour north of Makassar. A car or a driver; combine with Rammang-Rammang and Bantimurung.',
  eat: 'Rammang-Rammang village has warungs on the river. Makassar for coto and konro.'
},

'SSW-makassar': {
  intro: [
    'Makassar is a city of one and a half million on the southwest coast of Sulawesi, and it was the great trading port of the eastern archipelago: a Bugis and Makassarese sultanate that the Dutch took in 1667 after a long war, and the point at which spices, sandalwood and slaves moved between the Moluccas and the rest of Asia.',
    'Fort Rotterdam is what the Dutch built on the ruins of the Makassarese fortress, and it is remarkably intact: a walled compound with Dutch-gabled buildings inside it, now housing a museum, and the cell where Prince Diponegoro, the leader of the Java War, was imprisoned until his death in 1855.',
    'The city’s real interest is food and the waterfront. Losari beach is a promenade where the whole city gathers at sunset, and the food is the best in Sulawesi: coto Makassar, a beef offal soup eaten with compressed rice, konro, beef rib soup, pallubasa, and pisang epe, flattened grilled banana with palm sugar sold from carts along the front. Paotere harbour has the Bugis phinisi schooners loading, which is the trade the city was built on and which has not stopped.'
  ],
  see: [
    { n: 'Fort Rotterdam',
      d: 'A Dutch fort of 1667 on the Makassarese original, largely intact, with the museum and Diponegoro’s cell.' },
    { n: 'Paotere harbour',
      d: 'Bugis phinisi schooners loading by hand, which is the trade the city was built on and still does.' },
    { n: 'Losari at sunset',
      d: 'The waterfront promenade, where the whole city comes out, with pisang epe carts along it.' },
    { n: 'Coto Makassar',
      d: 'A beef offal soup with compressed rice, eaten for breakfast, and the dish the city is known for nationally.' },
    { n: 'Samalona island',
      d: 'Thirty minutes offshore, a sand island with snorkelling, and the local day trip.' },
    { n: 'The Somba Opu fort',
      d: 'The ruins of the Makassarese fortress south of the city, with a Gowa kingdom museum.' }
  ],
  when: 'April to October. The wet season here is December to March.',
  stay: 'Two nights, or one as a transit for Toraja and Bira.',
  move: 'Fly to Makassar, which is the hub for all of Sulawesi. Taxis and ride-hailing in the city.',
  eat: 'Coto for breakfast, konro or pallubasa for lunch, and pisang epe on the waterfront in the evening.'
},

'JKT-monas': {
  intro: [
    'Monas, the National Monument, is a hundred-and-thirty-two-metre obelisk in the middle of Merdeka Square in Jakarta, topped by a flame clad in thirty-five kilograms of gold leaf. It was begun in 1961 on Sukarno’s instruction and finished in 1975 after he had been removed, and it is the symbol of the capital.',
    'The form is deliberate: the shaft and the plinth are read as a lingga and yoni, a Hindu-Javanese fertility pairing, which was Sukarno making a point about Indonesian rather than Western sources. The dimensions encode the independence date, seventeen metres, eight, forty-five, which recurs throughout.',
    'There are three things inside. The National History Museum in the base has forty-eight dioramas running from prehistory to the New Order, which are a lesson in how the state tells its own story and are worth reading in that spirit. The Hall of Independence above holds the original text of the 1945 proclamation and a recording of Sukarno reading it. And a lift goes to a platform at a hundred and fifteen metres with the whole city, for which the queue in the middle of the day can be two hours.'
  ],
  see: [
    { n: 'The observation platform',
      d: 'A hundred and fifteen metres, with the whole city. Go at opening; the midday queue runs to two hours.' },
    { n: 'The dioramas',
      d: 'Forty-eight scenes of Indonesian history in the base, which are as much about the telling as the events.' },
    { n: 'The Hall of Independence',
      d: 'The original 1945 proclamation text and a recording of Sukarno reading it, in a marble chamber.' },
    { n: 'The lingga and yoni form',
      d: 'Sukarno’s point about Indonesian rather than Western symbolism, which the shape is built around.' },
    { n: 'Merdeka Square',
      d: 'A hundred hectares around the monument, with the National Museum, Istiqlal and the cathedral on its edges.' },
    { n: 'The gold flame',
      d: 'Thirty-five kilograms of gold leaf on the torch at the top, added to for the fiftieth anniversary.' }
  ],
  when: 'Any month. Early morning for the lift queue and before the heat. Closed Mondays.',
  stay: 'Two hours.',
  move: 'Its own MRT station on Merdeka Square. Tickets for the lift are separate and limited.',
  eat: 'Jalan Sabang nearby for satay, or the National Museum cafe across the square.'
},

'BKA-tanjung-tinggi': {
  intro: [
    'Tanjung Tinggi is the beach on the north coast of Belitung where the granite is at its most extraordinary: boulders the size of houses, rounded and piled against each other, standing in shallow pale water on white sand, with gaps between them you can swim through.',
    'It became nationally famous as a filming location for Laskar Pelangi in 2008, which was adapted from a 2005 novel set on the island and was a sensation in Indonesia, and the beach has been busy with domestic visitors ever since. Tanjung Kelayang, fifteen minutes west, is where the island-hopping boats leave from.',
    'The boulders are an unusual geology to be at a beach: they are granite from a batholith, weathered into rounded forms and then exposed, and they are the same rock that produced the tin the island lived on. The government designated the area a special economic zone for tourism, which has brought a resort or two, but it remains much quieter than anywhere comparable in Bali or Lombok.'
  ],
  see: [
    { n: 'The boulders',
      d: 'Granite the size of houses in shallow water, with channels between them you can swim through.' },
    { n: 'The island-hopping boat',
      d: 'From Tanjung Kelayang fifteen minutes west: four or five granite islands in a day with swimming stops.' },
    { n: 'The Laskar Pelangi connection',
      d: 'A filming location for the 2008 film, which is why most of the Indonesian visitors are here.' },
    { n: 'Pulau Lengkuas',
      d: 'An 1882 Dutch cast-iron lighthouse on an island offshore, climbable, with the granite field below.' },
    { n: 'Snorkelling',
      d: 'Shallow coral around the islands, easy and good, with the granite as a backdrop.' },
    { n: 'Sunset',
      d: 'North-facing, so the light comes along the beach rather than down it, and the boulders cast long shadows.' }
  ],
  when: 'April to October. The boats do not run in rough weather from December to February.',
  stay: 'Three nights on Belitung, with a day on the boats.',
  move: 'Forty minutes from Tanjung Pandan airport. Boats are hired at the beach by the day.',
  eat: 'Grilled fish at the beach warungs, and mie Belitung in Tanjung Pandan.'
},

'FLO-moni': {
  intro: [
    'Moni is a village on the Trans-Flores road at about seven hundred metres, and it exists for one reason: it is the base for Kelimutu, the volcano with the three coloured crater lakes, which is thirteen kilometres up a side road. Almost everyone who stays here leaves at four in the morning and is gone by noon.',
    'That is a pity, because the village itself and the country round it are among the better things on Flores. There are rice terraces on the slopes below, a waterfall twenty minutes’ walk away, hot springs where a hot stream meets a cold one, and a Sunday market where the Lio people from the surrounding villages come in to trade and where the ikat weaving is sold.',
    'The weaving is worth attention. Lio ikat is tied and dyed in indigo and morinda root over months, and the motifs are specific to each village, so a cloth can be placed to within a few kilometres by someone who knows. Several of the villages around Moni weave and will show the process, which involves counting threads for days before any dye goes near them.'
  ],
  see: [
    { n: 'Kelimutu',
      d: 'Thirteen kilometres up, with the three coloured crater lakes. A four in the morning start for the sunrise.' },
    { n: 'The Sunday market',
      d: 'Lio people in from the surrounding villages to trade, with the ikat cloth sold alongside produce.' },
    { n: 'The ikat weaving',
      d: 'Tied and dyed over months with motifs specific to each village. Several villages will show the whole process.' },
    { n: 'Murundao waterfall',
      d: 'Twenty minutes on foot from the village, with a pool at the bottom.' },
    { n: 'The hot springs',
      d: 'Where a hot stream meets a cold one, so you can sit at whatever temperature suits.' },
    { n: 'The terraces',
      d: 'On the slopes below the village, which are as good as anything on Flores and which nobody stops for.' }
  ],
  when: 'April to November. The road up to Kelimutu is poor in the wet season and the mornings are more often clouded.',
  stay: 'Two nights, which lets you do the lakes and the village.',
  move: 'Two hours from Ende or four from Bajawa on the Trans-Flores road. Motorbikes up to the crater.',
  eat: 'A handful of warungs in the village, and the Flores coffee grown on these slopes.'
},

'NSW-manado': {
  intro: [
    'Manado is a city of about four hundred and fifty thousand at the northern tip of Sulawesi, and it is the base for two of the best dive regions in Indonesia: Bunaken to the west and Lembeh Strait to the east. Most visitors land here and are on a boat within two hours.',
    'The city itself is Minahasan and overwhelmingly Christian, which makes it unusual in Indonesia and shows in the churches, the pork on every menu and the absence of any restriction on alcohol. It was a Dutch and then Portuguese contact point from the sixteenth century and has a long history of trade with the Philippines, which is closer than Jakarta.',
    'What Manado is genuinely famous for within Indonesia is the food, which is the hottest in the country by a wide margin and is built on chilli, ginger, lemongrass and the local kemangi basil. Rica-rica is the standard preparation, meaning cooked with a great deal of chilli; tinutuan or bubur Manado is a vegetable and corn porridge eaten for breakfast; and the market at Tomohon in the hills sells things that other Indonesians find startling.'
  ],
  see: [
    { n: 'Bunaken',
      d: 'Forty-five minutes by boat, with the wall diving and the turtles. The main reason people are here.' },
    { n: 'Lembeh Strait',
      d: 'Ninety minutes east, the best muck diving in the world, which is the other reason.' },
    { n: 'Manado food',
      d: 'The hottest in Indonesia. Rica-rica, tinutuan for breakfast, and the kemangi basil in everything.' },
    { n: 'Tomohon market',
      d: 'In the hills above the city, and genuinely startling. Go with an open mind or do not go.' },
    { n: 'Lake Linow',
      d: 'A sulphurous crater lake near Tomohon that changes colour through the day.' },
    { n: 'The Minahasan highlands',
      d: 'Tomohon, Tondano and the waruga, pre-Christian stone sarcophagi, in the hills an hour above the city.' }
  ],
  when: 'March to October for the diving. The wet season is November to February.',
  stay: 'One night in the city, with the diving either side.',
  move: 'Fly to Manado, which has international connections to Singapore. Boats and resorts arrange transfers.',
  eat: 'Tinutuan for breakfast, anything rica-rica for dinner, and ask for it less hot if you are not sure.'
},

'BLI-munduk': {
  intro: [
    'Munduk is a village on a ridge at about nine hundred metres in the northern Bali highlands, above the twin caldera lakes of Buyan and Tamblingan, and it is where the Dutch put their coffee and clove plantations in the nineteenth century. Several of the colonial-era houses are still standing and a couple are guesthouses.',
    'It is cool, often misty, and completely different in character from the south of the island: no beaches, no clubs, and a landscape of coffee, clove and cocoa smallholdings on terraces with rainforest above them. The air smells of clove in the drying season when the buds are spread out on mats along the road.',
    'The walking is the reason to come. There are four substantial waterfalls within an hour on foot, a network of paths through the plantations between villages, and a trail along the ridge above the twin lakes with both calderas below. Sekumpul, the best waterfall complex in Bali, is forty minutes east. Munduk is the one place in Bali where the obvious thing to do all day is walk.'
  ],
  see: [
    { n: 'The waterfall walk',
      d: 'Four falls within an hour on foot from the village, linked by a path through coffee and clove terraces.' },
    { n: 'The twin lakes ridge',
      d: 'A trail above Buyan and Tamblingan with both calderas below and rainforest on the slopes.' },
    { n: 'The clove drying',
      d: 'Buds spread on mats along the road in the season, which is what the whole village smells of.' },
    { n: 'The Dutch houses',
      d: 'Plantation-era buildings on the ridge, a couple of them now guesthouses, with the valley below.' },
    { n: 'Tamblingan',
      d: 'The quieter of the two lakes, with no motorboats, reached on foot through forest, with lakeside temples.' },
    { n: 'Sekumpul',
      d: 'Forty minutes east, the best waterfall complex on the island, and a steep descent into the gorge.' }
  ],
  when: 'April to October. Cool and misty at this altitude in any month, and wet from November to March.',
  stay: 'Two nights.',
  move: 'Two hours north of Ubud on winding mountain roads. A scooter for the village, a driver for getting here.',
  eat: 'Guesthouse food, and the local coffee and cocoa, which are grown on the terraces below the village.'
},

'BLI-nyepi': {
  intro: [
    'Nyepi is the Balinese new year and it is unlike any other public holiday anywhere. For twenty-four hours, from six in the morning on the day to six the following morning, nobody goes outside. The streets are empty, shops and restaurants close, lights stay off or are shaded, no vehicles move, and Ngurah Rai airport shuts completely: no flights in or out for a full day.',
    'The religious logic is that evil spirits passing over the island should find it apparently uninhabited and move on. The practical rules are enforced by pecalang, village security officers, who patrol the streets. Hotel guests may stay on the property, use the pool quietly and eat at the hotel, but may not go out, and this applies to visitors as much as to Balinese.',
    'The night before is the opposite and is one of the best evenings in Indonesia. Every village makes an ogoh-ogoh, a huge papier-mache and bamboo demon figure, and these are carried through the streets after dark by crowds of young men with gamelan and torches, spun at crossroads to confuse the spirits, and in some villages burned at the end. If your dates fall in March, check them against Nyepi before booking a flight.'
  ],
  see: [
    { n: 'The ogoh-ogoh parade',
      d: 'The night before: huge demon figures carried through the streets with gamelan and torches, spun at crossroads.' },
    { n: 'The silence itself',
      d: 'Twenty-four hours with no traffic, no shops and no lights. The quietest day on a crowded island.' },
    { n: 'The night sky',
      d: 'With the whole island dark, the stars over Bali on Nyepi night are something nobody sees otherwise.' },
    { n: 'The melasti ceremonies',
      d: 'Three or four days before, when villages carry temple effigies to the sea or a spring to be purified.' },
    { n: 'The airport closure',
      d: 'Full twenty-four hours, no exceptions. Check your dates against Nyepi before booking anything.' },
    { n: 'The day after',
      d: 'Ngembak Geni, when people visit family and the island restarts, and everything is open and busy.' }
  ],
  when: 'One day in March, moving with the Balinese Saka calendar. Confirm the exact date for the year you travel.',
  stay: 'Two nights either side: the parade evening and the silent day.',
  move: 'Nothing moves on the day. Be where you intend to be by the evening before, and do not plan to fly.',
  eat: 'Whatever your accommodation provides. Nothing else is open, and many places arrange a set meal.'
},

'MAL-ora': {
  intro: [
    'Ora Beach is on the northern coast of Seram, the largest island in Maluku, and it is the most photographed beach in eastern Indonesia: overwater wooden cabins on stilts, a reef wall dropping off a few metres from the steps, and the forested mountains of Manusela National Park rising straight up behind.',
    'The water is the thing. The reef edge is within swimming distance of the cabins and drops from two metres to thirty, so snorkelling off the deck gives you a wall covered in hard coral with the visibility you would normally need a boat to reach. There are a handful of resorts, all small, all wooden, and all without much in the way of electricity.',
    'Getting there is a day. A flight to Ambon, a ferry across to Seram, three to four hours by road along the north coast to Saleman or Sawai, then twenty minutes by boat. Sawai itself is a village built partly over the water with no road through it, and the Manusela park behind has endemic birds including the Moluccan king parrot and the salmon-crested cockatoo, which is heavily trapped and increasingly rare.'
  ],
  see: [
    { n: 'Snorkelling off the cabin steps',
      d: 'A reef wall from two metres to thirty within swimming distance, which is why people come here.' },
    { n: 'The overwater cabins',
      d: 'Wooden, on stilts, with the mountains behind and the reef in front. Simple and the point.' },
    { n: 'Sawai village',
      d: 'Built partly over the water with no road through it, twenty minutes along the coast.' },
    { n: 'Manusela National Park',
      d: 'Forest rising straight up behind the beach, with endemic parrots and cockatoos, and trails in from Sawai.' },
    { n: 'The Lumah Matai spring',
      d: 'A freshwater spring flowing into the sea nearby, where you swim in cold fresh water over warm salt.' },
    { n: 'The bat cave',
      d: 'In the cliffs along the coast, reached by boat, with thousands of fruit bats leaving at dusk.' }
  ],
  when: 'September to April, which is the dry season in Maluku and the reverse of Java.',
  stay: 'Three nights.',
  move: 'Fly to Ambon, ferry to Seram, three to four hours by road, then twenty minutes by boat. A full day each way.',
  eat: 'At the resort, which is fish, rice and vegetables. There is nothing else within an hour.'
},

'WSU-padang': {
  intro: [
    'Padang is a city of about nine hundred thousand on the west coast of Sumatra, and its name is attached to a cuisine that is served in every town in Indonesia and in Malaysia and Singapore too. Padang restaurants work on a system of their own: fifteen or twenty bowls are brought to the table unasked, you eat what you want, and you pay only for what you touched. The rice and the broth are free.',
    'The food is Minangkabau rather than Padang specifically, and it is coconut-heavy, chilli-heavy and slow-cooked. Rendang, which is beef simmered in coconut milk and spices until the liquid has gone and the meat is dark and dry, is the dish it is known for, and the version served here bears little resemblance to the wet curry sold under the name abroad.',
    'The city itself is a working port with a Chinese quarter of old shophouses, a beach that is not for swimming, and a serious earthquake and tsunami risk that it is openly planning for: there are evacuation route signs on every street. It is the gateway to the Mentawai Islands and to the Minangkabau highlands at Bukittinggi, which is where most visitors are going.'
  ],
  see: [
    { n: 'A Padang restaurant',
      d: 'Twenty bowls arrive unasked, you eat what you want and pay for what you touched. Do this first.' },
    { n: 'Rendang',
      d: 'Beef simmered in coconut and spices until dry and dark. Nothing like the wet curry sold abroad.' },
    { n: 'The old town',
      d: 'Chinese and Dutch shophouses along the Batang Arau river, several derelict, several restored as cafes.' },
    { n: 'Adityawarman Museum',
      d: 'In a building in rumah gadang style, with Minangkabau textiles, gold and the matrilineal system explained.' },
    { n: 'Siti Nurbaya bridge and hill',
      d: 'A footbridge over the river and a climb to a viewpoint over the port and the sea.' },
    { n: 'Air Manis and Pisang island',
      d: 'A beach south of the city with a sandbar out to an island at low tide, and a local legend attached.' }
  ],
  when: 'May to September is marginally drier. Padang is one of the wettest cities in Indonesia in any month.',
  stay: 'One night, as a gateway.',
  move: 'Fly to Padang, which is the airport for west Sumatra. Two hours to Bukittinggi, or a ferry to the Mentawais.',
  eat: 'At a Padang restaurant, properly. Order the rendang, the gulai, and the dendeng balado.'
},

'WSU-pagaruyung': {
  intro: [
    'Pagaruyung was the seat of the Minangkabau royal house, which held a loose suzerainty over the highlands of west Sumatra from the fourteenth century, and the palace there is a reconstruction: the original burned in 1804 during the Padri conflict, the rebuilt version burned again in 2007 after a lightning strike, and the present building was finished in 2013.',
    'That sequence matters because it means what you are looking at is a modern building, not a historic one, and it is honest about that. What it does give you is the full Minangkabau form at full scale: a three-storey timber house with a roof of multiple upswept gables resembling buffalo horns, standing on pillars, with a carved and painted facade in red, black and gold.',
    'Inside there are seventy-two pillars, a sequence of rooms allocated to the women of the lineage, and a display of royal dress and regalia. The thing to understand about the architecture is that it expresses the matrilineal system: the house belongs to the women of the clan, the rooms are theirs, and sons move out at marriage. The village around it has several older rumah gadang that are genuinely original, and they are worth more attention than the palace.'
  ],
  see: [
    { n: 'The palace facade',
      d: 'Multiple upswept gables like buffalo horns over a carved and painted front, at full scale.' },
    { n: 'The interior',
      d: 'Seventy-two pillars and a sequence of rooms for the women of the lineage, which is the matrilineal system built.' },
    { n: 'The regalia display',
      d: 'Royal dress, gold headpieces and the ceremonial objects of the Minangkabau house.' },
    { n: 'The village rumah gadang',
      d: 'Several genuinely original houses around the palace, which are older and more interesting than the reconstruction.' },
    { n: 'The reconstruction history',
      d: 'Burned in 1804, rebuilt, burned again in 2007 by lightning, finished 2013. The building is honest about it.' },
    { n: 'Batusangkar',
      d: 'The town nearby, with the Minangkabau inscription stones from the fourteenth-century kingdom.' }
  ],
  when: 'May to September is drier. The highlands are cool and often misty.',
  stay: 'Ninety minutes.',
  move: 'An hour from Bukittinggi near Batusangkar. A car or a motorbike. Sarongs are lent at the entrance.',
  eat: 'Batusangkar for Minangkabau food, which is at its source in this valley.'
},

'WJV-papandayan': {
  intro: [
    'Papandayan is a volcano at two thousand six hundred and sixty-five metres south of Bandung, and it is the easiest serious volcano walk in Java. A road goes to a car park at about two thousand metres, from which the crater field is twenty minutes on foot and the summit camp is two hours, which means a day trip or a very comfortable overnight.',
    'The crater is the first thing: an open field of fumaroles, boiling mud and yellow sulphur deposits that you walk straight across on a marked path, close enough to feel the heat. A 2002 eruption reshaped it and killed a stand of forest, which left Hutan Mati, the dead forest, a slope of bleached standing trunks in grey ash that is the most photographed thing on the mountain.',
    'Above that is Tegal Alun, a plateau at about two thousand four hundred metres covered in edelweiss, which grows here in a field rather than in clumps and flowers from around May. Camping on the plateau is the standard overnight and it is cold. The mountain is active and has closed at short notice; check the alert level, and the usual gas warnings apply at the crater.'
  ],
  see: [
    { n: 'The crater field',
      d: 'Twenty minutes from the car park across fumaroles, boiling mud and sulphur, close enough to feel the heat.' },
    { n: 'Hutan Mati',
      d: 'The dead forest: bleached standing trunks in grey ash, killed by the 2002 eruption.' },
    { n: 'Tegal Alun',
      d: 'A plateau at twenty-four hundred metres covered in edelweiss, flowering from about May.' },
    { n: 'Camping on the plateau',
      d: 'The standard overnight, and genuinely cold at this altitude. Sunrise from there is the reason.' },
    { n: 'The accessibility',
      d: 'A road to two thousand metres and a twenty-minute walk to active volcanism, which is rare in Java.' },
    { n: 'The alert level',
      d: 'Active, and it has closed at short notice. Check before driving out, and heed the gas warnings.' }
  ],
  when: 'May to September. Edelweiss from May. Cold at the top in any month.',
  stay: 'A day trip, or one night camping on the plateau.',
  move: 'Three hours south of Bandung via Garut. A car to the upper car park; the last stretch is rough.',
  eat: 'Warungs at the car park. Garut is known for its dodol, a sticky palm-sugar sweet.'
},

'NTT-pasola': {
  intro: [
    'Pasola is a ritual battle on horseback held in west Sumba in February and March, in which two sides of mounted men ride at each other and throw blunted wooden spears. It is not a display: men are injured, occasionally seriously, and blood spilled on the ground is held to fertilise the coming rice crop.',
    'The timing is not calendrical. It is set by the arrival of the nyale, sea worms that swarm on certain beaches on particular nights, and the priests, the rato, read the worms to determine both the date and the omens for the harvest. That means the date is announced locally a short time in advance and cannot be reliably booked around.',
    'It takes place at several locations over several weeks, with Lamboya and Wanukaka usually in February and Gaura and Kodi in March. Crowds are large, the riders are fast, and the sensible position is well back and not between the two sides. Before the battle there is a night of nyale gathering on the beach and ritual at the villages, and a visit should be arranged through someone local who knows which events are happening when.'
  ],
  see: [
    { n: 'The battle itself',
      d: 'Mounted men throwing blunted spears at each other at a gallop. Injuries happen. Stand well back.' },
    { n: 'The nyale gathering',
      d: 'The night before, on the beach, when the sea worms swarm and the priests read them for the date and the omens.' },
    { n: 'The ritual at the villages',
      d: 'Before and after the battle, in the traditional compounds, with the rato and the clan tombs.' },
    { n: 'The horsemanship',
      d: 'Bareback or on minimal saddles, at speed, while throwing. The riding is the thing people underestimate.' },
    { n: 'The locations',
      d: 'Lamboya and Wanukaka in February, Gaura and Kodi in March. The dates are announced locally and shift.' },
    { n: 'Arranging it',
      d: 'Through a local contact who knows which event is on which day. It cannot be booked in advance from outside.' }
  ],
  when: 'February and March, with the exact dates set by the nyale worms and announced locally a short time ahead.',
  stay: 'Four nights in west Sumba to be sure of catching one.',
  move: 'Fly to Tambolaka. A driver and a local contact, which is how you find out where and when.',
  eat: 'Homestay food. There is very little in the way of restaurants in west Sumba.'
},

'BLI-pemuteran': {
  intro: [
    'Pemuteran is a bay on the northwest coast of Bali, three to four hours from the airport, and it is the quietest substantial dive and snorkel destination on the island. It is dry country in the rain shadow, with scrub-covered hills behind and a shallow sandy bay in front.',
    'What makes it interesting is the reef restoration. The reef here was destroyed in the 1990s by blast fishing and cyanide, and from 2000 a community project installed Biorock, a low-voltage electrified steel frame structure that accelerates coral growth, in what became the largest such installation in the world. Twenty years on there is a functioning reef over the frames in shallow water, with the structures still visible underneath.',
    'That means the snorkelling is unusually good for a beginner: shallow, calm, close to shore, with coral growing on recognisable shapes including a large domed temple structure placed as part of the project. There is also a turtle hatchery run from the village, and Menjangan island in the national park is thirty minutes west, which has the best wall diving in Bali.'
  ],
  see: [
    { n: 'The Biorock reef',
      d: 'Electrified steel frames with twenty years of coral grown over them, in shallow water you can snorkel to.' },
    { n: 'The underwater temple',
      d: 'A domed structure placed as part of the restoration project, now coral-covered, at about six metres.' },
    { n: 'Snorkelling from the beach',
      d: 'Shallow, calm and close in, which makes this the easiest good snorkelling in Bali.' },
    { n: 'The turtle hatchery',
      d: 'Run from the village, releasing hatchlings, and part of the same community conservation effort.' },
    { n: 'Menjangan',
      d: 'Thirty minutes west in the national park, with the best wall diving on the island.' },
    { n: 'The restoration story',
      d: 'A reef destroyed by blast fishing and rebuilt by the village from 2000. Ask about it; people will tell you.' }
  ],
  when: 'April to October for visibility. The northwest is in rain shadow and is dry most of the year.',
  stay: 'Three nights.',
  move: 'Three to four hours from the airport. A driver; the north coast road is long but good.',
  eat: 'At the dive resorts, which are the only options, and the grilled fish is landed in the bay.'
},

'FLO-pink-beach': {
  intro: [
    'Pink Beach, locally Pantai Merah, is on the eastern side of Komodo island, and the colour is real: the sand is white quartz mixed with fragments of a red organ-pipe coral that grows on the reef just offshore, and the proportion is high enough that the beach reads as pink, strongest where the wet sand meets the dry.',
    'There are several pink beaches in the park, on Komodo and Padar, and the one that boats stop at most is the Komodo one. The snorkelling directly off it is the main reason to be there: the reef starts within twenty metres, the water is clear, and the coral is in good condition because the beach has no development and nobody lives there.',
    'It is a stop on the standard park itinerary rather than a destination, and in high season four or five boats will be anchored off at once in the middle of the day. There is no shade, no water and no facilities whatever. Komodo dragons live on the island and have occasionally been seen on the beach, which is a reason to stay near the group and not wander into the scrub behind.'
  ],
  see: [
    { n: 'The sand',
      d: 'White quartz mixed with red organ-pipe coral fragments. Strongest where the wet sand meets the dry.' },
    { n: 'Snorkelling off the beach',
      d: 'Reef within twenty metres, clear water and coral in good condition because nothing is built here.' },
    { n: 'Going early or late',
      d: 'Four or five boats anchor off in the middle of the day. First or last stop is a different beach.' },
    { n: 'The organ-pipe coral',
      d: 'Which is the source of the colour, growing on the reef just offshore, and visible on a snorkel.' },
    { n: 'The dragons',
      d: 'They live on this island and have been seen on the beach. Stay with the group and out of the scrub.' },
    { n: 'No facilities',
      d: 'No shade, no water, nothing. Carry both; people regularly do not.' }
  ],
  when: 'April to November, as for the rest of the park.',
  stay: 'An hour and a half, within a park boat trip.',
  move: 'By boat from Labuan Bajo as part of a day trip or a liveaboard. There is no other access.',
  eat: 'On the boat. Nothing ashore.'
},

'BKA-lengkuas': {
  intro: [
    'Pulau Lengkuas is a small island off the northern coast of Belitung with a cast-iron lighthouse on it, prefabricated in the Netherlands and erected in 1882, and it is the centrepiece of every island-hopping trip from Tanjung Kelayang. The lighthouse is about fifty metres tall and you can climb it.',
    'The climb is a spiral iron stair of around three hundred steps inside the column, hot and narrow, with a platform at the top from which you see the whole granite archipelago: boulders piled in the shallows across several kilometres of pale water with sand bars between them. It is the best view in Belitung and it is worth the sweat.',
    'The island itself is a few hundred metres across with white sand, shade from casuarinas, and good snorkelling on both sides. Boats stop for an hour or two as part of the standard day circuit. There is a small fee for the lighthouse, a couple of stalls selling drinks, and the keeper’s house at the base, which is still occupied. The 1882 ironwork is in remarkable condition for something that has stood in salt air for a century and a half.'
  ],
  see: [
    { n: 'The lighthouse climb',
      d: 'About three hundred steps up an iron spiral stair of 1882, with the whole granite archipelago from the top.' },
    { n: 'The ironwork',
      d: 'Prefabricated in the Netherlands and bolted together here, in remarkable condition after a century and a half.' },
    { n: 'Snorkelling',
      d: 'Shallow coral on both sides of the island, straight off the sand.' },
    { n: 'The boulders from above',
      d: 'From the lighthouse platform: granite piled across several kilometres of pale shallow water.' },
    { n: 'The casuarina shade',
      d: 'Which matters, because the island is small and there is nothing else out of the sun.' },
    { n: 'The island circuit',
      d: 'Lengkuas, Batu Berlayar, Kepayang and Pasir in a day from Tanjung Kelayang, which is the standard trip.' }
  ],
  when: 'April to October. The boats do not run in rough weather from December to February.',
  stay: 'An hour and a half, within a day on the boats.',
  move: 'Thirty minutes by boat from Tanjung Kelayang. Boats are hired by the day at the beach.',
  eat: 'A couple of drink stalls on the island. Carry food; the boats usually bring lunch.'
},

'SSW-rantepao': {
  intro: [
    'Rantepao is the main town of Tana Toraja, a market town of about thirty thousand at eight hundred metres in the highlands of south Sulawesi, and it is where everybody bases for the region. It has the hotels, the guides, the drivers and the market, and almost nothing else.',
    'The market is the reason to be in the town itself. It runs on a six-day cycle and the full version, Pasar Bolu, is one of the great markets in Indonesia: a buffalo section where albino-patterned animals change hands for sums that can exceed the price of a car, because a funeral’s standing depends on them, a pig section, and everything else from tuak palm wine in bamboo tubes to coffee to woven cloth.',
    'The buffalo trade is worth understanding. A tedong bonga, a piebald buffalo, can go for several hundred million rupiah, and families save or borrow for years to buy animals for a funeral. That economy is the single thing that explains most of what visitors find striking about Toraja. Everything else in the region, the villages, the burial cliffs, the ceremonies, is reached by car or motorbike from here.'
  ],
  see: [
    { n: 'Pasar Bolu',
      d: 'The main market on a six-day cycle, with the buffalo section where piebald animals sell for more than a car.' },
    { n: 'The buffalo economy',
      d: 'Families save or borrow for years to buy animals for a funeral, which explains most of Toraja practice.' },
    { n: 'The tuak',
      d: 'Palm wine sold in bamboo tubes at the market, drunk fresh, and getting stronger through the day.' },
    { n: 'The funeral noticeboard',
      d: 'Guides and hotels know which ceremonies are on. July and August is the season.' },
    { n: 'Toraja coffee',
      d: 'Grown on the surrounding slopes and sold green and roasted in the market. Among the best arabica in Indonesia.' },
    { n: 'Arranging the region',
      d: 'Drivers, guides and motorbikes are all here, and the villages and burial sites are thirty minutes out in every direction.' }
  ],
  when: 'July and August for the funeral season, April to October otherwise. Check the market cycle for the full day.',
  stay: 'Three nights, used as a base.',
  move: 'Eight hours by road from Makassar, or fly to the Toraja airport. Drivers and motorbikes in the town.',
  eat: 'Pa’piong cooked in bamboo, and the coffee. Toraja food includes pork, which is unusual in Indonesia.'
},

'EJV-ranu-kumbolo': {
  intro: [
    'Ranu Kumbolo is a lake at two thousand four hundred metres on the approach to Semeru, about four hours walk from the Ranu Pani trailhead, and it is the best camping spot in Java. It sits in a grass bowl with the Semeru cone visible beyond the ridge, the water is clear and cold, and sambar deer come down to drink at dawn.',
    'Almost everyone who comes is on the way to Semeru or to Kalimati, and the lake is the first night’s camp. In the dry season there can be several hundred tents around it at weekends, which is a lot, and the park has had to restrict camping to designated areas and ban swimming and washing in the lake, both of which are enforced.',
    'Beyond the lake the route climbs a steep slope locally called Tanjakan Cinta, the love hill, with a tradition that if you climb it without looking back your wish about a person will be granted, and then drops into Oro-oro Ombo, a savannah of grass and verbena with Semeru at the far end. Dawn at the lake, with mist on the water and the cone catching the first light over the ridge, is the thing people come back for.'
  ],
  see: [
    { n: 'Dawn at the lake',
      d: 'Mist on the water with Semeru catching the first light over the ridge. The reason to camp here.' },
    { n: 'Tanjakan Cinta',
      d: 'The steep slope above the lake, with a tradition about climbing it without looking back.' },
    { n: 'Oro-oro Ombo',
      d: 'The savannah beyond, grass and purple verbena with the cone at the end of it.' },
    { n: 'The sambar deer',
      d: 'Coming down to drink at first light, which is the other reason to be awake early.' },
    { n: 'The cold',
      d: 'Two thousand four hundred metres, and frost on the tent in the dry season. Bring a proper bag.' },
    { n: 'The rules',
      d: 'Designated camping only, no swimming and no washing in the lake. Enforced, and for good reason.' }
  ],
  when: 'May to September. Permits are quota-limited and booked online, and the route closes in the wet season.',
  stay: 'One night, within a two or three day Semeru trek.',
  move: 'Four hours on foot from Ranu Pani, which is three hours from Malang. Permits in advance.',
  eat: 'Carried in and cooked at the camp. There are porters who will do it for you.'
},

'NTT-ratenggaro': {
  intro: [
    'Ratenggaro is a village on the far southwest coast of Sumba, right at the sea, and it has the tallest traditional roofs on the island: thatched peaked towers rising fifteen metres or more above the houses, which is higher than anywhere else in Sumba and probably in Indonesia. The tower is where the clan heirlooms and the ancestral spirits are kept.',
    'In front of the village, between the houses and the beach, stand stone tombs: carved megalithic slabs on legs, several hundred years old, with figures and motifs on them, set in the open ground. There are around three hundred in the area. Some are in the village plaza and some are on the sand itself with the surf behind them, which is a combination that exists nowhere else.',
    'The village burned in a clan conflict in the 1960s and was rebuilt, so the houses are not centuries old even if the form is. Visitors pay a fee, are shown round by a village member, and are expected to bring betel nut as a courtesy, which is normal across Sumba. The west coast beaches are a few minutes away and are empty, and the Wainyapu village across the river has more tombs again.'
  ],
  see: [
    { n: 'The tower roofs',
      d: 'Thatched peaks rising fifteen metres or more, the tallest in Sumba, where the clan heirlooms are kept.' },
    { n: 'The stone tombs',
      d: 'Carved megalithic slabs on legs, several hundred years old, including some standing on the sand itself.' },
    { n: 'The beach behind',
      d: 'The tombs and the village with the surf immediately behind them, which is the image of Ratenggaro.' },
    { n: 'Wainyapu',
      d: 'Across the river, with more tombs again and fewer visitors, reached by a shallow crossing.' },
    { n: 'The betel courtesy',
      d: 'Bring betel nut as a gift. It is the normal way of entering a village anywhere in Sumba.' },
    { n: 'The west coast beaches',
      d: 'Minutes away, long, with surf, and nothing built on any of them.' }
  ],
  when: 'April to October. The roads in the far west are poor in the wet season.',
  stay: 'Ninety minutes, within a stay in west Sumba.',
  move: 'An hour and a half southwest of Tambolaka. A car with clearance; the last stretch is rough.',
  eat: 'Nothing in the village. Carry water, and eat back towards Tambolaka or at a west coast homestay.'
},

'NTT-rote': {
  intro: [
    'Rote is the southernmost island in Indonesia, off the western tip of Timor, and it is known for one wave: T-Land at Nemberala, a long left-hand reef point that peels for several hundred metres and is one of the most forgiving world-class waves anywhere. It has been a surf destination since the 1970s and the island has stayed small about it.',
    'The island itself is dry, flat and poor, with lontar palms everywhere. The lontar is the whole traditional economy: the flower stalk is tapped for sap, which is boiled into a syrup and sugar or fermented into palm wine, and the leaves are used for roofing and for the sasando, a stringed instrument unique to Rote with a resonator made from a folded lontar leaf.',
    'Beyond Nemberala there is Boa, a heavier right-hander, Oeseli with a lagoon, and a string of empty beaches on the west and south. There is very little infrastructure: a handful of surf camps and homestays, intermittent power, and one road of any quality. The water is clear and the snorkelling off the reef at Nemberala is good at the right state of tide.'
  ],
  see: [
    { n: 'T-Land',
      d: 'A long left-hand reef point at Nemberala that peels for several hundred metres. Forgiving for a world-class wave.' },
    { n: 'The sasando',
      d: 'A stringed instrument unique to Rote with a resonator made from a folded lontar leaf. Players will demonstrate.' },
    { n: 'The lontar economy',
      d: 'Palms tapped for sap, boiled into sugar or fermented into wine, with the leaves used for roofing.' },
    { n: 'Boa',
      d: 'A heavier right-hander on the south coast for experienced surfers, down a rough track.' },
    { n: 'Oeseli',
      d: 'A lagoon on the southwest with white sand and nothing on it.' },
    { n: 'Snorkelling the Nemberala reef',
      d: 'Good at the right state of tide, with the wave breaking on the outside of it.' }
  ],
  when: 'April to October for the swell and the dry season. The island is very dry from May to November.',
  stay: 'A week.',
  move: 'Fly to Kupang on Timor, then a small flight or a four-hour ferry to Rote, then an hour by road to Nemberala.',
  eat: 'Camp and homestay food, which is fish and rice, and the lontar sugar and palm wine.'
},

'BLI-sekumpul': {
  intro: [
    'Sekumpul is the best waterfall in Bali and the reason is that it is seven of them. A gorge in the northern highlands near Singaraja holds a cluster of falls dropping between fifty and eighty metres off the rim into a narrow basin, and from the viewpoint you see several at once with rainforest between them.',
    'Getting to the bottom is work. The descent is a few hundred steps and a steep path, then a river crossing, with about forty-five minutes down and an hour back up, and the final approach to the main fall involves wading. The spray at the base is strong enough that you will be soaked whether or not you intend to swim.',
    'The village manages access and there has been a long-running problem with multiple competing ticket points and guides being presented as compulsory, which has improved but is still worth knowing about. Pay at the official entrance, accept that a guide is effectively part of the arrangement, and be clear on the price before you start. Fiji waterfall and Hidden waterfall are in the same gorge system and are included on most routes.'
  ],
  see: [
    { n: 'The viewpoint',
      d: 'Several falls visible at once across the gorge with forest between them, a few minutes from the entrance.' },
    { n: 'The main fall base',
      d: 'Forty-five minutes down and a river crossing, with spray strong enough to soak you completely.' },
    { n: 'Fiji waterfall',
      d: 'In the same gorge, with a wide curtain and a pool, and usually fewer people at it.' },
    { n: 'Hidden waterfall',
      d: 'Further up the system, reached by a scramble, and included on most guided routes.' },
    { n: 'The climb back',
      d: 'An hour of steps and steep path. This is the part people underestimate.' },
    { n: 'The ticket arrangement',
      d: 'Pay at the official entrance and agree the price before starting. Competing touts have been a problem here.' }
  ],
  when: 'April to October. The falls are bigger after rain but the path becomes genuinely dangerous.',
  stay: 'Half a day.',
  move: 'Two hours north of Ubud near Singaraja. A driver. Shoes with grip; the path is mud and wet rock.',
  eat: 'Warungs at the entrance. Munduk is forty minutes away and is the better place to stay.'
},

'LBK-selong-belanak': {
  intro: [
    'Selong Belanak is a horseshoe bay on the south coast of Lombok about twenty-five minutes west of Kuta, and it has the best beginner wave in Indonesia. The bottom is sand, the break is a gentle rolling beach break that re-forms several times across the bay, and the water is waist deep a long way out.',
    'That combination is unusual and it is why there are a dozen surf schools with boards laid out on the sand and instructors who will push you into waves for an hour for a few pounds. People who have never stood on a board stand up here on their first morning, consistently, which is not true of most places that claim it.',
    'The bay is also simply a good beach: a kilometre of white sand in a near-complete horseshoe with headlands at both ends, fishing boats drawn up at the eastern corner, and cattle that wander down onto the sand in the afternoon, which is a local feature nobody warns you about. Development has started with a few beach clubs at the eastern end, and the western half is still empty.'
  ],
  see: [
    { n: 'Learning to surf',
      d: 'A dozen schools on the sand, a sand bottom and a gentle re-forming break. The best beginner wave in Indonesia.' },
    { n: 'The horseshoe',
      d: 'A kilometre of white sand between two headlands, with the western half still empty.' },
    { n: 'The cattle',
      d: 'Which come down onto the beach in the afternoon and are entirely unbothered by anyone.' },
    { n: 'The fishing boats',
      d: 'Drawn up at the eastern corner, going out before dawn and back by seven.' },
    { n: 'Mawun',
      d: 'Ten minutes east, a smaller and quieter horseshoe with no surf and clearer water for swimming.' },
    { n: 'Merese hill',
      d: 'Twenty minutes east above Tanjung Aan, a short grass climb with the whole south coast at sunset.' }
  ],
  when: 'May to September for the swell and the dry weather.',
  stay: 'A day trip from Kuta Lombok, or two nights here.',
  move: 'Twenty-five minutes west of Kuta Lombok on a reasonable road. A scooter.',
  eat: 'Warungs at the eastern end of the beach, which do grilled fish and nasi campur cheaply.'
},

'BLI-seminyak': {
  intro: [
    'Seminyak is the strip north of Kuta that became the upmarket end of southern Bali in the 2000s, and it is where the design hotels, the restaurant scene and the beach clubs are. It has a long grey-sand beach facing west, a main road that is permanently congested, and more good restaurants per kilometre than anywhere else in Indonesia.',
    'What it does well it does genuinely well. Eating out here is at an international standard across a wide range of prices, the shopping on Jalan Kayu Aya and Jalan Laksmana is actual independent design rather than souvenir stalls, and the beach clubs at Petitenget do sunset properly. Potato Head and Ku De Ta set the model that has since been copied across Asia.',
    'What it does not have is Bali. There are two significant temples, Petitenget and Masceti, and otherwise the district is a commercial development of the last twenty-five years. The surf is a beach break suitable for beginners but with rips that catch people out every season, the water quality after heavy rain is poor because of drainage, and the traffic between here and the airport can take an hour for eight kilometres.'
  ],
  see: [
    { n: 'The restaurants',
      d: 'More good ones per kilometre than anywhere in Indonesia, across a wide range of prices.' },
    { n: 'Petitenget temple',
      d: 'A sixteenth-century sea temple on the beach, in the middle of the beach club strip, and still in full use.' },
    { n: 'Sunset at a beach club',
      d: 'Petitenget and Batu Belig, which is where the model everyone else copied was invented.' },
    { n: 'Jalan Kayu Aya',
      d: 'Independent design shops and boutiques rather than souvenir stalls, which is unusual in Bali.' },
    { n: 'The beach walk',
      d: 'North along the sand to Batu Belig and Canggu at low tide, which is the way to avoid the road.' },
    { n: 'The rips',
      d: 'The beach break has strong rips that catch swimmers every season. Swim between the flags.' }
  ],
  when: 'April to October. The traffic and the crowds are heavy in July, August and December.',
  stay: 'Three nights, if this is the kind of holiday you want.',
  move: 'Half an hour to an hour from the airport depending on traffic. A scooter or ride-hailing; walking the main road is unpleasant.',
  eat: 'Anything. For Balinese food specifically, go to one of the warungs on the back lanes rather than the main strip.'
},

'WSU-sianok': {
  intro: [
    'Sianok Canyon runs along the western edge of Bukittinggi, and it is a hundred metres deep and about fifteen kilometres long, cut along a fault line that is part of the Great Sumatran Fault system running the length of the island. The town stops at the rim.',
    'That proximity is the point: you can be looking at a town street and turn round to a gorge with a river, rice paddies and a village on the floor a hundred metres below, with the Singgalang volcano behind. There is a viewpoint at Panorama Park on the rim with the whole canyon, and a path down from near the Japanese tunnel entrance to the floor.',
    'On the floor there is a village, Koto Gadang, with a silversmithing tradition and a filigree industry, reached either by the path down and up the other side or by the Great Wall of Koto Gadang, a long flight of steps and a walkway built across the canyon in 2013 and named with some ambition. The walk takes two hours and is steep both ways. The canyon also holds a troop of siamang, heard most mornings.'
  ],
  see: [
    { n: 'Panorama Park',
      d: 'The viewpoint on the rim in the middle of the town, with the whole canyon and Singgalang behind.' },
    { n: 'The walk to Koto Gadang',
      d: 'Down to the floor and up the other side on the 2013 walkway, two hours and steep both ways.' },
    { n: 'The silver filigree',
      d: 'Made at Koto Gadang on the far rim, in workshops you can watch, and sold direct.' },
    { n: 'The Japanese tunnels',
      d: 'In the canyon wall below Panorama Park, dug by forced labour in the occupation, open and grim.' },
    { n: 'The siamang',
      d: 'A troop in the canyon forest, calling most mornings in a duet audible across the town.' },
    { n: 'The fault line',
      d: 'The canyon follows the Great Sumatran Fault, which runs the length of the island and is why it is here.' }
  ],
  when: 'May to September is drier. The highlands are cool and often misty.',
  stay: 'Half a day for the walk.',
  move: 'The rim is in Bukittinggi itself; the viewpoint is a short walk from the clock tower.',
  eat: 'Bukittinggi, which is the source of Padang food, and the Koto Gadang sweets on the far side.'
},

'BLI-sidemen': {
  intro: [
    'Sidemen is a valley on the southwestern slope of Mount Agung at about five hundred metres, half an hour from Besakih, and it is what Ubud was thirty years ago: rice terraces on both sides of a river valley, a few villages, a scattering of small guesthouses on the ridges, and nothing else.',
    'The terraces are worked and the valley is agricultural rather than scenic-agricultural: this is a weaving and palm-sugar district as much as a rice one. Endek and songket cloth are woven here on backstrap and foot looms in family workshops, and arak and palm sugar are made from the lontar and coconut palms, with the tappers going up the trees at dawn.',
    'What you do is walk. Paths run along the terraces and down to the river, and a loop of two or three hours takes you through several villages with Agung at the head of the valley the whole way. The weaving workshops take visitors, the arak distilleries will show the process, and there is white-water rafting on the Telaga Waja river at the bottom. It is the best base in east Bali and it is quiet.'
  ],
  see: [
    { n: 'The terrace walks',
      d: 'Paths through the terraces and down to the river, two or three hours, with Agung at the head of the valley.' },
    { n: 'The weaving',
      d: 'Endek and songket on backstrap and foot looms in family workshops, which take visitors without ceremony.' },
    { n: 'Palm tapping',
      d: 'Tappers going up the lontar and coconut at dawn for sap, which becomes sugar and arak.' },
    { n: 'The arak distilleries',
      d: 'Small and family-run, and they will show the whole process from sap to spirit.' },
    { n: 'Telaga Waja rafting',
      d: 'On the river at the bottom of the valley, grade two to three, and a good half day.' },
    { n: 'Besakih',
      d: 'Half an hour up the mountain, the mother temple, which Sidemen is the best base for.' }
  ],
  when: 'April to October. The valley is cooler than the coast and often has cloud on Agung by midday.',
  stay: 'Three nights.',
  move: 'Ninety minutes from Ubud, two hours from the airport. A scooter for the valley.',
  eat: 'Guesthouse dinners, which are home-cooked here, and the local arak and palm sugar.'
},

'NSU-sinabung': {
  intro: [
    'Sinabung is a volcano in the Karo highlands of north Sumatra which was dormant for about four hundred years and then erupted in August 2010 without warning. It has been erupting on and off ever since, with major events in 2014, 2016 and 2018 that killed a total of around twenty-five people and destroyed several villages.',
    'It is closed to climbers and will remain so. There is a permanent exclusion zone of several kilometres, thousands of people have been permanently relocated, and the villages inside it are abandoned with ash-collapsed roofs and are visible from the road. Entering the zone is both illegal and foolish.',
    'What you can do is look at it, which is worth doing. From Berastagi, ten kilometres away, the whole cone is in view and the pyroclastic deposits down the southern flank are legible as grey fans. Gundaling hill above the town has both Sinabung and Sibayak in one view. The volcanology observatory monitors it continuously and the alert level is public. The lesson of Sinabung, which the volcanologists make openly, is that four hundred years of silence means nothing.'
  ],
  see: [
    { n: 'The cone from Berastagi',
      d: 'Ten kilometres away, with the whole mountain and the grey pyroclastic fans down the southern flank.' },
    { n: 'Gundaling hill',
      d: 'Above Berastagi, with Sinabung and Sibayak in one view, and tea stalls at the top.' },
    { n: 'The abandoned villages',
      d: 'Visible from the road outside the exclusion zone, with roofs collapsed under ash. Do not enter the zone.' },
    { n: 'The exclusion zone',
      d: 'Several kilometres, permanent, with thousands relocated. Entering is illegal and people have died doing it.' },
    { n: 'Sibayak instead',
      d: 'The other volcano above Berastagi, which is open, two hours up, and has a sulphurous crater.' },
    { n: 'The alert level',
      d: 'Published continuously by the volcanology agency, and it has gone back up more than once since 2010.' }
  ],
  when: 'Any month for the view. Clear mornings in the dry season give the best chance of seeing the summit.',
  stay: 'Within a stay at Berastagi.',
  move: 'Visible from Berastagi, two hours from Medan. There is no legal access to the mountain itself.',
  eat: 'Berastagi, for the market fruit and Karo food.'
},

'NSU-sipiso-piso': {
  intro: [
    'Sipiso-piso is a waterfall on the northern rim of the Lake Toba caldera where an underground river emerges from the limestone and drops about a hundred and twenty metres in a single narrow fall into the gorge below. The name means like a knife, after the thinness of the column.',
    'The setting is what makes it. The fall is on the caldera rim, so from the viewpoint at the top you get the waterfall in the foreground and the whole northern end of Lake Toba beyond it, with Samosir island in the distance. It is the best single view of the lake and it costs almost nothing.',
    'There are about six hundred steps down to the base, which takes thirty minutes and an hour back up, and at the bottom you are in spray with the full height above you. Most people stop at the viewpoint, which is the right decision in the middle of the day. Tongging village below has a few guesthouses and a quieter view of the lake, and the paragliding launch on the rim at Tongging is one of the best in Sumatra.'
  ],
  see: [
    { n: 'The viewpoint',
      d: 'The fall in the foreground and the whole northern end of Lake Toba behind it. The best view of the lake.' },
    { n: 'The descent',
      d: 'About six hundred steps, thirty minutes down and an hour up, to stand in the spray at the base.' },
    { n: 'The underground river',
      d: 'The water emerges from the limestone at the lip rather than flowing over it, which is why the column is so narrow.' },
    { n: 'Tongging',
      d: 'The village below on the lake shore, with guesthouses, a quieter view and a paragliding launch on the rim.' },
    { n: 'The caldera rim',
      d: 'You are standing on the edge of the crater left by the largest eruption in twenty-five million years.' },
    { n: 'Berastagi',
      d: 'An hour north, with the two volcanoes, and the usual pairing with this on a drive from Medan.' }
  ],
  when: 'May to September. The fall is bigger after rain and the view is clearer in the dry season.',
  stay: 'Two hours, or a night at Tongging.',
  move: 'An hour south of Berastagi, three from Medan. A car. The steps are steep and uneven.',
  eat: 'Warungs at the viewpoint car park, and the fish at Tongging on the lake shore.'
},

'CJV-solo': {
  intro: [
    'Solo, officially Surakarta, is a city of half a million in central Java and it is the other court city alongside Yogyakarta. The Mataram kingdom was divided between the two in 1755, and Solo got the senior line, which is why it has two palaces and a reputation as the more refined of the pair in matters of batik, gamelan and dance.',
    'The Kraton Surakarta is the main palace, with a museum and a notable collection, and the Pura Mangkunegaran is the second court, which has a pendopo, an open pavilion, with the largest span of any in Java and a painted ceiling in eight colours each held to ward off something specific. Both are open and both are quieter than the Yogyakarta equivalent.',
    'Batik is the thing Solo is genuinely best at. The Laweyan and Kauman quarters are batik districts with workshops in the lanes, several of them doing hand-drawn batik tulis which takes weeks per cloth, and Pasar Klewer is the largest batik market in Indonesia. The city is also where several of the best gamelan and dance teachers are, and the Sriwedari and ISI campuses hold performances. The food is central Javanese and sweeter than elsewhere.'
  ],
  see: [
    { n: 'The Laweyan batik quarter',
      d: 'Workshops in the lanes doing hand-drawn batik tulis, several of them in old merchant houses.' },
    { n: 'Pura Mangkunegaran',
      d: 'The second court, with the largest pendopo span in Java and a painted ceiling in eight protective colours.' },
    { n: 'Kraton Surakarta',
      d: 'The senior Mataram palace with a museum, and quieter than the Yogyakarta kraton.' },
    { n: 'Pasar Klewer',
      d: 'The largest batik market in Indonesia, rebuilt after a 2014 fire, and where the trade actually happens.' },
    { n: 'A gamelan or dance performance',
      d: 'At Sriwedari or the ISI arts campus, which is where the best teachers in Java are.' },
    { n: 'Candi Sukuh',
      d: 'An hour east on the slopes of Lawu, a strange fifteenth-century terraced temple with explicit carvings.' }
  ],
  when: 'May to September. The city is hot and humid year round and wet from November to March.',
  stay: 'Two nights.',
  move: 'An hour from Yogyakarta by train, or fly to Solo. Becak and ride-hailing in the city.',
  eat: 'Nasi liwet, rice cooked in coconut milk with chicken, eaten for breakfast, and serabi, a coconut pancake.'
},

'EJV-sukamade': {
  intro: [
    'Sukamade is a beach in Meru Betiri National Park on the south coast of east Java, and it is one of the most important turtle nesting sites in Indonesia. Four species come ashore here, green, olive ridley, hawksbill and leatherback, with green turtles the most frequent, and the nesting happens essentially every night of the year.',
    'What you do is go out at about eight in the evening with a ranger, walk the beach in the dark with no lights, and wait. When a female comes up and begins laying, which can take an hour, you are brought close enough to watch. Eggs are collected and taken to a hatchery, and in the morning hatchlings from earlier clutches are released at the water’s edge.',
    'Getting there is the barrier and the reason it stays quiet. Sukamade is three to four hours by four-wheel drive from Banyuwangi on a track that fords several rivers, and in the wet season it can be impassable. Accommodation is a basic guesthouse at the ranger post with no mains electricity. The park also has the last Javan tiger records, now accepted as extinct, and dense lowland forest with bantengs and leopards present.'
  ],
  see: [
    { n: 'A turtle laying',
      d: 'Out at eight in the evening with a ranger and no lights, waiting for a female to come up. Takes about an hour.' },
    { n: 'The hatchling release',
      d: 'In the morning at the water’s edge, from clutches collected earlier and incubated in the hatchery.' },
    { n: 'The drive in',
      d: 'Three to four hours by four-wheel drive fording several rivers, which is why almost nobody comes.' },
    { n: 'The forest',
      d: 'Dense lowland rainforest in Meru Betiri, with banteng and leopard present and good birding.' },
    { n: 'The Javan tiger',
      d: 'The last records came from this park and the species is now accepted as extinct. The displays cover it.' },
    { n: 'Rajegwesi',
      d: 'A fishing village on the way in, with a beach and boats, and the usual lunch stop.' }
  ],
  when: 'April to October. The track is often impassable in the wet season. Turtles nest all year.',
  stay: 'One night, which is all the accommodation allows.',
  move: 'Three to four hours from Banyuwangi by four-wheel drive. Arranged as a package with the park; you cannot self-drive it.',
  eat: 'At the ranger guesthouse, which is simple and included.'
},

'BLI-taman-ayun': {
  intro: [
    'Pura Taman Ayun at Mengwi is a royal temple of the Mengwi kingdom, founded in 1634, and it is the best example in Bali of a temple set in a water garden: the whole inner compound is surrounded by a moat, so it reads as an island, which is what the name means.',
    'It is a UNESCO listing as part of the subak cultural landscape, and the significance is that it was the state temple of a kingdom and sits at the top of a water-temple hierarchy that reached down through the subak councils to individual rice fields. The inner courtyard holds a line of merus, multi-tiered pagoda shrines, up to eleven roofs high, each dedicated to a specific mountain or lake.',
    'What makes it a good visit rather than just an important one is the layout. You walk round the moat on a path through mature trees and lawns, looking into the inner compound from outside, which is how a Balinese temple is meant to be experienced by a non-worshipper anyway, and the row of merus reflected in the water is as good as anything in Bali. It is half an hour from the airport and almost nobody stops.'
  ],
  see: [
    { n: 'The moat walk',
      d: 'A path all the way round the inner compound through mature trees, with the merus reflected in the water.' },
    { n: 'The row of merus',
      d: 'Multi-tiered shrines up to eleven roofs high, each for a specific mountain or lake.' },
    { n: 'The split gate',
      d: 'The candi bentar at the entrance, which is the standard Balinese temple form at an unusually large scale.' },
    { n: 'The water-temple hierarchy',
      d: 'This was a state temple at the top of the subak system, which is what the UNESCO listing covers.' },
    { n: 'The gardens',
      d: 'Lawns and large trees around the moat, which make this the most pleasant temple visit in southern Bali.' },
    { n: 'The quiet',
      d: 'Half an hour from the airport, on the main road north, and almost nobody stops. That is the whole argument for it.' }
  ],
  when: 'Any month. Mornings for the light on the water. Sarong and sash required, available at the gate.',
  stay: 'An hour.',
  move: 'At Mengwi on the main road north from Denpasar, half an hour from the airport.',
  eat: 'Mengwi market nearby, or carry on to Tanah Lot or up to Bedugul.'
},

'YOG-taman-sari': {
  intro: [
    'Taman Sari is the water castle of the Yogyakarta court, built from 1758 by the first sultan as a pleasure garden, a retreat and a defensive refuge, and most of it is a ruin. An earthquake in 1867 brought down a large part of it and the rest was gradually absorbed into the kampung that now occupies the site, so that houses are built against and inside the old walls.',
    'What survives intact is the bathing complex: three pools in a walled enclosure with fountains, a tower at one end from which the sultan is said to have watched the women of the court, and the gates. It is restored and it is the part everybody photographs. The rest requires a guide and some willingness to walk through someone’s back lane.',
    'The underground mosque is the best thing here and it is a few minutes away through the kampung. Sumur Gumuling is a circular two-storey structure built below ground level, with five stairways meeting at a central landing under an open well of light, and the acoustics are such that a voice at the bottom carries to the whole upper gallery. It was a mosque and, the guides will say, an escape route. The whole visit works best with a local guide and about two hours.'
  ],
  see: [
    { n: 'Sumur Gumuling',
      d: 'An underground circular mosque with five stairways meeting under a well of light, and remarkable acoustics.' },
    { n: 'The bathing pools',
      d: 'Three pools with fountains in a walled enclosure, restored, with the watching tower at one end.' },
    { n: 'The kampung',
      d: 'Houses built inside and against the ruins, which is where most of the complex went. A guide is needed.' },
    { n: 'The gates',
      d: 'Gapura Agung and Gapura Panggung, the original entrances, carved and restored.' },
    { n: 'The batik lanes',
      d: 'Taman Sari and Kauman around the site are where hand-drawn batik is made rather than sold.' },
    { n: 'The Kraton',
      d: 'Inside the same walls, and the two are done on one morning.' }
  ],
  when: 'May to September. Mornings, before the heat and the coach groups.',
  stay: 'Two hours with a guide.',
  move: 'Inside the kraton walls in central Yogyakarta, walkable from Malioboro. Separate ticket from the palace.',
  eat: 'The warungs in the kampung lanes, which are cheap and good, or gudeg back towards Malioboro.'
},

'BLI-bali-aga': {
  intro: [
    'The Bali Aga are the people who were on Bali before the Majapahit migration from Java in the fourteenth century, and their villages have a quite different social and physical structure from the rest of the island: no caste system in the Javanese form, cremation replaced by other practices, and a layout of a single walled street with houses in rows rather than the familiar walled family compound.',
    'Tenganan in the east is the best known. It is a village of about five hundred people on a terraced street a few hundred metres long, enclosed by a wall with four gates, and it is governed by a council of married couples under a written constitution. Land is held communally. Marriage outside the village has historically meant leaving it.',
    'Tenganan is also where gringsing is made: a double ikat cloth in which both warp and weft are tied and dyed before weaving, which is made in only three places in the world, takes several years per piece, and is correspondingly expensive. The village also makes lontar palm-leaf manuscripts. Trunyan on Lake Batur is the other well-known Bali Aga village, where the dead are laid out in the open rather than buried or burned, and where the visitor experience is more uncomfortable.'
  ],
  see: [
    { n: 'The Tenganan street',
      d: 'A single terraced street a few hundred metres long inside a wall with four gates, with houses in rows.' },
    { n: 'Gringsing weaving',
      d: 'Double ikat, made in only three places in the world, several years per cloth. Weavers will show the process.' },
    { n: 'The lontar manuscripts',
      d: 'Palm-leaf books incised with a stylus and blackened, still made in the village.' },
    { n: 'The pandan fights',
      d: 'Mekare-kare, a ritual duel with thorny pandanus leaves held in June or July, which draws blood deliberately.' },
    { n: 'The village constitution',
      d: 'Written, with land held communally and a council of married couples governing. Ask about it.' },
    { n: 'Trunyan',
      d: 'The other Bali Aga village, on Lake Batur, where the dead are laid out under a tree. Uncomfortable and real.' }
  ],
  when: 'April to October. June or July for the pandan fights, which have a set date in the village calendar.',
  stay: 'Two hours at Tenganan.',
  move: 'Tenganan is ninety minutes east of Ubud near Candidasa. Trunyan is reached by boat across Lake Batur.',
  eat: 'Candidasa nearby, or Sidemen, which is the better base for east Bali.'
},

'MAL-ternate': {
  intro: [
    'Ternate and Tidore are two small volcanic islands off the west coast of Halmahera in north Maluku, and for two centuries they were the only source of cloves in the world. Two rival sultanates on islands eleven kilometres apart controlled a commodity that Europe would pay almost anything for, which is why the Portuguese, Spanish and Dutch all built forts here and fought over them.',
    'Ternate is essentially one volcano, Gamalama, seventeen hundred metres, with a ring road round the bottom and the town on the eastern shore. There are four or five European forts, Fort Oranje being the largest and the Dutch headquarters in the east before Batavia, and the Sultan’s palace with a collection including a crown said to have hair that grows.',
    'Tidore, a forty-minute boat ride, is quieter, less developed and arguably better: a second volcano, a sultanate that was Ternate’s permanent rival and sided with Spain, Spanish fort ruins, and a road round the island with clove and nutmeg smallholdings. Alfred Russel Wallace was on Ternate in 1858 when he wrote the letter to Darwin setting out natural selection, which is the other thing these islands are known for.'
  ],
  see: [
    { n: 'Fort Oranje',
      d: 'The Dutch East India Company headquarters in the east before Batavia, in the middle of Ternate town.' },
    { n: 'The Sultan’s palace',
      d: 'With the regalia and a crown the keepers say has hair that grows and must be cut.' },
    { n: 'Tidore',
      d: 'Forty minutes by boat, quieter, with Spanish fort ruins and clove smallholdings on a ring road.' },
    { n: 'Gamalama',
      d: 'Seventeen hundred metres, climbable in a long day, and active, with a crater at the top.' },
    { n: 'The Wallace connection',
      d: 'He was on Ternate in 1858 when he wrote to Darwin setting out natural selection. The house site is marked.' },
    { n: 'The clove and nutmeg groves',
      d: 'Still worked on both islands, and growers will show the drying.' }
  ],
  when: 'September to April, the dry season here, which is the reverse of Java.',
  stay: 'Three nights for both islands.',
  move: 'Fly to Ternate from Manado, Makassar or Jakarta. Boats to Tidore run constantly.',
  eat: 'Fish, and the Maluku staple of sago, and the clove-scented coffee that both islands serve.'
},

'PAP-asmat': {
  intro: [
    'The Asmat live in the swamp forest of southern Papua, an area of mangrove, nipa and sago swamp the size of Belgium with no roads at all, and they are known worldwide for their woodcarving: ancestor poles, shields, canoe prows and figures, carved from ironwood and mangrove with motifs that encode clan and lineage.',
    'The carving came out of a headhunting and ritual complex in which the carved pole, the bisj, was made to commemorate a death and to direct the obligation to avenge it. Those practices ended in the mid-twentieth century under missionary and government pressure, but the carving continued and has become the region’s main source of outside income. Asmat work is in museums from New York to Rotterdam.',
    'Visiting means Agats, a town built on boardwalks above the mud because there is no dry ground, and then days by longboat up rivers to villages. It is expensive, slow and dependent on tides and fuel. The Asmat Museum of Culture and Progress in Agats is good, the annual carving festival in October brings carvers in from across the region, and the practical reality is that almost nobody does this trip without a lot of planning and a permit.'
  ],
  see: [
    { n: 'The Asmat Museum, Agats',
      d: 'In the town, with bisj poles, shields and figures, and an honest account of the ritual they came from.' },
    { n: 'The October carving festival',
      d: 'Carvers come in from villages across the region to compete, which is the one time to see the range of work.' },
    { n: 'Agats itself',
      d: 'A town built entirely on boardwalks above the mud, because there is no dry ground anywhere.' },
    { n: 'A village by longboat',
      d: 'Days up the rivers, dependent on tide and fuel, which is the only way to reach anywhere outside Agats.' },
    { n: 'The bisj poles',
      d: 'Ancestor poles carved to commemorate a death, which is the form Asmat work is best known for.' },
    { n: 'Sago',
      d: 'The staple, processed from the palm pith, and the thing the whole swamp economy is built on.' }
  ],
  when: 'May to September is marginally drier. This is swamp forest and it rains in most months.',
  stay: 'A week minimum, and more if you want villages.',
  move: 'Fly to Timika then to Ewer for Agats. A permit, a guide and a chartered longboat. Expensive and slow.',
  eat: 'Sago, fish and whatever is available. Agats has a handful of places.'
},

'ACE-gayo': {
  intro: [
    'The Gayo highlands are a plateau at around twelve hundred metres in central Aceh around the town of Takengon and Lake Laut Tawar, and they produce what is generally regarded as the best coffee in Indonesia. Gayo arabica is grown by around eighty thousand smallholders, much of it certified organic and fair trade, and it is exported largely to Europe and the United States.',
    'The coffee is the reason to come. Wet-hulled processing, which is specific to Sumatra and which gives the cup its characteristic heavy body and low acidity, is done at village level, and you can watch the whole sequence from picking through pulping and drying on patios to the hulling. Several cooperatives take visitors and a few have cupping rooms.',
    'The Gayo are a distinct people with their own language, and the lake is the centre of their country: twenty-six kilometres long in a basin with the plateau around it, with a fish endemic to it, the depik, which runs in the shallows at certain times and is a local delicacy. There are caves in the limestone around the lake, including one with a story about a woman and a dog, and the whole district sees almost no foreign visitors at all.'
  ],
  see: [
    { n: 'A coffee cooperative',
      d: 'Picking, wet-hulled processing, patio drying and hulling, all at village level. Several have cupping rooms.' },
    { n: 'Lake Laut Tawar',
      d: 'Twenty-six kilometres long in a basin at twelve hundred metres, with a road round much of it.' },
    { n: 'The depik',
      d: 'A fish endemic to the lake that runs in the shallows seasonally, and is the local delicacy.' },
    { n: 'Pantan Terong',
      d: 'A viewpoint above Takengon with the whole lake and the plateau, reached by a short steep road.' },
    { n: 'Loyang Koro',
      d: 'A limestone cave by the lake with a Gayo legend attached, and a walk through it.' },
    { n: 'The Gayo language and music',
      d: 'Distinct from Acehnese, with the didong, a sung poetic contest between village groups.' }
  ],
  when: 'Any month. Harvest runs roughly October to February, which is the best time to see processing.',
  stay: 'Two nights at Takengon.',
  move: 'Eight hours from Banda Aceh or seven from Medan by road. No alcohol; Aceh is under sharia law.',
  eat: 'The coffee, obviously, and Gayo food which includes masam jing, a sour fish soup.'
},

'KAL-mahakam': {
  intro: [
    'The Mahakam is the great river of east Kalimantan, about nine hundred and eighty kilometres from the interior to the Makassar Strait, and travelling up it by boat is one of the classic Indonesian journeys. The lower river is wide, brown and busy with coal barges; the middle river passes through lakes and swamp forest; the upper river reaches Dayak country where the villages are longhouses.',
    'The way to do it is on a public longboat or a chartered one from Samarinda, upstream over several days with stops. The lakes at Semayang and Jempang hold the Irrawaddy dolphin, locally pesut, a freshwater population now down to perhaps eighty animals and critically endangered, and seeing one is a matter of luck and patience.',
    'The Dayak villages in the middle and upper river have lamin, communal longhouses raised on posts with carved and painted facades and ironwood poles outside, and several still function as community buildings rather than museums. Tanjung Isuy and Mancong are the usual stops. Older women in some villages have the elongated earlobes that were a mark of beauty, a practice that stopped a generation ago. The coal and palm oil industries are visible the whole way up and are changing the river fast.'
  ],
  see: [
    { n: 'A longboat upstream',
      d: 'Several days from Samarinda with stops, which is the journey rather than a transfer.' },
    { n: 'The pesut',
      d: 'Irrawaddy dolphins in the lakes, down to perhaps eighty animals. Luck and patience, with local boatmen.' },
    { n: 'Mancong longhouse',
      d: 'A lamin on ironwood posts with a carved facade, reached from Tanjung Isuy, and still a community building.' },
    { n: 'The lakes',
      d: 'Semayang and Jempang, shallow swamp lakes off the middle river, with proboscis monkeys in the fringing forest.' },
    { n: 'The elongated earlobes',
      d: 'On older Dayak women in some villages, from a practice that ended a generation ago.' },
    { n: 'The coal barges',
      d: 'Going downstream constantly, which is what the river mostly is now and is part of seeing it honestly.' }
  ],
  when: 'May to September is marginally drier. The river is navigable all year but levels vary a lot.',
  stay: 'Five days for the middle river, longer for the upper.',
  move: 'Fly to Balikpapan, then road to Samarinda, then by boat. Public longboats or a charter with a guide.',
  eat: 'Aboard and in the villages. River fish, rice and whatever the stops provide.'
},

'SSW-pinisi': {
  intro: [
    'The phinisi yards at Tanah Beru and Ara on the south coast of Sulawesi are where Indonesia’s wooden cargo schooners are built, and they have been for several centuries. The boats are laid up in the open on the sand, with no plans, no moulds and no drawings: the shape is held by the master builder and worked out plank by plank.',
    'The technique is the interesting part. The hull is built shell-first, with the planks fastened to each other with wooden dowels before any frames go in, which is the opposite of European practice and is one of the oldest boatbuilding methods still in commercial use. Ironwood and teak are used, the planks are shaped with an adze, and a large vessel takes a year or more.',
    'They are still working boats. Phinisi carry timber, cement and general cargo around the archipelago, and in recent decades a parallel industry has grown building luxury liveaboards for the dive and charter trade on the same hull form, which is now the main business. The launching of a large hull involves the whole village, rollers and ropes, and happens on a tide. The yards are open and nobody minds visitors; the craftsmen will explain what they are doing.'
  ],
  see: [
    { n: 'The yards at Tanah Beru',
      d: 'Hulls laid up in the open on the sand with no plans, shaped plank by plank. Walk in; nobody minds.' },
    { n: 'The shell-first method',
      d: 'Planks dowelled to each other before any frames go in, which is the reverse of European practice.' },
    { n: 'The adze work',
      d: 'Planks shaped by hand from ironwood and teak, which is how the whole hull is fitted.' },
    { n: 'Ara',
      d: 'The second village, fifteen minutes away, smaller and traditionally the source of the best master builders.' },
    { n: 'A launching',
      d: 'On a tide, with rollers, ropes and the whole village. If one is happening, change your plans and watch.' },
    { n: 'The liveaboard trade',
      d: 'Luxury charter boats now built on the same hull form, which is what keeps the yards busy.' }
  ],
  when: 'April to October. Work goes on all year but the coast is wet from December to March.',
  stay: 'Two hours, within a stay at Bira.',
  move: 'Fifteen minutes from Bira, four to five hours from Makassar. A car or a scooter.',
  eat: 'Bira for grilled fish, or Bulukumba on the road back.'
},

'FLO-cancar': {
  intro: [
    'The spider-web fields at Cancar, near Ruteng in central Flores, are rice fields laid out as radial segments from a central point, which from above look exactly like a web. There is nothing decorative about it: the pattern is a land tenure system.',
    'The system is called lingko. Land is held communally by a clan and allocated by the elders in wedge-shaped plots radiating from a central post, the teno, with the width of each wedge at the outer edge proportional to the recipient’s standing and need. A family with more mouths or more status gets a wider segment. The plots are reallocated over time, which means the geometry is a social document that is redrawn.',
    'You see it from a hill above the fields, reached by a short steep walk, and the usual arrangement is that a local family charges a small fee and shows you up. Several of the best examples are within a few kilometres of each other at Cancar and Golo Cador. It works best in the growing season when the different wedges are at different stages and the colours separate out. Ruteng itself is a cool highland town at eleven hundred metres with a Manggarai market.'
  ],
  see: [
    { n: 'The viewpoint above Cancar',
      d: 'A short steep walk up with a local family, with two or three webs visible at once.' },
    { n: 'The lingko system',
      d: 'Wedges allocated from a central post by width according to standing and need, and reallocated over time.' },
    { n: 'The teno',
      d: 'The central post from which the wedges radiate, which is the ritual and legal centre of the field.' },
    { n: 'The growing season',
      d: 'When the wedges are at different stages and the colours separate. Out of season it is one brown field.' },
    { n: 'Ruteng market',
      d: 'A Manggarai highland market at eleven hundred metres, with produce and the local coffee.' },
    { n: 'Wae Rebo',
      d: 'Three hours south, a Manggarai village of conical thatched houses reached by a three-hour walk up.' }
  ],
  when: 'April to November. The wedges show best in the growing season; ask locally when that is.',
  stay: 'An hour and a half.',
  move: 'Fifteen minutes west of Ruteng, which is four hours from Labuan Bajo on the Trans-Flores road.',
  eat: 'Ruteng, which has simple places and good coffee from the surrounding slopes.'
},

'BLI-bali-rice-ritual': {
  intro: [
    'Subak is the Balinese irrigation system and it is the reason the island’s rice landscape looks the way it does. It is a cooperative institution, documented from the ninth century, in which the farmers sharing a single water source form a council, allocate water by an agreed schedule, maintain the channels collectively, and settle disputes through a water temple rather than through a secular authority.',
    'The religious and the practical are not separable. Each subak has its own temple, the schedule of planting and water allocation is set by the temple calendar, and the obligation to take only your allocation is a ritual one. Anthropologists who modelled the system in the 1980s found that the temple-coordinated schedules produced better yields and better pest control than the centrally planned alternative the government had tried to impose in the Green Revolution, which the government then partly reversed.',
    'The UNESCO listing of 2012 covers five sites that together show the whole hierarchy: Pura Ulun Danu Batur at the top, the Batur caldera lake, the Pakerisan watershed with Tirta Empul and Gunung Kawi, the Jatiluwih terraces, and the royal water temple of Taman Ayun. Seeing two or three of them in sequence is what makes the system legible rather than just picturesque.'
  ],
  see: [
    { n: 'Jatiluwih',
      d: 'Six hundred hectares of terraces with the subak channels visible, and walking routes through them.' },
    { n: 'Pura Ulun Danu Batur',
      d: 'The temple at the top of the whole hierarchy, above the caldera, which allocates water for a large part of Bali.' },
    { n: 'Tirta Empul and Gunung Kawi',
      d: 'In the Pakerisan watershed, where the eleventh-century rock-cut shrines and the spring temple are.' },
    { n: 'Taman Ayun',
      d: 'The royal water temple at Mengwi, in a moat, which was the state temple of the Mengwi kingdom.' },
    { n: 'A subak temple',
      d: 'Small, in the fields, one per council. You will walk past dozens without noticing unless you look.' },
    { n: 'The Green Revolution story',
      d: 'Central planning displaced the temple schedules, yields fell, and the system was partly restored. Worth reading up on.' }
  ],
  when: 'April to October. The terraces look entirely different depending on where in the planting cycle they are.',
  stay: 'A day to see two or three of the listed sites in sequence.',
  move: 'The five sites are spread across central Bali. A driver for a day, or two days at a slower pace.',
  eat: 'Warungs at Jatiluwih and Batur, and the local red rice at Jatiluwih, which is grown and milled there.'
},

'JKT-thousand-islands': {
  intro: [
    'The Thousand Islands, Kepulauan Seribu, are an archipelago of about a hundred and ten islands in the Java Sea directly north of Jakarta, and they are the city’s weekend escape. Eleven are inhabited, a handful are resorts, several are national park, and the nearest are an hour by fast boat from Ancol.',
    'The honest position on the water is that the inner islands suffer from Jakarta Bay: the runoff from thirteen rivers and a metropolitan area of thirty million means the water near the city is poor and the coral is in bad condition. The further out you go the better it gets, and the national park islands in the north, Pulau Sepa, Pulau Pantara and the Peniki group, have water that is genuinely clear.',
    'Pulau Onrust has the best history: a Dutch East India Company shipyard and quarantine station from the seventeenth century, with the ruins of a fort, a hospital and a cemetery, and the station through which Hajj pilgrims passed. Pulau Bidadari has a Dutch watchtower. Pramuka is the administrative centre with a turtle hatchery. For snorkelling and diving, go to the far islands and accept the journey.'
  ],
  see: [
    { n: 'Pulau Onrust',
      d: 'A seventeenth-century VOC shipyard and quarantine station, with fort ruins, a hospital and a cemetery.' },
    { n: 'The far islands',
      d: 'Sepa, Pantara and the northern national park group, where the water is actually clear. Three hours out.' },
    { n: 'Pulau Pramuka',
      d: 'The administrative centre, with a turtle hatchery and the park office, and a public ferry service.' },
    { n: 'Pulau Bidadari',
      d: 'A Dutch watchtower and a day resort, closest to the city and the most popular weekend trip.' },
    { n: 'Snorkelling',
      d: 'Only worth it on the outer islands. The inner water is affected by Jakarta Bay and the coral shows it.' },
    { n: 'Going on a weekday',
      d: 'The weekend boats from Ancol and Muara Angke are packed with Jakarta day trippers.' }
  ],
  when: 'April to October. Crossings are rough and sometimes cancelled from December to February.',
  stay: 'A night on an outer island, or a day trip to the near ones.',
  move: 'Fast boats from Ancol or public ferries from Muara Angke. One to three hours depending on the island.',
  eat: 'At the island accommodation, or grilled fish from the warungs on Pramuka.'
},

'NSW-togean': {
  intro: [
    'The Togean Islands sit in the Gulf of Tomini in the middle of Sulawesi, and they are one of the few places in the world where you can find fringing reef, barrier reef and atoll reef within a few kilometres, which is the reason they were made a national park. The gulf is almost enclosed, so there is no swell and the water is flat.',
    'Getting there is the whole story. There is no airport on the islands. The approach is a flight to Palu, Gorontalo or Ampana, then a ferry of several hours, and the schedules are unreliable, so anybody going should build in spare days at both ends. That difficulty is why the reefs are in the condition they are and why the islands have stayed low-key.',
    'What is there is simple accommodation on beaches, mostly wooden bungalows run by families or small operators with no mains electricity, and diving and snorkelling off the reef. There is a stingless jellyfish lake on one island, a bomber wreck from 1945 in shallow water, and Bajau sea-nomad villages built entirely on stilts over the water. The Bajau have historically lived on boats and a good many still spend most of their lives on the water.'
  ],
  see: [
    { n: 'The three reef types',
      d: 'Fringing, barrier and atoll within a few kilometres, which is why the park exists.' },
    { n: 'The jellyfish lake',
      d: 'On Kadidiri or Mariona depending on who you ask, with stingless jellyfish you swim among.' },
    { n: 'The B-24 wreck',
      d: 'An American bomber that came down in 1945, lying in about twenty metres and largely intact.' },
    { n: 'A Bajau village',
      d: 'Built entirely on stilts over the water, with people who have historically lived on boats.' },
    { n: 'Snorkelling off the bungalows',
      d: 'Flat water with no swell because the gulf is enclosed, and reef within swimming distance at most places.' },
    { n: 'The journey',
      d: 'Flights to Ampana, Gorontalo or Palu then a ferry of several hours, unreliably scheduled. Build in spare days.' }
  ],
  when: 'March to October. The ferries are least reliable from December to February.',
  stay: 'A week, with spare days for the ferries.',
  move: 'Fly to Ampana, Gorontalo or Palu, then a ferry. Accommodation arranges the last boat leg.',
  eat: 'At the bungalows, which is fish, rice and vegetables three times a day.'
},

'ACE-tsunami-museum': {
  intro: [
    'The Aceh Tsunami Museum in Banda Aceh was designed by Ridwan Kamil, later the governor of West Java, and opened in 2009. It is both a memorial and an education centre, and the building is doing the work rather than just housing it.',
    'You enter through the Space of Sorrow, a narrow dark corridor twenty metres long with water running down both walls and a recording of prayer, which is designed to produce the sensation of being in the wave. From there you come out into the Space of Confusion, a cylinder lit from a single opening high above with the names of the dead inscribed up the walls, and then a bridge over a pool with the flags of the countries that sent aid.',
    'The permanent displays cover the earthquake and the wave with photographs, survivor accounts, recovered objects and a simulation room, and the account is direct: over one hundred and sixty thousand dead in Aceh, sixty thousand in Banda Aceh alone, whole districts erased. The building is also raised on columns as an evacuation structure, which is a functional rather than symbolic feature. It is the best museum in Sumatra and it is free or close to it.'
  ],
  see: [
    { n: 'The Space of Sorrow',
      d: 'A twenty-metre dark corridor with water on both walls and a recording of prayer. The entrance, and the point.' },
    { n: 'The Space of Confusion',
      d: 'A cylinder lit from a single high opening with the names of the dead up the walls.' },
    { n: 'The survivor accounts',
      d: 'Recorded testimony, which is the part of the museum that most visitors spend longest with.' },
    { n: 'The recovered objects',
      d: 'Everyday things pulled out of the debris, which do more than any photograph.' },
    { n: 'The building as refuge',
      d: 'Raised on columns as an evacuation structure, which is functional rather than symbolic.' },
    { n: 'The stranded vessels',
      d: 'The PLTD Apung power barge and the Lampulo boat on a roof, both within twenty minutes, both kept as memorials.' }
  ],
  when: 'Any month. Closed Fridays for midday prayers. Modest dress; Aceh is under sharia law.',
  stay: 'Two hours.',
  move: 'In central Banda Aceh, a short walk from the Baiturrahman mosque.',
  eat: 'Acehnese curry or mie Aceh nearby, and sanger coffee. No alcohol in the province.'
},

'BLI-tirta-empul': {
  intro: [
    'Tirta Empul is a water temple at Tampaksiring, half an hour north of Ubud, founded in 962, and it is built around a spring that feeds a long rectangular bathing pool with thirty spouts along one side. People stand in the pool in line and pass under each spout in order, which is a purification ritual called melukat, and it is done by Balinese Hindus rather than performed for visitors.',
    'The order matters. You work from the left, under each spout in turn, ducking your head fully under each one, and you skip two near the end which are reserved for funeral rites. Visitors may take part and many do, which requires a sarong for the water, a change of clothes, and some care about not getting in the way of people who are there to pray.',
    'The spring itself rises in a walled enclosure at the back of the temple, which is the holiest part and is not entered. On the hill directly above the temple is a presidential palace built by Sukarno in the 1950s on the site of a Dutch rest house, which looks down into the temple compound and which locals have views about. Gunung Kawi, a group of eleventh-century rock-cut royal shrines in a gorge, is ten minutes away and is the better site of the two.'
  ],
  see: [
    { n: 'The bathing pool',
      d: 'Thirty spouts along one side, passed under in order from the left. A purification ritual, not a display.' },
    { n: 'Taking part',
      d: 'Visitors may. Bring a sarong for the water and a change of clothes, and keep out of the way of worshippers.' },
    { n: 'The spring enclosure',
      d: 'Where the water rises, at the back, which is the holiest part and is not entered.' },
    { n: 'Gunung Kawi',
      d: 'Ten minutes away. Eleventh-century royal shrines cut into a gorge wall, down three hundred steps, and better.' },
    { n: 'The presidential palace',
      d: 'Built by Sukarno on the hill overlooking the temple, which locals have opinions about.' },
    { n: 'The koi pond',
      d: 'In the outer court, which is where most visitors who are not bathing spend their time.' }
  ],
  when: 'Any month. Early morning, both for the light and because the pool fills with visitors from about ten.',
  stay: 'Ninety minutes, two hours if you bathe.',
  move: 'Half an hour north of Ubud at Tampaksiring. Sarong and sash required; a separate one for the water.',
  eat: 'Warungs on the road outside, or back to Ubud.'
},

'LBK-tiu-kelep': {
  intro: [
    'Tiu Kelep and Sendang Gile are two waterfalls in the forest above Senaru on the northern slopes of Rinjani, and they are the standard rest day for anyone who has just come off the mountain or is about to go up it. Sendang Gile is the lower one, about thirty metres, reached down a few hundred steps in fifteen minutes.',
    'Tiu Kelep is the one worth the effort. It is another forty-five minutes up a path through forest and across the river two or three times, with a section along an old Dutch irrigation aqueduct, and the fall itself drops about forty-five metres into a wide pool you can swim in. The spray comes back at you hard enough that the whole basin is in mist.',
    'The local tradition is that swimming here makes you a year younger per circuit of the pool, which guides mention. A guide is effectively compulsory and is sold at the gate; the path is not technical but the river crossings move with the water level and the aqueduct section is slippery. Rinjani’s Senaru trailhead is five minutes away, and the village has the traditional Sasak hamlet of Senaru Kuno at the top of it.'
  ],
  see: [
    { n: 'Tiu Kelep',
      d: 'Forty-five metres into a wide pool you can swim in, with the whole basin in spray. Forty-five minutes up.' },
    { n: 'Sendang Gile',
      d: 'The lower fall, thirty metres, fifteen minutes down a few hundred steps, and where most people stop.' },
    { n: 'The Dutch aqueduct',
      d: 'A section of old irrigation channel the path runs along, slippery and narrow, on the way up.' },
    { n: 'Swimming in the pool',
      d: 'Cold, deep and in constant spray. The local tradition is a year younger per circuit.' },
    { n: 'Senaru Kuno',
      d: 'A traditional Sasak hamlet at the top of the village, with thatched houses and a rice barn.' },
    { n: 'The Rinjani trailhead',
      d: 'Five minutes away, which is why most people are in Senaru at all.' }
  ],
  when: 'April to December. The river crossings are dangerous after heavy rain and the path closes.',
  stay: 'Three hours for both.',
  move: 'At Senaru, two hours from Mataram or ninety minutes from the Gili ferry at Bangsal. A guide at the gate.',
  eat: 'Guesthouse food in Senaru, which is simple, and Lombok ayam taliwang if you ask.'
},

'NSU-tomok': {
  intro: [
    'Tomok and Ambarita are two villages on the eastern side of Samosir in Lake Toba, and between them they hold the Batak sites that everybody visits. Tomok is where the ferry from Parapat lands and has the stone sarcophagi; Ambarita, ten kilometres north, has the stone chairs.',
    'The Tomok sarcophagi are carved from single blocks with a face at one end, a sculptural type specific to the Toba Batak, and the main one is the tomb of King Sidabutar with a lizard carved along it and a smaller figure said to be a Javanese woman he loved. It is reached through a long double row of souvenir stalls, which is the price of admission.',
    'Ambarita has a walled compound containing a circle of stone chairs and a stone table, which the guides will tell you was a court where offenders were tried, and a second set a few metres away where the condemned were executed and, in the version told to every visitor, eaten. The historical basis for the cannibalism is contested and the guides do not hedge. What is not in doubt is that these are genuine village council spaces of some antiquity, in a compound still owned by the Siallagan clan.'
  ],
  see: [
    { n: 'The Sidabutar sarcophagi',
      d: 'Carved from single stone blocks with faces, at Tomok, through a long row of stalls.' },
    { n: 'The Ambarita stone chairs',
      d: 'A circle of stone seats and a table in a walled compound, presented as a court, still clan-owned.' },
    { n: 'The execution stones',
      d: 'A second set a few metres away, with a story about cannibalism the guides tell without hedging.' },
    { n: 'The traditional houses',
      d: 'Several original Batak houses with saddleback roofs and carved gables in both villages.' },
    { n: 'The sigale-gale',
      d: 'A wooden puppet danced at funerals, demonstrated at Tomok for a fee, which is a real tradition behind the show.' },
    { n: 'Walking between the two',
      d: 'Ten kilometres along the shore road, flat and quiet, with lake views the whole way.' }
  ],
  when: 'May to September is drier. The lake is cool all year because of the altitude.',
  stay: 'Half a day for both.',
  move: 'Tomok is the ferry landing from Parapat. Ambarita is ten kilometres north, by motorbike or bemo.',
  eat: 'Tuk Tuk, between the two, which has the guesthouses and the restaurants, and Batak arsik.'
},

'EJV-trowulan': {
  intro: [
    'Trowulan is the site of the capital of Majapahit, the Hindu-Buddhist empire that from the late thirteenth to the early sixteenth century controlled or claimed tribute from most of what is now Indonesia along with parts of Malaysia, Singapore and the southern Philippines. It was the largest state the archipelago produced before the colonial period and the Indonesian republic traces a direct symbolic lineage to it.',
    'What is on the ground is spread over about a hundred square kilometres of sugar cane and villages, and it takes a car and most of a day: brick gateways, bathing pools, temple bases, a reservoir and the remains of a city plan laid out on a grid with canals. Candi Bajang Ratu is a tall brick gate, Candi Tikus is a stepped bathing pool excavated from under a mound in 1914 after a local reported a plague of rats, and Candi Brahu is a large brick temple base.',
    'The Trowulan Museum holds the finds and is the thing to do first, because without it the scattered brick structures are hard to make sense of. It has terracotta figures, including heads that are startlingly individual, architectural fragments, and a model of the city plan. The site has never been fully excavated and much of it is under modern settlement, which is a live preservation argument.'
  ],
  see: [
    { n: 'The Trowulan Museum',
      d: 'The finds, the terracotta heads and a model of the city plan. Do this first or the rest will not make sense.' },
    { n: 'Candi Bajang Ratu',
      d: 'A tall brick gateway, one of the most complete Majapahit structures standing.' },
    { n: 'Candi Tikus',
      d: 'A stepped brick bathing pool, excavated from under a mound in 1914 after a report of rats.' },
    { n: 'Candi Brahu',
      d: 'A large brick temple base in open ground, and the biggest single structure on the site.' },
    { n: 'The Segaran reservoir',
      d: 'Six and a half hectares of brick-lined water tank, which gives the scale of the city’s engineering.' },
    { n: 'The terracotta heads',
      d: 'In the museum, individual enough to look like portraits, which is unusual for the period.' }
  ],
  when: 'May to September. The sites are scattered across open cane fields with no shade.',
  stay: 'A full day.',
  move: 'An hour from Surabaya or ninety minutes from Malang. A car; the sites are several kilometres apart.',
  eat: 'Warungs in Trowulan village. Mojokerto nearby has more choice.'
},

'NSU-tuk-tuk': {
  intro: [
    'Tuk Tuk is a peninsula on the eastern side of Samosir island in Lake Toba, and it is where essentially all the accommodation on the island is: a loop road a few kilometres long with guesthouses, restaurants and bars along it, most of them with gardens running down to the water and jetties you can swim off.',
    'It has been a travellers’ stop since the 1970s and it has the character of one: cheap, unhurried, and considerably quieter than it was before Sumatra’s overland route fell out of fashion. Several of the guesthouses are in Batak-style buildings with carved gables, and the gardens are the main attraction after the lake itself.',
    'The lake is clean, cool and five hundred metres deep, and swimming in it is the chief activity. Beyond that, you rent a motorbike and go round the island: the Batak sites at Tomok and Ambarita are within twenty minutes, the highland plateau in the middle of the island at twelve hundred metres is an hour, and the perimeter road is quiet enough to be a pleasure. The ferry from Parapat takes an hour and drops at several jetties round the peninsula.'
  ],
  see: [
    { n: 'Swimming off a jetty',
      d: 'Cool, clean, five-hundred-metre-deep lake water. The simplest and best thing to do here.' },
    { n: 'The guesthouse gardens',
      d: 'Running down to the water, several in Batak-style buildings with carved gables, and the reason people stay for a week.' },
    { n: 'Renting a motorbike',
      d: 'The island loop is a hundred kilometres and the perimeter road is nearly empty.' },
    { n: 'Tomok and Ambarita',
      d: 'Twenty minutes away, with the stone sarcophagi and the stone chairs.' },
    { n: 'The highland plateau',
      d: 'An hour up into the middle of the island at twelve hundred metres, with pine, grazing and almost nobody.' },
    { n: 'Batak music',
      d: 'Several bars have live music and the guitar and vocal tradition here is a real one, not a tourist act.' }
  ],
  when: 'May to September is drier. The lake is cool all year at nine hundred metres.',
  stay: 'Three nights, and people routinely stay a week.',
  move: 'Ferry from Parapat, an hour, several a day, stopping at jetties round the peninsula. Silangit airport is two hours from Parapat.',
  eat: 'Guesthouse kitchens, and Batak food including pork, which is unusual in Indonesia. Arsik and saksang.'
},

'PAP-wamena': {
  intro: [
    'Wamena is the town in the middle of the Baliem Valley, the only sizeable settlement in the Papuan highlands, and it exists because of an airstrip. There is no road to the coast: everything in the town, including every vehicle and every litre of fuel, arrived by air, which is why prices are several times those in Jayapura.',
    'It is the base for everything in the valley. The travel permit for the highlands is issued at the police station here, guides and porters are hired here, and the trekking routes into the side valleys start from the roads out of town. The market is the thing to see in the town itself: Dani people in from the surrounding villages selling sweet potato, pig, tobacco and string bags, with some older men still wearing only the horim gourd.',
    'Two things to be clear about. Photography in the market and the villages is a transaction and asking first is not optional. And the security situation in the Papuan highlands varies, with periods of real tension, so the position should be checked before booking flights and visitors should take local advice seriously. Wamena itself is at sixteen hundred metres, cool, and rains most afternoons.'
  ],
  see: [
    { n: 'The market',
      d: 'Dani people in from the villages with sweet potato, pig and tobacco. Ask before photographing anybody.' },
    { n: 'The permit',
      d: 'The surat keterangan jalan, issued at the police station, required for the valley and checked.' },
    { n: 'Arranging a trek',
      d: 'Guides and porters are hired in the town, and the side valley routes start from the roads out.' },
    { n: 'The airstrip economy',
      d: 'Everything in the town arrived by air, including the vehicles. It explains the prices and the whole place.' },
    { n: 'The Baliem Valley Festival',
      d: 'In August, with mock battles and pig feasts, staged, and the reason some of the skills survive.' },
    { n: 'The string bags',
      d: 'Noken, knotted from bark fibre and carried on the head, which are on the UNESCO intangible heritage list.' }
  ],
  when: 'May to September is drier. It rains most afternoons in any month at sixteen hundred metres.',
  stay: 'Two nights either side of a trek.',
  move: 'Fly from Jayapura. There is no road to the coast. Check the security position before booking.',
  eat: 'A handful of simple places in the town. Prices are high because everything is flown in.'
},

'LPG-way-kambas': {
  intro: [
    'Way Kambas is a national park of about thirteen hundred square kilometres in Lampung at the southern tip of Sumatra, mostly lowland swamp forest and grassland, and it is one of the two or three most important sites for Sumatran elephants and the main centre for Sumatran rhino conservation.',
    'The Sumatran Rhino Sanctuary here holds a small number of animals in large forest enclosures as part of a captive breeding programme, and it is the only place where Sumatran rhinos have been bred successfully in recent decades. There are perhaps fewer than fifty of the species left in the world. The sanctuary is not a zoo and access is limited and arranged in advance, but it can be visited.',
    'The Elephant Conservation Centre is the more accessible part: around sixty elephants, several trained for forest patrol work against poaching and crop raiding, with a visitor programme. The park also has a boat trip up the Way Kanan river at dawn for birds and the occasional elephant on the bank, good birding with over four hundred species including the white-winged duck, and tigers that are present and will not be seen.'
  ],
  see: [
    { n: 'The Elephant Conservation Centre',
      d: 'Around sixty animals, several trained for anti-poaching patrol work, with a visitor programme.' },
    { n: 'The Sumatran Rhino Sanctuary',
      d: 'The only place the species has bred in recent decades. Access is limited and arranged in advance.' },
    { n: 'The Way Kanan river trip',
      d: 'By boat at dawn for birds, otters and the occasional elephant on the bank.' },
    { n: 'The birding',
      d: 'Over four hundred species, including the white-winged duck, which is one of the rarest in Asia.' },
    { n: 'The grassland',
      d: 'Open areas where wild elephants come out at dusk, watched from a tower.' },
    { n: 'The numbers',
      d: 'Fewer than fifty Sumatran rhinos left in the world. The park is honest about what that means.' }
  ],
  when: 'May to September. The swamp forest is wet and the tracks difficult in the rainy season.',
  stay: 'Two nights.',
  move: 'Three hours from Bandar Lampung, or five from Jakarta via the Bakauheni ferry. A car and a park guide.',
  eat: 'Simple guesthouse food at the park gate. Lampung coffee and pepper are both local products.'
},

'MAL-ambon': {
  intro: [
    'Ambon is the capital of Maluku, a city of about three hundred and fifty thousand on a deep bay, and it was the centre of the Dutch spice administration in the east. It is the air hub for the whole province and almost everyone going to the Bandas, Seram or the smaller islands passes through.',
    'The city has a difficult recent history that is relevant to understanding it. Between 1999 and 2002 Ambon was the centre of communal violence between Christian and Muslim communities in which several thousand people died and a large part of the city was destroyed. The peace has held since 2002 and the city has rebuilt, but the neighbourhoods are still largely segregated and people will talk about it if asked.',
    'What there is to see is mostly around the edges. There is a large Commonwealth war cemetery for those who died in Japanese captivity, two Dutch forts, a provincial museum, and the diving: Ambon Bay is a muck diving site of real quality, with the psychedelic frogfish, found nowhere else, discovered here in 2008. The Pintu Kota rock arch on the south coast and the beaches at Liang and Natsepa are the local escapes.'
  ],
  see: [
    { n: 'The muck diving in Ambon Bay',
      d: 'Black sand sites with the psychedelic frogfish, found nowhere else and described from here in 2008.' },
    { n: 'The Commonwealth war cemetery',
      d: 'For Australian, British and Dutch prisoners who died in Japanese captivity. Large, immaculate and quiet.' },
    { n: 'Pintu Kota',
      d: 'A rock arch on the southern coast with a staircase down to it and good swimming.' },
    { n: 'Fort Victoria',
      d: 'The Dutch administrative fort on the waterfront, partly military and partly open.' },
    { n: 'Natsepa beach',
      d: 'Half an hour east, with the rujak Natsepa, a fruit salad with palm sugar and chilli that the island is known for.' },
    { n: 'The 1999 to 2002 history',
      d: 'Several thousand dead and the city largely destroyed. The peace has held. People will talk about it if asked.' }
  ],
  when: 'September to April, the dry season here, which is the reverse of Java.',
  stay: 'Two nights, or one as a transit.',
  move: 'Fly to Ambon, which is the Maluku hub. Boats and small flights to the Bandas, Seram and the smaller islands.',
  eat: 'Papeda, a sago starch porridge eaten with yellow fish soup, which is the Maluku staple, and rujak Natsepa.'
},

'EJV-baluran': {
  intro: [
    'Baluran is a national park on the northeastern tip of Java, around twenty-five thousand hectares, and it is called the Africa of Java because about forty per cent of it is savannah rather than forest. The reason is rain shadow: Baluran sits behind a volcano in the driest corner of the island, with a long dry season that keeps the grassland open.',
    'The Bekol savannah is the centre of it: several hundred hectares of open grass with acacia and a watchtower, where banteng, the Javan wild cattle, rusa deer, water buffalo and peafowl come out morning and evening. The acacia is itself a problem, an invasive introduced in the 1960s for firebreaks that has spread across the grassland and is being actively cleared.',
    'Beyond Bekol the road runs to Bama beach on the Bali Strait, with mangrove, macaques that are notorious for raiding bags, and snorkelling off the shore. There are leopards in the park and perhaps a handful of dholes, the Asiatic wild dog. The Javan tiger was last recorded here in the 1970s. Baluran is forty minutes from Banyuwangi, which makes it an easy addition to an Ijen trip.'
  ],
  see: [
    { n: 'The Bekol savannah',
      d: 'Several hundred hectares of open grass with a watchtower, and banteng and deer out morning and evening.' },
    { n: 'Banteng',
      d: 'The Javan wild cattle, which is the park’s flagship animal and is genuinely uncommon elsewhere.' },
    { n: 'Bama beach',
      d: 'On the Bali Strait, with mangrove, snorkelling and macaques that will take anything left unattended.' },
    { n: 'The watchtower',
      d: 'At Bekol, which is where the whole savannah is visible and where everyone goes at dusk.' },
    { n: 'The acacia problem',
      d: 'An invasive introduced in the 1960s that has taken the grassland and is being cleared. Visible everywhere.' },
    { n: 'The evening game drive',
      d: 'Along the park road between Bekol and Bama, which is when almost everything is moving.' }
  ],
  when: 'June to October, the dry season, when the savannah is open and the animals concentrate at the waterholes.',
  stay: 'A day, or a night at the Bekol guesthouse.',
  move: 'Forty minutes north of Banyuwangi, two hours from the Bali ferry. A car; the park road is rough in places.',
  eat: 'A warung at Bekol and one at Bama. Banyuwangi for anything better.'
},

'KAL-banjarmasin': {
  intro: [
    'Banjarmasin is a city of about seven hundred thousand in south Kalimantan built on the delta of the Barito and Martapura rivers, largely below sea level, and it is a water city: the older parts are built along canals and the river, houses are on stilts, and a good deal of daily life happens on boats.',
    'The floating markets are what it is known for. Lok Baintan, about an hour upriver, is the real one: women in conical hats paddling jukung canoes, trading fruit, vegetables and cooked food directly between boats, which starts at first light and is finished by eight. Kuin, closer to the city, is smaller and partly commercialised. Both require a boat and a five in the morning start.',
    'The Banjar are the people and they are Muslim and have their own language and a distinctive domestic architecture, the rumah bubungan tinggi with a very steep ridge. Beyond the markets there is a proboscis monkey island in the river, the Sabilal Muhtadin mosque, and the diamond fields at Cempaka an hour south where men dig and pan by hand in pits, which is unsettling to watch and worth seeing.'
  ],
  see: [
    { n: 'Lok Baintan floating market',
      d: 'An hour upriver, trading between canoes from first light and over by eight. The real one.' },
    { n: 'The klotok ride',
      d: 'A small motorboat up the river at five in the morning through the stilt houses, which is half the experience.' },
    { n: 'Kembang island',
      d: 'A river island with long-tailed macaques and a small Chinese temple, twenty minutes from the city.' },
    { n: 'The Cempaka diamond fields',
      d: 'An hour south, where men dig and pan by hand in open pits. Unsettling, and worth seeing.' },
    { n: 'Sabilal Muhtadin mosque',
      d: 'The provincial mosque on the river, large and modern, with a copper dome.' },
    { n: 'The rumah bubungan tinggi',
      d: 'Banjar houses with a very steep ridge, several preserved in the older quarters.' }
  ],
  when: 'May to September is drier. The city floods at high water in the wet season.',
  stay: 'Two nights.',
  move: 'Fly to Banjarmasin. Boats are hired at the riverside for the markets; arrange the night before for a five o’clock start.',
  eat: 'Soto Banjar, a chicken soup with ketupat rice, and the river fish. Both are eaten for breakfast.'
},

'BAN-banten-lama': {
  intro: [
    'Banten Lama is the ruined capital of the Sultanate of Banten, which from the sixteenth century controlled the pepper trade through the Sunda Strait and was for a period the most important port in the archipelago, trading with China, India and Europe before the Dutch took over. It is about ninety kilometres west of Jakarta.',
    'What survives is a scatter of ruins in a fishing village: the Great Mosque of 1566 with a tiered roof and a minaret built, unusually, by a Dutch convert to Islam, the ruins of the Surosowan palace reduced to its foundation walls and bathing pools by the Dutch in 1808, the Speelwijk fort of 1685, and a Chinese temple of the same period still in use a few metres from the fort.',
    'That juxtaposition is the interest here: a mosque, a sultan’s palace, a Dutch fort and a Chinese temple within a few hundred metres, which is a fair physical summary of what a seventeenth-century Southeast Asian trading port actually was. The mosque is a major pilgrimage site and is busy with Indonesian visitors. The site has been excavated and partly restored and a museum holds the finds. It makes a good day from Jakarta combined with the coast.'
  ],
  see: [
    { n: 'The Great Mosque',
      d: '1566, with a tiered roof and a minaret designed by a Dutch convert. A pilgrimage site and busy.' },
    { n: 'Surosowan palace',
      d: 'Foundation walls and bathing pools, razed by the Dutch in 1808, which you walk through freely.' },
    { n: 'Fort Speelwijk',
      d: 'A Dutch fort of 1685 on the shore, with bastions and a cemetery inside the walls.' },
    { n: 'The Chinese temple',
      d: 'Seventeenth century, a few metres from the fort, and still in use. The juxtaposition is the point.' },
    { n: 'The site museum',
      d: 'Small, with the excavation finds, the ceramics from the China trade and a plan of the port.' },
    { n: 'The port geography',
      d: 'Stand on the fort and look at the silted harbour, which is why the city ended up where it is.' }
  ],
  when: 'May to September. The site is flat and open with little shade.',
  stay: 'Three hours.',
  move: 'Two hours west of Jakarta near Serang. A car, or a train to Serang and a local ride.',
  eat: 'Warungs at the mosque, and the sate bandeng, a Banten dish of deboned milkfish stuffed and grilled.'
},

'SSW-bantimurung': {
  intro: [
    'Bantimurung is a national park in the limestone karst at Maros, an hour north of Makassar, and Alfred Russel Wallace spent several months collecting here in 1857 and called it the kingdom of butterflies. He recorded over two hundred and fifty species in the valley and several of the ones he described are named after him.',
    'The butterflies are fewer than they were, because of collecting for the souvenir trade and habitat loss, but the valley still has a good population in the wet months and there is a butterfly park and breeding centre at the entrance. The karst itself is the other half: towers of limestone a hundred and fifty metres high with vertical sides, caves through them, and a river with two waterfalls that Indonesian families swim in.',
    'The caves are worth doing. Leang Pattunuang and Leang Mimpi are open with guides and lamps, with formations and in places a river. Nearby, within the same karst, are the Leang-Leang rock art caves with hand stencils at least forty-five thousand years old, and Rammang-Rammang, where a boat takes you up a river between the towers to a hidden valley of rice fields, which is the best thing in the whole district.'
  ],
  see: [
    { n: 'Rammang-Rammang',
      d: 'A boat up a river between limestone towers to a hidden valley of rice fields. The best thing here.' },
    { n: 'The karst towers',
      d: 'A hundred and fifty metres high with vertical sides, which is one of the largest karst areas in the world.' },
    { n: 'The butterflies',
      d: 'Wallace recorded over two hundred and fifty species here in 1857. Fewer now, and best in the wet months.' },
    { n: 'Leang Pattunuang',
      d: 'A cave with a river through it, entered with a guide and a lamp.' },
    { n: 'Leang-Leang',
      d: 'Rock art caves in the same karst with hand stencils at least forty-five thousand years old.' },
    { n: 'The waterfalls',
      d: 'Two on the river at the park entrance, which is where Indonesian families swim at the weekend.' }
  ],
  when: 'Any month. Butterflies are better in the wet season, swimming and caving better in the dry.',
  stay: 'A full day with Rammang-Rammang and Leang-Leang.',
  move: 'An hour north of Makassar. A car or a driver; the three sites are within twenty minutes of each other.',
  eat: 'Warungs at Rammang-Rammang on the river, and Makassar for coto and konro.'
},

'EJV-banyuwangi': {
  intro: [
    'Banyuwangi is a town of about a hundred thousand at the eastern tip of Java, directly across the strait from Bali, and until about fifteen years ago it was somewhere you passed through to catch the ferry. A deliberate municipal tourism programme since then has turned it into a base in its own right.',
    'It is the gateway to three things within ninety minutes: Kawah Ijen with its blue flames and acid lake, Baluran with its savannah, and Alas Purwo with the G-Land surf and the lowland forest. All three are reachable as day trips from the town, which is why it works as a base.',
    'The town itself has an Osing culture that is distinct from mainstream Javanese, with its own language and a set of dances including the gandrung, which gives the district its nickname, and a Hindu minority with temples. The rice fields and the coffee slopes behind the town are the Ijen approach, and the local dish, sego tempong, is rice with fried fish, vegetables and a chilli sambal violent enough that the name means a slap in the face.'
  ],
  see: [
    { n: 'Kawah Ijen',
      d: 'Ninety minutes up, with the blue flames and the acid lake. A one in the morning start from the town.' },
    { n: 'Baluran',
      d: 'Forty minutes north, the savannah park, with banteng and deer out morning and evening.' },
    { n: 'Alas Purwo',
      d: 'Two hours south, with the G-Land surf, the Sadengan savannah and the last Javan lowland forest.' },
    { n: 'The gandrung',
      d: 'The Osing dance the district is named for, performed at the cultural centre and at village ceremonies.' },
    { n: 'Sego tempong',
      d: 'Rice with fried fish and a sambal violent enough that the name means a slap in the face.' },
    { n: 'The Bali ferry',
      d: 'From Ketapang, half an hour across the strait, running constantly, which is why the town exists.' }
  ],
  when: 'May to September. Ijen and Baluran are both better in the dry season.',
  stay: 'Two nights.',
  move: 'Trains from Surabaya, or the ferry from Bali in thirty minutes. A car or driver for the three parks.',
  eat: 'Sego tempong, and rujak soto, which is a local combination of fruit salad and beef soup that works better than it sounds.'
},

'RIA-bintan': {
  intro: [
    'Bintan is an island in the Riau archipelago an hour by ferry from Singapore, and it has two quite separate characters. The northern coast is a resort zone developed from the 1990s as a joint Indonesian and Singaporean project, with golf courses, hotels and private beaches, and it functions essentially as a weekend annexe of Singapore.',
    'The rest of the island is Indonesian and much more interesting. Tanjung Pinang, the capital, is a working port town with a Chinese quarter, and the Riau archipelago was the seat of the Johor-Riau sultanate, which means there is real Malay history here: Penyengat island, twenty minutes by boat, has a yellow mosque built with egg white in the mortar, the ruins of palaces and the graves of the Riau royal house, and it is the heartland of Malay literary language.',
    'The island also has mangrove rivers with fireflies at night, a shipwreck beach on the east coast, and the Bintan sand dunes, which are a flooded former quarry rather than a natural feature and are photographed heavily. Senggarang across the harbour from Tanjung Pinang is a village built on stilts over the water with Chinese temples, one of them growing out of a banyan tree.'
  ],
  see: [
    { n: 'Penyengat island',
      d: 'Twenty minutes from Tanjung Pinang, with the yellow mosque, palace ruins and the Riau royal graves.' },
    { n: 'Senggarang',
      d: 'A stilt village across the harbour with Chinese temples, one of them growing inside a banyan.' },
    { n: 'The mangrove river at night',
      d: 'Fireflies in the mangroves on the Sebung river, by boat after dark.' },
    { n: 'Tanjung Pinang',
      d: 'A working port town with a Chinese quarter and a market, which is the real island rather than the resort strip.' },
    { n: 'The northern resorts',
      d: 'Golf, private beaches and Singaporean weekenders, which is a different holiday entirely.' },
    { n: 'Trikora beach',
      d: 'On the east coast, with granite boulders, fishing boats and nothing built on it.' }
  ],
  when: 'February to October. The northeast monsoon brings rough seas and rain from November to January.',
  stay: 'Two nights.',
  move: 'Ferries from Singapore to Bandar Bentan Telani for the resorts or Tanjung Pinang for the town. A car on the island.',
  eat: 'Seafood at Tanjung Pinang, and the Riau specialty of otak-otak, grilled fish paste in banana leaf.'
},

'YOG-mendut': {
  intro: [
    'Candi Mendut and Candi Pawon are two small Buddhist temples on the same axis as Borobudur, three kilometres and one and a half kilometres east of it respectively, and the three were almost certainly built as a single processional sequence: pilgrims began at Mendut, passed Pawon, and arrived at Borobudur.',
    'Mendut is the one to see. It is a square temple on a high base, built around 824, and it contains the finest Buddhist sculpture in Indonesia: three stone figures, a three-metre seated Buddha in a European-style sitting posture with his feet down, flanked by two bodhisattvas, all carved in the round and all original and in place. Nothing else in Java is comparable.',
    'The exterior has relief panels including Hariti, a demon who ate children and was converted by the Buddha and became a protector of them, shown surrounded by her own numerous offspring. Pawon is smaller, a single chamber, elaborately carved outside, and empty inside. There is a working Buddhist monastery next to Mendut, and the Waisak procession in May walks from here to Borobudur by torchlight, which is the original route being used again.'
  ],
  see: [
    { n: 'The three statues at Mendut',
      d: 'A three-metre Buddha seated with his feet down, flanked by two bodhisattvas, original and in place.' },
    { n: 'The Hariti relief',
      d: 'On the outside: a demon who ate children, converted by the Buddha, shown among her own many offspring.' },
    { n: 'The axis',
      d: 'Mendut, Pawon and Borobudur on one line, which was a processional sequence and still is at Waisak.' },
    { n: 'Candi Pawon',
      d: 'One and a half kilometres on, small, elaborately carved outside and empty inside.' },
    { n: 'The Waisak procession',
      d: 'In May, walking from Mendut to Borobudur by torchlight on the original route. Ticketed and worth it.' },
    { n: 'The monastery',
      d: 'A working Buddhist monastery beside Mendut, which gives the temple a congregation rather than just visitors.' }
  ],
  when: 'May to September. Mornings. Both are included on some Borobudur tickets and are quick to see.',
  stay: 'An hour for both.',
  move: 'Three kilometres east of Borobudur, on the road in from Yogyakarta. A short detour by car or becak.',
  eat: 'Warungs in Mendut village, or back to Borobudur or Yogyakarta.'
},

'YOG-plaosan': {
  intro: [
    'Candi Plaosan is a ninth-century Buddhist complex a kilometre and a half north of Prambanan, and the interest is in what it says about the two religions. It was built by a Buddhist queen married to a Hindu king of the Sanjaya line, which means a Buddhist monastery was constructed and endowed under a Hindu dynasty at the same period as Prambanan next door.',
    'The layout is two almost identical main temples facing each other on a north-south axis, each a two-storey rectangular building with three chambers below holding bodhisattva statues and an upper floor that has gone. Around them stand fifty-eight small stupas and one hundred and sixteen small shrines in rows, most of them now rebuilt from their fallen stones, which gives the compound an ordered quality the bigger sites lack.',
    'The statues in the chambers are substantially intact and are good: standing bodhisattvas in high relief against the back walls, with the carving sharper than at many of the larger temples because the site was buried for centuries. Plaosan is five minutes from Prambanan and gets a tiny fraction of its visitors, which means you can usually walk it alone. It is also one of the best places in central Java to be at sunset, with Merapi behind the north temple.'
  ],
  see: [
    { n: 'The two main temples',
      d: 'Almost identical, facing each other, each with three chambers of bodhisattva statues on the ground floor.' },
    { n: 'The bodhisattva statues',
      d: 'Standing figures in high relief against the back walls, sharper than most because the site was buried.' },
    { n: 'The rows of stupas and shrines',
      d: 'Fifty-eight stupas and a hundred and sixteen shrines, rebuilt from their own stones in ordered rows.' },
    { n: 'The religious history',
      d: 'A Buddhist foundation by a queen married into a Hindu dynasty, built at the same time as Prambanan.' },
    { n: 'Sunset with Merapi',
      d: 'Behind the north temple, which is one of the best evening views in central Java.' },
    { n: 'The quiet',
      d: 'Five minutes from Prambanan and a tiny fraction of the visitors. You can often walk it alone.' }
  ],
  when: 'May to September. Late afternoon for the light and Merapi.',
  stay: 'An hour.',
  move: 'A kilometre and a half north of Prambanan. A becak, a scooter or a short walk from the main site.',
  eat: 'Warungs on the Prambanan road, or back into Yogyakarta.'
},

'CJV-sukuh': {
  intro: [
    'Candi Sukuh is a fifteenth-century temple on the western slope of Mount Lawu at about nine hundred metres, and it is unlike anything else in Java. The main structure is a truncated stone pyramid with a stair up the front, which is closer to a Mesoamerican form than to a Javanese candi, and the iconography is explicit in ways that have embarrassed several generations of visitors.',
    'Just inside the gate, set into the floor, is a carved relief of a lingga and yoni, male and female, which was used as a test of a bride’s virtue. Elsewhere there are reliefs of a smith’s workshop with Bhima and Ganesha at the forge, scenes from the Sudamala and Garudeya stories, and three large stone turtles. The temple belongs to the last phase of Majapahit Hinduism, when Islam was spreading through the coastal cities and the court religion was retreating into the mountains and drawing on older indigenous elements.',
    'That makes it a useful thing to see: a Hindu temple from the moment the Hindu period in Java was ending, built in a form that has no precedent, in a setting of terraced fields with the volcano above. Candi Cetho, higher up the same slope at fifteen hundred metres, is a terraced site of the same period that is still used by Hindu worshippers and is reached by a steep road through tea plantations.'
  ],
  see: [
    { n: 'The pyramid',
      d: 'A truncated stone pyramid with a stair up the front, closer to a Mesoamerican form than a Javanese one.' },
    { n: 'The lingga and yoni relief',
      d: 'Set into the floor just inside the gate, explicit, and used as a test of a bride’s virtue.' },
    { n: 'The smith’s workshop relief',
      d: 'Bhima and Ganesha at the forge, which is an unusual subject and beautifully cut.' },
    { n: 'The stone turtles',
      d: 'Three of them, large, in the courtyard, holding up the world in the cosmology.' },
    { n: 'Candi Cetho',
      d: 'Higher up the same slope at fifteen hundred metres, terraced, and still used by Hindu worshippers.' },
    { n: 'The setting',
      d: 'Terraced fields at nine hundred metres with Lawu above, which is half the reason to come.' }
  ],
  when: 'May to September. Cool at this altitude and often misty in the afternoon.',
  stay: 'An hour, two with Cetho.',
  move: 'An hour east of Solo on the slopes of Lawu. A car; the road up to Cetho is steep.',
  eat: 'Warungs at the gate. Solo for nasi liwet on the way back.'
},

'BLI-celuk': {
  intro: [
    'Celuk, Mas and Batuan are three villages strung along the road between Denpasar and Ubud, and each one specialises in a single craft: Celuk in silver and gold, Mas in woodcarving, Batuan in painting. The specialisation goes back generations and in each case most of the households in the village are in the trade.',
    'Celuk is silver and gold, and the work ranges from mass-produced tourist jewellery in the roadside showrooms to serious filigree and granulation done in family workshops behind them. The distinction is worth making: the showrooms on the main road are set up for coaches, and the workshops in the lanes behind are where the skill is.',
    'Mas is woodcarving and is the most interesting of the three. The carvers here work in hibiscus, ebony and crocodile wood, and the village produced the generation of sculptors who, encouraged by Walter Spies and Rudolf Bonnet in the 1930s, moved Balinese carving from temple decoration to single-figure sculpture. Several of the best-known names are from Mas and their descendants still work there. Batuan painting is dense, dark and crowded, quite unlike the Ubud style, and the village has a gallery.'
  ],
  see: [
    { n: 'The Mas carving workshops',
      d: 'Behind the showrooms, in the lanes, where the actual work is done in hibiscus, ebony and crocodile wood.' },
    { n: 'Celuk filigree',
      d: 'Serious silver and gold work in the family workshops rather than the roadside showrooms.' },
    { n: 'Batuan painting',
      d: 'Dense, dark and crowded compositions, quite different from the Ubud style, with a village gallery.' },
    { n: 'The 1930s history',
      d: 'Mas produced the generation that turned Balinese carving into single-figure sculpture, encouraged by Spies and Bonnet.' },
    { n: 'Going behind the main road',
      d: 'In all three villages, the difference between the showroom and the workshop is the whole visit.' },
    { n: 'Pura Taman Pule, Mas',
      d: 'The village temple, with a large banyan and a festival, and almost no visitors.' }
  ],
  when: 'Any month. Weekday mornings, when the workshops are working.',
  stay: 'Half a day for all three.',
  move: 'On the Denpasar to Ubud road, which is a continuous ribbon of shops. A scooter or a driver.',
  eat: 'Warungs along the road, or carry on into Ubud.'
},

'WJV-cirebon': {
  intro: [
    'Cirebon is a port city of about three hundred thousand on the north coast of Java at the boundary between Javanese and Sundanese culture, and it is a fascinating place that almost no foreign visitors go to. It has three royal courts, all still functioning, descended from a sultanate that was divided among heirs in the eighteenth century.',
    'The Kasepuhan palace is the oldest and the best, founded in 1529, with a compound of pavilions, a gate of red brick and white coral, and a collection that includes the Singa Barong, a ceremonial carriage shaped as a composite creature combining an elephant, a dragon and a garuda to represent the Hindu, Chinese and Islamic elements of the city. That syncretism is the whole theme of Cirebon.',
    'The Sunyaragi water palace is a bizarre and wonderful nineteenth-century garden of artificial caves, tunnels and rockwork built from coral and brick, originally with water running through it. Trusmi, just outside, is a batik village producing the distinctive Cirebon megamendung cloud motif, which is Chinese in origin, in workshops you can walk into. The food, particularly empal gentong and tahu gejrot, is specific to the city.'
  ],
  see: [
    { n: 'Kasepuhan palace',
      d: 'Founded 1529, with the brick and coral gate and the Singa Barong carriage combining three traditions.' },
    { n: 'Sunyaragi',
      d: 'A nineteenth-century garden of artificial caves and tunnels built from coral and brick. Strange and excellent.' },
    { n: 'Trusmi',
      d: 'A batik village producing the megamendung cloud motif, with workshops you can walk into.' },
    { n: 'The Kanoman palace',
      d: 'The second court, smaller, with a market right outside it and a Chinese porcelain-studded gate.' },
    { n: 'The Great Mosque',
      d: 'Attributed to the sixteenth century with a tiered roof and no minaret, in the Javanese rather than Arab form.' },
    { n: 'The syncretism',
      d: 'Hindu, Chinese and Islamic elements in the same buildings and objects, which is what makes Cirebon unusual.' }
  ],
  when: 'May to September. The north coast is hot and humid all year.',
  stay: 'Two nights.',
  move: 'Three hours from Jakarta by train on the north coast line. Becak and ride-hailing in the city.',
  eat: 'Empal gentong, a beef offal curry, tahu gejrot, fried tofu in a sharp sauce, and nasi jamblang served on a teak leaf.'
},

'WJV-ciwidey': {
  intro: [
    'Ciwidey is the highland district south of Bandung, between about twelve hundred and twenty-four hundred metres, and it is tea country: the Rancabali and Walini estates cover thousands of hectares of close-clipped bushes running over the hills, planted by the Dutch from the late nineteenth century and still producing.',
    'The estates are the landscape rather than an attraction, and driving or walking through them is most of the point. Several have factories that take visitors with notice, and the tea here is largely black for the mass market rather than specialty, though some estates now produce single-origin leaf.',
    'The district has three other things. Kawah Putih, a white crater lake of sulphurous water at twenty-four hundred metres with no vegetation round it, is twenty minutes away and is the main destination. Situ Patenggang is a freshwater lake with a legend attached and is where Indonesian families picnic. And there are strawberry farms where you pick your own, which is a national obsession and genuinely good, because the altitude suits them.'
  ],
  see: [
    { n: 'The Rancabali estate',
      d: 'Thousands of hectares of tea over the hills, planted from the late nineteenth century and still worked.' },
    { n: 'Kawah Putih',
      d: 'Twenty minutes away, a white sulphurous crater lake at twenty-four hundred metres with no vegetation.' },
    { n: 'Situ Patenggang',
      d: 'A freshwater lake with a Sundanese legend, boats and picnicking families. A complete contrast to the crater.' },
    { n: 'Strawberry picking',
      d: 'At several farms, which is a genuine national pastime and the fruit is good at this altitude.' },
    { n: 'A tea factory',
      d: 'Several take visitors with notice, showing withering, rolling, oxidising and firing.' },
    { n: 'Cimanggu hot springs',
      d: 'Volcanic hot water in pools on the way up, used by local families and much quieter than the crater.' }
  ],
  when: 'May to September. Cool at this altitude and misty most afternoons. Weekdays; the weekend brings Bandung out.',
  stay: 'A day from Bandung, or a night at one of the estate guesthouses.',
  move: 'Two hours south of Bandung. A car; the road is winding and busy at weekends.',
  eat: 'The strawberries, and the estate restaurants. Bandung for anything more serious.'
},

'SSW-rotterdam': {
  intro: [
    'Fort Rotterdam in Makassar is the best-preserved Dutch fort in Indonesia and it is built on top of a Makassarese one. The Gowa sultanate had a fortress here from 1545; the Dutch took it in 1667 after defeating Sultan Hasanuddin, demolished most of it and rebuilt it in their own form, and named it after the home town of the admiral who won.',
    'The shape is the thing people notice: seen from above it is said to resemble a turtle, which was the Makassarese emblem and may be coincidence or may not. Inside the walls are eleven Dutch-gabled buildings in good condition, laid out round a grassed parade, which is a more complete colonial ensemble than anything in Jakarta.',
    'Two of the buildings hold the La Galigo Museum, named after the Bugis epic, which is the longest epic poem in the world at around six thousand pages and considerably longer than the Mahabharata. The collection covers Sulawesi prehistory, the Bugis and Makassarese maritime trade and the Toraja highlands. Another building holds the cell where Prince Diponegoro, the leader of the Java War of 1825 to 1830, was imprisoned from 1833 until his death in 1855.'
  ],
  see: [
    { n: 'The walls and bastions',
      d: 'A complete Dutch circuit of 1667 on Makassarese foundations, walkable, with the city outside.' },
    { n: 'The La Galigo Museum',
      d: 'Named after the longest epic poem in the world, with Sulawesi prehistory, the Bugis trade and Toraja material.' },
    { n: 'Diponegoro’s cell',
      d: 'Where the leader of the Java War was imprisoned from 1833 until his death in 1855.' },
    { n: 'The Dutch buildings',
      d: 'Eleven of them round a grassed parade, in better condition than any comparable group in Java.' },
    { n: 'The turtle shape',
      d: 'Visible in plan, said to reflect the Makassarese emblem, which may or may not be a coincidence.' },
    { n: 'The Gowa fort at Somba Opu',
      d: 'The Makassarese original south of the city, ruined, with a Gowa kingdom museum.' }
  ],
  when: 'Any month. Mornings; the parade has little shade.',
  stay: 'Two hours.',
  move: 'In central Makassar on the waterfront, a short walk from Losari beach.',
  eat: 'Coto Makassar or konro nearby, and pisang epe on the Losari waterfront in the evening.'
},

'CJV-gedong-songo': {
  intro: [
    'Gedong Songo is a group of ninth-century Hindu temples on the slopes of Mount Ungaran at between twelve hundred and fifteen hundred metres in central Java, and the name means nine buildings, though there are seven groups rather than nine. They are small, square, and in the Dieng style, which is the earliest phase of Javanese temple architecture.',
    'The appeal is as much the walk as the archaeology. A path climbs through the groups over about two kilometres with three hundred metres of ascent, and at the top you are looking across to Sumbing, Sindoro and Merbabu with the Dieng plateau beyond. There are horses for hire for anybody who does not want to walk up, which is a long-standing local arrangement.',
    'Halfway up, between two of the groups, there is a small valley of sulphur springs with steam coming out of the ground and a smell to match, and a set of hot pools you can bathe in. The combination of ninth-century temples, a volcanic vent and a view over four volcanoes in two kilometres of walking is a good deal of value, and the site gets very few foreign visitors. It is cold and often misty, so early is better.'
  ],
  see: [
    { n: 'The temple groups',
      d: 'Seven of them up the slope, ninth century, in the earliest Javanese style, with carved niches and guardian figures.' },
    { n: 'The walk',
      d: 'Two kilometres with three hundred metres of ascent through the groups, which is the visit.' },
    { n: 'The sulphur valley',
      d: 'Halfway up, with steam out of the ground, a strong smell and hot pools you can bathe in.' },
    { n: 'The view from the top',
      d: 'Sumbing, Sindoro and Merbabu with the Dieng plateau beyond, on a clear morning.' },
    { n: 'The horses',
      d: 'For hire at the bottom for anyone who would rather ride up, which is a long-standing local arrangement.' },
    { n: 'Going early',
      d: 'Cloud comes down most mornings by nine or ten and the view goes with it.' }
  ],
  when: 'May to September. Cold and misty at this altitude in any month; go at opening.',
  stay: 'Two and a half hours.',
  move: 'An hour south of Semarang near Bandungan. A car; the final road is steep.',
  eat: 'Warungs at the entrance, which do grilled corn and tahu. Bandungan has more.'
},

'BLI-goa-gajah': {
  intro: [
    'Goa Gajah, the Elephant Cave, is an eleventh-century site on the edge of Ubud, and the name is misleading: there are no elephants and never were. It probably comes from the nearby Petanu river, which was once called Elephant river, or from a Ganesha statue inside the cave.',
    'The entrance is the thing. A rock face is carved into a huge demonic head with bulging eyes and splayed hands, apparently pushing the rock apart, with the mouth as the doorway. Inside is a T-shaped chamber a few metres deep, dug by hand, with niches that held statues and a Ganesha and three lingga still in place. It is dark, damp and small.',
    'In front, excavated in 1954, are two bathing pools with stone figures pouring water from jars, which were buried under a landslide and are in good condition for that reason. The site is both Hindu and Buddhist: down a flight of steps behind the pools, through a river gorge with rice fields, are the remains of a Buddhist stupa and rock-cut niches, which suggests the two traditions used the same site. The gorge walk is the quieter half and most visitors miss it.'
  ],
  see: [
    { n: 'The cave entrance',
      d: 'A rock face carved as a demonic head with the mouth as the doorway, which is the image of the site.' },
    { n: 'The chamber inside',
      d: 'T-shaped, a few metres deep, hand-dug, with a Ganesha and three lingga still in place.' },
    { n: 'The bathing pools',
      d: 'Two, with figures pouring water from jars, buried by a landslide until 1954 and so well preserved.' },
    { n: 'The gorge below',
      d: 'Steps down behind the pools to a river, rice fields and Buddhist remains, which most visitors skip.' },
    { n: 'The Buddhist stupa fragments',
      d: 'In the gorge, which suggests both traditions used this site, and is the interesting part.' },
    { n: 'Yeh Pulu',
      d: 'A kilometre away, a twenty-five-metre carved relief of daily life in a rice field, and almost unvisited.' }
  ],
  when: 'Any month. Early morning before the coaches. Sarong and sash required, available at the gate.',
  stay: 'An hour, ninety minutes with the gorge.',
  move: 'Five kilometres southeast of Ubud at Bedulu. A scooter or a short taxi.',
  eat: 'Warungs on the road outside, or back into Ubud.'
},

'WJV-gunung-padang': {
  intro: [
    'Gunung Padang is a hilltop site in west Java covered in columnar basalt blocks arranged in terraces, and it is the largest megalithic site in Southeast Asia. The surface structure is five terraces of stacked and standing columns, dated to somewhere in the first millennium BC, and there is no serious dispute about that.',
    'There is serious dispute about everything else. From 2011 a team led by a geologist proposed, on the basis of core drilling and ground-penetrating radar, that the hill contains buried man-made structures going back twenty-five thousand years, which would make it the oldest construction on earth by a very large margin. A paper to that effect was published in 2023 and retracted in 2024 after an investigation found the dating did not support the claim: the deep material is natural rock, dated correctly, but not built.',
    'That controversy is now part of the site, and it became politically charged in Indonesia with government backing at one point. What is actually there is still worth the trip: a substantial and genuinely old megalithic terrace complex on a hill at nine hundred metres with a view over the Cianjur hills, reached by a flight of around four hundred stone steps. Go, look, and read about the argument afterwards.'
  ],
  see: [
    { n: 'The five terraces',
      d: 'Stacked and standing columnar basalt on a hilltop, the largest megalithic site in Southeast Asia.' },
    { n: 'The stone steps',
      d: 'About four hundred of them up the original approach, which is steep and is part of the structure.' },
    { n: 'The columnar basalt',
      d: 'Naturally hexagonal volcanic columns used as building blocks, which is why the site looks engineered.' },
    { n: 'The view',
      d: 'Over the Cianjur hills from nine hundred metres, with tea and rice on the slopes below.' },
    { n: 'The dating controversy',
      d: 'A 2023 paper claiming twenty-five thousand years was retracted in 2024. Worth reading before or after.' },
    { n: 'The site museum',
      d: 'Small, at the bottom, and it presents the mainstream dating rather than the retracted claim.' }
  ],
  when: 'May to September. The hill is exposed and the steps are slippery in rain.',
  stay: 'Two hours.',
  move: 'Three hours southeast of Jakarta via Cianjur, then a rough final road. A car.',
  eat: 'Warungs at the car park. Cianjur is known for its rice and for tauco, a fermented bean paste.'
},

'YOG-kotagede': {
  intro: [
    'Kotagede is a quarter in the south of Yogyakarta and it was the first capital of the Mataram kingdom, founded in the 1570s before the court moved and then split into Yogyakarta and Solo. It is older than either and it still has the street pattern and a good deal of the fabric of a sixteenth and seventeenth-century Javanese town.',
    'The royal cemetery is the centre of it. Senopati, the founder of Mataram, is buried here along with his father and several other early figures, in a walled compound entered through gates of Hindu-Javanese form, with a bathing pool fed by a spring beside it. Visitors are admitted on certain days in traditional dress, which is lent at the gate, and photography inside is not allowed.',
    'The quarter is also the silver district. Kotagede has made silver since the court period and there are workshops in the lanes doing filigree, repousse and casting, several of them open to watch and willing to explain. Beyond that it is simply a good place to walk: narrow lanes, old walled houses in Javanese and Indies styles, a market that has been on the same site for four hundred years, and the Between Two Gates passage, a lane between two walled compounds that is the most photographed thing here.'
  ],
  see: [
    { n: 'The royal cemetery',
      d: 'Senopati, the founder of Mataram, and the early rulers, in a walled compound. Traditional dress lent at the gate.' },
    { n: 'The silver workshops',
      d: 'Filigree, repousse and casting in the lanes, several open to watch, which is the quarter’s trade.' },
    { n: 'Between Two Gates',
      d: 'A lane running between two walled house compounds, which is the image of old Kotagede.' },
    { n: 'The market',
      d: 'On the same site for four hundred years, with a five-day cycle and a bigger version on the main day.' },
    { n: 'The old houses',
      d: 'Walled compounds in Javanese and Indies styles, several of them open as cafes or small museums.' },
    { n: 'The bathing pool',
      d: 'Spring-fed, beside the cemetery, with separate sections and still used.' }
  ],
  when: 'Any month. Mornings. The cemetery is open to visitors only on certain days; check locally.',
  stay: 'Three hours.',
  move: 'Five kilometres south of central Yogyakarta. A becak, a scooter or the Trans Jogja bus.',
  eat: 'Kipo, a tiny green rice-flour sweet with coconut filling that is made only in Kotagede, and the market food.'
},

'BLI-kuta': {
  intro: [
    'Kuta is where Balinese tourism began. It was a fishing village with a long beach break that Australian surfers found in the late 1960s, and it became the backpacker centre of Southeast Asia in the 1970s and then a mass-market resort. It is now a dense grid of hotels, bars, shops and traffic running back from about three kilometres of grey sand.',
    'It is also where the 2002 bombings happened. Two bombs on Jalan Legian killed two hundred and two people, eighty-eight of them Australian, and there is a memorial on the site of the Sari Club which Australian visitors in particular come to. The attack reshaped Balinese tourism and the island’s politics for a decade.',
    'The honest position on Kuta now is that it is cheap, convenient to the airport, and not pleasant. The beach has a persistent rubbish problem in the wet season when the currents bring debris from Java, the water quality after rain is poor, and the main streets are hawking and traffic. What it does have is the beginner surf that made it famous, a sunset, and a certain amount of history. Most visitors are better off twenty minutes north or on the Bukit.'
  ],
  see: [
    { n: 'The beginner surf',
      d: 'A long sand-bottomed beach break with boards and instructors on the sand. This is why Kuta exists.' },
    { n: 'The Bali bombing memorial',
      d: 'On Jalan Legian on the site of the Sari Club, with the names of the two hundred and two dead.' },
    { n: 'Sunset on the beach',
      d: 'West-facing, with the whole strip out on the sand, which is still the best hour here.' },
    { n: 'Jalan Legian',
      d: 'The main strip, which is bars and shops and traffic, and which is either the attraction or the problem.' },
    { n: 'The rubbish problem',
      d: 'In the wet season currents bring debris from Java onto this beach. Worth knowing before you book.' },
    { n: 'Going elsewhere',
      d: 'Seminyak twenty minutes north, Canggu forty, or the Bukit, all of which are better unless you want this.' }
  ],
  when: 'April to October. The beach is worst from December to February for rubbish and water quality.',
  stay: 'A night at most, usually because of a flight.',
  move: 'Ten minutes from the airport, which is the main argument for it. Walking the main streets is unpleasant.',
  eat: 'Warungs in the back lanes behind the strip, which are cheap and good, rather than anything on Legian.'
},

'NSW-linow': {
  intro: [
    'Lake Linow is a crater lake near Tomohon in the Minahasan highlands above Manado, and the interest is that it changes colour through the day and across the surface at the same time: patches of turquoise, green, yellow-brown and almost red, shifting with the angle of the light and the sulphur concentration in different parts of the water.',
    'The chemistry is sulphur-rich water with dissolved minerals and algae, and the colour depends on which is dominant where. There are fumaroles at the edges and the smell is noticeable. The lake is small, maybe thirty-four hectares, at about eight hundred metres, with a cafe on the rim and a modest entry fee that includes a drink.',
    'It is a short visit and it combines with the rest of the Tomohon district, which is the better reason to come up here: the Tomohon market, which sells things that other Indonesians find startling and which should be approached with an open mind or not at all; the volcanoes Mahawu and Lokon, both climbable; the waruga, pre-Christian Minahasan stone sarcophagi collected into a field at Sawangan; and the flower nurseries that supply the whole region.'
  ],
  see: [
    { n: 'The colour shifts',
      d: 'Turquoise, green, yellow and red in different patches at once, changing through the day with the light.' },
    { n: 'The fumaroles',
      d: 'At the lake edges, with steam and a strong sulphur smell, which is the source of the chemistry.' },
    { n: 'Mount Mahawu',
      d: 'Twenty minutes away, with a road near the top and a short walk to a crater rim.' },
    { n: 'The waruga at Sawangan',
      d: 'Pre-Christian Minahasan stone sarcophagi, carved, collected into a field, and unlike anything else in Indonesia.' },
    { n: 'Tomohon market',
      d: 'Startling. Go with an open mind or skip it entirely; the reputation is earned.' },
    { n: 'The flower nurseries',
      d: 'Tomohon supplies cut flowers to the whole region, and the slopes are covered in them.' }
  ],
  when: 'Any month. The colour is best in bright light, so a clear morning or early afternoon.',
  stay: 'An hour, or half a day with the Tomohon district.',
  move: 'An hour above Manado via Tomohon. A car or a driver.',
  eat: 'Tomohon, for Minahasan food, which is the hottest in Indonesia and includes things you may wish to ask about first.'
},

'ACE-lampuuk': {
  intro: [
    'Lampuuk is a beach about fifteen kilometres west of Banda Aceh, a long curve of white sand with a headland at one end and limestone hills behind, and it is the main beach for the city. It is also one of the places most completely destroyed on 26 December 2004.',
    'The village behind the beach had around seven thousand people and the wave killed about six thousand of them. One building was left standing: the Rahmatullah mosque, whose concrete frame survived while everything around it was removed. Photographs of it standing alone in a field of debris are among the most reproduced images of the disaster. It has been rebuilt and extended and is in use.',
    'The village was rebuilt by international aid organisations, which is visible in the regularity of the housing, and the beach economy has come back: warungs on the sand, surfboards for hire, and a reef break off the headland that works on a northwest swell. It is in Aceh, so modest swimwear is the norm and there is no alcohol. Lhoknga next door has a longer beach and a cement works, and the coast road west towards Calang is one of the better drives in Sumatra.'
  ],
  see: [
    { n: 'The Rahmatullah mosque',
      d: 'The one building left standing in 2004 when the wave took the village. Rebuilt, extended and in use.' },
    { n: 'The beach',
      d: 'A long curve of white sand with limestone hills behind, which is the city’s weekend beach.' },
    { n: 'The surf',
      d: 'A reef break off the headland on a northwest swell, with boards for hire on the sand.' },
    { n: 'The rebuilt village',
      d: 'Constructed by aid organisations after 2004, which is visible in how regular the housing is.' },
    { n: 'Lhoknga',
      d: 'Next door, with a longer beach, a cement works and a right-hand point break.' },
    { n: 'The coast road west',
      d: 'Towards Calang, rebuilt after the tsunami, running along cliffs and bays for two hundred kilometres.' }
  ],
  when: 'February to April and September to November. The wet season here is roughly September to January.',
  stay: 'Half a day from Banda Aceh.',
  move: 'Fifteen kilometres west of Banda Aceh, half an hour by road.',
  eat: 'Warungs on the sand doing grilled fish. No alcohol; Aceh is under sharia law.'
},

'NTT-lembata': {
  intro: [
    'Lamalera is a village on the south coast of Lembata, an island east of Flores, and it is one of the last places in the world where whales are hunted from open boats with hand-thrown harpoons. The practice is recognised as aboriginal subsistence whaling and is permitted on that basis, and the village has done it for at least five hundred years.',
    'The method has not changed much. A plank boat, the peledang, is rowed and sailed out, and a harpooner, the lamafa, jumps from the bow platform with his whole weight behind the harpoon. The target is the sperm whale, which passes through the Savu Sea on migration between roughly May and October, and the catch is shared out by an allocation system that assigns parts of the animal to the boatbuilder, the harpooner, the crew, the widows and the church.',
    'Visiting is possible and is ethically complicated. Some operators sell trips to watch a hunt. The village’s own position is that this is subsistence rather than spectacle. The more defensible version of a visit is to go, stay in the village, see the boats and the processing, talk to people and understand how the allocation and the ritual work, and not treat a killing as an attraction. Lembata also has a volcano, Ile Ape, and good ikat weaving villages.'
  ],
  see: [
    { n: 'The peledang boats',
      d: 'Plank boats built without nails, drawn up on the beach in their own boathouses, one per clan.' },
    { n: 'The village and the allocation',
      d: 'How a catch is divided among the boatbuilder, harpooner, crew, widows and church. Ask; people will explain.' },
    { n: 'The processing',
      d: 'Meat drying on racks along the beach, which is what the village lives on and is visible any day.' },
    { n: 'The ethics',
      d: 'Decide in advance how you feel about hunt-watching trips. The village’s own framing is subsistence, not spectacle.' },
    { n: 'Ile Ape',
      d: 'The volcano on the northern peninsula of the island, climbable, with villages on its slopes.' },
    { n: 'The ikat weaving',
      d: 'Lembata villages weave distinctive cloth with motifs including whales, dyed with indigo and morinda.' }
  ],
  when: 'May to October for the whale season and the dry weather.',
  stay: 'Three nights.',
  move: 'Fly to Lewoleba on Lembata from Kupang, then three hours by road to Lamalera on a rough track.',
  eat: 'Village food, which includes whale and dolphin. Decide what you will and will not eat before you arrive.'
},

'FLO-liang-bua': {
  intro: [
    'Liang Bua is a limestone cave in the hills near Ruteng in western Flores, and in 2003 an Australian and Indonesian team excavating there found a skeleton of a hominin about a metre tall with a brain the size of a chimpanzee’s, which was named Homo floresiensis and immediately nicknamed the hobbit.',
    'It was the most significant hominin find of the decade and it remains contested in detail. The accepted dating now puts the remains at roughly sixty to a hundred thousand years old, the species appears to have been on Flores for several hundred thousand years, and it overlapped with modern humans arriving in the region. Whether it descends from Homo erectus that shrank through island dwarfing or from something earlier is still argued.',
    'The cave itself is open and you can walk in. It is a large chamber about thirty metres wide and fifteen high, cool, with the excavation trenches fenced and labelled, and panels explaining the sequence of deposits and what came out of which layer. The finds themselves are in Jakarta. There is a small display at the entrance. It is a fifteen-minute visit of an extremely significant place, and the Manggarai country around it is worth the drive on its own.'
  ],
  see: [
    { n: 'The excavation trenches',
      d: 'Fenced and labelled in the cave floor, with panels explaining which layer produced what.' },
    { n: 'The chamber',
      d: 'Thirty metres wide and fifteen high, cool and dry, which is why the deposits survived as they did.' },
    { n: 'The display at the entrance',
      d: 'Casts and panels on the discovery and the argument about what the species is.' },
    { n: 'The dating story',
      d: 'Roughly sixty to a hundred thousand years, revised more than once, and still argued about.' },
    { n: 'The spider-web fields',
      d: 'At Cancar twenty minutes away, which is the other reason to be in this part of Flores.' },
    { n: 'Ruteng',
      d: 'The highland town nearby at eleven hundred metres, with a Manggarai market and good coffee.' }
  ],
  when: 'April to November. The road is poor in the wet season.',
  stay: 'Forty-five minutes.',
  move: 'Fourteen kilometres north of Ruteng on a rough road. A car or a motorbike.',
  eat: 'Ruteng, which has simple places and the local arabica.'
},

'KAL-loksado': {
  intro: [
    'Loksado is a village in the Meratus mountains of south Kalimantan, about four hours from Banjarmasin, and it is the base for the Meratus Dayak country: forested hills with villages of balai, communal longhouses, reached on foot along river valleys.',
    'The thing Loksado is known for is the bamboo raft. Rafts of about twenty bamboo poles lashed together are poled down the Amandit river from the village to Muara Tanuhi, a two to three hour run through forest with some small rapids, and the raft is then broken up and the bamboo sold, because it is cheaper than poling it back up. It is a working transport method that has become the local attraction.',
    'Beyond that there is walking. Trails go up the valleys to villages at Haratai, Malaris and further, with a longhouse at Malaris that takes visitors, and waterfalls on the side streams. The Meratus Dayak are Muslim and Christian and also retain their own practices including the aruh, a harvest ceremony. There are hot springs at Tanuhi, and a cinnamon and rubber smallholding economy throughout.'
  ],
  see: [
    { n: 'The bamboo raft',
      d: 'Two to three hours poled down the Amandit through forest, and the raft broken up and sold at the end.' },
    { n: 'Malaris longhouse',
      d: 'A Meratus Dayak balai, communal, which takes visitors and where you can stay the night.' },
    { n: 'The valley walks',
      d: 'Trails up to Haratai and beyond, through forest and smallholdings, with waterfalls on the side streams.' },
    { n: 'Haratai waterfall',
      d: 'Two hours walk up the valley, in forest, with a pool at the bottom.' },
    { n: 'Tanuhi hot springs',
      d: 'At the bottom of the raft run, which is where you finish, and there is simple accommodation.' },
    { n: 'The cinnamon',
      d: 'Grown through the hills and dried in the villages, which is the smell of the whole district.' }
  ],
  when: 'April to September is drier. The river is higher and the rafting faster after rain.',
  stay: 'Two nights.',
  move: 'Four hours from Banjarmasin via Kandangan. A car; the final road is narrow.',
  eat: 'Village food, and the local cinnamon and palm sugar. Banjarmasin for soto Banjar.'
},

'BLI-lovina': {
  intro: [
    'Lovina is a string of villages along about eight kilometres of the north coast of Bali near Singaraja, and it is the quiet alternative to the south: black sand beaches, calm water because the coast is sheltered, almost no surf and almost no nightlife. It was developed as a resort in the 1970s and has aged into something low-key.',
    'The thing it is known for is the dolphins. Spinner and bottlenose dolphins feed off this coast at dawn, and the local arrangement is a fleet of outriggers going out at six in the morning. The honest account is that it has become a problem: on a busy morning thirty or forty boats chase the same pod at speed, which is bad for the animals and not much fun to be part of. Several operators now work on a no-chase basis and are worth seeking out.',
    'The rest of the coast is better. Singaraja was the Dutch colonial capital of Bali and has a port quarter with warehouses, a Chinese temple and the Gedong Kirtya library, which holds thousands of lontar palm-leaf manuscripts. Banjar has a Buddhist monastery and hot springs, Air Sanih has a spring-fed swimming pool at the sea’s edge, and the north coast reef at Pemuteran is an hour west.'
  ],
  see: [
    { n: 'The Gedong Kirtya library',
      d: 'In Singaraja, holding thousands of lontar palm-leaf manuscripts, which is a remarkable and almost unvisited collection.' },
    { n: 'The dolphin trip',
      d: 'Outriggers at six in the morning. Choose a no-chase operator; the standard version harasses the pod.' },
    { n: 'Banjar hot springs and monastery',
      d: 'Volcanic hot water in carved pools and a Buddhist vihara on the hill above, twenty minutes west.' },
    { n: 'Singaraja port quarter',
      d: 'The Dutch colonial capital of Bali, with warehouses, a Chinese temple and a mosque on the old waterfront.' },
    { n: 'Air Sanih',
      d: 'A spring-fed swimming pool at the sea’s edge east of Lovina, used by Balinese families.' },
    { n: 'The calm water',
      d: 'This coast is sheltered, so swimming is easy and there is no surf, which is the whole appeal of the north.' }
  ],
  when: 'April to October, though the north coast is drier than the south year round.',
  stay: 'Two nights.',
  move: 'Three hours from the airport over the mountains, or two from Ubud. A scooter along the coast strip.',
  eat: 'Grilled fish at the beach warungs, and the north coast is known for its mangosteen and rambutan.'
},

'EJV-madakaripura': {
  intro: [
    'Madakaripura is a waterfall in a narrow cylindrical gorge on the lower slopes of the Tengger massif, twenty minutes off the Bromo road, and the setting is the whole point: the fall comes down about two hundred metres into a chamber of rock perhaps twenty-five metres across, with water also running down the walls on all sides so that the whole space is in permanent heavy rain.',
    'Getting in involves wading up a stream bed for about twenty minutes with the water to your knees and in places your thighs, under several smaller falls that soak you completely before you reach the main one. Plastic ponchos are sold at the gate and are useless; you will be wet through. Shoes with grip matter because the rock is smooth.',
    'The site is associated with Gajah Mada, the fourteenth-century Majapahit prime minister who is held to have meditated here, and there is a statue of him at the entrance. The chamber at the end, with two hundred metres of falling water overhead and the walls streaming, is one of the most dramatic places in Java. In the wet season the flow is dangerous and the site closes; in the dry season the walls still run.'
  ],
  see: [
    { n: 'The main chamber',
      d: 'Two hundred metres of falling water into a rock cylinder with the walls streaming on all sides.' },
    { n: 'The wade in',
      d: 'Twenty minutes up the stream bed under smaller falls, knee to thigh deep, which soaks you before you arrive.' },
    { n: 'The Gajah Mada statue',
      d: 'At the entrance, for the Majapahit prime minister who is held to have meditated here.' },
    { n: 'The light at midday',
      d: 'When the sun gets into the cylinder and the spray lights up, which is a narrow window.' },
    { n: 'The footwear',
      d: 'Shoes with grip, not sandals. The rock is smooth and wet and people fall on it regularly.' },
    { n: 'Combining with Bromo',
      d: 'Twenty minutes off the Probolinggo to Cemoro Lawang road, which is how almost everyone fits it in.' }
  ],
  when: 'May to September. The site closes when the flow is dangerous, which is often in the wet season.',
  stay: 'Two hours.',
  move: 'Twenty minutes off the Bromo road from Probolinggo. A car. Bring a dry change of clothes.',
  eat: 'Warungs at the gate. Probolinggo or Cemoro Lawang for anything more.'
},

'EJV-madura': {
  intro: [
    'Madura is an island off the northeast coast of Java, connected since 2009 by the Suramadu bridge from Surabaya, and it is culturally distinct: Madurese rather than Javanese, with its own language, a reputation for directness that other Indonesians remark on, and a notably more observant Islam than Java.',
    'The island is dry, flat and poor by Javanese standards, and the economy is salt, tobacco and fishing. The salt pans along the southern coast at Sampang and Pamekasan produce a large share of Indonesia’s salt by solar evaporation, worked by hand, and the fields of white crystallising pans are the island’s characteristic landscape.',
    'Karapan sapi, bull racing, is the thing Madura is known for. Pairs of bulls pull a wooden sled with a jockey standing on it down a hundred-metre track, and the races run in heats through the dry season from July to October with a grand final at Pamekasan. It is loud, fast and genuinely a local event rather than a tourist one. The island also has batik at Tanjung Bumi, a Dutch-era port at Kalianget, and good beaches on the north coast that nobody uses.'
  ],
  see: [
    { n: 'Karapan sapi',
      d: 'Bull racing on a hundred-metre track, in heats from July to October with the final at Pamekasan.' },
    { n: 'The salt pans',
      d: 'Along the south coast at Sampang and Pamekasan, worked by hand, producing much of Indonesia’s salt.' },
    { n: 'Tanjung Bumi batik',
      d: 'Madurese batik on the north coast, bolder and in different colours from Javanese, made in village workshops.' },
    { n: 'The Suramadu bridge',
      d: 'Five and a half kilometres from Surabaya, opened 2009, and the longest in Indonesia.' },
    { n: 'Sumenep',
      d: 'The eastern town with a kraton, a mosque with a Chinese-influenced gate and a royal cemetery.' },
    { n: 'The north coast beaches',
      d: 'Lombang with its casuarina trees, Slopeng with dunes, and essentially nobody on either.' }
  ],
  when: 'July to October for bull racing and the dry season. The island is dry and hot most of the year.',
  stay: 'Two nights.',
  move: 'Across the Suramadu bridge from Surabaya, then a car. The island is two hundred kilometres end to end.',
  eat: 'Sate Madura, which is the version sold all over Indonesia, at its source, and the local soto.'
},

'EJV-malang': {
  intro: [
    'Malang is a city of nearly a million at about five hundred metres in east Java, in a basin ringed by volcanoes, and the altitude makes it cooler and more pleasant than Surabaya ninety minutes north. The Dutch developed it as a hill town and the planned colonial districts, with their boulevards and 1930s houses, are still intact.',
    'It is a university city with several hundred thousand students, which gives it a cheap and lively food and cafe scene, and it is the best base in east Java: Bromo is two and a half hours, Semeru three, Tumpak Sewu two, and the Ijen area four. Most people use it for exactly that.',
    'The city has its own things worth a day. The Ijen Boulevard district has the best colonial residential architecture in Java outside Bandung. Kampung Warna-Warni is a riverside neighbourhood painted in bright colours as a community regeneration project, which has worked commercially and is argued about locally. Singosari and Jago temples nearby are from the Singhasari kingdom of the thirteenth century. And the city’s food, particularly the rawon, a black beef soup coloured with keluak nut, is east Javanese at its best.'
  ],
  see: [
    { n: 'The Ijen Boulevard district',
      d: 'Planned colonial streets with 1930s houses, the best outside Bandung, and walkable in an hour.' },
    { n: 'Kampung Warna-Warni',
      d: 'A riverside neighbourhood painted in bright colours as a regeneration project. Commercially successful and debated.' },
    { n: 'Candi Singosari',
      d: 'A thirteenth-century Singhasari temple twenty minutes north, with large guardian figures beside it.' },
    { n: 'Rawon',
      d: 'Black beef soup coloured with keluak nut, which is the east Javanese dish and is best here.' },
    { n: 'Toko Oen',
      d: 'A 1930s Dutch cafe still operating with its original fittings, which is a period piece worth an ice cream.' },
    { n: 'The base position',
      d: 'Bromo, Semeru, Tumpak Sewu and the south coast are all within half a day, which is why most people are here.' }
  ],
  when: 'May to September. Cooler than the coast all year because of the altitude.',
  stay: 'Two nights, more if you are using it as a base.',
  move: 'Trains from Surabaya and Yogyakarta, or fly to Malang. Ride-hailing in the city.',
  eat: 'Rawon, cwie mie which is a local noodle dish, and the apples from the slopes at Batu.'
},

'WSU-merapi-sumatra': {
  intro: [
    'Marapi and Singgalang are the two volcanoes between which Bukittinggi sits, both just under three thousand metres, and they define the Minangkabau highlands. Marapi, at two thousand eight hundred and ninety-one metres, is one of the most active volcanoes in Sumatra; Singgalang, at two thousand eight hundred and ninety-three, is dormant and forested.',
    'Marapi is the dangerous one and that needs stating plainly. It erupted in December 2023 while a group of climbers was on it and killed twenty-three people. It has frequent phreatic eruptions with little warning, the alert level changes often, and climbing is prohibited at level two and above, which it frequently is. Anybody considering it should check the current status with the volcanology agency and take a prohibition seriously.',
    'Singgalang is the safer objective: a long, steep, muddy climb of six to eight hours through dense forest to a crater lake, Telaga Dewi, at the summit, with no volcanic hazard and no view for most of the way up. Both mountains are better looked at than climbed for most visitors, and the Minangkabau valley between them, with its terraces and rumah gadang villages, is the real attraction.'
  ],
  see: [
    { n: 'The two cones from Bukittinggi',
      d: 'Marapi smoking to the east and Singgalang forested to the west, which frame the whole town.' },
    { n: 'Singgalang',
      d: 'Six to eight hours up through forest to a crater lake at the summit. Steep, muddy and no volcanic hazard.' },
    { n: 'Marapi',
      d: 'Frequently closed and genuinely dangerous. It killed twenty-three climbers in December 2023. Check the alert level.' },
    { n: 'Telaga Dewi',
      d: 'The crater lake at the top of Singgalang, usually in cloud, and the reason for that climb.' },
    { n: 'The valley between',
      d: 'Minangkabau terraces and rumah gadang villages, which is what most visitors actually come for.' },
    { n: 'The volcanology post',
      d: 'At Bukittinggi, which publishes the Marapi alert level. Use it rather than asking a guide who wants the work.' }
  ],
  when: 'May to September for climbing Singgalang. Marapi depends entirely on the alert level, not the season.',
  stay: 'A day for Singgalang, or the view from Bukittinggi.',
  move: 'Both are within an hour of Bukittinggi. Guides locally. Do not climb Marapi against a prohibition.',
  eat: 'Bukittinggi, which is the source of Padang food.'
},

'NSU-medan': {
  intro: [
    'Medan is the largest city in Sumatra with around two and a half million people, and it grew in the late nineteenth century on tobacco: Deli tobacco from the plantations around it was the best cigar wrapper leaf in the world, and the money built a city of Dutch, Chinese and Malay architecture that is still largely there under the traffic.',
    'Three buildings justify a day. The Maimun Palace of 1888 was built for the Sultan of Deli in a mixture of Malay, Mughal, Italian and Dutch elements and is still partly occupied by his descendants. The Great Mosque of 1906 next to it is Moorish revival with Italian marble and Chinese stained glass. And Tjong A Fie Mansion is the house of a Hakka merchant who became the richest man in Sumatra, built in 1900, kept by the family, and the best single thing in the city.',
    'The city is also the eating capital of Sumatra, with a Chinese Indonesian, Indian, Malay and Batak population and food from all four. It is the gateway to Lake Toba, Bukit Lawang and Berastagi, which is why most visitors are there, and the honest advice is that a day in Medan before heading inland is better spent than most people expect.'
  ],
  see: [
    { n: 'Tjong A Fie Mansion',
      d: 'A Hakka merchant’s house of 1900, kept by his descendants, and the best thing in the city.' },
    { n: 'Maimun Palace',
      d: '1888, built for the Sultan of Deli in a mixture of Malay, Mughal, Italian and Dutch elements.' },
    { n: 'The Great Mosque',
      d: '1906, Moorish revival with Italian marble and Chinese stained glass, beside the palace.' },
    { n: 'The food',
      d: 'Chinese Indonesian, Indian, Malay and Batak in one city. Soto Medan, bihun bebek and the Indian quarter.' },
    { n: 'Kesawan',
      d: 'The old business street with the Dutch and Chinese commercial buildings, several derelict and several restored.' },
    { n: 'Vihara Gunung Timur',
      d: 'The largest Chinese temple in Sumatra, in the Chinese quarter, thick with incense.' }
  ],
  when: 'Any month. Medan is hot, humid and often rainy whenever you go.',
  stay: 'One night, as a gateway.',
  move: 'Fly to Kualanamu, which is an hour from the city by train. Ride-hailing is cheap and essential; the traffic is heavy.',
  eat: 'Bihun bebek, duck noodle soup, soto Medan, and durian, which is a serious local obsession at the roadside stalls.'
},

'JKT-menteng': {
  intro: [
    'Menteng is the garden suburb the Dutch built in Jakarta from 1910, the first planned residential district in the colony, laid out by Mooijen and Kubatz with wide streets, roundabouts, parks and detached villas on large plots. It is still the most expensive part of the city and it is where the embassies, the ministers and the old political families are.',
    'The architecture is the interest. The villas are Indies colonial and then tropical modern, with deep verandahs, high ceilings and ventilation grilles, and a good number of the 1920s and 1930s houses survive. Jalan Imam Bonjol, Jalan Teuku Umar and the streets round Taman Suropati are the ones to walk. Barack Obama lived here as a child and went to school in the district, which Indonesians are keen to tell you.',
    'Taman Suropati is the centre: a park at the junction of six streets with sculptures donated by ASEAN countries, where people come in the early morning to exercise and musicians practise in the evening. Around it are the Jakarta Textile Museum, the Taman Menteng park built on the old football stadium, and Jalan Surabaya, a street of antique and flea-market stalls that is largely reproductions but is a good browse.'
  ],
  see: [
    { n: 'Taman Suropati',
      d: 'A park at a six-way junction with ASEAN sculptures, exercisers at dawn and musicians practising at dusk.' },
    { n: 'The 1920s and 1930s villas',
      d: 'Along Imam Bonjol and Teuku Umar, Indies colonial and tropical modern, with deep verandahs and ventilation grilles.' },
    { n: 'The Textile Museum',
      d: 'In an old villa, with batik and ikat from across the archipelago and a batik workshop.' },
    { n: 'Jalan Surabaya',
      d: 'A street of antique and flea-market stalls, mostly reproductions, and a good browse regardless.' },
    { n: 'Obama’s school',
      d: 'SD Besuki in the district, where he was a pupil, with a statue of him as a boy in the grounds nearby.' },
    { n: 'Cikini and the Taman Ismail Marzuki',
      d: 'The arts centre on the edge of the district, with theatre, film and a planetarium.' }
  ],
  when: 'Any month. Early morning or late afternoon; Jakarta is humid and the middle of the day is unpleasant.',
  stay: 'Half a day on foot.',
  move: 'The MRT runs along the western edge at Bundaran HI and Dukuh Atas. The district is walkable, which little of Jakarta is.',
  eat: 'The Cikini and Menteng side streets have good restaurants, and the Pasar Santa food hall is twenty minutes south.'
},

'NSW-mahawu': {
  intro: [
    'Mahawu and Lokon are two volcanoes above Tomohon in the Minahasan highlands behind Manado, and between them they are the easiest active volcanoes to visit in Indonesia. Mahawu, at thirteen hundred and thirty metres, has a road almost to the top and a stairway of about a hundred and fifty steps to the crater rim.',
    'The Mahawu crater is a bowl about a hundred and eighty metres across with a green sulphurous lake in the bottom and fumaroles on the walls, and a path runs round the whole rim in about forty minutes with Manado, the Bunaken islands and Lokon all in view. It is a twenty-minute visit if you only want the viewpoint and a good hour if you walk the circuit.',
    'Lokon is the more active of the two and considerably more dangerous: it erupts regularly, has an exclusion zone that changes, and killed a person in 2011. The usual arrangement is a walk to the Tompaluan crater between Lokon and Empung when the alert level permits, which it often does not. Both are twenty minutes from Tomohon, and the district also has Lake Linow, the waruga sarcophagi and the Tomohon market.'
  ],
  see: [
    { n: 'The Mahawu crater rim',
      d: 'A hundred and fifty steps from the car park, with a green sulphurous lake below and fumaroles on the walls.' },
    { n: 'The rim circuit',
      d: 'Forty minutes all the way round, with Manado, Bunaken and Lokon in view.' },
    { n: 'Lokon',
      d: 'More active and genuinely dangerous, with a shifting exclusion zone. Only with a guide and a permitting alert level.' },
    { n: 'Lake Linow',
      d: 'Twenty minutes away, a colour-changing sulphurous crater lake, which pairs with this.' },
    { n: 'The waruga at Sawangan',
      d: 'Pre-Christian Minahasan stone sarcophagi collected in a field, half an hour away.' },
    { n: 'Tomohon',
      d: 'The highland town between the two volcanoes, with the flower nurseries and the market.' }
  ],
  when: 'March to October. Clear mornings give the view; the cloud comes down most afternoons.',
  stay: 'An hour and a half for Mahawu.',
  move: 'An hour above Manado via Tomohon, then a road almost to the Mahawu rim. A car or a driver.',
  eat: 'Tomohon for Minahasan food, and ask about anything you are unsure of before ordering.'
},

'SSU-palembang': {
  intro: [
    'Palembang is a city of about one and a half million on the Musi river in south Sumatra, and it was the capital of Srivijaya, the maritime empire that from the seventh to the thirteenth century controlled the Malacca and Sunda straits and was the major Buddhist centre in Southeast Asia. The Chinese monk Yijing stayed here in 671 to study Sanskrit.',
    'Almost nothing survives above ground, which is the frustration of the place: Srivijaya was built in wood and on water, and what archaeologists have is inscriptions, foundations and the Bukit Seguntang site with a large Buddha statue. The Sultan Mahmud Badaruddin II Museum covers the sequence and holds the inscriptions.',
    'The city today is a river city dominated by the Ampera bridge of 1965, with floating houses, markets on the water and a food culture that is the best in Sumatra after Padang and Medan. Pempek, fish cake made from mackerel and tapioca served with a dark vinegar sauce, is the city dish and is genuinely excellent. The Al-Quran Al-Akbar, a Quran carved into one hundred and thirty pages of teak each two metres tall, is the one modern thing worth going out of your way for.'
  ],
  see: [
    { n: 'The Al-Quran Al-Akbar',
      d: 'The entire Quran carved into a hundred and thirty teak pages, each two metres tall, in a purpose-built hall.' },
    { n: 'Pempek',
      d: 'Mackerel and tapioca fish cake with a dark vinegar sauce, which is the city dish and is excellent.' },
    { n: 'The Musi river',
      d: 'Boat trips past the floating houses and markets, with the Ampera bridge of 1965 across it.' },
    { n: 'Bukit Seguntang',
      d: 'A low hill with a large Buddha statue and royal graves, which is the main Srivijaya site in the city.' },
    { n: 'The Sultan Mahmud Badaruddin II Museum',
      d: 'In a palace building on the river, with the Srivijaya inscriptions and the sultanate collection.' },
    { n: 'Kemaro island',
      d: 'A river island with a Chinese temple and a legend about a Chinese prince and a Palembang princess.' }
  ],
  when: 'May to September. The city is hot and humid year round and the river floods in the wet season.',
  stay: 'Two nights.',
  move: 'Fly to Palembang, or the overnight train from Bandar Lampung. An LRT line runs from the airport.',
  eat: 'Pempek, in all its forms, and tekwan, a clear fish-ball soup. Both are specifically Palembang.'
},

'BAN-panaitan': {
  intro: [
    'Panaitan is an island of about a hundred and seventy square kilometres off the western tip of Java, inside Ujung Kulon National Park, and it is one of the least visited significant islands in Indonesia. There is no accommodation, no village and no permanent population: it is uninhabited forest with a ranger post.',
    'The surf is why anybody goes. One Palm Point on the southwestern corner is a long, hollow, extremely heavy left-hander over shallow reef, and it has a reputation among serious surfers as one of the most dangerous good waves anywhere. Boat charters from Java come out for it in the dry season and the arrangement is to live aboard, because there is nowhere to stay.',
    'The island is also archaeologically interesting. On Mount Raksa, the high point, there is a group of Hindu statues including a figure of Ganesha, dating from around the first to fifth centuries, standing in the forest at the summit, reached by a steep walk from the shore. The island has pythons, monitor lizards and deer, no large predators, and the reefs around it are in good condition because nobody fishes them intensively.'
  ],
  see: [
    { n: 'One Palm Point',
      d: 'A long hollow left over shallow reef with a serious reputation. Experienced surfers only, and genuinely dangerous.' },
    { n: 'The Mount Raksa statues',
      d: 'First to fifth century Hindu figures including a Ganesha, standing in forest at the summit.' },
    { n: 'The uninhabited forest',
      d: 'No village, no accommodation, a ranger post, and monitor lizards and pythons throughout.' },
    { n: 'The reefs',
      d: 'In good condition because nobody fishes them hard, with snorkelling off the boat.' },
    { n: 'Living aboard',
      d: 'The only way to be here, which is how the surf charters work.' },
    { n: 'Ujung Kulon',
      d: 'The mainland part of the same park, where the Javan rhino survives, and the obvious pairing.' }
  ],
  when: 'April to September for the swell and the crossing. The seas west of Java are rough from November to March.',
  stay: 'Several nights aboard.',
  move: 'By chartered boat from Carita, Sumur or Labuan. A park permit. There is no scheduled transport of any kind.',
  eat: 'Aboard. There is nothing on the island.'
},

'WJV-pangandaran': {
  intro: [
    'Pangandaran is a beach town on the south coast of west Java, and it is a domestic resort rather than an international one: a long bay with grey sand on one side of a peninsula, a quieter west-facing beach on the other, and a small national park on the headland between them. Indonesian families have come here since the 1970s.',
    'The headland park is the best of it. It is about five hundred hectares of lowland forest with Javan lutung and long-tailed macaques, a few remaining Javan deer, caves including one used by the Japanese in the war, and a path round the perimeter with small beaches. There are also the remains of a Hindu site, Batu Kalde, at the entrance.',
    'The town was badly hit by a tsunami in July 2006 which killed around three hundred and fifty people along this coast, and there are warning sirens and evacuation signs throughout. Green Canyon is thirty minutes west, Batu Karas has a gentle point break good for learning on, and the Citumang river has a body-rafting trip through a limestone gorge. The beach itself is a working fishing beach with boats drawn up at the eastern end.'
  ],
  see: [
    { n: 'The headland park',
      d: 'Five hundred hectares of lowland forest with lutung and macaques, caves and small beaches, with a perimeter path.' },
    { n: 'Batu Kalde',
      d: 'The remains of a Hindu shrine at the park entrance, with a stone bull, which almost nobody looks at.' },
    { n: 'Green Canyon',
      d: 'Thirty minutes west, a limestone slot gorge you go up by boat and then swim through.' },
    { n: 'Batu Karas',
      d: 'Twenty minutes west, a gentle point break that is one of the best places in Java to learn to surf.' },
    { n: 'Citumang',
      d: 'Body-rafting down a limestone river gorge, which is wetter and better than it sounds.' },
    { n: 'The fishing beach',
      d: 'Boats drawn up at the eastern end, going out at night and landing the catch at dawn.' }
  ],
  when: 'May to September. The south coast is rough and wet from November to March.',
  stay: 'Two nights.',
  move: 'Seven to eight hours from Jakarta by road, or a train to Banjar and a bus. A scooter locally.',
  eat: 'Grilled fish on the beach, bought by weight from the stalls at the eastern end.'
},

'YOG-parangtritis': {
  intro: [
    'Parangtritis is the beach twenty-seven kilometres south of Yogyakarta, and it is the southern end of the axis that runs from Merapi through the sultan’s palace to the sea. That makes it a sacred place rather than a swimming beach: it is held to be the court of Nyai Roro Kidul, the goddess of the southern ocean, and the sultan makes offerings to her here.',
    'The beach itself is grey sand, wide, long, and backed by dunes and limestone cliffs. The swimming is dangerous and people drown here every year: the Indian Ocean swell, the rips and the undertow are all serious, and the local belief that wearing green on this beach will cause Nyai Roro Kidul to take you is in practice sound advice dressed as superstition. Nobody swims beyond knee depth.',
    'What people do is walk, ride horses or pony carts along the sand, watch the sunset, and go up to the cliffs at Parangkusumo and Parangendog where there is a paragliding launch. The dunes behind the beach are a genuine sand dune field, the only one of significance in Java, and there is a geomorphology research station on them. Several caves and springs in the cliffs are pilgrimage sites and are used.'
  ],
  see: [
    { n: 'The sunset',
      d: 'West along a wide grey beach with the cliffs at one end, which is what everyone comes for.' },
    { n: 'The dunes',
      d: 'A genuine sand dune field behind the beach, the only significant one in Java, with a research station on it.' },
    { n: 'Parangkusumo',
      d: 'The ritual site where offerings are made to the goddess of the southern ocean, with a walled enclosure.' },
    { n: 'Parangendog',
      d: 'The cliff at the eastern end with a paragliding launch and the whole beach below.' },
    { n: 'The horse carts',
      d: 'Along the sand, which is the traditional way to see the length of the beach.' },
    { n: 'The swimming',
      d: 'Do not. The rips and undertow kill people here every year, which is what the green-clothing legend encodes.' }
  ],
  when: 'May to September. Sunset. The sea is dangerous in any season.',
  stay: 'Half a day.',
  move: 'Twenty-seven kilometres south of Yogyakarta, an hour by road or bus. Entry fee at the gate.',
  eat: 'Seafood warungs along the beach road, and jadah tempe from the stalls.'
},

'LPG-pahawang': {
  intro: [
    'Pulau Pahawang is a small island in Lampung Bay at the southern tip of Sumatra, about an hour and a half by boat from the mainland, and it has become the main snorkelling destination for Jakarta weekenders because it is reachable in a day from the capital by road and boat.',
    'The attraction is shallow, calm, clear water with coral and a sandbar: Pasir Timbul, a bank of white sand that emerges at low tide between two islands and is submerged at high, which is where every photograph is taken. There are also several snorkel sites round the islands, an underwater statue placed as an attraction, and a mangrove channel.',
    'The honest account is that popularity has cost it. The coral in the most visited spots has been damaged by people standing on it and by boat anchors, and the weekend traffic from Jakarta is heavy. Going on a weekday, using a local operator who briefs people properly, and snorkelling the further sites rather than the nearest makes a substantial difference. There is simple homestay accommodation on Pahawang Besar, which turns a rushed day trip into a reasonable two nights.'
  ],
  see: [
    { n: 'Pasir Timbul',
      d: 'A white sandbar that emerges between two islands at low tide and is gone at high. The photograph of Lampung.' },
    { n: 'Snorkelling the outer sites',
      d: 'Further from the landing, less damaged, and worth asking the boatman to take you to instead of the usual spots.' },
    { n: 'The mangrove channel',
      d: 'Between the two Pahawang islands, paddled or motored through, with the roots closing overhead.' },
    { n: 'Staying overnight',
      d: 'Homestays on Pahawang Besar, which turns a hurried day trip into two reasonable days.' },
    { n: 'Kelagian',
      d: 'A neighbouring island with a better beach and fewer people, on the same boat circuit.' },
    { n: 'The coral damage',
      d: 'Real, from standing and anchoring. A briefed group and a careful operator make a genuine difference.' }
  ],
  when: 'April to October. Crossings are rough from December to February. Weekdays always.',
  stay: 'Two nights, or a long day from Bandar Lampung.',
  move: 'Two hours from Bandar Lampung to Ketapang, then ninety minutes by boat. Five hours from Jakarta via the Bakauheni ferry.',
  eat: 'Homestay food on the island, which is fish and rice, and the Lampung coffee on the mainland.'
},

'RIA-penyengat': {
  intro: [
    'Pulau Penyengat is a small island twenty minutes by boat from Tanjung Pinang on Bintan, and for about a century it was the seat of the Johor-Riau sultanate and the intellectual centre of the Malay world. The Malay language as standardised in the nineteenth century was codified here, and Raja Ali Haji, who wrote the first Malay grammar, lived and is buried on the island.',
    'The mosque is the landmark: Masjid Raya Sultan Riau, built in 1832, painted bright yellow and green, with thirteen domes and four minarets. Local tradition is that egg white was used in the mortar because the community donated eggs for the construction and the whites were left over. It holds a handwritten Quran and is still in use.',
    'The rest of the island is a few hundred people, no cars, sand lanes, and the ruins and graves of the sultanate: the tombs of Raja Ali Haji and of Raja Hamidah, the queen the island was given to as a wedding gift, the remains of palaces and forts in the undergrowth, and a well. It takes an hour and a half to walk round. It is one of the most historically significant and least visited places in Indonesia.'
  ],
  see: [
    { n: 'Masjid Raya Sultan Riau',
      d: '1832, yellow and green with thirteen domes, said to be mortared with egg white, and still in use.' },
    { n: 'The tomb of Raja Ali Haji',
      d: 'Who wrote the first Malay grammar and codified the language here. A small walled compound.' },
    { n: 'The palace ruins',
      d: 'Scattered in the undergrowth: walls, foundations and a fort, mostly unsigned and freely walkable.' },
    { n: 'The island on foot',
      d: 'No cars, sand lanes, a few hundred people, and an hour and a half to walk round the whole thing.' },
    { n: 'The Malay literary history',
      d: 'This island is where modern standard Malay was codified, which is a large claim for a small place.' },
    { n: 'Senggarang',
      d: 'Across the harbour, a stilt village with Chinese temples, which pairs with this in one morning.' }
  ],
  when: 'February to October. The northeast monsoon makes the crossing rough from November to January.',
  stay: 'Two hours.',
  move: 'Twenty minutes by boat from Tanjung Pinang, which has ferries from Singapore and Batam.',
  eat: 'Tanjung Pinang for seafood and otak-otak. There is very little on the island.'
},

'PAP-trikora': {
  intro: [
    'Puncak Trikora is four thousand seven hundred and thirty metres, in the Jayawijaya range east of the Baliem Valley, and it is one of the highest peaks in Indonesia after Puncak Jaya. It carried a small glacier into the 1960s which has since gone entirely, which makes it one of the clearest local records of ice loss in the tropics.',
    'Climbing it is a serious expedition rather than a trek. The approach is several days on foot from the end of the road beyond Wamena through high valleys, villages and then alpine grassland and rock, with the summit itself a scramble. Guides and porters come from the valley villages, permits are required, and the logistics are entirely dependent on local arrangement.',
    'The reason to come is as much the high valleys as the summit. Above about three thousand metres the Dani cultivation gives out and the country becomes tussock grass, bog and rock with endemic plants, and there are villages at the limit of agriculture where people live at altitudes that would be hard in the Andes. The security position in the Papuan highlands varies and should be checked seriously before planning anything here.'
  ],
  see: [
    { n: 'The summit',
      d: 'Four thousand seven hundred and thirty metres, a scramble at the top, several days in from the road.' },
    { n: 'The lost glacier',
      d: 'Present into the 1960s and now entirely gone, which makes this a reference point for tropical ice loss.' },
    { n: 'The high valleys',
      d: 'Above three thousand metres, tussock grass, bog and rock, with villages at the limit of cultivation.' },
    { n: 'The approach walk',
      d: 'Several days from the end of the road past Wamena, through Dani country and up out of it.' },
    { n: 'The endemic flora',
      d: 'Alpine plants above the treeline that exist only in the New Guinea highlands.' },
    { n: 'The permits and security',
      d: 'Both required and both variable. Check the current position before committing to anything.' }
  ],
  when: 'May to September is drier. It rains at altitude in most months and the weather closes in fast.',
  stay: 'Ten days for the full expedition.',
  move: 'Fly to Wamena, then road to the end of the track and several days on foot. Guides and porters from the valley.',
  eat: 'Carried and village food. Sweet potato above everything else.'
},

'YOG-ratu-boko': {
  intro: [
    'Ratu Boko is a site on a plateau a hundred and ninety-six metres above the Prambanan plain, three kilometres south of the temples, and it is not a temple: it is the remains of a fortified palace or monastic complex of the eighth and ninth centuries, with gates, terraces, bathing pools, a crematorium and a pendopo platform spread over sixteen hectares.',
    'It was built by a Buddhist dynasty and later used by the Hindu Sanjayas, which the material reflects: there are Buddhist stupa fragments and a Hindu lingga on the same site. The name means King Stork and comes from a local legend rather than from any historical ruler. The function is still argued about, with a palace, a monastery and a fortified retreat all proposed.',
    'What makes it worth the three-kilometre detour is the position. The double gateway at the top of the entrance stair, with the plain below and Prambanan and Merapi beyond, is the best sunset in central Java, and the site is spacious, grassy and almost empty compared with the temples below. The bathing pools in the eastern part, cut into the rock with water still in them, are the other good thing here.'
  ],
  see: [
    { n: 'The double gateway at sunset',
      d: 'At the top of the entrance stair, with the plain, Prambanan and Merapi beyond. The best evening in central Java.' },
    { n: 'The bathing pools',
      d: 'Cut into the rock in the eastern part of the site, with water still in them, and nobody there.' },
    { n: 'The pendopo platform',
      d: 'A large stone-paved terrace with the postholes of a vanished timber pavilion.' },
    { n: 'The Buddhist and Hindu mix',
      d: 'Stupa fragments and a lingga on the same site, which is what makes the function so argued about.' },
    { n: 'The crematorium',
      d: 'A terraced structure with a square well, identified as a crematorium, in the western part.' },
    { n: 'The space',
      d: 'Sixteen hectares of grass and ruins three kilometres from Prambanan, with a fraction of the visitors.' }
  ],
  when: 'May to September. Late afternoon for the light and the view, which is the reason to come.',
  stay: 'Ninety minutes.',
  move: 'Three kilometres south of Prambanan up a hill. A scooter or a short taxi; it is too far to walk comfortably.',
  eat: 'The restaurant at the site has the sunset view and charges for it. Prambanan or Yogyakarta otherwise.'
},

'FLO-riung': {
  intro: [
    'Riung is a small town on the north coast of Flores and the seventeen islands marine park lies directly offshore: a group of small limestone and coral islands in shallow water, with white beaches, mangrove and reef. There are more than seventeen; the name was chosen to match Indonesia’s independence day.',
    'It is the quiet counterpart to Komodo, which is six hours west. The boat trips are cheaper, the water is calmer because the islands are close in and sheltered, and there are no dragons and no crowds. A day out visits three or four islands with snorkelling stops, and the coral in the less-visited spots is in reasonable condition.',
    'The two particular things are the flying foxes and the beaches. A colony of large fruit bats roosts in the mangroves on Ontoloe, the biggest island, and leaves in a stream at dusk, which boats go out to watch. Rutong and Tiga have white sand and nobody on them. Ashore, Riung is a Muslim and Catholic fishing town with a few homestays, and the road east to Bajawa and west to Labuan Bajo is slow and good.'
  ],
  see: [
    { n: 'The flying foxes at dusk',
      d: 'A colony in the mangroves on Ontoloe leaving in a stream at sunset, watched from a boat.' },
    { n: 'The island day trip',
      d: 'Three or four islands with snorkelling stops, in calm sheltered water, and far cheaper than Komodo.' },
    { n: 'Rutong and Tiga',
      d: 'White sand beaches with nobody on them, which the boats stop at for swimming.' },
    { n: 'The snorkelling',
      d: 'Reasonable coral in the less-visited spots. Ask the boatman to go beyond the standard stops.' },
    { n: 'The town',
      d: 'A small Muslim and Catholic fishing town with a few homestays and no tourism infrastructure to speak of.' },
    { n: 'The road to Bajawa',
      d: 'Two and a half hours south through the hills, which is one of the better drives on Flores.' }
  ],
  when: 'April to November. The north coast is calmer than the south in any case.',
  stay: 'Two nights.',
  move: 'Two and a half hours north of Bajawa, or six hours from Labuan Bajo. Boats hired at the harbour by the day.',
  eat: 'Grilled fish at the homestays and the harbour warungs, and Flores coffee from the hills behind.'
},

'CJV-sangiran': {
  intro: [
    'Sangiran is a dome of uplifted sediment north of Solo in central Java, and it has produced more early hominin fossils than almost anywhere else on earth: about half of all known Homo erectus remains have come from this one site, over a hundred individuals, spanning from roughly one and a half million to two hundred thousand years ago.',
    'The first finds were made by Eugene Dubois in the 1890s and by von Koenigswald in the 1930s, and the fossils came out of the ground alongside the stone tools and the fauna, which is what makes the site scientifically valuable: the context is there. It is a UNESCO World Heritage site and the fossil beds are still being worked.',
    'The museum was rebuilt in 2011 and is good: three large halls taking you through the geology of the dome, the hominin sequence with casts and some originals, and the Pleistocene fauna including a full elephant skeleton and the horns of a giant buffalo. There is a dome viewpoint over the excavation landscape, which is farmland, and local people still find fossils in the fields and bring them in. The displays are clear and the whole thing is far better than its obscurity suggests.'
  ],
  see: [
    { n: 'The hominin hall',
      d: 'Casts and originals of Homo erectus material from this site, which is about half of everything known of the species.' },
    { n: 'The Pleistocene fauna',
      d: 'A full elephant skeleton, giant buffalo horns and the rest of the animal community these hominins lived with.' },
    { n: 'The geology hall',
      d: 'How the dome formed and why the fossil beds are exposed, which is the key to the whole site.' },
    { n: 'The dome viewpoint',
      d: 'Over the excavation landscape, which is farmland, and where the fossils are still coming out.' },
    { n: 'The Dubois and von Koenigswald story',
      d: 'The 1890s and 1930s excavations, covered properly, including the arguments.' },
    { n: 'The field finds',
      d: 'Local people still bring fossils in from the fields, and the museum displays the recent ones.' }
  ],
  when: 'Any month. The museum is indoors. Closed Mondays.',
  stay: 'Two hours.',
  move: 'Fifteen kilometres north of Solo. A car or a taxi; there is no useful public transport.',
  eat: 'Solo, for nasi liwet or the city’s serabi pancakes.'
},

'BLI-sanur': {
  intro: [
    'Sanur is on the east coast of southern Bali and it was the first beach resort on the island, developed from the 1960s with the Bali Beach Hotel, which was built with Japanese war reparations and was for a long time the only high-rise on Bali. A regulation limiting buildings to the height of a coconut palm followed, and it still applies.',
    'The character is quite different from the west coast. The beach faces east, so the sun rises over the water and the afternoon is shaded by the hotels; a reef about a kilometre offshore takes the swell, so the water is flat and shallow and there is almost no surf; and the clientele has always been older and quieter. A five-kilometre paved promenade runs the length of the beach with cafes along it and no traffic.',
    'Sanur is also where the boats to Nusa Penida, Lembongan and Lombok leave from, which is the main reason many people pass through. The town has a serious artistic history: Walter Spies, Le Mayeur and Rudolf Bonnet all lived here, and the Le Mayeur museum is the Belgian painter’s own house on the beach, kept as it was, with his work and his wife Ni Polok’s legong costumes. The Blanjong pillar, with an inscription of 914, is the oldest dated artefact on Bali.'
  ],
  see: [
    { n: 'The beach promenade',
      d: 'Five kilometres of paved path along the sand with no traffic and cafes the whole way. Best at dawn.' },
    { n: 'Sunrise',
      d: 'East-facing, over the water with Nusa Penida on the horizon, which is unusual for Bali.' },
    { n: 'The Le Mayeur Museum',
      d: 'The Belgian painter’s beachfront house, kept as it was, with his work and his wife’s dance costumes.' },
    { n: 'The Blanjong pillar',
      d: 'An inscription of 914 in Sanskrit and Old Balinese, the oldest dated object on the island, in a small temple.' },
    { n: 'The flat water',
      d: 'A reef a kilometre out takes the swell, so this is the easiest swimming in southern Bali.' },
    { n: 'The boat terminal',
      d: 'Fast boats to Nusa Penida, Lembongan and the Gilis, which is why many people come here at all.' }
  ],
  when: 'April to October. The water is calm all year because of the reef.',
  stay: 'Two nights, or one before a boat.',
  move: 'Twenty-five minutes from the airport. The promenade makes the whole strip walkable or cyclable.',
  eat: 'The Sindhu night market, which is local rather than tourist and is the best eating in Sanur.'
},

'MAL-saparua': {
  intro: [
    'The Lease Islands, Saparua, Haruku and Nusa Laut, lie east of Ambon in central Maluku, and they are the quiet spice islands: clove and nutmeg smallholdings, Dutch forts, villages that are strictly either Christian or Muslim by long arrangement, and almost no visitors at all.',
    'Saparua is the main one. Fort Duurstede, a Dutch fort of 1676 on a headland above the bay at Saparua town, is the landmark, and it is where Thomas Matulessy, known as Pattimura, led a rising against the Dutch in 1817 that briefly took the fort before being crushed. He is a national hero in Indonesia and there is a museum and a monument on the island.',
    'The social arrangement here is worth knowing about. Villages are paired across the Christian and Muslim divide in a relationship called pela, a sworn alliance of mutual obligation going back generations, and these alliances held through the Maluku violence of 1999 to 2002 in most places and were a significant factor in the peace. The islands also have good beaches, reef off Nusa Laut, and a traditional sasi system of seasonal harvest closure that is still enforced.'
  ],
  see: [
    { n: 'Fort Duurstede',
      d: 'A Dutch fort of 1676 on a headland above the bay, and the site of the 1817 Pattimura rising.' },
    { n: 'The Pattimura museum',
      d: 'For the national hero who led the rising, in his home village of Haria.' },
    { n: 'The pela alliances',
      d: 'Sworn relationships between Christian and Muslim villages, which held through the 1999 violence. Ask about them.' },
    { n: 'The clove and nutmeg groves',
      d: 'Smallholdings across all three islands, with the drying on mats in the villages.' },
    { n: 'Nusa Laut',
      d: 'The smallest of the three, with reef, a fort ruin and perhaps the best beaches in the group.' },
    { n: 'The sasi system',
      d: 'Seasonal closure of harvest areas by village decision, still enforced, and a working example of local management.' }
  ],
  when: 'September to April, the dry season here, which is the reverse of Java.',
  stay: 'Three nights.',
  move: 'Ferry or fast boat from Ambon, two to three hours. A motorbike or a bemo on the islands.',
  eat: 'Papeda with fish soup, which is the Maluku staple, and the clove-scented coffee.'
},

'BAN-sawarna': {
  intro: [
    'Sawarna is a village on the south coast of Banten, about six hours from Jakarta down a slow road, and it has the best stretch of beach within reach of the capital: several kilometres of white sand in a sequence of bays with limestone headlands between them, backed by rice fields and palms.',
    'It stayed obscure until the road improved in the 2000s and it is now a weekend destination for Jakarta, which means it is busy on Saturdays and almost empty on a Tuesday. The accommodation is homestays in the village, which is reached across a bamboo suspension bridge over a river, and there are no hotels of any size.',
    'The beaches have different characters. Tanjung Layar has two limestone pinnacles standing offshore like sails, which is the image of the place. Ciantir is the long sand beach with the surf, a right-hand reef break that works on a south swell and is for competent surfers. Legon Pari is quieter and round a headland. There are also several caves in the limestone behind the village, including Lalay, a bat cave you can walk into. The rips on all these beaches are serious.'
  ],
  see: [
    { n: 'Tanjung Layar',
      d: 'Two limestone pinnacles standing offshore like sails, with a rock shelf you can walk out on at low tide.' },
    { n: 'Ciantir beach',
      d: 'Several kilometres of white sand with a reef break at one end, and nothing built on most of it.' },
    { n: 'The bamboo bridge',
      d: 'The suspension bridge over the river into the village, which is how you arrive.' },
    { n: 'Legon Pari',
      d: 'Round the headland, quieter again, with a walk over the rocks to reach it.' },
    { n: 'Lalay cave',
      d: 'A limestone bat cave behind the village, walkable with a lamp and a guide.' },
    { n: 'The rips',
      d: 'Serious on all these beaches, with no lifeguards. Swim shallow and watch the water before getting in.' }
  ],
  when: 'May to September. The south coast is rough and wet from November to March. Weekdays, not weekends.',
  stay: 'Two nights.',
  move: 'Six to seven hours from Jakarta by road, or a train to Rangkasbitung then three hours. A scooter locally.',
  eat: 'Homestay food, and grilled fish at the warungs behind Ciantir.'
},

'SSW-selayar': {
  intro: [
    'Selayar is a long thin island off the southern tip of Sulawesi, and beyond it, a hundred kilometres further out, lies Takabonerate, the third largest atoll in the world after Kwajalein and Suvadiva, covering about two thousand two hundred square kilometres of reef, lagoon and small islands.',
    'Takabonerate is the reason to make the journey. It is an atoll complex of around twenty islands with a reef structure that is remarkable even by Indonesian standards: patch reefs, lagoons, walls and channels, with manta rays, reef sharks and large pelagics, and visibility that is regularly thirty metres. It is a national park and almost nobody dives it, because getting there takes two days from Makassar and the accommodation is homestays on Tinabo and Rajuni.',
    'Selayar itself is worth a stop. It has the Gong Nekara, a bronze drum of Vietnamese Dong Son origin about two thousand years old and the largest in Southeast Asia, kept in a village house, which is extraordinary evidence of how far the maritime trade reached. There are also good beaches on the west coast, a wall dive off the northern tip, and essentially no tourism.'
  ],
  see: [
    { n: 'Takabonerate',
      d: 'The third largest atoll in the world. Twenty islands, walls, lagoons and channels, and almost no divers.' },
    { n: 'The Gong Nekara',
      d: 'A two-thousand-year-old bronze Dong Son drum, the largest in Southeast Asia, kept in a village house on Selayar.' },
    { n: 'Tinabo island',
      d: 'In the atoll, with homestays, a turtle hatchery and blacktip pups in the shallows off the beach.' },
    { n: 'The west coast beaches',
      d: 'On Selayar, white sand with nothing on them, and a wall dive off the northern tip.' },
    { n: 'The journey',
      d: 'Two days from Makassar via Bira and a ferry, then a long boat. That is why the reefs are in this condition.' },
    { n: 'The reef structure',
      d: 'Patch reefs, lagoons and channels over two thousand square kilometres, which rewards several days aboard.' }
  ],
  when: 'April to October. Takabonerate is only reliably reachable in the calm season.',
  stay: 'A week, with five days at the atoll.',
  move: 'Ferry from Bira to Selayar, then a flight or a long boat to Takabonerate. Allow two days each way.',
  eat: 'Homestay food on the atoll islands, which is fish and rice. Carry anything else you want.'
},

'YOG-selo': {
  intro: [
    'Selo is a village at about fifteen hundred metres in the saddle between Merapi and Merbabu in central Java, and it is the base for climbing both. The saddle itself is farmland, growing tobacco and vegetables on terraces, with one volcano directly above the village to the south and the other to the north.',
    'Merbabu, at three thousand one hundred and forty-five metres, is the one most people climb. It is dormant, it has no volcanic hazard, and the ascent from Selo is five to seven hours on an open ridge with savannah and edelweyss above the treeline and, on a clear morning, a view that takes in Merapi, Sumbing, Sindoro, Lawu and Slamet. It is one of the best mountain walks in Java.',
    'Merapi from this side is the shorter and more contentious objective. The summit has been closed since the 2010 eruption and partial climbs to Pasar Bubar at about twenty-nine hundred metres depend entirely on the alert level. Selo also has the Gancik viewpoint, a short walk with both volcanoes, and a tobacco economy that is visible in the drying barns through the harvest.'
  ],
  see: [
    { n: 'Merbabu from Selo',
      d: 'Five to seven hours up an open ridge, with savannah and edelweiss above the treeline. The best walk in Java.' },
    { n: 'The five-volcano view',
      d: 'Merapi, Sumbing, Sindoro, Lawu and Slamet from the Merbabu summit on a clear morning.' },
    { n: 'Gancik viewpoint',
      d: 'A short walk from the village with both volcanoes in one view, for anyone not climbing.' },
    { n: 'Merapi’s north side',
      d: 'Shorter but closed above Pasar Bubar since 2010. Check the alert level and accept a prohibition.' },
    { n: 'The tobacco terraces',
      d: 'The saddle economy, with drying barns through the harvest, which is what the village actually does.' },
    { n: 'The cold',
      d: 'Fifteen hundred metres in the village and over three thousand on Merbabu. Frost on the summit in the dry season.' }
  ],
  when: 'May to September for climbing. The ridges are exposed and the weather closes in fast in the wet season.',
  stay: 'One night, with a midnight start for Merbabu.',
  move: 'Two hours from Yogyakarta or ninety minutes from Solo via Boyolali. Guides and porters in the village.',
  eat: 'Village homestay food, and the roadside sweetcorn and tempe, which is what the saddle grows.'
},

'CJV-semarang': {
  intro: [
    'Semarang is a port city of one and a half million on the north coast of central Java, and it has the best colonial quarter in Indonesia. Kota Lama, the old town, is about thirty hectares of Dutch commercial and administrative buildings from the eighteenth and nineteenth centuries, and a restoration programme from 2016 has brought most of it back into use.',
    'The Blenduk church of 1753 is the centre of it, with a copper dome and a Baroque organ, and around it are the old Dutch East Indies trading houses, the Marba building, the Spiegel store, and the Semarang Tawang station of 1914. The canal has been cleaned, the streets are cobbled and pedestrian in places, and the whole quarter works in a way it did not fifteen years ago.',
    'The city also has the best Chinese quarter in Java, with the Tay Kak Sie temple of 1746, a kilometre of lanes, and the Sam Poo Kong temple on the edge of the city, which commemorates Zheng He, the Ming admiral who called here in the fifteenth century, and is a remarkable mixture of Chinese and Javanese forms. Lawang Sewu, the 1907 Dutch railway headquarters, is a large and beautiful building with a difficult Japanese-occupation history.'
  ],
  see: [
    { n: 'Kota Lama',
      d: 'Thirty hectares of restored Dutch commercial buildings around the Blenduk church, cobbled and largely pedestrian.' },
    { n: 'Blenduk church',
      d: '1753, with a copper dome and a Baroque organ, in the middle of the old town.' },
    { n: 'Sam Poo Kong',
      d: 'A temple commemorating the Ming admiral Zheng He, mixing Chinese and Javanese architecture.' },
    { n: 'Lawang Sewu',
      d: 'The 1907 Dutch railway headquarters, large, beautiful, with a difficult occupation-era history in the basement.' },
    { n: 'The Chinese quarter',
      d: 'Around Tay Kak Sie temple of 1746, with a kilometre of lanes and the best lumpia in Indonesia.' },
    { n: 'Semarang Tawang station',
      d: '1914, a fine building on the edge of the old town, and still the main station.' }
  ],
  when: 'May to September. The north coast is hot and humid and the old town floods at high tides.',
  stay: 'Two nights.',
  move: 'Trains from Jakarta and Surabaya, or fly to Semarang. The old town and the Chinese quarter are walkable.',
  eat: 'Lumpia Semarang, a spring roll with bamboo shoot that is specific to the city, and tahu gimbal.'
},

'LBK-sembalun': {
  intro: [
    'Sembalun is a valley at about eleven hundred metres on the northeastern side of Rinjani, and it is the other trailhead for the mountain along with Senaru. The valley floor is a flat basin of garlic, strawberry and vegetable fields ringed by ridges, which is unusual in Lombok and makes it look more like a Himalayan valley than an Indonesian one.',
    'The Sembalun route up Rinjani is longer than Senaru but gentler for the first day, going up an open grass ridge with the valley behind you the whole way, which most trekkers prefer. It is also the route for the summit, because the crater rim camp on this side is closer to the summit push.',
    'The valley is worth a day on its own. Bukit Pergasingan, a ridge directly above the village, is a two-hour climb to a viewpoint with the whole patchwork of fields below and Rinjani above, and it is one of the best short walks in Indonesia. There are hot springs, waterfalls, a traditional Sasak hamlet, and the garlic harvest, which is what the valley smells of in season. Nights here are cold.'
  ],
  see: [
    { n: 'Bukit Pergasingan',
      d: 'Two hours up a ridge above the village with the whole field patchwork below and Rinjani above.' },
    { n: 'The Sembalun Rinjani route',
      d: 'Longer than Senaru but gentler on the first day, up an open grass ridge, and closer to the summit camp.' },
    { n: 'The valley floor',
      d: 'A flat basin of garlic, strawberry and vegetable fields ringed by ridges, which looks nothing like the rest of Lombok.' },
    { n: 'The garlic harvest',
      d: 'Which is what the whole valley smells of in season, and is the main crop.' },
    { n: 'Sembalun Bumbung',
      d: 'A traditional Sasak hamlet in the valley with thatched houses and a rice barn.' },
    { n: 'The cold',
      d: 'Eleven hundred metres and genuinely cold at night, which surprises people who came from the beach.' }
  ],
  when: 'April to December. The Rinjani route closes roughly January to March and for volcanic activity.',
  stay: 'Two nights, or one before a trek.',
  move: 'Three hours from Mataram or two from the east coast. Guides and porters in the village.',
  eat: 'Homestay food, and the valley strawberries, which are grown at this altitude and are sold at the roadside.'
},

'EJV-sempu': {
  intro: [
    'Sempu is a small island nature reserve off the south coast of east Java, about three kilometres from the fishing village of Sendang Biru, and the thing people go for is Segara Anakan, a lagoon in the middle of the island connected to the open sea through a gap in the rock so that the water is calm inside while the Indian Ocean breaks outside.',
    'Getting to it is a walk of about two kilometres through forest from the landing on the north side, and the honest description is that it is mud: knee-deep in places in the wet season, with roots and fallen trees, and it takes an hour and a half each way. The lagoon at the end is worth it, a basin of turquoise water with white sand and the sea coming through the gap.',
    'The island is a strict nature reserve, which means permits are required from the conservation office at Sendang Biru and camping, which was previously common, has been restricted because of rubbish and damage. Those restrictions have changed more than once and should be confirmed before going. Sendang Biru itself is a working fishing village with a tuna landing and a market, and Goa Cina beach next door is a good stop.'
  ],
  see: [
    { n: 'Segara Anakan',
      d: 'A lagoon with a gap to the open sea, so the water is calm inside while the ocean breaks outside.' },
    { n: 'The forest walk',
      d: 'Two kilometres of mud, roots and fallen trees, ninety minutes each way, which is the whole access.' },
    { n: 'The permit',
      d: 'Required from the conservation office at Sendang Biru. Camping rules have changed repeatedly; confirm first.' },
    { n: 'Sendang Biru',
      d: 'The fishing village opposite, with a tuna landing and a market, which is worth an hour.' },
    { n: 'Goa Cina',
      d: 'A beach next door with a cave and a rock stack, reachable by road and much easier.' },
    { n: 'The reserve status',
      d: 'Strict, and the restrictions exist because previous camping left the lagoon in a bad state.' }
  ],
  when: 'June to September. The mud is far worse in the wet season and the crossing is weather dependent.',
  stay: 'A long day from Malang.',
  move: 'Three hours south of Malang to Sendang Biru, then fifteen minutes by boat. Permit from the conservation office.',
  eat: 'Sendang Biru, where the fish comes off the boats, and the warungs at Goa Cina.'
},

'LBK-senggigi': {
  intro: [
    'Senggigi is the original beach resort strip on Lombok, on the west coast twelve kilometres north of Mataram, developed from the 1980s as the island’s answer to Kuta. It is a string of bays with grey and black sand, headlands between them, and Bali visible across the strait with Agung behind it.',
    'It has been overtaken. The Gilis took the backpackers, Kuta Lombok took the surfers, and a 2018 earthquake that killed over five hundred people on the island damaged hotels and cut visitor numbers badly. The strip now has a slightly faded quality, with some good hotels, some closed ones and far fewer people than it was built for.',
    'That makes it quiet and cheap, which some people will take as a recommendation. The beaches are reasonable rather than good, the swimming is calm because the coast is sheltered, and the snorkelling off the headlands is better than expected. Batu Bolong temple, a Hindu temple on a rock with a hole through it, faces Agung across the water and is the place to be at sunset. The main practical use of Senggigi is as a base for the Gili boats from Bangsal and the west coast road north.'
  ],
  see: [
    { n: 'Batu Bolong temple',
      d: 'A Hindu temple on a rock with a hole through it, facing Agung across the strait. The sunset spot.' },
    { n: 'Sunset over Bali',
      d: 'With Agung on the horizon, which is the one thing this coast does better than anywhere on Lombok.' },
    { n: 'Snorkelling the headlands',
      d: 'Better than the beaches suggest, with coral off the points between the bays.' },
    { n: 'Malimbu and Nipah',
      d: 'Viewpoints and bays north along the coast road, with the Gilis offshore and almost nothing built.' },
    { n: 'The Gili boats',
      d: 'From Bangsal, thirty minutes north, which is the main practical reason to be based here.' },
    { n: 'The 2018 earthquake',
      d: 'Which killed over five hundred people on the island and is why the strip is quieter than it was built for.' }
  ],
  when: 'April to October. The west coast is sheltered and calm most of the year.',
  stay: 'Two nights, as a base.',
  move: 'Forty-five minutes from Lombok airport, twenty from Mataram. A scooter for the coast road north.',
  eat: 'Ayam taliwang and plecing kangkung at the local warungs rather than the hotel restaurants.'
},

'MAL-seram': {
  intro: [
    'Seram is the largest island in Maluku, about seventeen thousand square kilometres, and it is mountainous, forested and almost empty: a population of under half a million, a single road round part of the coast, and an interior of mountains to three thousand metres with no roads at all.',
    'Manusela National Park covers about a hundred and eighty-nine thousand hectares in the middle of the island, from sea level to the summit of Binaiya at three thousand and twenty-seven metres, and it holds the Seram endemics: the salmon-crested cockatoo, the purple-naped lory, the Moluccan king parrot and a great many more. The bird endemism here is among the highest in Indonesia.',
    'The park also has the Nuaulu and other interior peoples, who were historically headhunters and who retain their own practices, and a cross-island trek from the south coast to the north over the Binaiya massif that takes seven to ten days with guides and is one of the hardest and least-travelled walks in the country. Most visitors see the north coast at Sawai and Ora, which is spectacular and far easier. The cockatoo is heavily trapped for the bird trade and is now rare in accessible areas.'
  ],
  see: [
    { n: 'The north coast at Sawai and Ora',
      d: 'Overwater cabins, a reef wall a few metres out and the park mountains rising straight up behind.' },
    { n: 'The Binaiya trek',
      d: 'Seven to ten days across the island over a three-thousand-metre massif. One of the hardest walks in Indonesia.' },
    { n: 'The birds',
      d: 'Among the highest endemism in Indonesia, including the salmon-crested cockatoo and the purple-naped lory.' },
    { n: 'The Nuaulu',
      d: 'Interior people with their own practices, reached on the cross-island route, and best approached through a guide.' },
    { n: 'The Lumah Matai spring',
      d: 'Fresh water flowing into the sea on the north coast, where you swim in cold fresh over warm salt.' },
    { n: 'The bat caves',
      d: 'In the coastal cliffs near Sawai, with thousands of fruit bats leaving at dusk.' }
  ],
  when: 'September to April, the dry season here, which is the reverse of Java.',
  stay: 'Four nights for the coast, ten days for the trek.',
  move: 'Ferry from Ambon to Amahai or Waipirit, then road. Guides for the park are arranged at Sawai or Wahai.',
  eat: 'Papeda and fish soup, which is the Maluku staple, and sago in every form.'
},

'RIA-siak': {
  intro: [
    'Siak Sri Indrapura is a town on the Siak river in Riau, upstream from Pekanbaru, and it was the capital of the Sultanate of Siak, which from 1723 controlled the river trade of eastern Sumatra and was wealthy on timber, rubber and oil. The palace is the reason to come.',
    'Istana Siak, finished in 1893, is a two-storey building in an eclectic European style with Moorish arches and Dutch tiling, commissioned by the eleventh sultan after a visit to Europe, and it is in good condition. Inside are the regalia, the thrones, a collection of German and Dutch furniture, and a Komet, a disc-playing music box of which there are said to be only two in the world, which is still played for visitors.',
    'Around it are the Syahabuddin mosque of 1926, the sultan’s tomb, a Dutch-era court building and a riverside walk. The town is small, almost nobody visits, and the whole thing takes half a day. The journey up the river from Pekanbaru, which is how the sultanate was reached, can be done by speedboat in about two hours and is more interesting than the road. The oil economy that replaced the sultanate’s is visible the whole way.'
  ],
  see: [
    { n: 'Istana Siak',
      d: 'An 1893 palace in an eclectic European style with Moorish arches, in good condition, with the regalia inside.' },
    { n: 'The Komet music box',
      d: 'A disc-playing music box said to be one of two in the world, still played for visitors in the palace.' },
    { n: 'The Syahabuddin mosque',
      d: '1926, beside the palace, with the sultan’s tomb in the grounds.' },
    { n: 'The river journey',
      d: 'Two hours by speedboat up from Pekanbaru, which is how the sultanate was reached and is better than the road.' },
    { n: 'The riverside',
      d: 'A walk along the Siak with the palace behind and the river traffic going past.' },
    { n: 'The Dutch court building',
      d: 'From the colonial administration, which took over the sultanate’s external affairs in 1858.' }
  ],
  when: 'May to September is marginally drier. Riau is hot and humid year round and hazy in the fire season.',
  stay: 'Half a day, or a night.',
  move: 'Two hours by speedboat or three by road from Pekanbaru.',
  eat: 'Malay food in the town, and Pekanbaru for the Riau specialties including asam pedas.'
},

'WSU-siberut': {
  intro: [
    'Siberut is the largest of the Mentawai Islands, about four thousand square kilometres, and it has been separated from Sumatra long enough that the wildlife and the people both diverged: there are four endemic primates and the Mentawai have their own language, religion and tattooing tradition.',
    'The interior is the reason to come rather than the surf, which is on the outer reefs. Clan groups live in uma, longhouses on posts along the rivers, and the sikerei, who are shamans and healers, still practise. Tattooing covers the whole body in geometric patterns applied with a needle and soot, and it is one of the oldest continuous tattoo traditions anywhere. All of this survived a long campaign by the Indonesian state and the missions to end it, which is part of the story.',
    'Trekking in means a boat from Muara Siberut up a river, then walking: three to seven days, through sago swamp and rainforest, wet, muddy, with river crossings and leeches, staying in uma. It is organised through guides at Muara Siberut and it is not a comfortable trip. The reward is spending time in a place that has been less changed than almost anywhere in Indonesia. A UNESCO biosphere reserve covers the western half of the island.'
  ],
  see: [
    { n: 'A clan uma',
      d: 'A longhouse on posts along a river, with animal skulls on the walls, which is the centre of Mentawai life.' },
    { n: 'The sikerei',
      d: 'Shamans and healers, tattooed, still practising, whose role survived a long campaign to end it.' },
    { n: 'The tattooing',
      d: 'Full-body geometric work with a needle and soot, one of the oldest continuous traditions in the world.' },
    { n: 'The endemic primates',
      d: 'Four species found nowhere else, including the Kloss gibbon and the Siberut macaque, all threatened.' },
    { n: 'Sago processing',
      d: 'The staple, beaten out of the palm pith, which is the basis of the whole interior economy.' },
    { n: 'The trek',
      d: 'Three to seven days, wet and muddy with river crossings and leeches. Uncomfortable and the reason to come.' }
  ],
  when: 'April to October is marginally drier. It rains here in every month and the interior is always muddy.',
  stay: 'A week.',
  move: 'An overnight ferry from Padang to Muara Siberut, ten to twelve hours. Guides arranged in the town.',
  eat: 'Sago, taro, fish and whatever is caught, cooked in bamboo. Carry what else you want.'
},

'NSW-siladen': {
  intro: [
    'Siladen is a small island in the Bunaken marine park, about half an hour from Manado, and it is the quieter alternative to Bunaken itself: a sand island a few hundred metres across with a village of a few hundred people, two or three dive resorts, and a beach that is better than anything on Bunaken.',
    'The diving is the same park and much of it is the same wall: a drop-off that falls from the shallows to over a thousand metres, covered in sponge and gorgonian, with turtles in unusual numbers. Siladen’s own house reef is good and the sites on the island’s north and east sides are less dived than the Bunaken ones.',
    'Manado Tua, the third significant island in the park, is the extinct volcano cone that forms the backdrop to every photograph of the area. It rises to about eight hundred metres and can be climbed in three or four hours from the village at the bottom, through forest and then scrub, with the whole park and the Minahasan peninsula from the top. Almost nobody does it, and it is the best non-diving thing in the park.'
  ],
  see: [
    { n: 'The Siladen house reef',
      d: 'A wall straight off the beach, less dived than the Bunaken sites, with turtles and good sponge growth.' },
    { n: 'The beach',
      d: 'White sand, better than anything on Bunaken, and the main reason to choose this island.' },
    { n: 'Manado Tua',
      d: 'The extinct cone that backs every photograph of the park. Three or four hours up and almost nobody does it.' },
    { n: 'The turtles',
      d: 'Green and hawksbill in numbers throughout the park, and visible on a snorkel as well as a dive.' },
    { n: 'The village',
      d: 'A few hundred people on a few hundred metres of island, which is the whole settlement.' },
    { n: 'Lembeh',
      d: 'Ninety minutes across Manado, the muck diving, which is the usual pairing with this.' }
  ],
  when: 'March to October for visibility. Divable all year; December to February is wettest.',
  stay: 'Four nights.',
  move: 'Thirty minutes by boat from Manado. Resorts arrange transfers; there is no scheduled service.',
  eat: 'At the resort. Manado food is the hottest in Indonesia and the resorts tone it down unless you ask.'
},

'JKT-sunda-kelapa': {
  intro: [
    'Sunda Kelapa is the old harbour of Jakarta, north of Kota Tua, and it is the reason the city exists. It was the port of the Sundanese kingdom of Pajajaran, taken by Muslim forces in 1527 and renamed Jayakarta, then taken by the Dutch in 1619 and rebuilt as Batavia. It has been a working harbour for five hundred years and it still is.',
    'What makes it extraordinary is the boats. A kilometre of quay is lined with pinisi, wooden two-masted Bugis cargo schooners built on the coast of Sulawesi, and they are loaded and unloaded by hand: men carrying sacks and timber up and down planks between the ship and the quay, which is how it has always been done. These are not museum pieces; they carry cargo around the archipelago and come here to load.',
    'You can walk the quay freely, and a boatman will take you out between the hulls for a small fee, which is the better way to see them. The Maritime Museum is in the old VOC warehouses beside the harbour, with the trade and the shipbuilding, and the Menara Syahbandar, a lookout tower of 1839, stands next to it. The harbour is hot, dusty and working, and it is the single best thing in Jakarta.'
  ],
  see: [
    { n: 'The pinisi quay',
      d: 'A kilometre of wooden Bugis schooners loaded by hand. Working ships, not exhibits, and the best thing in Jakarta.' },
    { n: 'A boat among the hulls',
      d: 'A boatman will take you out between them for a small fee, which is how to see the scale of them.' },
    { n: 'The Maritime Museum',
      d: 'In the old VOC warehouses beside the harbour, with the trade and the shipbuilding that built the city.' },
    { n: 'Menara Syahbandar',
      d: 'An 1839 harbourmaster’s lookout tower, climbable, with the harbour and the old warehouses below.' },
    { n: 'The hand loading',
      d: 'Men carrying sacks and timber up planks, which is how cargo has moved here for five hundred years.' },
    { n: 'Kota Tua',
      d: 'A kilometre south, the Dutch old town, which pairs with this in one morning.' }
  ],
  when: 'May to September. Early morning, before the heat, when the loading is heaviest.',
  stay: 'Two hours.',
  move: 'A kilometre north of Kota Tua station. An ojek or a short taxi; walking the main road is unpleasant.',
  eat: 'Glodok, twenty minutes south, for the best street food in Jakarta.'
},

'EJV-surabaya': {
  intro: [
    'Surabaya is the second city of Indonesia with about three million people, and it is a port and industrial city rather than a tourist one. It is also where the independence war effectively started: in November 1945 Indonesian irregulars fought British and Indian troops here for three weeks in a battle that killed thousands and convinced the Dutch that reoccupation would be costly. 10 November is Heroes Day nationally.',
    'The House of Sampoerna is the best thing to visit: a 1858 Dutch building that became a kretek cigarette factory, with a museum and a working production floor where several hundred women hand-roll clove cigarettes at a rate of about three hundred and fifty an hour, which you watch from a gallery. It is a remarkable and slightly uncomfortable thing to see.',
    'Beyond that there is the Arab quarter around the Ampel mosque, which is a pilgrimage site for one of the nine saints who brought Islam to Java and has a market of a dense and specific character; the submarine Pasopati, a Soviet-built vessel beached in the middle of the city as a museum; and the colonial quarter around Jembatan Merah. The city is hot, flat and congested, and most visitors are passing through to Bromo or Malang.'
  ],
  see: [
    { n: 'The House of Sampoerna',
      d: 'A kretek factory with a gallery over the floor where hundreds of women hand-roll clove cigarettes.' },
    { n: 'The Ampel mosque quarter',
      d: 'A pilgrimage site for one of the nine saints of Javanese Islam, with a dense Arab-quarter market around it.' },
    { n: 'Submarine Pasopati',
      d: 'A Soviet-built submarine beached in the middle of the city, which you walk through.' },
    { n: 'The 1945 history',
      d: 'Where the independence war effectively began, with the Heroes Monument and 10 November as a national day.' },
    { n: 'Jembatan Merah',
      d: 'The colonial quarter around the Red Bridge, with Dutch commercial buildings in varying repair.' },
    { n: 'Rawon and rujak cingur',
      d: 'The city’s dishes: black beef soup, and a salad of fruit, vegetables and cow’s lip with shrimp paste.' }
  ],
  when: 'May to September. Surabaya is one of the hottest cities in Java at any time of year.',
  stay: 'One night, usually in transit.',
  move: 'Fly to Juanda, or trains from Jakarta and Yogyakarta. Ride-hailing; the traffic is heavy.',
  eat: 'Rawon, and rujak cingur, which is a Surabaya dish and is an acquired taste worth acquiring.'
},

'JKT-taman-mini': {
  intro: [
    'Taman Mini Indonesia Indah is a hundred-and-fifty-hectare park in east Jakarta opened in 1975, in which each of Indonesia’s provinces has a pavilion built in its own traditional architecture around a lake shaped as a map of the archipelago. It was a Suharto-era project driven by his wife and it is a deliberate statement of national unity across enormous diversity.',
    'How you read that is part of the visit. The park presents a curated and politically convenient version of regional culture, and the critique of it is well established: traditions smoothed into display, difficult histories left out. It is also, straightforwardly, the only place where you can see accurate full-scale reconstructions of a Toraja tongkonan, a Minangkabau rumah gadang, a Dayak longhouse and a Papuan honai within a few hundred metres of each other.',
    'For anyone travelling widely in Indonesia it is a useful orientation either before or after. There are also several good museums on the site, including the Indonesia Museum with regional material culture, a transport museum, a stamp museum and an orchid garden, plus a cable car over the lake. It was renovated substantially for 2023 and the grounds are in better condition than they were.'
  ],
  see: [
    { n: 'The provincial pavilions',
      d: 'Full-scale traditional architecture from every province within a few hundred metres, which exists nowhere else.' },
    { n: 'The Indonesia Museum',
      d: 'Regional material culture arranged by theme, which is the best single display in the park.' },
    { n: 'The archipelago lake',
      d: 'A map of Indonesia built as islands in water, seen properly from the cable car.' },
    { n: 'The Papuan and Dayak houses',
      d: 'Accurate reconstructions of buildings most visitors will never get to the real versions of.' },
    { n: 'The cable car',
      d: 'Over the lake, which gives the whole layout and is the quickest way to orient yourself.' },
    { n: 'The politics of it',
      d: 'A Suharto-era statement of unity with a well-established critique. Worth holding in mind while you look.' }
  ],
  when: 'May to September. Weekdays; the weekend is very busy with Jakarta families.',
  stay: 'Half a day.',
  move: 'In east Jakarta, forty minutes from the centre by road or on the LRT. The park is large; there is a shuttle.',
  eat: 'Food courts in the park with regional dishes, which is on-theme and reasonable.'
},

'NSU-tangkahan': {
  intro: [
    'Tangkahan is a village on the eastern edge of Gunung Leuser two hours from Bukit Lawang, and it is the quiet alternative to it. The forest here is the same national park, the river is the same clear mountain water, and the difference is that there are no habituated orangutans and consequently almost no visitors.',
    'What is here is a Conservation Response Unit: seven elephants, formerly working logging animals, now used with their mahouts for forest patrols against poaching and illegal clearing. Visitors can walk with them in the forest and bathe them in the river, which is a genuine conservation programme rather than a riding operation, and the elephant riding that used to be offered has been stopped.',
    'The village itself was a logging community that switched to conservation and ecotourism in the early 2000s, which is a decision the community made collectively and which they will tell you about. There are river walks, tubing on the Batang Serangan, a bat cave, hot springs on the opposite bank, and jungle treks of one to three days where sighting rates for wildlife are lower than at Bukit Lawang but the forest is better and you will not meet anybody.'
  ],
  see: [
    { n: 'The Conservation Response Unit',
      d: 'Seven former logging elephants used for anti-poaching patrols, which you can walk with and bathe.' },
    { n: 'Bathing the elephants',
      d: 'In the river with the mahouts, which is part of the animals’ routine rather than a show.' },
    { n: 'Jungle treks',
      d: 'One to three days in the same park as Bukit Lawang, with lower sighting rates and nobody else on the trail.' },
    { n: 'Tubing the Batang Serangan',
      d: 'Down the clear mountain river between forest banks, which is what the village does for fun.' },
    { n: 'The hot springs',
      d: 'Across the river, reached by a hanging bridge, with pools in the forest.' },
    { n: 'The village decision',
      d: 'A logging community that switched to conservation in the early 2000s. Ask about it; they are proud of it.' }
  ],
  when: 'May to September is drier. It rains here in most months and the river rises fast.',
  stay: 'Two nights.',
  move: 'Four hours from Medan, or two from Bukit Lawang on a rough road. Guides and the elephant programme in the village.',
  eat: 'Guesthouse food along the river, which is simple and good.'
},

'LPG-kiluan': {
  intro: [
    'Teluk Kiluan is a bay on the south coast of Lampung, about four hours from Bandar Lampung down a rough road, and it is one of the most reliable places in Indonesia to see wild dolphins. Spinner and bottlenose dolphins feed in the deep water just outside the bay and are seen on most mornings.',
    'The arrangement is simple and slightly alarming: you go out at six in the morning in a jukung, a narrow outrigger canoe with a small outboard, sitting one behind the other, into open ocean swell, and the dolphins come to the boat. Spinners travel in groups of dozens and sometimes hundreds and will bow-ride. Life jackets are provided. People who do not like small boats should know what they are signing up for.',
    'The bay itself is a horseshoe with a small island, Kelapa, that you can wade or swim to at low tide and which has a lagoon on its far side with a rock pool. There are homestays in the village, a laguna on the next headland, and essentially no development. The road in is the deterrent and the reason it stays as it is.'
  ],
  see: [
    { n: 'The dolphins',
      d: 'Spinners and bottlenose in deep water outside the bay, seen on most mornings from a small outrigger.' },
    { n: 'The jukung trip',
      d: 'Six in the morning, one behind the other in a narrow canoe in ocean swell. Know what you are getting into.' },
    { n: 'Kelapa island',
      d: 'Waded or swum to at low tide, with a lagoon and a rock pool on the far side.' },
    { n: 'The laguna',
      d: 'On the next headland, a sheltered pool between rocks, with a short walk over the point.' },
    { n: 'Snorkelling in the bay',
      d: 'Reasonable coral in the sheltered water inside the horseshoe.' },
    { n: 'The road in',
      d: 'Four hours and rough, which is the deterrent and the reason nothing is built here.' }
  ],
  when: 'April to October. The dolphins are present most of the year; the sea is too rough to go out from December to February.',
  stay: 'Two nights.',
  move: 'Four hours from Bandar Lampung on a rough road. Homestays arrange the boat the evening before.',
  eat: 'Homestay food, which is fish and rice, and the Lampung coffee.'
},

'RIA-anambas': {
  intro: [
    'The Anambas Islands are an archipelago of around two hundred and fifty islands in the South China Sea between Borneo and the Malay peninsula, administratively part of Riau Islands province, and they are about as remote as anywhere in western Indonesia. The population is around fifty thousand, mostly on three islands.',
    'The water is the reason to go: clear, warm, with reef in good condition because almost nobody dives it and the fishing pressure is low, and granite islands with white beaches of the kind the Thai islands had forty years ago. A CNN travel list named them the best tropical islands in Asia in 2013, which brought a certain amount of attention and almost no infrastructure.',
    'Getting there is the whole difficulty. There are flights from Batam and Tanjung Pinang to Letung or Matak with limited frequency, and a ferry from Tanjung Pinang that takes around ten hours. Accommodation is a handful of homestays and one or two small resorts. There are no dive operators of any scale, so diving means arranging a boat and bringing your own kit, and snorkelling is what most visitors do. Bawah Reserve, a private resort on its own lagoon, is the one high-end option and is expensive.'
  ],
  see: [
    { n: 'The reefs',
      d: 'In good condition because almost nobody dives them and the fishing pressure is low. Snorkelling off the beach.' },
    { n: 'The granite islands',
      d: 'White beaches and rounded boulders, which is what the Thai islands looked like forty years ago.' },
    { n: 'Bawah',
      d: 'A private island resort on its own lagoon, expensive, and the only high-end accommodation in the group.' },
    { n: 'Temburun waterfall',
      d: 'A tiered fall on Siantan island dropping to the sea, reached by boat and a short walk.' },
    { n: 'Island hopping by local boat',
      d: 'Arranged with fishermen rather than operators, which is the only way to get around.' },
    { n: 'The journey',
      d: 'Limited flights from Batam, or a ten-hour ferry. Build in spare days; both get cancelled.' }
  ],
  when: 'March to October. The northeast monsoon makes the sea rough and the crossings unreliable from November to February.',
  stay: 'A week, with spare days for transport.',
  move: 'Flights from Batam or Tanjung Pinang to Letung or Matak, or a ten-hour ferry. Boats hired locally.',
  eat: 'Homestay food and fish. Bring anything else you want; supply on the islands is limited.'
},

'BAN-baduy': {
  intro: [
    'The Baduy are a community of about twelve thousand people in the hills of southern Banten, three hours from Jakarta, who have maintained a deliberate separation from the modern world for several centuries. They are divided into the Baduy Dalam, the inner group of around a thousand people in three villages, and the Baduy Luar, the outer group in several dozen.',
    'The inner villages are governed by strict rules: no electricity, no motorised transport, no soap or detergent in the rivers, no shoes, no modern building materials, and no photography of any kind. Outsiders may visit with a guide and must walk in, which takes three to five hours on a steep path, and must follow the same restrictions while there. The outer villages are less strict and allow photography and some modern goods.',
    'This is not a tourist attraction and should not be approached as one. The usual arrangement is a one or two night trek with a Baduy Luar guide, staying in a house, with an understanding that you are a guest under rules that are not negotiable. The Baduy weave their own cloth, farm dry rice on a swidden cycle, and make a palm sugar that is sold outside. They also walk to Jakarta, barefoot, on an annual delegation to the provincial government.'
  ],
  see: [
    { n: 'The walk in',
      d: 'Three to five hours on a steep path with a Baduy guide. There is no vehicle access to the inner villages.' },
    { n: 'Staying in a house',
      d: 'In a Baduy Luar or, with permission, an inner village, under the community’s rules rather than yours.' },
    { n: 'The weaving',
      d: 'Hand-woven cloth in dark blue and white, made in the villages and one of the few things sold outside.' },
    { n: 'The rules',
      d: 'No photography in the inner villages, no soap in the rivers, no shoes, no motor transport. Not negotiable.' },
    { n: 'The palm sugar',
      d: 'Made in the villages from palm sap and sold at the edge of the territory.' },
    { n: 'The annual walk to Jakarta',
      d: 'A delegation walks to the provincial government barefoot each year, which is worth reading about.' }
  ],
  when: 'May to September. The paths are mud in the wet season. Avoid the Kawalu period, roughly February to April, when outsiders are not admitted.',
  stay: 'Two days and one night.',
  move: 'Three hours from Jakarta to Ciboleger via Rangkasbitung, then on foot. A Baduy guide is required.',
  eat: 'Whatever the household cooks. Carry your own water bottles out again; there is no waste disposal.'
},

'SSU-musi': {
  intro: [
    'The Musi is the main river of south Sumatra, seven hundred and fifty kilometres long, and Palembang sits on it fifty kilometres upstream from the sea. For six centuries this river was the reason Srivijaya existed: it gave access to the interior and to the Malacca Strait at the same time, and the empire was essentially a river-mouth state.',
    'What you do now is go out on it in a boat. The stretch through Palembang passes under the Ampera bridge of 1965, past floating houses, timber yards, the old Dutch warehouses, markets that operate from boats, and Kemaro island with its Chinese temple. Boats are hired at the Benteng Kuto Besak quay by the hour.',
    'The river is also how you reach the one substantial Srivijaya-period site in the area, Bukit Siguntang, and the kampung Al Munawar, a district of Arab merchant houses on the far bank from the eighteenth and nineteenth centuries, several of them open. The pempek sellers work from boats as well as from stalls. Sunset from a boat with the bridge lit is the standard and best way to see Palembang, and it costs very little.'
  ],
  see: [
    { n: 'A boat at sunset',
      d: 'Hired by the hour at the Benteng Kuto Besak quay, under the lit Ampera bridge. The best thing in Palembang.' },
    { n: 'Kampung Al Munawar',
      d: 'A district of eighteenth and nineteenth-century Arab merchant houses on the far bank, several open to visit.' },
    { n: 'Kemaro island',
      d: 'A river island with a Chinese temple and a pagoda, and a legend about a prince and a princess.' },
    { n: 'The floating houses',
      d: 'Rakit, built on bamboo floats along the banks, which is how a good many people here still live.' },
    { n: 'The boat markets',
      d: 'Produce and cooked food traded from boats, which is the older form of the city’s commerce.' },
    { n: 'Bukit Siguntang',
      d: 'The main Srivijaya site in the city, a low hill with a large Buddha and royal graves.' }
  ],
  when: 'May to September. The river is high and muddy in the wet season.',
  stay: 'An evening, or half a day with the sites.',
  move: 'Boats are hired at the Benteng Kuto Besak quay in central Palembang by the hour.',
  eat: 'Pempek, from a boat seller if you can, and tekwan. Both are specifically Palembang.'
},

'SSU-pasemah': {
  intro: [
    'The Pasemah plateau sits at around a thousand metres on the flanks of Mount Dempo in south Sumatra, and it is scattered with megalithic sculpture of a kind found nowhere else in Indonesia: carved boulders of human figures, often riding elephants or buffalo, with helmets, bracelets and bulging eyes, dated to somewhere in the first millennium BC or the early centuries AD.',
    'The figures are unlike anything in Java or Bali. They are carved in the round from volcanic boulders, muscular, with a compressed crouching posture, and some of them appear to show figures wearing what have been interpreted as bronze drums on their backs, which would connect them to the Dong Son culture of northern Vietnam and the maritime trade of that period.',
    'They stand in fields and gardens around the villages of Tegurwangi, Belumai and Pagar Alam, mostly unfenced and unguarded, which means a visit involves a local guide walking you between them across smallholdings. There are also stone chamber graves with painted interiors at Tegurwangi. Almost nobody comes, there is no interpretation on site, and the Pagar Alam area has tea plantations, waterfalls and Dempo itself as the other reasons to be there.'
  ],
  see: [
    { n: 'The Tegurwangi figures',
      d: 'Carved boulders of crouching human figures, some with elephants and buffalo, standing in fields.' },
    { n: 'The chamber graves',
      d: 'Stone-lined graves with painted interiors at Tegurwangi, which are unroofed and can be looked into.' },
    { n: 'The Dong Son connection',
      d: 'Figures apparently carrying bronze drums, which links these carvings to northern Vietnam and the maritime trade.' },
    { n: 'The village setting',
      d: 'Most of the stones are in gardens and smallholdings, unfenced, and reached with a local guide.' },
    { n: 'Pagar Alam',
      d: 'The town, with tea plantations around it, and the base for the whole plateau.' },
    { n: 'Mount Dempo',
      d: 'Three thousand one hundred and seventy-three metres above the plateau, climbable, with a crater lake.' }
  ],
  when: 'May to September. The plateau is cool at a thousand metres and wet much of the year.',
  stay: 'Two nights at Pagar Alam.',
  move: 'Seven hours from Palembang by road, or fly to Pagar Alam. A local guide to find the stones.',
  eat: 'Pagar Alam, which has simple places, and the local tea and coffee.'
},

'LBK-sasak': {
  intro: [
    'The Sasak are the people of Lombok, about eighty-five per cent of the island’s population, Muslim, with their own language and a distinctive village architecture: thatched houses with walls of woven bamboo and a floor of packed earth mixed with buffalo dung, and separate raised rice barns, the lumbung, with a curved roof that has become the island’s architectural symbol.',
    'Two villages are set up for visitors, Sade and Ende, both on the main road between Praya and Kuta in the south. They are genuinely old settlements and the buildings are real, and they also charge a donation, allocate you a guide and run a weaving demonstration, which is a reasonable arrangement if you take it for what it is. The weaving is the genuine part: Sasak songket woven on backstrap looms, and the technique and the motifs are their own.',
    'Beyond the two show villages there is more. Sukarara is the main weaving village with workshops rather than demonstrations. The Wetu Telu tradition in the north, around Bayan, is a Sasak form of Islam that incorporates older Hindu-Buddhist and animist elements and has its own mosque at Bayan Beleq, a small thatched building from the sixteenth century. The peresean, a stick-fighting contest between two men with rattan sticks and rawhide shields, is held at festivals and is not for show.'
  ],
  see: [
    { n: 'Sade village',
      d: 'Traditional houses and rice barns on the Praya to Kuta road, with a guide and a weaving demonstration.' },
    { n: 'The lumbung',
      d: 'Raised rice barns with curved roofs, which have become the architectural symbol of Lombok.' },
    { n: 'Sukarara',
      d: 'The main weaving village, with workshops rather than demonstrations, and better cloth.' },
    { n: 'Bayan Beleq mosque',
      d: 'A small thatched sixteenth-century mosque in the north, the oldest on the island, and Wetu Telu in tradition.' },
    { n: 'Peresean',
      d: 'Stick fighting with rattan and rawhide shields, held at festivals, and genuinely a contest rather than a display.' },
    { n: 'The earth floors',
      d: 'Packed earth mixed with buffalo dung and polished, which the guides will explain and which works.' }
  ],
  when: 'April to October. The weaving and the villages are there all year.',
  stay: 'Two hours for Sade, half a day with Sukarara.',
  move: 'Sade and Ende are on the main road between Lombok airport and Kuta. A scooter or a driver.',
  eat: 'Ayam taliwang at a local warung, which is the island dish, and the sate rembiga in Mataram.'
},

'ACE-apung': {
  intro: [
    'The PLTD Apung is a floating power station, two thousand six hundred tonnes of steel barge, which on 26 December 2004 was moored off Banda Aceh and was carried five kilometres inland by the tsunami and set down in the middle of a residential district, where it remains. It is the single most startling object connected with the disaster.',
    'It landed on houses and killed people. The site is now a memorial park with the vessel in place, a viewing platform on the deck, a wall with the names of the dead from that neighbourhood, and a clock stopped at the time the wave arrived. You walk up onto the ship and look out over a rebuilt suburb that the barge travelled across.',
    'A second vessel, a wooden fishing boat, sits on the roof of a house at Lampulo, two kilometres away. It was carried there by the wave and fifty-nine people climbed onto it and survived; the owner of the house asked that it be left where it was. Between them the two boats do something no museum display can, which is to give the physical scale of what the water did. Both are free and both take twenty minutes.'
  ],
  see: [
    { n: 'The barge itself',
      d: 'Two thousand six hundred tonnes carried five kilometres inland and left in a residential district.' },
    { n: 'The deck platform',
      d: 'Up on the ship, looking out over the rebuilt suburb the vessel travelled across.' },
    { n: 'The memorial wall',
      d: 'The names of the dead from the surrounding neighbourhood, and a clock stopped at the time of the wave.' },
    { n: 'The Lampulo boat',
      d: 'A fishing boat on a house roof two kilometres away, which saved fifty-nine people and was left in place.' },
    { n: 'The Tsunami Museum',
      d: 'Ten minutes away, which gives the account the objects cannot.' },
    { n: 'The scale',
      d: 'What these two vessels do is show the physical force of the water in a way no display achieves.' }
  ],
  when: 'Any month. Both sites are open and free. Modest dress; Aceh is under sharia law.',
  stay: 'Twenty minutes each, an hour with the travel between.',
  move: 'Both are in Banda Aceh, a short ride apart. Any ojek driver knows them.',
  eat: 'Acehnese curry or mie Aceh nearby, and sanger coffee.'
},

'YOG-timang': {
  intro: [
    'Timang is on the Gunung Kidul coast southeast of Yogyakarta, a stretch of limestone cliffs and small bays facing the open Indian Ocean, and what it is known for is a gondola: a wooden seat on ropes that is hauled by hand across a hundred-metre channel from the cliff to a rock island, Watu Panjang, where fishermen catch lobster.',
    'The gondola is a working thing that the fishermen built to reach the rock, and it is now operated for visitors as well, for a fee, hand-hauled by four or five men, over swell breaking below. There is also a suspension footbridge built later, which is the less alarming option and costs less. Whether either is a good idea is a personal judgment; they are not engineered to any standard you would recognise.',
    'The coast around it is the better reason to come. The Gunung Kidul limestone gives a series of bays with white sand between cliffs: Indrayanti, Siung with bolted climbing routes, Nglambor where you can snorkel in a rock-protected pool, Wediombo and Jogan, where a waterfall drops straight onto the beach. The road along the coast links most of them and almost all are quiet on a weekday.'
  ],
  see: [
    { n: 'The gondola',
      d: 'A wooden seat hauled by hand across a hundred metres of swell to a lobster rock. Not engineered to any standard.' },
    { n: 'The suspension bridge',
      d: 'The later and less alarming alternative to the gondola, and cheaper.' },
    { n: 'Jogan',
      d: 'Five minutes away, where a waterfall drops straight off the cliff onto the beach.' },
    { n: 'Nglambor',
      d: 'Snorkelling in a pool protected by two rock outcrops, which is the only safe swimming on this coast.' },
    { n: 'Siung',
      d: 'Bolted climbing routes on the limestone cliffs, which is a small but real local climbing scene.' },
    { n: 'The coast road',
      d: 'Linking a dozen bays along the Gunung Kidul limestone, quiet on a weekday and busy at weekends.' }
  ],
  when: 'May to September. The swell is dangerous in any season and the gondola does not run in big seas.',
  stay: 'Half a day, or a night on the coast.',
  move: 'Two and a half hours southeast of Yogyakarta. A car or a scooter; the final tracks are rough.',
  eat: 'Lobster at the Timang warungs, which is what the fishermen are catching, and grilled fish at Indrayanti.'
},

'NSW-tomohon': {
  intro: [
    'Tomohon is a town of about a hundred thousand at eight hundred metres in the Minahasan highlands behind Manado, between the volcanoes Lokon and Mahawu, and it is cool, green and full of flowers: the slopes around it supply cut flowers to much of eastern Indonesia and there is a flower festival in August.',
    'The market is what it is known for, and it needs a plain warning. Pasar Beriman sells, alongside ordinary produce, bushmeat and animals that most visitors will find distressing: dog, bat, forest rat, snake, and historically other wildlife. Minahasan cooking genuinely uses these and the market is a working food market rather than a spectacle, but it is confronting, there are campaigns against parts of the trade, and anybody who would rather not see it should simply not go.',
    'The rest of the district is excellent. Lake Linow changes colour through the day, Mahawu has a road nearly to the crater rim, the waruga at Sawangan are pre-Christian Minahasan stone sarcophagi collected into a field, and there are hot springs and a lake at Tondano. Minahasan food, which is the hottest in Indonesia, is at its source here, and the arabica from these slopes is good.'
  ],
  see: [
    { n: 'The waruga at Sawangan',
      d: 'Pre-Christian Minahasan stone sarcophagi, carved, collected into a field, and unlike anything else in Indonesia.' },
    { n: 'Lake Linow',
      d: 'A sulphurous crater lake that changes colour across its surface through the day.' },
    { n: 'Mount Mahawu',
      d: 'A road nearly to the crater rim and a stair to the top, with a green lake below and a rim circuit.' },
    { n: 'Pasar Beriman',
      d: 'A working market that sells bushmeat. Confronting, campaigned against in part, and easily skipped if you prefer.' },
    { n: 'The flower nurseries',
      d: 'Supplying much of eastern Indonesia, on the slopes around the town, with a festival in August.' },
    { n: 'Lake Tondano',
      d: 'Half an hour south, a large crater lake with fish restaurants on stilts over the water.' }
  ],
  when: 'March to October. Cool at this altitude in any month and misty most afternoons.',
  stay: 'A night, or a day from Manado.',
  move: 'An hour above Manado on a good road. A car or a driver for the district.',
  eat: 'Minahasan food, which is the hottest in the country. Ask what is in a dish before ordering if that matters to you.'
},

'BLI-west-bali-park': {
  intro: [
    'West Bali National Park covers about nineteen thousand hectares in the northwest corner of the island, and it is the part of Bali almost no visitor sees. It is dry monsoon forest, savannah and mangrove rather than rice terraces and volcanoes, in the rain shadow, with a landscape closer to eastern Java than to the rest of the island.',
    'The park exists largely for one bird. The Bali starling, or Bali myna, is endemic to this corner of the island and was reduced to fewer than ten individuals in the wild by trapping for the cage-bird trade. A captive breeding programme has brought it back to a precarious few dozen wild birds, with releases continuing, and the park has a breeding centre and guided walks that give a reasonable chance of a sighting.',
    'The other half is Menjangan island, inside the park boundary, which has the best wall diving in Bali: a drop-off covered in gorgonians with visibility of twenty to thirty metres, and a nineteenth-century wooden wreck on a slope. There are also mangrove boardwalks, a savannah where rusa deer and banteng are present, and Prapat Agung peninsula with a lighthouse. Permits and guides are required for the land sections.'
  ],
  see: [
    { n: 'The Bali starling',
      d: 'Reduced to fewer than ten wild birds and brought back to a few dozen. A guided walk gives a reasonable chance.' },
    { n: 'Menjangan island',
      d: 'Inside the park, with the best wall diving in Bali and a nineteenth-century wreck on the slope.' },
    { n: 'The monsoon forest',
      d: 'Dry deciduous forest and savannah, which looks nothing like anywhere else in Bali.' },
    { n: 'The mangrove boardwalk',
      d: 'On the Gilimanuk side, with crabs, mudskippers and a great many birds.' },
    { n: 'Prapat Agung',
      d: 'The peninsula at the northwest tip, with a lighthouse, deer and almost no visitors.' },
    { n: 'The breeding centre',
      d: 'Where the starlings are raised for release, which explains the whole conservation effort.' }
  ],
  when: 'April to October. The northwest is in rain shadow and is dry for most of the year.',
  stay: 'Two nights, based at Pemuteran or Gilimanuk.',
  move: 'Three to four hours from the airport. Permits and guides at the park office at Labuan Lalang or Gilimanuk.',
  eat: 'Pemuteran, which has the dive resorts, or the fish warungs at Gilimanuk.'
},

'CJV-ambarawa': {
  intro: [
    'Ambarawa is a town south of Semarang and it has the best railway museum in Indonesia, in the former Willem I station of 1873. The collection is twenty-odd steam locomotives in the open and under cover, including Dutch, German and British machines, and a number of them are still in working order.',
    'The reason it is more than a collection is the rack railway. A line runs from Ambarawa to Bedono with a rack-and-pinion section built in 1905 to climb a one in fourteen gradient, and a B2502 rack locomotive built in Switzerland in 1902 still works it. The service runs on a published schedule and on charter, and it is one of very few operating rack steam railways in the world.',
    'There is also a diesel-hauled tourist service to Tuntang along the edge of Rawa Pening, the lake north of the town, which is a shorter and cheaper ride with good views. Beyond the railway, Ambarawa has a Dutch fort, Fort Willem I, a large and dilapidated 1830s barracks that was used as a Japanese internment camp and is partly accessible, and the Gedong Songo temples are forty minutes away.'
  ],
  see: [
    { n: 'The rack railway to Bedono',
      d: 'A 1902 Swiss rack locomotive on a one in fourteen gradient. One of very few operating rack steam lines in the world.' },
    { n: 'The locomotive collection',
      d: 'Twenty-odd steam engines, Dutch, German and British, several of them in working order.' },
    { n: 'The Willem I station',
      d: 'Built 1873, and the building the whole museum is arranged in.' },
    { n: 'The Tuntang service',
      d: 'A shorter diesel-hauled run along the edge of Rawa Pening lake, cheaper and more frequent.' },
    { n: 'Fort Willem I',
      d: 'An 1830s Dutch barracks, large and dilapidated, used as a Japanese internment camp, and partly accessible.' },
    { n: 'Gedong Songo',
      d: 'Ninth-century Hindu temples on the slopes forty minutes away, with sulphur springs between them.' }
  ],
  when: 'Any month. Check the rack railway schedule in advance; it does not run every day.',
  stay: 'Half a day.',
  move: 'An hour south of Semarang. A car or a bus. The rack service should be booked ahead.',
  eat: 'Ambarawa and Bandungan nearby, which have simple places and good highland vegetables.'
},

'JKT-ancol': {
  intro: [
    'Ancol is the recreation complex on Jakarta’s north coast, about five hundred hectares of reclaimed land with a beach, a theme park, an aquarium, a marina and an art market, developed from the 1960s on what had been swamp. It is where Jakarta goes at the weekend, and on a Sunday there can be a hundred thousand people in it.',
    'The honest position on the beach is that Jakarta Bay takes the runoff from thirteen rivers and a metropolitan area of thirty million, and the water is not for swimming. People paddle, and the sand is maintained, and nobody pretends otherwise. The giant sea wall project is visible offshore.',
    'What Ancol does well is the rest. Dunia Fantasi is the theme park and is the largest in the country, Sea World has a reasonable aquarium with an Indonesian focus, and the Pasar Seni art market has studios and workshops rather than souvenir stalls. The marina is also where the fast boats to the Thousand Islands leave from, which is the main practical reason many visitors come. A pedestrian promenade runs the length of the waterfront and the sunset over the bay is better than the water deserves.'
  ],
  see: [
    { n: 'The Thousand Islands boats',
      d: 'Fast boats from the marina to the archipelago north of the city, which is the main practical use of Ancol.' },
    { n: 'Pasar Seni',
      d: 'An art market with working studios and workshops rather than souvenir stalls.' },
    { n: 'Dunia Fantasi',
      d: 'The largest theme park in Indonesia, which is what most Indonesian visitors come for.' },
    { n: 'The promenade',
      d: 'Along the whole waterfront, with the sunset over the bay, which is the best free thing here.' },
    { n: 'Sea World',
      d: 'An aquarium with an Indonesian focus, including a reasonable reef tank and a tunnel.' },
    { n: 'The water',
      d: 'Not for swimming. Jakarta Bay takes thirteen rivers of runoff and nobody pretends otherwise.' }
  ],
  when: 'May to September. Weekdays; a Sunday here is a hundred thousand people.',
  stay: 'Half a day, or an hour before a boat.',
  move: 'Half an hour north of the centre by road, or TransJakarta. Entry fee for the complex, plus separate tickets inside.',
  eat: 'Food courts throughout, and the seafood at Muara Angke fish market nearby is better.'
},

'KAL-balikpapan': {
  intro: [
    'Balikpapan is an oil city of about seven hundred thousand on the east coast of Kalimantan, built by Shell from 1897 around a refinery that is still the largest in Indonesia, and it has the feel of a company town that grew: planned, relatively orderly, with an expatriate presence and a cost of living higher than the rest of Borneo.',
    'It matters now for a different reason. Nusantara, the new Indonesian capital, is being built about ninety kilometres north, and Balikpapan is the airport, the port and the staging point for it. The project is an enormous and contested undertaking, moving the capital from a sinking and overloaded Jakarta to a purpose-built city in Borneo forest, and the construction and the arguments about it are both visible from here.',
    'The city itself has a reasonable amount for a stopover. There are Second World War relics, including Japanese cannon and bunkers from the 1945 Australian landings, mangrove at Margomulyo with proboscis monkeys in it, and a crocodile farm. The Samboja Lestari orangutan reintroduction project, run by the Borneo Orangutan Survival Foundation, is an hour north and takes visitors. The city is also the departure point for the Mahakam river and for Derawan.'
  ],
  see: [
    { n: 'Samboja Lestari',
      d: 'An orangutan and sun bear reintroduction project an hour north, which takes visitors and is a serious operation.' },
    { n: 'The Nusantara project',
      d: 'The new capital being built ninety kilometres north, and the arguments about it, both visible from here.' },
    { n: 'Margomulyo mangrove',
      d: 'A boardwalk through mangrove in the city with proboscis monkeys, which is unexpected in an oil town.' },
    { n: 'The 1945 relics',
      d: 'Japanese cannon and bunkers from the Australian landings, scattered through the city.' },
    { n: 'The refinery',
      d: 'The largest in Indonesia, operating since 1922, and the reason the city exists.' },
    { n: 'Kemala beach',
      d: 'In the city, with cafes, where Balikpapan goes in the evening.' }
  ],
  when: 'May to September is drier, though east Kalimantan is wet much of the year.',
  stay: 'One night, usually in transit.',
  move: 'Fly to Balikpapan, which is the main hub for east Kalimantan. Road to Samarinda for the Mahakam.',
  eat: 'Seafood, which is good and cheap here, and the Banjar and Buginese food the migrant population brought.'
},

'BKA-bangka': {
  intro: [
    'Bangka is the larger of the two islands in the Bangka Belitung province, and it is tin. The island has been mined since the eighteenth century, the Dutch brought in Chinese labour from the nineteenth, and Bangka produced a significant share of the world’s tin for a century. It still mines, including a great deal of unregulated small-scale offshore dredging, which is a serious environmental problem and is visible from the coast.',
    'The Chinese Indonesian population is around a quarter of the island and is the highest proportion in Indonesia, which shapes the food, the temples and the festivals. Pangkalpinang, the capital, has a Chinese quarter, and the Cheng Ho mosque is built in a Chinese architectural style.',
    'The beaches are the other half: granite boulders like Belitung’s, with Parai Tenggiri, Matras and Tanjung Pesona on the northeast coast, and Tanjung Kelayang’s equivalent at Penyusuk in the north with an island offshore. Bangka also has a difficult piece of history: in 1942 Japanese troops massacred twenty-one Australian nurses at Radji Beach, one of whom survived, and there is a memorial.'
  ],
  see: [
    { n: 'The granite beaches',
      d: 'Parai Tenggiri, Matras and Penyusuk, with boulders in shallow water as at Belitung.' },
    { n: 'The Radji Beach memorial',
      d: 'Where Japanese troops massacred twenty-one Australian nurses in 1942, with one survivor.' },
    { n: 'The tin mining',
      d: 'Still working, including unregulated offshore dredging, which is an environmental problem visible from the coast.' },
    { n: 'The Chinese quarter, Pangkalpinang',
      d: 'Temples, shophouses and the food of the highest-proportion Chinese Indonesian population in the country.' },
    { n: 'Cheng Ho mosque',
      d: 'Built in Chinese architectural style, which is unusual and reflects the island’s mixed population.' },
    { n: 'Pantai Tanjung Pesona',
      d: 'A headland on the northeast coast with a resort, good swimming and the boulders.' }
  ],
  when: 'April to October. The Java Sea is calmer and the beaches better.',
  stay: 'Two nights.',
  move: 'Fly to Pangkalpinang, or a ferry from Palembang. A car; the island is large and the beaches spread out.',
  eat: 'Lempah kuning, a yellow fish soup with pineapple that is the island dish, and the Hakka noodles.'
},

'EJV-batu': {
  intro: [
    'Batu is a town at about eight hundred metres immediately west of Malang in east Java, in a basin ringed by volcanoes, and it has been a hill resort since the Dutch period. The altitude makes it cool, the volcanic soil makes it an apple and vegetable district, and the whole town now runs on domestic tourism.',
    'That tourism takes a specific form. Batu has a dense cluster of built attractions: Jatim Park, which is a zoo and theme park on several sites, Museum Angkut, a transport museum with a large and genuinely good car collection arranged in constructed streetscapes, a chocolate factory, a petrol-station museum, and several night markets. It is unapologetically for families and it is very good at it.',
    'The country around it is the better half. Mount Panderman and Mount Arjuno are both climbable, the Coban Rondo and Coban Talun waterfalls are in forest nearby, there are hot springs at Cangar on the Arjuno road, and the apple orchards let you pick your own, which is a national pastime. Batu is also a cooler and quieter base for Bromo than Malang if you want one.'
  ],
  see: [
    { n: 'Museum Angkut',
      d: 'A transport museum with a large car collection arranged in constructed streetscapes. Better than it sounds.' },
    { n: 'The apple orchards',
      d: 'Pick your own, which is a genuine Indonesian pastime, on the slopes around the town.' },
    { n: 'Coban Rondo',
      d: 'A waterfall in pine forest with a legend attached, twenty minutes out, and a labyrinth maze beside it.' },
    { n: 'Cangar hot springs',
      d: 'On the Arjuno road at seventeen hundred metres, volcanic water in pools in the forest.' },
    { n: 'Mount Panderman',
      d: 'Two thousand metres, three hours up from the town, and the standard local climb.' },
    { n: 'Jatim Park',
      d: 'A zoo and theme park across several sites, which is what most Indonesian visitors come for.' }
  ],
  when: 'May to September. Cool at this altitude all year and misty in the afternoons.',
  stay: 'Two nights, or use it as a cooler base than Malang.',
  move: 'Half an hour west of Malang. A car or ride-hailing; the attractions are spread out.',
  eat: 'The apples, and the Batu milk and yoghurt, which the dairy co-ops here produce.'
},

'KAL-betung-kerihun': {
  intro: [
    'Betung Kerihun is a national park of about eight hundred thousand hectares in the far interior of west Kalimantan, on the border with Sarawak, covering the headwaters of the Kapuas, which is the longest river in Indonesia. It is one of the largest and least accessible protected areas in the country.',
    'It is primary dipterocarp rainforest with orangutans, clouded leopard, sun bear, eight species of hornbill and a documented list of over three hundred bird species, and it is part of the Heart of Borneo transboundary initiative with the adjoining Lanjak Entimau reserve in Malaysia. Almost none of it has been surveyed properly.',
    'Getting in is an expedition. The route is a flight to Pontianak, a long road or boat journey up the Kapuas to Putussibau, then days by longboat up the Sibau or Mendalam rivers with Dayak boatmen, and then walking. There is no accommodation, no trail network and no infrastructure. Permits come from the park office at Putussibau. The Tamambaloh and Kayan Dayak longhouses on the approach rivers are a large part of the trip and the usual arrangement is to stay in them.'
  ],
  see: [
    { n: 'The Kapuas headwaters',
      d: 'The source country of Indonesia’s longest river, reached by days of longboat travel.' },
    { n: 'The Dayak longhouses',
      d: 'On the Sibau and Mendalam approach rivers, where you stay, and a large part of what the trip is.' },
    { n: 'Primary dipterocarp forest',
      d: 'Largely unsurveyed, with orangutans, clouded leopard and eight hornbill species.' },
    { n: 'The Heart of Borneo',
      d: 'This park plus Lanjak Entimau across the Malaysian border form one of the largest forest blocks in Southeast Asia.' },
    { n: 'The longboat journey',
      d: 'Days up the rivers with Dayak boatmen, through rapids, which is the only access.' },
    { n: 'The permit',
      d: 'From the park office at Putussibau, with a guide, and it takes time to arrange.' }
  ],
  when: 'May to September is drier, though the interior is wet in most months and the river levels vary a great deal.',
  stay: 'Ten days minimum.',
  move: 'Fly to Pontianak, road or boat to Putussibau, then days by longboat. Permits and guides at Putussibau.',
  eat: 'Rice, river fish and whatever the longhouses provide. Carry what else you need.'
},

'PAP-biak': {
  intro: [
    'Biak is an island off the northern coast of Papua with an airport that was the main allied air base in the southwest Pacific after a brutal battle in 1944, and the war is the first thing a visitor encounters. The Japanese garrison of around eleven thousand fought almost to the last man, several thousand of them dying in caves inland.',
    'The Binsari cave, also called the Japanese cave, is a large collapsed sinkhole and cavern system where a Japanese force sheltered and was killed by bombing and flamethrowers. It is open, with a small museum, bones and equipment still inside, and it is a grim and affecting place. There are also aircraft wrecks in the forest and in the lagoon, and American and Japanese monuments.',
    'Beyond the war Biak has very good diving on reefs that almost nobody visits, with wrecks and walls, and the Padaido islands south of it are a protected group with white beaches and reef in good condition. There is a bird of paradise reserve on the island, a thriving traditional culture with the wor song tradition, and Biak is also the usual stop for anyone flying along the north Papuan coast.'
  ],
  see: [
    { n: 'Binsari cave',
      d: 'Where a Japanese force sheltered in 1944 and was killed. Bones and equipment still inside, and a small museum.' },
    { n: 'The Padaido islands',
      d: 'A protected group south of Biak with white beaches and reef in good condition, reached by boat.' },
    { n: 'The wreck diving',
      d: 'Aircraft and vessels from 1944 in the lagoon and offshore, almost none of it dived regularly.' },
    { n: 'The war monuments',
      d: 'American and Japanese memorials on the island, and aircraft wrecks in the forest.' },
    { n: 'Bird of paradise',
      d: 'A reserve on the island with a lekking site, which needs a guide and an early start.' },
    { n: 'The wor tradition',
      d: 'Biak song and dance, which is a living tradition and is performed at village ceremonies.' }
  ],
  when: 'May to October is drier, though Biak is wet in most months.',
  stay: 'Three nights.',
  move: 'Fly to Biak, which is on the route along the north Papuan coast. Boats to the Padaidos locally.',
  eat: 'Fish, sago and papeda. The island also grows a particularly good pineapple.'
},

'YOG-sambisari': {
  intro: [
    'Candi Sambisari is a ninth-century Hindu temple near Yogyakarta that sits six and a half metres below the surrounding ground level, in a square pit with lawn terraces, and the reason is volcanic ash: Merapi buried it, probably in an eruption around 1006, and it was found in 1966 by a farmer whose hoe struck carved stone.',
    'The excavation took until 1987 and the temple was reassembled in its pit, which is the most interesting thing about it: you look down at a complete small temple compound from above, and then walk down into it, which is a sequence no other Javanese temple offers. The main shrine has a lingga and yoni inside and Durga, Ganesha and Agastya in the outer niches, all original.',
    'Three smaller shrines face it and the whole enclosure is surrounded by a stone wall at the original ground level, with the modern surface six metres higher. The site is small, free or close to it, almost always empty, and ten minutes from Prambanan. It is also a clear physical demonstration of what Merapi does on a thousand-year cycle, which is relevant to anybody looking at the volcano on the horizon from it.'
  ],
  see: [
    { n: 'The pit',
      d: 'A complete temple compound six and a half metres below modern ground level, seen from above and then entered.' },
    { n: 'The main shrine',
      d: 'With a lingga and yoni inside and original Durga, Ganesha and Agastya figures in the outer niches.' },
    { n: 'The buried history',
      d: 'Covered by Merapi ash around 1006 and found in 1966 by a farmer’s hoe. The excavation took twenty years.' },
    { n: 'The three subsidiary shrines',
      d: 'Facing the main one, reduced to their bases, which shows the standard Javanese compound plan.' },
    { n: 'Merapi on the horizon',
      d: 'Visible from the rim of the pit, which is a direct lesson in what buried the temple.' },
    { n: 'The quiet',
      d: 'Ten minutes from Prambanan, free or nearly, and almost always empty.' }
  ],
  when: 'May to September. Any time of day; the pit is sheltered.',
  stay: 'Forty-five minutes.',
  move: 'Twelve kilometres east of Yogyakarta on the Prambanan road. A scooter or a short taxi.',
  eat: 'Warungs on the main road, or into Yogyakarta.'
},

'BAN-carita': {
  intro: [
    'Carita is a beach town on the west coast of Java facing the Sunda Strait, three hours from Jakarta, and it is where the boats to Krakatoa leave from. It has a grey-sand beach, a line of hotels from the 1980s and 1990s in varying states, and a domestic weekend trade.',
    'The strait is the point. Anak Krakatau is about fifty kilometres out and the crossing takes two to four hours by local boat, and on a clear day the cone is visible from the beach. The 1883 eruption generated tsunamis that killed over thirty-six thousand people on these coasts, and the 2018 flank collapse generated another that killed over four hundred along this shore, so the history is immediate rather than historical.',
    'There are warning sirens and evacuation signs along the coast and the 2018 damage is still visible in places. Beyond Krakatoa, Carita is the access point for Ujung Kulon national park further south, where the Javan rhino survives, and there is a small waterfall and forest reserve at Curug Gendang behind the town. The beach itself is unremarkable and the water is not clear.'
  ],
  see: [
    { n: 'The Krakatoa crossing',
      d: 'Two to four hours by local boat. Landing depends on the alert level and is often prohibited.' },
    { n: 'The cone from the beach',
      d: 'Visible on a clear day fifty kilometres out, which is the most direct way to understand the 1883 event.' },
    { n: 'Ujung Kulon',
      d: 'Further south, the national park where the Javan rhino survives, reached from here or from Sumur.' },
    { n: 'Curug Gendang',
      d: 'A waterfall and forest reserve in the hills behind the town, an hour on foot from the road.' },
    { n: 'The 2018 tsunami',
      d: 'Generated by a flank collapse on Anak Krakatau, it killed over four hundred along this coast. Damage is still visible.' },
    { n: 'The sirens',
      d: 'Along the coast road, which is a reminder that this is an active hazard rather than a historical one.' }
  ],
  when: 'April to October. The strait is rough and the boats do not go from November to March.',
  stay: 'One or two nights.',
  move: 'Three hours west of Jakarta by road. Boats are arranged at the beach or through hotels; confirm the alert level.',
  eat: 'Seafood warungs along the beach road, which is the main thing the town does well.'
},

'YOG-pindul': {
  intro: [
    'Goa Pindul is a river cave in the Gunung Kidul karst southeast of Yogyakarta, and the way through it is on an inflated tractor inner tube. You get in at a sinkhole, float three hundred and fifty metres through the cave on the underground river, and come out at the far end, which takes about forty-five minutes and is one of the easiest and most enjoyable things to do near Yogyakarta.',
    'Inside there are stalactites, a large chamber with a hole in the roof that lets a shaft of light down onto the water at the right hour, and bats. The water is cool, slow and about five to twelve metres deep, so you float rather than paddle, and guides push the tubes along. Life jackets are provided and no swimming ability is strictly required, though being comfortable in water helps.',
    'The operation is run by the local village cooperative, which took it over from the 1990s and manages the numbers and the guides. It gets very busy at weekends and in the Indonesian holidays, and at those times there can be a queue of tubes nose to tail through the cave. Go on a weekday morning. Kalisuci, a nearby cave system done as a proper cave-tubing route with rapids, is the harder version, and Jomblang is twenty minutes away.'
  ],
  see: [
    { n: 'The tube float',
      d: 'Three hundred and fifty metres through the cave on the underground river, forty-five minutes, pushed by guides.' },
    { n: 'The light shaft',
      d: 'A hole in the roof of the main chamber that puts a column of light on the water at the right hour.' },
    { n: 'The formations',
      d: 'Stalactites and columns the tube passes directly under, close enough to touch.' },
    { n: 'Going on a weekday',
      d: 'At weekends there is a queue of tubes nose to tail. A weekday morning is a different experience.' },
    { n: 'Kalisuci',
      d: 'A nearby cave system run as proper cave tubing with rapids, which is the harder and better version.' },
    { n: 'Jomblang',
      d: 'Twenty minutes away, the sinkhole with the light shaft, which is the other Gunung Kidul set piece.' }
  ],
  when: 'May to September. The cave closes when the river is high after rain.',
  stay: 'Two hours.',
  move: 'Ninety minutes southeast of Yogyakarta. A car or a tour. The village cooperative runs all the guiding.',
  eat: 'Warungs at the site, and Wonosari on the way back for gudeg and tiwul.'
},

'YOG-imogiri': {
  intro: [
    'Imogiri is the royal cemetery of the Mataram line, on a hill seventeen kilometres south of Yogyakarta, and the sultans of both Yogyakarta and Solo are buried there along with the earlier Mataram rulers from Sultan Agung in 1645 onwards. It is the most important royal burial site in Java.',
    'The approach is a stair of three hundred and forty-five steps up the hill, and at the top the compound divides: the Solo line to one side, the Yogyakarta line to the other, with Sultan Agung’s tomb in the centre. The arrangement is a physical record of the 1755 division of the kingdom.',
    'Visiting the inner compounds requires traditional dress, which is lent at the gate: a kain and no shirt for men, a kain and kemben for women, and you sit rather than stand in front of the graves. Photography inside is not permitted. The compounds are open to visitors only on certain days, usually Monday and Friday, and the rules are enforced by the court servants who look after the site. The outer terraces and the view over the valley are open any day.'
  ],
  see: [
    { n: 'The stair',
      d: 'Three hundred and forty-five steps up the hill, which is the processional approach and is steep.' },
    { n: 'Sultan Agung’s tomb',
      d: 'The 1645 burial of the greatest Mataram ruler, at the centre of the compound.' },
    { n: 'The divided compounds',
      d: 'Solo on one side, Yogyakarta on the other, which is the 1755 partition of the kingdom made physical.' },
    { n: 'The traditional dress',
      d: 'Lent at the gate and required for the inner compounds. You sit rather than stand at the graves.' },
    { n: 'The opening days',
      d: 'Usually Monday and Friday for the inner compounds. Check before going; the rules are enforced.' },
    { n: 'The view',
      d: 'Over the Yogyakarta valley from the terraces, which is open any day whether or not you go inside.' }
  ],
  when: 'May to September. Mornings. Check the opening days for the inner compounds.',
  stay: 'An hour and a half.',
  move: 'Seventeen kilometres south of Yogyakarta. A scooter or a taxi. Dress is lent at the gate.',
  eat: 'Warungs at the bottom of the stair, and Imogiri is known for its wedang uwuh, a spiced drink.'
},

'JKT-jalan-jaksa': {
  intro: [
    'Jalan Jaksa is a short street in central Jakarta that was the backpacker quarter of the city for about thirty years, from the 1970s until the cheap flights and the hostel apps dispersed the trade. It still has a few guesthouses, several bars and a couple of travel agents, and it has the slightly stranded quality of a place whose moment has passed.',
    'The reason to know about it is the surrounding area rather than the street. Jalan Sabang, two minutes away, is one of the best street food streets in Jakarta, with satay stalls that have been there for decades and which fill with office workers in the evening. The Jakarta Convention Centre, Monas and the National Museum are all within a twenty-minute walk.',
    'Pasar Baru, fifteen minutes north, is the older and better thing: a covered market street from the 1820s that was the Dutch colonial shopping district, with a mixed Chinese, Indian and Arab merchant population whose shops are still there. It has textile shops, tailors, a Sikh temple, an Indian quarter with the oldest Indian restaurants in Indonesia, and the Pos Indonesia building and old Dutch post office at one end. It is a working street rather than a restored one.'
  ],
  see: [
    { n: 'Pasar Baru',
      d: 'An 1820s covered market street with Chinese, Indian and Arab merchant shops still in place, and the Indian quarter.' },
    { n: 'Jalan Sabang',
      d: 'One of the best street food streets in Jakarta, with satay stalls that have been there for decades.' },
    { n: 'The Indian restaurants',
      d: 'At Pasar Baru, the oldest in Indonesia, run by the same families since the colonial period.' },
    { n: 'The Sikh temple',
      d: 'At Pasar Baru, serving the Punjabi community that came with the colonial trade.' },
    { n: 'Jalan Jaksa itself',
      d: 'The former backpacker street, now mostly past, which is a small piece of travel history.' },
    { n: 'The old post office',
      d: 'At the end of Pasar Baru, a Dutch building from 1929, still functioning.' }
  ],
  when: 'May to September. Evenings for Sabang, mornings for Pasar Baru.',
  stay: 'Half a day.',
  move: 'Central Jakarta near Gondangdia station, walking distance from Monas and the National Museum.',
  eat: 'Satay on Jalan Sabang, and the Indian food at Pasar Baru, which is a genuine century-old tradition here.'
},

'CJV-jepara': {
  intro: [
    'Jepara is a town on the north coast of central Java and it is the furniture capital of Indonesia. The carving tradition goes back to at least the Majapahit period and was reinforced under the Demak sultanate, and the town now has thousands of workshops producing carved teak and mahogany furniture for the domestic and export markets, which you can walk into.',
    'The carving is genuinely skilled and the variation is wide, from mass-produced reproduction European pieces to serious traditional relief work. The Mulyoharjo carving village is where the sculptural work is done rather than the furniture, and workshops there will show you pieces in progress.',
    'Jepara is also the birthplace of Raden Ajeng Kartini, who in the 1890s and 1900s argued for the education of Javanese women, wrote a body of letters that became a founding text of Indonesian feminism, and died in childbirth at twenty-five. Her birthday is a national day. There is a museum in her family’s house and her grave is nearby. Offshore, Karimunjawa is a four-hour ferry away, and the Mantingan mosque near the town has a set of Chinese-influenced carved stone medallions from the sixteenth century.'
  ],
  see: [
    { n: 'The carving workshops',
      d: 'Thousands of them, which you can walk into, producing carved teak and mahogany for export.' },
    { n: 'Mulyoharjo carving village',
      d: 'Where the sculptural rather than furniture work is done, with pieces in progress you can watch.' },
    { n: 'The Kartini Museum',
      d: 'In her family house, for the woman who founded Indonesian feminist writing in the 1890s and died at twenty-five.' },
    { n: 'Mantingan mosque',
      d: 'With sixteenth-century carved stone medallions showing Chinese influence, which are unusual and fine.' },
    { n: 'Karimunjawa',
      d: 'A four-hour ferry from Jepara to the marine park archipelago, which is the main reason many people pass through.' },
    { n: 'Kartini beach',
      d: 'In the town, with a pier and fishing boats, and where Jepara goes in the evening.' }
  ],
  when: 'May to September. The north coast is hot and humid all year.',
  stay: 'One night, or a stop before the Karimunjawa ferry.',
  move: 'Two hours north of Semarang. A car or a bus. The ferry to Karimunjawa leaves from the port.',
  eat: 'Horok-horok, a local sago-based dish, and the seafood at the beach.'
},

'NTT-kupang': {
  intro: [
    'Kupang is the capital of East Nusa Tenggara, a city of about four hundred and fifty thousand on the western end of Timor, and it is the transport hub for the whole province: Flores, Sumba, Rote, Alor and the Timorese interior all connect through it. Most visitors are changing planes or boats.',
    'It has one piece of maritime history. When William Bligh was set adrift from the Bounty in 1789 with eighteen men in a twenty-three-foot launch, he navigated forty-seven days and six thousand seven hundred kilometres across the Pacific and arrived at Kupang, which was then a Dutch post, and that is where the voyage ended. There is a modest marker.',
    'Beyond that the city is functional: a waterfront with restaurants, a Chinese quarter, a market, and the provincial museum with material from the whole province, which is a useful orientation if you are heading out to Sumba or the Timorese highlands. The interior of West Timor is the genuinely interesting part and is almost never visited: traditional beehive houses at Boti and in the Soe and Kefamenanu districts, ikat weaving, and a landscape of dry savannah and limestone.'
  ],
  see: [
    { n: 'The provincial museum',
      d: 'Material from Flores, Sumba, Timor and Alor, which is a good orientation before heading out to any of them.' },
    { n: 'The Bligh marker',
      d: 'Where the Bounty launch voyage of 1789 ended after forty-seven days and six thousand seven hundred kilometres.' },
    { n: 'The Timorese highlands',
      d: 'Boti, Soe and Kefamenanu inland, with beehive houses and ikat, and almost no visitors.' },
    { n: 'The waterfront',
      d: 'Restaurants and a promenade where the city spends the evening, facing west over the strait.' },
    { n: 'Crystal cave',
      d: 'A limestone cave outside the city with a clear freshwater pool you can swim in.' },
    { n: 'The transport connections',
      d: 'Flights and ferries to Flores, Sumba, Rote and Alor, which is the main practical use of the city.' }
  ],
  when: 'April to November. West Timor is very dry from May to November, which is when the savannah turns brown.',
  stay: 'One night in transit.',
  move: 'Fly to Kupang, which is the provincial hub. Ferries and small flights onward from the port and airport.',
  eat: 'Se’i, smoked beef or pork over kesambi wood, which is the Timorese dish, and the local palm wine.'
},

'KAL-kutai': {
  intro: [
    'Tenggarong is a town on the Mahakam river upstream from Samarinda and it was the seat of the Kutai Kartanegara sultanate, which traces back to the thirteenth century and whose predecessor, the kingdom of Kutai Martadipura, left the oldest dated inscriptions in Indonesia: Sanskrit stone pillars from around 400 AD recording royal gifts.',
    'Those pillars are the single most important objects in Indonesian early history, because they are the first evidence of a Hindu-influenced state in the archipelago. Copies are at Tenggarong and the originals are in Jakarta. The Mulawarman Museum, in the sultanate’s 1930s palace, holds the regalia, ceramics from the China trade, Dayak material and a collection of royal objects, and is much better than its remoteness suggests.',
    'Beyond the museum the town has the royal cemetery, a replica of the older wooden palace, and the river. Tenggarong is also a stop on the way up the Mahakam towards the Dayak country and the lakes, and the Pulau Kumala island in the river has been developed as a recreation park with a cable car. The dry-season festival in September includes boat races and the belian dances.'
  ],
  see: [
    { n: 'The Mulawarman Museum',
      d: 'In the 1930s palace, with the regalia, China-trade ceramics, Dayak material and the royal collection.' },
    { n: 'The Yupa inscription copies',
      d: 'Sanskrit pillars of around 400 AD, the oldest dated writing in Indonesia. Copies here, originals in Jakarta.' },
    { n: 'The royal cemetery',
      d: 'Beside the palace, with the sultans of Kutai Kartanegara in a covered compound.' },
    { n: 'The wooden palace replica',
      d: 'A reconstruction of the older palace, which shows what preceded the 1930s building.' },
    { n: 'The Erau festival',
      d: 'In September, with boat races, belian dances and the sultanate’s ceremonies, which is when to come.' },
    { n: 'The Mahakam',
      d: 'Tenggarong is a stop on the way upriver, and the river traffic goes past the town constantly.' }
  ],
  when: 'May to September is drier. September for the Erau festival.',
  stay: 'Half a day, or a night on a Mahakam trip.',
  move: 'An hour upriver from Samarinda, which is two hours from Balikpapan. A car or a boat.',
  eat: 'River fish, and Samarinda nearby for the Banjar and Kutai food.'
},

'SSU-ranau': {
  intro: [
    'Lake Ranau is a crater lake on the border of south Sumatra and Lampung, about a hundred and twenty-five square kilometres at five hundred and forty metres, with the volcano Seminung rising seventeen hundred metres directly from its southern shore. It is the second largest lake in Sumatra after Toba and it gets a tiny fraction of the visitors.',
    'The water is clear and deep and swimmable, and there are hot springs on the shore at Way Wangi where volcanic water runs into the lake so you can sit where hot meets cold. A small island, Marisa, sits off the northern shore and can be reached by boat, and there is a waterfall, Subik, in the hills behind.',
    'The district around it is coffee: the Semendo and Ranau highlands grow robusta on smallholdings, and the drying patios are along every road in harvest season. Accommodation is a handful of simple guesthouses and one larger hotel on the northern shore, and the road in from either Palembang or Bandar Lampung is long and slow. Nobody comes here, which given that it is a large clear crater lake under a volcano is a reasonable argument for going.'
  ],
  see: [
    { n: 'The lake itself',
      d: 'A hundred and twenty-five square kilometres of clear deep crater lake with a volcano rising from the far shore.' },
    { n: 'Way Wangi hot springs',
      d: 'Volcanic water running into the lake, where you can sit at the line between hot and cold.' },
    { n: 'Mount Seminung',
      d: 'Seventeen hundred metres straight off the southern shore, climbable in a long day.' },
    { n: 'Marisa island',
      d: 'A small island off the northern shore, reached by boat, with a beach and nothing else.' },
    { n: 'Subik waterfall',
      d: 'In the hills behind the lake, reached by a short walk, with a pool.' },
    { n: 'The coffee',
      d: 'Robusta smallholdings across the district with the drying patios along every road in season.' }
  ],
  when: 'May to September. The lake is cool at five hundred and forty metres and the roads are poor in the wet.',
  stay: 'Two nights.',
  move: 'Seven hours from Palembang or six from Bandar Lampung on slow roads. A car.',
  eat: 'Guesthouse food, lake fish, and the local robusta.'
},

'LBK-mataram': {
  intro: [
    'Mataram is the capital of Lombok, a city of about half a million on the west coast, and it is an administrative and commercial city rather than a destination. Most visitors pass through it between the airport and the Gilis or the north, and the honest advice is that a half day is enough.',
    'What is worth the half day is Lingsar, a temple complex eight kilometres northeast which is the most interesting religious site on Lombok. It was built in 1714 and it is shared: there is a Balinese Hindu section and a Wetu Telu Sasak section in the same compound, and they are used by both communities. The Pujawali festival, usually in November or December, culminates in a ritual battle in which the two groups pelt each other with ketupat rice cakes, which is as good-natured as it sounds and is a genuine expression of the arrangement between them.',
    'In the city itself, Mayura water palace is a 1744 Balinese royal garden with a pavilion standing in an artificial lake, and Meru temple opposite is the largest Hindu temple on Lombok with thirty-three shrines. Both date from the period of Balinese rule over western Lombok. The Lombok provincial museum has a reasonable collection, and the Sayang Sayang and Cakranegara markets are the city’s own.'
  ],
  see: [
    { n: 'Lingsar',
      d: 'A 1714 temple shared between Balinese Hindus and Wetu Telu Sasaks in one compound, used by both.' },
    { n: 'The Pujawali ketupat battle',
      d: 'In November or December, when the two communities pelt each other with rice cakes. Good-natured and genuine.' },
    { n: 'Mayura water palace',
      d: 'A 1744 Balinese royal garden with a pavilion standing in an artificial lake, in the middle of the city.' },
    { n: 'Meru temple',
      d: 'The largest Hindu temple on Lombok, with thirty-three shrines, opposite Mayura.' },
    { n: 'The provincial museum',
      d: 'With Sasak material culture, weaving and the island’s history, which is a useful orientation.' },
    { n: 'Cakranegara market',
      d: 'The city’s own market, large and working, which is where Mataram shops.' }
  ],
  when: 'April to October. November or December for the Pujawali, which is the one date worth planning around.',
  stay: 'Half a day.',
  move: 'Forty minutes from Lombok airport. Ride-hailing and bemos in the city, a scooter for Lingsar.',
  eat: 'Sate rembiga, a Mataram beef satay with a sweet chilli marinade, and ayam taliwang.'
},

'FLO-maumere': {
  intro: [
    'Maumere is a town of about eighty thousand on the north coast of eastern Flores, and it is the eastern air gateway to the island. Flights from Bali and Kupang land here and the Trans-Flores road runs west to Ende, Bajawa, Ruteng and Labuan Bajo, which is a journey of two or three days that is one of the best drives in Indonesia.',
    'The town was badly damaged by an earthquake and tsunami in December 1992 that killed over two thousand people on this coast, and the reef in Maumere bay, which had been one of the best dive sites in Indonesia, was substantially destroyed by it. The coral has recovered in part and there are still dive operators, but the pre-1992 reputation no longer holds.',
    'What the area has is the ikat weaving of the Sikka district, which is among the best on Flores: Sikka village and Watublapi have weaving cooperatives that show the whole process from cotton to dyeing with indigo and morinda to the finished cloth, with motifs specific to each village. There are also good beaches east at Koka, the Egon volcano inland, and the Catholic seminary at Ledalero with a museum of Flores ethnography that is genuinely good.'
  ],
  see: [
    { n: 'The Sikka and Watublapi weaving',
      d: 'Cooperatives showing cotton to dye to cloth, with motifs specific to each village. Among the best ikat on Flores.' },
    { n: 'The Ledalero museum',
      d: 'At the Catholic seminary outside the town, with Flores ethnography and archaeology, and much better than expected.' },
    { n: 'Koka beach',
      d: 'East of the town, two bays divided by a headland with white sand and nobody on it.' },
    { n: 'The Trans-Flores road',
      d: 'West to Ende, Bajawa and Labuan Bajo over two or three days, which is one of the best drives in Indonesia.' },
    { n: 'The 1992 history',
      d: 'An earthquake and tsunami that killed over two thousand people and destroyed the bay’s reef. The recovery is partial.' },
    { n: 'Mount Egon',
      d: 'An active volcano inland with a crater lake, climbable in a morning.' }
  ],
  when: 'April to November. The wet season on Flores runs December to March.',
  stay: 'Two nights, or one before heading west.',
  move: 'Fly to Maumere from Bali or Kupang. A car or a bus west on the Trans-Flores road.',
  eat: 'Fish at the waterfront, and the Flores coffee and arak from the hills inland.'
},

'BLI-medewi': {
  intro: [
    'Medewi is on the west coast of Bali, two hours from the airport, and it has a long left-hand point break over a rock and boulder bottom that is one of the few genuinely mellow point waves on the island. It breaks for two hundred metres or more on a good swell and it is slow enough to be a longboard wave.',
    'The village is a Muslim fishing community and the coast here is black sand and palms with no resort development at all: a handful of guesthouses and warungs, the mosque, and rice fields running down to the beach. It is the quietest surf spot in Bali with a world-class wave on it, which is unusual.',
    'The rest of this coast is similarly empty. Rambut Siwi is a cliff-top temple a few kilometres west, one of the sea temples in the protective chain, with a cave shrine below and no crowd. Jembrana district inland has mekepung, water buffalo racing on a track, held in the dry season, and the gamelan jegog, a bamboo gamelan with instruments up to three metres long that is specific to this district and sounds like nothing else in Bali.'
  ],
  see: [
    { n: 'The point break',
      d: 'A long slow left over rock and boulder for two hundred metres or more. One of the few mellow points in Bali.' },
    { n: 'Rambut Siwi',
      d: 'A clifftop sea temple a few kilometres west, in the protective chain, with a cave shrine below and no crowd.' },
    { n: 'The jegog',
      d: 'A bamboo gamelan specific to Jembrana with instruments up to three metres long. Performed in the villages.' },
    { n: 'Mekepung',
      d: 'Water buffalo racing on a track in the dry season, which is a Jembrana tradition and is fast.' },
    { n: 'The black sand',
      d: 'This coast is volcanic sand and palms with no development, which is what Bali looked like before the south.' },
    { n: 'The village',
      d: 'A Muslim fishing community with a mosque and rice fields to the beach, which is unusual in Bali.' }
  ],
  when: 'April to October for the swell. The west coast is drier than the south.',
  stay: 'Three nights if you surf, one if you do not.',
  move: 'Two hours from the airport on the west coast road. A scooter locally.',
  eat: 'The warungs at the break, and Negara inland for Jembrana food.'
},

'SSU-dempo': {
  intro: [
    'Mount Dempo is three thousand one hundred and seventy-three metres and it is the highest point in south Sumatra, rising above the Pasemah plateau and the town of Pagar Alam. It is an active stratovolcano with a crater lake, and the slopes are planted with tea almost to two thousand metres.',
    'The climb is the main reason people come: six to eight hours up from the tea estate at Kampung Empat through forest and then open ground to a false summit, then a traverse to the crater with an acid lake in it that is turquoise or green depending on the chemistry, and then the true summit. Most people camp at around two thousand six hundred metres and do the crater at dawn.',
    'The estates on the lower slopes are worth seeing in their own right: thousands of hectares of tea on hills at twelve hundred to fifteen hundred metres, planted by the Dutch, with a factory at Gunung Dempo that takes visitors. Pagar Alam below is a small highland town at seven hundred metres, cool, with waterfalls nearby and the Pasemah megaliths scattered through the fields around it, which is the other reason to be in this district.'
  ],
  see: [
    { n: 'The crater lake',
      d: 'An acid lake in the summit crater, turquoise or green depending on the chemistry, best at dawn.' },
    { n: 'The climb',
      d: 'Six to eight hours up from the tea estate, camping at around two thousand six hundred metres.' },
    { n: 'The tea estates',
      d: 'Thousands of hectares on the lower slopes, planted by the Dutch, with a factory that takes visitors.' },
    { n: 'The Pasemah megaliths',
      d: 'Carved boulder figures in the fields around Pagar Alam, which are unlike anything else in Indonesia.' },
    { n: 'Pagar Alam',
      d: 'A cool highland town at seven hundred metres, with waterfalls nearby and a quiet pace.' },
    { n: 'The alert level',
      d: 'Dempo is active and has raised its status more than once. Check before planning a climb.' }
  ],
  when: 'May to September for the climb. The mountain is often clouded whatever the season.',
  stay: 'Two days for the climb, or a night at Pagar Alam.',
  move: 'Seven hours from Palembang by road, or fly to Pagar Alam. Guides at the trailhead.',
  eat: 'Pagar Alam, which has simple places, and the local tea and coffee.'
},

'BLI-bali-swing': {
  intro: [
    'Nungnung is a waterfall in the Petanu and Ayung gorge country north of Ubud, about fifty metres high, reached down a staircase of around five hundred steps into a narrow gorge with forest on both sides. It is one of the biggest single-drop falls in southern Bali and it is less visited than Tegenungan because of the steps.',
    'The gorge country between Ubud and the Bedugul highlands is the real subject here. The Ayung, the Petanu and the Wos rivers have cut deep valleys through volcanic rock and the sides are forest and bamboo, and the whole area holds a sequence of waterfalls, rafting runs on the Ayung, and a set of jungle-swing and viewing platform operations that have grown up along the valley rims in the last decade.',
    'Those swings are worth being clear about. They are commercial photo operations, charged by the ride, over genuine gorges and with real drops, and the safety standards vary a great deal between operators. Several have had incidents. They are not a traditional anything and they are not regulated to a standard you would recognise. The falls, the rafting and the valley walks are the things with substance here.'
  ],
  see: [
    { n: 'Nungnung waterfall',
      d: 'A fifty-metre single drop down five hundred steps into a narrow gorge. Less visited because of the climb back.' },
    { n: 'Ayung rafting',
      d: 'Grade two to three down the Ayung gorge below Ubud, two hours, through forest with carved reliefs on the rock.' },
    { n: 'The gorge walks',
      d: 'Paths along and down into the Petanu and Wos valleys from Ubud, which almost nobody takes.' },
    { n: 'Tegenungan',
      d: 'The closer and busier waterfall south of Ubud, wide rather than tall, with a pool you can swim in.' },
    { n: 'The jungle swings',
      d: 'Commercial photo operations over real drops with variable safety standards. Not traditional and not well regulated.' },
    { n: 'Leke Leke',
      d: 'A narrower fall further north towards Bedugul, in a slot with a bamboo bridge, and quieter again.' }
  ],
  when: 'April to October. The falls are bigger after rain and the steps are slippery then.',
  stay: 'Half a day.',
  move: 'An hour north of Ubud. A scooter or a driver. The Nungnung steps are steep and there are a lot of them.',
  eat: 'Warungs at the Nungnung car park, or back into Ubud.'
},

'EJV-mojokerto': {
  intro: [
    'Pacet is a hill village on the northern slopes of Mount Welirang and Penanggungan, an hour from Surabaya, and it is where that city goes for cool air and hot water. There are thermal springs at Padusan fed by the volcanic system, developed into public pools, and it has been a resort since the Dutch period.',
    'The more interesting thing is Penanggungan itself. The mountain, at fifteen hundred and thirty-three metres, has a near-perfect conical shape with four subsidiary peaks around it, which in Javanese cosmology made it a model of Mount Meru, and it is covered in archaeological sites: over eighty terraced sanctuaries, bathing places and shrines from the Majapahit period and earlier, scattered up the slopes.',
    'Jolotundo, on the western flank, is the best of them: a bathing place of 977, carved into a terraced stone structure with spouts feeding a pool, which is still used and is held locally to have water with particular properties. Belahan on the eastern side has a bathing place with a figure of Vishnu on Garuda. Getting to most of the eighty sites requires a guide and a long walk, and almost nobody does it, which makes Penanggungan one of the most under-visited archaeological landscapes in Java.'
  ],
  see: [
    { n: 'Jolotundo',
      d: 'A bathing place of 977 carved into a terraced stone structure with spouts and a pool. Still used.' },
    { n: 'Belahan',
      d: 'A bathing place on the eastern flank with a figure of Vishnu riding Garuda, which is a fine piece of carving.' },
    { n: 'Penanggungan',
      d: 'Over eighty terraced sanctuaries and shrines on a mountain shaped like Mount Meru. Guides and long walks.' },
    { n: 'The Padusan springs',
      d: 'Thermal pools fed by the volcanic system, developed since the Dutch period, where Surabaya comes at weekends.' },
    { n: 'The Welirang climb',
      d: 'Three thousand one hundred and fifty-six metres, with sulphur miners working the crater, from Tretes.' },
    { n: 'The cool air',
      d: 'Which is why the village exists as a resort, at eight hundred metres above a very hot city.' }
  ],
  when: 'May to September. Cool and misty at this altitude. Weekdays; weekends bring Surabaya up.',
  stay: 'A night, or a day from Surabaya.',
  move: 'An hour south of Surabaya via Mojokerto or Pandaan. A car, and a guide for the Penanggungan sites.',
  eat: 'The Pacet warungs, which do grilled corn and sate, and the local milk from the dairy farms.'
},

'WSU-padang-panjang': {
  intro: [
    'Padang Panjang is a small town at about seven hundred metres in the Minangkabau highlands between Padang and Bukittinggi, and it is the cultural and educational centre of Minangkabau arts: the Indonesian Institute of the Arts has a campus here teaching the randai theatre, the saluang flute, the talempong gong chimes and silek, the local martial art.',
    'The town sits in a saddle between Marapi and Singgalang with the Anai valley dropping away to the west, and the railway from Padang climbs through that valley on a rack-and-pinion section built by the Dutch, which is one of only a handful ever built in the tropics. The line is not in regular passenger service but the Anai valley itself, with the Lembah Anai waterfall dropping straight beside the road, is on the main route up.',
    'Two other things justify a stop. The Minangkabau Culture Documentation Centre holds manuscripts, instruments and textiles and is the serious repository for the culture. And Lake Singkarak, the second largest in Sumatra, is twenty minutes south, with a road along the shore, the endemic bilih fish, and far fewer visitors than Maninjau. The Tour de Singkarak cycle race goes round it each year.'
  ],
  see: [
    { n: 'The arts institute',
      d: 'Where randai theatre, the saluang flute, talempong chimes and silek are taught. Performances are often open.' },
    { n: 'The Anai valley',
      d: 'The road and rail route up from Padang, with the Lembah Anai waterfall beside the road and a Dutch rack railway.' },
    { n: 'Lake Singkarak',
      d: 'Twenty minutes south, the second largest lake in Sumatra, with a shore road and the endemic bilih fish.' },
    { n: 'The Culture Documentation Centre',
      d: 'Manuscripts, instruments and textiles, and the serious repository for Minangkabau material.' },
    { n: 'The two volcanoes',
      d: 'Marapi and Singgalang on either side of the saddle the town sits in.' },
    { n: 'Silek',
      d: 'The Minangkabau martial art, taught here and performed at ceremonies, which is the basis of the randai movement.' }
  ],
  when: 'May to September is drier. The highlands are cool and misty in any month.',
  stay: 'Half a day, or a night.',
  move: 'Forty minutes from Bukittinggi, ninety from Padang, on the main road. A car or a bus.',
  eat: 'Minangkabau food, and the bilih fish from Singkarak, which is fried whole and is specific to that lake.'
},

'NSU-parapat': {
  intro: [
    'Parapat is the town on the eastern shore of Lake Toba from which the ferries to Samosir leave, and it is the main access point to the lake from Medan. It is a transit town: hotels, a ferry pier, a market, and a long waterfront that Indonesian visitors use as a resort.',
    'It has a particular piece of history. Sukarno was interned here by the Dutch in 1948 during the second police action, in a villa on the lakeshore, and the house is still standing. The town was developed as a Dutch hill resort before that, which is why it has the hotels it does.',
    'The honest advice is to pass through. Samosir, an hour by ferry, is where the interest is, and Tuk Tuk on the island has better and cheaper accommodation in better surroundings. What Parapat does offer is the Sipiso-piso waterfall an hour north, the Simalungun museum, and the view across the lake from the Bukit Simarjarunjung ridge above the town, which takes in the whole southeastern basin. The ferries run through the day and the crossing is a pleasant hour.'
  ],
  see: [
    { n: 'The Samosir ferry',
      d: 'An hour across to Tuk Tuk, several a day, which is the main reason to be here.' },
    { n: 'The Sukarno villa',
      d: 'Where he was interned by the Dutch in 1948, on the lakeshore, still standing.' },
    { n: 'Bukit Simarjarunjung',
      d: 'A ridge above the town with the whole southeastern basin of the lake below it.' },
    { n: 'The Simalungun museum',
      d: 'Batak Simalungun material culture, which is a different Batak group from the Toba Batak on the island.' },
    { n: 'Sipiso-piso',
      d: 'An hour north, a hundred-and-twenty-metre fall off the caldera rim with the whole lake behind it.' },
    { n: 'The waterfront',
      d: 'Which Indonesian visitors use as a resort, with boats, swimming and a market.' }
  ],
  when: 'May to September is drier. The lake is cool all year at nine hundred metres.',
  stay: 'A few hours, or a night if the ferry timing forces it.',
  move: 'Four hours from Medan, or two from Silangit airport. Ferries to Tuk Tuk through the day.',
  eat: 'Batak food in the town, and the lake fish. Better eating on Samosir.'
},

'WSU-pariaman': {
  intro: [
    'Pariaman is a town on the west Sumatran coast an hour north of Padang, and it is a Minangkabau coastal town with a long beach, a fishing fleet and a commuter railway from Padang, which makes it the easiest beach day from the city.',
    'The thing it is known for is Tabuik, a festival on the tenth of Muharram commemorating the deaths of Hasan and Husayn at Karbala. Two enormous tiered structures, decorated and several metres high, are built by two rival parts of the town, paraded with drumming and then carried into the sea and broken up. It is a Shia-derived observance in an overwhelmingly Sunni region, brought by Indian soldiers in the colonial period, and it is now a civic festival that the whole town takes part in regardless of doctrine.',
    'The rest is beaches and islands. The town beach is long and grey-sand with warungs, and three small islands offshore, Angso Duo, Kasiak and Tangah, are reachable by boat in twenty minutes with white sand and snorkelling. Angso Duo has a saint’s grave on it and is a minor pilgrimage site. The railway from Padang runs along the coast and is cheap and slow, which is a pleasant way to arrive.'
  ],
  see: [
    { n: 'Tabuik',
      d: 'On the tenth of Muharram: two tiered structures built by rival parts of the town, paraded, then broken in the sea.' },
    { n: 'Angso Duo',
      d: 'An island twenty minutes offshore with white sand, snorkelling and a saint’s grave that draws pilgrims.' },
    { n: 'The town beach',
      d: 'Long grey sand with warungs and the fishing fleet, which is the easiest beach day from Padang.' },
    { n: 'The railway from Padang',
      d: 'Along the coast, cheap and slow, which is the best way to arrive.' },
    { n: 'The Tabuik history',
      d: 'A Shia-derived observance brought by Indian soldiers in the colonial period, now a civic festival regardless of doctrine.' },
    { n: 'The sala lauak',
      d: 'A fried fish-and-rice-flour ball sold on the beach, which is specifically a Pariaman thing.' }
  ],
  when: 'May to September is drier. The Tabuik date moves with the Islamic calendar; check it.',
  stay: 'A day from Padang, or a night for Tabuik.',
  move: 'An hour north of Padang by road or on the commuter railway. Boats to the islands from the beach.',
  eat: 'Sala lauak on the beach, and the Minangkabau coastal cooking, which uses more fish than the highland version.'
},

'CJV-pekalongan': {
  intro: [
    'Pekalongan is a town on the north coast of central Java and it is the batik city: UNESCO recognised it as a creative city for crafts in 2014, and the industry here is larger and more commercially oriented than the court batik of Yogyakarta and Solo. The north coast style is brighter, more varied and more willing to absorb outside motifs.',
    'That absorption is the interest. Pekalongan batik developed under Chinese, Dutch, Arab and Javanese influence simultaneously, and there are distinct historical traditions: batik Encim made for Chinese Indonesian customers with Chinese motifs, batik Belanda made for Dutch customers with European flowers and fairy-tale scenes, and batik Jlamprang with an Indian-derived geometric pattern. All three are made still.',
    'The Batik Museum in the town is good and has examples of all of these with the techniques explained, and it runs short workshops. The industry is in the surrounding kampungs: Kauman, Pesindon and Kemplong have workshops doing both hand-drawn tulis and stamped cap work, and you can walk into them. Pekalongan is also sinking and flooding as the north coast subsides, which is visible and is a serious problem for the city.'
  ],
  see: [
    { n: 'The Batik Museum',
      d: 'With examples of the Encim, Belanda and Jlamprang traditions, the techniques explained, and short workshops.' },
    { n: 'The kampung workshops',
      d: 'Kauman, Pesindon and Kemplong, doing hand-drawn tulis and stamped cap work, open to walk into.' },
    { n: 'Batik Belanda and Encim',
      d: 'Made for Dutch and Chinese Indonesian customers, with European and Chinese motifs. A specifically north coast thing.' },
    { n: 'Batik Jlamprang',
      d: 'An Indian-derived geometric pattern that is Pekalongan’s own, and is still produced.' },
    { n: 'The International Batik Centre',
      d: 'A large market building where the whole trade sells, from cheap printed cloth to serious tulis work.' },
    { n: 'The subsidence',
      d: 'The town is sinking and the coastal districts flood. Visible, and a serious problem the city is dealing with.' }
  ],
  when: 'May to September. The north coast is hot and humid and the flooding is worse in the wet season.',
  stay: 'One night.',
  move: 'Trains from Jakarta and Semarang stop here. Becak and ride-hailing in the town.',
  eat: 'Nasi megono, rice with chopped young jackfruit, which is the Pekalongan dish, and the tauto beef soup.'
},

'KAL-pontianak': {
  intro: [
    'Pontianak is a city of about seven hundred thousand in west Kalimantan and the equator runs through it: there is a monument on the line, and twice a year at the equinox the sun is directly overhead at noon and vertical objects cast no shadow at all, which the city makes a small festival of.',
    'It sits at the confluence of the Kapuas, the longest river in Indonesia, and the Landak, and the city is built along both. The Kadriah palace of 1771, the sultanate’s wooden residence on the river, and the Jami mosque beside it, built in ironwood with no nails, are the historic core and both are reached by crossing the river by small boat, which is how the city still largely moves.',
    'Pontianak has a very large Chinese Indonesian population, mostly Hakka and Teochew, and the food and the temples reflect that: it is one of the best eating cities in Indonesia and almost nobody outside the country knows it. The city is also the departure point for the Kapuas, for Betung Kerihun in the far interior, and for Gunung Palung national park south of it, which has one of the densest orangutan populations in Borneo.'
  ],
  see: [
    { n: 'The equator monument',
      d: 'On the line, with a festival at the equinox when vertical objects cast no shadow at noon.' },
    { n: 'The Jami mosque',
      d: 'Built in ironwood without nails in 1771, beside the sultanate palace, reached by boat across the river.' },
    { n: 'Kadriah palace',
      d: 'The sultanate’s wooden residence of 1771, on the far bank, with the regalia inside.' },
    { n: 'The Chinese food',
      d: 'Hakka and Teochew, and among the best in Indonesia. Chai kue, kwetiau and the coffee shops.' },
    { n: 'The river crossing',
      d: 'By small boat between the two banks, which is how a great deal of the city still moves.' },
    { n: 'Gunung Palung',
      d: 'South of the city, with one of the densest orangutan populations in Borneo, reached by boat and road.' }
  ],
  when: 'May to September is marginally drier. The city is equatorial and wet in most months, and hazy in the fire season.',
  stay: 'Two nights.',
  move: 'Fly to Pontianak. Boats across the river, and ride-hailing in the city.',
  eat: 'Chai kue, steamed vegetable dumplings, kwetiau and the kopi tiam coffee. One of the best eating cities in Indonesia.'
},

'SSU-kemaro': {
  intro: [
    'Pulau Kemaro is a small island in the Musi river downstream from central Palembang, and it holds a Chinese temple, a pagoda and a legend. The story is that a Chinese prince came to marry a Palembang princess and sent seven jars which the local people, finding only vegetables on top, threw into the river; the gold underneath went with them, and the prince and princess drowned looking for it.',
    'The temple, Hok Tjing Rio, is the focus of a substantial Chinese Indonesian pilgrimage each year at Cap Go Meh, fifteen days after the lunar new year, when thousands of people come from across Sumatra and from Singapore and Malaysia, boats fill the river, and the island is covered in red. On an ordinary day there are a handful of people and a caretaker.',
    'The nine-storey pagoda was built in 2006 and can be climbed. There is also a tomb attributed to the princess, a banyan tree that couples tie ribbons to, and a view back up the river to the Ampera bridge. The island is reached in twenty minutes by boat from the Benteng Kuto Besak quay and the trip is more interesting than the destination, because it goes past the floating houses, the timber yards and the fertiliser works.'
  ],
  see: [
    { n: 'Hok Tjing Rio temple',
      d: 'The Chinese temple on the island, which is the focus of a large pilgrimage at Cap Go Meh each year.' },
    { n: 'Cap Go Meh',
      d: 'Fifteen days after the lunar new year, when thousands come from across Sumatra and the region and the river fills with boats.' },
    { n: 'The nine-storey pagoda',
      d: 'Built in 2006, climbable, with the river and the Ampera bridge from the top.' },
    { n: 'The legend',
      d: 'The prince, the princess and seven jars of gold thrown into the river, which the whole island is built around.' },
    { n: 'The boat trip',
      d: 'Twenty minutes down the Musi past the floating houses and the timber yards, which is better than the island.' },
    { n: 'The banyan',
      d: 'Which couples tie ribbons to, in the usual way, and which is taken seriously by the people doing it.' }
  ],
  when: 'Any month. Cap Go Meh, fifteen days after the lunar new year, if you want the full version.',
  stay: 'Two hours including the boat.',
  move: 'Twenty minutes by boat from the Benteng Kuto Besak quay in Palembang.',
  eat: 'Back in Palembang for pempek and tekwan.'
},

'JKT-ragunan': {
  intro: [
    'Setu Babakan is a Betawi cultural village in south Jakarta, built around a lake, and it is the official attempt to preserve the culture of the original inhabitants of the city. The Betawi are the creole population of Batavia, formed from Javanese, Sundanese, Balinese, Malay, Chinese, Arab and Portuguese-speaking Mardijker elements over three centuries, and their language, food, music and architecture are all distinct.',
    'The village has traditional Betawi houses with the characteristic bale verandah, a museum with the material culture, and performances at weekends: the ondel-ondel giant puppets, the tanjidor brass band that derives from Dutch plantation orchestras, the gambang kromong that mixes Chinese and Javanese instruments, and lenong theatre. It is a constructed cultural centre rather than an old village, and it is the best place to encounter the city’s own culture.',
    'Ragunan zoo is nearby and is worth separating out: it is a hundred and forty hectares with a reasonable Indonesian collection including a Komodo dragon house, a primate centre with Javan gibbons and orangutans, and a great deal of old-fashioned enclosure design. It is very busy on Sundays. Both sites are in the south of the city on the MRT line, which makes them accessible in a way most of Jakarta is not.'
  ],
  see: [
    { n: 'The Setu Babakan performances',
      d: 'Ondel-ondel puppets, tanjidor brass, gambang kromong and lenong theatre, at weekends.' },
    { n: 'The Betawi museum',
      d: 'Material culture of the creole population of old Batavia, with the house types and the instruments.' },
    { n: 'The traditional houses',
      d: 'With the bale verandah and the carved fascia, which is the Betawi form and is otherwise almost gone from the city.' },
    { n: 'Ragunan zoo',
      d: 'A hundred and forty hectares with Komodo dragons, Javan gibbons and orangutans, and old-fashioned enclosures.' },
    { n: 'The Betawi food',
      d: 'Kerak telor, soto Betawi and bir pletok, a non-alcoholic spiced drink, all sold at the village.' },
    { n: 'The MRT',
      d: 'Both sites are on the line south, which makes them reachable without an hour in traffic.' }
  ],
  when: 'May to September. Weekends for the performances, weekdays for the zoo.',
  stay: 'Half a day.',
  move: 'South Jakarta on the MRT to Lebak Bulus or Ragunan, then a short ride.',
  eat: 'Kerak telor, a Betawi omelette cooked over charcoal, and soto Betawi, which is a coconut-milk beef soup.'
},

'CJV-rawa-pening': {
  intro: [
    'Rawa Pening is a shallow lake of about twenty-six hundred hectares south of Semarang, in a basin between four volcanoes, and the thing you notice first is that a large part of it is covered in water hyacinth. That is a problem rather than a feature: the hyacinth has choked a significant share of the open water, it is harvested continuously, and it is also woven into furniture and baskets in the villages round the shore, which is a reasonable response to it.',
    'The lake is shallow enough that fishermen work it from small boats with traps and nets, and the standard thing to do is go out at dawn with one, when the mist sits on the water and Merbabu, Telomoyo, Ungaran and Sumbing are visible round the rim. The fishing platforms and the boats in the mist are what photographers come for.',
    'Around the shore are Bukit Cinta, a viewpoint and park on the eastern side, the Ambarawa railway museum ten minutes north with its working rack locomotive, and the Gedong Songo temples on the Ungaran slopes. The hyacinth weaving cooperatives at Kesongo and Banyubiru take visitors. The lake is also the source of the Tuntang river and the local legend about a boy turned into a dragon is attached to its creation.'
  ],
  see: [
    { n: 'Dawn on the water',
      d: 'Out with a fisherman when the mist is on the lake and four volcanoes are visible round the rim.' },
    { n: 'Bukit Cinta',
      d: 'A viewpoint and park on the eastern shore with the whole lake and the mountains behind it.' },
    { n: 'The hyacinth weaving',
      d: 'Cooperatives at Kesongo and Banyubiru turning the invasive weed into furniture and baskets.' },
    { n: 'The fishing platforms',
      d: 'Bamboo structures out in the shallow water, which is what most photographs of the lake show.' },
    { n: 'Ambarawa',
      d: 'Ten minutes north, the railway museum with the working 1902 rack locomotive.' },
    { n: 'The hyacinth problem',
      d: 'Which has choked a large share of the open water and is harvested continuously. Worth understanding.' }
  ],
  when: 'May to September. Dawn, for the mist and the mountains.',
  stay: 'Half a day.',
  move: 'An hour south of Semarang near Ambarawa and Salatiga. A car. Boats are hired at the shore villages.',
  eat: 'Lake fish at the shore warungs, and Salatiga nearby is known for its food.'
},

'FLO-ruteng': {
  intro: [
    'Ruteng is a town at about eleven hundred metres in the Manggarai highlands of western Flores, cool and often in cloud, and it is the base for the best things in that part of the island: the spider-web rice fields at Cancar, the Liang Bua cave where Homo floresiensis was found, and the walk up to Wae Rebo.',
    'Wae Rebo is the one to make time for. It is a Manggarai village of seven conical thatched houses, the mbaru niang, on a shelf at eleven hundred metres, reached by a three-hour walk up from Denge with no road access, and it won a UNESCO award for the restoration of the houses. You stay in one, which means sleeping on the floor of a four-storey conical structure with an extended family, and it is the best thing in Flores.',
    'Ruteng itself has a Manggarai market with a five-day cycle, a Catholic seminary with a small museum, and the Ranamese lake twenty minutes east in forest. The caci, a Manggarai whip duel between two men with a whip and a shield, is performed at ceremonies and is a real contest. The coffee from these slopes is among the best in Indonesia and is sold green in the market.'
  ],
  see: [
    { n: 'Wae Rebo',
      d: 'Seven conical thatched houses at eleven hundred metres, a three-hour walk up, where you stay the night.' },
    { n: 'The spider-web fields',
      d: 'At Cancar fifteen minutes west, rice fields laid out in radial wedges by a communal land system.' },
    { n: 'Liang Bua',
      d: 'Fourteen kilometres north, the cave where Homo floresiensis was found in 2003.' },
    { n: 'The Ruteng market',
      d: 'A Manggarai highland market on a five-day cycle, with the green coffee from these slopes.' },
    { n: 'Caci',
      d: 'A Manggarai whip duel with a whip and a shield, performed at ceremonies, and genuinely a contest.' },
    { n: 'Ranamese lake',
      d: 'Twenty minutes east in forest on the road to Bajawa, with a path round it and good birding.' }
  ],
  when: 'April to November. The highlands are cool and in cloud much of the time, and the Wae Rebo path is mud in the wet.',
  stay: 'Two nights, plus one at Wae Rebo.',
  move: 'Four hours east of Labuan Bajo on the Trans-Flores road. A car or a bus, then a motorbike to Denge for Wae Rebo.',
  eat: 'Ruteng market food, and the coffee, which is grown on the hills immediately around the town.'
},

'WJV-saung-angklung': {
  intro: [
    'Saung Angklung Udjo is a workshop and performance venue in eastern Bandung dedicated to the angklung, the Sundanese bamboo instrument in which each tube or set of tubes plays a single note and a melody requires a group of players each shaking one. UNESCO listed it as intangible cultural heritage in 2010.',
    'The place was founded in 1966 by Udjo Ngalagena and it does three things: it makes the instruments, from bamboo cut at a particular time of year and cured, which you can watch; it teaches, with several hundred children involved; and it performs daily in an open bamboo auditorium.',
    'The performance is aimed at visitors and is unashamed about it, running about ninety minutes with wayang golek rod puppets, a children’s dance, a gamelan degung ensemble, an angklung orchestra and, at the end, the audience each given an angklung and conducted through a tune by hand signals, which is the part that sticks. It is genuinely well done and it is the only place in Indonesia where this particular instrument is presented properly. Bandung also has a more serious angklung scene in the schools, which this centre largely created.'
  ],
  see: [
    { n: 'The afternoon performance',
      d: 'Ninety minutes of puppets, dance, gamelan degung and an angklung orchestra, every day.' },
    { n: 'The audience angklung',
      d: 'At the end everyone is given an instrument and conducted through a tune by hand signals. It works.' },
    { n: 'The instrument workshop',
      d: 'Bamboo cut at a particular season, cured and tuned, which you can watch being made.' },
    { n: 'Wayang golek',
      d: 'Sundanese rod puppets, which are a different tradition from the Javanese shadow puppets.' },
    { n: 'The children’s orchestra',
      d: 'Several hundred local children learn here, and they are the ones playing.' },
    { n: 'The UNESCO listing',
      d: 'The angklung was listed as intangible heritage in 2010, and this centre is largely why the tradition survived.' }
  ],
  when: 'Any month. One performance most afternoons; book ahead at weekends and in holidays.',
  stay: 'Two hours.',
  move: 'Eastern Bandung at Padasuka. A taxi or ride-hailing; the traffic in Bandung is heavy.',
  eat: 'Bandung, for batagor and siomay, which are both local inventions.'
},

'SSW-sengkang': {
  intro: [
    'Sengkang is a town on Lake Tempe in south Sulawesi, about four hours north of Makassar, and it is the centre of Bugis silk weaving. The silk is produced locally, from mulberry grown around the lake, and woven on hand looms into sarongs with the distinctive Bugis check and stripe patterns, which you can watch in the workshops in the town.',
    'Lake Tempe itself is the other half and it is unusual: a shallow floodplain lake that expands from about thirteen thousand hectares in the dry season to over thirty thousand in the wet, and which has been argued to sit on the suture between two tectonic plates, which is offered as an explanation for the odd mixture of Asian and Australian fish species in it.',
    'People live on the water. Floating houses, built on bamboo and timber rafts and moved as the water rises and falls, are moored in groups across the lake, and the standard thing to do is take a boat out among them at dawn or dusk with the pelicans and the fishing platforms. There is an annual festival in August, Maccera Tappareng, with boat races and a buffalo sacrifice to the lake.'
  ],
  see: [
    { n: 'The floating houses',
      d: 'Built on rafts and moved as the water level changes, moored in groups across the lake. Visit by boat.' },
    { n: 'The silk weaving',
      d: 'Bugis silk from locally grown mulberry, woven on hand looms, in workshops in the town.' },
    { n: 'A boat at dawn',
      d: 'Out among the houses and fishing platforms with the pelicans, which is the thing to do here.' },
    { n: 'The expanding lake',
      d: 'Thirteen thousand hectares in the dry season and over thirty thousand in the wet, which is why nothing is permanent.' },
    { n: 'Maccera Tappareng',
      d: 'The August festival with boat races and a buffalo sacrifice to the lake.' },
    { n: 'The fish',
      d: 'An odd mixture of Asian and Australian species, which is argued to reflect the tectonic suture under the lake.' }
  ],
  when: 'April to October. The lake is at its smallest and the boats easiest in the dry season.',
  stay: 'One night.',
  move: 'Four hours north of Makassar by road, on the way to Toraja. Boats hired at the lake shore.',
  eat: 'Lake fish, and the Bugis specialties of the district. Sengkang has simple places.'
},

'WJV-situ-patenggang': {
  intro: [
    'Situ Patenggang is a freshwater lake at about fifteen hundred metres in the Ciwidey highlands south of Bandung, surrounded by tea plantations, and it is the gentle counterpart to Kawah Putih twenty minutes up the road: where the crater lake is white, acidic and lifeless, this one is green, cold and full of fish.',
    'It has a legend that gives it its name: two lovers separated as children, who searched for each other and met at a stone in the lake, which is Batu Cinta, the stone of love. Couples row out to it, and local tradition holds that doing so guarantees a lasting relationship. There is also a heart-shaped island, built rather than natural, which is photographed heavily.',
    'What makes the lake worth an hour is the setting rather than the water: tea on every slope, cold clear air, and boats you can row or be rowed in. Glamping and photo-spot developments have arrived on the shore in the last decade, which is a matter of taste. The combination with Kawah Putih, the Rancabali tea estates, the Cimanggu hot springs and the strawberry farms makes a good day from Bandung.'
  ],
  see: [
    { n: 'The lake and the tea',
      d: 'Green water at fifteen hundred metres with tea plantations on every slope, which is the whole setting.' },
    { n: 'Batu Cinta',
      d: 'The stone in the lake where the legendary lovers met, rowed out to by couples.' },
    { n: 'Rowing out',
      d: 'Boats you can row or be rowed in, which is the standard thing and is pleasant in cold clear air.' },
    { n: 'Kawah Putih',
      d: 'Twenty minutes up the road, the white acid crater lake, which is the complete contrast.' },
    { n: 'The Rancabali estates',
      d: 'Thousands of hectares of tea around the lake, which you drive through and can walk in.' },
    { n: 'Cimanggu hot springs',
      d: 'Volcanic hot water in pools on the way down, used by local families.' }
  ],
  when: 'May to September. Cool and misty in the afternoons. Weekdays; the weekend brings Bandung out.',
  stay: 'An hour, within a Ciwidey day.',
  move: 'Two hours south of Bandung. A car; the road is winding and busy at weekends.',
  eat: 'Warungs at the lake, the strawberries from the farms, and the tea estate restaurants.'
},

'PAP-sorong': {
  intro: [
    'Sorong is a city of about two hundred and fifty thousand at the western tip of the Bird’s Head peninsula of Papua, and it exists for visitors as the gateway to Raja Ampat: everyone flying to the archipelago lands here and takes the ferry to Waisai, two hours across.',
    'It is an oil and timber town with a port, and it is not a destination. What it is useful for is practical: this is where you buy anything you will need in the islands, because the homestays have no shops and Waisai has very little. Dive kit, batteries, sunscreen, cash from an ATM that works, and the Raja Ampat conservation levy, which is paid here or at Waisai and is checked.',
    'If you have a day, there are a few things. The Sorong market is good and sells the Papuan staples. Doom and Soop islands are twenty minutes offshore with beaches and a Dutch-era settlement on Doom that was the regional capital before the mainland was developed. The Klasaman and Klamono oilfields nearby are among the oldest in Indonesia, drilled from the 1930s. And the bird of paradise lekking sites at Klasow valley and Malagufuk, two hours inland, are a serious reason to spend two nights rather than none.'
  ],
  see: [
    { n: 'Malagufuk and the Klasow valley',
      d: 'Bird of paradise lekking sites two hours inland, with a village stay, which is a real reason to delay.' },
    { n: 'Doom island',
      d: 'Twenty minutes offshore, with a Dutch-era settlement that was the regional capital before the mainland.' },
    { n: 'The market',
      d: 'Good, and selling the Papuan staples: sago, fish, betel and the forest produce.' },
    { n: 'Buying supplies',
      d: 'The practical function of the city. The islands have no shops, so buy here.' },
    { n: 'The conservation levy',
      d: 'Paid here or at Waisai for Raja Ampat, and checked. Not optional.' },
    { n: 'The Waisai ferry',
      d: 'Two hours across to the archipelago, twice daily, which is why almost everybody is here.' }
  ],
  when: 'October to April for Raja Ampat. The city itself is wet most of the year.',
  stay: 'One night, or two for the birds inland.',
  move: 'Fly to Sorong from Jakarta, Makassar or Manado. Ferry to Waisai twice a day.',
  eat: 'Papuan and Makassarese food in the town, and the fish at the port.'
},

'NTT-timor-tengah': {
  intro: [
    'The Timorese highlands inland from Kupang, around the towns of Soe and Kefamenanu, are among the least visited parts of Indonesia, and they have a traditional architecture that is quite distinct: the ume kbubu, a round house with a conical thatched roof reaching almost to the ground, with no windows, a single low door, and a fire inside that smokes the maize hung in the roof.',
    'The country is dry savannah and limestone at between eight hundred and fifteen hundred metres, with sandalwood historically, eucalyptus, and a long dry season that turns everything brown from May to November. The Atoni and Tetun peoples live here and the ikat weaving is strong and specific to each district, with motifs that identify a wearer’s origin precisely.',
    'Boti is the village most often visited: a community in the hills south of Soe that has deliberately maintained its own government under a hereditary chief, its own religion alongside Christianity, and a rule that men do not cut their hair. Visitors are received formally, stay in the compound and are expected to bring betel and to follow the household’s rules. It is a serious and genuine arrangement and should not be approached as a photo stop.'
  ],
  see: [
    { n: 'The ume kbubu',
      d: 'Round houses with conical roofs to the ground, no windows and a fire inside that smokes the maize in the roof.' },
    { n: 'Boti',
      d: 'A village under a hereditary chief with its own government and religion. Received formally; bring betel.' },
    { n: 'The ikat weaving',
      d: 'Specific to each district, with motifs that identify where a wearer comes from precisely.' },
    { n: 'The savannah',
      d: 'Dry limestone country at eight hundred to fifteen hundred metres, brown from May to November.' },
    { n: 'Fatumnasi',
      d: 'A village under Mount Mutis at fifteen hundred metres, with eucalyptus forest and the highest point in West Timor.' },
    { n: 'Oinlasi market',
      d: 'A large weekly market south of Soe where the highland villages trade, with the cloth and the produce.' }
  ],
  when: 'May to November, the dry season. The roads are poor in the wet and the villages hard to reach.',
  stay: 'Three nights.',
  move: 'Three hours from Kupang to Soe, then local transport or a hired car. A guide for the villages.',
  eat: 'Jagung bose, maize cooked with beans, which is the highland staple, and se’i smoked meat.'
},

'LPG-bakauheni': {
  intro: [
    'Bakauheni is the ferry port at the southern tip of Sumatra, across the Sunda Strait from Merak in Java, and it is one of the busiest crossings in the world: several hundred thousand vehicles a month, roll-on roll-off ferries running continuously, and at the Eid holiday a queue of lorries and buses that extends for kilometres and a crossing that can take a day to complete.',
    'The strait itself is twenty-four kilometres at the narrowest and the crossing takes about two hours. On a clear day Anak Krakatau is visible to the west, which puts the 1883 and 2018 events into a concrete frame: the tsunamis generated by both reached these coasts, and there are warning towers along the shore.',
    'The port area has been developed with a tower, Menara Siger, a bright yellow structure on the hill above the terminal shaped after the Lampung bridal crown, which is the province’s symbol and functions as a gateway marker. There are viewpoints over the strait, a long bridge project that has been proposed and shelved repeatedly, and beaches east along the coast at Kalianda with Krakatoa boat trips. For most people Bakauheni is simply the point at which Sumatra begins, and it is worth two hours on deck for that.'
  ],
  see: [
    { n: 'The crossing',
      d: 'Two hours across the Sunda Strait, running continuously, and one of the busiest ferry routes in the world.' },
    { n: 'Krakatoa from the deck',
      d: 'Visible to the west on a clear day, which puts both the 1883 and the 2018 events into a concrete frame.' },
    { n: 'Menara Siger',
      d: 'A bright yellow tower on the hill above the port, shaped after the Lampung bridal crown.' },
    { n: 'The tsunami towers',
      d: 'Warning structures along this coast, which are a reminder that the hazard is current rather than historical.' },
    { n: 'Kalianda',
      d: 'An hour north, with beaches, hot springs and the boats out to Anak Krakatau.' },
    { n: 'The Eid crossing',
      d: 'When the queue extends for kilometres and the crossing can take a day. Avoid, or experience it deliberately.' }
  ],
  when: 'April to October. The strait is rough from November to March and sailings are sometimes suspended.',
  stay: 'Two hours, which is the crossing.',
  move: 'Ferries from Merak in Java run continuously. Buses and cars drive on; foot passengers walk on.',
  eat: 'On the ferry, which sells instant noodles and coffee, or at the terminal.'
},

'LPG-lampung-city': {
  intro: [
    'Bandar Lampung is the capital of Lampung province, a city of about a million at the head of a bay at the southern tip of Sumatra, and it is where almost everybody arriving from Java by ferry goes next. It is built on hills around the bay, which gives it a more varied shape than most Indonesian cities.',
    'The province is coffee and pepper country and the city is the port for both: Lampung robusta is a significant share of Indonesian coffee exports, and the black pepper from these hills has a protected designation. The Lampung textile tradition, tapis, which is cloth embroidered with gold thread in geometric patterns, is in the provincial museum along with the megalithic material from the Pasemah-related sites inland.',
    'The city itself has a monument to the 1883 Krakatoa tsunami, which killed thousands along this coast, and the Krakatau monument is a steel buoy carried inland by the wave. Beyond that it is a transit and supply city: the base for Way Kambas with its elephants and rhinos, for the Krui surf coast, for Teluk Kiluan and the dolphins, and for Pahawang and the snorkelling. Two days is enough and most of it should be spent somewhere else.'
  ],
  see: [
    { n: 'The Lampung Provincial Museum',
      d: 'With the tapis gold-thread textiles, megalithic material and the province’s history.' },
    { n: 'The Krakatau monument',
      d: 'A steel buoy carried inland by the 1883 wave, left as a memorial in the city.' },
    { n: 'Lampung coffee and pepper',
      d: 'Both from the hills behind the city, both significant exports, and sold in the markets.' },
    { n: 'The bay from the hills',
      d: 'The city is built on slopes around the water, which gives it viewpoints most Indonesian cities lack.' },
    { n: 'Way Kambas',
      d: 'Three hours north, with the elephant centre and the rhino sanctuary.' },
    { n: 'Teluk Kiluan and Pahawang',
      d: 'Both within four hours, for dolphins and for snorkelling, which is what most visitors are here to arrange.' }
  ],
  when: 'May to September is drier.',
  stay: 'One night in transit.',
  move: 'Fly to Radin Inten, or the ferry from Merak to Bakauheni and two hours by road. Ride-hailing in the city.',
  eat: 'Seruit, grilled fish mashed with sambal and fermented durian, which is the Lampung dish and is an acquired taste.'
},

'BKA-manggar': {
  intro: [
    'Manggar is a town on the eastern side of Belitung, and it calls itself the city of a thousand coffee shops. The figure is an exaggeration but the habit is real: there are a great many warung kopi in a small town, they open early, and the convention is that men sit in them for long stretches reading and arguing, which is a legacy of the tin mining period when shifts and waiting created the custom.',
    'The coffee is robusta, served black and sweet or with condensed milk, and the shops are plain rooms with marble-topped tables. Several have been there for generations. It is a genuinely distinctive social institution and it is the reason to stop in a town that otherwise has little.',
    'Manggar was also the centre of the Belitung tin industry on the eastern side, and the pits, tailings and flooded workings are around it, along with a mining museum. The coast nearby has Burung Mandi beach with fishing boats, a Chinese temple on the hill above it, and Bukit Batu with the granite boulders that the whole island is known for. The eastern side of Belitung gets a fraction of the visitors the west does.'
  ],
  see: [
    { n: 'The coffee shops',
      d: 'A great many in a small town, open early, with marble tables and men who stay for hours. The town’s institution.' },
    { n: 'The tin workings',
      d: 'Pits, tailings and flooded quarries around the town, with a small mining museum.' },
    { n: 'Burung Mandi',
      d: 'A fishing beach nearby with boats drawn up and a Chinese temple on the hill above it.' },
    { n: 'Bukit Batu',
      d: 'Granite boulders on the eastern coast, the same formation as the famous western beaches with nobody at them.' },
    { n: 'The coffee habit',
      d: 'A legacy of the mining shifts. Ask about it; people will explain it at length over several cups.' },
    { n: 'The eastern coast',
      d: 'A fraction of the visitors the Tanjung Kelayang side gets, with the same granite and the same water.' }
  ],
  when: 'April to October. The Java Sea is calmer and the beaches better.',
  stay: 'Half a day, or a night.',
  move: 'An hour and a half east of Tanjung Pandan across the island. A car or a scooter.',
  eat: 'Coffee, repeatedly, and mie Belitung and the seafood.'
},

'SSW-pare-pare': {
  intro: [
    'Pare-Pare is a port town of about a hundred and fifty thousand on the west coast of south Sulawesi, midway between Makassar and the Toraja highlands, and almost everybody passes through it on the road north. It is a Bugis port with a long trading history and it was the birthplace of B. J. Habibie, the engineer who became Indonesia’s third president in 1998 and oversaw the transition to democratic elections.',
    'The Habibie connection is the town’s main claim and it is taken seriously: there is a museum in his family house, a monument, and a park. He is a significant figure in Indonesian history, both for the aeronautical engineering career that preceded politics and for the decision to hold free elections and to allow the East Timor referendum.',
    'Otherwise the town is a working port with a waterfront promenade, a market, and a reasonable amount of Dutch-era building. The road north from here to Toraja climbs through the Bugis rice country and then into the mountains, which is the best part of the journey, and the coast road south towards Barru has sea on one side and karst on the other. Pare-Pare is a two-hour stop rather than a destination and it is a good one.'
  ],
  see: [
    { n: 'The Habibie museum',
      d: 'In the family house of Indonesia’s third president, who oversaw the transition to democratic elections.' },
    { n: 'The waterfront',
      d: 'A promenade along the harbour where the town spends the evening, facing west over the strait.' },
    { n: 'The road north',
      d: 'Through the Bugis rice country and into the Toraja mountains, which is the best stretch of the journey.' },
    { n: 'The coast road south',
      d: 'Towards Barru, with the sea on one side and limestone karst on the other.' },
    { n: 'The market',
      d: 'A working Bugis port market, with the fish landed that morning.' },
    { n: 'The Dutch buildings',
      d: 'A reasonable amount of colonial-era fabric around the old port, unrestored and in use.' }
  ],
  when: 'April to October. The west coast is drier than the Toraja highlands.',
  stay: 'Two hours, or a night breaking the journey north.',
  move: 'Three hours north of Makassar on the Toraja road. Buses and cars stop here.',
  eat: 'Grilled fish on the waterfront, and the Bugis dishes of the district.'
},

'RIA-pekanbaru': {
  intro: [
    'Pekanbaru is the capital of Riau province, a city of about a million on the Siak river in central Sumatra, and it is an oil city: the Minas and Duri fields nearby were the largest in Indonesia for decades and the province produced a substantial share of the country’s output. The city is new, wealthy by Sumatran standards, and almost entirely without historic fabric.',
    'The An-Nur Great Mosque is the main building, finished in 1968 and expanded since, in a style drawing on Taj Mahal and Malay elements, set in large gardens. The Riau provincial museum has the Malay material culture, which is worth an hour, and the Balai Adat is a modern building in the traditional Malay form with an interior worth seeing.',
    'The honest position is that Pekanbaru is a transit city. It is the airport for the Riau interior, the road hub for the trans-Sumatran highway, and the starting point for the river journey up to Siak Sri Indrapura with its 1893 palace. It is also the centre of the region worst affected by the peat and plantation fires, and from July to October the haze here can be severe enough to close the airport and the schools, which is worth knowing before booking.'
  ],
  see: [
    { n: 'The An-Nur Great Mosque',
      d: 'Finished 1968, drawing on Taj Mahal and Malay elements, in large gardens, and the city’s main building.' },
    { n: 'Siak Sri Indrapura',
      d: 'Two hours downriver by speedboat, with the 1893 sultanate palace, which is the real destination from here.' },
    { n: 'The Riau Provincial Museum',
      d: 'Malay material culture, textiles and the sultanate history, which is worth an hour.' },
    { n: 'The Balai Adat',
      d: 'A modern building in traditional Malay form with a carved and painted interior.' },
    { n: 'The oil history',
      d: 'Minas and Duri nearby were the largest fields in Indonesia for decades, which is why the city exists in this form.' },
    { n: 'The haze',
      d: 'From July to October the peat and plantation fires can close the airport and the schools. Check before booking.' }
  ],
  when: 'November to May. July to October is the fire and haze season and can be severe.',
  stay: 'One night in transit.',
  move: 'Fly to Pekanbaru, which has connections to Kuala Lumpur and Singapore. The trans-Sumatran highway runs through.',
  eat: 'Asam pedas, a sour and spicy fish stew, and the Malay dishes of the province.'
},

'RIA-rupat': {
  intro: [
    'Rupat is an island off the eastern coast of Riau in the Malacca Strait, about forty kilometres from Dumai, and it has one genuinely remarkable thing: Pesona beach on the northern shore, a stretch of white sand around thirteen kilometres long and in places several hundred metres wide at low tide, with almost nothing built on it.',
    'The sand is fine and white, the water is shallow and warm, and the whole beach is backed by casuarina and scrub. At low tide the exposed flat is wide enough to drive a motorbike along, which people do. There is a handful of simple accommodation and a few warungs at the eastern end and nothing at all along most of it.',
    'The island is also the home of the Akit people, one of the indigenous groups of the Riau coast, who have their own language and were traditionally sea nomads and forest dwellers, and there are Akit villages on the island. Rupat has been designated for tourism development more than once and nothing much has happened, which from a visitor’s point of view is entirely to the good. Getting there means a ferry from Dumai to Tanjung Kapal and then a long rough road north.'
  ],
  see: [
    { n: 'Pesona beach',
      d: 'Thirteen kilometres of white sand, several hundred metres wide at low tide, with almost nothing built on it.' },
    { n: 'The low tide flat',
      d: 'Wide enough to drive a motorbike along, which is what people do, and which is an odd and memorable thing.' },
    { n: 'The Akit villages',
      d: 'One of the indigenous groups of the Riau coast, traditionally sea nomads, with villages on the island.' },
    { n: 'The casuarina backing',
      d: 'Which gives the only shade on the whole beach and is where the warungs are.' },
    { n: 'The Malacca Strait',
      d: 'One of the busiest shipping lanes in the world, with the ships visible from the sand.' },
    { n: 'The absence of development',
      d: 'Designated for tourism more than once and still almost empty, which is the whole appeal.' }
  ],
  when: 'February to October. The northeast monsoon brings rough seas and rain from November to January.',
  stay: 'Two nights.',
  move: 'Ferry from Dumai to Tanjung Kapal, then two hours north on a rough road. Dumai is six hours from Pekanbaru.',
  eat: 'The warungs at the eastern end of the beach, which do fish and rice.'
},

'BKA-tin-mines': {
  intro: [
    'The tin workings of Bangka and Belitung are the reason both islands were settled on any scale, and they are still the main industry. Tin has been mined here since the eighteenth century, the Dutch brought in Chinese labour from the nineteenth to work it, and the two islands produced a significant share of world output for a century.',
    'What a visitor sees now is a landscape of consequences. Open pits that have filled with water make hundreds of lakes across both islands, some of them turquoise from the mineral content and photographed as if they were a feature, which they are not. Tailings and dredged sand cover large areas. Offshore, unregulated small-scale dredging on pontoons works the seabed within sight of the beaches, which damages reef and fisheries and is a serious and politically difficult problem.',
    'There are two museums, the Timah Museum at Pangkalpinang on Bangka and the one at Tanjung Pandan on Belitung, which cover the industry honestly including the Chinese labour history and the modern environmental position. Visiting a working site is possible on Bangka with arrangement. It is worth doing, because the mining explains everything about these islands including the beaches and the food.'
  ],
  see: [
    { n: 'The Timah Museum, Pangkalpinang',
      d: 'The industry’s history including the Chinese labour that built it and the current environmental position.' },
    { n: 'The flooded pits',
      d: 'Hundreds of them across both islands, some turquoise from the mineral content, which are scars rather than features.' },
    { n: 'The offshore dredging',
      d: 'Unregulated pontoons working the seabed within sight of the beaches, which is a serious and contested problem.' },
    { n: 'The Tanjung Pandan museum',
      d: 'On Belitung, with the mining alongside the natural history of the islands.' },
    { n: 'A working site',
      d: 'Possible to visit on Bangka with arrangement, which gives the scale of what is still happening.' },
    { n: 'The Chinese labour history',
      d: 'Which is why a quarter of Bangka’s population is Chinese Indonesian and why the food is what it is.' }
  ],
  when: 'Any month. The museums are indoors.',
  stay: 'Two hours at a museum, half a day with a site visit.',
  move: 'Museums at Pangkalpinang on Bangka and Tanjung Pandan on Belitung. Site visits need arranging locally.',
  eat: 'Lempah kuning on Bangka, mie Belitung on Belitung, both shaped by the Chinese labour history.'
}
};

/* Look-up used by the place page. */
function idGuide(id){ return ID_GUIDE[id] || null; }
function idGuideCount(){ return Object.keys(ID_GUIDE).length; }
