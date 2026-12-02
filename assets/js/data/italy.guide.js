/* ===========================================================
   ITALY — the written guide

   The blurb in italy.places.js is one sentence, which is enough for a
   card and not enough for a page. This is the rest: what a place
   actually is, the specific things worth doing when you get there,
   and the four practical questions everybody asks.

     intro  two or three paragraphs on the place itself
     see    the things to do, each named and described. Ordered the
            way you would actually do them, not by fame.
     when   which months, and why
     stay   how long is honest rather than flattering
     move   how you get around once you are there
     eat    what this specific place cooks that the next one does not

   A place with no entry here still renders: the page shows its blurb,
   its photograph, its live panel and its neighbours, and simply has
   no prose section. So this file can grow without anything waiting
   on it.
   =========================================================== */

const IT_GUIDE = {

/* ===================== ROME ===================== */
'LAZ-rome': {
  intro: [
    'Rome is not a city with ruins in it. It is a city built out of its own ruins, continuously, for twenty-eight centuries, and the result is that chronology here is vertical rather than horizontal. San Clemente is the clearest demonstration: a 12th-century basilica standing on a 4th-century church, standing on a 1st-century Mithraic temple, standing on a Republican-era house, and you can walk down through all four in about ten minutes while an underground spring runs past you in the dark.',
    'The practical consequence is that Rome resists being done. There is no sequence that gets you through it, and the attempt to find one is what makes people miserable here. The city rewards a different approach entirely: pick two things a day, walk between them, and accept that you will pass four more you did not plan for. Everything in the centre is within forty minutes on foot of everything else.',
    'It is also, and this surprises people, a living capital of nearly three million where most of the centre is ordinary residential neighbourhood. The Pantheon has been standing in a working piazza since 126 AD, with a bar on one side and people buying cigarettes on the other. That ordinariness is the thing to protect in your itinerary.'
  ],
  see: [
    { n: 'The Colosseum and the Forum', t: 'one combined ticket',
      d: 'Buy the timed entry online, and go in the first slot of the morning or the last two hours of the day. The Forum is the harder of the two to read and the more rewarding once you can: it is not a building but a whole civic centre, and the Palatine above it gives you the plan from height. Allow three hours for all three and understand that it is a lot of standing in full sun.' },
    { n: 'The Pantheon', t: 'free, always open',
      d: 'The best-preserved building from the ancient world, still roofed by the largest unreinforced concrete dome ever built. Go when it rains, if you get the chance, and watch the water fall through the nine-metre oculus onto the slightly convex floor, which drains it. It takes fifteen minutes and is the single most astonishing thing in the city.' },
    { n: 'The Vatican Museums and the Sistine Chapel', t: 'half a day',
      d: 'Enormous, exhausting and unmissable. The route is one-way and funnels everyone through four kilometres of gallery to reach the Chapel, so the trick is to pace yourself and not burn out in the tapestries. Book the earliest entry, and do not photograph the Chapel; the guards will stop you and you will see it better with your eyes.' },
    { n: 'Caravaggio, for free, in three churches',
      d: 'San Luigi dei Francesi has the Matthew cycle, Santa Maria del Popolo has the Conversion of Saul and the Crucifixion of Peter, Sant’Agostino has the Madonna of Loreto. All free, all in situ, all lit by a one-euro coin in the box. This is better than most museums and almost nobody queues.' },
    { n: 'Trastevere after dark', t: 'evening',
      d: 'Across the river, medieval street plan, and where Rome goes to eat. Santa Maria in Trastevere has gold mosaics older than anything in the neighbourhood. Come at seven, walk until you are hungry, and avoid anything with a laminated menu or a man outside trying to seat you.' },
    { n: 'The Borghese Gallery', t: 'booking essential',
      d: 'Strictly two hours, strictly by reservation, and worth arranging your week around. Bernini’s Apollo and Daphne and the Rape of Proserpina are here, and seeing marble convincingly turn into bark and fingertips pressing into a thigh is the closest sculpture comes to a magic trick.' },
    { n: 'The Appian Way on a Sunday', t: 'half day',
      d: 'Closed to traffic on Sundays, which turns the original Roman road into a long walk between tombs, catacombs and umbrella pines. Rent a bicycle at the park entrance. This is the one place near the centre where you get Rome and silence at once.' },
    { n: 'Testaccio market', t: 'mornings, closed Sunday',
      d: 'A modern market hall in the old slaughterhouse district, which is where Roman cooking was invented out of the parts nobody else wanted. This is where to eat lunch rather than in the centre, and where the city’s best sandwich counters are.' }
  ],
  when: 'April to early June and late September to early November. July and August are genuinely punishing — over 35°C with no shade in the archaeological sites — and much of the city closes in mid-August. Winter is underrated: cold but bright, and the queues disappear.',
  stay: 'Four full days to see the headline sites without rushing, five or six to also have time where you are not queueing for anything. Three is possible but you will spend all of it in lines. Rome is also a city people return to rather than complete.',
  move: 'Walk. The historic centre is about three kilometres across and the Metro has only three lines, because they hit archaeology every time they dig. Buses are useful for the Vatican and Trastevere; taxis must be taken from a rank or booked, not hailed.',
  eat: 'Four pasta dishes define the city and all of them are cheap: cacio e pepe, carbonara, amatriciana and gricia. Add carciofi alla giudia (flattened deep-fried artichokes, Jewish Ghetto, roughly October to April) and supplì from any fry shop. Pizza in Rome is thin and crisp, not Neapolitan.'
},

'LAZ-vatican-city': {
  intro: [
    'Forty-four hectares, about 800 residents, its own post office, railway station, radio service and army of Swiss mercenaries in uniforms that have not changed much since the 16th century. It is the smallest sovereign state on earth by both area and population, and it contains one of the largest art collections.',
    'For a visitor it functions as two separate experiences that happen to share a wall. St Peter’s Basilica is free, enormous and entered from the square. The Vatican Museums are ticketed, entered from a completely different street several hundred metres north, and end at the Sistine Chapel. Doing both in one day is standard but long; doing them on separate days is better.'
  ],
  see: [
    { n: 'St Peter’s Basilica', t: 'free, security queue',
      d: 'The largest church ever built, and the scale only registers once you notice the lettering around the base of the dome is two metres high. Michelangelo’s Pietà is immediately on the right, behind glass since an attack in 1972. Dress code is enforced: shoulders and knees covered, for everyone.' },
    { n: 'The dome climb', t: '551 steps, or 320 with the lift',
      d: 'Up between the inner and outer shells of the dome, where the walls start leaning with the curve and the stairs narrow to a spiral with a rope down the middle. The reward is the whole of Rome and a look straight down into the basilica on the way.' },
    { n: 'The Sistine Chapel',
      d: 'The ceiling took Michelangelo four years standing on scaffolding, and the Last Judgement on the altar wall took another five, twenty-five years later. Sit on the benches at the side rather than standing in the middle; you will look longer and your neck will last.' },
    { n: 'The Raphael Rooms',
      d: 'On the route just before the Chapel and consistently walked through too fast. The School of Athens is here, and it is a better painting than the crowds in front of it suggest.' },
    { n: 'The Pinacoteca',
      d: 'The picture gallery is a side branch most visitors skip because it is not on the one-way route to the Chapel. It has Raphael’s Transfiguration, Caravaggio’s Deposition and Leonardo’s unfinished St Jerome, in rooms that are almost quiet.' },
    { n: 'The Scavi, under the basilica', t: 'separate booking, months ahead',
      d: 'A guided excavation through a Roman necropolis directly beneath the altar, ending at what is held to be the tomb of Peter. Small groups, no children under fifteen, and booked by email through the Excavations Office a long way in advance.' }
  ],
  when: 'The Museums are closed most Sundays except the last of the month, when entry is free and the queue is enormous. Wednesday mornings bring the Papal Audience, which fills the square and empties the Museums — useful if you want one, bad if you want the other.',
  stay: 'Half a day for the basilica and square. A full morning, minimum, for the Museums. Four hours of walking on hard floors is a realistic estimate for the Museums alone.',
  move: 'Metro line A to Ottaviano for the Museums, or Cipro. The basilica entrance and the Museums entrance are a fifteen-minute walk apart around the outside of the walls, which surprises people who assumed they were next to each other.',
  eat: 'Not in the immediate streets around the Vatican, which are the worst-value restaurants in Rome by a wide margin. Walk ten minutes north into Prati, a proper residential neighbourhood with proper prices.'
},

/* ===================== FLORENCE ===================== */
'TOS-florence': {
  intro: [
    'Florence is small. That is the first thing to understand, and it reorganises everything else: the historic centre is roughly a kilometre square, and you can cross it in twenty minutes. Inside that square are the Uffizi, the Accademia, the Duomo, the Bargello, Santa Croce, the Pitti Palace and the Ponte Vecchio, which is an absurd density of consequential art and explains both why people come and why it can feel overrun.',
    'What happened here between about 1400 and 1500 was that a merchant city with unusual banking wealth and unusually competitive families decided to spend that money on art and architecture, and in doing so invented linear perspective, rediscovered classical proportion and produced Brunelleschi, Donatello, Botticelli, Leonardo and Michelangelo. The Renaissance has a postcode.',
    'The city has a reputation for being a museum, and in the centre in July that is fair. But the Oltrarno across the river is still full of workshops where people gild frames and repair furniture, and the hills start five minutes beyond the walls. Both are the antidote.'
  ],
  see: [
    { n: 'Brunelleschi’s dome', t: 'timed ticket, 463 steps',
      d: 'The largest masonry dome in the world, built without centring by a goldsmith who refused to explain how he intended to do it. The climb goes between the two shells and comes out on the lantern. Book days ahead; the slots sell out and the ticket is combined with the baptistery, campanile and crypt.' },
    { n: 'The Uffizi', t: 'book ahead, half a day',
      d: 'Botticelli’s Birth of Venus and Primavera, Leonardo’s Annunciation, Titian’s Venus of Urbino, in the old administrative offices of the Medici. The collection is arranged chronologically, which means you watch painting learn perspective room by room. Go late in the day if you can; it thins out considerably after four.' },
    { n: 'The Accademia, for the David', t: '45 minutes is enough',
      d: 'He is five metres tall, carved from a block two previous sculptors had abandoned, and the hands and head are deliberately oversized because he was meant to stand on the cathedral roofline. The unfinished Prisoners in the corridor leading up to him are arguably more interesting, figures half-emerged from the marble.' },
    { n: 'The Bargello', t: 'quiet, excellent',
      d: 'Sculpture rather than painting, in a former prison, and almost empty compared to the Accademia. Donatello’s bronze David is here — the first free-standing nude since antiquity — along with the two competition panels by Brunelleschi and Ghiberti that arguably started the whole Renaissance.' },
    { n: 'The Brancacci Chapel', t: 'booking, Oltrarno',
      d: 'Masaccio’s frescoes from the 1420s, where the Expulsion from Eden gives Adam and Eve real weight and real grief for the first time in European painting. Every Florentine painter of the next century came here to copy them.' },
    { n: 'San Miniato al Monte at vespers', t: 'late afternoon',
      d: 'A Romanesque church on the hill above the city, older and far better than the much-photographed Piazzale Michelangelo just below it. The monks sing Gregorian chant in the crypt most evenings, and the view from the terrace is the one everyone climbs for, without the coach park.' },
    { n: 'The Oltrarno workshops', t: 'morning, weekdays',
      d: 'Over the river around Santo Spirito and Via Maggio: gilders, leather workers, marblers and restorers with their doors open. This is the surviving working half of the craft tradition the Renaissance was built on.' },
    { n: 'The Mercato Centrale', t: 'mornings',
      d: 'Ground floor is a proper food market; upstairs is a food hall. Come for lampredotto from a cart outside — tripe in broth on a bread roll, the Florentine street food, and better than it sounds.' }
  ],
  when: 'April, May, late September and October. Florence sits in a river basin ringed by hills, which makes July and August hot and still in a way the coast is not. Winter is cold and damp but the galleries are empty.',
  stay: 'Three full days for the major museums and the Duomo complex without exhaustion. Two if you are selective. Florence also works well as a base for Siena, Lucca and the Chianti by train or car.',
  move: 'Entirely on foot; the centre is largely pedestrianised and driving into it will earn you a camera fine weeks later. Trains to Pisa, Lucca, Siena and Arezzo all leave from Santa Maria Novella, in the centre.',
  eat: 'Bistecca alla fiorentina is a T-bone three fingers thick, served rare, sold by weight and intended for two or more. Also ribollita (bread and bean soup), pappa al pomodoro, and crostini di fegato. Tuscan bread is unsalted, which is not a mistake.'
},

/* ===================== VENICE ===================== */
'VEN-venice': {
  intro: [
    'Venice was built on millions of wooden piles driven into the mud of a lagoon by people hiding from invaders, and it became, improbably, the richest city in Europe for several centuries by controlling the trade between Europe and the East. Everything odd about it follows from those two facts: the defensive location, and the money that arrived through it.',
    'There are no roads. This is stated constantly and still does not quite land until you arrive, discover your hotel is up a bridge and down an alley, and realise that nothing with wheels will ever help you. Deliveries come by boat and then by trolley and then by hand. It is the only major city in the world where you cannot be run over.',
    'The city receives something close to twenty million visitors a year against a resident population under fifty thousand, which is the central tension of visiting it. The solution is not to avoid the famous things but to be out of step with the day: the crowds arrive from cruise ships and coaches around ten and are largely gone by six. Venice between seven at night and nine in the morning is a different, quieter, genuinely extraordinary city.'
  ],
  see: [
    { n: 'The Basilica di San Marco', t: 'free, queue, dress code',
      d: 'Eight thousand square metres of gold mosaic over a Byzantine plan, built to house the body of St Mark, stolen from Alexandria under a cargo of pork to deter inspection. Pay the small extra for the Pala d’Oro behind the altar and the balcony with the four bronze horses, themselves looted from Constantinople.' },
    { n: 'The Doge’s Palace and the Bridge of Sighs',
      d: 'Government, court and prison in one building, which tells you a good deal about the Venetian Republic. The Secret Itineraries tour gets you into the interrogation rooms and the lead-roofed cells under the eaves, and is much better than the standard route.' },
    { n: 'A vaporetto down the Grand Canal', t: 'line 1, about 40 minutes',
      d: 'The number 1 stops everywhere and takes the full length of the canal from Piazzale Roma to San Marco. Sit outside at the back. This is the cheapest and best sightseeing in the city and shows you the front doors of four hundred years of palaces, which were designed to be seen from the water.' },
    { n: 'The Scuola Grande di San Rocco',
      d: 'Tintoretto spent twenty-three years covering this building with more than sixty paintings, and it remains exactly as he left it. There are mirrors provided so you can look at the ceilings without ruining your neck. Usually almost empty.' },
    { n: 'Getting deliberately lost in Cannaregio or Castello', t: 'any time',
      d: 'The two residential sestieri with the fewest visitors. Washing lines, children playing football against church walls, bars full of people who live here. The Jewish Ghetto in Cannaregio is the original one, the word itself Venetian, with tall buildings because it could not expand sideways.' },
    { n: 'Burano and Torcello', t: 'half a day by boat',
      d: 'Burano for the painted houses and lace; Torcello, two minutes further, for an almost-empty island with a 7th-century cathedral holding a terrifying Byzantine Last Judgement mosaic. Torcello was the lagoon’s first settlement and now has about ten residents.' },
    { n: 'Cicchetti and an ombra', t: 'late morning or early evening',
      d: 'Venetian bar snacks — baccalà mantecato on bread, fried sardines, half a boiled egg with an anchovy — taken standing with a small glass of wine. Do it around the Rialto market or in Cannaregio, moving between two or three bars. This is how Venetians actually eat.' },
    { n: 'The Peggy Guggenheim Collection',
      d: 'An unfinished palazzo on the Grand Canal holding Pollock, Ernst, Picasso and Magritte, which is a useful corrective after four days of the 16th century. The sculpture garden is a good place to sit down.' }
  ],
  when: 'Late September to November and March to May. Summer is hot, crowded and the canals smell at low tide. Winter brings acqua alta — the raised walkways go out and it is genuinely atmospheric — and Carnival in February, which is the single busiest week of the year.',
  stay: 'Three nights. Crucially, stay on the islands rather than in Mestre on the mainland; the whole point is the city after the day visitors leave, and you cannot get that from a hotel by the motorway.',
  move: 'Walk and take the vaporetto. Buy a multi-day travel card if you are staying more than two nights. Gondolas are a fixed-rate tourist ride, not transport — fine if you want it, but the traghetto ferry across the Grand Canal costs two euros and uses the same boats.',
  eat: 'Seafood, and more risotto than pasta. Sarde in saor (sardines with onions, pine nuts and raisins), risotto al nero di seppia, moeche (soft-shell crabs, spring and autumn only). Avoid restaurants with photographs on the menu within sight of San Marco.'
},

/* ===================== NAPLES & CAMPANIA ===================== */
'CAM-naples': {
  intro: [
    'Naples is the most intense city in Italy and the one visitors are most often warned about, usually by people who have not been. What it actually is: a dense, loud, deeply social city of a million people with 2,800 years of continuous history, the best food in the country, and an unusual willingness to conduct private life in public.',
    'It was a Greek colony, then a Roman resort, then for six hundred years the capital of its own kingdom — bigger than Rome, bigger than Madrid, one of the largest cities in Europe. That history is why the archaeological museum holds the best Roman collection anywhere, why there is a royal palace and an opera house older than La Scala, and why the historic centre is a UNESCO site.',
    'The centro storico follows the original Greek street grid, three long straight decumani crossed by narrow alleys, and it is noisy, vertical, draped in laundry and shrines, and completely alive. Normal city sense applies — watch your bag, do not wave a phone about on a scooter-heavy street — and beyond that the warnings are overstated.'
  ],
  see: [
    { n: 'The National Archaeological Museum', t: 'half a day',
      d: 'Everything portable from Pompeii and Herculaneum came here: the Alexander mosaic, the Farnese Hercules, the bronzes from the Villa of the Papyri, and the Secret Cabinet of erotic material that was locked away for two centuries. See this before the sites themselves and the sites make far more sense.' },
    { n: 'Pizza, properly', t: 'lunch',
      d: 'Naples invented it and protects it: a true Neapolitan pizza is cooked in under ninety seconds at 485°C and arrives soft, blistered and foldable, not crisp. Marinara or margherita, four or five euros. Da Michele, Sorbillo and Di Matteo all have queues; a dozen neighbourhood places have none and are nearly as good.' },
    { n: 'Napoli Sotterranea', t: 'guided, 90 minutes',
      d: 'Forty metres down into Greek quarries that became Roman aqueducts, then cisterns, then air-raid shelters in 1943. Parts of the route are very narrow and lit by candle. The city underneath the city, which in Naples is literal.' },
    { n: 'The Cappella Sansevero', t: 'book ahead, 30 minutes',
      d: 'For the Veiled Christ: a marble figure under a marble shroud carved so finely that for two centuries people insisted it must be a real cloth chemically turned to stone. It is not. One room, small ticket, genuinely astonishing.' },
    { n: 'Spaccanapoli and Via San Gregorio Armeno', t: 'afternoon',
      d: 'The dead-straight alley that splits the old city, lined with churches, street food and the nativity-figure workshops of San Gregorio Armeno, which make cribs all year and will sell you a terracotta footballer or politician alongside the shepherds.' },
    { n: 'Certosa di San Martino', t: 'half day, funicular up',
      d: 'A Carthusian monastery on the Vomero hill with extravagant baroque interiors, a collection of historic cribs, and the best view over the bay to Vesuvius. Take the funicular up and walk down through the Pedamentina steps.' },
    { n: 'The Catacombs of San Gennaro', t: 'north of the centre',
      d: 'Second-century Christian burial galleries on two levels with early frescoes, run as a social enterprise by young people from the Sanità district. The neighbourhood above is one of the most interesting in the city.' }
  ],
  when: 'April to June and September to October. August is hot and much of the city shuts for Ferragosto. Winter is mild and the city is at its most itself.',
  stay: 'Two or three days for the city, more if you are using it as a base for Pompeii, Herculaneum, Vesuvius and the islands, which are all within an hour and all better reached from here than from the Amalfi Coast.',
  move: 'Walk the centro storico; funiculars for the hills; the Circumvesuviana train for Pompeii, Herculaneum and Sorrento, which is slow, crowded and the only practical option. Ferries and hydrofoils to the islands leave from Molo Beverello.',
  eat: 'Pizza, obviously. Also sfogliatella (ricciola for the crisp layered one, frolla for the soft), babà, pasta e patate, and anything fried from a street counter. Coffee is taken standing, short, and already sweetened unless you say otherwise.'
},

'CAM-pompeii': {
  intro: [
    'On 24 August 79 AD — or possibly in October, the sources disagree — Vesuvius put a column of ash and pumice twenty kilometres into the sky and then collapsed it. Pompeii, six kilometres downwind, was buried under four to six metres of pumice and ash over about eighteen hours. Roughly 1,100 bodies have been found, but much of the population got out.',
    'What makes it extraordinary is not the destruction but the ordinariness it preserved. This was a prosperous provincial town of perhaps 11,000 people, and you are walking its actual streets: the ruts worn by cart wheels, the stepping stones across the road, the bars with the holes where the jars of hot food sat, the election slogans painted on the walls, the graffiti scratched by bored people.',
    'It is also very large — about 44 hectares, two thirds excavated — and almost entirely without shade. People routinely underestimate both the scale and the heat, and leave after ninety minutes having seen a tenth of it.'
  ],
  see: [
    { n: 'The Forum', t: 'start here',
      d: 'The civic centre, with Vesuvius framed at the end of it, which is the photograph everyone takes and also the clearest possible statement of what happened. The surrounding temples and basilica show the standard Roman town plan.' },
    { n: 'The Villa of the Mysteries', t: 'outside the main walls',
      d: 'A fifteen-minute walk beyond the northwest gate and worth every step. The megalographic fresco cycle around one room shows a woman being initiated into a Dionysian cult, in a red that has not faded in two thousand years. Far fewer people make it out here.' },
    { n: 'The House of the Faun',
      d: 'The largest private house in the town, bigger than most royal palaces of its day, named for the dancing bronze in the atrium. The Alexander mosaic came from here — what you see is a copy, the original is in Naples.' },
    { n: 'The Lupanar',
      d: 'The purpose-built brothel, with stone beds and explicit frescoes above each door that may have functioned as a menu. Small, always crowded, and a reminder that this was a port town.' },
    { n: 'The Stabian Baths',
      d: 'The best-preserved bath complex, with the changing room’s stucco ceiling still in place and the hollow walls that carried the hot air visible where plaster has fallen away.' },
    { n: 'The Amphitheatre and the Great Palaestra', t: 'far end',
      d: 'The oldest surviving Roman amphitheatre, from 70 BC, and the exercise ground beside it. Most visitors never walk this far east, so you often get it nearly to yourself.' },
    { n: 'The casts', t: 'Garden of the Fugitives and the granary',
      d: 'Plaster poured into the voids left by decayed bodies, a technique invented here in 1863. The Garden of the Fugitives holds thirteen of them where they fell. It is a confronting thing to look at and should be.' }
  ],
  when: 'Spring and autumn, and start at opening. There is almost no shade and the stone radiates heat; July and August afternoons are genuinely dangerous for anyone who has not brought water and a hat. The site is closed some Mondays in winter.',
  stay: 'Four hours minimum, a full day to do it properly. Combine with Herculaneum on a separate day rather than the same one — they are very different and both deserve attention.',
  move: 'Circumvesuviana train from Naples or Sorrento to Pompei Scavi–Villa dei Misteri, which puts you at the gate. Wear real shoes: the streets are uneven basalt and the stepping stones are ankle-turners.',
  eat: 'Not on site, where the options are poor. The modern town of Pompei just outside has normal restaurants at normal prices, and Naples is half an hour away.'
},

'CAM-herculaneum': {
  intro: [
    'Herculaneum was a smaller, richer seaside town closer to the volcano, and it was destroyed differently. Pompeii was buried slowly under falling pumice; Herculaneum was hit by pyroclastic surges — avalanches of gas and debris at around 500°C — that filled the town to twenty metres and then set like rock.',
    'The result is counter-intuitive: the hotter catastrophe preserved more. Wood did not burn, it carbonised. Upper storeys survived instead of collapsing. There are wooden doors, roof beams, a bed, a baby’s cradle, linen, rope and carbonised loaves still stamped with the baker’s name.',
    'It is a quarter the size of Pompeii and perhaps twice as vivid, and because the modern town of Ercolano is built directly on top of it the excavation sits in a deep rectangular pit with apartment blocks looking down into it. Most visitors go to Pompeii and skip this, which is a mistake.'
  ],
  see: [
    { n: 'The boat sheds', t: 'at the old shoreline',
      d: 'Twelve vaulted chambers on what was the beach, where more than three hundred skeletons were found in the 1980s huddled together waiting for rescue that never came. For two centuries it was assumed the town had been evacuated. This is the most sobering place in either site.' },
    { n: 'The House of the Neptune and Amphitrite Mosaic',
      d: 'A nymphaeum at the back of a small house with a wall mosaic in glass tesserae, blues and greens still brilliant. Next door is a shop with its wooden partition and stock shelving still standing.' },
    { n: 'The College of the Augustales',
      d: 'Frescoes of Hercules in a vivid architectural setting, and the skeleton of the caretaker found in the small room behind.' },
    { n: 'The Central Baths',
      d: 'Separate men’s and women’s sections, with intact mosaic floors, a vaulted ceiling and the wooden shelving for clothes still in place in the changing room.' },
    { n: 'The carbonised objects', t: 'throughout',
      d: 'Look specifically for the wood: door frames, a bedstead, a screen, shop fittings, roof timbers. Nowhere else in the Roman world is this preserved, and it is easy to walk past if you are not looking for it.' },
    { n: 'The Villa of the Papyri', t: 'usually viewable only from above',
      d: 'A vast seafront villa, possibly the house of Caesar’s father-in-law, holding the only library to survive from antiquity: 1,800 carbonised scrolls, now slowly being read by X-ray and machine learning. Access is restricted but the setting is visible.' }
  ],
  when: 'Same as Pompeii, with one advantage: the site is deeper and narrower, so there is more shade through the middle of the day.',
  stay: 'Two to three hours is genuinely enough to see all of it, which is part of why it is the better choice if you only have one day.',
  move: 'Circumvesuviana to Ercolano Scavi, then a ten-minute walk downhill to the entrance. The same line continues to Pompeii, so both are easy from Naples or Sorrento.',
  eat: 'Ercolano has little. Plan to eat in Naples, twenty minutes up the line.'
},

'CAM-mount-vesuvius': {
  intro: [
    'Vesuvius is the only active volcano on the European mainland and the most dangerous in the world by exposure: around three million people live close enough to be in a red zone, and the last eruption was in March 1944, filmed by American airmen whose bombers it destroyed on the ground.',
    'The cone you walk up is Gran Cono, which grew inside the collapsed caldera of the much larger Monte Somma — the broken ridge you can see on the northern side is the rim of the older mountain. The crater is about 300 metres across and 230 deep, and there are fumaroles still steaming on the inner walls.',
    'The practicalities are simple and people still get them wrong. The road ends at a car park at about 1,000 metres; from there it is a walk of roughly 25 to 30 minutes up a loose gravel switchback to the rim. Entry is timed and booked online, and the mountain closes without warning in bad weather because the path is exposed.'
  ],
  see: [
    { n: 'The crater rim walk', t: '1 hour round trip plus the climb',
      d: 'The path runs part of the way around the rim with guides stationed along it. Look for the steam vents on the inner wall and the lava flows of 1944 and 1872 on the slopes below, which are still visible as dark tongues through the vegetation.' },
    { n: 'The view back over the bay',
      d: 'From the rim you can see Naples, the whole curve of the bay, Capri, the Sorrentine peninsula and, directly below, the dense grey sprawl of the towns built on the volcano’s own flank. It explains the risk better than any museum.' },
    { n: 'Vesuvius National Park trails', t: 'nine marked routes',
      d: 'Most visitors only do the crater path. The park has nine other trails through the Valle dell’Inferno and the old Somma ridge, with far fewer people and much better wildflowers in spring.' },
    { n: 'The wine on the lower slopes', t: 'half day',
      d: 'Lacryma Christi del Vesuvio grows in volcanic soil on ungrafted rootstock, because phylloxera could not survive the ash. Several estates on the slopes do tastings and most visitors never think to go.' }
  ],
  when: 'Spring and autumn. The summit is exposed and can be cold and windy even when Naples is warm; cloud frequently closes it. Check the forecast the morning of, and avoid days with rain, which turns the gravel to slurry.',
  stay: 'Half a day including transport from Naples.',
  move: 'Circumvesuviana to Ercolano or Pompeii, then a shuttle bus up the mountain road. By car you can drive to the upper car park. Proper shoes are essential — the path is deep loose scree and sandals are miserable on it.',
  eat: 'Nothing at the summit but a stall or two. Eat before you come up.'
},

'CAM-amalfi-coast': {
  intro: [
    'The Amalfi Coast is fifty kilometres of near-vertical limestone on the south side of the Sorrentine peninsula, with thirteen towns wedged into whatever clefts and ledges the geology allowed. There is one road, the SS163, cut into the cliff in the 1850s, and it is both the reason the coast is famous and the main problem with visiting it.',
    'Amalfi itself was a maritime republic in the 9th to 11th centuries, trading with Byzantium and North Africa on equal terms with Venice and Pisa. The decline was abrupt — a Pisan sacking, then a seaquake in 1343 that took much of the medieval harbour into the sea — and the coast spent five hundred years poor and isolated, farming lemons on hand-built terraces. The terraces are still there, and still worked.',
    'The honest warning: in July and August the road is close to gridlocked, the towns are full, and a twelve-kilometre journey can take two hours. The coast in May or October is a different and much better place.'
  ],
  see: [
    { n: 'Driving or riding the SS163', t: 'the whole point',
      d: 'Hairpins, tunnels cut through headlands, and sheer drops with low walls. If you are not a confident driver, take the SITA bus and sit on the right going east — it is a better view and someone else is doing the work. Scooter is the local answer.' },
    { n: 'The Path of the Gods', t: '3 hours, Bomerano to Nocelle',
      d: 'A high trail along the cliff tops from Bomerano down to Nocelle above Positano, 1,700 steps at the end. Walk it in that direction so the descent is at the finish, and go early. The best thing on the coast that does not involve the road.' },
    { n: 'Amalfi’s cathedral and cloister',
      d: 'Sixty-two steps up to an Arab-Norman striped facade, with the Cloister of Paradise beside it — interlaced pointed arches that look straight out of North Africa, because the trade connection was real.' },
    { n: 'Ravello’s two villas', t: 'half a day',
      d: 'Villa Rufolo and Villa Cimbrone, 350 metres above the sea. Cimbrone’s Terrace of Infinity is a stone balustrade lined with busts that ends in nothing but sky and water. Ravello is cooler, quieter and greener than the coast below.' },
    { n: 'The Valle delle Ferriere', t: 'above Amalfi, 3 hours',
      d: 'A damp wooded gorge behind Amalfi with waterfalls, ruined ironworks and ferns that have survived since the last ice age. Almost nobody goes, and it is twenty degrees cooler than the beach.' },
    { n: 'The Emerald Grotto and the coast by boat',
      d: 'Better: hire a small boat or take a water taxi between towns. You avoid the road entirely, the coast was designed to be seen from the sea, and you can swim off the back in coves with no land access.' },
    { n: 'Atrani', t: 'ten minutes’ walk from Amalfi',
      d: 'The smallest municipality in southern Italy, immediately around the headland from Amalfi and almost entirely ignored. A proper small piazza, a church, a beach, and people who live there.' }
  ],
  when: 'May, June, late September and October. Many hotels and restaurants close from November to March. August is the peak of both crowds and heat and the one month to avoid if you have any choice.',
  stay: 'Three to four nights. Base in one town rather than moving: Amalfi for transport links, Ravello for quiet and views, Praiano for a compromise, Positano if the budget allows and you do not mind steps.',
  move: 'SITA buses run the coast road and are cheap and frequent; ferries run Easter to October between Positano, Amalfi, Salerno and Sorrento and are far more pleasant. Parking is scarce and expensive everywhere. Driving in August is a genuine mistake.',
  eat: 'Scialatielli ai frutti di mare, anchovies from Cetara (and colatura, the fermented anchovy sauce descended from Roman garum), lemons the size of fists, and delizia al limone for pudding. Limoncello is made here and is best drunk cold and in small quantities.'
},

'CAM-positano': {
  intro: [
    'Positano is built down a ravine in tiers, which means the town is essentially a staircase with buildings attached. There is one road in, one road out, and everything else is steps — around 1,700 of them from the top of the town to the beach.',
    'It was a poor fishing village that emptied in the 19th century, with much of the population emigrating to America. What brought it back was first the artists and writers who arrived in the 1920s and 30s, and then John Steinbeck, whose 1953 essay in Harper’s Bazaar described it as a dream place that is not quite real until you have gone away from it. The tourism has never stopped since.',
    'It is undeniably beautiful and undeniably expensive, and the two facts are related. It is also physically demanding in a way that catches people out: there is no flat ground, and a trip to dinner can mean two hundred steps each way.'
  ],
  see: [
    { n: 'Spiaggia Grande and Fornillo', t: 'the two main beaches',
      d: 'Spiaggia Grande is the big grey-pebble beach under the town, mostly private clubs with a free public strip. Fornillo, a ten-minute cliff walk west, is smaller, quieter and cheaper. Neither is sand.' },
    { n: 'Santa Maria Assunta',
      d: 'The majolica dome is the thing in every photograph of the town. Inside is a Byzantine Black Madonna that, according to the story that named the place, was being carried past by pirates when a voice said "posa, posa" — put it down.' },
    { n: 'The Roman villa under the church', t: 'small ticket',
      d: 'Excavated and opened only recently: a 1st-century villa buried by the same eruption as Pompeii, directly beneath the crypt, with a fresco of a pink sea creature. Twenty minutes, and most visitors do not know it is there.' },
    { n: 'The Sentiero degli Dei from Nocelle', t: 'half day',
      d: 'Take the bus up to Nocelle and walk the Path of the Gods from the far end, or simply walk down the 1,700 steps from Nocelle to Positano, which is punishing on the knees and spectacular the whole way.' },
    { n: 'A boat to Li Galli', t: 'afternoon',
      d: 'The three islets offshore, once owned by Rudolf Nureyev and before that Léonide Massine, and traditionally identified as the home of Homer’s sirens. You cannot land but you can swim off the boat.' },
    { n: 'Moda positano', t: 'the shops',
      d: 'The loose linen-and-bright-print style was invented here in the 1950s, and dozens of small tailors still make to measure in a day or two. Quality varies enormously; the ones up the hill are usually better value than those on the beach.' }
  ],
  when: 'May, June, September. The town largely shuts from November to Easter. August is extremely full.',
  stay: 'Two nights is enough for the town itself, longer if you are using it as a base. Pack light and wear shoes you can climb in — taxis cannot reach most hotels and porters charge by the bag.',
  move: 'On foot, downhill mostly. The internal orange bus loops the one-way road and saves the worst climbs. Ferries to Amalfi, Capri and Sorrento leave from the main beach and are the best way out.',
  eat: 'Seafood and lemon. Book dinner — the good places are small and fill up. Prices on the beach are roughly double those three hundred steps up.'
},

'CAM-capri': {
  intro: [
    'Capri is a four-square-mile block of limestone that broke away from the Sorrentine peninsula, with cliffs on every side and two towns on top of it. Tiberius ran the Roman Empire from here for the last ten years of his life, which tells you it has been a retreat for the very rich for about two thousand years.',
    'The day-trip pattern dominates it: ferries arrive through the morning, several thousand people funnel up to Capri town and the Blue Grotto, and by six they have gone. Staying a night changes the island completely — the piazzetta at nine in the evening belongs to the people who live there.',
    'Two towns, and they are different. Capri town is the designer shops, the funicular and the crowds. Anacapri, higher up the hill, is quieter, cheaper and where most of the walking is.'
  ],
  see: [
    { n: 'Villa Jovis', t: '45-minute walk from Capri town',
      d: 'Tiberius’s largest villa, on the cliff at the island’s northeast corner, with a 300-metre drop beneath it that Suetonius claimed the emperor used for executions. The walk out is through quiet lanes and almost nobody does it.' },
    { n: 'Monte Solaro by chairlift', t: 'from Anacapri, 12 minutes',
      d: 'A single-seat open chairlift to the island’s highest point at 589 metres. The view takes in the whole Bay of Naples, Vesuvius and the Amalfi Coast. Go early for clear air.' },
    { n: 'Villa San Michele', t: 'Anacapri',
      d: 'Built by the Swedish physician Axel Munthe on the site of another Tiberian villa, stuffed with the classical fragments he collected, with a pergola walk ending in a sphinx looking out over the sea.' },
    { n: 'The Blue Grotto', t: 'mornings, sea permitting',
      d: 'Light enters underwater and turns the cave interior electric blue. The reality is a long queue of boats, a transfer into a rowboat, lying flat to get through the one-metre entrance, and about four minutes inside. Worth it once; closes whenever the swell is up.' },
    { n: 'A boat around the island', t: '2 hours',
      d: 'Better value than the grotto alone, and the only way to understand the shape of the place. Goes through the arch of the Faraglioni, which is traditionally worth a kiss, and stops to swim.' },
    { n: 'The Via Krupp and the Gardens of Augustus',
      d: 'A hairpin footpath cut into the cliff face down to Marina Piccola, seen from the gardens above. Frequently closed for rockfall, in which case the gardens still give you the classic view of the Faraglioni.' },
    { n: 'The Pizzolungo walk', t: '2 hours, easy',
      d: 'A coastal path from the Gardens of Augustus around the southern cliffs past the Natural Arch and the Grotta di Matermania. Free, well surfaced, and empty while everyone is queueing for the grotto.' }
  ],
  when: 'May, June, September, early October. The island is busiest from late June to August and closes substantially in winter.',
  stay: 'One night minimum to see it properly; two is better. Day trips are possible but you will share the island with everyone else doing the same.',
  move: 'No cars for visitors. Funicular from Marina Grande up to Capri town, buses between the towns on alarming narrow roads, open taxis, and a great deal of walking. Luggage is handled by porters with trolleys.',
  eat: 'Insalata caprese was invented here and should be three ingredients and nothing else. Also ravioli capresi with caciotta and marjoram, and torta caprese, a flourless chocolate and almond cake.'
},

/* ===================== SICILY ===================== */
'SIC-mount-etna': {
  intro: [
    'Etna is 3,300 metres and changes height every year, because it is more or less permanently erupting. It is the largest active volcano in Europe, covers 1,200 square kilometres, and has four summit craters plus more than three hundred flank cones. Lava reaches a road most years and a village occasionally.',
    'What makes it unusual among big volcanoes is that it is not especially dangerous day to day. The eruptions are mostly effusive rather than explosive — lava flows you can watch and often outwalk, rather than the pyroclastic violence of Vesuvius. That is why there are towns, vineyards and pistachio groves high on its flanks, and why people farm ground that has been buried twice in living memory.',
    'The mountain has distinct zones. Below about 1,000 metres it is intensively farmed and green. Between 1,000 and 2,000 it is oak, birch and pine with lava flows cutting black channels through them. Above 2,000 it is black desert, and above 2,900 you need a guide.'
  ],
  see: [
    { n: 'The summit craters', t: 'guided only, full day',
      d: 'Cable car from Rifugio Sapienza to 2,500m, then 4x4 buses to around 2,900m, then a guided walk. Above 2,900 metres volcanological guides are legally required and the restriction changes with activity. Cold and windy at the top even in August; they hire out jackets and boots at the base.' },
    { n: 'The Silvestri craters', t: 'free, at Rifugio Sapienza',
      d: 'Two 1892 craters you can walk around at the cable-car base station at 1,900m, with no ticket and no guide. If you are not going to the summit, this still gives you black ash cones and long views.' },
    { n: 'The Circumetnea railway', t: 'half day, Catania to Randazzo',
      d: 'A narrow-gauge line that loops three-quarters of the way round the mountain through lava fields, pistachio groves and small towns. Slow, cheap, and the best way to grasp Etna’s scale without climbing it.' },
    { n: 'Valle del Bove', t: 'viewpoints and trails on the east flank',
      d: 'A vast horseshoe collapse scar five kilometres wide and a kilometre deep that swallows most of the lava from summit eruptions. From the rim at Serra La Nave or Monte Zoccolaro it looks like another planet.' },
    { n: 'Etna wine', t: 'north flank, Randazzo to Linguaglossa',
      d: 'Nerello Mascalese and Carricante grown on terraced volcanic soil at up to 1,000 metres, some of it on vines over a century old that phylloxera never reached. The wines are pale, mineral and nothing like the rest of Sicily. Many estates take visitors.' },
    { n: 'The Grotta del Gelo', t: 'serious hike, north side',
      d: 'A lava tube containing perennial ice, the southernmost glacier in Europe, formed in a 17th-century flow. A long and demanding walk from Piano Provenzana, for experienced hikers with a guide.' },
    { n: 'Alcantara Gorge', t: 'north of the mountain',
      d: 'Basalt columns in a narrow river gorge where a lava flow met water and cooled into vertical prisms. You can wade up it in summer; the water is extremely cold.' }
  ],
  when: 'May, June, September, October for hiking. Skiing from December to March, which is a genuinely strange thing to do with Sicily and the sea in the view. Summit access can shut at any time for activity or weather.',
  stay: 'A full day for the summit excursion. Two or three if you want the wine side and the Circumetnea as well. Catania and Taormina are both within an hour.',
  move: 'Car or organised tour. There is one AST bus a day from Catania to Rifugio Sapienza, leaving early and returning mid-afternoon, which works but leaves no slack.',
  eat: 'Pistachios from Bronte, which are grown on lava and are a different thing from ordinary pistachios. Also mushrooms in autumn, and the wine.'
},

'SIC-palermo': {
  intro: [
    'Palermo has been Phoenician, Greek, Roman, Byzantine, Arab, Norman, Swabian, Angevin, Aragonese, Spanish and Bourbon, and it has not thrown much away. The result is a city where a Norman king’s chapel has Arab muqarnas ceilings and Byzantine mosaics in the same room, and nobody at the time thought that was odd.',
    'The two centuries from 831, when the Arabs took the city, to the Norman conquest in 1072 made it one of the largest and richest cities in the Mediterranean, with hundreds of mosques and a reputation for gardens and water. The Normans who conquered it were sensible enough to keep the administrators, the architects and the irrigation.',
    'It is a shabby, loud, theatrical city that was heavily bombed in 1943 and badly rebuilt, and it has more unrestored baroque per square metre than anywhere. The street markets are the best thing in it and are audibly descended from souks.'
  ],
  see: [
    { n: 'The Cappella Palatina', t: 'inside the Palazzo dei Normanni',
      d: 'Roger II’s private chapel from the 1130s: Byzantine gold mosaics, an Islamic carved wooden honeycomb ceiling, and a Latin plan, all at once. The single best demonstration of what Norman Sicily was. Go early; it gets crowded and the state rooms close on some days.' },
    { n: 'Monreale Cathedral', t: 'half day, bus from the centre',
      d: 'Eight kilometres up the hill, and arguably better than the Palatina: 6,000 square metres of gold mosaic telling the whole Bible, finished in about ten years. The cloister next door has 228 paired columns, every capital different.' },
    { n: 'The markets: Ballarò, Capo and Vucciria', t: 'mornings',
      d: 'Ballarò is the biggest and most working; Capo is the most photogenic; Vucciria is now more nightlife than market. Go to Ballarò around nine and eat standing up — panelle, crocchè, sfincione, and if you are brave, pani ca meusa.' },
    { n: 'The Capuchin Catacombs',
      d: 'Eight thousand mummified bodies in habits and Sunday clothes, standing in corridors, arranged by profession and sex, from the 16th century to 1920. It is macabre and completely matter-of-fact. Not for everyone and not for small children.' },
    { n: 'Teatro Massimo', t: 'tours daily',
      d: 'The largest opera house in Italy and the third largest in Europe, closed for twenty-three years and reopened in 1997. The Godfather Part III ends on its steps. Worth a tour even if you are not seeing a performance.' },
    { n: 'The Martorana and San Cataldo', t: 'same small square',
      d: 'Two 12th-century churches side by side: one with Greek mosaics and an Arabic inscription, the other with three red Islamic domes and almost no decoration inside. Five minutes each and they sit beside the Quattro Canti.' },
    { n: 'Mondello', t: 'afternoon, 11km north',
      d: 'The city beach, a curve of white sand between two headlands with a liberty-style bathing pavilion on stilts. Busy at weekends, and the best escape from the heat of the centre.' }
  ],
  when: 'April, May, October. Summer is very hot and the city empties in August. Winter is mild and wet and the markets are at their best.',
  stay: 'Three days for the city, plus day trips to Monreale, Cefalù and Segesta. A good base for the western half of the island.',
  move: 'The centre is walkable but sprawling and the traffic is chaotic. Buses to Monreale and Mondello. Driving in the old city is a bad idea; park outside it.',
  eat: 'Street food first: arancine (round here, and feminine), panelle, sfincione, cannoli filled to order and never in advance. Pasta con le sarde, with wild fennel, pine nuts and raisins, is the city dish and shows the Arab influence plainly.'
},

'SIC-syracuse': {
  intro: [
    'Syracuse was, for a long stretch of the 5th and 4th centuries BC, the most powerful Greek city anywhere — bigger than Athens, which it defeated catastrophically in 413 BC when an Athenian expedition of two hundred ships ended with the survivors worked to death in the quarries. Cicero called it the greatest and most beautiful of Greek cities.',
    'The visitor city is really two places. Ortigia is the small island where the original settlement was, now a dense baroque-over-medieval-over-Greek warren joined to the mainland by two short bridges. The Neapolis archaeological park is a couple of kilometres inland and holds the Greek theatre and the quarries.',
    'Ortigia is one of the most pleasant places to stay in Sicily: compact, walkable, surrounded by water on all sides, and full of bars that put tables out on limestone squares in the evening.'
  ],
  see: [
    { n: 'The Duomo on Piazza del Duomo',
      d: 'A 5th-century BC Doric temple to Athena that was converted into a church in the 7th century by filling the gaps between the columns. The columns are still there, inside and out — you can put your hand on them. The square it stands on is the finest baroque space in Sicily.' },
    { n: 'The Greek Theatre', t: 'Neapolis park',
      d: 'Carved directly into the hillside, seating around 15,000, and still used for classical drama each May and June. Aeschylus staged plays here himself.' },
    { n: 'The Ear of Dionysius', t: 'same park',
      d: 'A 23-metre limestone quarry cave with extraordinary acoustics, named by Caravaggio, with a legend that the tyrant used it to eavesdrop on prisoners. Clap once inside.' },
    { n: 'The Fountain of Arethusa', t: 'Ortigia waterfront',
      d: 'A freshwater spring full of papyrus a few metres from the sea, which the Greeks explained with a myth about a nymph who fled across the Ionian. Papyrus grows wild here and nowhere else in Europe.' },
    { n: 'The Paolo Orsi archaeological museum',
      d: 'One of the best in Italy and persistently empty. The Landolina Venus and a serious prehistoric and Greek collection, properly laid out.' },
    { n: 'The Ortigia market', t: 'mornings except Sunday',
      d: 'Two streets of fish, tomatoes, cheese and capers with vendors shouting, plus a famous sandwich counter where people queue for half an hour.' },
    { n: 'Swimming off the Ortigia rocks', t: 'late afternoon',
      d: 'Ladders down into deep clear water from the Forte Vigliena area and along the Lungomare. Locals do this right through the season and there is no sand or ticket involved.' }
  ],
  when: 'April to June, September and October. Summer is hot. The Greek drama season runs mid-May to early July and is worth planning around.',
  stay: 'Two or three days. An excellent base for the Val di Noto towns — Noto, Modica and Ragusa are all within an hour.',
  move: 'Ortigia is entirely walkable. The archaeological park is a half-hour walk or a short bus ride from the bridges.',
  eat: 'Seafood, and specifically raw: gamberi rossi from Mazara, sea urchins in spring. Also pasta alla siracusana, and almond milk and granita for breakfast with a brioche.'
},

'SIC-taormina': {
  intro: [
    'Taormina sits on a terrace two hundred metres above the sea with Etna filling the view south, which is an improbable amount of scenery for one town. It has been a resort since the 19th century, when Goethe’s account and then a German photographer’s nudes made it a fixture of the northern European imagination, and it has been fashionable, in waves, ever since.',
    'The Greek theatre is the reason to come, and specifically the fact that the back wall of the stage has partly collapsed, so the gap frames Etna and the coastline where the scenery should be. It is the most spectacularly sited ancient theatre in the Mediterranean and it is still used for concerts.',
    'The town itself is handsome, extremely busy in season, and expensive. It is also small — one main street, Corso Umberto, about half a mile long — and the best parts are the gardens and the paths off it.'
  ],
  see: [
    { n: 'The Teatro Antico', t: 'go at opening or for a concert',
      d: 'Greek in origin, extensively rebuilt by the Romans. Come at nine when it opens or book an evening performance; the midday light is harsh and the crowds solid.' },
    { n: 'Villa Comunale', t: 'free',
      d: 'Gardens laid out by a Scottish aristocrat exiled from London society, full of eccentric brick follies she called beehives, on a terrace with a clear drop to the sea. The best place in town to sit down.' },
    { n: 'Isola Bella', t: 'below the town',
      d: 'A tiny nature-reserve island joined to the pebble beach by a spit you can usually walk. Cable car down from the town, which saves a long descent. The water is clear and the beach is busy.' },
    { n: 'Castelmola', t: '1 hour walk up, or bus',
      d: 'A village another 300 metres above Taormina with a ruined castle and a wider view. The walk up is steep, stepped and quiet; the almond wine at the top is the local ritual.' },
    { n: 'Day trip to Etna', t: 'full day',
      d: 'Taormina is the most common base for the volcano, an hour away. Tours leave daily and most include a winery on the north flank.' },
    { n: 'The Saturday market', t: 'mornings',
      d: 'In the car park below the old town, and the one moment in the week when Taormina is a Sicilian town doing its shopping rather than a resort.' }
  ],
  when: 'May, June, September, October. July and August are very crowded and hot. The theatre’s summer festival runs June to September.',
  stay: 'Two nights, or use it as a base for Etna, Syracuse and the Alcantara gorge for four or five.',
  move: 'The town is pedestrianised and on a hill; the station is down at sea level with a bus up. Cable car to the beach. Park in one of the multi-storeys below and walk up.',
  eat: 'Good but priced for the view. Walk off Corso Umberto for better value, or down to Giardini Naxos.'
},

'SIC-agrigento': {
  intro: [
    'The Valley of the Temples is not a valley but a ridge, which matters because the temples were built along it to be seen from the sea by anyone approaching the city. Akragas was founded around 580 BC and within a century was one of the richest Greek cities in the world; Pindar called it the most beautiful city of mortals.',
    'Seven Doric temples survive in varying states, strung along about two kilometres. The Temple of Concordia is the best preserved Greek temple anywhere outside Athens, and it survives because it was converted into a Christian basilica in the 6th century, which meant somebody kept the roof on.',
    'The modern town above is unremarkable and largely 20th-century. The site is what you come for, and it is large, exposed, and best seen either early or in the last two hours of daylight, when the limestone goes gold.'
  ],
  see: [
    { n: 'The Temple of Concordia',
      d: 'Thirty-four columns, complete entablature, standing almost as built in 440 BC. There is a modern bronze Icarus lying fallen beside it, which people either love or find intrusive.' },
    { n: 'The Temple of Juno', t: 'east end of the ridge',
      d: 'On the highest point, partly ruined, with fire damage from the Carthaginian sack of 406 BC still visible on the stone.' },
    { n: 'The Temple of Olympian Zeus',
      d: 'Never finished and now a vast field of tumbled blocks. It would have been among the largest Greek temples ever built, held up by 38 telamons — eight-metre stone giants. One lies on his back among the rubble and a reconstructed one stands in the museum.' },
    { n: 'The Garden of the Kolymbethra', t: 'separate small ticket',
      d: 'A sunken citrus garden in an ancient irrigation basin inside the park, restored by the national trust. Shaded, scented, almost empty, and the only cool place on the site.' },
    { n: 'The Regional Archaeological Museum',
      d: 'The telamon, the Ephebe of Agrigento and a very good vase collection. Essential context and twenty minutes from the temples.' },
    { n: 'The site after dark', t: 'summer evenings',
      d: 'The park opens late in summer with the temples lit. Concordia floodlit against a black sky is worth rearranging a day for.' },
    { n: 'Scala dei Turchi', t: '20 minutes west',
      d: 'A blinding white marl cliff stepping down to the sea. Access has been restricted on and off for erosion, so check before going, but even from the adjacent beach it is remarkable.' }
  ],
  when: 'Spring above all — the almond blossom in February and the wildflowers in March and April are part of the experience. Summer is brutally hot with no shade; go at opening or in the evening.',
  stay: 'A full day for the park and museum. Most people stay one night, often in a farmhouse outside town rather than in Agrigento itself.',
  move: 'Car is easiest. The park has two entrances a long way apart with a shuttle between; walking the ridge one way and taking the shuttle back saves retracing two kilometres uphill.',
  eat: 'Nothing good in the park. The coastal towns nearby do excellent fish, and the area is known for almonds and pistachios.'
},

/* ===================== NORTH ===================== */
'TAA-dolomites': {
  intro: [
    'The Dolomites are not granite but a pale carbonate rock — dolomite, named after the Frenchman who identified it — laid down as a tropical reef in the Triassic and then shoved vertically upward. That origin is why they look so unlike the rest of the Alps: not pyramids of dark rock but towers, walls and organ pipes of pale grey that turn pink and then red at sunrise and sunset. The locals call it enrosadira.',
    'The region is culturally three-way. South Tyrol, in the north, voted to stay Austrian in 1919 and was given to Italy anyway; it speaks German first, cooks dumplings and smoked speck, and is bilingual on every sign. Trentino to the south is Italian. And in five valleys in between, about 30,000 people speak Ladin, a Rhaeto-Romance language older than either.',
    'The infrastructure is the other thing to understand. This is the most lift-served mountain range in the world, with hundreds of cable cars and a network of rifugi — mountain huts that serve full lunches and let rooms — which means you can do serious high-altitude walking without carrying a tent or a great deal of skill.'
  ],
  see: [
    { n: 'Tre Cime di Lavaredo circuit', t: '10 km, 4 hours, easy',
      d: 'The classic. Drive or bus to Rifugio Auronzo, then walk anticlockwise around the three towers, stopping at Rifugio Locatelli for the head-on view. The toll road is expensive and fills by nine in summer.' },
    { n: 'Alpe di Siusi at first light', t: 'Seiser Alm',
      d: 'Europe’s largest high alpine meadow. Cars are banned during the day, so either take the cable car from Ortisei or stay up on the plateau, which lets you be out on it at dawn when the Sciliar goes red.' },
    { n: 'Seceda ridge', t: 'cable car from Ortisei',
      d: 'A tilted meadow that ends abruptly in a blade of rock. Twenty minutes’ walk from the lift station gets you the view; a longer loop down to Col Raiser makes a half day of it.' },
    { n: 'Lago di Braies', t: 'timed entry in summer',
      d: 'Green water, a wooden boathouse and a rock wall behind. So heavily photographed that access is now restricted between 9.30 and 4 in high season — go at seven, or walk the easy hour-long loop around the shore.' },
    { n: 'The Great War tunnels on Lagazuoi', t: 'cable car from Falzarego',
      d: 'The front ran through these mountains from 1915 to 1917 and both sides tunnelled through the rock and mined each other. You can descend through the Italian tunnel system with a helmet and a torch. Sobering and extraordinary.' },
    { n: 'A via ferrata', t: 'guided if you have not done one',
      d: 'Protected climbing routes with fixed cables and ladders, invented here for the war and now the signature activity of the range. There are routes from genuinely easy to severe; hire a guide and a kit for the first one.' },
    { n: 'The Sella Ronda', t: 'full day, ski or bike',
      d: 'A circuit of the Sella massif through four valleys and four Ladin-speaking communities, done on lifts and pistes in winter or on a road bike in summer when the passes close to cars one day a week.' },
    { n: 'Staying in a rifugio', t: 'book ahead',
      d: 'Dinner, a bunk, and being above the cloud at sunrise. This is the thing people remember. Many are reachable by a short walk from a lift, so it does not require a multi-day trek.' }
  ],
  when: 'Mid-June to early October for walking — lifts and huts mostly run from late June, and many close in early October. December to March for skiing. Late May and November are the closed seasons when very little runs.',
  stay: 'Four to seven days. Base in one valley rather than touring: Val Gardena for lifts and access, Alta Badia for food, Cortina for the town, Val di Funes for quiet.',
  move: 'A car gives the most freedom, and the passes are spectacular drives. The regional bus network in South Tyrol is unusually good, and a Mobilcard covers buses and trains. Many hotels give guest cards that include transport.',
  eat: 'This is dumpling and speck country, not pasta. Canederli, schlutzkrapfen, barley soup, apple strudel and Kaiserschmarrn. The valley floors grow apples and make good white wine; the Alto Adige is Italy’s best white wine region.'
},

'LOM-lake-como': {
  intro: [
    'Como is a glacial lake in the shape of an inverted Y, 46 kilometres long, 410 metres deep — the fifth deepest in Europe — and hemmed in by mountains that rise steeply from the water. There is very little flat land, which is why the villages are strung along the shore in ribbons and why the roads are narrow and slow.',
    'The villas are the particular thing here. From the 16th century this was where Milanese nobility built summer houses, and the combination of mild lake climate and steep ground produced terraced gardens full of plants that should not grow this far north. Several are open, and they are the main attraction after the water itself.',
    'The three branches have different characters: Como town at the southwest tip is a real city with a cathedral; Lecco at the southeast is industrial and unvisited; the northern arm is wilder and windier, which is why the windsurfers go there. The middle, where the branches meet around Bellagio, is the postcard.'
  ],
  see: [
    { n: 'Villa del Balbianello', t: 'Lenno, boat access best',
      d: 'On a wooded promontory with a loggia looking both ways up the lake, and the most beautiful garden on it. Reached by a short boat ride or a twenty-minute walk through the woods. Used in Star Wars and Casino Royale, which has not improved the queues.' },
    { n: 'Villa Carlotta', t: 'Tremezzo',
      d: 'Fourteen acres of terraced garden with a spectacular display of azaleas and rhododendrons in late April and May, plus Canova sculpture indoors.' },
    { n: 'Varenna', t: 'east shore',
      d: 'Quieter and prettier than Bellagio, with a lakeside walkway built on stilts, the gardens of Villa Monastero, and a ruined castle above with a falconry display. The ferry pier makes it a good base.' },
    { n: 'Bellagio', t: 'the point of the Y',
      d: 'The famous one, with stepped alleys of shops between two waterfronts. Extremely busy from midday; charming at eight in the morning and after seven at night.' },
    { n: 'The Greenway del Lago di Como', t: '10 km, 3-4 hours',
      d: 'A marked low-level walking route between Colonno and Cadenabbia through old lakeside villages, mule tracks and villa gates. Easy, free and almost empty.' },
    { n: 'The Como–Brunate funicular', t: 'from Como town',
      d: 'Seven minutes up 500 metres to a village with a view down the whole southwest branch. Walk on up to the lighthouse for more.' },
    { n: 'Crossing by car ferry', t: 'Varenna–Bellagio–Cadenabbia',
      d: 'The lake is a V-shaped trench and driving round it takes hours. The car ferry in the middle saves most of that and is a lovely twenty minutes.' }
  ],
  when: 'Late April to June — the gardens peak in May — and September. July and August are busy and the roads are slow. Many villas and hotels close from November to March.',
  stay: 'Three nights. Base on the ferry network around the centre of the lake rather than at either southern tip.',
  move: 'Boats, which are frequent, cheap and much more pleasant than the roads. There are fast hydrofoils and slow ferries; the slow ones are better. Driving the shore roads is narrow, busy and parking is scarce.',
  eat: 'Lake fish, especially perch with risotto and missoltini, the dried and pressed shad that is an acquired taste. Pizzoccheri, buckwheat pasta with cabbage and cheese, comes down from the Valtellina.'
},

'LIG-cinque-terre': {
  intro: [
    'Five villages — Monterosso, Vernazza, Corniglia, Manarola and Riomaggiore — wedged into a seventeen-kilometre stretch of cliff coast that had no road to it at all until the 20th century. They were connected by footpaths and by sea, and that isolation is why they look the way they do: tall, narrow, stacked houses painted in different colours, on whatever ledge was available.',
    'Behind and above them are the terraces. Something like 7,000 kilometres of dry-stone wall were built by hand over centuries to make vine-growing possible on a 45-degree slope, and the whole landscape is a UNESCO site for that reason as much as for the villages. Many terraces are now abandoned, which is a live problem for landslides.',
    'The villages are very small and the visitor numbers are very large — over two million a year into places with a few hundred residents each. Everything about visiting well follows from that: come outside July and August, start early, and walk rather than queue for the train.'
  ],
  see: [
    { n: 'The Sentiero Azzurro', t: 'the coastal path, ticketed',
      d: 'The classic village-to-village walk. Sections close regularly after landslides, so check what is open before you plan; the Monterosso–Vernazza and Vernazza–Corniglia legs are the most spectacular and the most strenuous. A Cinque Terre Card covers the path and the trains.' },
    { n: 'The high path from Riomaggiore to Portovenere', t: 'full day, hard',
      d: 'Up on the ridge rather than the coast, with the whole gulf below and almost nobody on it. Six to seven hours and a serious walk, finishing in Portovenere, with a boat back.' },
    { n: 'Vernazza’s harbour', t: 'late afternoon',
      d: 'The only natural harbour of the five and the most photogenic village, with a small piazza opening straight onto the water. Climb to the Doria castle tower for the view down onto it.' },
    { n: 'Manarola at sunset', t: 'from the Nessun Dorma terrace',
      d: 'The view back at the village from the cemetery path is the image of the Cinque Terre. Go an hour before sunset and expect company.' },
    { n: 'Corniglia', t: '382 steps up from the station',
      d: 'The only one of the five not on the water, on a headland a hundred metres up. The staircase filters out a good proportion of visitors, which is exactly why it is the calmest.' },
    { n: 'Swimming', t: 'Monterosso and Vernazza',
      d: 'Monterosso has the only real sand beach. Elsewhere it is rocks and ladders into deep water, which is better if you can manage it.' },
    { n: 'The wine', t: 'Sciacchetrà and local white',
      d: 'The terraces make a sharp dry white and, rarely, Sciacchetrà, a sweet passito from dried grapes that is produced in tiny quantities and is expensive for good reason.' }
  ],
  when: 'April to early June and mid-September to October. July and August are extremely crowded and hot on the paths. Winter is quiet but many places close and paths can be shut by weather.',
  stay: 'Two nights to walk the coast properly. Rooms in the villages are small, expensive and booked far ahead; Levanto and La Spezia are cheaper bases ten minutes away by train.',
  move: 'The regional train runs through tunnels between all five villages in a couple of minutes each and is the backbone. Boats run between all but Corniglia in season and give the best views. Cars are effectively useless — the villages are closed to them.',
  eat: 'Pesto, which was invented in Liguria, with trofie or trenette and green beans and potato in the same bowl. Anchovies from Monterosso, salted or marinated. Focaccia, and farinata, a chickpea pancake.'
},

'BAS-matera': {
  intro: [
    'Matera is two ravine sides of caves that people have lived in continuously for around 9,000 years, which makes it one of the oldest permanently inhabited settlements on earth. The Sassi — the two cave districts — are dug into soft limestone, and the characteristic structure is a carved chamber at the back with a built facade at the front, so what looks like a town of houses is mostly a town of holes.',
    'In 1952 the Italian government forcibly emptied the Sassi. Carlo Levi’s book had described families of ten sharing single caves with their livestock, with malaria and infant mortality to match, and it caused a national scandal — la vergogna nazionale, the shame of Italy. Fifteen thousand people were moved to new housing and the caves were left empty and illegal to enter for thirty years.',
    'The reversal is remarkable. Squatters and then architects moved back in the 1980s, UNESCO listed it in 1993, and in 2019 it was European Capital of Culture. The same caves are now hotels and restaurants. It is worth holding both halves of that story in mind while you walk around, because the prettiness is very recent.'
  ],
  see: [
    { n: 'Sasso Caveoso and Sasso Barisano', t: 'walk both',
      d: 'The two districts, separated by the spur with the cathedral on it. Caveoso is rawer and more obviously cave-like; Barisano has more carved facades. Get lost in both; the stepped lanes double as roofs.' },
    { n: 'Casa Grotta di Vico Solitario', t: '30 minutes',
      d: 'A cave house furnished exactly as it was when families were evicted in the 1950s, with the bed, the loom, the cistern and the stall for the mule a metre from where people slept. The single most useful thing to see here and it costs almost nothing.' },
    { n: 'The rock churches', t: 'Santa Lucia alle Malve, Madonna delle Virtù',
      d: 'More than 150 churches were cut into the rock from the 8th century onwards, many with Byzantine frescoes still on the walls. Santa Lucia alle Malve has the best surviving painting.' },
    { n: 'The Murgia Timone belvedere', t: 'across the ravine',
      d: 'The view of the whole of Matera from the opposite side of the gorge, reached by a path down through the canyon and up the other side, or a short drive. Go at sunset, and again after dark when the Sassi are lit.' },
    { n: 'The Palombaro Lungo', t: 'under the main square',
      d: 'An enormous cistern cut fifteen metres into the rock beneath Piazza Vittorio Veneto, only rediscovered in 1991. Water management is the reason a town could exist here at all.' },
    { n: 'MUSMA', t: 'contemporary sculpture in caves',
      d: 'A sculpture museum in a palazzo whose lower floors are caves, which turns out to be an unusually good setting for it.' }
  ],
  when: 'April to June and September to October. Summer is extremely hot — the stone holds heat — and winter can be cold and wet, though the Christmas living nativity in the Sassi is a real event.',
  stay: 'Two nights, and stay in a cave hotel. It is the whole point and the good ones are not expensive by Italian standards.',
  move: 'On foot, and expect a great deal of up and down on uneven steps. Luggage is a genuine problem — ask your hotel how close a car can get before you book.',
  eat: 'Pane di Matera, a huge sourdough with IGP protection that keeps for a week. Also orecchiette, cruschi peppers (dried, then flash-fried until they shatter), and lamb.'
},

'VEN-verona': {
  intro: [
    'Verona sits inside a tight loop of the Adige with a Roman street grid still legible underneath the medieval one, and it has been strategically important for two thousand years because it controls the route from Italy to the Brenner Pass. That gave it Roman monuments, a ruling dynasty of some brutality in the Scaligeri, and a long Venetian period.',
    'The arena is the thing. Built around 30 AD, it is the third largest Roman amphitheatre to survive and the only one still in regular use for its original purpose of putting on spectacles for very large crowds — around 15,000 people a night for the opera season, which has run since 1913.',
    'The Juliet business is entirely invented. The balcony was added to a 14th-century house in 1936 to give the tourists something to look at, and the bronze statue below it is a 1960s copy. It is harmless and extremely crowded, and the rest of the city is much better.'
  ],
  see: [
    { n: 'Opera at the Arena', t: 'June to early September',
      d: 'Sit on the stone steps with a cushion rather than in the padded seats if you want the real thing, and bring something warm. Aida is the traditional production and the scale of the staging is the point. The acoustics are unamplified and astonishing.' },
    { n: 'Castelvecchio and its museum',
      d: 'A Scaligeri fortress on the river, famously restored by Carlo Scarpa in the 1960s in a way that is studied by architects as carefully as the collection is by art historians. The fortified bridge beside it was blown up in 1945 and rebuilt from the river bed.' },
    { n: 'San Zeno Maggiore',
      d: 'The finest Romanesque church in northern Italy, with 48 bronze door panels from the 11th and 12th centuries and a Mantegna altarpiece inside. A fifteen-minute walk from the centre and usually quiet.' },
    { n: 'The Scaliger tombs', t: 'Santa Maria Antica',
      d: 'Gothic funeral monuments on an extravagant scale, suspended in the air behind wrought iron in a small square. The family had names like Mastino, Cangrande and Cansignorio — Mastiff, Big Dog and Lord Dog — which gives the flavour.' },
    { n: 'Torre dei Lamberti', t: 'lift available',
      d: 'Eighty-four metres over Piazza delle Erbe, with the whole Roman grid and the river loop laid out beneath you.' },
    { n: 'Giardino Giusti', t: 'across the river',
      d: 'A 16th-century Renaissance garden with a cypress avenue and a grotesque mask in the cliff at the back, which Goethe admired. Climb to the top terrace for the city.' },
    { n: 'Valpolicella', t: 'half day, just north',
      d: 'The hills immediately north make Amarone, from grapes dried on racks for months before pressing. Several estates visit by appointment and it is twenty minutes from the city.' }
  ],
  when: 'April to June and September to October. The opera season fills the city from late June; book accommodation well ahead for it. Summer is hot in the Po plain.',
  stay: 'Two days, or one long one. A good stop between Venice and Milan, and a base for Lake Garda, thirty minutes away.',
  move: 'Walk; the centre is compact and inside the river loop. The station is a fifteen-minute walk or a short bus ride from Piazza Brà.',
  eat: 'Horse and donkey are traditional here and appear as pastissada de caval. Less alarmingly: risotto all’Amarone, bigoli pasta, and Monte Veronese cheese. Soave and Valpolicella are the local wines.'
},

'TOS-siena': {
  intro: [
    'Siena lost. That is the key to the city: it was Florence’s equal and rival through the 13th century, then the Black Death killed perhaps two thirds of the population in 1348, and the recovery never came. Florence finally took it in 1555. The consequence is that Siena stopped building, and what stands is a Gothic city that was never Renaissance-ed over.',
    'It is built on three ridges, which is why nothing is flat and why the Campo — the shell-shaped square where the ridges meet — works as it does. The square slopes towards the Palazzo Pubblico at the bottom, is paved in brick divided into nine segments for the Council of Nine who governed the city, and functions as a public living room where people simply sit on the ground.',
    'The Palio, run twice each summer, is not a tourist event that locals tolerate. It is a contest between the seventeen contrade — neighbourhoods with their own flags, churches, museums and baptismal fonts — that structures social life year-round. The race lasts about ninety seconds.'
  ],
  see: [
    { n: 'The Campo and the Palazzo Pubblico',
      d: 'Inside the palace is Lorenzetti’s Allegory of Good and Bad Government from the 1330s, a vast secular fresco cycle showing what happens to a city governed well and badly. It is one of the most remarkable political images ever painted and very few people are looking at it.' },
    { n: 'The Torre del Mangia', t: '400 steps, timed entry',
      d: 'Built deliberately to the same height as the cathedral so that church and state stood level. The climb is narrow and the view over the terracotta roofs to the hills is the best in Tuscany.' },
    { n: 'The Duomo', t: 'allow 2 hours with the complex',
      d: 'Striped black and white marble inside and out, a Nicola Pisano pulpit, a Donatello bronze, and a floor of 56 inlaid marble panels that is uncovered for only a few weeks a year, usually from late June to July and again in autumn.' },
    { n: 'The Piccolomini Library', t: 'inside the cathedral',
      d: 'Pinturicchio’s fresco cycle from 1502, colours still startling, around a room of illuminated choir books. One of the best-preserved interiors of its date anywhere.' },
    { n: 'The Facciatone', t: 'part of the museum ticket',
      d: 'Siena began an enormous cathedral extension in 1339 and the plague stopped it. The unfinished wall still stands, and you can climb to the top of it and look out through windows that were meant to be inside a nave.' },
    { n: 'Santa Maria della Scala', t: 'opposite the cathedral',
      d: 'A medieval hospital in use for 800 years, now a museum, with a 15th-century frescoed ward showing the care of foundlings. Enormous and underrated.' },
    { n: 'The contrada museums', t: 'by arrangement',
      d: 'Each neighbourhood keeps its Palio banners and history. They are not formally open but several will arrange visits, and it is the way to understand what the race means.' }
  ],
  when: 'April to June and September to October. The Palio runs on 2 July and 16 August — the city is packed for days around each and accommodation triples in price. Trial races in the preceding days are easier to see.',
  stay: 'Two days for the city. Also the best base for the Val d’Orcia, San Gimignano and Montalcino.',
  move: 'On foot, uphill. The historic centre is closed to traffic; park in the garages below and take the escalators up.',
  eat: 'Pici, a thick hand-rolled pasta, with garlic or wild boar. Also panforte and ricciarelli, both medieval. Chianti Classico starts just north; Brunello is an hour south.'
},

'TOS-pisa': {
  intro: [
    'Pisa was a maritime republic with a fleet that fought Saracens across the Mediterranean, and the Field of Miracles was paid for by the proceeds. The four buildings on it — cathedral, baptistery, campanile and cemetery — were built between 1063 and the 14th century on a single expanse of grass, deliberately separated rather than crowded together as they would be in a normal medieval town.',
    'The tower began leaning before the third storey was finished, in 1178, because the subsoil is soft marine clay. Construction stopped for nearly a century, which as it happens let the ground consolidate and is the reason the tower is standing at all. The upper storeys were built at an angle to correct the lean, which is why it is slightly banana-shaped.',
    'Most people come for two hours and see only the Field of Miracles, which is a shame: Pisa is a real university city of 90,000 with a good riverfront and almost no visitors three streets away.'
  ],
  see: [
    { n: 'The Leaning Tower', t: 'timed ticket, 251 steps',
      d: 'Climbing it is genuinely strange — the staircase spirals so the lean shifts from one side of you to the other, and the steps are worn into troughs. Numbers are limited and bags are not allowed. Book ahead.' },
    { n: 'The Baptistery',
      d: 'The largest in Italy, with the Nicola Pisano pulpit of 1260 that is usually treated as the start of Italian Gothic sculpture. The attendants demonstrate the acoustics every half hour by singing a note and letting it resolve into a chord.' },
    { n: 'The Cathedral',
      d: 'Free with any other ticket but you still need to take a timed slot. A Giovanni Pisano pulpit, a gilded ceiling, and the lamp that supposedly gave Galileo the idea for the pendulum, which it did not — the lamp postdates him.' },
    { n: 'The Camposanto',
      d: 'A cloistered cemetery built around soil said to have been shipped from Golgotha. Allied incendiary fire in 1944 melted the lead roof onto the frescoes; the restored Triumph of Death is extraordinary, and the fire also revealed the sinopia underdrawings, now in their own museum.' },
    { n: 'Piazza dei Cavalieri', t: '5 minutes away',
      d: 'Vasari rebuilt a medieval square into a Renaissance one for the Knights of St Stephen. It is now the heart of the Scuola Normale, Italy’s most selective university, and is usually empty of visitors.' },
    { n: 'The riverfront and Santa Maria della Spina',
      d: 'A tiny Gothic church of white marble on the Arno embankment, built to hold a thorn from the crown. The lungarni are where students drink in the evening.' }
  ],
  when: 'Any time; spring and autumn are most comfortable. The Field of Miracles is busiest from ten to four.',
  stay: 'Half a day covers the monuments. A full day if you want the rest of the city, which is worth it. Easy as a day trip from Florence — an hour by train — or combined with Lucca.',
  move: 'The airport is two kilometres from the centre with an automated shuttle to the station. Walk from the station to the Field of Miracles in about twenty-five minutes, or take the bus.',
  eat: 'Away from the Field of Miracles, where the food is poor. The Borgo Stretto area and the far side of the river have student prices and better cooking.'
},

'UMB-assisi': {
  intro: [
    'Assisi climbs the side of Monte Subasio in pink and white limestone, and it has been a destination for pilgrims since the 13th century. Francesco Bernardone, the son of a cloth merchant, gave away his inheritance in the square here in about 1206, founded an order on literal poverty, and was canonised two years after his death in 1226.',
    'The basilica built over him is the paradox of the place: an enormous, richly decorated double church raised in honour of a man who rejected property. It was also one of the most consequential building sites in European art, because Giotto and the painters around him worked out how to put real bodies in real space on its walls.',
    'A major earthquake in 1997 brought down part of the upper church vault, killing four people and destroying frescoes by Cimabue. The restoration took two years and tens of thousands of fragments were reassembled by hand.'
  ],
  see: [
    { n: 'The Basilica of San Francesco', t: 'free, dress code',
      d: 'Two churches stacked. The lower is dim, low and Romanesque, with Lorenzetti and Simone Martini; the upper is tall and Gothic, with the 28-scene Life of St Francis cycle usually attributed to Giotto. The tomb is in the crypt below both. No photography and silence is enforced.' },
    { n: 'The Basilica of Santa Chiara',
      d: 'Clare founded the female order and is buried here, along with the crucifix from San Damiano that is said to have spoken to Francis. The striped facade and flying buttresses are hard to miss.' },
    { n: 'The Eremo delle Carceri', t: '4 km uphill, or drive',
      d: 'The woodland hermitage where Francis went to pray, on the slope above the town among holm oaks. Tiny cells cut into the rock, an ancient tree, and genuine quiet. This gets closest to the man rather than the institution.' },
    { n: 'San Damiano', t: '20 minutes below the walls',
      d: 'The small church Francis rebuilt with his own hands and where Clare lived for forty years. Much less visited than the basilicas and much more affecting.' },
    { n: 'The Roman temple on Piazza del Comune',
      d: 'A 1st-century BC temple to Minerva with its six Corinthian columns still standing, converted into a church. Goethe came to Assisi specifically for this and ignored the basilica.' },
    { n: 'Rocca Maggiore', t: 'steep climb',
      d: 'The fortress above the town, with the whole Umbrian valley laid out and the best view back down over the basilica.' }
  ],
  when: 'Spring and autumn. The Feast of St Francis on 3–4 October and Calendimaggio in May both fill the town. Summer is hot and heavily coached; the town is much better in the evening once the day groups leave.',
  stay: 'One night, which lets you have the basilica early and the town at dusk. Two if you want the hermitages and walks on Subasio.',
  move: 'The town is steep and entirely walkable; the station is down the hill at Santa Maria degli Angeli with a frequent bus. Park below the walls.',
  eat: 'Umbrian: strangozzi pasta, black truffle from Norcia, lentils from Castelluccio, wild boar, and Sagrantino from Montefalco nearby, which is one of the most tannic red wines in Italy.'
},

'PUG-alberobello': {
  intro: [
    'A trullo is a dry-stone hut with a conical corbelled roof, built without mortar. There are thousands across the Valle d’Itria and about 1,500 concentrated in two districts of Alberobello, which is why those two districts are a UNESCO site and the town is on every Puglia itinerary.',
    'The standard explanation for why they were built without mortar is a tax dodge: the Kingdom of Naples taxed permanent dwellings, and a building that could be pulled down quickly when the inspector was coming was not, technically, permanent. Historians argue about how literally true this is, but the technique is genuinely ancient and genuinely mortarless.',
    'Rione Monti, the larger district, is almost entirely souvenir shops now. Aia Piccola, across the main road, is still mostly residential and gives a much better sense of what a trullo neighbourhood is. Go to both, and give the second one more time than you planned.'
  ],
  see: [
    { n: 'Rione Monti', t: 'over 1,000 trulli',
      d: 'The photogenic hillside. Go early or late; by eleven the lanes are solid. Look up at the pinnacles on the roofs, which are all different, and at the whitewashed symbols painted on some cones.' },
    { n: 'Aia Piccola', t: 'the quiet district',
      d: 'Four hundred trulli, mostly lived in, across the main street from Monti. Washing lines, cats, people. This is the one to walk slowly.' },
    { n: 'Trullo Sovrano', t: 'small museum',
      d: 'The only two-storey trullo, built in the 18th century, furnished as a house. Ten minutes and it explains the construction better than looking at the outside of a hundred of them.' },
    { n: 'The Belvedere Santa Lucia',
      d: 'The viewpoint over the whole of Rione Monti. Sunset is the moment, and the terrace is small.' },
    { n: 'Locorotondo and Cisternino', t: 'both within 15 km',
      d: 'Two hill towns in the same valley, whitewashed and almost unvisited by comparison. Locorotondo is laid out in concentric circles; Cisternino has butchers who grill your meat for you at the table in the evening.' },
    { n: 'The Valle d’Itria by car', t: 'half day',
      d: 'The countryside between the towns is full of isolated trulli among olive groves and dry-stone walls, which is the real landscape the town is an exaggeration of.' }
  ],
  when: 'April to June and September to October. July and August bring heat and coach parties in equal measure.',
  stay: 'Half a day for the town, and most people see it as a stop rather than a base. Staying overnight in a converted trullo is a better experience than the daytime visit.',
  move: 'Car. The regional FSE train line from Bari is slow and infrequent. Everything in the Valle d’Itria is twenty minutes from everything else by road.',
  eat: 'Orecchiette with cime di rapa, burrata from Andria, fava bean purée with chicory, and bombette — rolled pork parcels grilled at the butcher. Primitivo and Negroamaro are the wines.'
},

'LOM-milan': {
  intro: [
    'Milan is the city where Italy goes to work, and visitors who arrive expecting Florence are often disappointed for about a day before they adjust. It is the financial and industrial capital, the fashion and design capital, and it has been bombed, rebuilt and rebuilt again, which means its beauty is concentrated rather than ambient.',
    'When it is good it is very good. The cathedral is the largest Gothic building in Italy and took nearly six centuries to finish. The Last Supper is here. La Scala is here. And the design industry is not a museum but a working concern — the Salone del Mobile each April is the largest furniture fair in the world and turns the entire city into an exhibition.',
    'It is also the best-connected city in the country, with high-speed trains everywhere and the lakes less than an hour away, which makes it a far better base than its reputation suggests.'
  ],
  see: [
    { n: 'The Duomo and its roof', t: 'take the terraces ticket',
      d: '3,400 statues, 135 spires, and a roof you can walk on among the pinnacles and flying buttresses with the Alps visible on a clear day. The terraces are the main event; the interior is dark and vast and worth twenty minutes.' },
    { n: 'The Last Supper', t: 'book months ahead',
      d: 'Leonardo painted it in an experimental technique that began failing within his lifetime, and what survives is fragile. Entry is fifteen minutes, twenty-five people at a time, and tickets are released in batches and go immediately. Set a reminder.' },
    { n: 'The Galleria Vittorio Emanuele II',
      d: 'An 1877 iron-and-glass arcade joining the cathedral to La Scala, and the model for every shopping arcade since. Spinning on the bull mosaic’s testicles is the local superstition; the floor has a hole worn in it.' },
    { n: 'The Pinacoteca di Brera',
      d: 'Mantegna’s foreshortened Dead Christ, Piero della Francesca’s Montefeltro Altarpiece, Caravaggio, Raphael. One of the great collections in Italy, in a neighbourhood of art students and good bars.' },
    { n: 'Navigli at aperitivo', t: 'from six',
      d: 'The surviving canals, part of a system Leonardo worked on, now lined with bars. Milanese aperitivo means a drink with a substantial buffet included, and the Navigli is where the custom is most entrenched.' },
    { n: 'Fondazione Prada',
      d: 'A converted distillery by Rem Koolhaas with a gold-leafed tower and a bar designed by Wes Anderson. The best contemporary art space in the country and a clear statement of what Milan is now.' },
    { n: 'Cimitero Monumentale',
      d: 'An open-air sculpture gallery where industrialist families competed in funerary architecture. Free, strange and nearly empty.' },
    { n: 'Santa Maria presso San Satiro', t: 'five minutes from the Duomo',
      d: 'Bramante had no room for a choir so he painted one in false perspective less than a metre deep. Walk to the side and watch it collapse. Free, tiny, and a perfect demonstration of Renaissance perspective.' }
  ],
  when: 'April to June and September to October. August empties the city almost entirely — many restaurants close for weeks. Winter is grey and the Po valley air quality is at its worst; check it before planning a long walk.',
  stay: 'Two days for the city. Excellent as a base: Como, Bergamo, Verona and Turin are all under two hours by train.',
  move: 'The metro is fast, clean and covers everything. Trams include 1920s wooden cars still in daily service. The centre is walkable between the Duomo, Brera and Castello.',
  eat: 'Risotto alla milanese with saffron and bone marrow, cotoletta (breaded veal, bone in), ossobuco, and panettone at Christmas, which is from here. Aperitivo is at six and is practically compulsory.'
},

'EMR-bologna': {
  intro: [
    'Bologna has three traditional nicknames and they are all accurate: la dotta, the learned, for a university founded in 1088 and generally reckoned the oldest in the world; la grassa, the fat, for the food; and la rossa, the red, for both the brick and a long post-war history of communist municipal government.',
    'The porticoes are the defining feature — around 62 kilometres of covered arcade in the city, 38 of them in the historic centre, built originally so that upper storeys could be extended over the street to house a growing student population. They are a UNESCO site, and they mean you can cross the city in the rain without getting wet.',
    'It is a student city of 90,000 undergraduates, which keeps it young, cheap in parts, and busy at night in a way that Florence is not. It is also, by common consent among Italians, where you eat best.'
  ],
  see: [
    { n: 'Piazza Maggiore and San Petronio',
      d: 'The basilica was intended to be larger than St Peter’s and the Vatican objected, so the facade is still half-finished in bare brick above the marble. Inside is a meridian line 67 metres long laid by Cassini in 1655 that still works.' },
    { n: 'The two towers', t: 'Asinelli, 498 steps',
      d: 'Bologna had perhaps a hundred medieval tower-houses and about twenty remain. The Asinelli is 97 metres and climbable by wooden staircase; the Garisenda next to it leans so badly Dante used it as a simile and it is currently closed and braced.' },
    { n: 'The Quadrilatero', t: 'mornings',
      d: 'The medieval market streets beside Piazza Maggiore, still organised by trade, with fishmongers, fresh pasta windows where you can watch tortellini being folded, and salumerie hung with mortadella.' },
    { n: 'The Portico di San Luca', t: '3.8 km, 666 arches',
      d: 'The longest portico in the world, running from the city gate up the hill to the sanctuary of San Luca. It takes about an hour uphill, entirely covered, and is used by locals as an exercise route.' },
    { n: 'The Archiginnasio and the Anatomical Theatre',
      d: 'The old university building, with its walls covered in the coats of arms of students, and a 17th-century dissection theatre panelled in spruce with two skinned wooden figures holding up the canopy.' },
    { n: 'Santo Stefano', t: 'the seven churches',
      d: 'A complex of interlinked buildings from the 5th to the 13th century around two courtyards, meant to reproduce the holy sites of Jerusalem. Atmospheric and free.' },
    { n: 'The canals', t: 'Finestrella on Via Piella',
      d: 'Bologna had a canal network that powered silk mills and was mostly covered over in the 20th century. A small window in a wall on Via Piella opens onto one of the surviving stretches and is a minor cult attraction.' }
  ],
  when: 'Spring and autumn. The Po valley is humid and hot in summer and foggy in winter. The university year means the city is liveliest from October to May.',
  stay: 'Two days, and it is an excellent base — Parma, Modena, Ravenna and Ferrara are all under an hour and a half, and Florence is 37 minutes by fast train.',
  move: 'Walk, under the porticoes. The centre is compact and largely limited to residents’ traffic.',
  eat: 'Tagliatelle al ragù — never spaghetti, never called bolognese here. Tortellini in brodo, lasagne verdi, mortadella, and Parmigiano from down the road. The surrounding region also gives you balsamico from Modena and prosciutto and Parmigiano from Parma.'
},

'TAA-tre-cime-di-lavaredo': {
  intro: [
    'Three parallel towers of pale dolomite rising to 2,999 metres, with near-vertical north faces that were among the great prizes of European climbing. They are the most recognisable silhouette in the Alps and the single most photographed thing in the Dolomites.',
    'The front line of the First World War ran directly through here. Both Italian and Austro-Hungarian positions were dug into the rock around the towers, and you walk past tunnels, trenches and gun emplacements on the standard circuit without needing to detour.',
    'The access is a toll road from Misurina up to Rifugio Auronzo at 2,320 metres, which does most of the climbing for you. It is expensive, and the car park fills by about nine in high summer, after which they turn people away at the bottom.'
  ],
  see: [
    { n: 'The circuit', t: '10 km, 4 hours, 350m ascent',
      d: 'Go anticlockwise from Rifugio Auronzo: the famous north-face view appears gradually as you come round, which is better than having it immediately. Well-marked, no technical difficulty, but it is high and the weather turns fast.' },
    { n: 'Rifugio Locatelli', t: 'the view point',
      d: 'The hut directly opposite the three north faces. This is the photograph. It serves food and lets rooms, and staying overnight means seeing the faces at both sunrise and sunset without the day crowds.' },
    { n: 'The war tunnels on Monte Paterno', t: 'torch and helmet',
      d: 'A via ferrata route through Italian wartime galleries bored into the mountain opposite. Requires kit and a head for heights; the entrances are visible from the main path.' },
    { n: 'Lago di Misurina', t: 'below the toll road',
      d: 'A lake reflecting the Sorapis group, with a sanatorium on the shore built because the air here was held to be good for asthma. Five minutes and worth it on the way up or down.' },
    { n: 'Sunrise from the Auronzo side', t: 'before 6am',
      d: 'The enrosadira hits the southern faces first. Drive up before dawn — the toll booth is unmanned early — and you will have the place to yourself.' }
  ],
  when: 'Late June to early October. The toll road closes with snow, usually from November to late May. Even in August the summit area can drop below freezing, and afternoon thunderstorms are common; start early.',
  stay: 'A day for the circuit. A night at Locatelli or Auronzo if you want the light.',
  move: 'Car and toll road, or the seasonal bus from Cortina and Dobbiaco, which avoids the car park problem entirely and is the better option in August.',
  eat: 'The rifugi serve proper mountain food — barley soup, canederli, goulash and strudel — at reasonable prices considering the altitude.'
},

'PUG-lecce': {
  intro: [
    'Lecce is built of a local limestone so soft it can be carved with a knife and which hardens on exposure to air. That single geological fact produced the most extravagant baroque in Italy: facades crawling with fruit, beasts, cherubs, saints and foliage, carved deep and in enormous quantity through the 17th century, because the material allowed it and the Counter-Reformation wanted it.',
    'It is often called the Florence of the South, which undersells how different it is. The stone is warm honey-gold rather than grey, the climate is North African in summer, and the city sits in the flat olive country of the Salento, closer to Albania than to Rome.',
    'Underneath the baroque is a Roman town — there is an amphitheatre in the middle of the main square, excavated in the 1930s and still half buried under the buildings around it.'
  ],
  see: [
    { n: 'Basilica di Santa Croce',
      d: 'The high point of Lecce baroque, worked on for over a century. The lower facade is relatively restrained and the upper is pandemonium: a rose window held up by beasts and caryatids. Stand across the street and give it ten minutes.' },
    { n: 'Piazza del Duomo',
      d: 'A closed square with only one entrance, which was defensive, and which makes walking in feel like entering a room. Cathedral, campanile, bishop’s palace and seminary, all floodlit at night and one of the finest baroque spaces anywhere.' },
    { n: 'The Roman amphitheatre', t: 'Piazza Sant’Oronzo',
      d: 'Seating for 25,000, two thirds of it still under the modern city. You look down into it from the square, which is an odd and very Italian arrangement.' },
    { n: 'Papier-mâché workshops', t: 'cartapesta',
      d: 'A Lecce speciality since the 17th century, when the city was too poor for marble statues and made saints out of paper and glue instead. Several workshops still work and will show you.' },
    { n: 'The Faggiano Museum',
      d: 'A man digging for a broken sewer pipe in 2001 found a Templar chapel, a Roman granary and a Messapian tomb under his house. He spent seven years excavating instead of fixing the plumbing. Now a private museum and completely charming.' },
    { n: 'Salento beaches', t: '30-45 minutes either side',
      d: 'Lecce is between two seas. The Ionian side at Porto Cesareo and Punta Prosciutto has white sand and shallow water; the Adriatic side at Otranto and Torre dell’Orso is rockier and clearer.' }
  ],
  when: 'May, June, September, October. July and August are extremely hot — over 35°C regularly — and the Salento fills with Italian holidaymakers.',
  stay: 'Two days for the city, more as a base for the Salento. The south of Puglia needs a car.',
  move: 'Walk the centre. A car is necessary for the coast and the surrounding towns. Trains to Bari take an hour and a half.',
  eat: 'Rustico leccese (puff pastry with béchamel and mozzarella), ciceri e tria with fried pasta, pasticciotto for breakfast, and puccia bread. The Salento makes heavy Negroamaro and Primitivo reds.'
},

'TOS-val-d-orcia': {
  intro: [
    'The Val d’Orcia is a UNESCO World Heritage Site for what amounts to its appearance, which is unusual and tells you something. The citation describes it as an agricultural landscape remade in the 14th and 15th centuries as an ideal — a working countryside deliberately shaped to look the way a well-governed land should look — and as the image that influenced Renaissance painting and, through it, the European idea of landscape itself.',
    'In practice it is rolling clay hills south of Siena, planted with wheat and vines, punctuated by cypress and isolated farmhouses, with four small towns on the ridges: Pienza, Montalcino, San Quirico d’Orcia and Castiglione d’Orcia. The clay erodes into bare grey gullies called crete and biancane, which is why some hillsides look stripped.',
    'It changes completely with the season. Green in April and May, gold and then shaved brown by late June, ploughed dark in autumn, often fogged in winter. The famous photographs are nearly all May or late June.'
  ],
  see: [
    { n: 'The Gladiator road', t: 'near San Quirico',
      d: 'The cypress-lined drive to Podere Baccoleno and the group of cypresses at Poggio Covili are the two most photographed spots in Tuscany. They are private property; photograph from the road and do not walk in.' },
    { n: 'Pienza', t: 'an hour is enough',
      d: 'Pius II demolished his birth village in 1459 and had Rossellino rebuild it as the first planned Renaissance town. The cathedral, palace and town hall face each other across a trapezoidal square designed to exaggerate perspective.' },
    { n: 'Bagno Vignoni', t: 'any time, free to look',
      d: 'A village whose main square is a 16th-century thermal pool, steaming, with no houses on the fourth side. You cannot swim in the square itself but there are free hot pools in the rocks below and a spa hotel beside it.' },
    { n: 'Sant’Antimo', t: 'near Montalcino',
      d: 'A 12th-century Romanesque abbey standing alone in a valley of olive trees with nothing around it. Alabaster windows, carved capitals, and sometimes Gregorian chant.' },
    { n: 'Montalcino and Brunello', t: 'half day',
      d: 'A fortress town above the vineyards making Italy’s most expensive sangiovese. Dozens of estates take visitors by appointment; the fortress itself has a wine bar in the ramparts.' },
    { n: 'The Via Francigena', t: 'walk a stage',
      d: 'The medieval pilgrim road from Canterbury to Rome runs through the valley. The stage from San Quirico to Bagno Vignoni is about two hours on white gravel roads and is the best way to be in the landscape rather than driving past it.' },
    { n: 'Monte Amiata', t: 'south of the valley',
      d: 'An extinct volcano, 1,738 metres, forested in beech and chestnut and twenty degrees cooler than the valley in August. Almost no foreign visitors.' }
  ],
  when: 'Late April to mid-June is the green-and-flowering peak; late September and October for the harvest and the light. Late summer is shorn and brown, which some people prefer and most do not expect.',
  stay: 'Three nights in an agriturismo. This is a place to stay in rather than drive through, and the roads and light are at their best early and late when day trippers are not here.',
  move: 'A car is essential. The strade bianche — unsealed white gravel roads — are normal and fine in a hire car if you go slowly.',
  eat: 'Pici, pecorino di Pienza at various ages, cinta senese pork, and the wines: Brunello from Montalcino, Vino Nobile from Montepulciano, Orcia from in between.'
},

/* ===================== CAMPANIA (rest) ===================== */
'CAM-ravello': {
  intro: [
    'Ravello sits 350 metres directly above the Amalfi Coast on a shelf between two gorges, and the altitude is the whole character of the place. It is cooler, quieter and greener than the towns on the water, it has almost no through traffic because the road dead-ends here, and the views are not along the coast but down onto it.',
    'It has been a refuge for people avoiding other people since the 13th century, when Amalfi merchants built villas up here. Wagner finished the second act of Parsifal in the garden of Villa Rufolo and declared he had found Klingsor’s magic garden; Gore Vidal lived down the road for thirty years; Greta Garbo came here to not be looked at.',
    'The Ravello Festival each summer stages concerts on a platform cantilevered out over the cliff with nothing behind the orchestra but a thousand feet of air and the Tyrrhenian. It is the best concert setting in Europe and it is not close.'
  ],
  see: [
    { n: 'Villa Cimbrone and the Terrace of Infinity', t: 'allow an hour',
      d: 'A long avenue through gardens ends at a stone balustrade lined with marble busts, and beyond it there is simply nothing — the cliff drops away and the horizon is sea. Go at opening or in the last hour; the middle of the day puts a coach party on it.' },
    { n: 'Villa Rufolo', t: 'in the centre',
      d: 'Moorish cloisters and a tiered garden hanging over the coast, with the festival stage built into the lower terrace. The Arab-Norman arcading is some of the best surviving domestic architecture of its date in Italy.' },
    { n: 'The Duomo and its bronze doors',
      d: 'Fifty-four cast panels from 1179, two extraordinary inlaid marble pulpits, and a chapel holding a phial of blood said to liquefy every year. Small, cool, usually empty.' },
    { n: 'The Ravello Festival', t: 'late June to September',
      d: 'Concerts on the cliff-edge stage, often at sunset. Book ahead — there are only a few hundred seats and the famous dawn concert in August sells out months in advance.' },
    { n: 'The walk down to Minori or Atrani', t: '45 minutes, steep',
      d: 'Old stepped mule paths drop through lemon terraces to the coast road. Much better than the bus, entirely downhill, and you can get the bus back up.' },
    { n: 'Scala', t: 'across the valley',
      d: 'The oldest settlement on the coast, facing Ravello from the opposite slope, with a handful of residents and no visitors at all. Twenty minutes’ walk and a completely different silence.' }
  ],
  when: 'May, June, September. The festival runs through the summer. Many places close from November to March, and Ravello at altitude is noticeably cooler than the coast — bring a layer even in August.',
  stay: 'Two nights. Ravello is the best base on the Amalfi Coast if you value quiet over being on the water, and the bus down takes twenty-five minutes.',
  move: 'SITA bus up from Amalfi, which is a spectacular and alarming climb. The town centre is pedestrian only and everything is within ten minutes on foot.',
  eat: 'Better value than the coast below, because it is harder to reach. Local specialities are lemon-based and the ceramics shops are the good ones on this coast.'
},

'CAM-amalfi': {
  intro: [
    'Amalfi is hard to credit now, but between the 9th and 11th centuries this was an independent maritime republic trading with Byzantium, Egypt and North Africa on equal terms with Venice and Pisa. Its maritime code governed Mediterranean shipping for six centuries. The population was around 70,000; today it is about 5,000.',
    'The decline was not gradual. Pisa sacked it twice in the 1130s, and then in 1343 a seaquake and tidal wave took much of the lower town and the harbour into the sea, where parts of it have been found by divers. What remains is a small town wedged in a ravine with an extraordinary cathedral at the top of a staircase.',
    'It is the transport hub of the coast — buses and ferries meet here — which means it is also the busiest and most thoroughly geared to visitors. The trick is to walk inland up the Valle dei Mulini, where the crowd evaporates within five minutes.'
  ],
  see: [
    { n: 'The Duomo di Sant’Andrea', t: '62 steps up',
      d: 'A striped Arab-Norman facade reached by a flight of steps that functions as the town’s grandstand. Inside, the Cloister of Paradise has interlaced pointed arches that would not look out of place in Fez, because the trading connection was real and constant.' },
    { n: 'The Paper Museum', t: 'Valle dei Mulini',
      d: 'Amalfi made paper from the 13th century using techniques learned from the Arabs, and the valley behind the town is lined with ruined mills. One still works, water-powered, and will show you a sheet made by hand.' },
    { n: 'The Valle delle Ferriere', t: '3 hours round trip',
      d: 'Keep walking up the valley past the mills into a damp wooded gorge with waterfalls and ferns that have survived since the last ice age. A nature reserve, twenty degrees cooler than the seafront, and almost nobody on it.' },
    { n: 'Atrani', t: '10 minutes on foot',
      d: 'Around the headland through a tunnel: the smallest municipality in southern Italy, with a proper piazza, a beach and residents. Most visitors never realise it is there.' },
    { n: 'The Arsenale', t: 'on the waterfront',
      d: 'The medieval shipyard where the republic built its galleys, with stone vaults still standing. Now a small museum holding the Tabula Amalphitana, the maritime law code.' },
    { n: 'Boats from the harbour',
      d: 'The coast was built to be seen from the water and Amalfi is the main departure point. Ferries to Positano, Capri and Salerno, or hire a small boat and find a cove with no road to it.' }
  ],
  when: 'May, June, September, October. The town is at its worst in the middle of an August day and at its best at eight in the morning or after the last ferry has gone.',
  stay: 'Two nights, or use it as the base for the coast since everything leaves from here. Rooms up the valley are cheaper and quieter than on the seafront.',
  move: 'Ferries and SITA buses both run from the seafront. The town itself is one main street up the ravine and a web of stepped alleys off it.',
  eat: 'Scialatielli, lemons in everything, and the sfogliatella Santa Rosa, invented at a convent along the coast at Conca dei Marini.'
},

'CAM-ischia': {
  intro: [
    'Ischia is volcanic, and that single fact separates it from Capri entirely. Where Capri is a block of limestone with cliffs, Ischia is a 46-square-kilometre volcanic island with hot springs, fumaroles, black and gold sand, vineyards on the slopes and a 788-metre peak in the middle. It is six times larger than Capri and has about ten times the resident population.',
    'The thermal water is the reason most Italians come. There are dozens of spa parks, some of them vast terraced gardens of pools at different temperatures, and at Sorgeto you can swim in the sea where hot springs boil up through the shingle — free, open all night, and genuinely strange in winter.',
    'It is also far less fashionable than its neighbours, which is a recommendation. Ischia is where Neapolitan families go, and the food, the prices and the atmosphere follow from that.'
  ],
  see: [
    { n: 'Castello Aragonese', t: 'Ischia Ponte',
      d: 'A castle filling its own rocky islet, joined to the island by a 15th-century causeway. Inside are churches, a terrifying convent crypt where dead nuns were seated to decompose in public, and views over the whole bay. Allow two hours.' },
    { n: 'Giardini La Mortella', t: 'Forio',
      d: 'A subtropical garden created by the wife of the composer William Walton on a lava flow, with a Thai pavilion, a Victoria water lily house and chamber concerts in summer. One of the finest gardens in Italy.' },
    { n: 'Sorgeto', t: 'Panza, free, 234 steps down',
      d: 'A cove where thermal springs surface in the sea, so you sit in natural rock pools of hot water with cold waves breaking over you. Go at sunset or after dark. Take flip-flops; the stones get genuinely hot.' },
    { n: 'The thermal parks', t: 'Negombo or Poseidon',
      d: 'Negombo at Lacco Ameno is the handsomer, landscaped into a bay; Poseidon at Citara is the biggest, with twenty-odd pools stepping down a hillside. Full-day tickets, and Italians treat them as a day out rather than a treatment.' },
    { n: 'Monte Epomeo', t: '1.5 hours up from Fontana',
      d: 'The island’s 788m summit, a soft tufa plug you can scramble the last section of, with hermit cells carved into the rock near the top and the whole Bay of Naples beneath you.' },
    { n: 'Sant’Angelo', t: 'south coast',
      d: 'A car-free fishing village on an isthmus below a rocky headland, with the Maronti beach and its steaming fumaroles along the shore to the east.' },
    { n: 'The wine', t: 'Forio and the western slopes',
      d: 'Ischia has made wine since the Greeks and the vineyards are terraced on volcanic soil at serious gradients. Biancolella and Forastera are the whites; several small producers take visitors.' }
  ],
  when: 'May, June, September, October. The thermal parks make April and even winter viable, which is not true of Capri. August is busy with Italian holidaymakers.',
  stay: 'Three or four nights. Ischia rewards a proper stay far more than a day trip — the island is large and the spa habit takes time.',
  move: 'Buses circle the island frequently and cheaply; the CS and CD lines run clockwise and anticlockwise. Hire cars are allowed but parking is difficult. Ferries from Naples take an hour.',
  eat: 'Coniglio all’ischitana, rabbit braised in a terracotta pot, which is the island dish and a reminder that this was farmland before it was a resort. Also excellent seafood and the local whites.'
},

'CAM-sorrento': {
  intro: [
    'Sorrento sits on a tufa cliff facing directly across the bay at Vesuvius, which means the view from the town is the single most dramatic urban outlook in Italy. The old town is on top; the small marinas are reached by lifts, ramps and stairs cut into the rock below.',
    'It has been a resort longer than almost anywhere in Europe — the Romans built villas here, and the Grand Tour made it a fixture in the 18th century. The consequence is a town that is very good at receiving visitors, with large hotels, English widely spoken, and a slight sense of being a stage set. It is also extremely convenient.',
    'That convenience is the real argument for it. Sorrento is the junction: the Circumvesuviana to Pompeii and Naples, ferries to Capri, buses down the Amalfi Coast, and the Path of the Gods within reach. It is a far cheaper and easier base than the coast proper.'
  ],
  see: [
    { n: 'The view from Villa Comunale', t: 'free, at sunset',
      d: 'A small public garden on the cliff edge with Vesuvius framed across the water. This is the reason to be here and it costs nothing.' },
    { n: 'Marina Grande', t: 'below the town',
      d: 'The surviving fishing quarter, reached by steps down through a gate in the Greek walls. Restaurants on the water, boats pulled up on the shingle, and a different pace entirely from the Corso above.' },
    { n: 'Intarsio workshops', t: 'the old town',
      d: 'Sorrento has made inlaid wood since the 19th century and several workshops still cut veneer by hand. The small Museobottega della Tarsialignea explains it properly.' },
    { n: 'The Vallone dei Mulini',
      d: 'A ravine running right through the town with a ruined medieval flour mill at the bottom, abandoned and overgrown in its own humid microclimate. Visible from a railing on Via Fuorimura.' },
    { n: 'The Bagni della Regina Giovanna', t: '40 minutes’ walk west',
      d: 'A natural sea pool in the ruins of a Roman villa at Punta del Capo, connected to the open sea by an arch in the rock. Free, rocky, and full of locals rather than visitors.' },
    { n: 'Sant’Agata sui Due Golfi', t: 'bus, 20 minutes',
      d: 'A village on the ridge of the peninsula with views over both the Bay of Naples and the Gulf of Salerno at once, and one of the region’s most serious restaurants.' }
  ],
  when: 'April to June and September to October. Sorrento stays open through the winter better than the Amalfi Coast does, which makes it a viable low-season base.',
  stay: 'Three to five nights as a base for the whole bay. Two if you only want the town itself.',
  move: 'Circumvesuviana to Pompeii, Herculaneum and Naples. Ferries to Capri take twenty minutes. SITA buses down the Amalfi Coast. It is the best-connected point on the peninsula by a wide margin.',
  eat: 'Gnocchi alla sorrentina, lemon everything, and provolone del Monaco, a sharp aged cheese from the hills behind. Limoncello is made here from the oversized local sfusato lemons.'
},

'CAM-procida': {
  intro: [
    'Procida is four square kilometres, the smallest of the three islands in the Bay of Naples, and the only one that has not been remade by tourism. There are no grand hotels, no designer shops and no cliff-top villas. There is a working fishing fleet, a nautical school, about 10,000 residents and a great many very tall, very faded pastel houses.',
    'The colours are not decorative policy. Fishermen painted their houses in bright and distinct shades so that they could pick out their own from the sea, and the result at Marina Corricella is one of the most photographed harbours in Italy without the town having done anything else to deserve attention.',
    'It was Italian Capital of Culture in 2022, which brought a certain amount of notice, but the island remains the one you go to in order to not be anywhere in particular.'
  ],
  see: [
    { n: 'Marina Corricella', t: 'morning light',
      d: 'A semicircle of stacked pastel houses around a fishing harbour, with no road access — you arrive down steps. Restaurants put tables on the quay in the evening. This is the image of the island.' },
    { n: 'Terra Murata and the abbey', t: 'the high point',
      d: 'The fortified old town at 91 metres, with the Abbazia di San Michele Arcangelo and, beside it, a 19th-century prison that held political detainees until 1988 and can now be toured.' },
    { n: 'Chiaiolella and Vivara', t: 'the south end',
      d: 'A second harbour and a bridge to Vivara, a crescent-shaped islet that is the rim of a submerged crater, now a nature reserve with restricted access and a lot of birds.' },
    { n: 'Pozzo Vecchio beach', t: 'Il Postino beach',
      d: 'A small dark-sand cove where much of Il Postino was filmed, below a cemetery and backed by tufa cliffs.' },
    { n: 'Walking the whole island', t: '3 hours',
      d: 'It is small enough to cross on foot in forty minutes, and the lanes between the lemon gardens in the middle are where you understand that people actually live here.' }
  ],
  when: 'May, June, September. In August it fills with Neapolitans. Winter is quiet to the point of being shut, but the island stays inhabited in a way Capri does not.',
  stay: 'One or two nights, in a room above Corricella. Day trips work but you miss the evening, which is the best part.',
  move: 'Ferries and hydrofoils from Naples take twenty-five to forty minutes. On the island: one bus line, three-wheeled taxis, and walking. Cars are restricted in summer and pointless anyway.',
  eat: 'Fish, straight off the boats in Corricella. Also the lemon salad — the local lemons have a thick sweet pith eaten as a salad in its own right — and the lingua di bue pastry.'
},

'CAM-paestum': {
  intro: [
    'Three Greek temples stand nearly complete in a field south of Salerno, and they are older and better preserved than most of what survives in Greece itself. Poseidonia was founded around 600 BC by colonists from Sybaris, became Roman Paestum in 273 BC, and was abandoned in the early Middle Ages as the land turned to malarial swamp.',
    'That abandonment is why it survives. Nobody quarried the stone for a thousand years because nobody lived there, and the site was essentially rediscovered in the 18th century when a road was cut through it. The temples made an enormous impression on European neoclassicism — Goethe came, and so did every architect who followed him.',
    'It is also far less visited than it should be, being an hour and a half south of Naples with no coach circuit built around it. On a weekday in spring you can have the Temple of Hera largely to yourself.'
  ],
  see: [
    { n: 'The Temple of Hera II', t: 'the big one',
      d: 'Around 460 BC, Doric, with nearly all its columns and entablature standing and the inner colonnade still in place. Long misidentified as a temple of Neptune. It is the best-preserved Greek temple in Italy and arguably anywhere.' },
    { n: 'The Basilica (Temple of Hera I)',
      d: 'The oldest of the three, about 550 BC, with unusually swollen columns that show the Doric order still being worked out.' },
    { n: 'The Temple of Athena',
      d: 'Smaller, on higher ground at the north end, with an early use of Ionic capitals inside a Doric building.' },
    { n: 'The Tomb of the Diver', t: 'in the museum',
      d: 'The only surviving example of Greek figurative wall painting from this period: a young man diving into water, painted on the inside of a tomb lid around 470 BC and usually read as a metaphor for passing into death. Alone it justifies the museum ticket.' },
    { n: 'The city walls and the Roman town',
      d: 'Nearly five kilometres of circuit wall survive, along with the forum, amphitheatre and a swimming pool. Walking the full perimeter takes an hour and almost nobody does it.' },
    { n: 'The buffalo farms', t: 'all around the site',
      d: 'This is the heartland of mozzarella di bufala, and several farms between the ruins and the sea sell it made that morning. It is a different substance from what is exported.' }
  ],
  when: 'Spring and autumn. The site is flat, open and hot in summer; the plain also has mosquitoes in the evening. The poppies in April and May are worth timing for.',
  stay: 'Half a day for the site and museum. An agriturismo nearby makes a good overnight stop between the Amalfi Coast and Cilento.',
  move: 'Train from Salerno to Paestum station, a ten-minute walk from the gate. By car it is straightforward and there is parking.',
  eat: 'Mozzarella di bufala, from a farm rather than a shop. Also the artichokes of the Sele plain, and Cilento olive oil.'
},

'CAM-caserta': {
  intro: [
    'Charles VII of Naples wanted a palace to outdo Versailles, and in 1752 he commissioned Vanvitelli to build one twenty-five kilometres inland, far enough from the coast to be safe from naval bombardment. The result has 1,200 rooms, 1,742 windows, four courtyards and a park running three kilometres straight up the hill behind it.',
    'The numbers are the point. It is the largest royal palace in the world by volume, and the great staircase, the throne rooms and the palatine chapel are deliberately overwhelming. Star Wars used the interiors as a royal palace twice, which tells you how little set-dressing they needed.',
    'The garden is the better half. A single axis of pools and cascades climbs to a waterfall seventy-eight metres high fed by an aqueduct Vanvitelli built across three valleys, and beside it is an English garden laid out for Maria Carolina that is one of the earliest on the continent.'
  ],
  see: [
    { n: 'The Grand Staircase and the royal apartments',
      d: 'A hundred and sixteen steps of single-block marble under a vaulted ceiling, then a sequence of state rooms running the depth of the building. Allow two hours; the far rooms are much quieter than the first few.' },
    { n: 'The park axis', t: '3 km each way',
      d: 'Fountains and basins stepping up the hillside to the Great Cascade with Diana and Actaeon in marble at the top. There is a shuttle bus and bicycle hire; walking it both ways is six kilometres and in July that matters.' },
    { n: 'The English Garden', t: 'left of the cascade',
      d: 'Laid out in 1786 with artificial ruins, a cryptoporticus, exotic planting and a bathing Venus. Far less visited than the main axis and much more pleasant in the heat.' },
    { n: 'The Palatine Chapel',
      d: 'Modelled on the chapel at Versailles, bomb-damaged in 1943 and left partly unrestored, which is more affecting than a full restoration would have been.' },
    { n: 'The Belvedere di San Leucio', t: '4 km away',
      d: 'Ferdinand IV’s utopian silk-weaving colony, with its own progressive constitution guaranteeing equal inheritance and free schooling. The mills and the king’s apartments survive.' },
    { n: 'The Royal Theatre', t: 'inside the palace',
      d: 'A small 18th-century court theatre whose rear wall opens onto the park, so the gardens could be used as living scenery.' }
  ],
  when: 'Spring and autumn. The park has little shade and the walk is long. The palace is closed on Tuesdays.',
  stay: 'A full day. Easy from Naples — forty minutes by train — and the station is a few hundred metres from the gate.',
  move: 'Train from Napoli Centrale to Caserta. Inside the park, walk, cycle or take the shuttle.',
  eat: 'Caserta sits in mozzarella country, and the town has good simple places away from the palace gates where the food is priced for residents.'
},

'CAM-campi-flegrei': {
  intro: [
    'The Phlegraean Fields are a collapsed supervolcano west of Naples, thirteen kilometres across, with about half a million people living inside the caldera. It is one of the most closely monitored volcanic systems on earth, and the ground here visibly rises and falls — a phenomenon called bradyseism that lifted the town of Pozzuoli nearly two metres in the 1970s and 80s and forced an evacuation.',
    'The Romans understood this was a strange place and treated it as the entrance to the underworld. Virgil put the Sibyl’s cave at Cumae and the gate of Hades at Lake Avernus, both of which you can visit. They also built a resort here: Baiae was the most fashionable and most scandalous address in the empire, and much of it is now underwater because the ground sank.',
    'It is almost entirely unvisited compared to Pompeii, half an hour away in the other direction, and it is arguably stranger.'
  ],
  see: [
    { n: 'Solfatara', t: 'check access before going',
      d: 'A shallow crater of hissing fumaroles, boiling mud and sulphur-stained ground that the Romans identified as the forge of Vulcan. Closed to the public since a fatal accident in 2017; the surroundings and the steam are still visible from outside.' },
    { n: 'The underwater city of Baiae', t: 'glass-bottomed boat or dive',
      d: 'Streets, villas, mosaic floors and statue bases lying in a few metres of water in the bay, sunk by bradyseism. Boats run over it from Baia; diving it with a guide is better.' },
    { n: 'The Flavian Amphitheatre', t: 'Pozzuoli',
      d: 'The third largest in Italy, and crucially you can walk the full underground service level — the tunnels, cages and lift shafts that raised animals into the arena — which is sealed off at the Colosseum.' },
    { n: 'The Cave of the Sibyl', t: 'Cumae',
      d: 'A 130-metre trapezoidal gallery cut through the tufa, lit by side openings, leading to the chamber where Virgil placed the oracle. Cumae was the first Greek colony on the Italian mainland.' },
    { n: 'The Temple of Serapis', t: 'Pozzuoli, free to view',
      d: 'Actually a Roman market building, and famous in geology: bands of marine molluscs bored into its standing columns proved the ground had sunk below sea level and risen again. The evidence of bradyseism is literally drilled into the stone.' },
    { n: 'Lake Avernus',
      d: 'A circular crater lake the ancients believed was the entrance to the underworld, because volcanic gases killed birds flying over it. Quiet now, with a Roman bath complex on the shore and vineyards around it.' }
  ],
  when: 'Any time; spring and autumn are most comfortable. Sites here keep patchy hours and some close early — check on the day.',
  stay: 'A full day, easily. Most people do it as a day trip from Naples.',
  move: 'The Cumana railway from Naples serves Pozzuoli and Baia. A car helps for Cumae. The sites are spread over several kilometres.',
  eat: 'Pozzuoli has a serious fish market and the restaurants around it are where Neapolitans drive out to eat on a Sunday.'
},

'CAM-cilento': {
  intro: [
    'South of Salerno the coast changes completely. The Cilento is a national park of 1,800 square kilometres — the second largest in Italy — with mountains running down to a coastline of clear water, and it has almost none of the development or the crowds of the Amalfi Coast an hour north.',
    'It is also where the Mediterranean diet was identified. The American physiologist Ancel Keys lived at Pioppi for forty years studying why the local population had so little heart disease, and the phrase comes from his work here. The food is accordingly simple: beans, vegetables, anchovies, olive oil, very little meat.',
    'The park holds Greek Paestum at its northern edge, the Certosa di Padula at its eastern, and between them a lot of empty mountain, beech forest and villages that have lost most of their population to emigration.'
  ],
  see: [
    { n: 'Palinuro and the sea caves', t: 'boat from the harbour',
      d: 'A headland riddled with grottoes, including the Grotta Azzurra, which is larger and far less besieged than Capri’s. The Baia del Buondormire is reachable only from the water.' },
    { n: 'Certosa di San Lorenzo', t: 'Padula',
      d: 'One of the largest charterhouses in Europe, with a cloister of 12,000 square metres and a spiral staircase in elliptical marble. Vast, half-empty and startling.' },
    { n: 'Velia', t: 'the Greek Elea',
      d: 'Home of Parmenides and Zeno and their school of philosophy, with the Porta Rosa — the oldest surviving Greek arch — and a quiet hillside of ruins above the sea.' },
    { n: 'Castellabate', t: 'hill town',
      d: 'A medieval village on a ridge above the coast with a wide view, made famous in Italy by the film Benvenuti al Sud. Below it, Santa Maria has one of the best beaches in the park.' },
    { n: 'The Grotte di Castelcivita', t: 'inland',
      d: 'Nearly five kilometres of cave with evidence of Palaeolithic occupation, one of the longest systems in southern Italy.' },
    { n: 'Monte Cervati and the high park', t: 'serious walking',
      d: 'Campania’s highest peak at 1,899m, with beech forest, wolves and villages that empty in winter. The trails are marked and almost unused.' }
  ],
  when: 'June and September for the sea, spring and autumn for the mountains. July and August bring Italian families to the coast but the interior stays empty.',
  stay: 'Three or four nights, with a car. This is a place to drift around rather than tick off.',
  move: 'A car is effectively essential — the park is large and public transport is thin. The coastal train serves a few towns.',
  eat: 'The Mediterranean diet in its original form: ceci and fagioli di Controne, alici di menaica (anchovies caught by a traditional net), cacioricotta, figs. White Fiano and Aglianico from the hills.'
},

/* ===================== LAZIO (rest) ===================== */
'LAZ-tivoli': {
  intro: [
    'Two of the greatest gardens in Europe sit a few kilometres apart in a hill town thirty kilometres east of Rome, separated by fourteen centuries and built from the same impulse: a very powerful man with more money than occupation deciding to make somewhere to withdraw to.',
    'Hadrian built his villa on the plain below between 118 and 138 AD, and it is not a house but a small city — 120 hectares of pools, libraries, baths, theatres and a colonnaded canal, assembled as a kind of architectural anthology of the places he had seen while governing the empire. Only about a third has been excavated.',
    'Cardinal Ippolito d’Este, passed over for the papacy in 1550, consoled himself by diverting a river into the hillside above the town and building five hundred fountains that run entirely on gravity, with no pumps then and none now.'
  ],
  see: [
    { n: 'Villa d’Este', t: 'in the town, allow 2 hours',
      d: 'The garden descends in terraces, and the hydraulics are the astonishment: the Avenue of a Hundred Fountains, the Oval Fountain you can walk behind, and the Fountain of the Organ, which plays music using nothing but falling water and compressed air. It performs every two hours.' },
    { n: 'Hadrian’s Villa', t: 'on the plain, allow 3 hours',
      d: 'Enormous and sparsely signposted, which is part of the pleasure. The Maritime Theatre — a circular island villa inside a moat, reached by swing bridges, where the emperor went to be alone — is the most human thing in Roman architecture.' },
    { n: 'The Canopus', t: 'at the villa',
      d: 'A long reflecting pool lined with caryatids and crocodiles, ending in a half-domed dining grotto, built to recall a canal in Egypt where Hadrian’s lover Antinous drowned.' },
    { n: 'Villa Gregoriana', t: 'below the town',
      d: 'A wooded gorge with a 120-metre waterfall, created when Gregory XVI diverted the Aniene in 1835 to stop the town flooding. Steep, damp, romantic and much less visited than the other two.' },
    { n: 'The town itself',
      d: 'Tivoli has been a Roman summer retreat since the Republic and still has a circular temple of Vesta on the cliff edge above the gorge.' }
  ],
  when: 'Spring and autumn. Hadrian’s Villa has little shade; Villa d’Este is shaded and cool, which makes it the better choice on a hot afternoon. Both close Mondays.',
  stay: 'A full day for both villas. It is a long day but a very good one, and it works as a day trip from Rome.',
  move: 'Train or Cotral bus from Rome to Tivoli, then a local bus to Hadrian’s Villa, which is four kilometres out of town. A car makes the pairing much easier.',
  eat: 'Tivoli is Roman-adjacent in its cooking. The town has unremarkable but honest trattorias; the olive oil from the hills here is good.'
},

'LAZ-ostia-antica': {
  intro: [
    'Ostia was Rome’s port, founded as a fort around the 4th century BC and grown into a city of perhaps 50,000 handling the grain that fed the capital. It was not destroyed; it was abandoned slowly as the harbour silted up and the empire contracted, which means it decayed rather than being buried in an instant.',
    'That makes it a different kind of site from Pompeii. There are fewer frescoes and no plaster casts, but there is more ordinary urban fabric: apartment blocks three and four storeys high, bars with marble counters, public toilets with twenty seats in a row, warehouses, a firehouse and the headquarters of shipping companies with mosaic floors advertising which ports they served.',
    'It is thirty minutes from the centre of Rome on a suburban train, it costs a fraction of what Pompeii does, and on a weekday morning it is nearly empty.'
  ],
  see: [
    { n: 'The Decumanus Maximus',
      d: 'The main street runs the length of the site, paved and rutted, with the whole town arranged off it. Walking it end to end takes twenty minutes and orients everything else.' },
    { n: 'The Baths of Neptune',
      d: 'Black and white floor mosaics of Neptune driving sea-horses, seen from a terrace above, with the palaestra and the service corridors beside them.' },
    { n: 'The theatre and the Square of the Corporations',
      d: 'Behind the theatre, a colonnaded square where some seventy shipping firms had offices, each with a mosaic in front showing its trade and home port — Alexandria, Carthage, Narbonne. An ancient trade fair, preserved as a floor.' },
    { n: 'The Thermopolium', t: 'Via di Diana',
      d: 'A Roman bar, with its marble counter, a painted menu board, shelves and a small courtyard. The most immediately legible building on the site.' },
    { n: 'The insulae',
      d: 'Multi-storey apartment blocks with staircases, balconies and shared courtyards — the housing most Romans actually lived in, which Pompeii barely shows.' },
    { n: 'The Forum Baths and the public latrine',
      d: 'Twenty marble seats around three walls with a water channel running in front for the sponge. No partitions. Roman sanitation was communal in a way that takes a moment to absorb.' }
  ],
  when: 'Spring and autumn. Flat, open and hot in summer. Closed Mondays. Mornings are quietest.',
  stay: 'Three to four hours. Easy to combine with an afternoon back in Rome.',
  move: 'Metro line B to Piramide, then the Roma–Lido train to Ostia Antica, about 25 minutes, covered by a standard city ticket. The entrance is a five-minute walk from the station.',
  eat: 'There is a cafeteria on site. The adjacent medieval borgo has a couple of places, and Rome is half an hour away.'
},

'LAZ-civita-di-bagnoregio': {
  intro: [
    'Civita stands on an isolated pinnacle of volcanic tufa above a valley of eroding clay badlands, reached by a single concrete footbridge three hundred metres long. It was founded by the Etruscans 2,500 years ago, and it is falling down — the cliffs beneath it shed material continuously, and buildings have gone over the edge within living memory.',
    'The Italian name for it is la città che muore, the dying city. That is not marketing. The population is in single figures in winter. The valley around it is a geological process rather than a landscape: soft clay undercutting hard volcanic rock, which collapses in blocks.',
    'It takes an hour to walk around and most of that is spent looking outwards. There is a small entrance fee, which was introduced to fund stabilisation work and has made the town solvent for the first time in centuries.'
  ],
  see: [
    { n: 'The bridge', t: 'the approach itself',
      d: 'Pedestrian only, steep, with the town rising ahead and the badlands dropping away either side. Walking it is the experience; cars have not reached Civita since the old donkey track collapsed.' },
    { n: 'Piazza San Donato',
      d: 'The main square, unpaved, with a Romanesque church rebuilt in the 16th century and almost no commerce. The scale is domestic and it is very quiet once the day visitors leave.' },
    { n: 'The Etruscan tunnel', t: 'Bucaione',
      d: 'A passage cut straight through the rock beneath the town, Etruscan in origin, emerging on the valley side. Dark, short and genuinely old.' },
    { n: 'The Geological Museum of Landslides',
      d: 'Small, and more interesting than it sounds: it explains exactly what is happening under your feet and why the town will not survive indefinitely.' },
    { n: 'The valley walk', t: '2 hours, from Bagnoregio',
      d: 'Paths run down into the calanchi below. From the valley floor the pinnacle looks impossible, which is the best view of it.' },
    { n: 'The belvedere at Bagnoregio', t: 'free',
      d: 'The viewpoint at the end of the modern town, before the ticket barrier, gives the classic photograph of Civita floating above the badlands.' }
  ],
  when: 'Spring and autumn, and specifically early morning or late afternoon. Fog in the valley at dawn is what makes the island effect. Summer midday is hot and busy.',
  stay: 'Two or three hours. Worth staying overnight in Bagnoregio if you want the town empty at dusk and dawn.',
  move: 'Car, or bus from Orvieto to Bagnoregio and then walk. The bridge is the only way in and it is a steep ten minutes.',
  eat: 'A handful of places in Civita itself, more in Bagnoregio. This is Tuscia cooking: pecorino, lentils, wild boar, and Orvieto white from across the border.'
},

'LAZ-sperlonga': {
  intro: [
    'Sperlonga is a whitewashed town on a headland halfway between Rome and Naples, with long sand beaches on either side and almost no foreign visitors. Italians have known about it for decades; it has twice been named one of the country’s prettiest villages and it has a Blue Flag for the water.',
    'The old town is a tangle of lime-washed alleys, arches and staircases on the rock, deliberately confusing because it was built that way against Saracen raids. Cars stop at the bottom.',
    'Underneath the headland is the surprise. Tiberius had a seaside villa here with a natural cave as its dining room, and in 1957 road builders found it filled with the shattered remains of four colossal marble groups showing scenes from the Odyssey — thousands of fragments, since reassembled, now in a museum on the spot.'
  ],
  see: [
    { n: 'The Villa of Tiberius and the grotto', t: 'at the south end',
      d: 'The cave opens onto a circular pool with a dining platform in the middle, and the sculptures were arranged around it so that guests ate surrounded by Odysseus blinding the Cyclops. One of the strangest dining rooms ever built.' },
    { n: 'The museum', t: 'beside the villa',
      d: 'The reassembled Scylla and Polyphemus groups, Hellenistic baroque at full volume, signed by the same Rhodian sculptors credited with the Laocoön.' },
    { n: 'The two beaches',
      d: 'Long, sandy and shelving gently, with free stretches between the clubs. The northern one runs towards the Roman villa; the southern is quieter.' },
    { n: 'The old town at dusk',
      d: 'Lime-washed walls, bougainvillea, and a belvedere at the top looking down both bays at once. Everything is steps.' },
    { n: 'Monte Circeo and the park', t: '30 km north',
      d: 'The promontory Homer’s Circe was supposed to have lived on, now a national park with coastal lakes, dunes and a lot of birds.' }
  ],
  when: 'June and September. July and August are full of Roman families and the beach clubs are at capacity. The sea is warm enough to swim from June to October.',
  stay: 'Two or three nights as a beach stop. It also works as an overnight break on the drive between Rome and Naples.',
  move: 'Train to Fondi-Sperlonga then a bus, or drive. Parking in the upper town is very limited; use the lots below and walk up.',
  eat: 'Seafood, and the local tiella di Gaeta — a sealed double-crust pie filled with octopus or escarole, from the next town along.'
},

'LAZ-tarquinia': {
  intro: [
    'The Etruscans left very little standing architecture, because they built in wood and mud brick, and almost no literature, because the Romans did not preserve it. What they left is tombs, and the best of those are here: several thousand cut into the rock of the Monterozzi plateau, of which around two hundred are painted.',
    'The paintings are the only substantial body of pre-Roman figurative wall painting in the Mediterranean outside Greece, and they are startlingly cheerful. Dancers, musicians, acrobats, diving figures, banquets with women reclining alongside men — which scandalised Greek observers and tells you something about how Etruscan society differed.',
    'They survive because they were sealed. Each tomb is a small chamber down a steep flight of steps, now behind climate-controlled glass with lights on a timer, so you descend, press a button, and look into a room painted 2,500 years ago.'
  ],
  see: [
    { n: 'The Tomb of the Leopards', t: 'about 470 BC',
      d: 'A banquet scene with musicians and two leopards on the pediment, the colours still strong. The most reproduced Etruscan painting there is.' },
    { n: 'The Tomb of the Hunting and Fishing',
      d: 'A sea full of birds, dolphins and a small figure diving from a rock — a landscape painted for its own sake, which is very rare this early.' },
    { n: 'The Tomb of the Augurs',
      d: 'Wrestlers, a masked figure setting a dog on a hooded man, and mourners. One of the earliest and oddest.' },
    { n: 'The National Museum', t: 'Palazzo Vitelleschi, in town',
      d: 'Sarcophagi, Greek vases traded into Etruria, and above all the winged horses — a terracotta pediment group from the 4th century BC that is the finest Etruscan sculpture to survive.' },
    { n: 'Cerveteri', t: '40 km south',
      d: 'The other great necropolis, and the complement to this one: instead of paintings, streets of circular tumulus tombs built like houses, so you walk through a city of the dead laid out on a grid.' },
    { n: 'The medieval town',
      d: 'Tarquinia itself has towers, a Romanesque church and a view over the Maremma to the sea, and is pleasant to stay in.' }
  ],
  when: 'Any time. The tombs are underground and a constant temperature, which makes this a good hot-weather or rainy-day site. Closed Mondays.',
  stay: 'Half a day for the necropolis and museum together. The two are a fifteen-minute walk apart and the ticket covers both.',
  move: 'Train from Rome to Tarquinia, then a bus up to the town. A car makes pairing it with Cerveteri straightforward.',
  eat: 'Maremma cooking: wild boar, acquacotta, and fish from Civitavecchia along the coast.'
},

'LAZ-ponza': {
  intro: [
    'Ponza is a crescent of volcanic rock forty kilometres off the Lazio coast, about seven kilometres long and in places a few hundred metres wide. It is the largest of the Pontine islands, it is riddled with sea caves and tunnels, and in August it is almost entirely full of Romans.',
    'The town is a semicircle of ochre, pink and yellow houses around the harbour, built in the 18th century when the Bourbons colonised the island with settlers from Ischia. Before that it was a Roman resort and then, for a long stretch, a prison colony — Mussolini was held on neighbouring Ventotene’s sister island, and the Romans exiled inconvenient relatives here.',
    'There is very little to do beyond being on and in the water, which is the point. The swimming is the best in central Italy.'
  ],
  see: [
    { n: 'Chiaia di Luna', t: 'the famous one',
      d: 'A curve of beach beneath a sheer 100-metre tufa cliff, reached historically through a Roman tunnel. The tunnel and beach have been closed on and off for rockfall; the viewpoint above is always open and is the photograph.' },
    { n: 'A boat round the island', t: 'half day, with a skipper or hired',
      d: 'The only way to see most of it: the Grotte di Pilato (Roman fish tanks cut into the rock), the arch at Capo Bianco, and a dozen coves with no land access. Swimming off the boat is the whole day.' },
    { n: 'Palmarola', t: 'uninhabited, an hour away',
      d: 'Jacques Cousteau is supposed to have called it the most beautiful island in the Mediterranean. No roads, no hotels, a single seasonal restaurant, extraordinary water.' },
    { n: 'Le Forna and the natural pools',
      d: 'At the island’s north end, Piscine Naturali are rock pools connected to the sea by channels, with ladders down. Calm when the open water is not.' },
    { n: 'The Roman tunnels',
      d: 'The island is perforated with 1st-century BC galleries cut to link beaches and move water. Several are still in daily use as roads.' }
  ],
  when: 'June and September. July and August are extremely busy and prices roughly double; the island effectively closes from November to Easter.',
  stay: 'Three nights minimum — the ferry crossing is long enough that a day trip wastes most of it.',
  move: 'Ferries and hydrofoils from Formia, Anzio and Terracina, between one and three hours. On the island: one bus line, scooters, and small boats. Cars are restricted in summer and useless anyway.',
  eat: 'Fish, lentils from Ventotene, and the local white wine grown on terraces. Zuppa di lenticchie and spaghetti alla ponzese.'
},

'LAZ-viterbo': {
  intro: [
    'Viterbo was briefly more important than Rome. Popes moved here in the 13th century to escape Roman factional violence, and the papal palace built for them hosted several conclaves — including the one of 1268–71, which lasted nearly three years until the exasperated townspeople locked the cardinals in, cut their rations and took the roof off the building. The word conclave, from cum clave, with a key, comes from that episode.',
    'The medieval quarter of San Pellegrino is the best preserved in Lazio: dark peperino stone, external staircases, covered arches across the lanes, and almost no modern intrusion. It is a working neighbourhood rather than a preserved one.',
    'The other reason to come is underfoot. Viterbo sits on a geothermal field, and there are free open-air sulphur pools in the fields outside the walls, steaming at around 55°C at source and used continuously since Roman times.'
  ],
  see: [
    { n: 'The Papal Palace and the Loggia',
      d: 'A Gothic palace on a terrace with a delicate arcaded loggia, half of which collapsed in the 14th century and was never rebuilt. The conclave hall is open.' },
    { n: 'The San Pellegrino quarter',
      d: 'Twenty minutes of wandering through the most complete medieval streetscape in the region. Go in the evening when the lamps are on.' },
    { n: 'The Terme dei Papi', t: 'spa, ticketed',
      d: 'A large thermal pool at 58°C fed directly from the Bullicame spring, open to day visitors. Properly hot, properly sulphurous.' },
    { n: 'The Bullicame free pools', t: 'outside the walls, free',
      d: 'Open-air pools in a field, no facilities, open all hours, used by everybody from students to pensioners. Dante mentions the spring in the Inferno. Bring a towel and expect to smell of sulphur.' },
    { n: 'Villa Lante at Bagnaia', t: '5 km east',
      d: 'A 16th-century Mannerist garden with a water chain running the length of a central axis, considered one of the finest small gardens in Italy and almost unvisited.' },
    { n: 'The Macchina di Santa Rosa', t: '3 September',
      d: 'A thirty-metre illuminated tower is carried through the dark streets on the shoulders of a hundred men. It is a UNESCO-listed event and unlike anything else.' }
  ],
  when: 'Spring and autumn. The thermal pools are at their best in cold weather, which makes winter a genuine option here.',
  stay: 'One or two nights, and a good base for northern Lazio — Civita, Tarquinia, Bomarzo and Orvieto are all within an hour.',
  move: 'Train from Rome takes about two hours; the car is quicker and necessary for the villas and springs.',
  eat: 'Tuscia cooking: lombrichelli pasta, acquacotta, chestnuts and hazelnuts from the Cimini hills, and freshwater fish from Lake Bolsena.'
},

'LAZ-lake-bracciano': {
  intro: [
    'Bracciano is a near-perfect circle of deep water in a volcanic crater forty kilometres northwest of Rome, and it supplies much of the city’s drinking water. Because of that, motorboats are banned. The lake is therefore silent in a way that Garda and Como are not — sailing, windsurfing and swimming only.',
    'Three small towns sit on the rim: Bracciano with its castle, Anguillara on a promontory, and Trevignano under a ruined fortress. None of them is a resort. This is where Romans come on a Sunday rather than where anyone flies to.',
    'The Castello Orsini-Odescalchi above the town is one of the best-preserved Renaissance fortresses in Italy, still privately owned, and occasionally rented for weddings conspicuous enough to make the papers.'
  ],
  see: [
    { n: 'Castello Orsini-Odescalchi', t: 'guided, Bracciano',
      d: 'Five towers, frescoed rooms, armour, and a walkway round the battlements looking down the whole lake. Begun in 1470 and never slighted, so the military architecture is intact.' },
    { n: 'Swimming off the black beaches',
      d: 'Volcanic sand, shallow entry, and water clean enough to be a reservoir. Lido di Bracciano and the shore at Trevignano are the easiest.' },
    { n: 'Trevignano Romano', t: 'the quiet town',
      d: 'A lakefront promenade, a steep climb to a ruined castle with the best view across to Bracciano, and Sunday lunch places full of Roman families.' },
    { n: 'The lake path', t: 'parts of the 33 km circuit',
      d: 'A marked route circles the lake; the stretch between Trevignano and Anguillara is the prettiest and is flat enough to cycle.' },
    { n: 'Lake Martignano', t: 'walk in, 20 minutes',
      d: 'A smaller crater lake next door with no road access, no buildings and no facilities. You walk or take a shuttle from the car park. The quietest water near Rome.' }
  ],
  when: 'May, June and September for swimming. Sundays are busy with Romans; weekdays are empty.',
  stay: 'A day trip from Rome, or a night if you want an evening on the water.',
  move: 'Train from Roma Ostiense to Bracciano in about an hour. A car helps for the smaller towns and for Martignano.',
  eat: 'Freshwater fish — coregone, perch, eel — which is unusual in Lazio and done properly in the lakeside places at Trevignano.'
},

'LAZ-castelli-romani': {
  intro: [
    'The Alban Hills are the eroded remains of a volcano twenty kilometres southeast of Rome, with two crater lakes in them and a ring of small towns around the rim. Romans have been escaping the city to this exact spot since the Republic; Cicero and Pompey had villas here, and the Pope still spends the summer at Castel Gandolfo above Lake Albano.',
    'The towns are known collectively as the Castelli Romani and individually for what they produce. Frascati makes the white wine, Ariccia makes porchetta, Genzano makes bread with its own protected status, Nemi grows wild strawberries. The whole area functions as Rome’s larder and its Sunday lunch.',
    'The institution to understand is the fraschetta: an informal wine cellar where you bought the house white by the jug and originally brought your own food. Several survive in Ariccia, now serving the porchetta themselves, with paper on long shared tables.'
  ],
  see: [
    { n: 'Ariccia for porchetta', t: 'any fraschetta',
      d: 'Whole boned pig, salted, stuffed with rosemary, garlic and pepper, roasted and sliced cold. Eaten with coarse bread and a jug of white at a shared table. This is the point of the Castelli.' },
    { n: 'Castel Gandolfo and the Barberini Gardens',
      d: 'The papal summer palace on the rim of Lake Albano, opened to the public by Francis in 2014. The gardens run along the crater edge over the ruins of Domitian’s villa.' },
    { n: 'Lake Nemi', t: 'the small one',
      d: 'A dark circular lake the Romans called the Mirror of Diana. The museum on the shore held two colossal pleasure barges raised from the lakebed in the 1930s and burned in 1944; the replicas and the story are both worth the stop.' },
    { n: 'Frascati and its villas',
      d: 'Villa Aldobrandini’s water theatre, and a town built on wine. The cellars under the old centre still sell straight to the public.' },
    { n: 'The Infiorata at Genzano', t: 'June, Corpus Christi',
      d: 'The main street is carpeted with pictures made from millions of flower petals, laid overnight and walked over by the procession the next day.' },
    { n: 'Walking the crater rims',
      d: 'Paths run round both lakes and up Monte Cavo, the volcano’s high point, where a Roman road survives in stretches.' }
  ],
  when: 'Spring and autumn. Romans come in force on Sundays, which is either the attraction or the problem depending on temperament. The hills are several degrees cooler than the city in August.',
  stay: 'A long lunch and an afternoon. Easily a day trip from Rome.',
  move: 'Trains from Roma Termini to Frascati, Castel Gandolfo and Albano. A car lets you link the towns, which are each a few kilometres apart.',
  eat: 'Porchetta di Ariccia, pane di Genzano, Frascati Superiore, wild strawberries from Nemi in May and June, and coda alla vaccinara if a place does it.'
},

'LAZ-gaeta': {
  intro: [
    'Gaeta occupies a promontory halfway between Rome and Naples, with a medieval quarter stacked below a hilltop castle and a long curve of sand to the north. It was an independent duchy in the early Middle Ages, then a fortress that held out in several sieges, and for a long time a naval base, which is why the headland is still partly military.',
    'The mountain behind the old town is split by three enormous fissures running from the summit down to the sea. The medieval explanation was that the rock tore open at the moment of the Crucifixion, and a sanctuary — the Montagna Spaccata — is built across one of them, with a chapel wedged in the gap above the water.',
    'It is a working town rather than a resort, which keeps the prices sane, and the Serapo beach is among the best sand on this coast.'
  ],
  see: [
    { n: 'Montagna Spaccata and the Grotta del Turco', t: 'steps down',
      d: 'A sanctuary built into the cleft, and a long staircase descending through the fissure to a platform where the sea comes in below. Claustrophobic, dramatic and free.' },
    { n: 'Serapo beach',
      d: 'A kilometre of fine sand under the headland, with free sections. Shallow and family-friendly.' },
    { n: 'The medieval quarter',
      d: 'Sant’Erasmo, below the castle: narrow lanes, the Annunziata church with its gilded Golden Chapel, and the cathedral campanile built partly from Roman spolia.' },
    { n: 'The Angevin-Aragonese castle', t: 'partly military',
      d: 'Two castles joined, dominating the headland. Access varies; the exterior and the walk up are the main pleasure.' },
    { n: 'Sperlonga', t: '15 km north',
      d: 'The Tiberius villa and its Odyssey sculptures, easily combined with Gaeta in a day.' }
  ],
  when: 'June and September. The town works year-round because it is not purely seasonal.',
  stay: 'Two nights, or a stop on the Rome–Naples drive.',
  move: 'Train to Formia then a short bus, or drive. The old town is walkable; the beaches are a bus ride apart.',
  eat: 'Tiella di Gaeta, a sealed double-crust pie with octopus, escarole or anchovies — the local street food and genuinely good. Also Gaeta olives, which are the small purple ones.'
},

/* ===================== TUSCANY (rest) ===================== */
'TOS-lucca': {
  intro: [
    'Lucca is the Tuscan town that never lost a war badly enough to be absorbed. It stayed an independent republic until Napoleon arrived in 1805, longer than anywhere in Tuscany except Florence, and it spent the 16th and 17th centuries building the walls that are now the reason to come.',
    'Those walls are four kilometres round, thirty metres thick at the base, and were so comprehensively never needed that in the 19th century they were planted with plane trees and turned into a public promenade. You cycle or walk them in an hour, looking down into gardens and over rooftops, with the Apuan Alps to the north.',
    'Inside is a dense, flat, almost entirely car-free town that is noticeably more lived-in than Siena or San Gimignano. Puccini was born here and the town plays his music year-round, sometimes well.'
  ],
  see: [
    { n: 'Cycling the walls', t: 'an hour, bikes everywhere',
      d: 'Flat, shaded, and the single best thing in Lucca. Rental shops cluster at Porta Santa Maria and charge a few euros an hour.' },
    { n: 'Piazza dell’Anfiteatro',
      d: 'A closed oval piazza whose shape is the Roman amphitheatre it was built on top of — the arena became a square and the seating became houses. Enter through one of four low archways.' },
    { n: 'San Michele in Foro',
      d: 'A facade of four tiers of carved colonnettes, no two columns alike, far taller than the church behind it because the money ran out before the nave was raised to match.' },
    { n: 'The Duomo and the Volto Santo',
      d: 'San Martino holds a wooden crucifix said to have been carved by Nicodemus and finished by angels, and Jacopo della Quercia’s tomb of Ilaria del Carretto — a sleeping woman with a dog at her feet, and one of the loveliest things in Tuscany.' },
    { n: 'Torre Guinigi', t: '230 steps',
      d: 'A medieval tower with seven holm oaks growing out of the top, planted in a roof garden in the 14th century. The view back down over the town is the one worth having.' },
    { n: 'Villa Reale and the villa circuit', t: 'outside the walls',
      d: 'Lucchese merchants built summer villas in the hills north of town, several with elaborate gardens open to visitors — Torrigiani and Reale at Marlia are the best.' },
    { n: 'Puccini’s birthplace and the festival', t: 'Torre del Lago in summer',
      d: 'The house in town is a small museum. Twenty minutes away at Torre del Lago, operas are staged in an open-air theatre beside the lake he wrote them on.' }
  ],
  when: 'April to June and September to October. Lucca is comfortable year-round and genuinely pleasant in winter, when the town belongs to its residents again.',
  stay: 'Two nights. It is also the most restful base in Tuscany — Pisa is twenty-five minutes by train, Florence eighty.',
  move: 'Walk or cycle; the centre is flat and effectively closed to cars. The station is just outside the walls.',
  eat: 'Tordelli lucchesi (meat-filled pasta with ragù), farro soup, buccellato (a sweet aniseed and raisin bread), and the olive oil from the surrounding hills, which is among the best in Italy.'
},

'TOS-san-gimignano': {
  intro: [
    'Fourteen tower-houses survive on a ridge in the Val d’Elsa, out of seventy-two that once stood. They were built between the 12th and 14th centuries by rival families as a straightforward competition in height and defensibility — a family’s standing was legible from a mile away — and the town council eventually had to legislate a maximum.',
    'San Gimignano got rich on saffron and on the pilgrim traffic along the Via Francigena, then the plague of 1348 killed more than half the population and the town submitted to Florence. Like Siena, it stopped building, which is why it still looks like this.',
    'It is extremely busy between ten and five. The towers are visible from thirty kilometres away and every coach in Tuscany stops here. Stay the night and the difference is total: by seven in the evening the lanes are empty and the town is genuinely medieval again.'
  ],
  see: [
    { n: 'Torre Grossa', t: '218 steps, the only climbable one',
      d: 'Fifty-four metres, the tallest in town, with the whole Val d’Elsa and the other thirteen towers below you. The ticket includes the civic museum on the way up.' },
    { n: 'The Collegiata frescoes', t: 'small ticket',
      d: 'The entire interior is painted: Old Testament down one wall, New Testament down the other, and a Last Judgement over the door with a remarkably energetic hell. Fourteenth-century and mostly intact.' },
    { n: 'Sant’Agostino', t: 'free, quiet end of town',
      d: 'Benozzo Gozzoli’s cycle on the life of St Augustine around the choir — seventeen scenes, bright, narrative and almost always empty, which the Collegiata never is.' },
    { n: 'Piazza della Cisterna',
      d: 'A triangular brick-paved square sloping around a 13th-century well, ringed by towers. The best place to sit, and the gelato on it has won world championships, which it does not let you forget.' },
    { n: 'Vernaccia di San Gimignano', t: 'the wine museum, free',
      d: 'Tuscany’s first DOC and its best-known white, grown on these slopes since the 13th century. The Museo del Vino in the Rocca does free tastings and the fortress terrace above is the quietest viewpoint in town.' },
    { n: 'The walk to Certaldo', t: '13 km, Via Francigena',
      d: 'Marked trail through vineyards to Boccaccio’s walled home town, which is reached by funicular at the far end and has a fraction of the visitors.' }
  ],
  when: 'April to June, September and October, and specifically outside 10am–5pm. Staying overnight transforms it.',
  stay: 'One night. Half a day is enough to see it; the evening is why you stay.',
  move: 'No train. Bus from Poggibonsi, which connects to Florence and Siena. Cars park outside the walls.',
  eat: 'Wild boar, saffron (grown here since the Middle Ages and used in both savoury dishes and desserts), pecorino, and Vernaccia.'
},

'TOS-chianti': {
  intro: [
    'Chianti is the hill country between Florence and Siena, and Chianti Classico — the original zone, marked by a black rooster on the bottle — is a defined area of about 70,000 hectares between the two cities. It was delimited in 1716 by the Grand Duke of Tuscany, making it one of the oldest protected wine regions in the world.',
    'The landscape is the one people picture when they say Tuscany: sangiovese vines on terraces, olive groves, stone farmhouses, holm oak woods on the higher ground, and cypress-lined drives. Unlike the Val d’Orcia further south it is wooded and enclosed rather than open, so the views come in glimpses.',
    'The road to drive is the SR222, the Chiantigiana, which runs the length of the zone from Florence to Siena through Greve, Panzano, Castellina and Radda. It takes an hour without stopping and most of a day if you stop properly.'
  ],
  see: [
    { n: 'Driving the Chiantigiana', t: 'SR222, a full day',
      d: 'Florence to Siena the slow way, through all the main villages. Narrow, winding, and designed for carts, so allow far longer than the distance suggests.' },
    { n: 'Greve in Chianti', t: 'the market town',
      d: 'A funnel-shaped arcaded piazza that doubles as the market place, with the Antica Macelleria Falorni, a butcher since 1729, on one side.' },
    { n: 'Panzano and Dario Cecchini', t: 'book for lunch',
      d: 'A butcher who recites Dante while cutting steak and runs three restaurants off the same shop. Theatrical, genuinely good, and the most famous butcher in Italy.' },
    { n: 'Castello di Brolio', t: 'Gaiole',
      d: 'Where Baron Ricasoli wrote the original Chianti formula in 1872. The castle, gardens and cellars are open, and the terrace looks out over the vines that made the rules.' },
    { n: 'Badia a Coltibuono', t: 'Gaiole',
      d: 'An 11th-century abbey turned wine estate, with a monastic garden, a cookery school and cellars under the church.' },
    { n: 'Radda and Volpaia', t: 'the high villages',
      d: 'Radda is the quiet hill town at the centre of the zone; Volpaia above it is a fortified hamlet that functions as a single winery, with the cellars hidden inside the medieval buildings.' },
    { n: 'Tasting properly', t: 'book a day ahead',
      d: 'Most estates take visits by appointment rather than walk-in. Three in a day is plenty, and the Classico zone is small enough that they are twenty minutes apart.' }
  ],
  when: 'May, June, September and October. The harvest is late September into October and the estates are busy but alive. August is hot and many smaller producers close.',
  stay: 'Three nights in an agriturismo. Chianti is a place to stay rather than drive through, and a car plus someone not drinking is the practical arrangement.',
  move: 'A car is essential. Buses connect the larger villages but not the estates.',
  eat: 'Bistecca, pappardelle al cinghiale, crostini neri, pecorino, and Tuscan unsalted bread. Chianti Classico, and the Riserva and Gran Selezione above it.'
},

'TOS-montepulciano': {
  intro: [
    'Montepulciano runs along a narrow limestone ridge at 600 metres, which means the main street climbs continuously from the gate to the square at the top and there is essentially no flat ground anywhere. It is a hard town to walk and a spectacular one to look at.',
    'It was fought over by Florence and Siena for three centuries and sided with Florence, which is why the architecture is Renaissance rather than Gothic: Antonio da Sangallo the Elder and Vignola both worked here, and the main square has a Florentine formality that Siena’s towns do not.',
    'Under all of it are cellars. The soft tufa beneath the town has been quarried into storage since Etruscan times, and several of the palaces on the main street have barrel-vaulted caves descending three or four levels, where Vino Nobile ages. Many are open and free to walk into.'
  ],
  see: [
    { n: 'Piazza Grande',
      d: 'At the top of the climb: the Palazzo Comunale, which looks like a smaller Palazzo Vecchio because Michelozzo designed it that way, a well with Medici lions, and an unfinished brick cathedral facade.' },
    { n: 'The tower of the Palazzo Comunale', t: 'climbable',
      d: 'On a clear day the view reaches Monte Amiata, Lake Trasimeno and most of southern Tuscany.' },
    { n: 'San Biagio', t: 'below the walls, 15 minutes’ walk',
      d: 'Sangallo’s domed church on a Greek cross plan, standing alone in a field of cypresses below the town. A High Renaissance set piece, and the walk down the cypress avenue to it is the best approach.' },
    { n: 'The cellars', t: 'several, free',
      d: 'Contucci, De’ Ricci and others open their underground cellars to visitors. The Cantina De’ Ricci descends through vaulted chambers cut into tufa to a cathedral-like bottom level.' },
    { n: 'Vino Nobile di Montepulciano', t: 'tasting rooms on the Corso',
      d: 'Sangiovese under the local name prugnolo gentile, made here since at least the 14th century and the first Italian wine awarded DOCG status. Not to be confused with Montepulciano d’Abruzzo, which is a different grape in a different region.' },
    { n: 'The Bravìo delle Botti', t: 'last Sunday in August',
      d: 'Eight contrade race uphill pushing 80-kilogram barrels the length of the town. It is as punishing as it sounds.' }
  ],
  when: 'May, June, September, October. The harvest season is best. Winter is cold and windy on the ridge but the cellars are not.',
  stay: 'One or two nights. A good base for Pienza, Montalcino and the Val d’Orcia, all within half an hour.',
  move: 'Steeply on foot. Park at the bottom and use the escalators, or in one of the lots by the gates. There is a shuttle bus up the main street.',
  eat: 'Pici all’aglione, wild boar, pecorino from Pienza down the road, and Vino Nobile.'
},

'TOS-elba': {
  intro: [
    'Elba is the third largest Italian island and the largest in the Tuscan archipelago: 224 square kilometres, with a mountain of over a thousand metres in the west and about 150 kilometres of coast. It has iron in it, which the Etruscans and Romans mined, and which was still being extracted until the 1980s — some of the beaches are dark with it.',
    'Napoleon was given sovereignty over the island in 1814 after his first abdication and ruled it for 300 days, during which he reorganised the administration, built roads, reformed the mines and then left. Both his residences are museums.',
    'It is largely an Italian and German holiday island rather than an international one, which keeps it unpretentious. There are around seventy beaches, from long sandy bays to single-cove scrambles, and the water is clear enough that it is a serious diving destination.'
  ],
  see: [
    { n: 'Villa dei Mulini and Villa San Martino', t: 'Portoferraio',
      d: 'Napoleon’s town house above the harbour and his country retreat inland. Small, intimate, and oddly moving — the library, the campaign bed, the gardens he laid out in ten months.' },
    { n: 'Monte Capanne', t: 'cable car from Marciana',
      d: '1,019 metres, reached in open standing baskets that carry two people each. On a clear day you see Corsica, the whole archipelago and sometimes the Alps.' },
    { n: 'The beaches', t: 'take your pick',
      d: 'Sansone and Capo Bianco are white pebble with turquoise water; Cavoli and Fetovaia are sand in the southwest; Sant’Andrea is granite boulders. The eastern beaches are dark with iron.' },
    { n: 'Portoferraio’s Medici fortifications',
      d: 'Cosimo I built the walls in 1548 and they were never taken. The Forte Falcone and Forte Stella ring the old town above the harbour.' },
    { n: 'The mining park at Rio Marina', t: 'east coast',
      d: 'Open-cast iron workings with coloured mineral faces, a museum, and a train through the pits. The geology of the island in one visit.' },
    { n: 'Diving and snorkelling',
      d: 'Several wrecks, clear water and a marine park. Operators in Marciana Marina and Portoferraio.' },
    { n: 'The Grande Traversata Elbana', t: 'multi-day ridge walk',
      d: 'A marked route along the spine of the island from end to end, usually done in three days, with almost no one on it.' }
  ],
  when: 'May, June and September. July and August are full of Italian and German families and the ferries book out for cars. The island largely closes from November to March.',
  stay: 'Four to seven nights. Elba is big enough that day trips do not work and rushing it is pointless.',
  move: 'Ferry from Piombino to Portoferraio, one hour. A car or scooter on the island is close to essential — buses exist but are infrequent and the island is mountainous.',
  eat: 'Fish, obviously, but also gurguglione (a stewed vegetable dish), schiaccia briaca (a dense dried-fruit cake soaked in Aleatico), and the island’s sweet Aleatico passito.'
},

'TOS-pienza': {
  intro: [
    'Pienza exists because a pope was born here. Aeneas Silvius Piccolomini, elected Pius II in 1458, decided to rebuild his home village of Corsignano as a model Renaissance town and gave the job to Bernardo Rossellino. The work took three years, the pope died two years later, and nothing much was built afterwards — which is why it survives as a single coherent idea.',
    'The idea was humanist town planning: a trapezoidal square that widens towards the cathedral to exaggerate its apparent size, buildings of matched height, and a palace with a triple loggia opening onto the Val d’Orcia so that the landscape itself becomes part of the architecture. It is the first planned Renaissance town centre in Europe.',
    'The whole thing takes an hour to see. It is also, for reasons that have nothing to do with the pope, the centre of pecorino production in Tuscany, and the smell of sheep cheese in the shops is overwhelming.'
  ],
  see: [
    { n: 'Piazza Pio II',
      d: 'Cathedral, papal palace, bishop’s palace and town hall on a trapezoidal plan, with a herringbone travertine pavement. Stand at the narrow end and the square reads as larger than it is, which is exactly what Rossellino intended.' },
    { n: 'Palazzo Piccolomini',
      d: 'The pope’s own house, with a hanging garden and a three-storey loggia looking south over the Val d’Orcia to Monte Amiata. The courtyard and garden alone are worth the ticket.' },
    { n: 'The Duomo',
      d: 'A hall church with equal-height aisles and tall windows, built to the pope’s specification for light. It has been subsiding at the east end since it was finished and the floor visibly slopes.' },
    { n: 'The walls walk', t: 'Via del Casello',
      d: 'A short path along the southern ramparts with an uninterrupted view across the valley. Named streets here include Via del Bacio and Via dell’Amore, which tells you what the town thinks it is for.' },
    { n: 'Pecorino di Pienza', t: 'the shops on Corso Rossellino',
      d: 'Sheep’s milk cheese at every age from fresh to eighteen months, some wrapped in walnut leaves or aged in ash. Most shops will let you taste across the range.' },
    { n: 'Pieve di Corsignano', t: '10 minutes below the town',
      d: 'The Romanesque parish church where the future pope was baptised, with a round tower and carved portal, predating the whole Renaissance project.' }
  ],
  when: 'Spring and autumn. Pienza is tiny and fills with coaches in the middle of the day; early morning and evening are the times.',
  stay: 'Two hours to see it, or a night to have it to yourself. A good base for the Val d’Orcia.',
  move: 'Car. Park outside the walls; the centre is a few hundred metres across.',
  eat: 'Pecorino in every form, pici, and the honey and saffron of the valley. Vino Nobile is twenty minutes east, Brunello twenty minutes west.'
},

'TOS-montalcino': {
  intro: [
    'Montalcino is a fortress town on a hill at 560 metres, and its fame rests entirely on something invented in the 19th century. In the 1880s Ferruccio Biondi Santi isolated a clone of sangiovese, aged it far longer than was then usual, and called the result Brunello. It is now Italy’s most prestigious and most expensive red, requiring five years of ageing before release.',
    'The town itself is small, steep and relatively plain, dominated by a 14th-century fortress with intact walls that you can walk around. Its historical claim is that it was the last refuge of the Sienese republic: after Siena fell to Florence in 1555, a government in exile held out here for four more years.',
    'There are over two hundred producers in the appellation, ranging from estates with international reputations to families with four hectares. Most require an appointment, and the difference between them is substantial enough to be worth planning.'
  ],
  see: [
    { n: 'The Fortezza', t: 'walls walk and enoteca',
      d: 'A pentagonal 1361 fortress with a wine bar inside the keep and a walkway round the ramparts. The enoteca pours a wide range by the glass, which is the cheapest way to taste seriously.' },
    { n: 'Tasting at the estates', t: 'book ahead',
      d: 'Biondi-Santi for the history, Il Poggione and Casanova di Neri for consistency, and a dozen small growers for value. Two or three in a day; they are spread over a wide area.' },
    { n: 'Sant’Antimo', t: '10 km south, free',
      d: 'A 12th-century Romanesque abbey alone in a valley of olive trees, built in pale travertine with alabaster windows and carved capitals. One of the most beautiful churches in Italy and there is rarely anybody in it.' },
    { n: 'The Museo Civico e Diocesano',
      d: 'Sienese Gothic painting and polychrome wood sculpture, far better than a town this size would normally have.' },
    { n: 'The drive to Castelnuovo dell’Abate',
      d: 'Down through the vineyards with Monte Amiata ahead. The best road in the appellation.' },
    { n: 'Rosso di Montalcino', t: 'the other wine',
      d: 'Same grape, same vineyards, one year of ageing instead of five, a third of the price. Often the better drink on the day and almost always the better value.' }
  ],
  when: 'May, June, September, October. The harvest in late September is the liveliest time. Winter is quiet and the cellars are still open.',
  stay: 'One or two nights, with a driver or a plan. The appellation is 24,000 hectares and the estates are not walkable from one another.',
  move: 'Car. Buses from Siena exist but will not get you to any winery.',
  eat: 'Pinci (the local spelling of pici), wild boar, cinta senese pork, and pecorino. The restaurants here take wine lists seriously.'
},

'TOS-volterra': {
  intro: [
    'Volterra sits on a windy plateau 530 metres up, surrounded by eroding clay badlands called balze that have been eating the hill for centuries — a stretch of the Etruscan necropolis and a medieval abbey have already gone over the edge. The town has been continuously inhabited for about 3,000 years and is visibly older than most of Tuscany.',
    'It was Velathri, one of the twelve cities of the Etruscan league, and the surviving walls of that period run for seven kilometres, far outside the much smaller medieval circuit. The Porta all’Arco still has three worn basalt heads above it from the 4th century BC.',
    'Alabaster is the other constant. The soft translucent stone is quarried nearby and has been carved here since the Etruscans; there are still workshops on the main streets where it is turned and cut by hand.'
  ],
  see: [
    { n: 'The Guarnacci Etruscan Museum',
      d: 'One of the oldest public museums in Europe and a vast holding of alabaster funerary urns, each with a reclining figure on the lid. The Ombra della Sera — an impossibly elongated bronze votive figure that looks like a Giacometti made 2,400 years earlier — is the piece everyone comes for.' },
    { n: 'The Roman theatre', t: 'best seen from above, free',
      d: 'A well-preserved 1st-century BC theatre with its stage buildings and later baths. The viewpoint on Via Lungo le Mura looks straight down into it and costs nothing.' },
    { n: 'Porta all’Arco',
      d: 'An Etruscan gate with three eroded heads above the arch. In 1944 the townspeople filled it with paving stones overnight to stop the retreating Germans blowing it up, and it survived.' },
    { n: 'The alabaster workshops',
      d: 'Several on Via Porta all’Arco and around, with the lathes running. The Ecomuseo dell’Alabastro explains the quarrying and the trade.' },
    { n: 'The Pinacoteca', t: 'for one painting',
      d: 'Rosso Fiorentino’s Deposition of 1521 — acid greens and pinks, weightless figures on ladders, one of the strangest and best Mannerist paintings anywhere.' },
    { n: 'The Balze', t: '20 minutes’ walk northwest',
      d: 'The erosion cliffs, with the ruins of the Badia Camaldolese perched on the edge waiting to fall. Bleak and genuinely impressive.' }
  ],
  when: 'Spring and autumn. Volterra is high and exposed and can be cold and windy when the rest of Tuscany is warm. It is much quieter than the hill towns to the east.',
  stay: 'One night. It is far enough from the Chianti–Siena circuit to feel separate and is often overlooked as a result.',
  move: 'Car, or bus from Pisa or Colle Val d’Elsa. Park outside the walls.',
  eat: 'Wild boar, chickpea dishes, trippa, and the white truffles of San Miniato nearby in autumn.'
},

'TOS-arezzo': {
  intro: [
    'Arezzo is a working provincial city of 100,000 that happens to contain one of the greatest fresco cycles in European art, and it receives a fraction of the attention that fact warrants. Piero della Francesca painted the Legend of the True Cross in the choir of San Francesco between about 1452 and 1466, and it is still there.',
    'The city was an important Etruscan centre and then a Roman one known for mass-produced red pottery exported across the empire. In the Middle Ages it was Ghibelline and fought Florence repeatedly until losing decisively in 1289 at Campaldino, a battle Dante fought in.',
    'Vasari was born here, Petrarch was born here, and Guido d’Arezzo invented the modern system of musical notation here in the 11th century. For a town this size the density of consequential people is unusual.'
  ],
  see: [
    { n: 'The Legend of the True Cross', t: 'San Francesco, booking required',
      d: 'Piero’s cycle in the Bacci Chapel: the Dream of Constantine, with the first true night scene in Western painting, and the Battle of Heraclius. Entry is timed, twenty-five people at a time, half-hour slots. Book ahead.' },
    { n: 'Piazza Grande',
      d: 'A sloping irregular square ringed by buildings from four centuries, including Vasari’s loggia along the top side. Used for the joust and, on the first weekend of each month, for one of Italy’s largest antiques fairs.' },
    { n: 'Santa Maria della Pieve',
      d: 'A Romanesque facade of stacked arcades with every column different, and a campanile known as the tower of a hundred holes. The apse end forms one side of Piazza Grande.' },
    { n: 'The Giostra del Saracino', t: 'June and September',
      d: 'A medieval joust in full costume in Piazza Grande, where riders charge a rotating target that strikes back. Four quarters of the town compete and it is taken extremely seriously.' },
    { n: 'The Cimabue Crucifix', t: 'San Domenico',
      d: 'An early work, around 1270, and a direct ancestor of everything Giotto did next. Free, in a quiet church.' },
    { n: 'Casa Vasari',
      d: 'The house Vasari built and decorated for himself, which is the best available insight into how a successful 16th-century artist wanted to be seen.' }
  ],
  when: 'Any time. The antiques fair is the first Sunday of the month and the Saturday before. Summer is hot but the city is not overrun.',
  stay: 'One or two days. An hour from Florence by train, and a good base for Cortona and the Casentino.',
  move: 'Walk; the centre climbs from the station to the cathedral. Trains to Florence and Perugia.',
  eat: 'Tuscan with an eastern accent: acquacotta, grifi (veal cheek), ribollita, and Chianini beef from the Valdichiana — the breed the bistecca is properly made from.'
},

'TOS-cortona': {
  intro: [
    'Cortona is a steep Etruscan hill town 600 metres above the Valdichiana, looking south-west over the plain to Lake Trasimeno. The walls are partly Etruscan, the street plan is medieval, and every street running across the hill is level while every street running up it is a staircase.',
    'It was one of the twelve cities of the Etruscan league and has a genuinely important collection to show for it, including a bronze oil lamp of about 400 BC with sixteen figures round the rim that is among the finest Etruscan bronzes anywhere.',
    'Since 1996 it has carried the additional weight of being the town in Under the Tuscan Sun, which brought a durable American presence. This is less intrusive than it sounds, but the town is busier in summer than its size suggests and the property market has never recovered.'
  ],
  see: [
    { n: 'MAEC', t: 'the Etruscan museum',
      d: 'The lampadario, a 58-kilogram bronze chandelier of around 400 BC, plus the Tabula Cortonensis — a bronze legal document in Etruscan that is one of the longest texts in the language we have.' },
    { n: 'The Diocesan Museum', t: 'for the Annunciation',
      d: 'Fra Angelico’s Annunciation of about 1434, painted while he was living in the convent here. Among the loveliest paintings of the subject, and almost nobody is in the room.' },
    { n: 'Piazza della Repubblica and the steps',
      d: 'The town hall staircase doubles as the town’s seating. The two squares here are the social centre and the only reliably flat ground.' },
    { n: 'Santa Margherita and the Medici fortress', t: 'a hard climb',
      d: 'Up through the top of town to the basilica and the Girifalco fortress above it, at the highest point. The view takes in Trasimeno and, on a clear day, most of Umbria.' },
    { n: 'Le Celle', t: '3 km, a hermitage',
      d: 'A Franciscan hermitage founded by Francis himself in 1211, built over a stream in a wooded ravine. Cells cut into the rock, still in use, and very quiet.' },
    { n: 'The Etruscan tombs', t: 'on the plain below',
      d: 'The Melone tumuli at Sodo, with a monumental altar platform and carved sphinxes, excavated from the 1990s and barely visited.' }
  ],
  when: 'Spring and autumn. Cortona is steep and the summer sun is direct. The town is lively in July for the Tuscan Sun Festival.',
  stay: 'One or two nights, and a good base for Arezzo, Trasimeno and Perugia, which is forty minutes away.',
  move: 'Train to Camucia at the bottom of the hill, then a bus up — walking up is twenty-five minutes and steep. In town, expect stairs.',
  eat: 'Chianina beef, pici, wild boar, and the Valdichiana’s pork. The Cortona DOC makes a notable syrah, which is unusual for Tuscany.'
},

'TOS-saturnia': {
  intro: [
    'Sulphurous water surfaces at Saturnia at a constant 37.5 degrees, at a rate of around 500 litres a second, and falls down a staircase of white travertine terraces that the water has built itself over millennia. It is free, open at all hours, and has no gate, no attendant and no ticket.',
    'The Cascate del Mulino is the famous stretch, below an old mill. The pools are shallow, the stone is slippery, and the water smells strongly of rotten eggs because of the hydrogen sulphide — which is also, along with the sulphates and bicarbonate, what people come for.',
    'There is also a proper spa hotel upstream with the same water in landscaped pools and a ticket price to match. The free falls are the better experience; go very early, very late, or at night, when they are at their best and least crowded.'
  ],
  see: [
    { n: 'Cascate del Mulino', t: 'free, 24 hours',
      d: 'The travertine terraces below the mill. Parking is a short walk away, there are basic changing facilities, and the pools are busiest from late morning to evening. Dawn and after dark are the times.' },
    { n: 'Going at night',
      d: 'The pools stay open and warm, and in winter with cold air and steam rising it is genuinely extraordinary. Bring a torch for the path and flip-flops for the rock.' },
    { n: 'Terme di Saturnia spa', t: 'ticketed',
      d: 'The source pool and landscaped terraces, with treatments and quieter water. Expensive, comfortable, and a reasonable rainy-day alternative.' },
    { n: 'The Vie Cave', t: 'Pitigliano and Sovana',
      d: 'Etruscan sunken roads cut up to twenty metres deep into the tufa, running between settlements. Nobody is certain why they are so deep. Walking one is the strangest thing in southern Tuscany.' },
    { n: 'Pitigliano', t: '25 km',
      d: 'A town growing straight out of a tufa outcrop, with a long Jewish history and a synagogue cut into the rock. The approach from the west at sunset is remarkable.' },
    { n: 'Sovana and Sorano', t: 'nearby',
      d: 'A tiny Romanesque village with Etruscan rock tombs in the woods below, and a fortified town on a cliff opposite.' }
  ],
  when: 'Autumn to spring, genuinely — the hot water is far better in cold weather, and summer brings both crowds and the discomfort of 37-degree water in 35-degree air.',
  stay: 'A night or two, to do the falls at dawn and after dark. The Maremma around it deserves a few days.',
  move: 'Car, essential. The falls have a free car park; arrive early at weekends. Leave nothing visible in the vehicle.',
  eat: 'Maremma cooking: acquacotta, wild boar, tortello maremmano, and Morellino di Scansano, the local sangiovese.'
},

'TOS-carrara': {
  intro: [
    'The Apuan Alps behind Carrara look snow-covered all year, and they are not. The white is marble, exposed by two thousand years of quarrying, and the mountains have been cut into so comprehensively that entire peaks have changed shape. Over a thousand quarries have operated here; around a hundred still do.',
    'The stone is statuario, a nearly pure white calcite with a fine even grain, and it is the best sculptural marble in the world. Michelangelo came here personally to choose blocks and spent months at a time in the quarries; the David, the Pietà and the Moses are all Carrara marble.',
    'It is an industrial landscape rather than a pretty one, and that is its force. The scale of the cutting, the terraces of waste, the lorries on hairpins with forty-tonne blocks — it is closer to a mining region than a Tuscan hill town, and far more interesting than the town below.'
  ],
  see: [
    { n: 'The Fantiscritti quarries', t: 'guided, by jeep or bus',
      d: 'Tours go inside a working underground quarry, into chambers the size of cathedrals cut out of the mountain with diamond wire. Cold, loud and extraordinary. Book ahead in summer.' },
    { n: 'Colonnata', t: 'a village in the quarries',
      d: 'Reached by a road through the cutting, and famous for lardo di Colonnata — pork back fat cured in marble basins with herbs for six months. It is a quarrymen’s food and it is very good.' },
    { n: 'The Cava Museo and the marble road',
      d: 'An open-air display of quarrying tools and techniques across the centuries, beside the old railway viaducts that carried the stone down.' },
    { n: 'The Duomo of Carrara',
      d: 'Built entirely of the local stone, which in a town where marble is a building material rather than a luxury is oddly matter-of-fact.' },
    { n: 'The sculpture studios',
      d: 'Several working studios in town still carve to commission for artists worldwide, and some accept visitors. The scale of the saws is the surprise.' },
    { n: 'The Apuan ridges', t: 'walking',
      d: 'Above the quarries the range is a regional park with sharp limestone ridges, caves and long views to the sea. Monte Forato has a natural arch through it.' }
  ],
  when: 'Spring to autumn for quarry tours, which do not run in bad weather. The quarries are cold year-round — bring a jacket whatever the season.',
  stay: 'A day. Easily combined with Lucca or the Versilia coast, both half an hour away.',
  move: 'Car, or tours leaving from Carrara. The quarry roads are not for casual driving.',
  eat: 'Lardo di Colonnata on hot bread, testaroli, and the fish of the nearby coast.'
},

'TOS-maremma': {
  intro: [
    'The Maremma is the coastal plain and hill country of southwest Tuscany, and until the 20th century it was malarial swamp that nobody could live in year-round. It was drained over a century and a half of public works finishing in the 1950s, which is why it has no medieval coastal cities and why it still feels empty.',
    'What it has instead is space: umbrella pine forest, long undeveloped beaches, scrubland, and the butteri — mounted cattle herders working Maremmana longhorns, a tradition that predates and outlasted the American cowboy, and which still exists in small numbers.',
    'The Parco della Maremma protects twenty-five kilometres of coast between Principina and Talamone, with controlled access, limited numbers and no development at all. It is the least built-up stretch of coastline in mainland Tuscany by a wide margin.'
  ],
  see: [
    { n: 'Parco della Maremma', t: 'ticketed, numbered trails',
      d: 'Marked routes from the visitor centre at Alberese, some requiring a shuttle bus. Trail A2 climbs through the Uccellina hills past a ruined abbey to the sea; A6 reaches the beach directly. Wild boar, deer and porcupines are common.' },
    { n: 'Cala Violina', t: 'north of Follonica',
      d: 'White quartz sand that squeaks underfoot — which is where the name comes from. Reached only on foot or by bicycle, about half an hour each way, and numbers are capped in summer.' },
    { n: 'Castiglione della Pescaia',
      d: 'A medieval walled town on a hill above a working fishing harbour, with long sandy beaches either side. The most pleasant base on this coast.' },
    { n: 'Populonia', t: 'north end',
      d: 'The only Etruscan city built directly on the sea, with tombs among the olive trees above the Gulf of Baratti and an acropolis on the headland.' },
    { n: 'Giardino dei Tarocchi', t: 'Capalbio',
      d: 'Niki de Saint Phalle’s tarot sculpture garden: twenty-two enormous mosaic and mirror figures in a hillside, built over seventeen years. She lived inside one of them. Unlike anything else in Italy.' },
    { n: 'The butteri', t: 'Alberese',
      d: 'The park’s working ranch keeps the herding tradition and runs demonstrations. The Maremmana cattle, with horns a metre across, are a sight in themselves.' }
  ],
  when: 'May, June, September. The park is at its best in spring. July and August bring Italian families to the beaches but the interior stays empty. Mosquitoes in the evening are a real consideration.',
  stay: 'Three or four nights, with a car. The region is spread out and there is no public transport worth the name.',
  move: 'Car. The coastal train line serves Grosseto and Follonica but not much else.',
  eat: 'Acquacotta, tortello maremmano, wild boar, and fish from Castiglione. Morellino di Scansano for the red, Vermentino for the white.'
},

'TOS-versilia': {
  intro: [
    'The Versilia is twenty kilometres of flat sandy coast between the mouth of the Magra and Lake Massaciuccoli, with the Apuan Alps rising sharply a few kilometres inland — which gives it the odd combination of beach umbrellas in the foreground and marble mountains behind.',
    'It has been Italy’s summer seafront since the late 19th century, and it is organised accordingly: the beach is divided into hundreds of numbered bagni, private clubs renting loungers in ranks, each with its own bar and restaurant. Free beach exists but is a minority. This arrangement is normal in Italy and a surprise to everyone else.',
    'Forte dei Marmi is the expensive end, where Milanese and Florentine families have had villas for generations; Viareggio is the larger, older, more democratic resort, with a liberty-style seafront and a Carnival that is among the biggest in Italy.'
  ],
  see: [
    { n: 'Viareggio Carnival', t: 'February, four or five Sundays',
      d: 'Enormous animated papier-mâché floats, many of them satirical and several storeys high, parading along the seafront. The workshops where they are built can be visited year-round at the Cittadella.' },
    { n: 'The liberty seafront', t: 'Viareggio',
      d: 'A promenade of art nouveau and deco bathing establishments, cafés and the Gran Caffè Margherita, built after a fire destroyed the wooden originals in 1917.' },
    { n: 'Forte dei Marmi', t: 'the smart end',
      d: 'A pier, a fortress, a famous Wednesday and Sunday market, and some of the most expensive real estate in Italy hidden in the pinewoods behind the beach.' },
    { n: 'Lake Massaciuccoli and Puccini', t: 'Torre del Lago',
      d: 'Puccini’s house on the lake shore, and the open-air Festival Puccini in July and August staging his operas a few hundred metres from where he wrote them.' },
    { n: 'The Apuan Alps from the beach',
      d: 'The marble peaks are twenty minutes inland, which means you can swim in the morning and be in a quarry or on a ridge by lunchtime.' },
    { n: 'Pietrasanta', t: '5 km inland',
      d: 'A small town that is a serious centre for sculpture, with bronze foundries and marble studios used by artists from all over the world, and a main square full of contemporary work.' }
  ],
  when: 'June and September. July and August are the Italian holiday peak and prices and crowds both reflect it. Carnival is February. Much of the beach infrastructure closes from October.',
  stay: 'Three or four nights, or as a beach day from Lucca, which is half an hour away.',
  move: 'Trains run along the coast connecting Viareggio, Pietrasanta and Forte dei Marmi. Bicycles are the local transport.',
  eat: 'Fish, and specifically the Viareggio cacciucco-adjacent stews, plus the Tuscan standards. The beach clubs feed you all day and most are better than they need to be.'
},

/* ===================== UMBRIA (rest) ===================== */
'UMB-orvieto': {
  intro: [
    'Orvieto stands on a flat-topped butte of volcanic tufa rising vertically about 150 metres out of the valley, which made it effectively impregnable and is why the Etruscans settled it and medieval popes retreated to it. The approach from the train station by funicular gives you the geology in ninety seconds.',
    'The cathedral is the reason most people come, and specifically its facade: a huge screen of mosaic, sculpture and bronze begun in 1290 and worked on for three centuries. The marble reliefs around the lower doors — Genesis on the left, a Last Judgement on the right carved by Lorenzo Maitani around 1330 — are among the finest Gothic sculpture in Italy.',
    'Underneath is a second town. The tufa is soft enough to dig and the rock beneath Orvieto is honeycombed with around 1,200 excavated caves: Etruscan wells, medieval cisterns, olive presses, pigeon lofts cut into the cliff face, and wartime shelters.'
  ],
  see: [
    { n: 'The Duomo facade',
      d: 'Go at different times of day; the gold mosaics change completely with the light and are at their best in late afternoon sun. The carved reliefs at eye level reward ten minutes of close looking.' },
    { n: 'The Chapel of San Brizio', t: 'inside the Duomo',
      d: 'Luca Signorelli’s Apocalypse cycle of 1499–1504: the Preaching of the Antichrist, the Resurrection of the Flesh, the Damned. Michelangelo studied it before painting the Last Judgement, and the debt is obvious.' },
    { n: 'Orvieto Underground', t: 'guided, 45 minutes',
      d: 'A tour through a selection of the caves beneath the town — a medieval olive mill, Etruscan well shafts, and the columbaria cut into the cliff for raising pigeons.' },
    { n: 'Pozzo di San Patrizio', t: '248 steps down and up',
      d: 'A well sunk 54 metres in 1527 with two separate spiral staircases, one descending and one ascending, so that mules carrying water never met those coming down. An extraordinary piece of engineering and a hard climb back.' },
    { n: 'The Etruscan necropolis', t: 'below the cliff',
      d: 'Crocifisso del Tufo: a grid of identical stone chamber tombs laid out in streets, each with the family name carved over the door — unusually egalitarian for the period.' },
    { n: 'The cliff walk', t: 'the Anello della Rupe',
      d: 'A path circles the entire base of the butte, about five kilometres, showing you how improbable the town’s position actually is.' }
  ],
  when: 'Spring and autumn. Orvieto is on the Rome–Florence line and makes an excellent stop on that journey. Umbria Jazz Winter fills the town between Christmas and New Year.',
  stay: 'One night. The town empties of day visitors by evening and is at its best then.',
  move: 'Train to Orvieto Scalo, then the funicular up. Within the town, walking.',
  eat: 'Umbricelli pasta, wild boar, pigeon (the columbaria were functional), black truffle in season, and Orvieto Classico, the dry white made here since the Etruscans.'
},

'UMB-perugia': {
  intro: [
    'Perugia is a hill capital built on an Etruscan plan, and the thing to understand about it is the vertical layering. In the 1540s Pope Paul III crushed a revolt over the salt tax and punished the city by demolishing a whole quarter of noble houses and building a fortress on top of the rubble. The Rocca Paolina was later partly demolished in turn, and what remains is a buried medieval street inside the foundations — now the route of an escalator system that carries you up through it into the centre.',
    'Above ground it is a dense, handsome, strongly student city — two universities, one of them for foreigners, which gives it a year-round liveliness that hill towns usually lack. Corso Vannucci, the main street, functions as a stage for the evening passeggiata.',
    'It also makes chocolate. Perugina was founded here in 1907 and the Baci — chocolate-and-hazelnut with a love note inside the wrapper — are Italian cultural furniture. The Eurochocolate festival in October closes the whole centre.'
  ],
  see: [
    { n: 'The Rocca Paolina', t: 'free, the escalators',
      d: 'A buried medieval street inside a papal fortress, now a public thoroughfare with escalators running through it. Entirely free and one of the strangest urban spaces in Italy.' },
    { n: 'Piazza IV Novembre',
      d: 'The Fontana Maggiore of 1278, carved by Nicola and Giovanni Pisano with fifty panels of the months, the liberal arts and local history, between the cathedral and the Palazzo dei Priori.' },
    { n: 'Galleria Nazionale dell’Umbria',
      d: 'Perugino, Pinturicchio, Piero della Francesca and Duccio, in the Palazzo dei Priori. The best collection in the region and rarely crowded.' },
    { n: 'The Collegio del Cambio',
      d: 'The money-changers’ guild hall, frescoed by Perugino in the 1490s with the young Raphael probably assisting. A small, intact, perfectly preserved Renaissance interior.' },
    { n: 'The Etruscan Arch',
      d: 'A 3rd-century BC gate with Roman and Renaissance additions stacked on it, which is Perugia in a single structure.' },
    { n: 'Umbria Jazz', t: 'ten days in July',
      d: 'One of Europe’s major jazz festivals, with paid concerts in the Arena Santa Giuliana and free ones in the squares all day.' },
    { n: 'The Perugina factory', t: 'Casa del Cioccolato',
      d: 'A museum and a viewing gallery over the production line, with tasting. Children find it considerably more interesting than the Galleria Nazionale.' }
  ],
  when: 'Spring and autumn. Umbria Jazz in July and Eurochocolate in October both fill the city. The university year keeps it alive from October to May.',
  stay: 'Two days, and an excellent base — Assisi is twenty-five minutes, Gubbio an hour, Orvieto ninety minutes.',
  move: 'The minimetro and the Rocca Paolina escalators get you up the hill; the centre is then walkable and steep.',
  eat: 'Torta al testo (a flatbread split and filled), strangozzi, wild boar, Norcia pork products, and black truffle. Chocolate everywhere.'
},

'UMB-spoleto': {
  intro: [
    'Spoleto was a Lombard duchy for five hundred years and a papal stronghold afterwards, and it sits at the point where the Umbrian plain meets the Apennines, which gives it both a fortress and a gorge. The Rocca Albornoziana on the summit was built in the 1360s to hold central Italy for the papacy, and it served as a high-security prison until 1982.',
    'Below it is the Ponte delle Torri, a bridge of ten arches crossing a 230-metre gorge at a height of around eighty metres. It is medieval, possibly on Roman aqueduct foundations, and walking across it is the single most memorable thing in the town.',
    'Since 1958 Spoleto has hosted the Festival dei Due Mondi, which fills the town with opera, theatre and dance for two and a half weeks in summer and brought it an international profile entirely disproportionate to its size.'
  ],
  see: [
    { n: 'The Ponte delle Torri', t: 'free, check access',
      d: 'A footbridge across the gorge to the wooded slope of Monteluco, with a drop of eighty metres either side. It has been closed for structural work at times since the 2016 earthquakes — check locally.' },
    { n: 'The Duomo',
      d: 'A Romanesque facade with a rose window and gold mosaic on a sloping square that functions as the festival’s main stage. Inside, Filippo Lippi’s apse frescoes, finished by his workshop after he died here in 1469; his tomb is in the south transept.' },
    { n: 'The Rocca Albornoziana',
      d: 'Two courtyards, frescoed rooms, and a walkway with the gorge on one side and the whole valley on the other. The National Museum of the Duchy is inside.' },
    { n: 'The Giro dei Condotti', t: 'a 2-hour walk',
      d: 'A path contouring round the gorge from the bridge, giving you the view back at the bridge and the fortress together. Shaded and easy.' },
    { n: 'Festival dei Due Mondi', t: 'late June to mid-July',
      d: 'Opera, drama and dance across the town’s theatres and squares. Book accommodation months ahead.' },
    { n: 'Monteluco', t: 'the sacred wood',
      d: 'An ilex forest above the town, protected since Roman times by a law forbidding the cutting of the trees, with a Franciscan hermitage in it.' }
  ],
  when: 'Spring and autumn; the festival in late June and early July. The town is hilly and the summer sun is direct.',
  stay: 'One or two nights. Easily combined with Assisi and the Valnerina.',
  move: 'Train from Rome or Perugia, then a series of escalators and moving walkways up through the hill to the centre, which spares you the climb.',
  eat: 'Strangozzi alla spoletina, black truffle from nearby Norcia, river trout, and the olive oil of the Spoleto hills, which is excellent.'
},

'UMB-gubbio': {
  intro: [
    'Gubbio is grey. It is built of the local limestone, stacked up the side of Monte Ingino in terraces connected by steep lanes, and it is one of the least altered medieval towns in Italy — a walk through it is startlingly close to a 14th-century experience, partly because it is far enough off the main routes that nobody modernised it.',
    'Its great monument is the Palazzo dei Consoli, a vast Gothic civic palace raised on an artificial platform with a single enormous hall inside. It holds the Eugubine Tables: seven bronze tablets from the 3rd to 1st centuries BC inscribed with ritual instructions in Umbrian, the longest surviving text in any ancient Italic language other than Latin.',
    'Gubbio is also where St Francis is said to have negotiated with the wolf that was terrorising the town, persuading it to stop killing people in exchange for being fed. The church of San Francesco della Pace claims the wolf’s burial stone.'
  ],
  see: [
    { n: 'Palazzo dei Consoli and the Eugubine Tables',
      d: 'The hall alone is worth the entry, and the bronze tables are a genuinely important survival. The loggia at the top gives the view over the roofs.' },
    { n: 'The birdcage funicular', t: 'to Monte Ingino',
      d: 'Open metal baskets that you step into while they are still moving, carrying two people standing, up to the basilica of Sant’Ubaldo at 900 metres. Not for anyone uneasy about heights, and unforgettable.' },
    { n: 'The Festa dei Ceri', t: '15 May, every year',
      d: 'Three wooden towers several metres high, each topped with a saint, are carried at a run through the streets and up the mountain by teams of ceraioli. It has happened annually since at least 1160 and it is one of the great folk events of Italy.' },
    { n: 'The Roman theatre', t: 'below the walls',
      d: 'A 1st-century BC theatre still used for summer performances, in a field outside the medieval town.' },
    { n: 'The Porte della Morte',
      d: 'Narrow bricked-up second doorways beside the main doors of medieval houses. The romantic explanation is that they were for carrying out the dead; the practical one is that they were raised service entrances. Either way they are everywhere.' },
    { n: 'The Fontana dei Matti',
      d: 'Run three times round the fountain and you are certified mad, with a paper to prove it. The town takes this seriously enough to sell the certificates.' }
  ],
  when: 'Spring and autumn. The Festa dei Ceri on 15 May is the single best day to be here if you can tolerate the crowds. Winter brings the world’s largest Christmas tree, outlined in lights on the mountainside.',
  stay: 'One night. Gubbio is off the main circuit and feels it, which is the attraction.',
  move: 'No train. Bus from Perugia or Fossato di Vico station. Steep on foot once you are there.',
  eat: 'Crescia (a griddled flatbread), truffle in autumn, lamb, and the local Grechetto white.'
},

'UMB-marmore-falls': {
  intro: [
    'The Cascata delle Marmore is 165 metres in three drops and it is entirely artificial, built by the Romans in 271 BC. The Velino river fed a marsh above Terni that bred malaria, and the consul Manius Curius Dentatus had a channel cut through the ridge to drop the water into the Nera valley below.',
    'That created a different problem — flooding downstream — and the falls were re-engineered repeatedly over the next two thousand years, by popes and architects including Antonio da Sangallo the Younger. Since the 1920s the water has driven a hydroelectric station.',
    'Which means the falls are switched on and off to a published timetable. For most of the day the cliff is nearly dry; at the appointed hour a siren sounds and the full flow is released, and the change over about two minutes is the actual spectacle.'
  ],
  see: [
    { n: 'The release', t: 'check the timetable before travelling',
      d: 'Hours vary by season and are published on the park website. Typically a couple of windows a day, longer at weekends and in summer. Arriving outside them means seeing a trickle.' },
    { n: 'The Lovers’ Balcony', t: 'lower belvedere',
      d: 'A platform directly beneath the main drop where you get thoroughly wet. The closest you can stand to the full flow.' },
    { n: 'Path 1 to the upper belvedere', t: '45 minutes, steep',
      d: 'Climbs beside the falls from the lower entrance to the top, passing the Speleological Balcony — a tunnel cut through the rock that emerges behind the water.' },
    { n: 'The upper belvedere', t: 'Marmore village',
      d: 'The view from above and along the whole drop, with the Nera valley beyond. There is a separate entrance here, and a shuttle between the two levels.' },
    { n: 'Rafting on the Nera', t: 'below the falls',
      d: 'Operators run the river when the falls are open, which is also when the water level is useful.' },
    { n: 'Piediluco', t: '10 minutes away',
      d: 'A lake village upstream with a long thin lake, a rowing centre and an echo that locals demonstrate for visitors.' }
  ],
  when: 'Spring for the highest flow. The timetable is the controlling factor in any season. The site is busy at weekends and in August.',
  stay: 'Half a day, including the climb. Combines with Spoleto or the Valnerina.',
  move: 'Car, or train to Terni and then a bus. Two entrances, upper and lower, with separate car parks and a shuttle between.',
  eat: 'Valnerina cooking: trout, black truffle from Norcia, lentils from Castelluccio, and cured pork.'
},

'UMB-lake-trasimeno': {
  intro: [
    'Trasimeno is the fourth largest lake in Italy and one of the shallowest — around six metres at its deepest — which means it warms up quickly, is full of fish, and has a broad reedy shoreline that attracts a great deal of birdlife. It has no natural outlet, so its level has fluctuated dramatically through history and the Romans dug an emissary channel to control it.',
    'In 217 BC Hannibal used the morning mist on this shore to ambush a Roman army of around 25,000 under the consul Flaminius, destroying it almost completely in one of the worst defeats in Roman history. Several villages nearby have names that refer to the blood — Sanguineto, Ossaia — and there is a marked route around the battlefield.',
    'It is a quiet, flat, slightly melancholy landscape of olive groves and reed beds, very popular with Umbrians and almost unknown to anyone else. Three islands sit in it and one of them is inhabited.'
  ],
  see: [
    { n: 'Isola Maggiore', t: 'ferry from Tuoro or Passignano',
      d: 'The only inhabited island, with around fifteen residents, a 12th-century church, a lace-making tradition introduced in 1904, and a path round the whole shore in forty minutes. St Francis spent Lent here in 1211 on a diet of half a loaf.' },
    { n: 'Castiglione del Lago', t: 'the main town',
      d: 'A walled town on a promontory with the Palazzo della Corgna and a covered walkway along the ramparts to a pentagonal fortress. The best views of the lake are from the walls.' },
    { n: 'The Hannibal battlefield', t: 'Tuoro, marked route',
      d: 'A driving and walking itinerary with interpretation panels across the ground where the ambush happened. Flat farmland now, but the topography of the trap is still legible.' },
    { n: 'Cycling the shore', t: 'about 50 km',
      d: 'A largely flat circuit with dedicated paths on long stretches, through olive groves and reed beds. Bicycle hire in the lakeside towns.' },
    { n: 'Panicale and Paciano', t: 'hill villages above the lake',
      d: 'Two small hill towns on the western slope, with Perugino frescoes in Panicale and almost no visitors in either.' },
    { n: 'Birdwatching', t: 'the Oasi La Valle',
      d: 'A protected wetland on the southern shore with hides, important for migrating waterfowl.' }
  ],
  when: 'May, June and September. The lake is warm enough to swim from June. Summer weekends bring Umbrians; weekdays are empty.',
  stay: 'Two nights as a restful counterweight to the hill towns. Perugia is half an hour away.',
  move: 'Car or bicycle. Ferries connect the towns to the islands. There is a station at Passignano on the Florence–Perugia line.',
  eat: 'Lake fish, which is the local speciality and genuinely distinctive: tegamaccio (a fish stew), carp baked with herbs, and eel. Fagiolina del Trasimeno, a tiny bean, and Colli del Trasimeno wine.'
},

/* ===================== SICILY (rest) ===================== */
'SIC-cefalu': {
  intro: [
    'Cefalù is a small town wedged between a crescent of sand and a 270-metre limestone crag called La Rocca, an hour east of Palermo along the coast. The medieval centre is a tight grid of lanes running down to the sea, with the old houses built directly onto the rocks where the washerwomen’s medieval laundry still has water running through it.',
    'The cathedral is why it matters. Roger II founded it in 1131, supposedly in thanks for surviving a storm, and the apse holds a Christ Pantocrator in mosaic from the 1140s that is the earliest and, by a good argument, the finest of the Sicilian Pantocrators — more humane and less severe than the one at Monreale.',
    'It is a proper beach town as well as a monument, which makes it one of the easier places in Sicily to combine culture with doing nothing. In August it is extremely full.'
  ],
  see: [
    { n: 'The Duomo and the Pantocrator',
      d: 'Two Norman towers, a fortress-like facade, and inside, above the altar, a colossal Christ in gold mosaic holding an open Gospel in Greek and Latin. The surrounding mosaics were made by craftsmen brought from Constantinople. Dress code enforced.' },
    { n: 'La Rocca', t: '45 minutes up, ticketed',
      d: 'A stepped path climbs the crag past the Temple of Diana — a megalithic structure of uncertain date with a cistern inside — to the ruined Norman castle at the top. The view down onto the cathedral and the beach is the best in town. Go early; there is no shade.' },
    { n: 'The Lavatoio Medievale', t: 'free',
      d: 'A medieval washhouse reached down a curving stone staircase from the street, with water still running through stone basins and out to the sea. Cool, dark and unexpected.' },
    { n: 'The beach',
      d: 'A long curve of sand right beside the old town, with free sections. Shallow and safe, which is why it is full of families.' },
    { n: 'Museo Mandralisca',
      d: 'A private collection with Antonello da Messina’s Portrait of an Unknown Sailor, a small painting of a man with an ambiguous half-smile that is one of the best Italian portraits of the 15th century.' },
    { n: 'The Madonie mountains', t: 'inland, half a day',
      d: 'A regional park behind the town with hill villages at 1,000 metres, beech forest and, at Castelbuono, a serious food tradition built on manna harvested from ash trees.' }
  ],
  when: 'May, June, September. July and August fill the beach and the old town completely. The cathedral is worth any season.',
  stay: 'Two nights, or a day trip from Palermo — an hour by train with the station five minutes from the centre.',
  move: 'Train from Palermo. The old town is small and walkable; La Rocca is a climb from it.',
  eat: 'Pasta a taianu, a baked pasta with meat and aubergine particular to Cefalù. Also sardines, swordfish and granita with brioche for breakfast.'
},

'SIC-aeolian-islands': {
  intro: [
    'Seven volcanic islands off Sicily’s north coast, named for Aeolus, keeper of the winds, who Homer placed here. They are all volcanoes, two are active, and they are a UNESCO site on geological grounds — the words vulcanian and strombolian, describing two distinct types of eruption, come from these islands.',
    'Each is different enough that choosing matters. Lipari is the largest and the transport hub, with a town and an exceptional archaeological museum. Vulcano has the mud baths and the fumaroles. Salina is green and farmed, with two extinct cones and the best food. Stromboli erupts every twenty minutes. Panarea is small and fashionable. Filicudi and Alicudi are barely inhabited — Alicudi has no cars, no roads and transport by mule.',
    'The archipelago is not somewhere to visit quickly. Hydrofoils connect them in twenty to ninety minutes, but schedules collapse in rough weather and plans need slack.'
  ],
  see: [
    { n: 'The Lipari archaeological museum',
      d: 'One of the best in the Mediterranean, built around a stratified excavation that reads 6,000 years of occupation in a single section. The collection of Greek theatrical masks is extraordinary and almost nobody goes.' },
    { n: 'Vulcano’s Gran Cratere', t: '1 hour up',
      d: 'A walk to the rim of a crater that last erupted in 1890, through sulphurous steam with yellow crystals around the vents. Access has been restricted during periods of elevated gas — check locally.' },
    { n: 'Salina', t: 'the green island',
      d: 'Two extinct cones, vineyards, caper fields and Pollara, the half-collapsed crater where Il Postino was filmed. The best eating in the archipelago and the most pleasant to stay on.' },
    { n: 'Stromboli by night', t: 'from a boat',
      d: 'Boats leave in the late afternoon and sit offshore after dark while the summit throws up incandescent material every fifteen to twenty minutes. Hiking the summit is restricted and guided.' },
    { n: 'Alicudi', t: 'the far end',
      d: 'No roads, no cars, about a hundred residents, everything carried by mule up stepped paths. The least developed inhabited island in Italy and a serious effort to reach.' },
    { n: 'Diving and sea kayaking',
      d: 'The underwater volcanic topography is dramatic and the water is exceptionally clear. Operators on Lipari and Salina.' },
    { n: 'Malvasia delle Lipari', t: 'Salina',
      d: 'A sweet amber passito made from grapes dried on racks, produced in very small quantities and the islands’ one great wine.' }
  ],
  when: 'May, June, September. July and August are extremely busy and the hydrofoils sell out. From November to March many islands largely close and the crossings are unreliable.',
  stay: 'Four nights minimum, and preferably a week. Island-hopping eats days and the weather will interfere at some point.',
  move: 'Hydrofoils and ferries from Milazzo, and in summer from Palermo, Messina and Naples. Between the islands, hydrofoils. Cars are restricted or banned on most islands and pointless on all of them.',
  eat: 'Capers from Salina, which are the best in Italy, pane cunzato (a split loaf dressed with tomato, anchovy and cheese), swordfish, and Malvasia.'
},

'SIC-stromboli': {
  intro: [
    'Stromboli has been erupting more or less continuously for at least two thousand years and probably much longer, which makes it one of the most persistently active volcanoes on earth. The eruptions are small, rhythmic and mostly harmless — gas pressure builds in the conduit and releases every fifteen to twenty minutes, throwing incandescent lava a few hundred metres up.',
    'Sailors called it the lighthouse of the Mediterranean because the glow is visible from the sea at night. About five hundred people live on the island, in two villages on the eastern flank, and a few dozen at Ginostra on the west, which has a harbour so small that only one boat can enter at a time.',
    'The Sciara del Fuoco is the scar down the northwest face, a kilometre-wide chute of loose black scree where the material falls straight into the sea. Watching it from a boat after dark is the classic experience and requires no climbing at all.'
  ],
  see: [
    { n: 'The night boat', t: '2–3 hours, from the harbour',
      d: 'Out to the base of the Sciara del Fuoco at dusk, then waiting offshore as the eruptions begin to show against the dark. No fitness required and arguably the better view.' },
    { n: 'The guided summit climb', t: 'restricted, check current limits',
      d: 'Access above a certain altitude is controlled and varies with activity; at times it has been capped at 400m, at others opened higher with a guide. Helmets provided. Around five hours round trip when permitted.' },
    { n: 'The Osservatorio', t: 'a walk from the village',
      d: 'A restaurant on the ridge with a direct view of the Sciara, reachable on foot in about forty minutes with no guide and no ticket. The cheap alternative to the boat.' },
    { n: 'Ginostra', t: 'the other village',
      d: 'Reachable only by sea, with fewer than thirty residents, no cars and goods moved by mule. The smallest harbour in the world by some measures.' },
    { n: 'The black beaches', t: 'Ficogrande and Scari',
      d: 'Volcanic sand that gets genuinely too hot to walk on by midday. Swimming is good and the water drops away steeply.' },
    { n: 'Strombolicchio', t: 'offshore',
      d: 'A basalt plug 1.6 km from the island, the eroded remnant of an older vent, with a lighthouse on top reached by 200 steps cut into the rock.' }
  ],
  when: 'May, June, September. The island is busy in August. Winter crossings are unreliable and much closes. Activity levels change — check the INGV status and local guidance before booking a climb.',
  stay: 'Two nights. One is possible but the evening boat is the point and a single night makes that tight.',
  move: 'Hydrofoil from Milazzo via Lipari, or direct in summer. On the island, walking and three-wheelers. There are no proper roads.',
  eat: 'Simple island food: pane cunzato, fish, capers, and Malvasia. Choice is limited and prices reflect the freight.'
},

'SIC-noto': {
  intro: [
    'On 11 January 1693 an earthquake estimated at magnitude 7.4 destroyed most of southeast Sicily and killed perhaps 60,000 people. Noto was flattened so completely that the survivors abandoned the site and rebuilt ten kilometres away on a fresh hillside, to a single coherent plan, in one architectural style, over about fifty years.',
    'That is why Noto is unlike anywhere else. It is a baroque town designed as a whole rather than accumulated: three parallel streets along the contour crossed by stairways, with the public buildings arranged on terraced squares so that each one is seen from below and from a distance. The stone is a soft local limestone that weathers to deep honey-gold and glows in the late afternoon.',
    'The cathedral dome collapsed in 1996 after years of neglect and water damage, taking much of the nave with it. The rebuilding took eleven years and was done using traditional methods; it reopened in 2007.'
  ],
  see: [
    { n: 'Corso Vittorio Emanuele at sunset',
      d: 'The main street with the three great churches stepped up off it. The last hour of light is when the stone does what it is famous for.' },
    { n: 'The Cathedral of San Nicolò',
      d: 'Up a wide flight of steps, rebuilt after the 1996 collapse. The interior is deliberately plain, which makes the exterior staging all the more theatrical.' },
    { n: 'Palazzo Nicolaci and its balconies',
      d: 'Six balconies supported by carved corbels of griffins, horses, sirens, cherubs and grotesque heads — the best single piece of decorative carving in the town. Interior rooms are open.' },
    { n: 'The church of San Carlo bell tower', t: 'small fee',
      d: 'Climb for the view along the Corso with every dome and facade lined up. The best photograph in Noto.' },
    { n: 'The Infiorata', t: 'third weekend in May',
      d: 'Via Nicolaci is carpeted end to end with pictures made from flower petals.' },
    { n: 'Noto Antica', t: '10 km, the abandoned town',
      d: 'The original site, left as it fell in 1693 and now overgrown ruins on a plateau with a castle gate. Free, unsupervised and almost entirely unvisited.' },
    { n: 'Vendicari', t: '15 km, nature reserve',
      d: 'Coastal lagoons with flamingos, a ruined tuna fishery and some of the best undeveloped beaches in Sicily.' }
  ],
  when: 'April, May, September, October. The Infiorata is in May. Summer is very hot — this is the southern tip of Sicily and it is on the latitude of Tunis.',
  stay: 'One or two nights. Noto empties of day visitors in the evening and that is when the lighting makes it.',
  move: 'Car is best. There is a station but services are slow. The town centre is pedestrianised and compact.',
  eat: 'Almond everything — Noto almonds are prized — plus Caffè Sicilia on the Corso, which has a national reputation for granita and cannoli. Nero d’Avola is made a few kilometres away.'
},

'SIC-ragusa': {
  intro: [
    'Ragusa is two towns on two hills, divided by a ravine and by a disagreement. After the 1693 earthquake the nobility wanted to rebuild on the old site and the merchant class wanted to start fresh on the ridge above; neither gave way, so both happened. Ragusa Ibla is the lower, older, denser town; Ragusa Superiore is the 18th-century grid above.',
    'They were separate municipalities until 1926 and are still distinct in character. Ibla is a tangle of lanes around a baroque cathedral, with the Giardino Ibleo at its far end; Superiore is where people actually work and shop.',
    'The two are joined by several long staircases — the Scalinata di Santa Maria delle Scale has 242 steps and gives the classic view across at Ibla piled on its hill. Walking down is a pleasure and walking back up is not.'
  ],
  see: [
    { n: 'Duomo di San Giorgio', t: 'Ibla',
      d: 'Rosario Gagliardi’s masterpiece: a convex facade rising in three tiers on a staircase, with a neoclassical dome behind. Set at an angle to its square so that it is seen obliquely, which exaggerates the height.' },
    { n: 'The Scalinata di Santa Maria delle Scale', t: '242 steps',
      d: 'The main stair between the two towns, with viewpoints down onto Ibla at several landings. Do it downhill in the evening light.' },
    { n: 'Giardino Ibleo', t: 'free, the end of Ibla',
      d: 'A public garden on the tip of the spur with palm avenues, three churches and a terrace over the valley. The best place to sit in the town.' },
    { n: 'Circolo di Conversazione',
      d: 'A tiny neoclassical gentlemen’s club from the 1850s with a red and gold interior, opened to visitors. An unexpectedly intact piece of 19th-century social history.' },
    { n: 'Modica and Scicli', t: 'both within 20 minutes',
      d: 'The other two Val di Noto towns, both rebuilt after 1693 and both excellent. Scicli is the quietest and the least restored.' },
    { n: 'The Montalbano locations',
      d: 'The television series was filmed across these towns and in Punta Secca on the coast. Italians come for this in numbers; the locations are signposted.' }
  ],
  when: 'April to June and September to October. Summer is very hot. The province is flat-roofed, stone and exposed.',
  stay: 'Two nights, staying in Ibla rather than Superiore. A good base for the whole Val di Noto.',
  move: 'Car. There is a bus between the two towns for anyone not wanting the staircase. Parking in Ibla is restricted.',
  eat: 'Ragusano cheese, ravioli with ricotta in pork ragù, and scacce — rolled stuffed flatbreads. Some of the best restaurants in Sicily are in Ibla.'
},

'SIC-monreale': {
  intro: [
    'William II of Sicily built the cathedral at Monreale between 1174 and about 1182, and the speed is the point: the whole mosaic programme was executed in roughly a decade by Byzantine craftsmen working to a single plan, which is why it has a coherence that buildings decorated over centuries never achieve.',
    'There are around 6,500 square metres of gold-ground mosaic, covering every surface above the arcades: Genesis down the nave in two registers, the life of Christ in the transepts, and the Pantocrator filling the apse with a face four metres across. It is the largest surviving Byzantine mosaic cycle outside Istanbul and arguably better preserved than anything there.',
    'The political motive was blunt. The archbishop of Palermo was a rival; William founded a cathedral and a Benedictine abbey on the hill above the city to outrank him. It worked.'
  ],
  see: [
    { n: 'The nave mosaics',
      d: 'Read Genesis along the upper register of the nave from the apse end: the creation, Adam and Eve, Noah, the Tower of Babel. The narrative clarity is remarkable and the labels are in Latin so it is followable.' },
    { n: 'The Pantocrator',
      d: 'In the apse, with the right hand in blessing and an open book in Greek and Latin. The scale and the directness of the face are the thing people remember.' },
    { n: 'The cloister', t: 'separate ticket, worth it',
      d: '228 paired columns around a square, every capital carved differently — biblical scenes, animals, harvests, and a fountain in one corner inside its own small enclosure. One of the great Romanesque spaces in Europe.' },
    { n: 'The roof terraces', t: 'a staircase up',
      d: 'A walkway along the roofline looking down into the cloister and out over the Conca d’Oro to Palermo and the sea.' },
    { n: 'The town',
      d: 'Small, steep and mostly ignored by visitors who come for the church and leave. There are good views from the belvedere and ordinary prices a few streets back.' }
  ],
  when: 'Any time. Go early — the coaches from Palermo arrive mid-morning and the nave is far better empty. The cathedral closes for a long lunch; check hours.',
  stay: 'Half a day including travel. Almost everyone comes from Palermo.',
  move: 'Bus 389 from Piazza Indipendenza in Palermo, about forty minutes up the hill. Taxis are straightforward and not expensive split between a few people.',
  eat: 'A handful of places in the town. Palermo is twenty minutes away and better.'
},

'SIC-villa-romana-del-casale': {
  intro: [
    'A late Roman villa near Piazza Armerina in the middle of Sicily, buried by a landslide in the 12th century and systematically excavated from the 1950s. The mud that destroyed it also sealed it, preserving around 3,500 square metres of floor mosaic — the largest and finest collection of Roman mosaics in situ anywhere in the world.',
    'The quality suggests an owner of senatorial rank or higher, and the style points to North African workshops, probably from around 320–350 AD. Whoever he was, he had forty rooms floored with hunting scenes, mythological subjects, athletes, children racing chariots drawn by birds, and a great corridor sixty metres long showing wild animals being captured in Africa and India and shipped to the arena.',
    'The site is covered by a modern shelter and visited on raised walkways above the floors, which keeps your feet off them and gives you the right viewing angle.'
  ],
  see: [
    { n: 'The Great Hunt corridor', t: '60 metres',
      d: 'Elephants, tigers, rhinoceros and an ostrich being trapped, crated and loaded onto ships for the games in Rome. A documentary record of the imperial animal trade, and the best single thing on the site.' },
    { n: 'The Bikini Girls', t: 'Room of the Ten Maidens',
      d: 'Ten young women exercising in two-piece athletic costume, with weights, a discus and a palm of victory. Painted over an earlier geometric floor, which is visible at the edges.' },
    { n: 'The Labours of Hercules', t: 'the triclinium',
      d: 'A dining room floor of giants writhing in defeat, pierced with arrows. Violent, muscular and very large.' },
    { n: 'The Small Hunt',
      d: 'A local hunt rather than an imperial one: men, dogs, a picnic under an awning, a boar brought down. More domestic and more charming than the great corridor.' },
    { n: 'The private apartments',
      d: 'Children’s rooms with chariot races pulled by flamingos and geese, and an erotic scene in a bedroom that is usually crowded.' },
    { n: 'Piazza Armerina', t: '5 km away',
      d: 'A baroque hill town with a cathedral on the summit, pleasant for lunch and almost ignored by the coach traffic heading to the villa.' }
  ],
  when: 'Spring and autumn. The shelter traps heat in summer and the site is in the middle of Sicily, well away from any sea breeze. Mornings are quietest.',
  stay: 'Two to three hours for the villa. The interior of Sicily is thin on accommodation; most people visit en route between Catania and Agrigento.',
  move: 'Car, effectively. Public transport to Piazza Armerina exists but connections to the villa are poor.',
  eat: 'Piazza Armerina does inland Sicilian cooking — lamb, cheese, vegetables — rather than the seafood of the coasts.'
},

'SIC-scala-dei-turchi': {
  intro: [
    'A cliff of marl — a soft white limestone-clay — eroded by wind and sea into a series of broad rounded steps descending to the water, blindingly white against very blue sea. The name refers to Ottoman and Barbary raiders who are said to have used the sheltered side as a landing point.',
    'The rock is extremely soft, which is both why it looks like that and why it is in trouble. Decades of visitors walking on it have accelerated erosion badly, and the site has been closed, reopened and restricted repeatedly since 2020, including after someone poured red paint over it in 2022.',
    'Check the current access situation before going. Even when the staircase itself is fenced, the view from the adjacent beach at Lido Rossello or from the headland is still worth the detour, particularly in the last hour of light when the white turns gold and then pink.'
  ],
  see: [
    { n: 'The cliff at sunset',
      d: 'The reason to time your arrival. The marl takes colour dramatically in low light and the contrast with the sea is at its strongest.' },
    { n: 'The beaches either side',
      d: 'Realmonte and Lido Rossello give the standard views and good swimming. The water here is clear and the sand is fine.' },
    { n: 'The Valley of the Temples', t: '20 minutes east',
      d: 'Agrigento’s Greek temples, which almost everyone pairs with this.' },
    { n: 'Punta Bianca', t: 'further east, 4x4 or walk',
      d: 'A quieter stretch of the same white marl formations, harder to reach and correspondingly empty.' },
    { n: 'Porto Empedocle', t: 'nearby',
      d: 'Andrea Camilleri’s birthplace and the model for Montalbano’s Vigàta, which Italians visit on that basis alone.' }
  ],
  when: 'Spring and autumn, and late in the day. Summer brings heat and numbers. Always check whether the staircase itself is open — restrictions change.',
  stay: 'An hour or two, combined with Agrigento.',
  move: 'Car. Parking is a few hundred metres away and you walk in.',
  eat: 'Fish at Realmonte or Porto Empedocle. Agrigento province does good simple seafood.'
},

'SIC-erice': {
  intro: [
    'Erice sits at 750 metres on an isolated mountain above Trapani, and it is very often in cloud — the mist rolls in and the whole town disappears, which is part of its character and was anciently taken as a sign of the goddess’s presence. On clear days you can see Tunisia.',
    'There has been a sanctuary up here since the Elymians, dedicated to a fertility goddess who became Astarte to the Phoenicians, Aphrodite to the Greeks and Venus Erycina to the Romans. Sacred prostitution was practised at the temple and the site was famous across the ancient Mediterranean. The Norman castle now stands on it.',
    'The medieval town is a tight triangle of grey stone lanes with courtyards behind iron gates, almost entirely intact, and at night when the day visitors have gone and the mist is in, it is one of the strangest places in Sicily.'
  ],
  see: [
    { n: 'Castello di Venere',
      d: 'A Norman castle built directly on the foundations of the temple of Venus, on a rock at the edge of the summit with a sheer drop. The remains of the sanctuary’s sacred well are inside.' },
    { n: 'The Duomo and its tower', t: '108 steps',
      d: 'A 14th-century church with a detached campanile that was originally a watchtower. The climb gives you the whole town plan and the salt pans far below.' },
    { n: 'The cable car from Trapani', t: '10 minutes',
      d: 'Rises 750 metres from the city to the town gate, with the coast and the Egadi islands opening up beneath. Far better than the road, and it stops running in high wind.' },
    { n: 'Maria Grammatico’s pastry shop',
      d: 'Almond pastries made to recipes she learned in a cloistered orphanage, where the nuns had supported themselves by baking for centuries. Genovesi, marzipan fruit, and a story told in a book she co-wrote.' },
    { n: 'The quartiere spagnolo and the walls',
      d: 'An unfinished 17th-century barracks on the northern edge, with a walkway along the Elymian–Punic walls and the best views north to the gulf.' },
    { n: 'Wandering the lanes at night',
      d: 'Stone paving, courtyards, almost no one. If the mist comes in, stay out in it.' }
  ],
  when: 'Spring and autumn. Erice is cold and windy when Trapani is warm — bring a layer in any season. Winter can be genuinely bleak, which some people prefer.',
  stay: 'One night to have it after dark. Otherwise half a day from Trapani.',
  move: 'Cable car from Trapani, or drive up a long series of hairpins. The town is pedestrian and steep.',
  eat: 'The pastries, above all. Also busiate pasta with pesto trapanese — almonds, tomato and basil — which belongs to this corner of Sicily.'
},

'SIC-catania': {
  intro: [
    'Catania is built out of Etna. The 1669 eruption sent lava through the city and into the sea, and the 1693 earthquake flattened what was left, so the rebuilt town used the nearest available material — black basalt — often paired with white limestone. The result is a baroque city in black and white, which is unlike anywhere else in Italy.',
    'It is Sicily’s second city, a university town, and considerably rougher and more energetic than Palermo’s rival claim suggests. The volcano is a constant visual presence at the end of the streets, and ash falls on the city several times a year.',
    'The fish market, La Pescheria, is the best piece of street theatre in Sicily: a sunken square behind the cathedral where vendors shout, swordfish are butchered on marble and the floor runs with water from early morning until it closes around lunchtime.'
  ],
  see: [
    { n: 'La Pescheria', t: 'mornings, closed Sunday',
      d: 'Go between seven and eleven. Whole tuna and swordfish on slabs, sea urchins opened in front of you, and a volume of noise that has to be experienced. Eat at one of the stalls around the edge.' },
    { n: 'Piazza del Duomo and the elephant',
      d: 'A black lava elephant carrying an Egyptian obelisk, assembled by Vaccarini in 1736, which is the city’s emblem. The cathedral behind holds Bellini’s tomb.' },
    { n: 'The Roman theatre', t: 'in the middle of the old town',
      d: 'A 2nd-century theatre with houses built into and over it, so you walk through somebody’s former courtyard to reach the cavea. Partly flooded by a spring. Extraordinary and barely visited.' },
    { n: 'Via Etnea', t: 'the main axis',
      d: 'A dead-straight street running from the cathedral towards the volcano, so Etna is framed at the end of it. The passeggiata happens here.' },
    { n: 'Monastero dei Benedettini', t: 'guided tours',
      d: 'One of the largest Benedictine monasteries in Europe, now part of the university, built over lava flows that are visible in the basements. The tour is run by students and is unusually good.' },
    { n: 'Etna from the city', t: 'day trip',
      d: 'Catania is the most practical base for the volcano: the AST bus leaves from the station, and the Circumetnea railway starts here.' },
    { n: 'Aci Trezza and the Cyclops rocks', t: '10 km north',
      d: 'Basalt stacks offshore said to be the boulders Polyphemus threw at Odysseus, and the setting of Verga’s I Malavoglia.' }
  ],
  when: 'April to June and September to October. July and August are extremely hot. The feast of Sant’Agata in early February is one of the largest religious processions in the world.',
  stay: 'Two days, plus Etna. A better transport base than Palermo for the east of the island.',
  move: 'Walk the centre. Airport is close to the city. Trains and buses along the coast and to Syracuse and Taormina.',
  eat: 'Pasta alla Norma — aubergine, tomato, ricotta salata, named after Bellini’s opera and invented here. Also horse meat, which Catania eats enthusiastically, and the best granita on the island.'
},

'SIC-modica': {
  intro: [
    'Modica is built down both sides of a deep gorge, with the older quarter at the bottom and the 18th-century town climbing the slopes above it, connected by hundreds of steps and a few switchback roads. The river that cut the gorge was covered over after a disastrous flood in 1902, and the main street now runs along the top of it.',
    'It was rebuilt after 1693 like the rest of the Val di Noto, and San Giorgio — reached by a staircase of 250 steps — is Gagliardi’s other masterpiece alongside Ragusa’s.',
    'The chocolate is the other thing. The Spanish brought the Aztec method to Sicily in the 16th century and Modica kept it: cocoa mass worked at low temperature with sugar that never dissolves, so the result is grainy, matt, intensely chocolatey and nothing like the smooth conched chocolate invented in the 19th century. It is a surviving technique rather than a revival.'
  ],
  see: [
    { n: 'San Giorgio', t: '250 steps',
      d: 'A convex five-bay facade rising above a monumental staircase, seen from directly below, which is how Gagliardi intended it. The climb is the architecture.' },
    { n: 'San Pietro', t: 'on the main street',
      d: 'A second great staircase, lined with life-size statues of the apostles, leading up to a broad facade.' },
    { n: 'The chocolate shops', t: 'Corso Umberto',
      d: 'Antica Dolceria Bonajuto has been making it since 1880 and will explain the process. The traditional flavourings are cinnamon and vanilla; the stranger ones include chilli and carob.' },
    { n: 'Modica Bassa and the steps',
      d: 'The lower town is where people live. Climbing from bottom to top takes half an hour and shows you the gorge structure better than any viewpoint.' },
    { n: 'Castello dei Conti',
      d: 'The ruined castle on the spur between the two valleys, with a clock tower and the best overall view of the stacked town.' },
    { n: 'Cava d’Ispica', t: '10 km',
      d: 'A thirteen-kilometre canyon riddled with prehistoric rock-cut tombs, Byzantine cave churches and medieval dwellings. Free in parts and almost empty.' }
  ],
  when: 'Spring and autumn. Very hot in summer. The town is steep in every direction.',
  stay: 'One night, or a day from Ragusa or Syracuse.',
  move: 'Car. Parking in the lower town and walking up is the usual approach.',
  eat: 'The chocolate, obviously. Also ’mpanatigghi — biscuits filled with chocolate and minced beef, a genuine survival of medieval sweet-savoury cooking — and scacce.'
},

'SIC-segesta': {
  intro: [
    'A Doric temple stands alone on a low hill in open country in western Sicily, complete in its outline, with thirty-six columns and a full entablature, and no roof and no town around it. It was built around 420 BC and it was never finished: the columns were never fluted, the bosses used for lifting the blocks are still attached, and there is no cella inside.',
    'Segesta was an Elymian city — not Greek, though heavily Hellenised — and it spent centuries at war with Greek Selinunte down the coast. The usual explanation for the unfinished temple is that it was begun to impress Athenian allies and abandoned when the alliance failed.',
    'The theatre is a kilometre uphill on the summit of Monte Barbaro, cut into the rock and facing north over the valley to the Gulf of Castellammare. The combination of the two, with almost nothing else on the site, makes this the most atmospheric Greek site in Sicily.'
  ],
  see: [
    { n: 'The temple',
      d: 'Approached across a small ravine, and best in early morning or late afternoon when the stone is warm-coloured and the shadows are long. You can walk right round it and, usually, between the columns.' },
    { n: 'The theatre', t: 'shuttle bus or a 20-minute climb',
      d: 'Carved into the hilltop, seating around 4,000, looking out over the valley rather than at a built scene wall — the landscape is the backdrop. Used for classical drama in summer.' },
    { n: 'The summit remains',
      d: 'A mosque foundation, a Norman castle and a medieval church on the same hill, which tells the whole later history of the site in one walk.' },
    { n: 'Summer performances',
      d: 'Greek tragedy and concerts staged in the theatre at sunset and after dark. Checking the programme is worth doing before you plan the day.' },
    { n: 'Segesta hot springs', t: '2 km, free',
      d: 'Sulphur water at around 46°C running into the Caldo river, with rough pools beside it. Unsupervised and unmarked; ask locally.' }
  ],
  when: 'Spring above all — the hill is green and covered in wildflowers. Summer is hot and exposed, though evening performances solve that. Winter is clear and empty.',
  stay: 'Two hours. Commonly combined with Erice and Trapani, or with Selinunte further south.',
  move: 'Car, or bus from Trapani and Palermo. A shuttle runs from the entrance up to the theatre.',
  eat: 'Nothing on site beyond a bar. The Castellammare and Trapani coast is nearby for fish.'
},

'SIC-trapani': {
  intro: [
    'Trapani is built on a curved spit of land between two seas, which is where the name comes from — the Greeks called it Drepanon, a sickle. It has been a port for 2,500 years, trading salt, tuna and coral, and the old town runs the length of the spit with water on both sides and sunsets straight down the main street.',
    'South of the city the coast is a landscape of salt pans worked since Phoenician times, divided by low banks into shallow rectangles that turn pink and violet as the water evaporates, with restored windmills along them. It is one of the strangest and most photogenic industrial landscapes in Italy and it is still a working operation.',
    'Trapani itself is unglamorous and cheap, which after Taormina and Palermo is a relief. It is also the ferry port for the Egadi islands and the base for Erice above it.'
  ],
  see: [
    { n: 'The salt pans and windmills', t: 'Nubia and Marsala road',
      d: 'Drive or cycle the road south through the Riserva delle Saline. The Museo del Sale in a working mill at Nubia explains the process. Sunset here is the photograph.' },
    { n: 'The old town at sunset',
      d: 'Via Garibaldi and the Torre di Ligny at the tip of the spit, with open sea on three sides and the sun going down behind the Egadi.' },
    { n: 'I Misteri', t: 'Good Friday, 24 hours',
      d: 'Twenty sculpture groups carried through the streets in a procession lasting a full day and night, each borne by a guild. One of the longest religious processions in Europe.' },
    { n: 'Mozia', t: 'towards Marsala',
      d: 'A Phoenician island city in the lagoon, reached by a small boat across shallow water, with a Punic port, a necropolis and the Giovinetto di Mozia — a marble youth in a clinging pleated robe that is one of the great Greek sculptures.' },
    { n: 'The Egadi islands', t: 'ferries from the port',
      d: 'Favignana, Levanzo and Marettimo, twenty minutes to an hour out. Levanzo has Palaeolithic cave paintings at Grotta del Genovese.' },
    { n: 'Erice', t: 'cable car from the edge of town',
      d: 'Ten minutes and 750 metres up to the medieval town on the mountain.' }
  ],
  when: 'Spring and autumn. Summer is hot and the Egadi ferries are busy. Good Friday is a major event and accommodation fills.',
  stay: 'Two nights as a base for Erice, the Egadi, Segesta and Mozia, all within an hour.',
  move: 'Walk the old town. Car or bus for the salt pans. Ferries and hydrofoils from the port.',
  eat: 'Couscous alla trapanese, made with fish — a direct North African inheritance, and the regional dish. Also busiate with pesto trapanese, tuna, and sea salt from the pans.'
},

'SIC-favignana': {
  intro: [
    'Favignana is shaped like a butterfly, five kilometres across at its widest, with a limestone ridge in the middle and flat ground either side. The flat parts are pocked with quarries — the island exported tufa building stone for centuries — and the abandoned workings have filled with sea water or been turned into sunken gardens.',
    'That is what makes the swimming here unusual. Many of the best spots are not beaches but squared-off quarry pits open to the sea, with sheer cut walls dropping into clear water and steps carved by the quarrymen.',
    'The other industry was tuna. The Florio family built an enormous tonnara here in the 19th century, and the mattanza — a highly organised ritual slaughter of migrating bluefin in a system of nets — was practised until the early 2000s. The factory is now a museum and it is very good.'
  ],
  see: [
    { n: 'The Florio tonnara', t: 'Stabilimento Florio',
      d: 'A vast industrial building restored as a museum of the tuna fishery, with the boats, the nets and a sober account of the mattanza. One of the best industrial museums in Italy.' },
    { n: 'Cala Rossa',
      d: 'Quarry walls dropping straight into turquoise water, with rough steps down. No sand. The most photographed spot on the island and deservedly.' },
    { n: 'Cala Azzurra and Lido Burrone',
      d: 'The two proper sand beaches, shallow and family-friendly, on the southeast side.' },
    { n: 'Cycling the island', t: 'the way to do it',
      d: 'Flat, small and ringed by a road with sea views most of the way. Bicycle hire is everywhere and costs very little; the whole circuit is about twenty kilometres.' },
    { n: 'The sunken gardens',
      d: 'Old quarry pits planted with citrus and vegetables, sheltered from the wind below ground level. Several can be visited.' },
    { n: 'Levanzo and Marettimo', t: 'short hops',
      d: 'Levanzo for the Grotta del Genovese and its Palaeolithic engravings; Marettimo, an hour out, for serious walking and almost no development.' }
  ],
  when: 'May, June, September. August is extremely busy with Italian families and the ferries sell out. Much closes in winter.',
  stay: 'Two nights, or a day trip from Trapani if time is short.',
  move: 'Hydrofoil from Trapani, twenty to thirty minutes. On the island, bicycles and scooters; cars are restricted in summer and unnecessary.',
  eat: 'Tuna in every preserved form — bottarga, lattume, ventresca — plus busiate and capers.'
},

'SIC-selinunte': {
  intro: [
    'Selinunte was a Greek colony founded around 650 BC on the southwest coast, grew rich and large, fought Segesta repeatedly, and in 409 BC was destroyed by a Carthaginian army said to have numbered a hundred thousand. The population was massacred or enslaved and the city never recovered. Later earthquakes brought down what was left.',
    'The result is 270 hectares of archaeological park — the largest in Europe — containing the collapsed remains of eight major temples, an acropolis above the sea, a residential quarter and a sanctuary across the river. Several temples are enormous fields of drum sections lying where they fell, which is a more affecting ruin than a standing one.',
    'Temple E was re-erected in the 1950s and stands complete against the sea. Temple G, never finished, would have been one of the largest Greek temples ever built; its columns now lie in a chaos of blocks the size of cars.'
  ],
  see: [
    { n: 'Temple E', t: 'the eastern hill',
      d: 'Re-erected, Doric, standing in grass above the shore. Photographed at sunset it is the image of the site.' },
    { n: 'Temple G', t: 'next to E',
      d: 'A mountain of fallen column drums, each nearly three metres across. Walking among them gives you the scale in a way a standing building cannot.' },
    { n: 'The acropolis', t: 'across the valley',
      d: 'On a terrace above the sea, with Temple C partly re-erected, the street grid and the fortifications. The electric shuttle runs between the zones, which saves a long walk in the sun.' },
    { n: 'The Cave di Cusa', t: '12 km west, free',
      d: 'The quarry the temples came from, abandoned mid-cut in 409 BC when the Carthaginians arrived. Column drums lie half-detached from the bedrock exactly as the masons left them. Extraordinary, and almost nobody goes.' },
    { n: 'The beach',
      d: 'Marinella di Selinunte has sand directly below the eastern temples, so you can swim and then walk up into the ruins.' },
    { n: 'The sanctuary of Malophoros', t: 'west of the river',
      d: 'A precinct of the goddess of the pomegranate, with thousands of votive offerings found and a quiet, separate atmosphere.' }
  ],
  when: 'Spring and autumn. The park is vast, flat and almost without shade; summer midday is punishing. Sunset is the best light.',
  stay: 'Half a day for the park, longer with the quarries. Marinella makes a reasonable overnight stop.',
  move: 'Car. The internal shuttle is worth the small fee given the distances between zones.',
  eat: 'Fish at Marinella, and the wines of Menfi and Castelvetrano nearby. Castelvetrano also produces the Nocellara olive, which is the bright green table olive.'
},

/* ===================== CALABRIA ===================== */
'CAL-tropea': {
  intro: [
    'Tropea sits on a sandstone cliff about fifty metres above a beach of white sand, with the Santa Maria dell’Isola church on its own rock just offshore — originally an island, now joined by silt and reached by a staircase. It is the single most photographed view in Calabria and it is genuinely as good as the pictures.',
    'The water here is exceptionally clear because the seabed is sand rather than rock or weed, which gives it a pale Caribbean colour that surprises people who have no expectations of the Italian south. On a clear day Stromboli is visible on the horizon and occasionally glowing after dark.',
    'The old town on the cliff top is a compact grid of palazzi with carved doorways, a Norman cathedral and a series of belvederes along the edge. It is busy in August with Italians and almost empty the rest of the year.'
  ],
  see: [
    { n: 'Santa Maria dell’Isola', t: 'a staircase up the rock',
      d: 'A small monastery on its own promontory with gardens, reached by steps cut into the sandstone. The view back at the town from it is the better half of the famous photograph.' },
    { n: 'The beaches',
      d: 'Long white sand directly below the cliff, reached by steps or ramps. Free stretches and clubs. The water shelves gently and is unusually clear.' },
    { n: 'The belvederes',
      d: 'Several points along the cliff edge in the old town look straight down. The one by the Cannone is the best at sunset, with Stromboli on the skyline.' },
    { n: 'The Norman cathedral',
      d: 'Twelfth century, with two unexploded Allied bombs from 1943 displayed inside, left as a thank-offering since neither went off.' },
    { n: 'Capo Vaticano', t: '10 km south',
      d: 'Granite headlands and small coves with the clearest water on the coast, and the view across to the Aeolians.' },
    { n: 'Pizzo', t: '30 km north',
      d: 'A clifftop town known for tartufo, a ball of hazelnut and chocolate gelato with a molten centre, invented there and eaten in the main square.' },
    { n: 'Boat trips along the Coast of the Gods',
      d: 'The coastline between Tropea and Capo Vaticano is mostly inaccessible by land; small boats run out to the coves and caves.' }
  ],
  when: 'June and September. August is the Italian holiday peak and the town is full. The sea is warm from June to October. Much closes in winter.',
  stay: 'Three or four nights. A genuine beach holiday rather than a sightseeing stop.',
  move: 'Train on the Tyrrhenian line stops at Tropea. A car helps for Capo Vaticano and the coast. The old town is walkable and the beach is a staircase below.',
  eat: 'The red onion of Tropea, which is sweet enough to eat raw and appears in salads, jam and even gelato. Also ’nduja, the spreadable spiced pork sausage from Spilinga nearby, and swordfish.'
},

'CAL-scilla': {
  intro: [
    'Scilla is the Scylla of the Odyssey — the six-headed monster on one side of the strait, with the whirlpool Charybdis opposite — and the geography makes the myth comprehensible. The Strait of Messina is three kilometres across here, with strong tidal currents running between two seas and standing waves that genuinely used to wreck ships.',
    'The town has three parts: a castle on the rock dividing the bay, the beach quarter of Marina Grande above it, and Chianalea below — a fishing village of houses built straight into the water, with the sea at their back doors and alleys so narrow that boats are moored at the thresholds.',
    'Swordfish is the local industry and the local theatre. The passerelle, boats with a long bowsprit and a tall mast for the harpooner, still work the strait in season, and the technique is essentially unchanged since antiquity.'
  ],
  see: [
    { n: 'Chianalea', t: 'the fishing quarter',
      d: 'Called Little Venice locally. Houses rising directly from the water, alleys that end in the sea, and restaurants on platforms over it. Go at dusk.' },
    { n: 'Castello Ruffo',
      d: 'On the rock between the two halves of the town, with a lighthouse. The terraces give you the strait, Sicily opposite and Etna behind it on a clear day.' },
    { n: 'The strait at sunset',
      d: 'Looking across to Messina with the light going down behind the Sicilian mountains. On rare evenings the Fata Morgana mirage makes the far shore appear to float.' },
    { n: 'Marina Grande beach',
      d: 'A sandy bay below the castle, with clear water and far fewer people than Tropea.' },
    { n: 'Swordfish boats', t: 'spring and summer',
      d: 'The passerelle working offshore, visible from the castle. The fish market and the restaurants are the practical end of it.' },
    { n: 'Costa Viola', t: 'the coast north',
      d: 'Named for the colour of the sea at dusk. Bagnara and Palmi have terraced vineyards running down to the water and almost no visitors.' }
  ],
  when: 'June and September. The town is busy in August but far less so than the Tyrrhenian resorts.',
  stay: 'Two nights, ideally in Chianalea with the water below the window.',
  move: 'Train on the main line to Reggio. The three parts of the town are connected by steep steps.',
  eat: 'Swordfish, prepared every way including raw, and the local ’nduja and red onion. Involtini di pesce spada is the dish.'
},

'CAL-capo-vaticano': {
  intro: [
    'Capo Vaticano is a granite headland at the southwest corner of the Monte Poro massif, marking the end of the Coast of the Gods. It is a mass of weathered granite outcrops dropping to small coves, with a lighthouse on the point and a view that takes in the whole Aeolian archipelago.',
    'The name has nothing to do with the Vatican. It comes from vaticinium, prophecy — there was supposedly an oracle here advising sailors on the dangerous passage past the headland.',
    'The coves are the attraction: Grotticelle, Praia i Focu, Tonicello and a dozen smaller ones, several reachable only by boat or by a scramble down a cliff path. The water is as clear as anywhere in Italy.'
  ],
  see: [
    { n: 'Grotticelle beach',
      d: 'Three small bays of pale sand between granite outcrops, the most accessible of the coves and still not crowded outside August.' },
    { n: 'The lighthouse and the point',
      d: 'A short walk out to the headland with the Aeolians laid out offshore, and Stromboli sometimes visible glowing after dark.' },
    { n: 'Praia i Focu', t: 'a path down',
      d: 'A harder-to-reach cove below the cliffs, with no facilities. Take water.' },
    { n: 'Boat hire', t: 'from Tropea or Santa Maria',
      d: 'The only way to reach several of the coves and the sea caves along the base of the headland.' },
    { n: 'Sunset over the Aeolians',
      d: 'The viewpoints along the cape road face directly west at the island chain. On clear evenings the silhouettes of all seven are visible.' },
    { n: 'Diving',
      d: 'Granite walls, good visibility and a protected area. Operators work out of Capo Vaticano Marina.' }
  ],
  when: 'June and September. The coves are small and fill quickly in August.',
  stay: 'Combined with Tropea, which is ten kilometres away. Two or three nights covers both.',
  move: 'Car. The coves are spread along several kilometres of cliff with separate approaches, and some involve a walk down.',
  eat: 'As Tropea: red onion, ’nduja, swordfish. The headland has a handful of places and Tropea has the rest.'
},

'CAL-reggio-calabria': {
  intro: [
    'Reggio sits at the very tip of the Italian mainland, looking across three kilometres of water at Sicily, with Etna filling the horizon on a clear day. It was founded by Greeks in the 8th century BC and was one of the most important cities of Magna Graecia, though an earthquake in 1908 destroyed almost all of the historic fabric and the city today is largely early 20th century.',
    'The reason to come is two statues. In 1972 a holidaymaker snorkelling off Riace saw a bronze arm protruding from the seabed, and divers recovered two life-size Greek warriors from around 460–450 BC. They are among the very few large Greek bronzes to survive, because almost all were melted down, and they are in near-perfect condition with copper lips, silver teeth and ivory eyes.',
    'The seafront promenade, which d’Annunzio called the most beautiful kilometre in Italy, runs along the strait with palms, magnolias and the Sicilian coast opposite.'
  ],
  see: [
    { n: 'The Riace Bronzes', t: 'Museo Archeologico Nazionale',
      d: 'In a climate-controlled room entered through an airlock. Two warriors, slightly over life size, standing in contrapposto with astonishing anatomical confidence. Give them an hour; the rest of the museum is also excellent.' },
    { n: 'The Lungomare Falcomatà',
      d: 'A kilometre of seafront promenade facing Sicily, with the Greek city walls exposed in one stretch and Etna across the water.' },
    { n: 'The Aragonese castle',
      d: 'Two surviving towers of the medieval fortress, with an exhibition space and views over the strait.' },
    { n: 'The Fata Morgana',
      d: 'A mirage over the strait, caused by temperature layering, that makes the Sicilian coast appear elongated or floating. Rare, unpredictable and genuinely strange when it happens.' },
    { n: 'Aspromonte', t: 'the mountains behind',
      d: 'A national park rising to nearly 2,000 metres directly behind the city, with Greek-speaking villages — Grecanico, a surviving dialect from antiquity — in the high valleys.' },
    { n: 'The bergamot',
      d: 'Almost the entire world supply of bergamot is grown on this narrow coastal strip and nowhere else, because the climate suits it. It goes into perfume and Earl Grey tea.' }
  ],
  when: 'Spring and autumn. Summer is very hot. The museum is the reason to come and it is comfortable year-round.',
  stay: 'One night, or a day. It is also the mainland terminus for ferries to Sicily.',
  move: 'Train on the main line, and ferries to Messina take twenty to forty minutes. The centre is walkable.',
  eat: 'Swordfish, ’nduja, bergamot in desserts, and the local pasta with goat ragù.'
},

'CAL-gerace': {
  intro: [
    'Gerace stands on a block of rock 500 metres above the Ionian coast, with cliffs on three sides, which is why it was settled: the inhabitants of Locri moved inland and uphill to escape Saracen raids in the 9th century. It has a Norman cathedral that is the largest in Calabria, a ruined castle on the summit, and almost nobody in it.',
    'The cathedral was consecrated in 1045 and is built partly from columns scavenged from the Greek temples at Locri below — the shafts are visibly mismatched, in different marbles and granites, which is a direct physical link between the two cities.',
    'The town has a population of a few thousand and sees very few foreign visitors. Walking it takes an hour and there is a real sense of a place that was once important and is now extremely quiet.'
  ],
  see: [
    { n: 'The cathedral',
      d: 'A vast, austere Norman interior with a forest of reused classical columns and a crypt beneath. The scale against the size of the modern town is the striking thing.' },
    { n: 'The castle', t: 'at the top',
      d: 'Ruined Norman fortifications on the highest point of the rock, with the Ionian on one side and Aspromonte on the other.' },
    { n: 'The Byzantine churches',
      d: 'San Giovanni Crisostomo and others, small and much older than the cathedral, reflecting the long Greek Orthodox period in Calabria.' },
    { n: 'Locri Epizefiri', t: '10 km, on the coast',
      d: 'The Greek city the inhabitants came from: a large archaeological park with a theatre, temple foundations and a museum holding the Locrian terracotta plaques.' },
    { n: 'The ceramics workshops',
      d: 'Gerace keeps a pottery tradition, and a few workshops still throw and paint by hand.' },
    { n: 'Aspromonte', t: 'behind the town',
      d: 'The national park, with the Greek-speaking villages of Bova and Gallicianò in the high valleys.' }
  ],
  when: 'Spring and autumn. The Ionian coast below is very hot in summer; the town at 500 metres is better.',
  stay: 'Half a day, or a night for the quiet. Combines with Locri.',
  move: 'Car, effectively. Train to Locri then a bus up, but the service is sparse.',
  eat: 'Calabrian mountain food: goat, pork, chilli, pecorino, and the ’nduja that has become the region’s export.'
},

'CAL-sila': {
  intro: [
    'The Sila is a granite plateau in the middle of Calabria, mostly between 1,200 and 1,800 metres, covered in pine and beech forest and dotted with artificial lakes. It is cool enough in August that Calabrians drive up from the coast to escape the heat, and cold enough in winter for skiing, which surprises people who think of Calabria as purely Mediterranean.',
    'The Romans called it Silva Bruttia and logged it heavily for ship timber and pitch. The giganti della Sila, a stand of larch pines over 350 years old and 45 metres tall, survive in a small reserve and give an idea of what the whole plateau once looked like.',
    'Wolves were never entirely eliminated here and the population has recovered; there are also roe deer, and the Italian wolf is the park’s emblem. It is one of the darkest places in Italy for night skies.'
  ],
  see: [
    { n: 'I Giganti della Sila', t: 'Fallistro reserve',
      d: 'Fifty-odd larch pines over three centuries old, some forty-five metres tall, in a small protected stand. A short flat walk and quietly impressive.' },
    { n: 'Lago Arvo and Lago Cecita',
      d: 'Artificial lakes ringed by forest, with footpaths, cycling and rowing. Camigliatello and Lorica are the small resort villages on them.' },
    { n: 'The Sila narrow-gauge railway', t: 'seasonal steam service',
      d: 'A historic line climbing through the forest, run for tourists on some weekends. One of the highest railways in Italy.' },
    { n: 'Night skies',
      d: 'Very little light pollution and high altitude. On a clear moonless night the Milky Way is obvious from almost anywhere on the plateau.' },
    { n: 'Wolf tracking', t: 'guided, autumn and winter',
      d: 'The park runs organised outings to look for tracks and listen for howling. Sightings are rare; the experience is not about that.' },
    { n: 'San Giovanni in Fiore',
      d: 'The main town, built around a 12th-century abbey founded by Joachim of Fiore, the mystic whose prophecies Dante placed in Paradise.' }
  ],
  when: 'June to September for walking and the cool air, December to March for snow. Spring is wet and the autumn colour in the beech woods is excellent.',
  stay: 'Two or three nights. A genuine change of climate from the coast and a useful counterweight to a beach trip.',
  move: 'Car. The plateau is large and public transport is minimal.',
  eat: 'Mountain food, unlike the coast: potatoes of the Sila IGP, porcini, caciocavallo silano, cured pork, and lamb. Heavier and better than you expect.'
},

/* ===================== APULIA (rest) ===================== */
'PUG-polignano-a-mare': {
  intro: [
    'Polignano is built on a limestone cliff riddled with sea caves, and the old town hangs directly over the water with houses whose foundations are the cliff itself. The famous beach, Lama Monachile, is not really a beach but a pebble inlet at the bottom of a ravine, crossed by a Roman bridge that carried the Via Traiana.',
    'The caves beneath the town are the other half of it. Several are open to the sea and one, the Grotta Palazzese, has a restaurant built inside it on a platform above the water — expensive, booked out months ahead, and genuinely unlike anywhere else.',
    'Domenico Modugno was born here, and the song he wrote in 1958 — Nel blu dipinto di blu, which everyone calls Volare — has given the town a bronze statue of him with his arms out and a steady stream of Italians photographing it.'
  ],
  see: [
    { n: 'Lama Monachile', t: 'the ravine beach',
      d: 'Pebbles between two cliff walls under the old bridge. Swimming here is in deep clear water and the view back up at the bridge and the houses is the town’s signature. Small, and full by eleven in summer.' },
    { n: 'The terraces over the sea',
      d: 'Several belvederes along the cliff edge in the old town, the best being Terrazza Santo Stefano. Go at sunset.' },
    { n: 'Boat tour of the caves', t: '1–2 hours',
      d: 'The only way to see most of them: Grotta Palazzese, Grotta dei Colombi and a dozen more, several navigable. Boats leave from the Cala Paura side.' },
    { n: 'Cliff diving',
      d: 'Polignano hosts the Red Bull cliff diving world series off a platform on the rocks, which is worth timing a visit for if the dates suit.' },
    { n: 'The old town at night',
      d: 'Whitewashed lanes with poetry painted on the steps and walls by a local man over many years. Small enough to cover in half an hour and best after dark.' },
    { n: 'Monopoli', t: '10 km south',
      d: 'A working port town with a fortified old centre and small coves between the walls, far less visited and arguably more pleasant to stay in.' }
  ],
  when: 'May, June, September. July and August are extremely busy — the town is small and the beach is tiny. Spring and autumn are much better.',
  stay: 'One or two nights, or as a stop between Bari and the Valle d’Itria.',
  move: 'Train from Bari in thirty minutes, with the station a short walk from the centre. The town is entirely walkable.',
  eat: 'Raw fish, which Puglia eats enthusiastically — sea urchins, prawns, octopus. Also the local almond gelato, and caffè speciale, an espresso with lemon zest, cream and amaretto.'
},

'PUG-ostuni': {
  intro: [
    'Ostuni is lime-washed white from top to bottom, standing on a hill eight kilometres inland above a plain of olive trees that runs to the sea. The whiteness was originally practical — lime reflects heat and acts as a disinfectant, which mattered during plague years — and it is now maintained by regulation.',
    'The effect from a distance is the point: a white cone on a green hill, visible from a long way off on the coastal road. Up close the old town is a maze of alleys, external staircases, archways and courtyards that wraps around the hill in concentric rings.',
    'The olive groves below are extraordinary in themselves. Some of the trees are over a thousand years old, with trunks the size of small cars, twisted into shapes that look animal. They are protected and several farms let you walk among them.'
  ],
  see: [
    { n: 'The old town', t: 'just walk it',
      d: 'Concentric lanes climbing to the cathedral, with sudden openings onto the plain. Small enough to get properly lost in and small enough that it does not matter.' },
    { n: 'The cathedral',
      d: 'Late Gothic with an unusual rose window of twenty-four rays, at the highest point of the town. The facade has a curved pediment that is unlike anything else in Puglia.' },
    { n: 'The belvederes',
      d: 'Several terraces on the north and east sides look over the olive plain to the Adriatic. Sunset turns the white walls gold.' },
    { n: 'The monumental olive trees', t: 'the plain below',
      d: 'Some over a millennium old, with hollow trunks and vast root systems. Several masserie offer tours and oil tastings; the Masseria Brancati has Roman-era press works underground.' },
    { n: 'The beaches', t: '8 km away',
      d: 'Ostuni’s coast at Rosa Marina, Costa Merlata and Torre Guaceto. The last is a marine reserve with dunes and clear water and no development.' },
    { n: 'Torre Guaceto', t: 'nature reserve',
      d: 'Protected coast and wetland with a watchtower, snorkelling trails and restricted access that keeps the numbers down.' },
    { n: 'The masserie',
      d: 'Fortified farmhouses across the plain, many converted into hotels and restaurants. Staying in one is the characteristic Puglian experience.' }
  ],
  when: 'May, June, September, October. July and August are hot and the coast is busy with Italian families.',
  stay: 'Three nights, ideally in a masseria on the plain rather than in the town, with a car.',
  move: 'Car. The station is some distance below the town with a connecting bus. Parking is outside the walls.',
  eat: 'Olive oil, which is the local product and taken seriously. Also orecchiette, burrata, fava e cicoria, and bombette from the Valle d’Itria butchers.'
},

'PUG-castel-del-monte': {
  intro: [
    'An octagonal castle with an octagonal tower at each corner, standing alone on a low hill in the Murgia with nothing around it. Frederick II built it in the 1240s and nobody has ever satisfactorily explained what for. It has no moat, no drawbridge, no arrow slits, no stables and no kitchens — so it was not a fortress. It has no great hall arranged for a court, so it was probably not a residence either.',
    'The geometry is relentless. Eight sides, eight towers, eight rooms on each of two floors, an octagonal courtyard. The proportions have been read as encoding solar and astronomical alignments, and the building does produce particular light effects at solstice and equinox, which may or may not be deliberate.',
    'Frederick was an unusual monarch — multilingual, interested in mathematics, falconry and Arabic science, excommunicated twice — and the castle reflects a mind rather than a military need. The theories range from hunting lodge to astronomical instrument to a representation of the crown of the Holy Roman Empire.'
  ],
  see: [
    { n: 'The courtyard',
      d: 'Eight walls rising around an octagonal void. The proportion is the experience and no photograph conveys it.' },
    { n: 'The rooms and the lost marble',
      d: 'Trapezoidal chambers with ribbed vaults, originally lined with marble and mosaic, nearly all of it stripped in later centuries. The surviving fragments show how rich it was.' },
    { n: 'The staircases',
      d: 'Spiral stairs in three of the towers, all turning anticlockwise, which is the opposite of defensive convention — another argument against it being a fortress.' },
    { n: 'The approach on foot',
      d: 'Cars park below and a shuttle runs up, but walking the last stretch gives you the building growing out of the empty hilltop, which is how it should first be seen.' },
    { n: 'The Alta Murgia park',
      d: 'The surrounding plateau is a national park of karst grassland, sheep pasture and dolines, with very little on it. Bleak and quietly good.' },
    { n: 'Trani', t: '35 km',
      d: 'The seafront cathedral, easily combined in a day.' }
  ],
  when: 'Spring and autumn. The plateau is exposed, hot in summer and windy in winter. Mornings are quietest.',
  stay: 'An hour and a half at the castle. It is a stop rather than a destination.',
  move: 'Car. Parking is a kilometre below with a shuttle bus; the walk up is fifteen minutes.',
  eat: 'Nothing at the site. Andria below produces burrata, which was invented there, and is the obvious lunch stop.'
},

'PUG-gargano': {
  intro: [
    'The Gargano is the spur of the Italian boot: a limestone massif jutting forty kilometres into the Adriatic, geologically separate from the Apennines and once an island. It rises to over a thousand metres, holds the last remnant of an ancient forest that once covered much of the peninsula, and drops to a coast of white cliffs, sea stacks and small coves.',
    'The Foresta Umbra at its centre is beech, oak and hornbeam growing at an altitude and latitude where it should not — a relict of the last glaciation, protected as part of the national park and a UNESCO site. It is dark, damp and completely unlike the coast twenty minutes away.',
    'It is also one of the oldest pilgrimage destinations in Europe. Monte Sant’Angelo has a cave sanctuary where the Archangel Michael is said to have appeared in 490, and it was a stop on the route to Jerusalem; the Via Sacra Langobardorum ran to it.'
  ],
  see: [
    { n: 'The Foresta Umbra', t: 'the interior',
      d: 'Marked trails through ancient beech forest, with deer and a visitor centre. Cool and green in August when the coast is at 35 degrees.' },
    { n: 'Monte Sant’Angelo', t: 'the sanctuary',
      d: 'A cave church reached down 86 steps, continuously venerated since the 5th century, with Byzantine bronze doors from Constantinople. UNESCO-listed as part of the Lombard sites.' },
    { n: 'Vieste and the Pizzomunno',
      d: 'A whitewashed town on a promontory with a 25-metre limestone monolith standing on its beach, and a legend to go with it.' },
    { n: 'The trabucchi', t: 'along the coast',
      d: 'Timber fishing platforms on stilts with long cantilevered arms and suspended nets, some centuries old, several still worked and a few converted to restaurants.' },
    { n: 'The sea caves and coves', t: 'boat from Vieste or Peschici',
      d: 'Baia delle Zagare with its two sea stacks, the Grotta Smeralda, and coves reachable only from the water.' },
    { n: 'The Tremiti Islands', t: 'ferry, 1 hour',
      d: 'Five small islands with clear water, an abbey fortress on San Nicola, and good diving. A marine reserve.' },
    { n: 'Lakes Lesina and Varano',
      d: 'Two large coastal lagoons on the north side, important for birds and almost entirely unvisited.' }
  ],
  when: 'June and September for the coast; spring and autumn for the forest and the walking. August brings Italian families in force to Vieste and Peschici.',
  stay: 'Four or five nights, with a car. The massif is large and the roads are slow.',
  move: 'Car. Public transport on the Gargano is poor and the interior is effectively unreachable without one.',
  eat: 'Seafood on the coast, lamb and caciocavallo inland, and the Gargano orange and lemon, which have protected status.'
},

'PUG-vieste': {
  intro: [
    'Vieste occupies the easternmost point of the Gargano, a whitewashed town on a rocky promontory with long sandy beaches on both sides and a limestone stack standing in the water at one end. It is the main resort of the spur and it is thoroughly geared to Italian summer holidays.',
    'The old town climbs the headland in narrow white lanes to a cathedral and an Aragonese castle, which is still military and closed. On the rock below is the Chianca Amara, the bitter stone, where Turkish raiders are said to have beheaded thousands of inhabitants in 1554 — the town keeps it as a memorial.',
    'The Pizzomunno is the 25-metre monolith on the main beach, with a legend about a fisherman and a mermaid attached to it. It is the symbol of the town and it is genuinely striking at dawn.'
  ],
  see: [
    { n: 'The beaches',
      d: 'Scialara with the Pizzomunno to the south, Pizzomunno and San Lorenzo to the north. Fine sand, shallow water, organised clubs with free stretches between.' },
    { n: 'The old town and the Chianca Amara',
      d: 'White lanes to the cathedral and the castle, with the memorial stone on the way. Twenty minutes and best in the evening.' },
    { n: 'Boat trips to the sea caves', t: 'half day',
      d: 'The coast south towards Mattinata is a sequence of grottoes and arches reachable only by water, including the Baia delle Zagare with its two detached stacks.' },
    { n: 'The trabucchi at Punta San Francesco',
      d: 'Fishing platforms on the rocks at the town’s edge, with the mechanisms visible and one or two still in use.' },
    { n: 'Tremiti Islands', t: 'ferry in season',
      d: 'An hour offshore, with the clearest water in the Adriatic and a fortified abbey.' },
    { n: 'The Foresta Umbra', t: '40 minutes inland',
      d: 'The ancient beech forest, and a cool escape from the beach.' }
  ],
  when: 'June and September. August is the Italian peak and the town is full. Much closes from November to March.',
  stay: 'Four or five nights as a beach base, with excursions inland.',
  move: 'Car, essentially. Buses connect the Gargano towns but infrequently. Ferries to the Tremiti in season.',
  eat: 'Fish, and the Gargano citrus. Also troccoli pasta and the local sheep cheeses.'
},

'PUG-otranto': {
  intro: [
    'Otranto is the easternmost town in Italy, seventy kilometres from Albania across the strait that bears its name. It has been a crossing point for three thousand years, which is both why it is interesting and why in 1480 an Ottoman fleet landed here and besieged it.',
    'The town fell after a fortnight. The accounts say that around 800 men who refused to convert were taken to a hill outside and executed; the Chapel of the Martyrs in the cathedral now holds their bones stacked floor to ceiling behind glass. It is confronting and entirely matter-of-fact.',
    'The other thing in the cathedral is the floor. Between 1163 and 1165 a monk named Pantaleone covered the whole nave with a mosaic of a tree of life populated by biblical figures, zodiac signs, the months, Alexander the Great and King Arthur. It is 54 metres long, it survived the Ottoman occupation when the church was used as a stable, and it is the largest mosaic floor in Europe.'
  ],
  see: [
    { n: 'The cathedral mosaic floor',
      d: 'Walk slowly from the door to the altar reading the tree upwards. The imagery is startlingly unorthodox — pagan, chivalric and biblical mixed without apology — and it is 860 years old.' },
    { n: 'The Chapel of the Martyrs',
      d: 'The bones of the 1480 dead in glass cases around the walls. Short, sober and unforgettable.' },
    { n: 'The Aragonese castle',
      d: 'Rebuilt after the siege, with thick angled bastions. Horace Walpole used it as the setting for The Castle of Otranto in 1764 without ever having seen it, inventing the Gothic novel in the process.' },
    { n: 'The old town walls and the harbour',
      d: 'White lanes inside the walls, a small harbour, and swimming directly off the rocks at the foot of the ramparts.' },
    { n: 'The Baia dei Turchi', t: '5 km north',
      d: 'Where the Ottoman fleet is said to have landed. Now pine woods behind a long stretch of pale sand and some of the clearest water in Puglia.' },
    { n: 'The Bauxite quarry', t: '2 km south',
      d: 'An abandoned open-cast mine with a small emerald lake at the bottom and bright red earth around it. Unexpected and heavily photographed.' },
    { n: 'The Punta Palascìa lighthouse',
      d: 'The actual easternmost point of Italy, on a headland south of town, where people gather to watch the first sunrise of the new year.' }
  ],
  when: 'May, June, September. July and August fill the Salento completely. The sea is warm into October.',
  stay: 'Two or three nights, or a base for the Adriatic side of the Salento.',
  move: 'Car. The regional FSE line reaches Otranto from Lecce but slowly.',
  eat: 'Salento cooking: rustico, ciceri e tria, sea urchins in spring, and Negroamaro. The town also does good raw fish.'
},

'PUG-salento': {
  intro: [
    'The Salento is the heel proper — the flat limestone peninsula south of a line between Brindisi and Taranto, with the Adriatic on one side and the Ionian on the other and never more than about forty kilometres between them. It is hot, dry, very flat, covered in olive trees and dry-stone walls, and culturally distinct from the rest of Puglia.',
    'The two coasts are different. The Ionian side has long white sand beaches and shallow turquoise water — Punta Prosciutto, Porto Cesareo, the Maldive del Salento. The Adriatic side is rocky, with cliffs, sea caves and deeper water at Otranto, Castro and Santa Cesarea.',
    'In a cluster of nine villages around Martano, people still speak Griko, a Greek dialect descended either from Byzantine settlers or, by one argument, from Magna Graecia itself. The pizzica — a fast tambourine-driven dance originally a cure for tarantula bite — is genuinely alive here, not a revival, and the Notte della Taranta in August draws crowds in the tens of thousands.'
  ],
  see: [
    { n: 'The Ionian beaches', t: 'Punta Prosciutto and Porto Cesareo',
      d: 'White sand, dunes and water shallow enough to wade out a long way. The best of them are in protected reserves with limited development.' },
    { n: 'Santa Maria di Leuca', t: 'the very tip',
      d: 'Where the two seas meet, with a lighthouse, a basilica and a monumental waterfall built for an aqueduct. Boat trips to the sea caves along both coasts.' },
    { n: 'The Grecìa Salentina', t: 'nine villages',
      d: 'Calimera, Martano, Sternatia and others, where Griko survives. Bilingual signs and, in some, old people who still use it.' },
    { n: 'La Notte della Taranta', t: 'Melpignano, August',
      d: 'A free concert of pizzica drawing well over a hundred thousand people, the culmination of a touring festival through the villages.' },
    { n: 'Galatina', t: 'for the basilica',
      d: 'Santa Caterina d’Alessandria is frescoed wall to ceiling in the 15th century, the finest interior in the Salento and almost unvisited.' },
    { n: 'The Adriatic cliffs', t: 'Castro, Santa Cesarea',
      d: 'Sea caves including the Grotta Zinzulusa, thermal springs at Santa Cesarea, and deep clear water off the rocks.' },
    { n: 'The masserie and the olive groves',
      d: 'Fortified farms across the interior, many now hotels. Note the dead trees: Xylella fastidiosa has killed millions of olives here since 2013 and the landscape is visibly scarred.' }
  ],
  when: 'June and September. July and August are the Italian holiday peak and the coast roads clog. Spring is green and empty; winter is mild but much is shut.',
  stay: 'A week. The Salento is a holiday region rather than a sightseeing circuit, and a car and a base in a masseria is the way it works.',
  move: 'Car, without question. The FSE railway connects the larger towns slowly.',
  eat: 'Ciceri e tria, pasticciotto, rustico leccese, sea urchins, puccia. Primitivo di Manduria and Negroamaro are the reds, and they are heavy.'
},

'PUG-monopoli': {
  intro: [
    'Monopoli is a working Adriatic port with a fortified old town, about forty kilometres south of Bari. It has been continuously inhabited for three thousand years, was Venetian for a stretch, and still has a serious fishing fleet tied up under the walls.',
    'The old town is a compact white grid inside 16th-century ramparts, with a baroque cathedral, a castle on the harbour and a series of tiny coves — Porto Antico, Cala Porta Vecchia, Porta Vecchia — where people swim directly off the rocks at the base of the walls.',
    'It is the quieter alternative to Polignano a Mare ten kilometres north: larger, less photogenic in the postcard sense, considerably more lived-in, and much easier to be in during August.'
  ],
  see: [
    { n: 'The harbour at dusk',
      d: 'Blue wooden gozzi tied up under the ramparts with the castle behind. The fish is landed in the morning and sold on the quay.' },
    { n: 'The old town walls and coves',
      d: 'Cala Porta Vecchia is a small shingle beach right inside the walls, with swimming off the rocks either side. Unusual and very pleasant.' },
    { n: 'The cathedral',
      d: 'Baroque, with a tall campanile visible from the sea, built over a Romanesque predecessor whose crypt survives.' },
    { n: 'Castello Carlo V',
      d: 'A pentagonal 16th-century fortress on the harbour mole, used for exhibitions, with a walkway round the top.' },
    { n: 'The beaches south', t: 'Capitolo',
      d: 'A string of sandy coves and clubs along the coast towards Savelletri, busier and more organised than the town itself.' },
    { n: 'Egnazia', t: '15 km south',
      d: 'A Messapian and Roman town on the coast with a stretch of the Via Traiana still paved, a necropolis and a good museum. Almost nobody goes.' }
  ],
  when: 'May, June, September. More liveable than its neighbours in high summer because it is a real town.',
  stay: 'Two or three nights, and a sensible base for the coast and the Valle d’Itria.',
  move: 'Train from Bari in forty minutes. The old town is walkable; a car helps for the beaches and Egnazia.',
  eat: 'Raw fish from the harbour, orecchiette, burrata, and the local focaccia. The restaurants here are notably better value than in Polignano.'
},

'PUG-gallipoli': {
  intro: [
    'Gallipoli — kalè polis, beautiful city, in Greek — is built on a limestone island in the Ionian, joined to the mainland by a 17th-century bridge. The old town fills the island completely: a dense white warren inside sea walls, with a fortress at the bridge end and a fishing harbour on the landward side.',
    'Its wealth came from olive oil, and specifically lamp oil, which it exported across northern Europe from underground presses cut into the rock beneath the town. There are around thirty-five of these frantoi ipogei; several are open, and they are genuinely subterranean factories where men and mules worked for months at a time without coming up.',
    'The modern town on the mainland is where the beaches and, in August, a heavy nightlife scene are. The two halves have little to do with each other.'
  ],
  see: [
    { n: 'The island old town',
      d: 'A circuit of the sea walls takes half an hour, with the Ionian on one side and the lanes on the other. The cathedral of Sant’Agata is baroque in local carparo stone.' },
    { n: 'A frantoio ipogeo', t: 'underground oil press',
      d: 'Cut into the rock below street level, with the millstone, the presses and the sleeping niches for the workers. Cool, dark, and a vivid piece of economic history.' },
    { n: 'The fish market', t: 'mornings, on the harbour',
      d: 'Small, loud and genuinely working, right where the boats land.' },
    { n: 'The Angevin castle',
      d: 'At the bridgehead, surrounded by sea on three sides, with a walkway round the top and a separate detached ravelin.' },
    { n: 'The beaches', t: 'Baia Verde and north',
      d: 'Long stretches of pale sand on the mainland side. Baia Verde is the nightlife end; Punta della Suina and Punta Pizzo are quieter and in a protected park.' },
    { n: 'The Ionian coast north', t: 'towards Porto Cesareo',
      d: 'Dunes, pine woods and the shallow turquoise water the Salento is known for.' }
  ],
  when: 'June and September. August is extremely busy and the nightlife makes the mainland side loud. The old town is pleasant year-round.',
  stay: 'Two or three nights, staying on the island rather than near the beach clubs.',
  move: 'Car, or the FSE railway from Lecce. The island is walkable; the beaches need wheels.',
  eat: 'Raw prawns from the Gulf of Gallipoli, which are a genuine delicacy, plus sea urchins, scapece (fried fish layered with saffron breadcrumbs and vinegar) and Negroamaro.'
},

'PUG-grotte-di-castellana': {
  intro: [
    'A karst cave system running three kilometres under the Murgia plateau, discovered in 1938 when a speleologist named Franco Anelli descended a sixty-metre natural shaft that locals had used as a rubbish pit. What he found below was a sequence of chambers and galleries that is now the most visited cave system in Italy.',
    'The entrance chamber, La Grave, is open to the sky through the shaft, so daylight falls into it — and because of the angle, the light reaches the floor directly only around midday in high summer, which is worth timing if you can.',
    'The last chamber, the Grotta Bianca, is the point. It is lined with calcite so pure and so white that it looks like alabaster, with stalactites that are translucent, and by common agreement it is the most beautiful cave chamber in Italy.'
  ],
  see: [
    { n: 'The full tour', t: '3 km, 2 hours',
      d: 'Goes the whole length and includes the Grotta Bianca. The short tour, one kilometre and fifty minutes, does not — take the long one. Guided only, in fixed departures.' },
    { n: 'La Grave',
      d: 'The entrance chamber with the natural shaft above it, sixty metres up. The first sight of it from the stairs is dramatic.' },
    { n: 'The Grotta Bianca',
      d: 'White calcite, translucent formations, and the guides turn the lights up at the end for effect. It earns the reputation.' },
    { n: 'Speleonight', t: 'summer evenings',
      d: 'Some evenings the caves are visited by lantern, with the main lighting off, which is a completely different experience.' },
    { n: 'The observatory and museum', t: 'at the entrance',
      d: 'A small speleological museum and an astronomical observatory on the same site.' },
    { n: 'Alberobello and Polignano', t: 'both 15 km',
      d: 'Easily combined into a day.' }
  ],
  when: 'Any time; the caves are 16–18 degrees year-round, so this is an excellent hot-day or wet-day option. Bring a light jacket. Tours sell out in August — book ahead.',
  stay: 'Two and a half hours including the walk back. A stop rather than a destination.',
  move: 'Car, or the FSE railway from Bari to Castellana Grotte. The cave entrance is a short way from the station.',
  eat: 'Castellana Grotte is an ordinary Puglian town with ordinary Puglian prices, which after Alberobello is welcome.'
},

'PUG-bari': {
  intro: [
    'Bari is a port city of 320,000 and the capital of Puglia, and for a long time it had a poor reputation that it has substantially shaken off. The old town, Bari Vecchia, is a dense medieval tangle on a promontory between two harbours, and it is now one of the most enjoyable urban quarters in southern Italy.',
    'Its great asset is St Nicholas. In 1087 sixty-two Barese sailors stole his bones from Myra in what is now Turkey, ahead of a Venetian expedition with the same intention, and brought them here. The basilica built to hold them is a Romanesque prototype copied across Puglia, and it draws Orthodox pilgrims from Russia and Greece as well as Catholics.',
    'The other thing to see is the pasta. On Strada Arco Basso, women make orecchiette at tables in the street, drying them on mesh frames outside their front doors, and sell them directly. It has become famous enough to be a minor industry in itself but it is still, essentially, what it always was.'
  ],
  see: [
    { n: 'Basilica di San Nicola',
      d: 'Begun 1087, with a crypt holding the relics and a ciborium over the high altar. The Orthodox chapel in the crypt is shared, which is unusual and worth noticing.' },
    { n: 'Strada delle Orecchiette', t: 'Arco Basso, mornings',
      d: 'Women rolling and shaping pasta on wooden boards in the street. Buy a bag; it is not a performance, or not only.' },
    { n: 'Bari Vecchia',
      d: 'A medieval maze designed to confuse raiders, with the cathedral, the Swabian castle and dozens of small shrines. Perfectly safe to walk now, and best in the early evening.' },
    { n: 'The Lungomare',
      d: 'A long seafront promenade built in the 1920s and 30s, with the fishing harbour at one end where fishermen sell and prepare raw seafood on the quay.' },
    { n: 'Castello Svevo',
      d: 'Frederick II’s fortress on the edge of the old town, with a moat and a plaster-cast collection of Puglian Romanesque sculpture.' },
    { n: 'Polignano, Trani and Castel del Monte',
      d: 'All within an hour, which makes Bari a practical base as well as a destination.' }
  ],
  when: 'Spring and autumn. Summer is hot and humid. The feast of San Nicola in early May brings a procession and a sea pageant.',
  stay: 'Two days, and a good base for central Puglia. The airport and the ferry port both make it a natural arrival point.',
  move: 'Walk the centre. Trains along the coast and the FSE line inland. Ferries to Greece, Albania and Croatia.',
  eat: 'Orecchiette con cime di rapa, focaccia barese with tomato and olive, riso patate e cozze, raw sea urchins and octopus. Street food is taken seriously here.'
},

'PUG-trani': {
  intro: [
    'Trani’s cathedral is built on a small headland with the sea on three sides of it, and the pale local stone against the water is the reason people come. It was begun in 1099 over an earlier church and dedicated to San Nicola Pellegrino, a Greek pilgrim who arrived with a cross and a cry of Kyrie eleison and died here aged nineteen.',
    'The building is a Puglian Romanesque at its most refined — a tall campanile with an arch cut through its base so the road passes beneath, bronze doors from 1175, and an underlying double crypt. Because the rest of the headland is empty, it stands almost in isolation.',
    'The town behind it was a significant medieval port with a large Jewish community; four synagogues survive in the former Giudecca, two of them converted to churches and one returned to Jewish use in 2006 after seven centuries.'
  ],
  see: [
    { n: 'The cathedral',
      d: 'Go in the evening when the stone goes gold and the campanile is lit. The lower crypt of Santa Maria is a forest of columns directly beneath the nave.' },
    { n: 'The harbour',
      d: 'A natural basin lined with palazzi and restaurants, with fishing boats on one side and yachts on the other. The passeggiata happens here.' },
    { n: 'The Scolanova synagogue',
      d: 'A 13th-century synagogue converted to a church in 1380 and reconsecrated as a synagogue in 2006. Small, plain and historically remarkable.' },
    { n: 'The Swabian castle',
      d: 'Frederick II’s, on the water beside the cathedral, later a prison and now open with a courtyard and ramparts.' },
    { n: 'The Villa Comunale',
      d: 'A public garden on the sea wall with a view back along the coast to the cathedral.' },
    { n: 'Moscato di Trani',
      d: 'A sweet amber dessert wine made here, which the town is quietly proud of.' }
  ],
  when: 'Any time. Spring and autumn are best; the cathedral is floodlit at night year-round.',
  stay: 'Half a day, or a night. Easily combined with Castel del Monte, half an hour inland.',
  move: 'Train from Bari in thirty-five minutes, with the station a ten-minute walk from the harbour.',
  eat: 'Fish from the harbour, burrata from Andria nearby, and the sweet moscato.'
},

/* ===================== BASILICATA (rest) ===================== */
'BAS-maratea': {
  intro: [
    'Basilicata has about thirty kilometres of Tyrrhenian coast, squeezed between Campania and Calabria, and Maratea occupies nearly all of it. The mountains come down to the water very steeply, so the town is actually several settlements: a medieval centre at 300 metres, a harbour below, and a scatter of hamlets on the slopes.',
    'Above everything, on the summit of Monte San Biagio at 644 metres, stands a 21-metre statue of Christ the Redeemer in white Carrara marble, arms outstretched, facing inland rather than out to sea. It is the second tallest statue of Christ in the world after Rio’s and it is visible from a long way down the coast.',
    'The town is sometimes called the town of forty-four churches, which is roughly accurate and says something about how a community of a few thousand people organised itself. The coastline below is cliffs, sea caves and small shingle coves, mostly reached by boat or by long flights of steps.'
  ],
  see: [
    { n: 'The Cristo Redentore', t: 'Monte San Biagio',
      d: 'A road and a steep path climb to the summit. The statue is made of marble chips and concrete and faces the old town rather than the sea. The view takes in the whole gulf.' },
    { n: 'Maratea Borgo',
      d: 'The medieval centre at 300 metres, with narrow lanes, small squares and a great many churches. Compact and almost entirely residential.' },
    { n: 'The port',
      d: 'A small harbour below the town with restaurants on the quay and boats out to the coves.' },
    { n: 'The coves', t: 'by boat',
      d: 'Cala Jannita (the black beach), Spiaggia di Macarro and a sequence of caves including the Grotta della Sciabella. Several have no land access at all.' },
    { n: 'The Grotta delle Meraviglie', t: 'near the port',
      d: 'A small but densely formed show cave discovered during road building in 1929.' },
    { n: 'The coast road south', t: 'towards Praia a Mare',
      d: 'Hairpins above the sea with viewpoints, comparable to the Amalfi Coast and with a fraction of the traffic.' }
  ],
  when: 'June and September. The coast is busy with Italians in August. Spring and autumn are quiet and the driving is better.',
  stay: 'Three nights. It works as a stop between Campania and Calabria, or as a quiet beach base.',
  move: 'Car. The train on the Tyrrhenian line stops at Maratea, but the town is spread vertically over several hundred metres and a vehicle helps considerably.',
  eat: 'Lucanian cooking meets the sea: anchovies, lagane e ceci, peperoni cruschi, and the local caciocavallo.'
},

'BAS-craco': {
  intro: [
    'Craco was built on a clay ridge in the 8th century and abandoned in 1963. A landslide, worsened by work on the water mains and then by an earthquake in 1980, made the site untenable, and the 1,800 inhabitants were moved down to a new village in the valley. The old town was left standing.',
    'It is still standing, which is the striking part. The Norman tower, the churches and the stone houses remain, empty, on a hill that is visibly falling apart, surrounded by the eroded clay badlands of the Lucanian interior. It is one of the most complete abandoned towns in Europe.',
    'Film-makers found it quickly. The Passion of the Christ, Quantum of Solace and a dozen Italian films have used it. Visits are now guided and helmeted, because the structures are genuinely unstable, and that restriction is what has kept it intact rather than looted.'
  ],
  see: [
    { n: 'The guided walk', t: 'helmet required, about an hour',
      d: 'Along the main street through the lower town to the base of the Norman tower. The route changes as parts become unsafe. Book ahead; it does not run in bad weather.' },
    { n: 'The Norman tower',
      d: 'The 11th-century keep on the summit, visible for miles and the symbol of the place.' },
    { n: 'The view from the approach road',
      d: 'The classic sight of the town on its ridge above the badlands. Free, and arguably as good as being inside.' },
    { n: 'Craco Peschiera', t: 'the new village',
      d: 'Where the population went, a few kilometres away. Ordinary, and quietly instructive about what the move meant.' },
    { n: 'The calanchi', t: 'the badlands',
      d: 'Eroded clay ridges across the whole area, in grey and ochre. The landscape is the reason the town had to be abandoned.' },
    { n: 'Matera', t: '45 minutes',
      d: 'The obvious pairing, and an instructive contrast — one cave town saved, one hill town lost.' }
  ],
  when: 'Spring and autumn. The site closes in bad weather and the clay becomes impassable. Summer is hot and shadeless.',
  stay: 'Two hours. A detour from Matera rather than a destination.',
  move: 'Car. There is effectively no public transport.',
  eat: 'Nothing on site. The surrounding area does Lucanian food — peperoni cruschi, lamb, and strong pecorino.'
},

'BAS-pollino': {
  intro: [
    'The Pollino is the largest national park in Italy, nearly 1,900 square kilometres straddling the border between Basilicata and Calabria, rising to 2,267 metres at Serra Dolcedorme. It is limestone, deeply eroded, with gorges, karst plateaus and very few people.',
    'Its emblem is the Bosnian pine, pino loricato, which grows only here in Italy — twisted, pale-barked trees clinging to rock at high altitude, some of them more than a thousand years old. One, named Italus, was dated in 2018 to around 1,230 years, making it the oldest scientifically dated tree in Europe.',
    'The park also holds Arbëreshë villages, settled by Albanians fleeing the Ottomans in the 15th century, where an archaic form of Albanian is still spoken and the Byzantine rite is still used.'
  ],
  see: [
    { n: 'The pino loricato', t: 'Serra di Crispo and Serra delle Ciavole',
      d: 'Long walks at altitude to reach the stands. The trees on the exposed ridges, half-dead and still growing, are the image of the park.' },
    { n: 'The Raganello gorge', t: 'canyoning, guided',
      d: 'A deep limestone canyon with a route through it. Guided only — people have died here in flash floods, and the weather upstream matters more than the weather where you are.' },
    { n: 'The Ponte del Diavolo', t: 'Civita',
      d: 'A high bridge over the mouth of the Raganello gorge, in an Arbëreshë village built on the cliff above it.' },
    { n: 'The Arbëreshë villages', t: 'Civita, San Paolo Albanese',
      d: 'Albanian-speaking since the 1470s, with Byzantine-rite churches, distinctive costume kept for festivals, and their own cooking.' },
    { n: 'Rafting on the Lao',
      d: 'The main river on the Calabrian side, with rafting from spring to autumn.' },
    { n: 'Night skies',
      d: 'Very high, very empty and far from any city. Among the darkest skies in Italy.' }
  ],
  when: 'May to October for walking; the high ground holds snow into spring. July and August are hot in the valleys but comfortable above 1,500 metres.',
  stay: 'Three or four nights. The park is large and the roads are slow.',
  move: 'Car, and a guide for the gorge and the high routes. Public transport within the park is minimal.',
  eat: 'Mountain food: lamb and goat, peperoni cruschi, caciocavallo, lagane, and the Arbëreshë dishes in the Albanian villages.'
},

/* ===================== MOLISE ===================== */
'MOL-termoli': {
  intro: [
    'Termoli is the only real coastal town in Molise, which is a region Italians joke does not exist — the phrase il Molise non esiste is a standing national joke, and the region leans into it. It is the second smallest and the least visited, which is precisely the argument for going.',
    'The old town sits on a promontory inside 13th-century walls, a compact grid of whitewashed houses with a Swabian castle at the point and a Romanesque cathedral in the middle. Below it, sandy beaches run north and south, and the fishing fleet works out of the harbour.',
    'Along the coast either side stand trabucchi, the timber fishing platforms on stilts that are more associated with the Gargano further south. Termoli is also the ferry port for the Tremiti islands, which is the main reason most outsiders pass through.'
  ],
  see: [
    { n: 'The borgo antico',
      d: 'Inside the walls: white lanes, a very narrow alley called Il Vicolo Castello that is one of the narrowest in Italy, and a terrace on the ramparts over the sea.' },
    { n: 'The cathedral',
      d: 'Twelfth-century Apulian Romanesque with a blind-arcaded facade, holding the relics of two saints found walled up in 1945.' },
    { n: 'The Swabian castle',
      d: 'Frederick II’s, on the tip of the promontory, square and plain, now the town’s symbol.' },
    { n: 'The trabucchi',
      d: 'Several along the coast north and south, some restored and working.' },
    { n: 'The Tremiti Islands', t: 'ferry, about an hour',
      d: 'Five small islands in a marine reserve with the clearest water on the Adriatic.' },
    { n: 'The beaches',
      d: 'Long sandy stretches either side of the promontory, with free sections and ordinary Italian beach clubs.' }
  ],
  when: 'June and September for the sea. The town is lived-in year-round and is not purely seasonal.',
  stay: 'Two nights, or a stop on the Adriatic coast drive.',
  move: 'Train on the Adriatic line. The old town is small and walkable; ferries leave from the harbour below.',
  eat: 'Brodetto alla termolese, a fish stew cooked in a terracotta pot with peppers and no onion, which the town is firm about. Also scapece and local olive oil.'
},

'MOL-saepinum': {
  intro: [
    'Saepinum is a complete small Roman town with its walls, four gates, forum, basilica, theatre, baths and main streets, standing in open farmland with sheep grazing between the buildings. There is no ticket office, no barrier and usually nobody there.',
    'It worked because it sat on a tratturo — one of the ancient drove roads along which sheep were moved between the Abruzzo highlands and the Puglian plains, a transhumance system that operated for over two thousand years. The town taxed and serviced the traffic. An inscription on the Porta Bojano records a dispute about shepherds being harassed, which is an unusually ordinary piece of Roman administrative life to have survived.',
    'A few farmhouses were built into the ruins in the 18th and 19th centuries and are still inhabited, so the theatre has houses curving around its outer wall. The effect is of a Roman town that was never quite abandoned, only thinned out.'
  ],
  see: [
    { n: 'The Porta Bojano',
      d: 'The best preserved of the four gates, with two flanking towers and carved barbarian prisoners, and the inscription about the shepherds.' },
    { n: 'The forum and basilica',
      d: 'A paved square with column stumps, the basilica along one side, and the macellum and curia around it. The plan is unusually legible.' },
    { n: 'The theatre and the farmhouses',
      d: 'The cavea with 19th-century houses built into its outer ring, some still occupied. One of the strangest juxtapositions in Italian archaeology.' },
    { n: 'The decumanus',
      d: 'The main street, rutted by cart wheels, running gate to gate. Walking it end to end takes ten minutes.' },
    { n: 'The site museum',
      d: 'Small, in a restored building by the gate, with the inscriptions and sculpture from the site.' },
    { n: 'Altilia and the tratturo',
      d: 'The drove road is still traceable on the ground, and the transhumance routes across Molise are gradually being marked as long-distance paths.' }
  ],
  when: 'Any time. Spring is green and the wildflowers are good. There is little shade in summer.',
  stay: 'Two hours. A detour on a drive through Molise rather than a destination.',
  move: 'Car. There is no practical public transport.',
  eat: 'Nothing at the site. Sepino village nearby has simple places, and Molise cooking is pork, lamb, pasta and strong cheese.'
},

'MOL-campobasso': {
  intro: [
    'Campobasso is the regional capital, a town of about 50,000 on a hill in the middle of Molise, with a 15th-century castle on the summit and a modern lower town built under Murat in the early 19th century. It is not a tourist town in any sense and does not pretend to be.',
    'The old quarter climbing to the castle is largely emptied, with several Romanesque churches and a great deal of silence. The Castello Monforte at the top has a weather station in it and a view across to the Matese mountains.',
    'The one genuinely remarkable thing here is the Corpus Christi procession. The Misteri are thirteen articulated iron frames, designed in the 18th century by a local sculptor, on which children and adults are suspended in mid-air to form tableaux of saints, angels and devils. They appear to float. The frames are carried through the streets for several hours and the rest of the year they sit in a small museum.'
  ],
  see: [
    { n: 'The Misteri', t: 'Corpus Christi, variable date',
      d: 'Thirteen iron structures carrying costumed figures apparently suspended in air, paraded through the town. Genuinely unlike anything else in Italy.' },
    { n: 'The Museo dei Misteri', t: 'year-round',
      d: 'The frames and costumes displayed with an explanation of the engineering, which is the interesting part.' },
    { n: 'Castello Monforte',
      d: 'On the summit, rebuilt in 1458 over earlier works, with a terrace over the whole region.' },
    { n: 'San Bartolomeo and San Giorgio',
      d: 'Two Romanesque churches in the upper town, plain, old and usually empty.' },
    { n: 'The Samnite sites nearby', t: 'Pietrabbondante',
      d: 'A Samnite sanctuary with a theatre and temple at 1,000 metres, built by the people who fought Rome to a standstill for half a century. Spectacularly sited and almost unvisited.' },
    { n: 'The Matese',
      d: 'A limestone massif south of the town with a high lake, karst plateaus and good walking.' }
  ],
  when: 'Corpus Christi for the Misteri, which is the reason to plan a visit. Otherwise spring and autumn.',
  stay: 'A night, usually as a base rather than a destination.',
  move: 'Car. Trains to Campobasso are slow and the region is best covered by road.',
  eat: 'Molisano cooking: cavatelli, lamb, pampanella (spiced roast pork from San Martino in Pensilis), caciocavallo di Agnone, and the saffron grown in small quantities nearby.'
},

/* ===================== VENETO (rest) ===================== */
'VEN-cortina-d-ampezzo': {
  intro: [
    'Cortina sits in a broad sunny basin at 1,224 metres, ringed on every side by Dolomite walls — Tofane, Cristallo, Sorapis, Faloria — which is why it became a resort and why it keeps being chosen for Olympics. It hosted the Winter Games in 1956 and will host them again, with Milan, in 2026.',
    'It was Austrian until 1918 and the architecture shows it: the bell tower in the centre is Tyrolean rather than Italian, and the older buildings are carved timber over stone. The town became fashionable in the 1950s and 60s and has stayed that way, which makes it expensive and gives the main street an unusual density of fur and jewellers for a mountain town.',
    'The walking is the reason to come in summer, and the lift system is extensive enough that you can be at 2,700 metres twenty minutes after breakfast. The First World War front ran directly through these mountains and the tunnels, trenches and galleries are everywhere.'
  ],
  see: [
    { n: 'Lagazuoi and the war tunnels', t: 'cable car from Passo Falzarego',
      d: 'Up to 2,752 metres, then down through the Italian tunnel system bored into the mountain in 1916–17. Helmet and torch essential; the descent is long and the history is sobering.' },
    { n: 'Tre Cime di Lavaredo', t: '35 km, the toll road',
      d: 'The famous circuit, reachable as a day trip. The bus from Cortina in summer avoids the car park problem.' },
    { n: 'Lago di Sorapis', t: '4 hours round trip',
      d: 'A milky turquoise glacial lake under the Sorapis walls, reached by an exposed path with cables on some sections. Very popular — go early.' },
    { n: 'Cinque Torri', t: 'chairlift, easy',
      d: 'Five rock towers used as a wartime observation post, with an open-air museum of restored trenches and a short loop walk. Good for a half day.' },
    { n: 'Tofana di Mezzo', t: 'cable car to 3,244m',
      d: 'Three stages up to the highest accessible point around Cortina, with the whole range laid out.' },
    { n: 'Skiing', t: 'December to April',
      d: 'Part of the Dolomiti Superski network, with the Olympic downhill runs and access to the Sellaronda circuit a short drive away.' },
    { n: 'Corso Italia at the passeggiata',
      d: 'The town’s evening ritual. Theatrical, well-dressed and faintly absurd, and a genuine part of what Cortina is.' }
  ],
  when: 'Late June to September for walking — lifts and huts generally run from late June. December to early April for skiing. May and November are closed seasons when very little operates.',
  stay: 'Four to seven nights. Expensive; the surrounding valleys are considerably cheaper for the same mountains.',
  move: 'Buses from Venice and Calalzo station. A car helps for the passes. Local buses serve the lift stations in season.',
  eat: 'Ampezzan cooking is Alpine: casunziei (beetroot-filled ravioli with poppy seed), canederli, venison, and strudel. The rifugi feed you better than the town for a third of the price.'
},

'VEN-padua': {
  intro: [
    'Padua has a claim to be the oldest city in northern Italy, and its university, founded in 1222, is the second oldest in the country. Galileo taught here for eighteen years and called them the best of his life; the wooden lectern he used is still in the Palazzo del Bo, as is the first permanent anatomical theatre in the world, built in 1594.',
    'The Scrovetti Chapel is the reason art historians come. Between 1303 and 1305 Giotto covered a small barrel-vaulted room with a cycle of the lives of Joachim, Mary and Christ, and in doing so gave figures weight, space and recognisable emotion for the first time since antiquity. Western painting changes direction in this room.',
    'It is also a student city of 60,000 undergraduates with arcaded streets, two enormous market squares and a long tradition of cheap wine in small glasses, which keeps it lively in a way that Venice, half an hour away, no longer is.'
  ],
  see: [
    { n: 'The Scrovegni Chapel', t: 'booking essential, 15–20 minutes inside',
      d: 'Entry is timed and preceded by a quarter of an hour in a climate-controlled airlock to stabilise humidity. Thirty-eight scenes, a blue vault of stars, and a Last Judgement over the door. Book weeks ahead.' },
    { n: 'The Basilica of St Anthony',
      d: 'Eight domes and two minaret-like campanili, holding one of the most visited shrines in the Catholic world. Donatello’s bronze altar reliefs and his equestrian Gattamelata outside — the first large bronze horse cast since antiquity.' },
    { n: 'Palazzo del Bo and the anatomical theatre', t: 'guided only',
      d: 'A steep wooden funnel of six galleries where students stood to watch dissections, built in 1594 and in use until 1872. The tour also takes in Galileo’s lectern.' },
    { n: 'The Orto Botanico', t: 'founded 1545',
      d: 'The world’s oldest academic botanical garden still in its original location, laid out as a circle within a square. Goethe worked out his theory of plant metamorphosis here, in front of a palm that is still alive.' },
    { n: 'Prato della Valle',
      d: 'One of the largest squares in Europe, an ellipse with a canal round an island, ringed by 78 statues. Market on Saturdays.' },
    { n: 'Palazzo della Ragione',
      d: 'A medieval law court with the largest unsupported roof in Europe and a vast astrological fresco cycle, standing between two market squares that still function as markets.' },
    { n: 'The ombra and the bacari',
      d: 'Padua drinks spritz and small glasses of wine in the market squares from the late afternoon. Piazza delle Erbe and Piazza dei Frutti fill with students.' }
  ],
  when: 'Spring and autumn. The Po valley is humid in summer and foggy in winter. The university year keeps the city alive October to May.',
  stay: 'Two days. Also a far cheaper and more lived-in base for visiting Venice, which is 25 minutes by train.',
  move: 'Walk; the centre is compact and arcaded, which helps in rain and sun alike.',
  eat: 'Bigoli with duck ragù, risotto, horse and donkey (traditional here), and Colli Euganei wine from the hills south of the city.'
},

'VEN-vicenza': {
  intro: [
    'Andrea Palladio was a stonemason from Padua who was taken up by a Vicentine nobleman, sent to measure Roman ruins, and came back to rebuild this town. Between the 1540s and his death in 1580 he put up more than twenty buildings here and around twenty villas in the surrounding countryside, and in 1570 published the Four Books of Architecture.',
    'That book, more than the buildings, is why Vicenza matters. It gave the Western world a reproducible classical vocabulary, and the consequences run through Inigo Jones, Lord Burlington, Thomas Jefferson and the entire neoclassical tradition. Monticello and the White House are descendants of what is here.',
    'The town itself is compact, wealthy, and largely ignored by visitors heading between Verona and Venice, which means you can look at the most influential architecture in the world without queueing for any of it.'
  ],
  see: [
    { n: 'The Teatro Olimpico', t: 'book ahead in season',
      d: 'Palladio’s last work, finished by Scamozzi: the oldest surviving indoor theatre in the world, with a permanent stage set of streets in forced perspective receding into what looks like a city but is only a few metres deep.' },
    { n: 'The Basilica Palladiana',
      d: 'Not a church but the medieval town hall, which Palladio wrapped in a double loggia of arches and columns — the arrangement is now called a Palladian window. The roof terrace is open and gives you the square from above.' },
    { n: 'Villa La Rotonda', t: '20 minutes’ walk from the centre',
      d: 'A square house with a dome and four identical temple porticoes, one on each face, on a low hill. The most imitated building in the world. Interior opening days are limited; the grounds and exterior are the main event.' },
    { n: 'Villa Valmarana ai Nani', t: 'next to La Rotonda',
      d: 'Frescoed throughout by Giambattista and Giandomenico Tiepolo in 1757 — Homer and Ariosto in the main house, carnival scenes and chinoiserie in the guest wing. Better than it is famous for.' },
    { n: 'Corso Palladio',
      d: 'The main street, lined with his palaces and those of his imitators. Walking it is an architectural catalogue.' },
    { n: 'Monte Berico',
      d: 'A basilica on the hill above the town, reached by a long arcaded portico of 150 arches, with the view Palladio built his villas to be seen from.' },
    { n: 'The villa circuit', t: 'by car',
      d: 'Villa Emo, Villa Barbaro at Maser (frescoed by Veronese) and others within an hour, several UNESCO-listed.' }
  ],
  when: 'Spring and autumn. The Teatro Olimpico hosts a classical drama season in September and October.',
  stay: 'One or two days. Between Verona and Venice on the main line and easy to slot in.',
  move: 'Walk the centre. La Rotonda is a twenty-minute walk or a short bus ride. A car is needed for the outlying villas.',
  eat: 'Baccalà alla vicentina — stockfish stewed slowly in milk and onion, which has its own confraternity — plus bigoli, asparagus from Bassano in spring, and Soave or Gambellara.'
},

'VEN-burano': {
  intro: [
    'Burano is a fishing island in the northern lagoon, about forty minutes from Venice by vaporetto, and every house on it is painted a different saturated colour. The usual explanation is that fishermen wanted to pick out their own house through the lagoon fog; the more mundane one is that it became custom and is now regulation. Residents must apply to the council to repaint, and are told which colours they may use.',
    'The other tradition is lace. Burano point was made here from the 16th century, worked with a needle rather than bobbins, in a division of labour where each woman did one stitch type and passed the piece on. It nearly died out in the 19th century and was revived by a school founded in 1872. A handful of elderly women still work; almost everything in the shops is imported.',
    'It is small — you can walk the whole island in half an hour — and it is extremely busy from eleven to four. Before and after, it is a quiet fishing village.'
  ],
  see: [
    { n: 'The painted houses',
      d: 'Via Baldassarre Galuppi and the canals off it. The best light is early morning or late afternoon; midday flattens the colours and fills the lanes.' },
    { n: 'The Lace Museum',
      d: 'In the old lace school, with pieces from the 16th century onward and, usually, a few women working in the entrance hall. The difference between Burano point and machine lace becomes obvious in about a minute.' },
    { n: 'The leaning campanile',
      d: 'The bell tower of San Martino leans visibly, which in a village this size is hard to miss.' },
    { n: 'Mazzorbo', t: 'joined by a footbridge',
      d: 'The adjacent island, almost empty, with a walled vineyard growing Dorona, a native Venetian grape brought back from near-extinction, and a long orchard walk.' },
    { n: 'Torcello', t: 'five minutes further by boat',
      d: 'The lagoon’s first settlement, now with about ten residents and a 7th-century cathedral holding a vast Byzantine Last Judgement mosaic. Far fewer people than Burano and arguably more remarkable.' },
    { n: 'Risotto de gò',
      d: 'Risotto made with goby, a small lagoon fish, which is the island dish and hard to find anywhere else.' }
  ],
  when: 'Any time, but early or late in the day. Burano in the middle of an August afternoon is a queue.',
  stay: 'Half a day with Torcello. There are a few rooms on the island, and staying overnight gives you the colours at dawn with nobody in them.',
  move: 'Vaporetto line 12 from Fondamente Nove, about 40 minutes. Line 9 shuttles Burano to Torcello.',
  eat: 'Risotto de gò, lagoon fish, and bussolà and essi — ring and S-shaped butter biscuits made for sailors.'
},

'VEN-malcesine': {
  intro: [
    'Malcesine sits on the Veronese shore of Lake Garda under Monte Baldo, with a 13th-century Scaliger castle built directly onto a rock spur over the water. Goethe was arrested here in 1786 while sketching the castle, on suspicion of being an Austrian spy, and described the whole episode at length in his Italian Journey.',
    'The lake is 346 metres deep and 52 kilometres long, and the northern end where Malcesine sits is narrow and mountain-walled, which produces reliable thermal winds. The Peler blows from the north in the morning and the Ora from the south in the afternoon, almost to a timetable, which makes this one of the best sailing and windsurfing locations in Europe.',
    'The cable car is the other reason to come. It rotates as it climbs, so a full turn is completed on the way up, and it lifts you from 90 metres to 1,760 in ten minutes.'
  ],
  see: [
    { n: 'The rotating cable car to Monte Baldo', t: '10 minutes',
      d: 'Cabins turn through 360 degrees as they rise. At the top: alpine meadows, paragliding launches, and in summer a famous wildflower display. Mountain bikes can be carried up for the descent.' },
    { n: 'Castello Scaligero',
      d: 'On its rock over the lake, with a Goethe room, a natural history display and a tower with a view down the whole northern basin.' },
    { n: 'Windsurfing and sailing',
      d: 'Schools along the shore. The Ora in the afternoon is reliable enough to plan a day around, and the northern lake is where the Italian national teams train.' },
    { n: 'The old town',
      d: 'A small grid of lanes behind the harbour, pleasant in the evening once the day visitors have left.' },
    { n: 'Walking on Monte Baldo',
      d: 'A ridge walk along the top with the lake on one side and the Dolomites on the other. The mountain is called the garden of Europe for its endemic plants.' },
    { n: 'Boats to Limone and Riva', t: 'across and up the lake',
      d: 'Ferries connect the northern towns and are much more pleasant than the tunnel-ridden shore road.' }
  ],
  when: 'May, June and September. The lake towns are extremely busy in July and August, mostly with German and Austrian visitors. The cable car does not run in high wind.',
  stay: 'Three nights. The northern lake is a sports destination more than a sightseeing one.',
  move: 'Car, bus along the eastern shore, or ferry. Parking in Malcesine is difficult in season.',
  eat: 'Lake fish — lavarello, trout, sardine di lago — plus Garda olive oil, which is the northernmost in the world, and Bardolino from the hills behind.'
},

'VEN-murano': {
  intro: [
    'In 1291 the Venetian Republic ordered all glass furnaces moved out of the city to Murano, officially because of fire risk in a town built largely of wood, and in practice also to control the craftsmen. Glassmakers were given privileges — their daughters could marry patricians — and were forbidden to leave the Republic on pain of death.',
    'They developed cristallo, a nearly colourless glass, and techniques including millefiori, filigrana and aventurine, and for centuries Murano held an effective European monopoly. The industry is much reduced now and a great deal of what is sold in Venice as Murano glass is imported, which the surviving furnaces resent.',
    'The island is ten minutes from Venice and quieter than Burano, with its own canals and a Byzantine church that most visitors miss entirely.'
  ],
  see: [
    { n: 'A glass furnace demonstration', t: 'several, free or cheap',
      d: 'A maestro shapes a horse or a vase in about ninety seconds. Short, genuinely impressive, and usually followed by a showroom you are under no obligation to buy in.' },
    { n: 'The Glass Museum',
      d: 'In the Palazzo Giustinian, running from Roman glass through the Renaissance to the present. The 15th-century Barovier wedding cup is the single best object.' },
    { n: 'Santi Maria e Donato',
      d: 'A 12th-century Veneto-Byzantine basilica with an extraordinary inlaid mosaic floor of 1141 and, behind the altar, four large bones said to be those of a dragon slain by St Donatus.' },
    { n: 'The canals',
      d: 'Quieter than Venice’s, with the Ponte Longo and the Canal Grande di Murano. Pleasant to walk in half an hour.' },
    { n: 'Buying glass honestly',
      d: 'Look for the Vetro Artistico Murano trademark, which is the consortium’s guarantee of origin. Prices in Venice for the same object are usually higher.' },
    { n: 'Combining with Burano and Torcello',
      d: 'All three are on the northern lagoon circuit and a single day covers them, though it is a long one.' }
  ],
  when: 'Any time. Furnaces often do not work on Sundays or in August, so a weekday is better if you want to see glass being made.',
  stay: 'Two or three hours, usually as part of a lagoon day.',
  move: 'Vaporetto lines 4.1, 4.2 and 12 from Fondamente Nove, about ten minutes.',
  eat: 'A few trattorias along the canal, pitched at visitors. Venice is ten minutes away.'
},

'VEN-prosecco-hills': {
  intro: [
    'Between Conegliano and Valdobbiadene the land rises into a series of very steep parallel ridges, and the vineyards on them are worked almost entirely by hand because no machine can operate on slopes of that angle. The term viticoltura eroica — heroic viticulture — is used without irony; some parcels require ropes.',
    'This is the historic heart of prosecco, made from the glera grape by the Charmat method, with the second fermentation in pressurised tanks rather than in bottle. The area was UNESCO-listed in 2019 for the hogback landscape and the way the plots, woods and villages interlock on it.',
    'The best of it is the Cartizze, a 107-hectare subzone above Valdobbiadene that is among the most expensive agricultural land in Italy. The difference between a cheap supermarket prosecco and a good Rive or Cartizze is considerable and the point of coming is to find that out.'
  ],
  see: [
    { n: 'The Strada del Prosecco', t: 'Conegliano to Valdobbiadene',
      d: 'The wine road, running about forty kilometres through the ridges. Narrow and twisting; allow a day with stops.' },
    { n: 'Cartizze', t: 'above Santo Stefano',
      d: 'The steepest and most prized slopes. The viewpoint at San Pietro di Barbozza looks across the whole amphitheatre of vines.' },
    { n: 'Tasting at the producers', t: 'book ahead',
      d: 'Most are family-run and visit by appointment. Ask for brut and extra brut as well as the usual extra dry, which is sweeter than its name suggests.' },
    { n: 'The Molinetto della Croda', t: 'Refrontolo',
      d: 'A 17th-century water mill built against a rock face with a waterfall beside it. Small and very pretty.' },
    { n: 'Follina abbey',
      d: 'A Cistercian abbey with a Romanesque-Gothic cloister of paired columns, each capital different, in a quiet village.' },
    { n: 'Conegliano',
      d: 'The eastern anchor, with Italy’s oldest school of oenology, founded 1876, and a frescoed main street.' },
    { n: 'The Prosecco Col Fondo',
      d: 'The old style: refermented in bottle, unfiltered, cloudy and dry. Increasingly made again by small producers and a genuine discovery.' }
  ],
  when: 'April to June and September to October. The harvest in September is busy. Winter is quiet and many cellars still open.',
  stay: 'Two nights, with a car and a designated driver. An hour from Venice.',
  move: 'Car. The roads are narrow and steep and public transport does not serve the vineyards.',
  eat: 'Spiedo (mixed meats on a spit, cooked for hours), casatella cheese, radicchio from Treviso in winter, and sopressa salami.'
},

'VEN-asolo': {
  intro: [
    'Asolo is a small walled town on a hill in the Veneto foothills, called the town of a hundred horizons by Giosuè Carducci because of the way the view changes as you move around it. Its scale is domestic and its history is disproportionate.',
    'Caterina Cornaro, queen of Cyprus, was given Asolo in 1489 in exchange for abdicating her kingdom, and held a literary court here. The word asolare, meaning to pass time in pleasant aimlessness, was coined from the town’s name by Pietro Bembo, who was part of that circle. Robert Browning named his last book Asolando after it.',
    'Eleonora Duse, the actress, retired here and is buried in the cemetery at Sant’Anna. Freya Stark, the traveller and writer, lived here for decades and is buried in the same place. It is a town that people chose to end up in.'
  ],
  see: [
    { n: 'The Rocca', t: 'a steep climb above the town',
      d: 'A 12th-century fortress on the summit with a view across the plain to Venice on a clear day and north to the Dolomites.' },
    { n: 'Piazza Garibaldi and the loggia',
      d: 'The small arcaded centre, with the Caterina Cornaro fountain and the frescoed facade of the Loggia del Capitano, now the civic museum.' },
    { n: 'Villa Freya and the Roman theatre',
      d: 'Freya Stark’s house, with a small Roman theatre excavated in its garden.' },
    { n: 'Sant’Anna cemetery',
      d: 'Where Duse and Stark are buried, on a terrace with a long view. Quiet and oddly moving.' },
    { n: 'Villa Barbaro at Maser', t: '7 km',
      d: 'Palladio’s villa frescoed throughout by Veronese, with a nymphaeum by Vittoria. The best combination of architect and painter in the Veneto and a UNESCO site.' },
    { n: 'Possagno', t: '10 km',
      d: 'Canova’s birthplace, with a temple he designed on the hill and a gypsotheca holding his original plaster models, lit by a skylight gallery by Carlo Scarpa.' }
  ],
  when: 'Spring and autumn. Asolo is quiet year-round and the surrounding hills are green from April.',
  stay: 'One night. A good base for Palladio’s villas, Bassano and the Prosecco hills.',
  move: 'Car. Public transport is thin and the town is on a hill.',
  eat: 'Veneto cooking: radicchio, sopressa, bigoli, and asparagus from Bassano in spring. Prosecco from the hills to the east.'
},

'VEN-chioggia': {
  intro: [
    'Chioggia is at the southern end of the Venetian lagoon, built on islands with canals and bridges, and it is routinely called Little Venice. The comparison is fair in form and misleading in feel: Chioggia is a working fishing port with the largest fleet on the Adriatic, and almost nothing about it is arranged for visitors.',
    'The plan is simple where Venice is labyrinthine — one long main street, the Corso del Popolo, with parallel canals either side and narrow calli running off at right angles. It was laid out that way deliberately after the War of Chioggia in 1380, when Genoa took the town and Venice took it back after a brutal siege.',
    'The fish market is the thing. It runs six mornings a week beside the Canal Vena and it is a serious wholesale and retail operation rather than a display.'
  ],
  see: [
    { n: 'The fish market', t: 'mornings, closed Monday',
      d: 'Beside the Canal Vena. Whatever the fleet landed that night, sold loudly. The best in the northern Adriatic.' },
    { n: 'Canal Vena and the bridges',
      d: 'The main canal, lined with moored boats and crossed by nine bridges. Ponte Vigo at the end is the photograph.' },
    { n: 'Corso del Popolo',
      d: 'The spine of the town, with the Granaio of 1322, the cathedral by Longhena and a long evening passeggiata.' },
    { n: 'Sottomarina', t: 'across the bridge',
      d: 'A long sandy beach on the seaward side, thoroughly Italian and much cheaper than the Lido.' },
    { n: 'The lagoon by boat',
      d: 'Trips out into the southern lagoon, which is quieter and more natural than the Venetian end, with fish farms and bird life.' },
    { n: 'Venice by ferry', t: 'seasonal',
      d: 'A boat runs up the lagoon to Venice in summer, which is a far better approach than the train.' }
  ],
  when: 'Spring to autumn. The beach at Sottomarina is busy in August; the town itself rarely is.',
  stay: 'A night, or a day trip from Venice. A cheap and much more authentic alternative base.',
  move: 'Bus and ferry from Venice, or train to Rovigo and a bus. The town is walkable end to end.',
  eat: 'Fish, straightforwardly: moleche, canoce (mantis shrimp), sardines, and the Chioggia radicchio, which is the round red one.'
},

/* ===================== TRENTINO-ALTO ADIGE (rest) ===================== */
'TAA-lake-braies': {
  intro: [
    'Lago di Braies — Pragser Wildsee in German — lies at 1,496 metres at the head of a side valley in the Fanes-Sennes-Braies natural park, with the Croda del Becco rising almost vertically out of its southern end. The water is an intense green-blue from glacial rock flour and the wooden boathouse on the northern shore has been photographed into global fame.',
    'That fame is the problem. Visitor numbers grew to the point where the valley road was gridlocked, and since 2020 access has been controlled: in high season, between roughly 9.30am and 4pm, the road is closed to cars without a reservation and you arrive by bus or on foot.',
    'The practical answer is simple. Go before nine or after four and the restriction does not apply, the light is better, and the lake is quiet. The circuit of the shore takes about ninety minutes and is easy.'
  ],
  see: [
    { n: 'The shore circuit', t: '3.5 km, 90 minutes',
      d: 'Flat and easy on the western side, rockier and rooted on the eastern. The far end, where the Croda del Becco rises straight out of the water, is the best part and most people turn back before it.' },
    { n: 'The boathouse',
      d: 'The wooden rowing boats and the jetty, which is the image everyone comes for. Boats can be hired in summer.' },
    { n: 'Sunrise',
      d: 'The reason to be there at six. The first light hits the Croda del Becco and the lake is usually dead calm.' },
    { n: 'Croda del Becco', t: 'a hard day walk',
      d: 'A long climb to 2,810 metres above the lake, with the whole Fanes plateau visible from the top.' },
    { n: 'The Alta Via 1',
      d: 'The classic Dolomite long-distance route begins at this lake and runs south for 120 kilometres to Belluno.' },
    { n: 'Valle di Braies and Prato Piazza',
      d: 'A high meadow plateau nearby at 2,000 metres with huts and easy walking, far less visited than the lake.' }
  ],
  when: 'Late June to early October for the full circuit. The lake freezes in winter and the road is still open for walkers. Avoid the middle of the day from July to September.',
  stay: 'A morning. Combine with Tre Cime or Prato Piazza for a full day.',
  move: 'Car outside restricted hours, otherwise bus from Villabassa or Monguelfo. Check the current access rules before travelling.',
  eat: 'The hotel at the lake and a couple of huts. South Tyrolean: canederli, barley soup, strudel.'
},

'TAA-alpe-di-siusi': {
  intro: [
    'The Alpe di Siusi — Seiser Alm — is the largest high-altitude alpine meadow in Europe: 57 square kilometres of rolling pasture between 1,700 and 2,300 metres, with the Sciliar massif and the Sassolungo rising directly out of it. It is grazed in summer, skied in winter, and dotted with timber barns.',
    'The scale is what makes it unusual. Most alpine meadows are small shelves; this is a plateau you can walk across for hours, with the Dolomite peaks standing around the edge like furniture. The gradients are gentle, which makes it one of the few places in the Dolomites where serious walking is also easy walking.',
    'Cars are banned from the plateau between 9am and 5pm unless you are staying in one of the hotels up there. Everyone else arrives by cable car from Ortisei or Siusi, which is quicker anyway.'
  ],
  see: [
    { n: 'Walking across the plateau', t: 'any distance you like',
      d: 'Marked routes from the cable car stations, most of them gentle. Compatsch to Saltria and up towards the Sassolungo is the classic, with huts every forty minutes.' },
    { n: 'Sunrise over the Sciliar',
      d: 'Staying on the plateau means being out at first light when the rock goes red. This is the main argument for one of the hotels up there.' },
    { n: 'Rifugio Bolzano and Monte Pez', t: 'a long day',
      d: 'Up onto the Sciliar itself, to a hut at 2,457 metres and the summit above it, with the whole plateau beneath.' },
    { n: 'Ortisei', t: 'the valley town',
      d: 'Ladin-speaking, with a long woodcarving tradition and workshops still working. The cable car to the Alpe leaves from the centre.' },
    { n: 'Winter skiing and sledging',
      d: 'Gentle pistes with long views, part of the Dolomiti Superski area, and some of the best cross-country trails in the Alps.' },
    { n: 'Val Gardena and Seceda', t: 'next door',
      d: 'The adjacent valley, with the tilted Seceda ridge and the Sella Ronda beyond.' }
  ],
  when: 'Late June to early October, and December to March. Late May and November are closed seasons. The meadow flowers peak in late June and early July.',
  stay: 'Three or four nights in the valley, or one or two on the plateau itself for the light.',
  move: 'Cable car from Ortisei or Siusi. The plateau has a bus and a few chairlifts; everything else is on foot.',
  eat: 'Hut food: canederli, speck, barley soup, Kaiserschmarrn. South Tyrol cooks Austrian and the huts do it very well.'
},

'TAA-val-gardena': {
  intro: [
    'Val Gardena is a side valley running east from the Isarco, with three villages — Ortisei, Santa Cristina and Selva — and a lift system that puts it at the centre of the Dolomites. It is one of the five Ladin valleys, where a Rhaeto-Romance language older than both Italian and German is still the first language of most residents.',
    'The valley has carved wood since the 17th century, when farming families took it up as winter work and built a trade that at its peak exported toys and religious figures across Europe. Several hundred carvers still work, and the standard, at the top end, is very high.',
    'In winter it is the hub of the Sellaronda, a 40-kilometre circuit on lifts and pistes around the Sella massif through four valleys and two languages. In summer the same lifts serve some of the best accessible high walking in the Alps.'
  ],
  see: [
    { n: 'Seceda', t: 'cable car from Ortisei',
      d: 'The tilted meadow ending in a blade of rock, at 2,500 metres. Twenty minutes from the lift gives you the view; a loop down to Col Raiser makes a half day.' },
    { n: 'The Sellaronda', t: 'winter on skis, summer by bike or car',
      d: 'Round the Sella massif through Gardena, Badia, Fassa and Arabba. In summer the passes close to motor traffic one day a week for cyclists.' },
    { n: 'Vallunga', t: 'Selva, flat and easy',
      d: 'A broad glacial valley closed to cars, walkable by anyone, with vertical walls either side. The best easy walk in the area and lovely on snowshoes in winter.' },
    { n: 'The woodcarving workshops', t: 'Ortisei',
      d: 'Several open to visitors, plus the Museum Gherdëina, which holds historic toys, carvings and local archaeology.' },
    { n: 'Sassolungo', t: 'Passo Sella',
      d: 'A standing cable car in two-person cabins up into the saddle between the towers — alarming and brief — or the long circuit walk round the base.' },
    { n: 'Ladin culture',
      d: 'Bilingual and trilingual signage, a distinct cuisine and local museums. The language is taught in schools and spoken in the shops.' }
  ],
  when: 'Late June to early October and December to early April. The shoulder seasons close almost everything.',
  stay: 'Four to seven nights. Selva is best for skiing and lift access, Ortisei for the town and the woodcarving, Santa Cristina for quiet.',
  move: 'Buses connect the three villages frequently; the Mobilcard covers regional transport. Lifts do the climbing.',
  eat: 'Ladin dishes: turtres (fried pastry with spinach or sauerkraut), cajincí, barley soup and speck. Alto Adige whites are the best in Italy.'
},

'TAA-seceda': {
  intro: [
    'Seceda is a ridge above Ortisei where a long, gently tilted grass slope ends abruptly in a row of near-vertical rock fins — the Odle, or Geisler, group. The asymmetry is the whole thing: a meadow you can stroll across on one side, a drop of several hundred metres on the other.',
    'It is reached by a cable car and then a gondola from Ortisei, which climbs to 2,500 metres in about twenty minutes and deposits you a short walk from the viewpoint. That accessibility is why the photograph is everywhere and why, in August, so are the people.',
    'Reinhold Messner grew up in the next valley under these peaks and has written about them at length; the Puez-Odle park they sit in is part of the Dolomites UNESCO site.'
  ],
  see: [
    { n: 'The ridge viewpoint', t: '20 minutes from the lift',
      d: 'A broad grass shoulder with the Odle fins rising beside it. Go at opening or in the last lift hour; between eleven and four it is busy.' },
    { n: 'The loop to Col Raiser', t: '3 hours, mostly downhill',
      d: 'Along the ridge, down past the Pieralongia rocks and the Firenze hut to the Col Raiser gondola. The best way to turn the viewpoint into a walk.' },
    { n: 'The Odle from the north', t: 'Val di Funes',
      d: 'The other side of the same peaks, seen across meadows with the church of Santa Maddalena in front of them. A completely different and equally famous view.' },
    { n: 'Rifugio Firenze',
      d: 'A hut below the ridge with a terrace facing the walls. Lunch here is the natural turning point of the loop.' },
    { n: 'Sunrise and sunset',
      d: 'The lifts do not run early or late, so the famous light needs either a hut stay or a long walk. Several people do it; most do not.' },
    { n: 'Paragliding',
      d: 'Tandem flights launch from the ridge in summer, which is a short and dramatic way down.' }
  ],
  when: 'Late June to early October. The lifts close in the shoulder seasons. Afternoon thunderstorms are common in July and August — go early.',
  stay: 'Half a day from Ortisei, or longer with the Col Raiser loop.',
  move: 'Cable car plus gondola from Ortisei. Walking up from the valley is a serious 1,200-metre climb.',
  eat: 'The huts on the ridge do proper South Tyrolean food with an improbable view.'
},

'TAA-bolzano': {
  intro: [
    'Bolzano is where Italy and Austria overlap. Two thirds of the city speaks Italian and most of the surrounding province speaks German; every sign is bilingual, often trilingual with Ladin, and the architecture shifts from Tyrolean arcades to Fascist-era rationalism within a few hundred metres.',
    'The province was Austrian until 1919, given to Italy at Saint-Germain, and subjected to an aggressive Italianisation campaign under Fascism — which is why there is a monumental Victory Monument of 1928 at one end of town, now contextualised by a permanent exhibition in its base rather than demolished.',
    'The main reason most people come is a 5,300-year-old man. Ötzi was found in a glacier on the Austrian border in 1991, died of an arrow wound, and is kept here in a refrigerated cell visible through a small window, with all his equipment — a copper axe, a bow, a birch-bark container, a grass cloak — displayed alongside.'
  ],
  see: [
    { n: 'Ötzi at the South Tyrol Museum of Archaeology',
      d: 'The body itself, plus his clothing and tools, which are in some ways more remarkable: the layered leather, the fire kit, the axe that changed the dating of the Copper Age. Book ahead in summer.' },
    { n: 'Piazza Walther and the arcades',
      d: 'The main square with the Gothic cathedral, and the Portici — arcaded medieval shopping streets that have been the commercial spine since the 12th century.' },
    { n: 'The fruit market', t: 'Piazza Erbe, daily',
      d: 'A permanent produce market down one street, with South Tyrolean apples, speck and cheese.' },
    { n: 'Messner Mountain Museum Firmian', t: 'Castel Firmiano',
      d: 'The hub of Messner’s six-museum project, in a castle outside town, about the relationship between people and mountains. Idiosyncratic and good.' },
    { n: 'The Renon cable car and narrow-gauge train',
      d: 'Up to a high plateau at 1,200 metres in twelve minutes, then an old tram across it, with earth pyramids and views to the Dolomites.' },
    { n: 'The Victory Monument and its exhibition',
      d: 'A Fascist triumphal arch with a permanent display in the crypt about the Italianisation of the province. An unusually honest piece of public reckoning.' },
    { n: 'Alto Adige wine',
      d: 'Vineyards start inside the city limits. Santa Maddalena and Lagrein are the local reds; the whites from the valley are Italy’s best.' }
  ],
  when: 'Spring and autumn. Bolzano is in a basin and gets hot in summer. The Christmas market in December is the largest in Italy and genuinely good.',
  stay: 'Two days, and the obvious gateway to the Dolomites.',
  move: 'Walk the centre. Trains from Verona and Innsbruck; cable cars to the surrounding plateaus leave from the city.',
  eat: 'Speck, canederli, schlutzkrapfen, goulash and strudel, eaten in a Stube. The Törggelen season in autumn means new wine, roast chestnuts and cured meat in farmhouse taverns.'
},

'TAA-lake-carezza': {
  intro: [
    'Lago di Carezza is small — a few hundred metres long — and sits at 1,534 metres in spruce forest below the Latemar range, which it reflects so precisely that the local name is the rainbow lake. The Ladin legend is that a sorcerer threw a rainbow into the water trying to catch a nymph.',
    'It takes fifteen minutes to walk around and there is nothing to do but look at it, which is the honest summary. The reflection works best in the morning when the water is still and before the light gets hard.',
    'The lake has no inflow or outflow streams above ground; it is fed by underground springs from the Latemar, so the level varies and the colour changes with it. In dry years it shrinks considerably.'
  ],
  see: [
    { n: 'The reflection', t: 'morning, from the viewing platform',
      d: 'A boardwalk and fenced platform on the near shore give the standard view. Swimming and going down to the water are both prohibited, which is why it still looks like this.' },
    { n: 'The circuit path', t: '15 minutes',
      d: 'Round the lake through spruce, with different angles on the Latemar.' },
    { n: 'The Latemar and Passo Costalunga',
      d: 'The pass road continues to Val di Fassa, with walking routes up into the Latemar massif from the top.' },
    { n: 'Nova Levante and the Catinaccio', t: 'nearby',
      d: 'Cable cars up towards the Rosengarten, where the enrosadira at sunset is as good as anywhere in the Dolomites.' },
    { n: 'The Labyrinth of the Latemar',
      d: 'A boulder field created by a huge rockfall in the 18th century, with marked paths through it.' }
  ],
  when: 'Late spring to autumn for the reflection; winter for the frozen lake and the snow on the spruce. Mornings in any season.',
  stay: 'Half an hour at the lake. A stop on the drive between Bolzano and Val di Fassa.',
  move: 'Car or bus from Bolzano, about forty minutes. There is a paid car park across the road with a tunnel under it.',
  eat: 'Nothing at the lake itself beyond a kiosk. Nova Levante is a few minutes away.'
},

'TAA-trento': {
  intro: [
    'Trento is a Renaissance city under the Alps, and its moment in history was long and consequential: the Council of Trent met here on and off between 1545 and 1563, formulating the Catholic response to the Reformation. Most of the sessions were held in Santa Maria Maggiore and the cathedral.',
    'Before that it was a prince-bishopric, ruled by bishops with temporal power, and the Castello del Buonconsiglio where they lived is the best surviving example in the region. Its Torre Aquila holds a fresco cycle of the twelve months painted around 1400 — a secular, detailed, intensely observed record of aristocratic and peasant life through the year.',
    'The city is Italian-speaking, unlike Bolzano to the north, and considerably quieter. It is also the base for the Brenta Dolomites and the Valle dei Laghi.'
  ],
  see: [
    { n: 'Castello del Buonconsiglio and the Cycle of the Months',
      d: 'The Torre Aquila frescoes: hunting, haymaking, snowball fights, courtship, month by month. One of the best secular painting cycles of the late Middle Ages and almost nobody is in the room.' },
    { n: 'Piazza Duomo',
      d: 'Frescoed house facades, a Neptune fountain and the cathedral, where several sessions of the Council were held. The crypt below holds an early Christian basilica.' },
    { n: 'MUSE', t: 'science museum by Renzo Piano',
      d: 'A building shaped as a section through the Alps, with the exhibits arranged by altitude from a glacier on the top floor down to a tropical greenhouse. Excellent for children and better than that sounds for adults.' },
    { n: 'The Doss Trento and the Alpini museum',
      d: 'A hill across the river with a mausoleum and a view over the city in its valley.' },
    { n: 'Brenta Dolomites', t: 'west of the city',
      d: 'A separate Dolomite massif, with via ferrata including the famous Bocchette routes, and brown bears reintroduced in the 1990s.' },
    { n: 'Trentodoc', t: 'sparkling wine',
      d: 'Metodo classico sparkling wine from the mountain vineyards — Ferrari is the largest house — which is a serious rival to Franciacorta and little known abroad.' }
  ],
  when: 'Spring and autumn. The Christmas market is good and much less crowded than Bolzano’s.',
  stay: 'One or two days, and a good base for the Brenta and the Valle dei Laghi.',
  move: 'Walk the centre. Trains on the Verona–Brenner line; a funicular and cable car to Sardagna above the city.',
  eat: 'Trentino cooking sits between Italian and Alpine: canederli, strangolapreti (bread and spinach dumplings), polenta, and smoked meats. Teroldego is the local red.'
},

'TAA-merano': {
  intro: [
    'Merano sits in a sheltered basin where three valleys meet, which gives it an unusually mild microclimate — palm trees, cypresses and Mediterranean planting at 325 metres in the Alps. The Habsburgs noticed, and from the 1830s it became one of the great spa towns of the empire. Empress Elisabeth came twice, Kafka and Ezra Pound stayed, and the promenades were built for exactly that clientele.',
    'The town is still built around taking the air. The Passeggiata d’Inverno and the Passeggiata d’Estate run along opposite banks of the Passirio, one catching the winter sun and the other the summer shade, and the Tappeiner path contours along the hillside above the town for four kilometres through subtropical planting.',
    'The modern thermal baths, designed by Matteo Thun, have fifteen indoor and twelve outdoor pools in a glass cube in a park, which is a very South Tyrolean combination of alpine and contemporary.'
  ],
  see: [
    { n: 'The Gardens of Trauttmansdorff Castle',
      d: 'Eighty gardens on a terraced hillside, arranged by world region, around the castle where Empress Elisabeth stayed. Repeatedly voted the finest garden in Italy and genuinely extraordinary.' },
    { n: 'Terme Merano',
      d: 'A glass cube of pools in a riverside park, with sauna world and outdoor pools. Open year-round and best in cold weather.' },
    { n: 'The promenades',
      d: 'Summer and winter walks along the Passirio, and the Tappeiner path above, which has the best view over the roofs and is lined with cacti and cedars.' },
    { n: 'Castel Tirolo', t: 'above the town',
      d: 'The castle that gave the whole region its name, with a Romanesque portal and a long walk up through vineyards.' },
    { n: 'The Merano wine festival', t: 'November',
      d: 'One of the most selective wine events in Italy, held in the Kurhaus.' },
    { n: 'The Waalwege',
      d: 'Paths following medieval irrigation channels along the valley sides, almost level, through apple orchards and vineyards. The Algunder and Marlinger Waalweg are the best known.' }
  ],
  when: 'Spring and autumn are ideal — the gardens peak in April and May, and the Törggelen season in October is excellent. Winter has a good Christmas market and the thermal baths.',
  stay: 'Two or three nights. Quieter and softer than Bolzano, half an hour away.',
  move: 'Train from Bolzano. The town is flat and walkable; buses and a cable car reach the surrounding villages.',
  eat: 'South Tyrolean with a spa-town refinement. Apples from the valley, speck, and the whites of the Val Venosta.'
},

/* ===================== LOMBARDY (rest) ===================== */
'LOM-varenna': {
  intro: [
    'Varenna is on the eastern shore of Lake Como at the point where the lake forks, which means it looks across at both Bellagio and Menaggio and is the natural hub of the ferry network. It is a fishing village of tall ochre and pink houses stacked above the water, with a lakeside walkway built on brackets over the lake itself.',
    'It is much quieter than Bellagio opposite and considerably cheaper, and it has the significant practical advantage of a railway station — the Milan–Tirano line stops here, so you can arrive from Milan in an hour without a car.',
    'Above the village the Castello di Vezio has a falconry display and the best high view of the lake fork. Two villa gardens on the shore, Monastero and Cipressi, run along the water and are open to visitors.'
  ],
  see: [
    { n: 'The passeggiata degli innamorati',
      d: 'A walkway on brackets over the water linking the ferry pier to the village centre, with the lake directly beneath. Five minutes and lovely.' },
    { n: 'Villa Monastero', t: 'gardens and house',
      d: 'A former convent turned villa, with a two-kilometre terraced garden along the lake planted with citrus, palms and cypress. Fermi taught a famous summer school in the house in 1954.' },
    { n: 'Villa Cipressi',
      d: 'Next door, now a hotel, with terraced gardens open to visitors.' },
    { n: 'Castello di Vezio', t: 'a 20-minute climb',
      d: 'A ruined castle above the village with falconry demonstrations and the view down onto the fork of the lake, which is the best in the area.' },
    { n: 'The ferries',
      d: 'Varenna, Bellagio and Menaggio form a triangle served constantly by passenger and car ferries. Riding them is the best way to see the lake.' },
    { n: 'Fiumelatte',
      d: 'The shortest river in Italy at 250 metres, which runs only from spring to autumn and emerges white and foaming from the hillside. Leonardo noted it and could not explain it.' }
  ],
  when: 'Late April to June and September. The gardens peak in May. July and August are busy but Varenna handles it better than Bellagio.',
  stay: 'Three nights, as the best-connected base on Como.',
  move: 'Train from Milano Centrale in about an hour, then everything by ferry or on foot. No car needed, which on Como is a real advantage.',
  eat: 'Lake fish — perch risotto, missoltini — and the Valtellina influence from up the lake: pizzoccheri, bresaola, Sforzato.'
},

'LOM-bergamo': {
  intro: [
    'Bergamo is two cities. Città Bassa is the modern lower town where people work; Città Alta is a walled hill town above it, reached by funicular, with Venetian defences that are a UNESCO site. The walls were built in the 16th century, are over five kilometres round, and were never attacked.',
    'The upper town is one of the best-preserved urban ensembles in northern Italy: Piazza Vecchia with its Palladio-admired symmetry, the Colleoni Chapel with a facade of inlaid coloured marble, and a Romanesque basilica whose interior was redone in extravagant baroque.',
    'Bergamo was hit harder than almost anywhere in the first wave of the 2020 pandemic, and the images of army lorries carrying coffins out of the city went round the world. The town has memorialised it quietly, with a grove planted on the hillside.'
  ],
  see: [
    { n: 'Piazza Vecchia',
      d: 'Le Corbusier called it the most beautiful square in Europe, which is a stretch but not a ridiculous one. The Palazzo della Ragione, the Contarini fountain and the Torre Civica, whose bell still rings a hundred times at ten each night.' },
    { n: 'The Colleoni Chapel',
      d: 'Bartolomeo Colleoni, a mercenary commander, demolished a sacristy to build his own mausoleum. The facade is pink and white marble inlay of extraordinary intricacy, and the ceiling inside is by Tiepolo.' },
    { n: 'Santa Maria Maggiore',
      d: 'Romanesque outside, overwhelming baroque inside, with intarsia choir stalls designed by Lorenzo Lotto. Donizetti, who was born in Bergamo, is buried here.' },
    { n: 'The Venetian walls', t: 'a 5 km circuit',
      d: 'Walk the full circuit for views in every direction — the Alps to the north, the Po plain to the south. Takes about two hours.' },
    { n: 'Accademia Carrara',
      d: 'An exceptional small picture gallery: Bellini, Mantegna, Raphael, Botticelli, Lotto and Moroni, who was from here and is the best portraitist most people have never heard of.' },
    { n: 'San Vigilio', t: 'second funicular',
      d: 'A further funicular from the upper town to a hilltop above it, with a ruined castle and the widest view.' }
  ],
  when: 'Spring and autumn. Bergamo is foggy in winter and humid in summer, though the upper town catches a breeze.',
  stay: 'One or two nights. The airport is a major low-cost hub, which makes it a common and very good first stop in Italy.',
  move: 'Funicular from the lower town to the upper. The upper town is small and walkable and largely closed to cars.',
  eat: 'Casoncelli (filled pasta with butter, sage and pancetta), polenta taragna with cheese, and the local Moscato di Scanzo, a rare sweet red.'
},

'LOM-sirmione': {
  intro: [
    'Sirmione occupies a peninsula four kilometres long and a few hundred metres wide, running north into Lake Garda from the southern shore. At its root is a 13th-century Scaliger castle with a fortified harbour, entered by drawbridge, and at its tip are the ruins of a very large Roman villa.',
    'The villa is called the Grotte di Catullo, after the poet who wrote about having a house at Sirmio, though there is no evidence it was his. It covers two hectares on the headland among olive trees, with vaulted substructures and a long view down the lake.',
    'Hot sulphurous water rises from a spring under the lake, discovered in the 19th century and piped ashore, which turned the town into a spa. There is a free hot spot in the shallows at Jamaica Beach where the water seeps up through the rock.'
  ],
  see: [
    { n: 'Rocca Scaligera',
      d: 'A castle with a rare fortified harbour, surrounded by water on all sides and entered over drawbridges. Climb the keep for the view along the peninsula.' },
    { n: 'Grotte di Catullo', t: 'the headland',
      d: 'The largest Roman domestic ruin in northern Italy, in an olive grove with the lake on three sides. The museum by the entrance holds the frescoes and mosaics found there.' },
    { n: 'Jamaica Beach', t: 'free',
      d: 'Flat limestone shelves at the tip of the peninsula with shallow turquoise water and warm patches where the thermal spring leaks. Popular and genuinely lovely.' },
    { n: 'The thermal baths', t: 'Aquaria',
      d: 'Spa pools fed by the sulphur spring, with outdoor pools over the lake.' },
    { n: 'The peninsula walk',
      d: 'From the castle to the Grotte is about twenty minutes through the old town and then olive groves. Cars are restricted beyond the castle.' },
    { n: 'Boat trips',
      d: 'Round the peninsula and across to Desenzano, Garda and Punta San Vigilio.' }
  ],
  when: 'May, June and September. Sirmione is extremely busy in July and August — it is small and on every Garda itinerary.',
  stay: 'Two nights. A convenient stop between Milan and Verona, both under an hour away.',
  move: 'Car to the car parks outside the old town, then on foot. Ferries from Desenzano and the other lake towns.',
  eat: 'Lake fish, Garda olive oil, and Lugana — a white from the southern shore that is much better than its holiday-wine reputation.'
},

'LOM-mantua': {
  intro: [
    'Mantua is surrounded on three sides by artificial lakes formed by damming the Mincio in the 12th century, which made it defensible and gives it a humid, slightly melancholy atmosphere. Aldous Huxley called it the most romantic city in the world, and Dickens found it dismal, which between them is about right.',
    'It was ruled by the Gonzaga from 1328 to 1708, and they were exceptional patrons. Mantegna was court painter for nearly fifty years; Giulio Romano, Raphael’s pupil, came as court architect and effectively redesigned the city; Monteverdi wrote Orfeo here in 1607, which is usually called the first great opera.',
    'The Ducal Palace is less a palace than a complex of about five hundred rooms and fifteen courtyards, one of the largest in Europe. The Camera degli Sposi inside it is Mantegna’s masterpiece.'
  ],
  see: [
    { n: 'The Camera degli Sposi', t: 'inside the Ducal Palace, timed entry',
      d: 'A small room frescoed by Mantegna between 1465 and 1474 with the Gonzaga family, their dwarf, their dogs and their horses, under a ceiling oculus of putti looking down at you — the first illusionistic ceiling of its kind.' },
    { n: 'Palazzo Te',
      d: 'Giulio Romano’s pleasure villa for Federico II, and the Hall of the Giants, where the whole room — walls, ceiling, floor — is painted as the collapse of a mountain onto the Titans. Deliberately disorienting and genuinely odd.' },
    { n: 'Sant’Andrea',
      d: 'Alberti’s church, a hugely influential application of a Roman triumphal arch to a facade, with a barrel-vaulted nave that set the pattern for Italian churches for two centuries.' },
    { n: 'Piazza delle Erbe and the Rotonda di San Lorenzo',
      d: 'A market square with an 11th-century circular church sunk below street level, rediscovered in the 20th century after being built over.' },
    { n: 'The lakes',
      d: 'Boat trips out onto the Mincio through lotus beds — introduced in the 1920s and now covering large areas — with herons and kingfishers.' },
    { n: 'Sabbioneta', t: '35 km',
      d: 'An ideal city built from nothing by Vespasiano Gonzaga in the 16th century, with a theatre by Scamozzi. UNESCO-listed jointly with Mantua and almost deserted.' }
  ],
  when: 'Spring and autumn. The Po plain is foggy in winter and humid in summer. The Festivaletteratura in September is one of Italy’s best literary festivals.',
  stay: 'Two days, including Sabbioneta.',
  move: 'Walk; the centre is compact and flat. Trains from Verona and Modena.',
  eat: 'Tortelli di zucca — pumpkin with amaretti and mostarda, sweet and savoury at once — plus stracotto d’asino, risotto alla pilota, and sbrisolona, a hard crumbly almond cake broken by hand.'
},

'LOM-franciacorta': {
  intro: [
    'Franciacorta is a zone of moraine hills between Brescia and Lake Iseo, and it makes Italy’s best metodo classico sparkling wine — second fermentation in the bottle, like Champagne, rather than in tank like prosecco. The first bottles were made in 1961, which makes the whole appellation younger than most of the people drinking it.',
    'It is also, by the standards of Italian wine regions, tiny and tightly regulated: around 3,000 hectares, mostly chardonnay with some pinot nero and pinot bianco, with minimum ageing far longer than the prosecco rules require. The Satèn style — blanc de blancs at lower pressure, softer on the palate — exists only here.',
    'The name may come from curtes francae, tax-exempt monastic lands. The landscape is gentle, green and wealthy, with walled estates and a great many cyclists.'
  ],
  see: [
    { n: 'Tasting at the cantine', t: 'book ahead',
      d: 'Berlucchi (where it started), Ca’ del Bosco and Bellavista are the big names; dozens of small producers are better value. Two or three visits in a day.' },
    { n: 'Monastero di San Pietro in Lamosa',
      d: 'A Cluniac monastery above the Torbiere peat bogs, with frescoes and a view over the reserve.' },
    { n: 'Torbiere del Sebino', t: 'nature reserve',
      d: 'Former peat workings turned into a wetland of lagoons and boardwalks, full of waterbirds and, in summer, water lilies.' },
    { n: 'Lake Iseo and Monte Isola',
      d: 'The least visited of the big northern lakes, with Monte Isola in the middle — the largest lake island in southern Europe, car-free, with a shore path and a sanctuary on top.' },
    { n: 'Cycling the zone',
      d: 'Flat to gently rolling, with marked routes between the estates. The usual way locals get round.' },
    { n: 'Brescia', t: '20 minutes',
      d: 'Underrated: a Roman forum and temple, a Lombard monastery complex that is a UNESCO site, and the Winged Victory bronze.' }
  ],
  when: 'April to June and September to October. The harvest is in August, earlier than still-wine regions.',
  stay: 'Two nights, with a driver. An hour from Milan.',
  move: 'Car or bicycle. Trains reach Iseo and Brescia but not the estates.',
  eat: 'Lake fish from Iseo, including sardine essiccate, plus casoncelli and manzo all’olio from Rovato. The wine is the point.'
},

'LOM-bormio': {
  intro: [
    'Bormio sits at 1,225 metres at the head of the Valtellina, surrounded by the Stelvio national park, and it has been a spa since the Romans — Pliny mentions the springs. Nine thermal sources emerge at between 36 and 43 degrees and have been in continuous use for two thousand years.',
    'Above the town, the Stelvio Pass road climbs to 2,758 metres in 48 hairpins on the eastern side, making it the highest paved pass in the Eastern Alps and one of the most famous cycling climbs in the world. It was built by the Austrians in the 1820s and the alignment is essentially unchanged.',
    'In winter Bormio is a serious ski resort with a World Cup downhill course, and it will host the alpine events of the 2026 Olympics alongside Cortina.'
  ],
  see: [
    { n: 'The Stelvio Pass', t: 'open roughly June to October',
      d: 'Forty-eight numbered hairpins up from Bormio, with the Swiss border and the Umbrail Pass at the top. Closed by snow for over half the year. Cyclists treat it as a pilgrimage.' },
    { n: 'Bagni Vecchi', t: 'the old baths',
      d: 'Thermal pools built into the hillside, including a Roman-era grotto and a bath cut into a natural cave, with an outdoor pool looking down the valley. The best thermal experience in Italy on a cold day.' },
    { n: 'Bagni Nuovi',
      d: 'A grand 19th-century spa hotel below, with terraced outdoor pools and more formality.' },
    { n: 'Stelvio National Park',
      d: 'Italy’s largest alpine park, with ibex, chamois, golden eagles and the Forni glacier. Marked routes from the valley.' },
    { n: 'Skiing', t: 'December to April',
      d: 'Bormio, Santa Caterina and the summer glacier skiing at Stelvio. The Stelvio downhill run is one of the hardest on the World Cup circuit.' },
    { n: 'The old town',
      d: 'A compact medieval centre with frescoed houses and the Kuerc, an open loggia where justice was administered.' }
  ],
  when: 'December to April for skiing, late June to September for the pass and the walking. The pass road is the limiting factor and it closes with the first serious snow.',
  stay: 'Three or four nights. Remote — about four hours from Milan — so it is worth a proper stay.',
  move: 'Car. Buses from Tirano, which is the terminus of the Bernina railway from Switzerland, itself a spectacular approach.',
  eat: 'Valtellina cooking: pizzoccheri, sciatt (buckwheat fritters with melted cheese), bresaola, and Sforzato di Valtellina, a dried-grape nebbiolo that is one of Italy’s great and least known reds.'
},

/* ===================== PIEDMONT ===================== */
'PIE-turin': {
  intro: [
    'Turin was the capital of the Duchy of Savoy, then of the Kingdom of Sardinia, then — for four years from 1861 — of newly unified Italy, before the capital moved to Florence and then Rome. That sequence left it with a royal city’s architecture and a slightly wounded sense of having been passed over.',
    'It is laid out on a Roman grid and rebuilt in the 17th and 18th centuries with eighteen kilometres of arcaded street, so you can cross the centre in the rain without getting wet. The baroque here is Piedmontese — Guarini and Juvarra — and it is more geometrically inventive and less theatrical than the Roman kind.',
    'In the 20th century it became the company town of Fiat, which drew hundreds of thousands of southern Italians north and changed the city permanently. The Lingotto factory, with its test track on the roof, is now a shopping centre and a concert hall, which tells you where the economy went.'
  ],
  see: [
    { n: 'The Egyptian Museum',
      d: 'The oldest in the world devoted to Egypt and second only to Cairo in importance. The Tomb of Kha, found intact in 1906 with everything still in it, is extraordinary. Allow three hours.' },
    { n: 'The Mole Antonelliana and the Cinema Museum',
      d: 'A 167-metre brick tower originally built as a synagogue, now holding a museum of cinema arranged up a spiral ramp around a central hall where you watch films lying on sloped loungers. A glass lift runs up the middle to a viewing platform.' },
    { n: 'The Royal Palace and the Chapel of the Shroud',
      d: 'Savoy state rooms, the Armoury, and Guarini’s chapel — a black marble dome of interlocking arches rising in a spiral, badly damaged by fire in 1997 and restored over twenty-one years.' },
    { n: 'Piazza San Carlo and the historic cafés',
      d: 'Caffè Torino, Baratti & Milano, Al Bicerin. Turin invented the aperitivo and takes its cafés seriously; most are little changed since the 19th century.' },
    { n: 'The Basilica of Superga', t: 'rack tramway up the hill',
      d: 'Juvarra’s domed basilica above the city, holding the Savoy tombs. The Grande Torino football team died in a plane crash against this hillside in 1949, and the memorial is at the back.' },
    { n: 'Venaria Reale', t: '10 km',
      d: 'An enormous Savoy hunting palace with a Juvarra gallery of white stucco and glass, restored after decades as a barracks.' },
    { n: 'The Lingotto rooftop track',
      d: 'Fiat tested cars on the roof of its factory; the banked oval is still there, now with a garden and the Pinacoteca Agnelli perched above it.' }
  ],
  when: 'Spring and autumn. Winter is foggy and cold but the cafés and museums are indoor pleasures. The Salone del Libro in May is Italy’s largest book fair.',
  stay: 'Three days. Underrated, and far less visited than cities with a fraction of its content.',
  move: 'Walk under the arcades; a small metro and good trams. Trains to Milan in under an hour.',
  eat: 'Bagna càuda, vitello tonnato, agnolotti del plin, and tajarin with butter and truffle. Bicerin is the local drink — coffee, chocolate and cream in layers. Gianduja chocolate was invented here when Napoleon’s blockade made cocoa scarce and hazelnuts were added to eke it out.'
},

'PIE-langhe': {
  intro: [
    'The Langhe are a series of steep parallel hills south of Alba, and they produce Barolo and Barbaresco — both from nebbiolo, both among the greatest wines in the world, and both made in very small quantities on slopes that are mapped and argued over in the way Burgundy’s are.',
    'Eleven communes may make Barolo and the differences between them are real: La Morra and Barolo itself tend to perfume and approachability, Serralunga and Monforte to structure and longevity. Barbaresco, a few kilometres north and slightly warmer, ripens earlier and is traditionally the more elegant of the two.',
    'In autumn the other crop arrives. The white truffle of Alba is found by trained dogs in the oak and poplar woods between the vineyards, sold at a fair that runs through October and November, and priced in the thousands of euros per kilogram.'
  ],
  see: [
    { n: 'Driving the ridge roads', t: 'La Morra to Serralunga',
      d: 'The classic route, with the vineyards in concentric bands below and the Alps on the horizon on a clear day. La Morra’s belvedere is the best single viewpoint.' },
    { n: 'Tasting Barolo', t: 'book ahead',
      d: 'Producers range from estates with waiting lists to families selling from the kitchen. Three in a day. Ask to compare two communes side by side; the difference is the education.' },
    { n: 'The Alba truffle fair', t: 'October to early December',
      d: 'A market hall of white truffles under glass, sold by weight after being sniffed and argued over. The smell in the hall is the memory.' },
    { n: 'The Cappella del Barolo', t: 'La Morra',
      d: 'A disused chapel in the vineyards painted in violent colour blocks by Sol LeWitt and David Tremlett in 1999. Startling against the landscape and free.' },
    { n: 'Barolo village and the WiMu',
      d: 'A wine museum in the castle at Barolo, designed by François Confino, which is far more playful than wine museums usually are.' },
    { n: 'Barbaresco and its tower',
      d: 'A medieval tower above the Tanaro with a lift to the top, and the Enoteca Regionale in the deconsecrated church pouring across the appellation.' },
    { n: 'Bra and Pollenzo', t: 'nearby',
      d: 'Bra is where the Slow Food movement started in 1986; Pollenzo houses its University of Gastronomic Sciences in a neo-Gothic Savoy estate.' }
  ],
  when: 'September to November for the harvest and the truffles — this is the peak and accommodation is tight. Spring is green and quiet. Winter is foggy, which is where nebbiolo gets its name.',
  stay: 'Three or four nights, with a car and a plan about who is driving.',
  move: 'Car. The villages are a few kilometres apart on winding ridge roads and public transport is minimal.',
  eat: 'Tajarin with butter and truffle, carne cruda (hand-cut raw veal), vitello tonnato, agnolotti del plin, brasato al Barolo, and hazelnut cake. The hazelnuts here are the best in the world.'
},

'PIE-lake-maggiore': {
  intro: [
    'Maggiore is the second largest Italian lake, 65 kilometres long, with its northern fifth in Switzerland. It is wider and more open than Como, with gentler shores, and its particular feature is three small islands off Stresa that the Borromeo family turned into something close to theatrical scenery.',
    'Isola Bella is the extreme case. In the 17th century the Borromeo took a bare rock and built a palace and a ten-terrace garden on it in the shape of a ship, importing the soil. White peacocks walk about on the top terrace. It is absurd, and it is one of the great baroque gardens of Europe.',
    'The lake has a mild microclimate that supports camellias, azaleas and rhododendrons on a scale not possible elsewhere at this latitude, which is why the Victorians and the Milanese both built gardens here.'
  ],
  see: [
    { n: 'Isola Bella',
      d: 'The Borromeo palace with a grotto suite lined in shell and pebble mosaic, and the terraced garden rising behind it. Busy; go early.' },
    { n: 'Isola Madre',
      d: 'The largest island and a botanical garden rather than a formal one, with an English-style planting, a vast Kashmir cypress and a family palace. Much quieter than Isola Bella.' },
    { n: 'Isola dei Pescatori',
      d: 'The only permanently inhabited island, a fishing village of about fifty people, with narrow lanes and restaurants on the water.' },
    { n: 'Villa Taranto', t: 'Verbania',
      d: 'A garden laid out from 1931 by a Scottish captain, with 20,000 plant species, terraced dahlias and a valley of rhododendrons. One of the finest botanical collections in Italy.' },
    { n: 'The Mottarone cable car', t: 'from Stresa',
      d: 'Up to 1,491 metres with a view over seven lakes and, on a clear day, Monte Rosa. Rebuilt and reopened after the 2021 accident.' },
    { n: 'Santa Caterina del Sasso', t: 'eastern shore',
      d: 'A monastery built onto a cliff face directly above the water, reached by 268 steps down or by lift, or best of all by boat.' },
    { n: 'The Borromean boat circuit',
      d: 'Public ferries and private launches from Stresa serve all three islands; a day ticket lets you hop between them.' }
  ],
  when: 'Late March to June for the camellias, azaleas and rhododendrons, which are the point. September and October are quiet and clear. Many gardens close from November to March.',
  stay: 'Three nights at Stresa or Verbania. An hour from Milan Malpensa, which makes it a common first or last stop.',
  move: 'Ferries between the shores and islands. Trains along the western shore from Milan. A car is useful for the gardens but not essential.',
  eat: 'Lake fish, risotto, and Piedmontese cooking from the hills behind. The Ossola valleys to the north do mountain food and good cheese.'
},

'PIE-lake-orta': {
  intro: [
    'Orta is small — about thirteen kilometres long and less than three wide — and it is the one northern lake that the coach circuit has largely missed. It lies just west of Maggiore, separated by the Mottarone ridge, and it is quiet in a way the big lakes stopped being a century ago.',
    'Orta San Giulio, the main village, is a cobbled peninsula of pastel houses with a single main square open to the water on one side, facing a wooded island two hundred metres offshore. There are no cars in the village; you park above and walk down.',
    'The island, San Giulio, has a Romanesque basilica and a Benedictine convent of enclosed nuns. A single paved lane circles it, and the nuns have put up signs along it with instructions for walking in silence — in one direction it is the Way of Silence, in the other the Way of Meditation.'
  ],
  see: [
    { n: 'Isola San Giulio', t: 'boats every few minutes',
      d: 'The basilica has a black serpentine pulpit carved with griffins and a crocodile. The lane round the island takes fifteen minutes and the silence signs are taken seriously by most visitors.' },
    { n: 'Piazza Motta',
      d: 'The village square, open on one side to the lake with the island framed in it. The 16th-century Palazzo della Comunità stands on stubby columns in the middle.' },
    { n: 'Sacro Monte di Orta', t: 'above the village',
      d: 'Twenty chapels on a wooded hill, each containing life-size painted terracotta figures staging scenes from the life of St Francis. A UNESCO site, free, and often empty.' },
    { n: 'The lakeside walk',
      d: 'Paths run along the shore in both directions from the village, with the island always in view.' },
    { n: 'Pella and the western shore',
      d: 'Across the water, quieter still, with a boat service over and the Madonna del Sasso chapel on a granite outcrop above.' },
    { n: 'Nietzsche’s walk',
      d: 'Nietzsche climbed the Sacro Monte with Lou Salomé in 1882 and alluded to it afterwards in ways that have kept biographers busy.' }
  ],
  when: 'April to June and September. The village is small and fills on summer weekends with Milanese day trippers; midweek it is very quiet.',
  stay: 'Two nights. One of the most restful places in northern Italy.',
  move: 'Train to Orta-Miasino, then a walk down. Cars park above the village. Boats to the island run constantly.',
  eat: 'Lake fish, tapulone (minced donkey, the local dish of Borgomanero nearby), and Piedmontese cheeses. Ghemme and Gattinara, nebbiolo from the hills east of the lake, are worth seeking out.'
},

'PIE-sacra-di-san-michele': {
  intro: [
    'The Sacra di San Michele stands on the summit of Monte Pirchiriano at 962 metres, on a rock spur in the Susa valley west of Turin, and the building does not sit on the summit so much as continue it — the foundations rise forty metres out of the rock before the church even begins.',
    'It was founded around 983–987 and sits on a line of Michaelline sanctuaries that runs from Mont Saint-Michel in Normandy to Monte Sant’Angelo in Puglia and on to Jerusalem. Whether that alignment is deliberate or coincidental is argued about; the monasteries themselves certainly believed in the connection.',
    'Umberto Eco used it as the model for the abbey in The Name of the Rose, which has given it a secondary fame. It is the symbolic monument of Piedmont and it is visible from a great deal of the region.'
  ],
  see: [
    { n: 'The Staircase of the Dead', t: 'inside the entrance',
      d: 'A steep stone stair climbing through the substructure past niches that once held the bodies of monks, with a carved zodiac doorway at the top. Dark, cold and the most memorable part of the visit.' },
    { n: 'The church',
      d: 'Built directly onto the rock, with the summit itself protruding into the floor of the nave. Romanesque and Gothic layered together, with Savoy tombs in a side chapel.' },
    { n: 'The terrace',
      d: 'A view down the whole Susa valley to Turin, and west towards the French border. On a clear day the Alps are laid out end to end.' },
    { n: 'The ruined monastery',
      d: 'The New Monastery’s shell stands beside the church, abandoned and roofless, which adds a good deal to the atmosphere.' },
    { n: 'The walk up from Sant’Ambrogio', t: '1 hour 30, steep',
      d: 'An old mule track of around 1,000 steps climbing through chestnut woods. Far better than driving, and how it was always approached.' },
    { n: 'Avigliana', t: 'nearby',
      d: 'A medieval town with two small lakes below the abbey, good for lunch and a swim in summer.' }
  ],
  when: 'Spring to autumn. The site is exposed and can be cold and windy; it closes some weekdays in winter. Check hours, which vary by season.',
  stay: 'Two to three hours, plus the walk if you do it. An easy half-day from Turin.',
  move: 'Car to the car park below, then a ten-minute walk. Or train to Sant’Ambrogio and climb the mule track.',
  eat: 'Nothing at the abbey. Sant’Ambrogio and Avigliana below have Piedmontese trattorias.'
},

'PIE-asti': {
  intro: [
    'Asti was one of the wealthiest towns in medieval Italy, a banking centre with more than a hundred and fifty tower-houses, of which a dozen or so survive. It gave its name to Asti Spumante and Moscato d’Asti, which are drunk at Christmas across the world and are made in the hills immediately around it.',
    'The Palio di Asti is a bareback horse race run in Piazza Alfieri, and the town is firm that it is older than Siena’s — the first documented running is 1275. It takes place on the first Sunday in September, preceded by a procession of about 1,200 people in costume.',
    'The town itself is handsome and almost entirely unvisited by foreigners, which makes it a good place to eat Piedmontese food at Piedmontese prices.'
  ],
  see: [
    { n: 'The Palio', t: 'first Sunday in September',
      d: 'Twenty-one districts, bareback, three laps of a triangular course in Piazza Alfieri. Less internationally famous than Siena’s and considerably easier to get into.' },
    { n: 'The towers',
      d: 'Torre Troyana is climbable, with the best view over the town and the Monferrato hills. The Torre Rossa is Roman at its base.' },
    { n: 'The cathedral',
      d: 'One of the largest Gothic churches in Piedmont, with every surface inside frescoed in the 18th century.' },
    { n: 'The Douja d’Or and Festival delle Sagre', t: 'September',
      d: 'A wine competition and a weekend where villages from across the province set up open-air kitchens in the squares and cook their own specialities. One of the best eating events in Italy.' },
    { n: 'Monferrato', t: 'the hills around',
      d: 'UNESCO-listed vineyard landscape alongside the Langhe, with Barbera, Grignolino and Moscato, and the infernot — small wine cellars cut into soft sandstone beneath the houses.' },
    { n: 'The Romanesque circuit',
      d: 'San Secondo in town, and out in the hills a scattering of plain 11th- and 12th-century parish churches that are among the best in Piedmont.' }
  ],
  when: 'September for the Palio and the food festivals; spring and autumn otherwise.',
  stay: 'One or two nights, or a base for the Monferrato.',
  move: 'Train from Turin in half an hour. A car for the hills.',
  eat: 'Agnolotti, bagna càuda in winter, finanziera, and the local salame cotto. Barbera d’Asti and Moscato with the hazelnut cake.'
},

/* ===================== LIGURIA (rest) ===================== */
'LIG-portofino': {
  intro: [
    'Portofino is a fishing village of about 350 residents in a small deep natural harbour on a wooded promontory, and it has been the most expensive address on the Italian coast since the 1950s. The harbour is a semicircle of narrow ochre and russet houses around water full of very large boats.',
    'The buildings are painted the way they are because of a genuine tradition — Ligurian trompe l’oeil, where shutters, cornices and window surrounds are painted onto flat plaster. Look closely at the facades on the harbour and a good proportion of the architectural detail is not there.',
    'The promontory behind it is a regional park with a marine reserve offshore, and it is the better half of a visit: footpaths through holm oak and Mediterranean scrub, and the abbey of San Fruttuoso in a cove reachable only on foot or by boat.'
  ],
  see: [
    { n: 'San Fruttuoso', t: 'boat, or a 2-hour walk',
      d: 'A 10th-century abbey in a tiny cove with no road, a pebble beach in front of it and the Doria family tombs inside. Offshore, eighteen metres down, is the Christ of the Abyss, a bronze statue visited by divers and visible from a boat on calm days.' },
    { n: 'The Portofino park paths',
      d: 'A network of marked trails over the headland — to San Fruttuoso, to Camogli, up to Semaforo Nuovo. They are the quiet counterweight to the harbour.' },
    { n: 'Castello Brown',
      d: 'A fort above the harbour bought by a British consul in 1867, with a garden of umbrella pines and the classic view down onto the boats.' },
    { n: 'The lighthouse walk', t: '20 minutes from the harbour',
      d: 'A paved path round the point past Castello Brown to the Faro, with a bar at the end. Best at sunset.' },
    { n: 'Santa Margherita Ligure', t: '5 km',
      d: 'A proper town with real shops and hotels at a fraction of Portofino prices, and the practical place to stay.' },
    { n: 'Paraggi',
      d: 'The only sand beach on the promontory, in a cove between Santa Margherita and Portofino, with a protected seagrass meadow offshore.' }
  ],
  when: 'May, June and September. July and August are very busy and parking is effectively impossible. Much is open year-round, unusually for a resort.',
  stay: 'Stay in Santa Margherita or Camogli and visit. Portofino itself has a handful of extremely expensive hotels.',
  move: 'Bus or boat from Santa Margherita. Driving in is restricted and the car park is small and expensive.',
  eat: 'Pesto, which is Ligurian, plus focaccia, anchovies and trofie. Prices on the harbour are what they are; walk up the hill or go to Santa Margherita.'
},

'LIG-genoa': {
  intro: [
    'Genoa was a maritime republic that at its height controlled trade routes from the Black Sea to Gibraltar, bankrolled the Spanish crown, and produced Columbus. It is built into a narrow strip between mountains and sea, which has made it dense, vertical and complicated — the old town is the largest medieval centre in Europe and its caruggi are alleys sometimes less than a metre wide.',
    'The Strada Nuova, now Via Garibaldi, is a 16th-century street of palaces built by the great banking families, who operated a system called the Rolli: a public register of private palaces obliged to host visiting dignitaries by lot. Forty-two of them are a UNESCO site, and three house an outstanding picture collection.',
    'It is not a pretty city in the way Portofino is, and it has had a hard century — bombed in the war, deindustrialised after it, and the Morandi bridge collapsed in 2018 killing 43 people. It is also the most interesting city on the Italian coast and the least visited for its size.'
  ],
  see: [
    { n: 'The Palazzi dei Rolli', t: 'Via Garibaldi',
      d: 'Palazzo Rosso, Palazzo Bianco and Palazzo Doria-Tursi on one ticket, holding Van Dyck, Rubens, Caravaggio and Guercino, and a Paganini violin. The street itself is the monument.' },
    { n: 'The caruggi',
      d: 'The medieval alleys between the port and the Strada Nuova. Dense, dark, occasionally edgy at night, and full of small food shops, botteghe storiche and sudden squares.' },
    { n: 'San Lorenzo cathedral',
      d: 'Striped black and white marble, with a British naval shell from 1941 that failed to explode still displayed inside the nave where it landed.' },
    { n: 'The Aquarium and the Porto Antico',
      d: 'Renzo Piano, who is Genoese, redesigned the old port for 1992. The aquarium is the largest in Italy and genuinely good.' },
    { n: 'Boccadasse',
      d: 'A fishing cove swallowed by the city, with coloured houses round a pebble beach, twenty minutes along the seafront from the centre. Where Genoese go for gelato.' },
    { n: 'Staglieno cemetery',
      d: 'A monumental 19th-century cemetery of extraordinary and sometimes unsettling realist sculpture. Nietzsche, Twain and Maupassant all wrote about it.' },
    { n: 'The funiculars and lifts',
      d: 'Genoa climbs steeply and the public transport system includes funiculars, rack railways and public lifts set into the hillside, all on a normal ticket.' }
  ],
  when: 'Spring and autumn. The Rolli Days, when dozens of private palaces open to the public, happen twice a year and are worth planning around.',
  stay: 'Two or three days. Also the natural base for the eastern Riviera and the Cinque Terre, an hour and a half away.',
  move: 'Walk the old town, which is impassable to cars anyway. Metro, funiculars and lifts for the hills.',
  eat: 'Pesto alla genovese, focaccia (eaten at breakfast, dipped in cappuccino, which locals insist on), farinata, pansoti with walnut sauce, and cima alla genovese. The focaccia here is the best in Italy and not a close contest.'
},

'LIG-portovenere': {
  intro: [
    'Portovenere closes the western end of the Gulf of La Spezia, which Byron and Shelley gave the name Gulf of Poets. It is a single line of very tall narrow houses along the waterfront, painted in the Ligurian manner, backed by a steep hill with a Genoese castle on it.',
    'At the end of the point stands San Pietro, a church of black and white banded stone on a rock platform above the open sea, built in 1198 over the site of a Roman temple to Venus — which is where the name comes from. It is the image of the place and it is a genuinely strange building, half fortress and half chapel.',
    'Below it is the Byron Grotto, a sea cave where the poet is said to have swum before crossing the gulf to visit Shelley at Lerici. Shelley drowned in that gulf in 1822.'
  ],
  see: [
    { n: 'San Pietro',
      d: 'On the rock at the tip, with a loggia open to the sea on three sides. Go in the late afternoon when the stripes catch the light.' },
    { n: 'The Doria castle',
      d: 'A steep climb through the village to Genoese fortifications with terraces over the gulf and the islands.' },
    { n: 'The Palazzata',
      d: 'The waterfront row of tall painted houses, built as a defensive wall with the buildings themselves forming the rampart.' },
    { n: 'Palmaria, Tino and Tinetto', t: 'boats from the quay',
      d: 'Three islands offshore, UNESCO-listed with the village. Palmaria has paths, swimming coves and a grotto; Tino is military and open one day a year.' },
    { n: 'The walk to Riomaggiore', t: '5 hours, hard',
      d: 'The high route along the ridge into the Cinque Terre, with the gulf behind and the coast ahead. Serious walking and almost deserted.' },
    { n: 'Swimming off the rocks',
      d: 'There is no beach but there are ladders and flat rocks below the church and along the Palmaria shore.' }
  ],
  when: 'May, June, September. Busy in summer with day boats from the Cinque Terre. Pleasantly quiet in spring.',
  stay: 'Two nights, or a day trip from La Spezia or the Cinque Terre.',
  move: 'Bus from La Spezia in about half an hour, or boat. The village is one street and a lot of steps.',
  eat: 'Mussels from the gulf, which are farmed here and excellent, plus anchovies, trofie al pesto and the local Sciacchetrà if you can find it.'
},

'LIG-camogli': {
  intro: [
    'Camogli is a line of extremely tall painted houses — six and seven storeys — along a pebble beach on the western side of the Portofino promontory. The height is because the land is narrow and the population was large: this was a serious maritime town, and in the 19th century its merchant fleet was one of the biggest in the Mediterranean.',
    'The name is usually explained as casa delle mogli, the house of the wives, from the long absences of the men at sea. It is probably folk etymology but it fits the place.',
    'It is far less visited than Portofino around the headland, has a proper working town behind the seafront, and is the starting point for the walk to San Fruttuoso, which is the best thing in the area.'
  ],
  see: [
    { n: 'The walk to San Fruttuoso', t: '2 hours each way, steep',
      d: 'Over the headland through holm oak forest, with a final descent to the abbey in its cove. Return by boat if the legs object. The route via Batterie is exposed with chains and is not for everyone.' },
    { n: 'The seafront',
      d: 'Tall painted houses, a pebble beach, and the Dragonara castle and Basilica di Santa Maria Assunta on a small promontory at one end.' },
    { n: 'The Sagra del Pesce', t: 'second Sunday in May',
      d: 'A giant frying pan four metres across is used to fry several tonnes of fish on the quay and distribute it free. As odd and as popular as it sounds.' },
    { n: 'Punta Chiappa', t: 'walk or boat',
      d: 'A flat rock promontory below San Rocco, good for swimming in deep clear water, with no facilities and no sand.' },
    { n: 'The marine reserve',
      d: 'Diving and snorkelling off the promontory in a protected area, with the Christ of the Abyss at San Fruttuoso.' },
    { n: 'The maritime museum',
      d: 'Small, about the town’s fleet and its sailors, and more interesting than it sounds given how much of the town’s history is at sea.' }
  ],
  when: 'May, June, September. Camogli stays open and lived-in through the winter, unlike most of the coast.',
  stay: 'Two or three nights. A far better base than Portofino and twenty minutes from it.',
  move: 'Train on the main line from Genoa, twenty-five minutes. Boats to San Fruttuoso and Portofino.',
  eat: 'Fish, focaccia, and the camogliese — a chocolate-covered rum sweet made here. Pesto, as everywhere in Liguria.'
},

'LIG-lerici': {
  intro: [
    'Lerici is on the eastern side of the Gulf of Poets, facing Portovenere across the water, with a Pisan-Genoese castle on a rock above a sheltered bay. It is a quieter and more domestic place than the western shore — a small resort with a sandy beach, used mostly by Italians.',
    'The literary association is heavy and genuinely tragic. Shelley rented the Casa Magni at San Terenzo along the shore in 1822, and in July of that year he sailed from Livorno and drowned in the gulf when his boat went down. His body washed up near Viareggio and was burned on the beach. The house still stands.',
    'Byron swam across the gulf from Portovenere to visit, which is about eight kilometres and is commemorated by an annual swim.'
  ],
  see: [
    { n: 'The castle',
      d: 'Thirteenth-century, on the rock above the harbour, now holding a palaeontology museum with dinosaur footprints found locally. The terraces give the whole gulf.' },
    { n: 'San Terenzo and Casa Magni',
      d: 'A twenty-minute walk along the shore to the village where the Shelleys lived, with the house on the waterfront and a small beach in front of it.' },
    { n: 'Tellaro', t: '4 km south',
      d: 'A tiny fishing village of pink and ochre houses on a rock, with a church right on the water. One of the prettiest villages in Liguria and almost unvisited.' },
    { n: 'The coastal path to Tellaro', t: '1 hour',
      d: 'An easy walk along the shore and up through olive terraces, with the gulf below the whole way.' },
    { n: 'Boats across the gulf',
      d: 'To Portovenere, Palmaria and on to the Cinque Terre, which is a far better approach than the train.' },
    { n: 'The Montemarcello park',
      d: 'The headland south of Lerici, with walking routes, Mediterranean scrub and a village at the top with views over both the gulf and the Magra valley.' }
  ],
  when: 'May, June, September. Busy with Italian families in August and quiet otherwise.',
  stay: 'Two nights. A calmer base than the Cinque Terre and half an hour from them.',
  move: 'Bus from La Spezia. Boats across the gulf. A car helps for Tellaro and the park.',
  eat: 'Mussels, anchovies, and the Tellaro octopus. Ligurian cooking generally: pesto, farinata, focaccia.'
},

/* ===================== AOSTA VALLEY ===================== */
'VDA-courmayeur': {
  intro: [
    'Courmayeur lies at 1,224 metres directly under the Italian side of Mont Blanc, which at 4,808 metres is the highest mountain in western Europe. The town is at the mouth of the Mont Blanc tunnel, so it is also the point where a great deal of freight crosses into France, but the centre itself is a compact and old-established resort.',
    'It has been a mountaineering base since the 18th century, and the Società delle Guide di Courmayeur, founded in 1850, is one of the oldest guide associations in the Alps. The town has a different feel from the French side at Chamonix — smaller, more sheltered, more concerned with eating well.',
    'The Skyway Monte Bianco, opened in 2015, is the headline attraction: rotating cable cars that climb from 1,300 to 3,466 metres at Punta Helbronner, where you step out onto a terrace among glaciers with Mont Blanc, the Grandes Jorasses and the Matterhorn all in view.'
  ],
  see: [
    { n: 'Skyway Monte Bianco', t: 'to 3,466m',
      d: 'Two stages in rotating cabins, with a crystal collection and a botanical garden at the middle station and a glass terrace at the top. Book ahead in season; it closes in bad weather and for maintenance in November.' },
    { n: 'Val Ferret and Val Veny',
      d: 'Two side valleys either side of the massif, with easy walking directly under the glaciers and huts at the head of each. Val Ferret is closed to cars in summer with a shuttle bus.' },
    { n: 'The Tour du Mont Blanc',
      d: 'The 170-kilometre circuit of the massif through Italy, Switzerland and France passes through Courmayeur, usually on day four or five. Individual stages make excellent day walks.' },
    { n: 'The Alpine Museum and the guides',
      d: 'Duca degli Abruzzi museum in the guides’ building, with equipment and photographs from the great expeditions.' },
    { n: 'Pré-Saint-Didier thermal baths', t: '5 km',
      d: 'Outdoor pools at the mouth of a gorge, with the mountains above and steam coming off the water in winter. One of the best spa settings in Italy.' },
    { n: 'Skiing', t: 'December to April',
      d: 'Checrouit and Val Veny, with excellent off-piste, plus the Vallée Blanche descent on the French side from Punta Helbronner with a guide.' }
  ],
  when: 'Late June to September for walking, December to April for skiing. Late spring and November are closed seasons. Weather on the massif changes fast in any month.',
  stay: 'Four or five nights. An easy drive or bus from Turin, Milan and Geneva.',
  move: 'Buses from Aosta and the airports. Lifts and the valley shuttle in summer. Car useful but not essential.',
  eat: 'Valdostan: fonduta, carbonade, polenta concia, and Fontina, which is made in the valley. Génépy as a digestif.'
},

'VDA-cervinia': {
  intro: [
    'Breuil-Cervinia sits at 2,050 metres in a high basin directly under the Italian side of the Matterhorn, which the Italians call the Cervino. The resort was essentially built from nothing in the 1930s and the architecture reflects that — it is functional rather than charming, which is the usual criticism of it.',
    'What it has is altitude and connection. The ski area runs from 1,524 to 3,883 metres at the Plateau Rosa, which gives it one of the longest seasons in the Alps and summer skiing on the glacier. The lifts cross the ridge into Zermatt in Switzerland, so a day can take in two countries and two currencies.',
    'The Matterhorn looks different from this side: broader and less of a perfect pyramid than the Swiss view, but closer and more immediate from the village.'
  ],
  see: [
    { n: 'Plateau Rosa and the Matterhorn Glacier Paradise', t: '3,883m',
      d: 'Lifts to the glacier and over into Switzerland, with a glacier palace of ice sculptures on the Zermatt side. Take a passport.' },
    { n: 'Skiing into Zermatt', t: 'a full day',
      d: 'Ski down the Swiss side for lunch and return by lift. Check the last lift time carefully; missing it means a long and expensive taxi round through the Simplon.' },
    { n: 'Summer skiing',
      d: 'On the glacier from roughly July to early September, which is where national teams train in summer.' },
    { n: 'Lago Blu', t: 'below the village',
      d: 'A small lake that reflects the Matterhorn almost perfectly on a still morning. Fifteen minutes from the road and the best photograph in the valley.' },
    { n: 'Valtournenche',
      d: 'The valley below, with a gorge walk, a via ferrata and the older settlements the resort was built above.' },
    { n: 'Walking under the north face', t: 'summer',
      d: 'Paths climb to the Rifugio Duca degli Abruzzi and towards the base of the Matterhorn itself.' }
  ],
  when: 'November to early May for skiing, which is a longer season than almost anywhere in the Alps. July and August for walking and glacier skiing. October and late spring are shut.',
  stay: 'Four to seven nights in winter. In summer two or three.',
  move: 'Bus from Châtillon on the Aosta line. Driving up the valley is straightforward; in the resort everything is walkable.',
  eat: 'Valdostan mountain food: fonduta with Fontina, polenta concia, seupa valpellinentse (a baked bread, cabbage and cheese soup), and mocetta.'
},

'VDA-gran-paradiso': {
  intro: [
    'Gran Paradiso was Italy’s first national park, established in 1922 on land that had been a royal hunting reserve of Victor Emmanuel II since 1856. The king protected the ibex in order to shoot them, and the population — which had fallen to a few dozen animals, the last in the Alps — survived because of it. There are now several thousand.',
    'The park covers 700 square kilometres across Valle d’Aosta and Piedmont, rising to 4,061 metres at the summit of Gran Paradiso itself, which is the only mountain over 4,000 metres entirely inside Italy. The old royal hunting paths, graded for mules, make it unusually easy to get high without technical climbing.',
    'The ibex are genuinely unbothered by people, a legacy of long protection, and in early summer they come down to the valleys. Chamois, marmots and golden eagles are all common.'
  ],
  see: [
    { n: 'Valnontey and the Rifugio Vittorio Sella', t: '3 hours up',
      d: 'The classic walk, on a royal mule track from Cogne, ending at a hut in a high basin where ibex graze around the building in the evening. The single best wildlife walk in the Alps.' },
    { n: 'Cogne and the Paradisia garden',
      d: 'The main valley base, with an alpine botanical garden showing the park’s flora.' },
    { n: 'Valsavarenche and the summit route',
      d: 'The normal ascent of Gran Paradiso starts here, a glacier route requiring crampons, rope and a guide, usually done from the Chabod or Vittorio Emanuele huts.' },
    { n: 'Val di Rhêmes',
      d: 'The quietest of the three Aostan valleys in the park, with easy walking and bearded vultures, reintroduced in the 1980s.' },
    { n: 'Lillaz waterfalls', t: 'near Cogne, easy',
      d: 'A short walk to a series of falls, suitable for anyone, and a gorge walk beyond.' },
    { n: 'Night skies',
      d: 'High, remote and with very little light pollution. Among the best stargazing in the Alps.' }
  ],
  when: 'Late June to late September for the high walking; snow lingers into July above 2,500 metres. Autumn is the rut, when the ibex are most visible. Winter means ski touring and snowshoes.',
  stay: 'Three or four nights in Cogne or Valsavarenche.',
  move: 'Bus from Aosta to Cogne. A car gives access to the other valleys. In the park, on foot.',
  eat: 'Valdostan: Fontina, seupa, polenta, and Cogne’s own crema di Cogne, a chocolate cream served with tegole biscuits.'
},

'VDA-aosta': {
  intro: [
    'Aosta was founded in 25 BC as Augusta Praetoria Salassorum, a colony for 3,000 praetorian veterans planted to control the two Alpine passes, and it was laid out as a textbook Roman grid inside a rectangular wall. Enough of that survives that the town is sometimes called the Rome of the Alps.',
    'The Arch of Augustus still stands at the eastern approach, the Porta Praetoria is a double gate with its courtyard intact, and the theatre’s four-storey facade rises in the middle of the modern town. The street plan you walk is the one the surveyors set out.',
    'The valley is bilingual — French and Italian are both official, and an Arpitan dialect survives in the villages — and it has a long tradition of autonomy. It is also lined with castles, built by the Challant family and others to control the road to the passes.'
  ],
  see: [
    { n: 'The Roman theatre',
      d: 'A 22-metre facade of arched windows standing among later buildings, with the cavea below. Open and free to walk into.' },
    { n: 'The Arch of Augustus and Porta Praetoria',
      d: 'The arch at the town entrance, and the double gate with its surviving central courtyard, where you can still see the original road level several metres below the modern one.' },
    { n: 'The cathedral and Sant’Orso',
      d: 'Both hold early medieval work: an 11th-century fresco cycle hidden in the roof space of the cathedral, and a Romanesque cloister at Sant’Orso with carved capitals.' },
    { n: 'The Cryptoporticus',
      d: 'A double underground gallery under the forum, cool and vaulted, built to level the ground and store goods.' },
    { n: 'Fénis castle', t: '12 km',
      d: 'The most complete of the valley’s castles, with a double curtain wall, wooden galleries and a frescoed courtyard staircase.' },
    { n: 'The Sunday market and the Fiera di Sant’Orso', t: '30–31 January',
      d: 'A thousand-year-old craft fair of wood carving, wrought iron and soapstone, held in the streets in deep winter and running all night.' }
  ],
  when: 'Spring to autumn for the town and the castles. The Fiera di Sant’Orso at the end of January is the one unmissable date.',
  stay: 'One or two nights, and a good base for the castles and the park.',
  move: 'Train from Turin, or bus. The centre is flat and compact. A car for the castles and side valleys.',
  eat: 'Fontina, Jambon de Bosses, lardo d’Arnad, seupa valpellinentse, and the valley’s own high-altitude wines — Blanc de Morgex is grown at up to 1,200 metres on ungrafted vines.'
},

'VDA-forte-di-bard': {
  intro: [
    'The Forte di Bard plugs the Aosta valley at its narrowest point, where a rock outcrop leaves a gap of only a few hundred metres between the cliff and the river. Something has stood here since at least the 5th century, and the current fortress was built by the Savoys between 1830 and 1838.',
    'The reason it was rebuilt is that the previous one worked too well. In May 1800 Napoleon brought 40,000 men over the Great St Bernard Pass intending to surprise the Austrians in Italy, and the 400-man garrison at Bard held the entire army for a fortnight. The French eventually got their artillery past at night by muffling the wheels with straw and covering the road with manure. Napoleon had the fort demolished afterwards.',
    'It now holds a museum of the Alps and has been used as a film location, most visibly as a Hydra base in Avengers: Age of Ultron, which brought it a wave of visitors who had no interest in Savoyard military architecture.'
  ],
  see: [
    { n: 'The panoramic lifts',
      d: 'Glass lifts climb the rock between the three levels of the fortress, which saves a stiff walk and gives the valley on the way up.' },
    { n: 'The Museo delle Alpi',
      d: 'An unusually well-designed museum about the Alps as a lived environment — geology, climate, migration, mountaineering — rather than a collection of objects.' },
    { n: 'The ramparts and the view',
      d: 'From the top the valley narrows visibly in both directions, which explains the whole site in one glance.' },
    { n: 'The borgo of Bard',
      d: 'A single medieval street below the fortress with carved doorways and a surviving Roman road surface, rutted by cart wheels.' },
    { n: 'The prisons and Napoleon exhibition',
      d: 'The cells and an account of the 1800 siege, which is a good story well told.' },
    { n: 'The valley castles', t: 'nearby',
      d: 'Issogne, Verrès and Fénis are all within half an hour and make a coherent day.' }
  ],
  when: 'Any time; the museum is indoor. Closed Mondays outside peak season.',
  stay: 'Two to three hours. A stop on the way up or down the valley.',
  move: 'Car, or train to Hône-Bard. The lifts handle the climb once you are there.',
  eat: 'The borgo has a few places. Valdostan food, as the rest of the region.'
},

/* ===================== EMILIA-ROMAGNA (rest) ===================== */
'EMR-ravenna': {
  intro: [
    'Ravenna was the capital of the Western Roman Empire from 402, then of Theodoric’s Ostrogothic kingdom, then of Byzantine Italy for two centuries. Each of those left buildings, and because the city declined afterwards and was never rich enough to rebuild, they survive. Eight are a UNESCO site.',
    'What is in them is mosaic — the finest early Christian and Byzantine mosaics in the world, better preserved than anything in Istanbul because Ravenna was never sacked in the same way and its churches were never converted. The gold, green and blue of San Vitale and Galla Placidia is not restored colour; it is the original glass.',
    'Dante died here in 1321, having been exiled from Florence, and is buried in a small neoclassical tomb beside San Francesco. Florence has asked for the bones back repeatedly and Ravenna has refused, and sends oil for the lamp on his tomb every year as a gesture.'
  ],
  see: [
    { n: 'Basilica di San Vitale',
      d: 'An octagonal church of 547 with the famous apse panels of Justinian and Theodora facing each other across the sanctuary, each with their court, in gold and imperial purple. The best single room of mosaic anywhere.' },
    { n: 'Mausoleum of Galla Placidia',
      d: 'Small, dark, and lined with deep blue mosaic — a vault of gold stars, doves at a fountain, and the Good Shepherd. Timed entry in high season because the room holds so few people.' },
    { n: 'Sant’Apollinare Nuovo',
      d: 'Two processions of martyrs and virgins running the length of the nave above the arcade, with Theodoric’s palace shown at one end — and the hands of his erased Arian courtiers still visible on the columns where the Catholic restorers missed them.' },
    { n: 'Sant’Apollinare in Classe', t: '5 km out',
      d: 'A vast basilica in open fields, with a green apse mosaic of a transfiguration rendered as a sheep-filled paradise. Quieter than the city churches and arguably more moving.' },
    { n: 'The Neonian Baptistery',
      d: 'A 5th-century baptistery with the Baptism of Christ in the dome and the apostles circling below.' },
    { n: 'Dante’s tomb',
      d: 'Free, small, and with a silence zone around it. The adjacent museum covers the exile and the manuscript history.' },
    { n: 'Mosaic workshops',
      d: 'Ravenna still trains mosaicists, and several studios run short courses where you cut and set tesserae yourself.' }
  ],
  when: 'Spring and autumn. A combined ticket covers five of the main monuments. Galla Placidia requires a timed supplement in high season.',
  stay: 'Two days. An hour from Bologna by train.',
  move: 'Walk; the monuments are all within the centre except Classe, which has a bus and a train stop.',
  eat: 'Piadina, the Romagnol flatbread, split and filled with squacquerone cheese and rocket. Also cappelletti in brodo and Sangiovese di Romagna.'
},

'EMR-parma': {
  intro: [
    'Parma was the capital of a duchy ruled by the Farnese and then the Bourbons, and from 1816 by Marie Louise, Napoleon’s second wife, who is still spoken of locally with affection. That history gave a town of 200,000 an opera house, a ducal park and an exceptional art collection.',
    'Correggio worked here in the 1520s and painted two domes that changed what ceilings could do: the Assumption in the cathedral, a vertiginous spiral of figures disappearing upwards, and San Giovanni Evangelista. Dismissed at the time by one canon as a stew of frogs’ legs, it became the model for every baroque ceiling that followed.',
    'And then there is the food, which is the main reason most Italians come. Parmigiano Reggiano and Prosciutto di Parma are both made in the province under strict rules, and both are visitable — the cheese dairies start work around dawn.'
  ],
  see: [
    { n: 'The cathedral dome',
      d: 'Correggio’s Assumption of 1526–30, best seen with the coin-operated lights on. Bring a pair of binoculars if you have them; the detail is forty metres up.' },
    { n: 'The Baptistery',
      d: 'An octagon of pink Verona marble by Benedetto Antelami, with his relief cycle of the months and seasons around the interior. One of the great transitional Romanesque-Gothic buildings.' },
    { n: 'Teatro Farnese',
      d: 'An enormous wooden theatre of 1618 inside the Palazzo della Pilotta, destroyed by bombing in 1944 and rebuilt from the fragments. Vast, empty and strange.' },
    { n: 'Galleria Nazionale',
      d: 'In the same complex: Correggio, Parmigianino, Leonardo’s La Scapigliata, and Canova’s statue of Marie Louise as Concord.' },
    { n: 'A Parmigiano dairy', t: 'book ahead, early morning',
      d: 'The whole process from milk to moulded wheel happens before about nine. Several caseifici take visitors and the tasting across different ages is the useful part.' },
    { n: 'A prosciutto cellar', t: 'Langhirano',
      d: 'The hills south of the city cure the ham in long buildings with shuttered windows opened to the valley wind. Visits by appointment.' },
    { n: 'Teatro Regio',
      d: 'One of the most demanding opera houses in Italy — the Parma loggione has booed famous tenors off the stage. Verdi was born twenty miles away and the October festival is devoted to him.' }
  ],
  when: 'Any time. The Verdi Festival is in October. Food producers generally need booking a few days ahead.',
  stay: 'Two days, including a dairy and a ham cellar.',
  move: 'Walk the centre. A car or a tour for the food producers, which are in the surrounding countryside.',
  eat: 'Parmigiano, prosciutto, culatello from the misty Po lowlands, anolini in brodo, and torta fritta — puffed fried dough eaten with the cured meats. Lambrusco and Malvasia, both often fizzy.'
},

'EMR-modena': {
  intro: [
    'Modena is a wealthy provincial city that has produced an improbable concentration of exports: Ferrari, Maserati, Lamborghini and Pagani are all made within a few kilometres; Pavarotti was born here; and the balsamic vinegar made in the attics of the surrounding villas is a genuinely different substance from what is sold under the name elsewhere.',
    'The historic centre is a UNESCO site for the cathedral, its campanile and Piazza Grande together. The cathedral was begun in 1099 by an architect named Lanfranco and carved by Wiligelmo, whose Genesis reliefs across the facade are the first monumental figure sculpture in Italy since antiquity and the beginning of Romanesque carving.',
    'Real balsamic — Aceto Balsamico Tradizionale di Modena DOP — is cooked grape must aged for a minimum of twelve years in a diminishing series of barrels of different woods, transferred each year. It is sold in 100ml bottles and costs accordingly. The industrial product with the same name on it is not the same thing.'
  ],
  see: [
    { n: 'The cathedral and Wiligelmo’s reliefs',
      d: 'Four panels of Genesis across the facade, carved around 1100, with a weight and physicality nothing else at that date has. The Ghirlandina campanile beside it is climbable.' },
    { n: 'An acetaia', t: 'book ahead',
      d: 'The vinegar is aged in attics, where the seasonal temperature swing drives the concentration. Several family producers show the barrel sets and let you taste across the ages. The difference between twelve and twenty-five years is startling.' },
    { n: 'Mercato Albinelli',
      d: 'A liberty-style covered market from 1931, still a working food market, and the best place to assemble lunch.' },
    { n: 'Museo Enzo Ferrari and the Maranello museum',
      d: 'Two sites: the house where Enzo Ferrari was born, with a yellow-roofed modern hall beside it, and the factory museum at Maranello twenty minutes away.' },
    { n: 'The Biblioteca Estense',
      d: 'The Este family library, holding the Borso d’Este Bible — among the most lavishly illuminated manuscripts in existence.' },
    { n: 'Pavarotti’s house', t: 'just outside town',
      d: 'Left as it was, which is an oddly intimate thing to walk through.' }
  ],
  when: 'Any time. Spring and autumn are most comfortable. Producers need booking.',
  stay: 'Two days. Half an hour from Bologna by train.',
  move: 'Walk the centre. A car or tour for Maranello and the acetaie.',
  eat: 'Tortellini in brodo, tigelle and gnocco fritto with cured meats, zampone, and balsamic on Parmigiano. Lambrusco di Sorbara, which is dry, fizzy and much better than its reputation abroad.'
},

'EMR-ferrara': {
  intro: [
    'Ferrara was ruled by the Este from 1264 to 1598, and they did something unusual with it. In 1492 Ercole I commissioned Biagio Rossetti to double the size of the city with a planned extension to the north — the Addizione Erculea — laid out on wide straight streets with open space and long vistas. It is routinely called the first modern town plan in Europe.',
    'The result is a city of two halves: a dense medieval south and an airy Renaissance north, with the moated Castello Estense sitting between them. It is flat, walled, and overwhelmingly cycled — Ferrara has one of the highest rates of bicycle use in Italy and the streets are quiet because of it.',
    'The Jewish community here was one of the most important in Italy, protected by the Este when expelled from Spain and elsewhere. The national museum of Italian Judaism and the Shoah is here, and Giorgio Bassani’s novel The Garden of the Finzi-Continis is set in the city.'
  ],
  see: [
    { n: 'Castello Estense',
      d: 'A moated brick castle with drawbridges in the middle of the city, with frescoed apartments above and the dungeons below where Niccolò III had his wife and son executed in 1425.' },
    { n: 'Palazzo Schifanoia',
      d: 'The Hall of the Months: a fresco cycle of about 1470 showing the Este court, the labours of the months and a set of astrological decans that is unlike anything else in Renaissance painting.' },
    { n: 'Palazzo dei Diamanti',
      d: 'Faced with 8,500 marble blocks cut as pyramids, so the light changes across it through the day. Holds the Pinacoteca Nazionale and major temporary exhibitions.' },
    { n: 'Cycling the walls', t: '9 km circuit',
      d: 'The Renaissance ramparts are intact almost all the way round and are now a green ring. Bicycle hire is cheap and universal.' },
    { n: 'MEIS', t: 'the Jewish museum',
      d: 'The national museum of Italian Judaism, covering two thousand years, in a converted prison.' },
    { n: 'Via delle Volte',
      d: 'A long medieval street spanned by covered arches that once linked merchants’ houses to their warehouses. One of the best-preserved medieval streets in Italy.' },
    { n: 'The Po delta', t: '40 km east',
      d: 'A park of lagoons and reed beds with flamingos and the Abbey of Pomposa on its edge.' }
  ],
  when: 'Spring and autumn. The Po plain is foggy in winter — which suits Ferrara, in fairness — and humid in summer.',
  stay: 'Two days. Half an hour from Bologna.',
  move: 'By bicycle, like everyone else. The city is entirely flat and hire is everywhere.',
  eat: 'Cappellacci di zucca (pumpkin-filled), salama da sugo, and pasticcio ferrarese, a sweet pastry case filled with macaroni in ragù — a genuine Renaissance survival.'
},

'EMR-rimini': {
  intro: [
    'Rimini has two completely separate identities. One is fifteen kilometres of ordered Adriatic beach with hundreds of numbered bathing establishments, which is where a large part of Italy and much of Germany has taken its summer holiday since the 1840s. The other is a Roman and Renaissance town with monuments most visitors never walk the ten minutes inland to see.',
    'The Roman city was Ariminum, the terminus of the Via Flaminia from Rome and the start of the Via Emilia. The Arch of Augustus of 27 BC is the oldest surviving Roman arch, and the Tiberius bridge of 21 AD still carries traffic — the same bridge, still in use, two thousand years later.',
    'Federico Fellini was born here in 1920 and the town runs through his films, most directly in Amarcord. A museum opened in 2021 across several buildings in the centre is devoted to him and is far better than a conventional biography museum.'
  ],
  see: [
    { n: 'The Tempio Malatestiano',
      d: 'Sigismondo Malatesta had Alberti wrap a Gothic church in a Roman triumphal arch in the 1450s, and filled the interior with pagan imagery and portraits of himself and his mistress. Pius II publicly consigned him to hell for it. Unfinished and extraordinary.' },
    { n: 'The Ponte di Tiberio',
      d: 'Five arches of Istrian stone from 21 AD, still open to pedestrians and, until recently, cars. The borgo San Giuliano at its far end is a quarter of painted houses and murals.' },
    { n: 'The Arch of Augustus',
      d: '27 BC, the oldest surviving Roman arch, standing at the end of the main street where the Via Flaminia arrived.' },
    { n: 'Fellini Museum',
      d: 'Spread across the Castel Sismondo and Palazzo Valloni, with the piazza between them treated as part of it. Immersive rather than archival.' },
    { n: 'The beach',
      d: 'Organised, enormous and efficient, with free stretches between the clubs. The waterfront has been substantially redesigned in recent years.' },
    { n: 'San Marino', t: '25 km',
      d: 'A separate country of 34,000 people on a mountain, with three towers along a ridge and a view to the sea. Odd, touristy, and genuinely a sovereign state since the 4th century.' },
    { n: 'Santarcangelo di Romagna', t: '10 km',
      d: 'A hill town with tufa caves under it, a printing workshop using 19th-century rust-dyed blocks, and far better eating than the coast.' }
  ],
  when: 'June and September for the beach; the town monuments are year-round and the city is open outside the season, unlike most Adriatic resorts.',
  stay: 'Three or four nights for a beach holiday, or a day for the monuments.',
  move: 'Train on the Adriatic line. The beach runs parallel to the centre about a kilometre away; bicycles are the local transport.',
  eat: 'Piadina from a kiosk, grilled fish, cappelletti, and Sangiovese. The hinterland does far better and cheaper food than the seafront.'
},

/* ===================== FRIULI-VENEZIA GIULIA ===================== */
'FVG-trieste': {
  intro: [
    'Trieste was the port of the Austro-Hungarian Empire for over five centuries, and it does not look Italian. The centre is Habsburg neoclassical, built in the 18th and 19th centuries when it was a free port and one of the richest cities in the empire, and the main square opens directly onto the Adriatic.',
    'It became Italian only in 1918, was occupied by Germany and then Yugoslavia, and was administered as a Free Territory until 1954. That contested history sits close to the surface: the Risiera di San Sabba on the edge of town was the only Nazi extermination camp with a crematorium on Italian soil, and the Foibe killings on the karst above are commemorated separately and contentiously.',
    'It has an unusual literary density. James Joyce lived here for a decade and wrote much of Dubliners and part of Ulysses in the city; Italo Svevo was Triestine; Rilke wrote the Duino Elegies at a castle along the coast. And it takes coffee more seriously than anywhere in Italy, with its own vocabulary that will confuse you if you order in standard Italian.'
  ],
  see: [
    { n: 'Piazza Unità d’Italia',
      d: 'The largest sea-facing square in Europe, open on one side to the Adriatic, surrounded by Habsburg public buildings. Best in the evening when it is lit and the wind drops.' },
    { n: 'Miramare Castle', t: '7 km along the coast',
      d: 'Built for Archduke Maximilian, who left it to become Emperor of Mexico and was executed by firing squad in 1867. The interiors are as he left them and the park runs down to the sea. There is a marine reserve offshore.' },
    { n: 'The coffee houses',
      d: 'Caffè San Marco, Caffè Tommaseo and others, Viennese in form. Order a nero for an espresso, a capo in b for a macchiato in a glass; the local terms are not the national ones.' },
    { n: 'Risiera di San Sabba',
      d: 'A rice mill used as a police detention camp with a crematorium, now a national monument. Sober, essential and not easy.' },
    { n: 'The Carso', t: 'the plateau above',
      d: 'Limestone karst running to the Slovenian border, with sinkholes, the Grotta Gigante — a cave chamber large enough to hold St Peter’s — and osmize, farmhouses that open for a few weeks a year to sell their own wine and ham.' },
    { n: 'Joyce and Svevo',
      d: 'A Joyce statue on the Ponterosso, a museum devoted to both writers, and a marked walking route through the addresses.' },
    { n: 'The Bora',
      d: 'A katabatic wind from the northeast that can exceed 150 km/h, with ropes once strung along some streets to hold on to. There is a small museum devoted to it.' }
  ],
  when: 'Spring and autumn. The Bora blows hardest in winter. The Barcolana regatta in October is the largest sailing race in the world by number of boats.',
  stay: 'Two or three days. Also the gateway to Slovenia and Croatia, both under an hour away.',
  move: 'Walk the centre, which is flat; a tram and buses for the hills. Trains from Venice take two hours.',
  eat: 'Central European rather than Italian: jota (a sauerkraut and bean soup), goulash, boiled pork at a buffet, strudel and sachertorte. The Carso makes Terrano and Vitovska, and Friuli’s whites are among Italy’s best.'
},

'FVG-aquileia': {
  intro: [
    'Aquileia was founded as a Roman colony in 181 BC and grew into one of the largest cities of the empire — Ausonius ranked it ninth in the world — with a population perhaps over 100,000. Attila destroyed it in 452, and the survivors who fled into the lagoon are traditionally credited with founding Grado and, eventually, Venice.',
    'What remains above ground is a village of around 3,000 people with a basilica in the middle of it. What is underneath is almost the entire Roman city, largely unexcavated, in fields and under farmland.',
    'The basilica floor is the reason to come. Laid around 313, immediately after Constantine legalised Christianity, it covers 760 square metres and is the largest early Christian mosaic floor in the Western world. It was buried under a later floor and only uncovered in the early 20th century, which is why it is in the condition it is.'
  ],
  see: [
    { n: 'The basilica floor',
      d: 'Walked over on raised glass panels. Fishing scenes, a struggle between a cockerel and a tortoise read as light against darkness, portraits of donors, and the story of Jonah across a whole section. Fourth century and astonishingly fresh.' },
    { n: 'The Cripta degli Affreschi',
      d: 'Beneath the altar, with a 12th-century fresco cycle, and the Cripta degli Scavi showing earlier mosaic levels below the main floor.' },
    { n: 'The campanile', t: 'climbable',
      d: 'Built in the 11th century partly from stone robbed from the Roman amphitheatre, with a view over the excavations and out to the lagoon.' },
    { n: 'The Roman river port',
      d: 'A long quayside with mooring stones along what was a navigable channel to the sea, now a grassy depression. Free and open.' },
    { n: 'The National Archaeological Museum',
      d: 'Glass, amber, gems and portrait sculpture from the city, recently redisplayed and much better than a town this size would suggest.' },
    { n: 'Grado', t: '11 km',
      d: 'The lagoon island the refugees fled to, with its own early Christian basilicas and mosaic floors, and a beach.' }
  ],
  when: 'Any time. Spring and autumn are most comfortable; the basilica is indoors and works in any weather.',
  stay: 'Half a day. Easily combined with Grado or Palmanova.',
  move: 'Car, or bus from Udine or Grado. Everything is within walking distance once there.',
  eat: 'Friulian and lagoon cooking: frico (fried cheese and potato), boreto alla graisana from Grado, and the white wines of Friuli.'
},

'FVG-cividale-del-friuli': {
  intro: [
    'Cividale was founded by Julius Caesar as Forum Iulii — the name that eventually became Friuli — and in 568 it became the capital of the first Lombard duchy in Italy. That makes it the senior Lombard site in the country, and it is part of the UNESCO listing covering the Lombard presence.',
    'The Tempietto Longobardo is the extraordinary thing: a small 8th-century chapel above the Natisone gorge containing six life-size female figures in stucco relief, standing in an arch, with the serene strangeness of early medieval work that owes something to Byzantium and something to nothing else at all. Very little survives from this period anywhere in Europe.',
    'Below it the river runs through a gorge spanned by the Ponte del Diavolo, which the devil is said to have built in exchange for the first soul to cross; the townspeople sent a dog.'
  ],
  see: [
    { n: 'The Tempietto Longobardo',
      d: 'Six stucco figures of saints and martyrs on the entrance wall, eighth century, with carved vine scrolls and a wooden choir. Small, dim and unlike anything else.' },
    { n: 'The Ponte del Diavolo',
      d: 'A high stone bridge over the turquoise Natisone, with a central pier on a natural rock in the river. The gorge below can be walked down into.' },
    { n: 'The Christian Museum and the Ratchis altar',
      d: 'Beside the cathedral: an 8th-century carved stone altar and the baptistery of Callistus, both Lombard and both remarkable.' },
    { n: 'The Ipogeo Celtico',
      d: 'A chamber cut into rock below street level with carved heads on the walls, of uncertain date and purpose — Celtic burial, Roman prison or Lombard tomb, depending on whom you ask.' },
    { n: 'The Natisone gorge',
      d: 'Steps lead down to the riverbed, where the water is a strong turquoise over pale rock. People swim in summer.' },
    { n: 'The Colli Orientali wines', t: 'the hills east',
      d: 'Friuli’s best vineyards are a few kilometres away, growing Friulano, Ribolla Gialla and the rare Picolit.' }
  ],
  when: 'Spring to autumn. The Mittelfest in July brings theatre and music from across central Europe.',
  stay: 'Half a day, or a night. Twenty minutes from Udine.',
  move: 'Train from Udine. The town is small and walkable.',
  eat: 'Friulian: frico, cjarsons (sweet-savoury filled pasta), prosciutto di San Daniele from nearby, and Montasio cheese. Gubana, a spiral yeast cake with nuts and raisins, is from this valley.'
},

'FVG-grado': {
  intro: [
    'Grado is a lagoon island at the northern tip of the Adriatic, joined to the mainland by a causeway through reed beds. It was founded as the port of Aquileia and became its refuge when Attila came, which is why a small island has two early Christian basilicas with mosaic floors.',
    'In the 19th century the Austrians developed it as a seaside resort — it was the imperial beach — and the south-facing sand, which gets sun all day, is still the main draw for Austrian and German visitors who have been coming for generations.',
    'The lagoon behind it is the more interesting half: 32 square kilometres of shallow water, channels and small islands, some with casoni, the traditional thatched reed huts of the fishermen, still standing and in some cases still used.'
  ],
  see: [
    { n: 'The basilicas', t: 'Sant’Eufemia and Santa Maria delle Grazie',
      d: 'Sixth-century, side by side, both with original mosaic floors and a baptistery between them. Far less visited than Aquileia’s and in some ways more atmospheric.' },
    { n: 'The old town',
      d: 'A small grid of calli between the basilicas and the harbour, Venetian in feel and almost entirely enclosed.' },
    { n: 'The lagoon by boat',
      d: 'Trips out to the casoni and the island of Barbana, which has a sanctuary and an annual boat procession.' },
    { n: 'The beach',
      d: 'South-facing, fine sand, shallow, and organised in the Austrian manner. Very good for small children.' },
    { n: 'The thermal spa',
      d: 'Seawater and sand therapies, which is what the Habsburgs came for.' },
    { n: 'Isola della Cona', t: 'nature reserve',
      d: 'At the mouth of the Isonzo, with hides, wild Camargue horses and one of the best birdwatching sites in Italy.' }
  ],
  when: 'June to September for the beach. Spring and autumn for the lagoon and the birds.',
  stay: 'Two or three nights, usually as a family beach stop. Combines well with Aquileia.',
  move: 'Car across the causeway, or bus from Monfalcone. The old town is walkable.',
  eat: 'Boreto alla graisana — fish stewed with vinegar, pepper and no tomato, served with white polenta — which is the island dish. Also lagoon shellfish and Friulian whites.'
},

'FVG-palmanova': {
  intro: [
    'Palmanova was founded by the Venetian Republic on 7 October 1593, the anniversary of Lepanto, as a fortress against the Ottomans and the Austrians. It was designed from nothing as a nine-pointed star: three concentric rings of streets, six radial avenues, and a hexagonal piazza at the exact centre.',
    'It is the most complete realisation of the Renaissance ideal city actually built. The geometry was intended to be both perfectly defensible — every face of every bastion covered by fire from two others — and a physical expression of rational order. Napoleon added a third ring of defences, and the Austrians a fourth.',
    'The flaw was that nobody wanted to live in it. Venice had to pardon convicts and offer them free housing to populate the place. It is now a quiet town of about 5,000 and a UNESCO site, and from the ground it is hard to perceive the shape at all — which is itself the point of visiting.'
  ],
  see: [
    { n: 'Piazza Grande',
      d: 'A hexagonal square at the dead centre, with the cathedral and statues of the Venetian provveditori. Six streets radiate from it; stand in the middle and look down each one.' },
    { n: 'The ramparts walk',
      d: 'A circuit of the bastions, now grassed over and wooded, about seven kilometres if you follow the outer ring. The geometry becomes legible as you walk it.' },
    { n: 'The Porta Cividale and the gates',
      d: 'Three monumental Venetian gates, each on an axis to the centre, with the tunnels and guardrooms behind them.' },
    { n: 'The galleries and counterscarps',
      d: 'Underground passages inside the bastions, visitable on guided tours, built so defenders could move unseen between firing positions.' },
    { n: 'The military museum',
      d: 'In the Porta Cividale, covering the fortress’s construction and its various occupiers.' },
    { n: 'Seeing it from the air',
      d: 'The shape only really works from above. Drone footage and the museum models do what the ground cannot.' }
  ],
  when: 'Any time. A historical re-enactment in September fills the town.',
  stay: 'Two hours. A stop between Udine and the coast, or combined with Aquileia.',
  move: 'Car, or train to Palmanova station a short walk from a gate.',
  eat: 'Friulian food in a handful of places on the central square. San Daniele ham and Montasio are from the province.'
},

/* ===================== SARDINIA ===================== */
'SAR-costa-smeralda': {
  intro: [
    'In 1961 a consortium led by the Aga Khan bought a stretch of empty granite coastline in northeast Sardinia from shepherds who had little use for it, and over the following decades built Porto Cervo, Porto Rotondo and a series of resorts to a strict architectural code — curved walls, no straight lines, no building visible above the macchia, colours taken from the rock.',
    'The result is a coast that is genuinely beautiful and almost entirely artificial as a settlement. There are no old villages here because there were none to begin with. In August the harbour at Porto Cervo holds some of the largest private yachts in the world and the prices in the bars are set accordingly.',
    'The redeeming thing is the geology. Weathered pink granite, wind-carved into rounded shapes, dropping into water of a clarity that makes the sea look lit from below. The beaches between the resorts are public, as all Italian beaches are, and several of the best are reached on foot.'
  ],
  see: [
    { n: 'The beaches', t: 'Capriccioli, Liscia Ruja, Romazzino',
      d: 'Pale sand between granite outcrops. Liscia Ruja is the longest, Capriccioli the prettiest, Principe the most exclusive. All are legally public; parking is the controlled part.' },
    { n: 'Porto Cervo',
      d: 'The planned centre, with a covered piazzetta, the Stella Maris church holding an El Greco, and a marina worth a walk for the spectacle alone.' },
    { n: 'La Maddalena archipelago', t: 'boats from Palau or Cannigione',
      d: 'Seven islands in a national park a short crossing north, with the best water in the Mediterranean. The standard day out from this coast.' },
    { n: 'Capo d’Orso', t: 'near Palau',
      d: 'A granite outcrop wind-eroded into the unmistakable shape of a bear, noted by Ptolemy in the 2nd century. A short walk up with a wide view.' },
    { n: 'Diving and sailing',
      d: 'Granite walls and clear water. The Costa Smeralda is a serious sailing centre and charter is available from several marinas.' },
    { n: 'The interior', t: 'half an hour inland',
      d: 'Arzachena has prehistoric tombs — the Tomba dei Giganti di Coddu Vecchiu and the Nuraghe La Prisgiona — which are 4,000 years older than the resort and visited by a fraction of the people.' }
  ],
  when: 'May, June, September and early October. July and August are the peak in every sense — prices roughly triple and the roads to the beaches queue. Much closes from November to April.',
  stay: 'A week. Inland or in Cannigione and Palau is far cheaper than the resorts themselves and ten minutes from the same beaches.',
  move: 'Car, essential. Olbia airport is half an hour away and ferries arrive there from the mainland.',
  eat: 'Sardinian: porceddu (suckling pig), culurgiones, bottarga, pane carasau, and seadas for pudding. Vermentino di Gallura is the local white and is excellent.'
},

'SAR-golfo-di-orosei': {
  intro: [
    'The Gulf of Orosei is forty kilometres of limestone cliff on the east coast of Sardinia, inside the Gennargentu national park, with no road along it. The beaches at the bottom — Cala Goloritzé, Cala Mariolu, Cala Luna, Cala Sisine — are reached by boat, or by walking in over the mountain, and there is nothing built on any of them.',
    'Cala Goloritzé was formed by a landslide in 1962 and has a 143-metre limestone pinnacle standing beside it; it is a national monument and access is capped. The walk in takes about an hour and a half down a steep path from the Golgo plateau.',
    'Behind the cliffs is the Supramonte, a karst massif of holm oak forest, gorges and sinkholes, including Su Gorropu — one of the deepest canyons in Europe, with walls up to 500 metres. This is the emptiest part of Sardinia and one of the emptiest parts of Italy.'
  ],
  see: [
    { n: 'Cala Goloritzé', t: 'walk in, 90 minutes each way',
      d: 'White pebbles, a natural arch and the pinnacle. Numbers are limited and there is a fee; boats may not land, only anchor offshore. The walk is steep and there is no shade or water.' },
    { n: 'Cala Mariolu and Cala Biriola', t: 'by boat',
      d: 'Pink-tinged pebbles and extraordinarily clear water. Boats run from Cala Gonone, Santa Maria Navarrese and Arbatax.' },
    { n: 'Cala Luna', t: 'boat or a 2-hour walk from Cala Gonone',
      d: 'A broad beach with caves along the back of it and an oleander-filled canyon behind. The most accessible of the gulf beaches.' },
    { n: 'Su Gorropu', t: 'guided for the deep section',
      d: 'A canyon with vertical walls up to 500 metres and boulders the size of houses in the bed. The lower section is walkable; the upper requires ropes and a guide.' },
    { n: 'Grotta del Bue Marino', t: 'from Cala Gonone',
      d: 'A sea cave named for the monk seal that lived here until the 1990s, with Neolithic engravings in one chamber.' },
    { n: 'The Selvaggio Blu', t: 'the hardest trek in Italy',
      d: 'A multi-day route along the clifftops with abseils, no marked path and no water sources. Serious mountaineering, with a guide.' },
    { n: 'Tiscali', t: 'a 3-hour walk',
      d: 'A nuragic village built inside a collapsed mountain doline, hidden until 1910. The setting is the thing.' }
  ],
  when: 'May, June, September. Boats do not run in rough weather or outside the season. July and August are busy and the capped beaches sell out.',
  stay: 'Four or five nights at Cala Gonone or Dorgali.',
  move: 'Car to the coast, boats along it. The inland roads are slow mountain roads.',
  eat: 'Inland Sardinian: porceddu, culurgiones, pane frattau, pecorino sardo, and the strong Cannonau reds of the Ogliastra.'
},

'SAR-alghero': {
  intro: [
    'Alghero was taken by the Catalans in 1353, who expelled the inhabitants and repopulated it from Barcelona and Valencia. Seven centuries later the old town still speaks a form of Catalan — Alguerès — alongside Italian, the street signs are bilingual, and the Generalitat of Catalonia maintains cultural links. Locals call it Barceloneta.',
    'The old town sits on a promontory inside intact sea walls, built by the Aragonese and the Genoese, with seven towers and a walkway along the top that is the town’s evening promenade. The lanes inside are narrow, paved in dark stone and full of coral shops — red coral has been fished here for centuries and is the local craft.',
    'North of the town the coast runs to Capo Caccia, a huge limestone headland with sheer cliffs and a sea cave at its base, and south to a long stretch of pine-backed sand.'
  ],
  see: [
    { n: 'The sea walls at sunset',
      d: 'The bastions face west, so the walkway along them is where the whole town goes in the evening. Bars along the top.' },
    { n: 'Neptune’s Grotto', t: 'boat, or 654 steps',
      d: 'A sea cave under Capo Caccia with a saltwater lake, reached by the Escala del Cabirol cut into the cliff face, or by boat from the port when the sea allows.' },
    { n: 'Capo Caccia',
      d: 'A 180-metre cliff with griffon vultures, a lighthouse and a view back along the coast. The walk out is exposed and windy.' },
    { n: 'The old town and the coral',
      d: 'Catalan Gothic doorways, the cathedral campanile, and workshops cutting coral by hand. The Museo del Corallo explains the fishery.' },
    { n: 'Nuraghe Palmavera', t: '10 km',
      d: 'A nuragic complex with a central tower and a village of fifty huts around it, including a meeting hut with a stone seat running round the wall.' },
    { n: 'Necropoli di Anghelu Ruju', t: 'nearby',
      d: 'Thirty-eight rock-cut tombs from the fourth millennium BC, some with carved bull horns. Pre-nuragic and genuinely ancient.' },
    { n: 'Bombarde and Lazzaretto beaches',
      d: 'Pine-backed sand a short drive north, with clear shallow water.' }
  ],
  when: 'May, June, September. The town functions year-round, unlike much of the Sardinian coast, and spring is lovely.',
  stay: 'Three or four nights, and the best base for the northwest.',
  move: 'The airport is ten minutes away. The old town is walkable; a car for Capo Caccia and the nuraghi.',
  eat: 'Catalan survivals: lobster alla catalana with tomato and onion, paella variants, and crema catalana. Also bottarga, sea urchins in spring, and Vermentino di Sardegna.'
},

'SAR-la-maddalena': {
  intro: [
    'The La Maddalena archipelago is a national park of seven main islands and about sixty islets in the strait between Sardinia and Corsica, all granite, all weathered into rounded shapes, with water that genuinely looks artificial in photographs.',
    'Only La Maddalena itself is substantially inhabited. Caprera next door, joined by a causeway, is where Garibaldi spent his last twenty-six years and died in 1882; his house is kept as he left it and is one of the few genuinely moving house museums in Italy.',
    'Budelli holds the Spiaggia Rosa, whose sand is pink from the crushed shells of a particular foraminifer. It has been closed to visitors since 1994 after decades of people taking sand away in bottles, and is now viewable only from a boat offshore.'
  ],
  see: [
    { n: 'Boat tour of the archipelago', t: 'a full day',
      d: 'The standard way to see it: Budelli, Spargi, Santa Maria and the Cala Corsara anchorages, with swimming stops. Departures from La Maddalena or Palau.' },
    { n: 'Garibaldi’s house on Caprera',
      d: 'The Casa Bianca, left as it was at his death, with his bed positioned to see the sea and the clock stopped at the hour he died. Book ahead.' },
    { n: 'Cala Coticcio', t: 'Caprera, permit required',
      d: 'Called Tahiti locally. Access is now capped and guided; book well ahead. The walk in is about forty minutes over granite.' },
    { n: 'Spiaggia Rosa', t: 'view only',
      d: 'Budelli’s pink beach, fenced and guarded. Boats stop offshore and you look. The colour is real but subtler than the photographs suggest.' },
    { n: 'La Maddalena town',
      d: 'A small port with a Mediterranean-colonial feel from its long naval history, including a US submarine base that closed in 2008.' },
    { n: 'Kayaking and sailing',
      d: 'The archipelago is at its best from a small boat. Kayak hire and sailing charter from both La Maddalena and Palau.' }
  ],
  when: 'May, June, September. July and August fill the anchorages and the capped beaches book out weeks ahead. Winter crossings run but most of the tourism shuts.',
  stay: 'Three nights on the island, or visit from Palau and the Costa Smeralda.',
  move: 'Ferry from Palau, twenty minutes, frequent and carrying cars. On the islands, bicycles and scooters.',
  eat: 'Fish and Gallurese cooking: zuppa gallurese (bread, cheese and broth, baked), bottarga, and Vermentino di Gallura.'
},

'SAR-cagliari': {
  intro: [
    'Cagliari is built on and around a limestone ridge above a natural harbour, with the Castello quarter — the medieval walled citadel built by the Pisans — standing over the rest of the city behind bastions and two white towers. D. H. Lawrence described it as a naked town rising steep, steep, golden-looking, and the view from the sea has not changed.',
    'It has been Phoenician, Carthaginian, Roman, Byzantine, Pisan, Aragonese and Spanish, and the layers are legible: a Roman amphitheatre cut into the rock, a Pisan tower you can climb, Catalan Gothic doorways, and a Spanish bastion turned into a terrace.',
    'The city also has a lagoon full of flamingos within the municipal boundary and a six-kilometre beach at Poetto a short bus ride from the centre, which is an unusual combination for a regional capital.'
  ],
  see: [
    { n: 'The Castello quarter',
      d: 'Climb or take the lifts to the walled citadel: the cathedral, the university, and the Bastione di Saint Remy, a vast terrace over the city and the gulf.' },
    { n: 'Torre dell’Elefante and Torre di San Pancrazio',
      d: 'Two Pisan towers of 1305–07, open on one side so you can see the wooden floors inside. Both climbable, with the best views in the city.' },
    { n: 'The National Archaeological Museum',
      d: 'The nuragic bronzetti — small bronze figures of warriors, wrestlers, shepherds and ships from 1000 BC — are the collection, and they are unlike anything else in the Mediterranean. The giants of Mont’e Prama, two-metre stone statues, are at Cabras but related.' },
    { n: 'The Roman amphitheatre',
      d: 'Cut directly into the limestone, with the seating carved from bedrock.' },
    { n: 'Poetto beach and the Molentargius lagoon',
      d: 'Six kilometres of sand, and behind it a wetland with thousands of flamingos breeding within sight of the apartment blocks.' },
    { n: 'The Marina and Stampace quarters',
      d: 'Below the Castello, where the eating and drinking happens. Narrow streets, small restaurants and a strong evening life.' },
    { n: 'Nora', t: '35 km',
      d: 'A Phoenician and Roman town on a peninsula, with mosaics and a theatre, partly underwater.' }
  ],
  when: 'Spring and autumn are ideal. Summer is hot but the beach is right there. The feast of Sant’Efisio on 1 May is one of the largest processions in the Mediterranean, with thousands in traditional dress.',
  stay: 'Two or three days, and the natural base for the south.',
  move: 'Walk, with lifts and a funicular up to the Castello. Buses to Poetto. The airport is fifteen minutes away.',
  eat: 'Fregola with clams, bottarga di muggine (grey mullet roe, a Cagliari speciality), malloreddus, burrida, and sea urchins in winter and spring.'
},

'SAR-neptunes-grotto': {
  intro: [
    'The Grotta di Nettuno is a sea cave at the foot of the Capo Caccia cliffs west of Alghero, discovered by fishermen in the 18th century and open to visitors since the 1950s. It extends about four kilometres into the rock, of which several hundred metres are accessible.',
    'Inside is a saltwater lake — Lago La Marmora, one of the largest in Europe inside a cave — with columns, draperies and an organ-pipe formation rising directly out of it. The tour is guided, on a fixed walkway, and takes about forty-five minutes.',
    'Getting there is half the point. The Escala del Cabirol, the goat’s staircase, is 654 steps cut into the vertical cliff face in 1954, descending about 110 metres with the sea directly below. It is a serious climb back up, and the alternative is a boat from Alghero.'
  ],
  see: [
    { n: 'The Escala del Cabirol', t: '654 steps',
      d: 'Zigzagging down the cliff with the open sea beneath. Fifteen minutes down, twenty-five to thirty back up. Not for anyone with knee trouble or vertigo.' },
    { n: 'The boat from Alghero', t: '1 hour each way',
      d: 'Along the coast to the cave mouth, which also gives you the cliffs from the water. The crossing is cancelled in rough seas, which happens often.' },
    { n: 'Lago La Marmora',
      d: 'The interior salt lake with the Acquasantiera, a stalagmite basin, and the organ formation above it.' },
    { n: 'Capo Caccia above',
      d: 'The headland itself, with griffon vultures nesting on the cliffs and a long view back to Alghero.' },
    { n: 'Grotta Verde', t: 'nearby, restricted',
      d: 'A second cave with Neolithic engravings, accessible only with permission and on an organised visit.' },
    { n: 'Porto Conte',
      d: 'The sheltered bay below, a regional park with walking and a quiet beach.' }
  ],
  when: 'April to October for the boats. The cave is open year-round but access by sea depends entirely on the weather, so check on the day. The staircase is usable whenever the cave is open.',
  stay: 'Half a day including travel from Alghero.',
  move: 'Car to the staircase car park, or boat from Alghero port. Buses run in summer.',
  eat: 'Nothing at the cave. Alghero is twenty-five minutes away by road.'
},

'SAR-su-nuraxi': {
  intro: [
    'There are around 7,000 nuraghi in Sardinia — drystone towers of stacked basalt blocks, built between roughly 1800 and 1100 BC, with corbelled interior chambers and no mortar. Nobody is certain what they were for: fortresses, watchtowers, temples, chieftains’ residences and status symbols have all been argued. They exist nowhere else on earth.',
    'Su Nuraxi at Barumini is the largest and best preserved, and the only one with UNESCO status. A central tower of three storeys, originally perhaps eighteen metres high, is surrounded by a four-tower bastion, and around that is a village of about fifty circular huts with a meeting hut containing a stone bench.',
    'It was entirely buried under a hill until 1949, when heavy rain exposed the stonework and the archaeologist Giovanni Lilliu excavated it over the following decade. The society that built these structures left no writing, which is why the interpretation remains open.'
  ],
  see: [
    { n: 'The central tower', t: 'guided only',
      d: 'You go inside and climb between the storeys. The corbelled vault — each course stepped slightly inward until the chamber closes — is the technical achievement, built without arch or mortar around 1500 BC.' },
    { n: 'The bastion and courtyard',
      d: 'Four outer towers linked by walls around a courtyard with a well. The whole thing was added some centuries after the central tower.' },
    { n: 'The village',
      d: 'Fifty-odd round huts, including the capanna delle riunioni with a stone bench running round the inside and a basin in the middle.' },
    { n: 'Casa Zapata', t: 'in Barumini village',
      d: 'An Aragonese noble house built directly over another nuraghe, which is visible under glass floors inside. A startling piece of stratigraphy.' },
    { n: 'Giara di Gesturi', t: '10 km',
      d: 'A basalt plateau with cork oaks, seasonal pools and a population of small wild horses, the cavallini della Giara, found nowhere else.' },
    { n: 'The nuragic context',
      d: 'If this interests you, the bronzetti in the Cagliari museum and the giants of Mont’e Prama at Cabras complete the picture.' }
  ],
  when: 'Spring and autumn. The site is open and hot in summer; tours run on the hour and are compulsory.',
  stay: 'Two hours. An hour from Cagliari and often combined with the Giara.',
  move: 'Car. Public transport to Barumini is poor.',
  eat: 'Barumini has simple places. This is interior Sardinia — lamb, pecorino, pane carasau, Cannonau.'
},

'SAR-bosa': {
  intro: [
    'Bosa is on the west coast, a few kilometres inland on the Temo — the only navigable river in Sardinia. The old town climbs a hill below the Malaspina castle in a mass of houses painted in strong colours, which is unusual in Sardinia and is said to have been a Spanish introduction.',
    'Along the far bank of the river stand the Sas Conzas, a row of 19th-century tanneries in stone, now mostly empty, which worked hides here until the 1960s. They are a listed industrial monument and give the riverfront an unusual character.',
    'The coast road north to Alghero is one of the best drives in Italy: forty-five kilometres of empty hairpins above the sea with no settlements at all, griffon vultures overhead and almost no traffic.'
  ],
  see: [
    { n: 'Castello Malaspina',
      d: 'A steep climb through the old town to the 12th-century castle, inside which is the small church of Nostra Signora de Sos Regnos Altos with a complete cycle of 14th-century frescoes.' },
    { n: 'The coloured houses of Sa Costa',
      d: 'The medieval quarter below the castle, stacked in layers of ochre, pink and blue. Narrow stepped lanes and washing lines.' },
    { n: 'Sas Conzas',
      d: 'The old tanneries along the Temo, in a row with their stone drying lofts. One is a museum.' },
    { n: 'The road to Alghero', t: 'SP49, 45 km',
      d: 'Empty, winding and spectacular, with a griffon vulture colony partway along and no towns between.' },
    { n: 'Bosa Marina',
      d: 'The river mouth two kilometres downstream, with a beach and a Spanish watchtower on a rock.' },
    { n: 'Malvasia di Bosa',
      d: 'A rare amber wine, oxidative and sherry-like, made in tiny quantities in the hills around the town.' }
  ],
  when: 'May, June, September. Bosa is quiet year-round and pleasant in spring when the hills are green.',
  stay: 'Two nights, or a stop on the west coast drive.',
  move: 'Car, which is also the point — the coast road is the attraction.',
  eat: 'River eel, which is the local speciality, plus lobster, pecorino, and the Malvasia.'
},

'SAR-villasimius': {
  intro: [
    'Villasimius is at the southeast corner of Sardinia, about an hour from Cagliari along a coast road that improves steadily as it goes. The town itself is unremarkable and modern; the reason to come is the fifteen kilometres of beach and headland either side of it, most of it inside a protected marine area.',
    'The Area Marina Protetta Capo Carbonara covers nearly 9,000 hectares of sea around two islands and a long headland, with zoned restrictions that have kept both the water and the fish in good condition. There are several wrecks and a lot of posidonia meadow.',
    'The beaches — Punta Molentis, Simius, Porto Giunco, Cala Caterina — are white sand on granite, with the usual Sardinian clarity. Porto Giunco has a saltwater lagoon behind it with flamingos, so you can stand on a spit with the sea on one side and pink birds on the other.'
  ],
  see: [
    { n: 'Porto Giunco and Notteri lagoon',
      d: 'A sand spit with the sea on one side and a flamingo lagoon on the other, below the Spanish watchtower on Capo Carbonara. The classic image of the area.' },
    { n: 'Punta Molentis', t: 'access capped in summer',
      d: 'A small cove between granite outcrops, with numbers limited and a fee in July and August. Book or go early.' },
    { n: 'Diving in the marine park',
      d: 'Wrecks, granite walls and seagrass. Operators in the port; the protected zoning means the fish are visible in a way they are not elsewhere.' },
    { n: 'Isola dei Cavoli', t: 'boat',
      d: 'An island with a lighthouse off the cape, inside the reserve, with an underwater statue of the Madonna nearby.' },
    { n: 'The old Spanish towers',
      d: 'A chain of watchtowers along the coast built against Barbary raids, several walkable to.' },
    { n: 'The coast road from Cagliari',
      d: 'The last twenty kilometres run above small coves and granite headlands and are a genuine drive.' }
  ],
  when: 'June and September. August is the Italian peak and the capped beaches require booking. Much closes from November to April.',
  stay: 'Four or five nights as a beach base, or a day trip from Cagliari.',
  move: 'Car. Buses from Cagliari run in summer but will not get you between beaches.',
  eat: 'Fish, bottarga, fregola with clams, and Cannonau or the local Nuragus white.'
},

/* ===================== MARCHE ===================== */
'MAR-urbino': {
  intro: [
    'Urbino is a walled town on two hills in the Marche, and between about 1444 and 1482 it was one of the most remarkable courts in Europe. Federico da Montefeltro was a mercenary commander who made an enormous fortune hiring out his army and spent it on books, architecture and painters, and the result is concentrated in one building.',
    'The Palazzo Ducale was designed principally by Luciano Laurana as a palace in the form of a city, with two slender towers between which a triple loggia opens onto the landscape. Federico’s studiolo — a small private study lined with trompe l’oeil intarsia showing half-open cupboards, musical instruments and books — is one of the most refined interiors of the Renaissance.',
    'Raphael was born here in 1483, the son of a court painter, and his birthplace is a few hundred metres up the hill. Bramante came from the same province. The university, founded in 1506, keeps the town alive outside the tourist season.'
  ],
  see: [
    { n: 'The Palazzo Ducale and the Galleria Nazionale',
      d: 'Piero della Francesca’s Flagellation — small, enigmatic and endlessly argued over — along with his Madonna di Senigallia, Raphael’s Mute Woman and Paolo Uccello’s Profanation of the Host.' },
    { n: 'The studiolo',
      d: 'A tiny room entirely panelled in inlaid wood depicting shelves, latticework and objects in perspective, with portraits of great men above. The best intarsia in existence.' },
    { n: 'The Torricini facade',
      d: 'The famous west front with its two thin towers and stacked loggias, best seen from the road below or from the Fortezza Albornoz.' },
    { n: 'Raphael’s birthplace',
      d: 'The family house, with the workshop where his father ground pigment and an early Madonna attributed to Raphael himself on the wall.' },
    { n: 'The Oratorio di San Giovanni',
      d: 'A small confraternity chapel entirely frescoed by the Salimbeni brothers in 1416, in a late Gothic style of great charm and almost no visitors.' },
    { n: 'Fortezza Albornoz',
      d: 'A park above the town with the classic view back at the palace and the two hills.' },
    { n: 'The Data and the spiral ramp',
      d: 'A helical horse ramp inside the palace substructure, built so that riders could reach the stables from the valley without dismounting.' }
  ],
  when: 'Spring and autumn. Urbino is a hill town with steep streets and few visitors outside July and August.',
  stay: 'One or two nights. It is genuinely remote — no railway — which is part of why it is quiet.',
  move: 'Bus from Pesaro, about an hour. By car, park below and use the lifts up into the town.',
  eat: 'Crescia sfogliata, casciotta d’Urbino (a sheep and cow milk cheese Michelangelo was fond of), truffle from the hills, and Verdicchio from further south.'
},

'MAR-frasassi-caves': {
  intro: [
    'The Frasassi caves were found in 1971 by a group of local cavers who lowered themselves through a hole in the hillside and dropped into a chamber large enough to hold Milan cathedral. The Abisso Ancona is 180 metres long, 120 wide and 200 high, and it had been sealed for roughly 1.4 million years.',
    'The whole system runs to about thirty kilometres, of which a kilometre and a half is open on the standard tour, on a paved and lit walkway. The formations are exceptional because the cave was undisturbed: the Sala delle Candeline has stalagmites standing in shallow pools like candles, and the Sala dell’Infinito has draperies several metres across.',
    'The caves sit in a limestone gorge cut by the Sentino, with a small Romanesque abbey and an 18th-century octagonal temple built into a cave mouth on the opposite side — both worth the short walk.'
  ],
  see: [
    { n: 'The standard tour', t: '70 minutes, 1.5 km',
      d: 'Guided, on a flat lit walkway, through the Abisso Ancona, the Sala delle Candeline and the Sala dell’Infinito. Constant 14°C — bring a jacket whatever the season.' },
    { n: 'The adventure routes', t: 'blue and red, by arrangement',
      d: 'Caving with overalls, helmet and lamp into non-tourist sections, including crawls and climbs. Booked separately and genuinely more demanding.' },
    { n: 'Tempio del Valadier',
      d: 'An octagonal neoclassical temple built in 1828 inside a cave mouth high on the gorge wall, reached by a twenty-minute walk up. Startling to come upon.' },
    { n: 'Santa Maria infra Saxa',
      d: 'A tiny Romanesque hermitage built directly against the rock beside the temple, documented since the 11th century.' },
    { n: 'The Gola della Rossa gorge',
      d: 'The surrounding regional park, with walking routes and climbing on the limestone walls.' },
    { n: 'Genga and the museum',
      d: 'The village below, with a small museum holding an ichthyosaur fossil found in the gorge.' }
  ],
  when: 'Any time — the caves are a constant temperature. Tours run to a timetable and sell out in August and at holidays; book ahead. Closed some dates in winter.',
  stay: 'Half a day including the temple walk.',
  move: 'Car, or train to Genga-San Vittore Terme, which is close to the ticket office. A shuttle runs to the cave entrance.',
  eat: 'The valley has simple places. Marchigiana cooking: crescia, rabbit, truffle, and Verdicchio.'
},

'MAR-conero-riviera': {
  intro: [
    'The Adriatic coast runs flat and sandy for hundreds of kilometres, and then just south of Ancona a limestone headland rises 572 metres straight out of the sea. Monte Conero is the only significant cliff on the entire Italian Adriatic between Trieste and the Gargano, and it is a regional park.',
    'The beaches below it are white pebble and shingle rather than sand, with water that is clear because the bottom is stone. Several are reached only by boat or by steep paths: Due Sorelle, with its two sea stacks, has no land access at all and is the image of the coast.',
    'The slopes grow Montepulciano for Rosso Conero, a dark red wine, and the park has holm oak, broom and a lot of migrating birds. Portonovo at the foot of the mountain has a Romanesque church in the trees a few metres from the water.'
  ],
  see: [
    { n: 'Spiaggia delle Due Sorelle', t: 'boat only',
      d: 'Two limestone stacks on a white pebble beach under the cliff, reachable only by boat from Numana or Sirolo. Numbers are managed in summer.' },
    { n: 'Portonovo',
      d: 'A bay below the mountain with pebble beaches, a Napoleonic fort, a watchtower and the 11th-century church of Santa Maria di Portonovo standing among the trees by the shore.' },
    { n: 'Sirolo and Numana',
      d: 'Two small towns on the cliff with belvederes over the coast. Sirolo has a piazza that ends in a drop to the sea.' },
    { n: 'The Passo del Lupo trail',
      d: 'A path down the cliff to the Due Sorelle viewpoint, steep and partly eroded — check whether the lower section is open before setting out.' },
    { n: 'Rosso Conero', t: 'the slopes inland',
      d: 'Montepulciano grown on limestone, producing a firmer and more structured wine than the grape gives in Abruzzo. Several producers take visitors.' },
    { n: 'The Mezzavalle beach',
      d: 'Reached by a twenty-minute walk down from the road, which keeps the numbers down.' },
    { n: 'Ancona', t: '10 km',
      d: 'A working port with a Roman arch of Trajan on the quay and a Romanesque cathedral on the headland above.' }
  ],
  when: 'June and September. The beaches are small and fill in August; several have access controls and shuttle buses in high season.',
  stay: 'Three nights at Sirolo or Numana.',
  move: 'Car, with seasonal shuttle buses to the beaches. Boats from Numana for the inaccessible coves.',
  eat: 'Brodetto all’anconetana, a fish stew with thirteen species and no exceptions permitted; moscioli, the wild mussels of Portonovo, which are a Slow Food presidium; and Rosso Conero.'
},

'MAR-ascoli-piceno': {
  intro: [
    'Ascoli Piceno is built almost entirely of travertine — the pale hard limestone quarried nearby — including the paving, which has been polished by use into something close to a mirror. Piazza del Popolo, enclosed on three sides by a 16th-century arcade with the Gothic church of San Francesco at one end, is among the handsomest squares in Italy and far less known than it should be.',
    'The town stands between two rivers at the confluence of the Tronto and the Castellano, with a Roman bridge still in use and a street plan that is substantially Roman. It was the capital of the Piceni, who fought Rome in the Social War of 91 BC, and the town has kept a certain separateness since.',
    'Its contribution to Italian eating is the oliva all’ascolana: a large green olive, stoned, stuffed with a mixture of three meats, breaded and deep fried. It sounds like a snack and is in fact a considerable undertaking.'
  ],
  see: [
    { n: 'Piazza del Popolo',
      d: 'Travertine paved and arcaded, with the Palazzo dei Capitani and San Francesco. Caffè Meletti on one side is a liberty-style café serving the local anisette.' },
    { n: 'Piazza Arringo and the Pinacoteca',
      d: 'The older square, with the cathedral holding a Carlo Crivelli polyptych — Crivelli worked in the Marche and his spiky, jewel-like painting is best seen here.' },
    { n: 'The medieval towers',
      d: 'Ascoli had around two hundred; some fifty survive in whole or part, which is why it is sometimes called the city of a hundred towers.' },
    { n: 'The Ponte Romano and Porta Solestà',
      d: 'A single-arch Roman bridge of the Augustan period, still carrying pedestrians, with a gate at one end.' },
    { n: 'The Quintana', t: 'first Sunday in August and a Sunday in July',
      d: 'A medieval joust with over a thousand costumed participants, run in the stadium with a procession through the town beforehand.' },
    { n: 'The Sibillini', t: '30 km west',
      d: 'The national park, with Castelluccio and the Piano Grande within an hour.' }
  ],
  when: 'Spring and autumn. The Quintana is in July and August. Note that the 2016 earthquakes damaged parts of the province; most of Ascoli itself was spared.',
  stay: 'Two nights, and a good base for the Sibillini.',
  move: 'Walk; the centre is flat and compact. Trains are slow — the car is better.',
  eat: 'Olive all’ascolana, fritto misto all’ascolana (olives, lamb, artichoke and custard squares, all fried), and the anisette Meletti. Pecorino and Passerina are the local whites.'
},

'MAR-monti-sibillini': {
  intro: [
    'The Sibillini are a compact limestone massif on the Marche–Umbria border, rising to 2,476 metres at Monte Vettore, with rounded summits, deep gorges and very few trees above the valleys. The name comes from the Sibyl, who medieval legend placed in a cave near Monte Sibilla, and the range has a long association with necromancy and prophecy.',
    'The Piano Grande at Castelluccio is the set piece: a high karst plain at 1,350 metres, almost perfectly flat, five kilometres across, with no drainage outlet — the water sinks through a swallow hole. Every year in late spring and early summer the lentil fields flower and the entire plain turns red, yellow, blue and white in bands.',
    'Castelluccio village, on a hill in the middle of it, was almost completely destroyed by the earthquakes of October 2016. Reconstruction has been slow and the village is still largely rubble and temporary structures. The flowering continues, and the farmers are still working.'
  ],
  see: [
    { n: 'La Fiorita', t: 'late May to early July',
      d: 'The lentil flowering on the Piano Grande. Timing varies by a fortnight with the season; check locally before travelling. Parking and access are managed at the peak.' },
    { n: 'Monte Vettore', t: 'a long day walk',
      d: 'The highest summit, usually climbed from Forca di Presta, with Lago di Pilato in a cirque below — a glacial lake holding a crustacean found nowhere else, and the lake where Pilate’s body was supposedly dumped.' },
    { n: 'Castelluccio',
      d: 'The village in the middle of the plain, still rebuilding after 2016. Visit with that in mind; the lentils are the economy.' },
    { n: 'Gola dell’Infernaccio',
      d: 'A narrow gorge walk on the Marche side, with the Hermitage of San Leonardo built single-handedly by a monk over decades at the top.' },
    { n: 'The Sibyl’s cave', t: 'Monte Sibilla',
      d: 'A collapsed cave near the summit that drew necromancers across Europe in the Middle Ages. The walk up is the attraction; the cave itself is blocked.' },
    { n: 'Night skies',
      d: 'High, empty and far from any city. The Piano Grande is one of the best stargazing sites in central Italy.' }
  ],
  when: 'Late May to early July for the flowering; June to September for walking. Snow closes the high roads in winter and the Forca Canapine road is often shut.',
  stay: 'Three nights, at Norcia, Visso or on the Marche side. Note that accommodation in the earthquake zone is still limited.',
  move: 'Car. The roads over the passes are spectacular and some close seasonally.',
  eat: 'Lentils from Castelluccio, which need no soaking and are the best in Italy; Norcia pork and truffle; and pecorino from the high pastures.'
},

/* ===================== ABRUZZO ===================== */
'ABR-campo-imperatore': {
  intro: [
    'Campo Imperatore is a high plain at around 1,800 metres under the Gran Sasso, about twenty kilometres long and eight across, treeless, grazed by sheep and horses, and known as Little Tibet. It is the largest plateau in the Apennines and it looks like nowhere else in Italy.',
    'Sergio Leone and others shot westerns here, and the emptiness is genuine: there are no settlements at all on the plain, only a few seasonal huts, an observatory and a hotel at the head of the cable car. That hotel is where Mussolini was imprisoned in 1943 after his arrest, and from where German paratroopers in gliders extracted him in September of that year.',
    'The Gran Sasso above it rises to 2,912 metres at the Corno Grande, the highest peak in the Apennines, and holds the Calderone — the southernmost glacier in Europe, now reduced to a small permanent snowfield and likely to disappear.'
  ],
  see: [
    { n: 'The plain itself', t: 'drive or walk',
      d: 'The road across it from Fonte Cerreto to Castel del Monte is one of the great Italian drives, with nothing on either side but grass, sheep and the massif above.' },
    { n: 'The cable car and the hotel',
      d: 'Up from Fonte Cerreto to the Albergo Campo Imperatore, with the room Mussolini occupied kept as it was.' },
    { n: 'Corno Grande', t: 'a serious day',
      d: 'The normal route to the western summit at 2,912 metres is a scramble with some exposure, taking six to seven hours. Not a casual walk.' },
    { n: 'Night skies',
      d: 'Among the darkest in Italy. There is an astronomical observatory on the plain, and star parties run in summer.' },
    { n: 'Rocca Calascio', t: 'at the plain’s edge',
      d: 'The ruined fortress at 1,460 metres, twenty minutes away by road.' },
    { n: 'Santo Stefano di Sessanio',
      d: 'A Medici-era village on the southern edge, partly restored as a scattered hotel, with lentils and saffron grown nearby.' },
    { n: 'The wild horses and the sheep',
      d: 'The plain has been grazed by transhumant flocks for millennia and still is. Horses roam loose in summer.' }
  ],
  when: 'June to October for the plain — it is snowbound and the road is closed much of the winter, though the ski area operates. Wildflowers in June, and the light in September is the best.',
  stay: 'Two or three nights at Santo Stefano or Castel del Monte.',
  move: 'Car. The cable car from Fonte Cerreto is the alternative. Fill up with fuel before going up; there is nothing on the plain.',
  eat: 'Abruzzese mountain food: arrosticini (skewers of castrated mutton grilled over a long narrow brazier), pecorino, lentils from Santo Stefano, and Montepulciano d’Abruzzo.'
},

'ABR-rocca-calascio': {
  intro: [
    'Rocca Calascio is a ruined fortress at 1,460 metres, which makes it the highest in the Apennines and one of the highest in Europe. It is built of white limestone, roofless, with four round corner towers around a square keep, standing on a bare ridge with the Gran Sasso behind it and a drop on every side.',
    'It was built from the 10th century as a watchtower, part of a chain of signal posts across Abruzzo, and extended in the 14th. An earthquake in 1461 destroyed much of it and the village below was gradually abandoned. Nobody has lived in the rocca since.',
    'Just below it stands Santa Maria della Pietà, a small octagonal church of the 16th or 17th century, alone on the ridge. The combination — ruined castle, octagonal chapel, empty mountain — has made it a film location, including Ladyhawke and parts of The Name of the Rose.'
  ],
  see: [
    { n: 'The fortress', t: 'free, always open',
      d: 'A fifteen-minute walk up from the car park below. There is no ticket and no barrier; the structure has been consolidated but it is a ruin and you walk round it at your own pace.' },
    { n: 'Santa Maria della Pietà',
      d: 'The octagonal church on the ridge below the castle, usually locked, and at its best photographed against the mountains at dawn.' },
    { n: 'Sunrise and sunset',
      d: 'The reason to stay nearby rather than visit from a distance. The limestone turns gold and the Gran Sasso behind catches the light.' },
    { n: 'The abandoned village of Calascio',
      d: 'Below the fortress, partly ruined and partly restored, with a few residents and a couple of places to eat.' },
    { n: 'Santo Stefano di Sessanio', t: '7 km',
      d: 'A Medici village restored as an albergo diffuso — rooms scattered through the old houses — with the Gran Sasso behind.' },
    { n: 'Campo Imperatore', t: '20 minutes',
      d: 'The high plain, easily combined into the same day.' }
  ],
  when: 'Late spring to autumn. The approach road can be snowbound in winter. Early morning and evening are both the best light and the quietest — it gets busy in the middle of summer days.',
  stay: 'Two hours at the site. Stay at Santo Stefano or Castel del Monte to catch the light.',
  move: 'Car to the lower car park, then fifteen minutes on foot uphill. In peak season a shuttle runs from Calascio village.',
  eat: 'Arrosticini and lentils in the villages below. There is a bar near the fortress in season.'
},

'ABR-abruzzo-national-park': {
  intro: [
    'The Parco Nazionale d’Abruzzo, Lazio e Molise was established in 1922, alongside Gran Paradiso, making it one of Italy’s two oldest national parks. It covers about 500 square kilometres of beech forest, limestone ridges and high valleys, and it is the single most important area for large mammals in Italy.',
    'The Marsican brown bear is found nowhere else. The population is around fifty to sixty animals and genetically distinct from other European brown bears, and the park’s entire conservation effort is built around them. Apennine wolves, chamois and otters are all present, and the chamois in particular is easy to see.',
    'The beech forests in the Val Fondillo and elsewhere are part of a UNESCO listing covering ancient beech woodland across Europe, and some stands have never been logged.'
  ],
  see: [
    { n: 'Val Fondillo', t: 'from Opi',
      d: 'A broad valley of ancient beech with an easy track along the floor and harder routes up the sides. Among the best places in the park for wildlife at dawn and dusk.' },
    { n: 'Camosciara',
      d: 'A natural amphitheatre of limestone where the Apennine chamois were saved from extinction. A shuttle runs in from the road and the easy paths are suitable for anyone.' },
    { n: 'Civitella Alfedena and the wolf enclosure',
      d: 'A small stone village with a wildlife centre holding wolves and lynx that cannot be released, and a good museum about the bear.' },
    { n: 'Lago di Barrea',
      d: 'An artificial lake with Barrea and Villetta Barrea on its shores, good for an easy walk and for watching deer come down in the evening.' },
    { n: 'Pescasseroli',
      d: 'The main village and park headquarters, with a visitor centre and the organised walks and guided outings.' },
    { n: 'The autumn colour', t: 'late October',
      d: 'The beech forests turn comprehensively and the park is at its best — also the season when bears are feeding hard before denning.' },
    { n: 'Night skies',
      d: 'Very dark, and the park runs astronomy evenings in summer.' }
  ],
  when: 'May to October. Late spring for flowers and active wildlife, late October for the colour. Winter is quiet with snowshoeing and the chance of wolf tracks.',
  stay: 'Three or four nights at Pescasseroli, Opi or Civitella Alfedena.',
  move: 'Car. Shuttle buses serve some valleys in high season to keep traffic out.',
  eat: 'Abruzzese mountain cooking: arrosticini, pecorino, orapi (wild spinach) with beans, and Montepulciano d’Abruzzo.'
},

'ABR-scanno': {
  intro: [
    'Scanno is a stone village at 1,050 metres above a lake of the same name, in a steep valley in the Abruzzo mountains. The old centre is a dense tangle of tall grey houses, external staircases and arched passages, almost unaltered, and it is built on a slope severe enough that roofs are at the level of neighbouring doorways.',
    'It became unexpectedly famous among photographers. Henri Cartier-Bresson came in 1951 and made a series here, and Mario Giacomelli followed in the late 1950s with images of the village women in traditional black dress that became among the best-known Italian photographs of the century. Several other photographers followed, and the village has a small museum about it.',
    'A handful of elderly women still wear the costume, which is not a tourist performance — it is a surviving habit, and it is widely thought to preserve an eastern or Balkan influence of uncertain origin.'
  ],
  see: [
    { n: 'The old village',
      d: 'Stepped lanes, carved doorways and small squares, best walked slowly and in the early morning. There is a marked route past the houses Cartier-Bresson photographed.' },
    { n: 'Lago di Scanno', t: '3 km below',
      d: 'A natural lake formed by an ancient landslide, which from a particular viewpoint on the path up Monte Argatone reads as a heart shape. Swimming, pedalos and a lakeside path.' },
    { n: 'The Gole del Sagittario',
      d: 'A narrow gorge on the approach road from Anversa, with a WWF reserve and a road cut into the rock face. The drive in is part of the visit.' },
    { n: 'The photography museum',
      d: 'Small, about the village’s unusual place in the history of Italian photography.' },
    { n: 'The costume',
      d: 'Worn by a few women daily and by more at festivals. The Scanno filigree jewellery that goes with it is still made locally — the presentosa, a star-shaped pendant, is the characteristic piece.' },
    { n: 'Walking in the Marsicani',
      d: 'Paths climb from the village into the mountains, with the national park a short drive south.' }
  ],
  when: 'June to September, and winter for snow. The village is at altitude and cold outside summer.',
  stay: 'Two nights, combined with the national park.',
  move: 'Car through the Sagittario gorge. The village is steep and walked.',
  eat: 'Pan dell’orso (a honey and almond cake), mostaccioli, pecorino, and the mountain lamb.'
},

'ABR-costa-dei-trabocchi': {
  intro: [
    'Between Ortona and Vasto the Abruzzo coast is lined with trabocchi — timber fishing machines built on stilts out from the rocks, with long articulated arms carrying a square net that is lowered and raised by winch. They were built to fish without going to sea, on a coast where the weather makes small boats risky.',
    'Gabriele d’Annunzio, who was from Pescara, described one as resembling a colossal amphibious spider, which is exact. Some are centuries old in design though rebuilt many times; around twenty survive along this stretch.',
    'A number have been converted into restaurants, where you eat on the platform over the water with the net below you. The old coastal railway line has been converted into a cycle path running the length of the coast, which is the best way to see them.'
  ],
  see: [
    { n: 'The Via Verde cycle path', t: 'about 40 km',
      d: 'The disused railway, now a flat paved cycleway along the shore through tunnels and over viaducts, linking the beaches and the trabocchi. Bicycle hire at several points.' },
    { n: 'Eating on a trabocco', t: 'book ahead',
      d: 'Several operate as restaurants in season, serving whatever came up in the net. Small, weather-dependent and worth arranging in advance.' },
    { n: 'Punta Aderci', t: 'near Vasto',
      d: 'A protected headland with dunes, a long pebble beach and a trabocco at the end. One of the least developed stretches of the Adriatic.' },
    { n: 'Trabocco Turchino',
      d: 'The one d’Annunzio wrote about, near San Vito Chietino, on a small headland.' },
    { n: 'Rocca San Giovanni and the hill villages',
      d: 'Small towns just inland with views along the coast and better prices than the shore.' },
    { n: 'Vasto',
      d: 'A handsome old town on a hill at the southern end, with a Palazzo d’Avalos and a long beach below.' }
  ],
  when: 'June to September for the restaurants and the swimming; spring and autumn for the cycling, which is better without the heat.',
  stay: 'Two or three nights, along the coast or in one of the hill villages.',
  move: 'Car, or bicycle on the Via Verde. The main railway line now runs inland.',
  eat: 'Brodetto alla vastese, a fish stew with no flour and a specific order of ingredients; scrippelle; and Montepulciano d’Abruzzo and Trebbiano.'
},

'ABR-sulmona': {
  intro: [
    'Sulmona sits in a broad basin ringed by the Majella and Morrone massifs, which makes the approach dramatic from any direction. Ovid was born here in 43 BC and the town has never let it go — the letters SMPE, Sulmo mihi patria est, from his verse, appear on the civic arms and all over the town.',
    'The medieval aqueduct runs along one side of Piazza Garibaldi on twenty-one arches, built in 1256, and the square beneath it holds a market twice a week and a Baroque fountain. It is one of the most satisfying urban spaces in Abruzzo.',
    'The town’s product is confetti — sugared almonds — which have been made here since at least the 15th century and are assembled into elaborate flowers, bouquets and animals with wire and tulle. Several factories are open and the craft is genuinely local rather than a revival.'
  ],
  see: [
    { n: 'Piazza Garibaldi and the aqueduct',
      d: 'The 13th-century aqueduct arcade along the edge of a very large square, with a market on Wednesdays and Saturdays.' },
    { n: 'The confetti factories',
      d: 'Pelino has been making them since 1783 and has a small museum with 19th-century machinery. The flower arrangements are the local art form.' },
    { n: 'La Madonna che Scappa', t: 'Easter Sunday',
      d: 'A statue of the Virgin in mourning is carried across the square at a run when she sees the risen Christ, her black cloak flying off to reveal green beneath. Doves are released. It takes about thirty seconds and the whole town is there.' },
    { n: 'The Santissima Annunziata',
      d: 'A complex combining a Gothic palace facade with a Baroque church, which sounds wrong and works.' },
    { n: 'The Morrone hermitage and Santo Spirito',
      d: 'Above the town, the hermitage where Pietro da Morrone lived before being dragged out to become Pope Celestine V in 1294 — the pope who resigned after five months and whom Dante probably put in the vestibule of hell for it.' },
    { n: 'The Majella', t: 'behind the town',
      d: 'A national park of limestone and beech, with hermitages cut into the rock and some of the best walking in the Apennines.' }
  ],
  when: 'Spring and autumn. Easter for the Madonna che Scappa. The basin is hot in summer and cold in winter.',
  stay: 'One or two nights, and a base for the Majella.',
  move: 'Train from Rome or Pescara. The centre is flat and walkable.',
  eat: 'Confetti, obviously. Also arrosticini, maccheroni alla chitarra cut on a wire-strung frame, and red garlic from Sulmona, which is a protected local variety.'
}
};

/* Look-up used by the place page. Returns null rather than an empty
   object when a place has no entry, so the caller can simply test it. */
function itGuide(id){
  return (typeof IT_GUIDE !== 'undefined' && IT_GUIDE[id]) ? IT_GUIDE[id] : null;
}

/* How much of the atlas has been written up. Used by the index page so
   the count shown is true rather than claimed. */
function itGuideCount(){
  try { return Object.keys(IT_GUIDE).length; } catch(e){ return 0; }
}
