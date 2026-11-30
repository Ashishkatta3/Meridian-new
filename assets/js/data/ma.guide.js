/* ===========================================================
   MOROCCO — the written guides

   One entry per place: three paragraphs of introduction, six
   things to see, and the four practical lines the place page
   renders as a table. Loaded on demand by core/lazy.js rather
   than on first paint, because it is large and almost nobody
   opens every place.

   MA_WIKI is the override list for the photo lookup: the
   title to ask Wikipedia for when the place name alone would
   land on the wrong article or on a disambiguation page.
   =========================================================== */

const MA_WIKI = {
  "MRK-jemaa-el-fna": "Jemaa el-Fnaa",
  "MRK-medina-souks": "Marrakesh",
  "MRK-koutoubia": "Koutoubia Mosque",
  "MRK-bahia-palace": "Bahia Palace",
  "MRK-jardin-majorelle": "Majorelle Garden",
  "MRK-ben-youssef": "Ben Youssef Madrasa",
  "MRK-saadian-tombs": "Saadian Tombs",
  "MRK-yves-saint-laurent": "Musée Yves Saint Laurent Marrakech",
  "MRK-el-badi": "El Badi Palace",
  "MRK-menara-gardens": "Menara gardens",
  "MRK-gueliz": "Gueliz",
  "MRK-ourika-valley": "Ourika",
  "MRK-agafay": "Agafay Desert",
  "FES-fes-el-bali": "Fes el Bali",
  "FES-chouara-tannery": "Chouara Tannery",
  "FES-al-qarawiyyin": "University of al-Qarawiyyin",
  "FES-bou-inania": "Bou Inania Madrasa",
  "FES-volubilis": "Volubilis",
  "FES-meknes": "Meknes",
  "FES-moulay-idriss": "Moulay Idriss Zerhoun",
  "FES-bab-boujloud": "Bab Bou Jeloud",
  "FES-dar-batha": "Dar Batha",
  "FES-sefrou": "Sefrou",
  "RAB-kasbah-oudayas": "Kasbah of the Udayas",
  "RAB-hassan-tower": "Hassan Tower",
  "RAB-chellah": "Chellah",
  "RAB-rabat-medina": "Rabat",
  "RAB-mohammed-vi-museum": "Mohammed VI Museum of Modern and Contemporary Art",
  "RAB-sale-medina": "Salé",
  "RAB-grand-theatre": "Grand Théâtre de Rabat",
  "RAB-plage-temara": "Temara",
  "CAS-hassan-ii-mosque": "Hassan II Mosque",
  "CAS-art-deco-centre": "Casablanca",
  "CAS-old-medina": "Old Medina of Casablanca",
  "CAS-corniche-ain-diab": "Ain Diab",
  "CAS-mahkama-du-pacha": "Mahkama of the Pasha",
  "CAS-villa-des-arts": "Villa des Arts",
  "TAN-tangier-medina": "Tangier",
  "TAN-cap-spartel": "Cap Spartel",
  "TAN-tetouan": "Tétouan",
  "TAN-asilah": "Asilah",
  "TAN-larache-lixus": "Lixus (ancient city)",
  "TAN-al-hoceima": "Al Hoceima",
  "TAN-cap-malabata": "Cap Malabata",
  "TAN-ksar-el-kebir": "Moulay Bousselham",
  "CHE-chefchaouen": "Chefchaouen",
  "CHE-akchour": "Akchour",
  "CHE-talassemtane": "Talassemtane National Park",
  "CHE-ouazzane": "Ouazzane",
  "ATH-toubkal": "Toubkal",
  "ATH-imlil": "Imlil",
  "ATH-tizi-n-tichka": "Tizi n’Tichka",
  "ATH-ait-bougmez": "Aït Bougmez",
  "ATH-ouzoud": "Ouzoud Falls",
  "ATH-toubkal-np": "Toubkal National Park",
  "ATH-telouet": "Telouet Kasbah",
  "ATH-oukaimeden": "Oukaïmeden",
  "ATH-setti-fatma": "Setti Fatma",
  "ATH-m-goun": "Ighil M’Goun",
  "ATH-tin-mal": "Tinmel Mosque",
  "ATM-ifrane": "Ifrane",
  "ATM-cedar-forest": "Cedrus atlantica",
  "ATM-ouzoud-middle": "Bin el Ouidane",
  "ATM-aguelmame-sidi-ali": "Sidi Ali Lake",
  "ATM-sources-oum-rbia": "Oum Er-Rbia River",
  "ATM-khenifra": "Khenifra",
  "ATM-moulay-yacoub": "Moulay Yacoub",
  "ATA-tafraoute": "Tafraout",
  "ATA-tiznit": "Tiznit",
  "ATA-sidi-ifni": "Sidi Ifni",
  "ATA-legzira": "Legzira",
  "ATA-amtoudi": "Amtoudi",
  "ATA-tata": "Tata, Morocco",
  "DAD-ait-benhaddou": "Aït Benhaddou",
  "DAD-todra-gorge": "Todgha Gorge",
  "DAD-dades-gorge": "Dadès Gorges",
  "DAD-ouarzazate": "Ouarzazate",
  "DAD-skoura": "Skoura",
  "DAD-noor-solar": "Ouarzazate Solar Power Station",
  "DAD-valley-roses": "Kelaat M’Gouna",
  "DAD-tizi-n-tinififft": "Agdz",
  "SAH-erg-chebbi": "Erg Chebbi",
  "SAH-erg-chigaga": "Erg Chigaga",
  "SAH-merzouga": "Merzouga",
  "SAH-draa-valley": "Draa River",
  "SAH-tinghir": "Tinghir",
  "SAH-rissani": "Rissani",
  "SAH-khamlia": "Khamlia",
  "SAH-mhamid": "M’Hamid El Ghizlane",
  "SAH-figuig": "Figuig",
  "SAH-zagora": "Zagora, Morocco",
  "ESS-essaouira": "Essaouira",
  "ESS-sidi-kaouki": "Sidi Kaouki",
  "ESS-taghazout": "Taghazout",
  "ESS-argan-country": "Argania",
  "ESS-oualidia": "Oualidia",
  "ESS-safi": "Safi, Morocco",
  "ESS-imsouane": "Imsouane",
  "ESS-el-jadida": "El Jadida",
  "AGA-agadir": "Agadir",
  "AGA-paradise-valley": "Paradise Valley, Morocco",
  "AGA-souss-massa": "Souss-Massa National Park",
  "AGA-taroudant": "Taroudant",
  "AGA-tiout": "Tiout",
  "AGA-imouzzer-ida-outanane": "Imouzzer des Ida Outanane",
  "AGA-crocoparc": "Agadir Oufella",
  "OUJ-saidia": "Saïdia",
  "OUJ-beni-snassen": "Beni-Snassen Mountains",
  "OUJ-oujda": "Oujda",
  "OUJ-berkane": "Berkane",
  "OUJ-debdou": "Debdou",
  "OUJ-tazekka": "Tazekka National Park",
  "DAK-dakhla-town": "Dakhla, Western Sahara",
  "DAK-laayoune": "Laayoune",
  "DAK-tarfaya": "Tarfaya"
};

const MA_GUIDE = {
'MRK-jemaa-el-fna': {
  intro: [
    'Jemaa el-Fna is the main square of the Marrakesh medina and it changes completely between day and night. By morning it is orange juice stalls, water sellers in fringed hats, henna artists and snake charmers; by about seven in the evening a hundred food stalls are assembled in the middle of it from nothing.',
    'UNESCO declared it a Masterpiece of the Oral and Intangible Heritage of Humanity in 2001, which was the first time that designation was used and which was created substantially with this square in mind. What it protects is the performance tradition: storytellers, Gnaoua musicians, acrobats and halqa circles.',
    'That tradition is thinning. The storytellers who held crowds in Darija for hours are down to a handful, and much of what a visitor now sees is aimed at visitors. The square is still extraordinary and it is also an aggressive commercial environment: photographs are charged for, and anyone who approaches you wants money.'
  ],
  see: [
    { n: 'The evening food stalls',
      d: 'Around a hundred assembled from nothing each evening, numbered, serving grilled meat, snails and tanjia.' },
    { n: 'The halqa circles',
      d: 'Performance rings of musicians, acrobats and the few remaining storytellers, which form and dissolve through the evening.' },
    { n: 'The rooftop cafés',
      d: 'Round the square, which is where to sit and watch the whole thing assemble at dusk.' },
    { n: 'The Gnaoua musicians',
      d: 'Playing qraqeb and guembri in the square, a tradition with West African roots that is genuinely alive.' },
    { n: 'The snail soup',
      d: 'From the dedicated stalls, served in a broth with liquorice and thyme, which is a local staple rather than a dare.' },
    { n: 'The pressure',
      d: 'Photographs are charged for, and anything offered involves money. Decide what you will pay before engaging.' }
  ],
  when: 'Year round. Evenings from about seven. Avoid the middle of a summer day entirely.',
  stay: 'An evening.',
  move: 'The centre of the medina, walkable from almost any riad in it.',
  eat: 'The numbered food stalls, which are inspected. Pick one that is busy with Moroccans.'
},

'MRK-medina-souks': {
  intro: [
    'The Marrakesh souks run north from Jemaa el-Fna through several kilometres of covered and half-covered lanes, organised historically by trade: Souk Semmarine for textiles, Souk Haddadine for ironwork, Souk Cherratine for leather, Souk des Teinturiers for dyeing.',
    'That organisation is still partly real. The metalworkers are audible before they are visible, the dyers hang skeins over the lanes, and the woodworkers in Souk Chouari still turn on foot-powered lathes. Mixed in with it is a very large quantity of imported goods sold as local craft, and telling them apart takes attention.',
    'Bargaining is the system rather than a game, and the first price is not an insult; it is an opening. A reasonable approach is to decide what the thing is worth to you, offer about a third of the asking price, and walk if you cannot get close. Walking away is normal and nobody takes offence.'
  ],
  see: [
    { n: 'Souk Haddadine',
      d: 'The metalworkers’ lane, audible before it is visible, with lanterns and ironwork made on the spot.' },
    { n: 'Souk des Teinturiers',
      d: 'The dyers’ quarter, with wool skeins hung over the lanes to dry in whatever colour was run that morning.' },
    { n: 'Souk Chouari',
      d: 'Woodworkers turning on foot-powered lathes, which is the quietest and most interesting corner.' },
    { n: 'Souk Cherratine',
      d: 'Leather, worked from the tanneries on the medina edge, where the babouches and bags are made.' },
    { n: 'The spice square',
      d: 'Rahba Kedima, with spices, dried goods, apothecary stalls and a line of rooftop cafés above it.' },
    { n: 'Bargaining',
      d: 'Offer about a third of the asking price and walk if you cannot get close. Walking away is entirely normal.' }
  ],
  when: 'Year round. Mornings are coolest and least crowded. Many shops close Friday midday for prayers.',
  stay: 'Half a day.',
  move: 'On foot from Jemaa el-Fna. Getting lost is unavoidable and a phone map helps less than expected.',
  eat: 'Rooftop cafés above the spice square, and the small places in the lanes where workers eat.'
},

'MRK-bahia-palace': {
  intro: [
    'The Bahia was built between 1866 and 1900 for Si Moussa, grand vizier to the sultan, and then extended enormously by his son Ba Ahmed, who was regent in all but name for the boy sultan Abdelaziz and who assembled the land by buying out and in places evicting the neighbours.',
    'The result is eight hectares of courtyards, gardens and apartments with no overall plan, because it grew by accretion as adjacent plots were acquired, which is why the circulation is confusing and the proportions vary from room to room. It took around a hundred and fifty craftsmen from Fes several years.',
    'What is worth the visit is the surface work: carved cedar ceilings, zellige tiling, carved and painted stucco, and in the Grand Riad a courtyard of orange trees and fountains. Ba Ahmed died in 1900 and the palace was stripped within days by the sultan’s officials, which is why the rooms are empty.'
  ],
  see: [
    { n: 'The Petit Riad courtyard',
      d: 'The oldest part, with a fountain, banana trees and the finest painted cedar ceilings in the palace.' },
    { n: 'The Grand Courtyard',
      d: 'A fifteen hundred square metre marble and zellige court, which is the palace’s one piece of true scale.' },
    { n: 'The Council Chamber',
      d: 'With a muqarnas ceiling in painted cedar, which is the best single ceiling here.' },
    { n: 'The zellige',
      d: 'Hand-cut tile mosaic throughout, with the geometric systems visible if you look at a single panel for a minute.' },
    { n: 'The emptiness',
      d: 'The palace was stripped within days of Ba Ahmed’s death in 1900, which is why there is no furniture.' },
    { n: 'El Badi',
      d: 'Ten minutes away: the ruined sixteenth-century palace, which is the other half of the Marrakesh palace story.' }
  ],
  when: 'Year round. First thing in the morning; it is extremely busy from ten and there is little shade.',
  stay: 'An hour and a quarter.',
  move: 'In the southern medina, fifteen minutes on foot from Jemaa el-Fna.',
  eat: 'The Mellah quarter nearby, and the Kosybar and other places round the Place des Ferblantiers.'
},

'MRK-jardin-majorelle': {
  intro: [
    'The Jardin Majorelle was made from 1923 by Jacques Majorelle, a French painter who settled in Marrakesh, who spent forty years collecting cacti, palms, bamboo and water lilies and who painted the garden’s walls, pots and pergolas in an intense cobalt that is now called Majorelle blue.',
    'He patented the colour. It was mixed to his specification and the garden is still painted in it, which against the green planting and the ochre of the city is the whole visual effect and is the reason this is the most photographed garden in Morocco.',
    'Majorelle died in 1962 and the garden decayed until Yves Saint Laurent and Pierre Bergé bought it in 1980 and restored it. Saint Laurent’s ashes were scattered here and there is a memorial in the garden; the museum devoted to his work is a separate building a few minutes away.'
  ],
  see: [
    { n: 'The Majorelle blue',
      d: 'The cobalt Majorelle patented, on walls, pots and pergolas, against green planting and ochre city.' },
    { n: 'The cactus collection',
      d: 'Several hundred species assembled over forty years, which is the botanical core of the garden.' },
    { n: 'The bamboo walk',
      d: 'A dense shaded avenue which is several degrees cooler than the rest of the garden.' },
    { n: 'Musée Berbère',
      d: 'In Majorelle’s studio, with around six hundred Amazigh objects from the Rif to the Sahara, which is excellent.' },
    { n: 'The Saint Laurent memorial',
      d: 'A Roman column from Tangier in a corner of the garden, where his ashes were scattered in 2008.' },
    { n: 'The ticket system',
      d: 'Timed slots booked online, which are necessary; the garden is small and the queue without one is long.' }
  ],
  when: 'Year round. The first slot of the morning, before the garden fills.',
  stay: 'An hour and a half with the Berber museum.',
  move: 'In Gueliz, fifteen minutes by taxi from the medina. Book online.',
  eat: 'The café in the garden, or the Gueliz restaurants round it.'
},

'MRK-koutoubia': {
  intro: [
    'The Koutoubia was built in the 1150s under the Almohads and its minaret is seventy-seven metres, which makes it the tallest building in the medina and, by municipal rule, in the city: nothing may be built higher. It is visible from almost everywhere in Marrakesh.',
    'It is the prototype. The Giralda in Seville and the Hassan Tower in Rabat were both built to the same design by the same dynasty, and the Koutoubia is the one that was finished and is still in use. The proportions are precise: the tower is exactly five times its width in height.',
    'The name means booksellers, from the manuscript market that stood beside it. The mosque is closed to non-Muslims, as all working mosques in Morocco are, but the exterior, the gardens and the ruins of the first mosque beside it, which was demolished and rebuilt because its qibla was wrong, are open.'
  ],
  see: [
    { n: 'The minaret',
      d: 'Seventy-seven metres, from the 1150s, the prototype for the Giralda in Seville and the Hassan Tower in Rabat.' },
    { n: 'The first mosque ruins',
      d: 'Beside the present one, demolished because the qibla was misaligned, with the foundations exposed.' },
    { n: 'The gardens',
      d: 'Orange trees, roses and palms round the mosque, which are public and are where Marrakshis sit in the evening.' },
    { n: 'The night lighting',
      d: 'The minaret lit after dark, visible from the Jemaa el-Fna rooftops, which is the view to take.' },
    { n: 'The proportions',
      d: 'The tower is five times its width in height, which is the Almohad formula and is why it reads as it does.' },
    { n: 'The access rule',
      d: 'Closed to non-Muslims, as all working mosques in Morocco are except the Hassan II in Casablanca.' }
  ],
  when: 'Year round. Dusk, when the minaret is lit and the call to prayer goes up.',
  stay: 'Forty minutes.',
  move: 'Five minutes on foot from Jemaa el-Fna.',
  eat: 'Jemaa el-Fna, or the Gueliz restaurants ten minutes west.'
},

'MRK-ben-youssef': {
  intro: [
    'The Medersa Ben Youssef was built in the 1560s under the Saadians as a Quranic school, and with around a hundred and thirty student cells round a central courtyard it was the largest in Morocco, housing up to nine hundred students at a time until it closed in 1960.',
    'The courtyard is the reason to come: a rectangular pool, zellige tiling to head height, carved stucco above it and carved cedar above that, with Kufic and cursive inscriptions running round the whole thing. It is the best surviving example of Saadian decorative work in Marrakesh.',
    'It reopened in 2022 after a four-year restoration. The student cells upstairs are tiny, several with windows onto the courtyard, and walking into one makes concrete what the institution actually was, which the courtyard alone does not. Numbers are now timed, which has improved the experience considerably.'
  ],
  see: [
    { n: 'The courtyard',
      d: 'A pool with zellige, carved stucco and cedar above it, which is the best Saadian work in the city.' },
    { n: 'The student cells',
      d: 'Around a hundred and thirty upstairs, very small, several with windows onto the courtyard.' },
    { n: 'The inscriptions',
      d: 'Kufic and cursive Quranic text running round the courtyard, carved and tiled, at several levels.' },
    { n: 'The prayer hall',
      d: 'At the far end, with a mihrab and a carved cedar dome, which is the finest room in the building.' },
    { n: 'The 2022 restoration',
      d: 'Four years of work, with the tiling and stucco consolidated, and timed entry introduced.' },
    { n: 'Musée de Marrakech and the Almoravid Koubba',
      d: 'Both within fifty metres, the second being the oldest building in the city, from the twelfth century.' }
  ],
  when: 'Year round. First slot of the morning for the courtyard without a crowd.',
  stay: 'An hour.',
  move: 'In the northern medina, fifteen minutes on foot from Jemaa el-Fna. Book a timed ticket.',
  eat: 'Small places in the surrounding lanes, and the Dar Cherifa and Terrasse des Épices nearby.'
},

'MRK-yves-saint-laurent': {
  intro: [
    'The Musée Yves Saint Laurent Marrakech opened in 2017 in a purpose-built brick building by Studio KO, a few minutes from the Jardin Majorelle, and it holds a rotating selection from a collection of around five thousand garments and fifteen thousand accessories.',
    'Saint Laurent first came to Marrakesh in 1966, bought a house in the medina the same year and then the Villa Oasis beside the Majorelle garden, and spent part of every year here for the rest of his life. He said the city taught him colour, and the collections show it: the 1967 African collection and a great deal of what followed.',
    'The building is as interesting as the contents. Brick laid in patterns that read as woven cloth on the outside, smooth and dark inside, with the permanent gallery kept at low light for the textiles. There is also a temporary exhibition space, an auditorium, a bookshop and a good café with a terrace.'
  ],
  see: [
    { n: 'The permanent gallery',
      d: 'A rotating selection from five thousand garments, kept at low light, arranged thematically rather than chronologically.' },
    { n: 'The building',
      d: 'Brick laid in patterns that read as woven cloth outside, smooth and dark inside, by Studio KO.' },
    { n: 'The Moroccan influence',
      d: 'Traced directly through the collections from 1966, which is the argument the museum is built round.' },
    { n: 'The temporary exhibitions',
      d: 'On Moroccan art, photography and design, which are often the better half of a visit.' },
    { n: 'The café terrace',
      d: 'Which is a good place to sit between here and the Majorelle garden next door.' },
    { n: 'The combined ticket',
      d: 'With the Jardin Majorelle, which is how most people do both, and which needs booking.' }
  ],
  when: 'Year round. Closed Wednesdays. Book with the Majorelle garden.',
  stay: 'An hour and a half.',
  move: 'In Gueliz, next to the Jardin Majorelle, fifteen minutes by taxi from the medina.',
  eat: 'The museum café, or the Gueliz restaurants round it.'
},

'MRK-saadian-tombs': {
  intro: [
    'The Saadian Tombs hold around a hundred members of the dynasty that ruled Morocco from Marrakesh in the sixteenth and seventeenth centuries, including Ahmad al-Mansur, who beat the Portuguese at the Battle of the Three Kings in 1578 and then sent an army across the Sahara to take Timbuktu.',
    'When the Alaouites took over in the 1660s, Moulay Ismail walled the complex up rather than destroy it, which was unusual restraint, and it was left sealed for over two hundred years. It was rediscovered in 1917 by a French aerial survey and opened after restoration.',
    'The Hall of Twelve Columns, built for al-Mansur’s son, is the best piece of Saadian architecture in Morocco: Carrara marble columns, a carved cedar ceiling, muqarnas vaulting and zellige, round three tombs. The complex is small and crowded and that room is worth waiting for.'
  ],
  see: [
    { n: 'The Hall of Twelve Columns',
      d: 'Carrara marble, a carved cedar ceiling and muqarnas vaulting round three tombs, which is the finest Saadian room.' },
    { n: 'Ahmad al-Mansur’s tomb',
      d: 'In the main mausoleum, of the sultan who beat the Portuguese in 1578 and took Timbuktu.' },
    { n: 'The garden graves',
      d: 'Around a hundred unmarked tombs of servants and soldiers in the courtyard, tiled and set in the ground.' },
    { n: 'The walled-up history',
      d: 'Sealed by Moulay Ismail in the 1660s and not reopened until 1917, which is why it survives intact.' },
    { n: 'The zellige',
      d: 'Some of the finest in Morocco, in geometric panels to shoulder height throughout.' },
    { n: 'The timing',
      d: 'Small, with a single file queue into the main hall. First thing in the morning or an hour before closing.' }
  ],
  when: 'Year round. Early morning; the main hall queue is slow by mid-morning.',
  stay: 'Forty-five minutes.',
  move: 'In the Kasbah quarter, twenty minutes on foot from Jemaa el-Fna, beside the Kasbah mosque.',
  eat: 'The Place des Ferblantiers five minutes away, and the Mellah quarter beyond it.'
},

'MRK-agafay': {
  intro: [
    'The Agafay is a stone desert about thirty kilometres south-west of Marrakesh: bare hills of grey and ochre marl with no sand, no dunes and almost no vegetation, formed by erosion rather than by deposition, with the High Atlas snowline visible behind it in winter.',
    'It has become the half-day substitute for the Sahara, which is eight to ten hours away, and the camps that have been built across it range from genuinely well made to a line of tents with a generator. It is a stone desert rather than a sand one and anyone expecting Erg Chebbi will be disappointed.',
    'What it does supply is the experience of silence and sky an hour from the medina: camel and quad rides, dinner under the stars, and a sunset over bare hills with the mountains behind. The Lalla Takerkoust reservoir nearby gives swimming and the contrast of water in the middle of it.'
  ],
  see: [
    { n: 'The sunset',
      d: 'Over bare grey hills with the High Atlas and, in winter, the snowline behind, which is the point of coming.' },
    { n: 'The camps',
      d: 'From well-made tented camps with proper beds to lines of tents with a generator. The difference matters.' },
    { n: 'The night sky',
      d: 'Far enough from Marrakesh for real darkness, which is what most visitors remember.' },
    { n: 'Lalla Takerkoust',
      d: 'A reservoir nearby with swimming, boats and restaurants on the shore, which is a strange thing in this landscape.' },
    { n: 'Camel and quad rides',
      d: 'Both offered from every camp, over an hour or two, across the marl hills.' },
    { n: 'The expectation',
      d: 'This is stone desert, not sand. The Sahara dunes are eight to ten hours away and are a different thing entirely.' }
  ],
  when: 'October to April. The Agafay in July at midday is brutal and the camps largely close.',
  stay: 'An afternoon and evening, or a night.',
  move: 'Forty-five minutes by car from Marrakesh. Camps arrange transfers.',
  eat: 'At the camps, usually tagine and grilled meat, which varies as much as the accommodation.'
},

'MRK-el-badi': {
  intro: [
    'El Badi was built between 1578 and 1593 by Ahmad al-Mansur with the ransom paid after the Battle of the Three Kings and with the gold brought back from the Songhai empire, and it was intended to be the most magnificent palace in the Islamic world. The name means the incomparable.',
    'It had three hundred and sixty rooms, Italian marble, Sudanese gold, Indian onyx and Chinese porcelain, and it lasted about a century. In the 1690s Moulay Ismail stripped it systematically to build his own capital at Meknes, taking the marble, the cedar and the fittings and leaving the walls.',
    'What is there now is a vast rectangular enclosure with sunken orange gardens, a central pool, the foundations of pavilions, underground passages and a great many storks nesting on the ramparts. The minbar from the Koutoubia, a twelfth-century Cordoban masterpiece in marquetry, is displayed in a pavilion here.'
  ],
  see: [
    { n: 'The Koutoubia minbar',
      d: 'A twelfth-century Cordoban pulpit in marquetry and inlay, displayed in a pavilion, which is a world-class object.' },
    { n: 'The main courtyard',
      d: 'A hundred and thirty-five by a hundred and ten metres with a central pool and four sunken orange gardens.' },
    { n: 'The storks',
      d: 'Nesting on the ramparts in numbers, which is now the most photographed thing about the palace.' },
    { n: 'The underground passages',
      d: 'Service tunnels and dungeons below the courtyards, which are open and are cooler than the surface.' },
    { n: 'The ramparts',
      d: 'Walkable in part, with the Kasbah, the Atlas and the medina roofs from the top.' },
    { n: 'The stripping',
      d: 'Moulay Ismail took the marble and cedar to Meknes in the 1690s, which is why only the walls stand.' }
  ],
  when: 'Year round. Mornings; the enclosure has almost no shade.',
  stay: 'An hour and a quarter.',
  move: 'In the Kasbah quarter, twenty minutes on foot from Jemaa el-Fna, near the Saadian Tombs.',
  eat: 'The Place des Ferblantiers immediately outside the gate.'
},

'MRK-gueliz': {
  intro: [
    'Gueliz is the new town, laid out from 1913 under the French protectorate on a grid west of the medina walls, with wide avenues, art deco and modernist buildings and a street plan designed for cars, which makes it the opposite of the city it sits beside in every respect.',
    'It is where middle-class Marrakshis live and shop, and it has the city’s galleries, the better restaurants and bars, the European-style cafés, and the Marché Central. It also has the Jardin Majorelle and the Yves Saint Laurent museum, which is what brings most visitors across the line.',
    'The protectorate architecture is worth looking at rather than past: the 1920s and 1930s apartment blocks, the Cinéma Colisée, the Église des Saints-Martyrs and a set of villas with Moorish-deco detailing, several now hotels or galleries. The contrast with the medina ten minutes east is the interesting thing.'
  ],
  see: [
    { n: 'The art deco architecture',
      d: '1920s and 1930s apartment blocks and villas with Moorish-deco detailing, several now hotels and galleries.' },
    { n: 'The galleries',
      d: 'Contemporary Moroccan art at Comptoir des Mines, David Bloch and others along the main avenues.' },
    { n: 'Marché Central',
      d: 'The new town market, where Gueliz buys food, which is a different experience from the souks.' },
    { n: 'Jardin Majorelle and the YSL museum',
      d: 'Both here, which is what brings most visitors across from the medina.' },
    { n: 'The cafés and bars',
      d: 'European in form, which in a country where alcohol is restricted makes Gueliz where people drink.' },
    { n: 'The contrast',
      d: 'A planned car grid ten minutes from a medieval medina, which is the interesting thing about the district.' }
  ],
  when: 'Year round. Evenings, when the restaurants and bars fill.',
  stay: 'An evening.',
  move: 'Fifteen minutes by taxi or thirty on foot from Jemaa el-Fna.',
  eat: 'The best restaurant range in Marrakesh, from Moroccan to French to Japanese, at a fraction of riad prices.'
},

'MRK-ourika-valley': {
  intro: [
    'The Ourika valley runs south from Marrakesh into the High Atlas and is the nearest mountain escape from the city: thirty kilometres from the Jemaa el-Fna to the first Amazigh villages, and about an hour and a half to Setti Fatma at the head of the valley.',
    'The river is the point. Riverside restaurants put tables and carpets in the water itself, which in a city at forty degrees is the entire attraction, and from Setti Fatma a scramble up the gorge reaches seven waterfalls, of which most people see the first and then stop at a café.',
    'In August 1995 a flash flood came down this valley and killed around a hundred and fifty people, several of them at those riverside restaurants, which is worth knowing when choosing where to sit. The valley is also the route to the Toubkal trailhead at Imlil, which branches off at Asni.'
  ],
  see: [
    { n: 'The riverside restaurants',
      d: 'Tables and carpets set in the river itself, which is the main reason Marrakshis come up the valley.' },
    { n: 'The Setti Fatma waterfalls',
      d: 'Seven of them up a gorge scramble, with the first reached in half an hour and the rest needing more effort.' },
    { n: 'The Amazigh villages',
      d: 'Terraced on the valley sides, with saffron, walnut and apple growing, and houses in pisé.' },
    { n: 'The Jardin Bio-Aromatique',
      d: 'A working aromatic and medicinal plant garden at Tnine with a guided visit and a shop.' },
    { n: 'Oukaïmeden',
      d: 'A branch road to a ski station at twenty-six hundred metres, with prehistoric rock carvings near the top.' },
    { n: 'The flood risk',
      d: 'A flash flood in 1995 killed around a hundred and fifty people here. Do not sit in the riverbed in unsettled weather.' }
  ],
  when: 'March to June and September to October. The valley is green in spring and busy with Marrakshis in summer.',
  stay: 'A day from Marrakesh.',
  move: 'An hour and a half by grand taxi or car. Day trips run from the city constantly.',
  eat: 'Tagine and grilled trout at the riverside restaurants, which is the thing to do.'
},

'MRK-menara-gardens': {
  intro: [
    'The Menara Gardens are a hundred hectares of olive grove west of the medina with a large rectangular basin at the centre and a nineteenth-century pavilion beside it, and the whole thing dates in principle from the twelfth century under the Almohads.',
    'The basin is fed by a khettara system: underground channels running from the High Atlas foothills some thirty kilometres away, dug by hand with vertical access shafts at intervals, which is the same technology as the Persian qanat and which supplied Marrakesh with water for eight hundred years.',
    'The reason to come is the photograph: the pavilion and the basin with the snow-covered Atlas behind, which works between roughly December and March and not at all in summer. Otherwise it is an olive grove that Marrakshi families picnic in, free to enter, and pleasantly ordinary.'
  ],
  see: [
    { n: 'The basin and pavilion',
      d: 'A large rectangular tank with a nineteenth-century pavilion beside it, and the Atlas behind in winter.' },
    { n: 'The khettara',
      d: 'Underground channels from the Atlas foothills thirty kilometres away, which watered the city for eight centuries.' },
    { n: 'The olive grove',
      d: 'A hundred hectares, free to walk in, which is where Marrakshi families picnic at weekends.' },
    { n: 'The winter view',
      d: 'December to March, when the Atlas is in snow behind the pavilion, which is the only time the photograph works.' },
    { n: 'The pavilion interior',
      d: 'A small exhibition on the hydraulic system, which explains the khettara properly.' },
    { n: 'The quiet',
      d: 'Far fewer visitors than the Majorelle, and free, which makes it a good late afternoon hour.' }
  ],
  when: 'December to March for the snow on the Atlas. Late afternoon in any season.',
  stay: 'An hour.',
  move: 'Fifteen minutes by taxi west of the medina, near the airport road.',
  eat: 'A café in the garden. Gueliz or the medina for anything more.'
},

'FES-fes-el-bali': {
  intro: [
    'Fes el-Bali is the largest car-free urban area in the world: around nine thousand lanes in nine hundred hectares, founded in the ninth century, with a population of several tens of thousands living inside walls that have not been breached by a road. Everything moves by hand, by cart or by donkey.',
    'It is also the oldest medieval city in the Arab world still functioning as one. The Qarawiyyin was founded in 859 and the street plan, the guild quarters, the fondouks, the fourteenth-century medersas and the water distribution system are all still in use rather than preserved.',
    'Getting lost is not avoidable and is part of it. The lanes are unmarked, the maps do not correspond to what you walk, and the standard advice is to walk downhill to reach the river and the main gates. A licensed guide for a first morning is not a weakness; it is the only way to understand the structure.'
  ],
  see: [
    { n: 'The Qarawiyyin',
      d: 'Founded 859, with a library that is among the oldest working ones in the world, reopened to visitors in 2016.' },
    { n: 'Medersa Bou Inania',
      d: 'From the 1350s, open to non-Muslims, with carved cedar, stucco and zellige at the highest level.' },
    { n: 'Chouara Tannery',
      d: 'Vats of dye and lime viewed from leather shop terraces, worked by the same method for a thousand years.' },
    { n: 'The fondouks',
      d: 'Merchant caravanserais round courtyards, several restored, including the Nejjarine with its woodwork museum.' },
    { n: 'Talaa Kebira',
      d: 'The main artery down from Bab Boujloud, which is the one lane in the medina you can reliably navigate by.' },
    { n: 'A guide',
      d: 'For the first morning, licensed and agreed on a price beforehand, which is the only way to grasp the structure.' }
  ],
  when: 'March to May and September to November. Fes is very hot in July and August.',
  stay: 'Three nights.',
  move: 'Trains to Fes station, then a taxi to a gate. Everything inside is on foot.',
  eat: 'Pastilla, harira, Fes-style tagines and the pastries. Riad rooftops and the small places on Talaa Kebira.'
},

'FES-al-qarawiyyin': {
  intro: [
    'The Qarawiyyin was founded in 859 by Fatima al-Fihri, a woman from Kairouan who inherited a fortune and spent it on a mosque that became a teaching institution, and it is cited by UNESCO and the Guinness records as the oldest continuously operating degree-granting institution in the world.',
    'Ibn Khaldun taught here, Maimonides studied in the city, and Gerbert of Aurillac, later Pope Sylvester II, is traditionally said to have learned Arabic numerals here. The library holds around four thousand manuscripts, including a ninth-century Quran on camel parchment and an original copy of Ibn Khaldun’s Muqaddimah.',
    'The mosque is closed to non-Muslims, but the library was restored by the Canadian-Moroccan architect Aziza Chaouni and reopened in 2016 with a reading room and a small exhibition area open to visitors, and the mosque courtyard can be seen through several of the fourteen doorways from the surrounding lanes.'
  ],
  see: [
    { n: 'The library',
      d: 'Restored and reopened in 2016, holding around four thousand manuscripts, with a visitable reading area.' },
    { n: 'The ninth-century Quran',
      d: 'On camel parchment, among the oldest in existence, held here with Ibn Khaldun’s own Muqaddimah.' },
    { n: 'The courtyard',
      d: 'Visible through several of the fourteen doorways from the surrounding lanes, with its two Saadian pavilions.' },
    { n: 'The foundation story',
      d: 'Established in 859 by Fatima al-Fihri, who spent an inherited fortune on it, which the site now explains.' },
    { n: 'The surrounding quarter',
      d: 'The lanes round it hold the oldest fondouks and the Attarine medersa, which is open and exceptional.' },
    { n: 'Medersa el-Attarine',
      d: 'Beside the mosque, from 1325, small and among the finest decorated spaces in Morocco.' }
  ],
  when: 'March to May and September to November. Check library opening, which is limited and variable.',
  stay: 'An hour with the Attarine medersa.',
  move: 'In the centre of Fes el-Bali, which means on foot and probably lost.',
  eat: 'Small places in the surrounding lanes, and the rooftop cafés above the Attarine.'
},

'FES-chouara-tannery': {
  intro: [
    'The Chouara tannery has been working on the same site since at least the eleventh century by substantially the same process: hides are soaked in a mixture of cow urine, quicklime, water and salt to strip the hair, then moved to vats of pigeon droppings, whose ammonia softens the leather, and then dyed.',
    'The dyes are the colours you see from above: poppy for red, saffron for yellow, indigo for blue, mint for green, cedar for brown. The work is done barefoot in the vats and is done by men whose families have held the positions for generations, and it is as hard as it looks.',
    'Visitors see it from the terraces of the leather shops that surround the vats, which hand out sprigs of mint at the door for the smell and expect you to look at the goods afterwards. That transaction is the arrangement and is reasonable; the pressure to buy varies from shop to shop.'
  ],
  see: [
    { n: 'The vats from above',
      d: 'Seen from the leather shop terraces, with white lime pits and coloured dye pits arranged in a honeycomb.' },
    { n: 'The dyes',
      d: 'Poppy for red, saffron for yellow, indigo for blue, mint for green and cedar for brown, all vegetable.' },
    { n: 'The process',
      d: 'Urine and quicklime to strip the hair, pigeon droppings to soften, then dye, unchanged for a thousand years.' },
    { n: 'The mint',
      d: 'Handed out at the shop door for the smell, which helps rather less than hoped.' },
    { n: 'The Sidi Moussa and Ain Azliten tanneries',
      d: 'Two smaller ones in the medina, less visited and with a more direct view.' },
    { n: 'The arrangement',
      d: 'Access is through the shops, which expect you to look at the goods. Agree nothing you do not want.' }
  ],
  when: 'March to May and September to November. Mornings, when the work is going on.',
  stay: 'Forty minutes.',
  move: 'In the northern part of Fes el-Bali, reached on foot, with the shops signposting the terraces.',
  eat: 'The lanes round the tannery, or a rooftop café further into the medina.'
},

'FES-volubilis': {
  intro: [
    'Volubilis was the westernmost significant city of the Roman empire, capital of Mauretania Tingitana, with a population of perhaps twenty thousand at its height, and it survives as the best Roman site in Morocco by a wide margin: around forty hectares with a basilica, capitol, triumphal arch and around thirty mosaic floors in situ.',
    'It was founded before the Romans, as a Mauretanian town, became Roman in the first century AD, and was abandoned as an administrative centre around 285 but continued to be inhabited into the Islamic period. Idris I, who founded the Moroccan state, is buried at Moulay Idriss five kilometres away.',
    'The mosaics are the reason to come and they are extraordinary for being outdoors: the House of Orpheus, the Labours of Hercules, Diana and the bathing nymphs, and the Acrobat, all still in the floors of the houses they were made for, with the Zerhoun hills behind and olive groves all round.'
  ],
  see: [
    { n: 'The mosaics in situ',
      d: 'Around thirty floors still in the houses they were made for, including Orpheus, Hercules and Diana.' },
    { n: 'The triumphal arch',
      d: 'From 217 AD, reconstructed in the 1930s, standing at the end of the Decumanus Maximus.' },
    { n: 'The House of Venus',
      d: 'With the best-preserved mosaics on the site, including the Abduction of Hylas and the bathing Diana.' },
    { n: 'The olive presses',
      d: 'Several in the houses, which is what the city’s economy ran on and still does in the valley round it.' },
    { n: 'The basilica and capitol',
      d: 'The civic centre, with columns re-erected, which gives the scale of the forum.' },
    { n: 'The museum',
      d: 'Opened on site, with the smaller finds; the bronzes from Volubilis are in Rabat.' }
  ],
  when: 'March to May and September to November. Early morning or late afternoon; there is no shade at all.',
  stay: 'Two and a half hours.',
  move: 'An hour by car from Fes or Meknes. Usually combined with Moulay Idriss five kilometres away.',
  eat: 'A café at the entrance. Moulay Idriss has restaurants with a view of the hill.'
},

'FES-bou-inania': {
  intro: [
    'The Medersa Bou Inania was built between 1350 and 1355 by the Merinid sultan Abu Inan Faris, and it is the only medersa in Fes with a minaret and a working mosque attached, which made it a congregational institution rather than only a college. It is the finest building in the medina open to non-Muslims.',
    'The decoration is the point: zellige to shoulder height, carved stucco above it, carved cedar above that, bronze doors, and a marble courtyard with a channel of water running through it. The carving is Merinid at its peak and the sequence of materials from floor to ceiling is the system Moroccan architecture used for six centuries.',
    'Opposite, on the other side of Talaa Kebira, is the Dar al-Magana, a fourteenth-century water clock whose mechanism is lost: thirteen wooden beams that held brass bowls, worked by a water-driven system nobody has been able to reconstruct. The brackets are still on the wall.'
  ],
  see: [
    { n: 'The courtyard',
      d: 'Marble, zellige, carved stucco and cedar in sequence from floor to ceiling, which is Merinid work at its peak.' },
    { n: 'The prayer hall',
      d: 'With a mihrab and carved cedar screens, and a minaret, which no other Fes medersa has.' },
    { n: 'The bronze doors',
      d: 'Original, worked in geometric panels, at the street entrance.' },
    { n: 'The student cells',
      d: 'On two upper floors, open to walk into, very small, with windows onto the courtyard.' },
    { n: 'Dar al-Magana',
      d: 'A fourteenth-century water clock opposite, whose mechanism is lost and has never been reconstructed.' },
    { n: 'Talaa Kebira',
      d: 'The medina’s main artery outside the door, which runs down from Bab Boujloud into the centre.' }
  ],
  when: 'March to May and September to November. Closed to visitors during Friday prayers.',
  stay: 'Forty-five minutes.',
  move: 'On Talaa Kebira, ten minutes down from Bab Boujloud.',
  eat: 'The small places along Talaa Kebira, or the rooftops near Bab Boujloud.'
},

'FES-meknes': {
  intro: [
    'Meknes was the imperial capital under Moulay Ismail, who ruled from 1672 to 1727, and he built on a scale intended to answer Versailles: forty kilometres of walls, monumental gates, granaries, stables for twelve thousand horses and a water basin of four hectares, using material stripped from El Badi at Marrakesh and from Volubilis.',
    'Bab Mansour is the result most people see: a gate of around 1732 with marble columns taken from Volubilis, zellige across the whole face and an inscription in which the architect reportedly admitted he could have done better, for which, by one account, he was executed.',
    'The Heri es-Souani granaries are the more impressive structure: vaulted stores with walls several metres thick and an underfloor water system that kept grain cool enough to last for years, with the adjoining stables, now roofless, running in arched bays into the distance. Volubilis and Moulay Idriss are half an hour away.'
  ],
  see: [
    { n: 'Heri es-Souani',
      d: 'Vaulted granaries with walls metres thick and an underfloor cooling system, with the roofless stables beside them.' },
    { n: 'Bab Mansour',
      d: 'A monumental gate of around 1732 with marble columns taken from Volubilis and zellige across the whole face.' },
    { n: 'The Mausoleum of Moulay Ismail',
      d: 'Open to non-Muslims, which is unusual, with zellige, stucco and a courtyard of considerable calm.' },
    { n: 'Place el-Hedim',
      d: 'The main square outside Bab Mansour, with a covered market on one side that is better than the Fes equivalents.' },
    { n: 'The Agdal basin',
      d: 'A four-hectare water tank built as a reservoir and a pleasure lake, with the granaries beside it.' },
    { n: 'The medina',
      d: 'Smaller and far less pressured than Fes, with a Merinid medersa and the Dar Jamai museum.' }
  ],
  when: 'March to May and September to November.',
  stay: 'A night, or a long day from Fes.',
  move: 'Forty minutes by train from Fes. The imperial city is a walk or a short taxi from the station.',
  eat: 'The Place el-Hedim market and the medina places. Meknes is in a wine region, which is unusual in Morocco.'
},

'FES-moulay-idriss': {
  intro: [
    'Moulay Idriss Zerhoun is built on two hills round the tomb of Idris I, the great-grandson of the Prophet’s grandson Hasan, who arrived in Morocco in 788, was accepted as imam by the Amazigh tribes of the Zerhoun, founded the first Moroccan dynasty, and was poisoned in 791.',
    'It is the holiest town in Morocco and until 1912 non-Muslims were not permitted to enter at all; they could not stay overnight until 2005. The mausoleum itself remains closed to non-Muslims, and the appropriate approach is to look from the viewpoints rather than to press at the doorway.',
    'The town climbs steeply in white and green, the two hills called Khiber and Tasga, and the terrace viewpoints above it give the mausoleum’s green roofs, the whole settlement and the Zerhoun hills. Volubilis is five kilometres away, and the two are the standard pairing from Fes or Meknes.'
  ],
  see: [
    { n: 'The viewpoints',
      d: 'Terraces above the town giving the green mausoleum roofs and the whole white settlement on its two hills.' },
    { n: 'The mausoleum exterior',
      d: 'The courtyard entrance and the green tilework, closed to non-Muslims, which should be respected.' },
    { n: 'The cylindrical minaret',
      d: 'The only round minaret in Morocco, built in 1939 and tiled with Quranic text in green.' },
    { n: 'The moussem',
      d: 'In late August and September, a pilgrimage that fills the town, which is the most important in Morocco.' },
    { n: 'The steep lanes',
      d: 'Climbing both hills, with almost no vehicles and very little commerce aimed at visitors.' },
    { n: 'Volubilis',
      d: 'Five kilometres away, which is why these two are almost always visited together.' }
  ],
  when: 'March to May and September to November. The moussem in late summer, if you want the town at full intensity.',
  stay: 'Two hours, or a night, which is now permitted and gives a very quiet evening.',
  move: 'An hour from Fes, half an hour from Meknes, usually with Volubilis.',
  eat: 'Small restaurants with terraces over the town, which do tagine and little else.'
},

'FES-bab-boujloud': {
  intro: [
    'Bab Boujloud, the Blue Gate, is the main western entrance to Fes el-Bali and is where most visitors go in. It is not old: it was built in 1913 under the French protectorate on the site of an earlier gate, which is why its proportions are so regular compared with the rest of the medina.',
    'It is tiled blue on the outside, which is the colour associated with Fes, and green on the inside, which is the colour of Islam, and the switch as you pass through is the whole design idea. Through the arch the two main medina arteries, Talaa Kebira and Talaa Seghira, begin.',
    'The square outside it is full of cafés and the lanes immediately inside are a dense concentration of restaurants, musicians and touts, which is the most pressured part of the medina. Two hundred metres further in it thins out considerably, which is worth knowing before forming a view of Fes.'
  ],
  see: [
    { n: 'The two colours',
      d: 'Blue tile outside and green inside, with the switch as you pass through being the point of the design.' },
    { n: 'Talaa Kebira',
      d: 'The main artery beginning at the gate, which runs downhill into the medina and is the one reliable route.' },
    { n: 'The café terraces',
      d: 'On the square outside, which is where to sit and watch the gate rather than be funnelled through it.' },
    { n: 'The Kasbah an-Nouar',
      d: 'The quarter immediately west of the gate, residential and quiet, which almost no visitor walks into.' },
    { n: 'Bab Chorfa and the Kasbah',
      d: 'The older gates nearby, which show what Boujloud replaced.' },
    { n: 'The pressure',
      d: 'The most intense touting in the medina is in the first two hundred metres. It thins out quickly after that.' }
  ],
  when: 'March to May and September to November. Early morning, before the gate fills.',
  stay: 'Twenty minutes, as an arrival point.',
  move: 'A taxi to the gate from Fes station or the new town. Everything inside is on foot.',
  eat: 'The cafés outside. The restaurants in the first lanes are aimed at visitors and vary a great deal.'
},

'FES-dar-batha': {
  intro: [
    'The Musée Dar Batha is in a Hispano-Moorish palace built in the 1890s for Hassan I and Abdelaziz, at the junction of the old and new medinas, and it holds the national collection of Fes craft: ceramics, carved wood, embroidery, metalwork, carpets and manuscripts.',
    'The ceramics are the reason to go. Fes blue, a cobalt on white that the city has produced since the tenth century, is shown in sequence from the Merinid period onwards, with the geometry and the glaze chemistry explained, and it makes the plates and bowls on sale in the souks legible for the first time.',
    'The building also has an Andalusian garden round a pool, with a very large Barbary oak, which is the best shade in this part of the medina and is where the Fes Festival of World Sacred Music holds some of its concerts each June. The museum reopened after restoration in recent years.'
  ],
  see: [
    { n: 'The Fes blue ceramics',
      d: 'Cobalt on white from the Merinid period onwards, shown in sequence, which makes the souk pottery legible.' },
    { n: 'The carved wood',
      d: 'Cedar panels and doors taken from medersas and houses, which shows the work at eye level rather than overhead.' },
    { n: 'The Andalusian garden',
      d: 'Round a pool with a very large Barbary oak, which is the best shade in this part of the medina.' },
    { n: 'The carpets',
      d: 'Middle Atlas and urban Fes weaving side by side, which are completely different traditions.' },
    { n: 'The astrolabes',
      d: 'Fes-made brass instruments, which connect to the Qarawiyyin’s astronomy teaching.' },
    { n: 'The Sacred Music festival',
      d: 'In June, with concerts in this garden, which is the best setting in the city for them.' }
  ],
  when: 'March to May and September to November. June for the festival.',
  stay: 'An hour and a quarter.',
  move: 'At the edge of Fes el-Bali near Bab Boujloud, which makes it an easy first or last stop in the medina.',
  eat: 'The cafés at Bab Boujloud, five minutes away.'
},

'FES-sefrou': {
  intro: [
    'Sefrou is a small walled town twenty-eight kilometres south of Fes in the Middle Atlas foothills, built on both sides of a gorge with the Aggai river running through the middle of the medina under bridges and between houses.',
    'It had one of the largest Jewish populations in Morocco, at some points a majority of the town, and its mellah is substantial and largely intact, with tall narrow houses, balconies over the river and a restored synagogue. Almost all the community emigrated after 1948 and in the 1960s, and the quarter is now Muslim-occupied.',
    'The town is known for cherries, with a festival in June that has run since 1920, and for a women’s cooperative movement that produces argan oil, buttons and craft work. It is also the gateway to the Middle Atlas: cedar forest, the Tazzeka national park and the road south towards Midelt.'
  ],
  see: [
    { n: 'The mellah',
      d: 'One of the largest Jewish quarters in Morocco, largely intact, with tall houses and balconies over the river.' },
    { n: 'The gorge and medina',
      d: 'The Aggai river running through the middle of the medina under bridges and between houses.' },
    { n: 'The cherry festival',
      d: 'In June since 1920, with a queen, processions and a very large quantity of cherries.' },
    { n: 'The cascades',
      d: 'Waterfalls a short walk above the town, with a path up through fig and olive.' },
    { n: 'The women’s cooperatives',
      d: 'Producing argan oil, buttons and craft work, several of which receive visitors.' },
    { n: 'Bhalil',
      d: 'Five kilometres away: a village where a number of houses are built into caves, still inhabited.' }
  ],
  when: 'March to June and September to November. June for the cherries.',
  stay: 'Half a day from Fes.',
  move: 'Forty minutes by grand taxi or bus from Fes.',
  eat: 'Simple places in the medina, with Middle Atlas food and the cherries in season.'
},

'RAB-kasbah-oudayas': {
  intro: [
    'The Kasbah des Oudayas sits on a bluff where the Bou Regreg meets the Atlantic, and it was built by the Almohads in the twelfth century on the site of a ribat, a fortified monastery, which is where the name Rabat comes from.',
    'Inside the walls is a quarter of lanes painted blue to shoulder height and white above, which was done by the Andalusian refugees who settled here after being expelled from Spain in the seventeenth century and which has been maintained since. It is residential, quiet and very small.',
    'The Bab Oudaya gate of around 1195 is one of the finest Almohad gates surviving, with carved stone decoration and no military function to speak of; it was ceremonial. Inside, the Andalusian garden laid out under the French protectorate, the oldest mosque in Rabat and a terrace over the river mouth are the main things.'
  ],
  see: [
    { n: 'Bab Oudaya',
      d: 'An Almohad gate of around 1195 with carved stone decoration and essentially no military function.' },
    { n: 'The blue lanes',
      d: 'Painted blue to shoulder height by Andalusian refugees in the seventeenth century, still maintained.' },
    { n: 'The Andalusian garden',
      d: 'Laid out under the protectorate inside the walls, with a museum of Moroccan jewellery in the palace beside it.' },
    { n: 'The platform',
      d: 'A terrace over the river mouth and the Atlantic, with Salé opposite, which is where Rabat sits in the evening.' },
    { n: 'Café Maure',
      d: 'On the terrace below the walls, serving mint tea over the river, which is the thing to do here.' },
    { n: 'The Pirate Republic',
      d: 'The Bou Regreg republic of the 1620s, run from this kasbah by Salé Rovers, which raided as far as Iceland.' }
  ],
  when: 'Year round. Late afternoon for the terrace and the light on the river.',
  stay: 'An hour and a half.',
  move: 'On foot from the Rabat medina, or tram to the Bab Lamrissa stop and walk.',
  eat: 'Café Maure on the terrace, and the fish restaurants on the river front below.'
},

'RAB-chellah': {
  intro: [
    'The Chellah is a walled necropolis on the edge of Rabat built over the Roman town of Sala Colonia, which was a port at the mouth of the Bou Regreg, and the Roman forum, decumanus and a nymphaeum are excavated inside the walls alongside the Islamic buildings.',
    'The Merinid sultans turned it into a royal burial ground in the fourteenth century, building a mosque, a medersa with a minaret, and the tombs of Abu al-Hasan, known as the Black Sultan, and his wife Shams ad-Duna, who was reportedly an English convert. The monumental gate of 1339 is the best Merinid gate in Morocco.',
    'It is now heavily overgrown, deliberately: figs, bananas and bamboo through the ruins, with a colony of storks nesting on the minaret and in the trees, and eels in a pool at the bottom which childless women traditionally fed boiled eggs to. It is the most atmospheric place in Rabat.'
  ],
  see: [
    { n: 'The Merinid gate',
      d: 'From 1339, with carved stone and octagonal bastions, which is the finest Merinid gate in Morocco.' },
    { n: 'The Roman town',
      d: 'Sala Colonia’s forum, decumanus and nymphaeum, excavated inside the walls beside the Islamic ruins.' },
    { n: 'The Merinid mosque and minaret',
      d: 'Ruined, with a stork colony nesting on the minaret, which is the image of the site.' },
    { n: 'The tombs',
      d: 'Abu al-Hasan the Black Sultan and his wife Shams ad-Duna, with carved and tiled headstones.' },
    { n: 'The eel pool',
      d: 'At the bottom of the enclosure, fed by a spring, with a fertility tradition attached to it.' },
    { n: 'The planting',
      d: 'Figs, bananas and bamboo deliberately grown through the ruins, which is why the place feels as it does.' }
  ],
  when: 'Year round. Late afternoon, when the storks are active and the light is low.',
  stay: 'An hour and a quarter.',
  move: 'A short taxi from the Rabat medina, or a twenty-five minute walk past the royal palace.',
  eat: 'Nothing on site. The Agdal or medina quarters.'
},

'RAB-hassan-tower': {
  intro: [
    'The Hassan Tower was begun around 1195 by the Almohad caliph Yacoub al-Mansour as the minaret of what was to be the largest mosque in the western Islamic world, and it was abandoned at forty-four metres when he died in 1199. The intended height was eighty-six.',
    'It is one of three minarets to the same design, with the Koutoubia in Marrakesh and the Giralda in Seville, and it is the unfinished one, which is why the proportions look wrong: too wide for its height, with the decorative bands running out partway up.',
    'Round it stand around two hundred columns and the stubs of several hundred more, which are what is left of the mosque, flattened by the Lisbon earthquake of 1755. At the far end is the Mausoleum of Mohammed V, finished in 1971, with guards in ceremonial dress and an interior of carved cedar, onyx and gold leaf that non-Muslims may enter.'
  ],
  see: [
    { n: 'The tower',
      d: 'Forty-four metres of an intended eighty-six, abandoned in 1199, with the decoration stopping partway up.' },
    { n: 'The column field',
      d: 'Around two hundred columns and the stubs of hundreds more, flattened by the 1755 Lisbon earthquake.' },
    { n: 'The Mausoleum of Mohammed V',
      d: 'Finished 1971, open to non-Muslims, with carved cedar, onyx and gold leaf and ceremonial guards.' },
    { n: 'The three-minaret family',
      d: 'With the Koutoubia and the Giralda in Seville, built by the same dynasty to the same design.' },
    { n: 'The site',
      d: 'On a bluff over the Bou Regreg with Salé opposite, which is why the mosque was sited here.' },
    { n: 'The Grand Théâtre',
      d: 'Zaha Hadid’s building on the riverbank below, which is the new half of this view.' }
  ],
  when: 'Year round. Late afternoon for the light on the stone.',
  stay: 'An hour.',
  move: 'Tram to the Tour Hassan stop, or a short taxi from the medina.',
  eat: 'Nothing on site. The medina or the Hassan quarter below.'
},

'RAB-mohammed-vi-museum': {
  intro: [
    'The Musée Mohammed VI opened in 2014 as the first museum built in Morocco since independence in 1956 and the country’s first dedicated to modern and contemporary art, which was a considerable gap for a nation with the artistic history it has.',
    'The permanent collection covers Moroccan art from the early twentieth century onwards: Mohamed Ben Ali R’bati, who was painting in Tangier in the 1900s, the Casablanca School of the 1960s round Farid Belkahia, the naive painters of Essaouira, and the contemporary generation.',
    'It also runs major international exhibitions, which have included Picasso, Giacometti and Monet loans from French national collections, and those draw the crowds. The building is in the Hassan quarter, in a style that was meant to be contemporary Moroccan and that has been argued about since it opened.'
  ],
  see: [
    { n: 'The Moroccan collection',
      d: 'From R’bati in the 1900s through the Casablanca School to the contemporary generation.' },
    { n: 'The Casablanca School',
      d: 'Belkahia, Melehi and Chabâa from the 1960s, who argued for abstraction rooted in Moroccan craft traditions.' },
    { n: 'The Essaouira painters',
      d: 'The Gnaoua-influenced naive school, which is unlike anything else in North African art.' },
    { n: 'The international exhibitions',
      d: 'Picasso, Giacometti and Monet loans among others, which are what fill the building when they are on.' },
    { n: 'The building',
      d: 'Opened 2014, the first new Moroccan museum since independence, in a style that divides opinion.' },
    { n: 'The context',
      d: 'Fifteen minutes from the Hassan Tower and the mausoleum, which makes a natural afternoon.' }
  ],
  when: 'Year round. Closed Tuesdays. Check what the temporary exhibition is; it often is the reason to go.',
  stay: 'Two hours.',
  move: 'In the Hassan quarter, a short taxi or tram ride from the medina.',
  eat: 'A café at the museum. The Hassan and Agdal quarters nearby.'
},

'RAB-rabat-medina': {
  intro: [
    'The Rabat medina is small by Moroccan standards, around ninety hectares, laid out on a grid by Andalusian refugees expelled from Spain in the seventeenth century, which is why its streets are straighter and easier to navigate than those of Fes or Marrakesh.',
    'It is enclosed on the landward side by the Andalusian Wall, built by those same refugees, and on the river side by the kasbah. Rue des Consuls, which runs up from the river, was where foreign consuls were required to live and is now the carpet and craft street, with a Monday morning carpet auction.',
    'Because Rabat is an administrative capital rather than a tourist city, the medina is a working one: the shops sell to Rabatis, the pressure on visitors is a fraction of what it is in Marrakesh, and the prices are lower. It is the best medina in Morocco for a first-time visitor to practise in.'
  ],
  see: [
    { n: 'Rue des Consuls',
      d: 'The carpet and craft street, where foreign consuls once had to live, with a Monday morning carpet auction.' },
    { n: 'The Andalusian Wall',
      d: 'Built by the seventeenth-century refugees who laid out the medina, enclosing it on the landward side.' },
    { n: 'The grid plan',
      d: 'Straighter and more navigable than Fes or Marrakesh, because it was laid out at once rather than growing.' },
    { n: 'The Souk es-Sebat',
      d: 'Covered, with babouches, leather and textiles, aimed at Rabatis rather than visitors.' },
    { n: 'The low pressure',
      d: 'A working medina in an administrative capital, with a fraction of the touting of the tourist cities.' },
    { n: 'The kasbah',
      d: 'At the top of the medina, with the blue lanes, the Almohad gate and the river terrace.' }
  ],
  when: 'Year round. Mornings for the markets. Monday for the carpet auction.',
  stay: 'Half a day.',
  move: 'Tram to Bab Lamrissa or a short walk from Rabat Ville station.',
  eat: 'The medina food places, and the fish on the river front below the kasbah.'
},

'RAB-grand-theatre': {
  intro: [
    'The Grand Théâtre de Rabat sits on the Bou Regreg riverbank below the Hassan Tower and was one of Zaha Hadid’s last designs, begun in 2014 and opened after several years of delay, with a main auditorium of around nineteen hundred seats and an outdoor amphitheatre for seven thousand.',
    'The form is fluid white concrete, curving and cantilevered, with no straight line anywhere on it, and the engineering required was substantial. It was built as the centrepiece of the Bou Regreg valley development, which is reshaping the whole riverfront between Rabat and Salé.',
    'The result is a building in direct conversation with an eight-hundred-year-old Almohad minaret two hundred metres away, which is the interesting thing about it and which divides Rabatis. The riverbank round it has been laid out as a promenade with the marina, the tram bridge and Salé opposite.'
  ],
  see: [
    { n: 'The building',
      d: 'Fluid white concrete with no straight line on it, one of Zaha Hadid’s last designs.' },
    { n: 'The outdoor amphitheatre',
      d: 'For around seven thousand, facing the river, used for concerts in the warmer months.' },
    { n: 'The juxtaposition',
      d: 'In direct conversation with the twelfth-century Hassan Tower two hundred metres away.' },
    { n: 'The riverbank promenade',
      d: 'Laid out as part of the Bou Regreg development, with the marina and Salé opposite.' },
    { n: 'The programme',
      d: 'Theatre, concerts and dance, with tickets that are inexpensive by European standards.' },
    { n: 'The Mawazine festival',
      d: 'Rabat’s large May music festival, which uses the amphitheatre and several city stages.' }
  ],
  when: 'Year round. Check the programme; the building is best seen in use.',
  stay: 'An hour from outside, longer for a performance.',
  move: 'Tram to the Hassan Tower stop and walk down to the river.',
  eat: 'The marina restaurants on the riverbank, and the Hassan quarter above.'
},

'RAB-sale-medina': {
  intro: [
    'Salé is the older of the two cities on the Bou Regreg, directly across the river from Rabat, and in the seventeenth century it was the base of the Salé Rovers, a corsair republic that raided shipping and coastal settlements as far as Iceland and Newfoundland and took thousands of European captives.',
    'That republic operated from the Bou Regreg estuary with Andalusian Muslims expelled from Spain as its backbone, and it was independent of the Moroccan sultan for a period. The medina it ran from is intact and is almost entirely unvisited, which makes it the quietest historic medina in Morocco.',
    'It holds the Medersa of Abu al-Hasan, a Merinid college of 1341 with carved cedar and stucco of the same quality as those in Fes, a Great Mosque of the twelfth century, and a lane of potteries. A tram crosses the river from Rabat in ten minutes.'
  ],
  see: [
    { n: 'Medersa of Abu al-Hasan',
      d: 'From 1341, with carved cedar, stucco and zellige of Fes quality, and a roof terrace, almost entirely empty.' },
    { n: 'The corsair history',
      d: 'The Salé Rovers raided as far as Iceland and Newfoundland from this estuary in the seventeenth century.' },
    { n: 'The medina',
      d: 'Intact and almost entirely unvisited, which makes it the quietest historic medina in the country.' },
    { n: 'The potteries',
      d: 'A lane of working kilns in the Oulja quarter, where much of Morocco’s everyday ceramic is made.' },
    { n: 'Bab Mrisa',
      d: 'A thirteenth-century gate built tall enough for ships to pass through it into a canal inside the walls.' },
    { n: 'The tram crossing',
      d: 'Ten minutes over the river from Rabat, which makes Salé an easy and very different half day.' }
  ],
  when: 'Year round. Mornings.',
  stay: 'Half a day.',
  move: 'Tram from Rabat across the river, ten minutes, or a rowing boat from the Rabat bank.',
  eat: 'Simple medina places. The Oulja craft complex has restaurants.'
},

'RAB-plage-temara': {
  intro: [
    'The coast south-west of Rabat towards Temara and Skhirat is where the capital swims: a sequence of small sand beaches between rock platforms, with the Atlantic arriving straight onto them, and a corniche road running the length of it.',
    'The water is cold, from the Canary current, and the surf is substantial for most of the year, which makes several of these beaches better for surfing than swimming. Plage des Nations north of Rabat has a reputation for strong currents and has drowned people; the lifeguard flags matter.',
    'Temara itself has a zoo, which is the Rabat zoo relocated and is a good one, and the Jardin Zoologique de Rabat beside it. The coast further south towards Skhirat has the royal palace and a set of beach clubs, and north of Rabat at Mehdiya there is a Kasbah and a lagoon reserve.'
  ],
  see: [
    { n: 'The beaches',
      d: 'Small sand bays between rock platforms along the corniche south-west of the city.' },
    { n: 'The surf',
      d: 'Substantial for most of the year, with schools at several of the beaches, and cold Canary current water.' },
    { n: 'Rabat Zoo',
      d: 'Relocated to Temara and genuinely well done, with African species and a good lion enclosure.' },
    { n: 'Plage des Nations',
      d: 'North of the city, long and wide, with strong currents and a record of drownings. Watch the flags.' },
    { n: 'Mehdiya',
      d: 'North, with a seventeenth-century kasbah at the Sebou river mouth and the Sidi Bourhaba lagoon reserve behind.' },
    { n: 'Sidi Bourhaba',
      d: 'A freshwater lagoon reserve with marbled teal and a large wintering bird population.' }
  ],
  when: 'June to September for swimming. Autumn and winter for surf.',
  stay: 'Half a day.',
  move: 'Fifteen to twenty-five minutes by taxi or car south-west of Rabat on the corniche.',
  eat: 'Beach restaurants along the corniche, mostly fish.'
},

'CAS-hassan-ii-mosque': {
  intro: [
    'The Hassan II Mosque was finished in 1993 and is the largest in Africa and among the largest in the world: twenty-five thousand worshippers inside and eighty thousand on the esplanade, with a minaret of two hundred and ten metres that is the tallest religious structure anywhere.',
    'It is built partly over the Atlantic, on a platform where the rock meets the sea, which was a deliberate reference to a Quranic verse about God’s throne being on the water, and part of the floor is glass so that worshippers can see it. The roof opens, and the minaret projects a laser towards Mecca at night.',
    'It is also the only mosque in Morocco that non-Muslims may enter, on guided tours outside prayer times, which is the reason it is on every itinerary. It was paid for substantially by public subscription, which was not optional for many, and that is part of its history too.'
  ],
  see: [
    { n: 'The prayer hall',
      d: 'For twenty-five thousand, with carved cedar, marble, zellige and a roof that opens.' },
    { n: 'The minaret',
      d: 'Two hundred and ten metres, the tallest religious structure in the world, with a laser pointing to Mecca.' },
    { n: 'The glass floor',
      d: 'Over the Atlantic in part, so that the sea is visible beneath the prayer hall.' },
    { n: 'The hammam',
      d: 'Below the mosque, in marble, built as part of the complex and shown on the tour.' },
    { n: 'The craftsmanship',
      d: 'Around six thousand Moroccan craftsmen worked on it, in zellige, stucco and cedar, over six years.' },
    { n: 'The guided tour',
      d: 'The only mosque in Morocco non-Muslims may enter, on timed tours outside prayer times.' }
  ],
  when: 'Year round, on the guided tour schedule, which excludes prayer times and Friday mornings.',
  stay: 'An hour and a half.',
  move: 'A short taxi from central Casablanca, on the corniche west of the port.',
  eat: 'The Aïn Diab corniche restaurants ten minutes west.'
},

'CAS-art-deco-centre': {
  intro: [
    'Casablanca has one of the largest concentrations of 1920s and 1930s architecture in the world, built under the French protectorate when Henri Prost laid out a new city round the old medina and gave architects a free hand, producing a style called Mauresque that mixes art deco with Moroccan motifs.',
    'The result is several hundred buildings in a walkable area round the Place Mohammed V and the Boulevard Mohammed V: cinemas, apartment blocks, banks and the Villa Mokri, with wrought iron balconies, zellige panels, carved plaster and deco massing in the same façades.',
    'A good deal of it is in poor condition, with façades crumbling and several notable buildings empty, and a conservation movement led by Casamémoire runs walking tours and campaigns against demolition. The Cinéma Rialto of 1930 and the Marché Central are the best places to start.'
  ],
  see: [
    { n: 'The Boulevard Mohammed V',
      d: 'The spine of the deco city, with apartment blocks, arcades and the Rialto cinema along it.' },
    { n: 'Cinéma Rialto',
      d: 'From 1930, still operating, with an interior that Josephine Baker and Édith Piaf performed in.' },
    { n: 'Place Mohammed V',
      d: 'The protectorate civic centre, with the courthouse, the prefecture and a clock tower in Mauresque style.' },
    { n: 'The Mauresque style',
      d: 'Art deco massing with zellige, carved plaster and Moroccan motifs on the same façades.' },
    { n: 'Casamémoire tours',
      d: 'Run by the conservation association, which is the best way to see the buildings and understand the threat to them.' },
    { n: 'Marché Central',
      d: 'From 1917, still the city’s central market, with fish stalls and small restaurants round it.' }
  ],
  when: 'Year round. Weekday mornings, when the buildings are in use and the streets are open.',
  stay: 'Half a day on foot.',
  move: 'Tram or taxi to the Place Mohammed V, with the whole district walkable from there.',
  eat: 'The Marché Central fish stalls, and the restaurants round the Boulevard Mohammed V.'
},

'CAS-old-medina': {
  intro: [
    'Casablanca’s old medina is the pre-colonial town, which was a settlement of a few thousand people called Anfa and then Dar el-Beida before the French built the modern city round it from 1907. It is much newer than the medinas of Fes or Marrakesh, with most of it dating from the eighteenth century after an earthquake.',
    'It is small, around twenty hectares, enclosed by walls with a clock tower on one gate, and it is a working low-income quarter rather than a tourist one: clothes, hardware, electronics, fish and a certain amount of contraband, with almost nothing aimed at visitors.',
    'That makes it both more interesting and more pressured in a different way than the tourist medinas: nobody is selling you a carpet, and petty theft is a real concern after dark. It is worth an hour in the morning, and the Mahkama du Pacha and the deco centre are both nearby.'
  ],
  see: [
    { n: 'The working souks',
      d: 'Clothes, hardware, fish and electronics aimed at Casablancais, with essentially nothing for visitors.' },
    { n: 'The clock tower',
      d: 'On the Bab Marrakech side, a protectorate addition of 1910, which is the medina’s landmark.' },
    { n: 'Sqala',
      d: 'An eighteenth-century bastion on the seaward wall, restored, with a garden restaurant inside it.' },
    { n: 'The Portuguese chapel',
      d: 'A fragment of the sixteenth-century Portuguese occupation of Anfa, which is all that survives of it.' },
    { n: 'The fish market',
      d: 'At the port end, with the catch landed that morning and small places grilling it.' },
    { n: 'The safety note',
      d: 'A working low-income quarter with real petty theft. Mornings only, and nothing in open pockets.' }
  ],
  when: 'Year round. Mornings only.',
  stay: 'An hour.',
  move: 'On foot from the port or the Place des Nations Unies.',
  eat: 'La Sqala in the bastion, which is good, or the port fish grills.'
},

'CAS-corniche-ain-diab': {
  intro: [
    'The Corniche at Aïn Diab is Casablanca’s seafront, running several kilometres west from the Hassan II Mosque past a line of beach clubs, pools, restaurants and nightclubs, and it is where the city goes in the evening and at weekends.',
    'The beach clubs are the particular institution: private compounds with pools, loungers and restaurants, charging for the day, which is how middle-class Casablancais use the coast because the public beach is crowded and the Atlantic here has strong currents.',
    'At the western end is the Marabout of Sidi Abderrahman, a shrine on a tidal rock reached on foot at low water, where traditional healers and seers work and which is a genuinely functioning place of popular religion rather than a sight. Non-Muslims are not expected on the rock itself.'
  ],
  see: [
    { n: 'The corniche',
      d: 'Several kilometres of seafront with beach clubs, restaurants and nightclubs, busy every evening.' },
    { n: 'Sidi Abderrahman',
      d: 'A shrine on a tidal rock at the western end, reached at low water, where healers and seers work.' },
    { n: 'The beach clubs',
      d: 'Private compounds with pools and restaurants, charged by the day, which is how the city uses the coast.' },
    { n: 'The surf',
      d: 'Substantial Atlantic swell with schools at the western end, and currents that are not to be underestimated.' },
    { n: 'The nightlife',
      d: 'Casablanca’s bars and clubs are concentrated here, which in Morocco makes this an unusual strip.' },
    { n: 'The Hassan II Mosque',
      d: 'At the eastern end of the corniche, which makes the walk between them the natural way to see both.' }
  ],
  when: 'June to September for the beach. Evenings year round.',
  stay: 'An evening.',
  move: 'Fifteen minutes by taxi west from the city centre.',
  eat: 'A long line of restaurants along the corniche, from fish grills to the expensive end.'
},

'CAS-mahkama-du-pacha': {
  intro: [
    'The Mahkama du Pacha was built between 1948 and 1952 in the Habous quarter as a courthouse and the pasha’s residence, and it has around sixty rooms of carved cedar, stucco, zellige and wrought iron executed by Moroccan craftsmen at a level that very few twentieth-century buildings anywhere can match.',
    'It was built late in the protectorate, when the French administration was commissioning work in traditional Moroccan style partly as a political argument about continuity, and the quality of the craftsmanship means that it reads as an eighteenth-century palace until you learn the date.',
    'The Habous quarter around it is the other half: a new medina built in the 1920s and 1930s to house Moroccans moving into the city, laid out in traditional form with arcades, squares, a mosque and a market, which is an unusual example of planned colonial architecture that actually worked.'
  ],
  see: [
    { n: 'The ceremonial rooms',
      d: 'Carved cedar, stucco and zellige across around sixty rooms, executed to eighteenth-century standards in 1950.' },
    { n: 'The courtyards',
      d: 'Two main ones with fountains and arcading, which are the finest spaces in the building.' },
    { n: 'The Habous quarter',
      d: 'A new medina built in the 1920s and 1930s with arcades, a mosque and a market, and it works.' },
    { n: 'The wrought iron',
      d: 'Screens and gates throughout, which show a craft that the deco city also used heavily.' },
    { n: 'The access',
      d: 'Opening is irregular; it is a working administrative building. Ask at the gate rather than assuming.' },
    { n: 'The Habous market',
      d: 'Olives, pastries and books under the arcades, which is calmer and cheaper than the old medina.' }
  ],
  when: 'Year round. Opening is irregular and depends on administrative use; check locally.',
  stay: 'An hour.',
  move: 'A short taxi from central Casablanca to the Habous quarter.',
  eat: 'The Habous pastry shops and the restaurants under the arcades.'
},

'CAS-villa-des-arts': {
  intro: [
    'The Villa des Arts is a 1934 art deco villa in central Casablanca, restored by the ONA Foundation and opened as a contemporary art space in 1999, and it is the best gallery in the city and among the better ones in Morocco.',
    'The programme is temporary exhibitions of Moroccan and international contemporary art, with a bias towards Moroccan artists of the twentieth century and the current generation, and the foundation holds a collection it draws on. Entry is free, which is unusual and deliberate.',
    'The building itself is the other reason to come: a proper 1930s villa with a garden, wrought iron, period detailing and the proportions of a private house, which makes a better exhibition space than most purpose-built ones and which is a surviving example of what a good deal of this district looked like.'
  ],
  see: [
    { n: 'The exhibitions',
      d: 'Temporary shows of Moroccan and international contemporary art, drawn partly from the foundation’s collection.' },
    { n: 'The building',
      d: 'A 1934 art deco villa with a garden, restored, which is a better gallery than most purpose-built spaces.' },
    { n: 'The Moroccan modernists',
      d: 'Frequently shown here, including the Casablanca School and the Essaouira painters.' },
    { n: 'The free entry',
      d: 'Deliberate policy by the foundation, which makes this the easiest art stop in the city.' },
    { n: 'The garden',
      d: 'Round the villa, with sculpture, which is a quiet half hour in central Casablanca.' },
    { n: 'The district',
      d: 'Boulevard Moulay Youssef and the surrounding streets, which hold more deco villas in varying condition.' }
  ],
  when: 'Year round. Closed Mondays. Check what is on; the programme changes every few months.',
  stay: 'An hour and a quarter.',
  move: 'A short taxi or tram ride from central Casablanca.',
  eat: 'The cafés on Boulevard Moulay Youssef and the Gauthier quarter nearby.'
},

'TAN-tangier-medina': {
  intro: [
    'Tangier was an international zone between 1923 and 1956, administered jointly by eight powers with no single authority, no exchange controls and very little law enforcement, and that arrangement produced the city’s reputation: spies, smugglers, currency dealers and a large expatriate literary population.',
    'Burroughs wrote Naked Lunch here, Bowles lived here for fifty-two years, and Kerouac, Ginsberg, Capote, Genet and Williams all passed through. The Café Hafa on the cliff, open since 1921, and the Petit Socco in the medina are where a good deal of that happened and both are still working.',
    'The city has changed enormously since 2010 with a new port, a high-speed rail link to Casablanca and a large development programme, and the medina has been cleaned up considerably. The Kasbah at the top, with the Dar el-Makhzen palace museum and a terrace over the strait, is the best part of it.'
  ],
  see: [
    { n: 'The Kasbah',
      d: 'At the top of the medina, with the Dar el-Makhzen palace museum and a terrace over the Strait of Gibraltar.' },
    { n: 'Café Hafa',
      d: 'Open since 1921 on terraces cut into the cliff, with mint tea and Spain visible across the water.' },
    { n: 'The Petit Socco',
      d: 'The medina square of the international zone years, with the cafés the writers used still in place.' },
    { n: 'The American Legation',
      d: 'The first American diplomatic property anywhere, now a museum with a Bowles room and a Yacoubi collection.' },
    { n: 'The Grand Socco',
      d: 'The square between the medina and the new town, with the Cinema Rif and the Mendoubia gardens.' },
    { n: 'The strait',
      d: 'Fourteen kilometres to Spain, visible from the Kasbah and the Hafa, with the ferries crossing constantly.' }
  ],
  when: 'April to June and September to October. The Tanjazz festival is in September.',
  stay: 'Two nights.',
  move: 'Two hours and ten by high-speed train from Casablanca, or an hour by ferry from Tarifa.',
  eat: 'Fish at the port, the medina places, and the Grand Café de Paris for the setting.'
},

'TAN-cap-spartel': {
  intro: [
    'Cap Spartel is the north-western corner of Africa, where the Mediterranean meets the Atlantic, with a lighthouse of 1864 built by the sultan with international funding and a sign claiming the meeting point of the two seas, which is approximately but not exactly true.',
    'Five kilometres south are the Caves of Hercules, a sea cave system that was quarried for millstones from Roman times into the twentieth century, and whose seaward opening has been cut into a shape that is widely said to resemble the map of Africa in reverse. That resemblance is a result of the quarrying.',
    'The legend attached is that Hercules slept here during his labours, and the strait itself was his doing in the Greek account: he split the mountain to create it, leaving the Pillars at Gibraltar and Jebel Musa. The coast round the caves has long Atlantic beaches and a camel ride operation that is best declined.'
  ],
  see: [
    { n: 'The Caves of Hercules',
      d: 'A quarried sea cave whose opening is cut into a shape resembling a reversed map of Africa.' },
    { n: 'Cap Spartel lighthouse',
      d: 'From 1864, at the north-western corner of Africa, with the sea meeting point marked nearby.' },
    { n: 'The two seas',
      d: 'Mediterranean and Atlantic, which meet in this area, with a visible colour difference on some days.' },
    { n: 'The Atlantic beaches',
      d: 'Long and open south of the caves, with surf and very little development.' },
    { n: 'The Rmilat forest',
      d: 'Between Tangier and the cape, with villas, paths and a view over the strait.' },
    { n: 'Jebel Musa',
      d: 'Visible east along the coast, the African Pillar of Hercules, with Gibraltar opposite.' }
  ],
  when: 'April to October. Late afternoon for the light at the cape.',
  stay: 'Half a day.',
  move: 'Twenty minutes by taxi west from Tangier, which is easiest arranged as a round trip.',
  eat: 'Restaurants above the caves, which are aimed at visitors, and fish places along the coast road.'
},

'TAN-asilah': {
  intro: [
    'Asilah is a whitewashed walled town on the Atlantic forty kilometres south of Tangier, with Portuguese ramparts of the fifteenth century, blue-painted doors and window frames and a medina that is kept scrupulously clean, which in Morocco is noticeable.',
    'Since 1978 it has run a summer arts festival during which artists paint murals directly onto the medina walls, which are whitewashed over and repainted the following year, so the town’s decoration is annual and temporary. The festival also brings music and poetry and fills the place in July and August.',
    'It was Portuguese from 1471 to 1550, Spanish briefly, and then a base for pirates and later for the bandit Raisuli, who built a palace on the sea wall in 1909 and reportedly made prisoners walk the plank from its windows onto the rocks. The palace is used for festival events.'
  ],
  see: [
    { n: 'The murals',
      d: 'Painted onto the medina walls each summer during the festival and whitewashed over the following year.' },
    { n: 'The ramparts',
      d: 'Portuguese, fifteenth century, walkable along the sea wall with the Atlantic directly below.' },
    { n: 'The Raisuli palace',
      d: 'Built in 1909 by the bandit who held the coast, on the sea wall, used for festival events.' },
    { n: 'The medina',
      d: 'White and blue, kept exceptionally clean, with very little traffic and almost no touting.' },
    { n: 'Paradise Beach',
      d: 'Three kilometres south, long and sandy, reached by taxi or on horseback along the shore.' },
    { n: 'The cemetery',
      d: 'On the sea wall outside the medina, with white tombs facing the Atlantic.' }
  ],
  when: 'April to June and September to October. August for the festival, when the town is full.',
  stay: 'Two nights.',
  move: 'Forty minutes by train or grand taxi from Tangier.',
  eat: 'Fish and seafood in the medina and along the front, which is cheaper and better than Tangier.'
},

'TAN-tetouan': {
  intro: [
    'Tetouan was settled by Muslims and Jews expelled from Granada after 1492, and its medina is the most Andalusian in Morocco: whitewashed, with wrought iron, tiled fountains and a layout that reflects the Spanish cities the refugees came from rather than Moroccan models.',
    'It was the capital of the Spanish protectorate from 1913 to 1956, and the new town built beside the medina is Spanish rather than French in architecture and in street life, with an Ensanche quarter of early twentieth-century buildings, Spanish spoken by older residents and Spanish-style cafés.',
    'The medina is UNESCO-listed, has seven gates and is considerably less visited than Fes or Marrakesh, with a working craft tradition in leather, textiles and the painted wood that the Andalusian refugees brought. The Rif mountains are behind it and the Mediterranean beaches of Martil and Cabo Negro are fifteen minutes away.'
  ],
  see: [
    { n: 'The medina',
      d: 'The most Andalusian in Morocco, UNESCO-listed, whitewashed with wrought iron and tiled fountains.' },
    { n: 'The Ensanche',
      d: 'The Spanish protectorate new town, with early twentieth-century architecture and Spanish-style café life.' },
    { n: 'The craft school',
      d: 'The Dar Sanaa, which teaches zellige, woodwork, embroidery and leather, with work on display.' },
    { n: 'Musée Archéologique',
      d: 'With mosaics from Lixus and Tamuda, the Roman town on the city’s edge.' },
    { n: 'The Royal Palace square',
      d: 'Place Hassan II, remodelled in the 1980s, which is where the two halves of the city meet.' },
    { n: 'Martil and Cabo Negro',
      d: 'Mediterranean beaches fifteen minutes away, which fill with Moroccan holidaymakers in August.' }
  ],
  when: 'April to June and September to October.',
  stay: 'Two nights.',
  move: 'An hour by grand taxi or bus from Tangier or Chefchaouen.',
  eat: 'Rif and Andalusian-influenced food, with the Tetouan pastries and the Spanish-influenced cafés.'
},

'TAN-al-hoceima': {
  intro: [
    'Al Hoceima is on the Mediterranean in the heart of the Rif, a Spanish foundation of 1925 called Villa Sanjurjo, built on a bay of limestone cliffs with the Peñón de Alhucemas, a Spanish-held islet, sitting a few hundred metres offshore and still garrisoned.',
    'The national park west of the town covers around forty-eight thoused hectares of limestone coast and mountain, with cliffs of several hundred metres falling into the sea, ospreys breeding on them, and beaches reachable only by boat or by long tracks. It is among the least visited protected areas in Morocco.',
    'The region is Rifian Amazigh and Tarifit-speaking, with a history of resistance to Spanish and then Moroccan central authority: Abd el-Krim’s Republic of the Rif was declared near here in 1921 and held out until 1926, and the area’s relationship with Rabat has been difficult since.'
  ],
  see: [
    { n: 'The national park',
      d: 'Forty-eight thousand hectares of limestone cliffs and mountain with ospreys and boat-access beaches.' },
    { n: 'Plage Quemado',
      d: 'The town beach in a cliff-backed bay, with the Spanish islet offshore.' },
    { n: 'The Peñón de Alhucemas',
      d: 'A Spanish-held and garrisoned islet a few hundred metres offshore, which is still a sovereignty dispute.' },
    { n: 'Cala Iris and Torres de Alcala',
      d: 'Fishing villages west along the park coast, with boats out to the cliffs and the beaches.' },
    { n: 'The Rif history',
      d: 'Abd el-Krim’s Republic of the Rif was declared near here in 1921 and resisted until 1926.' },
    { n: 'The Spanish town plan',
      d: 'Laid out in 1925 as Villa Sanjurjo, with a grid and 1920s architecture unlike anywhere else in Morocco.' }
  ],
  when: 'May to September for the beaches. The region is green and wet in winter.',
  stay: 'Two or three nights.',
  move: 'Fly to Al Hoceima, or four hours by road from Tangier or Fes.',
  eat: 'Mediterranean fish, which is the best in Morocco, and Rif food in the town.'
},

'TAN-larache-lixus': {
  intro: [
    'Lixus sits on a hill above the Loukkos estuary near Larache, and it is one of the oldest cities in Morocco: a Phoenician foundation of around the seventh century BC, then Carthaginian, then Roman, with the Greeks identifying it as the site of the Garden of the Hesperides and of Hercules’s eleventh labour.',
    'What survives is a Roman town with fish-salting factories on the lower slope, where garum, the fermented fish sauce the Roman world ran on, was produced on an industrial scale, plus an acropolis, a theatre-amphitheatre combination and a set of baths with a mosaic of Neptune. It is almost entirely unvisited.',
    'Larache below is a Spanish colonial town of the protectorate period, with a Plaza de España renamed Place de la Libération, a Spanish-built medina quarter and a fort. Jean Genet is buried in the Spanish cemetery there, which was his own choice, facing the sea.'
  ],
  see: [
    { n: 'The garum factories',
      d: 'Vats on the lower slope where fermented fish sauce was made for the Roman world on an industrial scale.' },
    { n: 'The theatre-amphitheatre',
      d: 'A combined structure, unusual in the Roman west, cut into the hillside with the estuary below.' },
    { n: 'The acropolis',
      d: 'At the top, with temples and the oldest Phoenician and Carthaginian layers beneath the Roman ones.' },
    { n: 'The Neptune mosaic',
      d: 'In the baths, with the sea god surrounded by fish, which connects directly to the town’s industry.' },
    { n: 'Larache',
      d: 'Below, a Spanish protectorate town with a plaza, a fort and an unusually Iberian street life.' },
    { n: 'Jean Genet’s grave',
      d: 'In the Spanish cemetery at Larache, facing the sea, which was where he asked to be buried.' }
  ],
  when: 'Year round. Mornings; the hill is exposed and there is no shade.',
  stay: 'Two hours at Lixus, half a day with Larache.',
  move: 'An hour and a half by road south of Tangier, with Lixus four kilometres from Larache.',
  eat: 'Larache, which has good fish and a Spanish-influenced café culture.'
},

'TAN-ksar-el-kebir': {
  intro: [
    'Moulay Bousselham is a village on a lagoon called Merja Zerga, the blue lagoon, which is around seven thousand hectares of brackish water and salt marsh behind a sandbar, and it is the most important wintering site for waterbirds on the Moroccan Atlantic coast.',
    'Between November and February it holds tens of thousands of birds: flamingos, spoonbills, avocets, godwits, and the slender-billed curlew was last reliably recorded here, which makes it a site of some significance in ornithological history. Boatmen take visitors out from the village with local names for every species.',
    'The village itself is a small beach resort with a shrine to the tenth-century saint it is named for, who is said to have arrived from Egypt on the back of a fish. In summer it fills with Moroccan families and in winter it is a birding destination with almost nobody else there.'
  ],
  see: [
    { n: 'The lagoon birds',
      d: 'Tens of thousands wintering from November to February, with flamingos, spoonbills and avocets in numbers.' },
    { n: 'The boat trips',
      d: 'From the village with local boatmen who know the birds, which is the only way to see the lagoon properly.' },
    { n: 'The sandbar',
      d: 'Separating lagoon from ocean, with the channel between them, where terns and gulls concentrate.' },
    { n: 'The shrine',
      d: 'To Moulay Bousselham, a tenth-century saint said to have arrived from Egypt on a fish, above the village.' },
    { n: 'The beach',
      d: 'Long Atlantic sand with strong currents, which fills with Moroccan families in summer.' },
    { n: 'The ornithological history',
      d: 'The slender-billed curlew was last reliably recorded here, which gives the site a particular status.' }
  ],
  when: 'November to February for the birds. July and August for the beach, which is a different crowd entirely.',
  stay: 'A night.',
  move: 'Two hours by road from Tangier or Rabat.',
  eat: 'Fish and eels from the lagoon in the village restaurants.'
},

'TAN-cap-malabata': {
  intro: [
    'Cap Malabata is the headland east of Tangier where the bay closes, with a lighthouse of 1908 on it and a view back across the water to the city and north across the Strait of Gibraltar to Spain, which is at its narrowest a little further east.',
    'The coast road from Tangier round the bay passes the Malabata beaches, which are sheltered Mediterranean-facing sand and are where Tangier swims, and a nineteenth-century mock castle, the Château Malabata, which was built by an eccentric and is now a ruin on the cliff.',
    'Further east the road climbs towards Ksar es-Seghir and Jebel Musa, the African Pillar of Hercules, with viewpoints over the strait where the shipping traffic is dense enough to count and where, on a clear day, the Spanish coast is close enough to see individual buildings.'
  ],
  see: [
    { n: 'The lighthouse',
      d: 'From 1908 on the headland, with Tangier across the bay and Spain across the strait.' },
    { n: 'The Malabata beaches',
      d: 'Sheltered Mediterranean-facing sand on the bay, which is where Tangier swims in summer.' },
    { n: 'Château Malabata',
      d: 'A nineteenth-century mock castle on the cliff, built by an eccentric and now a ruin.' },
    { n: 'The strait viewpoints',
      d: 'East along the coast road, with Spain visible in detail and the shipping traffic dense enough to count.' },
    { n: 'Jebel Musa',
      d: 'The African Pillar of Hercules further east, with walking to the summit and the strait below.' },
    { n: 'Ksar es-Seghir',
      d: 'A Portuguese and then Moroccan fortified port, excavated, which is almost entirely unvisited.' }
  ],
  when: 'April to October. Clear days for the Spanish coast.',
  stay: 'Half a day.',
  move: 'Fifteen minutes by taxi east of Tangier, with the coast road continuing towards Ceuta.',
  eat: 'Beach restaurants on the Malabata bay, mostly fish.'
},

'CHE-chefchaouen': {
  intro: [
    'Chefchaouen is a town of around forty thousand in the Rif mountains at six hundred metres, and its medina is painted blue: walls, steps, doorframes and planters, in shades from pale to intense, repainted regularly and extending up the hillside in every lane.',
    'Why is argued. The common explanations are that Jewish refugees from Spain introduced it in the 1930s as a colour of spiritual significance, that blue repels mosquitoes, or that it keeps the houses cool, and the honest answer is that the practice is relatively recent and has become self-reinforcing because visitors come for it.',
    'It was founded in 1471 as a fortress against Portuguese expansion, took in Muslim and Jewish refugees from Spain, and was closed to Christians on pain of death until 1920, when Spanish troops entered and found Jews speaking tenth-century Castilian. It is now entirely given over to visitors and is still extremely pleasant.'
  ],
  see: [
    { n: 'The blue medina',
      d: 'Walls, steps and doorframes painted in shades of blue up the hillside, repainted regularly.' },
    { n: 'The Spanish Mosque',
      d: 'A ruined mosque on the hill opposite, reached in thirty minutes, with the whole blue town below it.' },
    { n: 'Place Outa el-Hammam',
      d: 'The main square, with the kasbah and the Grand Mosque on it, and cafés round the edge.' },
    { n: 'The kasbah',
      d: 'Fifteenth century, with a garden, a small museum and a tower with a view over the medina.' },
    { n: 'Ras el-Maa',
      d: 'The spring at the top of the medina where the town’s water comes out, with women washing clothes in it.' },
    { n: 'The goat cheese',
      d: 'Made in the surrounding Rif villages and sold in the medina, which is particular to this area.' }
  ],
  when: 'April to June and September to November. Early morning for the lanes without crowds.',
  stay: 'Two nights.',
  move: 'Two hours by bus or grand taxi from Tangier, four from Fes.',
  eat: 'Rif food, goat cheese, tagines and a great many rooftop restaurants with views over the blue.'
},

'CHE-akchour': {
  intro: [
    'Akchour is a river gorge in the Talassemtane national park thirty kilometres from Chefchaouen, with a dam at the road head and two walks from it: one to a set of waterfalls, the other to a natural rock arch called God’s Bridge.',
    'The waterfall walk is about an hour and a half each way along the river, crossing it several times on stepping stones and footbridges, past pools that people swim in, to a fall of around thirty metres into a green basin. The water is cold and clear, coming off the limestone of the Rif.',
    'The arch walk is shorter and steeper, about forty minutes, to a limestone bridge formed by the river cutting under a ridge, with a drop of around twenty-five metres beneath it. Both routes have cafés along them run from shacks, serving tagine and tea on carpets by the water, which is most of the pleasure.'
  ],
  see: [
    { n: 'The grande cascade',
      d: 'Around thirty metres into a green basin, an hour and a half up the river, with swimming below it.' },
    { n: 'Pont de Dieu',
      d: 'A natural limestone arch cut by the river, forty minutes the other way, with a drop beneath it.' },
    { n: 'The river pools',
      d: 'Along the walk, cold and clear, with the small cafés set up beside them.' },
    { n: 'The riverside cafés',
      d: 'Shacks serving tagine and tea on carpets at the water’s edge, which is half the reason people come.' },
    { n: 'The Talassemtane park',
      d: 'Round the gorge, with Moroccan fir forest, which exists only in this massif.' },
    { n: 'The crowds',
      d: 'Very busy on summer weekends with Moroccan visitors. Weekdays or spring are a different experience.' }
  ],
  when: 'April to June and September to October. The water is highest in spring and the walk is hot in July.',
  stay: 'A full day from Chefchaouen.',
  move: 'An hour by grand taxi from Chefchaouen to the dam, which is the road head.',
  eat: 'The riverside shacks, which do tagine cooked while you wait.'
},

'CHE-jebel-el-kelaa': {
  intro: [
    'Jebel el-Kelaa is the one thousand six hundred and sixteen metre peak that stands directly over Chefchaouen, and it is the obvious walk from the town: five to six hours return on a path that climbs through cork oak and then onto open limestone with the Rif spread out behind.',
    'The route goes up through the village of Aïn Tissimlane, past the spring the town is named for, and the final section is a scramble on rock with no marked path, which means a guide is sensible and is easy to arrange in Chefchaouen. The summit gives the Mediterranean on one side and the Rif interior on the other.',
    'Lower down, the walk to the Spanish Mosque takes thirty minutes and gives the classic view of the blue town, and a longer circuit to the village of Akchour over the ridge can be done in a day with a guide. The Rif is cannabis-growing country, and walking alone off marked paths is not advisable.'
  ],
  see: [
    { n: 'The summit',
      d: 'One thousand six hundred and sixteen metres, with the Mediterranean on one side and the Rif interior on the other.' },
    { n: 'The cork oak forest',
      d: 'On the lower slopes, with the bark stripped in patches, which is a working crop here.' },
    { n: 'The Spanish Mosque walk',
      d: 'Thirty minutes from the medina, which is the short version and gives the classic view of the town.' },
    { n: 'Aïn Tissimlane',
      d: 'The village and spring on the route up, which is where the town’s water comes from.' },
    { n: 'The final scramble',
      d: 'Unmarked rock on the last section, which is why a guide from Chefchaouen is worth taking.' },
    { n: 'The local situation',
      d: 'The Rif is cannabis country and walking alone off marked paths is not advisable. Go with someone local.' }
  ],
  when: 'April to June and September to November. The summit is cold and can hold snow in winter.',
  stay: 'A full day, five to six hours on the mountain.',
  move: 'On foot from Chefchaouen. Guides are arranged through the town.',
  eat: 'Carry food and water. Nothing on the route above the village.'
},

'CHE-talassemtane': {
  intro: [
    'The Talassemtane national park covers around fifty-eight thousand hectares of the western Rif round Chefchaouen, and it exists principally to protect the Moroccan fir, Abies marocana, which grows nowhere else in the world and survives here in a few thousand hectares of relict forest above fourteen hundred metres.',
    'The park also holds cedar, cork oak and the only Moroccan population of Barbary macaques outside the Middle Atlas, plus limestone gorges, the Akchour falls and God’s Bridge, and a network of paths between Rif villages that can be walked over several days with village accommodation.',
    'The pressure on it is real. Cannabis cultivation has cleared forest within and around the park, charcoal burning continues, and enforcement is limited. Walking here is best done with a local guide, both for the routes and because the social situation in parts of the Rif requires local knowledge.'
  ],
  see: [
    { n: 'The Moroccan fir',
      d: 'Abies marocana, which grows nowhere else on earth, in relict forest above fourteen hundred metres.' },
    { n: 'The Akchour gorge',
      d: 'With the waterfalls and God’s Bridge, which is the park’s most visited corner.' },
    { n: 'The village trek',
      d: 'Several days between Rif villages with local accommodation, arranged through Chefchaouen.' },
    { n: 'The Barbary macaques',
      d: 'The only population outside the Middle Atlas, in the higher forest.' },
    { n: 'Bab Taza and the park road',
      d: 'The eastern approach, which gives the fir forest without the Akchour crowds.' },
    { n: 'The pressures',
      d: 'Cannabis clearance and charcoal burning inside and around the park, with limited enforcement.' }
  ],
  when: 'April to June and September to November. Snow at altitude in winter.',
  stay: 'Two or three days with a guide.',
  move: 'From Chefchaouen by grand taxi to the trailheads. A local guide is strongly advised.',
  eat: 'Village houses and the Akchour riverside shacks. Carry water.'
},

'CHE-spanish-mosque': {
  intro: [
    'The Spanish Mosque stands on a hill east of Chefchaouen, built in the 1920s by the Spanish administration for the local population, who refused to use it as a matter of principle, and it has stood empty ever since.',
    'It was restored in the 2000s and is still unused, which gives it the unusual status of a complete small mosque with no congregation. What it has instead is the view: the whole blue medina below with the Rif behind, which is the best vantage point on the town and the reason everyone walks up.',
    'The walk takes about thirty minutes from the medina, up a stepped and then earth path past the Ras el-Maa spring, and it is steep rather than hard. Sunset is when it fills, with a hundred or more people on the hillside, and sunrise is when it does not.'
  ],
  see: [
    { n: 'The view',
      d: 'The whole blue medina below with the Rif behind, which is the best vantage point on Chefchaouen.' },
    { n: 'The mosque',
      d: 'Built in the 1920s by the Spanish, refused by the local population and never used since.' },
    { n: 'The walk up',
      d: 'Thirty minutes from the medina past the Ras el-Maa spring, stepped and then earth path, steep but not hard.' },
    { n: 'Sunset',
      d: 'When the hillside fills with a hundred or more people, which is a scene in itself.' },
    { n: 'Sunrise',
      d: 'When nobody is there at all, with the town still in shadow and the light coming over the ridge.' },
    { n: 'Ras el-Maa',
      d: 'Passed on the way, the spring at the top of the medina where the town’s water emerges.' }
  ],
  when: 'April to November. Sunrise for solitude, sunset for the crowd and the light.',
  stay: 'An hour and a half including the walk.',
  move: 'Thirty minutes on foot from the Chefchaouen medina.',
  eat: 'Nothing on the hill. The medina rooftops afterwards.'
},

'CHE-ouazzane': {
  intro: [
    'Ouazzane sits on the southern edge of the Rif and was the seat of the Taibia Sufi brotherhood, founded in the seventeenth century by Moulay Abdallah Sharif, whose descendants became among the most influential religious figures in Morocco and whose zaouia drew pilgrims from across North Africa.',
    'The Sharifs of Ouazzane held a particular position: respected enough to mediate between tribes and the sultan, and independent enough to be courted by European powers in the nineteenth century. One of them married an Englishwoman, Emily Keene, who stayed after his death and is buried in the town.',
    'It is also a centre of olive oil production, with presses in the surrounding hills, and a weaving tradition in heavy wool djellabas. The medina is green and white rather than blue, steep, and has almost no visitors at all, which makes it a quiet half day from Chefchaouen or Fes.'
  ],
  see: [
    { n: 'The zaouia',
      d: 'The Taibia Sufi lodge founded in the seventeenth century, which drew pilgrims from across North Africa.' },
    { n: 'The green and white medina',
      d: 'Steep, with green-painted doors and arches, and effectively no visitors.' },
    { n: 'The olive presses',
      d: 'In the hills round the town, several open to see, with the oil sold at the door.' },
    { n: 'The weaving',
      d: 'Heavy wool djellabas made in the medina workshops, which is a local trade rather than a souvenir one.' },
    { n: 'Emily Keene’s grave',
      d: 'The Englishwoman who married the Sharif of Ouazzane in 1873 and stayed, buried in the town.' },
    { n: 'The moussem',
      d: 'The annual pilgrimage to the zaouia, which is the one time the town fills.' }
  ],
  when: 'March to June and September to November.',
  stay: 'Half a day.',
  move: 'An hour and a half by grand taxi from Chefchaouen, two from Fes.',
  eat: 'Simple medina places, with the local olive oil and Rif bread.'
},

'ATH-toubkal': {
  intro: [
    'Jebel Toubkal is four thousand one hundred and sixty-seven metres, the highest point in North Africa and in the Arab world, and it is climbed from Imlil in two days by a route that requires no technical skill in summer and a great deal of walking uphill.',
    'The standard ascent is five to six hours from Imlil at seventeen hundred and forty metres to the refuges at three thousand two hundred, then three to four hours of scree and boulder to the summit, usually starting before dawn. The descent to Imlil is done the same day, which makes the second day long.',
    'In winter it becomes a mountaineering route requiring crampons, an ice axe and the ability to use them, and avalanche fatalities occur most years. Since 2018 a guide has been mandatory for the ascent, following the murder of two Scandinavian hikers at Imlil, and that rule is enforced.'
  ],
  see: [
    { n: 'The summit',
      d: 'Four thousand one hundred and sixty-seven metres, the highest in North Africa, with the Sahara visible south on a clear day.' },
    { n: 'The refuges',
      d: 'Two at around three thousand two hundred metres, with bunks and meals, which must be booked in high season.' },
    { n: 'The pre-dawn start',
      d: 'From the refuge at around four in the morning, for the summit at sunrise before the cloud builds.' },
    { n: 'Sidi Chamharouch',
      d: 'A shrine with a white-painted boulder on the route up, which is a working pilgrimage site and closed to non-Muslims.' },
    { n: 'The winter route',
      d: 'Crampons, an ice axe and the skill to use them, with avalanche fatalities most years.' },
    { n: 'The guide requirement',
      d: 'Mandatory since 2018 and enforced, which is also sensible given the altitude and the scree.' }
  ],
  when: 'May to October for the walking route. Winter requires mountaineering experience and equipment.',
  stay: 'Two days, with a night at the refuge, plus a night in Imlil either side.',
  move: 'An hour and a half from Marrakesh to Imlil by grand taxi. Guides and mules arranged in Imlil.',
  eat: 'Refuge meals, which are tagine and soup. Carry water and snacks for the summit day.'
},

'ATH-ait-bougmez': {
  intro: [
    'The Aït Bougmez is a high valley in the central High Atlas at around eighteen hundred metres, thirty kilometres long and flat-floored, with terraced fields of barley, walnut and apple running the whole length of it and villages in pisé stacked on the valley sides.',
    'It is called the Happy Valley, which is tourism language, and it is in fact one of the least modified agricultural landscapes in Morocco: communal irrigation on a rota system, mud-brick granaries, flat-roofed houses built from the ground they stand on, and a road that was only surfaced in the 2000s.',
    'It is the trailhead for the M’Goun massif, the second highest in Morocco, and for multi-day treks over the passes to the Dades and the Todra. The valley itself can be walked end to end in two days along the fields, staying in village gîtes, which is among the best things to do in the Atlas.'
  ],
  see: [
    { n: 'The valley floor',
      d: 'Thirty kilometres of terraced barley, walnut and apple with villages on the slopes above, walkable end to end.' },
    { n: 'The pisé villages',
      d: 'Flat-roofed houses built from the earth they stand on, with communal granaries, largely unmodified.' },
    { n: 'Sidi Moussa',
      d: 'A hilltop granary and shrine above the valley, reached in forty minutes, with the whole valley from it.' },
    { n: 'The M’Goun trek',
      d: 'Four to six days over the second highest massif in Morocco, which starts from here.' },
    { n: 'The irrigation',
      d: 'Communal water rotation managed village by village, which is the system the whole valley runs on.' },
    { n: 'The dinosaur footprints',
      d: 'At Ibaqalliwn, a set of theropod prints on a rock slab beside the track.' }
  ],
  when: 'April to June and September to October. Snow closes the passes in winter.',
  stay: 'Three nights.',
  move: 'Five to six hours by road from Marrakesh via Azilal, with the last stretch on mountain road.',
  eat: 'Village gîtes, which cook tagine, bread baked in the ground and walnut from the valley.'
},

'ATH-imlil': {
  intro: [
    'Imlil is a village at seventeen hundred and forty metres at the head of the Aït Mizane valley, and it is the base for Toubkal: around two hundred mules, a guides’ association, gear hire shops and a row of guest houses, all of it existing because the mountain is behind it.',
    'It is also a good destination in itself. The valley has walnut groves, terraced fields, a Kasbah du Toubkal in a restored fortified house above the village that was built by the local caid, and a set of day walks to Aroumd, Tamatert and the Tizi n’Mzik pass which need no guide and no altitude tolerance.',
    'In December 2018 two Scandinavian hikers were murdered while camping near here, which was the first such attack in the area and led to the mandatory guide rule on Toubkal. The village remains among the most visited in the Atlas and the guides’ association is well organised.'
  ],
  see: [
    { n: 'The village',
      d: 'Two hundred mules, a guides’ association and gear hire, which exists because of the mountain behind it.' },
    { n: 'Kasbah du Toubkal',
      d: 'A restored fortified house above the village, run with the community, with a terrace over the valley.' },
    { n: 'Aroumd',
      d: 'A village forty minutes up the valley on a glacial moraine, which is the easiest proper walk from Imlil.' },
    { n: 'Tizi n’Mzik',
      d: 'A pass at around twenty-five hundred metres, reached in three hours, with Toubkal from the top.' },
    { n: 'The walnut groves',
      d: 'Terraced along the valley floor, harvested in autumn, which with barley is what the village lives on.' },
    { n: 'The guides',
      d: 'Mandatory for Toubkal and worth taking for anything above the valley, arranged through the association.' }
  ],
  when: 'April to October. Winter is for mountaineers but the village is open and the valley is snowy and beautiful.',
  stay: 'Two nights, more with Toubkal.',
  move: 'An hour and a half by grand taxi from Marrakesh via Asni.',
  eat: 'Guest house tagines, which are good, with Atlas walnut and the local bread.'
},

'ATH-ouzoud': {
  intro: [
    'The Ouzoud falls drop around a hundred and ten metres in three stages into a gorge of the Oued el-Abid, a hundred and fifty kilometres north-east of Marrakesh, and they are the highest in Morocco and among the highest in North Africa.',
    'The name means the act of grinding in Tamazight, and the old water mills are still there at the top of the falls, several of them working, grinding grain with the water that then goes over the edge. A path descends the gorge in switchbacks past viewpoints to the pool at the bottom, with rainbows in the spray most afternoons.',
    'There is a resident troop of Barbary macaques in the olive and carob above the falls, which are habituated and should not be fed, and boats on the pool below that take you under the spray. The site is extremely busy with Moroccan visitors at weekends and in summer and is quiet on a spring weekday.'
  ],
  see: [
    { n: 'The falls',
      d: 'Around a hundred and ten metres in three stages, the highest in Morocco, with rainbows in the spray.' },
    { n: 'The water mills',
      d: 'At the top, several still working, grinding grain with the water that then goes over the edge.' },
    { n: 'The descent path',
      d: 'Switchbacks down the gorge past viewpoints to the pool, with cafés and stalls along it.' },
    { n: 'The Barbary macaques',
      d: 'A habituated troop in the olive and carob above the falls, which should not be fed.' },
    { n: 'The boats',
      d: 'Small craft on the pool below taking visitors under the spray, which gets you thoroughly wet.' },
    { n: 'The gorge walk',
      d: 'Downstream from the pool for an hour or two, which almost nobody does and which is the quiet part.' }
  ],
  when: 'March to June for the water volume. Weekdays; weekends are extremely busy with Moroccan visitors.',
  stay: 'Half a day, or a night in the village above.',
  move: 'Two and a half to three hours by road from Marrakesh via Azilal.',
  eat: 'Restaurants on the terraces above the falls, which do tagine with a view straight down them.'
},

'ATH-tizi-n-tichka': {
  intro: [
    'The Tizi n’Tichka is the pass that carries the main road from Marrakesh to Ouarzazate and the Sahara over the High Atlas at two thousand two hundred and sixty metres, and it is the highest major road pass in North Africa.',
    'It was built by the French in the 1930s using substantially forced labour and replaced a mule track through Telouet that the Glaoui family controlled, which is how they became the most powerful family in southern Morocco: they taxed everything that crossed the mountains. Their kasbah at Telouet is twenty kilometres off the pass.',
    'The road has been widened and partly rebuilt in recent years and is now less alarming than it was, but it is still four hours from Marrakesh to Ouarzazate with switchbacks, lorries and villages on the roadside selling fossils and amethyst. The landscape changes from olive to oak to bare rock to desert in a single drive.'
  ],
  see: [
    { n: 'The pass itself',
      d: 'Two thousand two hundred and sixty metres, the highest major road pass in North Africa, with a café at the top.' },
    { n: 'The landscape change',
      d: 'Olive to oak to bare rock to pre-Sahara in a single four-hour drive, which is the point of taking this road.' },
    { n: 'Telouet',
      d: 'Twenty kilometres off the pass: the Glaoui kasbah, which controlled the old mule route over the mountains.' },
    { n: 'The roadside stalls',
      d: 'Fossils, amethyst and minerals from the Atlas, sold along the climb, with a good deal of it genuine.' },
    { n: 'Aït Benhaddou',
      d: 'On the southern side towards Ouarzazate, which is the standard stop coming down.' },
    { n: 'The winter closures',
      d: 'Snow closes the pass several times each winter, sometimes for days. Check before setting out.' }
  ],
  when: 'April to October. Snow closes it in winter and the roadworks can add hours.',
  stay: 'Four hours of driving each way, or a full day with stops.',
  move: 'By car, grand taxi or bus between Marrakesh and Ouarzazate.',
  eat: 'Roadside cafés at the pass and in the villages, which do tagine and are better than they look.'
},

'ATH-telouet': {
  intro: [
    'The Kasbah of Telouet was the seat of the Glaoui family, who controlled the mule pass over the High Atlas, taxed the salt and sub-Saharan trade crossing it, and used that money and French support to become effectively the rulers of southern Morocco in the first half of the twentieth century.',
    'Thami el Glaoui was Pasha of Marrakesh from 1912 to 1956, backed the French in deposing the sultan in 1953, and was comprehensively discredited when Mohammed V returned in 1955. He died a few months later, his property was confiscated, and his kasbah was left to fall down.',
    'It is still falling down. Parts have collapsed entirely and the exterior is eroding pisé, and yet two or three rooms on the upper floor retain their zellige, carved stucco and painted cedar ceilings intact, finished in the 1940s, and the contrast between those rooms and the ruin around them is the whole experience.'
  ],
  see: [
    { n: 'The upper rooms',
      d: 'Two or three with zellige, carved stucco and painted cedar intact, finished in the 1940s.' },
    { n: 'The ruin',
      d: 'Collapsing pisé round those rooms, deliberately left since the family was discredited in 1955.' },
    { n: 'The Glaoui story',
      d: 'How a family taxing a mountain pass became the rulers of southern Morocco and then lost everything.' },
    { n: 'The old salt route',
      d: 'The mule track over the Atlas that the kasbah controlled, which the Tichka road replaced in the 1930s.' },
    { n: 'The Ounila valley',
      d: 'The road from Telouet down to Aït Benhaddou, unpaved in parts, through gorges and kasbah villages.' },
    { n: 'The salt mines',
      d: 'Still worked at Telouet, which is what the family taxed in the first place.' }
  ],
  when: 'March to May and September to November. The valley road is better in dry weather.',
  stay: 'An hour and a half at the kasbah, longer with the Ounila valley drive.',
  move: 'Twenty kilometres off the Tichka pass road, which is a signposted turning.',
  eat: 'A couple of places in Telouet village, or carry food for the Ounila valley.'
},

'ATH-toubkal-np': {
  intro: [
    'The Toubkal national park was created in 1942, the first in Morocco, and covers around thirty-eight thousand hectares of the High Atlas south of Marrakesh, including ten peaks over four thousand metres and the highest ground in North Africa.',
    'It is a trekking park rather than a wilderness one. Berber villages are inside it, the valleys are farmed in terraces, mules carry everything, and the gîte network means a week of walking can be done staying in village houses rather than camping, which is what most visitors do.',
    'The circuits are the real attraction rather than the single summit: the Toubkal circuit over several passes, the traverse to the Tizi n’Test, the Azzaden valley, the Tichka plateau in the west with its spring flora. Autumn and spring are the seasons, and a guide from the Imlil association is both required for Toubkal and useful everywhere.'
  ],
  see: [
    { n: 'The Toubkal circuit',
      d: 'Several days over the passes round the massif, staying in village gîtes, which is better than the summit alone.' },
    { n: 'The gîte network',
      d: 'Village houses taking walkers across the park, which means a week of trekking without tents.' },
    { n: 'The Azzaden valley',
      d: 'West of Imlil, quieter, with a lodge and a route over the Tizi n’Mzik to join the main circuit.' },
    { n: 'The four-thousand-metre peaks',
      d: 'Ten of them, including Ouanoukrim and Timesguida, several climbable from the Toubkal refuges.' },
    { n: 'The Tichka plateau',
      d: 'In the west of the range, with a spring flora that botanists come for specifically.' },
    { n: 'The villages',
      d: 'Inside the park and farmed in terraces, which makes this a cultural landscape rather than a wilderness.' }
  ],
  when: 'April to June and September to October. Winter is for mountaineers only above the valleys.',
  stay: 'A week to use the circuits properly.',
  move: 'Imlil, Setti Fatma and Ouirgane are the main trailheads, all within two hours of Marrakesh.',
  eat: 'Gîte meals: tagine, soup, bread and a great deal of mint tea.'
},

'ATH-m-goun': {
  intro: [
    'The M’Goun massif in the central High Atlas has the second highest summit in Morocco at four thousand and seventy-one metres, and it is a very different proposition from Toubkal: a long limestone ridge rather than a peak, with a broad summit plateau and no scree slog.',
    'The approach is from the Aït Bougmez valley, with two or three days to the summit via the Tarkeddid plateau and a high camp, and the route is a walk throughout with no scrambling. It is considerably quieter than Toubkal; a party may see nobody else for a day.',
    'The classic trek continues over the massif and down the M’Goun gorges, where the route goes through the river between walls hundreds of metres high and ankle to thigh deep in water for several kilometres, emerging in the Dades valley. It is among the best treks in North Africa.'
  ],
  see: [
    { n: 'The summit',
      d: 'Four thousand and seventy-one metres on a broad limestone ridge, reached by walking rather than scrambling.' },
    { n: 'The M’Goun gorges',
      d: 'Several kilometres through the river between walls hundreds of metres high, wading the whole way.' },
    { n: 'The Tarkeddid plateau',
      d: 'A high grazing plateau at around twenty-eight hundred metres with shepherds’ camps, on the approach.' },
    { n: 'The quiet',
      d: 'A fraction of the traffic on Toubkal, with a real chance of seeing nobody for a day.' },
    { n: 'The Aït Bougmez approach',
      d: 'From the valley, which is the standard start and gives two acclimatising days.' },
    { n: 'The traverse',
      d: 'Over the massif and out through the gorges to the Dades, which is five to seven days and is the great route here.' }
  ],
  when: 'June to September. Snow lies on the plateau into June and the gorges need low water.',
  stay: 'Five to seven days for the traverse.',
  move: 'To Aït Bougmez from Marrakesh, five to six hours, then on foot with a guide and mules.',
  eat: 'Supplied by the trek crew. Nothing is bought above the valley.'
},

'ATH-oukaimeden': {
  intro: [
    'Oukaïmeden is at twenty-six hundred metres in the High Atlas an hour and a half from Marrakesh, and it is Africa’s highest ski resort: a handful of lifts including a chairlift to three thousand two hundred and seventy metres, which was the highest in Africa when it was built.',
    'The skiing is modest and depends entirely on snowfall that is increasingly unreliable, with some winters producing little or nothing. When it works it is a genuine curiosity: skiing with Marrakesh at thirty degrees ninety minutes below, with mule-drawn equipment hire and donkeys on the pistes.',
    'In summer it is a walking base with a plateau of alpine flora, a seasonal lake, and a remarkable set of prehistoric rock carvings: thousands of petroglyphs on the glacially polished slabs round the village, from the Bronze Age onwards, showing daggers, shields, elephants and human figures.'
  ],
  see: [
    { n: 'The rock carvings',
      d: 'Thousands of Bronze Age petroglyphs on polished slabs round the village, with daggers, shields and elephants.' },
    { n: 'The ski lifts',
      d: 'Africa’s highest, to three thousand two hundred and seventy metres, when there is snow to use them on.' },
    { n: 'The plateau flora',
      d: 'Alpine species in spring and summer, several endemic to the Atlas, on the open ground above the village.' },
    { n: 'The seasonal lake',
      d: 'Which fills from snowmelt in spring and dries by late summer, below the village.' },
    { n: 'Jebel Oukaïmeden',
      d: 'Three thousand two hundred and seventy metres, walkable from the village in two hours for the whole range.' },
    { n: 'The Marrakesh contrast',
      d: 'Snow ninety minutes from a city at thirty degrees, which is the whole appeal in winter.' }
  ],
  when: 'January to March for snow, which is unreliable. June to September for walking and the carvings.',
  stay: 'A day, or a night at one of the few hotels.',
  move: 'An hour and a half by car or grand taxi from Marrakesh via the Ourika valley.',
  eat: 'A handful of hotel restaurants and cafés in the village.'
},

'ATH-tin-mal': {
  intro: [
    'The Tin Mal mosque was built in 1156 in a remote High Atlas valley as the spiritual centre of the Almohad movement, which began here under Ibn Tumart, swept out of these mountains to take Marrakesh in 1147 and then ruled from Spain to Libya.',
    'It is one of only two mosques in Morocco that non-Muslims may enter, because it has been out of religious use for centuries, and it is roofless, which means the brick arcades, the mihrab and the squinches of the dome stand open to the sky and can be examined in a way no working mosque allows.',
    'The architecture is the direct ancestor of the Koutoubia and the Giralda, and it is the best surviving example of early Almohad building. It was damaged in the September 2023 earthquake, whose epicentre was in this area, and restoration is ongoing; check its status before travelling.'
  ],
  see: [
    { n: 'The roofless interior',
      d: 'Brick arcades and the mihrab open to the sky, which allows an examination no working mosque permits.' },
    { n: 'The mihrab',
      d: 'With muqarnas and carved decoration, and the squinches of the dome above it exposed.' },
    { n: 'The Almohad origin',
      d: 'Built in 1156 as the spiritual centre of the movement that took Marrakesh and ruled from Spain to Libya.' },
    { n: 'The ancestry',
      d: 'The direct architectural ancestor of the Koutoubia in Marrakesh and the Giralda in Seville.' },
    { n: 'The valley',
      d: 'The Nfis gorge on the Tizi n’Test road, which is one of the more spectacular drives in Morocco.' },
    { n: 'The 2023 earthquake',
      d: 'The epicentre was in this area and the mosque was damaged. Check current status before travelling.' }
  ],
  when: 'March to May and September to November. Check whether the site is open after the earthquake damage.',
  stay: 'An hour.',
  move: 'Two hours by road south of Marrakesh on the Tizi n’Test road towards Taroudant.',
  eat: 'Roadside places in Ijoukak nearby, which do tagine.'
},

'ATH-setti-fatma': {
  intro: [
    'Setti Fatma is the village at the head of the Ourika valley at around fifteen hundred metres, an hour and a half from Marrakesh, and it is the nearest mountain village to the city that is reachable on a day trip with no walking required.',
    'Behind it a gorge holds seven waterfalls, reached by scrambling up the riverbed on rock and makeshift bridges, with the first forty minutes from the village. Most visitors see the first and stop at the café beside it, which is a reasonable decision; the upper falls need two or three hours and some agility.',
    'The village has a line of riverside restaurants with tables in the water, a moussem in August at the shrine of Setti Fatma, and a great many guides at the trailhead whose services are more or less optional. The 1995 flash flood that killed around a hundred and fifty people in this valley hit here hardest.'
  ],
  see: [
    { n: 'The first waterfall',
      d: 'Forty minutes up the gorge on a rock scramble, with a café beside it, which is where most visitors stop.' },
    { n: 'The upper falls',
      d: 'Six more above the first, requiring two or three hours and some agility, with far fewer people.' },
    { n: 'The riverside restaurants',
      d: 'Tables and carpets in the water, which is why Marrakshis come up the valley in summer.' },
    { n: 'The moussem',
      d: 'In August at the shrine of Setti Fatma, which is a large local gathering rather than a visitor event.' },
    { n: 'The Toubkal link',
      d: 'Trekking routes from here over the Tizi n’Tacheddirt into the Toubkal massif.' },
    { n: 'The flood history',
      d: 'The 1995 flash flood killed around a hundred and fifty in this valley and hit this village hardest.' }
  ],
  when: 'March to June and September to October. Avoid the riverbed in unsettled weather.',
  stay: 'A day from Marrakesh.',
  move: 'An hour and a half by grand taxi from Marrakesh up the Ourika valley.',
  eat: 'The riverside restaurants, with tagine and grilled trout.'
},

'ATM-cedar-forest': {
  intro: [
    'The cedar forests of the Middle Atlas round Azrou are the largest stand of Atlas cedar in the world, covering around a hundred and thirty thousand hectares, with trees reaching forty metres and ages of several hundred years, and they are the best forest in Morocco by a considerable margin.',
    'The Cèdre Gouraud was the most famous individual tree, named for a French general, estimated at eight hundred years old and around forty metres, which died in the 2000s and whose trunk still stands as a stump that everyone photographs. Several comparable trees stand nearby.',
    'The forest holds the main Moroccan population of Barbary macaques, the only macaque in Africa, which are habituated along the roadside and are fed by visitors despite the signs asking them not to be, with measurable harm to the troops. They are genuinely wild animals a few metres away.'
  ],
  see: [
    { n: 'The cedar stands',
      d: 'The largest Atlas cedar forest in the world, with trees to forty metres and several hundred years old.' },
    { n: 'The Cèdre Gouraud',
      d: 'The famous eight-hundred-year-old tree, now a dead stump, with comparable living trees nearby.' },
    { n: 'The Barbary macaques',
      d: 'The main Moroccan population, habituated along the roads, which should not be fed whatever the stalls sell.' },
    { n: 'Azrou',
      d: 'The Amazigh market town below, with a Tuesday souk and a carpet cooperative.' },
    { n: 'The forest walks',
      d: 'Marked and unmarked routes through the cedars, which are the quietest way to see them.' },
    { n: 'The winter snow',
      d: 'The Middle Atlas snows reliably, and cedar in snow is a different landscape entirely.' }
  ],
  when: 'April to June and September to November. December to February for snow.',
  stay: 'Half a day, or a night at Azrou or Ifrane.',
  move: 'By car from Fes, an hour and a half, or Meknes.',
  eat: 'Azrou and Ifrane, with Middle Atlas trout and lamb.'
},

'ATM-ifrane': {
  intro: [
    'Ifrane was built by the French in 1929 as a hill station at seventeen hundred metres in the Middle Atlas cedar forest, and it looks like nowhere else in Morocco: pitched red-tiled roofs, alpine chalets, gardens with hedges and a street plan from a European spa town.',
    'That was deliberate. The protectorate administration wanted a summer retreat with a European climate and built one, and the architecture was specified to look Alpine. It has been maintained since, is unusually clean and green, and in winter it snows and the town functions as a ski base for the Michlifen slopes.',
    'The stone lion carved on a rock in the town centre is the landmark, made during the protectorate by a German prisoner of war by one account and a French soldier by another. Al Akhawayn University, an English-language institution founded in 1993, is here, which gives the town an unusual student population.'
  ],
  see: [
    { n: 'The Alpine architecture',
      d: 'Pitched red-tiled roofs and chalets built from 1929 to a European specification, unlike anywhere else in Morocco.' },
    { n: 'The stone lion',
      d: 'Carved into a rock in the town centre during the protectorate, with disputed authorship, and the town’s landmark.' },
    { n: 'Michlifen',
      d: 'A ski slope in an extinct crater twenty minutes away, with snow most winters.' },
    { n: 'The cedar forest',
      d: 'Immediately round the town, with the macaques and the Gouraud cedar twenty minutes south.' },
    { n: 'Al Akhawayn University',
      d: 'An English-language institution founded in 1993, whose campus is open and whose students fill the cafés.' },
    { n: 'Lac Dayet Aoua',
      d: 'A lake twenty minutes north with birdlife and horse riding, which fills and empties with the rainfall.' }
  ],
  when: 'April to October for the forest, December to February for snow. It is cold here in winter.',
  stay: 'A night.',
  move: 'An hour by car or grand taxi from Fes.',
  eat: 'Trout from the Middle Atlas rivers, lamb, and the Ifrane cafés.'
},

'DAD-ait-benhaddou': {
  intro: [
    'Aït Benhaddou is a ksar, a fortified village of mud-brick buildings inside a defensive wall, on a hill above the Ounila river thirty kilometres from Ouarzazate, and it was a staging post on the caravan route between the Sahara and Marrakesh.',
    'The buildings are pisé, rammed earth mixed with straw and lime, which has to be remade every few decades and which the village has largely stopped doing: most families moved to the modern settlement across the river from the 1950s, and around half a dozen households remain inside the ksar.',
    'It has been in a very large number of films, from Lawrence of Arabia and Jesus of Nazareth to Gladiator and Game of Thrones, and the agadir at the top, the communal granary, was substantially rebuilt as a set. It is UNESCO-listed, extremely photogenic and entirely given over to visitors, which should be expected.'
  ],
  see: [
    { n: 'The ksar',
      d: 'A fortified mud-brick village on a hill, UNESCO-listed, with around half a dozen households still in it.' },
    { n: 'The agadir',
      d: 'The communal granary at the summit, partly rebuilt for filming, with the Ounila valley from it.' },
    { n: 'The pisé construction',
      d: 'Rammed earth with straw and lime, which has to be remade every few decades and mostly is not.' },
    { n: 'The film history',
      d: 'Lawrence of Arabia, Gladiator, Game of Thrones and a great many others, with sets visible in the village.' },
    { n: 'The river crossing',
      d: 'Stepping stones or a bridge from the modern village, which is dry much of the year and not always.' },
    { n: 'The sunset',
      d: 'From the modern village looking at the ksar, when the pisé goes orange, which is the photograph.' }
  ],
  when: 'March to May and September to November. Early morning or sunset. Summer here exceeds forty degrees.',
  stay: 'Two hours, or a night to have it at dawn.',
  move: 'Half an hour by car from Ouarzazate, or four hours from Marrakesh over the Tichka.',
  eat: 'Restaurants in the modern village opposite, several with terraces facing the ksar.'
},

'DAD-todra-gorge': {
  intro: [
    'The Todra gorge is a limestone canyon east of the Dades where the walls close to around ten metres apart and rise three hundred metres on both sides, with a river running along the floor and a road beside it, which makes the narrowest section driveable and walkable.',
    'It is among the best rock climbing venues in Africa, with several hundred bolted routes on the walls from single pitch to three hundred metres, mostly developed from the 1970s onwards, and the climbing is the reason a number of visitors come and stay for weeks rather than hours.',
    'The narrow section is only a few hundred metres and is lined with carpet sellers and a hotel, which surprises people who expected wilderness. Walking or driving further up the gorge, past the narrows towards Tamtattouchte, gets you into the real canyon system and away from all of that.'
  ],
  see: [
    { n: 'The narrows',
      d: 'Walls ten metres apart and three hundred metres high, with the road and river between them.' },
    { n: 'The climbing',
      d: 'Several hundred bolted routes up to three hundred metres, which is among the best in Africa.' },
    { n: 'The upper gorge',
      d: 'Past the narrows towards Tamtattouchte, which is where the canyon system actually opens up and empties out.' },
    { n: 'The palm oasis',
      d: 'Below the gorge mouth at Tinghir, several kilometres long, with villages along the edge of it.' },
    { n: 'The walk to Tamtattouchte',
      d: 'Several hours up the gorge, which can be done one way with a taxi back.' },
    { n: 'The carpet sellers',
      d: 'Through the narrow section, which is what the gorge is now, and which surprises people expecting wilderness.' }
  ],
  when: 'March to May and September to November. The gorge is cool in the narrows even in summer.',
  stay: 'Half a day, or several days if you climb.',
  move: 'Fifteen minutes by taxi from Tinghir, which is on the Ouarzazate to Errachidia road.',
  eat: 'Hotels and cafés at the gorge mouth, and Tinghir for more choice.'
},

'DAD-dades-gorge': {
  intro: [
    'The Dades gorge runs north from Boumalne into the High Atlas, and what distinguishes it from the Todra is variety rather than scale: an oasis of palm and almond at the bottom, kasbah villages on the valley sides, red rock formations and then a set of hairpin switchbacks climbing out of the top.',
    'Those switchbacks, the Tissdrine bends, are the most photographed road in Morocco: a sequence of tight hairpins stacked up a cliff face, with a café at the top looking down the whole lot. The road continues over the mountains to the Aït Bougmez and the Todra, which makes a long circuit possible.',
    'Lower down, the Monkey Fingers are eroded rock pillars beside the road, and the valley holds a series of pisé kasbahs in varying states, several now small hotels. The Valley of Roses, where damask roses are grown for oil and distilled in May, branches off at El Kelaa M’Gouna below the gorge.'
  ],
  see: [
    { n: 'The Tissdrine switchbacks',
      d: 'Hairpins stacked up a cliff face with a café at the top, which is the most photographed road in Morocco.' },
    { n: 'The Monkey Fingers',
      d: 'Eroded rock pillars beside the road lower in the gorge, named for the obvious reason.' },
    { n: 'The kasbah villages',
      d: 'Pisé buildings along the valley in varying states of repair, several now small hotels.' },
    { n: 'The oasis',
      d: 'Palm, almond and walnut along the valley floor with irrigation channels and small fields.' },
    { n: 'The Atlas crossing',
      d: 'The road out of the top of the gorge over the mountains to Aït Bougmez and the Todra, which is rough and spectacular.' },
    { n: 'The Valley of Roses',
      d: 'Below the gorge at El Kelaa M’Gouna, with the rose harvest and distillation in May.' }
  ],
  when: 'March to May and September to November. May for the roses.',
  stay: 'A night in the gorge.',
  move: 'By car from Boumalne Dades, with the gorge road running thirty kilometres north.',
  eat: 'Gorge hotels and the café at the top of the switchbacks.'
},

'DAD-ouarzazate': {
  intro: [
    'Ouarzazate was a garrison town built by the French in the 1920s on the southern side of the Atlas, where the routes from the Draa, the Dades and the Sahara meet, and it is the practical base for all of them: hotels, car hire, the airport and the road junctions.',
    'It is also the centre of the Moroccan film industry. Atlas Studios and CLA Studios between them have hosted Lawrence of Arabia, The Last Temptation of Christ, Gladiator, Kingdom of Heaven, Babel and Game of Thrones, and the sets are left standing and open to visitors, which is an odd and entertaining hour.',
    'The Taourirt Kasbah on the edge of town was a Glaoui property, with a hundred or more rooms of which a few are restored and shown, and the Noor solar complex thirty kilometres north was among the largest concentrated solar plants in the world when it opened.'
  ],
  see: [
    { n: 'Atlas Studios',
      d: 'Film sets left standing from Gladiator, Kingdom of Heaven and others, open to visitors on a guided tour.' },
    { n: 'Kasbah Taourirt',
      d: 'A Glaoui property on the edge of town with a hundred or more rooms, a few restored and shown.' },
    { n: 'The Cinema Museum',
      d: 'Opposite the kasbah, in an old studio, with props and sets, which is scruffy and good value.' },
    { n: 'Noor Ouarzazate',
      d: 'The solar complex thirty kilometres north, among the largest concentrated solar plants in the world.' },
    { n: 'The road junctions',
      d: 'To the Draa and Zagora, the Dades and Todra, Aït Benhaddou and the Atlas, which is why the town exists.' },
    { n: 'Fint oasis',
      d: 'Half an hour south: a palm oasis in a bare valley with four villages, which is where the town goes.' }
  ],
  when: 'March to May and September to November. Summer exceeds forty degrees.',
  stay: 'A night as a base.',
  move: 'Four hours from Marrakesh over the Tichka, or fly to Ouarzazate.',
  eat: 'Hotel restaurants and the places on the main avenue, with tagine and the Draa dates.'
},

'DAD-skoura': {
  intro: [
    'Skoura is a palm oasis thirty kilometres east of Ouarzazate on the road to the Dades, around fifteen kilometres long, with an irrigation system of channels and wells supporting palm, olive, almond, fig and small cultivated plots under the trees.',
    'It holds a set of kasbahs in pisé, several of them eighteenth and nineteenth century, including the Kasbah Amridil, which appears on the fifty dirham note and is restored and open with the original oil press, grain mill and water system in place, which makes the economy of the oasis legible.',
    'The oasis is worked rather than ornamental: the channels are maintained, the plots are planted, and the three-layer system of palms above, fruit trees below and crops at ground level is the standard Saharan oasis arrangement. Walking through it with a local guide is the best hour on the Ouarzazate to Dades road.'
  ],
  see: [
    { n: 'Kasbah Amridil',
      d: 'On the fifty dirham note, restored and open, with the original oil press, mill and water system.' },
    { n: 'The oasis',
      d: 'Fifteen kilometres of palm with fruit trees and crops beneath, worked rather than ornamental.' },
    { n: 'The irrigation',
      d: 'Channels and wells distributing water on a rota, which is the system the whole oasis depends on.' },
    { n: 'The three-layer planting',
      d: 'Palms above, fruit trees below, crops at ground level, which is the standard Saharan oasis arrangement.' },
    { n: 'The other kasbahs',
      d: 'Several unrestored in the oasis, eighteenth and nineteenth century, which show what Amridil was.' },
    { n: 'The walk',
      d: 'Through the palms with a local guide, which is the best hour on the Ouarzazate to Dades road.' }
  ],
  when: 'March to May and September to November.',
  stay: 'Two hours, or a night in one of the kasbah guest houses.',
  move: 'Half an hour by car east of Ouarzazate on the Dades road.',
  eat: 'Guest houses in the oasis, which cook with what grows there.'
},

'DAD-valley-roses': {
  intro: [
    'The Valley of Roses runs north from El Kelaa M’Gouna towards the High Atlas, and the roses are damask roses, Rosa damascena, grown as hedges between fields rather than in plantations, with around four thousand kilometres of rose hedge in the valley by local reckoning.',
    'They are picked by hand in May, before dawn while the oil content is highest, and distilled locally into rose water and rose oil, which takes several tonnes of petals to make a litre. The crop was introduced in the twentieth century and is now the valley’s main cash income.',
    'The rose festival in El Kelaa in May, usually the second or third weekend, has processions, a rose queen, music and an enormous market, and it is a genuine local event rather than a staged one. Outside that fortnight the valley is a quiet agricultural one with kasbahs and a good trek up to the Atlas.'
  ],
  see: [
    { n: 'The harvest',
      d: 'Picked by hand before dawn in May, which is the only time to see the valley at work.' },
    { n: 'The rose festival',
      d: 'At El Kelaa M’Gouna in May, with processions, a rose queen and a very large market.' },
    { n: 'The distilleries',
      d: 'Local cooperatives turning petals into rose water and oil, several open to visit, with product sold at the door.' },
    { n: 'The rose hedges',
      d: 'Grown between fields rather than in plantations, with thousands of kilometres of them in the valley.' },
    { n: 'The valley road',
      d: 'North from El Kelaa towards Bou Thaghrar and the Atlas, with kasbahs and gorges.' },
    { n: 'The trek',
      d: 'From the valley head into the M’Goun massif, which links to the gorges and the Aït Bougmez.' }
  ],
  when: 'May for the harvest and the festival, which is the whole point. The valley is quiet otherwise.',
  stay: 'A night in festival week, otherwise half a day.',
  move: 'By car from Boumalne Dades, half an hour to El Kelaa M’Gouna.',
  eat: 'Local places in El Kelaa, with the rose-flavoured sweets that the town makes.'
},

'DAD-noor-solar': {
  intro: [
    'The Noor Ouarzazate complex is thirty kilometres north of the town and was, when its phases came online between 2016 and 2018, among the largest concentrated solar power plants in the world, covering around three thousand hectares with a capacity of five hundred and eighty megawatts.',
    'The technology is the interesting part. Rather than photovoltaic panels, the first three phases use mirrors to concentrate sunlight onto a receiver containing molten salt, which stores the heat and can keep generating for several hours after dark, which is what distinguishes it from conventional solar.',
    'Noor III has a two hundred and forty-three metre solar tower surrounded by around seven thousand mirrors, which is visible from a long way across the plain and is the most striking thing in the landscape. There is no public visitor centre, and viewing is from the public road and the surrounding hills.'
  ],
  see: [
    { n: 'The Noor III tower',
      d: 'Two hundred and forty-three metres surrounded by around seven thousand mirrors, visible across the plain.' },
    { n: 'The mirror fields',
      d: 'Parabolic troughs across three thousand hectares, which track the sun through the day.' },
    { n: 'The molten salt storage',
      d: 'Which lets the plant generate for hours after dark, and is what distinguishes it from photovoltaic solar.' },
    { n: 'The scale',
      d: 'Around three thousand hectares and five hundred and eighty megawatts, which was world-leading in 2018.' },
    { n: 'The viewpoints',
      d: 'From the public road and the hills round the site; there is no visitor centre and no access inside.' },
    { n: 'The context',
      d: 'Part of a Moroccan programme aiming at a majority of renewable generation, in a country with no oil.' }
  ],
  when: 'Year round, from outside. The tower is most striking in the hour after sunset when it still glows.',
  stay: 'An hour from the road.',
  move: 'Half an hour by car north of Ouarzazate on the Marrakesh road.',
  eat: 'Nothing on site. Ouarzazate.'
},

'DAD-tamdaght': {
  intro: [
    'Tamdaght is a kasbah five kilometres up the Ounila valley from Aït Benhaddou, and it was another Glaoui property: a large pisé complex on a terrace above the river with square towers, the tops of which now carry stork nests, and almost no visitors at all.',
    'It is largely a ruin. Parts have collapsed, the family that owns it occupies a corner and will show you round for a tip, and the rest is open and eroding, which gives a much clearer sense of how these buildings were constructed than the restored examples do: the pisé layers, the palm beam ceilings, the reed and earth floors.',
    'It was used for filming on Gladiator and Game of Thrones, like most things in this valley, and the Ounila road continuing north from it towards Telouet is one of the best drives in Morocco: unpaved in parts, through gorges, past rock-cut granaries and villages built into the cliff.'
  ],
  see: [
    { n: 'The kasbah',
      d: 'A large Glaoui pisé complex on a terrace above the river, mostly ruined, with stork nests on the towers.' },
    { n: 'The construction',
      d: 'Pisé layers, palm beam ceilings and earth floors exposed by the collapse, which the restored kasbahs hide.' },
    { n: 'The storks',
      d: 'Nesting on the tower tops, which is the detail everyone photographs.' },
    { n: 'The Ounila road',
      d: 'North towards Telouet, unpaved in parts, through gorges past rock-cut granaries and cliff villages.' },
    { n: 'The film sets',
      d: 'Remains from Gladiator and Game of Thrones in and round the kasbah.' },
    { n: 'The quiet',
      d: 'Five kilometres from Aït Benhaddou and a fraction of the visitors, which is the main reason to come.' }
  ],
  when: 'March to May and September to November.',
  stay: 'An hour, or half a day with the Ounila drive.',
  move: 'Five kilometres up the valley from Aït Benhaddou, on a road that continues to Telouet.',
  eat: 'Nothing at Tamdaght. Aït Benhaddou below.'
},

'DAD-tizi-n-tinififft': {
  intro: [
    'The Tizi n’Tinififft is a pass at one thousand six hundred and sixty metres on the road from Ouarzazate south to Agdz and the Draa valley, crossing the Jebel Sarhro foothills between the Atlas and the pre-Sahara.',
    'It is the crossing that gets you from one landscape into another. North of it is the Ouarzazate basin and the Atlas; south of it the road drops through switchbacks into the Draa valley, which is a two-hundred-kilometre palm oasis running towards the Sahara, and the view from the top is of that transition.',
    'The pass has a café, a row of mineral and fossil stalls, and a viewpoint over the Draa. Agdz below is a small town at the head of the palm oasis with a kasbah, and the road from there to Zagora runs through continuous palmeraie with kasbahs on both sides for a hundred kilometres.'
  ],
  see: [
    { n: 'The viewpoint',
      d: 'From the pass at one thousand six hundred and sixty metres, over the switchbacks and down into the Draa.' },
    { n: 'The transition',
      d: 'Atlas and basin on the north side, two-hundred-kilometre palm oasis and pre-Sahara on the south.' },
    { n: 'The switchbacks',
      d: 'The descent into the Draa valley, which is the dramatic part of the drive.' },
    { n: 'Agdz',
      d: 'At the head of the oasis below, with a kasbah and the Jebel Kissane behind it.' },
    { n: 'The mineral stalls',
      d: 'At the pass, with fossils and crystals from the Anti-Atlas, much of it genuine and cheaply bought.' },
    { n: 'The Draa road',
      d: 'South from Agdz through continuous palmeraie with kasbahs for a hundred kilometres to Zagora.' }
  ],
  when: 'March to May and September to November.',
  stay: 'Half an hour at the pass, a day for the Draa road.',
  move: 'An hour by car south of Ouarzazate on the Zagora road.',
  eat: 'The pass café, or Agdz below.'
},

'ATA-tafraoute': {
  intro: [
    'Tafraoute sits in a bowl of pink granite in the Anti-Atlas at around twelve hundred metres, surrounded by boulder fields and smooth domed hills, with an almond-growing valley below it and villages of pink and white houses built from the stone they stand among.',
    'The region is Chleuh Amazigh and has exported its men to the cities for generations: Tafraoute families run a very large share of the grocery trade in Casablanca and Paris, and the money comes back as large houses in the villages that are occupied for a few weeks a year. That pattern defines the place.',
    'The almond blossom in February, the Ammeln valley villages with their agadirs and terraces, the Aït Mansour palm gorge, the painted rocks and the rock art in the surrounding hills make this the best base in southern Morocco for a week of walking and driving, and it gets a fraction of the Atlas traffic.'
  ],
  see: [
    { n: 'The almond blossom',
      d: 'In February across the valleys, with a festival in Tafraoute, which is the region’s main annual event.' },
    { n: 'The Ammeln valley',
      d: 'Twenty-six villages on a terraced slope under the Jebel Lekst, with agadirs and a walking network.' },
    { n: 'Les Pierres Bleues',
      d: 'Boulders painted blue by the Belgian artist Jean Vérame in 1984, now faded, in the desert outside town.' },
    { n: 'Aït Mansour',
      d: 'A palm gorge south of town, green between pink granite walls, which is the best drive here.' },
    { n: 'The Napoleon’s Hat rock',
      d: 'A granite formation above the town, which is the local landmark and a short walk.' },
    { n: 'The emigration pattern',
      d: 'Tafraoute families run much of the grocery trade in Casablanca and Paris, with large houses occupied weeks a year.' }
  ],
  when: 'February for the blossom. October to April generally; the summer is very hot.',
  stay: 'Three nights.',
  move: 'Three hours by road from Agadir, or four from Tiznit via Tafraoute.',
  eat: 'Tagine and the argan oil and amlou, which is almond, argan and honey, made in the region.'
},

'ATA-ait-mansour': {
  intro: [
    'The Aït Mansour gorge runs south from Tafraoute into the Anti-Atlas, and it is the sharpest landscape contrast in southern Morocco: a continuous palm oasis a few metres wide on the gorge floor, green and irrigated, between pink granite walls several hundred metres high and completely bare.',
    'The road runs along the floor for around twenty kilometres through the palms, past small villages with pisé houses built against the rock, and the oasis is worked: dates, pomegranate, fig and vegetable plots under the palms, watered from the seasonal river and from wells.',
    'It continues to Timguilcht and then to the Tizerkine gorge and the Souk el-Had d’Issi, and the whole loop from Tafraoute takes most of a day by car. There are a handful of guest houses in the gorge, which is the way to see it properly, and almost no other visitors.'
  ],
  see: [
    { n: 'The palm gorge',
      d: 'Twenty kilometres of oasis a few metres wide between bare pink granite walls several hundred metres high.' },
    { n: 'The villages',
      d: 'Pisé houses built against the rock along the gorge floor, with plots under the palms.' },
    { n: 'The Tizerkine gorge',
      d: 'Continuing south, narrower, with a rougher road and even fewer visitors.' },
    { n: 'The oasis crops',
      d: 'Dates, pomegranate, fig and vegetable plots under the palms, watered from wells and the seasonal river.' },
    { n: 'The loop drive',
      d: 'Tafraoute to Aït Mansour, Timguilcht and back, which takes most of a day.' },
    { n: 'The guest houses',
      d: 'A handful in the gorge, which is the way to see it rather than driving through.' }
  ],
  when: 'October to April. The gorge is very hot in summer.',
  stay: 'A full day, or a night in the gorge.',
  move: 'By car from Tafraoute, with the first section paved and the rest variable.',
  eat: 'Guest houses in the gorge, which cook with the oasis produce.'
},

'ATA-legzira': {
  intro: [
    'Legzira is a beach on the Atlantic south of Sidi Ifni with red sandstone cliffs behind it, and it was known for two natural rock arches standing in the sand, which were among the most photographed features on the Moroccan coast.',
    'In August 2016 the larger arch collapsed. The second remains and is still substantial, and the cliffs continue to erode, which is the honest position: the beach is spectacular and the thing it was most famous for is gone. Photographs online still show both arches, which causes some confusion on arrival.',
    'What is there is a long red beach with heavy Atlantic surf, a line of basic guest houses and fish restaurants at the northern end, and a walk south along the shore at low tide under the cliffs. Sunset is when the sandstone is at its most intense and when everyone comes.'
  ],
  see: [
    { n: 'The remaining arch',
      d: 'Substantial and still standing, at the northern end of the beach, reached on the sand at low tide.' },
    { n: 'The collapsed arch',
      d: 'Fell in August 2016. Photographs still circulating show both, which surprises arrivals.' },
    { n: 'The red cliffs',
      d: 'Sandstone the length of the beach, at their most intense in the last hour of light.' },
    { n: 'The low tide walk',
      d: 'South under the cliffs when the water allows, which is where the beach empties out.' },
    { n: 'The guest houses',
      d: 'Basic, at the northern end, which are the way to be there at dawn and dusk.' },
    { n: 'The surf',
      d: 'Heavy Atlantic swell with strong currents and no lifeguards, which limits the swimming.' }
  ],
  when: 'October to April. Sunset for the cliff colour. Check tide times for the arch.',
  stay: 'A night.',
  move: 'Ten kilometres north of Sidi Ifni by taxi or car.',
  eat: 'The fish restaurants on the beach, which grill whatever came in.'
},

'ATA-painted-rocks': {
  intro: [
    'Les Pierres Bleues are a field of granite boulders in the desert outside Tafraoute that the Belgian artist Jean Vérame painted blue, with some in pink and purple, in 1984, using around eighteen tonnes of paint applied with the help of local firefighters.',
    'It was intended as a land art work on a landscape scale, and it caused argument at the time and since: whether it is an intervention or a defacement, and whether a European artist painting an Amazigh landscape is a different question from the same act elsewhere. Both views are reasonable.',
    'Forty years on the paint has faded badly and is patchy, which some find more interesting than the original and some find simply shabby, and the site is periodically repainted by volunteers. It is a thirty-minute drive from Tafraoute on a rough track and makes a good hour at the end of the afternoon.'
  ],
  see: [
    { n: 'The painted boulders',
      d: 'Granite in blue, pink and purple, painted by Jean Vérame in 1984 with around eighteen tonnes of paint.' },
    { n: 'The fading',
      d: 'Forty years of weather, with the paint patchy and the granite showing through, which divides opinion.' },
    { n: 'The boulder field',
      d: 'The landscape itself, smooth pink granite domes and blocks, which is remarkable with or without the paint.' },
    { n: 'The argument',
      d: 'Whether this is land art or defacement, and who gets to make that decision, which is worth thinking about on site.' },
    { n: 'The track',
      d: 'Half an hour from Tafraoute on rough unsurfaced road, which needs a sturdy vehicle or a guide.' },
    { n: 'The light',
      d: 'Late afternoon, when the granite and what remains of the paint are both at their best.' }
  ],
  when: 'October to April. Late afternoon.',
  stay: 'An hour.',
  move: 'Half an hour from Tafraoute on a rough track, with local drivers running the trip.',
  eat: 'Nothing on site. Tafraoute.'
},

'ATA-sidi-ifni': {
  intro: [
    'Sidi Ifni was a Spanish enclave until 1969, held separately from the rest of the protectorate and retained for eleven years after Moroccan independence, and the town the Spanish built there in the 1930s is art deco: white, curved, with porthole windows, flat roofs and a layout that is entirely of its period.',
    'It sits on a cliff above a long Atlantic beach, reached by steps, and the cliff-top architecture includes a former Spanish consulate, a church now a courthouse, an aerodrome with a deco control building and a cable car that once carried goods from the beach up to the town and is now a ruin.',
    'A good deal of it is decaying, which is part of the appeal and part of the problem, and the town has a reputation for mist, which comes off the cold Canary current and sits on the cliff for much of the year. It is also the base for Legzira ten kilometres north and for a stretch of empty coast.'
  ],
  see: [
    { n: 'The Spanish deco architecture',
      d: 'White curved buildings with porthole windows from the 1930s, which is unlike anywhere else in Morocco.' },
    { n: 'The Place Hassan II',
      d: 'The old Plaza de España, with the former consulate and church round it, which is the centre of the deco town.' },
    { n: 'The beach',
      d: 'Long Atlantic sand below the cliff, reached by steps, with heavy surf and almost nobody on it.' },
    { n: 'The cable car ruin',
      d: 'Which carried goods from the beach up to the town, now a derelict structure on the cliff.' },
    { n: 'The mist',
      d: 'Off the cold Canary current, sitting on the cliff for much of the year, which defines the town’s atmosphere.' },
    { n: 'Legzira',
      d: 'Ten kilometres north, with the red cliffs and the remaining rock arch.' }
  ],
  when: 'October to April. The mist is heaviest in summer, which is also when the town is busiest.',
  stay: 'Two nights.',
  move: 'An hour and a half by bus or car from Tiznit, three from Agadir.',
  eat: 'Fish and seafood, which is excellent and cheap here, in the town and on the beach.'
},

'ATA-amtoudi': {
  intro: [
    'Amtoudi is a village in a gorge in the western Anti-Atlas with two agadirs above it: fortified communal granaries built into the cliff, where the villages of the region stored grain, dates, oil and documents in individual locked cells, with a guardian living on site.',
    'The Agadir Id Aissa is the better preserved and is reached by a forty-minute climb or by mule, and the guardian will open the cells, which still hold grain jars, hand mills and the carved wooden locks that each family had its own key for. It is an eleventh-century system and it functioned into living memory.',
    'The gorge below has a palm oasis and a walk upstream to pools and a waterfall, and the whole place is around two hours from anywhere, which keeps the visitor numbers to a handful a day. It is the best surviving agadir in Morocco and almost nobody goes.'
  ],
  see: [
    { n: 'Agadir Id Aissa',
      d: 'A fortified communal granary in the cliff, reached in forty minutes on foot or by mule, with a guardian.' },
    { n: 'The storage cells',
      d: 'Individual locked compartments with grain jars, hand mills and the carved wooden locks each family kept a key to.' },
    { n: 'The second agadir',
      d: 'Agadir Aguellouy, further up and less restored, which almost nobody climbs to.' },
    { n: 'The gorge walk',
      d: 'Upstream through the palms to pools and a waterfall, which takes an hour or two.' },
    { n: 'The system',
      d: 'Communal grain storage with a guardian, dating from around the eleventh century and used into living memory.' },
    { n: 'The remoteness',
      d: 'Two hours from anywhere, with a handful of visitors a day, which is why it survives as it does.' }
  ],
  when: 'October to April. The climb is hot and exposed in summer.',
  stay: 'Half a day, or a night in the village guest houses.',
  move: 'Two hours by car from Tiznit or Guelmim, with the last stretch on rough road.',
  eat: 'Village guest houses, which cook tagine and bread in the ground.'
},

'ATA-tiznit': {
  intro: [
    'Tiznit was founded in 1882 by Sultan Moulay Hassan I as a garrison to assert authority over the Souss and the Anti-Atlas, which is unusual: most Moroccan towns are older and grew, and this one was built at once to a plan with a five-kilometre pisé wall round it that still stands.',
    'It is the silver town of Morocco. The Souk des Bijoutiers in the medina holds around three hundred workshops and stalls making and selling Amazigh silver: fibulae, the heavy pectoral necklaces, bracelets, the khamsa hand and Tuareg crosses, in a trade that moved here from the Jewish silversmiths who worked the region before 1948.',
    'The medina also has the Source Bleue, a spring at the centre of the town with a legend about a repentant courtesan attached, and a Thursday souk that draws the whole Souss. It is an hour and a half from Agadir and is the gateway to Tafraoute, Sidi Ifni and the Anti-Atlas.'
  ],
  see: [
    { n: 'The silver souk',
      d: 'Around three hundred workshops and stalls making Amazigh silver, which is the best place in Morocco to buy it.' },
    { n: 'The fibulae and pectorals',
      d: 'The heavy Amazigh forms, made and sold here, which are quite different from urban Moroccan jewellery.' },
    { n: 'The walls',
      d: 'Five kilometres of pisé from 1882, with gates, walkable along the outside.' },
    { n: 'La Source Bleue',
      d: 'A spring at the centre of the medina with a legend about a repentant courtesan attached to it.' },
    { n: 'The Thursday souk',
      d: 'Which draws the whole Souss, with livestock, produce and craft.' },
    { n: 'The Jewish silver tradition',
      d: 'Which the current trade descends from, and which the older dealers will discuss.' }
  ],
  when: 'October to April. Thursday for the souk.',
  stay: 'A night.',
  move: 'An hour and a half by bus or car from Agadir.',
  eat: 'Medina places, with Souss tagines and the argan oil and amlou.'
},

'ATA-tata': {
  intro: [
    'Tata is an oasis town on the southern side of the Anti-Atlas, on the edge of the Sahara, with a palmeraie of several thousand hectares, a pisé old quarter and a position that put it on the caravan route from the Draa to the Souss.',
    'The oases round it, Akka, Tissint and Foum Zguid, are the attraction: each a strip of palm along a seasonal river with ksour, fortified villages, in pisé, and rock art in the hills behind. The Akka engravings are among the better accessible prehistoric sites in Morocco, with giraffe, elephant and rhinoceros from a wetter period.',
    'This is also where the Sahara starts in earnest. The road east from Foum Zguid to Zagora crosses open desert and the Iriqui dry lake bed, and the road west towards Guelmim runs through hammada, stone desert, with almost nothing on it. It is a long way from anywhere and visited by very few people.'
  ],
  see: [
    { n: 'The Akka rock art',
      d: 'Engravings of giraffe, elephant and rhinoceros from a wetter Saharan period, in the hills behind the oasis.' },
    { n: 'The oases',
      d: 'Akka, Tissint and Foum Zguid, each a palm strip along a seasonal river with pisé ksour.' },
    { n: 'The Tata palmeraie',
      d: 'Several thousand hectares with date varieties and plots under the palms, irrigated from the river and wells.' },
    { n: 'The ksour',
      d: 'Fortified pisé villages along the oases, several abandoned and eroding, which show the construction clearly.' },
    { n: 'The desert roads',
      d: 'East to Zagora across the Iriqui dry lake, and west through stone hammada, with almost nothing on either.' },
    { n: 'Tissint',
      d: 'A palm gorge with a waterfall and pools when the river runs, which is a long detour and worth it.' }
  ],
  when: 'November to March. Summer here is extreme even by Moroccan standards.',
  stay: 'Two nights.',
  move: 'Four hours by road from Agadir or Ouarzazate. A vehicle is necessary.',
  eat: 'Tata and the oasis villages, with dates and simple tagines.'
},

'SAH-erg-chebbi': {
  intro: [
    'Erg Chebbi is a dune field around twenty-two kilometres long and five wide near Merzouga, with the highest dunes reaching a hundred and fifty metres, and it is the most accessible large erg in Morocco: tarmac reaches the edge of it and camps sit in the first few kilometres.',
    'It is not the Sahara proper. The great sand seas are further south and east; Chebbi is an isolated erg on the pre-Saharan plain, which means it is surrounded by stone desert and settlements rather than more sand, and from the top of a dune you can see the road. That does not make the dunes less remarkable.',
    'The standard visit is a camel ride of an hour or two from the edge to a camp, a night under canvas with Gnaoua drumming, and a dawn walk up a dune. The camps range from basic tents to installations with plumbing and air conditioning, and the quality varies more than the price suggests.'
  ],
  see: [
    { n: 'The dunes',
      d: 'Up to a hundred and fifty metres over twenty-two kilometres, which is the largest accessible erg in Morocco.' },
    { n: 'Sunrise from a dune',
      d: 'The reason for the overnight, walked up from the camp in the dark, which is worth the early start.' },
    { n: 'The camel ride',
      d: 'An hour or two from the edge to the camps, which is uncomfortable and is part of the experience.' },
    { n: 'The camps',
      d: 'From basic canvas to plumbed and air-conditioned, with quality varying more than price indicates.' },
    { n: 'The Gnaoua music',
      d: 'Drumming at the camps by musicians from Khamlia, descendants of enslaved West Africans, which is genuine.' },
    { n: 'The context',
      d: 'An isolated erg on the pre-Saharan plain, not the great sand seas, which is worth knowing beforehand.' }
  ],
  when: 'October to April. Summer temperatures exceed fifty degrees and most camps close.',
  stay: 'A night in the dunes.',
  move: 'Eight to ten hours by road from Marrakesh, or fly to Errachidia and drive two hours.',
  eat: 'Camp dinners, usually tagine cooked on site, and bread baked in the sand.'
},

'SAH-erg-chigaga': {
  intro: [
    'Erg Chigaga is around sixty kilometres beyond M’Hamid at the end of the Draa valley, and it is the larger and emptier of the two Moroccan ergs: dunes up to three hundred metres over a field forty kilometres long, reached only by four-wheel drive across fifty kilometres of track.',
    'That access is the difference. Chebbi has a tarmac road to its edge; Chigaga takes two hours of off-road driving from M’Hamid, which keeps the numbers down and means that camps are genuinely isolated with no road, no lights and no settlement visible in any direction.',
    'The route out crosses hammada, stone desert, the Oued Draa bed and the Lake Iriqui basin, which is a dry salt pan that fills in exceptional years, and the drive is half the point. Camps in the erg range from basic to luxurious and all of them are a long way from help, which is worth factoring in.'
  ],
  see: [
    { n: 'The dunes',
      d: 'Up to three hundred metres over a forty-kilometre field, which is the largest erg in Morocco.' },
    { n: 'The isolation',
      d: 'No road, no lights and no settlement visible in any direction, which Chebbi cannot offer.' },
    { n: 'The drive out',
      d: 'Two hours of four-wheel drive across hammada, the Draa bed and the Iriqui basin, which is half the experience.' },
    { n: 'Lake Iriqui',
      d: 'A dry salt pan on the route that fills in exceptional years and otherwise is a white plain.' },
    { n: 'The night sky',
      d: 'With no light source within fifty kilometres, which is as dark as skies get in Morocco.' },
    { n: 'The sandboarding',
      d: 'On the high dunes, offered at most camps, which works better than it sounds.' }
  ],
  when: 'October to April. Summer is dangerous here and the camps close.',
  stay: 'Two nights to justify the journey.',
  move: 'Two hours by four-wheel drive from M’Hamid, which is eight hours from Marrakesh. Camps arrange transfers.',
  eat: 'Camp meals, supplied from M’Hamid, with nothing available in between.'
},

'SAH-draa-valley': {
  intro: [
    'The Draa is Morocco’s longest river and for two hundred kilometres between Agdz and M’Hamid its valley is a continuous palm oasis, several hundred metres to a few kilometres wide, with around three hundred ksour, fortified pisé villages, along it.',
    'It was the main caravan route from the Sahara to Marrakesh, and the ksour exist because the trade needed defending: each is a walled village with towers, a communal granary and a single gate, built from the earth of the valley floor. A good number are abandoned and eroding and a good number are still lived in.',
    'The road from Agdz to Zagora and on to M’Hamid is one of the great drives in Morocco, with the palmeraie on both sides, the Jebel Sarhro to the north and the bare hills of the Anti-Atlas to the south, and the landscape becoming progressively more desert as you go. The river itself rarely reaches the sea.'
  ],
  see: [
    { n: 'The ksour',
      d: 'Around three hundred fortified pisé villages along the valley, some lived in and some eroding away.' },
    { n: 'The palmeraie',
      d: 'Two hundred kilometres of continuous palm oasis with plots and irrigation channels beneath.' },
    { n: 'Tamnougalt',
      d: 'Near Agdz, a large ksar with a restored kasbah and a guided visit, which is the best single one.' },
    { n: 'The Agdz to Zagora road',
      d: 'Among the best drives in Morocco, with palms on both sides and the desert increasing southward.' },
    { n: 'The date harvest',
      d: 'October, with the Draa varieties sold at Rissani and Zagora, which is a serious regional economy.' },
    { n: 'The river',
      d: 'Morocco’s longest, which now rarely reaches the Atlantic because of dams and extraction.' }
  ],
  when: 'October to April. October for the dates.',
  stay: 'Two nights along the valley.',
  move: 'By car from Ouarzazate south over the Tizi n’Tinififft to Agdz, then the valley road.',
  eat: 'Ksar guest houses along the valley, with dates, tagine and bread baked in earth ovens.'
},

'SAH-merzouga': {
  intro: [
    'Merzouga is a village at the edge of Erg Chebbi that exists almost entirely to serve the dunes: around a hundred guest houses and camp operators, a few shops, and a position two kilometres from the first sand.',
    'It was a small settlement until the 1990s and the growth since has been fast and largely unplanned, which shows. What it does provide is a base from which to reach the erg without driving into it, and a set of other things in the surrounding desert that most visitors never look at.',
    'Those include Dayet Srji, a seasonal lake west of the village that fills with snowmelt and holds flamingos and desert birds when it has water; Khamlia, a Gnaoua village four kilometres south; and the Erg Chebbi fossil beds and the old lead mines at Mifis, which can be reached by four-wheel drive.'
  ],
  see: [
    { n: 'The erg access',
      d: 'Two kilometres to the first dunes, with camel and four-wheel drive operators from the village.' },
    { n: 'Dayet Srji',
      d: 'A seasonal lake west of the village with flamingos and desert birds when it has water, which is not always.' },
    { n: 'Khamlia',
      d: 'A Gnaoua village four kilometres south, whose musicians are descendants of enslaved West Africans.' },
    { n: 'The fossil beds',
      d: 'Devonian marine fossils in the hammada round the erg, with trilobites and ammonites, sold and collected locally.' },
    { n: 'Mifis',
      d: 'Abandoned lead mines in the desert, reached by four-wheel drive, with a small mining community still there.' },
    { n: 'The birding',
      d: 'Desert sparrow, Egyptian nightjar and sandgrouse round the village, which brings birders specifically.' }
  ],
  when: 'October to April. The village largely closes in July and August.',
  stay: 'Two nights, one of them in the dunes.',
  move: 'Eight to ten hours by road from Marrakesh or Fes, or fly to Errachidia and drive two hours.',
  eat: 'Guest houses, with madfouna, the stuffed bread called Berber pizza, and tagine.'
},

'SAH-mhamid': {
  intro: [
    'M’Hamid el Ghizlane is where the tarmac ends: the last village in the Draa valley, around ninety kilometres from the Algerian border, and the point from which Erg Chigaga is reached across fifty kilometres of desert track.',
    'It has an old ksar, a palm oasis and a reputation that is built on being the end of the road. The Sahara begins immediately south of it and there is nothing between here and the border but hammada and the occasional nomad camp, which is unlike the Merzouga situation where there is a village beyond every dune.',
    'The Taragalte festival, held in the dunes outside the village in late autumn, is a Saharan music gathering that grew out of the old caravan moussem and brings Gnaoua, Tuareg and Amazigh musicians together, which is the best time to be here and sells out its limited accommodation.'
  ],
  see: [
    { n: 'The end of the road',
      d: 'The last tarmac in the Draa valley, ninety kilometres from Algeria, with hammada beyond.' },
    { n: 'Erg Chigaga access',
      d: 'Fifty kilometres of desert track west, which is the only way to the big dunes and takes two hours.' },
    { n: 'The old ksar',
      d: 'M’Hamid el Bahlil, the original village across the river, partly abandoned and eroding.' },
    { n: 'The Taragalte festival',
      d: 'In the dunes in late autumn, with Gnaoua, Tuareg and Amazigh musicians, grown out of the caravan moussem.' },
    { n: 'Erg Lihoudi',
      d: 'A small dune field fifteen minutes from the village, which is the easy option if Chigaga is too far.' },
    { n: 'The Monday souk',
      d: 'Which brings in nomads from the desert and is the most genuinely Saharan market in Morocco.' }
  ],
  when: 'October to April. Late autumn for the festival. Summer is extreme.',
  stay: 'A night, plus two in Chigaga.',
  move: 'Eight hours by road from Marrakesh via Ouarzazate, Agdz and Zagora.',
  eat: 'Village guest houses, with dates, tagine and bread baked in sand.'
},

'SAH-rissani': {
  intro: [
    'Rissani is built beside the ruins of Sijilmassa, which from the eighth to the fourteenth century was one of the great cities of the Sahara: the northern terminus of the gold caravans from West Africa, minting its own currency, and rich enough that its destruction is still argued over.',
    'What is left of Sijilmassa is a scatter of pisé walls and mounds on the edge of the modern town, under excavation, which is disappointing against the history and worth seeing precisely because of that gap. The Alaouite dynasty, which still rules Morocco, came from here, and the mausoleum of Moulay Ali Cherif is in the town.',
    'The Sunday, Tuesday and Thursday souk is the real attraction: the largest in the Tafilalt, with dates in a dedicated hall, livestock including a donkey park where animals are left while owners shop, and fossils, which the surrounding hammada produces in enormous quantity and which are traded here wholesale.'
  ],
  see: [
    { n: 'The souk',
      d: 'Sunday, Tuesday and Thursday, the largest in the Tafilalt, with a date hall and a donkey park.' },
    { n: 'The date market',
      d: 'Dedicated to it, with the Tafilalt varieties graded and sold by the sack, at the October harvest especially.' },
    { n: 'Sijilmassa',
      d: 'A scatter of walls and mounds on the town edge, all that remains of a great Saharan caravan city.' },
    { n: 'The fossil trade',
      d: 'Wholesale trilobites, ammonites and orthoceras from the surrounding hammada, with workshops cutting them.' },
    { n: 'Moulay Ali Cherif',
      d: 'The mausoleum of the Alaouite ancestor, which is why Rissani matters to the Moroccan monarchy.' },
    { n: 'The ksour circuit',
      d: 'A loop road round the Tafilalt oasis past a dozen fortified villages, several of them substantial.' }
  ],
  when: 'October to April. Souk days are Sunday, Tuesday and Thursday mornings.',
  stay: 'Half a day.',
  move: 'Forty minutes by car north of Merzouga, or by bus from Errachidia.',
  eat: 'The souk food stalls, with madfouna, which Rissani claims to have invented.'
},

'SAH-tinghir': {
  intro: [
    'Tinghir sits at the mouth of the Todra gorge with a palm oasis running thirty kilometres down the valley below it, around five kilometres wide at its broadest, which makes it one of the larger oases in southern Morocco and the reason the town is where it is.',
    'The oasis is worked in the standard three-layer system, with date palms above, fig, pomegranate and olive below, and alfalfa and vegetables at ground level, irrigated from the Todra river through channels on a village rota. Walking down through it, which takes a couple of hours, is the best thing to do here.',
    'The town had a substantial Jewish population until the 1950s and 1960s, with a mellah in the old quarter and a cemetery, and the kasbah of the Glaoui above the town is a ruin with a view over the whole palmeraie. The Todra gorge is fifteen kilometres up the valley.'
  ],
  see: [
    { n: 'The palmeraie',
      d: 'Thirty kilometres down the valley, worked in three layers, with channels and village water rotas.' },
    { n: 'The oasis walk',
      d: 'Two hours down through the palms between plots, which is the best thing in Tinghir.' },
    { n: 'The Glaoui kasbah',
      d: 'A ruin above the town with a view over the whole oasis and the gorge mouth.' },
    { n: 'The mellah',
      d: 'The Jewish quarter in the old town, with a cemetery, from a community that left in the 1950s and 1960s.' },
    { n: 'Todra gorge',
      d: 'Fifteen kilometres up the valley, which is why most visitors are in Tinghir at all.' },
    { n: 'The Monday souk',
      d: 'Which brings in the valley and the surrounding Amazigh villages.' }
  ],
  when: 'March to May and September to November.',
  stay: 'A night.',
  move: 'On the Ouarzazate to Errachidia road, with buses and grand taxis from both.',
  eat: 'Town restaurants and the gorge hotels, with dates from the oasis.'
},

'SAH-figuig': {
  intro: [
    'Figuig is an oasis of around two hundred thousand palms in the far east of Morocco, in a basin surrounded by hills, on the Algerian border, and it has been cut off since that border closed in 1994, which has left it in a state of suspended isolation.',
    'The oasis is seven ksour, fortified villages, round a palmeraie fed by springs through a khettara system of underground channels and a water-sharing arrangement measured in time rather than volume, which has been running for centuries and is still administered village by village.',
    'It is one of the most intact traditional oasis systems in Morocco and one of the least visited places in the country: eight hours by road from Fes with nothing in between, no tourist infrastructure to speak of and a position that means almost nobody passes through. The border runs through part of the palmeraie.'
  ],
  see: [
    { n: 'The seven ksour',
      d: 'Fortified villages round the palmeraie, with covered lanes, towers and water channels running through them.' },
    { n: 'The khettara',
      d: 'Underground channels from the springs with a water-sharing system measured in time, administered by village.' },
    { n: 'The palmeraie',
      d: 'Around two hundred thousand palms in a basin, with date varieties and plots beneath.' },
    { n: 'Zenaga',
      d: 'The largest ksar, with a mosque and a covered lane system that is almost fully roofed.' },
    { n: 'The border',
      d: 'Closed since 1994 and running through part of the oasis, which has left the town in suspended isolation.' },
    { n: 'The viewpoints',
      d: 'On the hills round the basin, from which the whole oasis and its ksour read as one system.' }
  ],
  when: 'October to April. Summer here is extreme and the town is remote from any help.',
  stay: 'Two nights.',
  move: 'Eight hours by road from Fes, or fly to Oujda and drive four. There is very little infrastructure.',
  eat: 'A handful of places in the town and the guest houses, with Figuig dates, which are notable.'
},

'SAH-khamlia': {
  intro: [
    'Khamlia is a village of a few hundred people four kilometres south of Merzouga, and its population are Gnaoua: descendants of West Africans brought across the Sahara as slaves, who settled in the Tafilalt and retained a musical and spiritual tradition that is distinct from anything else in Morocco.',
    'The music is played on qraqeb, large iron castanets, with drums and the three-stringed guembri, and it is trance music with a ritual function: the lila ceremonies it belongs to are healing rites that run through the night and are not performances. What visitors see is a shortened version played for them.',
    'That arrangement is open and the village makes a living from it. Two or three houses in Khamlia host groups for an hour of music and tea, the money goes to the village association, and the musicians will explain the history if asked, which is worth asking about.'
  ],
  see: [
    { n: 'The Gnaoua music',
      d: 'Qraqeb, drums and guembri, played in a shortened form for visitors, with the ritual version kept separate.' },
    { n: 'The history',
      d: 'Descendants of West Africans brought across the Sahara as slaves, which the musicians will discuss if asked.' },
    { n: 'The village',
      d: 'A few hundred people in pisé houses at the edge of the erg, which takes twenty minutes to walk.' },
    { n: 'The instruments',
      d: 'Iron qraqeb and the three-stringed guembri, which are made locally and are sold in the village.' },
    { n: 'The village association',
      d: 'Which receives the money from the music sessions, and which has built a school and a clinic with it.' },
    { n: 'The Merzouga contrast',
      d: 'Four kilometres from the dune camps and an entirely different kind of visit.' }
  ],
  when: 'October to April. Afternoons, which is when the sessions run.',
  stay: 'An hour and a half.',
  move: 'Four kilometres south of Merzouga by taxi or on a dune tour.',
  eat: 'Tea and sometimes food at the music houses. Merzouga otherwise.'
},

'SAH-zagora': {
  intro: [
    'Zagora is a town in the middle of the Draa valley with a palm oasis round it, and it is famous chiefly for a road sign reading Timbuktu fifty-two days, which marked the caravan journey across the Sahara and which has been replaced several times as tourists keep taking it.',
    'It is the administrative centre of the valley and the point at which most Sahara tours from Marrakesh stop, with the small Erg Lihoudi and Tinfou dunes nearby standing in for the real ergs further south. Anyone wanting large dunes should continue to M’Hamid and Chigaga.',
    'What it does have is the Jebel Zagora above the town, with an Almoravid fort on top and a view over the whole oasis, the ksar of Amezrou with a Jewish silversmiths’ quarter, and a Wednesday and Sunday souk that brings in the valley. The date harvest in October is the town’s main event.'
  ],
  see: [
    { n: 'Jebel Zagora',
      d: 'Above the town, with an Almoravid fort on top and the whole Draa oasis below, reached by track or on foot.' },
    { n: 'The Timbuktu sign',
      d: 'Fifty-two days by camel, which marked the caravan route and has been replaced repeatedly.' },
    { n: 'Amezrou',
      d: 'A ksar across the river with a Jewish silversmiths’ quarter, where the craft is still practised.' },
    { n: 'The date harvest',
      d: 'October, with the Draa varieties graded and sold, which is the town’s economic event of the year.' },
    { n: 'Tinfou and Erg Lihoudi',
      d: 'Small dune fields near the town, which the Marrakesh tours use and which are not the real ergs.' },
    { n: 'The Wednesday and Sunday souk',
      d: 'Which brings in the valley, with dates, livestock and produce.' }
  ],
  when: 'October to April. October for the dates.',
  stay: 'A night.',
  move: 'Seven hours by road from Marrakesh, or two and a half from Ouarzazate.',
  eat: 'Town restaurants and the kasbah guest houses, with dates and Draa tagines.'
},

'ATM-aguelmame-sidi-ali': {
  intro: [
    'Aguelmame Sidi Ali is a lake at around two thousand and eighty metres on the high plateau of the Middle Atlas south of Azrou, formed in a karst depression with no outlet, and it is among the largest natural lakes in Morocco at around three square kilometres.',
    'The setting is bare high plateau rather than forest: grazing land with nomad tents in summer, Amazigh shepherds with sheep and goats, and no trees at all round the water, which makes it feel considerably higher and more remote than it is. The lake is deep blue and completely still on a calm day.',
    'It is a Ramsar wetland with wintering wildfowl and a few endemic fish, and the Berber tribes of the Beni Mguild graze the plateau round it on a seasonal transhumance that still operates. The road from Azrou crosses the plateau past Aguelmame Azigza, a second and smaller lake in woodland.'
  ],
  see: [
    { n: 'The lake',
      d: 'Three square kilometres at two thousand and eighty metres in a karst basin with no outlet.' },
    { n: 'The plateau',
      d: 'Bare high grazing with nomad tents in summer and no trees, which makes the setting feel far more remote.' },
    { n: 'The transhumance',
      d: 'Beni Mguild shepherds moving flocks seasonally across the plateau, which still operates.' },
    { n: 'The wintering wildfowl',
      d: 'Which makes this a Ramsar site, with ducks and waders on the water in the colder months.' },
    { n: 'Aguelmame Azigza',
      d: 'A second lake in woodland on the road from Khenifra, smaller and wooded, which is a good pairing.' },
    { n: 'The drive',
      d: 'From Azrou across the plateau, which is empty, high and unlike the rest of Morocco.' }
  ],
  when: 'May to October. The plateau is snowbound and the roads are difficult in winter.',
  stay: 'Half a day.',
  move: 'An hour and a half by car from Azrou on the plateau road.',
  eat: 'Nothing at the lake. Carry food; Azrou or Khenifra otherwise.'
},

'ATM-ouzoud-middle': {
  intro: [
    'Bin el Ouidane is a reservoir of around thirty-eight square kilometres in the Middle Atlas near Azilal, created in 1953 behind a dam of a hundred and thirty-three metres, which was among the largest in Africa at the time and which supplies irrigation to the Tadla plain and power to much of central Morocco.',
    'The lake sits in red rock hills with a turquoise colour from the mineral content, and it has become a weekend destination for Casablanca and Beni Mellal: a few hotels, watersports, fishing for pike and carp, and a position that makes it the base for the Cathedral rock climbing crag and the Aït Bougmez road.',
    'The Ouzoud falls are an hour away and the two are usually combined, which gives a day of water in a region that otherwise does not have much. The Ahansal valley north-east of the lake has the Cathedral and Taghia gorges, which are among the most serious climbing venues in North Africa.'
  ],
  see: [
    { n: 'The reservoir',
      d: 'Thirty-eight square kilometres of turquoise water in red hills, behind a hundred and thirty-three metre dam.' },
    { n: 'The dam',
      d: 'From 1953, among the largest in Africa when built, supplying irrigation and power to central Morocco.' },
    { n: 'Ouzoud falls',
      d: 'An hour away, the highest in Morocco, which is the standard pairing with the lake.' },
    { n: 'The Cathedral crag',
      d: 'A limestone wall near the lake with bolted routes, which is among the better climbing venues in Morocco.' },
    { n: 'Taghia',
      d: 'In the Ahansal valley beyond, with multi-pitch routes up to seven hundred metres and a village of guides.' },
    { n: 'The watersports',
      d: 'Boats, kayaks and fishing on the lake, which is what the weekend visitors come for.' }
  ],
  when: 'April to October. The lake level varies considerably with the rainfall.',
  stay: 'A night.',
  move: 'By car from Beni Mellal or Azilal, under an hour from each.',
  eat: 'Lake hotels and the restaurants on the shore, with fish from the reservoir.'
},

'ATM-sources-oum-rbia': {
  intro: [
    'The Sources de l’Oum er-Rbia are around forty springs emerging from the base of a limestone cliff in the Middle Atlas near Khenifra, and together they form the head of the Oum er-Rbia, which at six hundred kilometres is Morocco’s second longest river and the one that irrigates the central plains.',
    'Most of the springs are fresh and one is salt, which comes out of the same cliff a few metres from the others, and the local explanation involves a legend while the geological one involves a different aquifer. The water emerges in quantity and immediately forms a river.',
    'A path and a set of footbridges run up the gorge from the car park past cafés built on platforms over the water, which serve tea and tagine with the river going underneath, and the walk takes about forty minutes to the highest springs. It is extremely busy with Moroccan visitors at weekends.'
  ],
  see: [
    { n: 'The springs',
      d: 'Around forty emerging from the base of a limestone cliff, forming a river immediately.' },
    { n: 'The salt spring',
      d: 'One among the forty, coming out of the same cliff a few metres from the fresh ones.' },
    { n: 'The footbridge walk',
      d: 'Up the gorge past the springs on bridges and paths, about forty minutes to the highest.' },
    { n: 'The platform cafés',
      d: 'Built over the water serving tea and tagine, which is how Moroccan visitors use the place.' },
    { n: 'The waterfalls',
      d: 'Where the springs drop into the gorge, which in spring are substantial.' },
    { n: 'The weekends',
      d: 'Extremely busy with Moroccan families. A weekday morning is a completely different experience.' }
  ],
  when: 'April to June for the volume. Weekdays to avoid the crowds.',
  stay: 'Two hours.',
  move: 'By car from Khenifra, forty-five minutes, on the road towards Aguelmame Azigza.',
  eat: 'The platform cafés over the water, which do tagine cooked to order.'
},

'ATM-khenifra': {
  intro: [
    'Khenifra is a town on the Oum er-Rbia in the Middle Atlas, built in red ochre, which gives it the local name of the red town, and it was the centre of Zaian resistance to the French: the battle of El Herri in November 1914 was among the worst French defeats in Morocco, with over six hundred killed.',
    'That resistance under Mouha ou Hammou Zayani held the Middle Atlas for years and is commemorated in the town. Ajdir nearby is of a different significance: in October 2001 Mohammed VI announced the creation of the Royal Institute of Amazigh Culture there, which began the official recognition of Tamazight.',
    'The town itself is a working provincial centre rather than a destination, and what brings visitors is the position: the Oum er-Rbia springs are forty-five minutes away, the cedar forest and Azrou an hour, the Aguelmame lakes on the plateau above, and the river itself with bridges and a corniche through the town.'
  ],
  see: [
    { n: 'The red town',
      d: 'Built in ochre, which is a municipal requirement, and which gives Khenifra its local name.' },
    { n: 'The Zaian resistance',
      d: 'Commemorated in the town, from the campaign under Mouha ou Hammou Zayani that held the Middle Atlas.' },
    { n: 'Ajdir',
      d: 'Where the Royal Institute of Amazigh Culture was announced in 2001, which began official recognition of Tamazight.' },
    { n: 'The Oum er-Rbia',
      d: 'Running through the town with an old bridge and a corniche, with the springs forty-five minutes upstream.' },
    { n: 'The cedar forest',
      d: 'An hour north towards Azrou, with the macaques and the big trees.' },
    { n: 'The plateau lakes',
      d: 'Aguelmame Azigza and Sidi Ali above the town, which are the best excursions from here.' }
  ],
  when: 'April to October. The Middle Atlas is cold and wet in winter.',
  stay: 'A night as a base.',
  move: 'On the Fes to Marrakesh road, with buses and trains to Khenifra.',
  eat: 'Town restaurants with Middle Atlas lamb and river trout.'
},

'ATM-moulay-yacoub': {
  intro: [
    'Moulay Yacoub is a thermal spa village twenty kilometres north-west of Fes, built on a hillside round a spring that comes out of the ground at fifty-four degrees and which has been used since at least the medieval period for skin and rheumatic conditions.',
    'The water is high in sulphur and chloride, and the village exists entirely for it: a modern thermal station with medical treatment, a public bath complex used heavily by Moroccans, hotels on the slope and a street of stalls selling the local black soap, clay and towels.',
    'It is not a visitor attraction in the usual sense; it is a Moroccan spa town that works, and the public baths in particular are a local rather than a tourist experience, with separate men’s and women’s sections and an etiquette that is worth asking about beforehand. It makes an interesting half day from Fes.'
  ],
  see: [
    { n: 'The thermal baths',
      d: 'Public complex and a modern medical station on water that comes out at fifty-four degrees.' },
    { n: 'The public bath experience',
      d: 'Used heavily by Moroccans, with separate sections and an etiquette worth asking about first.' },
    { n: 'The village',
      d: 'Stacked up a hillside round the spring, with hotels and a street of stalls.' },
    { n: 'The black soap and clay',
      d: 'Savon beldi and ghassoul clay sold in the stalls, which are the staples of the Moroccan hammam.' },
    { n: 'The medical use',
      d: 'Prescribed for skin and rheumatic conditions, with a thermal station that treats patients on referral.' },
    { n: 'The Fes day trip',
      d: 'Twenty kilometres away, which makes this an easy and unusual half day out of the city.' }
  ],
  when: 'Year round. Winter, when a hot bath has the most appeal.',
  stay: 'Half a day.',
  move: 'Half an hour by grand taxi from Fes.',
  eat: 'Village restaurants, which are plain and aimed at Moroccan visitors.'
},

'ESS-essaouira': {
  intro: [
    'Essaouira was built from 1764 by Sultan Mohammed III to a plan by a French engineer, Théodore Cornut, who had worked for Vauban, which is why the medina has a grid and bastioned sea walls rather than the organic layout of an older Moroccan city. It was designed as a port to channel trade through the sultan’s control.',
    'It had a very large Jewish population, at some points close to half the town, who ran much of the trade with Europe, and the mellah is substantial, with a restored synagogue and a Jewish cemetery. Almost all of the community emigrated after 1948 and in the 1960s.',
    'The trade wind blows here reliably almost every afternoon, which made it a port and now makes it a kitesurfing and windsurfing centre, and it also keeps the temperature down and the town pleasant when Marrakesh is at forty-five. Jimi Hendrix came in 1969 and the town has never stopped mentioning it.'
  ],
  see: [
    { n: 'The Skala de la Ville',
      d: 'The sea bastion with brass cannon along it, and the Atlantic breaking on the rocks below.' },
    { n: 'The port',
      d: 'Working, with blue boats, a fish auction in the morning and grills on the quay cooking what came in.' },
    { n: 'The medina grid',
      d: 'Laid out in 1764 by a French military engineer, which is why it is navigable, unlike Fes or Marrakesh.' },
    { n: 'The mellah',
      d: 'The Jewish quarter, substantial, with a restored synagogue and a cemetery outside the walls.' },
    { n: 'The thuya workshops',
      d: 'Marquetry in thuya root, which is particular to Essaouira, worked in the Skala arches.' },
    { n: 'The Gnaoua festival',
      d: 'In June, which fills the town with several hundred thousand people and is among the best festivals in Africa.' }
  ],
  when: 'April to October. June for the Gnaoua festival. The wind blows almost every afternoon in any season.',
  stay: 'Three nights.',
  move: 'Two and a half hours by bus from Marrakesh, or fly to Essaouira.',
  eat: 'Fish grilled on the port quay, chosen from the stalls, and the medina restaurants for tagines.'
},

'ESS-taghazout': {
  intro: [
    'Taghazout is a village twenty kilometres north of Agadir that was a fishing settlement and a hippie stop in the 1970s and is now the surf capital of Morocco: a dozen breaks within walking or short driving distance, surf camps, board hire and a year-round swell.',
    'Anchor Point is the best of them: a long right-hand point break over rock that works on north-west swell from September to April and can run for several hundred metres, named for the anchors of a wrecked ship in the water. Killers, Panoramas, La Source and Banana Beach are all within a few kilometres.',
    'The village has been developed heavily since 2010, with a large resort complex at Taghazout Bay next door, which has changed it and not entirely for the better. The old village is still there, the breaks are still there, and the Paradise Valley gorge and the argan forest are both half an hour inland.'
  ],
  see: [
    { n: 'Anchor Point',
      d: 'A long right point over rock, working from September to April, which is the best wave in Morocco.' },
    { n: 'The break selection',
      d: 'A dozen within a few kilometres facing different directions, which means something works most days.' },
    { n: 'The surf camps',
      d: 'A large number at every level, with board hire and lessons, which is what the village now runs on.' },
    { n: 'Banana Beach',
      d: 'A sand-bottomed beach break south of the village, which is where beginners are taken.' },
    { n: 'Paradise Valley',
      d: 'Half an hour inland: a gorge with pools in the argan hills, which is the standard day off.' },
    { n: 'The development',
      d: 'Taghazout Bay resort next door, which has changed the village considerably since 2010.' }
  ],
  when: 'September to April for the swell. Summer is small and warm and suits learners.',
  stay: 'A week if you surf.',
  move: 'Half an hour by taxi or bus north of Agadir.',
  eat: 'Surf camp food, fish in the village and the cafés along the front.'
},

'ESS-essaouira-beach': {
  intro: [
    'The Essaouira beach runs south from the town for around ten kilometres of open sand, and it is defined by the wind: the trade wind, called the alizés, blows almost every afternoon from the north at twenty to thirty knots, which makes the beach a windsurfing and kitesurfing venue and makes lying on it uncomfortable.',
    'That wind is why the town was a port and why it is now a watersports centre, with schools and hire operations along the northern end and competitions through the season. The water is cold year round from the Canary current, and wetsuits are standard in any month.',
    'South along the sand are the ruins of the Borj el-Berod, a fortified structure half buried in sand and partly collapsed into the sea, which is widely said to have inspired the Hendrix song Castles Made of Sand. The song was recorded two years before he visited, which has not slowed the story down.'
  ],
  see: [
    { n: 'The afternoon wind',
      d: 'Twenty to thirty knots from the north almost every afternoon, which defines the beach entirely.' },
    { n: 'The kite and windsurf schools',
      d: 'Along the northern end, with hire and lessons, which is what most people come for.' },
    { n: 'Borj el-Berod',
      d: 'A half-buried fort collapsing into the sea two kilometres south, with a Hendrix legend attached that does not stand up.' },
    { n: 'The camels and horses',
      d: 'On the beach for rides south towards Diabat, which is the standard non-surfing activity.' },
    { n: 'Diabat',
      d: 'A village behind the dunes where Hendrix actually stayed, with a ruined palace and a few cafés.' },
    { n: 'The mornings',
      d: 'Before the wind comes up, which is the only time the beach is calm enough to sit on.' }
  ],
  when: 'April to October. Mornings for calm, afternoons for wind. Wetsuit in any month.',
  stay: 'A day, or a week if you ride.',
  move: 'Walk south from the Essaouira medina along the sand.',
  eat: 'Beach restaurants at the northern end, and the port quay grills in town.'
},

'ESS-el-jadida': {
  intro: [
    'El Jadida was Mazagan, a Portuguese fortress built from 1514 and held for two hundred and fifty years until 1769, when the Portuguese withdrew and mined the walls on their way out, and it is the best-preserved Portuguese military architecture in Morocco.',
    'The cistern is the thing. A square underground chamber of around thirty-four metres with twenty-five pillars carrying a vaulted roof, with a shallow film of water on the floor that reflects the vaults and a single shaft of light from an opening above, and it is among the most photographed interiors in Morocco. Orson Welles filmed part of Othello in it.',
    'The rest of the Portuguese city is a walled enclosure with a bastion circuit, a Manueline church, a mosque converted from a lighthouse and a street plan that is Iberian rather than Moroccan. The town round it is a Moroccan beach resort with a long sand beach and very few foreign visitors.'
  ],
  see: [
    { n: 'The Portuguese cistern',
      d: 'A vaulted underground chamber with twenty-five pillars reflected in a film of water, which Welles filmed in.' },
    { n: 'The ramparts',
      d: 'A complete Portuguese bastion circuit, walkable, with the Atlantic on one side and the town on the other.' },
    { n: 'The Manueline church',
      d: 'Inside the walls, from the Portuguese period, now deconsecrated and open.' },
    { n: 'The street plan',
      d: 'Iberian rather than Moroccan inside the walls, which is immediately obvious walking into it.' },
    { n: 'The beach',
      d: 'Long Atlantic sand, which fills with Moroccan families in summer and is empty otherwise.' },
    { n: 'Azemmour',
      d: 'Twenty minutes north: another Portuguese walled town, smaller, with a medina and almost no visitors.' }
  ],
  when: 'April to October. The cistern works in any weather.',
  stay: 'Half a day, or a night.',
  move: 'An hour and a half by train from Casablanca.',
  eat: 'Fish on the front and in the port, which is a working one.'
},

'ESS-imsouane': {
  intro: [
    'Imsouane is a fishing village eighty kilometres north of Agadir in a bay between cliffs, and it has what is widely called the longest wave in Africa: a right-hand point in the bay that on a good swell can be ridden for six hundred metres or more, which takes a couple of minutes.',
    'The Bay, as that break is called, is slow, forgiving and almost flat-faced, which makes it a longboarder’s wave and the best place in Morocco for an intermediate surfer to ride something long. The Cathedral, round the headland, is a faster and more serious wave over rock.',
    'The village is small, a harbour with a fish auction and a line of cafés, and in early 2024 the Moroccan authorities demolished a substantial number of unlicensed buildings along the bay as part of a development plan, which changed the place considerably and remains contentious locally.'
  ],
  see: [
    { n: 'The Bay',
      d: 'A right point that can run six hundred metres or more, slow and forgiving, and the longest wave in Africa.' },
    { n: 'The Cathedral',
      d: 'Round the headland, faster and over rock, which is the serious wave here.' },
    { n: 'The harbour',
      d: 'A working fishing port with a morning auction and grills on the quay.' },
    { n: 'The longboarding',
      d: 'What the Bay is for, with hire and schools in the village.' },
    { n: 'The 2024 demolitions',
      d: 'Unlicensed buildings along the bay cleared as part of a development plan, which changed the village.' },
    { n: 'The road in',
      d: 'From the main coast road down a long descent to the bay, which gives the whole setting at once.' }
  ],
  when: 'September to April for the swell. Summer is small and quiet.',
  stay: 'Three nights if you surf.',
  move: 'An hour and a half by car north of Agadir, or two south of Essaouira.',
  eat: 'Fish on the harbour quay, grilled to order, which is the best thing in the village.'
},

'ESS-oualidia': {
  intro: [
    'Oualidia is a lagoon on the Atlantic coast between El Jadida and Safi, protected from the ocean by a rock bar with two openings, which gives it calm shallow water in a position where the open coast has heavy surf and strong currents.',
    'It is the oyster capital of Morocco. The lagoon produces around two hundred tonnes a year in beds that are worked from flat-bottomed boats, and a line of restaurants and the Ostrea farm sell them opened at the water’s edge for very little, which is the main reason to come.',
    'The lagoon is also a bird site, with flamingos, spoonbills and waders in the salt marsh behind it, and it was a favourite of Mohammed V, whose summer villa stands above the beach as a ruin. The surf beach outside the bar at Lalla Fatna is one of the better ones on this coast.'
  ],
  see: [
    { n: 'The oysters',
      d: 'Around two hundred tonnes a year from the lagoon, sold opened at the water’s edge for very little.' },
    { n: 'The lagoon',
      d: 'Calm shallow water behind a rock bar, which is rare on this coast and makes swimming possible.' },
    { n: 'The birds',
      d: 'Flamingos, spoonbills and waders in the salt marsh behind the lagoon, best in winter.' },
    { n: 'The royal villa',
      d: 'Mohammed V’s summer house above the beach, now a ruin, which gave the resort its original status.' },
    { n: 'Lalla Fatna',
      d: 'A surf beach south towards Safi, outside the protection of the bar, which is a serious wave.' },
    { n: 'The boat trips',
      d: 'Across the lagoon to the bar and the bird areas, from the beach, in flat-bottomed boats.' }
  ],
  when: 'April to October. The oysters are available year round.',
  stay: 'A night.',
  move: 'An hour and a half by car from El Jadida or Safi.',
  eat: 'Oysters, which is the whole point, plus fish at the lagoon restaurants.'
},

'ESS-sidi-kaouki': {
  intro: [
    'Sidi Kaouki is twenty-five kilometres south of Essaouira, a beach of several kilometres with a shrine to a Sufi saint on a rock above it, a handful of guest houses and essentially nothing else, which is what distinguishes it from Essaouira up the coast.',
    'The wind is the same trade wind that blows at Essaouira, and the beach is a kitesurfing and windsurfing venue with a couple of schools, plus a beach break that works for surfing. It is considerably emptier than the Essaouira beach and is where people go when that gets crowded.',
    'The shrine is to Sidi Kaouki, a nineteenth-century marabout with a reputation for curing infertility, and women still come to it, which makes the rock a working religious site rather than a landmark. Horses and camels for hire along the beach are the other activity, and the sunsets are the reason to stay.'
  ],
  see: [
    { n: 'The beach',
      d: 'Several kilometres of open sand with almost nothing built on it, which is the point.' },
    { n: 'The shrine',
      d: 'To a nineteenth-century marabout on a rock above the beach, still visited by women seeking fertility.' },
    { n: 'The kitesurfing',
      d: 'The same trade wind as Essaouira with a fraction of the people, with two or three schools.' },
    { n: 'The horses and camels',
      d: 'For hire along the beach, which is the standard non-watersports activity here.' },
    { n: 'The sunsets',
      d: 'Straight into the Atlantic with nothing in the way, which is why people stay rather than day-trip.' },
    { n: 'The guest houses',
      d: 'A handful, several run by Europeans who came to surf, which is the whole accommodation stock.' }
  ],
  when: 'April to October. Wind in the afternoons in any season.',
  stay: 'Two nights.',
  move: 'Half an hour by bus or taxi south of Essaouira.',
  eat: 'The guest houses and two or three beach restaurants, mostly fish.'
},

'ESS-argan-country': {
  intro: [
    'The argan tree grows wild only in south-western Morocco, in around eight hundred thousand hectares between Essaouira, Agadir and Taroudant, and the whole area is a UNESCO biosphere reserve on the strength of it. It is a relict species from a wetter period and it survives extreme drought.',
    'The oil is pressed from the kernels inside the fruit stones, which traditionally were collected after goats had eaten the flesh and passed the stones, though commercial production now harvests the fruit directly. It takes around thirty kilos of fruit and fifteen hours of hand labour to make a litre.',
    'That labour is done by women, and since the 1990s a cooperative movement has organised it so that the money reaches them rather than middlemen, which has had measurable effects on literacy and income in the villages. Several cooperatives on the Essaouira to Agadir road take visitors and explain the process.'
  ],
  see: [
    { n: 'The cooperatives',
      d: 'Women’s organisations pressing the oil by hand, several open to visitors, on the Essaouira to Agadir road.' },
    { n: 'The goats in the trees',
      d: 'Which climb to eat the fruit, and which are now sometimes placed there for photographs, which is worth knowing.' },
    { n: 'The process',
      d: 'Thirty kilos of fruit and fifteen hours of hand labour per litre, demonstrated at the cooperatives.' },
    { n: 'Amlou',
      d: 'Argan oil, almond and honey ground into a paste, which is the regional breakfast and is excellent.' },
    { n: 'The forest',
      d: 'Eight hundred thousand hectares of relict woodland, a UNESCO biosphere reserve, between the coast and the Atlas.' },
    { n: 'The cooperative movement',
      d: 'Organised since the 1990s so the money reaches the women who do the work, with measurable local effects.' }
  ],
  when: 'Year round. June to August for the fruit harvest.',
  stay: 'Two hours at a cooperative, or a day driving the forest roads.',
  move: 'On the Essaouira to Agadir road, with cooperatives signposted along it.',
  eat: 'Amlou and argan oil with bread at the cooperatives, which is the thing to try.'
},

'ESS-safi': {
  intro: [
    'Safi is an industrial port between El Jadida and Essaouira with a Portuguese quarter, a phosphate processing complex that dominates the southern approach, and a pottery tradition that has made it the ceramic centre of Morocco for several centuries.',
    'The Colline des Potiers, the potters’ hill above the medina, has around a hundred workshops with wood-fired kilns built into the slope, making the Safi ware that is sold across the country: cobalt and green on white, with the distinctive Safi patterns, plus tagines and roof tiles.',
    'The Portuguese held the town from 1488 to 1541 and left the Dar el-Bahar sea fort and the Kechla, a larger fortress above the medina with a Manueline chapel in it that was begun as a cathedral and never finished. The surf break at Safi point, round the headland, is among the best right-handers in Africa.'
  ],
  see: [
    { n: 'The Colline des Potiers',
      d: 'Around a hundred workshops with wood-fired kilns built into the slope above the medina.' },
    { n: 'The Safi ware',
      d: 'Cobalt and green on white in distinctive patterns, made here for centuries and sold across Morocco.' },
    { n: 'Dar el-Bahar',
      d: 'A Portuguese sea fort of the early sixteenth century on the harbour, with cannon and a sea wall.' },
    { n: 'The Kechla',
      d: 'The larger Portuguese fortress above the medina with an unfinished Manueline cathedral chapel in it.' },
    { n: 'Safi point',
      d: 'A right-hand point break round the headland, among the best in Africa, which is for experienced surfers only.' },
    { n: 'The phosphate works',
      d: 'Which dominate the southern approach and are the reason the town is industrial rather than a resort.' }
  ],
  when: 'April to October. Autumn and winter for the surf.',
  stay: 'Half a day.',
  move: 'By bus or car from El Jadida or Essaouira, two hours from each.',
  eat: 'Sardines, which Safi lands in enormous quantity, and the port grills.'
},

'AGA-paradise-valley': {
  intro: [
    'Paradise Valley is a gorge in the argan hills behind Taghazout, half an hour inland from the coast, where the Tamraght river has cut through rock into a series of pools and small falls under palms and oleander, and it is the standard day off for the surf population.',
    'The walk in from the road head takes twenty minutes down to the first pools and continues for an hour or more upstream to quieter ones, with rock jumping into the deeper pools, which is popular and has caused injuries. The water level depends entirely on the season and in a dry year the pools can be shallow.',
    'The road continues up to Imouzzer Ida Outanane, a village with a waterfall that is substantial in spring and dry by summer, through argan forest and terraced villages, which makes a loop from the coast taking most of a day and is one of the better drives in the region.'
  ],
  see: [
    { n: 'The pools',
      d: 'A series cut into the rock under palms, twenty minutes down from the road head, with deeper ones upstream.' },
    { n: 'The upstream walk',
      d: 'An hour or more to quieter pools, which almost nobody does and which is where the gorge empties out.' },
    { n: 'The rock jumping',
      d: 'Into the deeper pools, popular and responsible for a steady number of injuries. Check the depth first.' },
    { n: 'Imouzzer Ida Outanane',
      d: 'Up the valley, with a waterfall that is substantial in spring and dry by late summer.' },
    { n: 'The argan forest',
      d: 'Through the hills on the road up, with terraced villages and goats in the trees.' },
    { n: 'The season',
      d: 'February to May for water. By August the pools can be shallow and warm.' }
  ],
  when: 'February to May for the water. The valley is busy at weekends and in surf season.',
  stay: 'Half a day, or a full day with Imouzzer.',
  move: 'Half an hour by taxi or car inland from Taghazout or Agadir.',
  eat: 'Cafés at the road head and in the gorge, with tagine and juice.'
},

'AGA-souss-massa': {
  intro: [
    'The Souss-Massa national park covers around thirty-three thousand hectares of coast and river mouth south of Agadir, and it was created in 1991 principally to protect the northern bald ibis, of which the entire wild world population of a few hundred birds is substantially here.',
    'That species was once found across Europe and the Middle East and was reduced to a handful of colonies, of which this coast holds the only viable wild ones. They nest on the cliffs between Agadir and Massa and feed on the coastal steppe, and they are reliably seen on a morning visit with a guide.',
    'The park also has a reintroduction programme in fenced enclosures for Saharan species that were extirpated from Morocco: scimitar-horned oryx, addax, dama gazelle and the North African ostrich, all of which can be seen in the Rokein enclosure. The Massa river mouth has flamingos and spoonbills.'
  ],
  see: [
    { n: 'The northern bald ibis',
      d: 'The only viable wild population in the world, nesting on these cliffs, reliably seen with a guide.' },
    { n: 'The Rokein enclosure',
      d: 'Reintroduced scimitar-horned oryx, addax, dama gazelle and ostrich in fenced Saharan habitat.' },
    { n: 'The Massa river mouth',
      d: 'Flamingos, spoonbills and waders in the estuary, with a reed bed and a visitor centre.' },
    { n: 'The coastal steppe',
      d: 'Where the ibis feed, with a distinctive dry flora and a set of desert birds.' },
    { n: 'The cliffs',
      d: 'Between Agadir and Massa, where the ibis nest, with viewing points along the coast road.' },
    { n: 'The guide',
      d: 'Necessary for the ibis and for the enclosures, arranged at the park office or from Agadir.' }
  ],
  when: 'October to April. Early morning for the ibis.',
  stay: 'Half a day.',
  move: 'Forty minutes by car south of Agadir, with the park office at Massa.',
  eat: 'Nothing in the park. Massa village or back in Agadir.'
},

'AGA-agadir': {
  intro: [
    'Agadir was destroyed by an earthquake on 29 February 1960, which killed around fifteen thousand people, a third of the population, in fifteen seconds. The old medina and the kasbah were flattened and the town was rebuilt two kilometres south as a planned modern city.',
    'That is why it looks nothing like a Moroccan town: wide boulevards, modernist public buildings, a long landscaped beachfront and hotel blocks, laid out in the 1960s. The old site was left as a memorial and is now a hill with the ruined kasbah walls and a plaque, with the rubble of the medina beneath grass.',
    'What it has is the beach: nine kilometres of sand facing south-west with three hundred days of sunshine a year, and that is what the city now does. The Souk El Had, a large walled market in the city, and the Crocoparc are the other things, and Taghazout and Paradise Valley are half an hour north.'
  ],
  see: [
    { n: 'The beach',
      d: 'Nine kilometres of south-west-facing sand with three hundred sunny days a year, which is the city’s business.' },
    { n: 'The old kasbah',
      d: 'On the hill above the port, with the walls surviving the 1960 earthquake and the medina rubble beneath grass.' },
    { n: 'Souk El Had',
      d: 'A large walled market with several thousand stalls, which is where Agadir shops rather than visitors.' },
    { n: 'The earthquake memorial',
      d: 'The old town site, with a museum in the city covering the 1960 disaster and the rebuilding.' },
    { n: 'The marina and port',
      d: 'A working fishing port with grills on the quay, which is cheaper and better than the hotel strip.' },
    { n: 'The Crocoparc',
      d: 'A crocodile park and botanical garden north of the city, which is aimed squarely at families.' }
  ],
  when: 'Year round, which is the point. October to April for the most comfortable temperatures.',
  stay: 'Two nights, or longer as a beach base.',
  move: 'Fly to Agadir, or three and a half hours by bus from Marrakesh.',
  eat: 'Fish grilled at the port, which is the thing to do, and the Souk El Had food stalls.'
},

'AGA-taroudant': {
  intro: [
    'Taroudant sits in the Souss valley sixty-five kilometres east of Agadir, with around six kilometres of pisé walls complete round it, and it is often called little Marrakesh, which undersells it: the walls are better and the town is a working Moroccan one with a fraction of the pressure.',
    'It was briefly the Saadian capital in the sixteenth century before Marrakesh, and it has been a Souss market town since: two souks, one Arab and one Berber, which sell to the valley rather than to visitors, with silver, spices, argan oil and a tanners’ quarter outside the walls.',
    'The walls can be circuited by horse-drawn calèche or on foot in about two hours, with the High Atlas visible to the north and the Anti-Atlas to the south, and the town is the northern base for the Tizi n’Test road over the Atlas to Marrakesh, which passes the Tin Mal mosque.'
  ],
  see: [
    { n: 'The walls',
      d: 'Six kilometres of pisé complete round the town, circuited on foot or by calèche in about two hours.' },
    { n: 'The two souks',
      d: 'Arab and Berber, selling to the Souss valley rather than visitors, with silver, spices and argan.' },
    { n: 'The tanneries',
      d: 'Outside the walls, small and working, which can be visited without the pressure of the Fes equivalents.' },
    { n: 'The Atlas views',
      d: 'High Atlas to the north and Anti-Atlas to the south from the ramparts, both snow-capped in winter.' },
    { n: 'The Tizi n’Test road',
      d: 'North over the Atlas to Marrakesh past the Tin Mal mosque, which is among the best drives in Morocco.' },
    { n: 'Tiout',
      d: 'Forty minutes east: a palm oasis with a kasbah, where Jacques Becker filmed Ali Baba in 1954.' }
  ],
  when: 'October to April. The Souss valley is very hot in summer.',
  stay: 'Two nights.',
  move: 'An hour and a quarter by bus or car east of Agadir.',
  eat: 'Souss tagines, argan oil, amlou and the local honey. The souk food stalls and the riad dining rooms.'
},

'AGA-crocoparc': {
  intro: [
    'The old kasbah of Agadir, called Agadir Oufella, stands on a hill two hundred and thirty-six metres above the port, and it is what is left of the city that the 1960 earthquake destroyed: a ring of pisé walls with a Dutch inscription over the gate from 1746 and nothing inside them.',
    'The medina that stood below it was flattened and the rubble was left in place with the dead inside it, which is why the slope below the walls is grassed over and is officially a cemetery. Around fifteen thousand people died in the city in fifteen seconds, which was a third of the population.',
    'The site was restored and reopened in 2022 with a cable car from the city, landscaping and a viewpoint, which was contentious because of what is under the grass. The view over the bay, the port and the nine-kilometre beach is the best in Agadir, and the Arabic script on the hillside below reads God, Country, King.'
  ],
  see: [
    { n: 'The kasbah walls',
      d: 'A ring of pisé at two hundred and thirty-six metres, with a Dutch inscription over the gate from 1746.' },
    { n: 'The earthquake site',
      d: 'The medina rubble left in place beneath grass with the dead inside it, which is officially a cemetery.' },
    { n: 'The view',
      d: 'Over the bay, port and nine-kilometre beach, which is the best in Agadir.' },
    { n: 'The cable car',
      d: 'From the city to the kasbah, opened 2022, which is the easy way up.' },
    { n: 'The hillside script',
      d: 'Arabic letters laid out below the kasbah reading God, Country, King, lit at night.' },
    { n: 'The restoration debate',
      d: 'The 2022 reopening with landscaping and a viewpoint, which was contentious given what the ground holds.' }
  ],
  when: 'Year round. Late afternoon for the light over the bay.',
  stay: 'An hour and a half.',
  move: 'The cable car from the city, or by taxi up the road.',
  eat: 'A café at the top. The port grills below.'
},

'AGA-imouzzer-ida-outanane': {
  intro: [
    'Imouzzer Ida Outanane is a village at around twelve hundred metres in the argan hills sixty kilometres north-east of Agadir, reached by a road that climbs through the Paradise Valley gorge and then through terraced villages and argan forest.',
    'Below the village a waterfall drops around a hundred metres into a gorge, which is substantial between February and May and reduces to a trickle or nothing by late summer, with pools below it and a path down. The volume depends entirely on the winter rainfall and in dry years it does not run at all.',
    'The district is honey country, with a festival in spring, and it has agadirs, the fortified communal granaries of the Anti-Atlas, several of which stand in the villages round Imouzzer. The drive up is the main attraction and the loop back down via Tamri on the coast makes a good day from Agadir.'
  ],
  see: [
    { n: 'The waterfall',
      d: 'Around a hundred metres into a gorge, substantial from February to May and often dry by late summer.' },
    { n: 'The road up',
      d: 'Through Paradise Valley and the argan forest with terraced villages, which is the main attraction.' },
    { n: 'The honey',
      d: 'The district’s crop, with a spring festival and honey sold in the village, including thyme and argan varieties.' },
    { n: 'The agadirs',
      d: 'Fortified communal granaries in the villages round Imouzzer, several still standing.' },
    { n: 'The pools',
      d: 'Below the falls, with a path down, which are swimmable when the water is running.' },
    { n: 'The loop',
      d: 'Down to Tamri on the coast and back along the sea road, which makes a full day from Agadir.' }
  ],
  when: 'February to May for the waterfall. The drive works year round.',
  stay: 'A day from Agadir.',
  move: 'An hour and a half by car from Agadir via Paradise Valley.',
  eat: 'Village places with tagine and honey, and the cafés in Paradise Valley on the way.'
},

'AGA-tiout': {
  intro: [
    'Tiout is a palm oasis forty kilometres east of Taroudant at the foot of the Anti-Atlas, with a kasbah on the hill above it, around two thousand hectares of palmeraie and an irrigation system drawing on a spring that has supported the oasis for centuries.',
    'Jacques Becker filmed Ali Baba and the Forty Thieves here in 1954 with Fernandel, which is the oasis’s claim to fame and is mentioned constantly, and the kasbah has a restaurant with a terrace over the palms that trades on it. The building itself is eighteenth century in parts and is partly ruined.',
    'The oasis is worked, with dates, olives, figs, pomegranate and vegetable plots in the three-layer system, and the walk or donkey ride through it with a local guide is the thing to do: an hour or two along the channels under the palms, with the bare Anti-Atlas rising immediately behind.'
  ],
  see: [
    { n: 'The oasis walk',
      d: 'An hour or two along the irrigation channels under the palms, on foot or by donkey with a local guide.' },
    { n: 'The kasbah',
      d: 'Eighteenth century in parts on the hill above, partly ruined, with a restaurant terrace over the palmeraie.' },
    { n: 'The Ali Baba connection',
      d: 'Becker filmed here in 1954 with Fernandel, which the oasis has not stopped mentioning since.' },
    { n: 'The irrigation',
      d: 'Spring-fed channels on a village rota, which is what makes two thousand hectares of palm possible.' },
    { n: 'The three-layer planting',
      d: 'Dates above, figs and pomegranate below, vegetables at ground level, which is the oasis system.' },
    { n: 'The Anti-Atlas backdrop',
      d: 'Bare rock rising immediately behind the green, which is the contrast that makes the place.' }
  ],
  when: 'October to April. The Souss valley is very hot in summer.',
  stay: 'Half a day from Taroudant.',
  move: 'Forty minutes by car or grand taxi east of Taroudant.',
  eat: 'The kasbah restaurant above the oasis, which does tagine with a terrace view.'
},

'AGA-massa-beach': {
  intro: [
    'Plage de Massa is at the mouth of the Oued Massa inside the Souss-Massa national park, sixty kilometres south of Agadir, and it is a long open Atlantic beach with a river estuary behind it, dunes and essentially no development.',
    'The estuary is the significant part: reed beds, brackish lagoon and salt marsh holding flamingos, spoonbills, glossy ibis and a long list of waders and ducks, which makes it the best bird site on the Moroccan Atlantic south of Moulay Bousselham, with a park visitor centre and marked paths.',
    'The beach itself has heavy surf and strong currents and is not a swimming beach, and the village of Sidi Rbat at the northern end has a legend that Jonah was spat out by the whale there, which is a local claim and not a widely shared one. The northern bald ibis feeds on the steppe behind.'
  ],
  see: [
    { n: 'The estuary birds',
      d: 'Flamingos, spoonbills, glossy ibis and a long wader list, which is the best Atlantic bird site south of Moulay Bousselham.' },
    { n: 'The park visitor centre',
      d: 'At Massa, with marked paths into the reed beds and the estuary, and information on the bald ibis.' },
    { n: 'The beach',
      d: 'Long open Atlantic sand with dunes and no development, with heavy surf and strong currents.' },
    { n: 'The bald ibis',
      d: 'Feeding on the coastal steppe behind the beach, which is one of the few places in the world to see them.' },
    { n: 'Sidi Rbat',
      d: 'A village at the northern end with a local legend that Jonah was spat out there.' },
    { n: 'The quiet',
      d: 'Inside a national park with almost no infrastructure, which is why the birds are here.' }
  ],
  when: 'October to April for the birds. The beach is windy and cold year round.',
  stay: 'Half a day.',
  move: 'An hour by car south of Agadir, with the park office at Massa village.',
  eat: 'Nothing on the beach. Massa village or Agadir.'
},

'OUJ-oujda': {
  intro: [
    'Oujda is the largest city in eastern Morocco, founded in 994, fifteen kilometres from the Algerian border, and its history is one of being on a frontier: taken and retaken by Almoravids, Almohads, Merinids, Ottomans and Alaouites, and shaped since 1994 by the border being shut.',
    'That closure has hurt it badly. The city was a crossing point and a trading centre with Tlemcen eighty kilometres away in Algeria, and three decades of a sealed frontier have left it looking inward towards a Morocco it is a very long way from. The university and the airport have taken up some of the slack.',
    'The medina is small and working, with a Bab Sidi Abdelouahab gate on which heads were displayed into the nineteenth century, a covered market and a souk that sells to the region. The city also has a reputation for raï music, which crosses the border freely even when people cannot.'
  ],
  see: [
    { n: 'The medina',
      d: 'Small and working, with a covered market and a souk that sells to the region rather than to visitors.' },
    { n: 'Bab Sidi Abdelouahab',
      d: 'The main gate, on which executed heads were displayed into the nineteenth century.' },
    { n: 'The border question',
      d: 'Closed since 1994, which has defined the city’s economy and its outlook for three decades.' },
    { n: 'The raï music',
      d: 'Shared with Oran across the border, which crosses freely even when people do not, with a festival in July.' },
    { n: 'Sidi Yahya',
      d: 'An oasis six kilometres out with a shrine venerated by Muslims, Jews and Christians, under eucalyptus.' },
    { n: 'The Parc Lalla Aicha',
      d: 'A large city park, which is where Oujda walks in the evening.' }
  ],
  when: 'October to April. Summer in eastern Morocco is extreme.',
  stay: 'A night.',
  move: 'Fly to Oujda, or ten hours by train from Casablanca via Fes.',
  eat: 'Eastern Moroccan food, with the Berkane olives and a strong Algerian influence in the cooking.'
},

'OUJ-saidia': {
  intro: [
    'Saidia is a beach town on the Mediterranean at the Algerian border, with fourteen kilometres of fine sand that has given it the name of the blue pearl, and it has been developed since the 2000s into one of Morocco’s largest resort projects.',
    'That project, Mediterrania Saidia, added a marina, golf courses and several thousand hotel and apartment units, and it has had a mixed history: the original developer withdrew after the 2008 crisis and parts stood unfinished for years before being taken over. The result is a resort that works and feels newer than it is.',
    'The beach itself is genuinely good, the Mediterranean here is warm and calm compared with the Atlantic, and the Moulouya river mouth west of the town is a Ramsar wetland with dunes, lagoon and a bird list that makes it the most important coastal site in eastern Morocco.'
  ],
  see: [
    { n: 'The beach',
      d: 'Fourteen kilometres of fine sand with warm calm Mediterranean water, unlike the Atlantic coast.' },
    { n: 'The Moulouya river mouth',
      d: 'A Ramsar wetland west of the town with dunes, lagoon and the best bird list in eastern Morocco.' },
    { n: 'The marina',
      d: 'Part of the Mediterrania Saidia development, with restaurants and boats.' },
    { n: 'The Algerian border',
      d: 'At the eastern end of the beach, closed, with the Algerian town of Marsa Ben Mehdi visible beyond it.' },
    { n: 'The Beni Snassen',
      d: 'The mountains inland, with gorges and the Grotte du Chameau, half an hour away.' },
    { n: 'The season',
      d: 'Full of Moroccan and Moroccan-European families in July and August, and nearly empty otherwise.' }
  ],
  when: 'June to September for the beach. The resort largely closes outside that.',
  stay: 'Two nights.',
  move: 'An hour and a half by car from Oujda, or fly to Oujda or Nador.',
  eat: 'Mediterranean fish, which is the best in Morocco, at the marina and in the town.'
},

'OUJ-beni-snassen': {
  intro: [
    'The Beni Snassen are a limestone massif in north-eastern Morocco rising to one thousand five hundred and thirty-two metres between Oujda, Berkane and the coast, and they hold two gorges, the Zegzel and the Oued el Kharrouba, cut several hundred metres into the rock.',
    'The Zegzel gorge road runs through terraced orchards of orange, almond and olive on the gorge floor with the walls rising on both sides, past small villages, and it is among the better drives in eastern Morocco. The Grotte du Chameau partway up is a cave with formations, one of which is said to resemble a camel.',
    'The massif is also the source of the region’s citrus: the Berkane plain below grows clementines in quantity and the Berkane olive oil has an appellation. The upper slopes have relict Atlas cedar and juniper and almost no visitors, and the whole area is a proposed national park.'
  ],
  see: [
    { n: 'The Zegzel gorge',
      d: 'A road through terraced orchards on the gorge floor with walls rising hundreds of metres on both sides.' },
    { n: 'The Grotte du Chameau',
      d: 'A cave partway up the gorge with formations, one of which gives it its name, with a thermal spring nearby.' },
    { n: 'The orchards',
      d: 'Orange, almond and olive terraced along the gorge floor, irrigated from the river.' },
    { n: 'The upper slopes',
      d: 'Relict cedar and juniper above a thousand metres, with almost nobody on them.' },
    { n: 'Berkane',
      d: 'On the plain below, with the clementine orchards and an olive oil appellation.' },
    { n: 'The proposed park',
      d: 'The massif is a candidate national park, which has not yet been designated.' }
  ],
  when: 'March to June and September to November. Spring for the blossom in the gorges.',
  stay: 'Half a day.',
  move: 'By car from Berkane or Oujda, with the gorge road running north from Berkane.',
  eat: 'Berkane, with the local olive oil and the eastern Moroccan tagines.'
},

'OUJ-tazekka': {
  intro: [
    'The Tazekka national park is around the Jebel Tazekka, one thousand nine hundred and eighty metres, between Taza and the Middle Atlas, and it was created in 1950 to protect a relict stand of Atlas cedar, which was then extended to cover the karst systems round it.',
    'The Friouato cave is the reason most visitors come: a shaft that drops around a hundred and seventy metres straight down, descended by a staircase of six hundred and twenty-five steps cut into the wall, into a chamber system that continues several hundred metres further and is among the deepest accessible caves in North Africa.',
    'The park also has the Ras el-Oued waterfalls, the Oued Zireg gorges, and a circuit road round the Jebel Tazekka through cork oak, holm oak and the cedar stand at the top, which makes a loop from Taza of around a hundred and twenty kilometres and takes most of a day.'
  ],
  see: [
    { n: 'The Friouato cave',
      d: 'A hundred and seventy metre shaft descended by six hundred and twenty-five steps, among the deepest accessible in North Africa.' },
    { n: 'The cedar stand',
      d: 'A relict Atlas cedar forest at the top of the Jebel Tazekka, which is why the park was created in 1950.' },
    { n: 'The circuit road',
      d: 'Around a hundred and twenty kilometres from Taza through cork oak and cedar, which takes most of a day.' },
    { n: 'Ras el-Oued',
      d: 'Waterfalls on the park’s edge, substantial in spring and much reduced by late summer.' },
    { n: 'The Oued Zireg gorges',
      d: 'Limestone gorges on the northern side of the massif, with a road through them.' },
    { n: 'Taza',
      d: 'The town below, with a medina on a ridge, an Almohad mosque and very few visitors.' }
  ],
  when: 'April to June and September to November. The cave needs sturdy footwear and a torch in any season.',
  stay: 'A full day.',
  move: 'By car from Taza, which is on the Fes to Oujda railway.',
  eat: 'Taza, or carry food for the circuit.'
},

'OUJ-berkane': {
  intro: [
    'Berkane sits on the plain below the Beni Snassen between Oujda and the Mediterranean, and it is an agricultural town: clementines, which the plain grows in very large quantity, and olives, which have their own appellation and produce an oil considered among the best in Morocco.',
    'The Moulouya is the river that waters it, Morocco’s second longest at around five hundred kilometres, which rises in the Middle Atlas and reaches the Mediterranean west of Saidia through a delta that is a Ramsar wetland with dunes, lagoons and a substantial bird population.',
    'The town itself is modern and unremarkable; what the district has is the agriculture, the gorges of the Beni Snassen immediately north, the Moulouya delta and the Zegzel valley, and an olive and citrus festival that marks the harvest. It is a working corner of Morocco that almost no visitor reaches.'
  ],
  see: [
    { n: 'The olive oil',
      d: 'Berkane has its own appellation and the oil is among the best in Morocco, sold at the presses.' },
    { n: 'The clementine orchards',
      d: 'Across the plain, harvested from November, which is the district’s main crop.' },
    { n: 'The Moulouya delta',
      d: 'A Ramsar wetland with dunes and lagoons at the river mouth, with a large bird population.' },
    { n: 'The Zegzel gorge',
      d: 'North into the Beni Snassen, with terraced orchards between gorge walls.' },
    { n: 'The harvest festival',
      d: 'Marking the olive and citrus seasons, which is a local rather than a visitor event.' },
    { n: 'The Moulouya',
      d: 'Morocco’s second longest river at around five hundred kilometres, from the Middle Atlas to the Mediterranean.' }
  ],
  when: 'November to March for the harvests. Spring for the blossom.',
  stay: 'Half a day.',
  move: 'By car or bus from Oujda, under an hour.',
  eat: 'Local restaurants with the Berkane oil and the eastern cooking.'
},

'OUJ-debdou': {
  intro: [
    'Debdou is a small town in the hills south of Taourirt in eastern Morocco, sitting below a cliff with a spring at its foot, and it had one of the oldest and most significant Jewish communities in Morocco, descended from refugees from Seville who arrived in 1391.',
    'At its height the community was a majority of the town, with several synagogues and a reputation across the region for rabbinical learning, and the Cohen-Scali family of Debdou produced scholars known throughout the Maghreb. Almost all of the community emigrated to Israel and France in the 1950s and 1960s.',
    'What is there now is a quiet town with the mellah quarter still standing, a Jewish cemetery on the slope that receives occasional visits from descendants, a spring, a ruined kasbah above and a position in green hills that gets no visitors at all. It is three hours from Oujda and Fes.'
  ],
  see: [
    { n: 'The mellah',
      d: 'The Jewish quarter still standing, from a community descended from 1391 refugees from Seville.' },
    { n: 'The cemetery',
      d: 'On the slope above the town, maintained, which receives occasional visits from descendants.' },
    { n: 'The spring',
      d: 'At the foot of the cliff, which is why the town is where it is, with a small oasis round it.' },
    { n: 'The kasbah',
      d: 'Ruined, above the town, with the hills and the plain beyond.' },
    { n: 'The rabbinical history',
      d: 'Debdou produced scholars known across the Maghreb, which is why the town mattered.' },
    { n: 'The emptiness',
      d: 'Three hours from anywhere with effectively no visitors, which is the condition of the whole district.' }
  ],
  when: 'April to June and September to November.',
  stay: 'Two hours.',
  move: 'By car from Taourirt, forty minutes, which is on the Fes to Oujda railway.',
  eat: 'Simple places in the town.'
},

'DAK-dakhla-lagoon': {
  intro: [
    'The Dakhla lagoon is around forty kilometres long and up to twelve wide, formed behind a peninsula on the Atlantic coast of Western Sahara, and it is among the best flat-water kitesurfing venues in the world: shallow, warm, and with a wind that blows from the north at twenty to thirty knots for around three hundred days a year.',
    'That wind is the trade wind accelerated along the coast, and it is reliable enough that the kitesurfing season is essentially the whole year. The lagoon has standing depth over large areas, which makes it the place beginners are taken, and it has flat water for freestyle and a wave at the lagoon mouth.',
    'There are around twenty camps along the lagoon shore, from basic to expensive, almost all of them built round kitesurfing, plus oyster farms in the lagoon, a resident population of about a thousand flamingos and, at the northern end, dunes running down to the water.'
  ],
  see: [
    { n: 'The kitesurfing',
      d: 'Flat shallow water with twenty to thirty knots for around three hundred days a year, among the best anywhere.' },
    { n: 'The flamingos',
      d: 'A resident population of around a thousand in the lagoon, which stand in the shallows the kiters ride past.' },
    { n: 'The oyster farms',
      d: 'In the lagoon, producing a large share of Moroccan oysters, sold at the camps and in the town.' },
    { n: 'The dunes',
      d: 'Running down to the water at the northern end, which is where the lagoon meets the desert.' },
    { n: 'The camps',
      d: 'Around twenty along the shore, from basic to expensive, almost all built round the kitesurfing.' },
    { n: 'The lagoon mouth',
      d: 'Where the wave breaks for surfing and more advanced kiting, at the northern end.' }
  ],
  when: 'Year round, which is the point. March to October has the strongest wind.',
  stay: 'A week if you kite.',
  move: 'Fly to Dakhla, two and a half hours from Casablanca, then half an hour to the camps.',
  eat: 'Camp food, oysters from the lagoon and fish from the Atlantic, which is abundant here.'
},

'DAK-white-dune': {
  intro: [
    'The White Dune is a crescent of pale sand on the eastern shore of the Dakhla lagoon, around thirty kilometres from the town, which at low tide stands as an island in shallow water and at high tide is surrounded by it.',
    'It is the standard excursion from the Dakhla camps: a drive along the lagoon, a walk or wade out to the dune, a climb to the crest and a view back over the water with the desert behind. The contrast of white sand, turquoise shallow water and nothing else is the whole attraction.',
    'Nearby are hot springs at Asmaa, where water comes out at around forty degrees into a concrete pool in the middle of open desert, and the Dragon Island in the lagoon, which is a rock outcrop reachable at low tide. All three are usually done as one half-day trip from the camps.'
  ],
  see: [
    { n: 'The dune',
      d: 'A crescent of pale sand in the lagoon shallows, an island at low tide and surrounded at high.' },
    { n: 'The crest view',
      d: 'Back over turquoise shallows with the desert behind, which is the reason to climb it.' },
    { n: 'The Asmaa hot springs',
      d: 'Water at around forty degrees into a concrete pool in open desert, which is a strange thing to find here.' },
    { n: 'Dragon Island',
      d: 'A rock outcrop in the lagoon reachable at low tide, with shellfish on the rocks.' },
    { n: 'The tides',
      d: 'Which decide whether you walk or wade to the dune, so the timing of the trip matters.' },
    { n: 'The half-day trip',
      d: 'Dune, springs and island together, which is how the camps run it.' }
  ],
  when: 'Year round. Check the tide times with the camp before setting out.',
  stay: 'Half a day.',
  move: 'Half an hour to an hour by four-wheel drive from the Dakhla camps.',
  eat: 'Carry food, or a picnic arranged by the camp.'
},

'DAK-dakhla-town': {
  intro: [
    'Dakhla is at the end of a forty-kilometre peninsula in Western Sahara, a territory whose status is disputed between Morocco, which administers it, and the Sahrawi independence movement, and that dispute is the background to anything said about the place.',
    'The town was Villa Cisneros, a Spanish colonial settlement founded in 1884 and the capital of Spanish Sahara, and the Spanish period left a cathedral, a fort and a street grid. Morocco took control in 1979 and has invested heavily since, and the town has grown fast on fishing, tourism and public spending.',
    'What it has for a visitor is the lagoon on one side and the open Atlantic on the other, an enormous fishing industry landing a very large share of the Moroccan catch, oysters, a corniche and a position that is the gateway to Mauritania two hundred and fifty kilometres south.'
  ],
  see: [
    { n: 'The fishing port',
      d: 'Landing a very large share of the Moroccan catch, with an auction and grills on the quay.' },
    { n: 'The Spanish buildings',
      d: 'A cathedral, a fort and a street grid from the Villa Cisneros period, which founded the town in 1884.' },
    { n: 'The corniche',
      d: 'Along the lagoon side, which is where the town walks in the evening.' },
    { n: 'The oysters',
      d: 'Farmed in the lagoon and sold cheaply in the town, which is the local speciality.' },
    { n: 'The peninsula',
      d: 'Forty kilometres with lagoon on one side and open Atlantic on the other, which is the town’s whole geography.' },
    { n: 'The Mauritanian border',
      d: 'Two hundred and fifty kilometres south, which makes Dakhla a staging point for overland West Africa.' }
  ],
  when: 'Year round. The climate here is steady and warm with constant wind.',
  stay: 'A night, usually before or after the lagoon camps.',
  move: 'Fly to Dakhla, two and a half hours from Casablanca, or twenty hours by bus from Agadir.',
  eat: 'Oysters, fish, and camel meat, which is eaten in the far south and is worth trying.'
},

'DAK-plage-foum-labouir': {
  intro: [
    'Foum Labouir, also called Foum el Bouir, is a beach on the ocean side of the Dakhla peninsula, around twenty kilometres from the town, and it is where the serious surfing is: a right-hand point break over rock that works on north-west swell and is among the better waves in the far south.',
    'It is a different proposition from the lagoon on the other side of the peninsula. The ocean side has cold Canary current water, substantial swell, strong currents and no shelter whatever, and the wind that makes the lagoon ideal for kitesurfing makes the ocean side rough.',
    'There is a camp at the beach and nothing else. The coast either side of it is open Atlantic shore backed by desert for hundreds of kilometres, with cliffs, a few fishing shacks and no settlement, which is as empty as coastline gets in Morocco.'
  ],
  see: [
    { n: 'The point break',
      d: 'A right-hander over rock on north-west swell, among the better waves in the far south.' },
    { n: 'The ocean side',
      d: 'Cold water, substantial swell and strong currents, which is the opposite of the lagoon behind it.' },
    { n: 'The emptiness',
      d: 'Open Atlantic shore backed by desert for hundreds of kilometres with no settlement.' },
    { n: 'The camp',
      d: 'One at the beach, surf-oriented, which is the entire infrastructure.' },
    { n: 'The cliffs',
      d: 'Along the coast either side, with fishing shacks at the bottom of a few of them.' },
    { n: 'The contrast',
      d: 'Twenty minutes from the flat-water lagoon and a completely different coast.' }
  ],
  when: 'October to April for the swell. The wind blows year round.',
  stay: 'Two or three nights if you surf.',
  move: 'Half an hour by four-wheel drive from Dakhla.',
  eat: 'The camp, or carry food. There is nothing else.'
},

'DAK-imlili': {
  intro: [
    'The Imlili sebkha is a salt flat in the desert around a hundred and fifty kilometres north of Dakhla, and in it are around a hundred and sixty small permanent pools, some only a metre or two across, which hold saltwater fish including a population of mouthbrooder cichlids.',
    'How they got there is the interesting part. The current reading is that the pools are a relict of a marine connection and that the fish have been isolated in them for a very long time, surviving in a few cubic metres of water in the middle of a desert at temperatures and salinities that should not permit it.',
    'The sebkha is a scientific curiosity rather than a conventional sight: a flat white plain with pools in it and nothing else for a long way in any direction, reached by four-wheel drive, and visited mainly by researchers and by Dakhla camps running a day trip. It is a long way for a set of small pools and it is genuinely remarkable.'
  ],
  see: [
    { n: 'The pools',
      d: 'Around a hundred and sixty permanent saltwater pools in a desert salt flat, some only a metre across.' },
    { n: 'The fish',
      d: 'Mouthbrooder cichlids isolated in a few cubic metres of water, surviving salinities that should not permit it.' },
    { n: 'The sebkha',
      d: 'A flat white plain with nothing else on it for a long way in any direction.' },
    { n: 'The science',
      d: 'A relict marine connection is the current explanation, and the site is studied for exactly that reason.' },
    { n: 'The journey',
      d: 'Four-wheel drive across hammada from Dakhla, which is most of the day.' },
    { n: 'The expectations',
      d: 'A long way for a set of small pools, which is the honest position and which is also why it is memorable.' }
  ],
  when: 'October to April. Summer temperatures make the drive uncomfortable and the site hostile.',
  stay: 'A full day from Dakhla.',
  move: 'Four-wheel drive, around two hours each way, arranged through a Dakhla camp or operator.',
  eat: 'Carry everything. There is nothing between Dakhla and the sebkha.'
},

'DAK-laayoune': {
  intro: [
    'Laayoune is the largest city in Western Sahara, with around two hundred and twenty thousand people, and it was founded by the Spanish in 1938 as the administrative centre of their Saharan territory. It is now the administrative capital of the Moroccan-controlled area.',
    'The territory’s status is disputed between Morocco and the Polisario Front, which declared the Sahrawi Arab Democratic Republic in 1976, and the United Nations has run a mission here since 1991 under a ceasefire that was intended to lead to a referendum which has never been held. The MINURSO presence is visible in the city.',
    'For a visitor there is a Spanish colonial quarter, a large modern city built since 1975, the Saqia el-Hamra riverbed and the Foum el Oued beach twenty-five kilometres west, plus the Khat Tafouna dunes. It is a long way from anywhere and is primarily a stopping point between Agadir and Dakhla.'
  ],
  see: [
    { n: 'The Spanish quarter',
      d: 'Built from 1938 as the administrative centre of Spanish Sahara, with a cathedral and 1940s buildings.' },
    { n: 'Place du Mechouar',
      d: 'The large ceremonial square, which is the centre of the modern Moroccan city.' },
    { n: 'Foum el Oued',
      d: 'A beach twenty-five kilometres west at the mouth of the Saqia el-Hamra, which is where the city swims.' },
    { n: 'The Saqia el-Hamra',
      d: 'The dry riverbed running through the region, which gave the northern half of the territory its Spanish name.' },
    { n: 'The MINURSO presence',
      d: 'The UN mission, here since 1991 under a ceasefire, which is visible in the city and worth understanding.' },
    { n: 'The Khat Tafouna dunes',
      d: 'Sand near the city, which is the nearest desert landscape of that kind.' }
  ],
  when: 'October to April. The climate is hot, dry and windy year round.',
  stay: 'A night as a stopping point.',
  move: 'Fly to Laayoune, or by bus from Agadir or Dakhla, which are long journeys.',
  eat: 'Fish from Foum el Oued, camel meat and the Saharan tea ritual, which is taken seriously here.'
},

'DAK-tarfaya': {
  intro: [
    'Tarfaya is a small town on the Atlantic at the northern edge of Western Sahara, opposite the Canary Islands, and it was Cape Juby, a Spanish enclave and then a staging post for the Aéropostale airmail service between France and Senegal in the 1920s.',
    'Antoine de Saint-Exupéry was the station chief here from 1927 to 1929, flying the mail route and negotiating with local tribes for the release of downed pilots, and he wrote Southern Mail here and drew on the experience for The Little Prince. There is a museum to him in the town and a monument on the shore.',
    'The other thing on the shore is Casa del Mar, a Scottish-built trading house of 1882 standing in the water a hundred metres offshore, now a ruin reachable at low tide, which was put up by a merchant named Donald Mackenzie trading with the interior and is the town’s most photographed structure.'
  ],
  see: [
    { n: 'Casa del Mar',
      d: 'A Scottish trading house of 1882 standing in the water offshore, now a ruin reachable at low tide.' },
    { n: 'The Saint-Exupéry museum',
      d: 'On his time as station chief here from 1927 to 1929, with Aéropostale material and his writing.' },
    { n: 'The Aéropostale history',
      d: 'A staging post on the France to Senegal airmail route, which is why the town mattered in the 1920s.' },
    { n: 'The monument',
      d: 'An aircraft on the shore commemorating the mail service and the pilots who flew it.' },
    { n: 'The Canary Islands',
      d: 'Visible across the water on clear days, around a hundred kilometres west.' },
    { n: 'The Khnifiss lagoon',
      d: 'Forty minutes north: a Ramsar wetland with flamingos and a long sand spit, the largest lagoon in the Sahara.' }
  ],
  when: 'October to April. Constant wind and cold Canary current water year round.',
  stay: 'Half a day.',
  move: 'By car or bus on the Agadir to Laayoune road, which is a long drive either way.',
  eat: 'Fish in the town, which is landed here and is cheap.'
}
};

/* Look-up used by the place page. */
function maGuide(id){ return MA_GUIDE[id] || null; }
function maGuideCount(){ return Object.keys(MA_GUIDE).length; }
