/* ===========================================================
   SOUTH KOREA — the written guides

   One entry per place: three paragraphs of introduction, six
   things to see, and the four practical lines the place page
   renders as a table. Loaded on demand by core/lazy.js rather
   than on first paint, because it is large and almost nobody
   opens every place.

   KR_WIKI is the override list for the photo lookup: the
   title to ask Wikipedia for when the place name alone would
   land on the wrong article or on a disambiguation page.
   =========================================================== */

const KR_WIKI = {
  'BUS-bosu-book-street':     'Bosu-dong Book Street',
  'BUS-geumjeong-fortress':   'Geumjeong Fortress',
  'BUS-songdo-skywalk':       'Songdo Beach (Busan)',
  'BUS-un-cemetery':          'United Nations Memorial Cemetery',
  'CHC-boryeong':             'Boryeong Mud Festival',
  'CHC-cheongju':             'Jikji',
  'CHC-haemi':                'Haemieupseong',
  'CHC-taeanhaean':           'Taeanhaean National Park',
  'DAE-gyeongsan':            'Gwanbong Seokjoyeorae Jwasang',
  'DAE-kim-kwang-seok':       'Kim Kwang-seok',
  'DAE-modern-history':       'Daegu',
  'DAE-yangnyeongsi':         'Daegu Yangnyeongsi',
  'DMZ-cheorwon':             'Cheorwon County',
  'DMZ-dora-observatory':     'Dora Observatory',
  'DMZ-goseong-unification':  'Goseong County, Gangwon',
  'DMZ-jsa':                  'Joint Security Area',
  'DMZ-paju-camp-greaves':    'Paju',
  'DMZ-peace-trail':          'Korean Demilitarized Zone',
  'DMZ-third-tunnel':         'Third Tunnel of Aggression',
  'GAW-daegwallyeong':        'Daegwallyeong Pass',
  'GAW-samcheok':             'Samcheok',
  'GYB-bonghwa':              'Bonghwa County',
  'GYB-gyeongju-sea':         'Yeongdeok County',
  'GYB-mungyeong':            'Mungyeong Saejae',
  'GYG-joseon-tombs':         'Royal Tombs of the Joseon Dynasty',
  'GYG-korean-folk-village':  'Korean Folk Village',
  'GYG-petite-france':        'Garden of Morning Calm',
  'GYG-yangpyeong':           'Dumulmeori',
  'GYJ-oksan-seowon':         'Oksan Seowon',
  'GYJ-tumuli-park':          'Daereungwon',
  'GYN-gaya-tombs':           'Daeseong-dong Tombs',
  'GYN-hallyeo-waterway':     'Hallyeohaesang National Park',
  'GYN-sacheon':              'Sacheon',
  'GYN-upo':                  'Upo Wetland',
  'INC-ganghwa-dolmens':      'Ganghwa Dolmen Sites',
  'INC-incheon-landing':      'Battle of Inchon',
  'INC-sorae':                'Sorae Ecology Park',
  'JEJ-haenyeo':              'Haenyeo',
  'JEJ-jeju-stone-park':      'Jeju Stone Park',
  'JEJ-olle-trail':           'Jeju Olle Trail',
  'JLB-jeonju-bibimbap':      'Bibimbap',
  'JLB-jeonju-nambu':         'Nambu Market',
  'JLB-jirisan-north':        'Jirisan',
  'JLN-boseong':              'Boseong County',
  'JLN-damyang':              'Juknokwon',
  'JLN-gangjin-celadon':      'Goryeo ware',
  'JLN-hwasun-dolmens':       'Gochang, Hwasun and Ganghwa Dolmen Sites',
  'SEO-han-river':            'Han River',
  'SEO-jjimjilbang':          'Jjimjilbang',
  'SEO-national-museum':      'National Museum of Korea',
  'SEO-noryangjin':           'Noryangjin Fish Market',
  'SEO-seoul-forest':         'Seoul Forest',
  'SEO-seoul-fortress':       'Fortress Wall of Seoul'
};

const KR_GUIDE = {
'SEO-gyeongbokgung': {
  intro: [
    'Gyeongbokgung was the main royal palace of the Joseon dynasty, built in 1395 three years after the dynasty was founded, and it sits on the city’s north-south axis with Bugaksan mountain directly behind it, which is exactly where geomantic theory says it should be.',
    'It has been destroyed twice. The Japanese invasion of 1592 burned it and it stood as ruins for two hundred and seventy years; it was rebuilt from 1867 with over three hundred buildings, and then systematically dismantled during the Japanese occupation, which demolished most of it and put the colonial Government-General building across the front.',
    'Restoration began in 1990 and continues. Something like forty per cent of the 1867 palace is back, including the throne hall, the Gyeonghoeru banqueting pavilion standing on forty-eight stone columns in an artificial lake, and Hyangwonjeong, the hexagonal pavilion on an island. Wearing hanbok gets you in free, which is why half the courtyard is in rented costume.'
  ],
  see: [
    { n: 'Geunjeongjeon',
      d: 'The throne hall on a double stone terrace, with the mountain framed directly behind it.' },
    { n: 'Gyeonghoeru',
      d: 'A banqueting pavilion on forty-eight stone columns standing in a lake. The best building here.' },
    { n: 'Hyangwonjeong',
      d: 'A hexagonal pavilion on an island in the rear garden, reached by a wooden bridge.' },
    { n: 'The guard changing',
      d: 'At Gwanghwamun, at ten and two, with costume, drums and a flag ceremony.' },
    { n: 'The National Palace Museum',
      d: 'In the grounds, free, with royal seals, court dress and the dynasty’s astronomical instruments.' },
    { n: 'Hanbok',
      d: 'Rented from shops outside; wearing it gets you in free, which is why so many people do.' }
  ],
  when: 'April to June and September to November. Closed Tuesdays.',
  stay: 'Two and a half hours with the museum.',
  move: 'Gyeongbokgung station on line 3, exit 5, directly into the grounds.',
  eat: 'Tosokchon samgyetang behind the palace, which is an institution, with a queue to match.'
},

'SEO-changdeokgung': {
  intro: [
    'Changdeokgung was built in 1405 as a secondary palace and became the main one for about two hundred and seventy years after Gyeongbokgung burned, which means it was where the dynasty actually governed from. UNESCO listed it in 1997 and it is the best preserved of the five Seoul palaces.',
    'The difference from Gyeongbokgung is the layout. Gyeongbokgung is laid out on a rigid axis; Changdeokgung follows the contours of the hillside, with buildings placed where the ground allowed and courtyards at different levels, which is a quite different and much more relaxed idea of what a palace is.',
    'Behind it is Huwon, the rear garden, usually called the Secret Garden, which is sixty hectares of wooded hillside with pavilions, lotus ponds and a stream, laid out from the early 1600s and visited only on a timed guided tour that must be booked. It is the finest Korean garden there is and the tour is the reason to come here rather than next door.'
  ],
  see: [
    { n: 'Huwon, the rear garden',
      d: 'Sixty hectares of wooded hillside with pavilions and ponds, on a timed tour. Book it ahead.' },
    { n: 'Buyongji pond',
      d: 'In the garden, square with a round island, with the Juhamnu library pavilion above it.' },
    { n: 'Injeongjeon',
      d: 'The throne hall, smaller than Gyeongbokgung’s and set into the slope rather than on an axis.' },
    { n: 'Nakseonjae',
      d: 'A residential compound in unpainted wood, where the last royal family members lived into the 1980s.' },
    { n: 'The hillside layout',
      d: 'Buildings placed to follow the ground rather than a grid, which is the palace’s whole character.' },
    { n: 'Autumn',
      d: 'Late October and early November in the garden, which is when people queue for the tour.' }
  ],
  when: 'Late October and early November for the garden. Closed Mondays.',
  stay: 'Three hours including the garden tour.',
  move: 'Anguk station on line 3, exit 3, then five minutes on foot.',
  eat: 'Ikseon-dong is ten minutes away and is the best eating near any of the palaces.'
},

'SEO-bukchon': {
  intro: [
    'Bukchon means north village, and it is the area between Gyeongbokgung and Changdeokgung where the Joseon aristocracy lived, close to both palaces. Most of what stands now is from the 1920s and 1930s, when the plots were subdivided and built up with urban hanok, the courtyard houses of the period.',
    'A hanok is a timber-framed house around a courtyard, with a tiled roof curving at the eaves, paper screens, and ondol underfloor heating fed from a firebox outside. The urban version is smaller and tighter than a rural one, squeezed onto a narrow plot, and Bukchon has about nine hundred of them.',
    'It is a residential neighbourhood and the residents have had a difficult time of it. Visitor numbers reached a point where the district imposed quiet hours, posted monitors on the main lanes and restricted access after five in the evening, because people were photographing into windows and shouting in the streets at night. Going early, keeping quiet and staying out of doorways is the minimum.'
  ],
  see: [
    { n: 'Bukchon-ro 11-gil',
      d: 'The lane with the view down over tiled roofs to the city, which is the photograph everybody wants.' },
    { n: 'Going at eight in the morning',
      d: 'Empty lanes, good light, and nobody’s sleep disturbed. The right way to visit.' },
    { n: 'The hanok form',
      d: 'Timber frame round a courtyard with ondol underfloor heating. Several are open as museums or cafes.' },
    { n: 'Baek In-je House',
      d: 'A 1913 hanok built on a large plot, open to visitors, and the best one you can go inside.' },
    { n: 'Samcheong-dong',
      d: 'The street along the western edge, with galleries, cafes and craft shops.' },
    { n: 'The quiet rules',
      d: 'Posted and enforced by monitors, with restricted access after five. People live here.' }
  ],
  when: 'Any time. Early morning, and respect the evening restrictions.',
  stay: 'Two hours.',
  move: 'Anguk station on line 3, exit 2, then uphill.',
  eat: 'Samcheong-dong for cafes, Ikseon-dong for dinner.'
},

'SEO-gwangjang': {
  intro: [
    'Gwangjang opened in 1905 and was Korea’s first permanent market, set up by Korean merchants in response to Japanese commercial expansion. The upper floors still trade in fabric, hanbok and bedding, which is what the market was built for, and the ground floor food alleys are what it is now known for.',
    'The food section is a covered street of stalls with counter seating, and the dishes are specific: bindaetteok, a mung bean pancake ground on a stone mill and fried in a great deal of oil; mayak gimbap, small rice rolls eaten with mustard sauce; yukhoe, raw beef with pear and egg yolk; and kalguksu, hand-cut noodles.',
    'It has become extremely busy since appearing in several television programmes, and the central aisle in the evening is shoulder to shoulder. The outer alleys and the second floor food court are where the locals now eat, and the yukhoe stalls on the eastern side are better than anything in the middle.'
  ],
  see: [
    { n: 'Bindaetteok',
      d: 'Mung bean pancakes ground on a stone mill and fried hard. The market’s signature dish.' },
    { n: 'Yukhoe',
      d: 'Raw beef with pear, egg yolk and sesame, at the specialist stalls on the eastern side.' },
    { n: 'Mayak gimbap',
      d: 'Small rice rolls with mustard sauce, so called because people cannot stop eating them.' },
    { n: 'The fabric floors',
      d: 'Upstairs, still trading in hanbok silk and bedding, which is what the market was built for in 1905.' },
    { n: 'The outer alleys',
      d: 'Where locals eat now that the central aisle has filled with visitors.' },
    { n: 'The vintage clothes floor',
      d: 'On the second floor of one wing, with secondhand and surplus clothing by the kilo.' }
  ],
  when: 'Any time. Lunch, or after eight when the evening crowd thins slightly.',
  stay: 'Two hours.',
  move: 'Jongno 5-ga station on line 1, exit 8, or Euljiro 4-ga on lines 2 and 5.',
  eat: 'Bindaetteok, yukhoe and kalguksu, standing or at a counter.'
},

'SEO-bukhansan': {
  intro: [
    'Bukhansan is a granite massif on the northern edge of Seoul, a national park of about eighty square kilometres entirely inside or bordering the metropolitan area, which makes it one of the most visited national parks per hectare anywhere in the world: something over five million people a year.',
    'The rock is the thing. It is coarse granite, weathered into domes and slabs, and the upper sections involve scrambling on bare rock with fixed cables and steel stairways. Baegundae, the high point at eight hundred and thirty-six metres, is a two-hour climb from Bukhansanseong and the last stretch is hand-over-hand on a cable.',
    'The view from the top is the whole of Seoul laid out with the Han river through it and ridges running north towards the DMZ. Korean hiking culture is serious and highly equipped, so expect to be overtaken by people twice your age in full technical kit, and expect makgeolli and pajeon at the restaurants by the trailhead afterwards, which is the proper end to the day.'
  ],
  see: [
    { n: 'Baegundae',
      d: 'The 836-metre summit, two hours up, with the last section hand-over-hand on a fixed cable.' },
    { n: 'The view',
      d: 'The whole of Seoul with the Han river through it, and ridges running north towards the border.' },
    { n: 'Bukhansanseong',
      d: 'A fortress wall from 1711 running along the ridges, walkable in sections.' },
    { n: 'Insubong',
      d: 'A granite dome beside Baegundae with multi-pitch rock climbing routes on it.' },
    { n: 'Doseonsa',
      d: 'A temple on the eastern approach with a large rock-carved Buddha, on the way to the summit.' },
    { n: 'Makgeolli afterwards',
      d: 'At the restaurants by the trailhead, with pajeon. This is the correct way to finish a Korean hike.' }
  ],
  when: 'Late October for autumn colour, April and May for spring. Avoid the summer humidity.',
  stay: 'Five or six hours for the summit.',
  move: 'Gupabal station on line 3 then a bus, or Dobongsan station on lines 1 and 7 for the eastern ridges.',
  eat: 'Pajeon and makgeolli at the trailhead restaurants.'
},

'SEO-namsan': {
  intro: [
    'Namsan is the hill in the middle of Seoul, two hundred and sixty-two metres, with the N Seoul Tower on top of it since 1971. The tower is a broadcasting mast with an observation deck, two hundred and thirty-six metres tall on a hill, which puts the top at just under five hundred metres above sea level.',
    'The hill was part of the city’s original defensive line and a section of the Joseon fortress wall still runs over it, and the five beacon mounds at the summit were the terminus of a signal fire network that carried warnings from the borders to the capital in a few hours.',
    'You can walk up in about forty minutes from several directions, take a cable car from near Myeongdong, or take the shuttle bus. The walk up through the park is much the better option, and the view from the deck or just from the terrace at the base takes in the whole basin, which is how you understand that Seoul is a city built in a ring of mountains.'
  ],
  see: [
    { n: 'Walking up',
      d: 'Forty minutes through the park from several directions, which beats the cable car.' },
    { n: 'The view',
      d: 'The whole Seoul basin in its ring of mountains, which is the thing to understand about this city.' },
    { n: 'The beacon mounds',
      d: 'Five of them at the summit, the end point of a signal fire network from the borders.' },
    { n: 'The fortress wall',
      d: 'A section of the Joseon city wall running over the hill, walkable and part of the full circuit.' },
    { n: 'Sunset and after',
      d: 'The best hour, with the city lighting up, and the tower lit in colours that indicate air quality.' },
    { n: 'The love locks',
      d: 'Tens of thousands of them on the terrace fences, which is either charming or a lot of metal.' }
  ],
  when: 'Any time. Sunset, and clearer days from October to December.',
  stay: 'Two hours.',
  move: 'Walk up from Namsangol or Myeongdong, cable car from Hoehyeon, or the 01 shuttle bus.',
  eat: 'Myeongdong at the foot, or the restaurants at the base of the tower.'
},

'SEO-national-museum': {
  intro: [
    'The National Museum of Korea is in Yongsan, in a building opened in 2005, and it is one of the largest museums in Asia. It holds something over four hundred thousand objects with around twelve thousand on display, and the permanent collection is free.',
    'The chronological galleries run from the Palaeolithic through Gojoseon, the Three Kingdoms, Unified Silla, Goryeo and Joseon, and the strength is the Three Kingdoms and Silla material: gold crowns from the Gyeongju tombs, Baekje gilt-bronze, and the Goryeo celadon, which is the high point of Korean ceramics and arguably of East Asian ceramics generally.',
    'Two objects are worth seeking out specifically. The Pensive Bodhisattva, a gilt-bronze seated Maitreya from the early seventh century, is in a room of its own and is one of the great sculptures in Asia; and the ten-storey pagoda from Gyeongcheonsa temple, carved in marble in 1348, stands in the central hall. The second-floor calligraphy and painting rooms rotate and are usually empty.'
  ],
  see: [
    { n: 'The Pensive Bodhisattva',
      d: 'A gilt-bronze seated Maitreya from the early 600s, in a darkened room of its own. Extraordinary.' },
    { n: 'The Silla gold crowns',
      d: 'From the Gyeongju tombs, with tree and antler uprights in sheet gold.' },
    { n: 'The Goryeo celadon',
      d: 'The high point of Korean ceramics, with inlaid wares that nothing elsewhere matches.' },
    { n: 'The Gyeongcheonsa pagoda',
      d: 'Ten storeys of carved marble from 1348, standing in the central hall.' },
    { n: 'The calligraphy rooms',
      d: 'Second floor, rotating, usually empty, and the quietest good hour in the building.' },
    { n: 'The grounds',
      d: 'With a reflecting pool, stone pagodas and a view to Namsan, free and pleasant.' }
  ],
  when: 'Any time. Closed some Mondays. A good rainy-day or very cold-day option.',
  stay: 'Three hours.',
  move: 'Ichon station on line 4 or the Gyeongui-Jungang line, exit 2, then a covered walkway.',
  eat: 'Cafes and a food court in the building, and Itaewon is fifteen minutes away.'
},

'SEO-jongmyo': {
  intro: [
    'Jongmyo is the royal ancestral shrine of the Joseon dynasty, first built in 1395 and rebuilt after 1592, and it holds the spirit tablets of the kings and queens of the dynasty. UNESCO listed it in 1995, and the ritual performed here is separately listed as intangible heritage.',
    'Architecturally it is the opposite of a palace: two very long single-storey halls, Jeongjeon at a hundred and one metres with nineteen chambers and Yeongnyeongjeon with sixteen, in unpainted timber with plain tiled roofs, standing on raised stone courtyards with nothing else in them. The restraint is deliberate and the effect is considerable.',
    'The Jongmyo Jerye, the ancestral rite, is still performed on the first Sunday of May, with court music, dancers and officiants in Joseon dress following a liturgy that has run for six hundred years. Outside that day the site is very quiet, and entry is by guided tour at set times except on Saturdays, when it is open freely.'
  ],
  see: [
    { n: 'Jeongjeon',
      d: 'A hall a hundred and one metres long with nineteen chambers, in unpainted wood on a stone court.' },
    { n: 'The restraint',
      d: 'No colour, no decoration, nothing in the courtyards. The architectural point of the whole place.' },
    { n: 'Yeongnyeongjeon',
      d: 'The second hall, with sixteen chambers for kings posthumously honoured.' },
    { n: 'Jongmyo Jerye',
      d: 'The ancestral rite on the first Sunday of May, with court music and dancers. UNESCO listed.' },
    { n: 'The spirit path',
      d: 'The raised stone walkway for the king and the spirit tablets, which visitors walk beside, not on.' },
    { n: 'Saturdays',
      d: 'Free entry without a tour, which lets you take your own time over it.' }
  ],
  when: 'Any time. Closed Tuesdays. The first Sunday in May for the rite.',
  stay: 'An hour and a half.',
  move: 'Jongno 3-ga station on lines 1, 3 and 5, exit 11.',
  eat: 'Gwangjang Market and Ikseon-dong are both ten minutes away.'
},

'SEO-insadong': {
  intro: [
    'Insadong is the traditional crafts and antiques quarter, a main street with a dense network of alleys off it, between Jongno and Anguk. It became an art market in the colonial period when aristocratic families were selling possessions, and the antique dealers who bought them stayed.',
    'The main street is now largely souvenirs, and the alleys are where the quarter still works: galleries, brush and ink shops, hanji paper makers, pottery dealers, tea houses in old buildings, and a few antiquarian booksellers. Ssamziegil, a spiral shopping complex that climbs four floors around a courtyard, is the one modern building worth going into.',
    'Two things nearby are better than the shopping. Jogyesa, the head temple of the Jogye order of Korean Seon Buddhism, is at the western edge and is decorated with tens of thousands of paper lanterns for the Buddha’s birthday in May; and Unhyeongung, a smaller royal residence, is a few minutes north and is usually almost empty.'
  ],
  see: [
    { n: 'The alleys',
      d: 'Off the main street, with galleries, brush shops, paper makers and tea houses in old buildings.' },
    { n: 'Jogyesa',
      d: 'The head temple of Korean Seon Buddhism, hung with tens of thousands of lanterns in May.' },
    { n: 'The tea houses',
      d: 'Several in old hanok down the lanes, serving traditional teas rather than coffee.' },
    { n: 'Ssamziegil',
      d: 'A spiral four-floor complex round a courtyard, with craft studios rather than chain shops.' },
    { n: 'Unhyeongung',
      d: 'A smaller royal residence a few minutes north, and usually almost empty.' },
    { n: 'The brush and ink shops',
      d: 'Still supplying calligraphers, with hanji paper, inkstones and brushes at every price.' }
  ],
  when: 'Any time. May for the lanterns at Jogyesa.',
  stay: 'Two hours.',
  move: 'Anguk station on line 3, exit 6, or Jonggak on line 1.',
  eat: 'Traditional tea houses in the alleys, and Ikseon-dong five minutes east for dinner.'
},

'SEO-ikseon-dong': {
  intro: [
    'Ikseon-dong is a small grid of alleys just south of Jongno 3-ga, built up in the 1920s as one of the first planned hanok developments for Korean residents during the colonial period, and it was nearly demolished for redevelopment in the 2000s.',
    'What saved it was that the plans stalled, and from about 2014 young operators started taking the derelict hanok and turning them into restaurants, bars, cafes and small shops, keeping the timber frames and courtyards and putting modern interiors inside them. The result is the most successful piece of adaptive reuse in Seoul.',
    'The alleys are a metre or two wide, the buildings are single-storey with their courtyards now serving as dining rooms, and the whole district is perhaps three hundred metres across. It is extremely popular in the evening, queues form from about six, and lunchtime or a weekday is when you can actually get a table.'
  ],
  see: [
    { n: 'The alleys',
      d: 'A metre or two wide, lined with 1920s hanok now holding restaurants and bars. The whole attraction.' },
    { n: 'The courtyards',
      d: 'Now glazed or covered and used as dining rooms, with the original timber frames visible.' },
    { n: 'Lunchtime',
      d: 'When you can get a table. Queues start at about six in the evening and do not let up.' },
    { n: 'The old shops that remain',
      d: 'A few original businesses among the new ones, including a long-running barber and a hardware shop.' },
    { n: 'Nakwon Arcade nearby',
      d: 'A 1960s music instrument market in a concrete block, with hundreds of shops and a repertory cinema.' },
    { n: 'Jongno 3-ga at night',
      d: 'Immediately south, with pojangmacha tents and grilled offal, which is the older Seoul.' }
  ],
  when: 'Any time. Lunch or a weekday evening.',
  stay: 'Two or three hours.',
  move: 'Jongno 3-ga station on lines 1, 3 and 5, exit 4 or 6.',
  eat: 'Almost anything. The district is largely restaurants, and the standard is high.'
},

'SEO-dongdaemun': {
  intro: [
    'Dongdaemun is the wholesale fashion district, several blocks of enormous buildings each containing thousands of stalls, and the trade runs on an inverted clock: the wholesale malls open in the late evening and work through until dawn, because retailers from across the country come overnight to buy and take the stock home for the morning.',
    'That is the genuine spectacle here. At two in the morning the streets are full of handcarts, motorbikes loaded with bales, and buyers negotiating in buildings that are brightly lit and completely full. The retail malls, Lotte Fit In and Hyundai Outlet among them, keep more ordinary hours.',
    'The Dongdaemun Design Plaza, finished in 2014 to a Zaha Hadid design, is the other reason to come: a continuous aluminium-clad form with no straight lines and no obvious entrance, which locals were divided about and which has become a landmark. During construction the excavation uncovered a long section of the Joseon city wall and a military camp, which have been left exposed in the park beside it.'
  ],
  see: [
    { n: 'The Design Plaza',
      d: 'Zaha Hadid’s 2014 building, aluminium-clad with no straight lines, with exhibitions and a design market.' },
    { n: 'The excavated city wall',
      d: 'Uncovered during construction and left exposed in the park beside the DDP, with a small museum.' },
    { n: 'The wholesale malls at 2am',
      d: 'Full, lit and trading, with retailers buying for the next morning. The real Dongdaemun.' },
    { n: 'The LED rose garden',
      d: 'Twenty-five thousand lit roses on the DDP park, switched on after dark.' },
    { n: 'Dongdaemun gate',
      d: 'Heunginjimun, the original east gate of 1398, rebuilt in 1869, on a traffic island.' },
    { n: 'The fabric market',
      d: 'In Dongdaemun Jonghap Market, selling cloth, trim and haberdashery by the roll.' }
  ],
  when: 'Any time. Late evening to early morning for the wholesale trade.',
  stay: 'Three hours.',
  move: 'Dongdaemun History and Culture Park station on lines 2, 4 and 5.',
  eat: 'Gwangjang Market is ten minutes west, and the night food alleys behind the malls run till dawn.'
},

'SEO-hongdae': {
  intro: [
    'Hongdae takes its name from Hongik University, whose art and design faculty is the most prestigious in Korea, and the district around it has been the centre of Seoul’s independent music and club culture since the 1990s. The indie rock scene that produced most of the country’s guitar bands came out of these basements.',
    'The streets around the university are dense with live houses, clubs, galleries, record shops, tattoo studios, cheap restaurants and a great many bars. The walking street gets buskers from late afternoon, often very good ones, and the standard is high enough that the pedestrian area is a legitimate attraction rather than an inconvenience.',
    'The commercial pressure has pushed a lot of the original scene outward, into Yeonnam-dong to the northwest and Sangsu and Mangwon along the river, which are now the more interesting ends. The Gyeongui Line Forest Park, a linear park on a disused railway through Yeonnam, is where the district sits in the evening.'
  ],
  see: [
    { n: 'The live houses',
      d: 'In basements around the university, which is where Korean indie rock came from and still plays.' },
    { n: 'The busking street',
      d: 'From late afternoon, with dance crews and bands, and a genuinely high standard.' },
    { n: 'Yeonnam-dong',
      d: 'Northwest of the station, where the interesting cafes and small restaurants have moved.' },
    { n: 'Gyeongui Line Forest Park',
      d: 'A linear park on a disused railway, where the whole district sits out in warm weather.' },
    { n: 'The record shops',
      d: 'Several serious ones, with Korean indie, city pop and vinyl that is hard to find elsewhere.' },
    { n: 'Sangsu and Mangwon',
      d: 'Towards the river, quieter, with the small bars and restaurants that Hongdae used to have.' }
  ],
  when: 'Any time. Friday and Saturday evenings for the full version.',
  stay: 'An evening.',
  move: 'Hongik University station on line 2 and the airport line, exit 9.',
  eat: 'Cheap student food everywhere, plus the better restaurants in Yeonnam-dong.'
},

'SEO-han-river': {
  intro: [
    'The Han is a kilometre wide through the middle of Seoul, and the parks along both banks are the city’s main outdoor space: something like forty kilometres of continuous riverside with twelve major park sections, cycle paths running the full length on both sides, and about thirty bridges.',
    'The river was heavily engineered in the 1980s, which produced the embankments and the parks but also removed almost all the natural bank. What it gives the city is a lot of flat open ground that is used constantly: cycling, baseball, basketball, picnicking, and in the summer a culture of sitting on the grass in the evening with fried chicken and beer delivered to the spot by motorbike.',
    'Yeouido and Banpo are the two busiest sections. Banpo bridge has a fountain built into its length that runs water in arcs down both sides with coloured lights, which plays several times an evening in the warm months, and the pool at Ttukseom and the Seonyudo water treatment plant converted into a garden are the two better-kept secrets.'
  ],
  see: [
    { n: 'Cycling the bank',
      d: 'Forty kilometres of continuous path on both sides, with bikes hireable from Seoul Bike stations.' },
    { n: 'Banpo Bridge fountain',
      d: 'Water in arcs down both sides of the bridge with coloured lights, several times an evening in summer.' },
    { n: 'Picnicking at Yeouido or Banpo',
      d: 'With chicken and beer delivered to the riverbank by motorbike, which is a genuine Seoul institution.' },
    { n: 'Seonyudo Park',
      d: 'A water treatment plant on an island converted into a garden, keeping the concrete tanks.' },
    { n: 'The ferry',
      d: 'Cruises from Yeouido and Jamsil, which is the only way to see the city from the water.' },
    { n: 'Cherry blossom at Yeouido',
      d: 'Early April along Yunjung-ro behind the National Assembly, which is the city’s main blossom site.' }
  ],
  when: 'April to June and September to October. Early April for blossom, summer evenings for the picnics.',
  stay: 'An afternoon or evening.',
  move: 'Yeouinaru, Banpo, Ttukseom and Jamsil stations all put you on the bank.',
  eat: 'Convenience store ramyeon at the riverside tables, or chicken delivered to your mat.'
},

'SEO-jjimjilbang': {
  intro: [
    'A jjimjilbang is a Korean bathhouse, and it is one of the most useful things to understand about the country. You pay once at the door, change, and have access to a gender-segregated wet area of hot and cold pools and a mixed dry area of heated rooms, sleeping halls, a canteen and usually a cinema room.',
    'The sequence matters. You shower sitting down before entering any pool; you soak in the hot pools; you alternate with the cold one; and if you want the full treatment you book a seshin, a body scrub, where an attendant in underwear removes several layers of your skin with an exfoliating mitt. It is more aggressive than anyone expects and the results are undeniable.',
    'The dry area is where Korean families actually spend the time: kilns at temperatures from forty to ninety degrees, floors heated by ondol, mats to sleep on, and a canteen selling sikhye rice drink and eggs baked in the kiln. Most jjimjilbang are open all night and the overnight rate is less than a hostel, which a great many travellers have worked out.'
  ],
  see: [
    { n: 'The hot and cold pools',
      d: 'Alternated, in the gender-segregated wet area, after showering sitting down.' },
    { n: 'Seshin',
      d: 'A full body scrub by an attendant with an exfoliating mitt. Brutal and remarkably effective.' },
    { n: 'The kilns',
      d: 'Heated rooms from forty to ninety degrees, including salt, jade and charcoal variants.' },
    { n: 'The baked eggs and sikhye',
      d: 'Eggs cooked in the kiln and a sweet rice drink. The standard jjimjilbang snack.' },
    { n: 'Staying overnight',
      d: 'Most are open twenty-four hours, with a mat on a heated floor for less than a hostel bed.' },
    { n: 'Dragon Hill and Siloam',
      d: 'Two large ones used to foreign visitors, near Yongsan and Seoul Station respectively.' }
  ],
  when: 'Any time. Best in winter, when the point of it becomes obvious.',
  stay: 'Three hours, or a night.',
  move: 'All over the city. Dragon Hill at Yongsan and Siloam near Seoul Station are the easiest.',
  eat: 'The canteen inside, which does proper Korean food at low prices.'
},

'SEO-seoul-fortress': {
  intro: [
    'The Seoul City Wall was built in 1396, the year after the dynasty established its capital here, running eighteen and a half kilometres over four mountains to enclose the city. About twelve kilometres survive in some form, and a trail now follows the full circuit.',
    'The route goes over Bugaksan, Inwangsan, Namsan and Naksan, with the sections in between running through neighbourhoods on reconstructed or vanished stretches. It takes a long day to walk the whole thing, or it splits neatly into six sections of two or three hours each, which is how most people do it.',
    'The Bugaksan section is the one to walk. It runs directly behind the Blue House, was closed entirely from 1968 to 2007 after a North Korean commando raid came through it, and until recently required showing identification at the gate. It was fully opened in 2022 and the view from Baegak summit over the palaces and the whole city is the best in central Seoul.'
  ],
  see: [
    { n: 'The Bugaksan section',
      d: 'Behind the Blue House, closed from 1968 to 2007 after a commando raid, now fully open.' },
    { n: 'Baegak summit',
      d: 'Three hundred and forty-two metres, with the palaces and the whole central city laid out below.' },
    { n: 'The Inwangsan section',
      d: 'West of the centre, with shamanic shrines on the slopes and the best sunset on the circuit.' },
    { n: 'The stonework dating',
      d: 'Different blocks from 1396, 1422 and 1704 are visible in the same stretches once you know the shapes.' },
    { n: 'The Naksan section',
      d: 'Easy, through Ihwa-dong, with the wall running between houses and a mural village alongside.' },
    { n: 'The stamp book',
      d: 'Collected at four points round the circuit, with a certificate for completing the full eighteen kilometres.' }
  ],
  when: 'April to June and September to November. Avoid summer humidity.',
  stay: 'Two or three hours per section.',
  move: 'Trailheads at Changuimun, Hyehwamun, Dongdaemun and Sungnyemun, all on the metro.',
  eat: 'Buam-dong at the Bugaksan end, which has good cafes and restaurants.'
},

'SEO-deoksugung': {
  intro: [
    'Deoksugung is the smallest of the five Seoul palaces and the strangest, because it is the only one with Western buildings in it. It became the main royal residence in 1897 when Gojong declared the Korean Empire and moved here, and he built in a deliberate hybrid of styles as a statement about modernisation and independence.',
    'So the grounds hold traditional Korean halls alongside Seokjojeon, a neoclassical stone building of 1910 designed by a British architect, which was the imperial reception hall and is now a museum of the Korean Empire period, visitable on a timed tour. There is also Jeonggwanheon, a pavilion with a colonnade and a tiled roof, where Gojong drank coffee.',
    'It is also where the empire ended: Gojong was forced to abdicate here in 1907 and died here in 1919. The palace sits in the middle of the business district with office towers directly over the walls, the guard changing ceremony happens three times a day at the main gate, and it stays open until nine, which makes it the one palace you can visit in the evening.'
  ],
  see: [
    { n: 'Seokjojeon',
      d: 'A neoclassical stone hall of 1910 by a British architect, now a museum of the Korean Empire. Timed tour.' },
    { n: 'Jeonggwanheon',
      d: 'A colonnaded pavilion with a Korean roof where Gojong drank coffee. The oddest building in Seoul.' },
    { n: 'Evening opening',
      d: 'Open until nine, lit, with the office towers above the walls. The only palace you can do at night.' },
    { n: 'The guard changing',
      d: 'Three times a day at Daehanmun, the main gate, with full costume.' },
    { n: 'Junghwajeon',
      d: 'The throne hall, from 1902, originally two storeys and rebuilt as one after a 1904 fire.' },
    { n: 'The National Museum of Modern Art annexe',
      d: 'In the grounds, in a 1938 building, with changing exhibitions.' }
  ],
  when: 'Any time. Closed Mondays. Evenings for the lit palace against the towers.',
  stay: 'An hour and a half.',
  move: 'City Hall station on lines 1 and 2, exit 2, directly outside the gate.',
  eat: 'Jeongdong and Mugyo-dong nearby, the latter being an office lunch district with very good food.'
},

'SEO-myeongdong': {
  intro: [
    'Myeongdong is the central shopping district, a grid of pedestrianised streets between Euljiro and Namsan, and it is the most concentrated retail in Korea: cosmetics shops several to a block, fashion chains, department stores at the edges, and street food carts down the middle of the main streets.',
    'Cosmetics are what it is known for. The Korean skincare industry is enormous and Myeongdong is its shop window, with staff handing out sample sheet masks on the street and a dozen competing brands within fifty metres. Prices are lower than abroad and the staff speak Chinese, Japanese and English.',
    'The food carts are the other draw: grilled cheese lobster, tornado potato, egg bread, hotteok, and a great deal of invented street food aimed at visitors rather than at Koreans, which is worth knowing. Myeongdong Cathedral, the mother church of Korean Catholicism from 1898, sits on the hill above and was a sanctuary for democracy protesters through the 1980s.'
  ],
  see: [
    { n: 'The cosmetics shops',
      d: 'Several to a block, with free samples pressed on you, at prices below anywhere abroad.' },
    { n: 'Myeongdong Cathedral',
      d: 'From 1898, the mother church of Korean Catholicism, and a protest sanctuary through the 1980s.' },
    { n: 'The street food carts',
      d: 'Down the middle of the main streets, inventive, and aimed at visitors rather than locals.' },
    { n: 'Namsan at the top',
      d: 'The walking route up to the tower starts at the southern edge of the district.' },
    { n: 'Nanta',
      d: 'A long-running non-verbal percussion and cooking show, playing in a theatre here since 1997.' },
    { n: 'Euljiro nearby',
      d: 'One stop north: a print and hardware district with 1970s bars in the alleys, and far more interesting.' }
  ],
  when: 'Any time. Evenings for the carts, which set up from about four.',
  stay: 'Two hours.',
  move: 'Myeongdong station on line 4, or Euljiro 1-ga on line 2.',
  eat: 'Kalguksu at Myeongdong Kyoja, which has done one thing since 1966, plus the carts.'
},

'SEO-itaewon': {
  intro: [
    'Itaewon grew up beside the Yongsan garrison, which the Japanese army built and the American army then used from 1945 until it relocated to Pyeongtaek between 2017 and 2022. For seventy years it was the one district in Seoul where foreign residents, foreign food and English signage were normal.',
    'The garrison closing changed it, and so did the crowd crush on 29 October 2022, in which a hundred and fifty-nine people died in a narrow sloping alley off the main street during Halloween. The district went quiet for a long period afterwards and has recovered partially; there is a memorial at the alley.',
    'What is there now is still the most internationally mixed part of Seoul, with a mosque on the hill above, African, Turkish, Pakistani and Latin American restaurants, and the city’s oldest gay quarter on the slope behind. Gyeongnidan and Haebangchon, the two neighbourhoods uphill, hold most of the better independent restaurants and bars now.'
  ],
  see: [
    { n: 'Gyeongnidan and Haebangchon',
      d: 'Uphill from the main street, where the better independent restaurants and bars are now.' },
    { n: 'Seoul Central Masjid',
      d: 'On the hill above, from 1976, the main mosque in Korea, with halal restaurants on the approach.' },
    { n: 'The memorial',
      d: 'At the alley where a hundred and fifty-nine people died in the 2022 crowd crush.' },
    { n: 'The food',
      d: 'Turkish, Pakistani, Nigerian, Mexican and more, which no other district in Seoul offers.' },
    { n: 'Yongsan Park',
      d: 'The former garrison, being opened in stages as a public park, which is reshaping the whole area.' },
    { n: 'Leeum Museum',
      d: 'Ten minutes east: a Samsung-funded art museum in buildings by Mario Botta, Jean Nouvel and Rem Koolhaas.' }
  ],
  when: 'Any time. Evenings, and weekdays for the restaurants.',
  stay: 'An evening.',
  move: 'Itaewon station on line 6, with Gyeongnidan uphill from exit 2.',
  eat: 'Anything not Korean, which is the district’s whole function.'
},

'SEO-noryangjin': {
  intro: [
    'Noryangjin is Seoul’s main fish market, moved into a new building in 2016 after a long and bitter dispute with the vendors, many of whom resisted the relocation for years. It handles a large share of the seafood that reaches the capital and the wholesale auction runs in the early hours.',
    'The retail floor is seven hundred-odd stalls selling live fish, crab, abalone, octopus, sea squirt and shellfish out of tanks, and the arrangement is that you buy at a stall and then take it upstairs to a restaurant that cooks or prepares it for a per-person fee. The usual order is hoe, raw fish sliced thin, with the head and bones made into a spicy stew afterwards.',
    'Prices are negotiable and the opening quote to a foreigner is generally high; agreeing the price per kilo and the total before anything is killed avoids most problems. King crab and abalone are the things people come for. The auction floor can be watched from about one in the morning, which almost nobody does.'
  ],
  see: [
    { n: 'The retail floor',
      d: 'Seven hundred stalls of live seafood in tanks, bought at the stall and cooked upstairs.' },
    { n: 'Hoe and the stew',
      d: 'Raw sliced fish first, then the head and bones made into maeuntang. The standard sequence.' },
    { n: 'The auction',
      d: 'From about one in the morning on the wholesale floor, and watchable.' },
    { n: 'King crab',
      d: 'Steamed, by weight, which is what most Korean visitors are here for.' },
    { n: 'Agreeing the price',
      d: 'Per kilo and total, before anything is killed. The opening quote to a foreigner is high.' },
    { n: 'The sea squirts',
      d: 'Meongge, eaten raw, which taste like nothing else and divide people completely.' }
  ],
  when: 'Any time. Evening for dinner, one in the morning for the auction.',
  stay: 'Two hours.',
  move: 'Noryangjin station on line 1 and line 9, with a walkway into the building.',
  eat: 'Whatever you bought downstairs, prepared upstairs for a per-person charge.'
},

'SEO-seoul-forest': {
  intro: [
    'Seoul Forest, Seoul Grand Park’s urban cousin, occupies a hundred and sixteen hectares in Seongdong district on the site of a former water treatment plant, a golf course and a racecourse, and it opened in 2005. It is the largest park in central Seoul after the Han river banks.',
    'It is divided into five sections: a culture park with a plaza, an ecological forest with deer and water birds, a wetland with boardwalks, a riverside park on the Han, and the Han river park proper. Some of the water treatment infrastructure has been kept and reused, including a filtration plant turned into a gallery.',
    'The area around it, Seongsu-dong, is the more interesting half of a visit. It was a shoe and light manufacturing district of brick factories and workshops, and over the last decade those buildings have been converted into cafes, galleries and shops while keeping the industrial shells, which has made it the current fashionable neighbourhood in Seoul.'
  ],
  see: [
    { n: 'Seongsu-dong',
      d: 'The converted shoe-factory district beside the park, with cafes in brick industrial shells.' },
    { n: 'The ecological forest',
      d: 'With deer, water birds and a long boardwalk, which is the quietest part of the park.' },
    { n: 'The old filtration plant',
      d: 'Kept and converted into a gallery, with the concrete tanks and pipework left in place.' },
    { n: 'The wetland boardwalks',
      d: 'Over reed beds at the eastern end, good for birds in the early morning.' },
    { n: 'The Han river section',
      d: 'Connected by a footbridge, joining the park to the riverside cycle path.' },
    { n: 'Autumn',
      d: 'Late October and early November, when the gingkos along the central avenue turn.' }
  ],
  when: 'April to June and September to November.',
  stay: 'Half a day with Seongsu-dong.',
  move: 'Seoul Forest station on the Bundang line, or Ttukseom Park on line 7.',
  eat: 'Seongsu-dong, which has the best concentration of new restaurants in the city.'
},

'GAW-seoraksan': {
  intro: [
    'Seoraksan is the highest mountain in the Taebaek range at one thousand seven hundred and eight metres, in the far northeast of South Korea, and it is generally agreed to be the most beautiful place in the country. It is granite, weathered into pinnacles, spires and bare domes, with deep valleys between them.',
    'The park splits into Outer Seorak, on the coastal side near Sokcho, and Inner Seorak, on the western side at Baekdamsa, which is less visited and quieter. Outer Seorak has the cable car, the main temple at Sinheungsa with its fourteen-metre bronze Buddha, and the walk up to Ulsanbawi, which is the park’s signature.',
    'Autumn is why the country comes here. The colour starts at the summit in late September and works down over about three weeks, peaking in mid October, and in that period the park receives enormous numbers: the buses from Seoul are full, the trails are queues, and the shuttle from Sokcho runs constantly. Going midweek helps, and going in late May for the azaleas is the alternative.'
  ],
  see: [
    { n: 'Ulsanbawi',
      d: 'A granite ridge reached by 808 steel steps up the rock face. The park’s best walk, three hours return.' },
    { n: 'Autumn colour',
      d: 'From the summit in late September down to the valleys by late October, peaking mid month.' },
    { n: 'Sinheungsa',
      d: 'The main temple, with a fourteen-metre seated bronze Buddha at the entrance to the park.' },
    { n: 'Biryong and Towangseong falls',
      d: 'Up the Jangsudae valley, with Towangseong at three hundred and twenty metres in three drops.' },
    { n: 'Daecheongbong',
      d: 'The summit at 1,708 metres, a long day or an overnight in a shelter, which must be booked.' },
    { n: 'Inner Seorak',
      d: 'The western side at Baekdamsa, reached by shuttle bus up a valley, and far quieter.' }
  ],
  when: 'Mid October for colour, late May for azaleas. Midweek in autumn if at all possible.',
  stay: 'Two nights in Sokcho.',
  move: 'Two and a half hours from Seoul to Sokcho by express bus, then a local bus to the park gate.',
  eat: 'Sokcho for raw fish and dakgalbi, and canteens at the park entrance.'
},

'GAW-ulsanbawi': {
  intro: [
    'Ulsanbawi is a granite ridge of six peaks on the eastern side of Seoraksan, rising to eight hundred and seventy-three metres, with vertical faces on three sides. The name comes from a story that the rock was on its way to join the Diamond Mountains in the north, arrived late, and settled here instead.',
    'The walk is about four kilometres each way and takes three hours return. The first two thirds is a steady climb on a stone path past Heundeulbawi, a balanced boulder several tonnes in weight that genuinely rocks when several people push it, and Gyejoam, a hermitage built into a cave under an overhang.',
    'The last section is eight hundred and eight steel steps bolted to the rock face, in flights with landings, climbing the final two hundred metres more or less vertically. At the top you are on a bare granite platform with railings, with the whole park on one side and the East Sea on the other. It is the single best viewpoint in Korea.'
  ],
  see: [
    { n: 'The 808 steps',
      d: 'Steel flights bolted to the rock for the last two hundred metres, more or less vertical.' },
    { n: 'The summit platform',
      d: 'Bare granite with railings, the park on one side and the East Sea on the other.' },
    { n: 'Heundeulbawi',
      d: 'A balanced boulder on the way up that visibly rocks when pushed, and has for centuries.' },
    { n: 'Gyejoam',
      d: 'A hermitage built into a cave under a rock overhang, beside the balanced boulder.' },
    { n: 'Going early',
      d: 'The steps are single file with passing places. From nine in autumn it is a queue.' },
    { n: 'Sinheungsa on the way',
      d: 'Passed at the start, with the big bronze Buddha and a stone bridge.' }
  ],
  when: 'Mid October for colour. Avoid ice; the steps close in winter conditions.',
  stay: 'Three to four hours.',
  move: 'From the main Seoraksan park entrance at Sogongwon, on the bus from Sokcho.',
  eat: 'Canteens at the park entrance, and Sokcho afterwards.'
},

'GAW-sokcho': {
  intro: [
    'Sokcho is a city of about eighty thousand on the East Sea coast, immediately below Seoraksan, and it is the base for the park. It is also a fishing port and the place where many North Korean refugees from Hamgyong province settled after the war, which has left a mark on the food.',
    'Abai village, on a sandspit at the harbour mouth, was built by those refugees and the dishes there are northern: abai sundae, squid stuffed with noodles and vegetables and sliced, and hamheung naengmyeon, a cold noodle dish from a city now in North Korea. You reach the village on a hand-pulled ferry, a flat raft that passengers haul across the channel themselves with a hooked pole.',
    'The fish market in the centre is substantial and the raw fish is excellent and cheap. Daepohang, the port a few kilometres south, is a row of stalls doing fried squid and shrimp straight from the boats, and Yeongnangho lagoon behind the town has a path round it and a view of the Seorak ridge reflected in the water.'
  ],
  see: [
    { n: 'The hand-pulled ferry',
      d: 'A raft across the harbour channel that passengers haul themselves with a hooked pole.' },
    { n: 'Abai village',
      d: 'Built by North Korean refugees, with northern dishes you cannot get elsewhere in the south.' },
    { n: 'Sokcho fish market',
      d: 'In the centre, with raw fish and crab at a fraction of Seoul prices.' },
    { n: 'Daepohang',
      d: 'A port a few kilometres south with stalls doing fried squid and shrimp off the boats.' },
    { n: 'Yeongnangho lagoon',
      d: 'Behind the town, with a path round it and the Seorak ridge reflected on a still morning.' },
    { n: 'Abai sundae',
      d: 'Squid stuffed with noodles and vegetables, steamed and sliced. The local dish.' }
  ],
  when: 'Mid October for Seoraksan, July and August for the beaches.',
  stay: 'Two nights.',
  move: 'Two and a half hours by express bus from Seoul. Local buses to Seoraksan from the terminal.',
  eat: 'Abai sundae, hamheung naengmyeon, raw fish at the market, and dakgalbi.'
},

'GAW-gangneung': {
  intro: [
    'Gangneung is the main city on the Gangwon coast, about two hundred thousand people, and the KTX line from Seoul built for the 2018 Pyeongchang Olympics put it within two hours of the capital, which changed it considerably. It is now the standard weekend coast trip from Seoul.',
    'Its distinctive thing is coffee. A roaster named Park Yi-chu set up on Anmok beach in the 1980s selling coffee from a vending machine and then a shop, others followed, and Anmok is now a kilometre of coffee shops facing the sea with a serious specialty roasting scene behind it. The city holds a coffee festival each October.',
    'Beyond that there is Ojukheon, a fifteenth-century scholar’s house that was the birthplace of the Confucian philosopher Yi I and of his mother Shin Saimdang, both of whom are on Korean banknotes; Gyeongpo lake and beach; and Jeongdongjin thirty minutes south. The city also hosts the Danoje festival, a UNESCO-listed shamanic and Confucian rite held in the fifth lunar month.'
  ],
  see: [
    { n: 'Anmok coffee street',
      d: 'A kilometre of coffee shops facing the sea, with a serious specialty roasting scene behind it.' },
    { n: 'Ojukheon',
      d: 'A fifteenth-century scholar’s house, birthplace of Yi I and Shin Saimdang, both on the banknotes.' },
    { n: 'Gyeongpo lake and beach',
      d: 'A lagoon with a path round it and a long beach beyond, with cherry blossom in April.' },
    { n: 'Jumunjin',
      d: 'A fishing port twenty minutes north, with a breakwater that became famous from a television drama.' },
    { n: 'Gangneung Danoje',
      d: 'A UNESCO-listed festival in the fifth lunar month, mixing shamanic ritual with Confucian rites.' },
    { n: 'Chodang tofu village',
      d: 'Where tofu is made with seawater instead of brine, which gives it a different texture entirely.' }
  ],
  when: 'April for blossom, October for coffee festival and Seoraksan nearby.',
  stay: 'Two nights.',
  move: 'Two hours from Seoul on the KTX to Gangneung station.',
  eat: 'Chodang seawater tofu, raw fish at Jumunjin, and a great deal of coffee.'
},

'GAW-jeongdongjin': {
  intro: [
    'Jeongdongjin is a small place on the coast south of Gangneung with the railway station closest to the sea in Korea: the platform is a few metres from the sand, with the beach on the other side of a low fence. It became famous in 1995 when a television drama called Sandglass was filmed here.',
    'What it is actually known for now is sunrise. The beach faces almost due east, the station is on the sand, and on 1 January several thousand people come to watch the first sunrise of the year, which is a substantial Korean tradition; trains run overnight for it and the whole thing sells out.',
    'There is also a ship-shaped hotel built on the clifftop above, which looks exactly as odd as it sounds, and the Unification Park a few kilometres south holds a North Korean submarine that ran aground here in September 1996 while landing reconnaissance agents, triggering a two-month manhunt in which twenty-four of the twenty-six crew and agents died. You can walk through the submarine.'
  ],
  see: [
    { n: 'The station',
      d: 'The platform closest to the sea in Korea, with the beach a few metres beyond the fence.' },
    { n: 'Sunrise',
      d: 'Almost due east over the water, with the first sunrise of the year a major Korean event here.' },
    { n: 'The North Korean submarine',
      d: 'Run aground in 1996 landing agents, now at Unification Park and walkable inside.' },
    { n: 'The ship hotel',
      d: 'A full-size ship shape built on the clifftop above the beach, which is genuinely strange.' },
    { n: 'The sea train',
      d: 'A panoramic train with seats facing the window, running the coast from here down to Samcheok.' },
    { n: 'The rail bike',
      d: 'On a disused line along the coast, pedalled, which is the standard family activity here.' }
  ],
  when: 'Any time. 1 January for the sunrise crowd, or any clear morning for the same view alone.',
  stay: 'Half a day.',
  move: 'Twenty minutes south of Gangneung by train or bus.',
  eat: 'Raw fish and grilled squid at the stalls behind the beach.'
},

'GAW-odaesan': {
  intro: [
    'Odaesan is a national park inland from Gangneung, with the high point at Birobong at one thousand five hundred and sixty-three metres, and it is a gentler mountain than Seoraksan: rounded ridges, deep forest and long valleys rather than granite spires.',
    'The forest is the attraction. Odaesan holds the largest natural forest of Korean fir and one of the best remaining stands of old-growth in the country, and the Seonjaegil path from Woljeongsa up to Sangwonsa runs nine kilometres along a stream through it on a flat track, which is one of the most pleasant walks in Korea and requires no climbing at all.',
    'Woljeongsa, at the bottom, was founded in 643 and has a nine-storey octagonal stone pagoda from the Goryeo period. Sangwonsa, at the top of the path, holds a bronze bell cast in 725 which is the oldest in Korea and one of the oldest in East Asia. The temple also runs templestay programmes, which this is a particularly good place to do.'
  ],
  see: [
    { n: 'The Seonjaegil path',
      d: 'Nine flat kilometres along a stream through old-growth forest from Woljeongsa to Sangwonsa.' },
    { n: 'Woljeongsa',
      d: 'Founded in 643, with a nine-storey octagonal stone pagoda from the Goryeo period.' },
    { n: 'The Sangwonsa bell',
      d: 'Cast in 725, the oldest bell in Korea and among the oldest in East Asia.' },
    { n: 'The fir forest',
      d: 'The largest natural stand of Korean fir, along the lower path, and the reason to walk it.' },
    { n: 'Templestay',
      d: 'At Woljeongsa, with meditation, meals and the 4am service. One of the better programmes in Korea.' },
    { n: 'Birobong',
      d: 'The summit at 1,563 metres, a four-hour return walk from Sangwonsa on an easier grade than Seorak.' }
  ],
  when: 'Late October for colour, May and June for green. Winter is cold and the path is often snowbound.',
  stay: 'A day, or a night on templestay.',
  move: 'An hour from Gangneung or Pyeongchang by bus to Woljeongsa.',
  eat: 'Temple food at Woljeongsa, and sanchae bibimbap at the restaurants by the gate.'
},

'GAW-chuncheon': {
  intro: [
    'Chuncheon is the capital of Gangwon province, about two hundred and eighty thousand people, on a lake system formed by three dams on the Bukhan river, and it is an hour from Seoul on the ITX train, which makes it the easiest day trip out of the capital.',
    'Its food is a single dish done obsessively. Dakgalbi is chicken cut up and stir-fried on a large flat pan at the table with cabbage, sweet potato, rice cake and gochujang, and when the chicken is gone rice is fried in the remaining sauce. Myeongdong Dakgalbi Street in the centre has two dozen places doing only this, and the dish originated here in the 1960s.',
    'The other local dish is makguksu, cold buckwheat noodles in a chilled broth, which is what you eat after the dakgalbi. Beyond the food there is Nami Island, Soyang lake, the Gugok waterfall, and a rail bike along a disused line. The city also hosts the Chuncheon Mime Festival each May, which is bigger than that description suggests.'
  ],
  see: [
    { n: 'Dakgalbi Street',
      d: 'Two dozen places in Myeongdong doing nothing else, where the dish was invented in the 1960s.' },
    { n: 'Makguksu',
      d: 'Cold buckwheat noodles in chilled broth, eaten after the dakgalbi. Non-negotiable sequence.' },
    { n: 'Soyang lake',
      d: 'The largest of the three, with ferries to Cheongpyeongsa temple up a valley on the far shore.' },
    { n: 'Nami Island',
      d: 'Thirty minutes southwest, a river island with tree-lined avenues, reached by ferry or zipwire.' },
    { n: 'The rail bike',
      d: 'On the disused Gyeongchun line along the lake, pedalled for about six kilometres.' },
    { n: 'Jade mines at Gugok',
      d: 'Korea’s only jade mine, with tours, plus a seventy-metre waterfall on the same road.' }
  ],
  when: 'Any time. May for the Mime Festival, late October for the lake colour.',
  stay: 'A day trip, or one night.',
  move: 'An hour from Seoul on the ITX-Cheongchun from Yongsan or Cheongnyangni.',
  eat: 'Dakgalbi then makguksu, in that order, and nothing else.'
},

'GAW-daegwallyeong': {
  intro: [
    'Daegwallyeong is the pass over the Taebaek range between Gangneung and the interior, and it was the hardest section of the old road between Seoul and the east coast; the modern expressway tunnels under it. At the top, at around eight hundred and fifty metres, are high meadows that have been grazed since the 1970s.',
    'The sheep farm is the main attraction, which sounds thin and is better than it sounds: a one-and-a-quarter-kilometre circular path round a hillside of grass with sheep on it, with the ridges of the Taebaek range in every direction. It is one of very few places in Korea that looks like open upland rather than forest or paddy.',
    'The same plateau holds the wind farm at Seonjaryeong, with fifty-odd turbines along a ridge and a walking route between them, and the Samyang ranch, a much larger dairy operation with a shuttle to a viewpoint at fourteen hundred metres. Pyeongchang, which hosted the 2018 Winter Olympics, is just down the road.'
  ],
  see: [
    { n: 'The sheep farm',
      d: 'A 1.25-kilometre path round a hillside of grass with sheep, and ridges in every direction.' },
    { n: 'Seonjaryeong wind farm',
      d: 'Fifty-odd turbines along a ridge at 1,150 metres with a walking route between them.' },
    { n: 'Samyang ranch',
      d: 'A large dairy operation with a shuttle to a viewpoint at fourteen hundred metres.' },
    { n: 'The old pass road',
      d: 'Ninety-nine bends over the range, now bypassed by a tunnel and almost traffic-free.' },
    { n: 'Autumn and winter',
      d: 'Reeds in October and snow from December, both of which suit the open ground.' },
    { n: 'Woljeongsa and Odaesan',
      d: 'Twenty minutes away, which makes an easy pairing for a day.' }
  ],
  when: 'October for the reeds, winter for snow. Summer is green and often misty.',
  stay: 'Half a day.',
  move: 'Forty minutes from Gangneung or twenty from Pyeongchang. A car is close to necessary.',
  eat: 'Restaurants at the farms, and hwangtae, dried pollock, which the pass area is known for.'
},

'GAW-pyeongchang': {
  intro: [
    'Pyeongchang hosted the 2018 Winter Olympics after bidding three times, and the county is a mountain area at six to eight hundred metres with ski resorts, forest and almost no urban development. The Olympic venues are at Alpensia and in Gangneung on the coast.',
    'It is Korea’s main winter sports region. Yongpyong, which hosted the alpine events, has the longest ski season in the country and a gondola to Dragon Peak at fourteen hundred metres that runs year round; Alpensia has the jumps, the sliding centre and a ski museum. The 2018 facilities are variably used now, which is the usual Olympic story.',
    'Outside winter the county has the Odaesan national park, the Daegwallyeong meadows, a large lavender and herb farm, and Woljeongsa. Hyoseok Culture Village, the birthplace of the writer Lee Hyo-seok, holds a buckwheat flower festival in early September when the fields around it turn white, which is the summer reason to come.'
  ],
  see: [
    { n: 'Yongpyong',
      d: 'The alpine venue, with the longest ski season in Korea and a year-round gondola to Dragon Peak.' },
    { n: 'The buckwheat festival',
      d: 'Early September at Hyoseok village, when the fields around it turn white.' },
    { n: 'Alpensia',
      d: 'The ski jumps and sliding centre from 2018, with a museum and a lift up the jump tower.' },
    { n: 'Odaesan',
      d: 'The national park next door, with the flat Seonjaegil forest path and Woljeongsa temple.' },
    { n: 'Daegwallyeong',
      d: 'The high meadows and wind farm twenty minutes east.' },
    { n: 'The Olympic afterlife',
      d: 'Some venues in use, some not, which is worth seeing as the usual post-Games pattern.' }
  ],
  when: 'December to March for skiing, early September for the buckwheat.',
  stay: 'Two nights.',
  move: 'Ninety minutes from Seoul on the KTX to Jinbu station, then local shuttles.',
  eat: 'Buckwheat noodles and makguksu, plus hanu beef, which the region raises.'
},

'GAW-samcheok': {
  intro: [
    'Samcheok is a coastal city in the south of Gangwon province, and the attraction is the coast itself: a stretch of rocky shore with small beaches, sea caves and a railway that runs along the water. It is less visited than Gangneung and Sokcho and is the better of the three for the coastline.',
    'The Sea Train runs between Samcheok and Gangneung with seats turned to face the windows, along a line that is on the shore for much of the route, which is one of the better short rail journeys in the country. The Haerang rail bike at Gungchon is on a disused coastal line with tunnels and viaducts over the sea.',
    'Inland is Hwanseongul, the largest limestone cave in Korea, and Daegeumgul, a cave with a monorail up to it. The city also has Haesindang Park, a sculpture park of carved phalluses associated with a fertility and fishing-safety shrine, which is entirely sincere, several hundred metres long and has to be seen to be believed.'
  ],
  see: [
    { n: 'The Sea Train',
      d: 'Seats facing the windows along a line that runs on the shore between here and Gangneung.' },
    { n: 'Haesindang Park',
      d: 'A sculpture park of carved phalluses attached to a fishing and fertility shrine. Entirely sincere.' },
    { n: 'Hwanseongul',
      d: 'The largest limestone cave in Korea, inland, with a monorail up to the entrance.' },
    { n: 'The coastal rail bike',
      d: 'At Gungchon, on a disused line with tunnels and viaducts directly over the sea.' },
    { n: 'Chodang and Maengbang beaches',
      d: 'Small, rocky-ended and much quieter than the Gangneung beaches.' },
    { n: 'Jukseoru',
      d: 'A pavilion from the Goryeo period on a cliff above the Osip river in the city.' }
  ],
  when: 'July and August for the sea, October for colour, any time for the train.',
  stay: 'Two nights.',
  move: 'Three hours from Seoul by bus, or KTX to Donghae then a short local connection.',
  eat: 'Raw fish, grilled squid, and gondre bibimbap with mountain vegetables.'
},

'GAW-jeongseon': {
  intro: [
    'Jeongseon is a mountain county in the interior of Gangwon, almost entirely steep forested valleys, and it was a coal mining area until the industry collapsed in the late 1980s. What replaced it, controversially, was Kangwon Land, the only casino in Korea that admits Korean citizens.',
    'The county’s traditional draw is the five-day market, held on dates ending in 2 and 7, which is one of the best surviving rural markets in Korea: mountain vegetables, wild herbs, kondre, deodeok root, buckwheat, handmade tofu and a food section where the local arirang is sometimes sung. Jeongseon Arirang is the most famous regional version of Korea’s best-known folk song.',
    'Beyond that there is the Byeongbangchi Skywalk, a glass floor on a cliff four hundred metres above a hairpin bend in the Donggang river; the Auraji, a river confluence with its own arirang verse; and a rail bike through a disused mining line. The Mindungsan ridge is covered with silver grass in October and is one of the best autumn walks in the country.'
  ],
  see: [
    { n: 'The five-day market',
      d: 'On dates ending in 2 and 7, with mountain herbs, buckwheat and handmade tofu. The real thing.' },
    { n: 'Byeongbangchi Skywalk',
      d: 'A glass floor on a cliff four hundred metres above a hairpin bend in the Donggang river.' },
    { n: 'Mindungsan',
      d: 'A ridge covered in silver grass in October, with a two-hour climb and a famous view.' },
    { n: 'Jeongseon Arirang',
      d: 'The best-known regional version of the folk song, performed at the market and at a dedicated centre.' },
    { n: 'The rail bike',
      d: 'On a disused mining line through tunnels, from Gujeol-ri, which is the county’s main family activity.' },
    { n: 'The coal mining history',
      d: 'Documented at the Samtan Art Mine, a former colliery converted into a large art space.' }
  ],
  when: 'October for silver grass. Market days on the 2nd, 7th, 12th, 17th, 22nd and 27th.',
  stay: 'One night.',
  move: 'Three hours from Seoul by bus, or KTX to Jeungsan station on the Jeongseon line.',
  eat: 'Kondre bibimbap, buckwheat jeon and handmade tofu at the market.'
},

'GAW-hwanseongul': {
  intro: [
    'Hwanseongul is the largest limestone cave in Korea, in the hills inland from Samcheok, with about six and a half kilometres of surveyed passage of which one and six tenths is open on a walkway. It is estimated at around five hundred and thirty million years old.',
    'It is a wet cave. There are ten waterfalls inside it, several lakes, and a stream running through the main passage, which makes it noisier and colder than most show caves; the internal temperature is around ten to fourteen degrees all year. The route involves a good deal of steel staircase, bridges over water and some low sections.',
    'Getting to the entrance is part of it: the cave mouth is at six hundred metres on a hillside and there is a monorail up to it, or a walk of about thirty minutes up a steep path. Daegeumgul, a few kilometres away, is a different cave reached by its own monorail and has a different character, with large chambers and fewer people.'
  ],
  see: [
    { n: 'The waterfalls inside',
      d: 'Ten of them in the open section, with a stream running through the main passage.' },
    { n: 'The monorail up',
      d: 'To the cave mouth at six hundred metres, or a thirty-minute walk up a steep path.' },
    { n: 'The scale',
      d: 'Six and a half kilometres surveyed, with 1.6 open, and chambers large enough to lose the lighting in.' },
    { n: 'The temperature',
      d: 'Ten to fourteen degrees year round, which makes this a good August option and a cold February one.' },
    { n: 'Daegeumgul',
      d: 'A few kilometres away, a different cave with its own monorail, bigger chambers and fewer visitors.' },
    { n: 'The steel staircases',
      d: 'A lot of them, with some low sections. Not suitable for anyone with mobility difficulty.' }
  ],
  when: 'Any time. August for the cool, and the cave is open year round.',
  stay: 'Two and a half hours including the ascent.',
  move: 'Forty minutes inland from Samcheok by bus or car.',
  eat: 'Restaurants at the car park doing mountain vegetable dishes.'
},

'GAW-naksansa': {
  intro: [
    'Naksansa was founded in 671 by the monk Uisang, who had just returned from studying in Tang China, and it stands on a wooded headland above the East Sea between Sokcho and Yangyang. It is one of the three main Avalokitesvara sites in Korea, which means it is dedicated to the bodhisattva of compassion.',
    'The complex burned almost entirely in the Yangyang forest fires of April 2005, which destroyed the main hall, the 1467 bell and most of the buildings; the sixteen-metre white granite standing Avalokitesvara statue of 1977 on the headland survived, as did a seven-storey stone pagoda. Rebuilding was completed in 2009 and the new work is good.',
    'The reason to come is the position. Hongryeonam, a small hermitage on the rocks at the water’s edge, has a glass panel in the floor of the shrine through which you can see the sea washing into the cave below it, and the statue on the headland looks straight out over the water. Sunrise here is a substantial local tradition.'
  ],
  see: [
    { n: 'Hongryeonam',
      d: 'A hermitage on the rocks with a glass floor panel showing the sea washing into the cave below.' },
    { n: 'The standing Avalokitesvara',
      d: 'Sixteen metres of white granite on the headland, looking out over the East Sea.' },
    { n: 'Sunrise',
      d: 'Over the water from the headland, which is why the gate opens before dawn.' },
    { n: 'The seven-storey pagoda',
      d: 'Stone, from the Joseon period, one of the few things that survived the 2005 fire.' },
    { n: 'The 2005 fire',
      d: 'Which destroyed almost everything including a 1467 bell. The rebuilding was finished in 2009.' },
    { n: 'Naksan beach',
      d: 'Immediately below, long and sandy, with surf schools at the southern end.' }
  ],
  when: 'Any time. Sunrise, and mid October for the Seoraksan colour nearby.',
  stay: 'An hour and a half.',
  move: 'Twenty minutes south of Sokcho by local bus, on the coast road.',
  eat: 'Temple food by arrangement, and raw fish at Naksan beach below.'
},

'GYJ-bulguksa': {
  intro: [
    'Bulguksa was founded in 528 and rebuilt on a much larger scale in 751 under Unified Silla, and it is the most important temple in Korea. UNESCO listed it with Seokguram in 1995, and it is the clearest surviving statement of what Silla Buddhism looked like at its height.',
    'The stone work is the original. The twin stairways and the terraced stone platform at the front, with Cheongungyo and Baegungyo, the blue cloud and white cloud bridges, are eighth century and have never been rebuilt, as are the two pagodas in the main courtyard. The wooden halls above them were burned by the Japanese in 1593 and reconstructed, substantially so in the 1970s.',
    'The two pagodas are the point. Dabotap is elaborate, asymmetrical and intricate, with a stone balustrade and carved lions; Seokgatap beside it is plain, three storeys, and almost perfectly proportioned. They are deliberately opposed, and Seokgatap yielded the oldest printed document in the world when it was dismantled for repair in 1966: a dharani sutra printed before 751.'
  ],
  see: [
    { n: 'Dabotap and Seokgatap',
      d: 'Two eighth-century stone pagodas, one elaborate and one plain, deliberately set against each other.' },
    { n: 'The stone terraces and bridges',
      d: 'Eighth century and never rebuilt, which is the oldest fabric on the site.' },
    { n: 'The gilt-bronze Amitabha',
      d: 'In Geungnakjeon, from the eighth century, and one of three original Silla bronzes here.' },
    { n: 'The printed sutra',
      d: 'Found inside Seokgatap in 1966, printed before 751, and the oldest printed document known.' },
    { n: 'Going at opening',
      d: 'Seven in the morning. The school groups and coaches arrive from about nine thirty.' },
    { n: 'Seokguram above',
      d: 'Four kilometres up the mountain by road, and the other half of the UNESCO listing.' }
  ],
  when: 'April for blossom, late October for colour. Early morning in any season.',
  stay: 'Two hours.',
  move: 'Fifteen kilometres east of Gyeongju city, bus 10 or 11 from the station.',
  eat: 'Restaurants at the car park, and better back in Gyeongju.'
},

'GYJ-seokguram': {
  intro: [
    'Seokguram is a granite grotto on the slope of Tohamsan above Bulguksa, completed around 774, containing a single seated Buddha three and a half metres high in a domed rotunda, surrounded by relief carvings of bodhisattvas, guardians and disciples. It is the finest piece of Buddhist sculpture in East Asia.',
    'The construction is the extraordinary part. It is not a natural cave: it was built from hundreds of cut granite blocks assembled into a corbelled dome, then buried under earth, with a ventilation and drainage system under the floor that kept the interior dry by letting groundwater carry moisture away.',
    'That system was disabled during Japanese restoration in the 1910s, when concrete was applied to the exterior, and the grotto has had humidity problems ever since; it is now behind glass with climate control, which means you see the Buddha from the antechamber at a slight distance rather than entering the rotunda. It is still worth the climb, and photography is not allowed.'
  ],
  see: [
    { n: 'The seated Buddha',
      d: 'Three and a half metres of granite from around 774, and the finest Buddhist sculpture in East Asia.' },
    { n: 'The relief carvings',
      d: 'Bodhisattvas, guardians and the ten disciples round the rotunda walls, all in situ.' },
    { n: 'The construction',
      d: 'A corbelled dome of hundreds of cut granite blocks, buried under earth. Not a natural cave.' },
    { n: 'The glass',
      d: 'The rotunda is sealed and climate-controlled, so you view from the antechamber. No photography.' },
    { n: 'The walk up from Bulguksa',
      d: 'A forest path of about three kilometres, ninety minutes, which beats the road.' },
    { n: 'Sunrise',
      d: 'The grotto faces the East Sea and the gate opens early for it. Worth the effort once.' }
  ],
  when: 'Any time. Sunrise, or early before the coaches arrive from Bulguksa.',
  stay: 'An hour and a half including the approach.',
  move: 'Bus 12 up from Bulguksa, or the forest path on foot in ninety minutes.',
  eat: 'A small canteen at the car park.'
},

'GYJ-tumuli-park': {
  intro: [
    'Daereungwon is a field of twenty-three royal tombs in the middle of Gyeongju, large grassed mounds up to twenty-three metres high and eighty across, holding Silla kings and queens from the fourth to sixth centuries. There are over a hundred and fifty such mounds across the city.',
    'One has been opened and is enterable. Cheonmachong, the heavenly horse tomb, was excavated in 1973 and yielded over eleven thousand objects including a gold crown, a gilt-bronze crown, and the birch-bark saddle flap painted with a winged horse that gives the tomb its name. The interior has been reconstructed with a cross-section showing the construction.',
    'The construction is worth understanding: a wooden chamber was built, the body and goods placed in it, then river stones were piled over it in a mound and the whole thing capped with clay and earth, which sealed it and is why the contents survived. The gold from these tombs is in the Gyeongju National Museum and in Seoul.'
  ],
  see: [
    { n: 'Cheonmachong',
      d: 'The one opened tomb, enterable, with the construction shown in cross-section inside.' },
    { n: 'The mound field',
      d: 'Twenty-three mounds up to twenty-three metres high, with paths between them, best at dawn or dusk.' },
    { n: 'The winged horse painting',
      d: 'On birch bark from a saddle flap, found in 1973, and the object the tomb is named for.' },
    { n: 'The construction method',
      d: 'A wooden chamber under piled river stones and clay, which is why the contents survived intact.' },
    { n: 'Hwangnidan-gil',
      d: 'The street immediately west, with converted hanok cafes and shops, which is where Gyeongju eats.' },
    { n: 'Dusk',
      d: 'When the mounds are lit and the crowds have gone, which is the best hour here.' }
  ],
  when: 'April for blossom, late October for colour. Dusk in any season.',
  stay: 'An hour and a half.',
  move: 'In central Gyeongju, walkable from the bus terminal and from Cheomseongdae.',
  eat: 'Hwangnidan-gil next door, and Gyeongju bread, a red bean pastry, from the shops there.'
},

'GYJ-anapji': {
  intro: [
    'Donggung and Wolji, usually still called Anapji, was the pond and garden of the Silla crown prince’s palace, dug in 674, with three artificial islands and a shoreline deliberately made irregular so that no part of it can be seen from any other. It was the setting for royal banquets.',
    'The site was a dry depression until 1975, when it was dredged and about thirty-three thousand objects came out of the mud: roof tiles, gilt-bronze fittings, dice, a wooden boat, and the moulds and tools of the craftsmen who built it. The preservation was exceptional because the objects had been in anaerobic silt for twelve hundred years.',
    'Three of the pavilions have been reconstructed on their original stone foundations and are lit after dark, which with the reflection in the water is the reason most people come at night rather than during the day. The adjacent Gyeongju National Museum holds the excavated material, and the Wolseong palace mound is immediately west.'
  ],
  see: [
    { n: 'The reconstructed pavilions at night',
      d: 'Three of them lit and reflected in the pond, which is the image Gyeongju is known for.' },
    { n: 'The irregular shoreline',
      d: 'Designed so no part of the pond can be seen from any other, which is the seventh-century idea of a garden.' },
    { n: 'The 1975 excavation',
      d: 'Thirty-three thousand objects out of anaerobic silt, including a wooden boat and craftsmen’s tools.' },
    { n: 'The lotus',
      d: 'In the pond from July, which adds to an already heavily photographed view.' },
    { n: 'Wolseong',
      d: 'The palace mound immediately west, mostly unexcavated, walkable and almost empty.' },
    { n: 'Gyeongju National Museum',
      d: 'Next door, holding the finds from here and from the royal tombs.' }
  ],
  when: 'Any time. After dark, when the pavilions are lit.',
  stay: 'An hour.',
  move: 'Central Gyeongju, walkable from Cheomseongdae and the tumuli park.',
  eat: 'Hwangnidan-gil, fifteen minutes west on foot.'
},

'GYJ-cheomseongdae': {
  intro: [
    'Cheomseongdae is a stone tower nine metres high in the middle of Gyeongju, built around 647 under Queen Seondeok, and it is generally held to be the oldest surviving astronomical observatory in East Asia. It is a bottle-shaped structure of three hundred and sixty-two cut granite blocks on a square base.',
    'The numbers have been read as deliberate: three hundred and sixty-two blocks for the days of the lunar year, twelve courses below the window and twelve above for the months, twenty-seven courses for Seondeok as the twenty-seventh Silla ruler. How much of this is designed and how much is pattern-finding is debated.',
    'What it was used for is also argued over: observation through the window, a ritual altar, a symbolic marker of royal authority over the calendar, or some combination. It is small, it stands alone in a field, and it has survived thirteen hundred years including earthquakes. Seeing it takes ten minutes; it is usually combined with the tumuli park and Wolji on a walking circuit.'
  ],
  see: [
    { n: 'The tower',
      d: 'Nine metres of cut granite in 362 courses, from around 647, standing alone in a field.' },
    { n: 'The numerology',
      d: '362 blocks, twelve courses each side of the window. Deliberate or coincidental, and much debated.' },
    { n: 'The setting',
      d: 'Open grass with the tumuli mounds behind, which is best at dusk when it is lit.' },
    { n: 'Gyerim forest',
      d: 'Beside it, an ancient grove associated with the founding legend of the Kim clan.' },
    { n: 'The walking circuit',
      d: 'Tumuli park, Cheomseongdae, Gyerim, Wolseong and Wolji in one flat loop of about three kilometres.' },
    { n: 'Bicycles',
      d: 'Hired in the city, and the right way to cover Gyeongju’s flat central sites.' }
  ],
  when: 'Any time. Dusk, when it is lit and the field is quiet.',
  stay: 'Twenty minutes.',
  move: 'Central Gyeongju. Walk or cycle from the tumuli park in ten minutes.',
  eat: 'Hwangnidan-gil, ten minutes west.'
},

'GYJ-namsan-gyeongju': {
  intro: [
    'Gyeongju Namsan is a low mountain, four hundred and ninety-four metres, immediately south of the city, and it is covered in Silla Buddhist remains: something over a hundred temple sites, around eighty stone Buddhas, sixty pagodas and a large number of rock carvings, spread across the whole massif.',
    'It functioned as a sacred mountain for the whole Silla period, and what is there is mostly not reconstructed: carved Buddhas on cliff faces, pagoda bases in clearings, seated figures that have lost their heads, and foundation stones in the forest. Finding them involves walking, and the paths are signposted but not crowded.',
    'The two best sections are the Samneung valley on the west side, which has a sequence of carvings including a seated Buddha and a rock-cut relief group within an hour’s walk, and Yongjangsa valley, which has a three-storey pagoda on a rock outcrop. Doing the whole mountain is a long day; one valley is a good half day and you will see almost nobody.'
  ],
  see: [
    { n: 'The Samneung valley',
      d: 'A sequence of carved Buddhas and rock reliefs within an hour’s walk on the west side.' },
    { n: 'Yongjangsa valley pagoda',
      d: 'A three-storey stone pagoda on a rock outcrop above the valley, which is the best single object here.' },
    { n: 'The unrestored state',
      d: 'Carvings on cliffs, pagoda bases in clearings, headless Buddhas. Almost nothing reconstructed.' },
    { n: 'Chilbulam',
      d: 'Seven Buddha figures carved on rock faces near the summit, in good condition.' },
    { n: 'How empty it is',
      d: 'A UNESCO-listed mountain with a hundred temple sites, and you will meet almost nobody.' },
    { n: 'The Gyeongju museum first',
      d: 'Which holds material from these sites and makes the mountain much more legible.' }
  ],
  when: 'April to June and September to November. Avoid summer heat on the exposed ridges.',
  stay: 'Half a day for one valley, a full day for more.',
  move: 'Trailheads south of Gyeongju city at Samneung and Tongiljeon, reachable by local bus.',
  eat: 'Nothing on the mountain. Carry water and eat in the city.'
},

'GYJ-gyeongju-museum': {
  intro: [
    'Gyeongju National Museum holds the material from the Silla tombs and the city’s temple sites, and it is the single most important collection of Korean antiquities outside Seoul. It is also a necessary visit before or after the sites, because almost everything of value found in Gyeongju is here rather than in the ground.',
    'The gold is the headline. Silla gold crowns from the royal tombs, with tree-form and antler uprights in sheet gold hung with jade and gold spangles, are unlike anything produced anywhere else and are usually read as showing steppe and Central Asian connections rather than Chinese ones.',
    'Outside in the grounds stands the Emille Bell, cast in 771, three and a half metres high and weighing about nineteen tonnes, which is the largest surviving bell from Silla and has a sound that has been recorded and studied. There is also an excellent hall devoted to the Wolji pond finds and a separate building for the Silla art history galleries.'
  ],
  see: [
    { n: 'The Silla gold crowns',
      d: 'Tree and antler uprights in sheet gold hung with jade, from the royal tombs. Unlike anything else.' },
    { n: 'The Emille Bell',
      d: 'Cast in 771, nineteen tonnes, the largest surviving Silla bell, standing in the grounds.' },
    { n: 'The Wolji hall',
      d: 'The 33,000 objects from the palace pond, including the wooden boat and the craftsmen’s tools.' },
    { n: 'The gold belt and earrings',
      d: 'Granulated and filigree work of a technical standard that is hard to credit for the sixth century.' },
    { n: 'The stone sculpture garden',
      d: 'Outside, with pagoda components, lanterns and Buddha figures brought in from sites across the region.' },
    { n: 'Going before the sites',
      d: 'Which makes the tombs and Namsan far more legible. Free entry to the permanent collection.' }
  ],
  when: 'Any time. Closed some Mondays. A good rainy-day option.',
  stay: 'Two and a half hours.',
  move: 'Beside Wolji pond in central Gyeongju. Walk or cycle from the tumuli park.',
  eat: 'Hwangnidan-gil, fifteen minutes away.'
},

'GYJ-yangdong': {
  intro: [
    'Yangdong is a village of about one hundred and sixty traditional houses on a hillside north of Gyeongju, inhabited since the fifteenth century by two yangban clans, the Wolseong Son and the Yeogang Yi, and it is still lived in by their descendants. UNESCO listed it with Hahoe in 2010.',
    'The layout follows status. The tile-roofed houses of the gentry stand high on the slopes with the best views and the best geomantic positions; the thatched houses of their tenants and servants are below. That arrangement, preserved intact, is the reason the village is listed: it is a legible map of the Joseon social order.',
    'Four of the houses are designated treasures and several are open to visitors; others are private and marked as such. The village produced a number of notable Confucian scholars and has two seowon, private academies, nearby. It is less visited than Hahoe and considerably larger, and walking the upper lanes is the best of it.'
  ],
  see: [
    { n: 'The upper gentry houses',
      d: 'Tile-roofed, high on the slopes in the best positions, with the tenants’ thatched houses below.' },
    { n: 'Seobaekdang',
      d: 'From 1454, the Son clan head house, with a five-hundred-year-old juniper in the courtyard.' },
    { n: 'Hyangdan',
      d: 'A sixteenth-century house built for a provincial governor, and the most elaborate in the village.' },
    { n: 'The social layout',
      d: 'Status mapped onto the hillside, preserved intact, which is why UNESCO listed it.' },
    { n: 'Still being lived in',
      d: 'By descendants of the two clans. Many houses are private and the signs say so.' },
    { n: 'Oksan Seowon nearby',
      d: 'A Confucian academy of 1572 in a wooded valley, also UNESCO listed, and usually empty.' }
  ],
  when: 'April to June and September to November.',
  stay: 'Two hours.',
  move: 'Sixteen kilometres north of Gyeongju. Bus 203 from the city, or a short train to Yangdong.',
  eat: 'A couple of small places at the entrance, and better in Gyeongju.'
},

'GYJ-bomun': {
  intro: [
    'Bomun is a resort lake east of central Gyeongju, developed from the 1970s as the tourist zone for the city, which was a deliberate decision to concentrate hotels and facilities away from the archaeology. It worked: central Gyeongju has almost no high-rise and Bomun has most of the beds.',
    'The lake has a path around it of about seven kilometres, flat, with cherry trees the whole way, which makes it one of the better blossom walks in Korea in early April. There are bicycles for hire, swan boats, and a cluster of attractions including a bird park and a water park.',
    'It is also where Gyeongju World, a theme park, and the Gyeongju Arts Centre are, and the lakeside hotels are the main accommodation for the city. For a visitor the honest value is the walk or cycle round the water, early in the morning or at dusk, and the blossom in April; the rest is infrastructure.'
  ],
  see: [
    { n: 'The lakeside path',
      d: 'Seven flat kilometres with cherry trees the whole way, walkable or cyclable.' },
    { n: 'Cherry blossom in April',
      d: 'Around the whole lake in the first week or two of April, which is one of Korea’s better blossom walks.' },
    { n: 'Bicycles',
      d: 'Hired at the lakeside, and useful for the whole of flat central Gyeongju.' },
    { n: 'Dusk',
      d: 'When the path is lit and the hotels reflect in the water.' },
    { n: 'The hotel cluster',
      d: 'Deliberately concentrated here to keep development off the archaeology in the centre.' },
    { n: 'Gyeongju World',
      d: 'A theme park on the lake, which is what the local families come for.' }
  ],
  when: 'Early April for blossom. Dawn or dusk in any season.',
  stay: 'Two hours.',
  move: 'Six kilometres east of central Gyeongju, on several city bus routes.',
  eat: 'Hotel restaurants, and better food back in the centre.'
},

'GYJ-golgulsa': {
  intro: [
    'Golgulsa is a temple built into a limestone cliff east of Gyeongju, founded in the sixth century by Indian monks according to the temple’s own account, with twelve grottoes cut into the rock face and a relief Buddha carved near the summit. It is the only cave temple complex in Korea.',
    'The grottoes are reached by a path and then by steel steps and ropes up the cliff, which gets steep near the top; the Maaebul, a four-metre seated Buddha carved in relief on the rock face, is at the highest point and is from the Unified Silla period.',
    'The temple is better known now for Sunmudo, a Buddhist martial art that combines meditation with movement and that Golgulsa teaches and performs. It runs templestay programmes centred on it, with training sessions morning and evening, which is the main reason most visitors come and is a genuinely unusual thing to do.'
  ],
  see: [
    { n: 'Sunmudo',
      d: 'A Buddhist martial art taught and performed here, with demonstrations and templestay training.' },
    { n: 'The Maaebul',
      d: 'A four-metre Buddha carved in relief on the cliff face near the summit, from Unified Silla.' },
    { n: 'The grottoes',
      d: 'Twelve cut into the limestone, reached by steel steps and ropes, which get steep near the top.' },
    { n: 'Templestay',
      d: 'With Sunmudo training morning and evening, and the usual meals and services. Unusual and good.' },
    { n: 'The climb',
      d: 'Short but genuinely steep, with ropes on the upper sections. Not for anyone unsure of heights.' },
    { n: 'The view',
      d: 'East towards the coast from the upper grottoes.' }
  ],
  when: 'April to June and September to November.',
  stay: 'Two hours, or a night on templestay.',
  move: 'Twenty kilometres east of Gyeongju on the road to the coast. Bus 100 or 150.',
  eat: 'Temple meals if staying, and nothing else nearby.'
},

'GYJ-oksan-seowon': {
  intro: [
    'Oksan Seowon is a Confucian academy founded in 1572 in a wooded valley north of Gyeongju, built to honour the scholar Yi Eon-jeok, and it is one of nine Korean seowon that UNESCO listed together in 2019. It is also one of the least visited.',
    'A seowon is a private academy that combined a school with a shrine to the scholar it commemorated, and the layout expresses that: a lecture hall, dormitories for students on either side, a library, and the shrine at the back on the highest ground. The arrangement is spare, unpainted and almost domestic in scale.',
    'The setting is the better half. The academy stands beside a stream with rock pools and old pines, with a stone bridge and a pavilion, and in autumn the valley is genuinely beautiful. Independence Hall, Yi Eon-jeok’s own house at Dongnakdang a few hundred metres upstream, is also open and is an excellent small Joseon house.'
  ],
  see: [
    { n: 'The academy buildings',
      d: 'Lecture hall, dormitories, library and shrine, unpainted and spare. UNESCO listed in 2019.' },
    { n: 'The stream',
      d: 'Rock pools, old pines and a pavilion beside the academy, which is why the site was chosen.' },
    { n: 'Dongnakdang',
      d: 'Yi Eon-jeok’s own house a few hundred metres upstream, and an excellent small Joseon residence.' },
    { n: 'The library',
      d: 'Which held several thousand volumes, some of which are now national treasures.' },
    { n: 'Autumn',
      d: 'Late October in the valley, which almost nobody sees because almost nobody comes.' },
    { n: 'Yangdong nearby',
      d: 'The folk village ten minutes away, which makes the obvious pairing.' }
  ],
  when: 'Late October for colour. April to June otherwise.',
  stay: 'An hour.',
  move: 'Twenty-five kilometres north of Gyeongju near Yangdong. A car is easiest.',
  eat: 'Nothing nearby. Gyeongju.'
},

'JEJ-hallasan': {
  intro: [
    'Hallasan is a shield volcano and the highest mountain in South Korea at one thousand nine hundred and forty-seven metres, and Jeju island is essentially the mountain: everything on the island is on its slopes. It last erupted around a thousand years ago and has a crater lake, Baengnokdam, at the summit.',
    'Only two of the seven trails reach the top. Seongpanak is nine and a half kilometres each way with a gentle gradient and takes about nine hours return; Gwaneumsa is eight and a half kilometres, considerably steeper and harder, and is the better walk. Both have cut-off times at the shelters and rangers enforce them.',
    'The vegetation changes with altitude in a way that is unusual in Korea: broadleaf forest, then Korean fir, then low shrub and grass on the summit cone, with over eighteen hundred plant species on the mountain. Cloud sits on the summit a great deal of the time, so the crater lake is a matter of luck; the walk is worth doing regardless.'
  ],
  see: [
    { n: 'Baengnokdam',
      d: 'The summit crater lake, which is in cloud most days. Seeing it is a matter of luck.' },
    { n: 'The Gwaneumsa trail',
      d: 'Eight and a half kilometres, steep, through the best forest and gorge scenery. The better route.' },
    { n: 'The Seongpanak trail',
      d: 'Nine and a half kilometres on an easier grade, which is what most people use.' },
    { n: 'The fir forest',
      d: 'Between about twelve hundred and sixteen hundred metres, dense and specific to this mountain.' },
    { n: 'The cut-off times',
      d: 'Enforced at the shelters, and vary by season. Check them before setting out, not on the mountain.' },
    { n: 'Yeongsil and Eorimok',
      d: 'Shorter trails to Witse-oreum that stop below the summit, and good half-day options.' }
  ],
  when: 'May for azaleas, late October for colour. Winter has heavy snow and shorter cut-offs.',
  stay: 'A full day for the summit.',
  move: 'Buses 181 and 281 from Jeju City to the trailheads. Start at six in the morning.',
  eat: 'Nothing on the mountain beyond the shelter shops. Carry food and water.'
},

'JEJ-seongsan-ilchulbong': {
  intro: [
    'Seongsan Ilchulbong is a tuff cone on the eastern tip of Jeju, one hundred and eighty-two metres high, formed by a shallow-water eruption about five thousand years ago when rising magma met seawater and blew itself apart. The result is a crater nearly six hundred metres across with a rim of jagged rock on three sides and an open grassy bowl inside.',
    'It is a UNESCO World Heritage site, listed in 2007 with the lava tubes and Hallasan, specifically because it is a textbook example of hydrovolcanic eruption and the structure of the deposits is exceptionally well exposed on the sea cliffs.',
    'The name means sunrise peak and that is the reason to climb it: it is a twenty-minute walk up stone steps, the crater faces east over open sea, and the gate opens before dawn. At the foot of the cone, the haenyeo of Seongsan dive and sell what they catch, and there is a diving demonstration on the beach below most mornings.'
  ],
  see: [
    { n: 'Sunrise from the rim',
      d: 'Twenty minutes up stone steps, with the crater and open sea to the east. The gate opens before dawn.' },
    { n: 'The crater',
      d: 'Nearly six hundred metres across, with a jagged rim and a grassy bowl inside.' },
    { n: 'The sea cliffs',
      d: 'Where the eruption deposits are exposed in section, which is why UNESCO listed it.' },
    { n: 'The haenyeo demonstration',
      d: 'On the beach below most mornings, with the divers selling what they bring up.' },
    { n: 'The approach from the north',
      d: 'Along the shore, where the cone rises straight out of the sea. The best angle on it.' },
    { n: 'Udo',
      d: 'The island fifteen minutes offshore, visible from the rim, and an easy half day.' }
  ],
  when: 'Any time. Sunrise, and April for the canola flowers at the foot.',
  stay: 'Two hours.',
  move: 'Eastern tip of Jeju, about an hour from Jeju City by bus 201 or 211.',
  eat: 'Seafood at the village below, including abalone porridge and conch.'
},

'JEJ-olle-trail': {
  intro: [
    'The Jeju Olle Trail is a network of twenty-seven numbered routes totalling about four hundred and twenty-five kilometres, which between them go all the way round the island plus several of the smaller islands. It was started in 2007 by Suh Myung-sook, a former journalist, after she walked the Camino de Santiago.',
    'Olle is a Jeju dialect word for the narrow lane from a main road to a house, and the routes use exactly that: field walls of stacked volcanic stone, farm tracks, coastal paths, village lanes and forest. Each route is fifteen to twenty kilometres, takes four to six hours, and is marked with blue and orange ribbons and a horse figure called Ganse.',
    'The effect of the trail on Jeju has been large: it changed the island from a package destination into a walking one and spawned guesthouses, cafes and stamp booths along every route. Routes 7, 10 and 6 on the south coast and route 14 on the west are usually named as the best; route 10 includes Songaksan and the Sanbangsan coast.'
  ],
  see: [
    { n: 'Route 7',
      d: 'Seogwipo along the south coast, about seventeen kilometres, and the most consistently praised route.' },
    { n: 'Route 10',
      d: 'Over Songaksan and along the Sanbangsan coast, with the best volcanic geology on the trail.' },
    { n: 'The stone walls',
      d: 'Stacked basalt without mortar, built to break the wind, which line most of the inland sections.' },
    { n: 'The stamp booths',
      d: 'At the start, middle and end of each route, with a passport book collected along the way.' },
    { n: 'Route 1 and the eastern routes',
      d: 'Flatter and easier, good for a first day, with Seongsan and the coastal oreum.' },
    { n: 'The guesthouses',
      d: 'Along every route, cheap, often run by former walkers, and part of what the trail created.' }
  ],
  when: 'April to June and September to November. Summer is hot and humid, winter windy.',
  stay: 'One route is a day. Serious walkers take two or three weeks for the whole thing.',
  move: 'Jeju’s bus network reaches every route start and end, which makes point-to-point walking easy.',
  eat: 'Village restaurants and cafes along the routes, which the trail largely created.'
},

'JEJ-manjanggul': {
  intro: [
    'Manjanggul is a lava tube on the eastern side of Jeju, about seven and a half kilometres long, formed between about one hundred and three hundred thousand years ago when the surface of a lava flow solidified while the molten interior drained away, leaving a tunnel.',
    'It is one of the finest lava tube systems anywhere and part of the UNESCO listing. About a kilometre is open to visitors, and the passage is large: up to twenty-three metres wide and thirty high in places, with lava flowlines on the walls marking the levels the flow dropped through, lava stalactites, and rafted blocks on the floor.',
    'At the end of the open section stands a lava column seven and a half metres high, formed where lava poured down from an upper tube into the lower one, which is the tallest known anywhere. The cave is about eleven to twenty-one degrees all year, the floor is wet and uneven, and sections of the tube system have been closed since 2020 for conservation, so check what is open.'
  ],
  see: [
    { n: 'The lava column',
      d: 'Seven and a half metres at the end of the open section, formed by lava falling between two tubes.' },
    { n: 'The scale',
      d: 'Up to twenty-three metres wide and thirty high, which is hard to credit until you are in it.' },
    { n: 'The flowlines',
      d: 'On the walls, marking the levels the molten lava dropped through as it drained.' },
    { n: 'The lava raft and turtle rock',
      d: 'A rafted block on the floor shaped like Jeju island, which the signage makes much of.' },
    { n: 'The temperature',
      d: 'Eleven to twenty-one degrees year round, so a jacket in summer and a good option in August.' },
    { n: 'Checking what is open',
      d: 'Sections have been closed for conservation since 2020. Confirm before travelling.' }
  ],
  when: 'Any time. Good in August for the cool. Closed some Wednesdays for monitoring.',
  stay: 'An hour and a half.',
  move: 'Eastern Jeju near Gimnyeong, about forty minutes from Jeju City by bus 201 then a local connection.',
  eat: 'Small places at the car park, and the Haenyeo Museum nearby has a canteen.'
},

'JEJ-haenyeo': {
  intro: [
    'The haenyeo are the women divers of Jeju, who free-dive without air for abalone, conch, sea urchin and seaweed, and the practice is a UNESCO intangible heritage listing. They work in cold water to depths of ten metres or more, holding their breath for a minute or two at a time, for several hours a day.',
    'It became women’s work for a mixture of reasons: a tax on male divers in the Joseon period, male deaths at sea, and a physiological argument about cold tolerance that is now disputed. For much of the twentieth century they were the main earners in their households, which gave Jeju a social structure unlike the mainland.',
    'There were about twenty-six thousand of them in the 1960s. There are now somewhere under three thousand, and the great majority are over sixty, with a substantial number over eighty. Training schools exist and recruit a handful a year. The Haenyeo Museum at Hado covers it properly, and demonstration dives happen at Seongsan and several villages.'
  ],
  see: [
    { n: 'The Haenyeo Museum',
      d: 'At Hado on the east coast, with equipment, oral histories and film. The best account of it.' },
    { n: 'A demonstration dive',
      d: 'At Seongsan Ilchulbong most mornings, and at several east coast villages.' },
    { n: 'Eating at a haenyeo restaurant',
      d: 'Several villages run their own, serving what was brought up that morning. Abalone porridge above all.' },
    { n: 'The bulteok',
      d: 'Stone windbreaks on the shore where the divers change and warm up, still in use in some villages.' },
    { n: 'The decline',
      d: 'From twenty-six thousand in the 1960s to under three thousand, most of them over sixty.' },
    { n: 'The sumbisori',
      d: 'The whistling exhale as a diver surfaces, which is the sound the practice is known by.' }
  ],
  when: 'Any time. Diving happens most in spring and autumn; less in the coldest and hottest weeks.',
  stay: 'Two hours at the museum, plus a meal.',
  move: 'The museum is at Hado on the east coast, bus 201 then a local connection.',
  eat: 'Abalone porridge and raw conch at a haenyeo-run restaurant, which is the point.'
},

'JEJ-seogwipo': {
  intro: [
    'Seogwipo is the second city of Jeju, on the south coast, about one hundred and eighty thousand people, and it has a better climate than the north: the mountain shelters it from the winter wind and it is several degrees warmer. Tangerines and tea grow on the slopes above it.',
    'The city sits on a coast of cliffs and waterfalls. Cheonjiyeon and Jeongbang falls are both within walking distance of the centre, and Jeongbang drops twenty-three metres directly onto the shore, which makes it one of very few waterfalls in Asia to fall straight into the sea.',
    'Olle route 7 starts here and runs west along the coast, which is the most praised section of the whole trail. The Lee Jung-seob street commemorates the painter who lived here as a refugee during the Korean War in a single rented room, now preserved, and the Saeyeon bridge out to Saeseom island is a good walk at dusk.'
  ],
  see: [
    { n: 'Jeongbang falls',
      d: 'Twenty-three metres falling directly onto the shore, which very few waterfalls in Asia do.' },
    { n: 'Olle route 7',
      d: 'Starting here and running west along the coast. The most praised route on the island.' },
    { n: 'Lee Jung-seob street',
      d: 'With the single room the painter rented as a war refugee, preserved, and a gallery of his work.' },
    { n: 'Saeseom island',
      d: 'Reached by the Saeyeon suspension bridge, with a path round it and the harbour at dusk.' },
    { n: 'The Olle market',
      d: 'In the centre, covered, with tangerines, black pork and a good food section.' },
    { n: 'Submarine and boat trips',
      d: 'To the reefs off Munseom, which has the northernmost soft coral community in the world.' }
  ],
  when: 'April to June and September to November. Warmer than the north of the island year round.',
  stay: 'Three nights.',
  move: 'An hour from Jeju City airport by bus 181 or 182 across the island.',
  eat: 'Black pork, abalone, and galchi, scabbard fish, which the south coast lands.'
},

'JEJ-jusangjeolli': {
  intro: [
    'Jusangjeolli is a cliff of columnar basalt on the south coast of Jeju near Jungmun, where a lava flow cooled into hexagonal and pentagonal columns up to about twenty metres high, standing in ranks against the sea.',
    'The formation runs for about two kilometres along the shore and the columns are unusually regular, which is a function of how evenly the flow cooled. Waves break directly against them, and on a day with any swell the water comes up the face in a way that is worth standing and watching for a while.',
    'There is a boardwalk and viewing platforms along the top, a ticket, and a car park, and it takes about half an hour. It is on every Jeju itinerary, which means coaches, and the only remedy is to be there at nine when it opens. The Yeomiji botanical garden and the Cheonjeyeon falls are both within a few minutes.'
  ],
  see: [
    { n: 'The columns',
      d: 'Hexagonal basalt up to twenty metres high in ranks against the sea, over about two kilometres.' },
    { n: 'A day with swell',
      d: 'When the waves come up the face of the columns, which is the reason to linger.' },
    { n: 'Nine in the morning',
      d: 'When it opens, and before the coaches. The platforms are small and fill quickly.' },
    { n: 'Cheonjeyeon falls',
      d: 'Three tiers a few minutes away, with a suspension bridge over the gorge.' },
    { n: 'Yeomiji garden',
      d: 'A large botanical garden next door, with a glasshouse and a view tower.' },
    { n: 'The regularity',
      d: 'Unusually even columns, which is a function of how uniformly the flow cooled.' }
  ],
  when: 'Any time. Early morning, and a day with some swell.',
  stay: 'Forty minutes.',
  move: 'Jungmun on the south coast, twenty minutes west of Seogwipo by bus.',
  eat: 'Jungmun has restaurants, and Seogwipo is better.'
},

'JEJ-hyeopjae': {
  intro: [
    'Hyeopjae is a beach on the northwest coast of Jeju with white sand made largely of crushed shell rather than volcanic grit, which is why it is pale when most Jeju beaches are grey. The water over it is a bright turquoise in shallow sections and the island of Biyangdo sits a couple of kilometres offshore.',
    'It runs continuously into Geumneung beach next door, giving about a kilometre and a half of sand, with a pine grove behind it where people camp and picnic. It is the best swimming beach on the island and consequently very busy in July and August, when Korean domestic tourism concentrates on about three weeks.',
    'Biyangdo is reachable by ferry in fifteen minutes from Hallim harbour and has a small volcanic cone, a path round the island of about three kilometres, two villages and almost nobody. Hyeopjae is also on Olle route 14, and the Hallim Park with its lava tubes and palm avenues is a few minutes inland.'
  ],
  see: [
    { n: 'The sand',
      d: 'Crushed shell rather than volcanic grit, which is why it is white when the rest of Jeju is grey.' },
    { n: 'Biyangdo',
      d: 'A volcanic islet fifteen minutes offshore with a path round it and almost no visitors.' },
    { n: 'Geumneung next door',
      d: 'Continuous with Hyeopjae, giving a kilometre and a half of sand, and slightly quieter.' },
    { n: 'The pine grove',
      d: 'Behind the beach, with camping and picnicking, and shade which the beach itself has none of.' },
    { n: 'Hallim Park',
      d: 'Inland a few minutes, with lava tubes, palm avenues and a folk village section.' },
    { n: 'Avoiding late July and August',
      d: 'When Korean domestic holidays concentrate and the beach is full.' }
  ],
  when: 'June and September for swimming without the crowd. Avoid late July and August.',
  stay: 'Half a day.',
  move: 'Northwest coast, about forty minutes from Jeju City by bus 202.',
  eat: 'Seafood at Hallim harbour, and a row of cafes behind the beach.'
},

'JEJ-udo': {
  intro: [
    'Udo is an island fifteen minutes by ferry off the eastern tip of Jeju, about six square kilometres, with around sixteen hundred residents. The name means cow island, from its shape, and it is flat except for a single hill, Udobong, at the eastern end.',
    'What makes it worth the ferry is Hagosudong beach, where the sand is made of coral fragments and is almost white, with water over it that is a colour not otherwise available in Korea. The island also has a seaweed and peanut economy: Udo peanuts are a local speciality and turn up in ice cream, makgeolli and everything else.',
    'The island is seventeen kilometres round and can be cycled in two or three hours, or covered by electric scooter, which is what most visitors hire. Udobong at the eastern end is a twenty-minute climb with Jeju and Seongsan Ilchulbong laid out across the water. The haenyeo still work here and several run restaurants.'
  ],
  see: [
    { n: 'Hagosudong beach',
      d: 'Coral sand, almost white, with water a colour not otherwise found in Korea.' },
    { n: 'Udobong',
      d: 'A twenty-minute climb at the eastern end, with Jeju and Seongsan across the water.' },
    { n: 'Cycling round',
      d: 'Seventeen kilometres, flat except the hill, in two or three hours. Bikes and scooters at the pier.' },
    { n: 'Udo peanuts',
      d: 'A local crop that turns up in ice cream, makgeolli and most things sold on the island.' },
    { n: 'The haenyeo restaurants',
      d: 'Several run by the divers themselves, with abalone and conch brought up that morning.' },
    { n: 'Staying overnight',
      d: 'A handful of guesthouses, which means the island after the last ferry leaves.' }
  ],
  when: 'April to June and September to October. The ferry stops in rough weather.',
  stay: 'A day, or one night.',
  move: 'Ferry from Seongsan harbour, fifteen minutes, running through the day.',
  eat: 'Abalone porridge and conch at a haenyeo restaurant, and peanut ice cream.'
},

'JEJ-sangumburi': {
  intro: [
    'Sangumburi is a crater in the middle of eastern Jeju, about six hundred and fifty metres across and a hundred metres deep, and it is a maar: formed by a single explosive eruption where magma met groundwater, which blew out a hole without building much of a cone around it.',
    'That makes it unusual on Jeju, where almost all the three hundred and sixty-odd volcanic hills are scoria cones built up by accumulation. Sangumburi is a hole in flat ground, with the floor well below the surrounding level, and because the crater has its own microclimate it holds several hundred plant species including both temperate and subtropical types on different walls.',
    'You cannot go down into it; there is a rim path and viewing points, and the crater floor is protected. The site is better known now for the silver grass that covers the surrounding plateau, which turns and catches the light from late September through November and is one of the most photographed autumn scenes in Korea.'
  ],
  see: [
    { n: 'The silver grass',
      d: 'Covering the plateau around the crater from late September to November, backlit in the afternoon.' },
    { n: 'The crater',
      d: 'Six hundred and fifty metres across and a hundred deep, blown out of flat ground by one eruption.' },
    { n: 'The microclimate',
      d: 'Several hundred plant species, with temperate species on one wall and subtropical on the other.' },
    { n: 'The rim path',
      d: 'Short and paved. You cannot descend; the floor is protected.' },
    { n: 'Late afternoon',
      d: 'When the low sun comes through the silver grass, which is what the photographs are of.' },
    { n: 'The surrounding oreum',
      d: 'Scoria cones across this part of the island, several climbable in twenty minutes.' }
  ],
  when: 'Late September to November for the silver grass.',
  stay: 'An hour.',
  move: 'Central eastern Jeju, forty minutes from Jeju City by bus 212.',
  eat: 'A canteen at the entrance, and the east coast villages.'
},

'JEJ-cheonjiyeon': {
  intro: [
    'Cheonjiyeon is a waterfall in a gorge at the western edge of Seogwipo, twenty-two metres high into a pool twenty metres deep, reached by a short paved path along a stream from a car park in the city. The name means sky-connected pond.',
    'The gorge is a subtropical plant habitat and that is the official reason the site is protected: the walls carry species including Psilotum nudum and a wild camellia community, and the stream holds the giant mottled eel, Anguilla marmorata, which is a protected species that comes up here from the sea.',
    'It is lit until ten at night, which makes it one of the few Jeju sites you can do in the evening, and the path is flat and short enough to be accessible. Jeongbang falls, which drops directly onto the shore, is twenty minutes east and is the better waterfall; doing both plus Cheonjeyeon makes a reasonable half day.'
  ],
  see: [
    { n: 'The falls',
      d: 'Twenty-two metres into a pool twenty deep, reached by a flat paved path of a few hundred metres.' },
    { n: 'Evening lighting',
      d: 'Lit until ten, which makes this one of few Jeju sites available after dark.' },
    { n: 'The gorge plants',
      d: 'A subtropical community on the walls, including wild camellia, which is why the site is protected.' },
    { n: 'The giant mottled eel',
      d: 'A protected species that comes up this stream from the sea, which the signage explains.' },
    { n: 'Jeongbang falls',
      d: 'Twenty minutes east, dropping directly onto the shore, and the better of the two.' },
    { n: 'Accessibility',
      d: 'Flat and paved throughout, which is unusual among Jeju’s natural sites.' }
  ],
  when: 'Any time. After rain for volume, and evenings for the lighting.',
  stay: 'An hour.',
  move: 'Western edge of Seogwipo, walkable from the centre in twenty minutes.',
  eat: 'Seogwipo Olle market, ten minutes away.'
},

'JEJ-dongmun-market': {
  intro: [
    'Dongmun is the main market of Jeju City, opened in 1945, and it is the best place on the island to eat and to buy what the island produces. It is covered, open until late, and considerably cheaper than the restaurants in the tourist areas.',
    'What is specific to Jeju is in here: hallabong and other tangerine varieties grown on the island; omegi tteok, a rice cake made with foxtail millet; black pork from the native Jeju pig; dried cutlassfish; and a large section of live seafood including abalone, conch and horse mackerel. Hallabong chocolate and peanut products are the standard souvenir.',
    'The food section does prepared dishes to eat standing or at a counter, including raw horse mackerel, grilled abalone, and black pork skewers. There is also a night market section that operates in the evening with cooked food stalls, which is where locals come, and the whole market stays open until about one in the morning.'
  ],
  see: [
    { n: 'The night market section',
      d: 'Cooked food stalls in the evening, where locals eat, running until about one in the morning.' },
    { n: 'Hallabong',
      d: 'The island’s tangerine variety, sold fresh and in a dozen processed forms.' },
    { n: 'Black pork',
      d: 'From the native Jeju pig, sold raw to take away and grilled at the stalls.' },
    { n: 'The live seafood',
      d: 'Abalone, conch and horse mackerel in tanks, much of it brought in by haenyeo.' },
    { n: 'Omegi tteok',
      d: 'A foxtail millet rice cake specific to Jeju, which is the local sweet.' },
    { n: 'The prices',
      d: 'Considerably below the tourist areas, which is the main practical argument for coming.' }
  ],
  when: 'Any time. Evenings for the night market.',
  stay: 'Two hours.',
  move: 'Central Jeju City, walkable from the bus terminal area and ten minutes from the harbour.',
  eat: 'Raw horse mackerel, grilled abalone, black pork skewers and omegi tteok.'
},

'JEJ-camellia-hill': {
  intro: [
    'Camellia Hill is a private garden in the southwest of Jeju, about twenty hectares, holding something over five hundred camellia varieties from eighty countries, which the owner has been planting since 1981. It is one of the largest camellia collections anywhere.',
    'The point of it is the season. Camellias flower in the Korean winter, from about November through to March, which means this garden is at its best precisely when everything else on the island is bare. The oldest trees are around six metres tall and the flowers carpet the paths under them.',
    'Beyond the camellias there is an ecological wetland, a hydrangea section for the summer, a bamboo path and a large area of pampas grass. It is privately run, there is a ticket, and it is a well-made garden rather than a nature site. Combining it with the nearby Osulloc tea museum and the Sanbangsan coast makes a good southwestern day.'
  ],
  see: [
    { n: 'The camellias in winter',
      d: 'Five hundred varieties flowering from November to March, when the rest of the island is bare.' },
    { n: 'The oldest trees',
      d: 'Around six metres tall, with the fallen flowers carpeting the paths beneath them.' },
    { n: 'The hydrangea section',
      d: 'For June and July, which is the garden’s second season.' },
    { n: 'The pampas grass',
      d: 'A large area, best in October, which photographs better than it sounds.' },
    { n: 'Osulloc nearby',
      d: 'A tea museum and plantation a few minutes away, with green tea fields and good ice cream.' },
    { n: 'The wetland',
      d: 'An ecological section at the back of the garden, with a boardwalk and far fewer people.' }
  ],
  when: 'December to March for camellias, June and July for hydrangea, October for the grass.',
  stay: 'An hour and a half.',
  move: 'Southwest Jeju near Andeok, about an hour from Jeju City. A car is easiest.',
  eat: 'A cafe on site, and Osulloc next door.'
},

'JEJ-jeju-stone-park': {
  intro: [
    'Jeju Stone Park is a hundred-hectare site in the middle of the island built around the volcanic rock the island is made of, and around the mythology attached to it. It opened in 2006 after a long construction and it is the most serious cultural site on Jeju and one of the least visited.',
    'The organising story is Seolmundae Halmang, the giant grandmother who in Jeju mythology created the island and her five hundred sons, who became the stone figures scattered across it. The park is laid out as a walk through that narrative, with a museum built into the ground so that almost nothing projects above the landscape.',
    'The collection is stones: dolhareubang, the carved basalt grandfather figures that stood at village gates; volcanic formations brought in from across the island; and a field of several hundred standing stones representing the five hundred sons. There is also a reconstructed Jeju village of thatched stone houses, which is better done than the commercial folk villages.'
  ],
  see: [
    { n: 'The five hundred stones',
      d: 'A field of standing volcanic rocks representing the giant grandmother’s sons, in open ground.' },
    { n: 'The underground museum',
      d: 'Built into the earth so almost nothing projects above the landscape. The best building on Jeju.' },
    { n: 'The dolhareubang',
      d: 'Carved basalt grandfather figures collected from village gates across the island.' },
    { n: 'The reconstructed village',
      d: 'Thatched stone houses with the real construction, better done than the commercial folk villages.' },
    { n: 'The mythology',
      d: 'Seolmundae Halmang and the creation of the island, which the whole layout narrates.' },
    { n: 'How empty it is',
      d: 'A hundred hectares, a serious museum, and almost nobody there. The island’s most overlooked site.' }
  ],
  when: 'Any time. Closed the first Monday of each month. Autumn for the grass and the stone fields.',
  stay: 'Three hours.',
  move: 'Central Jeju near Jocheon, about forty minutes from Jeju City by bus 211 or 212.',
  eat: 'A canteen on site, and nothing else nearby.'
},

'GYN-haeinsa': {
  intro: [
    'Haeinsa is a temple on Gayasan, founded in 802, and it holds the Tripitaka Koreana: the complete Buddhist canon carved onto eighty-one thousand two hundred and fifty-eight woodblocks between 1237 and 1248, during the Mongol invasions, as an act of national supplication.',
    'The blocks are the most complete and accurate version of the Buddhist canon in Chinese characters anywhere, and they are still usable: prints have been taken from them within living memory. Not one has been found with an error, which for over fifty million carved characters is extraordinary.',
    'They are stored in the Janggyeong Panjeon, a set of four plain wooden buildings from the fifteenth century which are the real marvel. They have no climate control of any kind and have kept the blocks dry and insect-free for over five hundred years, using clay floors layered with charcoal, salt and lime, and windows of different sizes on each wall to drive airflow. Attempts to design a modern replacement in the 1970s failed, and the blocks were returned.'
  ],
  see: [
    { n: 'The Janggyeong Panjeon',
      d: 'Four fifteenth-century halls that preserve the blocks with no climate control, by design. UNESCO listed.' },
    { n: 'The ventilation system',
      d: 'Clay floors layered with charcoal, salt and lime, and differently sized windows on each wall.' },
    { n: 'The Tripitaka blocks',
      d: '81,258 of them, carved 1237 to 1248, with no error found in fifty million characters.' },
    { n: 'The 1970s failure',
      d: 'A modern storage building was designed and the blocks deteriorated in it. They were returned here.' },
    { n: 'The approach walk',
      d: 'About a kilometre up a valley through forest, which in late October is the best of it.' },
    { n: 'Templestay',
      d: 'Haeinsa runs one of the oldest programmes in Korea, including the 3am service.' }
  ],
  when: 'Late October for colour, April to June otherwise.',
  stay: 'Two hours, or a night on templestay.',
  move: 'An hour from Daegu by bus to the park gate, then the valley walk.',
  eat: 'Sanchae bibimbap at the restaurants by the gate.'
},

'GYN-tongyeong': {
  intro: [
    'Tongyeong is a port city of about a hundred and twenty thousand on the south coast, on a peninsula surrounded by the Hallyeo waterway, and it was the naval headquarters of Joseon from 1604. Admiral Yi Sun-sin fought his campaigns against the Japanese in these waters, including the battle of Hansan Island in 1592.',
    'It is the best food city on the south coast. Chungmu gimbap, small rice rolls served with squid and radish kimchi, was invented here; the oyster and sea squirt farms in the bay supply most of the country; and the raw fish at the Seoyang and Jungang markets is as good and as cheap as anywhere in Korea.',
    'The city also produced the composer Isang Yun, who has a concert hall and festival here, and the poet Yu Chi-hwan. Dongpirang, a hillside village above the harbour, was due for demolition until residents and artists covered it in murals in 2007, which saved it. A cable car runs up Mireuksan for the best view of the island archipelago.'
  ],
  see: [
    { n: 'The Mireuksan cable car',
      d: 'Up to four hundred and sixty-one metres, with the whole Hallyeo archipelago laid out below.' },
    { n: 'Dongpirang',
      d: 'A hillside village above the harbour, saved from demolition in 2007 by a mural project.' },
    { n: 'The markets',
      d: 'Seoyang and Jungang, with raw fish, oysters and sea squirt at port prices.' },
    { n: 'Chungmu gimbap',
      d: 'Small rice rolls with squid and radish kimchi, invented here, sold all over the harbour front.' },
    { n: 'Sebyeonggwan',
      d: 'The naval headquarters hall of 1605, one of the largest single-storey wooden buildings in Korea.' },
    { n: 'The island ferries',
      d: 'From the harbour out to Somaemuldo, Yeonhwado and others, which is the real reason to be here.' }
  ],
  when: 'April to June and September to November. Oyster season runs November to March.',
  stay: 'Two or three nights.',
  move: 'Four hours from Seoul by express bus, or ninety minutes from Busan.',
  eat: 'Chungmu gimbap, raw fish, oysters in winter, and honey bread from the harbour bakeries.'
},

'GYN-hallyeo-waterway': {
  intro: [
    'The Hallyeosudo is the stretch of sheltered water along the south coast between Yeosu and Geoje, scattered with something over four hundred islands, and it was Korea’s first national park, designated in 1968. It is a marine park rather than a land one and the islands range from substantial to bare rock.',
    'The water is sheltered because the islands break the swell, which is why this was the Joseon navy’s base and why Yi Sun-sin fought here: he knew the channels and the Japanese fleet did not. It is now an aquaculture coast, with oyster and sea squirt rafts filling the bays and mussel ropes on long lines.',
    'The way to see it is the ferries. Routes run from Tongyeong, Geoje and Yeosu out to dozens of inhabited islands, and several of the smaller ones are extraordinary: Somaemuldo, with a tidal causeway to a lighthouse islet; Yeonhwado, with a coastal ridge walk; and Maemuldo. The cable cars at Tongyeong and Sacheon both give the overview.'
  ],
  see: [
    { n: 'Somaemuldo',
      d: 'A small island with a tidal causeway to Deungdaedo and its lighthouse, crossable at low water.' },
    { n: 'Yeonhwado',
      d: 'A ridge walk along the spine of the island with cliffs on both sides and a suspension bridge.' },
    { n: 'The ferries',
      d: 'From Tongyeong, Geoje and Yeosu to dozens of islands. The only real way to see the park.' },
    { n: 'The aquaculture',
      d: 'Oyster and sea squirt rafts filling the bays, which is what this coast now does for a living.' },
    { n: 'The Tongyeong cable car',
      d: 'Up Mireuksan for the overview of the whole archipelago.' },
    { n: 'Hansan Island',
      d: 'Where Yi Sun-sin won in 1592, with a shrine and the naval headquarters site.' }
  ],
  when: 'April to June and September to November. Ferries cancel in rough weather and fog.',
  stay: 'Three nights, using Tongyeong as a base.',
  move: 'Ferries from Tongyeong, Geoje and Yeosu. Timetables are seasonal and worth checking locally.',
  eat: 'Oysters, sea squirt and raw fish on whichever island you land on.'
},

'GYN-geoje': {
  intro: [
    'Geoje is the second largest island in Korea, joined to the mainland by bridges, and its economy is shipbuilding: two of the world’s largest shipyards are here and the island’s population of about two hundred and fifty thousand is largely built around them. The yards are visible from most of the northern coast.',
    'The southern half is a different place: a coast of headlands and small bays inside the Hallyeo park, with Windy Hill, a grass headland with a windmill, and Hakdong beach, which is pebble rather than sand, made of black stones that the sea moves audibly. Oedo Botania, a private island garden, is reached by ferry from several harbours.',
    'The island also holds the Geoje POW Camp Historic Park, on the site of a camp that held about a hundred and seventy thousand North Korean and Chinese prisoners during the Korean War and which saw a serious uprising in 1952 in which the American camp commander was taken hostage. The museum is substantial and almost unvisited by foreigners.'
  ],
  see: [
    { n: 'Oedo Botania',
      d: 'A private island garden reached by ferry, subtropical, and the island’s main draw.' },
    { n: 'Windy Hill',
      d: 'A grass headland with a windmill above the sea, on the southern coast.' },
    { n: 'The POW camp park',
      d: 'On the site of a camp that held 170,000 prisoners, with a serious museum and the 1952 uprising.' },
    { n: 'Hakdong beach',
      d: 'Black pebbles rather than sand, which the sea moves with a noise you can hear from the road.' },
    { n: 'Maemuldo and Somaemuldo',
      d: 'Islands reached by ferry from Geoje’s southern harbours, with the lighthouse causeway.' },
    { n: 'The shipyards',
      d: 'Two of the world’s largest, visible along the north coast, and the island’s real economy.' }
  ],
  when: 'April to June and September to November.',
  stay: 'Two nights.',
  move: 'Forty minutes from Busan across the Geoga bridge, or ferries from Tongyeong.',
  eat: 'Raw fish and sea squirt, plus mulhoe, a cold raw fish soup, in summer.'
},

'GYN-namhae': {
  intro: [
    'Namhae is an island off the south coast joined by a bridge, mountainous and terraced, with a coastline of small bays and a population of about forty thousand, most of them farming and fishing. It is the quietest of the three big southern islands and the prettiest.',
    'Gacheon Darangyi village is the thing to see: a hillside of about a hundred terraced rice paddies dropping to the sea in steps so narrow that some are a single row wide, worked by hand because nothing mechanical can get onto them. The terraces are a national scenic site and the path down through them to the shore is the best walk on the island.',
    'There is also the German Village, built in the 2000s for Koreans returning from Germany, where many went as miners and nurses in the 1960s and 1970s under a labour agreement; the houses are in German style and some run guesthouses. Boriam, a hermitage near the top of Geumsan, is reached by a steep climb and looks out over the whole archipelago.'
  ],
  see: [
    { n: 'Gacheon Darangyi',
      d: 'A hundred rice terraces dropping to the sea, some a single row wide, worked entirely by hand.' },
    { n: 'Boriam',
      d: 'A hermitage near the top of Geumsan, with the whole southern archipelago laid out below it.' },
    { n: 'The German Village',
      d: 'Built for Koreans returning from work in Germany in the 1960s and 70s, with guesthouses.' },
    { n: 'Sangju Eunmorae beach',
      d: 'A curved bay of fine pale sand on the south coast, the best beach on the island.' },
    { n: 'The coast road',
      d: 'Round the island past bays and terraces, about a hundred kilometres, and almost traffic-free.' },
    { n: 'The Noryang strait',
      d: 'Where Yi Sun-sin was killed in the final battle of 1598, with a shrine on the shore.' }
  ],
  when: 'June for green terraces, late September for gold. April to November generally.',
  stay: 'Two nights.',
  move: 'Four hours from Seoul by bus, or an hour and a half from Busan. A car helps considerably.',
  eat: 'Myeolchi ssambap, anchovies wrapped in leaves with rice, which is the island dish.'
},

'GYN-tongdosa': {
  intro: [
    'Tongdosa was founded in 646 and it is the first of the three jewel temples of Korean Buddhism, the one representing the Buddha himself, because it holds relics brought from India by the monk Jajang: a robe, a begging bowl and a piece of skull bone.',
    'Because the relics are present, the main hall has no Buddha statue in it. Instead the altar faces a window onto the Geumgang Gyedan, the diamond platform, a stone stupa outside in which the relics are enshrined, and worshippers bow towards that. It is the most interesting arrangement in any Korean temple.',
    'The complex is large, with around sixty-five buildings including nineteen hermitages scattered up the valley behind, and the approach is a kilometre-long walk through old pines along a stream. The temple museum holds about thirty thousand objects including a substantial collection of Buddhist painting, and templestay programmes run here.'
  ],
  see: [
    { n: 'The main hall with no Buddha',
      d: 'The altar faces a window onto the relic stupa outside, because the Buddha himself is present.' },
    { n: 'The Geumgang Gyedan',
      d: 'The stone platform enshrining the relics brought from India in the seventh century.' },
    { n: 'The pine approach',
      d: 'A kilometre along a stream through old pines, which is part of the experience.' },
    { n: 'The temple museum',
      d: 'Around thirty thousand objects, with one of the best Buddhist painting collections in Korea.' },
    { n: 'The hermitages',
      d: 'Nineteen of them up the valley behind, several walkable, and almost all empty of visitors.' },
    { n: 'Early spring',
      d: 'When the plum trees in the courtyards flower, which is the temple’s own season.' }
  ],
  when: 'March for plum blossom, late October for colour.',
  stay: 'Two hours, or a night on templestay.',
  move: 'Forty minutes from Busan by bus to Tongdosa, on the Gyeongju road.',
  eat: 'Sanchae bibimbap and temple food at the restaurants by the gate.'
},

'GYN-jinju': {
  intro: [
    'Jinju is a city of about three hundred and fifty thousand on the Nam river, and its fortress was the site of two of the hardest battles of the Japanese invasions. In October 1592 a Korean garrison of under four thousand held off about thirty thousand Japanese troops; in June 1593 a second siege took the fortress and about sixty thousand soldiers and civilians were killed.',
    'The fortress walls stand above the river with pavilions on them, including Chokseongnu, a large wooden pavilion that was a command post. The Nongae shrine commemorates a kisaeng who, after the second siege, lured a Japanese commander onto a rock at the river’s edge and threw herself into the water with him.',
    'The city holds the Jinju Lantern Festival each October, which grew out of the practice of floating lanterns on the river during the siege to signal and to block Japanese crossings, and it fills the Nam river with illuminated figures. Jinju is also known for its bibimbap, which is served with raw beef and a clear broth, and for its silk.'
  ],
  see: [
    { n: 'Jinjuseong',
      d: 'The fortress walls above the river, with Chokseongnu pavilion and the 1592 and 1593 siege sites.' },
    { n: 'The Lantern Festival',
      d: 'Each October, filling the Nam river with illuminated figures, descended from the siege practice.' },
    { n: 'The Nongae shrine',
      d: 'To the kisaeng who took a Japanese commander into the river with her after the second siege.' },
    { n: 'Jinju National Museum',
      d: 'Inside the fortress, focused on the Imjin war, and the best account of those campaigns anywhere.' },
    { n: 'Jinju bibimbap',
      d: 'Served with raw beef and a clear broth on the side, which is distinct from the Jeonju version.' },
    { n: 'Jinyangho lake',
      d: 'West of the city, with a path and a view back towards the mountains.' }
  ],
  when: 'October for the Lantern Festival. April to November otherwise.',
  stay: 'One night.',
  move: 'Three and a half hours from Seoul by bus, ninety minutes from Busan.',
  eat: 'Jinju bibimbap, and the local naengmyeon which is also distinct.'
},

'GYN-oedo': {
  intro: [
    'Oedo Botania is a small island off the southern coast of Geoje, about fourteen hectares, which a couple named Lee Chang-ho and Choi Ho-sook bought in 1969 after sheltering there from a storm while fishing and then spent the next thirty years turning into a garden.',
    'They planted something over three thousand species, most of them subtropical, which survive because the island sits in the warm current and almost never frosts: palms, cacti, camellias, cycads and large areas of formal planting, laid out on terraces climbing from the harbour with views out over the water at every level.',
    'It opened to visitors in 1995 and now receives a very large number of them, arriving by ferry from several harbours on Geoje and Tongyeong. The visit is tightly scheduled: you have about ninety minutes on the island before the boat leaves, which is enough for the main route and not much more. Nobody lives on the island now except staff.'
  ],
  see: [
    { n: 'The terraced formal gardens',
      d: 'Climbing from the harbour, with views over the water at every level.' },
    { n: 'The subtropical planting',
      d: 'Palms, cycads and cacti that survive because the warm current keeps the island frost-free.' },
    { n: 'The founders’ story',
      d: 'A couple bought the island in 1969 after sheltering from a storm, and planted it for thirty years.' },
    { n: 'The camellia walk',
      d: 'Which flowers in the winter months when the ferries are least busy.' },
    { n: 'The ninety minutes',
      d: 'All you get before the boat leaves. Walk briskly and skip the gift shop.' },
    { n: 'Haegeumgang',
      d: 'A rock formation on the way, which the ferries circle before landing.' }
  ],
  when: 'April to June and September to November. Ferries cancel in rough weather.',
  stay: 'Ninety minutes on the island, half a day in total.',
  move: 'Ferries from Jangseungpo, Gujora and Dojangpo on Geoje, and from Tongyeong.',
  eat: 'A cafe on the island, and better at the harbour you left from.'
},

'GYN-upo': {
  intro: [
    'Upo is the largest natural inland wetland in South Korea, in Changnyeong county, about two and a half square kilometres of marsh formed about a hundred and forty thousand years ago in the floodplain of the Nakdong river. It is a Ramsar site and it survived because an attempt to drain it for farmland in the 1930s failed.',
    'It holds something over fifteen hundred species including around two hundred birds, and it is a significant wintering site for ducks, geese and swans. In summer the surface is largely covered by water chestnut, lotus and water lily, which makes it look like a meadow rather than a lake.',
    'Its other distinction is the crested ibis, Nipponia nippon, which went extinct in Korea in 1979 and has been reintroduced here from Chinese stock since 2008, with the first wild releases in 2019. There is a restoration centre at the wetland. A path of about eight kilometres runs round the marsh and is best at dawn, with a bicycle route alongside.'
  ],
  see: [
    { n: 'Dawn over the marsh',
      d: 'Mist on the water with the birds coming off it, which is the reason to be there at six.' },
    { n: 'The crested ibis',
      d: 'Extinct in Korea in 1979, reintroduced here from 2008, with a restoration centre at the wetland.' },
    { n: 'The winter wildfowl',
      d: 'Ducks, geese and swans in numbers from November to February.' },
    { n: 'The summer surface',
      d: 'Covered in water chestnut, lotus and lily, which makes the marsh look like a meadow.' },
    { n: 'The circuit path',
      d: 'About eight kilometres round the wetland, flat, with a bicycle route alongside.' },
    { n: 'The 1930s drainage failure',
      d: 'Which is the only reason this survived when almost every other Korean wetland was converted.' }
  ],
  when: 'November to February for wildfowl, July and August for the lotus. Dawn in any season.',
  stay: 'Half a day.',
  move: 'An hour from Daegu or Busan to Changnyeong, then a local bus or taxi.',
  eat: 'Small places in Changnyeong town.'
},

'GYN-gaya-tombs': {
  intro: [
    'The Gaya confederacy was a group of small states in the Nakdong river basin from roughly the first to the sixth century, between Silla and Baekje, and it has left almost no written record of its own: what is known comes from the tombs. UNESCO listed seven Gaya tomb groups together in 2023.',
    'Gimhae was the centre of Geumgwan Gaya, the leading state in the early period, and the Daeseong-dong tomb group there has produced iron armour, horse trappings, bronze mirrors and a great deal of imported material from Japan and China, which is the evidence that Gaya ran an iron and trade economy across the strait.',
    'The Gimhae National Museum is built around that material and is unusually good: it covers the iron technology, which was advanced, and the trade links, which complicate the standard account of early Korean history. The tomb mounds themselves are in a park beside it, and the Daeseong-dong site museum preserves excavated burials in situ under cover.'
  ],
  see: [
    { n: 'Gimhae National Museum',
      d: 'Built around the Gaya material: iron armour, horse gear and imported trade goods. Very good.' },
    { n: 'The Daeseong-dong tombs',
      d: 'In a park beside the museum, with excavated burials preserved in situ under cover.' },
    { n: 'The iron',
      d: 'Gaya ran an advanced iron economy and exported it, which is the reason the confederacy mattered.' },
    { n: 'The Japanese material',
      d: 'In the tombs, evidencing trade across the strait, which complicates the standard narratives.' },
    { n: 'The tomb of King Suro',
      d: 'The legendary founder of Geumgwan Gaya, with an adjacent shrine still maintained by the Kim clan.' },
    { n: 'Daegaya at Goryeong',
      d: 'An hour north, with a larger hilltop tomb field and its own museum, also UNESCO listed.' }
  ],
  when: 'Any time. The museums are closed some Mondays.',
  stay: 'Three hours.',
  move: 'Gimhae is twenty minutes from Busan on the light rail from Sasang.',
  eat: 'Gimhae has a good traditional market, and Busan is twenty minutes away.'
},

'GYN-miryang': {
  intro: [
    'Miryang is a small city between Busan and Daegu, and it is best known abroad as the title of a Lee Chang-dong film, and in Korea for Yeongnamnu, a pavilion on a cliff above the Miryang river that is one of the three great pavilions of the south.',
    'The pavilion dates in its current form from 1844 and stands on a rock terrace with the river below and the mountains beyond, with a set of attached smaller buildings and a long history of poetry written there. Below it is the Arang shrine, to a girl of local legend who was killed resisting an assault and whose story is attached to the site.',
    'The city also holds Eoreumgol, the ice valley, a slope on Jaeyaksan where cold air emerging from a boulder field produces ice in June and July and runs warm in winter, which is a genuine thermal phenomenon and a local curiosity; and Pyochungsa, a temple with a monument to the warrior monk Yujeong who led monastic troops against the Japanese invasion.'
  ],
  see: [
    { n: 'Yeongnamnu',
      d: 'A pavilion of 1844 on a cliff above the river, counted among the three great pavilions of the south.' },
    { n: 'Eoreumgol',
      d: 'A boulder slope that produces ice in June and July and runs warm in winter. A real phenomenon.' },
    { n: 'Pyochungsa',
      d: 'A temple honouring the monk Yujeong, who raised monastic troops against the 1592 invasion.' },
    { n: 'The Arang shrine',
      d: 'Below the pavilion, to a girl of local legend, with a path along the river.' },
    { n: 'Manggyeongsan',
      d: 'Above the city, with a short climb and a view over the river plain.' },
    { n: 'Miryang gangbyeon',
      d: 'The riverside path below the cliff, which the whole town walks in the evening.' }
  ],
  when: 'June and July for the ice valley, April to November otherwise.',
  stay: 'One night.',
  move: 'KTX from Seoul in two and a half hours, or forty minutes from Busan.',
  eat: 'Miryang dwaeji gukbap, pork soup with rice, which this area is known for.'
},

'GYN-sacheon': {
  intro: [
    'Sacheon is a city on the south coast with a cable car that is unusual in design: it runs two and a half kilometres from the mainland across open water to Choto island and then up Mount Gakhwa, which means a long section where the cabins are suspended above the sea rather than over land.',
    'Some of the cabins have glass floors, which is the thing most visitors book. The run from the sea station up the mountain gives a view over the Hallyeo waterway, the Samcheonpo bridges and a scatter of islands, and at the top there is a path and viewing platform.',
    'The bridges below are worth noticing: the Samcheonpo Daegyo links a chain of islands between Sacheon and Namhae in five spans, and driving them is one of the better short coastal drives in Korea. Sacheon itself was also the site of a 1592 naval battle in which Yi Sun-sin first used the turtle ship, and there is a memorial at Seonjin.'
  ],
  see: [
    { n: 'The over-sea section',
      d: 'The cable car crosses open water to Choto island, with glass-floored cabins available.' },
    { n: 'The summit view',
      d: 'Over the Hallyeo waterway, the island chain and the Samcheonpo bridges.' },
    { n: 'The Samcheonpo bridges',
      d: 'Five spans linking islands between Sacheon and Namhae. One of the better short coastal drives.' },
    { n: 'Choto island',
      d: 'The middle station, with a short walk and a beach, which most riders skip.' },
    { n: 'The turtle ship memorial',
      d: 'At Seonjin, where Yi Sun-sin first used the armoured ship in 1592.' },
    { n: 'Sunset',
      d: 'From the summit station, which is when to book the ride.' }
  ],
  when: 'April to November. The cable car closes in high wind.',
  stay: 'Two hours.',
  move: 'Four hours from Seoul by bus, or an hour from Jinju. The cable car base is at Sacheon harbour.',
  eat: 'Raw fish at Samcheonpo harbour, and jaeppi, a local fish soup.'
},

'GYG-suwon-hwaseong': {
  intro: [
    'Hwaseong is a fortress wall round the old centre of Suwon, five point seven kilometres long, built between 1794 and 1796 by King Jeongjo. He built it because he intended to move the capital here, partly to be near his father’s tomb and partly to escape the court factions in Seoul; he died in 1800 and the move never happened.',
    'It is the most sophisticated piece of military architecture in Korea, and unusually it is fully documented: the Hwaseong Seongyeok Uigwe, a construction record published in 1801, records the design, the materials, the costs and the names and wages of the workers, who were paid rather than conscripted, which was new.',
    'UNESCO listed it in 1997. The wall is walkable in full in about two and a half hours, with four main gates, bastions, floodgates over a stream, command posts and a signal beacon platform. Haenggung, the temporary palace inside, has been reconstructed, and the whole circuit is lit at night.'
  ],
  see: [
    { n: 'Walking the full wall',
      d: 'Five point seven kilometres in about two and a half hours, past gates, bastions and command posts.' },
    { n: 'Hwahongmun',
      d: 'The north floodgate, where seven arches carry the wall over a stream, which is the best single structure.' },
    { n: 'Seojangdae',
      d: 'The western command post on the high ground, with the whole circuit and the city below.' },
    { n: 'Haenggung',
      d: 'The temporary palace inside the walls, reconstructed, where Jeongjo stayed on his visits.' },
    { n: 'The construction record',
      d: 'Published in 1801, documenting design, cost and the workers’ names and wages. Unusually complete.' },
    { n: 'The night lighting',
      d: 'The whole circuit lit, which makes an evening walk a different and better experience.' }
  ],
  when: 'April to June and September to November. Evenings for the lit wall.',
  stay: 'Three hours.',
  move: 'Suwon station on line 1 from Seoul, then a short bus, or Suwon KTX in thirty minutes.',
  eat: 'Suwon galbi, beef ribs, which the city is known for, at the restaurants near Paldalmun.'
},

'GYG-namhansanseong': {
  intro: [
    'Namhansanseong is a mountain fortress about twenty-five kilometres southeast of Seoul, with a wall of roughly twelve kilometres running along a ridge at four to five hundred metres, enclosing a bowl of high ground with a town inside it. There has been a fortification here since the seventh century and the present walls are largely seventeenth century.',
    'Its significance is 1636. When the Qing invaded, King Injo retreated here with his court and about thirteen thousand troops and held out for forty-seven days through the winter before surrendering, because the food ran out and no relief came. The surrender at Samjeondo, where he performed three prostrations before the Qing emperor, is one of the lowest points in Korean dynastic history.',
    'UNESCO listed it in 2014. The wall is walkable in full in about four hours, and the enclosed bowl holds a village, a temporary palace, several temples and a large number of restaurants, because it is also the nearest proper mountain walk to Seoul and the whole city comes here at weekends.'
  ],
  see: [
    { n: 'The full circuit',
      d: 'About twelve kilometres along the ridge in four hours, with gates, secret gates and command posts.' },
    { n: 'Sueojangdae',
      d: 'The western command post, with the best view back towards Seoul.' },
    { n: 'The temporary palace',
      d: 'Reconstructed inside the walls, where Injo held out for forty-seven days in the winter of 1636.' },
    { n: 'The village inside',
      d: 'With dozens of restaurants, which is what the Seoul weekend crowd comes up for.' },
    { n: 'The south gate approach',
      d: 'A short steep climb from Sanseong station, which is the easiest way in.' },
    { n: 'Weekdays',
      d: 'The weekend crowd is substantial. A Tuesday on the wall is nearly solitary.' }
  ],
  when: 'April to June and late October. Weekdays for quiet.',
  stay: 'Half a day.',
  move: 'Sanseong station on line 8, then a short bus or a twenty-minute climb.',
  eat: 'The village inside the walls, which does baeksuk, whole boiled chicken, and pajeon.'
},

'GYG-nami-island': {
  intro: [
    'Nami is a half-moon-shaped island of about four hundred and sixty thousand square metres in the Bukhan river, formed when the Cheongpyeong dam flooded the valley in 1944 and left a hill standing as an island. It is named after a fifteenth-century general whose grave is said to be there.',
    'It was bought and planted from 1965 by a former Bank of Korea governor, with avenues of metasequoia, gingko, birch and pine, which is what the island now is: tree-lined straight avenues and gardens over a flat interior, with a shore path round the outside.',
    'Its fame comes from Winter Sonata, a 2002 television drama shot here that was enormously popular across Asia, and the island has been a pilgrimage site for that audience ever since. The metasequoia avenue is the shot everybody wants. It declared itself the Naminara Republic in 2006 as a marketing exercise, issues its own stamps and visas, and takes itself about half seriously.'
  ],
  see: [
    { n: 'The metasequoia avenue',
      d: 'The island’s signature, from Winter Sonata, and best in autumn or with snow.' },
    { n: 'The gingko avenue',
      d: 'Yellow in late October, and less photographed than the metasequoia.' },
    { n: 'Autumn and winter',
      d: 'Late October for colour, and snow for the look the drama made famous.' },
    { n: 'The zipwire',
      d: 'From the mainland to the island, eighty metres up and nearly a kilometre long, as an alternative to the ferry.' },
    { n: 'The shore path',
      d: 'Round the outside of the island, with the river on one side, and much quieter than the avenues.' },
    { n: 'First or last ferry',
      d: 'The island is very busy in the middle of the day and almost empty either side.' }
  ],
  when: 'Late October for colour, January for snow.',
  stay: 'Three hours.',
  move: 'Gapyeong station on the ITX from Seoul in an hour, then a shuttle and the ferry.',
  eat: 'Restaurants on the island, and dakgalbi in Gapyeong town.'
},

'GYG-joseon-tombs': {
  intro: [
    'The Joseon dynasty buried its kings and queens in forty tomb complexes around Seoul and Gyeonggi province, and UNESCO listed all of them together in 2009. They cover five hundred years, from 1408 to 1966, and the layout barely changed across that time, which is part of why they were listed.',
    'A royal tomb is a landscape rather than a building. A grassed burial mound sits on high ground backed by a hill, with a stone platform, guardian figures, a shrine hall and a ceremonial gate below it, and the whole thing is set in forest chosen and maintained for geomantic reasons. The forests around them are now among the oldest in the metropolitan area.',
    'Seolleung and Jeongneung in Gangnam are the most accessible, in a wood surrounded by office towers; Donggureung in Guri holds nine tombs including the dynasty founder Taejo; and Yeongneung in Yeoju holds Sejong, who commissioned the Korean alphabet. Almost nobody visits them, which given what they are is remarkable.'
  ],
  see: [
    { n: 'Seolleung and Jeongneung',
      d: 'In Gangnam, two tombs in old woodland surrounded by office towers. The most accessible pair.' },
    { n: 'Donggureung',
      d: 'Nine tombs in Guri, including the dynasty founder Taejo, in a large forest.' },
    { n: 'Yeongneung',
      d: 'Sejong’s tomb at Yeoju, with a reconstruction of his astronomical instruments in the grounds.' },
    { n: 'The forests',
      d: 'Protected for five hundred years for geomantic reasons, now the oldest woodland near Seoul.' },
    { n: 'The standard layout',
      d: 'Mound, stone platform, guardian figures, shrine hall and gate, essentially unchanged across 500 years.' },
    { n: 'How quiet they are',
      d: 'Forty UNESCO-listed sites around a city of ten million, and almost nobody in them.' }
  ],
  when: 'April to June and late October. Closed Mondays.',
  stay: 'An hour and a half each.',
  move: 'Seolleung station on lines 2 and 9 for the Gangnam pair. Others by bus or car.',
  eat: 'Whatever is near. Gangnam for Seolleung.'
},

'GYG-korean-folk-village': {
  intro: [
    'The Korean Folk Village at Yongin opened in 1974 on about ninety-nine hectares, and it holds around two hundred and seventy reconstructed or relocated buildings representing the regional house types of the late Joseon period, from provincial governors’ residences down to thatched farmhouses.',
    'It is a reconstruction rather than a surviving village, which is the main thing to be clear about; Hahoe and Yangdong are the real ones. What this does that they cannot is show the whole range at once, with interiors furnished, craftsmen working, and the farming, weaving and brewing demonstrated.',
    'It is also a very heavily used film and television location, so a great deal of Korean historical drama was shot here and visitors who know those shows recognise specific buildings. There are scheduled performances through the day: a farmers’ music and dance troupe, tightrope walking, equestrian martial arts and a traditional wedding, and those are the reason to time a visit rather than wander.'
  ],
  see: [
    { n: 'The regional house types',
      d: 'Around 270 buildings covering the whole range from governors’ residences to thatched farmhouses.' },
    { n: 'The performances',
      d: 'Farmers’ music, tightrope walking, equestrian martial arts and a wedding, on a fixed daily schedule.' },
    { n: 'The craftsmen',
      d: 'Working potters, blacksmiths, paper makers and brewers, with the processes actually running.' },
    { n: 'The drama locations',
      d: 'A great deal of Korean historical television was shot here, and the buildings are recognisable.' },
    { n: 'The market street',
      d: 'With traditional food, including makgeolli brewed on site and pajeon.' },
    { n: 'Hahoe and Yangdong instead',
      d: 'If you want a real surviving village. This shows the range; those show the thing itself.' }
  ],
  when: 'April to June and September to November. Check the performance schedule before going.',
  stay: 'Half a day.',
  move: 'Suwon station then a direct shuttle bus, or an hour from Seoul by car.',
  eat: 'The market street inside, which does proper Korean food rather than theme park food.'
},

'GYG-ganghwa': {
  intro: [
    'Ganghwa is an island at the mouth of the Han river, joined to the mainland by bridges, and it faces North Korea across a narrow channel: the far bank visible from the northern shore is the North, two kilometres away, and the whole north coast is wired and patrolled.',
    'The island has been a refuge for Korean governments under attack for a thousand years. The Goryeo court moved here in 1232 to escape the Mongols and stayed for thirty-nine years; the Joseon court came in 1636; and the French and Americans both attacked the island in 1866 and 1871 in punitive expeditions, which left fortifications along the shore.',
    'It also holds one of the largest concentrations of dolmens in the world, listed by UNESCO in 2000, with the Bugeun-ri dolmen being the largest in South Korea at about fifty tonnes. Jeondeungsa, a temple inside a fortress wall, and the Ganghwa hwamunseok sedge mat tradition are the other things to see.'
  ],
  see: [
    { n: 'The dolmens',
      d: 'UNESCO listed, with the Bugeun-ri capstone at about fifty tonnes, the largest in South Korea.' },
    { n: 'The northern shore',
      d: 'North Korea two kilometres across the channel, with observation points and a wired coast.' },
    { n: 'Jeondeungsa',
      d: 'A temple inside a fortress wall, founded in the fourth century, with naked figures carved in the eaves.' },
    { n: 'The shore fortifications',
      d: 'Gwangseongbo and others, from the French and American attacks of 1866 and 1871.' },
    { n: 'Manisan',
      d: 'With Chamseongdan, a stone altar said to have been built by the mythical founder Dangun.' },
    { n: 'Hwamunseok',
      d: 'The island’s sedge mat weaving tradition, with a dedicated centre and workshops.' }
  ],
  when: 'April to June and September to November.',
  stay: 'A day, or one night.',
  move: 'Ninety minutes from Seoul by bus 3000 from Sinchon, or by car over the bridges.',
  eat: 'Ganghwa is known for its ginseng, turnip kimchi and eel. The eel restaurants are at Deokjin.'
},

'GYG-yangpyeong': {
  intro: [
    'Dumulmeori is the confluence of the Namhan and Bukhan rivers at Yangpyeong, where they join to become the Han, and the name means head of two waters. It is about an hour east of Seoul and it is one of the most photographed spots in the metropolitan area.',
    'The scene is a willow tree on a spit of land with the water on both sides and hills behind, with reeds and lotus beds in front of it, and it is at its best in the early morning when mist sits on the water. It has been a standard photography and film location for decades.',
    'The area is a water protection zone for Seoul’s supply, which is why it has not been built on, and the Semiwon lotus garden next door is a large constructed wetland of lotus ponds that was made as part of the water filtration arrangement and opened to the public. Lotus flowers from July to August; the reeds and mist are better in autumn.'
  ],
  see: [
    { n: 'Dawn mist',
      d: 'On the water with the willow in silhouette, which is what every photograph of this place is.' },
    { n: 'The willow',
      d: 'On the spit at the confluence, four hundred years old, and the subject of the scene.' },
    { n: 'Semiwon',
      d: 'A large lotus garden next door, built as part of the water filtration works, with ponds and walkways.' },
    { n: 'The lotus season',
      d: 'July and August at Semiwon, when the whole garden flowers.' },
    { n: 'The autumn reeds',
      d: 'October and November at the confluence, with better mist and fewer people.' },
    { n: 'The bicycle path',
      d: 'The Seoul to Busan river route runs through here, and the Yangpyeong section is among the best of it.' }
  ],
  when: 'Dawn in any season. July and August for lotus, October for reeds and mist.',
  stay: 'Two hours.',
  move: 'Yangsu station on the Gyeongui-Jungang line from Seoul, then a short walk.',
  eat: 'Yangpyeong is known for its beef. Restaurants near the station.'
},

'GYG-paju-book-city': {
  intro: [
    'Paju Book City is a planned development about forty kilometres northwest of Seoul, close to the DMZ, built from the late 1990s to house the Korean publishing industry in one place: printers, binders, distributors, publishers’ offices and bookshops, with around two hundred and fifty companies on the site.',
    'What makes it worth a visit is the architecture. Each building was commissioned individually under a shared masterplan with strict guidelines about materials and relationship to the landscape, and the result is a concentration of contemporary Korean and international architecture that has no equivalent anywhere else in the country. Several buildings are open to the public.',
    'Forest of Wisdom, in the Asia Publication Culture Centre, is a reading hall with shelves rising the full height of the building, filled with donated collections, open twenty-four hours and free. There is also a children’s book museum, a typography museum, dozens of cafes and a great many discount bookshops selling publishers’ overstock.'
  ],
  see: [
    { n: 'Forest of Wisdom',
      d: 'A reading hall with full-height shelves of donated books, free, open round the clock.' },
    { n: 'The architecture',
      d: 'Each building individually commissioned under a shared masterplan. The best concentration in Korea.' },
    { n: 'The discount bookshops',
      d: 'Publishers’ overstock at large reductions, which is why Korean readers come out here.' },
    { n: 'Mimesis Art Museum',
      d: 'By Alvaro Siza, a curved concrete building lit entirely by indirect daylight.' },
    { n: 'The typography museum',
      d: 'On Korean type design and the development of hangul in print.' },
    { n: 'Heyri Art Valley',
      d: 'A few kilometres away: an artists’ village of galleries and studios, also architecturally commissioned.' }
  ],
  when: 'Any time. Weekdays to see the industry working, weekends for the galleries.',
  stay: 'Half a day.',
  move: 'An hour from Seoul by bus 2200 from Hapjeong, or by car.',
  eat: 'Cafes and restaurants throughout, several of them in notable buildings.'
},

'GYG-icheon': {
  intro: [
    'Icheon has been a pottery town since the Goryeo period and it is the centre of Korean ceramics production today, with something over three hundred kilns and workshops in the area. It was designated a UNESCO Creative City for crafts and folk art in 2010.',
    'The tradition here covers both the Goryeo celadon and the Joseon white porcelain, buncheong and onggi, and the workshops range from industrial potteries to individual masters designated as living national treasures. Several are open, several will let you throw a pot, and the Icheon Ceramic Village at Sagimakgol is the easiest concentration to walk.',
    'The Icheon Cerapia complex holds a museum, a sculpture park and the venue for the Gyeonggi International Ceramic Biennale, held in odd years. Icheon is also known for its rice, which was reserved for the royal table in the Joseon period, and for its hot springs, which are the other reason Seoul residents come out here.'
  ],
  see: [
    { n: 'The ceramic village at Sagimakgol',
      d: 'The easiest concentration of workshops to walk, with kilns, showrooms and potters at work.' },
    { n: 'Cerapia',
      d: 'A museum and sculpture park, and the venue for the ceramic biennale in odd-numbered years.' },
    { n: 'Throwing a pot',
      d: 'Offered at several workshops, with firing and posting arranged afterwards.' },
    { n: 'The living national treasures',
      d: 'Several individually designated masters work here, and some take visitors by arrangement.' },
    { n: 'Icheon rice',
      d: 'Reserved for the royal table under Joseon, and served at restaurants that do nothing but rice meals.' },
    { n: 'The hot springs',
      d: 'Several large complexes, which is the other reason Seoul comes out here at weekends.' }
  ],
  when: 'Any time. The biennale runs in autumn of odd years.',
  stay: 'Half a day.',
  move: 'An hour from Seoul on the Gyeongang line to Icheon, then local buses.',
  eat: 'An Icheon ssalbap set, a rice-centred meal with many side dishes, which is the local specialty.'
},

'GYG-petite-france': {
  intro: [
    'These are two separate attractions near each other in Gapyeong, usually done together, and both are products of the Korean television drama economy.',
    'Petite France is a village of about a dozen buildings in French provincial style, built in 2008 as a cultural village themed around Saint-Exupery and The Little Prince, with a small museum of his material, an exhibition of marionettes and an orgel, or music box, collection. A number of dramas were filmed there, which is what brings most of the visitors.',
    'The Garden of Morning Calm is the better of the two: thirty thousand square metres of garden begun in 1996 by a horticulture professor, laid out in a series of themed areas on a hillside with a strong emphasis on native Korean plants and on curved rather than formal lines. It is at its best for the chrysanthemum festival in autumn and for the light display in winter, which runs from December through March.'
  ],
  see: [
    { n: 'The Garden of Morning Calm',
      d: 'Thirty thousand square metres of hillside garden with native Korean planting. The better of the two.' },
    { n: 'The winter lighting',
      d: 'At the garden from December to March, which is the most popular season there.' },
    { n: 'The autumn chrysanthemums',
      d: 'A festival through October and November, which is the garden’s own high point.' },
    { n: 'Petite France',
      d: 'A French-style themed village with a Little Prince museum and a music box collection.' },
    { n: 'Combining with Nami',
      d: 'Both are in Gapyeong near Nami Island, and the shuttle bus connects all three.' },
    { n: 'The Gapyeong shuttle',
      d: 'A hop-on bus linking Gapyeong station, Nami, Petite France and the garden.' }
  ],
  when: 'October and November for chrysanthemums, December to March for the lights.',
  stay: 'Half a day for both.',
  move: 'Gapyeong station on the ITX, then the Gapyeong city tour shuttle bus.',
  eat: 'Dakgalbi in Gapyeong town, and cafes at both sites.'
},

'GYG-everland': {
  intro: [
    'Everland is Korea’s largest theme park, at Yongin about forty kilometres southeast of Seoul, operating since 1976, and it receives something around five to six million visitors a year, which puts it among the busiest parks in the world.',
    'The headline rides are T Express, a wooden roller coaster with a seventy-seven-degree first drop which was the steepest wooden coaster in the world when it opened in 2008, and a safari section where a bus drives through an enclosure with lions, tigers and bears. The park also has a substantial seasonal garden programme, with tulips in spring and roses in June.',
    'Practical realities dominate the experience. Weekends and Korean school holidays mean queues of over an hour for the main rides; the Q-Pass system costs extra and is close to essential on a busy day; and the park is large enough that a full day is the minimum. Caribbean Bay, a water park, is next door and ticketed separately.'
  ],
  see: [
    { n: 'T Express',
      d: 'A wooden coaster with a seventy-seven-degree drop, which was the steepest in the world in 2008.' },
    { n: 'The safari bus',
      d: 'Through an enclosure with lions, tigers and bears, which is the park’s other signature attraction.' },
    { n: 'The seasonal gardens',
      d: 'Tulips from late March, roses in June, and a substantial autumn display.' },
    { n: 'The Q-Pass',
      d: 'Extra cost and close to essential at weekends, when main-ride queues exceed an hour.' },
    { n: 'Going on a weekday',
      d: 'Term-time weekdays are a different park from a Saturday in the holidays.' },
    { n: 'Caribbean Bay',
      d: 'The water park next door, ticketed separately, and busier than Everland in August.' }
  ],
  when: 'Late March to June and September to November. Avoid weekends and school holidays.',
  stay: 'A full day.',
  move: 'Everland shuttle from Gangnam, or the Yongin EverLine light rail from Giheung.',
  eat: 'Food courts throughout, which are adequate and priced accordingly.'
},

'GYG-pocheon-art-valley': {
  intro: [
    'Pocheon Art Valley is a granite quarry about an hour and a half northeast of Seoul that was worked from the 1960s to the 1990s, abandoned, filled with groundwater and rain, and then converted from 2009 into an art and sculpture park.',
    'The result is a cut-rock amphitheatre with a jade-green lake at the bottom, with the drill marks and cut faces of the quarry left exactly as they were, which is why it looks the way it does. A monorail runs up to the rim, there is a sculpture garden, a small observatory and an exhibition space in the old quarry buildings.',
    'Pocheon granite was used in a long list of major Korean buildings, including parts of the national assembly, so the stone itself is locally significant. The valley is also a standard film and music video location. Sanjeong Lake and the Hantangang river gorge, with its basalt columns and a suspension bridge, are both nearby and make a day of it.'
  ],
  see: [
    { n: 'The quarry lake',
      d: 'Jade green at the bottom of cut granite faces, with the drill marks left as they were.' },
    { n: 'The monorail',
      d: 'Up to the rim, which is the easy way in; the walking path takes twenty minutes.' },
    { n: 'The cut faces',
      d: 'Left unrestored, which is what gives the site its character against a conventional sculpture park.' },
    { n: 'The Hantangang gorge',
      d: 'Nearby, with columnar basalt, a suspension bridge and a river walk. Part of a UNESCO geopark.' },
    { n: 'Sanjeong Lake',
      d: 'Twenty minutes away, with a path round it and a cable car up Myeongseongsan.' },
    { n: 'The observatory',
      d: 'Small, on the rim, with evening sessions when the weather allows.' }
  ],
  when: 'April to June and late October.',
  stay: 'Two hours.',
  move: 'Ninety minutes northeast of Seoul. Bus from Dongducheon or Pocheon, or by car.',
  eat: 'A cafe on site, and Pocheon is known for its makgeolli and galbi.'
},

'DMZ-jsa': {
  intro: [
    'The Joint Security Area at Panmunjom is the only point where North and South Korean forces stand face to face, a small compound straddling the military demarcation line inside the DMZ, established in 1953 when the armistice was signed. The blue conference buildings sit directly on the line.',
    'Inside the conference room, the line runs through the middle of the table, and visitors have historically been able to stand on the northern side of it, which is technically being in North Korea. The compound is where the armistice talks were held and where most inter-Korean negotiation has happened since.',
    'Access has been suspended and restored repeatedly, and it has been closed for long periods since 2023; whether tours are running at any given time depends entirely on the political situation, and it is not a thing to build an itinerary around. When they do run, they are through authorised operators only, require passport details weeks in advance, have a dress code, and the UNC briefing and the waiver you sign are part of the experience.'
  ],
  see: [
    { n: 'The conference room',
      d: 'With the demarcation line running through the middle of the table, and both sides of it accessible.' },
    { n: 'The blue buildings',
      d: 'Sitting directly on the line, which is where inter-Korean talks have been held since 1953.' },
    { n: 'Checking whether it is open',
      d: 'Access has been suspended repeatedly since 2023 and is entirely subject to the political situation.' },
    { n: 'The Bridge of No Return',
      d: 'Where prisoners were exchanged in 1953, and where the 1976 axe murder incident happened nearby.' },
    { n: 'The briefing and the waiver',
      d: 'Delivered by UNC personnel, and genuinely part of what the visit is.' },
    { n: 'The booking lead time',
      d: 'Passport details weeks in advance, authorised operators only, and a dress code.' }
  ],
  when: 'Subject to the political situation. Confirm it is running before planning anything around it.',
  stay: 'A full day with the DMZ tour.',
  move: 'Authorised tour operators from Seoul only. There is no independent access.',
  eat: 'Lunch is included in the tour, usually at Imjingak.'
},

'DMZ-dora-observatory': {
  intro: [
    'Dora Observatory sits on a hill in the Civilian Control Zone near Paju, looking north across the DMZ into North Korea, and it is the closest point from which the public can see the North on an ordinary day. It opened in 1986 and was substantially rebuilt in 2018 with glass walls and tiered seating.',
    'What you see depends on the air. On a clear day: the four-kilometre width of the DMZ, the propaganda village of Kijong-dong with its one hundred and sixty-metre flagpole, the industrial buildings of the Kaesong complex, and the city of Kaesong itself beyond them. Binoculars and telescopes are provided.',
    'Kijong-dong is worth understanding: it was built in the 1950s with multi-storey buildings visible from the South, and defectors and observers report that most have no interiors and that the lighting is operated on a timer. The South built its own village, Daeseong-dong, inside the DMZ, which is genuinely inhabited by farming families under military protection.'
  ],
  see: [
    { n: 'The view north',
      d: 'The DMZ, Kijong-dong, the Kaesong industrial complex and Kaesong city on a clear day.' },
    { n: 'Kijong-dong',
      d: 'The northern propaganda village, with a 160-metre flagpole and buildings reported to be shells.' },
    { n: 'Daeseong-dong',
      d: 'The southern village inside the DMZ, genuinely farmed, visible from the observatory.' },
    { n: 'The telescopes',
      d: 'Provided and free, and necessary: the nearest features are several kilometres away.' },
    { n: 'The air',
      d: 'Decides the whole visit. Winter and autumn mornings are clearest.' },
    { n: 'The Third Tunnel',
      d: 'A few minutes away, and part of the same tour circuit.' }
  ],
  when: 'October to March for the clearest air. Closed Mondays.',
  stay: 'An hour within a DMZ tour.',
  move: 'DMZ tours from Seoul, or the Paju shuttle from Imjingang station. The zone needs a permit.',
  eat: 'Imjingak has restaurants, and the Dorasan station area has a canteen.'
},

'DMZ-third-tunnel': {
  intro: [
    'The Third Infiltration Tunnel was found in 1978 after a defector reported its existence, running from the North under the DMZ towards the South, and it is one of four such tunnels discovered. It is about seventy-three metres deep, two metres square, and extends over four hundred metres south of the demarcation line.',
    'South Korean estimates put its capacity at about thirty thousand soldiers an hour with light weapons. The North claimed it was a coal mine, and painted some of the granite walls black in support of that, which the tour guides point out; there is no coal in the geology here.',
    'Visitors descend about three hundred and fifty metres down a steep access shaft dug by the South to intercept it, then walk a section of the tunnel itself to a barricade near the line. The tunnel is low enough that hard hats are issued and genuinely needed, it is cold and wet, and the walk back up the shaft is a real climb. No cameras are allowed below.'
  ],
  see: [
    { n: 'The tunnel itself',
      d: 'Two metres square, seventy-three deep, walked to a barricade near the demarcation line.' },
    { n: 'The access shaft',
      d: 'Three hundred and fifty metres of steep descent dug by the South to intercept it, and the climb back.' },
    { n: 'The painted walls',
      d: 'Granite painted black by the North to support the claim that this was a coal mine.' },
    { n: 'The hard hats',
      d: 'Issued and genuinely necessary. The roof is low and people hit it.' },
    { n: 'Dorasan station',
      d: 'Nearby: a station built for a rail link to the North that has never carried a scheduled service.' },
    { n: 'No cameras below',
      d: 'Enforced. Phones and cameras are left in lockers at the top.' }
  ],
  when: 'Any time. Closed Mondays. Cold inside year round.',
  stay: 'An hour within a DMZ tour.',
  move: 'DMZ tours from Seoul, or the Paju shuttle from Imjingang station with a permit.',
  eat: 'Imjingak, which is the usual lunch stop on the circuit.'
},

'DMZ-cheorwon': {
  intro: [
    'Cheorwon is a county in the middle of the peninsula where the front line stopped in 1953, and it was the site of some of the worst fighting of the Korean War: the Iron Triangle, White Horse Hill and the Battle of Triangle Hill were all here. The county town was destroyed completely and the population fell from about a hundred thousand to almost nothing.',
    'What is left is a landscape of ruins and military infrastructure inside the Civilian Control Zone, visitable on a county-run tour with a guide. The shell of the Labour Party building, a 1946 concrete structure used as the North Korean party headquarters before the war, stands roofless and shot through, and is one of the most striking war ruins in Korea.',
    'The county is also the best birdwatching site in the country. The Cheorwon plain, farmed inside the control zone with little disturbance, holds the largest wintering population of red-crowned and white-naped cranes in South Korea, several thousand birds, from November to March, plus large numbers of geese and eagles.'
  ],
  see: [
    { n: 'The cranes',
      d: 'Red-crowned and white-naped in thousands on the plain from November to March. The best birding in Korea.' },
    { n: 'The Labour Party building',
      d: 'A roofless 1946 concrete shell, shot through, which was the North Korean party headquarters.' },
    { n: 'The Second Tunnel',
      d: 'Found in 1975, larger than the Third, and visited on the county tour.' },
    { n: 'Woljeong-ri station',
      d: 'The last station before the line stops, with a bombed train left where it was hit in 1950.' },
    { n: 'The Iron Triangle',
      d: 'The battle ground of 1951 to 1953, with observation points over the former front line.' },
    { n: 'Goseokjeong',
      d: 'A basalt gorge on the Hantan river with a pavilion, which is the county’s scenic rather than military site.' }
  ],
  when: 'November to March for the cranes. The control zone tour runs year round.',
  stay: 'A day, or one night.',
  move: 'Two hours from Seoul by bus to Dongsong, then the county tour, which must be booked.',
  eat: 'Cheorwon rice, which is highly regarded, at restaurants in Dongsong.'
},

'DMZ-imjingak': {
  intro: [
    'Imjingak is a park on the south bank of the Imjin river, built in 1972, and it is the northernmost point you can reach without a permit. It is where DMZ tours assemble and where Korean families separated by the war have come for fifty years.',
    'The Freedom Bridge is the main structure: a railway bridge over the Imjin, now ending in a barrier, which was used in 1953 to repatriate about twelve thousand prisoners of war who walked across it southwards. The fence at the end of it is covered in thousands of ribbons left by visitors and by separated families.',
    'There is also the Bridge of Freedom monument, a steam locomotive destroyed by bombing in 1950 and left riddled with over a thousand holes, a Mangbaedan altar where people from northern provinces perform ancestral rites facing north because they cannot reach the graves, and an observation deck. A gondola now runs across the river into the Civilian Control Zone.'
  ],
  see: [
    { n: 'The Freedom Bridge',
      d: 'Where twelve thousand prisoners walked south in 1953, ending at a barrier covered in ribbons.' },
    { n: 'The bombed locomotive',
      d: 'Destroyed in 1950 and left with over a thousand bullet and shell holes in it.' },
    { n: 'Mangbaedan',
      d: 'An altar where people from northern provinces perform ancestral rites facing north.' },
    { n: 'The ribbons',
      d: 'Thousands of them on the fence, left by separated families and by visitors.' },
    { n: 'The gondola',
      d: 'Across the river into the Civilian Control Zone, with a glass-floored option.' },
    { n: 'Access without a permit',
      d: 'This is as far north as you can get freely, which is why the tours start here.' }
  ],
  when: 'Any time. Clearer air in autumn and winter.',
  stay: 'Two hours.',
  move: 'Imjingang station on the Gyeongui line from Seoul, about ninety minutes.',
  eat: 'Restaurants at the park, including Imjin river eel.'
},

'DMZ-goseong-unification': {
  intro: [
    'The Goseong Unification Observatory is on the east coast at the very end of the demarcation line, where the DMZ meets the sea, and it looks north along the shoreline into North Korea. It is the only observatory with a coastal rather than inland view.',
    'What you see is the beach and the hills running north, Haegeumgang, a group of rocks offshore, and in clear weather the southern peaks of the Diamond Mountains, Kumgangsan, about twenty-five kilometres away. Those mountains were briefly accessible on southern tours from 1998 to 2008, when about two million South Koreans visited them, before the programme was suspended.',
    'Access requires a short briefing and registration at the Unification Security Park a few kilometres south, which also holds a war museum and a decommissioned naval vessel, and then a drive up to the observatory itself. The DMZ Museum, at the same site, is the best general museum about the zone anywhere in Korea and is free.'
  ],
  see: [
    { n: 'The coastal view north',
      d: 'The beach and hills running into North Korea, with Haegeumgang rocks offshore.' },
    { n: 'Kumgangsan',
      d: 'The Diamond Mountains about twenty-five kilometres north, visible in clear weather.' },
    { n: 'The DMZ Museum',
      d: 'At the security park, free, and the best general account of the zone anywhere in the country.' },
    { n: 'The registration',
      d: 'A briefing and ID check at the security park a few kilometres south, then the drive up.' },
    { n: 'The suspended tours',
      d: 'Two million South Koreans visited Kumgangsan between 1998 and 2008 before the programme stopped.' },
    { n: 'Hwajinpo',
      d: 'Nearby, with a lagoon and the villas used by Kim Il-sung and by Syngman Rhee, both now museums.' }
  ],
  when: 'October to March for clear air. Closed some Mondays.',
  stay: 'Three hours including the museum.',
  move: 'An hour north of Sokcho by bus to Daejin, then local transport with registration.',
  eat: 'Seafood at Daejin harbour, which lands a good deal of squid.'
},

'DMZ-peace-trail': {
  intro: [
    'The DMZ Peace Trail is a set of walking routes inside the Civilian Control Zone, opened progressively from 2019, which take guided groups along sections of the southern boundary fence in several counties: Goseong, Cheorwon, Paju and Yanggu among them.',
    'They are not ordinary hikes. Groups are limited in size, accompanied by military personnel, booked in advance through a government portal with identification, and the routes are fixed; you stay on the path because the surrounding ground is mined. Some routes include a bus section and a short walk, others are several kilometres on foot.',
    'What they offer that an observatory cannot is being inside the zone. The DMZ has been largely undisturbed for seventy years, and what has grown up in it is the closest thing to unmanaged temperate ecosystem on the peninsula, with populations of species that are scarce or gone elsewhere. The routes open and close with the security situation, so check before planning.'
  ],
  see: [
    { n: 'Being inside the zone',
      d: 'Walking the southern boundary with a military escort, which no observatory can offer.' },
    { n: 'The ecology',
      d: 'Seventy years undisturbed, with species that are scarce or gone from the rest of the peninsula.' },
    { n: 'The Goseong route',
      d: 'On the east coast, along the fence with the sea on one side, and the most scenic of them.' },
    { n: 'The Cheorwon route',
      d: 'Across the plain, best in winter when the cranes are there.' },
    { n: 'The booking',
      d: 'Through a government portal, with ID, in advance, and in limited group sizes.' },
    { n: 'The mines',
      d: 'Why you stay on the path. This is not a figure of speech.' }
  ],
  when: 'April to November for most routes. Check current availability before planning.',
  stay: 'Half a day per route.',
  move: 'Routes in Goseong, Cheorwon, Paju and Yanggu, each with its own assembly point.',
  eat: 'In the nearest county town. Nothing inside the zone.'
},

'DMZ-paju-camp-greaves': {
  intro: [
    'Camp Greaves was an American military base in Paju, inside the Civilian Control Zone two kilometres from the southern boundary of the DMZ, occupied from 1953 until 2004 when American forces consolidated further south. It is one of very few former bases left standing.',
    'Gyeonggi province took it over and converted it into a youth hostel and arts space in 2013, keeping the barracks, the bowling alley, the chapel and the gymnasium largely as they were and putting exhibitions into them. You can sleep in a converted barracks block, which is the most direct way to understand what fifty years of garrison life here looked like.',
    'The site holds installations by Korean artists responding to the division, and a set of preserved rooms with the original fittings. A separate attraction nearby is the Provincial Government of Gyeonggi-do in exile and the Daeseong-dong school. Access requires booking because the camp is inside the control zone, and ID is checked at the gate.'
  ],
  see: [
    { n: 'The preserved barracks',
      d: 'Left largely as they were in 2004, with original fittings, and bookable to sleep in.' },
    { n: 'The gymnasium and bowling alley',
      d: 'American garrison infrastructure kept intact, now holding exhibitions.' },
    { n: 'The art installations',
      d: 'By Korean artists responding to the division, placed through the camp buildings.' },
    { n: 'Staying overnight',
      d: 'In a converted barracks block two kilometres from the DMZ boundary.' },
    { n: 'The chapel',
      d: 'Still standing, with the original interior, and one of the quieter spaces on the site.' },
    { n: 'The booking requirement',
      d: 'The camp is inside the Civilian Control Zone, so access is by arrangement with ID checked at the gate.' }
  ],
  when: 'April to November. Book ahead; access is controlled.',
  stay: 'Two hours, or a night.',
  move: 'In Paju inside the control zone, reached via Imjingak with a booking.',
  eat: 'A canteen on site, and Imjingak nearby.'
},

'JLB-jeonju-hanok': {
  intro: [
    'Jeonju Hanok Village is about seven hundred traditional houses in the middle of a city of six hundred and fifty thousand, and it is the largest concentration of hanok anywhere in Korea. Most of them date from the 1930s, when Korean residents built here deliberately in traditional style as a response to Japanese commercial expansion in the rest of the city.',
    'Jeonju was the ancestral seat of the Yi family who founded the Joseon dynasty, and the Gyeonggijeon shrine in the village holds the royal portrait of the founder Taejo. The city was also the provincial capital of a rich agricultural region, which paid for the houses.',
    'It is heavily commercialised now: hanbok rental, street food, souvenir shops and a great many visitors, particularly at weekends. What redeems it is that the houses are real, several are open as museums and guesthouses, and staying overnight in one of them means having the lanes to yourself in the early morning. The food is also the best reason to be in Jeonju at all.'
  ],
  see: [
    { n: 'Staying in a hanok',
      d: 'Several dozen operate as guesthouses, which gives you the lanes empty at seven in the morning.' },
    { n: 'Gyeonggijeon',
      d: 'The shrine holding the portrait of Taejo, founder of the Joseon dynasty, whose family came from here.' },
    { n: 'Jeondong Cathedral',
      d: 'Opposite the shrine, from 1914, Romanesque in brick, on the site of two Catholic martyrdoms.' },
    { n: 'Omokdae',
      d: 'A pavilion on the hill above the village, with the whole roofscape below and almost no visitors.' },
    { n: 'The food',
      d: 'Bibimbap, kongnamul gukbap and the Nambu night market. The real reason to come to Jeonju.' },
    { n: 'Jeonju Hanji',
      d: 'Mulberry paper, made here for centuries, with a museum and workshops in the city.' }
  ],
  when: 'April to June and September to November. Weekdays, and early mornings.',
  stay: 'Two nights.',
  move: 'KTX from Seoul in under two hours, then a short bus or taxi.',
  eat: 'Jeonju bibimbap, kongnamul gukbap for a hangover, and the Nambu night market.'
},

'JLB-jeonju-bibimbap': {
  intro: [
    'Jeonju bibimbap is the version of the dish that the rest of Korea measures others against, and the reason is specificity. The rice is cooked in beef broth rather than water; there is raw beef tartare on top rather than cooked meat; the bean sprouts are the local Imsil variety; and there are typically twenty to thirty components in a proper serving.',
    'It is served in a brass bowl rather than a hot stone one, which matters: the stone version, dolsot bibimbap, crisps the rice at the bottom and is a different dish. Jeonju serves it at room temperature in brass so the ingredients stay distinct, and you mix it yourself with gochujang that in this city is made locally and is sweeter than most.',
    'The city also does other things extremely well. Kongnamul gukbap, bean sprout soup with rice, is the local hangover cure and is eaten at dawn; Jeonju makgeolli is served in sets where each bottle brings more free side dishes; and the Nambu night market and the Gyodong area hold most of the good eating.'
  ],
  see: [
    { n: 'The brass bowl version',
      d: 'Served at room temperature so the components stay distinct. Not the hot stone dish.' },
    { n: 'The rice cooked in beef broth',
      d: 'Which is the specific Jeonju practice and the main thing that distinguishes it.' },
    { n: 'Kongnamul gukbap',
      d: 'Bean sprout soup with rice, eaten at dawn as the local hangover cure.' },
    { n: 'The makgeolli sets',
      d: 'Where each additional bottle brings more free side dishes, which escalates considerably.' },
    { n: 'Hanok Village restaurants',
      d: 'Gajok Hoegwan and Hankook Jib are the two long-running places usually named.' },
    { n: 'The Nambu night market',
      d: 'Behind the hanok village, with a youth market section, and the best street eating in the city.' }
  ],
  when: 'Any time. Lunch for bibimbap, dawn for the bean sprout soup.',
  stay: 'Several meals.',
  move: 'Restaurants throughout the hanok village and the Gyodong area, all walkable.',
  eat: 'Bibimbap, kongnamul gukbap, makgeolli with side dishes, and choco pie from the local bakery.'
},

'JLB-jirisan-north': {
  intro: [
    'Jirisan is the largest national park in mainland Korea and the second highest mountain at one thousand nine hundred and fifteen metres, straddling three provinces, and it was Korea’s first national park, designated in 1967. The northern approach is from Namwon and Jeongryeong in Jeollabuk province.',
    'The classic walk is the ridge traverse, Jirisan Jongju, about forty-five kilometres from Nogodan in the west to Cheonwangbong in the east along the main ridge, which takes two or three days with nights in shelters that must be booked in advance through the park service. It is the most serious long walk in South Korea.',
    'The mountain also has a heavy political history. It was the main base for communist partisans after 1948 and through the Korean War, and the suppression campaign in the surrounding villages killed a large number of civilians; several memorials and a museum at Sancheong cover it. There are also seven major temples in the park, of which Hwaeomsa and Ssanggyesa are the largest.'
  ],
  see: [
    { n: 'The ridge traverse',
      d: 'Forty-five kilometres over two or three days with shelter nights booked ahead. Korea’s great walk.' },
    { n: 'Cheonwangbong',
      d: 'The summit at 1,915 metres, usually climbed from Jungsan-ri on the eastern side.' },
    { n: 'Baemsagol valley',
      d: 'On the northern side, a long gorge of pools and granite, and one of the best valley walks.' },
    { n: 'The shelters',
      d: 'Booked through the park service, often weeks ahead, and the only accommodation on the ridge.' },
    { n: 'The partisan history',
      d: 'The mountain was the main communist base after 1948, with memorials in the surrounding villages.' },
    { n: 'Noru-mok and Jeongryeong',
      d: 'The northern trailheads, from Namwon, which are the quieter approaches.' }
  ],
  when: 'May and June, and late October. Shelters book out in autumn months ahead.',
  stay: 'Two or three days on the ridge, or a day in one valley.',
  move: 'Namwon by KTX then local buses to the northern trailheads.',
  eat: 'Sanchae bibimbap at the trailhead villages. Carry food on the ridge.'
},

'JLB-naejangsan': {
  intro: [
    'Naejangsan is a national park on the border of the two Jeolla provinces, a horseshoe of nine peaks around a central valley, and it is widely held to have the best autumn colour in Korea. The park is about eighty square kilometres and the highest point is only seven hundred and sixty-three metres.',
    'The reason for the colour is the tree mix: a high proportion of maple, including a large stand of Korean maple along the main valley, plus oak and birch, in a sheltered bowl where the colour comes in all at once. The last week of October and the first of November is the window and it is narrow.',
    'In that window the park receives enormous numbers and the valley road is a slow-moving queue of people. The main valley walk to Naejangsa temple is flat and about two kilometres, and there is a cable car partway up one side; the better option in autumn is to arrive at seven in the morning or to walk one of the ridge paths, which almost nobody does.'
  ],
  see: [
    { n: 'The maple valley',
      d: 'The main approach to Naejangsa, lined with Korean maple, which is the best autumn stretch in Korea.' },
    { n: 'The last week of October',
      d: 'The window, and it is narrow. A week either side is green or bare.' },
    { n: 'Naejangsa',
      d: 'The temple at the head of the valley, founded in 636, rebuilt after wartime destruction.' },
    { n: 'The ridge paths',
      d: 'Round the horseshoe of nine peaks, four to six hours, and almost empty even in peak season.' },
    { n: 'Seven in the morning',
      d: 'Which is the difference between walking the valley and shuffling along it.' },
    { n: 'Baegyangsa',
      d: 'On the southern side of the same massif, with its own maple approach and fewer visitors.' }
  ],
  when: 'The last week of October and the first of November. Early morning.',
  stay: 'Half a day.',
  move: 'Jeongeup by train or bus from Jeonju, then a local bus to the park gate.',
  eat: 'Sanchae bibimbap at the restaurants by the gate.'
},

'JLB-maisan': {
  intro: [
    'Maisan means horse ears mountain, which is exactly what it looks like: two rock peaks of about six hundred and eighty metres rising side by side out of lower ground, made of conglomerate rather than the granite that most Korean mountains are. The rock is full of embedded pebbles and is pitted with hollows from weathering.',
    'Between the peaks is Tapsa, a temple whose grounds hold about eighty stone pagodas built by a single monk, Yi Gap-yong, between roughly 1885 and 1935. He stacked them by hand without mortar, some of them over ten metres tall and very slender, and they have survived typhoons that have taken down more solid structures, which is locally held to be miraculous.',
    'The walk up from the northern entrance passes a reservoir and a long avenue of cherry trees that flowers late, usually mid to late April, because of the altitude. The southern approach is steeper. The two peaks themselves can be climbed partly, with the eastern one accessible by a steel stairway.'
  ],
  see: [
    { n: 'The stone pagodas at Tapsa',
      d: 'About eighty of them, stacked without mortar by one monk between 1885 and 1935.' },
    { n: 'The two peaks',
      d: 'Conglomerate rather than granite, pitted with weathering hollows, rising side by side.' },
    { n: 'The late cherry blossom',
      d: 'Mid to late April along the northern approach, later than the lowlands because of altitude.' },
    { n: 'Eunsusa',
      d: 'A second temple on the southern side, quieter, with a hall built against the rock face.' },
    { n: 'The eastern peak',
      d: 'Climbable partly, by a steel stairway, with the western peak opposite and the valley below.' },
    { n: 'The weathering hollows',
      d: 'Pockmarks across the rock faces caused by freeze-thaw on the conglomerate, visible throughout.' }
  ],
  when: 'Mid to late April for blossom, late October for colour.',
  stay: 'Three hours.',
  move: 'Jinan, an hour east of Jeonju by bus, then a short local connection.',
  eat: 'Restaurants at the park entrance doing mountain vegetables and Jinan black pork.'
},

'JLB-jeondong-cathedral': {
  intro: [
    'Jeondong Cathedral stands opposite the Gyeonggijeon shrine in Jeonju, and the site is deliberate: this is where two Catholic converts were executed in 1791 and another in 1801, in the first Korean persecutions, and the church was built on the ground where they died.',
    'It was constructed between 1908 and 1914 under a French priest, Xavier Baudounet, in a Romanesque style with Byzantine elements, in grey brick with three domed towers. Some of the bricks came from the demolished Jeonju city wall, which is an unusual piece of material continuity. It is generally regarded as the most beautiful church building in Korea.',
    'The interior has a timber ceiling, stained glass, and side chapels with memorials to the martyrs. It is a working parish church, so services run and the building is sometimes closed around them. Standing between it and Gyeonggijeon, with a Joseon royal shrine on one side and a French Romanesque church on the other, is the single most interesting fifty metres in Jeonju.'
  ],
  see: [
    { n: 'The exterior',
      d: 'Grey brick with three domed towers, Romanesque with Byzantine elements, finished in 1914.' },
    { n: 'The site',
      d: 'Built on the ground where Catholic converts were executed in 1791 and 1801.' },
    { n: 'The city wall bricks',
      d: 'Some of the building material came from Jeonju’s demolished walls.' },
    { n: 'The interior',
      d: 'Timber ceiling, stained glass and martyr memorials in the side chapels. A working parish.' },
    { n: 'The view across to Gyeonggijeon',
      d: 'A Joseon royal shrine facing a French church across one street. The best contrast in the city.' },
    { n: 'Evening',
      d: 'When the building is lit and the hanok village crowd has thinned.' }
  ],
  when: 'Any time. Check service times if you want to go inside.',
  stay: 'Forty minutes.',
  move: 'At the entrance to Jeonju Hanok Village, opposite Gyeonggijeon.',
  eat: 'The hanok village is immediately behind it.'
},

'JLB-jeonju-nambu': {
  intro: [
    'Nambu market is Jeonju’s traditional market, trading on this site since the Joseon period, with around eight hundred stalls under cover selling produce, fish, meat, dried goods and clothing. It sits immediately behind the hanok village, which most visitors to the village never notice.',
    'Two things have been added to it. The night market, which runs on Friday and Saturday evenings, puts cooked food stalls down the central aisles and is one of the better night markets in the country: it is aimed largely at Koreans rather than foreign visitors, and the dishes change with whoever has a pitch.',
    'The other is the Youth Mall, on the second floor of one wing, which was a derelict storage level until the city offered the units cheaply to people under forty in 2011; it is now about thirty small shops, cafes and workshops, and the scheme has been copied by markets across Korea. The combination of an eight-hundred-stall traditional market with that upstairs is the reason to come.'
  ],
  see: [
    { n: 'The night market',
      d: 'Friday and Saturday evenings, cooked food down the central aisles, aimed at Koreans.' },
    { n: 'The Youth Mall',
      d: 'About thirty small shops and cafes on a former storage floor, let cheaply to under-forties from 2011.' },
    { n: 'The daytime market',
      d: 'Eight hundred stalls of produce, fish and dried goods, which is the market’s actual business.' },
    { n: 'Pittjil golmok',
      d: 'The bean sprout soup alley nearby, open through the night, which is where Jeonju ends an evening.' },
    { n: 'Hanok village behind it',
      d: 'Immediately adjacent, which almost nobody realises when visiting one or the other.' },
    { n: 'The makgeolli alleys',
      d: 'In Samcheon-dong, a short ride away, where the side-dish escalation happens.' }
  ],
  when: 'Friday and Saturday evenings for the night market. Mornings for the trade.',
  stay: 'Two hours.',
  move: 'Immediately south of Jeonju Hanok Village, on foot.',
  eat: 'Whatever the night market has, plus kongnamul gukbap at the alley nearby.'
},

'JLB-seonunsa': {
  intro: [
    'Seonunsa is a temple on the west coast of Jeollabuk province, founded in 577, in a valley of a provincial park at Seonunsan. It is best known for two things, both seasonal, and both worth planning around.',
    'The first is the camellia forest behind the temple: about five thousand trees, some of them five hundred years old, forming a genuine wood rather than a planting, which flowers in late April and early May. It is one of the northernmost natural camellia stands in Korea and is a designated natural monument.',
    'The second is the crimson maple along the valley approach in late autumn, which is among the better displays in the country and is reflected in a stream that runs beside the path. The temple also holds a large Buddhist rock carving at Chilsando and a hall with Goryeo-period material, and the park has walking routes along a ridge with the Yellow Sea visible from the top.'
  ],
  see: [
    { n: 'The camellia forest',
      d: 'Five thousand trees, some five hundred years old, flowering late April to early May.' },
    { n: 'The autumn maple',
      d: 'Along the valley approach in early November, reflected in the stream beside the path.' },
    { n: 'The temple',
      d: 'Founded in 577, with Goryeo-period material and a hall of some age.' },
    { n: 'The ridge walk',
      d: 'Above the valley, three or four hours, with the Yellow Sea from the top.' },
    { n: 'Dosolam',
      d: 'A hermitage up the valley with a rock-carved Buddha, about forty minutes further on.' },
    { n: 'The west coast nearby',
      d: 'Gochang and the Byeonsan peninsula, with tidal flats and sunsets over the Yellow Sea.' }
  ],
  when: 'Late April and early May for camellia, early November for maple.',
  stay: 'Three hours.',
  move: 'Gochang, an hour and a half from Jeonju by bus, then a local connection.',
  eat: 'Jangeo, eel, and bok, pufferfish, at the restaurants by the gate.'
},

'JLB-byeonsan': {
  intro: [
    'Byeonsanbando is a national park on a peninsula jutting into the Yellow Sea, and it is unusual in Korea for combining a coastal and an inland section in one park: cliffs, tidal flats and beaches on the outside, and a forested interior with a reservoir and waterfalls behind.',
    'Chaeseokgang, on the north coast, is the thing to see: a cliff of horizontally bedded sedimentary rock that has been undercut by the sea into a shelf you can walk at low tide, with caves at the base and the strata laid out like stacked books. It only works around low water, so the tide table decides the visit.',
    'The interior holds Naesosa, a temple founded in 633 with a main hall from 1633 whose latticework doors are unpainted and unrestored and are among the best pieces of Joseon woodwork anywhere. The approach runs through an avenue of six-hundred-metre fir trees. Gyeokpo beach and the salt flats at Gomso complete the peninsula.'
  ],
  see: [
    { n: 'Chaeseokgang',
      d: 'A layered sedimentary cliff with a sea-cut shelf and caves, walkable at low tide only.' },
    { n: 'Naesosa',
      d: 'A temple of 633 with unpainted lattice doors from 1633, and a fir avenue on the approach.' },
    { n: 'The tide table',
      d: 'Decides whether Chaeseokgang is accessible. Check it before travelling, not after.' },
    { n: 'Jeokbyeokgang',
      d: 'A second cliff further along the coast, red-toned, and quieter than Chaeseokgang.' },
    { n: 'The Gomso salt flats',
      d: 'Traditional solar salt production on the southern shore, worked from spring to autumn.' },
    { n: 'The interior reservoir',
      d: 'With a walking route and Jikso waterfall, which almost nobody on the coast bothers with.' }
  ],
  when: 'April to June and September to November. Plan around low tide.',
  stay: 'A day, or one night.',
  move: 'Buan, ninety minutes from Jeonju by bus, then local buses round the peninsula.',
  eat: 'Baekhap, clams, and jjukkumi, webfoot octopus, at Gyeokpo and Gomso.'
},

'JLB-deogyusan': {
  intro: [
    'Deogyusan is a national park in the north of Jeollabuk province, with the summit at Hyangjeokbong at one thousand six hundred and fourteen metres, and it is the main winter sports mountain in the southern half of the country: the Muju resort has about twenty-three slopes on its flanks.',
    'The resort gondola runs to Seolcheonbong at fifteen hundred and twenty metres year round, which puts you within a forty-minute ridge walk of the summit without climbing anything, and that is how most people get up. The ridge between them is above the treeline and holds a stand of Korean yew and subalpine fir.',
    'What the mountain is actually known for among Korean walkers is the winter rime ice: moisture freezing onto the branches on the summit ridge in January and February, which coats the fir and yew in white and is one of the standard winter photographs in Korea. The Gucheondong valley on the eastern side is a long gorge of pools and cascades and is the summer route up.'
  ],
  see: [
    { n: 'The winter rime ice',
      d: 'Coating the summit ridge fir and yew in January and February. The mountain’s signature.' },
    { n: 'The gondola to Seolcheonbong',
      d: 'Fifteen hundred and twenty metres year round, leaving a forty-minute ridge walk to the summit.' },
    { n: 'Gucheondong valley',
      d: 'A long gorge of thirty-three named pools and cascades on the eastern side, and the summer route.' },
    { n: 'Muju resort',
      d: 'About twenty-three slopes, the main ski area in the southern half of Korea.' },
    { n: 'The subalpine stand',
      d: 'Korean yew and fir on the ridge above the treeline, which is rare this far south.' },
    { n: 'Baengnyeonsa',
      d: 'A temple at the head of the Gucheondong valley, founded in 830, and a good turning point.' }
  ],
  when: 'January and February for rime ice, June to October for the valley.',
  stay: 'A day, or two nights for skiing.',
  move: 'Muju, three hours from Seoul by bus, then a resort shuttle or a bus to Gucheondong.',
  eat: 'Muju is known for its black pork and its mountain vegetables.'
},

'JLB-gunsan': {
  intro: [
    'Gunsan is a port city on the Yellow Sea that the Japanese developed from 1899 as the export point for rice from the Honam plain, which was the most productive agricultural region on the peninsula. What that has left is the largest concentration of Japanese colonial buildings in Korea.',
    'There are around a hundred and seventy registered colonial-era structures: the customs house of 1908 in brick, the Joseon Bank building, Hirotsu House, a Japanese residential villa with its garden intact, and Dongguksa, the only Japanese-style Buddhist temple still standing in Korea. The city has restored a quarter of them as a heritage district rather than demolishing them, which was a contested decision.',
    'Gunsan is also known in Korea for Lee Sung Dang, a bakery founded in 1945 that claims to be the oldest in the country and whose red bean and vegetable breads draw queues round the block, and for being the setting of a number of films. Seonyudo and the Gogunsan islands, reached now by road over a causeway, are the other attraction.'
  ],
  see: [
    { n: 'The colonial quarter',
      d: 'Around a hundred and seventy registered buildings, restored as a heritage district rather than cleared.' },
    { n: 'Dongguksa',
      d: 'The only Japanese-style Buddhist temple still standing in Korea, from 1909, in plain dark timber.' },
    { n: 'Hirotsu House',
      d: 'A Japanese merchant villa with its garden and interior intact, used in several films.' },
    { n: 'The 1908 customs house',
      d: 'In brick, on the old harbour front, and the best single colonial building in the city.' },
    { n: 'Lee Sung Dang',
      d: 'A bakery from 1945 with a queue round the block for its red bean and vegetable breads.' },
    { n: 'Seonyudo',
      d: 'In the Gogunsan islands, now reachable by road over a causeway, with beaches and a ridge walk.' }
  ],
  when: 'April to June and September to November.',
  stay: 'One night.',
  move: 'An hour from Jeonju by bus, or KTX to Iksan then a local connection.',
  eat: 'Jjamppong, spicy seafood noodles, which Gunsan is known for, plus the bakery.'
},

'JLB-muju': {
  intro: [
    'Muju is a mountain county in the far northeast of Jeollabuk province, almost entirely forested, with Deogyusan national park across most of it and the Muju ski resort on the mountain’s flank. The population is under twenty-five thousand and there is no significant industry.',
    'What the county is known for other than skiing is the Muju Firefly Festival, held in late August or early September, because the Namdae stream and the surrounding valleys hold one of the few remaining large firefly populations in Korea; the species and its snail prey are both protected and the water quality here is what allows them to survive.',
    'There is also the Taekwondowon, a large national taekwondo centre opened in 2014 with a competition arena, a museum and training facilities, built here deliberately to put the sport’s headquarters in a mountain setting. Beyond those, the county is the Gucheondong valley, the gondola up Deogyusan, and a lot of very quiet road.'
  ],
  see: [
    { n: 'The Firefly Festival',
      d: 'Late August or early September, around one of Korea’s few remaining large firefly populations.' },
    { n: 'The Taekwondowon',
      d: 'The national taekwondo centre from 2014, with an arena, a museum and a monorail up the hill.' },
    { n: 'Gucheondong',
      d: 'A valley of thirty-three named pools and cascades, walkable from the park gate.' },
    { n: 'Muju resort',
      d: 'The main ski area in southern Korea, on the flank of Deogyusan.' },
    { n: 'The Deogyusan gondola',
      d: 'To fifteen hundred metres year round, with the summit a forty-minute ridge walk beyond.' },
    { n: 'Jeoksang mountain',
      d: 'With a fortress, a reservoir at the top and a long switchback road, almost always empty.' }
  ],
  when: 'Late August for the fireflies, January and February for skiing, October for colour.',
  stay: 'Two nights.',
  move: 'Three hours from Seoul by bus to Muju, then local buses.',
  eat: 'Black pork, mountain vegetables and omija, a local berry made into tea and liquor.'
},

'JLN-boseong': {
  intro: [
    'Boseong is the main tea-growing area in Korea, producing something like forty per cent of the national crop, with the plantations laid out in contour-following terraces up hillsides at around two hundred metres. The planting began in the 1930s under Japanese management and expanded substantially from the 1950s.',
    'The Daehan Dawon plantation is the one everybody visits: an avenue of cedar leads in, and then the terraces climb the slope in regular curved bands with a path and a stairway running up through them to a viewpoint at the top. It has been used in a great many advertisements and dramas, which is why the image is familiar.',
    'The best season is May, when the first flush is picked and the new growth is bright green against the darker older leaves, and the plantation is at its most striking. There is also a green tea festival in May, a light festival in winter, and the local practice of green tea pork, pigs raised on tea leaf feed, which is served in the restaurants nearby.'
  ],
  see: [
    { n: 'Daehan Dawon',
      d: 'The main plantation, with a cedar avenue in and terraces climbing to a viewpoint at the top.' },
    { n: 'May',
      d: 'When the first flush is picked and the new growth is bright against the older leaves.' },
    { n: 'The viewpoint stairway',
      d: 'Up through the terraces, about twenty minutes, with the whole plantation below.' },
    { n: 'Green tea pork',
      d: 'Pigs raised on tea leaf feed, served at the restaurants around the plantation.' },
    { n: 'Yulpo beach',
      d: 'Fifteen minutes away, with a seawater and green tea bathhouse on the shore.' },
    { n: 'The winter light festival',
      d: 'December to January, with the terraces lit, which is the plantation’s second season.' }
  ],
  when: 'May for the first flush and the best colour. December for the lights.',
  stay: 'Half a day.',
  move: 'Boseong, two hours from Gwangju or four and a half from Seoul by bus, then a local bus.',
  eat: 'Green tea pork, green tea noodles, and tea at the plantation tea house.'
},

'JLN-suncheon-bay': {
  intro: [
    'Suncheon Bay is a tidal estuary on the south coast with one of the largest and best-preserved reed beds in Asia: about five and a half square kilometres of Phragmites, with twenty-two square kilometres of tidal mudflat beyond it. It is a Ramsar site and the whole bay is protected.',
    'It is a wintering site of international importance. Hooded cranes winter here in numbers, several hundred to over a thousand depending on the year, which makes this one of their main sites outside Japan, along with large numbers of ducks, geese, spoonbills and waders. The city has taken down power lines and converted surrounding farmland to reduce disturbance, which has worked.',
    'A boardwalk runs out through the reeds and there is a hill, Yongsan, with an observation point that gives you the full S-shaped channel through the mudflat at low tide, which is the photograph the bay is known for. The adjacent Suncheon Bay National Garden, built for a 2013 exposition, is large and well made and is a separate half day.'
  ],
  see: [
    { n: 'The Yongsan viewpoint',
      d: 'A twenty-minute climb for the S-shaped channel through the mudflat, which is the image of the bay.' },
    { n: 'The reed boardwalk',
      d: 'Out through five and a half square kilometres of reed bed, best at dawn or dusk.' },
    { n: 'The hooded cranes',
      d: 'Wintering from November to March in internationally significant numbers.' },
    { n: 'Autumn reeds',
      d: 'October and November, when the beds turn and move in the wind.' },
    { n: 'Suncheon Bay National Garden',
      d: 'A large garden from the 2013 exposition, separate ticket, and a good half day in itself.' },
    { n: 'The power line removal',
      d: 'Taken down to reduce bird collisions, which is why the crane numbers have held up.' }
  ],
  when: 'November to March for cranes, October and November for the reeds.',
  stay: 'Half a day, or a full day with the garden.',
  move: 'Suncheon, three hours from Seoul by KTX, then a local bus to the bay.',
  eat: 'Kkomak, cockles, which Suncheon Bay produces and which the local restaurants steam whole.'
},

'JLN-yeosu': {
  intro: [
    'Yeosu is a port city of about two hundred and seventy thousand on the south coast, spread across a peninsula and a set of islands joined by bridges, and it hosted the 2012 World Expo, which built most of the current waterfront infrastructure.',
    'It was also Yi Sun-sin’s naval base: the Jinnamgwan, a hall from 1599 which is the largest single-storey wooden building in Korea, was his headquarters, and a full-size replica turtle ship is moored at the harbour. The city made a great deal of this and the naval history is reasonably presented.',
    'What people actually come for is the night view and the seafood. The Dolsan bridge, the harbour and the Odongdo island causeway are lit, there is a cable car across the water to Dolsan island with crystal-floored cabins, and the Yeosu night sea has been the subject of a very popular Korean song, which is partly why domestic tourism here tripled. The raw fish and the gatkimchi, mustard leaf kimchi, are both local specialities.'
  ],
  see: [
    { n: 'The night view',
      d: 'The harbour, Dolsan bridge and Odongdo lit, from the cable car or the waterfront.' },
    { n: 'The Yeosu cable car',
      d: 'Across the water to Dolsan island, with crystal-floored cabins, and the best view of the city.' },
    { n: 'Jinnamgwan',
      d: 'From 1599, Yi Sun-sin’s headquarters, and the largest single-storey wooden building in Korea.' },
    { n: 'Odongdo',
      d: 'An island joined by a causeway, with camellia woods that flower from January, and a lighthouse.' },
    { n: 'Hyangiram',
      d: 'A hermitage on a cliff on Dolsan island, reached through a rock cleft, facing the sunrise.' },
    { n: 'Gatkimchi',
      d: 'Mustard leaf kimchi, specific to this area, and sharper than the cabbage version.' }
  ],
  when: 'April to June and September to November. January and February for Odongdo camellias.',
  stay: 'Two nights.',
  move: 'KTX from Seoul to Yeosu Expo station in three and a quarter hours.',
  eat: 'Raw fish, gatkimchi, seodae hoe, and grilled jangeo on the Dolsan side.'
},

'JLN-songgwangsa': {
  intro: [
    'Songgwangsa is the third of the three jewel temples of Korean Buddhism, the one representing the sangha, the monastic community, and it earned that because sixteen national masters came out of it in succession during the Goryeo period. It was reorganised in 1200 by the monk Jinul, who founded the Korean Seon tradition as it now exists.',
    'The complex is in a valley in Jogyesan provincial park, and it is a working monastery of some size rather than primarily a visitor site: there are about fifty buildings, a substantial resident community and a meditation hall that is closed to the public. The International Meditation Centre here has trained foreign monks since the 1970s.',
    'The buildings are plainer than most Korean temples and the layout is tight and enclosed, which suits what it is. Seungbojeon, the hall of the national masters, holds portraits of the sixteen. The approach is a walk along a stream with an arched bridge and a pavilion built over the water, and Seonamsa, another temple on the far side of the same mountain, is connected by a four-hour ridge path.'
  ],
  see: [
    { n: 'The stream approach',
      d: 'With an arched stone bridge and a pavilion built out over the water, which is the best arrival in Korea.' },
    { n: 'Seungbojeon',
      d: 'The hall holding portraits of the sixteen national masters who came from this monastery.' },
    { n: 'The working monastery',
      d: 'A large resident community and a closed meditation hall. This is not primarily a visitor site.' },
    { n: 'Templestay',
      d: 'One of the more serious programmes in Korea, with the full monastic schedule.' },
    { n: 'The ridge to Seonamsa',
      d: 'A four-hour path over Jogyesan to the other temple on the far side.' },
    { n: 'Seonamsa',
      d: 'With Seungseongyo, a stone arch bridge of 1713 that is the finest in Korea.' }
  ],
  when: 'April to June and late October.',
  stay: 'Two hours, or a night on templestay.',
  move: 'An hour from Suncheon by bus to the park gate.',
  eat: 'Sanchae bibimbap at the restaurants by the gate.'
},

'JLN-damyang': {
  intro: [
    'Damyang is a county known for bamboo, which has been grown and worked here for centuries, and the Juknokwon is about three hundred and ten thousand square metres of planted bamboo forest with eight walking routes through it on a hillside above the town.',
    'Walking in a bamboo stand is a specific experience: the stems are close together, the light is green, and the sound in any wind is continuous. The routes are paved and easy and the whole thing takes an hour or two. It is used heavily as a film and drama location, which is how most Korean visitors know it.',
    'The county also has the Metasequoia Road, a two-kilometre avenue of metasequoia planted in the 1970s which is now closed to cars and is one of the best tree avenues in Korea; a bamboo museum; and a strong local food culture built on bamboo, including daetongbap, rice steamed inside a bamboo section, and bamboo shoot dishes in spring.'
  ],
  see: [
    { n: 'Juknokwon',
      d: 'Three hundred thousand square metres of bamboo with eight routes through it on a hillside.' },
    { n: 'The Metasequoia Road',
      d: 'A two-kilometre avenue planted in the 1970s, closed to cars, and one of Korea’s best tree avenues.' },
    { n: 'Daetongbap',
      d: 'Rice steamed inside a bamboo section, served as part of a set meal, which is the county dish.' },
    { n: 'The bamboo museum',
      d: 'On the crafts and uses, with a workshop and a reasonable collection of worked pieces.' },
    { n: 'Bamboo shoots in spring',
      d: 'April and May, when the shoots are cut and served across the county.' },
    { n: 'Soswaewon',
      d: 'A sixteenth-century scholar’s garden nearby, small, and one of the best Joseon gardens surviving.' }
  ],
  when: 'April and May for shoots, late October for the metasequoia avenue.',
  stay: 'Half a day.',
  move: 'Forty minutes from Gwangju by bus.',
  eat: 'Daetongbap sets, bamboo shoot dishes, and bamboo salt products.'
},

'JLN-jindo': {
  intro: [
    'Jindo is the third largest island in Korea, joined to the mainland by two bridges, and it is known for three things. The first is the Jindo dog, a native breed designated a natural monument in 1962, which the island breeds and which has its own centre and research station.',
    'The second is the sea parting. For a few days each spring, around the lowest tides of the year, a ridge of sea floor between Jindo and Modo island surfaces, creating a causeway about two point eight kilometres long and forty metres wide which several thousand people walk across in rubber boots. The dates are published a year ahead and the festival around it is substantial.',
    'The third is the Jindo Arirang and the island’s shamanic and funerary song traditions, which are among the richest in Korea and have several intangible heritage designations. The island was also where the Sewol ferry sank in April 2014 with the loss of three hundred and four lives, most of them schoolchildren, and there is a memorial at Paengmok harbour.'
  ],
  see: [
    { n: 'The sea parting',
      d: 'A 2.8-kilometre causeway surfacing for a few days each spring, walked by several thousand people.' },
    { n: 'The Sewol memorial',
      d: 'At Paengmok harbour, for the three hundred and four people lost in April 2014.' },
    { n: 'The Jindo dog centre',
      d: 'Where the native breed is bred and researched, with demonstrations.' },
    { n: 'Jindo Arirang',
      d: 'The island’s version of the folk song, with performances at the cultural centre.' },
    { n: 'Ullimsanbang',
      d: 'The house and garden of the nineteenth-century painter Heo Ryeon, with a studio and a lily pond.' },
    { n: 'The sea parting dates',
      d: 'Published a year in advance. There is no point going without checking them.' }
  ],
  when: 'Around the sea parting dates, usually in March, April or May. Check them first.',
  stay: 'One or two nights.',
  move: 'Five and a half hours from Seoul by bus, or KTX to Mokpo then an hour by bus.',
  eat: 'Hongeo, fermented skate, which this coast is known for and which is genuinely confronting.'
},

'JLN-mokpo': {
  intro: [
    'Mokpo is a port city of about two hundred and twenty thousand at the southwestern corner of the peninsula, opened to foreign trade in 1897, and it has the second largest concentration of Japanese colonial buildings in Korea after Gunsan, including the former Japanese consulate of 1900 and a well-preserved commercial quarter.',
    'Yudalsan, the rocky hill in the middle of the city, is two hundred and twenty-eight metres of granite with paths and a sculpture park on it and a view over the harbour and the thousand-odd islands of the southwest. A cable car, opened in 2019, runs from the city over the hill and across the water to Gohado island, which is the longest in Korea.',
    'The city holds the National Maritime Museum, which has two excavated shipwrecks in it: a Goryeo-period trading vessel and a Chinese ship from the fourteenth century, both recovered from these waters with their cargoes. The Sewol ferry itself was brought to Mokpo after being raised in 2017 and is held at the New Port, where it can be viewed.'
  ],
  see: [
    { n: 'The National Maritime Museum',
      d: 'With two excavated wrecks and their cargoes, including a Goryeo trading ship. Very good.' },
    { n: 'Yudalsan',
      d: 'A granite hill in the city with paths, a sculpture park and a view over a thousand islands.' },
    { n: 'The cable car',
      d: 'From the city over Yudalsan and across to Gohado island. The longest in Korea.' },
    { n: 'The colonial quarter',
      d: 'Including the 1900 Japanese consulate and a preserved commercial street.' },
    { n: 'The Sewol',
      d: 'Held at the New Port since being raised in 2017, and viewable.' },
    { n: 'The island ferries',
      d: 'From the passenger terminal out to Heuksando, Hongdo and dozens of others.' }
  ],
  when: 'April to June and September to November.',
  stay: 'Two nights.',
  move: 'KTX from Seoul in two and a half hours. The ferry hub for the southwestern islands.',
  eat: 'Mokpo is a serious food city: hongeo, sebalnakji, octopus, and galbi. Nine local dishes are promoted.'
},

'JLN-gwangju': {
  intro: [
    'Gwangju is the sixth largest city in Korea, about one and a half million people, and it is defined by May 1980. After the Chun Doo-hwan coup, citizens here rose against martial law; paratroopers were sent in, the city held them off for several days, and when the army retook it somewhere between a hundred and sixty-five and several hundred people were killed, with the true figure still disputed.',
    'The uprising became the founding event of the South Korean democracy movement, and the May 18th National Cemetery and the Democracy Square at the former provincial office are the two places to go. The records of the uprising are a UNESCO documentary heritage listing. The anniversary each 18 May is a significant national occasion.',
    'The city is also a genuine arts centre. The Gwangju Biennale, founded in 1995 partly as a response to the uprising, is the oldest and most important contemporary art biennale in Asia, held in even-numbered years, and the Asia Culture Centre built on the site of the former provincial office is a large arts complex. Gwangju also has a reputation for the best food in Korea, which Koreans will argue about at length.'
  ],
  see: [
    { n: 'The May 18th National Cemetery',
      d: 'For those killed in 1980, with a memorial hall and the record of the uprising.' },
    { n: 'Democracy Square',
      d: 'At the former provincial office, where the final stand was made, now part of the Asia Culture Centre.' },
    { n: 'The Gwangju Biennale',
      d: 'Asia’s oldest contemporary art biennale, in even-numbered years, founded partly in response to 1980.' },
    { n: 'The Asia Culture Centre',
      d: 'A large arts complex built partly underground on the provincial office site.' },
    { n: 'The food',
      d: 'Gwangju is widely held to eat better than anywhere in Korea, with the side dishes to prove it.' },
    { n: 'Mudeungsan',
      d: 'The mountain behind the city, a national park, with columnar rock formations near the summit.' }
  ],
  when: 'Any time. 18 May for the anniversary, autumn of even years for the biennale.',
  stay: 'Two nights.',
  move: 'KTX from Seoul to Gwangju Songjeong in under two hours.',
  eat: 'Tteokgalbi, ori tang, duck soup, and a hanjeongsik set meal, which here means a great many dishes.'
},

'JLN-cheongsando': {
  intro: [
    'Cheongsando is an island off Wando in the far southwest, about twelve square kilometres with around two thousand residents, and in 2007 it was designated Asia’s first Slow City under the Cittaslow movement, which was a deliberate decision to resist development.',
    'What that has preserved is the gudeuljangnon, a terraced paddy system unique to this island. Because the soil is thin and stony, the fields were built with an underlying structure of stacked stone channels, like the flue of an ondol floor, which drains and retains water at the same time; it is a national agricultural heritage listing and nothing else quite like it exists.',
    'The island also has stone field walls, a fishing economy built on seaweed and abalone, and a slow walking route of eleven sections round the coast and through the villages. It was the location for the film Seopyeonje and for a popular drama, which brings a certain number of visitors, but the ferry limits the numbers and the island stays quiet.'
  ],
  see: [
    { n: 'The gudeuljangnon terraces',
      d: 'Paddy built over stacked stone drainage channels, found nowhere else, and nationally listed.' },
    { n: 'The slow walking route',
      d: 'Eleven sections round the coast and through the villages, which is how to see the island.' },
    { n: 'The stone walls',
      d: 'Field boundaries of stacked stone throughout the island, built against the wind.' },
    { n: 'The seaweed and abalone farms',
      d: 'Which are the island’s actual economy, visible in the bays.' },
    { n: 'The Slow City designation',
      d: 'Asia’s first, in 2007, which was a decision to refuse development rather than a marketing exercise.' },
    { n: 'Staying overnight',
      d: 'A handful of guesthouses, which means the island after the last ferry.' }
  ],
  when: 'April to June for green terraces, September for gold.',
  stay: 'One night.',
  move: 'Ferry from Wando, fifty minutes. Wando is five hours from Seoul by bus.',
  eat: 'Abalone, which Wando and this island produce most of Korea’s supply of.'
},

'JLN-wando': {
  intro: [
    'Wando is an island county in the far southwest, joined to the mainland by a bridge, and it produces something like seventy per cent of Korea’s abalone. The bays are filled with cage farms and the industry dominates the local economy entirely.',
    'The island’s other distinction is the Wando Arboretum, which holds the largest warm-temperate evergreen forest in Korea: around two thousand hectares of it on Sanghwangbong, with species including camellia, machilus and castanopsis that do not survive further north. It is one of the few substantial pieces of this forest type left anywhere in East Asia.',
    'Wando is also the ferry hub for the southwestern islands, with routes to Cheongsando, Bogildo, Nohwado and Jeju, and Bogildo is worth the crossing: it holds Buyongdong, a garden and estate built in the seventeenth century by the poet Yun Seon-do, who was exiled there and spent thirteen years landscaping a valley with ponds, pavilions and a rock amphitheatre.'
  ],
  see: [
    { n: 'The Wando Arboretum',
      d: 'Two thousand hectares of warm-temperate evergreen forest, the largest in Korea.' },
    { n: 'Bogildo',
      d: 'An island with Buyongdong, a seventeenth-century exile’s garden of ponds and pavilions.' },
    { n: 'The abalone farms',
      d: 'Filling the bays, producing most of Korea’s supply, and visible from every coast road.' },
    { n: 'Cheongsando',
      d: 'Fifty minutes by ferry, with the stone-channel rice terraces.' },
    { n: 'Jeongdoni beach',
      d: 'On Bogildo, pebbles rather than sand, with the stones audibly moving in the surf.' },
    { n: 'Sangwhangbong',
      d: 'The island’s high point, with a path up through the evergreen forest to a sea view.' }
  ],
  when: 'April to June and September to November.',
  stay: 'Two nights, using the island as a ferry base.',
  move: 'Five hours from Seoul by bus, or KTX to Mokpo then two hours.',
  eat: 'Abalone every way, including in porridge and raw, at a fraction of mainland prices.'
},

'JLN-heuksando': {
  intro: [
    'Heuksando is an island about ninety kilometres off Mokpo, roughly two hours by fast ferry, and it is the main island of the Dadohaehaesang national park’s outer group. It has around three thousand residents and a long history as a staging point on the sea route between Korea and China.',
    'It was a stop for Korean envoys to Song China and for Chinese traders, and Jeong Yak-jeon, an exiled scholar, ran a school here in the early nineteenth century; his brother Jeong Yak-yong was exiled on the mainland opposite. The island also appears in the records of Korea’s first Catholic communities.',
    'It is now a serious birdwatching location: its position on the Yellow Sea makes it a landfall for migrants crossing from China, and the spring and autumn passage brings rarities in numbers that attract Korean and foreign birders. There is also a coastal walking route of several sections, a boat trip round the rock formations, and almost no tourism infrastructure.'
  ],
  see: [
    { n: 'The spring and autumn migration',
      d: 'A Yellow Sea landfall for migrants from China, and one of Korea’s best birding islands.' },
    { n: 'The boat round the island',
      d: 'Past sea stacks and cliffs, which is the only way to see the outer coast.' },
    { n: 'The coastal walking route',
      d: 'Several sections round the island, with cliff paths and village lanes.' },
    { n: 'Jeong Yak-jeon’s school',
      d: 'Where the exiled scholar taught in the early nineteenth century, with a reconstructed site.' },
    { n: 'Sangnasando',
      d: 'A smaller island nearby reached by local boat, with almost nobody on it.' },
    { n: 'The ferry',
      d: 'Two hours from Mokpo, and cancelled in rough weather, which is often in winter.' }
  ],
  when: 'April and May, and September and October, for migration and for the calmest crossings.',
  stay: 'Two nights.',
  move: 'Fast ferry from Mokpo, about two hours, subject to weather.',
  eat: 'Raw fish, and hongeo, fermented skate, which this island is a centre for.'
},

'JLN-gangjin-celadon': {
  intro: [
    'Gangjin was the main centre of Goryeo celadon production, and the kiln sites along the coast here produced something like half of all the celadon made in Korea between the ninth and fourteenth centuries. Around a hundred and eighty kiln sites have been identified in the county.',
    'Goryeo celadon is generally held to be the high point of Korean ceramics and among the finest ceramics made anywhere: a pale blue-green glaze over a grey body, with inlaid decoration in white and black slip from the twelfth century, which was a Korean invention. Chinese connoisseurs of the period rated it above their own wares.',
    'The technique was lost after the Mongol invasions and the move to white porcelain under Joseon, and modern potters here have spent decades reconstructing it. The Gangjin Celadon Museum holds excavated material and modern reproductions, several kilns operate on the site, and a festival is held each autumn. The county also has Dasan Chodang, where the scholar Jeong Yak-yong spent eighteen years in exile and wrote most of his work.'
  ],
  see: [
    { n: 'The Celadon Museum',
      d: 'Excavated kiln material and the history of the technique, with working kilns on the site.' },
    { n: 'The kiln sites',
      d: 'Around a hundred and eighty identified in the county, with several excavated and interpreted.' },
    { n: 'The inlay technique',
      d: 'White and black slip inlaid under the glaze, a Korean invention of the twelfth century.' },
    { n: 'The autumn festival',
      d: 'With firings, sales and demonstrations, which is when the working potters are most accessible.' },
    { n: 'Dasan Chodang',
      d: 'Where Jeong Yak-yong spent eighteen years in exile and wrote most of his work. Worth the detour.' },
    { n: 'Baengnyeonsa',
      d: 'A temple above Dasan Chodang, with a camellia wood and a view over Gangjin bay.' }
  ],
  when: 'Autumn for the festival. April to November otherwise.',
  stay: 'Half a day.',
  move: 'An hour and a half from Gwangju or Mokpo by bus.',
  eat: 'Gangjin is known for its hanjeongsik set meals and for beef bulgogi.'
},

'JLN-hwasun-dolmens': {
  intro: [
    'The Korean peninsula holds something like thirty-five thousand dolmens, which is one of the highest concentrations in the world, and the Hwasun group in Jeollanam province is the largest single cluster: around five hundred and ninety-six of them along a valley about ten kilometres long. UNESCO listed it with Ganghwa and Gochang in 2000.',
    'A dolmen is a megalithic tomb: a capstone resting on support stones over a burial. The Hwasun examples date from roughly the first millennium BC and range from small table forms to very large capstones, with the Pingmaebawi stone at around two hundred and eighty tonnes being the largest in Korea and one of the largest anywhere.',
    'The valley also contains the quarry sites where the capstones were cut, with partly detached blocks still in place, which is what makes this group archaeologically important: you can see the whole process from quarry to tomb within a few kilometres. There is a small museum and the site is almost always empty.'
  ],
  see: [
    { n: 'Pingmaebawi',
      d: 'A capstone of around two hundred and eighty tonnes, the largest in Korea and among the largest anywhere.' },
    { n: 'The quarry sites',
      d: 'With partly detached blocks still in place, which is what makes this group archaeologically important.' },
    { n: 'The valley walk',
      d: 'About ten kilometres with dolmens along it, which can be walked or driven in sections.' },
    { n: 'The museum',
      d: 'Small, at the Hyosan-ri end, with the excavation record and the dating evidence.' },
    { n: 'The range of forms',
      d: 'From small table dolmens to enormous capstones, within one valley.' },
    { n: 'How empty it is',
      d: 'A UNESCO site with six hundred monuments, and usually nobody else there.' }
  ],
  when: 'April to June and September to November.',
  stay: 'Two hours.',
  move: 'Hwasun, forty minutes from Gwangju by bus, then a local connection or taxi.',
  eat: 'Hwasun town, or back in Gwangju.'
},

'JLN-yudalsan': {
  intro: [
    'Yudalsan is the granite hill in the middle of Mokpo, two hundred and twenty-eight metres, and it is the city’s park, viewpoint and sculpture garden. The rock is weathered into outcrops and the paths wind between them with pavilions at the high points.',
    'From the top you see the harbour, the Yeongsan river mouth, the bridge to Mokpo New Port and a very large number of islands to the southwest: the Dadohae, meaning many-island sea, which is the archipelago that runs down this coast and holds something over a thousand islands.',
    'The hill holds a sculpture park with about a hundred pieces, a flower garden on the lower slopes, and a monument to Yi Sun-sin. The cable car that opened in 2019 crosses the hill and continues over the water to Gohado island, which is both the longest in Korea and the easiest way to see the whole arrangement. The colonial quarter is at the foot of the eastern slope.'
  ],
  see: [
    { n: 'The summit view',
      d: 'The harbour, the river mouth and a thousand islands of the Dadohae to the southwest.' },
    { n: 'The cable car',
      d: 'Over the hill and across to Gohado island. The longest in Korea, and the best overview.' },
    { n: 'The sculpture park',
      d: 'About a hundred pieces on the lower slopes, free, with paths between the outcrops.' },
    { n: 'The granite outcrops',
      d: 'Weathered into shapes with names, which the paths wind between.' },
    { n: 'The colonial quarter below',
      d: 'At the foot of the eastern slope, with the 1900 Japanese consulate.' },
    { n: 'Sunset',
      d: 'West-facing over the islands, which is why the pavilions are placed where they are.' }
  ],
  when: 'Any time. April for the flower garden, sunset in any season.',
  stay: 'Two hours.',
  move: 'In the middle of Mokpo, walkable from the station and the colonial quarter.',
  eat: 'Mokpo’s nine local dishes, in the streets at the foot of the hill.'
},

'BUS-haeundae': {
  intro: [
    'Haeundae is the main beach of Busan, about a kilometre and a half of sand in a bay on the east side of the city, and it is the most used beach in Korea: on a peak day in August something over a hundred thousand people are on it, with the parasols rented in numbered rows.',
    'Behind it is a wall of high-rise including Haeundae LCT, which at four hundred and eleven metres is one of the tallest residential buildings in the world, and the district has become the most expensive address in Busan. The effect is a city beach in the fullest sense, which is either the appeal or the problem.',
    'The surroundings are better than the beach itself. Dongbaek island at the western end is a headland with a coastal path, a lighthouse and a view back across the bay; the Blueline Park on the old coastal railway runs a sky capsule and a beach train along the water to Songjeong; and the Haeundae market and the Gunam-ro street behind the sand hold the food.'
  ],
  see: [
    { n: 'Blueline Park',
      d: 'The old coastal railway, now a sky capsule and a beach train running along the water to Songjeong.' },
    { n: 'Dongbaek island',
      d: 'A headland at the western end with a coastal path, a lighthouse and camellia woods.' },
    { n: 'The beach in winter',
      d: 'Empty, with the high-rise behind it, which is a completely different and better experience.' },
    { n: 'Haeundae market',
      d: 'Behind the sand, with ssiat hotteok, seed-filled pancakes, and a good deal of seafood.' },
    { n: 'Songjeong',
      d: 'The next beach east, smaller, with a surf scene and a fraction of the crowd.' },
    { n: 'Avoiding August',
      d: 'When the parasols are in numbered rows and the sand is at capacity.' }
  ],
  when: 'June and September for swimming without the crowd. Avoid late July and August.',
  stay: 'Two or three nights.',
  move: 'Haeundae station on line 2, exit 3 or 5.',
  eat: 'Raw fish at the market, and the seafood restaurants along the beach road.'
},

'BUS-jagalchi': {
  intro: [
    'Jagalchi is the largest fish market in Korea, on the harbour front in Nampo-dong, and it has been there since just after liberation in 1945, when displaced people began trading on the shore. The name comes from the gravel beach that was there before the quay was built.',
    'It was traditionally run by women, the jagalchi ajumma, and still largely is: the stalls both inside the modern building and along the street outside are mostly worked by women who buy at the morning auction and sell through the day. There are several hundred of them.',
    'The way it works is that you buy a live fish at a stall on the ground floor and take it upstairs, where it is prepared as hoe for a per-person fee and served with side dishes and the bones made into a soup. The street outside has grills doing eel and gizzard shad. The market is also the site of an October festival and the place to understand how Busan actually functions.'
  ],
  see: [
    { n: 'Buying downstairs and eating upstairs',
      d: 'Pick a live fish at a stall, take it up, and it comes back as hoe with the bones in a soup.' },
    { n: 'The jagalchi ajumma',
      d: 'The women who run the stalls and have since 1945. The market is theirs.' },
    { n: 'The street grills',
      d: 'Outside along the quay, doing eel and gizzard shad over charcoal.' },
    { n: 'The auction',
      d: 'Early morning on the wholesale floor, and watchable.' },
    { n: 'Gwangbok-dong food street',
      d: 'Behind the market, with ssiat hotteok, bibim dangmyeon and the Busan street food canon.' },
    { n: 'Jagalchi Festival',
      d: 'In October, with cooking, music and a great deal of free tasting.' }
  ],
  when: 'Any time. Morning for the trade, evening for dinner.',
  stay: 'Two hours.',
  move: 'Jagalchi station on line 1, exit 10.',
  eat: 'Hoe upstairs, grilled eel outside, and a bowl of the bone soup to finish.'
},

'BUS-gamcheon': {
  intro: [
    'Gamcheon was built as a hillside shanty settlement after the Korean War, when refugees and members of the Taegeukdo religious movement settled on the slope above Busan harbour in self-built houses. By the 2000s it was emptying and in decline.',
    'In 2009 an arts project brought in students and artists to work with the remaining residents, painting the houses in blocks of colour, installing sculptures in the lanes and converting a few buildings into galleries and cafes. It worked commercially: the village now receives well over a million visitors a year.',
    'That has created the usual problem. About nine thousand people still live there, in houses two metres from lanes full of visitors, and the complaints about noise, privacy and people entering private yards have been constant. The village has posted quiet signs and route markers. Going on a weekday morning, staying on the marked route and not photographing into windows is the minimum.'
  ],
  see: [
    { n: 'The painted lanes',
      d: 'Houses in blocks of colour down the hillside, with installations in the alleys.' },
    { n: 'The Little Prince sculpture',
      d: 'On a wall overlooking the harbour, which is the queue everybody joins.' },
    { n: 'The view over the harbour',
      d: 'From several points on the slope, which is the thing the paint was added to.' },
    { n: 'The marked route',
      d: 'Posted through the village, which exists because the alternative is people in residents’ yards.' },
    { n: 'Weekday mornings',
      d: 'When the village is quiet, the light is good and nobody’s sleep is being disturbed.' },
    { n: 'The Taegeukdo history',
      d: 'The religious movement that settled the slope in the 1950s, explained at a small centre in the village.' }
  ],
  when: 'Any time. Weekday mornings.',
  stay: 'Two hours.',
  move: 'Toseong station on line 1, exit 6, then bus 2 or 2-2 up the hill.',
  eat: 'Cafes in the village, and better at Jagalchi or Nampo-dong below.'
},

'BUS-haedong-yonggungsa': {
  intro: [
    'Haedong Yonggungsa is a temple built on the rocks at the water’s edge on the northeast coast of Busan, which is unusual: Korean temples are almost always in mountains. It was founded in 1376 by the monk Naong, destroyed in the Japanese invasions and rebuilt in the 1930s.',
    'The approach runs down one hundred and eight steps, one for each of the Buddhist afflictions, past a row of stone zodiac figures, and then across a bridge onto the rock outcrop where the main hall sits with the sea immediately below it. On any day with swell the water breaks against the base of the buildings.',
    'It is a working temple and a popular one, particularly at New Year and on the Buddha’s birthday, and the position means the prayers here are specifically about things that one wish will be granted, which draws students before examinations. Sunrise over the water with the halls in front of it is the reason to be there at six.'
  ],
  see: [
    { n: 'The position',
      d: 'Built on rocks at the water’s edge, with the sea breaking under the halls on any day with swell.' },
    { n: 'Sunrise',
      d: 'Over the water with the temple in front of it, which is why the gate opens before dawn.' },
    { n: 'The 108 steps',
      d: 'One for each Buddhist affliction, down to the bridge, past stone zodiac figures.' },
    { n: 'New Year',
      d: 'When the temple fills for the first sunrise, which is a substantial Korean tradition.' },
    { n: 'The Buddha’s birthday',
      d: 'In May, when the whole complex is hung with lanterns above the water.' },
    { n: 'Osiria nearby',
      d: 'With the Busan skyline capsule train and the Lotte outlet, which is where the coaches stop.' }
  ],
  when: 'Sunrise in any season. May for the lanterns, 1 January for the crowd.',
  stay: 'An hour and a half.',
  move: 'Osiria station on the Donghae line, then a short bus or a twenty-minute walk.',
  eat: 'Stalls at the entrance, and Haeundae twenty minutes away.'
},

'BUS-beomeosa': {
  intro: [
    'Beomeosa was founded in 678 on the eastern slope of Geumjeongsan above Busan, and it is one of the three main temples of the Gyeongsang region and the head temple of its own order branch. It was burned in 1592 and rebuilt from 1613, and the main hall dates from that rebuilding.',
    'The approach is the best part: a long walk up through a wood of old pines and a stone-pillared gate, with a three-storey stone pagoda from the ninth century in the main courtyard. The Daeungjeon main hall of 1614 has an unusually fine painted ceiling and a carved altar canopy, and the stone and timber work generally is from the period rather than later restoration.',
    'The temple also has a serious history in the independence movement: monks from here were central to the 1919 March First demonstrations in Busan. It runs templestay programmes and a Seon meditation centre, and a trail from behind the temple climbs to the Geumjeong fortress wall, which is the standard half-day walk out of Busan.'
  ],
  see: [
    { n: 'The pine approach',
      d: 'A long walk up through old pines to the stone-pillared gate, which is the best arrival in Busan.' },
    { n: 'Daeungjeon',
      d: 'The main hall of 1614, with a painted ceiling and carved altar canopy from the period.' },
    { n: 'The three-storey pagoda',
      d: 'Ninth century, in the main courtyard, from the original Silla foundation.' },
    { n: 'The Geumjeong trail',
      d: 'From behind the temple up to the fortress wall, which is Busan’s standard half-day walk.' },
    { n: 'Templestay',
      d: 'With meditation in the Seon centre, and a good programme for a first attempt.' },
    { n: 'The wisteria valley',
      d: 'Behind the temple, a natural monument, flowering in May.' }
  ],
  when: 'May for the wisteria, late October for colour.',
  stay: 'Two hours, or half a day with the fortress walk.',
  move: 'Beomeosa station on line 1, exit 5, then bus 90 up to the gate.',
  eat: 'Sanchae bibimbap at the restaurants by the gate.'
},

'BUS-gwangalli': {
  intro: [
    'Gwangalli is a beach of about one and a half kilometres on the south side of Busan, and what makes it the better of the city beaches is what is in front of it: the Gwangan bridge, seven and a half kilometres of suspended roadway across the mouth of the bay, lit at night in changing colours.',
    'The beach is narrower than Haeundae and the water is less clean, so fewer people swim; what people do instead is sit on the sand in the evening facing the bridge, which the whole district is organised around. The street behind is a continuous line of cafes, bars and restaurants with upper floors angled at the view.',
    'Since 2023 the city has run a drone show over the bay most weekend evenings, with several hundred drones forming figures above the water, which is free and genuinely impressive and has made the beach busier than it was. The Millak raw fish centre at the eastern end is a multi-storey building of fish stalls with eating floors above.'
  ],
  see: [
    { n: 'The bridge at night',
      d: 'Seven and a half kilometres lit in changing colours across the mouth of the bay.' },
    { n: 'The drone show',
      d: 'Most weekend evenings over the water, with several hundred drones, and free.' },
    { n: 'Sitting on the sand at dusk',
      d: 'Which is what the whole district is organised around, with convenience store beer and chicken.' },
    { n: 'Millak raw fish centre',
      d: 'A multi-storey building of fish stalls with eating floors above, at the eastern end.' },
    { n: 'The cafe street',
      d: 'Behind the beach, with upper floors angled at the bridge view.' },
    { n: 'Hwangnyeongsan',
      d: 'The hill behind, with a road to a viewpoint over the whole bay and bridge.' }
  ],
  when: 'Any time. Evenings, and check the drone show schedule.',
  stay: 'An evening.',
  move: 'Gwangan station on line 2, exit 3 or 5, then a five-minute walk.',
  eat: 'Raw fish at Millak, and the restaurants and bars along the beach road.'
},

'BUS-taejongdae': {
  intro: [
    'Taejongdae is a park on the southern tip of Yeongdo island in Busan, a headland of cliffs falling about a hundred metres into the sea, with a lighthouse, a temple and a coastal path. The name refers to King Taejong Muyeol of Silla, who is said to have practised archery here.',
    'The cliffs are sedimentary rock tilted and eroded into shelves, and the best of them is Sinseon Rock, a wave-cut platform at the base of the cliff below the lighthouse, reached by a steep stairway. The Mother and Child Rock stands offshore, and on a clear day Tsushima is visible fifty kilometres away.',
    'A road circuit of about four kilometres runs round the headland with a shuttle train for anyone who does not want to walk it, and there are several viewpoints along it. At the eastern end a cluster of tented stalls sells raw fish and hoe caught by local haenyeo who still dive here, which is the best thing to do at the end of the circuit.'
  ],
  see: [
    { n: 'Sinseon Rock',
      d: 'A wave-cut platform at the base of the cliff below the lighthouse, down a steep stairway.' },
    { n: 'The circuit',
      d: 'Four kilometres round the headland on foot or by shuttle train, with viewpoints along it.' },
    { n: 'The lighthouse',
      d: 'On the cliff edge, with an observation deck and a small gallery.' },
    { n: 'The haenyeo stalls',
      d: 'Tented, at the eastern end, selling raw fish brought up by divers who still work here.' },
    { n: 'Tsushima',
      d: 'Visible fifty kilometres away on a clear day, which puts Japan on the horizon from Busan.' },
    { n: 'Huinnyeoul nearby',
      d: 'A cliffside village on the western side of Yeongdo, with a coastal path and sea views between houses.' }
  ],
  when: 'Any time. Clear days from October to December for the Tsushima view.',
  stay: 'Three hours.',
  move: 'Bus 8, 30 or 88 from Busan station to the park gate on Yeongdo.',
  eat: 'Raw fish at the haenyeo stalls, which is the point of ending there.'
},

'BUS-huinnyeoul': {
  intro: [
    'Huinnyeoul is a village on the western cliff of Yeongdo island in Busan, built on a narrow shelf between the hillside and a drop to the sea, and it was settled after the Korean War by refugees who had nowhere else to put a house.',
    'The result is a single line of houses two or three deep along a cliff path, with the sea immediately below and the gaps between buildings giving a view out to the harbour and the shipyards. The name means white water village, after the colour of the surf below.',
    'It has been through the same process as Gamcheon: an arts project, cafes in converted houses, and a steady stream of visitors, though on a smaller scale and with a better coastal path. People still live there in numbers. The path along the cliff runs about a kilometre and a half and connects to a tunnel through the headland down to the shore, which is where to end up.'
  ],
  see: [
    { n: 'The cliff path',
      d: 'About a kilometre and a half along the shelf, with the sea below and the harbour opposite.' },
    { n: 'The houses',
      d: 'A single line two or three deep on a narrow shelf, built by refugees with nowhere else to go.' },
    { n: 'The tunnel to the shore',
      d: 'Through the headland at the southern end, down to a rock beach almost nobody reaches.' },
    { n: 'The cafes',
      d: 'In converted houses along the path, several with terraces over the drop.' },
    { n: 'The shipyards opposite',
      d: 'Across the water, with vessels under repair, which is what Yeongdo actually does.' },
    { n: 'Taejongdae',
      d: 'At the other end of the island, which makes the obvious pairing for a day.' }
  ],
  when: 'Any time. Late afternoon for the light on the water.',
  stay: 'Two hours.',
  move: 'Bus 6, 9 or 71 from Nampo-dong across to Yeongdo.',
  eat: 'Cafes along the path, and Jagalchi five minutes back across the bridge.'
},

'BUS-geumjeong-fortress': {
  intro: [
    'Geumjeong Fortress is a mountain fortress wall above Busan, about eighteen and a half kilometres long, which makes it the largest fortress in Korea. The present walls were built from 1703 after the Japanese invasions, specifically to defend the southern coast approach to the interior.',
    'It runs along the ridge of Geumjeongsan at four to eight hundred metres, enclosing a bowl of high ground, and the full circuit takes six to eight hours. Most people walk a section: the standard one is from the North Gate past Wonhyobong to the East Gate, which is about three hours and has the best wall remains.',
    'Getting up is easy. A cable car runs from Oncheonjang up to near the South Gate, and Beomeosa temple on the eastern side has a trail up to the North Gate in about an hour. The high ground inside the walls holds restaurants doing black goat and pajeon, and the mountain is the main weekend walk for a city of three million.'
  ],
  see: [
    { n: 'The North to East Gate section',
      d: 'About three hours along the ridge past Wonhyobong, with the best remaining wall.' },
    { n: 'The scale',
      d: 'Eighteen and a half kilometres, which makes this the largest fortress in Korea.' },
    { n: 'The cable car',
      d: 'From Oncheonjang up to near the South Gate, which removes the climb.' },
    { n: 'The Beomeosa approach',
      d: 'From the temple on the eastern side up to the North Gate in about an hour.' },
    { n: 'The restaurants inside',
      d: 'On the high ground, doing black goat and pajeon, which is how Busan ends a walk.' },
    { n: 'Autumn',
      d: 'Late October, when the ridge turns and the whole city comes up here.' }
  ],
  when: 'April to June and late October. Weekdays for quiet.',
  stay: 'Half a day.',
  move: 'Cable car from Oncheonjang station on line 1, or Beomeosa station then bus 90.',
  eat: 'The restaurants inside the walls, or by Beomeosa gate.'
},

'BUS-songdo-skywalk': {
  intro: [
    'Songdo was Korea’s first public beach, opened in 1913, and by the 1990s it had silted up and declined badly. The city rebuilt it from 2000 with imported sand, which worked, and then added two structures that are now the reason people come.',
    'The Songdo Cloud Trails is a skywalk of about three hundred and sixty-five metres running out from the shore over the water to a rock islet, with glass floor panels in sections and the sea moving underneath. It is free and it is the most direct way to be over the open water in Busan.',
    'The Songdo Marine Cable Car runs one and seven tenths of a kilometre across the bay from the eastern headland to Amnam Park, with crystal-floored cabins available, up to about eighty-six metres above the water. Amnam Park at the far end is a coastal park of cliffs and paths that was closed to the public as a military zone until 1996.'
  ],
  see: [
    { n: 'The Cloud Trails',
      d: 'A 365-metre skywalk out to a rock islet with glass floor sections. Free.' },
    { n: 'The marine cable car',
      d: '1.7 kilometres across the bay at up to eighty-six metres, with crystal-floored cabins.' },
    { n: 'Amnam Park',
      d: 'At the far end: cliffs and coastal paths, closed as a military zone until 1996.' },
    { n: 'The beach',
      d: 'Korea’s first public beach from 1913, rebuilt with imported sand from 2000.' },
    { n: 'The Yonggung suspension bridge',
      d: 'In Amnam Park, over a gorge in the cliffs, with steps down to the rocks.' },
    { n: 'Sunset',
      d: 'West-facing across the bay, which is the hour to take the cable car.' }
  ],
  when: 'Any time. Sunset for the cable car. The skywalk closes in high wind.',
  stay: 'Three hours.',
  move: 'Bus 6, 26 or 30 from Nampo-dong, about twenty minutes.',
  eat: 'Seafood at the restaurants behind the beach, and jjajangmyeon at the long-running local places.'
},

'BUS-un-cemetery': {
  intro: [
    'The United Nations Memorial Cemetery in Busan is the only UN cemetery in the world, established in 1951 for the dead of the Korean War, and it holds around two thousand three hundred graves from eleven countries, with memorials to the forty thousand-odd from twenty-two nations who died.',
    'It is laid out as a park of about fourteen hectares with national sections, a wall of names, a chapel, a memorial hall and a Turkish monument, and the maintenance is immaculate. The United Kingdom has the largest number of graves, followed by Turkey, Canada, Australia and the Netherlands.',
    'A ceremony is held each 11 November at eleven in the morning, called Turn Toward Busan, in which participants around the world face this cemetery for a minute of silence. The grounds are quiet, free and almost entirely unvisited by foreign travellers, which given what they are is worth correcting. The Busan Museum is next door.'
  ],
  see: [
    { n: 'The national sections',
      d: 'Graves from eleven countries, with the United Kingdom holding the largest number.' },
    { n: 'The wall of names',
      d: 'For the forty thousand-odd dead from twenty-two nations who are not buried here.' },
    { n: 'Turn Toward Busan',
      d: 'Each 11 November at eleven, when participants worldwide face this cemetery for a minute’s silence.' },
    { n: 'The memorial hall',
      d: 'With the record of each contributing nation and the course of the war.' },
    { n: 'The grounds',
      d: 'Fourteen hectares, immaculately kept, free, and almost never visited by foreign travellers.' },
    { n: 'The Busan Museum',
      d: 'Next door, covering the city’s history including its role as the wartime provisional capital.' }
  ],
  when: 'Any time. 11 November for the ceremony.',
  stay: 'An hour and a half.',
  move: 'UN Memorial Park entrance, bus 134 or a short ride from Daeyeon station on line 2.',
  eat: 'Nothing on site. Gwangalli is ten minutes away.'
},

'BUS-bosu-book-street': {
  intro: [
    'Bosu-dong Book Street runs for about two hundred metres in Nampo-dong and it is the largest secondhand book market in Korea. It began in 1950, when a couple who had fled south set up a stall selling books on a pavement; the street grew around them through the war and after it.',
    'There were over seventy shops at its peak and there are now around forty, which is the usual trajectory. What is in them is dense, floor to ceiling, mostly Korean but with sections of foreign-language books, old textbooks, magazines, comics and a reasonable amount of genuinely rare material if you have time to look.',
    'It is next to the Gukje and Bupyeong markets, the Jagalchi fish market and the Nampo-dong cinema street, which together make up the old centre of Busan and are all walkable from each other. The street has a small cultural centre about its own history, and the shops open roughly ten to seven with some closing on Sundays.'
  ],
  see: [
    { n: 'The shops',
      d: 'Around forty of them, floor to ceiling, with foreign-language sections and some rare material.' },
    { n: 'The founding story',
      d: 'A refugee couple selling books on the pavement in 1950, with the street growing round them.' },
    { n: 'The cultural centre',
      d: 'Small, on the street’s own history and the wartime refugee economy that produced it.' },
    { n: 'Gukje and Bupyeong markets',
      d: 'Immediately adjacent, the latter known as Kkangtong market and for its night food stalls.' },
    { n: 'Nampo-dong cinema street',
      d: 'Where the Busan International Film Festival began, with handprints in the pavement.' },
    { n: 'Jagalchi',
      d: 'Five minutes away, which makes the whole old centre one walk.' }
  ],
  when: 'Any time. Some shops close on Sundays.',
  stay: 'An hour and a half.',
  move: 'Jagalchi or Nampo station on line 1, then a short walk.',
  eat: 'Bupyeong market night stalls, and ssiat hotteok on Gwangbok-dong.'
},

'GYB-hahoe': {
  intro: [
    'Hahoe is a village in a bend of the Nakdong river near Andong, inhabited since the fifteenth century by the Ryu clan, with about a hundred and twenty traditional houses still standing and still lived in. UNESCO listed it with Yangdong in 2010.',
    'The name means river bend, and the geomancy is the whole point: the river loops almost all the way round the village, there is a hill behind it and a cliff opposite, which is a textbook auspicious site and was deliberately chosen. The layout is organised around that rather than around a street grid.',
    'The village is the home of the Hahoe byeolsingut talnori, a mask dance drama performed by villagers from the twelfth century as a ritual and as satire against the yangban class, with carved wooden masks that are national treasures. Performances are given several times a week in a yard by the entrance from March to November, and they are genuinely funny.'
  ],
  see: [
    { n: 'The mask dance',
      d: 'Performed several times a week from March to November, as ritual and as satire. Genuinely funny.' },
    { n: 'The masks',
      d: 'Carved wooden, from the twelfth century onwards, with the originals designated national treasures.' },
    { n: 'Yangjindang and Chunghyodang',
      d: 'The two main clan houses, both open, from the sixteenth and seventeenth centuries.' },
    { n: 'The river bend',
      d: 'Looping almost all the way round the village, which is why it was built here.' },
    { n: 'Buyongdae',
      d: 'The cliff opposite, reached by a ferry across the river, with the whole village laid out below.' },
    { n: 'The thatched houses',
      d: 'Alongside the tiled gentry ones, which maps the Joseon social order onto the village.' }
  ],
  when: 'April to June and late October. Check the mask dance schedule.',
  stay: 'Half a day, or a night in a village guesthouse.',
  move: 'Thirty minutes west of Andong by bus 46.',
  eat: 'Andong jjimdak and heotjesabap at the village restaurants.'
},

'GYB-andong': {
  intro: [
    'Andong is a city of about one hundred and fifty thousand in the middle of Gyeongsangbuk province, and it describes itself as the capital of Korean Confucian culture, which is more than marketing: the region produced a disproportionate share of Joseon scholars and the clan and academy structures here survived longer than anywhere.',
    'The city holds Dosan Seowon, the academy of Yi Hwang, the most important Confucian philosopher in Korean history, whose face is on the thousand-won note; the Hahoe village; and a substantial number of clan houses and village shrines in the surrounding county.',
    'Its food is distinctive. Andong jjimdak is chicken braised with soy, glass noodles, potato and chilli in a large shared dish and was invented in the city’s old market; heotjesabap is a bibimbap made with the dishes from a Confucian ancestral rite; and Andong soju is a strong distilled rice spirit with its own museum. The Hahoe mask dance festival is held each September or October.'
  ],
  see: [
    { n: 'Andong jjimdak',
      d: 'Chicken braised with soy, glass noodles and chilli, invented in the city market, served to share.' },
    { n: 'Dosan Seowon',
      d: 'Yi Hwang’s Confucian academy, UNESCO listed, forty minutes north of the city.' },
    { n: 'Hahoe',
      d: 'The UNESCO-listed village thirty minutes west, with the mask dance.' },
    { n: 'Woryeonggyo',
      d: 'A three-hundred-and-eighty-metre wooden footbridge over the Nakdong, lit at night.' },
    { n: 'The mask dance festival',
      d: 'Each September or October, with troupes from across Asia alongside the Hahoe performance.' },
    { n: 'Bongjeongsa',
      d: 'A temple whose Geungnakjeon is the oldest wooden building in Korea, from the twelfth century.' }
  ],
  when: 'April to June and late October. September or October for the festival.',
  stay: 'Two nights.',
  move: 'KTX from Seoul to Andong in two hours.',
  eat: 'Jjimdak, heotjesabap, Andong salted mackerel, and Andong soju.'
},

'GYB-dosan-seowon': {
  intro: [
    'Dosan Seowon is the Confucian academy founded in 1574 in memory of Yi Hwang, known by his pen name Toegye, who is the most important Confucian philosopher Korea produced and whose interpretation of neo-Confucianism shaped Joseon intellectual life for three centuries. He is on the thousand-won note.',
    'He built a small study here himself, Dosan Seodang, in 1561 after retiring from court, and taught in it for the last decade of his life; the academy was built around it after his death by his students. It is one of the nine seowon UNESCO listed together in 2019.',
    'The site is spare and small-scale: the original study, a lecture hall, student dormitories, a library and a shrine, laid out on a slope above the Nakdong river with the water and hills in front. Yi Hwang’s own study is the most affecting part, because it is genuinely modest: three rooms, with a plaque he wrote himself. The Korean Studies Advancement Centre nearby holds the regional clan archives.'
  ],
  see: [
    { n: 'Dosan Seodang',
      d: 'Yi Hwang’s own study from 1561, three modest rooms with a plaque he wrote himself.' },
    { n: 'The academy',
      d: 'Lecture hall, dormitories, library and shrine on a slope above the river. UNESCO listed in 2019.' },
    { n: 'The setting',
      d: 'Above the Nakdong with water and hills in front, which was chosen for exactly that.' },
    { n: 'The library',
      d: 'Which held several thousand volumes, with the wood-block printing collection associated with it.' },
    { n: 'The Korean Studies Advancement Centre',
      d: 'Nearby, holding the regional clan archives and a very large collection of printing blocks.' },
    { n: 'Late October',
      d: 'When the valley turns and almost nobody is there.' }
  ],
  when: 'April to June and late October.',
  stay: 'An hour and a half.',
  move: 'Forty minutes north of Andong by bus 67.',
  eat: 'Nothing nearby. Andong.'
},

'GYB-juwangsan': {
  intro: [
    'Juwangsan is a national park in the north of Gyeongsangbuk province, and it is the smallest of the mainland national parks and one of the least visited. It is a mass of eroded volcanic rock with gorges cut into it, and the rock faces are what make it distinctive: steep, pale and in places overhanging.',
    'The main walk goes up the Jubang valley, which narrows into a gorge with vertical walls a few metres apart and a path that in places is a boardwalk bolted to the rock, past three waterfalls. It takes about three hours return and involves no climbing, which makes it one of the best value walks in Korea.',
    'The park also has Jusan reservoir, where a flooded willow stand produces a reflection at dawn that is a standard Korean photograph, and Dalgi mineral spring, a carbonated iron spring whose water is used to cook the local chicken dish. Autumn colour here is good and comes slightly later than further north.'
  ],
  see: [
    { n: 'The Jubang gorge',
      d: 'Vertical walls a few metres apart with a bolted boardwalk between them, past three waterfalls.' },
    { n: 'Jusan reservoir',
      d: 'A flooded willow stand with a dawn reflection, which is a standard Korean photograph.' },
    { n: 'Dalgi mineral spring',
      d: 'Carbonated and iron-rich, used to cook the local chicken dish, and drinkable at the source.' },
    { n: 'Daejeonsa',
      d: 'The temple at the park entrance, from 672, with the rock faces directly behind it.' },
    { n: 'The rock faces',
      d: 'Eroded volcanic rock, pale and in places overhanging, which is unlike Korea’s granite mountains.' },
    { n: 'How quiet it is',
      d: 'The least visited mainland national park, which for a gorge this good is remarkable.' }
  ],
  when: 'Late October for colour, May and June for green. Dawn at the reservoir.',
  stay: 'Half a day.',
  move: 'Cheongsong, three hours from Seoul by bus, then a local bus to the park.',
  eat: 'Dalgi baeksuk, chicken boiled in the mineral water, at the restaurants near the spring.'
},

'GYB-ulleungdo': {
  intro: [
    'Ulleungdo is a volcanic island about a hundred and thirty kilometres off the east coast, roughly seventy-three square kilometres, with around nine thousand residents. It rises steeply out of deep water, there is almost no flat ground, and the coast road took decades to complete because of the cliffs.',
    'It is a genuinely remote place by Korean standards. The ferry takes two and a half to three hours from Pohang or Gangneung and is frequently cancelled by weather; an airport has been under construction for years. The island has its own species, including an endemic deciduous tree flora, and about forty per cent of it is forest reserve.',
    'The landscape is cliffs, sea stacks and a central caldera, Nari Basin, which is the only flat farmland. The coastal walkways at Haengnam and the Dodong lighthouse path are the easiest access to the geology, and Seonginbong, the summit at nine hundred and eighty-four metres, is a three-hour climb through forest. Dokdo, the disputed islets, is a further ninety kilometres east and reached by boat from here.'
  ],
  see: [
    { n: 'The coastal walkways',
      d: 'At Haengnam and Dodong, bolted along the cliffs above deep water. The best of the island.' },
    { n: 'Nari Basin',
      d: 'The central caldera, the only flat land, with farms and a walking route across it.' },
    { n: 'Seonginbong',
      d: 'The summit at 984 metres, a three-hour climb through endemic forest.' },
    { n: 'Gwaneumdo',
      d: 'A small island joined by a bridge, with a path round it and sea caves below.' },
    { n: 'Dokdo',
      d: 'Ninety kilometres further east, reached by boat from here, with landing subject to weather.' },
    { n: 'The ferry',
      d: 'Two and a half to three hours and frequently cancelled. Build slack into any plan.' }
  ],
  when: 'May to June and September to October. The crossing is unreliable from November to March.',
  stay: 'Three nights, with a day of slack for the ferry.',
  move: 'Ferries from Pohang, Gangneung and Donghae. Check sailings daily, not in advance.',
  eat: 'Squid in every form, sanmaneul, a local wild garlic, and honghapbap, mussel rice.'
},

'GYB-buseoksa': {
  intro: [
    'Buseoksa was founded in 676 by the monk Uisang and it holds Muryangsujeon, a main hall from 1376 which is among the oldest wooden buildings in Korea and is generally regarded as the finest. It is a Goryeo-period structure that has never been substantially rebuilt.',
    'What makes it the finest is the proportion and the joinery. The bracket system, the entasis on the columns, the way the roof curves and the relationship between the hall and the terrace it sits on are all studied by Korean architects as the reference case. Inside is a clay seated Amitabha from the same period, set to one side rather than centrally, which is unusual.',
    'The site is laid out as a sequence of stone terraces climbing a slope, so that the hall is reached through a series of levels and gates with the valley opening out behind, and the view from the terrace at dusk over the ranges towards Sobaeksan is the other reason to come. Beyond it is the Josadang, a smaller hall from 1377 whose wall paintings are the oldest surviving in Korea.'
  ],
  see: [
    { n: 'Muryangsujeon',
      d: 'The main hall from 1376, among the oldest wooden buildings in Korea and widely held the finest.' },
    { n: 'The clay Amitabha',
      d: 'Goryeo period, inside the hall, placed to one side rather than centrally, which is unusual.' },
    { n: 'The terraces',
      d: 'Stone levels climbing the slope so the hall is reached through a sequence of gates.' },
    { n: 'The view from the terrace',
      d: 'Over the ranges towards Sobaeksan, best at dusk, which is why the site was chosen.' },
    { n: 'Josadang',
      d: 'A smaller hall of 1377 holding the oldest surviving wall paintings in Korea.' },
    { n: 'The floating stone',
      d: 'The rock the temple is named for, beside the main hall, with a story attached to Uisang.' }
  ],
  when: 'Late October for colour, April to June otherwise. Dusk for the view.',
  stay: 'Two hours.',
  move: 'Yeongju, two and a half hours from Seoul by train, then a local bus to the temple.',
  eat: 'Sanchae bibimbap at the gate, and Yeongju is known for its apples and its beef.'
},

'GYB-mungyeong': {
  intro: [
    'Mungyeong Saejae is a pass through the Sobaek range that was the main road between Seoul and the southeast for most of the Joseon period: everyone going to the capital from Gyeongsang province walked over it, including candidates travelling to sit the civil service examinations.',
    'The route runs about six and a half kilometres over the pass with three gates along it, and it was closed to vehicles and restored as a walking road, which means you walk an unpaved Joseon highway between stone-walled gates with the original surface. It is one of the best walks in Korea for reasons that have nothing to do with scenery.',
    'The county also has a coal mining museum, because this was a mining area until the 1990s; a rail bike on a disused line; and a very large open-air film set at Mungyeongsaejae that has been used for a long list of Korean historical dramas and is open to visitors. The county produces apples and omija berries.'
  ],
  see: [
    { n: 'The Saejae road',
      d: 'Six and a half kilometres of unpaved Joseon highway over the pass, with three stone gates.' },
    { n: 'The three gates',
      d: 'Juheulgwan, Jogokgwan and Joryeonggwan, spaced along the route, all restored.' },
    { n: 'The film set',
      d: 'A large open-air set used for a long list of historical dramas, open to visitors.' },
    { n: 'The coal museum',
      d: 'On the county’s mining history, with a section of underground gallery to walk.' },
    { n: 'The rail bike',
      d: 'On a disused line through tunnels, which is the standard family activity here.' },
    { n: 'Late October',
      d: 'When the pass turns, which is the best time to walk the old road.' }
  ],
  when: 'April to June and late October.',
  stay: 'Half a day.',
  move: 'Mungyeong, two and a half hours from Seoul by bus, then a local bus to the pass.',
  eat: 'Mungyeong apples, omija tea, and the local pork.'
},

'GYB-cheongnyangsan': {
  intro: [
    'Cheongnyangsan is a mountain in Bonghwa county in the north of Gyeongsangbuk province, eight hundred and seventy metres, and it is a provincial park of steep rock peaks above the Nakdong river. Yi Hwang, the Confucian philosopher, taught and wrote here, and the mountain appears repeatedly in his poetry.',
    'The main interest is the suspension bridge: Haneuldari, ninety metres long and seventy metres above the ground, slung between two peaks, which was built in 2008 and was the longest mountain suspension bridge in Korea when it opened. Getting to it takes about forty minutes of steep climbing.',
    'There is also Cheongnyangsa, a temple on the slope founded in 663 with a hall built against a rock face, and Ocheong Pavilion, a reconstruction of the study where Yi Hwang worked. The ridge beyond the bridge continues to the summit with chains and stairways in places, and the whole walk is three to four hours.'
  ],
  see: [
    { n: 'Haneuldari',
      d: 'A ninety-metre suspension bridge seventy metres above the ground, between two peaks.' },
    { n: 'Cheongnyangsa',
      d: 'A temple from 663 with a hall built directly against a rock face.' },
    { n: 'The ridge to the summit',
      d: 'Beyond the bridge, with chains and stairways in places, three to four hours in total.' },
    { n: 'Yi Hwang’s study',
      d: 'Reconstructed as Ocheong Pavilion, where he taught and wrote, with the river below.' },
    { n: 'The Nakdong river',
      d: 'Below the mountain, with a riverside road that is one of the better drives in the province.' },
    { n: 'Late October',
      d: 'When the rock peaks have colour between them, which is the season here.' }
  ],
  when: 'Late October for colour, May and June for green.',
  stay: 'Half a day.',
  move: 'Bonghwa or Andong, then a local bus. A car is considerably easier.',
  eat: 'Songi mushroom dishes in season, which Bonghwa is known for.'
},

'GYB-bonghwa': {
  intro: [
    'Bonghwa is a mountain county in the far north of Gyeongsangbuk province, almost entirely forested, with the lowest population density of any county in South Korea outside the mountains of Gangwon. It sits on the Baekdudaegan, the main watershed ridge running the length of the peninsula.',
    'The Baekdudaegan Arboretum, opened in 2018, is the largest in Asia at about five thousand hectares, and it holds the Seed Vault Centre, one of only two underground seed vaults in the world alongside Svalbard, storing wild plant seeds against extinction. The arboretum has a tram, a bear observation area and several themed gardens.',
    'The county is also known for songi, pine mushrooms, which grow wild under red pine here and are among the most expensive foodstuffs in Korea, with the autumn crop sold at auction. The Baekdudaegan ridge walk passes through, Cheongnyangsan is to the south, and the Bonghwa Chueo tang, a freshwater loach soup, is the local dish.'
  ],
  see: [
    { n: 'The Baekdudaegan Arboretum',
      d: 'Five thousand hectares, the largest in Asia, with a tram, themed gardens and a bear enclosure.' },
    { n: 'The Seed Vault',
      d: 'One of two underground wild-plant seed vaults in the world, the other being Svalbard.' },
    { n: 'Songi mushrooms',
      d: 'Wild pine mushrooms, among the most expensive foods in Korea, with an autumn auction.' },
    { n: 'The Baekdudaegan ridge',
      d: 'The main watershed of the peninsula, with walking sections through the county.' },
    { n: 'Chuncheon-gil and the Nakdong',
      d: 'The upper Nakdong river valley, with a quiet road and almost no traffic.' },
    { n: 'Cheongnyangsan',
      d: 'Just south, with the suspension bridge and Yi Hwang’s study.' }
  ],
  when: 'Late September and October for mushrooms and colour. Spring for the arboretum.',
  stay: 'One night.',
  move: 'Three and a half hours from Seoul. The Jungang line train to Bonghwa, then local buses.',
  eat: 'Songi in season, chueo tang, and the county’s beef.'
},

'GYB-pohang': {
  intro: [
    'Pohang is an industrial city of about five hundred thousand on the east coast, built around POSCO, which was founded here in 1968 and is one of the largest steel producers in the world. The works dominate the southern side of the city and the whole economy with it.',
    'For a visitor the interest is at the edges. Homigot, a cape at the easternmost point of the mainland, has a sculpture of a hand rising out of the sea called the Hand of Harmony and is a major sunrise site on 1 January. Jukdo market in the city is one of the largest fish markets on the east coast.',
    'Pohang is also the ferry port for Ulleungdo, which is the practical reason most travellers pass through, and the city is the terminus of the KTX from Seoul. Bogyeongsa, a temple in a valley north of the city with twelve waterfalls above it on a walking route, is the best thing in the surrounding area and almost nobody who comes here for the ferry bothers with it.'
  ],
  see: [
    { n: 'Homigot',
      d: 'The easternmost cape on the mainland, with the Hand of Harmony sculpture and a 1 January sunrise crowd.' },
    { n: 'Bogyeongsa',
      d: 'A temple north of the city with a valley walk past twelve waterfalls above it.' },
    { n: 'Jukdo market',
      d: 'One of the largest fish markets on the east coast, with eating floors above the stalls.' },
    { n: 'The Ulleungdo ferry',
      d: 'From the passenger terminal, which is the practical reason most travellers are here.' },
    { n: 'Space Walk',
      d: 'A walkable steel sculpture like a roller coaster track on a hill above the city, free, and POSCO-funded.' },
    { n: 'The steelworks',
      d: 'Visible across the southern city, and the reason Pohang exists in its current form.' }
  ],
  when: 'Any time. 1 January for the sunrise, autumn for Bogyeongsa.',
  stay: 'One night, usually in transit.',
  move: 'KTX from Seoul in two and a half hours. Ferries to Ulleungdo.',
  eat: 'Gwamegi, wind-dried herring, which is a Pohang specialty eaten in winter, and raw fish at Jukdo.'
},

'GYB-gyeongju-sea': {
  intro: [
    'Yeongdeok is a county on the east coast north of Pohang, and it is known throughout Korea for one thing: snow crab. The Yeongdeok daege is caught in deep water off this coast between about November and May, with the peak in February and March, and the county sells it at the Ganggu and Chuksan ports.',
    'The way it is eaten is specific. The crab is steamed whole, the legs are eaten first, and then the body shell is used as a bowl: rice, roe and sesame oil are mixed in it at the table, which is the point of the whole exercise. A large crab costs a substantial amount and the price is by weight and by whether the shell is hard.',
    'The county also has a coastal cycle and walking route, the Blue Road, running about sixty-four kilometres along the shore in four sections with lighthouses, fishing villages and cliffs, and almost no development. The Jangsa and Goraebul beaches are long and empty, and the whole coast is considerably quieter than Gangwon further north.'
  ],
  see: [
    { n: 'Snow crab at Ganggu',
      d: 'Steamed whole, with rice and roe mixed in the shell at the table. February and March for the peak.' },
    { n: 'The Blue Road',
      d: 'Sixty-four kilometres of coastal walking route in four sections, with lighthouses and fishing villages.' },
    { n: 'Goraebul beach',
      d: 'Eight kilometres of sand with a pine belt behind it, and almost nobody on it.' },
    { n: 'Chuksan port',
      d: 'With a lighthouse walk, a footbridge and the crab market.' },
    { n: 'The crab prices',
      d: 'By weight and by shell hardness. Ask for the hard-shell grade and expect to pay for it.' },
    { n: 'Samsa Marine Park',
      d: 'At Ganggu, on the headland, with a walkway over the water and a bell tower.' }
  ],
  when: 'February and March for crab. April to October for the coastal route.',
  stay: 'One night.',
  move: 'An hour north of Pohang by bus, or the Donghae line train to Yeongdeok.',
  eat: 'Snow crab, and the shell rice afterwards, which is non-negotiable.'
},

'GYB-yeongju': {
  intro: [
    'Yeongju is a city in the north of Gyeongsangbuk province at the foot of Sobaeksan, and it is best known for Buseoksa, the temple whose main hall of 1376 is among the oldest and finest wooden buildings in Korea, about twenty minutes outside the city.',
    'It also has Sosu Seowon, founded in 1543, which was the first Confucian academy in Korea and is therefore the model for all the others; it is one of the nine UNESCO-listed seowon and it sits beside a stream with a pine wood and a cluster of associated buildings including a traditional village of relocated houses.',
    'The city is an apple-growing centre, and the orchards cover the slopes around it; the harvest runs from late September through November and the county holds a festival. Sobaeksan national park is immediately north, with a ridge of rounded summits above fifteen hundred metres that turns pink with royal azalea in late May and early June.'
  ],
  see: [
    { n: 'Buseoksa',
      d: 'Twenty minutes out, with the 1376 main hall, among the oldest wooden buildings in Korea.' },
    { n: 'Sosu Seowon',
      d: 'Founded in 1543, the first Confucian academy in Korea and the model for the rest. UNESCO listed.' },
    { n: 'Sobaeksan',
      d: 'Immediately north, with royal azalea on the ridge in late May and early June.' },
    { n: 'The apple orchards',
      d: 'On the slopes around the city, with the harvest from late September to November.' },
    { n: 'Seonbichon',
      d: 'A village of relocated Joseon houses beside Sosu Seowon, with stays available.' },
    { n: 'Huibangsa and the waterfall',
      d: 'On the Sobaeksan approach, with a twenty-eight-metre fall and a temple above it.' }
  ],
  when: 'Late May for azalea, October for apples and colour.',
  stay: 'One or two nights.',
  move: 'Two and a half hours from Seoul on the Jungang line train to Yeongju.',
  eat: 'Yeongju apples, and the local beef, which the city promotes heavily.'
},

'CHC-gongju': {
  intro: [
    'Gongju was the capital of Baekje from 475 to 538, when it was called Ungjin, after the kingdom lost its first capital near modern Seoul to Goguryeo and the court fled south. It held the capital for sixty-three years before moving again to Buyeo.',
    'Gongsanseong, the fortress above the Geum river, is the main survival: about two and a half kilometres of wall on a ridge, with gates, pavilions and a path round the whole circuit, which takes about an hour and a half and gives you the river on one side and the city on the other. It is part of the UNESCO Baekje listing of 2015.',
    'The other site is the royal tomb cluster at Songsan-ri, and specifically the tomb of King Muryeong, found undisturbed in 1971: it is a brick-built vaulted chamber in Chinese style and it yielded over four thousand objects including the king’s gold crown ornaments, which are now in the Gongju National Museum. The tomb itself is closed; a full-scale replica is next to it.'
  ],
  see: [
    { n: 'Gongsanseong',
      d: 'Two and a half kilometres of fortress wall above the Geum river, walkable in ninety minutes.' },
    { n: 'The tomb of King Muryeong',
      d: 'Found undisturbed in 1971, with over four thousand objects. A replica is open; the tomb is closed.' },
    { n: 'Gongju National Museum',
      d: 'Holding the Muryeong tomb material, including the gold crown ornaments. Excellent and free.' },
    { n: 'The Baekje gold',
      d: 'Finer and more restrained than the Silla work, which is the useful comparison to make.' },
    { n: 'Magoksa',
      d: 'Twenty minutes out, a temple of 640 in a river bend, UNESCO listed as a Korean mountain temple.' },
    { n: 'The night lighting',
      d: 'The fortress wall is lit after dark, and the circuit is open and quiet in the evening.' }
  ],
  when: 'April to June and September to November.',
  stay: 'One night.',
  move: 'KTX to Gongju station in about an hour from Seoul, then a local bus into town.',
  eat: 'Gongju is known for its chestnuts and for kalguksu made with them.'
},

'CHC-buyeo': {
  intro: [
    'Buyeo was the last capital of Baekje, from 538 until the kingdom fell to a combined Silla and Tang force in 660, when it was called Sabi. The destruction was thorough, which is why there is less standing here than at Gongju and why what survives is mostly in the ground or in the museum.',
    'Busosan, the hill above the river, held the royal palace and now has a fortress wall, pavilions and a path down to Nakhwaam, a cliff over the Baengma river from which, according to the account, three thousand court women threw themselves when the city fell. A boat runs from below it.',
    'Jeongnimsa temple site holds a five-storey stone pagoda from the Baekje period which is one of only two surviving, and the Buyeo National Museum holds the Baekje gilt-bronze incense burner, an object of such quality that it reset assessments of Baekje metalwork when it was found in 1993. All of it is part of the 2015 UNESCO listing.'
  ],
  see: [
    { n: 'The gilt-bronze incense burner',
      d: 'In the museum, from a 1993 excavation, and one of the finest metal objects made anywhere in the period.' },
    { n: 'The Jeongnimsa pagoda',
      d: 'Five storeys of stone from the Baekje period, one of only two that survive.' },
    { n: 'Busosan',
      d: 'The palace hill with a fortress wall, pavilions and the path down to Nakhwaam cliff.' },
    { n: 'Nakhwaam',
      d: 'The cliff over the river, with the account of the court women, and a boat from below it.' },
    { n: 'Gungnamji',
      d: 'A reconstructed palace pond of 634, the earliest recorded artificial pond in Korea, with lotus in July.' },
    { n: 'Buyeo National Museum',
      d: 'The best Baekje collection anywhere, and free.' }
  ],
  when: 'April to June and July for the lotus at Gungnamji.',
  stay: 'One night.',
  move: 'Two hours from Seoul by bus, or KTX to Gongju then an hour by bus.',
  eat: 'Lotus leaf rice and the local eel, plus Baekje-themed set meals near Busosan.'
},

'CHC-danyang': {
  intro: [
    'Danyang is a county in the north of Chungcheongbuk province on the Namhan river, surrounded by limestone mountains, and it is the base for Sobaeksan national park and for a set of caves and river scenery known collectively as the eight scenic views of Danyang.',
    'The river is the organising feature. Dodamsambong, three limestone pinnacles standing in the water, is the county symbol and is a few minutes from the town; the Mancheonha Skywalk, eighty metres above a bend in the river, gives the view over the whole valley; and boat trips run on the reservoir formed by the Chungju dam.',
    'The caves are limestone and there are three open: Gosu, Nodong and Cheondong, of which Gosu is the largest and best developed, with a kilometre and a quarter of walkway through chambers and formations and some genuinely tight sections. Guinsa, an enormous modern temple complex in a narrow valley, is twenty minutes away and is unlike anything else in Korean Buddhism.'
  ],
  see: [
    { n: 'Dodamsambong',
      d: 'Three limestone pinnacles standing in the river, which is the county symbol, with a walkway alongside.' },
    { n: 'Gosu cave',
      d: 'A kilometre and a quarter of walkway through limestone chambers, with some very tight sections.' },
    { n: 'Mancheonha Skywalk',
      d: 'Eighty metres above a river bend, with a glass floor and a zipline down.' },
    { n: 'Guinsa',
      d: 'An enormous modern temple complex stacked up a narrow valley. Twenty minutes away and extraordinary.' },
    { n: 'Sobaeksan',
      d: 'The national park, with royal azalea on the ridge in late May and early June.' },
    { n: 'Ondal cave and theme park',
      d: 'A second cave with a walkway, plus a set of viewpoints over the river.' }
  ],
  when: 'Late May for azalea, late October for colour. The caves work year round.',
  stay: 'Two nights.',
  move: 'Two hours from Seoul on the Jungang line train to Danyang.',
  eat: 'Danyang garlic, which the county is known for, in bulgogi and in a fried form.'
},

'CHC-sobaeksan': {
  intro: [
    'Sobaeksan is a national park on the border of Chungcheongbuk and Gyeongsangbuk provinces, with the summit at Birobong at one thousand four hundred and thirty-nine metres, and the character of it is quite different from Korea’s granite mountains: the summits are rounded, grassed and open, with the treeline well below them.',
    'That makes the ridge walk unusual for Korea. From Birobong the ridge runs north to Gukmangbong and Yeonhwabong over open grass with long views in both directions, and it is one of very few places in the country where you can walk for hours above the trees.',
    'Two seasons matter. In late May and early June the ridge turns pink with royal azalea, which is the park’s main draw and brings substantial numbers; and in winter the summit carries heavy rime ice and wind, with temperatures and gusts that catch people out, so it is a serious winter mountain. There is also an astronomical observatory on Yeonhwabong, placed there for the clear air.'
  ],
  see: [
    { n: 'The open ridge',
      d: 'Grassed and above the treeline from Birobong north, which is rare in Korea.' },
    { n: 'The royal azalea',
      d: 'Late May and early June along the ridge, which is the park’s main season.' },
    { n: 'Birobong',
      d: 'The summit at 1,439 metres, about three hours up from Huibangsa on the southern side.' },
    { n: 'The winter rime',
      d: 'Heavy on the summit, with serious wind. A real winter mountain rather than a walk in snow.' },
    { n: 'The observatory',
      d: 'On Yeonhwabong, placed for the clear air, with public viewing nights.' },
    { n: 'Huibangsa',
      d: 'A temple on the southern approach with a twenty-eight-metre waterfall below it.' }
  ],
  when: 'Late May and early June for azalea, late October for colour.',
  stay: 'A full day.',
  move: 'Danyang or Yeongju, then local buses to Huibangsa or the northern trailheads.',
  eat: 'Sanchae bibimbap at the trailhead villages.'
},

'CHC-guinsa': {
  intro: [
    'Guinsa is the head temple of the Cheontae order and it is unlike any other Buddhist site in Korea. It was founded in 1945 by the monk Sangwol and built up from the 1960s in a very narrow valley near Danyang, with the result that the buildings are stacked up the valley sides in tiers rather than spread out on a level.',
    'There are about fifty buildings, several of them five storeys, in concrete and timber with heavy painted decoration, climbing a kilometre up the gorge. The main hall at the top seats several thousand. The scale and the vertical stacking make it feel more like a hill town than a temple complex, and the walk up through it is continuously surprising.',
    'The order is a reformist one and the temple runs on strict rules: no smoking, no alcohol, specific behaviour inside halls, and a monastic community that is substantial and visible. It is free, it receives very few foreign visitors, and the approach walk from the car park up through the gorge past the tiers is one of the more striking things in central Korea.'
  ],
  see: [
    { n: 'The stacked valley',
      d: 'Fifty buildings, several five storeys, climbing a kilometre up a narrow gorge in tiers.' },
    { n: 'The main hall',
      d: 'At the top, seating several thousand, which is the largest Buddhist hall in Korea.' },
    { n: 'The walk up',
      d: 'From the car park through the gorge past the tiers, continuously surprising.' },
    { n: 'The painted decoration',
      d: 'Heavy and modern, in a style that divides opinion sharply, and consistent across the whole complex.' },
    { n: 'The rules',
      d: 'Strict on behaviour, smoking and alcohol. Posted, and taken seriously.' },
    { n: 'How few foreigners come',
      d: 'Almost none, for a site of this scale, which is itself part of the experience.' }
  ],
  when: 'April to June and late October.',
  stay: 'Two hours.',
  move: 'Twenty minutes from Danyang by bus or taxi.',
  eat: 'A free temple canteen for visitors, which is part of the order’s practice.'
},

'CHC-magoksa': {
  intro: [
    'Magoksa is a temple near Gongju founded in 640, set in a bend of a stream in a wooded valley, and it is one of the seven Korean mountain temples UNESCO listed together in 2018. The layout is unusual in that the stream divides the complex in two, with a bridge between the halls.',
    'The Daeungbojeon and Daegwangbojeon main halls are seventeenth century, and the five-storey stone pagoda in the courtyard has a bronze finial in a Tibetan style that reflects Yuan-period influence and is one of only three of its kind. The woodwork and the painted interiors are of a high standard and have not been over-restored.',
    'The temple has a specific history: Kim Gu, the independence leader who later headed the provisional government, hid here as a monk for a period after assassinating a Japanese officer in 1896, and the hall he stayed in is marked. The valley walk round the complex, the Baengnyeon-dong path, is about five kilometres and is as good as the temple.'
  ],
  see: [
    { n: 'The stream through the complex',
      d: 'Dividing the temple in two with a bridge between the halls, which is unusual in Korea.' },
    { n: 'The five-storey pagoda',
      d: 'With a bronze finial in Tibetan style from Yuan influence. One of only three like it.' },
    { n: 'Daegwangbojeon',
      d: 'A seventeenth-century hall with a painted interior that has not been over-restored.' },
    { n: 'Kim Gu’s room',
      d: 'Where the independence leader hid as a monk after 1896, marked in the complex.' },
    { n: 'The Baengnyeon-dong path',
      d: 'A five-kilometre valley walk round the temple, which is as good as the temple itself.' },
    { n: 'Late October',
      d: 'When the valley turns, which is the season here.' }
  ],
  when: 'April to June and late October.',
  stay: 'Two hours, or half a day with the valley walk.',
  move: 'Twenty minutes from Gongju by bus 770.',
  eat: 'Sanchae bibimbap at the restaurants by the gate.'
},

'CHC-sudeoksa': {
  intro: [
    'Sudeoksa is a temple on Deoksungsan in Chungcheongnam province, and its main hall, the Daeungjeon of 1308, is one of the oldest wooden buildings in Korea and the oldest whose construction date is known precisely, because the date was found written on a beam during repairs.',
    'That makes it a reference building for Goryeo architecture. It is a plain structure with a simple bracket system, and the proportions and the exposed roof frame are what architects come to look at. It survived the Japanese invasions when almost everything around it did not.',
    'The temple is also significant in modern Korean Buddhism as a centre of Seon practice, and the nearby Gyeongseongam is one of the main nunneries in the country, founded by the nun Iryeop, a writer and feminist who entered monastic life in 1933. Deoksungsan behind the temple is a provincial park with a two-hour climb and a rock summit.'
  ],
  see: [
    { n: 'Daeungjeon',
      d: 'From 1308, the oldest wooden building in Korea with a precisely known date, found on a beam.' },
    { n: 'The roof frame',
      d: 'Exposed inside the hall, which is the reason architects come, and plainer than later work.' },
    { n: 'Gyeongseongam',
      d: 'A major nunnery nearby, associated with Iryeop, a writer who entered monastic life in 1933.' },
    { n: 'The Seon centre',
      d: 'Which makes this one of the main meditation training temples in modern Korea.' },
    { n: 'Deoksungsan',
      d: 'The provincial park behind, with a two-hour climb to a rock summit.' },
    { n: 'Templestay',
      d: 'Run here, with a programme weighted towards meditation rather than culture.' }
  ],
  when: 'April to June and late October.',
  stay: 'Two hours.',
  move: 'Yesan or Hongseong, then a local bus. Two hours from Seoul by bus to Sudeoksa.',
  eat: 'Sanchae bibimbap at the gate, and Yesan is known for its apples.'
},

'CHC-boryeong': {
  intro: [
    'Boryeong is a city on the west coast of Chungcheongnam province, and it is known nationally for one thing: the mud festival, held each July at Daecheon beach since 1998, which draws something like a million or more people over about ten days and is the best-attended festival in Korea among foreign visitors.',
    'The mud itself is the local product. The tidal flats here produce a fine mineral mud which the city processes into cosmetics, and the festival was set up to market it; what it has become is mud pools, mud slides, mud wrestling, a mud prison and a very large number of people covered head to foot, with concerts on the beach each evening.',
    'Daecheon beach is three and a half kilometres long and the largest on the west coast, and outside the festival it is a straightforward Korean beach resort with a long promenade. The surrounding area has the Muchangpo beach, where a tidal causeway to Seokdaedo surfaces a few days each month, and ferries to the Yellow Sea islands.'
  ],
  see: [
    { n: 'The mud festival',
      d: 'Each July for about ten days, with mud pools, slides and wrestling, and a million-plus visitors.' },
    { n: 'Daecheon beach',
      d: 'Three and a half kilometres, the largest on the west coast, with a long promenade.' },
    { n: 'Muchangpo',
      d: 'Where a tidal causeway to Seokdaedo surfaces a few days each month, with published dates.' },
    { n: 'The sunset',
      d: 'West-facing over the Yellow Sea, which the whole coast is oriented around.' },
    { n: 'The island ferries',
      d: 'From Daecheon port out to Sapsido, Wonsando and others, with quiet beaches.' },
    { n: 'Avoiding the festival',
      d: 'If a million people in mud is not the plan, the beach is perfectly pleasant in June or September.' }
  ],
  when: 'July for the festival, June or September for the beach without it.',
  stay: 'Two nights.',
  move: 'Two and a half hours from Seoul by train to Daecheon, then a local bus.',
  eat: 'Jeonbok and kkot-ge, flower crab, which this coast lands, plus kalguksu with clams.'
},

'CHC-taeanhaean': {
  intro: [
    'Taeanhaean is Korea’s only coastal national park and it covers a long stretch of the west coast peninsula and islands in Chungcheongnam province: about three hundred and twenty-six square kilometres, mostly water, with twenty-eight beaches and over a hundred islands.',
    'The coast is tidal flats, dune systems and pine-backed sand, and the tides on the west coast are large, up to eight metres in places, which exposes very wide flats twice a day. Those flats are a major shorebird stopover on the East Asian-Australasian flyway and the park is significant for that.',
    'The park also carries the memory of the 2007 Hebei Spirit oil spill, when a crane barge struck a tanker offshore and about ten thousand tonnes of crude came ashore along this coast. Something over a million volunteers came to clean it by hand over the following months, which is widely regarded as a defining moment in Korean civic action, and there is a memorial hall at Mallipo.'
  ],
  see: [
    { n: 'The tidal flats',
      d: 'Exposed very widely twice a day by tides of up to eight metres, with shorebirds on the flyway.' },
    { n: 'The Hebei Spirit memorial',
      d: 'At Mallipo, for the 2007 spill and the million-plus volunteers who cleaned the coast by hand.' },
    { n: 'Sinduri dunes',
      d: 'The largest coastal dune system in Korea, a natural monument, with a boardwalk through it.' },
    { n: 'Kkotji beach',
      d: 'With two rock islets offshore, and one of the best sunsets on the west coast.' },
    { n: 'Cheollipo Arboretum',
      d: 'A private arboretum founded by an American who settled here, with a major magnolia collection.' },
    { n: 'The coastal walking route',
      d: 'The Taean Haebyeon-gil, in seven sections along the coast and over the headlands.' }
  ],
  when: 'April to June and September to November. Tide tables matter here.',
  stay: 'Two nights.',
  move: 'Two and a half hours from Seoul by bus to Taean, then local buses along the coast.',
  eat: 'Kkot-ge in spring, oysters in winter, and bajirak kalguksu with clams year round.'
},

'CHC-haemi': {
  intro: [
    'Haemi Fortress is a flat-land fortress at Seosan in Chungcheongnam province, built between 1417 and 1421 as a regional military headquarters, with about one and a half kilometres of stone wall, three gates and a reconstructed interior. It is unusual in being a lowland rather than a mountain fortress.',
    'Its significance is not military. Between about 1790 and 1880 it was the detention and execution site for Catholics in the Chungcheong region, and over a thousand people were killed here, many of them at a tree inside the walls which still stands and at a pit outside the west gate.',
    'Pope John Paul II visited in 1984 and Pope Francis in 2014, and the site is now a major Catholic pilgrimage destination; one hundred and three of the Korean martyrs were canonised in 1984 and Haemi is directly associated with a number of them. The fortress is also a pleasant walled park with an interior of reconstructed buildings, and the two readings of the site sit side by side.'
  ],
  see: [
    { n: 'The martyrdom tree',
      d: 'Inside the walls, where executions were carried out, still standing and now a pilgrimage focus.' },
    { n: 'The west gate pit',
      d: 'Outside the wall, where bodies were disposed of, now marked and enclosed.' },
    { n: 'The walls',
      d: 'A kilometre and a half of stone with three gates, walkable, and unusual in being on flat ground.' },
    { n: 'The reconstructed interior',
      d: 'Offices, a prison and officials’ quarters rebuilt inside the walls.' },
    { n: 'The papal visits',
      d: 'John Paul II in 1984 and Francis in 2014, which made this a major pilgrimage site.' },
    { n: 'Solmoe',
      d: 'Nearby: the birthplace of Kim Dae-geon, the first Korean Catholic priest, with its own shrine.' }
  ],
  when: 'April to June and September to November.',
  stay: 'An hour and a half.',
  move: 'Seosan, two hours from Seoul by bus, then a local bus to Haemi.',
  eat: 'Seosan is known for its oysters and for its garlic.'
},

'CHC-cheongju': {
  intro: [
    'Cheongju is the capital of Chungcheongbuk province, about eight hundred and fifty thousand people, and its claim on a visitor is one object: the Jikji, a Buddhist text printed here in 1377 with movable metal type, which is the oldest surviving book printed that way anywhere in the world, seventy-eight years before Gutenberg.',
    'It was printed at Heungdeoksa temple, whose site was found in 1985, and the Early Printing Museum built there covers the whole Korean printing tradition: wood block, metal type and the technology that produced the Tripitaka Koreana. The surviving volume of the Jikji itself is in the Bibliotheque nationale in Paris, which is a continuing diplomatic irritation, and the museum displays a facsimile.',
    'The city also has Sangdang Sanseong, a mountain fortress with four and a half kilometres of wall and a full circuit walk; the Cheongju National Museum; and a well-regarded craft biennale. The old city centre around Seongangil has a cluster of converted buildings and cafes.'
  ],
  see: [
    { n: 'The Early Printing Museum',
      d: 'On the site where the Jikji was printed in 1377, covering wood block and metal type. Free.' },
    { n: 'The Jikji',
      d: 'The oldest surviving metal-type printed book, from 1377. The original is in Paris; a facsimile here.' },
    { n: 'Sangdang Sanseong',
      d: 'A mountain fortress with four and a half kilometres of wall and a two-hour circuit.' },
    { n: 'The craft biennale',
      d: 'Held in odd-numbered years, at a converted tobacco factory, and one of the larger craft events in Asia.' },
    { n: 'Seongangil',
      d: 'The old centre, with converted buildings, cafes and the city’s own small arts scene.' },
    { n: 'Cheongju National Museum',
      d: 'Covering the region’s archaeology, with good Baekje and Silla border material.' }
  ],
  when: 'Any time. Autumn of odd years for the craft biennale.',
  stay: 'One night.',
  move: 'KTX to Osong then a connection, or a direct bus from Seoul in under two hours.',
  eat: 'Cheongju is known for its samgyetang and for jjajangmyeon at long-running local places.'
},

'CHC-daejeon': {
  intro: [
    'Daejeon is the fifth largest city in Korea, about one and a half million people, and it exists because of the railway: it was a village until the Gyeongbu line reached it in 1905, and it grew into a transport and then a research city. Daedeok Science Town, built from 1973, holds most of the national research institutes and KAIST.',
    'For a visitor it is a transport hub rather than a destination, and the city is honest enough about that. What it does have is Gyejoksan, a mountain with a fourteen-kilometre red clay path that people walk barefoot, which is genuinely a local institution; Jangtaesan, a metasequoia forest with a canopy walkway; and Daecheong lake.',
    'The food is the better argument. Daejeon has a bread culture out of proportion to its size, centred on Sungsimdang, a bakery founded in 1956 by a refugee from the north which now has queues round the block for its fried bun with red bean filling, and the city promotes a bread tour of several dozen bakeries. Dubu duruchigi, stir-fried tofu with pork, is the local dish.'
  ],
  see: [
    { n: 'Sungsimdang',
      d: 'A bakery from 1956 with a queue round the block, and the anchor of Daejeon’s bread culture.' },
    { n: 'Gyejoksan barefoot path',
      d: 'Fourteen kilometres of red clay walked barefoot, which is a genuine local institution.' },
    { n: 'Jangtaesan',
      d: 'A metasequoia forest with a canopy walkway and a long avenue, twenty minutes from the city.' },
    { n: 'Dubu duruchigi',
      d: 'Stir-fried tofu with pork and chilli, which is the city dish, with noodles added at the end.' },
    { n: 'Daecheong lake',
      d: 'A large reservoir with a cycle path, cherry blossom in April and a lakeside road.' },
    { n: 'The science town',
      d: 'Daedeok, with the national research institutes, KAIST and a science museum that is good for children.' }
  ],
  when: 'Any time. April for blossom at Daecheong lake.',
  stay: 'One night.',
  move: 'KTX from Seoul in under an hour. The rail hub for the whole country.',
  eat: 'Dubu duruchigi, Sungsimdang bread, and kalguksu, which Daejeon has a great many places doing.'
},

'DAE-palgongsan': {
  intro: [
    'Palgongsan is the mountain on the northern edge of Daegu, rising to one thousand one hundred and ninety-two metres at Birobong, and it was designated a national park in 2023 after decades as a provincial one. It is the city’s mountain in the full sense: a cable car, a dozen temples and a weekend population from a city of two and a half million.',
    'Donghwasa, on the southern slope, was founded in 493 and holds a thirty-three-metre standing stone Buddha completed in 1992, which is the largest stone Buddha in the country and was built as a prayer for reunification. The temple itself has halls from the seventeenth and eighteenth centuries and a good collection of stone work.',
    'Gatbawi, on the eastern side, is the thing most Koreans come for: a seated stone Buddha from the ninth century on a summit at eight hundred and fifty metres, wearing a flat stone slab on its head like a scholar’s hat, reached by one thousand three hundred and sixty-five steps. It is believed to grant one wish, which is why there are people on those steps at four in the morning before examination results.'
  ],
  see: [
    { n: 'Gatbawi',
      d: 'A ninth-century stone Buddha with a slab hat, up 1,365 steps, believed to grant one wish.' },
    { n: 'Donghwasa',
      d: 'Founded in 493, with the largest stone Buddha in Korea at thirty-three metres.' },
    { n: 'The cable car',
      d: 'From the southern side up to about eight hundred metres, with a ridge walk from the top.' },
    { n: 'The ridge to Birobong',
      d: 'From the cable car station, with the whole city on one side and the ranges on the other.' },
    { n: 'The examination season',
      d: 'November, when the Gatbawi steps are busy before dawn with parents of candidates.' },
    { n: 'Late October',
      d: 'When the whole massif turns and Daegu comes up in numbers.' }
  ],
  when: 'Late October for colour, April for blossom on the approach roads.',
  stay: 'Half a day.',
  move: 'Bus 401 or the Palgongsan line from central Daegu, about forty minutes.',
  eat: 'Sanchae bibimbap at the temple gates, and Daegu-style jjimgalbi back in the city.'
},

'DAE-seomun-market': {
  intro: [
    'Seomun is the main market of Daegu and one of the three largest traditional markets in Korea, with something over four thousand stalls. It has been on this site since the Joseon period, when it was one of the three great markets of the country alongside Pyongyang and Ganggyeong.',
    'The daytime market is textiles above all: Daegu was the centre of the Korean textile industry and the fabric trade here still reflects that, with several buildings given over to cloth, hanbok silk and sewing supplies. There is also a very large food and dried goods section.',
    'The night market, which runs from about seven in the evening on the main concourse, is the newer attraction and is one of the best in the country: about eighty stalls with a high turnover of operators, doing everything from Daegu specialities to Vietnamese and Turkish food, with seating in the middle. It runs year round except in the worst weather and it is where Daegu goes in the evening.'
  ],
  see: [
    { n: 'The night market',
      d: 'From about seven, around eighty stalls on the main concourse, with seating in the middle.' },
    { n: 'The textile buildings',
      d: 'Several given to cloth, hanbok silk and sewing supplies, reflecting Daegu’s textile industry.' },
    { n: 'The scale',
      d: 'Over four thousand stalls, which makes this one of the three largest markets in Korea.' },
    { n: 'Napjak mandu',
      d: 'Flat fried dumplings, a Daegu invention, sold throughout the market.' },
    { n: 'Makchang',
      d: 'Grilled pork intestine, another Daegu dish, at the stalls and the restaurants behind.' },
    { n: 'The Yangnyeongsi medicine market',
      d: 'Ten minutes away, trading medicinal herbs since 1658.' }
  ],
  when: 'Any time. Evenings for the night market.',
  stay: 'Two hours.',
  move: 'Seomun Market station on line 3, directly outside.',
  eat: 'Napjak mandu, makchang, and whatever the night market has that evening.'
},

'DAE-yangnyeongsi': {
  intro: [
    'Yangnyeongsi in Daegu is one of the oldest continuously operating medicinal herb markets in the world: it was established in 1658 as one of three official royal medicine markets and it has traded on roughly this site ever since. There are around three hundred and fifty businesses in the quarter.',
    'The street is lined with herb shops, traditional clinics and wholesalers, with sacks and boxes of dried roots, bark, fungi, antler and insects stacked out onto the pavement. The smell of the whole quarter is distinctive and carries for several streets. Deer antler, ginseng, liquorice root and reishi are among the main trades.',
    'The Korean Medicine Museum on the street covers the history of the market and of Korean traditional medicine, with a free foot bath, a herbal pouch workshop and a display of the old pharmacy fittings. The quarter is also at the centre of the Daegu Modern History Walk, which takes in the colonial-era buildings, the first Protestant church in the region and the Kim Kwang-seok mural street.'
  ],
  see: [
    { n: 'The herb street',
      d: 'Three hundred and fifty businesses with dried roots, bark and fungi stacked onto the pavement.' },
    { n: 'The Korean Medicine Museum',
      d: 'On the market’s history since 1658, with a free foot bath and a herbal pouch workshop.' },
    { n: 'The smell',
      d: 'Distinctive and carrying for several streets, which is how you know you have arrived.' },
    { n: 'The herbal foot bath',
      d: 'Free at the museum, which after a day of walking is better than it sounds.' },
    { n: 'The herb market festival',
      d: 'Each May, with free consultations, tastings and a street closure.' },
    { n: 'The Modern History Walk',
      d: 'Starting here, taking in the colonial buildings and the first Protestant church in the region.' }
  ],
  when: 'Any time. May for the festival. Closed Sundays for much of the trade.',
  stay: 'An hour and a half.',
  move: 'Banwoldang or Jung-angno station on line 1, then a short walk.',
  eat: 'Seomun market is ten minutes away, and the quarter has herbal chicken soup places.'
},

'DAE-modern-history': {
  intro: [
    'Daegu was a provincial capital under the Joseon dynasty and a significant colonial-era commercial city, and the central district has kept a dense set of early twentieth-century buildings, which the city has strung together as a walking route called the Modern History Walk.',
    'The route runs about three and a half kilometres and takes in Cheongna Hill, where American missionaries built houses and a school from 1899; Gyesan Cathedral of 1902, the oldest Catholic church in the region; the Jeil Church; the Yangnyeongsi herb market; the 3.1 Movement staircase, which independence demonstrators used in 1919; and a set of Japanese commercial and bank buildings.',
    'It also passes the house of Yi Sang-hwa, the poet who wrote Does Spring Come to Stolen Fields, and Jingolmok, an alley of pre-war Korean houses. The route is signed and free, and the city has done the interpretation well. Doing it on a weekday afternoon and ending at the Kim Kwang-seok mural street is a good half day.'
  ],
  see: [
    { n: 'Cheongna Hill',
      d: 'American missionary houses and a school from 1899, in red brick, with gardens and a view.' },
    { n: 'Gyesan Cathedral',
      d: 'From 1902, the oldest Catholic church in the region, in brick with twin spires.' },
    { n: 'The 3.1 Movement staircase',
      d: 'Used by independence demonstrators in 1919, with photographs mounted along it.' },
    { n: 'Jingolmok',
      d: 'An alley of pre-war Korean houses, including Yi Sang-hwa’s, preserved and open.' },
    { n: 'The colonial bank buildings',
      d: 'Several on the main streets, now in other uses, with the original facades.' },
    { n: 'Yangnyeongsi',
      d: 'On the route, the 1658 medicine market, which the walk passes through.' }
  ],
  when: 'Any time. Weekday afternoons.',
  stay: 'Half a day.',
  move: 'Banwoldang station on lines 1 and 2, with the route starting nearby and signed throughout.',
  eat: 'Seomun market, or the napjak mandu places on the route.'
},

'DAE-kim-kwang-seok': {
  intro: [
    'Kim Kwang-seok was a singer-songwriter from Daegu who died in 1996 at thirty-one, and he remains one of the most loved figures in Korean popular music: a folk singer with a thin, carrying voice whose songs about ordinary disappointment are known by everyone of a certain age.',
    'The street in Daegu where he grew up, in Daebong-dong, was redeveloped in 2010 as a memorial: three hundred and fifty metres of wall covered in murals of him and illustrations of his lyrics, with speakers playing his recordings, a small exhibition and a statue. The murals have been added to by different artists over the years.',
    'It works because it is modest and because the music is genuinely good. Walking it with his songs playing is the intended experience and it lands. The Bangcheon market behind it has been developed alongside with small shops and cafes, and the street is on the end of the Modern History Walk, which makes a sensible pairing.'
  ],
  see: [
    { n: 'The mural wall',
      d: 'Three hundred and fifty metres of murals of him and his lyrics, added to over the years.' },
    { n: 'The music',
      d: 'Played from speakers along the street, which is the intended way to walk it.' },
    { n: 'The statue and exhibition',
      d: 'Small, at the midpoint, with recordings, instruments and the story of his short career.' },
    { n: 'Bangcheon market',
      d: 'Behind the street, developed alongside, with small shops and cafes.' },
    { n: 'The Modern History Walk',
      d: 'Which ends near here, making the two a natural pairing for a half day.' },
    { n: 'Evening',
      d: 'When the street is lit and the cafes are open, which suits the music.' }
  ],
  when: 'Any time. Evenings.',
  stay: 'An hour.',
  move: 'Kyungpook National University Hospital station on line 2, then a short walk.',
  eat: 'Cafes and small restaurants along the street and in Bangcheon market.'
},

'DAE-gyeongsan': {
  intro: [
    'Gatbawi is a seated stone Buddha on a summit of Palgongsan at eight hundred and fifty metres, carved in the ninth century, and it is the single most visited religious statue in Korea. The name means hat rock, from the flat stone slab resting on its head, which is about fifteen centimetres thick and nearly two metres across.',
    'The slab is the reason for the devotion. It is read as a scholar’s hat, which has made the figure the patron of examination candidates, and the belief is that it grants one sincere wish. In November, before the national university entrance examination results, the steps are busy from four in the morning with parents, and the platform is full.',
    'Getting there means one thousand three hundred and sixty-five stone steps from the Gyeongsan side, which takes about forty minutes and is steep throughout, or a slightly longer route from the Daegu side. The platform at the top is small and the view runs across the ranges to the south. There is a temple, Gwanbongsa, just below.'
  ],
  see: [
    { n: 'The statue',
      d: 'A ninth-century seated Buddha with a two-metre stone slab on its head, on an 850-metre summit.' },
    { n: 'The 1,365 steps',
      d: 'From the Gyeongsan side, about forty minutes, steep throughout.' },
    { n: 'The examination season',
      d: 'November, when the steps fill from four in the morning with candidates’ parents.' },
    { n: 'The one wish',
      d: 'Which is the belief attached to the figure, and the reason for the devotion rather than the carving.' },
    { n: 'Gwanbongsa',
      d: 'The temple just below the summit, with the pilgrims’ accommodation and a canteen.' },
    { n: 'Sunrise',
      d: 'From the platform, which on a clear winter morning is the best time to have made the climb.' }
  ],
  when: 'April to June and October. November for the examination crowds.',
  stay: 'Three hours.',
  move: 'Bus 803 from Daegu to the Gatbawi car park on the Gyeongsan side, then the steps.',
  eat: 'Restaurants at the car park, and the temple canteen at the top.'
},

'DAE-biseulsan': {
  intro: [
    'Biseulsan is a mountain south of Daegu, one thousand and eighty-four metres, and it is a county park with two specific seasons that bring very large numbers of people and a great deal of quiet the rest of the year.',
    'The first is late April and early May, when about ninety-nine hectares of royal azalea on the upper slopes flower at once, which is the largest such stand in Korea and turns the whole ridge pink. The second is the winter rime ice on the summit ridge, which forms reliably in January and February.',
    'The mountain also holds Yuga temple, founded in 827, and the Daegu Arboretum and a set of forest paths lower down. There is a shuttle bus most of the way up during the azalea season and a walking route of about two hours from the temple; outside those weeks it is one of the quieter mountains within reach of a major Korean city.'
  ],
  see: [
    { n: 'The azalea',
      d: 'Ninety-nine hectares flowering at once in late April and early May. The largest stand in Korea.' },
    { n: 'The winter rime',
      d: 'On the summit ridge in January and February, which forms reliably here.' },
    { n: 'Yuga temple',
      d: 'Founded in 827, at the foot of the walking route, with stone work from the Silla period.' },
    { n: 'The shuttle bus',
      d: 'Running most of the way up during the azalea weeks, which is how most visitors get there.' },
    { n: 'The stone river',
      d: 'A large boulder field on the slope, a natural monument, formed by periglacial weathering.' },
    { n: 'Outside the two seasons',
      d: 'Very quiet, which for a mountain this close to Daegu is unusual.' }
  ],
  when: 'Late April and early May for azalea, January and February for rime.',
  stay: 'Half a day.',
  move: 'Hyeonpung, forty minutes south of Daegu, then a local bus to the park gate.',
  eat: 'Restaurants at the park entrance, and Daegu is forty minutes back.'
},

'DAE-apsan': {
  intro: [
    'Apsan is the mountain on the southern edge of Daegu, six hundred and sixty metres, and it functions as the city’s nearest park: a cable car from the base, a set of walking routes, a park at the foot and a view over the whole city basin from the top.',
    'The view is the point. Daegu sits in a basin surrounded by mountains, which is why it is the hottest city in Korea in summer: the air does not move out of it. From the Apsan observation deck the whole arrangement is legible, with the city filling the bowl and ridges on every side, and it is particularly good at dusk.',
    'The mountain also holds the Nakdong River Victory Memorial Hall, which covers the 1950 defence of the Nakdong perimeter, the line held through the summer of that year when the south had been reduced to the southeastern corner of the peninsula. Anilsa, a small temple on the slope, and a long cherry avenue in the park at the foot are the other things here.'
  ],
  see: [
    { n: 'The view over the basin',
      d: 'The whole city in its bowl of mountains, which explains why Daegu is the hottest place in Korea.' },
    { n: 'The cable car',
      d: 'From the park at the foot up to near the summit, with a walking alternative of about an hour.' },
    { n: 'The Nakdong River Victory Memorial Hall',
      d: 'On the 1950 perimeter defence, when the south held only the southeastern corner.' },
    { n: 'Dusk',
      d: 'When the city lights come on across the basin, which is the hour to take the cable car.' },
    { n: 'Anilsa',
      d: 'A small temple on the slope, on the walking route, usually empty.' },
    { n: 'The cherry avenue',
      d: 'In the park at the foot, flowering in early April.' }
  ],
  when: 'Early April for blossom, late October for colour. Dusk in any season.',
  stay: 'Two hours.',
  move: 'Bus 410 or 525 from central Daegu to Apsan Park, about twenty minutes.',
  eat: 'Restaurants at the park gate, and makchang places back in the city.'
},

'INC-chinatown': {
  intro: [
    'Incheon Chinatown is the only official Chinatown in Korea, established in 1884 when the Qing government was granted a concession here after the port opened to foreign trade. The population was largely Shandong, and their descendants still run a number of the businesses.',
    'Its contribution to Korean life is jajangmyeon. Noodles in black bean sauce were adapted here from Shandong zhajiangmian some time around 1905 for Korean tastes, with more sauce, more sugar and caramel colouring, and the dish has become one of the most eaten in the country. Gonghwachun, the restaurant generally credited with it, is now a jajangmyeon museum on the original site.',
    'The quarter is a few streets on a slope above the harbour, with gates at each end, a mural alley telling the Romance of the Three Kingdoms in a hundred and fifty panels, and a Confucian school. It adjoins Jayu Park and the Japanese concession quarter, which together make a walk through the whole history of the treaty port.'
  ],
  see: [
    { n: 'The jajangmyeon museum',
      d: 'In the original Gonghwachun building, on the dish’s invention here around 1905.' },
    { n: 'The Three Kingdoms mural alley',
      d: 'A hundred and fifty painted panels telling the Chinese epic along a staircase alley.' },
    { n: 'The Japanese concession quarter',
      d: 'Immediately adjacent, with 1880s and 1890s bank buildings and a street of Japanese shophouses.' },
    { n: 'The gates',
      d: 'Paeru at each end of the quarter, gifts from Weihai, Incheon’s sister city.' },
    { n: 'Jayu Park',
      d: 'Above the quarter, Korea’s first Western-style park from 1888, with the MacArthur statue.' },
    { n: 'Eating jajangmyeon here',
      d: 'Which is the obvious thing to do, and the old houses do a white version too.' }
  ],
  when: 'Any time. Weekdays to avoid the queues at the better restaurants.',
  stay: 'Two hours.',
  move: 'Incheon station, the terminus of line 1, directly opposite the main gate.',
  eat: 'Jajangmyeon, jjamppong, and the Chinese bakeries doing hwadeok bread and mooncakes.'
},

'INC-incheon-landing': {
  intro: [
    'On 15 September 1950 a United Nations force under Douglas MacArthur landed at Incheon, two hundred and sixty kilometres behind the front line, in an operation that most of his own staff considered reckless: the tidal range here is up to nine metres, the approach channel is narrow, and the landing beaches were sea walls rather than sand.',
    'It worked. Seoul was retaken within two weeks, the North Korean army in the south was cut off from its supply lines, and the course of the war reversed completely. The landing is the reason there is a MacArthur statue in Jayu Park above the old port, which has been the subject of periodic protest and periodic defence ever since.',
    'The Incheon Landing Operation Memorial Hall, on a hill in Yeonsu, covers it in detail: the planning, the tides, the five beaches, the units involved and the aftermath, with an outdoor display of vehicles and artillery. It is thorough, free and almost entirely visited by Koreans and by military historians.'
  ],
  see: [
    { n: 'The Memorial Hall',
      d: 'In Yeonsu, covering the planning, the tides and the five landing beaches in detail. Free.' },
    { n: 'The tidal problem',
      d: 'A nine-metre range and a narrow channel, which is why the operation was considered reckless.' },
    { n: 'The MacArthur statue',
      d: 'In Jayu Park above the old port, erected in 1957, and periodically contested since.' },
    { n: 'The outdoor display',
      d: 'Vehicles, artillery and a landing craft in the grounds of the memorial hall.' },
    { n: 'Wolmido',
      d: 'Where Green Beach was, the first objective, now a seafront strip of restaurants and amusements.' },
    { n: 'Jayu Park',
      d: 'Korea’s first Western-style park, from 1888, with the statue and a view over the port.' }
  ],
  when: 'Any time. 15 September for the anniversary.',
  stay: 'Two hours.',
  move: 'Sinyeonsu station on the Suin-Bundang line, then a short bus or taxi.',
  eat: 'Chinatown or Wolmido, both twenty minutes away.'
},

'INC-wolmido': {
  intro: [
    'Wolmido is a small island joined to Incheon by a causeway, and it was Green Beach, the first objective of the 1950 landing. Before that it had been a Japanese resort and before that a defensive position; the American and British fleets shelled it heavily on 13 and 14 September 1950 and then took it in the opening hours of the operation.',
    'What it is now is a seafront strip: a promenade of about a kilometre along the water with restaurants, a small amusement park with a Viking ship and a disco pang pang ride, street performers, and ferries to the nearby islands. It is cheerfully downmarket and has been for decades.',
    'It is also where Incheon goes to eat raw fish and watch the sun go down over the Yellow Sea, with the container terminals and the Incheon bridge in the view. The Wolmi Observatory on the hill behind gives the whole port, and the Korean Emigration History Museum at the base covers the first Korean emigration to Hawaii in 1902, which left from here.'
  ],
  see: [
    { n: 'The promenade',
      d: 'About a kilometre along the water with restaurants, performers and a small amusement park.' },
    { n: 'Sunset',
      d: 'West over the Yellow Sea with the container terminals and the Incheon bridge in frame.' },
    { n: 'The Emigration History Museum',
      d: 'On the first Korean emigration to Hawaii in 1902, which sailed from this port.' },
    { n: 'Wolmi Observatory',
      d: 'On the hill behind, free, with the whole port and the island bridges.' },
    { n: 'The island ferries',
      d: 'To Yeongjongdo and Muuido from the terminal at the base of the causeway.' },
    { n: 'Green Beach',
      d: 'This was it, taken in the opening hours of the 1950 landing, now entirely built over.' }
  ],
  when: 'Any time. Evenings, and sunset.',
  stay: 'Two hours.',
  move: 'Incheon station on line 1, then bus 2 or 45, or a twenty-minute walk from Chinatown.',
  eat: 'Raw fish and grilled shellfish along the promenade, plus Chinatown ten minutes away.'
},

'INC-songdo': {
  intro: [
    'Songdo International Business District is a city built from 2003 on fifty-three square kilometres of land reclaimed from the Yellow Sea, at a cost somewhere around forty billion dollars, and it was designed as a smart city and free economic zone intended to pull regional headquarters out of Hong Kong and Singapore.',
    'What got built is a grid of high-rise towers, a large central park with a saltwater canal, a convention centre, a golf course, several university campuses operating as an international campus town, and the Green Climate Fund headquarters. The population has grown to around two hundred thousand, which is below the original projection.',
    'Whether it has worked is genuinely debated: it is clean, quiet, well planned and widely described by residents and visitors as lacking street life, and it has been used repeatedly as a case study in both directions. It is twenty minutes from Incheon airport over the bridge, which makes it a reasonable place to see a particular idea about cities tried at full scale.'
  ],
  see: [
    { n: 'Central Park',
      d: 'Forty hectares with a saltwater canal, water taxis and a Korean traditional garden at one end.' },
    { n: 'Tri-bowl',
      d: 'A performance building shaped as three inverted bowls over a reflecting pool, which is the signature structure.' },
    { n: 'G-Tower',
      d: 'With a free observation deck on the twenty-ninth floor, over the whole district and the bridge.' },
    { n: 'The campus town',
      d: 'Several foreign universities operating joint campuses, which is one of the district’s better outcomes.' },
    { n: 'The planning argument',
      d: 'Clean and quiet, and widely described as lacking street life. A case study either way.' },
    { n: 'The Incheon bridge',
      d: 'Twenty-one kilometres to the airport, which is the longest in Korea.' }
  ],
  when: 'Any time. Spring and autumn for the park.',
  stay: 'Two hours.',
  move: 'Incheon Line 1 to Central Park or Campus Town station. Twenty minutes from the airport.',
  eat: 'A great many restaurants around Central Park and in the Triple Street complex.'
},

'INC-muuido': {
  intro: [
    'Muuido is a small island off Yeongjongdo near Incheon airport, joined by a bridge since 2019, and it is the nearest proper island beach to Seoul: about ninety minutes by public transport from the centre of the city.',
    'The two beaches are Hanagae on the eastern side and Silmi on the southern, and the distinctive thing about them is the tide. The range here is large enough that at low water the sea goes out several hundred metres and a sandbar surfaces connecting Silmi beach to Silmido, the small island offshore, which can be walked across.',
    'Silmido has a specific history: it was the training site for Unit 684, a covert team recruited in 1968 for an assassination mission against Kim Il-sung which was cancelled, after which the men mutinied in 1971 and most died. The story was suppressed for decades and became public through a 2003 film. Hanagae beach also has wooden cabins on stilts for overnight stays, which is the thing to do.'
  ],
  see: [
    { n: 'The Silmido sandbar',
      d: 'Surfacing at low tide to connect the beach to the island, and walkable for a few hours.' },
    { n: 'Silmido’s history',
      d: 'The training site for a covert unit recruited in 1968, who mutinied in 1971. Suppressed for decades.' },
    { n: 'Hanagae beach cabins',
      d: 'Wooden huts on stilts on the sand, bookable, which is the reason to stay the night.' },
    { n: 'The tide range',
      d: 'Large enough that the sea goes out several hundred metres. Check the table before planning.' },
    { n: 'The ridge walk',
      d: 'Over the island between the two beaches, about an hour, through pine.' },
    { n: 'Proximity to the airport',
      d: 'Twenty minutes, which makes this a genuine option for a long layover.' }
  ],
  when: 'June and September for the beach. Plan around low tide for the sandbar.',
  stay: 'A day, or one night in a cabin.',
  move: 'Airport railway to Incheon Airport, then bus 222 over the bridges, about forty minutes.',
  eat: 'Kalguksu with clams and grilled shellfish at the beach restaurants.'
},

'INC-deokjeokdo': {
  intro: [
    'Deokjeokdo is an island about seventy kilometres southwest of Incheon, roughly two and a half hours by ferry or an hour by fast boat, with around two thousand residents. It is the main island of a group of about forty and the quietest reachable beach destination from Seoul.',
    'Seopori beach on the western side is two kilometres of fine sand backed by a pine wood of about a hundred and fifty years of growth, which is unusual: the trees come right to the sand and the shade means people camp under them. The beach faces west, so the sunsets are the main event.',
    'The island has a ridge walk over Bijobong, a few fishing villages, and almost no development beyond guesthouses and a handful of restaurants. At low tide a sandbar surfaces connecting Deokjeokdo to Soyado next door, which can be walked. The ferries are weather-dependent and the island fills in late July and August and is close to empty otherwise.'
  ],
  see: [
    { n: 'Seopori beach',
      d: 'Two kilometres of fine sand with a 150-year-old pine wood coming down to it.' },
    { n: 'The pine shade',
      d: 'Which is why people camp here rather than on the sand, and is unusual on a Korean beach.' },
    { n: 'Sunset',
      d: 'West-facing over the Yellow Sea, which is the island’s main event.' },
    { n: 'The Soyado sandbar',
      d: 'Surfacing at low tide to connect to the next island, walkable for a few hours.' },
    { n: 'Bijobong',
      d: 'The island ridge, about two hours, with the whole archipelago from the top.' },
    { n: 'Going outside August',
      d: 'When the island is close to empty rather than full of Seoul campers.' }
  ],
  when: 'June and September. Avoid late July and August.',
  stay: 'Two nights.',
  move: 'Ferry from Incheon Yeonan pier, one to two and a half hours depending on the boat.',
  eat: 'Guesthouse kitchens and a handful of restaurants. Bring cash; the ATMs are limited.'
},

'INC-baengnyeong': {
  intro: [
    'Baengnyeongdo is an island in the Yellow Sea about two hundred kilometres from Incheon and only seventeen kilometres from the North Korean coast, which makes it the most exposed inhabited place in South Korea. The ferry takes four hours and is frequently cancelled.',
    'It is a frontline island with a substantial marine garrison, and the strategic situation shapes everything: the surrounding waters have seen repeated naval clashes, and in 2010 the corvette Cheonan was sunk nearby with the loss of forty-six sailors. There are observation points looking directly at the North Korean coast.',
    'What makes the trip worth it is the geology and the wildlife. Dumujin, a stretch of coast on the western side, is a line of sea stacks and cliffs that is a designated natural monument; Konggi beach is one of only two beaches in the world firm enough to drive a car on; and the island is a major stopover for migrating birds and holds a resident population of spotted seals, which haul out on rocks offshore.'
  ],
  see: [
    { n: 'Dumujin',
      d: 'Sea stacks and cliffs on the western coast, a designated natural monument, seen by boat.' },
    { n: 'Konggi beach',
      d: 'One of only two beaches in the world firm enough to drive on, and a natural monument.' },
    { n: 'The spotted seals',
      d: 'A resident population hauling out on rocks offshore, which is the southern limit of the species.' },
    { n: 'The North Korean coast',
      d: 'Seventeen kilometres away and visible from the observation points on the northern side.' },
    { n: 'The bird migration',
      d: 'A major Yellow Sea stopover, with spring and autumn passage bringing rarities.' },
    { n: 'The ferry',
      d: 'Four hours from Incheon and frequently cancelled. Build in slack days at both ends.' }
  ],
  when: 'April to June and September to October. The crossing is unreliable in winter.',
  stay: 'Three nights, with slack for the ferry.',
  move: 'Ferry from Incheon Yeonan pier, four hours, weather permitting. Foreign nationals may need to register.',
  eat: 'Raw fish, and the island’s own kalguksu made with local wheat.'
},

'INC-jebudo': {
  intro: [
    'Jebudo is a small island off the Gyeonggi coast south of Incheon, and the thing about it is the road: a causeway two and eight tenths of a kilometre long runs out to it across tidal flats, and it is underwater at high tide and driveable at low.',
    'The crossing times are published daily and are posted at the mainland end, and the window is usually several hours on either side of low water. Driving a road that is submerged twice a day is the reason most Korean visitors come, and the flats on either side at low tide are full of people digging for clams.',
    'On the island there is a beach, a small fishing village, a sea road with cafes and a hill with a viewpoint, plus a sky walk over the flats. Beyond that it is modest: a half-day trip from Seoul rather than a destination, and the appeal is the causeway and the mud flats rather than anything on the island itself.'
  ],
  see: [
    { n: 'The tidal causeway',
      d: 'Two point eight kilometres across the flats, submerged at high tide, with times posted daily.' },
    { n: 'Clam digging',
      d: 'On the flats at low tide, with equipment hired at the mainland end, which is the local activity.' },
    { n: 'The sky walk',
      d: 'Over the flats from the island side, with the causeway and the mud below.' },
    { n: 'The viewpoint hill',
      d: 'A short climb on the island for the causeway and the coast.' },
    { n: 'Sunset over the flats',
      d: 'West-facing, with the water coming back in over the mud, which is the best hour.' },
    { n: 'Checking the tide',
      d: 'Not optional. Cars are regularly caught and written off on this causeway.' }
  ],
  when: 'April to June and September to November. Plan entirely around the tide table.',
  stay: 'Half a day.',
  move: 'An hour and a half from Seoul by car, or bus from Suwon or Songtan. Drive on a falling tide.',
  eat: 'Kalguksu with clams and grilled shellfish at the island and causeway restaurants.'
},

'INC-sorae': {
  intro: [
    'Sorae Ecology Park is a wetland on the southern edge of Incheon, about one hundred and fifty-six hectares, built on the site of a salt farm that operated from the 1930s until 1996 and was then abandoned. The city turned it into a park from 2009 rather than building on it.',
    'The salt pans are still there and some are worked as a demonstration, with the evaporation sequence and the wooden rakes, and there is a small salt museum. The rest has reverted to reed bed and brackish lagoon, with a windmill, boardwalks and observation hides.',
    'It is a genuine bird site. The lagoons hold waders on passage and in winter, and the park is the main Korean site for black-faced spoonbills, which breed on islets in the Yellow Sea and feed here; the global population is around six thousand and this is one of the places they can reliably be seen. The adjoining Sorae fish market is one of the busiest on the west coast.'
  ],
  see: [
    { n: 'The black-faced spoonbills',
      d: 'One of the reliable places to see a species with a global population of around six thousand.' },
    { n: 'The salt pans',
      d: 'Some still worked as a demonstration, with the evaporation sequence and the original rakes.' },
    { n: 'The reed beds',
      d: 'Reverted from the abandoned salt farm, with boardwalks and hides through them.' },
    { n: 'The salt museum',
      d: 'Small, on the 1930s salt industry that this coast ran on.' },
    { n: 'Sorae fish market',
      d: 'Adjoining the park, one of the busiest on the west coast, with the boats landing beside it.' },
    { n: 'Autumn reeds',
      d: 'October and November, when the beds turn, which is the park’s own season.' }
  ],
  when: 'November to March for birds, October and November for the reeds.',
  stay: 'Two hours.',
  move: 'Soraepogu station on the Suin-Bundang line, then a short walk.',
  eat: 'Sorae fish market next door, with raw fish and grilled shellfish.'
},

'INC-ganghwa-dolmens': {
  intro: [
    'The Ganghwa dolmens are one of the three Korean dolmen groups UNESCO listed together in 2000, with around seventy monuments on Ganghwa island, and they include the Bugeun-ri dolmen, which has a capstone of about fifty tonnes and is the largest in South Korea.',
    'The Ganghwa group is distinctive because it is mostly northern-type dolmens: a table form with upright support stones holding the capstone clear of the ground, which is the style found across the northern peninsula and Manchuria, as opposed to the southern type where the capstone sits closer to the ground over a buried chamber. Having both types on one island is what makes the group interesting.',
    'Bugeun-ri is in an open field beside a road with no fence round it, which for a monument of that age is startling, and most of the others are scattered across farmland and hillsides across the island with varying degrees of signage. The Ganghwa History Museum next to Bugeun-ri covers them and the island’s other archaeology.'
  ],
  see: [
    { n: 'The Bugeun-ri dolmen',
      d: 'A capstone of about fifty tonnes in an open field beside a road, with no fence round it.' },
    { n: 'The northern table form',
      d: 'Upright supports holding the capstone clear of the ground, which is the northern peninsula style.' },
    { n: 'The Ganghwa History Museum',
      d: 'Beside Bugeun-ri, covering the dolmens and the island’s long history as a refuge.' },
    { n: 'The scattered monuments',
      d: 'Around seventy across the island’s farmland and hillsides, with varying signage.' },
    { n: 'Having both types',
      d: 'Northern and southern forms on one island, which is why this group matters archaeologically.' },
    { n: 'Combining with the island',
      d: 'Jeondeungsa, Manisan and the northern shore observation points are all within half an hour.' }
  ],
  when: 'April to June and September to November.',
  stay: 'An hour and a half.',
  move: 'Ninety minutes from Seoul by bus 3000 to Ganghwa, then a local bus or taxi.',
  eat: 'Ganghwa town, which does the island’s turnip kimchi and eel.'
}
};

/* Look-up used by the place page. */
function krGuide(id){ return KR_GUIDE[id] || null; }
function krGuideCount(){ return Object.keys(KR_GUIDE).length; }
