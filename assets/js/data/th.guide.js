/* ===========================================================
   THAILAND — the written guides

   One entry per place: three paragraphs of introduction, six
   things to see, and the four practical lines the place page
   renders as a table. Loaded on demand by core/lazy.js rather
   than on first paint, because it is large and almost nobody
   opens every place.

   TH_WIKI is the override list for the photo lookup: the
   title to ask Wikipedia for when the place name alone would
   land on the wrong article or on a disambiguation page.
   =========================================================== */

const TH_WIKI = {
  'AYU-maeklong':            'Maeklong Railway Market',
  'BKK-chao-phraya':         'Chao Phraya River',
  'BKK-chinatown':           'Yaowarat Road',
  'BKK-grand-palace':        'Grand Palace',
  'BKK-khlong-boats':        'Thonburi',
  'BKK-wat-mahathat-amulet': 'Wat Mahathat Yuwaratrangsarit',
  'CHG-ban-salak-phet':      'Ko Chang district',
  'CHG-ko-kut':              'Ko Kut',
  'CHM-bua-thong':           'Bua Thong Waterfalls',
  'CHM-chiang-mai-old-city': 'Chiang Mai',
  'CHM-sunday-walking-street': 'Chiang Mai',
  'CRI-doi-mae-salong-tea':  'Mae Salong',
  'CRI-golden-triangle':     'Golden Triangle (Southeast Asia)',
  'HUA-phraya-nakhon':       'Phraya Nakhon Cave',
  'ISN-prasat-sdok':         'Prasat Sikhoraphum',
  'ISN-red-lotus-sea':       'Nong Han Kumphawapi',
  'ISN-surin-elephants':     'Surin province',
  'KAN-bridge-kwai':         'Bridge over the River Kwai',
  'KAN-elephants-kan':       'Kanchanaburi province',
  'KRB-four-islands':        'Ko Poda',
  'KRB-khlong-root':         'Krabi province',
  'MHS-doi-mae-u-kho':       'Khun Yuam district',
  'MHS-su-tong-pae':         'Mae Hong Son province',
  'PAT-khao-kitchakut':      'Khao Khitchakut National Park',
  'PAT-rayong-beaches':      'Rayong province',
  'PAT-sanctuary-of-truth':  'Sanctuary of Truth',
  'PHU-ao-phang-nga-kayak':  'Ao Phang Nga National Park',
  'PHU-ao-po-mangrove':      'Ao Phang Nga National Park',
  'PHU-big-buddha-phuket':   'Big Buddha (Phuket)',
  'PHU-james-bond-island':   'Khao Phing Kan',
  'PHU-naithon':             'Sirinat National Park',
  'PHU-phuket-old-town':     'Phuket (city)',
  'PHU-similan':             'Similan Islands',
  'PHU-surin-islands':       'Mu Ko Surin National Park',
  'SAM-big-buddha':          'Ko Samui',
  'SAM-sail-rock':           'Ko Pha Ngan',
  'SUK-sawankhalok-kilns':   'Si Satchanalai',
  'SUK-tak-bhumibol':        'Bhumibol Dam',
  'TRG-ko-mook':             'Ko Muk'
};

const TH_GUIDE = {
'BKK-grand-palace': {
  intro: [
    'The Grand Palace was begun in 1782, when Rama I moved the capital across the river from Thonburi and wanted a seat that would stand comparison with the Ayutthaya the Burmese had destroyed fifteen years earlier. It stayed the royal residence until 1925 and is still used for coronations and for lying in state.',
    'What you walk into is not one building but a walled town of them, and the architectural styles do not match on purpose. The Chakri Maha Prasat of 1882 has an Italianate body under a Thai roof, which the king commissioned from a British architect and then insisted on topping in the Siamese manner. The effect is strange and entirely deliberate.',
    'It is also the most crowded place in Thailand. By ten in the morning the queue for the ticket office runs along the wall and the routes through the compound move at shuffling pace. The gates open at half past eight and the first forty minutes are a different experience from the rest of the day.'
  ],
  see: [
    { n: 'The Chakri Maha Prasat',
      d: 'The 1882 throne hall: European below, Thai above, because the king overruled his architect on the roof.' },
    { n: 'The Dusit Maha Prasat',
      d: 'The oldest hall in the compound, in pure Ayutthaya style, where kings lie in state.' },
    { n: 'The Emerald Buddha temple',
      d: 'Inside the same walls and included in the ticket. See the separate entry; most people do both in one visit.' },
    { n: 'The Boromabiman Hall',
      d: 'The residence Rama VI through Rama VIII actually used, in French neoclassical, visible from outside.' },
    { n: 'The Ramakien murals',
      d: 'Running the whole 178 panels of the cloister wall, telling the Thai Ramayana, and almost entirely ignored by visitors.' },
    { n: 'The dress code at the gate',
      d: 'Shoulders and knees covered, no see-through fabric, no vests. They hire out cover-ups and the queue for that is long.' }
  ],
  when: 'November to February for the weather. Any month at half past eight rather than at ten.',
  stay: 'Two to three hours, including Wat Phra Kaew.',
  move: 'Chao Phraya express boat to Tha Chang pier, which is far better than a taxi into the old city.',
  eat: 'Nothing good inside. Tha Tien and the lanes behind Wat Pho, ten minutes south.'
},

'BKK-wat-phra-kaew': {
  intro: [
    'Wat Phra Kaew is the royal chapel inside the Grand Palace walls, and unlike every other major temple in Thailand it has no monks living in it. It was built to house one object: a figure of the Buddha sixty-six centimetres high, carved from a single piece of green jadeite rather than emerald, which is the single most venerated thing in the country.',
    'Its history is a record of who held power in mainland Southeast Asia. It was found in Chiang Rai in 1434 when lightning cracked the plaster off it, taken to Lampang, then Chiang Mai, then carried off to Luang Prabang and Vientiane by a Lao king, and brought back by the general who became Rama I in 1778. Possession of it conferred legitimacy, which is why it moved so often.',
    'The king changes its costume himself three times a year, at the start of the hot, rainy and cool seasons. There are three gold outfits and the ceremony is performed by the monarch in person, which tells you how the relationship between the crown and this object is understood.'
  ],
  see: [
    { n: 'The Emerald Buddha',
      d: 'High on its gilded throne and smaller than every photograph suggests. No photographs inside the bot.' },
    { n: 'The seasonal costumes',
      d: 'Changed by the king three times a year. The two not in use are displayed in the Queen Sirikit Museum of Textiles.' },
    { n: 'The yaksha guardians',
      d: 'Twelve five-metre demons from the Ramakien holding up the gate posts, each a named character.' },
    { n: 'Phra Si Rattana Chedi',
      d: 'The gold Sri Lankan-style stupa on the upper terrace, holding a relic of the Buddha’s breastbone.' },
    { n: 'The model of Angkor Wat',
      d: 'Commissioned by Rama IV when Cambodia was a Siamese vassal, and a piece of nineteenth-century politics in stone.' },
    { n: 'The cloister murals',
      d: 'The Ramakien in 178 panels, repainted every reign, which is where to go when the terraces are full.' }
  ],
  when: 'Open 08:30 to 15:30, last entry 15:30. Closed occasionally for state ceremonies without notice.',
  stay: 'An hour inside the chapel grounds.',
  move: 'Same ticket and same gate as the Grand Palace.',
  eat: 'Afterwards, at Tha Tien or in Tha Maharaj by the river.'
},

'BKK-wat-pho': {
  intro: [
    'Wat Pho is older than Bangkok. It existed as a monastery before Rama I rebuilt it in 1788 as his capital’s first great temple, and it holds more Buddha images than any other temple in the country, about a thousand of them, many brought from the ruins of Ayutthaya and Sukhothai.',
    'The reclining Buddha was added by Rama III in 1832 and is forty-six metres long and fifteen high, which means you can never see it all at once; you walk down its length in a hall built exactly around it. The soles of the feet are three metres tall and inlaid with mother-of-pearl in 108 panels showing the auspicious characteristics by which a Buddha is identified.',
    'Rama III also made it a public university. He had treatises on medicine, astrology, literature and massage carved into stone tablets and set into the walls so that anyone literate could learn from them, at a time when there were no books to speak of. The massage school that grew out of that is still here, still teaching, and still working on visitors for about four hundred baht an hour.'
  ],
  see: [
    { n: 'The reclining Buddha',
      d: 'Forty-six metres, gold leaf over brick and plaster, in a hall that was built around it.' },
    { n: 'The mother-of-pearl feet',
      d: 'Three metres tall, inlaid with 108 panels of the lakshana, the marks of a Buddha.' },
    { n: 'The 108 bronze bowls',
      d: 'Down the length of the hall. Buy a bowl of coins and drop one in each; the sound is the point.' },
    { n: 'The massage school',
      d: 'The founding institution of Thai massage, in the compound, open to walk-ins and considerably cheaper than a hotel spa.' },
    { n: 'The four royal chedis',
      d: 'For the first four Chakri kings, in coloured tile, in a courtyard most visitors walk straight past.' },
    { n: 'The medicine inscriptions',
      d: 'Carved stone tablets on the walls, listed by UNESCO as documentary heritage in 2011.' }
  ],
  when: 'Open 08:00 to 18:30. Early morning, before the Grand Palace crowd walks round the corner.',
  stay: 'An hour and a half, or three with a massage.',
  move: 'Ten minutes on foot from the Grand Palace. Tha Tien pier is at the end of the street.',
  eat: 'The lanes around Tha Tien pier, which are full of small places and a good deal cheaper than the palace end.'
},

'BKK-wat-arun': {
  intro: [
    'Wat Arun stands on the Thonburi bank and is named for Aruna, the Indian god of dawn, which is one of the better pieces of misdirection in Thai tourism: it faces east, so the sun rises behind it and the light is on the back. The time to look at it is late afternoon and dusk, from the far side of the river.',
    'The central prang is about seventy metres high and is Khmer in form rather than Thai, which was a deliberate reach back past Ayutthaya to Angkor. It was raised to that height by Rama II and Rama III in the 1820s and 1840s, on the site of a temple that had briefly held the Emerald Buddha when Thonburi was the capital.',
    'The surface is the thing. It is covered in broken Chinese porcelain, millions of fragments, which arrived in Bangkok as ballast in trading junks and would otherwise have been thrown away. Close up it is floral patterns and figures; from across the river it reads as a single pale shimmer. The 2013 to 2017 restoration cleaned it back to that paleness and was criticised for it until people got used to it.'
  ],
  see: [
    { n: 'The central prang',
      d: 'Seventy metres of Khmer-form tower, climbable to the second terrace on very steep steps.' },
    { n: 'The porcelain surface',
      d: 'Broken Chinese ceramic set into the stucco, ballast from trading ships, laid out as flowers and figures.' },
    { n: 'The view from the terrace',
      d: 'Up and down the Chao Phraya, with the Grand Palace opposite. Worth the climb and the steps are no joke.' },
    { n: 'The ordination hall',
      d: 'Behind the prang and usually empty, with a Buddha image whose base holds Rama II’s ashes.' },
    { n: 'From the opposite bank at dusk',
      d: 'The floodlights come on about seven. Every riverside bar on the Bangkok side exists for this.' },
    { n: 'The cross-river ferry',
      d: 'Four baht from Tha Tien, running constantly, and the correct way to arrive.' }
  ],
  when: 'Open 08:00 to 18:00. Best at four in the afternoon, or seen lit from the far bank after seven.',
  stay: 'An hour.',
  move: 'Cross-river ferry from Tha Tien pier, which takes three minutes.',
  eat: 'The riverside places on the Bangkok bank, which charge for the view and are worth it once.'
},

'BKK-chatuchak': {
  intro: [
    'Chatuchak covers thirty-five acres and holds somewhere around fifteen thousand stalls, which makes it one of the largest markets in the world. It runs on Saturday and Sunday, from about nine until six, and perhaps two hundred thousand people pass through it on a good weekend.',
    'It is organised into twenty-seven numbered sections and a grid of alphabetical alleys, and nobody navigates it successfully on a first visit. The practical approach is to pick two or three sections, find them on the map boards, and accept that you will not see the rest. Plants are in sections three and four, antiques in twenty-six, ceramics in eleven, clothing across most of the middle.',
    'It is also extremely hot. The alleys are covered but not air conditioned and by one in the afternoon the whole thing is working at about thirty-five degrees. Going at nine, when the shutters are still coming up, is a genuinely different experience, and the air-conditioned JJ Mall next door is where to retreat to.'
  ],
  see: [
    { n: 'Sections 2 to 4, the plants',
      d: 'Orchids, bonsai and garden stock, which is where Bangkok itself shops and which runs on Wednesday and Thursday too.' },
    { n: 'Section 26, the antiques',
      d: 'Genuine old Thai and Burmese pieces mixed with a great deal that is not, and the dealers know the difference.' },
    { n: 'Section 7, art and ceramics',
      d: 'Working artists and small studios rather than factory output, in the quieter northwest corner.' },
    { n: 'The food alleys',
      d: 'Scattered through, with coconut ice cream in a bun as the thing people queue for.' },
    { n: 'The clock tower',
      d: 'The one landmark visible above the roofs, and the only reliable way to work out where you are.' },
    { n: 'Or Tor Kor market opposite',
      d: 'Across the road: a premium fresh-produce market, air conditioned, and better for fruit than anything inside Chatuchak.' }
  ],
  when: 'Saturday and Sunday, 09:00 to 18:00. Plants also Wednesday and Thursday. Go at nine.',
  stay: 'Three hours, which is as long as most people last.',
  move: 'MRT to Kamphaeng Phet, which comes up inside the market, or BTS to Mo Chit.',
  eat: 'Inside, in the food alleys, or Or Tor Kor across the road for something better.'
},

'BKK-chinatown': {
  intro: [
    'Yaowarat has been the Chinese quarter since 1782, when Rama I moved the existing Chinese community out of the site he wanted for the Grand Palace and gave them this stretch of land instead. Teochew merchants from Guangdong settled it, and the street names, the clan associations and the gold shops all date from that migration.',
    'By day it is a wholesale and retail district: gold traded by weight at prices posted on the window, dried goods, hardware, paper offerings for the dead. The lanes off the main road, Soi Nana and Soi Issaranuphap in particular, are where the older trades survive, and Sampeng Lane is a textile and trinket market a metre and a half wide.',
    'At about six the street kitchens come out and the character of the place changes entirely. Charcoal grills go up on the pavement, the woks start, and queues form at specific stalls that have been there for decades. It is the best street food in Bangkok and arguably in Asia, and the practical difficulty is choosing.'
  ],
  see: [
    { n: 'The evening street kitchens',
      d: 'From about six on Yaowarat Road itself. Crab omelette, kway chap, oyster omelette, and queues that tell you which is which.' },
    { n: 'Soi Issaranuphap',
      d: 'The lane of dried goods, funeral paper and medicinal herbs, which is the Chinatown that is not about dinner.' },
    { n: 'Wat Traimit',
      d: 'Holding a five-and-a-half-tonne solid gold Buddha, hidden under plaster for two centuries and found by accident in 1955.' },
    { n: 'Sampeng Lane',
      d: 'A wholesale alley too narrow for two people and a trolley, which does not stop the trolleys.' },
    { n: 'The gold shops',
      d: 'Red and gold fronts the length of Yaowarat, trading by weight at the posted daily price.' },
    { n: 'Talat Noi, south of the road',
      d: 'The car-parts and coffee quarter below Chinatown, which is where the photographs now come from.' }
  ],
  when: 'Evenings, from six. Avoid Chinese New Year unless the crowd is the point.',
  stay: 'An evening, and most of it standing up.',
  move: 'MRT to Wat Mangkon, which opened in 2019 and changed how easy this is.',
  eat: 'That is the entire reason to come. Pick a stall with a queue of Thai-Chinese customers.'
},

'BKK-khao-san': {
  intro: [
    'Khao San Road is three hundred metres long and has an outsized place in the history of independent travel. It became a backpacker street in the early 1980s, when the guesthouses that had opened for the overland crowd multiplied, and by the 1990s it was the first and last stop for a particular kind of journey across Asia.',
    'That version of it has largely gone. The cheap guesthouses have become hostels and boutique hotels, the second-hand bookshops have closed, and the trade in fake student cards and bus tickets to Vang Vieng has thinned out. What replaced it is a Thai night out as much as a foreign one: a large proportion of the people drinking here on a Saturday are Bangkok students.',
    'It is best understood as a spectacle rather than a destination. The pedestrianised street from about seven is pad thai carts, scorpion-on-a-stick vendors who make their living from photographs, hair braiders, and sound systems competing from both sides. Rambuttri, the quieter crescent one street north, is where most people actually end up sitting.'
  ],
  see: [
    { n: 'Soi Rambuttri',
      d: 'One street north and the civilised version: tables under trees, the same food, a third of the volume.' },
    { n: 'The pad thai carts',
      d: 'Thip Samai is ten minutes away and is the one worth walking to; the carts on the street itself are fine.' },
    { n: 'Wat Chana Songkhram',
      d: 'A working temple in the middle of all this, with a quiet courtyard that most of the street never enters.' },
    { n: 'The tailors and tattooists',
      d: 'Both long-standing fixtures, both varying enormously in quality, both worth researching before committing.' },
    { n: 'Phra Athit pier',
      d: 'Five minutes west: the express boat stop, and the quickest way out to the rest of the old city.' },
    { n: 'The Songkran water fight',
      d: 'In April this street is the epicentre and is closed to everything but water. Enormous fun, and not optional if you are here.' }
  ],
  when: 'Evenings. April during Songkran if the chaos appeals.',
  stay: 'An evening, or a night if you are staying here.',
  move: 'No BTS or MRT nearby. Chao Phraya boat to Phra Athit, or a long walk from Sam Yot.',
  eat: 'Thip Samai for pad thai, ten minutes southeast, which has been doing it since 1966.'
},

'BKK-jim-thompson': {
  intro: [
    'Jim Thompson was an American architect who came to Thailand with the OSS at the end of the war, stayed, and rebuilt the Thai silk industry almost single-handedly. He found weavers in the Ban Krua Muslim quarter across the canal, organised them, insisted on colourfast dyes, and sold the result to Broadway and to Vogue.',
    'The house is six traditional teak buildings brought from Ayutthaya and Ban Krua and assembled on this site in 1959, raised on stilts in the old manner, with the walls turned inside out so that the smooth face shows internally, which was his own idea. It holds his collection of Southeast Asian art, much of it Burmese and Cambodian, and it is arranged as he left it.',
    'He left it on 26 March 1967, walking out of a bungalow in the Cameron Highlands in Malaysia for an afternoon stroll, and was never seen again. The disappearance has attracted every theory from a tiger to the CIA, none of them supported. The house became a museum and the silk company still trades.'
  ],
  see: [
    { n: 'The six assembled houses',
      d: 'Brought from Ayutthaya and across the klong, raised on stilts, with the wall panels reversed.' },
    { n: 'The art collection',
      d: 'Burmese, Cambodian and Thai pieces, including Bencharong porcelain and a seventeenth-century Buddha.' },
    { n: 'The guided tour',
      d: 'Compulsory and included, in several languages, about forty minutes and genuinely good.' },
    { n: 'The garden',
      d: 'Dense tropical planting on a small plot beside the canal, which is where the house gets its quiet from.' },
    { n: 'Ban Krua across the water',
      d: 'The Cham Muslim weaving quarter he recruited from, where a few looms are still working.' },
    { n: 'The silk shop',
      d: 'The company he founded, still selling, at prices that reflect the brand rather than the market.' }
  ],
  when: 'Open 10:00 to 18:00 daily, last tour 17:00. Any season; it is largely indoors.',
  stay: 'An hour and a half.',
  move: 'BTS to National Stadium, then five minutes on foot down Soi Kasemsan 2.',
  eat: 'The house restaurant is good. Otherwise the MBK food court, five minutes away, which is better than it sounds.'
},

'BKK-wat-saket': {
  intro: [
    'The Golden Mount is an artificial hill, and the reason it exists is a failure. Rama III started building an enormous chedi here in the 1820s; the soft Bangkok ground could not hold it and the whole thing collapsed into a mud mound. It sat as a ruin for decades until Rama V built a smaller chedi on top of the rubble and planted the slope.',
    'Three hundred and forty-four steps spiral up around the outside, past memorial plaques and small shrines and a row of bells that visitors ring on the way. The climb is gentle rather than hard, in shade most of the way, and takes about ten minutes at a slow pace.',
    'At the top is the only genuine view over the old city, because Rattanakosin has a height limit and nothing else rises above the rooftops. You can see the Grand Palace, Wat Arun across the river, the Democracy Monument and, on a clear evening, a long way east into modern Bangkok. It is at its best about an hour before sunset.'
  ],
  see: [
    { n: 'The 344 steps',
      d: 'Spiralling up the outside in shade, past shrines and memorial plaques, with bells to ring on the way.' },
    { n: 'The view from the terrace',
      d: 'The only one over old Bangkok, because the height limit in Rattanakosin keeps everything else down.' },
    { n: 'The gold chedi',
      d: 'Holding a relic of the Buddha given by the British Indian government in 1899, which is why it was built.' },
    { n: 'The cemetery below',
      d: 'Where eighty thousand plague and cholera dead were brought in the eighteenth century, and where vultures once gathered.' },
    { n: 'The November temple fair',
      d: 'Loi Krathong week, when the mount is wrapped in red cloth and the whole hill is strung with lights.' },
    { n: 'Wat Saket itself',
      d: 'The working temple at the foot of the hill, which almost everyone climbs straight past.' }
  ],
  when: 'Open 07:00 to 19:00. An hour before sunset for the light and the temperature.',
  stay: 'An hour.',
  move: 'No rail nearby. Klong boat to Phan Fa Lilat pier, which is a two-minute walk, or a taxi.',
  eat: 'The lanes around Soi Nava on the way down, or Thipsamai pad thai ten minutes away.'
},

'BKK-chao-phraya': {
  intro: [
    'Bangkok was built facing the river and spent the twentieth century turning its back on it, filling in the canals for roads and putting its new money up on Sukhumvit. The Chao Phraya is still the quickest way to move between the old quarters and still the one piece of the city that makes sense of how it was laid out.',
    'The orange-flag express boats are the practical service: they run from about six in the morning to seven at night, cost fifteen or sixteen baht, stop at most piers and take four or five minutes between them. The blue-flag tourist boat costs ten times that and stops at fewer places. Locals use the orange one and so should you.',
    'What you see from the deck is rice barges under tow, the Royal Barge sheds, temples with their backs to the water, hotels that were the grandest buildings in Asia a century ago, and stilt houses that have not changed. The light in the last hour before dark is the reason to do it then.'
  ],
  see: [
    { n: 'The orange-flag express boat',
      d: 'Fifteen baht, running every ten minutes or so, and the correct way to get between the old-city piers.' },
    { n: 'Tha Tien to Tha Chang',
      d: 'The short stretch past Wat Arun and the Grand Palace, which is the best five minutes on the water.' },
    { n: 'The rice barges',
      d: 'Towed in strings of four or five, riding almost awash, which is how most bulk cargo still moves here.' },
    { n: 'The Royal Barge Museum',
      d: 'Up a side klong on the Thonburi bank, holding the gilded state barges used for royal processions.' },
    { n: 'The cross-river ferries',
      d: 'Four baht, running constantly at a dozen points, and a two-minute trip that most visitors never take.' },
    { n: 'The last hour of light',
      d: 'When the temples go gold and the city comes on. Any pier works; Tha Tien and Sathorn are the usual.' }
  ],
  when: 'Year round. Express boats roughly 06:00 to 19:00, less frequent at weekends.',
  stay: 'Half an hour on the water, or an afternoon of hopping piers.',
  move: 'BTS Saphan Taksin connects to Sathorn pier, which is where most people join.',
  eat: 'Tha Maharaj and Tha Tien both have riverside places. The boat itself sells nothing.'
},

'BKK-wat-suthat': {
  intro: [
    'Wat Suthat was begun by Rama I in 1807 and finished by Rama III in 1847, which makes it one of the six first-grade royal temples, and it is substantially less visited than any of the others. Most days you can sit in the viharn with perhaps two other people in it.',
    'The main Buddha image, Phra Si Sakyamuni, is eight metres high and was cast in Sukhothai in the fourteenth century. Rama I had it floated down the river and hauled through the city, and built the hall around it afterwards. The ashes of Rama VIII, who died in 1946, are in the base.',
    'Outside stands the Giant Swing, a red teak frame twenty-one metres high. Until 1935 a Brahmin ceremony was held here in which teams swung from it to catch a bag of silver in their teeth, at a height that killed enough participants for the government to stop it. The frame remains and the ceremony does not.'
  ],
  see: [
    { n: 'Phra Si Sakyamuni',
      d: 'An eight-metre Sukhothai bronze of the fourteenth century, floated down the river and housed afterwards.' },
    { n: 'The viharn murals',
      d: 'Covering every wall, from the 1830s, showing the Buddhist cosmology and daily life in considerable detail.' },
    { n: 'The Giant Swing',
      d: 'Twenty-one metres of red teak outside the gate, where a lethal Brahmin ceremony was held until 1935.' },
    { n: 'The cloister of Buddhas',
      d: 'A hundred and fifty-six gilded images around the courtyard, and almost always empty of people.' },
    { n: 'The Chinese stone figures',
      d: 'Ballast from the junk trade, like Wat Arun’s porcelain, now standing as guardians around the grounds.' },
    { n: 'The bronze shops opposite',
      d: 'Bamrung Muang Road sells Buddhist supplies: monk bowls, robes, and altar images up to three metres.' }
  ],
  when: 'Open 08:30 to 21:00, the grounds later than the halls. Any day; it is never busy.',
  stay: 'Forty-five minutes.',
  move: 'MRT to Sam Yot, then ten minutes on foot, which is new and makes this far easier than it used to be.',
  eat: 'Bamrung Muang Road has several old Thai-Chinese places, and Thipsamai is five minutes north.'
},

'BKK-lumphini': {
  intro: [
    'Lumphini was given to the city by Rama VI in the 1920s and named after the Buddha’s birthplace. It is half a square kilometre in the middle of the business district and it is the only substantial green space in central Bangkok, which is both the point and the problem.',
    'It runs on a schedule. From half past four in the morning there are tai chi groups, joggers on the two-and-a-half kilometre circuit, and badminton without nets. At six and at eighteen hundred the national anthem plays over the loudspeakers and everyone in the park stops walking and stands still, which is worth knowing before it happens to you.',
    'The lakes hold Asian water monitors, up to about two metres long, which swim across and haul out on the banks. They have been here longer than the park and are entirely unbothered by people. They are not dangerous unless cornered, and the park authorities periodically relocate the largest ones.'
  ],
  see: [
    { n: 'The water monitors',
      d: 'Two metres of lizard crossing the path or swimming the lake, which startles every first-time visitor.' },
    { n: 'Dawn exercise',
      d: 'From half past four: tai chi, Chinese sword forms, and running groups on the outer circuit.' },
    { n: 'The public aerobics',
      d: 'Around six in the evening, loud, led from a stage, and open to anyone who stands at the back.' },
    { n: 'The anthem at 08:00 and 18:00',
      d: 'Everyone stops and stands. Doing the same is the only correct response.' },
    { n: 'The pedalos',
      d: 'Swan-shaped, on the main lake, which is a cheap half hour and the best way to see the monitors.' },
    { n: 'Benjakitti park next door',
      d: 'Joined by a skywalk in 2022, newer, with a wetland boardwalk and far fewer people.' }
  ],
  when: 'Open 04:30 to 21:00. Early morning or after five; the middle of the day is punishing.',
  stay: 'An hour, or two with Benjakitti.',
  move: 'MRT Lumphini or Silom, BTS Sala Daeng. All three are at the corners.',
  eat: 'Street carts at the Sala Daeng corner, or Soi Convent across the road for something sat down.'
},

'BKK-talat-noi': {
  intro: [
    'Talat Noi sits between Chinatown and the river and is a quarter of lanes often too narrow for a car, which has not stopped it becoming the centre of Bangkok’s second-hand car-parts trade. Engine blocks are stripped in shophouse doorways, gearboxes are stacked on the pavement, and the whole place smells faintly of oil.',
    'It is also one of the oldest settled parts of the city, Teochew and Hokkien since the eighteenth century, with a Portuguese Catholic church at one end from 1787 and a Chinese shrine to the sea goddess from before that. The San Jao Rong Kueak shrine holds the hull of a junk and is thought to be the oldest Chinese temple in Bangkok.',
    'In the last decade the lanes have filled with small coffee places, murals and galleries without the car-parts trade going anywhere, so the two run alongside each other. It has become photogenic enough that weekends are now busy, but on a weekday morning it is still a working neighbourhood that happens to be beautiful.'
  ],
  see: [
    { n: 'The car-parts lanes',
      d: 'Soi Wanit 2 and the alleys off it, where engines are stripped in doorways a metre from where you walk.' },
    { n: 'San Jao Rong Kueak',
      d: 'A shrine holding the hull of a Chinese junk, probably the oldest Chinese temple in the city.' },
    { n: 'Holy Rosary Church',
      d: 'Portuguese Catholic, founded 1787, rebuilt in Gothic in 1897, with a wooden Christ carried at Easter.' },
    { n: 'So Heng Tai mansion',
      d: 'A 200-year-old Hokkien courtyard house with a diving pool in the middle of it, open as a cafe.' },
    { n: 'The murals',
      d: 'Through the lanes, commissioned and unofficial, which are what brought the weekend crowds.' },
    { n: 'The river end',
      d: 'Where the lanes meet the water at a small pier, with the Portuguese quarter opposite.' }
  ],
  when: 'Weekday mornings. Weekends are now genuinely busy.',
  stay: 'Two hours of wandering.',
  move: 'MRT to Hua Lamphong, then ten minutes southwest on foot.',
  eat: 'Small Thai-Chinese places through the lanes, and the coffee is unexpectedly serious.'
},

'BKK-wat-mahathat-amulet': {
  intro: [
    'The amulet market runs along Maharat Road and down the lanes towards the river, beside Wat Mahathat, and it is one of the strangest commercial scenes in Bangkok. Several hundred dealers sit behind trays of small Buddhist amulets, and buyers examine them through jeweller’s loupes with the concentration of people at a gem auction.',
    'Thai amulets are not souvenirs. They are blessed by specific monks at specific temples, and their value depends on who made them, when, in what quantity and with what reputation. A rare one from a famous monk can sell for hundreds of thousands of baht, and there is a specialist press, a grading system and a well-developed trade in forgeries.',
    'Nobody will pressure you here, which is unusual for a Bangkok market, because the dealers are not interested in people who do not know what they are looking at. That makes it a comfortable place to watch, and the watching is the point. Photographs of the trays are generally fine; photographs of dealers are not.'
  ],
  see: [
    { n: 'The dealers’ trays',
      d: 'Hundreds of them, examined through loupes, with a price structure invisible to an outsider.' },
    { n: 'The loupe sellers',
      d: 'And the amulet magazines, which rank issues and prices like a stamp catalogue.' },
    { n: 'Wat Mahathat',
      d: 'Behind the market: one of the oldest temples in Bangkok and a major Vipassana meditation centre.' },
    { n: 'The meditation hall',
      d: 'Section Five at Wat Mahathat runs English-language instruction, open to walk-ins, three times a day.' },
    { n: 'The river lanes',
      d: 'Running down to Tha Maharaj, with food stalls and a riverside terrace at the end.' },
    { n: 'Thammasat University',
      d: 'Next door, with a memorial to the 1976 massacre on its grounds that is rarely visited and worth finding.' }
  ],
  when: 'Daily, busiest at weekends. Mornings.',
  stay: 'An hour.',
  move: 'Chao Phraya boat to Tha Chang or Tha Maharaj, both two minutes away.',
  eat: 'Tha Maharaj, the small riverside complex at the end of the lane.'
},

'BKK-bang-krachao': {
  intro: [
    'Bang Krachao is a loop of the Chao Phraya that has almost closed into an island, about twenty square kilometres of it, directly across the water from the Bangkok docks. In the 1970s the government bought it up and zoned it green, which is why it is mangrove, coconut and orchard rather than warehouses.',
    'Nothing is on the ground. The land floods, so the paths are raised concrete about a metre and a half wide, running on stilts through the trees between houses. You cycle them, which is the only sensible way to cover the distance, and bikes are hired at the pier for a few hundred baht.',
    'Getting there is a four-minute longtail crossing from Klong Toey or Bang Na, and the contrast on landing is the whole experience: the container cranes are visible through the trees behind you and you are on a dirt lane listening to birds. Weekends bring the Bang Nam Phueng floating market and a good many Bangkok cyclists; weekdays it is nearly empty.'
  ],
  see: [
    { n: 'The raised concrete paths',
      d: 'A metre and a half wide, a metre off the ground, running through mangrove and coconut for kilometres.' },
    { n: 'Sri Nakhon Khuean Khan park',
      d: 'A botanical park in the middle with a lake, a bird tower and the best shade on the island.' },
    { n: 'Bang Nam Phueng floating market',
      d: 'Saturday and Sunday only, small and genuinely local, selling food rather than souvenirs.' },
    { n: 'The bicycle hire',
      d: 'At every pier and most guesthouses. Take the map; the paths fork constantly and signage is thin.' },
    { n: 'The view back to the docks',
      d: 'Container cranes and refineries through the trees, which is what makes the place feel improbable.' },
    { n: 'Birdlife',
      d: 'Kingfishers, herons and open-billed storks in the mangrove, which is why the bird tower exists.' }
  ],
  when: 'Weekday mornings for quiet, weekends for the market. Early, before the heat.',
  stay: 'Half a day.',
  move: 'BTS to Bang Na or MRT to Klong Toey, then a longtail across for about twenty baht.',
  eat: 'The weekend market, or the small places along the main lane on any day.'
},

'BKK-siam': {
  intro: [
    'Siam is where Bangkok does its shopping, and the scale of it is hard to convey. Six major malls sit within a few hundred metres, joined by covered walkways above the traffic, and together they hold a substantial fraction of the retail in Thailand. On a hot afternoon a significant part of the city’s population is inside them.',
    'That is not entirely a joke about air conditioning. The malls function as public space in a city that is short of it: people come to walk, to meet, to sit, to let children run about, and to eat. The food floors are genuinely good, which is the Thai mall’s distinguishing feature, and the one at Siam Paragon is as serious as a market.',
    'Among all this sits the Bangkok Art and Culture Centre, a spiral of white galleries over nine floors, free to enter, showing contemporary Thai work. It stands directly on the skywalk between two malls and most people walk past it without noticing, which is a shame.'
  ],
  see: [
    { n: 'The Bangkok Art and Culture Centre',
      d: 'Nine floors of spiralling gallery, free, showing contemporary Thai art, and almost invisible from the skywalk.' },
    { n: 'The Siam Paragon food hall',
      d: 'Basement level, and a better introduction to Thai food than most restaurants above street level.' },
    { n: 'The skywalk',
      d: 'Running from National Stadium to Chit Lom above the traffic, which is how to move here without crossing a road.' },
    { n: 'Siam Square',
      d: 'The low-rise blocks between the malls, which is where Bangkok teenagers actually are.' },
    { n: 'Jim Thompson House',
      d: 'Five minutes west of National Stadium station and a complete change of register.' },
    { n: 'Erawan Shrine',
      d: 'At the Chit Lom end: a four-faced Brahma on a traffic corner, busy at every hour.' }
  ],
  when: 'Any day, and specifically the middle of a hot afternoon, which is what it is for.',
  stay: 'Two hours, or a whole wet afternoon.',
  move: 'BTS Siam is the interchange of both lines and sits in the middle of it.',
  eat: 'The food halls at Paragon or MBK, both of which are better than the price suggests.'
},

'BKK-wat-benchamabophit': {
  intro: [
    'The marble temple was built by Rama V in 1899 and finished in 1911, and it is the most European building in Thai Buddhism. The king had travelled in Italy and specified Carrara marble, which was shipped out and cut here, and stained glass in the windows, which no Thai temple had used before.',
    'Everything else about it is orthodox. The proportions, the tiered roof, the gables and the layout follow Thai convention exactly; it is the materials that are imported. The result is a building that reads as entirely Thai from a distance and entirely strange close up, which is precisely what was intended.',
    'The cloister behind holds fifty-three bronze Buddha images collected from across Thailand, Burma, India and Japan, arranged as a survey of how the figure has been represented in different schools. It is the best short course in Buddhist iconography available anywhere and almost nobody walks round it.'
  ],
  see: [
    { n: 'The Carrara marble',
      d: 'Shipped from Italy and cut in Bangkok, with the stone laid in panels rather than carved in the mass.' },
    { n: 'The stained glass',
      d: 'In the gable windows, European manufacture, showing Thai motifs, and unique in a temple of this rank.' },
    { n: 'The cloister of 53 Buddhas',
      d: 'Bronze images from across Asia arranged as a comparative survey. The reason to come, and always empty.' },
    { n: 'The ordination hall',
      d: 'Holding a replica of the Phra Buddha Chinnarat from Phitsanulok, with Rama V’s ashes beneath it.' },
    { n: 'Morning alms',
      d: 'Around six, the monks here receive rather than walk, which is unusual and worth getting up for.' },
    { n: 'The canal and bridge',
      d: 'Behind the temple, with marble balustrades, in a quarter of government buildings almost free of traffic.' }
  ],
  when: 'Open 08:00 to 17:30. Early morning for the alms round and the light on the marble.',
  stay: 'An hour.',
  move: 'No rail. Taxi, or a long walk from the Golden Mount through the government quarter.',
  eat: 'Little nearby. Nang Loeng market, fifteen minutes west, is an old covered market with good food.'
},

'BKK-khlong-boats': {
  intro: [
    'Bangkok was called the Venice of the East by nineteenth-century visitors, and the comparison was fair: the city moved on water, and the roads came later and were built by filling the canals in. On the Thonburi bank that process never finished, and a network of klongs still carries houses, temples and traffic.',
    'A hired longtail from one of the central piers runs out through Klong Bangkok Noi and Klong Bang Luang, past houses on stilts with their backs to the water, wooden shutters open, washing on the rail and dogs on the step. People live here facing the canal, and the boat passes close enough that the relationship is uncomfortable if you let it be.',
    'Monitor lizards swim the channels, fish congregate at the temple piers where visitors feed them, and the orchid farm and the Royal Barge Museum are both on the route. Negotiate the price before boarding, agree the length of the trip, and expect to be taken to a souvenir stop unless you say otherwise.'
  ],
  see: [
    { n: 'The stilt houses',
      d: 'Still lived in, facing the water rather than any road, which is how the whole city once worked.' },
    { n: 'The Royal Barge Museum',
      d: 'In a shed off Klong Bangkok Noi, holding the gilded barges used for royal river processions.' },
    { n: 'Wat Sisuda Ram and the canal temples',
      d: 'Reached from the water by their own piers, which is how they were designed to be approached.' },
    { n: 'The monitor lizards',
      d: 'Swimming the channels, up to two metres, and entirely used to boats.' },
    { n: 'Klong Bang Luang artist house',
      d: 'A 200-year-old wooden house on the canal with daily puppet performances and a coffee shop.' },
    { n: 'Negotiating the boat',
      d: 'Agree the price and the duration before stepping on. Around 1,200 to 1,500 baht an hour for the boat, not per person.' }
  ],
  when: 'Year round. Morning, when the canals are working rather than sleeping.',
  stay: 'An hour and a half on the water.',
  move: 'Hire at Tha Chang, Tha Tien or Phra Athit piers. Shared public klong boats run Saen Saep for twenty baht.',
  eat: 'Back on land. The Thonburi side has little for visitors.'
},

'BKK-erawan-shrine': {
  intro: [
    'The Erawan shrine sits on a traffic corner at Ratchaprasong, wedged between a hotel and a shopping mall, and holds a four-faced image of Brahma. It was put up in 1956 after a series of accidents and deaths during the building of the Erawan Hotel on the site, when an astrologer advised that the foundation stone had been laid at an inauspicious hour.',
    'The construction problems stopped. The shrine stayed, and over seventy years has become the most actively used piece of religious space in central Bangkok, visited by Thai Buddhists, Chinese Thais, Hindus and a steady flow of visitors from across Asia, at every hour of the day and night.',
    'People whose wishes are granted come back and pay for a performance: a troupe of dancers in full costume with a small orchestra performs in a pavilion at the side, paid for by the petitioner, continuously through the day. In August 2015 a bomb was detonated here that killed twenty people; the shrine reopened two days later and was busier than before.'
  ],
  see: [
    { n: 'The Brahma image',
      d: 'Four faces, gold, behind a rail that is continuously banked with marigolds and incense.' },
    { n: 'The thank-offering dancers',
      d: 'Paid for by petitioners whose wishes were granted, performing in the side pavilion through the day.' },
    { n: 'The wooden elephants',
      d: 'Left as offerings, in their hundreds, because Erawan is Indra’s three-headed elephant.' },
    { n: 'The offering stalls',
      d: 'Selling marigold garlands, incense and candles in the correct quantities for each of the four faces.' },
    { n: 'At night',
      d: 'Open twenty-four hours, and at two in the morning there will still be people here.' },
    { n: 'The skywalk above',
      d: 'Looking straight down into it, which is the view that explains how small the plot actually is.' }
  ],
  when: 'Open all hours. Any time; the dancers perform through the day.',
  stay: 'Twenty minutes.',
  move: 'BTS Chit Lom, directly above.',
  eat: 'Every mall on the junction. Gaysorn and Central World both have food floors.'
},

'BKK-rattanakosin': {
  intro: [
    'Rattanakosin is the artificial island Rama I laid out in 1782 between the river and a canal cut behind it, and it holds most of what visitors come to Bangkok to see. It was designed as a replacement for Ayutthaya, deliberately echoing its layout, with the palace on the river and the temples around it.',
    'It is small. You can walk from the Grand Palace to the Golden Mount in half an hour, and from Wat Pho to the National Museum in fifteen minutes. There is no BTS or MRT station on it, which keeps it quieter than its importance would suggest and makes the river boat the sensible way in.',
    'A building height limit applies, so the skyline is still temple roofs rather than towers, and the whole quarter looks much as it does in photographs from a century ago. The government buildings along Ratchadamnoen, built in the 1930s in a heavy Italian style, are a different era layered on top, and worth looking at on the way between temples.'
  ],
  see: [
    { n: 'The walking distances',
      d: 'Grand Palace to Wat Pho, five minutes. To the National Museum, fifteen. To the Golden Mount, thirty.' },
    { n: 'The National Museum',
      d: 'The largest in Southeast Asia, in a former palace, and extremely quiet given what is in it.' },
    { n: 'Sanam Luang',
      d: 'The royal ceremonial field, used for cremations and coronations, and for kite flying in the hot season.' },
    { n: 'Ratchadamnoen Avenue',
      d: 'Cut through in the 1890s in imitation of the Champs-Elysees, with 1930s government blocks along it.' },
    { n: 'The city pillar shrine',
      d: 'Holding the foundation post of 1782, from which all distances in Thailand are measured.' },
    { n: 'The old wall and forts',
      d: 'Phra Sumen and Mahakan forts survive from the 1783 defences, with a stretch of wall between them.' }
  ],
  when: 'Year round. Most temples open 08:00 to 17:00 or 18:00.',
  stay: 'A full day, or two if you want the museums.',
  move: 'Chao Phraya boat to Tha Chang, Tha Tien or Phra Athit. MRT Sanam Chai is on the southern edge.',
  eat: 'Tha Tien, Tha Maharaj, or the Nang Loeng market just outside the canal.'
},

'AYU-ayutthaya': {
  intro: [
    'Ayutthaya was founded in 1351 on an island made by three rivers and was the capital of Siam for four hundred and seventeen years. At its height around 1700 it held perhaps a million people, which made it one of the largest cities on earth, larger than London or Paris at the same date, and the French, Dutch, Portuguese, Japanese and Persians all had quarters in it.',
    'In April 1767 a Burmese army took it after a fourteen-month siege, burned it, melted the gold off the images and carried the population away. The Siamese court never came back; it regrouped at Thonburi and then Bangkok. What is left is brick cores stripped of their stucco, rows of headless Buddhas and the foundations of a city laid out across the whole island.',
    'That gives it a different quality from Sukhothai, which was abandoned gently. Ayutthaya reads as a place something happened to. It is a working provincial town of sixty thousand people with ruins standing among the houses, the market and the traffic, rather than a park, and the ruins are better for it.'
  ],
  see: [
    { n: 'Wat Mahathat',
      d: 'The Buddha head in the banyan roots, and the rest of a compound that almost nobody walks round.' },
    { n: 'Wat Phra Si Sanphet',
      d: 'Three restored chedis holding three kings, on the site of the royal palace, and the image on every poster.' },
    { n: 'Wat Chaiwatthanaram',
      d: 'On the river bank west of the island, Khmer in form, and the best of them at sunset.' },
    { n: 'Wat Yai Chai Mongkhon',
      d: 'A working temple with a seventy-metre chedi and a row of saffron-wrapped Buddhas along the cloister.' },
    { n: 'Wat Lokayasutharam',
      d: 'A forty-two-metre reclining Buddha in the open air with no hall around it, free and usually empty.' },
    { n: 'Bicycle hire',
      d: 'The island is six kilometres across and flat. Bikes are a hundred baht a day and are the right answer.' }
  ],
  when: 'November to February. Avoid March to May, when the open sites are brutal after ten.',
  stay: 'A full day, or an overnight to get the evening light.',
  move: 'Train from Bangkok Hua Lamphong, about ninety minutes and under a hundred baht. Minivans are faster.',
  eat: 'The night market at Bang Ian, and boat noodles at Lung Lek near Wat Mahathat.'
},

'AYU-wat-mahathat': {
  intro: [
    'Wat Mahathat was one of the most important temples in Ayutthaya, the seat of the supreme patriarch, founded in the 1370s. Its central prang stood about fifty metres and collapsed twice, the second time in 1911, so what remains is a wide field of brick stumps, chedis and rows of Buddha images with their heads taken off.',
    'The heads went in 1767, struck off by the Burmese or later by looters working for the trade in Southeast Asian antiquities. One of them came to rest in the roots of a bodhi tree, which grew around it over two centuries until the stone face sits at ground level, framed entirely in root. Nobody placed it there.',
    'It is now the single most photographed object in Thailand and there is a permanent queue, a rope, and an attendant. The convention is that you crouch so that your head is lower than the Buddha’s, and this is enforced. The rest of the compound, which is large and interesting, is usually almost empty.'
  ],
  see: [
    { n: 'The head in the tree',
      d: 'At ground level in bodhi roots. Crouch so your head is not above it; the attendant will tell you if you forget.' },
    { n: 'The collapsed central prang',
      d: 'A fifty-metre tower reduced to its brick core, with the stair up one side still visible.' },
    { n: 'The rows of headless Buddhas',
      d: 'Along the cloister foundations, which is what 1767 and the antiquities trade left behind.' },
    { n: 'The octagonal chedi',
      d: 'In the northeast corner, leaning noticeably, and unrestored.' },
    { n: 'Wat Ratchaburana opposite',
      d: 'Across the road, with a crypt you can climb down into holding 15th-century murals. Included in the combined ticket.' },
    { n: 'The combined ticket',
      d: 'Two hundred and twenty baht for six sites, bought at any of them, and far better value than paying separately.' }
  ],
  when: 'Open 08:00 to 18:00. First thing, before the coaches from Bangkok arrive at about ten.',
  stay: 'An hour, with Wat Ratchaburana.',
  move: 'Central to the island, walkable or a few minutes by bicycle from anywhere.',
  eat: 'Lung Lek boat noodles, directly opposite the entrance, and a Bangkok institution in a provincial town.'
},

'AYU-wat-chaiwatthanaram': {
  intro: [
    'Wat Chaiwatthanaram was built in 1630 by King Prasat Thong on the west bank of the Chao Phraya, outside the island, on the site of his mother’s house. The plan is deliberately Khmer: a central prang on a raised platform with four smaller prangs at the corners and eight chapels round the edge, which is Angkor rather than Ayutthaya.',
    'That was a political statement. Prasat Thong had taken the throne in a coup and was asserting a claim to the Khmer inheritance; the temple is an argument in brick. It was burned with the rest of the city in 1767 and spent two hundred years as a ruin in scrub before restoration began in the 1980s.',
    'It faces east across the river, which means the sun sets behind it from the viewer’s position on the terrace, and the brick goes orange about twenty minutes before. It is the one ruin in Ayutthaya that is better at the end of the day than at the start, and it is floodlit until nine, which almost nobody stays for.'
  ],
  see: [
    { n: 'The central prang',
      d: 'Thirty-five metres on a raised platform, Khmer in form, with the four satellite prangs at the corners.' },
    { n: 'The eight chapels',
      d: 'Around the edge, each holding seated Buddhas, many of them headless, with traces of the original stucco.' },
    { n: 'The gallery of 120 Buddhas',
      d: 'Running the whole perimeter, all seated, all facing inward, and almost all decapitated.' },
    { n: 'Sunset from the terrace',
      d: 'The sun goes down behind the prang from where you stand. The twenty minutes before are the point.' },
    { n: 'The floodlighting',
      d: 'On until about nine, with the river in front of it, and far fewer people than at sunset.' },
    { n: 'The river crossing',
      d: 'A small ferry runs across from the island for a few baht, which is more pleasant than the road bridge.' }
  ],
  when: 'Open 08:00 to 18:00, floodlit until about 21:00. Late afternoon.',
  stay: 'An hour.',
  move: 'West bank, outside the island. Ferry across or ten minutes by tuk-tuk.',
  eat: 'Nothing on this side. Back across the river, or the night market.'
},

'AYU-bang-pa-in': {
  intro: [
    'Bang Pa-In was a royal retreat from the seventeenth century, abandoned after the fall of Ayutthaya, and rebuilt from the 1870s by Rama V as a summer palace. What he built is a collision of styles on an artificial lake, and it is either charming or bewildering depending on how seriously you take architectural coherence.',
    'There is a Chinese palace of carved teak and jade given by Chinese merchants, a neoclassical observatory tower, a Gothic church across the river reached by cable car, a European mansion with a French garden, and in the middle of the lake a small Thai pavilion in pure traditional style, which is the only Thai building in the compound.',
    'Rama V had travelled extensively in Europe and Java and was deliberately demonstrating that Siam was a modern state that could absorb and command foreign forms, which was a serious political position when every neighbouring country had been colonised. Read that way the palace makes complete sense.'
  ],
  see: [
    { n: 'Aisawan Thiphya-Art pavilion',
      d: 'The Thai pavilion on the lake, the one classical Siamese building here, and the postcard image.' },
    { n: 'Wehart Chamrun',
      d: 'The Chinese palace, teak and tilework given by Chinese merchants in 1889, and the finest thing in the grounds.' },
    { n: 'The Withun Thasana tower',
      d: 'A neoclassical observatory painted in bands, climbable, with a view over the whole compound.' },
    { n: 'Wat Niwet Thammaprawat',
      d: 'A Gothic church across the river that is actually a Buddhist temple, reached by a small cable car.' },
    { n: 'The memorial to Queen Sunandha',
      d: 'Who drowned here in 1880 when nobody was permitted to touch a royal person to save her.' },
    { n: 'The golf carts',
      d: 'The grounds are large and hot. Hiring one is not an indulgence.' }
  ],
  when: 'Open 08:00 to 16:00. Cool season; there is very little shade.',
  stay: 'Two hours.',
  move: 'Twenty kilometres south of Ayutthaya. Train, minivan or a taxi for the day.',
  eat: 'Little on site. Back in Ayutthaya, or at the station.'
},

'AYU-damnoen-saduak': {
  intro: [
    'Damnoen Saduak is the floating market everyone has seen a photograph of, a hundred kilometres southwest of Bangkok on a canal dug in the 1860s to link two rivers. For a century it was simply how trade was done here, with produce brought in from the orchards by boat and sold from boat to boat.',
    'That ended decades ago. What runs now is a market for visitors: the women in conical hats paddling sampans loaded with fruit are real traders, but their customers are tourists, and the banks are lined with souvenir stalls selling the same goods as every other market in Thailand. Most of the coaches arrive between nine and eleven.',
    'It can still be worth doing if you get there before eight. In the first hour there is genuine trade going on at the far end of the main canal, before the tour boats start, and the light is good. After that it is a crush of motorised longtails jostling in a canal built for paddles, which some people enjoy.'
  ],
  see: [
    { n: 'The first hour, before eight',
      d: 'When some of the trade is still real and the tour boats have not started. This is the entire argument for coming.' },
    { n: 'The food boats',
      d: 'Boat noodles and coconut pancakes cooked on charcoal in the hull, handed up on a long pole.' },
    { n: 'The side canals',
      d: 'Quieter, with orchards and houses, and where a hired paddle boat is worth more than a longtail.' },
    { n: 'The paddle boats',
      d: 'Hired by the hour and far better than the motorised tour. Negotiate before boarding.' },
    { n: 'Amphawa instead',
      d: 'An hour away, in the evening, at weekends, and a considerably more genuine version of the same idea.' },
    { n: 'Maeklong railway market',
      d: 'Twenty minutes away and usually combined with this, where the market is laid out on a live railway line.' }
  ],
  when: 'Daily, 07:00 to about 12:00. Be there by eight or do not bother.',
  stay: 'Two hours.',
  move: 'Ninety minutes from Bangkok. Most people take a tour; public buses leave from Southern Terminal.',
  eat: 'From the boats, which is the one unambiguous pleasure of the place.'
},

'AYU-amphawa': {
  intro: [
    'Amphawa runs on Friday, Saturday and Sunday evenings rather than in the morning, which is the first thing that makes it different from Damnoen Saduak. The second is that the customers are overwhelmingly Thai, from Bangkok, down for the weekend, and the market exists for them.',
    'The canal is narrow and the wooden shophouses come right down to it. Boats pull up below the walkway with charcoal braziers in them, grilling river prawn, squid and scallops, and hand the plates up to people sitting with their legs over the edge. The prawn are the thing: large, freshwater, grilled in the shell and served with a chilli sauce.',
    'After about seven, long-tail boats run out to see the fireflies in the lamphu trees along the river, which is seasonal and best from about May to October and on a dark night. It is a gentle, slightly chaotic, extremely Thai evening and it is the best floating market in the country.'
  ],
  see: [
    { n: 'The grilled river prawn',
      d: 'Cooked in the boats below the walkway and passed up. The reason most Bangkok visitors come.' },
    { n: 'Sitting on the edge',
      d: 'Legs over the canal, plate on the boards, which is how the whole market is eaten.' },
    { n: 'The firefly boats',
      d: 'From about seven, out to the lamphu trees. Best May to October and on a moonless night.' },
    { n: 'Wat Bang Kung',
      d: 'Nearby: a small chapel entirely enclosed in the roots of four banyan trees, which have grown over it.' },
    { n: 'The wooden shophouses',
      d: 'Two storeys, overhanging the water, many of them now small guesthouses.' },
    { n: 'King Rama II Memorial Park',
      d: 'Beside the market, on the site of his birthplace, with traditional houses and a quiet garden.' }
  ],
  when: 'Friday to Sunday evenings only, from about three until nine.',
  stay: 'An evening, and worth staying the night.',
  move: 'Ninety minutes southwest of Bangkok by minivan from Victory Monument or the Southern Terminal.',
  eat: 'The entire point. Prawn from the boats, then coconut ice cream.'
},

'AYU-maeklong': {
  intro: [
    'Maeklong market is a fresh market laid out along a railway line, with the awnings, the produce trays and the sellers occupying the track itself. Eight times a day a train comes through at walking pace, and the whole market retracts: the canopies are folded back on hinges, the trays are pulled in a few inches, and the train passes with centimetres to spare.',
    'It is not a performance. The railway was built in 1905 and the market was already there; neither moved, so an accommodation was reached. The vendors have done it so many times that it takes about thirty seconds, and they are selling again before the last carriage has cleared.',
    'The nickname is Talat Rom Hup, the umbrella pull-down market. Train times are posted and the whole thing works to them, which makes it one of the few attractions in Thailand with a precise timetable. The market itself, when no train is due, is a good ordinary Thai wet market.'
  ],
  see: [
    { n: 'The train passing',
      d: 'Eight times a day. The awnings fold, the trays retract, and it clears the produce by centimetres.' },
    { n: 'The timetable',
      d: 'Posted at the station. Arrive fifteen minutes before and stand at the far end of the platform rather than on the track.' },
    { n: 'The market between trains',
      d: 'A genuine wet market: river fish, prawn, vegetables, and a great deal of fermented things.' },
    { n: 'The station',
      d: 'The end of a branch line from Ban Laem, itself reached by ferry, which is a lovely and very slow way to arrive.' },
    { n: 'Riding the train through',
      d: 'From Ban Laem or Samut Songkhram: you are inside it as the awnings fold back on both sides.' },
    { n: 'Amphawa nearby',
      d: 'Fifteen minutes away, and the two are almost always done on the same trip.' }
  ],
  when: 'Daily. Check the posted train times; there are eight.',
  stay: 'An hour, timed around a train.',
  move: 'Minivan from Bangkok, about ninety minutes, usually combined with Amphawa or Damnoen Saduak.',
  eat: 'In the market, which has good seafood and better coconut sugar sweets.'
},

'AYU-lopburi': {
  intro: [
    'Lopburi is one of the oldest continuously occupied places in Thailand, a Dvaravati town that became an important Khmer provincial centre in the eleventh century and then the second capital of Ayutthaya under King Narai in the 1660s. Prang Sam Yot, three linked laterite towers, is the Khmer survival at the centre of it.',
    'It is also overrun by crab-eating macaques. Several hundred live in and around the old town, concentrated on Prang Sam Yot and the shrine opposite, and they are entirely unafraid of people. They take sunglasses, phones, bags and food directly from hands, and the shopkeepers in the affected blocks have fitted cages over their frontages.',
    'The town holds an annual monkey buffet in November, laying out several tonnes of fruit for them on long tables, which is genuinely a tourist draw and does nothing to reduce the population. Visiting is enjoyable if you carry nothing loose, and the Khmer and Ayutthaya-period remains are substantial and almost entirely ignored.'
  ],
  see: [
    { n: 'Prang Sam Yot',
      d: 'Three linked laterite towers of about 1200, Khmer Bayon style, and the centre of the monkey territory.' },
    { n: 'The macaques',
      d: 'Several hundred, bold, and quick. Carry nothing loose. Sticks are sold at the gate and do work.' },
    { n: 'King Narai’s palace',
      d: 'A large walled compound from the 1660s with the audience halls, water reservoirs and a museum.' },
    { n: 'Ban Vichayen',
      d: 'The residence of Constantine Phaulkon, the Greek who became Narai’s chief minister and was executed in 1688.' },
    { n: 'Wat Phra Sri Rattana Mahathat',
      d: 'Opposite the station: a large Khmer prang with Ayutthaya additions, and no monkeys.' },
    { n: 'The November monkey buffet',
      d: 'Several tonnes of fruit on long tables in the last week of November. Exactly as chaotic as it sounds.' }
  ],
  when: 'November to February. The monkeys are there every day of the year.',
  stay: 'Half a day.',
  move: 'Train from Ayutthaya, about an hour, or from Bangkok in two and a half.',
  eat: 'The night market near the palace. Not in the street, and not while holding anything.'
},

'AYU-phra-nakhon-khiri': {
  intro: [
    'Phra Nakhon Khiri sits on a hill above Phetchaburi and was built by Rama IV in 1859 as a summer palace. He was an astronomer, which is why there is an observatory on the highest of the three summits, and the whole complex is laid out across the ridge with a chedi on one peak, a temple on another and the palace on the third.',
    'The architecture is the same mixing of registers as Bang Pa-In: neoclassical windows and shutters under Thai roofs, with a European-style throne hall and a Chinese-influenced pavilion, built by a king consciously presenting Siam as a modern state. From the top you see the whole town, the rice plain and, on a clear day, the Gulf.',
    'A funicular runs up the steep side for a small fee, which is how most people arrive, and the walk down the other side through the trees is the better half of the visit. Macaques are present here too, in smaller numbers and with a less developed criminal instinct than Lopburi’s.'
  ],
  see: [
    { n: 'The observatory',
      d: 'Rama IV was a serious astronomer who correctly predicted a solar eclipse in 1868 to within two seconds.' },
    { n: 'Phra That Chom Phet',
      d: 'The white chedi on the eastern summit, visible from the whole town and the thing that identifies the hill.' },
    { n: 'The throne hall',
      d: 'Now a museum of the court objects left here, with the original furniture and a good deal of European glass.' },
    { n: 'The funicular',
      d: 'Up the steep face for a few baht. Walk down the far side through the trees instead of riding both ways.' },
    { n: 'The view',
      d: 'The whole Phetchaburi plain, and the Gulf about fifteen kilometres east on a clear day.' },
    { n: 'The macaques',
      d: 'Present and opportunistic, though less organised than Lopburi’s.' }
  ],
  when: 'Open 08:30 to 16:30. Cool season; the hill is exposed.',
  stay: 'Two hours.',
  move: 'Phetchaburi is two hours from Bangkok by train; the hill is on the edge of town.',
  eat: 'Phetchaburi is known for palm-sugar sweets. The market in town is the place.'
},

'AYU-phetchaburi': {
  intro: [
    'Phetchaburi is a provincial town of forty thousand people that almost everybody drives past on the way south, and it holds a concentration of Ayutthaya-period temple painting that is among the best in Thailand. It was never sacked, so the murals and the woodwork survived in a way that Ayutthaya’s did not.',
    'Wat Yai Suwannaram has a hall from the seventeenth century with its original murals of the Buddhist heavens, and a door panel cut through by a Burmese axe in 1767 that has been left as it is. Wat Ko Kaeo Suttharam has murals from 1734 including a painting of Jesuit missionaries in full habit, observed by a Thai artist who had evidently met some.',
    'The town is also the sweets capital of Thailand, on the strength of the palm sugar from the toddy palms in the surrounding fields. Khanom mo kaeng, a dense baked custard, is the one everyone takes home, and the shops selling it line the road on the way out.'
  ],
  see: [
    { n: 'Wat Yai Suwannaram',
      d: 'Seventeenth-century murals of the heavens, and a door cut through by a Burmese axe, left unrepaired.' },
    { n: 'Wat Ko Kaeo Suttharam',
      d: 'Murals of 1734 that include Jesuit missionaries, painted by someone who had clearly seen them.' },
    { n: 'Wat Mahathat Worawihan',
      d: 'The town’s white Khmer-style prang, visible from everywhere, with stucco figures round the base.' },
    { n: 'Khao Luang cave',
      d: 'Outside town: a collapsed-roof cavern lit by a shaft of sun with about a hundred Buddha images in it.' },
    { n: 'The palm sugar sweets',
      d: 'Khanom mo kaeng above all. The shops on the southern road are the ones to stop at.' },
    { n: 'Phra Nakhon Khiri',
      d: 'The hilltop palace above the town, which is what most visitors actually come for.' }
  ],
  when: 'November to February. Any season for the murals, which are indoors.',
  stay: 'Half a day, or a day with the palace.',
  move: 'Train from Bangkok, about two and a half hours, on the southern line.',
  eat: 'The day market for khao chae in the hot season, and the sweet shops for everything else.'
},

'KAN-kanchanaburi': {
  intro: [
    'Kanchanaburi is a river town of sixty thousand people that exists in most foreign imaginations because of a 1957 film which got almost everything wrong, including the name of the river. The Burma Railway crossed the Khwae Noi, not the Khwae Yai; the Thai authorities eventually renamed part of the river to match the film, which is a reasonable summary of how the story has travelled.',
    'What happened here is this. Between June 1942 and October 1943 the Japanese built a four hundred and fifteen kilometre railway from Ban Pong to Thanbyuzayat in Burma, using about sixty thousand Allied prisoners of war and perhaps two hundred thousand conscripted Asian labourers. Around twelve thousand prisoners and a far larger, never properly counted number of Asian workers died.',
    'The town handles this with more care than the film did. There are two war cemeteries, two good museums and the preserved cutting at Hellfire Pass, and the raft houses on the river and the waterfalls upstream mean the place also functions as an ordinary Thai weekend destination. Both things are true at once and the town does not try to resolve them.'
  ],
  see: [
    { n: 'Kanchanaburi War Cemetery',
      d: 'In the middle of town: 6,982 graves, immaculately kept by the Commonwealth War Graves Commission.' },
    { n: 'The Thailand-Burma Railway Centre',
      d: 'Opposite the cemetery, privately run, and by a distance the best account of what was done here.' },
    { n: 'The bridge',
      d: 'Two kilometres north, rebuilt after bombing, still carrying trains twice a day.' },
    { n: 'Chungkai War Cemetery',
      d: 'Across the river, smaller, reached by ferry, and almost always empty.' },
    { n: 'The raft houses',
      d: 'Floating guesthouses moored along the bank, which is how most people stay and is the town’s other character.' },
    { n: 'The JEATH museum',
      d: 'In a reconstructed bamboo hut at Wat Chaichumphon, run by monks, older and rougher than the Railway Centre.' }
  ],
  when: 'November to February. The river valley is very hot from March to May.',
  stay: 'Two days, three with Hellfire Pass and Erawan.',
  move: 'Two and a half hours from Bangkok by minivan, or the slow train from Thonburi, which is the better journey.',
  eat: 'The floating restaurants on the river, and the night market by the bus station.'
},

'KAN-bridge-kwai': {
  intro: [
    'The bridge is a black steel span across the Khwae Yai, two kilometres north of the town. It was built in 1943 by prisoners of war, using sections shipped from Java, and it was not the wooden bridge of the film; a wooden one stood beside it and has gone.',
    'It was bombed repeatedly by Allied aircraft in 1944 and 1945 and the two centre spans were destroyed. Those were replaced after the war by Japan as part of war reparations, and the replacements are angular where the originals are curved, so the repair is visible from the bank: two trapezoidal spans in a line of eight rounded ones.',
    'Trains still cross it twice a day on the surviving stub of the railway to Nam Tok. The rest of the time people walk across on the sleepers, stepping onto refuge platforms when a tourist train comes. There is a certain amount of carnival at the eastern end, with souvenir stalls and a small fairground, which visitors find either harmless or jarring.'
  ],
  see: [
    { n: 'The bombed and replaced spans',
      d: 'The two angular centre sections are post-war Japanese reparations; the curved ones are original.' },
    { n: 'Walking across',
      d: 'On the sleepers, with refuge platforms at intervals. Perfectly safe and slightly unnerving.' },
    { n: 'The train',
      d: 'Crosses twice a day each way. Riding it from the town station to Nam Tok is the better way to see the line.' },
    { n: 'The two locomotives',
      d: 'On display at the eastern end: a Japanese C56 that worked the line and a steam engine from the period.' },
    { n: 'The World War II museum',
      d: 'At the bridge end, privately run, idiosyncratic, and not a substitute for the Railway Centre in town.' },
    { n: 'Early morning',
      d: 'Before eight, before the coaches, when it is a steel bridge over a river rather than an attraction.' }
  ],
  when: 'Year round. Early morning or late afternoon; the middle of the day is both hot and crowded.',
  stay: 'An hour.',
  move: 'Two kilometres north of the town centre. Songthaew, bicycle, or the train from Kanchanaburi station.',
  eat: 'Riverside places on the approach road, which charge for the view.'
},

'KAN-hellfire-pass': {
  intro: [
    'Konyu Cutting is the deepest rock cutting on the Burma Railway, about seventeen metres at its deepest and a hundred and ten metres long, hacked through solid limestone with hammers, hand drills and a small amount of explosive between April and August 1943.',
    'It was cut during what prisoners called Speedo, the period when the Japanese engineers accelerated the schedule and men were worked in shifts of up to eighteen hours. At night the work was lit by carbide lamps and bamboo fires, and the prisoners named it Hellfire Pass for what it looked like. Sixty-nine men were beaten to death in the six weeks it took to cut, and many more died of cholera, dysentery and starvation.',
    'The site is now a memorial run by the Australian government, with a museum at the top of the slope and a walking trail down onto the formation. The museum is quiet, extremely well made and provided with an audio guide recorded partly by survivors. It is not a comfortable visit and it is not meant to be.'
  ],
  see: [
    { n: 'The cutting itself',
      d: 'Seventeen metres deep, drill marks still visible in the rock face, reached down a steep flight of steps.' },
    { n: 'The museum',
      d: 'Australian-run, free, and among the best war museums anywhere. Allow an hour before walking down.' },
    { n: 'The audio guide',
      d: 'Included, with testimony from survivors recorded in the 1990s. Take it.' },
    { n: 'The memorial walking trail',
      d: 'Four kilometres along the old formation past further cuttings and trestle sites, or a short loop to the pass.' },
    { n: 'The Pack of Cards trestle site',
      d: 'Further along the trail, named for how often it collapsed during construction.' },
    { n: 'The view down the valley',
      d: 'From the top of the steps, over the Khwae Noi, which the line followed the whole way.' }
  ],
  when: 'Open 09:00 to 16:00, museum closed on some public holidays. Cool season; the trail is exposed.',
  stay: 'Two to three hours.',
  move: 'Eighty kilometres northwest of Kanchanaburi. Rented car or motorbike, or a tour; public transport is awkward.',
  eat: 'Nothing at the site beyond a small cafe. Bring water for the trail.'
},

'KAN-erawan': {
  intro: [
    'Erawan falls drop through seven tiers over about two kilometres of forest, and the water carries so much dissolved limestone that it has built its own travertine pools, turquoise and shelving, at almost every level. The name comes from the third tier, which is said to resemble the three-headed elephant of Hindu myth.',
    'All seven are swimmable and almost everybody swims. The lower three are easy, reached on a flat path, and are where the families and the coach parties are. From the fourth upwards the path becomes a scramble over roots and rock, and by the sixth and seventh there is hardly anyone, which is the whole trick of visiting.',
    'The pools hold doctor fish, which will nibble at your feet and legs if you stand still, enthusiastically and in numbers. Most people find this funny for about forty seconds. The park closes the upper tiers at four in the afternoon to make sure nobody is still on the path at dark.'
  ],
  see: [
    { n: 'Tiers five, six and seven',
      d: 'Where the crowds stop. A proper scramble to reach and worth every minute of it.' },
    { n: 'Tier two',
      d: 'The widest and shallowest pool, with a natural rock slide into it, which is where the families go.' },
    { n: 'The travertine',
      d: 'The pools are built by the water itself, limestone precipitating out, which is why the colour is that blue.' },
    { n: 'The doctor fish',
      d: 'In every pool, and they will go for your feet the moment you stop moving.' },
    { n: 'The bottle deposit',
      d: 'Twenty baht per plastic bottle taken past tier two, refunded on the way down. It works.' },
    { n: 'Huay Mae Khamin falls',
      d: 'Further north in the same national park, seven tiers again, and a fraction of the visitors.' }
  ],
  when: 'Open 08:00 to 16:30, upper tiers close earlier. Best from July to November when the water is high.',
  stay: 'Four to five hours.',
  move: 'Sixty-five kilometres from Kanchanaburi. Public bus from the bus station takes about ninety minutes.',
  eat: 'Stalls at the entrance. Nothing above tier two, which is deliberate.'
},

'KAN-sai-yok': {
  intro: [
    'Sai Yok National Park runs along the Khwae Noi northwest of Kanchanaburi, five hundred square kilometres of teak and bamboo forest in limestone hills, and the waterfall it is named for drops straight off a bank into the river rather than into a pool, which is unusual and makes it best seen from a boat.',
    'The Burma Railway ran through here, and sections of the formation survive in the forest along with the remains of a Japanese camp. Hin Dat hot springs, a short way off, were built by Japanese engineers and are still in use, which is an odd piece of continuity.',
    'The park holds Kitti’s hog-nosed bat, the bumblebee bat, which is among the smallest mammals on earth at about two grams and lives in a handful of limestone caves here and across the Burmese border. The caves are closed to visitors to protect it, which is the right decision.'
  ],
  see: [
    { n: 'Sai Yok Yai falls',
      d: 'Dropping straight into the Khwae Noi, best seen from the water rather than the bank.' },
    { n: 'The raft houses',
      d: 'Moored along the river in the park, which is the main reason to stay rather than visit.' },
    { n: 'The railway formation',
      d: 'Sections of the Burma Railway through the forest, with a Japanese camp site and a small memorial.' },
    { n: 'Hin Dat hot springs',
      d: 'Built by Japanese engineers during the war and still used, with two pools at about forty-five degrees.' },
    { n: 'Daowadung cave',
      d: 'Eight chambers of limestone formations, reached by a steep climb, and lit only by what you bring.' },
    { n: 'The bumblebee bat',
      d: 'Among the smallest mammals alive, found here in 1973. Its caves are closed, correctly.' }
  ],
  when: 'November to February. The falls are strongest from August to November.',
  stay: 'A day, or overnight in a raft house.',
  move: 'A hundred kilometres from Kanchanaburi on the Thong Pha Phum road. Bus or rented transport.',
  eat: 'Raft house restaurants, which is most of what there is.'
},

'KAN-three-pagodas': {
  intro: [
    'The Three Pagodas Pass is a low gap in the Tenasserim hills on the Burmese border, and it has been the invasion route between the two countries for six centuries. Burmese armies came through it to sack Ayutthaya in 1569 and again in 1767, and Siamese armies went the other way when they could.',
    'The three pagodas themselves are small, whitewashed and modern-looking, standing in a row on the Thai side of the line. They are not the attraction. What is here is a border market where Mon, Karen and Burmese traders cross to sell teak carving, gems of uncertain provenance, and goods brought over from Myanmar.',
    'The Burma Railway was intended to run through this pass and never reached it; construction stopped at Nam Tok when the war turned. The road up from Sangkhlaburi is long and winding, through country that is forested and thinly populated, and the pass itself is a quiet place to have arrived at the end of it.'
  ],
  see: [
    { n: 'The three pagodas',
      d: 'Small, white and in a row on the Thai side. Modest, and the historical weight is all in the location.' },
    { n: 'The border market',
      d: 'Mon and Karen traders, teak carving, lacquerware, and a certain amount of unverifiable jade.' },
    { n: 'The crossing',
      d: 'Open and closed according to the political weather on the Burmese side. Check before relying on it.' },
    { n: 'The road from Sangkhlaburi',
      d: 'Twenty kilometres of forest and hill, and the better part of the trip.' },
    { n: 'The Mon villages',
      d: 'Along the road, settled by refugees from Myanmar over several decades, with their own temples.' },
    { n: 'The end of the railway',
      d: 'The line was intended to come through here. It stopped eighty kilometres short when the war turned.' }
  ],
  when: 'November to February. The road is poor in the rains.',
  stay: 'Two hours, as part of a Sangkhlaburi trip.',
  move: 'Twenty kilometres from Sangkhlaburi, which is itself six hours from Kanchanaburi.',
  eat: 'Small Mon and Burmese places at the market.'
},

'KAN-sangkhlaburi': {
  intro: [
    'Sangkhlaburi sits at the top of the Khao Laem reservoir, six hours northwest of Kanchanaburi on a road that gets steadily emptier. It is a Mon town as much as a Thai one: refugees from Myanmar settled the far bank in the 1950s and 1980s, and the village there has its own temple, language and market.',
    'The two sides are joined by the Mon Bridge, four hundred and forty-five metres of hand-built wooden footbridge, which is the longest in Thailand and the second longest wooden bridge in the world. It was built by the villagers in 1986, collapsed in a flood in 2013 and was rebuilt by them again. It is repaired continuously and sways.',
    'When the dam filled in 1984 it drowned the old town, and in the dry season from about March the water drops far enough that the temple, Wat Saam Prasob, reappears in the middle of the lake. You can walk into it. In the wet season you can paddle over the roof.'
  ],
  see: [
    { n: 'The Mon Bridge',
      d: 'Four hundred and forty-five metres of hand-built wood, rebuilt by the villagers after the 2013 flood.' },
    { n: 'Dawn on the bridge',
      d: 'When Mon monks cross for the alms round and the mist is on the water. The reason to stay overnight.' },
    { n: 'The sunken temple',
      d: 'Wat Saam Prasob, drowned in 1984, walkable from about March when the reservoir drops.' },
    { n: 'The Mon village',
      d: 'Across the bridge: its own market, its own temple and a different language on the street.' },
    { n: 'Wat Wang Wiwekaram',
      d: 'The Mon temple above the town with a gold chedi modelled on Bodh Gaya and a view over the lake.' },
    { n: 'Boats on the reservoir',
      d: 'Hired at the shore, out over the drowned villages and up the arms of the lake.' }
  ],
  when: 'November to February, or March to May for the sunken temple to be walkable.',
  stay: 'Two days, which the journey justifies.',
  move: 'Six hours from Kanchanaburi by bus or minivan. A long day each way.',
  eat: 'Mon food on the far bank: khanom jeen with a Mon curry, which is distinct from the Thai version.'
},

'KAN-prasat-mueang-sing': {
  intro: [
    'Prasat Mueang Sing is the westernmost Khmer temple ever built, roughly a thousand kilometres from Angkor, standing on the bank of the Khwae Noi about forty kilometres from Kanchanaburi. It dates from the late twelfth or early thirteenth century, in the reign of Jayavarman VII, when Angkorian influence reached its furthest extent.',
    'The site is a walled rectangle of about eight hectares with a laterite sanctuary at the centre, built to the Bayon-period plan, with a moat and four gates. The carving that survives is in the national museum in Bangkok; what is here is the structure, the earthworks and the layout, set out clearly in mown grass.',
    'It was almost certainly a frontier post and a staging point on the trade route west towards the Three Pagodas Pass. Two prehistoric burials were excavated in the grounds and are displayed where they were found, which pushes occupation of the spot back well before the Khmer arrived. It is rarely busy.'
  ],
  see: [
    { n: 'The central sanctuary',
      d: 'Laterite, Bayon period, with the four-faced tower form that marks Jayavarman VII’s building programme.' },
    { n: 'The enclosure walls and gates',
      d: 'Eight hectares of them, with the moat still traceable, laid out in cut grass.' },
    { n: 'The prehistoric burials',
      d: 'Excavated in the grounds and displayed in situ, which puts people here long before the Khmer.' },
    { n: 'The river bank',
      d: 'The site sits directly on the Khwae Noi, which is what made it worth holding.' },
    { n: 'The emptiness',
      d: 'Almost nobody comes. On a weekday you will likely have it entirely to yourself.' },
    { n: 'Ban Kao museum',
      d: 'Nearby, built on a Neolithic cemetery excavated by a Danish team in the 1960s.' }
  ],
  when: 'Open 08:00 to 16:30. Cool season; there is very little shade.',
  stay: 'An hour and a half.',
  move: 'Forty kilometres from Kanchanaburi. Rented transport, or the train to Tha Kilen station and a short walk.',
  eat: 'Nothing on site. Back in Kanchanaburi.'
},

'KAN-elephants-kan': {
  intro: [
    'Thailand has somewhere around three thousand captive elephants and about the same number wild, and the captive ones have to earn their keep since logging was banned in 1989. For thirty years that meant trekking camps, where animals carried a steel howdah and two tourists up and down the same path all day.',
    'A number of projects in the valleys west of Kanchanaburi now work differently. The better ones have no riding, no bathing with visitors and no shows: you walk with the herd at a distance, watch them feed, and are told honestly where each animal came from. Several are run in partnership with Karen mahout families whose relationship with the animals goes back generations.',
    'The distinction matters and is not always obvious from a website. The questions worth asking are whether riding is offered at all, whether visitors get in the water with the animals, whether there are bullhooks on site, and how many people are in a group. A project that answers those clearly is usually the real thing.'
  ],
  see: [
    { n: 'Walking with the herd',
      d: 'At a distance, through forest and river, which is what the better projects offer instead of riding.' },
    { n: 'Feeding',
      d: 'An adult eats around a hundred and fifty kilos a day, and preparing it is most of what a sanctuary does.' },
    { n: 'The mahout families',
      d: 'Mostly Karen, with a relationship to the animals going back generations, and worth talking to.' },
    { n: 'The honest questions',
      d: 'No riding, no bathing with visitors, no bullhooks, small groups. A project that answers plainly is usually sound.' },
    { n: 'The river valleys',
      d: 'West of town towards Sai Yok, which is where most of the projects are and is beautiful country.' },
    { n: 'Elephant Nature Park',
      d: 'Near Chiang Mai, the project that set the standard, and worth looking at for comparison.' }
  ],
  when: 'November to February. Projects run year round.',
  stay: 'A full day; half-day visits are usually worse for the animals.',
  move: 'Thirty to sixty kilometres west of Kanchanaburi. Projects collect from town.',
  eat: 'Included, and usually vegetarian and good.'
},

'SUK-sukhothai': {
  intro: [
    'Sukhothai was the first independent Thai kingdom, founded in 1238 when two local lords threw off Khmer overlordship, and for about a century and a half it was the centre of a state that stretched from Luang Prabang to the Malay peninsula. It gave Thailand its alphabet, its characteristic walking Buddha and a founding myth that the country still teaches.',
    'The myth rests substantially on one object, the Ramkhamhaeng stele of 1292, which describes a kingdom where there are fish in the water and rice in the fields, where the king hears any subject who rings the bell at his gate, and where trade is untaxed. Scholars have argued for decades about whether it is genuinely thirteenth-century or a nineteenth-century composition, and the argument is not settled.',
    'What is not in doubt is the ruins. Unlike Ayutthaya, Sukhothai was not sacked; it declined and was absorbed, and the site was left to the forest until restoration began in the 1950s. The result is seventy square kilometres of lotus-bud chedis, lawns and ponds, and it is one of the most peaceful historical sites in Asia.'
  ],
  see: [
    { n: 'Wat Mahathat',
      d: 'The central temple: a lotus-bud chedi, two nine-metre standing Buddhas and about two hundred subsidiary chedis.' },
    { n: 'Wat Si Chum',
      d: 'A fifteen-metre seated Buddha wedged into a roofless brick box, visible through a slot. The one people remember.' },
    { n: 'Wat Sa Si',
      d: 'On an island in a pond, with a walking Buddha in the Sukhothai style that defined Thai sculpture.' },
    { n: 'Wat Si Sawai',
      d: 'Three Khmer prangs from before the Thai kingdom, converted to Buddhist use afterwards.' },
    { n: 'The bicycle',
      d: 'Thirty baht a day at the gate. The park is far too large to walk and the lanes are flat and shaded.' },
    { n: 'The Ramkhamhaeng museum',
      d: 'At the entrance, holding a copy of the stele and the best of the sculpture found on site.' }
  ],
  when: 'November to February. Loi Krathong here, in November, is held in the park itself and is extraordinary.',
  stay: 'A full day for the central, north and west zones.',
  move: 'New Sukhothai is twelve kilometres east; songthaews run to the park constantly. Airport or bus from Bangkok.',
  eat: 'Sukhothai noodles, a local dish with green beans and ground peanut, at Jayhae in the new town.'
},

'SUK-wat-si-chum': {
  intro: [
    'Wat Si Chum is a single building: a square brick mondop with walls three metres thick and no roof, containing a seated Buddha fifteen metres high that fills it almost exactly. The gap between the image and the wall is narrow enough to touch both at once.',
    'The front is open as a tall vertical slot, so that from outside you see the face and one gilded hand and nothing else, with the rest of the figure in shadow behind the brick. The hand is the detail people photograph, fingers laid over the knee, gold leaf applied over centuries by visitors.',
    'Inside the left-hand wall is a stair, now closed, that runs up through the thickness of the brick to the roof. Over three hundred engraved slate slabs showing Jataka tales once lined its ceiling; most are in museums. The stair is the origin of a persistent story that monks used to speak through it to make the Buddha appear to talk, which may or may not be true and is too good to leave out.'
  ],
  see: [
    { n: 'The slot view',
      d: 'From the approach, the face and one gilded hand framed in a tall gap in the brick, and nothing else.' },
    { n: 'The hand',
      d: 'Fingers over the knee, gold-leafed by visitors over several centuries until it is noticeably thicker than the rest.' },
    { n: 'The scale inside',
      d: 'Fifteen metres of Buddha in a box that barely holds it. You can touch both at once.' },
    { n: 'The hidden stair',
      d: 'Running up inside the left wall to the roof, now closed, and the source of the talking Buddha story.' },
    { n: 'The Jataka slates',
      d: 'Over three hundred engraved slabs once lined the stair ceiling. Most are in the Bangkok national museum.' },
    { n: 'The northern zone',
      d: 'Si Chum is outside the walls with Wat Phra Phai Luang nearby, and the zone is far quieter than the centre.' }
  ],
  when: 'Open 07:30 to 18:00. Morning, when the light comes into the slot.',
  stay: 'Thirty minutes.',
  move: 'Northern zone, about two kilometres from the central zone. A separate small ticket or a combined one.',
  eat: 'Nothing nearby. Back towards the central zone entrance.'
},

'SUK-si-satchanalai': {
  intro: [
    'Si Satchanalai was Sukhothai’s sister city, the seat of the crown prince, about fifty-five kilometres up the Yom river. It was founded at the same period and survived into the Ayutthaya era as a ceramics centre, and the ruins occupy a bend of the river inside an earth rampart.',
    'It is a better experience than Sukhothai for most people, and the reason is simple: there are fewer visitors and more trees. The site was left largely unrestored for longer and the forest was not cleared as thoroughly, so the chedis stand among teak and bamboo rather than on lawns, which is closer to how the ruins looked for five hundred years.',
    'Wat Chang Lom is the signature building, a Sri Lankan-style bell chedi with thirty-nine elephants in brick and stucco buttressing the base, their front halves emerging from the wall. Wat Chedi Chet Thaeo nearby has thirty-three chedis in a single enclosure, every one a different design, which reads as a catalogue of what the period could do.'
  ],
  see: [
    { n: 'Wat Chang Lom',
      d: 'Thirty-nine stucco elephants buttressing a bell chedi, their front halves standing out of the brick.' },
    { n: 'Wat Chedi Chet Thaeo',
      d: 'Thirty-three chedis in one enclosure, no two alike, which is the best single lesson in Sukhothai form.' },
    { n: 'Wat Nang Phaya',
      d: 'With a wall of stucco floral relief, under a shelter, which is the finest surviving plasterwork on the site.' },
    { n: 'Wat Khao Phanom Phloeng',
      d: 'On a hill inside the walls, reached by a stone stair, with the whole site laid out below.' },
    { n: 'The bicycle',
      d: 'Essential again. The site is large, wooded and flat, and the lanes are pleasant.' },
    { n: 'The kilns at Ban Ko Noi',
      d: 'Five kilometres north: the dragon kilns that fired Sangkhalok celadon for export across Asia.' }
  ],
  when: 'November to February. The teak is bare in the hot season and green in the rains.',
  stay: 'Half a day.',
  move: 'Fifty-five kilometres north of Sukhothai. Bus towards Si Satchanalai, then a short songthaew.',
  eat: 'Small places at the entrance. Very little choice.'
},

'SUK-sawankhalok-kilns': {
  intro: [
    'Between about 1300 and 1600 the kilns along the Yom river at Ban Ko Noi produced Sangkhalok ware, a celadon and underglaze-painted stoneware that was exported across Southeast Asia and as far as Japan and the Philippines. More than two hundred kilns have been identified on this stretch of bank.',
    'They are cross-draught dragon kilns: long brick tunnels built into the slope, fired from the lower end with the flame drawn up through the stacked ware to a chimney at the top. Two have been excavated and left in place under cover, with the wasters, the saggars and the collapsed roof exactly where the archaeologists found them.',
    'That is what makes the site unusual. Most ceramic museums show you the finished pot; this one shows you the failures still stacked in the kiln where the firing went wrong six hundred years ago, which tells you considerably more about how the work was actually done.'
  ],
  see: [
    { n: 'The excavated kilns',
      d: 'Two under cover, left exactly as dug, with the wasters still stacked where the firing failed.' },
    { n: 'The dragon kiln form',
      d: 'A long tunnel built into the slope, fired at the bottom, with the heat drawn up through the stack.' },
    { n: 'The site museum',
      d: 'Small, with Sangkhalok celadon and the painted fish-and-flower ware that was the export staple.' },
    { n: 'The export trade',
      d: 'This stuff has been dredged from wrecks across the South China Sea and dug up in Japan and the Philippines.' },
    { n: 'The river bank',
      d: 'Two hundred kilns identified along it, most still buried, in an entirely ordinary stretch of farmland.' },
    { n: 'Si Satchanalai',
      d: 'Five kilometres south, and the two are always visited together.' }
  ],
  when: 'Open 08:00 to 17:00. Cool season.',
  stay: 'An hour.',
  move: 'Five kilometres north of Si Satchanalai historical park, on the river road.',
  eat: 'Nothing here. Si Satchanalai or Sawankhalok town.'
},

'SUK-kamphaeng-phet': {
  intro: [
    'Kamphaeng Phet was the third city of the Sukhothai league and its southern bastion; the name means diamond wall, which is a reference to the fortifications. It sits on the Ping river eighty kilometres south of Sukhothai, and the ruins split into a walled town site and, more interestingly, a forest zone outside the wall.',
    'The forest zone, Aranyik, was where the meditation monasteries stood, and it is largely laterite rather than brick, which weathers differently and gives the ruins a dark, rough texture quite unlike Sukhothai’s. Wat Phra Si Iriyabot has the remains of four Buddha images in the four postures on one platform, standing, walking, seated and reclining.',
    'Hardly anybody comes. It is on the UNESCO listing alongside Sukhothai and Si Satchanalai and receives a small fraction of their visitors, which on a weekday means you may genuinely be alone among the trees with a laterite temple. The bicycle advice applies here as elsewhere.'
  ],
  see: [
    { n: 'Wat Phra Si Iriyabot',
      d: 'Four Buddha postures on one platform, all four damaged, with the standing figure the best preserved.' },
    { n: 'Wat Chang Rob',
      d: 'A hilltop chedi with elephant buttresses, larger than Si Satchanalai’s, in open forest.' },
    { n: 'The Aranyik forest zone',
      d: 'Laterite rather than brick, among trees, and the reason to come here rather than only to Sukhothai.' },
    { n: 'The city walls',
      d: 'Substantial earth ramparts and laterite facing still standing around the town site.' },
    { n: 'Wat Phra Kaeo',
      d: 'Inside the walls, with weathered laterite Buddhas that have lost their stucco and look the better for it.' },
    { n: 'The quiet',
      d: 'A UNESCO site that receives a tiny fraction of Sukhothai’s visitors. On a weekday it is empty.' }
  ],
  when: 'November to February. The forest zone is shaded and tolerable even in the hot season.',
  stay: 'Half a day.',
  move: 'Eighty kilometres south of Sukhothai on the Bangkok road. Buses stop here.',
  eat: 'The night market in the modern town, which is good and entirely local.'
},

'SUK-phitsanulok': {
  intro: [
    'Phitsanulok is a river city and the main rail junction of the lower north, which is why most people encounter it: it is where you change trains. It was briefly the capital of Ayutthaya under King Naresuan in the 1580s and was almost entirely destroyed by fire in 1955, so the old town is gone.',
    'What survived is the reason to stop. Wat Phra Si Rattana Mahathat holds the Phra Buddha Chinnarat, cast in 1357, which is very widely considered the most beautiful Buddha image in Thailand. The flame halo surrounding the figure, the particular set of the face and the fingers of equal length were all copied endlessly afterwards.',
    'The Sergeant Major Thawee folk museum on the edge of town is an eccentric private collection of rural tools, bird traps, fish traps and the apparatus of pre-industrial Thai life, assembled by one man over decades, and it is a great deal better than that description makes it sound.'
  ],
  see: [
    { n: 'Phra Buddha Chinnarat',
      d: 'A 1357 bronze in a flame halo, widely held to be the finest Buddha image in the country.' },
    { n: 'The temple itself',
      d: 'Busy with Thai pilgrims rather than foreign visitors, which changes the feel of it entirely.' },
    { n: 'The folk museum',
      d: 'One man’s collection of rural Thai tools and traps, dense, idiosyncratic and quietly brilliant.' },
    { n: 'The night bazaar',
      d: 'On the river bank, known for phak bung loi fa, morning glory tossed flaming through the air to a waiting plate.' },
    { n: 'The floating restaurants',
      d: 'On the Nan river, which is where the city eats on a warm evening.' },
    { n: 'The rail junction',
      d: 'Northern line trains split here. It is the practical reason most travellers pass through.' }
  ],
  when: 'November to February. The temple is busy on Buddhist holy days.',
  stay: 'Half a day, or a night between trains.',
  move: 'On the northern railway, five to six hours from Bangkok, and an hour from Sukhothai by bus.',
  eat: 'The night bazaar, and the flying vegetable, which is a genuine local speciality rather than a gimmick.'
},

'SUK-phu-hin-rong-kla': {
  intro: [
    'Between 1968 and 1982 this mountain was the headquarters of the Communist Party of Thailand. It held a political and military school, a field hospital, a printing press, an air-raid shelter and a population of several thousand, and the Thai army spent fourteen years and a great deal of ordnance failing to take it.',
    'It fell not to force but to an amnesty. In 1980 the government offered insurgents the chance to come down with no charges, and over the following two years most of them did, many of them students who had fled the Bangkok university massacres of 1973 and 1976. The camp was abandoned and declared a national park in 1984.',
    'The buildings are still there in the pine forest: the school with its blackboard, the hospital with its operating table, the shelter dug into the rock. The park has left them standing with modest signage and no particular editorial line, which is unusual for a site about a period Thailand finds difficult, and makes it a quietly powerful place to walk round.'
  ],
  see: [
    { n: 'The political and military school',
      d: 'A long wooden building in the pines with the blackboard still in place.' },
    { n: 'The field hospital',
      d: 'With the operating table and some of the equipment, which was better supplied than the army expected.' },
    { n: 'The air-raid shelter',
      d: 'Cut into rock, and the reason fourteen years of bombardment achieved so little.' },
    { n: 'Lan Hin Taek',
      d: 'A plateau of cracked sandstone with fissures metres deep, used as cover and now a walking area.' },
    { n: 'The pine forest',
      d: 'Natural Pinus merkusii at about sixteen hundred metres, which is why the air up here is cold and dry.' },
    { n: 'The cold',
      d: 'December and January see single figures overnight and occasional frost, which Thailand finds remarkable.' }
  ],
  when: 'November to February for the cold and the flowers. The park is busy at New Year.',
  stay: 'A full day, or camp overnight.',
  move: 'A hundred and twenty kilometres from Phitsanulok on a winding road. Rented transport is the only practical way.',
  eat: 'Park restaurant at the headquarters. Bring what you want beyond that.'
},

'SUK-tak-bhumibol': {
  intro: [
    'The Bhumibol Dam was finished in 1964 and is the tallest in Thailand, a concrete arch a hundred and fifty-four metres high across the Ping river. Behind it sits a reservoir a hundred and fifty kilometres long, reaching almost to the Chiang Mai provincial border, with three hundred square kilometres of water in a drowned mountain valley.',
    'Almost no foreign visitors come here. What exists instead is a Thai domestic holiday industry of raft houses, towed out by boat and moored in quiet arms of the lake, where groups come for a weekend to fish, eat and sleep on the water with nothing around them but forest and limestone.',
    'The scale takes a while to register. Boats run for hours between the landings, the shoreline folds back on itself constantly, and in the dry season the drawdown leaves pale bands of exposed rock fifty metres up the hillsides. It is a long way from anything, which is rather the point.'
  ],
  see: [
    { n: 'The raft houses',
      d: 'Towed out and moored in quiet arms of the lake. The entire reason to come, and almost entirely Thai.' },
    { n: 'The dam',
      d: 'A hundred and fifty-four metres of concrete arch, with a viewpoint and a small visitor centre.' },
    { n: 'The drawdown bands',
      d: 'In the dry season the water drops tens of metres and leaves pale rings round every hillside.' },
    { n: 'Fishing',
      d: 'Which is what most Thai visitors are here for, with tackle hired at the landings.' },
    { n: 'The long boat journeys',
      d: 'Hours between points, through steep forested arms, with nothing built on any shore.' },
    { n: 'Doi Khun Tan and Tak town',
      d: 'On the way, if you are driving up from the south, and worth a stop.' }
  ],
  when: 'November to February. The lake is fullest from October.',
  stay: 'Two days on a raft house.',
  move: 'From Tak town, then a long road to the dam landing. Rented transport, and arrange the raft in advance.',
  eat: 'On the raft, cooked by the operators, usually fish from the lake.'
},

'SUK-umphang': {
  intro: [
    'Thi Lo Su is the largest waterfall in Thailand: about two hundred and fifty metres across and two hundred high, falling in a wide curtain over a limestone bluff into a pool at the bottom. In the wet season the volume is very large indeed and the spray reaches the viewing platforms.',
    'Getting there is the filter. The road from Mae Sot to Umphang, known as the Sky Highway, is a hundred and sixty-four kilometres with something over a thousand bends and takes four to five hours. From Umphang it is a further forty-five kilometres, usually broken by a raft trip down the Mae Klong river with a night camped on the bank.',
    'That combination means the falls receive a fraction of the visitors that a feature of this size would otherwise get. The area is Karen country, close to the Burmese border, with refugee camps nearby and a long history of cross-border movement, and the trips are almost all run by Karen guides out of Umphang.'
  ],
  see: [
    { n: 'The falls',
      d: 'Two hundred and fifty metres wide, in tiers, with viewing platforms at three levels and a pool to swim in.' },
    { n: 'The raft trip in',
      d: 'Down the Mae Klong on bamboo or rubber, usually with a night camped on the bank, which is the real journey.' },
    { n: 'The Sky Highway',
      d: 'A thousand and more bends between Mae Sot and Umphang. Four to five hours and not for weak stomachs.' },
    { n: 'The Karen villages',
      d: 'Along the river and the road, and the guides are almost all from them.' },
    { n: 'The wet season volume',
      d: 'August to November is when it is most impressive, and also when the road is at its worst.' },
    { n: 'Umphang town',
      d: 'A single quiet street at the end of the road, with guesthouses and the trip operators.' }
  ],
  when: 'November to February for the roads, August to November for the water. The park closes in the deepest rains.',
  stay: 'Three days from Mae Sot, including the journey.',
  move: 'Four to five hours from Mae Sot by songthaew or rented pickup. There is no quick way.',
  eat: 'In Umphang, which has a handful of small places and a morning market.'
},

'CHM-chiang-mai-old-city': {
  intro: [
    'Chiang Mai was founded in 1296 by King Mangrai as the capital of Lan Na, the kingdom of a million rice fields, and it stayed independent or semi-independent of Bangkok until the end of the nineteenth century. That history is why the architecture, the food, the language and the temperament are all noticeably different from the central plain.',
    'The old city is a square of about one and a half kilometres a side, defined by a moat and the remains of a brick wall, with the corner bastions and five gates partly rebuilt. Inside it are something close to thirty working temples, which at that density means you cannot walk three minutes without passing one.',
    'It is small enough that you will cross it several times a day on foot, and the scale is the main pleasure: lanes rather than roads, two-storey buildings, dogs asleep in the shade, and a temple courtyard whenever you want to sit down. The traffic circles the moat and largely leaves the interior alone.'
  ],
  see: [
    { n: 'The moat and the wall',
      d: 'A square one and a half kilometres a side, with Tha Phae Gate and the corner bastions rebuilt.' },
    { n: 'Wat Chedi Luang',
      d: 'The great truncated chedi in the centre, and monk chat most afternoons.' },
    { n: 'Wat Phra Singh',
      d: 'The grandest Lanna compound, with a small wooden viharn behind it holding 1820s murals.' },
    { n: 'The Sunday Walking Street',
      d: 'Ratchadamnoen closed to traffic from four, running the length of the old city.' },
    { n: 'The lanes',
      d: 'Soi 1 to 9 off Ratchadamnoen, where the guesthouses, coffee places and small temples are.' },
    { n: 'Khao soi',
      d: 'The northern curry noodle dish, with crisp noodles on top. Khao Soi Khun Yai, inside the walls, is the one.' }
  ],
  when: 'November to February. Avoid late February to April, when the valley fills with smoke.',
  stay: 'Three days inside the walls, more with the mountain and the valleys.',
  move: 'Flights from Bangkok in an hour, or the overnight sleeper train, which is a far better journey.',
  eat: 'Khao soi, sai ua sausage and nam prik ong, all of which are Lanna rather than Thai.'
},

'CHM-doi-suthep': {
  intro: [
    'Wat Phra That Doi Suthep stands at about a thousand metres on the mountain west of the city and is the temple Chiang Mai is identified with. The founding story is that a white elephant carrying a relic of the Buddha was released to choose the site, climbed the mountain, trumpeted three times, turned round three times and died where the chedi now stands.',
    'The road up was built in 1935 by a monk named Khruba Srivichai, who organised the labour by asking villages across the north to each send workers for a stretch; it was finished in five months and six days with no government money. Before that, pilgrims walked up, which took five hours.',
    'From the car park, three hundred and six steps climb between two long naga balustrades to the terrace. There is also a funicular for anyone who would rather not. At the top the chedi is a slab of gold plate that is genuinely dazzling in sun, and the terrace looks out over the whole valley with the airport runway laid out in the middle of it.'
  ],
  see: [
    { n: 'The 306 steps',
      d: 'Between two naga balustrades, in shade. A funicular runs for anyone who needs it.' },
    { n: 'The gold chedi',
      d: 'Plated rather than leafed, so it reflects hard in sun, with four umbrellas at the corners.' },
    { n: 'The terrace view',
      d: 'The whole Ping valley, with the airport runway in the middle, best in the hour after dawn before the haze.' },
    { n: 'Khruba Srivichai’s shrine',
      d: 'At the foot of the mountain road, to the monk who organised its building in 1935 without government funds.' },
    { n: 'The monks’ chanting',
      d: 'Around six in the evening in the main hall, which almost no day visitors stay for.' },
    { n: 'Bhubing Palace and Doi Pui',
      d: 'Further up the same road: a royal winter residence with gardens, and a Hmong village above it.' }
  ],
  when: 'Open 06:00 to 20:00. Early morning for the view before the haze builds.',
  stay: 'Two hours, or half a day with Bhubing and Doi Pui.',
  move: 'Red songthaew from Chang Phuak gate or Nimman, about forty minutes up the mountain.',
  eat: 'Stalls at the car park. Better to eat in the city.'
},

'CHM-wat-chedi-luang': {
  intro: [
    'The chedi at the centre of Wat Chedi Luang was begun in 1391 and raised over the following century to about eighty metres, which made it the tallest structure in the Lan Na kingdom. The Emerald Buddha stood in its eastern niche for eighty-four years before a Lao king took it to Luang Prabang.',
    'In 1545 an earthquake brought the top thirty metres down. It was never rebuilt, and the decision not to rebuild it is why the temple is worth visiting: what you walk round is a vast stepped brick mass with elephants at the base, broken off flat at the top, which is far more affecting than a complete chedi would be.',
    'A restoration in the 1990s, funded by UNESCO and Japan, reconstructed the naga staircases and some of the elephants in a style that does not match the surviving fifteenth-century work, and this has been argued about ever since. The eastern niche now holds a jade replica of the Emerald Buddha presented in 1995.'
  ],
  see: [
    { n: 'The broken chedi',
      d: 'Eighty metres reduced to fifty by the 1545 earthquake and deliberately left unrepaired at the top.' },
    { n: 'The elephants at the base',
      d: 'Some original fifteenth-century brick and stucco, some 1990s reconstruction, and the difference is visible.' },
    { n: 'The Emerald Buddha niche',
      d: 'On the east face, holding a jade replica since 1995. The original is in Bangkok.' },
    { n: 'Monk chat',
      d: 'Most afternoons under the trees: young monks practising English and willing to be asked anything.' },
    { n: 'The city pillar',
      d: 'In a small building in the grounds, which women may not enter, holding the inthakhin post of 1296.' },
    { n: 'The gum tree',
      d: 'A dipterocarp said to be as old as the city, which local belief holds will fall when Chiang Mai does.' }
  ],
  when: 'Open 06:00 to 18:00. Monk chat usually from one to six.',
  stay: 'An hour.',
  move: 'Centre of the old city, a few minutes from anywhere inside the walls.',
  eat: 'The lanes around Ratchadamnoen, or the Chiang Mai Gate market in the evening.'
},

'CHM-wat-phra-singh': {
  intro: [
    'Wat Phra Singh is the highest-ranked temple in Chiang Mai and the largest compound inside the walls, founded in 1345 to hold the ashes of King Mangrai’s son. The main viharn is a nineteenth-century rebuild and is grand rather than interesting; the building worth walking past it for is behind.',
    'Viharn Lai Kham is small, wooden and dark, with a gilded facade and a red lacquer and gold stencilled interior. On its side walls are murals painted in the 1820s showing two stories, and what makes them remarkable is the incidental detail: Lanna dress, tattoos, market scenes, Chinese traders, buffalo, courtship, and a level of everyday observation that almost no other Thai mural of the period attempts.',
    'The temple is also the centre of the Songkran celebration in April, when the Phra Singh image is paraded through the city and the whole compound is packed. For the rest of the year it is busy but manageable, and the murals are usually empty.'
  ],
  see: [
    { n: 'Viharn Lai Kham',
      d: 'Small, wooden and dark, with a gold stencilled interior and the best murals in northern Thailand.' },
    { n: 'The 1820s murals',
      d: 'Full of incidental Lanna life: tattoos, markets, Chinese traders, courtship, buffalo. Give them twenty minutes.' },
    { n: 'The Phra Singh image',
      d: 'In Lai Kham, of disputed origin, and paraded through the city at Songkran.' },
    { n: 'The scripture library',
      d: 'Raised on a high stucco base to keep manuscripts away from damp and insects, and finely carved.' },
    { n: 'The main viharn',
      d: 'Nineteenth-century, very large, and where most visitors stop without going further in.' },
    { n: 'Songkran',
      d: 'April, when the compound is the centre of the city’s celebration and entirely full.' }
  ],
  when: 'Open 06:00 to 20:00. Any time; the murals are indoors and lit.',
  stay: 'An hour.',
  move: 'Western end of Ratchadamnoen inside the old city.',
  eat: 'Khao soi places on Ratchadamnoen, or walk out of Suan Dok gate for more.'
},

'CHM-doi-inthanon': {
  intro: [
    'Doi Inthanon is the highest point in Thailand at two thousand five hundred and sixty-five metres, which is high enough for the summit to carry cloud forest, moss, tree ferns and rhododendron, and to record frost most winter nights. The national park around it covers five hundred square kilometres of the Thanon Thong Chai range.',
    'The summit itself is an anticlimax: a car park, a sign and a short boardwalk through dripping moss forest. The things worth the drive are elsewhere. Ang Ka Nature Trail, a few hundred metres of boardwalk over sphagnum bog in the cloud forest, is the single most unusual piece of habitat in Thailand.',
    'The two chedis just below the summit were built in 1987 and 1992 for the king and queen’s sixtieth birthdays, and sit on an exposed ridge with terraced gardens around them. Lower down are Karen and Hmong villages growing coffee, strawberries and cut flowers under a royal project set up in the 1970s to replace opium.'
  ],
  see: [
    { n: 'Ang Ka Nature Trail',
      d: 'A short boardwalk through sphagnum bog and cloud forest at the summit, dripping and mossed and quite unlike anywhere else in Thailand.' },
    { n: 'The two royal chedis',
      d: 'On an exposed ridge below the summit, with terraced gardens and a view down the whole range.' },
    { n: 'Wachirathan falls',
      d: 'Eighty metres, on the way up, with spray that reaches the viewing platform.' },
    { n: 'Kew Mae Pan trail',
      d: 'A three-kilometre ridge walk with a Karen guide, open November to May, with the best view in the park.' },
    { n: 'The Karen coffee villages',
      d: 'Mae Klang Luang and Ban Khun Klang, growing arabica under the royal project that replaced opium.' },
    { n: 'The cold',
      d: 'Frost most winter nights at the summit, and single figures by day in December. Take a jacket.' }
  ],
  when: 'November to February for clear air and cold. Kew Mae Pan closes June to October.',
  stay: 'A full day.',
  move: 'A hundred kilometres from Chiang Mai. Rented car, songthaew from Chom Thong, or a day tour.',
  eat: 'The Karen village cafes at Mae Klang Luang, which serve their own coffee.'
},

'CHM-nimman': {
  intro: [
    'Nimmanhaemin is the quarter west of the moat, built up around Chiang Mai University from the 1960s, and it is where the city’s modern life happens. The grid of numbered sois off the main road holds most of the independent coffee roasters, the design shops, the small galleries and the bars that are not aimed at tourists.',
    'Chiang Mai has an unusually serious coffee culture for a Thai city, which comes directly from the arabica grown on the hills an hour away under the royal projects. A number of roasters here buy single-estate from specific Karen and Hmong villages and will tell you which one, which is not a conversation you can have in most of Asia.',
    'It has also become the centre of the city’s long-stay foreign population, which has pushed rents up and filled several sois with coworking spaces. The effect is a quarter that feels less Thai than the old city and more comfortable, depending entirely on what you came for.'
  ],
  see: [
    { n: 'The coffee roasters',
      d: 'Single-estate arabica from named villages an hour up the hill. Ristr8to and Graph are the usual starting points.' },
    { n: 'The numbered sois',
      d: 'One to seventeen off Nimmanhaemin Road, each with its own character, and all walkable.' },
    { n: 'The design shops',
      d: 'Ceramics, textiles and furniture by Chiang Mai makers, which is a real industry here rather than a souvenir trade.' },
    { n: 'One Nimman',
      d: 'A brick-built square of shops and a small night market, which is pleasant and entirely synthetic.' },
    { n: 'The MAIIAM museum',
      d: 'Twenty minutes east in San Kamphaeng: the best contemporary art museum in the north, in a mirrored-tile shed.' },
    { n: 'Wat Umong',
      d: 'Fifteen minutes southwest: a forest monastery with brick tunnels, and the antidote to all of this.' }
  ],
  when: 'Year round. Evenings.',
  stay: 'An evening, or a base for a longer stay.',
  move: 'Two kilometres west of the old city. Walkable, or a few minutes by songthaew.',
  eat: 'Everything from street carts to tasting menus. Tong Tem Toh for northern food on Soi 13.'
},

'CHM-sunday-walking-street': {
  intro: [
    'From four on Sunday afternoon, Ratchadamnoen is closed to traffic from Tha Phae Gate to Wat Phra Singh, a straight kilometre through the middle of the old city, and filled with stalls. It runs until about ten and it is the best market in northern Thailand.',
    'The distinguishing feature is that a high proportion of what is sold is made by the person selling it, and much of it comes from the hill communities: Hmong embroidery, Karen weaving, Akha silver, indigo-dyed cotton from villages a few hours away. There is also a great deal of mass-produced tat, and telling them apart is a matter of looking at hands.',
    'The temple courtyards along the route open as food halls, with tables set up in the grounds and a dozen stalls round the edge, which is both the cheapest and the most pleasant way to eat here. At six the national anthem plays and the entire street stops moving and stands still, which is worth being ready for.'
  ],
  see: [
    { n: 'The temple food courts',
      d: 'Wat Phan On and others open their courtyards with tables and stalls, which is where to eat.' },
    { n: 'The hill community crafts',
      d: 'Hmong embroidery, Karen weaving, Akha silver and indigo cotton, sold by the people who made it.' },
    { n: 'The anthem at six',
      d: 'The whole street stops and stands still for about a minute. Do the same.' },
    { n: 'The Saturday market too',
      d: 'Wua Lai Road south of the moat, smaller, more silverwork, and considerably less crowded.' },
    { n: 'The blind musicians',
      d: 'Playing at several points along the street, which is a long-standing fixture rather than a novelty.' },
    { n: 'The crush',
      d: 'By seven it is shoulder to shoulder. Arriving at four is a different and better experience.' }
  ],
  when: 'Sunday from about 16:00 to 22:00. Arrive at four.',
  stay: 'Three hours.',
  move: 'Runs through the middle of the old city. Walk in from any gate.',
  eat: 'In the temple courtyards, which is cheaper and better than anything on the street itself.'
},

'CHM-elephant-nature-park': {
  intro: [
    'Elephant Nature Park was founded in the 1990s by Sangduen Chailert, known as Lek, a Thai woman from a Karen village who began buying elephants out of logging and trekking camps. It now holds around a hundred rescued animals on a stretch of the Mae Taeng valley an hour north of Chiang Mai.',
    'It does not offer riding, and it stopped offering bathing with visitors some years ago on the grounds that even that is more contact than the animals should have. What a visit consists of is walking with a group at a distance, watching the herds feed and interact, hearing where each animal came from and in many cases what was done to it.',
    'The project has been the main driver of the shift across Thailand away from riding camps, and its influence is why there are now several dozen no-riding sanctuaries in the north. It has also attracted criticism for the number of visitors it takes and for the cost. Both the achievement and the criticism are real.'
  ],
  see: [
    { n: 'The herds',
      d: 'Around a hundred animals in social groups that formed here, many of them blind, lame or scarred from working.' },
    { n: 'The histories',
      d: 'Told individually, and not softened. Several animals were injured in logging or by landmines on the border.' },
    { n: 'Feeding',
      d: 'An adult eats around a hundred and fifty kilos a day, and preparing it occupies most of the staff.' },
    { n: 'No riding, no bathing',
      d: 'Both discontinued deliberately, which is the standard the better projects elsewhere now follow.' },
    { n: 'The dogs and buffalo',
      d: 'Several hundred rescued dogs and a herd of buffalo also live here, which surprises most visitors.' },
    { n: 'Booking ahead',
      d: 'Weeks in advance in high season. Day visits and overnight stays both fill.' }
  ],
  when: 'Year round. Book well ahead from November to February.',
  stay: 'A full day, or overnight.',
  move: 'An hour north of Chiang Mai. Transport is included and collects from the city.',
  eat: 'Vegetarian buffet included, and good.'
},

'CHM-mae-kampong': {
  intro: [
    'Mae Kampong is a village of about a hundred and fifty households built along a stream in a steep valley at thirteen hundred metres, an hour east of Chiang Mai. It was founded in the 1890s by people who came to grow miang, the fermented tea leaf that northern Thais chew, and it still grows tea and coffee under the forest canopy.',
    'In 2000 the village set up a community-based tourism scheme, with homestays allocated on a rota so that the income is shared rather than concentrated, and a village committee that sets the rules. It is one of the oldest and best-run such schemes in Thailand and is studied by other villages.',
    'What you get is a wooden house on stilts over the stream, a shared dinner with the family, mist in the valley most mornings, and a temperature ten degrees below Chiang Mai’s. The village has become popular enough at weekends that the single lane fills with cars; midweek it is quiet.'
  ],
  see: [
    { n: 'The homestays',
      d: 'Allocated on a rota so the income is shared. Wooden houses on stilts over the stream.' },
    { n: 'The miang and coffee',
      d: 'Fermented tea leaf, which is what the village was founded on, and arabica grown under the canopy.' },
    { n: 'The waterfall',
      d: 'Seven tiers behind the village, reached on a path from the top of the lane.' },
    { n: 'Wat Khantha Phueksa',
      d: 'A small wooden temple built over the stream, with a hollow-log drum, at the centre of the village.' },
    { n: 'The morning mist',
      d: 'Filling the valley below the houses most mornings from November to February.' },
    { n: 'Midweek',
      d: 'Weekends bring Chiang Mai cars and fill the single lane. Tuesday is a different village.' }
  ],
  when: 'November to February for the cold and the mist. Avoid weekends.',
  stay: 'One night.',
  move: 'An hour east of Chiang Mai by rented transport, or a songthaew from Mae On.',
  eat: 'With the homestay family, which is included and is the point.'
},

'CHM-doi-pui-hmong': {
  intro: [
    'Doi Pui village sits above Bhubing Palace on the Doi Suthep mountain road, at about fifteen hundred metres, and is a Hmong settlement that has been there since the 1920s. It is the most accessible hill village from Chiang Mai, which has made it the most commercial, and expectations should be set accordingly.',
    'What is honest here is the setting and the history. The small opium museum, two rooms in a village house, is a straightforward account of the crop that funded this and every other Hmong village in the north until the royal projects and the eradication programmes of the 1970s and 1980s replaced it.',
    'The terraced flower gardens below the village are planted for visitors and are frankly pretty rather than authentic. The walk up through the lanes behind, past houses, pigs and gardens, is where the village actually is, and almost nobody goes there.'
  ],
  see: [
    { n: 'The opium museum',
      d: 'Two rooms, plainly presented, about what paid for this village until the 1980s.' },
    { n: 'The flower terraces',
      d: 'Planted for visitors, unashamedly, and photogenic.' },
    { n: 'The lanes behind',
      d: 'Up past the houses and gardens, where the village is a village. Almost nobody walks up here.' },
    { n: 'The Hmong embroidery',
      d: 'Sold throughout, with the older pieces quite different from the new, if you look.' },
    { n: 'Bhubing Palace below',
      d: 'The royal winter residence, with gardens open when the family is not in residence.' },
    { n: 'The view',
      d: 'Down the far side of the ridge away from the city, which is the one Doi Suthep does not give you.' }
  ],
  when: 'November to February. Bhubing gardens close in January when the family visits.',
  stay: 'An hour and a half, combined with Doi Suthep.',
  move: 'Red songthaew continues past Doi Suthep and Bhubing, for a little more.',
  eat: 'Noodle stalls in the village. Nothing special.'
},

'CHM-bua-thong': {
  intro: [
    'The Bua Thong falls run down a limestone slope about an hour north of Chiang Mai, and the rock is coated in a layer of calcium carbonate deposited by the water itself. That coating is porous and slightly rough, and the result is that it grips a bare foot almost perfectly, so you can walk straight up the face of the waterfall.',
    'This sounds like an exaggeration until you try it. The rock is not slippery in the way wet limestone normally is; the traction is closer to a tennis court. Ropes are fixed at the steeper sections but most people do not need them, and children go up and down the lower tiers without difficulty.',
    'It is free, run by the forestry department, and popular with Thai families at weekends, which gives it a cheerful municipal-swimming-pool atmosphere. Above the falls is the Chet Si Fountain, a limestone spring that feeds the whole thing and is a clear turquoise pool in the forest.'
  ],
  see: [
    { n: 'Walking up the falls',
      d: 'The calcium carbonate coating grips bare feet. Shoes are worse than useless; take them off.' },
    { n: 'The three tiers',
      d: 'Each climbable, with fixed ropes at the steeper spots that most people do not need.' },
    { n: 'Chet Si Fountain',
      d: 'The limestone spring above the falls, a turquoise pool in forest, which is where the water comes from.' },
    { n: 'The forest walk',
      d: 'A loop around the top through dipterocarp forest, usually empty.' },
    { n: 'Weekends',
      d: 'Busy with Thai families, which is part of the pleasure rather than a problem.' },
    { n: 'Free entry',
      d: 'Run by the forestry department at no charge, which is unusual and worth saying.' }
  ],
  when: 'Year round; the flow is strongest from June to November. Weekdays for quiet.',
  stay: 'Two to three hours.',
  move: 'An hour north of Chiang Mai by rented transport. No public option.',
  eat: 'Stalls at the car park, and a small restaurant above the fountain.'
},

'CHM-chiang-dao': {
  intro: [
    'Doi Luang Chiang Dao is a limestone massif rising to two thousand two hundred and twenty-five metres, the third highest mountain in Thailand and the only major peak in the country made of limestone rather than granite. It stands alone out of the plain, which makes it look considerably bigger than it is.',
    'Under it runs a cave system of more than ten kilometres, of which about a kilometre is open. The first few chambers are electrically lit and can be walked alone; beyond that you hire a woman with a pressure lantern at the entrance, who will take you through the unlit passages for a small fee, which is one of the better bargains in Thailand.',
    'The valley below has filled with small guesthouses, a weekly market and a scattering of meditation centres, and it functions as the quiet alternative to Pai for people who want the north without the backpacker infrastructure. The summit climb requires a guide, a permit and a night on the mountain, and the peak closes from June to October.'
  ],
  see: [
    { n: 'The cave with a lantern',
      d: 'Beyond the lit section, with a local guide and a pressure lamp. The best hour in the valley.' },
    { n: 'Wat Tham Chiang Dao',
      d: 'The temple at the cave mouth, with a spring-fed pool full of fish and a reclining Buddha.' },
    { n: 'The massif',
      d: 'Two thousand two hundred metres of limestone standing alone out of the plain, visible for fifty kilometres.' },
    { n: 'The summit climb',
      d: 'Guide and permit required, one night on the mountain, and closed from June to October.' },
    { n: 'The Tuesday market',
      d: 'In Chiang Dao town, where Lisu, Palaung and Akha from the surrounding hills come down.' },
    { n: 'The valley guesthouses',
      d: 'A handful of small places along the river below the cave, which is where to stay.' }
  ],
  when: 'November to February. The summit is closed June to October.',
  stay: 'A night, or two for the summit.',
  move: 'Seventy kilometres north of Chiang Mai on the Fang road. Buses run hourly.',
  eat: 'At the guesthouses, which are mostly small and family run.'
},

'CHM-lamphun': {
  intro: [
    'Lamphun is six hundred years older than Chiang Mai. It was the capital of Haripunchai, a Mon kingdom founded in the seventh or eighth century, and it held out against the Tai for centuries before Mangrai finally took it in 1281 and used it as the base from which he founded Chiang Mai fifteen years later.',
    'Wat Phra That Haripunchai, at the centre of the old moated town, has a gold chedi raised over a relic in 897 and rebuilt to its present fifty-metre form in 1443. It is one of the most important temples in the north and is visited by far fewer foreign travellers than anything in Chiang Mai.',
    'The town is small, flat, walkable and quiet, with a moat, a river, several wooden shophouse streets and an excellent branch of the national museum. In August the longan harvest fills the surrounding orchards and the roadsides with sellers, which is when half of Chiang Mai drives down.'
  ],
  see: [
    { n: 'Wat Phra That Haripunchai',
      d: 'A fifty-metre gold chedi over a relic enshrined in 897, and the spiritual centre of the old Mon kingdom.' },
    { n: 'The Haripunchai national museum',
      d: 'Opposite the temple, with Mon-period stone and bronze that predates everything in Chiang Mai.' },
    { n: 'Wat Chamadevi',
      d: 'Two stepped brick chedis with standing Buddhas in niches, in Mon style, unlike anything Lanna.' },
    { n: 'The old town',
      d: 'A small moated rectangle, flat and walkable in an hour, with wooden shophouses on several streets.' },
    { n: 'The longan harvest',
      d: 'August, when the orchards round the town are picked and the roadsides fill with sellers.' },
    { n: 'The cotton weaving',
      d: 'Lamphun has a long silk and cotton tradition, with workshops in the villages outside town.' }
  ],
  when: 'November to February, or August for the longan.',
  stay: 'Half a day.',
  move: 'Twenty-six kilometres south of Chiang Mai. Songthaews run constantly from Nawarat Bridge.',
  eat: 'The market by the temple, and longan in season.'
},

'CHM-lampang': {
  intro: [
    'Lampang made its money from teak. In the late nineteenth century British and Burmese firms logged the hills around it and floated the timber down the Wang, and the Burmese workers who came with the trade built temples in their own style and paid for them out of the profits. The result is a concentration of Burmese temple architecture unlike anywhere else in Thailand.',
    'The town also kept its horse carriages. They were introduced in the 1910s when Lampang was the railhead, and they survived as a working taxi service long after they vanished elsewhere; they now run tourists round the old streets but the stables and the drivers are a genuine continuity.',
    'Thirty kilometres southwest stands Wat Phra That Lampang Luang, which is the most complete Lanna temple compound left anywhere: a walled hilltop with a brick gateway, a gold chedi, and an open-sided wooden viharn of 1476 that is the oldest standing wooden building in Thailand.'
  ],
  see: [
    { n: 'Wat Phra That Lampang Luang',
      d: 'A walled hilltop compound with an open wooden viharn of 1476, the oldest wooden building in the country.' },
    { n: 'The camera obscura',
      d: 'In a small hut at Lampang Luang, which projects an inverted image of the chedi onto a cloth. Genuinely startling.' },
    { n: 'Wat Si Rong Muang',
      d: 'Burmese, in town, with a tiered tin roof and an interior of mirrored glass and carved wood.' },
    { n: 'Wat Si Chum',
      d: 'Another Burmese temple, teak, with gold-leaf lacquer work, burned in 1992 and painstakingly rebuilt.' },
    { n: 'The horse carriages',
      d: 'Introduced when this was the railhead and never discontinued. The stables are behind the market.' },
    { n: 'Baan Sao Nak',
      d: 'A 1895 Lanna house on a hundred and sixteen teak posts, open to visitors, in the old quarter.' }
  ],
  when: 'November to February.',
  stay: 'A full day with Lampang Luang.',
  move: 'An hour and a half southeast of Chiang Mai by bus, or on the northern railway.',
  eat: 'Khao soi here is different from Chiang Mai’s, and the night market by the river is good.'
},

'CHM-wat-umong': {
  intro: [
    'Wat Umong was founded around 1297, in the first years of Chiang Mai, and the tunnels are the reason it exists. The story is that King Kuena built them for a monk named Thera Jan who was brilliant and also wandered off into the forest, so the tunnels were decorated with painted scenes to hold his attention and keep him in the monastery.',
    'Whether or not that is true, the brick tunnels are there: low, curving, cool, with niches holding Buddha images and faint traces of painting on the vaults. They run under a grassed mound with a chedi on top, and walking them takes about ten minutes and is the single most atmospheric thing in Chiang Mai.',
    'Above ground the temple is a forest monastery, with paths through trees that have Buddhist proverbs nailed to them in Thai and English, a lake with fish and turtles, and a field of broken Buddha images collected from across the north and left as they are. It runs meditation instruction in English, open to anyone.'
  ],
  see: [
    { n: 'The tunnels',
      d: 'Low brick vaults from about 1380, cool and dim, with niches, images and faint traces of painting.' },
    { n: 'The field of broken images',
      d: 'Damaged Buddhas gathered from across the north and left unrestored under the trees.' },
    { n: 'The proverb trees',
      d: 'Sayings nailed to the trunks through the forest, in Thai and English, which is more affecting than it sounds.' },
    { n: 'The meditation instruction',
      d: 'In English, open to walk-ins, with longer retreats available. No charge; donation expected.' },
    { n: 'The lake',
      d: 'With fish and turtles, and bread sold at the gate for feeding them.' },
    { n: 'The quiet',
      d: 'Fifteen minutes from the old city and the single calmest place in Chiang Mai.' }
  ],
  when: 'Open 06:00 to 18:00. Early morning or late afternoon.',
  stay: 'An hour and a half.',
  move: 'Southwest of the old city past Suan Dok gate, about fifteen minutes by songthaew.',
  eat: 'A small vegetarian place at the temple, and more near Suan Dok gate.'
},

'CHM-wat-phra-that-doi-kham': {
  intro: [
    'Wat Phra That Doi Kham stands on a hill south of Chiang Mai, overlooking the airport, and it is older than Doi Suthep by about six hundred years: the chedi is said to have been founded in 687 by Queen Chamadevi of Haripunchai, which would make it one of the oldest in the north.',
    'What people come for now is the seventeen-metre seated white Buddha added in the 1980s, which is visible from most of the southern part of the city and floodlit at night. The temple has a reputation for granting wishes, specifically for business and for the lottery, and the terrace is banked with jasmine garlands left by people whose wishes came through.',
    'It is far less visited by foreigners than Doi Suthep and is reached by a short road rather than a mountain climb, which makes it a reasonable alternative on a day when the Suthep traffic is bad. The view takes in the airport runway and the whole southern valley.'
  ],
  see: [
    { n: 'The white Buddha',
      d: 'Seventeen metres, seated, visible from across the southern city and floodlit after dark.' },
    { n: 'The jasmine garlands',
      d: 'Banked in their thousands by people whose wishes were granted. The temple’s reputation is specific and well known.' },
    { n: 'The old chedi',
      d: 'Behind the modern work, traditionally dated to 687 and considerably older than anything on Doi Suthep.' },
    { n: 'The view',
      d: 'The airport runway directly below and the southern valley beyond, which is a different angle on the city.' },
    { n: 'The quiet',
      d: 'Thai visitors in numbers, foreign ones hardly at all.' },
    { n: 'Royal Park Rajapruek',
      d: 'At the foot of the hill: botanical gardens built for a horticultural exposition in 2006.' }
  ],
  when: 'Open 07:00 to 18:00, the Buddha lit after dark. Late afternoon.',
  stay: 'An hour.',
  move: 'Ten kilometres southwest of the old city, past the airport. Songthaew or rented transport.',
  eat: 'Nothing on the hill. Back towards the airport or Hang Dong.'
},

'CHM-san-kamphaeng': {
  intro: [
    'The road east out of Chiang Mai through San Kamphaeng and Bo Sang has been the craft road for a century. Silk weaving, celadon, lacquerware, silver, woodcarving and the painted umbrellas of Bo Sang are all made along it, in workshops that let visitors watch the work.',
    'The honest position is that a good deal of what is sold here is now made elsewhere and finished on site, and the larger showrooms pay commission to drivers who bring groups. The workshops worth stopping at are the smaller ones where the production is visible from the road rather than through a gift shop.',
    'Bo Sang umbrellas are the exception that is entirely genuine: the frames are split from bamboo, the paper is made from mulberry bark on the premises, and the painting is done by hand at a speed that is remarkable to watch. The village holds an umbrella festival in January.'
  ],
  see: [
    { n: 'Bo Sang umbrellas',
      d: 'Bamboo frames, mulberry paper made on site, painted by hand at speed. The one wholly authentic stop.' },
    { n: 'The silk weaving',
      d: 'Hand looms in the smaller workshops, with the whole process from cocoon to cloth shown.' },
    { n: 'The celadon kilns',
      d: 'Crackle-glazed stoneware in the Sawankhalok tradition, thrown and glazed on the premises.' },
    { n: 'The San Kamphaeng hot springs',
      d: 'At the end of the road: geothermal pools, a geyser, and eggs boiled in the spring.' },
    { n: 'MAIIAM contemporary art museum',
      d: 'On the same road, and the best gallery in the north. Worth the trip on its own.' },
    { n: 'The January umbrella festival',
      d: 'Bo Sang, third weekend of January, with the whole village decorated and a parade.' }
  ],
  when: 'November to February. Workshops are open on weekdays.',
  stay: 'Half a day.',
  move: 'Thirteen kilometres east of Chiang Mai. White songthaews from Warorot market.',
  eat: 'Small places along the road, and the hot springs have a restaurant.'
},

'CHM-doi-saket': {
  intro: [
    'Doi Saket is a small town twenty kilometres northeast of Chiang Mai that almost no foreign visitor stops in, and the reason to go is the country around it rather than the town. It sits where the valley floor meets the first hills, with paddy on one side and reservoir and forest on the other.',
    'The temple on the hill above the town, Wat Doi Saket, has a chedi, a large white Buddha and a terrace looking down over the reservoir and the rice, which is a better and quieter view than most of the famous ones. The murals inside the viharn were painted in the 1990s and are unusually good modern work.',
    'What the area is really for is riding. The back roads between the reservoir, the villages and the hills are empty, in good condition, and run through exactly the landscape people rent a motorbike in Chiang Mai hoping to find. The Mae Kuang reservoir road is the obvious loop.'
  ],
  see: [
    { n: 'Wat Doi Saket',
      d: 'On the hill above the town, with a terrace over the reservoir and the paddy, and very few people.' },
    { n: 'The Mae Kuang reservoir',
      d: 'A dam and a long lake with a road round part of it, and fish restaurants on the shore.' },
    { n: 'The back roads',
      d: 'Empty, paved and through paddy and villages. The reason to have rented a motorbike at all.' },
    { n: 'The modern murals',
      d: 'In the viharn, 1990s work, and considerably better than most temple painting of that period.' },
    { n: 'The paddy',
      d: 'Flooded and silver in July, green through the summer, gold in late October.' },
    { n: 'Onwards to Chiang Rai',
      d: 'The 118 road east, which is the scenic way between the two cities.' }
  ],
  when: 'July for the flooded paddy, late October for the gold, November to February for the weather.',
  stay: 'Half a day on a motorbike.',
  move: 'Twenty kilometres northeast of Chiang Mai. Rented motorbike is the whole point.',
  eat: 'Fish restaurants on the reservoir shore.'
},

'CHM-huay-tung-tao': {
  intro: [
    'Huay Tung Tao is a reservoir at the foot of Doi Suthep about twelve kilometres from Chiang Mai, built for irrigation and used by the city as its swimming lake. The mountain rises straight out of the far shore, which gives it a setting considerably better than a municipal reservoir has any right to.',
    'The arrangement is particular to Thailand. Bamboo huts on stilts stand in the shallows around the edge, with mats and low tables in them, and you rent one for the afternoon. Food is ordered from the restaurant on the bank and carried out to you across a plank; the water is at knee height under the hut.',
    'It is where Chiang Mai goes on a hot Sunday, and on a weekday afternoon it is nearly empty. There is a path round the lake, a small entrance fee, and a pair of inflatable obstacle courses on the water that are more fun than they look.'
  ],
  see: [
    { n: 'The bamboo huts',
      d: 'On stilts in the shallows, rented by the afternoon, with food carried out along a plank.' },
    { n: 'Doi Suthep across the water',
      d: 'Rising straight from the far shore, which is what makes the setting.' },
    { n: 'Swimming',
      d: 'In the lake itself, which is clean and shallow near the huts.' },
    { n: 'The path round',
      d: 'About four kilometres, through scrub and pine, and almost always empty.' },
    { n: 'Weekday afternoons',
      d: 'When there may be two other groups on the whole lake.' },
    { n: 'Sunset',
      d: 'The sun goes down behind Doi Suthep, so the light goes early and the lake turns pink.' }
  ],
  when: 'Year round, and specifically on a hot afternoon. Weekdays for quiet.',
  stay: 'An afternoon.',
  move: 'Twelve kilometres northwest of the city. Rented transport; no useful public option.',
  eat: 'Ordered to the hut: grilled fish, som tam, sticky rice, beer.'
},

'CHM-yi-peng': {
  intro: [
    'Loi Krathong falls on the full moon of the twelfth lunar month, usually in November, and is celebrated across Thailand by floating a small decorated raft of banana leaf, flowers and a candle onto a river. In the north it coincides with Yi Peng, the Lanna festival at which paper lanterns are released into the sky.',
    'The combination makes Chiang Mai the place the whole country wants to be that week. The Ping river fills with krathong, the moat and the gates are strung with lanterns, there are parades on two nights, and at certain moments several thousand sky lanterns go up at once.',
    'Two practical points. Every bed in the city is booked months ahead and prices triple. And the mass lantern releases that appear in photographs are mostly ticketed events held outside the city at considerable cost; the free, spontaneous releasing happens along the river and around Nawarat Bridge, which is less orderly and more enjoyable.'
  ],
  see: [
    { n: 'The river at Nawarat Bridge',
      d: 'Where the free releasing happens, krathong go onto the water, and the crowd is Thai rather than ticketed.' },
    { n: 'The parades',
      d: 'Two nights, with floats, dancers and the krathong competition, along Tha Phae Road.' },
    { n: 'The moat and gates',
      d: 'Strung with lanterns and lit for the whole week, which is the best free spectacle in it.' },
    { n: 'The ticketed mass releases',
      d: 'Held outside the city, expensive, orderly, and the source of almost every photograph you have seen.' },
    { n: 'Booking ahead',
      d: 'Months. Prices triple and the city is completely full.' },
    { n: 'The fire risk',
      d: 'Flights in and out of Chiang Mai are suspended during release windows, which is worth knowing when booking.' }
  ],
  when: 'The November full moon. Exact dates shift each year and are published well in advance.',
  stay: 'Three nights.',
  move: 'Book flights and beds months ahead. Airport closures around releases are scheduled and published.',
  eat: 'Street food everywhere, and the whole city is outdoors.'
},

'CRI-wat-rong-khun': {
  intro: [
    'The White Temple is not a temple in the usual sense. It is the private project of Chalermchai Kositpipat, a Chiang Rai artist who bought the ruined village temple in 1997 and has been rebuilding it ever since with his own money, refusing donations above a certain size so that nobody can tell him what to put in it.',
    'Everything is white, coated in mirror glass that throws light in all directions, and the symbolism is explicit. You cross a bridge over a pit from which hundreds of hands reach up, representing desire; you pass fangs and skulls; and you arrive at the hall of rebirth. The point is unmissable, which is the point.',
    'Inside, the murals abandon tradition entirely. Among the Buddhist imagery are the burning twin towers, Neo from The Matrix, Superman, Hello Kitty, a petrol pump and Michael Jackson, arranged as a commentary on what the artist regards as the things that actually occupy modern minds. It is either profound or adolescent and is probably both.'
  ],
  see: [
    { n: 'The bridge of hands',
      d: 'Hundreds of arms reaching up out of a pit, representing desire, which you walk over to reach the hall.' },
    { n: 'The interior murals',
      d: 'Burning towers, Neo, Superman, Hello Kitty and a great deal more, painted as a diagnosis of modern life.' },
    { n: 'The gold building',
      d: 'Which is the lavatory block, deliberately: gold for the body, white for the mind. The joke is intentional.' },
    { n: 'The mirror glass',
      d: 'Set into every white surface, which makes the whole thing hard to look at directly in full sun.' },
    { n: 'The gallery',
      d: 'Chalermchai’s own paintings, which are considerably more conventional than the building.' },
    { n: 'The ongoing construction',
      d: 'It has been unfinished since 1997 and is projected to continue for decades after the artist’s death.' }
  ],
  when: 'Open 08:00 to 17:00. Early, before the Chiang Mai day tours arrive at about eleven.',
  stay: 'An hour and a half.',
  move: 'Thirteen kilometres south of Chiang Rai. Local buses stop outside.',
  eat: 'Food stalls at the car park. Chiang Rai night bazaar is better.'
},

'CRI-baan-dam': {
  intro: [
    'Baan Dam is the answer to the White Temple, and was built by a man who taught the man who built it. Thawan Duchanee was Chiang Rai’s other major artist, and over forty years he assembled forty buildings on this site, almost all of them black, filled with a collection of bones, hides, horn, shells and carved wood.',
    'It is not a temple and was never intended as one. The main hall is a vast black Lanna-style structure containing a table laid with crocodile skins, chairs made of antler, and animal skulls arranged in rows. Other buildings hold python skins fifteen feet long, elephant bones, and drums made of hide.',
    'Thawan said he was interested in impermanence and in the animal within the human, and the place is deliberately uncomfortable. It is also beautifully made: the carpentry is superb, the buildings are proportioned with great care, and it rewards a slow walk considerably more than a quick one. He died in 2014 and it is maintained as he left it.'
  ],
  see: [
    { n: 'The main hall',
      d: 'Black Lanna timber, with a table laid in crocodile skin and chairs made from antler.' },
    { n: 'The bone and hide collection',
      d: 'Python skins, elephant bones, buffalo horn, arranged with care and without explanation.' },
    { n: 'The forty buildings',
      d: 'Scattered through the grounds in several styles, some enterable, some not, all black.' },
    { n: 'The white chapel',
      d: 'One pale building among the forty, which is the only concession to the opposite idea.' },
    { n: 'The carpentry',
      d: 'The joinery and proportion are extremely good, which is easy to miss while looking at the skulls.' },
    { n: 'The contrast with Wat Rong Khun',
      d: 'Thawan taught Chalermchai. The two sites were conceived against each other and should be seen together.' }
  ],
  when: 'Open 09:00 to 17:00, closed for lunch at some seasons. Any time.',
  stay: 'An hour.',
  move: 'Thirteen kilometres north of Chiang Rai on the Mae Chan road.',
  eat: 'Nothing on site. Chiang Rai town.'
},

'CRI-chiang-rai': {
  intro: [
    'Chiang Rai was founded in 1262 by King Mangrai, thirty-four years before he founded Chiang Mai, and it is the older city of the two by some distance. It has spent the centuries since being the smaller one, which has left it a provincial capital of eighty thousand people with very little pressure on it.',
    'Wat Phra Kaew here is where the Emerald Buddha was found in 1434, when lightning struck the chedi and cracked the plaster off a figure inside. The image went to Lampang, Chiang Mai, Luang Prabang, Vientiane and finally Bangkok; the temple that lost it has a green jade replica, commissioned in 1990 and deliberately made one millimetre smaller.',
    'The city is used mostly as a base for the hills, the Golden Triangle and the two art sites outside it, and it does that job well: a good night bazaar, cheap beds, a clock tower that performs a light and music routine three times a night, and a bus station that goes everywhere in the north.'
  ],
  see: [
    { n: 'Wat Phra Kaew',
      d: 'Where the Emerald Buddha was found in 1434 when lightning cracked the chedi. The replica is a millimetre smaller.' },
    { n: 'The night bazaar',
      d: 'Beside the bus station, with a food court and northern music, smaller and more relaxed than Chiang Mai’s.' },
    { n: 'The clock tower',
      d: 'Designed by Chalermchai of the White Temple, gold, and it performs with lights and music at 19:00, 20:00 and 21:00.' },
    { n: 'Wat Huay Pla Kang',
      d: 'A ninety-metre white Guanyin figure on a hill outside town, with a lift inside the head.' },
    { n: 'Hilltribe Museum',
      d: 'Run by an NGO, small, and the most honest account of the northern communities available in the region.' },
    { n: 'The bus station',
      d: 'The practical hub for the whole far north, with connections to Laos and Myanmar crossings.' }
  ],
  when: 'November to February. February to April is the burning season here too.',
  stay: 'Two nights as a base.',
  move: 'Flights from Bangkok, or three hours by bus from Chiang Mai.',
  eat: 'The night bazaar food court, and khao soi at the places around the morning market.'
},

'CRI-golden-triangle': {
  intro: [
    'The Golden Triangle is the point where the Ruak river joins the Mekong, and Thailand, Laos and Myanmar meet at the water. The name was coined in 1971 by an American official and refers to the opium trade: for decades this region produced a very large share of the world’s heroin, moved out through Burmese and Shan militias.',
    'That trade has largely shifted elsewhere, and what occupies the Thai bank now is a viewpoint, a very large golden Buddha on a boat, a souvenir market and a row of restaurants, which is not an interesting place to spend an afternoon.',
    'The Hall of Opium, a short way up the road, is a different matter entirely. It is a serious museum, built into a hillside, funded by a royal foundation, covering the Opium Wars, the colonial trade, addiction and the eradication programmes with a directness that does not flatter anybody, Britain and the Thai state included.'
  ],
  see: [
    { n: 'The Hall of Opium',
      d: 'A serious, well-made museum on the whole history of the trade, and the reason to come here at all.' },
    { n: 'The confluence',
      d: 'Where the Ruak meets the Mekong and three countries meet at the water. A viewpoint and a sign.' },
    { n: 'The boat trips',
      d: 'Out onto the Mekong, usually with a stop on the Lao island, which is a duty-free market and nothing more.' },
    { n: 'The House of Opium',
      d: 'A smaller private museum, cheaper, with pipes, scales and weights, and worth it if the Hall is closed.' },
    { n: 'Chiang Saen',
      d: 'Ten kilometres downstream: a walled Lanna town from 1328 with ruins along the river and no crowds at all.' },
    { n: 'The Mekong itself',
      d: 'Brown, wide and fast, with Lao villages opposite and cargo boats working down from China.' }
  ],
  when: 'November to February. The Hall of Opium is closed on Mondays.',
  stay: 'Half a day including the museum.',
  move: 'Sixty kilometres north of Chiang Rai. Buses to Sop Ruak, or rented transport.',
  eat: 'Riverside places at Sop Ruak, or better in Chiang Saen.'
},

'CRI-mae-salong': {
  intro: [
    'Mae Salong was settled by soldiers of the Chinese Nationalist 93rd Division, who retreated across the Burmese border in 1949 after the communist victory and could not go home. They lived by trading opium for two decades under Shan warlords, until the Thai government gave them citizenship in exchange for fighting communist insurgents and then persuaded them to grow tea instead.',
    'The result is a Yunnanese town on a ridge at twelve hundred metres, where the first language is Mandarin, the breakfast is steamed buns and rice porridge, and the hillsides are terraced in oolong. The older residents came over the border on foot in the 1950s and some of them will tell you about it.',
    'It is cool, often misted, and three hours of winding road from anywhere. The tea is genuinely good, mostly Taiwanese cultivars planted from the 1980s, and every shop will give you a proper tasting without expecting a sale. In late December and January the cherry blossom along the ridge turns the whole place pink.'
  ],
  see: [
    { n: 'The tea tastings',
      d: 'Every shop on the main street, done properly in small cups, with no obligation. Oolong is the speciality.' },
    { n: 'The morning market',
      d: 'From about six, with Akha and Lisu women from the surrounding hills, and Yunnanese breakfast.' },
    { n: 'General Tuan’s mausoleum',
      d: 'Above the town, for the 93rd Division commander, with the history of the retreat told from their side.' },
    { n: 'The cherry blossom',
      d: 'Late December to January along the ridge roads, which is when Thai visitors come in numbers.' },
    { n: 'Wat Santikhiri',
      d: 'On the highest point, up a long flight of steps, with the whole ridge and valley below.' },
    { n: 'The Yunnanese food',
      d: 'Steamed buns, braised pork leg, and black chicken soup. Nothing like Thai food.' }
  ],
  when: 'November to February for clarity and blossom. Misty most mornings year round.',
  stay: 'One night, which is what makes it worth the road.',
  move: 'Three hours from Chiang Rai by songthaew via Mae Chan, or rented transport.',
  eat: 'Yunnanese, on the main street, and better than anything for fifty kilometres.'
},

'CRI-doi-mae-salong-tea': {
  intro: [
    'The tea around Mae Salong is almost all oolong, and most of it comes from Taiwanese cultivars brought over in the 1980s when a Taiwanese agricultural mission worked with the Kuomintang descendants to replace opium. Number 12 and Number 17 are the two you will hear named, and the estates will tell you which bushes are which.',
    'The terraces run over the ridges in rounded rows and are picked by hand, mostly by Akha women from the villages below, through several flushes a year. The spring flush is the one that commands the price. Processing happens in sheds along the ridge road: withering, rolling, oxidation and roasting, and visitors can usually walk in and watch.',
    'The one thing worth understanding before buying is that oolong here is sold by grade and by flush, and the price range is enormous. A tasting at one of the established estates will make the difference obvious in about twenty minutes, which is the best way to spend part of a morning up here.'
  ],
  see: [
    { n: 'The terraces',
      d: 'Rounded rows over the ridges, picked by hand, at their greenest in the rains and their best in spring.' },
    { n: 'The processing sheds',
      d: 'Withering, rolling and roasting along the ridge road, usually open to anyone who walks in.' },
    { n: 'A proper tasting',
      d: 'Several grades side by side in small cups. Twenty minutes and the price differences become obvious.' },
    { n: 'The Taiwanese cultivars',
      d: 'Number 12 and Number 17, brought in the 1980s, which is why the tea is oolong rather than Chinese green.' },
    { n: 'The Akha pickers',
      d: 'From the villages below, which is where the labour comes from and where the money mostly does not go.' },
    { n: 'Choui Fong estate',
      d: 'Lower down near Mae Chan, with a cafe built into the terraces and a view that is genuinely remarkable.' }
  ],
  when: 'Spring flush from March to May is the best tea. November to February for walking the terraces.',
  stay: 'Half a day.',
  move: 'Along the ridge road from Mae Salong, or Choui Fong is on the main Mae Chan road.',
  eat: 'Choui Fong has a good cafe. In Mae Salong, Yunnanese.'
},

'CRI-phu-chi-fa': {
  intro: [
    'Phu Chi Fa is a cliff on the Lao border about a hundred kilometres east of Chiang Rai, and the whole reason anybody goes is the hour after first light between November and February. Cold air settles in the Lao valley below overnight and condenses into a sea of cloud that fills it completely, with ridges standing out of it.',
    'The sun comes up directly behind that valley, so the cloud is lit from underneath and then burns off over about ninety minutes. The viewpoint is on the Thai side of the ridge at about sixteen hundred metres, reached by a steep but short climb of twenty-five to thirty minutes from the car park.',
    'You have to be walking up in the dark, which means staying in one of the small guesthouses in the village below and leaving at about half past five. It is cold, often close to freezing, and most people are entirely unprepared for that. There will be several hundred Thai visitors doing the same thing in high season.'
  ],
  see: [
    { n: 'The cloud sea at dawn',
      d: 'Filling the Lao valley below, lit from beneath as the sun rises behind it. November to February only.' },
    { n: 'The climb',
      d: 'Twenty-five to thirty minutes, steep, in the dark, from the car park. A torch is not optional.' },
    { n: 'The cold',
      d: 'Close to freezing at dawn in December and January, and almost nobody packs for it.' },
    { n: 'Phu Chi Dao',
      d: 'A few kilometres north, lower, gentler, grassier, and with a fraction of the people.' },
    { n: 'The border',
      d: 'The ridge is the line. Laos starts where the ground drops away in front of you.' },
    { n: 'The village below',
      d: 'Simple guesthouses and a few restaurants, which exist entirely for the sunrise.' }
  ],
  when: 'November to February, and only then. Outside those months there is no cloud sea.',
  stay: 'One night in the village, up at half past five.',
  move: 'A hundred kilometres east of Chiang Rai on winding roads. Rented transport.',
  eat: 'In the village, simply, and hot drinks at the top from vendors who carry them up.'
},

'CRI-chiang-khong': {
  intro: [
    'Chiang Khong is a strip of guesthouses and restaurants along the Thai bank of the Mekong, looking across at Huay Xai in Laos. It exists because of the crossing, and for most travellers it is one night before the slow boat to Luang Prabang.',
    'That boat is the point. Two days down the Mekong on a long wooden vessel with bench seats, stopping overnight at Pak Beng, arriving at Luang Prabang on the second afternoon. It is slow, uncomfortable in parts, and one of the great river journeys in Asia. The speedboats that do it in six hours are loud, dangerous and best avoided.',
    'The crossing itself moved in 2013 from a small ferry to the Fourth Thai-Lao Friendship Bridge a few kilometres out of town, which removed the one genuinely charming part of the old arrangement. The town is quiet, the river is enormous, and the sunset over the Lao hills is worth the wait.'
  ],
  see: [
    { n: 'The slow boat',
      d: 'Two days to Luang Prabang with a night at Pak Beng. Buy the ticket at the pier, not from a guesthouse.' },
    { n: 'The Mekong',
      d: 'A kilometre wide here, brown and fast, with Laos directly opposite and cargo coming down from China.' },
    { n: 'Sunset over the Lao hills',
      d: 'From any of the riverside terraces, which is what the town is for on the evening you arrive.' },
    { n: 'The Friendship Bridge',
      d: 'Ten kilometres out of town since 2013, which is where the crossing now happens.' },
    { n: 'The giant catfish',
      d: 'Pla buek, up to three metres, caught here in April and May under a now heavily restricted quota.' },
    { n: 'Wat Phra Kaew',
      d: 'A small hilltop temple above the town with the whole bend of the river below it.' }
  ],
  when: 'November to February. The slow boat runs year round; the river is highest from August.',
  stay: 'One night.',
  move: 'Two and a half hours from Chiang Rai by bus. Shuttle to the bridge for the crossing.',
  eat: 'Riverside places along the main street, which are unremarkable and have the view.'
},

'CRI-khun-korn': {
  intro: [
    'Khun Korn is a single seventy-metre drop in forest about thirty kilometres southwest of Chiang Rai, and it is the tallest waterfall in the province. The walk in is a flat and shaded one and a half kilometres along a stream through bamboo, crossing on four small bridges, and takes about half an hour.',
    'The approach is as good as the fall. The path runs through genuine bamboo forest, dense and green and loud with birds, with the stream beside it the whole way, and it is cool even in the hot season because the canopy never breaks.',
    'At the end the water comes off a cliff in a single column into a shallow pool, and the spray reaches a long way back down the path. In the wet season the volume is large enough that standing near the pool is a soaking; in the dry season it thins to a ribbon and the pool is swimmable.'
  ],
  see: [
    { n: 'The bamboo forest walk',
      d: 'One and a half kilometres, flat and shaded, beside the stream, crossing four small bridges.' },
    { n: 'The fall itself',
      d: 'Seventy metres in one drop, with spray reaching well back down the path in the wet season.' },
    { n: 'Swimming',
      d: 'In the pool at the base, which is practical in the dry season and a soaking in the wet one.' },
    { n: 'The quiet',
      d: 'On a weekday there will likely be nobody else on the path.' },
    { n: 'Huay Mae Sai falls',
      d: 'A smaller one nearby in the same forest park, usually completely empty.' },
    { n: 'The cool',
      d: 'The canopy does not break, so it is tolerable here even in April.' }
  ],
  when: 'June to November for volume, any time for the walk. Weekdays for quiet.',
  stay: 'Two hours including the walk.',
  move: 'Thirty kilometres southwest of Chiang Rai. Rented transport; no useful bus.',
  eat: 'Nothing on site. Take water.'
},

'CRI-singha-park': {
  intro: [
    'Singha Park is eight thousand acres of working farm on the edge of Chiang Rai, owned by the brewing company, and it is a far better place than that description suggests. It grows tea, barley, fruit and flowers commercially and has opened the whole estate to visitors on bicycles and a farm tram.',
    'The oolong terraces are the centrepiece, rolling over a long slope with a lake below and the hills behind, and there is a cafe built to look out over them. Elsewhere there are strawberry and melon tunnels, a small zoo with giraffes and zebra that is the one genuinely incongruous element, and a long zip line.',
    'It holds a balloon festival in February, when thirty or so hot-air balloons fly from the estate over the tea, and a music festival later in the year. On an ordinary weekday it is a large quiet landscape with very few people in it and a good road to cycle.'
  ],
  see: [
    { n: 'The tea terraces',
      d: 'Oolong over a long slope above a lake, with a cafe looking out across them.' },
    { n: 'Cycling the estate',
      d: 'Bikes hired at the gate. Eight thousand acres, good roads, and almost no traffic.' },
    { n: 'The farm tram',
      d: 'For anyone not cycling, with a commentary, which covers the whole loop in about an hour.' },
    { n: 'The February balloon festival',
      d: 'Thirty or so hot-air balloons flying over the tea, which is the busiest week of the park’s year.' },
    { n: 'The flower fields',
      d: 'Grown commercially and replanted seasonally, which is why they look better than a display garden.' },
    { n: 'The zip line',
      d: 'Across the lake and over the tea, which is long and genuinely fast.' }
  ],
  when: 'November to February. The balloon festival is in February.',
  stay: 'Half a day.',
  move: 'Twelve kilometres from Chiang Rai. Rented transport or a songthaew.',
  eat: 'The Bhu Bhirom cafe above the terraces, which has the view and decent food.'
},

'MHS-pai': {
  intro: [
    'Pai is a small town in a flat valley three hours northwest of Chiang Mai over a road with seven hundred and sixty-two bends, which is a number the T-shirts in town make a great deal of. It was a quiet Shan farming village until backpackers found it in the 1990s, and it has been a destination of a particular kind ever since.',
    'What that means in practice is a walking street that appears at dusk selling crepes and cocktails, a great many guesthouses in bamboo, reggae bars, yoga, and a steady population of long-stay visitors. People either take to it immediately or find it insufferable, and both reactions are reasonable.',
    'Underneath that is a genuinely beautiful valley. The Pai river runs through rice fields with hills on all sides, there are hot springs, a canyon and waterfalls within half an hour, and in the cool season the morning mist sits on the paddy until about nine. Renting a motorbike and leaving town is where the place justifies itself.'
  ],
  see: [
    { n: 'The valley on a motorbike',
      d: 'Rice fields, hot springs, waterfalls and viewpoints within half an hour. The real reason to be here.' },
    { n: 'Pai Canyon',
      d: 'Eroded red ridges with paths a metre wide and long drops, ten minutes out of town, best at sunset.' },
    { n: 'The hot springs',
      d: 'Tha Pai, in forest east of town, with pools at various temperatures and eggs boiled in the hottest.' },
    { n: 'The walking street',
      d: 'From about six, down the main road, which is either the charm of the place or the problem with it.' },
    { n: 'Pai Memorial Bridge',
      d: 'A steel bridge built by the Japanese in the war and rebuilt since, now mostly a photo stop.' },
    { n: 'The morning mist',
      d: 'On the paddy until about nine from November to February, which is the best hour here.' }
  ],
  when: 'November to February. The road is unpleasant in the rains and the valley smokes in March.',
  stay: 'Two nights, more if it suits you.',
  move: 'Three hours from Chiang Mai by minivan over 762 bends. Take the travel sickness pills seriously.',
  eat: 'The walking street, and Thai places off it that are better and half the price.'
},

'MHS-mae-hong-son': {
  intro: [
    'Mae Hong Son is the most remote provincial capital in Thailand, in a narrow valley against the Burmese border, ringed by mountains on every side. The province is ninety per cent forest and the town has about seven thousand people in it, which makes it the smallest capital in the country.',
    'It was founded in 1831 as an elephant training camp and its population has always been more Shan than Thai. The two temples on the lake, Wat Chong Kham and Wat Chong Klang, are Burmese in style with tiered tin roofs and spires, and Wat Chong Klang holds a set of glass paintings brought from Burma in the 1860s.',
    'The valley traps mist. It fills every morning in the cool season and burns off around nine, which gives the town its local name of the city of three mists. The flipside is that the same geography traps smoke in March and April and the air here is among the worst in Thailand in those months.'
  ],
  see: [
    { n: 'Wat Chong Kham and Wat Chong Klang',
      d: 'Two Burmese-style temples side by side on the lake, reflected in it, and lit at night.' },
    { n: 'The glass paintings',
      d: 'In Wat Chong Klang: Jataka scenes painted on glass, brought from Burma in the 1860s.' },
    { n: 'Wat Phra That Doi Kong Mu',
      d: 'On the hill above town, with two white chedis and the whole valley and its mist below.' },
    { n: 'The morning market',
      d: 'From about five, Shan and Karen, with breakfast noodles and a great deal of produce from the hills.' },
    { n: 'The mist',
      d: 'Filling the valley until about nine from November to February, which is what the town is known for.' },
    { n: 'The loop road',
      d: 'Six hundred kilometres back to Chiang Mai via Pai or via Mae Sariang, and the drive is the attraction.' }
  ],
  when: 'November to February. Avoid March and April, when the smoke is severe.',
  stay: 'Two nights.',
  move: 'Flights from Chiang Mai in thirty-five minutes, or six to eight hours by road either way round the loop.',
  eat: 'Shan food at the morning market: khao soi in the Shan style, which is different from the Chiang Mai dish.'
},

'MHS-pai-canyon': {
  intro: [
    'Kong Lan, known in English as Pai Canyon, is a ridge of eroded red sandstone about eight kilometres south of the town. Water has cut it into a network of narrow fins and spurs, and a path runs along the tops of them, in places about a metre wide with twenty or thirty metres of drop on both sides.',
    'There are no railings and no supervision, which is part of the appeal and part of the problem; people have been seriously injured here. The first section is easy and wide; beyond that it narrows and there are several scrambles on loose sandstone where a slip would matter.',
    'It is the sunset spot for everybody in Pai, which means a few hundred people on the ridge at six and a procession walking out in the dark afterwards. Going at eight in the morning instead gives you the same views, better light and nobody at all.'
  ],
  see: [
    { n: 'The first viewpoint',
      d: 'Five minutes from the car park up a flight of steps, which is as far as most people need to go.' },
    { n: 'The narrow sections',
      d: 'A metre wide with long drops on both sides, no railings, and loose sandstone. Take them seriously.' },
    { n: 'Sunset',
      d: 'The reason everyone comes, which means a crowd and a dark walk back. Bring a torch.' },
    { n: 'Early morning instead',
      d: 'Same views, better light, and nobody there. The better choice by a distance.' },
    { n: 'The valley below',
      d: 'Rice fields and the Pai river laid out, with hills on three sides.' },
    { n: 'The pine forest',
      d: 'Around the car park, which is unexpected at this latitude and smells right.' }
  ],
  when: 'November to February. Avoid after rain, when the sandstone is slick.',
  stay: 'An hour.',
  move: 'Eight kilometres south of Pai on the Chiang Mai road. Motorbike or songthaew.',
  eat: 'A couple of stalls at the car park.'
},

'MHS-ban-rak-thai': {
  intro: [
    'Ban Rak Thai is another Kuomintang village, settled by the same 93rd Division remnants who ended up at Mae Salong, and it sits in a bowl of hills a few hundred metres from the Myanmar border at about eleven hundred metres. Its name means village that loves Thailand, which was granted along with citizenship.',
    'It is built around a small lake, with clay-walled guesthouses in Yunnanese style along one side and tea terraces climbing the slopes behind. The language on the street is Mandarin, the food is Yunnanese, and the tea is oolong grown on the hills above.',
    'The setting is the thing: mist on the lake in the morning, tea on every slope, and a silence that comes from being at the end of a road that goes nowhere else. It has become popular with Thai weekend visitors, which fills the forty-odd rooms in high season, but midweek it is very quiet indeed.'
  ],
  see: [
    { n: 'The lake',
      d: 'Small, with the village built along one side and tea on the slopes behind, and mist on it most mornings.' },
    { n: 'The tea',
      d: 'Oolong on the hills above, with tastings in every shop and no pressure to buy.' },
    { n: 'The Yunnanese food',
      d: 'Braised pork leg, steamed buns, black chicken soup, eaten looking at the water.' },
    { n: 'The clay guesthouses',
      d: 'Rammed earth in Yunnanese style along the lakeside, which is where to stay.' },
    { n: 'The border',
      d: 'A few hundred metres away, with a marker, and nothing crossing it.' },
    { n: 'The road up',
      d: 'Forty-four kilometres from Mae Hong Son through Shan and Karen villages, which is most of the experience.' }
  ],
  when: 'November to February for the mist and the cold. Midweek for quiet.',
  stay: 'One night.',
  move: 'Forty-four kilometres north of Mae Hong Son on a winding road. Rented transport.',
  eat: 'Yunnanese in the village. There is nothing else for forty kilometres.'
},

'MHS-tham-lod': {
  intro: [
    'Tham Lod is a cave with a river running through it, about fifteen hundred metres long, between Pai and Mae Hong Son. You cross the three main chambers on bamboo rafts poled by local women, with a pressure lantern on the front, which is the only light there is.',
    'On ledges high in the chambers are teak coffins, carved from single logs, dating from roughly fifteen hundred to twenty-two hundred years ago. They belong to a culture nobody has satisfactorily identified; a few dozen have been found in caves across this area and they are known simply as the coffin people.',
    'At dusk the cave empties. Several hundred thousand swifts pour in to roost, in a column that takes twenty minutes to pass, while bats pour out in the opposite direction at the same time. Standing at the entrance while both happen at once is one of the better twenty minutes available in Thailand.'
  ],
  see: [
    { n: 'The bamboo rafts',
      d: 'Poled through the three chambers by lantern light, which is the only way in and is the experience.' },
    { n: 'The teak coffins',
      d: 'On high ledges, carved from single logs, fifteen hundred to two thousand two hundred years old.' },
    { n: 'The swifts at dusk',
      d: 'Several hundred thousand pouring in to roost while the bats pour out. Twenty minutes, around six.' },
    { n: 'The guides',
      d: 'Local women with lanterns, hired at the entrance. The fee is fixed and modest and they are good.' },
    { n: 'The formations',
      d: 'Column Chamber and Doll Cave, both substantial, both lit only by what you are carrying.' },
    { n: 'Ban Jabo nearby',
      d: 'A Lahu village with a noodle shop whose terrace hangs over a valley of cloud. Nine kilometres away.' }
  ],
  when: 'November to February. The cave closes in heavy rain when the river rises.',
  stay: 'Two hours, timed to end at dusk.',
  move: 'Between Pai and Mae Hong Son near Soppong. Rented transport or a songthaew to Soppong.',
  eat: 'Small places at the entrance, or Ban Jabo for the noodles with the view.'
},

'MHS-mae-sariang': {
  intro: [
    'Mae Sariang sits on the Yuam river at the southern end of the Mae Hong Son loop, and it is the part of the circuit that almost nobody stops in. The through traffic runs to Mae Hong Son via Pai, which leaves this town to its own business.',
    'That business is Shan, Karen and Thai in roughly equal measure, with a morning market, two Burmese-style temples and a river. The province around it is largely Karen, with refugee camps along the border and a long history of cross-border movement, and the town functions as the service centre for all of it.',
    'There is very little to do, which is the point. You sit by the river, eat at the market, walk up to the temples in the evening, and watch a working northern town that has not organised itself around visitors. For some people this is the best stop on the loop.'
  ],
  see: [
    { n: 'The morning market',
      d: 'From five, Shan and Karen, and the most genuine market on the whole loop.' },
    { n: 'Wat Chong Sung and Wat Si Bunruang',
      d: 'Two Burmese-style temples side by side, with tiered roofs and whitewashed chedis.' },
    { n: 'The Yuam river',
      d: 'Running past the town, with a few terraces on the bank and almost no development.' },
    { n: 'The Karen villages',
      d: 'In the hills around, reachable with a guide from town, and genuinely not set up for visitors.' },
    { n: 'Salawin National Park',
      d: 'West, on the Burmese border along the Salween river, which is remote and barely visited.' },
    { n: 'The quiet',
      d: 'The whole reason to come. On the southern arm of the loop, which almost nobody drives.' }
  ],
  when: 'November to February.',
  stay: 'One night.',
  move: 'Four hours from Chiang Mai, or five from Mae Hong Son on the southern arm of the loop.',
  eat: 'The market, and a handful of small places on the main street.'
},

'MHS-su-tong-pae': {
  intro: [
    'Su Tong Pae is a bamboo footbridge about five hundred metres long, built across a stream and a stretch of paddy outside Mae Hong Son. It was put up by villagers and monks from Wat Phu Sama so that the monks could cross the fields for the morning alms round without walking round the long way.',
    'It is made entirely of split bamboo laid on bamboo piles, and it is rebuilt every year after the rains, which periodically take parts of it away. The name means bridge of faith, and the labour is contributed by the village rather than paid for.',
    'At about six in the morning the monks come across it in single file from the hillside temple, with the mist on the paddy and villagers waiting at the far end with rice. In the growing season the fields underneath are green and in late October they are gold. Outside that hour it is a very pleasant bamboo bridge with nobody on it.'
  ],
  see: [
    { n: 'The alms round at six',
      d: 'Monks crossing in single file with mist on the paddy and villagers waiting at the end. The reason to come.' },
    { n: 'The bridge itself',
      d: 'Five hundred metres of split bamboo on bamboo piles, rebuilt by the village every year.' },
    { n: 'The paddy',
      d: 'Green from July, gold in late October, bare and brown the rest of the year.' },
    { n: 'Wat Phu Sama',
      d: 'The hillside temple at the far end, small, with a view back over the fields.' },
    { n: 'The village',
      d: 'Shan, with a few homestays and a small market, and no particular interest in visitors.' },
    { n: 'The rebuilding',
      d: 'Done communally after the rains each year, which is the practice the bridge is really about.' }
  ],
  when: 'July to October for green or gold paddy. Six in the morning for the monks.',
  stay: 'An hour.',
  move: 'Fifteen kilometres from Mae Hong Son. Rented transport, and leave before dawn.',
  eat: 'Nothing. Back in town.'
},

'MHS-doi-mae-u-kho': {
  intro: [
    'For about three weeks each November the hillsides around Doi Mae U Kho, in Khun Yuam district, turn solid yellow. The plant is Tithonia diversifolia, the Mexican sunflower, introduced to Thailand decades ago and now thoroughly naturalised across the northern hills, where it grows two metres high and flowers all at once.',
    'It is not native and is in fact an invasive weed, which does nothing to reduce the number of Thai visitors who drive several hours to see it. For those three weeks the road up is busy, there are stalls and a small festival, and the hillsides are genuinely spectacular.',
    'For the other forty-nine weeks of the year there is a quiet hill road with a view, a few Hmong villages and almost no traffic. The district town of Khun Yuam, on the loop road, also holds a small and surprisingly good museum about the Japanese army’s retreat through here in 1945.'
  ],
  see: [
    { n: 'The sunflowers',
      d: 'Three weeks in November, hillsides solid yellow, and a small festival with stalls on the road up.' },
    { n: 'The view',
      d: 'From sixteen hundred metres over ridges running into Myanmar, which is there in any month.' },
    { n: 'Khun Yuam',
      d: 'The district town on the loop, quiet, with a few guesthouses.' },
    { n: 'The Thai-Japan Friendship Memorial Hall',
      d: 'In Khun Yuam: a small museum about the Japanese retreat from Burma through this valley in 1945.' },
    { n: 'The Hmong villages',
      d: 'On the slopes, growing cabbage and flowers, and the people who planted most of what you are looking at.' },
    { n: 'Outside November',
      d: 'An empty hill road with a good view, which some people will prefer.' }
  ],
  when: 'The second and third weeks of November for the flowers. Any time for the road.',
  stay: 'Two hours.',
  move: 'From Khun Yuam on the Mae Hong Son loop, then a steep side road. Rented transport.',
  eat: 'Stalls in season, and small places in Khun Yuam.'
},

'PHU-phang-nga-bay': {
  intro: [
    'Phang Nga Bay is the shallow water between Phuket and the mainland, with something like forty limestone towers standing out of it. They are the eroded remains of a reef that formed in the Permian, about two hundred and seventy million years ago, when all of this was under a tropical sea; tectonics lifted it, rain dissolved the soft parts, and what is left are the hard cores.',
    'Many of them are hollow. Water has cut tunnels at sea level that open into collapsed interiors called hongs, which is Thai for room: circular cliffs with a patch of sky above, mangrove on the floor, and the only way in a passage you can paddle through at low tide and not at high.',
    'The bay is a national park and it is busy. Day boats from Phuket and Krabi run the same circuit at the same hours, which means a hundred longtails at the famous rocks between eleven and two. Going early, or staying overnight on Ko Yao, changes the experience entirely.'
  ],
  see: [
    { n: 'The hongs',
      d: 'Collapsed cave interiors reached through sea-level tunnels, enterable only around low tide. The best thing here.' },
    { n: 'Ko Panyi',
      d: 'A Muslim fishing village built on stilts against a cliff, with a floating football pitch the boys built themselves.' },
    { n: 'The rock art',
      d: 'Ochre figures of fish, people and boats on cliffs at Khao Khian, between two and three thousand years old.' },
    { n: 'The mangroves',
      d: 'Tens of thousands of hectares of them, which is where the bay’s fish start and where the kayaking is quiet.' },
    { n: 'Kayaking rather than a longtail',
      d: 'Silent, gets into the tunnels, and the only way to be in a hong without an engine running.' },
    { n: 'Sunrise or late afternoon',
      d: 'The towers are flat at midday and extraordinary either side of it.' }
  ],
  when: 'November to April for calm water. Check the tide table before booking anything involving a hong.',
  stay: 'A day trip, or two nights on Ko Yao Noi.',
  move: 'Boats from Phuket, Krabi and Phang Nga town. Ao Po and Bang Rong on Phuket are the closest piers.',
  eat: 'Lunch is usually on Ko Panyi, which is fine and heavily organised.'
},

'PHU-similan': {
  intro: [
    'The Similans are nine granite islands about sixty kilometres off the Phang Nga coast, and they are the best diving in Thailand by a clear margin. Granite rather than limestone means huge rounded boulders stacked underwater into swim-throughs and canyons, with visibility that regularly runs past thirty metres.',
    'The east sides are gentle coral slopes; the west sides are the boulder fields, with the famous sites at Elephant Head Rock and Christmas Point. Further north, Richelieu Rock is a single pinnacle that whale sharks visit between February and April, and it is often rated the best single dive site in the country.',
    'The park closes completely from mid-October to mid-October the following year, roughly the monsoon half of the calendar, and the dates shift slightly year to year. Day trips exist but involve two and a half hours on a speedboat each way; the diving is properly done from a liveaboard.'
  ],
  see: [
    { n: 'Elephant Head Rock',
      d: 'Granite boulders stacked into swim-throughs and canyons at thirty metres. The signature dive.' },
    { n: 'Richelieu Rock',
      d: 'North of the Similans proper, purple with soft coral, and the whale shark site from February to April.' },
    { n: 'The visibility',
      d: 'Thirty metres regularly, which is a different experience from anywhere in the Gulf.' },
    { n: 'Ko Similan viewpoint',
      d: 'A short scramble up Donald Duck Rock on island eight for the view everybody photographs.' },
    { n: 'The manta rays',
      d: 'More likely at the Surins and at Koh Bon, which most liveaboards include.' },
    { n: 'Liveaboard rather than day trip',
      d: 'Three or four nights, four dives a day, no speedboat. The right way to do this.' }
  ],
  when: 'Mid-October to mid-May only. The park is closed the rest of the year. February to April for whale sharks.',
  stay: 'Three or four nights on a boat.',
  move: 'From Khao Lak or Tap Lamu pier. Day speedboats take two and a half hours each way.',
  eat: 'On the boat. There is nothing on the islands beyond a park canteen.'
},

'PHU-ao-phang-nga-kayak': {
  intro: [
    'The sea caves of Ao Phang Nga are the tunnels that cut through the limestone towers at sea level, and paddling them is the part of the bay that the big boats cannot do. The passages are often under two metres high, so whether a given cave is open depends entirely on the tide, and the window at some of them is about ninety minutes.',
    'Inside, the ceiling is close enough to touch, the water is still and dark, and there are stalactites coming down to just above your head. Then the tunnel opens into a hong: a shaft of daylight, mangrove roots, cliff on all sides and no sound at all except birds.',
    'Ko Hong and Ko Panak hold the best of them. Guided trips go on the tide and the good operators time their arrival for when the day boats have left, which is the difference between being alone in a hong and sharing it with forty people.'
  ],
  see: [
    { n: 'Ko Panak',
      d: 'Several caves in one island, one of them long and completely dark, opening into three separate hongs.' },
    { n: 'Ko Hong',
      d: 'A large hong with a lagoon inside and a tunnel that needs you to lie back in the kayak at mid tide.' },
    { n: 'The tide',
      d: 'Decides which caves are open. Any operator who does not mention it is not paying attention.' },
    { n: 'The silence inside a hong',
      d: 'Cliff on all sides and no engines. The reason to paddle rather than ride.' },
    { n: 'The bats',
      d: 'In the darker tunnels, which you hear before you see.' },
    { n: 'Phosphorescence',
      d: 'On night paddles in the right conditions, in the disturbed water off the blade.' }
  ],
  when: 'November to April. Book around the tide, not the clock.',
  stay: 'A full day.',
  move: 'Guided trips leave from Ao Po and Bang Rong on Phuket, and from Ko Yao Noi.',
  eat: 'Lunch on the boat, usually anchored in a bay.'
},

'PHU-phuket-old-town': {
  intro: [
    'Phuket town, as distinct from the beaches, is a nineteenth-century tin port with a few streets of Sino-Portuguese shophouses that have survived more or less intact. The money came from tin, and it came through Hokkien Chinese families who worked the mines and then built in the hybrid style of Penang and Malacca: arched five-foot ways, stucco pilasters, shuttered upper floors, interior airwells.',
    'Thalang, Dibuk, Krabi and Yaowarat are the streets to walk. Several of the best buildings are now cafes and small museums, and one or two are still family homes. The restoration has been careful enough that the area was in genuine danger of becoming twee and has mostly avoided it.',
    'The food is the other reason. Phuket has its own cuisine, Hokkien by descent: mee hoon with crab, moo hong braised in soy and pepper, o-aew shaved ice with banana, and a dim sum breakfast culture that starts at six in the morning. The town has been on the UNESCO gastronomy list since 2015.'
  ],
  see: [
    { n: 'Thalang Road',
      d: 'The best run of shophouses, with the arcaded five-foot way intact along most of it.' },
    { n: 'The dim sum breakfast',
      d: 'From six, at places like Boonrat and Kopitiam, and the most Phuket thing to eat.' },
    { n: 'Moo hong',
      d: 'Pork belly braised in soy, garlic and black pepper. The local dish, and nothing like it elsewhere in Thailand.' },
    { n: 'Thai Hua Museum',
      d: 'A former Chinese school in Sino-Portuguese style, on the tin families and their migration.' },
    { n: 'The Sunday walking street',
      d: 'Thalang closed to traffic from four, with food stalls and a great deal of local traffic.' },
    { n: 'Chinpracha House',
      d: 'A tin baron’s mansion from 1903, still in the family, open to visitors, and almost unaltered inside.' }
  ],
  when: 'Any time. Vegetarian Festival in late September or October, which is extraordinary and very loud.',
  stay: 'Two nights, which almost nobody gives it.',
  move: 'Forty minutes from the airport, thirty from Patong. Walkable once you are in it.',
  eat: 'Dim sum in the morning, Hokkien noodles at lunch, and o-aew in the afternoon.'
},

'PHU-surin-islands': {
  intro: [
    'The Surins are five islands close to the Myanmar border, further out and much less visited than the Similans. The diving is good but the snorkelling is the draw: shallow hard-coral gardens in two or three metres of water that go on for hundreds of metres, which you can see properly with a mask and nothing else.',
    'The islands are also home to the Moken, a sea-nomadic people who lived on boats for most of the year until recently and now have a village on Ko Surin Tai. The 2004 tsunami destroyed their settlement; they lost almost nobody, because their oral tradition told them what a receding sea meant and they went to high ground.',
    'Accommodation is park tents and bungalows only, there is no development, and the park closes for the monsoon from mid-May to mid-October. Koh Bon and Koh Tachai, between here and the Similans, are the manta sites most liveaboards work in.'
  ],
  see: [
    { n: 'The shallow coral',
      d: 'Hard-coral gardens in two or three metres, hundreds of metres across. Snorkelling, not diving.' },
    { n: 'The Moken village',
      d: 'On Ko Surin Tai, visitable respectfully, and the last sea-nomad community in Thai waters.' },
    { n: 'Richelieu Rock',
      d: 'Fourteen kilometres away, the best dive site in the country, with whale sharks from February to April.' },
    { n: 'Koh Bon and Koh Tachai',
      d: 'Between here and the Similans, and the manta ray sites. Worked from liveaboards.' },
    { n: 'The park tents',
      d: 'The only accommodation, on the beach at Ao Chong Khad, and booked well ahead.' },
    { n: 'How empty it is',
      d: 'A fraction of the Similans’ traffic, which for many people is the whole point.' }
  ],
  when: 'Mid-October to mid-May. Closed for the monsoon.',
  stay: 'Two nights in a park tent, or a liveaboard.',
  move: 'Two hours by speedboat from Khuraburi pier, which is two hours north of Khao Lak.',
  eat: 'The park canteen. There is nothing else.'
},

'PHU-kata-karon': {
  intro: [
    'Kata and Karon are the two long beaches south of Patong, and they are what most people actually want when they imagine Phuket: a few kilometres of sand, a reasonable amount of development, and none of the noise of the beach to the north.',
    'Karon is the longer and flatter of the two, with a wide band of sand and a dune ridge behind it, and it squeaks underfoot because of the quartz content. Kata is shorter, more sheltered, with a headland at each end, and it is the one families settle on. Kata Noi, over the next headland, is smaller again and quieter.',
    'Both face west, which means surfable waves from May to October and glassy calm from November to April. There is a reasonable surf scene on Kata in the green season, the only one of any size in Phuket, with board hire on the sand and a long beginner break.'
  ],
  see: [
    { n: 'Kata Noi',
      d: 'Over the south headland from Kata, smaller, steeper and the quietest of the three.' },
    { n: 'The surf from May to October',
      d: 'A long beginner break on Kata, board hire on the sand, and Phuket’s only real surf culture.' },
    { n: 'Karon’s squeaking sand',
      d: 'A quartz beach that actually squeaks when you walk on it. Three kilometres of it.' },
    { n: 'Kata viewpoint',
      d: 'South on the coast road, with all three bays in one frame. Busy at sunset.' },
    { n: 'The reef off Kata',
      d: 'Snorkellable at the north end in the calm season, with decent fish and poor coral.' },
    { n: 'The riptides',
      d: 'Real from May to October. Red flags mean it, and people drown here every year.' }
  ],
  when: 'November to April for swimming, May to October for surf and lower prices.',
  stay: 'Three or four nights.',
  move: 'Forty-five minutes from the airport. Songthaews to Phuket town, and a steep walk between the bays.',
  eat: 'A great deal of average tourist food, and good Thai places on the back roads.'
},

'PHU-khao-lak': {
  intro: [
    'Khao Lak is a strip of coast about an hour north of Phuket airport, with twenty kilometres of beach backed by forest and almost no high-rise. It functions mainly as the departure point for the Similans, which means a lot of dive shops, early mornings and a season that follows the park’s.',
    'It was effectively destroyed on 26 December 2004. The tsunami came ashore here harder than almost anywhere in Thailand, because the shelf offshore is shallow and the coast faces the fault directly, and somewhere over four thousand people died along this stretch. A police boat sits two kilometres inland where the water left it, now a memorial.',
    'What has been rebuilt is low-rise, spread out and quiet, with resorts set back in the trees rather than on the sand. Bang Niang and Nang Thong are the two main beaches, Khao Lak National Park runs along the coast south, and the whole place empties when the dive season closes in May.'
  ],
  see: [
    { n: 'The Similan boats',
      d: 'From Tap Lamu pier, day trips and liveaboards, which is why most people are here.' },
    { n: 'Police Boat 813',
      d: 'Carried two kilometres inland by the 2004 wave and left where it stopped, now a memorial.' },
    { n: 'The tsunami memorial park',
      d: 'At Ban Nam Khem, with a wall of names and a well-made small museum.' },
    { n: 'Bang Niang beach',
      d: 'Wide, long, with a market behind it on Monday, Wednesday and Saturday.' },
    { n: 'Khao Lak-Lam Ru National Park',
      d: 'Forest to the cliff edge just south, with a short walk to a viewpoint over the whole coast.' },
    { n: 'Ton Chong Fa waterfall',
      d: 'Inland, five tiers, swimmable in the wet half of the year and dry in the hot months.' }
  ],
  when: 'November to April for the diving. Much of the town closes from May.',
  stay: 'Three nights, or as a base for a liveaboard.',
  move: 'An hour and twenty minutes north of Phuket airport by minivan or taxi.',
  eat: 'A lot of German and Scandinavian food, and good southern Thai places on the main road.'
},

'PHU-james-bond-island': {
  intro: [
    'Khao Phing Kan is a limestone island in Phang Nga Bay with a leaning tower of rock standing in the water just off its beach. The tower is Ko Tapu, which means nail island, about twenty metres high and narrower at the bottom than the top because the sea has been eating at its base for a long time.',
    'It appeared in The Man with the Golden Gun in 1974, and the name has stuck so thoroughly that the Thai one is barely used. The film built a set here; nothing of it remains, and the island’s role in the plot was as the villain’s hideout.',
    'It is a small beach with two souvenir stalls, reached by longtail, and most boats give it twenty minutes. At eleven in the morning there will be forty boats and several hundred people on a strip of sand the size of a tennis court. Ko Tapu is genuinely striking and the experience of looking at it rarely is.'
  ],
  see: [
    { n: 'Ko Tapu',
      d: 'The leaning limestone nail off the beach, undercut by the sea and narrower at the base than the top.' },
    { n: 'The split rock',
      d: 'On the island itself: a cliff cleaved in two, which is what phing kan means.' },
    { n: 'The crowd',
      d: 'Forty boats between eleven and two. Going at eight or after four is a different place.' },
    { n: 'The rest of the bay',
      d: 'Forty other towers, most of them unnamed, and better than this one.' },
    { n: 'Ko Panyi next door',
      d: 'The stilt village, usually the lunch stop on the same circuit.' },
    { n: 'Skipping it',
      d: 'A legitimate choice. The hongs and the kayaking are the bay’s real attraction.' }
  ],
  when: 'November to April. Early or late in the day, never the middle.',
  stay: 'Twenty minutes, which is all anyone gets.',
  move: 'Longtail from Phang Nga town, or on any Phang Nga Bay tour from Phuket or Krabi.',
  eat: 'Two stalls. Lunch is on Ko Panyi.'
},

'PHU-ko-yao-noi': {
  intro: [
    'Ko Yao Noi sits in the middle of Phang Nga Bay, between Phuket and Krabi, and almost nobody stops there. It is about fifteen kilometres long, mostly Muslim, mostly rubber and fishing, with one road round the island and a handful of small resorts along the east coast.',
    'The beaches are not the point. They are tidal, with the water going out several hundred metres at low tide and leaving mud and seagrass, which is why the island was never developed. What you get instead is the view: limestone towers standing out of the water in every direction, best at dawn from the east coast.',
    'It is the best base in the bay. Every kayaking trip, every hong, every cave is closer from here than from Phuket, and the boats leave an hour later and come back to an island with four hundred people on the beach rather than four thousand. Cycling the loop road past rubber plantations and village mosques is the other good thing to do.'
  ],
  see: [
    { n: 'Dawn on the east coast',
      d: 'Limestone towers in silhouette across the bay with the tide out. The single best thing here.' },
    { n: 'The loop road by bicycle',
      d: 'Thirty-odd kilometres past rubber, paddy and village mosques, with very little traffic.' },
    { n: 'Kayaking the hongs',
      d: 'Closer from here than from anywhere else, and reachable before the Phuket boats arrive.' },
    { n: 'Ko Yao Yai',
      d: 'The bigger, quieter sister island, a ten-minute longtail south, with better beaches and less to do.' },
    { n: 'Rock climbing',
      d: 'On the towers around the island, bolted, and almost never busy.' },
    { n: 'The tides',
      d: 'Several hundred metres of them. Check the table before planning a swim.' }
  ],
  when: 'November to April.',
  stay: 'Three nights.',
  move: 'Longtails and speedboats from Bang Rong on Phuket, or from Krabi’s Tha Len pier.',
  eat: 'Southern Thai and Muslim food in the villages, and halal everywhere.'
},

'PHU-promthep': {
  intro: [
    'Laem Promthep is the headland at the far southern tip of Phuket, where the island runs out in a spine of rock and grass that points into the Andaman Sea. The name means Brahma’s cape, and there is a shrine to him on the point along with a lighthouse and several hundred people every evening.',
    'It is the sunset spot, which has been true for long enough that there are coaches. The sun goes down into open water with Ko Kaeo offshore, the sky over the Andaman does what it does, and everybody applauds. It is worth seeing once and it is extremely crowded.',
    'The quieter thing is to walk out along the spine itself. A path drops from the car park down the grass ridge towards the end of the point, and most of the crowd stays at the top; ten minutes down and there are maybe five people. The small lighthouse museum at the top is free and better than it needs to be.'
  ],
  see: [
    { n: 'Sunset',
      d: 'Into open water, with the whole Andaman in front of you. Arrive by five thirty for a place.' },
    { n: 'The walk down the spine',
      d: 'A path along the grass ridge towards the point, where the crowd thins out almost immediately.' },
    { n: 'The Brahma shrine',
      d: 'Garlanded, with a forest of elephant figures left as offerings by people who got what they asked for.' },
    { n: 'Phromthep Cape Lighthouse',
      d: 'Small, free, with a museum of navigation instruments and a view from the top.' },
    { n: 'Nai Harn beach',
      d: 'Just north, the best beach in southern Phuket, with a lagoon behind it.' },
    { n: 'Windmill viewpoint',
      d: 'On the road between Nai Harn and Rawai, looking back at the cape, and quieter.' }
  ],
  when: 'Any evening. November to April for clear skies.',
  stay: 'An hour and a half, arriving before the sun does.',
  move: 'The southern tip of Phuket, twenty minutes from Kata. Rented transport or a taxi.',
  eat: 'Stalls at the car park, and seafood at Rawai pier ten minutes away.'
},

'PHU-naithon': {
  intro: [
    'Nai Thon and Nai Yang are the beaches at the north end of Phuket’s west coast, inside Sirinat National Park, and the park status is why they still look the way they do. There are no high-rise hotels, the casuarina trees come down almost to the sand, and the development that exists is low and set back.',
    'Nai Yang is the longer of the two, a shallow curve with a reef at the far end and a row of beach restaurants under the trees. It is also directly under the approach to Phuket airport, which some people find diverting and others find ruinous; the planes come over at a few hundred feet.',
    'Nai Thon, over the headland south, has no airport and almost no development: a kilometre of sand, a headland at each end, a couple of places to eat, and locals rather than tour groups. It is the quietest decent beach on the island’s west coast.'
  ],
  see: [
    { n: 'Nai Thon beach',
      d: 'A kilometre of sand with two headlands, almost no development, and mostly Thai visitors.' },
    { n: 'Nai Yang beach',
      d: 'Longer, shallower, with casuarinas to the sand and beach restaurants under them.' },
    { n: 'The reef at Nai Yang',
      d: 'At the northern end, snorkellable from the sand in the calm season, with poor coral and good fish.' },
    { n: 'The planes',
      d: 'Over Nai Yang at a few hundred feet on the airport approach. Either the attraction or the problem.' },
    { n: 'Sirinat National Park',
      d: 'Covering both beaches plus mangrove and a turtle nesting stretch. The reason it is not built up.' },
    { n: 'Layan beach',
      d: 'Between the two, with a lagoon at the north end and even fewer people.' }
  ],
  when: 'November to April for swimming. Riptides from May to October.',
  stay: 'Two or three nights, or a last night before a morning flight.',
  move: 'Ten to fifteen minutes from Phuket airport, which makes this the sensible first or last stop.',
  eat: 'Beach restaurants under the trees at Nai Yang, with the fish chosen at the counter.'
},

'PHU-patong': {
  intro: [
    'Patong is the three-kilometre bay that holds most of what people mean when they talk about Phuket, for better and worse. It was a quiet coconut plantation with a fishing village until the 1970s, and the whole thing has been built since: hotels to the hillside, a beach road, and Bangla Road, which is a few hundred metres of bars, clubs and ladyboy cabaret that runs until three in the morning.',
    'The beach itself is genuinely good. A long flat curve of sand, warm water, parasols in rows, jet skis and parasailing, and sunsets that are as good as anywhere on the coast. In the calm season it swims well; from May to October the riptides here kill people every year and the red flags are not decoration.',
    'Whether to come depends on what you want. If you want a loud beach resort with every service on tap and a nightlife district, this is the best version of it in Thailand. If you want anything else, Kata, Nai Thon or another island will serve you better, and you can come over for one evening.'
  ],
  see: [
    { n: 'The beach',
      d: 'Three kilometres of flat sand, warm water, and more organised beach services than anywhere else.' },
    { n: 'Bangla Road',
      d: 'Closed to traffic from six, bars and clubs down both sides, and loud until three.' },
    { n: 'Sunset from the sand',
      d: 'West-facing, open water, and the one thing here that is free and unimprovable.' },
    { n: 'Simon Cabaret',
      d: 'The long-running ladyboy revue, professionally staged, and a Phuket institution since 1991.' },
    { n: 'The riptides',
      d: 'Real from May to October. Red flags mean do not swim, and every year some people ignore them.' },
    { n: 'Kalim and Tri Trang',
      d: 'Small bays either side of the headland, with the beach and none of the noise.' }
  ],
  when: 'November to April. The nightlife runs year round.',
  stay: 'Two nights, or one evening from somewhere quieter.',
  move: 'Forty-five minutes from the airport. Songthaews to Phuket town until about six.',
  eat: 'Everything, mostly indifferent. The seafood grills on the beach road at the north end are better.'
},

'PHU-big-buddha-phuket': {
  intro: [
    'The Big Buddha sits on Nakkerd hill at four hundred metres, between Chalong and Kata, and it is forty-five metres high in white Burmese marble over a reinforced concrete core. It was started in 2004, funded entirely by donations, and it is still technically unfinished, which the signs on site are quite open about.',
    'The marble is laid in tiles and you can buy one, write on it, and have it set into the statue, which is how the thing has been paid for. There is a smaller brass Buddha beside it, a working temple area below, and a great deal of construction that has been in the same state for years.',
    'The reason to come is the view. From the terrace you can see Chalong Bay and the islands to the east, Kata and Karon to the west, and the whole southern end of the island at once, which no other point on Phuket gives you. The road up is steep, narrow and worth doing in daylight.'
  ],
  see: [
    { n: 'The view east',
      d: 'Chalong Bay, the pier and the islands beyond it, with the whole south of Phuket below.' },
    { n: 'The view west',
      d: 'Kata and Karon from four hundred metres, which is the best angle on either.' },
    { n: 'The marble tiles',
      d: 'Bought, written on and set into the statue, which is how the whole thing has been funded.' },
    { n: 'The brass Buddha',
      d: 'Beside the big one, twelve metres, and the more interesting of the two as an object.' },
    { n: 'The road up',
      d: 'Six kilometres of steep, narrow switchbacks from Chalong. Fine in a car, serious on a scooter.' },
    { n: 'Wat Chalong',
      d: 'Ten minutes down the hill, the island’s most important temple, and busier than this.' }
  ],
  when: 'Early morning for light and quiet. Avoid the middle of the day.',
  stay: 'An hour.',
  move: 'Six kilometres up from Chalong. Taxi, rented car, or a scooter if you are confident on hills.',
  eat: 'A small canteen at the top, and better food back down in Chalong.'
},

'PHU-ranong': {
  intro: [
    'Ranong is the provincial capital at the narrowest point of peninsular Thailand, where the country is about forty-four kilometres wide, and it faces Myanmar across an estuary. It is the wettest province in Thailand, with something over four metres of rain a year, which gives the whole place a green, dripping quality that the rest of the Andaman coast lacks.',
    'The town was built on tin and on hot water. There are geothermal springs at Raksawarin park, in the centre, where the water comes out at around sixty-five degrees and is channelled into bathing pools; several hotels pipe it to their rooms. The first tin concession here was granted to a Hokkien Chinese migrant in 1844 and his family ran the province for three generations.',
    'Almost nobody stops. It is a visa-run town, a transit point for Ko Phayam and Ko Chang Ranong, and the jumping-off point for the Surin Islands via Khuraburi further south. Which is a shame, because the hot springs, the Burmese market and the Nai Khai Ranong family compound are all worth an afternoon.'
  ],
  see: [
    { n: 'Raksawarin hot springs',
      d: 'In the middle of town, sixty-five degrees at source, with public pools and a park around them.' },
    { n: 'Nai Khai Ranong',
      d: 'The tin family’s compound, with the governor’s house, a shrine and a small museum, still family-held.' },
    { n: 'The Burmese market',
      d: 'At Saphan Pla pier, trading across the estuary, and not organised for visitors at all.' },
    { n: 'Ko Phayam',
      d: 'Two hours out, low-key, with cashew farms, two beaches and no cars. The best thing in the province.' },
    { n: 'Punyaban waterfall',
      d: 'Fifteen kilometres north, in rainforest, with a viewing platform most of the way up.' },
    { n: 'The rain',
      d: 'Four metres a year, which is a lot, and why everything here is a different green.' }
  ],
  when: 'December to March. The rest of the year is extremely wet.',
  stay: 'One night, or a base for Ko Phayam.',
  move: 'Five hours from Phuket, nine from Bangkok. Flights from Bangkok to Ranong airport.',
  eat: 'Southern Thai with Burmese influence, and good cheap seafood near the pier.'
},

'PHU-ao-po-mangrove': {
  intro: [
    'The east coast of Phuket is mangrove, and most visitors never see it. Ao Po, Bang Rong and the Thor Sae estuary hold a few thousand hectares of it, protected as the Ao Phang Nga mangrove forest, and a boardwalk at Bang Rong runs out through it from the pier road.',
    'Mangroves are not scenic in the obvious way and they are the most productive thing on this coast. The prop roots trap sediment, the leaf fall feeds the detritus chain, and something like three quarters of the Andaman’s commercial fish spend part of their life cycle inside them. They also took the force of the 2004 wave where they were intact, which is why they are now replanted rather than cleared.',
    'What you do here is paddle. A kayak goes up the channels at high tide into water a few metres wide with roots arching over it, and the wildlife is mudskippers, fiddler crabs by the thousand, kingfishers, monitor lizards and macaques along the banks. There is also a floating Muslim fishing village at Bang Rong with a seafood restaurant on it.'
  ],
  see: [
    { n: 'Kayaking the channels',
      d: 'Narrow water under arching roots at high tide, which is the whole reason to come.' },
    { n: 'The Bang Rong boardwalk',
      d: 'Out through the mangrove from the pier road, free, and best in the early morning.' },
    { n: 'Fiddler crabs',
      d: 'Thousands of them on the mud at low tide, each waving one oversized claw.' },
    { n: 'The floating village',
      d: 'Moored off Bang Rong pier, Muslim, with a seafood restaurant where you pick from tanks.' },
    { n: 'Monitor lizards',
      d: 'Up to two metres, swimming the channels, and entirely uninterested in you.' },
    { n: 'The tide',
      d: 'Decides everything. High water for paddling, low water for crabs and mudskippers.' }
  ],
  when: 'November to April. Early morning for birds and before the heat.',
  stay: 'Half a day.',
  move: 'Bang Rong and Ao Po piers on Phuket’s east coast, thirty minutes from the airport.',
  eat: 'The floating restaurant at Bang Rong, where the fish is in tanks beside the table.'
},

'SAM-ko-samui': {
  intro: [
    'Ko Samui is the second largest island in Thailand and the one in the Gulf that got developed first. It was coconuts until the 1970s, when the first backpackers came over on the copra boats and it took two days to get here; the airport opened in 1989 and the rest followed.',
    'What that has produced is an island with a ring road, a hospital, international schools and resorts at every price point, which is either convenient or beside the point depending on what you came for. Chaweng is the long busy beach on the east coast, Lamai the smaller one south of it, and the north and west coasts are progressively quieter.',
    'The important thing to know is the weather, because Samui runs on a different calendar from the Andaman. The dry months here are roughly February to August; the heaviest rain comes in November and December when Phuket is at its best. People book the two coasts as if they were the same country and are regularly caught out.'
  ],
  see: [
    { n: 'Chaweng',
      d: 'Six kilometres of the island’s best sand, with everything built along it and a reef at the north end.' },
    { n: 'Lamai',
      d: 'Smaller and more relaxed than Chaweng, with rocks at the south end and better swimming in places.' },
    { n: 'The ring road',
      d: 'Fifty kilometres round the island, which is the way to find the quiet north and west coasts.' },
    { n: 'The Big Buddha and Wat Plai Laem',
      d: 'Two temples at the northeast corner, the second with an eighteen-arm Guanyin over a lake.' },
    { n: 'Secret Buddha Garden',
      d: 'Up in the interior hills, a durian farmer’s sculpture garden from the 1970s, strange and good.' },
    { n: 'The interior',
      d: 'Mountainous, forested, with waterfalls and almost nothing built. Most visitors never leave the coast.' }
  ],
  when: 'February to August. November and December are the wettest months here.',
  stay: 'Four or five nights.',
  move: 'Flights from Bangkok, or ferry from Donsak near Surat Thani. Taxis are expensive; rent something.',
  eat: 'Fisherman’s Village market at Bophut on Friday, and southern Thai places away from the beaches.'
},

'SAM-ko-tao': {
  intro: [
    'Ko Tao is twenty-one square kilometres of granite and coconut in the Gulf, and it certifies more scuba divers than anywhere else in the world except possibly Cairns. The combination that does it is cheap, calm, shallow water with reliable visibility, and about seventy dive schools competing on price in a very small area.',
    'The diving is not world class and the training is excellent, which is the right way round for an open water course. Sites like Chumphon Pinnacle, White Rock and Southwest Pinnacle sit at fifteen to thirty metres with granite boulders and big schools of fusilier and batfish; whale sharks come through from March to May and in September and October.',
    'Above water it is a small island under real pressure. Sairee is a strip of bars and dive shops along the west coast, the water table struggles in high season, and the coral has bleached badly in the recent hot years. The east coast bays, reachable by longtail or a bad road, are where the island is still quiet.'
  ],
  see: [
    { n: 'Learning to dive',
      d: 'Seventy schools, cheap, calm, shallow, and genuinely good teaching. The reason the island exists.' },
    { n: 'Chumphon Pinnacle',
      d: 'Forty-five minutes north, granite to thirty-six metres, with big schools and the odd whale shark.' },
    { n: 'Shark Bay',
      d: 'Blacktip reef sharks in the shallows off the south coast, snorkellable from the beach.' },
    { n: 'Tanote and Hin Wong',
      d: 'East coast bays with clear water, almost no development and a rough road in.' },
    { n: 'John-Suwan viewpoint',
      d: 'A twenty-minute scramble at the south end, with two bays below on either side.' },
    { n: 'Sairee at night',
      d: 'Bars down the beach, fire shows and buckets, which is the island’s other industry.' }
  ],
  when: 'February to September. October to December is the wet season here, and the crossing can be rough.',
  stay: 'Four nights, or longer if you are taking a course.',
  move: 'Ferry from Chumphon in two hours, or from Ko Pha Ngan and Samui. The crossing can be very rough.',
  eat: 'Good cheap Thai away from Sairee, and more Western breakfasts than anywhere needs.'
},

'SAM-ko-pha-ngan': {
  intro: [
    'Ko Pha Ngan is the middle island of the three, between Samui and Tao, and it has two entirely separate identities. One is the Full Moon Party at Haad Rin, which draws tens of thousands of people once a month and has done since the late 1980s. The other is the rest of the island, which is mountainous, mostly jungle, and holds some of the best quiet beaches in the Gulf.',
    'The interior is a national park and largely roadless, which is why development has stayed on the coastal fringe. The east coast is the wild side: Thong Nai Pan, Than Sadet, Haad Yuan and Bottle Beach are reached by longtail or by tracks that need a proper bike and nerve.',
    'The west coast is easier, with Srithanu as the centre of a substantial yoga and wellness scene and Chaloklum as a working fishing village in the north. A single island holds a sunrise yoga retreat and a beach party for twenty thousand people fifteen kilometres apart, and both have been there for thirty years.'
  ],
  see: [
    { n: 'Bottle Beach',
      d: 'Reached only by longtail or a hard walk, on the north coast, and the best beach on the island.' },
    { n: 'Thong Nai Pan',
      d: 'Two bays on the northeast coast, now with good resorts, and still much quieter than the west.' },
    { n: 'Than Sadet',
      d: 'A river running to the east coast through boulders, with royal initials carved in the rock since 1888.' },
    { n: 'Srithanu',
      d: 'The yoga and wellness end of the island, with a dozen schools and a vegan cafe on every corner.' },
    { n: 'Khao Ra',
      d: 'The high point at six hundred and twenty-seven metres, a two-hour climb through jungle, with a guide.' },
    { n: 'The Full Moon Party',
      d: 'At Haad Rin, monthly, tens of thousands of people. Check the date before booking either way.' }
  ],
  when: 'February to August. Check the Full Moon date whether you want it or want to avoid it.',
  stay: 'Four nights.',
  move: 'Ferries from Samui in thirty minutes, Ko Tao in ninety, Surat Thani in three hours.',
  eat: 'Chaloklum for fish at the fishing village, and Thong Sala night market every evening.'
},

'SAM-ang-thong': {
  intro: [
    'Ang Thong is a marine park of forty-two islands northwest of Samui, almost all of them uninhabited limestone, and the name means golden bowl. It was declared in 1980 and the islands have almost no development on them at all, which in the Gulf is unusual.',
    'The famous thing is on Ko Mae Ko: an emerald saltwater lake in the middle of the island, about two hundred and fifty metres across, connected to the sea only through the rock underneath. A steep concrete stairway climbs to a viewpoint above it, and the colour is genuinely that odd green.',
    'The archipelago is also, by most accounts, what Alex Garland had in mind when he wrote The Beach, though the film was shot at Maya Bay instead. Day boats from Samui and Pha Ngan do the lake, a viewpoint climb on Ko Wua Talap and a snorkel stop; kayaking between the islands is the better version.'
  ],
  see: [
    { n: 'The emerald lake',
      d: 'On Ko Mae Ko, saltwater, connected to the sea underground, with a steep climb to the viewpoint above.' },
    { n: 'Ko Wua Talap viewpoint',
      d: 'Five hundred steps and some rope on bare rock, with the whole archipelago from the top.' },
    { n: 'Kayaking between islands',
      d: 'Through limestone channels with no engines, which is what the place is actually for.' },
    { n: 'The park headquarters',
      d: 'On Ko Wua Talap, with basic bungalows and tents, and a night on an empty island.' },
    { n: 'Bua Bok cave',
      d: 'On the same island, with stalagmites the park has given names to.' },
    { n: 'The snorkelling',
      d: 'Modest. The coral is not the reason to come; the islands are.' }
  ],
  when: 'February to September. Boats often cancel in the November and December swell.',
  stay: 'A day trip, or one night at the park headquarters.',
  move: 'Day boats from Samui and Ko Pha Ngan, two hours each way.',
  eat: 'Lunch on the boat. There is a canteen at the park headquarters and nothing else.'
},

'SAM-sail-rock': {
  intro: [
    'Hin Bai, known as Sail Rock, is a pinnacle of granite between Ko Tao and Ko Pha Ngan that breaks the surface by a few metres and drops to about forty. It is generally considered the best dive site in the Gulf of Thailand, and it is not close.',
    'The feature is a vertical chimney that starts at around eighteen metres inside the rock and exits at six, which you swim up through in the dark with your torch off if the light is right. Around the outside, the walls carry anemones and barrel sponges and the schooling is heavy: barracuda, trevally, fusilier, and chevron barracuda in a tornado when they are in.',
    'Whale sharks turn up here more often than anywhere else in the Gulf, particularly in March to May and September to October. Boats come from both Ko Tao and Ko Pha Ngan, and because it is a fifty-minute run from either, the site is never as busy as the sites closer in.'
  ],
  see: [
    { n: 'The chimney',
      d: 'A vertical swim-through from eighteen metres up to six, inside the rock, and the signature of the site.' },
    { n: 'The barracuda',
      d: 'Chevron barracuda in a slow tornado at mid-depth when they are in, which is often.' },
    { n: 'Whale sharks',
      d: 'More frequent here than anywhere else in the Gulf. March to May and September to October.' },
    { n: 'The visibility',
      d: 'Twenty-five to thirty metres on a good day, which is exceptional for this side of the peninsula.' },
    { n: 'The pinnacles below',
      d: 'Satellite rocks at thirty to forty metres on the southwest side, for divers with the gas for it.' },
    { n: 'Snorkelling it',
      d: 'Possible and worthwhile: the top six metres hold plenty, and some boats take snorkellers.' }
  ],
  when: 'February to September. Best visibility around April and May.',
  stay: 'A day trip, two dives.',
  move: 'Fifty minutes by dive boat from Ko Tao or from Ko Pha Ngan’s north coast.',
  eat: 'On the boat between dives.'
},

'SAM-bottle-beach': {
  intro: [
    'Haad Khuat, which everyone calls Bottle Beach, is a three-hundred-metre crescent on the north coast of Ko Pha Ngan with a steep green headland at each end and no road to it. That last part is the whole story: you get there by longtail from Chaloklum, or by a walking track over the hill from Haad Khom that takes about forty-five minutes and involves some scrambling.',
    'Because of that there are four or five sets of bungalows on it, all simple, and a handful of restaurants on the sand. The water is clear and shelves gently, the swimming is the best on the island, and the sunsets come in over the headland rather than down the beach.',
    'It has been like this for decades and the lack of a road keeps it that way. People arrive planning two nights and stay a week, which is a cliche about a lot of places and happens to be literally what occurs here. There is nothing to do, there is no ATM, and the last boat back goes mid-afternoon.'
  ],
  see: [
    { n: 'The swimming',
      d: 'Clear, gently shelving, with no boats anchored in it. The best on Ko Pha Ngan.' },
    { n: 'The walk in',
      d: 'Forty-five minutes over the headland from Haad Khom, with scrambling and a view halfway.' },
    { n: 'The longtails',
      d: 'From Chaloklum, running on demand, with the last one back in the mid-afternoon.' },
    { n: 'The viewpoint',
      d: 'A short climb at the east end for the whole crescent and the headlands either side.' },
    { n: 'Doing nothing',
      d: 'The actual activity. No road, no ATM, four restaurants and a beach.' },
    { n: 'Haad Khom next door',
      d: 'Smaller again, with a reef off it, reachable by road and still very quiet.' }
  ],
  when: 'February to August. Longtails stop running in the November and December swell.',
  stay: 'Three nights, minimum.',
  move: 'Longtail from Chaloklum in twenty minutes, or the walking track from Haad Khom. No road.',
  eat: 'Four or five places on the sand, all simple and all fine.'
},

'SAM-ko-nang-yuan': {
  intro: [
    'Ko Nang Yuan is three granite islets off the northwest corner of Ko Tao, joined by a sandbar that appears and disappears with the tide. At low water you can walk between all three; at high water the middle section is knee-deep and the colour of the shallows is the thing everybody photographs.',
    'The whole island is privately owned, run as a single resort, and there is a day-visitor fee at the pier. Fins are banned in the water and so are plastic bottles, which sounds officious and has demonstrably kept the coral in better condition than most of Ko Tao’s.',
    'The viewpoint on the eastern islet is a fifteen-minute climb up boulders and wooden steps, and it gives you the sandbar from above with all three islets in frame. Japanese Gardens, the reef on the sheltered side, is the best snorkelling within reach of Ko Tao and can be swum from the sand.'
  ],
  see: [
    { n: 'The viewpoint',
      d: 'Fifteen minutes up boulders on the east islet, with the sandbar and all three islets below.' },
    { n: 'The sandbar',
      d: 'Walkable at low tide, knee-deep at high, and the reason the island is on every postcard.' },
    { n: 'Japanese Gardens',
      d: 'Hard coral in shallow water on the sheltered side, swimmable from the beach, and in good condition.' },
    { n: 'The no-fins rule',
      d: 'Enforced, along with a plastic bottle ban, and why the coral here is better than Ko Tao’s.' },
    { n: 'Going early',
      d: 'Boats from Ko Tao start at nine. By eleven there are several hundred people on the sandbar.' },
    { n: 'Staying the night',
      d: 'One resort, not cheap, and the island empties completely at about four in the afternoon.' }
  ],
  when: 'February to September. Go on the first boat.',
  stay: 'Half a day, or one night.',
  move: 'Ten minutes by longtail from Sairee on Ko Tao. There is a landing fee.',
  eat: 'The resort restaurant, which is the only option.'
},

'SAM-thong-nai-pan': {
  intro: [
    'Thong Nai Pan is two bays side by side on the northeast corner of Ko Pha Ngan, Noi and Yai, separated by a short headland with a path over it. For years the road in was so bad that they were effectively cut off, and the character that produced has survived the road being sealed.',
    'Noi is the smaller and prettier of the two, a tight curve with a stream at one end and a handful of places on it, including one of the better resorts in the Gulf. Yai is longer and flatter with a village behind it, more places to eat and a slightly livelier feel, which here means two bars.',
    'Both face east, which means sunrise over the water rather than sunset, and both swim well on a gently shelving bottom. The interior behind them is national park jungle, with a track up to Than Sadet and the Phaeng waterfalls, and the village is a working one rather than a strip.'
  ],
  see: [
    { n: 'Thong Nai Pan Noi',
      d: 'The smaller bay, tighter and prettier, with a stream at the north end and good swimming.' },
    { n: 'Thong Nai Pan Yai',
      d: 'Longer, with a working village behind it, more food and a little more life.' },
    { n: 'The headland path',
      d: 'Ten minutes between the two bays over the rocks, with a viewpoint on top.' },
    { n: 'Sunrise',
      d: 'East-facing, over open water, and the right reason to be awake at six.' },
    { n: 'Than Sadet',
      d: 'South along the coast, a boulder river with royal carvings, reachable by track or longtail.' },
    { n: 'The road in',
      d: 'Sealed now but steep. Hiring a car in Thong Sala is easier than a scooter with luggage.' }
  ],
  when: 'February to August.',
  stay: 'Four nights.',
  move: 'An hour from Thong Sala by songthaew over the hills, or a longtail from Chaloklum in the calm season.',
  eat: 'Simple Thai in the village at Yai, and a couple of serious restaurants at Noi.'
},

'SAM-haad-rin': {
  intro: [
    'Haad Rin is the beach at the southern tip of Ko Pha Ngan where the Full Moon Party happens, and the party is the reason for everything on it. It began around 1985 as something like a few dozen people with a sound system and now draws between ten and thirty thousand a month depending on the season and the moon.',
    'The beach itself, Haad Rin Nok or Sunrise Beach, is a good one: a long curve of white sand facing east, which is why a party that runs all night finishes with the sun coming up out of the water. Haad Rin Nai on the other side of the peninsula faces the sunset and is much quieter.',
    'In the three or four days around a full moon the place is unrecognisable and accommodation triples in price with minimum stays. The rest of the month it is a slightly worn beach town with a lot of bars standing empty, which some people find rather melancholy and others find ideal.'
  ],
  see: [
    { n: 'Haad Rin Nok',
      d: 'Sunrise Beach: a long east-facing curve of white sand, and the party venue.' },
    { n: 'The Full Moon Party',
      d: 'Monthly, ten to thirty thousand people, all night, finishing at dawn on the sand.' },
    { n: 'Haad Rin Nai',
      d: 'Sunset Beach, five minutes across the peninsula, quiet, with the ferry pier on it.' },
    { n: 'The off-nights',
      d: 'Half Moon, Black Moon, Jungle parties. There is something most weeks.' },
    { n: 'Haad Yuan and Haad Tian',
      d: 'Two bays north, reachable only by longtail, and the antidote to all of this.' },
    { n: 'The dates',
      d: 'Shift with the lunar calendar and occasionally with Buddhist holidays. Check before booking anything.' }
  ],
  when: 'Check the Full Moon calendar. February to August for weather.',
  stay: 'Two nights, or one around a party.',
  move: 'Forty-five minutes from Thong Sala by songthaew, or a direct ferry from Samui.',
  eat: 'A lot of pizza and burgers, and good Thai on the back streets away from the beach.'
},

'SAM-na-muang': {
  intro: [
    'Na Muang is the pair of waterfalls in the interior of Ko Samui, about ten kilometres in from Nathon, and they are the island’s main freshwater attraction. The first falls, eighteen metres, drop into a pool you can swim in and are a hundred metres from the car park down a flat path.',
    'The second falls are better and require effort: eighty metres down a steep rocky path through forest, about twenty-five minutes up, with the water coming down a purple granite face into a basin at the bottom. Fewer than half the people who come to the first one bother with the second, which keeps it reasonable.',
    'The flow depends entirely on when you come. From October to January, after the Gulf rains, both falls are substantial. By March and April the second is often reduced to a trickle over wet rock, and the pools are shallow and warm. There is a safari park at the entrance offering elephant rides, which is worth walking past.'
  ],
  see: [
    { n: 'Na Muang 2',
      d: 'Eighty metres down a purple granite face, twenty-five minutes up a steep path, and the better of the two.' },
    { n: 'Na Muang 1',
      d: 'Eighteen metres, a hundred metres from the car park, with a swimmable pool at the bottom.' },
    { n: 'The pool at the top',
      d: 'At the second falls, above the main drop, usually with nobody in it.' },
    { n: 'The forest walk',
      d: 'Between the two, through proper interior jungle, which most of the island no longer has.' },
    { n: 'The flow',
      d: 'Full from October to January, thin by March and April. Worth checking before the drive.' },
    { n: 'The elephant camps',
      d: 'At the entrance. Walking past them is the right response.' }
  ],
  when: 'October to January for water. Early morning for quiet.',
  stay: 'Two hours.',
  move: 'Ten kilometres inland from Nathon on the 4169, then a signed turn. Rented transport.',
  eat: 'Stalls at the car park, and nothing above them.'
},

'SAM-big-buddha': {
  intro: [
    'Wat Phra Yai sits on a tidal islet at the northeast corner of Ko Samui, joined to the island by a short causeway, with a twelve-metre golden Buddha in the bhumisparsha posture looking out over the water towards Ko Pha Ngan. It was built in 1972 and the islet is Ko Fan, which is why the whole place is often called Big Buddha or Wat Fan.',
    'A flight of dragon-flanked steps climbs to the terrace, where there is a working temple, monks’ quarters, a bell line and a view across the strait. It is a genuine temple with a genuine congregation rather than a monument, and the stall arcade at the bottom is substantial.',
    'Wat Plai Laem, five minutes away, is the better of the pair and far less visited. It holds an eighteen-armed Guanyin figure and a fat laughing Budai standing in an artificial lake full of fish, with a modern Thai-Chinese ordination hall between them, and the whole composition is more interesting than the big gold Buddha up the road.'
  ],
  see: [
    { n: 'The Buddha',
      d: 'Twelve metres, gold, on the islet terrace, facing the strait towards Ko Pha Ngan.' },
    { n: 'Wat Plai Laem',
      d: 'Five minutes away: an eighteen-arm Guanyin and a Budai in a lake. Better than this one.' },
    { n: 'The view',
      d: 'Across the strait, with Pha Ngan on the horizon and the airport approach beside you.' },
    { n: 'The bells',
      d: 'A line of them along the terrace, rung in order on the way round, which is what people come to do.' },
    { n: 'The causeway',
      d: 'Short, across tidal flats, with fishing boats either side at low water.' },
    { n: 'Dressing for it',
      d: 'A working temple: shoulders and knees covered, shoes off at the hall.' }
  ],
  when: 'Early morning or late afternoon. The terrace is unshaded.',
  stay: 'An hour, including Wat Plai Laem.',
  move: 'Northeast corner of Samui, five minutes from the airport, on the ring road.',
  eat: 'The stall arcade below, and better food at Bophut ten minutes west.'
},

'SAM-chumphon': {
  intro: [
    'Chumphon is a provincial capital on the Gulf coast and the gateway to Ko Tao, which is most of what it does. Ferries and catamarans run from Thung Makham Noi pier, the night train from Bangkok arrives in time for the morning boat, and almost everybody passing through sees the station, a minivan and the pier.',
    'The province is where the peninsula narrows and the Gulf coast proper begins, with something like two hundred kilometres of coastline and almost no development on it. Hat Thung Wua Laen, twelve kilometres north of town, is a long sandy beach with Thai weekenders and about four foreign visitors at a time.',
    'The town itself is pleasant and unremarkable: a night market, a river, and the Prince of Chumphon shrine on the hill honouring the founder of the Thai navy, who is widely venerated. If a connection strands you here for a night, there are worse places to be.'
  ],
  see: [
    { n: 'Hat Thung Wua Laen',
      d: 'Twelve kilometres north, a long beach with Thai weekend visitors and almost no foreigners.' },
    { n: 'The night market',
      d: 'On Krom Luang Chumphon Road, large, cheap, and entirely domestic.' },
    { n: 'Prince of Chumphon shrine',
      d: 'On Sai Ri beach, honouring the founder of the Thai navy, with his torpedo boat beside it.' },
    { n: 'Chumphon National Museum',
      d: 'Small, on the province’s prehistory and the tin and tea trade. Quiet and well done.' },
    { n: 'The Ko Tao boats',
      d: 'From Thung Makham Noi, two hours by catamaran, timed off the overnight train from Bangkok.' },
    { n: 'The offshore islands',
      d: 'Ko Ngam Yai and Ngam Noi, an hour out, with reasonable snorkelling and almost no traffic.' }
  ],
  when: 'February to September. The crossing to Ko Tao is rough from October to December.',
  stay: 'One night, usually by accident.',
  move: 'Overnight train or bus from Bangkok, eight hours. Minivans to the pier meet the trains.',
  eat: 'The night market, and good cheap seafood at Thung Wua Laen.'
},

'KRB-railay': {
  intro: [
    'Railay is a peninsula south of Krabi town that is cut off from the mainland by limestone cliffs, which means there is no road to it and you arrive by longtail from Ao Nang or Krabi. Four beaches sit around it: Railay West, Railay East, Phra Nang and Tonsai.',
    'The cliffs are why people come. There are something over seven hundred bolted sports routes on limestone here, from beginner slabs at Muay Thai wall to multi-pitch lines up the big faces, and the development began in the late 1980s when two climbers put up the first routes. It is one of the three or four best climbing destinations in the world and is still the easiest to arrive at cold.',
    'Phra Nang beach, round the southern headland, is the one on the postcards: white sand, karst in the water, and a cave at the back full of carved wooden phalluses left as offerings to a princess spirit who is asked for fertility and for luck at sea. Railay East is mangrove rather than beach and is where the cheap rooms are.'
  ],
  see: [
    { n: 'The climbing',
      d: 'Seven hundred-odd bolted routes on limestone, with gear hire and guides on the beach.' },
    { n: 'Phra Nang beach',
      d: 'White sand with karst standing in the water, and the best beach in the Krabi area.' },
    { n: 'Princess Cave',
      d: 'At the back of Phra Nang, full of carved wooden phalluses left as offerings. Not a joke, an active shrine.' },
    { n: 'The lagoon',
      d: 'A hard scramble up a muddy rope route from Railay East to a hidden pool inside the rock. Not for everyone.' },
    { n: 'Tonsai',
      d: 'Over the rocks north: the climbers’ beach, cheaper, scruffier and better for it.' },
    { n: 'Sunset from Railay West',
      d: 'West-facing, with the longtails coming in and the cliffs going orange behind you.' }
  ],
  when: 'November to April. The lagoon scramble is dangerous when wet.',
  stay: 'Three nights, more if you climb.',
  move: 'Longtail from Ao Nang in fifteen minutes, or Krabi town in forty-five. No road.',
  eat: 'Beach restaurants on Railay West, cheaper places on Railay East, and rotis from a cart.'
},

'KRB-ko-phi-phi': {
  intro: [
    'Phi Phi is two islands between Phuket and Krabi. Phi Phi Don, the inhabited one, is shaped like a dumbbell with a village and two bays on the narrow waist; Phi Phi Leh, the uninhabited one, is the sheer-sided island with Maya Bay on it.',
    'The place was flattened by the 2004 tsunami, which came into both bays on the waist at once and killed around two thousand people. The village has been entirely rebuilt and is now denser than before, a warren of lanes with no cars, a great deal of nightlife, and buckets sold on the sand.',
    'The scenery remains extraordinary. Cliffs come straight out of water of a colour that photographs badly because nobody believes it, and the viewpoint above Tonsai gives you the double bay from above. What it is not is quiet: this is one of the busiest islands in Thailand and it is best taken either as a party or as a base for the boats to Leh at six in the morning.'
  ],
  see: [
    { n: 'The viewpoint',
      d: 'Up steps behind Tonsai to the ridge, with both bays and the sandbar between them. Go at sunrise.' },
    { n: 'Phi Phi Leh',
      d: 'Maya Bay, Pileh lagoon and the Viking Cave, reached by longtail, and best on the earliest boat.' },
    { n: 'Bamboo Island',
      d: 'North, with white sand and shallow water, and part of every snorkelling circuit.' },
    { n: 'Long Beach',
      d: 'Twenty minutes south of the village on foot or by longtail, with a reef off it and much less noise.' },
    { n: 'The tsunami memorial park',
      d: 'In the village, small, with a wall of names, and worth ten minutes.' },
    { n: 'Diving',
      d: 'Bida Nok and Bida Nai for leopard sharks, and the King Cruiser wreck between here and Phuket.' }
  ],
  when: 'November to April. Avoid the middle of the day everywhere.',
  stay: 'Two or three nights.',
  move: 'Ferries from Phuket, Krabi and Ao Nang, ninety minutes to two hours. No cars on the island.',
  eat: 'A lot of mediocre tourist food, and a good fish grill behind the village at the market.'
},

'KRB-khao-sok': {
  intro: [
    'Khao Sok is a national park inland from the Andaman coast covering about seven hundred and forty square kilometres of rainforest, and the forest is the oldest and one of the largest evergreen rainforests in the world: it has been continuously forested for something like a hundred and sixty million years, which means it was never glaciated and never dried out.',
    'The limestone here was the same Permian reef that makes Phang Nga Bay, lifted and eroded into towers that stand out of the canopy. The park holds elephant, tapir, gibbon, hornbill and clouded leopard, though the forest is thick enough that you hear far more than you see.',
    'It also holds Rafflesia kerrii, a parasitic flower up to eighty centimetres across with no leaves, stem or roots of its own, which blooms between December and March and smells of carrion to attract flies. The park has two halves: the river and forest around the headquarters, and Cheow Lan Lake an hour east.'
  ],
  see: [
    { n: 'The Sok river trail',
      d: 'From the headquarters, flat, along the river through proper rainforest, with swimming holes.' },
    { n: 'Rafflesia',
      d: 'Up to eighty centimetres across, parasitic, flowering December to March, on the Bang Hua Raet trail.' },
    { n: 'Night safari',
      d: 'Guided, on the park roads and trails, for civet, slow loris and whatever else is moving.' },
    { n: 'Gibbons at dawn',
      d: 'Heard rather than seen, from about five thirty, and the signature sound of the place.' },
    { n: 'Cheow Lan Lake',
      d: 'An hour east, with floating raft houses, and the other half of the park.' },
    { n: 'Tubing on the river',
      d: 'From the village, cheap, and the way most visitors spend an afternoon.' }
  ],
  when: 'December to April is driest. The leeches and the mud are worse in the rains, and so is the forest at its best.',
  stay: 'Two nights at the park, plus one on the lake.',
  move: 'Two hours from Surat Thani, two and a half from Khao Lak, three from Krabi.',
  eat: 'Guesthouse kitchens in the village at Khlong Sok, all small and all decent.'
},

'KRB-cheow-lan': {
  intro: [
    'Cheow Lan Lake is a reservoir inside Khao Sok, made in 1987 when the Ratchaprapha dam flooded a valley of limestone towers. The result is a hundred and sixty-five square kilometres of flat green water with several hundred karst peaks standing out of it, the drowned ones rising straight from the surface because they were cliffs before.',
    'You stay in floating raft houses, moored in coves, which are wooden or bamboo rooms on pontoons with the lake underneath your floor. The simple ones have no electricity after about ten at night, no walls to speak of, and a ladder off the deck into the water. This is the point of them.',
    'The flooding drowned a lot of forest and the stumps are still visible in the shallows, which is a reminder of what this cost. Wildlife has adapted: there are gibbon, hornbill and macaque around the shores, and dusky langur that come down to the water. Elephants swim between islands and are occasionally seen doing it.'
  ],
  see: [
    { n: 'The raft houses',
      d: 'Floating rooms moored in coves, with a ladder into the lake and no electricity at night.' },
    { n: 'The karst from the water',
      d: 'Several hundred towers rising straight out of a flat green surface, best at dawn.' },
    { n: 'Nam Talu cave',
      d: 'A river cave on the far shore, waded through for five hundred metres. Closed in the rains, for good reason.' },
    { n: 'Dawn safari',
      d: 'By longtail at six, when the mist is on the water and the gibbons are calling.' },
    { n: 'Swimming off the deck',
      d: 'Warm, deep, green, with cliffs on all sides and nobody else there.' },
    { n: 'Coral Cave',
      d: 'Closer in, dry, with formations, and reachable on a day trip.' }
  ],
  when: 'December to April. Nam Talu is closed in the wet months after fatalities there.',
  stay: 'Two nights on a raft house.',
  move: 'An hour from Khao Sok village to Ratchaprapha pier, then forty minutes by longtail.',
  eat: 'Cooked on the raft house. Three meals, Thai, included and good.'
},

'KRB-maya-bay': {
  intro: [
    'Maya Bay is a cove on the west side of Phi Phi Leh, enclosed on three sides by cliffs over a hundred metres high, with a strip of white sand at the back. It was quiet until The Beach was filmed here in 1999, after which it received something like five thousand visitors a day and the coral in the bay died almost completely.',
    'The park closed it in June 2018. It reopened in January 2022 under rules that have held: a cap on daily visitors, a time limit, no boats in the bay at all (you land at Loh Samah on the other side and walk through), no swimming at first and now swimming only in a marked area, and a closure every August to October.',
    'The recovery has been real. Coral has been replanted, blacktip reef sharks have come back in numbers and now pup in the shallows, and the bay is noticeably different from the photographs taken in 2017. It is still extremely busy at the permitted hours, and the first boat of the day is the only way to see it close to empty.'
  ],
  see: [
    { n: 'The bay itself',
      d: 'Cliffs on three sides over a hundred metres high, with white sand at the back.' },
    { n: 'The blacktip sharks',
      d: 'Back in numbers since the closure, pupping in the shallows, and visible from the sand.' },
    { n: 'The first boat',
      d: 'Leaves Phi Phi around six. The difference between forty people and four hundred.' },
    { n: 'Loh Samah',
      d: 'The bay on the other side where boats now moor, with a short walk through to Maya.' },
    { n: 'Pileh lagoon',
      d: 'Round the corner, enclosed by cliffs, with no beach at all and water the colour of antifreeze.' },
    { n: 'The rules',
      d: 'Visitor caps, time limits, a marked swimming area and an annual closure. They are enforced.' }
  ],
  when: 'November to April. Closed every year from August to October.',
  stay: 'An hour, which is roughly what you are allowed.',
  move: 'Longtail or speedboat from Phi Phi Don in twenty minutes, or day trips from Phuket and Krabi.',
  eat: 'Nothing on the island. Bring water.'
},

'KRB-ko-lanta': {
  intro: [
    'Ko Lanta is a long thin island south of Krabi with nine beaches down its west coast, a single road the length of it, and a character that has more in common with the Thailand of twenty years ago than with Phi Phi an hour north. It is thirty kilometres from end to end and gets quieter the further south you go.',
    'The north, around Klong Dao and Long Beach, is where most of the development is: resorts, restaurants, dive shops. South of Klong Nin the beaches get smaller and emptier, and the bottom of the island is inside Mu Ko Lanta National Park, with a lighthouse on the cape and a trail through forest to it.',
    'The island’s older population are Urak Lawoi, a sea-nomadic people related to the Moken, and their village on the southeast coast is the oldest settlement here. Lanta Old Town, on the east coast, is a row of wooden stilt houses over the water that was the island’s port before the ferries moved north.'
  ],
  see: [
    { n: 'The southern beaches',
      d: 'Klong Nin, Kantiang and Bakantiang: progressively smaller, emptier and better.' },
    { n: 'Mu Ko Lanta National Park',
      d: 'The southern cape, with a lighthouse, a forest trail and macaques that steal things.' },
    { n: 'Lanta Old Town',
      d: 'Wooden stilt houses over the water on the east coast, with the Urak Lawoi village beyond.' },
    { n: 'Diving at Hin Daeng and Hin Muang',
      d: 'Two hours out, deep, with manta rays and the occasional whale shark. Serious diving.' },
    { n: 'The four islands and Ko Rok',
      d: 'Day boats south to Ko Rok and Ko Haa for the best snorkelling in reach.' },
    { n: 'Khao Mai Kaew caves',
      d: 'Inland, with a guide, involving crawling and a swim in a cave pool.' }
  ],
  when: 'November to April. Much of the island closes from May to October.',
  stay: 'Four or five nights.',
  move: 'Ferry or minivan with car ferries from Krabi, about two hours either way.',
  eat: 'Seafood on the beaches, roti stands in Saladan, and Thai Muslim food in the villages.'
},

'KRB-ko-hong': {
  intro: [
    'Ko Hong is a limestone island northwest of Krabi with a lagoon inside it, which is what the name refers to: hong means room, and the room is a near-circular basin of green water enclosed by cliffs with one narrow entrance at sea level.',
    'The entrance is navigable by kayak and by small longtail depending on the tide, and inside the sound drops away completely. The water is shallow and the colour of jade, the walls go up forty or fifty metres, and there is a fringe of mangrove around the edge. It is the most accessible hong in the Krabi area and consequently the busiest.',
    'The island also has a beach on its east side with a park station, toilets and a landing fee, and the snorkelling off it is reasonable. Ko Lao Lading and Ko Pakbia nearby are smaller and included on the same tours; Ko Lao Lading has a sandbar at low tide and a cliff overhang that everybody photographs.'
  ],
  see: [
    { n: 'The lagoon',
      d: 'A circular basin of jade water inside the island, entered by kayak through a sea-level gap.' },
    { n: 'The beach',
      d: 'On the east side, white sand with a park station behind it, and a landing fee.' },
    { n: 'Ko Lao Lading',
      d: 'Nearby, with a sandbar at low tide and an overhanging cliff on the beach.' },
    { n: 'The snorkelling',
      d: 'Off the east beach, modest coral and plenty of fish, swimmable from the sand.' },
    { n: 'Going early',
      d: 'Tours arrive from nine thirty. Before that the lagoon is silent.' },
    { n: 'The tide',
      d: 'Decides whether the lagoon entrance is passable. Any decent operator plans around it.' }
  ],
  when: 'November to April. Early morning for the lagoon.',
  stay: 'Half a day.',
  move: 'Forty minutes by longtail from Ao Nam Mao or Ao Nang.',
  eat: 'Lunch on the boat. There is nothing on the island.'
},

'KRB-emerald-pool': {
  intro: [
    'Sa Morakot, the Emerald Pool, is a spring-fed pool in the Khao Pra Bang Khram wildlife sanctuary, inland from Krabi, at the bottom of a limestone catchment. The water comes out of the ground at a constant temperature in the high twenties, carries a lot of dissolved limestone, and is that particular opaque blue-green that mineral water goes.',
    'A boardwalk and path run about eight hundred metres from the car park through lowland rainforest to the pool, and then a further climb of a few hundred metres to the Blue Pool, which is a vent rather than a swimming hole: deep, intensely blue, and closed to swimmers because people have gone in and not come out of the sinkhole.',
    'The forest is the real interest. This sanctuary is one of the very few places where Gurney’s pitta survives, a bird that was thought extinct for thirty years until a population was found here in 1986, and the lowland forest it needs has almost entirely gone from the peninsula.'
  ],
  see: [
    { n: 'The Emerald Pool',
      d: 'Spring-fed, warm, opaque blue-green from dissolved limestone, and swimmable.' },
    { n: 'The Blue Pool',
      d: 'A few hundred metres further up: a deep vent, intensely blue, and closed to swimming for good reason.' },
    { n: 'The forest walk',
      d: 'Eight hundred metres of lowland rainforest on boardwalk, which barely exists anywhere else here.' },
    { n: 'Gurney’s pitta',
      d: 'Rediscovered in this sanctuary in 1986 after thirty years presumed extinct. Very rarely seen.' },
    { n: 'Going at opening',
      d: 'Eight thirty. By eleven the pool holds a hundred people and the colour is churned out of it.' },
    { n: 'Khlong Thom hot springs',
      d: 'Fifteen minutes away: hot water running over rock into stepped stone basins.' }
  ],
  when: 'November to April. Open eight thirty to five, and worth being there at opening.',
  stay: 'Two hours, three with the hot springs.',
  move: 'An hour southeast of Krabi town by road. Usually combined with the hot springs and Tiger Cave.',
  eat: 'Stalls at the car park.'
},

'KRB-four-islands': {
  intro: [
    'The four islands tour is the standard day trip out of Ao Nang, and it goes to Phra Nang Cave beach, Ko Tup, Ko Mor and Ko Poda. All four are within half an hour of the beach and the whole thing is a longtail or speedboat circuit with snorkelling stops.',
    'The reason it is worth doing is Ko Tup. At low tide a sandbar surfaces connecting Tup to Ko Mor, two or three hundred metres of white sand with sea on both sides that you can walk across; two hours later it is gone. The timing is published in the tide tables and good operators schedule the day around it.',
    'Ko Poda is the largest of the four, with a beach on its north side and Chicken Island offshore, named for a rock formation that does genuinely look like a chicken’s head and neck. The snorkelling throughout is fair rather than good, and the water colour is the main event.'
  ],
  see: [
    { n: 'The Tup sandbar',
      d: 'Surfacing at low tide to connect two islands, walkable for two hours, then gone.' },
    { n: 'Ko Poda',
      d: 'The biggest of the four, with a long north-facing beach and karst offshore.' },
    { n: 'Chicken Island',
      d: 'A rock formation off Poda that looks exactly like what it is named for.' },
    { n: 'Phra Nang Cave beach',
      d: 'On the Railay peninsula, the best beach of the four, with the phallus shrine at the back.' },
    { n: 'Longtail rather than speedboat',
      d: 'Slower, open, much quieter, and about half the price.' },
    { n: 'The tide',
      d: 'Decides whether you see the sandbar. Book the day that suits it, not the day that suits you.' }
  ],
  when: 'November to April. Pick the date from the tide table.',
  stay: 'A full day.',
  move: 'Longtails from Ao Nang beach, booked on the sand or through any agent.',
  eat: 'Lunch on a beach, usually included, usually fried rice.'
},

'KRB-tiger-cave': {
  intro: [
    'Wat Tham Suea, the Tiger Cave Temple, is a forest monastery in a limestone bowl about ten kilometres from Krabi town. The name comes from a tiger-paw-shaped formation in the cave at its base, where a monk meditated in the 1970s and around which the monastery grew.',
    'Most of the complex sits at ground level in a ring of cliffs, with a cave shrine, a circuit of forest paths through enormous fig trees, and monks’ kutis up against the rock. A separate path runs round the back through the forest to a valley of caves that very few visitors find.',
    'The famous part is the staircase: one thousand two hundred and sixty steps up the limestone peak to a golden Buddha and a chedi at six hundred metres, with the whole of Krabi province, the karst plain and the sea from the top. The steps are tall, uneven and exposed, it takes most people an hour, and doing it in the middle of the day is genuinely dangerous in this heat.'
  ],
  see: [
    { n: 'The staircase',
      d: '1,260 tall uneven steps to the summit, taking about an hour. Do it before eight in the morning.' },
    { n: 'The summit view',
      d: 'The karst plain, Krabi town, the river mouth and the Andaman, from six hundred metres.' },
    { n: 'The forest circuit',
      d: 'At ground level, through enormous figs with buttress roots, past monks’ huts against the cliff.' },
    { n: 'The cave shrine',
      d: 'At the base, with the tiger-paw formation the monastery is named for.' },
    { n: 'The macaques',
      d: 'On the steps, numerous, and genuinely willing to take a water bottle out of your hand.' },
    { n: 'The valley caves',
      d: 'Round the back on the forest path, rarely visited, and the quietest part of the complex.' }
  ],
  when: 'Climb before eight or after four. November to April.',
  stay: 'Three hours with the climb.',
  move: 'Ten kilometres northeast of Krabi town. Songthaew or rented transport.',
  eat: 'Stalls at the entrance, and water you should buy before going up.'
},

'KRB-ao-nang': {
  intro: [
    'Ao Nang is the resort strip on the Krabi mainland, and it functions as the gateway rather than the destination: every longtail to Railay, every four islands tour and most boats to Phi Phi leave from its beach or from Nopparat Thara next door.',
    'The beach itself is middling. It is a decent curve of sand with karst offshore, but it is also where the boats are, so the water is busy and the sand is narrow at high tide. Nopparat Thara, five minutes west, is longer, quieter and inside a national park, with casuarinas behind it and far fewer boats.',
    'What Ao Nang has is convenience: a hundred restaurants, every tour agency, dive shops, pharmacies, an ATM every fifty metres, and transport to everywhere on the Andaman coast. Plenty of people base here for a week and spend each day somewhere else, which is a perfectly sensible way to use it.'
  ],
  see: [
    { n: 'The longtail pier',
      d: 'Boats to Railay every few minutes, and the four islands tour off the sand.' },
    { n: 'Nopparat Thara',
      d: 'Five minutes west, longer and quieter, inside the national park, with a sandbar island offshore.' },
    { n: 'Pai Plong',
      d: 'A small private-ish bay over the eastern headland, reached by a cliff walkway, with almost nobody on it.' },
    { n: 'Sunset from the beach',
      d: 'West-facing with karst in the frame, which is the best thing Ao Nang does for free.' },
    { n: 'The dive shops',
      d: 'Day boats to Phi Phi’s sites and to the King Cruiser wreck, and the cheapest certification on this coast.' },
    { n: 'Using it as a base',
      d: 'Everything on the Andaman coast is a day trip from here, which is the real argument for staying.' }
  ],
  when: 'November to April.',
  stay: 'Three or four nights as a base.',
  move: 'Thirty minutes from Krabi airport. Songthaews to Krabi town, longtails everywhere else.',
  eat: 'A great deal of average tourist food, and good Thai places on Soi Sunset and the back roads.'
},

'KRB-khlong-root': {
  intro: [
    'Khlong Root is a freshwater lagoon in the mangroves north of Ao Nang, fed by springs at the bottom of a limestone cliff. The water is cold, extremely clear and faintly blue, and it sits in a basin surrounded by forest with the cliff on one side, which makes it look rather like a flooded cave with the roof taken off.',
    'You get there by kayak up a mangrove channel, about twenty minutes from the launch point, and the channel itself is as good as the destination: narrow, green, with prop roots arching over and kingfishers going past. Longtails also run to it, which is faster and considerably less pleasant.',
    'The lagoon is swimmable and the cold is a shock after the sea. There are fish in it, you can see the bottom at five metres, and local families come at weekends. It is also on the standard Krabi tour circuit, so between ten and two there will be a lot of people in the water and the clarity goes.'
  ],
  see: [
    { n: 'The lagoon',
      d: 'Cold spring water, clear to the bottom, under a limestone cliff in the middle of mangrove forest.' },
    { n: 'The paddle in',
      d: 'Twenty minutes up a narrow mangrove channel under arching roots, which is half the point.' },
    { n: 'Swimming',
      d: 'Cold enough to be startling after the sea, and the water is fresh rather than salt.' },
    { n: 'The spring vents',
      d: 'At the base of the cliff, where the cold water comes up, visible from the surface.' },
    { n: 'Early or late',
      d: 'The circuit tours run from ten to two. Outside that the clarity is a different thing.' },
    { n: 'Tha Pom Khlong Song Nam',
      d: 'Nearby, with a boardwalk where fresh and salt water meet visibly in the same channel.' }
  ],
  when: 'November to April. Before ten or after three.',
  stay: 'Two hours.',
  move: 'Twenty-five kilometres north of Ao Nang near Ao Thalane. Kayak hire at the launch point.',
  eat: 'A couple of stalls at the launch.'
},

'KRB-ko-jum': {
  intro: [
    'Ko Jum is between Krabi and Ko Lanta, and almost nobody goes. It is about twelve kilometres long with a hill at the north end, three villages, a road that is partly dirt, and perhaps a dozen sets of bungalows along the west-coast beaches.',
    'The island’s own name is a matter of some local disagreement: the northern part around the hill is Ko Pu and the southern part Ko Jum, and which name applies to the whole thing depends on who you ask. The population is mostly Muslim fishing families plus a community of Urak Lawoi sea nomads in the south.',
    'There is nothing to do here, which is advertised rather than apologised for. The beaches are long and brown-gold rather than white, the swimming is good at high tide and a long walk out at low, and the bungalows mostly close from May to October. People come for a week with books and come back the following year.'
  ],
  see: [
    { n: 'Long Beach',
      d: 'Three kilometres on the west coast, with a handful of bungalows and nobody else on it.' },
    { n: 'Ko Pu hill',
      d: 'Four hundred and twenty metres at the north end, a hot two-hour climb, with the whole coast from the top.' },
    { n: 'The villages',
      d: 'Ban Ko Jum in the south and Ban Ting Rai in the middle, both working and neither organised for visitors.' },
    { n: 'The tide',
      d: 'Goes out a long way. High water for swimming, low water for walking to the sandbars.' },
    { n: 'Sunset',
      d: 'West-facing, with Phi Phi on the horizon on a clear evening.' },
    { n: 'How little there is',
      d: 'No ATM for most of the island, no nightlife, and a dirt road. The entire argument for coming.' }
  ],
  when: 'November to April. Most of the island closes from May to October.',
  stay: 'Four nights or a week.',
  move: 'Ferries from Krabi stop offshore and longtails come out to meet them, which is part of the fun.',
  eat: 'Bungalow kitchens and village shops. Bring cash.'
},

'KRB-krabi-town': {
  intro: [
    'Krabi town is the provincial capital, on the Krabi river a few kilometres from the sea, and it is the part of the province where people live and work rather than visit. Most travellers pass through it on the way to a boat and the airport, which is a reasonable use of it and misses a pleasant small riverside town.',
    'The setting is good: two karst peaks rise out of the mangrove across the water, and the river walk along Khong Kha Road faces them. There is a night market on the waterfront that is largely domestic, a bigger weekend market near the stadium, and the famous traffic lights held up by sculpted bronze hominids, which refer to the prehistoric remains found in the province.',
    'Wat Kaew Korawaram sits on a rise in the middle of town, white, modern and worth ten minutes. The real reason to stay a night is price and food: rooms cost a third of what the beaches charge and the eating is Thai rather than approximate.'
  ],
  see: [
    { n: 'The night market',
      d: 'On the waterfront at Khong Kha, mostly local, with southern Thai curries and grilled fish.' },
    { n: 'The river walk',
      d: 'Along Khong Kha Road, facing the two karst peaks across the mangrove, best at dusk.' },
    { n: 'Wat Kaew Korawaram',
      d: 'White and modern on a rise in the centre, with steps up and a view over the town.' },
    { n: 'The hominid traffic lights',
      d: 'Bronze early humans holding up the lights at the main junctions, referring to local fossil finds.' },
    { n: 'Khao Khanab Nam',
      d: 'The two peaks themselves, reached by longtail in fifteen minutes, with caves and a mangrove boardwalk.' },
    { n: 'The weekend market',
      d: 'Near the stadium, Friday to Sunday, much bigger than the night market and entirely domestic.' }
  ],
  when: 'November to April, though the town works year round.',
  stay: 'One night.',
  move: 'Twenty minutes from Krabi airport. Ferries to Phi Phi and Lanta, songthaews to Ao Nang.',
  eat: 'The night market, and the curry shops on Maharaj Road at lunchtime.'
},

'ISN-phanom-rung': {
  intro: [
    'Prasat Phanom Rung stands on the rim of an extinct volcano in Buriram province, three hundred and eighty metres above the plain, and it is the finest Khmer temple in Thailand. It was built between the tenth and thirteenth centuries, mostly under Suryavarman II, the king who began Angkor Wat, and dedicated to Shiva.',
    'The approach is the point. A processional way a hundred and sixty metres long runs between sandstone posts, crosses a naga bridge, climbs a stairway in five flights and crosses a second bridge before reaching the sanctuary, so that the whole ascent is an argument about moving from the human world to the divine one. The alignment is east-west.',
    'Four times a year the sun rises or sets directly through all fifteen doorways of the temple in a line. The sunrise alignments fall in early April and early September, the sunsets in early March and early October, and the dates are published each year; several thousand people come for the April one, which coincides with the temple festival.'
  ],
  see: [
    { n: 'The processional way',
      d: 'A hundred and sixty metres of sandstone posts, naga bridges and stairways up to the sanctuary.' },
    { n: 'The Shiva Nataraja lintel',
      d: 'Over the east door: Shiva dancing the destruction of the world, and the best carving in Thailand.' },
    { n: 'The reclining Vishnu lintel',
      d: 'Stolen in the 1960s, found in the Art Institute of Chicago, and returned in 1988 after a campaign.' },
    { n: 'The solar alignment',
      d: 'The sun through all fifteen doorways, four times a year, in early March, April, September and October.' },
    { n: 'The volcanic setting',
      d: 'On the rim of an extinct cone, with the Buriram plain spread out three hundred metres below.' },
    { n: 'Prasat Muang Tam',
      d: 'Eight kilometres down the hill, earlier, smaller, with five ponds and naga balustrades. Go to both.' }
  ],
  when: 'November to February. Check the alignment dates if you want the sun through the doors.',
  stay: 'Three hours with Muang Tam.',
  move: 'An hour from Buriram town, four from Bangkok via Nakhon Ratchasima. Rented transport is simplest.',
  eat: 'Stalls at the foot of the hill, and better in Nang Rong town.'
},

'ISN-khao-yai': {
  intro: [
    'Khao Yai was Thailand’s first national park, declared in 1962, and it covers about two thousand one hundred and sixty square kilometres of the Phanom Dong Rak range two and a half hours northeast of Bangkok. It is part of a forest complex that UNESCO listed in 2005 and it holds roughly three hundred elephants.',
    'Most of it is evergreen forest between four hundred and fourteen hundred metres, cut by grassland clearings where animals come out, which is why wildlife watching here actually works. There are gibbon, macaque, gaur, sambar, barking deer and hornbill, around twenty tigers that nobody sees, and elephants that use the roads at dusk and have right of way in every sense.',
    'The famous waterfall is Haew Narok, one hundred and fifty metres in three tiers, where several elephants died in 2019 after one slipped and the herd went in after it. Haew Suwat, smaller, is the one Leonardo DiCaprio jumped off in The Beach, which the park has never let anyone forget.'
  ],
  see: [
    { n: 'Elephants on the road',
      d: 'At dusk and after dark, frequently, and they have right of way. Stay in the vehicle.' },
    { n: 'Haew Narok',
      d: 'A hundred and fifty metres in three tiers, reached by a kilometre of steps, and the park’s big fall.' },
    { n: 'Nong Phak Chi tower',
      d: 'A hide over a salt lick and grassland, best at dawn, for gaur, deer and elephant.' },
    { n: 'Gibbons at dawn',
      d: 'White-handed and pileated, calling from about five thirty, and often visible on the forest trails.' },
    { n: 'The bat cave at Khao Luk Chang',
      d: 'Several hundred thousand wrinkle-lipped bats leaving at dusk in a single column.' },
    { n: 'Night safari',
      d: 'Run by the park on open trucks with spotlights, which is how most people see civet and porcupine.' }
  ],
  when: 'November to February for comfort, the rains for waterfalls and leeches. Weekdays for quiet.',
  stay: 'Two nights.',
  move: 'Two and a half hours from Bangkok. Rented transport inside the park is close to essential.',
  eat: 'Park canteens, and a surprising cluster of vineyards and good restaurants outside the north gate.'
},

'ISN-phimai': {
  intro: [
    'Prasat Hin Phimai sits in the middle of a small town in Nakhon Ratchasima province and it is the largest Khmer complex in Thailand. It was built in the late eleventh and early twelfth centuries, and unlike almost every other Khmer temple it faces southeast, towards Angkor, with which it was connected by a royal road.',
    'It is also Buddhist rather than Hindu, specifically Mahayana, which was the court religion under Jayavarman VII, and the carving reflects that: the lintels show Buddhist subjects where a temple of the same date in Cambodia would show Shiva or Vishnu. The main prang is twenty-eight metres of white sandstone and the restoration, done with French assistance over decades, is unusually good.',
    'The town around it is small and quiet and the ruin sits in it rather than apart from it, which is part of the pleasure. Four kilometres out is Sai Ngam, a single banyan tree that has spread by rooting its own branches until it covers something like two acres and is reckoned among the largest banyans anywhere.'
  ],
  see: [
    { n: 'The main prang',
      d: 'Twenty-eight metres of white sandstone, restored carefully, and facing southeast towards Angkor.' },
    { n: 'The lintels',
      d: 'Buddhist subjects where a Khmer temple of this date would normally be Hindu, which is the point of Phimai.' },
    { n: 'The naga bridge',
      d: 'At the southern entrance, with multi-headed serpent balustrades, and the original processional approach.' },
    { n: 'Phimai National Museum',
      d: 'Ten minutes away, holding the best sculpture from the site and from across the Khorat plateau.' },
    { n: 'Sai Ngam',
      d: 'Four kilometres out: one banyan that has rooted its own branches over about two acres.' },
    { n: 'The town',
      d: 'Small, quiet, with the ruin in the middle of it and a night market by the river.' }
  ],
  when: 'November to February. Early morning for light on the sandstone.',
  stay: 'Half a day.',
  move: 'An hour northeast of Nakhon Ratchasima by bus, four hours from Bangkok.',
  eat: 'Phimai is known for its noodles. The shops near the ruin do them properly.'
},

'ISN-phu-kradueng': {
  intro: [
    'Phu Kradueng is a sandstone mesa in Loei province that rises about a thousand metres above the surrounding plain, flat on top, with sixty square kilometres of pine savanna and meadow at thirteen hundred metres. There is no road up. You walk, five and a half kilometres and a lot of it steep, which takes three to five hours.',
    'Porters carry bags up on bamboo poles for a fee by the kilogram, which many people use and which is a hard living. At the top there is a campsite, a cluster of park bungalows, and about fifty kilometres of flat trails between them and the cliff edges.',
    'The attraction is that the plateau is a different climate and almost a different country: pine forest, open grassland, maple that turns red in December, and temperatures that drop to near freezing on winter nights. The park closes entirely from June to September for the rains, and in the cool season the campsite is full and must be booked.'
  ],
  see: [
    { n: 'The climb',
      d: 'Five and a half kilometres, three to five hours, steep in the last section, with porters available.' },
    { n: 'Pha Nok Aen',
      d: 'The eastern cliff, for sunrise over the plain from thirteen hundred metres. A thirty-minute walk from camp.' },
    { n: 'Pha Lom Sak',
      d: 'The southwestern cliff at sunset, with a flat rock shelf jutting out over the drop.' },
    { n: 'The pine savanna',
      d: 'Open grassland and pine on top, which looks nothing like the rest of Thailand.' },
    { n: 'The maples',
      d: 'Turning red along the stream valleys in December, which Thai visitors come specifically for.' },
    { n: 'The waterfalls',
      d: 'Several on the plateau streams, reached on the flat trails, with Wang Kwang the closest.' }
  ],
  when: 'October to May. Closed June to September. December and January are cold at night.',
  stay: 'Two nights on the plateau. Book the camp ahead in the cool season.',
  move: 'An hour from Loei town to the trailhead at Ban Si Than, then walk.',
  eat: 'Canteens at the top, surprisingly good, run up by the same porters.'
},

'ISN-nong-khai': {
  intro: [
    'Nong Khai sits on the Mekong facing Laos, with the First Thai-Lao Friendship Bridge just west of town, and it is the most agreeable of the river towns. The promenade along the water is a kilometre of trees, benches and food stalls, with Vientiane’s outskirts visible on the far bank.',
    'The town’s odd distinction is Sala Keoku, a sculpture park south of the centre filled with enormous concrete figures from Hindu and Buddhist cosmology built from 1978 by Bunleua Sulilat, a mystic who had already built a similar one across the river in Laos and fled when the communists took over.',
    'Also offshore, in the river itself, is Phra That Klang Nam, a Lan Xang-era chedi that collapsed into the Mekong in 1847 when the bank gave way and now leans out of the water at low season, visible from about March to May and under the river the rest of the year.'
  ],
  see: [
    { n: 'The river promenade',
      d: 'A kilometre along the Mekong with Laos opposite, best at sunset with the food stalls going.' },
    { n: 'Sala Keoku',
      d: 'A sculpture park of enormous concrete deities built from 1978 by a self-taught mystic.' },
    { n: 'Wat Pho Chai',
      d: 'In town, holding the Luang Pho Phra Sai image brought from Vientiane, and the province’s most revered.' },
    { n: 'Tha Sadet market',
      d: 'On the riverfront, trading Lao and Chinese goods, and the town’s commercial heart.' },
    { n: 'Phra That Klang Nam',
      d: 'A chedi that fell into the Mekong in 1847, leaning out of the water from March to May.' },
    { n: 'The Friendship Bridge',
      d: 'West of town, the first road bridge over the lower Mekong, opened in 1994, and the crossing to Vientiane.' }
  ],
  when: 'November to February. March to May for the sunken chedi and serious heat.',
  stay: 'Two nights.',
  move: 'Overnight train from Bangkok, eleven hours, terminating here. Buses from across Isan.',
  eat: 'The riverfront stalls, and Vietnamese food, which this town does better than anywhere in Thailand.'
},

'ISN-ban-chiang': {
  intro: [
    'Ban Chiang is a village in Udon Thani province where, in 1966, an American student tripped on a tree root and found pottery sticking out of the path. What followed was one of the most important excavations in Southeast Asia and a UNESCO listing in 1992.',
    'The site holds a continuous sequence of occupation from roughly 1500 BC to around 200 AD, with a distinctive red-on-buff painted pottery, bronze from early in the sequence, and iron later. It demonstrated that this part of the world had its own metallurgical development on its own timetable rather than receiving everything from China, which overturned the prevailing view.',
    'The museum in the village is excellent and better than its remoteness suggests, and behind Wat Pho Si Nai an open pit has been left exactly as excavated, with skeletons and grave goods in situ under a roof. Ban Chiang pottery is also the single most forged antiquity in Thailand, and most of what is sold as it is not.'
  ],
  see: [
    { n: 'The open excavation',
      d: 'Behind Wat Pho Si Nai: burials left in place under a roof, with pots arranged as they were found.' },
    { n: 'The museum',
      d: 'Well-made and thorough, on the pottery, the bronze sequence and what the site changed.' },
    { n: 'The red-on-buff pottery',
      d: 'Spiral and whorl designs painted on buff clay, which is the signature of the culture.' },
    { n: 'The bronze',
      d: 'Early in the sequence, locally alloyed, and the evidence that upset the diffusion theory.' },
    { n: 'The village',
      d: 'Still a working village on top of the site, with potters making reproductions openly sold as such.' },
    { n: 'Udon Thani',
      d: 'Fifty kilometres west, the regional city, with the Red Lotus Sea an hour beyond it.' }
  ],
  when: 'Any time. The museum is closed on some public holidays.',
  stay: 'Three hours.',
  move: 'Fifty kilometres east of Udon Thani. Songthaew from the city or rented transport.',
  eat: 'Small places in the village, and better in Udon Thani.'
},

'ISN-chiang-khan': {
  intro: [
    'Chiang Khan is a Mekong town in Loei province with a street of old wooden shophouses along the river, two storeys, teak, with shutters and verandas, built in the early twentieth century when this was a trading post for the Lao bank.',
    'It was unremarkable and nearly derelict until Thai domestic tourism discovered it around 2010, and the whole of Chai Khong Road is now cafes, guesthouses and shops selling cotton. The restoration has been done with some care, and the result is genuinely attractive and very much a weekend destination, which means crowded on Saturdays and almost empty on Tuesdays.',
    'The morning alms round is the thing to be up for: monks come down the wooden street at about six and people kneel at their doors with sticky rice, and because the street is narrow and wooden it looks like nothing else in Thailand. Phu Thok, the hill east of town, gives a sea of cloud over the Mekong in the cool season.'
  ],
  see: [
    { n: 'Chai Khong Road',
      d: 'A kilometre of two-storey teak shophouses along the Mekong, restored and lived in.' },
    { n: 'The morning alms round',
      d: 'Monks down the wooden street at about six, with people kneeling at their doors. The best hour here.' },
    { n: 'Phu Thok',
      d: 'East of town, reached by songthaew up a steep track before dawn, for cloud over the river.' },
    { n: 'Kaeng Khut Khu',
      d: 'Rapids five kilometres downstream, with riverside restaurants on platforms over the water.' },
    { n: 'Wat Si Khun Mueang',
      d: 'In town, with Lao-style murals on the exterior wall of the ordination hall.' },
    { n: 'Midweek',
      d: 'Saturday is extremely busy and Tuesday is nearly empty. The difference is substantial.' }
  ],
  when: 'November to February for cloud seas and cool mornings. Midweek.',
  stay: 'Two nights.',
  move: 'Two hours from Loei town, ten hours from Bangkok by overnight bus.',
  eat: 'Breakfast of kai krata, eggs in a pan, which the town is known for, plus Lao-Isan food.'
},

'ISN-pha-taem': {
  intro: [
    'Pha Taem is a sandstone escarpment in Ubon Ratchathani province that drops a couple of hundred metres to the Mekong, with Laos on the far bank. A path runs along the base of the cliff for about a kilometre and a half, under an overhang, past panels of prehistoric rock art.',
    'The paintings are between three and four thousand years old and there are over three hundred figures: hands in outline, fish, turtles, elephants, cattle and human figures, in red ochre. Among the fish is a giant catfish, the pla buek, which still lives in the Mekong and is one of the largest freshwater fish in the world, and the paintings make clear that people were catching it then too.',
    'The park also holds Sao Chaliang, a group of mushroom-shaped rock pillars eroded by wind and water, and a plateau that flowers in the rainy season with a dense carpet of small wild flowers. The eastern edge here is the first point in Thailand to see the sunrise.'
  ],
  see: [
    { n: 'The rock art',
      d: 'Over three hundred ochre figures along a kilometre and a half of cliff base, three to four thousand years old.' },
    { n: 'The giant catfish panel',
      d: 'A pla buek painted among the fish, a species that still lives in the river below.' },
    { n: 'The cliff path',
      d: 'Under the overhang the whole way, with the Mekong and Laos two hundred metres below.' },
    { n: 'Sao Chaliang',
      d: 'Mushroom-shaped pillars eroded out of the sandstone, a short drive inside the park.' },
    { n: 'The wildflower plateau',
      d: 'Carpeted in small flowers from about September to November after the rains.' },
    { n: 'Sunrise',
      d: 'The easternmost point in Thailand, which means the first light in the country.' }
  ],
  when: 'November to February for the cliff, September to November for the flowers.',
  stay: 'Half a day.',
  move: 'Ninety minutes east of Ubon Ratchathani via Khong Chiam. Rented transport.',
  eat: 'A park canteen, and better in Khong Chiam at the confluence.'
},

'ISN-red-lotus-sea': {
  intro: [
    'Nong Han Kumphawapi is a shallow lake about forty kilometres south of Udon Thani, and from roughly December to February it is covered with pink water lilies to the horizon. They are Nymphaea pubescens rather than true lotus, which does not stop anyone calling it the Red Lotus Sea.',
    'The flowers open with the light and close again, so the window is from about six thirty to eleven in the morning and after that there is a lake with closed buds on it. Longtails take you out from the pier at Ban Diam and cut channels through the mat, which is the only way to be inside it.',
    'The lake is also a bird site, with open-billed storks, jacanas, egrets and whistling ducks working the edges of the lily beds, and a good guide will take you to the quieter arms where the birds are rather than straight down the photograph channel. Nobody planted any of it; the lilies arrived on their own in the 1980s.'
  ],
  see: [
    { n: 'The lilies at dawn',
      d: 'Open from six thirty to about eleven and closed after. Be on the water by seven.' },
    { n: 'The boat channels',
      d: 'Cut through the mat by the longtails, which is the only way to be surrounded by it.' },
    { n: 'The birds',
      d: 'Open-billed storks, bronze-winged jacanas, whistling ducks. Ask for the quiet arms, not the photo route.' },
    { n: 'The season',
      d: 'December to February, peaking in January. Outside that there is simply a lake.' },
    { n: 'Ban Diam pier',
      d: 'The main launch, with boats by the hour, and the prices posted.' },
    { n: 'Ban Chiang',
      d: 'An hour and a half northeast, which makes a sensible pairing for the same day.' }
  ],
  when: 'December to February, in the morning. There is nothing to see outside those months.',
  stay: 'Three hours, starting before dawn.',
  move: 'Forty kilometres south of Udon Thani. Rented transport, since you need to arrive at seven.',
  eat: 'Stalls at the pier doing breakfast noodles.'
},

'ISN-sala-keoku': {
  intro: [
    'Sala Keoku is a sculpture park outside Nong Khai containing something over two hundred concrete figures, many of them fifteen or twenty metres high, depicting Hindu and Buddhist cosmology in a style that belongs to nobody but its maker.',
    'That maker was Bunleua Sulilat, a Lao mystic who studied under a Vietnamese hermit in a cave and then spent his life building. He put up a first park, Buddha Park, outside Vientiane in the 1950s; when the Lao communists took power in 1975 he swam the Mekong and started again on this side, beginning in 1978 and working until his death in 1996.',
    'The figures include a seven-headed naga, a vast seated Buddha, and the Wheel of Life, which you enter through a mouth and walk through as a sequence of allegorical scenes from birth to death. His body is on display in the pavilion at the centre, under glass, which he arranged himself.'
  ],
  see: [
    { n: 'The seven-headed naga',
      d: 'The signature piece, enormous, with a seated Buddha under the hoods.' },
    { n: 'The Wheel of Life',
      d: 'Entered through a mouth and walked through as a sequence from birth to death.' },
    { n: 'The scale',
      d: 'Over two hundred figures, many fifteen or twenty metres high, built by hand in reinforced concrete.' },
    { n: 'Bunleua Sulilat himself',
      d: 'On display under glass in the central pavilion, as he instructed.' },
    { n: 'Buddha Park, Vientiane',
      d: 'His first park, across the river in Laos, built twenty years earlier. Visitable on the same trip.' },
    { n: 'Late afternoon',
      d: 'The concrete is unshaded and the light at four is much better than at noon.' }
  ],
  when: 'November to February. Late afternoon.',
  stay: 'Two hours.',
  move: 'Five kilometres southeast of Nong Khai. Tuk-tuk or rented transport.',
  eat: 'A small canteen at the gate, and the Nong Khai riverfront afterwards.'
},

'ISN-khon-kaen': {
  intro: [
    'Khon Kaen is the biggest city in the northeast after Nakhon Ratchasima, a university town with about a hundred and fifteen thousand people in the municipality and a great many more in the metropolitan area, and it is the place to understand modern Isan rather than its ruins.',
    'The university is the region’s largest and gives the city a student population, a decent live music scene and much better food than a provincial city of its size would otherwise have. The Khon Kaen National Museum holds Dvaravati-period sema stones from across the region, which are the carved boundary markers of early Buddhist sites and are specifically Isan.',
    'Phra Mahathat Kaen Nakhon, on Bueng Kaen Nakhon lake in the centre, is a nine-storey modern chedi with a museum of local life on the lower floors and a view over the lake from the top. The lake itself has a path right round it, about four kilometres, which the whole city walks in the evening.'
  ],
  see: [
    { n: 'Phra Mahathat Kaen Nakhon',
      d: 'A nine-storey chedi on the lake, with local-history displays inside and a view from the top floor.' },
    { n: 'Bueng Kaen Nakhon',
      d: 'The lake in the centre, with a four-kilometre path round it that the city uses every evening.' },
    { n: 'Khon Kaen National Museum',
      d: 'Dvaravati sema stones and Ban Chiang material, and the best regional museum in Isan.' },
    { n: 'The night market',
      d: 'On Na Soon Ratchakan, large, cheap, and the best place to eat Isan food properly.' },
    { n: 'The dinosaur museum',
      d: 'At Phu Wiang, two hours west, where Thailand’s first dinosaur fossils were found in 1976.' },
    { n: 'The silk villages',
      d: 'Chonnabot, an hour south, where mudmee ikat silk is still woven and dyed by hand.' }
  ],
  when: 'November to February. Songkran and the November silk fair are both substantial here.',
  stay: 'Two nights.',
  move: 'Flights and trains from Bangkok, and the regional hub for buses across Isan.',
  eat: 'Som tam, laab and grilled chicken at the night market, which is the regional holy trinity.'
},

'ISN-ubon': {
  intro: [
    'Ubon Ratchathani is the far eastern city of Isan, near where the Mun river meets the Mekong and close to both the Lao and Cambodian borders. It was founded in the late eighteenth century by Lao nobles moving west, and the architecture and the language still show it.',
    'The city is best known for Khao Phansa in July, the start of the Buddhist rains retreat, when it holds the Candle Festival: temples build enormous carved beeswax floats, some of them ten metres long with figures worked in relief, and parade them through the centre. It is one of the three or four biggest festivals in Thailand.',
    'Wat Thung Si Muang holds a teak scripture library standing on stilts in a pond, built in the 1820s to keep termites and fire away from the manuscripts, and it is one of the best pieces of wooden architecture in the country. The province also holds Pha Taem and the two-colour river at Khong Chiam, where the Mun meets the Mekong and the waters visibly differ.'
  ],
  see: [
    { n: 'The Candle Festival',
      d: 'Early to mid July: carved beeswax floats up to ten metres long paraded through the city.' },
    { n: 'Wat Thung Si Muang',
      d: 'A teak scripture library on stilts in a pond, from the 1820s, and exceptional woodwork.' },
    { n: 'Wat Phra That Nong Bua',
      d: 'A white chedi modelled on Bodhgaya, fifty-six metres, unusual in Thailand and very striking.' },
    { n: 'Khong Chiam',
      d: 'The two-colour river, where the brown Mun meets the blue-grey Mekong and the line is visible.' },
    { n: 'Pha Taem',
      d: 'Ninety minutes east: prehistoric rock art along a cliff above the Mekong.' },
    { n: 'Ubon National Museum',
      d: 'In the old provincial hall, on the Lao heritage of the city and the Mun valley.' }
  ],
  when: 'November to February, or early July for the Candle Festival.',
  stay: 'Two nights.',
  move: 'Flights and an overnight train from Bangkok. The regional base for the far east of Isan.',
  eat: 'Lao-Isan food, Vietnamese breakfasts, and grilled river fish at the Mun riverside.'
},

'ISN-surin-elephants': {
  intro: [
    'Surin province has the longest association with elephants of anywhere in Thailand. The Kuy people here were traditionally the catchers and handlers, going into the forests on the Cambodian border to take wild elephants and train them, a trade that ran for centuries and ended when the forests and the legal capture both did.',
    'What remains is a large resident population of domesticated elephants and their mahout families, concentrated at Ban Ta Klang, where the provincial Elephant Study Centre keeps several hundred animals and the village is built around them. Elephants walk the lanes, live in family compounds, and the relationship on display is closer and older than anything in a tourist camp.',
    'The Elephant Round-up, on the third weekend of November, fills the Surin stadium with over two hundred animals for a parade, a staged war re-enactment and a tug of war against a hundred soldiers. It is a spectacle and the welfare questions around all of this are real and worth thinking about before going.'
  ],
  see: [
    { n: 'Ban Ta Klang',
      d: 'The elephant village, fifty-eight kilometres north, where several hundred animals live with mahout families.' },
    { n: 'The Elephant Round-up',
      d: 'Third weekend of November, over two hundred elephants in the Surin stadium.' },
    { n: 'The Kuy history',
      d: 'Explained at the study centre: the catching and training tradition that ran for centuries.' },
    { n: 'The Khmer ruins',
      d: 'Prasat Sikhoraphum and others across the province, from the same period as Phanom Rung.' },
    { n: 'Surin silk',
      d: 'Woven across the province in patterns distinct from the rest of Isan, sold at the Saturday market.' },
    { n: 'Thinking about it first',
      d: 'Riding and performance are part of what happens here. Worth deciding your own position beforehand.' }
  ],
  when: 'November for the round-up. November to February otherwise.',
  stay: 'One or two nights.',
  move: 'Train or bus from Bangkok, seven to eight hours. Songthaews north to Ban Ta Klang.',
  eat: 'Isan food at the night market, and Khmer-influenced dishes in the south of the province.'
},

'ISN-prasat-sdok': {
  intro: [
    'Prasat Sikhoraphum is a small Khmer temple in Surin province, built in the early twelfth century, consisting of five brick and laterite prangs on a single platform surrounded by a moat and lotus ponds. It is the arrangement, a central tower with four at the corners, that makes it a quincunx, representing the five peaks of Mount Meru.',
    'The reason to come is one lintel. Over the eastern door of the central prang is a carving of Shiva Nataraja dancing, with Brahma, Vishnu, Ganesha and Uma around him, and the sandstone is in near-perfect condition because the doorway has been sheltered for nine hundred years. The flanking pilasters hold apsaras and dvarapalas of the same quality.',
    'The temple was later converted to Buddhist use, and the brick upper sections of the prangs were rebuilt in the sixteenth century in a Lao style quite unlike the original, which gives the whole thing an odd layered look. It is almost always empty, and it costs very little.'
  ],
  see: [
    { n: 'The Shiva Nataraja lintel',
      d: 'Over the east door, sheltered for nine hundred years, and among the finest Khmer carving in Thailand.' },
    { n: 'The apsaras',
      d: 'On the pilasters either side of the same door, in the same condition as the lintel.' },
    { n: 'The quincunx',
      d: 'Five prangs on one platform, standing for the five peaks of Meru, which is unusual at this scale.' },
    { n: 'The sixteenth-century rebuilding',
      d: 'Lao-style brick upper sections on Khmer bases, which is visible at a glance and rather strange.' },
    { n: 'The moat and ponds',
      d: 'Around the platform, with lotus in them, and the original hydraulic arrangement intact.' },
    { n: 'How empty it is',
      d: 'Usually nobody there at all, which for a carving of this quality is remarkable.' }
  ],
  when: 'November to February. Morning light hits the east lintel.',
  stay: 'An hour.',
  move: 'Thirty kilometres east of Surin town on the Si Saket road. Local train stops at Sikhoraphum.',
  eat: 'Noodle shops by the station in the town.'
},

'HUA-khao-sam-roi-yot': {
  intro: [
    'Khao Sam Roi Yot means the mountain with three hundred peaks, and that is roughly what it looks like: a line of limestone towers rising straight out of flat coastal marsh and shrimp ponds south of Hua Hin. It was Thailand’s first coastal national park, declared in 1966.',
    'The ecology is unusual because it combines three things that rarely sit together: limestone karst, the largest freshwater marsh in Thailand, and a mangrove and beach coastline. The marsh at Thung Sam Roi Yot is a serious bird site, with something over three hundred recorded species and a boardwalk and tower out into the reeds.',
    'The park also holds the Phraya Nakhon cave with its famous pavilion, several beaches with almost nobody on them, and a population of dusky langurs that are easy to see at the Khao Daeng viewpoint. The whole thing is two and a half hours from Bangkok and is far less visited than it should be.'
  ],
  see: [
    { n: 'Thung Sam Roi Yot',
      d: 'The freshwater marsh, with a boardwalk and an observation tower, and over three hundred bird species.' },
    { n: 'Khao Daeng viewpoint',
      d: 'A thirty-minute climb for the whole park: peaks, marsh, shrimp ponds and sea in one frame.' },
    { n: 'Dusky langurs',
      d: 'Spectacled, grey, easy to see on the Khao Daeng approach road in the early morning.' },
    { n: 'The Khao Daeng canal',
      d: 'A boat trip through mangrove at dawn for kingfishers, monitor lizards and crab-eating macaques.' },
    { n: 'Laem Sala and Sam Phraya beaches',
      d: 'Inside the park, long, backed by casuarinas, and usually close to empty.' },
    { n: 'Phraya Nakhon cave',
      d: 'The park’s signature, with a royal pavilion lit by a hole in the roof.' }
  ],
  when: 'November to February. The marsh is fullest from September to December.',
  stay: 'Two nights, or a long day from Hua Hin.',
  move: 'Forty-five minutes south of Hua Hin, two and a half hours from Bangkok. Rented transport.',
  eat: 'Seafood at Bang Pu village inside the park, and canteens at the main beaches.'
},

'HUA-phraya-nakhon': {
  intro: [
    'Tham Phraya Nakhon is a collapsed cavern inside Khao Sam Roi Yot where the roof has fallen in, leaving a vast chamber open to the sky through a hole thirty metres up. In the middle of it, on the cave floor, stands a small gilded pavilion.',
    'The pavilion is the Khuha Kharuehat, built in 1890 for a visit by King Chulalongkorn, who signed the wall; his father Mongkut had come before him and Rama VII and the present king’s father after. It sits on a rise of flowstone with fig trees growing out of the rubble around it, and at around ten thirty in the morning the sun comes through the roof hole and lights it directly.',
    'Getting there is part of it. You take a longtail from Bang Pu village round the headland to Laem Sala beach, or walk over the hill in about twenty minutes, and then climb four hundred-odd metres of steep steps from the beach to the cave mouth. The timing matters: arrive before ten to be in position for the light.'
  ],
  see: [
    { n: 'The pavilion in the light',
      d: 'Lit directly through the roof hole at around ten thirty. The reason to come, and the reason to be early.' },
    { n: 'The chamber',
      d: 'A collapsed cavern open to the sky thirty metres up, with figs growing out of the floor.' },
    { n: 'The royal signatures',
      d: 'Chulalongkorn signed the wall in 1890, and later kings have added to it.' },
    { n: 'The climb',
      d: 'Four hundred-odd steep steps up from Laem Sala beach, taking about twenty minutes.' },
    { n: 'Laem Sala beach',
      d: 'At the bottom, enclosed by headlands, with a park canteen and very few people.' },
    { n: 'The boat from Bang Pu',
      d: 'Ten minutes round the headland, which beats the overland walk and costs very little.' }
  ],
  when: 'Be at the cave by ten for the light. November to February for the walk up.',
  stay: 'Three hours including the boat and the climb.',
  move: 'Longtail or a twenty-minute hill walk from Bang Pu village inside Khao Sam Roi Yot.',
  eat: 'The canteen on Laem Sala beach, or seafood back at Bang Pu.'
},

'HUA-hua-hin': {
  intro: [
    'Hua Hin became a resort in the 1920s, when the southern railway reached it and the royal family built a summer palace here called Klai Kangwon, which means far from worries. Rama VII was staying in it when the 1932 revolution ended the absolute monarchy, and he accepted the constitution from there.',
    'That history gives the town a particular character: it is a Thai resort that foreigners also use, rather than the other way round, which you notice in the food, the prices and the fact that the night market is full of Bangkok families. The beach is five kilometres of sand, shallow and safe, with ponies on it.',
    'The railway station is the other landmark, a wooden building in red and cream with a royal waiting pavilion moved here from a palace, and it is probably the most photographed station in Thailand. Everything in town is walkable from it, and the Bangkok train still takes four hours, which is slower than the van and much more pleasant.'
  ],
  see: [
    { n: 'The railway station',
      d: 'Wooden, red and cream, with a royal waiting pavilion moved here in the 1920s.' },
    { n: 'The beach',
      d: 'Five kilometres, shallow, safe, with ponies for hire and rocks at the north end.' },
    { n: 'The night market',
      d: 'On Dechanuchit, mostly seafood, mostly Thai customers, and very good.' },
    { n: 'Cicada Market',
      d: 'Weekend evenings south of town: crafts, food and live music, and better than it sounds.' },
    { n: 'Khao Takiab',
      d: 'The headland at the south end, with a temple, a standing Buddha and a great many macaques.' },
    { n: 'Phra Nakhon Khiri',
      d: 'At Phetchaburi, an hour north: a hilltop palace complex of Rama IV with an observatory.' }
  ],
  when: 'November to March. It rains most in October.',
  stay: 'Two or three nights.',
  move: 'Four hours by train from Bangkok, three by van. Walkable in the centre.',
  eat: 'The night market for seafood, and Chatchai market in the morning for breakfast.'
},

'HUA-kui-buri': {
  intro: [
    'Kui Buri is a national park an hour south of Hua Hin that offers the most reliable wild elephant sighting in Thailand. The park runs guided trucks out in the late afternoon to a series of grassland clearings and reservoirs, and the hit rate for elephants is somewhere around ninety per cent.',
    'The reason it works is a history of conflict. Pineapple plantations encroached on the forest, elephants raided them, and from 1997 a royal initiative bought back and restored around eighty square kilometres of farmland to grassland and salt licks. The elephants now use that rather than the farms, and the arrangement has held.',
    'The park also holds around a hundred and fifty gaur, the wild cattle that are the largest bovine in the world, which are seen on maybe a third of trips and are arguably the better sighting. There is no walking: you go on a park truck with a ranger, from about three in the afternoon until dusk.'
  ],
  see: [
    { n: 'The elephants',
      d: 'Wild, in grassland clearings, on something like nine trips in ten, from mid-afternoon to dusk.' },
    { n: 'Gaur',
      d: 'Around a hundred and fifty in the park, the world’s largest wild cattle, seen on a third of trips.' },
    { n: 'The restoration story',
      d: 'Eighty square kilometres of pineapple farm bought back and turned to grassland from 1997.' },
    { n: 'The park trucks',
      d: 'The only way in, with a ranger, booked at the checkpoint on arrival. No walking.' },
    { n: 'Pa La-u waterfall',
      d: 'In the northern section near Hua Hin, eleven tiers through forest, with butterflies in numbers.' },
    { n: 'Going on a weekday',
      d: 'Weekends bring a queue of trucks, which changes the experience and the animals’ behaviour.' }
  ],
  when: 'November to April. Elephants are most reliable at the end of the dry season.',
  stay: 'An afternoon, from a base in Hua Hin or Prachuap.',
  move: 'An hour south of Hua Hin to the Ruam Thai checkpoint. Rented transport or an organised trip.',
  eat: 'A canteen at the checkpoint, and nothing inside the park.'
},

'HUA-prachuap': {
  intro: [
    'Prachuap Khiri Khan is a provincial capital on a wide bay, with a fishing fleet, a long promenade and almost no tourism, which is unusual for a town this attractive. The name means town among the mountains, and the limestone hills come right down to the water at both ends of the bay.',
    'Khao Chong Krachok, the hill in the middle of town, has a temple on top reached by four hundred and eighteen steps and a resident population of macaques that are confident to the point of rudeness. The view from the top takes in the whole bay, the fishing boats, and on a clear day the Burmese hills thirteen kilometres west, which is how narrow Thailand is here.',
    'The town was the site of a serious fight in December 1941, when Japanese forces landed and Thai airmen at the Wing 5 base held them for a day and a half before the ceasefire order came. There is a memorial at the base and the whole episode is remembered locally with some care.'
  ],
  see: [
    { n: 'Khao Chong Krachok',
      d: '418 steps to a hilltop temple, with the bay below and the Burmese hills on a clear day.' },
    { n: 'The macaques',
      d: 'On the steps, numerous, and entirely willing to take what you are carrying.' },
    { n: 'The promenade',
      d: 'Along the bay, with squid boats moored off it and seafood restaurants on the sea wall.' },
    { n: 'Ao Manao',
      d: 'Inside the air force base south of town, a clean curved bay, open to the public.' },
    { n: 'The 1941 memorial',
      d: 'At Wing 5, remembering the airmen who fought the Japanese landing for a day and a half.' },
    { n: 'The seafood',
      d: 'This is a working fishing port, and the town eats accordingly. Squid especially.' }
  ],
  when: 'November to March.',
  stay: 'Two nights.',
  move: 'Five hours from Bangkok by train, which stops right in the centre.',
  eat: 'Seafood on the promenade, and the morning market for breakfast.'
},

'HUA-ban-krut': {
  intro: [
    'Ban Krut is a village on an eight-kilometre beach in the south of Prachuap province, with a hill at each end, a few dozen small resorts and essentially nothing else. It has been quietly popular with Thai weekenders for years and remains almost unknown outside the country.',
    'The beach is clean and flat with casuarina trees along it, the water is shallow and calm, and the development is low-rise and spread thin: most places are a row of bungalows with a restaurant, run by the family that owns them. There is no nightlife and no commercial strip.',
    'The landmark is Wat Thang Sai, on the headland at the north end, with a gold chedi on top and a view down the whole beach. The train from Bangkok stops here, which is how most Thai visitors arrive, and the station is a ten-minute walk from the sand.'
  ],
  see: [
    { n: 'The beach',
      d: 'Eight kilometres, flat, clean, with casuarinas behind it and very little built on it.' },
    { n: 'Wat Thang Sai',
      d: 'On the northern headland, with a gold chedi and the best view of the bay.' },
    { n: 'The swimming',
      d: 'Shallow, calm and safe along the whole length, which is why Thai families come.' },
    { n: 'Cycling the beach road',
      d: 'Flat, quiet, with pineapple fields inland and almost no traffic.' },
    { n: 'The seafood',
      d: 'Caught locally and cooked simply at the resort restaurants, which is most of the eating here.' },
    { n: 'The train',
      d: 'From Bangkok in five or six hours, stopping ten minutes from the sand.' }
  ],
  when: 'November to March. It can rain hard in October.',
  stay: 'Three nights.',
  move: 'Train from Bangkok to Ban Krut station, or an hour south of Prachuap by road.',
  eat: 'Resort restaurants and a handful of seafood places on the beach road.'
},

'HUA-pranburi': {
  intro: [
    'Pranburi is twenty-five kilometres south of Hua Hin, at the mouth of the Pran river, and it is where people go when they want the coast without the town. The beach runs several kilometres north from the river mouth, backed by casuarinas, with a string of small design-led resorts along it and very little else.',
    'The other half of the place is the forest park at the river mouth: a few hundred hectares of replanted mangrove with two kilometres of boardwalk through it, an observation tower, and kayaks for hire. The mangrove was almost entirely cleared for shrimp ponds in the 1980s and has been put back since 1997, which is visible in the age of the trees.',
    'It is a quiet, slightly upmarket stretch, with good food, almost no nightlife and a beach that is pleasant rather than spectacular. Khao Sam Roi Yot starts twenty minutes further south, which makes this a sensible base for the park.'
  ],
  see: [
    { n: 'The mangrove boardwalk',
      d: 'Two kilometres through replanted forest at the river mouth, with a tower, and free.' },
    { n: 'Kayaking the Pran',
      d: 'Up the river channels at high tide, through mangrove, with kingfishers and mudskippers.' },
    { n: 'The beach',
      d: 'Several kilometres north of the river mouth, casuarinas behind it, and sparsely built.' },
    { n: 'The resorts',
      d: 'Small, design-led, expensive for the area, and the reason a certain kind of visitor comes here.' },
    { n: 'Khao Kalok',
      d: 'The headland south, with a quieter beach either side and a viewpoint on top.' },
    { n: 'Khao Sam Roi Yot',
      d: 'Twenty minutes south, which makes this the obvious base for the national park.' }
  ],
  when: 'November to March.',
  stay: 'Two or three nights.',
  move: 'Twenty-five kilometres south of Hua Hin. Rented transport is close to necessary.',
  eat: 'Seafood at the river mouth at Pak Nam Pran, which is where the fleet lands.'
},

'HUA-cha-am': {
  intro: [
    'Cha-am is a beach town twenty-five kilometres north of Hua Hin and it is almost entirely a domestic resort. The beach is lined with deck chairs and inner tubes, the food is brought to you on the sand by women with trolleys, and the clientele is Bangkok families and office outings.',
    'This makes it rather good value and rather different in feel from anywhere further south. The sand is a long flat strip, the water is shallow and brown-green, and the thing to do is sit under an umbrella for five hours eating grilled squid and drinking beer, which is what everyone around you will be doing.',
    'Two things nearby are better than the beach. Phra Ratchaniwet Marukhathaiyawan, three kilometres south, is a teak summer palace built for Rama VI in 1923, raised on stilts with open verandas and corridors designed to catch the sea breeze; and Phetchaburi, half an hour north, is a historic town most people skip entirely.'
  ],
  see: [
    { n: 'Marukhathaiyawan Palace',
      d: 'A teak summer palace of 1923 on stilts by the sea, with open verandas. The best thing here.' },
    { n: 'The beach service',
      d: 'Deck chairs, umbrellas and food brought to you on the sand. Cheap and thoroughly domestic.' },
    { n: 'Phetchaburi',
      d: 'Half an hour north: a historic town with Khmer and Ayutthaya-period temples and a hilltop palace.' },
    { n: 'Kaeng Krachan',
      d: 'Thailand’s largest national park, ninety minutes inland, with hornbills and a sea of cloud in winter.' },
    { n: 'The weekend crowd',
      d: 'Saturday fills the beach with Bangkok families. Midweek it is close to deserted.' },
    { n: 'The seafood',
      d: 'Grilled squid and prawns from the trolleys, which is the local institution.' }
  ],
  when: 'November to March. Midweek for quiet.',
  stay: 'One night, or a day trip from Hua Hin.',
  move: 'Three hours from Bangkok by van or train. Twenty-five kilometres north of Hua Hin.',
  eat: 'On the sand from the trolleys, and the night market behind the beach road.'
},

'CHG-ko-chang': {
  intro: [
    'Ko Chang is the second largest island in Thailand, in the far east near the Cambodian border, and it is almost all mountain: a forested interior rising to seven hundred and forty metres, with a national park over most of it and a ring road that does not quite close.',
    'The west coast holds the beaches and the development. White Sand Beach is the busiest, Klong Prao the longest, Kai Bae the middle option and Lonely Beach the one that was once genuinely remote and is now the party end. South of there the road runs out at Bang Bao, a fishing village built on piers where the boats to the smaller islands leave.',
    'The east coast is a different island: mangrove, rubber, a few villages, and almost no visitors. The interior holds waterfalls, elephant camps of varying ethics, and forest that you need a guide to walk in. In 1767 the Siamese fleet fought the French here, and in 1941 the Thai navy fought a battle against the Vichy French off the south coast that is commemorated at Laem Ngop.'
  ],
  see: [
    { n: 'Klong Prao',
      d: 'The longest beach, with two estuaries cutting it, and the best balance of quiet and facilities.' },
    { n: 'Klong Plu waterfall',
      d: 'In the national park behind Klong Prao, with a swimmable pool at the bottom.' },
    { n: 'Bang Bao',
      d: 'A fishing village on piers at the southwest tip, with seafood over the water and boats to Ko Wai.' },
    { n: 'The east coast',
      d: 'Salak Phet, Salak Kok and mangrove, reachable by road, and a different island entirely.' },
    { n: 'Diving off the south',
      d: 'The HTMS Chang wreck, a navy ship sunk as an artificial reef in 2012, at thirty metres.' },
    { n: 'The interior trek',
      d: 'Forest to Khao Salak Phet with a guide, which almost nobody does and which is the best of the park.' }
  ],
  when: 'November to April. Much of the island closes in the rains from May to September.',
  stay: 'Four or five nights.',
  move: 'Ferry from Laem Ngop near Trat, forty-five minutes, with car decks. Five hours from Bangkok to Trat.',
  eat: 'Seafood on the piers at Bang Bao, and good Thai in the villages on the east coast.'
},

'CHG-ko-kut': {
  intro: [
    'Ko Kut is the furthest of the eastern islands, the last Thai island before Cambodia, and it has stayed quiet because it is harder to reach than the rest. There is no mass development: a few dozen resorts spread over a hundred and five square kilometres, no bank branch for years, and a road network that is still partly concrete track.',
    'The coastline is the good part. Khlong Chao is the main beach, a long curve of white sand with a river running into it that you can kayak up to a waterfall; Ao Phrao, Ao Noi and Bang Bao are smaller and emptier. The water is clear, calm and shallow and the sand is genuinely white, which on this coast is less common than the brochures suggest.',
    'The interior is forest and rubber with four waterfalls in it, the best of which is Khlong Chao, a three-tier fall with a deep pool that Rama VI visited and named in 1911. The island has around two thousand residents, most of them in two fishing villages on the east side.'
  ],
  see: [
    { n: 'Khlong Chao beach',
      d: 'The main beach: a long white curve with a river mouth at one end and little built on it.' },
    { n: 'Khlong Chao waterfall',
      d: 'Three tiers with a deep pool, reached by kayak up the river or a short walk, and named by Rama VI.' },
    { n: 'Kayaking the river',
      d: 'From the beach up to the falls through forest, about forty minutes, and the best hour on the island.' },
    { n: 'Ao Phrao and Ao Noi',
      d: 'Smaller bays south and north, with a handful of places and nobody on the sand.' },
    { n: 'Ban Ao Salat',
      d: 'A stilt fishing village on the northeast coast, with seafood restaurants over the water.' },
    { n: 'The quiet',
      d: 'No nightlife, no strip, patchy phone signal in places. The reason people choose this over Ko Chang.' }
  ],
  when: 'November to April. Most resorts close from May to September.',
  stay: 'Four nights.',
  move: 'Speedboat from Laem Sok near Trat, about ninety minutes. Six hours from Bangkok to Trat.',
  eat: 'Resort kitchens, and the stilt villages at Ao Salat and Ao Yai for fish.'
},

'CHG-ko-mak': {
  intro: [
    'Ko Mak sits between Ko Chang and Ko Kut, sixteen square kilometres of coconut and rubber, and it is flat, which on this coast is unusual and makes it the one island here you can cycle round. Most of it is still owned by a handful of families descended from the man who bought the island in 1904.',
    'That ownership has kept the development small and low. There are perhaps thirty places to stay, mostly bungalows, and the two main beaches, Ao Suan Yai on the northwest and Ao Kao on the southwest, each have a handful of them with long gaps between. The island has signed up to a low-carbon tourism scheme and it is noticeable: very few cars, a lot of bicycles.',
    'There is nothing to do beyond swim, cycle, kayak and eat, and the island makes no pretence otherwise. Ko Kham and Ko Rayang, two small islands offshore, are reachable by kayak in calm weather, and the snorkelling around them is the best in the immediate area.'
  ],
  see: [
    { n: 'Ao Kao',
      d: 'The southwest beach, long, shallow, west-facing for sunsets, with a few bungalow places on it.' },
    { n: 'Ao Suan Yai',
      d: 'The northwest beach, looking across to Ko Chang, quieter again.' },
    { n: 'Cycling the island',
      d: 'Flat, about twenty kilometres of lanes through coconut and rubber, with almost no traffic.' },
    { n: 'Kayaking to Ko Kham',
      d: 'Twenty minutes offshore in calm water, with the area’s best snorkelling around it.' },
    { n: 'The coconut plantations',
      d: 'Still worked, covering most of the interior, and the island’s economy before visitors.' },
    { n: 'How few people are here',
      d: 'Thirty places to stay on sixteen square kilometres. That is the whole proposition.' }
  ],
  when: 'November to April. Nearly everything closes from May to September.',
  stay: 'Three or four nights.',
  move: 'Speedboat from Laem Ngop near Trat in an hour, or hop from Ko Chang and Ko Kut.',
  eat: 'Bungalow kitchens, a few beach restaurants, and a bakery that people talk about.'
},

'CHG-klong-plu': {
  intro: [
    'Klong Plu is the main waterfall on Ko Chang, inside the national park behind Klong Prao beach, and it is the one everybody goes to because it is easy. A flat path of about six hundred metres runs up a stream valley from the ranger station to a single drop of around twenty metres into a deep pool.',
    'The pool is the point: it is cold, it is deep enough to swim properly, and there are fish in it that will investigate your legs. A rope and some rock let you get behind and under the fall, which is where everyone ends up. In the wet months the volume is substantial and the pool churns; by March it is a gentler proposition.',
    'The walk in passes through decent lowland forest with buttressed trees and a lot of bird noise, and there is a park fee at the station. Two other falls on the island, Than Mayom on the east coast and Khlong Nonsi, are quieter and need a bit more walking.'
  ],
  see: [
    { n: 'The pool',
      d: 'Deep, cold, swimmable, with a rope to get behind the fall. The reason to come.' },
    { n: 'The walk in',
      d: 'Six hundred flat metres up a stream valley through lowland forest from the ranger station.' },
    { n: 'The fish',
      d: 'In the pool, numerous, and entirely willing to nibble at whoever is standing still.' },
    { n: 'Than Mayom',
      d: 'On the east coast, three tiers, with royal initials carved in the rock, and far fewer people.' },
    { n: 'Early morning',
      d: 'Before the minibuses from White Sand Beach arrive at about ten.' },
    { n: 'The flow',
      d: 'Heavy from June to October, moderate from November, thin by March and April.' }
  ],
  when: 'November to January for a good flow and a dry path.',
  stay: 'Two hours.',
  move: 'Signed inland from Klong Prao on the west coast road. Taxi or rented transport.',
  eat: 'A canteen at the ranger station.'
},

'CHG-ko-wai': {
  intro: [
    'Ko Wai is a small island between Ko Chang and Ko Mak with no road, no village and about four sets of bungalows on it. There is electricity for part of the day in most of them and not at all in one or two, and the ferries between the bigger islands drop people here on request.',
    'The reason to come is the reef. A hard-coral fringe runs along the north and east shores in two or three metres of water, in better condition than most of this coast, and it is swimmable straight off the beach without a boat. Snorkelling day trips from Ko Chang stop here between eleven and two, and before and after that you have it to yourself.',
    'The island also looks straight across at Ko Chang’s mountains, which from this distance and this angle are the best view in the archipelago, particularly at sunset. There is no ATM, no shop worth the name and nothing to do, which the bungalow owners say up front.'
  ],
  see: [
    { n: 'The reef',
      d: 'Hard coral in two or three metres along the north and east shores, snorkellable from the sand.' },
    { n: 'The view of Ko Chang',
      d: 'Its whole mountain spine across the water, best in the late afternoon.' },
    { n: 'Staying overnight',
      d: 'Four sets of bungalows, limited electricity, and the island to yourself after two in the afternoon.' },
    { n: 'The east-end beach',
      d: 'A short walk round the shore, with better coral and usually nobody at all.' },
    { n: 'Day-trip timing',
      d: 'Boats from Ko Chang arrive at eleven and leave by two. Plan around that either way.' },
    { n: 'The lack of everything',
      d: 'No ATM, no shops, no road. Bring cash and whatever you need.' }
  ],
  when: 'November to April. Everything closes from May to September.',
  stay: 'Two nights, or a day trip.',
  move: 'Ferries between Ko Chang, Ko Mak and Ko Kut stop here. Speedboat from Laem Ngop in an hour.',
  eat: 'The bungalow kitchens, which is all there is.'
},

'CHG-ban-salak-phet': {
  intro: [
    'Salak Phet is a fishing village in a deep bay at the southeast corner of Ko Chang, and it is the oldest settlement on the island and the one least changed by what happened to the west coast. Houses stand on piers over the water, the fleet is squid and crab boats, and the restaurants are on platforms with the catch in tanks beside the table.',
    'The bay is the reason the village is here: it is sheltered, deep and well hidden, which also made it a naval anchorage. In January 1941 the Thai navy fought the Vichy French fleet off this coast and lost three ships, including the coastal defence ship Thonburi; two of the wrecks are offshore and there is a memorial in the village.',
    'Behind the bay is Salak Kok, a mangrove bay with a community-run kayak programme set up by the village to replace income from fishing, and the paddling through the channels there is as good as anything on the island. The road round to this side is rough in places and almost nobody drives it.'
  ],
  see: [
    { n: 'The stilt village',
      d: 'Houses and restaurants on piers over the bay, with the fishing fleet moored among them.' },
    { n: 'The seafood',
      d: 'Crab and squid landed in front of you, cooked on platforms over the water, at village prices.' },
    { n: 'Salak Kok mangroves',
      d: 'Community-run kayaking through mangrove channels, set up by the village itself.' },
    { n: 'The 1941 memorial',
      d: 'For the naval battle against the Vichy French fleet, with two wrecks still offshore.' },
    { n: 'Khao Salak Phet',
      d: 'The island’s high point at seven hundred and forty metres, climbed from here with a guide.' },
    { n: 'The drive round',
      d: 'Rough in sections, with almost no traffic, through rubber and mangrove.' }
  ],
  when: 'November to April.',
  stay: 'A long afternoon, or one night.',
  move: 'An hour by road from the west coast beaches, on a route that is rough in places.',
  eat: 'The pier restaurants. This is the best seafood on Ko Chang.'
},

'CHG-trat': {
  intro: [
    'Trat is the provincial capital and the mainland town for the whole eastern archipelago, and almost everybody treats it as a bus stop. That is a shame, because it has an old quarter of wooden shophouses around a canal, a very good market, and one of the more pleasant small-town atmospheres in the east.',
    'The old quarter around Thana Charoen Road is two or three blocks of timber buildings with some of the best guesthouses in the region in them, cheap, and run by families. The indoor market is substantial and the day market behind it does a famous breakfast of rice soup and Trat-style noodles.',
    'The province is the eastern tip of Thailand, wrapped round the Cambodian border, and it holds the whole Ko Chang archipelago offshore plus a strip of coast with mangrove and fruit orchards inland. The Hat Lek border crossing to Cambodia is two hours south, which is the other reason people pass through.'
  ],
  see: [
    { n: 'The old quarter',
      d: 'Wooden shophouses around the canal on Thana Charoen Road, with good cheap guesthouses in them.' },
    { n: 'The day market',
      d: 'Behind the indoor market, for breakfast rice soup and the local noodles.' },
    { n: 'Wat Buppharam',
      d: 'Two kilometres west, from the Ayutthaya period, with a wooden bell tower and good old buildings.' },
    { n: 'The night market',
      d: 'Small, central, cheap, and almost entirely local.' },
    { n: 'Laem Ngop',
      d: 'Twenty minutes southwest, the pier for Ko Chang, with the naval battle memorial on the headland.' },
    { n: 'The fruit',
      d: 'Trat is a durian, rambutan and mangosteen province, and in May and June the markets are remarkable.' }
  ],
  when: 'November to April. May and June for the fruit season.',
  stay: 'One night.',
  move: 'Five to six hours from Bangkok by bus, or a short flight. Songthaews to the piers.',
  eat: 'The day market in the morning, and the night market after six.'
},

'TRG-ko-mook': {
  intro: [
    'Ko Mook is an island off Trang with a few hundred residents, two villages, a long beach on the west side and one of the best things on this coast on its seaward cliff: Tham Morakot, the Emerald Cave.',
    'The cave is a tunnel through the limestone at sea level, about eighty metres long, and you swim it. The first twenty metres are lit, then it is completely dark and you follow a rope, and then the tunnel opens into a collapsed shaft with a beach of white sand at the bottom, jungle on the slopes and a circle of sky above. Pirates are said to have used it, which may even be true.',
    'The swim only works around low tide, and in the hour after the day boats arrive there can be a hundred people roped together in the dark. Staying on the island and going at seven in the morning means swimming it alone, which is a completely different experience and is the single best reason to stay here.'
  ],
  see: [
    { n: 'The Emerald Cave',
      d: 'An eighty-metre swim through a dark tunnel into a hidden beach with a shaft of sky above it.' },
    { n: 'Going at dawn',
      d: 'Before the day boats, alone, which is why people stay on the island rather than visit it.' },
    { n: 'Hat Farang',
      d: 'The west-coast beach, long, white, with karst offshore and a handful of places on it.' },
    { n: 'The villages',
      d: 'Muslim fishing communities on the east side, working, with almost no concession to visitors.' },
    { n: 'The tide',
      d: 'Decides whether the cave swim is possible at all. Check the table before planning the day.' },
    { n: 'Ko Kradan and Ko Ngai',
      d: 'Twenty minutes away by longtail, with better beaches and better snorkelling.' }
  ],
  when: 'November to April. Go on a low tide, early.',
  stay: 'Two nights.',
  move: 'Longtail from Kuantungku pier near Trang in thirty minutes.',
  eat: 'Simple Thai Muslim food in the villages, and beach restaurants at Hat Farang.'
},

'TRG-ko-kradan': {
  intro: [
    'Ko Kradan is a small island off Trang with the best beach on the Andaman coast south of Krabi and almost nothing else on it. Most of the island is national park, there are perhaps half a dozen places to stay, no village, no road and no ATM.',
    'The beach runs the length of the east side: white sand, shallow water, and a reef about seventy metres out that you can swim to from the sand. The coral there is in better shape than most of this coast because the island has very little development to run off into it, and the fish life is genuinely good.',
    'The island is also where the mass underwater wedding happens each February, when a few dozen couples are married on the reef in scuba gear, which started as a publicity stunt in 2000 and has become a fixture. The rest of the year it is quiet, and after the day boats leave in the afternoon there are perhaps forty people on the island.'
  ],
  see: [
    { n: 'The main beach',
      d: 'The whole east side: white sand, shallow water, and the best beach on this stretch of coast.' },
    { n: 'The reef',
      d: 'Seventy metres offshore, swimmable from the sand, with hard coral in decent condition.' },
    { n: 'Sunset Beach',
      d: 'A short walk across the island to the west side, rocky, with nobody on it.' },
    { n: 'After four in the afternoon',
      d: 'The day boats go and the island empties to about forty people.' },
    { n: 'The underwater wedding',
      d: 'Each February, a few dozen couples married on the reef in scuba gear. A real event.' },
    { n: 'Ko Mook and Ko Ngai',
      d: 'Both twenty to thirty minutes away, and easy to combine on a longtail.' }
  ],
  when: 'November to April. Most places close from May to October.',
  stay: 'Three nights.',
  move: 'Longtail or speedboat from Kuantungku pier near Trang, about forty-five minutes.',
  eat: 'Resort kitchens. There is nothing else, so half board is the normal arrangement.'
},

'TRG-ko-lipe': {
  intro: [
    'Ko Lipe is the southernmost inhabited island in Thailand, in the Tarutao marine park near the Malaysian border, and the water around it is as clear as anywhere in the country. It is also tiny, about two square kilometres, and has been developed hard and fast over the last twenty years.',
    'Three beaches ring it: Pattaya Beach on the south, where the boats land and most of the resorts are; Sunrise Beach on the east, longer and quieter; and Sunset Beach on the west, which is the smallest and has the fewest places on it. A single lane called Walking Street crosses the island between them, lined with restaurants and dive shops.',
    'The original residents are Urak Lawoi sea nomads, whose village is at the east end and who have been on the island for a century and a half; the land disputes between them, the park and the resort developers have been going on for years and are not resolved. The diving and snorkelling in the park around Lipe are the best in the far south.'
  ],
  see: [
    { n: 'Sunrise Beach',
      d: 'The east-facing beach: longer, quieter and with the clearest water of the three.' },
    { n: 'The snorkelling',
      d: 'Off Ko Adang and the rocks around, in visibility that on a good day runs past twenty metres.' },
    { n: 'Ko Adang',
      d: 'The big forested island opposite, with a hard climb to Chado cliff for the view back over Lipe.' },
    { n: 'Walking Street',
      d: 'The single lane across the island, with the food, the dive shops and most of the island’s life.' },
    { n: 'The Urak Lawoi village',
      d: 'At the east end, the island’s original community, and worth understanding before forming views.' },
    { n: 'Diving at Eight Mile Rock',
      d: 'A pinnacle west of the island with manta rays and whale sharks in the right months.' }
  ],
  when: 'November to April. The island largely closes from May to October.',
  stay: 'Three or four nights.',
  move: 'Ferry from Pak Bara, ninety minutes, or from Langkawi in Malaysia with immigration on the beach.',
  eat: 'Walking Street for everything, and seafood grills on Pattaya Beach in the evening.'
},

'TRG-ko-libong': {
  intro: [
    'Ko Libong is the largest island off Trang and almost nobody visits it, which is odd because it holds the biggest population of dugong in Thailand. Something between a hundred and a hundred and fifty of them graze the seagrass beds off the eastern shore, which is roughly half the national total.',
    'Dugong are the sea cows of the Indian Ocean, up to three metres long, entirely herbivorous, and they feed at high tide on the seagrass meadows and withdraw to deeper water when the tide falls. Longtails go out from Ban Batu Bute at the right state of the tide, and the sighting rate is good though what you usually see is a back and a tail.',
    'The island is mostly Muslim, with rubber and fishing villages, a wildlife sanctuary over the eastern half and almost no accommodation: a handful of homestays and two small resorts. It is also a significant stop for migratory shorebirds, and the mudflats at low tide hold thousands of them in the northern winter.'
  ],
  see: [
    { n: 'The dugong',
      d: 'A hundred or more off the east coast, seen from longtails at high tide, and half of Thailand’s population.' },
    { n: 'The seagrass beds',
      d: 'What the dugong eat and why they are here, visible from the boat at low water.' },
    { n: 'The shorebirds',
      d: 'Thousands on the mudflats from November to March, including some scarce migrants.' },
    { n: 'Ban Batu Bute',
      d: 'The village on the east coast where the dugong boats leave and the homestays are.' },
    { n: 'Hat Tung Yaka',
      d: 'The west-coast beach, long and empty, with sunset over the Andaman.' },
    { n: 'The homestays',
      d: 'Village-run, basic, and how most visitors stay. Arranged through the community.' }
  ],
  when: 'November to April. Boat trips go on the high tide, so the time of day varies daily.',
  stay: 'One or two nights.',
  move: 'Longtail from Hat Yao pier near Trang in thirty minutes.',
  eat: 'Village food and homestay kitchens, all Thai Muslim.'
},

'TRG-tarutao': {
  intro: [
    'Tarutao is the big island at the heart of Thailand’s first marine national park, declared in 1974, and it is a hundred and fifty square kilometres of jungle, mangrove and cliff with almost nothing built on it. The park covers fifty-one islands including Lipe and Adang.',
    'From 1938 to 1948 it was a penal colony. Political prisoners were sent here after the 1933 Boworadet rebellion and ordinary convicts after them; when the war cut the supply ships, the guards and inmates turned to piracy in the Malacca Strait, and the British sent troops in 1946 to stop it. The ruins of the prison camps at Talo Udang and Talo Wao are still there in the forest.',
    'What you do here is stay at the park station at Ao Pante Malacca, walk, and look at wildlife: crab-eating macaque, mouse deer, monitor lizard, hornbill and four species of turtle that nest on the beaches. There is no resort, no shop beyond a canteen and no phone signal across most of it.'
  ],
  see: [
    { n: 'Ao Pante Malacca',
      d: 'The main bay and park station, with bungalows and camping, and a mangrove creek behind it.' },
    { n: 'Toe Boo cliff',
      d: 'A short steep climb above the station for the bay, the mangrove and the mainland beyond.' },
    { n: 'The prison ruins',
      d: 'At Talo Wao and Talo Udang, in the forest, from the 1938 to 1948 penal colony.' },
    { n: 'Crocodile Cave',
      d: 'Up the mangrove creek by boat, then a boardwalk into a long river cave.' },
    { n: 'Ao Son',
      d: 'A long empty beach eight kilometres south along a forest track, with a waterfall behind it.' },
    { n: 'The turtles',
      d: 'Four species nest on the island’s beaches between September and April.' }
  ],
  when: 'November to April. The park closes from mid-May to mid-October.',
  stay: 'Two nights at the park station.',
  move: 'Ferry from Pak Bara in an hour. Boats to Lipe continue from here.',
  eat: 'The park canteen at Ao Pante, which is the only food on the island.'
},

'TRG-hat-yai': {
  intro: [
    'Hat Yai is the commercial capital of the far south, a city of about a hundred and sixty thousand that exists mainly to trade, and most of its visitors are Malaysian and Singaporean shoppers who come up for the weekend. It is the transport hub for everything below Surat Thani.',
    'The appeal is food and markets rather than sights. Kim Yong market is a covered maze of dried goods, fruit and spices; the night market on Montri 1 is substantial; and the city’s Chinese-Malay-Thai mix produces food you do not get further north, including proper dim sum, Hokkien noodles and a southern curry tradition that uses far more turmeric and chilli.',
    'The city sits in Songkhla province, and Songkhla town itself, thirty kilometres east on the coast, is much prettier: an old quarter of Sino-Portuguese shophouses, a lake, two hills with a pagoda on one, and a beach with a large bronze mermaid on it. Note that the three provinces south of here have an ongoing insurgency and most governments advise against travel to them.'
  ],
  see: [
    { n: 'Kim Yong market',
      d: 'A covered maze of dried goods, spices and fruit, and the commercial heart of the city.' },
    { n: 'The night market',
      d: 'On Montri 1, large, with southern Thai, Chinese and Malay food side by side.' },
    { n: 'Songkhla old town',
      d: 'Thirty kilometres east: Sino-Portuguese shophouses, a lake, two hills and the Samila beach mermaid.' },
    { n: 'Hat Yai Municipal Park',
      d: 'South of the centre, with a cable car up to a standing Buddha, a reclining Buddha and a view.' },
    { n: 'The dim sum',
      d: 'From early morning, Hokkien-descended, and better here than anywhere in the south.' },
    { n: 'Ko Yo',
      d: 'An island in Songkhla lake joined by bridge, with a weaving tradition and a good folklore museum.' }
  ],
  when: 'Any time. The wet season here runs October to December, opposite to the Andaman.',
  stay: 'One night, usually in transit.',
  move: 'Flights and trains from Bangkok, and the rail and bus hub for the far south and Malaysia.',
  eat: 'Dim sum in the morning, southern curries at lunch, and the night market after six.'
},

'PAT-ko-samet': {
  intro: [
    'Ko Samet is the closest proper island beach to Bangkok, about four hours away in Rayong province, and that proximity is its whole story. It is six kilometres long, almost entirely national park, and it fills with Bangkok weekenders every Friday evening and empties again on Sunday night.',
    'Hat Sai Kaew at the north end is the busiest beach, with the most development and the jet skis. South of it the bays get progressively smaller and quieter: Ao Phai, Ao Tubtim, Ao Wong Duean, Ao Thian and finally Ao Wai and Ao Kiu near the southern tip, where there are two or three places and nothing else.',
    'The island’s old name was Ko Kaeo Phitsadan, and it appears in Sunthorn Phu’s epic poem Phra Aphai Mani, written in the early nineteenth century, which is why there is a statue of a mermaid and a giant on the rocks at Hat Sai Kaew. The sand genuinely squeaks, which is the quartz in it.'
  ],
  see: [
    { n: 'The southern bays',
      d: 'Ao Wai, Ao Kiu and Ao Thian: small, quiet, with two or three places each and a long way from the pier.' },
    { n: 'Hat Sai Kaew',
      d: 'The main beach: white squeaking quartz sand, busy, with every service and all the noise.' },
    { n: 'Ao Wong Duean',
      d: 'A tight horseshoe halfway down, with a good mix of quiet and facilities.' },
    { n: 'The Phra Aphai Mani statues',
      d: 'A mermaid and a giant on the rocks at Hat Sai Kaew, from the nineteenth-century epic set here.' },
    { n: 'Midweek',
      d: 'The difference between a Saturday and a Tuesday here is dramatic.' },
    { n: 'Phe village',
      d: 'On the mainland at the pier, with a good market and much cheaper food than the island.' }
  ],
  when: 'November to April. Midweek rather than weekends.',
  stay: 'Two or three nights.',
  move: 'Four hours from Bangkok to Ban Phe, then forty minutes by ferry. Songthaews on the island.',
  eat: 'Seafood grills on the beaches in the evening, and better value at Ban Phe before you cross.'
},

'PAT-sanctuary-of-truth': {
  intro: [
    'The Sanctuary of Truth is a building in Pattaya that has been under construction since 1981 and is not finished. It is a hundred and five metres high, entirely of teak, mahogany and other hardwood, assembled with wooden pegs and joinery rather than a single nail, and every surface inside and out is carved.',
    'It was commissioned by Lek Viriyaphant, a Thai businessman who also built the Erawan Museum and Muang Boran, as an attempt to put the cosmologies of Thailand, Cambodia, China and India into one structure. The four wings each take a different tradition, and the carving covers Hindu and Buddhist deities, Khmer figures and Chinese immortals in a density that is genuinely overwhelming.',
    'Wood rots in this climate, which means the building is being carved faster than it decays and will never be complete by design: there are craftsmen working on it when you visit, and the estimated finish date has moved repeatedly. Hard hats are issued at the door, which is not a gimmick.'
  ],
  see: [
    { n: 'The carving',
      d: 'Every surface, inside and out, in four wings covering Thai, Khmer, Chinese and Indian cosmology.' },
    { n: 'The joinery',
      d: 'A hundred and five metres of hardwood assembled with wooden pegs and no nails.' },
    { n: 'The craftsmen at work',
      d: 'Carving replacements as the wood decays, which is why the building is permanently unfinished.' },
    { n: 'The setting',
      d: 'On a headland over the Gulf, with the sea on three sides.' },
    { n: 'The hard hat',
      d: 'Issued at the door and genuinely required. This is a live building site.' },
    { n: 'Going early',
      d: 'Opens at eight. The tour buses arrive from about ten.' }
  ],
  when: 'Any time. Early morning for the light inside and fewer people.',
  stay: 'Two hours.',
  move: 'North Pattaya on the Naklua headland. Songthaew or taxi from anywhere in the city.',
  eat: 'A cafe on site, and seafood at Naklua market ten minutes away.'
},

'PAT-ko-si-chang': {
  intro: [
    'Ko Si Chang is a small island off Si Racha, about ninety minutes from Bangkok, and it is almost entirely overlooked despite being the easiest island day trip from the capital. The deep channel between it and the mainland is a cargo anchorage, so the view is a hundred bulk carriers at rest, which is either industrial or rather magnificent.',
    'The island’s odd distinction is a royal palace. Rama V built Phra Chudadhuj Palace here in the 1890s as a summer residence and a sanatorium, then abandoned it in 1893 when the French blockaded the Gulf during the Paknam incident; the main teak hall was dismantled and moved to Bangkok, where it is now Vimanmek Mansion. What remains are terraces, foundations, ponds and a white circular temple on the hill above.',
    'Beyond that there is a Chinese temple built into caves on the east cliff, a couple of small beaches, and a stone bridge and jetty from the palace period. Motorised tuk-tuks shaped like something from a cartoon take you round the island for a fixed fare.'
  ],
  see: [
    { n: 'Phra Chudadhuj Palace',
      d: 'Rama V’s abandoned summer palace: terraces, ponds and foundations, with the main hall long since moved.' },
    { n: 'Wat Asdang Nimit',
      d: 'A white circular temple on the hill above the palace, European-influenced and quite unlike anything else.' },
    { n: 'San Chao Pho Khao Yai',
      d: 'A Chinese temple built into caves on the east cliff, with a long climb and shrines all the way up.' },
    { n: 'Hat Tham Phang',
      d: 'The main beach on the west side, small, with deck chairs and a sunset.' },
    { n: 'The anchorage',
      d: 'A hundred cargo ships at rest in the channel, which is a strange and genuinely impressive sight.' },
    { n: 'The tuk-tuks',
      d: 'Oversized, motorised and shaped like nothing else in Thailand. The standard way round.' }
  ],
  when: 'November to April. Avoid weekends, when Bangkok comes.',
  stay: 'A day trip, or one night.',
  move: 'Ferry from Si Racha in forty-five minutes. Si Racha is ninety minutes from Bangkok.',
  eat: 'Seafood at the pier, and good cheap food in the town behind it.'
},

'PAT-nong-nooch': {
  intro: [
    'Nong Nooch is a six-hundred-acre botanical garden south of Pattaya, started in 1954 as an orchard and turned into a garden in 1980, and it holds one of the most important cycad collections in the world: around sixteen hundred taxa, with several species that were described from plants grown here.',
    'It also holds a French garden, a Stonehenge replica, topiary elephants, a European-style parterre, a dinosaur valley with concrete dinosaurs, and a cactus garden, all at full scale and all at once. The effect is somewhere between a serious botanical institution and a theme park, and it is both of those things sincerely.',
    'There are elephant shows and rides, and a cultural show, which are the parts a lot of visitors come for and which are worth thinking about. The gardens themselves, particularly the orchid and bromeliad houses and the palm collection, are of genuine horticultural importance, and you can spend a day in them without going near the shows.'
  ],
  see: [
    { n: 'The cycad collection',
      d: 'Around sixteen hundred taxa, internationally important, with species first described from here.' },
    { n: 'The palm collection',
      d: 'One of the largest anywhere, laid out across the main gardens.' },
    { n: 'The French garden',
      d: 'A full-scale parterre with topiary, which from the viewing tower is genuinely impressive.' },
    { n: 'The orchid and bromeliad houses',
      d: 'Serious collections, well labelled, and much quieter than the rest of the park.' },
    { n: 'The sky walk',
      d: 'An elevated walkway over the gardens, which is the best way to see the layout.' },
    { n: 'The shows',
      d: 'Elephant performances and rides. Worth deciding your own position before you buy a ticket.' }
  ],
  when: 'Any time. Early morning for the gardens before the coaches.',
  stay: 'Half a day.',
  move: 'Eighteen kilometres south of Pattaya on Sukhumvit Road. Taxi or songthaew.',
  eat: 'Several restaurants on site, and a food hall near the main entrance.'
},

'PAT-pattaya': {
  intro: [
    'Pattaya was a fishing village until 1959, when American servicemen on leave from Vietnam started coming down from the Korat air base, and what grew out of that is the most notorious resort in Thailand. The sex industry here is large, visible and the reason a lot of people come.',
    'That is not all it is. The city has about a hundred and twenty thousand residents, a very large permanent foreign population, international schools, hospitals and golf courses, and a substantial Russian and Indian tourist economy alongside everything else. Jomtien, south of the centre, is a family beach with almost none of Walking Street’s character, and Naklua at the north end is quieter again.',
    'The beach itself is middling: a four-kilometre curve with a road and hotels along it, and water that is not clean. The reasons to come are the Sanctuary of Truth, Nong Nooch, Ko Lan offshore, and the fact that everything is open and nothing closes. Being honest about what this place is makes it easier to decide whether you want it.'
  ],
  see: [
    { n: 'The Sanctuary of Truth',
      d: 'The hundred-metre carved hardwood building on Naklua headland. The best thing in the city.' },
    { n: 'Ko Lan',
      d: 'Forty minutes offshore, with much cleaner water and four beaches. Where locals swim.' },
    { n: 'Jomtien',
      d: 'South of the centre: a long family beach with a fraction of the noise.' },
    { n: 'Nong Nooch',
      d: 'The botanical garden south of town, with a world-class cycad collection.' },
    { n: 'Walking Street',
      d: 'The nightlife strip, pedestrianised from six, and the thing Pattaya is known for.' },
    { n: 'Pattaya Hill viewpoint',
      d: 'At the south end of the bay, with the whole curve of the city below.' }
  ],
  when: 'November to February. It rains most from September to October.',
  stay: 'Two nights, or a day trip from Bangkok.',
  move: 'Two hours from Bangkok by bus or van. Songthaews run fixed routes very cheaply.',
  eat: 'Everything. The seafood at Naklua market and the Thai places on Soi Buakhao are the better end.'
},

'PAT-chanthaburi': {
  intro: [
    'Chanthaburi is a provincial capital on the east coast known for two things: gems and Vietnamese Catholics. It sits on a river, has an old quarter of shophouses along the water, and sees very few foreign visitors despite being three hours from Bangkok.',
    'The gem trade made it. Sapphires and rubies were mined in the province from the nineteenth century, the local deposits are now largely worked out, and the city remains one of the world’s major cutting and trading centres for coloured stones brought in from Africa and elsewhere. The gem market on Si Chan Road operates Friday to Sunday and is a real wholesale market, with dealers at folding tables and loupes.',
    'The Catholic community descends from Vietnamese refugees who arrived in waves from the eighteenth century onwards, and their church, the Cathedral of the Immaculate Conception, is the largest in Thailand: French Gothic in style, built in 1909 on the site of four earlier churches, with a statue of the Virgin covered in two hundred thousand sapphires.'
  ],
  see: [
    { n: 'The gem market',
      d: 'On Si Chan Road, Friday to Sunday, a real wholesale trade with dealers and loupes at folding tables.' },
    { n: 'The cathedral',
      d: 'The largest in Thailand, French Gothic, from 1909, with a sapphire-covered Virgin inside.' },
    { n: 'Chanthaboon waterfront',
      d: 'The old quarter: a kilometre of shophouses along the river, restored, with cafes and small museums.' },
    { n: 'The fruit',
      d: 'Durian, rambutan and mangosteen country. The May and June markets here are exceptional.' },
    { n: 'Namtok Phlio',
      d: 'Fifteen kilometres out, a waterfall with a pool full of soro brook carp and a royal chedi beside it.' },
    { n: 'Khai Noen Wong',
      d: 'An earthwork fort from 1834 on the edge of town, built against the French, with a small museum.' }
  ],
  when: 'November to February, or May and June for the fruit season.',
  stay: 'Two nights.',
  move: 'Three to four hours from Bangkok by bus. On the route to Trat and Ko Chang.',
  eat: 'Chanthaburi rice noodles, Vietnamese food in the old quarter, and the fruit in season.'
},

'PAT-khao-kitchakut': {
  intro: [
    'Khao Khitchakut is a mountain in Chanthaburi province with a footprint of the Buddha on a boulder near the summit at about a thousand metres, and for two months a year it is one of the most intense pilgrimages in Thailand.',
    'The site opens on the first day of the waxing moon in the third lunar month, usually late January or February, and closes two months later. In that window something like a million pilgrims climb it, many of them overnight so as to be at the top for dawn, and most of them barefoot for the last section. The rest of the year the summit area is closed entirely.',
    'Getting up involves a truck ride of about twenty-five minutes on a very rough track to a mid-station, then a walk of around an hour and a quarter, much of it steep, past a sequence of shrines and odd rock formations that have acquired meanings: a stone shaped like a turtle, a cave, a boulder balanced in a way that should not work. At the top there is the footprint, a great deal of gold leaf and a lot of people.'
  ],
  see: [
    { n: 'The Buddha footprint',
      d: 'On a boulder near the summit, the object of the pilgrimage, under gold leaf and crowds.' },
    { n: 'The pilgrimage season',
      d: 'Two months from the third lunar month, usually late January to late March. Closed otherwise.' },
    { n: 'Climbing overnight',
      d: 'What most pilgrims do, to be at the top at dawn, which is also the coolest part of the day.' },
    { n: 'The balanced boulder',
      d: 'Near the summit, enormous, resting at an angle that looks impossible.' },
    { n: 'The truck ride',
      d: 'Twenty-five minutes on a very rough track to the mid-station, which is an experience in itself.' },
    { n: 'The crowds',
      d: 'A million people over two months. Weekends and the full moon are the heaviest.' }
  ],
  when: 'Late January to late March only. Closed the rest of the year.',
  stay: 'Half a day, or overnight for dawn.',
  move: 'Thirty kilometres north of Chanthaburi to the park gate, then trucks to the mid-station.',
  eat: 'Stalls at the base and the mid-station throughout the season.'
},

'PAT-rayong-beaches': {
  intro: [
    'The Rayong coast runs about a hundred kilometres between Pattaya and Chanthaburi, and it is where Bangkok goes for a weekend by the sea without crossing to an island. The beaches are long, flat and brown-gold, backed by casuarinas, with seafood restaurants and modest resorts along them.',
    'Mae Ramphueng is the longest, about twelve kilometres running east from the Ban Phe area, and most of it is inside Khao Laem Ya national park, which has kept the development low. Suan Son and Suan Wang Kaew further east are quieter again, and the eastern end of the province around Laem Mae Phim is almost entirely domestic.',
    'Rayong is also a fruit and fish province: durian and mangosteen inland, and nam pla, Thai fish sauce, produced along this coast for generations. The industrial estate at Map Ta Phut at the western end is one of the largest petrochemical complexes in Asia, which is worth knowing when choosing where on the coast to stay.'
  ],
  see: [
    { n: 'Mae Ramphueng',
      d: 'Twelve kilometres of beach mostly inside a national park, with casuarinas and little development.' },
    { n: 'Khao Laem Ya',
      d: 'The headland park at the western end, with a viewpoint over the coast and Ko Samet offshore.' },
    { n: 'Laem Mae Phim',
      d: 'The eastern end of the coast, quieter, almost entirely Thai, with long empty sand.' },
    { n: 'Ban Phe',
      d: 'The port for Ko Samet, with a good market and the cheapest seafood on this coast.' },
    { n: 'The fish sauce',
      d: 'Made along this coast for generations, sold at the roadside, and better than the supermarket version.' },
    { n: 'The fruit season',
      d: 'May and June, when the inland orchards sell durian and mangosteen at the gate.' }
  ],
  when: 'November to April. Weekends are busy with Bangkok traffic.',
  stay: 'Two nights.',
  move: 'Three hours from Bangkok. A car is the only practical way along the coast.',
  eat: 'Seafood everywhere, and the Ban Phe market for the best value.'
}
};

/* Look-up used by the place page. */
function thGuide(id){ return TH_GUIDE[id] || null; }
function thGuideCount(){ return Object.keys(TH_GUIDE).length; }
