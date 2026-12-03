/* ===========================================================
   VIETNAM — the written guides

   One entry per place: three paragraphs of introduction, six
   things to see, and the four practical lines the place page
   renders as a table. Loaded on demand by core/lazy.js rather
   than on first paint, because it is large and almost nobody
   opens every place.

   VN_WIKI is the override list for the photo lookup: the
   title to ask Wikipedia for when the place name alone would
   land on the wrong article or on a disambiguation page.
   =========================================================== */

const VN_WIKI = {
  'DAL-crazy-house':          'Hằng Nga guesthouse',
  'DAL-easy-riders':          'Đà Lạt',
  'DNG-cham-museum':          'Museum of Cham Sculpture',
  'DNG-hoi-an-tailors':       'Hội An',
  'DNG-japanese-bridge':      'Japanese Covered Bridge',
  'DNG-marble-mountains':     'Marble Mountains (Vietnam)',
  'DNG-thanh-ha':             'Hội An',
  'DNG-tra-que':              'Hội An',
  'HAG-ha-giang-loop':        'Hà Giang province',
  'HAG-lung-cu':              'Lũng Cú Flag Tower',
  'HAG-nho-que':              'Nho Quế River',
  'HAL-bac-son':              'Bắc Sơn district',
  'HAL-ninh-binh-coast':      'Haiphong',
  'HAN-bun-cha':              'Bún chả',
  'HAN-egg-coffee':           'Egg coffee',
  'HAN-ethnology-museum':     'Vietnam Museum of Ethnology',
  'HAN-french-quarter':       'Hanoi',
  'HAN-ho-chi-minh-mausoleum':'Ho Chi Minh Mausoleum',
  'HAN-old-quarter':          'Hanoi Old Quarter',
  'HAN-perfume-pagoda':       'Perfume Pagoda',
  'HAN-temple-of-literature': 'Temple of Literature, Hanoi',
  'HAN-water-puppets':        'Water puppetry',
  'HAN-womens-museum':        'Vietnamese Women’s Museum',
  'HUE-a-luoi':               'A Lưới district',
  'HUE-forbidden-purple-city':'Imperial City, Huế',
  'HUE-hue-food':             'Bún bò Huế',
  'HUE-imperial-citadel':     'Imperial City, Huế',
  'HUE-perfume-river':        'Perfume River',
  'HUE-tomb-khai-dinh':       'Tomb of Khải Định',
  'HUE-tomb-minh-mang':       'Tomb of Minh Mạng',
  'HUE-tomb-tu-duc':          'Tomb of Tự Đức',
  'MEK-phong-dien':           'Cần Thơ',
  'MEK-tra-su':               'An Giang province',
  'NBI-hang-mua-rice':        'Ninh Bình province',
  'NTR-mui-ne-dunes':         'Mũi Né',
  'NTR-thap-ba':              'Nha Trang',
  'PQC-an-thoi':              'An Thới',
  'PQC-con-dao-diving':       'Côn Đảo National Park',
  'PQC-con-dao-prison':       'Côn Đảo Prison',
  'PQC-fish-sauce':           'Fish sauce',
  'PQC-hang-duong':           'Hàng Dương Cemetery',
  'PQC-pepper-farms':         'Phú Quốc',
  'QBI-bong-lai':             'Phong Nha-Kẻ Bàng National Park',
  'QBI-phong-nha-town':       'Phong Nha-Kẻ Bàng National Park',
  'QBI-vinh-moc':             'Vịnh Mốc tunnels',
  'QNH-banh-it':              'Bánh Ít towers',
  'QNH-quang-ngai':           'My Lai massacre',
  'SAP-muong-hoa':            'Mường Hoa Valley',
  'SGN-ben-nghe':             'Saigon River',
  'SGN-cafe-apartment':       'Ho Chi Minh City',
  'SGN-central-post-office':  'Saigon Central Post Office',
  'SGN-cu-chi':               'Củ Chi tunnels',
  'SGN-district-3':           'District 3, Ho Chi Minh City',
  'SGN-fine-arts-museum':     'Ho Chi Minh City Museum of Fine Arts',
  'SGN-jade-emperor':         'Jade Emperor Pagoda',
  'SGN-nguyen-hue':           'Nguyễn Huệ Boulevard',
  'SGN-reunification-palace': 'Independence Palace',
  'SGN-saigon-street-food':   'Vietnamese cuisine',
  'SGN-war-remnants':         'War Remnants Museum'
};

const VN_GUIDE = {
'HAN-old-quarter': {
  intro: [
    'The Old Quarter is thirty-six streets north of Hoan Kiem lake, and the names tell you what they were for: Hang Bac is silver, Hang Ma is paper goods, Hang Thiec is tin, Hang Gai is silk. The guilds moved in from the eleventh century under the Ly dynasty, each from its own village, each with its own patron temple, and several of the streets still do approximately what their name says.',
    'The buildings are tube houses, two or three metres wide and up to sixty deep, a shape produced by a tax on street frontage. Inside, a shop gives onto a courtyard, then a room, then another courtyard, then the family quarters, which means the whole street is a row of narrow slots going back into the block.',
    'It is also the densest, loudest, most relentless few square kilometres in the country. Motorbikes use the pavement, the pavement is also a kitchen, and crossing a road is done by walking at a constant speed and letting the traffic go round you. Most people hate it for two hours and then stop noticing.'
  ],
  see: [
    { n: 'The guild streets',
      d: 'Hang Bac for silver, Hang Ma for paper, Hang Thiec for tin. Several still sell what they are named for.' },
    { n: 'The tube houses',
      d: 'Two metres wide and sixty deep. 87 Ma May is restored and open, which is the easiest way to see one.' },
    { n: 'Bia Hoi Junction',
      d: 'Ta Hien and Luong Ngoc Quyen, where fresh draught beer is sold by the glass on plastic stools.' },
    { n: 'Dong Xuan Market',
      d: 'The wholesale market at the north edge, four floors, and where the street shops buy their stock.' },
    { n: 'Bach Ma Temple',
      d: 'The oldest temple in the quarter, founded in the ninth century, to the white horse that marked the city walls.' },
    { n: 'Crossing the road',
      d: 'Walk at a constant speed and do not stop. The traffic goes round you. This is the actual technique.' }
  ],
  when: 'October to April. Avoid the June to August heat and the Tet shutdown.',
  stay: 'Three nights, based here.',
  move: 'Walkable throughout. Grab bikes for anything beyond it. Taxis are slower than walking in the lanes.',
  eat: 'Everything, on the street, from a plastic stool. Bun cha, pho, banh cuon, cha ca.'
},

'HAN-hoan-kiem': {
  intro: [
    'Hoan Kiem is the lake in the middle of Hanoi, and the name means returned sword. The story is that Le Loi, who drove the Ming out in the 1420s, was given a magic sword by a golden turtle in the lake and gave it back here when the war was won, which is why the island pagoda is called the Turtle Tower.',
    'A real turtle lived in the lake, a Yangtze giant softshell called Cu Rua, probably over a hundred years old. It was seen occasionally, which the city treated as an omen, and it died in January 2016; its body was preserved and is now displayed at the Ngoc Son temple on the northeast shore.',
    'The lake is the city’s front room. From five in the morning there are people doing tai chi, badminton, aerobics and running round the two-kilometre path, and at weekends the surrounding roads close to traffic from Friday evening to Sunday night, which turns the whole area into a pedestrian space with children playing games on the tarmac.'
  ],
  see: [
    { n: 'Ngoc Son temple',
      d: 'On an islet reached by a red wooden bridge, with the preserved giant softshell turtle inside.' },
    { n: 'The Turtle Tower',
      d: 'On the small island in the middle, nineteenth century, and the symbol of the city.' },
    { n: 'Five in the morning',
      d: 'Tai chi, badminton and aerobics round the whole path. The best hour at the lake.' },
    { n: 'The weekend closure',
      d: 'The surrounding roads shut to traffic from Friday evening, which changes the area completely.' },
    { n: 'The Opera House',
      d: 'Five minutes southeast, built 1911 on the Palais Garnier model, and the centre of the French quarter.' },
    { n: 'Egg coffee at Dinh',
      d: 'Up a staircase off Nguyen Huu Huan with a window over the lake, at the original egg coffee family.' }
  ],
  when: 'Any time. Weekends for the pedestrian streets, dawn for the exercise.',
  stay: 'An hour, repeatedly.',
  move: 'The centre of the city. Everything in the Old Quarter and French Quarter is within fifteen minutes on foot.',
  eat: 'Street food on the lanes off the north shore, and ice cream at Thuy Ta on the west side.'
},

'HAN-ho-chi-minh-mausoleum': {
  intro: [
    'The Ho Chi Minh Mausoleum is a grey granite block in Ba Dinh square, where he declared Vietnamese independence on 2 September 1945, and his embalmed body lies inside it in a glass case under guard. He asked to be cremated and his ashes scattered in three parts of the country; the Politburo decided otherwise.',
    'The queue is long, the rules are strict and enforced without discussion: no bags, no cameras, no phones, no shorts, no talking, hands out of pockets, keep moving. The viewing itself takes about a minute. The body goes to Russia for maintenance for two months most years, usually in September and October, when the mausoleum closes.',
    'The rest of the complex is more interesting and takes longer. The Presidential Palace is the French governor-general’s residence, which he refused to live in, choosing instead a stilt house in the grounds behind it, where he worked and slept; and the One Pillar Pagoda, a small wooden shrine on a single stone column, was first built in 1049.'
  ],
  see: [
    { n: 'The stilt house',
      d: 'Two rooms on wooden posts behind the palace he would not live in. The most telling thing in the complex.' },
    { n: 'The mausoleum',
      d: 'A minute of filing past the body, under rules that are strictly enforced. Mornings only.' },
    { n: 'The One Pillar Pagoda',
      d: 'A small wooden shrine on a single stone column, first built in 1049 and rebuilt since.' },
    { n: 'The Presidential Palace',
      d: 'The French governor-general’s mustard-yellow residence from 1906, viewable from the garden.' },
    { n: 'The Ho Chi Minh Museum',
      d: 'Beside the pagoda, and more a work of symbolic art than a conventional museum.' },
    { n: 'The closure',
      d: 'Usually September and October, when the body goes to Russia for maintenance. Check before going.' }
  ],
  when: 'Mornings only, roughly seven thirty to ten thirty, closed Mondays and Fridays.',
  stay: 'Two and a half hours for the whole complex.',
  move: 'Three kilometres west of Hoan Kiem. Grab bike or taxi, and arrive before eight.',
  eat: 'Nothing in the complex. Lunch at Quan An Ngon or back towards the Temple of Literature.'
},

'HAN-temple-of-literature': {
  intro: [
    'The Temple of Literature was founded in 1070 as a temple to Confucius and six years later became the Imperial Academy, Vietnam’s first university, which trained the mandarin class for seven hundred years until it moved to Hue in 1802.',
    'It is laid out as five walled courtyards running on a single axis, the sequence moving from the public gate towards the most restricted space, which is the Confucian idea of ascent through learning made into a floor plan. The third courtyard holds the Well of Heavenly Clarity and eighty-two stone stelae, each on the back of a tortoise, carved with the names of the men who passed the doctoral examinations between 1442 and 1779.',
    'Those stelae are the point. There were originally one hundred and sixteen; eighty-two survive, they are a UNESCO documentary heritage listing, and they are the reason students still come here before exams to touch the tortoises, which is now officially discouraged and still happens.'
  ],
  see: [
    { n: 'The eighty-two stelae',
      d: 'On stone tortoises, carved with doctoral graduates from 1442 to 1779. A UNESCO documentary listing.' },
    { n: 'The Khue Van Cac',
      d: 'The pavilion of the constellation of literature, 1805, which is on the 100,000 dong note.' },
    { n: 'The five courtyards',
      d: 'A sequence from public to restricted along one axis, which is Confucian hierarchy as architecture.' },
    { n: 'The Well of Heavenly Clarity',
      d: 'The square pool in the third courtyard, with the stelae galleries on both sides.' },
    { n: 'The Confucius altar',
      d: 'In the fourth courtyard, with the four disciples flanking him and the original ritual arrangement.' },
    { n: 'Graduation season',
      d: 'May and June, when the whole site fills with students in ao dai being photographed.' }
  ],
  when: 'Any time. Early morning before the tour groups arrive at nine.',
  stay: 'An hour and a half.',
  move: 'Two kilometres west of Hoan Kiem, walkable or a short Grab ride.',
  eat: 'Cafes along Quoc Tu Giam street outside the gate.'
},

'HAN-ethnology-museum': {
  intro: [
    'The Museum of Ethnology is the best museum in Vietnam and it is seven kilometres from the centre, which is why a great many visitors miss it. It covers all fifty-four officially recognised ethnic groups in the country, with the collections assembled from the 1980s onwards largely by Vietnamese researchers working in the communities themselves.',
    'The indoor building, designed in the shape of a drum, handles the material culture: textiles, basketry, agricultural tools, funeral objects, shamanic equipment, and a good deal of explanation of what each thing actually did. The labelling is in Vietnamese, French and English and is unusually honest about what is known and what is reconstructed.',
    'The garden behind it is the part people remember. Full-scale traditional houses have been built there by craftsmen from the groups concerned, using the right materials and methods: a Tay stilt house, a Hmong house of rammed earth, a Bahnar communal house nineteen metres tall, and an Ede longhouse forty-two metres long that you walk through.'
  ],
  see: [
    { n: 'The outdoor houses',
      d: 'Full-scale buildings erected by craftsmen from each group, including a 42-metre Ede longhouse.' },
    { n: 'The Bahnar communal house',
      d: 'Nineteen metres tall on stilts, with a roof like a blade, and the tallest thing in the garden.' },
    { n: 'The textiles',
      d: 'Indigo, batik and brocade from across the northern highlands, with the techniques explained.' },
    { n: 'The funeral material',
      d: 'Including Giarai grave sculpture, which is unlike anything else in Southeast Asian art.' },
    { n: 'The water puppets',
      d: 'Performed in the garden at weekends by a village troupe rather than a commercial theatre.' },
    { n: 'The Southeast Asia building',
      d: 'A newer wing covering the wider region, which is good and almost always empty.' }
  ],
  when: 'Any time. Closed Mondays. Weekends for the water puppets.',
  stay: 'Three hours.',
  move: 'Seven kilometres west of the centre in Cau Giay. Grab or taxi, twenty-five minutes.',
  eat: 'A cafe on site, and local places along Nguyen Van Huyen outside.'
},

'HAN-hoa-lo': {
  intro: [
    'Hoa Lo was built by the French in 1896 as the Maison Centrale, a prison for Vietnamese political prisoners, and it held them for sixty years in conditions the museum documents in some detail: leg irons on concrete sleeping platforms, a death row, and a working guillotine that is still there.',
    'Most of the complex was demolished in the 1990s and a tower block built on it. What survives is the gatehouse and two wings, now a museum, and the first two thirds of it are about the French period. The displays on the cachot, the lightless solitary cells, and on the escapes through the sewers are the strongest material in the place.',
    'The last section covers the period from 1964 to 1973, when it held American pilots and was nicknamed the Hanoi Hilton; John McCain was among them. That section presents the prisoners as well treated, with photographs of them decorating a Christmas tree, which sits oddly beside the French-era rooms and is worth reading as a document in its own right.'
  ],
  see: [
    { n: 'The cachot',
      d: 'Lightless solitary cells with leg irons, used by the French, and the hardest part of the museum.' },
    { n: 'The guillotine',
      d: 'Still in place in the execution room, with the records of its use.' },
    { n: 'The sewer escape',
      d: 'Documented in detail: over a hundred prisoners got out through the drains in 1945.' },
    { n: 'The American section',
      d: 'On 1964 to 1973, with McCain’s flight suit, and presented in a way that is itself informative.' },
    { n: 'The almond tree',
      d: 'In the courtyard, whose leaves and bark prisoners used as medicine and whose seeds they ate.' },
    { n: 'The audio guide',
      d: 'Worth the small fee. The written labelling is thinner than the material deserves.' }
  ],
  when: 'Any time. It is indoors, which makes it a good rainy-day or very hot afternoon option.',
  stay: 'An hour and a half.',
  move: 'On Hoa Lo street in the French Quarter, ten minutes on foot from Hoan Kiem.',
  eat: 'Cafes on Ly Thuong Kiet, and bun cha nearby on Hang Bong.'
},

'HAN-egg-coffee': {
  intro: [
    'Egg coffee is a Hanoi invention from 1946, created by Nguyen Van Giang, a bartender at the Metropole hotel, during a period when milk was scarce and expensive. He whipped egg yolk with sugar and condensed milk into a thick foam and floated it on strong Vietnamese coffee, and it worked.',
    'The result is somewhere between a drink and a dessert: the foam is the texture of warm custard, sweet and faintly eggy, and the coffee underneath is bitter and very strong, so you get both in the same mouthful. It is served in a small glass sitting in a bowl of hot water to keep it warm.',
    'Giang’s family still run Cafe Giang on Nguyen Huu Huan, now in its third generation, and his son opened Cafe Dinh on the same street, up an unmarked staircase above a shop, with windows over Hoan Kiem lake. Both are the real thing; Dinh is harder to find, which is part of why people like it.'
  ],
  see: [
    { n: 'Cafe Giang',
      d: 'Down an alley on Nguyen Huu Huan, run by the inventor’s family, and the original.' },
    { n: 'Cafe Dinh',
      d: 'Up an unmarked staircase on the same street, with a window over the lake. The better room.' },
    { n: 'The bowl of hot water',
      d: 'The glass sits in it so the foam stays warm, which matters more than it sounds.' },
    { n: 'Egg chocolate and egg beer',
      d: 'Both exist, both at the same places, and the beer is better than it has any right to be.' },
    { n: 'Ca phe sua da',
      d: 'The ordinary iced condensed-milk coffee, which Hanoi also does better than most places.' },
    { n: 'The coffee itself',
      d: 'Robusta, grown in the central highlands, roasted dark. Vietnam is the world’s second largest producer.' }
  ],
  when: 'Any time. Morning or late afternoon.',
  stay: 'Forty minutes.',
  move: 'Nguyen Huu Huan street, two minutes east of Hoan Kiem lake.',
  eat: 'It is the thing you are eating. Banh mi from a cart nearby if you need salt afterwards.'
},

'HAN-bun-cha': {
  intro: [
    'Bun cha is the Hanoi lunch dish and it is not the same as the bun thit nuong you get in the south. Pork belly slices and pork patties are grilled over charcoal and brought to the table in a bowl of warm, slightly sweet fish sauce broth with pickled green papaya and carrot in it, alongside a plate of rice noodles and a mound of herbs.',
    'You assemble it yourself: noodles and herbs into the broth bowl, a bit at a time, so the noodles never sit long enough to go soft. The broth is the variable between shops, and the good ones have been making the same one for decades.',
    'It is only sold at lunch, from about ten thirty until the pork runs out in the early afternoon, and the places that do it well do nothing else. Bun cha Huong Lien in Hai Ba Trung became Bun Cha Obama after Anthony Bourdain took the president there in 2016, which has not improved the food but has not ruined it either; Dac Kim on Hang Manh and the stalls on Ngo Tram are the standards.'
  ],
  see: [
    { n: 'Dac Kim',
      d: 'On Hang Manh in the Old Quarter, long-running, with an enormous portion and a queue at noon.' },
    { n: 'Bun cha Huong Lien',
      d: 'In Hai Ba Trung, where Bourdain and Obama ate in 2016, with the table now behind glass.' },
    { n: 'The charcoal grills',
      d: 'On the pavement outside each shop, which is how you find them: follow the smoke at eleven.' },
    { n: 'Assembling it properly',
      d: 'Noodles and herbs into the broth a little at a time, so nothing goes soft.' },
    { n: 'Nem cua be',
      d: 'Square sea-crab spring rolls, ordered alongside, and the standard addition.' },
    { n: 'The hours',
      d: 'Lunch only, from about ten thirty until the pork runs out. There is no dinner service.' }
  ],
  when: 'Lunch, between eleven and one.',
  stay: 'Forty minutes.',
  move: 'Shops all over the Old Quarter and the French Quarter. Walk and follow the charcoal smoke.',
  eat: 'Bun cha, nem cua be, and iced tea. That is the whole menu at a proper shop.'
},

'HAN-french-quarter': {
  intro: [
    'South and east of Hoan Kiem the street grid changes: wide boulevards, plane and tamarind trees, villas behind walls, and buildings in ochre and cream rather than the narrow slots of the Old Quarter. This is the colonial quarter, laid out from the 1880s after the French took the city, and much of it is intact.',
    'The Opera House of 1911 is the centrepiece, modelled loosely on the Palais Garnier and built at vast expense by a colonial administration that wanted the city to look like a capital. The Metropole hotel opened in 1901 next door and has a bomb shelter under the courtyard, rediscovered in 2011, which guests can visit.',
    'The National Museum of Vietnamese History occupies the former Ecole Francaise d’Extreme-Orient, a 1932 building in a deliberate Indochinese hybrid style, and holds the Dong Son bronze drums, which are the single most important objects in Vietnamese archaeology. The quarter is also where the embassies, the better restaurants and the galleries are.'
  ],
  see: [
    { n: 'The Opera House',
      d: 'From 1911, on the Palais Garnier model. Worth a performance, or at least the exterior at dusk.' },
    { n: 'The Metropole bomb shelter',
      d: 'Under the courtyard, rediscovered in 2011, visitable on a short tour from the hotel.' },
    { n: 'The National Museum of History',
      d: 'In a 1932 Indochinese-style building, holding the Dong Son bronze drums.' },
    { n: 'The villas',
      d: 'Along Phan Dinh Phung, Tran Hung Dao and Ngo Quyen, many still in use as ministries and embassies.' },
    { n: 'St Joseph’s Cathedral',
      d: 'From 1886, neo-Gothic, built on the site of a demolished pagoda, with lemon tea cafes along the side.' },
    { n: 'Trang Tien street',
      d: 'The old rue Paul Bert, from the Opera House to the lake, with bookshops and the ice cream place.' }
  ],
  when: 'Any time. The tamarinds are best in spring, and the quarter is good in rain.',
  stay: 'Half a day on foot.',
  move: 'Immediately south and east of Hoan Kiem. Entirely walkable.',
  eat: 'The best restaurants in the city are here, plus lemon tea on the cathedral steps for almost nothing.'
},

'HAN-perfume-pagoda': {
  intro: [
    'Chua Huong, the Perfume Pagoda, is a complex of shrines in limestone hills about sixty kilometres southwest of Hanoi, and the main one is inside a cave. Getting there involves an hour on a rowed metal sampan up the Yen stream through karst and paddy, which is the part most people remember.',
    'From the landing it is either a steep ninety-minute climb or a cable car to Huong Tich cave, where the principal shrine sits under a descending roof of stalactites with the smoke of several thousand incense sticks in it. The formations have names and functions: one is rubbed for a son, another for a daughter, another for money.',
    'The festival runs from the sixth day of the first lunar month to about the end of the third, peaking in February and March, and in that period something over a million pilgrims come. On a festival weekend the stream is a traffic jam of boats and the cave is shoulder to shoulder. Outside the festival, on a weekday, it is close to empty and the better visit by a long way.'
  ],
  see: [
    { n: 'The boat up the Yen stream',
      d: 'An hour, rowed, through karst and paddy. The best part of the day.' },
    { n: 'Huong Tich cave',
      d: 'The principal shrine inside a cave under stalactites, thick with incense smoke.' },
    { n: 'Thien Tru',
      d: 'The pagoda at the foot of the climb, from the fifteenth century, with a three-storey bell tower.' },
    { n: 'The named formations',
      d: 'Stalactites rubbed for a son, a daughter or money, each worn smooth by generations of hands.' },
    { n: 'Climbing rather than the cable car',
      d: 'Ninety minutes of steps and stone, past smaller shrines, and much the better approach.' },
    { n: 'Going outside the festival',
      d: 'A weekday from April onwards means a near-empty valley rather than a million pilgrims.' }
  ],
  when: 'February and March for the festival, any weekday otherwise for quiet.',
  stay: 'A full day from Hanoi.',
  move: 'Sixty kilometres southwest, two hours by road, then the boat. Easiest as an organised day trip.',
  eat: 'Stalls at the landing and along the climb, including goat, which the area is known for.'
},

'HAN-womens-museum': {
  intro: [
    'The Vietnamese Women’s Museum is three floors on Ly Thuong Kiet in the French Quarter, and it is one of the two or three best-presented museums in the country. It was set up by the Vietnam Women’s Union and opened in 1995, and the curation is far sharper than the institutional origin suggests.',
    'The ground floor covers women in the family: marriage customs across ethnic groups, childbirth practices, and the matrilineal systems of the Cham and some highland peoples, which complicate the standard picture of Vietnamese patriarchy. The second floor is women in history, which means the wars, and it is the strongest material.',
    'That floor includes the Heroic Mothers programme, which honours women who lost multiple children in the wars, with photographs and short accounts; a section on the long-haired army of women in the southern resistance; and oral histories recorded in the women’s own words rather than summarised. The top floor is fashion and textiles, mostly ao dai and ethnic minority dress.'
  ],
  see: [
    { n: 'The Heroic Mothers',
      d: 'Photographs and accounts of women who lost several children in the wars. The hardest room here.' },
    { n: 'The oral histories',
      d: 'Recorded in the women’s own words, with transcripts, rather than paraphrased by curators.' },
    { n: 'The street vendor display',
      d: 'On the women who sell from baskets and bicycles, which is most of the informal economy.' },
    { n: 'The matrilineal material',
      d: 'On Cham and highland systems where property and name pass through the mother.' },
    { n: 'The textile floor',
      d: 'Ao dai across a century of change, plus minority dress, well lit and well labelled.' },
    { n: 'The temporary exhibitions',
      d: 'On the ground floor, usually photographic, usually current, and usually good.' }
  ],
  when: 'Any time. Open daily. A good option in rain or heat.',
  stay: 'Two hours.',
  move: 'On Ly Thuong Kiet in the French Quarter, ten minutes on foot from Hoan Kiem.',
  eat: 'Cafes along Ly Thuong Kiet, and bun cha nearby.'
},

'HAN-water-puppets': {
  intro: [
    'Water puppetry, roi nuoc, started in the flooded paddy fields of the Red River delta around the eleventh century, when villagers performed with puppets on poles in waist-deep water during festivals. The puppeteers stand behind a bamboo screen, submerged to the chest, and work the figures on rods under the surface so they appear to move on their own.',
    'The repertoire is village material: rice planting, buffalo fights, fishing, a boy riding a buffalo and playing a flute, and the legend of Le Loi and the sword. The music is a small ensemble on the side with a two-string fiddle, a drum, wooden clappers and a singer who narrates in cheo style, and the whole thing is punctuated by fireworks and water being flung at the audience.',
    'The Thang Long theatre by Hoan Kiem does five or six shows a day for tourists, which is an hour, in Vietnamese, and entirely comprehensible without it. The village troupes still perform in the delta, and the Museum of Ethnology hosts one at weekends in its garden, which is closer to the original setting.'
  ],
  see: [
    { n: 'Thang Long theatre',
      d: 'By Hoan Kiem, five or six one-hour shows a day. Book a day ahead for the front rows.' },
    { n: 'The puppeteers’ position',
      d: 'Chest-deep behind the screen, working rods under the water. They come out and bow at the end.' },
    { n: 'The live ensemble',
      d: 'Two-string fiddle, drum, clappers and a cheo singer at the side of the pool.' },
    { n: 'The fireworks',
      d: 'Set off in the water during the dragon scenes, and the reason the front row gets wet.' },
    { n: 'The Ethnology Museum version',
      d: 'A village troupe in the garden at weekends, which is the setting it was designed for.' },
    { n: 'The Le Loi sequence',
      d: 'The golden turtle and the sword, which is the same story as the lake outside.' }
  ],
  when: 'Any evening. Shows from about three in the afternoon to eight.',
  stay: 'An hour.',
  move: 'Dinh Tien Hoang street on the northeast corner of Hoan Kiem lake.',
  eat: 'The Old Quarter is two minutes away in every direction.'
},

'HAN-train-street': {
  intro: [
    'Train Street is a stretch of the Hanoi to Lang Son line that runs between houses in the Old Quarter with roughly a metre of clearance on each side. People live there, hang washing there, cook there, and move everything back against the wall twice a day when the train comes through at walking pace.',
    'Cafes opened along it, visitors came in numbers, and in October 2019 the authorities closed the whole thing after near-misses. Since then it has been shut, reopened informally, shut again, and policed with varying enthusiasm; cafes on the Phung Hung section have been barricaded and have reopened more than once.',
    'What you can rely on is seeing it from the ends and from the level crossings at Tran Phu and Kham Thien, which is free and legal and gives you the same view. If a cafe is open and taking people in, it is doing so against a standing order, and the rule in either case is simple: when the horn sounds, be behind the line and stay there.'
  ],
  see: [
    { n: 'The Tran Phu crossing',
      d: 'A public level crossing with the full view down the line between the houses. Always accessible.' },
    { n: 'The train itself',
      d: 'Through at walking pace, twice a day on the main runs, with the schedule chalked up locally.' },
    { n: 'The clearance',
      d: 'About a metre each side, with washing, stools and cooking moved back for each passage.' },
    { n: 'The enforcement',
      d: 'On and off since 2019. Barricades, police, and cafes that open and close. Expect either.' },
    { n: 'The Long Bien section',
      d: 'Further north near the bridge, less visited, with the same arrangement and almost no tourists.' },
    { n: 'The rule',
      d: 'When the horn sounds, behind the line. People have been seriously hurt here.' }
  ],
  when: 'Any day. Check the current train times locally rather than online.',
  stay: 'Half an hour.',
  move: 'The Phung Hung and Tran Phu sections are a ten-minute walk southwest of Hoan Kiem.',
  eat: 'Whatever is open on the day. Nothing is guaranteed.'
},

'HAN-west-lake': {
  intro: [
    'Tay Ho, West Lake, is the big lake northwest of the Old Quarter, about seventeen kilometres around, and it is where Hanoi goes when it wants space. The eastern shore is dense city; the western and northern shores are quieter, with villas, embassy residences and a large expatriate population in Tay Ho district.',
    'Tran Quoc Pagoda stands on a small peninsula on the eastern side and is the oldest pagoda in the city, founded in the sixth century and moved here in the seventeenth, with an eleven-tier stupa and a bodhi tree grown from a cutting of the one at Bodhgaya. Quan Thanh temple, at the southeast corner, holds a four-metre bronze of the Taoist deity Tran Vu cast in 1677.',
    'The thing to do is ride round it at the end of the day. The path is largely continuous, the light over the water is good, and the eating along the way runs from banh tom, shrimp fritters sold on the causeway, to the full range of foreign restaurants in Tay Ho.'
  ],
  see: [
    { n: 'Tran Quoc Pagoda',
      d: 'On a peninsula, the city’s oldest, founded in the sixth century, with an eleven-tier stupa.' },
    { n: 'Quan Thanh temple',
      d: 'At the southeast corner, with a four-metre bronze of Tran Vu cast in 1677.' },
    { n: 'The ride round',
      d: 'Seventeen kilometres, largely continuous, best in the hour before sunset.' },
    { n: 'Banh tom',
      d: 'Shrimp and sweet potato fritters, sold on the Thanh Nien causeway, which is the local speciality.' },
    { n: 'Truc Bach',
      d: 'The smaller lake separated by the causeway, where McCain was shot down and pulled from the water in 1967.' },
    { n: 'Tay Ho district',
      d: 'The western shore, where the expatriate community and most of the foreign restaurants are.' }
  ],
  when: 'Any time. Late afternoon for the light.',
  stay: 'Half a day.',
  move: 'Three kilometres northwest of Hoan Kiem. Grab bike there, then walk or cycle round.',
  eat: 'Banh tom on the causeway, and anything you like in Tay Ho.'
},

'HAN-duong-lam': {
  intro: [
    'Duong Lam is a village forty-five kilometres west of Hanoi that has kept something like a thousand houses of laterite and wood, some of them three or four hundred years old, built around courtyards with tiled roofs and carved wooden frames. It was the first village in Vietnam listed as a national heritage site, in 2006.',
    'Laterite is the local building material: a soft red iron-rich rock quarried nearby, cut in blocks, which hardens in air and gives the walls and lanes their colour. The lanes are narrow and brick-paved, and the village gate of 1553 with a banyan beside it is the standard photograph.',
    'It is also unusual for having produced two kings, Phung Hung in the eighth century and Ngo Quyen in the tenth, which is why it is sometimes called the village of two kings and why both have temples here. Several families open their houses to visitors for a small fee, and most of them still make soy sauce and rice candy in the courtyard.'
  ],
  see: [
    { n: 'The old houses',
      d: 'Laterite and wood around courtyards, some four hundred years old, several open to visitors.' },
    { n: 'The village gate',
      d: 'From 1553, with a banyan beside it, and the oldest surviving village gate in the north.' },
    { n: 'Mia Pagoda',
      d: 'Holding around two hundred and eighty statues, many in terracotta, from the seventeenth century.' },
    { n: 'The Ngo Quyen temple',
      d: 'For the king who ended a thousand years of Chinese rule in 938, with his tomb behind it.' },
    { n: 'The soy sauce jars',
      d: 'Rows of them in courtyards, fermenting in the sun, which is still a village industry.' },
    { n: 'Cycling the lanes',
      d: 'Bikes for hire at the gate, and the village is bigger than it looks from the entrance.' }
  ],
  when: 'October to April. Avoid the summer heat, and go on a weekday.',
  stay: 'Half a day.',
  move: 'Forty-five kilometres west of Hanoi, ninety minutes. Bus to Son Tay then a short ride, or a car.',
  eat: 'Village houses serve lunch by arrangement. Chicken, pork and the local rice candy.'
},

'HAN-bat-trang': {
  intro: [
    'Bat Trang is a ceramics village on the far bank of the Red River, about thirteen kilometres southeast of the centre, and it has been making pottery since the fourteenth century. The clay came from Truong Bac, the river carried the product, and Bat Trang blue-and-white was exported across Southeast Asia and to Japan from the fifteenth century onwards.',
    'It is still a working village of several hundred workshops rather than a museum: kilns, drying yards, stacks of seconds, and lanes with trolleys of unfired ware being pushed along them. The old wood-fired bottle kilns have mostly gone to gas, though one or two brick ones survive and can be seen.',
    'The market at the centre sells the output of the whole village and is the reason most people come, with everything from traditional blue-and-white to a great deal of cheap modern production. Several workshops will sit you down at a wheel for an hour for very little, which is the thing to do with children.'
  ],
  see: [
    { n: 'The market',
      d: 'The whole village’s output in one place, from blue-and-white to modern production, at village prices.' },
    { n: 'The working lanes',
      d: 'Behind the market: kilns, drying yards and trolleys of unfired ware. The real village.' },
    { n: 'Throwing a pot',
      d: 'An hour at a wheel at any of a dozen workshops, with firing and collection arranged after.' },
    { n: 'The old brick kilns',
      d: 'One or two survive among the gas ones, and the owners will usually show you.' },
    { n: 'The Bat Trang Museum',
      d: 'A newer building of seven spiral forms, with historical ware and a view from the roof.' },
    { n: 'Blue-and-white',
      d: 'The village’s historical export, which went to Japan and across Southeast Asia from the 1400s.' }
  ],
  when: 'Any time. Weekdays to see the workshops working.',
  stay: 'Half a day.',
  move: 'Thirteen kilometres southeast across the river. Bus 47 from Long Bien, or a short Grab ride.',
  eat: 'Small places around the market, and banh te, a local steamed rice cake.'
},

'HAN-dong-xuan': {
  intro: [
    'Dong Xuan is the largest covered market in Hanoi, at the northern edge of the Old Quarter, and it is a wholesale market rather than a tourist one. It was built by the French in 1889 on the site of an earlier market, burned down in 1994, and rebuilt as the four-storey block that stands now.',
    'The ground floor is fabric, haberdashery and dry goods; the upper floors are clothes, shoes, bags and toys in bulk, sold by the dozen to shopkeepers from across the north. Bargaining for one of anything is possible and not really what the place is for, and the sellers’ patience varies accordingly.',
    'The streets around it are the more interesting part. Food stalls fill the surrounding lanes, and on Friday, Saturday and Sunday evenings Hang Dao and the streets down to Hoan Kiem close to traffic and become a night market running a kilometre and a half, which is where everybody actually goes.'
  ],
  see: [
    { n: 'The weekend night market',
      d: 'Friday to Sunday evenings, a kilometre and a half from the market down Hang Dao to the lake.' },
    { n: 'The ground floor',
      d: 'Fabric, thread, buttons and trim, sold to the tailors of the whole city.' },
    { n: 'The food lanes',
      d: 'Behind the market on Cao Thang and Dong Xuan, with bun oc and bun bo nam bo stalls.' },
    { n: 'The upper floors',
      d: 'Clothes and shoes by the dozen. Interesting to see and not really a place to shop.' },
    { n: 'The 1889 facade',
      d: 'Partly preserved on the front of the rebuilt block after the 1994 fire.' },
    { n: 'Going early',
      d: 'Six to eight in the morning, when the wholesale trade is happening rather than the retail.' }
  ],
  when: 'Early morning for the trade, weekend evenings for the night market.',
  stay: 'An hour and a half.',
  move: 'The north end of the Old Quarter, ten minutes on foot from Hoan Kiem.',
  eat: 'The lanes behind the market, which are better than anything inside it.'
},

'HAN-long-bien-bridge': {
  intro: [
    'Long Bien bridge crosses the Red River on the northeast side of the city, and it was built between 1899 and 1902 by the Daydé et Pillé company to a design in the Eiffel manner, though not by Eiffel himself, as the longest bridge in Asia at the time. It carried the railway from Hanoi to Haiphong and a road either side of it.',
    'It was bombed repeatedly by American aircraft between 1967 and 1972 because it was the only rail crossing, and it was repaired each time under fire. Several spans are visibly later and cruder than the originals, which is the clearest physical record of that campaign anywhere in the city.',
    'It still carries trains, motorbikes, bicycles and pedestrians, in that order of priority, and walking across takes about twenty-five minutes. Underneath on the city side is a banana-growing sandbank with market gardens on it, and the view back at the bridge from there at the end of the day is the best angle on it.'
  ],
  see: [
    { n: 'Walking across',
      d: 'Twenty-five minutes on the pedestrian way, with trains passing a metre from your shoulder.' },
    { n: 'The replacement spans',
      d: 'Visibly later and cruder than the 1902 originals, where the bombing hit between 1967 and 1972.' },
    { n: 'The sandbank below',
      d: 'Banana plantations and market gardens on an island in the river, reached by a track off the bridge.' },
    { n: 'Sunset from the north bank',
      d: 'Looking back at the whole structure with the city behind it.' },
    { n: 'Chuong Duong bridge',
      d: 'The 1980s concrete bridge beside it, which carries the traffic Long Bien no longer can.' },
    { n: 'The flower market',
      d: 'Quang Ba, on the way to West Lake, which runs through the night and peaks at about two in the morning.' }
  ],
  when: 'Late afternoon into dusk. Any season.',
  stay: 'An hour and a half.',
  move: 'The northeast corner of the Old Quarter, fifteen minutes on foot from Hoan Kiem.',
  eat: 'Stalls at the city end, and the bia hoi places on Tran Nhat Duat.'
},

'HAL-ha-long-bay': {
  intro: [
    'Ha Long Bay holds something close to sixteen hundred limestone islands and islets over fifteen hundred square kilometres of the Gulf of Tonkin, and it is the same Permian reef that makes Phang Nga Bay in Thailand, lifted and then eaten by rain and sea for a very long time. UNESCO listed it in 1994.',
    'The name means descending dragon, from a story about a dragon sent to defend the coast whose thrashing tail cut the valleys that the sea then flooded. The geological version is slower and involves about twenty million years of karst development, with the towers being the hard cores of a dissolved plateau.',
    'The bay is also busy, polluted in places and heavily managed, and the honest position is that the central area around Bai Chay is the worst of it. The boats that go further out to Lan Ha and Bai Tu Long see the same geology with a fraction of the traffic, and an overnight trip rather than a day trip is the difference between seeing the bay and being processed through it.'
  ],
  see: [
    { n: 'An overnight boat',
      d: 'Two nights rather than one, going out to Lan Ha or Bai Tu Long, which changes everything about the trip.' },
    { n: 'Sung Sot cave',
      d: 'The largest cave in the central bay, two chambers, well lit and extremely busy by ten.' },
    { n: 'Kayaking',
      d: 'Through the sea-level arches into enclosed lagoons, which no cruise boat can enter.' },
    { n: 'Ti Top island',
      d: 'A short steep climb to a viewpoint over the central bay, and a beach at the bottom.' },
    { n: 'The floating villages',
      d: 'Cua Van and Vung Vieng, raft communities that fish and farm oysters, now partly relocated ashore.' },
    { n: 'Sunrise from the deck',
      d: 'Mist between the towers at six, which is the single best hour on the water.' }
  ],
  when: 'October to April. March and April can be hazy; summer brings typhoons.',
  stay: 'Two nights on a boat.',
  move: 'Two and a half hours from Hanoi by expressway to Tuan Chau or Hon Gai, or via Haiphong for Lan Ha.',
  eat: 'On the boat, mostly seafood, and usually better than you expect.'
},

'HAL-lan-ha-bay': {
  intro: [
    'Lan Ha is the southern part of the same karst field, administratively in Haiphong rather than Quang Ninh province, and that boundary is the whole reason to go. Boats licensed for Ha Long cannot work here, which means a fraction of the traffic over scenery that is identical and in places better.',
    'There are around four hundred islands with about a hundred small beaches among them, most of them a strip of sand at the foot of a cliff reachable only by kayak or tender. Several are swimmable and a few are empty even in high season, which in Ha Long proper is not a sentence you can write.',
    'The bay is reached from Cat Ba island, which has its own national park and langur population, or directly from Haiphong. Boats here are generally smaller, there are kayaking and rock-climbing operations based on the water, and the dominant activity is being in the water rather than looking at it from a sundeck.'
  ],
  see: [
    { n: 'The small beaches',
      d: 'About a hundred of them at the foot of cliffs, most reachable only by kayak, several empty.' },
    { n: 'Kayaking',
      d: 'The main activity here rather than an add-on, through arches and into enclosed lagoons.' },
    { n: 'Deep water soloing',
      d: 'Climbing the cliffs above the sea with the water as the landing. Operators run trips from Cat Ba.' },
    { n: 'Viet Hai village',
      d: 'On Cat Ba, inland, reachable by boat then bicycle, and almost untouched by any of this.' },
    { n: 'The floating fish farms',
      d: 'Working raft communities raising grouper and cobia, several of which will cook you lunch.' },
    { n: 'The licensing boundary',
      d: 'Ha Long boats cannot operate here, which is precisely why it is quiet. Worth knowing when booking.' }
  ],
  when: 'October to April. Summer is hot and brings typhoons.',
  stay: 'Two nights.',
  move: 'From Haiphong to Cat Ba by ferry or hydrofoil, then boats from Ben Beo pier.',
  eat: 'On the boat, or at a floating fish farm where you pick the fish from the pen.'
},

'HAL-bai-tu-long': {
  intro: [
    'Bai Tu Long is the northeastern third of the karst field, beyond Ha Long Bay towards the Chinese border, and it is a national park. The islands are bigger and more thickly forested than those in the central bay, the channels between them are wider, and the number of boats is a small fraction of what works further southwest.',
    'The name means the dragon’s children bowing to their mother, continuing the Ha Long story. Several of the larger islands are inhabited, with villages and farmland, and Ba Mun island holds a nature reserve with forest that has never been cleared and a population of deer.',
    'The practical difference is itinerary. Boats here run two or three nights rather than one, go further, and spend less time queueing for caves; a few do not visit a cave at all. The trade-off is that the famous photographs were mostly taken in the central bay, and if you want those exact views you will not get them here.'
  ],
  see: [
    { n: 'The quiet',
      d: 'A small fraction of Ha Long’s boat traffic over the same geology. The entire reason to come.' },
    { n: 'Ba Mun island',
      d: 'A nature reserve with uncleared forest and a deer population, in the northeast of the park.' },
    { n: 'Vung Vieng',
      d: 'A floating fishing village in the park, still working, visited by far fewer people.' },
    { n: 'Cong Do and Thien Canh Son',
      d: 'Islands with beaches and a small cave, which most boats here use instead of Sung Sot.' },
    { n: 'The inhabited islands',
      d: 'Quan Lan and Cai Chien, with villages, farmland and beaches, reachable by public ferry.' },
    { n: 'Two or three nights',
      d: 'The standard itinerary here, which is what makes the distance worthwhile.' }
  ],
  when: 'October to April.',
  stay: 'Two or three nights on a boat.',
  move: 'Boats from Hon Gai in Ha Long City, or public ferries from Van Don to Quan Lan.',
  eat: 'On the boat. Seafood bought from the fishing rafts en route.'
},

'HAL-cat-ba': {
  intro: [
    'Cat Ba is the largest island in the Ha Long karst field, about two hundred and eighty square kilometres, and unlike the rest of them people live on it: around thirteen thousand of them, mostly in Cat Ba town on the south coast.',
    'The town is a strip of hotels round a harbour, which is unlovely, and it is the base for everything else: the national park covering half the island, Lan Ha Bay offshore, the climbing, and the beaches at Cat Co. The island was also a staging point for the Ho Chi Minh trail’s maritime route, and there is a hospital cave built into the limestone in 1963 that operated through the war.',
    'The island’s famous resident is the Cat Ba langur, which exists nowhere else on earth. It was hunted almost to extinction and was down to about fifty-three animals in 2000; protection has brought it back to somewhere around ninety, which makes it still one of the most endangered primates in the world and very hard to see.'
  ],
  see: [
    { n: 'Cat Ba National Park',
      d: 'Half the island, with a hard climb to Ngu Lam peak and a long traverse to Viet Hai village.' },
    { n: 'The hospital cave',
      d: 'Built into the limestone in 1963, three floors, operational through the war, and open to visitors.' },
    { n: 'Lan Ha Bay',
      d: 'Boats and kayaks from Ben Beo pier into the quieter half of the karst field.' },
    { n: 'The Cat Ba langur',
      d: 'Around ninety animals, found nowhere else, and among the rarest primates alive. Rarely seen.' },
    { n: 'Cat Co 1, 2 and 3',
      d: 'Three small beaches below the town, linked by a cliff walkway, and crowded in summer.' },
    { n: 'Cycling to Viet Hai',
      d: 'By boat across the bay then bicycle through a valley, which is the best day on the island.' }
  ],
  when: 'October to April. July and August are packed with domestic visitors.',
  stay: 'Three nights.',
  move: 'Ferry or hydrofoil from Haiphong, or a bus and ferry combination from Hanoi in about four hours.',
  eat: 'Seafood at the floating restaurants in the harbour, chosen live from the pens.'
},

'HAL-cat-ba-national-park': {
  intro: [
    'Cat Ba National Park covers about half the island and most of its interior, which is limestone forest on very steep ground with sinkholes, caves and almost no flat land. It was declared in 1986 and the surrounding waters were added as a biosphere reserve in 2004.',
    'The forest is primary in places, which on an island this accessible is unusual, and it holds over a thousand plant species, macaques, civets, wild boar and the Cat Ba langur. The langur is the park’s reason for being: endemic to this island, down to about fifty animals at the turn of the century, now somewhere around ninety and closely monitored.',
    'There are two main walks. The short one climbs Ngu Lam peak in about forty minutes for a view over the whole forested interior; the long one crosses the park from the Trung Trang entrance to Viet Hai village, about five hours, which needs a guide, water and a reasonable level of fitness because the limestone underfoot is sharp and the route is not always obvious.'
  ],
  see: [
    { n: 'Ngu Lam peak',
      d: 'Forty minutes up from the park gate, with a tower and the whole forested interior below.' },
    { n: 'The traverse to Viet Hai',
      d: 'Five hours across the park on sharp limestone, with a guide. The best thing in the park.' },
    { n: 'Trung Trang cave',
      d: 'Near the entrance, three hundred metres through the hill, with bats and formations.' },
    { n: 'The langur',
      d: 'Around ninety animals, endemic, and the reason the park exists. Occasionally seen from boats.' },
    { n: 'Frog Lake',
      d: 'A seasonal lake in a sinkhole in the middle of the park, on the long traverse route.' },
    { n: 'Viet Hai village',
      d: 'At the far end: a farming village in a valley, with homestays, reached only on foot or by boat.' }
  ],
  when: 'October to April. The limestone is dangerous when wet and the summer heat is serious.',
  stay: 'A full day for the traverse.',
  move: 'Fifteen kilometres north of Cat Ba town. Motorbike, taxi or the park bus.',
  eat: 'Nothing in the park. Lunch at Viet Hai if you are crossing, or carry it.'
},

'HAL-sung-sot': {
  intro: [
    'Sung Sot, which means surprise cave, is the largest and most visited cave in the central part of Ha Long Bay, on Bo Hon island. French surveyors found it in 1901 and named it the Grotte des Surprises, which is where the Vietnamese name comes from.',
    'It is two chambers. The first is lower, about thirty metres high, with a ceiling the guides compare to a theatre; the second is much larger, opening out to around thirty metres with a flat floor and a path a few hundred metres long. The whole route in and out is about a kilometre with a hundred-odd steps up from the landing.',
    'The lighting is coloured and heavy-handed, and the formations have been given the usual inventory of names: a horse, a sword, a tortoise, and a particular stalagmite that the guides make a joke about to every group that comes through. It is a genuinely large and impressive space, and it is at its best at eight in the morning before the day boats converge.'
  ],
  see: [
    { n: 'The second chamber',
      d: 'Thirty metres high with a flat floor and a few hundred metres of path. Genuinely impressive.' },
    { n: 'The view from the exit',
      d: 'A terrace above the water looking out over the bay, which is the best part of the visit.' },
    { n: 'Going at eight',
      d: 'Before the day boats converge. From ten it is shoulder to shoulder the whole way through.' },
    { n: 'The coloured lighting',
      d: 'Installed throughout, and not to everyone’s taste, but it does show the scale.' },
    { n: 'The named formations',
      d: 'Horse, sword, tortoise and so on, with a story attached to each.' },
    { n: 'Thien Cung and Dau Go',
      d: 'Two other large caves in the central bay, often combined, and slightly less crowded.' }
  ],
  when: 'October to April. First thing in the morning.',
  stay: 'An hour.',
  move: 'On Bo Hon island in the central bay. Every cruise itinerary includes it.',
  eat: 'Nothing on the island. On the boat.'
},

'HAL-ba-be': {
  intro: [
    'Ba Be is the largest natural lake in Vietnam, in Bac Kan province about two hundred and forty kilometres north of Hanoi, and it is a karst lake: a flooded limestone basin, eight kilometres long, surrounded by forested peaks rising to over a thousand metres.',
    'The name means three bays, because it is three connected basins. The surrounding national park holds limestone forest, caves, waterfalls and around five hundred plant species, with Tay, Dao and Hmong villages around the shore. Pac Ngoi, on the eastern side, is a Tay stilt village where most of the homestays are.',
    'What you do is take a boat across the lake, through the Puong cave where the Nang river runs through a limestone hill for three hundred metres under a colony of thousands of bats, and on to the Dau Dang rapids. Then you walk or cycle between villages. There is almost no commercial tourism and the homestays are family houses with mattresses on the floor of the upper storey.'
  ],
  see: [
    { n: 'Puong cave',
      d: 'A river cave three hundred metres long with a colony of several thousand bats in the roof.' },
    { n: 'The boat across the lake',
      d: 'Two or three hours, through the three basins, with forest coming down to the water.' },
    { n: 'Pac Ngoi village',
      d: 'A Tay stilt village on the eastern shore, where the homestays are, and genuinely a village.' },
    { n: 'Dau Dang rapids',
      d: 'Where the Nang river drops through a kilometre of boulders at the far end of the lake.' },
    { n: 'Hua Ma cave',
      d: 'A dry cave on the hillside with large chambers and far fewer visitors than Puong.' },
    { n: 'Cycling between villages',
      d: 'On the shore tracks, through paddy and buffalo, with almost no traffic.' }
  ],
  when: 'September to November and March to May. Winter nights are cold.',
  stay: 'Two nights in a homestay.',
  move: 'Six hours north of Hanoi by bus to Bac Kan then onward, or a private car.',
  eat: 'Homestay cooking: river fish, pork, bamboo shoots and rice wine poured whether you asked or not.'
},

'HAL-bac-son': {
  intro: [
    'The Bac Son valley is in Lang Son province, about a hundred and sixty kilometres northeast of Hanoi, and it is a flat floor of paddy entirely ringed by limestone towers. From above it looks like a green board with the fields laid out in irregular blocks and a river winding through them.',
    'The view is from Na Lay peak, reached by about twelve hundred steps up the side of a tower, which takes thirty to forty-five minutes and is steep enough that most people stop twice. The valley is three or four hundred metres below and the whole arrangement is visible at once.',
    'The timing matters more here than almost anywhere. The valley plants twice; the rice is green in June and late October and turns gold for perhaps ten days in late July and again in late November, and outside those windows the fields are brown water or stubble. The area is also the type site for the Bacsonian, a Neolithic culture identified from the local caves in the 1920s.'
  ],
  see: [
    { n: 'Na Lay peak',
      d: '1,200 steps up a tower for the whole valley from three hundred metres. Sunrise or late afternoon.' },
    { n: 'The gold windows',
      d: 'About ten days in late July and again in late November. Outside them the valley is brown.' },
    { n: 'The valley floor',
      d: 'Cycled or ridden through, past Tay villages and buffalo, with towers on every side.' },
    { n: 'Bac Son market',
      d: 'Every five days on a rotating cycle, Tay and Nung, and entirely local.' },
    { n: 'The Bacsonian caves',
      d: 'The type site for a Neolithic culture identified here in the 1920s, in the hills around.' },
    { n: 'Quynh Son village',
      d: 'A Tay village with stilt houses and homestays, which is where to stay rather than Bac Son town.' }
  ],
  when: 'Late July or late November for gold paddy. June and October for green.',
  stay: 'One or two nights.',
  move: 'Four hours northeast of Hanoi. Private car or motorbike; public transport is awkward.',
  eat: 'Homestay cooking in Quynh Son, plus the local duck, which Lang Son province is known for.'
},

'HAL-ninh-binh-coast': {
  intro: [
    'Haiphong is Vietnam’s third city and its main northern port, with about two million people, and almost nobody stops in it. It is the gateway to Cat Ba and Lan Ha, which means most visitors see the ferry terminal and the airport and nothing else.',
    'The centre deserves an afternoon. The French built on a grand scale here because this was the commercial port for the whole of Tonkin, and the opera house of 1904, the post office, the main boulevards and a great many ochre villas survive in reasonable condition. The city is also known for its flame trees, which turn the streets red in May.',
    'Its food is a genuine reason to come. Banh da cua, a crab noodle soup with flat brown rice noodles, is the local dish and is not made properly anywhere else; the city also does banh mi que, thin crisp baguettes with pate, and a very good nem cua be. The Du Hang pagoda, from the seventeenth century, and the Hang Kenh communal house with its three hundred carved dragons are the two buildings worth going out of the way for.'
  ],
  see: [
    { n: 'Banh da cua',
      d: 'Crab noodle soup with flat brown rice noodles, the city’s dish, and not properly made elsewhere.' },
    { n: 'The opera house',
      d: 'From 1904, on the central square, and the best of the colonial buildings.' },
    { n: 'Hang Kenh communal house',
      d: 'Seventeenth century, with over three hundred carved wooden dragons in the roof structure.' },
    { n: 'Du Hang pagoda',
      d: 'From the seventeenth century, with a bell tower and a good collection of ritual bronze.' },
    { n: 'The flame trees',
      d: 'Through the centre, red in May, which the city is locally named for.' },
    { n: 'Do Son',
      d: 'Twenty kilometres southeast, a faded beach resort with a buffalo-fighting festival in August.' }
  ],
  when: 'October to April. May for the flame trees.',
  stay: 'One night, usually in transit.',
  move: 'Two hours from Hanoi by road or train, with an airport and ferries to Cat Ba.',
  eat: 'Banh da cua, banh mi que and nem cua be. The city eats better than its reputation.'
},

'HAL-mong-cai': {
  intro: [
    'Mong Cai is the far northeastern corner of Vietnam, on the Ka Long river directly across from Dongxing in Guangxi, and it is a border trade town. The crossing is one of the busiest between the two countries, the markets sell Chinese goods wholesale, and the whole economy runs on that traffic.',
    'For a visitor the interest is marginal and specific: the border itself, the markets, and a stretch of coast south of town that Vietnamese holidaymakers use and almost nobody else has heard of. Tra Co beach runs about seventeen kilometres, which makes it the longest in the country, flat and shallow with casuarinas behind it.',
    'Tra Co also holds a communal house from the fifteenth century and a church, and the village at the end of the beach is on the actual border marker where Vietnam begins. The town is a long way from anywhere, the road from Ha Long takes about four hours, and the honest reason to come is that you are crossing to China or collecting the country’s corners.'
  ],
  see: [
    { n: 'Tra Co beach',
      d: 'Seventeen kilometres, the longest in Vietnam, flat and shallow, with almost no foreign visitors.' },
    { n: 'The border crossing',
      d: 'The Ka Long bridge to Dongxing, one of the busiest land crossings with China.' },
    { n: 'Tra Co communal house',
      d: 'From the fifteenth century, wooden, at the far end of the beach near the border marker.' },
    { n: 'The wholesale markets',
      d: 'Chinese goods by the container, which is the town’s entire reason for existing.' },
    { n: 'Sa Vi cape',
      d: 'The northeasternmost point of Vietnam, with a monument marking the start of the coastline.' },
    { n: 'Vinh Thuc island',
      d: 'Offshore, reached by ferry, with a lighthouse and almost nothing on it.' }
  ],
  when: 'October to April. Summer is for domestic beach traffic.',
  stay: 'One night.',
  move: 'Four hours from Ha Long City, eight from Hanoi, by bus along the coast road.',
  eat: 'Seafood at Tra Co, and Chinese-influenced food in town.'
},

'QBI-son-doong': {
  intro: [
    'Hang Son Doong is the largest cave passage in the world by volume. It is about nine kilometres long, and in places the passage is two hundred metres wide and up to two hundred metres high, which is enough to hold a forty-storey building or, as the surveyors like to point out, a Boeing 747 flown through it.',
    'A local man, Ho Khanh, found the entrance while sheltering from a storm in 1990 and could not find it again for years; he relocated it in 2008 and the British Cave Research Association surveyed it in 2009. Two sections of the roof have collapsed, letting daylight down into the cave, and jungle has grown in the resulting dolines, complete with trees thirty metres tall and their own weather.',
    'Access is tightly controlled. One operator, Oxalis, is licensed, the permit cap is a few hundred people a year, the trip is four days and three nights with a team of porters, and the price runs into thousands of dollars. It is sold out many months ahead and involves river crossings, rope work and camping inside the cave.'
  ],
  see: [
    { n: 'The Garden of Edam',
      d: 'A jungle growing inside the cave under the second collapsed doline, with trees thirty metres tall.' },
    { n: 'The Great Wall of Vietnam',
      d: 'A ninety-metre calcite barrier near the far end, climbed on ropes, which stopped the first survey.' },
    { n: 'Camping inside',
      d: 'Two nights on a sand beach in the cave, with the doline light coming down in the morning.' },
    { n: 'The scale',
      d: 'Two hundred metres wide and high in places. The largest known cave passage anywhere.' },
    { n: 'Hang En on the way',
      d: 'The third largest cave in the world, which is the first night of the same trip.' },
    { n: 'The permit system',
      d: 'One licensed operator, a few hundred people a year, booked many months ahead.' }
  ],
  when: 'The caving season runs roughly January to August. Closed in the autumn flood months.',
  stay: 'Four days and three nights. There is no shorter version.',
  move: 'From Phong Nha town, with the operator. Private access only.',
  eat: 'Cooked by the porter team in the cave, and better than camp food has any right to be.'
},

'QBI-hang-en': {
  intro: [
    'Hang En is the third largest cave in the world and it is the first night of the Son Doong trip, which means it is also the consolation prize: a separate two-day trip goes there and nowhere else, costs a fraction of the price, and gives you one of the great nights available anywhere.',
    'The main chamber is about a hundred and twenty metres high and a hundred and eighty wide, with a river running through it and a beach of sand inside. At the far end the passage opens as an enormous arch with jungle framed in it, and you camp on the sand looking out through that opening.',
    'The name means swallow cave, after the swifts that nest in it in tens of thousands and that the Bru Van Kieu people used to collect from the walls on bamboo ladders. Getting there is a ten-kilometre walk from the road through Ban Doong, a village of about forty people with no road access at all, and several river crossings.'
  ],
  see: [
    { n: 'The arch at the far end',
      d: 'An enormous opening with jungle framed in it, which is what you wake up facing.' },
    { n: 'Camping on the sand',
      d: 'Inside the chamber, by the river, with the cave’s own cool draught all night.' },
    { n: 'The swifts',
      d: 'Tens of thousands nesting in the roof, which is what the cave is named for.' },
    { n: 'Ban Doong',
      d: 'A village of about forty people on the walk in, with no road and no electricity grid.' },
    { n: 'The river crossings',
      d: 'Several, waist deep in the dry season, and part of why this is a guided trip only.' },
    { n: 'The walk out',
      d: 'Uphill through jungle, which is harder than the way in and takes most of the second morning.' }
  ],
  when: 'January to August. Closed in the autumn floods, when the cave fills.',
  stay: 'Two days and one night.',
  move: 'Guided only, from Phong Nha town, with a ten-kilometre walk in.',
  eat: 'Cooked by the guide team at the camp.'
},

'QBI-paradise-cave': {
  intro: [
    'Thien Duong, Paradise Cave, is thirty-one kilometres long, which makes it the longest dry cave in Asia, and the first kilometre of it has a wooden boardwalk and lighting. It was found by a local man in 2005, surveyed by the British Cave Research Association, and opened to visitors in 2010.',
    'The entrance is small and the chamber behind it is not: the roof goes up to about seventy-two metres and the passage runs seventy or eighty wide, with calcite formations on a scale that makes the lit section genuinely spectacular rather than merely large. The temperature inside is about twenty degrees, which after the walk up is the other pleasure.',
    'Beyond the boardwalk a guided trip goes a further six or seven kilometres into the unlit cave, wading and scrambling, which is a completely different proposition and much the better one. Getting to the entrance involves a kilometre and a half of path and then five hundred steps, or a buggy to the foot of the steps.'
  ],
  see: [
    { n: 'The main chamber',
      d: 'Seventy-two metres to the roof with formations to match. The lit kilometre is worth the steps.' },
    { n: 'The seven-kilometre trip',
      d: 'Guided, beyond the boardwalk, wading in the dark. A different cave entirely.' },
    { n: 'The entrance',
      d: 'Small and unpromising, which makes the first view of the chamber behind it better.' },
    { n: 'The temperature',
      d: 'About twenty degrees inside, against thirty-five outside in summer.' },
    { n: 'The boardwalk formations',
      d: 'Columns, curtains and terraces, lit without the coloured excess of most Vietnamese show caves.' },
    { n: 'Going at opening',
      d: 'Seven thirty. The coaches from Dong Hoi arrive from about ten.' }
  ],
  when: 'Any time of year; the cave is dry and open year round. Early morning for quiet.',
  stay: 'Two hours, or a full day for the long trip.',
  move: 'Twenty kilometres from Phong Nha town inside the national park. Motorbike or taxi.',
  eat: 'A canteen at the car park, and better in Phong Nha town.'
},

'QBI-phong-nha-cave': {
  intro: [
    'Phong Nha cave is the one the national park is named for and the one that was known long before the others: there are Cham inscriptions inside from the ninth and tenth centuries, and a French missionary described it in the 1890s. It is a river cave, and you enter it by boat.',
    'Wooden boats take ten people from the town pier, run half an hour down the Son river between karst and paddy, and then the engine goes off and the boatwomen row into the mouth of the cave. You go about a kilometre and a half in, through chambers with formations lit along the waterline, and then walk back out along a sand bank.',
    'It is the gentlest of the Phong Nha caves and the best introduction: no walking, no scrambling, and the boat approach up the river is as good as the cave. The Cham altars are near the entrance, and above the cave mouth, high in the cliff, is Tien Son cave, reached by three hundred and thirty steps.'
  ],
  see: [
    { n: 'The boat in',
      d: 'Half an hour down the Son river, then rowed into the cave mouth with the engine off.' },
    { n: 'The Cham inscriptions',
      d: 'Ninth and tenth century, near the entrance, which is why this cave was known long before the rest.' },
    { n: 'The walk out',
      d: 'Along a sand bank inside the cave, past the formations, back to the boat.' },
    { n: 'Tien Son cave',
      d: 'Three hundred and thirty steps up the cliff above the entrance, dry, and usually empty.' },
    { n: 'The river',
      d: 'Green, clear in the dry months, with buffalo and paddy on both banks.' },
    { n: 'Late afternoon',
      d: 'The last boats go about four, and the light on the river coming back is the best of the day.' }
  ],
  when: 'February to August. The cave closes when the river floods, usually October and November.',
  stay: 'Three hours.',
  move: 'Boats from the pier in Phong Nha town, booked at the ticket office by the number of people.',
  eat: 'In town afterwards. There is nothing at the cave.'
},

'QBI-dark-cave': {
  intro: [
    'Hang Toi, the Dark Cave, is the Phong Nha cave that has been turned into an activity, and whether that is a desecration or good fun depends on your temperament. You zipline four hundred metres across the river to the entrance, swim the last stretch, and then go into the cave with a head torch and no lighting at all.',
    'Inside, about three hundred metres in, the floor becomes a mud bath: knee-deep then waist-deep natural clay, dense enough that you float in it without trying. People lie in it, cover themselves in it, and then wade back out and swim in the river to get clean.',
    'The cave itself is a serious one, about five kilometres long with a river in it, and the section you see is only the start. It is loud, it is silly, and it is one of the more memorable afternoons in central Vietnam. Bring nothing you mind getting clay in, and leave anything electronic behind.'
  ],
  see: [
    { n: 'The mud bath',
      d: 'Natural clay three hundred metres in, dense enough to float in. The reason people come.' },
    { n: 'The zipline',
      d: 'Four hundred metres across the river to the cave mouth, then a swim to the entrance.' },
    { n: 'The darkness',
      d: 'No lighting at all beyond a head torch, which makes the scale of it harder to judge and better.' },
    { n: 'The kayaks',
      d: 'Included in the ticket, on the river outside, with a swimming area and a water slide.' },
    { n: 'The river swim out',
      d: 'The only way to get the clay off, and the best part of the exit.' },
    { n: 'What to bring',
      d: 'Nothing. Lockers at the entrance, old swimwear, and no electronics.' }
  ],
  when: 'April to August, when the water is warm. Closed in the flood season.',
  stay: 'Three hours.',
  move: 'Fifteen kilometres from Phong Nha town on the park road. Motorbike or taxi.',
  eat: 'A canteen on site, and better in town.'
},

'QBI-phong-nha-town': {
  intro: [
    'Phong Nha, properly Son Trach, was a poor farming village on the Son river until about 2010, and the growth since has been fast: it is now a strip of guesthouses, homestays, bars and tour offices serving the national park, and it has done rather well out of it without becoming unbearable.',
    'The setting carries it. The village sits in a bowl of karst with paddy running up to the rock on all sides, the river is clean enough to swim in, and the farmland immediately behind the main street is still farmland. Cycling out of the village in any direction puts you in it within five minutes.',
    'It is also the only base for the caves, which is the practical point: Paradise, Dark Cave, Phong Nha cave, Hang En and Son Doong all run from here, as do the Oxalis office and most of the smaller operators. The Ho Chi Minh Highway west of the village runs through eighty kilometres of national park with almost no traffic and is one of the best motorbike rides in the country.'
  ],
  see: [
    { n: 'The Bong Lai valley',
      d: 'Seven kilometres north, a loop of farm bars and swimming holes, and the standard afternoon here.' },
    { n: 'The Ho Chi Minh Highway west',
      d: 'Eighty kilometres through national park with almost no traffic. The best ride in central Vietnam.' },
    { n: 'The river',
      d: 'Clean, green and swimmable, with a bank the whole village uses at the end of the day.' },
    { n: 'Cycling the paddy',
      d: 'Five minutes out of the village in any direction puts you between karst and rice fields.' },
    { n: 'The cave operators',
      d: 'All based here. Oxalis for Son Doong and Hang En, several others for the day caves.' },
    { n: 'The Eight Ladies cave',
      d: 'On the highway west: a memorial to eight volunteers sealed in by a bomb in 1972.' }
  ],
  when: 'February to August. October and November flood, and the caves close.',
  stay: 'Three or four nights.',
  move: 'Forty-five minutes from Dong Hoi, which has an airport and is on the main north-south railway.',
  eat: 'Homestay kitchens, and the Bong Lai valley farms for goat and duck.'
},

'QBI-bong-lai': {
  intro: [
    'The Bong Lai valley is seven kilometres north of Phong Nha town, a flat farmed valley between limestone walls, and over the last decade a handful of farming families have opened bars and restaurants along a loop road through it. The result is one of the better accidental afternoons in Vietnam.',
    'The circuit is done on a motorbike or a bicycle and takes three or four hours with stops. The stops are a duck farm that serves its own ducks, a place with a rope swing into a river pool, another with hammocks over the water, a pub run by a farming family that also keeps buffalo, and a goat restaurant at the far end.',
    'Nothing is slick and nothing is trying to be. The valley is still farmed, the bars are extensions of the houses, and most of the people running them were growing rice ten years ago. It can be done as an organised tour and is much better done by just riding out there with a map and no schedule.'
  ],
  see: [
    { n: 'The Duck Stop',
      d: 'A duck farm that serves its own ducks and lets you feed the rest. The best-known stop on the loop.' },
    { n: 'The Pub with Cold Beer',
      d: 'A farmhouse at the end of a dirt track with a river pool below it and a rope swing.' },
    { n: 'The goat restaurant',
      d: 'At the far end of the loop, which is what Quang Binh province is known for eating.' },
    { n: 'The river pools',
      d: 'Several along the valley, clean and swimmable, with hammocks strung over them.' },
    { n: 'Riding it yourself',
      d: 'Three or four hours on a motorbike with no schedule, which beats any organised version.' },
    { n: 'The valley itself',
      d: 'Still farmed, with buffalo and paddy between the limestone walls.' }
  ],
  when: 'February to August. Avoid the flood months.',
  stay: 'An afternoon.',
  move: 'Seven kilometres north of Phong Nha town, then a loop of farm tracks. Motorbike or bicycle.',
  eat: 'Duck, goat and cold beer, in that order, at the farms themselves.'
},

'QBI-vinh-moc': {
  intro: [
    'Vinh Moc is a village on the coast just south of the old demilitarised zone, and between 1966 and 1972 its people dug themselves a tunnel system and lived in it. The village sat in a bombing corridor; the choice was to leave or go underground, and about six hundred people went underground.',
    'The tunnels run two kilometres on three levels, the deepest at twenty-three metres, with sleeping alcoves cut into the walls for each family, a well, a school, a meeting hall and a maternity room where seventeen children were born. Entrances open onto the beach so that supplies could come in by boat at night.',
    'Nobody in the tunnels was killed by bombing in six years, which is the fact the site is built around. It is a better and more sobering visit than the Cu Chi tunnels in the south, partly because the tunnels have not been widened for visitors and partly because this was a civilian village doing this to its own families rather than a military installation.'
  ],
  see: [
    { n: 'The family alcoves',
      d: 'Cut into the tunnel walls, about a metre and a half square, one per family, for six years.' },
    { n: 'The maternity room',
      d: 'Where seventeen children were born underground between 1966 and 1972.' },
    { n: 'The beach entrances',
      d: 'Opening onto the shore so supplies could come in by boat after dark.' },
    { n: 'The original dimensions',
      d: 'Not widened for visitors, unlike Cu Chi, which makes the experience considerably more honest.' },
    { n: 'The museum',
      d: 'Small, at the entrance, with photographs of the village and the people who dug it.' },
    { n: 'The DMZ sites nearby',
      d: 'The Ben Hai river and the 17th parallel bridge, Khe Sanh and the Hien Luong flag tower.' }
  ],
  when: 'Any time. February to August for the drive.',
  stay: 'Two hours.',
  move: 'Thirteen kilometres off Highway 1 near Ho Xa, between Dong Hoi and Hue. Car or motorbike.',
  eat: 'Nothing at the site. The coast road has small seafood places.'
},

'HAG-ha-giang-loop': {
  intro: [
    'The Ha Giang Loop is a circuit of about three hundred and fifty kilometres through the far north, from Ha Giang city up to Dong Van and Meo Vac and back, and it is the best road in Vietnam. The landscape is a karst plateau at a thousand to sixteen hundred metres, declared a UNESCO Global Geopark in 2010, with limestone towers in every direction and the Nho Que river in a gorge below.',
    'It takes three or four days on a motorbike, staying in homestays in Hmong, Tay and Dao villages. The population here is overwhelmingly ethnic minority: eighteen groups in the province, with Hmong the largest, and the markets rotate between towns on a weekly cycle.',
    'Foreign riders now need to be aware of the rules. A permit is required for the border zone, available in Ha Giang and usually arranged by the guesthouse, and police enforcement of licence requirements has tightened considerably; a great many visitors ride pillion with an easy-rider driver instead, which also means someone who knows the road. It is steep, often wet, and the drops are unfenced.'
  ],
  see: [
    { n: 'Ma Pi Leng Pass',
      d: 'The high point of the loop, with the Nho Que gorge eight hundred metres below. The reason to come.' },
    { n: 'The rotating markets',
      d: 'Dong Van on Sunday, Meo Vac on Sunday, Lung Phin on a six-day cycle. Hmong, Tay and Lo Lo.' },
    { n: 'Du Gia',
      d: 'A valley village on the eastern arm with a waterfall and the best homestays on the circuit.' },
    { n: 'Lung Cu flag tower',
      d: 'The northernmost point of Vietnam, with China on three sides from the top.' },
    { n: 'The homestays',
      d: 'Family houses in Hmong and Tay villages, with communal dinners and a great deal of rice wine.' },
    { n: 'The permit and the licence',
      d: 'A border-zone permit is required and licence checks are real. Arrange both before setting off.' }
  ],
  when: 'September to November for clear air and harvest, March to May for flowers. Winter is cold and foggy.',
  stay: 'Three or four days.',
  move: 'Six to seven hours from Hanoi to Ha Giang by sleeper bus, then the loop itself.',
  eat: 'Homestay dinners, thang co at the markets, and buckwheat cake in the autumn.'
},

'HAG-ma-pi-leng': {
  intro: [
    'Ma Pi Leng is the pass between Dong Van and Meo Vac, and the road along it is the single most dramatic stretch of tarmac in Vietnam. It runs along a cliff face at about fifteen hundred metres with the Nho Que river in a gorge roughly eight hundred metres below, and for most of the twenty kilometres there is nothing between the road edge and the drop.',
    'The road is called the Happiness Road, and it was built between 1959 and 1965 almost entirely by hand by about twelve hundred young volunteers from sixteen ethnic groups, who were lowered on ropes to cut the cliff section with hammers and chisels. Fourteen of them died. There is a memorial at the top and the name is not ironic.',
    'The viewpoint at the top has a cafe and a car park and is the standard stop. The better option is the path that drops from the road down towards the river, about forty minutes each way, or the boat trip through the Tu San canyon from Trang Huong, which puts you at the bottom of walls that go up seven hundred metres.'
  ],
  see: [
    { n: 'The cliff road',
      d: 'Twenty kilometres at fifteen hundred metres with an eight-hundred-metre drop and no barrier.' },
    { n: 'The Tu San canyon boat',
      d: 'From Trang Huong on the Nho Que, into a gorge with walls going up seven hundred metres.' },
    { n: 'The Happiness Road memorial',
      d: 'At the top of the pass, to the volunteers who cut this by hand between 1959 and 1965.' },
    { n: 'The sky path',
      d: 'A narrow walking track along the cliff below the road, which almost nobody takes.' },
    { n: 'The descent to the river',
      d: 'Forty minutes down from the road on a rough path, to the water at the bottom.' },
    { n: 'Early morning',
      d: 'Cloud sits in the gorge until about nine, with the towers above it.' }
  ],
  when: 'September to November for clear air. Avoid heavy rain, when the road sheds rock.',
  stay: 'Half a day with the boat.',
  move: 'Between Dong Van and Meo Vac on the QL4C. Motorbike or a hired car and driver.',
  eat: 'The cafe at the viewpoint, and proper food in either town.'
},

'HAG-dong-van': {
  intro: [
    'Dong Van is a small town on the karst plateau at about a thousand metres, twenty kilometres from the Chinese border, and it is the usual overnight stop on the Ha Giang Loop. The old quarter is a short street of two-storey houses in rammed earth and timber with tiled roofs, built by Hmong and Chinese traders in the early twentieth century.',
    'The market building in the middle dates from the 1920s and is stone-built with an open courtyard. On Sunday mornings it fills with Hmong, Tay, Lo Lo and Giay people from the surrounding villages, trading livestock, textiles, maize wine and a great deal of food, and it starts at about five and is over by ten.',
    'Above the town, a thirty-minute climb leads to a French colonial fort built in 1925 on a rock spur, with the whole plateau from the top. The Lo Lo village at Lo Lo Chai, near the border, is the other thing worth the ride: red-walled houses, a distinctive dress, and a population of a few hundred.'
  ],
  see: [
    { n: 'The Sunday market',
      d: 'From five in the morning: Hmong, Lo Lo, Tay and Giay, livestock, textiles and maize wine.' },
    { n: 'The old quarter',
      d: 'A short street of rammed-earth houses with tiled roofs, built by traders a century ago.' },
    { n: 'The French fort',
      d: 'Thirty minutes up a rock spur above the town, from 1925, with the plateau laid out below.' },
    { n: 'Lo Lo Chai',
      d: 'A Lo Lo village near the border with red earth walls, a few hundred people and a good cafe.' },
    { n: 'The Vuong family mansion',
      d: 'Twenty-four kilometres southwest at Sa Phin: a 1920s opium-trade palace in Chinese style.' },
    { n: 'The plateau itself',
      d: 'A UNESCO geopark of limestone towers and maize grown in the cracks between rocks.' }
  ],
  when: 'September to November. Saturday night so you are there for the market.',
  stay: 'One night.',
  move: 'Six hours from Ha Giang city on the loop road. Motorbike, or a car and driver.',
  eat: 'Thang co at the market, and five-coloured sticky rice. Guesthouse kitchens otherwise.'
},

'HAG-hoang-su-phi': {
  intro: [
    'Hoang Su Phi is a district in the west of Ha Giang province, away from the main loop, and it holds the best terraced rice in northern Vietnam. The terraces climb from valley floors to around a thousand metres on slopes steep enough that each one is only a few metres wide, cut by Dao, Nung and La Chi villages over generations.',
    'The scale is the thing. Around three thousand hectares of terracing are classed as a national heritage site, and from the ridge roads you see whole mountainsides contoured from base to summit with villages sitting in the middle of it. It is less photographed than Mu Cang Chai and at least as good.',
    'Timing is narrow. The terraces flood and reflect the sky in late May and early June, go green through the summer, and turn gold for perhaps two weeks in the second half of September. Outside those windows they are brown steps. The roads in are rough, there is almost no tourist infrastructure beyond homestays, and that is most of the appeal.'
  ],
  see: [
    { n: 'The gold harvest',
      d: 'Mid to late September, about two weeks, when three thousand hectares of terraces turn at once.' },
    { n: 'The flooded terraces',
      d: 'Late May and early June, when each step holds water and reflects the sky.' },
    { n: 'Thong Nguyen and Nam Hong',
      d: 'The two valleys with the densest terracing and most of the homestays.' },
    { n: 'Chieu Lau Thi',
      d: 'A peak at twenty-four hundred metres with a hard road up and cloud below it most mornings.' },
    { n: 'The Red Dao villages',
      d: 'With distinctive headdresses and a herbal bathing tradition the homestays will set up for you.' },
    { n: 'The absence of anyone',
      d: 'Far fewer visitors than Sapa or Mu Cang Chai over terracing that is arguably better.' }
  ],
  when: 'Mid to late September for gold, late May to early June for water.',
  stay: 'Two nights in a homestay.',
  move: 'Four hours west of Ha Giang city on rough roads. Motorbike or a car with a local driver.',
  eat: 'Homestay cooking, with chicken, bamboo and a herbal bath afterwards if you ask.'
},

'HAG-nho-que': {
  intro: [
    'The Nho Que rises in Yunnan and runs down through the Ha Giang karst in a gorge that at Tu San is the deepest in Southeast Asia: the walls go up about seven hundred metres from a river channel that narrows to a few dozen metres across. The water is a startling jade green, which is the limestone in it.',
    'You see it from above from the Ma Pi Leng road, which is how most people encounter it, and from below on a boat from the pier at Trang Huong. The boat trip takes about an hour and a half and goes up into the narrowest part of the canyon, where the sky is a strip and the walls lean in.',
    'The river also marks part of the Chinese border upstream and has a hydroelectric dam on it, which is why the level in the canyon section is now stable enough for boats year round. Kayaks can be hired at the pier for the same stretch, which is slower and better.'
  ],
  see: [
    { n: 'The Tu San canyon',
      d: 'Walls going up seven hundred metres from a channel a few dozen metres wide. The deepest in the region.' },
    { n: 'The boat from Trang Huong',
      d: 'Ninety minutes up into the narrows and back, running through the day.' },
    { n: 'Kayaking it',
      d: 'Hired at the same pier, slower, quieter and much the better way to be in the gorge.' },
    { n: 'The colour',
      d: 'Jade green from dissolved limestone, which is at its most intense in the dry months.' },
    { n: 'The view from above',
      d: 'From the Ma Pi Leng road, with the river a green thread eight hundred metres below.' },
    { n: 'The descent path',
      d: 'From the pass down to the water, forty minutes each way, rough, and almost always empty.' }
  ],
  when: 'September to April for the clearest water. Avoid heavy rain, when the river browns.',
  stay: 'Half a day.',
  move: 'The pier at Trang Huong, below the Ma Pi Leng pass, signed off the QL4C.',
  eat: 'Stalls at the pier. Proper meals in Meo Vac or Dong Van.'
},

'HAG-du-gia': {
  intro: [
    'Du Gia is a village in a valley on the eastern arm of the Ha Giang Loop, about forty kilometres of rough road from Meo Vac, and it is the stop that most riders name as their favourite. The valley is flat-floored with paddy in it, rings of karst around it, and a river with a waterfall and swimming pool ten minutes from the village.',
    'The reason it works is that there is nothing to see. It is a Tay and Hmong farming village with a dozen homestays, a few shops, buffalo on the road and almost no through traffic. People arrive planning one night and spend the second day in the river.',
    'The road in from Meo Vac is the other half of it: fifty kilometres of unsealed and partly washed-out track over a pass, through Hmong hamlets, with no fuel and no phone signal for long stretches. It is the hardest section of the loop and the one people talk about afterwards.'
  ],
  see: [
    { n: 'The waterfall',
      d: 'Ten minutes from the village, with a deep cold pool below it that everybody swims in.' },
    { n: 'The valley',
      d: 'Flat paddy ringed by karst, best walked or cycled in the early morning mist.' },
    { n: 'The homestays',
      d: 'A dozen family houses with communal dinners, and the best food on the loop.' },
    { n: 'The road from Meo Vac',
      d: 'Fifty kilometres of rough track over a pass. The hardest and best section of the circuit.' },
    { n: 'The Du Gia market',
      d: 'Every six days on the rotating cycle, small, Tay and Hmong, and entirely local.' },
    { n: 'Doing nothing',
      d: 'What the village is for. Most people stay two nights rather than one.' }
  ],
  when: 'September to November. The road in is dangerous in heavy rain.',
  stay: 'Two nights.',
  move: 'Fifty kilometres of rough road from Meo Vac, or four hours from Ha Giang city.',
  eat: 'Homestay dinners, which are communal and come with more rice wine than you want.'
},

'HAG-lung-cu': {
  intro: [
    'Lung Cu is the northernmost point of Vietnam, a hill at about fourteen hundred metres with a flag tower on it, twenty-four kilometres north of Dong Van and a few hundred metres from the Chinese border. The tower was rebuilt in its current form in 2010 and carries a flag of fifty-four square metres, one for each of the country’s ethnic groups.',
    'You climb two hundred and eighty-odd steps from the car park to the base, then a spiral stair inside the tower, and from the top the view is China on three sides: terraced hills, villages and the border running through the middle of it. On a clear autumn day it is one of the better views in the north.',
    'The villages immediately below are Lo Lo and Hmong, and Lo Lo Chai, at the foot of the hill, has rammed-earth houses, a distinctive red and black dress and a cafe run in a traditional house. The border market at nearby Pho Bang, a half-abandoned Chinese trading town, is the other thing to see while you are up here.'
  ],
  see: [
    { n: 'The flag tower',
      d: '280 steps then a spiral stair, with a 54-square-metre flag for the country’s 54 ethnic groups.' },
    { n: 'The view into China',
      d: 'On three sides from the top, with the border running through terraced hills below.' },
    { n: 'Lo Lo Chai',
      d: 'A Lo Lo village at the foot of the hill, with red earth walls and a cafe in an old house.' },
    { n: 'Pho Bang',
      d: 'A half-abandoned Chinese trading town nearby, with shuttered shophouses and very few people.' },
    { n: 'The ride up',
      d: 'Twenty-four kilometres from Dong Van through karst and maize terraces.' },
    { n: 'Autumn',
      d: 'September to November, when the air is clear enough to see properly from the top.' }
  ],
  when: 'September to November. Winter brings fog that removes the view entirely.',
  stay: 'Two hours.',
  move: 'Twenty-four kilometres north of Dong Van. Motorbike or car. A border permit is required.',
  eat: 'The cafe at Lo Lo Chai, and stalls at the car park.'
},

'HAG-meo-vac': {
  intro: [
    'Meo Vac is the town at the eastern end of the Ma Pi Leng pass, smaller and plainer than Dong Van, and it is where the loop turns south. It sits in a bowl of limestone at about a thousand metres with maize growing in every crack of rock around it, which is what the plateau farms because there is no soil for anything else.',
    'The Sunday market is the reason to time a stay here. It is bigger and less visited than Dong Van’s, running from about five in the morning, with a livestock section where buffalo and pigs change hands, textiles, and a food area where thang co, a Hmong stew of horse offal, is cooked in cauldrons and eaten with maize wine at six in the morning.',
    'The town itself has little else, which is the honest assessment. What it has is position: the pass to the west, the Nho Que boat pier below it, and the rough road east to Du Gia, which means most riders spend a night here whether they intended to or not.'
  ],
  see: [
    { n: 'The Sunday market',
      d: 'From five in the morning, bigger than Dong Van’s and far less visited. Livestock, textiles and food.' },
    { n: 'Thang co',
      d: 'A Hmong stew cooked in cauldrons at the market and eaten with maize wine at dawn.' },
    { n: 'The maize terraces',
      d: 'Grown in cracks between limestone, which is the only agriculture this plateau supports.' },
    { n: 'The Ma Pi Leng pass',
      d: 'Starting immediately west of town, which is the main reason anyone is here.' },
    { n: 'Mo Phang and the Nho Que pier',
      d: 'Below the town, for the Tu San canyon boat trip.' },
    { n: 'The road to Du Gia',
      d: 'Fifty kilometres of rough track south, and the hardest section of the loop.' }
  ],
  when: 'September to November. Saturday night for the Sunday market.',
  stay: 'One night.',
  move: 'An hour and a half from Dong Van over the Ma Pi Leng pass.',
  eat: 'The market at dawn, and guesthouse kitchens otherwise.'
},

'DNG-hoi-an': {
  intro: [
    'Hoi An was the main port of central Vietnam from the fifteenth to the eighteenth century, when it was called Faifo and traded with Japan, China, Portugal and the Dutch. Then the Thu Bon river silted up, the trade moved to Da Nang, and the town stopped developing, which is why it is still standing.',
    'The old town is about a thousand listed buildings in a few streets: Chinese assembly halls, merchant houses with Japanese and Chinese joinery, a covered bridge, family temples, and shophouses in yellow lime render with dark wooden shutters. UNESCO listed it in 1999 and the preservation has been strict.',
    'The flipside is that it is now one of the most visited places in the country and the old town is almost entirely shops, tailors, cafes and lanterns. It is still worth it, and the way to handle it is to be out at six in the morning when the market is working and the streets are empty, and to spend the middle of the day somewhere else.'
  ],
  see: [
    { n: 'Six in the morning',
      d: 'The riverside market working, the streets empty, and the light on the render. The best hour by far.' },
    { n: 'Tan Ky house',
      d: 'A merchant house from the 1700s, still owned by the same family in the seventh generation.' },
    { n: 'The Japanese Covered Bridge',
      d: 'From the early 1600s, with a small temple built into the middle of it.' },
    { n: 'The assembly halls',
      d: 'Fujian, Cantonese and Chaozhou, built by Chinese merchant communities, each with its own deity.' },
    { n: 'The full moon lantern night',
      d: 'On the fourteenth of each lunar month: electric lights off, silk lanterns and candles on the river.' },
    { n: 'Cao lau',
      d: 'Thick noodles with pork and greens, made only here with water from one particular well.' }
  ],
  when: 'February to May. October and November flood, sometimes to a metre in the streets.',
  stay: 'Three nights.',
  move: 'Forty-five minutes from Da Nang airport. Bicycle for everything, which the town is built for.',
  eat: 'Cao lau, white rose dumplings, banh mi at Phuong or Madam Khanh, and com ga.'
},

'DNG-my-son': {
  intro: [
    'My Son is a valley of Hindu temples about forty kilometres southwest of Hoi An, built between the fourth and fourteenth centuries by the Cham, who ran a maritime kingdom down this coast for over a thousand years. It was their religious centre, dedicated principally to Shiva, and the kings were cremated here.',
    'The brickwork is the technical mystery. The Cham laid their bricks with almost no visible mortar and then carved the decoration into the finished wall rather than into individual bricks, and nobody has satisfactorily reproduced the bonding method. Some of what you see has been restored with modern mortar, which is immediately obvious and makes the point.',
    'There were around seventy buildings; about twenty survive in any form. The site was bombed in a week in August 1969, when American aircraft targeted it because Viet Cong units were using the valley, and the largest temple, A1, was destroyed. The craters are still visible between the groups.'
  ],
  see: [
    { n: 'Group B, C and D',
      d: 'The best-preserved cluster, with the main Shiva sanctuary and a gallery of recovered sculpture.' },
    { n: 'The brickwork',
      d: 'Laid with almost no mortar and carved after construction. The method remains unexplained.' },
    { n: 'The bomb craters',
      d: 'Between the groups, from the August 1969 strikes that destroyed the largest temple.' },
    { n: 'The lingam and yoni',
      d: 'In several sanctuaries, with the drainage channels that carried away ritual water.' },
    { n: 'First thing in the morning',
      d: 'Gates open at six. The coaches from Hoi An arrive at about eight thirty.' },
    { n: 'The Cham dance',
      d: 'Performed at the site several times a day, which is brief and better than it sounds.' }
  ],
  when: 'February to August. Go at opening to avoid both the heat and the coaches.',
  stay: 'Three hours.',
  move: 'Forty kilometres southwest of Hoi An. Private car, motorbike, or an early tour.',
  eat: 'A canteen at the entrance. Better to eat back in Hoi An.'
},

'DNG-hai-van': {
  intro: [
    'The Hai Van Pass crosses a spur of the Annamite range where it runs into the sea between Da Nang and Hue, topping out at about five hundred metres after twenty-one kilometres of switchbacks. The name means sea cloud pass, and the cloud is the point: the ridge is a genuine climatic boundary.',
    'North of it is the Hue side, wetter and several degrees cooler, with the northeast monsoon piling cloud against the mountains from October to February. South is Da Nang, drier and warmer. You can often ride up in rain and come down the other side into sun, which is not a figure of speech here.',
    'At the top there are the ruins of a French blockhouse and a Nguyen-dynasty gate called Hai Van Quan, built in 1826 and restored in 2024, plus a cluster of cafes. A tunnel opened in 2005 and took almost all the traffic off the pass, which means the road is now quiet and is one of the best rides in the country.'
  ],
  see: [
    { n: 'The ride itself',
      d: 'Twenty-one kilometres of switchbacks with the coast below, now almost empty since the tunnel opened.' },
    { n: 'Hai Van Quan',
      d: 'The Nguyen-dynasty gate of 1826 at the summit, restored in 2024, with the old French bunkers beside it.' },
    { n: 'The weather boundary',
      d: 'Rain on one side and sun on the other, frequently, which is why the pass is named for cloud.' },
    { n: 'The view south',
      d: 'Da Nang bay, Son Tra peninsula and the city, from the descent on the southern side.' },
    { n: 'Lang Co',
      d: 'The lagoon and beach immediately north of the pass, visible from the top.' },
    { n: 'The train alternative',
      d: 'The railway runs along the coast below the road and is one of the great rail stretches in Asia.' }
  ],
  when: 'February to August. The northern side is often in cloud from October to February.',
  stay: 'Half a day as part of the Da Nang to Hue run.',
  move: 'Motorbike or car over the pass. The tunnel is faster and misses the entire point.',
  eat: 'Cafes at the summit, and seafood at Lang Co on the northern side.'
},

'DNG-da-nang': {
  intro: [
    'Da Nang is Vietnam’s fourth city, about a million and a quarter people on a bay between the Marble Mountains and the Son Tra peninsula, and it has reinvented itself faster than anywhere else in the country. Twenty years ago it was a provincial port; it is now the place Vietnamese people move to, with an airport, beaches and a government reputation for competence.',
    'The waterfront is the result: a river with six bridges across it, one of them shaped like a dragon that breathes fire at nine on Saturday and Sunday evenings, and thirty kilometres of beach along My Khe and Non Nuoc. The American forces landed here in March 1965 and the beach was called China Beach then.',
    'The reason to stay rather than pass through is position and food. Hoi An is forty-five minutes south, Hue two and a half hours north over the Hai Van pass, My Son and the Marble Mountains within half an hour, and the city itself does mi quang and banh xeo better than anywhere.'
  ],
  see: [
    { n: 'The Museum of Cham Sculpture',
      d: 'The best collection of Cham art anywhere, in a 1915 building. Two hours and the city’s best thing.' },
    { n: 'My Khe beach',
      d: 'Long, wide and clean, with a swimming season from about March to September.' },
    { n: 'The Dragon Bridge',
      d: 'Breathing fire and water at nine on Saturday and Sunday evenings, which is as silly as it sounds.' },
    { n: 'Son Tra peninsula',
      d: 'The forested headland north of the city, with a huge Buddha, langurs and a coast road.' },
    { n: 'Mi quang',
      d: 'Flat yellow noodles with pork, shrimp, peanuts and a little broth. The regional dish.' },
    { n: 'The Marble Mountains',
      d: 'Twenty minutes south: five limestone hills with caves, pagodas and a view over the coast.' }
  ],
  when: 'February to August. September to November brings typhoons and heavy rain.',
  stay: 'Two or three nights.',
  move: 'An international airport in the city, and the main north-south railway. Grab for everything local.',
  eat: 'Mi quang, banh xeo with rice paper and herbs, and seafood on the Son Tra road.'
},

'DNG-japanese-bridge': {
  intro: [
    'The Japanese Covered Bridge, Chua Cau, crosses a narrow creek at the western end of Hoi An’s old town and is the single image the town is known for. It was built around 1590 by the Japanese merchant community, who had their quarter on one bank, to reach the Chinese quarter on the other.',
    'It carries a small temple in the middle of it, dedicated to Tran Vo Bac De, a Taoist weather deity, which is unusual: temples on bridges are rare anywhere. A pair of monkeys guards one end and a pair of dogs the other, and the usual explanation is that the emperors of China and Japan were born in those years, though nobody is certain.',
    'The bridge was restored between 2022 and 2024, an exercise that generated a furious public argument when the fresh render and bright paint were unveiled, with a widespread view that it looked new and wrong. The paint has since weathered down, and the structure underneath is sound for the first time in decades.'
  ],
  see: [
    { n: 'The temple in the middle',
      d: 'To a Taoist weather deity, which makes this one of very few bridges anywhere carrying a shrine.' },
    { n: 'The monkeys and dogs',
      d: 'Guarding either end, usually explained by the birth years of two emperors.' },
    { n: 'Early morning',
      d: 'Before seven, when it is empty. From nine there is a queue to photograph it.' },
    { n: 'The 2024 restoration',
      d: 'Structurally necessary, aesthetically controversial, and now weathering back down.' },
    { n: 'The creek',
      d: 'Narrow, with shophouses leaning over it on both sides, and best seen from the lane alongside.' },
    { n: 'The 20,000 dong note',
      d: 'Which carries this bridge, and is worth comparing with what is in front of you.' }
  ],
  when: 'Any time. Before seven in the morning or after nine at night.',
  stay: 'Twenty minutes.',
  move: 'The western end of Hoi An old town. Walk.',
  eat: 'Cao lau at Thanh on the far side of the creek.'
},

'DNG-marble-mountains': {
  intro: [
    'Ngu Hanh Son, the Marble Mountains, are five limestone and marble hills standing out of flat sandy ground between Da Nang and Hoi An, named for the five elements. Thuy Son, the water mountain, is the largest and the only one developed for visitors.',
    'It is riddled with caves, several of which hold pagodas and shrines, and the best is Huyen Khong: a vast chamber with a hole in the roof that drops a shaft of light onto a Buddha, with Cham-era and Nguyen-era statues round the walls. Vietnamese forces used the caves as a field hospital during the war, within sight of the American airbase on the beach.',
    'You climb one hundred and fifty-six steps or take a lift, and then the route runs between caves, pagodas and two viewpoints over the coast. The villages at the foot have been carving marble for four hundred years; the stone now comes from elsewhere because the mountains are protected, and the workshops are worth walking through.'
  ],
  see: [
    { n: 'Huyen Khong cave',
      d: 'A vast chamber with a light shaft from a hole in the roof onto a Buddha. The best thing here.' },
    { n: 'The viewpoints',
      d: 'Two on Thuy Son, over the coast to Da Nang one way and Hoi An the other.' },
    { n: 'Tam Thai pagoda',
      d: 'On the summit plateau, from 1825, rebuilt, with the original royal gateway.' },
    { n: 'The field hospital',
      d: 'In the caves, used during the war within sight of the American airbase below.' },
    { n: 'The marble workshops',
      d: 'In the villages at the foot, carving for four centuries, now using imported stone.' },
    { n: 'Am Phu cave',
      d: 'The hell cave on the other side, with a sculpted descent and judgment scenes. Separate ticket.' }
  ],
  when: 'Any time. Early morning, since the climb is unshaded and brutal by eleven.',
  stay: 'Two hours.',
  move: 'Twenty minutes south of Da Nang on the coast road, or twenty-five north of Hoi An.',
  eat: 'Stalls at the foot, and seafood on the Non Nuoc beach road nearby.'
},

'DNG-cham-museum': {
  intro: [
    'The Museum of Cham Sculpture in Da Nang holds the best collection of Cham art in the world, in a building put up in 1915 by the Ecole Francaise d’Extreme-Orient specifically for it, with an extension in 1936 and a sympathetic one in 2002.',
    'The Cham ran a Hindu then partly Islamic maritime kingdom down this coast from roughly the second to the seventeenth century, and their sculpture is in sandstone: lingams, Shivas, Ganeshas, apsaras, garudas and makaras, with a physical style that is quite distinct from Khmer or Javanese work. The galleries are organised by the site each group came from, which lets you see the regional styles develop.',
    'The two outstanding objects are the Tra Kieu altar pedestal, a square base carved with dancers and musicians around all four sides, and the Dong Duong Buddhist material from the ninth century, which is unlike anything else in the collection. Labelling is in three languages, the rooms are naturally lit, and two hours here makes My Son make sense.'
  ],
  see: [
    { n: 'The Tra Kieu pedestal',
      d: 'An altar base carved with dancers and musicians on all four sides. The best object in the museum.' },
    { n: 'The Dong Duong gallery',
      d: 'Ninth-century Buddhist material from a monastery site, stylistically unlike the rest of Cham art.' },
    { n: 'The My Son room',
      d: 'Sculpture recovered from the temples, which is the context the site itself no longer has.' },
    { n: 'The 1915 building',
      d: 'Purpose-built, naturally lit, with a Cham-influenced roofline. Part of the pleasure of the visit.' },
    { n: 'The lingam-yoni sets',
      d: 'With their drainage channels, which explains how the My Son sanctuaries actually functioned.' },
    { n: 'Going before My Son',
      d: 'The museum holds what the temples lost. Doing it first makes the valley legible.' }
  ],
  when: 'Any time. Open daily. An indoor option for rain or heat.',
  stay: 'Two hours.',
  move: 'On the riverfront at the western end of the Dragon Bridge in central Da Nang.',
  eat: 'Mi quang in the lanes behind the museum.'
},

'DNG-an-bang': {
  intro: [
    'An Bang is the beach four kilometres east of Hoi An, and it became the main one when erosion took most of Cua Dai, the beach that used to be. The sand here is wide, the water is clean, and there is a strip of beach restaurants with loungers that come free with lunch.',
    'The village behind it has become the place to stay for people who want Hoi An without being in it: homestays and small hotels among paddy fields, bicycles to town in twenty minutes along a lane, and a handful of good restaurants that are better than most things in the old town.',
    'Erosion is the live issue. The coast here is losing ground fast, and there are concrete and sandbag defences along stretches of it; what is a wide beach one year can be a sea wall the next. The swimming season runs roughly March to September; from October the northeast monsoon makes it rough and the restaurants board up.'
  ],
  see: [
    { n: 'The beach restaurants',
      d: 'A strip of them with loungers thrown in, and fish grilled in front of you.' },
    { n: 'Staying in the village',
      d: 'Homestays among paddy, twenty minutes by bicycle from the old town, and much quieter.' },
    { n: 'Sunrise',
      d: 'East-facing, with the fishing boats and the round basket coracles going out.' },
    { n: 'The basket boats',
      d: 'Circular woven coracles, a local design, used in the surf to reach the bigger boats.' },
    { n: 'Cycling the lanes',
      d: 'Between the beach and town through rice fields and vegetable gardens.' },
    { n: 'The erosion defences',
      d: 'Visible along stretches of the shore. The beach changes shape year to year.' }
  ],
  when: 'March to September for swimming. October to February is rough and much of it closes.',
  stay: 'Two or three nights, or an afternoon from Hoi An.',
  move: 'Four kilometres east of Hoi An. Bicycle in twenty minutes, or a short Grab ride.',
  eat: 'Grilled fish at the beach, and the restaurants in the village behind, which are very good.'
},

'DNG-ba-na-hills': {
  intro: [
    'Ba Na is a mountain resort at fourteen hundred metres west of Da Nang, built by the French in 1919 as a hill station because the temperature up here runs eight or ten degrees below the coast. It was abandoned, and the Sun Group rebuilt it from 2007 as a theme park.',
    'What is there now is a French village in pastiche, a Gothic church, a funicular, an indoor amusement arcade, gardens and a great deal of statuary, all at the top of one of the longest and highest cable car systems in the world, which climbs about thirteen hundred metres in twenty minutes over jungle.',
    'The famous thing is the Golden Bridge, opened in 2018: a hundred and fifty metres of curved walkway apparently held up by two enormous stone hands, which went round the world as a photograph. It is genuinely striking and it is also very crowded, and the only way to see it with space is to be on the first cable car at about seven thirty.'
  ],
  see: [
    { n: 'The Golden Bridge',
      d: '150 metres of walkway held in two giant stone hands, with cloud below it on a good morning.' },
    { n: 'The cable car',
      d: 'Thirteen hundred metres of ascent in twenty minutes over jungle. Among the longest anywhere.' },
    { n: 'The temperature',
      d: 'Eight to ten degrees cooler than Da Nang, which is why the French came up here in 1919.' },
    { n: 'The first car up',
      d: 'About seven thirty. The difference between photographing the bridge and queueing on it.' },
    { n: 'The gardens',
      d: 'Formal, well kept, and the quietest part of the complex once the crowds arrive.' },
    { n: 'What it is',
      d: 'A theme park, not a historic hill station. Worth knowing before you buy the ticket.' }
  ],
  when: 'February to August. Cloud sits on the summit much of the autumn and winter.',
  stay: 'Half a day, starting at opening.',
  move: 'Forty minutes west of Da Nang to the cable car station. Grab, taxi or an organised trip.',
  eat: 'Food courts at the top, which are adequate and overpriced.'
},

'DNG-cu-lao-cham': {
  intro: [
    'Cu Lao Cham is a group of eight islands about fifteen kilometres off Hoi An, a UNESCO biosphere reserve since 2009, with around three thousand people living on the largest one. Speedboats take twenty-five minutes from Cua Dai and the day trip is the standard excursion from Hoi An.',
    'The islands were a Cham trading stop and later a source of swift nests, which were collected from the sea cliffs for the Nguyen court and are still harvested under licence. There is a small museum on the main island covering that history and the archaeology, which has turned up Islamic and Chinese ceramics confirming the trade routes.',
    'The attraction now is water: coral in reasonable condition, snorkelling and diving, and a few beaches. The island banned single-use plastic bags in 2009, which is enforced at the pier, and the park closes to visitors from about October to February when the sea is too rough for the crossing.'
  ],
  see: [
    { n: 'The snorkelling',
      d: 'Coral in reasonable condition off Bai Chong and Bai Xep, included in every day trip.' },
    { n: 'Bai Huong',
      d: 'A fishing village on the far side of the main island, with homestays and almost no day visitors.' },
    { n: 'The swift nest cliffs',
      d: 'Harvested under licence for the court for centuries, and still worked today.' },
    { n: 'The island museum',
      d: 'Small, on the Cham trade, with Islamic and Chinese ceramics found in the waters here.' },
    { n: 'Hai Tang pagoda',
      d: 'From 1758, rebuilt after a storm, with the original stone gate and well.' },
    { n: 'Staying overnight',
      d: 'Homestays at Bai Huong, which means the island after the speedboats have gone.' }
  ],
  when: 'March to September. The crossing closes from about October to February.',
  stay: 'A day trip, or one night at a homestay.',
  move: 'Speedboat from Cua Dai pier at Hoi An, twenty-five minutes, with a conservation fee.',
  eat: 'Seafood at the village restaurants, included in most day trips.'
},

'DNG-my-khe': {
  intro: [
    'My Khe runs for several kilometres along the east side of Da Nang, a wide flat beach of pale sand with the city immediately behind it, and it is where the American forces landed in March 1965. They called this stretch China Beach and it became a rest and recreation area.',
    'Today it is a city beach in the proper sense: locals swim at five thirty in the morning and again at five in the evening, there are showers and lifeguards, and the strip behind it has gone from nothing to a line of hotels in fifteen years. The sand is cleaned daily and the water is better than you would expect next to a city of a million.',
    'The swimming season runs from about March to September; from October the northeast monsoon brings surf and rip currents and the flags go up. Son Tra peninsula closes the bay to the north, Non Nuoc beach continues south towards the Marble Mountains, and the whole coast from here to Hoi An is now more or less continuous development.'
  ],
  see: [
    { n: 'Five thirty in the morning',
      d: 'When the city swims, in numbers, before work. The best time to be on this beach.' },
    { n: 'The sand',
      d: 'Wide, pale and cleaned daily, with showers and lifeguards along the main stretch.' },
    { n: 'Son Tra',
      d: 'The forested peninsula closing the bay to the north, with a coast road and a huge Buddha.' },
    { n: 'The seafood strip',
      d: 'Behind the southern end, where the city eats at night, with tanks on the pavement.' },
    { n: 'The 1965 landing',
      d: 'This is the beach, which the Americans called China Beach. There is little to mark it.' },
    { n: 'Surf season',
      d: 'October to February brings waves and rip currents, and a small local surf scene with it.' }
  ],
  when: 'March to September for swimming. October to February for surf and empty sand.',
  stay: 'A morning or an evening.',
  move: 'East side of Da Nang across the Dragon Bridge. Ten minutes from the centre.',
  eat: 'The seafood places behind the southern end, chosen from tanks.'
},

'DNG-son-tra': {
  intro: [
    'Son Tra is the forested peninsula that closes Da Nang bay to the north, about sixty square kilometres of hill rising to seven hundred metres, protected as a nature reserve. The Americans called it Monkey Mountain and had a radar installation on the summit, parts of which are still there and still military.',
    'The forest holds around a thousand red-shanked douc langurs, a primate with grey body, maroon legs, white forearms and an orange face, which is one of the more improbable-looking animals in Asia. They are reasonably easy to see on the upper road early in the morning, feeding in the canopy.',
    'The coast road runs round the peninsula with viewpoints over the bay and the open sea, and Linh Ung pagoda on the western slope has a sixty-seven-metre standing Lady Buddha facing the city, which is visible from everywhere in Da Nang. The eastern side has small beaches, a thousand-year-old banyan, and almost no traffic.'
  ],
  see: [
    { n: 'The red-shanked douc langurs',
      d: 'Around a thousand of them, grey and maroon with orange faces, best on the upper road at dawn.' },
    { n: 'Linh Ung pagoda',
      d: 'With a 67-metre standing Lady Buddha facing the city, visible from across Da Nang.' },
    { n: 'The coast road',
      d: 'Round the peninsula with viewpoints over the bay and the open sea, and very little traffic.' },
    { n: 'Ban Co peak',
      d: 'Near the summit, with a chess-playing immortal statue and the whole coast below.' },
    { n: 'The thousand-year banyan',
      d: 'On the eastern side, enormous, with a boardwalk round it.' },
    { n: 'Bai But and Bai Rang',
      d: 'Small beaches on the southern and eastern shores, mostly empty.' }
  ],
  when: 'February to August. Dawn for the langurs. Some upper roads close in bad weather.',
  stay: 'Half a day.',
  move: 'Ten minutes north of My Khe beach. Motorbike or car; the roads are steep in places.',
  eat: 'Seafood places on the lower coast road at the southern end.'
},

'DNG-hoi-an-tailors': {
  intro: [
    'Hoi An has several hundred tailoring shops in a town of about a hundred and twenty thousand, and the trade grew out of the silk and cloth that came through the port for four centuries. What it offers now is a made-to-measure suit, dress, coat or shirt in twenty-four to forty-eight hours at a fraction of European prices.',
    'The quality varies enormously and the price tells you most of what you need to know. The cheap end is a garment cut fast from thin fabric, finished by machine, that will not survive many washes; the good shops have their own cutters, let you choose from real swatches, and insist on two fittings. Anybody promising a suit in four hours is not doing the second fitting.',
    'The practical advice is consistent: allow three days, not one; bring a photograph of what you want or a garment to copy; ask what the fabric actually is and feel it rather than trusting the label; agree the price in writing before any cutting; and expect to go back twice. Done properly it is one of the best-value things in Vietnam.'
  ],
  see: [
    { n: 'Allowing three days',
      d: 'Two fittings is the minimum for anything structured. A one-day suit is a one-day suit.' },
    { n: 'The fabric question',
      d: 'Ask what it is, feel it, and be sceptical of cashmere and silk claims at the low end.' },
    { n: 'Bringing a reference',
      d: 'A photograph or a garment to copy gets you far closer than a conversation does.' },
    { n: 'The silk villages',
      d: 'Hoi An Silk Village on the edge of town, where mulberry, worms and weaving are all demonstrated.' },
    { n: 'The shoemakers',
      d: 'Alongside the tailors, doing made-to-measure leather in two or three days.' },
    { n: 'Writing the price down',
      d: 'Before any cutting happens, including alterations. This prevents most of the problems.' }
  ],
  when: 'Any time, but arrive at the start of your stay rather than the end.',
  stay: 'Three days of a longer visit.',
  move: 'Shops throughout the old town and along Nguyen Thi Minh Khai. All walkable.',
  eat: 'White rose dumplings while you wait for a fitting.'
},

'DNG-lang-co': {
  intro: [
    'Lang Co is a ten-kilometre beach immediately north of the Hai Van pass, with a lagoon behind it and the Annamite mountains behind that, and it has been called one of the most beautiful bays in the world by an organisation that says this about a lot of bays. It is nonetheless very good.',
    'The geography is the appeal: a sand spit with the South China Sea on one side and the Lap An lagoon on the other, so that the road runs with water on both sides and mountains at the end. The lagoon is farmed for oysters, and at low tide the racks and the people working them are visible across the whole of it.',
    'It is halfway between Da Nang and Hue, which makes it the natural lunch and swim stop on that run. There are a few resorts, a fishing village and not much else; the swimming season is March to September, and from October the northern side of the pass gets the full northeast monsoon.'
  ],
  see: [
    { n: 'The Lap An lagoon',
      d: 'Oyster racks across the whole of it, with the mountains behind, best at low tide in late afternoon.' },
    { n: 'The beach',
      d: 'Ten kilometres of sand on the seaward side of the spit, with very little built on most of it.' },
    { n: 'The view from the pass',
      d: 'Looking down on the whole bay from the top of Hai Van, which is the best angle on it.' },
    { n: 'The oysters',
      d: 'Farmed in the lagoon and sold at the roadside stalls along it, cooked on the spot.' },
    { n: 'Chan May bay',
      d: 'Just south, with a quieter beach and the cruise terminal.' },
    { n: 'Bach Ma National Park',
      d: 'Twenty-five kilometres inland, with a cloud forest and the ruins of a French hill station.' }
  ],
  when: 'March to September. October to February is wet and rough on this side of the pass.',
  stay: 'A night, or a lunch stop between Da Nang and Hue.',
  move: 'Immediately north of the Hai Van pass on the Da Nang to Hue road. Also a railway station.',
  eat: 'Oysters and seafood at the lagoon stalls, which is the thing to do here.'
},

'DNG-tra-que': {
  intro: [
    'Tra Que is a vegetable village between Hoi An and the beach, on a sandy spit between the Thu Bon river and a lagoon, and it has been growing herbs for the town for about three hundred years. The particular thing is the fertiliser: they use algae dredged from the lagoon, which gives the herbs a flavour that Hoi An cooks insist is different.',
    'It is a working village of a few hundred people and around forty hectares of beds, growing mint, basil, coriander, perilla, water spinach and lettuce in raised plots watered by hand from wells with two cans on a shoulder pole. The beds are laid out in a grid with paths between them and it is genuinely attractive at six in the morning.',
    'Visitors are part of the economy now. Several families run short sessions where you turn the soil, plant, and water with the pole and cans, followed by a cooking class with what you picked; tam huu, a local dish of shrimp, pork and herbs wrapped and tied with a chive, is usually on the menu. Cycling out from Hoi An takes fifteen minutes.'
  ],
  see: [
    { n: 'The beds at dawn',
      d: 'Forty hectares of raised plots being watered by hand at six in the morning.' },
    { n: 'The algae fertiliser',
      d: 'Dredged from the lagoon and spread on the beds, which is what the village credits for the flavour.' },
    { n: 'The watering pole',
      d: 'Two cans on a shoulder pole, which is still how the whole village irrigates. Harder than it looks.' },
    { n: 'A cooking class',
      d: 'Run by several families, picking in the beds first, with tam huu and banh xeo on the menu.' },
    { n: 'Tam huu',
      d: 'Shrimp, pork and herbs wrapped and tied with a chive stem, which is a Tra Que dish.' },
    { n: 'Cycling out',
      d: 'Fifteen minutes from Hoi An on a flat lane, which is the right way to arrive.' }
  ],
  when: 'Any time. Early morning or late afternoon.',
  stay: 'Half a day with a class.',
  move: 'Three kilometres northeast of Hoi An towards the beach. Bicycle.',
  eat: 'In the village, with the family running the class.'
},

'DNG-thanh-ha': {
  intro: [
    'Thanh Ha is a pottery village three kilometres west of Hoi An on the Thu Bon river, and it has been making unglazed earthenware since the sixteenth century, when potters from Thanh Hoa in the north settled here. It supplied the bricks and roof tiles for much of the old town.',
    'The clay comes from the riverbank, the wheels are still kick-wheels turned by a second person sitting opposite, and the firing is in wood-fired brick kilns. The output is cooking pots, water jars, incense burners, roof tiles and now a great many small souvenirs, and the village makes no secret of which pays the bills.',
    'Several workshops will let you sit at a wheel for a few minutes, which is harder than it looks when someone else is controlling the speed. At the far end is the Thanh Ha Terracotta Park, a private museum with a collection of world monuments reproduced in terracotta, which is eccentric and rather good.'
  ],
  see: [
    { n: 'The kick-wheels',
      d: 'Turned by a second person sitting opposite the potter, which is how the village has always worked.' },
    { n: 'The wood-fired kilns',
      d: 'Brick, still in use, with stacks of unfired ware drying in the yards around them.' },
    { n: 'Trying the wheel',
      d: 'A few minutes at any workshop for a small fee, and considerably harder than it appears.' },
    { n: 'Thanh Ha Terracotta Park',
      d: 'A private museum with world monuments reproduced in terracotta. Odd and worth the ticket.' },
    { n: 'The roof tiles',
      d: 'Still made here, and still what the old town is reroofed with.' },
    { n: 'Arriving by boat',
      d: 'Boats run up the river from Hoi An, which beats the road.' }
  ],
  when: 'Any time. Weekdays to see the workshops working.',
  stay: 'Two hours.',
  move: 'Three kilometres west of Hoi An. Bicycle, or a boat up the Thu Bon river.',
  eat: 'Small places in the village. Better back in town.'
},

'MEK-cai-rang': {
  intro: [
    'Cai Rang is the largest floating market in the Mekong delta, on a branch of the Hau river about six kilometres from Can Tho, and it is a wholesale market: boats selling to other boats, fruit and vegetables by the sackful, with retail almost incidental.',
    'It works from about five in the morning and is largely over by eight. Each boat hangs a sample of what it is selling from a pole at the bow, which is how you read the market from a distance, and the transactions happen gunwale to gunwale with sacks passed across. Smaller sampans move between them selling coffee, noodle soup and banh mi to the traders.',
    'The market has shrunk. Bridges, roads and refrigerated trucks have taken most of the delta’s freight off the water over the last twenty years, and there are noticeably fewer boats than there were a decade ago. It is still the real thing at six in the morning, and the tourist boats that arrive at eight see something much thinner.'
  ],
  see: [
    { n: 'Six in the morning',
      d: 'The market at full strength. By eight it is winding down and the tourist boats outnumber the traders.' },
    { n: 'The sample poles',
      d: 'A pineapple or a cabbage hung at the bow to advertise what the boat is carrying.' },
    { n: 'Breakfast on the water',
      d: 'Noodle soup and coffee from a sampan that pulls alongside yours. The thing to do here.' },
    { n: 'The wholesale trade',
      d: 'Sacks passed boat to boat, which is what distinguishes this from a market staged for visitors.' },
    { n: 'Phong Dien',
      d: 'A smaller market twenty kilometres further out, almost entirely local, and worth the extra hour.' },
    { n: 'The canal villages',
      d: 'The small channels on the way back, with houses on stilts and gardens behind them.' }
  ],
  when: 'Any time of year. Leave Can Tho at five to be on the water by five thirty.',
  stay: 'Four hours including the canals.',
  move: 'Boats from Ninh Kieu pier in Can Tho, booked the night before. Private is better than shared.',
  eat: 'From the sampans on the water, and hu tieu in Can Tho afterwards.'
},

'MEK-can-tho': {
  intro: [
    'Can Tho is the largest city in the Mekong delta, about a million and a half people, and it is the base for everything in the region. It sits on the Hau river, the southern branch of the Mekong, and the Can Tho bridge that opened in 2010 finally connected it properly to the rest of the country.',
    'The Ninh Kieu waterfront is where the city gathers in the evening, with a promenade, a pedestrian bridge lit in changing colours, and a night market behind it. From the same pier the boats leave at five in the morning for Cai Rang, which is the main reason most visitors are here.',
    'The city also has the best food in the delta and a serious rice and fruit economy behind it. Binh Thuy ancient house, built in 1870 in a French-Vietnamese hybrid style and used as a location in the film The Lover, is the one building worth going to see; the Khmer pagoda at Munirangsyaram is the other.'
  ],
  see: [
    { n: 'Cai Rang floating market',
      d: 'Boats leave Ninh Kieu at five. The reason most people come to Can Tho.' },
    { n: 'Ninh Kieu waterfront',
      d: 'The promenade and night market, which is where the whole city is after seven.' },
    { n: 'Binh Thuy ancient house',
      d: 'From 1870, French-Vietnamese hybrid, still owned by the same family and open to visitors.' },
    { n: 'Munirangsyaram pagoda',
      d: 'A Khmer Theravada temple in the city centre, which is a reminder of who else lives in the delta.' },
    { n: 'The canal boat trips',
      d: 'Into the small channels behind the market, through orchards and stilt villages.' },
    { n: 'Bun mam',
      d: 'Fermented fish noodle soup, which is the delta’s signature dish and an acquired taste.' }
  ],
  when: 'December to April is driest. The flood season runs September to November.',
  stay: 'Two nights.',
  move: 'Four hours from Saigon by bus, or a short flight. The hub for the whole delta.',
  eat: 'Bun mam, hu tieu, and the night market at Ninh Kieu.'
},

'MEK-ben-tre': {
  intro: [
    'Ben Tre is a province of coconut, on an island between two branches of the Mekong about eighty kilometres from Saigon, and it is the easiest part of the delta to reach and one of the better parts to see. It is laced with small canals that are too narrow for anything but a rowed sampan.',
    'The province produces most of Vietnam’s coconut and almost everything made from it: coconut candy, boiled down in open pans and cut by hand; coir rope; charcoal from the shells; and bowls and utensils from the wood. Several workshops on the canal routes let you watch the candy being made and pulled.',
    'The standard trip is a motorboat out from Ben Tre town, a transfer to a rowed sampan for the narrow channels where the water palms close overhead, a stop at a candy workshop and a brick kiln, and a bicycle ride through an orchard village. It is heavily organised and it still works, because the canals themselves are genuinely lovely.'
  ],
  see: [
    { n: 'The narrow canals',
      d: 'Rowed sampans through channels with water palms closing overhead. The best part of the delta.' },
    { n: 'The coconut candy workshops',
      d: 'Boiled in open pans, pulled and cut by hand, with tastings and no hard sell.' },
    { n: 'The brick kilns',
      d: 'Beehive kilns along the river burning rice husk, which is a delta industry in decline.' },
    { n: 'Cycling the orchard lanes',
      d: 'Through longan and pomelo orchards on concrete paths a metre wide.' },
    { n: 'Rach Mieu bridge',
      d: 'The crossing from My Tho, with the whole river braid visible from the top.' },
    { n: 'Staying overnight',
      d: 'Homestays in the orchards, which means the canals before and after the day boats.' }
  ],
  when: 'December to April. September to November is the flood season.',
  stay: 'One night, or a long day from Saigon.',
  move: 'Two hours from Saigon. Day trips run from both Saigon and My Tho.',
  eat: 'Elephant ear fish, grilled whole and wrapped in rice paper, which is the delta standard.'
},

'MEK-chau-doc': {
  intro: [
    'Chau Doc sits on the Bassac river right against the Cambodian border, and it is the most mixed town in the delta: Vietnamese, Khmer, Cham Muslim and Chinese communities all live here, with mosques, Khmer pagodas and Chinese temples within a few streets of each other.',
    'The floating houses on the river are the distinctive thing. Families live on pontoons with fish pens slung underneath, raising basa and catfish in the current, and feed them through a hatch in the floor. You can visit a working one by boat, and the Cham villages on the far bank, which weave and run the ferries, are part of the same trip.',
    'Sam Mountain, six kilometres out, rises two hundred and thirty metres out of flat paddy and is a pilgrimage site with a dense cluster of temples on and around it. From the top you look straight into Cambodia across a plain of rice that runs to the horizon with nothing in it.'
  ],
  see: [
    { n: 'The floating fish farms',
      d: 'Families living on pontoons with fish pens underneath, fed through a hatch in the floor.' },
    { n: 'The Cham villages',
      d: 'On the far bank, Muslim, with mosques, weaving and their own ferries.' },
    { n: 'Sam Mountain',
      d: 'Two hundred and thirty metres out of flat paddy, with temples all over it and Cambodia from the top.' },
    { n: 'Ba Chua Xu temple',
      d: 'At the foot of Sam Mountain, the delta’s biggest pilgrimage site, with a festival in the fourth lunar month.' },
    { n: 'Tra Su cajuput forest',
      d: 'Twenty-five kilometres away: a flooded melaleuca forest with birds, poled through in a sampan.' },
    { n: 'The Phnom Penh boat',
      d: 'Fast boats up the river to Cambodia, with immigration on the water, which is a good way to leave.' }
  ],
  when: 'September to November for the flooded forest. December to April otherwise.',
  stay: 'Two nights.',
  move: 'Six hours from Saigon, or three from Can Tho. Boats to Phnom Penh from the pier.',
  eat: 'Cham and Khmer food, and bun ca, a turmeric fish noodle soup specific to this area.'
},

'MEK-tra-su': {
  intro: [
    'Tra Su is a flooded forest near Chau Doc, about eight hundred and fifty hectares of cajuput, which is melaleuca, planted from 1983 on land ruined by wartime defoliation and now functioning as a wetland reserve. The trees stand in water for much of the year and the surface between them is covered in bright green duckweed.',
    'You go in by motorboat down a main channel and then transfer to a rowed sampan for the narrow sections, where the duckweed is thick enough to look like a lawn and the boat cuts a dark line through it. The light under the canopy at the right hour is the reason photographers come here.',
    'It is also a serious bird site, with around seventy species and large colonies of egrets, herons, storks and cormorants nesting in the trees. The water is deepest from September to November, which is both the best time for the boats and the peak of the breeding season; by April the channels are low and some are closed.'
  ],
  see: [
    { n: 'The rowed section',
      d: 'A sampan through narrow channels with duckweed closing over the water behind you.' },
    { n: 'The bird colonies',
      d: 'Egrets, herons, storks and cormorants nesting in the cajuput, loudest in the late afternoon.' },
    { n: 'The observation tower',
      d: 'Twenty-three metres, with the whole forest canopy and the Cambodian border beyond it.' },
    { n: 'The duckweed',
      d: 'Bright green and thick enough to look solid, which is what the photographs are of.' },
    { n: 'The flood season',
      d: 'September to November, when the water is highest and the birds are breeding.' },
    { n: 'The bamboo bridge',
      d: 'Ten kilometres of it through the forest, built in 2020, which you can walk instead of boating.' }
  ],
  when: 'September to November for high water and nesting birds. Late afternoon for light.',
  stay: 'Three hours.',
  move: 'Twenty-five kilometres southwest of Chau Doc. Motorbike, taxi or an organised trip.',
  eat: 'A restaurant at the entrance doing snakehead fish and field crab.'
},

'MEK-my-tho': {
  intro: [
    'My Tho is the closest delta town to Saigon, seventy kilometres away, which has made it the destination for every one-day delta tour sold in the city. That means the riverfront is organised, the boats are large, and the itinerary is fixed: a coconut candy workshop, a honey farm, a sampan ride and a lunch.',
    'The town itself predates all of that by a long way. It was founded in the 1680s by Chinese refugees fleeing the Qing conquest, which makes it one of the oldest settlements in the delta, and it has a working fruit and fish economy and a large covered market along the waterfront.',
    'Vinh Trang pagoda, on the edge of town, is the thing to see: a large nineteenth-century complex in a hybrid of Khmer, Chinese, Vietnamese and French styles with three enormous Buddhas in the grounds. If you have more than a day in the delta, My Tho is the one town to skip in favour of Ben Tre across the bridge or Can Tho further on.'
  ],
  see: [
    { n: 'Vinh Trang pagoda',
      d: 'A nineteenth-century complex mixing Khmer, Chinese and French elements, with three huge Buddhas.' },
    { n: 'The waterfront market',
      d: 'Covered, long, working, and far more interesting than the tour-boat pier beside it.' },
    { n: 'Thoi Son island',
      d: 'In the river, with orchards, candy workshops and the sampan channels. The standard stop.' },
    { n: 'Hu tieu My Tho',
      d: 'The town’s own noodle soup, clear-broth and pork-based, and genuinely a local speciality.' },
    { n: 'Rach Mieu bridge',
      d: 'Across to Ben Tre, with the whole river braid from the top.' },
    { n: 'Going further instead',
      d: 'Ben Tre and Can Tho are both better. My Tho is the day trip, not the destination.' }
  ],
  when: 'December to April.',
  stay: 'Half a day.',
  move: 'Seventy kilometres from Saigon, ninety minutes. Every delta day tour comes here.',
  eat: 'Hu tieu My Tho, and elephant ear fish on the islands.'
},

'MEK-vinh-long': {
  intro: [
    'Vinh Long is a river town between My Tho and Can Tho, and its interest is An Binh, the large island in the Co Chien river opposite it, reached by a five-minute ferry. The island is orchards and canals and it holds the best concentration of homestays in the delta.',
    'The homestays are the point. Several families along the canals have been taking guests for thirty years, in wooden houses with mosquito nets, mattresses on the floor and a kitchen you are expected to sit in. You eat what the family eats, you are given rice wine, and in the morning someone rows you out before the heat.',
    'Cai Be floating market, on the main river nearby, is smaller than Cai Rang and has declined further, though the wholesale fruit trade still happens at dawn. The island itself is the attraction: narrow concrete paths through longan and rambutan orchards, monkey bridges of bamboo over the channels, and almost no vehicles.'
  ],
  see: [
    { n: 'The An Binh homestays',
      d: 'Family houses on the canals, thirty years in the business, with meals you eat with the household.' },
    { n: 'Cycling the orchard paths',
      d: 'Concrete strips a metre wide through longan and rambutan, with bamboo bridges over the channels.' },
    { n: 'Cai Be floating market',
      d: 'Smaller and quieter than Cai Rang, still a working fruit trade at dawn.' },
    { n: 'The monkey bridges',
      d: 'Single bamboo poles with a handrail over the canals, which locals cross without thinking.' },
    { n: 'Rowing at dawn',
      d: 'Arranged by the homestay, out into the small channels before the heat.' },
    { n: 'The brick and tile kilns',
      d: 'Along the Mang Thit river nearby, hundreds of beehive kilns, many now abandoned.' }
  ],
  when: 'December to April. May to August for the fruit harvest.',
  stay: 'One night in a homestay on An Binh.',
  move: 'Three hours from Saigon, one from Can Tho. Ferry across to An Binh.',
  eat: 'Whatever the homestay cooks, which is usually river fish and the family’s own fruit.'
},

'MEK-phong-dien': {
  intro: [
    'Phong Dien is a floating market about twenty kilometres from Can Tho, further up the canals than Cai Rang, and it is the one that has not been found. It is smaller, almost entirely retail rather than wholesale, and the boats belong to people from the surrounding villages who come to buy and sell for the week.',
    'It runs from about five thirty to eight in the morning, with perhaps thirty or forty boats at its peak, and almost no visitors: on most mornings you will be the only ones there who are not shopping. The trade is vegetables, fruit, fish, household goods and a lot of socialising.',
    'Getting there means an extra hour on the boat from Can Tho, through canals that get progressively narrower, which is itself the best part of the trip. Many operators will do Phong Dien first and Cai Rang on the way back, which gets both at the right hours and is the sensible way to arrange it.'
  ],
  see: [
    { n: 'The absence of visitors',
      d: 'Thirty or forty boats, all of them shopping. The reason to come instead of only Cai Rang.' },
    { n: 'The canal route out',
      d: 'An hour through progressively narrower channels, past stilt houses and orchards.' },
    { n: 'The retail trade',
      d: 'Villagers buying for the week rather than wholesalers moving sacks, which is a different market.' },
    { n: 'Five thirty to eight',
      d: 'The whole market. Arriving at nine means an empty stretch of water.' },
    { n: 'Combining both',
      d: 'Phong Dien first, Cai Rang on the way back, which catches each at its own hour.' },
    { n: 'Breakfast from a boat',
      d: 'Noodle soup cooked on a sampan, pulled alongside, as at Cai Rang but without the audience.' }
  ],
  when: 'Any time of year. Leave Can Tho by four thirty.',
  stay: 'Five hours including both markets.',
  move: 'Boats from Ninh Kieu pier in Can Tho. Arrange a private boat the evening before.',
  eat: 'On the water from the sampans.'
},

'MEK-sa-dec': {
  intro: [
    'Sa Dec is a town on the Tien river in Dong Thap province, and it is where Marguerite Duras grew up. Her mother ran a school here in the 1920s, and the house belonging to Huynh Thuy Le, the Chinese man who was her lover and who became the central figure of The Lover, still stands on the riverfront and is open to visitors.',
    'The house is a 1895 Chinese merchant building with a French facade added later, and the interior is largely as it was: tiled floors, carved screens, altar room and the family photographs. It can be stayed in; two of the bedrooms are let.',
    'The town’s other industry is flowers. Tan Quy Dong, on the edge of town, is a flower village of several hundred hectares growing for the whole of southern Vietnam, and in the six weeks before Tet it is at full production, with beds of chrysanthemum, marigold and rose raised above the flooded ground on trestles so the plants can be reached from a boat.'
  ],
  see: [
    { n: 'Huynh Thuy Le’s house',
      d: 'From 1895, where The Lover is set, with the interior largely as it was and two rooms to let.' },
    { n: 'Tan Quy Dong flower village',
      d: 'Several hundred hectares, at full production in the six weeks before Tet.' },
    { n: 'The raised flower beds',
      d: 'On trestles above flooded ground so that growers tend them from boats.' },
    { n: 'The riverfront',
      d: 'Colonial shophouses along the Tien, with the market at the eastern end.' },
    { n: 'Kien An Cung',
      d: 'A Chinese temple from 1835 built by Fujianese settlers, with good woodwork and roof ceramics.' },
    { n: 'Tet timing',
      d: 'The flower village is spectacular in the month before Tet and dormant for weeks after.' }
  ],
  when: 'December and January for the flower village before Tet.',
  stay: 'One night.',
  move: 'Three hours from Saigon, ninety minutes from Can Tho. On the route to Chau Doc.',
  eat: 'Hu tieu Sa Dec, which the town claims and which is clearer and lighter than the Saigon version.'
},

'MEK-sam-mountain': {
  intro: [
    'Nui Sam rises two hundred and thirty metres out of the flat paddy six kilometres from Chau Doc, and in a landscape with nothing else above ground level it functions as the religious centre of the whole western delta. There are something like two hundred temples, shrines and pagodas on and around it.',
    'The most important is Ba Chua Xu, at the foot, dedicated to a goddess whose statue was found on the mountain in the early nineteenth century and which is washed and reclothed in a ceremony each year. The festival in the fourth lunar month draws over a million pilgrims across about a week, which makes it one of the largest religious gatherings in Vietnam.',
    'From the summit, reached by road or by a path of steps, you look across the Cambodian border into a plain of rice that runs flat to the horizon. The mountain also holds the tomb of Thoai Ngoc Hau, the mandarin who had the Vinh Te canal dug along the border in the 1820s at a cost of thousands of lives, and a cave temple on the northern slope.'
  ],
  see: [
    { n: 'Ba Chua Xu temple',
      d: 'At the foot, with the found statue that is washed and reclothed each year. The delta’s biggest pilgrimage.' },
    { n: 'The summit view',
      d: 'Across the border into Cambodia, with flat rice to the horizon in every direction.' },
    { n: 'Tay An pagoda',
      d: 'At the base, in a hybrid Indian and Islamic influenced style, with several hundred statues.' },
    { n: 'Thoai Ngoc Hau’s tomb',
      d: 'The mandarin who had the Vinh Te canal dug in the 1820s, which cost thousands of lives.' },
    { n: 'The cave temple',
      d: 'On the northern slope, built into the rock, with a long climb and far fewer people.' },
    { n: 'The festival',
      d: 'Fourth lunar month, usually May, with over a million pilgrims across a week.' }
  ],
  when: 'December to April. May for the festival, if crowds are the point.',
  stay: 'Half a day.',
  move: 'Six kilometres from Chau Doc. Motorbike taxi or a hired car.',
  eat: 'Stalls all round the base, and bun ca back in Chau Doc.'
},

'MEK-tram-chim': {
  intro: [
    'Tram Chim is a national park in Dong Thap province, about seven thousand three hundred hectares of what the Plain of Reeds used to be before most of it was drained for rice. It is a seasonally flooded wetland of reeds, grasses and lotus, and it is a Ramsar site.',
    'The reason it is known is the sarus crane, the tallest flying bird in the world at about a metre and three quarters, which used to winter here in flocks of a thousand. Habitat loss and changes in the water regime have cut that drastically; in recent years only a handful have been recorded and some seasons none at all, and the park is now running a reintroduction programme with birds from Thailand.',
    'There is still a great deal else: around two hundred and thirty bird species, with painted storks, black-headed ibis, bitterns and purple swamphen, and large colonies in the breeding season. You go in by motorboat and then a smaller boat into the channels, and the water is highest from September to December.'
  ],
  see: [
    { n: 'The wetland itself',
      d: 'Seven thousand hectares of what the Plain of Reeds was before it was drained. Rare and shrinking.' },
    { n: 'The bird colonies',
      d: 'Painted storks, ibis, bitterns and herons, nesting in numbers from about April.' },
    { n: 'The sarus crane programme',
      d: 'Reintroduction from Thai stock after the wintering flocks collapsed. The park’s reason for being.' },
    { n: 'The lotus season',
      d: 'July to September, when large areas of the wetland flower.' },
    { n: 'The observation tower',
      d: 'Over the reeds, which is the only way to see the scale of the place.' },
    { n: 'The high water',
      d: 'September to December, when the boats can reach the inner channels.' }
  ],
  when: 'September to December for high water, April to June for nesting colonies.',
  stay: 'Half a day.',
  move: 'Two hours from Cao Lanh, four from Can Tho. Private transport is necessary.',
  eat: 'A restaurant at the park entrance doing snakehead fish and water-lily salad.'
},

'MEK-ha-tien': {
  intro: [
    'Ha Tien is on the Gulf of Thailand at the far western corner of Vietnam, almost on the Cambodian border, and it is a port town with limestone hills behind it, which in the delta is a surprise. The karst here is the southern end of the same formation that runs up through Kampot in Cambodia.',
    'It was an independent trading principality in the eighteenth century under a Chinese family, the Mac, who ran it as a semi-autonomous port, and their tombs are on a hill above the town. The region was also where the Khmer Rouge crossed in 1978, and the Ba Chuc memorial south of here holds the skulls of over three thousand villagers killed in a single week.',
    'For most visitors it is the port for Phu Quoc, which is the main ferry route, and the honest reason to spend a night is the setting. Mui Nai beach, Thach Dong cave temple, and the caves and salt flats around Kien Luong make up a reasonable day, and the limestone hills in the lagoon at dusk are genuinely lovely.'
  ],
  see: [
    { n: 'Thach Dong',
      d: 'A cave temple inside a limestone outcrop on the Cambodian border, with chambers and a view.' },
    { n: 'The Mac family tombs',
      d: 'On a hill above the town, from the eighteenth century, when Ha Tien was a Chinese-run principality.' },
    { n: 'Mui Nai beach',
      d: 'Five kilometres west, dark sand, with sunset over the Gulf of Thailand.' },
    { n: 'The Ba Chuc memorial',
      d: 'South of town, holding the skulls of over three thousand villagers killed by the Khmer Rouge in 1978.' },
    { n: 'The karst in the lagoon',
      d: 'Limestone hills standing in water east of town, best at dusk from the causeway.' },
    { n: 'The Phu Quoc ferries',
      d: 'From the main pier, two and a half hours, and the most common reason to be here.' }
  ],
  when: 'November to April. The southwest monsoon runs May to October.',
  stay: 'One night.',
  move: 'Eight hours from Saigon, three from Can Tho. Ferries to Phu Quoc and a Cambodian crossing.',
  eat: 'Seafood at the night market, and the local coconut and sticky rice sweets.'
},

'MEK-soc-trang': {
  intro: [
    'Soc Trang is a delta town with one of the largest Khmer populations in Vietnam, around thirty per cent of the province, and that is what makes it worth a stop. There are Theravada Khmer pagodas here rather than Mahayana Vietnamese ones, which look completely different: steep tiled roofs, naga balustrades and standing Buddhas in saffron.',
    'Chua Doi, the bat pagoda, has a colony of several thousand flying foxes roosting in the trees in its grounds, with wingspans over a metre, which leave at dusk in a stream over the town. The monks protect them, and the colony has been there for generations.',
    'Chua Dat Set, the clay pagoda, is the other oddity: a temple whose statues, columns and animals were all made from clay by one monk over forty years, along with eight candles each a hundred and eighty kilograms that have been burning since 1970. The Khmer Museum covers the province’s Khmer culture, and the Ooc Om Boc boat racing festival in the tenth lunar month is one of the biggest in the delta.'
  ],
  see: [
    { n: 'Chua Doi',
      d: 'The bat pagoda, with several thousand flying foxes roosting in the grounds and leaving at dusk.' },
    { n: 'Chua Dat Set',
      d: 'The clay pagoda: everything in it modelled by one monk over forty years, with candles burning since 1970.' },
    { n: 'The Khmer pagodas',
      d: 'Theravada rather than Mahayana, with naga balustrades and a completely different silhouette.' },
    { n: 'The Khmer Museum',
      d: 'On the province’s Khmer population, their language, dress and ceremonies.' },
    { n: 'Ooc Om Boc',
      d: 'The Khmer moon festival in the tenth lunar month, with long-boat racing and large crowds.' },
    { n: 'Chua Chen Kieu',
      d: 'A Khmer pagoda decorated entirely with broken crockery, which is as odd as it sounds.' }
  ],
  when: 'December to April. The tenth lunar month, usually November, for the boat races.',
  stay: 'One night.',
  move: 'An hour south of Can Tho, five hours from Saigon.',
  eat: 'Bun nuoc leo, a Khmer fermented fish noodle soup, and the local pia cakes.'
},

'MEK-ca-mau': {
  intro: [
    'Ca Mau is the southernmost province of Vietnam and it is mostly mangrove: the largest mangrove forest in the country and the second largest in the world after the Amazon, covering something over sixty thousand hectares at the tip of the peninsula.',
    'The point itself, Mui Ca Mau, is a national park and the only place in Vietnam where you can watch the sun rise and set over the sea from the same spot. There is a monument marking the southernmost point and a boardwalk out through the mangrove, and the land here is actually growing: silt from the Mekong extends the cape by something like fifty to a hundred metres a year.',
    'The forest was heavily defoliated during the war and much of what stands now is replanted, with large areas also cleared for shrimp ponds, which remains the main pressure on it. Getting there is a long way from anywhere: eight or nine hours from Saigon, then a further two hours by road and boat to the cape itself.'
  ],
  see: [
    { n: 'Mui Ca Mau',
      d: 'The southernmost point, with a monument and the only place in Vietnam to see sunrise and sunset over sea.' },
    { n: 'The mangrove boardwalk',
      d: 'Out through the forest at the cape, with mudskippers and crabs below it.' },
    { n: 'The growing land',
      d: 'Mekong silt extends the cape fifty to a hundred metres a year, which is visible on old maps.' },
    { n: 'U Minh Ha',
      d: 'A melaleuca forest in the north of the province, with honey collecting and a lot of birds.' },
    { n: 'Dat Mui boat trips',
      d: 'Through the mangrove channels, which is the only way to see the interior of the forest.' },
    { n: 'The distance',
      d: 'Eight or nine hours from Saigon and then some. This is a trip for completists.' }
  ],
  when: 'December to April. The southwest monsoon is heavy here.',
  stay: 'Two nights.',
  move: 'Eight or nine hours from Saigon by bus, then road and boat to the cape.',
  eat: 'Mud crab, which the province is known for, and dried shrimp.'
},

'PQC-phu-quoc': {
  intro: [
    'Phu Quoc is Vietnam’s largest island, about five hundred and seventy square kilometres in the Gulf of Thailand, and it is closer to Cambodia than to the Vietnamese mainland, which has been the subject of some historical argument. Half of it is national park.',
    'It has changed faster than almost anywhere in the country. In 2010 it was dirt roads, pepper farms and a handful of beach bungalows; it now has an international airport, a thirty-day visa exemption of its own, large resort developments along the west coast, a cable car and a theme park. Whether that is progress depends on when you first saw it.',
    'What survives is still good. Long Beach on the west coast runs about twenty kilometres, the northern beaches at Dam Trau and Ong Lang are quieter, the An Thoi islands in the south have the best snorkelling in Vietnamese waters, and the island’s fish sauce and pepper are genuinely the best in the country.'
  ],
  see: [
    { n: 'The An Thoi islands',
      d: 'A dozen islands off the south coast with the clearest water and best snorkelling in Vietnam.' },
    { n: 'Sao Beach',
      d: 'On the southeast coast: white sand and clear shallow water, and the island’s best beach.' },
    { n: 'The fish sauce houses',
      d: 'Wooden vats of fermenting anchovy in Duong Dong, which is the island’s oldest industry.' },
    { n: 'Phu Quoc National Park',
      d: 'Half the island, mostly in the north, with forest trails and almost no visitors.' },
    { n: 'The pepper farms',
      d: 'In the centre and east, growing what is widely considered the best pepper in Southeast Asia.' },
    { n: 'The night market',
      d: 'In Duong Dong, with seafood by the kilo chosen from ice, which is the island’s best eating.' }
  ],
  when: 'November to April. The southwest monsoon from May to October brings heavy rain and rough sea.',
  stay: 'Four or five nights.',
  move: 'Flights from Saigon, Hanoi and internationally. Ferries from Ha Tien and Rach Gia.',
  eat: 'Seafood at the night market, herring salad, and anything with the island’s own pepper on it.'
},

'PQC-sao-beach': {
  intro: [
    'Bai Sao is on the southeast coast of Phu Quoc, a kilometre and a half of white sand in a shallow bay facing east, and it is the beach on all the photographs. The sand is fine and very pale, the water shelves gently, and the bay faces away from the southwest monsoon, which is why it stays calm when the west coast is rough.',
    'That also means the season here is the reverse of the island’s west side in one respect: from May to October, when Long Beach is churned up, Sao is often the only sheltered swimming on the island. The water is at its clearest from November to March.',
    'It has been developed. There are beach clubs along most of its length now, with loungers, jet skis and a line of restaurants, and the sand gets busy from about ten in the morning when the island tours arrive. Before nine it is close to empty, and the southern end beyond the last club stays quiet all day.'
  ],
  see: [
    { n: 'Before nine in the morning',
      d: 'Empty sand and still water. From ten the island tours arrive and it is a different beach.' },
    { n: 'The southern end',
      d: 'Beyond the last beach club, quiet all day, with the same sand and nobody on it.' },
    { n: 'The water',
      d: 'Shallow, warm and clear, and sheltered from the southwest monsoon that closes the west coast.' },
    { n: 'The coconut tree over the water',
      d: 'Leaning out from the sand, and the single most photographed object on Phu Quoc.' },
    { n: 'Bai Khem',
      d: 'Next bay north, similar sand, now largely taken by a resort but with public access at one end.' },
    { n: 'The Coconut Prison nearby',
      d: 'Ten minutes away: the island’s wartime prison, now a museum, and a sobering counterweight.' }
  ],
  when: 'November to March for clearest water. Sheltered year round, unlike the west coast.',
  stay: 'A day.',
  move: 'Twenty-five kilometres southeast of Duong Dong. Taxi, Grab or a rented motorbike.',
  eat: 'The beach restaurants, which do grilled fish and squid reasonably and charge for the view.'
},

'PQC-long-beach': {
  intro: [
    'Bai Truong, Long Beach, runs about twenty kilometres down the west coast of Phu Quoc from Duong Dong town, and it is where most of the island’s accommodation is. It faces west, which means sunset over open water every evening and a full dose of the southwest monsoon from May to October.',
    'The northern end near town is the busiest, with a continuous line of resorts, bars and beach restaurants, and the sand is narrow at high tide. Further south it opens out and the development thins, and the stretch around Khu Tuong and towards Cua Can is noticeably quieter.',
    'In the dry season it is a good beach: gently shelving, warm, with the fishing fleet moored off Duong Dong at the north end. From May the sea pushes debris ashore and the swimming becomes unreliable, which is when the island’s eastern and southern beaches come into their own.'
  ],
  see: [
    { n: 'Sunset',
      d: 'West-facing over open water the whole length of the beach, which is the reason to stay on this side.' },
    { n: 'The southern stretch',
      d: 'Towards Khu Tuong and Cua Can, where the development thins and the sand widens.' },
    { n: 'The Duong Dong fleet',
      d: 'Blue fishing boats moored off the north end, and the harbour market behind them.' },
    { n: 'The beach bars',
      d: 'A continuous line at the northern end, which is either convenient or the problem with it.' },
    { n: 'Ong Lang',
      d: 'Further north, a series of small coves with rock between them and far fewer people.' },
    { n: 'The monsoon',
      d: 'May to October brings debris and rough water. The east coast is the alternative in those months.' }
  ],
  when: 'November to April. May to October is rough and the sea brings debris ashore.',
  stay: 'Three or four nights.',
  move: 'Immediately south of Duong Dong town. Taxis, Grab and rented motorbikes.',
  eat: 'The night market in Duong Dong, and the beach restaurants for sunset.'
},

'PQC-an-thoi': {
  intro: [
    'The An Thoi islands are a group of about fifteen off the southern tip of Phu Quoc, and the water around them is the clearest in Vietnamese territory. They are the reason the island has a diving industry, and the snorkelling off Hon Mong Tay and Hon Gam Ghi is as good as anywhere in the country.',
    'A cable car opened in 2018 from An Thoi to Hon Thom, the largest island, and at just under eight kilometres it is the longest over-sea cable car in the world. It takes fifteen minutes and the view down onto the fishing boats and the shallows is the best part of it; at the far end is a water park and a beach.',
    'Day boats from An Thoi do three or four islands with snorkelling stops and a lunch, and in the calm season the visibility runs to fifteen or twenty metres. The coral has suffered from anchoring and from the cable car construction, which is worth knowing, and the operators who use buoys rather than anchors are the ones to choose.'
  ],
  see: [
    { n: 'The snorkelling',
      d: 'Off Hon Mong Tay and Hon Gam Ghi, with fifteen to twenty metres of visibility in the dry season.' },
    { n: 'The cable car',
      d: 'Just under eight kilometres to Hon Thom, the longest over-sea cable car in the world.' },
    { n: 'Hon Mong Tay',
      d: 'A sandbar island with almost nothing on it, which is the best swimming stop on the day boats.' },
    { n: 'Hon Thom',
      d: 'The largest island, with a water park at one end and a quiet beach at the other.' },
    { n: 'Diving',
      d: 'Several operators from An Thoi and Duong Dong, with two-dive day trips and courses.' },
    { n: 'Choosing an operator',
      d: 'The ones using mooring buoys rather than dropping anchor on the coral. Worth asking.' }
  ],
  when: 'November to April. The boats do not run in the southwest monsoon.',
  stay: 'A full day.',
  move: 'From An Thoi town at the southern tip of Phu Quoc, forty-five minutes from Duong Dong.',
  eat: 'Lunch on the boat, usually grilled fish on an island beach.'
},

'PQC-bai-dam-trau': {
  intro: [
    'Bai Dam Trau is in the north of Phu Quoc, reached down a track off the airport road, and it was for years the best beach on the island precisely because it was awkward to get to. The sand is pale and coarse, there is rock at both ends, and the water is clear and shallow.',
    'The track has been sealed and a large resort has gone in at the northern end, which has changed the character considerably; the southern half is still public, with a row of simple restaurants on stilts over the sand doing grilled fish and renting loungers for the price of lunch.',
    'The other thing about it is the planes. The beach sits directly under the approach to Phu Quoc airport and aircraft come over at a few hundred feet, which has made it a minor attraction in itself. Sunset here faces west over the water, and the beach stays busy until the restaurants close.'
  ],
  see: [
    { n: 'The beach restaurants',
      d: 'On stilts over the sand at the southern end, with loungers free if you eat, and good grilled fish.' },
    { n: 'The planes',
      d: 'Over at a few hundred feet on the airport approach, which has become part of the appeal.' },
    { n: 'The water',
      d: 'Clear and shallow with rock at both ends, which is better snorkelling than Long Beach.' },
    { n: 'Sunset',
      d: 'West-facing, and the restaurants stay open for it.' },
    { n: 'The southern half',
      d: 'Still public, and where to go now that the north end has a resort on it.' },
    { n: 'Ganh Dau',
      d: 'Further northwest, a fishing village with a view across to Cambodia and very few visitors.' }
  ],
  when: 'November to April.',
  stay: 'Half a day.',
  move: 'Fifteen minutes from the airport in the north of the island, down a signed track.',
  eat: 'The stilt restaurants on the sand, which is the main reason to come at lunchtime.'
},

'PQC-fish-sauce': {
  intro: [
    'Phu Quoc nuoc mam is the best fish sauce in Vietnam and the only one with a protected designation of origin in the European Union, granted in 2012. The island has been making it for over a century, and around a hundred producers still work, most of them family businesses in Duong Dong town.',
    'The method accounts for the quality. The anchovy are caught in the waters around the island and salted on the boat within hours, which stops any deterioration before fermentation begins; the ratio is about three parts fish to one part salt; and the mixture then sits in vats of boi loi wood, holding ten to fifteen tonnes, for twelve to fifteen months.',
    'The first drawing off the vat is nuoc mam nhi, the highest grade, with a nitrogen content of forty degrees or more, and it is used as a dipping sauce rather than for cooking. Several houses in Duong Dong are open to visitors, and the smell in the warehouses is exactly what you would expect and worth experiencing once.'
  ],
  see: [
    { n: 'The wooden vats',
      d: 'Boi loi wood, holding ten to fifteen tonnes each, in warehouses you can walk between.' },
    { n: 'Nuoc mam nhi',
      d: 'The first drawing, forty degrees nitrogen or more, used for dipping rather than cooking.' },
    { n: 'The salting at sea',
      d: 'Anchovy salted on the boat within hours of being caught, which is why this sauce is different.' },
    { n: 'The smell',
      d: 'Overwhelming and genuinely part of the experience. Do not wear anything you care about.' },
    { n: 'Khai Hoan and Hung Thanh',
      d: 'Two of the larger houses in Duong Dong that take visitors, with tastings and no pressure.' },
    { n: 'The protected designation',
      d: 'Granted by the EU in 2012, which makes this the only Vietnamese fish sauce with one.' }
  ],
  when: 'Any time. Morning, before the heat makes the warehouses harder work.',
  stay: 'An hour.',
  move: 'Several houses in Duong Dong town, walkable from the centre.',
  eat: 'Buy a bottle of nhi grade. It is not the same product as supermarket fish sauce.'
},

'PQC-pepper-farms': {
  intro: [
    'Phu Quoc pepper is grown on the eastern and central parts of the island, on red basaltic soil, and it is widely considered the best in Southeast Asia. The vines are trained up wooden poles three or four metres high in neat rows, which makes a pepper farm look rather like a vineyard.',
    'What distinguishes it is that the berries are picked when ripe and sorted by hand rather than harvested green in bulk. Black pepper is the whole unripe berry dried; red is the ripe berry; white is the ripe berry soaked and the skin removed. The red is the island’s particular thing and is noticeably fruitier and hotter than the black.',
    'Several farms around Khu Tuong and Cua Duong are open to visitors with no entrance fee, since they make their money selling pepper at the gate. They will show you the vines, the drying yards and the grading, and the price at the farm is a fraction of what the same pepper costs anywhere else.'
  ],
  see: [
    { n: 'The vines',
      d: 'Trained up poles three or four metres high in rows, which looks more like a vineyard than a spice farm.' },
    { n: 'Red pepper',
      d: 'The ripe berry dried whole, fruitier and hotter than black, and the island’s speciality.' },
    { n: 'The drying yards',
      d: 'Berries spread on concrete in the sun and raked, which is still how it is done.' },
    { n: 'Hand sorting',
      d: 'Which is what the quality rests on, and is visible at any working farm.' },
    { n: 'Buying at the gate',
      d: 'A fraction of the price anywhere else, and the farms make their living this way.' },
    { n: 'Khu Tuong and Cua Duong',
      d: 'The two main growing areas, with several farms open and no charge to visit.' }
  ],
  when: 'Any time. The harvest runs roughly January to April, which is when the farms are busiest.',
  stay: 'An hour.',
  move: 'Fifteen to twenty kilometres east of Duong Dong. Motorbike or taxi.',
  eat: 'Nothing on the farms. Buy red pepper and use it on the island’s squid.'
},

'PQC-ham-ninh': {
  intro: [
    'Ham Ninh is a fishing village on the east coast of Phu Quoc, about twenty kilometres from Duong Dong, and it is one of the oldest settlements on the island. A long wooden pier runs several hundred metres out over very shallow water, because the tidal flat here extends a long way before it gets deep enough for boats.',
    'The village is known for crab, specifically flower crab caught in traps in the shallows, and for sea cucumber. The restaurants at the landward end of the pier serve both, bought from the boats that morning, and the standard order is steamed crab with salt, pepper and lime.',
    'It is still a working village rather than a resort, with boat repair, net mending and drying racks along the shore. The view east across the gulf takes in the mainland hills on a clear day, and sunrise from the end of the pier is the thing to be there for.'
  ],
  see: [
    { n: 'The pier',
      d: 'Several hundred metres of wooden decking over the tidal flat, with boats at the far end.' },
    { n: 'The crab',
      d: 'Flower crab from traps in the shallows, steamed and eaten with salt, pepper and lime.' },
    { n: 'Sunrise',
      d: 'East-facing, from the end of the pier, with the fleet going out.' },
    { n: 'The working village',
      d: 'Net mending, boat repair and drying racks along the shore. Not arranged for visitors.' },
    { n: 'The tidal flat',
      d: 'Exposed a long way out at low water, with crabs and shellfish visible on it.' },
    { n: 'Phu Quoc pepper with it',
      d: 'The island’s own pepper on the island’s own crab, which is the whole point of eating here.' }
  ],
  when: 'November to April. Sunrise or late afternoon.',
  stay: 'Two hours.',
  move: 'Twenty kilometres east of Duong Dong. Motorbike or taxi.',
  eat: 'Crab and sea cucumber at the restaurants by the pier, priced by weight.'
},

'PQC-phu-quoc-park': {
  intro: [
    'Phu Quoc National Park covers the northern half of the island, about thirty-one thousand hectares, and it is the reason the island is still partly forested after twenty years of construction on the coast. It was designated in 2001 and is part of a UNESCO biosphere reserve.',
    'The forest is mostly lowland evergreen with a melaleuca belt in the wetter areas, and it holds silver langurs, long-tailed macaques, slow loris, hornbills and a large population of hunting dogs that were historically a distinct island breed. Most of it has no trails and no access, which is why the wildlife is still there.',
    'What is accessible is modest: the road north through the park to Ganh Dau and Rach Vem, two short walking trails, and the climb up Mount Chua at six hundred and three metres, which needs a guide and a permit and gives you the whole island from the top. Several streams have swimming holes, and Da Ban and Da Ngon are the two usually visited.'
  ],
  see: [
    { n: 'Mount Chua',
      d: 'Six hundred and three metres, with a permit and a guide, and the whole island from the summit.' },
    { n: 'Da Ban stream',
      d: 'Granite boulders and pools in the forest, swimmable in the wet half of the year.' },
    { n: 'The road north',
      d: 'Through the park to Ganh Dau and Rach Vem, with forest on both sides and little traffic.' },
    { n: 'Silver langurs',
      d: 'In the canopy, most often seen early on the quieter park roads.' },
    { n: 'Rach Vem',
      d: 'A stilt fishing village on the north coast, with starfish in the shallows and a view to Cambodia.' },
    { n: 'The melaleuca belt',
      d: 'In the wetter northeast, which is a different forest type and good for birds.' }
  ],
  when: 'November to April for the roads and trails. Streams have water from about June.',
  stay: 'Half a day.',
  move: 'The northern half of the island. Motorbike or a hired car with a driver.',
  eat: 'Rach Vem village for seafood, and nothing inside the park.'
},

'PQC-con-dao': {
  intro: [
    'Con Dao is an archipelago of sixteen islands about a hundred and eighty kilometres off the southern coast, and it is the most beautiful place in Vietnam that almost nobody goes to. Eighty per cent of it is national park, the reefs are the healthiest in the country, and green and hawksbill turtles nest on several of the beaches.',
    'It is also the darkest place in Vietnamese history. The French built a prison here in 1862 and it ran continuously under the French, the Japanese and then the South Vietnamese government until 1975; something like twenty thousand prisoners died on the island, and the cemetery at Hang Duong holds around two thousand graves.',
    'The two things sit side by side on an island with about ten thousand residents and one small town. You can spend the morning in the tiger cages and the afternoon snorkelling, which is a strange combination and is what being here actually involves.'
  ],
  see: [
    { n: 'The prison complex',
      d: 'Phu Hai, Phu Son and the tiger cages, run from 1862 to 1975. The reason the island is known.' },
    { n: 'Hang Duong cemetery',
      d: 'Around two thousand graves, visited at midnight by Vietnamese pilgrims, which is extraordinary.' },
    { n: 'The reefs',
      d: 'The healthiest in Vietnam, with real hard coral cover and visibility to twenty-five metres.' },
    { n: 'Turtle nesting',
      d: 'Green and hawksbill, mainly on Bay Canh island, from about June to September.' },
    { n: 'Bai Dam Trau',
      d: 'The main beach by the airport, with pale sand and almost nobody on it.' },
    { n: 'The coast road',
      d: 'Round the main island past empty bays, with forest on one side and sea on the other.' }
  ],
  when: 'March to June for the calmest sea and best visibility. June to September for turtles.',
  stay: 'Three or four nights.',
  move: 'Short flights from Saigon and Can Tho, or a long ferry from Soc Trang and Vung Tau.',
  eat: 'Seafood in Con Son town, and the night market near the pier.'
},

'PQC-con-dao-prison': {
  intro: [
    'The Con Dao prisons were in continuous use from 1862 to 1975, which makes them among the longest-running penal institutions anywhere. The French built them for Vietnamese political prisoners, the system passed to the Japanese, then to the French again, then to the South Vietnamese state, and the last prisoners were released in May 1975.',
    'Four of the camps are open as a museum, with Phu Hai the oldest and largest. The communal cells held a hundred men chained at the ankle to a single bar along the floor, and the solitary cells are a metre and a half by two. Mannequins have been placed in the positions prisoners were held in, which is heavy-handed and also effective.',
    'The tiger cages are the part people come for. These are pits roofed with bars, built by the French in 1940, where guards stood above and poured lime or water onto the prisoners below; their existence was denied until two American congressional aides and a journalist found them in 1970 and the photographs ran in Life magazine. There are a hundred and twenty of them.'
  ],
  see: [
    { n: 'The tiger cages',
      d: 'A hundred and twenty pits roofed with bars, built in 1940, exposed internationally in 1970.' },
    { n: 'Phu Hai',
      d: 'The oldest camp, with communal cells where a hundred men were chained to a single floor bar.' },
    { n: 'The solitary cells',
      d: 'A metre and a half by two, unlit, and used for years at a time.' },
    { n: 'Hang Duong cemetery',
      d: 'Two thousand graves, including Vo Thi Sau, executed at nineteen in 1952 and now venerated.' },
    { n: 'The midnight pilgrimage',
      d: 'Vietnamese visitors come to Vo Thi Sau’s grave at midnight with offerings. Worth seeing.' },
    { n: 'The museum',
      d: 'Near the pier, well made, with the documentary record and photographs of the 1970 exposure.' }
  ],
  when: 'Any time. The camps are open mornings and afternoons with a midday closure.',
  stay: 'Half a day.',
  move: 'In and around Con Son town. Walkable, or a short bicycle ride between the camps.',
  eat: 'In Con Son town afterwards.'
},

'PQC-con-dao-diving': {
  intro: [
    'The reefs around Con Dao are the best in Vietnam and it is not a close contest. Distance from the mainland, no river outflow, a national park designation covering fourteen thousand hectares of water, and very little boat traffic have left hard coral cover that the rest of the country has largely lost.',
    'There are something like three hundred and forty coral species recorded here, around two hundred and eighty fish species, and dugong grazing the seagrass beds on the eastern side, which is one of only two populations left in Vietnam. Visibility runs to twenty-five metres in the calm months.',
    'The diving season is roughly March to June, when the sea between the monsoons is flat. Two operators run from Con Son town, there are perhaps fifteen sites, and the bay at Bay Canh with its turtle nesting beach is the usual day trip. Outside those months the water is rough, the boats stop, and the honest answer is to come back.'
  ],
  see: [
    { n: 'The hard coral',
      d: 'Three hundred and forty species with real cover, which no other Vietnamese reef still has.' },
    { n: 'Bay Canh',
      d: 'The usual day boat: a turtle nesting beach, a lighthouse walk and the best reef in the group.' },
    { n: 'The dugong',
      d: 'Grazing seagrass on the eastern side, one of two remaining Vietnamese populations. Rarely seen.' },
    { n: 'March to June',
      d: 'The window between monsoons, with flat water and twenty-five metres of visibility.' },
    { n: 'Hon Tai and Hon Trac',
      d: 'Two smaller islands with wall and boulder diving, and almost no traffic.' },
    { n: 'Snorkelling instead',
      d: 'Several reefs come up to three or four metres, so the boats take snorkellers too.' }
  ],
  when: 'March to June. The boats do not run reliably outside that window.',
  stay: 'Two or three days of diving.',
  move: 'Operators in Con Son town. Day boats leave from the main pier.',
  eat: 'On the boat between dives, and seafood in town afterwards.'
},

'PQC-hang-duong': {
  intro: [
    'Hang Duong is the cemetery on Con Dao where around two thousand of the prison dead are buried, out of an estimated twenty thousand who died on the island across a hundred and thirteen years. Most were never identified and most of the graves are unmarked, which the layout makes very clear: rank after rank of plain headstones with no names on them.',
    'One grave is different. Vo Thi Sau was a teenage resistance fighter from Ba Ria who was captured at sixteen, held here, and executed by firing squad in January 1952 at nineteen, the first woman executed on the island. She has become an object of genuine popular veneration, credited with answering prayers, and her grave is covered in offerings.',
    'Vietnamese visitors come to it at midnight, which is the tradition, bringing mirrors, combs, lipstick and white flowers because she died young and unmarried. On a busy night there are several hundred people there at one in the morning, queueing with incense. It is one of the most striking things you can witness in Vietnam.'
  ],
  see: [
    { n: 'The midnight pilgrimage',
      d: 'Several hundred people at Vo Thi Sau’s grave at one in the morning, with offerings and incense.' },
    { n: 'Vo Thi Sau’s grave',
      d: 'Covered in mirrors, combs and white flowers, left because she died at nineteen and unmarried.' },
    { n: 'The unmarked graves',
      d: 'Rank after rank with no names, which is the clearest statement the island makes.' },
    { n: 'The scale',
      d: 'Two thousand graves against an estimated twenty thousand deaths over a hundred and thirteen years.' },
    { n: 'Going in daylight too',
      d: 'Quiet, empty, and a completely different place from the one at midnight.' },
    { n: 'The memorial',
      d: 'At the entrance, with the record of the camps and the years they operated.' }
  ],
  when: 'Any time. Midnight for the pilgrimage, which is the reason to be here at that hour.',
  stay: 'An hour, twice.',
  move: 'Two kilometres from Con Son town. Bicycle or a short taxi ride.',
  eat: 'Nothing nearby. Con Son town.'
},

'PQC-nam-du': {
  intro: [
    'Nam Du is an archipelago of twenty-one islands in the Gulf of Thailand, about eighty kilometres off Rach Gia, and almost no foreign visitors go there. It has been open to tourism only since 2005, when the military presence was reduced, and the infrastructure is guesthouses rather than resorts.',
    'The main island, Hon Lon, has a few thousand people, a ring road of about eleven kilometres, a lighthouse on the high point at three hundred metres and several small beaches. The other islands are a mix of inhabited fishing hamlets and uninhabited rock, reached by hiring a boat for the day from the harbour.',
    'What is there is clear water, cheap seafood eaten on the pier where it was landed, and almost nothing arranged for anyone. Vietnamese visitors come in numbers at weekends and in the summer holidays; midweek outside those periods there are almost no visitors at all, and the ferry from Rach Gia takes two and a half hours.'
  ],
  see: [
    { n: 'The lighthouse',
      d: 'On the high point of Hon Lon at three hundred metres, with the whole archipelago below.' },
    { n: 'Hiring a boat',
      d: 'For a day round the smaller islands, with swimming stops, arranged at the harbour for very little.' },
    { n: 'Bai Men and Bai Cay Men',
      d: 'The two main beaches on Hon Lon, with coconut palms and clear shallow water.' },
    { n: 'The seafood',
      d: 'Eaten on the pier where it was landed, at a fraction of mainland prices.' },
    { n: 'The ring road',
      d: 'Eleven kilometres round the main island on a rented motorbike, past fishing hamlets.' },
    { n: 'Going midweek',
      d: 'Weekends and summer bring Vietnamese visitors in numbers. Midweek is close to empty.' }
  ],
  when: 'December to April. The southwest monsoon can stop the ferries entirely.',
  stay: 'Two nights.',
  move: 'Two and a half hours by fast ferry from Rach Gia, which is six hours from Saigon.',
  eat: 'Seafood on the pier, and guesthouse kitchens. Bring cash; there is no ATM.'
},

'SAP-sapa': {
  intro: [
    'Sapa sits at about fifteen hundred metres in the mountains near the Chinese border, and it was built by the French from 1903 as a hill station because the temperature here runs ten or twelve degrees below Hanoi. The valley below it is terraced rice, and the population of the district is overwhelmingly Hmong, Dao, Tay and Giay.',
    'The town itself has been developed hard and fast, with large hotels going up through the 2010s, a cable car to Fansipan and a great deal of concrete. The honest assessment is that Sapa town is not the attraction and has not been for some years; what is still extraordinary is the Muong Hoa valley below it and the villages in it.',
    'The practical approach is to use the town as a transport point and stay in a village: Ta Van, Lao Chai, Ta Phin or Y Ty further out. Hmong and Dao women will approach you in town selling textiles and offering to guide, and hiring one of them for a day’s walking is both the best way to see the valley and the most direct way the money reaches the villages.'
  ],
  see: [
    { n: 'The Muong Hoa valley',
      d: 'Terraced rice from the valley floor to a thousand metres, and the real reason to come here.' },
    { n: 'Staying in a village',
      d: 'Ta Van, Lao Chai or Ta Phin rather than the town, which changes the trip entirely.' },
    { n: 'Hiring a local guide',
      d: 'Hmong and Dao women guide for a day rate, which is the best walking and the most direct payment.' },
    { n: 'Fansipan',
      d: 'Vietnam’s highest peak at 3,147 metres, by cable car in fifteen minutes or on foot in two days.' },
    { n: 'Ta Phin',
      d: 'A Red Dao village twelve kilometres out, with herbal baths and a ruined French monastery.' },
    { n: 'The market',
      d: 'In the town centre, now largely a tourist market. Bac Ha on Sunday is the real one.' }
  ],
  when: 'September to November and March to May. Winter is cold and fog can sit for days.',
  stay: 'Three nights, mostly in a village.',
  move: 'Overnight sleeper bus or train from Hanoi to Lao Cai, then an hour up to Sapa.',
  eat: 'Thang co and grilled skewers in town, and homestay cooking in the villages.'
},

'SAP-muong-hoa': {
  intro: [
    'The Muong Hoa valley runs south from Sapa, with the Muong Hoa stream at the bottom and terraced rice climbing both sides to around a thousand metres. It is the landscape Sapa is known for, and walking down into it is the single best thing to do in northern Vietnam.',
    'The villages are strung along it: Lao Chai, which is Black Hmong, then Ta Van, which is Giay, then Ban Ho and Thanh Phu further down. A trail runs between them along the stream and across suspension bridges, and the whole walk from Sapa to Ta Van is about ten kilometres and takes four or five hours with stops.',
    'The valley also holds a field of about a hundred and fifty carved boulders, protected since 1994, with spirals, human figures and what may be maps of terraced fields cut into the rock. Nobody knows who made them or when, with estimates ranging from a thousand to three thousand years ago.'
  ],
  see: [
    { n: 'The walk to Ta Van',
      d: 'Ten kilometres from Sapa down through Lao Chai, four or five hours, and the best day here.' },
    { n: 'The ancient rock field',
      d: 'About a hundred and fifty carved boulders with spirals and figures, of unknown date and authorship.' },
    { n: 'The terraces in September',
      d: 'Gold for about two weeks before the harvest, which is when the valley is at its best.' },
    { n: 'The flooded terraces',
      d: 'Late May and early June, each step holding water and reflecting the sky.' },
    { n: 'Ta Van',
      d: 'A Giay village with homestays, where most walkers stay the night.' },
    { n: 'The suspension bridges',
      d: 'Several across the stream, which the trail uses and which are more alarming than they look.' }
  ],
  when: 'Mid to late September for gold, late May to June for water. Avoid the winter fog.',
  stay: 'Two days with a night in Ta Van.',
  move: 'Walk down from Sapa, or a road runs the length of the valley for motorbikes and cars.',
  eat: 'Homestay cooking in Ta Van and Lao Chai, communal and generous.'
},

'SAP-mu-cang-chai': {
  intro: [
    'Mu Cang Chai is a district in Yen Bai province, about a hundred kilometres southeast of Sapa, and it holds the most photographed rice terraces in Vietnam. Around five hundred hectares across three communes are listed as a national heritage site, cut into slopes that in places run to forty-five degrees.',
    'The terracing is Hmong work, built up over generations, and what distinguishes it from Sapa is the shape: the slopes here are rounder and the terraces follow them in concentric contours, which produces the whorled patterns that appear in every photograph of Vietnamese rice. La Pan Tan, Che Cu Nha and De Xu Phinh are the three communes.',
    'It is reached over the Khau Pha pass, which is one of the four great passes of the northwest, and the district sees far fewer foreign visitors than Sapa because it is awkward to get to and has almost no hotels. Timing is everything: gold for about two weeks in late September, water in late May and June, and brown steps for the rest of the year.'
  ],
  see: [
    { n: 'La Pan Tan',
      d: 'The commune with the famous whorled terraces, including the one called the raspberry hill.' },
    { n: 'Late September',
      d: 'Two weeks of gold before the harvest, which is when the photographs are taken.' },
    { n: 'Khau Pha pass',
      d: 'The road in from the east, thirty kilometres of switchbacks, with paragliding in September.' },
    { n: 'Che Cu Nha',
      d: 'A steep side road into terraces above a Hmong village, with almost no traffic.' },
    { n: 'The flooded season',
      d: 'Late May and June, when every terrace holds water and the slopes mirror the sky.' },
    { n: 'The homestays',
      d: 'A handful in Mu Cang Chai town and the villages, which is all the accommodation there is.' }
  ],
  when: 'Mid to late September for gold, late May to June for water.',
  stay: 'Two nights.',
  move: 'Seven hours from Hanoi, or four from Sapa over the Khau Pha pass. Motorbike or private car.',
  eat: 'Homestay cooking, and grilled stream fish and sticky rice in bamboo at the roadside.'
},

'SAP-bac-ha': {
  intro: [
    'Bac Ha is a small town about seventy kilometres east of Sapa, and its Sunday market is the biggest ethnic minority market in northern Vietnam. People come in from the surrounding hills from before dawn: Flower Hmong above all, whose dress is the most elaborate in the country, plus Dao, Tay, Nung and Phu La.',
    'It is a real market. There is a livestock section where buffalo and horses change hands, a dog market, a textile section selling cloth to local women rather than to visitors, a food area with cauldrons of thang co, and a corn wine section where the stuff is dispensed from jerry cans into whatever you have brought.',
    'The Flower Hmong dress is the reason the market is photographed so heavily: layered pink, orange and green, with machine-embroidered panels and headscarves, worn to the market as the social event of the week. The town empties on Monday, and the Can Cau market, twenty kilometres north, runs on Saturday if you want both.'
  ],
  see: [
    { n: 'The Sunday market',
      d: 'From before dawn to about two, with Flower Hmong, Dao, Tay and Nung from the surrounding hills.' },
    { n: 'The livestock section',
      d: 'Buffalo and horses traded by hand, which is where the actual business of the market happens.' },
    { n: 'Thang co',
      d: 'Cooked in cauldrons, eaten with corn wine at eight in the morning. An acquired taste.' },
    { n: 'The textile section',
      d: 'Cloth sold to local women for their own sewing, not souvenirs, which is worth watching.' },
    { n: 'Can Cau market',
      d: 'Twenty kilometres north on Saturday, smaller and even less visited.' },
    { n: 'The Hoang A Tuong palace',
      d: 'A 1920s opium-trade mansion in French-Chinese style in the middle of town.' }
  ],
  when: 'Sunday, arriving by seven. September to November and March to May for weather.',
  stay: 'One night, Saturday into Sunday.',
  move: 'Three hours from Sapa, or two and a half from Lao Cai. Buses and private cars.',
  eat: 'The market food area, and pho at the guesthouses.'
},

'SAP-fansipan': {
  intro: [
    'Fansipan is the highest mountain in Vietnam and in mainland Southeast Asia at three thousand one hundred and forty-seven metres, in the Hoang Lien range just southwest of Sapa. The name is a corruption of Hua Xi Pan, which in a local language means the great rock that sits precariously.',
    'Until 2016 the only way up was a two or three day walk from Tram Ton or Sin Chai through bamboo and cloud forest, which is still available and is still the proper way to do it. Then a cable car opened: fifteen minutes, three thousand metres of horizontal travel, fourteen hundred of vertical, and a world record for both when it was built.',
    'At the top there is now a temple complex, a twenty-two-metre bronze Buddha, a funicular and six hundred steps to the actual summit marker. The view, when there is one, takes in the whole range into China, and the summit is in cloud a great deal of the time, particularly from November to March.'
  ],
  see: [
    { n: 'The two-day walk',
      d: 'From Tram Ton through bamboo and cloud forest, with a night in a camp. Still the proper route.' },
    { n: 'The cable car',
      d: 'Fifteen minutes, fourteen hundred metres of ascent, a world record when it opened in 2016.' },
    { n: 'The summit marker',
      d: 'Six hundred steps above the cable car station, or a funicular if the steps are too much.' },
    { n: 'The temple complex',
      d: 'Built at the top from 2016, with a twenty-two-metre bronze Buddha and several halls.' },
    { n: 'The cloud',
      d: 'On the summit much of the time, especially November to March. Check before buying a ticket.' },
    { n: 'The cloud forest',
      d: 'On the walking route, mossy and dripping, which the cable car passes over in a minute.' }
  ],
  when: 'September to November and March to May for the clearest summits.',
  stay: 'Half a day by cable car, or three days on foot.',
  move: 'Cable car from Sapa town via a short mountain train. Walking routes from Tram Ton.',
  eat: 'Restaurants at both cable car stations. Carry food on the walking route.'
},

'SAP-ta-van': {
  intro: [
    'Ta Van is a Giay village in the Muong Hoa valley about ten kilometres from Sapa, and it is where most people walking down the valley spend the night. It sits on the stream with terraces climbing behind it, and it has perhaps thirty homestays among a working farming village.',
    'The Giay are a smaller group than the Hmong or Dao, Tai-speaking, and traditionally lowland rice farmers who moved into these valleys; their houses are wooden, on the ground rather than on stilts, and the dress is plainer than the Hmong. Black Hmong and Red Dao families also live in and around the village.',
    'The homestays are family houses with mattresses, nets and a shared bathroom, and dinner is cooked and eaten with the household. The stream below has swimming pools in the warmer months, and walking on from here to Ban Ho and Thanh Phu takes you into the valley sections almost nobody reaches.'
  ],
  see: [
    { n: 'The homestays',
      d: 'Thirty-odd family houses, with dinner cooked and eaten with the household. The reason to stay.' },
    { n: 'The terraces above the village',
      d: 'Climbing the valley sides, gold in late September and flooded in late May.' },
    { n: 'The stream',
      d: 'Below the village, with pools to swim in from about April to September.' },
    { n: 'Walking on to Ban Ho',
      d: 'A further five hours down the valley into sections almost nobody walks.' },
    { n: 'The ancient rock field',
      d: 'Between here and Lao Chai: carved boulders of unknown date on the valley floor.' },
    { n: 'The Giay',
      d: 'A smaller Tai-speaking group with their own language and houses, distinct from the Hmong and Dao.' }
  ],
  when: 'September to November and March to May.',
  stay: 'One or two nights.',
  move: 'Walk down from Sapa in four or five hours, or a thirty-minute road transfer.',
  eat: 'Homestay dinners, communal, with rice wine. Better than anything in Sapa town.'
},

'SAP-y-ty': {
  intro: [
    'Y Ty is a commune in Bat Xat district at about two thousand metres, right on the Chinese border, and it is what Sapa was thirty years ago. The population is mostly Ha Nhi, a group of a few thousand people in Vietnam, who build round-cornered houses of rammed earth with thick walls and small windows against the cold.',
    'The attraction is cloud. Y Ty sits high enough and in the right position that in the autumn and winter a sea of cloud fills the valleys below the village, and from the ridge above you look across white to the ridgelines of China. September to April is the season and dawn is the hour.',
    'There are terraces too, at Lao Chai and Thien Sinh on the way in, which turn gold in September, and a border market at A Lu. The road from Lao Cai takes about three hours and has improved considerably; homestays have appeared in the last few years and there are now perhaps a dozen. It remains very quiet.'
  ],
  see: [
    { n: 'The sea of cloud',
      d: 'Filling the valleys below the village at dawn from September to April. The reason to come.' },
    { n: 'The Ha Nhi houses',
      d: 'Rammed earth with rounded corners, thick walls and small windows, built against the altitude.' },
    { n: 'The terraces at Thien Sinh',
      d: 'On the road in, gold in late September, with the border river at the bottom.' },
    { n: 'Lao Than',
      d: 'A peak of about twenty-eight hundred metres nearby, climbed in a day with a guide, above the cloud.' },
    { n: 'The A Lu market',
      d: 'Saturdays, small, Ha Nhi and Hmong, and entirely local.' },
    { n: 'How few people come',
      d: 'A dozen homestays and almost no foreign visitors. This is the main argument for the drive.' }
  ],
  when: 'September to April for cloud. Late September for the terraces. It is genuinely cold in winter.',
  stay: 'Two nights.',
  move: 'Three hours from Lao Cai or four from Sapa on mountain roads. Motorbike or private car.',
  eat: 'Homestay cooking, with a lot of pork, maize wine and whatever is in season.'
},

'SAP-khau-pha': {
  intro: [
    'Khau Pha is the pass between Van Chan and Mu Cang Chai in Yen Bai province, about thirty kilometres of road climbing to around sixteen hundred metres, and it is one of the four great passes of the northwest. The name means horn of the sky in Thai, which is what it looks like from below.',
    'The road runs along a ridge with terraced rice on both sides falling away into valleys that are usually holding cloud in the morning, and the Lim Mong and Lim Thai villages below it are Hmong. In late September the terraces on the pass itself turn gold, and the combination of that with the cloud and the drop is the best of the northwest in one place.',
    'It is also the main paragliding site in Vietnam. The Vietnam Wings festival runs here each September, launching from the top of the pass over the terraces, with tandem flights available for anybody. The road surface is reasonable and the switchbacks are long rather than tight, which makes it a good first mountain pass.'
  ],
  see: [
    { n: 'The pass road',
      d: 'Thirty kilometres to sixteen hundred metres, with terraces on both sides and cloud in the valleys.' },
    { n: 'Paragliding',
      d: 'The main site in Vietnam, with a festival in September and tandem flights over the terraces.' },
    { n: 'Lim Mong',
      d: 'A Hmong village below the pass, down a steep track, with terracing all round it.' },
    { n: 'Late September',
      d: 'Gold terraces, morning cloud and the drop, all at once. The best fortnight on this road.' },
    { n: 'The viewpoint at the top',
      d: 'With cafes, and the whole of the Tu Le valley below.' },
    { n: 'Tu Le',
      d: 'At the eastern foot, a Thai village known for its sticky rice, which is sold at the roadside.' }
  ],
  when: 'Late September for the terraces and the paragliding festival.',
  stay: 'Half a day, as part of the ride to Mu Cang Chai.',
  move: 'Between Tu Le and Mu Cang Chai on the QL32. Motorbike or car.',
  eat: 'Sticky rice and grilled stream fish at the roadside stalls in Tu Le.'
},

'SAP-mai-chau': {
  intro: [
    'Mai Chau is a flat valley about a hundred and forty kilometres southwest of Hanoi, surrounded by limestone hills, with White Thai villages on the floor of it. It is the closest proper rural valley to the capital and it has been taking visitors for about thirty years, which has made it comfortable rather than remote.',
    'The villages, Lac and Pom Coong above all, are stilt houses of wood with the living space upstairs and a weaving loom under most of them. Homestays are in those houses, with mattresses on the polished wooden floor and dinner downstairs, and the families still weave and still farm. There is also a good deal of performance laid on for groups, which you can take or leave.',
    'The valley floor is flat and the cycling is easy, which is the main activity: lanes between paddy fields, through other villages, out to the caves in the hillsides. It is not the most dramatic part of the north and it is the easiest, and for a two-night trip out of Hanoi it works well.'
  ],
  see: [
    { n: 'Cycling the valley',
      d: 'Flat lanes between paddy and villages, with bikes at every homestay. The thing to do here.' },
    { n: 'Lac and Pom Coong',
      d: 'White Thai stilt villages with homestays, looms under the houses and working farms around them.' },
    { n: 'The Thung Khe pass',
      d: 'On the road in, with a viewpoint over the valley and stalls selling grilled corn and sticky rice.' },
    { n: 'Chieu cave',
      d: 'Up twelve hundred steps in the hillside above Lac, with formations and the valley from the mouth.' },
    { n: 'Hang Kia and Pa Co',
      d: 'Hmong villages in the hills above the valley, with a Sunday market and far fewer visitors.' },
    { n: 'The weaving',
      d: 'Looms under most houses, producing cloth that is actually sold rather than demonstrated.' }
  ],
  when: 'September to November and March to May. The paddy is green in July and gold in late September.',
  stay: 'Two nights.',
  move: 'Three and a half hours from Hanoi by bus or private car.',
  eat: 'Homestay dinners: grilled pork, bamboo shoots, sticky rice in bamboo and rice wine.'
},

'SAP-cat-cat': {
  intro: [
    'Cat Cat is a Black Hmong village two kilometres downhill from Sapa, and it is the easiest village to reach and the most heavily visited. A paved path with steps descends through it to a waterfall at the bottom, and there is a ticket booth at the top.',
    'What that means in practice is that the village has largely become a commercial street: stalls selling textiles and souvenirs, costume hire for photographs, cafes, and a certain amount of staged activity. The houses are real and people live in them, and the arrangement is openly transactional.',
    'The honest recommendation is to walk through it on the way to somewhere else rather than treating it as the destination. The path continues down to the valley floor and on towards Sin Chai and Lao Chai, and within twenty minutes of leaving Cat Cat you are in villages with nothing laid on at all. The waterfall at the bottom is pleasant and the hydroelectric plant beside it is French, from 1925.'
  ],
  see: [
    { n: 'Walking through and on',
      d: 'The path continues to the valley floor and towards Sin Chai and Lao Chai, where nothing is staged.' },
    { n: 'The waterfall',
      d: 'At the bottom of the village, with a French hydroelectric plant from 1925 beside it.' },
    { n: 'The houses themselves',
      d: 'Black Hmong, wooden, with the roofs weighted by stones, and genuinely lived in.' },
    { n: 'The hemp weaving',
      d: 'Demonstrated throughout, and the indigo dyeing is real even where the setting is arranged.' },
    { n: 'Sin Chai',
      d: 'Four kilometres further, a larger Black Hmong village with no ticket booth and no stalls.' },
    { n: 'Going early',
      d: 'Before nine, when the stalls are still opening and the path is empty.' }
  ],
  when: 'September to November and March to May.',
  stay: 'An hour and a half, or longer if you walk on.',
  move: 'Two kilometres downhill from Sapa. Walk down and take a motorbike taxi back up.',
  eat: 'Cafes in the village, and better in Sapa.'
},

'SGN-war-remnants': {
  intro: [
    'The War Remnants Museum is the most visited museum in Vietnam and the most difficult. It opened in September 1975 as the Exhibition House for American and Puppet Crimes, became the Exhibition House for Crimes of War and Aggression, and took its present name in 1995 when relations with the United States were normalised.',
    'It makes no attempt at neutrality and does not claim to. The strongest material is photographic: the Requiem exhibition, assembled by Tim Page from the work of one hundred and thirty-four photographers of all nationalities killed covering the wars in Indochina, and a floor on the effects of Agent Orange and other defoliants that includes photographs of children born with severe deformities and preserved foetuses.',
    'There is also a courtyard of captured American aircraft, tanks and artillery, and a reconstruction of the tiger cages from Con Dao. Nothing here covers what happened after 1975, and the Vietnamese conduct of the war goes largely unexamined, which is a limitation worth holding in mind. It is still essential, and most people need a coffee afterwards.'
  ],
  see: [
    { n: 'Requiem',
      d: 'Work by 134 photographers of all nationalities killed covering Indochina, assembled by Tim Page.' },
    { n: 'The Agent Orange floor',
      d: 'On the defoliant campaign and its effects across generations. Genuinely hard to look at.' },
    { n: 'The courtyard',
      d: 'Captured aircraft, tanks, a Chinook and artillery, outside and free to walk round.' },
    { n: 'The tiger cage reconstruction',
      d: 'Of the Con Dao cells, in the grounds, with the dimensions as they were.' },
    { n: 'The international protest room',
      d: 'On the global anti-war movement, with material from a dozen countries.' },
    { n: 'What is missing',
      d: 'Nothing on the post-1975 period and little on Vietnamese conduct. Worth knowing going in.' }
  ],
  when: 'Any time. Open daily. Allow recovery time afterwards.',
  stay: 'Two hours.',
  move: 'On Vo Van Tan in District 3, fifteen minutes on foot from the Reunification Palace.',
  eat: 'Cafes on Vo Van Tan, and the District 3 food streets nearby.'
},

'SGN-cu-chi': {
  intro: [
    'The Cu Chi tunnels are about forty kilometres northwest of Saigon, and at their fullest extent the network in this district ran to something like two hundred and fifty kilometres on up to three levels, with sleeping quarters, kitchens, field hospitals, weapons workshops and command posts.',
    'They were dug by hand from the late 1940s against the French and vastly extended against the Americans, and the district was bombed and defoliated more heavily than almost anywhere in the war. Living in them meant malaria, dysentery, snakes, ants and very little air; the casualty rate among the tunnel population was enormous.',
    'Two sections are open, Ben Dinh and Ben Duoc. Ben Dinh is closer, busier and more heavily presented; Ben Duoc is further, larger and has fewer groups. Sections of tunnel have been widened for visitors, which is worth knowing: the originals are about eighty centimetres by sixty, and the demonstration booby traps and the firing range are both part of the standard visit.'
  ],
  see: [
    { n: 'Going into a tunnel',
      d: 'Widened sections of thirty to a hundred metres. The original dimensions are shown separately.' },
    { n: 'Ben Duoc rather than Ben Dinh',
      d: 'Further out, larger, with fewer groups and a more substantial memorial complex.' },
    { n: 'The booby traps',
      d: 'Demonstrated on the surface circuit, and the most sobering part of the visit.' },
    { n: 'The kitchen and hospital',
      d: 'Reconstructed underground, with the smoke dispersal system that kept the kitchens hidden.' },
    { n: 'The entrances',
      d: 'Trapdoors a foot square under leaf litter, which the guides demonstrate and most people cannot use.' },
    { n: 'Vinh Moc as a comparison',
      d: 'In Quang Tri, a civilian village tunnel system, unwidened, and arguably the better visit.' }
  ],
  when: 'December to April. Mornings, before the heat and the coaches.',
  stay: 'Half a day including travel.',
  move: 'Forty to seventy kilometres northwest of Saigon. Organised trips, or a boat up the Saigon river.',
  eat: 'Cassava and tea at the site, which is what the tunnel population lived on.'
},

'SGN-cho-lon': {
  intro: [
    'Cho Lon means big market, and it is the Chinese quarter of Saigon, covering most of District 5 and parts of 6 and 11. It was founded in 1778 by Chinese refugees displaced from Bien Hoa and became a city in its own right before Saigon absorbed it, and it is still the largest Chinatown in Vietnam.',
    'The population is Hoa, Chinese Vietnamese, mostly Cantonese and Teochew in origin, and the quarter runs on wholesale trade: herbs, dried goods, fabric, hardware and temple supplies, by the sack and the crate. Binh Tay market is the commercial centre and Hai Thuong Lan Ong street is the traditional medicine street, which smells extraordinary.',
    'The temples are the reason to walk it. Thien Hau, to the sea goddess, is the most important and the most atmospheric, with spirals of incense hanging from the roof beams. Several others, Quan Am, Nghia An and Ong Bon, are within a few streets, each built by a different Chinese language group as its own assembly hall and temple.'
  ],
  see: [
    { n: 'Thien Hau temple',
      d: 'To the sea goddess, from 1760, with incense spirals hanging in the roof. The best in the quarter.' },
    { n: 'Hai Thuong Lan Ong street',
      d: 'The traditional medicine street, with sacks of dried herbs and roots in every shopfront.' },
    { n: 'Binh Tay market',
      d: 'The 1928 wholesale market, built by a Chinese merchant, with a clock tower and a courtyard.' },
    { n: 'Quan Am pagoda',
      d: 'From the early 1800s, Cantonese, with roof ceramics and gilt woodwork in good condition.' },
    { n: 'The food',
      d: 'Cantonese and Teochew: roast duck, wonton noodles, herbal soups and dim sum.' },
    { n: 'Walking it',
      d: 'The temples are within a few streets of each other and the quarter only works on foot.' }
  ],
  when: 'Any time. Lunar New Year and the Mid-Autumn Festival are both substantial here.',
  stay: 'Half a day.',
  move: 'Five kilometres west of District 1. Grab, taxi, or bus 1 from Ben Thanh.',
  eat: 'Wonton noodles, roast duck and Teochew congee. Some of the best eating in the city.'
},

'SGN-reunification-palace': {
  intro: [
    'The Reunification Palace was the residence and workplace of the president of South Vietnam, built between 1962 and 1966 on the site of the French Norodom Palace after the previous building was bombed by two of its own air force pilots. It is a complete and intact piece of 1960s modernism and that is most of its interest.',
    'The architect was Ngo Viet Thu, the first Vietnamese winner of the Grand Prix de Rome, and the building is organised around light wells and screens with a brise-soleil of concrete across the front. The state rooms, the president’s office, the cabinet room, the banqueting hall and the private quarters are all preserved with their original furniture, and nothing has been modernised.',
    'In the basement are the command bunker, the telecommunications centre with its 1960s radio equipment, and the war room with its maps still on the wall. On 30 April 1975 a North Vietnamese tank came through the front gates and the war ended in the room upstairs; two of the tanks are now parked on the lawn.'
  ],
  see: [
    { n: 'The basement bunker',
      d: 'Command centre, radio room and war room with the maps still up. The best part of the building.' },
    { n: 'The state rooms',
      d: 'Banqueting hall, cabinet room and presidential office, with the original 1960s furniture.' },
    { n: 'The architecture',
      d: 'Ngo Viet Thu’s 1966 modernism, with concrete screens and light wells. Entirely intact.' },
    { n: 'The tanks on the lawn',
      d: 'Two of the type that came through the gates on 30 April 1975.' },
    { n: 'The private quarters',
      d: 'The presidential family’s rooms upstairs, including a cinema and a card room.' },
    { n: 'The roof helipad',
      d: 'With a helicopter, and a red circle marking where a 1962 bomb from the air force landed.' }
  ],
  when: 'Any time. Open daily with a midday break.',
  stay: 'Two hours.',
  move: 'Central District 1, ten minutes on foot from the cathedral and the post office.',
  eat: 'Cafes on Nam Ky Khoi Nghia, and the District 3 food streets ten minutes away.'
},

'SGN-notre-dame-saigon': {
  intro: [
    'Notre-Dame Cathedral Basilica was built between 1877 and 1880 on the main axis of the French colonial city, in a neo-Romanesque style, with every brick imported from Marseille and the stained glass from Chartres. The bricks were never rendered and have not faded, which is why the building is still the particular red it is.',
    'The twin spires were added in 1895, bringing it to just under sixty metres, and the six bells in them weigh about twenty-nine tonnes between them. The glass did not survive the war and most of what is there now is replacement.',
    'The cathedral has been under restoration since 2017, which was expected to take three years and has taken considerably longer; the scaffolding and the sheeting have been up for years and the interior has been closed for much of that. It is still worth walking to, because it anchors the colonial quarter along with the post office next door, and the square in front of it is the centre of the city.'
  ],
  see: [
    { n: 'The brickwork',
      d: 'Imported from Marseille, never rendered, and still the original colour after a hundred and forty years.' },
    { n: 'The square',
      d: 'With the post office next door and the Virgin statue in front, which is the centre of the city.' },
    { n: 'The restoration',
      d: 'Ongoing since 2017 and much delayed, so the exterior is sheeted and the interior often closed.' },
    { n: 'The Central Post Office',
      d: 'Beside it, from 1891, with its original interior intact. Go in there instead if the cathedral is shut.' },
    { n: 'Book Street',
      d: 'Nguyen Van Binh, immediately alongside, pedestrianised and lined with bookshops and cafes.' },
    { n: 'Sunday mass',
      d: 'Still held, in Vietnamese and English, and the congregation fills the square.' }
  ],
  when: 'Any time. Check whether the interior is open before planning around it.',
  stay: 'Half an hour.',
  move: 'Central District 1 on Han Thuyen. Walkable from everything in the quarter.',
  eat: 'Book Street cafes alongside, and banh mi carts on Nguyen Du.'
},

'SGN-central-post-office': {
  intro: [
    'The Central Post Office was built between 1886 and 1891 next to the cathedral, and it is still a working post office, which is the thing that makes it worth going in. The design is usually credited to Gustave Eiffel, which is almost certainly wrong; it was by Villedieu and Foulhoux, though the iron roof structure is in the Eiffel manner.',
    'The interior is a single great hall with a vaulted iron and glass roof, green painted ironwork, tiled floor, wooden telephone booths down one side and two enormous painted maps on the end walls: one of southern Vietnam and Cambodia in 1892, the other of the telegraph lines of Saigon and its surroundings.',
    'A portrait of Ho Chi Minh hangs at the far end over the counters. For many years there was a letter writer working at a desk in the hall, Duong Van Ngo, who wrote and translated correspondence for people for decades until he retired in 2021 in his nineties; his desk is still marked.'
  ],
  see: [
    { n: 'The hall',
      d: 'A single vaulted space in iron and glass, still a working post office with counters down both sides.' },
    { n: 'The painted maps',
      d: 'On the end walls, from 1892: southern Vietnam and Cambodia, and the Saigon telegraph lines.' },
    { n: 'The telephone booths',
      d: 'Wooden, from the colonial period, down one side of the hall.' },
    { n: 'The letter writer’s desk',
      d: 'Duong Van Ngo wrote and translated letters here for decades until he retired in 2021.' },
    { n: 'Actually posting something',
      d: 'It works. Buying a stamp and sending a card from the counter is the way to use the building.' },
    { n: 'Book Street',
      d: 'Immediately beside it, pedestrianised, with bookshops and good coffee.' }
  ],
  when: 'Any time. Open seven days, closing in the early evening.',
  stay: 'Half an hour.',
  move: 'Beside the cathedral on Cong Xa Paris in District 1.',
  eat: 'Book Street cafes next door.'
},

'SGN-ben-thanh': {
  intro: [
    'Ben Thanh is the central market of Saigon, in its current building since 1914, with a clock tower on the southern entrance that has become the city’s shorthand image. The market it replaced stood by the river, and the name means river bank fort.',
    'It is now largely a tourist market. The outer aisles sell lacquerware, T-shirts, coffee, bags and souvenirs at prices that start at several times what they should be, and bargaining hard is expected rather than rude. Vendors can be insistent, and physically steering people towards a stall is common.',
    'The interior is better. The food court in the middle does a wide spread of Vietnamese dishes to a reasonable standard and is a good place to try several things at once, and the fresh produce, dried goods and flower sections at the back are a working market serving the neighbourhood. The night market that sets up on the surrounding streets after the building closes is better value than the inside.'
  ],
  see: [
    { n: 'The food court',
      d: 'In the middle, with a wide spread of dishes at reasonable prices. The best part of the market.' },
    { n: 'The produce and dried goods sections',
      d: 'At the back, which is a working market for the neighbourhood rather than for visitors.' },
    { n: 'The night market',
      d: 'On the surrounding streets after the building closes at six, with better prices than inside.' },
    { n: 'The clock tower',
      d: 'From 1914, on the southern entrance, and the image the city uses for itself.' },
    { n: 'Bargaining',
      d: 'Expected. Start at about a third and be prepared to walk away.' },
    { n: 'Binh Tay instead',
      d: 'In Cho Lon, a wholesale market with no tourist trade, if you want the real thing.' }
  ],
  when: 'Any time. The building runs roughly six to six, the night market after that.',
  stay: 'An hour and a half.',
  move: 'Central District 1, above the Ben Thanh metro station.',
  eat: 'The food court inside, and the street stalls on Phan Chu Trinh along the side.'
},

'SGN-saigon-street-food': {
  intro: [
    'Saigon eats on the street, and the food is different from Hanoi’s in ways that are consistent: sweeter, more herbs, more sugar in the broth, more chilli on the side, and southern dishes that have no northern equivalent. Most of it is cooked on one burner by a person who makes one thing.',
    'The dishes to find are banh mi, which is better here than anywhere because the baguette is lighter and the fillings more generous; com tam, broken rice with grilled pork, a fried egg and pickles, which is the city’s own breakfast and lunch; banh xeo, a turmeric crepe folded over pork and shrimp and eaten wrapped in lettuce; and hu tieu, a clear pork noodle soup of Chinese descent.',
    'The way to do it is district by district on foot. District 1 is convenient and priced accordingly; District 3 around Vo Van Tan and Nguyen Thien Thuat is where the city actually eats; District 4 is the seafood and snail district; and Cho Lon in District 5 is Cantonese and Teochew. Anywhere with small plastic stools and one dish on the sign is a reasonable bet.'
  ],
  see: [
    { n: 'Com tam',
      d: 'Broken rice with grilled pork, egg and pickles. The city’s own dish, eaten morning and midday.' },
    { n: 'Banh mi',
      d: 'Better here than anywhere, with a lighter baguette. Huynh Hoa and Hoa Ma are the standards.' },
    { n: 'District 4 for snails',
      d: 'Oc, meaning shellfish and snails, cooked a dozen ways on Vinh Khanh street in the evening.' },
    { n: 'Banh xeo',
      d: 'A turmeric crepe over pork and shrimp, wrapped in lettuce and herbs. Bay Muoi Bay is the one.' },
    { n: 'District 3',
      d: 'Around Vo Van Tan and Nguyen Thien Thuat, which is where the city eats rather than visitors.' },
    { n: 'The plastic stool rule',
      d: 'Small stools, one dish on the sign, a queue of locals. This is reliably a good sign.' }
  ],
  when: 'Any time. Com tam in the morning, snails after seven in the evening.',
  stay: 'Several meals a day.',
  move: 'On foot within a district, Grab bike between them.',
  eat: 'Com tam, banh mi, banh xeo, hu tieu, oc, and ca phe sua da to finish.'
},

'SGN-jade-emperor': {
  intro: [
    'Chua Ngoc Hoang, the Jade Emperor Pagoda, was built in 1909 by the Cantonese community in what is now District 1, and it is the most atmospheric temple in the city. It is Taoist rather than Buddhist in origin, dedicated to the Jade Emperor, the ruler of heaven in Chinese cosmology, and it is dark, crowded and thick with smoke.',
    'The main hall holds the Jade Emperor himself behind an altar with his generals, and the woodcarving and papier-mache figures throughout are nineteenth and early twentieth century. The left-hand chamber is the Hall of Ten Hells, with carved wooden panels showing the punishments in detail, which is the most memorable room in the building.',
    'Another chamber holds Kim Hoa, the goddess of fertility, surrounded by dozens of small figures representing children, where women come to pray for a child and tie ribbons when one arrives. Barack Obama visited in 2016, which the temple notes without making much of. There is a turtle pond in the courtyard.'
  ],
  see: [
    { n: 'The Hall of Ten Hells',
      d: 'Carved wooden panels showing each punishment in detail. The most striking room in the temple.' },
    { n: 'The Jade Emperor',
      d: 'In the main hall behind his generals, in heavy smoke, with the original papier-mache figures.' },
    { n: 'The fertility chamber',
      d: 'Kim Hoa surrounded by small figures, with ribbons tied by women whose prayers were answered.' },
    { n: 'The woodcarving',
      d: 'Throughout, nineteenth and early twentieth century, and in remarkably good condition.' },
    { n: 'The turtle pond',
      d: 'In the courtyard, full of them, released by worshippers over the decades.' },
    { n: 'The smoke',
      d: 'Genuinely thick. Not the place to go if that is a problem.' }
  ],
  when: 'Any time. The first and fifteenth of the lunar month are the busiest and most interesting.',
  stay: 'An hour.',
  move: 'On Mai Thi Luu in District 1, north of the centre. Grab or a twenty-minute walk.',
  eat: 'Cafes on Dien Bien Phu nearby.'
},

'SGN-district-3': {
  intro: [
    'District 3 is immediately northwest of District 1 and it is where the city lives rather than where it shows itself. The French laid out part of it as a residential quarter, so there are villa streets with tamarinds, alongside dense alleys, markets and the best concentration of street food in Saigon.',
    'The Vinh Nghiem and Xa Loi pagodas are here, as is the War Remnants Museum, and the villa stretch along Tu Xuong and Ngo Thoi Nhiem holds some good colonial houses still in use. Ho Con Rua, the Turtle Lake roundabout, is a 1960s concrete structure that is the district’s evening gathering point, with stalls round the outside.',
    'The food is the real argument. Nguyen Thien Thuat and the alleys off Vo Van Tan and Cao Thang do com tam, banh canh, bun thit nuong and hu tieu at prices and standards that District 1 does not match, and the coffee culture here, with hundreds of small independent places in converted houses, is the best in the city.'
  ],
  see: [
    { n: 'The food streets',
      d: 'Nguyen Thien Thuat, Cao Thang and the alleys off Vo Van Tan. The best eating in Saigon.' },
    { n: 'Ho Con Rua',
      d: 'The Turtle Lake roundabout, a 1960s concrete structure where the district gathers in the evening.' },
    { n: 'The villa streets',
      d: 'Tu Xuong and Ngo Thoi Nhiem, with colonial houses under tamarinds, still in use.' },
    { n: 'The coffee',
      d: 'Hundreds of small independent places in converted houses and apartments. The best scene in the city.' },
    { n: 'Xa Loi pagoda',
      d: 'From 1956, where the 1963 raids on Buddhist clergy began, which precipitated the Diem coup.' },
    { n: 'The alleys',
      d: 'Behind the main streets, where most of the district actually lives and most of the food is.' }
  ],
  when: 'Any time. Evenings for the food and the lake.',
  stay: 'An evening, repeatedly.',
  move: 'Immediately northwest of District 1. Walkable from the centre, or a short Grab ride.',
  eat: 'Com tam, bun thit nuong, banh canh and coffee in a converted apartment.'
},

'SGN-thien-hau': {
  intro: [
    'Thien Hau is the most important temple in Cho Lon and the best single building in it. It was built around 1760 by Cantonese immigrants and dedicated to Mazu, the sea goddess who protects sailors, which is the obvious choice for a community that arrived by boat.',
    'The roof is the thing to look at. Along the ridge runs a ceramic frieze made in Guangdong in the nineteenth century and shipped here, showing figures, buildings and processions in miniature, and it is one of the finest pieces of Chinese roof ceramic outside China. The courtyard is open to the sky so that incense smoke can leave, which is also how the light gets in.',
    'Inside, the hall is hung with huge spirals of coiled incense suspended from the beams, lit and left to burn for weeks, with the donor’s name on a card attached to each. The main altar holds a wooden Mazu figure carried from Guangzhou, and the side altars hold the fertility goddess and the god of wealth, which get most of the traffic.'
  ],
  see: [
    { n: 'The roof frieze',
      d: 'Nineteenth-century Guangdong ceramic along the ridge, among the best outside China. Look up.' },
    { n: 'The incense spirals',
      d: 'Coiled and hung from the beams, burning for weeks, with the donor’s name on each.' },
    { n: 'The Mazu figure',
      d: 'Carried from Guangzhou by the founding community, on the main altar.' },
    { n: 'The open courtyard',
      d: 'Unroofed so the smoke can leave, which is also what gives the hall its light.' },
    { n: 'The Mazu festival',
      d: 'Twenty-third day of the third lunar month, when the goddess is paraded and the quarter fills.' },
    { n: 'The other temples nearby',
      d: 'Quan Am, Nghia An and Ong Bon, each built by a different Chinese language group, all within a few streets.' }
  ],
  when: 'Any time. The first and fifteenth of the lunar month are busiest.',
  stay: 'Forty minutes.',
  move: 'On Nguyen Trai in District 5, in the middle of Cho Lon.',
  eat: 'Cantonese and Teochew food in the surrounding streets.'
},

'SGN-fine-arts-museum': {
  intro: [
    'The Fine Arts Museum occupies a 1929 mansion built for Hua Bon Hoa, a Chinese Vietnamese businessman who was one of the richest men in colonial Saigon, and the building is at least as interesting as the collection. It is three storeys in a French-Chinese hybrid with tiled floors, an internal courtyard, stained glass and the first lift installed in the city.',
    'The collection runs over three buildings. The ground floor is contemporary and rotating; the upper floors hold twentieth-century Vietnamese painting, which is the real strength: lacquer painting, which Vietnamese artists developed into a fine-art medium from the 1930s, and silk painting, plus a substantial body of wartime sketches made in the field.',
    'A separate building holds Cham, Oc Eo and Khmer sculpture, including Funan-period material from the delta that is hard to see elsewhere. The house itself is also the subject of a well-known Saigon ghost story about the owner’s daughter, which the staff will tell you if you ask.'
  ],
  see: [
    { n: 'The lacquer paintings',
      d: 'Vietnamese artists turned lacquer into a fine-art medium from the 1930s. The collection’s strength.' },
    { n: 'The wartime sketches',
      d: 'Made in the field by artists attached to units, in pencil and watercolour. Remarkable material.' },
    { n: 'The building',
      d: 'A 1929 merchant mansion with tiled floors, stained glass, a courtyard and the city’s first lift.' },
    { n: 'The Oc Eo sculpture',
      d: 'Funan-period material from the delta, first to seventh century, which is rarely displayed anywhere.' },
    { n: 'The silk paintings',
      d: 'A distinctively Vietnamese twentieth-century form, with the best examples on the second floor.' },
    { n: 'The ghost story',
      d: 'About the owner’s daughter, attached to this house, and well known across the city.' }
  ],
  when: 'Any time. Closed some Mondays. A good option in rain.',
  stay: 'Two hours.',
  move: 'On Pho Duc Chinh in District 1, near Ben Thanh market.',
  eat: 'Cafes on Pho Duc Chinh, and Ben Thanh food court five minutes away.'
},

'SGN-binh-tay': {
  intro: [
    'Binh Tay is the wholesale market of Cho Lon, built in 1928 by Quach Dam, a Teochew immigrant who arrived with nothing and made a fortune in hides and rice, and who paid for the whole building and gave it to the city. His statue stood in the courtyard and is now in the Fine Arts Museum.',
    'The building is the best market architecture in Vietnam: a square around a central courtyard, with a clock tower over the main entrance, curved tile roofs with dragon finials, and an internal arrangement that still works exactly as designed. It was restored between 2016 and 2018 and the work was well done.',
    'The trade is wholesale, which means sacks and crates rather than single items: dried seafood, fabric, hardware, kitchen equipment, plastic goods, temple supplies and confectionery. It is not set up for tourists at all, nobody will bother you, and the food court in the courtyard is one of the better cheap lunches in the city.'
  ],
  see: [
    { n: 'The building',
      d: 'From 1928, a square around a courtyard with a clock tower and dragon finials. Well restored.' },
    { n: 'The wholesale trade',
      d: 'Sacks and crates of dried seafood, fabric and hardware. Nobody will try to sell you a T-shirt.' },
    { n: 'The courtyard food court',
      d: 'Cheap, busy and entirely local, with Teochew and Cantonese dishes.' },
    { n: 'Quach Dam’s story',
      d: 'A Teochew immigrant who built and donated the market. His statue is now in the Fine Arts Museum.' },
    { n: 'The dried goods aisles',
      d: 'Seafood, mushrooms, herbs and roots in open sacks, which is the market at its best.' },
    { n: 'Going early',
      d: 'Six to nine in the morning, when the wholesale buying happens.' }
  ],
  when: 'Any time. Early morning for the trade.',
  stay: 'An hour and a half.',
  move: 'In District 6 at the far end of Cho Lon. Grab, or bus 1 from Ben Thanh.',
  eat: 'The courtyard food court, which is better and cheaper than anything in District 1.'
},

'SGN-bitexco': {
  intro: [
    'The Bitexco Financial Tower was finished in 2010, two hundred and sixty-two metres and sixty-eight floors, and for a few years it was the tallest building in Vietnam. It has a helipad cantilevered out of the fifty-second floor, which is the feature everybody notices and which has been used approximately twice.',
    'The Saigon Skydeck is on the forty-ninth floor, a circular viewing gallery with glass on all sides, and it gives you the whole city: the river curving round District 1, the delta flat to the south, the high-rise cluster of District 2 across the water, and the grid of the colonial centre below.',
    'The ticket is not cheap, and the standard advice is that the bar on the fifty-second floor charges about the same for a drink and puts you three floors higher. The Landmark 81 in Binh Thanh, finished in 2018 at four hundred and sixty-one metres, is now much taller and has its own observation deck, though the view from here of the river bend is the better composition.'
  ],
  see: [
    { n: 'The river bend',
      d: 'The Saigon river curving round District 1, which is the best thing in the view from here.' },
    { n: 'Sunset',
      d: 'Looking west over the colonial grid with the delta flat beyond it.' },
    { n: 'The 52nd floor bar',
      d: 'Three floors higher than the Skydeck, with a drink costing about what the ticket does.' },
    { n: 'The helipad',
      d: 'Cantilevered off the side of the building, visible from the street, and essentially never used.' },
    { n: 'Landmark 81',
      d: 'Taller, at 461 metres, with its own deck in Binh Thanh. A wider view and a worse composition.' },
    { n: 'The Skydeck telescopes',
      d: 'Free to use, with the main landmarks labelled, which helps make sense of the sprawl.' }
  ],
  when: 'Late afternoon into sunset. Clear days from December to April.',
  stay: 'An hour.',
  move: 'On Hai Trieu in District 1, by the river. Walkable from Ben Thanh and Nguyen Hue.',
  eat: 'The bar upstairs, or the restaurants along Nguyen Hue below.'
},

'SGN-bui-vien': {
  intro: [
    'Bui Vien and the streets around it, Pham Ngu Lao and De Tham, are the backpacker quarter of Saigon, and they have been since the early 1990s. It is a few blocks of cheap hotels, tour agencies, bars, massage shops, tattoo studios and street food, and Bui Vien itself closes to traffic on Friday and Saturday evenings.',
    'On those nights it is extremely loud. Bars put speakers on the pavement and compete, plastic stools fill the road, beer is sold by the bucket, and the whole street is shoulder to shoulder from nine until two. It is either exactly what you want or precisely what you came to Vietnam to avoid, and both positions are defensible.',
    'The practical value is real: this is where the cheapest beds, the open-tour buses, the visa agents and the laundry are, all within three blocks. The street food on the side alleys is good and cheap, and walking two streets away in any direction returns you to an ordinary Saigon neighbourhood almost immediately.'
  ],
  see: [
    { n: 'The weekend street closure',
      d: 'Friday and Saturday evenings, with the road full of stools and the bars competing on volume.' },
    { n: 'The practical infrastructure',
      d: 'Cheapest beds, bus bookings, visa agents and laundry, all within three blocks.' },
    { n: 'The alley food',
      d: 'On the side lanes off Bui Vien, which is much better and cheaper than the main strip.' },
    { n: 'Beer by the bucket',
      d: 'Sold on the pavement, which is the quarter’s economic model in one object.' },
    { n: 'Walking two streets out',
      d: 'In any direction, which puts you back in an ordinary neighbourhood immediately.' },
    { n: 'The quieter end',
      d: 'Pham Ngu Lao towards the park, which has the hostels without the sound system.' }
  ],
  when: 'Any time. Friday and Saturday for the full version, midweek for something survivable.',
  stay: 'A night out, or a base if the budget requires it.',
  move: 'District 1, ten minutes on foot from Ben Thanh market.',
  eat: 'The alleys off the main street, and com tam at the stalls at the eastern end.'
},

'SGN-nguyen-hue': {
  intro: [
    'Nguyen Hue was a canal, dug by the French from the river to the citadel and then filled in in 1887 to become a boulevard. In 2015 it was pedestrianised along its whole length from the People’s Committee building to the river, which gave the city a public square it had never had.',
    'It works. In the evening the whole street fills up: families, skateboarders, buskers, couples being photographed, and a great many people sitting on the granite. At the northern end is the former Hotel de Ville of 1908, now the People’s Committee headquarters, floodlit at night and closed to the public, with a statue of Ho Chi Minh in front of it.',
    'Halfway down on the eastern side is the Cafe Apartment, a 1960s residential block whose flats have become nine floors of individual cafes, which is the other reason to come. The street is also where Tet is celebrated, with a flower display running its whole length for about a week.'
  ],
  see: [
    { n: 'The evening',
      d: 'From about seven, when the whole street fills with families, skaters and buskers.' },
    { n: 'The Cafe Apartment',
      d: 'A 1960s block with a cafe in nearly every flat over nine floors. Halfway down on the east side.' },
    { n: 'The People’s Committee building',
      d: 'The 1908 Hotel de Ville at the top, floodlit at night, closed inside, and the best colonial facade in the city.' },
    { n: 'Tet',
      d: 'A flower display down the whole length for about a week, which the entire city comes to walk through.' },
    { n: 'The Opera House',
      d: 'A block east on Lam Son square, from 1900, with performances including the AO Show.' },
    { n: 'The river end',
      d: 'Where the boulevard meets the water, with the Bitexco tower above and boats going past.' }
  ],
  when: 'Any evening. Tet for the flower street, which is usually late January or February.',
  stay: 'An evening.',
  move: 'Central District 1, running from the People’s Committee building to the river.',
  eat: 'The Cafe Apartment for coffee, and the restaurants along both sides.'
},

'SGN-cafe-apartment': {
  intro: [
    'The Cafe Apartment is at 42 Nguyen Hue, a residential block built in the 1960s for government staff, which over the last decade has turned into nine floors of small independent cafes, bars, shops and studios, one or two per flat, each with a balcony over the boulevard.',
    'The building still has its original single lift, which charges a small fee and has a queue, and a staircase that most people end up using. Walking the whole thing floor by floor is the way to do it: every door is a different place, some of them a single room with four tables, and the balconies on the fourth to seventh floors have the best view of the street.',
    'Its future has been uncertain for years. The building is old, the fire safety arrangements have been repeatedly questioned by the city, and closure or redevelopment has been raised more than once; it remains open and busy. Several of the better specialty coffee roasters in Saigon have a room in here.'
  ],
  see: [
    { n: 'Walking every floor',
      d: 'Nine of them, with a different cafe behind nearly every door. The way to use the building.' },
    { n: 'The balconies',
      d: 'Fourth to seventh floors have the best view down Nguyen Hue, especially at dusk.' },
    { n: 'The lift',
      d: 'Original, single, with a small fee and a queue. The stairs are usually faster.' },
    { n: 'The specialty coffee',
      d: 'Several of the city’s better roasters have a room here. Ask for Vietnamese beans, not espresso.' },
    { n: 'The small rooms',
      d: 'Some are one flat with four tables, which is where the interesting places are.' },
    { n: 'Its precarious status',
      d: 'Fire safety and redevelopment have been raised repeatedly. It is open, and has been for years.' }
  ],
  when: 'Late afternoon into evening. Weekdays to avoid the lift queue.',
  stay: 'Two hours.',
  move: '42 Nguyen Hue, halfway down the pedestrianised boulevard in District 1.',
  eat: 'Coffee, and light food in most of the rooms.'
},

'SGN-can-gio': {
  intro: [
    'Can Gio is a mangrove biosphere reserve about fifty kilometres southeast of Saigon, at the mouth of the Saigon and Dong Nai rivers, and it is the reason the city has any green lung at all. It covers about seventy-five thousand hectares and it is entirely replanted.',
    'The original forest was destroyed by defoliant spraying during the war, which removed something like fifty-seven thousand hectares. Replanting began in 1978, largely by hand, and by 2000 it had recovered enough for UNESCO to designate it the first biosphere reserve in Vietnam. It is one of the more successful large-scale restorations anywhere.',
    'What is there now is forest, channels, mudflats, crab-eating macaques in numbers, a crocodile enclosure, a bat colony and a reconstructed Viet Cong base camp in the mangrove at Rung Sac. The reserve is visited mainly by Vietnamese day trippers and school groups; the boat trip through the channels and the base camp are the two things worth the drive.'
  ],
  see: [
    { n: 'The boat through the channels',
      d: 'Into the mangrove interior, which is the only way to see the forest properly.' },
    { n: 'Rung Sac base camp',
      d: 'A reconstructed Viet Cong camp in the mangrove, built on stilts, with the original tactics explained.' },
    { n: 'The restoration story',
      d: 'Fifty-seven thousand hectares defoliated and replanted by hand from 1978. The point of the place.' },
    { n: 'The macaques',
      d: 'Crab-eating, in large numbers, bold, and entirely willing to take your bag.' },
    { n: 'The bat colony',
      d: 'In the trees at Dam Doi, in numbers, best at dusk.' },
    { n: 'Monkey Island',
      d: 'The main visitor area, which is where the day trippers go and the macaques are most aggressive.' }
  ],
  when: 'December to April. The macaques are a problem in any month.',
  stay: 'A full day.',
  move: 'Fifty kilometres southeast of Saigon via the Binh Khanh ferry. Car or motorbike, or an organised trip.',
  eat: 'Seafood at Can Gio town on the coast, which is cheap and good.'
},

'SGN-ben-nghe': {
  intro: [
    'The Saigon river runs through the city in a series of tight bends, and it is both the reason the city exists and the part of it most visitors ignore. It was the route for everything that came in and out of Cochinchina, and the port facilities along it are still working upstream.',
    'There are three ways to be on it. Dinner cruises leave from the Bach Dang pier in District 1, which are variable and heavily aimed at groups; speedboats and water buses run as actual transport, with the Saigon Waterbus running a scheduled route up to Binh An for the price of a bus ticket; and private boats can be hired for the Cu Chi trip, which goes up the river instead of taking the road.',
    'The waterbus is the one to take. It is a commuter service rather than a tour, it goes through the bends past both the colonial waterfront and the new towers of District 2, and from the water the city is legible in a way that it is not from inside it. The Thu Thiem tunnel runs underneath, which was the largest in Southeast Asia when it opened in 2011.'
  ],
  see: [
    { n: 'The Saigon Waterbus',
      d: 'A scheduled commuter route up to Binh An for a bus fare, which is the best way onto the river.' },
    { n: 'The river bends',
      d: 'Tight enough that the city appears and disappears, with the old waterfront and the new towers in turn.' },
    { n: 'Bach Dang pier',
      d: 'In District 1, where the cruises and the waterbus leave, with a promenade along the front.' },
    { n: 'Going to Cu Chi by boat',
      d: 'Upriver instead of by road, which takes longer and is considerably more interesting.' },
    { n: 'Thu Thiem',
      d: 'Across the water: a new district on former marshland, with the city’s tallest buildings.' },
    { n: 'The working port',
      d: 'Upstream, with container and bulk traffic, which is visible from the waterbus.' }
  ],
  when: 'Any time. Late afternoon for the light on the water.',
  stay: 'Two hours on the waterbus.',
  move: 'Bach Dang pier on Ton Duc Thang in District 1.',
  eat: 'The promenade restaurants, or anywhere in District 1 afterwards.'
},

'SGN-vinh-nghiem': {
  intro: [
    'Vinh Nghiem is a large Buddhist pagoda in District 3, built between 1964 and 1971 and the first in Vietnam built in a Japanese style, which was a deliberate choice: the founding monks had studied in Japan and the design follows a Japanese temple plan with a seven-storey pagoda tower beside the main hall.',
    'The main hall is on an upper floor above a social and administrative level, which is unusual, and it holds a large gilded Buddha with Avalokitesvara and Mahasthamaprapta either side. The tower, at about forty metres, contains funerary urns on its upper floors and is not usually open.',
    'It is a working urban temple rather than a monument, which is the reason to come: on the first and fifteenth of each lunar month and during Vesak it is full of people, with chanting in the hall and a courtyard of food offerings. There is also a stone stupa in the grounds given by a Japanese Buddhist organisation, and a vegetarian canteen that serves a good cheap lunch.'
  ],
  see: [
    { n: 'The seven-storey tower',
      d: 'About forty metres, in Japanese style, holding funerary urns on the upper floors.' },
    { n: 'The main hall',
      d: 'On an upper floor, with a large gilded Buddha flanked by two bodhisattvas.' },
    { n: 'The lunar calendar days',
      d: 'First and fifteenth of each month, when the temple fills and the chanting runs for hours.' },
    { n: 'The Japanese design',
      d: 'A deliberate choice by founders who studied in Japan, and the first of its kind in Vietnam.' },
    { n: 'The vegetarian canteen',
      d: 'In the grounds, cheap, good, and open to anybody.' },
    { n: 'Vesak',
      d: 'The Buddha’s birthday in the fourth lunar month, when the temple and the street outside are full.' }
  ],
  when: 'Any time. The first and fifteenth of the lunar month, or Vesak, for the temple in use.',
  stay: 'Forty minutes.',
  move: 'On Nam Ky Khoi Nghia in District 3. Grab, or a twenty-minute walk from the Reunification Palace.',
  eat: 'The vegetarian canteen in the grounds.'
},

'HUE-imperial-citadel': {
  intro: [
    'Hue was the capital of Vietnam from 1802 to 1945 under the Nguyen dynasty, and the citadel is what they built: a walled city of ten square kilometres with a moat, twenty-four bastions and ten gates, laid out on Chinese geomantic principles with the Perfume River in front and Ngu Binh mountain behind as its screen.',
    'Inside the outer walls is the Imperial City, a second walled enclosure of about six hundred metres square, and inside that again was the Forbidden Purple City, which only the emperor, his family and the eunuchs could enter. The Ngo Mon gate, the Thai Hoa palace with its eighty ironwood columns, the Nine Dynastic Urns and the reading pavilion all survive.',
    'Much does not. The citadel was fought over for twenty-six days in the Tet Offensive of 1968, with the Imperial City held by North Vietnamese forces and retaken street by street, and of a hundred and sixty major buildings about ten survived intact. Restoration has been running since the UNESCO listing in 1993 and is visibly ongoing, with new work going up beside bare foundations.'
  ],
  see: [
    { n: 'Ngo Mon gate',
      d: 'The main entrance, with the Five Phoenix pavilion on top, from where the last emperor abdicated in 1945.' },
    { n: 'Thai Hoa palace',
      d: 'The throne hall, on eighty lacquered ironwood columns, which survived 1968 and has been restored.' },
    { n: 'The Nine Dynastic Urns',
      d: 'Cast between 1835 and 1837, each nearly two tonnes, with landscapes and objects in relief.' },
    { n: 'The Forbidden Purple City',
      d: 'Largely bare foundations after 1968, which is the clearest record of what the fighting did.' },
    { n: 'The Royal Theatre',
      d: 'Rebuilt, with short performances of court music, a UNESCO intangible heritage listing.' },
    { n: 'Truong San residence',
      d: 'Restored in the 2010s, with a lake and pavilions, in the quieter northwest of the enclosure.' }
  ],
  when: 'February to August. October to December is the wet season and Hue gets a great deal of rain.',
  stay: 'Half a day.',
  move: 'Across the Perfume River from the modern town. Walkable, or a cyclo for the citadel streets.',
  eat: 'Bun bo Hue in the streets inside the citadel walls, which is where the good shops are.'
},

'HUE-forbidden-purple-city': {
  intro: [
    'The Tu Cam Thanh, the Forbidden Purple City, was the innermost of the three enclosures at Hue, where the emperor actually lived, and entry was restricted to him, his wives and concubines, his immediate family and the eunuchs who served them. It held residences, kitchens, libraries, a theatre and gardens.',
    'Almost none of it is left. The 1968 fighting destroyed the great majority, and what you walk through now is a field of brick foundations, surviving doorframes, a few restored structures and a great deal of lawn, with signs showing what stood where. It is the emptiest part of the citadel and the most affecting.',
    'Two things do survive. The Thai Binh reading pavilion, built for Emperor Thieu Tri and restored, is a two-storey library pavilion with a mosaic facade and a small garden; and the Royal Theatre has been rebuilt on its original footprint. The rest is being reconstructed slowly, building by building, as funding allows, which means the site changes every few years.'
  ],
  see: [
    { n: 'The foundations',
      d: 'Brick outlines and doorframes across most of the enclosure, with signs for what stood on each.' },
    { n: 'Thai Binh reading pavilion',
      d: 'A two-storey library with a mosaic facade and a small garden. One of the few survivors.' },
    { n: 'The Royal Theatre',
      d: 'Rebuilt on its footprint, with daily performances of Nha Nhac court music.' },
    { n: 'The eunuchs’ quarters',
      d: 'Marked on the ground plan, which is a reminder of how the inner court actually functioned.' },
    { n: 'The restoration in progress',
      d: 'New buildings going up beside bare ground, which makes the scale of the loss legible.' },
    { n: 'The emptiness',
      d: 'The most affecting part of the citadel, precisely because so little of it is there.' }
  ],
  when: 'February to August. Early or late in the day; there is almost no shade.',
  stay: 'An hour within a citadel visit.',
  move: 'The innermost enclosure of the Imperial City, entered through the Imperial City gates.',
  eat: 'Nothing inside. The citadel streets outside have the best bun bo Hue in the city.'
},

'HUE-tomb-khai-dinh': {
  intro: [
    'Khai Dinh reigned from 1916 to 1925, was widely regarded as a French puppet, raised taxes by thirty per cent to pay for his tomb, and produced the strangest building in Vietnam. It took eleven years, from 1920 to 1931, and it is nothing like any other Nguyen tomb.',
    'The materials are concrete, iron and imported ceramic, and the style is a collision of Vietnamese, Chinese, Hindu and European Gothic with a dash of Baroque. It climbs a hillside in terraces blackened by weather, with a court of stone mandarins, elephants and horses, and an octagonal stele pavilion.',
    'The interior is the reason to come. The Thien Dinh palace at the top is covered, floor to ceiling, in mosaics of broken porcelain and glass forming dragons, flowers, landscapes and, on the ceiling, nine dragons in cloud painted by an artist who is said to have used his feet. A gilt bronze statue of the emperor sits over his remains, under a one-tonne concrete canopy that looks like fabric.'
  ],
  see: [
    { n: 'The Thien Dinh palace interior',
      d: 'Mosaics of broken porcelain and glass covering every surface. Unlike anything else in the country.' },
    { n: 'The nine dragons ceiling',
      d: 'Painted in cloud across the main chamber, reportedly by an artist using his feet.' },
    { n: 'The gilt statue',
      d: 'Life size, over his remains, under a concrete canopy carved to look like draped fabric.' },
    { n: 'The honour court',
      d: 'Stone mandarins, elephants and horses on the middle terrace, in a hybrid Sino-European style.' },
    { n: 'The blackened concrete',
      d: 'Which has weathered to near-black and gives the whole exterior its very odd character.' },
    { n: 'The tax story',
      d: 'He raised taxes thirty per cent to build it, which did nothing for his reputation then or since.' }
  ],
  when: 'February to August. Morning light on the terraces.',
  stay: 'An hour and a half.',
  move: 'Ten kilometres south of Hue. Motorbike, car, or by boat on the Perfume River plus a short ride.',
  eat: 'Stalls at the entrance. Better in town.'
},

'HUE-tomb-tu-duc': {
  intro: [
    'Tu Duc reigned from 1848 to 1883, the longest of any Nguyen emperor, and built his tomb as a retreat to use while alive: a walled park of about twelve hectares with a lake, pavilions, a theatre and a hunting ground, where he came to write poetry, fish and read.',
    'It is the most beautiful of the tombs and the least monumental. The buildings are wooden, low and set among pines and frangipani around the Luu Khiem lake, with a pavilion built out over the water where he composed verse. The scale is domestic rather than imperial and the whole thing feels like a garden rather than a mausoleum.',
    'The stele is the exception. Tu Duc wrote his own epitaph, at twenty thousand characters on a twenty-tonne slab, and it is remarkable for being an admission of failure: he writes about losing the south to the French, about his own illness, and about having no children despite over a hundred wives and concubines. He is not actually buried here; the real grave site was kept secret and the two hundred workers who knew it were beheaded.'
  ],
  see: [
    { n: 'Xung Khiem pavilion',
      d: 'Built out over the lake on stilts, where Tu Duc wrote poetry. The best spot in any Hue tomb.' },
    { n: 'The stele',
      d: 'Twenty thousand characters on twenty tonnes of stone, written by the emperor as an admission of failure.' },
    { n: 'The lake and pines',
      d: 'Twelve hectares laid out as a garden rather than a mausoleum, which is what makes this one different.' },
    { n: 'The theatre',
      d: 'Minh Khiem Duong, one of the oldest surviving theatre buildings in Vietnam.' },
    { n: 'The empty tomb',
      d: 'He is not buried here. The real site was secret, and the workers who knew it were killed.' },
    { n: 'Early morning',
      d: 'Before the coaches, with mist on the lake, which is when this place is at its best.' }
  ],
  when: 'February to August. Early morning.',
  stay: 'Two hours.',
  move: 'Seven kilometres south of Hue. Motorbike, bicycle or car.',
  eat: 'Nothing on site. Back in town.'
},

'HUE-tomb-minh-mang': {
  intro: [
    'Minh Mang reigned from 1820 to 1841 and was the most Confucian of the Nguyen emperors, which his tomb makes clear: it is laid out on a single straight axis seven hundred metres long, perfectly symmetrical, with forty structures arranged in a sequence of courts, gates, lakes and bridges rising towards the burial mound.',
    'He chose the site and designed the layout himself but died before construction began; his successor Thieu Tri built it between 1840 and 1843 using about ten thousand workers. The axis runs through the Dai Hong Mon gate, which was opened once for his coffin and sealed afterwards, then the honour courtyard, the stele pavilion, the Sung An temple, two lakes, and finally a flight of steps to the sealed tomb.',
    'The effect is completely different from Tu Duc’s garden: this is an argument about order expressed in ground plan, and walking the axis from end to end is the only way to see it. It is fifteen kilometres from Hue, which keeps the numbers down, and the lakes with lotus in them make it the prettiest of the tombs in summer.'
  ],
  see: [
    { n: 'The axis',
      d: 'Seven hundred metres of symmetrical sequence from the gate to the tomb. Walk it end to end.' },
    { n: 'Dai Hong Mon',
      d: 'The main gate, opened once for the coffin in 1841 and sealed ever since.' },
    { n: 'The lakes',
      d: 'Trung Minh and Tan Nguyet, crossed by bridges on the axis, with lotus in summer.' },
    { n: 'The stele pavilion',
      d: 'With Thieu Tri’s account of his father’s reign carved in stone.' },
    { n: 'Sung An temple',
      d: 'Midway along the axis, dedicated to the emperor and his empress.' },
    { n: 'The distance',
      d: 'Fifteen kilometres out, which keeps this the quietest of the three main tombs.' }
  ],
  when: 'February to August. Summer for the lotus on the lakes.',
  stay: 'Two hours.',
  move: 'Fifteen kilometres south of Hue. Motorbike, car, or a Perfume River boat plus a short ride.',
  eat: 'Stalls at the entrance.'
},

'HUE-thien-mu': {
  intro: [
    'Thien Mu was founded in 1601, which makes it the oldest pagoda in Hue, and it stands on a bluff above the Perfume River four kilometres upstream of the citadel. Its seven-storey octagonal tower, the Phuoc Duyen, was added in 1844 and is twenty-one metres high with a Buddha in each storey.',
    'The founding story is that a local governor was told of an old woman who appeared on the hill and said a lord would come and build a pagoda there for the country’s prosperity; he built it, and the name means heavenly lady. The grounds hold a 1710 bell weighing over two tonnes, a marble turtle stele, a bonsai garden and a working monastery behind.',
    'The pagoda is also where Thich Quang Duc, the monk who burned himself to death at a Saigon intersection in June 1963 in protest at the Diem government’s treatment of Buddhists, had been based. The Austin car that drove him there is kept in a shed in the grounds, which almost nobody notices and which is the most arresting object on the site.'
  ],
  see: [
    { n: 'The Phuoc Duyen tower',
      d: 'Seven octagonal storeys from 1844, twenty-one metres, with a Buddha in each.' },
    { n: 'The Austin',
      d: 'The car that drove Thich Quang Duc to his self-immolation in 1963, kept in a shed in the grounds.' },
    { n: 'The 1710 bell',
      d: 'Over two tonnes, cast on site, and still rung.' },
    { n: 'The setting',
      d: 'On a bluff above the Perfume River, which is best seen arriving by boat.' },
    { n: 'The working monastery',
      d: 'Behind the public area, with monks’ quarters and a garden, and a quieter atmosphere.' },
    { n: 'Arriving by dragon boat',
      d: 'From the Hue waterfront in about forty minutes, which is the right approach.' }
  ],
  when: 'February to August. Early morning or late afternoon.',
  stay: 'An hour.',
  move: 'Four kilometres upstream of the citadel. Dragon boat from the waterfront, or bicycle along the river.',
  eat: 'Nothing on site. Back in town or at the river stalls.'
},

'HUE-perfume-river': {
  intro: [
    'The Huong river, the Perfume River, runs through Hue and the name comes from the orchards and flowering plants upstream whose scent was said to carry down to the city in the autumn. It is the axis on which the whole imperial capital was laid out, and the citadel, the pagodas and the tombs are all arranged in relation to it.',
    'The standard trip is a dragon boat from the waterfront in Hue upstream to Thien Mu pagoda, Hon Chen temple and the landing stages for the tombs of Minh Mang and Tu Duc, which takes most of a day. The boats are slow, flat and covered, and in the right light the trip is the best way to understand how the capital was organised.',
    'The city side of the river is the more interesting shore in the evening. A promenade runs along it, the Truong Tien bridge of 1899, built by the same firm that built Long Bien, is lit in changing colours at night, and the park behind holds the Dong Ba market and a row of cafes that the whole city uses after seven.'
  ],
  see: [
    { n: 'The dragon boat upstream',
      d: 'From the waterfront to Thien Mu, Hon Chen and the tomb landings. Most of a day.' },
    { n: 'Truong Tien bridge',
      d: 'From 1899, by the firm that built Long Bien, lit in changing colours after dark.' },
    { n: 'Hon Chen temple',
      d: 'On the river bank upstream, to a Cham mother goddess absorbed into Vietnamese practice.' },
    { n: 'The riverside promenade',
      d: 'On the city side, with cafes and the whole population out after seven in the evening.' },
    { n: 'Cycling the south bank',
      d: 'A flat road out to Thien Mu and beyond, past market gardens and old houses.' },
    { n: 'The flower lanterns',
      d: 'Floated on the water on the full moon, bought from vendors on the promenade.' }
  ],
  when: 'February to August. The river floods in October and November.',
  stay: 'A day on the boat, plus evenings on the promenade.',
  move: 'Dragon boats from the Hue waterfront, booked at the pier or through any hotel.',
  eat: 'Riverside stalls, and banh khoai and nem lui at the places near the bridge.'
},

'HUE-hue-food': {
  intro: [
    'Hue has the most distinct regional cuisine in Vietnam, and the reason is the court: for a hundred and forty years the kitchens here cooked for an emperor, which produced both an elaborate banquet tradition of many small dishes and a street food culture that borrowed from it.',
    'The famous dish is bun bo Hue, a beef and pork noodle soup with lemongrass, shrimp paste and chilli oil, with thick round noodles rather than the flat ones of pho, and it is spicier and far more aromatic than anything in Hanoi or Saigon. The city eats it for breakfast and the good shops sell out by ten.',
    'Beyond that there is a whole family of small steamed and fried rice cakes that exist mainly here: banh beo, tiny steamed discs with dried shrimp; banh khoai, a crisp fried pancake with pork and shrimp; banh bot loc, translucent tapioca dumplings; and nem lui, lemongrass pork skewers wrapped in rice paper with herbs and a peanut sauce. Hue also has a substantial Buddhist vegetarian tradition from its monasteries.'
  ],
  see: [
    { n: 'Bun bo Hue',
      d: 'Beef and pork with lemongrass and shrimp paste, thick round noodles. Eaten for breakfast.' },
    { n: 'The rice cake family',
      d: 'Banh beo, banh bot loc, banh ram it and banh khoai, usually ordered as a set at one shop.' },
    { n: 'Nem lui',
      d: 'Lemongrass pork skewers wrapped at the table in rice paper with herbs and peanut sauce.' },
    { n: 'The vegetarian tradition',
      d: 'From the monasteries, with com chay restaurants that are among the best in the country.' },
    { n: 'The citadel streets',
      d: 'Inside the walls on the north bank, where the better bun bo shops are.' },
    { n: 'Com hen',
      d: 'Rice with tiny river clams, herbs and crackling, which is the most local dish of all.' }
  ],
  when: 'Any time. Bun bo before ten in the morning.',
  stay: 'Several meals.',
  move: 'The best shops are in the citadel streets and along Ba Trieu. Walk or take a cyclo.',
  eat: 'Bun bo for breakfast, a rice cake set at lunch, nem lui in the evening.'
},

'HUE-dong-ba': {
  intro: [
    'Dong Ba is the main market of Hue, on the north bank of the Perfume River just east of the citadel, and it has been there since 1899 when it was moved to this site by Emperor Thanh Thai. It is the largest market in central Vietnam and it is a working one.',
    'The ground floor is food: fish and meat at the river end, vegetables and fruit in the middle, and a long section of dried goods, shrimp paste and the fermented sauces that Hue cooking depends on. The upper floors are fabric, conical hats, clothing and household goods, and the whole thing is dense, hot and noisy.',
    'Two things are specific to here. Hue is the centre of the conical hat trade, and the poem hats, with verses and designs cut from paper and layered between the palm leaves so they appear when held to the light, are made in villages nearby and sold in quantity in the market. The food stalls along the river side of the building are also the cheapest good eating in the city.'
  ],
  see: [
    { n: 'The dried goods section',
      d: 'Shrimp paste, fermented sauces and dried fish, which is what Hue cooking is built on.' },
    { n: 'The poem hats',
      d: 'Conical hats with verses layered between the palm leaves, visible only against the light.' },
    { n: 'The riverside food stalls',
      d: 'Along the water side of the building, and the cheapest good eating in Hue.' },
    { n: 'The fabric floors',
      d: 'Upstairs, including the silk and cotton that the city’s ao dai tailors use.' },
    { n: 'Going early',
      d: 'Six to eight in the morning, when the fresh produce arrives and it is cooler.' },
    { n: 'The haggling',
      d: 'Expected on anything non-food, and prices quoted to foreigners start high.' }
  ],
  when: 'Any time. Early morning for produce and for a survivable temperature.',
  stay: 'An hour and a half.',
  move: 'North bank of the river just east of the citadel, by the Truong Tien bridge.',
  eat: 'The riverside stalls at the market: bun bo, banh beo and com hen.'
},

'HUE-bach-ma': {
  intro: [
    'Bach Ma is a national park about forty kilometres southwest of Hue, rising from near sea level to fourteen hundred and fifty metres, and the top is cloud forest: wet, mossy, cool and completely different from the coast below. The French built a hill station up there in the 1930s with about a hundred and forty villas.',
    'Most of those villas were destroyed in the wars and their ruins are still in the forest, which gives the summit area an odd abandoned quality. A road runs the nineteen kilometres to the top, and park jeeps run it; walking it is permitted and takes most of a day.',
    'The trails at the top are the reason to come. The Five Lakes trail descends a stream through a series of pools you can swim in; the Rhododendron trail reaches a three-hundred-metre waterfall with about seven hundred steps down beside it; and the Summit trail gives you, on a clear day, Lang Co lagoon and the coast. The park holds over three hundred bird species and is one of the better birding sites in Vietnam.'
  ],
  see: [
    { n: 'The Five Lakes trail',
      d: 'Down a stream through a chain of pools, all swimmable, which is the best walk in the park.' },
    { n: 'Rhododendron waterfall',
      d: 'Three hundred metres, with about seven hundred steps down beside it and the same back up.' },
    { n: 'The ruined villas',
      d: 'Scattered through the summit forest from the 1930s hill station, mostly shells.' },
    { n: 'The cloud forest',
      d: 'Wet, mossy and ten degrees cooler than the coast, which is why the French came up here.' },
    { n: 'The birds',
      d: 'Over three hundred species, including the crested argus, and one of Vietnam’s better birding sites.' },
    { n: 'The summit view',
      d: 'Lang Co lagoon and the coast on a clear day, which is maybe one morning in three.' }
  ],
  when: 'February to September. The park is wettest from October to January and trails close.',
  stay: 'A full day, or one night at the summit guesthouse.',
  move: 'Forty kilometres from Hue to the gate, then nineteen kilometres up by park jeep.',
  eat: 'A canteen at the summit, and carry water for the trails.'
},

'HUE-a-luoi': {
  intro: [
    'A Luoi is a valley in the mountains west of Hue, on the Laotian border, and it is Co Tu and Ta Oi country: ethnic minority groups with their own languages, their own weaving and a communal house tradition quite unlike the lowland Vietnamese one.',
    'It was also the Ho Chi Minh trail. The valley was a major corridor for the route south and was bombed and defoliated as heavily as anywhere in Vietnam; the A Shau valley nearby was the site of some of the hardest fighting of the war, including the Hamburger Hill engagement in 1969. Unexploded ordnance is still a real problem in the district.',
    'What there is now is a quiet upland valley with villages, terraced fields, a weaving tradition producing zeng cloth with beads worked directly into the weave, and almost no visitors. Homestays exist in a few villages and the roads in from Hue are good; the A Luoi market and the Co Tu communal houses are the things to see.'
  ],
  see: [
    { n: 'Zeng weaving',
      d: 'Ta Oi cloth with glass beads worked into the weave itself, which is specific to this valley.' },
    { n: 'The Co Tu communal houses',
      d: 'Guol, built on posts with carved beams and a high roof, used for village decisions.' },
    { n: 'The A Luoi market',
      d: 'Co Tu, Ta Oi and Pa Ko, with forest produce and textiles, and entirely local.' },
    { n: 'The A Shau valley',
      d: 'Site of some of the hardest fighting of the war, including Hamburger Hill in 1969.' },
    { n: 'The Ho Chi Minh trail',
      d: 'Sections of it in the valley, with memorials, and the defoliated hillsides still visible.' },
    { n: 'The unexploded ordnance',
      d: 'Still a real hazard. Stay on paths and roads, and do not go wandering in the hills.' }
  ],
  when: 'February to August. The valley is cold and wet from October to January.',
  stay: 'One night.',
  move: 'Seventy kilometres west of Hue on a good road, about two hours. Motorbike or car.',
  eat: 'Homestay cooking, with a lot of forest vegetables and grilled meat in bamboo.'
},

'HUE-thuan-an': {
  intro: [
    'Thuan An is the beach fifteen kilometres northeast of Hue, on the strip of sand that separates the Tam Giang lagoon from the sea. It is where the city goes to swim, and in the summer months it is busy with Hue families and almost nobody else.',
    'The lagoon behind it is the more interesting half. Tam Giang is the largest lagoon in Southeast Asia, about seventy kilometres long and twenty-two thousand hectares, and it supports a fishing economy of traps, nets and floating houses. Boat trips from Thuan An or from the villages along it go out at dawn or dusk among the fish traps, which stand in rows of bamboo poles across the water.',
    'The beach itself is plain: a long flat strip of grey-gold sand with casuarinas and a row of seafood restaurants on bamboo platforms. The swimming season runs April to August; from September the northeast monsoon makes it rough and the restaurants shut. Several resorts have gone up along the strip in recent years.'
  ],
  see: [
    { n: 'The Tam Giang lagoon',
      d: 'The largest in Southeast Asia, with bamboo fish traps in rows across the water. The real attraction.' },
    { n: 'A lagoon boat at dawn',
      d: 'Out among the traps with the fishing families working, which is the best hour here.' },
    { n: 'The beach restaurants',
      d: 'On bamboo platforms over the sand, with the catch chosen at the front.' },
    { n: 'Sunset over the lagoon',
      d: 'From the bridge or the western shore, with the traps silhouetted.' },
    { n: 'The floating houses',
      d: 'Fishing families living on the lagoon, several of which take visitors for a meal.' },
    { n: 'The season',
      d: 'April to August for swimming. From September it is rough and most of the strip closes.' }
  ],
  when: 'April to August. The lagoon trips run most of the year.',
  stay: 'Half a day, or a night.',
  move: 'Fifteen kilometres northeast of Hue. Motorbike, taxi or a Grab.',
  eat: 'Seafood at the beach platforms, and lagoon fish and crab at the villages behind.'
},

'NBI-trang-an': {
  intro: [
    'Trang An is a landscape of limestone towers rising out of flooded paddy and river channels about ninety kilometres south of Hanoi, and it is the same geology as Ha Long Bay without the sea. UNESCO listed it in 2014 as a mixed site, for both the landscape and the archaeology: caves here hold evidence of human occupation going back about thirty thousand years.',
    'You see it from a rowed sampan, and the boats are rowed by local women, often with their feet, which is a technique developed for stamina over a three-hour trip. The routes go through a series of water caves, tunnels cut by the river through the limestone, some of them several hundred metres long and low enough that you duck.',
    'There are four routes of different lengths and they visit different combinations of caves and temples. The place was also used as the location for Skull Island in the 2017 Kong film, and a reconstructed set village stands on one of the routes, which the operators mention more than the thirty thousand years of occupation.'
  ],
  see: [
    { n: 'The water caves',
      d: 'Several hundred metres long, low enough to duck, rowed through in the dark. The best part.' },
    { n: 'The rowing with feet',
      d: 'A local technique for stamina over three hours, which most of the boatwomen use.' },
    { n: 'Route 3',
      d: 'The longest, about three hours, taking in the most caves and the fewest other boats.' },
    { n: 'The temples',
      d: 'Several on the routes, including Tran temple, reached only from the water.' },
    { n: 'Going at opening',
      d: 'Boats from about seven. By ten the queue for a sampan can be over an hour.' },
    { n: 'The archaeology',
      d: 'Caves with evidence of occupation back about thirty thousand years, which is why this is a mixed listing.' }
  ],
  when: 'February to May, or September and October. The paddy is green in June and gold in late May.',
  stay: 'Half a day.',
  move: 'Seven kilometres from Ninh Binh city, ninety kilometres from Hanoi. Bicycle, taxi or Grab.',
  eat: 'Goat and com chay, burnt rice crust, which are the Ninh Binh specialities, in the town.'
},

'NBI-tam-coc': {
  intro: [
    'Tam Coc means three caves, and the trip is a two-hour row up the Ngo Dong river through three river tunnels under limestone hills, with paddy on both banks the whole way. It is the older and shorter of the two boat trips in Ninh Binh and the more intimate.',
    'The river is narrow, the paddy comes right to the water, and in late May and early June the rice on both banks is gold while you pass through it, which is the best two weeks of the year here. The caves are low, dark and dripping, with the longest about a hundred and twenty-five metres.',
    'The one thing to know is the selling. Boats are met in the middle of the trip by vendors on other boats offering drinks and embroidery, and at the end there is usually a request for a tip, sometimes insistently; the boatwomen are paid very little by the ticket office and the pressure is a symptom of that. Agreeing a tip at the start, or buying a drink, generally settles it.'
  ],
  see: [
    { n: 'Late May and early June',
      d: 'Gold paddy on both banks the whole way, which is the best fortnight of the year here.' },
    { n: 'The three caves',
      d: 'Hang Ca, Hang Hai and Hang Ba, the longest about a hundred and twenty-five metres, low and dark.' },
    { n: 'The narrowness',
      d: 'The river is tight enough that the paddy is within arm’s reach for most of the trip.' },
    { n: 'Bich Dong pagoda',
      d: 'Two kilometres away, built into a cliff on three levels, reached through a cave.' },
    { n: 'Going at seven',
      d: 'The first boats, before the queue and before the day’s heat.' },
    { n: 'The tipping',
      d: 'Expected and pressed for. Agree it at the start and the trip is more relaxed.' }
  ],
  when: 'Late May and early June for gold paddy. February to October otherwise.',
  stay: 'Three hours.',
  move: 'Nine kilometres from Ninh Binh city. Bicycle or Grab.',
  eat: 'Goat with lime leaves and com chay at the restaurants near the pier.'
},

'NBI-mua-cave': {
  intro: [
    'Hang Mua is a limestone hill near Tam Coc with about five hundred stone steps cut up its side to two summits, one with a small pagoda and one with a large dragon sculpture coiled along the ridge. The cave at the bottom that gives it its name is incidental and most people skip it.',
    'The climb takes twenty or twenty-five minutes and is steep, exposed and uneven. At the top the view is the best in Ninh Binh: the Ngo Dong river winding through the paddy at Tam Coc with limestone towers standing out of it on all sides, and on a clear day the whole plain to the horizon.',
    'The name means dancing cave, from a story that the Tran kings came here to watch dancers perform. It has become extremely popular with Vietnamese visitors and photographers, and the steps and the summits can be very crowded; the first hour after opening at around five in the morning is when the mist is on the paddy and nobody else is there.'
  ],
  see: [
    { n: 'The view from the top',
      d: 'The Ngo Dong winding through paddy with towers all round it. The best view in Ninh Binh.' },
    { n: 'The dragon ridge',
      d: 'A large sculpture coiled along the rock on the second summit, which is the photograph everybody takes.' },
    { n: 'Five in the morning',
      d: 'Mist on the paddy, nobody on the steps, and the light coming up. The reason to set an alarm.' },
    { n: 'The pagoda summit',
      d: 'The other peak, slightly lower, with a small shrine and usually fewer people.' },
    { n: 'Late May',
      d: 'Gold paddy below, which with the mist is as good as this landscape gets.' },
    { n: 'The steps',
      d: 'About five hundred, steep, uneven and unshaded. Not a casual walk in the middle of the day.' }
  ],
  when: 'Late May for gold paddy. Dawn in any month.',
  stay: 'Two hours.',
  move: 'Seven kilometres from Ninh Binh city near Tam Coc. Bicycle or Grab.',
  eat: 'Cafes at the foot, and goat restaurants on the road back.'
},

'NBI-cuc-phuong': {
  intro: [
    'Cuc Phuong was Vietnam’s first national park, declared in 1962, and it protects about twenty-two thousand hectares of limestone karst rainforest, which is a rarer forest type than it sounds: most lowland forest in northern Vietnam has gone, and this is one of the few substantial pieces left.',
    'The park holds around three hundred bird species, over two thousand plant species, and some enormous trees, including a thousand-year-old tetrameles reached on a seven-kilometre trail. It is also the site of three serious conservation programmes: the Endangered Primate Rescue Center, the Turtle Conservation Center and a pangolin and carnivore programme.',
    'The primate centre is the reason most people come. It holds around one hundred and eighty animals of fifteen taxa, almost all of them species found only in Vietnam or the immediate region, including Delacour’s langur and the cat ba langur, several of which are among the most endangered primates on earth. It is a rescue and breeding facility rather than a zoo and the tours are led by staff.'
  ],
  see: [
    { n: 'The Endangered Primate Rescue Center',
      d: 'Around 180 animals of 15 taxa, most of them found nowhere but Vietnam. Staff-led tours.' },
    { n: 'The Turtle Conservation Center',
      d: 'Breeding Vietnamese freshwater turtle species, several of them close to extinct in the wild.' },
    { n: 'The thousand-year tree',
      d: 'A tetrameles on a seven-kilometre trail, with buttress roots several metres across.' },
    { n: 'The night walk',
      d: 'Guided by park staff, for civet, loris and flying squirrel.' },
    { n: 'Butterfly season',
      d: 'April and May, when the forest tracks fill with them in large numbers.' },
    { n: 'The prehistoric caves',
      d: 'Con Moong and others, with human remains and tools from seven to twelve thousand years ago.' }
  ],
  when: 'April and May for butterflies, October to December for drier trails.',
  stay: 'One or two nights at the park guesthouse.',
  move: 'Forty-five kilometres from Ninh Binh city, two and a half hours from Hanoi.',
  eat: 'The park restaurant, which is adequate, and better in Ninh Binh.'
},

'NBI-hoa-lu': {
  intro: [
    'Hoa Lu was the capital of Vietnam from 968 to 1010, under the Dinh and early Le dynasties, and the site was chosen for defence: a natural bowl ringed by limestone hills with the gaps walled, which made it almost impossible to attack. The capital moved to what became Hanoi in 1010 and Hoa Lu was abandoned.',
    'Almost nothing of the citadel survives. What stands are two temples, both seventeenth century, built on the sites of the earlier palaces: one to Dinh Tien Hoang, who unified the country in 968 and was assassinated ten years later, and one to Le Dai Hanh, who succeeded him and repelled a Chinese invasion in 981.',
    'The temples are small, dark and genuinely old in feel, with stone dragon carvings and a gate that predates most of what is in Hanoi. The stone pedestals and a few foundations in the surrounding fields are the only remains of the palaces. Behind the Dinh temple, a short steep climb leads to the founder’s tomb on the hill above.'
  ],
  see: [
    { n: 'Dinh Tien Hoang temple',
      d: 'Seventeenth century, on the palace site, with stone dragons and a very old gate.' },
    { n: 'Le Dai Hanh temple',
      d: 'Beside it, to the king who repelled the Song invasion in 981, with good woodwork.' },
    { n: 'The tomb on the hill',
      d: 'A short steep climb behind the Dinh temple to the founder’s grave, with the bowl below.' },
    { n: 'The defensive setting',
      d: 'A bowl ringed by limestone with the gaps walled, which is why the capital was here.' },
    { n: 'The stone foundations',
      d: 'In the surrounding fields, which is all that is left of the tenth-century palaces.' },
    { n: 'Combining with Trang An',
      d: 'Five kilometres apart, and the standard pairing for a half day.' }
  ],
  when: 'February to October. The Hoa Lu festival is in the third lunar month.',
  stay: 'An hour and a half.',
  move: 'Twelve kilometres northwest of Ninh Binh city. Bicycle, Grab or taxi.',
  eat: 'Goat restaurants on the road between here and Trang An.'
},

'NBI-bai-dinh': {
  intro: [
    'Bai Dinh is an enormous modern Buddhist complex about fifteen kilometres from Ninh Binh, built between 2003 and 2010 on a seven-hundred-hectare site, and it is the largest in Vietnam. It was constructed around a much older cave pagoda on the hillside, which is now the quiet corner of a very large development.',
    'The scale is the point and it is relentless: a corridor of five hundred arhat statues in stone running five hundred metres on both sides; a thirty-six-tonne bronze Buddha in the main hall; a thirteen-storey stupa containing a relic brought from India; a twenty-seven-tonne bell; and a courtyard that holds tens of thousands at festival time.',
    'Whether it moves you depends on your tolerance for new monumental religious architecture. It is genuinely impressive as a feat of construction and it is also fifteen years old, which shows in the finishes. The old cave pagoda up the hill, reached by about three hundred steps, is the part worth the walk and is usually almost empty.'
  ],
  see: [
    { n: 'The arhat corridor',
      d: 'Five hundred stone statues along five hundred metres of covered walkway on both sides.' },
    { n: 'The old cave pagoda',
      d: 'Up about three hundred steps, predating all of this, and usually empty. The best part.' },
    { n: 'The stupa',
      d: 'Thirteen storeys, with a Buddhist relic from India, and a lift to the top for a view over the site.' },
    { n: 'The bronze Buddha',
      d: 'Thirty-six tonnes in the main hall, which was cast in Vietnam.' },
    { n: 'The bell',
      d: 'Twenty-seven tonnes in its own tower, and the largest in the country.' },
    { n: 'Tet and the spring festival',
      d: 'When tens of thousands come, which is the only time the scale makes sense.' }
  ],
  when: 'February to October. The spring festival runs from the sixth day of the first lunar month.',
  stay: 'Two hours.',
  move: 'Fifteen kilometres from Ninh Binh city. Electric buggies run from the car park to the complex.',
  eat: 'Canteens on site, and goat restaurants on the road back.'
},

'NBI-phat-diem': {
  intro: [
    'Phat Diem is a Catholic cathedral complex about thirty kilometres southeast of Ninh Binh, built between 1875 and 1899 by a Vietnamese priest, Father Tran Luc, and it is one of the most interesting buildings in the country because of the form it takes: a Catholic cathedral designed as a Vietnamese temple.',
    'The main church is stone and ironwood with a tiled roof curving up at the corners, a bell tower that looks like a temple gate, internal columns of single ironwood trunks, and a sanctuary in gilt and lacquer carving that would not look out of place in a pagoda. There are four smaller chapels and a stone chapel, Our Lady of the Rosary, built entirely of carved stone.',
    'The complex was built over twenty-four years with materials dragged from as far as two hundred kilometres away, including stone blocks of several tonnes and ironwood trunks moved by buffalo. Ninh Binh province has one of the largest Catholic populations in Vietnam, and this is a working cathedral with a substantial congregation.'
  ],
  see: [
    { n: 'The main church',
      d: 'A Catholic cathedral designed as a Vietnamese temple, in stone and ironwood with curved roofs.' },
    { n: 'The bell tower',
      d: 'Phuong Dinh, built like a temple gate, with a stone bell chamber and a drum.' },
    { n: 'The stone chapel',
      d: 'Our Lady of the Rosary, built entirely of carved stone including the window tracery.' },
    { n: 'The ironwood columns',
      d: 'Single trunks inside the main church, each of them a tree, moved here by buffalo.' },
    { n: 'The sanctuary carving',
      d: 'Gilt and lacquer work in a form borrowed directly from Vietnamese temple practice.' },
    { n: 'Sunday mass',
      d: 'A working cathedral with a large congregation, and the building in use is the better visit.' }
  ],
  when: 'Any time. Christmas here is substantial and worth seeing.',
  stay: 'An hour and a half.',
  move: 'Thirty kilometres southeast of Ninh Binh city. Grab, taxi or motorbike.',
  eat: 'Small places in Phat Diem town.'
},

'NBI-hang-mua-rice': {
  intro: [
    'The paddy around Tam Coc and Trang An is what makes the Ninh Binh landscape work: without it the limestone towers would be striking and without context, and with it the whole valley reads as a single composition. The fields are flooded, planted and harvested on a schedule that changes the place completely.',
    'There are two crops. The first is transplanted in February and harvested in late May and early June; the second goes in during June and comes out in late September and October. The two windows when the rice is gold and still standing, roughly the last ten days of May and the last ten of September, are the best times to be here by a considerable distance.',
    'Outside those windows the fields are flooded brown water from February, bright green through March and April, or stubble and mud after the harvest. Most photographs of Ninh Binh were taken in one of two fortnights, which is worth knowing before booking. The best viewpoints over it are Hang Mua and the Tam Coc boat route.'
  ],
  see: [
    { n: 'Late May',
      d: 'The first crop gold and standing, which with the limestone is the best ten days of the year.' },
    { n: 'Late September',
      d: 'The second crop gold, slightly less reliable because of the typhoon season.' },
    { n: 'Hang Mua',
      d: 'Five hundred steps above the paddy, which is the viewpoint every photograph is taken from.' },
    { n: 'The Tam Coc boat',
      d: 'Through the fields at water level, with the rice within arm’s reach in harvest season.' },
    { n: 'The flooded season',
      d: 'February, when the fields hold water and reflect the towers.' },
    { n: 'Cycling the lanes',
      d: 'Between the fields on the flat roads around Tam Coc, which is how to see them close up.' }
  ],
  when: 'The last ten days of May, or the last ten of September.',
  stay: 'Two days.',
  move: 'Bicycle from Tam Coc or Ninh Binh city, which is flat the whole way.',
  eat: 'Goat and com chay in the villages around Tam Coc.'
},

'NBI-van-long': {
  intro: [
    'Van Long is a wetland reserve north of Ninh Binh city, about three thousand hectares of flooded marsh with limestone towers standing in it, and it is the quiet alternative to Trang An and Tam Coc. Almost no one goes, which is the main thing to say about it.',
    'You go out in a small flat-bottomed boat rowed by one person, usually for an hour or so, through reed beds and open water with the towers rising around you. It is shallower and more open than the other two sites, with no caves to speak of, and the attraction is birds and silence rather than scenery alone.',
    'The reserve holds the largest population of Delacour’s langur in the world, which is not saying a great deal: the species is endemic to this limestone area, numbers somewhere between two and three hundred animals in total, and is among the most endangered primates on earth. They live on the cliffs around the marsh and are seen from the boat with reasonable frequency in the early morning.'
  ],
  see: [
    { n: 'Delacour’s langur',
      d: 'Endemic to this limestone, fewer than three hundred left, and seen from the boat at dawn.' },
    { n: 'The emptiness',
      d: 'Almost no visitors, against the queues at Trang An. The entire argument for coming.' },
    { n: 'The birds',
      d: 'Egrets, herons, bitterns and kingfishers across the marsh, best early in the day.' },
    { n: 'The rowed boats',
      d: 'One person, flat-bottomed, an hour through reed beds and open water.' },
    { n: 'The towers from the water',
      d: 'More open than Trang An, with the limestone standing straight out of the marsh.' },
    { n: 'Dawn',
      d: 'Mist on the water, langurs on the cliffs and nobody there.' }
  ],
  when: 'February to October. Early morning, for the langurs and the birds.',
  stay: 'Two hours.',
  move: 'Twenty kilometres north of Ninh Binh city near Gia Vien. Grab or motorbike.',
  eat: 'Nothing at the site. Back in Ninh Binh or Gia Vien.'
},

'NBI-thung-nham': {
  intro: [
    'Thung Nham is a valley near Tam Coc that has been developed as a bird garden and park, with a lake, caves, a banyan tree and a roosting site where several thousand birds come in each evening. It is privately run and more managed than the other Ninh Binh sites, which is either convenient or off-putting.',
    'The bird roost is the actual attraction. Around forty species use it, with egrets, herons and storks arriving between about five and six thirty in the evening in large numbers and settling in the trees on an island in the lake. You watch from a boat or a platform, and the half hour when they come in is genuinely good.',
    'The rest is a mixture: a thousand-year-old banyan, two caves that can be walked through, a short boat trip, some gardens, and a certain amount of constructed attraction including caged birds, which sits oddly with the wild roost. The valley itself is pretty and quiet, and it works best as a late-afternoon addition to a day at Tam Coc.'
  ],
  see: [
    { n: 'The evening bird roost',
      d: 'Several thousand egrets, herons and storks coming in between five and six thirty. The reason to come.' },
    { n: 'The boat on the lake',
      d: 'Out to the roosting island at dusk, which is the best vantage point.' },
    { n: 'The thousand-year banyan',
      d: 'In the valley, enormous, with a boardwalk round the roots.' },
    { n: 'But Cave',
      d: 'Walked through on a path, with formations, and quieter than the Trang An caves.' },
    { n: 'The valley',
      d: 'Quiet, green and surrounded by limestone, with almost nothing built in the upper part.' },
    { n: 'Late afternoon',
      d: 'Arrive about four, which gets the valley in good light and the roost at dusk.' }
  ],
  when: 'February to October. Late afternoon for the roost, which is the whole point.',
  stay: 'Three hours.',
  move: 'Twelve kilometres from Ninh Binh city near Tam Coc. Bicycle or Grab.',
  eat: 'A restaurant on site, and goat in the Tam Coc villages.'
},

'QNH-quy-nhon': {
  intro: [
    'Quy Nhon is a coastal city of about three hundred thousand people in Binh Dinh province, roughly halfway between Hoi An and Nha Trang, and it has been largely skipped by foreign visitors for decades. That is changing slowly, and for now it remains the best value stretch of coast in Vietnam.',
    'The city beach runs five kilometres along the municipal front and is clean, swimmable and used by locals at dawn and dusk rather than by tourists at midday. Behind it the city is unremarkable in the way working Vietnamese cities are, with a good market, a lot of cheap seafood and almost no English spoken.',
    'The province was the heartland of the Champa kingdom’s Vijaya period, and there are Cham towers across it, including the Banh It group on a hill outside the city. Binh Dinh is also the home of Vietnamese traditional martial arts and the birthplace of Nguyen Hue, the general who became Emperor Quang Trung and defeated a Chinese invasion in 1789.'
  ],
  see: [
    { n: 'The city beach',
      d: 'Five kilometres along the front, clean and swimmable, used by locals at dawn and dusk.' },
    { n: 'Banh It towers',
      d: 'Four Cham towers on a hill outside the city, eleventh century, with a view over the plain.' },
    { n: 'Thap Doi',
      d: 'Two Cham towers in the city itself, twelfth century, with unusual Khmer-influenced detail.' },
    { n: 'Ky Co and Eo Gio',
      d: 'Twenty kilometres northeast on the Phuong Mai peninsula, and the best coast in the province.' },
    { n: 'The seafood',
      d: 'At the market and the stalls along the beach road, at a fraction of Nha Trang prices.' },
    { n: 'Quang Trung Museum',
      d: 'Forty kilometres inland at the birthplace of Nguyen Hue, with martial arts demonstrations.' }
  ],
  when: 'February to August. September to December brings typhoons and heavy rain.',
  stay: 'Three nights.',
  move: 'Phu Cat airport is thirty kilometres north, with flights from Hanoi and Saigon. On the main railway.',
  eat: 'Banh xeo tom nhay with jumping shrimp, bun cha ca, and seafood on the beach road.'
},

'QNH-ky-co': {
  intro: [
    'Ky Co is a small beach on the Phuong Mai peninsula northeast of Quy Nhon, enclosed by granite headlands with boulders in the water at both ends, and the sand is pale and the water genuinely clear. It has been called the Maldives of Vietnam, which is both an exaggeration and understandable.',
    'Until recently you got there only by boat from Nhon Ly village, twenty minutes round the headland, because the land route was a track over the hills. A road has now been cut and most visitors arrive by car, which has increased the numbers considerably; the boat is still the better approach.',
    'It is small, so it fills. On a weekend in summer there are several hundred Vietnamese visitors on a few hundred metres of sand with umbrellas and jet skis; midweek outside the holidays there may be twenty people. The snorkelling off the rocks at either end is reasonable, and Bai Xep further south is the quieter alternative.'
  ],
  see: [
    { n: 'The water',
      d: 'Clear and shallow between granite headlands, which is why the comparisons get made.' },
    { n: 'Arriving by boat',
      d: 'Twenty minutes from Nhon Ly round the headland, which beats the new road.' },
    { n: 'The boulders',
      d: 'Granite in the water at both ends, with reasonable snorkelling around them.' },
    { n: 'Going midweek',
      d: 'Twenty people instead of several hundred. The difference is dramatic on a small beach.' },
    { n: 'Eo Gio nearby',
      d: 'A cliff walk round a headland ten minutes away, with a boardwalk and sunset over the sea.' },
    { n: 'Bai Xep',
      d: 'Fifteen kilometres south of Quy Nhon, a fishing village beach, quieter and with places to stay.' }
  ],
  when: 'February to August. Midweek.',
  stay: 'Half a day.',
  move: 'Twenty kilometres northeast of Quy Nhon. Boat from Nhon Ly, or the new road by car.',
  eat: 'Simple seafood at the beach, and better at Nhon Ly village.'
},

'QNH-eo-gio': {
  intro: [
    'Eo Gio means wind gap, and it is a curved bay on the Phuong Mai peninsula north of Quy Nhon where the wind funnels between two headlands. A concrete boardwalk and steps have been built along the cliff on the northern side, running a few hundred metres round the rock above the water.',
    'The geology is volcanic rather than limestone: dark boulders and layered cliff falling into water that in the right light goes an improbable blue. The bay below is full of round basket coracles from Nhon Ly village, moored in rows, and the fishing fleet works out of the same beach.',
    'It is a sunset spot and a photography spot and it has become very popular with Vietnamese visitors, which means a car park, a ticket and a crowd on the boardwalk from about four in the afternoon. In the early morning it is empty, the light is on the cliffs, and the boats are going out, which is the better visit.'
  ],
  see: [
    { n: 'The cliff boardwalk',
      d: 'A few hundred metres round the rock above the water, with steps down to the sea in places.' },
    { n: 'Sunset',
      d: 'West-facing over open water, which is why the crowd arrives at four.' },
    { n: 'Early morning instead',
      d: 'Empty boardwalk, light on the cliffs and the fleet going out. Much the better option.' },
    { n: 'The basket coracles',
      d: 'Moored in rows in the bay below, a local design, used to reach the bigger boats.' },
    { n: 'Nhon Ly village',
      d: 'Behind the bay, a working fishing village with good cheap seafood and boats to Ky Co.' },
    { n: 'The volcanic rock',
      d: 'Dark layered cliff rather than limestone, which gives this coast its particular look.' }
  ],
  when: 'February to August. Early morning or sunset.',
  stay: 'An hour and a half.',
  move: 'Twenty kilometres northeast of Quy Nhon over the Thi Nai bridge. Motorbike or taxi.',
  eat: 'Seafood at Nhon Ly village behind the bay.'
},

'QNH-ganh-da-dia': {
  intro: [
    'Ganh Da Dia is a basalt formation on the Phu Yen coast, about thirty kilometres north of Tuy Hoa, where a lava flow cooled into columnar basalt: tens of thousands of hexagonal and pentagonal columns packed tightly together, forming a pavement that runs down into the sea.',
    'The mechanism is the same as the Giant’s Causeway and Fingal’s Cave: as basalt cools it contracts and cracks into polygons, and the cracks propagate downward to produce columns. Here the formation is about fifty metres wide and two hundred long, and the tops of the columns look like a stack of plates seen from above, which is what the Vietnamese name describes.',
    'It is a national monument and a Phu Yen highlight, which means a car park, a ticket, stalls and a boardwalk. The columns themselves are walkable, with the sea washing over the lower sections, and the small beach immediately south is good. Going before nine in the morning means the formation to yourself and the light coming across it.'
  ],
  see: [
    { n: 'The columns',
      d: 'Tens of thousands of basalt polygons packed together, running down into the sea.' },
    { n: 'Walking on them',
      d: 'The pavement is walkable, with the sea washing over the lower sections at high tide.' },
    { n: 'Before nine',
      d: 'Empty, with the morning light across the columns. The coaches come from about ten.' },
    { n: 'The beach south',
      d: 'Immediately beside the formation, small, sheltered and usually empty.' },
    { n: 'Bai Xep',
      d: 'Nearby, where the film The Yellow Flowers on the Green Grass was shot, with a quiet coast.' },
    { n: 'The geology',
      d: 'Columnar basalt, the same process as the Giant’s Causeway, which the signage explains well.' }
  ],
  when: 'February to August. Before nine in the morning.',
  stay: 'An hour and a half.',
  move: 'Thirty kilometres north of Tuy Hoa in Phu Yen. Motorbike or car.',
  eat: 'Stalls at the car park, and seafood in the villages along the coast road.'
},

'QNH-ly-son': {
  intro: [
    'Ly Son is a volcanic island about thirty kilometres off the Quang Ngai coast, roughly ten square kilometres, formed by five extinct volcanoes whose cones and craters make up most of its topography. It has around twenty thousand residents, which is dense for an island this size.',
    'The economy is garlic. Ly Son garlic is famous across Vietnam, grown in a layered bed of basalt gravel and coral sand that the farmers carry up from the shore and renew every year, which is extraordinarily labour-intensive and produces a small intensely flavoured bulb. The fields are white with that sand and visible from everywhere.',
    'The island is also the base for the fleet that fishes the Paracel Islands, which are disputed with China, and the Hoang Sa flotilla museum covers that history and the island families involved in it. Thoi Loi crater on the high point, the sea arch at Hang Cau and the cliffs at Chua Hang are the landscape highlights.'
  ],
  see: [
    { n: 'Thoi Loi crater',
      d: 'The high point at a hundred and sixty-nine metres, with a lake in the crater and the island below.' },
    { n: 'The garlic fields',
      d: 'White with coral sand carried up from the shore and renewed every year by hand.' },
    { n: 'Hang Cau',
      d: 'A cliff and sea arch on the northeast coast, with basalt layers and a beach below.' },
    { n: 'Chua Hang',
      d: 'A pagoda in a cave at the base of a cliff, with the sea immediately outside it.' },
    { n: 'The Hoang Sa museum',
      d: 'On the island families who fished and claimed the Paracels, which is a live political question.' },
    { n: 'An Binh island',
      d: 'The small island offshore, reached by boat in twenty minutes, with a few hundred people on it.' }
  ],
  when: 'February to August. The crossing stops in rough weather, which is common from September.',
  stay: 'Two nights.',
  move: 'An hour by fast ferry from Sa Ky port near Quang Ngai city.',
  eat: 'Garlic in everything, plus sea urchin and the local snail salad.'
},

'QNH-quang-ngai': {
  intro: [
    'Quang Ngai is a provincial capital on the main north-south route, and almost nobody stops except to take the ferry to Ly Son. Fifteen kilometres northeast of it is Son My village, where on 16 March 1968 American soldiers of Charlie Company killed between three hundred and fifty and five hundred unarmed villagers, almost all women, children and the elderly.',
    'The massacre is known internationally as My Lai, which was the name of one of the hamlets. It was covered up for over a year, exposed by the reporting of Seymour Hersh in November 1969 along with Ronald Haeberle’s photographs, and became one of the defining events in American public opinion about the war. One officer was convicted and served three and a half years under house arrest.',
    'The site is now a memorial park with a museum, the foundations of destroyed houses marked out with their occupants’ names, and footprints cast in concrete along the paths. It is quiet, well kept and devastating, and the museum does not spare the visitor. Very few foreign visitors come, which makes the experience more direct.'
  ],
  see: [
    { n: 'The memorial park',
      d: 'House foundations marked with the names of those killed in them, and footprints cast in the paths.' },
    { n: 'The museum',
      d: 'With Haeberle’s photographs and the documentary record of the massacre and the cover-up.' },
    { n: 'The ditch',
      d: 'Where a large group of villagers was killed, marked and left as it was.' },
    { n: 'The survivors’ accounts',
      d: 'Recorded and displayed, including from people who were children that morning.' },
    { n: 'The quiet',
      d: 'Almost no foreign visitors, which makes this a very different experience from the Saigon museums.' },
    { n: 'My Khe beach nearby',
      d: 'Which was also part of the operation, and is now an ordinary quiet beach.' }
  ],
  when: 'Any time. The site is open daily.',
  stay: 'Two hours.',
  move: 'Fifteen kilometres northeast of Quang Ngai city. Taxi or motorbike.',
  eat: 'In Quang Ngai city, which does a good com ga.'
},

'QNH-banh-it': {
  intro: [
    'The Banh It towers stand on a hill about twenty kilometres northwest of Quy Nhon, four brick structures from the late eleventh and early twelfth centuries, and they are among the best Cham towers in Vietnam. The name means sticky rice cake, which is what the hill looks like from the road.',
    'Binh Dinh province was the heartland of Vijaya, the Cham capital from the eleventh century until the Vietnamese took it in 1471, and the towers here are from that period. The group consists of a main kalan, a gate tower, a saddle-roofed building whose function is still argued over, and a smaller tower, arranged on two levels of the hill.',
    'The brickwork is the Cham signature: laid with almost no visible mortar, carved after construction, with pilasters and false doors cut into the finished wall. The hilltop position gives a long view over the Con river plain and the paddy, and the site is almost always empty, which for a monument of this quality is remarkable.'
  ],
  see: [
    { n: 'The main kalan',
      d: 'The principal tower on the upper level, with carved pilasters and a false door on three sides.' },
    { n: 'The saddle-roofed building',
      d: 'Unusual in Cham architecture and still argued over. Possibly a treasury or a fire house.' },
    { n: 'The brickwork',
      d: 'Laid with almost no mortar and carved after construction, which is the Cham method.' },
    { n: 'The view',
      d: 'Over the Con river plain and the paddy from the hilltop, which is why the site was chosen.' },
    { n: 'How empty it is',
      d: 'Usually nobody there, which for towers of this quality is unusual anywhere.' },
    { n: 'Duong Long towers',
      d: 'Forty kilometres further inland, three taller towers with the best Cham stone carving in Vietnam.' }
  ],
  when: 'February to August. Late afternoon for light on the brick.',
  stay: 'An hour.',
  move: 'Twenty kilometres northwest of Quy Nhon off the QL1. Motorbike or taxi.',
  eat: 'Nothing on site. Back in Quy Nhon.'
},

'QNH-tuy-hoa': {
  intro: [
    'Tuy Hoa is the capital of Phu Yen province, a town of about two hundred thousand on the coast between Quy Nhon and Nha Trang, with a long city beach and almost no visitors. The province became briefly famous in Vietnam after the 2015 film The Yellow Flowers on the Green Grass was shot here, which brought domestic tourism and almost no foreign.',
    'The coast is the attraction and it runs for a hundred and ninety kilometres. Bai Xep, Mon beach, Bai Tu Nham and the Vung Ro bay are a series of small bays with granite headlands between them, mostly undeveloped, and the road along them is one of the better coastal drives in the country.',
    'Vung Ro also has a history: it was a landing point for the sea route of the Ho Chi Minh trail, and in 1965 a North Vietnamese supply ship was discovered and sunk there, which exposed the whole maritime operation. There is a memorial and the wreck is still on the bottom. Mui Dien, the easternmost point of mainland Vietnam, has a lighthouse on it.'
  ],
  see: [
    { n: 'Mui Dien',
      d: 'The easternmost point of mainland Vietnam, with a French lighthouse from 1890 and a beach below.' },
    { n: 'The coast road',
      d: 'A hundred and ninety kilometres of bays and headlands, mostly undeveloped. One of the best drives here.' },
    { n: 'Bai Xep',
      d: 'Where the 2015 film was shot, with a beach, a fishing hamlet and a few places to stay.' },
    { n: 'Vung Ro bay',
      d: 'A deep sheltered bay with a memorial to the 1965 sinking that exposed the sea supply route.' },
    { n: 'Ganh Da Dia',
      d: 'Thirty kilometres north: the columnar basalt pavement, which is the province’s best-known site.' },
    { n: 'The city beach',
      d: 'Long, flat and used entirely by locals, with seafood stalls behind it.' }
  ],
  when: 'February to August. Typhoon season runs September to December.',
  stay: 'Two nights.',
  move: 'An airport at Tuy Hoa with flights from Hanoi and Saigon, and on the main railway.',
  eat: 'Tuna eye soup, which the province is known for, plus the usual very good coastal seafood.'
},

'DAL-da-lat': {
  intro: [
    'Da Lat sits at fifteen hundred metres on the Lang Biang plateau, and the French built it from 1912 as a hill station because the climate up here is about eighteen to twenty-three degrees all year. Alexandre Yersin, the bacteriologist who identified the plague bacillus, surveyed the site in 1893 and recommended it.',
    'What they built was a European town with villas, a lake, a cathedral, a lycee and a golf course, and a great deal of it survives. The Dalat Palace hotel of 1922 and the railway station of 1938, in art deco with a roofline borrowed from highland communal houses, are the two best buildings.',
    'It is now a Vietnamese honeymoon and weekend destination, which means a great many themed attractions, flower gardens, swan boats and photo opportunities, alongside the serious agriculture that the climate supports: vegetables, strawberries, flowers, artichokes and about three quarters of Vietnam’s coffee in the surrounding highlands. The town is busy and the country immediately outside it is the reason to come.'
  ],
  see: [
    { n: 'Da Lat railway station',
      d: 'From 1938, art deco with a highland roofline, with a short tourist line to Trai Mat.' },
    { n: 'The Easy Rider roads',
      d: 'Out of town in every direction through coffee, pine and waterfalls, with local motorbike guides.' },
    { n: 'The Crazy House',
      d: 'Hang Nga’s guesthouse, an organic concrete structure you can climb through and stay in.' },
    { n: 'The coffee',
      d: 'Arabica from the hills around, which is better than the robusta the rest of the country grows.' },
    { n: 'The night market',
      d: 'Around the central steps, with grilled food, banh trang nuong and hot soy milk.' },
    { n: 'Lang Biang',
      d: 'The twin peak north of town at twenty-one hundred metres, with a hard climb or a jeep road.' }
  ],
  when: 'November to April is driest. The rains run May to October with heavy afternoon downpours.',
  stay: 'Three nights.',
  move: 'An airport at Lien Khuong thirty kilometres south, and six hours by road from Saigon.',
  eat: 'Banh trang nuong, hot soy milk, artichoke tea and the night market grills.'
},

'DAL-easy-riders': {
  intro: [
    'The Easy Riders are motorbike guides based in Da Lat who take passengers on the back for a day or for a week, and the operation has been running since the 1990s. The original group has splintered into several and the name is now used by a lot of people, so the quality varies considerably.',
    'What they offer is the thing the central highlands are good for: roads. Da Lat to Nha Trang over the Khanh Le pass, Da Lat to Hoi An over four days through Buon Ma Thuot, Kon Tum and Pleiku, or a day loop through coffee plantations, silk workshops, flower farms, a mushroom farm, a cricket farm and two or three waterfalls.',
    'The day trips are genuinely good value and the longer runs are one of the better ways to travel in Vietnam, because the central highlands have very little tourism and the guides know where things are. Choosing one is a matter of talking to several, asking to see the bike, and establishing that the guide actually speaks enough English to tell you what you are looking at.'
  ],
  see: [
    { n: 'The Da Lat day loop',
      d: 'Coffee, silk, flowers, a mushroom farm and two waterfalls, which is a good introduction.' },
    { n: 'Da Lat to Nha Trang',
      d: 'Over the Khanh Le pass, from fifteen hundred metres to the sea in one day. The best single ride.' },
    { n: 'Da Lat to Hoi An',
      d: 'Three or four days through Buon Ma Thuot, Kon Tum and Pleiku. The central highlands properly.' },
    { n: 'The coffee plantations',
      d: 'Arabica around Da Lat and robusta lower down, with processing shown at the farms.' },
    { n: 'The weasel coffee farms',
      d: 'On most day loops, and worth asking hard questions about how the animals are kept.' },
    { n: 'Choosing a guide',
      d: 'Talk to several, see the bike, check the English. The name is used by a lot of people now.' }
  ],
  when: 'November to April. The rains make the passes unpleasant and sometimes dangerous.',
  stay: 'A day, or four days to Hoi An.',
  move: 'Guides based around the centre of Da Lat and at most guesthouses.',
  eat: 'Roadside, chosen by the guide, which is usually the best meal of the trip.'
},

'DAL-crazy-house': {
  intro: [
    'Hang Nga Guesthouse, universally called the Crazy House, was begun in 1990 by Dang Viet Nga, an architect who trained in Moscow and who is the daughter of Truong Chinh, briefly the General Secretary of the Communist Party. That lineage is generally credited with explaining how she got permission to build it.',
    'It is a set of structures in sculpted concrete over a steel frame, designed to look like trees, caves, mushrooms and animals, connected by narrow open walkways and staircases that wind over the roofs with low handrails and long drops. There is a giraffe with a tea room inside it and a bear with a fireplace in its stomach.',
    'It is also a working guesthouse, and you can stay in one of the ten themed rooms, which is a strange experience because the public tours run through the building until seven in the evening. Construction has continued in stages for over thirty years and parts of it are always half finished, which has become part of the character.'
  ],
  see: [
    { n: 'The rooftop walkways',
      d: 'Narrow concrete paths winding over the structures with low rails and real drops. Not for vertigo.' },
    { n: 'The themed rooms',
      d: 'Ten of them, bookable, each built round an animal. Public tours run through until seven.' },
    { n: 'The giraffe',
      d: 'With a tea room inside it, which is the single oddest space in the building.' },
    { n: 'The ongoing construction',
      d: 'Thirty years in and still being added to, with parts always half finished.' },
    { n: 'The architect',
      d: 'Dang Viet Nga, Moscow-trained, daughter of a former party General Secretary.' },
    { n: 'Going early',
      d: 'It opens at eight thirty and the walkways are single file, so the queues matter.' }
  ],
  when: 'Any time. Early morning, before the walkways fill up.',
  stay: 'An hour and a half.',
  move: 'On Huynh Thuc Khang, two kilometres from the centre of Da Lat. Walkable or a short ride.',
  eat: 'A cafe on site, and better in town.'
},

'DAL-lang-biang': {
  intro: [
    'Lang Biang is the twin-peaked mountain north of Da Lat, the higher summit at two thousand one hundred and sixty-seven metres, and it is the landmark the whole plateau is named after. The peaks are called K’Lang and Bi’Nang after a pair of lovers from different Lat clans, which is the standard story.',
    'There are two ways up. Russian jeeps run from the gate to a viewpoint at about seventeen hundred metres, which takes ten minutes on a very steep paved road and is what most visitors do; or you can walk the full route to the summit, which takes three to four hours each way through pine and then cloud forest and needs a guide.',
    'The jeep viewpoint has a cafe, a statue of the lovers and a view over the Dankia valley and the Golden Stream. The summit is a different proposition, often in cloud, with the plateau spread out on a clear morning. The Lat villages at the foot are K’Ho, one of the highland groups of this plateau, and some take visitors.'
  ],
  see: [
    { n: 'The summit walk',
      d: 'Three to four hours each way through pine and cloud forest, with a guide. The real version.' },
    { n: 'The jeep viewpoint',
      d: 'Seventeen hundred metres in ten minutes up a very steep road, with the valley below.' },
    { n: 'The Dankia valley',
      d: 'Below the viewpoint, with the Golden Stream running through it and farms on the floor.' },
    { n: 'The K’Ho villages',
      d: 'At the foot of the mountain, with weaving, rice wine and homestays in a few of them.' },
    { n: 'Early morning',
      d: 'Cloud sits on the summit from mid-morning most days. Start at six if you are walking.' },
    { n: 'The pine forest',
      d: 'On the lower slopes, which is what the whole plateau looked like before the farms.' }
  ],
  when: 'November to April. Start early for a chance of a clear summit.',
  stay: 'Half a day by jeep, a full day on foot.',
  move: 'Twelve kilometres north of Da Lat at Lac Duong. Motorbike or taxi to the gate.',
  eat: 'A cafe at the viewpoint, and village food at Lac Duong.'
},

'DAL-datanla': {
  intro: [
    'Datanla is a waterfall five kilometres south of Da Lat on the road to Prenn pass, a series of drops through a narrow forested gorge, and it has been developed as an adventure site rather than a scenic one.',
    'The two things on offer are an alpine coaster, a single-rail toboggan that runs a kilometre down through the forest to the falls and back up, which you control with a brake lever and which is genuinely good fun; and canyoning, which is the main reason people come: abseiling down the waterfalls themselves, including a twenty-five-metre drop through the water flow, plus cliff jumps and a water slide down the rock.',
    'The canyoning has a poor safety history. Three British tourists and a Vietnamese guide died here in 2016 on an unlicensed trip, and there have been other incidents since. Licensed operators with proper equipment and insurance exist and cost more, and the difference is worth paying for; asking to see the licence and the harnesses is reasonable and normal.'
  ],
  see: [
    { n: 'Canyoning',
      d: 'Abseiling the falls including a twenty-five-metre drop through the flow, plus jumps and a rock slide.' },
    { n: 'The alpine coaster',
      d: 'A kilometre down through forest on a single rail, with a brake lever. Better than it sounds.' },
    { n: 'Checking the operator',
      d: 'Ask for the licence and look at the harnesses. People have died here on unlicensed trips.' },
    { n: 'The gorge',
      d: 'A series of drops through narrow forest, walkable on paths without doing any of the activities.' },
    { n: 'The upper falls',
      d: 'Reached on foot from the car park in ten minutes, and free of the adventure infrastructure.' },
    { n: 'Elephant Falls instead',
      d: 'Thirty kilometres southwest, bigger, wilder and with no activities attached.' }
  ],
  when: 'November to April. Canyoning is dangerous in high water and should not run in the rains.',
  stay: 'Half a day for canyoning, an hour otherwise.',
  move: 'Five kilometres south of Da Lat on the Prenn pass road. Motorbike or taxi.',
  eat: 'A canteen at the entrance.'
},

'DAL-elephant-falls': {
  intro: [
    'Elephant Falls is about thirty kilometres southwest of Da Lat near Nam Ban, a wide waterfall of around thirty metres dropping into a bowl of enormous granite boulders, and it is a considerably wilder proposition than the falls closer to town.',
    'The path down to the base is the thing. It is a scramble over wet rock and loose steps with a rope in places, it is slippery in any weather, and it takes about fifteen minutes each way; people have been hurt on it. At the bottom you are in the spray under the full drop, which is why it is worth doing.',
    'Behind the falls is a cave, and above them is Linh An pagoda with a large seated Budai figure. Nam Ban village nearby has a silk workshop where the full process from worm to woven cloth is shown, and a rice wine and weasel coffee operation, both of which are on the standard Easy Rider day loop from Da Lat.'
  ],
  see: [
    { n: 'The scramble to the base',
      d: 'Fifteen minutes over wet rock with a rope in places, into the spray. Genuinely slippery.' },
    { n: 'The boulder bowl',
      d: 'Enormous granite blocks at the foot of the falls, which is what makes the base worth reaching.' },
    { n: 'The cave behind',
      d: 'Reachable from the base in low water, with the drop coming down in front of it.' },
    { n: 'Linh An pagoda',
      d: 'Above the falls, with a large seated Budai and a quiet courtyard.' },
    { n: 'Nam Ban silk workshop',
      d: 'Nearby, showing the whole process from silkworm to woven cloth.' },
    { n: 'Proper footwear',
      d: 'The path is wet rock. Sandals are how people get hurt here.' }
  ],
  when: 'November to April for a safer path. The flow is heaviest from June to October.',
  stay: 'Two hours.',
  move: 'Thirty kilometres southwest of Da Lat near Nam Ban. Motorbike, car or an Easy Rider loop.',
  eat: 'Stalls at the entrance, and the village at Nam Ban.'
},

'DAL-tuyen-lam': {
  intro: [
    'Tuyen Lam is a reservoir five kilometres south of Da Lat, created in the 1980s, with about three hundred and fifty hectares of water in an irregular shape between pine-covered hills. It is the quiet counterweight to the town’s busier attractions.',
    'The main thing on it is Truc Lam monastery, a Zen monastery founded in 1993 on a hillside above the water, with a large garden of ornamental plants, a bell tower and an active community of monks and nuns. It is reached either by road or by a cable car two and a half kilometres long from Robin Hill in Da Lat, which crosses pine forest with the lake ahead.',
    'Beyond that there are boats for hire on the water, walking tracks through the pine, and a few resorts along the shore. The lake is at fifteen hundred metres so the air is cool, the pine smells right, and in the early morning there is mist on the water. A day here is the antidote to the swan boats in town.'
  ],
  see: [
    { n: 'The cable car',
      d: 'Two and a half kilometres from Robin Hill over pine forest, with the lake ahead. The right arrival.' },
    { n: 'Truc Lam monastery',
      d: 'A Zen monastery from 1993 above the water, with a large ornamental garden and an active community.' },
    { n: 'The pine tracks',
      d: 'Walking routes round the shore and into the hills, with almost nobody on them.' },
    { n: 'Boats on the lake',
      d: 'For hire at the jetty, out across the water to the far arms of the reservoir.' },
    { n: 'Early morning mist',
      d: 'On the water at fifteen hundred metres, which is the best hour here.' },
    { n: 'Datanla nearby',
      d: 'Two kilometres away, for the canyoning and the alpine coaster if you want the other kind of day.' }
  ],
  when: 'November to April. Early morning for mist on the water.',
  stay: 'Half a day.',
  move: 'Five kilometres south of Da Lat. Cable car from Robin Hill, or motorbike and taxi by road.',
  eat: 'A vegetarian canteen at the monastery, and restaurants at the lakeside resorts.'
},

'DAL-buon-ma-thuot': {
  intro: [
    'Buon Ma Thuot is the capital of Dak Lak province and the coffee capital of Vietnam. The province grows a very large share of the national robusta crop, and the city is where it is traded, roasted and argued about; the Trung Nguyen company, which made Vietnamese coffee into a global export business, is based here.',
    'The province is also Ede and M’nong country. The Ede are matrilineal, with property and clan name passing through the mother, and they build longhouses on stilts that extend as the family grows, some of them over thirty metres. The Dak Lak Museum in the city is built in a version of that form and is one of the better ethnographic museums in Vietnam.',
    'Yok Don National Park is forty kilometres west, Lak Lake is fifty south, and the Dray Nur and Dray Sap waterfalls are thirty southwest. The city itself is a working provincial capital with a large market, very good coffee and almost no foreign visitors.'
  ],
  see: [
    { n: 'The coffee',
      d: 'The centre of the Vietnamese robusta industry, with roasters, cafes and plantations around the city.' },
    { n: 'Dak Lak Museum',
      d: 'Built on an Ede longhouse form, on the province’s highland peoples. One of the best of its kind here.' },
    { n: 'Dray Nur and Dray Sap',
      d: 'Two large waterfalls thirty kilometres southwest on the Serepok river, linked by a path.' },
    { n: 'Yok Don National Park',
      d: 'Forty kilometres west, dry dipterocarp forest with an ethical elephant programme.' },
    { n: 'Lak Lake',
      d: 'Fifty kilometres south, with M’nong villages, longhouses and homestays on the shore.' },
    { n: 'The Ede longhouses',
      d: 'In villages around the city, on stilts, extended as the matrilineal family grows.' }
  ],
  when: 'November to April. The coffee harvest runs roughly November to January.',
  stay: 'Two nights.',
  move: 'An airport with flights from Hanoi, Saigon and Da Nang. Four hours from Da Lat by road.',
  eat: 'Bun do, a red noodle soup specific to the city, and a great deal of coffee.'
},

'DAL-yok-don': {
  intro: [
    'Yok Don is a national park on the Cambodian border west of Buon Ma Thuot, about a hundred and fifteen thousand hectares, and it protects a forest type that is rare in Vietnam: dry dipterocarp, which is open woodland with grass underneath rather than closed rainforest, and which looks more like Africa than Southeast Asia.',
    'It holds wild elephant, gaur, banteng and a long list of birds, though the large mammals are hard to see and the populations have declined badly. The park also had a long history of elephant riding, and in 2018 it became the first in Vietnam to end it, converting to an observation model with support from Animals Asia.',
    'What that means now is that you walk with a guide and watch the former working elephants forage in the forest from a distance, with their mahouts present, for as long as you like. It is a genuinely better experience than riding and it is the thing to support in a country where elephant riding is still widespread. Homestays exist in the Ede and M’nong villages around the park.'
  ],
  see: [
    { n: 'The elephant observation',
      d: 'Walking with a guide to watch former working elephants forage freely. The first such programme in Vietnam.' },
    { n: 'The dry dipterocarp forest',
      d: 'Open woodland with grass underneath, which looks unlike anywhere else in Vietnam.' },
    { n: 'The Serepok river',
      d: 'Running through the park, with boat trips and a suspension bridge to the forest trails.' },
    { n: 'The birds',
      d: 'Over two hundred species, including hornbills and woodpeckers, and good open-forest viewing.' },
    { n: 'The village homestays',
      d: 'Ede and M’nong settlements around the park, with longhouses and village food.' },
    { n: 'Not riding',
      d: 'Riding ended here in 2018. Supporting this model is the point of coming to this park.' }
  ],
  when: 'November to April. The forest is driest and the animals most concentrated at water sources.',
  stay: 'One or two nights.',
  move: 'Forty kilometres west of Buon Ma Thuot. Taxi or motorbike, then guided walks in the park.',
  eat: 'Park guesthouse and village homestays, with grilled meat and bamboo rice.'
},

'DAL-kon-tum': {
  intro: [
    'Kon Tum is a small provincial capital in the northern central highlands, on the Dak Bla river, and it is the most interesting of the highland towns because of what is around it. The province is Bahnar, Jarai and Sedang country, and the villages still build the communal houses that are the signature of highland architecture.',
    'A rong is a communal house on stilts with a roof that rises to a blade up to twenty metres high, used for village meetings, ceremonies and the accommodation of unmarried men. There are several in villages around Kon Tum, and the one at Kon Kotu, five kilometres out, is among the best preserved.',
    'The town also has a wooden cathedral, built by French missionaries in 1913 entirely of ironwood without nails, raised on stilts in the highland manner, which is one of the best buildings in the highlands. The province saw heavy fighting in 1972 at Dak To and Charlie Hill, and the Ho Chi Minh trail ran along the border here.'
  ],
  see: [
    { n: 'The wooden cathedral',
      d: 'From 1913, ironwood without nails, raised on stilts in highland style. Remarkable building.' },
    { n: 'Kon Kotu',
      d: 'A Bahnar village five kilometres out with one of the best preserved rong communal houses.' },
    { n: 'The rong houses',
      d: 'Roofs rising to a blade up to twenty metres, used for village meetings and ceremonies.' },
    { n: 'The seminary and museum',
      d: 'A 1930s wooden seminary with a small museum of highland artefacts in the grounds.' },
    { n: 'Mang Den',
      d: 'Fifty kilometres east, a pine plateau at twelve hundred metres with waterfalls and cool air.' },
    { n: 'The Dak Bla river',
      d: 'Running through town, with a suspension bridge and villages along it.' }
  ],
  when: 'November to April. The rains are heavy from June to October.',
  stay: 'Two nights.',
  move: 'Two hours from Pleiku, nine from Da Nang. On the Easy Rider route between Da Lat and Hoi An.',
  eat: 'Highland food: grilled meat, bamboo rice, wild vegetables and rice wine from a jar with straws.'
},

'DAL-mang-den': {
  intro: [
    'Mang Den is a small town on a pine plateau at about twelve hundred metres in Kon Tum province, and it is sometimes called the second Da Lat, which is both a selling point and a warning about what the provincial authorities intend. For now it is almost entirely undeveloped.',
    'What is there is pine forest, cool air, around a dozen waterfalls, three lakes and a handful of guesthouses and homestays. The temperature runs ten degrees below the lowlands, the mist sits in the valleys in the morning, and the roads through the forest see almost no traffic.',
    'The surrounding villages are Mo Nam, a Sedang subgroup, with communal houses and a weaving tradition, and several take visitors. The road from Kon Tum climbs fifty kilometres through forest and is a good ride; the route onward east to Quy Nhon over the pass is better still and almost nobody takes it.'
  ],
  see: [
    { n: 'The pine plateau',
      d: 'Twelve hundred metres of pine forest and mist, ten degrees cooler than the lowlands.' },
    { n: 'The waterfalls',
      d: 'Around a dozen in the forest, with Pa Sy and Dak Ke the easiest to reach.' },
    { n: 'The Mo Nam villages',
      d: 'Sedang settlements with communal houses and weaving, several with homestays.' },
    { n: 'The road from Kon Tum',
      d: 'Fifty kilometres climbing through forest with almost no traffic.' },
    { n: 'Going before it is developed',
      d: 'Plans exist to turn this into a resort town. For now it is a quiet forest plateau.' },
    { n: 'The onward road east',
      d: 'Over the pass towards Quy Nhon, which is one of the emptiest good roads in the country.' }
  ],
  when: 'November to April. The mist is thickest in the early mornings of the cool months.',
  stay: 'Two nights.',
  move: 'Fifty kilometres east of Kon Tum on a forest road. Motorbike or car.',
  eat: 'Homestays and small places in town, with highland grilled meat and bamboo rice.'
},

'DAL-pleiku': {
  intro: [
    'Pleiku is the capital of Gia Lai province, a city of about half a million in the central highlands at around eight hundred metres, and it is mostly known in English-language sources for the American airbase and the 1965 attack on it that triggered the start of sustained bombing of the north.',
    'The thing to see is Bien Ho, the sea lake, seven kilometres north: a crater lake in an extinct volcano, about two hundred and forty hectares, with pine around it and a viewing pavilion on a spur. It supplies the city’s water and it is deep, still and genuinely striking, with a road along part of the rim.',
    'Gia Lai is Jarai country, and the Jarai are matrilineal with a distinctive funerary tradition: cemetery houses with carved wooden figures around the graves, in a style of sculpture that is unlike anything else in Vietnamese art. A few are still accessible around the province, and the provincial museum covers them. The Chu Dang Ya volcano, thirty kilometres north, turns yellow with wild sunflowers each November.'
  ],
  see: [
    { n: 'Bien Ho',
      d: 'A crater lake in an extinct volcano seven kilometres north, with pine and a viewing pavilion.' },
    { n: 'Chu Dang Ya',
      d: 'A volcanic cone thirty kilometres north, covered in wild sunflowers each November.' },
    { n: 'The Jarai grave sculpture',
      d: 'Carved wooden figures around cemetery houses, unlike anything else in Vietnamese art.' },
    { n: 'The Gia Lai Museum',
      d: 'On the province’s Jarai and Bahnar populations, with gongs and funerary material.' },
    { n: 'The gong culture',
      d: 'A UNESCO intangible heritage listing covering the highland provinces, performed at village ceremonies.' },
    { n: 'The coffee and pepper',
      d: 'Grown across the province, with plantations along every road out of the city.' }
  ],
  when: 'November to April. November for the sunflowers on Chu Dang Ya.',
  stay: 'One or two nights.',
  move: 'An airport with flights from Hanoi and Saigon. Two hours from Kon Tum, four from Buon Ma Thuot.',
  eat: 'Pho kho Gia Lai, a dry pho served with the broth on the side, which is specific to this city.'
},

'NTR-nha-trang': {
  intro: [
    'Nha Trang is a beach city of about half a million on a six-kilometre bay in Khanh Hoa province, with mountains behind it and a string of islands offshore. It has the best city beach in Vietnam and it is also the most developed resort on the coast, with a line of high-rise hotels along the whole front.',
    'Its character has changed more than once. It was a quiet fishing town, then a French and then an American resort, then a backpacker stop, and from about 2014 it became the main Vietnamese destination for Russian and then Chinese package tourism, which is visible in the signage and the restaurant menus. The pandemic emptied it and it has partly refilled.',
    'What holds up regardless is the setting. The bay is long and clean, the islands are twenty minutes offshore with reasonable snorkelling, the Po Nagar Cham towers above the river are among the best in the country, and the mud baths at Thap Ba are a genuine local institution. The seafood is excellent and the city eats well.'
  ],
  see: [
    { n: 'Po Nagar',
      d: 'Cham towers from the eighth to eleventh centuries above the river, still an active place of worship.' },
    { n: 'The beach',
      d: 'Six kilometres, clean, with a park strip behind it, and used by locals at dawn and dusk.' },
    { n: 'The islands',
      d: 'Hon Mun, Hon Mot and Hon Tam, twenty minutes offshore, with snorkelling and day boats.' },
    { n: 'Thap Ba mud baths',
      d: 'Mineral mud and hot spring water in open-air tubs, which is a long-standing local institution.' },
    { n: 'Long Son pagoda',
      d: 'With a white seated Buddha on the hill above, visible across the city, and 150 steps up to it.' },
    { n: 'The seafood',
      d: 'At the northern end near the fishing port, chosen from tanks, and among the best on this coast.' }
  ],
  when: 'February to August. October to December is the wet season here, which is late compared with the rest of the country.',
  stay: 'Three nights.',
  move: 'Cam Ranh airport thirty-five kilometres south, and on the main north-south railway.',
  eat: 'Bun ca, banh canh cha ca, and seafood at the port end of the beach.'
},

'NTR-po-nagar': {
  intro: [
    'Po Nagar stands on a hill above the Cai river at the northern edge of Nha Trang, and it is a Cham temple complex built between roughly the eighth and the eleventh centuries, dedicated to Yan Po Nagar, the mother goddess of the Cham.',
    'Four of an original eight towers survive. The main one is twenty-three metres, the tallest Cham tower still standing, and it holds a black stone statue of the goddess seated on a lotus, with a stone lingam base beneath her; the statue was decapitated by French soldiers in 1950 and the head was replaced. The lintel above the door shows Shiva dancing between musicians.',
    'What makes this site different from My Son or the Binh Dinh towers is that it is still in use. The goddess was absorbed into Vietnamese practice as Thien Y A Na and the complex is an active place of worship for both Cham and Vietnamese devotees, with incense burning and offerings left daily. The festival in the third lunar month is substantial.'
  ],
  see: [
    { n: 'The main tower',
      d: 'Twenty-three metres, the tallest Cham tower standing, with the goddess on a lotus inside.' },
    { n: 'The Shiva lintel',
      d: 'Above the main door, showing him dancing between musicians, in good condition.' },
    { n: 'The active worship',
      d: 'Incense and offerings daily from both Cham and Vietnamese devotees, which My Son no longer has.' },
    { n: 'The mandapa',
      d: 'The brick-columned hall below the towers, which was the pilgrims’ meditation space.' },
    { n: 'The festival',
      d: 'Third lunar month, usually April, with Cham dance and a procession up the hill.' },
    { n: 'The view',
      d: 'Over the Cai river mouth and the fishing fleet from the terrace.' }
  ],
  when: 'Any time. Early morning for light and for the worshippers rather than the tour groups.',
  stay: 'An hour.',
  move: 'Two kilometres north of central Nha Trang across the Xom Bong bridge.',
  eat: 'Seafood at the fishing port below the hill.'
},

'NTR-hon-mun': {
  intro: [
    'Hon Mun is an island about ten kilometres off Nha Trang and the core of a marine protected area declared in 2001, the first in Vietnam. The reef around it has the highest recorded coral diversity in the country, with something over three hundred and fifty species, and it is the main diving site on this coast.',
    'It has also been in trouble. Surveys in 2022 found that coral cover in the protected zone had collapsed from around sixty per cent to a small fraction of that, attributed to a combination of bleaching, storm damage, overtourism, anchoring and construction runoff. The authorities closed diving and snorkelling in the worst-affected area while a recovery plan was drawn up, and access has since been managed more tightly.',
    'What that means for a visitor changes year to year, so checking current conditions is worth doing. The diving at the deeper sites and at Hon Mot and Hon Tam remains reasonable, visibility runs fifteen to twenty metres in the calm months, and the operators who use buoys and brief properly on not touching anything are the ones to use.'
  ],
  see: [
    { n: 'The diving',
      d: 'The main site on this coast, with fifteen to twenty metres of visibility from February to August.' },
    { n: 'The coral diversity',
      d: 'Over three hundred and fifty species recorded, the highest in Vietnam, though cover has declined badly.' },
    { n: 'The 2022 closure',
      d: 'Parts of the reserve were closed after a collapse in coral cover. Check what is open before booking.' },
    { n: 'Hon Mot and Hon Tam',
      d: 'Nearby islands on the same day boats, with snorkelling and less pressure on the reef.' },
    { n: 'Choosing an operator',
      d: 'Mooring buoys rather than anchors, and a proper briefing about not touching the coral.' },
    { n: 'The deeper sites',
      d: 'Less affected than the shallows, and where the better diving now is.' }
  ],
  when: 'February to August for visibility. Check current access restrictions before booking.',
  stay: 'A day.',
  move: 'Day boats and dive boats from Nha Trang, twenty-five minutes.',
  eat: 'On the boat, usually a seafood lunch at anchor.'
},

'NTR-mui-ne': {
  intro: [
    'Mui Ne is a strip of coast in Binh Thuan province about two hundred kilometres northeast of Saigon, and it is Vietnam’s kitesurfing centre. A narrow road runs for ten kilometres between the beach and the hills with resorts, guesthouses and restaurants along it, and there is no real town.',
    'The wind is the industry. From about November to April the northeast monsoon blows reliably across the bay at fifteen to twenty-five knots, which has produced a substantial kitesurfing and windsurfing scene with a dozen schools and a Russian-speaking clientele that arrived in the 2000s and largely stayed.',
    'The beach itself has eroded badly in places and some stretches are now sea wall rather than sand, which is the main thing to check before booking a particular resort. The other attraction is geological: large sand dunes immediately inland, white and red, which look nothing like the rest of Vietnam.'
  ],
  see: [
    { n: 'Kitesurfing',
      d: 'November to April, fifteen to twenty-five knots across the bay, with a dozen schools on the strip.' },
    { n: 'The white dunes',
      d: 'Twenty-five kilometres northeast, large and genuinely desert-like, with a lake at their foot.' },
    { n: 'The red dunes',
      d: 'Closer to town, smaller, orange, best at sunset, and busy with children renting plastic sleds.' },
    { n: 'The Fairy Stream',
      d: 'A shallow stream through eroded red sandstone, walked barefoot for about a kilometre.' },
    { n: 'The fishing village',
      d: 'At the eastern end, with the basket coracle fleet and the morning fish market on the sand.' },
    { n: 'Checking the beach',
      d: 'Erosion has taken some stretches entirely. Worth checking a specific resort before booking.' }
  ],
  when: 'November to April for wind. The summer is calmer and hotter, and better for swimming.',
  stay: 'Three nights.',
  move: 'Four to five hours from Saigon by bus or train to Phan Thiet, then twenty minutes.',
  eat: 'Seafood at the fishing village end, and a great many Russian and European restaurants on the strip.'
},

'NTR-mui-ne-dunes': {
  intro: [
    'The dunes at Mui Ne are two separate fields. The red dunes are close to the main strip, a few hundred metres across, orange from the iron in the sand, and busy; the white dunes are twenty-five kilometres northeast, much larger, pale and genuinely desert in character, with a freshwater lake at their foot and lotus in it.',
    'They exist because the local geology produces a lot of sand and the monsoon winds pile it against the hills, and the colours come from the different parent rock in each area. The white field runs for several kilometres and the ridges are high enough that from the top you cannot see anything built.',
    'Both are organised for visitors, which means quad bikes, jeeps and children hiring plastic sleds, and the standard trip is a four-in-the-morning jeep tour taking in the white dunes for sunrise, the red dunes, the Fairy Stream and the fishing village. It is heavily packaged and the sunrise over the white dunes is worth getting up for anyway.'
  ],
  see: [
    { n: 'Sunrise on the white dunes',
      d: 'From the top of the ridges, with nothing built in sight. The reason for the four in the morning start.' },
    { n: 'The lake',
      d: 'Freshwater with lotus, at the foot of the white dunes, which is an odd thing to find in sand.' },
    { n: 'The red dunes at sunset',
      d: 'Smaller and closer, orange from the iron in the sand, with sled hire and a crowd.' },
    { n: 'The quad bikes',
      d: 'Available at both fields, loud, and the reason parts of the dunes are chewed up.' },
    { n: 'Walking instead',
      d: 'Twenty minutes out from the drop-off point puts you beyond everybody else.' },
    { n: 'The jeep tour',
      d: 'The standard package: dunes, Fairy Stream and fishing village, leaving at four in the morning.' }
  ],
  when: 'November to April. Sunrise for the white dunes, sunset for the red.',
  stay: 'Half a day.',
  move: 'White dunes twenty-five kilometres northeast of Mui Ne, red dunes five. Jeep tour or motorbike.',
  eat: 'Stalls at both sites, and the fishing village on the way back.'
},

'NTR-ninh-van': {
  intro: [
    'Ninh Van Bay is north of Nha Trang on a peninsula with no road to it, which is the whole proposition: you arrive by boat across the bay in about twenty minutes, and the only things there are three or four high-end resorts tucked into separate coves between granite boulders and forest.',
    'The geography does the work. Granite headlands run down into clear water, the coves are small and separate, and the hills behind are forested and undeveloped. The water is calm because the bay is sheltered, the snorkelling off the rocks is reasonable, and there is nothing to do except be there.',
    'This is the most expensive stretch of coast in Vietnam and there is no budget option; the resorts are the only accommodation and there is no village, no shop and no road out. For a certain kind of trip that is exactly right, and the contrast with the high-rise strip twenty minutes away across the water is extreme.'
  ],
  see: [
    { n: 'Arriving by boat',
      d: 'Twenty minutes across the bay from Nha Trang, which is the only way in.' },
    { n: 'The coves',
      d: 'Small and separate between granite headlands, one per resort, with clear calm water.' },
    { n: 'The snorkelling',
      d: 'Off the rocks at the edges of the coves, reasonable coral and plenty of fish.' },
    { n: 'The forested hills',
      d: 'Behind the bay, undeveloped, with walking trails from the resorts.' },
    { n: 'The absence of a road',
      d: 'No road, no village, no shop. This is the point and also the limitation.' },
    { n: 'Doc Let as the alternative',
      d: 'Further north, reachable by road, with a long white beach and a fraction of the price.' }
  ],
  when: 'February to August. October to December is the wet season on this coast.',
  stay: 'Three or four nights.',
  move: 'Boat from Ninh Hoa or Nha Trang, arranged by the resort. There is no road access.',
  eat: 'Resort restaurants, which is the only option.'
},

'NTR-doc-let': {
  intro: [
    'Doc Let is a beach about fifty kilometres north of Nha Trang, a long strip of very white fine sand with shallow water and casuarinas behind it, and it is considerably quieter than anything in the city. It is used mainly by Vietnamese visitors and a few resorts.',
    'The sand is the distinctive thing: it is unusually white and fine, which is why there is a large silica sand quarry operating nearby, and the water is shallow enough to wade a long way out. The beach runs for several kilometres with gaps in the development, so finding an empty stretch is easy.',
    'There are salt fields immediately inland, worked in the traditional way with evaporation pans and hand raking, which are worth ten minutes in the early morning when the light is low and the workers are out. Hon Khoi, the peninsula at the northern end, has the main salt production and a fishing village.'
  ],
  see: [
    { n: 'The sand',
      d: 'Unusually white and fine, with a silica quarry nearby that explains why.' },
    { n: 'The empty stretches',
      d: 'Several kilometres with gaps in the development, so an empty section is easy to find.' },
    { n: 'The salt fields',
      d: 'Inland at Hon Khoi, worked by hand with evaporation pans, best at dawn.' },
    { n: 'The shallow water',
      d: 'Wadeable a long way out, which is why Vietnamese families come here.' },
    { n: 'Hon Khoi',
      d: 'The peninsula at the northern end, with the salt production and a fishing village.' },
    { n: 'Going midweek',
      d: 'Weekends bring Nha Trang and Ninh Hoa families. Midweek it is close to empty.' }
  ],
  when: 'February to August. The salt harvest runs roughly January to June.',
  stay: 'Two nights.',
  move: 'Fifty kilometres north of Nha Trang. Taxi, Grab or a rented motorbike.',
  eat: 'Seafood at the resorts and at the village on Hon Khoi.'
},

'NTR-thap-ba': {
  intro: [
    'Thap Ba is a mud bath and hot spring complex on the northern edge of Nha Trang, below the Po Nagar towers, and it has been operating since the 1990s. The mud is mineral, drawn from a local source, and the water comes from a thermal spring at around forty degrees.',
    'The arrangement is simple: you are given a tub, in the open air, filled with warm mineral mud, which you sit in for about fifteen minutes; then you rinse, then move into a hot mineral pool, then a cooler swimming pool, then sit in the sun. The mud is supposed to do things for the skin and the circulation, and the most defensible claim is that it is pleasant.',
    'It has become a standard Nha Trang activity, which means it can be busy, and several competing complexes have opened nearby offering the same thing at various levels of polish. Thap Ba is the original and the most straightforward; the newer ones are smarter and more expensive. Early morning or late afternoon avoids the tour groups.'
  ],
  see: [
    { n: 'The mud tubs',
      d: 'Open-air, warm mineral mud, fifteen minutes, which is the core of the visit.' },
    { n: 'The hot mineral pool',
      d: 'Around forty degrees from a thermal spring, after the mud and the rinse.' },
    { n: 'The sequence',
      d: 'Mud, rinse, hot pool, cool pool, sun. Following it in order is most of the pleasure.' },
    { n: 'Po Nagar above',
      d: 'The Cham towers are a few hundred metres away, which makes an obvious pairing.' },
    { n: 'The newer complexes',
      d: 'I-Resort and others nearby, smarter and pricier, offering the same thing.' },
    { n: 'Early or late',
      d: 'Tour groups fill the middle of the day. First thing or after four is a different experience.' }
  ],
  when: 'Any time. Early morning or late afternoon.',
  stay: 'Two hours.',
  move: 'Three kilometres north of central Nha Trang near Po Nagar. Taxi or Grab.',
  eat: 'A cafe on site, and seafood at the fishing port nearby.'
},

'NTR-whale-island': {
  intro: [
    'Hon Ong, which everybody calls Whale Island, is a small island in Van Phong bay about eighty kilometres north of Nha Trang, with a single resort on it and nothing else. Jacques Cousteau dived here in 1993 and the resort has made reasonable use of that ever since.',
    'The island is reached by boat from Dam Mon on the Hon Gom peninsula, which is itself a long drive north and then east along a sand spit. There are two beaches, a hill you can walk up, forest with monitor lizards in it, and a dive centre; there is no village, no shop and no road.',
    'The diving in Van Phong bay is good and quiet, with soft coral, nudibranchs and macro life rather than big animals, and whale sharks are occasionally seen between April and July, which is where the name partly comes from. The bay is also one of the deepest natural harbours in Southeast Asia and there are periodic plans to develop it industrially.'
  ],
  see: [
    { n: 'The diving',
      d: 'Soft coral and macro life in Van Phong bay, quiet, with whale sharks occasionally from April to July.' },
    { n: 'The two beaches',
      d: 'One on each side of the island, both empty except for resort guests.' },
    { n: 'The hill walk',
      d: 'Up through forest to the top of the island, with the bay on all sides.' },
    { n: 'The isolation',
      d: 'One resort, no village, no shop, no road. The entire proposition.' },
    { n: 'Van Phong bay',
      d: 'One of the deepest natural harbours in Southeast Asia, and periodically slated for development.' },
    { n: 'The journey',
      d: 'Three hours north from Nha Trang then a boat, which is most of why it is quiet.' }
  ],
  when: 'February to August. April to July for a chance of whale sharks.',
  stay: 'Three nights.',
  move: 'Three hours north of Nha Trang to Dam Mon, then a twenty-minute boat arranged by the resort.',
  eat: 'The resort, which is the only food on the island.'
},

'NTR-yang-bay': {
  intro: [
    'Yang Bay is a waterfall park about forty-five kilometres west of Nha Trang in the hills, with three falls, a hot mineral spring, and a Raglai cultural element that is the main thing worth examining. The Raglai are one of the highland groups of Khanh Hoa province.',
    'The falls themselves are reasonable rather than spectacular: a main drop of about twenty metres into a pool, with a second and third upstream, all swimmable, and a stream with stepped pools along it. The hot spring has been piped into foot baths and small pools, which is pleasant after a walk.',
    'The park also runs crocodile feeding, a bear enclosure, ostrich riding and pig racing, which is worth being clear about before buying a ticket: these are the things a lot of Vietnamese visitors come for, and whether you want to pay for them is a reasonable question. The Raglai gong music performances are the genuine part, and the forest and the pools are the reason to come.'
  ],
  see: [
    { n: 'The main falls',
      d: 'About twenty metres into a swimmable pool, with two more falls upstream and stepped pools between.' },
    { n: 'The hot spring',
      d: 'Piped into foot baths and small pools, which is good after walking the stream.' },
    { n: 'The Raglai gong music',
      d: 'Performed by local musicians, and a UNESCO-listed highland tradition.' },
    { n: 'The forest walk',
      d: 'Along the stream between the three falls, which is the best part of the park.' },
    { n: 'The animal attractions',
      d: 'Crocodile feeding, a bear enclosure, ostrich riding and pig racing. Decide before you buy a ticket.' },
    { n: 'The drive up',
      d: 'Forty-five kilometres west through hills and farmland, which is pleasant in itself.' }
  ],
  when: 'February to August. The falls have most water from June to October.',
  stay: 'Half a day.',
  move: 'Forty-five kilometres west of Nha Trang. Taxi, motorbike or an organised trip.',
  eat: 'Restaurants in the park, including grilled meat and highland dishes.'
}
};

/* Look-up used by the place page. */
function vnGuide(id){ return VN_GUIDE[id] || null; }
function vnGuideCount(){ return Object.keys(VN_GUIDE).length; }
