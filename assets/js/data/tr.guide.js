/* ===========================================================
   TURKEY — the written guide

   One entry per place in tr.places.js, in the same shape as every
   other country in the atlas:

     intro   three paragraphs. What the place is, why it is the way
             it is, and the thing a reader would want to be told
             before deciding whether to go.
     see     six things to do, each with a line saying what it
             actually involves rather than how nice it is.
     when    which months, and why, which in this country usually
             means either the altitude or the sea temperature.
     stay    how long it is worth.
     move    how to get there and get around once you are.
     eat     what to eat, named, and where.

   House style, the same as the rest of the atlas: no em dashes,
   and none of the words that make travel writing sound like
   travel writing. Deliberately avoided: "nestled", "boasts",
   "hidden gem", "must-visit", and the construction where every
   sentence opens with a participle.

   TR_WIKI below is the photograph override list: the places whose
   name is not what the article is filed under. Turkish spelling
   is the usual reason, since the dotless i, the ş and the ğ all
   get dropped in English sources.
   =========================================================== */

const TR_WIKI = {
  /* Places whose article is not filed under the name this atlas
     uses. Mostly English names for Turkish sites, a few where the
     atlas name describes a group rather than one article, and the
     handful where two places share a name. */
  'IST-bosphorus':            'Bosphorus',
  'IST-topkapi':              'Topkap\u0131 Palace',
  'IST-suleymaniye':          'S\u00fcleymaniye Mosque',
  'IST-blue-mosque':          'Sultan Ahmed Mosque',
  'IST-grand-bazaar':         'Grand Bazaar, Istanbul',
  'IST-spice-bazaar':         'Spice Bazaar',
  'IST-basilica-cistern':     'Basilica Cistern',
  'IST-chora':                'Church of the Holy Saviour in Chora',
  'IST-archaeology-museum':   'Istanbul Archaeology Museums',
  'IST-galata-tower':         'Galata Tower',
  'IST-dolmabahce':           'Dolmabah\u00e7e Palace',
  'IST-pera':                 'Beyo\u011flu',
  'IST-istiklal':             '\u0130stiklal Avenue',
  'IST-balat':                'Balat, Istanbul',
  'IST-kadikoy':              'Kad\u0131k\u00f6y',
  'IST-ortakoy':              'Ortak\u00f6y',
  'IST-eyup':                 'Ey\u00fcp',
  'IST-city-walls':           'Walls of Constantinople',
  'IST-princes-islands':      'Princes\u2019 Islands',
  'IST-rumeli-hisari':        'Rumelihisar\u0131',
  'IST-rustem-pasa':          'R\u00fcstem Pasha Mosque',
  'IST-cagaloglu-hamami':     'Ca\u011falo\u011flu Hamam',
  'IST-asian-bosphorus':      'Kuzguncuk',

  'CAP-goreme':               'G\u00f6reme',
  'CAP-goreme-museum':        'G\u00f6reme Open Air Museum',
  'CAP-balloons':             'G\u00f6reme',
  'CAP-derinkuyu':            'Derinkuyu underground city',
  'CAP-kaymakli':             'Kaymakl\u0131 Underground City',
  'CAP-rose-valley':          'G\u00f6reme National Park',
  'CAP-devrent':              'Pa\u015faba\u011f\u0131',
  'CAP-uchisar':              'U\u00e7hisar',
  'CAP-ihlara':               'Ihlara Valley',
  'CAP-soganli':              'So\u011fanl\u0131',
  'CAP-avanos':               'Avanos',
  'CAP-hacibektas':           'Hac\u0131bekta\u015f',
  'CAP-erciyes':              'Mount Erciyes',
  'CAP-kayseri':              'Kayseri',

  'IZM-ephesus':              'Ephesus',
  'IZM-pergamon':             'Pergamon',
  'IZM-bergama-asklepion':    'Asclepeion of Pergamon',
  'IZM-priene':               'Priene',
  'IZM-miletus':              'Miletus',
  'IZM-didyma':               'Didyma',
  'IZM-teos':                 'Teos',
  'IZM-sardis':               'Sardis',
  'IZM-izmir':                '\u0130zmir',
  'IZM-alacati':              'Ala\u00e7at\u0131',
  'IZM-cesme':                '\u00c7e\u015fme',
  'IZM-foca':                 'Fo\u00e7a',
  'IZM-sirince':              '\u015eirince',
  'IZM-kusadasi':             'Ku\u015fadas\u0131',

  'PAM-pamukkale':            'Pamukkale',
  'PAM-hierapolis':           'Hierapolis',
  'PAM-aphrodisias':          'Aphrodisias',
  'PAM-afrodisias-museum':    'Sebasteion of Aphrodisias',
  'PAM-laodicea':             'Laodicea on the Lycus',
  'PAM-salda':                'Lake Salda',
  'PAM-kaklik':               'Kakl\u0131k Cave',
  'PAM-denizli':              'Denizli',

  'ANT-antalya':              'Antalya',
  'ANT-kaleici':              'Kaleici',
  'ANT-antalya-museum':       'Antalya Museum',
  'ANT-perge':                'Perga',
  'ANT-aspendos':             'Aspendos',
  'ANT-side':                 'Side, Turkey',
  'ANT-termessos':            'Termessos',
  'ANT-olympos':              'Olympos (Lycia)',
  'ANT-chimaera':             'Chimera (Lycia)',
  'ANT-oludeniz':             '\u00d6l\u00fcdeniz',
  'ANT-kekova':               'Kekova',
  'ANT-patara':               'Patara (Lycia)',
  'ANT-kas':                  'Ka\u015f',
  'ANT-fethiye':              'Fethiye',
  'ANT-kayakoy':              'Kayak\u00f6y',
  'ANT-saklikent':            'Sakl\u0131kent Gorge',
  'ANT-koprulu':              'K\u00f6pr\u00fcl\u00fc Canyon National Park',
  'ANT-lycian-way':           'Lycian Way',

  'ALY-alanya':               'Alanya',
  'ALY-alanya-castle':        'Alanya Castle',
  'ALY-antakya':              'Antakya',
  'ALY-adana':                'Adana',
  'ALY-tarsus':               'Tarsus, Mersin',
  'ALY-kizkalesi':            'Maiden\u2019s Castle (Mersin)',
  'ALY-mamure':               'Mamure Castle',
  'ALY-anamur':               'Anemurium',

  'BOD-bodrum':               'Bodrum',
  'BOD-bodrum-castle':        'Bodrum Castle',
  'BOD-gumusluk':             'G\u00fcm\u00fc\u015fl\u00fck',
  'BOD-knidos':               'Knidos',
  'BOD-datca':                'Dat\u00e7a',
  'BOD-marmaris':             'Marmaris',
  'BOD-selimiye':             'Selimiye, Marmaris',
  'BOD-bozburun':             'Bozburun',
  'BOD-gokova':               'Gulf of G\u00f6kova',
  'BOD-pamucak':              'Akyaka',
  'BOD-turgutreis':           'Turgutreis',
  'BOD-pedasa':               'Pedasa',

  'BUR-bursa':                'Bursa',
  'BUR-ulu-cami':             'Grand Mosque of Bursa',
  'BUR-green-tomb':           'Green Mosque (Bursa)',
  'BUR-cumalikizik':          'Cumal\u0131k\u0131z\u0131k',
  'BUR-iznik':                '\u0130znik',
  'BUR-uludag':               'Uluda\u011f',
  'BUR-eskisehir':            'Eski\u015fehir',
  'BUR-mudanya':              'Mudanya',

  'THR-edirne':               'Edirne',
  'THR-selimiye':             'Selimiye Mosque',
  'THR-gallipoli':            'Gallipoli campaign',
  'THR-troy':                 'Troy',
  'THR-canakkale':            '\u00c7anakkale',
  'THR-tekirdag':             'Tekirda\u011f',
  'THR-saros':                'Gulf of Saros',

  'ANK-ankara':               'Ankara',
  'ANK-anitkabir':            'An\u0131tkabir',
  'ANK-anatolian-civilisations':'Museum of Anatolian Civilizations',
  'ANK-hattusa':              'Hattusa',
  'ANK-yazilikaya':           'Yaz\u0131l\u0131kaya',
  'ANK-alacahoyuk':           'Alaca H\u00f6y\u00fck',
  'ANK-safranbolu-road':      'Gordium',
  'ANK-beypazari':            'Beypazar\u0131',
  'ANK-tuz-golu':             'Lake Tuz',
  'ANK-kizilcahamam':         'K\u0131z\u0131lcahamam',

  'KON-konya':                'Konya',
  'KON-mevlana':              'Mevl\u00e2na Museum',
  'KON-ince-minare':          '\u0130nce Minaret Medrese',
  'KON-catalhoyuk':           '\u00c7atalh\u00f6y\u00fck',
  'KON-sille':                'Sille',
  'KON-beysehir':             'Lake Bey\u015fehir',
  'KON-kizildag':             'Ta\u015fkent, Konya',

  'BLK-safranbolu':           'Safranbolu',
  'BLK-amasra':               'Amasra',
  'BLK-sinop':                'Sinop, Turkey',
  'BLK-yedigoller':           'Yedig\u00f6ller National Park',
  'BLK-kure':                 'K\u00fcre Mountains National Park',
  'BLK-kastamonu':            'Kastamonu',
  'BLK-zonguldak':            'Zonguldak',

  'TRZ-trabzon':              'Trabzon',
  'TRZ-sumela':               'Sumela Monastery',
  'TRZ-hagia-sophia-trabzon': 'Hagia Sophia, Trabzon',
  'TRZ-uzungol':              'Uzung\u00f6l',
  'TRZ-ayder':                'Ayder',
  'TRZ-pokut':                'Pokut Plateau',
  'TRZ-firtina':              'F\u0131rt\u0131na Creek',
  'TRZ-zilkale':              'Zil Castle',
  'TRZ-rize':                 'Rize',

  'KAC-ani':                  'Ani',
  'KAC-kars':                 'Kars',
  'KAC-erzurum':              'Erzurum',
  'KAC-kackar':               'Ka\u00e7kar Mountains',
  'KAC-ishan':                '\u0130\u015fhan Monastery',
  'KAC-tortum':               'Tortum Waterfall',
  'KAC-yusufeli':             'Yusufeli',

  'VAN-van':                  'Van, Turkey',
  'VAN-van-castle':           'Van Fortress',
  'VAN-van-lake':             'Lake Van',
  'VAN-akdamar':              'Cathedral of the Holy Cross, Akdamar Island',
  'VAN-ararat':               'Mount Ararat',
  'VAN-dogubayazit':          'Ishak Pasha Palace',
  'VAN-nemrut-crater':        'Nemrut (volcano)',
  'VAN-hosap':                'Ho\u015fap Castle',
  'VAN-hakkari-road':         'Cilo-Sat Mountains',

  'SNL-gobeklitepe':          'G\u00f6bekli Tepe',
  'SNL-sanliurfa':            '\u015eanl\u0131urfa',
  'SNL-balikligol':           'Bal\u0131kl\u0131g\u00f6l',
  'SNL-mardin':               'Mardin',
  'SNL-deyrulzafaran':        'Mor Hananyo Monastery',
  'SNL-gaziantep':            'Gaziantep',
  'SNL-zeugma':               'Zeugma Mosaic Museum',
  'SNL-halfeti':              'Halfeti'
};

const TR_GUIDE = {
'IZM-ephesus': {
  intro: [
    'Ephesus was the second city of the Roman empire in the east, with something like two hundred thousand people in it at its height, and it is the most complete classical city anybody can walk through around the Mediterranean. What makes it work as a visit is not any single building but the fact that the street plan survives: you come in at one gate and leave by the other, and in between you are walking the route a resident walked.',
    'It was a port, which is the key to the whole place. The Cayster river silted the harbour up over centuries, the sea retreated about five kilometres, and the city died of it. That is why the ruins sit in a dry valley with farmland where the water used to be, and why the harbour street now runs towards nothing at all.',
    'The two things everyone comes for are the Library of Celsus, whose two-storey facade was reassembled from its own fallen blocks in the 1970s, and the theatre, which held twenty-five thousand and is where the silversmiths rioted against Paul in Acts 19. The terrace houses, which cost extra and are under a modern roof, are the part most people skip and should not: painted walls, mosaic floors and the plumbing of six wealthy households.'
  ],
  see: [
    { n: 'The Library of Celsus',
      d: 'A Roman tomb and library in one, its facade put back together from its own blocks. Go in the late afternoon when the stone turns.' },
    { n: 'The Great Theatre',
      d: 'Twenty-five thousand seats cut into the hillside, looking straight down the old harbour street.' },
    { n: 'The terrace houses',
      d: 'A separate ticket and the best thing here. Six houses with their frescoes, mosaics and drains intact under a modern roof.' },
    { n: 'Curetes Street',
      d: 'The marble main street, rutted by carts, running downhill between shopfronts, fountains and a public latrine with the seats still in place.' },
    { n: 'The Temple of Hadrian',
      d: 'A small facade on Curetes Street with a Medusa in the arch, and the most photographed detail in the city after the library.' },
    { n: 'The Ephesus Museum at Selçuk',
      d: 'Where the sculpture went, including the two statues of Artemis that came out of the great temple.' }
  ],
  when: 'April, May, October. The site has almost no shade and July afternoons are punishing.',
  stay: 'Three hours, four with the terrace houses and the museum.',
  move: 'Enter at the top gate and walk down to the lower one, then take a taxi back to your car. Walking uphill in the heat is the common mistake.',
  eat: 'Selçuk, three kilometres away, rather than anything at the gates. Ejder or one of the places around the aqueduct.'
},

'IST-hagia-sophia': {
  intro: [
    'Hagia Sophia was finished in 537 and for nearly a thousand years it was the largest enclosed space in the world. Justinian built it in five years, which is absurdly fast, and the engineering was experimental enough that the first dome came down in an earthquake twenty years later and had to be rebuilt steeper. What you stand under is the second attempt.',
    'The dome is the whole point. It is thirty-one metres across and sits on pendentives, a device that lets a round dome rest on a square room, and the forty windows around its base make it look as though it is floating rather than bearing down. Procopius said it seemed suspended by a golden chain from heaven, which sounds like court flattery until you are underneath it.',
    'It has been a Greek cathedral, a Latin cathedral after the Fourth Crusade, a mosque from 1453, a museum from 1935, and a mosque again since 2020. Every one of those left something: the mosaics, the mihrab set slightly off the building axis because Mecca is not where the apse points, the calligraphic roundels, the Viking graffiti scratched into a marble parapet in the gallery. Since 2020 the ground floor is prayer space and visitors go to the upper gallery on a ticket.'
  ],
  see: [
    { n: 'The dome from directly underneath',
      d: 'Stand in the middle of the nave and look up. Everything else here is commentary on this.' },
    { n: 'The Deësis mosaic',
      d: 'In the south gallery, thirteenth century, and the finest Byzantine mosaic face anywhere. Damaged, which somehow helps.' },
    { n: 'The Empress Zoe panel',
      d: 'Also in the gallery. Her husband’s head has been swapped out twice, because she had three.' },
    { n: 'The Viking graffiti',
      d: 'A name scratched into the marble of the gallery parapet by a Varangian guard, probably Halfdan.' },
    { n: 'The seraphim',
      d: 'Four six-winged figures in the pendentives. Two were uncovered in 2009 after being plastered over for centuries.' },
    { n: 'The weeping column',
      d: 'In the north aisle, with a hole worn through the bronze sheath by hands. Damp, and said to cure things.' }
  ],
  when: 'Any month. Early morning or the last hour, and avoid the five prayer times and the Friday midday sermon.',
  stay: 'An hour and a half.',
  move: 'Sultanahmet tram stop. Shoulders and knees covered, hair covered for women, shoes off.',
  eat: 'Walk down to Eminönü for a fish sandwich off the boats rather than eating in Sultanahmet, where the square is a tourist tax.'
},

'IST-bosphorus': {
  intro: [
    'The Bosphorus is thirty-one kilometres of water between Europe and Asia, in places only seven hundred metres wide, and it is the reason Istanbul exists. Everything that goes from the Black Sea to the Mediterranean goes through it: about forty thousand ships a year, including a steady stream of tankers, threading between ferries that cross at right angles.',
    'It behaves oddly. There are two currents, a surface one running south from the Black Sea and a denser, saltier one running north underneath it, which is why fishermen here think about depth the way they elsewhere think about tide. It is also a migration corridor, and in September raptors funnel down it in thousands.',
    'The way to see it is not a tour boat with a commentary but a public ferry, which costs almost nothing. The Üsküdar and Kadıköy crossings take twenty minutes and give you the skyline; the long run up to Anadolu Kavağı near the Black Sea mouth takes most of a day and passes the wooden waterfront houses, the two Ottoman fortresses, and the villages that were summer retreats before the bridges came.'
  ],
  see: [
    { n: 'A public ferry to Kadıköy',
      d: 'Twenty minutes, costs the same as a bus, and you get tea and a simit on board. The best value in the city.' },
    { n: 'Rumeli and Anadolu Hisarı',
      d: 'Two fortresses facing each other at the narrowest point, built in 1452 and 1394, to close the strait.' },
    { n: 'The Küçüksu and Beylerbeyi palaces',
      d: 'Small nineteenth-century imperial summer houses on the Asian shore, both open and both quiet.' },
    { n: 'Anadolu Kavağı',
      d: 'The last village on the Asian side before the Black Sea, where the long ferry turns round. Fish lunch and a hill walk.' },
    { n: 'The Maiden’s Tower',
      d: 'On a rock off Üsküdar, rebuilt many times, and the thing in the foreground of every photograph taken from the Asian side.' },
    { n: 'Kuzguncuk',
      d: 'One street of painted wooden houses, a synagogue, a church and a mosque within two hundred metres of each other.' }
  ],
  when: 'April to June and September to October. The strait is cold and windy in winter and the long ferries run less often.',
  stay: 'A full day for the long ferry, forty minutes for a crossing.',
  move: 'An Istanbulkart covers every ferry, tram and bus. Buy one at any station and top it up.',
  eat: 'Fish at Anadolu Kavağı, or midye dolma and a beer at Çengelköy on the way back.'
},

'IST-topkapi': {
  intro: [
    'Topkapı was the Ottoman court for almost four hundred years, from Mehmet II in the 1460s until the sultans moved to Dolmabahçe in 1856, and it is not a palace in the European sense at all. There is no grand facade and no single building. It is a sequence of four courtyards getting progressively more private, with pavilions scattered through gardens, and the logic is tents rather than architecture.',
    'That sequence is the thing to understand. The first court was effectively public. The second held the council chamber and the kitchens, which fed four thousand people a day. The third was the sultan’s own, entered through a gate only a handful of people could pass. The fourth is terraces and kiosks looking out over the Bosphorus, which is where the whole point of the site becomes obvious.',
    'The Harem is a separate ticket and worth it: about three hundred rooms, the quarters of the valide sultan who often held the real power, and some of the best Iznik tile in the world. The treasury has the Topkapı dagger and the eighty-six-carat Spoonmaker’s Diamond. The sacred relics room holds objects attributed to Muhammad and is a place of pilgrimage rather than a display, with a reciter reading continuously.'
  ],
  see: [
    { n: 'The Harem',
      d: 'Separate ticket. Three hundred rooms, the valide sultan’s apartments, and tilework that beats anything in the public courts.' },
    { n: 'The Treasury',
      d: 'The Topkapı dagger, the Spoonmaker’s Diamond and four hundred years of accumulated tribute.' },
    { n: 'The fourth court terraces',
      d: 'Kiosks on the point looking up the Bosphorus and across to Asia. Free of the crowds and the reason the palace is here.' },
    { n: 'The Baghdad Kiosk',
      d: 'Built in 1639 to mark the retaking of the city, and the single most beautiful room on the site.' },
    { n: 'The kitchens',
      d: 'Ten domed chimneys over what fed four thousand a day, now holding the Chinese porcelain the court collected obsessively.' },
    { n: 'The sacred relics',
      d: 'Objects attributed to the Prophet, with continuous Quranic recitation. Treated as a shrine, not an exhibit.' }
  ],
  when: 'April to June, September to November. Closed Tuesdays. Buy the Harem ticket at the same time.',
  stay: 'Three hours, four with the Harem and the treasury.',
  move: 'Gülhane or Sultanahmet tram. Enter through the Imperial Gate beside Hagia Sophia.',
  eat: 'Konyalı on the fourth court terrace is overpriced but has the view. Otherwise walk out to Hocapaşa for a proper lunch.'
},

'SNL-gobeklitepe': {
  intro: [
    'Göbeklitepe is about eleven and a half thousand years old, which makes it roughly seven thousand years older than Stonehenge and six thousand older than the pyramids, and it was built by people who had not yet invented pottery, farming or the wheel. That is the fact that matters, and it is the reason the site rewrote a chapter of prehistory when Klaus Schmidt started digging in 1995.',
    'What is there is a series of circular and oval enclosures of T-shaped limestone pillars, some five metres tall and sixteen tonnes, carved in relief with foxes, boars, snakes, scorpions, vultures and cranes. The T-pillars appear to be stylised human figures: a few have arms down the sides and belts and loincloths. Nobody lived here. There is no domestic rubbish and no houses, which is why it is read as a gathering place rather than a settlement.',
    'The other strange thing is that the enclosures were deliberately buried. Each one was backfilled after a few generations and a new one built nearby, which is how the carvings survived in the condition they did. Only a fraction of the hill has been excavated. Geophysics suggests twenty or more enclosures still underground, and the nearby sites of Karahan Tepe and Sayburç are turning out to be part of the same world.'
  ],
  see: [
    { n: 'Enclosure D',
      d: 'The best preserved and the one on every poster, with the two central pillars carrying arms, belts and a fox on one flank.' },
    { n: 'The vulture pillar',
      d: 'In Enclosure D, showing a bird apparently holding a human head, which is as close to a narrative as the site gets.' },
    { n: 'Enclosure C',
      d: 'The largest, with concentric walls and a boar sculpture, partly dismantled in antiquity by people who came back for something.' },
    { n: 'The unfinished pillar in the quarry',
      d: 'Seven metres long and still attached to the bedrock below the site, which shows exactly how they were cut.' },
    { n: 'Karahan Tepe',
      d: 'Forty minutes east, contemporary, and with a chamber of pillars rising from the rock floor and a head carved in the wall.' },
    { n: 'The Şanlıurfa Archaeology Museum',
      d: 'Where the finds went, with a full-scale reconstruction of Enclosure D and the Urfa Man, the oldest life-size human statue.' }
  ],
  when: 'March to May and October to November. The site is a bare hilltop and summer afternoons here reach forty-five degrees.',
  stay: 'An hour and a half on the hill, three with the museum.',
  move: 'Twenty-two kilometres from Şanlıurfa, a taxi or a tour. The site is under a canopy with a raised walkway, so the walking is easy.',
  eat: 'Back in Urfa, at a place doing çiğ köfte and a tray of mezes. The lamb here is the best in the country and nobody argues about it.'
},

'CAP-goreme': {
  intro: [
    'Göreme is a village of about two thousand people sitting in the middle of the Cappadocian tuff, and the rock it is built into is volcanic ash from eruptions nine million years ago, compacted soft enough to dig with hand tools and hard enough to stand up afterwards. Every outcrop in the village has rooms cut into it and most of the hotels are partly underground.',
    'The reason it has become the base for the whole region rather than Ürgüp or Avanos is the balloons. Göreme sits in the bowl the flights lift out of, which means you can watch a hundred of them come up from a terrace with a coffee in your hand, which half the visitors prefer to paying to be in one.',
    'It is genuinely busy, and the village has taken the shape of that: cave hotels, carpet shops, quad tours. The way to use it is as a place to sleep and eat and to walk out of. The valleys start at the edge of the village and within fifteen minutes you can be alone in one, which is still true in August.'
  ],
  see: [
    { n: 'A terrace at dawn',
      d: 'Any hotel roof on the west side. The balloons inflate from about half an hour before sunrise and are up for an hour.' },
    { n: 'The Göreme Open Air Museum',
      d: 'A fifteen-minute walk uphill. A monastic valley of rock-cut churches with eleventh-century frescoes.' },
    { n: 'Pigeon Valley',
      d: 'A path from the village to Uçhisar with dovecotes cut into the cliffs, which were kept for the fertiliser.' },
    { n: 'The Love Valley viewpoint',
      d: 'Twenty minutes out of the village on foot, and empty at the hour everyone else is at the Red Valley sunset point.' },
    { n: 'El Nazar and Saklı churches',
      d: 'Two free, unsigned churches in the fields below the museum, with frescoes and usually nobody in them.' },
    { n: 'Çavuşin',
      d: 'An abandoned rock village three kilometres away, mostly collapsed and completely open to walk through.' }
  ],
  when: 'April to June and September to October for the balloons and the walking. Snow in January is beautiful and grounds the flights for days.',
  stay: 'Three nights. Two is enough for the sights and not enough for the valleys.',
  move: 'Kayseri or Nevşehir airport, then a shuttle. Everything in the village is walkable and the valleys start at its edge.',
  eat: 'Testi kebabı, lamb slow-cooked in a sealed clay pot that is broken open at the table. Topdeck or Seten, both small and both booked.'
},

'PAM-pamukkale': {
  intro: [
    'Pamukkale is a hillside of white travertine terraces built up over thousands of years by hot spring water carrying dissolved calcium carbonate, which precipitates out as the water cools and leaves a crust. The name means cotton castle and that is a fair description of the two-hundred-metre white scarp you see from the road fifteen kilometres away.',
    'It nearly died. By the 1980s there were hotels on top of the terraces pumping water into their own pools, a road running across the formation and people driving on it, and large sections had gone grey and dry. The hotels were demolished, the road taken up, and the water is now rotated between terraces on a schedule. The recovery is real but it means that on any given day some terraces are full and some are dry, and which is which is not predictable.',
    'The ancient city of Hierapolis sits directly on top, which makes this an unusual double site: you walk up the terraces barefoot through warm water and come out among Roman streets, a theatre and one of the largest necropoleis in Anatolia. The two share one ticket and most people underestimate the second half badly.'
  ],
  see: [
    { n: 'The terraces, barefoot',
      d: 'Shoes off and carried; it is a condition of entry. The travertine is slippery and the water is about thirty-five degrees.' },
    { n: 'Hierapolis theatre',
      d: 'Twelve thousand seats with its stage building standing and much of the carved decoration in place.' },
    { n: 'The Antique Pool',
      d: 'A warm spring pool with fallen Roman columns lying in it, which you swim among. Separate ticket and worth it.' },
    { n: 'The necropolis',
      d: 'Over a thousand tombs along the road out, because people came here to be cured and a good many did not leave.' },
    { n: 'The Plutonium',
      d: 'A cave emitting carbon dioxide, used by priests who could survive it by standing tall while animals at ground level died.' },
    { n: 'The south gate at sunset',
      d: 'The light goes across the terraces from behind and the whole scarp turns orange for about twenty minutes.' }
  ],
  when: 'April to June and September to October. The terraces are crowded from ten to four with bus groups from the coast.',
  stay: 'Four hours for both halves, longer with the pool.',
  move: 'Enter at the south gate, walk down through the terraces, and leave at the bottom. Doing it uphill in the sun is harder than it sounds.',
  eat: 'Karahayıt, two kilometres north, where the spring water is iron-red rather than white and the restaurants are for locals.'
},

'IST-suleymaniye': {
  intro: [
    'The Süleymaniye is Sinan’s best building in Istanbul and most people walk past it to go to the Blue Mosque, which is a mistake. Built between 1550 and 1557 for Süleyman the Magnificent, it sits on the third hill with the Golden Horn below it, and the siting is half the achievement: the silhouette is designed to be read from the water.',
    'Sinan was working in the shadow of Hagia Sophia and solved the problem rather than copying it. The dome is slightly smaller but the room beneath it is clearer, with four massive piers doing the work and the side galleries opened up so the space reads as one volume. The acoustics were designed with resonators built into the walls, and the lighting with two hundred and fifty windows that put light on the floor rather than in your eyes.',
    'It was never just a mosque. The complex included four madrasas, a medical school, a hospital, a soup kitchen, a hammam and a caravanserai, and most of those buildings are still standing and still in use as a university, a library and restaurants. Süleyman and his wife Hürrem are buried in tombs in the garden, and so is Sinan, in a small one he built for himself at the corner of the site.'
  ],
  see: [
    { n: 'The prayer hall',
      d: 'Go in and sit down for ten minutes. The quality here is the proportion and the light, neither of which photographs.' },
    { n: 'The courtyard and the Golden Horn',
      d: 'The terrace on the north side looks straight down over the water to Galata. Free, and almost always quiet.' },
    { n: 'The tombs of Süleyman and Hürrem',
      d: 'In the garden behind, both tiled, and hers the more beautiful of the two.' },
    { n: 'Sinan’s own tomb',
      d: 'A small triangular plot at the northwest corner of the complex, outside the wall, easy to walk past.' },
    { n: 'The madrasa courtyards',
      d: 'Still a working library. You can walk through the cloisters, which almost nobody does.' },
    { n: 'The Iznik tile in the mihrab wall',
      d: 'Used sparingly, which is why it works, and the stained glass above it is original.' }
  ],
  when: 'Any month. Mid-morning for the light in the prayer hall. Closed to visitors during the five prayers and after the Friday sermon.',
  stay: 'An hour, two with the tombs and the terrace.',
  move: 'A ten-minute uphill walk from the Grand Bazaar, or the Vezneciler metro.',
  eat: 'Kuru fasulye, white beans with rice, at one of the bean shops on Süleymaniye street beside the mosque. They have been doing one dish for decades.'
},

'TRZ-sumela': {
  intro: [
    'Sumela is a Greek Orthodox monastery built into a cliff face three hundred metres above the Altındere valley, at about twelve hundred metres, and it was founded in the fourth century and lived in continuously until 1923, when the Greek population of Pontus was exchanged out under the Lausanne treaty and the monks left.',
    'The building is the reason to come and the setting is why it was built there. It is wedged onto a ledge with a rock overhang as its roof, and the main chapel uses the cave wall itself as one side. The frescoes are on the inside and the outside of that chapel, layered from the fourteenth to the eighteenth century, and the outer ones have taken a century of weather and vandalism.',
    'It closed for several years of consolidation work after rockfall and reopened in stages; some sections are still fenced. The valley approach matters too: beech and spruce forest with cloud in it most mornings, which is the eastern Black Sea in a sentence. On a clear day you see the monastery from the road a kilometre out and it does not look possible.'
  ],
  see: [
    { n: 'The rock chapel frescoes',
      d: 'Inside and out, fourteenth to eighteenth century, with layers visible where later work has flaked off earlier.' },
    { n: 'The aqueduct',
      d: 'An arched channel across the rock face bringing water to the monastery, the first thing you see on the approach.' },
    { n: 'The monks’ cells',
      d: 'Several storeys of rooms along the ledge, with windows looking straight down into the valley.' },
    { n: 'The view from the road below',
      d: 'Stop at the bend about a kilometre before the car park. This is the photograph.' },
    { n: 'The Altındere valley walk',
      d: 'The old path up from the valley floor, about forty minutes through beech forest, instead of the shuttle.' },
    { n: 'Hamsiköy',
      d: 'A village twenty minutes away on the Zigana road, famous throughout Turkey for one thing: rice pudding.' }
  ],
  when: 'May to October. Cloud and rain are likely in any month here and snow closes the road in winter.',
  stay: 'Two hours including the walk up.',
  move: 'Forty-five kilometres from Trabzon. A shuttle runs from the valley car park to the upper gate, or walk the old path.',
  eat: 'The sütlaç at Hamsiköy, and anywhere in Trabzon doing Akçaabat köfte afterwards.'
},

'CAP-balloons': {
  intro: [
    'Cappadocia flies more hot air balloons than anywhere else on earth, somewhere around a hundred and fifty on a good morning, and the reason is the terrain rather than the weather. The valleys are narrow enough that a balloon can descend into one and follow it, which gives a flight something to do beyond going up, and the rock formations are at the scale where fifty metres up is more interesting than five hundred.',
    'Flights go at first light, which means a pickup between four thirty and five thirty depending on the month. You inflate in the dark, lift at the first colour and land about an hour later in a field where a trailer has driven to meet you. The traditional champagne at the end is a nod to the first balloonists, who used it to persuade French farmers they were not demons.',
    'The thing nobody tells you when you book is how often they are cancelled. Flights are grounded for wind above roughly twenty kilometres an hour and for poor visibility, and across the year about one morning in five does not go. Civil aviation sets the daily limit and the operators have no discretion. Book your first available morning rather than your last, and treat the flight as something that may happen on one of three days.'
  ],
  see: [
    { n: 'The inflation',
      d: 'Twenty minutes in the dark with burners going, which is half the experience and the part the photographs miss.' },
    { n: 'The Love Valley descent',
      d: 'Most flights drop into one of the valleys and track along it with the formations at eye level.' },
    { n: 'The other hundred balloons',
      d: 'Being inside the mass of them, all at different heights, is what makes this different from a balloon flight anywhere else.' },
    { n: 'Watching instead',
      d: 'From a Göreme hotel terrace or the Sunset Point at Uçhisar. Free, and a good many people prefer it.' },
    { n: 'The standard versus comfort baskets',
      d: 'Standard holds twenty-odd in compartments, comfort eight to twelve. The price difference buys elbow room and a better view.' },
    { n: 'The landing',
      d: 'Into a field, onto a trailer, with the crew hauling the basket aboard while you are still in it.' }
  ],
  when: 'April to June and September to October are the most reliable. Winter flies on clear still mornings and cancels often.',
  stay: 'Four hours door to door for an hour in the air.',
  move: 'The operator collects you from your hotel. Allow three mornings in your itinerary so a cancellation is not the end of it.',
  eat: 'You will be back by nine. Breakfast at the hotel, which every Göreme hotel serves late for exactly this reason.'
},

'THR-gallipoli': {
  intro: [
    'The Gallipoli peninsula is a long finger of scrub and pine on the European side of the Dardanelles, and in 1915 and 1916 roughly half a million men became casualties on it. The Allied plan was to force the strait, take Constantinople and open a supply route to Russia. The landings on 25 April 1915 gained a few hundred metres, the lines barely moved for eight months, and the whole force was withdrawn in January 1916.',
    'It is the founding story of two countries at once. For Australia and New Zealand the Anzac landing is the national day; for Turkey it is where Mustafa Kemal, then a lieutenant colonel holding the Sari Bair ridge, became the figure who would become Atatürk. Both versions are taught here and the memorials sit within a few hundred metres of each other.',
    'What makes a visit land is the ground. The distances are tiny. At Quinn’s Post the trenches were less than twenty metres apart and are still there, a few paces across a path. The cemeteries are small and scattered through the scrub exactly where the fighting was, which is a different thing from a single large memorial, and the water is visible from almost every one of them.'
  ],
  see: [
    { n: 'Anzac Cove',
      d: 'The beach of the 25 April landing, much smaller than any account suggests, with the Sphinx ridge directly above it.' },
    { n: 'Lone Pine',
      d: 'The Australian memorial on the ridge, with the names of those never recovered and the trench lines still legible around it.' },
    { n: 'Chunuk Bair',
      d: 'The New Zealand memorial and the Turkish one, on the high ground both sides died for, with a view over both coasts.' },
    { n: 'Quinn’s Post',
      d: 'Opposing trenches twenty metres apart, preserved. The single most affecting thing on the peninsula.' },
    { n: 'The 57th Regiment memorial',
      d: 'The Turkish unit destroyed almost entirely on the first days, and the place Turkish visitors come to.' },
    { n: 'The Çanakkale Epic Promotion Centre',
      d: 'At Eceabat, and better than it sounds: eleven rooms taking the campaign in sequence, from both sides.' }
  ],
  when: 'April to June and September to October. Anzac Day, 25 April, has a dawn service and needs booking a year out.',
  stay: 'A full day. Two if you want the southern Cape Helles landings as well.',
  move: 'Base in Eceabat or Çanakkale and take a guided tour; the sites are spread over thirty kilometres with no public transport.',
  eat: 'Çanakkale waterfront, across the ferry, where the fish restaurants look back at the peninsula.'
},

'IST-grand-bazaar': {
  intro: [
    'The Grand Bazaar started in 1461 as two masonry warehouses Mehmet II built to generate rent for Hagia Sophia, and it grew outward from them for four centuries until it covered sixty-odd streets and around four thousand shops under one roof. It is one of the oldest covered markets still trading and it is still organised the medieval way, by trade rather than by floor.',
    'That organisation is the key to using it. Jewellers are on Kalpakçılar, the main spine; carpet dealers cluster near the Nuruosmaniye gate; the old inner warehouse, the Cevahir Bedesten, holds antiques and the better silver. Once you know you are in the gold street or the leather street the place stops feeling random and starts feeling like a filing system.',
    'It is a tourist economy now and the pressure to buy is constant near the gates, which is why most of the pleasure is in the edges. The hans, the courtyard caravanserais that back onto the bazaar, still have workshops in them where things are actually made, and the tea houses in the middle are where the traders themselves sit.'
  ],
  see: [
    { n: 'The Cevahir Bedesten',
      d: 'The original fifteenth-century warehouse at the centre, with the antiques and the old silver. Quieter than anywhere else inside.' },
    { n: 'Kalpakçılar Caddesi',
      d: 'The gold street, the main axis, and worth walking end to end once for the sheer quantity.' },
    { n: 'Zincirli Han',
      d: 'A courtyard off the north side with carpet restorers working in the open. No pressure to buy anything.' },
    { n: 'Şark Kahvesi',
      d: 'A tea house in the middle where the dealers go between customers. Backgammon and a long sit.' },
    { n: 'The Sahaflar book market',
      d: 'Just outside the west side, a small courtyard of secondhand booksellers under plane trees.' },
    { n: 'The surrounding streets',
      d: 'Mahmutpaşa downhill towards Eminönü is where the city actually shops, and it is better than the bazaar.' }
  ],
  when: 'Any month. Closed Sundays and on religious holidays. Go at opening, around nine, before the groups arrive.',
  stay: 'Two hours, and you will still not have seen it.',
  move: 'Beyazıt or Çemberlitaş tram. There are twenty-one gates; note which one you came in by, because orientation goes quickly.',
  eat: 'Kuru fasulye at Süleymaniye, ten minutes uphill, or a döner at Dönerci Şahin Usta just outside the Nuruosmaniye gate.'
},

'ANK-anatolian-civilisations': {
  intro: [
    'The Museum of Anatolian Civilisations is in a fifteenth-century covered bazaar and caravanserai below the Ankara citadel, and it holds the best collection of Hittite material anywhere, along with Neolithic finds from Çatalhöyük and Phrygian metalwork from Gordion. If you are going to look at one museum in Turkey outside Istanbul, this is it.',
    'The strength is that it is arranged by period and the periods are deep. The Palaeolithic and Neolithic rooms cover a span of ten thousand years in Anatolia, including the Çatalhöyük wall reconstructions and the seated mother goddess from about 6000 BC. Then the Hittites, who ran an empire that fought Egypt to a draw at Kadesh and vanished so completely that nobody knew they existed until the nineteenth century.',
    'The Hittite rooms carry the reliefs from Hattusa and Alaca Höyük, the sphinxes, the lion gate pieces and the cuneiform tablets that let the language be read. Then Urartian bronze, Phrygian wooden furniture from a royal tomb at Gordion that survived because the chamber was sealed, and a Roman and Byzantine section in the old bazaar hall. The labelling is good and the building itself is worth the ticket.'
  ],
  see: [
    { n: 'The Çatalhöyük material',
      d: 'Including the seated goddess flanked by leopards, from about 6000 BC, and a reconstruction of a house interior.' },
    { n: 'The Hittite reliefs',
      d: 'From Hattusa and Alaca Höyük, set in the central hall at the height they stood at.' },
    { n: 'The Gordion furniture',
      d: 'Inlaid wooden tables and screens from a sealed eighth-century BC tomb, which is why wood survived at all.' },
    { n: 'The Urartian bronzes',
      d: 'Cauldrons, helmets and belts from the kingdom around Lake Van, with inscriptions nobody could read for a century.' },
    { n: 'The cuneiform tablets',
      d: 'The Hittite state archive, including the earliest known peace treaty, with Egypt, after Kadesh.' },
    { n: 'The building',
      d: 'A Mahmut Paşa bazaar and the Kurşunlu Han, converted in the 1920s on Atatürk’s instruction.' }
  ],
  when: 'Any month. Mornings are quietest. Allow for it being the only reason many people stop in Ankara.',
  stay: 'Two and a half hours.',
  move: 'Below the citadel in Ulus, a steep ten-minute walk from the Ulus metro.',
  eat: 'Walk up into the citadel afterwards. Several small restaurants in the walls do Ankara tava, and the terrace views are free.'
},

'VAN-akdamar': {
  intro: [
    'Akdamar is a tenth-century Armenian church on a small island in Lake Van, and the reason to make the journey is the exterior. The entire outside wall is carved in relief with Old Testament scenes: Adam and Eve, David and Goliath, Jonah and the whale, Daniel in the lions’ den, and a frieze of vines, animals and faces running the whole way round at eye level.',
    'It was built in 915 by Gagik I of Vaspurakan as a palatine chapel, part of a complex that included a palace and a monastery, of which almost nothing else is left. The stone is a soft reddish volcanic tuff, which is why the carving is as detailed as it is and why it has weathered as much as it has. It was restored and reopened in 2007 as a museum, with a liturgy permitted once a year.',
    'The island is tiny, perhaps three hundred metres across, with almond trees on it that flower in April, and the lake water around it is a strange opaque blue because it is soda water, highly alkaline, with almost nothing living in it except one endemic fish. The boat across takes twenty minutes and the whole thing is quiet in a way few sites in Turkey are.'
  ],
  see: [
    { n: 'The relief frieze',
      d: 'Walk round the outside slowly, twice. Jonah, David, Adam and Eve, and a vine scroll full of animals and hunters.' },
    { n: 'The interior frescoes',
      d: 'Much decayed, and what is left is faint, but the dome and the squinches hold traces of the original painting.' },
    { n: 'The almond blossom',
      d: 'Mid-April, and the island is planted with them, which is why half the Turkish photographs of this church are pink.' },
    { n: 'The lake water',
      d: 'Soda water, alkaline enough to wash clothes in, and a blue that comes from the chemistry rather than the depth.' },
    { n: 'The boat crossing',
      d: 'Twenty minutes from Gevaş, and the church appears on the skyline about halfway across.' },
    { n: 'Çarpanak',
      d: 'A second island church further north, harder to reach and almost never visited.' }
  ],
  when: 'April for the blossom, May to October otherwise. Boats are weather-dependent and the lake gets rough.',
  stay: 'Two hours on the island, half a day with the crossings.',
  move: 'Boats from Gevaş pier, about forty kilometres from Van, and they leave when they have enough passengers.',
  eat: 'Van breakfast, back in the city, on Kahvaltı Sokak. Twenty-odd small plates including otlu peynir, the herb cheese of the region.'
},

'KAC-ani': {
  intro: [
    'Ani was the capital of the Armenian Bagratid kingdom and at its height around the year 1000 it had something like a hundred thousand people in it, which made it comparable to Constantinople or Baghdad. It sat on a plateau in a loop of the Akhurian river, on the Silk Road, and it was called the city of a thousand and one churches. Then the Seljuks took it in 1064, the Mongols sacked it, an earthquake flattened much of what was left in 1319, and the trade route moved.',
    'What you walk through now is a kilometre and a half of grassland inside double walls, with perhaps a dozen large buildings standing out of a city that has otherwise gone back to grass. The cathedral of 1001 is the important one: pointed arches, clustered piers and a ribbed structure that predates anything comparable in western Europe by a century, which is why it turns up in arguments about where Gothic came from.',
    'The river below is the border with Armenia, and for most of the twentieth century this was a closed military zone requiring permits and prohibiting photography. That has gone, and the site is now a UNESCO listing with proper paths, but the border is still closed and the Armenian watchtowers are visible from the cliff edge, which gives the whole place a particular atmosphere.'
  ],
  see: [
    { n: 'The cathedral',
      d: 'Finished in 1001 by the architect Trdat, who also repaired the dome of Hagia Sophia. Roofless, and extraordinary.' },
    { n: 'The Church of St Gregory of Tigran Honents',
      d: 'On the cliff edge, 1215, and the one with frescoes still on the walls, including a cycle of St Gregory’s life.' },
    { n: 'The Church of the Redeemer',
      d: 'Half of it fell in a storm in 1957, so it stands as a vertical half-shell, which is somehow more affecting than intact.' },
    { n: 'The Menucehr mosque',
      d: 'Late eleventh century and claimed as the oldest mosque in Anatolia, with a minaret you used to be able to climb.' },
    { n: 'The city walls',
      d: 'Double walls with round towers across the neck of the plateau, which is the only side without a gorge.' },
    { n: 'The gorge and the border',
      d: 'From the cliff path you look down at the river, the ruined bridge and the Armenian side, which is closed.' }
  ],
  when: 'May to June and September to October. The plateau is exposed, winter is severe and July is thirty-five degrees with no shade.',
  stay: 'Three hours. The site is large and flat but there is nowhere to sit out of the sun.',
  move: 'Forty-five kilometres from Kars on a good road, and there is no public transport. Hire a car or a taxi for the half day.',
  eat: 'Kars, and specifically its cheese: a gruyère-style hard cheese made since Swiss settlers arrived in the nineteenth century. Try it with kaz, the local smoked goose.'
},

'IST-blue-mosque': {
  intro: [
    'The Sultan Ahmed Mosque, called the Blue Mosque for the twenty thousand Iznik tiles inside it, was built between 1609 and 1616 and was deliberately put directly facing Hagia Sophia, which had been the city’s great building for a thousand years. The young sultan was making a point, and he was criticised for it: he paid for it from the treasury rather than from war booty, which was considered improper.',
    'It has six minarets, which caused a diplomatic problem at the time because only the mosque at Mecca had six. The solution was to add a seventh there. The cascade of domes and half-domes on the exterior is the thing it does better than its neighbour, and the courtyard is the largest of any Ottoman mosque in the city.',
    'The inside divides opinion. The tiles are magnificent but they are mostly above head height, the four enormous fluted piers that hold the dome break the space up into sections, and the two hundred and sixty windows have mostly lost their original glass. It is a working mosque with a large congregation rather than a monument, and a long restoration finished in 2023 has left the interior much brighter than it was.'
  ],
  see: [
    { n: 'The courtyard',
      d: 'Enter from the west, through the Hippodrome side, so you get the courtyard and the dome cascade before you go in.' },
    { n: 'The Iznik tiles',
      d: 'Concentrated in the galleries and the upper walls. Carnations, tulips, cypresses and roses, in a blue that the kilns stopped being able to make soon after.' },
    { n: 'The mihrab and minbar',
      d: 'Carved marble, with a fragment of the Kaaba’s black stone set into the mihrab.' },
    { n: 'The elephant foot piers',
      d: 'Five metres across and fluted, which is both the engineering and the reason the room feels divided.' },
    { n: 'The Hippodrome outside',
      d: 'The Byzantine chariot track, now a park, with an Egyptian obelisk, a Serpent Column from Delphi and a German fountain.' },
    { n: 'The tomb of Ahmed I',
      d: 'On the north side, free, tiled, and almost always empty of visitors.' }
  ],
  when: 'Any month. Closed to visitors for the five prayers and for ninety minutes around the Friday midday sermon.',
  stay: 'Forty-five minutes inside, an hour with the courtyard and the Hippodrome.',
  move: 'Sultanahmet tram. Visitors use the north entrance; shoes off, legs and shoulders covered, hair covered for women. Scarves are lent at the door.',
  eat: 'Walk fifteen minutes down to Hocaülubaş or Hocapaşa for lunch, rather than anything on the square itself.'
},

'ANT-antalya': {
  intro: [
    'Antalya is a city of about two and a half million at the eastern end of the Lycian coast, and it is two places at once. There is the resort strip, which runs for forty kilometres either side of the city and is where most of Turkey’s package tourism lands, and there is Kaleici, the walled old town on the cliff above the harbour, which is a few hundred metres across and is where you want to be.',
    'Kaleici is Roman, Byzantine, Seljuk and Ottoman stacked up, with the street plan of the first and the houses of the last: wooden overhangs, courtyards with orange trees, and lanes too narrow for cars. Hadrian’s Gate at the top is from AD 130, built for his visit, and the fluted minaret below it was a Byzantine church before the Seljuks took it.',
    'The other thing Antalya has is the cliff. The old town sits on a travertine shelf thirty metres above the sea with the Bey mountains across the bay, and in April and May those are still snow-covered while the water is warm enough to swim in. The archaeology museum, five kilometres west along the cliff, holds the sculpture from Perge and is one of the best in the country.'
  ],
  see: [
    { n: 'Kaleici',
      d: 'The walled old town. Walk it without a map; it is small enough that getting lost takes about ten minutes to resolve.' },
    { n: 'Hadrian’s Gate',
      d: 'A triple marble arch of AD 130, walled up for centuries, which is why it survived.' },
    { n: 'The old harbour',
      d: 'A Roman basin at the foot of the cliff, reached by a ramp, with boats out to the Düden falls.' },
    { n: 'The Antalya Museum',
      d: 'Five kilometres west on the tram. The Perge sculpture gallery is the reason to go.' },
    { n: 'The Yivliminare',
      d: 'The fluted brick minaret of 1230 that is the city’s symbol, with the mosque beside it built into a Byzantine church.' },
    { n: 'The Düden waterfalls',
      d: 'The lower falls drop straight off the cliff into the sea east of the city. Seen properly from a boat.' }
  ],
  when: 'April to June and September to October. July and August are thirty-five degrees and the resort strip is full.',
  stay: 'Two nights in Kaleici, more if you are using it as a base for the Lycian sites.',
  move: 'Direct flights from most of Europe. A tram runs along the cliff from Kaleici to the museum, and the Lycian coast road starts here.',
  eat: 'Piyaz, a white bean salad with tahini that is specifically Antalyan and is not the piyaz served anywhere else. 7 Mehmet or any of the Kaleici courtyards.'
},

'PAM-aphrodisias': {
  intro: [
    'Aphrodisias is the best classical site in Turkey that almost nobody goes to, and the reason it is so complete is that it had a marble quarry two kilometres away. The city made its living carving, exported sculptors across the Roman empire, and when a building fell down the pieces stayed where they landed rather than being burned for lime.',
    'The stadium is the thing that stops people. It held thirty thousand, it is two hundred and seventy metres long, and it survives almost entire, with the seating intact and the running track still a flat oval of grass. There is nothing else like it around the Mediterranean. At the other end of the site the Tetrapylon, a monumental gateway, was re-erected from its own fragments in the 1990s and gives a rare sense of what the streets actually looked like.',
    'The museum on site holds the Sebasteion reliefs, a set of about eighty carved panels from a temple complex to the imperial cult, showing emperors, personified provinces and Greek myth. They are the best single body of Roman imperial sculpture outside Rome and they were found face down in the mud, which is why the surfaces are as sharp as they are.'
  ],
  see: [
    { n: 'The stadium',
      d: 'Thirty thousand seats, two hundred and seventy metres, essentially intact. Walk out into the middle of it.' },
    { n: 'The Sebasteion reliefs',
      d: 'In the museum. Eighty panels of emperors and provinces, excavated face down and so barely weathered.' },
    { n: 'The Tetrapylon',
      d: 'A four-way gateway rebuilt from its own blocks, with spiral fluting and a broken pediment.' },
    { n: 'The Temple of Aphrodite',
      d: 'Converted into a basilica in the fifth century, which involved moving the columns, and both phases are legible.' },
    { n: 'The theatre',
      d: 'Cut into the side of the prehistoric mound the city grew on, with the stage building standing.' },
    { n: 'The sculptors’ workshop',
      d: 'Unfinished pieces left mid-carving, which shows how the whole export trade worked.' }
  ],
  when: 'April to June and October. The site is on a plateau at six hundred metres so it is cooler than the coast.',
  stay: 'Three hours including the museum.',
  move: 'Eighty kilometres from Pamukkale, a hundred and eighty from Izmir, and no useful public transport. A car or a tour.',
  eat: 'Nothing at the site beyond a tea stand. Geyre village at the gate has a couple of simple places doing gözleme.'
},

'IST-pera': {
  intro: [
    'Beyoğlu is the nineteenth-century European city on the north side of the Golden Horn, and it was called Pera when it was where the embassies, the banks and the foreign merchants were. The main axis is Istiklal Caddesi, a pedestrian street a kilometre and a half long running from Taksim down to the Galata tower, with an antique tram on it and a side-street life that is the real point.',
    'The architecture is Levantine: apartment blocks with caryatids, art nouveau ironwork, passages and arcades cut through the blocks. The Cite de Pera arcade from 1876 is now the Çiçek Pasajı full of restaurants. Behind Istiklal on the Asmalımescit and Cihangir sides are the bars and small restaurants the city actually uses, and there are still Greek, Armenian and Italian churches, a synagogue and a working Mevlevi lodge within a few hundred metres.',
    'The upper end at Taksim is a traffic square and not interesting. The lower end, Galata, is: a steep quarter of Genoese origin around the fourteenth-century tower, with the stepped streets of Serdar-ı Ekrem now full of small designers. The whole district is best walked downhill from Taksim towards the water, which also means ending up at a ferry.'
  ],
  see: [
    { n: 'Istiklal Caddesi',
      d: 'Walk it once end to end for the buildings, then use the side streets, which is where everything actually is.' },
    { n: 'The Pera Museum',
      d: 'Orientalist painting, Anatolian weights and measures, and a Kütahya tile collection, in an old hotel.' },
    { n: 'The Galata Mevlevi Lodge',
      d: 'A working dervish hall with a small museum, and a sema performance on Sunday afternoons that is not a tourist show.' },
    { n: 'Çiçek Pasajı and Nevizade',
      d: 'An 1876 arcade and the fish-restaurant street behind it, for a meyhane evening with raki and mezes.' },
    { n: 'Serdar-ı Ekrem',
      d: 'The stepped street below the Galata tower, with the best of the small Istanbul fashion labels.' },
    { n: 'The Tünel',
      d: 'An 1875 funicular, the second-oldest underground railway in the world, which saves you the hill.' }
  ],
  when: 'Any month. The district is indoor-friendly, which makes it the best part of the city in February.',
  stay: 'A day, or an evening, and ideally both.',
  move: 'Taksim or Şişhane metro, or the Tünel up from Karaköy. Walk downhill rather than up.',
  eat: 'A meyhane evening: raki, cold mezes, then grilled fish, at Asmalımescit. It starts at nine and does not hurry.'
},

'BOD-bodrum': {
  intro: [
    'Bodrum is built on ancient Halicarnassus, where the Mausoleum stood, and the Mausoleum is the reason the word exists. It was one of the seven wonders, it was shaken down by earthquakes, and then the Knights of St John quarried it in the fifteenth century to build the castle that still dominates the harbour. You can see Mausoleum blocks in the castle walls.',
    'The modern town is a yacht harbour and a nightlife strip, and whether that is appealing depends entirely on which side of the peninsula you are on. Bodrum town itself is busy and loud in August. The peninsula behind it, sixty kilometres of bays with villages in them, is where most of the interest is: Gümüşlük built on the ruins of Myndos, Yağlıdere, Gölköy, and the windsurfing at Bitez.',
    'The castle is the best thing in the town by a distance. It holds the Museum of Underwater Archaeology, which has the Uluburun shipwreck of about 1300 BC, the oldest excavated shipwreck in the world, and a Carian princess burial found intact. The museum is spread through the towers and the courtyards so you end up walking the whole castle to see it.'
  ],
  see: [
    { n: 'Bodrum Castle',
      d: 'Fifteenth-century Knights Hospitaller, with the Museum of Underwater Archaeology inside and Mausoleum stone in the walls.' },
    { n: 'The Uluburun wreck',
      d: 'In the castle. A Bronze Age ship with its cargo of copper, tin, glass and ivory, which rewrote what we knew about trade then.' },
    { n: 'The Mausoleum site',
      d: 'A foundation pit and a few blocks, which is all that is left, plus a good explanation of what stood there.' },
    { n: 'Gümüşlük',
      d: 'A fishing village on the west end of the peninsula, built over sunken Myndos, with restaurants on the sand.' },
    { n: 'The ancient theatre',
      d: 'On the hillside above the town, fourth century BC, still used for concerts in summer.' },
    { n: 'A gület day',
      d: 'The wooden boats are built here. A day around the bays with lunch aboard is the standard and best way to use the coast.' }
  ],
  when: 'May, June, September and October. August is hot, full and expensive, and the meltem wind blows most afternoons.',
  stay: 'Three nights, based on the peninsula rather than in the town.',
  move: 'Bodrum airport, thirty-five kilometres. A car is needed for the peninsula; the town itself is walkable.',
  eat: 'Fish at Gümüşlük with your feet more or less in the water, and çökertme kebab, which is a Bodrum dish of beef on fried potato with yoghurt.'
},

'BUR-bursa': {
  intro: [
    'Bursa was the first Ottoman capital, taken in 1326, and it is where the dynasty’s early architecture was worked out before it moved to Edirne and then Constantinople. The first six sultans are buried here. It sits on the lower slopes of Uludağ at about two hundred metres, with the mountain going up to two and a half thousand behind it, and it is still called Green Bursa for the plane trees and the orchards.',
    'The Green Mosque and Green Tomb of 1421 are the buildings to see, and the tomb in particular, which is tiled inside in a turquoise so dense it changes the light. The Great Mosque of 1399 is a different thing altogether: twenty domes on twelve piers with a fountain in the middle of the prayer hall, which is unusual, and enormous calligraphic panels on the walls.',
    'The other reason to come is the silk and the baths. Bursa was the end of the Silk Road and the Koza Han, a 1491 caravanserai, is still a silk market with a courtyard of mulberry trees and tea tables. The thermal springs at Çekirge have been used since the Romans and the Ottoman bath houses there are working, which makes this the best place in Turkey for a hammam that is not a performance.'
  ],
  see: [
    { n: 'The Green Tomb',
      d: 'Mehmet I’s tomb of 1421, tiled in turquoise inside and out, and the single most beautiful interior in the city.' },
    { n: 'The Great Mosque',
      d: 'Twenty domes, a fountain inside the prayer hall, and calligraphy panels the size of doors.' },
    { n: 'Koza Han',
      d: 'A 1491 silk caravanserai still trading in silk, with a courtyard of tea tables under mulberry trees.' },
    { n: 'A hammam at Çekirge',
      d: 'Yeni Kaplıca or Eski Kaplıca, Ottoman buildings over Roman springs, used by locals rather than tour groups.' },
    { n: 'Cumalıkızık',
      d: 'A fourteenth-century Ottoman village ten kilometres east, with its lanes and houses intact and a breakfast trade.' },
    { n: 'Uludağ',
      d: 'A cable car from the city to about eighteen hundred metres. Turkey’s main ski resort in winter, walking in summer.' }
  ],
  when: 'April to June and September to October. December to March for the skiing, and the city is wet in winter.',
  stay: 'Two nights.',
  move: 'A ferry from Istanbul to Mudanya, then forty minutes by road, which is faster and better than the bus round the bay.',
  eat: 'Iskender kebab, which was invented here: thin döner on bread with tomato sauce and melted butter poured at the table. Kebapçı Iskender on Ünlü Caddesi, which is the family that claims it.'
},

'CAP-derinkuyu': {
  intro: [
    'Derinkuyu is an underground city eighty-five metres deep with eighteen levels, carved into the soft Cappadocian tuff, and at its fullest it could hold something like twenty thousand people along with their livestock and food stores. It was rediscovered in 1963 when a man knocking through a wall of his house found a tunnel behind it.',
    'The engineering is what makes it. There are over fifty ventilation shafts going the full depth, which is why the air at the bottom is breathable, and they double as wells. The passages between levels are deliberately narrow and low, so an intruder has to come through bent double and one at a time, and at each level there is a circular stone door half a tonne in weight that can only be rolled across from the inside.',
    'It was dug in phases, probably from the Phrygian period and expanded heavily by Byzantine Christians using it as a refuge during the Arab raids of the seventh to tenth centuries. There is a cruciform church on one of the lower levels, a baptistery, stables, wine presses and a room identified as a theological school. About half of it is open and the route through takes you to the bottom and back.'
  ],
  see: [
    { n: 'The rolling stone doors',
      d: 'Half-tonne discs at each level, operable only from inside, which is the whole defensive idea in one object.' },
    { n: 'The ventilation shafts',
      d: 'Over fifty, going the full eighty-five metres, which is why you can breathe at the bottom.' },
    { n: 'The cruciform church',
      d: 'On a lower level, with a barrel-vaulted nave cut out of solid rock.' },
    { n: 'The theological school',
      d: 'A large barrel-vaulted room with study cells off it, on the second level.' },
    { n: 'The wine and oil presses',
      d: 'Cut into the upper levels, with the channels and collection basins intact.' },
    { n: 'Kaymaklı',
      d: 'A second underground city ten kilometres north, shallower, wider, and less crowded.' }
  ],
  when: 'Any month. It is a constant thirteen degrees down there, which makes it the best thing to do on a forty-degree August afternoon.',
  stay: 'An hour.',
  move: 'Thirty kilometres south of Göreme. Not for anyone claustrophobic; several passages are crawling height and there is only one way out.',
  eat: 'Nothing nearby worth the stop. Go back to Göreme or Ürgüp.'
},

'IST-dolmabahce': {
  intro: [
    'Dolmabahçe was built between 1843 and 1856 and it is the Ottoman empire deciding to look European. The sultans left Topkapı for it and never went back. It cost five million gold pieces, paid for partly with foreign loans, and the expense is generally reckoned to be one of the things that pushed the empire towards the bankruptcy it declared in 1875.',
    'It is one building rather than a scattering of pavilions, six hundred metres along the Bosphorus shore, with two hundred and eighty-five rooms and forty-six halls, and the style is Baroque, Rococo and Neoclassical mixed without much restraint. The ceremonial hall has a four and a half tonne Bohemian crystal chandelier given by Queen Victoria and a dome thirty-six metres up. The staircase has crystal balusters.',
    'Atatürk used it as a presidential residence and died in it in 1938, in a modest bedroom on the first floor, and every clock in the palace is stopped at five past nine, the time of his death. That room is the quietest thing in the building and the one most Turkish visitors come for, which gives the visit an odd shape: an hour of gilt, then one plain bed.'
  ],
  see: [
    { n: 'The ceremonial hall',
      d: 'Thirty-six metres to the dome, with the four and a half tonne chandelier from Queen Victoria.' },
    { n: 'The crystal staircase',
      d: 'Balusters of Baccarat crystal, which is exactly as excessive as it sounds and worth seeing for that.' },
    { n: 'Atatürk’s bedroom',
      d: 'Where he died in 1938. A plain iron bed, and every clock in the palace stopped at five past nine.' },
    { n: 'The Harem',
      d: 'A separate wing on a separate ticket, much plainer, and usually almost empty.' },
    { n: 'The clock tower',
      d: 'In the forecourt, 1895, and the thing you see from the Bosphorus ferries.' },
    { n: 'The garden and the sea gate',
      d: 'The waterfront terrace, which is how arriving guests saw the building and how it is meant to be read.' }
  ],
  when: 'Any month. Closed Mondays. Tickets are timed and sell out in summer, so book online.',
  stay: 'Two hours with the Harem.',
  move: 'Kabataş tram or funicular, then a five-minute walk. Guided route only; you cannot wander.',
  eat: 'Walk up to Cihangir afterwards for coffee, or along to Beşiktaş market for a fish lunch.'
},

'THR-edirne': {
  intro: [
    'Edirne was the Ottoman capital for ninety years before Constantinople and it has the buildings to show it, including Sinan’s own choice for his best work. It sits in the far northwest at the junction of the Tunca and Meriç rivers, nine kilometres from Greece and twenty from Bulgaria, which is why it has been fought over repeatedly and why it feels like a border town.',
    'The Selimiye Mosque of 1575 is the reason to come. Sinan was in his eighties when he built it and he said himself that it was better than the Süleymaniye. The dome is wider than Hagia Sophia’s and rests on eight piers arranged so the prayer hall is a single uninterrupted space, which was the problem he had spent fifty years working on. The four minarets are seventy metres and among the tallest in the Islamic world.',
    'The rest of the city is more than a backdrop. The Old Mosque of 1414 has monumental calligraphy covering its walls, the Üç Şerefeli of 1447 was the experiment that led to everything after it, and the Beyazıt II complex is now a museum of Ottoman medicine in the actual hospital, including the wards where music was used as treatment. Edirne is also where the oil wrestling happens, at Kırkpınar, which has been held annually since the fourteenth century.'
  ],
  see: [
    { n: 'The Selimiye Mosque',
      d: 'Sinan at the top of his powers in 1575, with a dome wider than Hagia Sophia’s on eight piers and no internal division.' },
    { n: 'The Üç Şerefeli Mosque',
      d: '1447, and the step between the old style and the new: four different minarets, deliberately, as experiments.' },
    { n: 'The Beyazıt II complex',
      d: 'A 1488 hospital, now a museum of Ottoman medicine, in the wards where it was practised.' },
    { n: 'The Old Mosque',
      d: '1414, with calligraphy at a scale nothing else in Turkey attempts.' },
    { n: 'Kırkpınar',
      d: 'Oil wrestling over three days at the end of June or start of July, held every year since the fourteenth century.' },
    { n: 'The Meriç bridge',
      d: 'An Ottoman bridge over the river with tea gardens on the far bank, which is where the city goes in the evening.' }
  ],
  when: 'May, June, September and October. Late June for Kırkpınar, which fills every bed in the city.',
  stay: 'One night, two if the wrestling is on.',
  move: 'Two and a half hours from Istanbul by bus. Everything in the city is within a twenty-minute walk.',
  eat: 'Edirne ciğeri, deep-fried calf’s liver sliced thin and eaten with fried chillies. Every restaurant does it and that is what you are meant to order.'
},

'IST-galata-tower': {
  intro: [
    'The Galata Tower was built by the Genoese in 1348 as the keep of their walled colony on the north side of the Golden Horn, and it was called the Tower of Christ. It is sixty-seven metres tall on a hill that is already forty metres up, which is why it is the thing you see from everywhere in the old city and why the view from the top is the best single panorama in Istanbul.',
    'The Genoese quarter it defended was effectively an independent city-state inside Byzantine territory, with its own walls, government and trade privileges, and that status is why the tower is here and why Galata still feels different from the districts around it. The Ottomans used it as a fire watchtower, a prison and an observatory in turn, and it burned and was rebuilt several times, which is why the conical roof is nineteenth century.',
    'In 1638 a man called Hezarfen Ahmed Çelebi is said to have flown from the top of it with artificial wings across the Bosphorus to Üsküdar, which is about three kilometres. Whether it happened is argued about; the account is from Evliya Çelebi, who was there. The tower was restored and reopened as a museum in 2020 and the queue is now the main problem with visiting it.'
  ],
  see: [
    { n: 'The gallery at the top',
      d: 'A full circuit at fifty-two metres with the old city, the Bosphorus, the Golden Horn and the Asian side all at once.' },
    { n: 'Sunset timing',
      d: 'The last hour before dark is when it is worth queuing for, and also when the queue is longest.' },
    { n: 'The museum floors',
      d: 'Added in the 2020 restoration, on the tower’s own history, which is more interesting than it needs to be.' },
    { n: 'Serdar-ı Ekrem street',
      d: 'The stepped street running down from the tower, with the independent designers and the best of the Galata buildings.' },
    { n: 'Kamondo Steps',
      d: 'An 1870s art nouveau double staircase built by the Camondo banking family, between the tower and Karaköy.' },
    { n: 'The view of the tower',
      d: 'From the Galata Bridge or a Bosphorus ferry, which is arguably better than the view from it.' }
  ],
  when: 'Any month. Book a timed ticket online; the on-the-door queue runs to an hour in summer.',
  stay: 'Forty-five minutes, plus however long the queue takes.',
  move: 'The Tünel funicular from Karaköy, or Şişhane metro and walk down.',
  eat: 'Karaköy, five minutes downhill, for Karaköy Gülluoğlu’s baklava, which is the benchmark everyone else is judged against.'
},

'ANK-hattusa': {
  intro: [
    'Hattusa was the capital of the Hittite empire, which between roughly 1650 and 1180 BC was one of the three great powers of the Bronze Age Near East alongside Egypt and Assyria. It fought Ramesses II to a stalemate at Kadesh and then signed the earliest surviving peace treaty with him. Then it collapsed, the city burned, and the Hittites were so completely forgotten that until the nineteenth century they were known only as a name in the Old Testament.',
    'The site is huge, about one hundred and eighty hectares inside six kilometres of walls, set on a rocky plateau at a thousand metres with gorges on two sides. You drive round it rather than walk, stopping at the gates and temples, and the scale is the point: this was a city of defensive terraces, ramparts and a tunnel through the rampart at Yerkapı that you can still walk through.',
    'The archive is why we know anything. Around thirty thousand clay tablets in cuneiform were found here, which gave scholars the Hittite language, the royal annals, treaties, law codes and the myths. Most of the finds are in Ankara and Istanbul, and the local museum at Boğazkale covers the rest. Yazılıkaya, two kilometres away, is the religious counterpart: an open-air rock sanctuary with two chambers of carved deities in procession.'
  ],
  see: [
    { n: 'The Lion Gate',
      d: 'Two lions flanking the southwest entrance, one original and one a cast, on a corbelled parabolic arch.' },
    { n: 'Yerkapı',
      d: 'A seventy-metre corbelled tunnel through the rampart at the highest point, which you walk through as they did.' },
    { n: 'Yazılıkaya',
      d: 'Two rock chambers two kilometres away, carved with sixty-odd gods in procession and the king embraced by his deity.' },
    { n: 'The Great Temple',
      d: 'The temple of the storm god, with its storerooms, the green nephrite cube, and the foundations of the whole precinct.' },
    { n: 'The King’s Gate',
      d: 'A relief of an armed god, now a cast with the original in Ankara, on the eastern approach.' },
    { n: 'The reconstructed wall',
      d: 'Sixty-five metres of mudbrick rampart rebuilt to full height using Bronze Age methods, which shows the real scale.' }
  ],
  when: 'May to June and September to October. The plateau is at a thousand metres, snowed in in winter and baking in July.',
  stay: 'Three hours for the circuit and Yazılıkaya.',
  move: 'Two hundred kilometres east of Ankara at Boğazkale. A car. The site circuit is a one-way road with parking at each stop.',
  eat: 'Boğazkale village has a few simple places. Otherwise bring lunch; there is nothing on the site.'
},

'PAM-hierapolis': {
  intro: [
    'Hierapolis sits directly on top of the Pamukkale travertines and the two share a ticket, which means most people arrive at it from below, barefoot and wet, and are then surprised to find a full Roman city. It was founded in the second century BC and it existed because of the springs: people came to be cured, and a significant number of them died here, which is why the necropolis is one of the largest in Anatolia.',
    'The theatre is the best-preserved building, with twelve thousand seats and an unusually complete stage building carrying carved friezes of Apollo and Artemis. The Plutonium next to it is a cave emitting carbon dioxide, where the priests of Cybele demonstrated divine protection by walking in and surviving, which worked because the gas pools at ground level and they were taller than the sacrificial animals.',
    'In 2011 a tomb identified as the martyrium of St Philip was excavated on the hill above, which explains the large octagonal church beside it and the pilgrim traffic the city had in the Byzantine period. The site museum is in the restored Roman baths and holds the sarcophagi and theatre sculpture. The Antique Pool, where you swim among fallen columns in warm spring water, is a separate ticket and is the only part most visitors remember.'
  ],
  see: [
    { n: 'The theatre',
      d: 'Twelve thousand seats with the stage building standing and its Apollo and Artemis friezes still in place.' },
    { n: 'The Antique Pool',
      d: 'Warm spring water with Roman columns lying on the bottom, which you swim over. Separate ticket.' },
    { n: 'The necropolis',
      d: 'Over a thousand tombs along the north road, in every style from tumulus to house-tomb, over two kilometres.' },
    { n: 'The Plutonium',
      d: 'A gas-emitting cave the priests of Cybele used, now fenced, with the mechanism properly explained.' },
    { n: 'The martyrium of St Philip',
      d: 'An octagonal church and the tomb identified in 2011, up the hill and reached by a Byzantine stair.' },
    { n: 'The site museum',
      d: 'In the Roman baths, with the sarcophagi and the theatre sculpture that came off the stage building.' }
  ],
  when: 'April to June and October. Early morning or the last two hours; the bus groups come from the coast between ten and four.',
  stay: 'Three hours, four with the pool.',
  move: 'Same ticket as Pamukkale. Enter at the north gate to do the city first and the travertines on the way down.',
  eat: 'Pamukkale village at the bottom of the hill, or Karahayıt for the iron-red springs and the local restaurants.'
},

'IZM-izmir': {
  intro: [
    'Izmir is the third city, about four and a half million people, and it is built round a deep gulf with the ancient site of Smyrna underneath it. It is the most secular and the most Aegean city in Turkey and it feels closer to Thessaloniki than to Ankara: a long waterfront promenade people walk every evening, palm trees, and a politics of its own.',
    'Almost nothing old survives above ground, because the city burned in September 1922 at the end of the Greco-Turkish war and the Greek and Armenian quarters went with it. What is left is the agora of Roman Smyrna, excavated below street level, the Kadifekale citadel on the hill, and the Kemeraltı bazaar, which is not a tourist bazaar but the working market of a large city and is better for it.',
    'The best of Izmir is the promenade and the use people make of it. The Kordon runs for kilometres with grass between the road and the water, and from about six in the evening it fills with people drinking beer on the grass, which is not a thing that happens elsewhere in Turkey on that scale. Alsancak behind it has the bars; Asansör, a 1907 lift built to save the Jewish quarter a hill, has the view.'
  ],
  see: [
    { n: 'The Kordon at six in the evening',
      d: 'The waterfront promenade, with half the city on the grass. Free, and the single most Izmir thing there is.' },
    { n: 'Kemeraltı bazaar',
      d: 'A working market of several hundred streets, with the Kızlarağası Han caravanserai in the middle of it.' },
    { n: 'The Agora of Smyrna',
      d: 'A Roman marketplace excavated below the modern street, with the basilica’s vaulted basement intact.' },
    { n: 'Asansör',
      d: 'A 1907 lift up the cliff in the old Jewish quarter, with a terrace restaurant at the top and the gulf below.' },
    { n: 'The Izmir Archaeology Museum',
      d: 'Sculpture from Smyrna, Teos and Klazomenai, and much quieter than the coast museums.' },
    { n: 'Aleçati and Çeşme',
      d: 'An hour west on the peninsula, for the windsurfing and the stone village streets.' }
  ],
  when: 'April to June and September to October. July and August are thirty-five degrees and humid.',
  stay: 'Two nights, or use it as the base for Ephesus and Pergamon.',
  move: 'Izmir airport with European connections. A metro, a tram along the Kordon and ferries across the gulf, all on one card.',
  eat: 'Boyoz, a Sephardic pastry that exists only here, for breakfast with a hard-boiled egg. Then kumru at Çeşme and şambali for pudding.'
},

'IST-kadikoy': {
  intro: [
    'Kadıköy is on the Asian side, directly across from the old city, and it was Chalcedon, founded about twenty years before Byzantium by settlers the oracle at Delphi called blind for choosing the worse site. It is now the part of Istanbul where people who live in Istanbul spend their evenings, and it has almost nothing in the way of monuments, which is the point.',
    'The ferry over is how you should arrive. Twenty minutes from Eminönü or Karaköy for the price of a bus fare, with tea and a simit on deck and the whole skyline behind you. You land in the middle of the market district, which is a dense grid of fish, cheese, pickle, spice and coffee shops with restaurants wedged between them.',
    'Behind the market the Kadıköy bar streets run uphill, and further out Moda has a seafront walk and a 1920s pier. The antique tram loops round to Moda and back. It is a good district for a long afternoon that becomes an evening without any particular plan, and that is how the city itself uses it.'
  ],
  see: [
    { n: 'The ferry from Karaköy',
      d: 'Twenty minutes, costs the same as a bus, with the old city skyline astern the whole way.' },
    { n: 'The fish market',
      d: 'Güneşlibahçe street, and the pickle, cheese and coffee shops either side of it. Buy nothing and walk it anyway.' },
    { n: 'Çiya Sofrası',
      d: 'A restaurant doing regional Anatolian dishes nobody else cooks, which is why chefs go there. In the market.' },
    { n: 'Moda pier',
      d: 'A 1917 pier with a tea garden on it, looking back at the Marmara and the islands.' },
    { n: 'The bar streets',
      d: 'Kadife Sokak and the lanes off it, which is where the city drinks rather than where visitors do.' },
    { n: 'The antique tram to Moda',
      d: 'A short loop in an old carriage, which is a bit of a novelty and also genuinely the easiest way round.' }
  ],
  when: 'Any month. Spring and autumn evenings are the best of it, and the ferry in winter is cold and worth doing anyway.',
  stay: 'An afternoon and an evening.',
  move: 'Ferries from Eminönü, Karaköy and Beşiktaş, or the Marmaray tunnel under the Bosphorus in four minutes.',
  eat: 'Start with regional mezes at Çiya, then a kokoreç on the way to the bars, which is grilled lamb intestine and is better than that sounds.'
},

'ANT-kas': {
  intro: [
    'Kaş is a town of about eight thousand on the Lycian coast, built on ancient Antiphellos, and it is the one place on this coast that has stayed small and has not been given over to packages. The reason is partly geography: it sits on a peninsula with mountains immediately behind, so there is nowhere to build a strip of hotels.',
    'It is a diving town. The water here drops off fast and is unusually clear, there are wrecks including a Second World War bomber and a deliberately sunk ship, and there are about twenty dive sites within half an hour of the harbour. There is also a certain amount of sea kayaking, over the sunken city at Kekova, and paragliding off the ridge.',
    'The town itself has a Hellenistic theatre on the western edge looking straight out to sea, Lycian rock tombs cut into the cliff above the main street, and a sarcophagus standing in the middle of a residential road because nobody has ever moved it. In the evening the old streets behind the harbour, which are bougainvillea and small restaurants, are closed to cars.'
  ],
  see: [
    { n: 'The Hellenistic theatre',
      d: 'Twenty-six rows on the western edge of town, free, open, and facing the open sea. Go at sunset.' },
    { n: 'The Lycian rock tombs',
      d: 'Cut into the cliff directly above the town, lit at night, with the King’s Tomb standing in a street below.' },
    { n: 'Diving',
      d: 'Twenty-odd sites within half an hour, including a sunken aircraft and the clearest water on this coast.' },
    { n: 'Kayaking over Kekova',
      d: 'A day trip to paddle above the submerged Lycian town, which you cannot do from a motorboat.' },
    { n: 'Kaputaş beach',
      d: 'Twenty kilometres west, a strip of sand at the mouth of a gorge, reached by a long flight of steps from the road.' },
    { n: 'Patara',
      d: 'Forty-five minutes west: a Roman city behind an eighteen-kilometre beach that is also a turtle nesting site.' }
  ],
  when: 'May, June, September and October. The water is warmest in September and the diving best from June.',
  stay: 'Four nights.',
  move: 'Three hours from Antalya or Dalaman airports on the coast road, which is slow and worth doing in daylight.',
  eat: 'Fresh fish at the harbour, and çöp şiş, small lamb skewers, at one of the places on the old town lanes.'
},

'ANT-kekova': {
  intro: [
    'Kekova is an island about seven kilometres long off the Lycian coast, and along its northern shore the ruins of a Lycian town run into the water and continue underneath it. An earthquake in the second century AD dropped the coastline by several metres, and the result is house walls, staircases and quay foundations in two to six metres of clear water, visible from a boat.',
    'Swimming and diving over the sunken part is forbidden, because it was being damaged, and the rule is enforced. What you can do is go over it in a glass-bottomed boat or, much better, in a sea kayak, which puts you a metre above the walls rather than four and lets you follow the shoreline where a motorboat cannot go.',
    'The two villages on the mainland opposite are part of the trip. Kalekoy, ancient Simena, has a Crusader castle on the hill with a tiny Lycian theatre cut into the rock inside it, seating about three hundred, and the village below has no road in: you arrive by boat. Ucagiz next door does have a road and is where the boats and kayaks leave from.'
  ],
  see: [
    { n: 'The sunken city',
      d: 'Walls, steps and quays in two to six metres of water along the island’s north shore. No swimming over it.' },
    { n: 'Kalekoy castle',
      d: 'A Crusader fort on the hill above Simena with a Lycian theatre of about three hundred seats inside the walls.' },
    { n: 'Sea kayaking',
      d: 'A metre above the ruins instead of four, and into coves the tour boats cannot enter. A half day from Ucagiz.' },
    { n: 'The Lycian sarcophagi',
      d: 'Standing in the shallows at Kalekoy, half submerged, with their ogival lids intact.' },
    { n: 'Tersane bay',
      d: 'A Byzantine shipyard and church ruin on the island, with a swimming anchorage in front of it.' },
    { n: 'Ucagiz',
      d: 'The mainland village the boats leave from, with fish restaurants on the quay and the Lycian tombs of Teimiussa behind.' }
  ],
  when: 'May, June, September and October. The water is warmest in September, and the afternoon wind gets up in July and August.',
  stay: 'A full day, or a night at Kalekoy, which is better.',
  move: 'Ucagiz is forty minutes from Kas by road. Boats and kayaks leave from there; Kalekoy has no road access.',
  eat: 'Grilled fish on the quay at Ucagiz, or at Kalekoy where the tables are on platforms over the water.'
},

'VAN-van-lake': {
  intro: [
    'Lake Van is the largest lake in Turkey, about thirty-seven hundred square kilometres, sitting at seventeen hundred metres in a volcanic basin with no outlet. The water has nowhere to go except by evaporation, which has concentrated it into soda water: strongly alkaline, opaque blue, soapy to the touch and used by villagers for washing clothes.',
    'Almost nothing lives in it. One fish, the pearl mullet, has adapted to the chemistry, and every spring it runs up the freshwater streams to spawn, which is a spectacle in May and June and also feeds a large colony of birds. The lake is also the official home of a monster, the Van Lake creature, which has a statue in the city and is taken about as seriously as Nessie.',
    'The reason to travel round it is what is on the shore. Akdamar island has the tenth-century Armenian church with its carved exterior. Van castle is a Urartian citadel on a rock above the old city, with cuneiform inscriptions cut into the cliff face. At Ahlat on the north shore there is a Seljuk cemetery of thousands of carved tombstones standing in a field, and the whole north side is volcanic with Nemrut crater above it.'
  ],
  see: [
    { n: 'Akdamar island',
      d: 'A tenth-century Armenian church carved on every outside wall with Old Testament scenes. Twenty minutes by boat.' },
    { n: 'Van castle',
      d: 'A Urartian citadel on a rock with trilingual cuneiform cut into the cliff and the old city ruins below it.' },
    { n: 'The Ahlat cemetery',
      d: 'Thousands of Seljuk tombstones up to three metres tall standing in a field on the north shore.' },
    { n: 'The pearl mullet run',
      d: 'May and June, when the only fish in the lake runs up the inflowing streams in numbers, with birds following.' },
    { n: 'Nemrut crater',
      d: 'A volcano above Tatvan with lakes in the caldera, including a warm one. Snow closes the rim road until June.' },
    { n: 'Hosap castle',
      d: 'A seventeenth-century Kurdish fortress sixty kilometres southeast, on a rock above a village, and almost never visited.' }
  ],
  when: 'May to October. The basin is at seventeen hundred metres and winters are severe, with roads closed and boats off.',
  stay: 'Three nights to go round the lake properly.',
  move: 'Fly to Van. A car is needed; the shore road is good but the lake is three hundred kilometres round.',
  eat: 'Van breakfast, on Kahvalti Sokak in the city: twenty or more small plates including otlu peynir, the herb cheese, and murtuga, a flour and egg pan dish.'
},

'SNL-mardin': {
  intro: [
    'Mardin is built down the side of a limestone ridge above the Mesopotamian plain, and from the terraces at the top you look south across flat farmland towards Syria, forty kilometres away. The whole old town is honey-coloured cut stone, and because it is on a slope the roof of one house is the terrace of the one above.',
    'The population has been mixed for most of its history: Arabic-speaking Muslims, Syriac Orthodox Christians, Kurds, Armenians and Yazidis, and the Syriac community is still here with working churches and a liturgy in a dialect of Aramaic. The carving on the doorways and window surrounds is the thing that distinguishes the architecture, done by local masons in a tradition that is still practised.',
    'The two buildings to see are the Zinciriye madrasa, fourteenth century, whose roof terrace gives the best view over the plain, and Deyrulzafaran, the Saffron Monastery, five kilometres east, which was the seat of the Syriac Orthodox patriarch for six hundred years and is still a functioning monastery. The old town has a single main street with the bazaar on it and everything else running up and down from there.'
  ],
  see: [
    { n: 'The Zinciriye madrasa',
      d: 'Fourteenth century, with a carved portal and a roof terrace that gives the view over the plain to Syria.' },
    { n: 'Deyrulzafaran',
      d: 'The Saffron Monastery, fifth century, still functioning, with services in Aramaic. Five kilometres east.' },
    { n: 'The bazaar street',
      d: 'Coppersmiths, saddlers and soap makers still working, on the one long lane that runs the length of the old town.' },
    { n: 'The Great Mosque',
      d: 'Twelfth-century Artuqid, with a ribbed minaret standing above the bazaar roofs.' },
    { n: 'Kasimiye madrasa',
      d: 'Fifteenth century, on the western edge, with a reflecting pool in the courtyard aligned on the portal.' },
    { n: 'Dara',
      d: 'A Roman frontier city thirty kilometres south, with vast rock-cut cisterns and a necropolis, almost unvisited.' }
  ],
  when: 'March to May and October to November. July and August are forty degrees and the stone holds the heat all night.',
  stay: 'Two nights.',
  move: 'Fly to Mardin or Diyarbakir. The old town is a single pedestrian spine with steep lanes off it, so pack light.',
  eat: 'Kaburga dolmasi, lamb ribs stuffed with spiced rice, which is the local dish, and sembusek, a meat-filled pastry.'
},

'ANT-oludeniz': {
  intro: [
    'Oludeniz is a lagoon behind a sand spit on the Lycian coast, and the water in it is a flat turquoise because it is shallow, enclosed and fed by springs. It is on the cover of a large share of the brochures for Turkey, and the photograph everyone has seen is taken from about two thousand metres up, from a paraglider.',
    'That is the other half of what happens here. Babadag, the mountain directly behind, goes up to nearly two thousand metres with a road to the top and launch ramps at several heights, and the combination of reliable thermals and a landing beach makes it one of the best tandem paragliding sites in the world. Flights run most of the day from April to October and take about half an hour.',
    'The lagoon itself is a protected area with a small entry fee, no boats and no building on it, which is why it still looks the way it does. The beach outside the lagoon is longer, free and busier. Behind both is a resort village that is frankly built for package tourism, and the way to use Oludeniz is to stay somewhere else, at Kayakoy or Faralya up the hill, and come down for the day.'
  ],
  see: [
    { n: 'The lagoon',
      d: 'A small entry fee, no boats, no buildings. Shallow enough to wade a long way out and warmer than the open sea.' },
    { n: 'Tandem paragliding from Babadag',
      d: 'About thirty minutes from nineteen hundred metres, landing on the beach. One of the premier sites anywhere.' },
    { n: 'Butterfly Valley',
      d: 'A gorge with a beach at the bottom, reached by boat or a genuinely difficult scramble down from Faralya.' },
    { n: 'The Babadag cable car',
      d: 'Opened in 2021, to the summit, with viewing platforms if you do not want to jump off it.' },
    { n: 'Kabak',
      d: 'A valley further south with a handful of wooden camps and no resort, which is what Oludeniz was forty years ago.' },
    { n: 'The Lycian Way out of Faralya',
      d: 'The coastal section above Butterfly Valley, which is the best few hours of the whole trail.' }
  ],
  when: 'May, June, September and October. July and August are hot and the village is full.',
  stay: 'Three nights, based at Faralya or Kayakoy rather than in the resort.',
  move: 'Dalaman airport, ninety minutes. A hire car for the hill villages; Oludeniz itself is a short dolmus from Fethiye.',
  eat: 'Up at Faralya, where several of the small guesthouses do a set dinner from their own garden, which is better than anything on the beach.'
},

'ANT-olympos': {
  intro: [
    'Olympos is a Lycian city overgrown by a river gorge, and it is the only classical site in Turkey where you have to push through bay trees and oleander to find the buildings. The river runs out through the ruins to a pebble beach between two headlands, which means you can look at a Roman tomb and then swim, and the beach is a turtle nesting site so there is nothing built on it.',
    'The village inland is Cirali, and the valley above it has been a backpacker destination since the 1980s, with wooden treehouse pensions along the road. Those have become more comfortable than the word treehouse implies, but the character of the valley is still different from anywhere else on this coast: no hotels on the beach, by law, and the whole thing is in a national park.',
    'The other thing here is the Chimaera. Seven kilometres along the coast, on the slope above Cirali, natural gas seeps out of the rock and burns continuously, and has done for at least two and a half thousand years. Ancient sailors used it as a navigation mark and the myth of the fire-breathing Chimaera comes from it. You walk up for half an hour in the dark and find a hillside with twenty-odd small flames on it.'
  ],
  see: [
    { n: 'The Chimaera',
      d: 'Natural gas vents burning on a hillside, continuously, for millennia. A half-hour walk up, best after dark.' },
    { n: 'The ruins in the gorge',
      d: 'A theatre, a necropolis, a Byzantine basilica and a temple portal, all half swallowed by trees along a river.' },
    { n: 'The beach',
      d: 'Pebbles between two headlands, with the ruins at one end. Protected as a turtle nesting site, so nothing is built on it.' },
    { n: 'The sarcophagus of Captain Eudemos',
      d: 'In the necropolis, with a carved ship and an inscription in verse by his mourning crew.' },
    { n: 'Cirali village',
      d: 'Orange groves, a few small pensions, and no development, which is unusual enough on this coast to be the point.' },
    { n: 'Adrasan',
      d: 'Over the headland, a quieter bay with a boat trip round the cape and fewer visitors again.' }
  ],
  when: 'May, June, September and October. The valley is humid in August and the Chimaera is better in cool weather.',
  stay: 'Three nights.',
  move: 'Ninety minutes from Antalya. Two separate access roads, one to the Olympos valley and one to Cirali; they meet at the beach.',
  eat: 'A set dinner at your pension, which is how the valley works, with vegetables from the garden and fish from Adrasan.'
},

'IZM-pergamon': {
  intro: [
    'Pergamon was the capital of a Hellenistic kingdom that bequeathed itself to Rome in 133 BC, and it had the second library of the ancient world after Alexandria, with two hundred thousand scrolls. When Egypt cut off the papyrus supply to slow the competition, Pergamon is said to have developed parchment instead, which is where the word comes from.',
    'The acropolis is three hundred and thirty metres above the modern town of Bergama and is reached by cable car. The theatre there is the steepest in the ancient world, eighty rows cut into a slope at a gradient that makes the top rows genuinely alarming, with a view straight down the valley. The great altar of Zeus stood on the terrace beside it until German excavators took it to Berlin in the 1880s, where it still is, which is a live argument.',
    'The lower town has two more sites. The Asklepion was a healing sanctuary where Galen trained, with a sacred spring, a treatment by sleep and dream interpretation, and a tunnel patients were walked through while priests whispered through holes in the roof. The Red Basilica was a vast temple to Egyptian gods, later a Christian church, and is one of the seven churches of Revelation.'
  ],
  see: [
    { n: 'The acropolis theatre',
      d: 'Eighty rows on the steepest slope of any ancient theatre, with the valley a hundred metres straight down.' },
    { n: 'The Trajaneum',
      d: 'A white marble temple on the top terrace, partly re-erected, standing on vaulted substructures.' },
    { n: 'The altar of Zeus terrace',
      d: 'The foundation only; the altar itself is in Berlin. The site explains what was taken and why that is contested.' },
    { n: 'The Asklepion',
      d: 'In the lower town. A healing sanctuary with a sacred spring, a theatre and the whispering tunnel.' },
    { n: 'The Red Basilica',
      d: 'An enormous brick temple to Serapis, later a church, and one of the seven churches of Revelation.' },
    { n: 'The cable car',
      d: 'Up to the acropolis in five minutes, which saves a long climb and gives the approach the city intended.' }
  ],
  when: 'April to June and October. The acropolis is exposed and the lower sites have no shade.',
  stay: 'Four hours for all three sites.',
  move: 'A hundred kilometres north of Izmir. The three sites are separate; a car or a taxi between them.',
  eat: 'Bergama town, around the Red Basilica, where there are several small lokantas doing tray food at lunchtime.'
},

'BLK-safranbolu': {
  intro: [
    'Safranbolu is a town of Ottoman merchant houses in a valley in the western Black Sea hills, and it is a UNESCO listing because about a thousand of those houses survive as a coherent townscape rather than as isolated examples. It was a stop on the caravan route between the Black Sea ports and the interior, and the money that built it came from tanning, saffron and the trade.',
    'The houses are the point. Timber frame filled with sun-dried brick, whitewashed, with the upper floors overhanging the street, wooden lattice screens on the windows and a layout organised around a reception room with a built-in revolving cupboard. Several are museums and a good many are now small hotels, which is the best way to understand them because you spend a night in one.',
    'The town has two parts: Carsi, the market quarter at the bottom of the valley where the artisans and the caravanserai are, and Baglar, the summer quarter up on the slope where the wealthier families had second houses with gardens. The Cinci Han of 1645 is in Carsi and is still an inn. Saffron is still grown in a village nearby and sold in the market, which is where the name comes from.'
  ],
  see: [
    { n: 'The Kaymakamlar house',
      d: 'A nineteenth-century merchant house kept as a museum, with the revolving cupboard and the bathing alcove in place.' },
    { n: 'Cinci Han',
      d: 'A 1645 caravanserai in the market quarter, still functioning as a hotel, with a courtyard you can walk into.' },
    { n: 'The Hidirlik viewpoint',
      d: 'A terrace above the town looking down on the roofs, which is how the townscape is meant to be read.' },
    { n: 'The market quarter',
      d: 'Coppersmiths, shoemakers and the saffron sellers, in the lanes around the old bedesten.' },
    { n: 'Yoruk Koyu',
      d: 'A second Ottoman village ten kilometres away, smaller and barely visited, with an unrestored street.' },
    { n: 'The Incekaya aqueduct and Tokatli canyon',
      d: 'An eighteenth-century aqueduct over a gorge with a glass walkway above it, ten minutes out of town.' }
  ],
  when: 'April to June and September to October. The Black Sea hills are wet in any month and snowy from December.',
  stay: 'Two nights, in one of the old houses.',
  move: 'Three hours from Ankara by road. Carsi is pedestrian and cobbled, and the hill up to Baglar is steep.',
  eat: 'Safranbolu lokumu, the saffron Turkish delight, and bandirma, which is a local pastry. Kuyu kebabi, lamb cooked in a pit, at one of the places in Carsi.'
},

'THR-selimiye': {
  intro: [
    'The Selimiye in Edirne is the building Sinan himself named as his masterwork, finished in 1575 when he was in his eighties, and the engineering problem it solves is the one he had been working at for fifty years: how to roof a single undivided room with a dome and make the room read as one space.',
    'The answer is eight piers rather than four, arranged in an octagon set into a square, which pushes the supports out to the edges and leaves the floor clear. The dome is thirty-one and a half metres, fractionally wider than Hagia Sophia’s, and you can stand anywhere in the prayer hall and see all of it. The four minarets at the corners are seventy and a half metres, each with three separate internal staircases that never meet.',
    'The details reward slow looking. The muezzin’s platform in the centre stands over a small marble fountain, so the sound of water runs under the recitation. There is an upside-down tulip carved into the base of one marble column, which the story says was the mark of a landowner who would not sell the plot. The Iznik tile on the mihrab wall is the best of the period, and the complex around it includes a madrasa, a covered market and a school, now museums.'
  ],
  see: [
    { n: 'The prayer hall',
      d: 'Stand under the middle of the dome. The whole fifty-year argument about Ottoman architecture resolves here.' },
    { n: 'The muezzin’s platform',
      d: 'In the centre, raised over a marble fountain, so water runs audibly under the call.' },
    { n: 'The upside-down tulip',
      d: 'Carved at the foot of a column under the platform, with a story about a stubborn landowner attached.' },
    { n: 'The Iznik mihrab wall',
      d: 'Tilework from the best decade of the Iznik kilns, used only where it counts.' },
    { n: 'The minaret stairs',
      d: 'Three independent spiral staircases inside one minaret, which is a piece of showing off and also a structural idea.' },
    { n: 'The Arasta bazaar',
      d: 'The covered market built underneath the complex to fund it, still trading, running the length of the south side.' }
  ],
  when: 'Any month. Mid-morning for the light. Closed to visitors for the five prayers and around the Friday sermon.',
  stay: 'An hour and a half with the complex museums.',
  move: 'Edirne is two and a half hours from Istanbul by bus. The mosque is on the hill at the centre of town, all walkable.',
  eat: 'Edirne ciger, fried calf’s liver, at one of the places on Saraclar Caddesi below the mosque.'
},

'IST-archaeology-museum': {
  intro: [
    'The Istanbul Archaeological Museums are three buildings in the outer court of Topkapi and they hold the collection of the entire Ottoman empire, which is to say the archaeology of a territory stretching from the Balkans to Iraq. Most of it was assembled by Osman Hamdi Bey from 1881, who was a painter as well as a director and who wrote the law that stopped antiquities leaving the country.',
    'The Alexander Sarcophagus is the single object to see: a fourth-century BC Sidonian tomb carved with hunting and battle scenes in which Alexander appears, with traces of the original paint still on it, and it is generally considered the finest Hellenistic sculpture in existence. It came from a royal necropolis at Sidon that Hamdi Bey excavated and brought back whole.',
    'The Tiled Kiosk, a 1472 pavilion built by Mehmet II, holds the Islamic ceramics and is the oldest Ottoman building in the city after the walls. The Museum of the Ancient Orient has the Kadesh treaty tablet, Babylonian glazed brick from the processional way and a Sumerian love poem from about 2000 BC. Parts of the main building have been under long restoration, which has reduced what is on show at any one time.'
  ],
  see: [
    { n: 'The Alexander Sarcophagus',
      d: 'Fourth century BC, from Sidon, with paint traces surviving. The best Hellenistic carving anywhere.' },
    { n: 'The Mourning Women Sarcophagus',
      d: 'From the same necropolis, with eighteen women between columns in different attitudes of grief.' },
    { n: 'The Kadesh treaty',
      d: 'In the Ancient Orient building. The earliest surviving peace treaty, between Hattusa and Egypt.' },
    { n: 'The Tiled Kiosk',
      d: 'A 1472 pavilion holding the Islamic ceramics, including early Iznik and Seljuk tile.' },
    { n: 'The Ishtar Gate bricks',
      d: 'Glazed lions and dragons from Babylon’s processional way, in the Ancient Orient collection.' },
    { n: 'The Siloam inscription',
      d: 'Eighth-century BC Hebrew from a tunnel in Jerusalem, and one of the most argued-over objects in the building.' }
  ],
  when: 'Any month. Closed Mondays. Mornings. Check what is open; restoration has closed wings for years at a time.',
  stay: 'Two and a half hours.',
  move: 'Gulhane tram. The entrance is in the first court of Topkapi, downhill to the left, and is separate from the palace ticket.',
  eat: 'Walk down through Gulhane park to Sirkeci for a lunch at Hocapasa, which is a pedestrian lane of small specialists.'
},

'IST-basilica-cistern': {
  intro: [
    'The Basilica Cistern was built under Justinian in 532, the same programme that produced Hagia Sophia, and it is an underground reservoir a hundred and forty metres by seventy, holding eighty thousand cubic metres, with a brick vault carried on three hundred and thirty-six columns. It supplied the Great Palace and continued in use into the Ottoman period.',
    'The columns were spoils, taken from older buildings, which is why no two capitals match and why two of them stand on blocks carved as Medusa heads, one on her side and one upside down. Nobody knows why. The usual explanations are either that it was a way of neutralising a pagan image or that they were simply the right size and nobody cared which way up.',
    'It was forgotten for a long time and rediscovered in the sixteenth century when a French traveller noticed that people in the houses above were drawing water, and sometimes fish, through holes in their floors. A restoration finished in 2022 raised the walkways, cleaned the brick and added lighting and sound installations, which has made it considerably more theatrical and divides opinion.'
  ],
  see: [
    { n: 'The Medusa heads',
      d: 'Two columns standing on carved Medusas, one sideways and one inverted, in the far corner.' },
    { n: 'The column of tears',
      d: 'A shaft carved with a pattern of teardrops, said to commemorate the slaves who died building it.' },
    { n: 'The forest of columns',
      d: 'Three hundred and thirty-six shafts in twelve rows, none of them matching, which is the whole visual effect.' },
    { n: 'The water and the fish',
      d: 'A few centimetres kept in the bottom for the reflections, with carp in it, which is also historically accurate.' },
    { n: 'The 2022 installations',
      d: 'Lighting and sculpture added in the restoration. Some people think they ruin it; go and decide.' },
    { n: 'The Theodosius Cistern',
      d: 'A second Byzantine cistern ten minutes away, smaller, undecorated and almost empty of visitors.' }
  ],
  when: 'Any month, and particularly useful in rain or in August heat because it is cool and indoors.',
  stay: 'Forty-five minutes.',
  move: 'Sultanahmet tram, a hundred and fifty metres from Hagia Sophia. Timed tickets; it is one of the busiest sites in the city.',
  eat: 'Anywhere but the square. Walk ten minutes to Hocapasa or take the tram down to Eminonu.'
},

'IST-chora': {
  intro: [
    'The Chora Church, now the Kariye Mosque, holds the best late Byzantine mosaics and frescoes in the world. The building is eleventh and twelfth century; the decoration was commissioned around 1315 by Theodore Metochites, a scholar and senior official, and it represents the last flowering of Byzantine art about a hundred and forty years before the city fell.',
    'What distinguishes it is movement and expression. The figures lean, turn and react; the drapery falls; the compositions are built in depth rather than flat. The Anastasis in the side chapel, in which Christ hauls Adam and Eve bodily out of their tombs by the wrists while the broken gates of hell lie under his feet, is the single most dynamic image in Byzantine art.',
    'It was converted to a mosque in 1511, the images plastered over, which is why they survived; uncovered and restored as a museum from 1948; and converted back to a mosque in 2020, reopening after restoration in 2024. Under the current arrangement parts of the decoration in the main prayer area are curtained during prayer, and the side chapels with the Anastasis remain visible.'
  ],
  see: [
    { n: 'The Anastasis',
      d: 'In the parecclesion. Christ pulling Adam and Eve out of their graves. The best thing in Byzantine painting.' },
    { n: 'The Last Judgement vault',
      d: 'Also in the side chapel, with the scroll of heaven being rolled up and a river of fire.' },
    { n: 'The Life of the Virgin cycle',
      d: 'In the inner narthex, in about twenty mosaic scenes, several from texts outside the canonical gospels.' },
    { n: 'The Metochites panel',
      d: 'The donor presenting a model of the church to Christ, with his own name and titles spelled out.' },
    { n: 'The Enrolment for Taxation',
      d: 'A mosaic of the census before the Nativity, with a Roman official at a desk, which is a rare everyday subject.' },
    { n: 'The Theodosian walls nearby',
      d: 'The church is beside the land walls at Edirnekapi, so the two go together in one trip.' }
  ],
  when: 'Any month. Closed during prayers. Check the current access arrangements; they changed in 2024.',
  stay: 'An hour and a quarter.',
  move: 'Out at Edirnekapi, away from the tram. A taxi, or the T4 tram to Edirnekapi and a short walk.',
  eat: 'Asitane, next door, which reconstructs Ottoman palace recipes from archive menus and is genuinely good.'
},

'CAP-goreme-museum': {
  intro: [
    'The Goreme Open Air Museum is a small valley that was a monastic settlement from about the tenth to the twelfth century, with around a dozen rock-cut churches, refectories and cells in a quarter-kilometre circuit. It is the most concentrated group of Byzantine rock churches anywhere and it is the standard first stop in Cappadocia.',
    'The frescoes divide into two styles and the difference is the interesting part. The earlier churches are painted directly on the rock in red ochre with geometric and symbolic designs, which is what iconoclast-period decoration looked like. The later ones, from the eleventh century onwards, are plastered and painted in full colour with proper narrative cycles, and the Dark Church is the best of these because soot and a blocked window kept the light off them for centuries.',
    'The Dark Church costs extra and is the reason to come. It was used as a pigeon house for generations, the droppings were cleaned off in a fourteen-year restoration, and the colours underneath are close to original: deep blues, a legible gospel cycle, and faces with expression in them. Entry is limited and timed, which keeps the humidity down.'
  ],
  see: [
    { n: 'The Dark Church',
      d: 'Extra ticket, timed entry. The best-preserved frescoes in Cappadocia, kept dark by a blocked window for centuries.' },
    { n: 'The Apple Church',
      d: 'Four columns, nine domes and a full eleventh-century programme, with both painting styles visible on different walls.' },
    { n: 'The Buckle Church',
      d: 'The largest here, in four sections across two centuries, so you can read the change in style across one building.' },
    { n: 'The Sandal Church',
      d: 'Named for two footprints in the floor below the Ascension, and with a clear Betrayal and Crucifixion.' },
    { n: 'The refectory',
      d: 'A rock-cut dining hall with a long table and benches carved from the floor, and a wine press next to it.' },
    { n: 'The Buckle Church across the road',
      d: 'Outside the main gate on the same ticket, and most people walk past it. Do not.' }
  ],
  when: 'April to June and September to October. Go at opening; the coach groups arrive from about ten.',
  stay: 'Two hours.',
  move: 'A fifteen-minute uphill walk from Goreme village, or a short taxi. Photography is not allowed inside the churches.',
  eat: 'Back in Goreme. There is a cafe at the gate and it is not worth it.'
},

'ANT-lycian-way': {
  intro: [
    'The Lycian Way is a waymarked long-distance path of about five hundred and forty kilometres running from Fethiye to Geyikbayiri near Antalya, along the coast and over the Taurus foothills. It was put together by Kate Clow in 1999, using shepherds’ tracks, old Roman roads and goat paths, and it was the first marked long-distance trail in Turkey.',
    'It is not a flat coastal walk. The profile goes up and down constantly, often from sea level to six or seven hundred metres and back in a day, and some sections are rough scrambling on limestone with loose rock. The waymarking is the standard red and white stripe and is mostly good, though it degrades in places and a GPS track is sensible.',
    'Almost nobody walks the whole thing. Most people do a section of three to seven days, and the best of those is the western end: Faralya to Kabak above Butterfly Valley, then on to Alinca and the ruins at Sidyma. The eastern sections are hotter and drier but take in Olympos, the Chimaera and Phaselis. Village pensions along the route mean you can walk without a tent, which is what most people do.'
  ],
  see: [
    { n: 'Faralya to Kabak',
      d: 'The best few hours on the trail, on a cliff path above Butterfly Valley with the sea four hundred metres below.' },
    { n: 'Alinca',
      d: 'A hamlet on a shelf with a view down the whole coast, and two or three pensions that exist for walkers.' },
    { n: 'Gelidonya lighthouse',
      d: 'The southern cape, with the Five Islands off it, and a manned lighthouse at the end of a long descent.' },
    { n: 'Phaselis',
      d: 'A Lycian port with three harbours and an aqueduct, which the trail goes straight through, and you can swim there.' },
    { n: 'The Chimaera at night',
      d: 'The burning gas vents above Cirali, which the trail passes, and which are worth timing for after dark.' },
    { n: 'Kayakoy to Oludeniz',
      d: 'A short first day out of the abandoned Greek village over the ridge to the lagoon, and the usual way to start.' }
  ],
  when: 'February to May and September to November. Summer is too hot on the exposed sections and water sources dry up.',
  stay: 'Three to seven days for a section. Thirty days for the whole thing, which very few people do.',
  move: 'Dolmus buses reach most of the trailheads from Fethiye, Kas and Antalya. Carry a GPS track; the waymarking fails in places.',
  eat: 'Pension dinners along the route, usually a set meal from the garden, which is also how you arrange the next night’s bed.'
},

'KON-mevlana': {
  intro: [
    'The Mevlana Museum in Konya is the tomb of Jelaleddin Rumi, who died in 1273, and it is the most visited religious site in Turkey after the Istanbul mosques. Something like two million people a year come, and the great majority of them are Turkish and are coming to pray rather than to look, which gives the building an atmosphere quite unlike a museum.',
    'The green fluted dome over the tomb is the city’s symbol. Inside, Rumi and his father are buried under high catafalques covered in embroidered cloth, with his father’s standing upright, which the tradition explains by saying he rose to his feet when his son was laid down. Around them are the tombs of about sixty-five of the order’s senior figures.',
    'The building was the Mevlevi lodge until the orders were banned in 1925, and it became a museum in 1927. The semahane, the hall where the whirling ceremony was performed, is now display space with instruments, dervish costume and Rumi’s own possessions, and the adjoining rooms hold illuminated Qurans and a fourteenth-century manuscript of the Mesnevi. The dervish cells around the courtyard are set up as they were, which is the part that gives you the daily life of the place.'
  ],
  see: [
    { n: 'The tomb chamber',
      d: 'Under the green dome. Enter quietly; most of the people in there are praying rather than visiting.' },
    { n: 'The semahane',
      d: 'The whirling hall, now holding instruments, dervish dress and the order’s manuscripts.' },
    { n: 'The Mesnevi manuscript',
      d: 'A fourteenth-century copy of Rumi’s long poem, which runs to twenty-five thousand couplets.' },
    { n: 'The dervish cells',
      d: 'Around the courtyard, furnished as they were, with the kitchen where novices spent their first thousand days.' },
    { n: 'The silver door and the ablutions fountain',
      d: 'In the courtyard, both seventeenth century, and the point where the sequence of the visit was meant to begin.' },
    { n: 'A sema performance',
      d: 'At the cultural centre nearby on Saturday evenings, free, and treated as worship rather than as a show.' }
  ],
  when: 'Any month. Closed Monday mornings. The ten days to 17 December are the Mevlana festival and the city fills.',
  stay: 'An hour and a half.',
  move: 'Konya is two hours from Ankara on the high-speed line. The museum is a fifteen-minute walk from the centre.',
  eat: 'Etli ekmek, a long thin flatbread with minced lamb, which is Konya’s own and is baked in a wood oven. Any of the places near the bazaar.'
},

'CAP-rose-valley': {
  intro: [
    'The Rose and Red Valleys are two adjoining valleys between Goreme and Cavusin, and they are where the colour in all the Cappadocia photographs comes from: bands of pink, cream and ochre tuff with iron oxide staining, which go a deep rose for about forty minutes before sunset.',
    'They are also the best walking in the region. A network of paths runs through them, through orchards and vineyards on the valley floors and up onto the fins between, and there are half a dozen rock-cut churches along the way that are unlocked, unlit, free and usually empty. The Church of the Three Crosses and the Column Church are the ones to find.',
    'The trails are not signposted in any useful way and the valleys interconnect, which means getting mildly lost is normal and not dangerous, since the whole area is about four kilometres across and you can always walk uphill to a road. The standard route goes in from the Goreme to Cavusin road and comes out at the Red Valley sunset viewpoint, which is where everyone is at seven in the evening and which is better avoided if you want the colour without a crowd.'
  ],
  see: [
    { n: 'The Church of the Three Crosses',
      d: 'Rock-cut, unlocked, free, with a carved cross vault and almost nobody in it.' },
    { n: 'The Column Church',
      d: 'Further along the Rose Valley, with ochre geometric painting of the pre-iconoclast style.' },
    { n: 'The last hour of light',
      d: 'When the iron oxide in the tuff turns the whole scarp pink. Forty minutes, then it goes.' },
    { n: 'The sunset viewpoint',
      d: 'The signed one on the Ortahisar road. Crowded, with tea stands. Walk ten minutes past it for the same view alone.' },
    { n: 'The orchards',
      d: 'Apricot, walnut and vine on the valley floors, worked by hand, and in September you will be offered fruit.' },
    { n: 'The walk out to Cavusin',
      d: 'Finish at the abandoned rock village rather than doubling back, and get a taxi from there.' }
  ],
  when: 'April to June and September to October. Carry water; there is none in the valleys and no shade on the fins.',
  stay: 'Three hours for a loop, longer if you take the churches slowly.',
  move: 'Start from the Goreme to Cavusin road. A phone with an offline map is worth more here than the signage, which is poor.',
  eat: 'Nothing in the valleys. Cavusin has a couple of places at the road, or walk back into Goreme.'
},

'IST-spice-bazaar': {
  intro: [
    'The Spice Bazaar was built in 1664 as part of the New Mosque complex, and its rents funded the mosque, which is how most Ottoman religious buildings were paid for. The Turkish name, Misir Carsisi, means Egyptian Market, after the Cairo trade that supplied it. It is an L-shaped vaulted hall with about eighty shops and it is considerably smaller and easier to understand than the Grand Bazaar.',
    'It still sells spices, along with dried fruit, nuts, cheese, Turkish delight and a good deal of saffron of questionable origin. The shops at the two main entrances are set up for tourists and will quote accordingly; the ones in the middle and the side arcades are where the city shops, and the difference in price is substantial.',
    'The better part is outside. The streets behind the bazaar, towards Hasircilar and Tahtakale, are a working food district: coffee roasters, cheese shops, pickle shops, kitchenware, and Kurukahveci Mehmet Efendi, which has been grinding coffee on the same corner since 1871 and has a queue outside it all day. The best way to use the area is to walk through the bazaar once and then spend an hour in the lanes.'
  ],
  see: [
    { n: 'Kurukahveci Mehmet Efendi',
      d: 'Coffee ground on the same corner since 1871, sold by the hundred grams through a window. The queue moves fast.' },
    { n: 'Hasircilar Caddesi',
      d: 'The street behind the bazaar, where the city buys its cheese, pickles, olives and coffee.' },
    { n: 'Pandeli',
      d: 'A tiled restaurant above the bazaar’s main gate, from 1901, with the original Iznik-style tiling intact.' },
    { n: 'The pickle shops in Tahtakale',
      d: 'Jars of everything pickled, sold by the glass with the brine to drink, which is a local habit worth adopting.' },
    { n: 'The New Mosque',
      d: 'Next door, 1665, and skipped by almost everyone, with good tilework and no queue at all.' },
    { n: 'The Rustem Pasha Mosque',
      d: 'Up a staircase off Hasircilar, small, and lined with the best Iznik tile in the city. Easy to miss.' }
  ],
  when: 'Any month. Closed Sundays. Early morning before the groups.',
  stay: 'An hour in the bazaar, two with the surrounding lanes.',
  move: 'Eminonu tram or ferry pier, directly outside. Expect to be called at; a polite no works.',
  eat: 'A balik ekmek, fish in bread, from the boats at Eminonu pier two minutes away, which is one of the best cheap meals in the city.'
},

'SNL-zeugma': {
  intro: [
    'The Zeugma Mosaic Museum in Gaziantep was built because of a dam. Zeugma was a Hellenistic and Roman city on the Euphrates, founded by one of Alexander’s generals, and in 2000 the Birecik dam was due to flood a large part of it. A rescue excavation ran against the rising water and lifted around eighteen hundred square metres of floor mosaic, much of it in the last weeks.',
    'The museum opened in 2011 and is the largest mosaic museum in the world. The mosaics are displayed in reconstructed room settings at the levels they were found at, so you walk through villa floor plans rather than along a wall of framed panels, which makes an enormous difference to understanding what they were for.',
    'The single famous object is a fragment: a woman’s face known as the Gypsy Girl, about twenty centimetres across, with eyes that follow you round the room because of how the tesserae are set. She is displayed alone in a dark chamber, which is theatrical and effective. Several stolen fragments of the same floor were returned from an American university in 2018 and are now beside her.'
  ],
  see: [
    { n: 'The Gypsy Girl',
      d: 'A face in a dark room on its own. Twenty centimetres, and the eyes track you, which is a trick of the tesserae.' },
    { n: 'The Poseidon and Euphrates villa floors',
      d: 'Full room settings reinstalled at the original levels, so you read them as floors rather than as pictures.' },
    { n: 'The Mars statue',
      d: 'A bronze of the god found in a villa, over life size, and one of very few Roman bronzes from the region.' },
    { n: 'The Achilles mosaic',
      d: 'Achilles discovered among the daughters of Lycomedes, with a figure composition that holds together over four metres.' },
    { n: 'The reconstructed villa',
      d: 'A full-scale rebuild of one house with its wall painting, which gives the mosaics the context they need.' },
    { n: 'The dam footage',
      d: 'Film of the rescue dig with the water rising, which is the reason the collection exists and is worth the ten minutes.' }
  ],
  when: 'Any month, and it is indoors, which matters in a city that reaches forty degrees in July.',
  stay: 'Two hours.',
  move: 'In Gaziantep, a short taxi from the centre. Closed Mondays.',
  eat: 'Gaziantep is the food capital of Turkey. Baklava at Imam Cagdas, then beyran soup for breakfast the next morning.'
},

'IZM-alacati': {
  intro: [
    'Alacati is a stone village on the Cesme peninsula that was Greek until 1923, and the houses are the Aegean type: cut stone, blue or white shutters, a courtyard, and streets narrow enough to be shaded most of the day. It was a vineyard village, lost its population in the exchange, went quiet for seventy years, and then was found by windsurfers in the 1990s.',
    'The wind is the reason. The meltem blows from the north through the summer, reliably, across a bay that is shallow, flat and waist deep for several hundred metres, which is close to ideal for learning. There are a dozen schools and the bay hosts international events. The water is also warmer than most of the Aegean because of the shallows.',
    'The village itself has become expensive and is now a weekend destination for Istanbul, with boutique hotels in the stone houses and a market street of design shops. The old windmills on the ridge above are the postcard. What has survived the transformation better than expected is the food: the peninsula grows its own artichokes, herbs and gum mastic, and the restaurants cook from that rather than from a national menu.'
  ],
  see: [
    { n: 'Windsurfing in the bay',
      d: 'Waist-deep flat water for hundreds of metres with a reliable afternoon northerly. A dozen schools on the beach.' },
    { n: 'The stone streets',
      d: 'Kemalpasa and the lanes off it, which are the original village and are best in the early morning before the shops open.' },
    { n: 'The windmills',
      d: 'On the ridge above the village, restored, and the thing everybody photographs at sunset.' },
    { n: 'The Saturday market',
      d: 'Produce from the peninsula, including the artichokes and the wild herbs that the local cooking is built on.' },
    { n: 'Cesme and the castle',
      d: 'Twenty minutes west, with a Genoese fortress and the ferry to Chios, which is an hour away.' },
    { n: 'Ildir',
      d: 'Ancient Erythrae on the north coast, a half-excavated Ionian city above a fishing village, and quiet.' }
  ],
  when: 'May, June, September and October. July and August are full and expensive. The wind is most reliable from June to September.',
  stay: 'Three nights.',
  move: 'Eighty kilometres from Izmir airport on a motorway. A car is useful for the peninsula beaches.',
  eat: 'Aegean greens, the local artichoke dishes and sakizli muhallebi, a mastic pudding. Asma Yaprigi for mezes, booked ahead.'
},

'ALY-alanya': {
  intro: [
    'Alanya is a resort city of about a hundred and fifty thousand on a rock promontory sticking out into the Mediterranean, and it has two long beaches, one on each side. It has been a package destination since the 1980s, principally for Germans, Scandinavians and Russians, and a significant number of them have bought apartments, which gives the city an odd permanent-expatriate character.',
    'Underneath that it is a serious historical site. The Seljuks took it in 1221 and made it their naval base, and what they built is substantially intact: six and a half kilometres of wall round the promontory with a hundred and forty towers, the octagonal Red Tower on the harbour, and a dockyard with five vaulted bays cut into the rock at sea level, which is the only surviving Seljuk shipyard.',
    'The caves are the other draw. Damlatas, at the western end of the main beach, is a stalactite cave with high humidity and carbon dioxide that was used as an asthma treatment, and there are several sea caves round the headland reached only by boat. The castle rock is high enough that the view from the top takes in both bays and the Taurus mountains behind.'
  ],
  see: [
    { n: 'The castle walls',
      d: 'Six and a half kilometres of Seljuk wall round the promontory. A road goes up; the walk down through the village is better.' },
    { n: 'The Seljuk dockyard',
      d: 'Five vaulted bays cut into the rock at the waterline, 1228, and the only surviving Seljuk shipyard anywhere.' },
    { n: 'The Red Tower',
      d: 'An octagonal brick keep of 1226 guarding the harbour, climbable, with a roof terrace.' },
    { n: 'Damlatas cave',
      d: 'Stalactites at the end of the main beach, long used as an asthma treatment because of the humidity and the air.' },
    { n: 'The sea caves by boat',
      d: 'Pirates’ Cave, the Lovers’ Cave and the Phosphorus Cave, round the headland, on a standard two-hour trip.' },
    { n: 'Sapadere canyon',
      d: 'Forty kilometres inland, a walkway through a narrow gorge with pools you can swim in. Cold water and welcome in August.' }
  ],
  when: 'April to June and September to November. The sea here is the warmest in Turkey and swimmable into November.',
  stay: 'Three nights.',
  move: 'Gazipasa airport is forty kilometres east, Antalya a hundred and twenty west. The city is strung along the coast so a car or the local buses.',
  eat: 'Fish on the harbour under the Red Tower. The citrus here is the best in the country and the juice stands are worth using.'
},

'ALY-alanya-castle': {
  intro: [
    'The castle at Alanya is a Seljuk fortress of 1226 built by Alaeddin Keykubad after he took the town, and it encloses the whole promontory: six and a half kilometres of curtain wall with a hundred and forty towers and four hundred cisterns, stepped up a rock two hundred and fifty metres above the sea.',
    'It was built as a naval base and winter capital, which is why the dockyard at the bottom and the citadel at the top are part of one scheme. Inside the walls, as well as the military works, there was a town: a mosque, a bedesten, a Byzantine church of St George, and a village of houses that is still partly inhabited, with people growing vegetables and selling silk scarves on the lanes.',
    'The part everyone goes to is the Ehmedek citadel at the summit and the platform on the cliff edge, from which condemned prisoners were supposedly thrown, and where visitors now try to throw a stone into the sea, which the drop makes harder than it looks. The walk down through the inhabited village to the harbour takes about an hour and is much better than taking the road both ways.'
  ],
  see: [
    { n: 'The Ehmedek citadel',
      d: 'The inner keep at the summit, with the cisterns, and the best of the Seljuk masonry.' },
    { n: 'The cliff platform',
      d: 'Two hundred and fifty metres above the water, with both bays and the Taurus range in one view.' },
    { n: 'The Byzantine church of St George',
      d: 'Eleventh century, inside the walls, roofless and quiet, with the village around it.' },
    { n: 'The inhabited village',
      d: 'People still live inside the castle. The lanes have gardens, hens and scarf sellers rather than gift shops.' },
    { n: 'The walk down',
      d: 'An hour from the top to the harbour through the village and out through the lower gate. Do not take the road twice.' },
    { n: 'Suleymaniye mosque',
      d: 'The 1231 mosque inside the walls, rebuilt in the sixteenth century, and still in use.' }
  ],
  when: 'April to June and September to November. The climb is exposed and the stone holds heat in summer.',
  stay: 'Three hours.',
  move: 'A bus or taxi up to the top gate, then walk down. Cobbles and steep lanes, so proper shoes.',
  eat: 'A tea at the top terrace, then lunch at the harbour when you get down.'
},

'ANK-anitkabir': {
  intro: [
    'Anitkabir is Atatürk’s mausoleum, finished in 1953 on a hill in the middle of Ankara, and it is the civic centre of the Turkish republic in a way that is difficult to overstate. School groups, army recruits, visiting heads of state and ordinary families come, and roughly five million people a year pass through it.',
    'The architecture is deliberately austere: a competition-winning design by Emin Onat and Orhan Arda in a stripped classical manner, with a colonnaded hall of honour at the top of a long flight of steps, approached along a lion road lined with twenty-four Hittite lions. The references are Anatolian rather than Ottoman, which was the point: the republic was locating itself in a four-thousand-year history rather than in the empire it replaced.',
    'The museum underneath is more substantial than most visitors expect. It covers the First World War, the war of independence and the reforms in considerable detail, with dioramas of Sakarya and Dumlupinar, Atatürk’s library and personal effects, and the car he used. The ceremonial guard changes on the hour and is worth timing for.'
  ],
  see: [
    { n: 'The hall of honour',
      d: 'A forty-tonne marble sarcophagus above the actual grave, which is in a chamber below. Silence is observed.' },
    { n: 'The Lion Road',
      d: 'Two hundred and sixty metres lined with twenty-four Hittite lions, which is the approach the design intends.' },
    { n: 'The ceremonial square',
      d: 'Fifteen thousand square metres of paving, with the reliefs and the inscription of the Address to Youth.' },
    { n: 'The museum',
      d: 'Below the plaza. The independence war, the reforms, and his own rooms and belongings reassembled.' },
    { n: 'The changing of the guard',
      d: 'On the hour, slow, and done with a precision that the crowd watches in silence.' },
    { n: 'The view over Ankara',
      d: 'From the colonnade, across the whole city, which is also a lesson in how fast the capital was built.' }
  ],
  when: 'Any month. Free. 10 November, the anniversary of his death, has a national silence at five past nine and enormous queues.',
  stay: 'Two and a half hours with the museum.',
  move: 'Anitkabir metro station, then a ten-minute walk up. Dress is expected to be reasonably neat.',
  eat: 'Into Kizilay or up to the citadel in Ulus afterwards, where the restaurants in the walls do Ankara tava.'
},

'ANK-ankara': {
  intro: [
    'Ankara was a provincial town of about twenty thousand when Atatürk made it the capital in 1923, chosen precisely because it was not Istanbul: inland, defensible, and unconnected to the Ottoman court. It is now five and a half million people and it is a planned twentieth-century city, which is why visitors who come expecting Istanbul are disappointed and why the ones who come expecting a capital are not.',
    'The old town is the part that surprises people. The citadel on the hill is Byzantine and Seljuk, with Roman spolia built into the walls, and the lanes inside it still have timber houses, workshops and a copper bazaar. Below it sits the Museum of Anatolian Civilisations in a fifteenth-century caravanserai, which is the best museum in the country outside Istanbul.',
    'The rest of the city is the republic’s architecture: the first parliament buildings, the Kocatepe mosque, and the long axis of Ataturk Boulevard running from Ulus to Kizilay and on to the embassies in Cankaya. Anitkabir is on a hill in the middle of it. Two days is enough and both of them will be better than expected.'
  ],
  see: [
    { n: 'The Museum of Anatolian Civilisations',
      d: 'Hittite, Phrygian, Urartian and Catalhoyuk material in a Mahmut Pasa bazaar. The reason most people stop here.' },
    { n: 'The citadel',
      d: 'Byzantine and Seljuk walls with Roman blocks reused in them, and a lived-in village of timber houses inside.' },
    { n: 'Anitkabir',
      d: 'Atatürk’s mausoleum and the museum under it, which covers the founding of the republic properly.' },
    { n: 'The Temple of Augustus and the Roman baths',
      d: 'In Ulus, with the inscription of the Res Gestae, the fullest surviving text of Augustus’s own account of his reign.' },
    { n: 'Hamamonu',
      d: 'A restored Ottoman quarter of timber houses, now cafes, which is where the city goes at the weekend.' },
    { n: 'The copper bazaar',
      d: 'Below the citadel gate, still beating and tinning copper, with the same families doing it.' }
  ],
  when: 'April to June and September to October. The plateau is at nine hundred metres, cold and smoggy in winter, dry and hot in July.',
  stay: 'Two nights.',
  move: 'High-speed rail to Istanbul in four and a half hours and Konya in two. A metro, and the old town is a steep walk from Ulus.',
  eat: 'Ankara tava, lamb with rice baked in a tray, at one of the citadel restaurants, and simit from a street cart which is said to be better here than anywhere.'
},

'ALY-antakya': {
  intro: [
    'Antakya is ancient Antioch, which was the third city of the Roman empire with half a million people, the place where the followers of Jesus were first called Christians, and one of the great cities of the eastern Mediterranean for a thousand years. Earthquakes, which the city sits directly on a fault for, have repeatedly destroyed it, and the February 2023 earthquake destroyed much of the old town again.',
    'That has to shape any visit now. A great deal of the historic fabric, including the bazaar quarter, the Habib-i Neccar mosque and a number of churches and synagogues, was lost or badly damaged, and reconstruction is a long project. Visitors are welcome and the local economy needs them, but this is a city in the middle of being rebuilt and it should be approached in that spirit.',
    'What survives and is open is substantial. The Hatay Archaeology Museum holds one of the two or three best Roman mosaic collections in the world, lifted from the villas of Daphne, the suburb where wealthy Antiochenes had their summer houses. The Church of St Peter, a cave on the hillside claimed as the earliest Christian congregation site, and the Titus tunnel, a Roman flood-diversion channel cut by hand through a mountain, are both outside the worst-hit area.'
  ],
  see: [
    { n: 'The Hatay Archaeology Museum',
      d: 'Roman mosaics from the Daphne villas, in quantity and quality matched almost nowhere else.' },
    { n: 'The Church of St Peter',
      d: 'A cave church on Mount Staurin, claimed as the first Christian meeting place, with an escape tunnel at the back.' },
    { n: 'The Titus tunnel',
      d: 'At Seleucia, a flood channel one and a third kilometres long cut through rock by hand in the first century.' },
    { n: 'The rock tombs at Besikli',
      d: 'Above the tunnel, cut into the cliff, and reached by the same path.' },
    { n: 'The food',
      d: 'Antakya is Turkey’s most Arab-influenced kitchen, and this is the real reason to come. Kunefe, muhammara, oruk.' },
    { n: 'The reconstruction',
      d: 'Being honest about what the 2023 earthquake did here is part of understanding the city. Ask locally what is open.' }
  ],
  when: 'March to May and October to November. Summers are humid and hot. Check current conditions before travelling.',
  stay: 'Two nights.',
  move: 'Hatay airport. Services are still recovering from the earthquake, so confirm hotels and opening hours directly.',
  eat: 'Kunefe, shredded pastry over stringy cheese, which is Antakya’s own and is made in front of you. Plus the full Hatay meze table.'
},

'ANT-antalya-museum': {
  intro: [
    'The Antalya Museum is the best provincial archaeology museum in Turkey and the reason is Perge. The city, eighteen kilometres east, had an unusually rich set of Roman sculpture in its baths and theatre, it was excavated systematically from the 1940s, and the finds stayed here rather than going to Istanbul.',
    'The Hall of the Gods is the room that justifies the trip: a line of over-life-size second-century marble statues of Zeus, Aphrodite, Artemis, Athena and the rest, nearly all from Perge, in a quality of carving that holds up against anything in Italy. The Dancing Woman, in dark and white marble, is the single best piece.',
    'There is more than Rome. The prehistoric gallery has material from Karain cave, occupied for a quarter of a million years, and a Bronze Age section with finds from the Elmali tumuli. The sarcophagus hall includes the Herakles sarcophagus, which was smuggled out in pieces in the 1960s and recovered from an American museum in 2011, and the Byzantine rooms hold relics attributed to St Nicholas from Demre.'
  ],
  see: [
    { n: 'The Hall of the Gods',
      d: 'Over-life-size second-century marbles from Perge in a single long room. The best sculpture gallery in the country.' },
    { n: 'The Dancing Woman',
      d: 'Dark and white marble combined in one figure, with the drapery in motion. From Perge, and the museum’s own icon.' },
    { n: 'The Herakles sarcophagus',
      d: 'Smuggled out in pieces, recovered in 2011, and now reassembled with the story of the recovery told alongside.' },
    { n: 'The Karain cave material',
      d: 'From a cave occupied for about two hundred and fifty thousand years, thirty kilometres away.' },
    { n: 'The emperors gallery',
      d: 'Portrait heads of most of the second-century emperors, which is a rare thing to see as a set.' },
    { n: 'The St Nicholas relics',
      d: 'Bones and a reliquary attributed to the bishop of Myra, from Demre down the coast.' }
  ],
  when: 'Any month. Closed Mondays. Indoors and air conditioned, which makes it the right thing to do at two in the afternoon in July.',
  stay: 'Two hours.',
  move: 'On the Konyaalti tram line, five kilometres west of Kaleici, and the tram runs along the cliff.',
  eat: 'The museum cafe has the sea view. Otherwise take the tram back to Kaleici.'
},

'ANT-aspendos': {
  intro: [
    'The theatre at Aspendos is the most complete Roman theatre in the Mediterranean, built around AD 160 by the architect Zenon, paid for by two brothers from the city, and it has its stage building standing to full height with the upper storey still in place. That is the thing that makes it different: almost everywhere else the stage wall has fallen and you are looking at seats facing a field.',
    'It held between seven and eight thousand and the acoustics still work, which is easy to test and which everybody does. It survived because the Seljuks used it as a caravanserai and then as a palace, which meant it was maintained rather than quarried, and they left their own brickwork and a zigzag painted decoration on part of it.',
    'The rest of the city, which almost nobody walks up to, is on the hill behind: an agora, a basilica, a nymphaeum and an aqueduct running across the plain with two pressure towers, which is a piece of Roman hydraulic engineering worth the climb. Opera and ballet are staged in the theatre in late summer, which is the best possible use of it.'
  ],
  see: [
    { n: 'The stage building',
      d: 'Standing to full height with both storeys, which is why this theatre is the one archaeologists use as the reference.' },
    { n: 'The acoustics',
      d: 'Stand on the stage and speak normally. Someone on the top row will hear it. Everybody tries this and it works.' },
    { n: 'The Seljuk brickwork',
      d: 'Thirteenth-century repairs and painted zigzag decoration on the stage wall, from when it was a palace.' },
    { n: 'The aqueduct',
      d: 'Fifteen kilometres of channel with two pressure towers standing on the plain, visible from the theatre.' },
    { n: 'The upper city',
      d: 'Agora, basilica and nymphaeum on the hill behind. A twenty-minute climb and usually nobody else up there.' },
    { n: 'An opera in the theatre',
      d: 'The Aspendos festival runs through late summer, and a performance here is better than the daytime visit.' }
  ],
  when: 'April to June and October. Early or late in the day; the bowl holds heat and there is no shade in it.',
  stay: 'An hour and a half, two and a half with the upper city.',
  move: 'Forty-five kilometres east of Antalya, just off the main road. Combine with Perge and Side in one day.',
  eat: 'Serik on the main road has lokantas. Or combine with Side and eat on the water there.'
},

'IST-balat': {
  intro: [
    'Balat and Fener are two adjoining quarters on the Golden Horn that were the Jewish and Greek districts of Ottoman Istanbul, and they are the part of the city where you can still see nineteenth-century domestic fabric that has not been either demolished or restored into something else. Painted timber houses, iron balconies, steep stepped lanes, and a good deal of it in poor repair.',
    'The buildings tell you who lived there. The Ecumenical Patriarchate of Constantinople is in Fener and is still the seat of the senior bishop of the Orthodox church, with a congregation now numbering in the low thousands. The Phanar Greek Orthodox College, a red brick fortress of a school on the hill, was built in 1881 for a community that has almost gone. The Ahrida and Yanbol synagogues in Balat are fifteenth century in foundation and still in occasional use. The Bulgarian church of St Stephen is made entirely of cast iron, prefabricated in Vienna in 1898 and shipped down the Danube.',
    'It has become a weekend destination, with cafes on the painted-house streets and a steady stream of people photographing them, and there is an ongoing argument about what that is doing to the residents. The further streets are still entirely ordinary and are the better part of a walk.'
  ],
  see: [
    { n: 'St Stephen of the Bulgars',
      d: 'A complete church of cast iron, prefabricated in Vienna in 1898, bolted together on the shore of the Golden Horn.' },
    { n: 'The Ecumenical Patriarchate',
      d: 'In Fener, the seat of the Orthodox church. Small, modest, and historically out of all proportion to its size.' },
    { n: 'The Phanar Greek College',
      d: 'An 1881 red brick school on the hill, enormous, and the landmark of the whole district.' },
    { n: 'Ahrida Synagogue',
      d: 'Fifteenth century in origin, with a bimah shaped like a ship’s prow. Visits need arranging in advance.' },
    { n: 'The painted houses on Kiremit and Merdivenli Yokus',
      d: 'The streets everyone photographs, and worth going a few blocks further to the ones nobody does.' },
    { n: 'The Kariye Mosque',
      d: 'The Chora Church, with the best Byzantine mosaics anywhere, twenty minutes uphill from Fener.' }
  ],
  when: 'Any month. Weekdays, because the weekend cafe traffic is heavy.',
  stay: 'Three hours on foot.',
  move: 'The T5 tram along the Golden Horn, or a ferry to Ayvansaray. Steep lanes and uneven cobbles.',
  eat: 'Forno for pide, or one of the Balat cafes for breakfast. Then walk up to Asitane by the Chora for Ottoman palace cooking.'
},

'SNL-balikligol': {
  intro: [
    'Balikligol is a pair of spring-fed pools in the middle of Sanliurfa, surrounded by Ottoman mosques and colonnades, and the carp in them are sacred and enormous. The tradition holds that this is where Abraham was thrown onto a fire by Nimrod, that God turned the fire to water and the burning logs to fish, and that anyone who eats one of the fish will go blind.',
    'Whether or not you take the story, the result is a courtyard in the centre of a city of two million where several thousand very fat carp mill about being fed pellets by children, with people praying in the mosques either side. It is free, open all day and into the evening, and it is where the whole city comes.',
    'The cave where Abraham is said to have been born is at the southern end of the complex, with separate entrances for men and women, and it is a working pilgrimage site rather than a monument. Above the pools the citadel hill has two Corinthian columns on it, called the throne of Nimrod, and a view over the pools and the old city. The bazaar immediately east is one of the best in Turkey and is almost entirely untouristed.'
  ],
  see: [
    { n: 'The pools and the carp',
      d: 'Free, open late, and full of enormous sacred fish being fed by half the city. Go in the evening.' },
    { n: 'The Cave of Abraham',
      d: 'At the south end, separate entrances by sex, and treated as a shrine rather than a sight.' },
    { n: 'The Rizvaniye and Halil-ur-Rahman mosques',
      d: 'Eighteenth and thirteenth century, either side of the pools, with the colonnade reflected in the water.' },
    { n: 'The citadel',
      d: 'A steep climb or a lift, with the two columns called Nimrod’s throne and the view down over the pools.' },
    { n: 'The bazaar',
      d: 'East of the pools. Felt makers, coppersmiths, a wool market and the Gumruk Han courtyard for tea. Not a tourist bazaar.' },
    { n: 'The Sanliurfa Archaeology Museum',
      d: 'Ten minutes away, with the Gobeklitepe finds and the Urfa Man, the oldest life-size human statue known.' }
  ],
  when: 'March to May and October to November. July and August reach forty-five degrees here and the day runs early and late.',
  stay: 'Two hours, three with the citadel and the bazaar.',
  move: 'In the centre of Sanliurfa, walkable from anywhere in the old city.',
  eat: 'Cig kofte, raw bulgur and pepper kneaded for an hour, which is the city’s own dish, and lamb liver kebab for breakfast.'
},

'BOD-bodrum-castle': {
  intro: [
    'Bodrum Castle was built from 1402 by the Knights of St John, who had moved to Rhodes after losing Acre, and it is the best-preserved Crusader castle in the eastern Mediterranean. They quarried the Mausoleum of Halicarnassus for stone, which is why one of the seven wonders is now distributed through these walls, and some of its green volcanic blocks are identifiable in the masonry.',
    'The castle has towers named for the national groups that built them: the English Tower, the French, the German and the Italian, each with its own coats of arms carved on the walls. It fell to Suleyman in 1523 without a fight, as part of the surrender of Rhodes, and the Ottomans added a mosque and a hammam.',
    'It now holds the Museum of Underwater Archaeology, which is the best of its kind anywhere and the real reason to come. The Uluburun wreck of about 1300 BC is the centrepiece: a ship that went down off the Lycian coast carrying ten tonnes of copper, a tonne of tin, Canaanite jars, ivory, ebony, glass ingots and a gold scarab with Nefertiti’s name on it, which together changed what was understood about Bronze Age trade. There is also a Carian princess found intact in 1989 with her jewellery and a facial reconstruction.'
  ],
  see: [
    { n: 'The Uluburun wreck',
      d: 'A Bronze Age ship with its whole cargo, reconstructed at full size. The single most important wreck ever excavated.' },
    { n: 'The Carian Princess',
      d: 'A fourth-century BC burial found intact, with her gold jewellery and a reconstruction of her face.' },
    { n: 'The Glass Wreck hall',
      d: 'An eleventh-century ship carrying three tonnes of broken glass for recycling, which is a rare kind of evidence.' },
    { n: 'The English Tower',
      d: 'Set up as a knights’ hall with coats of arms, a long table and mead, which is cheerfully overdone.' },
    { n: 'The Mausoleum stone',
      d: 'Green volcanic blocks from the wonder of the ancient world, reused in the curtain walls. Look for them.' },
    { n: 'The ramparts',
      d: 'A full circuit with the harbour, the yachts and the Greek island of Kos on the horizon.' }
  ],
  when: 'Any month. Closed Mondays. Allow two and a half hours; the museum is spread through the whole castle.',
  stay: 'Two and a half hours.',
  move: 'On the harbour in the middle of Bodrum town, a five-minute walk from anywhere in the centre.',
  eat: 'The fish restaurants on the eastern harbour, or walk into the back streets for a meyhane.'
},

'KON-catalhoyuk': {
  intro: [
    'Catalhoyuk is a Neolithic settlement occupied from about 7400 to 6000 BC, on the Konya plain, and it is one of the largest and best-studied early farming sites in the world. At its peak maybe eight thousand people lived there, which makes it one of the earliest places that can reasonably be called a town.',
    'The houses are the thing. They were packed against each other with no streets at all, so people moved across the roofs and came down into their homes through a hole in the ceiling. Each house had plastered walls, a hearth, platforms for sleeping, and the dead buried under the floor, sometimes with the skulls removed, replastered and kept. Houses were deliberately demolished and rebuilt on the same footprint, generation after generation, which is how the mound got twenty-one metres high.',
    'What is on site is modest: two excavation shelters over the north and south areas, a reconstructed house, and a small visitor centre. The famous wall paintings, the bull heads mounted in the walls and the seated figure of a woman between two leopards all went to the Museum of Anatolian Civilisations in Ankara. That means the honest advice is to see Ankara and then come here for the shape of the place, which is still worth doing.'
  ],
  see: [
    { n: 'The south shelter',
      d: 'The deepest excavation, with twelve successive building levels cut through, which shows the rebuilding habit.' },
    { n: 'The north shelter',
      d: 'Houses exposed in plan with their hearths, platforms and burial pits, which is where the layout becomes obvious.' },
    { n: 'The reconstructed house',
      d: 'Built with the original methods, entered by a ladder through the roof, which is the only way to understand it.' },
    { n: 'The absence of streets',
      d: 'Walk the shelters and notice there are none. The whole social organisation follows from that.' },
    { n: 'The visitor centre',
      d: 'Small, with casts of the finds and an honest account of what is here and what is in Ankara.' },
    { n: 'The Museum of Anatolian Civilisations',
      d: 'In Ankara, where the paintings, the leopard goddess and the bull installations actually are.' }
  ],
  when: 'April to June and September to October. The plain is at a thousand metres, baking in July and bleak in winter.',
  stay: 'An hour and a half.',
  move: 'Forty kilometres southeast of Konya, near Cumra. A car or a taxi; there is no useful public transport.',
  eat: 'Nothing at the site. Back in Konya for etli ekmek, or Cumra for a lokanta lunch.'
},

'ANT-fethiye': {
  intro: [
    'Fethiye is a town of about eighty thousand at the eastern end of the Gulf of Fethiye, and it is the practical base for this stretch of the coast rather than a destination in itself. The old town was flattened by earthquakes in 1856 and 1957, which is why the architecture is modern, and ancient Telmessos survives mainly as rock tombs cut into the cliff directly above the shops.',
    'The Tomb of Amyntas is the big one: a Lycian tomb of about 350 BC carved as the facade of an Ionic temple, with columns, a pediment and a door, cut into the rock face a hundred steps above the town. It is lit at night and is the thing you see from everywhere in Fethiye.',
    'What the town is actually for is the water. The twelve islands in the gulf are the standard day boat trip, the Olu Deniz lagoon and the Babadag paragliding are twenty minutes away, and gulet charters leave from here down the coast to Olympos. The Tuesday market is one of the largest on the coast and the fish market in the middle of town, where you buy fish at a stall and hand it to a surrounding restaurant to cook, is the best thing to do in the evening.'
  ],
  see: [
    { n: 'The Tomb of Amyntas',
      d: 'A Lycian rock tomb of about 350 BC carved as a temple facade, a hundred steps above the town, and lit at night.' },
    { n: 'The fish market',
      d: 'Buy the fish at a stall, carry it to one of the restaurants around the edge, and they cook it for a small fee.' },
    { n: 'The twelve islands boat trip',
      d: 'A full day round the gulf with swimming stops. Pick a smaller boat; the big ones carry a hundred people.' },
    { n: 'Kayakoy',
      d: 'An abandoned Greek village of five hundred houses eight kilometres away, emptied in 1923 and never reoccupied.' },
    { n: 'The Tuesday market',
      d: 'Produce, cheese, textiles, and the point at which the town is doing something for itself rather than for visitors.' },
    { n: 'Saklikent gorge',
      d: 'Fifty kilometres east, a slot canyon you wade up through freezing water, which is excellent in August.' }
  ],
  when: 'May, June, September and October. The sea is warmest in September.',
  stay: 'Two nights, or longer if you are using it as a base.',
  move: 'Dalaman airport, fifty minutes. Dolmus buses to Oludeniz, Kayakoy and Calis run constantly.',
  eat: 'The fish market, which is the whole evening. Or Kayakoy, where several places do a set meal in the old village.'
},

'SNL-gaziantep': {
  intro: [
    'Gaziantep is a city of two million in the southeast, forty-five kilometres from the Syrian border, and it is the food capital of Turkey by common consent including that of most Turkish cooks. It has UNESCO status for gastronomy and it takes that seriously: there are streets of baklava shops, a dedicated copper market for the pans, and an argument about who makes the best of each dish that has been running for generations.',
    'Baklava is the signature and the local version is specific: made with Antep pistachios from the surrounding fields, which are smaller, greener and more intensely flavoured than Iranian ones, layered in forty or more sheets with clarified butter, and cut into particular shapes with names. Imam Cagdas and Koçak are the two most argued-about shops.',
    'There is more than the food. The Zeugma Mosaic Museum is the largest mosaic museum in the world. The citadel, Hellenistic in origin and rebuilt by Justinian, was damaged in the 2023 earthquake and parts are closed. The old town of courtyard houses in black basalt and pale limestone, the copper bazaar and the Bakircilar market are all working rather than preserved. The city took serious earthquake damage in February 2023 and is rebuilding.'
  ],
  see: [
    { n: 'The Zeugma Mosaic Museum',
      d: 'Roman mosaics rescued from the Euphrates ahead of a dam, including the Gypsy Girl. The largest collection anywhere.' },
    { n: 'Baklava at Imam Cagdas',
      d: 'Made with local Antep pistachio in forty-odd layers. Order by weight, eat it standing up, and then try Kocak and compare.' },
    { n: 'Beyran for breakfast',
      d: 'A searingly hot lamb and rice soup with garlic, eaten from about six in the morning. Metanet Lokantasi.' },
    { n: 'The copper bazaar',
      d: 'Still beating and tinning pans, including the specific shapes the local dishes need.' },
    { n: 'The Hamam Museum and the old houses',
      d: 'Courtyard houses in black basalt with iwans, several open, giving the domestic architecture of the region.' },
    { n: 'Rumkale and Halfeti',
      d: 'An hour north, a fortress on a promontory in the Euphrates reservoir, reached by boat, with a half-drowned village.' }
  ],
  when: 'March to May and October to November. July and August pass forty degrees. Check current conditions after the 2023 earthquake.',
  stay: 'Two nights, and come hungry.',
  move: 'Gaziantep airport with domestic flights. Taxis are cheap; the food places are scattered.',
  eat: 'In order: beyran for breakfast, lahmacun or ali nazik for lunch, yuvalama or alinazik for dinner, baklava between all of them.'
},

'IST-istiklal': {
  intro: [
    'Istiklal Caddesi is a pedestrian street a kilometre and a half long running from Taksim Square down to the Tunel funicular, and it was the Grande Rue de Pera, the main street of the European quarter, lined with embassies, department stores, patisseries and apartment blocks for the Levantine merchant class.',
    'The embassies are still there as consulates, which is why several of the buildings are far grander than a shopping street would explain: the Russian, Dutch, Swedish and British all have compounds opening off it. The nineteenth-century arcades cut through the blocks, the Cite de Pera of 1876 now the Cicek Pasaji, and the Hazzopulo and Avrupa passages are the thing to look for because they are easy to walk past.',
    'The street itself has been losing character to chain retail for twenty years and the honest advice is to treat it as a spine rather than a destination. The side streets on both sides, particularly towards Asmalimescit and the fish restaurants of Nevizade, are where the city actually spends its evenings. The antique tram that runs the length of it is a tourist ride and locals walk.'
  ],
  see: [
    { n: 'Cicek Pasaji',
      d: 'An 1876 arcade, originally the Cite de Pera, now a row of restaurants under a glass roof with caryatids outside.' },
    { n: 'The Hazzopulo Passage',
      d: 'A cut-through to a courtyard of tea tables and secondhand bookshops. Easily missed and the better arcade.' },
    { n: 'St Antoine',
      d: 'A 1912 neo-Gothic Catholic basilica set back in a courtyard off the street, and the largest in the city.' },
    { n: 'The Galata Mevlevi Lodge',
      d: 'At the bottom by Tunel. A working dervish hall with Sunday sema and a small museum.' },
    { n: 'Nevizade and Asmalimescit',
      d: 'The meyhane streets either side, for raki, mezes and fish, which is what the district is for.' },
    { n: 'The Tunel funicular',
      d: 'An 1875 underground railway, second oldest in the world, which saves you the hill down to Karakoy.' }
  ],
  when: 'Any month. Evenings. It is one of the few parts of the city that works in February.',
  stay: 'An afternoon into an evening.',
  move: 'Taksim or Sishane metro at the top, Tunel at the bottom. Walk downhill.',
  eat: 'A meyhane dinner at Asmalimescit, starting around nine, which is the correct way to spend a night in this district.'
},

'BUR-iznik': {
  intro: [
    'Iznik was Nicaea, where the first ecumenical council met in 325 and produced the creed, and where a second council met in 787 and settled the iconoclast controversy. It was briefly the capital of the Byzantine empire in exile after the Fourth Crusade. Five kilometres of Roman and Byzantine walls still ring the town, which is now a quiet place of about twenty thousand on a lake.',
    'The other reason it matters is the tiles. From the late fifteenth century to the early seventeenth, Iznik made the ceramics that line the great Ottoman mosques, and the kilns here developed a sequence of palettes: blue and white at first, then turquoise, then the famous coral red that was difficult to fire and that nobody has reliably reproduced since. The industry collapsed when the court stopped ordering, and the town spent three centuries making nothing.',
    'It has restarted, with workshops using the original quartz-body recipe rather than clay, and the Iznik Foundation and several independent potters are open to visitors. The excavated kiln site, the Green Mosque of 1378 with its tiled minaret, the Haghia Sophia church where the second council sat, and the lakeside, where a submerged basilica was found in 2014 and is visible from the air, are all within a short walk.'
  ],
  see: [
    { n: 'The Haghia Sophia',
      d: 'The church where the second council of 787 met, later a mosque, with mosaic floor and fresco fragments.' },
    { n: 'The Green Mosque',
      d: '1378, with a minaret in green and turquoise glazed brick, which is the earliest Ottoman tilework in situ.' },
    { n: 'A working tile studio',
      d: 'Several potters use the original quartz body. Watching the underglaze painting is the point of coming.' },
    { n: 'The city walls',
      d: 'Five kilometres of Roman and Byzantine wall with four gates, the Istanbul Gate being the most complete.' },
    { n: 'The submerged basilica',
      d: 'A fourth-century church twenty metres out in the lake, found in 2014, visible from the shore in still water.' },
    { n: 'The Iznik Museum',
      d: 'In the 1388 Nilufer Hatun soup kitchen, with the tile sequence laid out chronologically.' }
  ],
  when: 'April to June and September to October. Olive harvest in November, and the lake is cold and grey in winter.',
  stay: 'One night, or a long day from Bursa.',
  move: 'Ninety minutes from Bursa, two and a half hours from Istanbul via the Osmangazi bridge. The town is small and flat.',
  eat: 'Lake fish, and the olives, which are the other thing Iznik is known for in Turkey. Several places on the lakeshore.'
},

'ANT-kaleici': {
  intro: [
    'Kaleici is the walled old town of Antalya, a few hundred metres across, on a travertine cliff thirty metres above the Roman harbour. The street plan is Roman, the walls are Hellenistic at the base and Byzantine and Seljuk above, and the houses are nineteenth-century Ottoman: timber frame, projecting upper floors, courtyards with orange and pomegranate trees.',
    'It very nearly went. By the 1970s it was derelict and slated for demolition, and a preservation order in 1979 saved it, after which the houses were restored, mostly as small hotels and restaurants. That means it is a tourist quarter, with the usual carpet shops and touts on the main lanes, but it is also genuinely intact and the side streets are quiet.',
    'The two things to see are Hadrian’s Gate at the northern edge, a triple marble arch built for the emperor’s visit in AD 130 and preserved because it was bricked up into the city wall, and the Yivliminare, a fluted brick minaret of 1230 that is the city’s symbol, standing beside a mosque built inside a Byzantine church. The harbour at the bottom of the cliff is reached by a ramp and is where the boats leave from.'
  ],
  see: [
    { n: 'Hadrian’s Gate',
      d: 'AD 130, triple marble arch, preserved because it was walled up for centuries. Walk through it rather than past it.' },
    { n: 'The Yivliminare',
      d: 'A fluted brick Seljuk minaret of 1230, with the mosque beside it built into a Byzantine church shell.' },
    { n: 'The Roman harbour',
      d: 'At the foot of the cliff, reached by a ramp, with boats out to the Duden falls and round the bay.' },
    { n: 'Hidirlik Tower',
      d: 'A second-century Roman tower at the southern corner of the walls, probably a tomb, with the park and the sea beside it.' },
    { n: 'The Kesik Minare',
      d: 'A truncated minaret on a building that was a Roman temple, then a church, then a mosque, and burned in 1896.' },
    { n: 'The back lanes',
      d: 'Go two streets off the main route and the carpet sellers stop and it becomes a residential quarter again.' }
  ],
  when: 'April to June and September to November. The cliff catches a breeze that the beaches do not.',
  stay: 'Two nights, staying inside the walls.',
  move: 'The tram stops at Kalekapisi at the top of Kaleici. Inside, nothing takes more than ten minutes on foot.',
  eat: 'Piyaz, the Antalyan white bean salad with tahini, and hibes. Several of the restored courtyards do a good version.'
},

'KON-konya': {
  intro: [
    'Konya is a city of two and a quarter million on the Anatolian plateau at a thousand metres, and it is the religious and conservative heart of the country, which has a specific cause: Rumi lived and died here, the Mevlevi order was founded here by his son, and the tomb is the most visited pilgrimage site in Turkey.',
    'Before that it was Iconium under Rome and then the capital of the Seljuk Sultanate of Rum in the twelfth and thirteenth centuries, which was a brilliant period for architecture. The Ince Minare and Karatay madrasas are the best surviving Seljuk buildings anywhere, with carved stone portals and, in the Karatay, a dome of tilework laid out as a star map. The Alaeddin mosque sits on the citadel mound in the middle of the city with the sultans’ tombs beside it.',
    'The city is dry in the sense that alcohol is hard to find and the atmosphere is observant, and visitors should dress accordingly, particularly at the Mevlana. It is also the centre of Turkish wheat farming, which gives it the best bread in the country and its own kebab. The high-speed line from Ankara takes two hours, which makes it an easy addition to any itinerary.'
  ],
  see: [
    { n: 'The Mevlana Museum',
      d: 'Rumi’s tomb under the green fluted dome, the dervish lodge, and the manuscripts. The reason most people come.' },
    { n: 'The Karatay Madrasa',
      d: '1251, with a dome of tilework laid out as a star map over a reflecting pool. The best Seljuk interior in Turkey.' },
    { n: 'The Ince Minare Madrasa',
      d: '1264, with a carved stone portal of extraordinary density, now holding the Seljuk stone and wood collection.' },
    { n: 'The Alaeddin Mosque',
      d: 'On the citadel mound, twelfth century, with the tombs of eight Seljuk sultans in a brick kiosk beside it.' },
    { n: 'A sema performance',
      d: 'Saturday evenings at the cultural centre, free, and performed as worship rather than as entertainment.' },
    { n: 'Catalhoyuk',
      d: 'Forty kilometres southeast, a Neolithic town of eight thousand people occupied from 7400 BC.' }
  ],
  when: 'April to June and September to October. The plateau is cold and snowy in winter. December for the Mevlana festival.',
  stay: 'Two nights.',
  move: 'Two hours from Ankara and four from Istanbul on the high-speed line. A tram runs from the station to the centre.',
  eat: 'Etli ekmek, a long thin lamb flatbread from a wood oven, and tirit. Bread here is a serious matter and worth noticing.'
},

'PAM-salda': {
  intro: [
    'Lake Salda is a crater lake in the inland Aegean hills at about eleven hundred metres, and it is white. The shore is made of hydromagnesite, a magnesium carbonate precipitated by microbial mats in the water, which forms brilliant white beaches and turns the shallows a milky turquoise that goes deep blue further out.',
    'The mineralogy is why NASA takes an interest. The deposits here are the closest known terrestrial analogue to carbonate minerals found in Jezero crater on Mars, which is where the Perseverance rover landed in 2021, and samples from Salda were studied to help interpret what the rover would find.',
    'It became a domestic sensation about five years ago, which has been hard on it. Parking, trampling of the mats and informal camping did measurable damage, and the shore is now managed with restricted zones, designated beaches and a ban on taking the white mud away. Go on a weekday, use the official beach, and do not dig anything up. It is one hundred and eighty metres deep and the water is cold.'
  ],
  see: [
    { n: 'The white shore',
      d: 'Hydromagnesite beaches at the northeast corner, which are the thing you came for. Stay on the permitted sections.' },
    { n: 'The turquoise shallows',
      d: 'The colour comes from the white sediment under clear water, and it changes completely with the light and the wind.' },
    { n: 'Swimming',
      d: 'Cold, clean and a hundred and eighty metres deep in the middle. The managed beach has changing facilities.' },
    { n: 'The Mars connection',
      d: 'Properly signed now. The carbonate here is the best Earth analogue for the Jezero crater deposits.' },
    { n: 'The viewpoint on the Yesilova road',
      d: 'Above the lake on the western side, which gives the whole basin and is where the aerial-looking photographs come from.' },
    { n: 'Sagalassos',
      d: 'An hour east, a Hellenistic and Roman city at fifteen hundred metres with a restored nymphaeum running water again.' }
  ],
  when: 'June to September for swimming. Spring and autumn for the colour without the crowds. Weekdays always.',
  stay: 'Half a day.',
  move: 'A hundred and twenty kilometres southwest of Pamukkale, near Yesilova. A car. Parking is at the managed beach only.',
  eat: 'Yesilova town has simple places. Bring a picnic for the lake, and take the rubbish away with you.'
},

'VAN-ararat': {
  intro: [
    'Mount Ararat is the highest mountain in Turkey at five thousand one hundred and thirty-seven metres, a dormant stratovolcano standing alone on a plain near the Armenian and Iranian borders, with a permanent ice cap and a smaller cone, Little Ararat, beside it. The relief from the plain is about four thousand metres, which is more than Everest shows from base camp.',
    'It is the traditional landing place of Noah’s ark, which has generated more than a century of expeditions, aerial photographs of ambiguous shapes and the occasional outright hoax. The mountain is called Agri Dagi in Turkish and Masis in Armenian, and it is the national symbol of Armenia, which can see it clearly from Yerevan but cannot reach it because the border is closed.',
    'Climbing it is non-technical but serious: a two to four day ascent from the south side, with camps at about thirty-two hundred and forty-two hundred metres, crampons and an ice axe needed for the summit cap, and altitude the main difficulty. It requires a permit obtained in advance through a licensed agency and a guide, and it is in a military sensitive zone, so the paperwork is not optional.'
  ],
  see: [
    { n: 'The view from Dogubayazit',
      d: 'The whole mountain from the plain, four thousand metres of relief in one view, best in the early morning.' },
    { n: 'The summit climb',
      d: 'Two to four days, a permit and a guide, crampons for the ice cap. Altitude rather than technique is the difficulty.' },
    { n: 'Little Ararat',
      d: 'Thirty-nine hundred metres, a separate cone beside the main one, and a shorter alternative objective.' },
    { n: 'The Ishak Pasha Palace',
      d: 'An eighteenth-century Kurdish palace on a ridge at Dogubayazit, with Ararat behind it.' },
    { n: 'The Ark site at Durupinar',
      d: 'A boat-shaped geological formation thirty kilometres south, with a visitor centre, and taken seriously by some.' },
    { n: 'The meteor crater',
      d: 'A thirty-five-metre impact crater near the Iranian border, the second largest in the world that is confirmed.' }
  ],
  when: 'July to September for the climb. The view is available all year and is best on a clear winter morning.',
  stay: 'Four days for a climb, one for the view.',
  move: 'Fly to Van or Agri, then road to Dogubayazit. Climbing permits take several weeks and must go through an agency.',
  eat: 'Dogubayazit is a frontier town with simple kebab places. Van, three hours away, is where the food is.'
},

'IST-ortakoy': {
  intro: [
    'Ortakoy is a small square on the Bosphorus directly under the first bridge, with a mosque standing on a jetty at the water’s edge, and the combination of the mosque, the bridge and the water is one of the most photographed views in Istanbul. The Buyuk Mecidiye mosque was built in 1856 in a Baroque style by the same architect as Dolmabahce, and it is small, bright and sits so close to the water that the reflection is part of it.',
    'The village itself was mixed: there was a Greek church, an Armenian church and a synagogue within a hundred metres of the mosque and all four are still there, which is a reminder of what Bosphorus villages were before the population exchanges. The square behind the jetty is now cafes and a Sunday craft market.',
    'The other thing Ortakoy is known for is kumpir, a baked potato split and filled with as many toppings as you point at, which is sold from a row of stalls and is the local institution. The waterfront walk from here to Besiktas, or up the hill to Ulus park for the view of the bridge from above, are both short and worth doing.'
  ],
  see: [
    { n: 'The Buyuk Mecidiye Mosque',
      d: '1856, on a jetty at the water’s edge, with the bridge directly behind it. Small, bright and open to visitors.' },
    { n: 'The bridge from the waterfront',
      d: 'The 1973 suspension bridge from directly underneath, which gives a sense of scale no photograph does.' },
    { n: 'Kumpir',
      d: 'A baked potato with as many fillings as you want, from the stalls behind the square. An Ortakoy institution.' },
    { n: 'The four places of worship',
      d: 'A mosque, a Greek church, an Armenian church and a synagogue within a hundred metres of each other.' },
    { n: 'The Sunday market',
      d: 'Jewellery, prints and secondhand things in the square, which is when the village is at its busiest and best.' },
    { n: 'Ulus Park',
      d: 'Up the hill, with the bridge and the whole strait from above, and far fewer people than the waterfront.' }
  ],
  when: 'Any month. Evenings, when the bridge is lit and changes colour.',
  stay: 'Two hours.',
  move: 'Buses along the shore road from Kabatas, or walk twenty-five minutes from Besiktas along the water.',
  eat: 'Kumpir and waffles from the stalls, which is what everyone does, or a fish restaurant on the waterfront for something proper.'
},

'ANT-patara': {
  intro: [
    'Patara was the main harbour of Lycia and the place where the Lycian League met, and it has two things that almost no other classical site has: an eighteen-kilometre beach in front of it and a bouleuterion, the league’s assembly building, excavated and re-roofed so you can sit in it. The assembly is the oldest known democratic parliament chamber of its kind and the Lycian League’s constitution was read by Montesquieu and cited in the Federalist Papers.',
    'It was also the birthplace of St Nicholas, who was bishop at Myra down the coast, and a major pilgrimage port. The harbour silted up, as every harbour on this coast did, and the city was abandoned. What that left is a site half buried in sand dunes, with a theatre, a triumphal arch, a lighthouse of AD 64 that is the oldest known in the world and has been re-erected from its own blocks, and a main street with a water channel down the middle.',
    'The beach is a protected loggerhead turtle nesting site, which means it closes at dusk from May to September, there is no building on it at all, and there are no sunbeds for most of its length. That makes it the best beach in Turkey and the one that looks least like a resort. You walk through the ruins to get to it, which is a sequence nowhere else offers.'
  ],
  see: [
    { n: 'The bouleuterion',
      d: 'The Lycian League assembly, excavated and re-roofed, with the seating restored. Sit in it.' },
    { n: 'The lighthouse',
      d: 'AD 64, the oldest known in the world, re-erected from its own blocks on the old harbour mouth.' },
    { n: 'The beach',
      d: 'Eighteen kilometres of sand with nothing built on it, closed at dusk in nesting season, and no sunbeds beyond the entrance.' },
    { n: 'The theatre',
      d: 'Dug out of the sand in the 2010s, with the stage building and most of the seating now clear.' },
    { n: 'The triumphal arch',
      d: 'AD 100, standing at the city entrance, with the Lycian busts on it and the aqueduct running over the top.' },
    { n: 'The main street',
      d: 'Colonnaded, with a water channel down the centre, running from the agora to the harbour.' }
  ],
  when: 'May, June, September and October. The site is in dunes with no shade and the beach is at its best out of August.',
  stay: 'Half a day for both, and you will stay on the beach longer than you planned.',
  move: 'Forty-five minutes west of Kas. One ticket covers the site and the beach, and the road runs through the ruins to the sand.',
  eat: 'Gelemis village at the gate has several small places. Or carry a picnic to the far end of the beach, where there is nobody.'
},

'ANT-perge': {
  intro: [
    'Perge is a Roman city eighteen kilometres east of Antalya and it is the best place on this coast to understand what a Roman provincial town actually looked like, because the street plan survives at full scale: a colonnaded main street three hundred metres long and twenty wide with a water channel running down the centre of it, which was fed from a nymphaeum at the top end and ran the whole length.',
    'The sculpture that came out of it is in the Antalya Museum and is the reason that museum is as good as it is. What remains on site is the architecture, and there is a lot of it: a Hellenistic gate with two round towers, a stadium holding twelve thousand with the vaults underneath used as shops, baths with the heating system exposed, an agora with a circular shrine in the middle and the mosaic floors of the shops around it.',
    'The theatre across the road is a separate structure, held fourteen thousand, and has been closed for restoration for a long period, so check before counting on it. The whole site is flat, open and completely shadeless, which in July is a serious consideration. Early morning is the right time, and it is usually almost empty even in high season because the coach traffic goes to Aspendos.'
  ],
  see: [
    { n: 'The colonnaded street',
      d: 'Three hundred metres with a water channel down the middle, which still fills after rain. The best of its kind.' },
    { n: 'The Hellenistic gate',
      d: 'Two round towers from the third century BC, later converted into a monumental court with statue niches.' },
    { n: 'The stadium',
      d: 'Twelve thousand seats with the vaults beneath converted into shops, several of which have their counters.' },
    { n: 'The baths',
      d: 'With the hypocaust floor supports exposed, so the underfloor heating is legible rather than described.' },
    { n: 'The agora',
      d: 'A square with a circular shrine at the centre and mosaic floors in the surrounding shops.' },
    { n: 'The nymphaeum',
      d: 'At the top of the street under the acropolis hill, which fed the channel and is the key to the whole layout.' }
  ],
  when: 'April to June and October. Go at opening. No shade at all and the marble reflects heat.',
  stay: 'Two hours.',
  move: 'Eighteen kilometres east of Antalya at Aksu. Combine with Aspendos and Side in a single day by car.',
  eat: 'Nothing on site. Aksu has lokantas, or drive on to Side for lunch by the water.'
},

'SNL-sanliurfa': {
  intro: [
    'Sanliurfa is a city of two million near the Syrian border, called Urfa by everybody including the people who live there, and it is one of the oldest continuously inhabited places in the world. It was Edessa, the capital of a small kingdom that was the first state to adopt Christianity, and then a Crusader county, and it has been Arab, Armenian, Kurdish, Syriac and Turkish in layers.',
    'The centre of the city is Balikligol, two pools of sacred carp surrounded by Ottoman mosques, which is where Abraham is said to have been thrown onto a fire. It is a working pilgrimage site and it is also simply where the city spends its evenings. Above it the citadel hill has two Corinthian columns on it and a view across the whole old town.',
    'Urfa is the base for Gobeklitepe, twenty-two kilometres away, and the Archaeology Museum here holds its finds along with the Urfa Man, the oldest life-size human statue known, at about eleven thousand years old. The bazaar is one of the best in Turkey and is genuinely a working market: felt makers, a wool hall, coppersmiths, and the Gumruk Han courtyard where men play dominoes over tea all day.'
  ],
  see: [
    { n: 'Balikligol',
      d: 'The sacred carp pools with the Ottoman mosques around them, free and busiest in the evening.' },
    { n: 'The Sanliurfa Archaeology Museum',
      d: 'The Gobeklitepe finds, a full-scale reconstruction of Enclosure D, and the Urfa Man.' },
    { n: 'The bazaar',
      d: 'Felt, wool, copper and spices, with the Gumruk Han courtyard in the middle for tea. Not a tourist bazaar.' },
    { n: 'The citadel',
      d: 'Up steps or by lift, with the two columns called Nimrod’s throne and the view over the pools and the old city.' },
    { n: 'Gobeklitepe',
      d: 'Twenty-two kilometres away. Eleven and a half thousand years old and the reason most visitors come to Urfa.' },
    { n: 'Harran',
      d: 'Forty-five kilometres south, with beehive mud houses, the ruins of the first Islamic university, and the Syrian plain beyond.' }
  ],
  when: 'March to May and October to November. July and August reach forty-five degrees and the day runs before ten and after six.',
  stay: 'Two nights.',
  move: 'Fly to Sanliurfa. The old city is walkable; Gobeklitepe and Harran need a taxi or a tour.',
  eat: 'Cig kofte, raw bulgur kneaded with pepper for an hour, which is an Urfa dish and is made without meat here. Then lamb liver kebab for breakfast.'
},

'BOD-gokova': {
  intro: [
    'The Gulf of Gokova is a hundred-kilometre inlet between the Bodrum and Datca peninsulas, and it is the best sailing water in Turkey. The reason is a combination of things: it is deep, it is sheltered from the open Aegean swell, the afternoon thermal wind is reliable without being dangerous, and the northern shore is a series of pine-covered bays with no road access, which means the only way to reach them is by boat.',
    'That is what the gulet trade exists for. The wooden boats are built in Bodrum and Marmaris, they sleep eight to sixteen, and a week aboard moving between bays with swimming stops is the standard holiday and is better than it sounds because there is genuinely no other way to see this coast.',
    'The individual anchorages have reputations. Cleopatra Island has a beach of coarse white sand that is geologically out of place and is protected, so you cannot lie on it and the sand is checked on the way out. English Harbour hid a Royal Navy ship under camouflage nets in 1944. Seven Islands is a maze of channels with no settlement. Loryma at the eastern end has a Hellenistic fortress on a headland with nothing else for twenty kilometres.'
  ],
  see: [
    { n: 'A gulet week',
      d: 'Eight to sixteen berths, a crew and a cook, moving between bays. The only sensible way to see the north shore.' },
    { n: 'Cleopatra Island',
      d: 'Protected coarse white sand that does not match any other beach nearby. You may swim, not sunbathe, and sand is checked.' },
    { n: 'English Harbour',
      d: 'A narrow inlet where a Royal Navy vessel hid under nets in 1944, with no road to it even now.' },
    { n: 'Seven Islands',
      d: 'A group of islets forming sheltered channels, with good snorkelling and no building at all.' },
    { n: 'Loryma',
      d: 'A Hellenistic fortress on the headland at the gulf mouth, reachable only from the sea.' },
    { n: 'Akyaka',
      d: 'At the head of the gulf, with a river running into the sea, a kitesurfing beach and Ottoman-revival wooden houses.' }
  ],
  when: 'May, June, September and October. July and August have the strongest afternoon wind and the most boats.',
  stay: 'A week aboard, or three nights at Akyaka with day trips.',
  move: 'Charters leave from Bodrum, Marmaris and Gocek. Dalaman and Bodrum airports both serve the gulf.',
  eat: 'Aboard, because the boat cook provisions in the villages. Ashore at Akyaka for river trout and for the sea bass that the gulf is known for.'
},

'CAP-ihlara': {
  intro: [
    'The Ihlara Valley is a gorge fourteen kilometres long and over a hundred metres deep, cut by the Melendiz river through the volcanic plateau southwest of the main Cappadocian area, and it is completely different in character from the valleys round Goreme. There is a river at the bottom with poplars and willows along it, the walls are sheer, and it is green and shaded for the whole length.',
    'There are more than a hundred rock-cut churches in the walls, of which about a dozen are accessible, and they are earlier and rougher than the Goreme ones: direct painting on rock in ochre and red, Syrian and Coptic influence in the iconography, and subjects that do not appear elsewhere. The Agacalti and Yilanli churches, near the main stairway, are the two to find.',
    'Most visitors do a short section. There is a staircase of nearly four hundred steps down from the main entrance at the Ihlara end, and the standard walk goes from there three and a half kilometres downstream to Belisirma, where there are riverside restaurants with tables on platforms over the water. The full fourteen kilometres to Selime takes most of a day and almost nobody does it, which is the argument for doing it.'
  ],
  see: [
    { n: 'The Agacalti church',
      d: 'Near the bottom of the main stair, with an Ascension in the dome and a Flight into Egypt on the wall.' },
    { n: 'The Yilanli church',
      d: 'The Snake Church, with a Last Judgement showing sinners being bitten by serpents, which is unusually explicit.' },
    { n: 'The walk to Belisirma',
      d: 'Three and a half kilometres downstream through poplars with the gorge walls above. Flat, shaded and easy.' },
    { n: 'Belisirma',
      d: 'A village halfway down with restaurants on platforms over the river, which is where you stop for lunch.' },
    { n: 'The full gorge to Selime',
      d: 'Fourteen kilometres, most of a day, and you will see almost nobody after Belisirma.' },
    { n: 'Selime cathedral',
      d: 'An enormous rock-cut monastery at the valley mouth, with a basilica carved into the cliff and a stable for camels.' }
  ],
  when: 'April to June and September to October. The gorge is shaded and cool, which makes it the right thing to do in July heat.',
  stay: 'Four hours for the Belisirma section, a full day for the whole gorge.',
  move: 'Ninety minutes from Goreme. Two entrances, at Ihlara and at Belisirma, so arrange a pickup if you walk one way.',
  eat: 'Trout at Belisirma, at a table on a platform with the river running under it.'
},

'KAC-kackar': {
  intro: [
    'The Kackar mountains run parallel to the eastern Black Sea coast for about seventy kilometres, rising to three thousand nine hundred and thirty-seven metres, and they are the wettest and greenest mountains in Turkey. The northern side gets over two metres of rain a year, which produces cloud forest, rhododendron and a treeline of spruce, and the southern side is in rain shadow and is arid.',
    'The culture on the north side is distinct. The high summer pastures, the yayla, are still used: families move up with cattle in June and come down in September, living in wooden houses that are shut for the rest of the year. Several of the valleys speak Hemsin or Laz rather than Turkish as a first language, and the music, dance and food are their own.',
    'The walking is the best in Turkey and it is not easy, because the weather comes in fast and the cloud sits in the valleys for days. The standard traverse goes from Ayder or Yukari Kavron on the north side over a pass to Olgunlar and Yaylalar on the south, two to four days with a guide, and the summit is a non-technical scramble from a camp at about three thousand metres. Snow blocks the passes until late June.'
  ],
  see: [
    { n: 'The Kavron yayla',
      d: 'Summer pasture at twenty-three hundred metres with wooden houses, cattle and cheese being made. Occupied June to September.' },
    { n: 'The north to south traverse',
      d: 'Two to four days over a pass at around thirty-four hundred metres, from cloud forest to arid rock.' },
    { n: 'The summit',
      d: 'Three thousand nine hundred and thirty-seven metres, non-technical from a high camp, with a glacier remnant below it.' },
    { n: 'Ayder',
      d: 'The main base on the north side, with hot springs, and badly overbuilt, so stay in a smaller valley if you can.' },
    { n: 'Pokut and Gito',
      d: 'Two yayla above Ayder with wooden houses and a ridge walk between them, the best short day in the range.' },
    { n: 'The rhododendron',
      d: 'In flower on the north slopes through June, and the honey made from it is mildly toxic, which is a local speciality.' }
  ],
  when: 'July to September. Snow closes the passes until late June and the weather is unreliable in any month.',
  stay: 'Four days minimum, a week to walk properly.',
  move: 'Fly to Trabzon, then three hours east. The yayla roads need a four-wheel drive or a dolmus. Take a guide for the traverse.',
  eat: 'Muhlama, cornmeal cooked with butter and the local Kolot cheese, which is the dish of the whole eastern Black Sea.'
},

'IST-princes-islands': {
  intro: [
    'The Princes’ Islands are nine islands in the Sea of Marmara about an hour and a half from the city by ferry, four of them inhabited, and they are where Istanbul has gone for the summer since the nineteenth century. Cars are banned. The transport is bicycles, electric shuttles and, until 2020, horse-drawn carriages, which were stopped after a disease outbreak and an animal welfare campaign.',
    'They were a place of exile under Byzantium, which is where the name comes from, and later had large Greek, Armenian and Jewish populations whose timber mansions still line the shore roads. Trotsky lived on Buyukada for four years from 1929 and wrote his history of the Russian revolution there; the house is derelict and visible from the road.',
    'Buyukada is the largest and busiest, with two hills, a monastery on the southern one reached by a steep path that people climb barefoot as a vow, and the Greek orphanage, an enormous abandoned timber building that is the largest wooden structure in Europe. Heybeliada has a naval school and a Greek theological seminary, closed since 1971, on its own hill. Burgazada and Kinaliada are smaller and quieter.'
  ],
  see: [
    { n: 'The ferry from Kabatas',
      d: 'Ninety minutes on the slow boat, which is part of the point, or forty on the fast one.' },
    { n: 'St George’s monastery, Buyukada',
      d: 'On the southern hill, with a steep path people climb barefoot, and a terrace restaurant with the view.' },
    { n: 'The Greek orphanage',
      d: 'The largest wooden building in Europe, abandoned since 1964, on Buyukada’s northern hill. Closed and crumbling.' },
    { n: 'The timber mansions',
      d: 'Nineteenth-century Greek, Armenian and Jewish summer houses along the shore roads of Buyukada and Heybeliada.' },
    { n: 'Heybeliada',
      d: 'Quieter, with the Halki seminary on the hill, pine woods, and small beaches on the far side.' },
    { n: 'Burgazada',
      d: 'The smallest of the three main ones, with the Sait Faik museum in the writer’s house and almost no visitors.' }
  ],
  when: 'May, June and September. July and August are full of day trippers from the city.',
  stay: 'A full day, or a night on Heybeliada to have the island in the evening.',
  move: 'Ferries from Kabatas, Kadikoy and Bostanci. No cars; rent a bicycle at the pier or walk.',
  eat: 'Fish on the Buyukada waterfront, or the terrace at the monastery, which does a simple lunch with the best view in the Marmara.'
},

'IST-city-walls': {
  intro: [
    'The Theodosian Walls run six and a half kilometres across the landward side of the peninsula from the Sea of Marmara to the Golden Horn, and they held for a thousand years. Built from 413 under Theodosius II and extended after an earthquake in 447, they were a triple system: a moat twenty metres wide, an outer wall with ninety-six towers, a terrace, and an inner wall twelve metres high with another ninety-six.',
    'They failed once, to the Fourth Crusade in 1204, which came in from the sea side, and finally in 1453, when Mehmet II concentrated artillery on the Mesoteichion section near the Lycus valley where the ground is lowest. The breach is at the Gate of St Romanus, now Topkapi, and the stretch either side of it is where the siege was decided.',
    'Most of the length is walkable along the outside and some sections can be climbed, though it is unrestored, uneven and in places genuinely dangerous, with no handrails and sheer drops. Restoration has been patchy and in places crude, which has been criticised. The Yedikule fortress at the southern end, where the Golden Gate was, is the most substantial single piece.'
  ],
  see: [
    { n: 'Yedikule',
      d: 'The Fortress of Seven Towers at the Marmara end, built round the Byzantine Golden Gate, with a prison tower.' },
    { n: 'The Golden Gate',
      d: 'The ceremonial entrance for triumphal processions, bricked up, inside the Yedikule walls. Still legible.' },
    { n: 'The Mesoteichion',
      d: 'The low ground near Topkapi gate where the artillery was concentrated in 1453 and the wall was breached.' },
    { n: 'Edirnekapi',
      d: 'The highest point, where Mehmet entered the city, with the Mihrimah Sultan mosque by Sinan beside it.' },
    { n: 'The Blachernae section',
      d: 'At the Golden Horn end, with the Palace of the Porphyrogenitus, a Byzantine palace shell three storeys high.' },
    { n: 'The market gardens',
      d: 'Yedikule bostan, vegetable plots in the moat that have been cultivated continuously since Byzantine times.' }
  ],
  when: 'Any month. Spring and autumn for walking the length. Daylight only; the wall corridor is not a place to be after dark.',
  stay: 'Half a day for a section, a long day for the whole length.',
  move: 'The T4 tram runs parallel to much of it. Climbing the unrestored sections involves real drops and no barriers.',
  eat: 'Asitane at Edirnekapi for Ottoman palace recipes, or the lokantas around Yedikule station.'
},

'THR-troy': {
  intro: [
    'Troy is nine cities stacked on one mound, occupied from about 3000 BC to 500 AD, and the honest thing to say about visiting it is that it is an archaeological site rather than a spectacle. There is no standing building of any size. What there is, is a cross-section through four thousand years, with the layers labelled, and the knowledge that this is the place the Iliad is about.',
    'Heinrich Schliemann dug here from 1870 with more enthusiasm than method, cut a trench straight down through the middle of the mound, destroyed a good deal of the layer that is now thought to be Homer’s Troy, and announced that he had found Priam’s treasure in a level a thousand years too early. The trench is still there and is pointed out.',
    'The Troy Museum, which opened in 2018 a kilometre from the site, is excellent and changes the visit completely. It is a rusted steel cube sunk into the ground, with the finds arranged by layer, the story of the excavations including the looting, and the Polyxena sarcophagus. See the museum first and then the mound, which is the opposite of what most people do.'
  ],
  see: [
    { n: 'The Troy Museum',
      d: 'A kilometre from the site, opened 2018, with the finds by layer and an honest account of Schliemann. See this first.' },
    { n: 'The layer section',
      d: 'Walls of Troy I through IX exposed side by side, which is the actual value of the site.' },
    { n: 'Schliemann’s trench',
      d: 'The cut he drove through the mound in the 1870s, which destroyed part of what he was looking for.' },
    { n: 'The Troy VI walls',
      d: 'Sloping limestone curtain walls with a tower, from the layer most scholars now associate with the Iliad.' },
    { n: 'The East Gate',
      d: 'A dog-leg entrance through the Troy VI wall, which is the kind of detail that makes a siege narrative plausible.' },
    { n: 'The wooden horse',
      d: 'A modern replica at the entrance, frankly silly, and photographed by everyone including people who despise it.' }
  ],
  when: 'April to June and September to October. The mound is exposed and there is no shade.',
  stay: 'Three hours with the museum.',
  move: 'Thirty kilometres from Canakkale. Dolmus buses run, or combine with Gallipoli across the strait in two days.',
  eat: 'Canakkale waterfront, which has the fish restaurants and the better hotels.'
},

'CAP-uchisar': {
  intro: [
    'Uchisar is a village built round a single enormous rock outcrop, the highest point in Cappadocia at about thirteen hundred metres, and the rock itself is honeycombed with rooms, tunnels and dovecotes on at least five levels. It was a fortress: the name means third castle, and it was one of a line of three with Ortahisar and Urgup.',
    'The view from the top is the best in the region by a long way. You see the whole of the Cappadocian basin, the valleys radiating out, Erciyes with its snow sixty kilometres away, and at dawn the balloons rising out of the Goreme bowl below. There is a flight of steps and a small entry fee and it takes ten minutes.',
    'The village has become the upmarket end of Cappadocian accommodation, with cave hotels dug into the slopes below the rock, and it is quieter than Goreme at the cost of having almost nothing to walk to in the evening. Pigeon Valley starts at the bottom of the village and runs down to Goreme in about an hour and a half, which is the best walk in the region and is downhill in that direction.'
  ],
  see: [
    { n: 'The castle rock',
      d: 'Steps to the top, ten minutes, and the best single view in Cappadocia. Go for sunset or for the balloons at dawn.' },
    { n: 'The honeycomb',
      d: 'Rooms and tunnels on five or more levels inside the rock, some accessible, with the dovecotes on the outer faces.' },
    { n: 'Pigeon Valley',
      d: 'Starts at the bottom of the village and runs down to Goreme in ninety minutes, past thousands of cliff dovecotes.' },
    { n: 'The sunset terrace',
      d: 'The public viewpoint on the Goreme road below the village, with tea stands and no entry fee.' },
    { n: 'The Mustafapasa road',
      d: 'East out of the village through the vineyards, with almost no traffic and the valleys on both sides.' },
    { n: 'The cave hotels',
      d: 'Several of the best in the region are dug into the slope here, and a room in the rock is part of the experience.' }
  ],
  when: 'April to June and September to October. Windy and cold on the rock in winter, and worth it in snow.',
  stay: 'Two hours for the rock, or two nights staying here.',
  move: 'Fifteen minutes from Goreme by taxi or dolmus. The rock is a short steep climb from the village square.',
  eat: 'Several good restaurants in the cave hotels. Otherwise the village has a handful of places and that is it.'
},

'BUR-ulu-cami': {
  intro: [
    'The Great Mosque of Bursa was finished in 1399, paid for by Bayezid I out of the spoils of the battle of Nicopolis, and it is the largest and most important of the early Ottoman mosques. The plan is unusual and worth understanding: twenty domes on twelve piers in a five by four grid, which is an older Seljuk and Anatolian type rather than the single-dome scheme the Ottomans later made their own.',
    'The thing that makes it feel different from any other mosque in Turkey is the fountain. There is a sixteen-sided ablution pool in the middle of the prayer hall, under a skylight, with water running in it continuously, and the sound carries through the whole building. The story is that a landowner refused to sell the plot and agreed only if it was left unbuilt, so they put the fountain on it.',
    'The other distinguishing feature is the calligraphy. The piers and walls carry about a hundred and ninety-two panels of monumental script by Ottoman masters of several periods, some of them enormous, and the mosque functions as a gallery of five centuries of Islamic calligraphy. The minbar is walnut, assembled without nails or glue, and has a representation of the solar system carved into it.'
  ],
  see: [
    { n: 'The fountain in the prayer hall',
      d: 'A sixteen-sided pool under a skylight in the middle of the floor, running continuously. Unique among Ottoman mosques.' },
    { n: 'The calligraphy panels',
      d: 'About a hundred and ninety-two, across five centuries, several of them several metres across.' },
    { n: 'The walnut minbar',
      d: 'Assembled without nails or glue, with geometry including what is read as a solar system diagram.' },
    { n: 'The twenty domes',
      d: 'A five by four grid on twelve piers, which is the pre-Ottoman Anatolian plan and quite different from later mosques.' },
    { n: 'Koza Han',
      d: 'The 1491 silk caravanserai directly beside the mosque, with a courtyard of tea tables under mulberry trees.' },
    { n: 'The covered bazaar',
      d: 'Running from the mosque door, still a working market, with the jewellers and the silk merchants.' }
  ],
  when: 'Any month. Closed to visitors during the five prayers and after the Friday sermon.',
  stay: 'Forty-five minutes, two hours with the han and the bazaar.',
  move: 'In the centre of Bursa, beside the main bazaar, and a short walk from the metro at Sehreküstü.',
  eat: 'Iskender kebab, which was invented in Bursa, at Kebapci Iskender on Unlu Caddesi five minutes away.'
},

'BUR-uludag': {
  intro: [
    'Uludag rises to two thousand five hundred and forty-three metres directly behind Bursa, which is at two hundred, and that relief in twenty kilometres is why the mountain gets the snow it does and why it has been Turkey’s main ski resort since the 1960s. The Greeks called it Mysian Olympus and it was a monastic mountain for centuries before that.',
    'The cable car from the city is the longest in the world at nearly nine kilometres, rebuilt in 2014, and it climbs from the suburbs to the hotel zone at eighteen hundred metres in about half an hour. That makes the mountain a day trip from Bursa or even from Istanbul, which is unusual for a ski resort and is why it gets as busy as it does at weekends.',
    'The skiing is modest by Alpine standards: about twenty lifts, mostly intermediate terrain, a short season from late December to March and snow that is often heavy and wet because the Marmara is thirty kilometres away. The summer is arguably better: alpine meadow above the treeline, glacial lakes in the cirques on the north side, and a national park with Uludag fir, which grows nowhere else.'
  ],
  see: [
    { n: 'The cable car',
      d: 'Nearly nine kilometres from Bursa to the hotel zone, the longest in the world, and worth doing in either season.' },
    { n: 'The ski area',
      d: 'About twenty lifts, mostly intermediate, late December to March. Weekends are heavily booked from Istanbul.' },
    { n: 'The summit walk',
      d: 'From the hotel zone to twenty-five hundred metres in about three hours, on open fell above the treeline.' },
    { n: 'The glacial lakes',
      d: 'Several small tarns in the north-facing cirques, which hold snow into July and see very few people.' },
    { n: 'The Uludag fir',
      d: 'Endemic to this mountain and a few neighbours, forming the forest between twelve hundred and eighteen hundred metres.' },
    { n: 'Kestane sekeri',
      d: 'Candied chestnuts from the slopes, which is what Bursa sells and is the thing to bring back.' }
  ],
  when: 'January to March for skiing, June to September for walking. The cable car runs all year but stops in high wind.',
  stay: 'A day from Bursa, or two nights at the hotel zone in winter.',
  move: 'The cable car from Teferruc in Bursa, or a road up the other side. The road is closed or chained in winter.',
  eat: 'The hotel zone restaurants are resort food. Eat in Bursa, and take the candied chestnuts home.'
},

'ANK-yazilikaya': {
  intro: [
    'Yazilikaya is the rock sanctuary of Hattusa, two kilometres from the city, and it is the best surviving Hittite religious site. Two natural chambers formed by limestone outcrops were enclosed with built facades and carved with reliefs, and the carving is what makes it: about sixty-four deities in procession on the walls of Chamber A, in headdresses and shoes with upturned toes, each labelled in Hittite hieroglyphs.',
    'The procession converges on the far wall where the storm god Teshub and the sun goddess Hepat meet, standing on mountains and animals, with their son behind. It is effectively the state pantheon set out as a list, and the labels have let scholars reconstruct the Hittite religious hierarchy in detail that nothing else provides.',
    'Chamber B is narrower and later, cut under Tudhaliya IV around 1230 BC, and is probably a funerary monument for his father. It has a two and a half metre figure of the sword god, a blade whose hilt is a human torso driven into the rock, and a relief of the king embraced by his protecting deity Sharruma, who is shown twice his size. It is the single most striking image in Hittite art.'
  ],
  see: [
    { n: 'Chamber A',
      d: 'Sixty-four deities in procession converging on the storm god and the sun goddess, each with a hieroglyphic label.' },
    { n: 'The sword god',
      d: 'In Chamber B. A blade two and a half metres high whose hilt is a human torso, driven into the rock.' },
    { n: 'Tudhaliya and Sharruma',
      d: 'The king embraced by his deity, who is carved twice his size with an arm round his shoulders.' },
    { n: 'The twelve gods of the underworld',
      d: 'A file of identical running figures with sickles, on the side wall of Chamber B.' },
    { n: 'The hieroglyphs',
      d: 'Hittite hieroglyphic labels beside each figure, which is what turned the site into a document.' },
    { n: 'Hattusa itself',
      d: 'Two kilometres away, and the two go together. The city gates and the Great Temple, on the same ticket.' }
  ],
  when: 'May to June and September to October. The plateau is at a thousand metres and winter closes it in.',
  stay: 'An hour, within a three-hour Hattusa visit.',
  move: 'Two kilometres from the Hattusa circuit on a paved road, at Bogazkale. A car.',
  eat: 'Bogazkale village, which has a couple of simple places, or bring food.'
},

'ALY-adana': {
  intro: [
    'Adana is a city of two and a quarter million on the Seyhan river in the Cilician plain, and it is an agricultural and industrial centre rather than a sightseeing destination. The plain around it is the most fertile in Turkey, growing cotton, citrus and wheat on irrigation that goes back to the Romans, and the city grew rich on cotton in the nineteenth century.',
    'What brings people here is the kebab. Adana kebabi is minced lamb with tail fat and red pepper, hand-pressed onto a wide flat skewer and grilled over charcoal, and it has a protected designation that specifies the fat content and the pepper. It is eaten with grilled tomato and pepper, a flatbread to wrap it in, raw onion with sumac, and salgam, a fermented turnip and carrot juice that is dark red, salty and sour and is an acquired taste that is worth acquiring.',
    'There is architecture. The Sabanci Central Mosque, finished in 1998, is one of the largest in Turkey with six minarets and a dome modelled on the Selimiye. The Roman stone bridge over the Seyhan, built under Hadrian, carried traffic until 2007 and is now a footbridge. The archaeology museum holds material from the Cilician sites, and the old quarter of Tepebag has Ottoman houses in various states.'
  ],
  see: [
    { n: 'Adana kebabi',
      d: 'The protected original: minced lamb, tail fat, red pepper, on a flat skewer. With salgam, onion and sumac.' },
    { n: 'The Sabanci Central Mosque',
      d: 'Finished 1998, six minarets, a dome copying the Selimiye, and a scale that is genuinely impressive.' },
    { n: 'The Roman bridge',
      d: 'Taskopru, built under Hadrian, carrying traffic until 2007 and now a footbridge over the Seyhan.' },
    { n: 'The Adana Museum',
      d: 'Moved into a converted factory in 2017, with mosaics and the Cilician material, and much better than its reputation.' },
    { n: 'Tepebag',
      d: 'The old quarter on the mound, with Ottoman courtyard houses, some restored and some not.' },
    { n: 'Karatepe',
      d: 'A Hittite hilltop site a hundred kilometres northeast with reliefs in situ and a bilingual inscription that cracked the script.' }
  ],
  when: 'March to May and October to November. The plain is humid and reaches forty degrees from June to September.',
  stay: 'One night, which is enough, and go for dinner and breakfast.',
  move: 'Adana airport with domestic and some international flights. The city is spread out and taxis are cheap.',
  eat: 'Adana kebabi for dinner and bici bici, a shaved ice pudding with rosewater, after. Then salgam, which you will either love or not.'
},

'BLK-amasra': {
  intro: [
    'Amasra is a small town on a rocky promontory on the western Black Sea coast, with a harbour on each side of the neck and a Byzantine and Genoese citadel covering the headland. It was Sesamus and then Amastris, a Greek colony, and the Genoese held it from 1261 until the Ottomans took it in 1460.',
    'The town inside the walls is still lived in, which is what makes it work: houses built into and onto the fortifications, a Byzantine church converted to a mosque with its masonry visible, and Genoese coats of arms set into gateways in a residential street. The bridge to Boztepe island, Roman in origin and called the Bird Rock bridge, carries a road to a wooded headland.',
    'It is a Turkish holiday town rather than an international one, which means seafood, pensions and almost no English. The Black Sea here is cold, the swimming season is short, and the weather is unreliable in any month. The compensation is that the coast road west towards Kurucasile and east towards Sinop runs through forest above cliffs for two hundred kilometres with almost no development on it.'
  ],
  see: [
    { n: 'The citadel',
      d: 'Byzantine and Genoese walls over the whole headland, with the town still living inside them.' },
    { n: 'The Fatih mosque',
      d: 'A ninth-century Byzantine church converted in 1460, with the original stonework and apse clearly readable.' },
    { n: 'The Bird Rock bridge',
      d: 'Roman in origin, carrying the road to Boztepe island, with a relief of an eagle on the parapet.' },
    { n: 'The two harbours',
      d: 'Buyuk Liman and Kucuk Liman, one on each side of the neck, which is why the site was settled.' },
    { n: 'The Amasra Museum',
      d: 'Small, in an old school, with Roman sculpture and the local amphorae.' },
    { n: 'The coast road to Kurucasile',
      d: 'Fifty kilometres west through forest above cliffs, with wooden boatyards in the villages.' }
  ],
  when: 'June to September for the sea. May and October for the coast road without the Turkish holiday traffic.',
  stay: 'Two nights.',
  move: 'Three hours from Ankara, five from Istanbul. A car, because the coast road either side is the point.',
  eat: 'Black Sea fish, hamsi in winter and turbot in season, and Amasra salad, which is a local thing of finely chopped vegetables with a particular dressing.'
},

'ALY-anamur': {
  intro: [
    'Anamur is the southernmost point of Turkey, where the coast comes closest to Cyprus, forty-odd kilometres across the water, and it has two things worth the long drive. Anemurium is a Roman and early Byzantine city on the cape, abandoned in the seventh century after an Arab raid and never reoccupied, which means nothing was built over it.',
    'The result is unusual: the city is largely standing but roofless, with multi-storey bath houses, a theatre, an odeon, and a necropolis of about three hundred and fifty tombs, many of them two-storey house tombs with their vaults and some with mosaic floors and wall painting still in them. You can walk into the tombs. The whole site runs down a headland to a pebble beach and there is no fence and often no other visitor.',
    'Mamure Castle, eight kilometres east, is the other. It is a Roman foundation rebuilt by the Armenian kings of Cilicia and then the Karamanids and the Ottomans, and it is one of the largest and most complete castles in Turkey: thirty-nine towers, three courtyards, a mosque inside, and the sea washing the eastern wall. Anamur town itself grows bananas, which is the only place in Turkey that does so commercially.'
  ],
  see: [
    { n: 'Anemurium',
      d: 'A Roman city abandoned in the seventh century and never built over, with standing bath houses and a theatre.' },
    { n: 'The necropolis',
      d: 'Three hundred and fifty tombs, many two-storey, several with mosaics and painting inside, and you can go in.' },
    { n: 'Mamure Castle',
      d: 'Thirty-nine towers and three courtyards with the sea against the east wall. One of the most complete in Turkey.' },
    { n: 'The beach below Anemurium',
      d: 'Pebbles at the foot of the site, with the ruins behind and Cyprus on the horizon on a clear day.' },
    { n: 'The bananas',
      d: 'Anamur is the only commercial banana district in Turkey, small and sweet, sold at the roadside.' },
    { n: 'The coast road',
      d: 'The two hundred kilometres between Anamur and Alanya is the most dramatic coastal driving in the country and the slowest.' }
  ],
  when: 'April to June and September to November. The road is slow and worth driving in daylight.',
  stay: 'One night.',
  move: 'Four hours from Antalya on a winding coast road. There is an airport at Gazipasa, two hours east.',
  eat: 'Fish at Iskele, the harbour district, and the bananas.'
},

'CAP-avanos': {
  intro: [
    'Avanos sits on the Kizilirmak, the longest river entirely within Turkey, and it has been a pottery town for about four thousand years because of what the river carries: a red clay that is fine, plastic and plentiful. The name Kizilirmak means red river and the colour is the clay.',
    'The potteries are the reason to come and they are working workshops rather than demonstrations, although they all do demonstrations as well. The traditional wheel here is kicked rather than treadled, with the potter sitting at floor level and turning it with one foot, which is an older arrangement than the European kick wheel and is still used. Hittite-style forms with long spouts and animal handles are made alongside modern work.',
    'The town is on the northern edge of the Cappadocian area, twenty minutes from Goreme, and is quieter and cheaper to stay in, with a riverside that has been landscaped and a couple of Ottoman stone streets above it. The Chez Galip hair museum, a cellar with hundreds of thousands of locks of women’s hair pinned to the walls and ceiling with their names, is either charming or deeply strange depending on temperament.'
  ],
  see: [
    { n: 'A working pottery',
      d: 'The kicked floor-level wheel, which is the local tradition, and the red river clay. Most workshops let you try.' },
    { n: 'The river',
      d: 'The Kizilirmak, Turkey’s longest, running red with the clay the town is built on, with a landscaped bank and a footbridge.' },
    { n: 'The Chez Galip hair museum',
      d: 'A cellar of hundreds of thousands of locks of hair with names attached. Free, odd, and genuinely memorable.' },
    { n: 'The old stone streets',
      d: 'Above the river, Ottoman cut-stone houses, several now small hotels, and almost no visitors in them.' },
    { n: 'Sarihan',
      d: 'A 1249 Seljuk caravanserai five kilometres east, restored, with sema performances in the evening.' },
    { n: 'The Hittite forms',
      d: 'Long-spouted jugs and animal-handled vessels copied from Bronze Age originals, which several potters specialise in.' }
  ],
  when: 'April to June and September to October, as for the rest of Cappadocia.',
  stay: 'A half day, or two nights if you want a quieter base than Goreme.',
  move: 'Twenty minutes from Goreme by dolmus or taxi. The town is small and flat along the river.',
  eat: 'Several places on the riverside doing testi kebabi. Avanos is cheaper than Goreme for the same food.'
},

'TRZ-ayder': {
  intro: [
    'Ayder is a yayla, a summer pasture settlement, at about twelve hundred metres in the Firtina valley on the northern slopes of the Kackar, and it was a cluster of wooden houses used by Hemsin families for grazing until about thirty years ago. It is now the main tourist base for the eastern Black Sea highlands and it has been heavily overbuilt, with concrete hotels where the meadow was.',
    'That is the honest warning. What is still here is the setting: steep cloud forest, waterfalls off the valley sides, rhododendron in June, and hot springs in a bathhouse at the bottom of the village. The weather is wet in every month and the cloud sits in the valley for days at a time, which is what makes the forest what it is.',
    'What you come for is the country above and around it. Pokut and Gito, two yayla of wooden houses on ridges above the valley, are an hour’s drive on a rough track and a short walk, and they are what Ayder used to look like. The Kackar traverse starts from Yukari Kavron, half an hour away. Zil Kale, a Genoese castle on a spur in the Firtina gorge below, is one of the most dramatically sited buildings in Turkey.'
  ],
  see: [
    { n: 'Pokut and Gito',
      d: 'Two yayla of wooden houses on ridges above the valley, with a ridge walk between them. What Ayder was.' },
    { n: 'Zil Kale',
      d: 'A Genoese castle on a spur in the Firtina gorge, with the river below and forest on all sides.' },
    { n: 'The hot springs',
      d: 'A bathhouse at the bottom of the village, hot, sulphurous and used by locals rather than visitors.' },
    { n: 'The rhododendron',
      d: 'In flower through June on the slopes, and the honey made from it is mildly toxic and a local speciality.' },
    { n: 'Yukari Kavron',
      d: 'The yayla at twenty-three hundred metres where the Kackar walking starts, half an hour up the track.' },
    { n: 'The waterfalls',
      d: 'Several off the valley sides within walking distance of the village, and the one by the road is signposted.' }
  ],
  when: 'July to September. Snow blocks the high tracks until late June, and rain is likely in every month.',
  stay: 'Two nights, used as a base rather than a destination.',
  move: 'Two hours from Trabzon via Ardesen. The yayla tracks need a four-wheel drive or a local minibus.',
  eat: 'Muhlama, cornmeal cooked with butter and Kolot cheese, and the local trout. Both in every restaurant in the valley.'
},

'IST-cagaloglu-hamami': {
  intro: [
    'The Cagaloglu Hamami was built in 1741 by Mahmud I, the last large hamam built under the Ottomans, and the income from it funded the library at Hagia Sophia. It has separate men’s and women’s sections, which is normal, each with its own entrance, cooling room, warm room and hot room with a marble platform under a domed ceiling pierced with star-shaped glass lights.',
    'The sequence is fixed and worth knowing before you go in. You undress in a cubicle, wrap in a pestemal, sit in the warm room until you sweat, lie on the heated marble platform, and are then scrubbed with a kese, a coarse mitt, which removes a startling quantity of skin, and washed with soap foam. Then cold water, then tea in the cooling room. The whole thing takes about ninety minutes.',
    'It is a tourist hamam and prices reflect that, though it is also used by locals in the mornings. The alternative argument is for the Kilic Ali Pasa hamam by Sinan near Tophane, restored to a high standard and more atmospheric, or for the Cemberlitas, also Sinan, which is cheaper and busier. The Cagaloglu is the one with the architecture, the star-lit dome being worth the price on its own.'
  ],
  see: [
    { n: 'The hot room dome',
      d: 'Star-shaped glass lights in the dome over the marble platform, with steam in the light. The reason to come here.' },
    { n: 'The full service',
      d: 'Kese scrub and foam wash on the heated marble, ninety minutes. The scrub is more vigorous than you expect.' },
    { n: 'The cooling room',
      d: 'Galleried, with cubicles round the edge and tea served. The part people rush and should not.' },
    { n: 'The 1741 architecture',
      d: 'The last great Ottoman hamam, with Baroque details appearing in the plasterwork.' },
    { n: 'The Kilic Ali Pasa alternative',
      d: 'A Sinan hamam at Tophane, restored in 2012, smaller and arguably better. Women and men on alternating hours.' },
    { n: 'Cemberlitas',
      d: 'Sinan again, 1584, cheaper, busier and used by locals. The pragmatic choice.' }
  ],
  when: 'Any month, and best on a cold wet day in February.',
  stay: 'Ninety minutes to two hours.',
  move: 'Ten minutes from Sultanahmet on foot, near the Cagaloglu street. Book ahead in summer.',
  eat: 'Afterwards, and lightly. A salep in winter or an ayran in summer, from any street vendor.'
},

'THR-canakkale': {
  intro: [
    'Canakkale is a city of about a hundred and eighty thousand on the Asian side of the Dardanelles at the narrowest point, where the strait is twelve hundred metres across, and it is the base for both Gallipoli and Troy. The name means pottery castle, after the ceramics industry and the Ottoman fortress of 1463 that guards the crossing.',
    'The strait is the reason for everything. It is the only sea route between the Aegean and the Black Sea, it has a strong surface current running out of the Marmara, and the fortifications on both sides exist to close it. The Ottoman forts at Kilitbahir and Cimenlik face each other across the water and were the inner line in 1915; the Turkish shore batteries that stopped the Allied fleet on 18 March 1915 are further down.',
    'The town itself is pleasant rather than remarkable: a waterfront promenade, a university that gives it a young population, the wooden horse from the 2004 film standing on the quay, and a naval museum in the Cimenlik fortress with a replica of the minelayer Nusret, which laid the mines that sank three battleships. The ferry across to Eceabat takes twenty-five minutes.'
  ],
  see: [
    { n: 'The waterfront and the wooden horse',
      d: 'The prop from the 2004 film stands on the quay, and the promenade is where the town spends its evenings.' },
    { n: 'The Naval Museum',
      d: 'In the Cimenlik fortress, with a replica of the minelayer Nusret and the guns that fought on 18 March 1915.' },
    { n: 'The Kilitbahir crossing',
      d: 'Twenty-five minutes by ferry to the European side, past the two facing fortresses.' },
    { n: 'Troy',
      d: 'Thirty kilometres south, with the museum of 2018 that makes the site comprehensible.' },
    { n: 'Gallipoli',
      d: 'Across the strait, a full day, and best taken with a guide because the sites are spread over thirty kilometres.' },
    { n: 'The Dardanelles current',
      d: 'Watch it from the promenade. Surface water runs out of the Marmara fast enough to be visible against the piers.' }
  ],
  when: 'April to June and September to October. 18 March and 25 April are both commemorated and both fill the town.',
  stay: 'Two nights, as a base for Troy and Gallipoli.',
  move: 'Five hours from Istanbul by bus. Ferries to Eceabat and Kilitbahir run through the day.',
  eat: 'Fish on the waterfront, and the local cheese halva, which is a Canakkale speciality sold by weight.'
},

'IZM-cesme': {
  intro: [
    'Cesme is a town of about forty thousand at the western tip of the peninsula west of Izmir, closer to Chios than to anywhere Turkish, and it has a Genoese fortress on the harbour, a ferry to Greece, and the best thermal and wind conditions on the Aegean coast.',
    'The fortress of 1508 was built by Bayezid II on Genoese foundations and holds a museum with material from Erythrae. In the bay in front of it, in 1770, the Russian fleet destroyed the Ottoman navy almost completely, which is one of the reasons the Ottoman decline is dated from that decade.',
    'The town is the gateway rather than the destination. Alacati, ten minutes east, has the stone streets and the windsurfing; Ilica has a long beach with thermal springs coming up through the sand so the water is warm; Altinkum and Pirlanta on the southwest tip have the clearest water. The ferry to Chios takes about forty-five minutes and makes a day trip to Greece straightforward.'
  ],
  see: [
    { n: 'Cesme castle',
      d: '1508, on the harbour, with a museum holding material from Erythrae and a view over the bay to Chios.' },
    { n: 'Ilica beach',
      d: 'Thermal springs coming up through the sand, so the shallows are warm, and the beach is long and shelving.' },
    { n: 'The Chios ferry',
      d: 'Forty-five minutes to Greece, several times a day in season, and a straightforward day trip.' },
    { n: 'Altinkum and Pirlanta',
      d: 'On the southwest tip, with the clearest water on the peninsula and a reliable afternoon wind.' },
    { n: 'The Ottoman caravanserai',
      d: 'On the harbourfront, 1528, now a hotel, with a courtyard you can walk into.' },
    { n: 'Alacati',
      d: 'Ten minutes east, with the stone village streets, the windmills and the windsurfing bay.' }
  ],
  when: 'May, June, September and October. July and August are full and the wind is strongest.',
  stay: 'Two nights, or stay at Alacati and come here for the castle and the ferry.',
  move: 'Eighty kilometres from Izmir airport on a motorway. A car for the peninsula beaches.',
  eat: 'Fish on the harbour, and the local gum mastic in ice cream and puddings, which is grown on Chios and here.'
},

'BUR-cumalikizik': {
  intro: [
    'Cumalikizik is a village of about seven hundred people on the lower slopes of Uludag ten kilometres east of Bursa, and it was founded in the early fourteenth century as one of a group of villages supporting the new Ottoman capital. About two hundred and seventy houses survive from the Ottoman period, of which roughly a hundred and eighty are still lived in.',
    'The UNESCO listing covers it as part of the Bursa inscription and the reason is that the street pattern and the house type survived intact: cobbled lanes too narrow for vehicles, two and three storey houses with timber frames filled with rubble and brick, projecting upper floors nearly meeting across the street, and painted facades in ochre, blue and pink.',
    'It has become a breakfast destination. Bursa comes out at the weekend for village breakfast served on long tables in the lanes, with a dozen small plates, and there are now a good many cafes doing it. During the week it is quiet and you can see the architecture, which is the better visit. The chestnut and raspberry from the slopes above are sold at the entrance.'
  ],
  see: [
    { n: 'The lanes',
      d: 'Cobbled, too narrow for cars, with the upper storeys nearly meeting overhead. Walk them on a weekday.' },
    { n: 'The village breakfast',
      d: 'Long tables in the street, a dozen plates, honey from the slopes. A weekend institution and crowded for it.' },
    { n: 'The ethnography house',
      d: 'One house kept as a museum with its original fittings, which gives you the inside of what you are looking at outside.' },
    { n: 'The Byzantine bath ruin',
      d: 'At the village entrance, which is what was here before the Ottomans arrived.' },
    { n: 'The raspberry and chestnut',
      d: 'Grown on the slopes above and sold at the gate. The raspberry season is July.' },
    { n: 'The Uludag slopes behind',
      d: 'Walking tracks from the top of the village up into the chestnut forest, which almost nobody takes.' }
  ],
  when: 'April to June and September to November. Weekdays. The lanes are cobbled and steep, so proper shoes.',
  stay: 'Two hours, three with breakfast.',
  move: 'Ten kilometres east of Bursa, a short taxi or a city bus. Cars park at the entrance.',
  eat: 'The village breakfast, which is the thing to do here, or gozleme from one of the houses.'
},

'BOD-datca': {
  intro: [
    'The Datca peninsula is seventy kilometres of mountain running west between the Gulf of Gokova and the Gulf of Hisaronu, and it is the quietest stretch of the Turkish Aegean. The reason is a single road, which runs the length of the spine with steep tracks dropping to the bays, and a planning regime that has kept building low.',
    'Datca town itself is small and the old village above it, Eski Datca, is the better part: stone houses, bougainvillea, a few restaurants and a bookshop. The almond trees the peninsula is known for flower in February, which is an unusual reason to visit the Aegean in winter, and the almonds and the olive oil are both sold locally and are both good.',
    'Knidos is at the far western tip, forty kilometres out, where the two seas meet. It was a Dorian city famous for its Aphrodite by Praxiteles, the first large female nude in Greek sculpture, which is lost. What is there is a double harbour, a theatre, a sundial from the astronomer Eudoxus’s observatory, and a setting on a headland with water on three sides that is as good as any classical site in the country.'
  ],
  see: [
    { n: 'Knidos',
      d: 'At the far tip where the two seas meet, with a double harbour, a theatre and almost nobody there.' },
    { n: 'Eski Datca',
      d: 'The old stone village above the town, with the lanes, the bougainvillea and the best of the restaurants.' },
    { n: 'The almond blossom',
      d: 'February, across the whole peninsula, which is a real reason to come out of season.' },
    { n: 'Palamutbuku',
      d: 'A pebble bay on the south side with clear water and a handful of restaurants on the shore.' },
    { n: 'Mesudiye and Ovabuku',
      d: 'Two bays with small pensions and no development, reached by tracks off the spine road.' },
    { n: 'The Hisaronu gulf side',
      d: 'Selimiye and Bozburun on the next peninsula south, with the gulet boatyards and no resort at all.' }
  ],
  when: 'May, June, September and October for the sea. February for the almond blossom.',
  stay: 'Four nights.',
  move: 'Two hours from Dalaman or Bodrum airports, or a ferry from Bodrum to Datca. A car is essential.',
  eat: 'Aegean greens and the local almonds. Several places in Eski Datca do a proper meze table.'
},

'CAP-devrent': {
  intro: [
    'Devrent and Pasabag are two small valleys between Avanos and Urgup, five minutes apart, and they are where the fairy chimneys are at their best formed and most concentrated. The geology is specific: a layer of soft volcanic tuff with a harder basalt cap, and where a basalt boulder sits on a tuff column the column is protected from rain while everything around it erodes away.',
    'Pasabag has the multi-headed ones, cones with two or three caps on a single stem, which are the most photographed rock formations in Turkey. It also has a hermitage cut into one of them, on three levels, with a chapel at the top that St Simeon is said to have used, and you can climb into it.',
    'Devrent, a kilometre away, has no buildings and no monastic remains at all, just a bowl of eroded forms, and it is called Imagination Valley because people see animals in them. There is a camel, which genuinely does look like a camel, and after that it is up to you. It is free, it takes twenty minutes, and it is the best short stop in Cappadocia.'
  ],
  see: [
    { n: 'The Pasabag chimneys',
      d: 'Multi-headed cones with two or three basalt caps on one stem, which is the formation everyone photographs.' },
    { n: 'The hermitage',
      d: 'Cut on three levels into one of the cones, with a chapel at the top. Climbable, and usually empty.' },
    { n: 'Devrent valley',
      d: 'Free, no buildings, twenty minutes, and a bowl full of eroded forms. The camel is the famous one.' },
    { n: 'The geology',
      d: 'Soft tuff with a hard basalt cap. Once you see the mechanism you see it everywhere in the region.' },
    { n: 'The Zelve valley',
      d: 'Next door, a rock-cut village occupied until 1952 when it became unsafe, with three valleys of it to walk.' },
    { n: 'The Avanos road at sunset',
      d: 'The light comes along the valley and the chimneys cast very long shadows for about half an hour.' }
  ],
  when: 'April to June and September to October. Late afternoon for the light.',
  stay: 'An hour and a half for both.',
  move: 'Ten minutes from Avanos, fifteen from Goreme. Both have car parks at the road.',
  eat: 'Nothing beyond tea stands. Avanos or Urgup are both ten minutes away.'
},

'SNL-deyrulzafaran': {
  intro: [
    'Deyrulzafaran, the Saffron Monastery, is five kilometres east of Mardin on the edge of the Tur Abdin plateau, and it was the seat of the Syriac Orthodox patriarch from 1160 until 1932, when the patriarchate moved to Homs and then Damascus. It is still a working monastery with a bishop, a handful of monks and a school.',
    'The site is older than the Christian building. Underneath the church is a chamber with a corbelled stone roof laid without mortar, which was a temple of the sun god with an east-facing opening, and it is dated to around 2000 BC. The monastery was built on top of it in the fifth century and the chamber became a burial crypt.',
    'The liturgy is in Syriac, a dialect of Aramaic, which is as close as anyone gets to hearing the language Jesus spoke. There are tombs of fifty-two patriarchs in the walls, a thirteenth-century carved wooden door, a stone throne, and a printing press from 1876 which produced the first books printed in Syriac in the region. The monks show visitors round and the tour is short and matter-of-fact.'
  ],
  see: [
    { n: 'The sun temple chamber',
      d: 'A corbelled stone room under the church, laid without mortar, around 2000 BC, with an east-facing opening.' },
    { n: 'The main church',
      d: 'Fifth century with later work, with a stone throne and a carved walnut door from the thirteenth century.' },
    { n: 'The patriarchs’ tombs',
      d: 'Fifty-two of them set into the walls of a side chapel, with their names in Syriac.' },
    { n: 'The Syriac liturgy',
      d: 'Services in a dialect of Aramaic. Ask about times; visitors are welcome to attend quietly.' },
    { n: 'The 1876 printing press',
      d: 'Which produced the first Syriac books printed in the region, still in the room it was installed in.' },
    { n: 'Mor Gabriel',
      d: 'Another Syriac monastery, founded 397 and the oldest still functioning, ninety minutes east near Midyat.' }
  ],
  when: 'March to May and October to November. Modest dress is expected; this is a working monastery.',
  stay: 'An hour.',
  move: 'Five kilometres east of Mardin, a short taxi. A monk gives the tour; there is no set schedule, so allow a wait.',
  eat: 'Back in Mardin, where the restaurants on the terraces have the view over the plain.'
},

'IZM-didyma': {
  intro: [
    'Didyma was never a city. It was a sanctuary and an oracle, connected to Miletus eighteen kilometres away by a sacred road lined with statues, and the Temple of Apollo there was intended to be the largest Greek temple ever built. It was begun around 300 BC, work continued for about six hundred years, and it was never finished.',
    'That is what makes it worth seeing. Three of the original hundred and twenty-two columns still stand to full height, nineteen and a half metres, with two complete and one partial, and the rest lie in enormous drums across the site. Because it was unfinished, the construction drawings are still incised on the unpolished wall surfaces: full-scale setting-out lines for the column entasis, scratched by the masons and only identified in the 1970s.',
    'The oracle worked differently from Delphi. Enquirers waited in the outer colonnade; the priestess was in a sunken court at the centre, reached down two vaulted ramps, which is where the spring was, and the responses came out as hexameter verse through an intermediary. The ramps are intact and you walk down them, which is the best thing here after the columns.'
  ],
  see: [
    { n: 'The three standing columns',
      d: 'Nineteen and a half metres, two complete, which gives the scale of a temple that was meant to be the largest ever.' },
    { n: 'The vaulted ramps',
      d: 'Two tunnels down into the sunken inner court where the oracle was. Walk down them.' },
    { n: 'The construction drawings',
      d: 'Full-scale setting-out lines scratched into unpolished wall faces by the masons, identified only in the 1970s.' },
    { n: 'The Medusa head',
      d: 'From the architrave frieze, lying on the ground at the front, about a metre and a half across.' },
    { n: 'The column drums',
      d: 'Scattered across the site in sections, several fluted and several left plain, which shows the sequence of finishing.' },
    { n: 'Miletus and Priene',
      d: 'The other two of the three, within half an hour, and the standard day is all three together.' }
  ],
  when: 'April to June and October. No shade and the marble reflects heat.',
  stay: 'An hour and a half.',
  move: 'At Didim, a hundred kilometres south of Izmir. A car, and do it with Miletus and Priene in one day.',
  eat: 'Altinkum, the resort two kilometres away, has fish restaurants on the beach. The town itself is not a draw.'
},

'VAN-dogubayazit': {
  intro: [
    'Dogubayazit is a frontier town of about seventy thousand at seventeen hundred metres, thirty-five kilometres from the Iranian border, and Mount Ararat stands directly behind it with four thousand metres of relief from the plain. The town itself is functional, built for the border trade and the army, and nobody comes for it.',
    'The Ishak Pasha Palace is why you stop. It sits on a shelf five kilometres above the town, finished in 1784 by a Kurdish dynasty who had made themselves effectively independent on this frontier, and it is a palace, mosque, tomb, harem and administrative complex in one building covering about seven thousand square metres.',
    'The style is its own: Seljuk, Ottoman, Georgian, Armenian and Persian elements combined by local masons into something that does not look like anything else in Turkey. The carved portal, the stone-vaulted ceilings and the carved mihrab are the details; the setting on a ridge above a gorge with Ararat behind it is the reason it gets photographed. A controversial roof was added in 2015 to stop water damage, which has been criticised for what it does to the silhouette.'
  ],
  see: [
    { n: 'The Ishak Pasha Palace',
      d: 'A 1784 Kurdish palace on a ridge, seven thousand square metres, in a style that exists nowhere else.' },
    { n: 'The carved portal',
      d: 'The main gate, with stone carving in a mixture of Seljuk, Armenian and Persian motifs by local masons.' },
    { n: 'The view of Ararat',
      d: 'From the palace terrace, with the whole mountain and four thousand metres of relief from the plain.' },
    { n: 'The old Bayazit citadel',
      d: 'Above the palace on the crag, Urartian in origin, with a Seljuk mosque and a tomb, and a steep walk up.' },
    { n: 'The meteor crater',
      d: 'Thirty-five kilometres east near the border, a confirmed impact crater thirty-five metres across.' },
    { n: 'Durupinar',
      d: 'A boat-shaped geological formation thirty kilometres south with a visitor centre, presented as Noah’s ark.' }
  ],
  when: 'June to September. The plateau is at seventeen hundred metres and winters close the road to the palace.',
  stay: 'Half a day, or a night if you are climbing Ararat.',
  move: 'Three hours from Van, four from Erzurum. A taxi up to the palace, which is a steep five kilometres.',
  eat: 'Simple kebab places in the town. Nothing to recommend specifically; eat properly in Van.'
},

'KAC-erzurum': {
  intro: [
    'Erzurum is a city of eight hundred thousand on a plain at nineteen hundred metres, which makes it the highest large city in Turkey and the coldest. January averages below minus eight and minus thirty has been recorded. It has been fought over for two thousand years because it controls the route from Anatolia into the Caucasus and Iran.',
    'The Seljuk and Mongol-era architecture is the reason to stop. The Cifte Minareli Medrese of about 1280 has a carved portal and two fluted brick minarets and is one of the great buildings of the period. The Yakutiye Medrese of 1310 is Ilkhanid Mongol work with a portal carved with a tree of life, lions and a double-headed eagle. The Uc Kumbetler are three twelfth-century Seljuk tombs standing together in a field.',
    'It is also a winter sports city. Palandoken, immediately above the town, has the longest vertical drop in Turkey and a gondola from the suburbs, and the city hosted the 2011 Winter Universiade, which left it with ski jumps and a speed skating oval. The food is Anatolian and heavy, as a city at this altitude requires, and the local dish is cag kebabi, lamb grilled horizontally on a spit.'
  ],
  see: [
    { n: 'The Cifte Minareli Medrese',
      d: 'About 1280, with a deeply carved portal and two fluted brick minarets. One of the best Seljuk buildings anywhere.' },
    { n: 'The Yakutiye Medrese',
      d: '1310, Ilkhanid Mongol, with a tree of life, lions and a double-headed eagle carved on the portal.' },
    { n: 'The Uc Kumbetler',
      d: 'Three twelfth-century Seljuk tombs standing together, conical roofed, in open ground.' },
    { n: 'The citadel',
      d: 'Byzantine in origin, with a clock tower converted from a minaret and a view over the whole plain.' },
    { n: 'Palandoken',
      d: 'A gondola from the city to twenty-nine hundred metres, with the longest vertical drop in Turkey.' },
    { n: 'Cag kebabi',
      d: 'Lamb grilled on a horizontal spit and served on small skewers, which is specifically an Erzurum dish.' }
  ],
  when: 'December to March for skiing, June to September for everything else. The shoulder seasons here are brief and wet.',
  stay: 'Two nights.',
  move: 'Fly to Erzurum, or the Dogu Ekspresi train from Ankara, which takes about twenty-four hours and is the point.',
  eat: 'Cag kebabi, and kadayif dolmasi, a walnut-filled pastry in syrup that is the local sweet.'
},

'BUR-eskisehir': {
  intro: [
    'Eskisehir is a city of nine hundred thousand and it is the most unexpectedly pleasant large city in Turkey, which is almost entirely the result of twenty-five years of deliberate municipal work. The Porsuk river through the centre was cleaned and canalised with gondolas on it, the squares were pedestrianised, trams were put in, and two large universities give it a student population of a hundred thousand.',
    'The Odunpazari quarter is the historic core: Ottoman timber houses on a hill, painted, with the upper floors projecting, now largely restored and holding small museums and workshops. The Odunpazari Modern Museum, opened in 2019 in a building by Kengo Kuma made of stacked timber boxes, holds Turkish contemporary art and is a serious gallery.',
    'The city’s own material is meerschaum, a soft white mineral found almost exclusively in this province, carved into pipes since the eighteenth century. Workshops in Odunpazari carve it while you watch and the museum has historical pieces. The other local thing is cibörek, a thin deep-fried pastry with minced meat, brought by Crimean Tatars who settled here in the nineteenth century, and the Tatar community is still substantial.'
  ],
  see: [
    { n: 'Odunpazari',
      d: 'The Ottoman timber quarter on the hill, restored and painted, with workshops and small museums in the houses.' },
    { n: 'The Odunpazari Modern Museum',
      d: 'A Kengo Kuma building of stacked timber boxes, 2019, holding Turkish contemporary art.' },
    { n: 'Meerschaum carving',
      d: 'Found almost only in this province. Workshops carve pipes while you watch and the museum has the historic pieces.' },
    { n: 'The Porsuk river',
      d: 'Canalised through the centre with gondolas on it, which sounds absurd and works completely.' },
    { n: 'Cibörek',
      d: 'Thin fried pastry with minced meat, brought by Crimean Tatars. Several specialist places, and it is a Tatar dish not a Turkish one.' },
    { n: 'Sazova Park',
      d: 'A municipal park with a full-scale fairytale castle, a pirate ship and a science centre, which is unapologetically for children.' }
  ],
  when: 'April to June and September to October. The plateau is cold in winter and the river walk is the point.',
  stay: 'One night.',
  move: 'Ninety minutes from Ankara and three and a half hours from Istanbul on the high-speed line. Trams everywhere.',
  eat: 'Cibörek, and the Eskisehir version of balaban kebabi. The student population means the city eats cheaply and well.'
},

'IST-eyup': {
  intro: [
    'Eyup is at the top of the Golden Horn, outside the Theodosian walls, and it is the most important Islamic pilgrimage site in Turkey. The tomb of Abu Ayyub al-Ansari, a companion of the Prophet who died during the first Arab siege of Constantinople in 674, was identified here in 1453 immediately after the conquest, and the mosque Mehmet II built over it was the first Ottoman mosque in the city.',
    'The atmosphere is different from anywhere else in Istanbul. This is a devotional district: prayer, circumcision parties, visits before weddings and before military service, and almost no foreign visitors. The courtyard has plane trees and storks, the tomb itself is behind a silver grille and people press against it, and the mosque is nineteenth century over the fifteenth-century foundation.',
    'Around it, because this was the most desirable place in the empire to be buried, is an enormous Ottoman cemetery running up the hill, with tombs of viziers and sheikhs and thousands of carved headstones whose turban shapes indicate rank and whose cut flowers indicate a woman. At the top is the Pierre Loti cafe, named for the French novelist, with the best view down the Golden Horn in the city. A cable car runs up if you do not want the walk.'
  ],
  see: [
    { n: 'The Eyup Sultan mosque and tomb',
      d: 'The most important Islamic pilgrimage site in Turkey. Modest dress and quiet; this is a devotional place.' },
    { n: 'The Ottoman cemetery',
      d: 'Running up the hill, with thousands of carved headstones whose turbans and flowers encode rank and sex.' },
    { n: 'The Pierre Loti hill',
      d: 'A cafe at the top with the whole Golden Horn below it. A cable car, or a twenty-minute walk up through the graves.' },
    { n: 'The tomb street',
      d: 'Viziers’ and sheikhs’ tombs along the lanes beside the mosque, several by major architects and all free.' },
    { n: 'The ferry up the Golden Horn',
      d: 'From Eminonu, stopping at Fener and Balat, which is the way to arrive.' },
    { n: 'Pide and lokum',
      d: 'Eyup has its own pide tradition and several of the oldest Turkish delight shops in the city.' }
  ],
  when: 'Any month. Fridays and religious holidays are extremely busy. Modest dress is not optional here.',
  stay: 'Two hours.',
  move: 'The Golden Horn ferry from Eminonu, or the T5 tram. The cable car to Pierre Loti takes two minutes.',
  eat: 'Pide at one of the places by the mosque, and lokum from Eyup Sultan Lokumcusu, which has been there a long time.'
},

'IZM-foca': {
  intro: [
    'Foca was Phocaea, and the Phocaeans were the great sailors of the archaic Greek world: they founded Massalia, which is Marseille, and Emporion in Spain, and they navigated the western Mediterranean before anyone else did. When the Persians took the city in 546 BC most of the population simply sailed away rather than submit.',
    'What is left is small. There are fragments of the archaic city wall, a rock-cut tomb called Tas Kule on the road in, and a Genoese castle on the harbour. The town is a pleasant Aegean fishing port of twenty-odd thousand with two harbours, stone houses, and a waterfront of fish restaurants, about an hour from Izmir and used by Izmir as a weekend escape.',
    'The reason to come now is the sea and the monk seals. The Mediterranean monk seal is one of the most endangered mammals in the world, with perhaps seven hundred left, and a small colony lives in the caves of the Siren Islands off Foca, which are a protected area. Boat trips go out to the islands and seal sightings are not reliable but do happen, and the islands themselves are the ones Homer’s sirens are traditionally placed on.'
  ],
  see: [
    { n: 'The Siren Islands',
      d: 'A protected archipelago with a Mediterranean monk seal colony in the caves. Boat trips out, sightings uncertain.' },
    { n: 'Tas Kule',
      d: 'A rock-cut tomb from about 550 BC on the road in, carved from a single outcrop, and unlike anything else in the region.' },
    { n: 'The Genoese castle',
      d: 'On the harbour, part of the fourteenth-century fortification, with the archaic wall fragments nearby.' },
    { n: 'The two harbours',
      d: 'Kucuk Deniz and Buyuk Deniz, one each side of the point, with the fish restaurants on the first.' },
    { n: 'Yeni Foca',
      d: 'Twenty kilometres north, smaller, with stone houses and a quieter waterfront.' },
    { n: 'The windsurfing at Yenikoy',
      d: 'A reliable afternoon northerly on the open coast, and much less busy than Alacati.' }
  ],
  when: 'May, June, September and October. The town is a weekend destination so weekdays are better.',
  stay: 'One or two nights.',
  move: 'An hour from Izmir by road or bus. The town is small and walkable.',
  eat: 'Fish on the Kucuk Deniz waterfront, and the local octopus, which Foca restaurants do particularly well.'
},

'BOD-gumusluk': {
  intro: [
    'Gumusluk is a village at the far western end of the Bodrum peninsula, built on and around ancient Myndos, and the ruins of the city are partly underwater in the bay. You can see wall lines through the water and wade out to the island at the north end of the beach, which is called Rabbit Island and has the remains of a Byzantine church on it.',
    'The village has stayed low because the ancient site is protected, which means no building above a certain height and nothing on the shore. The result is a single row of restaurants with tables essentially on the sand, fishing boats pulled up between them, and a stone village behind. It is the prettiest place on the peninsula and it is not a secret, so in August it is full.',
    'The specific pleasure here is eating dinner with your feet on the sand while the sun goes down behind Rabbit Island, which is a standard thing to do and is worth the standardness. The windmill on the ridge above has been converted and the walk up to it at dusk gives the whole bay. Snorkelling over the sunken walls is allowed and shallow.'
  ],
  see: [
    { n: 'The sunken city',
      d: 'Wall lines of ancient Myndos visible through the water in the bay. Snorkelling over them is allowed.' },
    { n: 'Rabbit Island',
      d: 'Waded to at the north end of the beach, with a Byzantine church ruin on it and a view back at the village.' },
    { n: 'Dinner on the sand',
      d: 'The row of restaurants with tables on the beach, facing west. This is the reason people come.' },
    { n: 'The windmill ridge',
      d: 'A twenty-minute walk up for the whole bay at dusk, and the old windmills on the spine.' },
    { n: 'The Myndos gate',
      d: 'Back in Bodrum, the city gate Alexander attacked in 334 BC, which is the other end of the same story.' },
    { n: 'Yalikavak',
      d: 'Fifteen minutes north, a marina town, more expensive and less charming, with the better supermarkets.' }
  ],
  when: 'May, June, September and October. August is full and the restaurants need booking.',
  stay: 'Two nights, or an evening from elsewhere on the peninsula.',
  move: 'Twenty-five kilometres from Bodrum town. A car, or the dolmus which runs frequently in season.',
  eat: 'Fish, with your feet in the sand, facing west. Any of the row; they are much the same and all good.'
},

'KON-ince-minare': {
  intro: [
    'The Ince Minare Medrese was built in 1264 by Sahip Ata, a Seljuk vizier, and its stone portal is the most elaborately carved thing the Seljuks made. It is a deep arched doorway framed by interlaced bands of Quranic inscription in which the letters themselves are plaited into knots, with the whole surface worked to about three different depths.',
    'The minaret it is named for was slender and very tall, in brick with turquoise glaze, and lightning took the top two-thirds off it in 1901. The stump is still there and the name has stuck. The building now holds the Museum of Stone and Wooden Works, which is the right collection for it: Seljuk carved doors, window grilles, tombstones and architectural fragments, including the winged angel and double-headed eagle reliefs from the Konya city walls.',
    'The other two Seljuk museums are within a short walk and together they make the case for Konya as the best place to see this period. The Karatay Medrese of 1251 has a dome tiled as a star map over a reflecting pool. The Sahip Ata complex, by the same patron, has another carved portal and a tiled mihrab. All three are small and none takes more than forty minutes.'
  ],
  see: [
    { n: 'The Ince Minare portal',
      d: 'Interlaced Quranic inscription carved into knots at three depths. The high point of Seljuk stone carving.' },
    { n: 'The city wall reliefs',
      d: 'Inside, the winged figures and double-headed eagles from the Konya walls, which are pre-Islamic motifs reused.' },
    { n: 'The Karatay Medrese',
      d: 'Ten minutes away. A tiled dome laid out as a star map, over a reflecting pool. The best Seljuk interior in Turkey.' },
    { n: 'The Sahip Ata complex',
      d: 'The same patron’s mosque and tomb, with another carved portal and a tiled mihrab, and almost no visitors.' },
    { n: 'The carved wooden doors',
      d: 'Thirteenth-century Seljuk doors and window shutters in the collection, which are rare survivals in wood.' },
    { n: 'The Alaeddin mound',
      d: 'Opposite, the citadel hill with the twelfth-century mosque and the Seljuk sultans’ tombs.' }
  ],
  when: 'Any month. Closed Mondays. The three museums together make a good morning.',
  stay: 'Forty minutes here, two hours for all three.',
  move: 'At the foot of the Alaeddin mound in central Konya, all three within fifteen minutes on foot.',
  eat: 'Etli ekmek near the bazaar, and the Konya-style firin kebabi, which is oven-roasted mutton.'
},

'ANT-kayakoy': {
  intro: [
    'Kayakoy was Levissi, a Greek Orthodox town of around ten thousand people on a hillside above the Fethiye plain, and it was emptied in 1923 under the population exchange that followed the Greco-Turkish war. The Greeks were sent to Greece, the Muslims who were supposed to replace them found the terraced stone houses unsuitable for farming and mostly left, and an earthquake in 1957 finished it.',
    'What is there now is about five hundred roofless stone houses on the terraces, two large churches with their frescoes partly surviving, chapels, a school and cisterns, and nobody living in it. It is the largest abandoned settlement of its kind in the eastern Mediterranean and it is open to walk through on a small ticket, with paths between the houses.',
    'It is a difficult place rather than a picturesque one, and the plaque calls it a village of peace and friendship, which is a late attempt at something. Louis de Bernieres used it as the model for the village in Birds Without Wings. The valley below has a few restaurants, several good small hotels, and vineyards, and the Lycian Way starts here, going over the ridge to Oludeniz in about two hours.'
  ],
  see: [
    { n: 'The upper church',
      d: 'Panagia Pyrgiotissa, with its pebble mosaic floor and fragments of fresco, standing roofless on the hill.' },
    { n: 'The houses',
      d: 'Five hundred of them on terraces, each with its cistern. Walk up through them rather than along the bottom.' },
    { n: 'The lower church',
      d: 'Taxiarkis, larger, with a bell tower and more of the painted plaster surviving.' },
    { n: 'The walk to Oludeniz',
      d: 'Over the ridge on the Lycian Way, two hours, finishing at the lagoon. The classic first day of the trail.' },
    { n: 'Af Kule',
      d: 'A monastery cut into a cliff face on the headland south of the village, reached by a track and a scramble.' },
    { n: 'The valley vineyards',
      d: 'A few producers in the valley below, and several restaurants doing proper local food away from the Fethiye crowds.' }
  ],
  when: 'April to June and September to November. The hillside is exposed and hot in summer.',
  stay: 'Two hours on the site, two nights if you stay in the valley.',
  move: 'Eight kilometres from Fethiye, a short dolmus or taxi. Uneven stone paths, so proper shoes.',
  eat: 'In the valley below, where several places do a set meze table from their own gardens. Better than anything in Fethiye.'
},

'CAP-kaymakli': {
  intro: [
    'Kaymakli is the second of the Cappadocian underground cities and it is the shallower and wider of the two, with four levels open out of a probable eight, and passages that are lower but rooms that are larger than at Derinkuyu. It is also considerably busier, because it is closer to Nevsehir and the coach parks.',
    'The layout is different in character. Where Derinkuyu goes down a shaft, Kaymakli spreads out horizontally around ventilation chimneys, and the rooms are grouped into what look like household units: a stable at the top level, then living rooms, then storage, then a large church on the second level with a nave and two apses. There are fifty-five ventilation shafts.',
    'The village above is built on top of it and about a hundred houses still use the upper chambers as cellars and stables, which they have never stopped doing. The passages between rooms are narrow and in several places genuinely crawling height, lower than Derinkuyu, and the route is one-way with no alternative exit, which is worth knowing if that is a problem for you.'
  ],
  see: [
    { n: 'The church',
      d: 'On the second level, with a nave, two apses and a raised platform, cut entirely from the rock.' },
    { n: 'The stable',
      d: 'On the first level, with tethering holes cut into the walls, and still used by the village above.' },
    { n: 'The millstone doors',
      d: 'Circular stone discs at the passage junctions, operable only from the inside.' },
    { n: 'The ventilation shafts',
      d: 'Fifty-five of them, around which the whole plan is organised, which is the difference from Derinkuyu.' },
    { n: 'The andesite grinding stone',
      d: 'A large block on the lower level used for crushing copper ore, which suggests smelting went on down here.' },
    { n: 'Derinkuyu',
      d: 'Ten kilometres south, deeper, narrower and better. If you only do one, do that one.' }
  ],
  when: 'Any month. A constant thirteen degrees, which makes it the right thing to do on a hot afternoon.',
  stay: 'Forty-five minutes.',
  move: 'Twenty kilometres from Goreme. Lower passages than Derinkuyu and a one-way route with no second exit.',
  eat: 'Nothing worth stopping for. Go on to Nevsehir or back to Goreme.'
},

'CAP-kayseri': {
  intro: [
    'Kayseri was Caesarea in Cappadocia, a city of about a million and a half under Mount Erciyes, and it is the industrial and commercial centre of central Anatolia. It has a reputation in Turkey for commercial sharpness that it enjoys and makes jokes about, and the airport here is the main way into Cappadocia, which is how most visitors encounter it.',
    'It is worth more than the transit it usually gets. The Seljuk citadel of black volcanic stone sits in the middle of the city, there are several thirteenth-century tomb towers standing in traffic islands, and the Doner Kumbet of 1276 is a twelve-sided carved mausoleum that is one of the best Seljuk tombs in the country. The covered bazaar and the Bedesten are large and working.',
    'Kultepe, twenty kilometres northeast, is the serious archaeology: this was Kanesh, an Assyrian trading colony of the nineteenth century BC, and about twenty-three thousand cuneiform tablets came out of it, which are the earliest written records from Anatolia and consist almost entirely of commercial correspondence. The food is the other reason to stop: pastirma, air-dried spiced beef, is a Kayseri product and the good shops hang it in the window.'
  ],
  see: [
    { n: 'The Doner Kumbet',
      d: 'A twelve-sided carved Seljuk mausoleum of 1276, standing on its own, and the best of its type anywhere.' },
    { n: 'The citadel',
      d: 'Black volcanic stone, Byzantine and Seljuk, in the middle of the city, restored and open.' },
    { n: 'Kultepe',
      d: 'Assyrian Kanesh, twenty kilometres out, where twenty-three thousand cuneiform business letters were found.' },
    { n: 'Pastirma',
      d: 'Air-dried spiced beef, a Kayseri product, sliced to order in the specialist shops in the bazaar.' },
    { n: 'The covered bazaar',
      d: 'Large, working, and selling carpets and copper to Turks rather than to visitors.' },
    { n: 'Mount Erciyes',
      d: 'Thirty-nine hundred metres directly above the city, with a ski resort and a gondola.' }
  ],
  when: 'April to June and September to October. The plateau is at a thousand metres and winters are hard.',
  stay: 'A night, or a few hours between flight and Cappadocia.',
  move: 'Kayseri airport is the main gateway to Cappadocia, with shuttles to Goreme in seventy minutes.',
  eat: 'Pastirma, mantı which Kayseri claims as its own and makes very small, and yaglama, a layered flatbread with meat.'
},

'ALY-kizkalesi': {
  intro: [
    'Kizkalesi is a castle on an island two hundred metres off the Cilician coast, with a second castle on the shore facing it, and the two were connected by a causeway that is now underwater. The island fortress is Armenian, from the twelfth century, built by the kings of Cilician Armenia, and it covers the whole islet with eight towers and a curtain wall.',
    'The name means maiden’s castle and the story is the standard one: a king shut his daughter on the island to escape a prophecy about a snake, and the snake arrived in a basket of fruit. Versions of it attach to half a dozen island castles around the Mediterranean.',
    'You swim or take a boat across, which takes five minutes, and you can walk the walls. The beach between the two castles is sand, which is unusual on this coast, and shallow. Behind it the hills hold a remarkable concentration of Roman and Byzantine sites: Elaiussa Sebaste on the shore, Kanlidivane with a huge collapsed sinkhole surrounded by churches, and the Adamkayalar reliefs cut into a gorge wall.'
  ],
  see: [
    { n: 'The island castle',
      d: 'Twelfth-century Armenian, covering the whole islet with eight towers. Swim or take a boat, five minutes.' },
    { n: 'Korykos, the land castle',
      d: 'On the shore opposite, with reused Roman blocks and inscriptions in the walls, free and open.' },
    { n: 'Kanlidivane',
      d: 'A sinkhole ninety metres across with Byzantine churches round the rim and reliefs on the walls inside.' },
    { n: 'Adamkayalar',
      d: 'Roman funerary reliefs cut into a gorge wall, reached by a steep path, and almost always empty.' },
    { n: 'Elaiussa Sebaste',
      d: 'A Roman city on the shore just east, with a theatre, baths and basilicas, half of it in the fields.' },
    { n: 'The beach',
      d: 'Sand rather than pebbles, shallow, with a castle at each end, which is a combination nowhere else offers.' }
  ],
  when: 'May, June, September and October. The Cilician coast is humid in August.',
  stay: 'Two nights to do the hinterland sites properly.',
  move: 'Sixty kilometres west of Mersin on the coast road. A car for the inland sites.',
  eat: 'Fish on the seafront, and the Mersin tantuni, chopped beef fried on a hot plate and rolled in a thin flatbread.'
},

'BOD-knidos': {
  intro: [
    'Knidos is at the extreme western tip of the Datca peninsula, where the Aegean meets the Mediterranean, and it was one of the six cities of the Dorian Hexapolis. It had two harbours, one on each sea, separated by an isthmus, which meant ships could choose their side according to the wind, and that is why a city existed on a headland with no agriculture behind it.',
    'It was famous for one object: the Aphrodite of Knidos by Praxiteles, made around 350 BC, the first life-size female nude in Greek sculpture, which stood in a circular temple so that it could be seen from all sides. Pliny said it was the finest statue in the world. It is lost, and the circular foundation of its temple is on the site, which is a strange thing to stand next to.',
    'Knidos also produced Eudoxus, the astronomer who built a model of planetary motion using nested spheres, and a sundial of his period has been found here. The site is extensive and little excavated: a theatre above the south harbour, the Round Temple, a Doric stoa, a Byzantine basilica with mosaic floors, and a lighthouse on the point. The drive out along the peninsula spine takes an hour and a half from Datca and is part of it.'
  ],
  see: [
    { n: 'The Round Temple',
      d: 'The circular foundation where the Aphrodite of Praxiteles stood, designed so the statue could be seen from all sides.' },
    { n: 'The two harbours',
      d: 'One on each sea, divided by an isthmus, which is why the city is here at all. Both still usable by small boats.' },
    { n: 'The lower theatre',
      d: 'Above the south harbour, with the sea directly behind the stage, and the seating substantially intact.' },
    { n: 'The Byzantine basilica',
      d: 'With mosaic floors still in place, partly covered in sand, on the terrace above the harbour.' },
    { n: 'The sundial',
      d: 'Associated with Eudoxus, who built the first geometrical model of planetary motion here.' },
    { n: 'The drive out',
      d: 'Ninety minutes along the peninsula spine from Datca, with both gulfs in view for most of it.' }
  ],
  when: 'April to June and September to October. The headland is exposed and there is no shade on the site.',
  stay: 'Two hours, half a day with the drive.',
  move: 'Forty kilometres west of Datca on a single road. A car. The road is paved but slow.',
  eat: 'Two or three simple fish restaurants at the harbour by the site, which is where the boats come in.'
},

'ANT-koprulu': {
  intro: [
    'Koprulu Canyon is a fourteen-kilometre gorge cut by the Kopru river through the Taurus foothills ninety minutes northeast of Antalya, and it is the main whitewater river in Turkey. The water comes out of karst springs so it runs cold and clear all summer when every other river in the region is low, and it holds a steady grade two to three with a few harder drops.',
    'The rafting is a commercial operation at scale: something like a hundred thousand people a year, run in large inflatables with a guide, twelve to fourteen kilometres taking about three hours, with a stop to swim and a lunch included. It is suitable for anyone who can swim and it is genuinely cold water, around twelve degrees in August.',
    'The canyon has more than the river. Oluk Bridge is a Roman arch of the second century standing twenty-seven metres above the water and still carrying a road, and there is a second Roman bridge at Bugrum. The ancient city of Selge is up a track at nine hundred metres, with a theatre cut into the hillside, a stadium and a temple terrace, in a village of about four hundred people who graze goats among the ruins.'
  ],
  see: [
    { n: 'The rafting',
      d: 'Twelve to fourteen kilometres, three hours, grade two to three. Commercial, safe, and the water is twelve degrees.' },
    { n: 'Oluk Bridge',
      d: 'A second-century Roman arch twenty-seven metres above the river, still carrying traffic.' },
    { n: 'Selge',
      d: 'A city at nine hundred metres up a rough track, with a theatre, a stadium and goats grazing in it.' },
    { n: 'The cypress forest',
      d: 'The canyon holds one of the largest stands of Mediterranean cypress in the world, protected as a national park.' },
    { n: 'The trout restaurants',
      d: 'Platforms built over the river at Besconak, serving trout from tanks fed by the river itself.' },
    { n: 'Canyoning',
      d: 'Several operators do the side gorges, which is wetter, harder and more interesting than the main-river rafting.' }
  ],
  when: 'May to September for rafting. The river runs all year but the operators work the summer.',
  stay: 'A full day.',
  move: 'Ninety minutes from Antalya. Operators collect from coastal hotels, which is how most people do it.',
  eat: 'Trout on a platform over the river at Besconak, which is included in most rafting packages and is better than that suggests.'
},

'ANK-tuz-golu': {
  intro: [
    'Lake Tuz is the second largest lake in Turkey and for most of the year it is not a lake. It is a hypersaline pan about eighty kilometres long sitting in a closed basin on the Anatolian plateau, no more than a metre or two deep in winter, and by late summer most of it has evaporated to leave a crust of salt thirty centimetres thick that you can walk out onto.',
    'It supplies around seventy per cent of Turkey’s salt, harvested with machinery from the southern end. The water that remains in the middle of summer is pink, from a halophilic alga and the brine shrimp that eat it, and the combination of white crust, pink water and a flat horizon is what brings photographers.',
    'It is also one of the two main breeding sites for greater flamingos in Turkey, with several thousand pairs nesting on islands in the middle, feeding on the brine shrimp. There is a boardwalk and a visitor point on the Ankara to Aksaray road at the northern end. The crust is sharp, the glare is severe and there is no shade, so sunglasses and shoes rather than sandals.'
  ],
  see: [
    { n: 'Walking out on the salt',
      d: 'From the boardwalk at the northern end, out onto thirty centimetres of crust, from about July to September.' },
    { n: 'The pink water',
      d: 'In late summer, from a halophilic alga and the brine shrimp. Strongest colour in the afternoon.' },
    { n: 'The flamingos',
      d: 'Several thousand breeding pairs on islands in the middle, from April to August. Bring binoculars.' },
    { n: 'The reflections',
      d: 'In spring, when there is a centimetre of water on the crust, the whole surface mirrors. This is the photograph.' },
    { n: 'The salt works',
      d: 'At the southern end, where seventy per cent of Turkey’s salt is harvested, visible from the road.' },
    { n: 'Combining with Cappadocia',
      d: 'It is directly on the Ankara to Cappadocia road, which is how almost everyone sees it.' }
  ],
  when: 'July to September for the salt crust and the pink. April and May for reflections and flamingos.',
  stay: 'An hour and a half.',
  move: 'On the Ankara to Aksaray road, a hundred and five kilometres from Ankara. Park at the signed visitor point.',
  eat: 'Nothing but a tea stand. Sereflikochisar on the road has lokantas.'
},

'BOD-marmaris': {
  intro: [
    'Marmaris is a resort town of about forty thousand in a deep bay ringed by pine-covered mountains, and it is one of the two main package destinations on this coast. It has a large marina, a long waterfront of bars, a Crusader castle on a rock in the middle of it, and a reputation for nightlife that is substantially earned and which determines who comes here.',
    'The bay is the thing that matters. It is almost enclosed, deep, and surrounded by forest to the waterline, and it is the main charter base for the Gokova and Hisaronu gulfs, which are the best sailing water in the country. A week on a gulet or a bareboat out of Marmaris reaches anchorages that have no road to them at all.',
    'The castle, rebuilt by Suleyman in 1522 as the staging point for the attack on Rhodes, holds a small museum and gives the view over the bay. The old town below it is a few lanes of restored stone houses. The better parts of the district are outside the town: Icmeler round the bay, Turunc over the headland, and Bozburun and Selimiye on the peninsula south, which are quiet fishing villages with boatyards.'
  ],
  see: [
    { n: 'The castle',
      d: 'Rebuilt by Suleyman in 1522 as the base for the Rhodes campaign, with a small museum and the bay below.' },
    { n: 'A charter out of the marina',
      d: 'Gulet or bareboat into the Gokova and Hisaronu gulfs, which is what the bay is actually for.' },
    { n: 'Turunc and Icmeler',
      d: 'Round the headland and round the bay, both quieter, both with better water than the town beach.' },
    { n: 'Selimiye and Bozburun',
      d: 'An hour south on the peninsula, with the wooden boatyards and no resort development.' },
    { n: 'The Rhodes ferry',
      d: 'Fifty minutes to Greece, daily in season, which makes an easy day out of the country.' },
    { n: 'Sedir Island',
      d: 'Cleopatra’s Island in the Gokova gulf, with the protected white sand, reached by boat from Camli.' }
  ],
  when: 'May, June, September and October. July and August are hot, full and loud.',
  stay: 'Three nights, or a week afloat.',
  move: 'Dalaman airport, ninety minutes. Dolmus buses to Icmeler and Turunc, a car for the peninsula.',
  eat: 'The marina restaurants for something decent, or head out to Selimiye where the fish is better and cheaper.'
},

'CAP-erciyes': {
  intro: [
    'Mount Erciyes is a stratovolcano of three thousand eight hundred and sixty-four metres standing directly above Kayseri, and it is the reason Cappadocia exists. The tuff that the whole region is carved out of came from eruptions here and at Hasandagi between about nine and three million years ago, which laid down ash hundreds of metres thick across the plateau.',
    'It last erupted around 6880 BC, which is recent enough that a Catalhoyuk wall painting has been interpreted as showing it, though that reading is argued about. It is classed as dormant rather than extinct, with fumarolic activity near the summit.',
    'It is now Turkey’s largest ski resort by lift capacity, with a gondola from the Kayseri suburbs and terrain between twenty-one hundred and three thousand metres, and a season from December to April. In summer the summit is a long scramble with some rock near the top and is best taken with a guide, and the crater rim walk and the alpine meadow below it see very few people.'
  ],
  see: [
    { n: 'The ski area',
      d: 'Turkey’s largest by lift capacity, from twenty-one hundred to three thousand metres, December to April.' },
    { n: 'The gondola',
      d: 'From the Kayseri suburbs to Tekir at twenty-one hundred metres, running in summer as well as winter.' },
    { n: 'The summit',
      d: 'Thirty-eight hundred and sixty-four metres, a long scramble with rock near the top. Take a guide.' },
    { n: 'The fumaroles',
      d: 'Near the summit, which is what keeps the mountain classed as dormant rather than extinct.' },
    { n: 'The view from Cappadocia',
      d: 'Erciyes is the snow peak on the horizon from every viewpoint in Cappadocia, sixty kilometres away.' },
    { n: 'The Sultansazligi marsh',
      d: 'A bird reserve on the plain below, with pelicans and flamingos, and the mountain behind it.' }
  ],
  when: 'December to April for skiing, July to September for the summit. The high ground holds snow into June.',
  stay: 'Two nights in winter, a day in summer.',
  move: 'The gondola from Kayseri, or the road to Tekir. Kayseri airport is twenty-five minutes away.',
  eat: 'The resort restaurants, or back in Kayseri for pastirma and mantı.'
},

'VAN-nemrut-crater': {
  intro: [
    'Nemrut is a volcano above Tatvan at the western end of Lake Van, three thousand and fifty metres high, with a caldera seven kilometres across that holds several lakes. It is not to be confused with Nemrut Dagi in the southeast, which has the statue heads; this is a different mountain with the same name and considerably fewer visitors.',
    'The caldera is the point. A rough road climbs to the rim at about two thousand six hundred metres and drops inside, and in the bottom there is a crescent-shaped cold lake about four kilometres long and a hundred and seventy metres deep, several smaller ones, and a hot lake fed by fumaroles that stays around sixty degrees at the source and is bathed in. There are reeds, birch scrub and grazing in the summer.',
    'The eruption that formed it dammed the drainage and created Lake Van itself, which is why the lake has no outlet and is soda water. The last activity was in 1441. The rim road is snowed shut from October to late June, and in July and August Kurdish families bring flocks up and camp inside the caldera, which is the only development there is.'
  ],
  see: [
    { n: 'The crater lake',
      d: 'Crescent-shaped, four kilometres long, a hundred and seventy metres deep and cold. Inside the caldera.' },
    { n: 'The hot lake',
      d: 'A separate pool fed by fumaroles at about sixty degrees at the source, cooler at the edges, and bathed in.' },
    { n: 'The rim',
      d: 'Twenty-six hundred metres, with the whole caldera inside and Lake Van below on the other side.' },
    { n: 'The connection to Lake Van',
      d: 'This eruption dammed the drainage and created the lake, which is why Van has no outlet and is soda water.' },
    { n: 'The summer camps',
      d: 'Kurdish families with flocks inside the caldera in July and August, which is the only occupation it has.' },
    { n: 'Tatvan and the lake shore',
      d: 'The town below, with the ferry across Lake Van and the road round the southern shore.' }
  ],
  when: 'July to September. The rim road is snowed shut from October until late June and is rough in any month.',
  stay: 'Half a day.',
  move: 'Above Tatvan at the west end of Lake Van. A four-wheel drive or a local minibus; the road is unsurfaced.',
  eat: 'Tatvan has simple places. Van, two hours east, is where the food is.'
},

'TRZ-pokut': {
  intro: [
    'Pokut and Gito are two yayla, summer pasture settlements, on ridges above the Firtina valley in the eastern Black Sea highlands, at around two thousand and twenty-two hundred metres. They are wooden houses built in the Laz and Hemsin manner on stone bases, occupied from June to September by families who bring cattle up and make cheese, and shut for the rest of the year.',
    'They are the reason to come to this part of the country. Ayder, the main tourist base in the valley, has been overbuilt with concrete hotels; Pokut and Gito are what Ayder was. From the ridges you look down on cloud filling the valley below with the Kackar peaks above it, which happens most mornings because of how wet these slopes are.',
    'There is a ridge walk between the two, about two hours, on open pasture with rhododendron and the drop on both sides. A handful of the houses in each have been fitted out as guesthouses with shared rooms and a set dinner, and staying the night is the whole point, because the cloud and the light are a dawn and dusk business. The access tracks are unsurfaced, steep and require a four-wheel drive or a local minibus.'
  ],
  see: [
    { n: 'The ridge walk',
      d: 'Two hours between the two yayla on open pasture with the valley on both sides. The best short day in the range.' },
    { n: 'The cloud inversion',
      d: 'Fills the valley below most mornings, with the Kackar peaks above it. The reason to stay the night.' },
    { n: 'The wooden houses',
      d: 'Laz and Hemsin construction on stone bases, occupied June to September and shut the rest of the year.' },
    { n: 'The cheese making',
      d: 'Still done up here in the summer. Kolot and Minci, which are specific to these valleys.' },
    { n: 'Staying over',
      d: 'A handful of houses take guests, shared rooms and a set dinner. Book ahead; there are very few beds.' },
    { n: 'Sal and Hazindak',
      d: 'Two further yayla on the same system of ridges, smaller again, with almost no visitors at all.' }
  ],
  when: 'July to September. Snow closes the tracks until late June and the houses are empty outside the season.',
  stay: 'One or two nights, which is what makes it worth the journey.',
  move: 'An hour above Ayder on an unsurfaced track. A four-wheel drive or a local minibus arranged from Ayder or Camlihemsin.',
  eat: 'Muhlama, cornmeal with butter and Kolot cheese, made in the house you are staying in, which is the right version.'
},

'IZM-priene': {
  intro: [
    'Priene is the best surviving example of a Greek city laid out on a grid, and it matters for that reason specifically. It was rebuilt from scratch in the fourth century BC on a new site, which meant the planners could apply the Hippodamian grid without compromise: streets at right angles, blocks of equal size, and the public buildings slotted into the grid rather than placed on axes.',
    'It sits on terraces under a cliff with a four-hundred-metre acropolis rock above it, and because the harbour silted up and the city was abandoned early, nothing was built over it. The bouleuterion is the best preserved council chamber in the Greek world: a square room with seating on three sides for about six hundred and forty, with an altar in the middle, and it is almost entirely intact.',
    'The Temple of Athena Polias was designed by Pytheos, who also built the Mausoleum at Halicarnassus, and he wrote a treatise on it that Vitruvius used, which makes this temple one of the canonical sources for the Ionic order. Five columns have been re-erected. The theatre has five marble thrones for officials in the front row and the whole site is in pine woods, which makes it the most pleasant of the three Ionian cities to walk.'
  ],
  see: [
    { n: 'The bouleuterion',
      d: 'The best preserved Greek council chamber anywhere, seating about six hundred and forty on three sides.' },
    { n: 'The Temple of Athena Polias',
      d: 'By Pytheos, who wrote the treatise Vitruvius used. Five columns re-erected, and canonical for the Ionic order.' },
    { n: 'The grid',
      d: 'Walk a street end to end. This is the clearest surviving example of Greek town planning on a grid.' },
    { n: 'The theatre',
      d: 'With five marble thrones for officials in the front row, and the stage building partly standing.' },
    { n: 'The acropolis rock',
      d: 'Four hundred metres above, with a steep path up and the whole Meander plain from the top.' },
    { n: 'The pine woods',
      d: 'The site is in forest, which gives shade, and makes it the easiest of the three to visit in heat.' }
  ],
  when: 'April to June and October. Shadier than Miletus or Didyma, but the terraces are steep.',
  stay: 'Two hours.',
  move: 'Near Gullubahce, a hundred kilometres south of Izmir. Do it with Miletus and Didyma in one day by car.',
  eat: 'Gullubahce village at the bottom of the hill, or bring a picnic for the pine woods.'
},

'TRZ-rize': {
  intro: [
    'Rize is the centre of Turkish tea. The province grows essentially all of it, on terraces that cover every slope from the shoreline up to about a thousand metres, and the industry was created deliberately in the 1930s and 1940s to give the eastern Black Sea an economy after the Greek population left and the citrus trade collapsed.',
    'The climate is the reason it works: over two metres of rain a year, high humidity, acidic soil and no frost, which is as close to Assam conditions as Turkey gets. Picking is by hand, three times a year from May to September, and it is still largely a smallholder business with families bringing sacks to collection points. Turkey drinks almost all of it; very little is exported.',
    'The hills behind the city are the visit. The Ziraat tea garden above Rize has a terrace looking down over the terraces and the sea, the Caykur research institute explains the processing, and the villages inland, Camlihemsin and the Firtina valley, run up into the Kackar. The tea is drunk strong from tulip glasses, double-brewed in a stacked pot, and refusing a glass is harder than accepting it.'
  ],
  see: [
    { n: 'The Ziraat tea garden',
      d: 'On the hill above the city, with a terrace over the plantations and the Black Sea. Free, and the view is the point.' },
    { n: 'A working plantation',
      d: 'Terraces from the shore to a thousand metres. Several estates take visitors during picking, May to September.' },
    { n: 'The Caykur factory',
      d: 'The state producer, which explains the withering, rolling, oxidising and firing. Arrange in advance.' },
    { n: 'The double pot',
      d: 'Watch how it is brewed: concentrate in the upper pot, water below, diluted to taste in a tulip glass.' },
    { n: 'The Firtina valley',
      d: 'Inland from Ardesen, with Zil Kale, the stone bridges and the road up to Ayder and the yayla.' },
    { n: 'Rize castle',
      d: 'Byzantine, on the hill in the city, small, with a tea garden inside the walls.' }
  ],
  when: 'May to September for the picking. Rain is likely in every month of the year here.',
  stay: 'One night, as a stop on the way inland.',
  move: 'An hour east of Trabzon on the coast road. A car for the hills; the coast has frequent buses.',
  eat: 'Hamsi, the Black Sea anchovy, fried in cornmeal, and muhlama. Both are in every restaurant on this coast.'
},

'IST-rumeli-hisari': {
  intro: [
    'Rumeli Hisari was built in 1452 in four months on the European shore at the narrowest point of the Bosphorus, directly opposite the older Anadolu Hisari, and its purpose was to close the strait before the siege of Constantinople the following year. Mehmet II is said to have designed the layout himself and the three main towers were each built by one of his viziers in competition.',
    'It worked. Guns in the shore tower could reach the Asian side, which meant no ship could pass without permission, and cutting the Genoese supply route from the Black Sea was a major part of why the siege succeeded. A Venetian ship that tried to run it was sunk and its crew executed on the shore.',
    'The fortress is substantially intact: three large towers up to twenty-eight metres, thirteen small ones, and a curtain wall running down to the water. It has been closed for restoration more often than it has been open over the last decade, so check before going. The village of Rumeli Hisari below it is one of the best on the Bosphorus, with fish restaurants on the waterfront under the walls and the second bridge directly overhead.'
  ],
  see: [
    { n: 'The three great towers',
      d: 'Up to twenty-eight metres, each built by a different vizier in competition, in four months in 1452.' },
    { n: 'The shore battery',
      d: 'At the water, where the guns that closed the strait were, with the Asian fortress seven hundred metres across.' },
    { n: 'Anadolu Hisari',
      d: 'The 1394 fortress directly opposite on the Asian side, smaller and older, and the other half of the pincer.' },
    { n: 'The waterfront village',
      d: 'Fish restaurants under the walls with the second bridge overhead, and one of the better Bosphorus evenings.' },
    { n: 'The Bosphorus narrows',
      d: 'Seven hundred metres across here, with tankers passing close enough to read. Watch the current.' },
    { n: 'Emirgan park',
      d: 'Ten minutes south, with the tulip festival in April and three restored Ottoman pavilions.' }
  ],
  when: 'Any month, but check whether the fortress is open; it is closed for restoration frequently.',
  stay: 'An hour and a half, plus a long lunch below.',
  move: 'Buses up the European shore from Kabatas, about forty minutes, or a ferry to Emirgan and a short walk.',
  eat: 'Fish at one of the waterfront places under the walls, which is the real reason to come this far up the strait.'
},

'IST-rustem-pasa': {
  intro: [
    'The Rustem Pasha Mosque is the best tiled interior in Istanbul and most visitors to the Spice Bazaar walk directly past the staircase that leads to it. It was built by Sinan in 1563 for Rustem Pasha, grand vizier and son-in-law of Suleyman, who had made an enormous fortune, and the money went on Iznik tile at a density that was not repeated.',
    'It is raised on a platform above a row of shops, which was the standard way of funding a mosque, and you go up an inconspicuous staircase from the street. That raised position means the prayer hall gets light from all four sides. It is small, roughly square, with a dome on four semi-domes and octagonal piers.',
    'The tile covers the walls, the piers, the mihrab, the minbar and the porch, and it dates from the single best decade of the Iznik kilns, when the coral red had just been achieved and the palette was at its widest. The designs are not repeated: panels of tulips, carnations, hyacinths and plum blossom, some drawn as single large compositions across many tiles. There is no entry fee and there is usually nobody in it.'
  ],
  see: [
    { n: 'The tile panels',
      d: 'From the best decade of the Iznik kilns, with the coral red, and no two panels the same.' },
    { n: 'The porch tiling',
      d: 'Under the entrance arcade, which is where the largest single compositions are and where the light is best.' },
    { n: 'The mihrab',
      d: 'Tiled rather than carved, with a panel of plum blossom either side that is the finest thing in the building.' },
    { n: 'The light',
      d: 'Raised above the shops, so windows on all four sides. Mid-morning puts the sun on the tile.' },
    { n: 'The staircase',
      d: 'Inconspicuous, off Hasircilar Caddesi behind the Spice Bazaar, and the reason nobody finds this mosque.' },
    { n: 'The shops below',
      d: 'The rents paid for the building and still do, which is the Ottoman financing model in one structure.' }
  ],
  when: 'Any month. Mid-morning for the light. Closed to visitors during the five prayers.',
  stay: 'Thirty minutes, and it will be worth more of your attention than that.',
  move: 'Eminonu tram, then into the lanes behind the Spice Bazaar. Look for the staircase on Hasircilar Caddesi.',
  eat: 'The food streets around it, Hasircilar and Tahtakale, or a fish sandwich at Eminonu pier.'
},

'ANT-saklikent': {
  intro: [
    'Saklikent is a slot canyon eighteen kilometres long cut by a tributary of the Esen river through the Akdaglar limestone, and at its narrowest it is a few metres wide with walls two hundred metres high. The name means hidden city. It was only properly explored in the 1990s and about four kilometres of it is accessible.',
    'Getting in involves wading. A boardwalk bolted to the cliff takes you to the point where the side stream comes out of the rock at full force, and from there you cross the river, which in early season is thigh deep, fast and about ten degrees because it is karst spring water. There are ropes across the worst of it. After that you walk up the gravel bed between the walls.',
    'The water level determines everything. From November to about April the canyon is closed because the river fills it. In May and June it is high and the crossing is genuinely difficult. By August it is low enough that most of the walk is dry gravel, which is easier and less interesting. The restaurants at the entrance are built on platforms over the river and serve trout, which is the standard end to the visit.'
  ],
  see: [
    { n: 'The river crossing',
      d: 'Thigh deep and fast in early season, with ropes. Ten degrees, because it comes straight out of the limestone.' },
    { n: 'The boardwalk',
      d: 'Bolted to the cliff above the water for the first few hundred metres, which is how you get to the crossing.' },
    { n: 'The narrows',
      d: 'A few metres wide with two hundred metres of wall above, and daylight only directly overhead.' },
    { n: 'The gravel bed walk',
      d: 'Four kilometres up the canyon beyond the crossing, which almost nobody does all of.' },
    { n: 'The mud baths',
      d: 'Grey clay from the canyon walls, which people coat themselves in. Cheerfully silly and harmless.' },
    { n: 'The platform restaurants',
      d: 'Built over the river at the entrance, serving trout, which is the standard lunch and is good.' }
  ],
  when: 'May to October. Closed November to April when the river is high. June for the water, August for the walking.',
  stay: 'Three hours.',
  move: 'Fifty kilometres east of Fethiye. Shoes you can swim in; the gravel is sharp and sandals come off in the current.',
  eat: 'Trout on the platforms at the entrance, with your feet over the water.'
},

'IZM-sardis': {
  intro: [
    'Sardis was the capital of Lydia and the Lydians invented coinage. The first standardised metal currency, electrum coins stamped with a lion’s head, was struck here in the seventh century BC, which is why the city matters out of all proportion to what is visible. Croesus, who was proverbially rich, ruled from here until Cyrus took it in 547 BC.',
    'The gold came out of the Pactolus stream, which runs through the site and carried electrum dust down from Mount Tmolus. The refinery where it was separated has been excavated, with the cupellation hearths and the crucibles, and it is on the main part of the site next to the stream.',
    'Two large structures dominate. The Temple of Artemis, fourth century BC and never finished, is the fourth largest Ionic temple ever built, with two columns standing and the rest in drums across a field. The gymnasium complex, with its marble court facade re-erected by the Harvard excavation in the 1960s, is spectacular and slightly contentious as a reconstruction. Next to it is the largest ancient synagogue found anywhere, with its mosaic floor and donor inscriptions, which shows a Jewish community of real wealth in the third century AD.'
  ],
  see: [
    { n: 'The Marble Court',
      d: 'The gymnasium facade, re-erected in the 1960s to full height, and the most striking thing on the site.' },
    { n: 'The synagogue',
      d: 'The largest ancient synagogue known, third century, with its mosaic floor and the donors’ names in the paving.' },
    { n: 'The Temple of Artemis',
      d: 'The fourth largest Ionic temple ever begun, never finished, with two columns standing in a field of drums.' },
    { n: 'The gold refinery',
      d: 'Where electrum from the stream was separated, with the hearths excavated. This is where coinage comes from.' },
    { n: 'The Byzantine shops',
      d: 'A row along the main road with their counters, stock and in one case a painted shop sign surviving.' },
    { n: 'Bin Tepe',
      d: 'The Lydian royal tumuli ten kilometres north, including the mound of Alyattes, Croesus’s father, sixty metres high.' }
  ],
  when: 'April to June and October. Two separate site areas a kilometre apart, both on one ticket.',
  stay: 'Two and a half hours.',
  move: 'Ninety kilometres east of Izmir near Salihli. A car, or a bus to Sart village and walk.',
  eat: 'Salihli has lokantas. The area grows sultanas and they are sold at the roadside.'
},

'ANT-side': {
  intro: [
    'Side is a Hellenistic and Roman city on a peninsula, and the unusual thing about it is that the modern village was built inside the ruins. The streets of the resort run between the ancient streets, hotels back onto the agora, and the main road into the village passes under a Roman gate and along a colonnaded avenue. It makes for a strange and quite effective mixture.',
    'The theatre is the largest in this part of Anatolia, holding fifteen to twenty thousand, and it is unusual in being built up on vaults rather than cut into a hillside, because the peninsula is flat. The Temple of Apollo at the tip of the point has five columns re-erected on the shore, directly facing the sunset, which is the image of Side and is deservedly popular at seven in the evening.',
    'The museum is in the Roman baths, which is the best use of a bath building anywhere on this coast, and it holds the sculpture from the site. The agora next to it has a circular temple of Tyche in the middle and, next door, a public latrine of twenty-four seats with its marble bench intact, which tells you more about Roman daily life than most temples do.'
  ],
  see: [
    { n: 'The Temple of Apollo',
      d: 'Five columns re-erected at the tip of the point, facing west over the water. Go at sunset and accept the crowd.' },
    { n: 'The theatre',
      d: 'Fifteen to twenty thousand seats on vaults rather than a hillside, which is rare and visible in the structure.' },
    { n: 'The museum in the baths',
      d: 'The site sculpture displayed in the Roman bath rooms, which is the right building for it.' },
    { n: 'The agora latrine',
      d: 'Twenty-four marble seats with the flushing channel, intact, and more informative than it sounds.' },
    { n: 'The colonnaded street',
      d: 'The main approach, with the Vespasian monument and the nymphaeum at the gate, and the modern road running on it.' },
    { n: 'Manavgat falls',
      d: 'Ten kilometres inland, a broad low waterfall on the river, with tea gardens, and busy with Turkish visitors.' }
  ],
  when: 'April to June and September to October. July and August are hot and the village is full.',
  stay: 'Half a day for the site, two nights if you stay in the village.',
  move: 'Seventy-five kilometres east of Antalya. The village is pedestrian inside the ancient gate.',
  eat: 'Fish on the western shore facing the sunset, which costs more than it should and has the view.'
},

'IZM-sirince': {
  intro: [
    'Sirince is a hill village eight kilometres above Selcuk, and it was Greek until 1923. The houses are the Aegean type in cut stone with whitewash and timber, built up a steep slope in two clusters round two churches, and when the population was exchanged the village emptied and then slowly filled again with Muslims from Thessaloniki.',
    'It made its living on wine and olive oil and still does, after a fashion. The fruit wine the village now sells, in large quantities, is a post-1990s invention aimed at visitors rather than a tradition, and it is sweet. The actual local product is the olive oil and the grape wine from the hillsides, and the better places will give you the latter.',
    'In 2012 the village acquired an unexpected notoriety when it was identified on the internet as a place that would survive the supposed Mayan apocalypse, and several thousand people turned up. It has otherwise become a weekend destination from Izmir, which means it is busy on Saturdays and quiet on Tuesdays. The two churches, St John the Baptist of 1805 and the upper Virgin Mary church, are both open and both in poor repair.'
  ],
  see: [
    { n: 'St John the Baptist',
      d: 'The 1805 church at the bottom of the village, used as a mosque for a period, with its frescoes partly surviving.' },
    { n: 'The stone houses',
      d: 'Up the slope in two clusters, many now small hotels, and the upper lanes are quieter than the market street.' },
    { n: 'The olive oil',
      d: 'The genuine local product, pressed from the surrounding hillsides, and sold at several of the houses.' },
    { n: 'The upper church',
      d: 'The Virgin Mary church at the top, roofless and unrestored, with the best view back down over the roofs.' },
    { n: 'The hillside walk',
      d: 'Tracks out through the olives and vines above the village, which almost no weekend visitor takes.' },
    { n: 'Ephesus and Selcuk',
      d: 'Eight kilometres below, which is why most people are here, and Sirince is the better place to sleep.' }
  ],
  when: 'April to June and September to November. Weekdays; Saturday is a day trip from Izmir.',
  stay: 'A night, as a base for Ephesus.',
  move: 'Eight kilometres uphill from Selcuk on a winding road. Dolmus buses run, or a short taxi.',
  eat: 'A meze table at one of the stone-house restaurants, with the hill wine rather than the fruit wine.'
},

'ANT-termessos': {
  intro: [
    'Termessos is a Pisidian city on a mountain shelf at about a thousand metres thirty kilometres from Antalya, and it is the only city in the region Alexander failed to take. He arrived in 333 BC, looked at the approach, and went round. The site is reached by a steep road and then a thirty-minute climb through pine forest, which is why it is empty.',
    'The Pisidians were a mountain people who were never properly Hellenised and never fully absorbed by Rome, and the city reflects that: the architecture is Greek in form but the siting is defensive to the point of inconvenience, on a saddle between two peaks with cliffs on three sides.',
    'The theatre is the reason to make the climb. It is cut into the slope at the edge of the shelf, the stage building has gone, and what you look at from the seats is a four-hundred-metre drop and the Gulf of Antalya thirty kilometres away. The necropolis above it is extraordinary: hundreds of sarcophagi, many of them tipped over and broken open by earthquake and by robbers, lying at all angles in the pine woods with carved lids and inscriptions.'
  ],
  see: [
    { n: 'The theatre',
      d: 'Cut at the edge of the shelf, with the stage building gone and a four-hundred-metre drop and the sea behind it.' },
    { n: 'The upper necropolis',
      d: 'Hundreds of sarcophagi tipped over among the pines at all angles, with their carved lids beside them.' },
    { n: 'The gymnasium',
      d: 'Standing to two storeys in places, roofless, with the walls among the trees and nobody else there.' },
    { n: 'The tomb of Alcetas',
      d: 'A rock-cut tomb with a relief of a horseman, for one of Alexander’s generals who died here in 319 BC.' },
    { n: 'The cisterns',
      d: 'Five large rock-cut cisterns on the saddle, which is how a city on a waterless shelf survived a siege.' },
    { n: 'The climb',
      d: 'Thirty minutes up through pine forest from the car park, steep, and the reason the site is usually empty.' }
  ],
  when: 'April to June and September to November. The climb is hard work in summer heat.',
  stay: 'Three hours including the walk up and down.',
  move: 'Thirty kilometres northwest of Antalya, then nine kilometres up a side road, then a thirty-minute climb on foot.',
  eat: 'Nothing at the site. Antalya, or the trout places at Guver on the way back.'
},

'IST-asian-bosphorus': {
  intro: [
    'The Asian shore of the Bosphorus from Uskudar north to Beykoz is a string of villages that were summer retreats for the Ottoman elite and are now residential suburbs, and the whole stretch is where Istanbul goes when it wants a day out of the city without leaving it.',
    'The sequence is worth knowing. Uskudar has two large Sinan mosques and a waterfront with the Maiden’s Tower off it. Kuzguncuk is one street of painted wooden houses with a synagogue, a church and a mosque within two hundred metres, which is the most photographed thing on this side. Beylerbeyi has a small imperial palace of 1865 on the water. Cengelkoy is known for its small cucumbers and its tea gardens. Kanlica makes yoghurt, sold with icing sugar, which ferries stop for. Anadolu Kavagi at the top is the last village before the Black Sea.',
    'The way to do it is not to drive, because the shore road is slow and parking is impossible. Take the long ferry up from Eminonu, which stops at several of them, or use the shore buses and walk between the villages, which is a good day on foot with a tea garden every two kilometres.'
  ],
  see: [
    { n: 'Kuzguncuk',
      d: 'One street of painted wooden houses with a synagogue, a church and a mosque within two hundred metres.' },
    { n: 'Beylerbeyi Palace',
      d: 'An 1865 imperial summer palace on the water under the first bridge, small enough to see properly in an hour.' },
    { n: 'Cengelkoy',
      d: 'Tea gardens on the water, the small local cucumbers, and the Huseyin Avni Pasa mansion.' },
    { n: 'Kanlica yoghurt',
      d: 'Sold with icing sugar at the ferry pier, which is a specific institution the boats stop for.' },
    { n: 'Anadolu Kavagi',
      d: 'The last village before the Black Sea, where the long ferry turns, with fish lunch and a hill fort above.' },
    { n: 'Uskudar’s Sinan mosques',
      d: 'The Mihrimah Sultan and the Atik Valide, both by Sinan, both free and both nearly empty of visitors.' }
  ],
  when: 'April to June and September to October. The long ferry runs less often in winter.',
  stay: 'A full day.',
  move: 'The long Bosphorus ferry from Eminonu, or the Marmaray tunnel to Uskudar and shore buses north.',
  eat: 'Kanlica yoghurt on the ferry, lunch at Anadolu Kavagi, and midye dolma from a cart at Cengelkoy on the way back.'
},

'IZM-bergama-asklepion': {
  intro: [
    'The Asklepion at Pergamon was one of the three great healing sanctuaries of the ancient world, along with Epidaurus and Kos, and Galen, who was the most influential physician in Europe for fourteen hundred years, trained here before going to Rome. It operated for something like eight hundred years.',
    'The treatment was a programme rather than a procedure. Patients arrived down a colonnaded sacred way a kilometre long from the city, were assessed, and were then put through a regime of bathing in the sacred spring, diet, exercise, mud, theatre, and sleeping in a dormitory where they were expected to dream. The dreams were interpreted the next morning and the treatment prescribed from them.',
    'The structure that makes this vivid is the tunnel. An eighty-metre vaulted passage runs from the main courtyard to the circular treatment building, with holes in the roof, and the accepted explanation is that priests spoke through them to patients walking below, who had been given water from the spring and were in a suggestible frame of mind. You walk through it. There is also a theatre for three and a half thousand, used as part of the therapy, and the spring still runs.'
  ],
  see: [
    { n: 'The tunnel',
      d: 'Eighty metres of vaulted passage with holes in the roof the priests spoke through. Walk it.' },
    { n: 'The sacred spring',
      d: 'Still running, in the courtyard, and the centre of the whole treatment regime.' },
    { n: 'The theatre',
      d: 'Three and a half thousand seats, used as therapy rather than entertainment, which is the interesting part.' },
    { n: 'The circular treatment building',
      d: 'At the end of the tunnel, two storeys, where the dream-sleep and the interpretation happened.' },
    { n: 'The sacred way',
      d: 'The colonnaded approach from the city, a kilometre long, with the columns partly re-erected.' },
    { n: 'The Pergamon acropolis',
      d: 'Up the cable car, with the steepest theatre in the ancient world. Same ticket district, different site.' }
  ],
  when: 'April to June and October. Little shade and the courtyard holds heat.',
  stay: 'An hour and a half.',
  move: 'In the lower town at Bergama, a kilometre from the acropolis cable car and inside a military zone boundary, so follow the signs.',
  eat: 'Bergama town, around the Red Basilica, which has several small lokantas.'
},

'ANT-chimaera': {
  intro: [
    'The Chimaera is a hillside above Cirali where natural gas comes out of the rock through about twenty vents and burns continuously. It has done so for at least two and a half thousand years: ancient sailors used it as a navigation mark, and the fire-breathing Chimaera of myth, which Bellerophon killed from the back of Pegasus, is located here in several classical sources.',
    'The gas is mostly methane with some hydrogen, and the current explanation involves serpentinisation reactions in the rock below, which generate hydrogen that keeps the flames alight even after rain. Individual vents go out and new ones open, so the pattern on the hillside changes over years.',
    'The practical experience is a half-hour walk up a stone path from the road, three hundred metres of ascent, arriving at a terrace with fire coming out of the ground in a dozen places. You can boil a kettle on it and people do; there is usually someone making tea. The flames are two to three times brighter after dark, which is why going at dusk and walking down with a torch is the right way to do it, and that is also when the Olympos valley empties of day trippers.'
  ],
  see: [
    { n: 'The vents after dark',
      d: 'Twenty-odd flames coming out of bare rock, much brighter once the light goes. Walk up at dusk.' },
    { n: 'Boiling a kettle on it',
      d: 'People do, and someone usually has one going. It is the obvious thing to do and it works.' },
    { n: 'The Byzantine church ruin',
      d: 'On the terrace beside the flames, built because the site was treated as significant for a long time.' },
    { n: 'The walk',
      d: 'Half an hour, three hundred metres up a stone path from the road. Take a torch for coming down.' },
    { n: 'The myth',
      d: 'Bellerophon and the Chimaera are located here in several ancient sources, and the reason is on the hillside.' },
    { n: 'Olympos below',
      d: 'The Lycian city in the gorge seven kilometres away, with the beach, and the same ticket district.' }
  ],
  when: 'Any month. Cool weather is better for the walk. Dusk, always.',
  stay: 'Two hours including the walk both ways.',
  move: 'Seven kilometres from Cirali. Minibuses run up at dusk from the village, or walk the road and the path.',
  eat: 'Back at Cirali, where the pensions do a set dinner, which is how the valley works.'
},

'TRZ-firtina': {
  intro: [
    'The Firtina valley runs south from Ardesen on the Black Sea coast into the Kackar mountains, and it is the wettest and greenest valley in Turkey. The name means storm. It gets well over two metres of rain a year, which produces temperate cloud forest of beech, spruce and chestnut with rhododendron understorey, and the cloud sits in the valley for days at a time.',
    'It is a Hemsin valley, which matters culturally: the Hemsinli are an Armenian-descended Muslim group with their own language, dress and music, and the valley’s architecture is theirs. There are a dozen Ottoman-period stone arch bridges across the river, single-span and humpbacked, several of them still the only crossing, and they are the characteristic thing to look for.',
    'Zil Kale is the building to see: a Genoese or Byzantine castle on a spur fifty metres above the river with forest on every side, three storeys of it standing, reached by a short steep path. Above the valley head the tracks go up to the yayla at Pokut, Gito and Kavron, and the Kackar traverse starts from Yukari Kavron. Camlihemsin is the village at the junction and the practical base.'
  ],
  see: [
    { n: 'Zil Kale',
      d: 'A castle on a spur above the river with forest on all sides, three storeys standing, and a short steep path up.' },
    { n: 'The arch bridges',
      d: 'A dozen Ottoman single-span stone bridges across the river, humpbacked, several still the only crossing.' },
    { n: 'The cloud forest',
      d: 'Beech, spruce and chestnut with rhododendron, which exists because of two metres of rain a year.' },
    { n: 'Camlihemsin',
      d: 'The village at the valley junction, with the Hemsin culture, the music and the practical base for everything above.' },
    { n: 'The yayla tracks',
      d: 'Up to Pokut, Gito and Kavron, unsurfaced and steep, and the best of this part of the country.' },
    { n: 'The honey',
      d: 'Rhododendron honey, mildly toxic in quantity, which is a genuine local product and sold in the villages.' }
  ],
  when: 'July to September. Rain is likely in every month and the high tracks are snowed shut until late June.',
  stay: 'Two nights, based at Camlihemsin or in a yayla above.',
  move: 'Ninety minutes east of Trabzon to Ardesen, then up the valley. A four-wheel drive for the yayla roads.',
  eat: 'Muhlama, and the local trout. Several places on the river at Camlihemsin.'
},

'KAC-ishan': {
  intro: [
    'The Georgian churches of Tao-Klarjeti are scattered across the valleys of Artvin and Erzurum provinces, in what was the medieval Georgian kingdom of Tao before the Ottomans took it, and there are about a dozen significant ones. They date from the eighth to the eleventh centuries, they are built in cut stone with blind arcading and conical domes, and almost all of them are in villages with no tourism at all.',
    'Ishan is the best. It is a tenth-century church on a shelf above the Oltu valley, with an apse arcade of carved stone, an inscription, fragments of fresco including a vision of Zechariah in the dome, and a village of about forty people around it. It was used as a mosque for a period and has been consolidated rather than restored.',
    'The others are worth the driving if this interests you. Oshki, now Osk Vank, is the largest, with four facades of carved relief and a village built into the ruins. Khakhuli at Bagbasi is tenth century and nearly intact. Bana, Parkhali and Tbeti are all in remote valleys on rough roads. The region is mountainous, the driving is slow, and most of these need a full day each from Yusufeli or Artvin.'
  ],
  see: [
    { n: 'Ishan',
      d: 'Tenth century on a shelf above the Oltu valley, with a carved apse arcade and fresco fragments in the dome.' },
    { n: 'Osk Vank',
      d: 'The largest of them, with carved relief on four facades, and a village living in and around the ruins.' },
    { n: 'Khakhuli',
      d: 'At Bagbasi, tenth century and nearly intact, used as a mosque, which is why it survived.' },
    { n: 'Parkhali',
      d: 'At Barhal in the Kackar foothills, a tenth-century basilica still in use as a mosque, and the easiest to reach.' },
    { n: 'The carving',
      d: 'Blind arcading, interlace and figure reliefs, which are specifically Georgian and unlike anything else in Turkey.' },
    { n: 'The driving',
      d: 'Slow mountain roads through the Coruh and Oltu valleys, which is a large part of what you came for.' }
  ],
  when: 'June to September. The valleys are snowed in in winter and the roads are rough in any season.',
  stay: 'Three days to see four or five of them properly.',
  move: 'Fly to Erzurum or Batumi. A car, ideally with high clearance. Villages have no services, so carry water and fuel.',
  eat: 'Yusufeli and Artvin have simple places. Carry food for the days out.'
},

'BUR-green-tomb': {
  intro: [
    'The Green Mosque and Green Tomb at Bursa were built between 1419 and 1424 for Mehmet I, and they are the high point of the early Ottoman style before it absorbed Byzantine ideas about domes. The complex also includes a madrasa, a soup kitchen and a bath, which is the standard Ottoman foundation pattern.',
    'The tomb is the thing. It is a hexagonal building on a terrace above the mosque, faced outside in turquoise tile which is where the name comes from, and inside it is lined with tilework in turquoise, blue and yellow to a density that was not attempted again. Mehmet’s own sarcophagus is tiled over its entire surface with a calligraphic frieze, and his children are in smaller ones around it. The light through the stained glass puts colour on the floor.',
    'The mosque below is organised on the reverse T plan, with a central domed hall, a mihrab recess, and side rooms for travellers, which is a dervish-lodge arrangement rather than a congregational one. The mihrab is tiled to five metres. The carved wooden doors and window shutters are original. Together the two buildings take forty-five minutes and are the best reason to come to Bursa.'
  ],
  see: [
    { n: 'The Green Tomb interior',
      d: 'Lined in turquoise, blue and yellow tile, with Mehmet I’s sarcophagus tiled over its whole surface.' },
    { n: 'The stained glass',
      d: 'In the tomb, throwing coloured light onto the floor, which is best in the late morning.' },
    { n: 'The Green Mosque mihrab',
      d: 'Tiled to five metres, in a palette the Ottomans did not attempt again at this density.' },
    { n: 'The reverse T plan',
      d: 'A dervish-lodge arrangement rather than a congregational mosque, with rooms for travellers off the main hall.' },
    { n: 'The carved doors',
      d: 'Original fifteenth-century walnut, inlaid, on the main entrance and the side rooms.' },
    { n: 'The Turkish and Islamic Art Museum',
      d: 'In the madrasa of the same complex, with Iznik tile, manuscripts and Ottoman dress.' }
  ],
  when: 'Any month. Mid-morning for the glass. Closed to visitors during the five prayers.',
  stay: 'Forty-five minutes for both.',
  move: 'In the Yesil district of Bursa, a short taxi or a walk uphill from the Great Mosque.',
  eat: 'Iskender kebab in the centre, or the candied chestnuts which are the Bursa product.'
},

'PAM-afrodisias-museum': {
  intro: [
    'The Sebasteion at Aphrodisias was a temple complex to Aphrodite and the Julio-Claudian emperors, built between about AD 20 and 60, and it consisted of two three-storey colonnades flanking a processional way, with carved relief panels filling the spaces between the columns on the upper two levels. There were about a hundred and ninety of them and around eighty survive.',
    'They are the best single body of Roman imperial relief sculpture outside Rome, and they are more interesting than the Roman ones because they were made locally, by Greek sculptors in a provincial city, interpreting imperial propaganda in their own idiom. The subjects are mixed: Greek myth on one level, imperial conquest and personified provinces on the other, with Claudius fighting Britannia and Nero with Armenia.',
    'They survived because the building collapsed in an earthquake and the panels fell face down into mud, which protected the surfaces, and they were excavated from 1979. They are now in the Aphrodisias museum on the site, displayed in the order they stood in, with the missing panels left as gaps so the sequence is legible. The museum is included in the site ticket and should be seen before the ruins rather than after.'
  ],
  see: [
    { n: 'Claudius and Britannia',
      d: 'The emperor subduing a personified Britain, which is the panel most often reproduced and is startling in person.' },
    { n: 'Nero and Armenia',
      d: 'The same composition with a different province, which is how the propaganda formula worked.' },
    { n: 'The myth panels',
      d: 'On the lower of the two relief levels: Leda, Prometheus, the labours of Herakles, in local Greek style.' },
    { n: 'The display sequence',
      d: 'Set out in the order they stood in, with gaps for the missing panels, so you read it as a programme.' },
    { n: 'The surfaces',
      d: 'Sharp, because the panels fell face down into mud and were not weathered for nineteen centuries.' },
    { n: 'The sculptors’ workshop',
      d: 'Out on the site, with unfinished pieces, which shows where all this came from.' }
  ],
  when: 'April to June and October. The museum is indoors and is the right place to be at midday.',
  stay: 'An hour and a half, within a three-hour visit to the site.',
  move: 'On the Aphrodisias site, included in the ticket. See it first, then walk the city.',
  eat: 'Geyre village at the gate has simple places doing gozleme.'
},

'TRZ-trabzon': {
  intro: [
    'Trabzon was Trebizond, and after the Fourth Crusade it was the capital of an empire: the Komnenos dynasty held it from 1204 until 1461, eight years after Constantinople fell, which makes it the last Byzantine state to go. It was the Black Sea end of the Silk Road and it traded with Persia and Russia for centuries.',
    'The Hagia Sophia, two kilometres west of the centre, is the building that survives from that period: a thirteenth-century church with external relief carving of Adam and Eve, a bell tower, and frescoes inside of real quality. It has been reconverted to a mosque, which means the floor frescoes are covered and the main apse is curtained during prayer, and access has become more restricted.',
    'The rest of the city is a working Black Sea port of eight hundred thousand with a large Russian and Georgian trade, a football team that the city takes extremely seriously, and the Ataturk villa above it. What people actually come for is the hinterland: Sumela monastery forty-five kilometres south, the Uzungol lake, and the Kackar valleys east, for which Trabzon is the airport and the base.'
  ],
  see: [
    { n: 'The Hagia Sophia',
      d: 'Thirteenth-century Komnenos church with external relief of Adam and Eve and good frescoes inside. Now a mosque.' },
    { n: 'Sumela monastery',
      d: 'Forty-five kilometres south, built into a cliff three hundred metres above a valley. The main reason people come.' },
    { n: 'Ataturk’s villa',
      d: 'A white timber house in gardens above the city, given to him in 1930, kept as it was.' },
    { n: 'The Fatih mosque',
      d: 'The Panagia Chrysokephalos, a Byzantine church that was the Komnenos coronation site, converted in 1461.' },
    { n: 'Uzungol',
      d: 'A lake in the hills ninety minutes southeast, heavily developed, and best visited early or out of season.' },
    { n: 'The Boztepe terrace',
      d: 'Above the city, with tea gardens and the whole port below, which is where Trabzon spends its evenings.' }
  ],
  when: 'June to September. It rains here in every month and the Kackar roads need summer.',
  stay: 'Two nights, as the base for Sumela and the valleys.',
  move: 'Fly to Trabzon. A car for Sumela and the hinterland; the city itself has buses and is hilly.',
  eat: 'Akcaabat kofte, hamsi in cornmeal, and muhlama. The local Vakfikebir bread is sold by the enormous loaf.'
},

'TRZ-uzungol': {
  intro: [
    'Uzungol is a lake at about eleven hundred metres in a steep valley ninety minutes southeast of Trabzon, formed when a landslide dammed a stream, with forested slopes on both sides and a village at the head of it. Photographs of a wooden mosque reflected in still water with mist on the hills behind made it famous.',
    'What happened next is the honest story of the place. It became the single most popular destination in the eastern Black Sea for Gulf tourists, and the valley floor was built up with hotels, shops and restaurants to the point where the lake is now ringed by concrete. Several buildings have been demolished under a court order since 2019 and there is an ongoing effort to pull the development back.',
    'The lake and the mosque are still there and the setting is still good, but the reason to come is now the country above rather than the village. Tracks go up to the Haldizen yayla, the Demirkapi pass and the Sultan Murat plateau, which are high pasture with wooden houses and no development at all. Go on a weekday, early, and drive straight through the village to the hills.'
  ],
  see: [
    { n: 'The lake at dawn',
      d: 'Before the coaches, with mist on the water. This is the photograph and it needs an early start.' },
    { n: 'The wooden mosque',
      d: 'On the shore, which is the building in every image of the valley, and still worth the look.' },
    { n: 'The Haldizen yayla',
      d: 'High pasture above the lake on a rough track, with wooden houses and no building at all.' },
    { n: 'The Demirkapi pass',
      d: 'At around three thousand metres, with alpine lakes below it, reachable by four-wheel drive in July and August.' },
    { n: 'Sultan Murat plateau',
      d: 'A broad grassland to the west with a yayla and a commemorated 1916 battlefield.' },
    { n: 'The ridge walks',
      d: 'Paths from the top of the valley up through spruce to the pasture, which the day visitors never take.' }
  ],
  when: 'June to September, on a weekday, early. Rain is likely in every month.',
  stay: 'A night if you are going up to the yayla, otherwise a morning.',
  move: 'Ninety minutes from Trabzon on a good road. The yayla tracks beyond need high clearance.',
  eat: 'Trout from the lake, which every restaurant in the village does, and muhlama.'
},

'VAN-van': {
  intro: [
    'Van is a city of about five hundred thousand on the eastern shore of Lake Van at seventeen hundred metres, and the modern city is not the old one. Old Van, at the foot of the castle rock, was destroyed in 1915 and never rebuilt, and what is there now is a grid laid out five kilometres east after 1920. A 2011 earthquake did further damage.',
    'The castle is the reason the site was settled. It is a long rock above the lake with a Urartian citadel on it, and the Urartians were the kingdom that controlled this basin from about 850 BC. There are trilingual cuneiform inscriptions cut into the cliff face by Xerxes, rock-cut royal tombs, and the foundations of the old city spread out below with two mosque ruins standing in the grass.',
    'What Van is really known for in Turkey is breakfast. There is a street of breakfast houses, Kahvalti Sokak, where the standard order is twenty or more small plates: otlu peynir, a cheese with wild herbs pressed into it that is specific to this region, kaymak with honey, murtuga, a flour and egg pan dish, several kinds of preserve, and endless tea. It takes two hours and it is the single best meal in eastern Turkey.'
  ],
  see: [
    { n: 'Van breakfast',
      d: 'Twenty-odd plates on Kahvalti Sokak, with otlu peynir and murtuga. Two hours, and the reason to come.' },
    { n: 'Van castle',
      d: 'A Urartian citadel on a rock above the lake, with Xerxes’s trilingual inscription cut into the cliff.' },
    { n: 'Old Van',
      d: 'The destroyed city below the rock, now grass with two mosque ruins standing in it. Walk through it.' },
    { n: 'Akdamar island',
      d: 'Fifty kilometres west, with the tenth-century Armenian church carved on every outside wall.' },
    { n: 'The Van Museum',
      d: 'Urartian bronze and jewellery from the citadel and the surrounding sites.' },
    { n: 'Hosap castle',
      d: 'Sixty kilometres southeast, a seventeenth-century Kurdish fortress on a rock, and almost never visited.' }
  ],
  when: 'May to October. The basin is at seventeen hundred metres and winters are severe.',
  stay: 'Two nights, three to go round the lake.',
  move: 'Fly to Van. A car for the lake shore; the city itself is flat and has buses.',
  eat: 'Breakfast, at length. Then kavurma and the lake’s pearl mullet when it is in season.'
},

'VAN-van-castle': {
  intro: [
    'Van Castle is a limestone ridge a kilometre and a half long and about eighty metres high standing out of the plain beside Lake Van, and it has been fortified continuously since the Urartians cut into it in the ninth century BC. The Urartian kingdom ran the whole basin from here and called the place Tushpa.',
    'The Urartian work is what makes it important. There are rock-cut royal tombs with multiple chambers in the cliff face, a cuneiform inscription of King Sarduri I of about 840 BC on the lowest courses, and, cut high into the south face, a trilingual inscription in Old Persian, Elamite and Babylonian, placed there by order of Xerxes in the fifth century BC. It was cut into a prepared niche fifteen metres up and nobody is sure how.',
    'On top are Seljuk and Ottoman walls, a mosque, a hammam and cisterns. Below on the south side is the site of old Van, levelled in 1915, which is now meadow with the Hüsrev Pasa and Kaya Celebi mosques standing in it and the street lines faintly visible. The view from the summit takes the lake, the city and Suphan Dagi across the water.'
  ],
  see: [
    { n: 'The Xerxes inscription',
      d: 'Trilingual, fifteen metres up the south face in a prepared niche, cut on the Persian king’s order.' },
    { n: 'The rock-cut tombs',
      d: 'Urartian royal chambers cut into the cliff, several of them enterable, with steps down from the top.' },
    { n: 'The Sarduri inscription',
      d: 'About 840 BC, on the lowest courses at the northwest end, which is the foundation text of the citadel.' },
    { n: 'Old Van below',
      d: 'Meadow with two mosque ruins where a city of eighty thousand stood until 1915. Walk out into it.' },
    { n: 'The summit',
      d: 'The lake, the city, and Suphan Dagi at four thousand metres across the water.' },
    { n: 'Sunset from the west end',
      d: 'The rock faces the lake and the light goes down over the water, which is why everybody climbs it at six.' }
  ],
  when: 'May to October. Exposed, with no shade, and snowbound in winter.',
  stay: 'Two hours.',
  move: 'Five kilometres west of modern Van, a short taxi. The path up is steep and loose in places.',
  eat: 'Back in the city for breakfast on Kahvalti Sokak, which is what the morning is for.'
},

'BLK-yedigoller': {
  intro: [
    'Yedigoller is a national park in the western Black Sea hills north of Bolu, and the seven lakes the name refers to were formed by landslides damming a stream, which is why they are at different levels and connected by short channels. The park is about sixteen hundred hectares of mixed deciduous and conifer forest at around eight hundred metres.',
    'It exists in the Turkish imagination almost entirely as an autumn destination. The forest is beech, oak, hornbeam, maple and alder with fir above, and the turn runs through the second and third weeks of October, which produces the colour that fills every Turkish photography feed for a fortnight. On those weekends the single access road is a traffic jam.',
    'Out of that fortnight it is quiet and better. The lakes are small, the paths between them are short and well made, and the deeper forest holds roe deer, wild boar and, genuinely, brown bear, which is why the camping is in a fenced area. The access roads are unsurfaced in places and the northern one from Yedigoller to the coast is a slow and beautiful drive through forest with almost nothing on it.'
  ],
  see: [
    { n: 'The autumn colour',
      d: 'Second and third weeks of October. Go on a weekday or accept a queue on the access road.' },
    { n: 'The seven lakes',
      d: 'All within a few kilometres, connected by short channels and linked by made paths. Buyukgol is the largest.' },
    { n: 'The Dervis Gol boardwalk',
      d: 'A platform walk over the smallest of the lakes, which is the most photographed spot in the park.' },
    { n: 'The forest tracks',
      d: 'Marked walks up into the fir above the lakes, which almost nobody takes even in the busy fortnight.' },
    { n: 'The wildlife',
      d: 'Roe deer and boar are common, bears are present, and the camping area is fenced for that reason.' },
    { n: 'The northern road',
      d: 'From the park down to the Black Sea coast, unsurfaced in parts, slow, through forest with nothing on it.' }
  ],
  when: 'Mid-October for the colour, May to June for the green and the water. Weekdays always.',
  stay: 'A full day, or a night at the park bungalows.',
  move: 'Forty kilometres north of Bolu, which is two hours from Ankara and three from Istanbul. A car; the last section is rough.',
  eat: 'A restaurant at the park centre. Bolu, on the way, is a serious cooking town and is where the chefs come from.'
},

'BOD-pamucak': {
  intro: [
    'Akyaka is at the head of the Gulf of Gokova where the Azmak river meets the sea, and the river is the reason to come. It is spring-fed, so the water comes out of the limestone at a constant temperature and almost perfectly clear, running about two kilometres to the sea between banks of sweetgum and reed, with the bottom visible the whole way.',
    'You go up it in a flat boat with an outboard or, better, a rowing boat, in about forty minutes, and you can see the fish, the weed and the gravel bed through two or three metres of water. The sweetgum, Liquidambar orientalis, grows wild only in southwest Turkey and the stands along the Azmak are among the last.',
    'The village itself is built in a revival of Ottoman Mugla style, timber-fronted with carved balconies and overhangs, which was a deliberate architectural programme in the 1970s and 1980s and is coherent enough to have been given an award. The beach is sand with a reliable afternoon wind off the gulf, which makes it one of the main kitesurfing spots in Turkey, and the Gokova gulf starts here.'
  ],
  see: [
    { n: 'A boat up the Azmak',
      d: 'Forty minutes on spring water clear enough to see the bottom the whole way. Take a rowing boat if you can.' },
    { n: 'The sweetgum',
      d: 'Liquidambar orientalis, wild only in southwest Turkey, in stands along the river. The resin is still collected.' },
    { n: 'Kitesurfing on the beach',
      d: 'A reliable afternoon northwesterly off the gulf, flat water, and several schools on the sand.' },
    { n: 'The village architecture',
      d: 'A 1970s and 1980s revival of Mugla timber style, carried through consistently enough to be worth noticing.' },
    { n: 'The Gokova gulf',
      d: 'Boat trips west into the bays, including Sedir Island with the protected white sand.' },
    { n: 'The Kadin Azmagi swimming',
      d: 'Where the river meets the sea, with cold fresh water over warm salt, which is a specific and odd sensation.' }
  ],
  when: 'May, June, September and October. July and August have the strongest wind and the most people.',
  stay: 'Two nights.',
  move: 'Ninety minutes from Dalaman airport. The village is small and flat and everything is walkable.',
  eat: 'River trout and sea bass at the restaurants along the Azmak, several of which have tables over the water.'
},

'ANK-alacahoyuk': {
  intro: [
    'Alacahoyuk is a Bronze Age mound a hundred and sixty kilometres east of Ankara, occupied from the Chalcolithic through the Hittite period, and it was the first site excavated by the Turkish Republic, dug from 1935 on Ataturk’s direct instruction and funding as a deliberate act of national archaeology.',
    'What came out of it were thirteen royal tombs of about 2300 BC, pre-Hittite and belonging to the Hatti people, containing bronze standards: openwork discs and stag figures on stands, which were probably mounted on poles or on funerary carts. Those standards became the emblem of Ankara and are on the municipal logo, and the originals are in the Museum of Anatolian Civilisations.',
    'On the mound itself the Sphinx Gate is the main structure, a Hittite gate of about 1400 BC with two sphinxes flanking it and a procession relief on the orthostats beside, showing musicians, acrobats and a bull on an altar. The reliefs in situ are casts; the originals are in Ankara. The small site museum holds what stayed, and the whole visit is an hour and is best combined with Hattusa, ninety minutes away.'
  ],
  see: [
    { n: 'The Sphinx Gate',
      d: 'A Hittite gate of about 1400 BC with two sphinxes and a procession relief on the orthostats beside it.' },
    { n: 'The royal tombs',
      d: 'Thirteen shaft graves of about 2300 BC, pre-Hittite, excavated in the 1930s and marked on the mound.' },
    { n: 'The bronze standards',
      d: 'Openwork discs and stags on stands from those tombs. The originals are in Ankara; these are casts.' },
    { n: 'The site museum',
      d: 'Small, with the pottery and the material that stayed, and an account of the 1935 excavation.' },
    { n: 'The excavation history',
      d: 'Dug on Ataturk’s instruction as the republic’s first archaeological project, which is part of the point here.' },
    { n: 'Hattusa',
      d: 'Ninety minutes east, the Hittite capital, and the obvious pairing with this.' }
  ],
  when: 'May to October. The plateau is at a thousand metres and the mound is exposed.',
  stay: 'An hour.',
  move: 'Near Alaca, a hundred and sixty kilometres east of Ankara. A car, combined with Hattusa and Yazilikaya.',
  eat: 'Nothing at the site. Sungurlu or Bogazkale on the Hattusa road.'
},

'ANK-beypazari': {
  intro: [
    'Beypazari is a town of about forty thousand a hundred kilometres west of Ankara, and it has a quarter of restored Ottoman houses on a hillside that is the nearest thing to Safranbolu within reach of the capital. The houses are timber-framed with projecting upper storeys, whitewashed, with wooden lattice over the windows.',
    'It was a stop on the road to the Black Sea and made money from silver, from the carrot fields on the plain below, and from the mineral water that comes out of the hills. All three are still local products: the silversmiths work in the bazaar, the carrots are about two-thirds of Turkey’s crop, and the water is bottled and sold nationally.',
    'The food is specific and the town leans on it. Beypazari kurusu is a dry biscuit, there is an eighty-layer baklava made with walnut, and the carrot appears in a loukoum and in a juice. The weekend brings coach parties from Ankara and the main street fills; a weekday visit is much better. The Inozu valley below the town has rock-cut tombs and dovecotes in the cliffs.'
  ],
  see: [
    { n: 'The Ottoman quarter',
      d: 'Restored timber houses up the hillside, several open as museums, and the lanes are steep and cobbled.' },
    { n: 'The silversmiths',
      d: 'Still working in the bazaar, doing filigree, which is the town’s old trade.' },
    { n: 'The eighty-layer baklava',
      d: 'Made with walnut rather than pistachio, which is the local version and quite different from the southeastern one.' },
    { n: 'The Inozu valley',
      d: 'Below the town, with rock-cut tombs and cliff dovecotes, and a path along the bottom.' },
    { n: 'Hidirlik hill',
      d: 'Above the town, with the whole Ottoman quarter laid out below and the plain beyond.' },
    { n: 'The carrot',
      d: 'Two-thirds of Turkey’s crop comes off this plain, and the town sells it as juice, loukoum and jam.' }
  ],
  when: 'April to June and September to November. Weekdays; the weekend brings coaches from Ankara.',
  stay: 'Half a day, or a night in one of the restored houses.',
  move: 'A hundred kilometres west of Ankara, ninety minutes by road or bus. The quarter is a steep walk.',
  eat: 'The baklava, the kurusu biscuit, and tarhana soup. Several places in the restored houses.'
},

'BOD-bozburun': {
  intro: [
    'Bozburun is a village of about two thousand at the end of a peninsula south of Marmaris, and it is a boatbuilding place rather than a resort. The wooden gulets that work the whole Turkish coast are built here and at Selimiye next door, in open yards on the shore, by families who have done it for generations, and you can walk into the yards and watch.',
    'The road in is thirty-five kilometres of hairpins over a bare limestone ridge from Marmaris and takes an hour, which is the main reason the village has stayed as it is. There is no beach to speak of, which is the other reason. What there is is a deep sheltered bay, a waterfront of fish restaurants, and a complete absence of nightlife.',
    'It is one of the best charter bases in the country because the Hisaronu gulf immediately north and the Gokova gulf beyond it have more anchorages than anywhere else in Turkey, most of them unreachable by road. The village is also known for its sponge diving, which was the local industry before boatbuilding, and for a thyme honey from the peninsula hills.'
  ],
  see: [
    { n: 'The boatyards',
      d: 'Wooden gulets built in open yards on the shore. Walk in; nobody minds and the work is remarkable.' },
    { n: 'The waterfront',
      d: 'Fish restaurants along the bay, with the boats moored in front, and no nightlife at all.' },
    { n: 'Selimiye',
      d: 'Fifteen minutes back up the road, a smaller version of the same thing with a castle on the hill above.' },
    { n: 'A charter out of the bay',
      d: 'The Hisaronu and Gokova gulfs, with more road-free anchorages than anywhere else in Turkey.' },
    { n: 'The thyme honey',
      d: 'From the peninsula hills, which are almost nothing but thyme and limestone, and sold in the village.' },
    { n: 'The drive in',
      d: 'Thirty-five kilometres of hairpins over a bare ridge from Marmaris, an hour, and worth doing in daylight.' }
  ],
  when: 'May, June, September and October.',
  stay: 'Three nights, or a week afloat.',
  move: 'An hour from Marmaris on a winding road, two hours from Dalaman airport. A car, or arrive by boat.',
  eat: 'Fish on the waterfront, and the thyme honey at breakfast.'
},

'ANK-safranbolu-road': {
  intro: [
    'Gordion was the capital of Phrygia and the Phrygians were the people of Midas. The site is ninety kilometres southwest of Ankara, it is a low mound with a scatter of about a hundred burial tumuli across the plain around it, and it was excavated by Penn from 1950 onwards.',
    'The great tumulus is the thing. It is fifty-three metres high and three hundred across, and in 1957 the excavators tunnelled into it and found an intact wooden burial chamber of about 740 BC, the oldest standing wooden building in the world, with a body on a bed, bronze vessels, wooden furniture and no gold whatever. The occupant is probably Midas’s father Gordias or Midas himself. You walk into the tunnel and look at the chamber through a grille.',
    'The furniture, which survived because the chamber was sealed and dry, is extraordinary and is in the Museum of Anatolian Civilisations: inlaid tables and screens in boxwood and juniper with geometric marquetry, which is the earliest fine furniture that survives anywhere. On the mound itself are the city gate, the megaron foundations with pebble mosaic floors, and the terrace buildings. The site museum is small and good.'
  ],
  see: [
    { n: 'The great tumulus',
      d: 'Fifty-three metres high, with a tunnel driven in to an intact wooden burial chamber of about 740 BC.' },
    { n: 'The burial chamber',
      d: 'The oldest standing wooden building in the world, seen through a grille at the end of the tunnel.' },
    { n: 'The city gate',
      d: 'An eighth-century BC gate on the mound, the largest surviving pre-classical gate in Anatolia.' },
    { n: 'The pebble mosaics',
      d: 'In the megaron floors, geometric, and among the earliest floor mosaics known anywhere.' },
    { n: 'The site museum',
      d: 'Small, with the pottery and a reconstruction of the chamber, and an honest account of what went to Ankara.' },
    { n: 'The furniture in Ankara',
      d: 'The inlaid boxwood tables and screens from the tomb, which are the real find and are in the capital.' }
  ],
  when: 'May to October. The plain is exposed with no shade.',
  stay: 'Two hours.',
  move: 'Ninety kilometres southwest of Ankara near Polatli. A car.',
  eat: 'Polatli has lokantas. Nothing at the site.'
},

'CAP-hacibektas': {
  intro: [
    'Hacibektas is a small town fifty kilometres northwest of Avanos and it is the centre of the Bektashi and Alevi tradition. Haci Bektas Veli was a thirteenth-century mystic from Khorasan who settled here, and the order that took his name became enormously influential, including as the religious order of the Janissaries, until the orders were suppressed in 1826 and again in 1925.',
    'Alevism is a distinct tradition within Islam practised by perhaps fifteen or twenty per cent of Turks, with its own liturgy, its own places of gathering, a reverence for Ali and the twelve imams, and practices including a sung ritual with the saz, mixed-sex gatherings and a lack of the five daily prayers in their Sunni form. It has a long and difficult history of persecution, which is relevant to understanding why this place matters to the people who come.',
    'The complex is a tekke, a dervish lodge, with three courtyards, a kitchen with enormous cauldrons, a meeting hall, and Haci Bektas’s tomb under an octagonal dome. It is run as a museum but functions as a shrine. The annual commemoration in the middle of August brings several hundred thousand people and is as much a political gathering as a religious one.'
  ],
  see: [
    { n: 'The tomb',
      d: 'Under an octagonal dome in the inner courtyard, treated as a shrine by everyone who comes.' },
    { n: 'The meydan evi',
      d: 'The meeting hall where the initiation ritual was conducted, with the twelve posts for the twelve offices.' },
    { n: 'The kitchen',
      d: 'With the cauldrons, because the lodge fed travellers and the kitchen was a stage of the initiation.' },
    { n: 'The Kirklar meydani',
      d: 'The hall of the forty, with the sacred stone and the lamps, which is the heart of the complex.' },
    { n: 'The August commemoration',
      d: 'Middle of the month, several hundred thousand people, and as much political as religious.' },
    { n: 'The museum displays',
      d: 'Bektashi dress, instruments, calligraphy and the order’s symbols, which explain a tradition most visitors know nothing about.' }
  ],
  when: 'April to June and September to October. Mid-August for the commemoration, when the town is completely full.',
  stay: 'An hour and a half.',
  move: 'Fifty kilometres northwest of Avanos. A car. Dress and behave as you would in any working shrine.',
  eat: 'The town has simple places. Avanos or Nevsehir for anything better.'
},

'SNL-halfeti': {
  intro: [
    'Halfeti is a town on the Euphrates that is half underwater. The Birecik dam, completed in 2000, flooded the lower part of it along with several surrounding villages, and the result is a waterfront where the tops of buildings and a minaret stand out of the reservoir, with the inhabited town stepped up the hill behind.',
    'The flooding was controversial and the compensation is still argued about, which is worth knowing because the boat trips now take visitors past the roofs of houses people were moved out of. Savasan village, further along the shore, has a submerged mosque whose minaret is the most photographed thing in the province.',
    'The other attraction is Rumkale, a fortress on a promontory where the Merzimen stream joins the Euphrates, with cliffs on three sides. It is Assyrian in origin, rebuilt by the Romans and then the Crusaders, it was an Armenian patriarchal seat, and it is reached only by boat. Halfeti also grows a dark red rose, almost black, which grows nowhere else and is made into perfume and jam, and which is the town’s other claim.'
  ],
  see: [
    { n: 'Rumkale',
      d: 'A fortress on a promontory with cliffs on three sides, reached only by boat, with a church cut into the rock.' },
    { n: 'The submerged minaret at Savasan',
      d: 'Standing out of the reservoir where a village used to be, which is the image of the whole province.' },
    { n: 'The boat trip',
      d: 'Two hours from Halfeti past the drowned villages to Rumkale and back, which is the only way to see any of it.' },
    { n: 'The black rose',
      d: 'A very dark red rose that grows only here, in flower in May, sold as jam, tea and perfume.' },
    { n: 'The old town above the water',
      d: 'Stone houses stepped up the hill, the part that was not flooded, with the reservoir below.' },
    { n: 'The dam story',
      d: 'Ask about it. The flooding, the resettlement and the compensation are live local issues and nobody is shy about them.' }
  ],
  when: 'April to June and September to November. May for the rose. Summer is forty degrees on open water.',
  stay: 'Half a day.',
  move: 'An hour and a half from Gaziantep or two from Sanliurfa. Boats leave from the Halfeti quay when they fill.',
  eat: 'Fish restaurants on the water at Halfeti, and the rose jam, which is sold everywhere in the town.'
},

'VAN-hosap': {
  intro: [
    'Hosap Castle sits on a rock above the village of Guzelsu sixty kilometres southeast of Van, and it was built in 1643 by Sari Suleyman, a Mahmudi Kurdish chieftain who ran this stretch of the trade route to Iran more or less as he pleased. It is a private fortress built by a local strongman rather than a state work, which is unusual and shows in the design.',
    'There were reportedly three hundred and sixty rooms, with a mosque, two hammams, a dungeon, a bakery and a harem inside the walls, and the whole thing is set on a crag with a single approach through a tower gate carved with two lions. The story attached to the gate is that Suleyman had the architect’s hands cut off afterwards so that he could not build anything comparable, which is a story told about a dozen buildings in the region.',
    'Much of the interior is ruinous and some sections are fenced, but the walls, the gate, the tower and several of the vaulted rooms are intact and you can walk through them. The village below has a mud-brick wall from the same period running along the valley. The road out from Van goes past the Urartian site at Cavustepe, which has a palace and a temple with cuneiform inscriptions, and the two are done together.'
  ],
  see: [
    { n: 'The lion gate',
      d: 'The single approach, through a tower with two lions carved either side of the arch and an inscription above.' },
    { n: 'The keep',
      d: 'Standing to its full height on the crag, with vaulted rooms you can walk through and a view down the valley.' },
    { n: 'The hammam',
      d: 'Inside the walls, with the dome partly standing, which is unusual in a private fortress.' },
    { n: 'The village wall',
      d: 'A mud-brick wall from the same period running along the valley below, which is rarer than the castle.' },
    { n: 'Cavustepe',
      d: 'A Urartian palace and temple on the road from Van, with cuneiform inscriptions in situ.' },
    { n: 'The Iran road',
      d: 'The castle exists because of this route, and the lorries still grind up it towards the border.' }
  ],
  when: 'May to October. The road is high and winters close it.',
  stay: 'An hour and a half, with Cavustepe making a half day from Van.',
  move: 'Sixty kilometres southeast of Van. A taxi for the half day, or a car. The climb up is short and steep.',
  eat: 'Guzelsu village has a tea house. Van for anything else.'
},

'KAC-kars': {
  intro: [
    'Kars is a city of eighty thousand on a plateau at seventeen hundred metres in the far northeast, and it is unlike any other Turkish city because it was Russian from 1878 to 1918. The Tsarist administration laid out a grid of basalt buildings with high ceilings and pedimented windows, which is still the centre of the city, and the effect is of a provincial Russian town with Turkish signage.',
    'It is also one of the coldest inhabited places in Turkey, with January averages around minus twelve, which has given it a particular food culture: a hard gruyere-style cheese made since Swiss settlers arrived in the 1880s, smoked goose eaten at new year, and honey from the high meadows. The cheese dairies and the goose market are both visitable.',
    'Ani, the ruined Armenian capital, is forty-five kilometres east on the closed border and is the reason most visitors come. Kars itself has a citadel, several Russian-era buildings including the Fethiye mosque which was a cathedral, and the tenth-century Armenian Church of the Apostles with its twelve apostle reliefs on the drum. Orhan Pamuk set Snow here, which the city has mixed feelings about.'
  ],
  see: [
    { n: 'Ani',
      d: 'Forty-five kilometres east, the ruined Armenian capital on the closed border, and the main reason to come.' },
    { n: 'The Church of the Apostles',
      d: 'Tenth-century Armenian, with reliefs of the twelve apostles round the drum, later a mosque and a museum.' },
    { n: 'The Russian quarter',
      d: 'A grid of basalt buildings from 1878 to 1918, which makes the centre look like nowhere else in Turkey.' },
    { n: 'Kars gravyer',
      d: 'The hard cheese made here since Swiss settlers arrived. Several dairies sell direct and will let you taste.' },
    { n: 'The citadel',
      d: 'Above the river, Seljuk and Ottoman, with the whole plateau from the top.' },
    { n: 'The Dogu Ekspresi',
      d: 'The train from Ankara, twenty-four hours, which has become a destination in itself in winter.' }
  ],
  when: 'June to September. Winter is extremely cold and is also when the train is most popular.',
  stay: 'Two nights.',
  move: 'Fly to Kars, or the Dogu Ekspresi from Ankara. A car or a taxi for Ani.',
  eat: 'Kars gravyer, kaz, the smoked goose, with bulgur, and the honey. Several places in the centre do all three.'
},

'IZM-kusadasi': {
  intro: [
    'Kusadasi is a port of about a hundred and twenty thousand twenty kilometres from Ephesus, and it is first and foremost a cruise terminal. Several thousand passengers a day come ashore in season and go straight to Ephesus, which is why the centre of the town is bazaar and the bazaar is priced for people who will be back on a ship by four.',
    'That is the honest picture and it should not put you off using the place, because the location is useful. Ephesus, the House of the Virgin Mary, Priene, Miletus and Didyma are all within an hour, the ferry to Samos takes an hour and a half, and the Dilek peninsula national park south of the town has the best beaches on this coast inside a protected area with wild boar on the roads.',
    'The town itself has a Byzantine and Genoese fort on Pigeon Island, joined to the shore by a causeway, which is where the name comes from, and a caravanserai of 1618 on the harbour that is now a hotel. The old quarter behind the bazaar, Kaleici, has some stone streets. The beaches in the town are crowded; the ones in the national park are not.'
  ],
  see: [
    { n: 'The Dilek peninsula park',
      d: 'Twenty-five kilometres south, with the best beaches on this coast inside a protected area, and boar on the road.' },
    { n: 'Pigeon Island',
      d: 'A Byzantine and Genoese fort on an islet joined by a causeway, free to walk out to, with the view back.' },
    { n: 'The Samos ferry',
      d: 'Ninety minutes to Greece, daily in season, which makes a straightforward day trip.' },
    { n: 'The Okuz Mehmet Pasa caravanserai',
      d: '1618, on the harbour, now a hotel, with a courtyard you can walk into.' },
    { n: 'Ephesus and the House of the Virgin Mary',
      d: 'Twenty minutes away, which is what the town exists to serve.' },
    { n: 'Kaleici',
      d: 'The old quarter behind the bazaar, with stone streets and a handful of decent small restaurants.' }
  ],
  when: 'May, June, September and October. Check the cruise schedule and avoid the days with three ships in.',
  stay: 'Two nights as a base, or stay at Sirince instead, which is better.',
  move: 'An hour from Izmir airport. Dolmus buses to Selcuk for Ephesus and south to the national park.',
  eat: 'Away from the harbour. The Kaleici streets have better and cheaper places than anything on the front.'
},

'KON-beysehir': {
  intro: [
    'Lake Beysehir is the largest freshwater lake in Turkey, about six hundred and fifty square kilometres, sitting at eleven hundred metres between the Taurus ranges west of Konya, with thirty-odd islands in it and reed beds round most of the shore. It is a national park and an important bird area, with white-headed duck, pelicans and large numbers of wintering waterfowl.',
    'The town at the eastern end has the Esrefoglu Mosque of 1299, which is the most important surviving wooden-columned mosque in Turkey and one of the best medieval wooden buildings anywhere. Forty-two cedar columns from the Taurus forests carry a flat wooden ceiling with painted decoration, there is a snow well in the floor below an opening in the roof, and the mihrab is tiled in turquoise and black.',
    'It is a working mosque and almost nobody visits it, which is remarkable for a building of this quality. The lake itself has boat trips to the islands, a Hittite spring sanctuary at Eflatunpinar twenty kilometres north with carved blocks standing in a pool, and the Kubadabad palace site on the western shore where a Seljuk lakeside palace produced the tiles now in the Konya museums.'
  ],
  see: [
    { n: 'The Esrefoglu Mosque',
      d: '1299, with forty-two cedar columns and a painted wooden ceiling. The best medieval wooden interior in Turkey.' },
    { n: 'The snow well',
      d: 'In the mosque floor under a roof opening, filled with snow in winter to cool the building in summer.' },
    { n: 'Eflatunpinar',
      d: 'A Hittite spring sanctuary twenty kilometres north, with carved blocks of gods standing in a pool.' },
    { n: 'The islands',
      d: 'Thirty-odd in the lake, with boat trips from the town, and several holding Byzantine church ruins.' },
    { n: 'Kubadabad',
      d: 'A Seljuk lakeside palace on the western shore, excavated, whose tiles are the best in the Konya museums.' },
    { n: 'The birds',
      d: 'White-headed duck, pelicans and large wintering flocks in the reed beds. Best from October to March.' }
  ],
  when: 'April to June and September to October. October to March for the birds. The plateau is cold in winter.',
  stay: 'One night.',
  move: 'Ninety minutes west of Konya by road. A car for the lake shore sites.',
  eat: 'Lake fish in the town, and the Konya-area bread, which is the best in the country.'
},

'PAM-laodicea': {
  intro: [
    'Laodicea is six kilometres north of Denizli, it was one of the seven churches of Revelation, and it is the site that has changed most in the last twenty years. Excavation and anastylosis since 2003 have re-erected a great deal, including a complete colonnaded street with its paving and column bases, two theatres, a stadium, a temple and a large early church.',
    'The church is the significant find. It was built around 320, immediately after Constantine legalised Christianity, and it has an intact baptistery with a cruciform font, a synthronon for the clergy, mosaic floors and marble revetment, all now under a protective roof. It is one of the earliest purpose-built churches in Anatolia and it is in much better condition than anything comparable.',
    'The other thing here is the water system. Laodicea was supplied by a pipeline from springs eight kilometres away, and the terracotta pipes are thickly lined with travertine deposit, which is why the letter in Revelation calls the church lukewarm: the water arrived neither hot like Hierapolis nor cold like Colossae. The pipes are on display and the connection is made explicitly, which is the kind of detail that makes a site stick.'
  ],
  see: [
    { n: 'The church of 320',
      d: 'One of the earliest purpose-built churches in Anatolia, with an intact cruciform baptistery, under a roof.' },
    { n: 'Syria Street',
      d: 'A colonnaded street re-erected over four hundred metres, with paving, bases and the shopfronts behind.' },
    { n: 'The water pipes',
      d: 'Terracotta, thickly furred with travertine, which is literally why Revelation calls this church lukewarm.' },
    { n: 'The north theatre',
      d: 'The larger of the two, cut into the hillside, with the seating substantially re-set.' },
    { n: 'The stadium',
      d: 'Three hundred and fifty metres, one of the largest in Anatolia, at the southern edge of the site.' },
    { n: 'The Temple A shrine',
      d: 'Re-erected with its columns and entablature, which gives the only standing vertical on the site.' }
  ],
  when: 'April to June and October. Flat, open and shadeless.',
  stay: 'Two hours.',
  move: 'Six kilometres north of Denizli, twenty minutes from Pamukkale. A car or a taxi.',
  eat: 'Denizli, which has the kebab the city is named for in the national imagination, Denizli kebabi, a whole lamb shoulder.'
},

'ALY-mamure': {
  intro: [
    'Mamure Castle is on the shore six kilometres east of Anamur, with the sea washing its eastern wall, and it is one of the largest and most complete fortresses in Turkey: twenty-three thousand square metres, thirty-nine towers, three separate courtyards and a moat on the landward side that could be flooded.',
    'It was begun by the Romans in the third or fourth century to guard the coast road, rebuilt by the Armenian kings of Cilicia in the twelfth century, taken by the Karamanids in the fourteenth, and extended by the Ottomans, who kept a garrison in it into the nineteenth century. That continuous occupation is why it is intact: it was maintained rather than quarried.',
    'Inside the walls there is a mosque with a minaret, a bath house, cisterns and the shells of the garrison buildings, and the inner keep at the southeast corner is the best preserved part. You can walk most of the curtain wall and the towers. It has been closed for restoration in stretches over recent years, so it is worth checking, and the beach immediately in front of it is a loggerhead nesting site.'
  ],
  see: [
    { n: 'The sea wall',
      d: 'The eastern curtain with the Mediterranean directly against it, which is the thing you see from the road.' },
    { n: 'The inner keep',
      d: 'At the southeast corner, the best preserved section, with vaulted rooms and a stair to the parapet.' },
    { n: 'The mosque inside',
      d: 'With its minaret, built by the Karamanids, standing in the middle courtyard.' },
    { n: 'The moat',
      d: 'On the landward side, cut and able to be flooded, which is why the castle only ever fell by agreement.' },
    { n: 'The thirty-nine towers',
      d: 'Round and square, most of them climbable, with the wall walk connecting a good many of them.' },
    { n: 'Anemurium',
      d: 'Fifteen kilometres west, a Roman city abandoned in the seventh century, with its necropolis intact.' }
  ],
  when: 'April to June and September to November. Check whether restoration has closed sections.',
  stay: 'An hour and a half.',
  move: 'Six kilometres east of Anamur on the coast road, four hours from Antalya.',
  eat: 'Iskele, the Anamur harbour district, for fish, and the local bananas from the roadside.'
},

'IZM-miletus': {
  intro: [
    'Miletus was the intellectual capital of the archaic Greek world. Thales, Anaximander and Anaximenes, the first people in the European tradition to look for natural rather than mythological explanations of the world, were all Milesians in the sixth century BC, and so was Hippodamus, who devised the orthogonal city grid. Hecataeus wrote the first geography here.',
    'It was a harbour city with four harbours on a peninsula, and it is now eight kilometres inland on a flat alluvial plain, because the Meander river silted the entire gulf up. That is the single most important fact about visiting it: the site is low, waterlogged in winter, and surrounded by cotton fields where there was sea.',
    'The theatre is the dominant structure, fifteen thousand seats built up on vaults with a Byzantine fort constructed on top of it, and it is worth the climb for the view over the plain to see the shape of the lost gulf. The Faustina baths retain their vaulting and a lion-head spout. The bouleuterion, the stadium, the Delphinion sanctuary and a sixteenth-century Ottoman caravanserai and mosque are all on the same ticket.'
  ],
  see: [
    { n: 'The theatre',
      d: 'Fifteen thousand seats on vaults, with a Byzantine fort on top, and the whole silted plain from the summit.' },
    { n: 'The Faustina baths',
      d: 'Second century, with the vaulting standing and a lion-head water spout still in position.' },
    { n: 'The bouleuterion',
      d: 'The council chamber, with its courtyard and the foundations of the seating, in the middle of the site.' },
    { n: 'The Ilyas Bey complex',
      d: 'A 1404 mosque, madrasa and bath in beautiful brick and stone, restored, and almost always empty.' },
    { n: 'The Delphinion',
      d: 'The sanctuary of Apollo from which the sacred way to Didyma began, with the inscribed stelae.' },
    { n: 'The silted gulf',
      d: 'Stand on the theatre and look at the cotton fields. All of that was water, and the city died of it.' }
  ],
  when: 'April to June and October. The site floods in winter and has no shade in summer.',
  stay: 'Two hours.',
  move: 'A hundred kilometres south of Izmir near Balat. Do it with Priene and Didyma in one day by car.',
  eat: 'Nothing on site. Akkoy village nearby, or a picnic.'
},

'BUR-mudanya': {
  intro: [
    'Mudanya is a small port on the southern shore of the Sea of Marmara thirty kilometres from Bursa, and it is where the armistice of 11 October 1922 was signed that ended the Greco-Turkish war and led to Lausanne. The building it was signed in is a museum on the waterfront.',
    'The town has a long row of nineteenth-century houses along the shore, built by Greek and Armenian merchants who shipped silk and olive oil from here, and most of them are now restored as small hotels and fish restaurants. The whole front is pedestrian in the evening and the sunset is across the water towards the Marmara islands.',
    'The practical reason to know about it is the ferry. Fast boats from Istanbul to Mudanya take two hours and put you thirty minutes from Bursa, which is considerably better than going round the bay by road. The coast either side, towards Zeytinbagi and Kurşunlu, is olive country with Byzantine churches in the villages and small beaches, and Zeytinbagi, formerly Trilye, has a ninth-century church and the best olive oil in the region.'
  ],
  see: [
    { n: 'The armistice house',
      d: 'Where the agreement ending the Greco-Turkish war was signed in October 1922, now a small museum on the front.' },
    { n: 'The waterfront',
      d: 'A row of nineteenth-century merchant houses, restored, pedestrian in the evening, facing the sunset.' },
    { n: 'Zeytinbagi',
      d: 'Formerly Trilye, fifteen minutes west, with a ninth-century Byzantine church and the region’s best olive oil.' },
    { n: 'The Istanbul ferry',
      d: 'Two hours by fast boat, and thirty minutes from Bursa at the other end. Much better than the road.' },
    { n: 'The olive country',
      d: 'The whole shore either side, with presses in the villages that sell direct.' },
    { n: 'Kursunlu',
      d: 'A quieter village east along the coast, with a beach and a Byzantine church in the fields.' }
  ],
  when: 'May, June, September and October. The Marmara is cold and grey in winter.',
  stay: 'One night, or a stop on the way to Bursa.',
  move: 'Fast ferry from Istanbul to Mudanya, then thirty minutes by road to Bursa. A car for the olive coast.',
  eat: 'Fish on the waterfront, and the Zeytinbagi olive oil and olives, which are sold by the producer.'
},

'BOD-selimiye': {
  intro: [
    'Selimiye is a village of about a thousand on the Bozburun peninsula, in a deep bay with a Byzantine castle on the hill above it, and it is the quietest place on the Turkish Aegean that still has a row of restaurants and somewhere to stay. The road in is an hour of hairpins from Marmaris, which is the reason.',
    'It is a boatbuilding and fishing village rather than a resort: wooden gulets are built in open yards on the shore here and at Bozburun next door, and the fishing boats go out at four in the morning. There is no beach, which is the other reason nothing has been built. People swim off platforms and off the boats.',
    'The bay is a charter anchorage and in the evening a dozen gulets moor stern-to along the waterfront, which is the whole social life of the place: the crews eat ashore, the restaurants put tables on the quay, and nothing happens after eleven. The castle above the village is a short steep walk with the whole Hisaronu gulf from the top, and the peninsula hills behind are thyme and limestone with tracks through them.'
  ],
  see: [
    { n: 'The castle',
      d: 'Byzantine, on the hill above the village, a short steep walk, with the whole Hisaronu gulf from the top.' },
    { n: 'The boatyards',
      d: 'Wooden gulets under construction in open yards on the shore. Walk in and watch.' },
    { n: 'The evening on the quay',
      d: 'A dozen boats moored stern-to, restaurants with tables on the waterfront, and nothing after eleven.' },
    { n: 'Bozburun',
      d: 'Fifteen minutes further on, larger, with more boatyards and the same absence of nightlife.' },
    { n: 'The peninsula tracks',
      d: 'Thyme and limestone hills behind the village, with walking tracks and no shade.' },
    { n: 'The thyme honey',
      d: 'From those hills, which are almost nothing else, and sold in the village.' }
  ],
  when: 'May, June, September and October.',
  stay: 'Three nights.',
  move: 'An hour from Marmaris on a winding road, two from Dalaman airport. A car, or arrive by boat.',
  eat: 'Fish on the quay. The octopus here is particularly good and so is the sea bass.'
},

'KON-sille': {
  intro: [
    'Sille is a village eight kilometres northwest of Konya in a shallow rock valley, and it was Greek Orthodox until 1924. The population spoke Karamanli, which is Turkish written in the Greek alphabet, and the Sille Greeks were one of the last communities to leave under the exchange because they petitioned to stay on the grounds that they did not speak Greek.',
    'The Aya Elenia church is the building to see. It is claimed to have been founded by Helena, mother of Constantine, on her way to Jerusalem in 327, which would make it one of the oldest churches in Anatolia; the surviving structure is largely nineteenth century on older foundations. It was restored and opened as a museum, with its iconostasis and wall painting, and the inscriptions are in Karamanli.',
    'The valley around it has rock-cut chapels and cells in the cliffs, several of them accessible, and the village has stone houses stepped up both sides of a dry stream bed with Ottoman bridges across it. It is a weekend outing from Konya with cafes in the restored houses, and on a weekday it is quiet. The whole visit is two hours and it is a good counterweight to Konya’s religious seriousness.'
  ],
  see: [
    { n: 'Aya Elenia',
      d: 'A church claimed to date from 327, restored with its iconostasis and wall painting, and Karamanli inscriptions.' },
    { n: 'The Karamanli inscriptions',
      d: 'Turkish written in Greek letters, which is why this community argued it should not be exchanged in 1924.' },
    { n: 'The rock chapels',
      d: 'Cut into the valley cliffs, several accessible, with painted plaster surviving in a couple of them.' },
    { n: 'The stone village',
      d: 'Houses up both sides of a dry stream bed, with Ottoman bridges across it and cafes in the restored ones.' },
    { n: 'The Ak Manastir',
      d: 'A rock-cut monastery a kilometre up the valley, with multiple levels, and almost nobody goes to it.' },
    { n: 'The weaving',
      d: 'Sille rugs and a local cloth are still made in the village and sold in a couple of the houses.' }
  ],
  when: 'April to June and September to November. Weekdays; the weekend brings Konya out.',
  stay: 'Two hours.',
  move: 'Eight kilometres from Konya, a tram to the end of the line and a short walk, or a taxi.',
  eat: 'Cafes in the restored houses doing gozleme and tea. Back in Konya for etli ekmek.'
},

'BLK-sinop': {
  intro: [
    'Sinop is on the only significant promontory on the Turkish Black Sea coast, which gives it the only natural harbour, which is why it is the oldest city on this shore. It was founded by Miletus in the eighth century BC, it was the capital of the kingdom of Pontus, and Mithridates VI, who fought Rome for forty years, was born here. So was Diogenes the Cynic, who lived in a jar and whom the city has a statue of.',
    'The walls are Hellenistic at the base with Byzantine, Seljuk and Genoese work above, and they still run round much of the old town and across the neck of the peninsula. The fortress prison inside them operated from 1887 to 1997 and is now a museum, which is grim and well presented and holds the cells of several well-known political prisoners.',
    'The city is a quiet provincial port of about forty thousand, with a waterfront of fish restaurants, boatyards making wooden craft, and a museum holding material from the Pontic kingdom and a Hellenistic Serapis temple excavated beneath it. The Hamsilos fjord west of the town is a narrow inlet in forest, and the coast road in both directions runs through almost unpopulated country.'
  ],
  see: [
    { n: 'The fortress prison',
      d: 'Inside the walls, operating from 1887 to 1997, now a museum. Grim, and the best thing here.' },
    { n: 'The walls',
      d: 'Hellenistic base with Byzantine, Seljuk and Genoese above, running round the old town and across the neck.' },
    { n: 'The Sinop Museum',
      d: 'Pontic and Hellenistic material, with a Serapis temple excavated beneath the building.' },
    { n: 'Hamsilos',
      d: 'A narrow forested inlet ten kilometres west, often called a fjord, with a walk round it.' },
    { n: 'The boatyards',
      d: 'Wooden fishing boats still built on the shore, which is a trade that has mostly gone elsewhere on this coast.' },
    { n: 'The Balatlar church',
      d: 'A fourth-century Roman building converted to a church, excavated since 2010, with frescoes and burials.' }
  ],
  when: 'June to September. The Black Sea here is wet and grey for much of the year.',
  stay: 'Two nights.',
  move: 'Fly to Sinop, or six hours from Ankara by road. The old town is walkable.',
  eat: 'Black Sea fish, hamsi in winter, and Sinop manti, which is different from the Kayseri kind.'
},

'CAP-soganli': {
  intro: [
    'Soganli is two valleys about forty kilometres south of Urgup, with a village between them, and it is what Cappadocia looks like without the tourism. The rock is the same tuff with the same fairy chimneys, there are around fifty rock-cut churches of the ninth to thirteenth centuries in the valley walls, and on a weekday you will have the place essentially to yourself.',
    'The churches are unrestored, unlit, mostly unlocked and free apart from a small valley ticket, and several have substantial fresco programmes. The Tokali, the Karabas with a large Crucifixion cycle, the Kubbeli with a stone dome carved on the outside of the rock, and the Yilanli are the ones to find. The paths between them run along the valley floors and up to the cliff bases.',
    'The village has a few houses, a tea house, two or three simple restaurants doing a set lunch, and a cottage industry making rag dolls which the women sell at the roadside and which has been going for decades. There is nowhere to stay. Getting here requires a car and the drive from Urgup takes an hour through farming country that looks nothing like the brochures.'
  ],
  see: [
    { n: 'The Karabas church',
      d: 'With a large Crucifixion and Dormition cycle, unlit, and usually with nobody in it.' },
    { n: 'The Kubbeli church',
      d: 'Which has a stone dome carved on the outside of the rock face, which is unusual and strange to look at.' },
    { n: 'The Tokali church',
      d: 'Up on the cliff, reached by cut steps, with a barrel vault and painted decoration.' },
    { n: 'The two valleys',
      d: 'Paths along both floors linking the churches, about three hours to do properly, and almost empty.' },
    { n: 'The rag dolls',
      d: 'Made in the village and sold at the roadside, a cottage industry going back decades.' },
    { n: 'The drive',
      d: 'An hour from Urgup through farming country, which is a useful corrective to the Goreme version of the region.' }
  ],
  when: 'April to June and September to October. The valleys are exposed and there is little shade.',
  stay: 'Half a day.',
  move: 'Forty kilometres south of Urgup. A car; there is no public transport and no accommodation.',
  eat: 'The set lunch at one of the two or three village places, which is home cooking and very cheap.'
},

'ALY-tarsus': {
  intro: [
    'Tarsus is where Paul was born, where Antony met Cleopatra in 41 BC, and where Alexander nearly died after swimming in the Cydnus. It was a major Hellenistic and Roman city with a famous school of philosophy, and it is now a town of about three hundred thousand in the Cilician plain whose antiquities are scattered through the modern street grid.',
    'The sites are modest individually and add up. Cleopatra’s Gate is a Roman arch at the western edge, associated with the meeting by tradition rather than evidence. St Paul’s Well is a Roman well in a courtyard on the supposed site of his family house, with a small church beside it. A section of Roman road, basalt-paved and complete with its drains, is exposed below the modern street level in the middle of town.',
    'The best single thing is the waterfall, where the Berdan river drops about seven metres over a broad ledge on the edge of town, with tea gardens around it, which is where Tarsus actually spends its time. The Donuktas is the podium of an enormous Roman temple, and there are two Ottoman mosques, one converted from a church. The Cilician gates, the pass Alexander and later armies came through, are forty kilometres north.'
  ],
  see: [
    { n: 'The Roman road',
      d: 'Basalt paving with its drains, exposed below the modern street in the centre, which is the most vivid thing here.' },
    { n: 'St Paul’s Well',
      d: 'A Roman well in a courtyard on the traditional site of his family house, with a church beside it.' },
    { n: 'Cleopatra’s Gate',
      d: 'A Roman arch on the western edge, linked to the meeting with Antony by tradition rather than by evidence.' },
    { n: 'The waterfall',
      d: 'The Berdan dropping seven metres over a ledge with tea gardens round it, which is where the town goes.' },
    { n: 'The Donuktas',
      d: 'The concrete-and-rubble podium of a huge Roman temple, stripped of its facing, in a residential area.' },
    { n: 'The Cilician Gates',
      d: 'Forty kilometres north, the pass through the Taurus that every army from Alexander onwards used.' }
  ],
  when: 'March to May and October to November. The plain is humid and hot from June to September.',
  stay: 'Half a day.',
  move: 'Twenty-five kilometres west of Adana, on the main road and the railway. The sites are spread through the town.',
  eat: 'Tarsus humus, which is served warm with pine nuts and is quite unlike the Levantine kind, and cezerye, a carrot sweet.'
},

'THR-tekirdag': {
  intro: [
    'Tekirdag is a port of about two hundred thousand on the northern shore of the Sea of Marmara, and the reason to come is the wine. Thrace is the most important wine region in Turkey, with about forty per cent of the country’s vineyard, and the belt between Tekirdag and the Greek border has the serious producers.',
    'The grapes are a mixture of international varieties, which do well in the maritime climate, and native ones that are grown almost nowhere else: Papazkarasi, a Thracian red, Kinali Yapincak, a white from this specific area, and Narince and Okuzgozu brought from the east. A dozen wineries take visitors and several have restaurants, which has turned the hinterland into a weekend destination for Istanbul.',
    'The town itself has an Ottoman waterfront, a Rakoczi museum in the house where the exiled Hungarian prince Francis II Rakoczi lived until 1735, and a meatball it is nationally known for: Tekirdag kofte, which is lamb and beef with a particular proportion of breadcrumb, served with flaked chilli. The Marmara beaches east towards Kumbag are where the city swims.'
  ],
  see: [
    { n: 'The Thracian wineries',
      d: 'A dozen between Tekirdag and the Greek border take visitors, several with restaurants. Book ahead at weekends.' },
    { n: 'Papazkarasi and Kinali Yapincak',
      d: 'Two native varieties grown essentially only here, which are the reason to drink Thracian rather than imported.' },
    { n: 'The Rakoczi Museum',
      d: 'The house where the exiled Hungarian prince lived until 1735, kept as a museum by Hungary.' },
    { n: 'Tekirdag kofte',
      d: 'The town’s meatball, nationally known, with a specific proportion of breadcrumb and flaked chilli on top.' },
    { n: 'The Ottoman waterfront',
      d: 'A row of restored nineteenth-century buildings along the shore, with the Marmara in front.' },
    { n: 'Kumbag',
      d: 'Beaches east of the town where the city swims, and a quieter coast road towards Gelibolu.' }
  ],
  when: 'May, June, September and October. Harvest is late August into September.',
  stay: 'Two nights in the wine country.',
  move: 'Two hours from Istanbul by road. A car, because the wineries are spread over sixty kilometres.',
  eat: 'Tekirdag kofte in the town, and lunch at one of the winery restaurants, which are mostly good.'
},

'IZM-teos': {
  intro: [
    'Teos was an Ionian city about sixty kilometres southwest of Izmir, the birthplace of the poet Anacreon, and from the third century BC it was the headquarters of the Dionysiac Artists, which was effectively the guild of actors, musicians and poets for the whole Hellenistic world. That gave the city an unusual status: it was declared sacred and inviolable, and its Temple of Dionysus was the largest dedicated to that god anywhere.',
    'The temple is the main structure and it was designed by Hermogenes, the architect whose treatises Vitruvius drew on and who is credited with developing the pseudodipteral plan. Excavation and partial re-erection since 2010 has put several columns back up, and the site now has considerably more to look at than it did a decade ago.',
    'The rest of the city is in olive groves and is largely unexcavated: a theatre on the hillside with its seating in the trees, two harbours, a bouleuterion, and a stretch of city wall. Almost nobody comes, there is no entry fee at most times, and the setting in old olives above the sea is as good as any site on this coast. Sigacik, the fishing village two kilometres away, has a Genoese castle and a Sunday market.'
  ],
  see: [
    { n: 'The Temple of Dionysus',
      d: 'By Hermogenes, the largest to that god anywhere, with columns re-erected since 2010.' },
    { n: 'The theatre',
      d: 'On the hillside with its seating among olive trees, unexcavated and completely open.' },
    { n: 'The olive groves',
      d: 'The whole site is in old olives above the sea, which is the reason to walk it slowly.' },
    { n: 'The two harbours',
      d: 'North and south of the promontory, both silted, both still visible as bays.' },
    { n: 'Sigacik',
      d: 'Two kilometres away, a fishing village inside a Genoese castle, with a Sunday market worth timing for.' },
    { n: 'Akkum beach',
      d: 'Below Sigacik, sandy and shallow, with a reliable afternoon wind and a windsurfing school.' }
  ],
  when: 'April to June and September to October. Little shade on the temple terrace.',
  stay: 'Two hours.',
  move: 'Sixty kilometres southwest of Izmir near Sigacik. A car.',
  eat: 'Fish inside the castle walls at Sigacik, and the local olive oil, which is sold at the Sunday market.'
},

'THR-saros': {
  intro: [
    'The Gulf of Saros is the bay on the northern side of the Gallipoli peninsula, and it is the cleanest water in the Marmara region because it is open to the Aegean and has almost no industry or river discharge on it. It is a diving destination on that account and because of what is on the bottom.',
    'The wrecks are from 1915. The Allied fleet operated in this gulf through the Gallipoli campaign and several ships went down, including the British submarine E15, and there are aircraft and landing craft as well. Visibility is regularly twenty-five metres or more. The dive operators are at Erikli and Gaziköy and the sites are a short boat ride out.',
    'Above water the gulf has long shallow beaches with a reliable afternoon wind, which has made Erikli and Ucmakdere kitesurfing spots. There are no large hotels. The northern Gallipoli battlefield sites at Suvla Bay are on the southern shore of the gulf, which makes for an odd combination: the diving and the memorials are the same campaign seen from two sides of the water.'
  ],
  see: [
    { n: 'The 1915 wrecks',
      d: 'Including the submarine E15, with visibility regularly over twenty-five metres. Operators at Erikli and Gazikoy.' },
    { n: 'The water quality',
      d: 'Open to the Aegean with no industry on the gulf, which makes it the clearest water in the Marmara region.' },
    { n: 'Kitesurfing at Erikli',
      d: 'Shallow, flat and a dependable afternoon wind, with schools on the beach.' },
    { n: 'Suvla Bay',
      d: 'On the southern shore, the August 1915 landing beaches, with cemeteries and almost no visitors.' },
    { n: 'Ucmakdere',
      d: 'A paragliding and kitesurfing village on the northern shore under a steep ridge.' },
    { n: 'The beaches',
      d: 'Long and shallow along the north shore, with no large hotels on any of them.' }
  ],
  when: 'June to September for diving and the wind. The gulf is rough and cold the rest of the year.',
  stay: 'Three nights.',
  move: 'Three hours from Istanbul. A car. Dive operators collect from the villages they are based in.',
  eat: 'Fish at Erikli and Gazikoy, and the Thracian wine from the vineyards immediately inland.'
},

'BLK-kure': {
  intro: [
    'The Kure Mountains national park covers about thirty-seven thousand hectares between Kastamonu and the Black Sea coast, and it protects the largest intact karst landscape in Turkey along with the best remaining tract of the humid Euxine forest. It is one of nine Turkish sites on the PAN Parks list and it is among the least visited protected areas in the country.',
    'The karst is the thing: there are over a hundred and fifty caves, several of them major systems, and a set of deep narrow canyons where rivers have cut down through the limestone. Valla canyon is twelve kilometres long and up to eight hundred metres deep and is one of the most serious canyoning routes in Europe, with a through-trip that takes several days and requires full technical kit and a guide.',
    'For everyone else there are viewpoints over the canyons, boardwalks into the gorges at Horma and Ilica, waterfalls, and the Ilgarini cave, which has a chamber large enough to hold a ruined chapel inside it. The villages have wooden houses in the Kastamonu style and almost no services, so the base is Pinarbasi or Kastamonu town. Bears, wolves and lynx are all present.'
  ],
  see: [
    { n: 'Valla canyon viewpoint',
      d: 'Eight hundred metres deep and a few metres wide at the bottom. The viewpoint is easy; the canyon is not.' },
    { n: 'Horma canyon boardwalk',
      d: 'A walkway bolted into the gorge for about two kilometres, which is the accessible version of the landscape.' },
    { n: 'Ilgarini cave',
      d: 'A chamber large enough to contain a ruined chapel, reached by a two-hour walk and a descent.' },
    { n: 'Ilica waterfall',
      d: 'In the forest near Pinarbasi, with a short path in, and nobody there on a weekday.' },
    { n: 'The Euxine forest',
      d: 'Beech, fir and box, the best remaining tract of it, with bears, wolves and lynx present.' },
    { n: 'The wooden villages',
      d: 'Kastamonu-style timber houses in the valleys, unrestored and still lived in.' }
  ],
  when: 'June to September. The forest is wet in every month and the tracks are poor after rain.',
  stay: 'Two nights at Pinarbasi.',
  move: 'An hour and a half north of Kastamonu. A car with clearance; several access roads are unsurfaced.',
  eat: 'Kastamonu is known for its pastirma and its etli ekmek. Pinarbasi has two or three simple places.'
},

'KAC-tortum': {
  intro: [
    'Tortum Falls is the largest waterfall in Turkey, about forty-eight metres high and twenty-one wide, on the Tortum river in the mountains north of Erzurum. It exists because of a landslide: a slope collapsed into the valley some three centuries ago, dammed the river, created Lake Tortum above it, and the overflow now drops over the blockage.',
    'There is a viewing platform reached from the road and a path down towards the plunge pool. The flow varies enormously with the season, because a hydroelectric scheme diverts water, and in late summer it can be reduced to a trickle. May and June, with the snowmelt, are when it actually looks like the largest waterfall in the country.',
    'The lake above it is eight kilometres long, deep and cold, with poplars along the shore, and the road up the valley is one of the better drives in the northeast. The whole area is Georgian church country: Haho and Oshki are within an hour, and the Yusufeli valleys are to the north. Combining the falls with two or three of the churches makes a good day out of Erzurum.'
  ],
  see: [
    { n: 'The falls from the platform',
      d: 'Forty-eight metres over a landslide dam, and best in May and June when the snowmelt is in the river.' },
    { n: 'The path down',
      d: 'Towards the plunge pool, steep and slippery in spray, and much better than the view from the top.' },
    { n: 'Lake Tortum',
      d: 'Eight kilometres long above the falls, formed by the same landslide, with poplars on the shore.' },
    { n: 'The valley drive',
      d: 'From Erzurum north through the gorge, which is one of the better roads in this part of the country.' },
    { n: 'Haho and Oshki',
      d: 'Two tenth-century Georgian churches within an hour, both in villages, both remarkable.' },
    { n: 'The flow warning',
      d: 'A hydro scheme takes water off upstream, so late summer can leave very little. Check before driving out.' }
  ],
  when: 'May and June for the water. July to September for the drive and the churches.',
  stay: 'Two hours at the falls, a full day with the churches.',
  move: 'A hundred kilometres north of Erzurum on the Artvin road. A car.',
  eat: 'Uzundere or Yusufeli have simple places. Erzurum for cag kebabi.'
},

'TRZ-hagia-sophia-trabzon': {
  intro: [
    'The Hagia Sophia at Trabzon was built in the 1250s under Manuel I Komnenos, emperor of Trebizond, and it is the best surviving building of that curious state: a Byzantine empire in exile that outlived Constantinople by eight years and traded with Persia, Georgia and the Mongols.',
    'The architecture mixes sources. The plan is a cross-in-square with three porches, which is Byzantine; the external relief carving on the south porch, showing Adam and Eve and the creation in a frieze, is Seljuk and Georgian in manner and is unusual on a Byzantine church; and the detached bell tower was added in 1443. The whole thing sits in a garden above the sea two kilometres west of the city centre.',
    'The frescoes inside are the reason it matters: a Pantocrator in the dome, an Ascension, and cycles of the life of Christ and the miracles, painted in the 1260s and among the best of the period anywhere. It was converted to a mosque in 1584, became a museum in 1964, and was reconverted to a mosque in 2013, which means the floor mosaic is carpeted over, the apse is curtained during prayer, and visiting hours are restricted. Go outside prayer times and check locally first.'
  ],
  see: [
    { n: 'The dome frescoes',
      d: 'A Pantocrator and the Ascension from the 1260s, among the best surviving Byzantine painting of the period.' },
    { n: 'The south porch relief',
      d: 'A frieze of Adam and Eve and the creation carved outside, in a Seljuk and Georgian manner, which is rare on a church.' },
    { n: 'The bell tower',
      d: 'Detached, added in 1443, with its own frescoes inside, and separate from the main building.' },
    { n: 'The setting',
      d: 'In a garden on a terrace above the sea, two kilometres west of the centre, which is quiet and green.' },
    { n: 'The current arrangement',
      d: 'A working mosque since 2013. The floor is covered and access is restricted; go outside the five prayers.' },
    { n: 'Sumela',
      d: 'Forty-five kilometres south, and the other reason to be in Trabzon.' }
  ],
  when: 'Any month. Outside prayer times, and check locally; access arrangements have changed and may change again.',
  stay: 'An hour.',
  move: 'Two kilometres west of central Trabzon, a short taxi or a city bus along the shore road.',
  eat: 'Back in the centre for Akcaabat kofte, or up to the Boztepe terrace for tea with the port below.'
},

'KAC-yusufeli': {
  intro: [
    'Yusufeli is a town in the Coruh valley in Artvin province, and the honest thing to say is that the town you may read about no longer exists where it was. The Yusufeli dam, completed in 2022 and one of the highest in the world at two hundred and seventy-five metres, flooded the old town, and the population was moved to a new settlement built upslope.',
    'The Coruh was one of the best whitewater rivers in the world and hosted international rafting competitions. The dam has ended that on the lower river, which is a loss people in the valley talk about with some bitterness, along with the loss of the orchards and the old houses. Rafting still runs on upper sections and on tributaries.',
    'What remains is the Barhal valley and the other side valleys going up into the northern Kackar, which are above the reservoir and unaffected. Barhal has a tenth-century Georgian church in use as a mosque, there are guesthouses in the villages, and the trail over the range to Yukari Kavron on the Black Sea side starts from here. That traverse, two to four days over a pass at around thirty-four hundred metres, is the best long walk in Turkey.'
  ],
  see: [
    { n: 'The Barhal church',
      d: 'Parkhali, a tenth-century Georgian basilica still used as a mosque, which is why it survived intact.' },
    { n: 'The Kackar traverse',
      d: 'From Barhal or Olgunlar over a pass at about thirty-four hundred metres to the Black Sea side. Two to four days.' },
    { n: 'The side valleys',
      d: 'Barhal, Hevek and Olgunlar, above the reservoir, with guesthouses and no development.' },
    { n: 'The dam',
      d: 'Two hundred and seventy-five metres, which flooded the old town in 2022. Ask locally; people will tell you about it.' },
    { n: 'Rafting on the upper Coruh',
      d: 'Still running on sections above the reservoir, though the world-class water below is gone.' },
    { n: 'The Georgian churches',
      d: 'Several within a day from here, in valleys on rough roads, and almost never visited.' }
  ],
  when: 'July to September. The passes are snowed shut until late June.',
  stay: 'Three nights, or four to walk the traverse.',
  move: 'Three hours from Erzurum or two from Artvin. A car; the side valley roads are rough.',
  eat: 'Guesthouse dinners in the valleys, which is a set meal and the only option above the town.'
},

'TRZ-zilkale': {
  intro: [
    'Zil Kale stands on a rock spur in the Firtina gorge, about fifty metres above the river, with forested slopes rising on every side, and it is one of the most dramatically sited buildings in Turkey. It is a small castle, probably Byzantine in foundation with Genoese and later Ottoman work, and its purpose was to watch the route from the coast up into the Kackar.',
    'The name means bell castle, and the explanation given locally is that a bell was rung to signal up and down the valley between this and the other castles on the same route, of which there were several. The three-storey keep is substantially intact, with a stair up the inside, and parts of the curtain wall and a chapel survive.',
    'The setting is the point. The gorge here is narrow, the forest comes down to the water, cloud fills the valley most mornings, and the castle sits in the middle of it on a crag with the river turning below. A short steep path goes up from a car park and takes ten minutes. It is on the road up to Camlihemsin and Ayder, so it fits into any trip into the valley, and it is the thing people photograph from this part of the country.'
  ],
  see: [
    { n: 'The keep',
      d: 'Three storeys standing, with a stair inside and the river fifty metres below the windows.' },
    { n: 'The setting from the road',
      d: 'Stop at the bend below. The castle on the crag with forest above and the gorge below is the photograph.' },
    { n: 'The chapel',
      d: 'A small vaulted chapel in the lower enclosure, which is what dates the foundation to the Byzantine period.' },
    { n: 'The morning cloud',
      d: 'Fills the gorge most mornings in summer, which is the reason to be here early rather than at midday.' },
    { n: 'The Firtina valley road',
      d: 'Which this sits on, running from Ardesen up to Camlihemsin and the yayla above.' },
    { n: 'The arch bridges',
      d: 'Ottoman single-span stone bridges across the river at several points in the same valley.' }
  ],
  when: 'July to September. Rain is likely in any month and the road is slow.',
  stay: 'An hour.',
  move: 'Fifteen kilometres above Camlihemsin in the Firtina valley. A car; the last stretch is narrow.',
  eat: 'Trout at one of the riverside places at Camlihemsin, and muhlama.'
},

'PAM-denizli': {
  intro: [
    'Denizli is a city of about seven hundred thousand on the inland Aegean plateau, and for almost every visitor it is a transit point: the airport and the bus station for Pamukkale, which is twenty kilometres north, and for Laodicea, which is six. It is an industrial city built on textiles and it does not pretend to be anything else.',
    'What it does have is the Laodicea site on its northern edge, which has been transformed by excavation since 2003 and now has a re-erected colonnaded street and one of the earliest purpose-built churches in Anatolia. That is a genuine reason to stop rather than pass through.',
    'The city’s own contribution to Turkish culture is a chicken. The Denizli cockerel is a breed with an unusually long crow, up to twenty seconds, which is a matter of local pride, and there is a statue of one in the centre. There is also Denizli kebabi, a whole lamb shoulder slow roasted, which is a serious dish and is worth timing a lunch for. The Honaz mountain, at two and a half thousand metres, is a national park on the eastern edge.'
  ],
  see: [
    { n: 'Laodicea',
      d: 'Six kilometres north, with a re-erected colonnaded street and an intact early church baptistery.' },
    { n: 'Denizli kebabi',
      d: 'A whole lamb shoulder slow roasted, which is the city’s dish and is worth planning a lunch around.' },
    { n: 'The Denizli cockerel',
      d: 'A local breed with a crow lasting up to twenty seconds, a point of real civic pride, with a statue in the centre.' },
    { n: 'Honaz Dagi',
      d: 'Two and a half thousand metres, a national park on the eastern edge of the city, with forest and walking.' },
    { n: 'The Ataturk Ethnography Museum',
      d: 'In an old Denizli house, with the local textiles that the city’s industry grew out of.' },
    { n: 'Kaklik cave',
      d: 'Thirty kilometres northeast, a collapsed cave with travertine terraces inside, like a small underground Pamukkale.' }
  ],
  when: 'April to June and September to October.',
  stay: 'A night at most, or a few hours between transport and Pamukkale.',
  move: 'Cardak airport is sixty kilometres east with domestic flights. Trains and buses to Izmir and Istanbul.',
  eat: 'Denizli kebabi, which several places in the centre do and which takes hours to cook, so go at lunchtime.'
},

'PAM-kaklik': {
  intro: [
    'Kaklik Cave is thirty kilometres northeast of Denizli, and it is effectively a small Pamukkale underground. A cave system whose roof collapsed has left an open sinkhole about fifteen metres deep with a chamber off it, and hot sulphurous spring water runs through it depositing travertine in terraces and curtains exactly as it does on the surface at Pamukkale.',
    'The difference is the scale and the light. It is small, maybe sixty metres across, and because it is partly roofed the formations are wet, growing and in some places still pure white rather than weathered grey. There are stalactites, flowstone curtains and small terraced pools with water running over the lips, and a boardwalk takes you round and down.',
    'It smells strongly of sulphur, which is the trade-off, and the air in the lower chamber is humid. There is a small pool outside fed by the spring that people bathe in. The whole visit takes forty minutes and it is the obvious thing to do if you are at Pamukkale and want the same geology without the crowds, because almost nobody comes here.'
  ],
  see: [
    { n: 'The travertine terraces',
      d: 'Forming inside the sinkhole, wet and still white, which is what Pamukkale’s looked like before they dried.' },
    { n: 'The flowstone curtains',
      d: 'Sheets of deposit hanging down the chamber walls with water running over them.' },
    { n: 'The boardwalk',
      d: 'Round the rim and down into the chamber, which is the whole route and takes twenty minutes.' },
    { n: 'The thermal pool',
      d: 'Outside, fed by the same spring, shallow and warm, and used by local families.' },
    { n: 'The sulphur',
      d: 'Strong. It is the reason the deposits form and the reason some people leave after ten minutes.' },
    { n: 'The comparison with Pamukkale',
      d: 'Same chemistry, a thousandth of the scale, and almost no visitors. Worth doing both in one day.' }
  ],
  when: 'Any month. It is enclosed and humid, so cooler weather is better.',
  stay: 'Forty minutes.',
  move: 'Thirty kilometres northeast of Denizli near Honaz. A car; there is no useful public transport.',
  eat: 'Kaklik village has a tea house. Denizli for lunch.'
},

'BLK-kastamonu': {
  intro: [
    'Kastamonu is a city of a hundred and fifty thousand in the western Black Sea hills, and it is where Ataturk gave the Hat Speech in 1925, announcing the ban on the fez and the adoption of European dress, which he did deliberately in a conservative provincial town rather than in Istanbul or Ankara. The house he stayed in is a museum.',
    'The town has a Byzantine and Seljuk castle on a crag in the middle of it, a good many Ottoman timber houses, and several thirteenth and fourteenth-century buildings including the Ismail Bey complex and the Atabey mosque. The Nasrullah mosque and its bridge and ablution fountains make a coherent Ottoman square in the centre.',
    'The province is heavily forested and the villages hold some of the best timber architecture in Turkey. Kasaba village, twenty kilometres away, has the Mahmut Bey mosque of 1366, which is a wooden-columned mosque with a painted ceiling, carved doors and almost no alteration, and it is one of the finest medieval wooden interiors in the country. The Kure Mountains national park is an hour north and the food here is taken seriously.'
  ],
  see: [
    { n: 'The Mahmut Bey mosque at Kasaba',
      d: 'A 1366 wooden-columned mosque with a painted ceiling and carved doors, nearly unaltered. The best thing in the province.' },
    { n: 'The castle',
      d: 'Byzantine and Seljuk on a crag in the middle of the city, with the whole valley from the top.' },
    { n: 'The Hat Speech house',
      d: 'Where Ataturk stayed in 1925 when he announced the dress reform, kept as a museum.' },
    { n: 'The Ismail Bey complex',
      d: 'A fifteenth-century mosque, madrasa and soup kitchen on the hillside, with its own small bazaar.' },
    { n: 'The Ottoman houses',
      d: 'Timber-framed with projecting storeys, through the old quarter, in varying states and mostly lived in.' },
    { n: 'The Kure Mountains',
      d: 'An hour north, with the canyons, the caves and the best remaining Euxine forest in Turkey.' }
  ],
  when: 'May to October. The hills are wet and snowy in winter.',
  stay: 'One night.',
  move: 'Four hours from Ankara. A car for the villages and the national park.',
  eat: 'Kastamonu pastirma, which competes with Kayseri’s, and etli ekmek. The province also makes a well-known simit.'
},

'ANK-kizilcahamam': {
  intro: [
    'Kizilcahamam is a spa town eighty kilometres north of Ankara in the forested hills on the way to the Black Sea, and the name means red bath, after the iron content of the water. There are a dozen thermal springs around the town, with water between forty and eighty degrees coming out of them, and the whole local economy is hotels with thermal pools.',
    'It is a Turkish domestic destination rather than an international one, which means the hotels are large, the pools are busy with families, and nobody speaks English. The water is genuinely good and the treatment culture is serious: people come for two-week courses prescribed for rheumatic complaints, and the hotels have physiotherapists.',
    'The reason to know about it is as a stop rather than a destination. It is directly on the Ankara to Istanbul and Ankara to Black Sea roads, it is in pine and oak forest with walking tracks, and the Soguksu national park ten kilometres away is one of the better bits of forest within reach of the capital, with a bearded vulture population and a canyon walk. The town also has an Ottoman bath still working on one of the hottest springs.'
  ],
  see: [
    { n: 'The thermal pools',
      d: 'Forty to eighty degrees at source, in a dozen hotels, used for prescribed two-week courses as much as for pleasure.' },
    { n: 'The Ottoman hamam',
      d: 'Still working on one of the hottest springs in the middle of the town, and much cheaper than the hotels.' },
    { n: 'Soguksu national park',
      d: 'Ten kilometres away, pine and oak forest with a canyon walk and a bearded vulture population.' },
    { n: 'The Kirmir canyon',
      d: 'A gorge on the river below the town with a path along it and trout restaurants at the entrance.' },
    { n: 'The forest tracks',
      d: 'Marked walks out of the town into the hills, which almost nobody takes because they came for the water.' },
    { n: 'Kose Pinari',
      d: 'A spring and picnic area in the forest, which is where Ankara comes at the weekend.' }
  ],
  when: 'Any month. Winter is the best time for a thermal town and the forest is good in October.',
  stay: 'One or two nights.',
  move: 'Eighty kilometres north of Ankara on the Istanbul road, an hour and a quarter. Buses run frequently.',
  eat: 'Trout at the canyon restaurants, and the local flatbread baked on a griddle.'
},

'BOD-pedasa': {
  intro: [
    'Pedasa is a Carian settlement on a hill about five kilometres inland from Bodrum, at around two hundred and fifty metres, and it is the oldest site on the peninsula: Carian rather than Greek, occupied from the second millennium BC, and recorded by Herodotus as one of the Lelegian towns whose people were moved into Halicarnassus by Mausolus in the fourth century BC.',
    'What is there is modest and the interest is in the kind of thing it is. There is a circuit of Carian wall in large unmortared blocks, a Carian temple terrace, a necropolis of chamber tombs, and the remains of a village, all in olive and pine scrub with goat paths through it. Excavation has been going on since 2008 and is slow.',
    'The real reason to go is the walk and the view. The hills behind Bodrum are a network of old tracks between the Lelegian hill sites, through olives, pines and thyme, and from Pedasa you see the whole peninsula and across to Kos. The Carian Trail, a waymarked long-distance path of about eight hundred kilometres, runs through here, and the section over these hills is the easiest introduction to it.'
  ],
  see: [
    { n: 'The Carian walls',
      d: 'Large unmortared blocks round the hilltop, pre-Greek, which is what makes the site different from everything coastal.' },
    { n: 'The chamber tombs',
      d: 'A necropolis of Lelegian tombs on the slopes, several of them open, built in the same dry-stone technique.' },
    { n: 'The view',
      d: 'The whole Bodrum peninsula and across to Kos, from two hundred and fifty metres, with nothing built around you.' },
    { n: 'The Carian Trail',
      d: 'An eight-hundred-kilometre waymarked path, of which the section over these hills is the gentlest part.' },
    { n: 'The other Lelegian sites',
      d: 'Several more hilltop settlements on the peninsula, linked by old tracks, almost none of them signposted.' },
    { n: 'The thyme and olives',
      d: 'The hills are not much else, which is where the Bodrum honey and oil come from.' }
  ],
  when: 'February to May and October to November. The hills are hot and waterless in summer.',
  stay: 'Three hours including the walk.',
  move: 'Five kilometres inland from Bodrum, reached by a track from Konacik. No signage worth relying on; take a GPS track.',
  eat: 'Nothing out there. Carry water, which matters here, and eat back in Bodrum.'
},

'VAN-hakkari-road': {
  intro: [
    'The Cilo and Sat ranges in Hakkari province are the highest mountains in Turkey outside Ararat, with Resko at four thousand one hundred and thirty-five metres, and they hold the country’s only substantial glaciers outside the Ararat ice cap. The landscape is alpine limestone: knife ridges, cirques, and about a dozen small glacial lakes at three thousand metres and above.',
    'This is also the most sensitive region in Turkey to travel in. The province was closed for much of the 1990s and 2000s, it is on the Iraqi and Iranian borders, and access depends on the current security situation, which changes. A national park was declared in 2020 and tourism is being actively encouraged, with a road improved to the Berçelan plateau, but anyone going should check the position locally first and go with a Hakkari-based guide.',
    'If it is open, the walking is as good as anything in the Middle East. The standard objectives are the Cilo glacier, which has retreated dramatically and is monitored, the Sat lakes, and Resko itself, which is a scramble from a high camp. The access is from Hakkari town or Yuksekova, the villages are Kurdish, and the hospitality is a thing people remember longer than the mountains.'
  ],
  see: [
    { n: 'The Cilo glacier',
      d: 'Turkey’s largest outside Ararat, retreating fast and monitored, reached from the Bercelan plateau.' },
    { n: 'The Sat lakes',
      d: 'A dozen glacial tarns above three thousand metres in a limestone cirque, with snow banks into August.' },
    { n: 'Resko',
      d: 'Four thousand one hundred and thirty-five metres, a scramble from a high camp, and the second highest in Turkey.' },
    { n: 'The Bercelan plateau',
      d: 'High pasture above Hakkari with a road now improved to it, which is the normal starting point.' },
    { n: 'The villages',
      d: 'Kurdish, with yayla above them, and a hospitality that is the thing most visitors talk about afterwards.' },
    { n: 'Checking first',
      d: 'Not optional. Security conditions change; ask in Hakkari or Van and use a local guide.' }
  ],
  when: 'July to September. Everything is snowed in otherwise and the high camps need settled weather.',
  stay: 'Five days minimum.',
  move: 'Fly to Van, then four hours south, or to Yuksekova. A Hakkari-based guide, and check conditions before committing.',
  eat: 'Village food, which is what you are given, and a great deal of tea.'
},

'KON-kizildag': {
  intro: [
    'The Taskent highlands are the high limestone country in the western Taurus south of Konya, between about fifteen hundred and twenty-five hundred metres, and they are the summer pasture of the Konya plain. Villages at this altitude are inhabited only from May to October and the economy is sheep, goats and apples.',
    'This is not a sightseeing destination and there is nothing ticketed in it. What there is is high open country with juniper and cedar, karst sinkholes and dolines, caves, and a road system that goes over passes at two thousand metres and drops to the Mediterranean at Alanya in about two hours, which makes it one of the better mountain drives in Turkey.',
    'The specific things worth stopping for are the Taurus cedar, Cedrus libani, which grows in natural stands on these slopes and is the same species as the cedars of Lebanon; the yayla at Baris and Avsar, which are wooden and stone summer villages; and the Kizildag plateau with its sinkholes. The apples from Taskent are sold across Turkey and the honey from the cedar slopes is a serious local product.'
  ],
  see: [
    { n: 'The cedar stands',
      d: 'Natural Cedrus libani on the slopes, the same species as the cedars of Lebanon, protected in several reserves.' },
    { n: 'The pass road to Alanya',
      d: 'Over two thousand metres and down to the Mediterranean in two hours, which is one of the better drives in the country.' },
    { n: 'The summer yayla',
      d: 'Stone and timber villages at two thousand metres, occupied May to October and shut the rest of the year.' },
    { n: 'The sinkholes',
      d: 'Karst dolines and collapse features across the Kizildag plateau, several of them large and unfenced.' },
    { n: 'The cedar honey',
      d: 'From the high slopes, dark and resinous, and sold at the roadside through the summer.' },
    { n: 'The apples',
      d: 'Taskent apples are sold nationally and the harvest is September and October.' }
  ],
  when: 'June to September. The passes close with snow from November to April.',
  stay: 'A day driving, or a night in a yayla village if you can arrange it.',
  move: 'Two hours south of Konya or two north of Alanya. A car with decent clearance, and fill up before you start.',
  eat: 'Village places in Taskent, and the honey and apples from the roadside.'
},

'BOD-turgutreis': {
  intro: [
    'Turgutreis is a town of about ten thousand on the western tip of the Bodrum peninsula, named after the sixteenth-century Ottoman admiral Turgut Reis, who was born in the village of Karatoprak which is now this place, and who is a considerable figure in Mediterranean naval history and in Malta, where he died besieging the island in 1565.',
    'It is a residential and holiday town rather than a resort of the Bodrum kind, with a long marina, a Saturday market that is the biggest on the peninsula, and the clearest westward view on the coast. Because it faces due west with nothing between it and the Greek islands, the sunsets here are the ones people on the peninsula drive to, with Kos and the smaller islands in silhouette.',
    'The beaches in the town are narrow and busy. The better ones are south at Akyarlar and Bagla, which are sand, and Kadikalesi north, which has a Byzantine fortress ruin behind it. The ferry to Kos goes from here as well as from Bodrum. The town is a reasonable base if you want somewhere cheaper and quieter than Bodrum with a car to get around.'
  ],
  see: [
    { n: 'The sunset',
      d: 'Due west with Kos and the islands in silhouette and nothing in the way. The best on the peninsula.' },
    { n: 'The Saturday market',
      d: 'The largest on the peninsula, produce and textiles, and where the whole western end shops.' },
    { n: 'Akyarlar and Bagla',
      d: 'Sand beaches south of the town, shallow and shelving, and better than anything in Turgutreis itself.' },
    { n: 'Kadikalesi',
      d: 'North of the town, with a Byzantine fortress ruin behind the beach and a quieter waterfront.' },
    { n: 'The Turgut Reis memorial',
      d: 'In the town, for the admiral born here who became one of the great Ottoman naval commanders.' },
    { n: 'The Kos ferry',
      d: 'From the marina, forty-five minutes, and an easy day in Greece.' }
  ],
  when: 'May, June, September and October. August is hot and the town is full.',
  stay: 'Three nights as a base.',
  move: 'Twenty kilometres from Bodrum, twenty-five from the airport. A car for the beaches; the dolmus runs along the main road.',
  eat: 'Fish at the marina, and the Bodrum artichokes in spring, which the whole peninsula cooks in olive oil with broad beans.'
},

'BLK-zonguldak': {
  intro: [
    'Zonguldak is the centre of the Turkish hard coal industry and it is not a tourist town. The basin here holds the only significant coking coal in Turkey, it has been mined since 1848, and the city of two hundred thousand exists because of it. Working conditions have historically been hard and disasters have been frequent, which the Mining Museum does not conceal.',
    'That museum, built in a former gallery in the middle of the city, is the reason to come. You go into the actual workings, see the machinery, the seams and the conditions, and the account of the industry’s history, including the conscription of villagers to work the mines in the 1940s, is direct. It is the best industrial museum in Turkey.',
    'The coast either side is a different matter. The Black Sea cliffs run west towards Amasra and east towards Sinop with forest on top and almost no development, and the beaches at Kapuz and Uzunkum are municipal and busy. The Gokgol cave, eight kilometres inland, is a large system with about a kilometre open on walkways. The country inland is heavily wooded and the villages have good timber houses.'
  ],
  see: [
    { n: 'The Mining Museum',
      d: 'In a real gallery under the city, with the machinery and seams in place, and an honest account of the industry.' },
    { n: 'Gokgol cave',
      d: 'Eight kilometres inland, a large system with about a kilometre open on walkways and good formations.' },
    { n: 'The coast to Amasra',
      d: 'Ninety kilometres west on a cliff road through forest, with almost nothing built on it.' },
    { n: 'The Harmankaya canyon',
      d: 'Inland, a gorge with waterfalls and a walkway, which is a local weekend destination.' },
    { n: 'The pit heads',
      d: 'Still working, visible across the city, which is the thing that makes Zonguldak unlike anywhere else on this coast.' },
    { n: 'The timber villages',
      d: 'Inland in the forest, with Black Sea wooden houses, unrestored and lived in.' }
  ],
  when: 'June to September for the coast. The museum is indoors and works in any month.',
  stay: 'One night, or a few hours for the museum on the way along the coast.',
  move: 'Four hours from Istanbul, three from Ankara. There is an airport with limited flights.',
  eat: 'Black Sea fish on the waterfront, and the local Zonguldak simit and kuyu kebabi.'
}
};

/* Look-up used by the place page. */
function trGuide(id){ return TR_GUIDE[id] || null; }
function trGuideCount(){ return Object.keys(TR_GUIDE).length; }
