/* ===========================================================
   WHEN TO GO

   The planner takes travel dates. This turns those dates, plus
   wherever the trip actually goes, into the handful of things a
   person would want to have been told before they booked: that
   the month is the cold one, that half the country is on holiday
   that week, that a festival is on, that the rain starts then.

   Three sources, in descending order of how much they can be
   trusted and ascending order of how much they can say:

     1. Curated, below. Peak seasons, what the weather does, the
        festivals and closures that matter. Written per country,
        with region-specific notes where a country is too big for
        one answer. This is the part that knows that Rajasthan in
        May is a different proposition from Kerala in May.

     2. Nager.Date, live. Public holidays for each country the
        trip touches. A public holiday is the cheapest crowd
        forecast there is and the one people most often forget.

     3. Open-Meteo's archive, live. The actual temperature and
        rainfall over the trip's own dates across the last five
        years, averaged, for the place itself rather than for the
        country. Numbers beat adjectives, and a reader who is told
        "around 9°C, wet about one day in three" can decide for
        themselves whether that is cold.

   seasonNotes(trip) -> Promise of [ { tier, scope, title, text } ]

   Nothing here throws and nothing here blocks: the curated notes
   are returned first and the two live sources fill in behind
   them, so a planner with no signal still gets the useful half.
   =========================================================== */

/* Months are 1-12 throughout, because every date this reads comes
   out of an ISO string and converting back and forth to the
   zero-based month was the source of two bugs already. */

const SEASON = {

  /* ---------------- North America ---------------- */
  US: {
    peak:     { m: [6, 7, 8], line: 'School holidays. The national parks, the coasts and anywhere with a lake are at their busiest and their most expensive, and the popular parks want reservations months ahead.' },
    shoulder: { m: [4, 5, 9, 10], line: 'The best weeks in most of the country: warm days, thin crowds, and in late September and October the leaf colour moving south.' },
    low:      { m: [11, 12, 1, 2, 3], line: 'Quiet and cheap except around Thanksgiving, Christmas and spring break, when it is neither.' },
    weather: [
      { m: [12, 1, 2], name: 'Winter', line: 'Winter. The north and the mountain west are properly cold and snowed in; Florida, south Texas and southern California are at their most pleasant, which is why everyone goes.' },
      { m: [6, 7, 8], name: 'Summer heat', line: 'Summer. The desert southwest runs well over 38°C and is dangerous on an exposed trail after mid-morning; the southeast is humid with an afternoon thunderstorm most days.' }
    ],
    events: [
      { from: [11, 22], to: [11, 29], name: 'Thanksgiving week',
        line: 'The heaviest travel week of the American year. Flights and roads fill, and a lot of small businesses close for two days.' },
      { from: [12, 20], to: [1, 2], name: 'Christmas and New Year',
        line: 'Ski towns are at their peak and their priciest; cities empty out and many museums close on the two days themselves.' },
      { from: [7, 1], to: [7, 7], name: 'Independence Day',
        line: 'The 4th. Parades, fireworks and full campgrounds; book anywhere coastal or mountainous well ahead.' },
      { from: [6, 1], to: [11, 30], name: 'Atlantic hurricane season',
        line: 'The season runs June to November and peaks from mid-August to late September. It rarely spoils a trip, but travel insurance is worth more than usual on the Gulf and east coasts.',
        where: ['FL', 'LA', 'TX', 'MS', 'AL', 'GA', 'SC', 'NC', 'VA'] }
    ]
  },

  MX: {
    peak:     { m: [12, 1, 2, 3], line: 'Dry, warm and the high season on both coasts. Christmas and the whole of Semana Santa are the two weeks to book furthest ahead.' },
    shoulder: { m: [4, 5, 11], line: 'Still dry, noticeably cheaper, and hot in the lowlands by May.' },
    low:      { m: [6, 7, 8, 9, 10], line: 'The wet season, which in most of the country means a heavy afternoon downpour rather than a washed-out day. September is the wettest month and the quietest.' },
    weather: [
      { m: [12, 1, 2], name: 'Cold highland mornings', line: 'Mornings in the highlands are genuinely cold: Mexico City, San Cristóbal and the Bajío sit above 1,500m and drop close to freezing before dawn, while the afternoon is shirtsleeves.' },
      { m: [4, 5], name: 'The hottest weeks', line: 'The hottest weeks before the rain breaks. Yucatán ruins are brutal after eleven in the morning; go at opening.' },
      { m: [8, 9, 10], name: 'Hurricane season', line: 'Hurricane season on both coasts, with the Caribbean side most exposed from August to October.' }
    ],
    events: [
      { from: [10, 28], to: [11, 3], name: 'Día de Muertos',
        line: 'Oaxaca, Michoacán and Mexico City are extraordinary and completely full. Rooms in Oaxaca go six months ahead at several times the usual rate.',
        where: ['OAX', 'MIC', 'CDX'] },
      { from: [9, 14], to: [9, 17], name: 'Independence Day',
        line: 'El Grito on the night of the 15th fills every zócalo in the country, and the 16th is a public holiday.' },
      { from: [12, 11], to: [12, 13], name: 'Virgen de Guadalupe',
        line: 'Millions walk to the basilica in Mexico City. Roads into the north of the city are closed or crawling.',
        where: ['CDX'] },
      { from: [11, 1], to: [3, 31], name: 'Monarch butterflies',
        line: 'The colonies in the Michoacán and México state fir forests are occupied from November, and the best weeks are February and early March when it is warm enough for them to fly.',
        where: ['MIC', 'MOR'] },
      { from: [12, 15], to: [4, 15], name: 'Grey whales in Baja',
        line: 'The lagoons on the Pacific side of Baja California Sur hold calving grey whales, with February and March the surest weeks.',
        where: ['BCS'] }
    ]
  },

  CR: {
    peak:     { m: [12, 1, 2, 3, 4], line: 'The dry season, called verano here. Sunniest on the Pacific side, busiest everywhere, and Christmas through to Easter is when prices roughly double.' },
    shoulder: { m: [5, 6, 7, 8, 11], line: 'The green season either side of the heaviest rain: much cheaper, genuinely green, and the mornings are usually still clear. July and early August bring the veranillo, a drier spell in the middle of it.' },
    low:      { m: [9, 10], line: 'The wettest weeks on the Pacific side and the quietest of the year. The Caribbean coast works in reverse and September and October are among its better months.' },
    weather: [
      { m: [5, 6, 7, 8, 9, 10, 11], name: 'The green season', line: 'The green season. Mornings are typically clear and the rain arrives in the afternoon, so an early start still gets a full day.' },
      { m: [9, 10], name: 'Back roads', line: 'Roads on the Osa and the Nicoya back roads can be genuinely impassable without four-wheel drive.' }
    ],
    events: [
      { from: [7, 1], to: [10, 31], name: 'Turtle nesting on the Caribbean',
        line: 'Green turtles come ashore at Tortuguero from July, with August the heaviest month.',
        where: ['CAR'] },
      { from: [12, 1], to: [4, 30], name: 'Whales and quetzals',
        line: 'Humpbacks from the northern hemisphere are off the Pacific coast from December, and the quetzals are nesting in the cloud forest from February to May.' }
    ]
  },

  /* ---------------- South America ---------------- */
  PE: {
    peak:     { m: [6, 7, 8], line: 'The dry season in the Andes and the only reliable window for the Inca Trail and the high treks. Machu Picchu entry slots and trail permits sell out months in advance.' },
    shoulder: { m: [4, 5, 9, 10], line: 'The best value in the Andes: the rain has stopped or not yet started, the hills are still green, and the queues are shorter.' },
    low:      { m: [11, 12, 1, 2, 3], line: 'The Andean wet season. February is the wettest month and the Inca Trail closes for it entirely.' },
    weather: [
      { m: [6, 7, 8], name: 'Cold at altitude', line: 'Cold is the thing people underpack for. Cusco at 3,400m is pleasant by day and below freezing at night, and the altiplano colder still.' },
      { m: [6, 7, 8, 9], name: 'The coastal fog', line: 'Lima and the whole central coast sit under the garúa, a grey sea fog that can hold for weeks. The desert coast north of it stays sunny.' },
      { m: [12, 1, 2, 3], name: 'Landslide season', line: 'Landslides close the Machu Picchu train and the road to Choquequirao most years.' }
    ],
    events: [
      { from: [2, 1], to: [2, 28], name: 'The Inca Trail is closed',
        line: 'The classic trail closes for the whole of February for maintenance. The Salkantay and Lares routes stay open and are wet.',
        where: ['SAC', 'CUS'] },
      { from: [6, 20], to: [6, 30], name: 'Inti Raymi',
        line: 'Cusco at the winter solstice, and the busiest week of its year. Rooms and permits go very early.',
        where: ['CUS', 'SAC'] },
      { from: [2, 1], to: [2, 20], name: 'Carnaval de Puno',
        line: 'The Virgen de la Candelaria fills Puno with several weeks of dancing in early February.',
        where: ['TIT'] },
      { from: [5, 1], to: [11, 30], name: 'Condors at Colca',
        line: 'The Cruz del Cóndor is best in the dry months, early in the morning when the thermals start.',
        where: ['AQP'] }
    ]
  },

  /* ---------------- Europe ---------------- */
  IT: {
    peak:     { m: [6, 7, 8], line: 'Hot, full and expensive. Rome, Florence and Venice are at their worst for queues, and the coast is booked out by Italians as well as everyone else.' },
    shoulder: { m: [4, 5, 9, 10], line: 'The right time to go. Warm, long days, the cities workable and the hills green in spring or in harvest in autumn.' },
    low:      { m: [11, 12, 1, 2, 3], line: 'Cheap and quiet, with short days. Much of the coast and the lakes simply shuts; the cities are at their most liveable.' },
    weather: [
      { m: [12, 1, 2], name: 'Winter', line: 'The north is cold and often foggy in the Po valley; Sicily and the far south stay mild and green.' },
      { m: [7, 8], name: 'Summer heat', line: 'Over 35°C inland is normal, and the cities hold the heat overnight.' }
    ],
    events: [
      { from: [8, 10], to: [8, 20], name: 'Ferragosto',
        line: 'The country takes its holiday around the 15th. Family-run restaurants and whole shopping streets close for a fortnight, and the beaches take everybody.' },
      { from: [2, 1], to: [2, 28], name: 'Carnevale in Venice',
        line: 'Ten days before Lent, and the one time Venice is as full in winter as in summer.',
        where: ['VEN'] },
      { from: [7, 1], to: [7, 3], name: 'Palio di Siena',
        line: 'The 2nd of July and again on the 16th of August. Siena is unbookable for either.',
        where: ['TOS'] }
    ]
  },

  ES: {
    peak:     { m: [7, 8], line: 'Spain on holiday. The coasts are full, the inland cities are furnace-hot, and August empties Madrid of everyone who can leave.' },
    shoulder: { m: [4, 5, 6, 9, 10], line: 'The best months by a distance: warm, open and not yet overrun. September on the coast is still full summer sea.' },
    low:      { m: [11, 12, 1, 2, 3], line: 'Quiet and mild in the south, properly cold in the north and the central plateau.' },
    weather: [
      { m: [7, 8], name: 'Summer heat', line: 'Seville, Córdoba and the Guadalquivir valley regularly pass 40°C, and the afternoon is not for sightseeing.' },
      { m: [11, 12, 1, 2], name: 'The wet north', line: 'The green north, from Galicia round to the Basque country, is wet in winter; the Canaries are the one reliably warm corner.' }
    ],
    events: [
      { from: [8, 1], to: [8, 31], name: 'August closures',
        line: 'Madrid and Barcelona lose a good share of their restaurants for the month while the owners take their own holiday.' },
      { from: [3, 15], to: [3, 19], name: 'Las Fallas',
        line: 'Valencia burns its sculptures on the 19th after a week of daytime explosions. The city is full and very loud.',
        where: ['VLC'] },
      { from: [7, 6], to: [7, 14], name: 'San Fermín',
        line: 'Pamplona, the 6th to the 14th. Accommodation across Navarre goes a year ahead.',
        where: ['NAV', 'PVA'] }
    ]
  },

  FR: {
    peak:     { m: [7, 8], line: 'The French summer holiday. The south, the Atlantic coast and the Alps are full, Paris empties of Parisians, and prices on the coast roughly double.' },
    shoulder: { m: [4, 5, 6, 9, 10], line: 'The best of it. June and September give summer weather without the August crush, April has the blossom and the gardens, and September is harvest in the wine regions.' },
    low:      { m: [11, 12, 1, 2, 3], line: 'Paris and the cities are at their most civilised and their cheapest; the coast and much of the countryside is closed.' },
    weather: [
      { m: [12, 1, 2], name: 'Winter', line: 'Grey and damp over most of the north. The Alps have their snow and the Côte d\'Azur stays mild and bright.' },
      { m: [7, 8], name: 'Summer heat', line: 'Hot and dry in the south, pleasant in the north, with heatwaves increasingly common in cities with no air conditioning.' }
    ],
    events: [
      { from: [8, 1], to: [8, 25], name: 'Les grandes vacances',
        line: 'Family-run restaurants and small shops close for two or three weeks, most often in August. Worth checking before counting on a particular place.' },
      { from: [7, 13], to: [7, 15], name: 'Bastille Day',
        line: 'The 14th. Fireworks everywhere, a military parade down the Champs-Élysées, and most things shut.' },
      { from: [6, 25], to: [8, 10], name: 'Lavender in Provence',
        line: 'Valensole flowers from about the last week of June and is usually cut by the third week of July; Sault, which is higher, runs two or three weeks later.',
        where: ['PRO'] },
      { from: [5, 10], to: [5, 25], name: 'Cannes and Monaco',
        line: 'The film festival and then the Grand Prix put the whole Riviera under pressure for a fortnight in May.',
        where: ['COT', 'PRO'] }
    ]
  },

  PT: {
    peak:     { m: [7, 8], line: 'The Algarve is full and Lisbon and Porto are hot and busy. August brings the emigrant Portuguese home as well, which fills the north.' },
    shoulder: { m: [4, 5, 6, 9, 10], line: 'The sweet spot. Warm, long evenings, the sea swimmable from June, and the cities still walkable.' },
    low:      { m: [11, 12, 1, 2, 3], line: 'Mild by European standards and genuinely cheap, but Atlantic and wet, especially in the north.' },
    weather: [
      { m: [6, 7, 8, 9], name: 'The nortada', line: 'The nortada, a stiff northerly, gets up most afternoons on the west coast and takes the edge off the heat and off the beach.' },
      { m: [12, 1, 2], name: 'A cold Atlantic', line: 'The Atlantic is cold all year here because of the upwelling, around 15°C even in summer, and colder now. Madeira is the warm exception.' }
    ],
    events: [
      { from: [6, 12], to: [6, 30], name: 'Santos Populares',
        line: 'Lisbon on the night of the 12th and Porto on the 23rd: sardines, street parties and no sleep anywhere near the old quarters.',
        where: ['LIS', 'POR'] },
      { from: [10, 1], to: [3, 31], name: 'The big waves at Nazaré',
        line: 'The canyon focuses Atlantic swell into the biggest surfable waves in the world, and the season runs from October to March.',
        where: ['CEN'] }
    ]
  },

  IS: {
    peak:     { m: [6, 7, 8], line: 'The midnight sun, every road open and every price at its highest. The highland F-roads only open properly in late June or July.' },
    shoulder: { m: [5, 9], line: 'Long days, a fraction of the traffic, and in September the first of the aurora with the roads still easy.' },
    low:      { m: [10, 11, 12, 1, 2, 3, 4], line: 'Dark, cheap and spectacular, with the aurora at its best and the interior shut. December daylight is about four hours.' },
    weather: [
      { m: [11, 12, 1, 2], name: 'Winter', line: 'Not as cold as people expect, around freezing on the coast, but the wind and the horizontal rain are what make it hard. Roads close at short notice.' },
      { m: [6, 7], name: 'The midnight sun', line: 'It does not get properly dark at all, which is wonderful and makes sleeping difficult. Take a mask.' }
    ],
    events: [
      { from: [9, 15], to: [4, 15], name: 'Aurora season',
        line: 'Dark enough for the northern lights from the middle of September to the middle of April. It needs a clear sky and patience more than it needs a big storm.' },
      { from: [6, 20], to: [6, 24], name: 'The solstice',
        line: 'Twenty-one hours of sun and no real night at all for the week either side.' }
    ]
  },

  /* ---------------- Africa ---------------- */
  MA: {
    peak:     { m: [3, 4, 5, 9, 10], line: 'Spring and autumn, when the imperial cities are warm rather than hot and the mountains are walkable. Easter week and the autumn half-term fill Marrakesh.' },
    shoulder: { m: [11, 12, 1, 2], line: 'Cool, clear and quiet. Good for the cities and the coast, and cold at night in the Atlas and the desert. Christmas and New Year are the one busy fortnight in it.' },
    low:      { m: [6, 7, 8], line: 'Very hot inland. Marrakesh and Fez run past 40°C and the desert is unbearable by day, though the Atlantic coast stays comfortable.' },
    weather: [
      { m: [12, 1, 2], name: 'Snow and cold nights', line: 'The High Atlas passes carry snow and can close. Desert nights drop close to freezing, which is the thing nobody packs for.' },
      { m: [6, 7, 8], name: 'The chergui', line: 'The chergui, a dry wind off the Sahara, can push coastal temperatures up by ten degrees for a few days at a time.' }
    ],
    events: [
      { from: [5, 1], to: [5, 31], name: 'Rose harvest in the Dadès',
        line: 'The valley at Kelaat M\'Gouna is picked through May and holds its festival in the middle of the month.',
        where: ['DAD'] },
      { from: [6, 1], to: [6, 10], name: 'Gnaoua in Essaouira',
        line: 'Four days of music in late June that fill the town completely.',
        where: ['ESS'] }
    ]
  },

  EG: {
    peak:     { m: [10, 11, 12, 1, 2, 3], line: 'The season. Warm rather than hot in Luxor and Aswan, perfect on the Red Sea, and Christmas and New Year are the two weeks to book earliest.' },
    shoulder: { m: [4, 9], line: 'Hot but manageable, and noticeably cheaper than the middle of the season.' },
    low:      { m: [5, 6, 7, 8], line: 'Luxor and Aswan pass 42°C and the tombs are punishing by mid-morning. Prices drop by half and the Red Sea stays bearable with a sea breeze.' },
    weather: [
      { m: [12, 1, 2], name: 'Winter', line: 'Cairo and the Delta are mild by day and cool at night; the desert drops sharply after dark and Sinai nights are cold.' },
      { m: [3, 4, 5], name: 'The khamsin', line: 'The khamsin season: a dry southerly that lifts sand, drops visibility and occasionally grounds flights for a day.' }
    ],
    events: [
      { from: [2, 20], to: [2, 24], name: 'The sun on Abu Simbel',
        line: 'On the 22nd of February and again on the 22nd of October the sun reaches into the sanctuary. Both dates are very busy.',
        where: ['ASW'] },
      { from: [10, 20], to: [10, 24], name: 'The sun on Abu Simbel',
        line: 'The autumn alignment, on the 22nd of October, with the same crowds as the February one.',
        where: ['ASW'] }
    ]
  },

  /* ---------------- Asia ---------------- */
  TH: {
    peak:     { m: [11, 12, 1, 2], line: 'The cool, dry season and the busiest months of the year. Christmas and New Year on the islands are booked out and priced accordingly, and the whole country is pleasant.' },
    shoulder: { m: [3, 4, 10], line: 'Hotter or wetter than the peak but much better value, with the sights far quieter.' },
    low:      { m: [5, 6, 7, 8, 9], line: 'The green season. Rain in heavy bursts rather than all day, the lowest prices of the year, and the gulf islands at their best while the Andaman gets the monsoon.' },
    weather: [
      { m: [3, 4, 5], name: 'The hot season', line: 'April is the hottest month in the country, regularly past 40C in the central plain, and the open ruin sites at Ayutthaya and Sukhothai are punishing after about ten in the morning.' },
      { m: [2, 3, 4], name: 'The burning season', line: 'Stubble and forest burning fills the northern valleys with smoke from February to April, and Chiang Mai regularly tops the world air-quality tables. Nobody mentions this when recommending the cool season.',
        where: ['CHM', 'CRI', 'MHS', 'SUK'] },
      { m: [5, 6, 7, 8, 9, 10], name: 'Southwest monsoon on the Andaman', line: 'Heavy rain and real swell on the west coast, with the Similan and Surin marine parks closed outright from about mid-May to mid-October. The gulf islands are dry.',
        where: ['PHU', 'KRB', 'TRG'] },
      { m: [10, 11, 12], name: 'Northeast monsoon on the gulf', line: 'November is the wettest month on Samui and Pha Ngan and boats are cancelled in a blow, which is exactly when the Andaman is drying out.',
        where: ['SAM', 'HUA', 'PAT', 'CHG'] }
    ],
    events: [
      { from: [4, 11], to: [4, 17], name: 'Songkran',
        line: 'Thai new year, and a nationwide water fight for three days. Banks and many businesses close, long-distance transport fills, and anything electronic needs a dry bag.' },
      { from: [11, 1], to: [11, 20], name: 'Loi Krathong and Yi Peng',
        line: 'The November full moon, when floats go onto every waterway. In Chiang Mai it coincides with Yi Peng and the lanterns, and every bed in the city goes months ahead.',
        where: ['CHM', 'CRI', 'SUK'] },
      { from: [9, 25], to: [10, 20], name: 'The Vegetarian Festival',
        line: 'Nine days observed hardest in Phuket, with street processions that involve a degree of self-mortification visitors are not always prepared for, and excellent meat-free food everywhere.',
        where: ['PHU'] }
    ]
  },

  VN: {
    peak:     { m: [12, 1, 2, 3], line: 'The dry months in the south and the cool, clear ones in the north. Christmas, New Year and Tet are the three weeks to book furthest ahead.' },
    shoulder: { m: [4, 10, 11], line: 'Spring and autumn in the north, which are the best weeks there, though the centre is wet in October and November.' },
    low:      { m: [5, 6, 7, 8, 9], line: 'Hot and wet almost everywhere, with the southern downpour arriving most afternoons and the northern terraces at their greenest.' },
    weather: [
      { m: [9, 10, 11, 12], name: 'The central wet season', line: 'The thing that catches everyone out: Hue and Hoi An get their rain when the north and the south are dry. October and November are the wettest months of the year here, with flooding in the Hoi An old town most years.',
        where: ['QBI', 'HUE', 'DNG', 'QNH'] },
      { m: [12, 1, 2], name: 'The northern winter', line: 'Hanoi drops to around ten degrees and sits under grey drizzle, Sapa and Ha Giang go close to freezing and occasionally see snow, and almost nothing is heated.',
        where: ['HAN', 'HAG', 'HAL', 'SAP', 'NBI'] },
      { m: [6, 7, 8, 9, 10, 11], name: 'Typhoon season', line: 'Storms track south through the season and the centre takes the worst of it in September and October. Landfall closes Ha Long Bay cruises and the Phu Quoc and Con Dao ferries for days at a time.' },
      { m: [9, 10], name: 'The rice harvest', line: 'The northern terraces are gold for about three weeks from the middle of September, which is the narrow window every photograph of Sapa and Mu Cang Chai is taken in.',
        where: ['SAP', 'HAG'] }
    ],
    events: [
      { from: [1, 20], to: [2, 20], name: 'Tet',
        line: 'The lunar new year, and the one week the country stops. Transport sells out weeks ahead, a great many businesses close for three to five days, and prices rise. The exact date moves between late January and mid-February.' },
      { from: [2, 1], to: [8, 31], name: 'The Phong Nha cave season',
        line: 'The expedition caves, Son Doong and Hang En among them, run only from February to August. The river caves flood and close when the water is high, usually September to November.',
        where: ['QBI'] },
      { from: [4, 30], to: [5, 3], name: 'Reunification Day and Labour Day',
        line: 'Two public holidays back to back at the end of April, which the country travels for. Domestic flights and beach hotels fill.' }
    ]
  },

  KR: {
    peak:     { m: [4, 5, 10], line: 'Blossom in April, green hills in May and the autumn colour in October, which are the three things Koreans themselves travel for. Mountain parks and Jeju book out.' },
    shoulder: { m: [3, 6, 9, 11], line: 'Either side of the best weeks: cheaper, quieter and still good, with the first or last of the colour.' },
    low:      { m: [12, 1, 2, 7, 8], line: 'Deep winter and the hot, wet middle of summer. The ski resorts are the winter exception and are themselves at their peak.' },
    weather: [
      { m: [12, 1, 2], name: 'Winter', line: 'Cold, dry and often brilliantly clear, with real snow in Gangwon and on the east coast. The wind comes off the Asian landmass and makes it feel colder than the number.' },
      { m: [3, 4, 5], name: 'Yellow dust', line: 'Spring brings sand off the Gobi and the north China plain, and the west of the country can sit under it for days. It is the one air-quality fact that changes what you do on a given morning.' },
      { m: [6, 7], name: 'Jangma, the rainy season', line: 'A stationary front sits over the peninsula from about the end of June to late July and delivers a third of the annual rain. National park trails close for landslide risk and the closures are enforced.' },
      { m: [7, 8], name: 'Summer heat', line: 'Hot and very humid, past 35C in the cities with little relief at night. Everyone who can leaves for the coast or the mountains.' }
    ],
    events: [
      { from: [3, 20], to: [4, 15], name: 'Cherry blossom',
        line: 'The front moves north: Jeju from about the third week of March, Busan and the south coast a few days later, Seoul around the 5th to the 10th of April. Full bloom lasts roughly a week in any one place.' },
      { from: [10, 10], to: [11, 10], name: 'Autumn colour',
        line: 'The other front, running the other way: Seoraksan from the last week of September, the central mountains through October, the southern parks in the first ten days of November. The mountain parks are at their busiest of the year.' },
      { from: [9, 10], to: [10, 10], name: 'Chuseok',
        line: 'The harvest holiday, on the eighth lunar month’s full moon. Three days when the country travels home, trains sell out weeks ahead and many restaurants close, though the palaces open free.' },
      { from: [1, 20], to: [2, 20], name: 'Seollal',
        line: 'The lunar new year. Three days of closures and full transport, with the same pattern as Chuseok.' }
    ]
  },

  TR: {
    peak:     { m: [4, 5, 9, 10], line: 'The two windows worth building a trip around. The coast is warm without being hot, the plateau is green and full of wildflowers in spring and clear in autumn, and the ancient sites are walkable at midday.' },
    shoulder: { m: [6, 11], line: 'June is already hot on the coast and still pleasant inland; November is wet and quiet with empty ruins and good prices.' },
    low:      { m: [7, 8, 12, 1, 2, 3], line: 'High summer, when the southeast is unusable in the afternoon and the coast is at its most expensive, and deep winter, when the eastern passes close and many coastal hotels shut.' },
    weather: [
      { m: [6, 7, 8, 9], name: 'Southeastern heat', line: 'Şanlıurfa, Diyarbakır and the Euphrates towns pass 40C through July and August and 45C happens. The day runs early and late and the afternoon is lost, which is also how everyone who lives there does it.',
        where: ['SNL', 'VAN'] },
      { m: [11, 12, 1, 2, 3, 4], name: 'Snow on the plateau', line: 'The eastern plateau sits near two thousand metres and holds lying snow from November into May. The Nemrut crater rim, the upper Kaçkar valleys and several of the Georgian churches are simply unreachable for months.',
        where: ['VAN', 'KAC', 'CAP', 'ANK', 'KON', 'TRZ'] },
      { m: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12], name: 'The Black Sea rains', line: 'Rize and the eastern Black Sea coast get rain in every month of the year, more than two metres of it annually, which is why the hills behind are the greenest part of the country and why tea grows there.',
        where: ['TRZ', 'BLK', 'KAC'] },
      { m: [7, 8], name: 'The meltem', line: 'The summer northerly down the Aegean, which blows most afternoons from July and is the reason the sailing season is when it is and the reason the beaches there are cooler than the Mediterranean ones.',
        where: ['IZM', 'BOD'] },
      { m: [3, 4, 5, 10, 11], name: 'Saharan dust', line: 'Dust off North Africa reaches the southern coasts several times a year in spring and autumn, turning the sky milky and taking the edge off the heat.',
        where: ['ANT', 'ALY', 'SNL'] }
    ],
    events: [
      { from: [6, 25], to: [7, 10], name: 'Kırkpınar',
        line: 'The oil wrestling at Edirne, held since the fourteenth century, over three days at the end of June or the start of July. Beds in the town go months ahead.',
        where: ['THR'] },
      { from: [12, 7], to: [12, 17], name: 'The Mevlâna festival',
        line: 'Ten days to the 17th of December, the anniversary of Rumi’s death, when Konya fills and the sema is performed nightly.',
        where: ['KON'] },
      { from: [6, 15], to: [9, 15], name: 'Aspendos opera',
        line: 'Opera and ballet in the Roman theatre through the summer, which is the best use anybody has found for a two-thousand-year-old stage.',
        where: ['ANT'] },
      { from: [4, 1], to: [10, 31], name: 'The balloon season',
        line: 'Cappadocia flies all year but the reliable months are April to June and September to October. Flights go at first light and are grounded for wind, which cancels roughly one morning in five, so a single morning is not a plan.',
        where: ['CAP'] },
      { from: [3, 1], to: [4, 10], name: 'Ramadan',
        line: 'The dates move about eleven days earlier each year. Mosques are fuller, the evening meal empties the streets at sunset and fills them an hour later, and many restaurants outside the tourist districts do not open during the day.' }
    ]
  },

  ID: {
    peak:     { m: [7, 8], line: 'The height of the dry season across Java, Bali and Nusa Tenggara, and the European and Australian holidays at once. The weather is the best of the year and so are the prices, in the wrong direction.' },
    shoulder: { m: [4, 5, 6, 9, 10], line: 'The best value in the country. The rain has stopped, the landscape is still green from it, and the July crowds have either not arrived or have gone. Raja Ampat is at its best from October.' },
    low:      { m: [11, 12, 1, 2, 3], line: 'The wet season across most of the archipelago. Cheap, green and quiet, with afternoon rain most days, cancelled small boats and volcano summits in cloud. Christmas and new year are the expensive exception.' },
    weather: [
      { m: [11, 12, 1, 2, 3], name: 'The northwest monsoon', line: 'The main wet season for Java, Bali, Nusa Tenggara and the southern islands. Expect a clear morning, cloud building through midday and a heavy hour or two in the afternoon rather than all-day rain.',
        where: ['JKT', 'BAN', 'WJV', 'CJV', 'YOG', 'EJV', 'BLI', 'LBK', 'FLO', 'NTT'] },
      { m: [9, 10, 11, 12, 1, 2, 3, 4], name: 'Sumatra’s longer wet season', line: 'The national rule does not hold here. Aceh and North Sumatra are wet from September, and the west coast of Sumatra and Kalimantan get rain across far more of the year than Java does.',
        where: ['ACE', 'NSU', 'WSU', 'RIA', 'KAL'] },
      { m: [5, 6, 7, 8], name: 'The reverse monsoon in Maluku', line: 'The single most misunderstood thing about travelling in Indonesia: while Java and Bali are dry, Maluku is in its wet season. Banda and Ambon are at their best from September to April.',
        where: ['MAL'] },
      { m: [7, 8, 9, 10], name: 'The haze', line: 'Peat and plantation fires in Sumatra and Kalimantan from July into October. In a dry year the smoke closes airports in Pekanbaru, Pontianak and Palembang and pushes the air quality into the hundreds.',
        where: ['RIA', 'SSU', 'KAL', 'LPG', 'NSU'] },
      { m: [7, 8, 9], name: 'Wind in Raja Ampat', line: 'Swell and wind come up in Papua from July to September and most liveaboards move elsewhere. The season there runs October to April, which is the opposite of Komodo’s.',
        where: ['PAP'] },
      { m: [6, 7, 8], name: 'Cold on the high cones', line: 'Nobody packs a fleece for the tropics. The Bromo viewpoint at two thousand four hundred metres is around five degrees before dawn, Ijen is colder, and the Rinjani crater rim in the small hours is close to freezing with wind on it.',
        where: ['EJV', 'CJV', 'LBK'] }
    ],
    events: [
      { from: [3, 1], to: [3, 31], name: 'Nyepi',
        line: 'The Balinese new year, one day in March, and not like any other public holiday anywhere: nobody goes outside, Denpasar airport closes for twenty-four hours, lights stay off and hotel guests stay on the property. Check your dates against it before booking a flight.',
        where: ['BLI'] },
      { from: [5, 1], to: [5, 31], name: 'Waisak at Borobudur',
        line: 'The Buddha’s birthday, on the May full moon, with monks walking from Mendut to Borobudur and lanterns released at night. Ticketed, and it sells out.',
        where: ['YOG'] },
      { from: [3, 10], to: [4, 20], name: 'Ramadan and Eid',
        line: 'Indonesia has the largest Muslim population of any country. Many restaurants outside the tourist areas close until sunset, and the Eid holiday at the end is the biggest movement of people in the country, with no seat on any train, bus or ferry.' },
      { from: [2, 1], to: [3, 15], name: 'Pasola',
        line: 'The Sumba spear-throwing festival on horseback, held in February and March when the nyale sea worms arrive, and timed by priests rather than by a calendar.',
        where: ['NTT'] },
      { from: [7, 1], to: [8, 31], name: 'Toraja funeral season',
        line: 'The season for the big ceremonies, which run for days and involve the slaughter of buffalo. They are open to visitors who come with a local contact and a gift rather than a camera.',
        where: ['SSW'] },
      { from: [5, 1], to: [9, 30], name: 'The surf season',
        line: 'The southwest swell runs from May to September, which is when the west coast of Bali, the Mentawais and south Lombok all work.',
        where: ['BLI', 'LBK', 'WSU'] }
    ]
  },

  CN: {
    peak:     { m: [4, 5, 9, 10], line: 'Spring and autumn, and autumn is the better of the two: dry, clear, comfortable, with the colour coming down through October. The first week of October is the exception and is the worst week of the year to travel.' },
    shoulder: { m: [3, 6, 11], line: 'Either side of the good weeks. March is cold and clear in the north, June is hot and wet in the south, November is crisp and quiet almost everywhere.' },
    low:      { m: [7, 8, 12, 1, 2], line: 'High summer, which is hot, wet and in typhoon season on the coast, and deep winter, when the north is below freezing and the Yangtze cities are damp and cold indoors. Spring Festival sits in the middle of it.' },
    weather: [
      { m: [11, 12, 1, 2, 3], name: 'The heating line', line: 'North of the Qinling mountains and the Huai river, buildings have municipal central heating, switched on about the middle of November and off in the middle of March. South of it they do not, which is why Shanghai and Chengdu in January can feel colder indoors than Beijing.' },
      { m: [12, 1, 2], name: 'Northern winter air', line: 'Still air under a cold high over the north China plain builds particulates for days at a stretch, clearing the day after a front comes through. Far better than a decade ago and still worth checking before committing a day to a view.',
        where: ['BJS', 'TJN', 'HEB', 'SXI', 'HEN', 'SDG', 'SHX'] },
      { m: [3, 4, 5], name: 'Gobi sand', line: 'Sand off the Mongolian steppe reaches Beijing and the north most springs, and in a bad year turns the sky orange for a day or two. Coarse dust rather than smog, and it clears as soon as the wind changes.',
        where: ['BJS', 'TJN', 'HEB', 'NMG', 'NXA', 'GSU'] },
      { m: [6, 7, 8, 9, 10], name: 'Typhoons', line: 'The southeast coast takes storms from June into October, with the peak from late July to the middle of September. A signal eight in Hong Kong or a red alert on the mainland closes the ferries and most of the flights for a day.',
        where: ['HAI', 'GDG', 'FUJ', 'ZHJ', 'HKG', 'MAC', 'GXI', 'SHA'] },
      { m: [6, 7, 8], name: 'The Yangtze summer', line: 'Nanjing, Wuhan and Chongqing at thirty-six degrees with the humidity to match are the hardest work in the country. The gardens of Suzhou and the mountain sites are both better in any other season.',
        where: ['JSU', 'ANH', 'HUB', 'HUN', 'CQG', 'SHA', 'ZHJ', 'JXI'] },
      { m: [5, 6, 7, 8, 9], name: 'The plateau window', line: 'The only easy season above three thousand metres: warm days, cold nights, every pass open and the grassland at its greenest. Also the one time rain closes the dirt roads in western Sichuan and Qinghai.',
        where: ['XZG', 'QHI', 'SCH', 'GSU', 'YUN'] },
      { m: [6, 7, 8], name: 'Desert heat', line: 'Turpan sits a hundred and fifty metres below sea level and is the hottest place in China, past forty-five degrees in July. The Silk Road sites work far better in May or September.',
        where: ['XJG', 'GSU', 'NXA'] }
    ],
    events: [
      { from: [10, 1], to: [10, 7], name: 'Golden Week',
        line: 'The first seven days of October, and the single worst time to be at any famous site in China. Trains are full, prices roughly double and the queue at the Forbidden City is measured in hours. The weather, annoyingly, is the best of the year.' },
      { from: [1, 21], to: [2, 28], name: 'Spring Festival',
        line: 'The lunar new year. The date moves between late January and the middle of February and the travel rush around it runs about forty days, with hundreds of millions of journeys in it. Museums and restaurants shut for several days, the cities empty and the countryside fills.' },
      { from: [5, 1], to: [5, 5], name: 'The May holiday',
        line: 'Five days at the start of May, busy in the same way as October though for less time. Worth planning around rather than cancelling a trip for.' },
      { from: [1, 5], to: [2, 28], name: 'The Harbin ice festival',
        line: 'Full-size buildings carved from blocks cut out of the Songhua and lit from inside, open from the start of January to the end of February. Minus twenty-five is an ordinary evening for it.',
        where: ['HLJ'] },
      { from: [3, 20], to: [4, 20], name: 'Blossom',
        line: 'A fortnight at most in any one place. The plum comes first, then the peach and the cherry, moving north through late March and April.' },
      { from: [10, 10], to: [11, 15], name: 'Autumn colour',
        line: 'Through October from the north and the high ground down, into the first half of November in the Yangtze valley. Jiuzhaigou, Bipenggou and the Beijing hills are the three everyone goes for.' },
      { from: [1, 1], to: [12, 31], name: 'Tibet permits',
        line: 'Any foreign visitor to Tibet needs a Tibet Travel Permit, arranged in advance through an agency with a fixed itinerary and a guide. Allow two to three weeks, and more paperwork again for Everest and Kailash. Permits are usually suspended around early March.',
        where: ['XZG'] }
    ]
  },

  IN: {
    peak:     { m: [11, 12, 1, 2], line: 'The cool, dry months and the right time for almost the whole country. Christmas and New Year in Rajasthan, Goa and Kerala are booked out and priced accordingly.' },
    shoulder: { m: [3, 10], line: 'Warming up or drying out, with the sights far quieter than in the peak.' },
    low:      { m: [4, 5, 6, 7, 8, 9], line: 'The hot months and then the southwest monsoon. April and May are punishing on the plains, and from June travel is slower and some hill roads close, though the Western Ghats and Kerala are at their greenest and cheapest.' },
    weather: [
      { m: [4, 5, 6], name: 'Pre-monsoon heat', line: 'The pre-monsoon heat. The north Indian plains, Rajasthan and Madhya Pradesh regularly pass 45°C, which is dangerous rather than merely uncomfortable.' },
      { m: [12, 1], name: 'Cold and smog in the north', line: 'Delhi and the north get genuinely cold at night and sit under heavy smog through December and January, with flights and trains delayed by fog.' },
      { m: [6, 7, 8, 9], name: 'The monsoon', line: 'The monsoon reaches Kerala around the start of June and the north by early July; Ladakh and the rain shadow behind the Himalaya stay dry and are at their best.' }
    ],
    events: [
      { from: [10, 15], to: [11, 15], name: 'Diwali',
        line: 'The date moves with the lunar calendar and usually falls between mid-October and mid-November. Trains sell out weeks ahead, cities are loud and smoky for three nights, and much of the country closes for two days.' },
      { from: [3, 1], to: [3, 31], name: 'Holi',
        line: 'One day in March, and the whole country throws colour. Wear something you will not miss and expect everything to shut.' },
      { from: [6, 1], to: [9, 30], name: 'Monsoon',
        line: 'Expect a few hours of heavy rain most days rather than constant rain, and build slack into any road journey in the hills.' }
    ]
  },

  JP: {
    peak:     { m: [3, 4, 10, 11], line: 'Cherry blossom and autumn leaves, which are the two weeks everybody wants. Kyoto is at its limit in both, and hotels go six months ahead.' },
    shoulder: { m: [5, 6, 9], line: 'Quieter and still good, with the June rains the one thing to plan around.' },
    low:      { m: [1, 2, 7, 8, 12], line: 'Deep winter and high summer. The ski resorts are the exception in winter and are themselves at their peak.' },
    weather: [
      { m: [7, 8], name: 'Summer heat', line: 'Hot and very humid in the cities, over 35°C with little relief at night. Hokkaido and the mountains are the escape.' },
      { m: [6, 7], name: 'Tsuyu, the rainy season', line: 'Tsuyu, the rainy season, runs through June into mid-July everywhere except Hokkaido.' },
      { m: [8, 9], name: 'Typhoon season', line: 'Typhoon season peaks in August and September and will occasionally stop the trains for a day.' },
      { m: [12, 1, 2], name: 'Winter snow', line: 'The Sea of Japan side gets extraordinary snow while Tokyo stays dry and cold and sunny.' }
    ],
    events: [
      { from: [4, 29], to: [5, 5], name: 'Golden Week',
        line: 'Four public holidays in a row and the single worst week of the year to move around Japan. Trains, hotels and flights all go months ahead.' },
      { from: [8, 11], to: [8, 17], name: 'Obon',
        line: 'The country travels home. The shinkansen is standing room, and many small businesses close for the week.' },
      { from: [12, 29], to: [1, 3], name: 'New Year',
        line: 'The biggest holiday of the year. Shrines are packed on the first three days and a great many restaurants and museums close.' },
      { from: [3, 20], to: [4, 15], name: 'Cherry blossom',
        line: 'The front moves north: Kyushu from about the third week of March, Tokyo and Kyoto at the start of April, Tohoku and Hokkaido into May. Full bloom lasts about a week and the forecast only firms up a fortnight ahead.' },
      { from: [11, 10], to: [12, 5], name: 'Autumn leaves',
        line: 'Kyoto\'s colour peaks in the last ten days of November most years, and the temple gardens are as full then as they are in blossom season.' }
    ]
  }
};

/* ---------- the shape of the answer ----------

   tier  'warn' | 'note' | 'good'  — how it is drawn
   scope the country or region the note is about
   title a few words
   text  one or two sentences                                  */

function snNote(tier, scope, title, text){
  return { tier: tier, scope: scope, title: title, text: text };
}

/* Does an ISO window overlap a month-day window, allowing for one
   that wraps the new year (hurricane season does not, Japanese New
   Year does)? Compared on day-of-year rather than on dates so that
   a curated window needs no year on it. */
function snOverlaps(startISO, endISO, from, to){
  const mdKey = (m, d) => m * 100 + d;
  const a = new Date(startISO + 'T00:00:00Z'), b = new Date(endISO + 'T00:00:00Z');
  if (isNaN(a) || isNaN(b)) return false;

  /* Walk the trip a day at a time. A trip is days or weeks, so this
     is a handful of iterations, and it is the one version of this
     comparison that is obviously correct for a window that wraps
     the year end. A trip longer than 400 days is a data error
     rather than a holiday. */
  const lo = mdKey(from[0], from[1]), hi = mdKey(to[0], to[1]);
  const wraps = hi < lo;
  for (let t = a.getTime(), n = 0; t <= b.getTime() && n < 400; t += 86400000, n++){
    const d = new Date(t);
    const k = mdKey(d.getUTCMonth() + 1, d.getUTCDate());
    if (wraps ? (k >= lo || k <= hi) : (k >= lo && k <= hi)) return true;
  }
  return false;
}

/* Every month the trip touches, 1-12. */
function snMonths(startISO, endISO){
  const a = new Date(startISO + 'T00:00:00Z'), b = new Date(endISO + 'T00:00:00Z');
  const out = [];
  if (isNaN(a) || isNaN(b)) return out;
  for (let t = a.getTime(), n = 0; t <= b.getTime() && n < 400; t += 86400000, n++){
    const m = new Date(t).getUTCMonth() + 1;
    if (out.indexOf(m) === -1) out.push(m);
  }
  return out;
}

const SN_MONTH = ['', 'January', 'February', 'March', 'April', 'May', 'June',
  'July', 'August', 'September', 'October', 'November', 'December'];

function snMonthList(ms){
  const names = ms.map(m => SN_MONTH[m]);
  if (names.length === 1) return names[0];
  if (names.length === 2) return names[0] + ' and ' + names[1];
  return names.slice(0, -1).join(', ') + ' and ' + names[names.length - 1];
}

/* Which countries and regions a trip actually visits. */
function snWhere(trip){
  const ccs = [], regions = {};
  const seen = {};
  const add = sid => {
    const base = (typeof atlasBaseId === 'function') ? atlasBaseId(sid) : String(sid).split('#')[0];
    if (!base || seen[base]) return;
    seen[base] = 1;
    const p = (typeof atlasPlaceGet === 'function') ? atlasPlaceGet(base) : null;
    if (!p) return;
    if (ccs.indexOf(p.cc) === -1) ccs.push(p.cc);
    (regions[p.cc] = regions[p.cc] || []);
    if (regions[p.cc].indexOf(p.abbr) === -1) regions[p.cc].push(p.abbr);
  };
  (trip.days || []).forEach(d => (d.stops || []).forEach(add));
  (trip.ideas || []).forEach(add);
  return { ccs: ccs, regions: regions };
}

/* A curated entry that names regions only applies if the trip goes
   to one of them. An entry that names none applies countrywide. */
function snApplies(entry, regionsHere){
  if (!entry.where || !entry.where.length) return true;
  return entry.where.some(r => regionsHere.indexOf(r) !== -1);
}

/* ---------- the curated half, which needs no network ---------- */

function seasonCurated(trip){
  const out = [];
  if (!trip || !trip.start) return out;
  const start = trip.start, end = trip.end || trip.start;
  const months = snMonths(start, end);
  if (!months.length) return out;

  const where = snWhere(trip);
  if (!where.ccs.length) return out;

  const many = where.ccs.length > 1;

  where.ccs.forEach(cc => {
    const S = SEASON[cc];
    if (!S) return;
    const country = (typeof atlasCountry === 'function' && atlasCountry(cc))
      ? atlasCountry(cc).name : cc;
    const regionsHere = where.regions[cc] || [];
    const scope = many ? country : '';

    /* 1. peak, shoulder or low. Take whichever tier covers most of
       the months the trip actually touches, so a trip that straddles
       two seasons is described by the one it is mostly in. */
    const score = t => (S[t] ? S[t].m.filter(m => months.indexOf(m) !== -1).length : 0);
    const best = ['peak', 'shoulder', 'low']
      .map(t => [t, score(t)])
      .sort((a, b) => b[1] - a[1])[0];
    if (best && best[1]){
      const t = best[0];
      out.push(snNote(
        t === 'peak' ? 'warn' : t === 'shoulder' ? 'good' : 'note',
        scope,
        t === 'peak' ? 'Peak season' : t === 'shoulder' ? 'Shoulder season' : 'Low season',
        S[t].line));
    }

    /* 2. what the weather does then */
    /* Named, not titled by month. Two weather notes for the same
       country that both matched June came back as two rows headed
       "June", which reads as a mistake even though both lines were
       right. The month is in the text where it matters. */
    (S.weather || []).forEach(w => {
      if (!snApplies(w, regionsHere)) return;
      const hit = w.m.filter(m => months.indexOf(m) !== -1);
      if (!hit.length) return;
      out.push(snNote('note', scope, w.name || snMonthList(hit), w.line));
    });

    /* 3. what is on */
    (S.events || []).forEach(ev => {
      if (!snApplies(ev, regionsHere)) return;
      if (!snOverlaps(start, end, ev.from, ev.to)) return;
      out.push(snNote('warn', scope, ev.name, ev.line));
    });
  });

  /* 4. the movable feasts, which cannot be written as fixed dates */
  snMovable(trip, where, start, end).forEach(n => out.push(n));

  return out;
}

/* ---------- feasts that move ---------- */

function snMovable(trip, where, start, end){
  const out = [];
  const many = where.ccs.length > 1;
  const nameOf = cc => (typeof atlasCountry === 'function' && atlasCountry(cc))
    ? atlasCountry(cc).name : cc;

  const y0 = +start.slice(0, 4), y1 = +end.slice(0, 4);
  const years = y1 > y0 ? [y0, y1] : [y0];

  /* Easter, and the week before it, which in Spain, Mexico, Peru,
     Guatemala and southern Italy is the busiest week of the year. */
  const EASTER_COUNTRIES = { ES: 1, MX: 1, PE: 1, IT: 1, PT: 1, CR: 1, FR: 1 };
  if (typeof lkEaster === 'function'){
    years.forEach(y => {
      const e = lkEaster(y);
      const palm = new Date(e.getTime() - 7 * 86400000);
      const from = [palm.getUTCMonth() + 1, palm.getUTCDate()];
      const to   = [e.getUTCMonth() + 1, e.getUTCDate()];
      if (!snOverlaps(start, end, from, to)) return;
      where.ccs.filter(cc => EASTER_COUNTRIES[cc]).forEach(cc => {
        const label = (cc === 'ES' || cc === 'MX' || cc === 'PE') ? 'Semana Santa' : 'Holy Week';
        out.push(snNote('warn', many ? nameOf(cc) : '', label,
          'Easter falls on ' + SN_MONTH[to[0]] + ' ' + to[1] + ' that year, and the week before it is '
          + (cc === 'ES' ? 'the busiest and most expensive week in Andalusia, with processions closing the old quarters nightly.'
           : cc === 'PE' ? 'a full week of processions in Cusco and Ayacucho, with rooms at holiday rates.'
           : cc === 'MX' ? 'the week the whole country takes off. Beaches and colonial towns are full and prices peak.'
           : 'a public holiday across the country, with processions and a good deal shut on the Friday and the Monday.')));
      });
    });
  }

  /* Ramadan and the Eid that ends it, for Morocco and Egypt. Worked
     out from the Islamic calendar rather than tabulated, because
     the tabulated version goes stale and then quietly misinforms
     someone a year later. */
  const MUSLIM_COUNTRIES = where.ccs.filter(cc => cc === 'MA' || cc === 'EG');
  if (MUSLIM_COUNTRIES.length){
    const r = snRamadan(start, end);
    if (r){
      MUSLIM_COUNTRIES.forEach(cc => {
        out.push(snNote('warn', many ? nameOf(cc) : '', 'Ramadan',
          'The trip falls inside Ramadan. Many cafes and restaurants outside the tourist quarters are shut during daylight, '
          + 'the working day is shorter, and the streets come alive after sunset. '
          + (cc === 'MA' ? 'Riads and the big sights stay open as usual.' : 'The temples and museums keep their hours, with a shorter afternoon.')));
      });
    }
    const eid = snEid(start, end);
    if (eid){
      MUSLIM_COUNTRIES.forEach(cc => {
        out.push(snNote('warn', many ? nameOf(cc) : '', eid,
          eid === 'Eid al-Fitr'
            ? 'Three or four days when almost everything closes, transport is full of people going home, and the souks are quiet then suddenly very busy.'
            : 'Several days of public holiday. Transport books out and a lot of shops and restaurants close.'));
      });
    }
  }

  return out;
}

/* Is any day of the trip inside Ramadan? Asked of the browser's own
   Islamic calendar, which every current browser carries. */
function snRamadan(startISO, endISO){
  try {
    const f = new Intl.DateTimeFormat('en-u-ca-islamic-umalqura-nu-latn', {
      month: 'numeric', timeZone: 'UTC' });
    const a = Date.parse(startISO + 'T12:00:00Z'), b = Date.parse(endISO + 'T12:00:00Z');
    for (let t = a, n = 0; t <= b && n < 400; t += 86400000, n++){
      if (+f.format(new Date(t)) === 9) return true;
    }
  } catch(e){}
  return false;
}

/* The first three days of Shawwal, or of Dhu al-Hijjah's tenth. */
function snEid(startISO, endISO){
  try {
    const f = new Intl.DateTimeFormat('en-u-ca-islamic-umalqura-nu-latn', {
      month: 'numeric', day: 'numeric', timeZone: 'UTC' });
    const a = Date.parse(startISO + 'T12:00:00Z'), b = Date.parse(endISO + 'T12:00:00Z');
    for (let t = a, n = 0; t <= b && n < 400; t += 86400000, n++){
      const parts = f.format(new Date(t)).split('/');
      const mm = +parts[0], dd = +parts[1];
      if (mm === 10 && dd >= 1 && dd <= 3) return 'Eid al-Fitr';
      if (mm === 12 && dd >= 10 && dd <= 13) return 'Eid al-Adha';
    }
  } catch(e){}
  return '';
}

/* ---------- public holidays, live ---------- */

/* Nager.Date covers every country in the atlas. The existing
   holidaysBetween() is hardcoded to the United States because it
   was written when that was the only country; this is the same
   call with the country as an argument. */
async function snHolidays(cc, startISO, endISO){
  if (typeof liveGet !== 'function') return [];
  const y0 = +startISO.slice(0, 4), y1 = +endISO.slice(0, 4);
  const years = y1 > y0 ? [y0, y1] : [y0];
  const all = [];
  for (const y of years){
    const get = () => liveGet('https://date.nager.at/api/v3/PublicHolidays/' + y + '/' + cc);
    const j = (typeof liveOnce === 'function')
      ? await liveOnce('hol.' + cc + '.' + y, 'holiday', get) : await get();
    (Array.isArray(j) ? j : []).forEach(h => all.push({
      date: h.date, name: h.localName || h.name,
      global: h.global !== false
    }));
  }
  return all.filter(h => h.date >= startISO && h.date <= endISO);
}

/* ---------- what it is actually like then, live ----------

   Open-Meteo's archive, over the same calendar window in each of
   the last five complete years. Keyless, and it answers for the
   place rather than for the country, which is the difference
   between "Peru is cold in July" and "Cusco averages 19°C by day
   and -1°C before dawn".                                        */

async function snClimate(place, startISO, endISO){
  if (typeof liveGet !== 'function' || !place) return null;
  const thisYear = new Date().getUTCFullYear();
  const md = s => s.slice(5);
  const a = md(startISO), b = md(endISO || startISO);
  /* A window that wraps the new year would need two requests; a
     trip that does is rare and the first half is representative
     enough to be worth having. */
  const end = b < a ? '12-31' : b;

  const years = [];
  for (let y = thisYear - 5; y < thisYear; y++) years.push(y);

  const key = 'clim.' + place.lat.toFixed(1) + ',' + place.lon.toFixed(1) + '.' + a + '.' + end;
  const run = async () => {
    const qs = y => 'https://archive-api.open-meteo.com/v1/archive'
      + '?latitude=' + place.lat.toFixed(3) + '&longitude=' + place.lon.toFixed(3)
      + '&start_date=' + y + '-' + a + '&end_date=' + y + '-' + end
      + '&daily=temperature_2m_max,temperature_2m_min,precipitation_sum'
      + '&timezone=UTC';
    const rows = await Promise.all(years.map(y => liveGet(qs(y), { ms: 11000 })));
    const hi = [], lo = [], wet = [];
    rows.forEach(j => {
      const d = j && j.daily;
      if (!d || !d.time) return;
      d.time.forEach((_, i) => {
        if (typeof d.temperature_2m_max[i] === 'number') hi.push(d.temperature_2m_max[i]);
        if (typeof d.temperature_2m_min[i] === 'number') lo.push(d.temperature_2m_min[i]);
        if (typeof d.precipitation_sum[i] === 'number') wet.push(d.precipitation_sum[i]);
      });
    });
    if (hi.length < 5) return null;
    const mean = arr => arr.reduce((s, v) => s + v, 0) / arr.length;
    return {
      hi: Math.round(mean(hi)), lo: Math.round(mean(lo)),
      /* A wet day is more than a millimetre, which is the threshold
         that matches what a person would call rain. */
      wetShare: wet.length ? wet.filter(v => v > 1).length / wet.length : null,
      years: years.length
    };
  };
  return (typeof liveOnce === 'function') ? liveOnce(key, 'holiday', run) : run();
}

function snClimateLine(c){
  const f = t => Math.round(t * 9 / 5 + 32);
  let s = 'Around ' + c.hi + '°C (' + f(c.hi) + '°F) by day and ' + c.lo + '°C (' + f(c.lo) + '°F) overnight, '
        + 'averaged over the same dates in the last ' + c.years + ' years.';
  if (c.wetShare !== null){
    const pct = Math.round(c.wetShare * 100);
    s += pct < 8 ? ' Rain on fewer than one day in ten.'
       : pct < 25 ? ' Rain on about one day in five.'
       : pct < 45 ? ' Rain on about one day in three.'
       : ' Rain on more days than not.';
  }
  if (c.lo <= 0) s += ' That is below freezing at night, which is what people underpack for.';
  else if (c.hi >= 36) s += ' That is hot enough to plan the day around the mornings.';
  return s;
}

/* ---------- everything, assembled ---------- */

async function seasonNotes(trip){
  const out = seasonCurated(trip);
  if (!trip || !trip.start) return out;
  const start = trip.start, end = trip.end || trip.start;
  const where = snWhere(trip);
  if (!where.ccs.length) return out;
  const many = where.ccs.length > 1;
  const nameOf = cc => (typeof atlasCountry === 'function' && atlasCountry(cc))
    ? atlasCountry(cc).name : cc;

  /* Public holidays, per country the trip touches. */
  const hols = await Promise.all(where.ccs.map(cc =>
    snHolidays(cc, start, end).then(h => [cc, h]).catch(() => [cc, []])));
  hols.forEach(([cc, list]) => {
    const names = list.filter(h => h.global).map(h => h.name);
    const uniq = names.filter((v, i) => names.indexOf(v) === i);
    if (!uniq.length) return;
    out.push(snNote('note', many ? nameOf(cc) : '', 'Public holidays',
      uniq.join(', ') + (uniq.length === 1 ? ' falls' : ' fall') + ' inside these dates. '
      + 'Banks and government offices close, transport is busier, and some sights keep holiday hours.'));
  });

  /* The climate at up to three stops, chosen to be far apart rather
     than at random: the first, the last and whichever sits furthest
     from both, which for most trips is the one that is a different
     proposition from the other two. */
  /* Ideas count as well as the scheduled days. Early on a trip is
     a pile of places and no days at all, and that is exactly when
     someone is choosing their dates. Reading only the day columns
     kept the panel silent through the whole of that stage and then
     filled it in once the trip no longer needed it. Deleting a day
     also moves its stops back to the ideas list, so without this a
     trip could lose its climate rows by having a day removed. */
  const stops = [];
  (trip.days || []).forEach(d => (d.stops || []).forEach(s => stops.push(s)));
  (trip.ideas || []).forEach(s => stops.push(s));
  const picked = snSpread(stops, 3);
  const climates = await Promise.all(picked.map(async sid => {
    const p = (typeof atlasPlaceGet === 'function') ? atlasPlaceGet(sid) : null;
    if (!p) return null;
    const c = await snClimate(p, start, end).catch(() => null);
    return c ? [p, c] : null;
  }));
  climates.filter(Boolean).forEach(([p, c]) => {
    out.push(snNote('note', p.name, 'What it is usually like', snClimateLine(c)));
  });

  return out;
}

/* Up to n stops, spread out rather than clustered: the first, the
   last, and then whichever is furthest from everything already
   chosen. Three stops in one city would say the same thing three
   times. */
function snSpread(stops, n){
  const pts = [];
  const seen = {};
  stops.forEach(sid => {
    const base = (typeof atlasBaseId === 'function') ? atlasBaseId(sid) : String(sid).split('#')[0];
    if (!base || seen[base]) return;
    const p = (typeof atlasPlaceGet === 'function') ? atlasPlaceGet(base) : null;
    if (!p) return;
    seen[base] = 1;
    pts.push({ id: base, lat: p.lat, lon: p.lon });
  });
  if (pts.length <= n) return pts.map(p => p.id);

  const km = (a, b) => {
    const R = 6371, rad = Math.PI / 180;
    const dLat = (b.lat - a.lat) * rad, dLon = (b.lon - a.lon) * rad;
    const s = Math.sin(dLat / 2) ** 2
            + Math.cos(a.lat * rad) * Math.cos(b.lat * rad) * Math.sin(dLon / 2) ** 2;
    return 2 * R * Math.asin(Math.sqrt(s));
  };

  const chosen = [pts[0], pts[pts.length - 1]];
  while (chosen.length < n){
    let best = null, bestD = -1;
    pts.forEach(p => {
      if (chosen.indexOf(p) !== -1) return;
      const d = Math.min.apply(null, chosen.map(c => km(p, c)));
      if (d > bestD){ bestD = d; best = p; }
    });
    if (!best) break;
    chosen.push(best);
  }
  return chosen.map(p => p.id);
}
