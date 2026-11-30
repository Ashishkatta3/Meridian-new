/* ===========================================================
   PERU — the written guides

   One entry per place: three paragraphs of introduction, six
   things to see, and the four practical lines the place page
   renders as a table. Loaded on demand by core/lazy.js rather
   than on first paint, because it is large and almost nobody
   opens every place.

   PE_WIKI is the override list for the photo lookup: the
   title to ask Wikipedia for when the place name alone would
   land on the wrong article or on a disambiguation page.
   =========================================================== */

const PE_WIKI = {
  "CUS-san-blas": "San Blas, Cusco",
  "LMA-centro-historico": "Historic Centre of Lima",
  "LMA-miraflores": "Miraflores District, Lima",
  "LMA-barranco": "Barranco District, Lima",
  "LMA-larco-museum": "Larco Museum",
  "LMA-huaca-pucllana": "Huaca Pucllana",
  "LMA-pachacamac": "Pachacamac",
  "LMA-circuito-magico": "Parque de la Reserva",
  "LMA-callao-monumental": "Callao",
  "LMA-lomas-lachay": "Lomas de Lachay",
  "LMA-paracas-road": "Asia District",
  "CUS-cusco-city": "Cusco",
  "CUS-sacsayhuaman": "Sacsayhuamán",
  "CUS-qorikancha": "Coricancha",
  "CUS-rainbow-mountain": "Vinicunca",
  "CUS-humantay": "Humantay",
  "CUS-salkantay": "Salkantay",
  "CUS-tipon": "Tipón",
  "CUS-pikillacta": "Pikillaqta",
  "CUS-andahuaylillas": "Andahuaylillas",
  "CUS-choquequirao": "Choquequirao",
  "CUS-ausangate": "Ausangate",
  "CUS-maras-moray": "Moray (Inca ruin)",
  "SAC-machu-picchu": "Machu Picchu",
  "SAC-inca-trail": "Inca Trail to Machu Picchu",
  "SAC-ollantaytambo": "Ollantaytambo",
  "SAC-pisac": "Písac",
  "SAC-chinchero": "Chinchero District",
  "SAC-urubamba": "Urubamba, Peru",
  "SAC-aguas-calientes": "Machupicchu, Peru",
  "SAC-huayna-picchu": "Huayna Picchu",
  "SAC-moray-salineras": "Maras, Peru",
  "SAC-lares-trek": "Lares, Peru",
  "SAC-huchuy-qosqo": "Huchuy Qosqo",
  "TIT-lake-titicaca": "Lake Titicaca",
  "TIT-uros": "Uros",
  "TIT-taquile": "Taquile",
  "TIT-amantani": "Amantaní",
  "TIT-puno": "Puno",
  "TIT-sillustani": "Sillustani",
  "TIT-pucara": "Pucará, Peru",
  "TIT-lampa": "Lampa, Peru",
  "TIT-aguas-calientes-putina": "Putina District",
  "AQP-arequipa": "Arequipa",
  "AQP-santa-catalina": "Monastery of Santa Catalina",
  "AQP-colca-canyon": "Colca Canyon",
  "AQP-juanita-mummy": "Mummy Juanita",
  "AQP-misti": "Misti",
  "AQP-chivay": "Chivay",
  "AQP-salinas-aguada": "Salinas y Aguada Blanca National Reserve",
  "AQP-cotahuasi": "Cotahuasi Canyon",
  "AQP-toro-muerto": "Toro Muerto",
  "AQP-mejia-lagoons": "Mejía Lagoons National Sanctuary",
  "ICA-nazca-lines": "Nazca Lines",
  "ICA-huacachina": "Huacachina",
  "ICA-paracas": "Paracas National Reserve",
  "ICA-ballestas": "Ballestas Islands",
  "ICA-ica-pisco": "Ica, Peru",
  "ICA-chauchilla": "Chauchilla Cemetery",
  "ICA-cahuachi": "Cahuachi",
  "ICA-tambo-colorado": "Tambo Colorado",
  "ICA-pisco-town": "Pisco, Peru",
  "ICA-cerro-blanco": "Cerro Blanco (Peru)",
  "AYA-ayacucho": "Ayacucho",
  "AYA-wari": "Wari (archaeological site)",
  "AYA-quinua": "Quinua District",
  "AYA-vilcashuaman": "Vilcashuamán",
  "AYA-millpu": "Huancaraylla District",
  "AYA-huancayo": "Huancayo",
  "AYA-huancavelica": "Huancavelica",
  "AYA-concepcion-ocopa": "Santa Rosa de Ocopa Convent",
  "ANC-huaraz": "Huaraz",
  "ANC-laguna-69": "Laguna 69",
  "ANC-huascaran": "Huascarán National Park",
  "ANC-santa-cruz-trek": "Santa Cruz trek",
  "ANC-pastoruri": "Pastoruri Glacier",
  "ANC-chavin-de-huantar": "Chavín de Huántar",
  "ANC-laguna-paron": "Parón Lake",
  "ANC-huayhuash": "Cordillera Huayhuash",
  "ANC-caral": "Caral",
  "ANC-sechin": "Sechin Bajo",
  "ANC-chacas": "Chacas District",
  "TRU-chan-chan": "Chan Chan",
  "TRU-huacas-del-sol-luna": "Huaca del Sol",
  "TRU-trujillo": "Trujillo, Peru",
  "TRU-huanchaco": "Huanchaco",
  "TRU-chicama": "Puerto Chicama",
  "TRU-el-brujo": "Lady of Cao",
  "TRU-otuzco": "Otuzco",
  "TRU-pacasmayo": "Pacasmayo",
  "LAM-sipan": "Huaca Rajada",
  "LAM-tumbas-reales": "Royal Tombs of Sipán Museum",
  "LAM-tucume": "Túcume",
  "LAM-sican-museum": "Sicán National Museum",
  "LAM-chaparri": "Chaparrí Ecological Reserve",
  "LAM-chiclayo-market": "Chiclayo",
  "LAM-pimentel": "Pimentel District",
  "PIU-mancora": "Máncora",
  "PIU-vichayito": "Los Órganos District",
  "PIU-cabo-blanco": "Cabo Blanco, Peru",
  "PIU-tumbes-mangroves": "Tumbes Mangroves National Sanctuary",
  "PIU-punta-sal": "Punta Sal",
  "PIU-catacaos": "Catacaos",
  "PIU-huancabamba": "Huancabamba District",
  "PIU-colan": "Colán District",
  "CAJ-kuelap": "Kuélap",
  "CAJ-gocta": "Gocta Cataracts",
  "CAJ-karajia": "Karajía",
  "CAJ-chachapoyas": "Chachapoyas, Peru",
  "CAJ-revash": "Revash",
  "CAJ-leymebamba": "Leymebamba",
  "CAJ-cajamarca-city": "Cajamarca",
  "CAJ-cumbemayo": "Cumbemayo",
  "CAJ-banos-del-inca": "Baños del Inca District",
  "CAJ-yumbilla": "Yumbilla Falls",
  "CAJ-huembo": "Marvelous spatuletail",
  "IQU-iquitos": "Iquitos",
  "IQU-belen-market": "Belén, Iquitos",
  "IQU-pacaya-samiria": "Pacaya–Samiria National Reserve",
  "IQU-allpahuayo-mishana": "Allpahuayo-Mishana National Reserve",
  "IQU-nauta-amazon": "Nauta",
  "IQU-pilpintuwasi": "Padre Cocha",
  "IQU-quistococha": "Quistococha",
  "IQU-tamshiyacu-tahuayo": "Tamshiyacu Tahuayo Reserve",
  "MDD-tambopata": "Tambopata National Reserve",
  "MDD-manu": "Manú National Park",
  "MDD-puerto-maldonado": "Puerto Maldonado",
  "MDD-sandoval": "Lake Sandoval",
  "MDD-cocha-cashu": "Cocha Cashu Biological Station"
};

const PE_GUIDE = {
'CUS-cusco-city': {
  intro: [
    'Cusco was the capital of Tawantinsuyu, the Inca state, and the word means navel in Quechua. The city was laid out in the shape of a puma, with Sacsayhuamán as the head, and the four main roads out of the central square ran to the four quarters of the empire, which is how the Inca understood administration.',
    'The Spanish took it in 1533 and built on top of it, which turned out to be the only thing they could do: the Inca masonry was too well made to take apart. So Santo Domingo stands on the walls of the Qorikancha, the cathedral on the palace of Wiracocha, and half the colonial buildings in the centre sit on Inca courses that are visibly better built than anything above them.',
    'It is at three thousand three hundred and ninety-nine metres. People fly in from sea level and start walking uphill, and a good proportion of them spend their first day in bed. The city is also the most visited in Peru by a long way, with everything that follows from that.'
  ],
  see: [
    { n: 'Qorikancha',
      d: 'The Inca sun temple, once sheeted in gold, with a Dominican convent built directly onto its walls, which the 1950 earthquake left standing while the convent fell.' },
    { n: 'The twelve-angled stone',
      d: 'On Hatun Rumiyoc, a single block cut with twelve corners to fit its neighbours without mortar, which is the demonstration piece.' },
    { n: 'San Blas',
      d: 'Up a steep flight of steps, the craft quarter, with workshops, a pulpit carved from one piece of cedar and the best view over the roofs.' },
    { n: 'The cathedral',
      d: 'On Wiracocha’s palace, with a Last Supper by Marcos Zapata in which the dish is a guinea pig.' },
    { n: 'San Pedro market',
      d: 'For the fruit you have not heard of, the cheese, the soup counters and the frog juice, which is sold openly as a tonic.' },
    { n: 'Inti Raymi',
      d: '24 June, the sun festival re-enacted at Sacsayhuamán with several hundred performers, which fills every bed in the city.' }
  ],
  when: 'May to September is dry and cold. June for Inti Raymi. December to March is wet and much quieter.',
  stay: 'Three nights, and ideally not the first three of the trip.',
  move: 'Flights from Lima in an hour and a quarter. The historic centre is walkable, steeply.',
  eat: 'Cuy if you want to say you have, alpaca which is genuinely good, and the soups, which at this altitude are what you will actually want.'
},

'CUS-sacsayhuaman': {
  intro: [
    'Sacsayhuamán sits on the hill above Cusco and consists of three terraced zigzag walls built from blocks that run up to around a hundred and twenty tonnes, fitted together without mortar so closely that a knife blade will not go between them. The largest stones are over five metres high.',
    'How they were moved and cut is not fully explained. The quarry is several kilometres away and downhill from parts of the route, there were no wheels and no iron tools, and the blocks are irregular polygons each shaped to its neighbours rather than cut to a standard size. The working theory involves ramps, levers, sand abrasion and very large numbers of people.',
    'The Spanish used it as a quarry for Cusco for four centuries, which is why only the lower courses remain. Even so, what is left is the most impressive stonework in the Americas, and the three towers that stood above the walls are gone entirely.'
  ],
  see: [
    { n: 'The zigzag walls',
      d: 'Three terraces of polygonal blocks up to a hundred and twenty tonnes, fitted without mortar, which is the whole point of coming.' },
    { n: 'The largest stones',
      d: 'In the lower terrace, over five metres high, with the fit visible along the joints.' },
    { n: 'Muyuqmarka',
      d: 'The circular foundations on the hill behind, which was a tower with a water system in it, demolished by the Spanish.' },
    { n: 'The rodadero',
      d: 'A polished rock outcrop opposite, worn smooth, which local children slide down and which was probably a ceremonial feature.' },
    { n: 'The view',
      d: 'The whole of Cusco laid out below, which is the best orientation to the city you will get.' },
    { n: 'Inti Raymi',
      d: '24 June, when the sun festival is staged on the esplanade in front of the walls.' }
  ],
  when: 'Year round. Early morning or late afternoon for the light on the stone and for fewer people.',
  stay: 'Two hours.',
  move: 'A steep thirty-minute walk up from the Plaza de Armas, or ten minutes by taxi. Included in the Boleto Turístico.',
  eat: 'Nothing on site. Back down in San Blas.'
},

'CUS-qorikancha': {
  intro: [
    'The Qorikancha was the most important building in the Inca empire. Its walls were lined with sheets of gold, there was a garden of gold and silver maize, and mummies of previous rulers were kept there and brought out for ceremonies. The Spanish stripped it within months of arriving.',
    'Then they gave the site to the Dominicans, who built a convent on it. What survives is the Inca stonework at the lower level, including a curved wall of extraordinary precision, with seventeenth-century arcades on top of it, and the join between the two is the whole history of the conquest in one building.',
    'In 1950 an earthquake badly damaged the colonial structure and left the Inca walls standing unmoved, which caused a certain amount of reflection at the time. The restoration deliberately exposed more of the Inca fabric, which is why you can now see the original chambers.'
  ],
  see: [
    { n: 'The curved wall',
      d: 'On the Avenida El Sol side, a perfectly fitted arc of andesite, which is the single best piece of Inca masonry in the city.' },
    { n: 'The surviving chambers',
      d: 'Trapezoidal niches and doorways inside the convent, with the stone fitted to tolerances that photograph badly and astonish in person.' },
    { n: 'The join',
      d: 'Inca courses below, Spanish arches above, visible throughout, which is the clearest statement of what happened here.' },
    { n: 'The 1950 earthquake',
      d: 'Explained on site: the convent fell, the Inca walls did not, and the restoration took the lesson.' },
    { n: 'The garden',
      d: 'Where the gold maize and llamas stood, now lawn, below the convent terrace.' },
    { n: 'The Coricancha museum',
      d: 'A separate underground museum beneath the garden, included in the Boleto Turístico, with the excavated material.' }
  ],
  when: 'Year round. Mornings are quieter than afternoons.',
  stay: 'An hour and a half.',
  move: 'A ten-minute walk down from the Plaza de Armas.',
  eat: 'Nothing on site. The Avenida El Sol and San Blas are both close.'
},

'CUS-san-blas': {
  intro: [
    'San Blas is the quarter above the Plaza de Armas, reached up a flight of steps steep enough that at three thousand four hundred and fifty metres you will stop halfway. It was the artisan district under the Inca and under the Spanish and it still is, which is unusual continuity.',
    'The church of San Blas, from 1562, contains a pulpit carved from a single piece of cedar with a skull at the top that is said locally to be the carver’s own, placed there under the terms of his commission. It is one of the great pieces of colonial woodcarving in the Americas.',
    'The streets around it are workshops and galleries, several of them run by families who have been doing the same work for generations, and the plaza at the top has cafés with a view down over the tiled roofs of the whole centre.'
  ],
  see: [
    { n: 'The pulpit',
      d: 'Carved from one piece of cedar, with a skull at the top said to be the carver’s, in the church of San Blas.' },
    { n: 'The workshops',
      d: 'Silver, textile and woodcarving, several in family hands for generations, on Carmen Alto and the lanes off it.' },
    { n: 'The plaza',
      d: 'At the top of the steps, with a fountain and cafés, and the best view over the roofs of Cusco.' },
    { n: 'Hatun Rumiyoc',
      d: 'The Inca wall on the way up, with the twelve-angled stone in it, which was the palace of Inca Roca.' },
    { n: 'The Saturday market',
      d: 'Small, in the plaza, with local craft rather than the wholesale alpaca of the main square.' },
    { n: 'The climb',
      d: 'Which is the first altitude test most visitors get. Take it slowly; everybody stops.' }
  ],
  when: 'Year round. Late afternoon for the light on the roofs.',
  stay: 'Half a day.',
  move: 'Fifteen minutes uphill on foot from the Plaza de Armas, which at this altitude takes longer than it sounds.',
  eat: 'Several good restaurants in the quarter, and the chicharrón places on the way up.'
},

'CUS-rainbow-mountain': {
  intro: [
    'Vinicunca is a ridge at around five thousand and thirty-six metres with bands of red, ochre, turquoise, lavender and yellow running across it, produced by different mineral layers weathering at different rates: iron oxides for the red, chlorite for the green, sulphur for the yellow.',
    'Almost nobody had heard of it before about 2015. The glacier that covered it retreated, local people noticed what was underneath, and within a few years it went from unknown to several thousand visitors a day. The road was improved, the community charges an entry fee, and horses are available for the last stretch.',
    'The altitude is the problem. Five thousand metres is higher than anywhere most visitors will have been, the walk gains several hundred metres, and the standard day trip leaves Cusco at four in the morning, which gives no acclimatisation at all. A significant number of people turn back and some need oxygen.'
  ],
  see: [
    { n: 'The ridge',
      d: 'Bands of red, green, yellow and lavender across the slope, strongest in morning light before the cloud builds.' },
    { n: 'The walk',
      d: 'Around five kilometres from the car park, gaining several hundred metres to just over five thousand, which is the whole difficulty.' },
    { n: 'The horses',
      d: 'Available from the car park to near the top, run by the community, which is a legitimate option rather than a cop-out.' },
    { n: 'Red Valley',
      d: 'A separate valley beside it, deep rust red, with its own small fee and a fraction of the people.' },
    { n: 'Ausangate',
      d: 'The six thousand three hundred metre peak visible from the ridge, which is the sacred mountain of this region.' },
    { n: 'The altitude',
      d: 'Spend at least three days in Cusco first. The four in the morning departure from sea level two days earlier is how people get hurt.' }
  ],
  when: 'May to September for clear mornings. The colours need sun, and the cloud builds from late morning most days.',
  stay: 'A long day from Cusco, or a night at Pitumarca to start later and walk in the quiet.',
  move: 'Three hours by road from Cusco to the trailhead, which is why the tours leave before dawn.',
  eat: 'Breakfast and lunch are included on tours. Nothing on the mountain beyond a few stalls.'
},

'CUS-humantay': {
  intro: [
    'Laguna Humantay sits at about four thousand two hundred metres directly below the Humantay glacier, and the water is turquoise because of rock flour: glacial silt ground so fine that it stays suspended and scatters light. The lake is fed by the ice above it and is cold enough to be unpleasant to touch.',
    'It is at Soraypampa, which is also the first camp on the Salkantay trek, and the walk up from the road is about an hour of steep switchbacks gaining four hundred metres. The altitude makes that harder than the distance suggests and the horses waiting at the bottom do good business.',
    'Humantay and Salkantay are both apus, mountain spirits, and offerings are still made at the lake. Visitors are asked not to swim in it, which is both an environmental and a religious matter, and the request is reasonable on both counts.'
  ],
  see: [
    { n: 'The lake',
      d: 'Turquoise from glacial rock flour, at four thousand two hundred metres, with the glacier directly above it.' },
    { n: 'The walk up',
      d: 'About an hour of steep switchbacks from Soraypampa, gaining four hundred metres, with horses available at the bottom.' },
    { n: 'The Humantay glacier',
      d: 'Hanging above the lake, which calves occasionally with a crack that carries across the water.' },
    { n: 'Salkantay',
      d: 'Six thousand two hundred and seventy-one metres, visible from the ridge above the lake, which is the next valley over.' },
    { n: 'The offerings',
      d: 'Stone cairns and coca leaves at the lake edge. This is an active religious site; leave them alone.' },
    { n: 'Soraypampa',
      d: 'The camp at the bottom, at three thousand nine hundred metres, where the Salkantay trek starts.' }
  ],
  when: 'May to September. Go early; cloud comes in over the lake by late morning on most days.',
  stay: 'A long day from Cusco.',
  move: 'Three hours by road to Soraypampa, usually on a tour leaving around four in the morning.',
  eat: 'Breakfast at Mollepata on the way, which is standard, and lunch provided.'
},

'CUS-salkantay': {
  intro: [
    'The Salkantay trek runs from Mollepata to Machu Picchu over about five days and seventy kilometres, crossing a pass at four thousand six hundred and thirty metres directly under Salkantay, which at six thousand two hundred and seventy-one metres is the highest peak in the Vilcabamba range.',
    'It needs no permit, which is the reason a great many people walk it: the Inca Trail sells out months ahead and this does not. It is also higher, harder and in many opinions more spectacular, dropping from the glacier pass into cloud forest and then into the subtropical Santa Teresa valley.',
    'The standard itinerary camps at Soraypampa, Chaullay, Lucmabamba and Aguas Calientes, with the last day either a walk in along the railway or a train. Several operators now use dome lodges rather than tents, which has changed the character of the route and the price.'
  ],
  see: [
    { n: 'The Salkantay pass',
      d: 'Four thousand six hundred and thirty metres directly under the glacier, usually reached by mid-morning on day two.' },
    { n: 'Laguna Humantay',
      d: 'A side trip on the first afternoon from Soraypampa, which most itineraries include.' },
    { n: 'The descent to cloud forest',
      d: 'From the pass down into dense vegetation in a single afternoon, which is a climatic change of about four thousand metres’ worth.' },
    { n: 'Llactapata',
      d: 'An Inca site on the fourth day with the first view of Machu Picchu across the valley, which almost nobody gets.' },
    { n: 'The coffee',
      d: 'Grown at Lucmabamba, where several farms take walkers and demonstrate the whole process.' },
    { n: 'No permit',
      d: 'Which is why it is busy in high season. It is a route rather than a controlled trail.' }
  ],
  when: 'May to September. December to March is wet and the pass can be in snow.',
  stay: 'Five days.',
  move: 'Transport from Cusco to Mollepata is arranged by the operator. Book a reputable one; the altitude on day two is serious.',
  eat: 'Cooked by the crew, and better than it has any right to be at four thousand metres.'
},

'CUS-tipon': {
  intro: [
    'Tipón is a set of Inca agricultural terraces about half an hour from Cusco, and what distinguishes it is water. A spring at the top feeds a system of channels, drops and fountains that runs down through thirteen terraces and still works, five hundred years on, without having been restored.',
    'The hydraulic engineering is the reason engineers come here rather than archaeologists. The channels are cut in stone to precise gradients, the drops are designed to aerate and slow the flow, and the distribution across the terraces is calculated. The American Society of Civil Engineers has designated it a historic civil engineering landmark.',
    'It is usually read as a royal estate, possibly built by Wiracocha Inca for his father, with the terraces as much ceremonial as productive. Very few visitors come compared with the Sacred Valley sites, and the upper sections are often empty.'
  ],
  see: [
    { n: 'The water channels',
      d: 'Cut stone channels with calculated gradients and aeration drops, still carrying water without restoration.' },
    { n: 'The thirteen terraces',
      d: 'Each with its own irrigation outlet, stepped down the valley, with walls of fitted stone.' },
    { n: 'The main fountain',
      d: 'At the top, where the spring enters and is split four ways, which is the centre of the whole system.' },
    { n: 'The upper sector',
      d: 'A steep walk above the main terraces, with more structures and almost nobody on it.' },
    { n: 'The engineering',
      d: 'Worth looking at closely: the gradients, the splitting and the way the drops are shaped to control the flow.' },
    { n: 'The cuy',
      d: 'Tipón village below is where Cusco goes for roast guinea pig, which is a genuine local institution.' }
  ],
  when: 'Year round. Mornings for the light on the terraces.',
  stay: 'Two hours.',
  move: 'Half an hour from Cusco by car or colectivo. Included in the Boleto Turístico.',
  eat: 'Cuy in Tipón village, at one of the dozen places that specialise in it.'
},

'CUS-pikillacta': {
  intro: [
    'Pikillacta was built by the Wari, the empire that ran much of Peru from Ayacucho between about 600 and 1000 AD, four centuries before the Inca. It covers around twenty-five square kilometres with more than seven hundred structures on a strict rectangular grid, and the walls stand to several metres.',
    'It is an administrative city rather than a ceremonial one: rows of identical rectangular compounds, two and three storeys high, with very few doors and no obvious plazas. The interpretation is that it was built to house and control a resettled population, which is what Wari provincial administration seems to have done.',
    'It was abandoned around 1100, deliberately, with the doorways walled up and the buildings burned. Why is not known. The site is on the road from Cusco to the Sacred Valley and very few people stop at it.'
  ],
  see: [
    { n: 'The grid',
      d: 'Seven hundred rectangular compounds on a rigid plan, which is utterly unlike Inca architecture and is the point.' },
    { n: 'The walls',
      d: 'Standing to several metres in places, originally plastered white, in rough stone rather than fitted blocks.' },
    { n: 'The blocked doorways',
      d: 'Walled up deliberately before the site was abandoned, which is visible and unexplained.' },
    { n: 'Rumicolca',
      d: 'A Wari aqueduct a kilometre away, later refaced by the Inca as a gateway, which shows both styles in one structure.' },
    { n: 'Laguna de Lucre',
      d: 'Below the site, with birds, which the city overlooked and probably drew on.' },
    { n: 'The emptiness',
      d: 'Half an hour from Cusco, a city of seven hundred buildings, and usually nobody there.' }
  ],
  when: 'Year round. The site is exposed; mornings are better.',
  stay: 'An hour and a half.',
  move: 'Half an hour from Cusco on the Urcos road. Included in the Boleto Turístico.',
  eat: 'Nothing on site. Tipón or Andahuaylillas.'
},

'CUS-andahuaylillas': {
  intro: [
    'From outside, the church of San Pedro Apóstol at Andahuaylillas is a plain adobe building with a bell gable, in a village square with pisonay trees in it. Inside it is painted and gilded from floor to ceiling, which is why it has been called the Sistine Chapel of the Andes.',
    'It was built by the Jesuits from around 1570 and decorated over the following century. The ceiling is a coffered Mudéjar design in gold and polychrome, the walls carry painted scenes with inscriptions in Spanish, Latin, Quechua and Aymara, and the organ from around 1610 is among the oldest working instruments in South America.',
    'It sits on the Ruta del Barroco Andino with three other churches, at Huaro, Canincunca and Urcos, which were restored together as a single project. The multilingual inscriptions are the interesting part: evangelisation here was conducted in the local languages as a matter of policy.'
  ],
  see: [
    { n: 'The ceiling',
      d: 'A coffered Mudéjar design in gold and colour, which is the first thing you see and takes some adjusting to.' },
    { n: 'The multilingual inscriptions',
      d: 'Spanish, Latin, Quechua and Aymara on the same walls, which says a good deal about how this was done.' },
    { n: 'The organ',
      d: 'From around 1610, restored and playable, which makes it one of the oldest working organs on the continent.' },
    { n: 'The baptistery',
      d: 'With a painted scene of the roads to heaven and hell, which is as direct a piece of instruction as exists.' },
    { n: 'The Ruta del Barroco Andino',
      d: 'Huaro, Canincunca and Urcos on the same road, restored as one project, all of them worth the stop.' },
    { n: 'The square',
      d: 'With pisonay trees, a fountain and a village that is almost entirely unaffected by the church’s fame.' }
  ],
  when: 'Year round. The light inside is better in the middle of the day.',
  stay: 'An hour and a half, or half a day for the whole route.',
  move: 'Forty minutes from Cusco on the Urcos road, with Pikillacta and Tipón on the way.',
  eat: 'Simple places on the square, and the chicharrón at Saylla on the way back.'
},

'CUS-choquequirao': {
  intro: [
    'Choquequirao is a royal Inca estate on a ridge above the Apurímac canyon, built from around 1450 and still unfinished when the Spanish arrived. It covers an area comparable with Machu Picchu and perhaps thirty per cent of it has been cleared, with the rest under vegetation.',
    'Getting there is a two-day walk in and two days out, dropping about fifteen hundred metres into the canyon from the trailhead at Cachora and climbing the same back up the other side. There is no road and no train. Something in the order of twenty to thirty people a day arrive, against several thousand at Machu Picchu.',
    'The terraces on the western side carry llamas picked out in white quartz set into the stonework, twenty-four of them, which were found only in the 1990s. A cable car has been proposed for years and would change everything about the place; for now it remains as hard to reach as it was.'
  ],
  see: [
    { n: 'The llama terraces',
      d: 'Twenty-four llamas picked out in white quartz set into dark terrace walls, found in the 1990s and unique.' },
    { n: 'The main plaza',
      d: 'With the usual Inca ceremonial arrangement, ringed by buildings, on a levelled ridge top.' },
    { n: 'The usnu',
      d: 'A truncated hill at the end of the ridge, levelled and faced, with the canyon dropping away on three sides.' },
    { n: 'The walk in',
      d: 'Two days from Cachora, down fifteen hundred metres to the Apurímac and up the other side, which is the hard part.' },
    { n: 'The unexcavated sections',
      d: 'Most of the site, visible as terraces and walls under vegetation, which is what Machu Picchu looked like in 1911.' },
    { n: 'The emptiness',
      d: 'A few dozen people a day. This is the single best argument for making the effort.' }
  ],
  when: 'April to October. The canyon is hot in the middle of the day in every season and the walk is serious.',
  stay: 'Four to five days.',
  move: 'Four hours by road from Cusco to Cachora, then on foot. Mules can carry packs and are strongly advised.',
  eat: 'Carried, or cooked by a crew. There are a few basic camps with food on the route.'
},

'CUS-ausangate': {
  intro: [
    'Ausangate is six thousand three hundred and eighty-four metres, the highest mountain in the Cusco region, and the most important apu in southern Peru. The circuit around it takes five or six days over four passes, three of them above five thousand metres, which makes it one of the highest trekking routes in the Andes.',
    'Almost nobody is on it. The route passes turquoise and red lakes coloured by minerals, hot springs at Pacchanta and Upis, glaciers coming down to the path, and alpaca herding settlements where families live permanently above four thousand two hundred metres. There are no hotels and no road for most of it.',
    'The Qoyllur Rit’i pilgrimage happens on the mountain’s flank before Corpus Christi, when tens of thousands of people walk up overnight to a glacier at four thousand six hundred metres. It is a Catholic festival sitting directly on top of a much older one and is on the UNESCO intangible list.'
  ],
  see: [
    { n: 'The circuit',
      d: 'Five or six days over four passes, three above five thousand metres, with no road access for most of it.' },
    { n: 'The coloured lakes',
      d: 'Turquoise, emerald and deep red depending on the minerals, strung along the route below the glaciers.' },
    { n: 'Pacchanta hot springs',
      d: 'Thermal pools at four thousand three hundred metres with the glacier in front of them, which after four days is remarkable.' },
    { n: 'The alpaca herders',
      d: 'Families living permanently above four thousand two hundred metres, whose stone corrals the route passes through.' },
    { n: 'Qoyllur Rit’i',
      d: 'Late May or early June, tens of thousands walking overnight to a glacier shrine, which is not a spectator event.' },
    { n: 'Vinicunca',
      d: 'The rainbow ridge, which is on the southern flank of the same massif and can be included on a longer circuit.' }
  ],
  when: 'May to September. Outside that the passes are snowbound and the route is not advisable.',
  stay: 'Six days for the full circuit.',
  move: 'Three hours by road from Cusco to Tinki, then on foot with horses or llamas for the loads.',
  eat: 'Carried or cooked by a crew. There is nothing to buy on the circuit.'
},

'CUS-maras-moray': {
  intro: [
    'Moray is a set of concentric circular terraces sunk into a natural depression, dropping about thirty metres from the rim to the floor. The temperature difference between the top and bottom rings can be as much as fifteen degrees, and the soil in each ring differs, with earth apparently brought in from elsewhere.',
    'The usual reading is that it was an agricultural research station: a place to test crops at different simulated altitudes and microclimates before distributing them across an empire that ran from sea level to four thousand metres. There is no direct documentary evidence, and it is the best explanation anyone has.',
    'Maras, a few kilometres away, is a salt extraction site worked since before the Inca: a warm salt spring is channelled into around three thousand shallow evaporation pans stepped down a hillside, each owned by a family in the village, and the salt is still raked off by hand.'
  ],
  see: [
    { n: 'The Moray terraces',
      d: 'Four concentric circular depressions, the largest thirty metres deep, with a measurable temperature gradient top to bottom.' },
    { n: 'The Maras salt pans',
      d: 'Three thousand shallow pans stepped down a hillside, fed by a warm salt spring, worked by hand by the village families.' },
    { n: 'The soils',
      d: 'Different in each ring at Moray, apparently imported, which is the main evidence for the research station reading.' },
    { n: 'The viewpoint',
      d: 'At Maras, above the pans, which is where the geometry of the whole system becomes clear.' },
    { n: 'Buying salt',
      d: 'Direct from the families at the pans, in several grades including a pink one, which is cheap and good.' },
    { n: 'The ride',
      d: 'Several operators run bicycles or quads between Maras, Moray and Chinchero, which is a good way to link them.' }
  ],
  when: 'Year round. The salt pans are worked in the dry season from about April to October; in the rains they flood.',
  stay: 'Half a day for both.',
  move: 'An hour from Cusco, or forty minutes from Urubamba. Moray is in the Boleto Turístico; Maras charges separately.',
  eat: 'Maras village has a few places, and Mil near Moray is a serious restaurant if you book well ahead.'
},

'SAC-machu-picchu': {
  intro: [
    'Machu Picchu was built around 1450 as a royal estate for Pachacuti, occupied for perhaps eighty years, and abandoned around the time of the Spanish conquest. The Spanish never found it, which is why it survives: no church was built on it and no stone was taken.',
    'Hiram Bingham was brought to it in 1911 by local farmers who were using the terraces, and he published it as a lost city, which it was not. What it is is a compact ceremonial and residential complex of around two hundred buildings on a ridge between two peaks, with terraces falling away on all sides and the Urubamba eight hundred metres below.',
    'There is no written record of it from any source. Everything said about its purpose is inference from the architecture, the astronomy and the burials, and a good deal of what visitors are told confidently is contested among the people who study it.'
  ],
  see: [
    { n: 'The Intihuatana',
      d: 'A carved stone post on the highest point of the site, aligned to the solstices, which the Spanish destroyed wherever they found one.' },
    { n: 'The Temple of the Sun',
      d: 'A curved wall of the finest masonry on the site, with two windows that take the solstice sunrises.' },
    { n: 'The Room of the Three Windows',
      d: 'On the main plaza, with trapezoidal openings framing the mountains opposite, which is deliberate.' },
    { n: 'The terraces',
      d: 'Falling away on all sides, with drainage built in, which is why the site is still standing on a very steep ridge.' },
    { n: 'The Sun Gate',
      d: 'Inti Punku, an hour’s walk up the Inca Trail from the site, which is how walkers arrive and is worth doing in reverse.' },
    { n: 'The circuits',
      d: 'Entry is on timed numbered circuits that do not all cover the same ground. Choose the circuit before you book the ticket.' }
  ],
  when: 'April to October is dry. Book months ahead in any season; the daily cap is enforced and the popular circuits sell out.',
  stay: 'Three to four hours on site, with a night at Aguas Calientes.',
  move: 'Train from Cusco or Ollantaytambo to Aguas Calientes, then a bus or a ninety-minute climb.',
  eat: 'Nothing on site and no large bags allowed in. Eat in Aguas Calientes before or after.'
},

'SAC-inca-trail': {
  intro: [
    'The Inca Trail proper is the last forty-three kilometres of a road network that ran to around forty thousand kilometres across the empire. It takes four days, crosses a pass at four thousand two hundred and fifteen metres called Dead Woman’s Pass, and passes five Inca sites before arriving at Machu Picchu through the Sun Gate.',
    'Five hundred permits are issued per day, which includes guides, porters and cooks, so the number of walkers is around two hundred. They go on sale in October for the following year and the June to August dates are gone within days. There is no way round this and no permits on the day.',
    'The trail closes for the whole of February each year for maintenance and because the rain makes it dangerous. Porter welfare was a serious problem for years and is now regulated with weight limits and minimum pay, which reputable operators observe and the cheapest ones test.'
  ],
  see: [
    { n: 'Dead Woman’s Pass',
      d: 'Four thousand two hundred and fifteen metres on the second morning, which is the hardest two hours of the four days.' },
    { n: 'Sayacmarca',
      d: 'A site on a spur reached by a staircase cut into the rock, on the third day, with the cloud forest below.' },
    { n: 'Wiñay Wayna',
      d: 'The last site before Machu Picchu, terraced down a steep slope with a water channel through it, and the best on the route.' },
    { n: 'The Sun Gate',
      d: 'Inti Punku, reached at dawn on the fourth morning, with the first sight of Machu Picchu below.' },
    { n: 'The original paving',
      d: 'Much of the route is on Inca stone, with steps and drains, which is what makes it different from any other trek here.' },
    { n: 'The porters',
      d: 'Who carry the camp. Ask your operator about weight limits and pay before booking; the regulations exist for a reason.' }
  ],
  when: 'April to October, closed in February. Permits go on sale in October for the following year and sell out fast.',
  stay: 'Four days.',
  move: 'Transport to kilometre 82 from Cusco is arranged by the operator. Return by train from Aguas Calientes.',
  eat: 'Cooked by the crew at each camp, and genuinely good.'
},

'SAC-ollantaytambo': {
  intro: [
    'Ollantaytambo is the only Inca town still inhabited on its original plan. The grid of the lower town, the canchas, the doorways and the water channels running down the middle of the streets are all Inca, and people live in them, which makes it the one place where you can see how an Inca settlement actually worked.',
    'Above it is the temple hill, with terraces climbing to an unfinished Sun Temple of six enormous monoliths of rose rhyolite, each over three metres high, quarried from a hillside six kilometres away and across a river. Several blocks are still lying on the ramp where work stopped.',
    'It was also the site of the one serious Inca victory over the Spanish, when Manco Inca flooded the plain below the town and routed Hernando Pizarro’s cavalry in 1537. The terraces he defended are still there and the account is worth reading before you climb them.'
  ],
  see: [
    { n: 'The temple hill',
      d: 'Terraces climbing to the unfinished Sun Temple, with six monoliths over three metres high, fitted but never completed.' },
    { n: 'The living town',
      d: 'The lower grid, Inca-planned and still occupied, with water channels down the street centres.' },
    { n: 'The quarry',
      d: 'Visible across the valley at Kachiqhata, with blocks abandoned on the route, which shows how the stone was moved.' },
    { n: 'Pinkuylluna',
      d: 'Storehouses on the cliff opposite, a free steep climb, with the best view of the temple hill and almost nobody on it.' },
    { n: 'The 1537 battle',
      d: 'Fought on the plain below, where Manco Inca flooded the ground and broke a Spanish cavalry charge.' },
    { n: 'The station',
      d: 'Trains to Aguas Calientes leave from here, which is why most people pass through, and the town deserves a night.' }
  ],
  when: 'Year round. It is at two thousand seven hundred and ninety-two metres, lower than Cusco, which makes it the better place to acclimatise.',
  stay: 'Two nights.',
  move: 'An hour and a half from Cusco. The rail terminus for Machu Picchu.',
  eat: 'Several good places around the square, and the chicha served from houses with a red bag outside the door.'
},

'SAC-pisac': {
  intro: [
    'Pisac has two parts: a market town on the valley floor and, five hundred metres above it, an Inca site that runs along a ridge for about two kilometres with terraces curving round the whole mountainside. Most visitors see the market and a fraction of the ruins.',
    'The terraces are the thing. They follow the contours in long sweeping curves rather than straight lines, with stone stairways cut through them, and they were built to stabilise the slope as much as to grow anything. From the valley floor they read as a single engineered landscape.',
    'In the cliff face opposite the ridge are several thousand tombs, cut into the rock and robbed long ago, which made this the largest Inca cemetery known. The upper ceremonial sector, Intihuatana, has the finest masonry on the site and is a long walk from where the taxis stop.'
  ],
  see: [
    { n: 'The terraces',
      d: 'Curving round the mountainside for two kilometres, with cut stairways through them, best seen from the upper sector.' },
    { n: 'Intihuatana',
      d: 'The ceremonial sector at the top, with the best masonry, a carved rock and a water channel, a long walk from the road.' },
    { n: 'The tombs',
      d: 'Several thousand cut into the cliff opposite, visible as holes in the rock face, robbed centuries ago.' },
    { n: 'Q’allaqasa',
      d: 'The military sector on the ridge, with a tunnel cut through the rock that you walk through.' },
    { n: 'The market',
      d: 'In the town below, daily, with Sunday the main day, which is where most of the valley’s craft is sold.' },
    { n: 'The walk down',
      d: 'From the upper sector to the town through the terraces, about two hours, which is the best way to do the site.' }
  ],
  when: 'Year round. Sunday for the market, weekdays for the ruins without the coaches.',
  stay: 'Half a day.',
  move: 'An hour from Cusco. A taxi can take you to the upper entrance so you walk down rather than up.',
  eat: 'Empanadas from the clay oven by the market, which is a Pisac institution, and the guinea pig if you want it.'
},

'SAC-chinchero': {
  intro: [
    'Chinchero is at three thousand seven hundred and sixty-two metres, which makes it higher than Cusco and the coldest place in the Sacred Valley. The church on the main square was built in the early seventeenth century directly on an Inca palace platform, and the Inca walls are the lower half of the building.',
    'It is a weaving town. Several cooperatives, mostly run by women, demonstrate the whole process: washing the wool with a root that lathers, carding, spinning on a drop spindle, dyeing with cochineal, indigo, lichen and plants, and weaving on a backstrap loom staked to the ground.',
    'The demonstration is genuinely informative and the selling that follows is direct and unpushy. The textiles here are among the best in the valley and the prices reflect the labour, which for a complex piece runs to weeks.'
  ],
  see: [
    { n: 'The weaving cooperatives',
      d: 'Several on the road in, demonstrating washing, spinning, natural dyeing and backstrap weaving, with direct sales.' },
    { n: 'The church',
      d: 'Built on an Inca palace platform, with the original walls as its base and a painted interior from the 1600s.' },
    { n: 'The Inca terraces',
      d: 'Below the square, extensive, with the ceremonial platform and carved rocks at the edge of the village.' },
    { n: 'The Sunday market',
      d: 'Smaller and much more local than Pisac, with produce traded between highland and valley communities.' },
    { n: 'The cochineal',
      d: 'The insect is scraped off nopal cactus and crushed; the colour change when lime is added is the moment of the demonstration.' },
    { n: 'The cold',
      d: 'Three thousand seven hundred and sixty metres. It is the coldest stop in the valley and the mornings are below freezing in winter.' }
  ],
  when: 'Year round. Sunday for the market. Mornings are cold and clear in the dry season.',
  stay: 'Two hours.',
  move: 'Half an hour from Cusco on the Urubamba road.',
  eat: 'Simple places on the square. The valley towns below have more.'
},

'SAC-urubamba': {
  intro: [
    'Urubamba sits at two thousand eight hundred and seventy-one metres, which is five hundred and twenty metres lower than Cusco, and that single fact is why it is the right place to spend your first nights in Peru. Sleeping lower and coming up to Cusco afterwards is much the better order and almost no itinerary does it.',
    'It is a working market town rather than a tourist one: the valley’s agricultural centre, with a produce market, a bus station and a grid of streets that have very little in them for visitors. The hotels are mostly outside the town in the valley.',
    'What it is good for is position. Ollantaytambo, Maras, Moray, Chinchero and Pisac are all within forty minutes, the valley floor is warm and green, and several of the better restaurants in the region are on the road between here and Ollantaytambo.'
  ],
  see: [
    { n: 'The market',
      d: 'The valley’s produce market, busiest on Wednesday and Saturday, which is where the villages trade.' },
    { n: 'The position',
      d: 'Five hundred metres lower than Cusco, which makes it the sensible place to acclimatise before going up.' },
    { n: 'Seminario ceramics',
      d: 'Pablo Seminario’s workshop, which reproduces and reinterprets pre-Hispanic techniques and is open to visitors.' },
    { n: 'The valley floor',
      d: 'Warm, green and farmed, with the Urubamba running through it and the Chicón glacier above.' },
    { n: 'The restaurants',
      d: 'Several serious ones on the road towards Ollantaytambo, which are among the best in the region.' },
    { n: 'Salinas de Maras',
      d: 'Twenty minutes up the hill, which combines with Moray for a half day from here.' }
  ],
  when: 'Year round. April to October is dry; the valley is green and pleasant in either season.',
  stay: 'Two nights at the start of a trip.',
  move: 'An hour and a half from Cusco by colectivo or taxi, and the hub for the valley’s local transport.',
  eat: 'Several of the best restaurants in the Cusco region are within fifteen minutes of here.'
},

'SAC-aguas-calientes': {
  intro: [
    'Aguas Calientes, officially Machupicchu Pueblo, is wedged into a gorge below the ruins at two thousand and forty metres, with the Urubamba running through the middle of it and steep walls on both sides. There is no road to it: you arrive by train or you walk in along the track.',
    'It exists entirely to serve the site. Every building is a hotel, a restaurant, a massage parlour or a shop selling alpaca, and the touts on the main street are persistent. It is not a pleasant town and nobody claims otherwise.',
    'It is also the only place to stay if you want to be at the gate when Machu Picchu opens, which is the single best decision you can make about the visit. The hot springs it is named for are at the top of the town and are adequate rather than good.'
  ],
  see: [
    { n: 'The position',
      d: 'The only base within reach of the site at opening, which is the entire reason to be here.' },
    { n: 'The hot springs',
      d: 'At the top of the town, three or four pools of varying temperature, which are fine after a four-day trek and not otherwise.' },
    { n: 'The market',
      d: 'By the station, large, aimed entirely at visitors, which is where the alpaca and the souvenirs are.' },
    { n: 'The bus queue',
      d: 'Which starts before five in the morning for the first buses up. Buy the ticket the day before.' },
    { n: 'Museo Manuel Chávez Ballón',
      d: 'A kilometre down the road, with the excavated material from the site, which almost nobody visits and which is good.' },
    { n: 'Putucusi',
      d: 'The peak opposite, climbable by ladders, frequently closed after landslides. Check before attempting it.' }
  ],
  when: 'Year round. The train schedule and the Machu Picchu ticket time determine everything about a stay here.',
  stay: 'One night.',
  move: 'Train from Ollantaytambo in ninety minutes or from Cusco in three and a half hours. Book both ways well ahead.',
  eat: 'Expensive and ordinary. There are two or three exceptions and a great many places with menus in six languages.'
},

'SAC-huayna-picchu': {
  intro: [
    'Huayna Picchu is the peak behind Machu Picchu in every photograph of it, two thousand six hundred and ninety-three metres, about three hundred metres above the site. The Inca built a stairway up it and terraces and a small temple on the top, which is an improbable thing to have done.',
    'The path is cut into the rock with steps, cables in places, and a tunnel near the summit that you go through on hands and knees. It is exposed, it drops a long way on both sides, and it is not a walk for anyone uncomfortable with heights.',
    'Access is capped at two hundred people a day in two time slots and requires a separate ticket bought with the Machu Picchu entry, months ahead. The alternative, Machu Picchu Mountain, is higher, longer, less exposed and has a much higher cap.'
  ],
  see: [
    { n: 'The stairway',
      d: 'Inca steps cut into the rock with cables in places, climbing three hundred metres in about an hour.' },
    { n: 'The summit',
      d: 'Terraces and a small temple on a peak that looks unbuildable, with Machu Picchu laid out below.' },
    { n: 'The tunnel',
      d: 'A rock passage near the top that you go through bent double, which is the most-photographed section.' },
    { n: 'The Temple of the Moon',
      d: 'On the far side, in a cave, with some of the best masonry at Machu Picchu, on a longer and much quieter loop.' },
    { n: 'The exposure',
      d: 'Real, with long drops. If heights are a problem, take Machu Picchu Mountain instead.' },
    { n: 'The permit',
      d: 'Two hundred a day in two slots, bought with the site ticket months ahead. There is no walk-up option.' }
  ],
  when: 'April to October. The steps are slick and genuinely dangerous when wet.',
  stay: 'Two to three hours on top of the site visit.',
  move: 'The entrance is inside Machu Picchu, with a timed gate. Your site ticket and the peak ticket must match.',
  eat: 'Nothing. Carry water; you will want more than you think.'
},

'SAC-moray-salineras': {
  intro: [
    'The salt pans at Maras have been worked since before the Inca. A warm, heavily saline spring emerges from the hillside, is channelled into around three thousand shallow pans terraced down the slope, and the sun does the rest. The pans belong to families in Maras village and the rights are inherited.',
    'Each pan is a few centimetres deep with a floor packed hard by hand. The water is let in, left to evaporate over several weeks, and the salt raked off in grades: the first and whitest off the top is the fine table salt, the pink and coarser from lower down is used for cooking and for livestock.',
    'Visitors now view from a platform above rather than walking between the pans, after years of damage. The salt is sold at the site and in the village by the families, which is where to buy it.'
  ],
  see: [
    { n: 'The pans',
      d: 'Around three thousand of them stepped down the hillside, each a few centimetres deep, individually owned and worked.' },
    { n: 'The spring',
      d: 'At the top, warm and heavily saline, channelled into the system by a network of small cut ducts.' },
    { n: 'The grades',
      d: 'White fine salt from the surface, pink coarse from lower, which the families will explain and sell you.' },
    { n: 'The viewing platform',
      d: 'Above the pans, which is where visitors now go after damage from people walking among them.' },
    { n: 'The geometry',
      d: 'Which from above is the whole attraction: an irregular grid of white and pink rectangles down a brown hillside.' },
    { n: 'Moray',
      d: 'Fifteen minutes away, the circular terraces, which is the obvious pairing.' }
  ],
  when: 'April to October, when the pans are working. In the rains they flood and the salt is not harvested.',
  stay: 'An hour.',
  move: 'Forty minutes from Urubamba, an hour from Cusco. A separate fee from the Boleto Turístico.',
  eat: 'Maras village has a few simple places.'
},

'SAC-lares-trek': {
  intro: [
    'The Lares trek runs north of the Sacred Valley over three or four days, crossing passes above four thousand two hundred metres, through Quechua weaving communities that are considerably less used to visitors than anywhere on the Inca Trail. It needs no permit.',
    'What it is for is the villages rather than the archaeology: there are almost no Inca sites on it. The route passes through settlements at four thousand metres where the economy is alpaca and potatoes, where children walk hours to school, and where the weaving is made for use rather than for sale.',
    'It ends at the hot springs at Lares, which are genuinely good, and most itineraries then transfer to Ollantaytambo for the train to Machu Picchu. Several operators work with specific communities and the arrangement varies a great deal between them.'
  ],
  see: [
    { n: 'The passes',
      d: 'Two or three above four thousand two hundred metres, with glaciated peaks on both sides and very little shelter.' },
    { n: 'The weaving villages',
      d: 'Communities at around four thousand metres where the textiles are worn rather than sold, which is the point of this route.' },
    { n: 'The lakes',
      d: 'A string of them below the passes, turquoise and green, with alpaca and llama herds around them.' },
    { n: 'Lares hot springs',
      d: 'At the end, several pools fed from the ground, which after three days above four thousand metres is the right finish.' },
    { n: 'No permit',
      d: 'Which is why it is an alternative when the Inca Trail is sold out, and why the numbers are low.' },
    { n: 'The operator',
      d: 'Matters a great deal here. Ask which communities they work with and what the arrangement is.' }
  ],
  when: 'May to September. The passes are cold in every month and the nights are below freezing.',
  stay: 'Four days including the transfer to Machu Picchu.',
  move: 'Transport from Cusco or Calca arranged by the operator.',
  eat: 'Cooked by the crew. Some itineraries include meals with host families, which is worth asking about.'
},

'SAC-huchuy-qosqo': {
  intro: [
    'Huchuy Qosqo means little Cusco in Quechua, and it is a royal Inca estate on a shelf about six hundred metres above the Sacred Valley floor, with a two-storey building of fitted stone and adobe, terraces, a water channel and a long view down the valley.',
    'It is attributed to Wiracocha Inca, who is said to have retreated here after the Chanka attack on Cusco. The lower courses are among the better masonry in the valley and the upper storey was adobe, parts of which survive, which is unusual because adobe does not normally last.',
    'Almost nobody goes. The approach is a steep walk of three to four hours from Lamay or Calca in the valley, or a day and a half from Tambomachay above Cusco, and there is no road. The result is a substantial Inca site that you will very likely have to yourself.'
  ],
  see: [
    { n: 'The two-storey building',
      d: 'Fitted stone below and surviving adobe above, which is rare, on the main terrace.' },
    { n: 'The terraces',
      d: 'Stepped down the shelf with a water channel running through them, still carrying water in places.' },
    { n: 'The view',
      d: 'Six hundred metres above the Urubamba with the whole valley from Pisac to Calca laid out.' },
    { n: 'The walk from Lamay',
      d: 'Three to four hours up a steep zigzag path, which is the shortest approach and is hard work.' },
    { n: 'The Tambomachay route',
      d: 'A day and a half over a pass at four thousand four hundred metres from above Cusco, which is the better trek.' },
    { n: 'The emptiness',
      d: 'A royal estate of real quality with no road, no ticket office and usually nobody on it.' }
  ],
  when: 'May to September. The path is slippery and the river crossings higher in the wet season.',
  stay: 'A long day, or two with the Tambomachay approach.',
  move: 'A colectivo to Lamay or Calca, then on foot. There is no vehicle access.',
  eat: 'Carried. There is nothing at the site or on the path.'
},

'TIT-lake-titicaca': {
  intro: [
    'Lake Titicaca covers about eight thousand three hundred square kilometres at three thousand eight hundred and twelve metres, shared between Peru and Bolivia, and it is the largest lake in South America by volume. It is often called the highest navigable lake in the world, which depends on what counts as navigable.',
    'The light at this altitude is extraordinary and so is the cold. The water never freezes but it never warms either, holding around ten to fourteen degrees, and the thermal mass of it keeps the shore a few degrees above the surrounding altiplano, which is why there has been dense settlement here for three thousand years.',
    'Andean tradition places the origin of the Inca here: Manco Cápac and Mama Ocllo emerged from the lake, or from the Isla del Sol on the Bolivian side, and were sent to found Cusco. Tiwanaku, the pre-Inca state that preceded the Wari, had its capital a short distance from the southern shore.'
  ],
  see: [
    { n: 'The Uros islands',
      d: 'Floating reed platforms a few kilometres from Puno, inhabited since before the Inca, rebuilt constantly from the top.' },
    { n: 'Taquile',
      d: 'An island of weavers whose textile tradition is on the UNESCO intangible list, three hours out by boat.' },
    { n: 'Amantaní',
      d: 'Quieter, with homestays, two temple hills at over four thousand metres and no hotels at all.' },
    { n: 'Llachón',
      d: 'A peninsula community on the mainland running homestays, reached by road, which is the alternative to the island boats.' },
    { n: 'Sillustani',
      d: 'Pre-Inca burial towers on a peninsula in a nearby lake, which is the best archaeology on the Peruvian side.' },
    { n: 'The altitude',
      d: 'Three thousand eight hundred and twelve metres, higher than Cusco, and the single most common place for visitors to get ill.' }
  ],
  when: 'May to September is dry, cold and clear. February for the Candelaria festival at Puno.',
  stay: 'Three nights, with one on an island.',
  move: 'Flights to Juliaca, an hour from Puno, or ten hours by road or tourist bus from Cusco.',
  eat: 'Trout from the lake, which is farmed and good, and quinoa soup, which at this altitude is what you want.'
},

'TIT-uros': {
  intro: [
    'The Uros islands are built from totora reed, which grows in the shallows of the lake. The root mass is cut into blocks and lashed together as a base, and then layer after layer of cut reed is laid on top as the bottom rots away, so the island is continuously consumed from below and rebuilt from above.',
    'The Uros people moved onto the water, by their own account, to escape the Inca and later the Spanish, and the islands were anchored further out than they are now. There are around a hundred and twenty of them with perhaps twelve hundred people, and the ones visitors reach are a few kilometres from Puno.',
    'The visit is openly commercial: a demonstration of the construction, a reed boat ride for an extra fee, textiles for sale. Some find that disappointing. It is also the honest arrangement that lets a community of this size stay on the water, and the alternative was leaving.'
  ],
  see: [
    { n: 'The construction',
      d: 'Root blocks lashed as a base with reed layered on top, demonstrated with a cutaway model, which is the whole engineering.' },
    { n: 'The reed boats',
      d: 'Balsas built from bundled totora, which Thor Heyerdahl took an interest in, offered as a short paddle for a fee.' },
    { n: 'Walking on it',
      d: 'The surface gives underfoot like a mattress, which is the thing nobody is prepared for.' },
    { n: 'The textiles',
      d: 'Embroidered panels and wall hangings sold from the houses, bright and specific to these islands.' },
    { n: 'The reed as food',
      d: 'The white base of the stem is peeled and eaten, and will be handed to you. It tastes of very little.' },
    { n: 'Staying over',
      d: 'Several families run homestays on the further islands, which is a quieter and much less staged version.' }
  ],
  when: 'Year round. Mornings are calmest; the wind gets up on the lake in the afternoon.',
  stay: 'Two hours, or a night in a homestay.',
  move: 'Twenty minutes by boat from the Puno pier, with departures all morning.',
  eat: 'Trout on the islands if you stay. Otherwise in Puno.'
},

'TIT-taquile': {
  intro: [
    'Taquile is an island about six kilometres long with around twenty-two hundred people, reached in roughly three hours by slow boat from Puno. It has no vehicles, no hotels and, for a long time, no electricity, and the community has run its own tourism since the 1970s.',
    'The textile tradition here was inscribed on the UNESCO intangible heritage list in 2005. Men knit, which is unusual, producing fine chullos with the pattern and colour indicating marital status and office; women weave on backstrap looms. The quality is exceptional and the cooperative shop on the square sells directly.',
    'The island climbs to over four thousand metres and the walk from the landing to the village is a stiff forty minutes of stone steps at altitude. The terracing is pre-Inca, the paths are stone, and the whole island is farmed in a rotation managed collectively.'
  ],
  see: [
    { n: 'The knitting',
      d: 'Men knitting chullos in the square and on the paths, with the patterns and the tassels indicating status and office.' },
    { n: 'The cooperative shop',
      d: 'On the main square, selling directly, with prices set by the community and quality that justifies them.' },
    { n: 'The stone steps',
      d: 'Five hundred-odd from the main landing to the village, at four thousand metres, which is the arrival.' },
    { n: 'The terraces',
      d: 'Pre-Inca, covering the whole island, farmed in a collectively managed rotation.' },
    { n: 'The views',
      d: 'From the high point, the lake in every direction with the Bolivian Cordillera Real on the horizon.' },
    { n: 'Staying over',
      d: 'Family homestays arranged through the community, which is the only accommodation and the better way to visit.' }
  ],
  when: 'May to September. The boat crossing is rough when the wind is up.',
  stay: 'A night, which is much better than the day trip.',
  move: 'Three hours by slow boat from Puno, or less by fast launch.',
  eat: 'Quinoa soup and fried trout in the village restaurants, which is what is served everywhere.'
},

'TIT-amantani': {
  intro: [
    'Amantaní is the quieter island: around four thousand people, no hotels, no shops to speak of, no vehicles and very little electricity. Accommodation is with families on a rotation managed by the community, which distributes visitors evenly between households.',
    'Two hills rise from the island, Pachamama and Pachatata, both with pre-Inca ceremonial platforms on the summits at just over four thousand one hundred and fifty metres. The walk up either is about an hour from the village and the sunset from Pachatata is the standard evening.',
    'The homestay is the experience. You eat with the family, usually quinoa soup and potatoes, there is no heating, the night at this altitude is genuinely cold, and in the evening the village puts on dancing in the hall with borrowed ponchos, which is as self-conscious as it sounds and is also rather good.'
  ],
  see: [
    { n: 'Pachatata',
      d: 'A pre-Inca ceremonial platform on the higher hill at over four thousand one hundred and fifty metres, an hour up, for sunset.' },
    { n: 'Pachamama',
      d: 'The other summit, with its own platform, and a ceremony held there in January that outsiders do not attend.' },
    { n: 'The homestay',
      d: 'With a family on a community rotation, eating what they eat, with no heating and a very cold night.' },
    { n: 'The terraces',
      d: 'Stone-walled, covering the island, farmed with the foot plough, which is still how it is done here.' },
    { n: 'The stone carving',
      d: 'A local tradition in the soft stone of the island, sold from houses rather than shops.' },
    { n: 'The night sky',
      d: 'Four thousand metres, no light at all, which is as good as it gets on the lake.' }
  ],
  when: 'May to September. Bring far more warm clothing than you expect to need.',
  stay: 'One night, which is what the homestay system is built for.',
  move: 'Four hours by slow boat from Puno, usually combined with Uros and Taquile over two days.',
  eat: 'With the family: quinoa soup, potatoes, cheese, muña tea. There is nowhere else to eat.'
},

'TIT-puno': {
  intro: [
    'Puno sits on the lake shore at three thousand eight hundred and twenty-seven metres, which makes it higher than Cusco and the highest city of any size that most visitors to Peru will spend a night in. It is cold, functional and built up a hillside, and almost everybody is there to get on a boat.',
    'It is also the folklore capital of Peru. The Virgen de la Candelaria festival in the first half of February involves something over a hundred and fifty dance troupes and tens of thousands of costumed dancers, is on the UNESCO intangible list, and completely takes over the city for two weeks.',
    'The altitude catches people out here more than anywhere. Arriving directly from Lima or from the coast and then taking a boat trip the next morning is a common and poor plan, and the pharmacies on the main street do a brisk trade in oxygen and soroche pills.'
  ],
  see: [
    { n: 'The Candelaria festival',
      d: 'Early February, two weeks, a hundred and fifty-plus dance troupes and tens of thousands of dancers. Book a year ahead.' },
    { n: 'The pier',
      d: 'Where the boats leave for Uros, Taquile and Amantaní, with departures through the morning.' },
    { n: 'Casa del Corregidor',
      d: 'A seventeenth-century house, one of the oldest buildings in the city, now a cultural centre and café.' },
    { n: 'The Yavari',
      d: 'An iron steamship built in Birmingham in 1862, carried here in pieces by mule, restored and open as a museum.' },
    { n: 'Mirador Kuntur Wasi',
      d: 'A viewpoint above the city reached by a long flight of steps, with the whole bay below.' },
    { n: 'Sillustani',
      d: 'Forty minutes out, the burial towers, which is the best half day from Puno.' }
  ],
  when: 'May to September is dry and very cold. February for Candelaria, which fills every bed in the region.',
  stay: 'Two nights.',
  move: 'Flights to Juliaca, forty-five minutes away. The tourist bus from Cusco takes ten hours with stops and is a good way to do it.',
  eat: 'Trout, quinoa in every form, and the chairo, a mutton and freeze-dried potato soup that is the altiplano dish.'
},

'TIT-sillustani': {
  intro: [
    'Sillustani is a peninsula in Lake Umayo, half an hour from Puno, covered in chullpas: cylindrical stone burial towers up to twelve metres high, built by the Colla people before the Inca arrived and then by the Inca afterwards in a visibly better technique.',
    'The towers are wider at the top than at the bottom, which is structurally difficult and was deliberate, and the Inca-period ones are faced in fitted blocks of a quality comparable with Cusco. Each held a mummified individual in a foetal position with grave goods, placed through a small opening facing east.',
    'Several are broken open, which was partly grave robbing and partly, by one account, lightning. The setting is the other half of it: a peninsula at nearly four thousand metres with the lake on three sides and the altiplano running away flat in every direction.'
  ],
  see: [
    { n: 'The chullpas',
      d: 'Cylindrical burial towers to twelve metres, wider at the top than the base, in both Colla and Inca technique.' },
    { n: 'The Lagarto tower',
      d: 'The tallest and best preserved, with a lizard carved on one block, faced in fitted stone.' },
    { n: 'The openings',
      d: 'Small east-facing holes through which the bodies were placed, visible on the intact towers.' },
    { n: 'The broken towers',
      d: 'Several split open, which shows the double-wall construction and the rubble fill between.' },
    { n: 'Lake Umayo',
      d: 'Below on three sides, with a flat-topped island in the middle of it and vicuña on the far shore.' },
    { n: 'The altitude',
      d: 'Just under four thousand metres, with a walk round the site that is more work than the distance suggests.' }
  ],
  when: 'May to September. Late afternoon for the light on the stone and the shadows across the altiplano.',
  stay: 'Two hours.',
  move: 'Half an hour from Puno by taxi or on a half-day tour.',
  eat: 'Nothing on site. A few places on the road back.'
},

'TIT-pucara': {
  intro: [
    'Pucará is a town on the Cusco road north of the lake, and it is where the little ceramic bulls that sit on rooftops across the Andes are made. They are called toritos de Pucará, they come in pairs with a jar between them, and they are put up for luck and fertility at a house blessing.',
    'The form derives from a colonial festival in which bulls were released after being given chicha, which the potters turned into a vessel, and the tradition is now several centuries old. There are workshops throughout the town and a great many stalls on the main road.',
    'The town also has a pre-Inca site, the Pucará culture of around 500 BC to 400 AD, which preceded Tiwanaku and produced carved stone stelae and a distinctive pottery. The small museum on the square holds the monoliths, including a famous one of a figure holding a severed head.'
  ],
  see: [
    { n: 'The torito workshops',
      d: 'Throughout the town, making and firing the bulls, several of which will let you watch and will sell directly.' },
    { n: 'Museo Lítico',
      d: 'On the square, with the Pucará stone monoliths, including the Degollador, a figure holding a severed head.' },
    { n: 'Kalasaya',
      d: 'The pre-Inca site above the town, with a stepped platform and sunken courts, which almost nobody visits.' },
    { n: 'The roadside stalls',
      d: 'On the Cusco highway, selling toritos in every size, which is where most of them are bought.' },
    { n: 'The church',
      d: 'Santa Isabel, from the seventeenth century, with a carved stone front.' },
    { n: 'The position',
      d: 'On the road between Cusco and Puno, which is why the tourist buses stop here and why the stalls exist.' }
  ],
  when: 'Year round. It is at three thousand nine hundred metres and cold.',
  stay: 'An hour.',
  move: 'An hour and a half north of Puno on the Cusco road. The tourist bus stops here.',
  eat: 'Simple places on the square. Juliaca and Puno have more.'
},

'TIT-lampa': {
  intro: [
    'Lampa is a small town north of Puno painted almost entirely pink, by a decision of a twentieth-century parish priest, and it is known as the Ciudad Rosada. The church of Santiago Apóstol, from the seventeenth century, is the reason to make the detour.',
    'Inside is a full-size copy of Michelangelo’s Pietà, commissioned from Rome, and beneath the church a crypt lined with the bones and skulls of hundreds of people, arranged in patterns around the walls. Both were installed by Enrique Torres Belón, a local engineer and politician, in the 1950s.',
    'The effect is startling and has an obvious debt to the ossuaries of central Europe, which Torres Belón had seen. He and his wife are buried in the crypt. The town around it is quiet, pink and almost entirely unvisited.'
  ],
  see: [
    { n: 'The Pietà',
      d: 'A full-size copy of Michelangelo’s, commissioned from Rome in the 1950s, under the dome of the church.' },
    { n: 'The crypt',
      d: 'Lined with skulls and bones arranged in patterns, with the benefactor and his wife buried in it.' },
    { n: 'The church',
      d: 'From the seventeenth century, with a carved stone front and a dome added for the Pietà.' },
    { n: 'The pink town',
      d: 'Almost every building, which was a priest’s decision and has stuck for several generations.' },
    { n: 'The Torres Belón story',
      d: 'Explained in the church: an engineer and senator who put a Vatican copy and an ossuary in a small altiplano town.' },
    { n: 'The quiet',
      d: 'Almost nobody comes here, which given what is in the church is difficult to explain.' }
  ],
  when: 'Year round. Opening hours are irregular; ask at the parish house if the church is shut.',
  stay: 'An hour and a half.',
  move: 'Half an hour from Juliaca, an hour and a quarter from Puno.',
  eat: 'Very little. Juliaca on the way back.'
},

'TIT-aguas-calientes-putina': {
  intro: [
    'Putina is a small town on the altiplano north-east of the lake with thermal baths fed from the ground, which at three thousand eight hundred and seventy-eight metres on an open plain where the nights go well below freezing is a significant local amenity.',
    'The water comes out hot enough to need mixing and the baths are municipal and private pools in a building rather than anything scenic. It is almost entirely used by people from the surrounding district and by travellers on the road to the Bolivian border at Tilali.',
    'The interest is in the position. This is deep altiplano: flat grassland to the horizon, alpaca herds, scattered adobe settlements and a sky that at this altitude is a colour it is not anywhere lower. Very few visitors to the lake come up this way at all.'
  ],
  see: [
    { n: 'The thermal baths',
      d: 'Municipal and private pools fed from the ground, hot enough to need mixing, used almost entirely by locals.' },
    { n: 'The altiplano',
      d: 'Flat grassland in every direction at nearly three thousand nine hundred metres, with alpaca herds and very little else.' },
    { n: 'The sky',
      d: 'At this altitude and this dryness, a depth of blue by day and a density of stars by night that is particular to the plateau.' },
    { n: 'The road east',
      d: 'Towards Tilali and the Bolivian border, which runs along the lake shore and is almost empty.' },
    { n: 'The Sunday market',
      d: 'Small, local, with alpaca fibre and altiplano produce.' },
    { n: 'The cold',
      d: 'Nights drop well below freezing in the dry season, which is why the baths matter here.' }
  ],
  when: 'May to September for dry roads. The cold is constant in every month.',
  stay: 'Two hours, or a night if you are heading for the border.',
  move: 'Two hours north-east of Puno by road.',
  eat: 'Simple places in the town. Carry something for the road.'
},

'AQP-arequipa': {
  intro: [
    'Arequipa sits at two thousand three hundred and thirty-five metres under three volcanoes, Misti, Chachani and Pichu Pichu, and it is built almost entirely of sillar, a white volcanic ash stone that is soft to cut and hardens in air. That single material is why the city looks the way it does.',
    'It has a long-standing and only half-joking sense of being its own country. Arequipeños have threatened to secede more than once, the city issued its own passports in the nineteenth century, and the local phrase is that a flag and an anthem are all that is missing. The rivalry with Lima is real.',
    'It also has the best food in Peru outside Lima, served in picanterías: large informal restaurants, often family-run for generations, with a different dish on each day of the week, enormous portions, chicha de guiñapo made from black maize, and rocoto relleno that is considerably hotter than visitors expect.'
  ],
  see: [
    { n: 'Monasterio de Santa Catalina',
      d: 'A walled city within the city, twenty thousand square metres of streets painted ochre and blue, closed to outsiders from 1580 to 1970.' },
    { n: 'The Plaza de Armas',
      d: 'Arcaded on three sides in white sillar with the cathedral on the fourth, which is among the finest squares in South America.' },
    { n: 'Museo Santuarios Andinos',
      d: 'Holding Juanita, a girl sacrificed on Ampato around 1450 and frozen until 1995, kept at twenty below in a glass case.' },
    { n: 'The picanterías',
      d: 'La Nueva Palomino and others, family-run, with a different dish each day and portions that defeat most people.' },
    { n: 'Yanahuara',
      d: 'A district across the river with a sillar viewpoint arcade and Misti framed in the arches.' },
    { n: 'The sillar quarries',
      d: 'At Añashuayco outside the city, where the stone is still cut by hand, with carved walls in the ravine.' }
  ],
  when: 'Year round; Arequipa has around three hundred days of sun. The rains are brief in January and February.',
  stay: 'Three nights.',
  move: 'An airport with flights from Lima and Cusco, or ten hours by bus from Lima.',
  eat: 'This is the reason to come. Rocoto relleno, chupe de camarones, adobo on a Sunday morning, and the chicha de guiñapo.'
},

'AQP-santa-catalina': {
  intro: [
    'The Monasterio de Santa Catalina was founded in 1579 and occupies twenty thousand square metres in the middle of Arequipa, which makes it less a building than a walled town: streets with names, squares, a cloister, kitchens, laundries and about a hundred cells.',
    'It took the second daughters of wealthy Spanish families, each of whom arrived with a dowry and in many cases with servants, furniture, china and a private cell. It was not an austere institution. A papal reform in 1871 sent an inspector who dismissed the servants and imposed the rule properly.',
    'It was closed to the outside world from 1579 until 1970, when the city required it to install electricity and water and the order opened part of it to pay for the work. About twenty nuns still live in a separate northern section. The rest is painted in deep ochre and cobalt and is one of the best things in Peru.'
  ],
  see: [
    { n: 'Calle Córdova',
      d: 'An ochre street with geraniums along it, which is the most photographed part of the complex.' },
    { n: 'The cobalt cloister',
      d: 'Painted deep blue with white arches, with frescoes under the vaults.' },
    { n: 'The cells',
      d: 'Several furnished as they were, with private kitchens and servants’ quarters, which makes the point about the dowries.' },
    { n: 'The laundry',
      d: 'A row of halved earthenware jars set in a channel of running water, which is the cleverest thing in the building.' },
    { n: 'Sor Ana’s cell',
      d: 'Belonging to a nun beatified in 1985, kept as a shrine, with her portrait.' },
    { n: 'The evening visit',
      d: 'Open until eight on some days and lit by candles, which is a different and better experience.' }
  ],
  when: 'Year round. Go in the late afternoon or on an evening opening; the light on the ochre is the point.',
  stay: 'Two and a half hours.',
  move: 'In the centre of Arequipa, two blocks from the Plaza de Armas.',
  eat: 'Nothing inside beyond a small café. The centre is immediately outside.'
},

'AQP-colca-canyon': {
  intro: [
    'The Colca canyon is around three thousand two hundred metres deep at its deepest point, which makes it roughly twice the depth of the Grand Canyon, though it is far less sheer and reads as a very steep valley rather than a cut. Cotahuasi to the north-west is deeper still.',
    'It has been farmed continuously for around fifteen hundred years. The terracing on both sides is pre-Inca, built by the Collagua and Cabana peoples, and a large proportion of it is still worked by hand with the chaquitaclla, a foot plough. The villages have sixteenth-century churches of considerable quality.',
    'The condors are what most people come for. Andean condors, with a wingspan of up to three metres, roost on the canyon walls and ride the morning thermals out of it between about eight and ten, and the viewpoint at Cruz del Cóndor is where that happens within a few metres of the rail.'
  ],
  see: [
    { n: 'Cruz del Cóndor',
      d: 'The viewpoint where condors rise out of the canyon on the morning thermals, between about eight and ten.' },
    { n: 'The terracing',
      d: 'Pre-Inca, on both walls, much of it still farmed by hand, which is a working agricultural landscape rather than a ruin.' },
    { n: 'The village churches',
      d: 'Yanque, Coporaque, Maca and Sibayo, sixteenth and seventeenth century, several with painted interiors.' },
    { n: 'The two-day walk',
      d: 'Down to the canyon floor at Sangalle and back up, which is a serious descent and a harder climb.' },
    { n: 'La Calera',
      d: 'Thermal baths at Chivay, which after the walk out of the canyon is the right end to the day.' },
    { n: 'Patapampa',
      d: 'The pass on the road in at four thousand nine hundred metres, with six volcanoes visible and a great deal of cold wind.' }
  ],
  when: 'April to November. Condors are most reliable in the dry season and in the early morning in any month.',
  stay: 'Two nights, which is what separates this from a brutal day trip.',
  move: 'Three to four hours from Arequipa over a pass at four thousand nine hundred metres.',
  eat: 'Alpaca and trout in Chivay and the villages, and the cactus fruit in season.'
},

'AQP-cruz-del-condor': {
  intro: [
    'The Cruz del Cóndor is a viewpoint on the Colca canyon rim at about three thousand two hundred and eighty-seven metres, where the canyon narrows and the morning sun heats the eastern wall. The thermals that result are what the condors use to get airborne.',
    'Andean condors weigh up to fifteen kilos and have a wingspan of up to three metres, which is too much for powered flight over any distance, so they depend entirely on rising air. They roost on ledges below the viewpoint overnight and come up as the thermals build, which is between about eight and ten in the morning.',
    'When it works they pass within a few metres of the rail at eye level, repeatedly, and it is among the best wildlife encounters available anywhere without a boat or a permit. When it does not, because it is cold or overcast or windy, you stand on a rim with a hundred other people and see nothing.'
  ],
  see: [
    { n: 'The morning flight',
      d: 'Between about eight and ten, when the thermals build, with birds passing at eye level a few metres away.' },
    { n: 'The wingspan',
      d: 'Up to three metres, which is only apparent when one passes directly overhead and blocks the sun.' },
    { n: 'The juveniles',
      d: 'Brown rather than black and without the white collar, which take six or seven years to get their adult plumage.' },
    { n: 'The canyon',
      d: 'From the viewpoint, with the river twelve hundred metres below and terraces on the far wall.' },
    { n: 'The afternoon flight',
      d: 'Around four, smaller and less reliable, which almost nobody waits for and which is correspondingly quiet.' },
    { n: 'The weather',
      d: 'Cold, overcast or windy mornings mean no thermals and no birds. There is no refund and no alternative.' }
  ],
  when: 'April to November, between eight and ten in the morning. Numbers are highest in the dry season.',
  stay: 'An hour and a half.',
  move: 'An hour from Chivay by road. Tours from Arequipa leave at three in the morning to arrive in time.',
  eat: 'Stalls at the viewpoint. Chivay or Cabanaconde for anything proper.'
},

'AQP-juanita-mummy': {
  intro: [
    'In September 1995 Johan Reinhard and Miguel Zárate climbed Ampato, a six thousand two hundred and eighty metre volcano near the Colca canyon, and found a bundle on the slope below the summit. Ash from the erupting Sabancaya next door had melted the ice cap and the contents of a summit burial had slid out.',
    'What they recovered was the frozen body of a girl of about thirteen, sacrificed around 1450, with her clothing, her hair, her internal organs and her last meal intact. She is among the best preserved human remains from the ancient world and she is kept at twenty degrees below in a glass case in Arequipa.',
    'The capacocha was an Inca rite in which children chosen for physical perfection were taken to a mountain summit, given maize beer and coca, and killed by a blow to the head or left to freeze. It was carried out at times of crisis and at the accession of a ruler. The museum presents this plainly.'
  ],
  see: [
    { n: 'Juanita',
      d: 'A girl of about thirteen, frozen since around 1450, in a case at twenty below, with her hair and clothing intact.' },
    { n: 'The grave goods',
      d: 'Textiles, miniature figures in gold and silver, pottery and food, which were buried with her on the summit.' },
    { n: 'The account of the find',
      d: 'Explained in sequence: the Sabancaya ash, the melting ice, the bundle on the slope, the recovery.' },
    { n: 'The capacocha',
      d: 'Set out directly, including the age of the children and the method, which the museum does not soften.' },
    { n: 'The other burials',
      d: 'Material from Pichu Pichu and Misti, including a second child from Ampato, rotated through the display.' },
    { n: 'The guided visit',
      d: 'Compulsory and in sequence, about an hour, which is the right way to see this.' }
  ],
  when: 'Year round. Closed on some Sundays; check before going.',
  stay: 'An hour and a quarter.',
  move: 'In the centre of Arequipa, a block from the Plaza de Armas.',
  eat: 'Nothing on site. The centre is outside the door.'
},

'AQP-misti': {
  intro: [
    'El Misti is five thousand eight hundred and twenty-two metres and stands directly over Arequipa, which means that a million people live under an active volcano that last erupted around 1985 in a minor way and had a substantial eruption in the fifteenth century.',
    'It is one of the most accessible five-thousand-metre-plus summits anywhere: no technical climbing, no glacier on the standard route, a road to around three thousand four hundred metres and a two-day ascent with a high camp. What it has instead is a very great deal of volcanic scree.',
    'Inca mummies were found in the crater in 1998, six of them, which is the highest archaeological site in the world at the time of writing. The summit has a crater with a sulphurous inner cone and an iron cross on the rim, and the view takes in Chachani, Pichu Pichu and the whole Arequipa valley.'
  ],
  see: [
    { n: 'The summit',
      d: 'Five thousand eight hundred and twenty-two metres, with a crater, a sulphur cone inside it and an iron cross on the rim.' },
    { n: 'The two-day ascent',
      d: 'A high camp at around four thousand eight hundred metres and a pre-dawn start, with no technical difficulty.' },
    { n: 'The scree',
      d: 'The whole upper mountain. Two steps up and one back, for several hundred metres, which is the entire challenge.' },
    { n: 'The descent',
      d: 'Which can be done by running the scree and takes a fraction of the time, and is the best part.' },
    { n: 'The mummies',
      d: 'Six Inca burials found in the crater in 1998, the highest archaeological site known, now in Arequipa.' },
    { n: 'The acclimatisation',
      d: 'Several days in Arequipa at two thousand three hundred metres is not enough. Go higher first.' }
  ],
  when: 'April to November. Outside that the weather on the summit is unreliable.',
  stay: 'Two days.',
  move: 'A four-wheel drive to the trailhead from Arequipa, arranged with an operator. Guides are strongly advised.',
  eat: 'Carried. There is nothing on the mountain and no water at all.'
},

'AQP-chivay': {
  intro: [
    'Chivay is the market town of the Colca canyon at three thousand six hundred and thirty-five metres, where the road from Arequipa comes over the Patapampa pass and drops into the valley. Almost everybody visiting the canyon stays here or passes through.',
    'It has a square with an unusual amount of activity for the size, a market selling alpaca fibre and highland produce, and the La Calera thermal baths fifteen minutes up the valley, where the water comes out at around eighty degrees and is mixed down into several pools.',
    'The road in crosses the Patapampa at four thousand nine hundred and ten metres, with a viewpoint of six volcanoes and a field of stone cairns, and that pass is why people arrive in Chivay feeling worse than they expected. It is the highest point most visitors to Peru will reach by road.'
  ],
  see: [
    { n: 'La Calera',
      d: 'Thermal baths fifteen minutes up the valley, water from the ground at around eighty degrees, mixed into several pools.' },
    { n: 'The market',
      d: 'On and around the square, with alpaca fibre, highland potatoes and the cactus fruit in season.' },
    { n: 'Patapampa',
      d: 'The pass on the road in at four thousand nine hundred and ten metres, with six volcanoes and a field of cairns.' },
    { n: 'The square',
      d: 'With dancing most evenings in the high season, which is staged and cheerful.' },
    { n: 'Coporaque and Yanque',
      d: 'Villages across the river with sixteenth-century churches and pre-Inca terracing, reached on foot or by bicycle.' },
    { n: 'Uyo Uyo',
      d: 'A pre-Inca settlement above Coporaque, abandoned when the Spanish resettled the population, with very few visitors.' }
  ],
  when: 'April to November. It is cold at night in every month at this altitude.',
  stay: 'Two nights.',
  move: 'Three and a half hours from Arequipa over the pass.',
  eat: 'Alpaca, trout and the local soups. The market has the cheapest and best of it.'
},

'AQP-salinas-aguada': {
  intro: [
    'The Salinas y Aguada Blanca reserve covers around three hundred and sixty-six thousand hectares of high puna between Arequipa and the Colca canyon, at between three thousand six hundred and six thousand metres, and the road to Chivay runs straight through it.',
    'It holds the largest vicuña population in Peru. Vicuña are the wild ancestors of the alpaca, they produce the finest animal fibre in the world, and they were hunted close to extinction before protection; the reserve has several thousand and they are visible from the road.',
    'The Salinas salt lake at the eastern end fills in the wet season and holds three flamingo species, and the whole reserve is ringed by volcanoes: Misti, Chachani, Ubinas and Pichu Pichu. There are also stands of queñua, a tree that grows at over four thousand five hundred metres, which is as high as trees get anywhere.'
  ],
  see: [
    { n: 'The vicuña',
      d: 'Several thousand in the reserve, visible from the Chivay road, often in family groups with a single male.' },
    { n: 'Laguna Salinas',
      d: 'A salt lake that fills in the wet season, with Andean, Chilean and James’s flamingos on it.' },
    { n: 'Patapampa viewpoint',
      d: 'Four thousand nine hundred and ten metres, with six volcanoes and a field of stone cairns built by passing travellers.' },
    { n: 'The queñua',
      d: 'Polylepis trees growing above four thousand five hundred metres, which is the highest-altitude woodland on earth.' },
    { n: 'The volcanoes',
      d: 'Misti, Chachani, Ubinas and Pichu Pichu round the edge, several of them active.' },
    { n: 'The chaccu',
      d: 'A traditional vicuña round-up for shearing, held in some communities, which is the sustainable use the protection allows.' }
  ],
  when: 'April to November for the road. The flamingos need water in the salt lake, which means the wet season or just after.',
  stay: 'Passed through on the Colca road, or a day with a vehicle.',
  move: 'On the Arequipa to Chivay road. A hired car or a tour is the only practical way to stop.',
  eat: 'Nothing. Chivay or Arequipa.'
},

'AQP-cotahuasi': {
  intro: [
    'Cotahuasi is around three thousand five hundred and thirty-five metres deep, which makes it deeper than Colca and among the deepest canyons in the world. It is also ten to twelve hours from Arequipa on a road that is partly unpaved, which is why almost nobody goes.',
    'The village of Cotahuasi sits in the middle of it, white-walled with a square and a church, and the canyon runs for a hundred kilometres with terraced villages along it, pre-Inca sites, hot springs and the Sipia waterfall, which drops about a hundred and fifty metres in a narrow slot.',
    'The upper canyon has whitewater that has been run only a handful of times and is considered among the hardest commercially descended rivers anywhere. For walkers there is a multi-day route down the canyon between villages, with basic lodging, almost no other visitors and a great deal of climbing.'
  ],
  see: [
    { n: 'Catarata de Sipia',
      d: 'About a hundred and fifty metres into a narrow slot, reached on a walk from the road, with a bridge over the gorge.' },
    { n: 'The canyon walk',
      d: 'Several days down the canyon between terraced villages, with basic lodging, which is the way to see it.' },
    { n: 'Luicho hot springs',
      d: 'Thermal pools on the canyon floor at Alca, which is the standard stop on the way in or out.' },
    { n: 'The villages',
      d: 'Alca, Puica, Tomepampa and others, white-walled and terraced, with colonial churches and very few outsiders.' },
    { n: 'The depth',
      d: 'Three thousand five hundred metres from rim to river, which is best appreciated on the drive in from Arequipa.' },
    { n: 'The road',
      d: 'Ten to twelve hours from Arequipa, partly unpaved, which is the whole reason the canyon is as quiet as it is.' }
  ],
  when: 'April to November. The road is unreliable in the wet season.',
  stay: 'Three nights minimum given the journey.',
  move: 'Ten to twelve hours by bus or car from Arequipa. There is no quick way.',
  eat: 'Simple places in the villages, and the canyon grows an unusual amount of fruit.'
},

'AQP-toro-muerto': {
  intro: [
    'Toro Muerto is a field of around two thousand six hundred boulders of white volcanic rock scattered across several square kilometres of desert in the Majes valley, and a great many of them are carved with petroglyphs: human figures, llamas, condors, snakes, suns and dancers.',
    'The dating is uncertain and the usual range given is between about 500 and 1200 AD, with the Wari the most likely authors and possibly earlier and later additions. The style is distinctive: stick-limbed dancing figures with elaborate headdresses that appear on hundreds of the stones.',
    'It is in open desert with no shade and almost no infrastructure. There is a path of sorts and a caretaker, and the carvings are spread widely enough that a proper look means two or three hours of walking on sand between boulders in full sun.'
  ],
  see: [
    { n: 'The dancers',
      d: 'Stick-limbed figures with headdresses, carved on hundreds of the boulders, which is the signature of the site.' },
    { n: 'The animals',
      d: 'Llamas, condors, snakes and felines, several of them large and clearly rendered.' },
    { n: 'The scale',
      d: 'Two thousand six hundred carved boulders over several square kilometres, which takes hours to cover properly.' },
    { n: 'The suns',
      d: 'Concentric circles and rayed discs, which appear across the field and have been read as solar.' },
    { n: 'The setting',
      d: 'White volcanic boulders on grey sand with the Majes valley green below and desert in every other direction.' },
    { n: 'The heat',
      d: 'No shade at all. Go early, carry water, and do not attempt it in the middle of the day.' }
  ],
  when: 'April to November, early morning. The valley is hot and exposed in every month.',
  stay: 'Three hours.',
  move: 'Three hours from Arequipa by car to Corire, then a track. There is no practical public transport to the site.',
  eat: 'Corire has restaurants and is where the Majes river shrimp are eaten, which are the valley’s speciality.'
},

'AQP-mejia-lagoons': {
  intro: [
    'The Lagunas de Mejía are a chain of coastal lagoons behind a beach at the mouth of the Tambo river, south of Arequipa, and they are a national sanctuary of around six hundred and ninety hectares. In a desert coast with almost no fresh water, this is the most important wetland for eight hundred kilometres.',
    'Around two hundred bird species have been recorded, of which a large proportion are migrants: North American waders arriving between September and March, along with resident herons, ibis, coots and the occasional flamingo. It is the main birding destination in southern Peru.',
    'The sanctuary has a visitor centre, raised hides and a path along the lagoons, and it sits beside a long empty beach. It is forty minutes from Mollendo and almost entirely visited by birdwatchers, which keeps it very quiet.'
  ],
  see: [
    { n: 'The hides',
      d: 'Raised platforms over the lagoons, which is where the birding is done and where the light is best early.' },
    { n: 'The migrants',
      d: 'North American waders from September to March, in numbers, which is what brings serious birders here.' },
    { n: 'The residents',
      d: 'Herons, ibis, coots, grebes and the Peruvian thick-knee, present year round.' },
    { n: 'The beach',
      d: 'Long, empty and grey, immediately beyond the lagoons, with the cold Humboldt surf on it.' },
    { n: 'The contrast',
      d: 'Fresh water and reeds against complete desert, which is why this small area matters as much as it does.' },
    { n: 'Mollendo',
      d: 'Forty minutes away, an old-fashioned Peruvian beach resort with a castle and a pier, which is worth a look.' }
  ],
  when: 'September to March for the migrants. Early morning in any season.',
  stay: 'Three hours.',
  move: 'Two hours from Arequipa to Mollendo, then forty minutes. A car helps a great deal.',
  eat: 'Nothing at the sanctuary. Mejía and Mollendo have restaurants.'
},

'ICA-nazca-lines': {
  intro: [
    'The Nazca lines are geoglyphs made by scraping away the dark oxidised surface stones of the desert to expose the pale ground underneath. There are several hundred figures and many hundreds of straight lines and trapezoids, spread over around four hundred and fifty square kilometres, made between roughly 500 BC and 500 AD.',
    'They survive because this is one of the driest places on earth: a few millimetres of rain a decade, almost no wind at ground level because of a stable temperature inversion, and a stone surface that holds heat. Any disturbance lasts for centuries, which is why tyre tracks from the 1930s are still visible.',
    'What they were for is unresolved. The leading readings involve water: lines pointing to springs and aquifers, trapezoids as ceremonial pathways walked in processions, figures as offerings made to be seen from above by something other than people. Maria Reiche spent forty years on them and the astronomical theory she favoured has not held up well.'
  ],
  see: [
    { n: 'The flight',
      d: 'Thirty to thirty-five minutes in a small aircraft from Nazca or Pisco, banking hard over each figure, which is the only way to see the major ones.' },
    { n: 'The mirador',
      d: 'A metal tower on the Panamericana with three figures visible from it, which is cheap and gives some sense of them.' },
    { n: 'The hummingbird, monkey and spider',
      d: 'The best-known figures, each between forty-five and ninety metres, which the flight route covers.' },
    { n: 'The trapezoids',
      d: 'Enormous cleared areas, more numerous than the figures, which are probably the more significant feature.' },
    { n: 'The Palpa lines',
      d: 'Older, on hillsides rather than the plain, and visible from the ground, which almost no visitor sees.' },
    { n: 'Maria Reiche',
      d: 'Her house at San Pablo is a small museum, and her grave is beside it. She protected the lines for forty years.' }
  ],
  when: 'Year round. Morning flights are smoother; afternoon thermals make the aircraft unpleasant for many people.',
  stay: 'A night in Nazca.',
  move: 'Seven hours by bus from Lima, or four from Arequipa. Flights also go from Pisco.',
  eat: 'In Nazca, which is functional. The Ica valley wine and pisco are nearby.'
},

'ICA-huacachina': {
  intro: [
    'Huacachina is a natural lagoon in a bowl of dunes five kilometres from Ica, with palms around it and sand hills rising a hundred metres and more on all sides. It is a genuine oasis fed by an aquifer, and it appears on the back of the fifty-sol note.',
    'The water level has been a problem. Groundwater extraction for agriculture in the Ica valley dropped the lagoon significantly in the 1990s and it is now partly maintained artificially, which is the honest position and is not advertised on the signage.',
    'What it is now is a small resort village of hotels, bars and hostels entirely surrounded by dunes, where the business is dune buggies and sandboarding. The buggies are driven hard over the crests and the boarding is done lying down on a waxed board, which is more fun than standing up and much less skilled.'
  ],
  see: [
    { n: 'The dune buggies',
      d: 'Driven over the crests at speed in the late afternoon, which is the main activity and is genuinely alarming.' },
    { n: 'Sandboarding',
      d: 'Lying down on a waxed board at the top of a dune, which requires nothing and is very good.' },
    { n: 'The sunset',
      d: 'From the top of the dunes above the village, which everybody climbs for and which is worth the slog.' },
    { n: 'The lagoon',
      d: 'Palm-fringed, with pedal boats, and visibly lower than it used to be.' },
    { n: 'Ica',
      d: 'Five kilometres away, with the pisco bodegas and the Regional Museum, which holds Paracas textiles and skulls.' },
    { n: 'The water question',
      d: 'Worth knowing: the lagoon is partly artificially maintained because agricultural extraction dropped the water table.' }
  ],
  when: 'Year round; the desert here barely has weather. Late afternoon for the buggies and the light.',
  stay: 'A night.',
  move: 'Five hours by bus from Lima to Ica, then five minutes by taxi.',
  eat: 'A row of restaurants round the lagoon, which are aimed at visitors and are fine.'
},

'ICA-paracas': {
  intro: [
    'The Paracas national reserve covers around three hundred and thirty-five thousand hectares of desert peninsula and cold ocean south of Pisco, and it is the point where the Atacama-like coast of southern Peru meets the Humboldt current. The combination produces almost no rain and an extraordinary quantity of marine life.',
    'The Paracas culture lived here between roughly 800 BC and 100 AD and is known above all for its textiles, which are among the finest ever woven anywhere: embroidered mantles in wool and cotton, wrapped around mummy bundles in the desert and preserved by the dryness for two thousand years. Julio Tello excavated hundreds of them in the 1920s.',
    'The reserve itself is red cliffs, ochre desert and turquoise water, with beaches at Lagunillas and La Mina and a seabird and sea lion population that is enormous. The Paracas Candelabra, a geoglyph on the peninsula facing the sea, is around one hundred and eighty metres tall and nobody knows who cut it.'
  ],
  see: [
    { n: 'Playa Roja',
      d: 'A red sand beach below red cliffs, the colour coming from eroded volcanic rock, with no facilities at all.' },
    { n: 'The Candelabra',
      d: 'A geoglyph about a hundred and eighty metres tall on the peninsula slope, best seen from the Ballestas boat.' },
    { n: 'Lagunillas and La Mina',
      d: 'Sheltered coves on the peninsula where the water is calm enough to swim, though the Humboldt makes it cold.' },
    { n: 'The site museum',
      d: 'Julio Tello’s museum at the reserve entrance, with Paracas textiles, trepanned skulls and the elongated crania.' },
    { n: 'The sea lions',
      d: 'Colonies on the peninsula rocks, audible long before they are visible, with thousands of animals.' },
    { n: 'The wind',
      d: 'Afternoon paracas winds give the culture its name and can reach gale force, which closes the boat trips.' }
  ],
  when: 'Year round; this coast has essentially no rain. Mornings for the boats, before the wind.',
  stay: 'Two nights, which covers Ballestas and the reserve properly.',
  move: 'Four hours by bus from Lima to Paracas. The reserve needs a taxi, tour or bicycle.',
  eat: 'Scallops from the Pisco bay farms, which are the best in Peru, and a great deal of ceviche.'
},

'ICA-ballestas': {
  intro: [
    'The Ballestas are three rocky islands off the Paracas peninsula, riddled with arches and caves, and they carry one of the densest concentrations of seabirds and marine mammals on the Pacific coast. The cold, nutrient-rich Humboldt current feeding anchovy shoals underneath is the whole explanation.',
    'Guano from the birds was the basis of a Peruvian economic boom in the mid-nineteenth century, when the islands were stripped of deposits thirty metres deep and shipped to Europe as fertiliser. Harvesting continues on a controlled cycle and the structures on the islands are guano workers’ quarters.',
    'Boats leave Paracas in the morning and run for about two hours, passing the Candelabra geoglyph on the way out. Nobody lands; the islands are closed to visitors and the boats circle at a distance of a few metres, which is close enough.'
  ],
  see: [
    { n: 'The Humboldt penguins',
      d: 'On the rocks in small groups, which is the only penguin most visitors to Peru will see.' },
    { n: 'The sea lions',
      d: 'Several thousand, hauled out on the ledges and in the caves, with pups in the southern summer.' },
    { n: 'The birds',
      d: 'Guanay cormorants, Peruvian boobies and pelicans in numbers that darken the rock, plus Inca terns.' },
    { n: 'The arches and caves',
      d: 'Sea-cut rock formations the boats go into, which is where the noise and smell are at full strength.' },
    { n: 'The Candelabra',
      d: 'Passed on the way out: a geoglyph about a hundred and eighty metres tall cut into the peninsula slope.' },
    { n: 'The guano workings',
      d: 'Platforms and huts on the islands, still in periodic use, which explain the nineteenth-century guano boom.' }
  ],
  when: 'Year round. Morning only; afternoon wind usually stops the boats.',
  stay: 'Two hours.',
  move: 'Boats from the Paracas pier at eight and ten. Book the day before in high season.',
  eat: 'Nothing on the boat. The Paracas waterfront afterwards, for scallops.'
},

'ICA-chauchilla': {
  intro: [
    'Chauchilla is a Nazca cemetery in open desert thirty kilometres from the town, where around a dozen tombs have been opened, cleared and left as they were found, with the mummies seated inside them under reed roofs.',
    'The bodies are in the Nazca burial position: knees drawn up, wrapped in cotton, with long hair still attached and in several cases coated in resin, which is one reason they survive. The dates run from roughly 200 to 900 AD, and the dryness of the Nazca desert has done the rest.',
    'It is also a record of looting. The site was comprehensively robbed in the twentieth century, bones and textile fragments were scattered across the surface, and what visitors see now is a partial reconstruction made after the site was protected in 1997. The scatter of bone chips on the sand around the tombs is not staged.'
  ],
  see: [
    { n: 'The open tombs',
      d: 'Around a dozen, reed-roofed, each with seated mummies in the position they were buried in.' },
    { n: 'The hair',
      d: 'Still attached, in some cases more than a metre long and braided, which is the detail people remember.' },
    { n: 'The textiles',
      d: 'Cotton wrappings in place, faded but intact, which is only possible because it never rains here.' },
    { n: 'The surface scatter',
      d: 'Bone and pot fragments across the sand from the twentieth-century looting, left visible deliberately.' },
    { n: 'The desert',
      d: 'Flat, pale and completely empty in every direction, which is the reason any of this survived.' },
    { n: 'The gold workings',
      d: 'A small informal mine and a pottery workshop are usually added to the tour, which are both worth the stop.' }
  ],
  when: 'Year round. Early or late; there is no shade whatsoever.',
  stay: 'An hour and a half.',
  move: 'Thirty minutes from Nazca by taxi or on a tour.',
  eat: 'Nothing at the site. Nazca.'
},

'ICA-ica-pisco': {
  intro: [
    'Ica is the capital of Peru’s wine and pisco country, a desert valley fed by a river off the Andes where vines have been grown since the 1550s. Pisco is a grape brandy distilled to proof without added water, and the Ica valley makes most of it.',
    'The bodegas range from the industrial to the artisanal. Tacama and Vista Alegre are the big colonial estates with tours and tastings; the smaller family operations around Ica still crush by foot in February and March and distil in copper falcas, and several of them will let visitors watch.',
    'The city itself is unglamorous and was badly damaged in the 2007 earthquake, but the Museo Regional holds one of the best Paracas and Nazca collections in the country, including textiles, ceramics and a notorious group of trepanned and deliberately elongated skulls.'
  ],
  see: [
    { n: 'Tacama',
      d: 'The oldest working vineyard in South America, founded in the sixteenth century, with tours and a serious tasting.' },
    { n: 'The small bodegas',
      d: 'Family distilleries around the valley crushing by foot in February and March and distilling in copper falcas.' },
    { n: 'The pisco varieties',
      d: 'Quebranta, Italia, Torontel, Moscatel and Acholado, which are distinct enough to taste side by side.' },
    { n: 'Museo Regional de Ica',
      d: 'Paracas textiles, Nazca ceramics and the trepanned and elongated skulls, which is a better collection than the building suggests.' },
    { n: 'The vendimia',
      d: 'The harvest festival in early March, with the grape treading, queens and a very great deal of pisco.' },
    { n: 'Cachina and tejas',
      d: 'Partly fermented young wine and the local pecan and manjar blanco sweets, both sold everywhere in the valley.' }
  ],
  when: 'Year round. February and March for the harvest and the crushing.',
  stay: 'A night, usually at Huacachina five kilometres away.',
  move: 'Five hours by bus from Lima. Bodegas need a taxi or a tour.',
  eat: 'Pallares beans, carapulcra and the valley’s pecans. Ica food is distinctive and underrated.'
},

'ICA-cahuachi': {
  intro: [
    'Cahuachi was the ceremonial centre of the Nazca, twenty-five kilometres from the modern town, and it is the largest adobe complex of its kind in the world: around twenty-four square kilometres of mounds, plazas and platforms built up over natural hills with mud brick.',
    'Giuseppe Orefici has excavated here since 1982 and the picture that has emerged is of a pilgrimage site rather than a city. The resident population was small; the plazas filled periodically for ceremonies, offerings were buried, textiles were deposited, and much of the Nazca line activity on the plain nearby appears connected to it.',
    'What there is to see is a stepped pyramid about twenty-eight metres high, partly cleared, and a great deal of unexcavated mound. It is not reconstructed, there is almost no signage, and in several hours you may see nobody else at all.'
  ],
  see: [
    { n: 'The Great Pyramid',
      d: 'Around twenty-eight metres, stepped adobe over a natural hill, partly excavated and climbable in part.' },
    { n: 'The scale',
      d: 'Twenty-four square kilometres of mounds and plazas, most of it still buried, which only reads from high up.' },
    { n: 'The adobe',
      d: 'Conical hand-made bricks, the Nazca signature, visible in the cleared sections of wall.' },
    { n: 'Estaquería',
      d: 'A nearby field of huarango posts, purpose unknown, variously read as a mortuary structure or a solar marker.' },
    { n: 'The emptiness',
      d: 'No reconstruction, almost no signage and very few visitors, which is the reason to come.' },
    { n: 'The river',
      d: 'The Nazca runs underground for much of the year here, which is why the centre is sited where it is.' }
  ],
  when: 'April to November, early. Access needs dry riverbeds.',
  stay: 'Two hours.',
  move: 'Forty-five minutes from Nazca on dirt roads, which needs a tour or a hired driver.',
  eat: 'Nothing. Nazca.'
},

'ICA-cerro-blanco': {
  intro: [
    'Cerro Blanco is around two thousand and eighty metres above sea level and about one thousand one hundred and seventy metres from base to summit, which makes it one of the tallest sand dunes in the world and the tallest in the Americas by most reckonings.',
    'It was sacred to the Nazca, who associated it with water; several of the lines on the plain below point towards it, and the aquifer that fed the valley was understood to come from the mountain. Offerings have been found on the upper slopes.',
    'People climb it now to sandboard down. The ascent takes four to five hours of walking up soft sand in the dark, starting around three in the morning to reach the top for sunrise, and the descent takes perhaps thirty minutes of riding and falling. It is hard work and the most popular thing to do in Nazca after the flight.'
  ],
  see: [
    { n: 'The summit at sunrise',
      d: 'The reward for a three a.m. start, with the Nazca plain and the Andes coming up out of the dark.' },
    { n: 'The descent',
      d: 'Thirty minutes of sandboarding down over a thousand metres of slope, which is the point of the whole exercise.' },
    { n: 'The ridge',
      d: 'A knife edge of sand at the top where the dune faces meet, which is a strange thing to stand on.' },
    { n: 'The ascent',
      d: 'Four to five hours in soft sand, in the dark, with no path. This is genuinely hard and not for everyone.' },
    { n: 'The Nazca connection',
      d: 'Lines on the plain point to the mountain, which was understood as the source of the valley’s water.' },
    { n: 'The silence',
      d: 'Total above about halfway up, with no vegetation, no animals and no wind at dawn.' }
  ],
  when: 'April to November. Start at three in the morning in any month.',
  stay: 'Half a day, starting in the middle of the night.',
  move: 'Fourteen kilometres from Nazca. Operators run it with transport and boards.',
  eat: 'Carried. Nazca afterwards, and you will want a large breakfast.'
},

'ICA-tambo-colorado': {
  intro: [
    'Tambo Colorado is an Inca administrative centre in the Pisco valley, built in the late fifteenth century where the coastal road met the route up into the highlands, and it is the best preserved Inca adobe complex on the Peruvian coast.',
    'The preservation is the point. Inland Inca sites are stone; coastal ones were adobe and have mostly washed away. Here the walls still stand to full height with their trapezoidal doorways and niches intact, and the red and yellow paint that gives the site its name survives in patches on the plaster.',
    'It sits beside the road to Ayacucho, which is the old Inca route, and is almost entirely unvisited: a caretaker, a small site museum, a large trapezoidal plaza and perhaps two other people. Pachacútec or Túpac Yupanqui is the likely builder.'
  ],
  see: [
    { n: 'The painted walls',
      d: 'Red and yellow pigment surviving on the original plaster, which is what the name refers to.' },
    { n: 'The trapezoidal doorways',
      d: 'Standing to full height in adobe, which almost nowhere else on the coast still does.' },
    { n: 'The plaza',
      d: 'A large trapezoidal space with structures on three sides, read as the ceremonial and administrative core.' },
    { n: 'The niches',
      d: 'Rows of them in the main buildings, the standard Inca wall treatment, intact at original height.' },
    { n: 'The site museum',
      d: 'One room with ceramics and an explanation of the road system, which is more useful than it looks.' },
    { n: 'The emptiness',
      d: 'Forty-five minutes from Pisco and almost nobody comes, which makes the visit unusually quiet.' }
  ],
  when: 'Year round. Morning, before the valley heat.',
  stay: 'An hour and a quarter.',
  move: 'Forty-five minutes from Pisco by taxi on the Ayacucho road.',
  eat: 'Nothing at the site. Pisco or Humay.'
},

'ICA-pisco-town': {
  intro: [
    'Pisco gave its name to the brandy, by way of the clay jars called piscos that it was shipped in from the port, and it has been a working harbour since the sixteenth century. The 2007 earthquake, magnitude eight, destroyed much of the town including the cathedral, and the rebuilding is still visible.',
    'It is mainly a base now: the jumping-off point for the Ballestas islands and the Paracas reserve, both fifteen minutes away, with an airport that runs Nazca line flights. Most visitors stay in Paracas village instead and treat Pisco as a bus stop.',
    'What it does have is the bay, the scallop farms that produce the best shellfish in Peru, a large fishing fleet and a market that reflects both. San Andrés, the fishing village on the edge of town, is where the fish is landed and eaten.'
  ],
  see: [
    { n: 'The Plaza de Armas',
      d: 'With the San Martín monument and the rebuilt church, which marks where the cathedral fell in 2007.' },
    { n: 'San Andrés',
      d: 'The fishing village at the edge of town, where the boats land and the cheapest good ceviche is eaten.' },
    { n: 'The scallop farms',
      d: 'In the bay, producing the conchas de abanico that go all over Peru, visible from the shore road.' },
    { n: 'Tambo Colorado',
      d: 'Forty-five minutes up the valley: the best preserved Inca adobe site on the coast, and nearly empty.' },
    { n: 'The Nazca flights',
      d: 'From Pisco airport, which is a longer flight than from Nazca but saves the seven-hour bus.' },
    { n: 'The earthquake',
      d: 'Still legible in the town: empty lots, new concrete, and a memorial at the church site.' }
  ],
  when: 'Year round; the coast here has no real seasons.',
  stay: 'A night if the bus timing demands it; otherwise stay in Paracas.',
  move: 'Four hours by bus from Lima. Fifteen minutes to Paracas by taxi.',
  eat: 'Scallops, ceviche and the chalaca. San Andrés over the town centre.'
},

'AYA-ayacucho': {
  intro: [
    'Ayacucho sits at two thousand seven hundred and sixty-one metres in the south-central Andes and has thirty-three churches, one for each year of Christ’s life, built between the sixteenth and eighteenth centuries from the local alabaster and volcanic stone. The colonial core is one of the finest in Peru.',
    'It was the Shining Path’s birthplace. The insurgency began at the university here in 1980 and the department absorbed the worst of the twenty-year conflict, with thousands killed. For most of the 1980s and 1990s no visitor came. That is over, and the town is now open and safe, but the history is present in the memorial museum and in conversation.',
    'Its Holy Week is the largest religious festival in Peru after Cusco’s Corpus Christi: ten days of processions, carpets of flowers on the streets, all-night vigils and an Easter Sunday dawn procession with a float carried by hundreds. The town’s population roughly doubles.'
  ],
  see: [
    { n: 'The churches',
      d: 'Thirty-three of them, with the cathedral, Santo Domingo, La Merced and San Cristóbal the oldest on the continent.' },
    { n: 'Semana Santa',
      d: 'Ten days at Easter, the biggest in Peru outside Cusco, with flower carpets and night processions.' },
    { n: 'Barrio Santa Ana',
      d: 'The artisan quarter, where the retablos, carved alabaster and Wari-pattern weaving are made and sold.' },
    { n: 'Museo de la Memoria',
      d: 'On the conflict years, made by the mothers’ association ANFASEP, which is small, direct and difficult.' },
    { n: 'The Pampa de Quinua',
      d: 'Thirty-seven kilometres out: the 1824 battlefield that ended Spanish rule in South America, with an obelisk.' },
    { n: 'Wari',
      d: 'Twenty-two kilometres away, capital of the empire that preceded the Inca by four centuries.' }
  ],
  when: 'May to September for the weather. Easter for the festival, booked months ahead.',
  stay: 'Three nights.',
  move: 'An hour by air from Lima, or nine to ten hours by bus on a mountain road.',
  eat: 'Puca picante, qapchi and the local chicharrón. Ayacucho cooking is distinct from the rest of the sierra.'
},

'AYA-millpu': {
  intro: [
    'The Millpu pools are a chain of around twenty natural terraced basins in a canyon about three and a half hours from Ayacucho, where the Chito river has cut through limestone and deposited calcium carbonate at the lip of each pool, holding back water that is turquoise for much of the year.',
    'The colour is the mineral content and the depth together, and it depends entirely on the season: between May and November the water is clear turquoise, and in the wet months the river runs brown with sediment and the pools look like any other river. Arriving in February is a wasted journey.',
    'It is at around three thousand six hundred metres, in a bare canyon with no shade, and the walk in from the parking area takes twenty minutes downhill. The site was essentially unknown outside the region until around 2018 and is now busy at weekends, though still almost entirely Peruvian.'
  ],
  see: [
    { n: 'The pools',
      d: 'Around twenty terraced limestone basins stepping down the canyon, turquoise in the dry season.' },
    { n: 'The upper canyon',
      d: 'A walk up past the main pools to narrower, emptier basins, which most visitors do not bother with.' },
    { n: 'Swimming',
      d: 'Permitted in some pools. The water at three thousand six hundred metres is extremely cold.' },
    { n: 'The season',
      d: 'May to November for the colour. In the wet months the river is brown and there is nothing to see.' },
    { n: 'The altitude',
      d: 'Three thousand six hundred metres with a climb back out, which is harder than the distance suggests.' },
    { n: 'The drive',
      d: 'Three and a half hours from Ayacucho through high puna, with vicuña and alpaca on the way.' }
  ],
  when: 'May to November only. Weekdays if you want them to yourself.',
  stay: 'A long day trip from Ayacucho.',
  move: 'Three and a half hours each way by road, which realistically means a tour or a hired car.',
  eat: 'Carried, or the trout at Chito on the way back.'
},

'AYA-wari': {
  intro: [
    'Wari, twenty-two kilometres from Ayacucho, was the capital of an empire that ran most of the Peruvian Andes between about 600 and 1100 AD, four hundred years before the Inca, and at its height the city held perhaps forty thousand people across some fifteen square kilometres.',
    'The Wari invented a great deal of what the Inca later used: the road network, the administrative storehouse, the terrace, the practice of resettling populations, and the walled rectangular compound as a unit of urban planning. Their collapse around 1100 is not well explained, with drought the leading candidate.',
    'The site is unreconstructed and largely unexcavated: high stone walls up to twelve metres, narrow passages, underground galleries, cactus growing through the masonry and a scattering of carved stone. It takes imagination, and the small museum helps.'
  ],
  see: [
    { n: 'The walls',
      d: 'Up to twelve metres high in places, forming the compounds that organised the whole city.' },
    { n: 'Cheqo Wasi',
      d: 'Underground chambers built from enormous dressed slabs, read as elite tombs, which are the best stonework here.' },
    { n: 'The site museum',
      d: 'Wari ceramics, turquoise mosaic and textiles, which supplies the context the ruins themselves lack.' },
    { n: 'The cactus',
      d: 'Columnar cactus growing out of and through the walls, which is how the site looks and photographs.' },
    { n: 'The scale',
      d: 'Fifteen square kilometres, most of it unexcavated under farmland, which only reads from the high ground.' },
    { n: 'The Inca debt',
      d: 'Roads, storehouses, terracing and resettlement all appear here first, four centuries early.' }
  ],
  when: 'May to September. Mornings; the site is exposed.',
  stay: 'Two hours.',
  move: 'Thirty minutes from Ayacucho by taxi or combi towards Quinua.',
  eat: 'Nothing on site. Quinua is nearby and does a good lunch.'
},

'AYA-quinua': {
  intro: [
    'Quinua is a village of about four thousand people thirty-seven kilometres from Ayacucho, and on the plain above it on 9 December 1824 the royalist army was defeated at the battle of Ayacucho, which ended Spanish rule in South America. A forty-four metre obelisk marks the field, one metre for each year of the war.',
    'The village is also the centre of Peruvian ceramic church-making: the small clay churches with twin bell towers that go on roofs across the Andes as protection, made here for generations and sold from workshops along the main street. The craft is particular to this village.',
    'The streets are cobbled, the houses red-tiled, and it sits at three thousand three hundred metres with the battlefield plain above and Ayacucho below. It makes an easy half day from the city, usually combined with Wari on the same road.'
  ],
  see: [
    { n: 'The obelisk',
      d: 'Forty-four metres on the Pampa de Quinua, one metre per year of the independence war, climbable inside.' },
    { n: 'The battlefield',
      d: 'An open plain at around three thousand five hundred metres, with a plaque and a long view, and almost nobody on it.' },
    { n: 'The ceramic workshops',
      d: 'Along the main street, making the twin-towered roof churches that are this village’s particular craft.' },
    { n: 'The village',
      d: 'Cobbled, red-tiled and small, with a square and a church, which takes half an hour to walk.' },
    { n: 'The 9 December festival',
      d: 'The battle anniversary, with a re-enactment and a military parade on the pampa.' },
    { n: 'Wari',
      d: 'On the same road back to Ayacucho, which is why the two are almost always done together.' }
  ],
  when: 'May to September. 9 December for the anniversary.',
  stay: 'Two hours.',
  move: 'Forty-five minutes from Ayacucho by combi or taxi.',
  eat: 'Simple places on the square. Try the puca picante if it is on.'
},

'AYA-vilcashuaman': {
  intro: [
    'Vilcashuamán, a hundred and twenty kilometres south of Ayacucho, was a major Inca provincial capital at the crossing of two imperial roads, and it held a sun temple, a royal residence and the only intact ushnu left anywhere in the empire.',
    'The ushnu is a four-tiered stone pyramid about twelve metres high with a staircase and, at the top, a double throne carved from a single block, where the Inca or his representative sat to preside over ceremonies and to be seen by the assembled province. Nothing else like it survives.',
    'The Spanish built a church directly on the sun temple, which is now the most visible thing in the village: colonial walls sitting on Inca masonry with the join perfectly legible. Vilcashuamán is three hours from Ayacucho on a poor road and is visited by almost nobody.'
  ],
  see: [
    { n: 'The ushnu',
      d: 'A four-tiered stone pyramid about twelve metres high with the double throne carved from one block at the top.' },
    { n: 'The sun temple',
      d: 'With the colonial church of San Juan Bautista built on top of it, the two sets of masonry one above the other.' },
    { n: 'The throne',
      d: 'Two seats cut from a single stone, once reportedly covered in gold, where the Inca presided.' },
    { n: 'The plaza',
      d: 'Originally much larger, laid out for the assembly of the whole province, now the village square.' },
    { n: 'Intihuatana',
      d: 'A nearby site with carved stone, a lagoon and baths, usually added to the same trip.' },
    { n: 'The road',
      d: 'Three hours from Ayacucho, much of it rough, which is why the site has almost no visitors.' }
  ],
  when: 'May to September. The road is worse in the wet season.',
  stay: 'A long day from Ayacucho, or a night in the village.',
  move: 'Three hours by combi or car from Ayacucho.',
  eat: 'Basic places on the square.'
},

'AYA-huancayo': {
  intro: [
    'Huancayo is the commercial capital of the central Andes at three thousand two hundred and seventy-one metres, a working city of around four hundred thousand in the broad Mantaro valley, and it is best known for the Sunday handicraft market and for the railway that gets there.',
    'The Ferrocarril Central Andino from Lima is the second-highest railway in the world, climbing from sea level to four thousand seven hundred and eighty-one metres at Galera through sixty-nine tunnels and fifty-eight bridges, with zigzags cut into the mountainsides because the gradient allows nothing else. It runs on limited dates and takes around twelve hours.',
    'The valley around the city makes things: silver filigree at San Jerónimo, carved gourds at Cochas, weaving at Hualhuas. The Feria Dominical on Avenida Huancavelica is where much of it is sold, and it runs for many blocks.'
  ],
  see: [
    { n: 'The Ferrocarril Central',
      d: 'Lima to Huancayo on the second-highest railway in the world, over a pass at four thousand seven hundred and eighty-one metres.' },
    { n: 'Feria Dominical',
      d: 'The Sunday market on Avenida Huancavelica, several blocks of textiles, produce and craft.' },
    { n: 'Cochas Chico',
      d: 'Where the carved gourds are made, a craft particular to this valley, with workshops open to visitors.' },
    { n: 'Torre Torre',
      d: 'Eroded clay towers up to thirty metres on the hill above the city, which is a short walk and a good viewpoint.' },
    { n: 'The Mantaro valley villages',
      d: 'San Jerónimo for silver, Hualhuas for weaving, each with its own trade.' },
    { n: 'Convento de Santa Rosa de Ocopa',
      d: 'An hour away: a Franciscan missionary college with a library of twenty-five thousand volumes.' }
  ],
  when: 'May to September. Check the railway dates well ahead; it does not run weekly.',
  stay: 'Two nights, with Sunday one of them.',
  move: 'Seven hours by bus from Lima, or the train when it runs.',
  eat: 'Papa a la huancaína, which was invented here, and the trout.'
},

'AYA-concepcion-ocopa': {
  intro: [
    'The Convento de Santa Rosa de Ocopa sits in the Mantaro valley near Concepción, founded in 1725 as the Franciscan base for missionary work into the Amazon, and from here friars went down into the jungle for two centuries, often not coming back.',
    'What they left is a library of around twenty-five thousand volumes, some from the sixteenth century, and a museum of objects brought back from the Asháninka, Shipibo and other peoples of the selva: feather work, weapons, textiles and a quantity of natural history, including a stuffed anaconda.',
    'The building itself is a large colonial complex with four cloisters, a church, orchards and a pharmacy. It is still a working religious house, visits are guided and timed, and the whole thing is unexpectedly substantial for a valley in the central Andes.'
  ],
  see: [
    { n: 'The library',
      d: 'Around twenty-five thousand volumes, some sixteenth century, in the original cases, which is the reason to come.' },
    { n: 'The missionary museum',
      d: 'Objects brought back from the Amazon over two centuries: feather work, weapons, textiles and natural history.' },
    { n: 'The cloisters',
      d: 'Four of them, with colonial painting on the walls and an orchard at the centre.' },
    { n: 'The church',
      d: 'Eighteenth century, with carved altarpieces and a notable organ.' },
    { n: 'The pharmacy',
      d: 'The old botica with its jars and instruments, used for the valley as well as the house.' },
    { n: 'The guided visit',
      d: 'Compulsory and timed, about an hour, usually led by one of the resident brothers.' }
  ],
  when: 'May to September. Closed on some days; check hours before travelling.',
  stay: 'An hour and a half.',
  move: 'An hour from Huancayo by combi to Concepción, then a short taxi ride.',
  eat: 'Concepción has restaurants. The valley trout is the thing.'
},

'AYA-huancavelica': {
  intro: [
    'Huancavelica sits at three thousand six hundred and seventy-six metres and was built on mercury. The Santa Bárbara mine above the town, opened in 1564, supplied the quicksilver that amalgamated silver at Potosí, and the two together financed the Spanish empire for two centuries.',
    'The human cost was enormous. Mercury poisoning and the mita labour draft killed workers in numbers that are still argued over, and the mine was known as the mina de la muerte. The works above the town, with a carved stone portal still standing, can be walked to and are largely abandoned.',
    'The town below has five colonial churches, a cathedral on a fine square, and thermal baths at San Cristóbal fed from under the hill. It is one of the poorest and least visited departmental capitals in Peru, and it is reached by a spectacular railway from Huancayo.'
  ],
  see: [
    { n: 'Santa Bárbara',
      d: 'The abandoned mercury mine above the town, with its carved stone portal and the ruins of the works.' },
    { n: 'The cathedral',
      d: 'Seventeenth century on the main square, with a carved stone facade and a notable altarpiece.' },
    { n: 'San Cristóbal baths',
      d: 'Thermal water from under the hill, in pools and private cubicles, which locals use daily.' },
    { n: 'The Tren Macho',
      d: 'The narrow-gauge railway from Huancayo, a hundred and twenty-eight kilometres through the gorge, when it runs.' },
    { n: 'The churches',
      d: 'Five colonial ones in a small town, which is what two centuries of mercury money bought.' },
    { n: 'The Sunday market',
      d: 'Highland produce and weaving, aimed at the valley rather than at visitors.' }
  ],
  when: 'May to September. It is cold at night in every month at this altitude.',
  stay: 'A night.',
  move: 'Five hours by road from Huancayo, or the Tren Macho when it is running.',
  eat: 'Simple highland food, the local trout and a great deal of soup.'
},

'ANC-huascaran': {
  intro: [
    'The Huascarán national park covers three hundred and forty thousand hectares of the Cordillera Blanca, which is the highest tropical mountain range in the world: around thirty summits over six thousand metres in a chain two hundred kilometres long, with Huascarán itself at six thousand seven hundred and sixty-eight metres the highest point in Peru.',
    'The park holds some six hundred glaciers and nearly three hundred lakes, and the glaciers are retreating fast. Measured ice loss over the past fifty years runs to more than a third of the total, and the lakes forming behind unstable moraines are a direct hazard to the valleys below. Huaraz was nearly destroyed by one in 1941.',
    'For visitors it is the best trekking in South America outside Patagonia: valleys of Polylepis woodland and puya raimondii, turquoise moraine lakes, and the Santa Cruz and Alpamayo routes among the finest multi-day walks anywhere. Almost all of it is above three thousand five hundred metres.'
  ],
  see: [
    { n: 'Huascarán',
      d: 'Six thousand seven hundred and sixty-eight metres, the highest in Peru, visible from the whole Callejón de Huaylas.' },
    { n: 'Laguna 69',
      d: 'A turquoise glacial lake at four thousand six hundred metres, reached in a hard day walk, and the park’s most popular objective.' },
    { n: 'The Santa Cruz trek',
      d: 'Four days over the Punta Unión pass at four thousand seven hundred and fifty metres, which is the classic route.' },
    { n: 'Puya raimondii',
      d: 'A bromeliad that grows for a century and then flowers once, up to ten metres tall, in stands near Pastoruri.' },
    { n: 'Alpamayo',
      d: 'Five thousand nine hundred and forty-seven metres, a near-perfect ice pyramid, once voted the most beautiful mountain in the world.' },
    { n: 'The glacial retreat',
      d: 'Measurable between visits, and marked at Pastoruri with a signed trail showing where the ice used to reach.' }
  ],
  when: 'May to September. The wet season closes most of the high routes.',
  stay: 'A week to use it properly, with acclimatisation built in.',
  move: 'Eight hours by bus from Lima to Huaraz, then local transport to the valleys.',
  eat: 'Huaraz for anything substantial. Carried food on the treks.'
},

'ANC-chavin-de-huantar': {
  intro: [
    'Chavín de Huántar, on the eastern side of the Cordillera Blanca, was the centre of the first widespread religious tradition in the Andes, occupied from around 1200 BC and at its height between about 900 and 500 BC, two thousand years before the Inca.',
    'The temple is a stone platform honeycombed with underground galleries, and at the junction of the oldest of them stands the Lanzón: a four and a half metre granite shaft carved with a fanged figure, still in its original position, which is one of the very few Andean cult objects never moved from the place it was made for.',
    'The architecture was built for effect. Water channels under the floor could be opened to produce a roar through the stone, the galleries are pitch dark and ventilated by shafts, and the iconography of fangs, serpents and transformed faces is now generally read alongside evidence of San Pedro cactus use in the ritual.'
  ],
  see: [
    { n: 'The Lanzón',
      d: 'A four and a half metre carved granite shaft in its original underground position, which is the heart of the site.' },
    { n: 'The galleries',
      d: 'Stone passages under the platform, dark, ventilated by shafts, designed to disorient whoever was brought through them.' },
    { n: 'The sunken plaza',
      d: 'Circular, below ground level, with carved slabs of jaguars and processing figures around the edge.' },
    { n: 'The tenon heads',
      d: 'Stone heads that projected from the outer walls, showing a face in progressive stages of transformation.' },
    { n: 'The national museum',
      d: 'In the village, holding the Raimondi Stele replica, the Tello Obelisk and most of the removed sculpture.' },
    { n: 'The acoustics',
      d: 'Water channels under the platform that could be opened to make the whole structure sound, which is explained on site.' }
  ],
  when: 'May to September. The road over the pass is better in the dry season.',
  stay: 'Three hours at the site.',
  move: 'Three hours from Huaraz over the Cahuish pass at four thousand five hundred metres.',
  eat: 'Simple places in Chavín village, two minutes from the gate.'
},

'ANC-huayhuash': {
  intro: [
    'The Cordillera Huayhuash is a compact range south of the Cordillera Blanca, about thirty kilometres long, with six summits over six thousand metres, and the circuit around it is widely held to be one of the two or three finest treks in the world.',
    'The full loop is around one hundred and thirty kilometres over eight to twelve days, crossing eight or more passes, several above four thousand eight hundred metres, with camps beside glacial lakes the whole way. There is no lodging, no road access in the middle and no quick exit.',
    'Siula Grande is here, the mountain Joe Simpson fell off in 1985 and crawled out from, which Touching the Void made famous. The range is managed by the communities around it, who collect fees at each village, and the trail is far quieter than anything in the Blanca.'
  ],
  see: [
    { n: 'The circuit',
      d: 'One hundred and thirty kilometres, eight to twelve days, eight passes, with camps beside glacial lakes throughout.' },
    { n: 'Siula Grande',
      d: 'Six thousand three hundred and forty-four metres, the mountain of Touching the Void, seen from the Siula camp.' },
    { n: 'Laguna Carhuacocha',
      d: 'The classic camp, with Yerupajá, Siula and Jirishanca reflected in it at dawn.' },
    { n: 'Punta Cuyoc',
      d: 'The highest pass on the circuit at around five thousand metres, which is the hardest day of the walk.' },
    { n: 'Viconga',
      d: 'Hot springs on the route at four thousand four hundred metres, which arrive at exactly the right point.' },
    { n: 'The mini-Huayhuash',
      d: 'A four to five day version using road access at both ends, which covers the best of the eastern side.' }
  ],
  when: 'May to September only. Outside that the passes are not reliably crossable.',
  stay: 'Eight to twelve days for the full loop, four to five for the short version.',
  move: 'Huaraz to Llamac or Matacancha by road, four to six hours. Most people go with an operator and pack animals.',
  eat: 'Everything carried or supplied by the operator. There is nothing on the route.'
},

'ANC-laguna-69': {
  intro: [
    'Laguna 69 sits at four thousand six hundred metres in the Llanganuco valley below Chacraraju, and the colour is close to unbelievable: a flat turquoise that comes from glacial rock flour suspended in meltwater, with the glacier feeding it directly off the wall above.',
    'The name is bureaucratic. A survey of the lakes in the Cordillera Blanca numbered them, and this one came out as sixty-nine, which stuck because nobody produced anything better. It has become the single most visited objective in the park.',
    'The walk is six kilometres each way with around six hundred metres of ascent, which sounds moderate and is not, because it starts at four thousand metres and finishes at four thousand six hundred. People who arrive in Huaraz and attempt it the next day usually suffer badly. Two or three days of acclimatisation first makes it an enjoyable day instead of a grim one.'
  ],
  see: [
    { n: 'The lake',
      d: 'Flat turquoise at four thousand six hundred metres, fed directly by the glacier on the wall above it.' },
    { n: 'Chacraraju',
      d: 'Six thousand one hundred and twelve metres, the ice wall at the head of the cirque, with avalanches audible from the shore.' },
    { n: 'The Llanganuco lakes',
      d: 'Chinancocha and Orconcocha, passed on the drive in, with Polylepis woodland around them.' },
    { n: 'The ascent',
      d: 'Six hundred metres over six kilometres, starting at four thousand. The last section is the hard part.' },
    { n: 'The waterfalls',
      d: 'Two on the way up, which is where most people stop to recover and where the valley view opens.' },
    { n: 'The altitude',
      d: 'Two or three days acclimatising in Huaraz first is the difference between a good day and a miserable one.' }
  ],
  when: 'May to September. Start early; cloud usually builds on the peaks after eleven.',
  stay: 'A full day from Huaraz, leaving around five in the morning.',
  move: 'Three hours each way to the trailhead. Day tours from Huaraz are the standard way.',
  eat: 'Carried. Yungay on the way back for a late lunch.'
},

'ANC-santa-cruz-trek': {
  intro: [
    'The Santa Cruz is the classic Cordillera Blanca trek: around fifty kilometres over four days from Cashapampa to Vaquería, or the reverse, crossing the Punta Unión pass at four thousand seven hundred and fifty metres with Taulliraju standing directly above it.',
    'It is popular because it earns it. The route runs up a deep valley past Laguna Ichiccocha and Jatuncocha, camps in meadows under six-thousand-metre walls, crosses one serious pass and comes down through the Huaripampa valley, and almost all of it is spectacular rather than merely pleasant.',
    'It can be walked independently with a tent, or with an operator and donkeys, which is how most people do it. Done west to east the ascent is spread over two and a half days, which is the gentler direction; east to west puts the pass on the second morning.'
  ],
  see: [
    { n: 'Punta Unión',
      d: 'Four thousand seven hundred and fifty metres, a notch in the ridge with Taulliraju above and both valleys below.' },
    { n: 'Taulliraju',
      d: 'Five thousand eight hundred and thirty metres of ice directly over the pass, which is the image of this walk.' },
    { n: 'Laguna Jatuncocha',
      d: 'In the Santa Cruz valley, pale turquoise, passed on the first full day.' },
    { n: 'Alpamayo base camp',
      d: 'A side trip from Llamacorral or Taullipampa to the foot of the ice pyramid, worth an extra day.' },
    { n: 'The Huaripampa valley',
      d: 'The eastern descent, through Polylepis woodland and Quechua hamlets, which is gentler and greener.' },
    { n: 'The direction',
      d: 'West to east spreads the climb over two and a half days, which most walkers find considerably easier.' }
  ],
  when: 'May to September. The passes are unreliable outside that.',
  stay: 'Four days, plus two or three acclimatising in Huaraz first.',
  move: 'Huaraz to Cashapampa by road, around three hours, and back from Vaquería via Yungay.',
  eat: 'Carried or supplied. There is nothing on the route after the first morning.'
},

'ANC-caral': {
  intro: [
    'Caral, in the Supe valley two hundred kilometres north of Lima, is around five thousand years old, which makes it the oldest urban centre in the Americas and a contemporary of the first Egyptian dynasties and of Sumer. Ruth Shady established the dating in the 1990s and it reset the chronology of the Andes.',
    'It has six large pyramids, sunken circular plazas, residential sectors and an amphitheatre, built with stone and with shicra, which are woven bags of rubble used as structural fill and which happen to be datable. There are no fortifications, no weapons and no evidence of warfare, which has made the site a recurring argument about how early complex societies formed.',
    'There is also no pottery, which for a city this size is remarkable. What there is instead is cotton, textiles, a quantity of fish from the coast, and thirty-two flutes made from condor and pelican bone found in one deposit.'
  ],
  see: [
    { n: 'Pirámide Mayor',
      d: 'The largest, around a hundred and fifty by a hundred and ten metres at the base and eighteen high, with a sunken plaza in front.' },
    { n: 'The amphitheatre',
      d: 'A circular sunken plaza with a building behind it, where the bone flutes were found.' },
    { n: 'The shicra',
      d: 'Woven bags of stone used as structural fill, exposed in section, which is what allowed the radiocarbon dating.' },
    { n: 'The absence of war',
      d: 'No walls, no weapons, no burned layers, which is the most argued-over fact about the site.' },
    { n: 'The site museum',
      d: 'In Supe, with the textiles, the flutes and the quipu fragment that pushes knotted cords back four thousand years.' },
    { n: 'The guided visit',
      d: 'Compulsory, about ninety minutes on marked paths, and the guides here are unusually good.' }
  ],
  when: 'Year round; this is desert. Mornings, before the valley heat.',
  stay: 'Three hours at the site.',
  move: 'Three to four hours from Lima by car. Tours run from Lima and Barranca.',
  eat: 'Nothing at the site. Barranca or Supe, which do good coastal food.'
},

'ANC-huaraz': {
  intro: [
    'Huaraz sits at three thousand and fifty-two metres at the head of the Callejón de Huaylas, with the Cordillera Blanca on one side and the Cordillera Negra on the other, and it is the base for essentially all walking and climbing in the Peruvian Andes north of Cusco.',
    'The 1970 Ancash earthquake destroyed it. Ninety-five per cent of the buildings came down and around ten thousand people died in the city, with Yungay down the valley buried entirely by a debris avalanche off Huascarán that killed some twenty thousand more. Huaraz was rebuilt in concrete, and it is not a handsome town.',
    'What it is instead is extremely useful: trekking agencies, gear hire, bakeries, a good market, climbing shops, and a ring of acclimatisation walks within an hour. People arrive, spend two or three days getting used to the altitude on Laguna Churup or Wilcacocha, then go into the mountains.'
  ],
  see: [
    { n: 'Laguna Churup',
      d: 'Four thousand four hundred and fifty metres, a hard half-day walk with a scramble, and the standard acclimatisation test.' },
    { n: 'Laguna Wilcacocha',
      d: 'On the Cordillera Negra side, an easy three-hour walk with the whole Blanca laid out opposite, best done first.' },
    { n: 'Museo Arqueológico de Ancash',
      d: 'With a garden of Recuay stone monoliths and a collection that covers Chavín through to the Inca.' },
    { n: 'Monterrey and Chancos',
      d: 'Thermal baths within half an hour, which is where legs go after a trek.' },
    { n: 'The market',
      d: 'Large and genuinely local, with highland produce and the Ancash cheeses.' },
    { n: 'The 1970 earthquake',
      d: 'Legible everywhere in the concrete, and commemorated at the Yungay memorial field down the valley.' }
  ],
  when: 'May to September for the mountains. The wet season is not the time to come.',
  stay: 'Two or three nights acclimatising before anything serious, then as long as the trekking takes.',
  move: 'Eight hours by bus from Lima, overnight or daytime.',
  eat: 'Trout, cuy, Ancash cheese and a surprising number of good cafés serving climbers.'
},

'ANC-laguna-paron': {
  intro: [
    'Laguna Parón is the largest lake in the Cordillera Blanca, four kilometres long at four thousand one hundred and eighty-five metres, held in a steep granite trench with the Pirámide de Garcilaso at the far end and Artesonraju, the mountain on the Paramount logo, above the southern wall.',
    'The lake is dammed and partly drained for safety. The moraine holding it was judged unstable in the 1980s, a tunnel was driven to lower the level by several metres, and the works are still visible at the outflow. That intervention is why the valley below is still there.',
    'The road up from Caraz is around thirty kilometres of switchbacks through a granite gorge, which is itself worth the journey. At the lake there is a short walk along the north shore and a steeper climb to the Mirador de Parón, which gets you above the water for the full length of the trench.'
  ],
  see: [
    { n: 'The lake',
      d: 'Four kilometres of deep turquoise in a granite trench at four thousand one hundred and eighty-five metres.' },
    { n: 'Artesonraju',
      d: 'Six thousand and twenty-five metres, the ice pyramid above the south wall, and the mountain in the Paramount logo.' },
    { n: 'The mirador',
      d: 'A steep hour up from the shore, which puts you above the lake with the whole cirque visible.' },
    { n: 'The shore walk',
      d: 'A flat path along the north side for a couple of kilometres, easy and almost always empty.' },
    { n: 'Kayaking',
      d: 'Boats for hire at the near end, which at this altitude is harder work than it looks.' },
    { n: 'The gorge road',
      d: 'Thirty kilometres of switchbacks from Caraz through granite walls, which is half the point of the trip.' }
  ],
  when: 'May to September. The road is poor in the wet season.',
  stay: 'Half a day from Caraz, a full day from Huaraz.',
  move: 'An hour and a half from Caraz by collective taxi or tour, two and a half from Huaraz.',
  eat: 'Carried. Caraz has good manjar blanco, which the town is known for.'
},

'ANC-pastoruri': {
  intro: [
    'Pastoruri is a glacier at around five thousand metres in the southern Cordillera Blanca that can be reached on a short walk from a car park, which makes it the only accessible glacier in the range for anyone not trekking. It is also the clearest illustration in Peru of what is happening to Andean ice.',
    'The park has turned that into the exhibit. The approach is signed as the Ruta del Cambio Climático, with markers showing where the ice front stood in past decades, and the walk from the last marker to the present front is the measure of the retreat: more than five hundred metres since the 1980s, and the glacier has split in two.',
    'It used to be a ski slope and a snowmobile destination. Both ended. The road up passes the puya raimondii stands, a bromeliad that grows for up to a century before flowering once and dying, with a spike up to ten metres tall, which is itself worth the drive.'
  ],
  see: [
    { n: 'The glacier',
      d: 'At around five thousand metres, reached in a twenty-minute walk from the car park, with a meltwater lake at the front.' },
    { n: 'The climate route',
      d: 'Markers showing where the ice front stood decade by decade, with the walk between them as the measurement.' },
    { n: 'Puya raimondii',
      d: 'Stands on the road up: a bromeliad that flowers once after a century, with a spike up to ten metres.' },
    { n: 'The ice cave',
      d: 'At the glacier front when conditions allow, which depends on the year and is not always open.' },
    { n: 'The altitude',
      d: 'Five thousand metres with no gradual approach, which is why a good proportion of visitors feel very unwell.' },
    { n: 'The horses',
      d: 'Available for the short walk from the car park, which for anyone struggling with the altitude is money well spent.' }
  ],
  when: 'May to September. Go after acclimatising in Huaraz, not on arrival.',
  stay: 'A full day from Huaraz.',
  move: 'Three hours each way by road. Day tours are the standard way.',
  eat: 'Carried, or the trout at the roadside stops on the way back.'
},

'ANC-chacas': {
  intro: [
    'Chacas is a village of a few thousand people on the eastern side of the Cordillera Blanca at three thousand three hundred and sixty metres, reached from Huaraz through the Punta Olímpica tunnel, which at four thousand seven hundred and thirty-six metres is among the highest road tunnels in the world.',
    'What makes it unusual is a woodcarving school. An Italian priest, Ugo De Censi, arrived in 1976 and set up the Operación Mato Grosso workshops, which train local young people in carving, cabinetmaking, stained glass and stonework, and the output furnishes churches across Peru and is sold from the workshop.',
    'The result is a remote Andean village with a square of carved wooden balconies, a church with hand-made glass and a joinery operation of real quality. It sees very few outside visitors, partly because the road over the pass is one of the more alarming in Peru.'
  ],
  see: [
    { n: 'The carving workshops',
      d: 'Where local apprentices are trained in wood, glass and stone, and where the work is sold.' },
    { n: 'The church',
      d: 'With carved altarpieces, pews and stained glass all made in the village workshops.' },
    { n: 'The square',
      d: 'Wooden balconies and carved doorways, all of it recent work in a traditional idiom.' },
    { n: 'Punta Olímpica',
      d: 'The tunnel on the road in at four thousand seven hundred and thirty-six metres, among the highest anywhere.' },
    { n: 'Laguna Cuchillacocha',
      d: 'A walk from the village into the eastern valleys, with almost nobody on the trail.' },
    { n: 'The cheese',
      d: 'Made locally in an Italian style brought by the mission, and sold in the village.' }
  ],
  when: 'May to September. The pass road is better dry.',
  stay: 'A night, or a long day from Huaraz.',
  move: 'Three to four hours from Huaraz over Punta Olímpica.',
  eat: 'Simple places on the square, with the local cheese and trout.'
},

'ANC-sechin': {
  intro: [
    'Cerro Sechín, near Casma on the coast, dates from around 1600 BC and is faced with roughly three hundred carved granite slabs showing a procession of armed warriors and, between them, severed heads, dismembered limbs, opened torsos and spilling viscera. It is the most explicitly violent monument in early Andean art.',
    'What it depicts is argued over: a specific battle, a mythic conflict, a human sacrifice rite, or a warning set up by whoever held the valley. The reading matters because the site is contemporary with Caral, two hundred kilometres south, which shows no sign of warfare at all.',
    'The carvings are in good condition and in position on the outer wall of a temple that was built in several phases, with earlier painted mud structures found underneath. A small museum beside the site covers the Sechín and Casma valley cultures.'
  ],
  see: [
    { n: 'The carved facade',
      d: 'Around three hundred granite slabs of warriors, severed heads and dismembered bodies, in position on the wall.' },
    { n: 'The warriors',
      d: 'Tall figures with clubs and headdresses, alternating with the piles of remains, which is the whole composition.' },
    { n: 'The earlier phases',
      d: 'Painted mud structures found beneath the stone facing, visible in the excavated sections.' },
    { n: 'The site museum',
      d: 'One building on the Sechín, Casma and Moxeke cultures of this valley, which supplies the context.' },
    { n: 'Sechín Alto',
      d: 'Nearby and far larger, one of the biggest constructions in the Americas for its date, mostly unexcavated.' },
    { n: 'The contrast with Caral',
      d: 'Contemporary, two hundred kilometres apart, one covered in violence and the other with no trace of it.' }
  ],
  when: 'Year round. Mornings; the valley is hot and there is no shade.',
  stay: 'An hour and a half.',
  move: 'Five to six hours from Lima to Casma, then fifteen minutes. Also reachable from Huaraz in three hours.',
  eat: 'Casma, which does good coastal food and is known for its mangoes.'
},

'TRU-chan-chan': {
  intro: [
    'Chan Chan was the capital of the Chimú empire and is the largest adobe city in the world: around twenty square kilometres, built from the eleventh century onwards, housing perhaps forty to sixty thousand people before the Inca took it in the 1470s.',
    'It is organised as nine or ten walled royal compounds, each apparently built for one ruler and sealed as his tomb when he died, with his successor building a new one. The walls run up to ten metres high and the interiors hold plazas, storerooms, wells and burial platforms, all in mud brick with friezes of fish, pelicans, nets and geometric patterns cut into the plaster.',
    'Only one compound, Tschudi or Nik An, is restored and open. The rest is eroding, and the threat is rain: El Niño years bring water that adobe cannot survive, and the shelters you see over the friezes are there because of it. UNESCO has listed it as in danger since 1986.'
  ],
  see: [
    { n: 'Nik An',
      d: 'The restored compound, with a ceremonial plaza, the audiencias, a walk-in well and the frieze corridors.' },
    { n: 'The friezes',
      d: 'Fish, pelicans, sea otters and net patterns cut into the mud plaster, with the fish all swimming in alternate directions.' },
    { n: 'The walls',
      d: 'Up to ten metres and several metres thick at the base, which is the scale that does not photograph.' },
    { n: 'The ceremonial plaza',
      d: 'Entered through a single doorway, with ramped platforms, built for assembly and for display of authority.' },
    { n: 'The site museum',
      d: 'On the main road, with models, Chimú ceramics and metalwork, and the explanation of the compound system.' },
    { n: 'Huaca Esmeralda and Arco Iris',
      d: 'Two smaller Chimú temples nearer Trujillo, included on the same ticket, both with good friezes.' }
  ],
  when: 'Year round. Mornings; there is no shade and the site is large.',
  stay: 'Two and a half hours with the museum.',
  move: 'Fifteen minutes from Trujillo by taxi or combi towards Huanchaco.',
  eat: 'Nothing on site. Huanchaco is five minutes further and does the best ceviche nearby.'
},

'TRU-huacas-del-sol-luna': {
  intro: [
    'The Huacas del Sol y de la Luna are two Moche pyramids outside Trujillo, built between about 100 and 800 AD, and they are the capital of a culture that produced the finest ceramics and metalwork in the pre-Columbian Americas.',
    'The Huaca de la Luna is the one to visit. It was built in six superimposed phases, each burying the last, which means that when excavators cut back they found the earlier facades intact with their polychrome murals still coloured: the Decapitator deity, rows of warriors, spiders, fishermen and prisoners, in red, white, black, yellow and blue.',
    'The Huaca del Sol opposite is larger, perhaps the largest adobe structure ever built in the Americas, and is closed: Spanish treasure hunters diverted the Moche river through it in the 1600s and took away a third of it. The new site museum between the two is one of the best in Peru.'
  ],
  see: [
    { n: 'The Huaca de la Luna murals',
      d: 'Polychrome friezes on six buried facades, excavated back in sequence, with original colour intact.' },
    { n: 'The Decapitator',
      d: 'The fanged deity holding a knife and a severed head, repeated at the top of the main facade.' },
    { n: 'The sacrifice plaza',
      d: 'Where the remains of around seventy men were found, killed in what the murals depict, during El Niño rains.' },
    { n: 'The site museum',
      d: 'Opened in 2010, with the ceramics, metalwork and a full reconstruction of the murals, and it is excellent.' },
    { n: 'The Huaca del Sol',
      d: 'Closed, but visible: the largest adobe structure in the Americas, with a third of it washed away deliberately in the 1600s.' },
    { n: 'The Peruvian hairless dogs',
      d: 'Kept at the site because the Moche bred them, and they appear in the ceramics.' }
  ],
  when: 'Year round. Mornings. Closed Mondays in some seasons; check.',
  stay: 'Two and a half hours with the museum.',
  move: 'Twenty-five minutes from Trujillo by taxi or the Campiña de Moche combi.',
  eat: 'Moche village nearby for a cheap and good lunch.'
},

'TRU-el-brujo': {
  intro: [
    'El Brujo is a complex of three huacas on a bluff above the sea sixty kilometres north of Trujillo, occupied more or less continuously for five thousand years, from pre-ceramic through Moche to the colonial period, and the layering is part of what makes it interesting.',
    'In 2006 a Moche tomb was opened at Huaca Cao Viejo containing the body of a woman buried around 400 AD with war clubs, spear throwers, gold nose ornaments and metal sceptres, with elaborate tattoos of serpents and spiders on her forearms. She was in her twenties and had given birth. The grave goods were those of a ruler, which forced a revision of assumptions about Moche authority.',
    'She is now displayed in a purpose-built museum on the site, which is excellent, and the huaca itself retains polychrome friezes of dancing prisoners and warriors. Given the quality of both, the place gets remarkably few visitors.'
  ],
  see: [
    { n: 'The Lady of Cao',
      d: 'A Moche woman buried around 400 AD with the goods of a ruler, tattooed, displayed with her textiles and regalia.' },
    { n: 'The museum',
      d: 'Purpose-built, well designed, covering the five thousand years of occupation and the tomb itself.' },
    { n: 'Huaca Cao Viejo',
      d: 'With polychrome friezes of prisoners led by a rope, dancing figures and warriors, on several levels.' },
    { n: 'The Decapitator frieze',
      d: 'High on the facade, the same deity as at Huaca de la Luna, in the same colours.' },
    { n: 'The setting',
      d: 'On a bluff over the Pacific with sugar cane behind, which is a better position than any comparable site.' },
    { n: 'The colonial church',
      d: 'Built on the oldest huaca in the 1530s and later abandoned, with the sequence of use still visible.' }
  ],
  when: 'Year round. Mornings; the bluff is windy and exposed.',
  stay: 'Two and a half hours.',
  move: 'An hour from Trujillo by taxi or tour, via Magdalena de Cao.',
  eat: 'Nothing on site. Chocope or back in Trujillo.'
},

'TRU-huanchaco': {
  intro: [
    'Huanchaco is a fishing village turned surf town five kilometres from Chan Chan, and its fishermen still go out on caballitos de totora: narrow reed craft that are paddled out and ridden back in on the waves, straddled rather than sat in, and which have been in use on this coast for around three thousand years.',
    'The reeds are grown in pits behind the beach that are filled from the water table, cut, dried and bound, and each craft lasts a couple of months before it waterlogs. They appear on Moche ceramics in exactly the form they are built in today, which makes this one of the longest continuous technologies anywhere.',
    'The break is a long left point, consistent and forgiving, and the town has filled with surf schools, hostels and ceviche places as a result. The water is cold year round because of the Humboldt, and the beach is grey and functional rather than pretty.'
  ],
  see: [
    { n: 'The caballitos',
      d: 'Reed craft going out at dawn and coming in on the waves, unchanged in form for three thousand years.' },
    { n: 'The totora pits',
      d: 'Behind the beach, where the reeds are grown in water-table pits and dried for building.' },
    { n: 'The pier',
      d: 'Long, wooden and well used, which is where the whole town goes to watch the sunset.' },
    { n: 'The surf',
      d: 'A long left point, consistent, forgiving, with schools and board hire along the front.' },
    { n: 'Santuario de Huanchaco',
      d: 'A church of 1540 on the hill above, among the oldest on the Peruvian coast, with a view of the bay.' },
    { n: 'The ceviche',
      d: 'Along the front, and this is one of the places in Peru where it is worth eating twice a day.' }
  ],
  when: 'Year round. December to April is warmest; the water is cold in every month.',
  stay: 'Two nights, as the base for Chan Chan and the huacas.',
  move: 'Twenty minutes from Trujillo by combi or taxi.',
  eat: 'Ceviche, shambar on Mondays and the local picarones. The front is lined with places.'
},

'TRU-chicama': {
  intro: [
    'Puerto Chicama, also called Malabrigo, has the longest left-hand wave in the world. On a good swell a ride can run for two kilometres and well over two minutes, linking four separate sections, and surfers have been coming here for that single fact since the 1960s.',
    'The geography does it: a long point angled to the south-west swell, a shallow sand and cobble bottom, and the Humboldt current, which means wetsuits all year and water that rarely gets above eighteen degrees. The wave is a peeling wall rather than a barrel and it is not difficult, only very long.',
    'The village is small and bleak, a few hostels and restaurants on a dusty bluff with a fishing pier, and there is nothing to do but surf. Boats run surfers back up the point so that they do not have to paddle, which on a wave this long is not a luxury.'
  ],
  see: [
    { n: 'The wave',
      d: 'The longest left in the world, up to two kilometres on a good swell, in four linking sections.' },
    { n: 'The sections',
      d: 'Malpaso, Keys, El Point and El Hombre, which on the biggest days join into one ride.' },
    { n: 'The boat service',
      d: 'Running surfers back up the point, which is the only sane way to surf a wave of this length repeatedly.' },
    { n: 'The season',
      d: 'April to October for the south-west swell, with the biggest days in the southern winter.' },
    { n: 'The water',
      d: 'Humboldt cold all year. A full suit in winter, a spring suit at best in summer.' },
    { n: 'The pier',
      d: 'Working, wooden and long, with the fishing fleet, which is the only other thing happening in the village.' }
  ],
  when: 'April to October for swell. The village is quiet to the point of empty outside that.',
  stay: 'Three nights if you surf. Nothing if you do not.',
  move: 'Two hours north of Trujillo by bus to Paiján, then a taxi.',
  eat: 'A handful of places in the village, mostly fish, mostly simple.'
},

'TRU-trujillo': {
  intro: [
    'Trujillo was founded in 1534 and is the third city of Peru, and its colonial centre is painted: ochre, blue, yellow and oxide red facades with white window grilles of wrought iron, worked into elaborate curves that are particular to this city.',
    'It sits in the middle of the greatest concentration of pre-Columbian sites in Peru. Chan Chan, the Moche huacas, El Brujo and Huanchaco are all within an hour, which means the city works as a base for a week of archaeology without moving hotels.',
    'It is also the home of the marinera, a courtship dance done with a handkerchief, with a national competition held here every January, and of the Peruvian hairless dog and the caballo de paso. The food is among the best on the coast, and the Monday shambar soup is a city institution.'
  ],
  see: [
    { n: 'Plaza de Armas',
      d: 'Large, with the cathedral, the Hotel Libertador and painted colonial facades on every side.' },
    { n: 'Casa Urquiaga and Casa de la Emancipación',
      d: 'Colonial houses open to visitors, with period furniture and courtyards, both free or nearly so.' },
    { n: 'The window grilles',
      d: 'Wrought iron worked into curves and spirals across the centre, a local craft and the city’s signature.' },
    { n: 'The marinera',
      d: 'The national competition in the last week of January, which fills the city.' },
    { n: 'Museo Casinelli',
      d: 'A private collection of Moche, Chimú and Nazca ceramics, famously kept under a petrol station.' },
    { n: 'Shambar',
      d: 'A wheat, bean and pork soup eaten only on Mondays, which the whole city observes.' }
  ],
  when: 'Year round; the coast here is mild and dry. January for the marinera.',
  stay: 'Three nights, using it as the base for the sites.',
  move: 'An hour by air from Lima, or nine hours by bus.',
  eat: 'Shambar on Mondays, cabrito, ceviche and the sea urchin in season. This is a serious food city.'
},

'TRU-pacasmayo': {
  intro: [
    'Pacasmayo is a small port on the north coast with a long wooden pier, a wind that blows reliably every afternoon and a left point break at El Faro, which together have made it the kitesurfing and windsurfing centre of northern Peru.',
    'The wind is a product of the coastal desert heating against the cold Humboldt water, and it arrives most afternoons between about noon and sunset at twenty to thirty knots, from roughly April to December. The bay is large, flat in its inner part and has a swell on the point, which suits both flat-water and wave riders.',
    'The town itself is a faded nineteenth-century port with a decaying customs house, a long pier built for the sugar trade and a handful of hotels on the beach. Pacatnamú, a large Chimú and Moche site, is twenty minutes away and almost never visited.'
  ],
  see: [
    { n: 'The afternoon wind',
      d: 'Twenty to thirty knots most days from April to December, which arrives around noon like clockwork.' },
    { n: 'El Faro',
      d: 'A long left point at the end of the bay, surfable and rideable on a kite, with a lighthouse above it.' },
    { n: 'The pier',
      d: 'Built in the nineteenth century for the sugar trade, long and wooden and now mostly for walking on.' },
    { n: 'Pacatnamú',
      d: 'A large Moche and Chimú site on the bluff twenty minutes north, with huacas and a cemetery, and no visitors.' },
    { n: 'The old town',
      d: 'Faded republican buildings and a customs house, which has a decayed charm nobody has tidied away.' },
    { n: 'The schools',
      d: 'Kite and windsurf operations on the beach with gear hire and lessons, which is why most people come.' }
  ],
  when: 'April to December for the wind. The surf is best in the southern winter.',
  stay: 'Three nights if you ride.',
  move: 'Two hours north of Trujillo by bus, or an hour and a half from Chiclayo.',
  eat: 'Fish on the beachfront, and the rice dishes this stretch of coast does well.'
},

'TRU-otuzco': {
  intro: [
    'Otuzco sits at two thousand six hundred and forty-one metres in the hills above Trujillo and is the religious centre of northern Peru, on account of the Virgen de la Puerta, an image kept in a niche above the door of the sanctuary and venerated across the north.',
    'The story is that the image was placed above the gate in 1664 when the town was threatened by pirates, and the threat passed. The December festival around it draws tens of thousands of pilgrims, many walking the seventy-five kilometres up from Trujillo, with processions, bands and the image brought down from its niche.',
    'The town outside that week is quiet: a cobbled square, a sanctuary, cold mornings and a view down the valley. It is also a dairy district and makes the manjar blanco and cheeses that get sold on the Trujillo road.'
  ],
  see: [
    { n: 'The sanctuary',
      d: 'With the Virgen de la Puerta in her niche above the door, crowned by papal decree in 1943.' },
    { n: 'The December festival',
      d: 'The thirteenth to the fifteenth, with tens of thousands of pilgrims, many walking up from Trujillo.' },
    { n: 'The pilgrimage road',
      d: 'Seventy-five kilometres from Trujillo, walked by thousands over two days in December.' },
    { n: 'The square',
      d: 'Cobbled, small and cold in the mornings, with the sanctuary on one side.' },
    { n: 'The dairy',
      d: 'Manjar blanco, cheese and butter made in the district and sold along the road down.' },
    { n: 'The drive up',
      d: 'Two hours of switchbacks out of the coastal desert into green hills, which is a sharp transition.' }
  ],
  when: 'Year round, cold at night. Mid-December for the festival, which needs booking far ahead.',
  stay: 'A day trip from Trujillo, or a night in festival week.',
  move: 'Two hours from Trujillo by combi or car.',
  eat: 'Highland food, cheese and the local soups, which are good and cheap.'
},

'LAM-tumbas-reales': {
  intro: [
    'The Museo Tumbas Reales de Sipán in Lambayeque was built to hold a single tomb, and it is arguably the best museum in Peru. The building is a red truncated pyramid with no windows, entered from the top and descended through, which reverses the order of the excavation so that the visitor goes down as the archaeologists went down.',
    'The tomb is that of the Lord of Sipán, a Moche ruler buried around 250 AD with more gold, silver and copper than any other intact burial found in the Americas: ear spools of turquoise mosaic, a gold mask, crescent headdresses, peanut-shaped beads in gold and silver, and the bodies of a warrior, two women, a child, a dog and two llamas placed around him.',
    'Walter Alva excavated it in 1987 after local looters had broken into a neighbouring chamber, and the recovery of the rest of the complex from them was a confrontation in which a man was killed. The museum tells that part of the story too.'
  ],
  see: [
    { n: 'The Lord of Sipán',
      d: 'The burial reassembled with all its regalia in position, which is what the whole building exists for.' },
    { n: 'The gold',
      d: 'Masks, headdresses, ear spools in turquoise mosaic and the paired gold and silver bead sets.' },
    { n: 'The descent',
      d: 'Entered at the top and walked downwards through three floors, in the order the tomb was excavated.' },
    { n: 'The Old Lord of Sipán',
      d: 'An earlier burial from the same platform, around 100 AD, with a gold crab-man figure among the goods.' },
    { n: 'The attendants',
      d: 'A warrior with amputated feet, two women, a child, a dog and two llamas, all placed deliberately.' },
    { n: 'The looting story',
      d: 'How the tomb was found, what was lost before 1987, and how the rest was recovered, told plainly.' }
  ],
  when: 'Year round. Closed Mondays. Photography is not permitted inside.',
  stay: 'Two and a half hours.',
  move: 'Fifteen minutes from Chiclayo by combi or taxi to Lambayeque.',
  eat: 'Lambayeque is known for its king kong, a layered manjar blanco biscuit, sold on every corner.'
},

'LAM-sipan': {
  intro: [
    'Huaca Rajada at Sipán is the adobe platform where the Lord of Sipán was buried, thirty-five kilometres from Chiclayo, and it is where the archaeology actually happened. The gold is in Lambayeque; what is here is the hole it came out of, and the explanation of how fourteen tombs were taken out of one platform.',
    'The site was being looted in February 1987 when police intervened; a looter named Ernil Bernal was killed in a shoot-out some months later, and Walter Alva, who had been called in from the Brüning museum, went on to excavate the intact chambers that the looters had not reached.',
    'There is a good site museum now, the tombs are reconstructed in place with replicas in position, and the platform can be walked over. It is quiet, it is the correct place to understand the find, and it is skipped by a lot of visitors who go only to Lambayeque.'
  ],
  see: [
    { n: 'The tombs in situ',
      d: 'Reconstructed in place with replica goods, so the arrangement of each burial is legible where it was found.' },
    { n: 'The site museum',
      d: 'Covering the excavation, the looting and the Moche social structure the fourteen tombs revealed.' },
    { n: 'The platform',
      d: 'Adobe, eroded, with the looters’ tunnels still visible in the side, which is part of the story.' },
    { n: 'Tomb 1',
      d: 'The Lord of Sipán’s chamber, which is the one the museum in Lambayeque was built around.' },
    { n: 'The priest’s tomb',
      d: 'With a cup, a silver crown and the regalia of the figure who appears in the sacrifice scenes on Moche pots.' },
    { n: 'The village',
      d: 'Small and poor, immediately beside the site, which is relevant context for why looting happened here.' }
  ],
  when: 'Year round. Mornings; it is hot and shadeless by midday.',
  stay: 'An hour and a half.',
  move: 'Forty-five minutes from Chiclayo by combi or taxi.',
  eat: 'Nothing on site. Chiclayo, or the restaurants at Monsefú on the way back.'
},

'LAM-tucume': {
  intro: [
    'Túcume is a field of twenty-six adobe pyramids spread over two hundred and twenty hectares around a rock hill called Cerro Purgatorio, thirty-three kilometres north of Chiclayo. It was built by the Sicán from around 1100 AD, taken over by the Chimú and then by the Inca, and it is among the largest pyramid complexes in the world.',
    'Thor Heyerdahl worked here from 1988 until his death and the site museum carries his imprint, including the Pacific-crossing argument he was pursuing: reed boat iconography found on the walls, which he read as evidence of long-distance sea travel. The current reading is more cautious.',
    'The pyramids have eroded into ridges and are best appreciated from the viewpoint on the hill, which takes twenty minutes to climb and gives you the whole field. Huaca Las Balsas, excavated under cover, has the reed-boat friezes in good condition.'
  ],
  see: [
    { n: 'The viewpoint on Cerro Purgatorio',
      d: 'Twenty minutes up, with all twenty-six pyramids laid out below, which is the only way the scale reads.' },
    { n: 'Huaca Las Balsas',
      d: 'Under cover, with friezes of reed boats, birds and waves in good condition.' },
    { n: 'The site museum',
      d: 'Built in local materials, covering the Sicán, the Chimú and Inca phases, and Heyerdahl’s work here.' },
    { n: 'Huaca Larga',
      d: 'Seven hundred metres long, one of the largest adobe structures anywhere, with an Inca building on top of it.' },
    { n: 'The curandero tradition',
      d: 'The hill is still used by northern healers, and the museum covers the practice without sensationalising it.' },
    { n: 'The algarrobo forest',
      d: 'Dry carob woodland across the site, which is what the whole coast looked like before clearance.' }
  ],
  when: 'Year round. Early morning for the hill climb.',
  stay: 'Two hours.',
  move: 'An hour from Chiclayo by combi via Lambayeque.',
  eat: 'Túcume village does good northern food. Chiclayo for more choice.'
},

'LAM-chaparri': {
  intro: [
    'Chaparrí is a thirty-four thousand hectare private reserve in the dry forest east of Chiclayo, owned by the community of Santa Catalina de Chongoyape and set up in 2000 with the photographer Heinz Plenge. It was the first community-owned private conservation area in Peru.',
    'The habitat is Tumbesian dry forest, which is one of the most threatened forest types on earth, and the reserve holds the species that go with it: white-winged guan, which was thought extinct until 1977, Andean condor, and a population of spectacled bears, several of them rehabilitated from captivity and kept in a large enclosure with others living wild.',
    'There is a lodge built in adobe and stone, a visitor centre and a network of trails. Birders come for the Tumbesian endemics, which number several dozen here, and the reserve is also notable as a working example of a community making more from conservation than from grazing.'
  ],
  see: [
    { n: 'The spectacled bears',
      d: 'South America’s only bear, with rehabilitated animals in a large enclosure and wild ones in the hills.' },
    { n: 'The white-winged guan',
      d: 'A bird thought extinct until 1977, bred here and released, and now reliably seen on the trails.' },
    { n: 'The dry forest',
      d: 'Tumbesian habitat of algarrobo and ceibo, one of the most threatened forest types in the world.' },
    { n: 'The birding',
      d: 'Several dozen Tumbesian endemics, which is why this reserve is on serious birders’ itineraries.' },
    { n: 'The lodge',
      d: 'Built in adobe and stone with no mains power, run by the community, which is the way to see dawn here.' },
    { n: 'The community model',
      d: 'Owned and run by Santa Catalina de Chongoyape, the first of its kind in Peru, and worth asking about.' }
  ],
  when: 'Year round. January to April is greenest after the rains; the dry months concentrate wildlife at water.',
  stay: 'A night at the lodge, or a long day from Chiclayo.',
  move: 'An hour and a half from Chiclayo via Chongoyape, with the last stretch on a dirt road.',
  eat: 'At the lodge, which cooks with what the community grows.'
},

'LAM-sican-museum': {
  intro: [
    'The Museo Nacional Sicán at Ferreñafe covers the culture that filled the gap between the Moche and the Chimú on the north coast, from around 750 to 1375 AD, and which is also called Lambayeque. It is built as a truncated pyramid in the local idiom and is a serious, well-made museum that very few people visit.',
    'The Sicán were metalworkers above all, producing arsenical copper on an industrial scale, gold alloy masks with the characteristic winged eyes, and the tumi knives that have become the standard Peruvian tourist motif. The museum has the originals.',
    'The centrepiece is the reconstruction of two tombs from Huaca Loro at Batán Grande, including a lord buried upside down in a seated position at the bottom of an eleven-metre shaft with a gold mask, a quantity of arsenical copper and the bodies of several women around him.'
  ],
  see: [
    { n: 'The Huaca Loro tomb',
      d: 'Reconstructed full size: an eleven-metre shaft with the lord inverted and seated, surrounded by his goods.' },
    { n: 'The gold mask',
      d: 'With the winged eyes that are the Sicán signature, and traces of the red cinnabar paint it carried.' },
    { n: 'The tumis',
      d: 'The ceremonial knives, whose silhouette has become the standard emblem of Peru, in their original form.' },
    { n: 'The metallurgy',
      d: 'Arsenical copper production explained with the furnaces and tools, which was industrial in scale.' },
    { n: 'The naylamp iconography',
      d: 'The winged-eye deity across the ceramics and metalwork, tied to the founding legend of the Lambayeque dynasty.' },
    { n: 'Pómac forest',
      d: 'The Batán Grande pyramid field in dry forest nearby, where the tombs came from, and almost unvisited.' }
  ],
  when: 'Year round. Closed Mondays.',
  stay: 'An hour and a half.',
  move: 'Twenty-five minutes from Chiclayo to Ferreñafe by combi or taxi.',
  eat: 'Ferreñafe is known for its arroz con pato, which is worth staying for.'
},

'LAM-chiclayo-market': {
  intro: [
    'The Mercado Modelo in Chiclayo is a large, loud, working market, and the reason to come is the section at the back called the Mercado de Brujos: the witch doctors’ market, where the materials of northern Peruvian curanderismo are sold openly.',
    'Northern healing is a genuine living tradition with a continuous line back to pre-Columbian practice, centred on the San Pedro cactus, the mesa ritual and the lakes at Las Huaringas. The stalls sell San Pedro by the slice, dried animals, snake skins, whale bone, perfumes, amulets, seeds, herbs by the sack and printed prayers.',
    'The rest of the market is food, and it is one of the best on the coast: the northern chillies, limes, goat, duck, dried fish, loche squash, and the king kong biscuits that Lambayeque makes. It gets busy, and it is worth going with hands free and a watch on pockets.'
  ],
  see: [
    { n: 'The Mercado de Brujos',
      d: 'San Pedro cactus, dried animals, amulets, perfumes and herbs, sold openly for curandero practice.' },
    { n: 'The chillies',
      d: 'Ají panca, ají limo, rocoto and the rest, in sacks, which is the foundation of northern cooking.' },
    { n: 'The loche',
      d: 'A squash grown only in this valley, essential to Lambayeque food, and sold nowhere else.' },
    { n: 'The dried fish',
      d: 'Guitarfish, shark and others, salted and hung, which the inland valleys have eaten for centuries.' },
    { n: 'King kong',
      d: 'Layered biscuit with manjar blanco and pineapple, the Lambayeque sweet, sold in slabs.' },
    { n: 'The food stalls',
      d: 'Upstairs and at the edges, doing arroz con pato, cabrito and ceviche at market prices.' }
  ],
  when: 'Year round. Mornings, which is when it is fullest and freshest.',
  stay: 'An hour and a half.',
  move: 'In central Chiclayo, walkable from the main square.',
  eat: 'In the market itself, which is cheaper and better than most of the restaurants outside it.'
},

'LAM-pimentel': {
  intro: [
    'Pimentel is the beach of Chiclayo, fifteen minutes from the city, with a pier that runs six hundred metres out to sea and a fleet of caballitos de totora, the reed craft the fishermen still use on this coast as they do at Huanchaco.',
    'The pier was built in 1911 to load sugar from the Pomalca and Tumán estates onto ships, with a railway running along it, and it is now a walkway with a hole in the middle where a section collapsed. It is the main thing to do, along with the surf break beside it.',
    'The town fills on weekends and in January and February with Chiclayanos, and is quiet the rest of the time. The Humboldt keeps the water cold, the beach is grey, and the appeal is ceviche on the front rather than anything resembling a resort.'
  ],
  see: [
    { n: 'The pier',
      d: 'Six hundred metres of 1911 ironwork built for the sugar trade, walkable to the collapsed section.' },
    { n: 'The caballitos',
      d: 'Reed craft drawn up on the sand and taken out at dawn, the same technology as at Huanchaco.' },
    { n: 'The surf',
      d: 'A beach break beside the pier, consistent and easy, with board hire on the front.' },
    { n: 'Santa Rosa',
      d: 'The working fishing village next door, where the boats land and the fish is sold off the beach.' },
    { n: 'Puerto Eten',
      d: 'Further along: a decayed railway port with a ruined station, which has a particular melancholy to it.' },
    { n: 'The seafront',
      d: 'A line of restaurants and a promenade, full on weekends and almost empty on weekday mornings.' }
  ],
  when: 'December to April is warmest. Weekdays if you want the beach to yourself.',
  stay: 'Half a day from Chiclayo.',
  move: 'Fifteen minutes from Chiclayo by combi or taxi.',
  eat: 'Ceviche and chinguirito, which is made with dried guitarfish and is particular to this coast.'
},

'CAJ-kuelap': {
  intro: [
    'Kuélap stands at three thousand metres on a limestone ridge above the Utcubamba valley, a Chachapoya fortress of around six hundred metres in length enclosed by walls up to nineteen metres high, holding more than four hundred circular stone buildings. It was built from around 600 AD and occupied until shortly after the Spanish arrived.',
    'The walls are the feature. They are dry-stone, immense, and pierced by only three entrances, each a passage that narrows as it rises so that it admits one person at a time. Whether the site was defensive or ceremonial is argued; the entrances suggest the first and the quantity of ritual deposits the second.',
    'The Chachapoya, the cloud people, held the eastern Andes where the mountains drop into the Amazon, resisted the Inca into the 1470s and then allied with Pizarro against them. Kuélap has been called the Machu Picchu of the north, which undersells how different and how empty it is.'
  ],
  see: [
    { n: 'The walls',
      d: 'Up to nineteen metres, dry-stone, six hundred metres long, which is the largest stone structure in the Americas by volume.' },
    { n: 'The entrances',
      d: 'Three narrow rising passages that funnel to single-file width, which is the detail everyone remembers.' },
    { n: 'The round houses',
      d: 'More than four hundred, with friezes of zigzags and rhomboid eyes cut into the stonework.' },
    { n: 'El Tintero',
      d: 'An inverted cone structure at the southern end, read as ceremonial, with a shaft inside it.' },
    { n: 'The cloud forest',
      d: 'Bromeliads and orchids growing out of the walls, which is what gives the site its particular look.' },
    { n: 'The approach',
      d: 'A twenty-minute walk up from the drop-off, with the valley a thousand metres below.' }
  ],
  when: 'May to September. Cloud and rain make the walk unpleasant in the wet months.',
  stay: 'Three hours at the site, a full day from Chachapoyas.',
  move: 'Two and a half hours from Chachapoyas by road. The cable car has been out of service; check before relying on it.',
  eat: 'Nothing at the site. Nuevo Tingo or Chachapoyas.'
},

'CAJ-gocta': {
  intro: [
    'The Gocta falls drop seven hundred and seventy-one metres in two tiers into a cloud-forest valley near Chachapoyas, which places them among the tallest waterfalls in the world depending on which measurement convention is applied.',
    'They were not reported outside the region until 2005, when a German expedition led by Stefan Ziemendorff publicised them, and the subsequent claim that they were undiscovered caused some irritation locally, since the villages of Cocachimba and San Pablo had always known they were there. Local explanation for the silence involves a mermaid and a curse.',
    'The walk in is about five and a half kilometres each way from Cocachimba through coffee plantations and forest, with a good deal of mud, and it finishes at the plunge pool of the lower tier, where the spray is heavy enough to soak you before you reach it.'
  ],
  see: [
    { n: 'The lower tier',
      d: 'Reached at the end of the walk, with a plunge pool and enough spray to wet you thoroughly.' },
    { n: 'The two-tier view',
      d: 'From Cocachimba village and from the trail, which is the only place you see the full seven hundred and seventy-one metres.' },
    { n: 'The walk',
      d: 'Five and a half kilometres each way through coffee and cloud forest, muddy in any month.' },
    { n: 'The San Pablo route',
      d: 'The other approach, to the upper tier, shorter and much less used.' },
    { n: 'The birds',
      d: 'Cloud forest species on the trail, including the Andean cock-of-the-rock if you are early and quiet.' },
    { n: 'The horses',
      d: 'Available at Cocachimba for most of the route, which many walkers take on the way back up.' }
  ],
  when: 'Year round. The falls are fullest from January to April, and the trail is driest from June to September.',
  stay: 'A full day from Chachapoyas, or a night at Cocachimba.',
  move: 'An hour from Chachapoyas to Cocachimba, then on foot or horseback.',
  eat: 'Simple places in Cocachimba, and the local coffee, which is excellent.'
},

'CAJ-karajia': {
  intro: [
    'The sarcophagi at Karajía stand on a ledge on a cliff face above a gorge near Luya, six of them in a row, each about two and a half metres tall, made of clay, sticks and straw over a wooden frame with a human mummy sealed inside.',
    'They have modelled faces with jutting jaws, painted detail, and in some cases human skulls placed on top of the heads. They date to around the fifteenth century, they are Chachapoya, and they have survived because the ledge is inaccessible without ropes, which also kept the looters out.',
    'Getting there is a twenty-minute walk steeply down from the village of Cruzpata, and the sarcophagi are seen from below across the gorge at a distance of a few dozen metres. An earthquake in 1928 took out two of the original eight.'
  ],
  see: [
    { n: 'The six figures',
      d: 'Two and a half metres each, clay over a frame, standing on a cliff ledge in a row with modelled faces.' },
    { n: 'The skulls',
      d: 'Placed on top of several of the heads, probably trophies, visible with binoculars or a long lens.' },
    { n: 'The jaws',
      d: 'Jutting and oversized, which is the Chachapoya convention and makes the figures look like they are shouting.' },
    { n: 'The ledge',
      d: 'Unreachable without rope, which is why the burials were never robbed.' },
    { n: 'The walk down',
      d: 'Twenty minutes steeply from Cruzpata, with the climb back out being the harder half.' },
    { n: 'Quiocta cave',
      d: 'Usually combined on the same trip: a limestone cave with formations and human remains, muddy and dark.' }
  ],
  when: 'May to September. The path down is slippery in the wet months.',
  stay: 'An hour and a half at the site.',
  move: 'An hour and a half from Chachapoyas via Luya to Cruzpata, then on foot.',
  eat: 'Nothing at the site. Luya or Chachapoyas.'
},

'CAJ-cajamarca-city': {
  intro: [
    'Cajamarca sits at two thousand seven hundred and fifty metres and is where the Spanish conquest of Peru was decided. On 16 November 1532 Pizarro, with a hundred and sixty-eight men, ambushed Atahualpa in the main square, killed several thousand of his retinue and took him prisoner.',
    'The Cuarto del Rescate survives from that: a stone room where, by the account, Atahualpa offered to fill the space once with gold and twice with silver for his release. The ransom was paid, and he was executed in July 1533 regardless. It is the only Inca building left standing in the city.',
    'The rest is a handsome colonial town built from the local stone, with carved baroque church facades, a square, and the Baños del Inca hot springs six kilometres away where Atahualpa was camped when Pizarro arrived. Its carnival in February is one of the biggest in Peru.'
  ],
  see: [
    { n: 'El Cuarto del Rescate',
      d: 'The ransom room, the only Inca structure left in the city, with a red line said to mark the agreed height.' },
    { n: 'The cathedral and San Francisco',
      d: 'Both with elaborately carved volcanic stone facades, and neither with a finished bell tower.' },
    { n: 'Cerro Santa Apolonia',
      d: 'Stairs up from the square to a viewpoint with a carved stone seat called the Inca’s throne.' },
    { n: 'Baños del Inca',
      d: 'Thermal springs six kilometres out, where Atahualpa was camped in 1532 and where the town still bathes.' },
    { n: 'Carnaval',
      d: 'February, the largest in Peru by some accounts, extremely wet and not optional if you are in town.' },
    { n: 'Belén complex',
      d: 'A colonial hospital and church with a carved interior, now a museum, which is the best building in the city.' }
  ],
  when: 'May to September for weather. February for carnival, which books out.',
  stay: 'Two nights.',
  move: 'An hour and a quarter by air from Lima, or around fifteen hours by bus.',
  eat: 'Cajamarca is a dairy district: cheeses, manjar blanco and the humitas. Also cuy and chicharrón.'
},

'CAJ-chachapoyas': {
  intro: [
    'Chachapoyas is a town of about thirty thousand at two thousand three hundred and thirty-five metres, founded in 1538, and it is the base for everything in the Amazonas department: Kuélap, Gocta, Karajía, Revash, Leymebamba and a considerable amount that has not been properly excavated.',
    'The region held the Chachapoya, who built in stone on ridges above the cloud forest, buried their dead in cliff tombs and sarcophagi, and resisted the Inca until the 1470s. The density of sites is high and the proportion of them that have been studied is low.',
    'The town itself is pleasant rather than remarkable: a white-walled square, wooden balconies, a cathedral, cheap hotels and a growing number of agencies. It is a long way from anywhere, which is why the whole region still receives a fraction of the visitors that Cusco does.'
  ],
  see: [
    { n: 'The Plaza de Armas',
      d: 'White colonial buildings with wooden balconies round a square with a fountain, which is the centre of town life.' },
    { n: 'Museo Gilberto Tenorio',
      d: 'A small regional collection covering the Chachapoya, which is a useful hour before going to the sites.' },
    { n: 'Mirador Huanca Urco',
      d: 'Above the town, with the Utcubamba valley and the surrounding ridges laid out.' },
    { n: 'The agencies',
      d: 'Along the square, running the Kuélap, Gocta, Karajía and Revash trips, which is how most people get around.' },
    { n: 'Huancas',
      d: 'Twenty minutes out, a pottery village on a canyon rim with a viewpoint straight down into the Sonche gorge.' },
    { n: 'The Sunday market',
      d: 'Which brings in the valley and is the best place to see what the region grows.' }
  ],
  when: 'May to September. The roads and trails are much better in the dry season.',
  stay: 'Four nights to cover the region properly.',
  move: 'An hour by air from Lima to Jaén then four hours by road, or around twenty hours by bus.',
  eat: 'Juanes, cecina, purtumute and the local cheeses. The coffee from this region is some of the best in Peru.'
},

'CAJ-cumbemayo': {
  intro: [
    'Cumbemayo is a pre-Inca aqueduct at three thousand five hundred metres above Cajamarca, cut nine kilometres through volcanic rock around 1000 BC, with right-angled turns carved into the channel apparently to slow the water and reduce erosion of the stone.',
    'It is contemporary with Chavín and shares its iconography: petroglyphs along the channel, a carved sanctuary in a rock outcrop shaped roughly like a human head, and a chamber inside it with more carving. The engineering is the striking part, since the gradient is controlled over nine kilometres with hand tools.',
    'Around it stands a forest of eroded volcanic pillars, locally called the frailones or friars, which is where most visitors spend their time. It is at altitude, exposed, and reached by a twenty-kilometre road out of Cajamarca that takes well over an hour.'
  ],
  see: [
    { n: 'The aqueduct',
      d: 'Nine kilometres cut into rock around 1000 BC, with deliberate right-angled turns to slow the flow.' },
    { n: 'The frailones',
      d: 'Eroded volcanic pillars in a field across the site, which is what most photographs show.' },
    { n: 'The sanctuary',
      d: 'A rock outcrop carved into a rough head, with a chamber inside holding further petroglyphs.' },
    { n: 'The petroglyphs',
      d: 'Along the channel, in the Chavín idiom, which is what dates the site and ties it to the wider tradition.' },
    { n: 'The altitude',
      d: 'Three thousand five hundred metres, with walking involved, which catches out visitors who arrived yesterday.' },
    { n: 'The weather',
      d: 'Exposed and often cold and windy even in the dry season. Take more than you think you need.' }
  ],
  when: 'May to September. The track in is poor after rain.',
  stay: 'Three hours at the site.',
  move: 'An hour and a quarter from Cajamarca by taxi or tour, twenty kilometres on a rough road.',
  eat: 'Nothing on site. Cajamarca.'
},

'CAJ-leymebamba': {
  intro: [
    'Leymebamba is a small town in the upper Utcubamba valley, three hours south of Chachapoyas, and the Museo Leymebamba on its edge holds around two hundred Chachapoya mummies recovered from cliff tombs at the Laguna de los Cóndores in 1997.',
    'The tombs were found by farmers in 1996 at a lake six hours’ walk away, and the recovery was an emergency: the chullpas had been broken into and the contents were being damaged. The community then built and now co-owns the museum that holds them, which is unusual and works well.',
    'The mummies are in a climate-controlled room visible through glass, seated and wrapped, many with their faces exposed and their hands over their mouths. With them came quipus, textiles, ceramics and wooden objects, which together make this the richest Chachapoya collection anywhere.'
  ],
  see: [
    { n: 'The mummy room',
      d: 'Around two hundred seated Chachapoya burials behind glass in a climate-controlled chamber.' },
    { n: 'The quipus',
      d: 'Knotted-cord records recovered with the burials, which are among the best preserved anywhere.' },
    { n: 'The textiles',
      d: 'Painted and woven cloth from the tombs, with the dyes still legible after six hundred years.' },
    { n: 'The community ownership',
      d: 'The museum was built and is co-run by Leymebamba itself, which is worth understanding while you are in it.' },
    { n: 'Laguna de los Cóndores',
      d: 'Where the burials came from: a nine to twelve hour ride or walk each way, which very few people do.' },
    { n: 'The town',
      d: 'Small, cobbled, cold at night and set among cloud forest, with the best coffee in the valley.' }
  ],
  when: 'May to September. Closed Mondays.',
  stay: 'Two hours at the museum, a night in the town if you continue south.',
  move: 'Three hours from Chachapoyas by combi up the Utcubamba valley.',
  eat: 'Simple places in the town, with cecina, local cheese and the coffee.'
},

'CAJ-revash': {
  intro: [
    'The Revash tombs are built into a cliff ledge above the Utcubamba valley near Santo Tomás: small houses of stone and mud plaster, painted red and cream, with gabled roofs, false doors and windows, set in a recess in the rock about two hundred metres above the valley floor.',
    'They are Chachapoya mausolea from around the fourteenth century, holding collective burials, and the painting on the rock around them includes figures, animals and handprints. They look like a row of miniature dwellings, which is how they are usually described, and the effect at a distance is peculiar.',
    'They are reached by a walk of about forty-five minutes up from San Bartolo, and they are seen from a ledge across the gully rather than entered. Numbers here are low enough that you may have the viewpoint to yourself for an hour.'
  ],
  see: [
    { n: 'The mausolea',
      d: 'A row of small gabled buildings in a cliff recess, painted red and cream, with false doors and windows.' },
    { n: 'The rock paintings',
      d: 'Figures, animals and handprints on the cliff around the tombs, in red pigment.' },
    { n: 'The viewpoint',
      d: 'Across the gully, which is as close as visitors go, with the valley two hundred metres below.' },
    { n: 'The walk',
      d: 'Forty-five minutes up from San Bartolo on a reasonable path, which is the only access.' },
    { n: 'The valley',
      d: 'The Utcubamba, terraced and farmed, laid out below the whole way up.' },
    { n: 'The emptiness',
      d: 'Very low visitor numbers even in high season, which is the main difference from the Cusco sites.' }
  ],
  when: 'May to September. The path is slippery in the wet months.',
  stay: 'Three hours including the walk.',
  move: 'An hour and a half from Chachapoyas to San Bartolo, then on foot. Often combined with Leymebamba.',
  eat: 'Nothing on the walk. Yerbabuena or Leymebamba.'
},

'CAJ-banos-del-inca': {
  intro: [
    'The Baños del Inca are thermal springs six kilometres from Cajamarca where the water comes out of the ground at around seventy-eight degrees, and they are where Atahualpa was camped with his army in November 1532 when Pizarro arrived in the valley.',
    'He was bathing here when the Spanish envoys came to invite him to Cajamarca. He went the next day, and was taken prisoner in the square. The stone pool that is traditionally identified as his is preserved on the site, separate from the modern baths.',
    'The complex now is a large municipal spa: private tiled cubicles filled with hot mineral water at whatever temperature you ask for, plus public pools, a sauna and a hotel. Cajamarquinos use it constantly, and after a day at Cumbemayo at three thousand five hundred metres so should anyone else.'
  ],
  see: [
    { n: 'The private cubicles',
      d: 'Tiled rooms with deep stone tubs filled to order from the spring, which is how locals use the place.' },
    { n: 'El Tragadero',
      d: 'The main vent where the water comes out at around seventy-eight degrees, visibly steaming.' },
    { n: 'Atahualpa’s pool',
      d: 'A stone basin identified as the one he was using in November 1532, preserved on site.' },
    { n: 'The public pools',
      d: 'Large and busy at weekends, which is a sociable rather than a restful experience.' },
    { n: 'The gardens',
      d: 'Laid out round the complex, with the Chonta river running past.' },
    { n: 'Collpa and Tres Molinos',
      d: 'Dairy farms nearby, usually combined, where the cows are famously called in by name at milking.' }
  ],
  when: 'Year round. Weekday mornings for the quietest cubicles.',
  stay: 'Two hours.',
  move: 'Fifteen minutes from Cajamarca by combi or taxi.',
  eat: 'Restaurants at the gate, and the Cajamarca cheeses are sold everywhere around it.'
},

'CAJ-yumbilla': {
  intro: [
    'Yumbilla falls drop eight hundred and ninety-six metres in four tiers near Cuispes, which by that measurement makes them taller than Gocta an hour away and places them among the half-dozen highest waterfalls in the world. They were surveyed in 2007 and almost nobody goes.',
    'The measurement arguments matter here. Rankings of waterfall height depend on whether broken tiers and sloping sections count, which is why Yumbilla, Gocta and Tres Hermanas all appear in different positions in different lists. What is not in dispute is that the water falls a very long way.',
    'The walk is about two hours each way from Cuispes through cloud forest, past two smaller falls on the way, with a good deal of mud and bromeliads. There is no infrastructure to speak of, no crowd, and in the dry months the flow can be thin.'
  ],
  see: [
    { n: 'The falls',
      d: 'Eight hundred and ninety-six metres in four tiers, with the base reached at the end of the walk.' },
    { n: 'Pabellón falls',
      d: 'Passed on the same trail, smaller and with a plunge pool, which most walkers prefer for swimming.' },
    { n: 'The cloud forest',
      d: 'Bromeliads, orchids and tree ferns the whole way, with cock-of-the-rock if you are lucky.' },
    { n: 'The caves',
      d: 'San Francisco and others near Cuispes, limestone and largely unmanaged, which can be added on.' },
    { n: 'The flow',
      d: 'Much heavier from January to April. In September the falls can be a thin ribbon.' },
    { n: 'The quiet',
      d: 'Taller than Gocta and a fraction of the visitors, which is the whole case for coming.' }
  ],
  when: 'January to April for volume, May to September for the trail. There is a trade-off either way.',
  stay: 'A full day from Chachapoyas.',
  move: 'An hour and a half from Chachapoyas to Cuispes via Pedro Ruiz, then on foot.',
  eat: 'Simple places in Cuispes. Carry water and food for the walk.'
},

'CAJ-huembo': {
  intro: [
    'Huembo is a small reserve near Pomacochas run by the Asociación Ecosistemas Andinos, and it exists for one bird: the marvellous spatuletail, a hummingbird found only in a narrow band of the Utcubamba watershed and nowhere else on earth.',
    'The male has four tail feathers, two of them elongated into bare shafts ending in large violet discs, which he crosses and swings in front of the female in a display that exhausts him within seconds. The feathers are longer than the bird. It is on most serious birders’ short lists.',
    'The reserve has feeders, a hide, planted native flowers and a few rooms, and sightings are close to reliable in the morning. Habitat loss had the species in trouble; the reserve and the associated community work have improved matters considerably.'
  ],
  see: [
    { n: 'The marvellous spatuletail',
      d: 'Endemic to this watershed, with two racket-tipped tail shafts longer than its body, reliably seen at the feeders.' },
    { n: 'The display',
      d: 'The male swinging the rackets in front of a female, which lasts a few seconds and is the thing to wait for.' },
    { n: 'The hide',
      d: 'Overlooking the feeders and planted flowers, with chairs, which is where the mornings go.' },
    { n: 'The other hummingbirds',
      d: 'Over a dozen species at the feeders, including the little woodstar and several coronets.' },
    { n: 'The conservation work',
      d: 'Run by a Peruvian association with the local community, which is why the habitat is still here.' },
    { n: 'Laguna Pomacochas',
      d: 'Nearby, a highland lake with waterbirds, and trout on the restaurant menus around it.' }
  ],
  when: 'Year round. Early morning for activity at the feeders.',
  stay: 'A morning, or a night in the reserve’s rooms.',
  move: 'An hour and a half from Chachapoyas towards Pedro Ruiz and Pomacochas.',
  eat: 'Trout at Pomacochas. Simple food at the reserve if arranged ahead.'
},

'MDD-manu': {
  intro: [
    'The Manu national park covers around one million seven hundred thousand hectares running from the Andes at four thousand metres down to Amazon lowland at three hundred, and that altitudinal range is why it holds more recorded bird species than any other protected area on earth: over a thousand, plus around two hundred mammals and a plant count nobody has finished.',
    'Most of it is closed. The park is divided into a core zone, which is restricted to researchers and to the uncontacted and isolated indigenous groups who live there, and a reserved zone where visitors may go with licensed operators. Nobody enters the core on a tourist trip, whatever a brochure implies.',
    'What visitors get is the reserved zone: oxbow lakes with giant otters, clay licks where macaws gather, canopy platforms, and a river journey of a day or more each way. It is expensive, slow to reach, and the richest wildlife experience available in Peru.'
  ],
  see: [
    { n: 'Cocha Salvador and Cocha Otorongo',
      d: 'Oxbow lakes in the reserved zone with resident giant otter families, worked by catamaran at dawn.' },
    { n: 'The macaw licks',
      d: 'Riverbank clay where macaws and parrots gather in the early morning, in hundreds on a good day.' },
    { n: 'The cloud forest road',
      d: 'The descent from Paucartambo through every habitat band, with cock-of-the-rock leks on the way.' },
    { n: 'The canopy towers',
      d: 'At the lodges, which put you level with the mixed flocks that never come down.' },
    { n: 'The mammals',
      d: 'Thirteen monkey species, plus tapir, jaguar and ocelot for the fortunate and patient.' },
    { n: 'The core zone',
      d: 'Closed to visitors and home to isolated peoples. Any operator claiming to take you in is lying.' }
  ],
  when: 'May to October, the drier months. River levels and the road both get difficult after that.',
  stay: 'Six to eight days, which is what the journey in and out requires.',
  move: 'Overland from Cusco in a day and a half, or fly to Boca Manu. Licensed operators only.',
  eat: 'All supplied by the lodge or expedition. There is nothing to buy past Atalaya.'
},

'MDD-tambopata': {
  intro: [
    'The Tambopata national reserve and the adjoining Bahuaja-Sonene park protect around one and a half million hectares of lowland Amazon in the south-east of Peru, and they are reached from Puerto Maldonado rather than from Cusco, which makes them a great deal easier to get to than Manu.',
    'The attraction is the same forest with better access and lower prices. There are lodges along the Tambopata and Madre de Dios rivers from forty minutes to seven hours upstream, oxbow lakes with giant otters, the Chuncho and Colorado clay licks, and a bird list well over six hundred.',
    'The threat here is gold. Illegal alluvial mining in the Madre de Dios region has stripped and mercury-poisoned tens of thousands of hectares in the buffer zones, and the drive in from Puerto Maldonado shows it. The reserve itself is intact; the land around it in places is not.'
  ],
  see: [
    { n: 'Colpa Colorado',
      d: 'One of the largest macaw clay licks in the world, where hundreds of birds gather on a good morning.' },
    { n: 'Lago Sandoval',
      d: 'An oxbow lake forty minutes from Puerto Maldonado with giant otters, reachable on a day trip.' },
    { n: 'The canopy towers',
      d: 'At several lodges, which is where the mixed flocks and the sunrise over the forest are.' },
    { n: 'The night walks',
      d: 'Frogs, snakes, tarantulas, caiman and the insects, which is a different forest entirely.' },
    { n: 'The upriver lodges',
      d: 'Five to seven hours up the Tambopata, where the wildlife density is noticeably higher.' },
    { n: 'The mining',
      d: 'Visible from the road and the river in the buffer zones, and the central conservation problem here.' }
  ],
  when: 'May to October is drier. November to April has more rain and more amphibian and insect activity.',
  stay: 'Four nights minimum; three is too short once travel is counted.',
  move: 'Fly Lima or Cusco to Puerto Maldonado, then by boat. Lodges handle all of it.',
  eat: 'All at the lodge. The river fish and the juanes are worth asking for.'
},

'MDD-chuncho-clay-lick': {
  intro: [
    'Colpa Chuncho is a clay lick on the bank of the Tambopata river where macaws and parrots come down in the early morning to eat exposed clay, and on a good day in the season the numbers run into the hundreds across half a dozen species.',
    'Why they do it has been studied for decades. The leading explanation is sodium, which is scarce in the western Amazon because the Andes block the oceanic input, and the clay layers they choose are measurably higher in it. A secondary theory about neutralising plant toxins has less support than it used to.',
    'The birds arrive at dawn, work down from the trees to the bank in stages, and will not land at all if a raptor is overhead or if there is noise. Viewing is from a blind or a boat at a distance, which means a three in the morning start from most lodges.'
  ],
  see: [
    { n: 'The macaws',
      d: 'Red-and-green, scarlet and blue-and-yellow, in hundreds on a good morning, working down to the bank.' },
    { n: 'The staging',
      d: 'Birds gathering in the canopy first and dropping in waves, which can take two hours and is the whole spectacle.' },
    { n: 'The parrots and parakeets',
      d: 'Mealy, blue-headed and others arriving earlier and in larger numbers than the macaws.' },
    { n: 'The sodium explanation',
      d: 'The clay layers they choose are measurably higher in sodium, which the Andes keep out of this part of the Amazon.' },
    { n: 'The failed mornings',
      d: 'A raptor overhead or rain means no birds land at all. There is no second attempt that day.' },
    { n: 'The blind',
      d: 'Set back from the bank, which is where you sit silently from before dawn.' }
  ],
  when: 'May to November for the most reliable activity, with the peak when chicks are being fed.',
  stay: 'A morning, starting at three.',
  move: 'By boat from a Tambopata lodge. Usually included in a three or four night stay.',
  eat: 'Breakfast carried and eaten at the blind once the birds have settled.'
},

'MDD-sandoval': {
  intro: [
    'Lago Sandoval is an oxbow lake inside the Tambopata reserve, about forty minutes by boat from Puerto Maldonado and then an hour’s walk on a raised trail, which makes it the most accessible genuine Amazon wildlife site in Peru.',
    'It was formed when the Madre de Dios river cut off a meander, and it is ringed by mauritia palm swamp. It holds a resident family of giant otters, which are up to one metre eighty long, hunt cooperatively and are noisy enough to be heard before they are seen, plus black caiman, hoatzin, macaws nesting in the palms and howler monkeys.',
    'The walk in is flat but can be ankle-deep in mud, and the lake itself is worked by paddled catamaran, since motors are not permitted. Early morning and late afternoon are when the otters fish, and the middle of the day is quiet.'
  ],
  see: [
    { n: 'The giant otters',
      d: 'A resident family, hunting cooperatively and vocally, which is the reason most people come.' },
    { n: 'The black caiman',
      d: 'Up to four metres, on the banks and in the shallows, which the catamaran passes closely.' },
    { n: 'The macaws',
      d: 'Nesting in the dead mauritia palms around the lake, flying over in pairs at dawn and dusk.' },
    { n: 'The hoatzin',
      d: 'A strange crested bird that digests leaves by fermentation, common in the lakeside vegetation.' },
    { n: 'The catamaran',
      d: 'Paddled, since motors are banned, which is why the lake is quiet enough for the wildlife to behave normally.' },
    { n: 'The walk in',
      d: 'An hour on a raised trail that is frequently deep mud. Boots are provided and are not optional.' }
  ],
  when: 'Year round. Early morning or late afternoon for the otters.',
  stay: 'A full day from Puerto Maldonado, or a night at one of the two lodges on the lake.',
  move: 'Forty minutes by boat from Puerto Maldonado, then an hour on foot.',
  eat: 'At the lodges on the lake, or carried.'
},

'MDD-cocha-cashu': {
  intro: [
    'Cocha Cashu is a biological station on an oxbow lake deep inside the core zone of the Manu park, and it is one of the most important tropical research sites in the world. Work has gone on here since 1969, and a very large part of what is known about undisturbed Amazon forest was learned at this lake.',
    'John Terborgh and a long line of researchers have produced several thousand papers from it, on seed dispersal, predator-prey dynamics, primate ecology and forest regeneration, in a place where nothing has been hunted, logged or cleared. There are very few sites anywhere with that baseline.',
    'It is not a tourist destination. Access is for approved researchers and students through the station’s programme, the journey takes several days, and the facilities are basic. It is included here because it is the reason Manu is understood at all, and because occasional academic and volunteer places do exist.'
  ],
  see: [
    { n: 'The research record',
      d: 'Over fifty years of continuous work in undisturbed forest, which is close to unique as a scientific baseline.' },
    { n: 'The lake',
      d: 'An oxbow of the Manu river with giant otters, black caiman and a fully intact fish community.' },
    { n: 'The primates',
      d: 'Thirteen species around the station, unhunted and therefore behaving as they would without people.' },
    { n: 'The trail grid',
      d: 'Decades of marked and mapped transects, which is what makes long-term measurement possible here.' },
    { n: 'The access rules',
      d: 'Approved researchers, students and volunteers only. This is not available as a tour.' },
    { n: 'The isolation',
      d: 'Several days in from Cusco, inside the core zone, with no road, no phone signal and no resupply.' }
  ],
  when: 'May to October, which is the field season. Outside that the rivers make access impractical.',
  stay: 'Weeks, if you are there at all.',
  move: 'Overland to Atalaya then several days by river, with permits arranged in advance through the station.',
  eat: 'Station food, supplied by river. Nothing is bought locally.'
},

'MDD-wired-amazon': {
  intro: [
    'Refugio Amazonas sits four hours up the Tambopata river from Puerto Maldonado in a two hundred hectare private reserve adjoining the national reserve, and it is the lodge that runs the Wired Amazon citizen-science programmes, which is what distinguishes it from the others.',
    'Those programmes put guests to work. Camera traps across the reserve generate images that visitors help to classify, moth species are photographed and catalogued at a light sheet with a view to describing new ones, and the aerial Amazon project surveys the canopy. Several species new to science have come out of it.',
    'The lodge itself is large by Tambopata standards, with open-fronted rooms, a canopy tower, a children’s trail and a farm. It works well as a first Amazon stay, and it is a staging point for the smaller Tambopata Research Center further upriver.'
  ],
  see: [
    { n: 'The camera traps',
      d: 'Guests classify the images, which regularly include jaguar, puma, tapir and giant armadillo.' },
    { n: 'Discover Moths',
      d: 'A light sheet run at night with photography and cataloguing, from which new species have been described.' },
    { n: 'The canopy tower',
      d: 'Twenty-five metres up, reached before dawn, which is where the mixed flocks and the sunrise are.' },
    { n: 'The brazil nut trail',
      d: 'Through a working castaña concession, which explains the only extractive industry that keeps this forest standing.' },
    { n: 'The night walk',
      d: 'Frogs, snakes, spiders and caiman eyeshine, which most guests rate above the daytime walks.' },
    { n: 'The open rooms',
      d: 'Three walls and a mosquito net, which means sleeping inside the forest soundscape.' }
  ],
  when: 'May to October is drier; the wet months are better for amphibians and moths.',
  stay: 'Three to four nights.',
  move: 'Fly to Puerto Maldonado, then four hours upriver by boat, all arranged by the lodge.',
  eat: 'All at the lodge, buffet style, with a good deal of river fish and plantain.'
},

'MDD-tres-chimbadas': {
  intro: [
    'Lago Tres Chimbadas is an oxbow lake off the Tambopata river, about three hours upstream from Puerto Maldonado and then a forty-minute walk, and it is the quieter alternative to Sandoval for giant otters.',
    'It holds a resident otter family, usually of six to ten animals, which are habituated enough to tolerate a paddled catamaran at a distance without abandoning a hunt. Because the lake sees a fraction of Sandoval’s visitors, the otters are less often disturbed and sightings are correspondingly good.',
    'Around the lake there are also black caiman, horned screamers, anhingas, howler and squirrel monkeys and, in the palm swamp behind, nesting macaws. The walk in crosses a section of forest that lodges in the area use for their night walks.'
  ],
  see: [
    { n: 'The giant otters',
      d: 'A resident family of six to ten, hunting in the morning, with far fewer boats on the lake than at Sandoval.' },
    { n: 'The catamaran',
      d: 'Paddled, early, which is the only way the lake is worked and keeps it quiet.' },
    { n: 'The horned screamer',
      d: 'A large and extremely loud bird of the lakeside, which is heard long before it is seen.' },
    { n: 'The black caiman',
      d: 'On the margins, up to four metres, which the otters coexist with uneasily.' },
    { n: 'The palm swamp',
      d: 'Mauritia palms behind the lake with nesting macaws, passed on the walk in.' },
    { n: 'The quiet',
      d: 'The main reason to choose this lake over the more accessible one downstream.' }
  ],
  when: 'Year round. Dawn for the otters.',
  stay: 'A morning, from a nearby lodge.',
  move: 'Three hours upriver from Puerto Maldonado, then forty minutes on foot. Arranged through a lodge.',
  eat: 'Breakfast carried, or back at the lodge.'
},

'MDD-puerto-maldonado': {
  intro: [
    'Puerto Maldonado sits at the junction of the Madre de Dios and Tambopata rivers at two hundred metres above sea level, and it is the gateway to the southern Peruvian Amazon: everyone going to Tambopata passes through, usually for two hours between the airport and a boat.',
    'It is a frontier town of around eighty thousand, hot, humid, built of concrete and motorcycle taxis, and it has grown fast on the back of the Interoceanic Highway to Brazil, which opened in 2011, and on gold. The gold is the town’s central fact and its central problem: illegal alluvial mining has destroyed large areas of forest nearby and put mercury into the river system and the fish.',
    'For a visitor there is the Obelisk with a view over the rivers, a market, a monkey island, and the chance to eat extremely well for very little. It is not a destination, but it is worth the half day that most itineraries accidentally give it.'
  ],
  see: [
    { n: 'The Obelisk',
      d: 'A tower in the centre with a lift and a viewing platform over the two rivers and the forest beyond.' },
    { n: 'The market',
      d: 'Jungle fruit, river fish, palm hearts and the chonta grubs, which are eaten raw or grilled.' },
    { n: 'The Madre de Dios bridge',
      d: 'Part of the Interoceanic Highway to Brazil, which changed the region when it opened in 2011.' },
    { n: 'Isla de los Monos',
      d: 'A rescue island in the river with rehabilitated monkeys, reached in twenty minutes by boat.' },
    { n: 'The motorcycle taxis',
      d: 'The only practical transport in town, and the reason crossing the road takes attention.' },
    { n: 'The gold question',
      d: 'Visible on the roads out of town, and the defining environmental issue of Madre de Dios.' }
  ],
  when: 'Year round, hot and humid in every month. May to October has less rain.',
  stay: 'A night at either end of a lodge stay.',
  move: 'An hour by air from Cusco, two from Lima. Everything in town is a motorcycle taxi ride.',
  eat: 'Juanes, tacacho con cecina, paiche and patarashca. The food here is a highlight and is barely known outside the region.'
},

'LMA-centro-historico': {
  intro: [
    'Lima was founded in 1535 as the Ciudad de los Reyes and was the capital of Spanish South America for nearly three centuries, which is why its historic centre has more surviving colonial architecture than anywhere else on the continent and is a UNESCO site.',
    'The signature is the enclosed wooden balcony: Moorish-derived, screened, projecting over the street, and once the way women of the house watched the city without being seen. Several hundred survive, with the best on the Casa de Osambela and the Palacio de Torre Tagle.',
    'The centre declined badly through the second half of the twentieth century and has been under restoration since the 1990s. It is now safe to walk by day around the main squares and the pedestrian streets, and it is still a working, crowded, commercial district rather than a preserved quarter.'
  ],
  see: [
    { n: 'The Convento de San Francisco',
      d: 'For the catacombs, which hold the bones of some twenty-five thousand people, arranged, and a seventeenth-century library.' },
    { n: 'Plaza Mayor',
      d: 'With the cathedral, the government palace and the archbishop’s palace, whose balconies are the best in the city.' },
    { n: 'The cathedral',
      d: 'Holding what are generally accepted as Pizarro’s remains, in a mosaic chapel to the right of the entrance.' },
    { n: 'Casa de Aliaga',
      d: 'Granted by Pizarro in 1535 and held by the same family since, which makes it the oldest continuously occupied house in the Americas.' },
    { n: 'Santo Domingo',
      d: 'With the tombs of Santa Rosa de Lima and San Martín de Porres, and a cloister of Seville tilework.' },
    { n: 'Jirón de la Unión',
      d: 'The pedestrian spine from the Plaza Mayor to Plaza San Martín, busy and entirely unpretentious.' }
  ],
  when: 'Year round. May to October is grey and cool; January to March is sunny and warm.',
  stay: 'A full day.',
  move: 'Twenty-five minutes by taxi from Miraflores, or the Metropolitano bus to Jirón de la Unión.',
  eat: 'The old criollo restaurants around the centre, and the Chinatown two blocks east for chifa.'
},

'LMA-miraflores': {
  intro: [
    'Miraflores sits on the cliffs above the Pacific in the south of Lima and is where most visitors stay: parks, a clifftop walk, restaurants, hotels and the Larcomar shopping centre built into the face of the cliff itself.',
    'The malecón runs for several kilometres along the clifftop, around seventy metres above the beach, with paragliders launching from the edge on the sea breeze and taking passengers out over the traffic. Below, the beaches are stony, the Humboldt water is cold, and the surf is consistent year round.',
    'It is also the centre of the Lima restaurant scene that made the city a serious food destination, with Maido and several other internationally ranked kitchens within a few blocks. Huaca Pucllana, an adobe pyramid from around 500 AD, sits in the middle of the district surrounded by apartment blocks.'
  ],
  see: [
    { n: 'The malecón',
      d: 'Several kilometres of clifftop park seventy metres above the Pacific, walkable end to end.' },
    { n: 'Paragliding',
      d: 'Tandem flights launching from the clifftop on the sea breeze, which is the best way to see the coast.' },
    { n: 'Parque del Amor',
      d: 'With the Víctor Delfín sculpture and Gaudí-style mosaic benches carrying lines of Peruvian love poetry.' },
    { n: 'Huaca Pucllana',
      d: 'An adobe pyramid from around 500 AD in the middle of the district, open for guided visits and lit at night.' },
    { n: 'The restaurants',
      d: 'Several of the best in South America within a few blocks, which need booking weeks ahead.' },
    { n: 'The surf',
      d: 'At Makaha and Waikiki below the cliffs, consistent year round, with schools and board hire on the beach.' }
  ],
  when: 'Year round. December to April for sun; the rest of the year is under the garúa cloud.',
  stay: 'Two or three nights as a base for the city.',
  move: 'Forty-five minutes from the airport by taxi. Walkable internally, with Barranco twenty minutes south.',
  eat: 'Everything from street anticuchos to tasting menus. Ceviche at lunch, never at dinner, if you want to eat as Limeños do.'
},

'LMA-larco-museum': {
  intro: [
    'The Museo Larco is in an eighteenth-century mansion built over a pre-Columbian pyramid in Pueblo Libre, and it holds around forty-five thousand pieces assembled by Rafael Larco Hoyle from the 1920s onwards. It is the best single introduction to pre-Columbian Peru that exists.',
    'The galleries run chronologically from around 1250 BC to the Spanish arrival, with Moche portrait vessels, Chimú and Sicán gold, Nazca textiles and Inca material, laid out clearly and labelled in three languages. The gold and jewellery room, with crowns, ear spools and nose ornaments in a darkened vault, is the one people remember.',
    'There is also a storage gallery open to the public, with thirty thousand classified pots on shelves, which is a rare thing for a museum to allow. And there is the erotic pottery collection, a separate room of Moche vessels depicting sexual acts, which is handled matter-of-factly and is genuinely informative about Moche cosmology.'
  ],
  see: [
    { n: 'The gold and silver vault',
      d: 'Darkened, with Chimú and Sicán crowns, masks, ear spools and nose ornaments in quantity.' },
    { n: 'The storage gallery',
      d: 'Thirty thousand classified ceramics on open shelves, which almost no museum lets visitors walk through.' },
    { n: 'The Moche portrait vessels',
      d: 'Individual faces modelled from life, which are the finest ceramic portraits produced anywhere in the ancient Americas.' },
    { n: 'The erotic collection',
      d: 'A separate room of Moche vessels, presented straightforwardly with an explanation of what they meant.' },
    { n: 'The textiles',
      d: 'Including a Paracas piece with around four hundred threads to the inch, which is finer than anything woven today.' },
    { n: 'The gardens and café',
      d: 'Bougainvillea over the mansion walls, with a restaurant that is good in its own right.' }
  ],
  when: 'Year round, open late every day, which makes an evening visit easy.',
  stay: 'Three hours.',
  move: 'Twenty minutes by taxi from Miraflores to Pueblo Libre.',
  eat: 'The museum restaurant is one of the better places to eat in this part of Lima.'
},

'LMA-barranco': {
  intro: [
    'Barranco is the bohemian district of Lima, south of Miraflores along the cliffs, and it was a seaside resort for the Lima elite in the late nineteenth century, which is why it is full of large wooden republican houses in states of repair ranging from immaculate to collapsing.',
    'It became the artists’ and writers’ quarter and is now the centre of Lima nightlife and street art, with murals across whole buildings, bars in converted mansions, and the peñas where criollo music is played live. The Puente de los Suspiros, a wooden bridge over a ravine down to the sea, is the district’s emblem.',
    'It also holds two of the better small museums in the city, the Pedro de Osma for colonial art and MATE for Mario Testino’s photography, both in restored mansions. The whole district is walkable and is twenty minutes from Miraflores along the clifftop.'
  ],
  see: [
    { n: 'Puente de los Suspiros',
      d: 'A wooden bridge over the ravine to the sea, with the tradition of crossing it once holding your breath.' },
    { n: 'Museo Pedro de Osma',
      d: 'Colonial painting and silver from the Cusco school in a belle époque mansion, which is small and excellent.' },
    { n: 'The street art',
      d: 'Murals across whole facades, concentrated around the bajada and the side streets off the main square.' },
    { n: 'MATE',
      d: 'Mario Testino’s foundation, with his own work and rotating shows, in a restored nineteenth-century house.' },
    { n: 'The peñas',
      d: 'Criollo music played live, with La Candelaria and others going late at weekends.' },
    { n: 'The bajada de los baños',
      d: 'The old fishermen’s path down the ravine to the sea, lined with restaurants and ending at the beach.' }
  ],
  when: 'Year round. Thursday to Saturday nights for the music and the bars.',
  stay: 'An evening, or two or three nights if you want to be based here.',
  move: 'Twenty minutes from Miraflores on foot along the cliff, or five by taxi.',
  eat: 'Picarones and anticuchos from the street, and some of the best restaurants in the city in the old houses.'
},

'LMA-pachacamac': {
  intro: [
    'Pachacámac, thirty kilometres south of Lima, was the most important oracle on the Peruvian coast for well over a thousand years, consulted from around 200 AD through the Wari and Ychsma periods and still functioning under the Inca, who built their own temple here rather than suppressing it.',
    'The oracle gave answers on harvests, weather and war, and pilgrims came from the whole coast and the highlands, some fasting for a year before being admitted. Hernando Pizarro reached it in 1533, looted the sanctuary and found the wooden idol, which he destroyed; a carved post identified as it survives in the museum.',
    'The site covers around six hundred hectares of adobe pyramids, plazas, a street of pilgrims and the Acllahuasi, the house of the chosen women. A new museum at the entrance, opened in 2016, is one of the best designed in Peru.'
  ],
  see: [
    { n: 'The museum',
      d: 'Opened in 2016, holding the wooden idol identified as the oracle, plus textiles and ceramics, and very well done.' },
    { n: 'Templo del Sol',
      d: 'The Inca addition, in terraced adobe on the highest ground, with the Pacific immediately below it.' },
    { n: 'The Acllahuasi',
      d: 'The Inca house of the chosen women, with fine stonework unusual for the coast, partly reconstructed.' },
    { n: 'The pilgrims’ street',
      d: 'The processional route between the pyramids, which is how the sanctuary was approached.' },
    { n: 'Templo Viejo',
      d: 'The oldest structure, from the Lima period around 200 AD, which is the foundation of the whole oracle tradition.' },
    { n: 'The setting',
      d: 'On a desert bluff above the sea with the Lurín valley green behind, which explains why the site was chosen.' }
  ],
  when: 'Year round. Mornings, which are cooler and less hazy. Closed Mondays.',
  stay: 'Two and a half hours with the museum.',
  move: 'Forty-five minutes by taxi from Miraflores, or the bus to Lurín from the Panamericana.',
  eat: 'Nothing on site. The Lurín valley restaurants nearby do good chicharrón.'
},

'LMA-huaca-pucllana': {
  intro: [
    'Huaca Pucllana is an adobe pyramid in the middle of Miraflores, around twenty-two metres high and five hundred metres long, built by the Lima culture between about 200 and 700 AD and now surrounded on all sides by apartment blocks.',
    'It is built from millions of small hand-made adobe bricks set on end with gaps between them, in what excavators call the bookshelf technique, and the arrangement appears to be deliberately seismic: the structure flexes rather than cracks, which is why it is still standing after fifteen hundred years in an earthquake zone.',
    'Guided visits run on marked paths through the excavations, and evening tours are run with the structure lit, which is the better option. There is also a restaurant on the edge of the site, which is a genuinely good one and not merely a convenient one.'
  ],
  see: [
    { n: 'The bookshelf adobe',
      d: 'Bricks set on end with gaps, which lets the structure flex in earthquakes and is why it survives.' },
    { n: 'The night visit',
      d: 'The pyramid lit after dark, with the city around it, which is the better of the two tours.' },
    { n: 'The site museum',
      d: 'Lima culture ceramics, textiles and the sacrificial burials found in the upper platforms.' },
    { n: 'The reconstruction',
      d: 'Sections rebuilt with reed roofs and figures to show how the ceremonial platforms were used.' },
    { n: 'The llamas and crops',
      d: 'A garden of the plants and animals the Lima culture farmed, which is small and well explained.' },
    { n: 'The context',
      d: 'Apartment blocks on every side, which is the single most Lima thing about the place.' }
  ],
  when: 'Year round. Evenings for the lit visit. Closed Tuesdays.',
  stay: 'An hour and a quarter.',
  move: 'In central Miraflores, walkable from most hotels there.',
  eat: 'The restaurant on the site, which does serious Peruvian food with the pyramid lit beside the tables.'
},

'LMA-callao-monumental': {
  intro: [
    'Callao is Lima’s port and a separate constitutional province, founded in 1537, and its old quarter around Plaza Matriz had become one of the most dangerous parts of greater Lima by the 2000s, with the republican buildings decaying and largely abandoned.',
    'Monumental Callao is the project that changed part of that: from 2015 a group of artists, galleries, bars and restaurants moved into a block of restored buildings around Jirón Constitución, with murals on the facades, and a managed arts district took shape in the middle of the old port.',
    'The result is genuinely interesting and genuinely circumscribed. Within the few blocks of the project it is safe, lively and worth an afternoon, with the Fortaleza del Real Felipe nearby. Outside those blocks the neighbourhood has not changed and is not a place to wander.'
  ],
  see: [
    { n: 'Jirón Constitución',
      d: 'The core of the project: restored republican buildings with galleries, bars and studios, and murals on the facades.' },
    { n: 'Fortaleza del Real Felipe',
      d: 'An eighteenth-century fortress built against pirates, the largest Spanish fort in the Americas, with a military museum.' },
    { n: 'The murals',
      d: 'Large-scale work across whole facades by Peruvian and international artists.' },
    { n: 'The galleries',
      d: 'Several contemporary spaces, with openings that draw the Lima art crowd out to the port.' },
    { n: 'Chucuito',
      d: 'The old fishermen’s quarter nearby, with coloured houses and a seafront, best seen by day.' },
    { n: 'The boundaries',
      d: 'Stay within the project blocks and the fortress. The surrounding streets are not safe for visitors.' }
  ],
  when: 'Year round. Afternoons and early evenings, when the galleries and bars are open.',
  stay: 'An afternoon.',
  move: 'Thirty-five minutes by taxi from Miraflores. Take a taxi to the door and back, not public transport.',
  eat: 'Restaurants within the project, and the Callao ceviche, which is as good as any in Lima.'
},

'LMA-circuito-magico': {
  intro: [
    'The Circuito Mágico del Agua is a set of thirteen fountains in the Parque de la Reserva in central Lima, opened in 2007, and it holds the Guinness record for the largest fountain complex in a public park. It is unapologetically a spectacle and it is extremely popular with Limeños.',
    'The centrepiece is the Fuente Mágica, which throws water around eighty metres into the air, and the Túnel de las Sorpresas, a tunnel of water thirty-five metres long that visitors walk through. The Fuente de la Fantasía is a projection screen made of water, with a music and laser show run several times a night.',
    'It operates in the evening only, and the point is the lighting. Families, courting couples and school groups fill it from six, children run through the interactive jets, and it is one of the few places in Lima where the whole city mixes without any reference to tourism at all.'
  ],
  see: [
    { n: 'Fuente Mágica',
      d: 'A single jet to around eighty metres, lit, which is visible from well outside the park.' },
    { n: 'Túnel de las Sorpresas',
      d: 'A thirty-five metre tunnel of arched water that visitors walk through, timed to let you pass dry if you are quick.' },
    { n: 'Fuente de la Fantasía',
      d: 'A water screen with projections, music and lasers, run several times each evening.' },
    { n: 'The children’s fountains',
      d: 'Interactive jets that fire at random, which every child in the park ends up soaked by.' },
    { n: 'The park',
      d: 'Early twentieth-century, with monuments and gardens, which is pleasant in its own right before dark.' },
    { n: 'The crowd',
      d: 'Entirely Limeño, which is the real reason to come rather than the engineering.' }
  ],
  when: 'Year round, evenings only, Wednesday to Sunday. Closed Mondays and Tuesdays.',
  stay: 'Two hours.',
  move: 'Twenty minutes by taxi from Miraflores to the Parque de la Reserva.',
  eat: 'Stalls in the park, and the Lince and Jesús María restaurants nearby.'
},

'LMA-lomas-lachay': {
  intro: [
    'The Lomas de Lachay are a hill range a hundred and five kilometres north of Lima that catch the winter fog off the Pacific and turn green on it, with no rainfall at all. The system is called lomas, and it exists only on the Peruvian and northern Chilean coast.',
    'From roughly June to November the garúa cloud condenses on the slopes and a flora of tillandsias, ferns, bromeliads, bulbs and flowering herbs comes out of bare desert, along with insects, foxes, vizcachas and migrant birds. By February it has gone back to sand and the hills look lifeless.',
    'It is a national reserve of around five thousand hectares with marked trails, a visitor centre and picnic areas, and it is used mainly by Limeños escaping the city on weekends. There are rock paintings in one of the ravines and a good deal of silence.'
  ],
  see: [
    { n: 'The winter green',
      d: 'From June to November the bare hills carry a full flora condensed out of fog, with no rain involved at all.' },
    { n: 'The trails',
      d: 'Three marked circuits of between one and four hours through the lomas, with viewpoints over the desert.' },
    { n: 'The tillandsias',
      d: 'Air plants growing on bare sand and rock, which live entirely on the fog.' },
    { n: 'The wildlife',
      d: 'Andean foxes, vizcachas, lizards and some seventy bird species including migrants in the green months.' },
    { n: 'The rock paintings',
      d: 'In one of the ravines, in red pigment, reached on the longer trail.' },
    { n: 'The visitor centre',
      d: 'Which explains the fog ecosystem properly, and is worth twenty minutes before walking.' }
  ],
  when: 'August to October for the fullest green. There is little to see from January to May.',
  stay: 'A full day from Lima.',
  move: 'Two hours by car from Lima on the Panamericana Norte, then six kilometres of track.',
  eat: 'Carried; there is nothing in the reserve. Chancay or Huacho on the way back.'
},

'LMA-paracas-road': {
  intro: [
    'The hundred kilometres of coast immediately south of Lima, from Punta Hermosa through Asia to Cerro Azul, is where the city goes in summer: a strip of beach clubs, condominium developments and surf breaks along the Panamericana Sur, almost entirely empty from April to November and full from January to March.',
    'The surf is the serious part. Punta Hermosa has Pico Alto, a big-wave reef break that works on heavy south-west swell and has been ridden at well over ten metres, plus a dozen other breaks within a few kilometres. Peru has produced world champions, and this is where most of them learned.',
    'The beach clubs at Asia, around kilometre ninety-seven, are a particular Lima phenomenon: gated summer developments with their own restaurants, pools and nightclubs, which function as a parallel city for three months a year. Cerro Azul at the southern end has the long left that the Beach Boys name-checked in Surfin’ Safari.'
  ],
  see: [
    { n: 'Pico Alto',
      d: 'A big-wave reef at Punta Hermosa, ridden at over ten metres, and one of the heaviest waves in South America.' },
    { n: 'Punta Hermosa',
      d: 'A dozen breaks within a few kilometres, from beginner beach break to serious reef, with schools and hire.' },
    { n: 'Cerro Azul',
      d: 'A long left point at the southern end, named in Surfin’ Safari, with a pier and a fishing village.' },
    { n: 'The Asia beach clubs',
      d: 'Gated summer developments around kilometre ninety-seven, which are a world of their own from January to March.' },
    { n: 'The summer season',
      d: 'January to March is full and loud. The rest of the year the whole strip is close to deserted.' },
    { n: 'The fish restaurants',
      d: 'At Pucusana and San Bartolo, where the boats land and the ceviche is as good as anywhere in Lima.' }
  ],
  when: 'January to March for the scene and the warmest water. April to November for empty beaches and bigger surf.',
  stay: 'A day trip, or a weekend if you surf.',
  move: 'Forty minutes to two hours south of Lima on the Panamericana Sur, by car or bus.',
  eat: 'Ceviche and fish at Pucusana and San Bartolo, which is the reason to stop even if you do not swim.'
},

'PIU-mancora': {
  intro: [
    'Máncora is the beach town of northern Peru, on the stretch of coast where the Humboldt current gives way to warm equatorial water, which means the sea is around twenty-four degrees year round and the sun is out almost every day. South of here the water is cold and the sky is grey for half the year.',
    'It grew from a fishing village into a strip of hotels, hostels and restaurants along two kilometres of beach either side of the Panamericana, which runs straight through the middle of town. The traffic on that road is the main drawback and is not small.',
    'The attractions are the water, the wind and the whales. The afternoon wind makes it a good kitesurfing base, there is a left point break at the northern end, and humpbacks pass offshore between July and October on their way to and from the breeding grounds off Ecuador.'
  ],
  see: [
    { n: 'The beach',
      d: 'Two kilometres of sand with warm water year round, which is the only part of the Peruvian coast that has it.' },
    { n: 'The humpbacks',
      d: 'Passing offshore from July to October, with boats going out daily in season.' },
    { n: 'The point break',
      d: 'A left at the north end, best on a northern swell, which suits intermediate surfers.' },
    { n: 'Kitesurfing',
      d: 'Reliable afternoon wind from April to November, with schools and gear on the beach.' },
    { n: 'Poza de Barro',
      d: 'Thermal mud pools inland, which is the standard day trip and is more fun than it sounds.' },
    { n: 'The nightlife',
      d: 'Beach bars along the strip, busy in the Peruvian summer and quiet midweek out of season.' }
  ],
  when: 'December to March is hottest and busiest. July to October for whales and wind.',
  stay: 'Three or four nights.',
  move: 'An hour and a half from Tumbes or two from Piura airport by road.',
  eat: 'Grilled fish, black clams and ceviche along the beach. The northern cooking here uses more coconut and banana than the south.'
},

'PIU-cabo-blanco': {
  intro: [
    'Cabo Blanco is a fishing village on a bluff south of Máncora where the Humboldt and the equatorial currents meet, which produces an extraordinary concentration of large fish. In the 1950s it was the premier big-game fishing destination in the world.',
    'Ernest Hemingway stayed here in 1956 during the filming of The Old Man and the Sea, fishing from the Cabo Blanco Fishing Club, and the record black marlin of seven hundred and eight kilos was taken off this point in 1953 by Alfred Glassell. That record stood for decades. The club is gone and the building is a ruin.',
    'What survives is the village, the oil derricks offshore, and the wave: a fast, hollow right-hand barrel over a rock shelf, which breaks from around April to November and is one of the best tubes in South America. It is not a beginner’s wave.'
  ],
  see: [
    { n: 'The wave',
      d: 'A fast hollow right over a rock shelf, breaking April to November, and one of the best barrels on the continent.' },
    { n: 'The Fishing Club ruin',
      d: 'The remains of the 1950s club where Hemingway stayed, on the bluff above the bay.' },
    { n: 'The fishing',
      d: 'Still good, with boats from the village, though the marlin numbers of the 1950s are long gone.' },
    { n: 'The convergence',
      d: 'Cold Humboldt against warm equatorial water right off the point, which is the reason for everything here.' },
    { n: 'The village',
      d: 'Small, working, with boats drawn up and the fish sold on the beach, and almost no tourism infrastructure.' },
    { n: 'The derricks',
      d: 'Oil platforms offshore, which have been there since the 1950s and are part of the view.' }
  ],
  when: 'April to November for the wave. Year round warm water.',
  stay: 'A day trip from Máncora, or a night if you are surfing.',
  move: 'Forty minutes south of Máncora by taxi or colectivo.',
  eat: 'Fish straight off the boats at the village restaurants, which is the best reason to come if you do not surf.'
},

'PIU-tumbes-mangroves': {
  intro: [
    'The Santuario Nacional Los Manglares de Tumbes protects around three thousand hectares of mangrove at the mouth of the Tumbes river on the Ecuadorian border, and it is the only mangrove forest in Peru. Everything south of here is desert coast.',
    'Four mangrove species grow in the channels, and the ecosystem supports the black shell, which is a cockle harvested by hand from the mud and is the basis of the local economy and of a well-known regional ceviche. The harvesters go in barefoot and feel for them with their hands.',
    'Visits are by boat through the channels, with a walkway section, and the wildlife is the point: around two hundred bird species including roseate spoonbills, frigatebirds, herons and the rare rufous-necked wood-rail, plus crocodiles, which were reintroduced after being nearly eliminated.'
  ],
  see: [
    { n: 'The channels',
      d: 'Worked by boat through four mangrove species, with the root systems arching over the water.' },
    { n: 'The birds',
      d: 'Around two hundred species, with spoonbills, frigatebirds and herons the most visible.' },
    { n: 'The black shell harvest',
      d: 'Collected by hand from the mud, which is the local economy and the basis of the regional ceviche.' },
    { n: 'The American crocodile',
      d: 'Reintroduced after near-elimination, and now breeding in the sanctuary.' },
    { n: 'The walkway',
      d: 'A raised boardwalk through a section of mangrove, which lets you see the mud community up close.' },
    { n: 'Puerto Pizarro',
      d: 'The departure point, with boats, a crocodile breeding centre and islands in the estuary.' }
  ],
  when: 'Year round. Mornings, and at the right tide, which the boatmen will advise on.',
  stay: 'Half a day.',
  move: 'Thirty minutes from Tumbes to Puerto Pizarro, then by boat.',
  eat: 'Black shell ceviche at Puerto Pizarro, which is the thing to eat here and nowhere else in Peru.'
},

'PIU-vichayito': {
  intro: [
    'Vichayito and Los Órganos are the two beaches immediately south of Máncora, and they are what Máncora was before the hostels: long stretches of sand with the Panamericana a kilometre inland rather than running through the middle, and considerably less noise.',
    'Vichayito is the quieter of the two, a line of bungalow hotels and beach houses along several kilometres of open sand with reliable afternoon wind, which makes it the better of the northern beaches for kitesurfing. Los Órganos has a village, a pier and a point break, and a larger local population.',
    'The humpback whale watching out of Los Órganos is the best organised in Peru, run by operators working with researchers, with sightings from July to October close to guaranteed and the chance of calves. Whale sharks also pass through in some years.'
  ],
  see: [
    { n: 'Vichayito beach',
      d: 'Several kilometres of open sand with the highway set back, which is the main difference from Máncora.' },
    { n: 'The whale watching',
      d: 'Out of Los Órganos from July to October, well run, with humpbacks and calves and often very close.' },
    { n: 'Kitesurfing',
      d: 'Reliable afternoon wind from April to November, with uncrowded water, which suits learners.' },
    { n: 'Los Órganos pier',
      d: 'Where the fishing fleet lands, with the catch sold straight off it in the morning.' },
    { n: 'The point break',
      d: 'At Los Órganos, a right, less crowded than Máncora and more consistent than it looks.' },
    { n: 'Ñuro',
      d: 'Just south, where green turtles gather at the pier to feed, and swimming with them is possible.' }
  ],
  when: 'December to March is hottest. July to October for whales and the best wind.',
  stay: 'Three or four nights.',
  move: 'Fifteen to twenty-five minutes south of Máncora by taxi or colectivo.',
  eat: 'Hotel restaurants at Vichayito, and the fish places at Los Órganos, which are cheaper and better.'
},

'PIU-catacaos': {
  intro: [
    'Catacaos is a town of about seventy thousand twelve kilometres from Piura, and it is the craft and food centre of the northern coast: filigree silver, straw hats woven from toquilla palm, pottery and cotton weaving, sold along a single long street of workshops.',
    'The silver filigree is the speciality, worked in fine threads into earrings and brooches, and Catacaos has been doing it since the colonial period. The hats are the same toquilla straw as the so-called Panama hat, woven damp and graded by the fineness of the weave.',
    'It is also where people from Piura go to eat. The picanterías of Catacaos serve the northern dishes at lunchtime only, often closing when the food runs out: seco de chabelo, copús cooked in an earth oven, majado de yuca, and chicha de jora served in gourds.'
  ],
  see: [
    { n: 'Calle Comercio',
      d: 'The craft street, several blocks of workshops selling silver filigree, hats, pottery and weaving.' },
    { n: 'The filigree',
      d: 'Fine silver thread worked into jewellery, a colonial-era craft that this town still does better than anywhere in Peru.' },
    { n: 'The picanterías',
      d: 'Lunch only, serving the northern dishes and chicha in gourds, and closing when the pots are empty.' },
    { n: 'The toquilla hats',
      d: 'Woven damp from palm straw and graded by fineness, the same material as the Panama hat.' },
    { n: 'The church of San Juan Bautista',
      d: 'Sixteenth century, rebuilt after earthquakes, with a Holy Week observance that fills the town.' },
    { n: 'Narihualá',
      d: 'Six kilometres away: the capital of the Tallán culture, a large adobe platform, almost entirely unvisited.' }
  ],
  when: 'Year round, hot. Holy Week for the processions, which are among the biggest in the north.',
  stay: 'Half a day, including lunch.',
  move: 'Twenty minutes from Piura by colectivo or taxi.',
  eat: 'The picanterías at lunchtime. Seco de chabelo, copús and chicha de jora. Do not arrive after two.'
},

'PIU-huancabamba': {
  intro: [
    'Las Huaringas are a group of fourteen lakes at between three thousand and four thousand metres in the mountains above Huancabamba, and they are the centre of curanderismo in Peru. People come from across the country and from abroad to be treated by the maestros who work at them.',
    'The practice is pre-Columbian in root and syncretic now: a night-long mesa ritual with San Pedro cactus, tobacco juice taken through the nose, chanting, and a bathing in the lake at dawn, which is believed to cleanse illness, bad luck and harm sent by others. Laguna Shimbe and Laguna Negra are the main ones.',
    'This is not a tourist attraction and should not be treated as one. People go because they are ill or in trouble. There are good maestros and there are frauds, the journey is long and rough, and the water at four thousand metres in the dark is extremely cold.'
  ],
  see: [
    { n: 'Laguna Shimbe',
      d: 'The largest of the lakes, at around three thousand two hundred metres, and the most used for the rituals.' },
    { n: 'The mesa',
      d: 'The night-long ceremony, with San Pedro, tobacco and the maestro’s arrangement of objects on the ground.' },
    { n: 'The dawn bathing',
      d: 'In the lake at first light, which is the culmination of the treatment and is bitterly cold.' },
    { n: 'Huancabamba',
      d: 'The town below, known as the walking town because the hillside it sits on is slowly slipping.' },
    { n: 'The ride up',
      d: 'Several hours by horse or truck from Huancabamba to the lakes, on rough track.' },
    { n: 'The practitioners',
      d: 'Vary enormously in quality and honesty. Go on a local recommendation or do not go.' }
  ],
  when: 'May to September. The track is very poor in the wet season.',
  stay: 'Two or three nights given the journey and the overnight ceremony.',
  move: 'Eight to ten hours from Piura to Huancabamba by bus, then horse or truck to the lakes.',
  eat: 'Simple food in Huancabamba. Fasting is usually part of the preparation for the ritual.'
},

'PIU-punta-sal': {
  intro: [
    'Punta Sal is a bay of around three kilometres of pale sand north of Máncora, with a headland at one end, warm shallow water and no highway running through it, and it is the most comfortable of the northern Peruvian beaches.',
    'The water here is among the warmest in Peru, reaching twenty-six or twenty-seven degrees in the southern summer, and the bay is sheltered enough that it is genuinely calm for swimming, which the surf beaches to the south are not. That has made it the family and resort end of the northern coast.',
    'There is less to do and fewer people doing it. A handful of hotels along the bay, a small village, horses on the beach and boats for fishing and whale watching. For a week of swimming and not much else it is the best choice on this coast.'
  ],
  see: [
    { n: 'The bay',
      d: 'Three kilometres of pale sand with calm warm water, which is rare on the Peruvian coast.' },
    { n: 'The swimming',
      d: 'Sheltered and shallow, reaching twenty-seven degrees in February, and genuinely safe for children.' },
    { n: 'The whale trips',
      d: 'July to October, with boats from the bay and from Cancas nearby.' },
    { n: 'The fishing',
      d: 'Boats from the village for mahi mahi, tuna and marlin, with the catch cooked at the hotels.' },
    { n: 'The headland',
      d: 'At the northern end, with a walk round it at low tide and rock pools.' },
    { n: 'The quiet',
      d: 'Noticeably less going on than Máncora, which for many visitors is the point.' }
  ],
  when: 'December to April for the warmest water. July to October for whales.',
  stay: 'Four nights or a week.',
  move: 'An hour from Tumbes airport, forty minutes north of Máncora.',
  eat: 'Hotel restaurants, and the fish and black shell at Cancas and Zorritos nearby.'
},

'PIU-colan': {
  intro: [
    'Colán is a long beach of shallow warm water near Paita, two hours south of Máncora, lined with wooden houses on stilts that Piura families have held for generations. It is a summer town, busy in January and February and nearly empty for the rest of the year.',
    'The church of San Lucas on the bluff above is the oldest in Peru, built around 1536 on a pre-Columbian platform, with a simple adobe nave and a carved ceiling. The claim to being first is contested with one or two others, but it is certainly among the earliest churches on the continent.',
    'The beach itself is unusual: the water is shallow for a very long way out and the tidal range is wide, which means at low tide the sea retreats several hundred metres and leaves warm flats. It is calm, it is not dramatic, and it is a genuinely pleasant place to do nothing.'
  ],
  see: [
    { n: 'Iglesia de San Lucas',
      d: 'Around 1536, on the bluff above the beach, and generally held to be the oldest church in Peru.' },
    { n: 'The stilt houses',
      d: 'Wooden summer houses on piles along the beach, many held by the same Piura families for generations.' },
    { n: 'The shallow water',
      d: 'Warm and shallow for hundreds of metres, with a wide tidal range that leaves flats at low water.' },
    { n: 'The sunsets',
      d: 'Straight out over the Pacific with the flats reflecting, which is what Colán is photographed for.' },
    { n: 'Paita',
      d: 'The port nearby, where Manuela Sáenz lived out her exile, with a small museum to her.' },
    { n: 'The season',
      d: 'January and February are full and sociable. Any other month is close to deserted.' }
  ],
  when: 'January to April for warmth and company. Quiet to the point of empty otherwise.',
  stay: 'Two nights.',
  move: 'An hour from Piura via Paita, two hours south of Máncora.',
  eat: 'Fish and seafood at the beach restaurants, and the Paita scallops.'
},

'IQU-pacaya-samiria': {
  intro: [
    'Pacaya-Samiria covers around two million hectares between the Marañón and Ucayali rivers, which makes it the largest protected area in Peru and the largest flooded forest reserve in the Amazon basin. It is called the selva de los espejos, the jungle of mirrors, because for much of the year the water is high enough to reflect the canopy completely.',
    'The flooding is the whole character of the place. Between December and May the rivers rise by up to six metres and the forest floor disappears, which means travel is by boat between the trunks and the wildlife concentrates in the canopy and on the water. From July the water drops and beaches appear.',
    'It holds pink and grey river dolphins, manatees, black caiman, giant otters, paiche, arapaima up to three metres and a long bird list. Around a hundred thousand people live in and around the reserve, managing it through community agreements, and the visits are run through them.'
  ],
  see: [
    { n: 'The flooded forest',
      d: 'From December to May the canopy stands in six metres of water, navigated by boat between the trunks.' },
    { n: 'The pink river dolphins',
      d: 'In the channels and lakes, along with the smaller grey tucuxi, seen on most days on the water.' },
    { n: 'The night caiman trips',
      d: 'Spotlighting black caiman from a small boat, which is how most visitors see their first large one.' },
    { n: 'The birds',
      d: 'Hoatzin, horned screamer, macaws, kingfishers and a very long raptor list from the boat.' },
    { n: 'The community lodges',
      d: 'Run by the villages inside the reserve, which is both the only way in and the reason the forest is still standing.' },
    { n: 'The fishing',
      d: 'Paiche and piranha with the villagers, which is subsistence rather than sport and is better for it.' }
  ],
  when: 'December to May for the flooded forest and boat access everywhere. July to October for beaches and easier walking.',
  stay: 'Four to six nights.',
  move: 'Fly to Iquitos, then road to Nauta and boat, or a riverboat from Iquitos to Lagunas.',
  eat: 'All supplied: river fish, plantain, yuca and jungle fruit.'
},

'IQU-iquitos': {
  intro: [
    'Iquitos is the largest city in the world that cannot be reached by road: around half a million people on the Amazon, five hundred kilometres from the nearest highway, served only by river and air. Everything in it arrived by boat or plane.',
    'It was built by rubber. Between 1880 and 1912 the Amazon rubber boom made fortunes here, and the barons imported Portuguese azulejo tiles, Italian marble and an iron house designed in the Eiffel workshop and shipped in pieces. The boom ended when seeds smuggled to Malaya undercut the price, and the city has been living on the remains since.',
    'It is hot, loud and full of motorcycle rickshaws called motocarros, and it is the base for the Peruvian Amazon: Pacaya-Samiria, the lodges on the Nanay and Amazon, and the riverboats downstream to Brazil. Belén, the floating quarter, is where the city meets the river.'
  ],
  see: [
    { n: 'La Casa de Fierro',
      d: 'An iron house designed in the Eiffel workshop, shipped in pieces in the 1890s and bolted together on the plaza.' },
    { n: 'The Malecón Tarapacá',
      d: 'The riverfront walk above the Itaya, with tiled rubber-boom mansions along it.' },
    { n: 'Belén',
      d: 'The floating and stilted quarter, which rises and falls several metres with the river each year.' },
    { n: 'The azulejos',
      d: 'Portuguese tilework on facades across the centre, shipped up the Amazon by the rubber barons.' },
    { n: 'The motocarros',
      d: 'Thousands of three-wheeled rickshaws, which are the city’s entire transport system and its soundtrack.' },
    { n: 'The riverboats',
      d: 'Cargo boats downstream to the triple frontier with Brazil and Colombia, three days in a hammock.' }
  ],
  when: 'Year round, hot and humid. The high water season from December to May changes what is accessible.',
  stay: 'Two nights either side of a jungle trip.',
  move: 'By air from Lima only, unless you take a riverboat. No road reaches the city.',
  eat: 'Juane, tacacho con cecina, paiche, patarashca and camu camu juice. The best food in the Peruvian Amazon.'
},

'IQU-allpahuayo-mishana': {
  intro: [
    'Allpahuayo-Mishana is a reserve of around fifty-eight thousand hectares twenty-five kilometres from Iquitos, and it protects white-sand forest, called varillal, which is a rare habitat on highly acidic nutrient-poor sand that supports a distinct and specialised flora and fauna.',
    'It has produced more new bird species descriptions in recent decades than almost anywhere else in South America, including the Mishana tyrannulet, the ancient antwren and the Allpahuayo antbird, several of which are found nowhere else. For serious birders it is one of the most significant sites in the Amazon.',
    'It is also the easiest proper Amazon habitat to reach from Iquitos: a road runs through it, there is a visitor centre, trails of varying length and a canopy walkway nearby. It makes a good day while waiting for a river trip.'
  ],
  see: [
    { n: 'The varillal',
      d: 'White-sand forest with thin spindly trees on acid sand, which looks nothing like the rest of the Amazon.' },
    { n: 'The endemic birds',
      d: 'Several species described here in the last three decades and found nowhere else on earth.' },
    { n: 'The trails',
      d: 'Marked circuits from twenty minutes to several hours, through varillal and into terra firme forest.' },
    { n: 'The night walks',
      d: 'Arranged with the reserve, for frogs, snakes and the nocturnal primates.' },
    { n: 'Río Nanay',
      d: 'The black-water river on the reserve boundary, with white sand beaches in the low season.' },
    { n: 'The accessibility',
      d: 'Reached by road from Iquitos in forty-five minutes, which is why it works as a day trip.' }
  ],
  when: 'Year round. Early morning for the birds. Low water from July to October for the beaches.',
  stay: 'A full day.',
  move: 'Forty-five minutes from Iquitos by motocarro or taxi on the Nauta road.',
  eat: 'Carried, or the restaurants along the Nauta road.'
},

'IQU-belen-market': {
  intro: [
    'The Mercado de Belén in Iquitos is the largest market in the Peruvian Amazon and the place to see what the river produces and what the forest is still used for. It sits at the edge of the floating quarter of the same name, and in high water the lower part is reached by canoe.',
    'The produce is not available anywhere else in Peru: paiche and dorado on the slabs, turtle, armoured catfish, suri grubs alive in bowls, camu camu, aguaje, cocona and copoazú, and a lane called Pasaje Paquito devoted entirely to medicinal plants, barks, resins and the prepared tonics made from them.',
    'It is crowded, wet and unsanitised, and some of what is sold is illegal: wild meat, protected species, turtle eggs. That is worth knowing and not buying. Going with a guide from one of the Iquitos agencies is advisable and makes the plant lane far more interesting.'
  ],
  see: [
    { n: 'Pasaje Paquito',
      d: 'A whole lane of medicinal plants, barks, resins and tonics, with the vendors able to explain each one.' },
    { n: 'The river fish',
      d: 'Paiche, dorado, gamitana and armoured catfish, several of them a metre or more.' },
    { n: 'The jungle fruit',
      d: 'Aguaje, camu camu, cocona, copoazú and a dozen others that do not travel out of the region.' },
    { n: 'The suri grubs',
      d: 'Palm weevil larvae sold live in bowls, eaten raw or grilled on skewers, which is a local staple.' },
    { n: 'Belén itself',
      d: 'The floating quarter beyond the market, where houses rise and fall several metres with the river.' },
    { n: 'What not to buy',
      d: 'Wild meat, turtle eggs and protected species are openly sold here and should be left alone.' }
  ],
  when: 'Year round. Early morning, which is when the boats land and the market is at full strength.',
  stay: 'Two hours.',
  move: 'A short motocarro ride from central Iquitos. Go with a guide.',
  eat: 'In the market itself, with juane and the fruit juices, which are the safest and best things on offer.'
},

'IQU-nauta-amazon': {
  intro: [
    'Nauta is a hundred kilometres south of Iquitos at the end of the only road out of the city, and it sits a few kilometres from the confluence where the Marañón and the Ucayali meet to form the Amazon proper.',
    'The two rivers carry different sediment loads and are visibly different colours, and the line between them runs for kilometres downstream before they mix. By Peruvian convention this junction is where the Amazon begins, which makes it a specific and visitable point on a river that otherwise has no beginning you can stand next to.',
    'Nauta itself is a small port town and the main jumping-off point for Pacaya-Samiria, with boats upriver into the reserve. The road from Iquitos passes Allpahuayo-Mishana and several roadside lakes, which makes the drive worth doing in daylight.'
  ],
  see: [
    { n: 'The confluence',
      d: 'Where the Marañón and the Ucayali meet, two visibly different waters running side by side for kilometres.' },
    { n: 'The port',
      d: 'Boats loading for Pacaya-Samiria and for the villages upriver, which is the town’s whole function.' },
    { n: 'The road from Iquitos',
      d: 'The only road out of the city, a hundred kilometres, passing reserves and lakes worth stopping at.' },
    { n: 'The market',
      d: 'Smaller than Belén but less overwhelming, with the same river fish and jungle produce.' },
    { n: 'Pacaya-Samiria access',
      d: 'Most community trips into the reserve start from here rather than from Iquitos.' },
    { n: 'The dolphins',
      d: 'Pink and grey river dolphins in the confluence, which are often visible from the bank.' }
  ],
  when: 'Year round. The high water season from December to May makes the confluence most dramatic.',
  stay: 'A night if going into the reserve, otherwise a day trip.',
  move: 'Two hours from Iquitos by colectivo or bus on the only road.',
  eat: 'River fish at the port restaurants, which is as fresh as it gets.'
},

'IQU-tamshiyacu-tahuayo': {
  intro: [
    'The Tamshiyacu-Tahuayo regional conservation area covers around four hundred and twenty thousand hectares south-east of Iquitos on the Tahuayo river, and it was created in 1991 largely to protect the red uakari monkey, which is found almost nowhere else.',
    'It has the highest recorded primate diversity in the Amazon: fourteen species in the reserve, which is more than any comparable area. The red uakari, with a bald crimson face and a short tail, lives in the flooded forest here and is the species most visitors come hoping to see.',
    'Access is four to six hours by boat from Iquitos, which keeps numbers low. The lodges work with the Tahuayo communities, who manage hunting zones under an agreement that has held since the 1990s, and the forest here is in noticeably better condition than the areas nearer the city.'
  ],
  see: [
    { n: 'The red uakari',
      d: 'A bald crimson-faced monkey of the flooded forest, which is the reason the reserve exists.' },
    { n: 'The primate list',
      d: 'Fourteen species, the highest recorded density in the Amazon, including saki, titi and pygmy marmoset.' },
    { n: 'The flooded forest',
      d: 'Worked by canoe in high water between December and May, which is when the uakari are easiest to find.' },
    { n: 'The canopy zipline',
      d: 'At the Tahuayo lodges, which gets you up into the level where most of the activity actually is.' },
    { n: 'The community management',
      d: 'Hunting zones agreed with the villages since the 1990s, which is why the wildlife is still here.' },
    { n: 'The distance',
      d: 'Four to six hours upriver from Iquitos, which is the main reason this reserve stays quiet.' }
  ],
  when: 'December to May for high water and the uakari. June to November for walking trails.',
  stay: 'Four to five nights.',
  move: 'Four to six hours by boat from Iquitos, arranged by the lodges.',
  eat: 'At the lodge: river fish, plantain and jungle fruit.'
},

'IQU-pilpintuwasi': {
  intro: [
    'Pilpintuwasi is a butterfly farm and animal rescue centre at Padre Cocha, twenty minutes by boat from Iquitos, founded by an Austrian, Gudrun Sperrer, in the 1990s. The name means house of butterflies in Quechua.',
    'The butterfly operation breeds around forty Amazonian species in a netted garden, from egg through caterpillar to release, and the explanation of the life cycle is the best part of the visit. The blue morpho and the owl butterfly are the ones everyone photographs.',
    'The rescue side holds animals confiscated from the illegal pet and bushmeat trade: woolly and spider monkeys, a jaguar, an anteater, ocelots, manatees and a tapir, most of which cannot be returned to the wild. It is a working rescue with real financial pressure, not a zoo, and the funding comes from the gate.'
  ],
  see: [
    { n: 'The butterfly garden',
      d: 'Around forty Amazonian species bred through the full cycle, with the blue morpho the showpiece.' },
    { n: 'The life cycle',
      d: 'Eggs, caterpillars and pupae on display with an explanation that is better than most museums manage.' },
    { n: 'The rescued primates',
      d: 'Woolly and spider monkeys taken from the pet trade, several of which move freely around the site.' },
    { n: 'Pedro the jaguar',
      d: 'Confiscated as a cub and unreleasable, in the largest enclosure on the site.' },
    { n: 'The anteater and tapir',
      d: 'Both rescued, both unusual to see at close range anywhere else.' },
    { n: 'Padre Cocha',
      d: 'The village the centre sits in, reached by boat, with a pottery tradition and a quiet riverfront.' }
  ],
  when: 'Year round. Closed Mondays. Mornings, when the butterflies are active.',
  stay: 'Two hours.',
  move: 'Twenty minutes by boat from Nanay port in Iquitos, then a short walk.',
  eat: 'Nothing on site. Padre Cocha has simple places, or back in Iquitos.'
},

'IQU-quistococha': {
  intro: [
    'Quistococha is a lake and park thirteen kilometres from Iquitos on the Nauta road, with a sandy beach called Tunchi Playa, a zoo of Amazonian animals and a fish hatchery, and it is where the city goes at weekends.',
    'The zoo holds the regional species: paiche in large tanks, manatees, jaguars, ocelots, tapirs, anacondas, caiman, macaws and the giant river turtles, most of them confiscated or bred on site. Standards have improved considerably over the past decade and the fish and manatee facilities are genuinely good.',
    'The lake is black water, warm and safe to swim in, with an artificial sand beach, pedal boats and a line of food stalls. It is not a wilderness experience and does not pretend to be one, but it is a good half day and the best place near Iquitos to see paiche at full size.'
  ],
  see: [
    { n: 'The paiche',
      d: 'Arapaima up to three metres in large tanks, which is the only reliable way to see one at full size.' },
    { n: 'The manatees',
      d: 'Amazonian manatees in a rehabilitation pool, which is the strongest part of the facility.' },
    { n: 'Tunchi Playa',
      d: 'An artificial sand beach on the black-water lake, warm and safe, which fills with Iquiteños at weekends.' },
    { n: 'The jaguars and ocelots',
      d: 'Confiscated animals, in the larger enclosures, which the park has improved over the past decade.' },
    { n: 'The giant river turtles',
      d: 'Bred on site, with hatchlings released into the Amazon as part of a recovery programme.' },
    { n: 'The food stalls',
      d: 'Along the lake, doing juane, grilled fish and chilled aguaje, which is half the reason locals come.' }
  ],
  when: 'Year round. Weekdays for the animals in peace, weekends for the atmosphere.',
  stay: 'Three hours.',
  move: 'Twenty-five minutes from Iquitos by motocarro or colectivo on the Nauta road.',
  eat: 'The stalls by the lake. Juane and grilled fish, cheap and good.'
}
};

/* Look-up used by the place page. */
function peGuide(id){ return PE_GUIDE[id] || null; }
function peGuideCount(){ return Object.keys(PE_GUIDE).length; }
