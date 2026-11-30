/* ===========================================================
   PORTUGAL — the written guides

   One entry per place: three paragraphs of introduction, six
   things to see, and the four practical lines the place page
   renders as a table. Loaded on demand by core/lazy.js rather
   than on first paint, because it is large and almost nobody
   opens every place.

   PT_WIKI is the override list for the photo lookup: the
   title to ask Wikipedia for when the place name alone would
   land on the wrong article or on a disambiguation page.
   =========================================================== */

const PT_WIKI = {
  "LIS-alfama": "Alfama",
  "LIS-belem": "Belém (Lisbon)",
  "LIS-jeronimos": "Jerónimos Monastery",
  "LIS-torre-de-belem": "Belém Tower",
  "LIS-baixa-chiado": "Baixa, Lisbon",
  "LIS-bairro-alto": "Bairro Alto",
  "LIS-tram-28": "Lisbon tramway",
  "LIS-lx-factory": "Alcântara (Lisbon)",
  "LIS-gulbenkian": "Calouste Gulbenkian Museum",
  "LIS-azulejo-museum": "National Tile Museum",
  "LIS-castelo-sao-jorge": "São Jorge Castle",
  "LIS-time-out-market": "Time Out Market Lisboa",
  "LIS-parque-das-nacoes": "Parque das Nações",
  "LIS-cristo-rei": "Sanctuary of Christ the King",
  "SIN-pena-palace": "Pena Palace",
  "SIN-quinta-da-regaleira": "Quinta da Regaleira",
  "SIN-sintra-town": "Sintra",
  "SIN-cabo-da-roca": "Cabo da Roca",
  "SIN-cascais": "Cascais",
  "SIN-praia-do-guincho": "Guincho",
  "SIN-palacio-nacional": "Sintra National Palace",
  "SIN-castelo-dos-mouros": "Castle of the Moors",
  "SIN-monserrate": "Monserrate Palace",
  "SIN-ericeira": "Ericeira",
  "SIN-mafra": "Mafra National Palace",
  "SIN-arrabida": "Arrábida Natural Park",
  "ALE-evora": "Évora",
  "ALE-monsaraz": "Monsaraz",
  "ALE-marvao": "Marvão",
  "ALE-costa-vicentina": "Southwest Alentejo and Vicentine Coast Natural Park",
  "ALE-almendres": "Almendres Cromlech",
  "ALE-comporta": "Comporta",
  "ALE-monsanto": "Monsanto, Portugal",
  "ALE-vila-nova-milfontes": "Vila Nova de Milfontes",
  "ALE-estremoz-borba": "Estremoz",
  "ALE-mertola": "Mértola",
  "ALE-alqueva": "Alqueva Dam",
  "ALE-porto-covo-pessegueiro": "Porto Covo",
  "ALG-benagil": "Benagil",
  "ALG-ponta-da-piedade": "Ponta da Piedade",
  "ALG-lagos": "Lagos, Portugal",
  "ALG-tavira": "Tavira",
  "ALG-ria-formosa": "Ria Formosa",
  "ALG-sagres": "Cape St. Vincent",
  "ALG-praia-da-marinha": "Praia da Marinha",
  "ALG-monchique": "Serra de Monchique",
  "ALG-alvor-silves": "Silves, Portugal",
  "ALG-praia-da-rocha": "Praia da Rocha",
  "ALG-alte-querenca": "Alte, Portugal",
  "ALG-praia-da-bordeira": "Carrapateira",
  "POR-ribeira": "Ribeira, Porto",
  "POR-livraria-lello": "Livraria Lello",
  "POR-vila-nova-de-gaia": "Vila Nova de Gaia",
  "POR-sao-bento": "São Bento railway station",
  "POR-serralves": "Serralves",
  "POR-clerigos": "Clérigos Church",
  "POR-matosinhos": "Matosinhos",
  "POR-bolhao-market": "Bolhão Market",
  "POR-casa-da-musica": "Casa da Música",
  "POR-foz-do-douro": "Foz do Douro",
  "DOU-pinhao": "Pinhão, Portugal",
  "DOU-douro-train": "Douro line",
  "DOU-quinta-do-crasto": "Alto Douro",
  "DOU-peso-da-regua": "Peso da Régua",
  "DOU-lamego": "Lamego",
  "DOU-sao-joao-pesqueira": "São João da Pesqueira",
  "DOU-foz-coa-douro": "Douro International Natural Park",
  "DOU-mesao-frio": "Mesão Frio",
  "MIN-guimaraes": "Guimarães",
  "MIN-braga": "Braga",
  "MIN-bom-jesus": "Bom Jesus do Monte",
  "MIN-peneda-geres": "Peneda-Gerês National Park",
  "MIN-viana-do-castelo": "Viana do Castelo",
  "MIN-ponte-de-lima": "Ponte de Lima",
  "MIN-citania-briteiros": "Citânia de Briteiros",
  "MIN-barcelos": "Barcelos, Portugal",
  "MIN-valenca": "Valença, Portugal",
  "MIN-amarante": "Amarante, Portugal",
  "TMD-coa-valley": "Côa Valley Paleolithic Art",
  "TMD-braganca": "Bragança, Portugal",
  "TMD-montesinho": "Montesinho Natural Park",
  "TMD-chaves": "Chaves, Portugal",
  "TMD-vila-real-mateus": "Mateus Palace",
  "TMD-miranda-do-douro": "Miranda do Douro",
  "TMD-serra-do-alvao": "Alvão Natural Park",
  "TMD-torre-de-moncorvo": "Torre de Moncorvo",
  "BEI-coimbra": "Coimbra",
  "BEI-serra-da-estrela": "Serra da Estrela",
  "BEI-aveiro": "Aveiro, Portugal",
  "BEI-conimbriga": "Conímbriga",
  "BEI-piodao": "Piódão",
  "BEI-buçaco": "Bussaco",
  "BEI-monsanto-beira": "Sortelha",
  "BEI-figueira-da-foz": "Figueira da Foz",
  "BEI-viseu": "Viseu",
  "BEI-aldeias-do-xisto": "Schist Villages",
  "CEN-obidos": "Óbidos, Portugal",
  "CEN-nazare": "Nazaré, Portugal",
  "CEN-batalha": "Batalha Monastery",
  "CEN-alcobaca": "Alcobaça Monastery",
  "CEN-tomar": "Convent of Christ, Tomar",
  "CEN-fatima": "Fátima, Portugal",
  "CEN-peniche-berlengas": "Berlengas",
  "CEN-mafra-queluz": "Queluz National Palace",
  "CEN-leiria-pinhal": "Pinhal de Leiria",
  "CEN-grutas-mira-daire": "Mira de Aire Caves",
  "MDR-funchal": "Funchal",
  "MDR-pico-do-arieiro": "Pico do Arieiro",
  "MDR-laurisilva": "Laurisilva",
  "MDR-levada-25-fontes": "Levada",
  "MDR-porto-moniz": "Porto Moniz",
  "MDR-cabo-girao": "Cabo Girão",
  "MDR-santana": "Santana, Madeira",
  "MDR-ponta-de-sao-lourenco": "Ponta de São Lourenço",
  "MDR-monte-palace": "Monte, Madeira",
  "MDR-porto-santo": "Porto Santo Island",
  "AZO-sete-cidades": "Sete Cidades, Azores",
  "AZO-furnas": "Furnas",
  "AZO-pico-mountain": "Mount Pico",
  "AZO-pico-vineyards": "Landscape of the Pico Island Vineyard Culture",
  "AZO-whale-watching": "Whale watching",
  "AZO-angra-do-heroismo": "Angra do Heroísmo",
  "AZO-lagoa-do-fogo": "Lagoa do Fogo",
  "AZO-flores": "Flores Island, Azores",
  "AZO-ponta-delgada": "Ponta Delgada",
  "AZO-ilha-do-corvo": "Corvo Island",
  "AZO-faial-capelinhos": "Capelinhos",
  "AZO-santa-maria": "Santa Maria Island"
};

const PT_GUIDE = {
'LIS-alfama': {
  intro: [
    'Alfama is the oldest quarter of Lisbon and the one that survived the 1755 earthquake, because it sits on bedrock rather than the river alluvium that liquefied under the Baixa. The street plan is Moorish: lanes too narrow for cars, steps, blind alleys and small squares, which has not been straightened in a thousand years.',
    'The name comes from the Arabic al-hamma, the baths, and it was the city’s Moorish quarter and then the fishermen’s and dockers’ district, poor enough for long enough that nobody rebuilt it. That is changing fast with short-let apartments, and the resident population has fallen sharply in twenty years.',
    'It is also the home of fado, the Portuguese song form of saudade and loss, which grew out of the taverns here in the nineteenth century. The Museu do Fado explains it properly, and the small houses where it is sung live in the evening are mostly on and around the Rua dos Remédios.'
  ],
  see: [
    { n: 'Miradouro das Portas do Sol',
      d: 'Looking out over the Alfama rooftops to the Tagus, which is the view of the quarter.' },
    { n: 'Sé de Lisboa',
      d: 'The cathedral, Romanesque and fortified, built on the mosque site after the city was taken in 1147.' },
    { n: 'Museu do Fado',
      d: 'On the history of the form, with recordings and instruments, which is the right preparation for an evening.' },
    { n: 'The fado houses',
      d: 'Small rooms around the Rua dos Remédios, where the singing starts after nine and the audience keeps silence.' },
    { n: 'Igreja de São Vicente de Fora',
      d: 'With a cloister lined in azulejos and the Braganza royal pantheon in the former refectory.' },
    { n: 'The Tuesday and Saturday flea market',
      d: 'Feira da Ladra at Campo de Santa Clara, which has run since the twelfth century in some form.' }
  ],
  when: 'Year round. June for the Festas de Santo António, when the whole quarter grills sardines in the street.',
  stay: 'A full day.',
  move: 'Tram 28 runs through it. The 12 is a shorter loop and less crowded. Expect to walk uphill.',
  eat: 'Grilled sardines, bifanas and the taverns in the lanes. Avoid anything with a man outside holding a menu.'
},

'LIS-belem': {
  intro: [
    'Belém is where the ships left from. Vasco da Gama sailed for India from the beach here in 1497, Cabral for Brazil in 1500, and Magellan’s expedition in 1519, and the monastery and the tower on the shore were both built from the proceeds of the spice trade that followed.',
    'That trade produced the Manueline style, a Portuguese late Gothic covered in maritime ornament: coils of rope, armillary spheres, anchors, corals and the cross of the Order of Christ, carved in limestone. The Jerónimos cloister and the Torre de Belém are the two great examples.',
    'It is also where the pastel de nata comes from. The monks at Jerónimos sold their surplus egg-yolk custard tarts to a nearby sugar refinery, which began making them commercially in 1837, and the Pastéis de Belém shop still works from that recipe, which three people are said to know.'
  ],
  see: [
    { n: 'Mosteiro dos Jerónimos',
      d: 'The great Manueline monastery of 1501, with Vasco da Gama’s tomb and the finest cloister in Portugal.' },
    { n: 'Torre de Belém',
      d: 'A 1519 fortified tower in the river, Manueline, with a rhinoceros carved on it from a live one sent to the king.' },
    { n: 'Padrão dos Descobrimentos',
      d: 'A 1960 monument to the navigators, fifty-six metres, with a lift to the top and a world map in the paving.' },
    { n: 'Pastéis de Belém',
      d: 'Making the original tart since 1837 to the monks’ recipe, with a queue that moves fast if you sit inside.' },
    { n: 'Museu Nacional dos Coches',
      d: 'The largest collection of royal coaches in the world, which sounds dull and is not.' },
    { n: 'MAAT',
      d: 'A waterfront contemporary art and architecture museum with a walkable curved roof, opened in 2016.' }
  ],
  when: 'Year round. Go early; the monastery and tower queues are long by ten in the morning.',
  stay: 'A full day.',
  move: 'Tram 15 from Praça da Figueira, or the train from Cais do Sodré, twenty minutes.',
  eat: 'Pastéis de Belém, obviously, and the restaurants behind the main road rather than on it.'
},

'LIS-jeronimos': {
  intro: [
    'The Mosteiro dos Jerónimos was begun in 1501 on the site of a chapel where Vasco da Gama and his crew kept vigil before sailing, and it was paid for by a five per cent tax on the spice trade from Africa and the East, which is why it is on the scale it is.',
    'The cloister is the thing. Two storeys of arcade covered in Manueline carving, with every column different and the whole surface worked with rope, coral, spheres and vegetation, around a square of fifty-five metres. It took most of the sixteenth century and several architects, chiefly Diogo de Boitaca and João de Castilho.',
    'The church has six piers carrying a vault that survived the 1755 earthquake intact, the tombs of Vasco da Gama and Luís de Camões facing each other at the west end, and the Braganza royal tombs in the transepts. Fernando Pessoa was reinterred in the cloister in 1985.'
  ],
  see: [
    { n: 'The cloister',
      d: 'Two storeys of Manueline arcade round fifty-five metres, with every column carved differently.' },
    { n: 'The church vault',
      d: 'Carried on six slender piers, which survived 1755 undamaged when most of Lisbon did not.' },
    { n: 'Vasco da Gama’s tomb',
      d: 'At the west end, facing the poet Camões, both moved here in 1880 for the Camões tercentenary.' },
    { n: 'The south portal',
      d: 'Thirty-two metres high with Henry the Navigator on the central pillar and around a hundred figures.' },
    { n: 'Pessoa’s tomb',
      d: 'In the cloister, moved here in 1985, with lines from three of his heteronyms on the three sides.' },
    { n: 'Museu Nacional de Arqueologia',
      d: 'In the west wing, with Iron Age gold and Roman mosaics, and far quieter than the cloister.' }
  ],
  when: 'Year round. First thing in the morning or the last hour. Closed Mondays.',
  stay: 'An hour and a half.',
  move: 'Tram 15 or the train to Belém. Book a timed ticket online to skip the queue.',
  eat: 'Pastéis de Belém is three minutes east along the main road.'
},

'LIS-baixa-chiado': {
  intro: [
    'The Baixa is what the Marquis of Pombal built after the earthquake, fire and tsunami of 1 November 1755 destroyed the lower city and killed perhaps thirty to forty thousand people. He cleared the rubble and laid out a grid of eight streets on a flood plain, which was among the first large-scale planned reconstructions in Europe.',
    'The buildings were also the first anywhere designed to resist earthquakes: a timber cage called the gaiola pombalina inside the masonry, tested on models that soldiers marched round to simulate shaking. The street grid has standard façade heights and shop fronts, which was a deliberate uniformity.',
    'Chiado up the hill to the west is the older bookshop and café quarter that survived, with the Bertrand bookshop, trading since 1732 and the oldest continuously operating one in the world, and A Brasileira, where Pessoa drank and has a bronze statue at a table outside.'
  ],
  see: [
    { n: 'Praça do Comércio',
      d: 'The river square closing the grid, with an equestrian statue and the triumphal arch to the Rua Augusta.' },
    { n: 'Elevador de Santa Justa',
      d: 'A 1902 iron lift by a pupil of Eiffel between the Baixa and the Bairro Alto, with a view platform.' },
    { n: 'Livraria Bertrand',
      d: 'Trading since 1732 on the Rua Garrett, the oldest operating bookshop in the world.' },
    { n: 'A Brasileira',
      d: 'The Chiado café where Pessoa drank, with his bronze at a pavement table, which is a tourist stop and still good.' },
    { n: 'The Pombaline grid',
      d: 'Eight streets of standardised façades over timber anti-seismic cages, which was the first such design anywhere.' },
    { n: 'Convento do Carmo',
      d: 'The roofless Gothic church left as the earthquake made it, which is the most eloquent monument to 1755.' }
  ],
  when: 'Year round. The grid is crowded through the day and empties in the evening.',
  stay: 'A full day.',
  move: 'Metro to Baixa-Chiado or Rossio. The Santa Justa lift and the funiculars save the hills.',
  eat: 'Bifanas, ginjinha from a hole in the wall at Rossio, and the Chiado cafés and restaurants.'
},

'LIS-gulbenkian': {
  intro: [
    'Calouste Gulbenkian was an Armenian oil financier who negotiated the five per cent stake in Iraqi oil that gave him his nickname and his fortune, spent sixty years collecting, and left the whole thing to a foundation in Lisbon, where he had spent the last thirteen years of his life.',
    'The collection is around six thousand objects of which some thousand are shown, and it is the best private collection open to the public in Europe for its size. It runs from Egyptian sculpture through Islamic and Armenian manuscripts and Chinese porcelain to Rembrandt, Rubens, Turner, Monet and Manet, and ends with a room of René Lalique jewellery that Gulbenkian bought directly from the maker.',
    'The building of 1969 is modernist concrete set in a garden of seven and a half hectares with lakes, which is one of the best public gardens in Lisbon and free. The separate modern collection next door holds twentieth-century Portuguese art, which is hard to see elsewhere.'
  ],
  see: [
    { n: 'The Lalique room',
      d: 'Around a hundred and seventy pieces of art nouveau jewellery bought from Lalique directly, which is the highlight.' },
    { n: 'The Islamic galleries',
      d: 'Persian and Turkish ceramics, carpets and Armenian manuscripts, which is where Gulbenkian collected most personally.' },
    { n: 'The European painting',
      d: 'Rembrandt, Rubens, Turner, Monet and Manet, in a small, high-quality sequence.' },
    { n: 'The garden',
      d: 'Seven and a half hectares with lakes and ducks, free to enter, and used by Lisboetas rather than visitors.' },
    { n: 'The Egyptian collection',
      d: 'Including a bronze cat and a Middle Kingdom head, which open the museum chronologically.' },
    { n: 'The modern collection',
      d: 'In a separate building across the garden, on twentieth-century Portuguese art, including Amadeo de Souza-Cardoso.' }
  ],
  when: 'Year round. Closed Tuesdays. Free on Sunday afternoons.',
  stay: 'Three hours.',
  move: 'Metro to São Sebastião or Praça de Espanha.',
  eat: 'The museum café opens onto the garden and is good.'
},

'LIS-torre-de-belem': {
  intro: [
    'The Torre de Belém was built between 1514 and 1520 as a fort to guard the mouth of the Tagus, originally standing on an island in the river, and the shore has since silted up round it so that it is now reached by a short causeway from the bank.',
    'It is the most ornamented military building in Portugal: a bastion with sixteen gun positions and a four-storey tower above it, covered in Manueline carving including rope mouldings, armillary spheres and the cross of the Order of Christ, with a loggia in Venetian style on the river side.',
    'On one of the western corbels is carved a rhinoceros, which is the first known European depiction of one from life: an Indian rhinoceros sent to Manuel I in 1515, which he forwarded as a gift to the Pope and which drowned on the voyage. Dürer’s famous woodcut was made from a description of that same animal.'
  ],
  see: [
    { n: 'The rhinoceros corbel',
      d: 'On the western side, the first European carving of a rhinoceros from life, from the animal sent to Manuel I in 1515.' },
    { n: 'The bastion',
      d: 'Sixteen gun positions at water level, with the terrace above and a Manueline sentry box at each corner.' },
    { n: 'The loggia',
      d: 'Venetian in style on the river face, which is unexpected on a fort and is the building’s best feature.' },
    { n: 'The Virgin of Safe Homecoming',
      d: 'A statue on the river side facing out, placed for the ships leaving and returning.' },
    { n: 'The terrace',
      d: 'Up a narrow spiral with traffic control at the top, with the Tagus and the bridge from it.' },
    { n: 'The dungeon',
      d: 'At the base of the bastion, below the waterline, which was used as a political prison in the nineteenth century.' }
  ],
  when: 'Year round. Closed Mondays. Go at opening; the staircase is single-file and the queue is slow.',
  stay: 'An hour.',
  move: 'Tram 15 or train to Belém, then a ten-minute walk west along the river.',
  eat: 'Nothing at the tower. Belém behind it.'
},

'LIS-bairro-alto': {
  intro: [
    'The Bairro Alto was laid out in the sixteenth century on the hill west of the Baixa, on a grid, which makes it the earliest planned expansion of Lisbon. It was a quarter of artisans and then of newspapers and printing, and from the 1980s it became the centre of Lisbon nightlife.',
    'That means two different districts depending on the hour. By day it is quiet, residential and faintly shabby, with washing across the streets and shops that have not changed in decades. After ten it fills with people drinking in the street outside bars too small to hold them, which is the particular Bairro Alto arrangement.',
    'It also has fado houses, which are older than the bars and work on a different rhythm: a late dinner, singing from around nine or ten, and silence expected during each song. Up the hill at Príncipe Real the squares and the botanical garden are a quieter alternative.'
  ],
  see: [
    { n: 'The street drinking',
      d: 'After ten, with bars too small to hold their customers, which is the quarter’s whole social form.' },
    { n: 'Miradouro de São Pedro de Alcântara',
      d: 'Looking across to the castle and over the Baixa, with a kiosk and a tiled map of what you are seeing.' },
    { n: 'The fado houses',
      d: 'Older than the bars, with dinner and singing from nine, and silence expected while anyone is singing.' },
    { n: 'Elevador da Glória',
      d: 'A funicular of 1885 up from the Avenida da Liberdade, which saves a steep climb.' },
    { n: 'Príncipe Real',
      d: 'Up the hill: a square with a vast cedar trained into a canopy, independent shops and the botanical garden.' },
    { n: 'Igreja de São Roque',
      d: 'Plain outside, and inside the most expensive chapel ever built, assembled in Rome and shipped here in pieces.' }
  ],
  when: 'Year round. Thursday to Saturday nights for the bars. The quarter is a different place before eight.',
  stay: 'An evening.',
  move: 'The Glória funicular or the Santa Justa lift. Metro to Baixa-Chiado and walk up.',
  eat: 'Small restaurants in the grid, petiscos rather than full meals, and the ginjinha afterwards.'
},

'LIS-castelo-sao-jorge': {
  intro: [
    'The Castelo de São Jorge stands on the highest hill in Lisbon, fortified since at least the Iron Age, held by Romans, Visigoths and then the Moors, who built most of what stands. Afonso Henriques took it in October 1147 with the help of a passing crusader fleet, which is the founding moment of Portugal as a kingdom.',
    'It was the royal palace until the sixteenth century, then a barracks and a prison, and was damaged in 1755 and heavily restored in the 1930s under Salazar as a national monument, which means a good deal of what visitors walk on is twentieth century. The Moorish and medieval foundations underneath are genuine.',
    'The site is worth it for the position: the whole city, the Tagus, the bridge and the far bank from the battlements, and an archaeological area with an Iron Age house, a Moorish quarter and the remains of the royal palace excavated at one spot in section.'
  ],
  see: [
    { n: 'The battlements',
      d: 'Eleven towers walkable, with the whole city and the Tagus below, which is the best panorama in Lisbon.' },
    { n: 'The archaeological site',
      d: 'Iron Age, Moorish and medieval layers excavated in one place, which is a short and well-explained visit.' },
    { n: 'The camera obscura',
      d: 'In the Tower of Ulysses, projecting a live image of the city with commentary, which is genuinely good.' },
    { n: 'The peacocks',
      d: 'Loose in the grounds, loud, and entirely unbothered by visitors.' },
    { n: 'The 1147 siege',
      d: 'Explained in the permanent display, including the role of the English and Flemish crusader fleet.' },
    { n: 'The approach',
      d: 'Up through Alfama or Mouraria on foot, or the 737 bus, because the hill is steep from every direction.' }
  ],
  when: 'Year round. First thing or late afternoon for the light and smaller queues.',
  stay: 'Two hours.',
  move: 'Bus 737 from Praça da Figueira, or tram 28 and a walk up.',
  eat: 'A café in the grounds. Better food down in Alfama or Mouraria.'
},

'LIS-azulejo-museum': {
  intro: [
    'The Museu Nacional do Azulejo is in the Convento da Madre de Deus, founded in 1509, and it covers five centuries of Portuguese tile from the Moorish-influenced geometric work of the fifteenth century through the blue and white baroque panels to art nouveau and the modern metro commissions.',
    'The azulejo matters in Portugal in a way it does not elsewhere in Europe. It was used on building exteriors at scale, for insulation and waterproofing as much as decoration, and after 1755 it became the standard cladding for the rebuilt city, which is why Lisbon looks the way it does.',
    'The single most remarkable object is a panel twenty-three metres long showing Lisbon from the river as it was before the earthquake, made around 1700, which is the most detailed record of the pre-1755 city in existence. The convent church beside it is covered floor to ceiling in gilt woodwork and painting.'
  ],
  see: [
    { n: 'The Great View of Lisbon',
      d: 'A twenty-three metre panel of the city from the river around 1700, the best record of the pre-earthquake city.' },
    { n: 'The convent church',
      d: 'Gilt woodwork, painting and tile floor to ceiling, which is among the most elaborate interiors in Lisbon.' },
    { n: 'The chronological galleries',
      d: 'Five centuries from Moorish geometry through baroque blue and white to the metro commissions.' },
    { n: 'The Manueline cloister',
      d: 'Small, early sixteenth century, which is the oldest part of the building.' },
    { n: 'The production displays',
      d: 'How tiles were made, glazed and fired, which explains a great deal about what you see on the streets.' },
    { n: 'The café',
      d: 'In the old convent kitchen, tiled with game and food scenes, which is a pleasant end to the visit.' }
  ],
  when: 'Year round. Closed Mondays.',
  stay: 'Two hours.',
  move: 'Bus 794 or 718 from the centre, fifteen minutes east along the river. It is further out than most visitors expect.',
  eat: 'The museum café in the old kitchen.'
},

'LIS-tram-28': {
  intro: [
    'Tram 28 runs from Martim Moniz to Campo de Ourique through Graça, Alfama, the Baixa, Chiado, Estrela and Prazeres, on a route that climbs, descends and turns through streets built long before trams existed, which is why it uses the small Remodelado cars of the 1930s rather than anything modern.',
    'Those cars are still in service because nothing newer fits: the curves are too tight and the gradients too steep for a modern articulated vehicle. They are wooden inside with brass fittings, and the driver works the brake by hand on the descents.',
    'It is also the most crowded public transport in Lisbon, with queues at Martim Moniz and pickpockets working the standing passengers. The practical advice is to board at a middle stop going the other way, or ride the 12, which covers a shorter loop of the same hills with a fraction of the traffic.'
  ],
  see: [
    { n: 'The Remodelado cars',
      d: '1930s wooden trams, still in service because nothing modern fits the curves and gradients.' },
    { n: 'The Graça and Alfama section',
      d: 'The best stretch, climbing and turning through lanes with centimetres to spare on either side.' },
    { n: 'Miradouro da Senhora do Monte',
      d: 'A short walk from the Graça stops, the highest viewpoint in the city, and usually quiet.' },
    { n: 'Basílica da Estrela',
      d: 'On the western half of the route, with a dome climbable for a view over the Jardim da Estrela opposite.' },
    { n: 'Cemitério dos Prazeres',
      d: 'At the western terminus: a city of family mausoleums laid out in streets, which is remarkable and empty.' },
    { n: 'The alternative',
      d: 'Tram 12 covers a shorter loop of the same hills with far fewer people, and the 24 goes to Campolide.' }
  ],
  when: 'Year round. First trams of the morning, around six, are the only time it is not full.',
  stay: 'Forty minutes end to end.',
  move: 'Board at a middle stop rather than Martim Moniz. A Viva Viagem card is cheaper than paying the driver.',
  eat: 'Campo de Ourique market at the western end, which is a good and far less crowded food hall.'
},

'LIS-lx-factory': {
  intro: [
    'LX Factory occupies a nineteenth-century thread and textile complex under the 25 de Abril bridge at Alcântara, abandoned in the 1990s and reopened from 2008 as a set of studios, shops, restaurants and offices without much of the industrial fabric being tidied away.',
    'The anchor is Ler Devagar, a bookshop in the old printing hall with shelves running three storeys up the walls, a suspended bicycle sculpture and a printing press still in place. It is the kind of space that gets photographed constantly and is still a working bookshop.',
    'The complex has a Sunday market, a rooftop bar with the bridge directly overhead, and a good number of restaurants. It has become commercial enough to annoy people who knew it in 2010, which is the standard trajectory, and it is still the best single stop in the western part of the city.'
  ],
  see: [
    { n: 'Ler Devagar',
      d: 'A bookshop in the old printing hall with three storeys of shelving and the press still in place.' },
    { n: 'The Sunday market',
      d: 'Through the complex, with crafts, records, vintage clothes and food stalls.' },
    { n: 'Rio Maravilha',
      d: 'A rooftop bar with the 25 de Abril bridge directly overhead and the Tagus below.' },
    { n: 'The street art',
      d: 'Across the buildings and the walls, including large commissioned pieces on the surrounding streets.' },
    { n: 'The restaurants',
      d: 'A dozen or so at every level, from petiscos to full dining rooms, most of them good.' },
    { n: 'The bridge',
      d: 'Directly above, with the Pilar 7 experience inside one pier, which goes out onto the deck structure.' }
  ],
  when: 'Year round. Sunday for the market. Evenings for the bars and restaurants.',
  stay: 'An afternoon and evening.',
  move: 'Tram 15 or the train to Alcântara-Mar. Ten minutes from Belém.',
  eat: 'Pick from the restaurants in the complex, several of which are among the better places in Lisbon.'
},

'LIS-parque-das-nacoes': {
  intro: [
    'Parque das Nações is the site of Expo 98, built on a hundred and forty hectares of oil depots, slaughterhouses and landfill on the eastern waterfront, and it was the largest single piece of urban regeneration in Portuguese history. It is now a residential and business district with the Expo buildings repurposed.',
    'The Oceanário is the main attraction and is among the best aquariums in Europe, built round a single central tank of five million litres representing the open ocean, with four habitats arranged round it so that the same tank is seen from the Atlantic, Antarctic, Pacific and Indian Ocean sides.',
    'Calatrava’s Oriente station, the Vasco da Gama bridge at seventeen kilometres, which is the longest in Europe, and a cable car along the waterfront are the other pieces. The architecture is a snapshot of late 1990s ambition, and parts of it have worn better than others.'
  ],
  see: [
    { n: 'Oceanário de Lisboa',
      d: 'Built round a five million litre central tank seen from four habitat sides, and among the best in Europe.' },
    { n: 'Gare do Oriente',
      d: 'Calatrava’s station, a forest of steel and glass palms over the platforms.' },
    { n: 'The cable car',
      d: 'A kilometre along the waterfront at thirty metres, with the bridge and the Tagus estuary.' },
    { n: 'Ponte Vasco da Gama',
      d: 'Seventeen kilometres across the Tagus, the longest bridge in Europe, visible the length of the park.' },
    { n: 'Pavilhão do Conhecimento',
      d: 'A hands-on science centre in an Expo pavilion, which is the best in Portugal for children.' },
    { n: 'The waterfront walk',
      d: 'Several kilometres along the river with the Expo gardens and the volcanic fountain.' }
  ],
  when: 'Year round. Book the Oceanário online; the queue is long in summer.',
  stay: 'Half a day.',
  move: 'Metro to Oriente, twenty minutes from the centre.',
  eat: 'A long row of waterfront restaurants, which are reliable rather than exciting.'
},

'LIS-time-out-market': {
  intro: [
    'The Mercado da Ribeira has been Lisbon’s main produce market since 1892, and in 2014 Time Out took over half of it and installed around forty stalls run by named Lisbon chefs and food businesses, with communal tables in the middle. It worked, and the model has since been exported to a dozen cities.',
    'What it does well is let you eat at several good kitchens in one sitting without booking any of them: a Henrique Sá Pessoa dish, a Marlene Vieira dish, Manteigaria pastéis, Garrafeira Nacional wine, and the Azorean beef from a stall run by a butcher. The quality is genuinely high for a food hall.',
    'The other half of the building is still the working fruit, vegetable and fish market, open in the mornings, which most visitors to the food hall never walk into. It is worth the ten minutes, and the flower sellers at the entrance have been there for generations.'
  ],
  see: [
    { n: 'The food stalls',
      d: 'Around forty run by named Lisbon chefs and food businesses, with no bookings and communal seating.' },
    { n: 'The produce market',
      d: 'The other half of the 1892 building, still a working fruit, vegetable and fish market in the mornings.' },
    { n: 'Manteigaria',
      d: 'A pastel de nata stall that is among the best in the city, and a serious rival to Belém.' },
    { n: 'Garrafeira Nacional',
      d: 'A wine stall with a serious Portuguese list by the glass, including Madeira and old ports.' },
    { n: 'The Azorean beef',
      d: 'From a butcher’s stall grilling to order, which is the best single thing in the hall.' },
    { n: 'The timing',
      d: 'It is extremely busy from one to three and from eight to ten. Either side of those, seats are findable.' }
  ],
  when: 'Year round. Avoid the peak lunch and dinner hours if you want to sit down.',
  stay: 'An hour and a half.',
  move: 'Train or tram 15 to Cais do Sodré, or metro to Baixa-Chiado and walk down.',
  eat: 'That is the point. Go hungry and order from three stalls rather than one.'
},

'LIS-cristo-rei': {
  intro: [
    'The Cristo Rei stands on the Almada bank of the Tagus, a twenty-eight metre figure on an eighty-two metre portico, finished in 1959. It was built as a thanksgiving for Portugal having stayed out of the Second World War, on a vow made by the Portuguese bishops in 1940, and it was modelled on the Rio statue.',
    'A lift goes up the portico to a platform at eighty-two metres, from which the view takes in the whole of Lisbon across the water, the 25 de Abril bridge immediately alongside, and the Tagus estuary. It is the best place to understand the city’s geography, because you are looking at it from outside.',
    'Almada below is an ordinary Portuguese town rather than a sight, and its appeal is the ferry: ten minutes across from Cais do Sodré to Cacilhas, where a row of fish restaurants faces Lisbon across the water and serves what the Lisbon waterfront charges twice as much for.'
  ],
  see: [
    { n: 'The viewing platform',
      d: 'Eighty-two metres up by lift, with the whole of Lisbon across the river and the bridge alongside.' },
    { n: 'The ferry crossing',
      d: 'Ten minutes from Cais do Sodré to Cacilhas, which is the best cheap boat ride in the city.' },
    { n: 'Cacilhas',
      d: 'A row of fish restaurants facing Lisbon across the water, at half the price of the other bank.' },
    { n: 'The 25 de Abril bridge',
      d: 'Immediately beside the statue, two point two kilometres, built in 1966 and renamed after the 1974 revolution.' },
    { n: 'Boca do Vento',
      d: 'A lift down the Almada cliff to the riverside, with a walk along the old shipyard front.' },
    { n: 'The sunset',
      d: 'From the platform or from Cacilhas, with the light going behind the city rather than behind you.' }
  ],
  when: 'Year round. Late afternoon for the light on Lisbon.',
  stay: 'Three hours including the ferry.',
  move: 'Ferry from Cais do Sodré to Cacilhas, then the 101 bus up to the statue.',
  eat: 'The Cacilhas fish restaurants on the way back, which are the real reason to cross.'
},

'SIN-pena-palace': {
  intro: [
    'The Palácio da Pena was built between 1842 and 1854 for Ferdinand of Saxe-Coburg, consort of Queen Maria II, on the ruins of a monastery destroyed in the 1755 earthquake, and it is the first Romantic revival palace in Europe, predating Neuschwanstein by two decades.',
    'It is painted red, yellow and tiled, with Moorish arches, Manueline window surrounds, a Gothic cloister from the original monastery, a drawbridge that was never meant to work and a Triton over the main doorway representing the creation of the world. The stylistic mixture is deliberate rather than confused.',
    'The park round it is two hundred hectares planted by Ferdinand with species from across the Portuguese empire and beyond: tree ferns from Australia and New Zealand, North American sequoias, Chinese ginkgo, laid out as a Romantic landscape with paths, lakes and follies, and far quieter than the palace itself.'
  ],
  see: [
    { n: 'The exterior',
      d: 'Red and yellow with Moorish, Manueline and Gothic elements, which is the first Romantic revival palace in Europe.' },
    { n: 'The Triton',
      d: 'A half-fish, half-man figure over the main doorway holding up a window, representing the creation of the world.' },
    { n: 'The interiors',
      d: 'Kept as the royal family left them in 1910, which makes them unusually complete for a palace of this kind.' },
    { n: 'The Manueline cloister',
      d: 'From the original monastery, tiled, which survived the 1755 earthquake and was kept inside the new building.' },
    { n: 'The park',
      d: 'Two hundred hectares of imperial plant collecting, with tree ferns, sequoias and the Cruz Alta high point.' },
    { n: 'The Chalet da Condessa d’Edla',
      d: 'Ferdinand’s second wife’s Alpine chalet in the park, with cork-clad walls, and almost nobody visits it.' }
  ],
  when: 'Year round. Book a timed entry online; the palace is capacity-limited and the queue without one is hours.',
  stay: 'Three hours with the park.',
  move: 'Bus 434 from Sintra station, or a long uphill walk. Parking at the palace is effectively impossible.',
  eat: 'A café at the palace. Sintra town for anything better.'
},

'SIN-quinta-da-regaleira': {
  intro: [
    'The Quinta da Regaleira was built between 1904 and 1910 for António Augusto Carvalho Monteiro, a Brazilian-born collector of enormous wealth, to a design by the Italian architect Luigi Manini, and it is an esoteric programme laid out as a four-hectare garden.',
    'The symbolism is Masonic, Templar, Rosicrucian and alchemical, and it is not decorative. The Initiation Well is a nine-storey spiral staircase going twenty-seven metres down into the ground, with each level understood as a stage of descent, connected at the bottom to a tunnel system that emerges behind a waterfall.',
    'The house itself is Manueline revival with gargoyles and turrets, and the garden holds grottoes, a chapel with inlaid floors, towers, lakes and a second inverted well. It is a great deal more interesting than the palaces above it and has fewer visitors.'
  ],
  see: [
    { n: 'The Initiation Well',
      d: 'Nine storeys and twenty-seven metres down a spiral staircase, with Masonic symbolism at each level.' },
    { n: 'The tunnel system',
      d: 'From the bottom of the well, through grottoes, emerging behind a waterfall and across stepping stones.' },
    { n: 'The chapel',
      d: 'With an inlaid floor of the Order of Christ cross, frescoes and a crypt below.' },
    { n: 'The palace',
      d: 'Manueline revival with gargoyles and turrets, with rooms open on the ground and first floors.' },
    { n: 'The Unfinished Well',
      d: 'A second, smaller spiral well, straighter and emptier, which most visitors miss.' },
    { n: 'The Regaleira Tower',
      d: 'At the top of the garden, climbable, with Pena and the Moorish castle opposite.' }
  ],
  when: 'Year round. First thing in the morning; the Initiation Well becomes a queue by midday.',
  stay: 'Two and a half hours.',
  move: 'A ten-minute walk uphill from Sintra town centre, or the 435 bus.',
  eat: 'Sintra town, ten minutes down the hill.'
},

'SIN-sintra-town': {
  intro: [
    'Sintra sits in a damp microclimate on the north side of a granite massif twenty-five kilometres from Lisbon, and that climate, which produces mist, heavy vegetation and ten degrees less than the city in August, is why Portuguese royalty summered here for five hundred years and why the English Romantics wrote about it.',
    'Byron called it a glorious Eden in 1809 and the comparison stuck, which drew a generation of foreign residents who built the palaces and gardens on the hills: Pena, Monserrate, Regaleira, Seteais. The whole cultural landscape is UNESCO-listed.',
    'The town is extremely crowded. Around three million visitors a year pass through a village centre of a few streets with one narrow road up the hill, and the practical advice is to arrive on the first train, walk rather than drive, and book every palace ticket before you go.'
  ],
  see: [
    { n: 'The Palácio Nacional',
      d: 'In the town centre, with two conical kitchen chimneys thirty-three metres high, and the oldest surviving royal palace in Portugal.' },
    { n: 'The historic centre',
      d: 'A few streets of tiled houses round the palace, which is small and should be walked before the coaches arrive.' },
    { n: 'The queijadas and travesseiros',
      d: 'Cheese tarts and almond pastries, from Piriquita and Casa do Preto, which are the local specialities.' },
    { n: 'Palácio de Seteais',
      d: 'An eighteenth-century palace, now a hotel, whose gardens and terrace can be walked into.' },
    { n: 'The walk up',
      d: 'The Santa Maria path from the town to the Moorish castle and Pena, through the woods, which takes an hour.' },
    { n: 'The practical plan',
      d: 'First train, tickets bought in advance, bus 434 one way and walk down. Driving here is a mistake.' }
  ],
  when: 'Year round. April to June and September to October. Arrive before nine in any season.',
  stay: 'Two days to do the palaces properly, or one very long one.',
  move: 'Forty minutes by train from Lisbon Rossio. The 434 and 435 buses loop the palaces.',
  eat: 'Queijadas and travesseiros from the old pastry shops, and the restaurants off the main square.'
},

'SIN-cabo-da-roca': {
  intro: [
    'Cabo da Roca is the westernmost point of continental Europe, at nine degrees thirty minutes west, on a cliff a hundred and forty-four metres above the Atlantic with a lighthouse of 1772 on it, which was the first purpose-built lighthouse in Portugal.',
    'Camões wrote of it as the place where the land ends and the sea begins, and the line is carved on a monument at the point. There is a lighthouse, a visitor centre that issues certificates, a car park and a very great deal of wind, which on this coast is constant and in winter is dangerous near the edge.',
    'The better experience is the coast either side. The path north towards Praia da Ursa, a beach reached down a steep unmarked scramble with sea stacks offshore, and south along the cliffs towards Guincho, gives the same coast without the car park, and both are usually empty.'
  ],
  see: [
    { n: 'The point',
      d: 'A hundred and forty-four metres of cliff at the westernmost edge of continental Europe, with the Camões line carved on it.' },
    { n: 'The lighthouse',
      d: 'From 1772, the first purpose-built one in Portugal, still operating, with the keeper’s houses round it.' },
    { n: 'Praia da Ursa',
      d: 'North, down a steep unmarked scramble, with sea stacks offshore, and among the most dramatic beaches in Portugal.' },
    { n: 'The cliff path',
      d: 'North and south from the point, which gives the same coast without the coach park, and is almost always empty.' },
    { n: 'The sunset',
      d: 'Straight into the Atlantic with nothing between here and America, which is what most people come for.' },
    { n: 'The wind',
      d: 'Constant, and strong enough in winter to be a real hazard near the edge. Stay behind the walls.' }
  ],
  when: 'Year round. Late afternoon for the light. Take more clothing than the temperature suggests.',
  stay: 'An hour and a half, longer with the cliff walk.',
  move: 'Bus 403 from Sintra or Cascais. By car from either in half an hour.',
  eat: 'A café at the point. Azenhas do Mar or Cascais for anything proper.'
},

'SIN-cascais': {
  intro: [
    'Cascais was a fishing town that became the Portuguese royal summer residence in 1870, when King Luís made the citadel his seaside palace, and the aristocracy and then the diplomatic set followed. It is thirty minutes from Lisbon by a coastal railway that runs beside the water most of the way.',
    'During the Second World War, with Portugal neutral, Cascais and nearby Estoril filled with exiled European royalty, refugees waiting for visas and intelligence agents of every side drinking in the same casino, which Ian Fleming visited and which fed into Casino Royale.',
    'It now has a marina, three small town beaches, a pedestrianised centre of tiled houses, and the Boca do Inferno sea cave a short walk west. The Guincho beach and the Sintra-Cascais natural park are immediately north, and the coastal cycle path runs the whole way.'
  ],
  see: [
    { n: 'The old town',
      d: 'Pedestrianised, tiled, with the fish market and the Casa de Santa Maria and Museu Condes de Castro Guimarães on the sea.' },
    { n: 'Boca do Inferno',
      d: 'A collapsed sea cave fifteen minutes west along the coast, which performs best in a winter swell.' },
    { n: 'The citadel',
      d: 'The royal summer palace in the sixteenth-century fort, now partly a hotel with an art district inside the walls.' },
    { n: 'The coastal cycle path',
      d: 'From Cascais to Guincho and on towards the Sintra coast, flat, beside the sea the whole way.' },
    { n: 'Estoril casino',
      d: 'The largest in Europe when built, full of spies and exiles in the 1940s, and Fleming’s model for Casino Royale.' },
    { n: 'The Lisbon train',
      d: 'Thirty minutes along the water from Cais do Sodré, which is one of the best commuter rides anywhere.' }
  ],
  when: 'May to October for the beaches. The town works year round.',
  stay: 'Two nights, or a day trip from Lisbon.',
  move: 'Forty minutes by train from Lisbon Cais do Sodré, which runs beside the water.',
  eat: 'Fish and shellfish, with the Cascais market restaurants and the places behind the main square.'
},

'SIN-ericeira': {
  intro: [
    'Ericeira is a whitewashed fishing town on a cliff north of Sintra, and in 2011 it became the first World Surfing Reserve in Europe, which recognises four kilometres of coast holding seven world-class reef breaks within walking distance of each other.',
    'Those breaks include Ribeira d’Ilhas, which has hosted world championship events since 1985, Coxos, which is widely regarded as the best right-hand point in Europe and is not a beginner’s wave, and Pedra Branca and Reef, which are serious. São Lourenço further north is a big-wave reef.',
    'The town itself has stayed a town rather than becoming a resort: a square, a fish market, restaurants along the cliff and a working harbour where the boats are hauled up the slipway. The Mafra palace is fifteen minutes inland and Lisbon is an hour south.'
  ],
  see: [
    { n: 'Ribeira d’Ilhas',
      d: 'A right-hand point that has hosted world championship events since 1985, and the most accessible of the breaks.' },
    { n: 'Coxos',
      d: 'Widely held to be the best right point in Europe, over a shallow reef, and not for intermediates.' },
    { n: 'The World Surfing Reserve',
      d: 'Four kilometres with seven world-class breaks, the first such reserve in Europe, designated in 2011.' },
    { n: 'The old town',
      d: 'Whitewashed with blue trim on a cliff, with a square, a fish market and the harbour slipway below.' },
    { n: 'Praia dos Pescadores',
      d: 'The town beach in a cove below the cliff, which is sheltered and swimmable when the reefs are not.' },
    { n: 'The surf schools',
      d: 'Several in town working the gentler beaches, which is how most visitors start here.' }
  ],
  when: 'September to April for the serious swell. June to August for warmer water and smaller waves.',
  stay: 'Three nights.',
  move: 'An hour by bus from Lisbon Campo Grande, or by car from Sintra in half an hour.',
  eat: 'Fish and shellfish on the cliff, and the Ericeira ouriços, which are sea urchins eaten in season.'
},

'SIN-palacio-nacional': {
  intro: [
    'The Palácio Nacional de Sintra is the oldest surviving royal palace in Portugal, used by the crown more or less continuously from the fourteenth century to 1910, and it grew by accretion rather than to a plan, which is why the rooms are of every period and the layout makes no sense.',
    'The two conical chimneys over the kitchen are thirty-three metres high and are the building’s emblem, visible from the whole town. They served open fires large enough to roast for a court, and standing underneath them looking up is the best thing in the palace.',
    'The tiles are the other reason to come: some of the oldest azulejos in Portugal, including fifteenth-century Moorish geometric work from Seville in the Sala dos Árabes. The Sala dos Brasões has eighteenth-century tiling under a ceiling of seventy-two noble coats of arms.'
  ],
  see: [
    { n: 'The kitchen chimneys',
      d: 'Thirty-three metres over open fires, with the roasting spits still in place, and best seen from directly underneath.' },
    { n: 'Sala dos Brasões',
      d: 'Seventy-two noble coats of arms on a domed ceiling over blue and white hunting scenes in tile.' },
    { n: 'Sala dos Cisnes',
      d: 'Twenty-seven swans painted on the ceiling panels, each wearing a different collar.' },
    { n: 'Sala das Pegas',
      d: 'A hundred and thirty-six magpies on the ceiling, reportedly a king’s comment on court gossip.' },
    { n: 'The Moorish tiles',
      d: 'Fifteenth-century geometric azulejos from Seville, among the oldest in Portugal, in the Arab room.' },
    { n: 'The chapel',
      d: 'Fourteenth century with a mudéjar ceiling and an original tiled floor.' }
  ],
  when: 'Year round. Quieter than Pena at most hours, which makes it a good first stop.',
  stay: 'An hour and a half.',
  move: 'In the centre of Sintra town, a ten-minute walk from the station.',
  eat: 'Piriquita for queijadas and travesseiros, two minutes away.'
},

'SIN-praia-do-guincho': {
  intro: [
    'Guincho is a beach of about eight hundred metres at the western end of the Cascais coast, inside the Sintra-Cascais natural park, backed by dunes with the Serra de Sintra behind it and Cabo da Roca visible up the coast. The Atlantic arrives here without obstruction.',
    'That means wind and swell. Guincho is a world-class windsurfing and kitesurfing spot, which has hosted world championship events, because the summer nortada blows reliably in the afternoon at twenty to thirty knots, and it is a serious surf beach in winter. The water is cold, the currents are strong and the swimming is for confident swimmers only.',
    'It also has a dune system and a pine and juniper landscape behind it that is protected, with boardwalks, and the Boca do Inferno and Cascais are ten minutes south on a coastal cycle path. On Her Majesty’s Secret Service was partly filmed on the beach and the road above it.'
  ],
  see: [
    { n: 'The afternoon nortada',
      d: 'Twenty to thirty knots most summer afternoons, which makes this a championship windsurfing and kiting beach.' },
    { n: 'The winter surf',
      d: 'Serious Atlantic swell from October to March, with strong currents and nothing sheltering the beach.' },
    { n: 'The dunes',
      d: 'A protected system with boardwalks behind the sand, with juniper and pine landscape beyond.' },
    { n: 'The view north',
      d: 'Cabo da Roca and the Sintra massif up the coast, which is the best thing about the position.' },
    { n: 'The cycle path',
      d: 'Ten minutes to Cascais along the coast, flat and beside the water.' },
    { n: 'The swimming warning',
      d: 'Cold water, strong rip currents and no shelter. Lifeguards in summer only, and worth paying attention to.' }
  ],
  when: 'June to September for the wind, October to March for the surf. The water is cold in every month.',
  stay: 'A day.',
  move: 'Fifteen minutes by car or bicycle from Cascais. Buses in summer.',
  eat: 'Two or three restaurants above the beach, including a well-known fish one, all pricier than Cascais.'
},

'SIN-arrabida': {
  intro: [
    'The Serra da Arrábida is a limestone ridge running east to west along the coast south of Lisbon, dropping five hundred metres straight into the sea on the southern side, and because it faces south and is sheltered from the Atlantic, the water in the coves below is calm and clear in a way nothing on the exposed coast is.',
    'The beaches, Galapinhos, Galapos, Figueirinha and Portinho da Arrábida, are the best swimming near Lisbon by a wide margin: turquoise water, limestone cliffs and pine down to the sand. Access is restricted in summer, with the road closed to private cars from July to mid-September and a shuttle running instead.',
    'The ridge road from Setúbal to Sesimbra gives the whole coast from above, and the vegetation is Mediterranean maquis of a type that barely survives elsewhere in Portugal. The Convento da Arrábida, a sixteenth-century Franciscan house on the slope, can be visited by appointment.'
  ],
  see: [
    { n: 'Praia dos Galapinhos',
      d: 'Reached on foot down a steep path, with turquoise water under limestone cliffs, and often voted the best in Europe.' },
    { n: 'Portinho da Arrábida',
      d: 'A cove with a fort, a sea cave and the clearest water on the coast, with a handful of restaurants.' },
    { n: 'The ridge road',
      d: 'From Setúbal to Sesimbra along the top, with the whole southern coast five hundred metres below.' },
    { n: 'Convento da Arrábida',
      d: 'A sixteenth-century Franciscan house terraced into the slope, visited by appointment only.' },
    { n: 'The dolphins',
      d: 'A resident bottlenose population in the Sado estuary off Setúbal, with boat trips from the town.' },
    { n: 'The summer access rules',
      d: 'The road closes to private cars from July to mid-September, with a shuttle from Setúbal instead.' }
  ],
  when: 'May to June and September to October. July and August mean the shuttle and full beaches.',
  stay: 'A day or two, based at Setúbal or Sesimbra.',
  move: 'By car outside the summer restriction, otherwise the shuttle from Setúbal. An hour from Lisbon.',
  eat: 'Setúbal for fried cuttlefish, which is the local dish, and Sesimbra for fish. Moscatel de Setúbal with it.'
},

'SIN-castelo-dos-mouros': {
  intro: [
    'The Castelo dos Mouros was built by the Moors in the eighth or ninth century on a granite ridge above Sintra, taken by Afonso Henriques in 1147 after the fall of Lisbon, and then abandoned once the frontier moved south and there was nothing left to defend.',
    'It is a ruin and is more interesting for that. The curtain wall runs along the ridge with towers on the high points, the whole circuit is walkable, and there is nothing restored between you and a four-hundred-metre drop except a modern handrail. The views are the best in Sintra because you are above Pena rather than inside it.',
    'Ferdinand of Saxe-Coburg had it partly consolidated in the 1840s as a Romantic ruin in the Pena landscape, which is why some of the masonry is nineteenth century. An eleventh-century Moorish granary and a medieval Christian chapel have been excavated inside the walls, with a small interpretation centre.'
  ],
  see: [
    { n: 'The wall circuit',
      d: 'Walkable along the ridge with towers at the high points and the whole coast and Sintra below.' },
    { n: 'The royal tower',
      d: 'The highest point, with Pena, the Atlantic, Lisbon and the Tagus estuary all visible on a clear day.' },
    { n: 'The excavated granary',
      d: 'Eleventh-century Moorish silos inside the walls, with an interpretation centre explaining the occupation.' },
    { n: 'The chapel of São Pedro',
      d: 'A medieval Christian chapel inside the Moorish enceinte, which marks the change of hands in 1147.' },
    { n: 'The approach on foot',
      d: 'The Santa Maria path up from Sintra town through woodland, about forty-five minutes, which is a good walk.' },
    { n: 'The quiet',
      d: 'Far fewer visitors than Pena a few hundred metres away, which makes it the better of the two on a busy day.' }
  ],
  when: 'Year round. Clear weather, since the ridge is often in mist when the town is not.',
  stay: 'An hour and a half.',
  move: 'Bus 434 from Sintra station, or the Santa Maria footpath up from the town.',
  eat: 'Nothing at the castle. Sintra town below.'
},

'SIN-mafra': {
  intro: [
    'The Palácio de Mafra was built between 1717 and 1755 for João V from Brazilian gold, on a vow made in exchange for an heir, and it is the largest royal building in Portugal: around forty thousand square metres, twelve hundred rooms, a basilica, a monastery and a library, employing up to forty-five thousand workers at its peak.',
    'The library is the point. Eighty-eight metres long with rococo bookcases holding around thirty-six thousand volumes from the sixteenth to eighteenth centuries, and a resident colony of bats that are let out at night to eat the insects that would otherwise destroy the bindings. The furniture is covered in sheets each evening because of it.',
    'The basilica has six historical organs, built together as a single instrument for performance in combination, which is unique, and two carillons of ninety-eight bells between them, which were the largest in the world when installed. The hunting park behind it is eight hundred hectares inside a twenty-one kilometre wall.'
  ],
  see: [
    { n: 'The library',
      d: 'Eighty-eight metres, thirty-six thousand volumes, and a bat colony kept to eat the insects that attack the bindings.' },
    { n: 'The six organs',
      d: 'Built as a single instrument to be played in combination, which exists nowhere else, in the basilica.' },
    { n: 'The carillons',
      d: 'Ninety-eight bells in two towers, the largest set in the world when they were installed.' },
    { n: 'The infirmary',
      d: 'The monastic hospital, with cells arranged so that patients could see the altar from their beds.' },
    { n: 'Tapada de Mafra',
      d: 'Eight hundred hectares of walled hunting park behind, with deer, boar and a birds of prey centre.' },
    { n: 'The scale',
      d: 'Twelve hundred rooms, of which the visit covers a fraction, and corridors long enough to lose perspective in.' }
  ],
  when: 'Year round. Closed Tuesdays. Check the organ concert dates, which are occasional and worth timing for.',
  stay: 'Two and a half hours.',
  move: 'An hour by bus from Lisbon Campo Grande, or half an hour by car from Sintra.',
  eat: 'Mafra town for the local bread, which the region is known for. Ericeira is fifteen minutes west for fish.'
},

'SIN-monserrate': {
  intro: [
    'Monserrate was built in 1858 for Francis Cook, an English textile millionaire, on a site that had already housed a neo-Gothic house rented by William Beckford in the 1790s and visited by Byron, who wrote about its ruin in Childe Harold.',
    'The palace is Moorish revival with Indian and Gothic elements, with a central dome over a hall where the plasterwork is carved into interlacing arabesques, and a long gallery with a corridor running the length of the building. It was abandoned for most of the twentieth century and has been restored progressively since the 1990s.',
    'The garden is the better half. Thirty-three hectares laid out by William Stockdale with the botanist William Nevill, planted with species from Australia, Mexico, Japan and the Himalaya in geographic groupings, with a tree fern valley, a Mexican garden and a ruined chapel smothered in ficus. It has a fraction of the visitors of Pena.'
  ],
  see: [
    { n: 'The garden',
      d: 'Thirty-three hectares planted in geographic groups, with a tree fern valley and a Mexican garden.' },
    { n: 'The palace hall',
      d: 'Under a central dome with plasterwork carved into interlacing arabesques, which is the finest room in Sintra.' },
    { n: 'The ruined chapel',
      d: 'Deliberately left as a ruin and overgrown with ficus roots, which is the garden’s best single set piece.' },
    { n: 'The tree fern valley',
      d: 'In the damp lower garden, with Australian and New Zealand species that thrive in the Sintra mist.' },
    { n: 'The long gallery',
      d: 'Running the length of the building with tile and plaster decoration and views into the garden.' },
    { n: 'The quiet',
      d: 'Four kilometres from the town and a fraction of Pena’s numbers, which is reason enough to come.' }
  ],
  when: 'Year round. Spring for the garden. Closed on some winter days; check.',
  stay: 'Two and a half hours.',
  move: 'Bus 435 from Sintra station, or a four-kilometre walk from the town.',
  eat: 'A café at the entrance. Sintra town for more.'
},

'ALE-evora': {
  intro: [
    'Évora has been continuously inhabited for over two thousand years and its walled centre is a UNESCO site on the strength of how little has changed: a Roman temple in the middle of the town, a Gothic cathedral, a Moorish street plan in part, and whitewashed houses with yellow trim throughout.',
    'It was the seat of the Portuguese court for long stretches in the fifteenth and sixteenth centuries and a university city from 1559, which is why the architecture is more ambitious than the size of the place suggests. The university cloister and its tiled lecture halls, each tiled with the subject taught in it, are still in use.',
    'The Capela dos Ossos in the church of São Francisco is the thing most visitors remember: a chapel whose walls and pillars are faced with the bones of around five thousand people, exhumed from overcrowded cemeteries in the sixteenth century, with an inscription over the door telling the living that the bones await theirs.'
  ],
  see: [
    { n: 'Capela dos Ossos',
      d: 'Walls and pillars faced with the bones of around five thousand people, with an inscription addressing the visitor.' },
    { n: 'The Roman temple',
      d: 'First century, with fourteen Corinthian columns standing, in the middle of the modern town.' },
    { n: 'The cathedral',
      d: 'Twelfth and thirteenth century, fortified, with a cloister and a roof walk over the town.' },
    { n: 'The university',
      d: 'From 1559, with a cloister and lecture halls each tiled with the subject taught in it, still working.' },
    { n: 'The aqueduct',
      d: 'Sixteenth century, nine kilometres, with houses built into its arches at the edge of the old town.' },
    { n: 'Cromeleque dos Almendres',
      d: 'Fifteen kilometres west: ninety-five standing stones from around 6000 BC, older than Stonehenge.' }
  ],
  when: 'March to June and September to October. The Alentejo summer regularly exceeds forty degrees.',
  stay: 'Two nights.',
  move: 'An hour and a half by train or bus from Lisbon.',
  eat: 'Alentejo cooking: açorda, porco preto, migas, sheep cheese and the Alentejo reds, which are the best in Portugal.'
},

'ALE-costa-vicentina': {
  intro: [
    'The Costa Vicentina is the south-western Atlantic coast of Portugal, protected since 1995 as a natural park running about a hundred kilometres from Sines to Cabo de São Vicente, and it is the least developed coastline in southern Europe: cliffs, dune, scrub and beaches reached down tracks, with almost no building.',
    'The protection is why. Construction has been essentially frozen for thirty years, which means the villages are still villages and the beaches have no infrastructure, and the Atlantic arrives with full force so that the water is cold and the swimming is for strong swimmers in most conditions.',
    'The Rota Vicentina runs the length of it: the Fishermen’s Trail along the clifftops in thirteen stages, which is one of the best coastal walks in Europe, and the Historical Way inland through cork oak and villages. Both are waymarked and can be walked in sections.'
  ],
  see: [
    { n: 'The Fishermen’s Trail',
      d: 'Thirteen stages along the clifftops on sand paths, waymarked, and among the best coast walks in Europe.' },
    { n: 'Praia do Amado and Bordeira',
      d: 'Long surf beaches at the southern end, with schools at Carrapateira and nothing else built.' },
    { n: 'Odeceixe',
      d: 'A beach where a river meets the sea, with fresh water on one side and Atlantic on the other.' },
    { n: 'The storks',
      d: 'Nesting on sea stacks at Cabo Sardão, which is the only place in the world they nest on cliffs over the ocean.' },
    { n: 'Zambujeira do Mar',
      d: 'A clifftop village with a beach below, which is as developed as this coast gets.' },
    { n: 'The water',
      d: 'Cold year round from the Atlantic upwelling, with strong currents and no lifeguards on most beaches.' }
  ],
  when: 'April to June and September to October. The trail is too hot in July and August.',
  stay: 'A week to walk a section, or three nights to drive it.',
  move: 'By car, or on foot. Buses serve the villages but infrequently.',
  eat: 'Percebes, which are goose barnacles picked off the rocks, and the fish in the village restaurants.'
},

'ALE-marvao': {
  intro: [
    'Marvão sits at eight hundred and sixty-five metres on a granite crest in the Serra de São Mamede, nine kilometres from the Spanish border, inside a complete ring of walls with a castle at the western end, and the whole village has around fifty permanent residents.',
    'It has never been taken by assault. The position is the reason: sheer on three sides, with one approach, and a thirteenth-century castle rebuilt in the seventeenth century with a bastioned outer line that made it effectively impregnable with the technology available. The Duke of Wellington called it the key to Portugal.',
    'What there is to do is walk the walls, which takes forty minutes and gives the Alentejo plain on one side and Spanish Extremadura on the other, and then sit in the village, which is granite, whitewashed and almost entirely silent. The Roman town of Ammaia is in the valley below and is being excavated.'
  ],
  see: [
    { n: 'The wall circuit',
      d: 'Complete, walkable in forty minutes, with the Alentejo on one side and Spain on the other.' },
    { n: 'The castle',
      d: 'Thirteenth century with seventeenth-century bastions, never taken by assault, with a cistern inside.' },
    { n: 'The village',
      d: 'Granite and whitewash with around fifty residents, which means it is genuinely quiet after the day visitors leave.' },
    { n: 'Cidade de Ammaia',
      d: 'A Roman town in the valley below, under excavation, with a small museum in a manor house.' },
    { n: 'The Serra de São Mamede',
      d: 'A natural park round the village, with cork oak, chestnut and the best birding in the Alentejo.' },
    { n: 'Castelo de Vide',
      d: 'Twenty minutes away: a hilltop town with the best-preserved medieval Jewish quarter in Portugal.' }
  ],
  when: 'March to June and September to November. The village is cold and often in cloud in winter.',
  stay: 'A night, which is the difference between this and a stop.',
  move: 'By car. The nearest station is Portalegre, twenty minutes away, three and a half hours from Lisbon.',
  eat: 'A handful of restaurants in the village, doing Alentejo mountain food and the São Mamede chestnuts.'
},

'ALE-monsaraz': {
  intro: [
    'Monsaraz is a walled village on a hill above the Guadiana in the eastern Alentejo, with two streets, a castle at one end, whitewashed houses with slate paving and around a hundred residents. It was a Templar possession and a border fortress facing Spain.',
    'Since 2002 it has also overlooked the Alqueva reservoir, the largest artificial lake in western Europe at two hundred and fifty square kilometres, which flooded the valley below and changed the view entirely. The village now stands over water rather than farmland, which the older residents have opinions about.',
    'The Alqueva area was certified in 2011 as the world’s first Starlight Tourism Destination, on the strength of having almost no light pollution, and Monsaraz is the best place in it for the sky. There are observatories, guided night sessions and a great many megalithic sites in the surrounding fields.'
  ],
  see: [
    { n: 'The castle',
      d: 'At the end of the village, with a bullring inside the walls, and the whole Alqueva lake from the ramparts.' },
    { n: 'The night sky',
      d: 'The first certified Starlight Destination in the world, with guided sessions and an observatory nearby.' },
    { n: 'The two streets',
      d: 'Whitewashed with slate paving, which takes twenty minutes to walk end to end and is almost silent at night.' },
    { n: 'Lago Alqueva',
      d: 'Two hundred and fifty square kilometres, the largest artificial lake in western Europe, with boats from Amieira.' },
    { n: 'The Menhir of Outeiro',
      d: 'Five and a half metres, one of the largest standing stones in Iberia, in a field a short drive away.' },
    { n: 'Reguengos and the wine',
      d: 'The Reguengos de Monsaraz appellation, with cooperatives and estates open for tasting.' }
  ],
  when: 'March to June and September to November. Clear moonless nights for the sky.',
  stay: 'A night.',
  move: 'By car from Évora, fifty minutes.',
  eat: 'Three or four restaurants in the village, with Alentejo lamb, sheep cheese and the local reds.'
},

'ALE-comporta': {
  intro: [
    'Comporta is a village behind sixty kilometres of almost unbroken dune beach on the Alentejo coast an hour south of Lisbon, surrounded by rice paddies and cork oak, and until recently it was known for rice and for being empty.',
    'The land was owned almost entirely by the Espírito Santo banking family, which is why it was never developed, and when the bank collapsed in 2014 the estate was broken up and sold. What has been built since is expensive and low-rise under strict rules, with thatched beach restaurants and a reputation as the quiet alternative to the Algarve.',
    'The beaches, Comporta, Pego, Carvalhal and Praia do Carvalhal, are wide, white and backed by dune with no building visible from the sand. The Sado estuary behind has a resident bottlenose dolphin population, flamingos in the salt pans and storks nesting on every pole.'
  ],
  see: [
    { n: 'The beaches',
      d: 'Sixty kilometres of white dune beach with nothing built in sight of the sand.' },
    { n: 'The rice paddies',
      d: 'Behind the dunes, worked since the eighteenth century, with storks nesting on the poles between them.' },
    { n: 'The Sado dolphins',
      d: 'A resident bottlenose population in the estuary, with boat trips from Setúbal and Carrasqueira.' },
    { n: 'Carrasqueira',
      d: 'A fishing village with wooden stilt jetties over the mud, built by hand and genuinely unlike anything else in Portugal.' },
    { n: 'The flamingos',
      d: 'In the Sado salt pans, in numbers through the winter and spring.' },
    { n: 'The beach restaurants',
      d: 'Thatched, on the sand, serving fish and rice dishes, and priced for the clientele that arrives by helicopter.' }
  ],
  when: 'May to October. July and August are busy and expensive by Portuguese standards.',
  stay: 'Three nights.',
  move: 'An hour by car from Lisbon via the Vasco da Gama bridge, or the ferry from Setúbal to Troia.',
  eat: 'Rice dishes with the local rice, fish on the beach, and the Setúbal Moscatel.'
},

'ALE-almendres': {
  intro: [
    'The Cromeleque dos Almendres is a double oval of ninety-five standing stones in a cork oak grove fifteen kilometres west of Évora, erected in phases between roughly 6000 and 4000 BC, which makes it around two thousand years older than Stonehenge and the largest megalithic enclosure on the Iberian peninsula.',
    'It was found in 1964 and the stones were re-erected from where they had fallen, which is worth knowing. The arrangement appears to be astronomical: the axis of the eastern circle aligns with sunrise at the equinoxes, and a separate menhir eight hundred metres away lines up with the enclosure on the midsummer sunrise.',
    'There is no fence, no ticket and usually nobody there. The stones stand in red earth among cork oaks, several with carvings of circles and crescents, and the approach is three kilometres of dirt track. The Anta Grande do Zambujeiro, a dolmen with a chamber six metres high, is nearby.'
  ],
  see: [
    { n: 'The double oval',
      d: 'Ninety-five stones in two linked enclosures, erected between roughly 6000 and 4000 BC, open and unfenced.' },
    { n: 'The carvings',
      d: 'Circles, crescents and wavy lines on several stones, clearest in low morning or evening light.' },
    { n: 'The alignment',
      d: 'The eastern circle’s axis points to equinox sunrise, and the Menhir dos Almendres to midsummer sunrise.' },
    { n: 'The Menhir dos Almendres',
      d: 'A single four-metre stone eight hundred metres away in the oaks, which almost nobody walks to.' },
    { n: 'Anta Grande do Zambujeiro',
      d: 'A dolmen with a chamber six metres high, among the largest in Europe, under a shelter nearby.' },
    { n: 'The setting',
      d: 'Cork oak and red earth with no infrastructure of any kind, which is most of the appeal.' }
  ],
  when: 'Year round. Early morning or late afternoon for the carvings and the light.',
  stay: 'An hour and a half.',
  move: 'By car from Évora, half an hour, with the last three kilometres on dirt track.',
  eat: 'Guadalupe village on the way, or Évora.'
},

'ALE-monsanto': {
  intro: [
    'Monsanto is built among and underneath granite boulders on a hill in the eastern Beira, and the boulders are not decorative: houses use them as walls, roofs and floors, with single rocks weighing many tonnes sitting on top of dwellings or forming one entire side of them.',
    'It was declared the most Portuguese village in Portugal in a 1938 competition under the Estado Novo, which is a title it still trades on, and the effect of the place is genuinely strange: streets that squeeze between rocks, doorways cut into stone, and a silver cockerel trophy on the clock tower from the competition.',
    'A castle at the top, taken from the Moors in the twelfth century and largely ruined by a nineteenth-century powder magazine explosion, gives the whole Beira plain and into Spain. House of the Dragon filmed here in 2021, which has increased the visitor numbers considerably.'
  ],
  see: [
    { n: 'The boulder houses',
      d: 'Dwellings using single granite rocks as walls, roofs and floors, which is the whole reason to come.' },
    { n: 'The castle',
      d: 'At the top, ruined by a powder explosion, with the Beira plain and Spain from the walls.' },
    { n: 'Casa de Uma Só Telha',
      d: 'A house roofed by one enormous slab of granite, which is the most photographed building in the village.' },
    { n: 'The silver cockerel',
      d: 'On the clock tower, from the 1938 most-Portuguese-village competition, which the place still refers to.' },
    { n: 'The Capela de São Miguel',
      d: 'A Romanesque chapel by the castle with rock-cut graves beside it.' },
    { n: 'The walk up',
      d: 'Steep and cobbled from the car park to the castle, which takes half an hour and is the only way.' }
  ],
  when: 'March to June and September to November. The granite holds heat in summer and the village is cold in winter.',
  stay: 'Three hours, or a night to have it after the day visitors.',
  move: 'By car. The nearest station is Castelo Branco, an hour away.',
  eat: 'A few restaurants in the village, doing Beira mountain food and the local cheese.'
},

'ALE-estremoz-borba': {
  intro: [
    'The triangle of Estremoz, Borba and Vila Viçosa sits on one of the largest marble deposits in the world, and around nine per cent of global marble production comes from it. The towns are built from the stone because it was cheaper than brick: pavements, kerbs, doorsteps and whole façades in marble.',
    'The quarries are the sight. They are enormous rectangular pits, some two hundred metres deep, with white and pink terraces cut into them and turquoise water in the bottom of the abandoned ones, and the scale is hard to register until you stand on the rim of one.',
    'Estremoz has a thirteenth-century castle with a marble keep and a Saturday market that is among the best in the Alentejo, including the painted clay figures the town has made since the eighteenth century. Vila Viçosa has the Ducal Palace of the Braganzas, with a hundred-metre marble façade.'
  ],
  see: [
    { n: 'The quarries',
      d: 'Rectangular pits up to two hundred metres deep with white and pink terraces, and turquoise water in the disused ones.' },
    { n: 'Paço Ducal, Vila Viçosa',
      d: 'The Braganza palace with a hundred-metre marble façade, where the family lived before and after the throne.' },
    { n: 'Estremoz castle',
      d: 'Thirteenth century with a marble keep, now partly a pousada, with the town below.' },
    { n: 'The Saturday market',
      d: 'In the Rossio at Estremoz, with produce, antiques and the painted clay figures the town is known for.' },
    { n: 'The bonecos de Estremoz',
      d: 'Painted clay figures made here since the eighteenth century, UNESCO-listed, sold at the market and workshops.' },
    { n: 'The marble streets',
      d: 'Pavements, kerbs and doorsteps in marble throughout all three towns, because it was the cheapest material to hand.' }
  ],
  when: 'March to June and September to November. Saturday for the Estremoz market.',
  stay: 'A night.',
  move: 'By car from Évora, forty-five minutes. Buses from Lisbon and Évora.',
  eat: 'Alentejo food, with the Borba and Redondo wines, which are serious reds.'
},

'ALE-alqueva': {
  intro: [
    'The Alqueva reservoir was filled from 2002 behind a dam on the Guadiana, and at two hundred and fifty square kilometres it is the largest artificial lake in western Europe, built to irrigate a region where drought regularly destroyed the harvest.',
    'Filling it drowned a village, Aldeia da Luz, whose six hundred inhabitants were moved to a new one built for them a few kilometres away, with their houses, church and cemetery reproduced. There is a museum about that, which is unusually honest about what the project cost in human terms.',
    'The lake is now the centre of the Dark Sky Alqueva reserve, the first Starlight Tourism Destination certified anywhere, and has around eleven hundred kilometres of shoreline with houseboats for hire at Amieira, swimming beaches, and the villages of Monsaraz and Mourão above it.'
  ],
  see: [
    { n: 'The night sky',
      d: 'The first certified Starlight Destination in the world, with observatories and guided sessions round the lake.' },
    { n: 'Aldeia da Luz',
      d: 'The replacement village built for the six hundred people whose own was drowned, with a museum about it.' },
    { n: 'The houseboats',
      d: 'For hire at Amieira, with no licence required, which is the best way to spend several days on the lake.' },
    { n: 'The swimming beaches',
      d: 'Monsaraz, Alqueva, Amieira and others, which are inland river beaches with lifeguards in summer.' },
    { n: 'The dam',
      d: 'Ninety-six metres high, with a visitor centre explaining the irrigation scheme it was built for.' },
    { n: 'The shoreline',
      d: 'Around eleven hundred kilometres, mostly empty, with cork oak and olive down to the water.' }
  ],
  when: 'April to October for the water. Moonless nights year round for the sky.',
  stay: 'Two nights, or several on a houseboat.',
  move: 'By car from Évora or Beja. The lake is spread across a large area with no public transport.',
  eat: 'Lake fish and Alentejo food in the villages, with the Reguengos and Vidigueira wines.'
},

'ALE-mertola': {
  intro: [
    'Mértola stands on a bluff above the Guadiana in the southern Alentejo, and it was the head of navigation on the river, which made it a Phoenician, Roman and then Islamic trading port shipping copper from the mines inland down to the Mediterranean.',
    'Its church is a former mosque, and it is the only one in Portugal that still reads as such: a square plan with twelve columns carrying horseshoe arches, and the mihrab still present behind the altar. The town calls itself a museum town, with a dozen small sites covering Roman, Islamic and medieval layers in one ticket.',
    'The Islamic Festival in May, held every two years, fills the town with a market, music and food and is among the better such events in Portugal. Fifteen kilometres north, the Mina de São Domingos is an abandoned copper mine with a village built by a British company and an industrial landscape of red and ochre.'
  ],
  see: [
    { n: 'The mosque-church',
      d: 'The only mosque in Portugal still legible as one, with twelve columns, horseshoe arches and the mihrab.' },
    { n: 'The museum circuit',
      d: 'A dozen small sites on one ticket covering Roman, Islamic and medieval Mértola in the streets where they are.' },
    { n: 'The castle',
      d: 'Above the town, with a keep holding the Islamic collection and the Guadiana below.' },
    { n: 'Mina de São Domingos',
      d: 'An abandoned copper mine fifteen kilometres north, with a British company village and a red industrial landscape.' },
    { n: 'The Islamic Festival',
      d: 'Every two years in May, with a market, music and food, which is one of the better festivals in the country.' },
    { n: 'The Guadiana valley',
      d: 'A natural park along the river with griffon and black vultures, Bonelli’s eagles and black storks.' }
  ],
  when: 'March to June and September to November. The Alentejo summer here is severe.',
  stay: 'A night.',
  move: 'By car from Beja, fifty minutes. Buses from Beja and Lisbon.',
  eat: 'Guadiana river fish, Alentejo lamb and the sheep cheeses. The castle pousada restaurant.'
},

'ALE-vila-nova-milfontes': {
  intro: [
    'Vila Nova de Milfontes sits where the Mira river meets the Atlantic on the Alentejo coast, which gives it two kinds of water: a sheltered estuary beach with warm calm water on one side, and open ocean beaches with surf on the other.',
    'That combination makes it the main holiday town on this coast, busy with Portuguese families in August and quiet the rest of the year. There is a sixteenth-century fort on the river mouth, built against Barbary raids and now a private house, and a small harbour.',
    'It is also a base for the Rota Vicentina: the Fishermen’s Trail passes through, with stages north to Almograve and south to Odeceixe along the clifftops. The beaches south of the town, Furnas, Malhão and Almograve, are all reached down tracks and have nothing built on them.'
  ],
  see: [
    { n: 'The estuary beaches',
      d: 'Franquia and Farol on the Mira, sheltered and warm, which is unusual on this coast.' },
    { n: 'The ocean beaches',
      d: 'Furnas, Malhão and Almograve south of the town, with surf, cold water and no development.' },
    { n: 'The fort',
      d: 'Sixteenth century on the river mouth, built against Barbary raids, now privately owned.' },
    { n: 'The Fishermen’s Trail',
      d: 'Through the town, with stages north and south along the clifftops on sand paths.' },
    { n: 'The river',
      d: 'Canoes and paddleboards upstream on the Mira, which is flat, warm and lined with reeds.' },
    { n: 'The sunset at Farol',
      d: 'From the lighthouse point at the river mouth, with the Atlantic and the estuary both in view.' }
  ],
  when: 'May to June and September to October. August is full of Portuguese holidaymakers and prices double.',
  stay: 'Three nights.',
  move: 'Three hours by bus from Lisbon, or two and a half by car.',
  eat: 'Fish and percebes, the goose barnacles picked off these rocks, and the Alentejo reds.'
},

'ALE-porto-covo-pessegueiro': {
  intro: [
    'Porto Covo is a small whitewashed village on the Alentejo coast with blue trim, a square, a few streets and a set of small coves below it reached down steps, which is as much as the development restrictions have allowed in thirty years.',
    'Off the coast sits the Ilha do Pessegueiro, a low island a few hundred metres offshore with a seventeenth-century fort on it, built to protect the anchorage and never properly garrisoned. A matching fort stands on the shore opposite. Boats run out in summer and the island can be walked round in twenty minutes.',
    'Between the village and the island are a series of coves, Praia Pequena, Praia Grande and the Samoqueira with rock pools, and the Fishermen’s Trail passes along the clifftops linking them. The whole stretch is inside the Costa Vicentina natural park.'
  ],
  see: [
    { n: 'Ilha do Pessegueiro',
      d: 'A low island with a seventeenth-century fort, a few hundred metres offshore, with boats in summer.' },
    { n: 'The shore fort',
      d: 'Opposite the island, ruined, with the beach beside it and a Roman fish-salting site excavated nearby.' },
    { n: 'The coves',
      d: 'Praia Pequena, Praia Grande and Samoqueira, reached down steps and paths from the village.' },
    { n: 'The village',
      d: 'Whitewashed with blue trim round a square, which has stayed small because the park rules do not allow otherwise.' },
    { n: 'The Fishermen’s Trail',
      d: 'Along the clifftops north and south, linking the coves, on sand paths above the water.' },
    { n: 'The rock pools',
      d: 'At Samoqueira, which are deep enough to swim in at low tide and are sheltered from the swell.' }
  ],
  when: 'May to June and September to October. The boats to the island run in summer only.',
  stay: 'Two nights.',
  move: 'By car from Lisbon, two hours. Buses via Sines.',
  eat: 'Fish and percebes in the village. There are more restaurants than the size of the place suggests.'
},

'ALG-benagil': {
  intro: [
    'The Benagil cave is a collapsed sea cave in the limestone cliffs east of Lagoa, with two sea arches at water level and a circular hole in the roof through which the sun falls onto a small sand beach inside. It has become the single most photographed thing in the Algarve.',
    'That popularity has produced rules. Swimming to it from Praia de Benagil was banned after drownings, and from 2023 entry by any motorised boat is prohibited, so the cave can be entered only by kayak, paddleboard or on a licensed guided swim. The boat trips now pass the entrance without going in.',
    'The surrounding coast is the better part. The cliffs between Carvoeiro and Marinha hold dozens of caves, arches and stacks, with the Algar Seco rock formations, the Praia da Marinha arches and a clifftop footpath, the Percurso dos Sete Vales Suspensos, linking six kilometres of it.'
  ],
  see: [
    { n: 'The cave',
      d: 'A collapsed sea cave with a hole in the roof and a beach inside, entered by kayak or paddleboard only.' },
    { n: 'The access rules',
      d: 'No motorised boats inside since 2023 and no swimming from the beach. Kayak, paddleboard or a guided swim.' },
    { n: 'The roof hole from above',
      d: 'Reached on a clifftop path, fenced, looking straight down into the cave, which is free and takes ten minutes.' },
    { n: 'Algar Seco',
      d: 'Rock formations at Carvoeiro with carved steps, arches and a window in the cliff called A Boneca.' },
    { n: 'Sete Vales Suspensos',
      d: 'A six-kilometre clifftop path from Praia da Marinha to Vale Centeanes past caves and stacks.' },
    { n: 'The boat trips',
      d: 'From Benagil, Armação and Portimão along the cliffs, which cover a dozen caves even without entering this one.' }
  ],
  when: 'May to June and September to October. Early morning for the light through the roof and the fewest kayaks.',
  stay: 'Half a day.',
  move: 'By car to Benagil, with kayak and boat operators on the beach. Book a kayak slot ahead in summer.',
  eat: 'Benagil has a handful of restaurants above the beach. Carvoeiro for more.'
},

'ALG-ponta-da-piedade': {
  intro: [
    'Ponta da Piedade is the headland south of Lagos where the Algarve limestone has been cut into its most elaborate form: stacks, arches, grottoes and a maze of narrow channels in ochre and gold rock, with water the colour of a swimming pool between them.',
    'There is a lighthouse on the point, a staircase of a hundred and eighty-two steps down to a small landing where the boatmen wait, and a clifftop path along the top with viewpoints down into the formations. The boats are small, open and work the channels, which the larger tour boats cannot enter.',
    'North of the point the beaches, Dona Ana, Camilo and Pinhão, are small coves between cliffs reached down steps, and they are among the most attractive in the Algarve and correspondingly full in July and August. The clifftop path continues to Praia do Canavial and beyond.'
  ],
  see: [
    { n: 'The grotto boats',
      d: 'Small open boats from the steps below the point, which work the narrow channels the tour boats cannot reach.' },
    { n: 'The clifftop path',
      d: 'Along the top with viewpoints down into the stacks and arches, free and best in early light.' },
    { n: 'The staircase',
      d: 'A hundred and eighty-two steps down the cliff to the boat landing, which is the only access to the water here.' },
    { n: 'Praia Dona Ana and Camilo',
      d: 'Small coves between cliffs north of the point, reached down steps, and among the best in the Algarve.' },
    { n: 'The lighthouse',
      d: 'On the point, with the cliff edge and the formations below it.' },
    { n: 'Lagos',
      d: 'Fifteen minutes north: a walled town with the slave market site, the Santo António church and a good market.' }
  ],
  when: 'April to June and September to October. Morning for the light on the rock.',
  stay: 'Three hours.',
  move: 'Twenty minutes on foot or five by car from Lagos centre.',
  eat: 'Lagos old town, which has a good range, and the fish restaurants on the harbour side.'
},

'ALG-lagos': {
  intro: [
    'Lagos was the port from which the Portuguese voyages down the African coast were launched in the fifteenth century under Henry the Navigator, and in 1444 the first cargo of enslaved Africans landed in Europe was sold here, in a market on the square by the city walls.',
    'The Mercado de Escravos building on that site is now a small museum, opened in 2016, which addresses that history directly, and it is one of the few places in Portugal that does. The town also has a complete sixteenth-century wall circuit in part, a fort on the harbour mouth and the Igreja de Santo António.',
    'That church is the other thing to see: plain outside and inside one of the most extravagant gilt wood interiors in Portugal, carved and gilded in the 1710s, with a painted ceiling and an estimated several hundred kilos of gold leaf on it. It is attached to the town museum.'
  ],
  see: [
    { n: 'Mercado de Escravos',
      d: 'On the site of the 1444 slave market, a small museum that addresses the history directly, which is rare in Portugal.' },
    { n: 'Igreja de Santo António',
      d: 'Plain outside, and inside one of the most extravagantly gilded church interiors in the country.' },
    { n: 'The walls and Forte da Ponta da Bandeira',
      d: 'A sixteenth-century circuit in part, with a seventeenth-century fort on the harbour mouth.' },
    { n: 'The old town',
      d: 'Cobbled and pedestrianised, busy with bars in summer, with the market hall at the eastern end.' },
    { n: 'The beaches',
      d: 'Meia Praia to the east, four kilometres of open sand, and the cliff coves to the west.' },
    { n: 'The boat trips',
      d: 'From the marina to Ponta da Piedade, the caves and the dolphins, which are resident off this coast.' }
  ],
  when: 'April to June and September to October. July and August are extremely busy.',
  stay: 'Three nights.',
  move: 'Three and a half hours by train from Lisbon, with a change at Tunes.',
  eat: 'Cataplana, grilled fish, clams à Bulhão Pato, and the Algarve almond and fig sweets.'
},

'ALG-praia-da-marinha': {
  intro: [
    'Praia da Marinha is a small beach between limestone cliffs east of Carvoeiro, reached down a flight of steps, with two sea arches standing in the water at one end that form a double arch sometimes photographed as an M, which is why this beach appears on most Algarve publicity.',
    'It is also the start of the Percurso dos Sete Vales Suspensos, a six-kilometre clifftop path running west to Praia de Vale Centeanes past Benagil, the cave roof hole and a series of valleys that end abruptly at the cliff edge, which is what the name refers to.',
    'The beach is small and fills completely in summer, with the car park full by ten in August. The snorkelling round the arches is the best on this coast because the water is clear over rock rather than sand, and there is no development of any kind in sight of the beach.'
  ],
  see: [
    { n: 'The double arch',
      d: 'Two sea arches in the water at the eastern end, which is the image used for the whole Algarve.' },
    { n: 'The clifftop view',
      d: 'From the top of the steps, looking down over the beach and the arches, which is where the photographs are taken.' },
    { n: 'Sete Vales Suspensos',
      d: 'A six-kilometre path west along the cliffs past Benagil to Vale Centeanes, which is the best walk in the Algarve.' },
    { n: 'The snorkelling',
      d: 'Clear water over rock round the arches, which is better than anywhere else on this coast.' },
    { n: 'The Benagil roof hole',
      d: 'Twenty-five minutes along the path, fenced, looking straight down into the cave.' },
    { n: 'The timing',
      d: 'The car park fills by ten in summer and the beach is small. Early morning or after five.' }
  ],
  when: 'April to June and September to October. Early or late in the day in summer.',
  stay: 'Half a day with the walk.',
  move: 'By car to the clifftop car park, then steps down. No public transport to speak of.',
  eat: 'A kiosk above the beach. Carvoeiro or Armação de Pêra for restaurants.'
},

'ALG-ria-formosa': {
  intro: [
    'The Ria Formosa is a lagoon system running sixty kilometres along the eastern Algarve behind a chain of five barrier islands and two peninsulas, covering around eighteen thousand hectares of channels, salt marsh, salt pans and mudflat, and it is a natural park and a Ramsar wetland.',
    'It is the most important wetland in southern Portugal, with tens of thousands of wintering waders, flamingos, spoonbills and the purple swamphen, which was reintroduced here and is now reliably seen. It also produces a very large share of Portugal’s clams and oysters, farmed in the channels.',
    'The barrier islands are reached by ferry from Olhão, Faro and Tavira, and they are the point: long sand beaches with limited building, warm shallow water on the lagoon side and open Atlantic on the other. Culatra and Armona have small fishing communities living on them year round.'
  ],
  see: [
    { n: 'The barrier islands',
      d: 'Culatra, Armona, Tavira and Barreta, reached by ferry, with long beaches and very little built on them.' },
    { n: 'Ilha Deserta',
      d: 'The southernmost point of mainland Portugal, with one restaurant and nothing else, forty minutes from Faro.' },
    { n: 'The birds',
      d: 'Tens of thousands of wintering waders, flamingos, spoonbills and the reintroduced purple swamphen.' },
    { n: 'The shellfish',
      d: 'Clams and oysters farmed in the channels, which supply a large share of national production.' },
    { n: 'Quinta de Marim',
      d: 'The park’s visitor centre near Olhão, with a tide mill, trails and a Portuguese water dog kennel.' },
    { n: 'The boat trips',
      d: 'From Olhão and Faro through the channels, which is how to see the lagoon rather than just the beaches.' }
  ],
  when: 'April to June and September to October for the beaches. Winter for the birds.',
  stay: 'Three nights, based at Olhão, Faro or Tavira.',
  move: 'Ferries from Olhão, Faro and Tavira to the islands, with timetables that matter.',
  eat: 'Clams, oysters, razor clams and the Olhão tuna. The Olhão market on Saturday is the best in the Algarve.'
},

'ALG-sagres': {
  intro: [
    'Cabo de São Vicente is the south-western tip of Europe, a cliff of sixty metres with a lighthouse whose light is among the most powerful in the world, visible for sixty kilometres. The Romans called it the end of the world and regarded the headland as sacred.',
    'Sagres a few kilometres east has a fortress on a flat promontory with a wind rose of pebbles forty-three metres across laid out in the ground, and the tradition that Henry the Navigator ran a school of navigation here. The evidence for that school is thin; what is certain is that he held the captaincy and that the voyages were organised from this coast.',
    'The appeal now is the landscape and the wind. The promontory is bare, the Atlantic arrives on three sides, the cliffs are covered in fishermen with very long rods, and the beaches either side, Beliche, Tonel and Mareta, are among the best surf beaches in Portugal because one of them always works whatever the wind.'
  ],
  see: [
    { n: 'Cabo de São Vicente',
      d: 'The south-western tip of Europe, sixty metres of cliff with a lighthouse visible for sixty kilometres.' },
    { n: 'Fortaleza de Sagres',
      d: 'A fortress on a bare promontory with a forty-three metre pebble wind rose and the Atlantic on three sides.' },
    { n: 'The surf beaches',
      d: 'Beliche, Tonel and Mareta, facing different directions, so one of them works in any wind.' },
    { n: 'The cliff fishermen',
      d: 'On the edges with rods several metres long, which is a local occupation and alarming to watch.' },
    { n: 'The sunset',
      d: 'From the cape, which is the last sunset in continental Europe and draws a crowd with a van selling sausages.' },
    { n: 'The birds',
      d: 'Autumn migration concentrates raptors and seabirds over the headland, which makes October a birding month.' }
  ],
  when: 'April to June and September to October. The wind blows here constantly in every season.',
  stay: 'Two nights.',
  move: 'By car or bus from Lagos, an hour.',
  eat: 'Percebes, fish and the Sagres beer, which is named after the place. The village restaurants are plain and good.'
},

'ALG-tavira': {
  intro: [
    'Tavira sits on the Gilão river in the eastern Algarve, four kilometres inland from a barrier island beach, which is why it never became a resort: the beach is reached by ferry and the town is a working Portuguese town with a castle, a market and thirty-seven churches.',
    'It was a major port for the North African trade and then for tuna fishing, which collapsed in the 1960s when the stocks moved, and the tuna canneries and the four-pointed roofs of the merchant houses are what the money left behind. The Roman bridge over the Gilão is medieval in its present form.',
    'The Ilha de Tavira is eleven kilometres of sand with one small village on it, reached by ferry from the town or from Quatro Águas, and the lagoon behind it is part of the Ria Formosa. Cacela Velha, a tiny clifftop hamlet with a fort and a view over the lagoon, is fifteen minutes east.'
  ],
  see: [
    { n: 'Ilha de Tavira',
      d: 'Eleven kilometres of sand with one village, reached by ferry from the town or Quatro Águas.' },
    { n: 'The castle and the town',
      d: 'A Moorish castle with gardens inside, a camera obscura in the water tower, and thirty-seven churches below.' },
    { n: 'The four-pointed roofs',
      d: 'Pyramidal tiled roofs on the merchant houses, a local form found almost nowhere else.' },
    { n: 'Cacela Velha',
      d: 'Fifteen minutes east: a hamlet of a few houses with a fort and a view straight over the lagoon.' },
    { n: 'The market',
      d: 'By the river, with the eastern Algarve produce and the Saturday fish.' },
    { n: 'The salt pans',
      d: 'Round the town, worked by hand, producing flor de sal, with flamingos on them in winter.' }
  ],
  when: 'April to June and September to October. The town works year round, unlike most of the Algarve.',
  stay: 'Three nights.',
  move: 'Three hours by train from Lisbon via Faro, with the station a short walk from the centre.',
  eat: 'Tuna in every form, since this was a tuna port, plus clams, octopus and the Tavira salt.'
},

'ALG-praia-da-bordeira': {
  intro: [
    'Praia da Bordeira at Carrapateira is on the west coast of the Algarve rather than the south, which means Atlantic swell, cold water, wind and almost no development: a kilometre and a half of sand with a river mouth at one end, dunes behind and a cliff at the other.',
    'With Praia do Amado a couple of kilometres south it forms the main surf centre of the south-west, with schools at Carrapateira village and a reliable swell from September to May. Amado has hosted world championship events and is the more consistent of the two.',
    'The Carrapateira headland between them has a circular road, the Pontal da Carrapateira, with viewpoints down both beaches and the cliffs, and the village has a small museum of the sea in a former school that covers the fishing and the coast. The whole area is inside the Costa Vicentina park.'
  ],
  see: [
    { n: 'Praia da Bordeira',
      d: 'A kilometre and a half of sand with a river mouth, dunes and a cliff, and nothing built on it.' },
    { n: 'Praia do Amado',
      d: 'Two kilometres south, the more consistent surf beach, which has hosted world championship events.' },
    { n: 'The Pontal circuit',
      d: 'A loop road round the headland between the two beaches, with viewpoints down both and over the cliffs.' },
    { n: 'The surf schools',
      d: 'At Carrapateira village, working both beaches, which is how most people use this coast.' },
    { n: 'Museu do Mar e da Terra',
      d: 'In the village, in a former school, on the fishing and farming of this coast, which is small and good.' },
    { n: 'The dunes',
      d: 'A substantial system behind Bordeira with boardwalks, which is protected and worth walking.' }
  ],
  when: 'September to May for surf, June to August for warmer air and smaller waves. The water is cold in every month.',
  stay: 'Three nights.',
  move: 'By car from Lagos, forty-five minutes. Buses are infrequent.',
  eat: 'Carrapateira village, with fish and percebes, and the surf cafés.'
},

'ALG-monchique': {
  intro: [
    'The Serra de Monchique is a volcanic massif in the western Algarve rising to nine hundred and two metres at the Fóia, which is the highest point in southern Portugal, and because it catches the Atlantic weather it is green, wooded and ten degrees cooler than the coast an hour below.',
    'The vegetation is unusual: cork oak, chestnut, eucalyptus plantation and, above all, rhododendron and the Monchique oak, with the strawberry tree growing wild. That tree produces the fruit distilled into medronho, the local spirit, which is made in small quantities on farms and is often considerably stronger than declared.',
    'Caldas de Monchique in the valley is a nineteenth-century spa village where the Romans also took the water, restored and small. A very large fire in 2018 burned around twenty-seven thousand hectares of the serra, and the regeneration is visible everywhere, as is the scale of eucalyptus planting that helped it spread.'
  ],
  see: [
    { n: 'Fóia',
      d: 'Nine hundred and two metres, the highest point in southern Portugal, with the coast and inland Alentejo from it.' },
    { n: 'Caldas de Monchique',
      d: 'A small restored spa village in a wooded valley, with thermal water the Romans also used.' },
    { n: 'The medronho',
      d: 'Distilled from strawberry tree fruit on farms round the serra, sold at the door and genuinely strong.' },
    { n: 'Picota',
      d: 'Seven hundred and seventy-four metres, the second peak, reached on foot, which is wooded and better for walking.' },
    { n: 'The 2018 fire',
      d: 'Twenty-seven thousand hectares burned, with the regeneration and the role of eucalyptus plantation both visible.' },
    { n: 'The Monchique chestnuts and honey',
      d: 'Sold in the town, along with the local sausages and the presunto.' }
  ],
  when: 'March to June and September to November. The serra is green in spring and the coast is too hot in summer.',
  stay: 'A night, or a day trip from the coast.',
  move: 'By car from Portimão, forty minutes. Buses from Portimão.',
  eat: 'Chicken piri-piri, presunto, chestnuts and the local sausages. Monchique town and Caldas.'
},

'ALG-alvor-silves': {
  intro: [
    'Silves was Xelb, the capital of the Moorish Algarve, and in the eleventh century it was a city of perhaps thirty thousand people with a reputation for poetry and learning that outshone Lisbon. Its red sandstone castle is the largest and best-preserved Moorish fortification in Portugal.',
    'It was taken in 1189 by Sancho I with the help of a Crusader fleet, lost again, and retaken in 1242, after which it declined: the Arade river silted up, the earthquake of 1755 damaged the town, and the population fell to a few thousand. That decline is why the castle survives.',
    'Inside the walls are a cistern system, excavated Islamic houses and a palace site, and below it a thirteenth-century cathedral in red sandstone. The town has the Museu Municipal de Arqueologia built round a well-cistern of the twelfth century, and the surrounding countryside is orange groves.'
  ],
  see: [
    { n: 'The castle',
      d: 'Red sandstone, the largest Moorish fortification in Portugal, with a complete wall walk and excavations inside.' },
    { n: 'The cistern',
      d: 'A vaulted Moorish water system under the castle, which held enough to survive a long siege.' },
    { n: 'The cathedral',
      d: 'Thirteenth century in red sandstone below the castle, built after the reconquest and plain inside.' },
    { n: 'Museu Municipal de Arqueologia',
      d: 'Built round a twelfth-century well-cistern, covering the Islamic city, which is better than it looks from outside.' },
    { n: 'The Cruz de Portugal',
      d: 'A sixteenth-century stone cross on the edge of town, carved on both faces, which is a fine piece of Manueline work.' },
    { n: 'The Arade',
      d: 'Boat trips up the river from Portimão to Silves, which is how the city was supplied before it silted.' }
  ],
  when: 'March to June and September to November. The medieval fair in August fills the castle.',
  stay: 'Half a day.',
  move: 'By train from Lagos or Faro to Silves, then a steep walk up, or by car.',
  eat: 'The town has good plain restaurants. Algarve food and the local oranges.'
},

'ALG-alte-querenca': {
  intro: [
    'The barrocal is the limestone belt between the Algarve coast and the Serra de Monchique and Caldeirão, and the villages in it, Alte, Querença, Salir and Paderne, are the Algarve before tourism: whitewashed, built round a church and a spring, and ten kilometres inland from a coast they have nothing to do with.',
    'Alte has two springs, the Fonte Pequena and the Fonte Grande, with a stream running between them under plane trees and picnic tables along it, which is where the whole district goes on a hot Sunday. The church has sixteenth-century Sevillian tiles.',
    'Querença is smaller still, with a church on a square and a reputation for its spring festival of blood sausage in January. Salir has the ruins of a Moorish castle whose walls are made of taipa, a rammed earth technique, and Paderne has a castle of the same construction standing isolated in a valley.'
  ],
  see: [
    { n: 'The Alte springs',
      d: 'Fonte Pequena and Fonte Grande with a stream between them under plane trees, which is where Algarvians go in August.' },
    { n: 'Alte church',
      d: 'With sixteenth-century Sevillian azulejos and a Manueline doorway, which is unexpected for the village size.' },
    { n: 'Castelo de Paderne',
      d: 'A Moorish castle of rammed earth standing alone in a valley, reached on a track, with a Roman bridge below.' },
    { n: 'Querença',
      d: 'A village of a few streets round a church, with a January blood sausage festival that fills it.' },
    { n: 'Salir',
      d: 'With a rammed earth Moorish castle, an interpretation centre and the Rocha dos Soidos limestone outcrop above.' },
    { n: 'The walking',
      d: 'Marked trails between the villages through limestone, carob and almond, which flower in February.' }
  ],
  when: 'February for the almond blossom. March to June and September to November otherwise.',
  stay: 'A day from the coast, or a night in one of the villages.',
  move: 'By car. Public transport between the villages is minimal.',
  eat: 'Village restaurants doing Algarve inland food: pork, chickpeas, carob sweets and the medronho.'
},

'ALG-praia-da-rocha': {
  intro: [
    'Praia da Rocha at Portimão is a beach of nearly two kilometres with red sandstone cliffs behind it and a set of stacks standing in the sand, and it was the first beach in the Algarve to be developed as a resort, from the 1930s, when British and Portuguese visitors came to a handful of hotels on the clifftop.',
    'What happened after the 1960s is the story of the whole central Algarve: high-rise building along the clifftop, a strip of bars and clubs on the Avenida Tomás Cabreira, and a resort that in August holds a very large number of people. It is the least Portuguese place in Portugal and makes no secret of it.',
    'The beach itself is genuinely good: wide, sandy, with the stacks and cliffs at the eastern end, a boardwalk the whole length, and the Fortaleza de Santa Catarina on the headland over the Arade river mouth, which has a café with the best view in Portimão.'
  ],
  see: [
    { n: 'The beach',
      d: 'Nearly two kilometres of sand under red cliffs with rock stacks standing in it at the eastern end.' },
    { n: 'Fortaleza de Santa Catarina',
      d: 'A seventeenth-century fort on the headland over the Arade mouth, with a café and the best view in town.' },
    { n: 'The boardwalk',
      d: 'The length of the beach under the cliffs, which connects to Praia dos Três Castelos and beyond.' },
    { n: 'The nightlife strip',
      d: 'Avenida Tomás Cabreira, which is the main bar and club street of the Algarve and is loud until late.' },
    { n: 'The Arade boat trips',
      d: 'Up the river to Silves and out to the Benagil coast, from Portimão marina next door.' },
    { n: 'Portimão',
      d: 'The working town behind, with a sardine quay, a market and a museum in a former cannery.' }
  ],
  when: 'May to June and September to October. July and August are extremely busy and loud.',
  stay: 'Two or three nights.',
  move: 'Three hours by train from Lisbon to Portimão, then a short bus or taxi.',
  eat: 'Grilled sardines on the Portimão quay, which is where the town eats rather than the resort strip.'
},

'POR-ribeira': {
  intro: [
    'The Ribeira is the medieval riverfront of Porto, a UNESCO site, where tall narrow houses in every colour stack up the granite slope from the Douro quay, built that way because ground rent was charged on frontage and the hill allowed nothing else.',
    'It was the working port where the barcos rabelos, flat-bottomed boats with a single square sail and a long steering oar, brought port wine down from the Douro valley before the railway and then the roads took the trade. Several are moored on the quay as advertising for the lodges opposite.',
    'The Dom Luís I bridge over the gorge was built in 1886 by Téophile Seyrig, who had worked with Eiffel on the Maria Pia bridge upstream, and its upper deck now carries the metro and pedestrians at sixty metres above the water, which is the best free view in the city.'
  ],
  see: [
    { n: 'The Dom Luís I bridge',
      d: 'Walk the upper deck at sixty metres, which gives the whole gorge, the Ribeira and Gaia.' },
    { n: 'The quay',
      d: 'Coloured houses above a stone riverfront, with the rabelo boats moored and the cafés along it.' },
    { n: 'Igreja de São Francisco',
      d: 'Gothic outside, and inside around two hundred kilos of gold leaf over carved wood, which is overwhelming.' },
    { n: 'Palácio da Bolsa',
      d: 'The old stock exchange, with the Arabian Hall modelled on the Alhambra, visited on a guided tour.' },
    { n: 'The Douro boat trips',
      d: 'The six bridges cruise, fifty minutes, from the quay, which is the cheapest way onto the water.' },
    { n: 'The lanes',
      d: 'Steep stepped alleys up from the quay to the cathedral, which are where people actually live.' }
  ],
  when: 'Year round. The June Festa de São João is the city’s best night and the Ribeira is the centre of it.',
  stay: 'A full day.',
  move: 'Metro to São Bento or Jardim do Morro, then walk down. Everything here involves hills.',
  eat: 'Francesinha, tripas à moda do Porto, and the Ribeira quay restaurants, which are pricier than the streets above.'
},

'POR-vila-nova-de-gaia': {
  intro: [
    'Vila Nova de Gaia is a separate city on the south bank of the Douro, and it is where port wine is aged. By law, until 1986, port could only be exported from Gaia, which is why every shipper has a lodge here and why the hillside is covered in their names in letters several metres high.',
    'The wine is made in the Douro valley a hundred kilometres upstream, fortified with grape spirit to stop the fermentation, and then brought here to age in the cool damp coastal air, which is quite different from the valley’s. Around twenty lodges run tours and tastings, from Taylor’s and Graham’s to small houses.',
    'The quay opposite the Ribeira has the rabelo boats, the cable car up to the bridge’s upper deck, and the Mosteiro da Serra do Pilar above, whose circular church and circular cloister are unique in Portugal and whose terrace gives the best view of Porto that exists.'
  ],
  see: [
    { n: 'The port lodges',
      d: 'Around twenty open for tours and tasting, from the large shippers to small houses, most on the hillside.' },
    { n: 'Mosteiro da Serra do Pilar',
      d: 'A circular church and circular cloister, unique in Portugal, with the best view of Porto from the terrace.' },
    { n: 'The cable car',
      d: 'From the quay up to the bridge’s upper deck, five minutes, with the river below.' },
    { n: 'WOW',
      d: 'A cultural district of museums on wine, cork, chocolate and fashion in converted lodge buildings, opened 2020.' },
    { n: 'The quay',
      d: 'With the rabelo boats and a line of restaurants facing Porto across the water.' },
    { n: 'The tawny and vintage distinction',
      d: 'Explained in any lodge tour: tawny aged in wood, vintage in bottle, which is the thing to understand before buying.' }
  ],
  when: 'Year round. Book the larger lodges ahead in summer.',
  stay: 'Half a day, longer if you take more than one lodge tour.',
  move: 'Walk across the bridge’s lower deck from the Ribeira, or metro to Jardim do Morro.',
  eat: 'The quay restaurants, or back in Porto. Port is drunk here rather than eaten with.'
},

'POR-sao-bento': {
  intro: [
    'The Estação de São Bento was built between 1900 and 1916 on the site of a Benedictine monastery, and its entrance hall is faced with around twenty thousand azulejo tiles by Jorge Colaço, laid between 1905 and 1916, covering five hundred and fifty square metres.',
    'The panels show Portuguese history: the taking of Ceuta, the arrival of João I and Philippa of Lancaster at Porto, the battle of Valdevez, and a sequence of rural scenes along the upper walls showing transport before the railway, which is the point of the whole scheme.',
    'It is a working commuter station, which is part of the appeal: people cross the hall with coffee and suitcases while visitors photograph the walls. The suburban lines to Braga, Guimarães and the Douro valley leave from here, which makes it the departure point for most day trips out of Porto.'
  ],
  see: [
    { n: 'The tile hall',
      d: 'Five hundred and fifty square metres of azulejo by Jorge Colaço, around twenty thousand tiles, laid 1905 to 1916.' },
    { n: 'The history panels',
      d: 'The taking of Ceuta, João I’s arrival at Porto and the battle of Valdevez, on the large side walls.' },
    { n: 'The transport frieze',
      d: 'Rural scenes along the upper walls showing how people moved before the railway, which is the scheme’s argument.' },
    { n: 'The working station',
      d: 'Commuters crossing the hall while visitors photograph it, which is the reason it does not feel like a museum.' },
    { n: 'The Douro line',
      d: 'Departures to Pinhão and Pocinho from here, which is among the best railway journeys in Europe.' },
    { n: 'The surroundings',
      d: 'Avenida dos Aliados, the Clérigos tower and the cathedral are all within ten minutes’ walk.' }
  ],
  when: 'Year round, free, at any hour the station is open. Early morning for the hall without crowds.',
  stay: 'Twenty minutes.',
  move: 'Metro to São Bento, which is directly underneath.',
  eat: 'The streets immediately around, with the Majestic café on Rua Santa Catarina five minutes east.'
},

'POR-livraria-lello': {
  intro: [
    'The Livraria Lello opened in 1906 in a neo-Gothic building designed for it, with a crimson staircase curving up through the middle of the shop to a first floor, a stained glass skylight with the shop’s motto, and shelves to the ceiling on both floors.',
    'It is routinely called one of the most beautiful bookshops in the world, and the consequence is that it now charges admission, deductible against a book, and admits people in timed slots. On a busy day the queue runs down the street and the interior holds more phones than readers.',
    'It also has a J. K. Rowling association that the shop is careful not to claim: she taught English in Porto between 1991 and 1993 and may have visited, and the staircase resembles nothing in particular from the books. The shop is a genuine one with a serious Portuguese and foreign-language stock.'
  ],
  see: [
    { n: 'The staircase',
      d: 'Crimson, curving up through the centre of the shop, which is what everyone comes to photograph.' },
    { n: 'The skylight',
      d: 'Stained glass over the first floor with the shop’s motto, which lights the whole interior.' },
    { n: 'The 1906 interior',
      d: 'Neo-Gothic, purpose-built for the shop, with carved shelving to the ceiling on both floors.' },
    { n: 'The stock',
      d: 'A real bookshop with Portuguese literature and foreign-language sections, which the queue tends to obscure.' },
    { n: 'The ticket system',
      d: 'Paid admission in timed slots, deductible against a purchase, booked online to avoid the street queue.' },
    { n: 'The Clérigos tower',
      d: 'Two minutes away, which is the natural pairing and gives the view over this quarter.' }
  ],
  when: 'Year round. First slot of the morning or the last of the evening; midday is close to unusable.',
  stay: 'Forty minutes.',
  move: 'Metro to São Bento or Aliados, then five minutes uphill. Book a slot online.',
  eat: 'The cafés on Rua das Carmelitas and the Praça de Gomes Teixeira nearby.'
},

'POR-serralves': {
  intro: [
    'Serralves is eighteen hectares in the west of Porto holding three things: a pink art deco villa of the 1930s, a contemporary art museum by Álvaro Siza Vieira opened in 1999, and a park laid out between the two that is among the best designed gardens in Portugal.',
    'The villa was built for the Count of Vizela to designs worked up with the Paris decorator Jacques-Émile Ruhlmann, and it is one of the more complete art deco interiors in Europe, with its original fittings, a pink marble bathroom and a semicircular dining room.',
    'Siza’s museum is the reason architects come: white, low, carefully daylit, laid out so that the galleries open into the park at intervals, and it is widely held to be among his best buildings. The collection covers Portuguese and international art since 1960, shown in rotating exhibitions rather than a permanent hang.'
  ],
  see: [
    { n: 'The Siza museum',
      d: 'White, low and daylit, opening into the park at intervals, which is among the finest modern buildings in Portugal.' },
    { n: 'The art deco villa',
      d: 'A 1930s house with its original Ruhlmann-influenced interiors, including a pink marble bathroom.' },
    { n: 'The park',
      d: 'Eighteen hectares with a formal parterre, a rose garden, woodland and a working farm.' },
    { n: 'The Treetop Walk',
      d: 'Two hundred and fifty metres of raised walkway through the park canopy, opened in 2019.' },
    { n: 'The exhibitions',
      d: 'Rotating rather than a permanent hang, with Portuguese and international art since 1960.' },
    { n: 'Casa de Chá da Boa Nova',
      d: 'Siza’s 1960s tea house on the rocks at Leça, now a restaurant, twenty minutes north and worth the detour.' }
  ],
  when: 'Year round. Spring for the park. Closed Mondays in winter.',
  stay: 'Three hours.',
  move: 'Bus 201 or 203 from the centre, twenty minutes.',
  eat: 'A restaurant and café on site. Foz do Douro is ten minutes away.'
},

'POR-casa-da-musica': {
  intro: [
    'The Casa da Música was designed by Rem Koolhaas and OMA and opened in 2005, two years late, as a faceted white concrete shape standing on a travertine plaza, and it looks like nothing else in Porto or anywhere else. Locals call it the meteorite, among other things.',
    'The main hall seats around twelve hundred and has glass walls at both ends, which is close to unheard of in a concert hall and means the audience can see the city while listening and the city can see in. The corrugated glass was developed specifically to work acoustically.',
    'The building is open daily for guided tours whether or not there is a concert, which take in the main hall, the smaller cybermusic room, the Orange Room, the roof terrace and a room lined in Dutch blue and white tiles that is Koolhaas commenting on the Portuguese azulejo tradition.'
  ],
  see: [
    { n: 'The main hall',
      d: 'Glass walls at both ends, which almost no concert hall has, with corrugated glass developed for the acoustics.' },
    { n: 'The guided tour',
      d: 'Daily, taking in the halls, the Orange Room and the roof, which is worth doing even without a concert.' },
    { n: 'The tiled room',
      d: 'Lined in Dutch blue and white tiles, which is Koolhaas commenting on the Portuguese azulejo.' },
    { n: 'The roof terrace',
      d: 'Over the Rotunda da Boavista and the city, which is on the tour route.' },
    { n: 'The plaza',
      d: 'Travertine, used by skateboarders constantly, which was not in the brief and is now part of the building’s life.' },
    { n: 'The programme',
      d: 'Three resident orchestras plus jazz, fado and electronic music, with tickets that are cheap by European standards.' }
  ],
  when: 'Year round. Check the concert programme; tickets are inexpensive and the hall is the point.',
  stay: 'An hour and a half for the tour.',
  move: 'Metro to Casa da Música, which surfaces at the plaza.',
  eat: 'A restaurant on the top floor and a café below. The Boavista district round it has more.'
},

'POR-matosinhos': {
  intro: [
    'Matosinhos is the fishing and industrial port immediately north of Porto, reached by metro in twenty minutes, and it is where people from the city go to eat fish. The street behind the harbour, Rua Heróis de França, is a line of restaurants grilling on charcoal on the pavement.',
    'The fish comes off the boats in the harbour a few hundred metres away and the ordering convention is to choose from a tray rather than a menu and pay by weight. Robalo, dourada, sardines, horse mackerel and whatever came in that morning, grilled plain with potatoes and salad.',
    'The town also has two significant Siza buildings on the coast, the Casa de Chá da Boa Nova tea house on the rocks and the Piscina das Marés tidal pools, both from the early 1960s and both still in use, plus a long beach that is the main surf beach for Porto.'
  ],
  see: [
    { n: 'Rua Heróis de França',
      d: 'A street of restaurants grilling fish on charcoal on the pavement, which is why Porto comes here.' },
    { n: 'Casa de Chá da Boa Nova',
      d: 'Siza’s 1963 tea house built into the rocks over the sea, now a restaurant, and an architectural pilgrimage.' },
    { n: 'Piscina das Marés',
      d: 'Siza’s tidal swimming pools of 1966, concrete set into the rocks, still open to swimmers in summer.' },
    { n: 'The fish market',
      d: 'Behind the harbour in the mornings, where the restaurants buy, and open to anyone.' },
    { n: 'The beach',
      d: 'Long and sandy, the main surf beach for Porto, with schools and board hire.' },
    { n: 'She Changes',
      d: 'Janet Echelman’s fifty-metre net sculpture on the roundabout above the beach, which moves with the wind.' }
  ],
  when: 'Year round. Lunch is the meal to come for, and Sunday is when the whole city does.',
  stay: 'Half a day.',
  move: 'Metro line A to Mercado, twenty minutes from the centre.',
  eat: 'Grilled fish on Rua Heróis de França, chosen from a tray and paid by weight. This is the reason to come.'
},

'POR-bolhao-market': {
  intro: [
    'The Mercado do Bolhão opened in 1914 in a two-storey neoclassical building round an open courtyard, and it was the main food market of Porto for a century until the structure became unsafe and the traders were moved to a temporary site in 2018.',
    'It reopened in September 2022 after a restoration that kept the iron and stone structure, the two levels and the open courtyard, and brought back a large proportion of the original traders, who had the right to return. That continuity was the point of the project and was not guaranteed.',
    'What it sells is fish, meat, fruit, vegetables, flowers, bread, cheese and bacalhau, with the fishmongers downstairs and the produce around the galleries, plus a number of restaurants and food stalls aimed at visitors. It is a working market rather than a food hall, which distinguishes it from the Lisbon equivalent.'
  ],
  see: [
    { n: 'The building',
      d: 'A 1914 neoclassical market on two levels round an open courtyard, restored and reopened in 2022.' },
    { n: 'The fishmongers',
      d: 'On the lower level, with the Atlantic catch and the salt cod, which is the loudest part of the market.' },
    { n: 'The bacalhau',
      d: 'Salt cod in grades and thicknesses, with the stallholders willing to explain which to use for what.' },
    { n: 'The flower sellers',
      d: 'At the entrances, who have traded here for generations and are part of the market’s identity.' },
    { n: 'The original traders',
      d: 'A large proportion returned after the restoration, which was the condition of the project.' },
    { n: 'Rua Santa Catarina',
      d: 'The pedestrian shopping street immediately outside, with the Majestic café along it.' }
  ],
  when: 'Monday to Saturday mornings. Closed Sundays. Mornings are when it works.',
  stay: 'An hour.',
  move: 'Metro to Bolhão, which surfaces beside it.',
  eat: 'Stalls and small restaurants inside, and the surrounding streets for francesinha and tripas.'
},

'POR-clerigos': {
  intro: [
    'The Torre dos Clérigos is seventy-five metres and was the tallest building in Portugal when it was finished in 1763, built by Nicolau Nasoni, an Italian painter and architect who came to Porto to decorate a cathedral ceiling and stayed for forty years.',
    'It is attached to the Igreja dos Clérigos, an oval baroque church also by Nasoni, which is unusual in plan for Portugal and has a granite façade carved with far more energy than the local tradition allowed. Nasoni asked to be buried in the crypt and was.',
    'Two hundred and twenty-five steps lead to the top, which gives the whole city, the Douro gorge, the bridges and the sea, and the climb is narrow enough that traffic is controlled. The ticket includes the church, a museum in the clerics’ house and, in the evening, a shorter night visit.'
  ],
  see: [
    { n: 'The tower',
      d: 'Seventy-five metres and two hundred and twenty-five steps, with the whole city, the gorge and the sea from the top.' },
    { n: 'The church',
      d: 'Oval in plan, which is rare in Portugal, with a carved granite façade and Nasoni’s tomb in the crypt.' },
    { n: 'The night visit',
      d: 'A shorter evening ticket with the city lit, which is quieter and better for photography.' },
    { n: 'The Casa da Irmandade',
      d: 'The clerics’ house museum, included in the ticket, with religious art and the brotherhood’s history.' },
    { n: 'The roof walkway',
      d: 'Over the nave, added in the restoration, which looks down into the church from above.' },
    { n: 'The Lello and the university',
      d: 'Both two minutes away, which makes this quarter walkable in an afternoon.' }
  ],
  when: 'Year round. Early or at the evening slot; the stairs queue in the middle of the day.',
  stay: 'An hour and a quarter.',
  move: 'Metro to São Bento or Aliados and five minutes uphill.',
  eat: 'The Praça de Gomes Teixeira and Rua das Carmelitas round the corner.'
},

'POR-foz-do-douro': {
  intro: [
    'Foz do Douro is where the river meets the Atlantic at the western edge of Porto, and it is the city’s seaside quarter: a nineteenth-century resort of villas and a promenade, with small rocky beaches, a fort on the river mouth and a lighthouse on a breakwater.',
    'The best way to arrive is tram 1, a single-car heritage line that runs along the river from the Ribeira to Foz in about twenty minutes, which is the last survivor of the Porto tram network on that route and one of the better short rides in Europe.',
    'The Passeio Alegre gardens at the river mouth have a nineteenth-century layout with palms and a bandstand, and the promenade runs north from there along the ocean for several kilometres to Matosinhos, past the Castelo do Queijo fort and the Pérgola da Foz, a colonnade modelled on one in Nice.'
  ],
  see: [
    { n: 'Tram 1',
      d: 'A heritage single-car line along the river from the Ribeira to Foz, twenty minutes, and the best ride in the city.' },
    { n: 'The Pérgola da Foz',
      d: 'A seafront colonnade modelled on one in Nice, which is where Porto walks on a Sunday.' },
    { n: 'Jardim do Passeio Alegre',
      d: 'Nineteenth-century gardens at the river mouth with palms, a bandstand and a minigolf course from 1930.' },
    { n: 'Farolim de Felgueiras',
      d: 'A hexagonal lighthouse on the breakwater at the river mouth, where the Douro meets the Atlantic.' },
    { n: 'Castelo do Queijo',
      d: 'A seventeenth-century fort on the rocks further north, small and open to visit.' },
    { n: 'The promenade',
      d: 'Several kilometres north along the ocean to Matosinhos, walkable or cyclable the whole way.' }
  ],
  when: 'Year round. Sunday afternoons and sunset, when the whole city comes out.',
  stay: 'Half a day.',
  move: 'Tram 1 from the Ribeira, or bus 500 along the river.',
  eat: 'Fish and seafood along the front, and the ice cream places on the promenade.'
},

'DOU-douro-train': {
  intro: [
    'The Linha do Douro runs from Porto to Pocinho, a hundred and seventy kilometres, and for the last sixty of them it follows the right bank of the river at water level through terraced vineyards, which makes it among the most spectacular railway journeys in Europe.',
    'It was built between 1875 and 1887 and once continued into Spain and up four branch lines into the Trás-os-Montes mountains, all of which were closed in the 1980s and 1990s. What remains ends at Pocinho, in the middle of the Douro Superior, from which the Côa valley rock art site is twenty minutes away.',
    'The section from Pinhão to Pocinho is the best, with the line crossing the river twice and running on ledges above it. A heritage steam service, the Miradouro do Douro, runs between Régua and Tua on summer weekends in restored 1920s carriages, which is slower and considerably more expensive.'
  ],
  see: [
    { n: 'The Pinhão to Pocinho section',
      d: 'Sixty kilometres at water level through terraced vineyard, crossing the river twice, which is the best of the line.' },
    { n: 'Pinhão station',
      d: 'Faced with azulejo panels of the harvest and the river, which is the most photographed station in Portugal.' },
    { n: 'The steam service',
      d: 'Régua to Tua on summer weekends in restored 1920s carriages, which is a different kind of journey.' },
    { n: 'The right-hand side',
      d: 'Sit on the right leaving Porto for the river views, which is the whole trick of the journey.' },
    { n: 'Pocinho',
      d: 'The end of the line in the Douro Superior, twenty minutes from the Côa valley rock art park.' },
    { n: 'The closed branches',
      d: 'The Tua, Corgo, Tâmega and Sabor lines all left this route and all closed, which the old junctions still show.' }
  ],
  when: 'April to June and September to October, with the vine colour best in October.',
  stay: 'Three and a half hours each way from Porto to Pocinho.',
  move: 'From Porto São Bento or Campanhã. Buy a normal ticket; no reservation is needed.',
  eat: 'Nothing reliable on the train. Pinhão and Régua both have restaurants by the station.'
},

'DOU-pinhao': {
  intro: [
    'Pinhão is a village of about six hundred people at the confluence of the Douro and the Pinhão river, in the middle of the Cima Corgo, which is the heart of the port wine region, and it is the practical base for the valley: the station, the boats and most of the quinta visits.',
    'Its station is the thing most visitors photograph: faced with azulejo panels from 1937 showing the harvest, the treading, the rabelo boats and the river, which is among the finest sets of tile work on any railway in Europe.',
    'Round it the slopes are terraced in schist, in some places on walls built by hand in the eighteenth century and in others on the post-phylloxera patamares cut by bulldozer in the twentieth, and the difference between the two is visible from anywhere on the river. The whole demarcated region has been protected since 1756, which makes it the oldest in the world.'
  ],
  see: [
    { n: 'The station tiles',
      d: 'Twenty-four azulejo panels from 1937 showing the harvest and the river, which is the best tiled station anywhere.' },
    { n: 'The rabelo boat trips',
      d: 'From the quay, an hour or half a day upriver, which is how to see the terraces from below.' },
    { n: 'The quintas',
      d: 'Quinta do Bomfim, Quinta das Carvalhas and others within a few kilometres, open for tours and tasting.' },
    { n: 'Miradouro de São Leonardo da Galafura',
      d: 'Twenty minutes west: a viewpoint over a long bend of the river, which is the classic Douro picture.' },
    { n: 'The terraces',
      d: 'Hand-built schist walls from the eighteenth century beside bulldozer-cut patamares, visible from the river.' },
    { n: 'The harvest',
      d: 'Late September into October, with foot treading still done at a number of quintas, which visitors can join.' }
  ],
  when: 'April to June and September to October. The harvest in late September and October is the time to come.',
  stay: 'Two nights.',
  move: 'Two and a half hours by train from Porto São Bento, which is the best way to arrive.',
  eat: 'Quinta restaurants and the village places, with Douro reds as well as port, which are seriously good.'
},

'DOU-quinta-do-crasto': {
  intro: [
    'The quintas are the estates of the Douro, and visiting them is the point of coming to the valley. Around a hundred take visitors, from the large shipper-owned properties with full tour operations to family houses where someone opens a bottle at a kitchen table.',
    'They are also where the wine is made rather than aged. Grapes are picked from terraces too steep for machines, in some places still trodden by foot in granite lagares because it extracts colour in the short window fortification allows, and then the wine goes to Gaia in the spring to age.',
    'The ones with the most to show include Crasto, with an infinity pool over the river that has become one of the most photographed in the world, Quinta do Bomfim at Pinhão with a serious museum, Quinta das Carvalhas with a viewpoint over the confluence, and Quinta Nova with a hotel and a wine museum.'
  ],
  see: [
    { n: 'Quinta do Crasto',
      d: 'Above a bend of the river with an infinity pool on the terrace, and tours by appointment.' },
    { n: 'Quinta do Bomfim',
      d: 'At Pinhão, Symington-owned, with the best visitor museum in the valley and a vertical tasting option.' },
    { n: 'Quinta das Carvalhas',
      d: 'Opposite Pinhão, with a jeep tour to a viewpoint over the confluence and vines up to six hundred metres.' },
    { n: 'The lagares',
      d: 'Granite treading tanks still used by foot at harvest, which several quintas will let visitors join.' },
    { n: 'The Douro reds',
      d: 'Unfortified table wine from the same grapes, which has become as serious as the port and is tasted alongside it.' },
    { n: 'Booking',
      d: 'Almost all visits are by appointment, often a day or more ahead, which is not negotiable in harvest season.' }
  ],
  when: 'April to June and September to October. Late September and October for the harvest and the treading.',
  stay: 'Two or three nights in the valley.',
  move: 'By car on narrow terraced roads, or by train to Pinhão and taxi. Several quintas are river-only.',
  eat: 'Several quintas have restaurants that are among the best in the region, booked ahead.'
},

'DOU-lamego': {
  intro: [
    'Lamego sits in a valley south of the Douro with a baroque staircase of six hundred and eighty-six steps climbing the hill from the town to the Santuário de Nossa Senhora dos Remédios, laid out in nine terraces with chapels, fountains, statues and blue and white tile panels.',
    'It is one of the two great Portuguese staircase sanctuaries, with Bom Jesus at Braga, and the pilgrimage on 8 September brings tens of thousands, some of whom climb the steps on their knees. The church at the top is nineteenth century and less interesting than the approach.',
    'The town below has a twelfth-century cathedral with a Manueline cloister, a castle, and a museum in the old bishop’s palace holding five Grão Vasco panels from the cathedral altarpiece and a set of sixteenth-century Flemish tapestries. Lamego also makes sparkling wine and the best smoked ham in the region.'
  ],
  see: [
    { n: 'The staircase',
      d: 'Six hundred and eighty-six steps in nine terraces with chapels, fountains, statues and tile panels.' },
    { n: 'Museu de Lamego',
      d: 'In the bishop’s palace, with five Grão Vasco panels and sixteenth-century Flemish tapestries.' },
    { n: 'The cathedral',
      d: 'Twelfth century with a Manueline cloister and a sixteenth-century painted ceiling.' },
    { n: 'The September pilgrimage',
      d: 'On the 8th, with tens of thousands of pilgrims and some climbing the steps on their knees.' },
    { n: 'The presunto',
      d: 'Smoked ham from the surrounding hills, which is the best in northern Portugal, with the Lamego sparkling wine.' },
    { n: 'The castle',
      d: 'Twelfth century in the upper town, with a cistern, run by a local association and free.' }
  ],
  when: 'April to October. Early September for the pilgrimage, which fills the town.',
  stay: 'A night.',
  move: 'By car from Peso da Régua, fifteen minutes, which is the Douro rail head.',
  eat: 'Presunto, bola de Lamego, which is a stuffed bread, and the sparkling wine and Douro reds.'
},

'DOU-peso-da-regua': {
  intro: [
    'Peso da Régua is the administrative centre of the Douro demarcated region and the point where the river becomes navigable for the larger boats, which is why the port trade was organised from here: the Casa do Douro, which regulated the whole industry, is in the town.',
    'The Museu do Douro on the quay, in a converted nineteenth-century warehouse, covers the region properly: the 1756 demarcation that made this the oldest protected wine region in the world, the phylloxera collapse, the terracing systems and the river trade before the dams.',
    'It is less attractive than Pinhão and more useful: the rail junction, the river cruises, the bus connections and the base for Lamego and the Alto Douro quintas. The Miradouro de São Leonardo da Galafura above the town is the best viewpoint in the valley.'
  ],
  see: [
    { n: 'Museu do Douro',
      d: 'In a converted warehouse on the quay, on the 1756 demarcation, the phylloxera and the river trade.' },
    { n: 'Miradouro de São Leonardo da Galafura',
      d: 'Above the town at six hundred metres, over a long bend of the river, and the best view in the valley.' },
    { n: 'The quay',
      d: 'Where the river cruises leave and the rabelos moored, with the rail line immediately behind.' },
    { n: 'The Casa do Douro',
      d: 'Which regulated the entire port industry, with a stained glass window on the wine trade inside.' },
    { n: 'The dams',
      d: 'Carrapatelo and Bagaúste, which made the river navigable and ended the rabelo trade, passed on the cruises.' },
    { n: 'Lamego',
      d: 'Fifteen minutes south, with the staircase sanctuary and the museum.' }
  ],
  when: 'April to June and September to October.',
  stay: 'A night, or use it as the transport hub.',
  move: 'Two hours by train from Porto São Bento, with connections on to Pinhão and Pocinho.',
  eat: 'Riverside restaurants on the quay, with Douro reds and the regional pork.'
},

'DOU-foz-coa-douro': {
  intro: [
    'The Douro Superior is the upper third of the valley, from Pinhão east to the Spanish border, and it is hotter, drier and emptier than the stretch below: schist and granite, almond and olive as well as vine, and villages of a few hundred people.',
    'It holds the Côa valley rock art, found in 1991 during the construction of a dam that was then cancelled after a public campaign: around a thousand engraved panels in the open air along seventeen kilometres of valley, dating from around 25,000 to 10,000 BC, which is the largest Palaeolithic open-air site in the world.',
    'Visits are by four-wheel drive from the Côa Museum at Vila Nova de Foz Côa, in small groups to three sites, and the engravings are best seen in low-angled light. The museum itself is a concrete wedge on a hill above the confluence and is a serious building.'
  ],
  see: [
    { n: 'The Côa rock art',
      d: 'Around a thousand open-air engraved panels over seventeen kilometres, from 25,000 to 10,000 BC.' },
    { n: 'Museu do Côa',
      d: 'A concrete wedge above the confluence, with the engravings explained and the campaign that stopped the dam.' },
    { n: 'The guided visits',
      d: 'By four-wheel drive in small groups to Canada do Inferno, Penascosa or Ribeira de Piscos, booked ahead.' },
    { n: 'Penascosa at dusk',
      d: 'The evening visit, when low light brings the engravings out, which is the one to ask for.' },
    { n: 'The almond blossom',
      d: 'Across the Douro Superior in February and early March, which is the local spring event.' },
    { n: 'Barca d’Alva',
      d: 'The Spanish border on the river, with the gorge and a cruise terminal, and the old railway to Salamanca.' }
  ],
  when: 'March to June and September to November. February for the almond. Summer here exceeds forty degrees.',
  stay: 'Two nights.',
  move: 'By car, or train to Pocinho and a taxi. Book the rock art visit before travelling.',
  eat: 'Vila Nova de Foz Côa, with Douro Superior reds, almonds and the regional pork.'
},

'DOU-mesao-frio': {
  intro: [
    'Mesão Frio is the westernmost municipality of the port region, at the point where the Serra do Marão closes the valley and the climate changes: west of here the Atlantic weather gets in and vines do not ripen the same way, which is why the demarcation line runs through it.',
    'The road over the Marão from Amarante, now largely replaced by a tunnel, climbs to over a thousand metres with views back to the coast and forward into the valley, and the old route is still driveable and is one of the best mountain roads in northern Portugal.',
    'Mesão Frio itself is small, with a baroque church and manor houses, and the appeal is the position: the first proper view of the Douro valley coming from Porto, from the Miradouro de Santa Cristina or from the road down into Régua, with terraces on both banks.'
  ],
  see: [
    { n: 'The Marão road',
      d: 'Over a thousand metres between Amarante and the Douro, with the coast behind and the valley ahead.' },
    { n: 'Miradouro de Santa Cristina',
      d: 'The first full view of the Douro valley coming from the west, with terraces on both banks.' },
    { n: 'The demarcation boundary',
      d: 'Which runs through the municipality, because west of the Marão the Atlantic weather changes the ripening.' },
    { n: 'The manor houses',
      d: 'Several eighteenth-century solares in and around the town, some now guest houses.' },
    { n: 'The Serra do Marão',
      d: 'Walking and the Alvão natural park immediately north, with waterfalls and granite villages.' },
    { n: 'Quinta da Pacheca',
      d: 'Across the river at Cambres, with wine barrel rooms to sleep in and a serious restaurant.' }
  ],
  when: 'April to June and September to October. October for the vine colour on the terraces.',
  stay: 'A night, or pass through on the way into the valley.',
  move: 'By car from Amarante over the Marão, or the tunnel on the A4. Trains stop at Mesão Frio.',
  eat: 'Local restaurants and the quinta dining rooms across the river at Cambres.'
},

'DOU-sao-joao-pesqueira': {
  intro: [
    'São João da Pesqueira is on the plateau above the south bank of the Douro, in the Cima Corgo, and it has more vineyard area than any other municipality in the demarcated region, which makes it the largest producer of port grapes anywhere.',
    'The town itself is unremarkable and the reason to come is the Miradouro de São Salvador do Mundo, a few kilometres north, where seven small chapels stand on a rock outcrop over the Valeira gorge, with the river a long way below and the terraces on both sides.',
    'The Valeira gorge below it was the last obstacle to navigation on the Douro, a rock barrier blasted out in 1792 after a landslide had blocked it, and the Baron Forrester, the English port shipper who mapped the valley, drowned there in 1861 when his boat capsized in the rapids.'
  ],
  see: [
    { n: 'São Salvador do Mundo',
      d: 'Seven chapels on a rock outcrop over the Valeira gorge, with the river far below and terraces on both sides.' },
    { n: 'The Valeira gorge',
      d: 'The last navigation obstacle on the Douro, blasted in 1792, where Baron Forrester drowned in 1861.' },
    { n: 'The vineyard area',
      d: 'The largest of any municipality in the demarcated region, which is visible from any high point.' },
    { n: 'Quinta do Vesúvio',
      d: 'One of the great estates, Symington-owned, on the river downstream, with the terraces visible from the water.' },
    { n: 'The town',
      d: 'A pelourinho, a baroque church and a wine museum, which is a half hour.' },
    { n: 'The Valeira dam',
      d: 'Which drowned the rapids in 1976, with a lock, passed by the river cruises.' }
  ],
  when: 'April to June and September to October.',
  stay: 'Half a day, or a night at one of the quintas nearby.',
  move: 'By car from Pinhão, half an hour on terraced roads.',
  eat: 'The town has plain restaurants. The quintas round it have better.'
},

'MIN-bom-jesus': {
  intro: [
    'Bom Jesus do Monte stands above Braga at the top of a baroque staircase of five hundred and seventy-seven steps, laid out from 1722 in a zigzag of terraces with chapels, fountains and statues, and it is the finest sacred staircase in Europe.',
    'The design is a programme. The first section, the Portico Way, has chapels of the Passion; then the Staircase of the Five Senses, with fountains representing sight, hearing, smell, touch and taste; then the Staircase of the Three Virtues, with faith, hope and charity. The ascent is intended as a progressive purification.',
    'A water-balance funicular built in 1882 runs beside it, the oldest of its kind still operating anywhere: two cars connected by a cable, with the upper one filling its tank with water until it is heavy enough to descend and pull the other up. It uses no external power at all.'
  ],
  see: [
    { n: 'The staircase',
      d: 'Five hundred and seventy-seven steps in a zigzag of terraces with chapels, fountains and statues from 1722.' },
    { n: 'The Staircase of the Five Senses',
      d: 'Five fountains representing sight, hearing, smell, touch and taste, each with water running from the relevant feature.' },
    { n: 'The funicular',
      d: 'From 1882, water-balanced, using no external power, and the oldest of its kind still operating.' },
    { n: 'The church',
      d: 'Neoclassical, finished in 1811, at the top, with a terrace over Braga and the Minho.' },
    { n: 'The park',
      d: 'Woodland behind the church with grottoes, a lake and nineteenth-century follies, which almost nobody walks.' },
    { n: 'The Sameiro sanctuary',
      d: 'A kilometre further up the hill, larger and plainer, with an even wider view.' }
  ],
  when: 'Year round. Climb the steps rather than taking the funicular up; the programme only works in order.',
  stay: 'Two hours.',
  move: 'Bus 2 from Braga city centre, twenty minutes, to the foot of the steps.',
  eat: 'Restaurants and a hotel at the top. Braga for better.'
},

'MIN-guimaraes': {
  intro: [
    'Guimarães is where Portugal began. Afonso Henriques was born here around 1109, and after defeating his mother’s forces at the battle of São Mamede outside the town in 1128 he began the process that made him the first king of a country separate from León. A wall in the centre reads, Aqui nasceu Portugal.',
    'The castle he was reportedly born in stands above the town, a tenth-century foundation with a square keep, and beside it is the Paço dos Duques de Bragança, a fifteenth-century ducal palace heavily and controversially reconstructed under Salazar in the 1930s and 1940s.',
    'The medieval centre below is a UNESCO site and is among the best preserved in Portugal: granite and timber houses with overhanging upper storeys, arcaded squares, and a street plan that has not changed. A cable car runs up the Penha hill behind the town, which gives the whole Minho.'
  ],
  see: [
    { n: 'The castle',
      d: 'Tenth-century foundation with a square keep, where Afonso Henriques was reportedly born around 1109.' },
    { n: 'Paço dos Duques',
      d: 'A fifteenth-century ducal palace, heavily reconstructed in the 1930s, with tapestries and the ducal chapel.' },
    { n: 'The medieval centre',
      d: 'Granite and timber with overhanging storeys, arcaded squares and an unchanged street plan.' },
    { n: 'Largo da Oliveira',
      d: 'The main square, with a Gothic shrine commemorating the battle of the Salado and the arcaded town hall.' },
    { n: 'Museu Alberto Sampaio',
      d: 'In a Romanesque cloister, holding the tunic João I wore at Aljubarrota in 1385 and a silver altarpiece taken from the Castilians.' },
    { n: 'The Penha cable car',
      d: 'Up the hill behind the town to four hundred and seventeen metres, with the whole Minho from the top.' }
  ],
  when: 'Year round. The Gualterianas festival in early August fills the town.',
  stay: 'A night.',
  move: 'An hour and ten by train from Porto São Bento.',
  eat: 'Minho food: rojões, papas de sarrabulho and the vinho verde. The tortas de Guimarães are the local sweet.'
},

'MIN-peneda-geres': {
  intro: [
    'The Peneda-Gerês is the only national park in Portugal, declared in 1971, covering around seventy thousand hectares of granite mountain along the Spanish border in the far north, rising to one thousand five hundred and forty-five metres and holding the wettest weather in the country.',
    'It has wolves, roe deer, wild boar, golden eagles and the garrano, a small native horse that runs semi-wild on the uplands and is one of the oldest breeds in Europe. The Barrosã cattle are herded in a system of communal summer pasture that is still worked in some villages.',
    'The villages are the other half: granite and thatch, with espigueiros, raised stone granaries on stilts, at Lindoso and Soajo, where thirty or so stand in a row and look from a distance like a cemetery. Roman milestones from the Via Nova road through the mountains stand in the Mata da Albergaria.'
  ],
  see: [
    { n: 'The espigueiros',
      d: 'Raised stone granaries on stilts, around thirty in a row at Soajo and more at Lindoso, which look like tombs.' },
    { n: 'The garranos',
      d: 'Small semi-wild native horses on the uplands, among the oldest breeds in Europe.' },
    { n: 'Cascata do Arado and Tahiti',
      d: 'Waterfalls and river pools near Gerês, which are the best swimming in the park in summer.' },
    { n: 'The Via Nova milestones',
      d: 'Roman road markers still standing in the Mata da Albergaria, on the route from Braga to Astorga.' },
    { n: 'Pitões das Júnias',
      d: 'A village at a thousand metres with a ruined Cistercian monastery below it and a waterfall beyond.' },
    { n: 'Miradouro da Pedra Bela',
      d: 'Above Gerês at eight hundred metres, over the Caniçada reservoir and the mountains.' }
  ],
  when: 'May to October. The park is the wettest place in Portugal and winter closes the high roads.',
  stay: 'Three nights.',
  move: 'By car from Braga, an hour to Gerês. Public transport into the park is thin.',
  eat: 'Barrosã beef, smoked sausages, mountain bread and the vinho verde. Village restaurants in Gerês and Soajo.'
},

'MIN-braga': {
  intro: [
    'Braga was Bracara Augusta, founded by the Romans in 16 BC, and it has been the seat of an archbishop since the third century, which makes it the oldest archdiocese in the Iberian peninsula. The saying is that Lisbon plays, Porto works, Coimbra studies and Braga prays.',
    'The cathedral is the oldest in Portugal, begun in 1070, and is a sequence of additions from Romanesque through Manueline to baroque, with a treasury holding the eleventh-century chalice of Mumadona and the chapel of the Kings containing the tomb of Henry of Burgundy, the father of the first king.',
    'Its Holy Week is the most elaborate in Portugal, with hooded processions through the streets, and the town also has a very large student population from the Minho university, which gives it a nightlife that sits oddly beside the ecclesiastical architecture and makes it a more interesting place than its reputation suggests.'
  ],
  see: [
    { n: 'The cathedral',
      d: 'Begun 1070, the oldest in Portugal, with a treasury and the tomb of the first king’s father.' },
    { n: 'Bom Jesus do Monte',
      d: 'The baroque staircase sanctuary above the town, with the 1882 water-balance funicular beside it.' },
    { n: 'Semana Santa',
      d: 'The most elaborate Holy Week in Portugal, with hooded night processions through the streets.' },
    { n: 'Capela de São Frutuoso',
      d: 'A seventh-century Visigothic chapel on a Greek cross plan, which is among the oldest buildings in Portugal.' },
    { n: 'Museu dos Biscainhos',
      d: 'An eighteenth-century noble house with its interiors and a baroque garden, which is quiet and good.' },
    { n: 'The student nightlife',
      d: 'Around the Praça da República and Rua do Souto, which is not what the city’s reputation suggests.' }
  ],
  when: 'Year round. Holy Week for the processions, and São João in late June.',
  stay: 'Two nights.',
  move: 'An hour by train from Porto Campanhã.',
  eat: 'Bacalhau à Braga, papas de sarrabulho, frigideiras and the pudim Abade de Priscos.'
},

'MIN-ponte-de-lima': {
  intro: [
    'Ponte de Lima is the oldest town in Portugal by charter, granted in 1125, and it is named for the bridge: a Roman crossing of the Lima rebuilt in the fourteenth century, with the medieval arches on the town side and the Roman ones on the far bank still carrying a cobbled approach.',
    'It is the centre of vinho verde country, and the countryside round it is full of solares, seventeenth and eighteenth-century manor houses, many of which take guests under a scheme called Turismo de Habitação that began here in the 1980s. Staying in one is the best way to use the town.',
    'The fortnightly Monday market has run since the twelfth century along the riverbank and is among the oldest in Portugal, and the Feiras Novas in September is a large and genuinely local festival with a procession, fireworks and brass bands competing against each other across the river.'
  ],
  see: [
    { n: 'The bridge',
      d: 'Roman on the far bank and medieval on the town side, with a cobbled approach still in use.' },
    { n: 'The Monday market',
      d: 'Fortnightly along the riverbank, running since the twelfth century, and among the oldest in the country.' },
    { n: 'The solares',
      d: 'Seventeenth and eighteenth-century manor houses in the countryside, many taking guests.' },
    { n: 'Feiras Novas',
      d: 'In September, with processions, fireworks and brass bands competing across the river, which is a real local festival.' },
    { n: 'The vinho verde',
      d: 'Loureiro and Alvarinho from the surrounding quintas, several open for tasting.' },
    { n: 'The riverside walk',
      d: 'Along both banks with sand on the town side, which is used as a river beach in summer.' }
  ],
  when: 'May to October. September for the Feiras Novas.',
  stay: 'Two nights, in one of the solares.',
  move: 'By car or bus from Braga or Viana do Castelo, forty minutes.',
  eat: 'Arroz de sarrabulho, which is the local dish and is heavy, with vinho verde.'
},

'MIN-viana-do-castelo': {
  intro: [
    'Viana do Castelo is at the mouth of the Lima, and it made its money on the Newfoundland cod fishery and the Brazil trade in the sixteenth and seventeenth centuries, which paid for the Renaissance and Manueline buildings round the Praça da República.',
    'Above the town the Santa Luzia basilica stands on a hill at two hundred and twenty-eight metres, reached by a funicular of 1923, and its dome can be climbed for a view that National Geographic once called one of the best in the world, over the river mouth and the coast. The Celtic hillfort of Santa Luzia is excavated behind it.',
    'The town is also the centre of the Minho folk tradition, with the Romaria de Nossa Senhora da Agonia in August, when women process in the regional costume wearing the gold filigree jewellery that the town has made for centuries, in quantities that represent a family’s accumulated wealth.'
  ],
  see: [
    { n: 'Santa Luzia',
      d: 'A basilica on a hill at two hundred and twenty-eight metres, with a climbable dome and the coast from it.' },
    { n: 'The funicular',
      d: 'From 1923, the longest in Portugal, running up to the basilica in seven minutes.' },
    { n: 'Praça da República',
      d: 'With a Renaissance fountain, the old almshouse and the sixteenth-century town hall.' },
    { n: 'Romaria da Agonia',
      d: 'In August, with women in Minho costume wearing the gold filigree, which is the best folk festival in Portugal.' },
    { n: 'Gil Eannes',
      d: 'A hospital ship for the Newfoundland cod fleet, moored in the harbour and open as a museum.' },
    { n: 'The citânia',
      d: 'A Celtic hillfort excavated behind the basilica, with foundations of round houses.' }
  ],
  when: 'May to October. The third weekend of August for the Romaria.',
  stay: 'Two nights.',
  move: 'An hour and a half by train from Porto.',
  eat: 'Bacalhau, the Minho shellfish and the vinho verde. The Praça da Erva market area.'
},

'MIN-amarante': {
  intro: [
    'Amarante sits on the Tâmega under the Serra do Marão, with a granite bridge of 1790 crossing to a monastery whose church stands directly on the riverbank, which is the view the town is known for and which appears in a good deal of Portuguese painting.',
    'The monastery of São Gonçalo holds the tomb of the thirteenth-century hermit who gave the town its patron saint, and the tradition attached to him is a fertility one: unmarried people touch the tomb, and the town sells phallic sweet breads called doces de São Gonçalo in June, which the Estado Novo tried and failed to suppress.',
    'The Museu Amadeo de Souza-Cardoso in the monastery cloister holds work by the modernist painter, who was born nearby and died in the 1918 influenza pandemic at thirty, and whose paintings are among the most interesting Portuguese art of the century. The bridge was also defended against the French in 1809 for fourteen days.'
  ],
  see: [
    { n: 'The bridge and monastery',
      d: 'A granite bridge of 1790 with the São Gonçalo church directly on the riverbank, which is the town’s image.' },
    { n: 'Museu Amadeo de Souza-Cardoso',
      d: 'In the cloister, with work by the modernist who died at thirty in the 1918 pandemic.' },
    { n: 'The tomb of São Gonçalo',
      d: 'With a fertility tradition attached, and the phallic sweet breads sold in the town in June.' },
    { n: 'The river',
      d: 'Boats and kayaks on the Tâmega, with willows and the monastery reflected.' },
    { n: 'The 1809 defence',
      d: 'The bridge was held against the French for fourteen days, which the town commemorates.' },
    { n: 'The Serra do Marão',
      d: 'Behind the town, with the old road over to the Douro and walking at over a thousand metres.' }
  ],
  when: 'April to October. The first weekend of June for the São Gonçalo festival.',
  stay: 'A night.',
  move: 'An hour by car or bus from Porto. The railway branch here closed in 2009.',
  eat: 'The convent sweets, which are numerous, and the Minho cooking with vinho verde.'
},

'MIN-barcelos': {
  intro: [
    'Barcelos holds the largest weekly market in Portugal, every Thursday on a field of several hectares in the middle of the town, selling pottery, poultry, textiles, agricultural tools, livestock and produce, and it has run on that day since the fifteenth century.',
    'It is also the origin of the Galo de Barcelos, the painted ceramic cockerel that has become the standard Portuguese souvenir. The story is of a pilgrim condemned to hang who said that a roasted cockerel on the judge’s table would crow to prove his innocence, which it did. A fourteenth-century stone cross in the museum depicts the scene.',
    'The pottery is made in the surrounding parishes, and the most interesting of it is the figurado, hand-modelled figures in the tradition of Rosa Ramalho, who began making them in the 1950s in her seventies and whose grotesque, inventive pieces turned a craft into something closer to folk art.'
  ],
  see: [
    { n: 'The Thursday market',
      d: 'Several hectares of pottery, poultry, tools, livestock and produce, the largest in Portugal since the fifteenth century.' },
    { n: 'The figurado pottery',
      d: 'Hand-modelled figures in the Rosa Ramalho tradition, sold at the market and in workshops around the town.' },
    { n: 'Museu Arqueológico',
      d: 'In the roofless ruins of the ducal palace above the river, with the fourteenth-century cross of the cockerel legend.' },
    { n: 'The medieval bridge',
      d: 'Fourteenth century over the Cávado, with the ruined palace and the Igreja Matriz beside it.' },
    { n: 'Museu de Olaria',
      d: 'On Portuguese pottery, which puts the local ware in a national context.' },
    { n: 'The galo',
      d: 'Made here and sold everywhere in Portugal, with the better pieces still hand-painted in the local workshops.' }
  ],
  when: 'Thursday, for the market, which is the entire reason to come. The Festas das Cruzes is in early May.',
  stay: 'Half a day.',
  move: 'Fifty minutes by train from Porto, with the station five minutes from the market field.',
  eat: 'Market food stalls, with roast chicken and the Minho sausages, plus vinho verde.'
},

'MIN-citania-briteiros': {
  intro: [
    'The Citânia de Briteiros is a Celtic-Iberian hillfort on a hill between Braga and Guimarães, occupied from around the fourth century BC into the Roman period, and it is the largest and most completely excavated castro in Portugal.',
    'Around a hundred and fifty round and oval house foundations have been uncovered, laid out along paved streets with drainage channels, walls and a water system, and two houses have been fully reconstructed with thatched roofs to show how they stood. Martins Sarmento began digging here in 1875.',
    'The site also has a pedra formosa, the carved stone front of a ritual bath structure of a type found only in the north-west of Iberia, whose purpose is still argued over. The Sarmento museum in Guimarães holds the finds, including the Colossus of Pedralva and a collection of carved stone.'
  ],
  see: [
    { n: 'The house foundations',
      d: 'Around a hundred and fifty round and oval structures on paved streets with drainage, excavated since 1875.' },
    { n: 'The reconstructed houses',
      d: 'Two rebuilt with thatch to full height, which is the only way to picture how the settlement looked.' },
    { n: 'The pedra formosa',
      d: 'The carved front of a ritual bath structure, a form found only in north-west Iberia, with a disputed purpose.' },
    { n: 'The water system',
      d: 'Channels, cisterns and a spring, which is the most impressive piece of engineering on the site.' },
    { n: 'The walls',
      d: 'Three concentric lines of defence round the hill, with the gates visible.' },
    { n: 'Museu Martins Sarmento',
      d: 'In Guimarães, holding the finds including the Colossus of Pedralva and the carved stonework.' }
  ],
  when: 'April to October. Clear weather; the hill is exposed and the site is entirely open.',
  stay: 'An hour and a half.',
  move: 'By car from Guimarães or Braga, twenty-five minutes.',
  eat: 'Nothing on site. Guimarães or Braga.'
},

'MIN-valenca': {
  intro: [
    'Valença do Minho sits on the Portuguese bank of the Minho directly opposite Tui in Spain, and it is a double fortress: two polygonal bastioned enceintes connected by a bridge over a ditch, built in the seventeenth and eighteenth centuries to the Vauban pattern, with five kilometres of wall.',
    'Inside the walls is a small town of granite streets, churches and a pousada, and the whole thing is intact: the gates, the ravelins, the covered ways and the demilune outworks. It is among the best-preserved bastioned fortresses in Europe and it is free to walk round.',
    'The town trades on cross-border shopping, with Spanish visitors coming for linen and towels, which fills the streets inside the walls with shops selling exactly that. Eiffel’s iron bridge of 1886 carries the railway and road across to Tui, which can be walked in fifteen minutes.'
  ],
  see: [
    { n: 'The fortress',
      d: 'Two bastioned enceintes with five kilometres of wall, intact gates and outworks, free to walk.' },
    { n: 'The ramparts',
      d: 'Walkable the whole circuit, with the Minho, Spain and the Tui cathedral opposite.' },
    { n: 'The Eiffel bridge',
      d: 'From 1886, carrying road and rail to Spain, walkable in fifteen minutes to Tui.' },
    { n: 'Tui',
      d: 'Over the bridge: a Spanish cathedral town on a hill, which makes an easy half day.' },
    { n: 'The linen shops',
      d: 'Inside the walls, selling to Spanish visitors, which is what the streets are now given over to.' },
    { n: 'The walled town',
      d: 'Granite streets, churches and a pousada inside the enceinte, which takes an hour to walk.' }
  ],
  when: 'Year round. The fortress works in any weather and is uncrowded outside summer weekends.',
  stay: 'Half a day.',
  move: 'An hour and a half by train from Porto on the Minho line.',
  eat: 'Lamprey in season from the Minho, which is a local speciality, plus salmon and the vinho verde.'
},

'BEI-coimbra': {
  intro: [
    'The University of Coimbra was founded in 1290 and has been on this hill since 1537, when João III moved it into the royal palace, which makes it one of the oldest continuously operating universities in Europe. The upper town is effectively the university and is a UNESCO site.',
    'The Biblioteca Joanina, built between 1717 and 1728, is the reason most visitors come: three halls of gilded wood and painted ceilings holding around sixty thousand volumes from before 1800, with a bat colony kept to eat the insects that would destroy the bindings, and a prison in the basement.',
    'Coimbra also has its own fado, sung only by men and only by those connected to the university, in academic gowns, with a different repertoire and a serenade tradition under the windows of the town. It is applauded by coughing rather than clapping, which is a specific local convention.'
  ],
  see: [
    { n: 'Biblioteca Joanina',
      d: 'Three halls of gilded wood with sixty thousand pre-1800 volumes, a bat colony and a prison beneath.' },
    { n: 'The Capela de São Miguel',
      d: 'The university chapel, tiled and with a 1733 baroque organ of over two thousand pipes.' },
    { n: 'The Paço das Escolas',
      d: 'The old royal palace, with the Sala dos Capelos where degrees are conferred and a balcony over the city.' },
    { n: 'Coimbra fado',
      d: 'Sung by men in academic gowns with its own repertoire, applauded by coughing rather than clapping.' },
    { n: 'Mosteiro de Santa Clara-a-Velha',
      d: 'A Gothic monastery that silted up under the Mondego and was excavated from 1995, with a visitor centre.' },
    { n: 'The Sé Velha',
      d: 'The old cathedral, Romanesque and fortified, which is the best medieval building in the lower town.' }
  ],
  when: 'Year round. The Queima das Fitas student festival in May fills the city.',
  stay: 'Two nights.',
  move: 'An hour and three quarters by train from Lisbon or an hour from Porto, to Coimbra-B then a shuttle.',
  eat: 'Leitão da Bairrada, suckling pig from the district north of the city, and the Bairrada sparkling wine.'
},

'BEI-serra-da-estrela': {
  intro: [
    'The Serra da Estrela is the highest range in mainland Portugal, reaching one thousand nine hundred and ninety-three metres at the Torre, and the only place in the country with reliable winter snow and a ski station, which is modest and has a tower on the summit built to take the mountain over two thousand metres.',
    'It is glaciated, which is unusual this far south: the Zêzere valley is a textbook U-shaped glacial trough, and there are moraines, glacial lakes and ice-polished granite across the plateau. The natural park covering it is the largest protected area in Portugal at around a hundred thousand hectares.',
    'The cheese is the other reason to come. Queijo Serra da Estrela is made from the milk of Bordaleira sheep and set with thistle rather than animal rennet, which gives it a soft paste eaten by cutting the top off the rind and spooning it out, and it is among the best cheeses in Europe.'
  ],
  see: [
    { n: 'The Torre',
      d: 'One thousand nine hundred and ninety-three metres, with a tower on top built to pass two thousand, reachable by road.' },
    { n: 'The Zêzere valley',
      d: 'A textbook U-shaped glacial trough, best seen from the road above Manteigas.' },
    { n: 'Queijo Serra da Estrela',
      d: 'Sheep cheese set with thistle, eaten by spooning out the paste, and among the best in Europe.' },
    { n: 'Covão dos Conchos',
      d: 'A funnel-shaped spillway in a lake that looks like a hole in the water, reached on a two-hour walk.' },
    { n: 'The glacial lakes',
      d: 'Lagoa Comprida and others on the plateau, with ice-polished granite and moraines round them.' },
    { n: 'Manteigas and Loriga',
      d: 'Mountain villages with granite houses, river beaches in summer and cheese sold at the door.' }
  ],
  when: 'May to October for walking, January to March for snow. Autumn for the cheese season starting.',
  stay: 'Three nights.',
  move: 'By car from Coimbra or Covilhã. There is no useful public transport on the plateau.',
  eat: 'The cheese, mountain bread, smoked sausages and the Dão wines from the slopes below.'
},

'BEI-aveiro': {
  intro: [
    'Aveiro sits on a lagoon of around eleven thousand hectares called the Ria de Aveiro, formed when a sandbar closed off a bay in the sixteenth century, and the town is cut by three canals worked by moliceiros, flat-bottomed boats with a curved prow painted with scenes that are often cheerfully obscene.',
    'Those boats collected moliço, lagoon weed used as fertiliser, and the trade has gone; the boats now carry visitors. The lagoon also produces salt in pans that have been worked since the tenth century, several of which are open to visit and one of which offers a salt-water bathing experience.',
    'Aveiro has a dense concentration of art nouveau buildings from the early twentieth century, when Brazilian emigrant money came back, with a museum devoted to them. Costa Nova on the coast has striped wooden fishermen’s houses, and the ovos moles, egg yolk and sugar in a wafer shell, are protected by appellation.'
  ],
  see: [
    { n: 'The moliceiro trips',
      d: 'Flat-bottomed painted boats on the canals, forty-five minutes, with prow paintings that are often obscene.' },
    { n: 'The art nouveau',
      d: 'A dense set of early twentieth-century façades, with a museum in one of them on the main canal.' },
    { n: 'Costa Nova',
      d: 'Striped wooden fishermen’s houses on the coast fifteen minutes away, which are the town’s other photograph.' },
    { n: 'The salt pans',
      d: 'Worked since the tenth century, with several open to visit and one offering salt-water bathing.' },
    { n: 'Ovos moles',
      d: 'Egg yolk and sugar in a wafer shell, protected by appellation, made in the town for centuries.' },
    { n: 'Museu de Aveiro',
      d: 'In the old convent, with the tomb of Princess Joana in inlaid marble, which is exceptional.' }
  ],
  when: 'April to October. The lagoon is best in clear weather.',
  stay: 'A night.',
  move: 'Two and a half hours by train from Lisbon or forty minutes from Porto.',
  eat: 'Eels from the lagoon, caldeirada, ovos moles and the Bairrada sparkling wine.'
},

'BEI-conimbriga': {
  intro: [
    'Conímbriga is the largest and best-excavated Roman site in Portugal, a town of perhaps ten thousand people at its height, which was originally an Iron Age settlement and became a municipium under Augustus, growing on the road from Olisipo to Bracara Augusta.',
    'What survives is the forum, baths, an aqueduct, a defensive wall thrown up in a hurry in the late third century using material robbed from the town’s own buildings, and above all the houses: the Casa dos Repuxos has around six hundred square metres of mosaic and a peristyle garden with working fountains replicated from the Roman system.',
    'The town declined after Suevi raids in the fifth century and the population moved to what became Coimbra, taking the name with them. A good museum on the site holds the finds and explains the layout, and it is twenty minutes from Coimbra with almost no visitors.'
  ],
  see: [
    { n: 'Casa dos Repuxos',
      d: 'Around six hundred square metres of mosaic round a peristyle garden with the fountain system replicated and working.' },
    { n: 'The wall',
      d: 'Thrown up in the late third century from material robbed out of the town’s own buildings, which is legible in it.' },
    { n: 'Casa de Cantaber',
      d: 'A large private house with its own baths, pools and a courtyard, among the biggest in the Roman west.' },
    { n: 'The forum',
      d: 'With the podium of the temple and the surrounding portico, excavated and interpreted.' },
    { n: 'The baths',
      d: 'With the hypocaust floor supports exposed, which shows how the heating worked.' },
    { n: 'The museum',
      d: 'On site, with the finds, mosaics and an explanation of the move to Coimbra after the fifth century.' }
  ],
  when: 'Year round. Closed Mondays. Mornings for the mosaics in low light.',
  stay: 'Two hours.',
  move: 'By car from Coimbra, twenty minutes, or bus to Condeixa and a walk.',
  eat: 'Condeixa-a-Nova nearby. This is suckling pig country.'
},

'BEI-piodao': {
  intro: [
    'Piódão is built into a fold of the Serra do Açor in schist, with every house in the same dark grey stone and blue-painted window frames, stacked up a steep slope in terraces so that the roofs of one row are at the level of the doors above.',
    'The blue paint has a practical explanation: the village shop stocked only blue, because it was the cheapest pigment available, and the convention stuck. The one white building is the church, rebuilt in the nineteenth century and deliberately different.',
    'Until 1970 there was no road. The village was reached on foot or by mule, which is why it survived unaltered and why the population fell to a few dozen. It is now a schist village on the official route of them, with guest houses, and the terraced slopes round it are being replanted after fires in 2017.'
  ],
  see: [
    { n: 'The village',
      d: 'Schist houses with blue window frames stacked up a slope in terraces, which is the whole reason to come.' },
    { n: 'The viewpoint',
      d: 'On the road in from Arganil, where the village appears as a single composition in the fold of the hill.' },
    { n: 'The church',
      d: 'The one white building, rebuilt in the nineteenth century, which stands out deliberately.' },
    { n: 'The blue paint',
      d: 'Explained by the shop stocking only the cheapest pigment, which became the village convention.' },
    { n: 'Foz d’Égua',
      d: 'Three kilometres away: a river beach at a confluence with a suspension footbridge, which is the swimming.' },
    { n: 'The Serra do Açor',
      d: 'Walking paths from the village through terraced schist slopes, which are being replanted after the 2017 fires.' }
  ],
  when: 'April to June and September to November. Evenings, when the day visitors have gone.',
  stay: 'A night, which is the difference between this and a coach stop.',
  move: 'By car from Coimbra, an hour and a half on winding mountain roads.',
  eat: 'A few restaurants in the village, with mountain food, goat and the local sausages.'
},

'BEI-aldeias-do-xisto': {
  intro: [
    'The Aldeias do Xisto are twenty-seven schist villages in the mountains of central Portugal, grouped under a single programme since 2007 that funded restoration and promotion in a region that had lost most of its population to emigration and to Lisbon.',
    'They are built entirely in the local dark schist, which splits into flat slabs and was used for walls, roofs, paving and terracing, and the construction is dry-stone in many cases. The villages sit in the Serra da Lousã, the Serra do Açor and the Zêzere valley, mostly at between four hundred and eight hundred metres.',
    'Several, including Candal, Casal Novo and Talasnal in the Lousã, were completely abandoned and have been partly reoccupied by the restoration programme. There are also river beaches, called praias fluviais, dammed and sanded sections of mountain stream which are the local summer swimming.'
  ],
  see: [
    { n: 'Talasnal and Candal',
      d: 'Abandoned Lousã villages partly reoccupied, reached on foot or by narrow road, with no cars inside.' },
    { n: 'Piódão',
      d: 'The most visited of the twenty-seven, in the Serra do Açor, with blue window frames.' },
    { n: 'The river beaches',
      d: 'Dammed and sanded sections of mountain stream, with lifeguards in summer, which is how the villages are used in August.' },
    { n: 'The walking network',
      d: 'Marked paths between villages through terraced schist, with several linked circuits.' },
    { n: 'Fernandaires and Gondramaz',
      d: 'Smaller and emptier, which gives a better sense of what the whole region looked like before the programme.' },
    { n: 'The schist construction',
      d: 'Dry-stone walls, slab roofs and terracing all in the same dark stone, which is the character of the whole area.' }
  ],
  when: 'April to June and September to October. July and August for the river beaches.',
  stay: 'Two or three nights.',
  move: 'A car is necessary. Lousã and Góis are the bases for the northern cluster.',
  eat: 'Mountain food: goat, chanfana, cured sausages and the honey. Village restaurants in the larger ones.'
},

'BEI-buçaco': {
  intro: [
    'The Mata Nacional do Buçaco is a hundred and five hectares of walled forest on a ridge north of Coimbra, planted by Carmelite monks from 1628 with species brought back by Portuguese navigators, which makes it one of the oldest deliberate arboretums in the world.',
    'It holds around two hundred and fifty species, including Mexican cedars planted in the seventeenth century that are now among the tallest trees in Portugal, with the Via Sacra, a path of chapels through the woods, fountains, and the Fonte Fria, a staircase with water running down a hundred and forty-four steps.',
    'In 1810 Wellington defeated Massena on the ridge, which is marked by an obelisk and a small military museum. In 1888 the royal family built a neo-Manueline hunting palace in the middle of the forest, which is now a hotel and is the most extravagantly decorated building of its kind in Portugal.'
  ],
  see: [
    { n: 'The forest',
      d: 'A hundred and five hectares walled since 1628 with around two hundred and fifty species from the navigations.' },
    { n: 'Palace Hotel do Bussaco',
      d: 'A neo-Manueline royal hunting lodge of 1888 covered in azulejo and carving, now a hotel open to walk into.' },
    { n: 'Fonte Fria',
      d: 'Water running down a hundred and forty-four steps into a pool, which is the best set piece in the woods.' },
    { n: 'The Via Sacra',
      d: 'A path of chapels with life-size terracotta figures of the Passion, laid out by the monks.' },
    { n: 'The 1810 battlefield',
      d: 'Where Wellington beat Massena, with an obelisk on the ridge and a small military museum.' },
    { n: 'The Mexican cedars',
      d: 'Planted in the seventeenth century, now among the tallest trees in Portugal.' }
  ],
  when: 'Year round. Autumn for colour, spring for the camellias and the water.',
  stay: 'Three hours.',
  move: 'By car from Coimbra, half an hour, or bus to Luso and a walk up.',
  eat: 'The palace hotel dining room, or Luso village below, which bottles the local water.'
},

'BEI-monsanto-beira': {
  intro: [
    'Sortelha is a walled village on a granite outcrop in the Beira Baixa, with a complete thirteenth-century wall circuit, a castle keep, and perhaps thirty residents inside the walls, which makes it the emptiest of the Portuguese historic villages and the quietest.',
    'It sits among enormous rounded granite boulders, with houses built against and between them, and the walls run along the top of rock faces so that the defence was partly natural. The circuit can be walked, with no handrails, and the drops are substantial.',
    'There is a pelourinho, a Manueline doorway on the former town hall, a granite head carved into a boulder below the walls called the kissing rocks, and almost nothing else. The village was a border fortress facing Castile and lost its purpose when the frontier settled, after which nothing was built for five hundred years.'
  ],
  see: [
    { n: 'The wall circuit',
      d: 'Thirteenth century and complete, walkable along rock faces with no handrails and real drops.' },
    { n: 'The keep',
      d: 'Climbable, with the Beira Baixa plain and the Serra da Estrela on the horizon.' },
    { n: 'The boulder houses',
      d: 'Built against and between enormous rounded granite blocks, which do much of the structural work.' },
    { n: 'The kissing rocks',
      d: 'Two boulders below the walls that from one angle appear as facing heads, which is the village’s small legend.' },
    { n: 'The emptiness',
      d: 'Around thirty residents inside the walls, which makes evenings here genuinely silent.' },
    { n: 'Monsanto',
      d: 'Forty minutes east: the other great granite village, where the boulders are used as roofs.' }
  ],
  when: 'April to June and September to November. The granite holds heat in summer.',
  stay: 'Two hours, or a night in one of the few guest houses inside the walls.',
  move: 'By car from Covilhã or Guarda, forty minutes.',
  eat: 'Two or three restaurants in the village, with Beira mountain food and Serra cheese.'
},

'BEI-figueira-da-foz': {
  intro: [
    'Figueira da Foz sits at the mouth of the Mondego and has one of the widest urban beaches in Europe: the sand runs several hundred metres from the promenade to the water, which is why the municipality installed boardwalks across it so that people could reach the sea without crossing it barefoot.',
    'It was a fashionable resort from the late nineteenth century, with a casino that opened in 1884 and that during the Second World War was a gathering point for refugees and agents in the same way Estoril was. The belle époque villas along the front date from that period.',
    'The surf is the current draw. Cabedelo, on the south side of the river mouth, is a consistent left-hand point that works most of the year and has hosted international events, and the Buarcos and Murtinheira breaks north of the town are good in the right swell. The Serra da Boa Viagem behind gives the view.'
  ],
  see: [
    { n: 'The beach',
      d: 'Several hundred metres of sand from promenade to water, with boardwalks installed to cross it.' },
    { n: 'Cabedelo',
      d: 'A consistent left point on the south side of the river mouth, which works most of the year.' },
    { n: 'The casino',
      d: 'Opened 1884, a refugee and intelligence gathering point in the Second World War, still operating.' },
    { n: 'Serra da Boa Viagem',
      d: 'The wooded hill behind the town, with viewpoints over the beach, the river and the coast.' },
    { n: 'Buarcos',
      d: 'The old fishing quarter north along the front, with a fort and better fish restaurants than the centre.' },
    { n: 'The salt pans',
      d: 'In the Mondego estuary behind the town, worked by hand, with a salt museum.' }
  ],
  when: 'June to September for the beach, autumn and winter for the surf.',
  stay: 'Two nights.',
  move: 'Two and a quarter hours by train from Lisbon, or an hour from Coimbra.',
  eat: 'Fish and shellfish at Buarcos, with the Mondego eels and the Bairrada wines.'
},

'BEI-viseu': {
  intro: [
    'Viseu is the capital of the Dão wine region, on a hill in the middle of the Beira Alta, and its old town round the cathedral is granite, compact and almost entirely unvisited by foreign tourists, which makes it one of the better undiscovered Portuguese cities.',
    'The Museu Grão Vasco, in the former bishop’s palace beside the cathedral, holds the work of Vasco Fernandes, the sixteenth-century painter who led the Viseu school, including fourteen panels from the cathedral altarpiece. It is the most important collection of Portuguese Renaissance painting anywhere.',
    'The cathedral itself has a Manueline vault with ribs carved as knotted ropes, two cloisters and a treasury, and across the square the Igreja da Misericórdia is a baroque façade in white and granite. The Dão vineyards round the city produce the most structured reds in Portugal after the Douro.'
  ],
  see: [
    { n: 'Museu Grão Vasco',
      d: 'Vasco Fernandes and the Viseu school, including fourteen cathedral altarpiece panels, which is the best Renaissance collection in Portugal.' },
    { n: 'The cathedral',
      d: 'With a Manueline vault whose ribs are carved as knotted ropes, two cloisters and a treasury.' },
    { n: 'The old town',
      d: 'Granite streets round the cathedral square, compact and almost entirely free of foreign visitors.' },
    { n: 'The Dão wines',
      d: 'From the surrounding vineyards, the most structured Portuguese reds after the Douro, with estates open for tasting.' },
    { n: 'Igreja da Misericórdia',
      d: 'A baroque façade in white and granite facing the cathedral across the square.' },
    { n: 'Feira de São Mateus',
      d: 'From mid-August to mid-September, which claims to be the oldest fair in Portugal and fills the city.' }
  ],
  when: 'Year round. Late August and September for the fair and the harvest.',
  stay: 'A night.',
  move: 'By car or bus; Viseu has no railway, which is unusual for a city of this size.',
  eat: 'Rancho à moda de Viseu, Serra cheese, the Dão reds and the roast kid.'
},

'CEN-tomar': {
  intro: [
    'The Convento de Cristo at Tomar was the headquarters of the Knights Templar in Portugal from 1160, and when the order was suppressed in 1312 the Portuguese crown simply renamed it the Order of Christ and kept the assets, which is why the property and the archives survived here when they were broken up everywhere else.',
    'The oldest part is the charola, a sixteen-sided Templar rotunda of the twelfth century modelled on the Holy Sepulchre, with a central octagon of columns and painted and gilded decoration. Round it Henry the Navigator and Manuel I added cloisters, a nave and the chapter house window.',
    'That window is the single most famous piece of Manueline carving in Portugal: a stone composition of ropes, coral, seaweed, cork floats, the Order of Christ cross and an armillary sphere, with a figure at the base traditionally said to be the carver. It is the whole maritime empire rendered in limestone.'
  ],
  see: [
    { n: 'The chapter house window',
      d: 'Ropes, coral, seaweed, cork floats and an armillary sphere carved in limestone, the defining Manueline work.' },
    { n: 'The charola',
      d: 'A sixteen-sided Templar rotunda of the twelfth century on the Holy Sepulchre model, painted and gilded.' },
    { n: 'The Claustro de D. João III',
      d: 'A Renaissance cloister on two levels with a spiral staircase, among the finest in Iberia.' },
    { n: 'The eight cloisters',
      d: 'Each from a different period, which makes the convent a sequence of architectural arguments rather than one building.' },
    { n: 'The aqueduct',
      d: 'Six kilometres long with a hundred and eighty arches, built around 1600 to supply the convent, walkable in part.' },
    { n: 'Tomar town',
      d: 'Below, with a grid plan laid out by the order, a medieval synagogue and the Nabão river.' }
  ],
  when: 'Year round. The Festa dos Tabuleiros is held every four years in July and is extraordinary.',
  stay: 'Half a day for the convent, a night for the town.',
  move: 'Two hours by train from Lisbon, then a walk or bus up the hill.',
  eat: 'Tomar town, with the fatias de Tomar, an egg-yolk sweet cooked in a purpose-made pan.'
},

'CEN-batalha': {
  intro: [
    'The Mosteiro da Batalha was begun in 1386 on a vow made by João I before the battle of Aljubarrota the previous year, in which a Portuguese and English force defeated a much larger Castilian army and secured Portuguese independence for the next two centuries.',
    'It took a hundred and fifty years and seven kings, and the result is the best Gothic building in Portugal: a nave of thirty-two metres, the Founder’s Chapel with the tombs of João I and Philippa of Lancaster holding hands, their four sons including Henry the Navigator along the walls, and the Royal Cloister with Manueline tracery added a century later.',
    'The Capelas Imperfeitas at the east end are unfinished and roofless, begun by Duarte I and abandoned, with a Manueline portal fifteen metres high of extraordinary density and eight octagonal buttresses standing open to the sky. They are the most affecting part of the building precisely because they were never completed.'
  ],
  see: [
    { n: 'The Capelas Imperfeitas',
      d: 'Roofless and unfinished, with a fifteen-metre Manueline portal and buttresses open to the sky.' },
    { n: 'The Founder’s Chapel',
      d: 'With João I and Philippa of Lancaster’s tombs holding hands, and Henry the Navigator along the wall.' },
    { n: 'The Royal Cloister',
      d: 'Gothic arcading filled with Manueline tracery a century later, which is the best cloister in Portugal.' },
    { n: 'The nave',
      d: 'Thirty-two metres high and very narrow, which produces an unusually vertical Gothic interior.' },
    { n: 'The chapter house',
      d: 'With an unsupported vault that killed two teams of builders, now holding the tomb of the unknown soldiers.' },
    { n: 'The Aljubarrota battlefield',
      d: 'Five kilometres away, with an interpretation centre that explains the tactics and the English longbowmen.' }
  ],
  when: 'Year round. Mornings for the light in the Capelas Imperfeitas.',
  stay: 'Two hours.',
  move: 'By car or bus from Lisbon, an hour and a half. Often combined with Alcobaça and Tomar.',
  eat: 'The village opposite the monastery. Alcobaça fifteen minutes away for better.'
},

'CEN-nazare': {
  intro: [
    'Nazaré has the largest surfable waves in the world. In November 2011 Garrett McNamara rode a wave here measured at around twenty-four metres, which set a record, and the break has since produced several larger. The cause is the Nazaré canyon, a submarine trench two hundred and thirty kilometres long and up to five thousand metres deep that comes almost to the shore.',
    'The canyon focuses and amplifies swell energy onto Praia do Norte while the water on either side stays comparatively calm, which is why an enormous wave can break a few hundred metres from a town beach where children are swimming. Towing in by jet ski is the only way to catch them.',
    'Nazaré is also a fishing town with a strong traditional identity: the women still wear seven layered skirts, fish is dried on racks on the beach, and the upper town, Sítio, reached by a funicular of 1889, has a sanctuary and a clifftop viewpoint from which the big-wave sessions are watched.'
  ],
  see: [
    { n: 'Praia do Norte',
      d: 'Where the biggest surfable waves in the world break, fed by a submarine canyon up to five thousand metres deep.' },
    { n: 'Forte de São Miguel Arcanjo',
      d: 'The red lighthouse fort on the point, with a big-wave museum inside and the break directly below.' },
    { n: 'The funicular',
      d: 'From 1889, up the cliff to Sítio in three minutes, which is the way to the viewpoint.' },
    { n: 'The Sítio viewpoint',
      d: 'A hundred and ten metres above the beach, from which the big-wave sessions are watched in winter.' },
    { n: 'The fish drying',
      d: 'On racks on the town beach, salted and turned by hand, which is still a working trade.' },
    { n: 'The seven skirts',
      d: 'Still worn by older women in the town, which is a genuine local costume rather than a performance.' }
  ],
  when: 'October to March for the big waves, which need a specific north-west Atlantic swell. Summer for the beach.',
  stay: 'Two nights.',
  move: 'An hour and a half by bus from Lisbon.',
  eat: 'Caldeirada, grilled fish and the dried fish. The beachfront and the lanes behind it.'
},

'CEN-obidos': {
  intro: [
    'Óbidos is a walled town on a hill that was given to Queen Urraca in 1282 as a wedding present by Afonso II, after which it became traditional for Portuguese kings to give it to their queens, which they did for the next five hundred years. The queens spent the revenue on it, which is why it is in the condition it is.',
    'The wall circuit is complete, about a kilometre and a half, and walkable, with no handrail and a drop of up to thirteen metres on the inside, which is not for anyone uncomfortable with heights. The castle at one end is now a pousada.',
    'Inside is a single main street, Rua Direita, of whitewashed houses with blue or yellow trim and bougainvillea, which is entirely given over to shops selling ginja, the local sour cherry liqueur, served in a chocolate cup. It is also the most crowded small town in Portugal in summer.'
  ],
  see: [
    { n: 'The wall circuit',
      d: 'A kilometre and a half, complete, walkable with no handrail and a thirteen-metre drop in places.' },
    { n: 'Rua Direita',
      d: 'The single main street of whitewashed houses with coloured trim, which takes fifteen minutes and is always full.' },
    { n: 'Ginja de Óbidos',
      d: 'Sour cherry liqueur served in a chocolate cup, sold from a dozen shops on the main street.' },
    { n: 'Igreja de Santa Maria',
      d: 'Where Afonso V married his cousin Isabel in 1441, both children, with tiled walls and a Josefa de Óbidos painting.' },
    { n: 'The aqueduct',
      d: 'Three kilometres, built in the sixteenth century on the orders of Queen Catarina, running up to the town gate.' },
    { n: 'The festivals',
      d: 'A medieval market in July, a chocolate festival in spring and a Christmas village, each of which fills the town.' }
  ],
  when: 'Year round. Early morning or evening; the town is impassable between eleven and five in summer.',
  stay: 'Three hours, or a night inside the walls to have it empty.',
  move: 'An hour by bus from Lisbon, or by train with a change at Mira Sintra.',
  eat: 'Restaurants on and off the main street, which are priced for the traffic. Caldeirada and the local pastries.'
},

'CEN-alcobaca': {
  intro: [
    'The Mosteiro de Alcobaça was founded in 1153 by Afonso Henriques for the Cistercians after the taking of Santarém, and the church of 1223 is the largest in Portugal: a hundred and six metres long, twenty metres high, with three aisles of almost equal height and no decoration whatever, which is exactly what the Cistercian rule required.',
    'It holds the tombs of Pedro I and Inês de Castro, who were lovers, who married secretly, whose marriage was never accepted, and whom Pedro’s father had murdered in 1355. On becoming king Pedro reportedly had her body exhumed, crowned and enthroned, and had the murderers’ hearts torn out. The tombs are placed foot to foot so that on resurrection they will see each other first.',
    'The monastery also had the largest monastic kitchen in Europe, with a stream diverted through the middle of it to supply water and remove waste and a chimney eighteen metres high, and a refectory with a reader’s pulpit reached through a stair so narrow it was reportedly used to check that monks were not overeating.'
  ],
  see: [
    { n: 'The tombs',
      d: 'Pedro I and Inês de Castro, carved in limestone, placed foot to foot so that they will see each other at resurrection.' },
    { n: 'The church',
      d: 'A hundred and six metres, the largest in Portugal, entirely undecorated as the Cistercian rule demanded.' },
    { n: 'The kitchen',
      d: 'With a stream diverted through it and an eighteen-metre chimney, the largest monastic kitchen in Europe.' },
    { n: 'The Claustro do Silêncio',
      d: 'Fourteenth century with a Manueline upper storey, and the lavabo in a hexagonal pavilion.' },
    { n: 'The Sala dos Reis',
      d: 'With terracotta statues of the kings of Portugal and tile panels on the monastery’s foundation.' },
    { n: 'The refectory stair',
      d: 'Narrow enough that a monk who had put on weight could not pass it, which was reportedly the point.' }
  ],
  when: 'Year round.',
  stay: 'Two hours.',
  move: 'By car or bus from Lisbon, an hour and a half, usually combined with Batalha.',
  eat: 'The town square opposite, with the convent sweets, which Alcobaça has a long list of.'
},

'CEN-peniche-berlengas': {
  intro: [
    'Peniche is a fishing port on a peninsula that was an island until the sixteenth century, and the fort on the point was used by the Estado Novo as a political prison from 1934 to 1974, holding communists and opposition figures including Álvaro Cunhal, who escaped from it in 1960. It is now a museum of the resistance.',
    'Ten kilometres offshore the Berlengas are a granite archipelago, the oldest nature reserve in Portugal, declared in 1465, with a seventeenth-century fort on an islet reached by a causeway and a bridge, which operates as a very basic hostel. Access is capped at a few hundred visitors a day.',
    'The surf is the other business. Supertubos, south of the town, is among the heaviest beach breaks in Europe and hosts a world championship tour event, and Baleal to the north has gentler beaches facing several directions, which makes the peninsula reliable in almost any conditions.'
  ],
  see: [
    { n: 'The Berlengas',
      d: 'A granite archipelago ten kilometres out, a reserve since 1465, with a fort on an islet, visitor numbers capped.' },
    { n: 'Fortaleza de Peniche',
      d: 'A political prison from 1934 to 1974, now a museum of the resistance, which is sober and well done.' },
    { n: 'Supertubos',
      d: 'Among the heaviest beach breaks in Europe, with a world championship tour event each autumn.' },
    { n: 'Baleal',
      d: 'A tombolo with beaches on both sides facing different directions, which is where the surf schools are.' },
    { n: 'Cabo Carvoeiro',
      d: 'The western point with a lighthouse and the Nau dos Corvos rock stack offshore.' },
    { n: 'The boat trip',
      d: 'Forty minutes to the Berlengas, often rough, with caves and a tunnel visited by smaller boats round the island.' }
  ],
  when: 'June to September for the Berlengas boats. Autumn and winter for the surf.',
  stay: 'Two nights.',
  move: 'An hour and a half by bus from Lisbon. Book the Berlengas boat well ahead in summer.',
  eat: 'Sardines, caldeirada and the Peniche sardine canning tradition. The harbour restaurants.'
},

'CEN-fatima': {
  intro: [
    'In 1917 three shepherd children at Fátima reported six apparitions of the Virgin between May and October, culminating on 13 October in what a crowd of tens of thousands described as the sun spinning and appearing to fall towards the earth. The Church accepted the apparitions as worthy of belief in 1930.',
    'The sanctuary built since covers a vast paved esplanade, twice the size of St Peter’s Square, with the 1928 basilica at one end and the Church of the Holy Trinity, finished in 2007 and seating nearly nine thousand, at the other. Four to six million pilgrims come each year.',
    'The two main dates are 13 May and 13 October, when the esplanade fills with hundreds of thousands, some of whom cross it on their knees along a marked marble path. The three children are buried in the basilica. It is a place of considerable intensity and very little architectural interest, and the first of those is the point.'
  ],
  see: [
    { n: 'The esplanade',
      d: 'Twice the size of St Peter’s Square, with a marble path that pilgrims cross on their knees.' },
    { n: 'Capelinha das Aparições',
      d: 'The small chapel on the site of the apparitions, where the main services are held.' },
    { n: 'The basilica',
      d: 'Finished in 1953, with the tombs of the three children, two of whom died in the 1918 influenza pandemic.' },
    { n: 'Church of the Holy Trinity',
      d: 'Finished 2007, seating nearly nine thousand, circular and deliberately plain.' },
    { n: 'The 13 May and 13 October vigils',
      d: 'With hundreds of thousands present and a candlelit procession across the esplanade.' },
    { n: 'Aljustrel',
      d: 'The hamlet two kilometres away where the children lived, with their houses preserved, which is quieter and more affecting.' }
  ],
  when: 'Year round. 12 and 13 May and October for the great pilgrimages, which require accommodation months ahead.',
  stay: 'Three hours, or a night for a pilgrimage date.',
  move: 'An hour and a half by bus from Lisbon.',
  eat: 'A great many hotel dining rooms aimed at pilgrim groups. Batalha or Tomar for anything better.'
},

'CEN-mafra-queluz': {
  intro: [
    'The Palácio de Queluz was built from 1747 as a summer retreat for Pedro, brother of José I, and extended into a full royal residence, and it is the best rococo building in Portugal: pink, low, set round gardens, and conceived as a Portuguese answer to Versailles on a quarter of the scale.',
    'The Throne Room with its mirrors and gilt, the Ambassadors’ Hall, and the Sala dos Embaixadores with a painted ceiling of the royal family at a concert are the main interiors. The Robillion wing, by a French architect, is the most ornate part, with a ceremonial staircase down to the gardens.',
    'The garden has a canal nearly a hundred and twenty metres long lined with azulejo panels of seascapes and hunting, on which the court was rowed in small boats, plus formal parterres, a Neptune fountain and an avenue of statues. Maria I, who went mad, spent her last years here, and her screaming was reportedly audible in the gardens.'
  ],
  see: [
    { n: 'The Throne Room',
      d: 'Mirrors, gilt carving and chandeliers in rococo, which is the single best interior in the palace.' },
    { n: 'The tiled canal',
      d: 'Nearly a hundred and twenty metres lined with azulejo panels of seascapes, on which the court was rowed.' },
    { n: 'The Robillion wing',
      d: 'The most ornate part, by a French architect, with a ceremonial staircase into the garden.' },
    { n: 'The gardens',
      d: 'Formal parterres with a Neptune fountain, statue avenues and clipped hedging, which are free of crowds.' },
    { n: 'The Sala dos Embaixadores',
      d: 'With a painted ceiling of the royal family at a concert, which is unusually domestic for a state room.' },
    { n: 'The Portuguese School of Equestrian Art',
      d: 'Based in the palace stables, with training sessions and displays in the garden.' }
  ],
  when: 'Year round. Closed Tuesdays. Spring for the gardens.',
  stay: 'Two hours.',
  move: 'Twenty minutes by train from Lisbon Rossio to Queluz-Belas, then a ten-minute walk.',
  eat: 'A restaurant in the old palace kitchen, which is a spectacular room with a vast chimney.'
},

'CEN-grutas-mira-daire': {
  intro: [
    'The Grutas de Mira de Aire were found in 1947 by local men following a stream into a hole in the limestone of the Serra de Aire, and they are the largest cave system open to visitors in Portugal: around eleven kilometres mapped, of which about six hundred metres are on the tourist route.',
    'The visit descends a hundred and ten metres by staircase through a series of chambers with stalactites, stalagmites, flowstone and an underground river, with a lift back to the surface, which is a relief. The chambers are lit and named, and the largest is around forty-five metres high.',
    'The limestone massif round it holds three other show caves, Alvados, Santo António and Moeda, all within twenty minutes, and the Pegadas de Dinossáurios site at Bairro, where a hundred and seventy-five metres of sauropod trackway from around a hundred and seventy-five million years ago is exposed on a quarry floor.'
  ],
  see: [
    { n: 'The descent',
      d: 'A hundred and ten metres down by staircase through lit chambers, with a lift back up at the end.' },
    { n: 'The Grande Sala',
      d: 'Around forty-five metres high, which is the largest chamber on the route.' },
    { n: 'The underground river',
      d: 'At the bottom of the system, which is what the discoverers followed in 1947.' },
    { n: 'The dinosaur trackway',
      d: 'At Bairro, twenty minutes away: a hundred and seventy-five metres of sauropod prints on a quarry floor.' },
    { n: 'The other caves',
      d: 'Alvados, Santo António and Moeda, all within twenty minutes, each smaller and quieter.' },
    { n: 'The surface park',
      d: 'With water features and pools above the cave, aimed at families in summer.' }
  ],
  when: 'Year round. The cave is a constant seventeen degrees; take a layer.',
  stay: 'An hour and a half.',
  move: 'By car from Batalha or Tomar, half an hour. Public transport is minimal.',
  eat: 'A restaurant at the entrance. Porto de Mós or Batalha nearby.'
},

'CEN-leiria-pinhal': {
  intro: [
    'The Pinhal de Leiria is a maritime pine forest of around eleven thousand hectares behind the coast between Nazaré and Figueira da Foz, planted or at least managed deliberately from the thirteenth century under Afonso III and Dinis, which makes it among the oldest managed forests in the world.',
    'It was planted to stabilise the dunes and to supply timber, and the ships of the fifteenth-century voyages were built with its wood: the pine from here went into the caravels, and the resin into the pitch. Dinis is remembered as O Lavrador, the farmer, largely for this.',
    'In October 2017 a fire burned around eighty per cent of it in a single afternoon, which was a national shock, and the regeneration since is the current subject: natural seeding, replanting, and an argument about species mix and fire management that applies to the whole country. The beaches behind it, São Pedro de Moel and Pedrógão, are long and quiet.'
  ],
  see: [
    { n: 'The forest',
      d: 'Eleven thousand hectares of maritime pine, managed since the thirteenth century, and among the oldest such forests anywhere.' },
    { n: 'The 2017 fire',
      d: 'Around eighty per cent burned in an afternoon, with the regeneration and the replanting now visible throughout.' },
    { n: 'São Pedro de Moel',
      d: 'A small resort where the forest meets the sea, with a lighthouse and a tidal pool below the cliff.' },
    { n: 'The shipbuilding history',
      d: 'Pine from here built the caravels of the voyages, which is why Dinis is remembered as the farmer king.' },
    { n: 'The cycle paths',
      d: 'Through the forest and along the coast, flat, with the ecopista linking several villages.' },
    { n: 'Leiria',
      d: 'The town inland with a hilltop castle rebuilt in the twentieth century and a good old centre.' }
  ],
  when: 'April to October. Summer for the beaches.',
  stay: 'A day, or a night at São Pedro de Moel.',
  move: 'By car from Leiria, half an hour to the coast.',
  eat: 'Fish at São Pedro de Moel and Praia da Vieira, and the Leiria pastries inland.'
},

'TMD-coa-valley': {
  intro: [
    'The Vale do Côa holds the largest concentration of open-air Palaeolithic rock art in the world: around thirteen hundred engraved panels along seventeen kilometres of the Côa and the lower Douro, with figures of aurochs, horses, ibex and fish cut into vertical schist faces between roughly 25,000 and 10,000 BC.',
    'It was found in 1991 by archaeologists surveying ahead of a dam, and the engineering was already well advanced when the significance became clear. A public campaign, in which the archaeologist Nelson Rebanda and then a wider coalition argued the case, led the incoming government to cancel the dam in 1995. The site was UNESCO-listed in 1998.',
    'Because the art is in the open rather than in caves, the pigment is not the issue; the engravings depend on raking light to be visible, which is why visits are in the early morning or at dusk. They are also in schist, which splits naturally, so some panels will eventually be lost whatever is done.'
  ],
  see: [
    { n: 'Penascosa',
      d: 'The evening visit site, where low light brings out horses and aurochs including superimposed figures.' },
    { n: 'Canada do Inferno',
      d: 'Closest to the museum and to the cancelled dam site, with the water level marks still visible.' },
    { n: 'Ribeira de Piscos',
      d: 'Reached on a longer walk, with a well-known pair of horses and a rare human figure.' },
    { n: 'Museu do Côa',
      d: 'A concrete wedge on the hill above the confluence, with the engravings explained and the dam campaign documented.' },
    { n: 'The schist problem',
      d: 'The rock splits naturally, so some panels will be lost in time regardless of protection, which the museum says plainly.' },
    { n: 'The booking',
      d: 'Small groups by four-wheel drive, booked ahead, with the dusk slots at Penascosa going first.' }
  ],
  when: 'March to June and September to November. Early morning or dusk for the light on the engravings.',
  stay: 'Half a day at the park, a night in Foz Côa.',
  move: 'By car, or train to Pocinho and a taxi. All visits start at the museum.',
  eat: 'Vila Nova de Foz Côa, with the Douro Superior wines and the local almonds.'
},

'TMD-braganca': {
  intro: [
    'Bragança is in the far north-east of Portugal, closer to Zamora than to Porto, and it has a walled citadel on a hill above the modern town with a twelfth-century keep, a complete wall circuit and a Domus Municipalis, a five-sided Romanesque civic building that is the only one of its kind in Iberia.',
    'The Braganza family took their name and their title from here and became the royal house of Portugal in 1640, and then the ruling house of Brazil. The ducal palace is at Vila Viçosa in the Alentejo, which is where they actually lived; the castle here is the origin rather than the residence.',
    'The town is the base for the Montesinho natural park, which runs to the Spanish border and holds Iberian wolves and the Mirandesa cattle, and the region has a strong smoked pork tradition and a set of winter solstice masked festivals, the caretos, which are pagan in form and were never suppressed.'
  ],
  see: [
    { n: 'The citadel',
      d: 'A complete wall circuit round a twelfth-century keep, with houses still lived in inside it.' },
    { n: 'Domus Municipalis',
      d: 'A five-sided Romanesque civic building, the only one of its kind in Iberia, with an arcaded upper storey.' },
    { n: 'Museu do Abade de Baçal',
      d: 'In the old bishop’s palace, on the archaeology and ethnography of Trás-os-Montes, which is excellent.' },
    { n: 'The caretos',
      d: 'Masked solstice festivals in the villages round the town, pagan in form and never suppressed.' },
    { n: 'Centro de Arte Contemporânea Graça Morais',
      d: 'By Souto de Moura, showing the Trás-os-Montes painter and visiting exhibitions.' },
    { n: 'Montesinho',
      d: 'The natural park north to the Spanish border, with wolves, Mirandesa cattle and stone villages.' }
  ],
  when: 'May to October. Winter here is severe, with the saying that there are nine months of winter and three of hell.',
  stay: 'Two nights.',
  move: 'Three hours by bus from Porto. There is no railway; the line closed in the 1990s.',
  eat: 'Smoked pork, alheira sausage, posta à Mirandesa and the Trás-os-Montes cheeses.'
},

'TMD-vila-real-mateus': {
  intro: [
    'The Casa de Mateus outside Vila Real is a baroque manor house of the 1740s whose façade appears on the label of Mateus Rosé, which in the 1980s was selling over three million cases a year and was among the most widely drunk wines in the world. The house has no connection to the company beyond the picture.',
    'It is one of the finest baroque houses in Portugal, with a chapel, a formal garden, a cedar tunnel of clipped trees and a library of around six thousand volumes, and it has been in the same family since it was built. A foundation runs it, with a concert programme and a serious archive.',
    'Vila Real nearby is the gateway to the Alvão natural park and the Marão, and the Solar de Mateus and the Palácio de Mateus are both on the edge of the town. The Montanha do Marão road and the Fisgas de Ermelo waterfalls are within half an hour.'
  ],
  see: [
    { n: 'The façade',
      d: 'The baroque front with its reflecting pool, which is the image on the Mateus Rosé label.' },
    { n: 'The cedar tunnel',
      d: 'Clipped cedars trained into a tunnel in the formal garden, which is the best thing in the grounds.' },
    { n: 'The chapel',
      d: 'Attached to the house, with gilded woodwork and the family tombs.' },
    { n: 'The library',
      d: 'Around six thousand volumes with an archive, shown on the guided visit.' },
    { n: 'Vila Real',
      d: 'The town nearby, with a Gothic cathedral, and the base for the Alvão and the Marão.' },
    { n: 'Fisgas de Ermelo',
      d: 'Waterfalls in the Alvão park half an hour away, dropping several hundred metres in stages.' }
  ],
  when: 'April to October. Spring for the garden.',
  stay: 'An hour and a half.',
  move: 'By car from Vila Real, ten minutes.',
  eat: 'Vila Real, with Trás-os-Montes food and the Douro and Alvão produce.'
},

'TMD-montesinho': {
  intro: [
    'The Parque Natural de Montesinho covers around seventy-five thousand hectares in the far north-east corner of Portugal along the Spanish border, and it holds the country’s largest Iberian wolf population, with perhaps a dozen packs, along with roe deer, wild boar and golden eagles.',
    'The landscape is high plateau at around a thousand metres with granite and schist villages in the valleys, oak and chestnut woodland, and a traditional agricultural system of communal land, shared bread ovens, village bulls and rotational grazing that has survived in places because the depopulation was so complete.',
    'Rio de Onor on the border is the most remarkable of those villages: it straddles the frontier with half in Portugal and half in Spain, and the two halves functioned as one community for centuries with shared land and a dialect of their own, which the border barely interrupted.'
  ],
  see: [
    { n: 'Rio de Onor',
      d: 'A village straddling the Spanish border with a shared community, common land and a dialect of its own.' },
    { n: 'The wolves',
      d: 'Portugal’s largest Iberian wolf population, perhaps a dozen packs, rarely seen but audible and tracked.' },
    { n: 'The communal system',
      d: 'Shared ovens, village bulls and rotational grazing still working in some villages, which almost nowhere else has.' },
    { n: 'Montesinho village',
      d: 'Stone and schist houses at nine hundred metres, partly restored as rural tourism, which gives the park its name.' },
    { n: 'The chestnut woods',
      d: 'Across the plateau, harvested in October and November, which is the region’s other crop after pork.' },
    { n: 'The caretos',
      d: 'Masked midwinter festivals in Podence and other villages, which are UNESCO-listed and genuinely strange.' }
  ],
  when: 'May to October. Winter is severe and the plateau snows. Late December for the caretos.',
  stay: 'Two nights.',
  move: 'By car from Bragança, forty minutes to the park villages. Public transport is almost nonexistent.',
  eat: 'Smoked pork, butelo, chestnuts and the Trás-os-Montes cheeses. Village restaurants where they exist.'
},

'TMD-chaves': {
  intro: [
    'Chaves sits on the Tâmega eleven kilometres from the Spanish border, and its hot spring comes out of the ground at seventy-three degrees, which is the hottest in Portugal and among the hottest in Europe. The Romans built the town, Aquae Flaviae, round exactly that.',
    'The Roman bridge of around 104 AD still carries pedestrians over the river, with two of its original milestones standing on it, and in 2006 the ruins of a Roman thermal complex were found in the middle of the town during roadworks, which has been excavated and roofed as a visitable site.',
    'The town also has a fourteenth-century keep, an old quarter of balconied houses, and a serious food reputation: the Chaves presunto, cured in the dry mountain air, the pastéis de Chaves, which are flaky pastry parcels of veal protected by appellation, and the Trás-os-Montes smoked sausages.'
  ],
  see: [
    { n: 'The Roman baths',
      d: 'A thermal complex found in 2006 under the town centre, excavated and roofed, with the hypocaust exposed.' },
    { n: 'The hot spring',
      d: 'Seventy-three degrees at the source, the hottest in Portugal, with a drinking fountain and a spa.' },
    { n: 'The Roman bridge',
      d: 'From around 104 AD, still carrying pedestrians, with two original milestones on it.' },
    { n: 'The keep',
      d: 'Fourteenth century with a military museum inside and a garden on the old ramparts.' },
    { n: 'Pastéis de Chaves',
      d: 'Flaky pastry parcels of veal, protected by appellation, sold from a dozen shops in the town.' },
    { n: 'The presunto',
      d: 'Cured ham from the surrounding mountains, which with the Lamego one is the best in Portugal.' }
  ],
  when: 'May to October. Winter is cold, though the spa works year round.',
  stay: 'A night.',
  move: 'Two and a half hours by bus from Porto, or by car.',
  eat: 'Presunto, pastéis de Chaves, smoked sausages and the local Trás-os-Montes wines.'
},

'TMD-miranda-do-douro': {
  intro: [
    'Miranda do Douro is on the rim of the Douro gorge where the river forms the Spanish border, and it is the centre of Mirandês, a Romance language descended from Astur-Leonese rather than from Portuguese, which has been spoken here continuously and was granted official recognition in 1999.',
    'Around fifteen thousand people speak it, it is taught in local schools, and street signs in the town are bilingual. It survived because the plateau was remote enough that Portuguese did not displace it, and the recognition came late enough that it is now a conscious revival rather than simply a survival.',
    'The gorge below is the Parque Natural do Douro Internacional, with cliffs of up to two hundred metres holding one of the best raptor populations in Europe: Egyptian and griffon vultures, Bonelli’s and golden eagles, and black storks. Boat trips run into the gorge from below the dam.'
  ],
  see: [
    { n: 'The Mirandês language',
      d: 'A Romance language of Astur-Leonese descent, officially recognised in 1999, with bilingual signs in the town.' },
    { n: 'The gorge boat trip',
      d: 'Into the Douro Internacional below the dam, with cliffs of two hundred metres and vultures overhead.' },
    { n: 'The raptors',
      d: 'Egyptian and griffon vultures, Bonelli’s and golden eagles and black storks, among the best in Europe.' },
    { n: 'The cathedral',
      d: 'Sixteenth century, with the Menino Jesus da Cartolinha, a child Christ figure dressed in a top hat and suit.' },
    { n: 'The pauliteiros',
      d: 'A stick dance performed by men in embroidered skirts to bagpipes, which is particular to this plateau.' },
    { n: 'The Mirandesa cattle',
      d: 'A local breed, and the posta à Mirandesa, a thick steak grilled over wood, which is the regional dish.' }
  ],
  when: 'April to June and September to October. Spring for the raptors breeding.',
  stay: 'A night.',
  move: 'By car from Bragança, an hour and a quarter.',
  eat: 'Posta à Mirandesa, which is a very large steak, with the local sausages and bread.'
},

'TMD-serra-do-alvao': {
  intro: [
    'The Parque Natural do Alvão is the smallest natural park in Portugal, around seven thousand hectares between Vila Real and Mondim de Basto, and it covers the transition from Atlantic to continental climate, which puts oak and pine on one side of the ridge and bare granite plateau on the other.',
    'The Fisgas de Ermelo are the reason to come: a waterfall where the Olo drops several hundred metres in a series of falls through a granite gorge, which is among the highest in Portugal and is reached by a viewpoint on the road or on foot from Ermelo village below.',
    'The plateau villages, Lamas de Olo and Ermelo, are granite with thatch in places, and Lamas at around a thousand metres has an espigueiro-style granary system and a traditional water mill. The park also holds the Mantas de Lã weaving tradition and a population of around a hundred Garrano horses.'
  ],
  see: [
    { n: 'Fisgas de Ermelo',
      d: 'The Olo dropping several hundred metres in stages through a granite gorge, among the highest falls in Portugal.' },
    { n: 'Lamas de Olo',
      d: 'A plateau village at around a thousand metres with granite and thatch and a working water mill.' },
    { n: 'The climate transition',
      d: 'Oak and pine on the Atlantic side, bare granite plateau on the continental side, within a few kilometres.' },
    { n: 'Ermelo',
      d: 'A granite village below the falls, from which the walk up to them starts.' },
    { n: 'The Garranos',
      d: 'Around a hundred of the small native horses on the uplands, semi-wild.' },
    { n: 'The walking',
      d: 'Marked trails between the plateau villages and down into the Olo gorge, with almost nobody on them.' }
  ],
  when: 'April to June for the waterfall at full flow. September and October otherwise.',
  stay: 'A day from Vila Real.',
  move: 'By car from Vila Real, forty minutes to the viewpoint.',
  eat: 'Mondim de Basto or Vila Real. Mountain food and the Alvão honey.'
},

'TMD-torre-de-moncorvo': {
  intro: [
    'Torre de Moncorvo is a small town on the slope above the Douro Superior with a sixteenth-century church that is unusually large for the place, built when the town was prosperous on iron and on the Douro trade, with a façade in granite and a gilt interior.',
    'The surrounding hills hold one of the largest iron ore deposits in Europe, which was worked from Roman times and mined industrially in the twentieth century until the operation closed in 1980. The workings and the aerial cableway supports are still in the landscape.',
    'What the district is now known for is almonds. The hills round the town are planted with them, and in the second half of February and early March they flower across the whole Douro Superior at the same time, which is a regional event with marked routes, festivals and a great many Portuguese day visitors.'
  ],
  see: [
    { n: 'The almond blossom',
      d: 'Across the hills in late February and early March, with marked routes and festivals in the villages.' },
    { n: 'The church',
      d: 'Sixteenth century and unusually large for the town, with a granite façade and a gilded interior.' },
    { n: 'The iron workings',
      d: 'In the hills above, worked from Roman times to 1980, with the mine structures and cableway supports still standing.' },
    { n: 'The Douro Superior',
      d: 'The river gorge below the town, with the terraces and the Pocinho dam.' },
    { n: 'The almonds',
      d: 'Sold in the town coated in sugar, which is the local sweet and is made nowhere else quite the same way.' },
    { n: 'The Côa valley',
      d: 'Twenty minutes away, with the rock art park and the museum at Vila Nova de Foz Côa.' }
  ],
  when: 'Late February and early March for the blossom, which is the reason to come. Autumn otherwise.',
  stay: 'Half a day.',
  move: 'By car, or train to Pocinho and a taxi.',
  eat: 'The sugared almonds, the Douro Superior reds and the local pork and bread.'
},

'MDR-pico-do-arieiro': {
  intro: [
    'The walk from Pico do Arieiro to Pico Ruivo is the best mountain route in Madeira and among the best in the Atlantic: seven kilometres along a ridge at around eighteen hundred metres between the island’s second and first highest peaks, with a thousand metres of air on both sides for much of it.',
    'It is not a stroll. There are around sixteen hundred steps, three tunnels requiring a torch, exposed sections with cable handrails, and a total ascent and descent of several hundred metres each way, which with the altitude makes it a five to six hour return trip for most people.',
    'What it gives is the interior of a volcanic island from above: ridges, pinnacles and valley heads in red and black rock, with the cloud layer usually sitting below you so that the peaks stand out of a white sea. Pico Ruivo at one thousand eight hundred and sixty-two metres is the summit of the island.'
  ],
  see: [
    { n: 'The ridge',
      d: 'Seven kilometres at around eighteen hundred metres with a thousand metres of drop on both sides.' },
    { n: 'The cloud sea',
      d: 'The inversion layer usually sitting below the peaks, so the ridges stand out of white, which is the point of going early.' },
    { n: 'The tunnels',
      d: 'Three of them cut through the rock, unlit, which means a torch is not optional.' },
    { n: 'Pico Ruivo',
      d: 'One thousand eight hundred and sixty-two metres, the summit of Madeira, with a refuge just below it.' },
    { n: 'The sunrise',
      d: 'From the Arieiro car park, which is reachable by road and is the easiest spectacular thing on the island.' },
    { n: 'The booking',
      d: 'A paid permit is required for this and most Madeira trails, bought online before setting out.' }
  ],
  when: 'May to September for the most settled weather. Start at or before dawn in any season.',
  stay: 'Five to six hours return, or three and a half one way with a transfer arranged.',
  move: 'By car or taxi to Pico do Arieiro. Arrange a pick-up at Achada do Teixeira to avoid the return walk.',
  eat: 'Carry everything. There is nothing on the ridge and the refuge is unreliable.'
},

'MDR-funchal': {
  intro: [
    'Funchal is built up an amphitheatre of slopes above a bay on the south coast, with the oldest part at the water and newer development climbing to five hundred metres, and the name comes from the wild fennel that covered the site when the Portuguese landed in 1419.',
    'The wine is the island’s historic business. Madeira is fortified and then deliberately heated, which was discovered by accident when barrels crossed the equator twice and came back better, and the old lodges in the town age it in attic rooms at high temperature for decades. Blandy’s and others run tastings of wines from the nineteenth century.',
    'The other things are the market, which sells tropical fruit and scabbard fish, the cable car up to Monte with its tropical garden, and the toboggan ride back down: wicker sledges on wooden runners steered by two men in white, which have run since the 1850s and were originally a means of transport.'
  ],
  see: [
    { n: 'The Madeira lodges',
      d: 'Blandy’s and others, ageing wine in hot attic rooms, with tastings going back to the nineteenth century.' },
    { n: 'Mercado dos Lavradores',
      d: 'Tropical fruit, flowers and the black scabbard fish, which is caught at eight hundred metres and looks it.' },
    { n: 'The Monte cable car and toboggan',
      d: 'Up to Monte by cable car and down on a wicker sledge steered by two men, running since the 1850s.' },
    { n: 'The Zona Velha',
      d: 'The old town, with painted doors along Rua de Santa Maria and the fort of São Tiago at the end.' },
    { n: 'The cathedral',
      d: 'From 1514, with a knotwork ceiling in Madeiran cedar that is the best thing in the city.' },
    { n: 'The New Year fireworks',
      d: 'Fired from the slopes round the bay, which held a world record and are among the largest displays anywhere.' }
  ],
  when: 'Year round; this is the point of Madeira. Flower festival in spring, New Year for the fireworks.',
  stay: 'Four nights.',
  move: 'Fly to Madeira airport, twenty minutes east. Buses and taxis in the city; the hills are steep.',
  eat: 'Espada with banana, espetada on a bay laurel skewer, bolo do caco and a poncha.'
},

'MDR-laurisilva': {
  intro: [
    'The Laurisilva of Madeira is the largest surviving laurel forest in the world, covering around fifteen thousand hectares or a fifth of the island, and it is a relic: this forest type covered much of southern Europe in the Tertiary period and was wiped out by the ice ages everywhere except a few Atlantic islands.',
    'It is UNESCO-listed and around ninety per cent of it is primary forest, with tree heath, Madeira mahogany, laurel and lily-of-the-valley tree, and an endemic fauna including the Madeiran long-toed pigeon and the Trocaz pigeon, which exists nowhere else. The understorey is ferns, moss and liverworts in constant damp.',
    'It also runs the island’s water supply. The forest captures moisture from the trade-wind cloud layer and feeds it into the levadas, the irrigation channels cut across the island from the fifteenth century onwards, which is why the north side is green and the south is cultivable at all.'
  ],
  see: [
    { n: 'Fanal',
      d: 'A plateau of ancient twisted tree heaths in frequent fog, which is the most photographed part of the forest.' },
    { n: 'The Trocaz pigeon',
      d: 'Endemic to Madeira and found only in this forest, often heard in the canopy at Ribeiro Frio.' },
    { n: 'Ribeiro Frio',
      d: 'A trailhead on the north side with a short walk to the Balcões viewpoint through dense forest.' },
    { n: 'Queimadas',
      d: 'A thatched forest house and the start of the Caldeirão Verde levada through the deepest laurisilva.' },
    { n: 'The water system',
      d: 'The forest captures cloud moisture and feeds the levadas, which is why the island is cultivable at all.' },
    { n: 'The Tertiary relic status',
      d: 'This forest type covered southern Europe before the ice ages and survives at this scale only here.' }
  ],
  when: 'Year round. The north side is wet and foggy in most months, which is the condition the forest needs.',
  stay: 'Two or three days of walking.',
  move: 'By car to the trailheads. Fanal and Queimadas both need a vehicle or a tour.',
  eat: 'Carry food. Ribeiro Frio has a trout restaurant and Santana has more.'
},

'MDR-levada-25-fontes': {
  intro: [
    'The levadas are irrigation channels cut across Madeira from the fifteenth century to move water from the wet north to the dry, cultivable south, and there are around three thousand kilometres of them, many with a maintenance path alongside, which is what makes Madeira a walking island.',
    'They were cut by hand, in places by workers suspended on ropes down vertical rock faces, and the labour was substantially slave labour in the early centuries. The channels run at a gradient of a few centimetres per kilometre, which required survey accuracy over long distances with no instruments to speak of.',
    'The Levada das 25 Fontes is the most popular: around four and a half kilometres each way from Rabaçal through laurisilva to a rock amphitheatre where a large number of springs emerge from the cliff into a pool. The Risco waterfall is on a branch of the same walk and adds twenty minutes.'
  ],
  see: [
    { n: 'The 25 Fontes amphitheatre',
      d: 'A rock bowl where a great many springs emerge from the cliff into a green pool at the end of the walk.' },
    { n: 'Risco waterfall',
      d: 'On a branch of the same route, a hundred metres down a cliff face, which adds twenty minutes.' },
    { n: 'The levada itself',
      d: 'A hand-cut channel at a gradient of centimetres per kilometre, with the maintenance path alongside.' },
    { n: 'The laurisilva',
      d: 'Dense primary forest the whole way, with ferns, moss and the endemic trees.' },
    { n: 'Caldeirão Verde',
      d: 'The other great levada walk, from Queimadas, with four tunnels and a waterfall into a green bowl.' },
    { n: 'The permits and shuttle',
      d: 'A paid permit is required, and the Rabaçal access road is restricted with a shuttle from the top.' }
  ],
  when: 'May to September for the driest paths. Take a torch for tunnels and waterproofs in any month.',
  stay: 'Four hours for 25 Fontes with Risco.',
  move: 'By car to Rabaçal and the shuttle down, or a tour. Buy the trail permit online first.',
  eat: 'Carry food and water. There is nothing on the levada.'
},

'MDR-cabo-girao': {
  intro: [
    'Cabo Girão is a sea cliff of around five hundred and eighty metres west of Funchal, which makes it the highest in Europe by some measurements and certainly among the highest, and a glass-floored skywalk was built out over the edge in 2012.',
    'Below it, at the base of the cliff, is the Fajã dos Padres, a strip of fertile land at sea level cut off from the rest of the island, which was farmed by Jesuits from the sixteenth century and reached only by boat until a cable car was installed in the 1990s. It grows Malvasia vines, bananas and mangoes.',
    'The cable car descends the full height of the cliff in a few minutes and is among the more alarming lifts in Europe. At the bottom there is a small beach, a restaurant and the vineyard, which produces one of the Madeira wines, and nothing else at all.'
  ],
  see: [
    { n: 'The skywalk',
      d: 'A glass floor cantilevered out over around five hundred and eighty metres of cliff, which is free to walk on.' },
    { n: 'The cable car',
      d: 'Down the full height of the cliff to the Fajã dos Padres in a few minutes, which is not for the nervous.' },
    { n: 'Fajã dos Padres',
      d: 'A fertile strip at sea level under the cliff, farmed by Jesuits from the sixteenth century, with vines and bananas.' },
    { n: 'The fajã terraces',
      d: 'Visible from above: cultivated plots on ledges in the cliff face, reached by paths and historically by rope.' },
    { n: 'The view east',
      d: 'Along the south coast to Funchal and the Desertas islands offshore.' },
    { n: 'Câmara de Lobos',
      d: 'Between here and Funchal: a fishing harbour Churchill painted, with coloured boats and a poncha tradition.' }
  ],
  when: 'Year round. Clear mornings, before the cloud builds on the slopes.',
  stay: 'Two hours, or half a day with the cable car and lunch below.',
  move: 'Twenty minutes by car or bus west of Funchal.',
  eat: 'The restaurant at Fajã dos Padres, which uses what the fajã grows. Câmara de Lobos for poncha and fish.'
},

'MDR-ponta-de-sao-lourenco': {
  intro: [
    'The Ponta de São Lourenço is the eastern tip of Madeira, and it is nothing like the rest of the island: a bare volcanic peninsula with almost no trees, red and ochre rock, sea on both sides and wind across it constantly, which makes it look like a different country.',
    'The reason is rainfall. The trade-wind cloud that keeps the rest of the island green does not reach this far east or this low, so the vegetation is dry-adapted scrub and endemic succulents, several of which grow nowhere else, and the geology is exposed rather than buried under forest.',
    'The walk is eight kilometres return along the spine with drops on both sides, ending at a viewpoint over the Ilhéu do Farol with a lighthouse on it, and it is the most popular walk on Madeira after the Arieiro ridge. There is a café at the far end and a small beach, Prainha, with black sand nearby.'
  ],
  see: [
    { n: 'The peninsula walk',
      d: 'Eight kilometres return along a bare volcanic spine with sea on both sides and no shade anywhere.' },
    { n: 'The geology',
      d: 'Red, ochre and black volcanic layers exposed in section, which the rest of the island hides under forest.' },
    { n: 'The endemic plants',
      d: 'Dry-adapted succulents and scrub, several found nowhere else in the world, on the slopes.' },
    { n: 'Ilhéu do Farol',
      d: 'The lighthouse islet off the tip, seen from the final viewpoint, with the Desertas beyond.' },
    { n: 'Prainha',
      d: 'The only natural black sand beach on Madeira, in a cove on the north side of the peninsula.' },
    { n: 'The wind and sun',
      d: 'Constant wind, no shade and no water on the route, which catches people out regularly.' }
  ],
  when: 'Year round. Early morning in summer; there is no shade and it gets very hot.',
  stay: 'Three hours.',
  move: 'Forty minutes by car or bus east from Funchal to the Baía d’Abra car park.',
  eat: 'A café at the far viewpoint. Canical nearby for fish, which was a whaling village and has a museum about it.'
},

'MDR-porto-moniz': {
  intro: [
    'Porto Moniz is on the north-west corner of Madeira, where lava flowed into the sea and cooled into a set of basalt pools that fill and flush with the Atlantic at high tide, and which have been lightly adapted with steps and walkways into natural swimming pools.',
    'There are two sets: the natural pools proper, which are volcanic rock with the sea washing through, and an adjacent constructed complex with a conventional pool. The natural ones are the point, and when there is a swell they close because the Atlantic comes over the rock without warning.',
    'The road along the north coast to get there is the other half. The old route, cut into the cliff face with waterfalls falling onto it and tunnels with no lining, has been largely replaced by a modern road but survives in sections, including the stretch at Seixal and the Véu da Noiva waterfall viewpoint.'
  ],
  see: [
    { n: 'The natural pools',
      d: 'Basalt rock pools that flush with the Atlantic at high tide, with steps and walkways added.' },
    { n: 'The old north coast road',
      d: 'Cut into the cliff with waterfalls falling onto it, largely replaced but driveable in sections.' },
    { n: 'Véu da Noiva',
      d: 'A waterfall dropping straight into the sea, seen from a viewpoint on the coast road.' },
    { n: 'Seixal',
      d: 'Fifteen minutes east, with a black sand beach, more natural pools and vines on terraces above the sea.' },
    { n: 'The Aquário da Madeira',
      d: 'In the fort above the pools, small, with Atlantic species from round the island.' },
    { n: 'Fanal',
      d: 'Twenty minutes up the hill, the ancient tree heath plateau in the laurisilva.' }
  ],
  when: 'Year round for the drive. The pools need calm seas, which are more likely from May to September.',
  stay: 'Half a day, or a night on the north coast.',
  move: 'An hour and a quarter by car from Funchal via the tunnels, or two by the old coast road.',
  eat: 'Restaurants above the pools, with limpets, espada and the north coast wine.'
},

'MDR-monte-palace': {
  intro: [
    'The Monte Palace Tropical Garden is seven hectares on a slope above Funchal at around five hundred metres, laid out round a hotel built in 1904 and bought in 1987 by José Berardo, who turned it into a garden and filled it with his collections.',
    'The planting is global: cycads, tree ferns, proteas, azaleas, a koi lake, and a large collection of Japanese and Chinese material including two hundred and fifty azulejo panels from the fifteenth century onwards set into walls along the paths, which is an unusual thing to find in a garden.',
    'It also has a mineral collection in the old hotel building with specimens from Brazil and Zimbabwe, and a collection of Zimbabwean stone sculpture. Monte is reached by the cable car from Funchal and left, if you choose, on the wicker toboggans, which start a short walk from the garden gate.'
  ],
  see: [
    { n: 'The azulejo panels',
      d: 'Around two hundred and fifty from the fifteenth century onwards, set into walls along the garden paths.' },
    { n: 'The oriental garden',
      d: 'Japanese and Chinese planting round a koi lake with bridges and pagodas on the lower slope.' },
    { n: 'The cycads and tree ferns',
      d: 'A substantial collection, including species from South Africa and Australia, in the upper garden.' },
    { n: 'The mineral collection',
      d: 'In the old hotel building, with Brazilian and Zimbabwean specimens, which is better than it sounds.' },
    { n: 'The cable car',
      d: 'From Funchal old town up to Monte in fifteen minutes, with the city and bay below.' },
    { n: 'The toboggans',
      d: 'Wicker sledges steered by two men in white, from near the church at Monte down towards Livramento.' }
  ],
  when: 'Year round. Mornings, before the cloud settles on the slope.',
  stay: 'Two and a half hours.',
  move: 'Cable car from Funchal to Monte, then a short walk. Buses also run up.',
  eat: 'A café in the garden. Monte village has restaurants near the church.'
},

'MDR-porto-santo': {
  intro: [
    'Porto Santo is forty kilometres north-east of Madeira and is its opposite: flat, dry, treeless and sandy, with a single beach of golden sand running nine kilometres along the south coast, which is the only large sand beach in the archipelago.',
    'Madeira itself has almost no sand, being volcanic and steep, which is why Madeirans come here. The sand is calcareous, derived from fossil marine organisms rather than from lava, and is sold as having therapeutic properties, with a local practice of burying people up to the neck in it for joint complaints.',
    'Columbus lived here in the 1470s and married the daughter of the first governor, and the house identified as his is a museum. The island is fifteen minutes by air or two and a half hours by ferry, has around five thousand residents, and is almost entirely undeveloped away from the beach.'
  ],
  see: [
    { n: 'The beach',
      d: 'Nine kilometres of golden calcareous sand along the south coast, which is the only large sand beach in the archipelago.' },
    { n: 'Casa Colombo',
      d: 'The house identified as Columbus’s, with a museum on his time here and on the island’s history.' },
    { n: 'Pico do Facho',
      d: 'The highest point at five hundred and seventeen metres, with the whole island and Madeira on the horizon.' },
    { n: 'The sand therapy',
      d: 'A local practice of burial up to the neck in hot sand for joint complaints, offered on the beach in summer.' },
    { n: 'Fonte da Areia',
      d: 'A spring on the north coast with eroded sandstone cliffs round it, which is a quiet corner.' },
    { n: 'The ferry',
      d: 'Two and a half hours from Funchal, which can be rough and is cheaper than flying.' }
  ],
  when: 'May to October for the beach. The island is very quiet outside that.',
  stay: 'Two or three nights, or a day trip by ferry.',
  move: 'Fifteen minutes by air or two and a half hours by ferry from Funchal.',
  eat: 'Fish and limpets at Vila Baleira and along the beach. The Porto Santo bread and wine.'
},

'MDR-santana': {
  intro: [
    'Santana on the north coast is known for its palheiros: small A-frame houses with triangular thatched roofs reaching almost to the ground, painted in red, white and blue, which were the traditional dwelling of this part of the island and of which a handful survive.',
    'Most are now shops or exhibits rather than homes, and the group at the Parque Temático is a reconstruction, but several genuine ones stand in the surrounding fields. The form was a response to the materials to hand and the rain, with the thatch going nearly to ground level to shed water off the whole structure.',
    'Santana is also the trailhead for the Caldeirão Verde levada, which runs from Queimadas through four tunnels and dense laurisilva to a waterfall falling into a green bowl, and it is among the two or three best levada walks on Madeira. The Rocha do Navio cable car descends the cliff to a black beach.'
  ],
  see: [
    { n: 'The palheiros',
      d: 'A-frame thatched houses in red, white and blue, with several genuine ones in the fields round the reconstruction.' },
    { n: 'Caldeirão Verde',
      d: 'A levada walk from Queimadas through four tunnels and laurisilva to a waterfall in a green bowl.' },
    { n: 'Rocha do Navio',
      d: 'A cable car down the cliff to a black beach and a fajã, with the coast from the top.' },
    { n: 'Queimadas',
      d: 'A thatched forest house and park at the levada trailhead, which is one of the best spots in the laurisilva.' },
    { n: 'Parque Temático da Madeira',
      d: 'On the island’s history, emigration and science, which is aimed at families and is reasonably done.' },
    { n: 'The north coast',
      d: 'Terraced vines and cultivated fajãs on cliffs, with a different climate from the Funchal side.' }
  ],
  when: 'Year round. The north coast is wetter and cloudier than the south in any month.',
  stay: 'Half a day, more with the levada walk.',
  move: 'Fifty minutes by car from Funchal through the tunnels.',
  eat: 'Local restaurants with espetada, bolo do caco and the north coast wine.'
},

'AZO-whale-watching': {
  intro: [
    'The Azores sit on the mid-Atlantic ridge in deep water, with the two-thousand-metre contour close to the islands, which brings deep-diving cetaceans within boat range of the harbours. Around twenty-eight species have been recorded, roughly a third of all known cetaceans.',
    'Sperm whales are resident year round and are the signature animal, with females and calves in social groups off Pico and Faial. Blue, fin and sei whales pass on migration between March and June, which is when the largest animals are possible, and baleen whales are rare outside that window.',
    'The industry grew directly out of whaling, which continued here until 1987, and many of the spotters are former whalers or their sons using the same technique: vigias, lookout posts on the cliffs with powerful binoculars, radioing positions to the boats. That is why Azorean sighting rates are as high as they are.'
  ],
  see: [
    { n: 'Sperm whales',
      d: 'Resident year round, in social groups of females and calves, which is the species the Azores are known for.' },
    { n: 'The spring baleen migration',
      d: 'Blue, fin and sei whales passing from March to June, which is the only window for the largest animals.' },
    { n: 'The vigias',
      d: 'Cliff lookout posts manned by former whalers radioing positions to the boats, which is why sighting rates are so high.' },
    { n: 'The dolphins',
      d: 'Common, bottlenose, spotted and Risso’s, resident and reliable on almost every trip.' },
    { n: 'The whaling museums',
      d: 'At Lajes do Pico and the Boat Museum, on an industry that ran here until 1987 and became this one.' },
    { n: 'The code of conduct',
      d: 'Operators work to agreed distance rules. A boat that chases or crowds animals is one to avoid.' }
  ],
  when: 'April to October for the boats. March to June for the migrating baleen whales.',
  stay: 'Allow two or three attempts; trips are cancelled for sea state regularly.',
  move: 'Operators at Lajes and Madalena on Pico, Horta on Faial, and Ponta Delgada on São Miguel.',
  eat: 'Nothing on the boat beyond water. Take seasickness tablets an hour before departure.'
},

'AZO-sete-cidades': {
  intro: [
    'Sete Cidades is a caldera five kilometres across at the western end of São Miguel, formed by a series of collapses over the past few hundred thousand years, with two lakes in the bottom of it: Lagoa Azul and Lagoa Verde, joined by a narrow channel and a bridge.',
    'The two appear different colours, blue and green, which has a straightforward explanation in depth and the angle of light but has produced a legend about a shepherd and a princess whose tears made the lakes. The village of Sete Cidades sits on the flat ground between them.',
    'The best views are from the rim: Vista do Rei, where an abandoned hotel, the Monte Palace, has been left as a concrete shell and has become an attraction in its own right, and the Boca do Inferno viewpoint, reached on a short walk, which gives both lakes and a third smaller one in one frame.'
  ],
  see: [
    { n: 'Boca do Inferno',
      d: 'A rim viewpoint reached on a short walk, giving both lakes and a smaller third one in one view.' },
    { n: 'Vista do Rei',
      d: 'The classic viewpoint, with the abandoned Monte Palace hotel beside it as a concrete shell.' },
    { n: 'The rim walk',
      d: 'Around twelve kilometres of the caldera edge from Vista do Rei, with the lakes below the whole way.' },
    { n: 'The village',
      d: 'On flat ground between the lakes, with a neo-Gothic church and almost nothing else.' },
    { n: 'The cloud',
      d: 'The caldera fills with cloud regularly and without warning. Go early and go when it is clear.' },
    { n: 'Lagoa do Canário',
      d: 'A small lake in the forest on the rim road, with a viewpoint above it that most visitors miss.' }
  ],
  when: 'Year round. Early morning and only on a clear day; the caldera clouds over constantly.',
  stay: 'Half a day.',
  move: 'Forty-five minutes by car from Ponta Delgada. Buses are infrequent.',
  eat: 'A couple of places in the village. Ponta Delgada for anything better.'
},

'AZO-furnas': {
  intro: [
    'Furnas is a village in an active volcanic caldera on São Miguel, with fumaroles, mud pools and hot springs in the middle of it, and the whole valley smells of sulphur. The last eruption was in 1630 and the system is monitored constantly.',
    'The cozido das Furnas is cooked in the ground: meat and vegetables in a pot buried in the volcanic soil at the lake edge for five or six hours, which several restaurants do and which has to be ordered a day ahead. The holes are municipal and numbered, and the pots are lifted out at noon.',
    'The Terra Nostra garden is the other reason to come: twelve and a half hectares laid out from 1780 round a thermal pool of iron-rich water at around thirty-eight degrees, which stains swimwear permanently and is among the best things to do in the Azores on a wet afternoon.'
  ],
  see: [
    { n: 'The cozido',
      d: 'Meat and vegetables buried in volcanic soil for five hours, lifted out at noon, ordered a day ahead.' },
    { n: 'Terra Nostra',
      d: 'A garden from 1780 round an iron-rich thermal pool at thirty-eight degrees, which stains swimwear for good.' },
    { n: 'The caldeiras',
      d: 'Fumaroles and mud pools in the village and at the lake edge, with boardwalks and a great deal of sulphur.' },
    { n: 'Poça da Dona Beija',
      d: 'Smaller thermal pools in the village, open late into the evening, which is the better option after dark.' },
    { n: 'Lagoa das Furnas',
      d: 'The caldera lake with a chapel on the shore and the cooking holes at one end.' },
    { n: 'The mineral springs',
      d: 'Over twenty distinct ones in the village, each with a different taste, which are free to drink from.' }
  ],
  when: 'Year round. The thermal pools are best on a cold wet day, which the Azores supply reliably.',
  stay: 'A night.',
  move: 'An hour by car from Ponta Delgada.',
  eat: 'The cozido, ordered ahead, and the Gorreana tea from the plantation half an hour away, the only one in Europe.'
},

'AZO-pico-mountain': {
  intro: [
    'Montanha do Pico is two thousand three hundred and fifty-one metres, which makes it the highest point in Portugal and the third highest Atlantic volcano, and it is a near-perfect cone rising straight out of the sea with a small secondary cone, Piquinho, on the summit.',
    'The climb is around three and a half to four hours up and three down, on a marked route of forty-seven posts from the Casa da Montanha at one thousand two hundred and thirty metres, over loose volcanic rock with substantial scrambling in the upper third. It is not technical and it is physically serious.',
    'Registration at the Casa da Montanha is compulsory, numbers are capped at a hundred and sixty on the mountain at a time, and a GPS tracker is issued. A guide is required for night ascents and strongly advised otherwise, because the route is easy to lose in cloud and the mountain is in cloud much of the time.'
  ],
  see: [
    { n: 'The summit',
      d: 'Two thousand three hundred and fifty-one metres, the highest point in Portugal, with Piquinho above the crater.' },
    { n: 'Piquinho',
      d: 'A secondary cone on the summit with steam vents, requiring a short scramble, which many people skip.' },
    { n: 'The island view',
      d: 'Faial, São Jorge and Graciosa visible from the top on a clear day, with the cloud layer usually below.' },
    { n: 'The night ascent',
      d: 'Started around two in the morning for sunrise from the summit, with a guide required.' },
    { n: 'The registration',
      d: 'Compulsory at the Casa da Montanha, with a cap of a hundred and sixty on the mountain and a GPS tracker issued.' },
    { n: 'The weather',
      d: 'In cloud much of the time, with the route easy to lose. Turning back is a normal outcome rather than a failure.' }
  ],
  when: 'May to September. Even then the mountain is frequently closed for weather.',
  stay: 'Seven to eight hours on the mountain.',
  move: 'By car to the Casa da Montanha at one thousand two hundred and thirty metres. Register before setting out.',
  eat: 'Carry everything. There is nothing above the Casa da Montanha.'
},

'AZO-pico-vineyards': {
  intro: [
    'The vineyards of Pico are a UNESCO site, and what is listed is the walls: thousands of kilometres of dry-stone enclosures called currais, each a few metres square, built from black lava to shelter individual vines from the Atlantic wind and salt and to hold the heat in the stone.',
    'There is almost no soil. The vines are planted in cracks in the lava and the rock does the work, warming by day and releasing by night, which is the only way anything ripens on an exposed mid-Atlantic island at this latitude. The landscape from above is a black honeycomb covering the lower slopes.',
    'The wine is mostly Verdelho, which was shipped to Russia and northern Europe in the eighteenth century, until phylloxera destroyed the industry in the 1850s and the population emigrated. Production is small now and improving, and the Lajido landscape and the wine museum at Madalena explain the system.'
  ],
  see: [
    { n: 'The currais',
      d: 'Thousands of kilometres of dry-stone lava enclosures, each a few metres square, sheltering individual vines.' },
    { n: 'Lajido de Santa Luzia',
      d: 'The UNESCO core zone, with the walls, the rola-pipas chutes for rolling barrels to the sea and the wine houses.' },
    { n: 'Museu do Vinho',
      d: 'At Madalena, in a former convent, with dragon trees in the garden and the pre-phylloxera history.' },
    { n: 'The Verdelho',
      d: 'The main grape, shipped to Russia in the eighteenth century, with tasting at several small producers.' },
    { n: 'The lava landscape',
      d: 'Black basalt with the vineyard honeycomb on it, which from above looks like nothing else in Europe.' },
    { n: 'The rola-pipas',
      d: 'Stone chutes cut to the water for rolling barrels down to the boats, still visible along the coast.' }
  ],
  when: 'April to October. September for the harvest.',
  stay: 'Half a day, with Pico mountain or the whaling museums.',
  move: 'By car from Madalena, where the Faial ferry arrives. The vineyard zone runs along the north coast.',
  eat: 'Local restaurants with limpets, fish and the Pico wine and cheese from São Jorge opposite.'
},

'AZO-angra-do-heroismo': {
  intro: [
    'Angra do Heroísmo on Terceira was the main Atlantic port between Europe, the Americas and the Indies for two centuries, where the Spanish treasure fleets and the Portuguese India ships both called for water and repair, and its grid-planned centre is a UNESCO site on the strength of that.',
    'The street plan was laid out in the sixteenth century and is one of the earliest planned colonial-style grids anywhere, and the buildings are in black basalt and white render with coloured trim. An earthquake in 1980 destroyed or damaged a very large part of it and the restoration took a decade.',
    'Monte Brasil, a volcanic cone forming the harbour, has a sixteenth-century Spanish fortress on it, the Castelo de São João Baptista, with four kilometres of wall, which is among the largest in Portugal and is still partly military. Terceira also has the Algar do Carvão, a volcanic chimney you descend into.'
  ],
  see: [
    { n: 'Algar do Carvão',
      d: 'A volcanic chimney descended by staircase into a chamber ninety metres deep with a rainwater lake at the bottom.' },
    { n: 'The grid centre',
      d: 'A sixteenth-century planned grid in black basalt and white render, UNESCO-listed, rebuilt after 1980.' },
    { n: 'Monte Brasil and the fortress',
      d: 'A volcanic cone forming the harbour with a Spanish fortress of four kilometres of wall on it.' },
    { n: 'The Jardim Duque da Terceira',
      d: 'A nineteenth-century public garden on the slope, with the cathedral and the bay below.' },
    { n: 'The touradas à corda',
      d: 'Terceira’s street bullfighting, with a roped bull released in a village street, held through the summer.' },
    { n: 'Biscoitos',
      d: 'Natural lava swimming pools and vineyards on the north coast, half an hour away.' }
  ],
  when: 'May to October. The summer touradas à corda run from May to September.',
  stay: 'Three nights.',
  move: 'Fly to Terceira, which has an international airport, or inter-island flights and ferries.',
  eat: 'Alcatra, a Terceira pot-roast beef, and the Biscoitos wine from the lava vineyards.'
},

'AZO-faial-capelinhos': {
  intro: [
    'In September 1957 the sea began to boil off the western tip of Faial and over the next thirteen months an eruption built a new peninsula of ash and scoria, buried a lighthouse to the second floor, destroyed three hundred houses and added two and a half square kilometres to the island.',
    'Around two thousand people emigrated, mostly to the United States, under a special act of Congress. The landscape left behind is grey ash, scoria cones and nothing growing, which after seventy years is beginning to be colonised and is among the most recent volcanic surfaces in Europe.',
    'The lighthouse is now a museum, built underground so as not to disturb the site, with the eruption documented in film and testimony and the buried tower standing above it. The rest of Faial is green: the Caldeira, a crater two kilometres across, and Horta, the mid-Atlantic yachting port.'
  ],
  see: [
    { n: 'The buried lighthouse',
      d: 'Filled to the second floor with ash, standing over the underground museum, which can be climbed.' },
    { n: 'The interpretation centre',
      d: 'Built underground to avoid disturbing the site, with film and survivor testimony from 1957 and 1958.' },
    { n: 'The ash landscape',
      d: 'Grey scoria and ash with almost nothing growing after seventy years, which is among the newest land in Europe.' },
    { n: 'Caldeira do Faial',
      d: 'A crater two kilometres across and four hundred deep, with a rim walk and dense endemic vegetation inside.' },
    { n: 'Peter Café Sport',
      d: 'In Horta, the mid-Atlantic yachting institution, with a scrimshaw museum upstairs.' },
    { n: 'The Horta marina paintings',
      d: 'Crews who cross the Atlantic paint the quay, which is covered in several decades of them.' }
  ],
  when: 'May to October. The Caldeira clouds over regularly, so take a clear day when one comes.',
  stay: 'Two or three nights, usually with Pico across the channel.',
  move: 'Fly to Horta, or thirty minutes by ferry from Madalena on Pico.',
  eat: 'Horta, with Faial cheese, limpets and the Pico wines. The gin and tonic at Peter’s is traditional.'
},

'AZO-flores': {
  intro: [
    'Flores is the westernmost island of the Azores and of Europe, five hundred kilometres from the central group, and it is the wettest and greenest: waterfalls down every cliff, crater lakes on the plateau, and hydrangeas lining the roads in summer, which is what gave the island its name.',
    'It has around three and a half thousand residents and the whole island is a UNESCO biosphere reserve. The Rocha dos Bordões is a wall of basalt columns standing vertically out of a green slope, which is the island’s emblem, and the Poço do Bacalhau is a ninety-metre waterfall into a pool you can swim in.',
    'The Fajã Grande on the west coast sits under a wall of cliffs with half a dozen waterfalls on it, and from there the westernmost point of Europe is a short walk. Corvo, with four hundred residents, is half an hour away by boat when the sea allows.'
  ],
  see: [
    { n: 'Rocha dos Bordões',
      d: 'A wall of vertical basalt columns standing out of a green slope, which is the island’s emblem.' },
    { n: 'Poço do Bacalhau',
      d: 'A ninety-metre waterfall into a pool at Fajã Grande, which can be swum in.' },
    { n: 'The crater lakes',
      d: 'Lagoa Funda, Lagoa Rasa and Lagoa Comprida on the plateau, often with cloud sitting in them.' },
    { n: 'Fajã Grande',
      d: 'A village under a cliff wall with half a dozen waterfalls on it, and the westernmost point of Europe nearby.' },
    { n: 'Poço da Ribeira do Ferreiro',
      d: 'A green amphitheatre of waterfalls and moss reached on a short walk, which is the best single place on the island.' },
    { n: 'The hydrangeas',
      d: 'Lining the roads and field boundaries across the island in July and August, which gave Flores its name.' }
  ],
  when: 'June to September. Flores is the wettest of the islands and flights are cancelled regularly.',
  stay: 'Four nights, with flexibility for weather.',
  move: 'Inter-island flights from Ponta Delgada or Horta, which are weather-dependent.',
  eat: 'Island cheese, fish, limpets and the Flores beef. Santa Cruz and Fajã Grande have restaurants.'
},

'AZO-lagoa-do-fogo': {
  intro: [
    'Lagoa do Fogo sits in the Água de Pau caldera in the middle of São Miguel at around five hundred and seventy-five metres, and it is the only one of the island’s big lakes with no village, no road to the shore and no building of any kind on it, because the whole crater is a nature reserve.',
    'The last eruption of the system was in 1563, which built the present caldera floor, and the lake has a sand beach at its northern end that can be reached on a steep walk of about forty-five minutes down from the road, with a climb back out that is harder.',
    'There are two viewpoints on the rim road, and the lake is in cloud a very large proportion of the time because the caldera sits exactly where the trade wind cloud forms. When it is clear the water is pale blue over the sand and the whole bowl is visible at once, which is the best view on São Miguel.'
  ],
  see: [
    { n: 'The rim viewpoints',
      d: 'Two on the road over the caldera, with the whole bowl and the lake below when it is not in cloud.' },
    { n: 'The beach',
      d: 'A sand beach at the north end of the lake, reached on a steep forty-five minute walk down from the road.' },
    { n: 'The reserve status',
      d: 'No road, no village and no building on the lake, which is why it looks as it does.' },
    { n: 'Caldeira Velha',
      d: 'On the north slope: thermal pools and a waterfall in tree fern forest, with a timed entry system.' },
    { n: 'Praia de Água d’Alto',
      d: 'On the coast below the caldera, which is the best sand beach on São Miguel.' },
    { n: 'The cloud',
      d: 'The caldera sits where the trade wind cloud forms, so go the moment a clear hour appears.' }
  ],
  when: 'Year round, on a clear day only. Early morning gives the best chance.',
  stay: 'Two hours at the viewpoints, half a day with the walk down.',
  move: 'Forty minutes by car from Ponta Delgada or Ribeira Grande.',
  eat: 'Nothing at the lake. Ribeira Grande or Vila Franca do Campo.'
},

'AZO-ilha-do-corvo': {
  intro: [
    'Corvo is the smallest and most remote inhabited island of the Azores: seventeen square kilometres, around four hundred residents, one village, one shop for much of its history, and no second settlement. It is the smallest municipality in Portugal.',
    'The whole island is a single volcano, and the Caldeirão at the top is a crater three hundred metres deep and two kilometres across with small lakes and islets in the bottom, which local tradition holds represent the Azorean islands. The rim is reached by a road and a short walk.',
    'In autumn Corvo becomes a destination for serious birders, because its position in the mid-Atlantic makes it the best place in Europe for North American vagrants: warblers, vireos and waders blown across in storms, with rarity lists that draw people from across the continent in October.'
  ],
  see: [
    { n: 'The Caldeirão',
      d: 'A crater three hundred metres deep with lakes and islets in it, said locally to represent the Azorean islands.' },
    { n: 'Vila Nova do Corvo',
      d: 'The single village, with around four hundred residents, the smallest municipality in Portugal.' },
    { n: 'The autumn birding',
      d: 'The best place in Europe for North American vagrants, with birders arriving from across the continent in October.' },
    { n: 'The crossing from Flores',
      d: 'Half an hour by boat when the sea allows, which it frequently does not.' },
    { n: 'The island walk',
      d: 'Up to the caldera rim and round part of it, which with the village covers the island in a day.' },
    { n: 'The isolation',
      d: 'No second settlement, a small shop, and a ferry and flight schedule entirely at the mercy of weather.' }
  ],
  when: 'June to September for access. October for the birding, which is the island’s specialist season.',
  stay: 'A day trip from Flores, or a night if the boat allows.',
  move: 'Half an hour by boat or a short flight from Flores, both weather-dependent.',
  eat: 'A handful of places in the village. Do not count on choice.'
},

'AZO-ponta-delgada': {
  intro: [
    'Ponta Delgada is the largest city in the Azores with around seventy thousand people, and its waterfront is dominated by the Portas da Cidade, three basalt arches of 1783 that once stood at the quay and now sit inland because the harbour was extended with reclaimed land.',
    'It is built in the Azorean manner of black basalt and white render, with a sixteenth-century convent, a Gothic church of São Sebastião and a fort on the water, and it is the practical base for São Miguel: the airport, the whale-watching operators, the car hire and most of the hotels.',
    'The city also has two things worth time in themselves: the Gruta do Carvão, a lava tube under the suburbs that can be walked in part, and the Pineapple plantations at Faial da Terra and Fajã de Baixo, where pineapples are grown in glasshouses in volcanic soil over an eighteen-month cycle, which is done nowhere else.'
  ],
  see: [
    { n: 'Portas da Cidade',
      d: 'Three basalt arches of 1783 that once stood at the quayside and are now inland behind reclaimed harbour.' },
    { n: 'The pineapple glasshouses',
      d: 'At Fajã de Baixo, growing pineapples over an eighteen-month cycle in volcanic soil, which is done nowhere else.' },
    { n: 'Gruta do Carvão',
      d: 'A lava tube under the suburbs, walkable in part on a guided visit, which is the only one in the Azores open to visitors.' },
    { n: 'The convent of Nossa Senhora da Esperança',
      d: 'Holding the Senhor Santo Cristo image, whose May procession is the largest religious event in the Azores.' },
    { n: 'The Gorreana tea plantation',
      d: 'Half an hour east, the only working tea plantation in Europe, with a free factory visit.' },
    { n: 'The whale watching',
      d: 'Operators in the marina, running from April to October.' }
  ],
  when: 'May to October. The fifth Sunday after Easter for the Santo Cristo procession.',
  stay: 'Two nights as a base.',
  move: 'Fly to Ponta Delgada, two hours and twenty from Lisbon. Hire a car; the island needs one.',
  eat: 'Limpets, bife à regional, São Miguel cheese, pineapple and the Gorreana tea.'
},

'AZO-santa-maria': {
  intro: [
    'Santa Maria is the oldest and driest island of the Azores, geologically around eight million years old against São Miguel’s four, and because it is old enough to have been eroded and to have been submerged and raised again, it is the only island in the archipelago with fossil marine beds and real sand beaches.',
    'Praia Formosa is a long golden sand beach, which the volcanic islands to the north do not have, and the Baía de São Lourenço is an amphitheatre of terraced vineyards running down to a blue bay, which is the island’s best view. Both are busy in August with Azoreans and almost empty otherwise.',
    'It also has a fossil site at Pedreira do Campo, a national monument where a lava flow sits directly on a bed of fossil shells, and the Barreiro da Faneca, a red clay desert unlike anything else in the Azores. Columbus called here on the return from his first voyage in 1493.'
  ],
  see: [
    { n: 'Baía de São Lourenço',
      d: 'An amphitheatre of terraced vineyards running down to a blue bay, which is the island’s best view.' },
    { n: 'Praia Formosa',
      d: 'A long golden sand beach, which the younger volcanic islands to the north do not have.' },
    { n: 'Pedreira do Campo',
      d: 'A national monument where a lava flow sits directly on a bed of fossil marine shells.' },
    { n: 'Barreiro da Faneca',
      d: 'A red clay semi-desert, sometimes called the red desert, unlike anything else in the Azores.' },
    { n: 'Poço da Pedreira',
      d: 'An old quarry with vertical rock faces and a pool at the bottom, which is a strange and quiet spot.' },
    { n: 'The Columbus connection',
      d: 'He called here in 1493 returning from the first voyage, which the village of Anjos commemorates.' }
  ],
  when: 'June to September. The island is the driest and sunniest of the Azores.',
  stay: 'Three nights.',
  move: 'Twenty-five minutes by air from Ponta Delgada, or three hours by ferry in summer.',
  eat: 'Island fish, limpets, the Santa Maria cheese and the local wine from the São Lourenço terraces.'
}
};

/* Look-up used by the place page. */
function ptGuide(id){ return PT_GUIDE[id] || null; }
function ptGuideCount(){ return Object.keys(PT_GUIDE).length; }
