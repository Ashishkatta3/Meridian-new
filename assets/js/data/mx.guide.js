/* ===========================================================
   MEXICO — the written guides

   One entry per place: three paragraphs of introduction, six
   things to see, and the four practical lines the place page
   renders as a table. Loaded on demand by core/lazy.js rather
   than on first paint, because it is large and almost nobody
   opens every place.

   MX_WIKI is the override list for the photo lookup: the
   title to ask Wikipedia for when the place name alone would
   land on the wrong article or on a disambiguation page.
   =========================================================== */

const MX_WIKI = {
  "YUC-valladolid": "Valladolid, Yucatán",
  "NAY-san-blas": "San Blas, Nayarit",
  "YUC-merida": "Mérida, Yucatán",
  "CDX-centro-historico": "Historic center of Mexico City",
  "CDX-zocalo": "Zócalo, Mexico City",
  "CDX-polanco": "Polanco, Mexico City",
  "CDX-coyoacan": "Coyoacán",
  "CDX-san-angel": "San Ángel",
  "CDX-tlatelolco": "Tlatelolco (altepetl)",
  "CDX-roma-condesa": "Colonia Roma",
  "CDX-ciudad-universitaria": "Ciudad Universitaria, Mexico City",
  "CDX-mercado-merced": "La Merced Market",
  "CDX-arena-mexico": "Arena México",
  "CDX-torre-latino": "Torre Latinoamericana",
  "CDX-basilica-guadalupe": "Basilica of Our Lady of Guadalupe",
  "CDX-soumaya-jumex": "Museo Soumaya",
  "CDX-palacio-bellas-artes": "Palacio de Bellas Artes",
  "CDX-national-palace": "National Palace (Mexico)",
  "CDX-anthropology": "National Museum of Anthropology (Mexico)",
  "CDX-chapultepec": "Chapultepec",
  "CDX-xochimilco": "Xochimilco",
  "CDX-frida-kahlo": "Frida Kahlo Museum",
  "CDX-templo-mayor": "Templo Mayor",
  "MOR-popocatepetl": "Popocatépetl",
  "MOR-grutas-cacahuamilpa": "Grutas de Cacahuamilpa National Park",
  "MOR-nevado-de-toluca": "Nevado de Toluca",
  "MOR-valle-de-bravo": "Valle de Bravo",
  "MOR-las-estacas": "Las Estacas",
  "MOR-tepotzotlan": "Tepotzotlán",
  "PUE-cholula": "Cholula, Puebla",
  "PUE-africam": "Africam Safari",
  "PUE-la-malinche": "La Malinche",
  "PUE-val-quirico": "Val’Quirico",
  "PUE-tlaxcala": "Tlaxcala City",
  "GTO-guanajuato": "Guanajuato City",
  "GTO-queretaro": "Santiago de Querétaro",
  "GTO-san-luis-potosi": "San Luis Potosí City",
  "GTO-celaya": "Celaya",
  "GTO-bernal": "Peña de Bernal",
  "GTO-sierra-gorda": "Franciscan Missions in the Sierra Gorda of Querétaro",
  "GTO-guanajuato-momias": "Mummies of Guanajuato",
  "GTO-atotonilco": "Sanctuary of Atotonilco",
  "GTO-cristo-rey": "Cristo Rey del Cubilete",
  "GTO-mineral-de-pozos": "Mineral de Pozos",
  "SLP-huasteca-potosina": "Huasteca",
  "SLP-real-de-catorce": "Real de Catorce",
  "SLP-media-luna": "Laguna de la Media Luna",
  "SLP-huasca": "Huasca de Ocampo",
  "SLP-tolantongo": "Grutas de Tolantongo",
  "SLP-prismas-basalticos": "Basaltic Prisms of Santa María Regla",
  "SLP-xilitla": "Las Pozas",
  "SLP-tamul": "Tamul Waterfall",
  "MIC-monarch-sanctuaries": "Monarch Butterfly Biosphere Reserve",
  "MIC-patzcuaro": "Pátzcuaro",
  "MIC-janitzio": "Janitzio",
  "MIC-paricutin": "Parícutin",
  "MIC-tzintzuntzan": "Tzintzuntzan",
  "MIC-santa-clara-cobre": "Santa Clara del Cobre",
  "MIC-cuitzeo": "Cuitzeo",
  "MIC-angangueo": "Angangueo",
  "MIC-uruapan": "Uruapan",
  "JAL-tequila": "Tequila, Jalisco",
  "JAL-tlaquepaque": "San Pedro Tlaquepaque",
  "JAL-chapala-ajijic": "Lake Chapala",
  "JAL-colima-volcan": "Volcán de Colima",
  "JAL-comala": "Comala",
  "JAL-guachimontones": "Guachimontones",
  "JAL-costalegre": "Costalegre",
  "JAL-san-sebastian": "San Sebastián del Oeste",
  "JAL-tapalpa": "Tapalpa",
  "JAL-mazamitla": "Mazamitla",
  "NAY-islas-marietas": "Marieta Islands",
  "NAY-mexcaltitan": "Mexcaltitán de Uribe",
  "NAY-mazatlan": "Mazatlán",
  "NAY-copala": "Copala, Sinaloa",
  "NAY-isla-de-la-piedra": "Isla de la Piedra",
  "NAY-marismas-nacionales": "Marismas Nacionales Biosphere Reserve",
  "NAY-punta-mita": "Punta de Mita",
  "NAY-san-pancho": "San Francisco, Nayarit",
  "ZAC-zacatecas": "Zacatecas City",
  "ZAC-jerez": "Jerez de García Salinas",
  "ZAC-la-quemada": "La Quemada",
  "ZAC-mina-eden": "Mina El Edén",
  "ZAC-aguascalientes": "Aguascalientes City",
  "ZAC-real-de-asientos": "Asientos",
  "ZAC-durango": "Victoria de Durango",
  "ZAC-espinazo-diablo": "Espinazo del Diablo",
  "ZAC-sierra-organos": "Sierra de Órganos National Park",
  "NVL-monterrey": "Monterrey",
  "NVL-huasteca-canyon": "Cumbres de Monterrey National Park",
  "NVL-potrero-chico": "El Potrero Chico",
  "NVL-cola-de-caballo": "Cola de Caballo",
  "NVL-parras": "Parras de la Fuente",
  "NVL-cuatro-cienegas": "Cuatro Ciénegas",
  "NVL-saltillo": "Saltillo",
  "NVL-grutas-garcia": "Grutas de García",
  "NVL-real-de-catorce-nl": "Bustamante, Nuevo León",
  "CHI-copper-canyon": "Copper Canyon",
  "CHI-chepe-train": "Chihuahua al Pacífico",
  "CHI-creel": "Creel, Chihuahua",
  "CHI-urique-batopilas": "Batopilas",
  "CHI-basaseachi": "Basaseachic Falls",
  "CHI-paquime": "Paquimé",
  "CHI-chihuahua-city": "Chihuahua City",
  "SON-el-pinacate": "El Pinacate y Gran Desierto de Altar Biosphere Reserve",
  "SON-bahia-kino": "Bahía de Kino",
  "SON-alamos": "Álamos, Sonora",
  "SON-puerto-penasco": "Puerto Peñasco",
  "SON-san-carlos": "San Carlos, Sonora",
  "SON-isla-tiburon": "Tiburón Island",
  "BCN-valle-guadalupe": "Valle de Guadalupe",
  "BCN-isla-todos-santos": "Todos Santos Islands",
  "BCN-sierra-san-francisco": "Cave paintings of Sierra de San Francisco",
  "BCN-constitucion-1857": "Constitución de 1857 National Park",
  "BCN-san-felipe": "San Felipe, Baja California",
  "BCS-la-paz": "La Paz, Baja California Sur",
  "BCS-espiritu-santo": "Isla Espíritu Santo",
  "BCS-magdalena-bay": "Magdalena Bay",
  "BCS-todos-santos": "Todos Santos, Baja California Sur",
  "BCS-cabo-san-lucas": "Cabo San Lucas",
  "BCS-san-jose-del-cabo": "San José del Cabo",
  "BCS-loreto": "Loreto, Baja California Sur",
  "BCS-mulege": "Mulegé",
  "BCS-bahia-concepcion": "Bahía Concepción",
  "BCS-cabo-pulmo": "Cabo Pulmo National Park",
  "BCS-sierra-la-laguna": "Sierra de la Laguna",
  "GRO-acapulco": "Acapulco",
  "GRO-zihuatanejo": "Zihuatanejo",
  "GRO-troncones": "Troncones",
  "GRO-la-quebrada": "La Quebrada",
  "GRO-pie-de-la-cuesta": "Pie de la Cuesta",
  "GRO-barra-de-potosi": "Barra de Potosí",
  "GRO-grutas-juxtlahuaca": "Juxtlahuaca",
  "GRO-xochipala": "Xochipala",
  "OAX-oaxaca-city": "Oaxaca City",
  "OAX-monte-alban": "Monte Albán",
  "OAX-hierve-el-agua": "Hierve el Agua",
  "OAX-mitla": "Mitla",
  "OAX-tule-tree": "Árbol del Tule",
  "OAX-teotitlan": "Teotitlán del Valle",
  "OAX-puerto-escondido": "Puerto Escondido, Oaxaca",
  "OAX-mazunte-zipolite": "Mazunte",
  "OAX-huatulco": "Huatulco",
  "OAX-santa-maria-tonameca": "San Agustinillo",
  "OAX-santo-domingo-yanhuitlan": "Yanhuitlán",
  "OAX-san-jose-pacifico": "San José del Pacífico",
  "OAX-pueblos-mancomunados": "Pueblos Mancomunados",
  "OAX-santiago-apoala": "Santiago Apoala",
  "OAX-matatlan": "Santiago Matatlán",
  "OAX-lagunas-chacahua": "Lagunas de Chacahua National Park",
  "CHP-palenque": "Palenque",
  "CHP-san-cristobal": "San Cristóbal de las Casas",
  "CHP-sumidero": "Sumidero Canyon",
  "CHP-agua-azul": "Agua Azul",
  "CHP-montebello": "Lagunas de Montebello National Park",
  "CHP-chiflon": "El Chiflón",
  "CHP-yaxchilan": "Yaxchilan",
  "CHP-bonampak": "Bonampak",
  "CHP-san-juan-chamula": "San Juan Chamula",
  "CHP-zinacantan": "Zinacantán",
  "CHP-tonina": "Toniná",
  "CHP-selva-lacandona": "Lacandon Jungle",
  "CHP-chiapa-de-corzo": "Chiapa de Corzo, Chiapas",
  "VER-veracruz-city": "Veracruz (city)",
  "VER-el-tajin": "El Tajín",
  "VER-xalapa": "Xalapa",
  "VER-coatepec": "Coatepec, Veracruz",
  "VER-pico-de-orizaba": "Pico de Orizaba",
  "VER-la-antigua": "La Antigua, Veracruz",
  "VER-tlacotalpan": "Tlacotalpan",
  "VER-catemaco": "Catemaco",
  "VER-la-venta": "La Venta",
  "VER-agua-selva": "Huimanguillo",
  "VER-comalcalco": "Comalcalco (Maya site)",
  "CMP-campeche-city": "Campeche City",
  "CMP-calakmul": "Calakmul",
  "CMP-edzna": "Edzná",
  "CMP-becan-chicanna": "Becán",
  "CMP-isla-aguada": "Isla Aguada",
  "CMP-balamku": "Balamkú",
  "YUC-chichen-itza": "Chichen Itza",
  "YUC-uxmal": "Uxmal",
  "YUC-celestun": "Celestún",
  "YUC-rio-lagartos": "Río Lagartos",
  "YUC-izamal": "Izamal",
  "YUC-cenote-ik-kil": "Ik Kil",
  "YUC-cuzama-cenotes": "Cuzamá",
  "YUC-ek-balam": "Ek’ Balam",
  "YUC-hacienda-sotuta": "Sotuta de Peón",
  "YUC-dzibilchaltun": "Dzibilchaltun",
  "YUC-progreso": "Progreso, Yucatán",
  "YUC-ruta-puuc": "Puuc",
  "YUC-loltun": "Loltún",
  "YUC-sisal": "Sisal, Yucatán",
  "RIV-tulum": "Tulum",
  "RIV-cancun": "Cancún",
  "RIV-cozumel": "Cozumel",
  "RIV-playa-del-carmen": "Playa del Carmen",
  "RIV-holbox": "Isla Holbox",
  "RIV-sian-kaan": "Sian Ka’an",
  "RIV-cenote-dos-ojos": "Dos Ojos",
  "RIV-gran-cenote": "Gran Cenote",
  "RIV-coba": "Coba",
  "RIV-isla-mujeres": "Isla Mujeres",
  "RIV-akumal": "Akumal",
  "RIV-bacalar": "Bacalar",
  "RIV-xcaret-xel-ha": "Xcaret Park",
  "RIV-punta-allen": "Punta Allen",
  "RIV-mahahual": "Mahahual"
};

const MX_GUIDE = {
'CDX-centro-historico': {
  intro: [
    'The historic centre covers about nine square kilometres and holds around fifteen hundred buildings the state has classified as historic monuments. It is the largest colonial centre in the Americas and it sits directly on top of Tenochtitlán, which the Spanish demolished and then rebuilt with its own stones.',
    'The ground underneath is the bed of a drained lake, and the buildings are sinking into it at different rates. The cathedral has dropped unevenly enough that a plumb line hangs visibly off centre inside, and the floor of the Palacio de Bellas Artes is now several metres below street level. Walking along Madero you can see doorways that have gone under the pavement.',
    'The whole of it was put on the World Heritage list in 1987 together with Xochimilco. After decades of decline the centre was systematically restored from the early 2000s, which is why streets that were traffic sewers in 1995 are now pedestrian and full of people in the evening.'
  ],
  see: [
    { n: 'The Zócalo',
      d: 'One of the largest squares in the world, with the cathedral, the national palace and the Templo Mayor all on it. Something is almost always happening in the middle of it.' },
    { n: 'Calle Madero',
      d: 'Pedestrianised, running from the Zócalo to the Torre Latinoamericana, with the Casa de los Azulejos halfway along faced entirely in blue and white tile.' },
    { n: 'Palacio de Correos',
      d: 'The 1907 post office, gilded ironwork and marble throughout, still working. You can buy a stamp and look at the ceiling at the same time.' },
    { n: 'Plaza Santo Domingo',
      d: 'Where the public scribes still sit under the arcade with typewriters, filling in forms for people, which has gone on here since the eighteenth century.' },
    { n: 'The sinking',
      d: 'Visible once you look for it: the cathedral floor, the drowned doorways on Donceles, the tilt on almost every colonial facade.' },
    { n: 'Evening',
      d: 'The centre empties of office workers and fills with everyone else. The cantinas on Bolívar and the pulquerías off Reforma are the point of it.' }
  ],
  when: 'Year round. Weekday mornings for the museums, Saturday evening for the cantinas, and avoid the Zócalo on 15 September unless the grito is why you came.',
  stay: 'Two days in the centre alone.',
  move: 'Metro lines 1, 2, 3 and 8 all reach it. Walking is the only sensible way once you are in.',
  eat: 'El Cardenal for breakfast, which is an institution, and the cantinas around Bolívar for the rest. Tacos de canasta from a bicycle at eleven in the morning.'
},

'CDX-templo-mayor': {
  intro: [
    'In February 1978 electricity workers digging on the corner of the cathedral hit a stone disc three and a quarter metres across carved with the dismembered body of Coyolxauhqui, the moon goddess. It turned out they were standing on the main temple of Tenochtitlán, which everybody had assumed lay under the cathedral itself.',
    'What followed was the demolition of a block of colonial buildings and twenty years of excavation. The temple was rebuilt seven times between 1325 and 1519, each shell enclosing the last, so the site is a set of nested pyramids with the earliest and best preserved at the centre. Over two hundred offering caches have come out of it.',
    'The museum beside it, designed by Pedro Ramírez Vázquez, holds the Coyolxauhqui stone itself and an eight-tonne monolith of Tlaltecuhtli found in 2006, which is the largest Mexica sculpture ever recovered.'
  ],
  see: [
    { n: 'The Coyolxauhqui stone',
      d: 'The disc that started it, in the museum, showing the moon goddess cut to pieces by her brother at the foot of the temple stairs.' },
    { n: 'The nested pyramids',
      d: 'Walked on a raised path. Stage two, from around 1390, still has its painted chacmool and two shrines at the top.' },
    { n: 'Tlaltecuhtli',
      d: 'The earth goddess monolith, four metres by three and a half, found face down in 2006 with a lord buried under her.' },
    { n: 'The offering caches',
      d: 'Obsidian knives, jaguar skeletons, Pacific coral, a sacrificed wolf in a jade collar, laid in stone boxes at each rebuilding.' },
    { n: 'The wall of skulls',
      d: 'The tzompantli, a rack of real skulls set in mortar, of which a section was found in 2015 and is still being excavated.' },
    { n: 'The cathedral beside it',
      d: 'Built from this temple’s stones, visibly sinking, which is the whole history of the city in two buildings on one corner.' }
  ],
  when: 'Tuesday to Sunday. Go on a weekday morning; the site is open air and the midday sun on the stone is unforgiving.',
  stay: 'Two and a half hours including the museum.',
  move: 'Metro Zócalo, and then it is on the corner of the square.',
  eat: 'Nothing on site. The arcade on the north side of the Zócalo has balcony restaurants that overcharge for the view and are worth it once.'
},

'CDX-zocalo': {
  intro: [
    'The Plaza de la Constitución is two hundred and forty metres on each side, which makes it one of the largest city squares anywhere, and it has been the centre of power in this valley since the Mexica built their ceremonial precinct on the spot in the fourteenth century.',
    'Almost nobody calls it that. Zócalo means plinth, and it refers to the base of a monument to independence that was laid in 1843 and then never built on, so the plinth sat in the square for decades until it was removed and the name stuck to the empty space. Squares all over Mexico are now called the zócalo because of a monument that does not exist.',
    'It is used. There is a flag ceremony at the centre every morning and evening, protests camp on it regularly, an ice rink goes up in December, and on 15 September several hundred thousand people stand in it to hear the president ring Hidalgo’s bell.'
  ],
  see: [
    { n: 'The cathedral',
      d: 'Two hundred and forty years in the building, which is why the front is Renaissance and the towers neoclassical. The interior tilt from the sinking is marked by a pendulum.' },
    { n: 'The Palacio Nacional',
      d: 'Built on Moctezuma’s palace, with Rivera’s stairway murals inside and the independence bell over the central door.' },
    { n: 'The flag',
      d: 'Fifty metres by thirty, raised at six in the morning and lowered at six in the evening by a military detachment, which is worth timing.' },
    { n: 'The arcades',
      d: 'The Portal de Mercaderes on the west side has been a shopping arcade since the sixteenth century and still is.' },
    { n: 'The concheros',
      d: 'Dancers in feathered headdresses and ankle rattles at the north-east corner most days, which is a twentieth-century revival rather than a survival and is not pretending otherwise.' },
    { n: 'The rooftops',
      d: 'Several hotels on the square have terrace bars. The Gran Hotel next door has a 1908 Tiffany glass ceiling in its lobby.' }
  ],
  when: 'Year round. The flag ceremonies at six, the grito on the night of 15 September, and the Day of the Dead parade in late October or early November.',
  stay: 'An hour in the square itself.',
  move: 'Metro Zócalo on line 2 comes up at the corner.',
  eat: 'The balcony restaurants on the Portal de Mercaderes, for the view. Better food two streets away in any direction.'
},

'CDX-anthropology': {
  intro: [
    'The Museo Nacional de Antropología opened in 1964 in a building by Pedro Ramírez Vázquez that is as good as anything in it. Twenty-three halls open off a courtyard covered by a single concrete canopy eighty-four metres by fifty-four, held up by one fluted column with water falling from it in a continuous sheet.',
    'The ground floor is archaeology, laid out by region: Teotihuacan, Toltec, Mexica, Oaxaca, Gulf Coast, Maya, west and north. The upper floor is ethnography of the living indigenous peoples of Mexico, directly above the ancient culture it descends from, which is the argument the building is making.',
    'The Mexica hall at the centre holds the Sun Stone, twenty-four tonnes of basalt carved around 1512 and dug up in the Zócalo in 1790. It is not a calendar, whatever the postcards say; it is a cosmological monument with a calendar on it.'
  ],
  see: [
    { n: 'The Sun Stone',
      d: 'Three and a half metres across, at the head of the Mexica hall, with Tonatiuh at the centre and the four previous worlds around him.' },
    { n: 'The Maya hall',
      d: 'Including a full-scale reconstruction of Pakal’s tomb at Palenque, which you go down into, and the jade death mask from it.' },
    { n: 'Teotihuacan',
      d: 'The Temple of the Feathered Serpent reconstructed at full height with its original painted serpent heads.' },
    { n: 'The Olmec heads',
      d: 'In the Gulf Coast hall, basalt, up to three metres, carved around 1200 BC and moved here from the swamps of Tabasco and Veracruz.' },
    { n: 'The courtyard',
      d: 'The umbrella and its column of falling water, which is worth standing under for a few minutes before you start.' },
    { n: 'Upstairs',
      d: 'Almost nobody goes. It holds the living cultures, which is the half that explains the other half.' }
  ],
  when: 'Tuesday to Sunday. Sunday is free for Mexican nationals and residents and is correspondingly packed; go on a Tuesday or Wednesday.',
  stay: 'Half a day minimum, and you will still be rushing. Pick three halls rather than all twenty-three.',
  move: 'Metro Auditorio on line 7, or a walk through Chapultepec park.',
  eat: 'The museum restaurant is decent and expensive. Polanco is ten minutes away and has everything.'
},

'CDX-chapultepec': {
  intro: [
    'Chapultepec is around six hundred and eighty hectares, which makes it more than twice the size of Central Park, and it is one of the largest city parks in the western hemisphere. The name is Nahuatl for grasshopper hill, and the hill in the middle of it was a retreat for Mexica rulers before it was anything else.',
    'The castle on top is the only royal palace in the Americas to have actually housed sovereigns, in the brief and badly judged reign of Maximilian and Carlota in the 1860s. Before that it was the military academy, which is where the cadets died defending it against the Americans in 1847, and after it was the presidential residence until 1939.',
    'The park is divided into four sections. The first holds the castle, the anthropology museum, the modern art museum and the lake. The second and third are quieter, with the Papalote children’s museum and a great deal of woodland. The fourth opened in 2024.'
  ],
  see: [
    { n: 'Castillo de Chapultepec',
      d: 'Maximilian and Carlota’s apartments kept as they were, stained glass, a roof garden, and the whole city from the terrace.' },
    { n: 'Museo Nacional de Antropología',
      d: 'In the first section, and the reason many people come to the park at all.' },
    { n: 'Museo Tamayo',
      d: 'Rufino Tamayo’s own collection of international modern art in a 1981 building that is half buried in the ground.' },
    { n: 'The lake',
      d: 'Rowing boats, and a long promenade that on Sunday is the busiest and most cheerful place in the city.' },
    { n: 'The ahuehuetes',
      d: 'Montezuma cypresses, some over five hundred years old, including one said to have been planted in Moctezuma’s time.' },
    { n: 'Los Pinos',
      d: 'The presidential residence until 2018, now open to the public, which is a strange and quite interesting walk through recent politics.' }
  ],
  when: 'Tuesday to Sunday; the park closes on Monday. Sunday is the full experience and also the busiest.',
  stay: 'A full day if you are doing the museums, half if not.',
  move: 'Metro Chapultepec, Auditorio or Constituyentes depending which section.',
  eat: 'Food carts along the main avenue. For a proper meal, walk into Polanco or Condesa.'
},

'CDX-coyoacan': {
  intro: [
    'Coyoacán was a lakeside town when Cortés used it as his base after the fall of Tenochtitlán, and it stayed a separate village until the city swallowed it in the twentieth century. The cobbles, the low houses and the two linked squares at the centre are what is left, and they are what the rest of the city comes here for at the weekend.',
    'It became an intellectual quarter in the 1930s and 1940s. Frida Kahlo was born in the blue house on Londres and died in it; Diego Rivera lived there with her; Trotsky lived four streets away and was murdered there in 1940. Buñuel, Paz and a long list of others were here too.',
    'The market is the other reason to come. It has been in the same building since 1921 and the tostada stalls in the middle of it have a queue from about one in the afternoon, which is the correct response to what they are selling.'
  ],
  see: [
    { n: 'Casa Azul',
      d: 'Frida Kahlo’s house, blue inside and out, with her studio and wardrobe. Tickets sell out weeks ahead and there is no walking in.' },
    { n: 'Museo Casa de León Trotsky',
      d: 'The fortified house he was killed in, left as it was, with the bullet holes from the first attempt still in the bedroom wall.' },
    { n: 'Mercado de Coyoacán',
      d: 'For the tostadas: the stall in the middle piles ceviche, cochinita and pata on crisp tortillas until they barely hold together.' },
    { n: 'The two plazas',
      d: 'Jardín Centenario with its coyote fountain and Plaza Hidalgo with the church, separated by an arcade and both full in the evening.' },
    { n: 'Viveros',
      d: 'A tree nursery turned public park where the city runs, with squirrels that will take food out of your hand.' },
    { n: 'The weekend market',
      d: 'Crafts and the usual tat around the plazas, with organ grinders and a great many balloons. Cheerful rather than serious.' }
  ],
  when: 'Weekends for the atmosphere, weekdays for the museums. The Day of the Dead here is observed properly.',
  stay: 'A full day.',
  move: 'Metro Coyoacán or Viveros, then a fifteen-minute walk. A taxi from the centre takes half an hour in traffic.',
  eat: 'The market tostadas, and churros with chocolate at the kiosk on the Jardín Centenario afterwards.'
},

'CDX-frida-kahlo': {
  intro: [
    'La Casa Azul was built in 1904, three years before Frida Kahlo was born in it, and she died in it in 1954. She lived there with Diego Rivera for most of their marriage and it was given to the nation as a museum four years after her death, with Rivera’s instruction that a bathroom full of her possessions be sealed for fifteen years. It stayed shut for fifty.',
    'What came out of it in 2004 was six thousand photographs, twelve thousand documents and three hundred garments, including the plaster corsets she painted and the prosthetic leg with a red boot. A rotating selection is now shown in a separate gallery in the house, and it changed what people understood about how she constructed her own image.',
    'The house itself is the exhibit. The kitchen with its yellow and blue tiles, the studio with the easel and the wheelchair in front of it, the bed with the mirror in the canopy that she painted herself in, the pre-Hispanic pots that Rivera collected stacked on the garden pyramid.'
  ],
  see: [
    { n: 'The studio',
      d: 'Left as it was, with her wheelchair at the easel, her brushes, and the books on the shelf behind.' },
    { n: 'The bed',
      d: 'With the mirror fixed overhead, which is how she painted the self-portraits during the months she could not get up.' },
    { n: 'The wardrobe gallery',
      d: 'Tehuana dresses, the painted corsets, the prosthetic leg. Sealed from 1954 to 2004 and the most affecting room in the house.' },
    { n: 'The kitchen',
      d: 'Yellow and blue, with the names Diego and Frida spelled out on the wall in small clay pots.' },
    { n: 'The garden',
      d: 'Cacti, a stepped pyramid Rivera built for his pre-Hispanic collection, and the ashes of both of them in the house behind.' },
    { n: 'Viva la Vida',
      d: 'The watermelon still life finished eight days before she died, with the title cut into the flesh of the fruit.' }
  ],
  when: 'Tuesday to Sunday. Book online at least two weeks ahead; there is no ticket office queue that will get you in.',
  stay: 'An hour and a half, which is what the timed entry allows.',
  move: 'Metro Coyoacán, then a twenty-minute walk through the neighbourhood, which is part of the visit.',
  eat: 'The museum café in the garden. The Coyoacán market is fifteen minutes away and better.'
},

'CDX-roma-condesa': {
  intro: [
    'Roma and Condesa were laid out between 1902 and 1927 for the Porfirian and post-revolutionary middle class, which is why they have European boulevards, art nouveau and art deco apartment blocks and a great many trees. Condesa was built on the oval of a former racecourse, which is why Avenida Amsterdam runs in a closed loop.',
    'Both sit on the softest part of the old lake bed. The 1985 earthquake destroyed a great deal of Roma and the 2017 one did it again, which is why you walk past gaps, shored facades and new buildings on old plots. The rebuilding after 1985 is also why the two quarters emptied out and then filled up with people who could afford the cheap rents, which is how they became what they are.',
    'What they are now is where the city eats and drinks. Several of the restaurants on the world lists are here, along with several hundred that are not and are just as good, and the bars run late in a way the rest of the city does not.'
  ],
  see: [
    { n: 'Parque México',
      d: 'In the middle of the Condesa oval, art deco throughout, with a 1927 open-air theatre and a great many dogs.' },
    { n: 'Avenida Ámsterdam',
      d: 'The racecourse loop, a closed circuit of apartment buildings with a planted median down the middle, walked in about half an hour.' },
    { n: 'The 1985 and 2017 scars',
      d: 'Visible as lots, props and plaques. Several buildings carry a date and a number of names.' },
    { n: 'Colima and Córdoba',
      d: 'The two best streets in Roma for art nouveau fronts, galleries and the kind of shop that sells one thing well.' },
    { n: 'Mercado Roma',
      d: 'A food hall rather than a market, which is a fair description of what has happened to the quarter and is still good.' },
    { n: 'The eating',
      d: 'From the taco stand on the corner of Álvaro Obregón to the tasting menus. Both are the point.' }
  ],
  when: 'Year round. Evenings from about eight, weekends from brunch onwards.',
  stay: 'A day, or a base for the whole trip.',
  move: 'Metro Insurgentes or Chilpancingo, or Metrobús down Insurgentes. Walkable end to end.',
  eat: 'This is the reason you came. Contramar at lunch, which needs booking, and whatever is on the corner at two in the morning.'
},

'CDX-xochimilco': {
  intro: [
    'Xochimilco is what is left of the five lakes that filled this valley. The Mexica and their predecessors farmed it in chinampas, rectangular plots built up from lake mud and staked with willow, which produced several crops a year and fed a city of a couple of hundred thousand people. Some of them are still worked.',
    'About a hundred and seventy kilometres of canals survive, and they were put on the World Heritage list with the historic centre in 1987. The listing is partly a warning: the water table is dropping, the canals are polluted and the axolotl, which lives nowhere else in the wild, is close to gone.',
    'What visitors do is hire a trajinera, a flat-bottomed punt painted in colours with a name across the arch, and spend a few hours on the water with food, beer and a mariachi boat that will pull alongside and play for a fee. It is loud and cheerful and is not pretending to be anything else.'
  ],
  see: [
    { n: 'A trajinera',
      d: 'Hired by the hour at one of nine embarcaderos. Agree the price and the duration before you get on, which is standard and expected.' },
    { n: 'The chinampas',
      d: 'Still farmed in the quieter southern canals, where flowers and vegetables go out by boat. Ask the poler to take you that way.' },
    { n: 'Isla de las Muñecas',
      d: 'A plot hung with hundreds of weathered dolls by a man who lived there alone for fifty years. Two hours out and genuinely unsettling.' },
    { n: 'Museo Dolores Olmedo',
      d: 'A sixteenth-century hacienda with the largest private Rivera and Kahlo collection, plus hairless xoloitzcuintle dogs in the garden.' },
    { n: 'The axolotl',
      d: 'A conservation centre at the UNAM ecological park runs tours. In the wild there may be fewer than a thousand left.' },
    { n: 'The food',
      d: 'Boats come alongside selling quesadillas, elotes and micheladas, cooked on the boat. This is how it works.' }
  ],
  when: 'Saturday and Sunday for the full noise, weekdays for the quiet version. Morning if you want birds rather than sound systems.',
  stay: 'Four hours, including getting there.',
  move: 'Metro Tasqueña then the light rail to Xochimilco, about ninety minutes from the centre. A taxi is faster and not cheap.',
  eat: 'On the boat, from the boats. Bring cash in small notes.'
},

'CDX-palacio-bellas-artes': {
  intro: [
    'Porfirio Díaz commissioned a national theatre in 1904 from the Italian architect Adamo Boari, to be finished for the independence centenary in 1910. Boari designed a white Carrara marble art nouveau exterior, the revolution broke out, the building sank four metres into the lake bed under its own weight, and work stopped for two decades.',
    'It was finished in 1934 by Federico Mariscal, who completed the interior in art deco because art nouveau had gone out of fashion in the interval. The result is a building that is one style outside and another inside, and the join is somehow fine.',
    'The murals on the upper floors were commissioned in the 1930s and are the best place to see the three great muralists side by side. Rivera’s Man at the Crossroads is the version he repainted here after Rockefeller had the New York original destroyed for including Lenin, and he put Lenin back in.'
  ],
  see: [
    { n: 'The glass curtain',
      d: 'A Tiffany mosaic of a million pieces showing the two volcanoes, assembled in New York and lowered before performances. Shown at the Sunday morning folklórico.' },
    { n: 'Rivera’s Man, Controller of the Universe',
      d: 'The Rockefeller mural repainted, with Lenin restored and John D. Rockefeller Jr placed in a nightclub beside a dish of syphilis bacteria.' },
    { n: 'Orozco’s Katharsis',
      d: 'A tangle of machinery, prostitutes and fire, facing Rivera’s across the floor, which is the argument between the two of them in paint.' },
    { n: 'Siqueiros',
      d: 'Three panels including New Democracy, painted with pyroxylin and a spray gun because he thought brushes were obsolete.' },
    { n: 'The Ballet Folklórico',
      d: 'Wednesday and Sunday. Regional dance, properly done, and the only reliable way to see the glass curtain lowered.' },
    { n: 'The sinking',
      d: 'Step down from the street into the lobby. That drop is the building settling into the lake bed over a century.' }
  ],
  when: 'Tuesday to Sunday for the murals. Performances most evenings; book the folklórico ahead.',
  stay: 'Two hours for the murals, three if you stay for a performance.',
  move: 'Metro Bellas Artes on lines 2 and 8, which comes up at the door.',
  eat: 'The Casa de los Azulejos two minutes away does breakfast under a Tiffany ceiling with an Orozco mural on the stairs.'
},

'CDX-national-palace': {
  intro: [
    'The Palacio Nacional occupies the whole east side of the Zócalo and stands on the site of Moctezuma’s palace, which Cortés took for himself and then rebuilt. It has been the seat of government under the viceroys, the emperors, the republic and everything since, with a few interruptions.',
    'Diego Rivera painted the main stairway between 1929 and 1935 and the corridor around the courtyard between 1942 and 1951. The stairway is a single enormous composition covering the history of Mexico from the Toltec golden age through the conquest, the colony, independence, the reform and the revolution, with a vision of a socialist future at the top.',
    'The corridor panels are quieter and in some ways better: detailed reconstructions of pre-Hispanic life, the market at Tlatelolco, the dyers, the rubber harvest, done with the care of someone who had read the sources.'
  ],
  see: [
    { n: 'The stairway',
      d: 'Three walls, sixteen years, and the whole national narrative. Start at the bottom on the right and read it clockwise.' },
    { n: 'The Tlatelolco market panel',
      d: 'In the corridor, a reconstruction of the great market with every trade identified, which archaeology has largely borne out.' },
    { n: 'Cortés',
      d: 'Painted syphilitic and hunched in the conquest section, which caused a row at the time and was entirely deliberate.' },
    { n: 'The bell',
      d: 'Over the central door: the bell Hidalgo rang at Dolores in 1810, brought here in 1896 and rung by the president every 15 September.' },
    { n: 'The courtyards',
      d: 'Fourteen of them, with the main one in two tiers of arcade around a fountain.' },
    { n: 'The botanical garden',
      d: 'A small walled garden at the back on the site of the viceregal one, with Mexican medicinal plants.' }
  ],
  when: 'Tuesday to Sunday, free, with photo identification required at the door. Access can close at short notice for state business.',
  stay: 'Two hours.',
  move: 'Metro Zócalo. The entrance is on the Zócalo side; expect a security check.',
  eat: 'Nothing inside. The centre is immediately outside.'
},

'CDX-soumaya-jumex': {
  intro: [
    'Two private collections stand about fifty metres apart in Polanco and they could not be less alike. The Museo Soumaya, finished in 2011 and paid for by Carlos Slim, is a shimmering asymmetric hourglass clad in sixteen thousand hexagonal aluminium tiles, named for his late wife and free to enter.',
    'Inside are sixty-six thousand objects spanning fifteen centuries, with the largest collection of Rodin outside France, a good deal of European academic painting, Mexican colonial art and an entire floor of ivories and coins. The hang is dense and the curation is light, which some find exhilarating and others maddening.',
    'The Museo Jumex opposite, opened in 2013, is the opposite proposition: a sawtooth-roofed travertine box by David Chipperfield holding one of the most serious contemporary collections in Latin America, shown a few works at a time with a great deal of white wall.'
  ],
  see: [
    { n: 'The Soumaya building',
      d: 'No two of the sixteen thousand tiles sit at the same angle, and there are no windows. Walk round the outside before going in.' },
    { n: 'The Rodin floor',
      d: 'The top storey, lit from above, with casts of The Thinker, The Kiss and the Gates of Hell among about four hundred works.' },
    { n: 'The spiral',
      d: 'There is no staircase in the usual sense: a continuous ramp winds from the ground to the top, and the intended route is to take the lift up and walk down.' },
    { n: 'Museo Jumex',
      d: 'Across the plaza, with rotating shows from the collection and a top floor that is mostly daylight.' },
    { n: 'The contrast',
      d: 'Doing both in one afternoon is the point. One is maximal and free, the other minimal and ticketed, and they are arguing with each other.' },
    { n: 'Plaza Carso',
      d: 'The development around them, which is where the city’s money went in the 2010s, with an aquarium and a great deal of retail.' }
  ],
  when: 'Soumaya opens daily and is free. Jumex closes Monday. Weekday afternoons are quiet in both.',
  stay: 'Three hours for both.',
  move: 'Metro Polanco or San Joaquín, then a ten-minute walk.',
  eat: 'Polanco is immediately around you and has everything from a torta stand to the tasting menus.'
},

'CDX-mercado-merced': {
  intro: [
    'La Merced has been the main food market of this city since the colonial period and the present halls date from the 1950s. It covers several blocks east of the Zócalo and handles a volume that is hard to take in: this is where the restaurants, the market stalls and a good part of the city buy.',
    'It is organised by product. One hall is fruit and vegetables, another meat, another sweets, and the chilli section is a corridor of sacks in every shade from pale gold to near black, where the air will make you cough if you stand in the middle of it for long.',
    'It is a working market rather than a visitor attraction, and the surrounding streets are rough in places. Go in the morning, go with the flow of the porters, keep your bag in front of you and do not photograph people without asking. Those are the normal rules for any market of this size.'
  ],
  see: [
    { n: 'The chilli hall',
      d: 'Dozens of varieties in open sacks, dried and whole, with the vendors able to tell you what each is for.' },
    { n: 'The fruit hall',
      d: 'Including things that have no English name: mamey, guanábana, tejocote, zapote negro, which tastes like chocolate pudding.' },
    { n: 'The porters',
      d: 'Carrying stacked crates on their heads and backs at a pace that makes the aisles a contact sport. Step aside.' },
    { n: 'The sweets',
      d: 'Candied squash, cocadas, tamarind in chilli, and the sugar skulls that appear in October.' },
    { n: 'The food stalls',
      d: 'Quesadillas with huitlacoche or flor de calabaza, cooked on a comal at the end of each aisle, which is the best cheap lunch in the city.' },
    { n: 'Sonora market',
      d: 'Two blocks away: herbs, candles, amulets and live animals, which is the esoteric market and is a strange and absorbing hour.' }
  ],
  when: 'Mornings, Tuesday to Saturday. It is at full tilt by seven and winding down by three.',
  stay: 'Two hours.',
  move: 'Metro Merced on line 1 opens directly into the market.',
  eat: 'In the market. Pick a stall with a queue of people in market aprons rather than one with a photographic menu.'
},

'CDX-arena-mexico': {
  intro: [
    'Lucha libre is a hundred years old in Mexico and the Arena México, rebuilt in 1956 and seating around sixteen thousand, is where it happens. The Consejo Mundial de Lucha Libre runs cards here on Tuesday, Friday and Sunday and has done since the building opened.',
    'The form is its own thing, not a copy of American wrestling. The masks matter: a luchador’s mask is his identity, losing one in a máscara contra máscara match is permanent, and the unmasking of a famous wrestler is a national news story. The high-flying style, with the dives over the ropes, came from here.',
    'The crowd is half the event. Families with children, a great deal of beer, and a vocabulary of chants directed at the técnicos and rudos, the good and bad guys, that is obscene, rhythmic and entirely good-natured. Friday night is the big card.'
  ],
  see: [
    { n: 'Friday night',
      d: 'The main card of the week, usually six or seven matches building to a trios bout with the current stars.' },
    { n: 'The masks',
      d: 'Sold outside from a row of stalls. Buying one is expected rather than touristy, and children wear them in the seats.' },
    { n: 'The ring entrances',
      d: 'Pyrotechnics, capes and a walk down through the crowd, which is where the rudos do most of their work.' },
    { n: 'The dives',
      d: 'The tope suicida over the top rope onto the concrete, which is the move the Mexican style is known for.' },
    { n: 'The crowd',
      d: 'Learn the two main chants in the first ten minutes. Everybody around you will be happy to teach you.' },
    { n: 'Arena Coliseo',
      d: 'The older, smaller venue in the centre, Saturday nights, with a more serious crowd and a better view of the mat.' }
  ],
  when: 'Tuesday, Friday and Sunday. Buy tickets at the box office or online; the cheap seats high up are fine and the atmosphere is better there.',
  stay: 'Three hours.',
  move: 'Metro Cuauhtémoc on line 1, then a five-minute walk. Take a taxi back rather than walking at night.',
  eat: 'Beer and fried things in the arena. Eat properly in Roma beforehand, which is fifteen minutes away.'
},

'CDX-ciudad-universitaria': {
  intro: [
    'The main campus of the Universidad Nacional Autónoma de México was built between 1949 and 1952 on a lava field left by the eruption of Xitle around two thousand years ago. Sixty architects, engineers and artists worked on it together, which is why it holds together as one idea rather than a collection of buildings.',
    'That idea was integración plástica: architecture, painting and sculpture made as one thing rather than decorated afterwards. The central library is the clearest statement of it, a ten-storey windowless block covered on all four sides by Juan O’Gorman in a mosaic of coloured natural stone gathered from across the country.',
    'Large parts of the lava field were deliberately left unbuilt, and the ecological reserve on it protects a volcanic scrub ecosystem that exists nowhere else. The campus was put on the World Heritage list in 2007, and about three hundred and fifty thousand people study here.'
  ],
  see: [
    { n: 'The Central Library',
      d: 'Four thousand square metres of stone mosaic, no two walls alike, covering pre-Hispanic cosmology, the colony, the modern world and the university.' },
    { n: 'The Rectoría',
      d: 'With Siqueiros’s sculptural murals that project out from the wall in relief, designed to be read from a moving car.' },
    { n: 'Estadio Olímpico',
      d: 'The 1968 Olympic stadium, shaped like a volcanic cone, with a Rivera mosaic over the entrance.' },
    { n: 'Espacio Escultórico',
      d: 'Sixty-four concrete prisms in a ring a hundred and twenty metres across, set directly on the lava, from 1979. Extraordinary and almost empty.' },
    { n: 'MUAC',
      d: 'The university contemporary art museum, a long glass wedge by Teodoro González de León, with serious shows.' },
    { n: 'The reserve',
      d: 'The Pedregal lava scrub, with marked paths, holding plants and animals found in no other part of the valley.' }
  ],
  when: 'Term time for the life of the place, weekends for quiet. The campus is open and free to walk.',
  stay: 'Half a day.',
  move: 'Metro Universidad on line 3, then the free campus bus, which runs several routes.',
  eat: 'Student cafés across the campus. The area around Copilco has cheap and good taquerías.'
},

'CDX-basilica-guadalupe': {
  intro: [
    'The Basilica of Our Lady of Guadalupe receives somewhere around twenty million visitors a year, which makes it the most visited Catholic shrine in the world after St Peter’s. On 12 December several million arrive at once, many having walked for days, and the surrounding streets become one continuous camp.',
    'The story is that in December 1531 the Virgin appeared four times to Juan Diego, an indigenous convert, on the hill of Tepeyac and told him to have a church built. When the bishop asked for proof, roses fell from his cloak and her image was found printed on the cloth. That cloak is the object everyone comes to see.',
    'The old basilica of 1709 sank so badly into the lake bed that it was closed, and a new one was built beside it in 1976 by Pedro Ramírez Vázquez: a circular building seating ten thousand, with no columns blocking the view, and a moving walkway under the image so that the queue keeps going.'
  ],
  see: [
    { n: 'The tilma',
      d: 'Behind the altar of the new basilica, seen from a moving walkway that takes about twenty seconds. Ride it twice.' },
    { n: 'The new basilica',
      d: 'A green copper cone on a circular plan, which looks like a tent and is designed so that everyone can see the image from their seat.' },
    { n: 'The old basilica',
      d: 'Visibly tilted, propped and partly stabilised, which is a demonstration of what the lake bed does to buildings.' },
    { n: 'Tepeyac hill',
      d: 'A chapel at the top where the apparitions are placed, reached by a ramp and a garden of figures, with a view over the whole site.' },
    { n: 'The pilgrims',
      d: 'Groups arrive all year, often dancing in feathered costume at the gate, and many cross the plaza on their knees.' },
    { n: '12 December',
      d: 'If you are here, the night of the 11th into the 12th is one of the largest religious gatherings on earth. Expect no transport and no space.' }
  ],
  when: 'Any day. 12 December is the feast and is overwhelming. Early morning on an ordinary weekday is the quietest.',
  stay: 'Two hours.',
  move: 'Metro La Villa-Basílica on line 6, then a short walk.',
  eat: 'Street food all around the plaza, which is aimed at pilgrims and is cheap and decent.'
},

'CDX-polanco': {
  intro: [
    'Polanco was laid out in the 1930s and 1940s in a style the city calls colonial californiano, and then filled from the 1950s with embassies, department stores and the people who could afford both. It is the wealthiest quarter of the city and makes no secret of it.',
    'What brings most visitors is the eating. Pujol and Quintonil both appear regularly on world restaurant lists and both need booking well in advance; around them are perhaps thirty more restaurants that would be the best in a smaller city. The Masaryk avenue is the luxury retail strip.',
    'It also sits on the edge of Chapultepec, which means the anthropology museum, the modern art museum and the castle are all a walk away, and the two private museums at Plaza Carso are at the other end. For a visitor it is less a destination than an extremely convenient base.'
  ],
  see: [
    { n: 'Pujol',
      d: 'Enrique Olvera’s restaurant, where the mole madre has been fed and reheated daily for several thousand days. Book months ahead.' },
    { n: 'Quintonil',
      d: 'Jorge Vallejo’s, quieter and in some ways better, with a tasting menu built on Mexican produce rather than technique for its own sake.' },
    { n: 'Avenida Masaryk',
      d: 'The luxury strip, which is worth a walk for the people-watching whether or not you are buying anything.' },
    { n: 'Parque Lincoln',
      d: 'With a clock tower, an aviary and a model boat pond, which is where Polanco takes its children and its dogs.' },
    { n: 'Museo Soumaya and Jumex',
      d: 'At the north end at Plaza Carso, and worth an afternoon between them.' },
    { n: 'The taquerías',
      d: 'El Turix does cochinita pibil in a doorway for a few pesos, four streets from a tasting menu that costs two hundred times as much. Both are right.' }
  ],
  when: 'Year round. Restaurants book out weeks ahead for dinner; lunch is easier.',
  stay: 'A base rather than a visit.',
  move: 'Metro Polanco or Auditorio on line 7.',
  eat: 'This is the point of Polanco. At the other end of the scale, El Turix and the tortas at Klein’s.'
},

'CDX-torre-latino': {
  intro: [
    'The Torre Latinoamericana opened in 1956, was the tallest building in Latin America for a time, and was the first major skyscraper built on highly active seismic ground. The engineering was the point: a deep pile foundation driven to firm strata through thirty-three metres of lake clay, with a steel frame designed to flex.',
    'It was vindicated in 1957 and then conclusively in 1985, when an earthquake that destroyed hundreds of buildings across the city left the tower undamaged and operating. It won an engineering award for having survived. Newer and heavier buildings a few streets away came down.',
    'The observation deck on the forty-fourth floor, with a bar on the forty-first, puts the whole valley in front of you. On a clear winter morning both volcanoes are visible and the scale of the city is impossible to take in from the ground.'
  ],
  see: [
    { n: 'The deck',
      d: 'Floor forty-four, open air behind glass, with the Zócalo, Bellas Artes and Chapultepec laid out and the ring of mountains beyond.' },
    { n: 'The volcanoes',
      d: 'Popocatépetl and Iztaccíhuatl to the southeast, visible in the morning in winter and almost never in the afternoon.' },
    { n: 'The Mirador bar',
      d: 'Floor forty-one, which gets you most of the view with a drink in your hand and a slightly lower ticket.' },
    { n: 'The earthquake exhibit',
      d: 'On the thirty-eighth floor, on the building’s own engineering and why it stood when others did not.' },
    { n: 'Bellas Artes from above',
      d: 'Directly below, which is the only angle from which the scale of the sinking is obvious.' },
    { n: 'Sunset',
      d: 'The lights come on across a basin two hundred kilometres across. Arrive forty minutes before.' }
  ],
  when: 'Daily. Mornings for clarity and the volcanoes, evenings for the lights. Winter mornings are the clearest.',
  stay: 'An hour.',
  move: 'Metro Bellas Artes, and it is on the corner opposite.',
  eat: 'Café de Tacuba, a five-minute walk, which has been serving since 1912 under a tiled vault.'
},

'CDX-san-angel': {
  intro: [
    'San Ángel was a village of Carmelite monks and summer houses that the city reached only in the twentieth century. It kept its cobbles, its garden walls and a quiet that most of the capital does not have, and it is now one of the most expensive addresses in Mexico.',
    'The Saturday art market in the Plaza San Jacinto has run since 1934 and is the day to come. Painters sell from the square and the surrounding streets fill with craft stalls, and a good many of the houses open their courtyards as galleries for the day.',
    'The reason to come on another day is the studio house Juan O’Gorman built for Diego Rivera and Frida Kahlo in 1931: two functionalist blocks, one red and one blue, joined by a bridge at roof level, surrounded by a fence of organ cactus. It is among the first functionalist buildings anywhere in the Americas.'
  ],
  see: [
    { n: 'Casa Estudio Diego Rivera y Frida Kahlo',
      d: 'Two separate houses linked by a rooftop bridge, which tells you a good deal about the marriage. Rivera’s studio is kept as it was.' },
    { n: 'The Saturday bazaar',
      d: 'Painters in the Plaza San Jacinto, crafts in the surrounding streets, from about ten until six.' },
    { n: 'Museo Casa del Risco',
      d: 'A colonial house with an extraordinary fountain made of broken porcelain, Chinese plates and shells, filling an entire courtyard wall.' },
    { n: 'Ex-Convento del Carmen',
      d: 'A seventeenth-century Carmelite convent with tiled domes and, in the crypt, twelve naturally mummified bodies found in 1916.' },
    { n: 'The streets',
      d: 'Callejón del Santísimo and the lanes around it, cobbled, walled and almost silent on a weekday.' },
    { n: 'San Ángel Inn',
      d: 'A seventeenth-century hacienda, now a restaurant, which is the traditional place for a long Sunday lunch.' }
  ],
  when: 'Saturday for the market. Tuesday to Friday for the museums and the quiet.',
  stay: 'Half a day.',
  move: 'Metrobús on Insurgentes to La Bombilla, then a ten-minute walk. Coyoacán is twenty minutes away on foot.',
  eat: 'San Ángel Inn for the occasion, or the taquerías on Revolución for the opposite.'
},

'CDX-tlatelolco': {
  intro: [
    'The Plaza de las Tres Culturas is named for the three layers standing on it at once: the excavated ceremonial precinct of Tlatelolco, which was Tenochtitlán’s sister city and held the largest market in the Americas; the church of Santiago, built in 1609 from the stones of that precinct; and the 1960s housing blocks around them.',
    'Tlatelolco fell to the Spanish on 13 August 1521, the last part of the city to hold out, and a plaque in the square records it in careful language: it was neither a triumph nor a defeat but the painful birth of the mestizo people who are the Mexico of today.',
    'On 2 October 1968, ten days before the Olympics opened, the army fired on a student demonstration in this square. The number killed has never been established and official accounts put it far lower than the witnesses did. There is a memorial with the names that are known, which is not a long list, and a museum on the upper floor of a building on the square.'
  ],
  see: [
    { n: 'The archaeological zone',
      d: 'Platforms, a tzompantli and a calendar temple, walked on a raised path, with the market site beyond the fence.' },
    { n: 'Templo de Santiago',
      d: 'Built in 1609 from the temple’s stones, with a baptismal font where Juan Diego is said to have been baptised.' },
    { n: 'The 1968 memorial',
      d: 'A stele with the names of those confirmed killed, and a line from Rosario Castellanos.' },
    { n: 'Memorial del 68',
      d: 'A museum on the student movement and the massacre, with film, testimony and the state’s own documents.' },
    { n: 'The plaque',
      d: 'On the wall of the archaeological zone, recording the fall of the city in 1521 in words that took four centuries to arrive at.' },
    { n: 'The housing',
      d: 'Mario Pani’s Nonoalco-Tlatelolco estate, one of which collapsed in 1985 killing hundreds, with the gap still visible.' }
  ],
  when: 'The site and the museum open Tuesday to Sunday. 2 October brings a large annual march.',
  stay: 'Two hours.',
  move: 'Metro Tlatelolco on line 3, then a ten-minute walk.',
  eat: 'Little in the immediate area. The centre is fifteen minutes south.'
},

'MOR-teotihuacan': {
  intro: [
    'Teotihuacán covered about twenty square kilometres and held somewhere between a hundred and a hundred and twenty-five thousand people at its height around 450 AD, which made it one of the largest cities in the world. It was laid out on a grid aligned fifteen and a half degrees east of north, for reasons nobody has settled.',
    'It was burned and abandoned around 550 AD and was already a ruin, overgrown and silent, when the Mexica found it seven centuries later. They gave it the name it carries, which means the place where the gods were created, and the Nahuatl names for the two pyramids are theirs rather than the builders’.',
    'Nobody knows what language the builders spoke, what they called themselves, or who ruled. There are no royal portraits and no dynastic inscriptions, which is remarkable for a Mesoamerican city of this size, and has led to the suggestion that it was governed collectively.'
  ],
  see: [
    { n: 'Pyramid of the Sun',
      d: 'Sixty-five metres high and two hundred and twenty-five on a side, built over a cave the city seems to have been sited on. Climbing is currently restricted.' },
    { n: 'The Avenue of the Dead',
      d: 'Four kilometres of processional way with the pyramids on it. Walk it from the south gate rather than arriving at the middle.' },
    { n: 'Pyramid of the Moon',
      d: 'Smaller, at the head of the avenue, and the better view because it looks straight down it.' },
    { n: 'Temple of the Feathered Serpent',
      d: 'In the Ciudadela, with three hundred and sixty-five carved serpent and storm god heads and a mass grave of sacrificed warriors beneath it.' },
    { n: 'Palacio de Quetzalpapálotl',
      d: 'A residential compound with carved pillars and roofed patios, giving a sense of how people actually lived here.' },
    { n: 'Tepantitla',
      d: 'Outside the main circuit, with the best surviving murals, including the paradise of the storm god in red and green.' }
  ],
  when: 'Open daily. Arrive at opening at nine: there is no shade anywhere on the site and by midday the stone is punishing.',
  stay: 'Four hours.',
  move: 'Buses from Terminal Norte every twenty minutes, about an hour. Driving takes the same and lets you leave early.',
  eat: 'La Gruta, in a cave beside the site, which has been serving since 1906 and is more atmospheric than excellent.'
},

'MOR-taxco': {
  intro: [
    'Taxco sits on a hillside so steep that the streets are frequently stairs and the main form of transport is a fleet of white Volkswagen Beetles that are the only cars small enough to get round the corners. The houses are white with red tiled roofs and the whole town is a protected monument.',
    'Silver was mined here from the 1520s, but the town as it looks now was built on one strike: in the 1730s José de la Borda hit an extraordinarily rich vein and spent a fortune of it on Santa Prisca, a church of pink stone with two Churrigueresque towers that is out of all proportion to the town around it.',
    'The modern silver trade dates from 1931, when an American architect called William Spratling set up a workshop and trained local apprentices in design. Within a decade Taxco silver was an export industry, and there are now several hundred shops and workshops in the town.'
  ],
  see: [
    { n: 'Santa Prisca',
      d: 'Finished in 1758, with a gilded interior of twelve retables and a Cabrera painting, paid for by one silver strike.' },
    { n: 'The silver shops',
      d: 'Hundreds of them. Look for the .925 stamp and the maker’s mark; the workshops off the main streets sell better and cheaper than the plaza.' },
    { n: 'Museo Spratling',
      d: 'Behind the church, on the man who restarted the trade, with his designs and his pre-Hispanic collection.' },
    { n: 'The teleférico',
      d: 'A cable car from the edge of town to the Monte Taxco hotel, which gives the only full view of the town from above.' },
    { n: 'Casa Humboldt',
      d: 'A Moorish-fronted eighteenth-century house where Humboldt stayed one night in 1803, now a museum of colonial religious art.' },
    { n: 'The Beetles',
      d: 'White, everywhere, taking corners that look impossible. They are the taxis and the buses both.' }
  ],
  when: 'Year round. Holy Week here is among the most intense in Mexico, with night processions of hooded penitents, and the town is full.',
  stay: 'A night, which is what makes it rather than a day trip.',
  move: 'Buses from Mexico City take about three hours. Driving is the same and the road from Cuernavaca is good.',
  eat: 'Pozole on a Thursday, which is a Taxco institution, in the places off the Plaza Borda.'
},

'MOR-tepoztlan': {
  intro: [
    'Tepoztlán sits in a valley ringed by a wall of eroded volcanic cliffs that rise several hundred metres almost vertically. The town is at about seventeen hundred metres, the air is warm, and the setting is dramatic enough that it has attracted a particular kind of visitor for a century.',
    'On top of one of those cliffs, four hundred metres above the town, is the Tepozteco pyramid, a small temple to Tepoztécatl, a god of pulque and fertility. The path up is steep, rocky and about an hour each way, and the view at the top over the whole valley is the reward.',
    'The town below has a Dominican monastery of 1559 with an extraordinary seed mural over its doorway, renewed each September by the community from thousands of seeds and beans, and a weekend market that fills the square with food, crafts and a certain amount of crystal healing.'
  ],
  see: [
    { n: 'El Tepozteco',
      d: 'An hour of steep rock steps to a small pyramid on the cliff top. Start by eight; it gets hot and crowded by eleven.' },
    { n: 'Ex-Convento de la Natividad',
      d: 'A fortress-like Dominican monastery with a seed mural over the entrance remade every September, and frescoes inside.' },
    { n: 'The weekend market',
      d: 'Saturday and Sunday in and around the square, with itacates, tlacoyos and a great deal of ice cream in improbable flavours.' },
    { n: 'The cliffs',
      d: 'Visible from everywhere, changing colour through the day, and worth simply sitting and looking at from a roof terrace.' },
    { n: 'The ice cream',
      d: 'Tepoznieves has about a hundred flavours including rose petal, tequila and several that are mostly chilli.' },
    { n: 'The temazcal',
      d: 'Pre-Hispanic sweat lodges, run by several places in town, which is the serious end of what Tepoztlán is known for.' }
  ],
  when: 'Weekends for the market and the atmosphere, weekdays for the walk without the queue. The September festival for Tepoztécatl is the big one.',
  stay: 'A night.',
  move: 'An hour and a half from Mexico City by car or bus, which makes it the easiest escape from the capital.',
  eat: 'Itacates, a boat-shaped masa cake split and filled, from the stalls by the church.'
},

'MOR-cuernavaca': {
  intro: [
    'Cuernavaca is at about fifteen hundred metres, six hundred lower than the capital and an hour away, which gives it a mild climate all year and the nickname the city of eternal spring. Cortés built a palace here in the 1520s and the capital has kept weekend houses here ever since.',
    'The palace is now a museum, and on its upper gallery is a Diego Rivera mural of 1930, paid for by the American ambassador Dwight Morrow, showing the conquest and the Morelos revolution from the indigenous side. It ends with Zapata and a white horse, and it is one of Rivera’s best.',
    'The city has grown and the traffic is heavy, but the gardens survive behind walls: the Borda garden laid out in the 1780s, where Maximilian and Carlota spent weekends, and a handful of others attached to houses that are now hotels.'
  ],
  see: [
    { n: 'Palacio de Cortés',
      d: 'Built from 1526 on a Tlahuica platform, with the Rivera mural on the upper gallery and the pre-Hispanic structure visible under glass.' },
    { n: 'The Rivera mural',
      d: 'The conquest and the revolution read from right to left, ending with Zapata, painted in 1930 for fifteen thousand dollars.' },
    { n: 'Jardín Borda',
      d: 'An eighteenth-century garden of terraces and water built by the same Borda who paid for the church at Taxco, with Maximilian’s rooms.' },
    { n: 'Catedral de Cuernavaca',
      d: 'A fortress-church of 1529 where sixteenth-century frescoes of the martyrdom of Mexican missionaries in Japan were found under plaster in 1957.' },
    { n: 'Museo Robert Brady',
      d: 'An American collector’s house, left exactly as he arranged it, with thirteen hundred objects from five continents and two Kahlos.' },
    { n: 'Xochicalco',
      d: 'Forty minutes south and the best archaeological site in the state, which pairs with this for a day.' }
  ],
  when: 'Year round; the climate is the point. Weekdays are far calmer than weekends, when the capital arrives.',
  stay: 'A day, or a night if you are going on to Taxco.',
  move: 'An hour and a half from Mexico City on the toll road, or ninety minutes by bus from Taxqueña.',
  eat: 'Cecina from Yecapixtla, a thin salted beef, which is the regional thing and is served everywhere.'
},

'MOR-xochicalco': {
  intro: [
    'Xochicalco was built on a levelled and terraced hilltop between about 650 and 900 AD, in the gap left when Teotihuacán collapsed. It was fortified, with ditches and walls, which tells you what those centuries were like, and it traded with the Maya, the Zapotec and the Gulf coast.',
    'The Temple of the Feathered Serpent is the reason to come. Its base is carved on all four sides with an undulating plumed serpent, and seated figures in a style that is recognisably Maya are worked into the coils. The usual reading is that it records a gathering of astronomers to correct the calendar.',
    'Underneath the site is a cave the builders extended into an observatory. A shaft about eight metres long was cut through the roof, and for a period either side of the summer solstice the sun shines straight down it onto the floor. It is open at restricted times and is worth planning around.'
  ],
  see: [
    { n: 'Temple of the Feathered Serpent',
      d: 'The carved base, with the serpent coiling round all four sides and Maya-style figures seated in the loops.' },
    { n: 'The observatory cave',
      d: 'A shaft cut through the roof that puts a column of sunlight on the floor around the solstice. Access is timed and limited.' },
    { n: 'The ball courts',
      d: 'Three of them, including one in the I-shape that spread from here north and south.' },
    { n: 'The acropolis',
      d: 'The elite residential compound at the top, with the whole valley and the lake at Tequesquitengo below.' },
    { n: 'The museum',
      d: 'Built into the hillside, powered partly by its own solar array, and one of the better site museums in Mexico.' },
    { n: 'The defences',
      d: 'Dry moats, walls and a single controlled approach, which say a good deal about the century it was built in.' }
  ],
  when: 'Daily. Morning for the light on the carving and to avoid the heat on the open hilltop.',
  stay: 'Three hours including the museum.',
  move: 'A car from Cuernavaca in forty minutes. Buses go to the junction and leave a walk.',
  eat: 'A small café at the museum. Cuernavaca for anything more.'
},

'MOR-popocatepetl': {
  intro: [
    'Popocatépetl is five thousand four hundred and twenty-six metres and has been erupting more or less continuously since 1994, which is why the summit has been closed for thirty years and the exclusion zone around the crater is twelve kilometres. The name is Nahuatl for smoking mountain and it is accurate on most days.',
    'Iztaccíhuatl beside it is five thousand two hundred and thirty, dormant, and climbable. The name means white woman, and the profile from the valley does read as a figure lying down: the head, the breast, the knees and the feet are the names the climbing routes use.',
    'The story the two mountains carry is that Iztaccíhuatl was a princess who died believing her warrior lost, and Popocatépetl laid her body on the mountain and has stood beside it with a torch ever since. The pair of them are visible from Mexico City on a clear winter morning and from almost nowhere in the afternoon.'
  ],
  see: [
    { n: 'Iztaccíhuatl',
      d: 'Climbed in two days from La Joya at four thousand metres, with a night at the Grupo de los Cien hut. No technical difficulty, serious altitude.' },
    { n: 'Paso de Cortés',
      d: 'The pass between the two at three thousand six hundred metres, reachable by car, with a visitor centre and the best roadside view of both.' },
    { n: 'The monasteries',
      d: 'Fourteen sixteenth-century monasteries on the slopes are on the World Heritage list together, including Tepoztlán, Tochimilco and Atlatlahucan.' },
    { n: 'The plume',
      d: 'Popocatépetl vents most days. From the pass you watch the steam and ash rise and drift, which is both ordinary and not.' },
    { n: 'The exclusion zone',
      d: 'Twelve kilometres from the crater and enforced. The summit has been closed since 1994 and anybody offering to take you up it is lying.' },
    { n: 'Amecameca',
      d: 'The town at the foot, with a market, a hill shrine and the permits office for the Iztaccíhuatl climb.' }
  ],
  when: 'November to March for clear mornings and the climbing season on Iztaccíhuatl. Check the volcanic alert level before travelling.',
  stay: 'A day for the pass, two for the climb.',
  move: 'Buses to Amecameca from Mexico City, then a taxi to the pass. The road is paved to Paso de Cortés.',
  eat: 'Amecameca market for barbacoa on a Sunday morning, which is what people come down for.'
},

'MOR-valle-de-bravo': {
  intro: [
    'Valle de Bravo sits at nineteen hundred metres on an artificial lake created in 1947 by a hydroelectric dam, which flooded the valley floor and left the town on the shore. It is two hours from Mexico City and is where a certain part of the capital keeps a weekend house.',
    'The town itself is white with red roofs and wooden balconies and has been kept carefully. Sailing and water skiing happen on the lake; paragliding happens off the ridge above it, which has one of the most reliable thermal sites in the country and hosts international competitions.',
    'It is also the usual base for the monarch butterfly sanctuaries, which are between an hour and two hours away depending which one, and that combination makes the second half of winter the busiest time here.'
  ],
  see: [
    { n: 'The lake',
      d: 'Sailing, kayaks and a boat round it from the pier. The water level drops noticeably in the dry season.' },
    { n: 'Paragliding',
      d: 'From the ridge at La Torre, tandem flights daily, with a reliable thermal that holds through most of the afternoon.' },
    { n: 'Velo de Novia',
      d: 'A thirty-five metre waterfall ten minutes out of town, with a path to the base and a zip line over it.' },
    { n: 'The town',
      d: 'Cobbled, steep, with a Sunday market and a great many shops selling pottery and textiles to weekenders.' },
    { n: 'Monarch sanctuaries',
      d: 'Piedra Herrada is about forty minutes away and is the closest, though Michoacán’s are larger.' },
    { n: 'Avándaro',
      d: 'The residential and golf district round the far shore, where the 1971 rock festival that Mexico calls its Woodstock was held.' }
  ],
  when: 'November to March for the butterflies and the clearest flying. Weekends are full; midweek is a different town.',
  stay: 'Two nights.',
  move: 'Two to three hours from Mexico City by car depending on traffic. Buses run from Observatorio.',
  eat: 'Trout from the local farms, and the Sunday market for barbacoa and pan de pulque.'
},

'MOR-tepotzotlan': {
  intro: [
    'The Jesuits founded a college here in 1580 to teach indigenous languages to missionaries and to educate the sons of indigenous nobility. They stayed until the order was expelled from Spanish territory in 1767, and in that time they built one of the most extravagant churches in the Americas.',
    'The front of San Francisco Javier, finished in 1762, is Churrigueresque at its most dense: estípite pilasters, saints, angels and foliage worked into every available surface of a pink stone facade so that almost no flat ground is left. The interior has five gilded retables of the same intensity.',
    'The complex is now the Museo Nacional del Virreinato, which holds the national collection of art from the three centuries of the viceroyalty. It is the best single place to understand what colonial Mexico actually produced, and it is forty minutes from the capital.'
  ],
  see: [
    { n: 'The facade',
      d: 'Pink tezontle and white stone worked to the point of vertigo. Stand across the square and give it ten minutes.' },
    { n: 'The Camarín de la Virgen',
      d: 'A small octagonal room behind the altar, entirely gilded and mirrored, which is the most concentrated baroque interior in Mexico.' },
    { n: 'The retables',
      d: 'Five of them in the nave, gold from floor to vault, carved by hand over about fifteen years.' },
    { n: 'Museo Nacional del Virreinato',
      d: 'The colonial collection: painting, silver, ivories, furniture and vestments, arranged through the monastery rooms.' },
    { n: 'The orchard and cloisters',
      d: 'Quiet, large, and a good antidote after the church.' },
    { n: 'The pastorelas',
      d: 'Christmas nativity plays performed in the monastery courtyard each December, a tradition dating from the Jesuit period.' }
  ],
  when: 'Tuesday to Sunday. December for the pastorelas, which need booking.',
  stay: 'Three hours.',
  move: 'Forty minutes north of Mexico City by car, or a bus from Terminal Norte.',
  eat: 'Restaurants on the square beside the church, which are aimed at weekenders and are fine.'
},

'MOR-malinalco': {
  intro: [
    'The temple at Malinalco is cut directly into the rock of the hillside rather than built on it, which makes it one of very few monolithic structures in the Americas and the only Aztec one. It was begun around 1501 and was still unfinished when the Spanish arrived.',
    'The main chamber is circular, entered through a doorway carved as the open jaws of an earth serpent, with a bench inside bearing carved eagles and a jaguar skin. It was almost certainly where warriors of the eagle and jaguar orders were initiated, and the acoustics inside are startling.',
    'Getting to it means four hundred and twenty-six steps up from the town. The site is small and the climb is the work, but the chamber at the top is unlike anything else in Mexico and there are rarely more than a handful of people in it.'
  ],
  see: [
    { n: 'The round temple',
      d: 'Cut from the living rock, entered through serpent jaws, with eagle and jaguar figures carved on the bench inside.' },
    { n: 'The climb',
      d: 'Four hundred and twenty-six steps, shaded in parts, about twenty-five minutes at a steady pace.' },
    { n: 'The acoustics',
      d: 'Speak quietly in the chamber. The circular rock amplifies and returns the voice in a way that was clearly intended.' },
    { n: 'The Augustinian convent',
      d: 'In the town, with sixteenth-century murals of a garden in black and white that mix European and indigenous plants.' },
    { n: 'The town',
      d: 'Warm, low and quiet, with a market on Wednesday and a reputation for the local pulque.' },
    { n: 'Chalma',
      d: 'Twelve kilometres away, one of the largest pilgrimage sites in Mexico, where a Christian shrine replaced a pre-Hispanic cave cult.' }
  ],
  when: 'Tuesday to Sunday. Morning for the climb before the heat.',
  stay: 'Half a day.',
  move: 'Two hours from Mexico City by car via Tenancingo. Buses are slow.',
  eat: 'Trout and pulque in the town, and the Wednesday market for the rest.'
},

'MOR-las-estacas': {
  intro: [
    'The river at Las Estacas comes out of the ground at a constant twenty-two degrees and runs clear enough that from the bank you can see the sand at four metres and count the fish over it. The flow is about seven thousand litres a second, which is a great deal of water appearing from nowhere.',
    'It was a sugar hacienda and was turned into a park in the 1940s. The estate is now about eighty hectares of ahuehuete trees and lawn with the river running through the middle of it, and the whole business is simply getting in at the top and floating down.',
    'Tarzan films were shot here in the 1940s, which the park has never stopped mentioning. There is also a certified diving school, because the water is clear enough and deep enough in places to train in, and a spring-fed swimming pool for those who want something less mobile.'
  ],
  see: [
    { n: 'Floating the river',
      d: 'Get in at the spring end with a life jacket and let it carry you down. Walk back up and do it again, which is what everybody does.' },
    { n: 'The source',
      d: 'Where the water comes out of the rock, visible from the bank, in a volume that is hard to credit.' },
    { n: 'The ahuehuetes',
      d: 'Montezuma cypresses along the banks, several of them hundreds of years old, with roots in the water.' },
    { n: 'Diving',
      d: 'A school on site. The clarity and the constant temperature make it a standard place for Mexican divers to qualify.' },
    { n: 'The hacienda',
      d: 'The old sugar buildings, now the hotel and restaurant, kept rather than modernised.' },
    { n: 'The weekday version',
      d: 'On a Tuesday there may be a dozen people in eighty hectares. On a Sunday in April there are several thousand.' }
  ],
  when: 'Year round, since the temperature does not change. Weekdays and outside Semana Santa for any kind of quiet.',
  stay: 'A day, or a night at the hotel.',
  move: 'An hour and a half from Mexico City by car via Cuautla.',
  eat: 'The restaurant on site, or bring a picnic, which is permitted and common.'
},

'MOR-grutas-cacahuamilpa': {
  intro: [
    'Cacahuamilpa is one of the largest cave systems open to visitors anywhere. The guided route runs about two kilometres through a sequence of chambers, several of them over seventy metres high and some over eighty metres wide, which is a scale that photographs do not convey.',
    'Two rivers run underneath the cave and come out of the hillside below it, and the whole system was cut by them over several million years. The formations have been given names since the nineteenth century, a few of which are a stretch, and the lighting scheme picks them out as you go.',
    'It has been a show cave since 1866 and is lived in by history: there are signatures scratched into the walls by nineteenth-century visitors, including Maximilian’s, and a plaque records a honeymoon spent in one of the chambers.'
  ],
  see: [
    { n: 'The guided walk',
      d: 'Two kilometres in and back out, about two hours, on a lit path. There is no other way in.' },
    { n: 'The Cathedral',
      d: 'The largest chamber, high enough that the lighting does not reach the roof properly, which is the right impression.' },
    { n: 'The signatures',
      d: 'Nineteenth-century names carved into the stone, which would be vandalism now and are history instead.' },
    { n: 'Dos Bocas',
      d: 'Where the two underground rivers emerge from the hillside below the cave, reached on a separate short walk.' },
    { n: 'The formations',
      d: 'Columns, curtains and flows up to thirty metres, still growing, with the drip audible when the group goes quiet.' },
    { n: 'The gorge',
      d: 'The Amacuzac canyon below, which has rafting in the wet season and a bridge with a long view.' }
  ],
  when: 'Daily, with tours leaving on the hour. The temperature inside is constant and comfortable.',
  stay: 'Three hours.',
  move: 'Thirty minutes from Taxco, two and a half hours from Mexico City. Buses from Taxco are frequent.',
  eat: 'Stalls at the entrance. Taxco is half an hour away and better.'
},

'MOR-nevado-de-toluca': {
  intro: [
    'Nevado de Toluca is four thousand six hundred and eighty metres, which makes it the fourth highest peak in Mexico, and it is a dormant stratovolcano with a crater about one and a half kilometres across. The last eruption was around eleven thousand years ago.',
    'Two lakes sit in the crater at about four thousand two hundred metres, called the Sun and the Moon. The Mexica made offerings in them and divers have brought up copal, obsidian and sceptres of wood that were thrown in as deposits. The scale and the emptiness at that height are the reason to come.',
    'A road runs to within about an hour’s walk of the rim, which makes this the most accessible high-altitude landscape in Mexico and also the most underestimated. People drive up in a t-shirt in January and discover that four thousand two hundred metres in winter is a different country.'
  ],
  see: [
    { n: 'The crater lakes',
      d: 'Lago del Sol and Lago de la Luna, reached on a walk from the car park, at four thousand two hundred metres.' },
    { n: 'Pico del Fraile',
      d: 'The highest point at four thousand six hundred and eighty, a scramble from the crater floor, two hours up and back.' },
    { n: 'The drive',
      d: 'A gravel road from Raíces that climbs to four thousand metres, which is as high as a road goes in Mexico.' },
    { n: 'Snow',
      d: 'Most winters there is some, sometimes a great deal, and the road closes when there is.' },
    { n: 'The night sky',
      d: 'At this height, with no settlement for twenty kilometres, as good as anywhere accessible in central Mexico.' },
    { n: 'The altitude',
      d: 'Four thousand two hundred metres without any acclimatisation. Go slowly, turn round if your head hurts, and take warm clothes whatever the valley is doing.' }
  ],
  when: 'November to April for snow and clear air. The park restricts vehicle access at times; check before driving up.',
  stay: 'A day from Toluca or Mexico City.',
  move: 'A car via Toluca and Raíces, about two and a half hours from Mexico City. Four-wheel drive helps in winter.',
  eat: 'Nothing on the mountain. Raíces at the bottom does trout and quesadillas.'
},

'PUE-puebla': {
  intro: [
    'Puebla was founded in 1531 on empty ground, deliberately, so that it would be a Spanish city owing nothing to an existing indigenous one. That is why it is laid out on a perfect grid, which almost no other colonial city in Mexico is, and why its history runs in a straight line from the conquest.',
    'What it produced was talavera, a tin-glazed earthenware the Spanish brought from Talavera de la Reina and the Poblanos made their own, and the city is faced with it: house fronts, church domes, fountains and kitchen walls, in blue, yellow and white. The craft is protected by designation and there are still working workshops.',
    'It is also where mole poblano comes from, which is the dish the rest of the country measures its cooking against: chillies, chocolate, nuts, spices and a great deal of time, served over turkey. Chiles en nogada, the walnut-sauce dish in the colours of the flag, is also from here and is eaten in August and September.'
  ],
  see: [
    { n: 'The cathedral',
      d: 'Finished in 1690, with the tallest towers in Mexico, an altar by Manuel Tolsá and a sacristy that is worth asking about.' },
    { n: 'Capilla del Rosario',
      d: 'In Santo Domingo, finished 1690, gilded floor to vault with no flat surface anywhere, and called the eighth wonder of the world when it opened.' },
    { n: 'Biblioteca Palafoxiana',
      d: 'The first public library in the Americas, from 1646, with forty-five thousand volumes in their original cedar and onyx cases.' },
    { n: 'The talavera',
      d: 'Facades on the Casa de los Muñecos and all over the Barrio del Artista, plus workshops you can walk into on Calle 6 Norte.' },
    { n: 'Los Sapos',
      d: 'An antiques quarter with a Sunday flea market, which is where the city sells its attic.' },
    { n: 'Museo Amparo',
      d: 'Pre-Hispanic and colonial collections in two linked colonial houses, remodelled with a roof terrace looking at the cathedral.' }
  ],
  when: 'Year round. Chiles en nogada are in season from late July to September and are worth timing a visit around.',
  stay: 'Two nights.',
  move: 'Two hours from Mexico City by bus, which run every fifteen minutes from TAPO.',
  eat: 'Mole poblano, chiles en nogada in season, cemitas from the Mercado del Carmen, and camotes, a candied sweet potato sweet.'
},

'PUE-cholula': {
  intro: [
    'The Great Pyramid of Cholula has a base of about four hundred and fifty metres on each side and a volume of around four and a half million cubic metres, which makes it the largest monument by volume ever built anywhere. It is also, from the outside, a grassy hill with a church on top.',
    'That is because it was built in at least four stages between about 300 BC and 900 AD and then abandoned and overgrown long before the Spanish came. Cortés is said to have ordered a church built on the highest point of the town, and nobody told him what the hill was.',
    'Eight kilometres of tunnels have been dug into it by archaeologists since 1931, of which a few hundred metres are open. Cholula has also been continuously inhabited for longer than almost anywhere in the Americas, and has a startling number of churches for a town this size.'
  ],
  see: [
    { n: 'The tunnels',
      d: 'A few hundred metres of excavation tunnel through the earlier pyramids, low, lit and claustrophobic in the best way.' },
    { n: 'Iglesia de los Remedios',
      d: 'The yellow church on the summit, reached up a path, with Popocatépetl directly behind it on a clear morning.' },
    { n: 'The exposed side',
      d: 'The excavated courtyards on the south face, with the Patio of the Altars and a reconstructed mural of drinkers.' },
    { n: 'The volcano',
      d: 'From the summit, Popocatépetl venting across the valley, which is the view the whole site was oriented on.' },
    { n: 'San Francisco Acatepec',
      d: 'A village church outside town faced entirely in talavera tile, which is the single most photographed facade in Puebla state.' },
    { n: 'Santa María Tonantzintla',
      d: 'Next door, with an interior carved and painted by indigenous craftsmen into a riot of fruit, feathers and brown-faced angels.' }
  ],
  when: 'Daily. Morning for the volcano view before cloud builds. The town is a university town and the bars run late.',
  stay: 'A day from Puebla, or a night for the nightlife.',
  move: 'Twenty minutes from Puebla by colectivo or taxi.',
  eat: 'The market on the square for cemitas and esquites. Cholula has a disproportionate number of good cheap restaurants.'
},

'PUE-cuetzalan': {
  intro: [
    'Cuetzalan is in the northern sierra of Puebla at about nine hundred metres, on a slope so steep that the main street drops sharply from the square and the cobbles are slippery whenever it rains, which is often. It is in cloud for a good part of the year.',
    'It is a Nahua town rather than a mestizo one with a Nahua market, and the Sunday market is the real thing: women come in from the surrounding villages in embroidered quexquémetl and white huipiles, and trade coffee, vanilla, pepper, honey and the local liqueurs made from fruit.',
    'The country around it is limestone, which means caves and waterfalls. Several community-run cooperatives take visitors to them, which is the arrangement that has kept the money in the villages, and the operations are serious about guides and equipment.'
  ],
  see: [
    { n: 'The Sunday market',
      d: 'From early morning in and around the square, with Nahua traders from the hill villages and very little aimed at outsiders.' },
    { n: 'Los Voladores',
      d: 'The pole dance, performed on Sundays and feast days, where four men descend on ropes from a thirty-metre pole.' },
    { n: 'Las Brisas and Cascada de Cuichat',
      d: 'Waterfalls reached on walks from town, with pools you can swim in and a community guide.' },
    { n: 'Yohualichan',
      d: 'A Totonac site eight kilometres away with niched pyramids in the El Tajín style, almost never visited.' },
    { n: 'The caves',
      d: 'Several systems, including Atepolihui, with cooperatives running caving trips that involve water and rope.' },
    { n: 'The liqueurs',
      d: 'Yolixpa, a herb liqueur made here, and fruit wines sold from houses along the main street.' }
  ],
  when: 'Sunday for the market. October for the coffee festival. It rains most of the year; bring a waterproof whatever the forecast says.',
  stay: 'Two nights.',
  move: 'Four hours from Puebla on a winding road. Buses run from Puebla and Mexico City.',
  eat: 'Tlayoyos, a masa pocket filled with alberjón, from the market, and the local coffee, which is grown within sight of the town.'
},

'PUE-cacaxtla': {
  intro: [
    'In 1975 looters digging on a hill near Tlaxcala broke into a building and found painted walls. What they had hit were the best preserved pre-Hispanic murals in Mexico: battle scenes in blue, red and ochre, almost a thousand years old, in colours that look as though they were laid down last year.',
    'The murals belong to the Olmeca-Xicalanca, a group who moved in after Teotihuacán collapsed, and they are painted in a style that is recognisably Maya in a place several hundred kilometres from any Maya city. Nobody has fully explained that. The figures wear jaguar and bird costumes and the battle is losing badly on one side.',
    'The whole acropolis now sits under an enormous steel and fabric roof, which is unlovely from outside and is the reason the paint survives. Cacaxtla is twenty minutes from Puebla and gets a small fraction of the visitors that a site with these murals would get anywhere else.'
  ],
  see: [
    { n: 'The Battle Mural',
      d: 'Twenty-two metres of it, jaguar warriors defeating bird warriors, with a detail of gore that is not softened.' },
    { n: 'The Red Temple',
      d: 'A merchant figure with a backpack of quetzal feathers, a maize plant with human heads for cobs, and a blue frog.' },
    { n: 'Templo de Venus',
      d: 'Two figures with scorpion tails, male and female, painted in blue on a smaller structure to one side.' },
    { n: 'The roof',
      d: 'Two hundred metres of it, which makes the site visitable in rain and is why the pigment is still there.' },
    { n: 'Xochitécatl',
      d: 'On the next hill, included in the ticket, with four structures including a circular pyramid and a carved stone basin.' },
    { n: 'The emptiness',
      d: 'Twenty minutes from a city of three million, with murals of this quality, and frequently fewer than twenty people on site.' }
  ],
  when: 'Tuesday to Sunday. The roof means rain is not a problem. Morning light through the sides is best for the paint.',
  stay: 'Three hours for both hills.',
  move: 'A car from Puebla in forty minutes, or a colectivo to San Miguel del Milagro and a short walk.',
  eat: 'Nothing on site beyond a stall. Puebla or Tlaxcala.'
},

'PUE-cantona': {
  intro: [
    'Cantona covers about twelve square kilometres on a lava flow at two thousand five hundred metres, which makes it one of the largest pre-Hispanic cities in Mesoamerica by area, and it has no mortar in it anywhere. Everything is dry-laid volcanic stone, fitted.',
    'It had around twenty-four ball courts, more than any other known site, and a street grid with more than five hundred cobbled streets and around three thousand walled residential patios. It controlled the obsidian trade from the Oyameles source nearby, which is probably where the wealth came from.',
    'It was abandoned around 1000 AD, possibly because the climate dried. Less than a tenth has been excavated. The site is in semi-desert with no shade, the wind is constant, and on most days you can walk the whole central causeway without seeing another visitor.'
  ],
  see: [
    { n: 'The ball courts',
      d: 'Twenty-four of them, several with attached temples, which is an extraordinary concentration and nobody has explained why.' },
    { n: 'The acropolis',
      d: 'At the top of the causeway, with the whole lava field and the Cofre de Perote beyond.' },
    { n: 'The streets',
      d: 'Cobbled, walled and still laid out, which gives a far clearer sense of a lived-in city than most sites manage.' },
    { n: 'The dry stone',
      d: 'No mortar anywhere. Look closely at how the volcanic blocks are shimmed and fitted.' },
    { n: 'The museum',
      d: 'Small, at the entrance, with the obsidian work that the city traded on.' },
    { n: 'The walk',
      d: 'The main circuit is about two and a half kilometres with a good deal of climbing, all of it exposed.' }
  ],
  when: 'Tuesday to Sunday. Take water, a hat and sunscreen; there is no shade on the site at all and it is at altitude.',
  stay: 'Three hours.',
  move: 'A car, about two hours from Puebla via Oriental. There is no practical public transport.',
  eat: 'Nothing. Bring it, or stop in Oriental.'
},

'PUE-africam': {
  intro: [
    'Africam Safari opened in 1972 on the land of a rancher called Carlos Camacho Espíritu, who had been keeping rescued animals and decided to open the gates. It was one of the first drive-through parks in the world and remains one of the few where the animals have the run of the ground and you stay in the car.',
    'It holds around three thousand animals of some three hundred species across four hundred and fifty hectares, and the conservation work is real rather than decorative: successful breeding programmes for the Mexican grey wolf, the California condor, the scarlet macaw and the axolotl, several of which have released animals back into the wild.',
    'You drive your own car through, slowly, with the windows up in the predator sections, and giraffes will come to the window. There are also walking areas, a night safari in the warmer months and a programme that is unashamedly aimed at children.'
  ],
  see: [
    { n: 'The drive',
      d: 'About an hour at walking pace through savannah, predator and Asian sections. Your own car, or their bus.' },
    { n: 'The Mexican grey wolf',
      d: 'Functionally extinct in the wild by 1980 and brought back through captive breeding, of which this is one of the main centres.' },
    { n: 'The scarlet macaws',
      d: 'Bred here and released into the Lacandón forest in Chiapas, where the species had been wiped out.' },
    { n: 'The night safari',
      d: 'In the warmer months, which is when most of the animals are actually active.' },
    { n: 'The walking area',
      d: 'Aviaries, primates and the reptile house, which is where you get out.' },
    { n: 'The axolotl programme',
      d: 'Breeding the salamander that is nearly gone from the Xochimilco canals and lives nowhere else.' }
  ],
  when: 'Daily. Early morning or late afternoon for active animals; midday is when everything sleeps.',
  stay: 'Half a day.',
  move: 'A car from Puebla in half an hour. There is a shuttle from the city centre at weekends.',
  eat: 'Restaurants inside. Reasonable rather than good.'
},

'PUE-atlixco': {
  intro: [
    'Atlixco is a flower town. The valley it sits in has a microclimate mild enough to grow ornamentals all year, and somewhere around ninety per cent of the cut flowers and nursery plants sold in central Mexico come from here, which is visible in the greenhouses covering the valley floor.',
    'Above the town is the Cerro de San Miguel, with a chapel on top and a flight of steps up to it, and from there Popocatépetl is directly in front of you across the valley, venting on most days. It is one of the best views of the volcano from anywhere.',
    'The town itself has an arcaded square, a sixteenth-century Franciscan convent and a September festival called the Atlixcáyotl, in which dance groups from across Puebla state perform on the hill. In December the square is laid out as an illuminated flower display.'
  ],
  see: [
    { n: 'Cerro de San Miguel',
      d: 'A short steep climb to the chapel, with Popocatépetl across the valley and the whole flower basin below.' },
    { n: 'The flower nurseries',
      d: 'On the valley floor, several open to visitors, where you can buy plants at grower prices.' },
    { n: 'Ex-Convento del Carmen',
      d: 'A sixteenth-century Franciscan house with a tiled cloister and a museum of local history.' },
    { n: 'Capilla de la Tercera Orden',
      d: 'A small chapel with an indigenous baroque interior of painted and gilded plaster that almost nobody looks for.' },
    { n: 'Atlixcáyotl',
      d: 'The last Sunday in September: dance groups from every region of Puebla, performed on the hill, which is a serious folk event.' },
    { n: 'Villa Iluminada',
      d: 'December, when the centre is lit and planted as a display and the whole state comes to look at it.' }
  ],
  when: 'September for the Atlixcáyotl, December for the lights, any time for the flowers and the volcano.',
  stay: 'Half a day from Puebla.',
  move: 'Half an hour from Puebla by car or colectivo.',
  eat: 'Cecina and mole de caderas in season, and the pulque that the valley makes.'
},

'PUE-tlaxcala': {
  intro: [
    'Tlaxcala was the state that allied with Cortés against the Mexica, which is why the Spanish let it keep privileges no other indigenous polity retained, and why it is still the smallest state in Mexico with a capital that feels like a large town. It was given a coat of arms by the Spanish crown in 1535.',
    'The main square is painted in ochre and terracotta and surrounded by arcades, and the government palace on one side is covered inside with murals by Desiderio Hernández Xochitiotzin, painted over more than thirty years, telling the whole history of Tlaxcala from the migration to the conquest.',
    'Above the square is the former Franciscan monastery, one of the first four in the Americas, with a Mudéjar ceiling of carved and gilded wood that is rare anywhere in Mexico and was made by craftsmen trained in the Islamic tradition of southern Spain.'
  ],
  see: [
    { n: 'The Xochitiotzin murals',
      d: 'In the Palacio de Gobierno, free, four hundred and fifty square metres painted between 1957 and 1990 by one man.' },
    { n: 'Ex-Convento de San Francisco',
      d: 'From the 1530s, with an alfarje ceiling of inlaid wood in the Mudéjar manner, and a free-standing bell tower.' },
    { n: 'Basílica de Ocotlán',
      d: 'A white Churrigueresque facade on the hill above, with an interior camarín carved over twenty-five years by one indigenous artist.' },
    { n: 'The square',
      d: 'Arcaded on three sides, painted ochre, with a bandstand and very little traffic.' },
    { n: 'Cacaxtla and Xochitécatl',
      d: 'Twenty minutes away, with the murals, which is what brings most visitors to the state.' },
    { n: 'The carnival',
      d: 'Tlaxcala’s huehues dance in carved wooden masks of pink-faced Europeans, which is a satire four centuries old.' }
  ],
  when: 'Year round. Carnival in February is the main event and is genuinely strange and good.',
  stay: 'A day.',
  move: 'Forty minutes from Puebla by bus or car.',
  eat: 'Barbacoa de hoyo on a Sunday, and the pulque, which Tlaxcala takes more seriously than anywhere else.'
},

'PUE-zacatlan': {
  intro: [
    'Zacatlán is at two thousand metres in the northern sierra and grows apples, which in Mexico is unusual enough to be the whole identity of the town. There is an apple fair in August, apple cider in every shop, and a clock factory that has been making public clocks since 1918 and exports them across Latin America.',
    'The town sits on the edge of a gorge, the Barranca de los Jilgueros, which drops several hundred metres directly below the main square. A glass-floored walkway projects out over it, which is either an attraction or a reason to stay well back depending on your temperament.',
    'The other reason to come is the Piedras Encimadas valley, half an hour away: a field of rock formations eroded into stacks and shapes that people have been naming for generations, standing in open grassland at two thousand four hundred metres.'
  ],
  see: [
    { n: 'The gorge',
      d: 'Below the square, with a glass walkway out over it and a path down into it for those who prefer solid ground.' },
    { n: 'Valle de Piedras Encimadas',
      d: 'Stacked rock formations across a grassy valley, walked or ridden, thirty minutes out of town.' },
    { n: 'The clock museum',
      d: 'Relojes Centenario, working since 1918, with a floral clock in the square and a collection of mechanisms.' },
    { n: 'The cider',
      d: 'Apple wine and cider made in the town, sold from the shops on the square, and more drinkable than its reputation.' },
    { n: 'Ex-Convento Franciscano',
      d: 'A sixteenth-century monastery on the square with a cloister and a bell tower leaning noticeably.' },
    { n: 'The apple fair',
      d: 'August, with a parade, a fairground and a great deal of cider.' }
  ],
  when: 'August for the fair, autumn for the apples. It is high and cold at night year round.',
  stay: 'A night.',
  move: 'Three hours from Puebla by car on a winding road.',
  eat: 'Apple everything, and the local blackberry and raspberry wines, which are better than the apple.'
},

'PUE-la-malinche': {
  intro: [
    'La Malinche is four thousand four hundred and sixty-one metres and sits on its own between Puebla and Tlaxcala, a dormant volcano with no other high ground near it, which is why it is visible from both cities and from a great distance in every direction.',
    'It is named for Malintzin, the Nahua woman who interpreted for Cortés and whose name became the Spanish word for a traitor, which is a loaded thing for a mountain to be called and is argued about locally. The Nahuatl name, Matlalcueitl, belongs to a rain goddess.',
    'The climb starts from a national park centre at about three thousand one hundred metres, goes through pine forest to the treeline at around four thousand, and finishes on loose volcanic scree. It takes most people six to eight hours return and needs no technical skill, only lungs.'
  ],
  see: [
    { n: 'The summit',
      d: 'Four thousand four hundred and sixty-one metres, with Popocatépetl, Iztaccíhuatl and Pico de Orizaba all visible on a clear day.' },
    { n: 'The forest',
      d: 'Pine and oak to about four thousand metres, which is as high as trees get in Mexico, with a good path through it.' },
    { n: 'The scree',
      d: 'The last six hundred metres are loose volcanic ash and rock. Two steps up and one back, and it is the whole difficulty.' },
    { n: 'The park centres',
      d: 'Two, one on each side, with cabins, which is where most people start before dawn.' },
    { n: 'The cloud',
      d: 'It builds from late morning almost every day. Starting at five is not enthusiasm, it is how you see anything.' },
    { n: 'The altitude',
      d: 'From three thousand one hundred to four thousand four hundred in a morning. Spend a night in Puebla first at minimum.' }
  ],
  when: 'November to March for clear mornings. Avoid the rainy season, when the scree becomes mud and the cloud never lifts.',
  stay: 'A long day, or a night at the cabins to start early.',
  move: 'A car to the IMSS park centre from Puebla or Apizaco, about an hour.',
  eat: 'Nothing above the park centre. Carry food and far more water than you expect to need.'
},

'PUE-val-quirico': {
  intro: [
    'Val’Quirico is a Tuscan village built from scratch in Tlaxcala from 2012 onwards, on the land of a former hacienda, with stone streets, a bell tower, a piazza and restaurants with awnings. None of it is old and none of it pretends to be.',
    'It is a residential and commercial development with holiday apartments, around a hundred restaurants and shops, and a steady stream of weekend visitors from Puebla and Mexico City who come for a day that looks like Italy and costs a fraction of the airfare.',
    'Whether that is appealing or dispiriting depends entirely on the visitor, and it is worth being honest that it divides people sharply. What is not in dispute is that it is extremely well executed, popular, and a genuinely pleasant place to eat lunch outdoors.'
  ],
  see: [
    { n: 'The main street',
      d: 'Cobbled, arcaded, with the bell tower at one end, which is the set piece and is done properly.' },
    { n: 'The restaurants',
      d: 'Around a hundred of them, mostly Italian and Mexican, with outdoor tables and a good deal of wine.' },
    { n: 'The night lighting',
      d: 'Which is when it works best; the artifice matters less after dark and the streets are genuinely atmospheric.' },
    { n: 'The hacienda chapel',
      d: 'The one old building on the site, from the original Santa Águeda estate, kept inside the development.' },
    { n: 'Christmas',
      d: 'When the whole village is decorated and the queues at the entrance start before opening.' },
    { n: 'Nearby',
      d: 'Cacaxtla, Tlaxcala and Puebla are all within forty minutes, which is the honest argument for combining it with something older.' }
  ],
  when: 'Weekday afternoons if you want to walk around it. Weekends and December are extremely busy.',
  stay: 'Three hours, or a night in one of the apartments.',
  move: 'Forty minutes from Puebla by car. There is a large paid car park and no practical public transport.',
  eat: 'Which is the point. Book at weekends.'
},

'GTO-guanajuato': {
  intro: [
    'Guanajuato is built into a ravine so narrow that the city went underground to cope. The river was diverted in the 1960s after repeated floods, and the tunnels it had run through were paved and turned into roads, so the traffic now moves beneath the city while the surface is left to steps, alleys and squares.',
    'The silver here was among the richest in the world. The Valenciana mine alone is said to have produced a fifth or more of the world’s silver at points in the eighteenth century, and the money paid for the churches, the theatre and the university, which rises from the centre on a flight of a hundred and thirteen steps.',
    'It is a student city, which is why the alleys are full at midnight and why the callejoneadas work: groups of student singers in sixteenth-century dress lead crowds through the lanes with guitars, stopping to tell stories, which is a tradition borrowed from Salamanca and is wholly unembarrassed.'
  ],
  see: [
    { n: 'The tunnels',
      d: 'Several kilometres of stone-lined former riverbed now carrying traffic under the city. Walk through one on the pavement.' },
    { n: 'Teatro Juárez',
      d: 'Finished in 1903, with bronze muses on the roof and a Moorish interior of extraordinary density. Go in even if nothing is on.' },
    { n: 'Callejón del Beso',
      d: 'An alley sixty-eight centimetres wide with balconies that almost touch, and a story attached that the guides will tell you.' },
    { n: 'Mina La Valenciana',
      d: 'A working shaft from 1760 that you go down, with the church above it paid for by one owner as a thank-offering.' },
    { n: 'Museo de las Momias',
      d: 'Over a hundred naturally mummified bodies, disinterred when the burial tax went unpaid, which is as unsettling as it sounds.' },
    { n: 'El Pípila',
      d: 'A statue on the hill reached by funicular, with the whole bowl of the city below, and best at dusk.' }
  ],
  when: 'October for the Cervantino festival, which is the largest arts festival in Latin America and fills every bed. Otherwise any time.',
  stay: 'Two nights.',
  move: 'Four and a half hours from Mexico City by bus. Walking in the city is the only option; the lanes defeat cars.',
  eat: 'Enchiladas mineras, which are what the miners ate, and the student bars around the Plaza Baratillo.'
},

'GTO-san-miguel-allende': {
  intro: [
    'San Miguel de Allende was a staging town on the silver road and was in decline by the 1930s, when a trickle of foreign artists began arriving at a school set up in a former convent. The GI Bill after 1945 turned the trickle into a flow, and the town has had a resident foreign population ever since.',
    'What that has produced is a place of unusual polish: galleries, restaurants, rooftop bars and a very high standard of restoration, together with the complaint, which residents make themselves, that it has priced out the people who used to live in it.',
    'The parish church is the landmark. The original was replaced in the 1880s by a self-taught indigenous mason named Zeferino Gutiérrez, who is said to have designed a pink neo-Gothic front from postcards of European cathedrals. The result is like nothing else in Mexico and is the right building for this town.'
  ],
  see: [
    { n: 'La Parroquia',
      d: 'The pink neo-Gothic parish church on the main square, best at dusk when it is lit and the square fills.' },
    { n: 'The rooftops',
      d: 'Half the restaurants in the centre have one, and the view across the roofs to the parish spire is the reason they exist.' },
    { n: 'Fábrica La Aurora',
      d: 'A former textile mill turned into galleries and design studios, with the machinery left in place.' },
    { n: 'Instituto Allende',
      d: 'The art school in an eighteenth-century house that started the whole thing, with courtyards and a Siqueiros mural fragment.' },
    { n: 'El Charco del Ingenio',
      d: 'A botanical garden and canyon reserve above the town, with cacti, a reservoir and far fewer people than the centre.' },
    { n: 'Atotonilco',
      d: 'Fifteen minutes away, with an interior painted floor to ceiling, which is the single best thing in the district.' }
  ],
  when: 'Year round. September for the fiestas patrias and the Alborada, which starts with fireworks at four in the morning.',
  stay: 'Three nights.',
  move: 'Three and a half hours from Mexico City by bus, or an hour from Querétaro.',
  eat: 'A disproportionately good restaurant scene for a town this size. Also the market on Calle Colegio for the other half of it.'
},

'GTO-queretaro': {
  intro: [
    'Querétaro is where the conspiracy that started the war of independence met, in a house on the main square, and where the constitution of 1917 was signed. It is also, more quietly, one of the best preserved colonial grids in Mexico and was listed by UNESCO in 1996.',
    'The aqueduct is the thing people remember: seventy-four arches, over a kilometre long and up to twenty-three metres high, built between 1726 and 1738 by a marquis to bring water to the city, reportedly at the request of a Capuchin nun. It still stands across the eastern approach.',
    'The centre is a grid of pedestrian streets and small squares with fountains, and the state around it has become one of the most interesting wine regions in Mexico, with around forty producers within an hour and a cheese route alongside it.'
  ],
  see: [
    { n: 'The aqueduct',
      d: 'Seventy-four arches, best seen from the Mirador de los Arcos at the eastern end, and lit at night.' },
    { n: 'Casa de la Corregidora',
      d: 'Where Josefa Ortiz de Domínguez warned the conspirators in 1810, which is why the war started when it did.' },
    { n: 'Templo de Santa Rosa de Viterbo',
      d: 'With flying buttresses shaped like inverted arches and a Churrigueresque interior of considerable force.' },
    { n: 'The pedestrian streets',
      d: 'Andadores running off the Plaza de Armas, full in the evening, with music in most of the small squares.' },
    { n: 'Cerro de las Campanas',
      d: 'Where Maximilian was executed in 1867, marked by a chapel the Austrians paid for and a very large statue of Juárez.' },
    { n: 'The wine route',
      d: 'Around forty wineries within an hour, several with restaurants, plus Peña de Bernal and the cheese makers on the same loop.' }
  ],
  when: 'Year round. The grape harvest festivals run through July and August.',
  stay: 'Two nights.',
  move: 'Three hours from Mexico City by bus. The centre is walkable and mostly pedestrian.',
  eat: 'Enchiladas queretanas, gorditas de migajas, and the wine, which is better than most people expect.'
},

'GTO-sierra-gorda': {
  intro: [
    'Five Franciscan missions were built in the Sierra Gorda of Querétaro between 1750 and 1760 under Junípero Serra, who went on from here to found the California missions. They are in remote mountain villages, they are within about an hour of each other, and together they are on the World Heritage list.',
    'What makes them remarkable is the facades. They were carved by local indigenous craftsmen under Franciscan direction, and what went onto them is a mixture: Christian saints beside rabbits, jaguars, maize, pre-Hispanic double-headed eagles and a mermaid, in polychrome plaster relief of astonishing density.',
    'The five are Jalpan, Concá, Landa de Matamoros, Tilaco and Tancoyol. Jalpan is the largest and the usual base; Tilaco is the smallest and in many opinions the best. The driving between them is slow, winding and through genuinely beautiful country.'
  ],
  see: [
    { n: 'Jalpan',
      d: 'The first and largest, finished in 1758, with a double-headed eagle and the Virgin of Guadalupe and the Virgin of the Pillar facing each other.' },
    { n: 'Tilaco',
      d: 'The smallest, in a village at the end of a road, with mermaids, angels and a restraint the others do not have.' },
    { n: 'Concá',
      d: 'With a rabbit and an eagle fighting over a snake on the pediment, which is the Mexican coat of arms in a Franciscan facade.' },
    { n: 'Landa de Matamoros',
      d: 'The last built and the most elaborate, with four tiers of figures and a great deal of gilding left.' },
    { n: 'Tancoyol',
      d: 'The hardest to reach, down a long side road, and the one you are most likely to have entirely to yourself.' },
    { n: 'The reserve',
      d: 'The Sierra Gorda biosphere reserve around them, which runs from semi-desert to cloud forest in thirty kilometres.' }
  ],
  when: 'October to April for dry roads. The mountain roads are slow and the drive between the five takes most of a day.',
  stay: 'Two nights in Jalpan.',
  move: 'A car is the only sensible way. Four hours from Querétaro to Jalpan on a mountain road.',
  eat: 'Cecina and local cheese in Jalpan, and the zacahuil, an enormous tamal, if you find one.'
},

'GTO-mineral-de-pozos': {
  intro: [
    'Pozos had perhaps seventy thousand people in 1900 and around two hundred by 1950. The silver and mercury ran out, the revolution and the Cristero war emptied what was left, and the town was officially declared dead in 1950. People stayed anyway, and about four thousand live there now.',
    'What is left is a semi-ruined mining town in high desert: roofless smelters, Jesuit furnaces from the eighteenth century standing in the scrub, mine heads with the winding gear gone, and streets of houses with trees growing through them, among which a town is slowly reoccupying itself.',
    'Over the last twenty years it has acquired galleries, a handful of good hotels in restored houses, and a workshop tradition making pre-Hispanic instruments. It was given the pueblo mágico label in 2012. It is still, on a Tuesday afternoon, an exceptionally quiet place.'
  ],
  see: [
    { n: 'The Jesuit furnaces',
      d: 'Three stone ovens from the 1590s standing in open ground outside town, which are the oldest industrial structures in the region.' },
    { n: 'Mina Santa Brígida',
      d: 'Roofless workings with the shafts open and fenced, walked with a local guide, which is the standard and sensible arrangement.' },
    { n: 'The ruined town',
      d: 'Streets of empty houses with the doorways and window frames intact, gradually being bought and restored.' },
    { n: 'The instrument workshops',
      d: 'Making pre-Hispanic flutes, ocarinas and drums, several of which will play them for you.' },
    { n: 'The night sky',
      d: 'High desert, no light to speak of, and a town that turns most of its lights off early.' },
    { n: 'The toloache festival',
      d: 'A music and dance event in the ruins, which is when the town is at its most alive.' }
  ],
  when: 'October to April; the desert here is hot in summer and the nights are cold year round.',
  stay: 'A night.',
  move: 'A car, an hour from San Miguel de Allende on a good road.',
  eat: 'A handful of restaurants in the restored houses, which are better than a town this size has any right to.'
},

'GTO-bernal': {
  intro: [
    'Peña de Bernal is a monolith of around three hundred and fifty metres standing straight out of flat farmland, which makes it one of the tallest free-standing rocks in the world. It is the eroded core of an ancient volcanic dome, roughly eight and a half million years old.',
    'A path climbs to a saddle about two thirds of the way up, which takes most people forty-five minutes and needs no equipment. Above that it is technical rock and climbers only. The village at the base is small, white and almost entirely given over to visitors at weekends.',
    'On the spring equinox several thousand people climb it in white clothes to receive the energy, which is a twentieth-century invention rather than a pre-Hispanic survival and is entirely sincere. The Otomí and Chichimeca traditions attached to the rock are older and are recognised by UNESCO.'
  ],
  see: [
    { n: 'The climb',
      d: 'Forty-five minutes of steps and rock to the saddle, with the whole Querétaro plain below. Above that is for climbers.' },
    { n: 'The village',
      d: 'White, cobbled and compact, with a chapel, a Sunday crowd and a great many stalls selling gorditas.' },
    { n: 'The wine and cheese route',
      d: 'Freixenet, Viñedos Azteca and several others within twenty minutes, with the cheese makers of Tequisquiapan alongside.' },
    { n: 'The equinox',
      d: 'Thousands in white, which is worth seeing once and is not a day to come for the quiet.' },
    { n: 'Tequisquiapan',
      d: 'Half an hour away, a spa town with thermal water and a wicker tradition, which pairs with this for a weekend.' },
    { n: 'The sunset',
      d: 'From the saddle, with the rock throwing a shadow several kilometres across the plain.' }
  ],
  when: 'Weekdays for quiet, weekends for the atmosphere. October to April for comfortable climbing.',
  stay: 'A day, or a night to climb early.',
  move: 'Fifty minutes from Querétaro by car, or a bus to Ezequiel Montes and a taxi.',
  eat: 'Gorditas de migajas from the stalls, and the local cheese and wine.'
},

'GTO-atotonilco': {
  intro: [
    'From the outside the Sanctuary of Jesús Nazareno at Atotonilco is a plain whitewashed church in a dusty village fifteen minutes from San Miguel de Allende. Inside it is covered, floor to vault and wall to wall, in eighteenth-century painting, and there is almost nothing of the plaster left showing.',
    'It was built from 1740 by a priest named Luis Felipe Neri de Alfaro, and the painting was done over about thirty years by Miguel Antonio Martínez de Pocasangre, with verses by Alfaro worked into the scheme. The programme is a sustained meditation on the passion, and it is relentless.',
    'It is also where Hidalgo stopped in September 1810 on the march from Dolores and took the banner of the Virgin of Guadalupe from the sacristy to carry as a standard, which made it the flag of the independence movement. The building is a World Heritage site together with San Miguel.'
  ],
  see: [
    { n: 'The nave',
      d: 'Every surface painted, with scenes, verses, saints and ornament running continuously from the floor to the vault.' },
    { n: 'The Casa de Loreto',
      d: 'A chapel within the church, a replica of the Holy House, encrusted with gilding, mirror and polychrome figures.' },
    { n: 'The Camarín',
      d: 'Behind it, octagonal and even denser, with a ceiling that is difficult to take in on a first look.' },
    { n: 'The Hidalgo banner',
      d: 'The sacristy from which the standard was taken in 1810, marked and explained.' },
    { n: 'The penitents',
      d: 'It is still a working retreat house, and during Lent groups come for week-long retreats involving real self-mortification.' },
    { n: 'The restoration',
      d: 'Ongoing, which means parts are sometimes scaffolded, and which is the only reason any of this still exists.' }
  ],
  when: 'Daily. Avoid Lent if you would rather not encounter a retreat in progress, or come then if you would.',
  stay: 'An hour and a half.',
  move: 'Fifteen minutes from San Miguel de Allende by taxi or local bus.',
  eat: 'Nothing much in the village. The hot springs at La Gruta are five minutes away and have a restaurant.'
},

'GTO-cristo-rey': {
  intro: [
    'Cristo Rey del Cubilete stands on a hill at two thousand seven hundred metres that is claimed, with some licence, as the geographical centre of Mexico. The bronze Christ on top is twenty metres high on a twenty-three metre dome, and it is visible for a long way across the Bajío.',
    'The first statue was dynamited by government forces in 1928 during the Cristero war, which was a conflict over the suppression of the church that killed somewhere around ninety thousand people. The present one was finished in 1950 once that had been settled.',
    'It is a pilgrimage site and on 6 January and the feast of Christ the King the road up is a procession. On an ordinary day it is a drive up a series of hairpins, a very large statue, and a view over the whole Bajío plain to Guanajuato and León.'
  ],
  see: [
    { n: 'The statue',
      d: 'Twenty metres of bronze with two angels at the feet, one holding a crown of thorns and the other a royal crown.' },
    { n: 'Inside the dome',
      d: 'You can go in underneath. The interior is a chapel in the base with the structure of the statue visible above.' },
    { n: 'The view',
      d: 'The whole Bajío: León, Silao, Guanajuato in its ravine, and the Sierra de Guanajuato behind.' },
    { n: 'The road',
      d: 'A series of switchbacks with a Via Crucis of stations beside them, which the pilgrims walk.' },
    { n: 'The Cristero history',
      d: 'Explained at the site: the destruction of the first statue, the war, and the settlement that followed.' },
    { n: '6 January',
      d: 'Tens of thousands walk up overnight. Spectacular, and not a day for driving.' }
  ],
  when: 'Clear days from November to April. Morning before the haze.',
  stay: 'Two hours.',
  move: 'A car from Guanajuato in about an hour, or from León in forty minutes.',
  eat: 'Stalls at the top. Silao at the bottom for anything proper.'
},

'GTO-dolores-hidalgo': {
  intro: [
    'In the early hours of 16 September 1810 the parish priest of Dolores, Miguel Hidalgo y Costilla, rang the church bell, gathered his congregation and called for revolt against Spanish rule. What he actually said is not recorded, and the various versions are all later reconstructions, but the war started that morning.',
    'The town is now officially Dolores Hidalgo Cuna de la Independencia Nacional, and the church, the house and the bell are all kept. The bell itself was taken to the National Palace in Mexico City in 1896 and is rung by the president every year on the anniversary.',
    'The other thing Dolores does is ceramics. Hidalgo himself introduced the trade to the town as part of a programme of local industries, and it is still the main business: talavera-style tiles and pottery sold by the piece or the pallet, and considerably cheaper than in Puebla.'
  ],
  see: [
    { n: 'Parroquia de Nuestra Señora de los Dolores',
      d: 'The church Hidalgo rang the bell at, with a Churrigueresque facade of 1778 and the pulpit he preached from.' },
    { n: 'Museo Casa de Hidalgo',
      d: 'The house he lived in, with his furniture and the ceramics and silk workshops he set up for the parish.' },
    { n: 'The ceramics',
      d: 'Dozens of workshops and shops on the roads into town, selling tile and pottery at a fraction of Puebla prices.' },
    { n: 'The ice cream',
      d: 'Sold on the square in flavours including avocado, shrimp, mole, beer and tequila. Several are better than they sound.' },
    { n: 'Museo del Bicentenario',
      d: 'In the old jail, on the independence war and on the town’s part in it.' },
    { n: '15 September',
      d: 'The grito is re-enacted here at midnight and the town is full, which is the most atmospheric place in Mexico to be that night.' }
  ],
  when: 'Year round. 15 and 16 September for the anniversary.',
  stay: 'Half a day.',
  move: 'Forty minutes from San Miguel de Allende, an hour from Guanajuato.',
  eat: 'The ice cream, obviously. Also the enchiladas on the square.'
},

'GTO-guanajuato-momias': {
  intro: [
    'Between 1865 and 1958 Guanajuato charged a burial tax, and bodies whose families stopped paying were disinterred. What the gravediggers found was that the soil and the dry air of the cemetery had mummified a proportion of them naturally, and rather than reburying those they were stacked in a vault.',
    'By the 1900s the vault had become a local curiosity, with the gravedigger charging a few centavos to look. It is now a museum with over a hundred bodies on display behind glass, which is around a tenth of those recovered, and it receives several hundred thousand visitors a year.',
    'It is genuinely disturbing and the museum does not soften it. The bodies retain hair, clothing and expressions, several are children, and some of the identities are known. Whether this should be a museum at all is a question the institution itself has started to engage with.'
  ],
  see: [
    { n: 'The main gallery',
      d: 'Over a hundred bodies in lit cases, arranged roughly by period, with what is known about each.' },
    { n: 'The smallest mummy',
      d: 'A foetus of around six months, which is the single most affecting object in the museum and is not shown casually.' },
    { n: 'The clothing',
      d: 'Boots, stockings, shrouds and suits preserved with the bodies, which date the burials better than the records do.' },
    { n: 'The explanation',
      d: 'A section on the chemistry: dry air, mineral soil and sealed crypts, rather than anything intentional.' },
    { n: 'The ethics',
      d: 'Worth thinking about as you go round. These are identified people from recent centuries, and their descendants live in the town.' },
    { n: 'The cemetery',
      d: 'Santa Paula, directly above, which is still in use and is a quiet counterweight.' }
  ],
  when: 'Daily. Not a good choice for small children, whatever the gift shop implies.',
  stay: 'An hour.',
  move: 'A fifteen-minute uphill walk or a short taxi from the centre of Guanajuato.',
  eat: 'Nothing nearby worth seeking out. The centre is ten minutes down the hill.'
},

'GTO-san-luis-potosi': {
  intro: [
    'San Luis Potosí was founded in 1592 after silver was found at Cerro de San Pedro, and the second half of its name was borrowed from Potosí in Bolivia in the hope of matching it. It did well enough: the centre is a grid of seven plazas, each with its own character, and was listed by UNESCO in 2010 as part of the Camino Real.',
    'The city was briefly the capital of Mexico twice, under Juárez in the 1860s, and it was from a jail here that Francisco Madero escaped in 1910 to issue the plan that started the revolution. Both episodes are marked.',
    'The thing almost nobody looks for is the chapel of Aranzazú, built on the upper floor of a Franciscan convent in the 1740s, which has a Churrigueresque facade inside a building, facing a cloister rather than a street. It is one of the strangest and best baroque spaces in Mexico.'
  ],
  see: [
    { n: 'Capilla de Aranzazú',
      d: 'Upstairs in the Museo Regional Potosino, a carved stone chapel front facing an interior cloister. Ask; it is easy to miss.' },
    { n: 'Templo del Carmen',
      d: 'The best Churrigueresque facade in the city, with an interior camarín of gilded plaster behind the altar.' },
    { n: 'The seven plazas',
      d: 'Each with a different use: the cathedral, the market, the theatre, the university. Walking between them is the tour.' },
    { n: 'Museo Federico Silva',
      d: 'Contemporary sculpture in a converted nineteenth-century school, which is unusually good for a regional museum.' },
    { n: 'Museo Nacional de la Máscara',
      d: 'Over a thousand ceremonial masks from across Mexico, in a nineteenth-century palace.' },
    { n: 'Teatro de la Paz',
      d: 'From 1894, neoclassical, with a sumptuous interior and a programme most weeks.' }
  ],
  when: 'Year round. Holy Week here includes the Procesión del Silencio, which is serious and nearly silent.',
  stay: 'Two nights.',
  move: 'Five hours from Mexico City by bus, two from Querétaro. The centre is walkable.',
  eat: 'Enchiladas potosinas, which are red and stuffed before frying, and the tacos camioneros.'
},

'GTO-celaya': {
  intro: [
    'Celaya is a working Bajío city rather than a tourist one, and the reason to stop is Francisco Eduardo Tresguerras, who was born here in 1759 and rebuilt a good deal of this region in neoclassical stone. He was an architect, painter, sculptor, engraver and poet, and he is buried in a chapel he designed and decorated himself.',
    'The church of El Carmen is his masterpiece: a neoclassical facade and dome of 1807, with a chapel of the Last Judgement inside that he painted. The bridge over the Laja and the column in the main square are also his, and the whole makes the city a one-man architectural museum.',
    'The other thing Celaya is known for is cajeta, a caramel made from goat’s milk cooked slowly with sugar, which has been produced here since the 1840s and is sold in wooden boxes on every road into town.'
  ],
  see: [
    { n: 'Templo del Carmen',
      d: 'Tresguerras’s church of 1807, with his own paintings inside and his tomb in the chapel of the Last Judgement.' },
    { n: 'Monumento a la Independencia',
      d: 'A neoclassical column in the main square, also his, from 1826, and the first independence monument built in Mexico.' },
    { n: 'Puente de Tresguerras',
      d: 'His bridge over the Laja of 1809, still standing and still in use.' },
    { n: 'The cajeta',
      d: 'Made here since the 1840s, sold in wooden boxes, in several grades from plain to burnt to wrapped in nuts.' },
    { n: 'Templo de San Francisco',
      d: 'Sixteenth-century with a neoclassical front that Tresguerras added, which is the usual Celaya story.' },
    { n: 'Zona Peatonal',
      d: 'The pedestrianised centre, pleasant in the evening and almost entirely local.' }
  ],
  when: 'Year round. A stop rather than a destination.',
  stay: 'Three hours.',
  move: 'An hour from Querétaro or Guanajuato by road, and on the main bus routes.',
  eat: 'Cajeta, and the carnitas, which the Bajío does very well.'
},

'GTO-tequisquiapan': {
  intro: [
    'Tequisquiapan is a spa town in Querétaro built on thermal springs, with a white arcaded square, a pink stone church and a great many bougainvilleas. It was for a long time where the capital came to take the waters, and several of the older hotels still have their own thermal pools.',
    'It is also the centre of the Querétaro wine and cheese route. About forty wineries and a dozen cheese makers are within half an hour, several of them Spanish or Italian owned, and the June wine and cheese festival fills the town.',
    'The third thing it does is wicker. The basket and furniture workshops supply a good deal of central Mexico and the craft market in the town sells directly from them, which is why a visit here tends to end with something awkward to carry home.'
  ],
  see: [
    { n: 'Plaza Miguel Hidalgo',
      d: 'White arcades on three sides, a pink church on the fourth, and tables under the arches in the evening.' },
    { n: 'The thermal water',
      d: 'Several hotels and a few public balnearios, at around thirty degrees, which is what the town was built for.' },
    { n: 'The wine route',
      d: 'Freixenet with its underground cellars, De Cote, Viñedos Azteca and others, most with tastings and restaurants.' },
    { n: 'The cheese route',
      d: 'Quesos VAI and several others making serious aged cheese, which is a recent and welcome development in Mexico.' },
    { n: 'The wicker market',
      d: 'Mercado de Artesanías, selling furniture, baskets and lamps straight from the workshops.' },
    { n: 'Peña de Bernal',
      d: 'Half an hour away, which makes the obvious pairing for a weekend.' }
  ],
  when: 'June for the wine and cheese festival. Spring and autumn otherwise; summer afternoons bring rain.',
  stay: 'A night.',
  move: 'An hour from Querétaro by car or bus.',
  eat: 'The wineries’ restaurants, which are the best eating in the district, and the cheese.'
},

'SLP-huasteca-potosina': {
  intro: [
    'The Huasteca Potosina is the eastern edge of San Luis Potosí state, where the dry plateau falls away into subtropical forest and a set of rivers come down off the limestone. The water is turquoise because of dissolved calcium carbonate, and it drops through a series of waterfalls, travertine terraces and pools.',
    'It is not one place but a region of them, spread across perhaps a hundred and fifty kilometres, with Ciudad Valles as the usual base. Getting between them involves a good deal of driving on indifferent roads, and the main sites are an hour or more apart.',
    'The Huastec, Teenek in their own language, have lived here for a very long time and a number of the sites are run by community cooperatives. The level of adventure on offer runs from floating in a pool to rappelling into a two-hundred-metre sinkhole, and the operators are serious about the latter.'
  ],
  see: [
    { n: 'Cascadas de Tamasopo',
      d: 'Three falls into deep blue pools with a rope swing, which is the gentlest introduction and the busiest at weekends.' },
    { n: 'Puente de Dios',
      d: 'Near Tamasopo: a river running through a cavern with a swimmable pool inside and shafts of light through the roof.' },
    { n: 'Cascadas de Micos',
      d: 'Seven falls run as a sequence of jumps and slides with a guide and a helmet, which is the best fun in the region.' },
    { n: 'Sótano de las Golondrinas',
      d: 'A shaft three hundred and seventy-six metres deep where swifts spiral out at dawn and back in at dusk in their thousands.' },
    { n: 'Tamul',
      d: 'The big one, a hundred and five metres, reached by paddling upstream for two hours.' },
    { n: 'Xilitla',
      d: 'Edward James’s surrealist garden, an hour and a half south, which belongs on the same trip.' }
  ],
  when: 'The water is bluest from March to June, before the rains. After heavy rain the rivers run brown and some sites close.',
  stay: 'Four nights to do it properly.',
  move: 'A car is essential. Ciudad Valles is the base, ten hours from Mexico City or an hour from Tamuín airport.',
  eat: 'Zacahuil, a tamal up to several metres long cooked in a pit, sold by the slice at weekend markets. Enchiladas huastecas everywhere.'
},

'SLP-tamul': {
  intro: [
    'Tamul is a hundred and five metres high and about three hundred wide at full flow, where the Gallinas river falls into the Santa María, and it is the third highest waterfall in Mexico. Seen from below it fills the whole head of a limestone gorge.',
    'The usual way to it is by boat from La Morena, which means being poled and paddled upstream for about two hours against the current in a flat-bottomed wooden craft, with everyone aboard expected to help. It is hard work and it is the reason the arrival lands the way it does.',
    'In the dry months you can get out at the base and swim in the pool under the spray. After rain the volume makes that impossible and the boats stop short. There is also a clifftop viewpoint reachable by road, which is the version for people who would rather not paddle.'
  ],
  see: [
    { n: 'The boat up',
      d: 'Two hours against the current from La Morena, paddling in turns, through a gorge that narrows the whole way.' },
    { n: 'The fall',
      d: 'A hundred and five metres into a turquoise pool, with the spray reaching the boats well before you arrive.' },
    { n: 'Cueva del Agua',
      d: 'A flooded cave on the way, with water of an improbable blue, where the boats usually stop to swim.' },
    { n: 'The viewpoint',
      d: 'A clifftop mirador reached by road from the other side, with the fall head-on and no paddling involved.' },
    { n: 'The gorge',
      d: 'The Santa María canyon, several hundred metres deep in places, with vultures working the thermals above it.' },
    { n: 'The return',
      d: 'Downstream, which takes about forty minutes and is entirely different in character.' }
  ],
  when: 'March to June for the clearest water and the swim. After heavy rain the volume is spectacular and the access is limited.',
  stay: 'A full day from Ciudad Valles.',
  move: 'A car to La Morena or Tanchachín, then the boat, which is arranged on the spot or booked ahead in high season.',
  eat: 'Simple food at the embarkation points. Bring water for the boat.'
},

'SLP-xilitla': {
  intro: [
    'Edward James was an English poet and patron, heir to a railway fortune, who financed Dalí and Magritte and then in 1947 bought a coffee plantation in the Mexican jungle. From 1962 until his death in 1984 he spent his money building concrete structures in it, with the help of a local man named Plutarco Gastélum and around a hundred and fifty workers.',
    'What they built has no function. Staircases climb to nothing. Doorways open onto a drop. Columns are shaped as bamboo or as hands. A structure called the House with Three Storeys That Might Be Five is deliberately ambiguous about how many floors it has. Nothing is finished and nothing was meant to be.',
    'The jungle is doing what James intended: moss, roots and vines have taken a good deal of it, and waterfalls run through the middle of the site. Las Pozas covers about thirty hectares with around thirty-six structures, and it is one of the few places that genuinely deserves the word surreal.'
  ],
  see: [
    { n: 'The Staircase to Heaven',
      d: 'A spiral stair ending in mid-air some distance above the ground, which is the image everybody arrives having seen.' },
    { n: 'The House with Three Storeys',
      d: 'That might be five. The ambiguity is structural and intentional, and standing inside it you cannot resolve it either.' },
    { n: 'The pools',
      d: 'Nine natural pools on the river running through the site, which give the garden its name and which you may swim in.' },
    { n: 'The Cinematográfico',
      d: 'A platform with concrete flowers on columns, which was where James showed films to the village.' },
    { n: 'Casa Museo Edward James',
      d: 'In Xilitla town, the house Gastélum built, with James’s furniture, photographs and parrots.' },
    { n: 'The jungle',
      d: 'Cloud forest, orchids and a great deal of water. Everything is slippery and the steps have no railings anywhere.' }
  ],
  when: 'March to June for the clearest water. It rains a great deal here; the concrete is slick when wet and the sandals are a mistake.',
  stay: 'Half a day at the garden, a night in the town.',
  move: 'An hour and a half from Ciudad Valles. Tickets are timed and sell out in high season, so book online.',
  eat: 'Xilitla town has coffee grown on the hills around it and enchiladas huastecas.'
},

'SLP-real-de-catorce': {
  intro: [
    'Real de Catorce is at two thousand seven hundred and fifty metres in the Sierra de Catorce and is reached through the Ogarrio tunnel, two and a third kilometres of single-lane mine working cut in the 1890s, with traffic lights at each end and a shrine halfway along.',
    'The silver here was worked from 1772 and the town had perhaps fifteen thousand people at its peak. The ore ran out, the price collapsed in the 1900s and almost everybody left. About a thousand live there now among the roofless houses, cobbled streets and a mint that never minted anything.',
    'The desert below is Wirikuta, the sacred land of the Wixárika, who walk several hundred kilometres here each year on a pilgrimage to gather peyote. It is a protected area, the pilgrimage is a living religious practice rather than an attraction, and mining concessions over it are a continuing dispute.'
  ],
  see: [
    { n: 'The Ogarrio tunnel',
      d: 'The only road in: two and a third kilometres of rough-cut rock, one lane, with a light at each end.' },
    { n: 'Templo de la Purísima Concepción',
      d: 'With a floor of wooden panels over the crypts, and a side room hung with hundreds of painted retablos of thanks.' },
    { n: 'The Casa de Moneda',
      d: 'A mint built in 1865 that struck coins for a few months before the town’s fortunes turned. Now a gallery.' },
    { n: 'The ruins',
      d: 'Streets of roofless stone houses running up the hillside, which is most of the town and is freely walkable.' },
    { n: 'Pueblo Fantasma',
      d: 'A ghost settlement higher up the mountain, reached on foot or by horse, with a cemetery and the old smelters.' },
    { n: 'The Willy',
      d: 'Open-sided jeeps run out into the Wirikuta desert at sunrise and sunset, which is how to see the altiplano below.' }
  ],
  when: 'October to April; it is high and cold at night year round. The Semana Santa processions and the 4 October feast fill the town.',
  stay: 'Two nights.',
  move: 'A bus from Matehuala to the tunnel, or a car. The tunnel closes at night in some seasons.',
  eat: 'A handful of restaurants, several good, and the mezcal, which this part of the altiplano makes well.'
},

'SLP-media-luna': {
  intro: [
    'The Laguna de la Media Luna is a crescent-shaped spring in the semi-desert near Río Verde, fed from below at a constant twenty-seven to thirty degrees, with a flow of about four and a half cubic metres a second. The water is so clear that from the surface you can see the bottom at thirty-six metres.',
    'What is on that bottom is the reason divers come: mammoth and giant sloth bones, pre-Hispanic offerings and the trunks of trees that stood before the spring flooded the ground. It is one of the best-known freshwater dive sites in Mexico and a standard place to qualify.',
    'For everyone else it is a swimming hole with a sandy floor and a temperature that never changes, in open desert country with nothing much around it. It is a state-run park with a campground and gets very busy on holiday weekends.'
  ],
  see: [
    { n: 'The spring vents',
      d: 'Four of them, where the water comes up through the floor, visible from the surface as moving sand.' },
    { n: 'Diving',
      d: 'Down to thirty-six metres on the main vent, past the submerged forest, with several operators on site.' },
    { n: 'The fossils',
      d: 'Mammoth and sloth remains have come out of here; most are in museums, and the dive briefing explains where the rest are.' },
    { n: 'Snorkelling',
      d: 'The shallow end over the sand is clear enough that a mask is all you need to see the vents working.' },
    { n: 'The temperature',
      d: 'Twenty-seven to thirty degrees, year round, day and night, which is the thing people cannot quite believe.' },
    { n: 'The camping',
      d: 'On the grass beside the water, which is how most Mexican visitors do it and is the better version.' }
  ],
  when: 'Year round. Avoid Semana Santa and long weekends unless you want several thousand people with you.',
  stay: 'A day, or a night camping.',
  move: 'A car from Río Verde in twenty minutes. Three hours from San Luis Potosí.',
  eat: 'Stalls at the park. Río Verde for anything proper.'
},

'SLP-huasca': {
  intro: [
    'Huasca de Ocampo in Hidalgo was the first town in Mexico given the pueblo mágico label, in 2001, which started a programme that now runs to around a hundred and eighty towns. It is a cobbled village of red-tiled roofs in pine country at about two thousand one hundred metres.',
    'The reason it was chosen is the country around it: haciendas de beneficio, the walled estates where silver ore from Real del Monte was crushed and processed with mercury, several of which survive as hotels and ruins, and the basalt prisms at Santa María Regla.',
    'It also has a long-running local trade in duendes, the small folk of the woods, which the town has leaned into with a museum. That is tourism rather than tradition, and the honest attraction is the walking, the pine air and the old industrial landscape.'
  ],
  see: [
    { n: 'Prismas Basálticos',
      d: 'Forty-metre basalt columns in a gorge with water falling over them, ten minutes away, which is the main event.' },
    { n: 'Hacienda San Miguel Regla',
      d: 'An eighteenth-century ore-processing estate, now a hotel, with the arcaded patios and the furnaces still standing.' },
    { n: 'Hacienda Santa María Regla',
      d: 'The larger of the two, partly ruined, with enormous arched patios where the ore was spread.' },
    { n: 'Peña del Aire',
      d: 'A rock outcrop over a six-hundred-metre drop into the Barranca de Metztitlán, with hang gliders using it.' },
    { n: 'The forest',
      d: 'Pine and oyamel with marked trails, cold at night and a different climate from the valley an hour away.' },
    { n: 'Real del Monte',
      d: 'Twenty minutes away, a Cornish mining town with pasties, a British cemetery and a genuinely odd history.' }
  ],
  when: 'Year round. Autumn and winter for clear cold air; it is at altitude and the nights are cold.',
  stay: 'A night.',
  move: 'Two and a half hours from Mexico City by car via Pachuca.',
  eat: 'Pastes in Real del Monte, which are Cornish pasties brought by nineteenth-century miners and now filled with mole.'
},

'SLP-tolantongo': {
  intro: [
    'Grutas de Tolantongo is at the bottom of a canyon in Hidalgo, where thermal water comes out of the rock at around thirty-four to thirty-eight degrees and runs down the cliff face. Somebody built pools into the cliff to catch it, stepped one above another, and that is what people come for.',
    'There are around a hundred of these pools terraced up the canyon wall, filled continuously by the hot spring above them and overflowing into each other, with a four-hundred-metre drop to the river below. At the top is a cave with the water pouring out of the roof and a tunnel you can wade into behind it.',
    'The whole operation is run by an ejido, a communal landholding, with the profits going to the community. It is extremely popular with Mexican families, almost unknown to foreign visitors, and on a holiday weekend it is full to capacity with a queue on the road in.'
  ],
  see: [
    { n: 'The cliff pools',
      d: 'Around a hundred of them stepped up the canyon wall, each overflowing into the next, with the drop below.' },
    { n: 'La Gruta',
      d: 'A cave with thermal water falling from the roof in curtains, hot enough that you cannot stay long under it.' },
    { n: 'El Túnel',
      d: 'A narrow tunnel beside the cave, waded in the dark against the flow, which is as strange as it sounds.' },
    { n: 'The river',
      d: 'Turquoise and warm, at the canyon floor, with pools dammed along it and a suspension bridge across.' },
    { n: 'The zip line',
      d: 'Across the canyon, which is the standard addition and is better than most.' },
    { n: 'The night',
      d: 'Staying over means the pools in the early morning before the day visitors arrive, which is a different place.' }
  ],
  when: 'Year round; the water temperature does not change. Avoid Semana Santa, Christmas and long weekends entirely.',
  stay: 'Two nights to get the early mornings.',
  move: 'A car, four hours from Mexico City, with a steep descent into the canyon at the end. Buses run from Ixmiquilpan.',
  eat: 'Restaurants run by the ejido, basic and cheap. There is no outside food permitted.'
},

'SLP-prismas-basalticos': {
  intro: [
    'The Prismas Basálticos are columns of basalt up to about forty metres high standing in the walls of a gorge at Santa María Regla in Hidalgo. They formed when a lava flow cooled slowly and cracked into hexagonal and pentagonal sections, which is the same process that made the Giant’s Causeway.',
    'Humboldt came here in 1803 and drew them, which is how they became known outside the district, and his engraving is still the image reproduced locally. Water from the Regla dam above falls over the top of the columns, so there is a curtain of it down the face.',
    'The site is small, organised and has a certain amount of fairground attached: a glass-floored viewing platform, a swing bridge, a zip line and some swimming pools. The columns themselves are worth the trip regardless of all that.'
  ],
  see: [
    { n: 'The columns',
      d: 'Forty metres of hexagonal basalt in the gorge wall, with water falling over the top of them.' },
    { n: 'The suspension bridges',
      d: 'Two of them across the gorge, which give the only straight-on view of the full height.' },
    { n: 'The viewing platform',
      d: 'Glass-floored and projecting, which is either the best vantage point or a reason to stay on the path.' },
    { n: 'Hacienda Santa María Regla',
      d: 'The eighteenth-century ore-processing estate immediately above, with its arched patios and furnaces.' },
    { n: 'The pools',
      d: 'Fed from the river, open in the warm months, and the reason the site fills with families at weekends.' },
    { n: 'Huasca',
      d: 'Ten minutes away, which is where to stay and eat.' }
  ],
  when: 'Year round. The water flow over the columns depends on the dam release and is best after the rains.',
  stay: 'Two hours.',
  move: 'A car from Huasca in ten minutes, or from Pachuca in forty.',
  eat: 'Stalls at the entrance, or the hacienda hotel.'
},

'MIC-patzcuaro': {
  intro: [
    'Pátzcuaro is at two thousand one hundred and forty metres on a lake that was the heart of the Purépecha empire, the one state in Mesoamerica the Mexica never conquered. The Purépecha spoke a language with no established relatives anywhere, and their descendants still live around this lake.',
    'The town as it stands was largely shaped by Vasco de Quiroga, a bishop from the 1530s who organised the villages around the lake so that each specialised in one craft: copper at Santa Clara, lacquer at Uruapan, guitars at Paracho, pottery at Tzintzuntzan. That arrangement has survived four and a half centuries.',
    'The buildings are white with red tiles and dark wooden beams, and the rule has been enforced strictly enough that the town reads as one thing. The Day of the Dead here, on the islands and in the lakeside cemeteries, is the most serious observance in Mexico.'
  ],
  see: [
    { n: 'Plaza Vasco de Quiroga',
      d: 'One of the largest squares in Mexico, with ash trees, arcades on all four sides and no church on it, which is unusual.' },
    { n: 'Basílica de Nuestra Señora de la Salud',
      d: 'With a Virgin made by indigenous craftsmen from maize stalk paste and orchid glue, which is lighter than it looks.' },
    { n: 'The Casa de los Once Patios',
      d: 'A former convent of eleven courtyards, now craft workshops selling lacquer, copper and textiles directly.' },
    { n: 'Day of the Dead',
      d: 'The night of 1 November in the island and lakeside cemeteries, candlelit, all night, and not a spectacle laid on for anybody.' },
    { n: 'The Friday market',
      d: 'Which fills the Plaza Gertrudis Bocanegra and is where the lake villages trade.' },
    { n: 'The lake villages',
      d: 'Tzintzuntzan, Santa Clara, Erongarícuaro and the rest, each with its craft, reachable in a day by car.' }
  ],
  when: '1 and 2 November for the Day of the Dead, booked months ahead. Otherwise any time; it is cold at night year round.',
  stay: 'Three nights.',
  move: 'Four and a half hours from Mexico City by bus, or an hour from Morelia.',
  eat: 'Pescado blanco from the lake, which is now scarce, and charales, small fried lake fish, which are not.'
},

'MIC-monarch-sanctuaries': {
  intro: [
    'Every autumn several hundred million monarch butterflies fly from Canada and the northern United States to a handful of oyamel fir forests on the Michoacán and México state border, between about two thousand nine hundred and three thousand three hundred metres. They arrive in November and leave in March.',
    'No individual butterfly makes the round trip. The generation that flies south lives about eight months; the generations that fly north in spring live a few weeks each, and it takes three or four of them to get back. How the autumn generation finds a forest it has never seen is still not fully explained.',
    'The density is the thing. They cluster on the trunks and branches in masses thick enough to bend branches and to make the trees look brown, and on a warm still morning the whole colony takes flight at once with a sound like light rain. The Biosphere Reserve covers about fifty-six thousand hectares and is a World Heritage site.'
  ],
  see: [
    { n: 'El Rosario',
      d: 'The largest and most visited sanctuary, reached up a steep stepped path from about three thousand metres.' },
    { n: 'Sierra Chincua',
      d: 'Quieter, with a gentler approach and horses available, and in many years the better colony.' },
    { n: 'Cerro Pelón',
      d: 'The hardest to reach, a long ride or walk, and the one with the fewest people.' },
    { n: 'Piedra Herrada',
      d: 'In México state near Valle de Bravo, smaller and easiest to combine with a trip from the capital.' },
    { n: 'The flight',
      d: 'Between about eleven and two on a warm still day, when the colony lifts off together. Cold or windy mornings mean they stay clustered.' },
    { n: 'The rules',
      d: 'Stay on the path, keep your voice down, no flash. Guides are compulsory and the money goes to the ejidos who protect the forest.' }
  ],
  when: 'Late November to early March. February is the peak for density and flight activity. Weekdays, and arrive at opening.',
  stay: 'A day from Angangueo or Valle de Bravo.',
  move: 'A car to the sanctuary car parks, then a steep walk or a horse. The altitude is above three thousand metres and the climb is real.',
  eat: 'Stalls at the sanctuary gates. Angangueo for anything more.'
},

'MIC-morelia': {
  intro: [
    'Morelia is built almost entirely of a pink volcanic stone called cantera, quarried locally, and the colonial centre was laid out on a grid in 1541 and has kept it. The uniformity of material is what makes the city: over a thousand historic buildings, all in the same stone, listed by UNESCO in 1991.',
    'The cathedral took a century to build, which is why the body is Herreran and the towers, at over sixty metres, are baroque. There is an organ recital most weeks on an instrument of four and a half thousand pipes, and on Saturday nights in high season the facade is used for a fireworks display.',
    'The aqueduct is the other landmark: two hundred and fifty-three arches running a kilometre and a half into the city, finished in 1789, with a lit walk beside it. Morelia also runs a well-regarded international film festival each October.'
  ],
  see: [
    { n: 'The cathedral',
      d: 'Pink cantera, sixty-metre towers, a century in the building, with an organ recital most Sundays.' },
    { n: 'The aqueduct',
      d: 'Two hundred and fifty-three arches, lit at night, with the Calzada Fray Antonio de San Miguel running beside it.' },
    { n: 'Palacio Clavijero',
      d: 'A Jesuit college of 1660 with an enormous arcaded courtyard, now an exhibition space.' },
    { n: 'Mercado de Dulces',
      d: 'Beside Clavijero, selling ate, a dense quince and guava paste, and morelianas, which are two wafers and caramel.' },
    { n: 'Biblioteca Pública',
      d: 'A sixteenth-century church turned library, with the bookshelves running up the nave walls under the vault.' },
    { n: 'The film festival',
      d: 'October, with screenings across the city, which is when to come if you want the place at its liveliest.' }
  ],
  when: 'October for the festival. Year round otherwise; it is at nineteen hundred metres and cold after dark.',
  stay: 'Two nights.',
  move: 'Four hours from Mexico City by bus, or an hour from Pátzcuaro.',
  eat: 'Carnitas, which Michoacán claims and which Quiroga down the road does best, and the sweets from the dulces market.'
},

'MIC-janitzio': {
  intro: [
    'Janitzio is an island in Lake Pátzcuaro with a Purépecha fishing village stacked up the sides of it and a forty-metre statue of José María Morelos on the summit, with his raised fist visible from the shore. You can climb a spiral stair inside the statue to the wrist, past murals of his life.',
    'The fishermen used butterfly nets, large frames on long handles dipped from the sides of the canoes, and they still demonstrate them for the boats. The lake fish they caught, the pescado blanco, has become scarce enough that the demonstration is more museum than livelihood, and nobody pretends otherwise.',
    'What Janitzio is actually known for is the night of 1 November. The cemetery at the top is filled with candles and marigolds and families sit at the graves until dawn, and boats cross from Pátzcuaro with lights on the bows. It is now extremely busy, which has not stopped it from being the real thing.'
  ],
  see: [
    { n: 'The Morelos statue',
      d: 'Forty metres, finished in 1934, with a stair inside to the wrist and murals of the independence war on the way up.' },
    { n: 'Day of the Dead',
      d: 'The island cemetery on the night of 1 November, candlelit, with families at the graves until morning.' },
    { n: 'The boat crossing',
      d: 'Half an hour from the Pátzcuaro pier, with the butterfly-net demonstration on the way in high season.' },
    { n: 'The climb',
      d: 'The village has no roads, only stepped lanes lined with stalls, and it is a stiff fifteen minutes to the top.' },
    { n: 'The charales',
      d: 'Small lake fish fried whole and sold in paper cones on the way up, which is the correct thing to eat here.' },
    { n: 'The other islands',
      d: 'Yunuén and Pacanda are quieter, have community guesthouses, and get a fraction of the traffic.' }
  ],
  when: '1 and 2 November, which requires booking far ahead. Any other day is a different and much quieter visit.',
  stay: 'Three hours, or a night on Yunuén.',
  move: 'Boats from the Pátzcuaro pier every thirty minutes or when full.',
  eat: 'Charales and the lake fish in the village, cooked in front of you.'
},

'MIC-paricutin': {
  intro: [
    'On 20 February 1943 a farmer named Dionisio Pulido was ploughing his cornfield near the village of Parangaricutiro when the ground opened and began to smoke. Within twenty-four hours there was a cone fifty metres high. Within a year it was three hundred and thirty-six metres and the lava had buried two villages.',
    'It is the only volcano in recorded history whose entire life cycle has been observed from the first day, and it gave volcanologists a century’s worth of data in nine years. It stopped in 1952 and has been quiet since. Nobody was killed directly, because there was enough warning to walk away.',
    'What is left is a black lava field several kilometres across with one thing standing out of it: the tower and part of the front of the church of San Juan Parangaricutiro, with the lava frozen around and inside it. It has become a pilgrimage site, and there is an altar at the base.'
  ],
  see: [
    { n: 'The buried church',
      d: 'The tower and altar wall of San Juan standing out of the lava, with the flow solidified against the stonework.' },
    { n: 'The cone',
      d: 'Four hundred and twenty-four metres above the lava field, climbed in a long day on horseback and foot from Angahuan.' },
    { n: 'The lava field',
      d: 'Several kilometres of sharp black rock with pine coming up through it, walked on a marked route.' },
    { n: 'Angahuan',
      d: 'A Purépecha village at the edge, where the horses and guides are arranged and where most visitors start.' },
    { n: 'The accounts',
      d: 'The eruption is exceptionally well documented, including Pulido’s own, and the village museum has photographs from each year.' },
    { n: 'The ride',
      d: 'Horses from Angahuan to the church and on towards the cone, which is how almost everybody does it.' }
  ],
  when: 'October to May for dry footing. The lava is sharp and the climb to the cone is in deep ash; proper boots matter.',
  stay: 'A day from Uruapan.',
  move: 'An hour from Uruapan to Angahuan by road, then horses or on foot.',
  eat: 'Angahuan has simple places doing churipo, a Purépecha beef and chilli broth, and corundas.'
},

'MIC-tzintzuntzan': {
  intro: [
    'Tzintzuntzan was the capital of the Purépecha empire when the Spanish arrived, with perhaps thirty thousand people, and the name means place of hummingbirds. It sits on a terrace above Lake Pátzcuaro with five round stepped platforms, called yácatas, lined up along the edge of it.',
    'The yácata is a form found nowhere else: a rectangular base with a round tower attached, faced in close-fitted volcanic slabs. They were temples, and the Purépecha kings were buried under them with their retainers. From the terrace the whole lake and its islands are laid out.',
    'In the village below is a Franciscan monastery from the 1530s with a churchyard of olive trees that Vasco de Quiroga is said to have planted, which would make them among the oldest olives in the Americas. The village also makes pottery and the straw figures sold across Mexico in November.'
  ],
  see: [
    { n: 'The five yácatas',
      d: 'Round-and-rectangular temple platforms on a terrace above the lake, faced in fitted slabs, with royal burials beneath.' },
    { n: 'The terrace view',
      d: 'The whole of Lake Pátzcuaro with Janitzio in the middle of it, which is the best vantage anywhere on the lake.' },
    { n: 'The olive trees',
      d: 'In the monastery churchyard, gnarled and enormous, planted in the sixteenth century against Spanish law.' },
    { n: 'Ex-Convento de San Francisco',
      d: 'From the 1530s, one of the earliest in Mexico, with an open chapel for preaching to large indigenous crowds.' },
    { n: 'The pottery',
      d: 'Green-glazed ware and the straw Christs, sold from workshops along the main road.' },
    { n: 'The museum',
      d: 'Small, at the site, on the Purépecha state and what has been excavated from under the yácatas.' }
  ],
  when: 'Year round. Day of the Dead here is as serious as on the islands and far less crowded.',
  stay: 'Two hours.',
  move: 'Twenty minutes from Pátzcuaro by combi or car.',
  eat: 'Carnitas in Quiroga five minutes up the road, which Michoacán considers the best in Mexico.'
},

'MIC-santa-clara-cobre': {
  intro: [
    'Copper has been worked in Santa Clara since before the Spanish arrived. The Purépecha were the only people in Mesoamerica to smelt metal at scale, and they had the technology for copper axes and bells several centuries before the conquest, which is one reason the Mexica never took them.',
    'Vasco de Quiroga assigned the trade to this village in the 1530s and it stayed. There are now around two hundred workshops in a town of some ten thousand people, and the method has not fundamentally changed: a sheet is heated in a charcoal forge and beaten by hand with hammers, usually by three or four men working in rotation on one piece.',
    'You can walk into most of them. The noise is considerable and continuous, the forges are open to the street, and the pieces range from a small cup to vessels over a metre across. The town has a copper fair in August and a museum holding competition pieces from the last several decades.'
  ],
  see: [
    { n: 'The workshops',
      d: 'Open to the street throughout the town. Three or four men in rotation on one sheet, which is how a large vessel is made.' },
    { n: 'Museo del Cobre',
      d: 'Competition pieces from the annual fair since the 1940s, including some of extraordinary ambition.' },
    { n: 'The fair',
      d: 'August, with a national competition, which is when the best work is made and shown.' },
    { n: 'Buying',
      d: 'Directly from the workshops rather than the shops on the square, which is cheaper and better and is expected.' },
    { n: 'The forge',
      d: 'Charcoal, a hand bellows and a great deal of heat. Several workshops will let you watch a whole piece from sheet to finish.' },
    { n: 'Lake Zirahuén',
      d: 'Ten minutes away, smaller and cleaner than Pátzcuaro, with pine down to the water and very little built on it.' }
  ],
  when: 'August for the fair. Weekdays otherwise, when the workshops are working rather than selling.',
  stay: 'Three hours.',
  move: 'Twenty minutes from Pátzcuaro by combi or car.',
  eat: 'Simple places on the square. Pátzcuaro is close enough to go back for dinner.'
},

'MIC-uruapan': {
  intro: [
    'Uruapan is at sixteen hundred metres on the edge of the Michoacán highlands, where the climate turns subtropical, and it is the avocado capital of the world: Michoacán produces somewhere around a third of all the avocados grown anywhere, and most of them pass through here.',
    'In the middle of the city is the Parque Nacional Barranca del Cupatitzio, where a river rises from a spring called the Rodilla del Diablo and runs through about half a kilometre of landscaped gorge with waterfalls, channels and stone paths. It is a national park entirely inside an urban area.',
    'Uruapan also makes maque, a lacquerware technique using oils from an insect and mineral pigments, inlaid rather than painted. It predates the conquest, there are very few people still doing it properly, and the Palm Sunday craft competition here is where the best of it appears.'
  ],
  see: [
    { n: 'Parque Nacional Barranca del Cupatitzio',
      d: 'A half-kilometre gorge of springs, falls and channels, inside the city, open daily and extremely green.' },
    { n: 'La Tzaráracua',
      d: 'A twenty-five metre waterfall ten kilometres south, reached on a steep path or by horse, with a second fall above it.' },
    { n: 'Museo Huatápera',
      d: 'In a sixteenth-century hospital building, the oldest in the Americas, holding Purépecha crafts including the lacquer.' },
    { n: 'The Palm Sunday competition',
      d: 'A national craft fair in the week before Easter, which is the best craft event in Michoacán.' },
    { n: 'The avocados',
      d: 'Orchards in every direction, several of which take visitors, and guacamole that will spoil you for the rest.' },
    { n: 'Paricutín',
      d: 'An hour away via Angahuan, which is the usual reason to be based here.' }
  ],
  when: 'Palm Sunday week for the craft fair. Year round otherwise; it rains a great deal in summer.',
  stay: 'A night, usually as the base for Paricutín.',
  move: 'An hour from Pátzcuaro, five and a half hours from Mexico City.',
  eat: 'Avocado in everything, and the corundas, a triangular Purépecha tamal served with cream and sauce.'
},

'MIC-cuitzeo': {
  intro: [
    'Cuitzeo sits on a causeway across a shallow lake, the second largest in Mexico by area and nowhere more than a few metres deep. In the dry season the water retreats and leaves salt flats; after rain the lake comes back and the causeway runs through open water on both sides.',
    'The Augustinian monastery of 1550 is the reason to stop. It has a plateresque facade with an inscription naming the indigenous mason, which is rare, and inside a cloister with sixteenth-century murals under the whitewash, parts of which have been uncovered.',
    'The lake is a Ramsar site and in winter it fills with waterbirds: pelicans, ducks, herons and a great many waders. It is also an environment under real pressure from water extraction, and the fishing community that depended on it has largely gone.'
  ],
  see: [
    { n: 'Ex-Convento de Santa María Magdalena',
      d: 'From 1550, with a plateresque front, an enormous open chapel and a cloister with uncovered sixteenth-century painting.' },
    { n: 'The causeway',
      d: 'Running straight across the lake, which in the wet season puts water on both sides of the road for several kilometres.' },
    { n: 'The pelicans',
      d: 'American white pelicans winter here in numbers, along with ducks and waders, best from November to March.' },
    { n: 'The salt flats',
      d: 'In the dry months, when the lake retreats and leaves a white crust that reflects the sky.' },
    { n: 'The murals',
      d: 'In the cloister, being uncovered in sections, showing how these buildings looked before four centuries of limewash.' },
    { n: 'Yuriria',
      d: 'Forty minutes north in Guanajuato, a near-twin Augustinian house of the same decade and the same ambition.' }
  ],
  when: 'November to March for the birds and for water in the lake.',
  stay: 'Two hours.',
  move: 'Forty minutes north of Morelia on the Salamanca road.',
  eat: 'Charales and fish from the lake at the roadside places on the causeway.'
},

'MIC-angangueo': {
  intro: [
    'Angangueo is a mining town at two thousand six hundred metres in a narrow valley, with one street running up it and the houses stacked on both sides. Silver, gold and copper were worked here from the 1790s, largely by an American company in the twentieth century, and the mines closed in 1991.',
    'What kept the town alive was the discovery, in 1975, that the monarch butterflies that disappeared from North America every winter were spending it in the fir forests on the ridges directly above. Angangueo became the base for El Rosario and Sierra Chincua, and that is now the economy.',
    'In February 2010 several days of rain brought a landslide down on the town and killed around thirty people. The scars are visible on the slopes above and the town has rebuilt, and the relationship between the forest cover on those ridges and what happened is not lost on anybody here.'
  ],
  see: [
    { n: 'The sanctuaries',
      d: 'El Rosario is forty minutes up, Sierra Chincua about the same the other way, both with guides and horses at the gate.' },
    { n: 'The main street',
      d: 'One road up the valley with two churches facing each other at the top, which is the whole town.' },
    { n: 'Museo Casa Parker',
      d: 'The house of the American mine manager, kept as it was, on the mining century and the company town.' },
    { n: 'The mine heads',
      d: 'Several around the town, closed but visible, with the tailings terraced into the hillside.' },
    { n: 'The altitude',
      d: 'Two thousand six hundred metres in the town and over three thousand at the sanctuaries, which makes the walk harder than it looks.' },
    { n: 'The cold',
      d: 'It freezes here most winter nights and most hotels are heated by a fireplace or not at all. Pack accordingly.' }
  ],
  when: 'Late November to early March for the butterflies, which is the only reason most people come.',
  stay: 'Two nights.',
  move: 'Four and a half hours from Mexico City via Zitácuaro, or two from Morelia.',
  eat: 'Simple, hearty and welcome at this altitude. Trout and caldo de res in most places.'
},

'JAL-guadalajara': {
  intro: [
    'Guadalajara is the second city of Mexico with around five million people in the metropolitan area, and a good deal of what the world thinks of as Mexican comes from this state: mariachi, tequila, charrería and the wide-brimmed hat. The city makes that point frequently and is entitled to.',
    'The centre is laid out around four squares in a cross with the cathedral at the middle, and the single best thing in it is the Hospicio Cabañas, a neoclassical hospice of 1810 with fifty-seven murals by José Clemente Orozco painted in the late 1930s under its dome.',
    'Orozco is the most uncomfortable of the three great muralists and the Man of Fire in the cupola is his hardest image: a figure consumed by flame, surrounded by three others, which is either an apotheosis or a destruction and was meant to be both. The building is on the World Heritage list.'
  ],
  see: [
    { n: 'Hospicio Cabañas',
      d: 'Orozco’s mural cycle of 1936 to 1939 under the dome, with benches to lie back on, which is how to look at the Man of Fire.' },
    { n: 'The cathedral',
      d: 'With two yellow-tiled neo-Gothic spires added after an earthquake, which are the city’s emblem.' },
    { n: 'Tlaquepaque',
      d: 'A ceramics and glass town absorbed by the city, with pedestrian streets and a mariachi pavilion.' },
    { n: 'Tonalá',
      d: 'The other craft town, less polished, with a Thursday and Sunday market that is where the trade actually happens.' },
    { n: 'Plaza de los Mariachis',
      d: 'Groups for hire in the evening, which is the origin of the form and is now mostly for visitors.' },
    { n: 'Mercado San Juan de Dios',
      d: 'One of the largest covered markets in Latin America, three floors, with a food hall on the top.' }
  ],
  when: 'September for the mariachi festival and the charro championships. Spring and autumn for the weather.',
  stay: 'Three nights.',
  move: 'Six and a half hours from Mexico City by bus, or an hour by air. A light rail line runs through the centre.',
  eat: 'Torta ahogada, a pork roll drowned in chilli sauce and eaten over a plate, which is the city’s dish and a committed act.'
},

'JAL-tequila': {
  intro: [
    'Tequila can legally only be made from blue agave grown in designated areas, of which this valley in Jalisco is the heart, and the landscape of agave fields and the distilleries in them has been a World Heritage site since 2006. The plants take between six and ten years to mature.',
    'The process is specific: the leaves are cut off with a flat blade called a coa to leave the piña, the core, which can weigh forty kilos or more; the piñas are cooked in ovens or autoclaves, crushed, fermented and distilled twice. The men who cut the agave are jimadores and the work is skilled and brutal.',
    'The town has distilleries you can tour, from the industrial scale at Jose Cuervo and Sauza to small houses making a few thousand bottles. The Jose Cuervo Express train from Guadalajara serves drinks for the whole journey each way, which is either a selling point or a warning.'
  ],
  see: [
    { n: 'The agave fields',
      d: 'Blue-grey rows to the horizon in every direction, which is the World Heritage landscape and is best in the late afternoon.' },
    { n: 'Mundo Cuervo',
      d: 'La Rojeña, working since 1795 and the oldest distillery in Latin America, with a full tour and a good deal of tasting.' },
    { n: 'A small distillery',
      d: 'Fortaleza, Cascahuín or Tequila Tres Mujeres, where the ovens are stone and the crushing may still be done by a tahona wheel.' },
    { n: 'The Jose Cuervo Express',
      d: 'A train from Guadalajara with mariachi and an open bar, roughly four hours each way.' },
    { n: 'Los Abuelos volcano',
      d: 'The extinct cone above the valley, which is why the soil is what it is, with a road partway up.' },
    { n: 'Museo Nacional del Tequila',
      d: 'On the square, on the history and the process, which is worth doing before any tasting rather than after.' }
  ],
  when: 'Year round. The jima, the harvest, happens continuously rather than seasonally, so there is always something being cut.',
  stay: 'A night, which is more sensible than driving back.',
  move: 'An hour and a half from Guadalajara by road, or the train.',
  eat: 'Birria, a goat or beef stew that Jalisco is as proud of as the tequila, and which it goes with.'
},

'JAL-puerto-vallarta': {
  intro: [
    'Puerto Vallarta was a fishing village of a few thousand people until 1963, when John Huston filmed The Night of the Iguana just down the coast at Mismaloya and the press arrived to watch Richard Burton and Elizabeth Taylor conduct an affair. It has not been quiet since.',
    'What has kept it better than most Mexican resorts is the old town, Zona Romántica and El Centro, which has cobbled streets, a parish church with a crown on the tower and a malecón of bronze sculptures running along the sea. The resorts are north of it and the town is still a town.',
    'It also sits at the top of Banderas Bay with jungle-covered mountains coming straight down into the water, which means the beaches south of town are reachable only by boat, humpback whales come into the bay from December to March, and the hiking starts ten minutes from the seafront.'
  ],
  see: [
    { n: 'The malecón',
      d: 'A kilometre and a half of seafront with bronze sculptures, sand artists and the whole town walking on it after dark.' },
    { n: 'Zona Romántica',
      d: 'South of the river, cobbled, with the best eating and a long-established and prominent gay scene.' },
    { n: 'Yelapa and Quimixto',
      d: 'Beach villages reachable only by boat from Boca de Tomatlán, with waterfalls behind them and no road in.' },
    { n: 'Whale watching',
      d: 'December to March, humpbacks in the bay in numbers, with several operators running from the marina.' },
    { n: 'Los Arcos',
      d: 'Rock arches offshore south of town, a marine park, with snorkelling and diving on the walls.' },
    { n: 'The Sierra Madre',
      d: 'Jungle directly behind the town, with canopy tours, river walks and the road up to San Sebastián del Oeste.' }
  ],
  when: 'December to April for dry weather and whales. The rains come from July to October and the humidity is heavy.',
  stay: 'Four nights.',
  move: 'International flights direct. An hour and a half from the airport to the far end of the bay in traffic.',
  eat: 'Fish tacos from the stands, pescado zarandeado grilled over wood, and a surprisingly serious restaurant scene in the Romántica.'
},

'JAL-chapala-ajijic': {
  intro: [
    'Lake Chapala is the largest lake in Mexico, about eleven hundred square kilometres, sitting at fifteen hundred metres with mountains on the south shore. Its level has fluctuated dramatically with drought and extraction, and in the early 2000s it came close to a crisis that it has partly recovered from.',
    'The north shore has had a foreign retirement community since the 1940s, now perhaps ten thousand people, concentrated at Ajijic. The climate is the reason: a fairly constant twenty-two to twenty-six degrees all year, which has been called one of the best in the world and is certainly one of the most reliable.',
    'What that produces is a strip of villages with a high density of galleries, restaurants and bookshops, Spanish signage alongside English, and an uneasy and much discussed relationship between the incomers and the Mexican towns they live in. Ajijic itself is genuinely pretty and has a serious mural programme.'
  ],
  see: [
    { n: 'Ajijic',
      d: 'Cobbled, muraled, full of galleries, with a malecón on the lake and a village square that is still the village square.' },
    { n: 'The murals',
      d: 'Several dozen across Ajijic, some by local artists and some collaborative, which have turned the back streets into a route.' },
    { n: 'The birds',
      d: 'American white pelicans winter on the lake in large numbers, best seen from Petatán on the far shore.' },
    { n: 'Chapala',
      d: 'The larger town, with a pier, a railway station of 1920 now a cultural centre, and the Sunday crowd from Guadalajara.' },
    { n: 'Mezcala island',
      d: 'A fortress island where insurgents held out against the Spanish for four years from 1812, reached by boat.' },
    { n: 'The Wednesday market',
      d: 'In Ajijic, which is where the two populations actually mix.' }
  ],
  when: 'Year round, which is the whole point. The rains come in the afternoons from June to October and clear by evening.',
  stay: 'Two nights, or considerably longer.',
  move: 'Forty-five minutes from Guadalajara airport, which makes it an unusually easy place to get to.',
  eat: 'Lake whitefish, birria, and an unusual number of international restaurants for a village this size.'
},

'JAL-tlaquepaque': {
  intro: [
    'San Pedro Tlaquepaque was a separate town until Guadalajara grew round it, and it has been a pottery centre since before the conquest. In the nineteenth century it was where wealthy Guadalajarans kept country houses, which is why the centre is a grid of large single-storey houses with courtyards.',
    'Those houses are now galleries, workshops and restaurants. The ceramic tradition here produced barro bruñido, burnished earthenware, and the petatillo style of fine crosshatched decoration, and both are still made by families who have been doing it for generations.',
    'In the middle is El Parián, a square pavilion of arcades built in 1878, which is now a ring of restaurants around a central bandstand where mariachi play from lunchtime until late. It claims to be the largest cantina in the world, which depends on definitions.'
  ],
  see: [
    { n: 'Calle Independencia',
      d: 'The pedestrian spine, with workshops and galleries in nineteenth-century houses on both sides for several blocks.' },
    { n: 'El Parián',
      d: 'An 1878 arcaded pavilion of restaurants around a bandstand, with mariachi playing from midday.' },
    { n: 'Museo Pantaleón Panduro',
      d: 'The national ceramics prize collection, which is the best single display of Mexican pottery anywhere.' },
    { n: 'Museo Regional de la Cerámica',
      d: 'In a colonial house, on the techniques, including barro bruñido and the petatillo crosshatch.' },
    { n: 'The workshops',
      d: 'Several on the back streets where you can watch the burnishing, which is done with a pyrite stone by hand.' },
    { n: 'Tonalá',
      d: 'Ten minutes away, rougher and cheaper, with a street market on Thursday and Sunday that is the wholesale end.' }
  ],
  when: 'Year round. The Parián is at its best on a Sunday afternoon.',
  stay: 'Half a day.',
  move: 'Twenty minutes from central Guadalajara by taxi, or the light rail and a short walk.',
  eat: 'In El Parián, for the setting, and the cazuelas, a tequila and citrus punch served in a clay bowl the size of a bucket.'
},

'JAL-mazamitla': {
  intro: [
    'Mazamitla is at two thousand two hundred metres in the pine sierra on the south side of Lake Chapala, and it has decided to look Alpine: white walls, dark wooden balconies, steep tiled roofs and a great deal of chimney smoke. It is about two hours from Guadalajara and is where the city goes for a cold weekend.',
    'The pine forest is genuine and so is the cold. Nights drop close to freezing in winter, the cabins have fireplaces, and the smell of woodsmoke and pine is the dominant sensation of the place. There are horses, zip lines and a good deal of quad biking.',
    'The waterfall at El Salto, a short way out of town, drops about thirty metres into a wooded ravine with a path and a swing bridge. The town itself is small, cheerful and entirely organised around weekend visitors, which it does well and makes no apology for.'
  ],
  see: [
    { n: 'The town centre',
      d: 'White and dark wood around a square with a church, with pine smoke over the whole thing on a winter evening.' },
    { n: 'Cascada El Salto',
      d: 'Thirty metres into a ravine a few kilometres out, with a path, a bridge and a walk down to the base.' },
    { n: 'The cabins',
      d: 'Several hundred of them in the forest around the town, with fireplaces, which is the way to stay here.' },
    { n: 'Horse riding',
      d: 'Arranged on the square, out through the pine forest, which is the standard afternoon.' },
    { n: 'Los Cazos',
      d: 'A valley just outside with the best of the cabin developments and the quietest walking.' },
    { n: 'The ponche',
      d: 'Hot fruit punch with cane spirit, sold everywhere from about four in the afternoon when the temperature drops.' }
  ],
  when: 'Winter for the fires and the cold, which is the point. Weekdays for any kind of quiet.',
  stay: 'Two nights.',
  move: 'Two hours from Guadalajara by car on a good road.',
  eat: 'Trout from the local farms, and the bote, a beef and vegetable stew cooked in a metal drum.'
},

'JAL-costalegre': {
  intro: [
    'The Costalegre is about two hundred kilometres of Jalisco coast between Puerto Vallarta and Manzanillo, with a handful of bays, a few serious hotels, some fishing villages and long empty stretches between them. It was never developed at resort scale and the geography is why: the mountains come down to the water and there are very few places to build.',
    'Careyes, Cuixmala and El Tamarindo are the expensive end, private estates with architecture that has been photographed a great deal, built from the 1960s onwards by a small number of people who wanted exactly this and could afford to keep it. Cuixmala was Jimmy Goldsmith’s and is now a hotel and a biosphere reserve.',
    'The accessible end is at Barra de Navidad, Melaque and the bays around them, which are ordinary Mexican beach towns with hotels, palapas and surf. In between are beaches that have a turnoff, a track and nothing else.'
  ],
  see: [
    { n: 'Bahía de Chamela',
      d: 'A bay with nine islands offshore, a marine protected area, and a long beach with very little on it.' },
    { n: 'Careyes',
      d: 'Villas in saturated colours on the cliffs, a polo field, and a turtle release programme on the beach below.' },
    { n: 'Cuixmala',
      d: 'A Moorish-domed estate on a thirteen-hundred-hectare biosphere reserve, with crocodiles in the lagoon and zebras on the land.' },
    { n: 'Barra de Navidad',
      d: 'A sandbar town between a lagoon and the sea, with a long beach and a water taxi across to Colimilla for the seafood.' },
    { n: 'The turtles',
      d: 'Olive ridley and leatherback nest along this coast from July to December, with several release programmes.' },
    { n: 'The empty beaches',
      d: 'Tenacatita, Boca de Iguanas, Playa Negrita and several with no name on the map. Most need a vehicle and a willingness to follow a track.' }
  ],
  when: 'November to May. The rains from July to October are heavy and some of the tracks become impassable.',
  stay: 'Four nights, with a car.',
  move: 'Three to four hours south of Puerto Vallarta, or an hour north of Manzanillo. A car is essential.',
  eat: 'Pescado zarandeado at the palapas, and whatever the boats brought in that morning.'
},

'JAL-san-sebastian': {
  intro: [
    'San Sebastián del Oeste is at thirteen hundred and fifty metres in the Sierra Madre above Puerto Vallarta, which puts it in cloud forest and about ten degrees cooler than the coast an hour and a half away. It was a silver town from 1605 and had perhaps twenty thousand people in the nineteenth century.',
    'It has around six hundred now. The square, the church and the white houses with red roofs are intact because nothing was built over them, and the mines are closed and overgrown. The road up was paved only in 2010, which is a large part of why the town survived unaltered.',
    'What has come since is coffee, which grows well at this altitude, and a handful of small hotels in restored houses. The mountain above the town, Cerro de la Bufa, is reached by a rough track and gives a view down to the Pacific on a clear day.'
  ],
  see: [
    { n: 'The square',
      d: 'White arcades, a church of 1608, cobbles and a general store that has been in the same family for generations.' },
    { n: 'Cerro de la Bufa',
      d: 'A rough forty-minute drive or a two-hour walk to twenty-four hundred metres, with Puerto Vallarta and the Pacific below.' },
    { n: 'The coffee',
      d: 'Grown and roasted here. Several fincas take visitors, and the café on the square sells it by the bag.' },
    { n: 'Hacienda Jalisco',
      d: 'A nineteenth-century mining hacienda turned guesthouse and museum, where John Huston stayed while filming on the coast.' },
    { n: 'The mines',
      d: 'Several around the town, closed, with the entrances and tailings visible on the walks out.' },
    { n: 'The raicilla',
      d: 'A mountain agave spirit, distinct from tequila and mezcal, made in the hills here and sold in the town.' }
  ],
  when: 'Year round. It is cool and often misty; take a jacket whatever the coast is doing.',
  stay: 'A night.',
  move: 'An hour and a half from Puerto Vallarta on a paved and winding road. Mascota is another forty minutes on.',
  eat: 'Simple mountain food and very good coffee. The raicilla afterwards is traditional and strong.'
},

'JAL-colima-volcan': {
  intro: [
    'The Volcán de Colima, properly the Volcán de Fuego, is three thousand eight hundred and twenty metres and is the most active volcano in Mexico. It has erupted more than forty times since 1576 and has had major eruptive episodes repeatedly in the last three decades, with the most violent in 2015 sending ash several kilometres up.',
    'Beside it stands the Nevado de Colima at four thousand two hundred and sixty metres, which is dormant and climbable, with a road most of the way and a trail to the summit. From the top the active cone is directly in front of you across a saddle, usually venting.',
    'Both are in a national park, and despite the names both sit mostly in Jalisco rather than Colima. The exclusion zone around the active cone changes with the alert level and is enforced; anyone offering to take you up Fuego is either confused or dishonest.'
  ],
  see: [
    { n: 'Nevado de Colima',
      d: 'Four thousand two hundred and sixty metres, with a road to about three thousand five hundred and a trail from there. Snow in winter.' },
    { n: 'The view of Fuego',
      d: 'From the Nevado summit or the saddle, which is the only safe place to see the active cone close.' },
    { n: 'La María lagoon',
      d: 'A crater lake on the Colima side with the volcano reflected in it, which is the photograph everybody wants.' },
    { n: 'Comala',
      d: 'The white town below, which is the best base and is forty minutes from the park gate.' },
    { n: 'The alert level',
      d: 'Published by the national centre and changed regularly. Check it before planning anything on this mountain.' },
    { n: 'The ash',
      d: 'Villages on the south side get it regularly, and the roofs and the cars make that plain.' }
  ],
  when: 'November to April for clear mornings and the snow on the Nevado. The cloud builds daily from late morning.',
  stay: 'A day from Comala or Colima city.',
  move: 'A car to the park gate above El Fresnito, then a rough track. Four-wheel drive for the last section.',
  eat: 'Nothing in the park. Comala or Colima.'
},

'JAL-comala': {
  intro: [
    'Comala is entirely white: every building in the centre is whitewashed with red tile roofs, by municipal rule, which makes the arcaded square under the volcano look like a stage set and has given it the name of the white village of America.',
    'Juan Rulfo used the name for the town in Pedro Páramo, published in 1955 and among the most influential novels written in Spanish, in which a man goes to a village to find his father and discovers that everyone in it is dead. The real Comala is cheerful and full of people, and the connection is a matter of the name rather than the place.',
    'What the town does is ponche, a fruit spirit served free with botanas in the restaurants under the arcades, which arrive in a continuous stream as long as you keep drinking. This starts in the early afternoon and the square fills accordingly.'
  ],
  see: [
    { n: 'The square',
      d: 'White arcades on three sides, a bandstand, laurel trees and the volcano behind the church on a clear day.' },
    { n: 'The ponche and botanas',
      d: 'Sit down in the afternoon, order ponche, and the food arrives in waves without being ordered. This is the institution.' },
    { n: 'Hacienda San Antonio',
      d: 'A nineteenth-century coffee estate on the volcano slopes, now a hotel, with an aqueduct and formal gardens.' },
    { n: 'Nogueras',
      d: 'The Alejandro Rangel Hidalgo museum in a former hacienda, with his collection of pre-Hispanic ceramics and his own designs.' },
    { n: 'The colima dogs',
      d: 'Fat ceramic hairless dogs from the shaft tombs of this region, around two thousand years old, in the Nogueras collection.' },
    { n: 'Suchitlán',
      d: 'A village above Comala known for carved wooden masks used in its dances, with workshops you can visit.' }
  ],
  when: 'Year round. Afternoons, which is when the square works.',
  stay: 'A night, or an afternoon from Colima.',
  move: 'Twenty minutes from Colima city by car or bus.',
  eat: 'The botanas with the ponche, which will be more food than you expected, and the coffee grown on the volcano.'
},

'JAL-manzanillo': {
  intro: [
    'Manzanillo is the busiest container port on the Mexican Pacific and also a resort, which is an unusual combination and explains a town split between working cranes on one bay and hotels on the next. It calls itself the sailfish capital of the world and has the tournaments to back the claim.',
    'The two bays are Manzanillo and Santiago, separated by the Santiago peninsula. The beaches are a mix of black volcanic sand and gold, the water is warm all year, and there is diving on wrecks and rocky points that is better than the town’s reputation suggests.',
    'Las Hadas, the white Moorish-domed resort on the peninsula, was built in the 1970s by a Bolivian tin magnate and used as the setting for the film 10 in 1979, which was Manzanillo’s moment of international attention and is still mentioned on the signage.'
  ],
  see: [
    { n: 'Playa La Audiencia',
      d: 'A sheltered cove on the peninsula with the calmest water and the best snorkelling in town.' },
    { n: 'Las Hadas',
      d: 'White domes and arches on the headland, from 1974, with a marina and a golf course.' },
    { n: 'Playa Miramar',
      d: 'The long beach on Santiago bay, with surf at the north end and the local crowd at weekends.' },
    { n: 'The diving',
      d: 'Several wrecks and rock pinnacles, with giant mantas in the warmer months and a seasonal whale shark presence.' },
    { n: 'Sailfish',
      d: 'Tournaments in February and November, and charters year round, with the fish most reliable from November to March.' },
    { n: 'The port',
      d: 'Which is worth half an hour of watching from the malecón, because the scale of it is genuinely impressive.' }
  ],
  when: 'November to May. The summer is hot, humid and in the hurricane season.',
  stay: 'Three nights.',
  move: 'An hour from Colima, three from Guadalajara, with a small international airport.',
  eat: 'Ceviche and pescado a la talla on the beach. The port means the fish comes in several times a day.'
},

'JAL-guachimontones': {
  intro: [
    'The Teuchitlán tradition built circular stepped pyramids with a ring of platforms around them, a form found nowhere else in Mesoamerica, between about 300 BC and 900 AD. Guachimontones is the largest of them, with around ten circular complexes on a hillside above a lake west of Guadalajara.',
    'The site was essentially ignored until Phil Weigand began working on it in the 1970s and was for years dismissed by Mexican archaeology, partly because the form did not fit the expected pattern. Serious excavation started only in the 1990s and most of the site is still unexcavated.',
    'The circles appear to have been used for a pole ceremony related to the volador dance, with a post in the centre. Shaft tombs up to twenty metres deep in the surrounding area produced the ceramic figures that filled museums in the mid-twentieth century, almost all of them looted.'
  ],
  see: [
    { n: 'Circle One',
      d: 'The largest, with a stepped conical pyramid at the centre, a ring patio and eight platforms around it.' },
    { n: 'The ball court',
      d: 'One of the longest known in western Mexico, running between two of the circular complexes.' },
    { n: 'The interpretive centre',
      d: 'A good one, with models and a clear account of why this architecture is so unusual.' },
    { n: 'The shaft tombs',
      d: 'Explained at the centre: vertical shafts to chambers, up to twenty metres down, which almost all were robbed.' },
    { n: 'The setting',
      d: 'On a terrace above Laguna de la Vega with the hills beyond, and not another visitor in sight on most weekdays.' },
    { n: 'Teuchitlán',
      d: 'The town below, with a lakeside and some good simple fish restaurants.' }
  ],
  when: 'Tuesday to Sunday. The site is exposed; morning is better.',
  stay: 'Two hours.',
  move: 'An hour west of Guadalajara by car, and on the way to or from Tequila.',
  eat: 'Lakeside restaurants in Teuchitlán doing fish and shrimp.'
},

'JAL-tapalpa': {
  intro: [
    'Tapalpa is at two thousand metres in the sierra south of Guadalajara, with white adobe walls, wooden balconies and roofs of hand-made tile, and a rule that keeps it that way. It was given the pueblo mágico designation in 2002 and is one of the busier weekend escapes from the city.',
    'Behind the town is the Valle de los Enigmas, also called Las Piedrotas: a grassy valley strewn with enormous free-standing boulders, some of them twenty metres high, left by an ancient landslide or volcanic event depending on which explanation you prefer. People climb on them and camp between them.',
    'The other walk is to the Salto del Nogal, at about a hundred and five metres the highest waterfall in Jalisco, down a steep path from a track. The town itself makes a paper-thin fried sweet called a borracho and a fermented apple drink called ponche de granada.'
  ],
  see: [
    { n: 'Las Piedrotas',
      d: 'A valley of enormous boulders in open grassland, free to walk into, with climbing and camping and very little else.' },
    { n: 'Salto del Nogal',
      d: 'A hundred and five metres, the highest in the state, down a steep path about forty minutes from the road.' },
    { n: 'The town centre',
      d: 'Cobbled, white, with a ruined roofless church beside the main one and a square that fills on a Saturday.' },
    { n: 'The ponche',
      d: 'Made from fermented fruit with cane spirit, sold from windows on the square and much stronger than it tastes.' },
    { n: 'The forest',
      d: 'Pine and oak around the town, with marked walks, horses and a good deal of mountain biking.' },
    { n: 'Ferrería de Tula',
      d: 'The ruins of a nineteenth-century ironworks in the valley below, with the furnace still standing.' }
  ],
  when: 'Year round, cold at night. Weekdays for quiet; Saturdays the square is full.',
  stay: 'A night.',
  move: 'Two hours from Guadalajara by car.',
  eat: 'Borrachos, the fried sweet, and the local cheese and cured meats, which the sierra does well.'
},

'NAY-sayulita': {
  intro: [
    'Sayulita was a fishing village with a few hundred people until the road from Puerto Vallarta was paved in the 1960s and surfers found a long, forgiving beach break in a sheltered bay. It is now entirely a surf and holiday town and has been for twenty years.',
    'What it kept is the scale and the colour: one square, a church, streets of low buildings with bunting strung across them, and no high-rise anywhere. What it has gained is a great many people, particularly between December and April, and prices that reflect that.',
    'The wave is the reason it works. The main beach break is slow, consistent and unintimidating, which makes it one of the best places in Mexico to learn, with a dozen schools on the sand. For more serious surf the points at Burros and La Lancha are a few minutes away.'
  ],
  see: [
    { n: 'The main beach',
      d: 'A gentle beach break with board rental and lessons along the whole sand, and a river mouth at one end.' },
    { n: 'Playa de los Muertos',
      d: 'Through the cemetery at the south end, a small sheltered cove with calmer water and better swimming.' },
    { n: 'The village',
      d: 'One square with a church, bunting over the streets, and a great many places to eat in a few blocks.' },
    { n: 'The Huichol art',
      d: 'Wixárika beadwork and yarn paintings sold in several shops, made in the sierra behind, which is the real thing.' },
    { n: 'Monkey Mountain',
      d: 'A two-hour return walk inland from San Pancho or Higuera Blanca to a rock summit with the whole coast below.' },
    { n: 'Playa Carricitos',
      d: 'A walk over the headland north, which is almost always empty because the walk puts people off.' }
  ],
  when: 'November to April for dry weather and swell. July to October is hot, wet and much quieter.',
  stay: 'Three nights.',
  move: 'Forty-five minutes from Puerto Vallarta airport by taxi or bus.',
  eat: 'Fish tacos and ceviche on the beach, and a food scene well beyond what a village this size should have.'
},

'NAY-san-pancho': {
  intro: [
    'San Francisco, which everyone calls San Pancho, is five minutes north of Sayulita and is what Sayulita was fifteen years ago: one street from the highway down to the beach, a few hundred metres of sand, and considerably fewer people.',
    'In the 1970s President Echeverría chose it for a model development scheme and built a hospital, a factory and a university here, all of which closed when he left office. The buildings became an arts and community centre, which is why a village this size has a circus school, a recording studio and a polo field.',
    'The beach is beautiful and the surf is not: the shore break is heavy, the current is strong and the drop-off is sudden, and people get into difficulty here every year. It is a beach for walking and watching the sunset rather than for casual swimming.'
  ],
  see: [
    { n: 'The main street',
      d: 'Avenida Tercer Mundo, one street from the highway to the sand, with galleries and restaurants along it.' },
    { n: 'Entreamigos',
      d: 'A community centre in the old factory running education and recycling projects, which the village is built around.' },
    { n: 'The turtle camp',
      d: 'Olive ridley releases on the beach most evenings from August to December, run by a local project.' },
    { n: 'Circo de los Niños',
      d: 'A circus school for local children founded with help from Cirque du Soleil, with performances in season.' },
    { n: 'The polo',
      d: 'La Patrona, a club with a field and a restaurant, which is an unexpected thing to find behind a surf village.' },
    { n: 'The shore break',
      d: 'Heavy and dangerous. There are no lifeguards. Watch it for ten minutes before deciding to get in.' }
  ],
  when: 'November to April. The turtle releases run from August to December, which overlaps with the rains.',
  stay: 'Three nights.',
  move: 'Fifty minutes from Puerto Vallarta airport.',
  eat: 'Several very good restaurants for the size, and the taco stands at the top of the street.'
},

'NAY-islas-marietas': {
  intro: [
    'The Marietas are two uninhabited islands at the mouth of Banderas Bay, formed by volcanic activity and shaped by something less natural: the Mexican military used them for bombing practice in the early twentieth century, which blew a hole in the roof of a lava tube and created a beach inside a crater.',
    'Playa del Amor, the hidden beach, is reached by swimming or kayaking through a tunnel about twenty metres long that is only passable at the right tide. The sand sits in a circular pit with the sky above and the sea coming in through the tunnel, which is as strange as it sounds.',
    'Jacques Cousteau campaigned for the islands and they were protected from 1983 and made a national park in 2005. By 2016 visitor numbers had killed much of the coral, the beach was closed, and it reopened under a hard cap of a few hundred people a day with certified guides, which is why access is limited and booked.'
  ],
  see: [
    { n: 'Playa del Amor',
      d: 'The hidden beach inside the crater, reached by a swim through a tunnel, with a strict daily limit and timed entry.' },
    { n: 'The blue-footed boobies',
      d: 'Nesting here in numbers, which is the only place in Mexico other than the Revillagigedo islands.' },
    { n: 'The snorkelling',
      d: 'Around the islands rather than at the beach, with recovering coral and a good deal of fish.' },
    { n: 'The caves and arches',
      d: 'Volcanic tubes and arches around the shoreline, run by kayak and paddleboard rather than the big boats.' },
    { n: 'Humpbacks',
      d: 'December to March, on the crossing from Punta Mita, which takes about half an hour.' },
    { n: 'The rules',
      d: 'Certified operators only, life jackets and helmets in the tunnel, no sunscreen in the water, no touching anything.' }
  ],
  when: 'December to April for calm seas and whales. The beach closes in heavy swell and sometimes for a recovery period.',
  stay: 'A half-day trip.',
  move: 'Boats from Punta Mita, Sayulita or Puerto Vallarta. Book an authorised operator well ahead.',
  eat: 'Included on most trips. Nothing on the islands, which have no facilities at all.'
},

'NAY-punta-mita': {
  intro: [
    'Punta de Mita is the headland at the northern tip of Banderas Bay, which until the 1990s had a fishing village on it and little else. The village was moved, the point was developed as private resorts and golf, and it is now the most expensive stretch of coast in western Mexico.',
    'What is public is the beach, as all Mexican beaches legally are, and the fishing village of Punta de Mita at the end of the road, where the pangas leave for the Marietas and where you can still eat fish under a palapa for very little.',
    'The surf is the other draw. El Anclote is a long, slow right-hand point that works on a small swell and is a good intermediate wave, and La Lancha a few minutes east is a better one. Humpbacks pass the point from December to March close enough to watch from the sand.'
  ],
  see: [
    { n: 'El Anclote',
      d: 'A long right point break, gentle, with schools and rentals on the beach and a row of restaurants behind it.' },
    { n: 'La Lancha',
      d: 'Through the jungle from the highway, a better and more serious right, usually with a crowd of locals on it.' },
    { n: 'The pangas',
      d: 'From the village to the Marietas, for whale watching in season, and for fishing, which is what they did first.' },
    { n: 'Whale watching',
      d: 'December to March. The headland is on the migration route and the animals come close in.' },
    { n: 'The beaches',
      d: 'Legally public, including those fronting the resorts, with access points that the signage does not advertise.' },
    { n: 'Litibú',
      d: 'The next bay east, with a long empty beach, a golf course and almost nobody on the sand.' }
  ],
  when: 'December to April for whales and dry weather.',
  stay: 'Three nights, or a day trip from Sayulita.',
  move: 'Forty minutes from Puerto Vallarta airport.',
  eat: 'The palapas at El Anclote for pescado zarandeado, which is the correct meal here and costs a fraction of the resorts.'
},

'NAY-mexcaltitan': {
  intro: [
    'Mexcaltitán is an oval island about four hundred metres across in a lagoon, with the streets laid out in a cross and a ring, a church at the centre and about eight hundred people on it. In the wet season the streets flood and people move around by canoe, which has given it the name of the Mexican Venice.',
    'A theory advanced in the 1930s identified it as Aztlán, the island the Mexica left on their migration south to found Tenochtitlán. The evidence is thin and most archaeologists do not accept it, but the shape of the island, the lagoon setting and the layout make the claim at least worth standing on the causeway and considering.',
    'The economy is shrimp. The lagoon system around it is one of the most productive in Mexico, the boats go out at night, and the shrimp are dried on mats in the streets during the season, which gives the whole island a particular smell and a particular look.'
  ],
  see: [
    { n: 'The island plan',
      d: 'A cross of four streets and a ring road around them, with the church and the square at the intersection.' },
    { n: 'The flooded streets',
      d: 'From about July to October, when the water comes up and the raised pavements become the only dry route.' },
    { n: 'The shrimp',
      d: 'Drying on mats in the streets in season, and eaten in every form in the two or three restaurants.' },
    { n: 'Museo del Origen',
      d: 'A small museum on the Aztlán theory and on the Mexica migration, which sets out the case and the objections.' },
    { n: 'The boat in',
      d: 'Fifteen minutes across the lagoon from La Batanga, past mangroves and fish traps, which is the only way.' },
    { n: 'The June festival',
      d: 'On 29 June, when canoes carrying images of Peter and Paul race across the lagoon.' }
  ],
  when: 'July to October for the flooding and the shrimp. The rest of the year is dry and much quieter.',
  stay: 'Half a day, or a night in one of the few rooms.',
  move: 'A car to La Batanga, about two hours from Tepic, then a boat.',
  eat: 'Shrimp, in every form, including the tlaxtihuilli, a thick shrimp and masa broth that is specific to the island.'
},

'NAY-san-blas': {
  intro: [
    'San Blas was a Spanish naval base and shipyard from the 1760s and the port from which expeditions sailed to settle Alta California. The fort and the customs house are still on the hill above the town, roofless, and the view from them takes in the estuary and the Pacific.',
    'It is now known for two things. The first is birding: the mangrove estuaries, lagoons and the hills behind hold an extraordinary number of species, several found nowhere else, and the boat trip up La Tovara is one of the standard wildlife outings in Mexico.',
    'The second is the sandflies. The jejenes here are legendary, they are worst at dawn and dusk, and repellent containing DEET is not optional. This is said in every account of San Blas because it is true and because people keep arriving unprepared.'
  ],
  see: [
    { n: 'La Tovara',
      d: 'A boat up a mangrove channel to a spring-fed pool, with crocodiles, herons, turtles and a crocodile sanctuary at the end.' },
    { n: 'The birding',
      d: 'Over three hundred species in the area, including the San Blas jay and the rufous-bellied chachalaca, with local guides.' },
    { n: 'La Contaduría',
      d: 'The hilltop fort and customs house of 1770, roofless, with the estuary and the ocean laid out below.' },
    { n: 'Matanchén bay',
      d: 'A long, slow wave that on the right swell runs for well over a kilometre, which is among the longest anywhere.' },
    { n: 'Isla Isabel',
      d: 'A volcanic island four hours offshore with enormous frigatebird and booby colonies, visited by arrangement with fishermen.' },
    { n: 'The jejenes',
      d: 'Worst at dawn and dusk and in still weather. Long sleeves and strong repellent, and the beach breeze is your friend.' }
  ],
  when: 'November to April, which is drier and has fewer insects. The long wave needs a big southern swell, which comes in summer.',
  stay: 'Two nights.',
  move: 'An hour and a half from Tepic, or three from Puerto Vallarta.',
  eat: 'Pescado zarandeado, which this coast claims to have invented, and the oysters from the estuary.'
},

'NAY-mazatlan': {
  intro: [
    'Mazatlán is in Sinaloa, has around half a million people, and is a working port with a shrimp fleet and a tuna fleet as well as a resort. The seafront runs about twenty-one kilometres, which is claimed as the longest malecón in the world and is at least among them.',
    'The old town was derelict by the 1980s and has been restored since: nineteenth-century buildings in ochre and pink around the Plaza Machado, with the Teatro Ángela Peralta of 1874 on one side, and a square that fills with tables every evening. This is the part worth staying in.',
    'The carnival, held in the week before Lent, is said to be the third largest in the world after Rio and New Orleans. It runs for several days with parades along the malecón, the crowning of a queen, and a naval combat re-enactment with fireworks over the bay.'
  ],
  see: [
    { n: 'The malecón',
      d: 'Twenty-one kilometres of seafront, with sculptures, cliff divers at Glorieta Sánchez Taboada and the whole city walking on it.' },
    { n: 'Centro Histórico',
      d: 'Around the Plaza Machado, restored, with the 1874 theatre and the best eating and drinking in the city.' },
    { n: 'The cliff divers',
      d: 'From a platform on the malecón into a narrow inlet, timed to the swell, several times a day for tips.' },
    { n: 'Carnival',
      d: 'The week before Lent, with parades, a floral games poetry competition and a mock naval battle with fireworks.' },
    { n: 'Isla de la Piedra',
      d: 'A five-minute boat from the south end, with coconut groves, a long beach and seafood under palapas.' },
    { n: 'El Faro',
      d: 'A lighthouse on a rock at the harbour mouth, claimed as the highest natural one in the Americas, up three hundred and thirty-six steps.' }
  ],
  when: 'November to May. Carnival in February or March. The summer is hot, humid and in the hurricane season.',
  stay: 'Three nights, in the old town.',
  move: 'An international airport, or six hours by road from Durango over the Espinazo del Diablo.',
  eat: 'Shrimp in every form, aguachile, which Sinaloa invented, and marlin tacos.'
},

'NAY-marismas-nacionales': {
  intro: [
    'Marismas Nacionales is the largest mangrove system on the Mexican Pacific, around two hundred thousand hectares of estuary, lagoon and swamp forest spread along the Nayarit and Sinaloa coast. It is a biosphere reserve, a Ramsar site, and it produces a significant share of the shrimp caught on this coast.',
    'The mangroves are the nursery. Juvenile shrimp and fish grow in the root systems before moving out to sea, and the fishing communities along the lagoons have worked this for generations from flat-bottomed boats, which is also how visitors get in.',
    'It holds around three hundred bird species, including very large wintering populations of ducks and waders, and jaguars still use the back of the system. The reserve is under pressure from aquaculture ponds, agricultural runoff and the blocking of the channels that bring tidal water in.'
  ],
  see: [
    { n: 'The boat channels',
      d: 'Narrow cuts through mangrove tunnels, run from villages like Boca de Camichín, which is how you actually see the system.' },
    { n: 'The birds',
      d: 'Roseate spoonbills, wood storks, ibis and very large numbers of wintering ducks from November to March.' },
    { n: 'The oyster beds',
      d: 'At Boca de Camichín, farmed on ropes in the estuary, served on the spot with lime and chilli.' },
    { n: 'The crocodiles',
      d: 'American crocodiles in the channels, which the boatmen will find and which are genuinely large.' },
    { n: 'Playa Novillero',
      d: 'Claimed as one of the longest beaches in the world at around eighty kilometres, flat and almost empty.' },
    { n: 'Isla del Rey',
      d: 'A sacred Wixárika site at San Blas, where pilgrims come to the sea, reachable by boat.' }
  ],
  when: 'November to March for the wintering birds and for the driest weather.',
  stay: 'A day from San Blas or Santiago Ixcuintla.',
  move: 'A car to one of the lagoon villages, then a boat arranged with the cooperative.',
  eat: 'Oysters and shrimp at the boat landings, which is as fresh as it gets anywhere.'
},

'NAY-copala': {
  intro: [
    'Copala is a mining village of a few hundred people in the Sinaloa sierra on the old road between Mazatlán and Durango, founded in 1565 after silver was found. It had several thousand people at its peak and has cobbled streets, a church of 1748 and a great many houses with no roof.',
    'The old road it sits on was the only route over the Sierra Madre until the Baluarte bridge and the new highway opened in 2013, which took the through traffic away and left the village quieter than it has been in a century. That is either a loss or the making of it.',
    'What brings people out from Mazatlán is the drive, the church and a banana cream pie that a restaurant here has been selling since the 1970s and that has become genuinely famous in the region. That is a thin reason to drive two hours, and the village itself is the real one.'
  ],
  see: [
    { n: 'San José church',
      d: 'From 1748, on the square, with a bell tower and a simple whitewashed interior.' },
    { n: 'The cobbled streets',
      d: 'Running steeply off the square past roofless houses with the hills coming down behind them.' },
    { n: 'The old road',
      d: 'The pre-2013 highway over the sierra, which is slow, spectacular and now almost empty of traffic.' },
    { n: 'The mines',
      d: 'Several around the village, closed, with the adits visible and local guides who will walk you to them.' },
    { n: 'Daniel’s banana pie',
      d: 'Which is the reason half the visitors come, and is perfectly good, and is not the reason to come.' },
    { n: 'Concordia',
      d: 'Twenty minutes down the road, a furniture-making town with a 1785 church and a very large chair in the square.' }
  ],
  when: 'Year round. The old road is at its best in the dry months from November to May.',
  stay: 'Half a day from Mazatlán.',
  move: 'An hour and a half from Mazatlán on the old Durango road.',
  eat: 'The pie, and the asado de puerco, which the sierra does well.'
},

'NAY-isla-de-la-piedra': {
  intro: [
    'Isla de la Piedra is not an island: it is a peninsula south of Mazatlán harbour, cut off from the road system by the port, which means the only practical way there is a five-minute boat from the Playa Sur embarcadero. That small inconvenience is what has kept it the way it is.',
    'Behind the beach are coconut groves, and the beach itself is several kilometres of sand with a row of palapa restaurants on it and horses for hire. On a weekday it is largely empty; on a Sunday it is where Mazatlán goes.',
    'A large resort development has been planned and partly built at the far end for years, which is the thing locals talk about when you ask, and the pace of it has been slow enough that the near end of the beach is still what it was.'
  ],
  see: [
    { n: 'The beach',
      d: 'Several kilometres of sand with palapas at the near end and nothing at the far end, backed by coconut palms.' },
    { n: 'The boat across',
      d: 'Five minutes from Playa Sur in an open panga, which run constantly and cost almost nothing.' },
    { n: 'The palapas',
      d: 'Grilled fish, smoked marlin and cold beer, with tables on the sand and a hammock if you want one.' },
    { n: 'Horse riding',
      d: 'Along the beach, arranged on the spot, which is the standard afternoon here.' },
    { n: 'The coconut groves',
      d: 'Behind the sand, walkable, with the fruit sold at the edge of them.' },
    { n: 'The quiet end',
      d: 'Walk twenty minutes south and the palapas stop and the beach keeps going.' }
  ],
  when: 'November to May. Weekdays for an empty beach, Sunday for the local crowd and the music.',
  stay: 'A day.',
  move: 'A boat from Playa Sur in Mazatlán, every few minutes.',
  eat: 'At the palapas, which is the point: whole fish, smoked marlin tacos and coconuts.'
},

'ZAC-zacatecas': {
  intro: [
    'Zacatecas is at two thousand four hundred metres in a narrow valley between two hills, and it was built on a silver vein found in 1546 that was among the richest ever worked. The ore paid for a cathedral front of such density that it is generally reckoned the most elaborate piece of Churrigueresque carving in Mexico.',
    'The city is almost entirely of pink cantera stone, the streets are steep and narrow, and the whole historic centre was listed by UNESCO in 1993. A cable car runs from one hill to the other directly over the roofs, which is the only way to understand the shape of the place.',
    'The Eden mine, worked from 1586, runs under the city. Part of it is open, entered by a small train, and at one level there is a nightclub, which has been operating in the workings since 1975 and is exactly as strange as it sounds.'
  ],
  see: [
    { n: 'The cathedral front',
      d: 'Carved between 1730 and 1760 in pink stone, with three tiers of figures and almost no plain surface. Look at it in late afternoon light.' },
    { n: 'Mina El Edén',
      d: 'Entered by train, with flooded workings, a museum section and a nightclub several levels down.' },
    { n: 'The teleférico',
      d: 'Between Cerro del Grillo and Cerro de la Bufa, over the roofs of the whole city, which is the best six hundred and fifty metres in Zacatecas.' },
    { n: 'Museo Rafael Coronel',
      d: 'In a ruined Franciscan convent, holding around ten thousand Mexican ceremonial masks, which is the largest collection anywhere.' },
    { n: 'Museo Pedro Coronel',
      d: 'His brother’s collection: Picasso, Miró, Chagall, Dalí and African and Asian art, in a former Jesuit college.' },
    { n: 'Cerro de la Bufa',
      d: 'The hill above, with a chapel, a museum on the 1914 battle that Villa won here, and the whole altiplano beyond.' }
  ],
  when: 'Year round. It is high and cold at night. The Morismas de Bracho in August is a mock battle involving several thousand participants.',
  stay: 'Two nights.',
  move: 'Eight hours from Mexico City by bus, or a flight. The centre is steep and walkable.',
  eat: 'Asado de boda, a pork and chilli dish served at weddings, and the local mezcal, which Zacatecas makes well.'
},

'ZAC-mina-eden': {
  intro: [
    'The Eden mine was worked from 1586 and produced silver, gold, copper, zinc and lead until it closed in the 1960s. It runs on seven levels under the city of Zacatecas, several of them now flooded, and the conditions it was worked in were among the worst anywhere.',
    'Indigenous and later enslaved labour was used, and the mine’s own museum does not soften the account: a working life of a few years, deaths from rockfall and from silicosis, and children used in the narrowest workings. Around five million people are estimated to have died in the silver mines of New Spain over three centuries.',
    'Visitors enter on a small electric train through a horizontal adit, walk a lit section of level four with suspended walkways over flooded shafts, and come out the other side of the hill at the cable car station. At one point there is a bar, and further along a nightclub that has been running since 1975.'
  ],
  see: [
    { n: 'The train in',
      d: 'A few hundred metres through a rough-cut adit at walking pace, which is how the miners came in.' },
    { n: 'The flooded shafts',
      d: 'Crossed on walkways, lit from below, dropping away into water of an unexpected clarity.' },
    { n: 'The chapel',
      d: 'A shrine to the Virgin cut into the rock, which the miners maintained and which is still kept.' },
    { n: 'The conditions',
      d: 'Explained plainly: the life expectancy, the silicosis, the children, and the scale of the death toll.' },
    { n: 'La Mina Club',
      d: 'A nightclub on a lower level, open at weekends, which is genuinely unlike anywhere else.' },
    { n: 'The exit',
      d: 'You come out at the Cerro del Grillo cable car station, so the mine and the teleférico make one continuous outing.' }
  ],
  when: 'Daily for the tour. The club runs Thursday to Saturday nights.',
  stay: 'An hour and a half.',
  move: 'A walk or short taxi from the Zacatecas centre to the Eden entrance.',
  eat: 'Nothing inside beyond the bar. The centre is ten minutes away.'
},

'ZAC-aguascalientes': {
  intro: [
    'Aguascalientes is named for its hot springs and sits at about eighteen hundred metres in the Bajío. It is a prosperous industrial city now, with a Nissan plant that dominates the local economy, and a colonial centre that is pleasant and far less visited than its neighbours.',
    'The reason to stop is José Guadalupe Posada, who was born here in 1852 and made several thousand engravings for broadsheets and penny prints: ballads, crimes, disasters and, above all, calaveras, skeletons dressed as the living. His Catrina, a skeleton in a feathered hat, became the visual shorthand for the Day of the Dead.',
    'He died poor in 1913 and was buried in a common grave. The museum here, in a building beside a church, holds a large collection of his plates and prints and makes the case for him as the most influential Mexican artist of his century, which is not an unreasonable claim.'
  ],
  see: [
    { n: 'Museo José Guadalupe Posada',
      d: 'Plates, prints and broadsheets, including the Catrina, with a clear account of how the imagery became national.' },
    { n: 'Museo Nacional de la Muerte',
      d: 'Two thousand objects on death in Mexican culture from pre-Hispanic to the present, which is more thoughtful than ghoulish.' },
    { n: 'Palacio de Gobierno',
      d: 'A red tezontle courtyard of two arcaded storeys with murals by the Chilean artist Oswaldo Barra Cunningham.' },
    { n: 'Jardín de San Marcos',
      d: 'A walled garden with balustrades from 1831, around which the April fair is held.' },
    { n: 'Feria de San Marcos',
      d: 'Three weeks from mid-April, the largest fair in Mexico, with bullfights, cockfights, concerts and a great deal of everything.' },
    { n: 'The tunnels',
      d: 'A network under the city of uncertain date and purpose, partly open, which nobody has fully explained.' }
  ],
  when: 'Mid-April to early May for the fair, which transforms the city and fills every room.',
  stay: 'A night.',
  move: 'Two hours from Zacatecas or Guanajuato, five from Mexico City.',
  eat: 'Birria, and the guayaba, which the state grows and turns into every kind of sweet.'
},

'ZAC-durango': {
  intro: [
    'Durango was founded in 1563 beside the Cerro de Mercado, a hill that is largely iron ore and has been quarried into for four and a half centuries. The colonial centre is handsome, the cathedral is baroque, and the city has an unusually good collection of nineteenth-century buildings.',
    'From the 1950s it became a film location. The light, the desert, the mountains and the cheap labour brought a long run of Westerns, and John Wayne made several here and kept a ranch nearby. Two purpose-built film towns, Chupaderos and Villa del Oeste, still stand outside the city.',
    'The other thing Durango has is the road west to Mazatlán over the Sierra Madre, which until 2013 was the Espinazo del Diablo and is now a motorway with the Baluarte bridge on it, the highest cable-stayed bridge in the Americas at around four hundred metres above the river.'
  ],
  see: [
    { n: 'The cathedral',
      d: 'Begun in 1695, baroque, with two towers and a story about a nun who appears at a window that the guides enjoy.' },
    { n: 'Chupaderos',
      d: 'A film set town used in dozens of Westerns, partly collapsing, partly restored, which is a strange place to walk through.' },
    { n: 'Villa del Oeste',
      d: 'The other set, better kept, with staged gunfights at weekends, which is frankly for children and works on them.' },
    { n: 'Cerro de Mercado',
      d: 'An iron hill in the middle of the city, worked since the sixteenth century, with a viewpoint on top.' },
    { n: 'Museo Francisco Villa',
      d: 'On the revolution in the north, in a nineteenth-century house, with Villa himself a Durango man.' },
    { n: 'Puente Baluarte',
      d: 'On the Mazatlán road, four hundred and three metres above the river, with a viewpoint on the approach.' }
  ],
  when: 'Year round. It is high desert: hot days, cold nights and very little rain.',
  stay: 'A night.',
  move: 'Four hours from Zacatecas. The Mazatlán motorway takes about three hours and is a drive in its own right.',
  eat: 'Caldillo durangueño, a beef and chilli stew, and the local mezcal and queso menonita.'
},

'ZAC-espinazo-diablo': {
  intro: [
    'The Espinazo del Diablo is the old highway from Durango to Mazatlán over the Sierra Madre Occidental, two hundred and sixty kilometres with somewhere around two and a half thousand curves, climbing to about two thousand seven hundred metres and dropping to sea level. It took eight hours on a good day.',
    'The name comes from a section where the road runs along a ridge with the ground falling away on both sides, which is exactly what it sounds like. There are crosses at a number of the corners and the fog on the high sections is a serious hazard.',
    'In 2013 the Mazatlán-Durango motorway opened with sixty-one tunnels and one hundred and fifteen bridges, including the Baluarte, and cut the journey to about three hours. The old road is still there, still paved, and now almost empty, which makes it one of the best drives in Mexico.'
  ],
  see: [
    { n: 'The ridge section',
      d: 'Where the road runs the spine with drops on both sides, which is the stretch the name refers to.' },
    { n: 'The Mirador del Espinazo',
      d: 'A pull-in near the top with the sierra folding away in every direction and food stalls in season.' },
    { n: 'Puente Baluarte',
      d: 'On the new motorway, four hundred and three metres above the river, visible from several points on the old road.' },
    { n: 'The pine forest',
      d: 'At the top, which is cold, often in cloud, and completely different from either end of the road.' },
    { n: 'Copala and Concordia',
      d: 'Old mining and furniture towns on the lower section, worth stopping in.' },
    { n: 'The emptiness',
      d: 'Since 2013, the old road carries local traffic and almost nothing else, which is what makes it worth driving now.' }
  ],
  when: 'November to May. Fog and rain on the high sections make it genuinely dangerous in summer.',
  stay: 'A full day for the drive.',
  move: 'Your own car, with brakes in good order. There is no fuel for long stretches.',
  eat: 'Roadside stalls at the top in season. Copala on the way down.'
},

'ZAC-jerez': {
  intro: [
    'Jerez de García Salinas is a charro town in the Zacatecas highlands with a square of laurels, arcaded buildings painted in pastels, and an unusual amount of French-influenced nineteenth-century architecture for a place this size, including a theatre and a formal garden.',
    'It was the birthplace of Ramón López Velarde, who wrote La Suave Patria in 1921 and is widely held to be the national poet. His house is a museum and the town carries the association heavily, with quotations on walls and a literary festival.',
    'The spring fair in Easter week is the real event: charreadas, which are the Mexican equivalent of a rodeo and considerably more formal, horse parades through the streets, banda music and a great deal of drinking. The town trebles in size for it.'
  ],
  see: [
    { n: 'Teatro Hinojosa',
      d: 'From 1878, modelled on a Parisian theatre, with three tiers of boxes and a painted ceiling.' },
    { n: 'Jardín Rafael Páez',
      d: 'A formal garden with a French ironwork bandstand, which is where the town sits in the evening.' },
    { n: 'Museo Ramón López Velarde',
      d: 'The poet’s birthplace, kept as a house of the period, with his manuscripts.' },
    { n: 'Santuario de la Soledad',
      d: 'A church of pink cantera with a carved front and a dome of coloured tile.' },
    { n: 'The Easter fair',
      d: 'Charreadas, horse parades and banda, which fills the town for a week.' },
    { n: 'The charrería',
      d: 'Zacatecas takes this seriously. The lienzo, the arena, holds competitions through the year.' }
  ],
  when: 'Easter week for the fair. Otherwise any time; it is high and cold at night.',
  stay: 'Half a day, or longer during the fair.',
  move: 'Fifty minutes from Zacatecas by car or bus.',
  eat: 'Asado de boda and the local cheese, and the mezcal from the Zacatecas highlands.'
},

'ZAC-la-quemada': {
  intro: [
    'La Quemada stands on a hill above the valley floor about fifty kilometres south of Zacatecas, with a hall of columns, a votive pyramid and several kilometres of defensive wall. It was occupied from roughly 300 to 1200 AD and nobody has settled who built it.',
    'It sat on the northern frontier of Mesoamerica, where the farming cultures met the nomadic peoples the Mexica called Chichimeca, and the fortification suggests that was not a comfortable boundary. It has at various times been identified as Chicomoztoc, the seven caves of Mexica origin, which the evidence does not support.',
    'The name means the burned one: the site was destroyed by fire, and large quantities of charred human bone have come out of it, which has been read as everything from warfare to funerary practice to cannibalism. The honest position is that nobody knows.'
  ],
  see: [
    { n: 'The Hall of Columns',
      d: 'Eleven stone pillars standing in a roofed hall forty metres long, which is the single most striking thing on the site.' },
    { n: 'The votive pyramid',
      d: 'Steep-sided and almost vertical, around twelve metres, at the foot of the climb.' },
    { n: 'The walls',
      d: 'Several kilometres of defensive wall around the hill, up to four metres high in places.' },
    { n: 'The causeways',
      d: 'Raised roads running out from the site across the valley to smaller settlements, visible from the top.' },
    { n: 'The museum',
      d: 'Small, at the entrance, which lays out the competing interpretations honestly rather than picking one.' },
    { n: 'The climb',
      d: 'The upper terraces are a stiff walk on rough stone at two thousand metres. Allow for the altitude.' }
  ],
  when: 'Tuesday to Sunday. Morning, before the sun on the exposed hillside.',
  stay: 'Two and a half hours.',
  move: 'Fifty minutes south of Zacatecas by car on the Villanueva road.',
  eat: 'Nothing on site. Villanueva, ten minutes away.'
},

'ZAC-real-de-asientos': {
  intro: [
    'Real de Asientos is a mining village in the north of Aguascalientes state with about four thousand people, founded in 1548 after silver was found. It is on nobody’s route, has no significant hotel, and sees very few visitors, which is a reasonable description of why it is worth the detour.',
    'Under the parish church of Nuestra Señora de Belén is a system of catacombs, now dry, where the dead were placed in niches. They are open and lit and you walk through them, which is an unusual thing to find under a village church and is done without any particular ceremony.',
    'The village also has a cactus garden with several hundred species, an eighteenth-century stone aqueduct, and an old hacienda de beneficio where the ore was processed, the whole arranged around a square under enormous laurel trees.'
  ],
  see: [
    { n: 'The catacombs',
      d: 'Under the parish church, open, lit and walked, with the burial niches in the walls.' },
    { n: 'The parish church',
      d: 'From the eighteenth century, with a leaning tower and an interior that is plainer than the outside suggests.' },
    { n: 'Jardín Botánico de Cactáceas',
      d: 'Several hundred species of cactus and succulent, laid out, which in this landscape makes complete sense.' },
    { n: 'The aqueduct',
      d: 'Eighteenth-century stone arches bringing water to the village, still standing across the edge of it.' },
    { n: 'The old hacienda',
      d: 'Where the ore was crushed and amalgamated with mercury, partly ruined, walkable.' },
    { n: 'The quiet',
      d: 'Which on a weekday is near total. There is no tourism infrastructure to speak of.' }
  ],
  when: 'October to April. It is high desert and hot in summer.',
  stay: 'Two hours.',
  move: 'An hour north of Aguascalientes city by car. There is no practical public transport.',
  eat: 'A few simple places on the square. Bring water.'
},

'ZAC-sierra-organos': {
  intro: [
    'Sierra de Órganos is a small national park in northern Zacatecas where erosion has left columns of rock standing in rows, which look sufficiently like organ pipes that the name has stuck. The park covers about eleven hundred hectares at around two thousand metres.',
    'It has been used as a film location for several decades, most of them Westerns, which is the same reason Durango nearby became a film centre: the formations read as Monument Valley to a camera and the labour was cheaper. Several productions left structures behind.',
    'It is a park for walking and camping rather than for anything organised. There are marked trails through the formations, cabins and a campground, and at two thousand metres in open desert the night sky is exceptional and the nights are genuinely cold.'
  ],
  see: [
    { n: 'The formations',
      d: 'Rows of eroded rock columns standing out of the scrub, which is the whole park and is best in low light.' },
    { n: 'The trails',
      d: 'Several marked routes of one to three hours through and around the formations.' },
    { n: 'The film locations',
      d: 'Several marked, with a certain amount of surviving set dressing, which the park signs are happy to point out.' },
    { n: 'The night sky',
      d: 'Two thousand metres, dry air and no town within twenty kilometres, which makes this an exceptional dark site.' },
    { n: 'The camping',
      d: 'A campground and cabins run by the park, which is the way to do it given how far it is from anywhere.' },
    { n: 'The wildlife',
      d: 'Golden eagles, rattlesnakes and a resident population of mule deer, in a semi-desert that looks emptier than it is.' }
  ],
  when: 'October to April. Summer is hot in the day, and the nights are cold in every month.',
  stay: 'A night, which is what makes the trip worth it.',
  move: 'A car from Sombrerete, twenty minutes, or two and a half hours from Zacatecas.',
  eat: 'Nothing in the park. Sombrerete, which is itself a handsome colonial mining town worth an hour.'
},

'NVL-monterrey': {
  intro: [
    'Monterrey is the industrial capital of Mexico and the third largest metropolitan area, with around five and a half million people. It was built on steel, glass, cement and beer, and the families who built it are still named on half the institutions in the city. The business culture is distinct enough that the rest of Mexico has opinions about it.',
    'It sits in a bowl of limestone mountains, with the Cerro de la Silla, a saddle-shaped ridge, on the eastern side and the Sierra Madre coming in from the south. The result is that a city of this size has serious climbing, canyons and hiking within half an hour of the centre.',
    'The Paseo Santa Lucía, cut in 2007, is an artificial canal two and a half kilometres long running from the Macroplaza to the Fundidora park, with boats on it. The Fundidora is the former steelworks, kept with its blast furnaces standing, and is among the better pieces of industrial reuse anywhere.'
  ],
  see: [
    { n: 'Parque Fundidora',
      d: 'A steelworks that closed in 1986, kept with its furnaces and gantries and turned into a park, with a museum in the plant.' },
    { n: 'Paseo Santa Lucía',
      d: 'An artificial canal with boats linking the Macroplaza to Fundidora, lit at night and busy every evening.' },
    { n: 'MARCO',
      d: 'The contemporary art museum by Ricardo Legorreta, with an enormous dove on the roof and a courtyard that floods on the hour.' },
    { n: 'Cerro de la Silla',
      d: 'The saddle mountain, climbable in a long hard day, and visible from everywhere in the city.' },
    { n: 'Barrio Antiguo',
      d: 'The surviving colonial quarter, small, with the bars and live music.' },
    { n: 'Grutas de García',
      d: 'Forty minutes out, a cave system reached by cable car, with sixteen chambers and sea fossils in the rock.' }
  ],
  when: 'October to April. Summers here are brutally hot, over forty degrees, with very high humidity.',
  stay: 'Two nights.',
  move: 'International airport, or two hours from the US border at Laredo.',
  eat: 'Cabrito, kid roasted over coals, which is the dish of the north, and machaca for breakfast.'
},

'NVL-huasteca-canyon': {
  intro: [
    'The Cañón de la Huasteca is a limestone gorge inside the Cumbres de Monterrey national park, twenty minutes from the centre of the city, with walls rising three hundred metres from a dry riverbed that a road runs along. The folding in the rock is spectacular and visible from the car.',
    'It has hundreds of bolted sport climbing routes on walls of every angle, and because the approach is a few minutes from the road it is one of the most convenient serious climbing areas anywhere. The rock is sharp limestone and the routes run from easy slabs to long overhanging pitches.',
    'For non-climbers it is a drive, a walk and a set of viewpoints, with a rappel operation, bike trails and a certain amount of weekend picnic traffic. The heat in summer is severe and there is no shade on the canyon floor at all.'
  ],
  see: [
    { n: 'The walls',
      d: 'Three hundred metres of folded limestone on both sides of the road, which is visible without leaving the car.' },
    { n: 'The climbing',
      d: 'Hundreds of bolted routes, with the main sectors a few minutes from the parking. Bring your own gear or hire a guide.' },
    { n: 'La Virgen sector',
      d: 'The most popular wall, with a wide spread of grades and a short approach.' },
    { n: 'The riverbed',
      d: 'Dry most of the year and the main walking route, with the canyon narrowing as you go in.' },
    { n: 'The folding',
      d: 'The rock strata are bent through ninety degrees and more in places, which is a geology lesson at the roadside.' },
    { n: 'Chipinque',
      d: 'A separate section of the same park on the city side, with pine forest, trails and a road to a mirador.' }
  ],
  when: 'October to April. Summer temperatures on the canyon floor are dangerous and the rock is too hot to hold.',
  stay: 'A day.',
  move: 'Twenty minutes from central Monterrey by car to Santa Catarina and then into the canyon.',
  eat: 'Nothing inside. Santa Catarina at the entrance.'
},

'NVL-potrero-chico': {
  intro: [
    'El Potrero Chico is a limestone canyon outside Hidalgo, an hour from Monterrey, with around six hundred bolted routes including multi-pitch lines of up to twenty-three pitches and six hundred metres. It is among the best sport climbing areas in the world and the reason a great many climbers come to Mexico at all.',
    'The season runs from about November to March, which is when the rest of the northern hemisphere is frozen and this canyon is pleasant, so the campgrounds fill with an international crowd for four months and empty completely for the other eight.',
    'The classic is El Sendero Luminoso, fifteen pitches of mostly overhanging limestone, which Alex Honnold free soloed in 2014. There is also a great deal of single-pitch climbing on both sides of the canyon and a short approach from the road to almost all of it.'
  ],
  see: [
    { n: 'The multi-pitch walls',
      d: 'Time Wave Zero at twenty-three pitches, El Sendero Luminoso at fifteen, and several others of similar scale.' },
    { n: 'The single-pitch sectors',
      d: 'Dozens of them on both canyon walls, with approaches of a few minutes and grades across the full range.' },
    { n: 'The campgrounds',
      d: 'Several at the canyon mouth, basic and cheap, which is where the whole scene lives in season.' },
    { n: 'The canyon walk',
      d: 'A road and a path through the middle for non-climbers, with the walls closing in on both sides.' },
    { n: 'The season',
      d: 'November to March. Outside it the heat makes the rock unclimbable and the place is deserted.' },
    { n: 'Hidalgo',
      d: 'The town at the bottom, which supplies everything and where most of the climbers eat.' }
  ],
  when: 'November to March, which is the whole season. December and January are the busiest weeks.',
  stay: 'A week or more if you climb. A day otherwise.',
  move: 'An hour from Monterrey by car to Hidalgo, then a few minutes to the canyon.',
  eat: 'Taco stands in Hidalgo, and a couple of places at the campgrounds.'
},

'NVL-cola-de-caballo': {
  intro: [
    'The Cascada Cola de Caballo falls about twenty-five metres down a rock face in the Sierra Madre south of Monterrey, in a narrow wooded valley. The name means horse’s tail, which is a fair description of the shape when the flow is moderate.',
    'It has been a destination for Monterrey since the nineteenth century, and the approach is a paved path of about four hundred metres from the entrance, which can be walked, ridden on a horse or taken in a cart. That accessibility is why it is busy and why it suits families.',
    'The flow depends entirely on the season: after the summer rains it is a genuine waterfall, and by late spring it can be a trickle down a wet wall. The valley it sits in is part of the Cumbres de Monterrey national park and the drive up to it is through pine forest.'
  ],
  see: [
    { n: 'The fall',
      d: 'Twenty-five metres, viewed from a platform at the base and from a stair up one side.' },
    { n: 'The approach',
      d: 'Four hundred metres of paved path, with horses and carts available, which makes it genuinely accessible.' },
    { n: 'The upper path',
      d: 'Steps up the side of the fall to viewpoints above it, which most of the crowd does not do.' },
    { n: 'The valley',
      d: 'Villa de Santiago below, a pueblo mágico with a square and a lake, which pairs with the fall.' },
    { n: 'Presa Rodrigo Gómez',
      d: 'La Boca reservoir nearby, with boats and restaurants on the shore.' },
    { n: 'The flow',
      d: 'Check it before going. After the summer rains it is impressive; in April it may be almost nothing.' }
  ],
  when: 'September to December, after the rains, for the best flow. Weekdays for any quiet.',
  stay: 'Two hours.',
  move: 'Forty minutes from Monterrey by car via Villa de Santiago.',
  eat: 'In Villa de Santiago, which has good simple restaurants around its square.'
},

'NVL-parras': {
  intro: [
    'Parras de la Fuente is an oasis in the Coahuila desert, fed by springs, with walnut groves and vineyards in the middle of several hundred kilometres of very dry country. The contrast on the drive in is the first thing anyone notices.',
    'Casa Madero was founded in 1597 and is the oldest winery in the Americas, which it can document, and it is still making wine on the same site. The buildings are a hacienda of courtyards, chapels and cellars, and the tour is free and genuinely interesting rather than a sales exercise.',
    'The town itself has a square, several churches, a number of swimming pools fed by the springs, and the particular feeling of a place that has had water in a desert for four hundred years and has arranged itself entirely around that fact.'
  ],
  see: [
    { n: 'Casa Madero',
      d: 'From 1597, the oldest winery in the Americas, with free tours of the cellars and the hacienda buildings.' },
    { n: 'The springs',
      d: 'Several public pools and private ones at the hotels, fed directly from the ground, which is what the town is for.' },
    { n: 'Iglesia del Santo Madero',
      d: 'A small white chapel on a volcanic outcrop above the town, reached up a flight of steps, with the whole oasis below.' },
    { n: 'The walnut groves',
      d: 'Which supply much of Mexico, and the nogada sauce made from them that goes on chiles en nogada.' },
    { n: 'Estanque de la Luz',
      d: 'A nineteenth-century reservoir in the middle of town, now a park, with the water that irrigates the groves.' },
    { n: 'The August harvest festival',
      d: 'Which is when the whole town turns out and the wineries open everything.' }
  ],
  when: 'August for the harvest festival, autumn for the walnuts. The desert heat in summer is severe outside the oasis.',
  stay: 'A night.',
  move: 'Two and a half hours from Monterrey, or an hour and a half from Saltillo.',
  eat: 'Walnuts in everything, the Casa Madero wine, and cabrito as everywhere in the north.'
},

'NVL-cuatro-cienegas': {
  intro: [
    'Cuatro Ciénegas is a valley in the Chihuahuan desert with somewhere around three hundred spring-fed pools in it, called pozas, which are the remains of a sea that covered this ground and have been isolated ever since. The water is high in sulphates and almost without phosphorus, which is extremely unusual.',
    'What lives in them is the point. The valley holds around seventy species found nowhere else on earth, including fish, snails and turtles, and living stromatolites: layered structures built by cyanobacteria, which are the oldest form of life in the fossil record and are almost extinct as living organisms.',
    'NASA has funded research here because the chemistry is thought to resemble early Earth and possibly Mars. The valley is also drying: agricultural extraction has drained several pools entirely, and the ones that remain are under continuing pressure. Only a few are open to swim in.'
  ],
  see: [
    { n: 'Poza Azul',
      d: 'The classic one: a deep blue pool with a boardwalk around it, no swimming, which is the best place to see the colour.' },
    { n: 'Los Mezquites',
      d: 'A river pool where swimming is permitted, with stromatolites on the bottom you are asked not to stand on.' },
    { n: 'Las Playitas',
      d: 'Shallow warm pools in the open desert, with endemic fish visible from the edge.' },
    { n: 'The dunes',
      d: 'White gypsum dunes in the valley, formed from the evaporated sea, which look like snow from a distance.' },
    { n: 'The stromatolites',
      d: 'Living ones, which exist in only a handful of places worldwide. Do not touch, stand on or kick them.' },
    { n: 'The town',
      d: 'Cuatro Ciénegas itself, small and colonial, with a wine and candy tradition and a museum on the valley.' }
  ],
  when: 'October to April. Summer temperatures here reach the mid forties.',
  stay: 'Two nights.',
  move: 'Three hours from Monterrey or two from Saltillo by car. A vehicle is essential within the valley.',
  eat: 'In the town. The local sweets made from desert fruit are worth trying.'
},

'NVL-saltillo': {
  intro: [
    'Saltillo is the capital of Coahuila, at sixteen hundred metres, founded in 1577 and the oldest city in north-eastern Mexico. It is now a car manufacturing centre, and the colonial core sits among a city that is mostly industrial.',
    'The sarape, a woven blanket with a diamond pattern and a slit for the head, is named after this city, and the weaving tradition here goes back to the sixteenth century when Tlaxcalan families were resettled in the area. A handful of workshops still weave by hand on treadle looms.',
    'The Museo del Desierto is unexpectedly good: a serious natural history museum on the Chihuahuan desert, with a substantial palaeontology collection including dinosaurs excavated in Coahuila, which has produced some of the best late Cretaceous material in Mexico.'
  ],
  see: [
    { n: 'Museo del Desierto',
      d: 'On the Chihuahuan desert, its ecology and its fossils, with Coahuila dinosaurs including a locally found tyrannosaur relative.' },
    { n: 'The cathedral',
      d: 'Begun in 1745, Churrigueresque, with a facade of considerable quality for a city this far north.' },
    { n: 'The sarape workshops',
      d: 'A few still weaving by hand. The Museo del Sarape explains the technique and sells from the makers.' },
    { n: 'Plaza de Armas',
      d: 'With the cathedral and the government palace, and a mural of the state’s history inside the latter.' },
    { n: 'Museo de las Aves',
      d: 'Two thousand mounted birds, almost all Mexican species, which is a serious reference collection.' },
    { n: 'The pan de pulque',
      d: 'A local bread made with fermented agave sap, sold in the bakeries, which is better than the description.' }
  ],
  when: 'Year round. It is high enough to be cold in winter and has snow some years.',
  stay: 'A night.',
  move: 'An hour and a half from Monterrey by road.',
  eat: 'Pan de pulque, and the cabrito, which Saltillo contests with Monterrey.'
},

'NVL-grutas-garcia': {
  intro: [
    'The Grutas de García are in a limestone hill about forty minutes from Monterrey, reached by a cable car that climbs seven hundred metres up the side of it. The caves were found in 1843 by a priest and opened to visitors in 1927.',
    'There are sixteen chambers on the route, with a walk of about one and a half kilometres on paved paths and stairs. The formations are the usual stalactites, columns and flowstone, several of which have names, and the lighting is enthusiastic.',
    'The thing worth noticing is the fossils: the limestone was laid down on a sea floor around fifty to sixty million years ago, and there are marine shells visible in the walls of the passages, which is a more interesting fact about the cave than any of the named formations.'
  ],
  see: [
    { n: 'The cable car',
      d: 'Seven hundred metres up the hillside, with the plain behind, which is half the outing.' },
    { n: 'The sixteen chambers',
      d: 'On a lit paved route of about one and a half kilometres with a good deal of stair.' },
    { n: 'The sea fossils',
      d: 'Shells and corals in the passage walls, from when this rock was a sea floor, pointed out by the guides.' },
    { n: 'The Eighth Wonder',
      d: 'The largest chamber, with a column formation that the lighting makes the most of.' },
    { n: 'Villa de García',
      d: 'The town below, which has a reasonable square and a few places to eat.' },
    { n: 'The temperature',
      d: 'Constant inside and a relief in summer, which is when most people in Monterrey go.' }
  ],
  when: 'Daily. Weekdays for a small group; the weekend queues for the cable car can be long.',
  stay: 'Three hours including the cable car.',
  move: 'Forty minutes from Monterrey by car.',
  eat: 'Simple places in Villa de García at the bottom.'
},

'NVL-real-de-catorce-nl': {
  intro: [
    'Bustamante is a small town about an hour north of Monterrey at the foot of a limestone range, with a square, a church and a spring-fed canyon behind it. It is known in the region for two things: palm-fibre weaving and a very large cave.',
    'The Grutas de Bustamante are entered high on the mountainside, reached by a steep road and then a walk, and open into a single enormous chamber. It is less commercialised than García, the lighting is more restrained and the approach is more of an undertaking, which some people prefer.',
    'The canyon below the caves has a spring, a stream and walnut trees, and is where the town goes in summer. The palm weaving is done from the fibre of a local palm and produces mats, hats and baskets sold directly from the houses.'
  ],
  see: [
    { n: 'Grutas de Bustamante',
      d: 'One enormous chamber high on the mountainside, reached by a steep road and a walk, with restrained lighting.' },
    { n: 'The canyon',
      d: 'A spring-fed stream with walnut trees and pools, which is the town’s summer resort.' },
    { n: 'The palm weaving',
      d: 'Mats, hats and baskets from local palm fibre, sold from the houses rather than from shops.' },
    { n: 'The square',
      d: 'Small, shaded and almost entirely local, with a church and a few places to eat.' },
    { n: 'The pan de pulque',
      d: 'Bustamante bread, made with fermented agave sap, which is sold on the roadside and is the town’s other export.' },
    { n: 'The drive',
      d: 'North from Monterrey through flat desert with the range rising ahead, which is a good hour of road.' }
  ],
  when: 'October to April. Summer in the canyon is bearable because of the water; the drive is not.',
  stay: 'Half a day.',
  move: 'An hour and a quarter north of Monterrey by car.',
  eat: 'Pan de pulque, and simple food on the square.'
},

'CHI-copper-canyon': {
  intro: [
    'The Barrancas del Cobre are six connected canyons in the Sierra Tarahumara, which together cover around four times the area of the Grand Canyon and run deeper: Urique reaches about one thousand eight hundred and seventy-nine metres from rim to river.',
    'The climate changes with depth. The rim is pine forest at over two thousand metres with snow in winter; the canyon floors are subtropical and warm enough for citrus and sugar cane. People move between them seasonally, which the Rarámuri have done for centuries.',
    'The Rarámuri, who call themselves that and are often called Tarahumara, number around eighty-five thousand and many live in the canyons in dispersed settlements and in caves in the rock. They are known internationally for long-distance running, which was popularised by a book and which they had been doing without the attention for a long time.'
  ],
  see: [
    { n: 'The Divisadero rim',
      d: 'Where the railway stops and three canyons meet, with a viewpoint, a cable car and a zip line across the gorge.' },
    { n: 'Parque Aventura Barrancas',
      d: 'The cable car and the longest zip line circuit in the world, which is tourism and is also a very good way to see the scale.' },
    { n: 'Urique',
      d: 'The deepest canyon, with a town on the floor reached by a road that drops nearly two thousand metres in switchbacks.' },
    { n: 'Batopilas',
      d: 'A silver town on another canyon floor, warm all year, with a ruined hacienda and a mission church an hour further on.' },
    { n: 'The Rarámuri',
      d: 'Craft sold at the rim stops, and communities in the canyons that can be visited respectfully with local arrangement.' },
    { n: 'Cusárare and Basaseachi',
      d: 'Waterfalls on the plateau, the second of which is two hundred and forty-six metres.' }
  ],
  when: 'October to November and March to April. Winter brings snow to the rim; summer rains make the canyon roads difficult.',
  stay: 'Five nights minimum to do more than look over the edge.',
  move: 'The Chepe railway from Chihuahua or Los Mochis, or a car to Creel. The canyon floors need a four-wheel drive or a local driver.',
  eat: 'Simple. The lodges at Divisadero and Posada Barrancas feed their guests; elsewhere it is beans, tortillas and whatever is in season.'
},

'CHI-chepe-train': {
  intro: [
    'The Chihuahua al Pacífico runs six hundred and fifty-three kilometres from Chihuahua to Los Mochis on the Sea of Cortez, crossing the Sierra Madre Occidental through the Copper Canyon. It has thirty-seven bridges and eighty-six tunnels and climbs from sea level to two thousand four hundred metres.',
    'It took ninety years to build. The survey was done in the 1860s, construction started in 1898, and it was finished only in 1961, by which time it had defeated several companies and the Mexican government had taken it over. The engineering on the Temoris section, where the line turns back on itself three times, is the reason.',
    'There are two services: the Express, which is faster, air conditioned and has an open-air carriage, and the Regional, which is slower, cheaper and used by people who actually live along the line. The Regional is the better journey if you are not in a hurry.'
  ],
  see: [
    { n: 'The Temoris loop',
      d: 'Where the line climbs by turning back on itself three times in one valley, which you can see from the window.' },
    { n: 'El Lazo',
      d: 'A complete loop where the track crosses over itself, which is the other famous piece of the engineering.' },
    { n: 'Divisadero',
      d: 'A fifteen-minute stop at the canyon rim, which is nowhere near enough and is why people break the journey here.' },
    { n: 'The open carriage',
      d: 'On the Express, at the back, which is where everybody stands and where the photographs happen.' },
    { n: 'Bahuichivo',
      d: 'The stop for Cerocahui and the Urique canyon, which is where to get off for the deep canyon.' },
    { n: 'Breaking the journey',
      d: 'Doing it end to end in a day is a mistake. Two or three stops over four or five days is the trip.' }
  ],
  when: 'October to November and March to April. Book the Express ahead in high season; the Regional rarely needs it.',
  stay: 'Four to five days with stops.',
  move: 'Westbound from Chihuahua or eastbound from Los Mochis. Westbound gives better light through the canyon section.',
  eat: 'A dining car on the Express. The Regional has vendors at the stops, which is more interesting.'
},

'CHI-creel': {
  intro: [
    'Creel is a logging town at two thousand three hundred and forty metres on the canyon rim, with one main street, a railway station and a great deal of pine. It is the usual base for the Copper Canyon because it has the hotels, the tour operators and the bus connections that the smaller stops do not.',
    'It is also a Rarámuri town in the sense that a significant part of the population is Rarámuri and the craft sold here is made in the surrounding communities. The relationship between the town and those communities is not uncomplicated and the money does not always reach them.',
    'The country immediately around it is the attraction: rock formations in the Valle de los Monjes and Valle de las Ranas, where erosion has left columns and boulders in open grassland, a mission church at Cusárare with eighteenth-century paintings, a waterfall and a hot spring at the bottom of a canyon road.'
  ],
  see: [
    { n: 'Valle de los Monjes',
      d: 'Rock columns standing in grassland, which the Rarámuri call the valley of the erect penises and the signs do not.' },
    { n: 'Lago Arareko',
      d: 'A horseshoe lake in the pines a few kilometres out, with Rarámuri families selling baskets at the edge.' },
    { n: 'Cusárare',
      d: 'A mission church of 1741 with a cycle of paintings, and a thirty-metre waterfall a walk beyond it.' },
    { n: 'Recohuata hot springs',
      d: 'At the bottom of a canyon down a very steep road and then a path, which is a serious outing and is worth it.' },
    { n: 'The Rarámuri craft',
      d: 'Pine needle baskets, carved wooden dolls and woven belts, bought best directly from the makers at the sites.' },
    { n: 'The cold',
      d: 'It snows here. Winter nights go well below freezing and heating is a wood stove if there is any.' }
  ],
  when: 'October to November and March to April. Winter is cold and beautiful, summer is wet.',
  stay: 'Two nights.',
  move: 'On the Chepe line, or four hours by road from Chihuahua.',
  eat: 'Simple. The hotels on the main street do the best of it.'
},

'CHI-urique-batopilas': {
  intro: [
    'Urique and Batopilas are towns on the floors of two different canyons, each reached by a road that drops close to two thousand metres in a series of switchbacks cut into the canyon wall. The descent takes several hours and is the most alarming and most rewarding part of a Copper Canyon trip.',
    'Batopilas had one of the richest silver strikes in Mexico. An American named Alexander Shepherd, formerly the governor of Washington DC, ran it from the 1880s and built an aqueduct, a hydroelectric plant and a hacienda; the plant made Batopilas the second town in Mexico to have electric light. The hacienda is a ruin now.',
    'Both canyon floors are subtropical: citrus, mango and bougainvillea, warm all year while the rim above is under snow. Urique hosts the Caballo Blanco ultramarathon each March, which Rarámuri runners in sandals and skirts regularly win against an international field.'
  ],
  see: [
    { n: 'The descent',
      d: 'Switchbacks dropping nearly two thousand metres with no barrier on the outside, which is the journey and the hazard.' },
    { n: 'Hacienda San Miguel',
      d: 'Shepherd’s ruined estate outside Batopilas, roofless, overgrown, with the aqueduct still running past it.' },
    { n: 'Satevó',
      d: 'A mission church in the canyon an hour below Batopilas, enormous for its setting, with no record of who built it or when.' },
    { n: 'The Urique ultramarathon',
      d: 'Early March, eighty kilometres on the canyon trails, with Rarámuri runners and a field from everywhere.' },
    { n: 'The river',
      d: 'Swimmable in both canyons, with pools and beaches, which is the reason to stay a day rather than turn round.' },
    { n: 'The climate',
      d: 'Citrus and mango growing at the bottom while the rim is freezing, which is the fact that defines these canyons.' }
  ],
  when: 'October to April. The roads are impassable after heavy summer rain and the floors are hot in May and June.',
  stay: 'Two nights at the bottom, which is the minimum that justifies the drive.',
  move: 'A truck or a four-wheel drive from Creel or Bahuichivo. Local drivers run the route and know the road.',
  eat: 'Very simple, and whatever is grown locally, which at this altitude means fruit you will not get on the rim.'
},

'CHI-basaseachi': {
  intro: [
    'The Cascada de Basaseachi drops two hundred and forty-six metres in a single fall from the rim of the Candameña canyon, which makes it the second highest waterfall in Mexico after Piedra Volada a few kilometres away, and the highest that runs all year.',
    'It is in a national park of pine and oak forest at around two thousand metres, with viewpoints on the rim and a path down to the base that takes about two hours each way and drops most of the height of the fall. The pool at the bottom is cold and swimmable.',
    'The volume depends on the season. In the July to September rains it is thunderous; by May it is a thin ribbon down a wet wall. Piedra Volada, at four hundred and fifty-three metres, is the highest in Mexico but only flows during the rains and is reached on a much harder walk.'
  ],
  see: [
    { n: 'The rim viewpoints',
      d: 'Two of them, a short walk from the car park, with the fall head-on and the canyon beyond.' },
    { n: 'The path to the base',
      d: 'About two hours down and rather more back up, dropping into the canyon, ending at the plunge pool.' },
    { n: 'The pool',
      d: 'Cold, deep and swimmable, with the spray reaching you well before you arrive.' },
    { n: 'Piedra Volada',
      d: 'Four hundred and fifty-three metres, the highest in Mexico, a long walk away and seasonal only.' },
    { n: 'The forest',
      d: 'Pine and oak with trails, and a campground at the rim, which is the quiet way to do it.' },
    { n: 'Candameña canyon',
      d: 'Below the fall, with big-wall rock climbing that is almost entirely unexplored.' }
  ],
  when: 'July to October for full flow. October and November for flow and good weather together.',
  stay: 'A day, or a night at the campground.',
  move: 'A car from Creel in about three hours, or from Chihuahua in four and a half.',
  eat: 'A few simple places in Basaseachi village. Bring water for the walk.'
},

'CHI-paquime': {
  intro: [
    'Paquimé, at Casas Grandes in north-western Chihuahua, was a city of adobe built between about 1130 and 1450, at the junction of the Mesoamerican world and the Puebloan southwest. It had multi-storey apartment buildings, an underground water system, ball courts and T-shaped doorways that are a southwestern form rather than a Mexican one.',
    'What it traded was macaws and turquoise. Scarlet macaws were brought from the tropical lowlands more than a thousand kilometres south and bred here in adobe pens that have been excavated, with the feathers going north to the Puebloan communities. Shell, copper bells and turquoise moved in both directions.',
    'It was burned and abandoned around 1450. The site is a World Heritage listing and the museum beside it is one of the better ones in Mexico. The nearby village of Mata Ortiz has, since the 1970s, produced a ceramic tradition revived from Paquimé pottery by a man named Juan Quezada, and the work is now in major collections.'
  ],
  see: [
    { n: 'The adobe city',
      d: 'Walls standing to several metres with T-shaped doorways, walked on paths through the excavated blocks.' },
    { n: 'The macaw pens',
      d: 'Adobe breeding cages with stone plugs, excavated, where tropical birds were kept a thousand kilometres from their range.' },
    { n: 'The water system',
      d: 'Channels and reservoirs built under the city, which is sophisticated engineering for the time and place.' },
    { n: 'Museo de las Culturas del Norte',
      d: 'Half buried beside the site, with the pottery, the trade goods and a clear account of the connections north and south.' },
    { n: 'Mata Ortiz',
      d: 'Half an hour away, where around four hundred potters now make hand-coiled, hand-painted ware in the Paquimé manner.' },
    { n: 'The ball courts',
      d: 'In the Mesoamerican I-shape, which is one of the clearest signs of which direction the cultural influence ran.' }
  ],
  when: 'October to April. The summer here is very hot and the site has no shade.',
  stay: 'A day, with a night in Nuevo Casas Grandes.',
  move: 'A car, four hours from Chihuahua city. There is no practical public transport to Mata Ortiz.',
  eat: 'Nuevo Casas Grandes has the restaurants. The pottery villages have very little.'
},

'CHI-chihuahua-city': {
  intro: [
    'Chihuahua city is the state capital, a cattle and mining centre at fourteen hundred metres in high desert, founded in 1709. It is the eastern terminus of the Chepe railway and most people pass through it on the way to the canyon rather than stopping.',
    'What is worth stopping for is the Quinta Luz, the house Pancho Villa lived in, now a museum run by the army. It holds his death car, a 1919 Dodge with the bullet holes from the 1923 ambush still in it, along with his weapons, his saddles and a good deal of material on the northern division.',
    'Hidalgo was held and executed here in 1811, and the tower he was imprisoned in survives under the state government building. The cathedral on the main square took nearly a century to build and has a baroque front of good quality in the local pink stone.'
  ],
  see: [
    { n: 'Museo Histórico de la Revolución',
      d: 'Villa’s house, with the car he was shot in, his weapons and the papers of the División del Norte.' },
    { n: 'Hidalgo’s cell',
      d: 'The tower under the Palacio de Gobierno where he was held before his execution in 1811, with his writing on the wall.' },
    { n: 'The cathedral',
      d: 'Begun in 1725, finished in 1826, with a baroque front of twelve apostles in pink cantera.' },
    { n: 'Quinta Gameros',
      d: 'An art nouveau mansion of 1910 with original furniture by a Spanish designer, which is startling in this city.' },
    { n: 'Palacio de Gobierno murals',
      d: 'The state’s history in the courtyard, painted by Aarón Piña Mora, with the independence and revolution sections the strongest.' },
    { n: 'The Chepe station',
      d: 'Where the train west begins, which is why most visitors are here at all.' }
  ],
  when: 'October to April. Summers reach the high thirties and the winters are cold and dry.',
  stay: 'A night before the train.',
  move: 'An airport, or a long drive from anywhere. The train leaves early in the morning.',
  eat: 'Beef, which Chihuahua produces at scale and cooks simply, and the burritos, which here are a flour tortilla with one filling.'
},

'SON-el-pinacate': {
  intro: [
    'El Pinacate y Gran Desierto de Altar is a biosphere reserve of around seven hundred and fourteen thousand hectares where a volcanic shield field meets the largest active dune field in North America. It was listed by UNESCO in 2013 and it is one of the strangest landscapes in Mexico.',
    'The volcanic part has around four hundred cinder cones and ten enormous maar craters, which form when rising magma meets groundwater and explodes. El Elegante is one and a half kilometres across and a hundred and forty metres deep. The lava is black, the ground is black, and nothing grows on large parts of it.',
    'Apollo astronauts trained here in 1965 and 1970 because the crater field was the closest analogue to the lunar surface available on earth. The Tohono O’odham consider the area sacred and have used it for ceremony and for salt pilgrimages to the Gulf for a very long time.'
  ],
  see: [
    { n: 'Cráter El Elegante',
      d: 'A maar crater one and a half kilometres across, reached by a track and a short walk to the rim.' },
    { n: 'The Schuk Toak centre',
      d: 'The visitor centre at the northern entrance, with a good account of the volcanism and the O’odham connection.' },
    { n: 'Cerro Colorado',
      d: 'A red tuff cone with a crater, which is the other classic stop on the volcanic loop.' },
    { n: 'The dunes',
      d: 'The Gran Desierto de Altar, active and enormous, visible from the highway and crossed by nothing.' },
    { n: 'The night sky',
      d: 'Among the darkest accessible skies in North America, with no settlement for many kilometres in any direction.' },
    { n: 'The wildlife',
      d: 'Desert bighorn, pronghorn, and plants adapted to a place that gets almost no rain in some years.' }
  ],
  when: 'November to March. Summer temperatures here are lethal and the reserve advises against visiting then.',
  stay: 'A day, or a night at the primitive campground.',
  move: 'A car with high clearance from Puerto Peñasco, about an hour. Register at the entrance and carry far more water than you think.',
  eat: 'Nothing. There is no water, no fuel and no food in the reserve.'
},

'SON-bahia-kino': {
  intro: [
    'Bahía de Kino is a long beach on the Sea of Cortez with a small old village at one end and a strip of houses belonging mostly to Hermosillo families at the other. The water is warm, the sunsets are over the sea because the coast faces west, and very little happens.',
    'It is also the mainland base of the Comcaac, who are usually called the Seri, a people of a few hundred who were never missionised or conquered, kept their language, and lived nomadically on this coast and on Tiburón island until the twentieth century.',
    'Their ironwood carving is the thing most visitors encounter: animals and birds cut from desert ironwood and polished, which began as a craft for sale in the 1960s and became an art form. It is sold from the Comcaac village at Punta Chueca, half an hour north, which is where to buy it rather than from the shops.'
  ],
  see: [
    { n: 'The beach',
      d: 'Several kilometres of it, warm water, and sunsets over the sea, which on this coast is unusual.' },
    { n: 'Punta Chueca',
      d: 'The Comcaac village, where the ironwood carving and the basketry are made and sold directly.' },
    { n: 'Museo de los Seri',
      d: 'In Kino Viejo, on the Comcaac way of life, their language and their relationship with Tiburón island.' },
    { n: 'Isla Tiburón',
      d: 'The largest island in Mexico, Comcaac territory and a reserve, visited only with a permit and a community guide.' },
    { n: 'The birds',
      d: 'Estero Santa Cruz behind the village, with waders, herons and large numbers of wintering shorebirds.' },
    { n: 'The fishing',
      d: 'Pangas from the old village for the day, which is how most of Kino Viejo makes a living.' }
  ],
  when: 'November to April. The summer heat here is severe.',
  stay: 'Two nights.',
  move: 'An hour and a half from Hermosillo by road.',
  eat: 'Seafood in Kino Viejo, particularly the callo de hacha, a scallop that this stretch of coast is known for.'
},

'SON-alamos': {
  intro: [
    'Álamos is a silver town in the foothills of the Sierra Madre, founded after a strike in 1683, with cobbled streets, arcaded houses painted in pastels and iron window grilles. It is a long way from anywhere in southern Sonora and is the most complete colonial town in the state by a distance.',
    'The mines closed and the town emptied. In the late 1940s an American named William Levant Alcorn bought and restored a mansion, and a steady flow of North American buyers followed, restoring the houses and making Álamos a winter community. That is why the town looks as it does.',
    'It sits at the transition between the Sonoran desert and the tropical dry forest, which produces an unusual mix of species and makes it a well-known birding destination. The music festival in January, named for the opera singer Alfonso Ortiz Tirado, who was born here, brings a serious programme to a town of this size.'
  ],
  see: [
    { n: 'The plaza and church',
      d: 'La Purísima Concepción of 1786 on an arcaded square, with the bell tower and a quiet that is the town’s character.' },
    { n: 'Museo Costumbrista',
      d: 'On the square, on the mining century and the town’s rise and collapse.' },
    { n: 'The restored houses',
      d: 'Several open as hotels, with courtyards, fountains and the heavy doors that the colonial houses here all have.' },
    { n: 'The birding',
      d: 'Over four hundred species recorded in the area, in the transition forest, with local guides.' },
    { n: 'El Mirador',
      d: 'A hill above the town with the whole grid and the sierra behind it.' },
    { n: 'Festival Alfonso Ortiz Tirado',
      d: 'Late January, a week of classical and Mexican music in the church and the courtyards, which fills the town.' }
  ],
  when: 'November to March for the climate and the festival. Summer here is very hot.',
  stay: 'Two nights.',
  move: 'An hour from Navojoa, which is on the main highway and the bus routes.',
  eat: 'Simple Sonoran food and good beef. A few of the restored hotels do considerably better than that.'
},

'SON-puerto-penasco': {
  intro: [
    'Puerto Peñasco, which Arizonans call Rocky Point, is a fishing and resort town at the top of the Gulf of California, about four hours from Phoenix and sixty-five kilometres from the US border. That proximity is the whole economy.',
    'The upper Gulf has a tidal range of up to seven metres, which is among the largest anywhere, and at low tide the sea retreats several hundred metres and leaves tidepools over a rocky shelf. The tidepooling here is genuinely good and the tide tables are worth reading before planning a day.',
    'The upper Gulf is also where the vaquita lives, a small porpoise now reduced to perhaps a handful of individuals and functionally the most endangered marine mammal in the world. The totoaba fishery that kills them in gillnets is illegal and continues, and this is a subject people here have views on.'
  ],
  see: [
    { n: 'The tidepools',
      d: 'At Playa Las Conchas and Sandy Beach at low tide, over a rocky shelf, with a tidal range of several metres.' },
    { n: 'CEDO',
      d: 'An intercultural centre for the study of deserts and oceans, with a fin whale skeleton and genuinely good talks.' },
    { n: 'Sandy Beach',
      d: 'The long resort strip, where the condominiums and the weekend crowd are.' },
    { n: 'The old port',
      d: 'Working shrimp boats, a malecón and the fish market, which is where the town is actually itself.' },
    { n: 'El Pinacate',
      d: 'An hour north, with the craters and the dunes, which is the real reason to be in this corner of Sonora.' },
    { n: 'The vaquita',
      d: 'Explained at CEDO. You will not see one; almost nobody has. The story is worth knowing while you are in its range.' }
  ],
  when: 'October to April. Avoid American spring break in March unless that is what you came for.',
  stay: 'Two nights.',
  move: 'Four hours from Phoenix, or six from Hermosillo. Most visitors drive from the US.',
  eat: 'Shrimp, which the fleet lands here, at the old port rather than on the strip.'
},

'SON-san-carlos': {
  intro: [
    'San Carlos is a bay on the Sonoran coast under Tetakawi, a twin-peaked hill of volcanic rock that rises straight out of the shore and is the landmark for the whole stretch. The desert comes down to the sea here with no transition, so cactus grows within a few metres of the tide line.',
    'The water is clear and the diving is the best on the Sonoran coast: rocky reefs, seamounts, several wrecks, and in the warmer months whale sharks and mobula rays. Jacques Cousteau called the Sea of Cortez the aquarium of the world, which the local operators quote frequently and which is broadly fair.',
    'Catch 22 was filmed here in 1969, and the airstrip built for it is still in use. The town is small, largely built around a marina, and has a substantial North American retirement population.'
  ],
  see: [
    { n: 'Tetakawi',
      d: 'The twin-peaked volcanic hill over the bay, climbable in about two hours on a steep rough path.' },
    { n: 'The diving',
      d: 'Rocky reefs and several wrecks, with mobula rays in spring and whale sharks in the warmer months.' },
    { n: 'Playa Los Algodones',
      d: 'Dunes and white sand north of the marina, which was the main location for the 1969 film.' },
    { n: 'Bahía San Francisco',
      d: 'A quieter bay reached by boat or a rough track, with good snorkelling off the rocks.' },
    { n: 'The estuary',
      d: 'Behind the town, with herons, ibis and a kayak route through the mangrove.' },
    { n: 'Guaymas',
      d: 'The working port twenty minutes away, with a fish market and a considerably less polished character.' }
  ],
  when: 'October to May. Water temperatures peak in September and the summer air temperature is punishing.',
  stay: 'Three nights.',
  move: 'Twenty minutes from Guaymas, which has an airport, or six hours from the Arizona border.',
  eat: 'Seafood, and the Sonoran beef, which is the best in Mexico and is why the steak here is worth ordering.'
},

'SON-isla-tiburon': {
  intro: [
    'Tiburón is the largest island in Mexico at about twelve hundred square kilometres, separated from the mainland by a channel called the Infiernillo, the little hell, which has strong tidal currents. It is uninhabited, it is a reserve, and it is Comcaac territory.',
    'The Comcaac lived on and around it for centuries. In 1963 the Mexican government declared it a wildlife reserve and in 1975 recognised Comcaac title, and access is now controlled by the community, who issue permits and provide guides. Going without that arrangement is both illegal and a trespass.',
    'Bighorn sheep were introduced in 1975 and have done well enough that the community runs a limited and expensive hunt that funds a great deal else. Mule deer are native, the birdlife is substantial, and the desert vegetation is largely undisturbed because nobody has farmed or grazed it.'
  ],
  see: [
    { n: 'The permit process',
      d: 'Arranged through the Comcaac at Punta Chueca or El Desemboque, which is the only legitimate way on.' },
    { n: 'The Infiernillo channel',
      d: 'Between the island and the mainland, with eelgrass beds that the Comcaac harvested for grain, which is unique in the Americas.' },
    { n: 'The bighorn',
      d: 'Introduced in 1975 and now a managed population, which funds community projects through a limited hunt.' },
    { n: 'The desert',
      d: 'Ungrazed and unfarmed Sonoran desert, which is rare, with cardón, ocotillo and boojum.' },
    { n: 'The birds',
      d: 'Including large seabird colonies on the smaller islands nearby, notably Isla Alcatraz off Kino.' },
    { n: 'The Comcaac account',
      d: 'Guides from the community tell the island’s history from their side, which is the reason to go with them.' }
  ],
  when: 'November to April. The summer is dangerous here and the island has no water.',
  stay: 'A day trip from Punta Chueca, or longer with arrangement.',
  move: 'A panga from Punta Chueca with a Comcaac guide. Permits take time; arrange ahead.',
  eat: 'Nothing on the island. Carry everything, including all your water.'
},

'BCN-valle-guadalupe': {
  intro: [
    'The Valle de Guadalupe produces something around ninety per cent of Mexican wine. The valley is about twenty kilometres long, a hundred kilometres south of the US border, and the climate is Mediterranean with cool fog from the Pacific coming in at night, which is why the grapes work here.',
    'Wine was made here by the Dominicans from 1834 and then on a larger scale from 1905 by a community of Molokans, Russian pacifist dissenters who were given land by the Mexican government. Their cemetery and a few of their houses survive.',
    'What has happened since about 2005 is a boom. There are now something like a hundred and fifty wineries, many of them small, and a run of restaurants that draw people from San Diego for dinner. The architecture is a feature in itself: several of the wineries and hotels are serious contemporary buildings in the dust.'
  ],
  see: [
    { n: 'The wineries',
      d: 'Around a hundred and fifty. Book the small ones ahead; several take only a handful of visitors a day.' },
    { n: 'The restaurants',
      d: 'Several open-air places cooking over wood in the vineyards, which are the reason many people come at all.' },
    { n: 'The architecture',
      d: 'Encuentro Guadalupe, Bruma and several wineries, which are among the more interesting contemporary buildings in Mexico.' },
    { n: 'Museo de la Vid y el Vino',
      d: 'On the valley’s history including the Dominicans and the Molokans, which most visitors skip and should not.' },
    { n: 'The Molokan traces',
      d: 'A cemetery and a few wooden houses in Francisco Zarco, left by the Russian community who farmed here from 1905.' },
    { n: 'The harvest',
      d: 'Fiestas de la Vendimia in August, three weeks of dinners and events across the valley, which needs booking months ahead.' }
  ],
  when: 'August for the harvest festival, spring and autumn for the weather. Book restaurants and tastings in advance year round.',
  stay: 'Two nights.',
  move: 'An hour and a half from Tijuana, two from San Diego. A car is essential and a designated driver more so.',
  eat: 'This is half the reason. Wood-fired, local and outdoors, with Baja seafood and the valley’s own vegetables.'
},

'BCN-ensenada': {
  intro: [
    'Ensenada is a port on a wide bay ninety minutes south of the border, with a cruise terminal, a large fishing fleet and a working waterfront. It is the third largest city in Baja California and the gateway to the wine valley inland.',
    'The fish market on the harbour is where the fish taco as the world knows it is generally said to have been standardised: battered white fish, cabbage, crema and lime in a corn tortilla, sold from stands that have been there for decades. Several places claim the invention, which is unresolvable and not worth resolving.',
    'La Bufadora, half an hour down the coast, is a marine geyser where swell is forced into a sea cave and blown out through a vent, reaching twenty or thirty metres on a good day. It is reached along a gauntlet of souvenir stalls, which is part of the experience in the way that it usually is.'
  ],
  see: [
    { n: 'Mercado Negro',
      d: 'The fish market on the harbour, with the taco stands outside it, which is where to eat before anything else.' },
    { n: 'La Bufadora',
      d: 'A blowhole in a sea cave half an hour south, best on a big swell, approached through several hundred metres of stalls.' },
    { n: 'The wine valley',
      d: 'Valle de Guadalupe, half an hour inland, which is the main reason many people now come to Ensenada at all.' },
    { n: 'Riviera del Pacífico',
      d: 'A 1930 casino hotel, where the margarita may or may not have been invented, now a cultural centre with gardens.' },
    { n: 'The malecón',
      d: 'With the fishing fleet, a flag the size of a tennis court and the cruise ships at the end of it.' },
    { n: 'Papas and Beer',
      d: 'Which should be mentioned so that it can be avoided or sought out according to taste.' }
  ],
  when: 'Year round. The Pacific fog is common in summer mornings and the water is cold in every month.',
  stay: 'A night, usually en route to the valley.',
  move: 'An hour and a half from Tijuana on the coast toll road, which is a good drive.',
  eat: 'Fish tacos at the market, and the oysters and clams from the stands beside them.'
},

'BCN-isla-todos-santos': {
  intro: [
    'Isla Todos Santos is two small islands about twenty kilometres off Ensenada, and off the northern tip of the larger one is a reef that produces one of the biggest rideable waves in the world. It is called Killers, and on the right winter swell it has been surfed at well over twenty metres.',
    'The wave works because the Pacific floor rises abruptly from very deep water onto a shelf, focusing long-period north-west groundswell. It needs a storm in the Gulf of Alaska and the right direction, which happens a handful of times each winter and is forecast days in advance.',
    'For the rest of the year the islands are rock, sea lions, a lighthouse and some good diving in cold water. There is no habitation other than a fishing camp. Most visitors who come at all come on a boat from Ensenada to look at the swell or to dive.'
  ],
  see: [
    { n: 'Killers',
      d: 'The big-wave break off the northern island, surfed by tow-in and paddle crews a few times each winter.' },
    { n: 'The swell season',
      d: 'November to March. Watch the forecasts; the handful of days that work are known about well in advance.' },
    { n: 'The sea lions',
      d: 'A resident colony on the rocks, which is what most boat trips actually go to see.' },
    { n: 'The diving',
      d: 'Kelp forest, cold water and good visibility in autumn, with several operators running from Ensenada.' },
    { n: 'The lighthouse',
      d: 'On the southern island, with a fishing camp beside it and almost nothing else built.' },
    { n: 'Watching from a boat',
      d: 'On a big day the channel fills with boats. Charters go from Ensenada and sell out when the forecast firms up.' }
  ],
  when: 'November to March for the swell. Autumn for diving, when the water is at its clearest.',
  stay: 'A day trip from Ensenada.',
  move: 'A boat from Ensenada harbour, about an hour, chartered or on a dive trip.',
  eat: 'Nothing on the islands. Bring it, or eat at the market in Ensenada afterwards.'
},

'BCN-sierra-san-francisco': {
  intro: [
    'In the canyons of the Sierra de San Francisco, in the middle of the Baja peninsula, are several hundred rock art sites with paintings up to around seven thousand five hundred years old. The figures are human and animal, frequently life-size or larger, painted in red, black, white and ochre on overhangs high above the canyon floors.',
    'They are called the Great Murals, and they are among the most impressive rock art anywhere. The people who made them left no other record and had gone before the Spanish arrived; the Cochimí who lived here in the eighteenth century told the missionaries that a race of giants had painted them.',
    'Access is controlled. You register at San Ignacio, go with a licensed guide and mules, and camp in the canyons. The shortest trip is a long day to Cueva del Ratón; the proper one is three days into the Santa Teresa canyon, and it is one of the best things in Mexico.'
  ],
  see: [
    { n: 'Cueva Pintada',
      d: 'The largest site, a shelter about a hundred and fifty metres long covered in overlapping human and animal figures.' },
    { n: 'Cueva del Ratón',
      d: 'The accessible one, reached by vehicle and a short walk, which is the day-trip version.' },
    { n: 'The figures',
      d: 'Human forms in red and black, often divided vertically down the middle, with deer, bighorn, whales and rays.' },
    { n: 'The arrows',
      d: 'Several figures are painted with arrows through them, which nobody has satisfactorily explained.' },
    { n: 'The mule trip',
      d: 'Three days in and out of canyons on mule trails, camping, which is the only way to reach the major sites.' },
    { n: 'San Ignacio',
      d: 'A date palm oasis with a 1786 mission church, where the permits and guides are arranged.' }
  ],
  when: 'October to April. Summer in these canyons is dangerous.',
  stay: 'Three days for the full trip, a day for Cueva del Ratón.',
  move: 'Register at the INAH office in San Ignacio. Guides, mules and permits are compulsory and arranged there.',
  eat: 'Carried in and cooked by the guides, which is part of the arrangement.'
},

'BCN-mexicali': {
  intro: [
    'Mexicali is the capital of Baja California, on the US border opposite Calexico, in the Colorado river delta. It is hot: summer temperatures routinely pass forty-five degrees and have reached the low fifties, which is among the hottest inhabited places in Mexico.',
    'In the early twentieth century a US company developed the valley for cotton and brought in thousands of Chinese labourers, many of whom stayed. At one point the Chinese population outnumbered the Mexican, and the city has the largest Chinatown in Mexico, called La Chinesca, with tunnels under it that were used as housing and businesses.',
    'What came out of that is a Chinese-Mexican cuisine that exists nowhere else: dishes built on Cantonese technique with Mexican ingredients and Sonoran beef, served in several hundred restaurants. It is the main reason to stop in Mexicali and it is worth stopping for.'
  ],
  see: [
    { n: 'La Chinesca',
      d: 'The Chinatown, with a museum and guided visits to the tunnels beneath it, which housed businesses and people.' },
    { n: 'The Chinese restaurants',
      d: 'Several hundred. The style is specific to this city and bears no resemblance to Chinese food elsewhere in Mexico.' },
    { n: 'Museo Sol del Niño',
      d: 'A science museum in a former cotton mill, which is the best thing in the city for families.' },
    { n: 'Bosque de la Ciudad',
      d: 'A park and small zoo, which in a city this hot is a significant public amenity.' },
    { n: 'The Cañón de Guadalupe',
      d: 'Two hours south-west, palm canyons with hot springs in the Sierra de Juárez, reached on a rough track.' },
    { n: 'The heat',
      d: 'Plan around it. Between June and September the middle of the day is genuinely dangerous.' }
  ],
  when: 'November to March. The summer is extreme and there is no reason to be here in July.',
  stay: 'A night.',
  move: 'A land border crossing from Calexico, or two and a half hours from San Diego.',
  eat: 'Chinese-Mexican, which is the point. Also the machaca and the Sonoran beef.'
},

'BCN-san-felipe': {
  intro: [
    'San Felipe is a shrimping town on the upper Gulf of California, a couple of hours south of Mexicali, where the desert runs down to a bay with a tidal range of around six metres. At low tide the sea goes out several hundred metres and the boats sit on the mud.',
    'It was a quiet fishing village until American visitors began arriving in the 1950s, and it has a large seasonal population of retirees and off-road enthusiasts. The Baja 250 and other desert races run from here, which brings a very different crowd for a few weekends a year.',
    'It claims, along with Ensenada and several others, to have invented the fish taco. The claim is unresolvable. What is not in dispute is that the shrimp landed here are excellent and that the malecón is a pleasant place to eat them while the tide comes in.'
  ],
  see: [
    { n: 'The malecón',
      d: 'A seafront of restaurants and stalls with the Virgin on the hill above and the shrimp boats below.' },
    { n: 'The tide',
      d: 'Up to six metres, which transforms the bay twice a day and is worth timing a walk around.' },
    { n: 'Valle de los Gigantes',
      d: 'A cardón cactus forest south of town with individuals over fifteen metres, reached on a sand track.' },
    { n: 'The desert racing',
      d: 'Several events a year leaving from here, which fills the town and is extremely loud.' },
    { n: 'Puertecitos',
      d: 'An hour south, with hot springs in rock pools on the shore that are only usable at particular states of tide.' },
    { n: 'The shrimp',
      d: 'Landed here, sold on the malecón, and the reason to come as much as any of the above.' }
  ],
  when: 'October to April. The summer heat on the upper Gulf is severe.',
  stay: 'Two nights.',
  move: 'Two hours from Mexicali on a good road.',
  eat: 'Shrimp, clams and fish tacos on the malecón.'
},

'BCN-constitucion-1857': {
  intro: [
    'The Parque Nacional Constitución de 1857 is in the Sierra de Juárez at around seventeen hundred and fifty metres, with Jeffrey pine forest, granite outcrops and a lake called Laguna Hanson, which is shallow and sometimes dries out entirely in a drought year.',
    'It is a startling thing to find in Baja California: an hour and a half from the desert at either side there is a pine forest with snow in winter, campsites under the trees and air that is twenty degrees cooler than the coast. The granite boulders scattered through it give it the look of parts of the Sierra Nevada.',
    'There is almost no infrastructure. The access roads are gravel, there is no water supply, and the camping is basic. The Kumiai, the indigenous people of this range, have a community at San José de la Zorra nearby with a long basketry tradition.'
  ],
  see: [
    { n: 'Laguna Hanson',
      d: 'A shallow lake in the pines, with camping on the shore, which may be dry in a bad year.' },
    { n: 'The pine forest',
      d: 'Jeffrey pine at seventeen hundred metres, with granite boulders through it and snow most winters.' },
    { n: 'The granite',
      d: 'Weathered outcrops and boulder fields, some of them climbable, with very little traffic.' },
    { n: 'The night sky',
      d: 'Dark enough that the national observatory sits on the same range further south at San Pedro Mártir.' },
    { n: 'San José de la Zorra',
      d: 'A Kumiai community below the range, with basketry made from local plant fibre, sold directly.' },
    { n: 'The access',
      d: 'Gravel roads from either side. High clearance helps and in winter snow can close them.' }
  ],
  when: 'April to October for camping. Winter brings snow and the roads can be impassable.',
  stay: 'A night camping.',
  move: 'A car on gravel from Ojos Negros or from the Mexicali highway, about an hour and a half either way.',
  eat: 'Nothing in the park. Carry everything including water.'
},

'BCN-tijuana': {
  intro: [
    'Tijuana is the busiest land border crossing in the world, with somewhere around fifty million crossings a year at San Ysidro. The city has around two million people and a reputation formed almost entirely by what Americans came here to do during Prohibition and afterwards, which was not its own idea.',
    'The food scene has changed the conversation. Baja Med, which combines Mediterranean technique with Baja seafood and Mexican ingredients, was developed here from the 2000s, and the taco stands, the Caesar salad, which was invented at a hotel on Avenida Revolución in 1924, and the craft beer have given the city a reason to be visited rather than passed through.',
    'The border wall itself runs down to the Pacific at Playas de Tijuana, where it goes into the sea. On the Mexican side it is painted with murals and names, and families meet across it at Friendship Park. It is a sobering twenty minutes and it is where a visit to this city ought to include a walk.'
  ],
  see: [
    { n: 'Avenida Revolución',
      d: 'The historic strip, with Caesar’s where the salad was invented and still made at the table.' },
    { n: 'The food',
      d: 'Taco stands across the city, the Baja Med restaurants, and a craft beer scene that is the best in Mexico.' },
    { n: 'CECUT',
      d: 'The cultural centre, a concrete sphere and a museum of the Californias, which is the serious cultural institution here.' },
    { n: 'Pasaje Rodríguez',
      d: 'An arcade of galleries, bookshops and coffee that the city’s artists took over, which is the cultural centre of gravity.' },
    { n: 'Playas de Tijuana',
      d: 'Where the border fence runs into the Pacific, with murals, a lighthouse and Friendship Park beside it.' },
    { n: 'Mercado Hidalgo',
      d: 'For produce, chillies, and the Baja wine and olive oil sold from the stalls.' }
  ],
  when: 'Year round. Weekday crossings are faster in both directions.',
  stay: 'A night, or a long day from San Diego.',
  move: 'Walk across at San Ysidro or PedWest, or the cross-border bridge from San Diego airport. Rideshares work on both sides.',
  eat: 'Tacos at the stands, which is the honest answer, and then the Baja Med restaurants if you have an evening.'
},

'BCS-la-paz': {
  intro: [
    'La Paz is the capital of Baja California Sur, with around three hundred thousand people on a sheltered bay that faces north-west, which means the sunsets are over the water and the malecón fills every evening to watch them.',
    'Cortés sent an expedition here in 1535 and it failed, as did several others, because there was no water and the pearl beds that drew them were hard to work. The pearl industry did eventually take hold in the nineteenth century and then collapsed in the 1930s from disease.',
    'What the city is now is a base. Espíritu Santo island is an hour out by boat, whale sharks come into the bay from October to April and can be swum with under a permit system, and the sea lion colony at Los Islotes is one of the few places you can get in the water with them.'
  ],
  see: [
    { n: 'The malecón',
      d: 'Five kilometres of seafront with bronze sculptures, and the whole city on it at sunset.' },
    { n: 'Isla Espíritu Santo',
      d: 'An hour by boat, a World Heritage island of pink cliffs and turquoise bays, with the sea lions at the north end.' },
    { n: 'Whale sharks',
      d: 'In the bay from October to April, swum with under a strict permit system with certified operators only.' },
    { n: 'Playa Balandra',
      d: 'A shallow turquoise bay with a mushroom-shaped rock, with a daily visitor cap and timed entry since 2022.' },
    { n: 'Tecolote',
      d: 'The beach beyond Balandra, with palapas, and the view across to Espíritu Santo.' },
    { n: 'Museo de la Ballena',
      d: 'On the malecón, with full whale skeletons, which is a good primer before any boat trip.' }
  ],
  when: 'October to May. Whale sharks October to April, and the summer is very hot.',
  stay: 'Four nights.',
  move: 'An airport with domestic flights, or a ferry from Mazatlán and Topolobampo.',
  eat: 'Fish tacos, chocolate clams, and the almejas tatemadas, clams cooked over a fire on the beach.'
},

'BCS-espiritu-santo': {
  intro: [
    'Isla Espíritu Santo is about eighty square kilometres of volcanic rock north of La Paz, with cliffs of pink and ochre rhyolite dropping into water that is an improbable turquoise because of the white sand underneath. It is a World Heritage site and part of a protected area covering the whole Gulf island system.',
    'There is no development on it at all, which is deliberate: a plan to build a resort was defeated in the 1990s and the land was bought for conservation. Camping is permitted at designated beaches with a permit, and day trips run from La Paz.',
    'Los Islotes, two rocks off the northern tip, hold a California sea lion colony of several hundred animals. Snorkelling with them is the standard excursion and the juveniles are curious and come very close. The colony closes to visitors during the breeding season from about June to August.'
  ],
  see: [
    { n: 'Los Islotes',
      d: 'The sea lion colony, snorkelled with from a boat, where the young animals will swim up to you. Closed in breeding season.' },
    { n: 'Playa Ensenada Grande',
      d: 'Consistently named among the best beaches in Mexico, a horseshoe of white sand under pink cliffs.' },
    { n: 'The bays',
      d: 'A series of them down the western side, each with a beach and a canyon behind, reached only by boat.' },
    { n: 'Camping',
      d: 'Permitted at designated beaches with a permit, which is the way to see the island properly.' },
    { n: 'Kayaking',
      d: 'Multi-day trips along the island, which is the other way to do it, with the camps moving each night.' },
    { n: 'The permit',
      d: 'Required for everyone. Day operators handle it; independent visitors apply through the park office in La Paz.' }
  ],
  when: 'October to May. The sea lion colony shuts from roughly June to August and the summer heat is severe.',
  stay: 'A day trip, or two nights camping.',
  move: 'An hour by boat from the Tecolote beach or La Paz marina.',
  eat: 'Provided on day trips. Camping means carrying everything, including all water.'
},

'BCS-magdalena-bay': {
  intro: [
    'Bahía Magdalena is a complex of shallow lagoons behind barrier islands on the Pacific side of Baja California Sur, and from January to March it fills with grey whales. They have swum ten thousand kilometres from the Bering and Chukchi seas to calve in the warm shallow water, which is the longest migration of any mammal.',
    'What makes this different from whale watching anywhere else is the friendlies. Grey whale mothers bring their calves alongside the small boats, hold them there, and allow people to touch them. Nobody fully understands why a species that was hunted to near extinction in these same lagoons does this.',
    'The whaling here in the nineteenth century was so efficient and so brutal that the eastern grey was thought finished. It was protected in 1946, the lagoons became a sanctuary, and the population recovered to something near its original numbers, which is among the better conservation outcomes anywhere.'
  ],
  see: [
    { n: 'The friendlies',
      d: 'Mothers bringing calves to the boats to be touched, which happens here, at Ojo de Liebre and at San Ignacio and almost nowhere else.' },
    { n: 'The calving lagoons',
      d: 'Shallow, warm and salty, which is thought to help the calves float while they build blubber.' },
    { n: 'Puerto San Carlos',
      d: 'The main departure point, a small working town with modest hotels and the panga operators.' },
    { n: 'López Mateos',
      d: 'The other departure point, further north, usually with fewer boats on the water.' },
    { n: 'The mangroves',
      d: 'Behind the lagoons, with herons, ospreys and a substantial wader population.' },
    { n: 'Magdalena island',
      d: 'The barrier island, with dunes and a Pacific beach on the far side, reachable by boat.' }
  ],
  when: 'January to March, with February the peak. Outside that the whales are in the Arctic and there is very little here.',
  stay: 'Two nights.',
  move: 'A car or bus to Puerto San Carlos, about three hours from La Paz or an hour from Ciudad Constitución.',
  eat: 'Simple seafood in the town. The boat trips are three to four hours and usually include something.'
},

'BCS-todos-santos': {
  intro: [
    'Todos Santos is an oasis town on the Pacific side of the cape, an hour from Cabo San Lucas, where fresh water comes close enough to the surface to support mango, avocado and sugar cane in the middle of desert. The sugar mills closed in the 1950s when the spring failed, and the town emptied.',
    'The water came back in the 1980s and so did the town, this time with artists. There are now a substantial number of galleries, a good restaurant scene and a resident foreign population, and the town was given the pueblo mágico designation in 2006.',
    'The Hotel California on the main street is the subject of a persistent claim that it is the one in the song. The Eagles have denied it, the hotel has not pressed the point too hard since a legal dispute, and the merchandise continues to sell. The beaches either side of town have strong rips and are mostly for surfing rather than swimming.'
  ],
  see: [
    { n: 'The galleries',
      d: 'Several dozen in a town of a few thousand, concentrated on Topete and Legaspi, with a genuinely serious few among them.' },
    { n: 'The oasis',
      d: 'Palm groves below the town where the spring emerges, with mango and avocado and a path through them.' },
    { n: 'Playa Los Cerritos',
      d: 'Fifteen minutes south, the one beach here with a gentle break and safe swimming at one end, with schools and a bar.' },
    { n: 'Playa La Cachora',
      d: 'Walking distance from town, beautiful, dangerous to swim at, and a turtle release site in winter.' },
    { n: 'Hotel California',
      d: 'Not the one in the song, by the band’s own account, and a pleasant place for a drink regardless.' },
    { n: 'Sierra de la Laguna',
      d: 'The mountains behind, with a reserve and a two-day walk up to a meadow at eighteen hundred metres.' }
  ],
  when: 'November to April. Summer brings heat, humidity and the hurricane season.',
  stay: 'Three nights.',
  move: 'An hour from Cabo San Lucas or ninety minutes from La Paz on a good road.',
  eat: 'A strong restaurant scene for the size, and the fish tacos at the stands on the highway.'
},

'BCS-cabo-san-lucas': {
  intro: [
    'Cabo San Lucas is at the southern tip of the Baja peninsula, where the Pacific meets the Gulf of California. The granite arch at Land’s End, where the two bodies of water actually meet, is the image the whole resort is built on, and the point itself is a national marine park.',
    'It was a fishing village of a few hundred people until the road down the peninsula was completed in 1973. The marina, the hotels and the cruise terminal followed, and the town now runs on sportfishing, nightlife and the thirty or so hotels along the corridor to San José del Cabo.',
    'The Pacific side of the arch is Playa del Divorcio, which is unswimmable, and the Gulf side is Playa del Amor, which is calm. That difference, a hundred metres apart, is the whole geography of this cape in miniature, and people drown every year by getting it wrong.'
  ],
  see: [
    { n: 'El Arco',
      d: 'The granite arch at Land’s End, reached by water taxi from the marina, with sea lions on the rocks beside it.' },
    { n: 'Playa del Amor',
      d: 'On the Gulf side of the point, calm and swimmable, with good snorkelling off the rocks at one end.' },
    { n: 'The sportfishing',
      d: 'Marlin, sailfish and dorado, with a long-established tournament scene. The fleet leaves at dawn from the marina.' },
    { n: 'Whale watching',
      d: 'December to April, humpbacks and greys rounding the cape, visible from the boats and sometimes from the shore.' },
    { n: 'Playa Médano',
      d: 'The main town beach, swimmable, with the beach clubs and the full volume of what Cabo is.' },
    { n: 'The corridor',
      d: 'The thirty kilometres to San José, with the resorts, Chileno and Santa María beaches, and the best snorkelling on the cape.' }
  ],
  when: 'November to May. The hurricane season runs from June to November and this cape gets hit.',
  stay: 'Four nights.',
  move: 'An international airport at San José, forty-five minutes away.',
  eat: 'Expensive on the marina. Better and far cheaper at the taco stands inland from the waterfront.'
},

'BCS-san-jose-del-cabo': {
  intro: [
    'San José del Cabo is the older of the two Cabos and the quieter by a long way. It was a mission founded in 1730 and a farming town on an estuary, and it has a square, a church, a covered market and streets of single-storey buildings that have been restored rather than replaced.',
    'The Gallery District is the reason most people come: about a dozen galleries in a few blocks, with an art walk on Thursday evenings from November to June when the galleries open late, serve wine and put work out on the street. It is a genuine scene rather than a tourist device.',
    'The estuary behind the beach is a protected area where a freshwater stream meets the sea, with around two hundred bird species. The beach itself has a heavy shore break and a strong current and is not for swimming, which the signs say clearly and people ignore.'
  ],
  see: [
    { n: 'The Gallery District',
      d: 'Around a dozen galleries in a few blocks, with the Thursday art walk from November to June.' },
    { n: 'Plaza Mijares',
      d: 'The main square with the 1730 mission church, a bandstand and tables under the trees.' },
    { n: 'The estuary',
      d: 'A protected freshwater lagoon behind the beach, with about two hundred bird species and a path along it.' },
    { n: 'The Thursday art walk',
      d: 'Galleries open until nine, wine, music in the street, and the one evening the town is genuinely busy.' },
    { n: 'Playa Palmilla',
      d: 'Ten minutes west, a sheltered bay that is one of the very few safe swimming beaches on the cape.' },
    { n: 'The organic market',
      d: 'Saturday mornings from November to June, at a site outside town, which is where the local food scene gathers.' }
  ],
  when: 'November to May, which is also the art walk season.',
  stay: 'Three nights.',
  move: 'Fifteen minutes from the international airport, which makes it the easier of the two Cabos to arrive at.',
  eat: 'A considerably better restaurant scene than Cabo San Lucas, with several serious kitchens in the old town.'
},

'BCS-loreto': {
  intro: [
    'Loreto was the first permanent Spanish settlement in the Californias, founded as a Jesuit mission in 1697, and was the capital of the whole territory from there until 1777. The mission church still stands on the square, with an inscription over the door calling it the head and mother of the missions of upper and lower California.',
    'It is a small town of a few thousand people on the Gulf, with a malecón, a square and five islands offshore in a marine park covering about two hundred thousand hectares. Blue whales come into the Loreto channel between January and March, which is one of a handful of reliable places in the world to see the largest animal that has ever lived.',
    'Behind the town the Sierra de la Giganta rises steeply, with canyons, palm oases and the Misión San Javier an hour up a mountain road, which is the best preserved of the Baja missions and sits in a valley with a stone aqueduct and an olive tree planted in the eighteenth century.'
  ],
  see: [
    { n: 'Misión San Javier',
      d: 'An hour up a mountain road, finished in 1758, the best preserved mission in Baja, with its aqueduct and ancient olive.' },
    { n: 'The marine park',
      d: 'Five islands and the water around them, with Coronado the usual day trip for snorkelling and sea lions.' },
    { n: 'Blue whales',
      d: 'January to March in the channel, which is among the most reliable sightings of the species anywhere.' },
    { n: 'The mission church',
      d: 'From 1697 on the main square, with a small museum of the Jesuit period beside it.' },
    { n: 'Isla Coronado',
      d: 'A white sand spit and a volcanic cone, an hour by boat, with sea lions on the far side.' },
    { n: 'The sierra canyons',
      d: 'Tabor and others behind the town, with palm oases, rock art and walking.' }
  ],
  when: 'November to May. Blue whales January to March, and the summer is extremely hot.',
  stay: 'Four nights.',
  move: 'A small international airport, or five hours by road from La Paz.',
  eat: 'Chocolate clams, which are specific to this coast, and the fish from the pangas on the malecón.'
},

'BCS-mulege': {
  intro: [
    'Mulegé is a date palm oasis on a short river that reaches the Gulf, with a mission church of 1766 on a bluff above it and a prison that operated without walls or bars from 1907 until the 1970s, on the basis that there was nowhere to escape to.',
    'The river made it possible: fresh water in a peninsula that has almost none, which is why there has been a settlement here for a very long time and why the dates, mangoes and citrus grow. The village is small, shaded and considerably greener than anywhere for several hours in either direction.',
    'South of it is Bahía Concepción, which is the reason most people stop: forty kilometres of bays with turquoise water, white sand and desert mountains straight behind, where you can camp a few metres from the tide line for very little money.'
  ],
  see: [
    { n: 'Misión Santa Rosalía de Mulegé',
      d: 'From 1766 on a bluff over the palm grove, with a path up to it and the whole oasis below.' },
    { n: 'The palm grove',
      d: 'Date palms along the river, walkable, which is the green heart of the town.' },
    { n: 'Bahía Concepción',
      d: 'Forty kilometres of turquoise bays south of town, with beach camping at Santispac, El Coyote and several others.' },
    { n: 'The old prison',
      d: 'Which had no bars; prisoners worked in the town by day and returned at night. Now a small museum.' },
    { n: 'The cave paintings',
      d: 'In the Sierra de Guadalupe behind the town, reached with a guide, part of the same tradition as San Francisco.' },
    { n: 'Santa Rosalía',
      d: 'An hour north, a French copper-mining town with a prefabricated iron church attributed to Eiffel.' }
  ],
  when: 'November to April. Summer is very hot and the hurricane season can be serious on this coast.',
  stay: 'Three nights.',
  move: 'On Highway 1, seven hours from La Paz or ten from the border. A car is necessary.',
  eat: 'Dates from the oasis, clams from the bay, and the fish tacos in the village.'
},

'BCS-bahia-concepcion': {
  intro: [
    'Bahía Concepción is a bay about forty kilometres long and five wide on the Gulf side of Baja California Sur, sheltered by a peninsula, with a string of smaller bays along its western shore. The water is shallow, warm and the colour that photographs are accused of enhancing.',
    'What makes it unusual is that Highway 1 runs along the shore, so some of the best beaches in Mexico are directly accessible from a paved road, and you can park a vehicle on the sand and camp a few metres from the water for a small daily fee paid to whoever runs that beach.',
    'That has made it a fixture of the Baja road trip for fifty years, particularly for people driving down from the United States and Canada in winter with a camper. The infrastructure is minimal: a palapa, a pit toilet, sometimes a restaurant, often nothing.'
  ],
  see: [
    { n: 'Playa Santispac',
      d: 'The largest and busiest, with palapas, two restaurants and a hot spring at one end that appears at low tide.' },
    { n: 'Playa El Requesón',
      d: 'A sandbar connecting the beach to an island, which appears and disappears with the tide.' },
    { n: 'Playa Coyote',
      d: 'Quieter, with palapas and a long shallow entry, and a view down the whole bay.' },
    { n: 'Kayaking',
      d: 'The bay is sheltered enough for a beginner and the islands are reachable, which makes this one of the best paddles in Baja.' },
    { n: 'The clams',
      d: 'Chocolate clams dug from the sand at low tide, which local families will show you how to find.' },
    { n: 'The camping',
      d: 'Park on the sand, pay the daily fee, stay as long as you like. This is the way to do Bahía Concepción.' }
  ],
  when: 'November to April. The summer brings heat and the hurricane season; the bay is sheltered but not immune.',
  stay: 'Three nights at minimum; some people stay for months.',
  move: 'On Highway 1 between Mulegé and Loreto. A vehicle is essential.',
  eat: 'Two or three beach restaurants, and whatever you brought. Clams dug from the sand in front of you.'
},

'BCS-cabo-pulmo': {
  intro: [
    'Cabo Pulmo is the only hard coral reef on the North American Pacific coast and one of the oldest in the eastern Pacific, at around twenty thousand years. It sits in a bay on the east cape of Baja California Sur, reached down a dirt road, with a village of perhaps a hundred and fifty people beside it.',
    'By the mid-1990s the reef had been fished out. The community, who had been the fishermen, campaigned for protection and in 1995 the bay became a no-take national park. Enforcement was done largely by the villagers themselves. Over the following fifteen years fish biomass increased by more than four hundred per cent.',
    'That recovery is among the most successful marine protection outcomes recorded anywhere, and it is cited internationally. The reef now has large schools of jack, groupers over a metre, sharks and rays. A proposal to build a resort of thirty thousand rooms beside it was defeated in 2012 and the pressure has not gone away.'
  ],
  see: [
    { n: 'The reef',
      d: 'Eight fingers of hard coral in the bay, snorkelled or dived, with the main sites a few minutes out by panga.' },
    { n: 'El Vencedor',
      d: 'A wrecked tuna boat in shallow water, which is a straightforward dive and is thick with fish.' },
    { n: 'The jack school',
      d: 'A tornado of several thousand bigeye trevally that forms on the outer reefs, which is the sight people come for.' },
    { n: 'Bull sharks',
      d: 'Resident in the bay, seen regularly on the deeper sites, which is a consequence of the recovery rather than a worry.' },
    { n: 'Los Frailes',
      d: 'A bay just south with a sea lion colony and a beach, reached on the same dirt road.' },
    { n: 'The rules',
      d: 'No fishing, no anchoring, no touching, certified guides only. The community enforces this and has earned the right to.' }
  ],
  when: 'July to November for the warmest water and best visibility. The reef is diveable year round with a wetsuit.',
  stay: 'Three nights.',
  move: 'A dirt road from La Ribera or from Highway 1. High clearance helps and the road washes out after rain.',
  eat: 'Two or three small restaurants in the village. There is no shop to speak of; bring what you need.'
},

'BCS-sierra-la-laguna': {
  intro: [
    'The Sierra de la Laguna is a range at the southern end of the Baja peninsula that rises to just over two thousand metres, and at the top of it is an island of oak and pine forest surrounded on all sides by desert. It is a biosphere reserve and is unlike anything else in Baja.',
    'The isolation has produced endemism: around seven hundred plant species, of which a significant number are found nowhere else, and populations of birds and reptiles cut off from the mainland for a very long time. The reserve covers about a hundred and twelve thousand hectares.',
    'The classic walk is a crossing from La Burrera on the Pacific side to San Dionisio on the Gulf side, over two or three days, with a night camped in a high meadow called La Laguna, which was a lake until it drained in the nineteenth century. It is a serious walk and a guide is strongly advised.'
  ],
  see: [
    { n: 'La Laguna meadow',
      d: 'A grassy basin at around seventeen hundred metres that was a lake until it drained, ringed by pine and oak.' },
    { n: 'The crossing',
      d: 'Two or three days from La Burrera to San Dionisio, with the night at La Laguna, which is the full trip.' },
    { n: 'The oak forest',
      d: 'A relic woodland on top of a desert range, with species isolated here since the last glacial period.' },
    { n: 'Picacho de la Laguna',
      d: 'The high point at just over two thousand metres, a side trip from the meadow with the whole cape below.' },
    { n: 'The day version',
      d: 'From Santiago or from the Pacific side, up into the oak zone and back, which gets the transition without the commitment.' },
    { n: 'Sol de Mayo',
      d: 'A waterfall and pool in a canyon on the eastern flank near Santiago, which is a much easier outing.' }
  ],
  when: 'October to April. The summer rains from July to September make the trails dangerous and the rivers impassable.',
  stay: 'Three days for the crossing.',
  move: 'A car to the trailheads from Todos Santos or Santiago. Guides and mules are arranged in the villages.',
  eat: 'Carried. There is nothing on the mountain and the water needs treating.'
},

'GRO-acapulco': {
  intro: [
    'Acapulco was the Pacific terminus of the Manila galleon trade for two hundred and fifty years, with silver going west and Asian goods coming east, and the fort of San Diego was built to defend it. That history is almost invisible under what came next.',
    'What came next was the 1950s. Hollywood arrived, the bay filled with hotels, and for twenty years this was the most glamorous resort in the Americas. The Kennedys honeymooned here. It has had a long decline since, accelerated by drug violence from the late 2000s, and in October 2023 Hurricane Otis hit it as a category five with almost no warning and did catastrophic damage.',
    'The bay is still one of the most beautiful natural harbours anywhere and the city is rebuilding. The honest position for a visitor is that the situation changes and is worth checking, that the main tourist zones are policed, and that Acapulco is not what it was in either direction.'
  ],
  see: [
    { n: 'La Quebrada',
      d: 'Divers jumping thirty-five metres into a narrow inlet, timed to the swell, five times a day and once with torches.' },
    { n: 'Fuerte de San Diego',
      d: 'A pentagonal fort of 1617, rebuilt after an earthquake, with a good museum on the galleon trade.' },
    { n: 'The bay at night',
      d: 'From the Carretera Escénica, which is the view that made the city’s reputation and still works.' },
    { n: 'Isla La Roqueta',
      d: 'A short boat from Caleta, with calmer swimming and a submerged bronze Virgin that glass-bottom boats go over.' },
    { n: 'Playa Caleta',
      d: 'The old-town beach, sheltered, which is where Acapulco swam before the strip was built.' },
    { n: 'Pie de la Cuesta',
      d: 'Twenty minutes north, a sandbar between the ocean and a lagoon, with sunsets and waterskiing on the flat side.' }
  ],
  when: 'November to May. Check the current security advice before booking; it changes and local knowledge matters.',
  stay: 'Two nights.',
  move: 'An airport, or five hours by toll road from Mexico City.',
  eat: 'Ceviche and pescado a la talla, split and grilled over coals, which this coast does better than anywhere.'
},

'GRO-zihuatanejo': {
  intro: [
    'Zihuatanejo is a fishing town on a sheltered bay with four beaches around it, two hundred and forty kilometres north of Acapulco. Next to it is Ixtapa, a resort planned and built from nothing in the 1970s by the same agency that built Cancún, and the two are deliberately separate.',
    'That separation is why Zihuatanejo works. It has a working fish market on the beach, a town of narrow streets behind it, and a scale that the resort next door does not have. The bay is calm enough to swim in properly, which much of this coast is not.',
    'It is also, famously, where Andy Dufresne says he is going at the end of The Shawshank Redemption, which was never filmed here and which the town has nonetheless quietly accepted as a permanent reference.'
  ],
  see: [
    { n: 'Playa La Ropa',
      d: 'The best beach on the bay, a kilometre of sand with calm water and palapa restaurants along it.' },
    { n: 'Playa Las Gatas',
      d: 'Reached by boat across the bay, with a stone breakwater said to be pre-Hispanic, and the calmest water here.' },
    { n: 'The fish market',
      d: 'On the municipal beach at dawn, where the pangas land, which is the town being itself.' },
    { n: 'Museo Arqueológico',
      d: 'Small, on the waterfront, on the pre-Hispanic coast and the trade in purple dye from sea snails.' },
    { n: 'Barra de Potosí',
      d: 'Twenty minutes south, a lagoon and an enormous empty beach with enramadas and a great many birds.' },
    { n: 'Troncones',
      d: 'Half an hour north, the surf village, which is a different and quieter proposition.' }
  ],
  when: 'November to May. Sailfish and marlin are best from November to March.',
  stay: 'Four nights.',
  move: 'An airport at Ixtapa with domestic and some international flights.',
  eat: 'Tiritas, raw fish strips cured in lime and chilli, which are specific to this bay and are the thing to order.'
},

'GRO-troncones': {
  intro: [
    'Troncones is five kilometres of beach half an hour north of Zihuatanejo with a road running behind it, a few dozen small hotels and houses, no town centre to speak of and no high-rise. It was a fishing and coconut settlement until surfers began arriving in the 1990s.',
    'The surf is the main business: a right point break at the north end called Manzanillo Bay, a beach break along the middle, and a left at the river mouth. The point works best on a south swell from April to October, which is the opposite of most of Mexico’s season.',
    'Olive ridley turtles nest along this beach from August to December, and a local project collects and incubates the eggs and runs releases at sunset. There are also sea caves at the north end reachable at low tide and a tidepool worth timing a walk around.'
  ],
  see: [
    { n: 'Manzanillo Bay',
      d: 'A right point break at the north end, long and forgiving on a moderate swell, with a restaurant on the sand.' },
    { n: 'The beach break',
      d: 'Along the middle of the bay, which is where the schools teach and where the shore dump can be heavy.' },
    { n: 'The turtle releases',
      d: 'August to December at sunset, run by a local project, which you can take part in.' },
    { n: 'The sea caves',
      d: 'At the north end, reachable on foot at low tide, with a blowhole that works on a big swell.' },
    { n: 'The tidepools',
      d: 'Also at the north end, best at the bottom of a spring tide, with a good deal in them.' },
    { n: 'Majahua',
      d: 'The next bay north, quieter again, with a handful of places and almost nobody on the sand.' }
  ],
  when: 'April to October for the point break, November to May for the weather. The two do not entirely overlap.',
  stay: 'Four nights.',
  move: 'Half an hour from Ixtapa-Zihuatanejo airport by taxi.',
  eat: 'A handful of very good small restaurants for a place this size, and the fish at the beach palapas.'
},

'GRO-la-quebrada': {
  intro: [
    'The cliff divers at La Quebrada have been jumping since 1934, when local boys started doing it for coins. It is now a formal organisation with a union, a training programme and a strict apprenticeship, and the divers are professionals rather than daredevils.',
    'The jump is from thirty-five metres into an inlet that is about four metres deep at best and considerably less at worst. The diver has to wait for an incoming swell to fill the channel and commit roughly three seconds before it arrives, because that is how long the fall takes.',
    'There are five shows a day, the last of them after dark with the divers carrying lit torches, and one of them includes a dive from the shrine with a prayer first. It has been photographed so often that it is easy to be cynical about, and standing at the rail while somebody does it is not a cynical experience.'
  ],
  see: [
    { n: 'The dive',
      d: 'Thirty-five metres into a four-metre channel, timed to the swell, with the committing jump made before the water arrives.' },
    { n: 'The night dive',
      d: 'The last show, with the divers carrying flaming torches, which is the one worth staying for.' },
    { n: 'The shrine',
      d: 'A small Virgin of Guadalupe at the top, where the divers pray before the jump, which is not for the audience.' },
    { n: 'The viewing platform',
      d: 'A public terrace with a small fee, which is the straightforward way to watch.' },
    { n: 'La Perla',
      d: 'The restaurant and bar cut into the cliff opposite, where the view is better and the drinks cost accordingly.' },
    { n: 'The old town',
      d: 'La Quebrada is at the top of the original Acapulco, which is worth walking down through afterwards.' }
  ],
  when: 'Five shows a day, year round, with the last after dark. Arrive thirty minutes early for a place at the rail.',
  stay: 'An hour and a half.',
  move: 'A taxi from anywhere in Acapulco, or a steep walk up from the old town.',
  eat: 'La Perla above the inlet, or the seafood in the old town below.'
},

'GRO-pie-de-la-cuesta': {
  intro: [
    'Pie de la Cuesta is a sandbar north of Acapulco with the open Pacific on one side and the Laguna de Coyuca on the other, separated by a few hundred metres of coconut palms and a road. It is about twenty minutes from the city and is an entirely different proposition from it.',
    'The ocean side has very heavy surf and an undertow that makes swimming genuinely dangerous; people drown here. What it is for is watching the sunset from a hammock at one of the beach restaurants, which is what the whole strip is organised around.',
    'The lagoon side is flat water with mangrove channels, three islands and a great many birds, and is used for waterskiing and boat trips. Rambo II and several other films were shot on it, which the boatmen will mention.'
  ],
  see: [
    { n: 'The sunset',
      d: 'Over the Pacific from a hammock on the beach side, which is the entire reason this place exists as a destination.' },
    { n: 'Laguna de Coyuca',
      d: 'Flat water behind the bar, with mangrove channels, three islands and boat trips from the landings.' },
    { n: 'Isla de la Pájaros',
      d: 'A bird island in the lagoon with herons, egrets and cormorants, visited on the boat circuit.' },
    { n: 'Waterskiing',
      d: 'On the lagoon, which has been a thing here since the 1950s and has several long-established schools.' },
    { n: 'The surf',
      d: 'Heavy and dangerous for swimming, and worth watching from the sand. The undertow here kills people every year.' },
    { n: 'Barra de Coyuca',
      d: 'Where the lagoon meets the sea at the far end, which is quieter still and reached by boat.' }
  ],
  when: 'November to May. The sunset is the fixed point of the day whatever the season.',
  stay: 'An afternoon and evening, or a night.',
  move: 'Twenty-five minutes north of Acapulco by taxi or local bus.',
  eat: 'At the beach restaurants, which do fish and have the hammocks. The pescado a la talla is the thing.'
},

'GRO-barra-de-potosi': {
  intro: [
    'Barra de Potosí is a fishing village twenty minutes south of Zihuatanejo where a lagoon meets the sea at a sandbar, with an enormous empty beach running north from it and a hill called Cerro Guamilule at the end.',
    'The lagoon behind is shallow, mangrove-fringed and full of birds: herons, egrets, ibis, roseate spoonbills, with the numbers highest from November to March. Boatmen take visitors round it in flat-bottomed craft, and the birding is good enough that people come specifically for it.',
    'The village itself is a row of enramadas, palm-roofed restaurants on the sand, where families cook the fish their relatives caught that morning and hammocks are slung between the posts. It is about as uncomplicated as a Mexican beach day gets.'
  ],
  see: [
    { n: 'The enramadas',
      d: 'A row of palm-roofed restaurants on the sand with hammocks, where you spend the whole day for the price of lunch.' },
    { n: 'The lagoon',
      d: 'Boat trips through mangrove channels, with herons, ibis and spoonbills, best in the early morning.' },
    { n: 'The beach',
      d: 'Several kilometres north, largely empty, with heavy surf at the open end and calm water near the bar.' },
    { n: 'Cerro Guamilule',
      d: 'The hill at the end of the beach, climbable, with the lagoon and the whole bay below.' },
    { n: 'The birding',
      d: 'Over a hundred species recorded, with a local group running trips and a good deal of information available.' },
    { n: 'The turtle camp',
      d: 'Releases on the beach from August to December, run by villagers.' }
  ],
  when: 'November to March for the birds and the weather.',
  stay: 'A day from Zihuatanejo, or a night in one of the few small places.',
  move: 'Twenty-five minutes south of Zihuatanejo by car or colectivo to Los Achotes and then a taxi.',
  eat: 'At the enramadas: whole fish, ceviche and tiritas, with your feet in the sand.'
},

'GRO-grutas-juxtlahuaca': {
  intro: [
    'The Grutas de Juxtlahuaca in the Guerrero highlands contain Olmec cave paintings, and they are among the oldest known paintings in the Americas, dating to perhaps 1200 to 900 BC. Reaching them means walking more than a kilometre into the cave on an unlit route with a guide and a lamp.',
    'The main painting shows a large seated figure in an elaborate cape and headdress confronting a smaller one, in red, black, yellow and green, and it is extraordinarily well preserved because nothing has reached it. There is also a jaguar, a serpent and several other figures in the deeper chambers.',
    'The cave itself is substantial, with large chambers, formations and a resident bat population, and the walk in involves scrambling and some water. It is a committing visit rather than a show cave, which is why the paintings are in the condition they are.'
  ],
  see: [
    { n: 'The Olmec paintings',
      d: 'More than a kilometre inside: a cloaked figure confronting a smaller one, in four colours, around three thousand years old.' },
    { n: 'The jaguar',
      d: 'In a separate chamber, red, which is one of the clearest Olmec images of the animal anywhere.' },
    { n: 'The walk in',
      d: 'Over a kilometre on an unlit route with scrambling and some water, with a guide and lamps, which takes a couple of hours.' },
    { n: 'The chambers',
      d: 'Large, with formations and a bat colony, and the acoustics that long caves have.' },
    { n: 'The guides',
      d: 'From the local community, compulsory, and they hold the only lamps, which is the arrangement that protects the paintings.' },
    { n: 'The remoteness',
      d: 'This is deep in Guerrero. Check current advice before travelling and go with a reputable operator.' }
  ],
  when: 'Dry season, November to April. The cave floods in parts after heavy rain.',
  stay: 'Half a day at the cave.',
  move: 'A car from Chilpancingo, about an hour and a half, then a guide from the village at Colotlipa.',
  eat: 'Nothing. Bring water for the walk in.'
},

'GRO-xochipala': {
  intro: [
    'Xochipala is a small archaeological site on a hilltop in the Guerrero highlands with terraces, plazas and a ball court, occupied over a long period from around 1500 BC. It is not much visited and there is not a great deal standing.',
    'Its significance is in what was taken out of it. In the 1960s a distinctive style of ceramic figurine began appearing on the art market, attributed to Xochipala: small figures of extraordinary naturalism, seated, kneeling, with individual faces, quite unlike anything else from the period.',
    'Almost all of them were looted, so their context is lost and the dating is disputed, with proposals ranging across more than a thousand years. The site itself has been properly excavated only in part, and the figures are mostly in museums and private collections far from here.'
  ],
  see: [
    { n: 'The terraces',
      d: 'Cut into the hilltop over several levels, with plazas and the outline of a ball court.' },
    { n: 'The setting',
      d: 'A ridge in the Guerrero highlands with the valley below, which is as much of the appeal as the archaeology.' },
    { n: 'The figurine story',
      d: 'Explained on site: the style, the looting, and why the dating is still argued about.' },
    { n: 'The excavated sections',
      d: 'Partial, which is honest, and the site makes no attempt to pretend otherwise.' },
    { n: 'The emptiness',
      d: 'You will almost certainly be the only visitor, which in Mexico is less common than it used to be.' },
    { n: 'Chilpancingo',
      d: 'The state capital forty minutes away, which is the practical base.' }
  ],
  when: 'November to April for dry roads. Check current security advice for Guerrero before travelling.',
  stay: 'Two hours.',
  move: 'A car from Chilpancingo, about forty minutes on a rough road at the end.',
  eat: 'Nothing on site. Chilpancingo or Zumpango.'
},

'OAX-oaxaca-city': {
  intro: [
    'Oaxaca is at sixteen hundred metres in a valley surrounded by mountains, with a colonial centre of green cantera stone laid out on a grid in 1529, and it is generally held to be the best place to eat in Mexico. The state has sixteen recognised indigenous peoples and more linguistic diversity than any other in the country.',
    'The food is the first reason people come: seven moles, which is a tourist board number but not a false one, tlayudas, chapulines, quesillo, and a chocolate tradition that is ground to order in the mills on Mina street. The market food is as good as the restaurant food and considerably cheaper.',
    'The second reason is craft. The valley villages each have a specialism: black pottery at San Bartolo Coyotepec, carved and painted alebrijes at San Martín Tilcajete and Arrazola, weaving at Teotitlán, and the whole system is still working rather than preserved.'
  ],
  see: [
    { n: 'Santo Domingo',
      d: 'A Dominican church of 1575 with a gilded interior of carved plaster covering every surface, and a genealogy tree over the entrance.' },
    { n: 'Museo de las Culturas',
      d: 'In the Santo Domingo convent, with the gold from Tomb 7 at Monte Albán, which is the finest pre-Hispanic goldwork known.' },
    { n: 'The markets',
      d: 'Benito Juárez and 20 de Noviembre for food, and the Saturday Central de Abastos, which is enormous.' },
    { n: 'The mezcal',
      d: 'Tasting rooms across the centre, several of them serious, and the palenques in the villages an hour out.' },
    { n: 'Guelaguetza',
      d: 'The last two Mondays of July, regional dance from every part of the state, which needs tickets and a bed booked months ahead.' },
    { n: 'Day of the Dead',
      d: 'Observed here as seriously as anywhere, with comparsas in the streets and the cemeteries at Xoxocotlán and Atzompa.' }
  ],
  when: 'July for Guelaguetza, late October for Day of the Dead, both of which fill the city. The dry season runs November to May.',
  stay: 'Five nights.',
  move: 'An airport with domestic flights, or six hours from Mexico City by toll road.',
  eat: 'Tlayudas at night from a street grill, mole negro, chapulines, and the hot chocolate with pan de yema for breakfast.'
},

'OAX-monte-alban': {
  intro: [
    'Monte Albán sits on a ridge four hundred metres above the Oaxaca valley, and the first thing the Zapotec did around 500 BC was to level the top of the mountain, which involved moving an enormous quantity of rock by hand. The city was occupied for thirteen hundred years and at its height held perhaps twenty-five thousand people.',
    'The Main Plaza is about three hundred metres long with pyramids and platforms around it, and a building in the middle, Building J, set at an angle to everything else, arrowhead-shaped, which is usually read as an observatory.',
    'The Danzantes are the puzzle. More than three hundred carved stone slabs show naked male figures in contorted positions, originally interpreted as dancers and now generally read as sacrificed or mutilated captives, with glyphs that are among the earliest writing in Mesoamerica and are not yet deciphered.'
  ],
  see: [
    { n: 'The Main Plaza',
      d: 'Three hundred metres of levelled mountain top with pyramids on all sides, which is the single most impressive space at any Mexican site.' },
    { n: 'Los Danzantes',
      d: 'Over three hundred carved slabs of contorted figures, with early glyphs, now read as captives rather than dancers.' },
    { n: 'Building J',
      d: 'Arrowhead-shaped and set at an angle to the whole plaza, with carved conquest slabs and a probable astronomical alignment.' },
    { n: 'Tomb 7',
      d: 'Where Alfonso Caso found over five hundred Mixtec gold and jade objects in 1932, now in the city museum.' },
    { n: 'The ball court',
      d: 'With sloping sides and no stone rings, which is the Oaxacan form.' },
    { n: 'The view',
      d: 'The three arms of the valley from four hundred metres up, which is why the Zapotec chose this hill.' }
  ],
  when: 'Open daily. Go at opening; the plaza is completely exposed and the altitude makes the sun stronger than it feels.',
  stay: 'Three hours.',
  move: 'Twenty minutes from Oaxaca city by taxi or shuttle bus.',
  eat: 'A café at the site museum. Oaxaca for anything proper.'
},

'OAX-hierve-el-agua': {
  intro: [
    'Hierve el Agua means the water boils, which it does not: the springs here are cold and highly mineralised, and the bubbling is carbon dioxide coming out of solution. What the minerals have done over several thousand years is build two formations that look exactly like waterfalls turned to stone.',
    'The larger is about sixty metres high and the smaller about twelve, formed by calcium carbonate deposited as the water runs over the cliff edge, which is the same process that makes stalactites, done on the outside of a mountain.',
    'At the top are pools, some natural and some enlarged, on the lip of the cliff, with the valley dropping away beneath. The Zapotec built an irrigation system here over two thousand years ago using the same water, and the canals are still visible.'
  ],
  see: [
    { n: 'The infinity pools',
      d: 'On the cliff edge at the top, with the valley a long way below, which is the photograph everyone comes for.' },
    { n: 'The cascada grande',
      d: 'The sixty-metre petrified fall, best seen from the path that drops below it rather than from above.' },
    { n: 'The walk down',
      d: 'Thirty minutes to the base of the large formation and rather more back, which almost nobody does and which is the best part.' },
    { n: 'The Zapotec canals',
      d: 'Irrigation channels cut over two thousand years ago, still traceable along the terraces.' },
    { n: 'The mineral water',
      d: 'Cold, heavy with calcium and magnesium, and bubbling with carbon dioxide at the spring heads.' },
    { n: 'Mitla',
      d: 'Half an hour away, which is the obvious pairing, with mezcal palenques at Matatlán between them.' }
  ],
  when: 'Open daily, though access has been closed at times by disputes between the two communities that manage it. Check before going.',
  stay: 'Three hours.',
  move: 'An hour and a half from Oaxaca by car or colectivo via Mitla, with a rough last section.',
  eat: 'Comedores at the car park, simple and fine.'
},

'OAX-mitla': {
  intro: [
    'Mitla was a Zapotec religious centre that was still in use when the Spanish arrived, and it is unlike any other Mesoamerican site because the decoration is geometric rather than figurative. The walls are covered in stone mosaic: fourteen distinct fret patterns made from thousands of individually cut pieces, fitted without mortar.',
    'The Spanish built a church directly on top of one of the five groups, using the stone, which is why there is a sixteenth-century church with pre-Hispanic mosaic panels visible in its churchyard wall. The name comes from the Nahuatl for place of the dead, and the site was a burial place for Zapotec rulers.',
    'The tombs under the Columns Group are open and you can go down into them, which involves bending double in a cruciform chamber lined with the same fretwork. The town around the site also makes mezcal and weaves, and the market sells both.'
  ],
  see: [
    { n: 'The Columns Group',
      d: 'The best preserved, with the Hall of Columns and the patio behind it covered in fourteen different fret patterns.' },
    { n: 'The mosaic',
      d: 'Up to a hundred thousand cut stones in some panels, set without mortar, which is unique in Mesoamerica.' },
    { n: 'The tombs',
      d: 'Cruciform chambers under the main patios, entered by bending double, lined with the same geometric work.' },
    { n: 'The church group',
      d: 'Where San Pablo was built on the ruins using the stone, with original mosaic panels in the churchyard wall.' },
    { n: 'The museum',
      d: 'A small frissell collection in the town, and better interpretation at the site entrance.' },
    { n: 'Matatlán',
      d: 'Ten minutes away, the mezcal capital, with palenques along the road that take visitors.' }
  ],
  when: 'Open daily. Morning before the coaches from Oaxaca arrive.',
  stay: 'Two hours.',
  move: 'Forty-five minutes from Oaxaca by colectivo or car.',
  eat: 'Simple places in the town, and the mezcal at Matatlán on the way back.'
},

'OAX-tule-tree': {
  intro: [
    'El Árbol del Tule is a Montezuma cypress in the churchyard at Santa María del Tule with a trunk circumference of about forty-two metres and a diameter of over fourteen, which makes it the stoutest tree trunk in the world. It is around thirty-six metres tall.',
    'Its age is argued about. Estimates have ranged from one thousand two hundred to three thousand years and more; a figure of around two thousand is the usual compromise. A Zapotec legend has it planted by a priest of Ehecatl, the wind god, around fourteen hundred years ago.',
    'For a long time it was suggested that it might be several trees fused, which DNA testing has now ruled out: it is one organism. It is in poor health from the water table dropping and from traffic on the road beside it, and a conservation programme is keeping it going.'
  ],
  see: [
    { n: 'The trunk',
      d: 'Forty-two metres around, which you cannot photograph in one frame from anywhere, and which has to be walked around.' },
    { n: 'The shapes',
      d: 'Children will point out animals in the bark folds for a tip. The lion, the elephant and the crocodile are the standards.' },
    { n: 'The churchyard',
      d: 'A small walled enclosure with the tree in the middle, a church beside it and a modest entrance fee.' },
    { n: 'Two companion trees',
      d: 'Both substantial in their own right and ignored entirely because of what is standing next to them.' },
    { n: 'The market',
      d: 'On the square, with the usual craft and a good deal of food, which is better than it needs to be.' },
    { n: 'The conservation',
      d: 'Explained on the signs: the water table, the road traffic and what is being done about both.' }
  ],
  when: 'Open daily. Fifteen minutes is enough, which makes it a stop rather than a destination.',
  stay: 'Forty minutes.',
  move: 'Fifteen minutes from Oaxaca by colectivo, and on the way to Mitla and Hierve el Agua.',
  eat: 'Stalls and comedores on the square beside the tree.'
},

'OAX-teotitlan': {
  intro: [
    'Teotitlán del Valle is a Zapotec weaving village half an hour from Oaxaca where around two thousand of the five thousand inhabitants weave. The tradition predates the conquest; the treadle loom arrived with the Spanish in the sixteenth century and the designs have absorbed four centuries of outside influence since without losing their own.',
    'What distinguishes the serious workshops is natural dye. Cochineal, a scale insect farmed on nopal cactus, gives everything from pink to deep crimson depending on what it is mixed with; indigo gives blue; pomegranate, marigold and moss give yellows, greens and browns. A demonstration takes about twenty minutes and the colour change when lime juice hits crushed cochineal is genuinely startling.',
    'The village is organised around this. Families sell from their own houses, the prices reflect whether the dye is natural and the wool hand-spun, and a large rug takes months. Buying from a workshop rather than a shop in the city means the money goes to the person who made it.'
  ],
  see: [
    { n: 'A dye demonstration',
      d: 'Cochineal crushed and mixed, indigo fermented, and the wool carded and spun, done in most of the family workshops.' },
    { n: 'The looms',
      d: 'Treadle looms in the courtyards, with a large rug on the frame taking several months.' },
    { n: 'The market',
      d: 'Small, in the middle of the village, with the local food rather than craft.' },
    { n: 'The church',
      d: 'Built on a Zapotec temple, with carved pre-Hispanic stones visible in the walls and the churchyard.' },
    { n: 'The community museum',
      d: 'On weaving, Zapotec history and the village’s own account of itself.' },
    { n: 'Buying',
      d: 'Ask about the dye and the wool. A natural-dye handspun rug costs several times a commercial one and should.' }
  ],
  when: 'Year round. Weekday mornings for the workshops, when people are actually weaving.',
  stay: 'Three hours.',
  move: 'Thirty minutes from Oaxaca by colectivo or car.',
  eat: 'Several comedores in the village doing very good simple Zapotec food, including higaditos and amarillo.'
},

'OAX-puerto-escondido': {
  intro: [
    'Puerto Escondido is on the Oaxaca coast and it is known for one thing above all: Playa Zicatela, where a submarine canyon focuses Pacific groundswell into a beach break that is among the heaviest in the world. It is called the Mexican Pipeline and it is not a beginner’s wave.',
    'The town grew from a coffee port in the 1930s into a surf destination from the 1960s and has since become a full coastal town with several distinct parts: Zicatela for the surf and the nightlife, La Punta at its southern end for the slower wave and the hostels, and the old town and Playa Principal for the fishing boats.',
    'The bioluminescence in the Manialtepec lagoon is the other thing: on a dark night with no moon the water lights up blue when disturbed, which is caused by dinoflagellates and is best from May to around December. There are also turtle releases and whale watching in season.'
  ],
  see: [
    { n: 'Playa Zicatela',
      d: 'The Mexican Pipeline, a heavy barrelling beach break for experienced surfers only. Watching it is free and worthwhile.' },
    { n: 'La Punta',
      d: 'At the south end, a gentler left point, with the hostels, the sunset crowd and the beach bars.' },
    { n: 'Playa Carrizalillo',
      d: 'A small cove down a long flight of steps, which is the one beach here with safe swimming and a gentle learner wave.' },
    { n: 'Manialtepec bioluminescence',
      d: 'A lagoon twenty minutes west, on a moonless night, where the water lights up blue when you move through it.' },
    { n: 'Turtle releases',
      d: 'From about July to December on several beaches, run by local projects.' },
    { n: 'The old town',
      d: 'Above Playa Principal, where the fishing boats land and where the town is still a town.' }
  ],
  when: 'The big swell runs from April to October, which is also the rainy season. November to March is drier with smaller surf.',
  stay: 'Five nights.',
  move: 'A small airport with flights from Mexico City and Oaxaca, or a winding six-hour road from the city.',
  eat: 'Fish and ceviche everywhere, and an unexpectedly good international scene on Zicatela and at La Punta.'
},

'OAX-mazunte-zipolite': {
  intro: [
    'Until 1990 Mazunte had a turtle slaughterhouse. Olive ridley turtles were killed here in enormous numbers for meat, leather and oil, and when the trade was banned the village lost its entire economy overnight. What replaced it was a turtle research centre, a cosmetics cooperative making products from local plants, and tourism.',
    'That history is why the Centro Mexicano de la Tortuga is here, with all seven Mexican sea turtle species in tanks, and why the beaches on this stretch are among the most important nesting sites in the world. The arribadas at nearby Escobilla can bring hundreds of thousands of turtles ashore in a few nights.',
    'Zipolite, ten minutes along, is Mexico’s only legally nude beach, which it has been informally since the 1970s and formally since 2016. It is a long open stretch of sand with a strong undertow, a run of hammock places and a reputation for a particular kind of unhurried, not entirely sober holiday.'
  ],
  see: [
    { n: 'Centro Mexicano de la Tortuga',
      d: 'In Mazunte, with all seven Mexican sea turtle species, built on the site of the former slaughterhouse.' },
    { n: 'Punta Cometa',
      d: 'A headland between the two beaches, the southernmost point in Oaxaca, walked for sunset, which is the ritual here.' },
    { n: 'Zipolite',
      d: 'Mexico’s only legal nude beach, long and open, with a serious undertow and a flag system that should be respected.' },
    { n: 'San Agustinillo',
      d: 'Between the two, a single crescent of sand with calmer water and the best swimming of the three.' },
    { n: 'The cosmetics cooperative',
      d: 'Set up after the turtle ban, making soaps and oils from local plants, which is the village’s own answer to what happened.' },
    { n: 'The arribada',
      d: 'At Escobilla, an hour away, when hundreds of thousands of olive ridleys come ashore over a few nights, mostly between July and December.' }
  ],
  when: 'November to April for the weather. Turtle season is roughly July to December and overlaps with the rains.',
  stay: 'Four nights.',
  move: 'An hour from Huatulco airport, or ninety minutes from Puerto Escondido.',
  eat: 'Fish, fruit and a great many vegetarian options, which this stretch has had for forty years.'
},

'OAX-huatulco': {
  intro: [
    'Huatulco was planned. In 1984 the Mexican tourism agency selected nine bays on the Oaxaca coast and developed them under an environmental masterplan that set aside a large majority of the land as national park and restricted building heights and density.',
    'The result is unusual: a resort area with thirty-six beaches across nine bays, most of them undeveloped, with reefs in the sheltered corners and a national park covering about twelve thousand hectares of land and sea. Several of the bays are reachable only by boat.',
    'It is also, by design, less interesting than the rest of this coast if you want a town. La Crucecita, the service town built for it, is pleasant and entirely new. What Huatulco has instead is clean warm water, good snorkelling and a reliability that Puerto Escondido and Mazunte do not offer.'
  ],
  see: [
    { n: 'The nine bays',
      d: 'Best seen by boat over a day, with stops for snorkelling. Several have no road access at all.' },
    { n: 'Bahía Maguey and Órgano',
      d: 'Two of the most accessible, with calm water, palapas and reasonable snorkelling off the rocks.' },
    { n: 'Bahía Cacaluta',
      d: 'Undeveloped, heart-shaped, in the national park, reached by boat or a walk, and almost always empty.' },
    { n: 'The national park',
      d: 'Twelve thousand hectares of dry forest and sea, with trails, and a significant coral reef system offshore.' },
    { n: 'Copalita',
      d: 'An archaeological site at the river mouth with a ball court and a museum, occupied for around two thousand years.' },
    { n: 'The coffee fincas',
      d: 'In the hills above, where Pluma Hidalgo coffee is grown, with several estates taking visitors.' }
  ],
  when: 'November to April. The rains from June to October are heavy and this coast is in the hurricane belt.',
  stay: 'Four nights.',
  move: 'An international airport, which makes it the easy option on this coast.',
  eat: 'Seafood, and the Oaxacan food in La Crucecita, which is better than resort towns usually manage.'
},

'OAX-santa-maria-tonameca': {
  intro: [
    'San Agustinillo is a single crescent of sand about five hundred metres long between Mazunte and Zipolite, with a dozen or so small hotels along the road behind it and nothing else. It is the smallest of the three and the one with the best swimming.',
    'The beach has a protected middle section where a rock outcrop breaks the swell, which means you can actually get in the water, and breaks at either end for surfing. That combination is why families and surfers both end up here rather than at the neighbours.',
    'Like Mazunte it was a turtle fishing village until 1990 and had to find something else. What it found was a small scale of tourism that it has largely kept: no large hotels, no road beyond the beach, and a rule of thumb that the village decides what gets built.'
  ],
  see: [
    { n: 'The middle of the beach',
      d: 'Where a rock outcrop knocks down the swell, which is the safest swimming on this entire stretch of coast.' },
    { n: 'The breaks',
      d: 'At either end, moderate, which suits improving surfers rather than beginners or experts.' },
    { n: 'The turtle releases',
      d: 'From roughly July to December, run from the village, at sunset.' },
    { n: 'Punta Cometa',
      d: 'Twenty minutes’ walk towards Mazunte, which is the sunset point for the whole area.' },
    { n: 'The dolphins',
      d: 'Boat trips in the morning from the beach, with dolphins reliable and humpbacks in season from December to March.' },
    { n: 'The quiet',
      d: 'Which is the main argument for staying here rather than at either neighbour.' }
  ],
  when: 'November to April. The village is very quiet outside the December to January and Easter peaks.',
  stay: 'Four nights.',
  move: 'An hour from Huatulco airport.',
  eat: 'A handful of very good small restaurants for the size, with fish and Italian both represented.'
},

'OAX-santo-domingo-yanhuitlan': {
  intro: [
    'Yanhuitlán is a Dominican monastery in the Mixteca Alta, begun around 1550 and finished some thirty years later, and the scale of it is absurd for the village it stands in. The nave is sixty-five metres long with a vault over twenty-five metres high, built for an indigenous population that collapsed through epidemic within a generation of its completion.',
    'It stands on a pre-Hispanic platform, which was deliberate, and it was built with Mixtec labour under Dominican direction. The main retable has paintings by Andrés de Concha from the 1570s and is one of the earliest surviving in Mexico, restored over many years after the building was close to collapse.',
    'It is one of three great Dominican houses in the Mixteca, with Coixtlahuaca and Teposcolula, which together form a route that almost nobody drives. The 2017 earthquakes damaged all three and restoration has been slow.'
  ],
  see: [
    { n: 'The nave',
      d: 'Sixty-five metres long under a vault at twenty-five metres, with ribbed stone and almost no ornament.' },
    { n: 'The Andrés de Concha retable',
      d: 'From the 1570s, among the earliest surviving altarpieces in Mexico, restored over decades.' },
    { n: 'The platform',
      d: 'The monastery sits on a pre-Hispanic base, which was a deliberate statement and is visible from the approach.' },
    { n: 'The cloister',
      d: 'Two storeys with a well in the middle, and a museum of the Dominican mission in the upper range.' },
    { n: 'Teposcolula',
      d: 'Forty minutes away, with the largest open chapel in the Americas, a roofed space for preaching to crowds.' },
    { n: 'Coixtlahuaca',
      d: 'The third of the group, with a plateresque front, which completes the Mixteca route.' }
  ],
  when: 'Year round. Check opening before driving out; the hours are irregular and earthquake work can close sections.',
  stay: 'Two hours, or a day for all three.',
  move: 'An hour and a half from Oaxaca on the Nochixtlán road.',
  eat: 'Very little. Nochixtlán is the nearest town with restaurants.'
},

'OAX-san-jose-pacifico': {
  intro: [
    'San José del Pacífico is a village strung along the ridge road between Oaxaca and the coast at about two thousand five hundred metres, where the cloud forest sits in actual cloud for a good part of the year. The road passes through it and most people are on their way somewhere else.',
    'What makes it worth stopping is the position. The village is above the cloud layer much of the time, so you look down onto a floor of white with mountains coming out of it, and the sunsets from the cabins on the west side are exceptional.',
    'It has also been known since the 1960s for psilocybin mushrooms, which grow here in the rainy season and which the village neither advertises nor conceals. That is a part of why some people come and is entirely incidental to the walking, the temazcales and the pine forest.'
  ],
  see: [
    { n: 'The cloud layer',
      d: 'Looking down onto it from the cabins, with ridges coming out of the top, which is the thing to come for.' },
    { n: 'The sunsets',
      d: 'From the west-facing cabins and the viewpoint, over the sierra towards the coast.' },
    { n: 'The forest walks',
      d: 'Pine and oak cloud forest with marked trails from the village, cool and damp and full of bromeliads.' },
    { n: 'The temazcal',
      d: 'Several places run them, which at this altitude after a walk is a reasonable idea.' },
    { n: 'The drive',
      d: 'The road from Oaxaca to Pochutla, which is among the most spectacular and most nauseating in Mexico.' },
    { n: 'The cold',
      d: 'Two thousand five hundred metres. The cabins have fireplaces for a reason and the nights are genuinely cold.' }
  ],
  when: 'Year round. The cloud is most dramatic in the rainy season from June to October, which is also when it rains.',
  stay: 'A night, usually breaking the journey to the coast.',
  move: 'Three hours from Oaxaca on the Pochutla road, or three hours up from the coast.',
  eat: 'Simple mountain food in the village, and very good coffee.'
},

'OAX-pueblos-mancomunados': {
  intro: [
    'The Pueblos Mancomunados are eight Zapotec villages in the Sierra Norte above Oaxaca that hold their land in common and have run a shared tourism cooperative since the 1990s. Between them they manage around a hundred kilometres of marked trails, cabins in each village and a booking office in the city.',
    'The land runs from about two thousand to over three thousand two hundred metres, which means pine, oak and cloud forest, and it is one of the most biodiverse temperate forests in North America. The villages also run community forestry, which is a long-established and genuinely successful model.',
    'Walking between them with a local guide, staying in cabins and eating in the village comedores is the way it is designed to be done. It can be two days or a week, the guides are from the villages, and the money is distributed through the communal structure rather than to an operator.'
  ],
  see: [
    { n: 'The trail network',
      d: 'About a hundred kilometres between eight villages, marked, with guides from each community.' },
    { n: 'Cuajimoloyas',
      d: 'The highest village at around three thousand two hundred metres, with a mushroom festival in July and a long zip line.' },
    { n: 'Benito Juárez',
      d: 'With a viewpoint platform over the valley and an easy first-day walk to Cuajimoloyas.' },
    { n: 'Latuvi',
      d: 'Lower, warmer, on an old Zapotec trade route down towards the coast, which is a good second or third day.' },
    { n: 'The forest',
      d: 'Pine, oak, bromeliad and cloud forest across eighteen hundred metres of altitude, managed by the villages themselves.' },
    { n: 'The cabins',
      d: 'Basic, clean, with fireplaces, booked through the Expediciones Sierra Norte office in Oaxaca.' }
  ],
  when: 'October to May for the clearest weather. July for the mushroom festival at Cuajimoloyas, which is the wet season.',
  stay: 'Three days minimum, and a week is better.',
  move: 'Two hours from Oaxaca to the first village. Book through the cooperative office in the city.',
  eat: 'In the village comedores, which cook what the village grows and is better than that sounds.'
},

'OAX-santiago-apoala': {
  intro: [
    'Apoala is a village in a valley in the Mixteca Alta, reached down a long unpaved road, which Mixtec origin accounts name as the place where the first lords were born from a tree at the junction of two rivers. The Vindobonensis codex depicts it, and the valley is identifiable from the description.',
    'It is a canyon with vertical walls, a river running through it, a waterfall of about sixty metres, and a cave. The village of a few hundred people runs the whole operation itself: guides, cabins, a comedor, and a set of marked walks to the sites.',
    'Almost nobody goes. The road in is slow and rough, there are no hotels in the usual sense, and the village is three hours from Oaxaca city. That is what has kept it the way it is and is the reason to make the effort.'
  ],
  see: [
    { n: 'Cola de Serpiente',
      d: 'A waterfall of around sixty metres into the canyon, reached on a walk down the valley.' },
    { n: 'The two rivers',
      d: 'Where they meet, which is the point the Mixtec codices identify as the origin place of the lineages.' },
    { n: 'Cueva del Diablo',
      d: 'A cave in the canyon wall with a river running out of it, entered on a guided walk.' },
    { n: 'The canyon',
      d: 'Vertical walls of several hundred metres with the village at the bottom, which is the whole setting.' },
    { n: 'The community cabins',
      d: 'Basic, run by the village, with a comedor that cooks what is asked for in advance.' },
    { n: 'The codices',
      d: 'Worth reading about the Vindobonensis before going, because the valley is legible against it.' }
  ],
  when: 'November to April for the road, which becomes difficult after rain.',
  stay: 'Two nights.',
  move: 'Three hours from Oaxaca, the last hour unpaved. A high-clearance vehicle is sensible.',
  eat: 'The village comedor, which needs ordering ahead.'
},

'OAX-matatlan': {
  intro: [
    'Santiago Matatlán declares itself the world capital of mezcal on a sign at the entrance to the town, and the claim is broadly defensible: a very large share of certified Oaxacan mezcal comes from this municipality, and the road through it is lined with palenques.',
    'Mezcal is made from agave of any of several dozen species, roasted in a pit lined with hot stones for several days, which is where the smoke comes from, then crushed, fermented in open vats with wild yeast and distilled, often in clay. Tequila is a mezcal, made from one species by a different method, and the distinction is regional and legal.',
    'The palenques along the road will show you the pit, the tahona wheel that a horse pulls to crush the roasted agave, the fermentation vats and the stills, and then sell you what came out. The variation between producers is enormous and tasting at three in an afternoon is a commitment.'
  ],
  see: [
    { n: 'The roasting pit',
      d: 'A stone-lined hole with a fire in it, loaded with agave hearts and covered for three to five days, which is where the smoke comes from.' },
    { n: 'The tahona',
      d: 'A stone wheel pulled by a horse to crush the roasted agave, still used by the traditional producers.' },
    { n: 'The stills',
      d: 'Copper or clay. Clay distillation is older, slower and produces a distinctly different spirit.' },
    { n: 'The wild agaves',
      d: 'Tobalá, tepeztate, madrecuishe and others, several of which take fifteen or more years and are only harvested wild.' },
    { n: 'The tasting',
      d: 'Done neat, sipped, with orange and sal de gusano. Three palenques is enough for an afternoon.' },
    { n: 'The sustainability question',
      d: 'Worth asking about: the boom has put real pressure on wild agave populations and the better producers will discuss it.' }
  ],
  when: 'Year round. Weekdays, when the palenques are working rather than only selling.',
  stay: 'An afternoon.',
  move: 'Fifty minutes from Oaxaca, on the road to Mitla and Hierve el Agua. Take a driver.',
  eat: 'Simple comedores along the road. Eat before the tasting rather than after.'
},

'OAX-lagunas-chacahua': {
  intro: [
    'Lagunas de Chacahua is a national park of about fourteen thousand hectares west of Puerto Escondido, where a system of lagoons sits behind a sandbar with the Pacific on the other side. It has mangrove, crocodiles, a very large bird population and a village on the far side of the water.',
    'The village of Chacahua is one of several Afro-Mexican communities on this coast, descended from enslaved people brought to the region and from those who escaped. The Costa Chica of Oaxaca and Guerrero has a distinct Afro-Mexican culture that was formally recognised in the Mexican census only in 2015.',
    'Getting there involves a road to Zapotalito and then a boat across the lagoon, or a longer road round. The village has basic cabins, a long beach with a surf break, and a crocodile hatchery. On a moonless night the lagoon is bioluminescent.'
  ],
  see: [
    { n: 'The lagoon crossing',
      d: 'By boat from Zapotalito through mangrove channels, with birds and crocodiles on the way, which is the arrival.' },
    { n: 'The bioluminescence',
      d: 'On a dark night with no moon, in the lagoon, which is as good here as anywhere on this coast.' },
    { n: 'The beach',
      d: 'Several kilometres, with a left point break at one end and almost nobody on it.' },
    { n: 'The crocodile hatchery',
      d: 'Run by the community, which rears and releases, and which you can walk round.' },
    { n: 'The birds',
      d: 'Roseate spoonbills, herons, ibis and large numbers of migrants, best early in the morning from the boat.' },
    { n: 'The village',
      d: 'Afro-Mexican, small, with basic cabins and comedores, and a culture distinct from the rest of Oaxaca.' }
  ],
  when: 'November to April. The bioluminescence is best in the warmer months from about May to December.',
  stay: 'Two nights, which is what makes the journey worth it.',
  move: 'Ninety minutes from Puerto Escondido to Zapotalito, then a boat. Tours run as day trips but miss the point.',
  eat: 'Fish in the village comedores, cooked when you order it, which takes time.'
},

'CHP-palenque': {
  intro: [
    'Palenque is generally reckoned the finest Maya architecture anywhere: lighter, more refined and more inventive than the great cities of the Petén, with roofs carried on parallel vaults that let the builders open up the walls, and roof combs of carved lattice that have mostly fallen.',
    'In 1952 Alberto Ruz lifted a slab in the floor of the Temple of the Inscriptions and found a filled stairway. It took four seasons to clear, and at the bottom was the undisturbed tomb of K’inich Janaab’ Pakal, who ruled for sixty-eight years from 615, in a five-tonne sarcophagus with a carved lid and a jade mosaic mask.',
    'Only a fraction of the site is cleared. Something like a thousand structures are known and a few dozen are excavated; the rest is under the forest, which comes right to the edge of the plazas. Howler monkeys in the canopy over the Palace are part of the visit and are considerably louder than anyone expects.'
  ],
  see: [
    { n: 'Temple of the Inscriptions',
      d: 'Pakal’s funerary pyramid, with the second longest Maya glyphic text known on the panels at the top.' },
    { n: 'The Palace',
      d: 'A complex of courtyards and galleries with a four-storey tower, which may have been an observatory, and carved reliefs throughout.' },
    { n: 'The Cross Group',
      d: 'Three temples built by Pakal’s son, each with a carved panel inside laying out the dynastic and cosmological claim.' },
    { n: 'Temple XIII',
      d: 'Where the Red Queen was found in 1994, a woman buried in cinnabar with jade, probably Pakal’s wife.' },
    { n: 'The museum',
      d: 'A kilometre down the road, with the sarcophagus lid replica, the jade masks and the stucco heads.' },
    { n: 'The forest',
      d: 'The path through it between the site and the museum, past unexcavated mounds, waterfalls and howler monkeys.' }
  ],
  when: 'November to April. The humidity here is severe year round and the site opens at eight, which is when to be there.',
  stay: 'Four hours on site, with a night in the town or at one of the jungle places on the road.',
  move: 'An airport at Palenque town with limited flights, or five hours by road from San Cristóbal.',
  eat: 'In the town, which is functional. The places on the Cañada road are better.'
},

'CHP-san-cristobal': {
  intro: [
    'San Cristóbal de las Casas is at two thousand two hundred metres in a highland valley, founded in 1528, and it is named for Bartolomé de las Casas, the Dominican who spent his life arguing that indigenous people were human beings with rights, which was a contested proposition at the time.',
    'It is a Tzotzil and Tzeltal city as much as a mestizo one. The markets are indigenous, the languages are spoken everywhere, and the relationship between the highland communities and the city has a long and difficult history that the 1994 Zapatista uprising, which took this city for several days, brought to international attention.',
    'The town itself is colonnaded, painted, and cold at night. It has an unusual concentration of amber, which is mined in the hills nearby and worked here, and a good deal of textile from the surrounding villages, each of which has its own identifiable patterns and colours.'
  ],
  see: [
    { n: 'Templo de Santo Domingo',
      d: 'A baroque front of pink stone carved like a wedding cake, with the craft market filling the atrium in front of it.' },
    { n: 'Na Bolom',
      d: 'The house of Frans and Trudi Blom, who documented the Lacandón from the 1940s, kept as a museum and guesthouse.' },
    { n: 'The amber museum',
      d: 'In a former convent, on Chiapas amber, how to tell it from plastic, and the insects trapped in it.' },
    { n: 'The textile museum',
      d: 'Above Santo Domingo, with weaving from across the highlands and a clear account of what the patterns mean.' },
    { n: 'The markets',
      d: 'The municipal market for food, and the Santo Domingo atrium for textile, where the village cooperatives sell directly.' },
    { n: 'The villages',
      d: 'Chamula and Zinacantán, half an hour out, which should be visited with a guide who explains the protocols.' }
  ],
  when: 'Year round. It is cold at night in every month and the rains run June to October.',
  stay: 'Four nights.',
  move: 'An airport at Tuxtla, an hour away. Five hours from Palenque by road.',
  eat: 'A disproportionately good food scene, with Chiapas coffee, tamales and the local cheese and cured meats.'
},

'CHP-sumidero': {
  intro: [
    'The Cañón del Sumidero is a gorge on the Grijalva river with walls rising up to a thousand metres above the water, cut through limestone over several million years as the land rose and the river kept its course. It is the emblem of Chiapas and appears on the state coat of arms.',
    'The story attached to it is that in 1532 several hundred Chiapanecos, rather than submit to the Spanish, threw themselves from the rim. Whether that happened as described is disputed, and the account comes from a colonial chronicler, but it has become part of how the state understands itself.',
    'The boat trip runs about thirty-five kilometres from Chiapa de Corzo to the Chicoasén dam and back, in an open launch at speed, and takes two to three hours. There are crocodiles on the banks, spider monkeys in the trees and a mineral-stained formation on the wall that looks exactly like a Christmas tree.'
  ],
  see: [
    { n: 'The boat trip',
      d: 'Two to three hours from Chiapa de Corzo through the full length of the gorge to the dam and back.' },
    { n: 'The Christmas tree',
      d: 'A moss and mineral formation on the canyon wall fed by a seasonal waterfall, which is exactly what it is called.' },
    { n: 'The crocodiles',
      d: 'American crocodiles on the banks, large, visible from the boat, and the guides know where they lie.' },
    { n: 'The miradors',
      d: 'Five viewpoints on the rim road from Tuxtla, which give the height that the boat trip cannot.' },
    { n: 'Chiapa de Corzo',
      d: 'The town the boats leave from, with a sixteenth-century brick fountain shaped like the Spanish crown.' },
    { n: 'The rubbish',
      d: 'Worth knowing about: the Grijalva carries a great deal of waste and the boom at the dam collects it. The state and the boatmen both discuss it.' }
  ],
  when: 'November to May. The water is higher after the rains, which makes the trip faster and the falls fuller.',
  stay: 'Half a day.',
  move: 'Boats from Chiapa de Corzo, fifteen minutes from Tuxtla Gutiérrez, or an hour from San Cristóbal.',
  eat: 'In Chiapa de Corzo, which does pepita con tasajo and a very good cochito horneado.'
},

'CHP-agua-azul': {
  intro: [
    'Agua Azul is a series of cascades and travertine terraces on the Xanil river, running for several kilometres through forest on the road between Palenque and Ocosingo. The blue comes from dissolved calcium carbonate, which also builds the terraces as it precipitates out.',
    'In the dry season from about November to May the water is the colour the name promises. After heavy rain it runs brown with sediment and the terraces are submerged, which is a different and still impressive sight but is not what people have come for.',
    'There are designated swimming areas and a great many that are not, and the current between the terraces is stronger than it looks. People drown here. The site is run by the local ejido with a toll on the access road, which is a long-standing arrangement and occasionally a disputed one.'
  ],
  see: [
    { n: 'The main terraces',
      d: 'A kilometre of cascades with a path alongside, which is the section everybody sees.' },
    { n: 'The upper river',
      d: 'Beyond the last stalls, a walk of twenty minutes or more, where the terraces continue and the crowd does not.' },
    { n: 'The swimming',
      d: 'Only in the marked areas. The current between terraces is deceptive and there are drownings most years.' },
    { n: 'The colour',
      d: 'Dependent entirely on the season. Check recent reports before driving out in the rainy months.' },
    { n: 'Misol-Ha',
      d: 'A single thirty-five metre fall on the same road closer to Palenque, with a path behind the curtain.' },
    { n: 'The stalls',
      d: 'Tzeltal families selling food and craft along the path, which is the ejido’s income from the site.' }
  ],
  when: 'November to May for the blue water. The road from Palenque passes both this and Misol-Ha.',
  stay: 'Three hours, usually as part of the Palenque to San Cristóbal journey.',
  move: 'On the road between Palenque and Ocosingo, about an hour and a half from Palenque.',
  eat: 'Comedores at the site doing fried fish and tamales.'
},

'CHP-montebello': {
  intro: [
    'The Lagunas de Montebello are around sixty lakes in pine and oak forest on the Guatemalan border at about fifteen hundred metres, and the reason people come is that they are different colours: emerald, turquoise, deep blue, almost black, depending on the minerals and the depth of each.',
    'They sit in limestone, so most of them are sinkholes that filled, and the differing chemistry of each basin produces the differing colour. It was made a national park in 1959, one of the first in Mexico, and covers about six thousand hectares.',
    'Access is straightforward to the main group, with roads and viewpoints, and less so to the rest. Several lakes are run by local cooperatives offering rafts, kayaks and rope bridges. It is at altitude and the mornings are cold and frequently misty, which suits the setting.'
  ],
  see: [
    { n: 'Cinco Lagos',
      d: 'A viewpoint over five lakes of different colours at once, which is the photograph the park is known for.' },
    { n: 'Laguna Pojoj',
      d: 'With a wooded island in the middle, reached on a raft punted by the cooperative that runs it.' },
    { n: 'Laguna Montebello',
      d: 'The largest and most accessible, with a road to the shore and places to swim.' },
    { n: 'Laguna Bosque Azul',
      d: 'With a cave and a natural arch nearby, and horses available.' },
    { n: 'The border',
      d: 'Several lakes straddle it. The Guatemalan side has its own park and the frontier is barely marked.' },
    { n: 'El Chiflón',
      d: 'An hour away, with the hundred and twenty metre fall, which pairs with this for a two-day trip from San Cristóbal.' }
  ],
  when: 'November to April. The colours are strongest in sunlight, and the mornings are often misty.',
  stay: 'A day, or a night at Tziscao on the lake.',
  move: 'Two and a half hours from San Cristóbal, or forty minutes from Comitán.',
  eat: 'Comedores at the main lakes, simple, with lake fish.'
},

'CHP-chiflon': {
  intro: [
    'El Chiflón is a series of five waterfalls on the San Vicente river near Comitán, of which the largest, the Velo de Novia, drops about a hundred and twenty metres into a pool so intensely blue-green that photographs of it are routinely accused of enhancement.',
    'The colour is the same travertine chemistry as Agua Azul: calcium carbonate dissolved in the water, which scatters light and also builds the terraces and the mineral curtains on the rock. The spray from the big fall reaches the path and in the afternoon makes a permanent rainbow.',
    'A paved path with steps runs up past all five falls, which takes about forty minutes each way at a reasonable pace, and there is a zip line circuit across the gorge. The site is run by two neighbouring ejidos with separate entrances, which is the usual arrangement in Chiapas.'
  ],
  see: [
    { n: 'Velo de Novia',
      d: 'A hundred and twenty metres into a blue pool, with a viewing platform in the spray and a rainbow most afternoons.' },
    { n: 'The path',
      d: 'Paved steps past all five falls, about forty minutes up, with the bigger ones at the top.' },
    { n: 'The swimming',
      d: 'In the lower pools, which are calm and where most families stay.' },
    { n: 'The zip lines',
      d: 'A circuit of several lines across the gorge and past the main fall, which is the standard addition.' },
    { n: 'The colour',
      d: 'Strongest in the dry season. After rain it browns up as at Agua Azul.' },
    { n: 'Montebello',
      d: 'An hour away, which makes the two a natural pair from Comitán.' }
  ],
  when: 'November to May for the colour. The volume is greatest just after the rains in October and November.',
  stay: 'Three hours.',
  move: 'Forty minutes from Comitán, two hours from San Cristóbal.',
  eat: 'Comedores at both entrances. Comitán has better.'
},

'CHP-yaxchilan': {
  intro: [
    'Yaxchilán is on a horseshoe bend of the Usumacinta river, which is the border with Guatemala, and there is no road to it. You drive to Frontera Corozal and take a lancha forty minutes downstream, which is the way everybody has always arrived.',
    'What makes it exceptional is the carving. Yaxchilán’s rulers commissioned a great many carved lintels over the doorways, and a number are still in place, showing bloodletting rites in which Lady K’ab’al Xook draws a thorned rope through her tongue and a vision serpent rises from the blood. Several others are in the British Museum.',
    'The site is in forest and the forest is loud. Howler monkeys hold territory over the plazas and at dawn and dusk the sound carries for kilometres. The entrance is through a vaulted labyrinth of dark passages, which is a deliberate piece of theatre by the builders and still works.'
  ],
  see: [
    { n: 'The labyrinth',
      d: 'Structure 19, a dark vaulted maze that you enter the site through, with bats in it, which was designed as an arrival.' },
    { n: 'The lintels',
      d: 'Carved doorway lintels still in place, including the bloodletting scenes of Lady K’ab’al Xook, which are among the finest Maya carving.' },
    { n: 'Structure 33',
      d: 'Up a steep stair above the main plaza, with a roof comb and a headless statue of Bird Jaguar IV inside.' },
    { n: 'The river',
      d: 'The Usumacinta, the border, with Guatemala on the far bank, and the lancha journey both ways.' },
    { n: 'The howler monkeys',
      d: 'Resident over the plazas, extremely loud, and the defining sound of the site.' },
    { n: 'Bonampak',
      d: 'Combined with this on almost every trip, with the murals, an hour away by road.' }
  ],
  when: 'November to April. The river is higher and the journey faster after the rains.',
  stay: 'Three hours on site, as part of a long day.',
  move: 'Three hours by road from Palenque to Frontera Corozal, then forty minutes by lancha.',
  eat: 'At Frontera Corozal before or after. Nothing at the site.'
},

'CHP-bonampak': {
  intro: [
    'Bonampak is a small site in the Lacandón forest with three rooms in one building, and those three rooms hold the best surviving Maya murals anywhere. They were painted around 790 AD and were preserved because a layer of calcium carbonate washed over them and sealed the surface.',
    'What they show changed the understanding of the Maya. Room one is a court ceremony with musicians and a presentation of an heir; room two is a battle and its aftermath, with captives being tortured and fingernails pulled out, and a corpse on the steps; room three is a celebration with bloodletting and dancers in enormous costumes.',
    'Before these were documented in 1946, the Maya had been widely presented as peaceful astronomers. The murals made that untenable. The colours are faded and the light inside is restricted to protect them, and three people are let in at a time for a few minutes each.'
  ],
  see: [
    { n: 'Room one',
      d: 'The presentation of the heir, with musicians, rattles, a wooden trumpet and nobles in white cloaks.' },
    { n: 'Room two',
      d: 'The battle and the judgement of captives, which is the room that changed the field.' },
    { n: 'Room three',
      d: 'The celebration, with dancers in towering headdresses and a bloodletting by the royal family.' },
    { n: 'The access',
      d: 'Three at a time, a few minutes each, no flash, no bags. The restriction is the reason there is anything left.' },
    { n: 'The Lacandón',
      d: 'The community of Lacanjá controls access and provides the transport in from the road, which is the arrangement.' },
    { n: 'The acropolis',
      d: 'Above the murals, with stelae and a view over the forest canopy.' }
  ],
  when: 'November to April. Usually combined with Yaxchilán in one long day from Palenque.',
  stay: 'Two hours.',
  move: 'Three hours from Palenque by road, then Lacandón-run transport for the last stretch.',
  eat: 'At Lacanjá, where several families run comedores and cabins.'
},

'CHP-san-juan-chamula': {
  intro: [
    'San Juan Chamula is a Tzotzil municipality of around eighty thousand people that governs itself. It has its own police, expels residents who convert to Protestantism, and has a relationship with the Mexican state that is best described as negotiated. Outsiders are visitors in a place that is not primarily for them.',
    'The church is the reason most people come and it is not a church in any ordinary sense. The floor is covered in pine needles, there are no pews, hundreds of candles burn directly on the floor, and families kneel in rows with Coca-Cola, posh liquor, eggs and sometimes a live chicken, which is used in healing rites.',
    'Photography inside is absolutely forbidden and the prohibition is enforced by the community, firmly. People have had cameras taken and worse. The rule is not a tourist-board formality and should be treated as the serious matter it is.'
  ],
  see: [
    { n: 'The church of San Juan',
      d: 'Pine needles, candles on the floor, saints in mirrors, and healing rites in progress. No photography inside, at all.' },
    { n: 'The ticket and the protocol',
      d: 'A small fee at the door, and the rules explained. Respect them; they are the condition of being allowed in.' },
    { n: 'The market',
      d: 'In the square outside, Sunday being the main day, with vegetables, wool and the local pox liquor.' },
    { n: 'The ruined church',
      d: 'In the cemetery above the village, roofless, with coloured crosses marking graves by the age of the dead.' },
    { n: 'The cargo system',
      d: 'Religious offices held by rotation, visible in the dress of the men holding them, and explained by local guides.' },
    { n: 'A guide',
      d: 'Worth having. The behaviour expected is specific and a Tzotzil guide from San Cristóbal makes the visit far better.' }
  ],
  when: 'Sunday for the market and the fullest church. Carnival in February is the largest event and is not a spectator occasion.',
  stay: 'Two hours.',
  move: 'Half an hour from San Cristóbal by colectivo or with a guide.',
  eat: 'Simple stalls on the square. San Cristóbal is close.'
},

'CHP-zinacantan': {
  intro: [
    'Zinacantán is a Tzotzil town near Chamula and the contrast between them is instructive: where Chamula is austere and closed, Zinacantán is covered in flowers. The town grows them commercially under plastic across the whole valley, and the embroidery reflects it.',
    'The textiles here are the densest in Chiapas: purple and pink grounds covered in machine and hand embroidery of flowers, worn as shawls, tunics and men’s ponchos, with the pattern changing every few years as fashion in the town moves. It is a living tradition rather than a preserved one.',
    'Several families open their houses, where the women demonstrate backstrap weaving and the tortilla making, and serve you a tortilla with bean and local cheese and a small glass of pox. It is a transaction, it is openly one, and the money goes directly to the household.'
  ],
  see: [
    { n: 'The weaving houses',
      d: 'Families who demonstrate the backstrap loom and sell directly, with hospitality that is part of the arrangement.' },
    { n: 'The embroidery',
      d: 'Flowers in dense machine and hand work on purple and pink, the pattern of which changes with the fashion of the town.' },
    { n: 'The church of San Lorenzo',
      d: 'With flowers everywhere, which is the town’s signature. Photography inside is restricted; ask first.' },
    { n: 'The greenhouses',
      d: 'Across the valley, producing flowers for the whole of southern Mexico, which is the local economy.' },
    { n: 'The market',
      d: 'Small, with flowers, vegetables and the local textiles.' },
    { n: 'Chamula',
      d: 'Fifteen minutes away and usually combined, which makes the difference between the two the lesson of the morning.' }
  ],
  when: 'Year round. August for the San Lorenzo festival, which is the main event.',
  stay: 'Two hours.',
  move: 'Half an hour from San Cristóbal, usually combined with Chamula.',
  eat: 'The tortilla and bean offered in the weaving houses, which is part of the visit.'
},

'CHP-tonina': {
  intro: [
    'Toniná is built up a hillside near Ocosingo as a series of seven artificial terraces, and the top of the acropolis stands about seventy-five metres above the plaza, which makes it taller than anything at Palenque or Tikal. The whole mountain was reshaped into architecture.',
    'It was Palenque’s enemy and it won. In 711 Toniná captured K’an Joy Chitam II, the ruler of Palenque, and the event is recorded on a monument here showing him bound. Toniná also produced the last known Long Count date in the Maya world, in 909, which effectively marks the end of the Classic period.',
    'The Mural of the Four Eras is the single best thing on the site: a stucco frieze of a skeletal death figure holding a severed head, with a decapitated captive, in a style quite unlike anything at the other cities. It is under a roof and the colours survive in patches.'
  ],
  see: [
    { n: 'The acropolis',
      d: 'Seven terraces climbing seventy-five metres from the plaza, with temples on the upper levels and a long stair.' },
    { n: 'The Mural of the Four Eras',
      d: 'A stucco frieze with a skeletal figure holding a severed head, protected under a roof, with original colour in places.' },
    { n: 'The captive monuments',
      d: 'Carvings of bound prisoners including the Palenque ruler taken in 711, which is what Toniná was known for.' },
    { n: 'The ball court',
      d: 'With sculpted captives as markers, which is about as direct a statement of what the game meant as exists.' },
    { n: 'The last Long Count',
      d: 'A monument dated to 909, the latest known anywhere, which is why this site matters to the chronology.' },
    { n: 'The view',
      d: 'From the top of the acropolis over the Ocosingo valley, which is the reason the hill was chosen.' }
  ],
  when: 'November to April. The climb is substantial and exposed; go in the morning.',
  stay: 'Three hours.',
  move: 'Fifteen minutes from Ocosingo, which is two hours from San Cristóbal on the Palenque road.',
  eat: 'In Ocosingo, which is known for its own cheese, sold in large balls wrapped in leaves.'
},

'CHP-selva-lacandona': {
  intro: [
    'The Lacandón forest once covered about fifteen thousand square kilometres of eastern Chiapas and is now reduced to something under a third of that, most of it within the Montes Azules biosphere reserve. It is the largest remaining rainforest in North America and holds a very high proportion of Mexico’s species.',
    'The Lacandón Maya, who call themselves Hach Winik, are a few hundred people descended from groups who moved into the forest after the conquest and remained largely uncontacted until the twentieth century. Three communities remain, of which Lacanjá Chansayab is the one most visitors deal with.',
    'They run the tourism: cabins, guides, walks to waterfalls and to Bonampak, and river trips. Deforestation from cattle, logging and settlement continues on the edges, and the reserve is a continuing political question in Chiapas rather than a settled conservation success.'
  ],
  see: [
    { n: 'Lacanjá Chansayab',
      d: 'The Lacandón community, with cabins, guides and the access route to Bonampak.' },
    { n: 'The waterfalls',
      d: 'Several on walks from Lacanjá through the forest, including Las Golondrinas, with swimming.' },
    { n: 'The canopy',
      d: 'Mahogany and ceiba to fifty metres and more, with the understorey walks that the guides run.' },
    { n: 'The wildlife',
      d: 'Howler and spider monkeys reliably, toucans, scarlet macaws reintroduced, and jaguar tracks if you are lucky.' },
    { n: 'Montes Azules',
      d: 'The reserve itself, entered by river from Frontera Corozal, which needs arrangement and several days.' },
    { n: 'The deforestation',
      d: 'Visible on the drive in. The guides will discuss it and have strong and informed views.' }
  ],
  when: 'November to April. The forest is wet in every month and very wet from June to October.',
  stay: 'Two nights at Lacanjá.',
  move: 'Three hours from Palenque by road, with the last stretch arranged through the community.',
  eat: 'In the community comedores, simple, with whatever is grown locally.'
},

'CHP-chiapa-de-corzo': {
  intro: [
    'Chiapa de Corzo is on the Grijalva fifteen minutes from Tuxtla, and it was the first Spanish town in Chiapas, founded in 1528. It has been continuously occupied for a very long time: the archaeological site beside it has material from around 1200 BC and produced the earliest Long Count date yet found anywhere.',
    'In the middle of the square is La Pila, a fountain built in 1562 of brick in a Mudéjar style, shaped like the Spanish crown, which is one of the most unusual pieces of sixteenth-century civil architecture in the Americas and is unlike anything else in Mexico.',
    'In January the town holds the Fiesta Grande, in which men called parachicos dance through the streets in carved wooden masks of pale European faces with blonde ixtle wigs, playing chinchines. It runs for most of the month, it is on the UNESCO intangible list, and it takes the town over completely.'
  ],
  see: [
    { n: 'La Pila',
      d: 'The 1562 brick fountain in the square, shaped like the Spanish crown, Mudéjar, and unique in the Americas.' },
    { n: 'The parachicos',
      d: 'Mid-January, masked dancers in the streets for most of the month, on the UNESCO intangible heritage list.' },
    { n: 'The mask workshops',
      d: 'Several in the town carving the parachico masks from wood, which you can watch and buy from.' },
    { n: 'The boat landing',
      d: 'Where the Sumidero canyon trips leave, which is the reason most visitors are here.' },
    { n: 'Templo de Santo Domingo',
      d: 'A sixteenth-century Dominican church with a detached bell tower and a lacquerware museum beside it.' },
    { n: 'The archaeological site',
      d: 'On the edge of town, with the earliest Long Count date known, from 36 BC.' }
  ],
  when: 'January for the Fiesta Grande, which is the main reason to plan around a date here.',
  stay: 'Half a day, or longer in January.',
  move: 'Fifteen minutes from Tuxtla Gutiérrez, an hour from San Cristóbal.',
  eat: 'Cochito horneado, roast pork, and the pepita con tasajo, which are both specific to this town.'
},

'VER-veracruz-city': {
  intro: [
    'Veracruz was founded by Cortés in 1519, which makes it the first Spanish settlement on the American mainland, and it has been the main Atlantic port of Mexico ever since. Everything and everyone arriving from Europe or Africa came through here for four centuries.',
    'That is why the culture is what it is: son jarocho, played on small guitars and a harp with improvised verses, is the music of this coast and comes out of the meeting of Spanish, indigenous and African traditions. The danzón, imported from Cuba, is danced in the square on weekend evenings by couples who have been doing it for fifty years.',
    'The fort of San Juan de Ulúa on an island off the harbour was built against pirates, and later used as a prison with cells below the waterline that had a reputation that survives in Mexican speech. The city has been attacked or occupied by the Spanish, French and Americans, which it mentions.'
  ],
  see: [
    { n: 'The zócalo at night',
      d: 'Marimba and son jarocho groups playing under the arcades until the small hours, with the danzón on Tuesday and weekend evenings.' },
    { n: 'San Juan de Ulúa',
      d: 'A fort of 1535 on an island, later a prison, with cells below the water line and a long and unpleasant history.' },
    { n: 'The malecón',
      d: 'Along the harbour, with the fishing boats, the naval ships and a steady breeze.' },
    { n: 'Carnival',
      d: 'February, the oldest in Mexico, nine days, with parades along the seafront and the burning of bad humour on the first night.' },
    { n: 'The aquarium',
      d: 'The largest in Latin America, on the waterfront, which is genuinely good and very popular with families.' },
    { n: 'Boca del Río',
      d: 'Down the coast, where the river meets the sea, and where the seafood is better than in the city.' }
  ],
  when: 'February for Carnival. The nortes, strong northerly winds, blow between October and February and can close the port.',
  stay: 'Three nights.',
  move: 'An airport, or five hours from Mexico City by toll road.',
  eat: 'Huachinango a la veracruzana, arroz a la tumbada, and the café lechero at the Gran Café de la Parroquia, which is an institution.'
},

'VER-el-tajin': {
  intro: [
    'El Tajín was the capital of a culture usually called Classic Veracruz, at its height between about 800 and 1200 AD, and it is unlike any other Mexican site in its architecture: niched facades, flying cornices and an obsession with the ball game that runs through the whole city.',
    'The Pyramid of the Niches has three hundred and sixty-five recesses on its faces, one for each day of the solar year, which is the kind of claim that is usually an invention and in this case appears to be deliberate. The count has been checked.',
    'There are at least seventeen ball courts, which is an extraordinary number, and several have carved panels showing the game and what followed it: a player being sacrificed by decapitation, watched by a skeletal death figure. Whether the winner or loser was killed is still argued about.'
  ],
  see: [
    { n: 'Pirámide de los Nichos',
      d: 'Three hundred and sixty-five niches in six tiers, which is the emblem of the site and of the state.' },
    { n: 'The South Ball Court',
      d: 'With six carved panels showing the ritual, including the decapitation of a player, in detail.' },
    { n: 'Tajín Chico',
      d: 'The elite quarter on the upper terraces, with the Building of the Columns and its carved shafts.' },
    { n: 'The seventeen ball courts',
      d: 'More than any other site. The number and their distribution is the main unresolved question here.' },
    { n: 'The voladores',
      d: 'Performed at the entrance: four men descending on ropes from a thirty-metre pole, which is Totonac and is UNESCO listed.' },
    { n: 'The museum',
      d: 'At the entrance, with the carved panels that have been moved in for protection.' }
  ],
  when: 'November to April. The site is humid and the March equinox festival brings large crowds.',
  stay: 'Three hours.',
  move: 'Fifteen minutes from Papantla, four hours from Veracruz city.',
  eat: 'In Papantla, which grows vanilla and sells it everywhere, and does very good zacahuil.'
},

'VER-xalapa': {
  intro: [
    'Xalapa is the state capital, at about fourteen hundred metres in the cloud forest, and it is in mist a good deal of the time. It is a university city, which gives it a scale of bookshops, cafés and music that the size alone would not support, and it is the cultural counterweight to the port.',
    'The Museo de Antropología is the reason to come and is second in Mexico only to the national one. It holds seven of the seventeen known colossal Olmec heads, basalt, up to three metres and twenty tonnes, carved before 900 BC and transported from quarries sixty kilometres away by means nobody has established.',
    'The building, by Edward Durell Stone, steps down a hillside in a series of terraces and patios so that the objects are seen in daylight against greenery, which is an unusually good piece of museum design and makes the collection work.'
  ],
  see: [
    { n: 'The Olmec heads',
      d: 'Seven of them, up to twenty tonnes, each a portrait of an individual ruler, which is the core of the collection.' },
    { n: 'The museum building',
      d: 'Terraced down a hill with daylight and gardens throughout, which is as good as the objects it holds.' },
    { n: 'The Remojadas figures',
      d: 'Smiling clay figures from the central Veracruz coast, which are unlike anything else in Mesoamerica.' },
    { n: 'Jardín Botánico Clavijero',
      d: 'Cloud forest species on the edge of the city, with a collection of Mexican conifers and tree ferns.' },
    { n: 'The coffee',
      d: 'Grown in the hills immediately around, with cafés across the city taking it seriously.' },
    { n: 'The cloud',
      d: 'Which is in the streets most mornings, and is the defining fact of the city’s climate.' }
  ],
  when: 'Year round. It rains frequently in every season and the chipi-chipi, a fine persistent drizzle, is a local institution.',
  stay: 'Two nights.',
  move: 'An hour and a half from Veracruz city, four and a half hours from Mexico City.',
  eat: 'Coffee, and the garnachas, small fried masa discs with meat and salsa, which are the Xalapa street food.'
},

'VER-coatepec': {
  intro: [
    'Coatepec is twenty minutes from Xalapa at about twelve hundred metres, and it is the coffee town of Mexico. The altitude, the volcanic soil and the cloud produce arabica of a quality that has had a designation of origin since 2001, and the roasters are everywhere in the streets.',
    'The town itself is a pueblo mágico with arcaded streets, an orchid-growing tradition, and a river gorge at the edge of it. The buildings are painted, the mornings smell of roasting coffee, and the whole place is unusually pleasant in a way that is hard to be specific about.',
    'Above it the cloud forest of the Cofre de Perote rises towards four thousand metres, with reserves and waterfalls, and below it the land drops towards the coast. Both are reachable in a morning.'
  ],
  see: [
    { n: 'The coffee',
      d: 'Roasters and cafés throughout the town, several of which will take you through the process from the cherry.' },
    { n: 'The fincas',
      d: 'Coffee estates in the hills around, several with tours and guesthouses, which is the proper way to see it.' },
    { n: 'The orchids',
      d: 'A long local tradition, with nurseries and a collection at the botanical garden outside town.' },
    { n: 'Cascada de Texolo',
      d: 'An eighty-metre fall in a gorge ten minutes out, with a 1900s iron bridge over it that has been in several films.' },
    { n: 'The arcades',
      d: 'Around the square, painted, with cafés under them, which is where the town sits in the afternoon.' },
    { n: 'Xico',
      d: 'Fifteen minutes further up, a smaller town with a mole that is its own thing and a long waterfall walk.' }
  ],
  when: 'Year round. The harvest runs from about November to February, which is the best time to see the fincas working.',
  stay: 'A night.',
  move: 'Twenty minutes from Xalapa by car or colectivo.',
  eat: 'Coffee, obviously, and the Xico mole, which is sweeter and more complex than the Oaxacan one.'
},

'VER-pico-de-orizaba': {
  intro: [
    'Pico de Orizaba, or Citlaltépetl, is five thousand six hundred and thirty-six metres, which makes it the highest mountain in Mexico and the third highest in North America. It is a stratovolcano, last erupted in 1846, and it carries the largest glacier in the country on its northern side.',
    'From the Gulf lowlands it rises almost in isolation, which is why it is visible from the sea a hundred kilometres away and why ships used it as a landmark. The standard route from the north, from Piedra Grande hut at four thousand two hundred and sixty metres, goes up the Jamapa glacier.',
    'It is not technically difficult but it is high, and the glacier needs crampons, an axe and the knowledge to use them. People die on this mountain most years, usually from a fall on the ice or from altitude. The season is November to March, when the weather is settled and the snow is firm.'
  ],
  see: [
    { n: 'The Jamapa glacier route',
      d: 'From Piedra Grande hut at four thousand two hundred and sixty metres, up the glacier, with a very early start.' },
    { n: 'Piedra Grande',
      d: 'The hut on the north side, reached by four-wheel drive from Tlachichuca, where acclimatisation happens.' },
    { n: 'Tlachichuca',
      d: 'The town where the climbs are organised, with the long-established outfitters who run the transport and the permits.' },
    { n: 'The view',
      d: 'From the summit on a clear day: the Gulf, the Puebla valley, Popocatépetl and the Cofre de Perote.' },
    { n: 'The acclimatisation',
      d: 'At minimum two nights above three thousand metres before the attempt. Most accidents here begin as altitude problems.' },
    { n: 'The glacier retreat',
      d: 'The Jamapa has lost a great deal of its area since the 1950s, which the route descriptions reflect and the guides discuss.' }
  ],
  when: 'November to March. Outside that the weather is unsettled and the snow unreliable.',
  stay: 'Four days including acclimatisation.',
  move: 'Tlachichuca is three hours from Puebla. The outfitters there run the transport up to the hut.',
  eat: 'In Tlachichuca. Everything on the mountain is carried.'
},

'VER-la-antigua': {
  intro: [
    'La Antigua is a village on a river mouth north of Veracruz that was the second site of the Spanish settlement, occupied from 1525 after the first was abandoned. For a long time it was called Veracruz, until the port moved again to where the city is now, and then it became the old one.',
    'The Casa de Cortés is a roofless stone shell completely consumed by strangler figs, whose roots have grown through and over every wall. It is almost certainly not Cortés’s house and dates from later in the century, which the signage now says, and it is a remarkable thing regardless.',
    'The ceiba tree on the riverbank is said to be where he tied his ships before scuttling them, which is also probably not true. What is true is that this is among the oldest European settlements on the mainland, and the chapel of the Ermita del Rosario may be the oldest church building in the Americas.'
  ],
  see: [
    { n: 'The Casa de Cortés',
      d: 'A sixteenth-century stone shell entirely wrapped in strangler fig roots, roofless, open and free to walk into.' },
    { n: 'Ermita del Rosario',
      d: 'A small chapel claimed as the oldest surviving church in the Americas, whitewashed and plain.' },
    { n: 'The ceiba',
      d: 'On the riverbank, enormous, with the scuttling story attached to it, which the village tells and historians doubt.' },
    { n: 'The river',
      d: 'The Huitzilapan, with boats and a hanging footbridge across it, and palapa restaurants on the bank.' },
    { n: 'The village',
      d: 'Small, shaded, almost entirely unvisited despite the history, with cobbled lanes.' },
    { n: 'Cempoala',
      d: 'Twenty minutes north, the Totonac city that allied with Cortés, with a substantial excavated centre.' }
  ],
  when: 'Year round. The nortes between October and February bring wind and rain to this coast.',
  stay: 'Two hours.',
  move: 'Thirty minutes north of Veracruz city.',
  eat: 'At the riverside palapas, which do very good fish and crab.'
},

'VER-tlacotalpan': {
  intro: [
    'Tlacotalpan is on the Papaloapan river, an hour and a half south of Veracruz, and it was listed by UNESCO in 1998 for an urban landscape that is genuinely unusual: wide streets, low houses with arcaded fronts, and the whole town painted in colours that the owners choose individually and change often.',
    'It was a river port on the route inland and prospered through the nineteenth century, which is when most of what stands was built. The decline when the railways came is why nothing was replaced, and why a town of this scale survives complete.',
    'It is the home ground of son jarocho. The February festival for the Virgin of Candelaria brings fandangos, which are all-night playing sessions around a wooden platform with improvised verses, along with a running of bulls through the streets and the Virgin taken up the river in a boat.'
  ],
  see: [
    { n: 'The streets',
      d: 'Wide, arcaded and painted in every colour, with the paint schemes changed by the owners regularly.' },
    { n: 'The Candelaria festival',
      d: 'Late January into February, with fandangos, bull running and the Virgin carried upriver in a procession of boats.' },
    { n: 'The fandango',
      d: 'Son jarocho played around a wooden tarima with dancers on it and verses improvised, which goes on all night.' },
    { n: 'Casa Museo Agustín Lara',
      d: 'The composer, who claimed the town as his birthplace, which is disputed and is maintained anyway.' },
    { n: 'The river',
      d: 'The Papaloapan, wide and slow, with boat trips and a malecón along the front.' },
    { n: 'Museo Salvador Ferrando',
      d: 'Nineteenth-century furniture, portraits and household objects in a house of the period.' }
  ],
  when: 'Late January and early February for the festival. It is quiet and hot the rest of the year.',
  stay: 'A night.',
  move: 'An hour and a half south of Veracruz city.',
  eat: 'River fish, prawns, and the arroz a la tumbada, which this part of the coast does best.'
},

'VER-catemaco': {
  intro: [
    'Catemaco is a crater lake in the Tuxtlas, a volcanic range on the Gulf coast that holds the northernmost rainforest in the Americas. The lake is about sixteen square kilometres with islands in it, one of which has a colony of macaques released there in the 1970s for a research project and never collected.',
    'The town has been associated with brujería for a very long time. There is an annual gathering of brujos on the first Friday of March, cleansings are offered openly along the lakefront, and the practice mixes indigenous, African and Catholic elements in a way that is specific to this coast.',
    'The Tuxtlas reserve behind the lake protects around one hundred and fifty thousand hectares of forest with very high endemism. The Los Tuxtlas biological station, run by the national university, has been working here since 1967 and the species lists it has produced are substantial.'
  ],
  see: [
    { n: 'The boat trip',
      d: 'Round the lake, with the macaque island, the herons and a spring-fed inlet, which takes about ninety minutes.' },
    { n: 'Isla de los Monos',
      d: 'Macaques released for research in the 1970s, now a free-living colony, viewed from the boat and not landed on.' },
    { n: 'The brujos',
      d: 'Openly practising along the lakefront. The first Friday in March is the annual gathering on Cerro Mono Blanco.' },
    { n: 'Nanciyaga',
      d: 'A reserve on the lake shore with mud baths, springs and a rainforest walk, where Medicine Man was filmed.' },
    { n: 'The Tuxtlas reserve',
      d: 'Rainforest behind the lake with the biological station, very high endemism and a good deal of birding.' },
    { n: 'Montepío',
      d: 'A beach village over the range on the Gulf side, with black sand and almost no development.' }
  ],
  when: 'November to May. The rains here are heavy and this coast gets the nortes in winter.',
  stay: 'Two nights.',
  move: 'Two and a half hours south of Veracruz city.',
  eat: 'Tegogolo, a lake snail served as a cocktail, and the fish from the lake, which the restaurants on the front all do.'
},

'VER-la-venta': {
  intro: [
    'La Venta was an Olmec centre in Tabasco, occupied from about 900 to 400 BC, with an earthen pyramid thirty-four metres high and a great deal of monumental sculpture. In the 1950s oil exploration threatened the site, and the poet Carlos Pellicer had the major monuments moved to a park in Villahermosa.',
    'That was an unusual piece of rescue and it is why thirty-three Olmec monuments, including three colossal heads, now stand in a jungle park in a city rather than in a swamp two hundred kilometres away. The park was laid out to resemble the original setting, with the pieces among trees and water.',
    'The Olmec are usually called the mother culture of Mesoamerica, which overstates it, but they were first: the colossal heads, the were-jaguar imagery, the ball game and probably the calendar all appear here before anywhere else. The heads are portraits of individual rulers, in basalt, moved from quarries sixty kilometres away.'
  ],
  see: [
    { n: 'The colossal heads',
      d: 'Three of them in the park, each a portrait with individual features and a close-fitting helmet.' },
    { n: 'The altars',
      d: 'Enormous basalt blocks with a figure emerging from a niche, now generally read as thrones rather than altars.' },
    { n: 'The mosaic',
      d: 'A jaguar mask laid out in serpentine blocks and then deliberately buried, which is one of the odder Olmec practices.' },
    { n: 'The park setting',
      d: 'Monuments among trees, water and a small zoo of regional animals, laid out by Pellicer in 1958.' },
    { n: 'Museo Regional de Antropología',
      d: 'In Villahermosa, with the smaller Olmec material and the Maya collection from Tabasco.' },
    { n: 'The original site',
      d: 'Still at La Venta, two hours away, with the pyramid and very little else, which most people do not visit.' }
  ],
  when: 'November to April. Villahermosa is hot and extremely humid all year.',
  stay: 'Three hours.',
  move: 'In Villahermosa, which has an airport and is on the road between Veracruz and Palenque.',
  eat: 'In Villahermosa. Tabasco does very good river fish and the pejelagarto, a gar, grilled whole.'
},

'VER-agua-selva': {
  intro: [
    'Agua Selva is in the hills of western Tabasco near the Chiapas border, a cluster of communities that have organised themselves around a set of waterfalls, rock formations and petroglyphs in the hills behind their villages. It is a community tourism project rather than a park.',
    'There are somewhere around a hundred waterfalls in the area, of which perhaps a dozen are visited, with the largest at around ninety metres. The rock here is sandstone, eroded into formations that the communities have named, and there are petroglyphs of uncertain age on several of them.',
    'Almost no foreign visitors come. The guides are from the villages, the accommodation is simple cabins, and getting there requires a car and some willingness to ask directions. The walking is steep, muddy and in heavy forest.'
  ],
  see: [
    { n: 'Cascada Velo de Novia',
      d: 'The largest, at around ninety metres, reached on a walk of about an hour through forest.' },
    { n: 'The rock formations',
      d: 'Eroded sandstone shapes named locally, with the Cueva del Perro and the Mirador del Guerrero among them.' },
    { n: 'The petroglyphs',
      d: 'Carvings on several rock faces, undated, which the communities will show you.' },
    { n: 'The community cabins',
      d: 'Basic, at Villa Guadalupe and elsewhere, run by the families themselves.' },
    { n: 'The forest',
      d: 'Dense, wet and loud with birds, with the trails steep and slippery in any season.' },
    { n: 'The isolation',
      d: 'Which is the point. There is effectively no tourism infrastructure beyond what the villages provide.' }
  ],
  when: 'November to April, though it rains here in every month. The falls are fullest just after the wet season.',
  stay: 'Two nights.',
  move: 'A car from Villahermosa, about three hours, with rough roads at the end.',
  eat: 'What the community cooks, ordered in advance.'
},

'VER-comalcalco': {
  intro: [
    'Comalcalco is the westernmost Maya city known and the only major one built of fired brick, because the Tabasco plain has no stone of any kind. The bricks were made on site, fired, and laid in a mortar of burnt oyster shell, and they carry marks, drawings and glyphs scratched by the makers before firing.',
    'Those marks are the interesting part: faces, animals, hands, numbers and what appear to be idle sketches, which give a direct and rare line to the people who physically built a Maya city. Several thousand marked bricks have been recovered.',
    'The site was occupied from about 200 to 900 AD and the name means place of the comales, which is Nahuatl and later. Around it is cacao country, which has been grown here since well before the conquest, and several haciendas run tours of the process.'
  ],
  see: [
    { n: 'The brick architecture',
      d: 'Fired brick laid in oyster-shell mortar, which exists nowhere else in the Maya world and is the reason to come.' },
    { n: 'The maker’s marks',
      d: 'Faces, animals and glyphs scratched into the bricks before firing, shown in the museum.' },
    { n: 'The Gran Acrópolis',
      d: 'The main complex, with stucco masks and tomb chambers, raised above the plain on an artificial platform.' },
    { n: 'The stucco',
      d: 'Surviving figures and masks on several structures, which are under roofs and are the most fragile thing here.' },
    { n: 'The cacao haciendas',
      d: 'Jesús María and Cholula nearby, growing and processing cacao, with tours and tastings.' },
    { n: 'The museum',
      d: 'At the entrance, with the marked bricks, the funerary urns and a good account of why this site is unusual.' }
  ],
  when: 'November to April. Tabasco is hot and very humid year round.',
  stay: 'Three hours with a cacao hacienda.',
  move: 'Under an hour from Villahermosa by car.',
  eat: 'At one of the cacao estates, several of which have restaurants, and the chocolate.'
},

'CMP-campeche-city': {
  intro: [
    'Campeche was sacked by pirates repeatedly through the seventeenth century, including by Henry Morgan, and the response was a wall. Two and a half kilometres of it, eight bastions and two gates, finished in 1704, which largely ended the problem and left the city with the only complete walled circuit in Mexico.',
    'Inside it the streets are a grid of single-storey houses painted in sherbet colours: pink, ochre, pale blue, mint. That paint scheme was imposed as part of a restoration programme, which some find charming and others feel has flattened the place, and it got the city on the World Heritage list in 1999.',
    'It is a quiet city of around two hundred thousand, with a malecón, a working fishing fleet and very little tourism compared with the rest of the peninsula. That is the main argument for it.'
  ],
  see: [
    { n: 'The walls',
      d: 'Two and a half kilometres with eight bastions, several of which can be walked and climbed, with a section of rampart open.' },
    { n: 'Fuerte de San Miguel',
      d: 'An outlying fort on a hill with a moat and a drawbridge, holding the Maya collection including the Calakmul jade masks.' },
    { n: 'Fuerte de San José',
      d: 'The other outlying fort, with a view back over the city and the Gulf.' },
    { n: 'The painted streets',
      d: 'Calle 59 in particular, pedestrianised in the evening, which is where the city eats.' },
    { n: 'The malecón',
      d: 'Several kilometres along the Gulf, with sunsets over the water, which is where everybody walks and runs.' },
    { n: 'Edzná',
      d: 'An hour inland, with the five-storey palace pyramid, which is the best site in the state after Calakmul.' }
  ],
  when: 'November to April. The summer is very hot and the hurricane season runs June to November.',
  stay: 'Two nights.',
  move: 'A small airport, or two and a half hours from Mérida.',
  eat: 'Pan de cazón, layered tortillas with shark and black beans, which is the Campeche dish, and the coconut shrimp.'
},

'CMP-calakmul': {
  intro: [
    'Calakmul was one of the two superpowers of the Classic Maya world, the Kaanul or Snake kingdom, which fought Tikal for two centuries and at points dominated most of the lowlands. The site has around six thousand five hundred structures and one hundred and seventeen stelae, more than any other Maya city.',
    'It is sixty kilometres down a road from the highway, inside a biosphere reserve of seven hundred and twenty-three thousand hectares that is the largest tropical forest reserve in Mexico. Jaguars live in it in real numbers, along with tapir, spider and howler monkeys and ocellated turkeys on the path.',
    'Structure II is forty-five metres high and you climb it, and from the top there is unbroken forest canopy to the horizon in every direction with one other temple breaking it. That view is the reason the long drive is worth it and it is among the best things in Mexico.'
  ],
  see: [
    { n: 'Structure II',
      d: 'Forty-five metres, climbed, with unbroken forest to the horizon from the top and El Mirador in Guatemala visible on a clear day.' },
    { n: 'Structure I',
      d: 'The other great pyramid, also climbable, which gives the view back across the site.' },
    { n: 'The stelae',
      d: 'One hundred and seventeen, more than any other Maya city, many badly eroded and several with legible dynastic texts.' },
    { n: 'The wildlife',
      d: 'Ocellated turkeys and agoutis on the path, howler and spider monkeys overhead, and jaguar tracks on the road at dawn.' },
    { n: 'The road in',
      d: 'Sixty kilometres from the highway through the reserve, slow, with a real chance of wildlife on it early in the morning.' },
    { n: 'The museums',
      d: 'Two on the access road, on the biosphere and on the Kaanul dynasty, both worth stopping at.' }
  ],
  when: 'November to April. Start at dawn: it is a long way, the site opens at eight and the wildlife is on the road early.',
  stay: 'A full day, with a night at Xpujil or at one of the places on the access road.',
  move: 'Sixty kilometres from the Xpujil highway, about an hour and a half each way, plus the drive to get there.',
  eat: 'Nothing on site. Xpujil or the lodges on the access road.'
},

'CMP-edzna': {
  intro: [
    'Edzná is an hour inland from Campeche and was occupied for about a thousand years from 400 BC. What it is known for is the Edificio de los Cinco Pisos, a five-storey building on a pyramid base with vaulted rooms on each level and a roof comb on top, which is a combination that exists nowhere else.',
    'The other thing is the water. The plain here has no rivers and limited rainfall, and the city built a system of canals and reservoirs covering more than twenty square kilometres, which could store several million cubic metres. That engineering is what made a city of this size possible here.',
    'It is a twenty-minute drive from a city of two hundred thousand and on most days there are a handful of people on it. The site is well kept, the lawns are mown, and you can sit on the steps of the Great Acropolis with it entirely to yourself.'
  ],
  see: [
    { n: 'Edificio de los Cinco Pisos',
      d: 'Five storeys of vaulted rooms on a pyramid base with a roof comb, which is a form unique to this site.' },
    { n: 'The Great Acropolis',
      d: 'A raised platform with the main buildings on it, reached by a broad stair from the plaza.' },
    { n: 'The hydraulic system',
      d: 'Canals and reservoirs across twenty square kilometres, explained at the site, which is the reason the city existed.' },
    { n: 'Templo de los Mascarones',
      d: 'With stucco masks of the sun god at rising and setting, under a protective roof.' },
    { n: 'The Nohochná',
      d: 'A long building on the plaza edge with a stepped front, probably used as seating for ceremonies.' },
    { n: 'The quiet',
      d: 'A major site an hour from a state capital with almost nobody on it, which will not last for ever.' }
  ],
  when: 'November to April. Morning, before the sun on the open plaza.',
  stay: 'Two and a half hours.',
  move: 'An hour from Campeche city by car or on a tour.',
  eat: 'Nothing on site. Campeche.'
},

'CMP-becan-chicanna': {
  intro: [
    'The Río Bec sites run along the Xpujil highway in southern Campeche and they are architecturally distinct from the rest of the Maya world: towers with false stairways that cannot be climbed and false temples on top that cannot be entered, built as pure facade.',
    'Becán is surrounded by a dry moat nearly two kilometres long and up to sixteen metres wide, which is the most substantial fortification known from the Maya lowlands and tells you something about the period. The site has seven causeways crossing it.',
    'Chicanná, a few minutes away, has Structure II, whose entire doorway is built as the open jaws of an earth monster with teeth around the opening, which is the best preserved example of the Chenes style anywhere. Xpujil, a few kilometres east, has the three-tower facade.'
  ],
  see: [
    { n: 'Becán’s moat',
      d: 'Nearly two kilometres of dry ditch up to sixteen metres wide, crossed by seven causeways, which is unique in the lowlands.' },
    { n: 'Chicanná Structure II',
      d: 'A doorway built as the open jaws of a monster, with teeth, which you walk through to enter the building.' },
    { n: 'Xpujil',
      d: 'Three towers with false stairways and solid false temples on top, built entirely for effect.' },
    { n: 'The towers',
      d: 'Río Bec style: steep decorative towers with stairs too narrow to climb and doorways that go nowhere.' },
    { n: 'The forest',
      d: 'All three sites are in it, with monkeys and toucans, and far fewer visitors than anywhere in Yucatán.' },
    { n: 'Calakmul',
      d: 'From the same base, which makes a two-day trip of the whole southern Campeche group.' }
  ],
  when: 'November to April. The three main sites are within twenty kilometres and can be done in one day.',
  stay: 'A day, based at Xpujil.',
  move: 'On the highway between Escárcega and Chetumal. A car is necessary.',
  eat: 'Xpujil has simple restaurants. The lodges on the road do better.'
},

'CMP-isla-aguada': {
  intro: [
    'Isla Aguada sits on the sandbar that separates the Laguna de Términos, the largest lagoon in Mexico at about fifteen hundred square kilometres, from the Gulf. The bar is a few hundred metres wide in places with sea on one side and still water on the other.',
    'A pod of bottlenose dolphins lives in the channel and the boatmen take visitors out to them, which is reliable rather than a matter of luck. The lagoon is also a protected flora and fauna area with mangrove, manatees, and a very large bird population including flamingos in winter.',
    'The village itself is a fishing settlement with a lighthouse, a long bridge carrying the coast road across the mouth of the lagoon, and almost nothing else. It is on the way between Campeche and Villahermosa and very few people stop.'
  ],
  see: [
    { n: 'The dolphins',
      d: 'A resident pod in the channel, visited by boat from the village, which is close to a sure thing.' },
    { n: 'Laguna de Términos',
      d: 'Fifteen hundred square kilometres of lagoon with mangrove channels, manatees and a great many birds.' },
    { n: 'The bridge',
      d: 'Several kilometres across the lagoon mouth, which is one of the longest in Mexico and a drive in itself.' },
    { n: 'The lighthouse',
      d: 'On the point, with the Gulf on one side and the lagoon on the other, which is the geography in one view.' },
    { n: 'The beach',
      d: 'Gulf-facing, long and almost empty, with palapas at the village end.' },
    { n: 'The flamingos',
      d: 'In the lagoon in winter, in smaller numbers than Celestún but with far fewer people watching them.' }
  ],
  when: 'November to April. The nortes bring wind to this coast in winter and the summer is hot and wet.',
  stay: 'A night.',
  move: 'On the coast road between Campeche and Villahermosa, about two hours from Campeche.',
  eat: 'Seafood in the village, particularly the shrimp and the pan de cazón.'
},

'CMP-balamku': {
  intro: [
    'Balamkú is a small site on the Calakmul road that almost nobody stops at, and inside one of its buildings is a stucco frieze seventeen metres long and about two high, found intact in 1990 behind a later wall that had sealed it.',
    'The frieze shows four rulers seated above the open jaws of earth monsters, alternating with toads and crocodiles, and the figures are rising and descending in what is usually read as the cycle of accession and death. The modelling is extraordinary and traces of the original red paint survive.',
    'It is kept in a dark room with a guard, who unlocks it, and you look at it by torchlight for a few minutes. There is no photography. It is one of the single most impressive objects in the Maya world and it sits beside a road that several hundred people a day drive past.'
  ],
  see: [
    { n: 'The frieze',
      d: 'Seventeen metres of modelled stucco with four rulers, toads and earth monsters, lit by torch, with no photography.' },
    { n: 'The sealing',
      d: 'The Maya themselves built a wall across it, which is why it survived, and the guard will show you where.' },
    { n: 'The red paint',
      d: 'Traces survive on the figures, which gives some sense of how these buildings looked when they were in use.' },
    { n: 'The rest of the site',
      d: 'Modest: a few plazas and structures in the forest, which take twenty minutes.' },
    { n: 'The guard',
      d: 'Who holds the key and the torch, and whose explanation is the whole visit. A tip is appropriate.' },
    { n: 'The position',
      d: 'On the Calakmul access road, which makes it a thirty-minute stop on a day already committed to the drive.' }
  ],
  when: 'November to April, as part of a Calakmul day.',
  stay: 'An hour.',
  move: 'Just off the Xpujil highway at the Calakmul turning.',
  eat: 'Nothing. Xpujil.'
},

'YUC-merida': {
  intro: [
    'Mérida was founded in 1542 on the Maya city of T’hó, whose pyramids were taken apart to build the cathedral and the first houses, and you can see worked Maya stone in the walls if you look. The cathedral, finished in 1598, is among the oldest on the American mainland.',
    'The nineteenth century made it rich. Henequen, a sisal agave grown across the peninsula, supplied the world’s binder twine, and the money built the Paseo de Montejo, a boulevard of French-influenced mansions that was laid out in deliberate imitation of the Champs-Élysées. Synthetic fibre ended the boom in the 1950s.',
    'It is now the safest large city in Mexico by most measures and has a substantial foreign resident population. The heat is the thing to plan around: April and May regularly pass forty degrees, and the city works around a long middle of the day when very little happens.'
  ],
  see: [
    { n: 'Paseo de Montejo',
      d: 'The henequen boulevard, with the Palacio Cantón and a run of mansions in varying states, best walked in the early evening.' },
    { n: 'The Plaza Grande',
      d: 'The cathedral, the Casa de Montejo with its conquistadors standing on Maya heads, and free events most evenings.' },
    { n: 'Gran Museo del Mundo Maya',
      d: 'A serious modern museum on the Maya from the earliest periods to the present day, on the northern edge of the city.' },
    { n: 'Mercado Lucas de Gálvez',
      d: 'The main market, enormous, where the city shops, with a food section that is the best cheap eating here.' },
    { n: 'The free events',
      d: 'Vaquería dancing on Monday, trova on Thursday, the whole centre closed to cars on Sunday, all free and all genuine.' },
    { n: 'The haciendas',
      d: 'Henequen estates around the city, several restored as hotels and museums, which explain where the money came from.' }
  ],
  when: 'November to March. April and May are brutally hot, and the hurricane season runs June to November.',
  stay: 'Four nights as a base for the whole state.',
  move: 'An international airport, four hours from Cancún by road.',
  eat: 'Cochinita pibil, which should be eaten at breakfast from a market stall, sopa de lima, papadzules and the Lebanese food that a century of immigration brought.'
},

'YUC-chichen-itza': {
  intro: [
    'Chichén Itzá was a city that fused Maya architecture with central Mexican ideas, probably through contact with the Toltec, and it dominated the northern peninsula from about 900 to 1200 AD. It is the most visited archaeological site in Mexico, with something over two million people a year.',
    'El Castillo, the stepped pyramid, has ninety-one steps on each of four staircases, which with the top platform makes three hundred and sixty-five. At the spring and autumn equinoxes the afternoon sun throws a line of seven triangles of shadow down the northern balustrade, which joins the carved serpent head at the bottom.',
    'Beneath it is an earlier pyramid, and beneath that a cenote found by survey in 2015, which may be why the site is here at all. The Sacred Cenote north of the main group was dredged from 1904 and produced gold, jade, copal and human remains, including many children.'
  ],
  see: [
    { n: 'El Castillo',
      d: 'Three hundred and sixty-five steps, with the equinox shadow serpent on the northern stair. No longer climbable.' },
    { n: 'The Great Ball Court',
      d: 'The largest in Mesoamerica at a hundred and sixty-eight metres, with carved panels showing a decapitation and acoustics that carry a whisper end to end.' },
    { n: 'The Sacred Cenote',
      d: 'Sixty metres across, reached on a causeway, dredged from 1904, which produced offerings and a great many bones.' },
    { n: 'El Caracol',
      d: 'A round tower with sight-lines built into the windows aligning to Venus, which is the observatory.' },
    { n: 'Temple of the Warriors',
      d: 'With a forest of carved columns and a chacmool at the top, which is the most central Mexican part of the site.' },
    { n: 'The equinox',
      d: 'Around 20 March and 22 September, with tens of thousands of people. The effect is visible for several days either side with far fewer.' }
  ],
  when: 'November to March. Be at the gate at eight when it opens; by eleven the coaches from Cancún have arrived and the heat is severe.',
  stay: 'Three hours, with a night in Valladolid or Pisté.',
  move: 'Two hours from Mérida or Cancún. Staying nearby is the only way to get there at opening.',
  eat: 'Nothing good at the site. Valladolid, forty minutes away, is much better.'
},

'YUC-uxmal': {
  intro: [
    'Uxmal is the finest example of the Puuc style, which developed in the low hills south of Mérida between about 600 and 1000 AD. The buildings are long and low with plain lower walls and upper friezes of intricate stone mosaic, and the proportions are exceptionally controlled.',
    'The Pyramid of the Magician is the exception: an oval-based pyramid with rounded corners, which is unusual anywhere, built in five stages with a Chenes-style monster-mouth doorway on one of them. The story is that a dwarf hatched from an egg built it in a single night.',
    'The Nunnery Quadrangle is four buildings around a courtyard, each with a different frieze, and the Governor’s Palace is a hundred metres long on a huge terrace with a frieze of some twenty thousand cut stones. Frank Lloyd Wright thought the latter among the great buildings of the world.'
  ],
  see: [
    { n: 'Pyramid of the Magician',
      d: 'Oval-based with rounded corners, thirty-five metres, built in five superimposed stages, which is unique.' },
    { n: 'The Nunnery Quadrangle',
      d: 'Four long buildings round a courtyard, each with a different mosaic frieze, which is the best Puuc work anywhere.' },
    { n: 'The Governor’s Palace',
      d: 'A hundred metres long on a terrace, with a frieze of twenty thousand cut stones and an alignment to Venus.' },
    { n: 'The Chaac masks',
      d: 'Stacked long-nosed rain god masks on the corners of almost everything, which is a Puuc signature and reflects a region with no rivers.' },
    { n: 'The Great Pyramid',
      d: 'Climbable, unlike most of the site, with the whole complex and the hills from the top.' },
    { n: 'Kabah',
      d: 'Twenty minutes south, with the Codz Poop, a facade covered in two hundred and fifty Chaac masks.' }
  ],
  when: 'November to March. Go at opening; the site is exposed and there is no shade on the quadrangles.',
  stay: 'Three hours, or a day with the Ruta Puuc.',
  move: 'An hour and a quarter from Mérida by car. Public transport is limited.',
  eat: 'A restaurant at the site entrance. Santa Elena nearby has better.'
},

'YUC-celestun': {
  intro: [
    'Celestún is a fishing village on the western coast of Yucatán where a river of fresh water meets the Gulf in a shallow estuary, and the salinity gradient produces the conditions for the brine shrimp and algae that flamingos feed on. Several thousand American flamingos winter here.',
    'The boat trips go up the estuary from the bridge, through mangrove channels, to wherever the birds are feeding that day, and then on to a freshwater spring where you can swim and to a petrified forest of mangrove killed by a change in salinity. It takes about ninety minutes.',
    'The colour is the point. American flamingos are the most intensely coloured of all the flamingo species, a deep red-pink rather than the pale pink of the Old World birds, and several thousand of them in a shallow estuary is a sight that does not photograph adequately.'
  ],
  see: [
    { n: 'The flamingos',
      d: 'Several thousand in winter, approached by boat to a respectful distance, deep pink against grey water.' },
    { n: 'The mangrove tunnel',
      d: 'A channel where the boat passes under arching mangrove with the roots closing overhead.' },
    { n: 'The ojo de agua',
      d: 'A freshwater spring in the estuary where you can get in, which is startlingly cold.' },
    { n: 'The petrified forest',
      d: 'Dead mangrove standing in the water, killed by a salinity change, which is a strange and photogenic thing.' },
    { n: 'The beach',
      d: 'Long, shallow and empty, with the village’s palapas at one end.' },
    { n: 'The boats',
      d: 'From the bridge rather than the beach: the bridge trips go further up the estuary and see more.' }
  ],
  when: 'November to March, when the numbers are highest. Early morning, before the wind gets up and the birds move.',
  stay: 'Half a day, or a night in the village.',
  move: 'An hour and a half west of Mérida by car or bus.',
  eat: 'Crab and shrimp at the beach palapas in the village, which are very good and very cheap.'
},

'YUC-rio-lagartos': {
  intro: [
    'Río Lagartos is a fishing village on the north coast inside a biosphere reserve of about sixty thousand hectares, and it is the main breeding site for the American flamingo in Mexico. Several tens of thousands breed at Las Coloradas in summer and the winter population is also substantial.',
    'The salt flats at Las Coloradas are the other reason people come: industrial evaporation ponds that turn bright pink from the algae and brine shrimp that colour the flamingos. Access is now controlled with a fee and a viewing platform after years of people wading into the brine for photographs.',
    'The boat trips also produce crocodiles, which is what the name refers to, around four hundred bird species across the reserve, and a mud bath on the bank that the boatmen will encourage you into. The village itself is small and almost entirely a fishing village.'
  ],
  see: [
    { n: 'The flamingos',
      d: 'In the lagoon year round with the breeding colony in summer, approached by boat, in very large numbers.' },
    { n: 'Las Coloradas',
      d: 'Pink salt evaporation ponds, with a controlled viewing area and a fee, which is the photograph people come for.' },
    { n: 'The crocodiles',
      d: 'American crocodiles in the channels, found reliably by the boatmen, and sometimes by torch at night.' },
    { n: 'The mud bath',
      d: 'On the bank, which the boat stops at, and which is part of the standard trip whether you want it or not.' },
    { n: 'The birds',
      d: 'Around four hundred species in the reserve, with local guides who are serious about it.' },
    { n: 'San Felipe',
      d: 'A village along the coast with painted wooden houses, quieter again, and a beach on a sandbar opposite.' }
  ],
  when: 'November to March for numbers and weather, or May to July for the breeding colony.',
  stay: 'A night in the village, which gets you the dawn trip.',
  move: 'Two and a half hours from Mérida, or an hour and a half from Valladolid.',
  eat: 'Fish and octopus in the village restaurants on the waterfront.'
},

'YUC-izamal': {
  intro: [
    'Izamal is painted entirely ochre yellow, every building, by a decision taken before a papal visit in 1993 and kept since. It is a strong effect and it unifies a town that otherwise consists of a colonial centre built on top of a large Maya city.',
    'The Franciscan monastery of San Antonio de Padua was built from 1549 directly on the platform of a Maya pyramid, using its stone, and has an atrium of nearly eight thousand square metres, which is the largest of any monastery after St Peter’s in Rome. The scale is a deliberate statement.',
    'Several Maya pyramids survive in the town, unexcavated and grass-covered, and Kinich Kakmó is the largest: a base of about two hundred metres a side, climbable up a rough stair, with the yellow town and the monastery below. It is free and almost nobody is on it.'
  ],
  see: [
    { n: 'Convento de San Antonio',
      d: 'Built in 1549 on a Maya platform from its stones, with an atrium of nearly eight thousand square metres.' },
    { n: 'Kinich Kakmó',
      d: 'A Maya pyramid in the middle of the town, grass-covered, climbable, free, with the monastery and the yellow roofs below.' },
    { n: 'The yellow',
      d: 'Every building, which was done for a papal visit in 1993 and has become the town’s identity.' },
    { n: 'The carriages',
      d: 'Horse-drawn calesas round the town, which is how most visitors get between the pyramids.' },
    { n: 'The workshops',
      d: 'Hammocks, henequen and papier mâché, with a craft route through the town marked out.' },
    { n: 'The light show',
      d: 'On the monastery front several evenings a week, free, which is better than these things usually are.' }
  ],
  when: 'November to March. The yellow is at its best in late afternoon light.',
  stay: 'Half a day.',
  move: 'An hour from Mérida, forty-five minutes from Valladolid.',
  eat: 'Kinich, a long-established restaurant doing Yucatecan food properly, which is worth the detour on its own.'
},

'YUC-cenote-ik-kil': {
  intro: [
    'Ik Kil is a round open cenote about sixty metres across and twenty-six metres below ground level, with vines and tree roots hanging the full depth to the water and a spiral stone stair cut down one side. The water is about forty metres deep.',
    'It is five minutes from Chichén Itzá, which is why it is on every tour itinerary and why it is extremely busy from about ten in the morning. There are changing rooms, lockers, life jackets, a restaurant and a cliff platform, and it is as organised as a cenote gets.',
    'None of which stops it being spectacular. Arriving at opening, before the coaches, and swimming in a shaft of light with the vines coming down and black catfish circling below, is a genuinely remarkable twenty minutes.'
  ],
  see: [
    { n: 'The descent',
      d: 'A carved spiral stair twenty-six metres down through the rock, which is an arrival rather than an access route.' },
    { n: 'The vines',
      d: 'Tree roots hanging the full depth from the rim to the water, which is the image this cenote is known for.' },
    { n: 'The light',
      d: 'Around midday the sun comes straight down the shaft, which is when it looks like the photographs and is also when it is busiest.' },
    { n: 'The catfish',
      d: 'Black, in the water with you, harmless and numerous.' },
    { n: 'The platform',
      d: 'A jumping platform a few metres above the water, which is supervised.' },
    { n: 'The timing',
      d: 'Open at eight. Be there then. By ten there are several hundred people and by noon it is a queue.' }
  ],
  when: 'Year round; the water temperature does not change. Opening time is the only strategy that works.',
  stay: 'An hour and a half.',
  move: 'Five minutes from Chichén Itzá, which is how almost everyone combines them.',
  eat: 'A buffet restaurant on site aimed at tour groups. Valladolid is better.'
},

'YUC-cuzama-cenotes': {
  intro: [
    'At Cuzamá three cave cenotes sit on the land of a former henequen hacienda, and the way to reach them is on the plantation’s own narrow-gauge rail system, in a flat wooden trolley called a truck pulled by a horse along several kilometres of track through scrub.',
    'The cenotes themselves are cave rather than open: you go down a near-vertical wooden ladder or a cut stair through a hole in the ground into a chamber with stalactites, clear water and a shaft of light. Chelentún, Chansinic’ché and Bolonchoojol are the three.',
    'The operation has been the subject of a long dispute between two neighbouring communities, which has produced competing entrances, touts on the road and occasional hostility. Going through the Chunkanán ejido entrance rather than being flagged down on the approach is the usual advice.'
  ],
  see: [
    { n: 'The horse trucks',
      d: 'Flat wooden trolleys on plantation rail, pulled at a trot, with passing places where one is lifted off the track.' },
    { n: 'Chelentún',
      d: 'The first, with a cut stone stair and a large chamber, which is the easiest of the three.' },
    { n: 'Bolonchoojol',
      d: 'The deepest and most dramatic, down a near-vertical ladder, with the clearest water.' },
    { n: 'The formations',
      d: 'Stalactites to the water surface in all three, with light coming through the roof opening.' },
    { n: 'The henequen landscape',
      d: 'Scrub and abandoned plantation on the way out, with the hacienda buildings visible.' },
    { n: 'The entrance',
      d: 'Use the Chunkanán ejido entrance. The dispute between communities means touts will try to divert you.' }
  ],
  when: 'November to March. Go early; the trucks queue by mid-morning.',
  stay: 'Half a day.',
  move: 'An hour from Mérida by car to Chunkanán.',
  eat: 'Simple places at the entrance. Mérida or Acanceh on the way back.'
},

'YUC-valladolid': {
  intro: [
    'Valladolid is halfway between Mérida and Cancún, forty minutes from Chichén Itzá, and it is the sensible place to stay for the eastern half of the state. It was founded in 1543 and the centre is a grid of low colonial buildings painted in strong colours around a square with laurels in it.',
    'The Cenote Zací is in the middle of the town, a partly collapsed cavern with a path down into it and a swimming area, which is an unusual thing to have four blocks from a main square. Two more, Dzitnup and Samulá, are seven kilometres west and are cave cenotes of real quality.',
    'The Calzada de los Frailes runs from the centre to the convent of San Bernardino, built in 1552, with a cenote under it. The street has been restored and is now the handsomest in the town, with workshops and small hotels along it.'
  ],
  see: [
    { n: 'Cenote Zací',
      d: 'In the town itself, a half-collapsed cavern with a swimming area and a path down, open late.' },
    { n: 'Dzitnup and Samulá',
      d: 'Seven kilometres west, two cave cenotes with roots hanging to the water and shafts of light.' },
    { n: 'Calzada de los Frailes',
      d: 'A restored street from the centre to the convent, with workshops, galleries and the best small hotels.' },
    { n: 'San Bernardino de Siena',
      d: 'From 1552, fortified, with a cenote beneath the cloister and a light show on the front in the evening.' },
    { n: 'The market',
      d: 'For longaniza, a smoked sausage specific to this town, and the Yucatecan standards.' },
    { n: 'Ek Balam',
      d: 'Half an hour north, with the climbable acropolis, which is the best half day from here.' }
  ],
  when: 'November to March. It is a good base for Chichén Itzá at opening, which is forty minutes away.',
  stay: 'Two nights.',
  move: 'Two hours from Mérida or Cancún, on the toll road between them.',
  eat: 'Longaniza de Valladolid, lomitos, and the cochinita at the market in the morning.'
},

'YUC-ek-balam': {
  intro: [
    'Ek Balam was occupied from about 100 BC and was at its height around 770 to 840 AD under a ruler called Ukit Kan Le’k Tok’, whose tomb was found in 2000 behind a sealed wall on the acropolis, with the stucco facade around it almost perfectly preserved.',
    'That facade is the reason to come. A doorway built as the open jaws of a monster with teeth, flanked by winged figures that look like angels and are not, with seated lords, all modelled in stucco and sealed under a later construction, which is why the detail survives.',
    'The acropolis is a hundred and sixty metres long and thirty-one high and you may still climb it, which almost nowhere in Yucatán now permits. From the top there is forest to the horizon and the Coba pyramid visible on a clear day.'
  ],
  see: [
    { n: 'The stucco facade',
      d: 'A monster-mouth doorway with winged figures and seated lords, sealed by the Maya and therefore preserved.' },
    { n: 'The Acropolis',
      d: 'A hundred and sixty metres long, thirty-one high, and still climbable, which is now rare on the peninsula.' },
    { n: 'The tomb',
      d: 'Of Ukit Kan Le’k Tok’, found in 2000 behind the sealed wall, with a great deal of grave goods.' },
    { n: 'The walls',
      d: 'Two concentric defensive walls around the centre, which is unusual in the northern lowlands.' },
    { n: 'Cenote X’Canche',
      d: 'Two kilometres from the site, run by the local community, reached on foot or by bicycle, with swimming and rappel.' },
    { n: 'The quiet',
      d: 'Half an hour from Valladolid with a tenth of the visitors of Chichén Itzá.' }
  ],
  when: 'November to March. Early, both for the heat and because the acropolis climb is steep.',
  stay: 'Two and a half hours with the cenote.',
  move: 'Half an hour north of Valladolid by car or colectivo.',
  eat: 'At the cenote, run by the community. Valladolid otherwise.'
},

'YUC-ruta-puuc': {
  intro: [
    'The Ruta Puuc is a road south of Uxmal that links four smaller Puuc sites within about twenty kilometres of each other: Kabah, Sayil, Xlapak and Labná. All four were built between roughly 700 and 1000 AD in the same architectural tradition, and all four are substantially quieter than Uxmal.',
    'The Puuc hills have no surface water at all, which is the organising fact of the whole region. Every settlement depended on chultunes, bottle-shaped cisterns cut into the rock and plastered, which collected rainwater from paved catchment areas. When the rains failed, the cities failed with them.',
    'That is why Chaac, the rain god, is carved on everything. The Codz Poop at Kabah has around two hundred and fifty Chaac masks covering its entire facade in rows, which is as emphatic a statement of what mattered here as exists in Mesoamerican architecture.'
  ],
  see: [
    { n: 'Kabah and the Codz Poop',
      d: 'A facade covered in some two hundred and fifty long-nosed Chaac masks in rows, which is unlike anything else.' },
    { n: 'The Labná arch',
      d: 'A corbelled gateway with latticed friezes and miniature thatched huts carved into the stone, which is the finest single object on the route.' },
    { n: 'Sayil',
      d: 'A three-storey palace nearly ninety metres long with ranks of columns, set back in the forest.' },
    { n: 'Xlapak',
      d: 'The smallest, with one restored palace, which takes twenty minutes and is usually entirely empty.' },
    { n: 'The chultunes',
      d: 'Bottle-shaped rainwater cisterns at every site, which is how a city existed in country with no water at all.' },
    { n: 'The road',
      d: 'Twenty kilometres linking all four, which can be done in a morning and is worth doing in that order from Kabah.' }
  ],
  when: 'November to March. Start at Kabah at opening and work south; the sites have no shade.',
  stay: 'Half a day for all four.',
  move: 'A car from Uxmal, which is twenty minutes from Kabah. There is almost no public transport on this road.',
  eat: 'Santa Elena, near Uxmal, has a couple of good places. Nothing on the route itself.'
},

'YUC-loltun': {
  intro: [
    'Loltún is the largest cave system in Yucatán and it has been used by people for a very long time: a human skeleton found here has been dated to around ten thousand years, and the bones of extinct megafauna including mammoth and giant sloth have come out of the deposits.',
    'There are handprints on the walls in negative, made by blowing pigment around a hand, along with painted figures and carvings. A relief of a warrior at the entrance, the Guerrero de Loltún, is in a style that suggests the earliest Maya period.',
    'The name means stone flower in Yucatec Maya, from two chambers where the formations ring when struck and produce a note. The guide will demonstrate this. The tour is about ninety minutes over one and a half kilometres on a lit path, and the ceiling collapses open to the sky at several points.'
  ],
  see: [
    { n: 'The handprints',
      d: 'Negative prints made by blowing pigment around a hand, on the walls of several chambers.' },
    { n: 'The ringing columns',
      d: 'Formations that produce a musical note when struck, which gives the cave its name and which the guide demonstrates.' },
    { n: 'The Guerrero de Loltún',
      d: 'A carved warrior relief at the main entrance, in a very early style.' },
    { n: 'The collapse openings',
      d: 'Several points where the roof has fallen in and trees grow down into the chamber, which are extraordinary.' },
    { n: 'The deposits',
      d: 'Mammoth, bison and giant sloth bones have been excavated here, along with human remains of around ten thousand years.' },
    { n: 'The guided tour',
      d: 'Compulsory, about ninety minutes, with set departure times. There is no walking in on your own.' }
  ],
  when: 'Year round; the cave is a constant temperature. Tours leave at set times, so check before driving out.',
  stay: 'Two hours.',
  move: 'An hour and a half from Mérida, or thirty minutes from Uxmal, which combines with the Ruta Puuc.',
  eat: 'A restaurant at the entrance, and Oxkutzcab nearby has a good market.'
},

'YUC-dzibilchaltun': {
  intro: [
    'Dzibilchaltún is fifteen minutes north of Mérida and was occupied continuously for something like three thousand years, from around 1500 BC until the conquest, which makes it one of the longest-inhabited sites in the Maya world. Over eight thousand structures have been mapped.',
    'The Temple of the Seven Dolls is the reason to come. It has a doorway on each of its four sides and a window above two of them, and at the spring and autumn equinoxes the rising sun shines directly through the building, which is visible from the sacbé running up to it.',
    'The Cenote Xlacah is in the middle of the site, open, forty-four metres deep, and you can swim in it, which very few archaeological sites in Mexico allow. A great deal of pottery and a number of human remains have been dredged from it.'
  ],
  see: [
    { n: 'Temple of the Seven Dolls',
      d: 'With doorways on all four sides and the equinox sun shining straight through, named for figurines found inside.' },
    { n: 'Cenote Xlacah',
      d: 'Open, forty-four metres deep, in the middle of the site, and swimmable, which is unusual.' },
    { n: 'The sacbé',
      d: 'A raised white road running from the central plaza to the temple, which is the equinox sight-line.' },
    { n: 'The equinox',
      d: 'Around 20 March and 22 September, when the sun rises through the doorway. Mérida comes out for it.' },
    { n: 'The open chapel',
      d: 'A sixteenth-century Spanish chapel built within the Maya site, which is a direct statement of succession.' },
    { n: 'The museum',
      d: 'On the Maya from the earliest period to the present, including the colonial and modern periods.' }
  ],
  when: 'November to March. Early in the day, or at an equinox if the timing allows.',
  stay: 'Two hours with a swim.',
  move: 'Fifteen minutes north of Mérida on the Progreso road.',
  eat: 'Nothing at the site. Progreso is ten minutes further on.'
},

'YUC-hacienda-sotuta': {
  intro: [
    'Hacienda Sotuta de Peón is a working henequen estate restored to demonstrate the whole process: the agave cut in the field, the leaves carried in on the plantation railway, crushed in a rasping machine to strip the fibre, dried on racks and baled for export.',
    'Henequen made Yucatán rich between about 1880 and 1950 and the system that produced it was close to serfdom. The estates ran on debt peonage, with Maya and imported Yaqui and Korean labourers bound to the land, and the Mexican revolution and the land reform that followed were a direct response to it.',
    'The estate covers that history alongside the machinery, which is the right thing to do. The visit ends with the plantation trolley running out to a cenote on the land, which is a cave with a ladder down into it and clear water at the bottom.'
  ],
  see: [
    { n: 'The rasping machine',
      d: 'The original German-built machine that strips fibre from the leaf, run for visitors, which is loud and impressive.' },
    { n: 'The field cutting',
      d: 'Agave leaves cut with a coa, which is skilled work done in heat that has not changed.' },
    { n: 'The plantation trolley',
      d: 'Narrow-gauge track with a horse-drawn truck out to the cenote, as the fibre was once carried.' },
    { n: 'The cenote',
      d: 'A cave cenote on the estate, down a ladder, with clear water and formations.' },
    { n: 'The casa principal',
      d: 'The owner’s house, restored with period furniture, which makes the contrast with the workers’ quarters plain.' },
    { n: 'The labour history',
      d: 'Debt peonage, imported Yaqui and Korean workers, and the revolution, which the estate covers rather than avoids.' }
  ],
  when: 'November to March. The tour runs at set times and should be booked.',
  stay: 'Four hours.',
  move: 'Forty minutes south of Mérida by car.',
  eat: 'A restaurant at the hacienda, which does regional food well.'
},

'YUC-progreso': {
  intro: [
    'Progreso is Mérida’s beach, half an hour north, on the Gulf. The water is shallow, warm and a long way from clear, the sand is pale, and the whole thing is entirely uncomplicated: a malecón, a row of fish restaurants and the city on it at the weekend.',
    'The pier is the thing: six and a half kilometres out into the Gulf, built because the water here is so shallow that ships cannot come close. It is the longest pier in Mexico and among the longest anywhere, and cruise ships dock at the far end of it.',
    'Between October and February the nortes blow, which brings cold wind, grey water and the occasional storm. For the rest of the year it is a straightforward beach day and a seafood lunch forty minutes from the centre of Mérida.'
  ],
  see: [
    { n: 'The pier',
      d: 'Six and a half kilometres into the Gulf, the longest in Mexico, built because the water will not take a ship any closer.' },
    { n: 'The malecón',
      d: 'A seafront of restaurants and palapas, with Mérida on it at the weekend and nearly empty midweek.' },
    { n: 'The beach',
      d: 'Shallow, warm and safe, which makes it a family beach rather than a swimming or surfing one.' },
    { n: 'The murals',
      d: 'A substantial programme of large-scale street art across the town in recent years, which has changed how it looks.' },
    { n: 'Chicxulub',
      d: 'Ten minutes east, the village that gives its name to the impact crater that ended the Cretaceous, centred offshore from here.' },
    { n: 'Xcambó',
      d: 'A Maya salt-producing site twenty minutes away, small, with a chapel built on it, almost never visited.' }
  ],
  when: 'March to September. The nortes between October and February bring wind and grey water.',
  stay: 'A day from Mérida.',
  move: 'Thirty minutes north of Mérida by car or frequent bus.',
  eat: 'Fish and ceviche on the malecón, which is the point of the trip.'
},

'YUC-sisal': {
  intro: [
    'Sisal was the main port of Yucatán until Progreso took over in the 1870s, and the fibre that was shipped from here took the town’s name into English as a word for the rope it was made into. The port is gone and what is left is a fishing village of a few thousand people.',
    'There is a Spanish fort of 1811 on the waterfront, a customs house, a wooden pier, and a long beach with almost nothing built along it. Behind the village is a lagoon and mangrove system with flamingos, and the whole area was made a state reserve.',
    'It was given the pueblo mágico designation in 2020, which has brought more attention, and there is a reasonable chance it will change. For now it is what Progreso is not: quiet, undeveloped and entirely a fishing village.'
  ],
  see: [
    { n: 'The fort',
      d: 'From 1811 on the waterfront, small, built against pirates and later against invasion, now restored.' },
    { n: 'The beach',
      d: 'Long, pale and almost empty, with the old wooden pier running out from it.' },
    { n: 'The lagoon',
      d: 'Behind the village, with flamingos, herons and a boat trip through the mangrove channels.' },
    { n: 'The petenes',
      d: 'Islands of taller forest within the mangrove, fed by freshwater springs, which are a rare habitat type.' },
    { n: 'The fishing fleet',
      d: 'Which still works out of here, landing octopus in season, and is the village’s actual business.' },
    { n: 'The quiet',
      d: 'Which is the whole case for coming, and which the new designation may not leave intact.' }
  ],
  when: 'March to September. The nortes bring wind between October and February.',
  stay: 'A day, or a night in one of the few small places.',
  move: 'An hour north-west of Mérida by car.',
  eat: 'Octopus and fish at the village restaurants, which are simple and very good.'
},

'RIV-tulum': {
  intro: [
    'Tulum is the only major Maya city built on the coast, on a bluff about twelve metres above the Caribbean, and it was a walled port that traded obsidian, jade, cacao and salt along the coast and inland. It was occupied late, from about 1200 to the arrival of the Spanish, and was still functioning when they came.',
    'The Castillo sits directly on the cliff edge with the sea behind it, which is why the site photographs the way it does and why it is on every itinerary from Cancún. There is a beach below the ruins reached by a wooden stair, which has opened and closed with turtle nesting and erosion.',
    'The town behind has become something else entirely: a strip of beach hotels, restaurants and bars running several kilometres south, which from around 2015 became internationally fashionable and has attracted a great deal of development, much of it without permits and some of it over cenotes.'
  ],
  see: [
    { n: 'El Castillo',
      d: 'On the cliff edge with the Caribbean behind it, which is the image that defines the site.' },
    { n: 'Temple of the Frescoes',
      d: 'With surviving murals of deities in black, blue and red on the inner walls, viewable from outside.' },
    { n: 'The wall',
      d: 'Three sides of the site are walled, up to five metres thick, with the sea as the fourth, which is unusual for the Maya.' },
    { n: 'The beach below',
      d: 'Reached by a wooden stair from the site, when open, which is the best swim with a Maya temple above it anywhere.' },
    { n: 'The hotel strip',
      d: 'Several kilometres south, which is a different proposition from the ruins and worth knowing about before booking.' },
    { n: 'The cenotes',
      d: 'Gran Cenote, Dos Ojos, Calavera and a dozen others within twenty minutes, which are the better reason to stay here.' }
  ],
  when: 'November to April. The ruins open at eight; be there then, because by ten the coaches have arrived and there is no shade.',
  stay: 'Four nights.',
  move: 'Ninety minutes from Cancún airport by car or shuttle.',
  eat: 'A very good and very expensive restaurant scene on the beach strip, and much better value in the town.'
},

'RIV-cancun': {
  intro: [
    'In 1970 a computer model run by the Mexican government selected a sandbar on the Caribbean coast of Quintana Roo as the site for a planned resort. The island had three caretakers living on it. Work began in 1974 and the Zona Hotelera is now twenty-five kilometres of hotels on a barrier island shaped like a seven.',
    'The sand on the north-facing beaches is coral-derived and stays cool underfoot, and the water is the colour the brochures claim. Hurricane Wilma in 2005 stripped the beaches entirely and the sand was pumped back from offshore, which is an ongoing and expensive piece of maintenance.',
    'Behind the hotel zone is a city of close to a million people that very few visitors see. The downtown has the markets, the local restaurants and the buses to everywhere else on the peninsula, and is a quite different and considerably cheaper place.'
  ],
  see: [
    { n: 'The beaches',
      d: 'Playa Delfines and the north-facing beaches at the top of the seven, which are public as all Mexican beaches are.' },
    { n: 'Museo Maya de Cancún',
      d: 'A serious collection in the hotel zone, with the San Miguelito ruins in the grounds, which almost nobody visits.' },
    { n: 'MUSA',
      d: 'An underwater sculpture museum of over five hundred figures between Cancún and Isla Mujeres, snorkelled or dived.' },
    { n: 'The downtown',
      d: 'Mercado 28 and the Avenida Tulum area, which is where the city actually is and where the food is better and cheaper.' },
    { n: 'Isla Mujeres',
      d: 'Twenty minutes by ferry, which is the easiest escape from the hotel zone.' },
    { n: 'The sargassum',
      d: 'Seasonal, usually worst from April to August, and genuinely affects which beaches are usable. Check current reports.' }
  ],
  when: 'December to April for weather and the least sargassum. The hurricane season runs June to November.',
  stay: 'A base, or a night either side of a flight.',
  move: 'The busiest airport in Mexico, with a bus terminal downtown serving the whole peninsula.',
  eat: 'Downtown rather than the hotel zone. Mercado 28 for cheap, and the Avenida Nader for the city’s better restaurants.'
},

'RIV-cozumel': {
  intro: [
    'Cozumel is a flat limestone island about forty-eight by sixteen kilometres off the Quintana Roo coast, and it was a pilgrimage destination before it was anything else: Maya women travelled here to the shrine of Ixchel, goddess of fertility and medicine, from across the lowlands.',
    'Jacques Cousteau filmed here in 1961 and described the reefs as among the finest in the world, which effectively created the island’s diving industry. The reefs are on the Mesoamerican barrier system, the walls drop steeply, and the current runs north at a pace that makes almost every dive a drift.',
    'The island is also the busiest cruise port in the Caribbean, which means the town of San Miguel is a different place on a four-ship day. The windward east coast has no development at all, a road along it, heavy surf and almost nobody.'
  ],
  see: [
    { n: 'Palancar and Columbia',
      d: 'The classic wall dives on the southern reefs, with coral heads, swim-throughs and a steady drift.' },
    { n: 'Santa Rosa Wall',
      d: 'A vertical wall dropping beyond recreational depth, with overhangs and sponges, which is the signature Cozumel dive.' },
    { n: 'The east coast',
      d: 'Undeveloped, with a road, heavy surf, a few beach bars and almost nobody. Swimming is dangerous on most of it.' },
    { n: 'San Gervasio',
      d: 'The Ixchel shrine in the middle of the island, modest in scale, which was the reason for the pilgrimages.' },
    { n: 'Punta Sur',
      d: 'An eco park at the southern tip with a lighthouse, a lagoon with crocodiles and a good reef off the beach.' },
    { n: 'The cruise schedule',
      d: 'Worth checking. On a four-ship day the town is unrecognisable; on a day with none it is a quiet Mexican island.' }
  ],
  when: 'November to April for visibility and weather. Water temperatures are comfortable year round.',
  stay: 'Four nights for diving.',
  move: 'A forty-five minute ferry from Playa del Carmen, or a small airport with domestic flights.',
  eat: 'In San Miguel away from the waterfront, where the prices halve and the food improves.'
},

'RIV-playa-del-carmen': {
  intro: [
    'Playa del Carmen was a fishing village with a ferry to Cozumel until the 1990s and now has around three hundred thousand people. It grew faster than almost anywhere in Mexico, which is visible in the construction and in the way the street grid simply continues.',
    'The Quinta Avenida runs parallel to the beach for several kilometres, pedestrianised, lined end to end with bars, restaurants and shops. It is busy, loud and entirely given over to visitors, which is either the appeal or the thing to walk away from depending on taste.',
    'The beach north of the ferry pier is good, the diving and cenote access is excellent, and the town is the transport hub for the whole coast. It is a base rather than a destination, which is a reasonable thing for it to be.'
  ],
  see: [
    { n: 'The beach',
      d: 'North of the ferry pier, particularly around Calle 38 and beyond, where the crowds thin and the sand is better.' },
    { n: 'Quinta Avenida',
      d: 'Several kilometres of pedestrian street, which is the town’s centre of gravity and is relentless.' },
    { n: 'The cenotes',
      d: 'Dos Ojos, Chikin Ha, Azul and a dozen more within half an hour, which is the real reason to be based here.' },
    { n: 'The Cozumel ferry',
      d: 'Forty-five minutes from the pier, running every hour or two, which makes the island a day trip.' },
    { n: 'Playacar',
      d: 'The gated resort development south of town, with a small Maya site among the golf course.' },
    { n: 'Puerto Morelos',
      d: 'Half an hour north, a fishing village that has kept its scale, with the reef a few hundred metres offshore.' }
  ],
  when: 'December to April. Sargassum is seasonal and usually worst from April to August.',
  stay: 'Three nights as a base.',
  move: 'Fifty minutes from Cancún airport. The ADO bus terminal connects the whole peninsula.',
  eat: 'Away from the Quinta. The streets inland from Calle 30 have the local restaurants and a third of the prices.'
},

'RIV-holbox': {
  intro: [
    'Holbox is a sand island about forty kilometres long and in places only a few hundred metres wide, separated from the mainland by the Yalahau lagoon. There are no cars: the streets are sand and everything moves by golf cart, bicycle or on foot, which is the first and most obvious thing about it.',
    'It sits where the Caribbean meets the Gulf, which makes the water shallow, warm and milky rather than the clear turquoise of the coast south of it. The island is inside the Yum Balam reserve, and the sandbars at the western end run out for hundreds of metres at knee depth.',
    'Whale sharks gather in the plankton-rich water north of the island from around June to September in numbers that are among the largest aggregations anywhere, and swimming with them under a permit system is the main summer business. On dark nights the water off the eastern beaches is bioluminescent.'
  ],
  see: [
    { n: 'Whale sharks',
      d: 'June to September, in large aggregations north of the island, swum with under a permit system and a strict code.' },
    { n: 'Punta Mosquito',
      d: 'A sandbar at the eastern end with flamingos, pelicans and water to the knees for several hundred metres.' },
    { n: 'The bioluminescence',
      d: 'On moonless nights from about May to September, in the shallows off the eastern beaches.' },
    { n: 'Isla Pájaros',
      d: 'A bird island in the lagoon with frigatebirds, cormorants and a viewing tower, visited by boat.' },
    { n: 'Yalahau',
      d: 'A freshwater spring in the lagoon with a jetty, where pirates are said to have taken on water.' },
    { n: 'The village',
      d: 'Sand streets, golf carts, murals on most walls, and a square that fills in the evening.' }
  ],
  when: 'June to September for whale sharks, November to April for weather. Sargassum can affect the east-facing beaches.',
  stay: 'Four nights.',
  move: 'Two and a half hours from Cancún to Chiquilá, then a twenty-five minute ferry. Cars stay on the mainland.',
  eat: 'Lobster pizza, which is a genuine local institution, and the fish at the beach restaurants.'
},

'RIV-sian-kaan': {
  intro: [
    'Sian Ka’an covers around six thousand five hundred square kilometres south of Tulum: tropical forest, freshwater and brackish marshes, mangrove, a hundred and ten kilometres of coast and the barrier reef offshore. The name is Yucatec Maya and is usually translated as origin of the sky.',
    'It was made a biosphere reserve in 1986 and a World Heritage site in 1987, and the thing that makes it unusual is scale and emptiness: there are about a thousand people living inside it, two villages, one bad road, and more than twenty Maya sites in the forest.',
    'The Maya cut canals through the marshes for trade, and one of them at Muyil can be floated down: you walk through forest to a lagoon, swim or float along a natural and partly artificial channel for about twenty minutes with the current, which is as good as anything on this coast.'
  ],
  see: [
    { n: 'The Muyil canal float',
      d: 'A Maya trade channel through reeds between two lagoons, floated with the current for about twenty minutes.' },
    { n: 'Muyil',
      d: 'The Maya site at the reserve entrance, with a tall pyramid and a boardwalk through the forest to the lagoon.' },
    { n: 'The coastal road',
      d: 'Fifty kilometres of bad sand track from Tulum to Punta Allen, with lagoon on one side and beach on the other.' },
    { n: 'The reef',
      d: 'The barrier reef offshore, snorkelled from Punta Allen, with far fewer boats on it than further north.' },
    { n: 'The birds',
      d: 'Over three hundred species, including roseate spoonbills, jabiru storks and flamingos in the lagoons.' },
    { n: 'Punta Allen',
      d: 'The lobster fishing village at the end of the road, which is where to stay if you want more than a day trip.' }
  ],
  when: 'November to April. The canal float needs no rain in the preceding days and the road is worse in the wet season.',
  stay: 'A day trip, or two nights at Punta Allen.',
  move: 'Half an hour from Tulum to Muyil. Punta Allen is three hours down a sand road requiring high clearance.',
  eat: 'Lobster at Punta Allen, which is what the village catches. Nothing in the reserve itself.'
},

'RIV-cenote-dos-ojos': {
  intro: [
    'Dos Ojos is part of the Sac Actun system, which at over three hundred and seventy kilometres of mapped passage is the longest underwater cave system in the world. The two sinkholes that give it its name are connected by a four hundred metre passage and the water is close to perfectly clear.',
    'The whole peninsula is limestone with no surface rivers, and the rain that falls on it moves through a network of flooded caves to the sea. Cenotes are the points where the roof has collapsed, and there are thought to be upwards of six thousand of them in Yucatán.',
    'For snorkellers there are two open basins with light coming in, formations overhead and a line to follow. For cave divers it is one of the standard destinations in the world, with the bat cave passage and the Pit, a shaft dropping to over a hundred metres with a hydrogen sulphide cloud at forty.'
  ],
  see: [
    { n: 'The two basins',
      d: 'Open sinkholes connected by a passage, snorkelled on a guided line with light from both ends.' },
    { n: 'The formations',
      d: 'Stalactites and columns under water, which formed when the caves were dry during the last glaciation.' },
    { n: 'The bat cave',
      d: 'A passage with an air pocket and a colony overhead, included in the snorkel route.' },
    { n: 'The Pit',
      d: 'A shaft to over a hundred metres with a hydrogen sulphide layer, for trained cave divers only.' },
    { n: 'The clarity',
      d: 'Visibility of tens of metres, which is what makes this and the other cenotes on this coast exceptional.' },
    { n: 'The sunscreen rule',
      d: 'None, at all, including reef-safe. You will be asked to shower. The water system is closed and fragile.' }
  ],
  when: 'Year round, constant temperature. Midday for the light shafts, early for fewer people.',
  stay: 'Two hours.',
  move: 'Twenty minutes north of Tulum on the highway, with a track in from the road.',
  eat: 'Nothing on site. Tulum or Akumal.'
},

'RIV-gran-cenote': {
  intro: [
    'Gran Cenote is five minutes from Tulum on the Cobá road and is the most popular cenote in the area for good reason: it is part open and part cavern, the water is extremely clear, and there are turtles and small fish in it along with formations hanging to the surface.',
    'A boardwalk runs round the open section with steps into the water, and from there you can snorkel under a rock arch into a cavern where stalactites come down to the waterline and the light comes in behind you. It is shallow enough to stand in places and deep enough to need a float in others.',
    'Being five minutes from Tulum means being very busy. It opens at eight and the queue builds from about nine thirty. The sunscreen prohibition is absolute and is enforced with a shower before entry, which is the reason the water is still what it is.'
  ],
  see: [
    { n: 'The cavern',
      d: 'Snorkelled under a rock arch from the open basin, with stalactites to the waterline and light from behind.' },
    { n: 'The turtles',
      d: 'Resident, in the open section, which are entirely unbothered by people.' },
    { n: 'The boardwalk',
      d: 'Round the open basin, with several entry points and bats visible in the roof of the covered part.' },
    { n: 'The clarity',
      d: 'Exceptional even by the standards of this coast, which is why it photographs the way it does.' },
    { n: 'The timing',
      d: 'Open at eight. Arrive then. By ten it is a queue and by midday it is crowded.' },
    { n: 'The alternatives',
      d: 'Cenote Calavera and Cenote Escondido are both within five minutes and have a fraction of the people.' }
  ],
  when: 'Year round. First thing in the morning is the only way to have it to yourself.',
  stay: 'An hour and a half.',
  move: 'Five minutes from Tulum on the Cobá road, reachable by bicycle.',
  eat: 'Nothing beyond a stall. Tulum.'
},

'RIV-coba': {
  intro: [
    'Cobá covered perhaps seventy square kilometres and held somewhere around fifty thousand people at its height between 600 and 900 AD. It was built around five shallow lakes, which in a region with no surface water is why it is here, and the name is usually read as water stirred by wind.',
    'What distinguishes it is the sacbeob, the raised white limestone roads. More than fifty run out from Cobá, one of them a hundred kilometres to Yaxuná near Chichén Itzá, which is the longest Maya road known. They were built up to two and a half metres high and plastered white.',
    'Nohoch Mul is forty-two metres, the tallest structure on the northern peninsula, and was climbable until 2020 when access was closed. The site is spread out enough that bicycles and pedal taxis are the sensible way round it, which is unusual and rather good.'
  ],
  see: [
    { n: 'Nohoch Mul',
      d: 'Forty-two metres, the tallest pyramid in the northern lowlands, no longer climbable but still the centre of the site.' },
    { n: 'The sacbeob',
      d: 'Raised white roads radiating out, one running a hundred kilometres, which you walk along between the groups.' },
    { n: 'The bicycles',
      d: 'Hired at the entrance, which is the right way to cover a site this spread out and is genuinely enjoyable.' },
    { n: 'The ball court',
      d: 'With a carved panel and skull markers, near the entrance group.' },
    { n: 'The stelae',
      d: 'Several under thatched roofs, including one showing a woman ruler, which is relatively rare.' },
    { n: 'The forest',
      d: 'Which the site is entirely inside, with monkeys, toucans and a good deal of shade, unlike Tulum or Chichén.' }
  ],
  when: 'November to April. Open at eight; it is the one major site on this coast where the forest gives some shade.',
  stay: 'Three hours.',
  move: 'Forty-five minutes from Tulum by car or colectivo.',
  eat: 'Simple places at the entrance, and the village of Cobá beside the lake.'
},

'RIV-isla-mujeres': {
  intro: [
    'Isla Mujeres is eight kilometres long and never more than about seven hundred metres wide, twenty minutes by ferry from Cancún. The Spanish named it the island of women after finding clay figures of Ixchel in a shrine at the southern point, which is the goddess the island was dedicated to.',
    'Playa Norte at the northern end is the reason most people come: shallow, calm, white sand, with water that stays waist deep for a long way out. It is consistently named among the best beaches in the Caribbean and it earns that on a weekday morning before the day trippers arrive.',
    'Punta Sur at the other end is the opposite: a rocky point with cliffs, a sculpture park, the remains of the Ixchel shrine and the first place in Mexico to see the sunrise. The whole island can be done on a golf cart in a morning.'
  ],
  see: [
    { n: 'Playa Norte',
      d: 'Shallow, calm, white, and among the best beaches in the Caribbean. Early morning before the ferries.' },
    { n: 'Punta Sur',
      d: 'Cliffs, a sculpture park, the Ixchel shrine remains and the easternmost point of Mexico.' },
    { n: 'MUSA',
      d: 'The underwater sculpture museum between here and Cancún, over five hundred figures, snorkelled or dived.' },
    { n: 'The golf carts',
      d: 'Hired by the hour or day, which is how to see the whole island and is the standard thing to do.' },
    { n: 'Isla Contoy',
      d: 'A bird reserve an hour north, with a visitor cap, which is a serious day trip and worth it.' },
    { n: 'The whale sharks',
      d: 'June to September in the channel north of the island, the same aggregation as Holbox, with boats from here.' }
  ],
  when: 'December to April. Weekdays, and early, because the day trip boats from Cancún arrive from about eleven.',
  stay: 'Two nights, which gets you the island after the ferries leave.',
  move: 'Twenty minutes by ferry from Puerto Juárez in Cancún, running every half hour.',
  eat: 'Fish at the places on the eastern side away from the main street, and the ceviche on Playa Norte.'
},

'RIV-akumal': {
  intro: [
    'Akumal means place of the turtles in Yucatec Maya and green turtles graze the seagrass beds in the bay in numbers, close enough to shore that you can swim out to them. That is the entire reason the place is known and it has been a problem as much as an attraction.',
    'By the mid-2010s several hundred people a day were in the water with the turtles, chasing them, standing on the seagrass and blocking them from surfacing. The bay was closed in 2016 and reopened under a regime of permits, certified guides, roped zones, life jackets and a cap on numbers.',
    'That regime is now enforced and it works, and anyone offering to take you in without it is part of the problem. The reef is a few hundred metres out, the water is shallow and calm, and Yal-Ku lagoon at the northern end is a brackish inlet good for snorkelling without the turtles.'
  ],
  see: [
    { n: 'The turtles',
      d: 'Green turtles grazing seagrass in the bay, snorkelled with a certified guide inside the roped zone.' },
    { n: 'The rules',
      d: 'Guide, life jacket, no touching, no chasing, no flash, stay out of the seagrass. These exist because the bay nearly died.' },
    { n: 'Yal-Ku lagoon',
      d: 'A brackish inlet at the north end where fresh and salt water mix, with a good deal of fish and no turtles.' },
    { n: 'The reef',
      d: 'A few hundred metres offshore, snorkelled or dived, part of the Mesoamerican system.' },
    { n: 'Half Moon Bay',
      d: 'North of the main bay, quieter, with rocky entries and good snorkelling from the shore.' },
    { n: 'Aktun Chen',
      d: 'A cave and cenote park ten minutes inland, which is the alternative if the bay is at capacity.' }
  ],
  when: 'November to April. Sargassum affects the bay seasonally and can make snorkelling pointless.',
  stay: 'Two nights.',
  move: 'Twenty-five minutes north of Tulum on the highway.',
  eat: 'A handful of places on the beach and in the village, reasonable rather than remarkable.'
},

'RIV-bacalar': {
  intro: [
    'Bacalar is a freshwater lagoon forty-two kilometres long and up to two kilometres wide, fed by cenotes and underground springs, sitting on white limestone. The depth varies from a few centimetres to over ninety metres in the cenotes, and because the bottom is pale and the water is clear the colour changes with depth into distinct bands, which is why it is called the lagoon of seven colours.',
    'Along the western shore are stromatolites: layered mounds built by cyanobacteria, which are the oldest form of life in the fossil record and survive as living colonies in only a handful of places. They look like rough grey rock and they are extremely fragile; standing on one destroys decades of growth.',
    'The town above the lagoon has a Spanish fort of 1733, built against the English pirates and Maya raids, and it was held by Maya forces for over half a century during the Caste War of the nineteenth century. The fort is now a museum and the view from the ramparts is the best in the town.'
  ],
  see: [
    { n: 'The colours',
      d: 'Bands of turquoise, green and deep blue according to depth, best seen from a boat in the morning light.' },
    { n: 'The stromatolites',
      d: 'Living colonies along the shore, among the oldest life forms on earth. Do not stand on, touch or kick them.' },
    { n: 'Fuerte de San Felipe',
      d: 'From 1733, with a moat and a drawbridge, holding a museum on the pirates and the Caste War.' },
    { n: 'Cenote Azul',
      d: 'Ninety metres deep, on the edge of the lagoon, a separate dark blue hole with a restaurant on the rim.' },
    { n: 'Los Rápidos',
      d: 'A narrow channel at the southern end with a current you float down, over stromatolites, which needs care.' },
    { n: 'Kayaking at dawn',
      d: 'Which is when the water is flattest and the colours are strongest, and when the motor boats are not out.' }
  ],
  when: 'November to April. The lagoon has had problems with sediment and algae after heavy rain; check recent conditions.',
  stay: 'Three nights.',
  move: 'Four hours from Cancún, or forty minutes from Chetumal, which has an airport.',
  eat: 'Simple places in the town and several good ones on the lagoon shore.'
},

'RIV-xcaret-xel-ha': {
  intro: [
    'Xcaret and Xel-Há are large commercial parks built around natural inlets and cenotes on the Riviera Maya, and they are among the most visited attractions in Mexico. Both take natural features, engineer access to them heavily, and package the result with food, equipment and a programme.',
    'Xcaret is the larger: an underground river you float down, a Maya village reconstruction, a bird aviary, a butterfly pavilion and a three-hour evening show covering Mexican history and regional dance with several hundred performers, which is genuinely impressive. Xel-Há is simpler and is essentially a snorkelling inlet with slides.',
    'Both have attracted criticism for the dolphin and ray enclosures, for the environmental cost of the engineering and for what has been built over the original cenote systems. That criticism is reasonable and so is the observation that for a family with limited time they work extremely well.'
  ],
  see: [
    { n: 'The underground rivers',
      d: 'At Xcaret, floated with a life jacket through lit cave passages, which is the best thing in either park.' },
    { n: 'Xcaret México Espectacular',
      d: 'A three-hour evening show of Mexican history and regional dance with a cast of several hundred.' },
    { n: 'Xel-Há’s inlet',
      d: 'A natural caleta where fresh and salt water meet, snorkelled, with a great deal of fish.' },
    { n: 'The aviary',
      d: 'At Xcaret, large, with scarlet macaws from the park’s own breeding programme, which has released birds into Chiapas.' },
    { n: 'The animal enclosures',
      d: 'Dolphins, rays and manatees in pens. Worth knowing about in advance if that matters to you, and it reasonably might.' },
    { n: 'The cost',
      d: 'Both are expensive and all-inclusive. Booking online well ahead is substantially cheaper than at the gate.' }
  ],
  when: 'Year round. Book ahead and arrive at opening; both fill by mid-morning.',
  stay: 'A full day in either.',
  move: 'Xcaret is ten minutes south of Playa del Carmen, Xel-Há twenty minutes north of Tulum.',
  eat: 'Included in the higher ticket tiers, buffet-style, and perfectly adequate.'
},

'RIV-punta-allen': {
  intro: [
    'Punta Allen is a lobster fishing village of a few hundred people at the end of a sand spit inside Sian Ka’an, reached by fifty kilometres of road that is among the worst in Mexico: sand, potholes, standing water, and three hours in a high vehicle.',
    'That road is the reason the village is what it is. There is no bank, limited electricity, patchy phone signal and no large hotel. The lobster cooperative has managed the fishery here since the 1960s under a system of individual plots that is cited internationally as a model of sustainable small-scale fishing.',
    'The lagoon behind the spit is shallow, full of bonefish and permit, and fly fishing here is well known among people who do that. The reef is a few hundred metres offshore with almost nobody on it, and the village boats will take you out to snorkel it.'
  ],
  see: [
    { n: 'The reef',
      d: 'A few hundred metres offshore, snorkelled from the village boats, with no other boats on it.' },
    { n: 'The fly fishing',
      d: 'Bonefish, permit and tarpon in the lagoon flats, with local guides who have been doing it for decades.' },
    { n: 'The lobster cooperative',
      d: 'A plot-based management system running since the 1960s, which is studied internationally and which the fishermen will explain.' },
    { n: 'The lagoon',
      d: 'Boat trips with dolphins, turtles and birds, inside the biosphere reserve.' },
    { n: 'The road in',
      d: 'Three hours for fifty kilometres. High clearance, no rush, and do not attempt it in a hire car without checking the terms.' },
    { n: 'The quiet',
      d: 'Which is total. There is nothing to do in the evening and that is the whole point.' }
  ],
  when: 'November to April. The road is significantly worse in the wet season and the lobster season opens in July.',
  stay: 'Two nights, which is the minimum that justifies the road.',
  move: 'Three hours from Tulum in a high-clearance vehicle, or a colectivo van from Tulum that runs daily.',
  eat: 'Lobster, at the handful of places in the village, which is what they catch and is extremely good.'
},

'RIV-mahahual': {
  intro: [
    'Mahahual is on the Costa Maya, the stretch of Quintana Roo south of Sian Ka’an, and it is a low-rise beach village with a sand malecón, a reef a few hundred metres offshore and a cruise terminal a few kilometres north that brings a very different crowd on ship days.',
    'The reef here is part of the Mesoamerican system and is in better condition than much of the coast further north because there has been far less development. There are also wrecks, walls and channels, and the diving is the main reason people come.',
    'Offshore is Banco Chinchorro, an atoll about thirty kilometres out and the largest in the northern hemisphere, with around seventy documented wrecks on it, a crocodile population in the mangrove cays and some of the best diving in Mexico. Trips are two hours each way and weather-dependent.'
  ],
  see: [
    { n: 'The house reef',
      d: 'A few hundred metres off the beach, snorkelled or dived, in better condition than most of the coast.' },
    { n: 'Banco Chinchorro',
      d: 'An atoll thirty kilometres out with seventy wrecks, two hours by boat, weather permitting, and exceptional.' },
    { n: 'The crocodiles',
      d: 'On the Chinchorro cays, where saltwater American crocodiles are habituated and snorkelled with by some operators.' },
    { n: 'The malecón',
      d: 'Sand rather than concrete, with restaurants and hammocks along it, which sets the tone of the village.' },
    { n: 'The cruise days',
      d: 'Worth checking. On a ship day the village fills with several thousand people for six hours.' },
    { n: 'Xcalak',
      d: 'An hour south, smaller again, on the Belize border, with a marine park and effectively no tourism.' }
  ],
  when: 'November to April for the calmest seas and the Chinchorro trips. The hurricane season is a real consideration here.',
  stay: 'Three nights.',
  move: 'Four hours from Cancún, or two from Chetumal.',
  eat: 'Fish and lobster at the malecón restaurants, which are inexpensive and good.'
}
};

/* Look-up used by the place page. */
function mxGuide(id){ return MX_GUIDE[id] || null; }
function mxGuideCount(){ return Object.keys(MX_GUIDE).length; }
