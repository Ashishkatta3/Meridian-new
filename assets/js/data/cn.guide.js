/* ===========================================================
   CHINA — the written guide

   One entry per place in cn.places.js, in the same shape as every
   other country in the atlas:

     intro   three paragraphs. What the place is, why it is the way
             it is, and the thing a reader would want to be told
             before deciding whether to go.
     see     six things to do, each with a line saying what it
             actually involves rather than how nice it is.
     when    which months, and why, which in this country usually
             means either the altitude, the heating line or one of
             the two holidays that fill the whole country at once.
     stay    how long it is worth.
     move    how to get there and get around once you are, which
             here nearly always means which high-speed train.
     eat     what to eat, named, and where, because the regional
             cooking changes more across China than across Europe.

   House style, the same as the rest of the atlas: no em dashes,
   and none of the words that make travel writing sound like
   travel writing. Deliberately avoided: "nestled", "boasts",
   "hidden gem", "must-visit", and the construction where every
   sentence opens with a participle.

   CN_WIKI below is the photograph override list: the places whose
   name is not what the article is filed under. The usual reason is
   the fused pinyin generic, where Huangshan is filed as Mount
   Huang, or an older romanisation that stuck.
   =========================================================== */

const CN_WIKI = {
  /* Beijing */
  'BJS-forbidden-city':        'Forbidden City',
  'BJS-great-wall-jinshanling':'Jinshanling',
  'BJS-great-wall-mutianyu':   'Mutianyu',
  'BJS-summer-palace':         'Summer Palace',
  'BJS-hutongs':               'Hutong',
  'BJS-temple-of-heaven':      'Temple of Heaven',
  'BJS-houhai':                'Shichahai',
  'BJS-peking-duck':           'Peking duck',
  'BJS-lama-temple':           'Yonghe Temple',
  'BJS-national-museum':       'National Museum of China',
  'BJS-tiananmen':             'Tiananmen Square',
  'BJS-798':                   '798 Art Zone',
  'BJS-jingshan':              'Jingshan Park',
  'BJS-nanluoguxiang':         'Nanluoguxiang',
  'BJS-fragrant-hills':        'Fragrant Hills',
  'BJS-ming-tombs':            'Ming tombs',
  'BJS-dashilan':              'Dashilan',
  'BJS-panjiayuan':            'Panjiayuan Antique Market',
  'BJS-capital-museum':        'Capital Museum',
  'BJS-cbd-skyline':           'CCTV Headquarters',
  'BJS-olympic-park':          'Olympic Green',
  'BJS-yuanmingyuan':          'Old Summer Palace',

  /* Tianjin */
  'TJN-wudadao':               'Five Great Avenues',
  'TJN-italian-quarter':       'Italian concession of Tianjin',
  'TJN-ancient-culture-street':'Tianjin Ancient Culture Street',
  'TJN-panshan':               'Mount Pan',

  /* Hebei */
  'HEB-chengde':               'Chengde Mountain Resort',
  'HEB-jiankou':               'Jiankou',
  'HEB-gubeikou':              'Gubeikou',
  'HEB-putuo-zongcheng':       'Putuo Zongcheng Temple',
  'HEB-shanhaiguan':           'Shanhai Pass',
  'HEB-qingdong-tombs':        'Eastern Qing tombs',
  'HEB-zhengding':             'Longxing Temple',
  'HEB-baiyangdian':           'Baiyangdian',

  /* Shanxi */
  'SXI-pingyao':               'Pingyao',
  'SXI-yungang':               'Yungang Grottoes',
  'SXI-hanging-temple':        'Hanging Temple',
  'SXI-wutaishan':             'Mount Wutai',
  'SXI-foguang':               'Foguang Temple',
  'SXI-datong':                'Datong',
  'SXI-mount-heng':            'Mount Heng (Shanxi)',
  'SXI-taiyuan':               'Jinci',
  'SXI-qiao-family':           'Qiao Family Compound',
  'SXI-mianshan':              'Mount Mian',

  /* Inner Mongolia */
  'NMG-badain-jaran':          'Badain Jaran Desert',
  'NMG-hulunbuir':             'Hulunbuir',
  'NMG-xilamuren':             'Xilamuren Grassland',
  'NMG-hohhot':                'Hohhot',
  'NMG-genghis-khan':          'Mausoleum of Genghis Khan',
  'NMG-ordos':                 'Kangbashi District',
  'NMG-resonant-sand':         'Kubuqi Desert',

  /* Liaoning */
  'LNG-shenyang-palace':       'Mukden Palace',
  'LNG-dalian':                'Dalian',
  'LNG-lushun':                'Lüshunkou, Dalian',
  'LNG-benxi':                 'Benxi Water Cave',
  'LNG-bingyu':                'Bingyu Valley',

  /* Jilin */
  'JIL-changbaishan':          'Changbai Mountain',
  'JIL-rime':                  'Songhua River',
  'JIL-beidahu':               'Beidahu Ski Resort',
  'JIL-ji-an':                 'Capital Cities and Tombs of the Ancient Koguryo Kingdom',
  'JIL-jilin-city':            'Jilin City',

  /* Heilongjiang */
  'HLJ-harbin-ice':            'Harbin International Ice and Snow Sculpture Festival',
  'HLJ-harbin':                'Harbin',
  'HLJ-mohe':                  'Mohe City',
  'HLJ-siberian-tigers':       'Harbin Siberian Tiger Park',
  'HLJ-wudalianchi':           'Wudalianchi',
  'HLJ-yabuli':                'Yabuli Ski Resort',

  /* Shanghai */
  'SHA-bund':                  'The Bund',
  'SHA-pudong':                'Lujiazui',
  'SHA-french-concession':     'Shanghai French Concession',
  'SHA-shanghai-museum':       'Shanghai Museum',
  'SHA-shanghai-food':         'Shanghai cuisine',
  'SHA-yu-garden':             'Yu Garden',
  'SHA-power-station':         'Power Station of Art',
  'SHA-west-bund':             'Long Museum',
  'SHA-tianzifang':            'Tianzifang',
  'SHA-zhujiajiao':            'Zhujiajiao',
  'SHA-jing-an':               'Jing’an Temple',
  'SHA-longhua':               'Longhua Temple',
  'SHA-moganshan':             'M50 Art District',
  'SHA-nanjing-road':          'Nanjing Road',
  'SHA-propaganda-museum':     'Shanghai Propaganda Poster Art Centre',
  'SHA-sheshan':               'Sheshan Basilica',

  /* Jiangsu */
  'JSU-suzhou-gardens':        'Classical Gardens of Suzhou',
  'JSU-nanjing':               'Nanjing',
  'JSU-suzhou':                'Suzhou',
  'JSU-nanjing-wall':          'City Wall of Nanjing',
  'JSU-nanjing-massacre':      'Nanjing Massacre Memorial Hall',
  'JSU-ming-xiaoling':         'Ming Xiaoling Mausoleum',
  'JSU-tongli':                'Tongli, Jiangsu',
  'JSU-yangzhou':              'Yangzhou',
  'JSU-zhouzhuang':            'Zhouzhuang',
  'JSU-wuxi':                  'Lake Tai',
  'JSU-xuzhou':                'Xuzhou',
  'JSU-lianyungang':           'Lianyungang',

  /* Zhejiang */
  'ZHJ-west-lake':             'West Lake',
  'ZHJ-hangzhou':              'Hangzhou',
  'ZHJ-lingyin':               'Lingyin Temple',
  'ZHJ-longjing':              'Longjing tea',
  'ZHJ-putuoshan':             'Mount Putuo',
  'ZHJ-wuzhen':                'Wuzhen',
  'ZHJ-xitang':                'Xitang',
  'ZHJ-nanxun':                'Nanxun',
  'ZHJ-qiandao':               'Qiandao Lake',
  'ZHJ-shaoxing':              'Shaoxing',
  'ZHJ-tiantai':              'Mount Tiantai',
  'ZHJ-ningbo':                'Tianyi Pavilion',
  'ZHJ-xianju':                'Xianju County',

  /* Anhui */
  'ANH-huangshan':             'Mount Huang',
  'ANH-hongcun':               'Hongcun',
  'ANH-xidi':                  'Xidi',
  'ANH-jiuhuashan':            'Mount Jiuhua',
  'ANH-chengkan':              'Chengkan',
  'ANH-tachuan':               'Tachuan',
  'ANH-tunxi':                 'Tunxi District',
  'ANH-qiyun':                 'Mount Qiyun',
  'ANH-hefei':                 'Hefei',

  /* Fujian */
  'FUJ-gulangyu':              'Gulangyu',
  'FUJ-tulou':                 'Fujian tulou',
  'FUJ-wuyishan':              'Wuyi Mountains',
  'FUJ-quanzhou':              'Quanzhou',
  'FUJ-nanjing-tulou':         'Tianluokeng tulou cluster',
  'FUJ-xiamen':                'Xiamen',
  'FUJ-fuzhou':                'Three Lanes and Seven Alleys',
  'FUJ-taining':               'Taining Global Geopark',
  'FUJ-chongwu':               'Chongwu',
  'FUJ-pingtan':               'Pingtan Island',

  /* Jiangxi */
  'JXI-jingdezhen':            'Jingdezhen',
  'JXI-sanqingshan':           'Mount Sanqing',
  'JXI-wuyuan':                'Wuyuan County',
  'JXI-longhushan':            'Mount Longhu',
  'JXI-lushan':                'Mount Lu',
  'JXI-nanchang':              'Nanchang',

  /* Shandong */
  'SDG-taishan':               'Mount Tai',
  'SDG-qufu':                  'Temple and Cemetery of Confucius and the Kong Family Mansion in Qufu',
  'SDG-qingdao':               'Qingdao',
  'SDG-laoshan':               'Mount Lao',
  'SDG-penglai':               'Penglai Pavilion',
  'SDG-jinan':                 'Baotu Spring',
  'SDG-weihai':                'Liugong Island',
  'SDG-zibo':                  'Zibo',
  'SDG-yantai':                'Changyu Pioneer Wine',

  /* Henan */
  'HEN-longmen':               'Longmen Grottoes',
  'HEN-shaolin':               'Shaolin Monastery',
  'HEN-guoliang':              'Guoliang Tunnel',
  'HEN-kaifeng':               'Kaifeng',
  'HEN-luoyang':               'Luoyang',
  'HEN-songshan':              'Mount Song',
  'HEN-yin-xu':                'Yinxu',
  'HEN-yuntaishan':            'Yuntai Mountain (Henan)',
  'HEN-zhengzhou':             'Henan Museum',

  /* Hubei */
  'HUB-three-gorges':          'Three Gorges',
  'HUB-wudangshan':            'Wudang Mountains',
  'HUB-shennongjia':           'Shennongjia',
  'HUB-enshi':                 'Enshi Grand Canyon',
  'HUB-three-gorges-dam':      'Three Gorges Dam',
  'HUB-wuhan':                 'Wuhan',
  'HUB-yellow-crane':          'Yellow Crane Tower',

  /* Hunan */
  'HUN-zhangjiajie':           'Zhangjiajie National Forest Park',
  'HUN-fenghuang':             'Fenghuang County',
  'HUN-tianmen':               'Tianmen Mountain',
  'HUN-dehang':                'Dehang',
  'HUN-changsha':              'Changsha',
  'HUN-furong':                'Furong Town',
  'HUN-hengshan':              'Mount Heng (Hunan)',
  'HUN-hongjiang':             'Hongjiang',
  'HUN-shaoshan':              'Shaoshan',
  'HUN-yueyang':               'Yueyang Tower',

  /* Guangdong */
  'GDG-dimsum':                'Dim sum',
  'GDG-guangzhou':             'Guangzhou',
  'GDG-kaiping':               'Kaiping Diaolou',
  'GDG-chaozhou':              'Chaozhou',
  'GDG-danxiashan':            'Mount Danxia',
  'GDG-shamian':               'Shamian Island',
  'GDG-shenzhen':              'Shenzhen',
  'GDG-foshan':                'Foshan Ancestral Temple',
  'GDG-meizhou':               'Meizhou',
  'GDG-nanling':               'Nanling National Forest Park',
  'GDG-zhuhai':                'Zhuhai',
  'GDG-zhanjiang':             'Zhanjiang',

  /* Guangxi */
  'GXI-li-river':              'Li River',
  'GXI-yangshuo':              'Yangshuo County',
  'GXI-longji':                'Longji Rice Terraces',
  'GXI-guilin':                'Guilin',
  'GXI-detian':                'Detian Falls',
  'GXI-yulong':                'Yulong River',
  'GXI-huangyao':              'Huangyao',
  'GXI-mingshi':               'Daxin County',
  'GXI-sanjiang':              'Chengyang Bridge',
  'GXI-beihai':                'Weizhou Island',
  'GXI-bama':                  'Bama Yao Autonomous County',
  'GXI-weizhou':               'Nanning',

  /* Hainan */
  'HAI-sanya':                 'Sanya',
  'HAI-yalong':                'Yalong Bay',
  'HAI-wuzhishan':             'Wuzhi Mountain',
  'HAI-wuzhizhou':             'Wuzhizhou Island',
  'HAI-boao':                  'Boao',
  'HAI-haikou':                'Haikou',

  /* Chongqing */
  'CQG-dazu':                  'Dazu Rock Carvings',
  'CQG-chongqing':             'Chongqing',
  'CQG-hotpot':                'Chongqing hot pot',
  'CQG-wulong':                'Wulong Karst',
  'CQG-ciqikou':               'Ciqikou',
  'CQG-fengdu':                'Fengdu Ghost City',

  /* Sichuan */
  'SCH-jiuzhaigou':            'Jiuzhaigou',
  'SCH-chengdu':               'Chengdu',
  'SCH-daocheng-yading':       'Yading Nature Reserve',
  'SCH-emeishan':              'Mount Emei',
  'SCH-huanglong':             'Huanglong Scenic and Historic Interest Area',
  'SCH-panda-base':            'Chengdu Research Base of Giant Panda Breeding',
  'SCH-leshan':                'Leshan Giant Buddha',
  'SCH-sanxingdui':            'Sanxingdui',
  'SCH-siguniang':             'Mount Siguniang',
  'SCH-dujiangyan':            'Dujiangyan',
  'SCH-kangding':              'Tagong',
  'SCH-langmusi':              'Langmusi',
  'SCH-litang':                'Litang County',
  'SCH-bipenggou':             'Li County, Sichuan',
  'SCH-hailuogou':             'Hailuogou',
  'SCH-moxi':                  'Moxi, Sichuan',
  'SCH-zigong':                'Zigong Dinosaur Museum',

  /* Guizhou */
  'GZH-huangguoshu':           'Huangguoshu Waterfall',
  'GZH-xijiang':               'Xijiang Qianhu Miao Village',
  'GZH-zhaoxing':              'Zhaoxing',
  'GZH-libo':                  'Libo County',
  'GZH-jiabang':               'Congjiang County',
  'GZH-zhenyuan':              'Zhenyuan County, Guizhou',
  'GZH-anshun':                'Anshun',
  'GZH-guiyang':               'Qingyan',

  /* Yunnan */
  'YUN-lijiang':               'Old Town of Lijiang',
  'YUN-tiger-leaping':         'Tiger Leaping Gorge',
  'YUN-dali':                  'Dali City',
  'YUN-meili':                 'Meili Snow Mountains',
  'YUN-yuanyang':              'Honghe Hani Rice Terraces',
  'YUN-yulong':                'Jade Dragon Snow Mountain',
  'YUN-erhai':                 'Erhai Lake',
  'YUN-kunming':               'Kunming',
  'YUN-shangri-la':            'Shangri-La City',
  'YUN-stone-forest':          'Stone Forest',
  'YUN-xishuangbanna':         'Xishuangbanna Dai Autonomous Prefecture',
  'YUN-baisha':                'Baisha, Lijiang',
  'YUN-cangshan':              'Cang Mountain',
  'YUN-lugu':                  'Lugu Lake',
  'YUN-tengchong':             'Heshun, Tengchong',
  'YUN-nujiang':               'Nujiang Lisu Autonomous Prefecture',
  'YUN-jianshui':              'Jianshui County',
  'YUN-wild-elephant':         'Wild Elephant Valley',

  /* Tibet */
  'XZG-jokhang':               'Jokhang',
  'XZG-potala':                'Potala Palace',
  'XZG-lhasa':                 'Lhasa',
  'XZG-kailash':               'Mount Kailash',
  'XZG-namtso':                'Namtso',
  'XZG-rongbuk':               'Rongbuk Monastery',
  'XZG-barkhor':               'Barkhor',
  'XZG-drepung':               'Drepung Monastery',
  'XZG-shigatse':              'Tashi Lhunpo Monastery',
  'XZG-yamdrok':               'Yamdrok Lake',
  'XZG-ganden':                'Ganden Monastery',
  'XZG-gyantse':               'Gyantse',

  /* Shaanxi */
  'SHX-terracotta':            'Terracotta Army',
  'SHX-huashan':               'Mount Hua',
  'SHX-xian':                  'Xi’an',
  'SHX-muslim-quarter':        'Great Mosque of Xi’an',
  'SHX-history-museum':        'Shaanxi History Museum',
  'SHX-city-wall':             'Fortifications of Xi’an',
  'SHX-wild-goose':            'Giant Wild Goose Pagoda',
  'SHX-famen':                 'Famen Temple',
  'SHX-hanyangling':           'Han Yang Ling',
  'SHX-bell-tower':            'Bell Tower of Xi’an',
  'SHX-hukou':                 'Hukou Waterfall',
  'SHX-qianling':              'Qianling Mausoleum',
  'SHX-yanan':                 'Yan’an',

  /* Gansu */
  'GSU-mogao':                 'Mogao Caves',
  'GSU-labrang':               'Labrang Monastery',
  'GSU-mingsha':               'Crescent Lake (Dunhuang)',
  'GSU-zhangye-danxia':        'Zhangye National Geopark',
  'GSU-jiayuguan':             'Jiayu Pass',
  'GSU-maijishan':             'Maijishan Grottoes',
  'GSU-yumen':                 'Yumen Pass',
  'GSU-mati-si':               'Mati Temple',
  'GSU-zhagana':               'Zhagana',
  'GSU-bingling':              'Bingling Temple',
  'GSU-lanzhou':               'Lanzhou',
  'GSU-giant-buddha':          'Giant Buddha Temple (Zhangye)',

  /* Qinghai */
  'QHI-kumbum':                'Kumbum Monastery',
  'QHI-qinghai-lake':          'Qinghai Lake',
  'QHI-chaka':                 'Chaka Salt Lake',
  'QHI-bird-island':           'Bird Island (Qinghai Lake)',
  'QHI-qilian':                'Qilian County',
  'QHI-yushu':                 'Yushu City',
  'QHI-mengda':                'Xunhua County',
  'QHI-xining':                'Xining',

  /* Ningxia */
  'NXA-shapotou':              'Shapotou District',
  'NXA-western-xia':           'Western Xia Imperial Tombs',
  'NXA-xumishan':              'Xumishan Grottoes',
  'NXA-yinchuan':              'Yinchuan',
  'NXA-shuidonggou':           'Shuidonggou',

  /* Xinjiang */
  'XJG-kanas':                 'Kanas Lake',
  'XJG-karakul':               'Karakul Lake (Xinjiang)',
  'XJG-kashgar':               'Kashgar',
  'XJG-hemu':                  'Hemu, Xinjiang',
  'XJG-jiaohe':                'Jiaohe Ruins',
  'XJG-id-kah':                'Id Kah Mosque',
  'XJG-kashgar-bazaar':        'Kashgar Bazaar',
  'XJG-turpan':                'Turpan',
  'XJG-sayram':                'Sayram Lake',
  'XJG-tashkurgan':            'Tashkurgan Town',
  'XJG-emin':                  'Emin Minaret',
  'XJG-narat':                 'Nalati Grassland',
  'XJG-urumqi':                'Ürümqi',

  /* Hong Kong */
  'HKG-star-ferry':            'Star Ferry',
  'HKG-victoria-peak':         'Victoria Peak',
  'HKG-central':               'Central, Hong Kong',
  'HKG-tian-tan':              'Tian Tan Buddha',
  'HKG-temple-street':         'Temple Street, Hong Kong',
  'HKG-dragons-back':          'Dragon’s Back',
  'HKG-cheung-chau':           'Cheung Chau',

  /* Macau */
  'MAC-senado':                'Senado Square',
  'MAC-st-pauls':              'Ruins of St. Paul’s',
  'MAC-coloane':               'Coloane'
};

const CN_GUIDE = {
'BJS-forbidden-city': {
  intro: [
    'The Forbidden City was the imperial palace from 1420 to 1912, home to twenty-four emperors of the Ming and Qing, and it is the largest surviving complex of wooden palace architecture in the world: about seventy-two hectares, nine hundred and eighty buildings, and something over eight thousand rooms. Ordinary people could not enter it, which is where the name comes from.',
    'The layout is the argument. Everything is on a single north-south axis, which is also the axis of the whole old city, and the sequence of courtyards gets progressively more private: the three great outer halls for state ceremony, then the gate into the inner court where the emperor actually lived, then the gardens. The buildings are not individually remarkable so much as the rhythm of space, gate, space, gate is, and walking it in order is the only way to understand it.',
    'It is also enormous and exhausting. Roughly forty thousand people a day go through in high season, tickets are sold online with a daily cap and passport details, and they sell out days ahead in summer. The usual mistake is to walk the central axis in the crowd and leave; the side courts on the east and west, including the Treasure Gallery and the Clock Gallery, are where the objects are and where there is room to breathe.'
  ],
  see: [
    { n: 'The central axis in order',
      d: 'The three outer halls then the inner court. The sequence of space and gate is the point, not any one building.' },
    { n: 'The Treasure Gallery',
      d: 'In the northeast courts, with the imperial jade, gold and the Nine Dragon Screen. Extra ticket and worth it.' },
    { n: 'The Clock Gallery',
      d: 'European and Chinese automaton clocks collected by the Qing court, several still demonstrated.' },
    { n: 'The Hall of Supreme Harmony',
      d: 'The largest wooden hall in China, where enthronements happened, on a triple marble terrace.' },
    { n: 'The side courts',
      d: 'East and west of the axis, where the objects and the quiet are. Most visitors never leave the middle.' },
    { n: 'Jingshan park',
      d: 'Directly north, a hill with a pavilion that gives the only view down over the whole roofscape.' }
  ],
  when: 'April to May and September to October. Closed Mondays. Book online days ahead with passport details.',
  stay: 'Four hours, five with the galleries.',
  move: 'Tiananmen East or West subway. One-way route from south to north, so plan an exit; you cannot double back.',
  eat: 'Nothing good inside. Walk out north to the Jingshan hutongs or east to Wangfujing.'
},

'ANH-huangshan': {
  intro: [
    'Huangshan is a range of granite peaks in southern Anhui, and it is the mountain that shaped Chinese landscape painting. The combination of vertical granite columns, Huangshan pine growing out of bare rock, and a cloud sea that fills the valleys below the peaks for a large part of the year is the image that half of classical Chinese art is working from.',
    'It is also a stone staircase. There are something like sixty thousand steps cut into the mountain, mostly Ming and Qing in origin, and the entire visit is spent on them: no scrambling, no route-finding, just climbing and descending flights of stone with handrails. Three cable cars go to the upper ridges, which most people use for at least one direction.',
    'The right way to do it is to stay on top. There are several hotels on the summit ridge, they are expensive and basic, and they let you be on the peaks for sunrise and sunset, which is when the cloud sea and the light do what they are famous for. Day trippers get the middle of the day, which is when it is both most crowded and least photogenic. Numbers are capped and in Golden Week the mountain is genuinely full.'
  ],
  see: [
    { n: 'Sunrise from the ridge',
      d: 'From Bright Summit or Lion Peak. The cloud sea below and the light on the granite is the whole reason to stay up.' },
    { n: 'The West Sea Canyon',
      d: 'A stepped path down into a gorge of granite columns, four hours round, and the best walking on the mountain.' },
    { n: 'The Huangshan pine',
      d: 'Growing out of bare rock on the ridges, individually named and several of them centuries old.' },
    { n: 'Lotus and Celestial Capital peaks',
      d: 'The two highest, both closed on a rotating five-year cycle to let the vegetation recover, so check which is open.' },
    { n: 'The cloud sea',
      d: 'Most reliable in winter and after rain, which is also when the mountain is coldest and least crowded.' },
    { n: 'Hongcun and Xidi',
      d: 'Two Ming and Qing villages at the foot of the mountain, both UNESCO listed, and worth a day of their own.' }
  ],
  when: 'April to May and October to November. Winter has the best cloud seas and the worst cold. Avoid Golden Week entirely.',
  stay: 'Two days and one night on the summit.',
  move: 'High-speed rail to Huangshan North, then a bus to Tangkou. Cable cars up; carry as little as possible.',
  eat: 'Summit hotel food, which is expensive and poor. Tunxi old street at the bottom for Anhui dishes.'
},

'GXI-li-river': {
  intro: [
    'The Li river runs eighty-three kilometres from Guilin to Yangshuo through the most famous karst landscape in the world: limestone towers rising two or three hundred metres straight out of flat paddy, several hundred of them, with the river winding between. It is on the back of the twenty-yuan note.',
    'The limestone was a shallow sea floor some three hundred million years ago, uplifted and then dissolved along joints by rain and groundwater over millions of years, which left the towers standing where the rock was hardest. It is the textbook example of tower karst and the landscape name, fenglin, is used internationally.',
    'The standard trip is a four-hour cruise from Guilin to Yangshuo, on a large boat with a hundred or more people. The better versions are a bamboo raft on the quieter Yulong tributary above Yangshuo, a bicycle along the riverside lanes, or the short stretch from Xingping, which is where the twenty-yuan view actually is and which can be walked. The river is low in winter and the big boats sometimes cannot run the whole way.'
  ],
  see: [
    { n: 'The Xingping stretch',
      d: 'Where the twenty-yuan note view is, walkable along the bank or by small boat, and the best part of the river.' },
    { n: 'The Guilin to Yangshuo cruise',
      d: 'Four hours on a large boat. The classic version, and crowded. Book a morning departure.' },
    { n: 'A bamboo raft on the Yulong',
      d: 'The quieter tributary above Yangshuo, shallower, poled rather than motored, with the towers close on both sides.' },
    { n: 'Cycling the riverside lanes',
      d: 'From Yangshuo out through the paddy between the towers, which is the best way to be in the landscape.' },
    { n: 'The cormorant fishermen',
      d: 'Now largely staged for photographers, and worth knowing that before paying for it.' },
    { n: 'Moon Hill',
      d: 'A natural arch above Yangshuo reached by eight hundred steps, with the whole karst plain from the top.' }
  ],
  when: 'April to October. Water levels are low from December to February and the long cruise may not run.',
  stay: 'Three nights at Yangshuo rather than Guilin.',
  move: 'High-speed rail to Yangshuo. Cruises leave from Guilin; local boats from Xingping.',
  eat: 'Beer fish, river fish cooked with beer, tomato and pepper, which is the Yangshuo dish, and Guilin rice noodles.'
},

'SHX-terracotta': {
  intro: [
    'The Terracotta Army was buried around 210 BC to guard the tomb of Qin Shi Huang, the first emperor, and it was found in 1974 by farmers digging a well. There are something like eight thousand soldiers, a hundred and thirty chariots and six hundred horses, arranged in battle formation in three pits, and the excavation is still going on.',
    'Two things make it extraordinary rather than merely large. Every face is different: the heads were made separately from moulded bodies and individually finished, so the ranks read as a crowd of people rather than a pattern. And they were all painted, in bright mineral pigments, which survive only in traces because the lacquer underlayer curls and flakes within minutes of exposure to dry air, which is the main reason excavation has slowed.',
    'Pit One is the big one, a hangar over a hundred and eighty metres long with the main formation in it, and the view from the entrance is the image everybody knows. Pits Two and Three are smaller and in some ways better, because the figures are at excavation stage and you can see how the work is done. The emperor’s tomb mound itself, a kilometre and a half away, has never been opened.'
  ],
  see: [
    { n: 'Pit One',
      d: 'A hangar over a hundred and eighty metres long with the main formation. Go to the far end as well as the entrance.' },
    { n: 'Pit Three',
      d: 'Small, read as the command post, with the figures and the excavation method visible at close range.' },
    { n: 'The individual faces',
      d: 'Moulded bodies with separately made and finished heads, so no two are the same. Look at them, not the mass.' },
    { n: 'The bronze chariots museum',
      d: 'Two half-scale bronze chariots found near the tomb, which are the finest objects on the site.' },
    { n: 'The paint traces',
      d: 'Explained in the displays, and the reason the excavation is slow: lacquer flakes within minutes of exposure.' },
    { n: 'The tomb mound',
      d: 'A kilometre and a half away, never opened, under a hill. Included on the ticket and almost always empty.' }
  ],
  when: 'April to May and September to October. Go at opening; the coach groups arrive from nine.',
  stay: 'Three hours.',
  move: 'An hour east of Xi’an by bus from the railway station, or a taxi. One ticket covers the pits and the tomb mound.',
  eat: 'Back in Xi’an for the Muslim Quarter, which is twenty times better than anything at the site.'
},

'BJS-great-wall-mutianyu': {
  intro: [
    'Mutianyu is the Great Wall section most visitors to Beijing go to, about seventy kilometres northeast of the city, and it is the right choice for most of them. The wall here is Ming, rebuilt in 1569 on an earlier foundation, restored, with twenty-two watchtowers in two and a half kilometres and a continuous crenellated parapet on both sides, which is unusual.',
    'The siting is why it looks the way it does. The wall runs along a sharp ridge with forested slopes falling away on both sides, so you are looking at the wall snaking over hilltops rather than across open ground. In October the slopes turn, which is the best fortnight of the year here.',
    'It is also managed for visitors in a way that works: a cable car and a chairlift up, a toboggan run down, and a walkable section long enough to get away from the crowd if you go to the ends. Towers One to Six are busy; walk west to Tower Twenty, where the restored wall meets the unrestored, and there will be almost nobody. Badaling, closer to the city, is the one to avoid.'
  ],
  see: [
    { n: 'Walking west to Tower Twenty',
      d: 'Where the restored wall meets the unrestored. Steep, and almost nobody goes beyond Tower Fourteen.' },
    { n: 'The ridge line',
      d: 'The wall over hilltops with forest falling away on both sides, which is what distinguishes this section.' },
    { n: 'The toboggan',
      d: 'A metal chute down from Tower Six, which is unapologetically silly and genuinely good.' },
    { n: 'The double parapet',
      d: 'Crenellations on both sides, which is unusual and reflects the 1569 rebuild.' },
    { n: 'October colour',
      d: 'The slopes turn in the second and third weeks, which is the best fortnight here by a distance.' },
    { n: 'Jiankou',
      d: 'The unrestored section next door, which can be reached on foot from the western end for the fit and careful.' }
  ],
  when: 'April to May and September to October. Mid-October for the colour. Go at opening.',
  stay: 'Four hours plus two hours of travel each way.',
  move: 'Ninety minutes from Beijing. A chartered car or a tour bus; public transport is slow and involves changes.',
  eat: 'The village restaurants at the bottom, which do rainbow trout from the local farms.'
},

'BJS-great-wall-jinshanling': {
  intro: [
    'Jinshanling is a hundred and thirty kilometres northeast of Beijing on the Hebei border, and it is the best Great Wall section within reach of the city. It is Ming, built from 1570 under the general Qi Jiguang, and about ten kilometres of it is walkable with sixty-seven watchtowers, of which only the first few kilometres have been restored.',
    'That partial restoration is the point. You start on rebuilt wall, which is easy walking, and after about two kilometres it becomes original: brick faces missing, parapets collapsed, trees growing out of the paving, steps uneven and in places non-existent. The engineering detail is better here than anywhere else accessible: barrier walls across the walkway, arrow slits, loophole patterns, and towers with brick vaulting still intact.',
    'The classic walk is Jinshanling to Simatai West, about ten kilometres and four to five hours, which used to be the standard trek and has been intermittently closed at the Simatai end. Doing Jinshanling out and back is the reliable version. It is a real walk: steep, loose in places, no handrails on the wild sections, and almost nobody on it compared with Mutianyu.'
  ],
  see: [
    { n: 'The unrestored sections',
      d: 'After about two kilometres the wall becomes original: collapsed parapets, trees in the paving and no handrails.' },
    { n: 'The barrier walls',
      d: 'Cross walls built across the walkway itself to slow anyone who got onto it. Jinshanling has the best examples.' },
    { n: 'The watchtowers',
      d: 'Sixty-seven in ten kilometres, several with brick vaulting intact, which you walk through.' },
    { n: 'The Jinshanling to Simatai walk',
      d: 'Ten kilometres and four to five hours. Intermittently closed at the far end; check before counting on it.' },
    { n: 'Sunrise from the wall',
      d: 'Several guesthouses at the foot let you be on the wall before the gate opens, which is worth arranging.' },
    { n: 'The emptiness',
      d: 'A fraction of Mutianyu’s visitors, because of the distance, which is the main argument for coming here.' }
  ],
  when: 'April to May and September to October. The wall is exposed, hot in July and bitter in January.',
  stay: 'A full day, or a night at a guesthouse below for the sunrise.',
  move: 'Two and a half hours from Beijing. A chartered car; the public bus takes most of a morning.',
  eat: 'The guesthouses at the foot of the wall, which do home cooking, or carry food for the walk.'
},

'SXI-pingyao': {
  intro: [
    'Pingyao is a walled Ming and Qing city in Shanxi, and it is the most complete surviving example of a traditional Han Chinese county town. Six kilometres of city wall from 1370 stand intact, and inside them the street grid, the courtyard houses, the shopfronts, the temples and the government offices are substantially as they were in the nineteenth century.',
    'The reason it survived is that nothing happened to it. Pingyao was the banking centre of Qing China, with the country’s first draft bank founded here in 1823 and about twenty more following, and when that business moved to the coastal cities the town became poor and stayed poor, which meant nobody demolished anything. It was UNESCO listed in 1997.',
    'The walk to make is the wall, six kilometres round the top with the whole town below on one side and the Shanxi plain on the other. Inside, the Rishengchang draft bank is the significant building: the original premises of the institution that invented the Chinese remittance system, with the vaults, the counters and the code books. The town is also genuinely touristed and the main streets are shops; the back lanes are still lived in.'
  ],
  see: [
    { n: 'The city wall',
      d: 'Six kilometres from 1370, complete, walked round the top with the town on one side and the plain on the other.' },
    { n: 'The Rishengchang draft bank',
      d: 'The original 1823 premises of China’s first remittance bank, with the vaults, counters and code books.' },
    { n: 'The county government office',
      d: 'A complete Qing yamen with courtrooms, prison and the magistrate’s quarters, which is rare to see intact.' },
    { n: 'The back lanes',
      d: 'Off the two main streets, where the town is still residential rather than retail.' },
    { n: 'Shuanglin temple',
      d: 'Six kilometres southwest, with over two thousand painted clay figures from the Song to the Ming. Extraordinary.' },
    { n: 'The Qiao family compound',
      d: 'Forty minutes away, a merchant mansion of six courtyards used as the set for Raise the Red Lantern.' }
  ],
  when: 'April to June and September to October. Shanxi is cold and dry in winter and dusty in spring.',
  stay: 'Two nights, in a courtyard guesthouse inside the walls.',
  move: 'High-speed rail to Pingyao Ancient City, then a short ride. No cars inside the walls; everything is walkable.',
  eat: 'Shanxi noodles in every form, Pingyao beef which is a local cured speciality, and the aged vinegar.'
},

'SDG-taishan': {
  intro: [
    'Taishan is the most important of the five sacred mountains of China, and the reason is political rather than scenic. Emperors came here to perform the feng and shan sacrifices, announcing to heaven that a dynasty was legitimate, and the ritual was performed by rulers from the Qin onwards. It is the mountain that confirmed who was entitled to rule.',
    'The ascent is a stone staircase of about six and a half thousand steps from Dai Temple at the bottom to the Jade Emperor Peak at fifteen hundred and forty-five metres, lined the entire way with temples, gates, shrines, vendors, and over a thousand stone inscriptions carved into the rock face. The inscriptions are the real content: two thousand years of emperors, officials and poets leaving their mark, including a Tang imperial text cut into a cliff in gilded characters.',
    'There is a bus to the midway point and a cable car above that, which most people use. The traditional thing is to climb overnight and be on the summit for sunrise, which several thousand people do at weekends, sleeping in coats hired at the top. The eighteen bends, the last steep flight before the South Gate to Heaven, are the hard part and are what everybody remembers.'
  ],
  see: [
    { n: 'The stone inscriptions',
      d: 'Over a thousand cut into the rock along the route, two thousand years of them, including a gilded Tang text.' },
    { n: 'The eighteen bends',
      d: 'The last steep flight before the South Gate to Heaven, which is the hardest and most memorable part.' },
    { n: 'Sunrise from Jade Emperor Peak',
      d: 'Which several thousand people climb overnight for at weekends. Coats are hired at the top.' },
    { n: 'Dai Temple',
      d: 'At the bottom in Tai’an, where the imperial sacrifices began, with Song murals and ancient cypresses.' },
    { n: 'The Azure Clouds temple',
      d: 'Near the summit, dedicated to the goddess of the mountain, and the busiest working shrine on it.' },
    { n: 'The Jingshi valley',
      d: 'A side route with a vast flat rock carved with the Diamond Sutra in characters half a metre across.' }
  ],
  when: 'April to May and September to October. Summer is hot and the summit is crowded. Winter is icy on the steps.',
  stay: 'A full day up and down, or overnight on the summit.',
  move: 'High-speed rail to Tai’an. Buses to the midway gate and a cable car above it, or climb from Dai Temple.',
  eat: 'Tai’an at the bottom. The summit food is expensive and poor, which is what carrying it up does.'
},

'SHA-bund': {
  intro: [
    'The Bund is a kilometre and a half of waterfront on the western bank of the Huangpu in Shanghai, lined with fifty-two buildings put up between about 1900 and 1937 by the banks, trading houses and newspapers of the International Settlement. It is the largest surviving group of pre-war foreign commercial architecture in Asia.',
    'The styles run from Neoclassical through Art Deco to early modernism, and several are substantial buildings by any measure: the Hongkong and Shanghai Bank of 1923 with its domed octagonal banking hall and mosaic ceiling, the Customs House with its clock tower, the Peace Hotel of 1929 in Art Deco, and the Bank of China of 1937 which combines a Chinese roof with an American frame.',
    'The view across the river to Pudong, which forty years ago was farmland and is now a skyline of towers, is the reason most people stand here. The honest advice is to come twice: once in the early morning, when the waterfront belongs to people doing tai chi and the light is on the Bund facades, and once after dark when everything is lit. The HSBC banking hall and the Peace Hotel lobby can both be walked into.'
  ],
  see: [
    { n: 'The HSBC banking hall',
      d: 'In the 1923 building, now a Chinese bank, with an octagonal dome and mosaic ceiling. Walk in; it is open.' },
    { n: 'Early morning on the promenade',
      d: 'Before seven, when the waterfront is tai chi and ballroom dancing and the light is on the facades.' },
    { n: 'The view to Pudong after dark',
      d: 'Which was farmland forty years ago and is now a lit skyline. The most reproduced view in China.' },
    { n: 'The Peace Hotel',
      d: '1929 Art Deco, with the lobby and the old jazz bar, both of which you can go into.' },
    { n: 'Rockbund',
      d: 'The restored block behind the north end, with the art museum and the quieter 1930s buildings.' },
    { n: 'The Huangpu ferry',
      d: 'Two yuan across to Pudong on a working ferry rather than a tour boat, which is the better crossing.' }
  ],
  when: 'April to May and September to November. Shanghai is humid in July and August.',
  stay: 'Two hours, twice.',
  move: 'East Nanjing Road subway. The promenade is raised above the road and runs the full length.',
  eat: 'The Bund restaurants are expensive. Walk inland to the Huanghe Road food street or into the former French Concession.'
},

'XZG-potala': {
  intro: [
    'The Potala Palace stands on a rock a hundred and thirty metres above Lhasa and it was the winter residence of the Dalai Lamas from 1649 until 1959. There are around a thousand rooms over thirteen storeys, and the building is a palace, a fortress, a monastery and a treasury in one structure.',
    'The White Palace was the administrative and residential part, with the Dalai Lamas’ own apartments, which are kept as they were. The Red Palace above it is religious: chapels, assembly halls, and the funerary stupas of eight Dalai Lamas, of which the fifth’s is fourteen metres high and covered in three and a half tonnes of gold. The scale of accumulated wealth in those rooms is difficult to take in.',
    'Visiting is tightly controlled. Tickets are timed and limited, the route is fixed, you have an hour inside from the moment you enter the palace proper, photography is not allowed in the chapels, and you are climbing stairs at three thousand seven hundred metres, which is harder than the number suggests. Everything is arranged by your agency as part of the Tibet permit, and a foreign visitor cannot simply turn up and buy a ticket.'
  ],
  see: [
    { n: 'The Red Palace stupas',
      d: 'Eight Dalai Lamas’ funerary stupas, the fifth’s fourteen metres high and covered in three and a half tonnes of gold.' },
    { n: 'The Dalai Lamas’ apartments',
      d: 'In the White Palace, kept as they were, which are modest in a way the rest of the building is not.' },
    { n: 'The climb',
      d: 'Thirteen storeys of stairs at three thousand seven hundred metres. Acclimatise before you attempt it.' },
    { n: 'The view from the upper terraces',
      d: 'Over Lhasa and the valley, which is the only part of the visit where you are not moving through a queue.' },
    { n: 'Chakpori and the kora',
      d: 'The pilgrim circuit round the base of the rock, which is free, open all day, and more interesting than it sounds.' },
    { n: 'The view from the south square',
      d: 'The photograph everyone takes, best in the early morning before the light goes flat.' }
  ],
  when: 'April to October. Timed tickets, an hour inside, no photography in the chapels. Arranged through your agency.',
  stay: 'Two hours including the climb.',
  move: 'In central Lhasa. Entry is through the Tibet permit arrangement; you cannot buy a ticket independently.',
  eat: 'The Barkhor area afterwards, for Tibetan noodle soup and sweet tea, or a Sichuanese restaurant, of which there are many.'
},

'BJS-summer-palace': {
  intro: [
    'The Summer Palace is a landscape garden of about two hundred and ninety hectares in northwest Beijing, three quarters of it water, and it was the imperial summer retreat. The present form is largely the work of the Qianlong emperor in the 1750s, rebuilt after British and French troops burned it in 1860 and again after 1900, mostly under the Empress Dowager Cixi, who used naval funds to do it.',
    'The design is the thing to understand. Kunming Lake was dug and Longevity Hill raised from the spoil, and then the whole composition was arranged as a sequence of borrowed views: from the long corridor along the north shore, from the Seventeen Arch Bridge, from the top of the hill, each giving a different framing of water, hill and distant pagoda. It is the clearest surviving demonstration of classical Chinese garden theory at imperial scale.',
    'It is also very large, and the common mistake is to see only the north shore. The Long Corridor, the Tower of Buddhist Incense and the Marble Boat are the famous things and they are crowded. The Back Lake area behind the hill, with the Suzhou Street canal and the quieter temples, has a fraction of the people, and renting a boat on the lake is both cheap and the best way to read the composition.'
  ],
  see: [
    { n: 'The Long Corridor',
      d: 'Seven hundred metres of covered walkway along the north shore, painted with fourteen thousand scenes.' },
    { n: 'A boat on Kunming Lake',
      d: 'Cheap, and the only way to see the composition the way the garden was designed to be seen.' },
    { n: 'The Back Lake and Suzhou Street',
      d: 'Behind the hill, a canal with shopfronts, and a fraction of the crowd on the front.' },
    { n: 'The Tower of Buddhist Incense',
      d: 'On the hill, with the whole lake and the Western Hills beyond, and the best view in the garden.' },
    { n: 'The Seventeen Arch Bridge',
      d: 'Out to South Lake Island, with five hundred and forty-four carved lions on the balustrade.' },
    { n: 'The 1860 and 1900 history',
      d: 'Burned twice by foreign troops and rebuilt with naval funds, which is a story the site explains in part.' }
  ],
  when: 'April to May and September to October. The lake freezes in winter and people skate on it.',
  stay: 'Four hours.',
  move: 'Beigongmen subway for the back lake, or Xiyuan for the east gate. Enter at the north and work south to avoid the crowd.',
  eat: 'Tingliguan inside is an imperial-recipe restaurant and expensive. Otherwise eat in the city.'
},

'SXI-yungang': {
  intro: [
    'The Yungang Grottoes outside Datong hold about fifty-one thousand Buddhist statues in two hundred and fifty-two caves, cut into a sandstone cliff between 460 and 525 under the Northern Wei, and they are the earliest of the three great Chinese cave-temple complexes. The Northern Wei were a Xianbei dynasty, not Han, which shows in the work.',
    'That is what makes Yungang more interesting than its scale alone. The earliest caves show strong Gandharan and Central Asian influence: Indian drapery, Greek-derived acanthus, Persian motifs, figures with a distinctly non-Chinese cast, which is the Silk Road arriving in sculptural form. Over sixty-five years of carving you can watch those elements being absorbed into something recognisably Chinese, and the later caves are a different style from the earlier.',
    'Cave Twenty, where the front wall collapsed, has a seated Buddha nearly fourteen metres high sitting in the open, which is the image of the site. Caves Five and Six are the richest, with a seventeen-metre Buddha and walls carved floor to ceiling with narrative panels, much of it still painted. The whole thing is a short walk and well presented, and Datong also has the Hanging Temple and the Yingxian wooden pagoda within a day.'
  ],
  see: [
    { n: 'Cave Twenty',
      d: 'A fourteen-metre seated Buddha in the open where the front wall fell away. The image of Yungang.' },
    { n: 'Caves Five and Six',
      d: 'The richest here: a seventeen-metre Buddha and walls carved and painted floor to ceiling with narrative panels.' },
    { n: 'The Central Asian influence',
      d: 'Gandharan drapery, Greek acanthus and Persian motifs in the early caves, which is the Silk Road in stone.' },
    { n: 'The stylistic change',
      d: 'Sixty-five years of carving, in which the foreign elements are absorbed into something Chinese. Visible in sequence.' },
    { n: 'The surviving paint',
      d: 'Substantial in several caves, much of it Qing overpainting but some original, which the labels distinguish.' },
    { n: 'The Hanging Temple',
      d: 'An hour south, built onto a cliff face on wooden beams, which pairs with this in a day from Datong.' }
  ],
  when: 'May to June and September to October. Datong is at a thousand metres, bitter in winter and dusty in spring.',
  stay: 'Three hours.',
  move: 'Sixteen kilometres west of Datong, which is on the high-speed line from Beijing. A bus or a taxi.',
  eat: 'Datong for Shanxi noodles and the local sliced noodle, daoxiao mian, cut off the dough block with a blade.'
},

'HEN-longmen': {
  intro: [
    'The Longmen Grottoes are cut into limestone cliffs on both sides of the Yi river south of Luoyang, and they hold around a hundred thousand Buddhist statues in over two thousand three hundred caves and niches, carved between 493 and the tenth century. The main period is the Northern Wei and then the Tang, which makes Longmen the record of Chinese Buddhist sculpture at its height.',
    'The Fengxian temple is the reason to come. It is an open-air niche with a seventeen-metre seated Vairocana Buddha, completed in 675 and funded partly by the Empress Wu Zetian, flanked by bodhisattvas, guardian kings and a demon-trampling warrior whose musculature is startling. The face of the Buddha is the single most reproduced piece of Chinese sculpture and is held, on some accounts, to resemble the empress.',
    'The damage is part of the site and is not concealed. A great many heads were removed in the early twentieth century and sold, and pieces from Longmen are in museums across Europe and America, several of which are identified on the labels. The Ten Thousand Buddha Cave, with fifteen thousand small figures carved into its walls in 680, and the Binyang caves, which are Northern Wei and in a quite different style, are the other essentials.'
  ],
  see: [
    { n: 'The Fengxian temple',
      d: 'A seventeen-metre open-air Vairocana of 675 with flanking figures. The high point of Chinese sculpture.' },
    { n: 'The Ten Thousand Buddha Cave',
      d: 'Fifteen thousand small figures carved into the walls in 680, each about four centimetres.' },
    { n: 'The Binyang caves',
      d: 'Northern Wei, earlier and in a quite different style, which shows the change across two centuries.' },
    { n: 'The missing heads',
      d: 'Removed and sold in the early twentieth century, with several identified in foreign museums on the labels.' },
    { n: 'The east bank',
      d: 'Fewer caves and far fewer people, with the best view back across the river to Fengxian.' },
    { n: 'The Xiangshan temple and Bai Juyi’s tomb',
      d: 'Up the hill on the east side, included in the ticket, and almost nobody walks to them.' }
  ],
  when: 'April to May and September to October. The site is exposed and the limestone reflects heat in summer.',
  stay: 'Three hours.',
  move: 'Fourteen kilometres south of Luoyang, which is on the high-speed line. A bus or a taxi. Do both banks.',
  eat: 'Luoyang water banquet, a sequence of mostly soupy dishes that is the city’s own, back in town.'
},

'GSU-mogao': {
  intro: [
    'The Mogao Caves are cut into a cliff outside Dunhuang at the eastern end of the Taklamakan, and there are four hundred and ninety-two decorated caves containing about forty-five thousand square metres of wall painting and over two thousand painted sculptures, made between the fourth and the fourteenth centuries. It is the most important body of Buddhist art in the world.',
    'Dunhuang was the junction where the Silk Road split to go round the desert, and the caves were paid for by merchants, officials and monks over a thousand years, which means the painting records changing styles, dress, music, trade and belief across that entire span in one place. Several caves have Central Asian, Indian and Persian elements alongside Chinese, and the Tang caves in particular are extraordinary.',
    'The practical arrangement is strict and sensible. You book online, watch two films at the visitor centre, are bussed to the cliff, and a guide takes a group of around twenty-five into eight caves chosen from a rotating set, with torches and no photography. Humidity and carbon dioxide from visitors damage the pigment, so the numbers and the rotation are not negotiable. Different tickets give different numbers of caves; the full one is worth the extra.'
  ],
  see: [
    { n: 'The Tang caves',
      d: 'The high point, with flying apsaras, musicians and vast paradise scenes, and the strongest colour on the site.' },
    { n: 'Cave Ninety-six',
      d: 'The nine-storey pavilion on the cliff face, containing a thirty-five-metre seated Buddha of the Tang.' },
    { n: 'The reclining Buddha',
      d: 'In cave One Hundred and Forty-eight, fifteen metres long, with a wall of mourners behind it.' },
    { n: 'The library cave',
      d: 'Cave Seventeen, where fifty thousand manuscripts were found sealed in 1900 and then dispersed abroad.' },
    { n: 'The Dunhuang Academy museum',
      d: 'At the visitor centre, with full-scale replica caves you can photograph and examine at length.' },
    { n: 'The rotation',
      d: 'Eight caves from a rotating set, with torches and no photography. Nobody sees the same eight.' }
  ],
  when: 'May to June and September to October. Book online weeks ahead in summer; the daily cap is enforced.',
  stay: 'Four hours including the films and the bus.',
  move: 'Twenty-five kilometres from Dunhuang. Tickets are booked online only, with passport details, and sell out.',
  eat: 'Dunhuang night market for lamb skewers, donkey meat noodles and apricot juice.'
},

'JSU-suzhou-gardens': {
  intro: [
    'Suzhou has about sixty surviving classical gardens and nine are on the UNESCO list, and together they are the fullest surviving expression of the Chinese scholar garden: a walled compound in which rock, water, plants and architecture are composed to produce a sequence of framed views in a space often no bigger than a tennis court or two.',
    'The principles are consistent and worth knowing before you go in. Nothing is symmetrical and nothing is seen all at once: paths turn, walls have window openings that frame a single view, and a borrowed view brings in a pagoda or a hill from outside the garden. Scale is deliberately ambiguous, so a two-metre rock stands for a mountain and a pond for a lake. Rocks from Lake Tai, eroded into holes, are the characteristic material.',
    'Four are essential and they are different from each other. The Humble Administrator’s Garden is the largest and most watery. The Lingering Garden has the best architecture and the famous Cloud-Capped Peak rock. The Master of the Nets is the smallest and the most perfectly composed. The Garden of the Couple’s Retreat is the quietest. All are crowded by mid-morning and all are best at opening.'
  ],
  see: [
    { n: 'The Master of the Nets',
      d: 'The smallest and most perfectly composed, about half a hectare, and the one to see if you only see one.' },
    { n: 'The Humble Administrator’s Garden',
      d: 'The largest, five hectares, mostly water, with the best lotus and the most varied sequence of views.' },
    { n: 'The Lingering Garden',
      d: 'The best architecture, with the Cloud-Capped Peak, a six-metre Lake Tai rock, as its centrepiece.' },
    { n: 'The window openings',
      d: 'In every garden, framing a single composed view through a wall. Once you see the device you see it everywhere.' },
    { n: 'The Lake Tai rocks',
      d: 'Eroded limestone from the lake, prized for holes and hollows, and the characteristic material of the whole tradition.' },
    { n: 'Going at opening',
      d: 'All of them are crowded from mid-morning. Eight o’clock is a different garden from eleven.' }
  ],
  when: 'April to May and September to November. Lotus in July. Avoid Golden Week.',
  stay: 'Two days for four gardens, taken slowly.',
  move: 'High-speed rail to Suzhou, thirty minutes from Shanghai. The gardens are spread across the old town; use the metro and walk.',
  eat: 'Suzhou food is sweet and delicate: squirrel-shaped mandarin fish, sweet and sour ribs, and the spring biluochun tea.'
},

'ZHJ-west-lake': {
  intro: [
    'West Lake at Hangzhou is six and a half square kilometres of water with hills on three sides and the city on the fourth, and it has been the most celebrated landscape in China for about a thousand years. It is also substantially man-made: the causeways, islands, dykes and plantings were built and rearranged by successive officials, including the poets Bai Juyi and Su Dongpo, who both served as governor here.',
    'That makes it a designed landscape rather than a natural one, and the design is organised around the Ten Scenes, a set of named views codified in the Southern Song and still marked with steles: Lingering Snow on the Broken Bridge, Autumn Moon over the Calm Lake, Evening Bell at Nanping and so on. Each one is a specific place at a specific season or hour, which is a useful framework for a visit.',
    'The way to use the lake is to walk or cycle the Su causeway at dawn, when the city is doing tai chi and the mist is on the water, and to take a boat out to the Three Pools Mirroring the Moon, three small stone pagodas standing in the water which are on the one-yuan note. Longjing, the tea district, is in the hills behind, and Lingyin temple, with carved grottoes and a working monastery, is twenty minutes west.'
  ],
  see: [
    { n: 'The Su causeway at dawn',
      d: 'Nearly three kilometres across the lake, with mist on the water and the city exercising. The best hour here.' },
    { n: 'The Three Pools Mirroring the Moon',
      d: 'Three stone pagodas standing in the water off an island, reached by boat, and on the one-yuan note.' },
    { n: 'Lingyin temple',
      d: 'A working monastery twenty minutes west with Song carved grottoes and a twenty-four-metre camphor-wood Buddha.' },
    { n: 'Longjing',
      d: 'The tea village in the hills behind, where the dragon well tea is grown, with walks through the plantations.' },
    { n: 'Leifeng pagoda',
      d: 'Rebuilt in 2002 over the original foundations, with the best elevated view of the whole lake.' },
    { n: 'The Ten Scenes',
      d: 'Named views codified in the Southern Song, each marked with a stele, which is a good framework for a day.' }
  ],
  when: 'March to May and September to November. Lotus in July, osmanthus in October, and the lake is lovely in snow.',
  stay: 'Two days.',
  move: 'High-speed rail to Hangzhou, an hour from Shanghai. Bicycles everywhere, and boats from several piers.',
  eat: 'Dongpo pork, beggar’s chicken and West Lake vinegar fish. Longjing shrimp is the dish with the tea in it.'
},

'GXI-yangshuo': {
  intro: [
    'Yangshuo is a town of about thirty thousand on the Li river sixty kilometres downstream from Guilin, set among several hundred karst towers, and it has been the base for this landscape since Western backpackers found it in the 1980s. It is now substantially a domestic destination and the centre of town is busy, but the countryside starts within a kilometre.',
    'What to do is get out of the town. Bicycles and electric scooters are rented everywhere, the lanes through the paddy between the towers are flat and quiet, and within twenty minutes you are in farmland with buffalo and towers on all sides. The Yulong river, a tributary, is poled on bamboo rafts and is far better than the main river cruise.',
    'Yangshuo is also the best rock climbing area in Asia. The karst gives steep pocketed limestone with over a thousand bolted routes across a dozen crags, and there is an established climbing scene with shops and guides. Moon Hill, the arch above the town, is both a tourist walk and a serious crag. The cormorant fishing is now largely staged for photographers, and the Impression Liu Sanjie light show on the river is a Zhang Yimou production with six hundred performers that divides opinion sharply.'
  ],
  see: [
    { n: 'Cycling the lanes',
      d: 'Out through the paddy between the towers, flat and quiet within twenty minutes of the town.' },
    { n: 'The Yulong river raft',
      d: 'Bamboo rafts poled down a shallow tributary with the towers close on both sides. Better than the main cruise.' },
    { n: 'Rock climbing',
      d: 'Over a thousand bolted routes on steep pocketed limestone. The best climbing area in Asia, with guides in town.' },
    { n: 'Moon Hill',
      d: 'Eight hundred steps to a natural arch with the whole karst plain below, and a serious crag underneath it.' },
    { n: 'Xingping',
      d: 'Forty minutes upstream, where the twenty-yuan note view is, and a better base than Yangshuo if you want quiet.' },
    { n: 'The light show',
      d: 'Zhang Yimou’s production on the river with six hundred performers. Spectacular or kitsch depending on taste.' }
  ],
  when: 'April to May and September to October. Summer is hot and wet, winter is grey and the water is low.',
  stay: 'Three nights.',
  move: 'High-speed rail to Yangshuo. Bicycles and electric scooters in town; the countryside is flat.',
  eat: 'Beer fish, which is the local dish, and the stuffed Li river snails. Guilin rice noodles for breakfast.'
},

'HUN-zhangjiajie': {
  intro: [
    'Zhangjiajie is a national forest park in northwestern Hunan containing about three thousand quartzite sandstone pillars, many of them over two hundred metres tall and some over four hundred, standing in dense subtropical forest with cloud moving between them. It is the landscape that inspired the floating mountains in Avatar, which the park has leaned into heavily.',
    'The geology is the reason it looks like nothing else. A thick bed of hard quartzite sandstone was lifted and then cut by water along vertical joints, and because the rock is strong enough to stand in columns but splits cleanly, the result is pillars with near-vertical sides and flat tops with trees growing on them. The erosion is continuing: pillars fall.',
    'The park is large, about four hundred and eighty square kilometres with the adjoining areas, and it is organised around cable cars, lifts and shuttle buses, which is the only practical way to cover it. The Bailong lift is a glass elevator three hundred and twenty-six metres up the outside of a cliff. Tianmen Mountain, a separate ticket near the city, has a cable car, ninety-nine hairpin bends and a hole through the mountain. It is extremely busy and the weather is often cloud, which is either the point or a disappointment.'
  ],
  see: [
    { n: 'The Yuanjiajie pillars',
      d: 'Including the Avatar Hallelujah Mountain, reached by the Bailong lift, which is the most photographed area.' },
    { n: 'Tianzi Mountain',
      d: 'The highest viewpoints, with the pillars below and cloud moving between them. Reached by cable car.' },
    { n: 'The Golden Whip Stream',
      d: 'A seven-kilometre walk along a stream on the valley floor, flat, with the pillars rising on both sides. The best walking here.' },
    { n: 'Tianmen Mountain',
      d: 'A separate ticket, with the longest cable car in the world, ninety-nine hairpins and a natural arch.' },
    { n: 'The Bailong lift',
      d: 'A glass elevator three hundred and twenty-six metres up a cliff face, which is a two-minute ride and a queue.' },
    { n: 'The glass bridge',
      d: 'In the Grand Canyon area nearby, a four-hundred-metre glass-floored span, which is a separate thing and a long queue.' }
  ],
  when: 'April to June and September to October. Cloud is frequent in any season. Avoid Golden Week and weekends.',
  stay: 'Three days, with the park ticket valid for four.',
  move: 'High-speed rail or fly to Zhangjiajie. Shuttle buses, cable cars and lifts inside the park; the distances are large.',
  eat: 'Hunan food, which is hot and sour rather than numbing: smoked pork with dried beans, and the local rice wine.'
},

'XZG-jokhang': {
  intro: [
    'The Jokhang is the holiest temple in Tibet. It was founded in the seventh century by Songtsen Gampo and it holds the Jowo Rinpoche, a statue of Shakyamuni as a twelve-year-old brought to Lhasa by his Chinese wife Princess Wencheng, which is the single most venerated object in Tibetan Buddhism.',
    'That status is what makes a visit different from visiting a monument. Pilgrims prostrate full length on the flagstones in front of the door from before dawn, the queue to reach the Jowo statue is of people who have travelled for weeks, and the air inside is thick with butter lamps. Visitors are admitted and are welcome, and the courteous thing is to stay out of the pilgrim queue, walk clockwise, and not photograph people praying.',
    'The architecture is early and mixes Tibetan, Nepalese and Tang elements, with carved wooden door frames and lintels from the original seventh-century structure surviving in places. The roof terrace gives the Potala across the rooftops and is where most photographs are taken. Around the temple runs the Barkhor, the pilgrim circuit, which is as much the experience as the building. A fire damaged part of the complex in 2018 and the full extent was not publicly clarified.'
  ],
  see: [
    { n: 'The Jowo Rinpoche',
      d: 'The seventh-century Shakyamuni statue, the most venerated object in Tibetan Buddhism, in the inner chapel.' },
    { n: 'The prostrating pilgrims',
      d: 'At the door from before dawn. Watch quietly and do not photograph people praying.' },
    { n: 'The roof terrace',
      d: 'With the Potala across the rooftops and the golden finials in the foreground.' },
    { n: 'The original woodwork',
      d: 'Carved door frames and lintels surviving from the seventh-century structure, which is remarkable for Tibet.' },
    { n: 'The Barkhor',
      d: 'The clockwise pilgrim circuit round the temple, which is as much the point as the building.' },
    { n: 'Going early',
      d: 'Before eight, when the pilgrims are there and the visitor queues are not.' }
  ],
  when: 'April to October. Early morning. Closed to visitors in the afternoon on some days; your guide will know.',
  stay: 'An hour and a half.',
  move: 'In central Lhasa at the end of the Barkhor. Visits are part of the Tibet permit arrangement with a guide.',
  eat: 'The Barkhor teahouses for sweet tea and momos, which is where the pilgrims eat.'
},

'HEB-chengde': {
  intro: [
    'Chengde, two hundred and fifty kilometres northeast of Beijing, was the Qing summer capital. The Mountain Resort is a five-hundred-and-sixty-hectare walled park of lakes, grassland, forest and palaces built between 1703 and 1792, and it was where the emperors spent several months a year, received Mongol and Tibetan delegations, and conducted a great deal of actual government.',
    'The political point is in the architecture outside the walls. Eight Outer Temples were built around the resort in Tibetan, Mongol and Han styles, several of them deliberate copies of specific buildings: Putuo Zongcheng is a reduced version of the Potala, Xumi Fushou copies Tashilhunpo at Shigatse. The Qing were a Manchu dynasty ruling Han, Mongol, Tibetan and Uyghur subjects, and these temples are that multi-ethnic claim made in stone.',
    'The resort itself is laid out in three parts: a palace area in Han style, a lake area modelled on the southern gardens including a copy of Suzhou’s Misty Rain Pavilion, and a vast area of grassland and hills behind with Mongol yurts, where the court practised the steppe skills it came from. It is far less visited than the Beijing palaces and the scale means you can be alone in a large part of it.'
  ],
  see: [
    { n: 'Putuo Zongcheng',
      d: 'A reduced copy of the Potala Palace, built 1767, which is the largest of the outer temples.' },
    { n: 'Puning temple',
      d: 'With a twenty-two-metre carved wooden Guanyin with a thousand arms, which is the largest wooden statue in the world.' },
    { n: 'The Mountain Resort grassland',
      d: 'The hill and steppe area behind the lakes, with Mongol yurts, where you can walk for hours alone.' },
    { n: 'The lake area',
      d: 'Modelled on the southern gardens with a copy of Suzhou’s Misty Rain Pavilion on an island.' },
    { n: 'Xumi Fushou',
      d: 'A copy of Tashilhunpo at Shigatse, built for the Panchen Lama’s visit in 1780.' },
    { n: 'The multi-ethnic argument',
      d: 'Tibetan, Mongol and Han architecture around one resort, which is the Qing claim to rule all of them.' }
  ],
  when: 'May to June and September to October. The point of the resort was escaping Beijing heat, so summer works too.',
  stay: 'Two days for the resort and the temples.',
  move: 'High-speed rail from Beijing in under an hour. Buses and taxis between the resort and the outer temples.',
  eat: 'Chengde has a Manchu and Mongol-influenced kitchen: venison, mutton and the local buckwheat noodles.'
},

'FUJ-gulangyu': {
  intro: [
    'Gulangyu is an island of about two square kilometres off Xiamen, and from 1903 to 1941 it was an international settlement administered by thirteen foreign powers. The result is roughly a thousand surviving buildings in a mixture of colonial, Amoy Deco and Chinese styles, on an island with no motor vehicles at all.',
    'The architecture is the UNESCO listing and it is genuinely varied: consulates, churches, mansions built by returned overseas Chinese merchants from Southeast Asia in a style called Amoy Deco that mixes Western form with Chinese detail, and a good deal of decay alongside the restoration. Several of the large houses are open.',
    'The island is also known for pianos, which sounds eccentric and is real: there are more pianos per head here than anywhere in China, a consequence of the missionary schools, and there is a piano museum with a hundred-odd instruments. The island is very busy in the middle of the day with ferry day trippers from Xiamen, and the way to use it is to stay overnight, when the lanes empty entirely after the last boat.'
  ],
  see: [
    { n: 'The back lanes after the last ferry',
      d: 'When the day trippers have gone and the island empties. This is why you stay overnight.' },
    { n: 'Amoy Deco mansions',
      d: 'Built by returned overseas Chinese merchants, mixing Western form with Chinese detail. Several are open.' },
    { n: 'The piano museum',
      d: 'A hundred-odd instruments, which exists because the missionary schools made this the most piano-dense place in China.' },
    { n: 'Shuzhuang Garden',
      d: 'A 1913 private garden on the shore that borrows the sea as part of its composition.' },
    { n: 'Sunlight Rock',
      d: 'The high point, with the whole island, Xiamen and the strait from the top. Crowded; go early.' },
    { n: 'The organ museum',
      d: 'In a former church, with a collection of pipe and reed organs, which is as odd and as good as the piano one.' }
  ],
  when: 'October to December and March to May. Typhoon season runs July to September.',
  stay: 'One night on the island.',
  move: 'Ferries from Xiamen, with separate services for residents and visitors. No vehicles on the island; everything walks.',
  eat: 'Xiamen seafood, satay noodles which came back with the overseas Chinese, and the peanut soup.'
},

'JIL-changbaishan': {
  intro: [
    'Changbaishan is a volcano on the North Korean border and Heaven Lake sits in its caldera at two thousand one hundred and ninety metres: a crater lake about five kilometres across and three hundred and seventy metres deep, which is the deepest in China and among the deepest in the world. The border runs through the middle of it.',
    'It is sacred to both Koreans, who call it Paektu, and to the Manchu, who hold it as their place of origin, and it carries a great deal of political weight on both sides of the border. The volcano produced one of the largest eruptions of the last two thousand years, around 946, which deposited ash as far as Japan.',
    'Seeing the lake is a matter of luck. It is in cloud or fog for a large part of the year and the standard estimate is that you get a clear view on something like one day in three in summer and far less otherwise. Access is by shuttle bus and then either a four-wheel-drive up the switchbacks on the north slope or a stair on the west. The surrounding park has the Changbai waterfall, a sixty-eight-metre drop that is the lake’s outflow, hot springs you can buy eggs boiled in, and the only substantial old-growth forest left in northeast China.'
  ],
  see: [
    { n: 'Heaven Lake',
      d: 'A five-kilometre caldera lake at twenty-one hundred metres with the border through it. Clear perhaps one day in three.' },
    { n: 'The Changbai waterfall',
      d: 'Sixty-eight metres, the lake’s outflow through a gap in the caldera rim, which runs all year.' },
    { n: 'The north and west slopes',
      d: 'Two separate access routes with different views. The north has the switchback road, the west a long stair.' },
    { n: 'The hot springs',
      d: 'At the foot of the waterfall, hot enough to boil eggs in, which are sold at the side.' },
    { n: 'The old-growth forest',
      d: 'The only substantial tract left in northeast China, with Korean pine, on the lower slopes.' },
    { n: 'The 946 eruption',
      d: 'One of the largest of the last two millennia, with ash reaching Japan, which the park explains.' }
  ],
  when: 'July to September for the best chance of a clear lake. The park is open in winter for skiing and the lake freezes.',
  stay: 'Two days to give yourself two chances at the lake.',
  move: 'Fly to Changbaishan or rail to Baihe. Shuttle buses inside the park; separate tickets for each slope.',
  eat: 'Korean-Chinese food in the area, which is the local cuisine: cold noodles, kimchi and dog meat in some places.'
},

'SCH-chengdu': {
  intro: [
    'Chengdu is a city of twenty-one million in the Sichuan basin, and it has a reputation across China for being relaxed about everything, which is a real cultural difference and is noticeable within an hour of arriving. Teahouses, mahjong, ear cleaning in the park, and a general refusal to hurry are the city’s self-image and are also accurate.',
    'It is one of the great food cities. Sichuan cooking is built on the Sichuan peppercorn, which numbs rather than burns, combined with chilli, which produces the mala sensation that nothing outside this region does properly. Hotpot, mapo tofu, dan dan noodles, fuqi feipian and the street snacks of the alleys are all at their source here, and eating is the main reason to stay several days.',
    'The pandas are the other reason. The breeding base on the northern edge of the city holds well over a hundred giant pandas and is the easiest place in the world to see them, and the animals are active and feeding in the early morning and asleep by ten. Beyond those two things the city has Wenshu monastery, the Jinsha archaeological site with Shang-period gold, the Du Fu thatched cottage, and the People’s Park teahouse, which is where the city actually sits.'
  ],
  see: [
    { n: 'The panda breeding base',
      d: 'Over a hundred giant pandas on the city edge. Be there at opening; they are asleep by ten.' },
    { n: 'The People’s Park teahouse',
      d: 'Heming teahouse by the lake, where the city sits all day with bamboo chairs, tea and ear cleaners.' },
    { n: 'Hotpot',
      d: 'Beef tallow, dried chilli and Sichuan peppercorn, eaten for hours. The numbing is the point, not the heat.' },
    { n: 'Wenshu monastery',
      d: 'A working Chan monastery in the city with a vegetarian restaurant and a teahouse in the grounds.' },
    { n: 'The Jinsha site',
      d: 'A Shang-period site found in 2001 with gold, jade and ivory, and a museum built over the sacrificial pits.' },
    { n: 'Sichuan opera',
      d: 'At Shufeng Yayun, with face-changing, fire-spitting and hand shadows. Aimed at visitors and genuinely good.' }
  ],
  when: 'March to June and September to November. The basin is grey and damp in winter and very humid in summer.',
  stay: 'Three nights.',
  move: 'Fly to Tianfu or Shuangliu, or high-speed rail from Xi’an and Chongqing. A good metro.',
  eat: 'Everything. Hotpot, mapo tofu, dan dan mian, zhong dumplings, and the alley snacks around Kuanzhai Xiangzi.'
},

'SCH-jiuzhaigou': {
  intro: [
    'Jiuzhaigou is a Y-shaped valley system in the mountains of northern Sichuan, between about two thousand and four thousand five hundred metres, holding over a hundred lakes, a series of travertine terraces and several waterfalls, in forest that turns in October. The water colour is the reason it is famous: an intense blue and green that comes from dissolved calcium carbonate and from algae on the lake floors.',
    'The valley is in Tibetan and Qiang country and the name means nine village valley, after the Tibetan settlements in it, several of which are still inhabited. The lakes are dammed by travertine, which is calcium carbonate deposited by the water itself, and in several places you can see submerged fallen trees coated in it, which is what makes the lake beds the colour they are.',
    'A 2017 earthquake damaged the valley significantly, destroyed one lake entirely and closed the park for two years, and it reopened with a daily visitor cap and a changed route. The park is run on shuttle buses up the valley arms with boardwalks between stops, and the right way to do it is to take the bus to the top and walk down, which most people do not. October colour is the peak and the cap means tickets sell out weeks ahead.'
  ],
  see: [
    { n: 'Five Flower Lake',
      d: 'The most intensely coloured, with submerged travertine-coated trunks visible through the water.' },
    { n: 'The Shuzheng lakes',
      d: 'A chain of travertine-dammed pools stepping down the valley, walked on boardwalk between shuttle stops.' },
    { n: 'Nuorilang falls',
      d: 'Three hundred and twenty metres wide, at the junction of the valley arms, damaged in 2017 and recovered.' },
    { n: 'Walking down rather than up',
      d: 'Take the shuttle to the top of an arm and walk down the boardwalk. Almost nobody does and it is the whole visit.' },
    { n: 'October colour',
      d: 'The peak fortnight, when the larch and birch turn against the blue water. Tickets sell out weeks ahead.' },
    { n: 'Huanglong',
      d: 'Two hours away, travertine terraces climbing to three thousand six hundred metres, which pairs with this.' }
  ],
  when: 'Late September to late October for colour, May to June for meltwater. Daily cap; book well ahead.',
  stay: 'Two days.',
  move: 'Fly to Jiuzhai Huanglong airport, or eight hours by road from Chengdu. Shuttle buses inside the park.',
  eat: 'Tibetan and Sichuanese in the valley towns. Yak and barley at the higher villages.'
},

'BJS-temple-of-heaven': {
  intro: [
    'The Temple of Heaven is a two-hundred-and-seventy-hectare walled park in southern Beijing, built in 1420, and it was where the emperor performed the annual sacrifice at the winter solstice to report to heaven on the state of the empire and ask for a good harvest. It was the single most important ritual of the imperial year.',
    'The architecture is a diagram of Chinese cosmology and it is unusually legible. Round shapes stand for heaven and square for earth, so the complex sits in a square enclosure with circular buildings on it. The Hall of Prayer for Good Harvests is a triple-eaved circular building thirty-eight metres high on a three-tier marble terrace, built entirely of wood with no nails and no external beams, with twenty-eight columns: four for the seasons, twelve for the months, twelve for the two-hour divisions of the day.',
    'The Circular Mound Altar is the actual sacrifice platform, three concentric terraces with everything arranged in multiples of nine, which was the imperial number. Standing in the centre of the top terrace, your voice comes back at you from the surrounding balustrade, which was intended. The Echo Wall and the Triple Sound Stones work on the same principle. The park itself is also where thousands of older Beijing residents come to exercise, sing, dance and play cards in the mornings, which is worth being there for.'
  ],
  see: [
    { n: 'The Hall of Prayer for Good Harvests',
      d: 'A thirty-eight-metre circular wooden hall with no nails, twenty-eight columns and a triple roof of blue tile.' },
    { n: 'The Circular Mound Altar',
      d: 'Three terraces arranged in multiples of nine. Stand in the centre of the top and your voice returns to you.' },
    { n: 'The park at seven in the morning',
      d: 'Thousands of older residents exercising, singing, dancing and playing cards. Free with a park ticket.' },
    { n: 'The Echo Wall',
      d: 'A curved wall that carries a whisper the length of it, which works and which everybody tries.' },
    { n: 'The cosmology',
      d: 'Round for heaven, square for earth, nines for the emperor. The whole plan is readable once you know the code.' },
    { n: 'The cypress grove',
      d: 'Several hundred old cypresses in the western part of the park, with almost nobody in it.' }
  ],
  when: 'April to May and September to October. Early morning for the park and the light on the blue tile.',
  stay: 'Two and a half hours.',
  move: 'Tiantandongmen subway. Buy the through ticket, which covers the buildings as well as the park.',
  eat: 'Qianmen to the north for Peking duck at one of the old houses, or the Hongqiao market area.'
},

'BJS-hutongs': {
  intro: [
    'The hutongs are the lanes of old Beijing and the courtyard houses that line them. The grid was laid out from the thirteenth century and at its height there were around three thousand named lanes, built around the siheyuan, a house of four single-storey wings enclosing a courtyard, entered through a gate off the lane.',
    'Most of them are gone. Demolition through the second half of the twentieth century and especially in the run-up to the 2008 Olympics removed the great majority, and the surviving areas are now protected, gentrified in part, and still largely residential. What remains is concentrated in a few districts: around Houhai and the Drum Tower, in Dongsi and Nanluoguxiang, and in the Dashilan area south of Qianmen.',
    'The experience is a matter of walking rather than seeing. Nanluoguxiang is the commercialised one and is a shopping street with cafes. The lanes either side of it are residential: bicycles, public toilets because many houses have none, vegetable sellers, people sitting outside in the evening. The Dashilan and Yangmeizhu areas south of Qianmen are less restored and in some ways better. Several courtyards are open as museums, including the Mei Lanfang and Guo Moruo houses.'
  ],
  see: [
    { n: 'The lanes off Nanluoguxiang',
      d: 'Residential, with bicycles, vegetable sellers and people outside in the evening. The main street is shops.' },
    { n: 'Dashilan and Yangmeizhu',
      d: 'South of Qianmen, less restored, with old shopfronts and a working rather than curated character.' },
    { n: 'The Drum and Bell Towers',
      d: 'In the middle of the northern hutongs, with a drum performance and a view over the grey roofs.' },
    { n: 'A siheyuan museum',
      d: 'The Mei Lanfang or Guo Moruo house, which show the courtyard plan furnished and intact.' },
    { n: 'The public toilets',
      d: 'Which are everywhere because many houses still have none. It is worth noticing what the lanes actually are.' },
    { n: 'The demolition history',
      d: 'Three thousand lanes reduced to a few hundred, mostly in the late twentieth century, which the protected areas acknowledge.' }
  ],
  when: 'April to May and September to October. Evenings, when the lanes are in use.',
  stay: 'Half a day on foot.',
  move: 'Shichahai or Nanluoguxiang subway. Walk; the rickshaw tours are overpriced and go nowhere interesting.',
  eat: 'A courtyard restaurant in the lanes, or the Gui Jie ghost street for late-night crayfish and hotpot.'
},

'SHA-pudong': {
  intro: [
    'Pudong is the east bank of the Huangpu in Shanghai, and in 1990 it was farmland and warehouses. The decision to develop it as a special economic zone produced, in thirty years, a financial district with three of the tallest buildings in the world in one cluster, which is the most compressed piece of skyline building anywhere.',
    'The three are worth distinguishing. The Jin Mao Tower of 1999, eighty-eight storeys, is the best designed, a stepped pagoda-derived form in steel and glass. The Shanghai World Financial Center of 2008 is the one with the trapezoidal hole at the top, nicknamed the bottle opener, with a glass-floored observation deck in the opening at four hundred and seventy-four metres. Shanghai Tower, finished in 2015, is six hundred and thirty-two metres with a twisting double skin and the fastest lifts in the world.',
    'The Oriental Pearl tower of 1994, with its spheres, is the older landmark and is now the least impressive of them, though the Shanghai History Museum in its base is good. The honest advice about the observation decks is to pick one: the Shanghai Tower for height, the World Financial Center for the glass floor, or, better than either, the bar on the eighty-seventh floor of the Hyatt in the Jin Mao, where a drink costs less than a ticket and the view is the same.'
  ],
  see: [
    { n: 'The Jin Mao Tower',
      d: 'The best designed of the three, a stepped form derived from a pagoda, with a bar on the eighty-seventh floor.' },
    { n: 'The Shanghai Tower',
      d: 'Six hundred and thirty-two metres with a twisting double skin and the fastest lifts in the world.' },
    { n: 'The World Financial Center',
      d: 'The bottle opener, with a glass-floored deck in the trapezoidal opening at four hundred and seventy-four metres.' },
    { n: 'The Shanghai History Museum',
      d: 'In the base of the Oriental Pearl tower, and much better than its location suggests.' },
    { n: 'The Hyatt bar instead of a ticket',
      d: 'Eighty-seventh floor of the Jin Mao. A drink costs less than an observation deck and the view is the same.' },
    { n: 'The thirty-year history',
      d: 'Farmland in 1990. The before-and-after photographs in the history museum are the most striking thing here.' }
  ],
  when: 'April to May and September to November. Clear days are not guaranteed; check visibility before buying a ticket.',
  stay: 'Three hours.',
  move: 'Lujiazui subway. The riverside promenade faces the Bund, and the Huangpu ferry crosses for two yuan.',
  eat: 'The towers have expensive restaurants. Cross to the Bund side or go into the old Pudong lanes behind Lujiazui.'
},

'SHA-french-concession': {
  intro: [
    'The former French Concession covers a large part of central Shanghai and it was administered by France from 1849 to 1943, separately from the International Settlement to its north. What it left is the most pleasant urban fabric in any Chinese city: plane-tree streets, lane housing, 1920s and 1930s villas and apartment blocks, and a street pattern that curves rather than grids.',
    'The architecture is the subject. Shikumen lane houses, a Shanghai type combining a Chinese courtyard plan with a Western terrace form behind a stone gate, run in blocks off the main streets. Above them are Art Deco apartment buildings, Spanish and Tudor revival villas, and the occasional piece of serious modernism. Wukang Road, Sinan Road and Yuyuan Road are the ones to walk.',
    'A great deal has been demolished and a great deal more has been restored into retail, which is the argument about Xintiandi and Tianzifang: both are shikumen blocks turned into shopping and eating districts, and whether that counts as preservation is contested. The lanes that are still residential, which is most of them away from the retail nodes, are the better walk. The site of the first congress of the Chinese Communist Party, in 1921, is a shikumen house in Xintiandi.'
  ],
  see: [
    { n: 'Wukang Road',
      d: 'Plane trees, 1920s villas and the Normandie apartment building at the junction. The best street in Shanghai.' },
    { n: 'The shikumen lanes',
      d: 'A Chinese courtyard plan behind a Western terrace front and a stone gate. Still residential away from the retail.' },
    { n: 'The 1921 congress site',
      d: 'A shikumen house in Xintiandi where the Communist Party held its first congress, now a museum.' },
    { n: 'Sinan Mansions and Fuxing Park',
      d: 'Villas, a French-laid-out park, and older residents doing tai chi and ballroom dancing in the mornings.' },
    { n: 'Tianzifang',
      d: 'A lane block converted to galleries and shops, more organic than Xintiandi and less corporate.' },
    { n: 'The Art Deco',
      d: 'Shanghai has one of the largest concentrations of 1930s Deco in the world. Once you look for it, it is everywhere.' }
  ],
  when: 'April to May and September to November. The plane trees are at their best in October.',
  stay: 'A day on foot.',
  move: 'Shanxi South Road, Jiashan Road or Changshu Road subway. This is a walking district and the only one in the city.',
  eat: 'Shanghainese at a neighbourhood place: hongshao rou, xiaolongbao and drunken shrimp. Also the best coffee in China.'
},

'SHA-shanghai-museum': {
  intro: [
    'The Shanghai Museum holds the best general collection of Chinese art in the country, which is a strong claim given the Palace Museum exists, and it is justified by the breadth: ancient bronzes, ceramics, painting, calligraphy, seals, jade, furniture, coins and minority costume, each gallery curated to a standard that is unusual in China.',
    'The bronze gallery is the single best thing. Chinese ritual bronze from the Shang and Zhou is one of the great achievements of metalwork anywhere, the chronological sequence here is complete, and the labelling explains the casting technique and the inscriptions properly. The ceramics gallery runs from Neolithic painted pottery through Tang sancai and Song monochromes to Ming and Qing porcelain, and the Song pieces are the ones to slow down for.',
    'The painting and calligraphy galleries rotate because of light exposure, so what is up varies, and the furniture gallery, with Ming hardwood pieces, is small and excellent. The old building on People’s Square, a 1996 structure shaped after a bronze ding vessel, remains open, and a much larger new building opened in Pudong in 2024 with the collection split between them, so check which galleries are where before going.'
  ],
  see: [
    { n: 'The bronze gallery',
      d: 'A complete Shang and Zhou sequence with the casting technique and inscriptions properly explained. The best thing here.' },
    { n: 'The Song ceramics',
      d: 'Monochrome glazes of a subtlety that nothing later matches. Slow down for the Ru, Guan and Jun wares.' },
    { n: 'The Ming furniture',
      d: 'A small gallery of hardwood pieces, which is the high point of Chinese furniture and is rarely shown well.' },
    { n: 'The painting and calligraphy',
      d: 'Rotated because of light exposure, so what is up changes. Check before going if there is something you want.' },
    { n: 'The minority costume gallery',
      d: 'Textiles and dress from the non-Han peoples, which almost no other major museum in China gives space to.' },
    { n: 'Which building',
      d: 'A new Pudong building opened in 2024 with the collection split. Confirm which galleries are where.' }
  ],
  when: 'Any month. Free, with timed online booking. Closed Mondays.',
  stay: 'Three hours.',
  move: 'People’s Square subway for the old building, or the Pudong site. Book the free timed ticket online.',
  eat: 'Into the former French Concession, or the Huanghe Road food street behind People’s Square.'
},

'HEN-shaolin': {
  intro: [
    'The Shaolin Temple on Mount Song in Henan was founded in 495 and it is the place where Chan Buddhism, which became Zen in Japan, is traditionally held to have been established by the Indian monk Bodhidharma in the sixth century. It is also the origin of Shaolin kung fu, which grew out of the monks’ physical training.',
    'The honest position on the martial arts is that the connection is real and the presentation is commercial. There are several thousand students at schools around the temple, the training is serious, and the daily demonstrations are a show. The temple itself is a working monastery with monks in residence, and the two things coexist somewhat uneasily.',
    'The Pagoda Forest is the thing most worth the visit: two hundred and forty-odd brick funerary pagodas of abbots and senior monks, from the Tang to the Qing, standing in a grove, which is a thousand years of architectural change in one place. The Chuzu temple, up the hill, is a Song building of 1125 with the oldest surviving timber frame in the area. There is also a cave associated with Bodhidharma, reached by a long climb, and a cable car above it.'
  ],
  see: [
    { n: 'The Pagoda Forest',
      d: 'Two hundred and forty brick funerary pagodas from the Tang to the Qing in a grove. A thousand years in one place.' },
    { n: 'The Chuzu temple',
      d: 'A 1125 Song building up the hill with the oldest timber frame on the mountain, and almost nobody at it.' },
    { n: 'The kung fu demonstration',
      d: 'A show, performed several times daily, with genuinely skilled performers from the schools.' },
    { n: 'The training schools',
      d: 'Several thousand students around the temple, training in the open, which is more interesting than the show.' },
    { n: 'Bodhidharma’s cave',
      d: 'A long climb above the temple, or a cable car most of the way, with the monastery below.' },
    { n: 'The temple itself',
      d: 'Still a working Chan monastery with resident monks, which coexists uneasily with the commerce around it.' }
  ],
  when: 'April to May and September to October. Avoid weekends and Golden Week; the site fills completely.',
  stay: 'Four hours.',
  move: 'Ninety minutes from Zhengzhou or Luoyang, both on the high-speed line. Buses and tours run from both.',
  eat: 'The vegetarian food at the temple restaurants, and Luoyang or Zhengzhou for Henan noodles afterwards.'
},

'SCH-leshan': {
  intro: [
    'The Leshan Buddha is seventy-one metres tall, carved into a cliff at the confluence of three rivers in southern Sichuan between 713 and 803, and it is the largest stone Buddha in the world. It was commissioned by a monk called Haitong, who is said to have blinded himself to prove his sincerity when officials tried to divert the funds.',
    'The purpose was practical as well as devotional. The confluence was dangerous to shipping and the project removed an enormous quantity of rock from the cliff, which was dumped into the river and changed the currents, and the boat traffic did become safer. The figure has a drainage system built into it, channels behind the ears and in the folds of the robe, which has kept it standing for twelve hundred years.',
    'There are two ways to see it and both are worth doing. From a boat on the river you get the whole figure at once, which takes about twenty minutes and is the only way to see the scale. From the site you walk down a stair cut into the cliff beside it, from the head to the feet, which takes you past the toes, each of which is big enough to sit on. The stair is a single-file queue in high season and can take two hours.'
  ],
  see: [
    { n: 'The boat view',
      d: 'Twenty minutes on the river with the whole seventy-one-metre figure at once, which is the only way to see the scale.' },
    { n: 'The cliff stair',
      d: 'Cut beside the figure from the head to the feet, past toes big enough to sit on. A single-file queue in season.' },
    { n: 'The drainage system',
      d: 'Channels behind the ears and in the robe folds, which is why it has survived twelve hundred years.' },
    { n: 'The Haitong story',
      d: 'The monk who began it and is said to have blinded himself to prove his sincerity. Explained at the site.' },
    { n: 'The Wuyou temple',
      d: 'On the hill beside the Buddha, with a hall of a thousand painted arhat figures, all different.' },
    { n: 'Emeishan',
      d: 'An hour away, the sacred mountain, which is the usual pairing with this in two days from Chengdu.' }
  ],
  when: 'April to May and September to October. Go at opening if you intend to do the stair.',
  stay: 'Four hours with the boat and the stair.',
  move: 'An hour and a half from Chengdu by high-speed rail to Leshan. Boats leave from the pier near the site.',
  eat: 'Leshan is a serious food town in its own right: bobo chicken, sweet skin duck and the local tofu.'
},

'SCH-emeishan': {
  intro: [
    'Emeishan is the highest of the four sacred Buddhist mountains of China at three thousand and ninety-nine metres, and it has been a pilgrimage site since the first century, with the first Buddhist temple in China traditionally built here. There are about thirty monasteries on the mountain, several of which take guests.',
    'The classic ascent is a two or three day walk up stone steps from the foot through subtropical forest, then temperate, then fir and rhododendron, sleeping in monasteries. Most people now take a bus to Leidongping and a cable car to the summit, which can be done in a day from Chengdu and misses most of the mountain.',
    'Two things define the experience. The first is the monkeys: Tibetan macaques on the middle section are habituated, aggressive and expert at taking food and bags, and they are a genuine nuisance rather than a charming feature. The second is the cloud. The summit, with its gilded forty-eight-metre Samantabhadra statue, is above the cloud layer for much of the year, and the phenomenon of standing in sun above a sea of cloud is why the mountain was regarded as it was. The Golden Summit is also very cold, with snow from November to April.'
  ],
  see: [
    { n: 'The Golden Summit',
      d: 'Three thousand and seventy-seven metres, with a gilded forty-eight-metre Samantabhadra, often above the cloud.' },
    { n: 'Walking up from the foot',
      d: 'Two or three days on stone steps through changing forest, sleeping in monasteries. What almost nobody does.' },
    { n: 'The monasteries',
      d: 'About thirty on the mountain, several taking guests. Wannian and Qingyin are the two most worth stopping at.' },
    { n: 'The cloud sea',
      d: 'From the summit, above the layer, which is the phenomenon that made the mountain sacred.' },
    { n: 'The macaques',
      d: 'Habituated, aggressive and expert thieves on the middle section. Carry nothing loose and do not feed them.' },
    { n: 'Leshan',
      d: 'An hour away, the seventy-one-metre cliff Buddha, which pairs with this.' }
  ],
  when: 'April to May and September to October. Snow on the summit November to April. Cloud is frequent all year.',
  stay: 'Two days minimum, three to walk it.',
  move: 'High-speed rail from Chengdu to Emeishan, then buses up to Leidongping and a cable car.',
  eat: 'Monastery vegetarian food on the mountain, which is simple and good, and Sichuanese at the foot.'
},

'SCH-panda-base': {
  intro: [
    'The Chengdu Research Base of Giant Panda Breeding is on the northern edge of the city and it holds well over a hundred giant pandas, which makes it the easiest place in the world to see them and by a wide margin the largest captive population.',
    'The programme is a serious one. Giant pandas are notoriously difficult to breed, the base has developed the techniques that made captive breeding work, and animals from here have been released into the wild and have been sent to zoos worldwide on loan. The base also works on red pandas, which wander semi-free through parts of the grounds and are easier to see than the giant ones.',
    'The practical thing to know is the timing. Pandas eat for several hours in the early morning and then sleep, and by ten in the morning the enclosures contain motionless black and white heaps. The base opens at half past seven and the first hour and a half is the entire visit; after that you are looking at sleeping animals in a crowd. The nursery, with cubs if there are any that season, is the other thing worth timing for, and cub season is late summer and autumn.'
  ],
  see: [
    { n: 'The first ninety minutes',
      d: 'From opening at half past seven, when they are eating. By ten they are asleep and the visit is over.' },
    { n: 'The nursery',
      d: 'Cubs if there are any that season, which is late summer and autumn. The queue for it is long.' },
    { n: 'The red pandas',
      d: 'Semi-free in parts of the grounds, more active than the giant ones and much easier to see.' },
    { n: 'The breeding programme',
      d: 'Explained properly in the displays, including why captive breeding was so difficult and what solved it.' },
    { n: 'The sub-adult enclosures',
      d: 'Where the young animals climb and play, which is the most animated part of the base.' },
    { n: 'Dujiangyan base',
      d: 'An hour out of the city, smaller, quieter and with a release-training focus, if the main base is too crowded.' }
  ],
  when: 'Any month. Half past seven in the morning, which is not negotiable if you want to see anything awake.',
  stay: 'Two and a half hours.',
  move: 'Northern edge of Chengdu, on the metro to Panda Avenue, then a short ride. Book the timed ticket online.',
  eat: 'Back into Chengdu. There is nothing worth eating at the base.'
},

'SHX-huashan': {
  intro: [
    'Huashan is the western of the five sacred mountains of China, two thousand one hundred and fifty-four metres of granite rising out of the Wei valley plain, and it is the one with the reputation for being frightening. Its five peaks are connected by ridges with sheer drops, and sections of the route are stairs cut into near-vertical rock with chains to hold.',
    'The most notorious part is the plank walk on the south peak: a line of wooden boards about thirty centimetres wide bolted to a vertical cliff face, with a chain to clip a harness to, which you traverse with a few hundred metres of air below. It is now equipped with harnesses and is a separate paid attraction, and it is genuinely exposed. The Heavenly Stairs and the Thousand Foot Precipice on the main route are nearly as steep and have no harnesses.',
    'There are two cable cars, to the north and west peaks, and most visitors use them. The traditional ascent is the Soldier’s Path from the village, which takes five to six hours of continuous stairs. A great many people climb overnight to be on the east peak for sunrise, which means a crowded summit in the dark and a long cold wait. Taoist temples sit on several of the peaks and there are still a few resident monks.'
  ],
  see: [
    { n: 'The plank walk',
      d: 'Thirty-centimetre boards bolted to a vertical cliff with a harness chain. A separate ticket and genuinely exposed.' },
    { n: 'The Heavenly Stairs',
      d: 'Near-vertical steps cut into the rock with chains, on the main route, with no harness.' },
    { n: 'Sunrise from the east peak',
      d: 'Which many people climb overnight for. Crowded, cold and worth it on a clear morning.' },
    { n: 'The five peaks ridge',
      d: 'Walking between them, which takes most of a day from the cable car and is the real objective.' },
    { n: 'The Taoist temples',
      d: 'On several peaks, with a few resident monks, including one at the summit of the south peak.' },
    { n: 'The Soldier’s Path',
      d: 'The traditional five to six hour ascent on continuous stairs from the village, which the cable cars bypass.' }
  ],
  when: 'April to May and September to October. Ice makes the exposed sections dangerous in winter. Avoid Golden Week.',
  stay: 'A full day, or overnight for sunrise.',
  move: 'High-speed rail from Xi’an to Huashan North in thirty minutes, then a bus to the cable cars or the village.',
  eat: 'The summit stalls are expensive. Eat in Huayin at the foot, or back in Xi’an.'
},

'SHX-xian': {
  intro: [
    'Xi’an was the capital of thirteen dynasties including the Han and the Tang, when as Chang’an it was the largest city in the world with perhaps a million people, and it was the eastern terminus of the Silk Road. That history is the reason the city has what it has, and it is the single best base for Chinese archaeology.',
    'The Ming city wall is the thing that makes Xi’an feel different from other Chinese cities: fourteen kilometres of rampart, twelve metres high and wide enough at the top to cycle round, completely intact and enclosing the old city. Cycling it takes about two hours and is the best introduction to the place.',
    'The Muslim Quarter behind the Drum Tower is the other essential. The Hui community has been in Xi’an since the Tang and the quarter has a Ming mosque laid out like a Chinese temple with no dome and a pagoda-form minaret, and a food culture of lamb, wheat and spice that is quite different from the rest of China: roujiamo, paomo, biangbiang noodles, persimmon cakes. Along with the Terracotta Army, the Shaanxi History Museum and the Big Wild Goose Pagoda, three days here is not too many.'
  ],
  see: [
    { n: 'Cycling the city wall',
      d: 'Fourteen kilometres of Ming rampart, intact, wide enough to cycle. Two hours and the best introduction to the city.' },
    { n: 'The Muslim Quarter',
      d: 'Hui food and a Ming mosque laid out as a Chinese temple. Roujiamo, paomo, biangbiang noodles.' },
    { n: 'The Shaanxi History Museum',
      d: 'The best collection of Zhou, Qin, Han and Tang material anywhere, including the Hejiacun gold hoard.' },
    { n: 'The Terracotta Army',
      d: 'An hour east, eight thousand figures from around 210 BC, and the reason most people come to the city.' },
    { n: 'The Big Wild Goose Pagoda',
      d: 'Built in 652 for the sutras Xuanzang brought from India, sixty-four metres and leaning slightly.' },
    { n: 'Hanyangling',
      d: 'A Han imperial tomb north of the city with a museum built over the pits, walked on glass above the figures.' }
  ],
  when: 'April to May and September to October. Xi’an is hot in July and cold and often hazy in winter.',
  stay: 'Three nights.',
  move: 'High-speed rail from Beijing in four and a half hours. A good metro, and the walled old city is walkable.',
  eat: 'The Muslim Quarter, repeatedly. Yangrou paomo, roujiamo, biangbiang noodles and liangpi.'
},

'JSU-suzhou': {
  intro: [
    'Suzhou is a city of about twelve million thirty minutes from Shanghai by train, and it was founded in 514 BC on a canal network that made it one of the richest cities in China for a thousand years. The silk trade and the scholar-official class that the wealth supported produced the gardens the city is now known for.',
    'The old town is a rectangle inside a moat, laid out on the original grid with canals still running through it, and although a great deal was demolished in the twentieth century the remaining lanes along Pingjiang Road and Shantang Street give a good idea of what a canal city looked like. The outer new districts, including a Singapore-built industrial park, are where the twelve million actually live.',
    'Beyond the nine UNESCO gardens there is the Suzhou Museum, designed by I. M. Pei, who was from a Suzhou family, in a building that reinterprets the garden tradition in white walls and grey stone. Tiger Hill has a leaning Song pagoda. The silk museum covers two thousand years of the trade. Kunqu opera, the oldest surviving form of Chinese opera, originated here and is performed in small theatres, which is worth an evening.'
  ],
  see: [
    { n: 'The nine listed gardens',
      d: 'The Master of the Nets, the Humble Administrator’s and the Lingering Garden are the three to do if time is short.' },
    { n: 'The Suzhou Museum',
      d: 'By I. M. Pei, who was from a Suzhou family, reinterpreting the garden tradition in white walls and grey stone.' },
    { n: 'Pingjiang Road',
      d: 'A canal lane with the old grid, bridges and houses, which is the best surviving piece of the water city.' },
    { n: 'Kunqu opera',
      d: 'The oldest surviving Chinese opera form, which originated here, performed in small theatres most evenings.' },
    { n: 'Tiger Hill',
      d: 'With a Song brick pagoda that leans more than the one at Pisa, and a garden at the foot.' },
    { n: 'The silk museum',
      d: 'Two thousand years of the trade that paid for everything else, with looms and a mulberry garden.' }
  ],
  when: 'April to May and September to November. Lotus in July. Avoid Golden Week entirely.',
  stay: 'Two or three nights.',
  move: 'High-speed rail, thirty minutes from Shanghai. A metro, and the old town is walkable and cyclable.',
  eat: 'Suzhou food is sweet and delicate: squirrel mandarin fish, sweet and sour ribs, and the biluochun green tea.'
},

'JSU-nanjing': {
  intro: [
    'Nanjing was the capital of China at several points, most significantly under the early Ming from 1368 and again as the Republic of China capital from 1927, and it has the physical remains of both: the longest city wall ever built, at thirty-five kilometres with about twenty-five surviving, and a Republican-era government quarter of 1930s buildings.',
    'It is also the site of one of the worst atrocities of the twentieth century. After the Japanese army took the city in December 1937, somewhere between an estimated two hundred thousand and three hundred thousand civilians and prisoners were killed and tens of thousands of women raped over about six weeks. The Nanjing Massacre Memorial Hall is built over a mass grave and is a serious, difficult and essential visit, and understanding that this history is still politically live between China and Japan is part of being here.',
    'Beyond that the city is one of the more livable in China: tree-lined, with the Purple Mountain on its eastern edge holding the Ming Xiaoling tomb, the Sun Yat-sen mausoleum and a good deal of forest. The Nanjing Museum is one of the three best in the country. Confucius Temple on the Qinhuai river is the old entertainment quarter, now commercial but with boats on the canal in the evening.'
  ],
  see: [
    { n: 'The Massacre Memorial Hall',
      d: 'Built over a mass grave, covering the six weeks from December 1937. Difficult, serious and essential.' },
    { n: 'The Ming city wall',
      d: 'Twenty-five of an original thirty-five kilometres surviving, walkable in several sections, with the Zhonghua gate complex.' },
    { n: 'Ming Xiaoling',
      d: 'The tomb of the first Ming emperor on Purple Mountain, with the sacred way and its stone animals.' },
    { n: 'The Nanjing Museum',
      d: 'One of the three best in China, with the Republic-era street reconstruction in the basement.' },
    { n: 'Sun Yat-sen mausoleum',
      d: 'Three hundred and ninety-two steps up Purple Mountain to the tomb of the republic’s founder.' },
    { n: 'The Republican quarter',
      d: 'The 1930s government buildings along Zhongshan Road, which are a distinct and underappreciated architectural period.' }
  ],
  when: 'April to May and October to November. Nanjing is one of the three furnaces of China in July and August.',
  stay: 'Two nights.',
  move: 'High-speed rail, ninety minutes from Shanghai or four hours from Beijing. A good metro.',
  eat: 'Salted duck, which is the city’s dish, duck blood and vermicelli soup, and the Qinhuai snacks.'
},

'XZG-lhasa': {
  intro: [
    'Lhasa sits at three thousand six hundred and fifty metres in a valley of the Kyichu river, and the altitude is the first thing a visitor has to deal with: arriving by air means a headache, poor sleep and breathlessness on stairs for a day or two, and the standard advice to do nothing at all on the first day is correct rather than cautious.',
    'The city divides sharply. The Barkhor area around the Jokhang is the Tibetan old town: whitewashed buildings, the pilgrim circuit, prayer wheels, people prostrating, teahouses, and a density of religious life that is the reason to come. The newer parts west and south are Han Chinese in population and appearance, with the full apparatus of a modern Chinese provincial capital, and the contrast is not subtle.',
    'A visit requires a Tibet Travel Permit, which must be arranged in advance through a registered agency with a booked itinerary and a guide, cannot be obtained on arrival, and takes two to three weeks. Permits are usually suspended around early March. Within those constraints Lhasa is remarkable: the Potala, the Jokhang, Drepung and Sera monasteries, and the Norbulingka summer palace are all here, and the pilgrim circuits are free and open all day.'
  ],
  see: [
    { n: 'The Barkhor',
      d: 'The clockwise pilgrim circuit round the Jokhang, walked by tens of thousands a day. Free and open all day.' },
    { n: 'The Jokhang',
      d: 'The holiest temple in Tibet, with the seventh-century Jowo statue. Early morning for the pilgrims.' },
    { n: 'The Potala',
      d: 'Timed ticket, an hour inside, thirteen storeys of stairs at thirty-six hundred metres. Arranged by your agency.' },
    { n: 'Sera monastery',
      d: 'For the afternoon debating, held in the open in a courtyard, which is the best thing in Lhasa after the Barkhor.' },
    { n: 'Drepung',
      d: 'Once the largest monastery in the world, built into a hillside west of the city, with a long kora round it.' },
    { n: 'Doing nothing on day one',
      d: 'Thirty-six hundred and fifty metres. Resting the first day is the difference between a good week and a bad one.' }
  ],
  when: 'April to October. Permits are usually suspended around early March. Winter is sunny, cold and nearly empty.',
  stay: 'Four nights, of which the first is for acclimatising.',
  move: 'Fly to Lhasa, or the train from Xining, which is two days and acclimatises you gradually. Permit through an agency.',
  eat: 'Tibetan noodle soup, momos and sweet tea in the Barkhor teahouses. There is also a great deal of Sichuanese.'
},

'XZG-namtso': {
  intro: [
    'Namtso is a salt lake at four thousand seven hundred and eighteen metres, about two hours north of Lhasa over a pass at five thousand one hundred and ninety, and it is one of the highest large lakes in the world: roughly two thousand square kilometres of intensely blue water with the Nyenchen Tanglha range, rising above seven thousand metres, along the southern shore.',
    'It is one of the three holy lakes of Tibet and it is circled by pilgrims, a circuit of about three hundred kilometres that takes several weeks on foot. Most visitors go to Tashi Dor on a peninsula at the southeastern corner, where there are two rock outcrops with a hermitage and prayer flags, and a short climb gives the lake, the peninsula and the range at once.',
    'The altitude is the thing to take seriously. Four thousand seven hundred metres is high enough that a night here without acclimatising can make people genuinely unwell, and the accommodation at Tashi Dor is unheated concrete rooms or tents, with no reliable oxygen and a long drive to help. The sensible approach is a day trip from Lhasa after several days at altitude, or an overnight only if you are well adjusted. The road is closed by snow from roughly November to April.'
  ],
  see: [
    { n: 'Tashi Dor',
      d: 'The peninsula with two rock outcrops, a hermitage and prayer flags, and a short climb for the whole view.' },
    { n: 'The Nyenchen Tanglha range',
      d: 'Above seven thousand metres along the southern shore, snow-covered all year, across the water.' },
    { n: 'The Lakenla pass',
      d: 'Five thousand one hundred and ninety metres on the road in, with the lake appearing below as you come over.' },
    { n: 'The colour',
      d: 'A blue that comes from depth, altitude and mineral content, and that does not photograph as it looks.' },
    { n: 'The pilgrim circuit',
      d: 'Three hundred kilometres round the lake, walked over several weeks, with people on it in the summer months.' },
    { n: 'The altitude',
      d: 'Forty-seven hundred metres. A day trip after acclimatising is much safer than an unheated night up here.' }
  ],
  when: 'May to September. The road is closed by snow from about November to April.',
  stay: 'A long day from Lhasa, or one night if well acclimatised.',
  move: 'Two hours north of Lhasa with your guide and driver as part of the permit arrangement.',
  eat: 'Instant noodles and yak at Tashi Dor, which is all there is. Carry food and a great deal of water.'
},

'XZG-rongbuk': {
  intro: [
    'Rongbuk is a monastery at five thousand one hundred metres on the northern side of Everest, and the base camp a few kilometres above it is the point from which the mountain’s entire north face is visible in one view, from the glacier at the bottom to the summit at eight thousand eight hundred and forty-nine metres. It is the most complete view of Everest available from anywhere.',
    'The monastery is the highest in the world and was founded in 1902, destroyed in the 1960s and partly rebuilt, with a handful of monks. The guesthouse there is where most visitors sleep, in unheated rooms at five thousand one hundred metres, which is the highest a great many people will ever spend a night and is uncomfortable.',
    'The practical arrangements change. The road is paved to the monastery, the last stretch to base camp is by shuttle bus or on foot, and the Chinese authorities have periodically restricted access, closed the base camp to non-climbers and moved the viewing point, which they did in 2019 citing rubbish. What is currently permitted should be confirmed through your agency before booking. Everest permits are additional to the Tibet permit. On a clear morning with the plume blowing off the summit it is worth every part of the journey.'
  ],
  see: [
    { n: 'The north face at dawn',
      d: 'The whole mountain from the glacier to the summit in one view, with the plume off the top on a windy morning.' },
    { n: 'Rongbuk monastery',
      d: 'The highest monastery in the world at five thousand one hundred metres, with a handful of monks.' },
    { n: 'The Pang La pass',
      d: 'Five thousand two hundred metres on the road in, with Everest, Lhotse, Makalu and Cho Oyu all visible at once.' },
    { n: 'The night at altitude',
      d: 'Unheated rooms at five thousand one hundred metres. The highest night most visitors ever spend, and hard.' },
    { n: 'The glacier snout',
      d: 'The Rongbuk glacier below the face, which has retreated visibly and is monitored.' },
    { n: 'The access rules',
      d: 'Restricted and changed more than once since 2019. Confirm what is currently permitted before booking.' }
  ],
  when: 'April to May and September to October, which are the clearest. The road is often closed in winter.',
  stay: 'One night, within a week-long Tibet itinerary.',
  move: 'Two days by road from Lhasa via Shigatse. Everest permits are additional to the Tibet permit.',
  eat: 'The monastery guesthouse, which is instant noodles and tea. Carry food.'
},

'XZG-kailash': {
  intro: [
    'Mount Kailash is a six-thousand-six-hundred-and-thirty-eight-metre peak in far western Tibet, and it is sacred to Hindus, Buddhists, Jains and Bon followers, which makes it arguably the most widely venerated mountain in the world. It has never been climbed and climbing it is not permitted.',
    'What people do instead is the kora, a circuit of fifty-two kilometres round the base, which Tibetan pilgrims complete in a single day and most visitors do in three. It crosses the Drolma La at five thousand six hundred and thirty metres, which is the highest point and the hard part, and passes four monasteries. Some pilgrims prostrate the entire circuit, which takes several weeks.',
    'This is the remotest significant destination in Tibet. The drive from Lhasa is a thousand two hundred kilometres and three or four days, or it can be reached from Kathmandu. Permits are additional and include a military permit for the border region. Lake Manasarovar, also sacred, is a day away and is usually combined. The whole trip takes two weeks and requires real acclimatisation beforehand; people die on the kora most years, almost always from altitude.'
  ],
  see: [
    { n: 'The kora',
      d: 'Fifty-two kilometres round the base in three days, over the Drolma La at five thousand six hundred and thirty metres.' },
    { n: 'The Drolma La',
      d: 'The high pass on the second day, hung with prayer flags and the belongings pilgrims leave behind.' },
    { n: 'The north face',
      d: 'From Dirapuk monastery on the first night, which is the most striking view of the mountain.' },
    { n: 'Lake Manasarovar',
      d: 'A day away, also sacred, at forty-six hundred metres, with its own circuit and hot springs.' },
    { n: 'The prostrating pilgrims',
      d: 'Who do the whole circuit full length on the ground over several weeks. You will pass some.' },
    { n: 'The acclimatisation',
      d: 'Not optional. People die on this circuit most years and it is nearly always altitude. Build in a week first.' }
  ],
  when: 'May to early October. The kora is impassable in winter. Saga Dawa in May or June is the main pilgrimage month.',
  stay: 'Two weeks for the whole trip, three days for the kora.',
  move: 'Three or four days by road from Lhasa, or from Kathmandu. Tibet, alien travel and military permits all required.',
  eat: 'Guesthouse and tent food on the circuit. Carry supplies; there is very little.'
},

'XZG-barkhor': {
  intro: [
    'The Barkhor is the clockwise circuit around the Jokhang temple in Lhasa, about a kilometre long, and it is simultaneously a pilgrimage route, a market and the social centre of the Tibetan old town. Tens of thousands of people walk it every day, most of them pilgrims, many turning prayer wheels, some prostrating the whole way.',
    'The direction matters and is not optional: clockwise, with the temple on your right, which is Buddhist practice. Bon followers walk anticlockwise and you will occasionally see someone doing so. Walking against the flow is both rude and physically difficult in the density.',
    'Around the circuit are stalls selling prayer flags, butter, incense, juniper, jewellery and religious objects, and behind them the lanes of the old town with teahouses, courtyard buildings and workshops. There is heavy security: checkpoints, cameras, armed police, and visitors should expect their permit and passport to be checked. Photography of security personnel and installations is not permitted and the restriction is enforced. Early morning and early evening are when the circuit is fullest and most worth being in.'
  ],
  see: [
    { n: 'Walking it clockwise at dawn',
      d: 'When the pilgrims are thickest and the light is on the Jokhang. The best hour in Lhasa.' },
    { n: 'The prostrating pilgrims',
      d: 'Doing the full circuit, or the full length in front of the temple door, some of them for weeks.' },
    { n: 'The market stalls',
      d: 'Prayer flags, butter, juniper, incense and religious objects, which are mostly bought by pilgrims rather than visitors.' },
    { n: 'The old town lanes',
      d: 'Behind the circuit, with courtyard buildings, teahouses and workshops, which is where the quarter lives.' },
    { n: 'The teahouses',
      d: 'For sweet tea by the glass and momos, sitting among people who have travelled a long way to be here.' },
    { n: 'The security',
      d: 'Checkpoints, cameras and armed police. Permits are checked and photographing them is not permitted.' }
  ],
  when: 'April to October. Dawn and dusk, when the circuit is fullest.',
  stay: 'Two hours, repeatedly.',
  move: 'In the old town around the Jokhang. Walk clockwise. Carry your permit and passport.',
  eat: 'The circuit teahouses for sweet tea and momos. Makye Ame on the southeast corner is the visitor favourite.'
},

'YUN-lijiang': {
  intro: [
    'Lijiang old town is a Naxi settlement in northwest Yunnan at two thousand four hundred metres, below the Jade Dragon Snow Mountain, and it is built of cobbles and water: a network of channels fed from a spring runs through the lanes, with stone bridges, and the whole thing is laid out without a grid on a plan that follows the water rather than the compass.',
    'The Naxi are one of the fifty-five recognised minority groups and they have a matrilineal-influenced social structure, their own music, and the only pictographic script still in use anywhere, the Dongba, which was a religious writing system used by shamans. The Dongba Research Institute and the old town museum cover it.',
    'The town was badly damaged by an earthquake in 1996, which was followed by UNESCO listing and a reconstruction, and then by a tourism boom that has been thorough. The core is now bars, guesthouses and shops, extremely busy, and local Naxi residents have largely moved out. The honest advice is to go, accept what it is, be in the lanes before eight in the morning when they are empty and beautiful, and use the town as a base for Yulong, Tiger Leaping Gorge, Baisha and Shuhe, which are the real content of this part of Yunnan.'
  ],
  see: [
    { n: 'The lanes before eight',
      d: 'Empty, with the water channels running and the light low. A completely different town from the one at midday.' },
    { n: 'Naxi music',
      d: 'A performance tradition with Tang-era pieces, played in the old town, which is a serious thing behind a tourist frame.' },
    { n: 'The Dongba script',
      d: 'The only pictographic writing still in use, covered at the research institute and the museum.' },
    { n: 'Black Dragon Pool park',
      d: 'North of the town, with the reflection of Jade Dragon Snow Mountain in the water on a clear morning.' },
    { n: 'Baisha',
      d: 'Eight kilometres north, the older Naxi village with fifteenth-century murals and far fewer visitors.' },
    { n: 'The 1996 earthquake',
      d: 'Which destroyed much of the town and led to the reconstruction and the listing. Explained at the museum.' }
  ],
  when: 'March to June and September to November. Cold at night at two thousand four hundred metres in any month.',
  stay: 'Two nights, as a base.',
  move: 'Fly to Lijiang or take the high-speed rail from Kunming. No cars in the old town; it is all cobbles and steps.',
  eat: 'Naxi grilled cheese, baba flatbread and the Yunnan cured ham. Also the chicken hotpot.'
},

'YUN-dali': {
  intro: [
    'Dali old town sits between Erhai lake and the Cangshan ridge in western Yunnan at about two thousand metres, and it was the capital of the Bai kingdoms of Nanzhao and then Dali, which were independent of China from the eighth to the thirteenth centuries until the Mongols took them.',
    'The Bai are the local people, Buddhist, with their own language and a characteristic architecture of whitewashed walls with grey-blue painted decoration, and the three pagodas at Chongsheng temple, the oldest from the ninth century, are the surviving monument of the Dali kingdom. The town has walls, a grid, and marble workshops, because the Chinese word for marble is literally Dali stone.',
    'Like Lijiang it has been thoroughly touristed, and the main streets are shops and bars. What makes Dali better than Lijiang is what is around it: the nineteen peaks of Cangshan immediately behind with a cable car and a level path along the face at two thousand six hundred metres, Erhai with a flat road all the way round it that can be cycled in a day, and the Bai villages on the lake shore, particularly Xizhou and Shuanglang, which have the architecture without the crowds.'
  ],
  see: [
    { n: 'Cycling round Erhai',
      d: 'A hundred and twenty kilometres of flat road round the lake, or any section of it, through the Bai villages.' },
    { n: 'The Cangshan cloud road',
      d: 'A level path along the face of the ridge at two thousand six hundred metres, reached by cable car.' },
    { n: 'The three pagodas',
      d: 'At Chongsheng temple, the oldest from the ninth century, and the surviving monument of the Dali kingdom.' },
    { n: 'Xizhou',
      d: 'A Bai town on the lake with the best surviving courtyard architecture and a Monday market.' },
    { n: 'The Bai houses',
      d: 'Whitewashed with grey-blue painted decoration and a carved screen wall, which is the regional type.' },
    { n: 'The marble',
      d: 'The Chinese word for marble is Dali stone, after this place, and the workshops are still cutting it.' }
  ],
  when: 'March to June and September to November. The rainy season is July and August.',
  stay: 'Three nights, with a day on the lake and a day on the mountain.',
  move: 'High-speed rail from Kunming in two hours. Bicycles, electric scooters and buses round the lake.',
  eat: 'Erhai fish, Bai sour and spicy fish stew, and the Yunnan rushan, a stretched cheese grilled on a stick.'
},

'YUN-tiger-leaping': {
  intro: [
    'Tiger Leaping Gorge is where the Jinsha river, which becomes the Yangtze, cuts between the Jade Dragon Snow Mountain and the Haba Snow Mountain, both over five thousand metres, with the water about two thousand metres below the summits on either side. It is among the deepest river gorges in the world by that measure.',
    'The high trail along the western side is the best multi-day walk in China that does not require a permit or a guide. It runs about twenty-two kilometres from Qiaotou to Walnut Garden, takes two days at a comfortable pace, and has guesthouses at Naxi Family, Tea Horse and Halfway, the last of which has a terrace with a view down the gorge that is the single best thing on the route.',
    'The walking is not technical but it is exposed in places: the twenty-eight bends section climbs steeply with a long drop, and the path is narrow where it crosses scree. The lower road, which buses use, gives access to the river at Tiger Leaping Stone by a steep ladder descent. Landslides close sections of both routinely, and in the wet season from June to September the risk is real and local advice should be taken seriously.'
  ],
  see: [
    { n: 'The high trail',
      d: 'Twenty-two kilometres from Qiaotou to Walnut Garden over two days, with guesthouses. The best walk in China.' },
    { n: 'The Halfway guesthouse terrace',
      d: 'With the gorge below and Jade Dragon opposite. The single best view on the route and worth the night.' },
    { n: 'The twenty-eight bends',
      d: 'The steep climb on the first day, exposed in places, which is the hard part of the walk.' },
    { n: 'Tiger Leaping Stone',
      d: 'Down a steep ladder descent from the lower road to the river itself, where the rapids are.' },
    { n: 'Jade Dragon opposite',
      d: 'Five thousand five hundred and ninety-six metres across the gorge, in view for the whole walk.' },
    { n: 'The landslide risk',
      d: 'Real, and sections close routinely. From June to September take local advice seriously before setting out.' }
  ],
  when: 'March to June and September to November. The wet season from June to September brings landslides.',
  stay: 'Two days and one night on the trail.',
  move: 'Two hours from Lijiang to Qiaotou by bus. Walk one way and take a bus back from Walnut Garden.',
  eat: 'Guesthouse food along the trail, which is simple and plentiful. Carry water and snacks for the walking days.'
},

'YUN-meili': {
  intro: [
    'Meili Snow Mountain is a range on the Yunnan and Tibet border whose highest peak, Kawagebo, is six thousand seven hundred and forty metres and has never been climbed. A Sino-Japanese expedition in 1991 lost seventeen members in an avalanche, which remains one of the worst accidents in mountaineering, and climbing was subsequently banned at the request of local people, who regard the peak as sacred.',
    'The range is seen from the Deqin road and from Feilaisi, a viewpoint village on the opposite ridge where everybody stays, and a clear dawn there gives thirteen peaks with the first light hitting Kawagebo. Cloud is frequent and a clear morning is perhaps one in three in the autumn and worse in summer.',
    'The walk in is the better half. Yubeng is a village in a valley beneath the glacier, reached by a two-day walk or, since a road was built, by vehicle and a shorter walk, and from there day walks go up to the glacier snout and the sacred lake. It is Tibetan country, at three thousand two hundred metres, with guesthouses in the village. The kora round the whole range is a twelve-day pilgrimage circuit that Tibetans walk in the year of the sheep.'
  ],
  see: [
    { n: 'Dawn from Feilaisi',
      d: 'Thirteen peaks with the first light on Kawagebo. A clear morning is about one in three in autumn.' },
    { n: 'Yubeng',
      d: 'A Tibetan village beneath the glacier at three thousand two hundred metres, with guesthouses and day walks.' },
    { n: 'The glacier snout',
      d: 'A day walk up from Yubeng to the ice, which has retreated visibly within living memory.' },
    { n: 'The sacred lake',
      d: 'Another day walk above Yubeng, higher and harder, with the peaks above it.' },
    { n: 'The 1991 expedition',
      d: 'Seventeen climbers lost in an avalanche, after which climbing was banned at local request. A memorial at Feilaisi.' },
    { n: 'Mingyong glacier',
      d: 'The other access, with a boardwalk up to a viewpoint, and the most dramatic retreat of any glacier in the region.' }
  ],
  when: 'October to November for the clearest mornings, and April to May. Summer is cloud and rain.',
  stay: 'Three nights, two of them at Yubeng.',
  move: 'Four hours north of Shangri-La to Deqin and Feilaisi. A bus or a chartered car, then walking to Yubeng.',
  eat: 'Tibetan guesthouse food: yak, barley, butter tea and a great deal of Sichuanese stir-frying.'
},

'GSU-mingsha': {
  intro: [
    'Mingsha Shan is a field of sand dunes immediately south of Dunhuang, rising to around a hundred and seventy metres, and Crescent Lake sits in a hollow at the foot of them: a crescent-shaped spring-fed pool that has not been buried by the sand in at least two thousand years, which is the thing that makes the site remarkable rather than merely scenic.',
    'The reason it survives is wind geometry. The dune ring around the hollow directs the prevailing winds in a circulation that carries sand up and out rather than down into the basin, so the pool has stayed clear. The water level has dropped substantially in recent decades because of groundwater extraction for agriculture and has been artificially maintained since the 2000s, which the site does not advertise.',
    'The name means singing sand, after the sound the dunes make when sand slides down a steep face, which is a real acoustic phenomenon and can be produced by sliding down on a board. The standard visit is at the end of the day: climb a dune on the wooden ladders provided, ride a camel if you want to, and watch the sunset from the ridge with the lake below and the Mogao cliffs out in the desert. It is genuinely crowded and still worth it.'
  ],
  see: [
    { n: 'Sunset from a dune ridge',
      d: 'Climb the wooden ladder, look down at the lake and out over the desert. The reason everybody comes at six.' },
    { n: 'Crescent Lake',
      d: 'A spring-fed pool that two thousand years of wind has not buried, in a hollow at the foot of the dunes.' },
    { n: 'The singing sand',
      d: 'A real acoustic effect when sand slides down a steep face, which you can produce on a board.' },
    { n: 'The wind geometry',
      d: 'Why the lake survives: the dune ring circulates the wind so sand goes up and out rather than in.' },
    { n: 'The camels',
      d: 'In long strings over the dunes, which is unapologetically touristic and is the photograph.' },
    { n: 'The water level',
      d: 'Much lower than it was because of groundwater extraction, and artificially maintained since the 2000s.' }
  ],
  when: 'May to June and September to October. Late afternoon into sunset. July is forty degrees.',
  stay: 'Three hours.',
  move: 'Five kilometres from Dunhuang, a short taxi or a bus. Shoe covers are sold at the gate and are worth it.',
  eat: 'Dunhuang night market, which is ten minutes away and is excellent: lamb skewers and donkey meat noodles.'
},

'NMG-badain-jaran': {
  intro: [
    'The Badain Jaran is a desert in western Inner Mongolia holding the tallest stationary dunes in the world, several over four hundred metres and the highest around five hundred, and the extraordinary thing about it is that there are about a hundred and forty permanent lakes between them.',
    'That combination should not exist. The lakes are fed by groundwater that appears to come from a deep aquifer, possibly recharged from the Qilian mountains hundreds of kilometres away, and several are saline enough to precipitate salt while others are fresh. Reeds grow round them, there are a few camel-herding families living at the lakes, and a small lamasery, Badain Jilin, stands beside one of them, built in 1868.',
    'Access is by four-wheel drive from Alxa Right Banner or Badain Jaran town, with a permit and a local driver, and the crossing is a serious piece of desert driving over dunes that are too steep to walk up. There is accommodation at a few of the lakes in simple guesthouses run by the herding families. This is among the least visited significant landscapes in China and the journey is most of the commitment.'
  ],
  see: [
    { n: 'The high dunes',
      d: 'Several over four hundred metres and the highest around five hundred. The tallest stationary dunes in the world.' },
    { n: 'The lakes',
      d: 'About a hundred and forty permanent ones between the dunes, some saline and some fresh, fed by deep groundwater.' },
    { n: 'Badain Jilin lamasery',
      d: 'Built in 1868 beside a lake in the middle of the desert, with a caretaker and nobody else.' },
    { n: 'Staying at a lake',
      d: 'Simple guesthouses run by the camel-herding families, which is the only accommodation and the whole experience.' },
    { n: 'The desert driving',
      d: 'Four-wheel drive over dunes too steep to walk, with a local driver, which is a serious undertaking.' },
    { n: 'The night sky',
      d: 'No settlement for a hundred kilometres in any direction, which gives about the darkest sky in China.' }
  ],
  when: 'May to June and September to October. Summer is extremely hot and winter is bitter and windy.',
  stay: 'Three days.',
  move: 'Fly or rail to Alxa Right Banner or Jinchang, then a permit and a chartered four-wheel drive with a local driver.',
  eat: 'Whatever the lake guesthouses cook, which is mutton, noodles and milk tea.'
},

'HUN-fenghuang': {
  intro: [
    'Fenghuang is a town on the Tuo river in western Hunan, in Miao and Tujia country, and it is built along both banks with stilt houses standing in the water, two wooden covered bridges, and a Qing town wall. It is one of the most photographed towns in China.',
    'The architecture is genuine and the setting is better than the photographs suggest: the river is shallow and clear with stepping stones across it, the houses on the north bank are built out over the water on timber piles, and the lanes behind are stone with Qing and Republican shopfronts. The writer Shen Congwen was from here and wrote about it, and his house is a museum.',
    'The honest description of what it is now is a night-time entertainment town. The waterfront is bars with amplified music, the whole thing is floodlit in colour, and on a summer weekend there are tens of thousands of visitors. The way to use it is to be there at six in the morning, when the river is misty and empty and the stilt houses are what they look like in the pictures, and then to go out to the Miao villages and the Nanfang Great Wall in the hills around, which is where the region’s real interest is.'
  ],
  see: [
    { n: 'The river at six in the morning',
      d: 'Mist on the water, the stilt houses reflected, and nobody about. A completely different town from the evening.' },
    { n: 'The stilt houses',
      d: 'Built out over the water on timber piles along the north bank, which is genuine and old.' },
    { n: 'Shen Congwen’s house',
      d: 'The writer who made the town known in China, with his study and a small museum.' },
    { n: 'The covered bridges',
      d: 'Two wooden ones across the Tuo, with shops in them, which you walk through.' },
    { n: 'The Miao villages',
      d: 'In the hills around, including Shanjiang, with a weekly market and the silver work.' },
    { n: 'The Nanfang Great Wall',
      d: 'A Ming frontier wall in the hills thirteen kilometres out, built against the Miao, and almost unvisited.' }
  ],
  when: 'April to May and September to October. Dawn, always. Avoid summer weekends and Golden Week.',
  stay: 'One night, which is enough.',
  move: 'High-speed rail to Fenghuang Ancient Town station, or four hours from Zhangjiajie. No cars in the old town.',
  eat: 'Hunan food: blood duck, sour fish and the Miao sour soup. The riverside restaurants are overpriced.'
},

'GDG-guangzhou': {
  intro: [
    'Guangzhou is a city of about nineteen million on the Pearl river, and it has been China’s main port to the outside world for longer than anywhere else: Arab and Persian merchants were here in the Tang, it was the only port open to European trade for most of the Qing under the Canton System, and the trade fair held here twice a year since 1957 is the largest in the world.',
    'That history has left remarkably little standing, because the city has rebuilt itself repeatedly, but what is there is good. Shamian Island, a sandbank given over to foreign concessions after the Opium Wars, has a complete group of colonial buildings and is the quietest place in the city. The Chen Clan Academy of 1894 is the finest piece of Cantonese decorative architecture anywhere, with wood, brick, stone and ceramic carving over nineteen buildings.',
    'The reason most Chinese people come is the food. Cantonese cooking is the most technically demanding of the regional cuisines and Guangzhou is where it is at its best: dim sum in the morning, roast meats, steamed fish, soup, and an attitude to freshness that other regions find excessive. The Tomb of the Nanyue King, an intact second-century BC royal burial found in 1983 with a jade burial suit, is the other thing nobody should skip.'
  ],
  see: [
    { n: 'Dim sum in the morning',
      d: 'From about seven. Guangzhou is where this is done best, and the old teahouses are the place to do it.' },
    { n: 'The Chen Clan Academy',
      d: '1894, with wood, brick, stone and ceramic carving across nineteen buildings. The best Cantonese decoration anywhere.' },
    { n: 'The Tomb of the Nanyue King',
      d: 'An intact second-century BC royal burial found in 1983, with a jade burial suit, under a museum built over it.' },
    { n: 'Shamian Island',
      d: 'A former foreign concession with a complete group of colonial buildings, and the quietest place in the city.' },
    { n: 'The Canton Tower',
      d: 'Six hundred metres with a twisted lattice form, and a view over the delta from the observation level.' },
    { n: 'Liwan and the old lanes',
      d: 'West of the centre, with arcaded shophouses, herbal medicine shops and the Shangxiajiu shopping street.' }
  ],
  when: 'October to December and March to April. Summer is hot, humid and in typhoon season.',
  stay: 'Two nights.',
  move: 'High-speed rail from Hong Kong in fifty minutes, or fly. One of the best metro systems in China.',
  eat: 'Dim sum, roast goose, steamed fish and soup. Guangzhou is the best eating city in China and it is not close.'
},

'ZHJ-hangzhou': {
  intro: [
    'Hangzhou was the capital of the Southern Song from 1138 to 1276 and, on contemporary accounts including Marco Polo’s, the largest and richest city in the world at that point. It sits at the southern end of the Grand Canal, which ran a thousand seven hundred kilometres to Beijing and is still partly navigable, and the canal is why the city became what it did.',
    'West Lake is the reason to come and is covered separately, but the city around it is more than a frame for it. Hangzhou is now the headquarters of Alibaba and a centre of Chinese technology, which has given it money, a good metro and a certain self-regard, and it is one of the more pleasant large Chinese cities to spend time in.',
    'The specific things are the tea and the silk. Longjing tea is grown in the hills immediately southwest and the village and plantations are a short bus ride from the lake. The China National Silk Museum covers five thousand years of the trade. The Grand Canal’s southern section has been restored with a towpath and water buses that are a genuinely useful way to move about. Lingyin temple, Liuhe pagoda and the Song Dynasty Town historical park are the other substantial sites.'
  ],
  see: [
    { n: 'West Lake',
      d: 'Six and a half square kilometres of designed landscape with causeways and islands. The reason the city is famous.' },
    { n: 'Longjing',
      d: 'The tea village in the hills southwest, with plantations you can walk in and the dragon well itself.' },
    { n: 'The Grand Canal',
      d: 'The southern terminus of a thousand seven hundred kilometres of waterway, with a towpath and water buses.' },
    { n: 'The China National Silk Museum',
      d: 'Five thousand years of the trade, with looms, textiles and the technology of sericulture. Free.' },
    { n: 'Lingyin temple',
      d: 'A working monastery with Song carved grottoes on the approach and a large camphor-wood Buddha.' },
    { n: 'Liuhe pagoda',
      d: 'On the Qiantang river, originally 970, climbable, with the river and the tidal bore if you time it right.' }
  ],
  when: 'March to May and September to November. The Qiantang tidal bore is at its largest in mid-autumn.',
  stay: 'Three nights.',
  move: 'High-speed rail, an hour from Shanghai. A good metro, bicycles everywhere, and water buses on the canal.',
  eat: 'Dongpo pork, beggar’s chicken, West Lake vinegar fish and Longjing shrimp, which has the tea in it.'
},

'ANH-hongcun': {
  intro: [
    'Hongcun is a village in southern Anhui below Huangshan, founded in the twelfth century, and it is laid out in the plan of an ox: a hill as the head, two trees as the horns, a crescent pond as the stomach, a network of water channels as the intestines and four bridges as the legs. That is not a later interpretation; it was the design, executed when the village was replanned around 1400 to bring water to every house.',
    'The water system is the point. Channels a metre wide run along the lanes past every front door, fed from a stream, and they were used in a strict order: drinking water drawn before eight in the morning, washing after. South Lake at the entrance and Moon Pond in the middle are the reservoirs, and the reflections in both are what every photograph of Anhui shows.',
    'The architecture is Huizhou: whitewashed walls, grey tile, horse-head gables stepping up the roofline, and inside, courtyard houses with carved wood, brick and stone, built by merchants who made money in salt and timber and came home to build. Chengzhi Hall is the richest. Hongcun was a filming location for Crouching Tiger, Hidden Dragon, which brought the crowds. Xidi, twenty minutes away, is the other listed village and is less photographed.'
  ],
  see: [
    { n: 'Moon Pond',
      d: 'The crescent reservoir in the middle of the village, with the houses reflected in it. The image of Anhui.' },
    { n: 'The water channels',
      d: 'A metre wide along every lane, past every door, used in a strict daily order. The reason the village is laid out as it is.' },
    { n: 'Chengzhi Hall',
      d: 'The richest of the merchant houses, with carved wood, brick and stone across several courtyards.' },
    { n: 'The ox plan',
      d: 'Hill as head, pond as stomach, channels as intestines, bridges as legs. Designed, not interpreted.' },
    { n: 'South Lake',
      d: 'At the entrance, with the whole village behind it, which is where the painters and photographers set up.' },
    { n: 'Xidi',
      d: 'Twenty minutes away, the other listed village, with more intact houses and fewer visitors.' }
  ],
  when: 'April to May and October to November. Early morning and late afternoon; the day trippers come from Huangshan.',
  stay: 'A night in the village, which is much better than a day trip.',
  move: 'An hour from Huangshan city, or a bus from Tunxi. Cars park outside; the village is lanes.',
  eat: 'Anhui food: stinky mandarin fish, bamboo shoots, hairy tofu and the wild vegetables from the hills.'
},

'FUJ-tulou': {
  intro: [
    'The Hakka tulou of southwestern Fujian are earth buildings, mostly circular and some square, up to five storeys high and in the largest cases seventy metres across, built as fortified communal dwellings for a whole clan: a single rammed-earth outer wall a metre or more thick, with timber galleries inside facing a central courtyard, and a single gate.',
    'The Hakka were northern Chinese who migrated south over several centuries and were often in conflict with established populations, which is the reason for the form: the outer wall had no windows on the lower floors, the gate was ironclad, and a tulou could hold several hundred people and their livestock and food stores through a siege. They were built from the fourteenth century into the twentieth.',
    'Forty-six are on the UNESCO list across several clusters, and they are still lived in, which is the thing that distinguishes a visit here from a visit to a preserved village. The Tianluokeng cluster of four round and one square building in a hollow, seen from a hill above, is the most photographed. Chengqi lou at Gaobei is the largest with four hundred rooms in concentric rings. Yuchang lou has a visibly leaning internal structure that has stood for six hundred years.'
  ],
  see: [
    { n: 'Tianluokeng',
      d: 'Four round and one square tulou in a hollow, seen from the hill above. The photograph of the whole region.' },
    { n: 'Chengqi lou',
      d: 'The largest, at Gaobei, with four hundred rooms in four concentric rings and a well in the middle.' },
    { n: 'Yuchang lou',
      d: 'With a visibly leaning internal timber structure that has stood since the fourteenth century.' },
    { n: 'Going inside a lived-in one',
      d: 'Most are still occupied. People sit in the courtyards and dry food on the galleries, which is the point.' },
    { n: 'The rammed earth construction',
      d: 'Walls a metre or more thick of earth, lime, sand and bamboo, with no windows on the lower floors.' },
    { n: 'Hekeng and Yunshuiyao',
      d: 'Two quieter clusters with fewer coaches, and Yunshuiyao has a stream with banyan trees through the village.' }
  ],
  when: 'October to December and March to May. Summer is hot and humid and is typhoon season.',
  stay: 'Two days, staying overnight in a tulou guesthouse.',
  move: 'High-speed rail to Nanjing or Longyan in Fujian, then buses or a chartered car; the clusters are spread out.',
  eat: 'Hakka food: salt-baked chicken, stuffed tofu and preserved vegetables with pork.'
},

'SXI-hanging-temple': {
  intro: [
    'The Hanging Temple is built onto a cliff face in the Jinlong canyon near Datong, about fifty metres above the valley floor, on a set of oak beams driven into holes cut in the rock. It was founded around 491 and the present structure is largely Ming and Qing, with forty halls and pavilions connected by walkways and stairs.',
    'The engineering is cleverer than it looks. The visible vertical poles under the buildings carry very little load; the weight is taken by the horizontal oak beams in the rock, which were cut tapered and wedged so that driving them in expanded them in the hole. The overhang above shelters the whole structure from rain and the position shelters it from flood, which is why wooden buildings fifteen hundred years old survive here.',
    'The other unusual thing is that it is simultaneously Buddhist, Taoist and Confucian, with Sakyamuni, Laozi and Confucius sitting together in one hall, which is rare and reflects a period of deliberate syncretism. The visit is a one-way route up and along the walkways, which are narrow, with a queue in season, and a cap on how many people are on the structure at once. It takes forty minutes and is best combined with Yungang and the Yingxian pagoda from Datong.'
  ],
  see: [
    { n: 'The structure from below',
      d: 'From the valley floor, which is where you see how little is holding it up and how the beams work.' },
    { n: 'The three faiths hall',
      d: 'Sakyamuni, Laozi and Confucius seated together, which is rare and deliberate.' },
    { n: 'The walkways',
      d: 'Narrow timber galleries between the halls with the drop below. One-way route and a cap on numbers.' },
    { n: 'The beam engineering',
      d: 'Tapered oak beams wedged into cut holes, which take the weight; the visible poles carry almost nothing.' },
    { n: 'The siting',
      d: 'Under an overhang, above flood level, which is why fifteen-hundred-year-old timber survives here.' },
    { n: 'The Yingxian pagoda',
      d: 'An hour away, a 1056 timber pagoda sixty-seven metres high with no nails, which is the other great Shanxi building.' }
  ],
  when: 'May to June and September to October. Go early; the walkway queue builds through the morning.',
  stay: 'An hour and a half.',
  move: 'Sixty-five kilometres south of Datong. A chartered car or a tour, usually combined with Yungang.',
  eat: 'Hunyuan town nearby has liangfen, a cold starch jelly that is the local dish. Datong for noodles.'
},

'HLJ-harbin-ice': {
  intro: [
    'The Harbin International Ice and Snow Sculpture Festival runs from late December to late February and it is the largest winter festival in the world. Full-size buildings, towers and walls are carved from ice blocks cut out of the frozen Songhua river, lit from inside with coloured LEDs, across a site of several hundred thousand square metres.',
    'The scale is the thing. Ice and Snow World, the main site, uses something like a hundred and eighty thousand cubic metres of ice and snow in a given year, and the structures include ice castles thirty metres high with staircases and slides cut into them. The Sun Island snow sculpture site is separate and is about carved snow rather than ice, with large figurative pieces. Zhaolin Park has the older and smaller ice lantern display.',
    'The cold is not an abstraction. Harbin in January averages around minus nineteen and minus thirty is not unusual, and an evening at the ice festival means three or four hours outdoors in that. Proper boots, a down coat, two pairs of gloves and something over your face are needed rather than advisable; cameras and phones lose battery in minutes. The city itself is also worth a day: Harbin was built by the Russians for the Chinese Eastern Railway and has a Russian quarter and a cathedral.'
  ],
  see: [
    { n: 'Ice and Snow World',
      d: 'The main site, with full-size buildings carved from river ice and lit from inside. Open from about three in the afternoon.' },
    { n: 'Sun Island',
      d: 'The snow sculpture site, which is carved snow rather than ice and is better in daylight.' },
    { n: 'Zhaolin Park',
      d: 'The older and smaller ice lantern display, cheaper and more intimate than the main site.' },
    { n: 'The ice harvesting',
      d: 'Blocks cut from the Songhua in December, which you can watch on the river before the festival opens.' },
    { n: 'Central Street and the Russian quarter',
      d: 'Built for the Chinese Eastern Railway, with the St Sophia cathedral and arcaded shopfronts.' },
    { n: 'The cold',
      d: 'Minus nineteen average in January. Proper boots, a down coat and face covering are necessary, not optional.' }
  ],
  when: 'Late December to late February, with the main site at its best in January. The sculptures degrade by late February.',
  stay: 'Two nights.',
  move: 'Fly or high-speed rail to Harbin, which is eight hours from Beijing. Taxis; walking far outside is not viable.',
  eat: 'Russian-influenced Harbin food: guobaorou, red sausage, and the local dumplings. Also Russian bread and kvass.'
},

'GXI-longji': {
  intro: [
    'The Longji terraces, which means dragon’s backbone, are rice terraces in Longsheng county about two hours north of Guilin, cut into hillsides between about three hundred and a thousand metres by Zhuang and Yao people from the Yuan dynasty onwards and completed over about three hundred years.',
    'They are worked by hand. The slopes are too steep for machinery and the plots are too small, so ploughing is done with buffalo and the planting and harvesting by hand, which is why the terraces look the way they do and why they are still in use rather than abandoned. There are several thousand hectares across the county.',
    'Two village areas take visitors. Ping An, the Zhuang village, is the older destination with the Seven Stars and Nine Dragons viewpoints. Dazhai, the Yao area, is larger, higher and has the Golden Buddha viewpoint and a cable car. The terraces look entirely different through the year: flooded and reflective in April and May, green through the summer, gold in late September and early October, and bare in winter with occasional snow. The walking between the villages is the best way to see them.'
  ],
  see: [
    { n: 'The flooded terraces in spring',
      d: 'April and May, when they hold water and reflect the sky, which is the most photographed state.' },
    { n: 'The gold before harvest',
      d: 'Late September and early October, which is the other peak and is busier.' },
    { n: 'Walking between Ping An and Dazhai',
      d: 'Four or five hours across the terraces, which is how to see them rather than from a viewpoint.' },
    { n: 'The Yao women’s hair',
      d: 'At Huangluo, where the Red Yao women do not cut their hair, which reaches well over a metre. A paid demonstration.' },
    { n: 'The hand cultivation',
      d: 'Buffalo ploughing and hand planting, which is why the terraces still exist rather than being abandoned.' },
    { n: 'Staying overnight',
      d: 'Guesthouses in both village areas, which gets you the dawn mist and avoids the day trippers.' }
  ],
  when: 'April to May for flooding, late September for gold. Avoid the peak weekends in both.',
  stay: 'A night in one of the villages.',
  move: 'Two hours north of Guilin by bus, then a shuttle up and a walk or cable car. Luggage is carried up for a fee.',
  eat: 'Bamboo rice, cooked in a tube over a fire, and the local smoked pork. Guesthouse food in the villages.'
},

'HUB-three-gorges': {
  intro: [
    'The Three Gorges are a stretch of the Yangtze between Chongqing and Yichang where the river cuts through the Wu mountains in three narrow sections: Qutang, which is the shortest and steepest at eight kilometres, Wu at about forty-five, and Xiling at sixty-six. It has been the main east-west route through central China for three thousand years.',
    'The Three Gorges Dam, completed in 2012, raised the water level by up to a hundred and ten metres, which changed the gorges fundamentally: the walls are lower relative to the water, the rapids that made the passage dangerous are gone, and one point three million people were resettled from towns and farmland now under the reservoir. Whether the gorges are still worth seeing is a reasonable question and the answer is yes, with that history understood.',
    'The way to see them is a cruise, two to four nights between Chongqing and Yichang, which is a large industry with everything from basic Chinese boats to international-standard ships. The side trips are the better parts: the Lesser Three Gorges on the Daning river by small boat, Shennong Stream where you are poled in a wooden sampan by Tujia boatmen, and the White Emperor City at the entrance to Qutang. The dam itself is visited as a site with a viewing platform.'
  ],
  see: [
    { n: 'Qutang Gorge',
      d: 'The shortest and steepest at eight kilometres, with the narrowest point, and the image on the ten-yuan note.' },
    { n: 'Shennong Stream',
      d: 'A side trip poled in a wooden sampan by Tujia boatmen up a narrow tributary. The best part of most cruises.' },
    { n: 'The Lesser Three Gorges',
      d: 'On the Daning river by small boat, narrower and in some ways more dramatic than the main gorges.' },
    { n: 'The dam',
      d: 'Visited with a viewing platform and a museum, and the five-stage ship lock, which cruise boats pass through.' },
    { n: 'White Emperor City',
      d: 'At the entrance to Qutang, now an island because of the reservoir, with a temple and the gorge below.' },
    { n: 'The resettlement history',
      d: 'One point three million people moved and towns submerged. The cruises vary in how directly they address it.' }
  ],
  when: 'April to June and September to November. Summer is hot and hazy and winter is grey and cold.',
  stay: 'Three or four nights on a boat.',
  move: 'Downstream from Chongqing to Yichang is the usual direction and is faster. Both ends are on the high-speed rail network.',
  eat: 'Aboard. Chongqing hotpot before you embark and Yichang’s Hubei food at the other end.'
},

'HUB-wudangshan': {
  intro: [
    'Wudangshan is the most important Taoist mountain in China and the home of Wudang martial arts, including taijiquan in one of its origin stories. The temple complex was built on an enormous scale by the Ming emperor Yongle from 1412, who put three hundred thousand workers on it for ten years as part of establishing his legitimacy.',
    'What survives is a sequence of temples up the mountain over about a thousand six hundred metres of ascent, connected by stone stairs, with the Golden Hall at the summit: a gilded bronze building of 1416 cast in Beijing and carried up in pieces, three and a half metres high, with a bronze Zhenwu inside. The Purple Cloud Temple halfway up is the largest surviving complex and the Nanyan Palace is built onto a cliff with a dragon-head beam projecting over a drop.',
    'The martial arts are a working tradition here rather than a show, with several schools taking long-term students and morning practice visible in the temple courtyards. There is a cable car to near the summit and buses to the midway points, and the full ascent on foot takes most of a day. The mountain is heavily visited by Chinese tourists and almost unknown to foreign ones.'
  ],
  see: [
    { n: 'The Golden Hall',
      d: 'A gilded bronze building of 1416, cast in Beijing and carried up in pieces, at the summit at sixteen hundred metres.' },
    { n: 'Nanyan Palace',
      d: 'Built onto a cliff with the Dragon Head Incense Burner projecting over a drop. People used to walk out on it.' },
    { n: 'The Purple Cloud Temple',
      d: 'The largest surviving complex, halfway up, with Ming halls on terraces and resident monks.' },
    { n: 'Morning practice',
      d: 'Taiji and Wudang forms in the temple courtyards at dawn, which is a working tradition rather than a demonstration.' },
    { n: 'The stone stairs',
      d: 'The full ascent on foot takes most of a day, past the temple sequence, which the cable car bypasses.' },
    { n: 'The Yongle history',
      d: 'Three hundred thousand workers for ten years from 1412, built to establish an emperor’s legitimacy.' }
  ],
  when: 'April to May and September to October. The summit is cold and often in cloud.',
  stay: 'Two days, with a night on the mountain.',
  move: 'High-speed rail to Shiyan or Wudangshan, then buses up to the midway gate and a cable car.',
  eat: 'Taoist vegetarian food at the temples, and Hubei dishes in the town at the foot.'
},

'SXI-wutaishan': {
  intro: [
    'Wutaishan is the northernmost of the four sacred Buddhist mountains and the only one associated with Manjusri, the bodhisattva of wisdom. It is a cluster of five flat-topped peaks between two and three thousand metres in northern Shanxi, with about forty-seven working monasteries in the valley and on the slopes, which is the largest concentration in China.',
    'Its particular significance is that it is sacred to both Chinese and Tibetan Buddhism, which means Han and Tibetan monasteries stand side by side in the same valley with different liturgies, dress and architecture, and Mongolian and Tibetan pilgrims come here in numbers. The Qing emperors patronised it heavily for exactly that reason.',
    'Two of the monasteries are architecturally important beyond their religious role. Foguang Temple, an hour away, has a main hall of 857 which is one of only four surviving Tang timber buildings in China, found by the architectural historian Liang Sicheng in 1937. Nanchan Temple has an even older hall of 782. In the main valley, Xiantong, Tayuan with its white stupa, and Pusading are the principal complexes, and the Great White Pagoda is the landmark. The valley is at seventeen hundred metres and is cold.'
  ],
  see: [
    { n: 'Foguang Temple',
      d: 'A main hall of 857, one of four surviving Tang timber buildings in China, with original sculpture inside.' },
    { n: 'Nanchan Temple',
      d: 'A small hall of 782, the oldest surviving timber building in China, in a village an hour away.' },
    { n: 'Tayuan Temple',
      d: 'With the Great White Pagoda, fifty-six metres, which is the landmark of the whole valley.' },
    { n: 'The Han and Tibetan monasteries together',
      d: 'Side by side in one valley with different liturgies and architecture, which is what makes Wutaishan unusual.' },
    { n: 'Pusading',
      d: 'The Tibetan-style complex on a hill above the town, reached by a hundred and eight steps, with Qing imperial patronage.' },
    { n: 'The five peaks circuit',
      d: 'A pilgrimage route round all five summits, two or three days on foot, which very few visitors do.' }
  ],
  when: 'May to October. The valley is at seventeen hundred metres and winters are severe with roads closed.',
  stay: 'Two or three nights.',
  move: 'High-speed rail to Wutaishan station then an hour by bus, or four hours from Datong. Buses between monasteries.',
  eat: 'Monastery vegetarian food, and Shanxi noodles in the town. The valley is expensive for what it is.'
},

'FUJ-wuyishan': {
  intro: [
    'Wuyishan in northern Fujian is a landscape of red sandstone peaks and gorges with the Nine Bend river winding between them, and it is both a UNESCO natural and cultural site. The rock is danxia, a red sandstone and conglomerate that erodes into columns and cliffs, and the river has cut a nine-bend course through it.',
    'The standard experience is the bamboo raft: two hours down the Nine Bend river on a raft of lashed bamboo poles with two polers, through the gorges past cliffs with Daoist inscriptions and ancient boat-shaped coffins wedged in cliff ledges three thousand years old. It is the best river trip in eastern China and the polers are entertaining.',
    'The other reason to come is tea. Wuyishan is where oolong was developed and it produces rock tea, yancha, grown in the gorges, of which Da Hong Pao is the most famous: the original bushes are still growing on a cliff and the leaf from them has sold for absurd sums. The plantations are walkable, several estates take visitors, and the processing is visible in season. There is also the Wuyi Palace, a Song academy where the philosopher Zhu Xi taught, and the peaks themselves with stair routes up them.'
  ],
  see: [
    { n: 'The Nine Bend river raft',
      d: 'Two hours on lashed bamboo with two polers, through gorges past cliff inscriptions. The best river trip in eastern China.' },
    { n: 'The boat coffins',
      d: 'Three-thousand-year-old hollowed-log coffins wedged in cliff ledges above the river, visible from the raft.' },
    { n: 'The rock tea gorges',
      d: 'Where yancha is grown, including the original Da Hong Pao bushes on a cliff, walkable on a marked route.' },
    { n: 'Tianyou peak',
      d: 'Eight hundred and fifty steps up a cliff with the whole river bend system below.' },
    { n: 'The Zhu Xi academy',
      d: 'Where the Song philosopher taught, at Wuyi Palace, which is why this is a cultural as well as a natural listing.' },
    { n: 'A tea estate',
      d: 'Several take visitors, with the picking, withering, rolling and roasting in season. The roasting is the distinctive part.' }
  ],
  when: 'April to June and September to November. The tea harvest is late April and May.',
  stay: 'Two or three nights.',
  move: 'High-speed rail to Wuyishan East. Shuttle buses inside the scenic area; rafts need booking a day ahead.',
  eat: 'Fujian food, bamboo shoots from the gorges, and a great deal of tea, drunk properly and at length.'
},

'ZHJ-putuoshan': {
  intro: [
    'Putuoshan is a small island in the Zhoushan archipelago off the Zhejiang coast, about twelve square kilometres, and it is the sacred island of Guanyin, the bodhisattva of compassion, and one of the four Buddhist holy mountains despite being almost entirely flat.',
    'It is a pilgrimage island rather than a scenic one, and the atmosphere is the reason to go: around thirty monasteries and temples, several hundred resident monks and nuns, and a steady traffic of pilgrims, many of them elderly women, who come to burn incense and make offerings. The three main temples, Puji, Fayu and Huiji, are connected by paths and buses.',
    'The thirty-three-metre gilded Guanyin statue on the southern headland, finished in 1997, is the landmark, standing above the sea with the mainland invisible in the haze. There are also beaches, which are used, the Chaoyin cave where the sound of the sea in the rock is held to be Guanyin’s voice, and the Guanyin Leap on the cliffs. Vehicles other than the island buses are not allowed, there is no smoking in most of the island, and a great deal of it is vegetarian by convention.'
  ],
  see: [
    { n: 'The Nanhai Guanyin',
      d: 'A thirty-three-metre gilded statue on the southern headland above the sea, finished in 1997.' },
    { n: 'Puji Temple',
      d: 'The main monastery, in the middle of the island, with the pilgrim traffic and the resident community.' },
    { n: 'Fayu Temple',
      d: 'The quietest of the three, under a hill, with a hall whose beams came from a demolished Nanjing palace.' },
    { n: 'The Chaoyin cave',
      d: 'Where the sea booming in the rock is held to be Guanyin’s voice, on the eastern shore.' },
    { n: 'The pilgrims',
      d: 'Mostly elderly, mostly women, burning incense and making offerings, which is what the island is for.' },
    { n: 'Thousand Step Beach',
      d: 'A long sand beach on the eastern side, used for swimming, which is unexpected on a sacred island.' }
  ],
  when: 'April to June and September to November. Guanyin’s three festival days, in the second, sixth and ninth lunar months, fill the island.',
  stay: 'Two nights.',
  move: 'Ferry from Shenjiamen on Zhoushan, which is reachable by bus from Ningbo or Shanghai. Island buses only.',
  eat: 'Monastery vegetarian food, and Zhoushan seafood at the harbour, which is some of the best in China.'
},

'SDG-qufu': {
  intro: [
    'Qufu is the birthplace of Confucius, who was born here in 551 BC and taught here, and the town holds three UNESCO-listed sites: the Temple of Confucius, the Kong Family Mansion and the Confucius Forest cemetery. Taken together they are the physical record of the most continuously influential philosophical tradition in Chinese history.',
    'The temple is the second largest historic building complex in China after the Forbidden City: nine courtyards on a north-south axis over twenty-two hectares, with the Dacheng Hall at the centre on a marble terrace, fronted by ten columns carved with dragons in such high relief that they were covered in silk when emperors visited so as not to invite comparison.',
    'The mansion next door was the home of the Kong family, Confucius’s direct descendants, who lived there for most of two thousand years in an unbroken line and held hereditary noble rank, which makes it one of the longest continuous family residences anywhere. The cemetery north of the town holds Confucius himself and about a hundred thousand of his descendants across seventy-odd generations, in a walled forest of two hundred hectares, and it is the quietest and best of the three.'
  ],
  see: [
    { n: 'The Dacheng Hall',
      d: 'On a marble terrace with ten dragon columns in such high relief they were covered when emperors came.' },
    { n: 'The Confucius Forest',
      d: 'Two hundred hectares of walled cemetery with Confucius and a hundred thousand descendants over seventy generations.' },
    { n: 'The Kong Family Mansion',
      d: 'Occupied by the direct descendants for most of two thousand years, with the family archive and furnishings.' },
    { n: 'The stele pavilions',
      d: 'In the temple, with imperial inscriptions from successive dynasties, which is a record of official patronage.' },
    { n: 'The old cypresses',
      d: 'In the temple and the cemetery, several of them over a thousand years old.' },
    { n: 'Taishan',
      d: 'An hour away, the sacred mountain where emperors sacrificed, which pairs with this.' }
  ],
  when: 'April to May and September to October. The Confucius birthday festival is at the end of September.',
  stay: 'A full day, or a night.',
  move: 'High-speed rail to Qufu East, then a short ride. The three sites are walkable from each other.',
  eat: 'Shandong food, which is the oldest of the regional cuisines, and the Kong family banquet dishes locally.'
},

'HUN-tianmen': {
  intro: [
    'Tianmenshan is a mountain outside Zhangjiajie city with a natural arch, Tianmen or Heaven’s Gate, a hole a hundred and thirty metres high through the rock near the summit at one thousand five hundred and eighteen metres. It is a separate ticket and a separate experience from the Zhangjiajie forest park.',
    'Getting up it is the point. The cable car from the city is seven and a half kilometres long and climbs about thirteen hundred metres, which makes it one of the longest in the world and takes thirty minutes. The alternative is the road, ninety-nine hairpin bends in eleven kilometres, which buses take and which is an experience of its own.',
    'Then there is the stair: nine hundred and ninety-nine steps up to the arch itself, which is steep and is the hard part. On the ridges there are glass-floored walkways bolted to cliff faces with several hundred metres below them, which is either the attraction or the reason not to come. A wingsuit flying competition has been held through the arch. The mountain is in cloud a great deal of the time, which the cable car will take you into and which is its own kind of experience.'
  ],
  see: [
    { n: 'The arch',
      d: 'A hundred and thirty metres high through the rock near the summit, reached by nine hundred and ninety-nine steps.' },
    { n: 'The cable car',
      d: 'Seven and a half kilometres and thirteen hundred metres of climb from the city. One of the longest in the world.' },
    { n: 'The ninety-nine bends',
      d: 'Eleven kilometres of hairpins up to the stair, taken by bus, which is an experience in itself.' },
    { n: 'The glass walkways',
      d: 'Bolted to cliff faces with several hundred metres below. Shoe covers provided, and queues.' },
    { n: 'The cloud',
      d: 'Frequent, and being in it on the cable car or the walkways is a different and quite good experience.' },
    { n: 'The Tongtian avenue',
      d: 'The bend road itself, which has become a destination for drivers and cyclists in its own right.' }
  ],
  when: 'April to June and September to November. Cloud is frequent and the walkways close in high wind and ice.',
  stay: 'Half a day.',
  move: 'The cable car base is in Zhangjiajie city. Separate ticket from the forest park; book online in season.',
  eat: 'Zhangjiajie city, for Hunan food: smoked pork, sour fish and the local chilli.'
},

'SCH-daocheng-yading': {
  intro: [
    'Yading is a reserve in western Sichuan around three sacred peaks, Chenresig at six thousand and thirty-two metres, Jambeyang and Chanadorje, which the Tibetan population of the area treat as the three bodhisattvas of compassion, wisdom and power. The botanist Joseph Rock photographed it for National Geographic in 1928 and it is one of the candidates for the Shangri-La of James Hilton’s novel.',
    'It is high. The gate is at about three thousand seven hundred metres, the valley floor at four thousand and the two main lakes at four thousand five hundred to four thousand seven hundred, which means altitude sickness is a real and common problem here, not a theoretical one. Two nights acclimatising in Daocheng or Shangri-La town before going up is sensible and oxygen is sold everywhere.',
    'The visit is a bus up to Luorong pasture at four thousand one hundred and fifty, then either an electric cart or a two-hour walk to the bottom of the climb, then a hard ascent to Milk Lake and Five Colour Lake, which is where the peaks are reflected and which most people find much harder than the distance suggests. Chonggu monastery sits lower in the valley. The whole thing is now on sealed roads with an airport at Daocheng, which has made it far more accessible than when Rock came.'
  ],
  see: [
    { n: 'Milk Lake',
      d: 'At about four thousand six hundred metres under Chenresig, a hard climb from the pasture and the reason people come.' },
    { n: 'Five Colour Lake',
      d: 'Higher again above Milk Lake, with the colour changing by angle and light.' },
    { n: 'Luorong pasture',
      d: 'At four thousand one hundred and fifty, with the three peaks around it, reachable by bus and cart.' },
    { n: 'Chonggu monastery',
      d: 'Lower in the valley, small and working, with the Gongga Riwuqie peak behind it.' },
    { n: 'Pearl Lake',
      d: 'A shorter walk from Chonggu, which is the option if the high lakes are beyond you.' },
    { n: 'The Daocheng high road',
      d: 'The drive in over four-thousand-metre passes with grassland and yaks, which is half the experience.' }
  ],
  when: 'May to June and September to October. Autumn has the colour. Winter closes much of it and the lakes freeze.',
  stay: 'Three nights including acclimatisation.',
  move: 'Fly to Daocheng Yading airport at four thousand four hundred metres, or two long days of driving from Chengdu.',
  eat: 'Yak and Tibetan food in Shangri-La town, and Sichuan dishes. Eat lightly at altitude.'
},

'SCH-huanglong': {
  intro: [
    'Huanglong is a valley in northern Sichuan with a three-and-a-half-kilometre stair of travertine terrace pools running down it, formed by calcium-rich water depositing limestone as it flows, which is the same process as Pamukkale but on a much larger scale and with trees in it.',
    'The valley runs from about three thousand one hundred to three thousand six hundred metres, so this is a climb at altitude and the cable car that takes you to the top so you can walk down is the sensible way to do it rather than a shortcut. Oxygen stations are placed along the boardwalk, which tells you how the ascent goes for most people.',
    'The pools are terraced in thousands of individual basins, rimmed in pale travertine and coloured from the mineral content and the algae: turquoise, green and gold depending on depth and light. The Five Colour Pond near the top is the largest cluster. The Huanglong temple sits above them. It is usually visited with Jiuzhaigou, which is two hours away, and the pair are the reason people fly to Jiuhuang airport.'
  ],
  see: [
    { n: 'The Five Colour Pond',
      d: 'Near the top at about three thousand six hundred metres, the largest cluster of terraced basins.' },
    { n: 'The Flying Waterfall',
      d: 'Water sheeting over a wide travertine face into pools, lower down the valley.' },
    { n: 'The Bonsai Pools',
      d: 'Small basins with trees growing out of the travertine rims, which is the particular character here.' },
    { n: 'The Huanglong temple',
      d: 'A small Ming temple above the terraces with the whole valley below it.' },
    { n: 'The cable car',
      d: 'To near the top, so you walk down the boardwalk rather than up it. Worth the money at this altitude.' },
    { n: 'Jiuzhaigou',
      d: 'Two hours away, which almost everyone pairs with this and which is the bigger site of the two.' }
  ],
  when: 'May to June and September to October. Water flow is lowest in winter and the pools can freeze.',
  stay: 'Most of a day.',
  move: 'Jiuhuang airport is forty minutes away. Buses from Jiuzhaigou town. The road from Chengdu is eight hours.',
  eat: 'Basic food at the gate and in the valley. Better in Jiuzhaigou town.'
},

'CQG-dazu': {
  intro: [
    'The Dazu rock carvings are about fifty thousand figures cut into cliff faces at several sites around Dazu, two hours west of Chongqing, made between the ninth and thirteenth centuries, which places them after the great northern cave complexes and makes them the last major flowering of Chinese Buddhist rock sculpture.',
    'Baodingshan is the main site and is different in kind from Yungang or Longmen. The carvings there are a single composed programme by one monk, Zhao Zhifeng, over seventy years from 1179, and they are narrative and didactic rather than devotional: a thirty-one-metre reclining Buddha entering nirvana, a Wheel of Life, and a sequence on filial piety and on the perils of drink that reads like a graphic sermon.',
    'The carving is also unusually naturalistic and detailed, with domestic scenes, animals, labourers and the Buddhist, Confucian and Taoist traditions mixed together in one programme, which reflects the period. The thousand-armed Guanyin in a separate grotto is gilded and was restored over eight years. Beishan, closer to the town, is an earlier and more conventional set of niches and is quieter. Both sites are well laid out and nothing like as crowded as the northern caves.'
  ],
  see: [
    { n: 'The reclining Buddha',
      d: 'Thirty-one metres entering nirvana at Baodingshan, cut only to the waist so that the rest is implied.' },
    { n: 'The Wheel of Life',
      d: 'A large relief of the cycle of rebirth, which is the most complete surviving Chinese version.' },
    { n: 'The thousand-armed Guanyin',
      d: 'Gilded, in its own grotto, restored over eight years, with eight hundred and thirty arms.' },
    { n: 'The filial piety sequence',
      d: 'A narrative panel on parents and children, which is Confucian content in a Buddhist programme.' },
    { n: 'The perils of drink',
      d: 'A didactic strip on drunkenness, carved with a kind of humour that is rare in religious sculpture.' },
    { n: 'Beishan',
      d: 'Earlier and more conventional niches closer to the town, much quieter than the main site.' }
  ],
  when: 'March to May and September to November. Summer in the Sichuan basin is extremely hot and humid.',
  stay: 'Most of a day.',
  move: 'Two hours west of Chongqing by bus or high-speed rail to Dazu South, then a shuttle. The two sites are apart.',
  eat: 'Chongqing food, which means hotpot and a great deal of chilli and Sichuan pepper.'
},

'CQG-chongqing': {
  intro: [
    'Chongqing is a municipality of about thirty-two million people, though the urban core is around nine, built on steep hills at the junction of the Yangtze and the Jialing, and it is the strangest large city in China to walk around. Buildings have entrances on several different levels, the metro runs through the middle of an apartment block at Liziba, and streets stack on top of each other.',
    'It was the wartime capital from 1938 to 1946 after the Japanese took Nanjing, and it was bombed heavily for years, which is why the air raid tunnels dug into the hills are everywhere and some are now bars and hotpot restaurants. The Stilwell Museum and the former Nationalist government sites cover that period.',
    'Hongya Cave is the thing in every photograph: a multi-level complex built down a cliff above the Jialing, lit up at night, which is a shopping development but is also genuinely the best illustration of how the city works. Ciqikou is the old porcelain-shipping town, now very commercial. The Yangtze cable car crosses the river. And the food is the real reason to come: Chongqing hotpot, mala and numbing, is a distinct thing from Sichuan hotpot and is taken extremely seriously here.'
  ],
  see: [
    { n: 'Hongya Cave',
      d: 'Eleven levels built down a cliff above the Jialing, lit at night. Enter at the top and walk out at the bottom.' },
    { n: 'Chongqing hotpot',
      d: 'Mala, numbing and oil-heavy, a distinct thing from Sichuan hotpot. Order a divided pot if you are unsure.' },
    { n: 'The Liziba metro',
      d: 'A line that runs through the sixth to eighth floors of a residential block, with a station inside it.' },
    { n: 'The Yangtze cable car',
      d: 'Across the river, a commuter service turned attraction, best at dusk.' },
    { n: 'The air raid tunnels',
      d: 'Dug through the war years, some now bars and restaurants, which is a very Chongqing reuse.' },
    { n: 'Ciqikou',
      d: 'The old porcelain-shipping town on the Jialing, now heavily commercial but still worth an hour.' }
  ],
  when: 'March to April and October to November. Chongqing summers are among the hottest and most humid in China.',
  stay: 'Two nights.',
  move: 'High-speed rail and a large airport. The metro is good and goes up and down in ways maps do not convey.',
  eat: 'Hotpot, xiaomian noodles for breakfast, and jianghu cai, the rough river-and-lake cooking of the region.'
},

'HKG-victoria-peak': {
  intro: [
    'Victoria Peak is the hill above Hong Kong’s Central district, five hundred and fifty-two metres, and the view north from it over the harbour to Kowloon is the single most recognisable urban view in Asia. The Peak Tram has run up it since 1888 and was the first funicular in Asia, built because the colonial population lived up here for the cooler air.',
    'The crowding is the problem and is solvable. The Peak Tower viewing deck is paid and packed; the Lugard Road and Harlech Road loop, a flat three-and-a-half-kilometre circuit round the hill from the tram terminus, is free, takes an hour, and gives a better and quieter view through the trees from several points. Most visitors do not know it exists.',
    'The tram queue in the evening can run to ninety minutes. Bus 15 from Central or a taxi takes the road up and is usually faster, and doing the tram in the other direction, down, is a way of getting the ride without the wait. Dusk is the time, when the towers light up and the harbour is still legible, which means arriving around forty minutes before sunset to find a position.'
  ],
  see: [
    { n: 'The harbour view',
      d: 'North over Central to Kowloon and the hills behind. The most recognisable urban view in Asia.' },
    { n: 'The Lugard Road loop',
      d: 'Three and a half flat kilometres round the hill, free, an hour, and a better view than the paid deck.' },
    { n: 'The Peak Tram',
      d: 'Running since 1888, the first funicular in Asia, very steep. Queue up to ninety minutes in the evening.' },
    { n: 'Dusk',
      d: 'Arrive forty minutes before sunset. The towers light up while the harbour is still readable.' },
    { n: 'Victoria Peak Garden',
      d: 'Above the tower on the site of the governor’s summer house, quiet, with the view the other way to Lamma.' },
    { n: 'Walking down',
      d: 'The Old Peak Road or the Morning Trail down to Central, about forty-five minutes, steep but easy.' }
  ],
  when: 'October to December is clearest. Summer haze and typhoon season both spoil the view.',
  stay: 'Two or three hours.',
  move: 'Peak Tram from Garden Road, bus 15 from Central, or a taxi. The loop walk starts at the terminus.',
  eat: 'Overpriced at the top. Eat in Central or Sheung Wan before or after.'
},

'HKG-star-ferry': {
  intro: [
    'The Star Ferry has crossed Victoria Harbour between Central and Tsim Sha Tsui since 1888, and the crossing takes about eight minutes and costs a few Hong Kong dollars, which makes it the cheapest significant experience in the city and arguably the best.',
    'The boats are green and white, double-ended, with reversible wooden seats and open sides, and they are maintained rather than replaced; several in service are from the 1950s and 60s. There are two decks, with the lower one closer to the water and slightly cheaper and the upper one giving the better view. The engine note, the rope-throwing at the pier and the smell of diesel and salt are all part of it.',
    'The view is the point: towers rising straight out of the water on both sides, container ships and junks crossing, and the Peak behind Central. Going north to Tsim Sha Tsui in the late afternoon and south to Central after dark gives you both directions in the best light. The Symphony of Lights show at eight in the evening is visible from the water. A harbour tour on the same company’s boats gives a longer circuit if you want one.'
  ],
  see: [
    { n: 'The crossing at dusk',
      d: 'Eight minutes with towers rising from the water on both sides. The best value experience in Hong Kong.' },
    { n: 'The upper deck',
      d: 'Marginally more expensive and worth it for the view. The lower deck is closer to the water.' },
    { n: 'The boats themselves',
      d: 'Several in service date from the 1950s and 60s, with reversible wooden seats and open sides.' },
    { n: 'The Tsim Sha Tsui waterfront',
      d: 'The promenade at the northern end, with the Avenue of Stars and the clock tower of the old railway terminus.' },
    { n: 'The Symphony of Lights',
      d: 'At eight each evening, best seen from the water or the Tsim Sha Tsui promenade.' },
    { n: 'The harbour tour',
      d: 'The same company runs longer circuits if eight minutes is not enough, including a night loop.' }
  ],
  when: 'All year. October to December is clearest. Service suspends in typhoon signal eight and above.',
  stay: 'An hour, counting both directions.',
  move: 'Piers at Central and Tsim Sha Tsui. Octopus card or coins. Runs from early morning to around eleven at night.',
  eat: 'Tsim Sha Tsui for the old Cantonese restaurants, Central and Sheung Wan for everything else.'
},

'HKG-central': {
  intro: [
    'Central is the financial district on Hong Kong Island and it is a vertical city: the ground slopes steeply up from the harbour, so the district is layered with elevated walkways connecting towers at the second and third floor levels, and you can cross most of it without touching the street.',
    'The Central-Mid-Levels escalator is the signature piece: eight hundred metres of covered escalator and walkway climbing one hundred and thirty-five metres through the hillside, the longest outdoor covered escalator system in the world, running down in the morning rush and up for the rest of the day. It passes through SoHo, which grew up along it, and it is the best way to see the layering.',
    'Mixed in with the towers are the older things. Man Mo Temple on Hollywood Road, built in 1847, is thick with incense coils and is still a working temple. Tai Kwun, the former Central Police Station, is now a heritage and arts complex and is excellent. Lan Kwai Fong is the drinking quarter and Hollywood Road has the antique trade. Westward, Sheung Wan has the dried seafood and medicine shops and is where the district starts feeling older.'
  ],
  see: [
    { n: 'The Mid-Levels escalator',
      d: 'Eight hundred metres and one hundred and thirty-five vertical, the longest outdoor covered system in the world.' },
    { n: 'Man Mo Temple',
      d: 'On Hollywood Road, 1847, thick with hanging incense coils, still working and still free.' },
    { n: 'Tai Kwun',
      d: 'The former Central Police Station and prison, now a heritage and arts complex. Very well done.' },
    { n: 'The elevated walkways',
      d: 'Cross most of the district at the second and third floor level without reaching the street.' },
    { n: 'Sheung Wan',
      d: 'West of Central, with dried seafood and traditional medicine shops, where the city feels older.' },
    { n: 'The Bank of China tower',
      d: 'I M Pei, 1990, a triangulated geometry that was and still is controversial in feng shui terms.' }
  ],
  when: 'October to December. Summer is hot and humid; the walkway network is air-conditioned, which helps.',
  stay: 'A full day on foot.',
  move: 'MTR Central and Hong Kong stations. Trams along Des Voeux Road. Almost all of it is walkable.',
  eat: 'Dim sum in Central, cha chaan teng for milk tea and pineapple buns, and Sheung Wan for the newer places.'
},

'HKG-tian-tan': {
  intro: [
    'The Tian Tan Buddha is a thirty-four-metre bronze seated Buddha on Lantau Island, completed in 1993, sitting on a three-platform altar modelled on the Temple of Heaven in Beijing, reached by two hundred and sixty-eight steps. It faces north, which is unusual, and is said to do so to look toward the Chinese mainland.',
    'It stands above Po Lin monastery, which is older and is the working religious community here, and the pair plus the Wisdom Path, a set of thirty-eight timber columns carved with the Heart Sutra laid out in a figure of eight, make up the site. The monastery vegetarian restaurant is well known and the hall was rebuilt on a large scale in 2014.',
    'The way up is the Ngong Ping 360 cable car from Tung Chung, twenty-five minutes over the water and the hills with a glass-floored option, which is a good ride in itself and has a view of the airport. The alternative is bus 23, cheaper and slower on a winding road. Lantau has more than this: Tai O stilt village on the western shore, the Lantau Peak sunrise hike, and beaches at Cheung Sha, and a full day on the island is better than a Buddha visit alone.'
  ],
  see: [
    { n: 'The Buddha',
      d: 'Thirty-four metres of bronze on a three-platform altar, reached by two hundred and sixty-eight steps.' },
    { n: 'The Ngong Ping cable car',
      d: 'Twenty-five minutes from Tung Chung over water and hills, with a glass-floored cabin option.' },
    { n: 'Po Lin monastery',
      d: 'The working community below the statue, with a large rebuilt main hall and a known vegetarian restaurant.' },
    { n: 'The Wisdom Path',
      d: 'Thirty-eight timber columns carved with the Heart Sutra, laid out in a figure of eight on the hillside.' },
    { n: 'Tai O',
      d: 'A stilt village on the western shore of Lantau, with a fishing community and a very different atmosphere.' },
    { n: 'Lantau Peak',
      d: 'Nine hundred and thirty-four metres, climbed before dawn for the sunrise, which is a serious walk.' }
  ],
  when: 'October to December. The cable car closes in high wind and the statue is often in cloud in spring.',
  stay: 'A full day on Lantau.',
  move: 'MTR to Tung Chung, then the cable car or bus 23. Buses onward to Tai O and the beaches.',
  eat: 'The monastery vegetarian meal, which needs a ticket, and seafood at Tai O.'
},

'MAC-st-pauls': {
  intro: [
    'The Ruins of St Paul’s are the facade and front steps of what was the Church of Mother of God, built by Jesuits between 1602 and 1640 with Japanese Christian refugees among the craftsmen, and burned in a typhoon fire in 1835 leaving only the stone front wall standing.',
    'The facade is the most interesting thing in Macau. It is a European baroque composition carrying a programme of Christian imagery adapted for an Asian audience: a Chinese inscription, a Japanese chrysanthemum, a bronze dragon, a ship with the Virgin above it, and a skeleton with a warning written in Chinese characters. It is a document of a specific and short-lived attempt at synthesis.',
    'Behind it, where the nave was, there is a crypt with the bones of the martyrs of Japan and Vietnam and a small museum of sacred art. The whole thing sits at the top of a flight of steps that is one of the city’s public spaces, with people sitting on them at all hours. It is in the middle of the historic centre, a short walk from Senado Square, Monte Fort and the Macau Museum, and all of it should be done together.'
  ],
  see: [
    { n: 'The facade',
      d: 'Four tiers of carved stone, all that survived the 1835 fire, with a syncretic Christian and Asian programme.' },
    { n: 'The carved details',
      d: 'A Chinese inscription, a chrysanthemum, a bronze dragon and a skeleton with a Chinese warning.' },
    { n: 'The crypt',
      d: 'Behind the facade where the nave was, with the bones of Japanese and Vietnamese martyrs.' },
    { n: 'The Museum of Sacred Art',
      d: 'Small, attached, with ivory and wood carving from the Jesuit mission period. Free.' },
    { n: 'Monte Fort',
      d: 'Above and behind, built by the Jesuits in the 1620s, with cannon and the Macau Museum inside it.' },
    { n: 'The steps',
      d: 'The flight up to the facade, which functions as a public square and is where everyone sits.' }
  ],
  when: 'October to December. Summer is humid and typhoon season. Early morning avoids the coach parties.',
  stay: 'Two hours, or half a day with the fort and museum.',
  move: 'Walkable from Senado Square. Macau is small; the historic centre is all on foot.',
  eat: 'Macanese food nearby: minchi, African chicken and bacalhau, and egg tarts from the places near the steps.'
},

'GZH-huangguoshu': {
  intro: [
    'Huangguoshu is the largest waterfall in China, seventy-seven metres high and about a hundred wide on the Baishui river in western Guizhou, and it is unusual because you can go behind it: a cave system called Water Curtain Cave runs through the cliff behind the falling water with six openings onto it.',
    'Guizhou is karst country, which is why there are waterfalls here at all, and the Huangguoshu scenic area includes several beyond the main one. Doupotang above it is wider and lower, a hundred and five metres across and twenty-one high. Tianxingqiao below is a landscape of water running through karst pinnacles and bonsai-like vegetation on limestone, and is the quieter and in some ways more interesting half of the site.',
    'Flow varies enormously by season. The falls are at their most powerful from June to August in the wet season, when the spray reaches the viewing platforms and the cave gets wet, and are much reduced from December to March. The site is well developed with shuttles, escalators and sealed paths, and it is busy; Guizhou tourism has grown fast. It pairs with the Miao and Dong villages in the east of the province for a longer trip.'
  ],
  see: [
    { n: 'The main fall',
      d: 'Seventy-seven metres and a hundred wide, loudest and widest from June to August.' },
    { n: 'Water Curtain Cave',
      d: 'A passage through the cliff behind the falling water with six openings onto it. Wet in the high season.' },
    { n: 'Tianxingqiao',
      d: 'Below the main fall, water through karst pinnacles with stepping stones. The quieter and more interesting half.' },
    { n: 'Doupotang',
      d: 'Above the main fall, a hundred and five metres wide and twenty-one high, a different shape entirely.' },
    { n: 'The rainbow',
      d: 'In the spray on sunny afternoons, which is the thing every Chinese photograph of the site has in it.' },
    { n: 'The Guizhou karst',
      d: 'The reason for the whole landscape, with cones and towers visible all the way in from Anshun.' }
  ],
  when: 'June to August for maximum flow, April to May and September to October for better weather and fewer people.',
  stay: 'A full day.',
  move: 'High-speed rail to Anshun West then a bus, about ninety minutes. Shuttles inside the scenic area.',
  eat: 'Guizhou food, which is sour rather than numbing: sour fish soup, and the local chilli and fermented rice.'
},

'JXI-jingdezhen': {
  intro: [
    'Jingdezhen in Jiangxi has made porcelain for seventeen hundred years and was the imperial kiln town from the Song dynasty onward, producing the blue and white that reached Europe through the Dutch and Portuguese trade and gave the word china its lower-case meaning. The local kaolin clay and the pine for firing are why the industry settled here.',
    'The town still works. Rather than being a museum town it has thousands of working studios, a large population of young ceramicists from across China and abroad, weekend markets where makers sell their own work, and an infrastructure of mould-makers, glaze suppliers and kiln firers that exists almost nowhere else. The Taoxichuan district is a converted state factory complex that is now studios, galleries and a market and is the best single place to start.',
    'For the history, the Imperial Kiln Museum of 2020 is a very good building in brick vaults using reclaimed kiln bricks, and the Ancient Kiln Folk Customs museum has working reconstructed kilns and demonstrations of the division of labour that made production possible: throwers, trimmers, painters and glazers each doing one thing. Classes and short courses are easy to arrange and are the best way to spend a day here.'
  ],
  see: [
    { n: 'Taoxichuan',
      d: 'A converted state porcelain factory, now studios, galleries and a maker market at weekends.' },
    { n: 'The Imperial Kiln Museum',
      d: 'A 2020 building of brick vaults using reclaimed kiln bricks, over the excavated imperial kiln site.' },
    { n: 'The Ancient Kiln museum',
      d: 'Working reconstructed kilns with demonstrations of throwing, trimming and painting by specialists.' },
    { n: 'The weekend markets',
      d: 'Makers selling their own work at Taoxichuan and the Sculpture Factory, which is the real reason to come.' },
    { n: 'A workshop',
      d: 'Classes and short courses are easy to arrange and a day on the wheel teaches more than the museums.' },
    { n: 'The Sculpture Factory',
      d: 'Another working complex of studios, less polished than Taoxichuan and with cheaper work.' }
  ],
  when: 'March to May and September to November. Markets are at weekends, so time the visit for one.',
  stay: 'Two or three nights.',
  move: 'High-speed rail to Jingdezhen North. The districts are spread out; taxis and ride-hailing.',
  eat: 'Jiangxi food, which is hot and salty, and the cold noodles with a bitter gourd soup that is the local breakfast.'
},

'XJG-kashgar': {
  intro: [
    'Kashgar sits at the western edge of the Taklamakan on the old route where the northern and southern Silk Road branches rejoined before crossing the Pamirs, and it is closer to Baghdad than to Beijing. It is a Uyghur city, Turkic-speaking and Muslim, and culturally belongs to Central Asia rather than to China proper.',
    'The Id Kah mosque on the central square, founded in 1442 and the largest in China, is the focus of the old city. The old city itself has been largely rebuilt by the state in recent decades, with a great deal of demolition and resettlement, and what exists now is a reconstruction in traditional style rather than the original fabric, which is a thing worth knowing before you walk around it.',
    'The Sunday livestock market outside the city is the one unreconstructed experience: sheep, goats, cattle, donkeys and horses traded by Uyghur and Kyrgyz farmers, with the handshake-and-walk-away haggling, the butchery and the food stalls all going on at once, and it is a genuine working market rather than a display. Travel in Xinjiang involves security checks, identity registration and a police presence that is unlike anywhere else in China, and it is worth being prepared for that and for conditions to differ from any guidance written a few years ago.'
  ],
  see: [
    { n: 'The Sunday livestock market',
      d: 'Outside the city, sheep, cattle and horses traded by Uyghur and Kyrgyz farmers. Unreconstructed and real.' },
    { n: 'Id Kah mosque',
      d: 'Founded 1442, the largest in China, on the central square. Modest dress and the usual visiting rules.' },
    { n: 'The old city',
      d: 'Largely rebuilt by the state, with demolition and resettlement behind it. A reconstruction, not original fabric.' },
    { n: 'The craft streets',
      d: 'Coppersmiths, instrument makers and hat sellers, some still working to order in the lanes.' },
    { n: 'The Karakoram Highway',
      d: 'South toward Tashkurgan and the Pakistan border, past Karakul lake, which is the best day out from here.' },
    { n: 'Uyghur food',
      d: 'Laghman, polo, samsa and lamb kebabs, which is Central Asian cooking and not Chinese.' }
  ],
  when: 'May to June and September to October. Summer is extremely hot and winter very cold. Markets are Sundays.',
  stay: 'Three nights, plus more for the Karakoram.',
  move: 'Fly from Urumqi, or a long train. Expect security checks, identity registration and heavy policing.',
  eat: 'Laghman hand-pulled noodles, polo rice, nan bread from tandoor ovens, and lamb at every meal.'
},

'XJG-karakul': {
  intro: [
    'Karakul lake sits at three thousand six hundred metres on the Karakoram Highway about two hundred kilometres south of Kashgar, with Muztagh Ata at seven thousand five hundred and nine metres and Kongur Tagh at seven thousand six hundred and forty-nine rising directly above it, which makes the relief here among the most dramatic in the world.',
    'The drive is the experience as much as the lake. The highway climbs from the Kashgar oasis at thirteen hundred metres through the Ghez gorge and onto the Pamir plateau, past sand dunes sitting against snow peaks at Bulunkou, which is an unusual combination, and then out onto high grassland where Kyrgyz herders keep yaks and camels.',
    'At the lake there are yurt camps run by Kyrgyz families where you can stay overnight, which is worth doing for the light at either end of the day and for the cold and quiet. Muztagh Ata reflects in the water when it is still. The road continues to Tashkurgan and the Khunjerab Pass into Pakistan, and permits and checkpoints are part of travel here. The altitude is real; people come up from Kashgar in half a day and feel it.'
  ],
  see: [
    { n: 'Muztagh Ata',
      d: 'Seven thousand five hundred and nine metres directly above the lake, reflected in it on still mornings.' },
    { n: 'The Karakoram Highway drive',
      d: 'From thirteen hundred metres at Kashgar onto the Pamir plateau through the Ghez gorge.' },
    { n: 'A Kyrgyz yurt stay',
      d: 'Family camps at the lakeside, cold, basic and worth it for the dawn and the quiet.' },
    { n: 'Bulunkou',
      d: 'Sand dunes sitting against snow peaks on the way up, which is a strange and particular sight.' },
    { n: 'The high grassland',
      d: 'Yaks, camels and herders between the lake and Tashkurgan, at well over three thousand metres.' },
    { n: 'Tashkurgan',
      d: 'Further south, with a stone fort on a bluff and the Pakistan border beyond. Permits needed.' }
  ],
  when: 'June to September. Snow closes or complicates the road from November to April.',
  stay: 'A night at the lake, two for the full run to Tashkurgan.',
  move: 'A chartered car or shared taxi from Kashgar, four to five hours. Checkpoints and permits throughout.',
  eat: 'What the yurt camps cook: noodles, mutton and tea with salt and butter. Bring your own supplements.'
},

'XJG-kanas': {
  intro: [
    'Kanas is a lake and reserve in the far north of Xinjiang in the Altai mountains, pressed up against the Kazakhstan, Russian and Mongolian borders, and it looks nothing like the rest of the province: conifer forest, birch, alpine meadow and a milky blue-green lake twenty-four kilometres long, which is Siberian taiga rather than Central Asian desert.',
    'The lake colour changes through the season from grey-green in spring through blue in summer to a deeper blue-green in autumn, and the autumn colour in the birch and larch, roughly mid-September to early October, is what the site is known for and when it is busiest.',
    'The reserve includes the Hemu and Baihaba valleys, villages of Tuvan and Kazakh people with log houses and horse-based transport that are genuinely different from anything else in China, and both make better bases than the resort area at the lake. Walking is the way to see it: Guanyu pavilion above the lake, the Moon Bay and Immortal Bay bends on the Kanas river, and the trail between Hemu and the lake. It is remote, three hours from the nearest airport, and the season is short.'
  ],
  see: [
    { n: 'The lake',
      d: 'Twenty-four kilometres of blue-green water between forested ridges, with the colour changing by season.' },
    { n: 'Hemu village',
      d: 'Tuvan log houses in a valley with horses and hay meadows, best at dawn when the mist sits in the valley.' },
    { n: 'The autumn colour',
      d: 'Birch and larch from mid-September to early October, which is the peak and is busy.' },
    { n: 'Moon Bay and Immortal Bay',
      d: 'Bends on the Kanas river below the lake, with the water turning back on itself through forest.' },
    { n: 'Baihaba',
      d: 'A Kazakh border village, quieter than Hemu, needing a border permit to enter.' },
    { n: 'Guanyu pavilion',
      d: 'Above the lake on a ridge, reached by shuttle and stairs, with the full length of the water below.' }
  ],
  when: 'June to early October. Mid-September for colour. Snow closes the reserve roads from late October to May.',
  stay: 'Three nights, with one in Hemu.',
  move: 'Fly to Kanas or Altay airport, then three hours by road. Shuttle buses inside; private cars are not allowed.',
  eat: 'Kazakh and Tuvan food: mutton, milk tea, nan and dairy. Limited choice, so expectations accordingly.'
},

'GDG-dimsum': {
  intro: [
    'Dim sum is a Cantonese institution rather than a dish: yum cha, drinking tea, is the practice, and the small plates arrive alongside it. It was a teahouse tradition for travellers and labourers in Guangdong that became the standard weekend family meal, and in Guangzhou it is still eaten mid-morning to early afternoon and still with tea at the centre of it.',
    'The core items are few and worth knowing. Har gow, shrimp in a translucent wheat-starch skin with a pleated top. Siu mai, pork and shrimp in a thin wrapper. Char siu bao, barbecue pork in a steamed bun that splits open. Cheung fun, rice noodle rolls with soy poured over. Lo mai gai, sticky rice in lotus leaf. Egg tarts and mango pudding at the end.',
    'The etiquette matters more here than in most food traditions. Tea is poured for others before yourself, you tap two fingers on the table to thank the pourer, and the lid is left ajar or tilted to ask for a refill. Trolleys still run in a few of the old Guangzhou houses and are a dying format; most places now use order cards. Guangzhou is where to do it, and Panxi, Dim Sum Bar and the older teahouses around Liwan are the ones people go to.'
  ],
  see: [
    { n: 'Har gow and siu mai',
      d: 'The two benchmark dumplings. A kitchen that gets both right usually gets everything right.' },
    { n: 'Cheung fun',
      d: 'Rice noodle rolls with soy poured over, sometimes with shrimp or beef. Ordered fresh rather than from a trolley.' },
    { n: 'The tea',
      d: 'Pu er, jasmine or chrysanthemum. Pour for others first and tap two fingers to thank the pourer.' },
    { n: 'A trolley house',
      d: 'A few of the old Guangzhou teahouses still push trolleys, which is a format that is disappearing.' },
    { n: 'The timing',
      d: 'Mid-morning to early afternoon, and weekend late morning is when families fill the rooms.' },
    { n: 'Egg tarts',
      d: 'Flaky or shortcrust, eaten at the end, and a point of local argument as to which is correct.' }
  ],
  when: 'All year. Weekend late morning for the full room; weekdays are calmer and easier without Cantonese.',
  stay: 'Two hours over a long table.',
  move: 'Guangzhou is the home of it. Hong Kong and Foshan are both excellent too.',
  eat: 'Order in rounds rather than all at once, and stop before you think you need to.'
},

'HEB-jiankou': {
  intro: [
    'Jiankou is an unrestored section of the Great Wall about seventy kilometres north of Beijing, and it is the one serious hikers go to. The wall here was built in the Ming period and has not been repaired, so the surface is collapsed in places, trees grow through it and the towers are open to the sky.',
    'The famous stretch is the ridge line with the Nine Eye Tower and the section called the Sky Stairs, a near-vertical climb up bare wall, and the Beijing Knot where three walls converge. Hiking from Jiankou east to Mutianyu, three to five hours, gives you the unrestored wall and then the restored one, and is the best Great Wall day available.',
    'It is not safe in the way a restored section is. There are no railings, the stone is loose, the drops are real and people are injured here every year. Boots rather than trainers, gloves for the hand-over-hand sections, water, and no attempt on it in rain, ice or after dark. Guides from the local villages can be hired at the trailhead and are worth taking if you have not done it before. There is no ticket office in the usual sense and no facilities on the wall.'
  ],
  see: [
    { n: 'The Sky Stairs',
      d: 'A near-vertical climb up bare unrestored wall, hand over hand in places. The hard part and the famous part.' },
    { n: 'The Nine Eye Tower',
      d: 'On the high ridge, with nine openings, and the long view along the wall in both directions.' },
    { n: 'The Beijing Knot',
      d: 'Where three wall lines converge on one tower, which is the best single viewpoint on the section.' },
    { n: 'Jiankou to Mutianyu',
      d: 'Three to five hours from unrestored wall onto restored, which is the best Great Wall walk available.' },
    { n: 'The ruin condition',
      d: 'Collapsed surfaces, trees through the stonework and open towers, which is what the wall is actually like.' },
    { n: 'A village guide',
      d: 'Hired at the trailhead, worth it for the route-finding and for the sections that are not obvious.' }
  ],
  when: 'April to June and September to November. Not in rain, ice or snow; the stone becomes genuinely dangerous.',
  stay: 'A full day from Beijing.',
  move: 'A chartered car from Beijing, about two hours. Public transport does not reach it usefully.',
  eat: 'Village guesthouses at Xizhazi at the trailhead do lunch. Carry water and food for the wall itself.'
},

'HEB-gubeikou': {
  intro: [
    'Gubeikou is a Great Wall pass about a hundred and forty kilometres northeast of Beijing where the wall crosses a river valley that was one of the main routes into the capital from the north, which made it one of the most fought-over points on the whole line. There are Northern Qi walls here from the sixth century underneath the Ming ones.',
    'The wall is unrestored and the section is quiet in a way that Mutianyu and Badaling are not: you can walk for hours and see very few people. Panlongshan to the east is the usual route, with a stretch called the General’s Tower, and the walk from Gubeikou to Jinshanling is about four hours and crosses from unrestored wall to partly restored.',
    'The other thing here is the war history. The Battle of Gubeikou in 1933 was part of the defence against the Japanese advance from Manchuria and there are trenches and gun positions cut into the wall and the ridge from that period, which is unusual: you can see a sixth-century wall, a sixteenth-century wall and a twentieth-century battlefield in the same walk. Military areas near the pass are fenced and signposted and should be respected.'
  ],
  see: [
    { n: 'The Panlongshan wall',
      d: 'Unrestored, east of the pass, with the General’s Tower and almost nobody on it.' },
    { n: 'The 1933 trenches',
      d: 'Cut into the wall and ridge during the defence against the Japanese advance, visible along the line.' },
    { n: 'Gubeikou to Jinshanling',
      d: 'About four hours from unrestored to partly restored wall, which is the walk to do here.' },
    { n: 'The Northern Qi wall',
      d: 'Sixth-century masonry under and beside the Ming wall, which very few Great Wall sites show.' },
    { n: 'The pass itself',
      d: 'Where the wall crosses the river valley, which is why this was one of the most fought-over points on the line.' },
    { n: 'The villages',
      d: 'Gubeikou and Hexi, with guesthouses, and a settled life under the wall rather than a tourist strip.' }
  ],
  when: 'April to June and September to November. Winter is cold and exposed on the ridge.',
  stay: 'A full day, or a night in a village guesthouse.',
  move: 'Bus or chartered car from Beijing, about two and a half hours. Taxis between village and trailhead.',
  eat: 'Guesthouse food in the villages, which is farm cooking and good. Nothing on the wall.'
},

'BJS-lama-temple': {
  intro: [
    'Yonghegong, the Lama Temple, is a Tibetan Buddhist monastery in central Beijing, built in 1694 as a princely residence and converted in 1744 by the Qianlong emperor, who was a serious patron of Tibetan Buddhism and used it as a point of connection with Tibet and Mongolia.',
    'The sequence of courtyards runs north with the halls getting taller, and the last one holds the thing people come for: a Maitreya Buddha twenty-six metres high carved from a single piece of white sandalwood, which was a gift from the seventh Dalai Lama and took three years to transport from Nepal. Eight metres of it are below floor level.',
    'It is a working monastery with resident monks of the Gelug school, and it functions as a place of worship rather than a museum, with incense, prostrations and offerings throughout the day. The Hall of the Wheel of Dharma has a large Tsongkhapa and a carved mountain of five hundred arhat figures in gold, silver, copper, iron and tin. The street outside sells incense and Buddhist goods, and the hutongs around it, with Wudaoying nearby, are good walking.'
  ],
  see: [
    { n: 'The sandalwood Maitreya',
      d: 'Twenty-six metres from a single trunk, with eight more below the floor. A gift from the seventh Dalai Lama.' },
    { n: 'The Hall of the Wheel of Dharma',
      d: 'With a large Tsongkhapa and a carved mountain of five hundred arhats in five metals.' },
    { n: 'The working practice',
      d: 'Resident Gelug monks, incense and prostrations through the day. It is a temple before it is a sight.' },
    { n: 'The Qianlong patronage',
      d: 'Converted in 1744 as a political as well as religious act, connecting the Qing court to Tibet and Mongolia.' },
    { n: 'The courtyard sequence',
      d: 'Five halls running north, each taller than the last, which is the architectural logic of the place.' },
    { n: 'Wudaoying hutong',
      d: 'Five minutes away, a lane of cafes and small shops, which is where to go afterward.' }
  ],
  when: 'All year. Mornings are quieter. The first and fifteenth of the lunar month bring crowds of worshippers.',
  stay: 'Two hours.',
  move: 'Metro line 2 or 5 to Yonghegong. Confucius Temple and the Guozijian are a five-minute walk.',
  eat: 'Wudaoying and Guozijian streets nearby for coffee and small restaurants.'
},

'BJS-tiananmen': {
  intro: [
    'Tiananmen Square is forty-four hectares of paving at the centre of Beijing, between the Gate of Heavenly Peace to the north and the Zhengyangmen gate to the south, with the Great Hall of the People on one side and the National Museum on the other, and Mao’s mausoleum in the middle. It was laid out at this scale in the 1950s for state ceremony.',
    'The square has carried most of the significant political moments of modern Chinese history: the May Fourth protests of 1919, the declaration of the People’s Republic from the gate in 1949, the mass Cultural Revolution rallies, the Tiananmen Incident of 1976 and the protests of 1989. Any of that can be read about but not discussed on site, and visitors should understand that the square is heavily policed and that there is no public commemoration of 1989 here.',
    'Practically, entry requires passport identification and advance online booking in high season, with security screening at the entrances, and getting in can take an hour. The flag raising at sunrise and lowering at sunset draw crowds. The mausoleum has its own queue and its own rules, with no bags or cameras. Most people cross the square on the way into the Forbidden City through the Gate of Heavenly Peace, which is the natural sequence.'
  ],
  see: [
    { n: 'The Gate of Heavenly Peace',
      d: 'The Ming gate on the north side, from which the People’s Republic was declared in 1949.' },
    { n: 'The flag ceremony',
      d: 'Raising at sunrise and lowering at sunset, with a crowd for both. Arrive well before.' },
    { n: 'The Monument to the People’s Heroes',
      d: 'Thirty-eight metres of granite in the centre, with relief panels of revolutionary history.' },
    { n: 'The Great Hall of the People',
      d: 'On the west side, where the National People’s Congress meets. Occasionally open to visitors.' },
    { n: 'The National Museum',
      d: 'On the east side, free with booking, and one of the largest museums in the world by floor area.' },
    { n: 'The scale',
      d: 'Forty-four hectares of paving, designed in the 1950s for mass state ceremony, which is the point of it.' }
  ],
  when: 'All year. April to May and September to October for weather. Avoid the national holidays entirely.',
  stay: 'An hour, usually on the way to the Forbidden City.',
  move: 'Metro to Tiananmen East or West. Passport needed, advance booking in season, and airport-style screening.',
  eat: 'Nothing on the square. Qianmen to the south and Wangfujing to the northeast.'
},

'BJS-national-museum': {
  intro: [
    'The National Museum of China sits on the east side of Tiananmen Square and is one of the largest museums in the world by floor area, nearly two hundred thousand square metres, holding over a million objects. Admission is free and needs advance online booking, which sells out days ahead in season.',
    'The thing to see is Ancient China, the permanent chronological survey in the basement and lower floors, which runs from prehistory through the Qing in about a dozen halls and is genuinely one of the great archaeological displays anywhere. The bronzes are the strength: the Simuwu ding, a Shang ritual vessel of eight hundred and thirty-two kilograms, and a great many inscribed pieces.',
    'The upper floors hold the Road of Rejuvenation, the official narrative of modern Chinese history from 1840, which is worth seeing as a document of how that history is presented. There are also good jade, ceramic, coin and Buddhist sculpture galleries. The building is too big to do in one visit, so pick Ancient China and one or two others. Labelling in English is reasonable in the main halls and patchy elsewhere.'
  ],
  see: [
    { n: 'Ancient China',
      d: 'The chronological survey from prehistory to the Qing across about a dozen halls. The reason to come.' },
    { n: 'The Simuwu ding',
      d: 'A Shang bronze ritual vessel of eight hundred and thirty-two kilograms, the largest known of its type.' },
    { n: 'The bronze galleries',
      d: 'Inscribed vessels across the Shang and Zhou, which is where the collection is strongest.' },
    { n: 'The Road of Rejuvenation',
      d: 'The official account of history since 1840, worth seeing for how that account is constructed.' },
    { n: 'The jade and ceramics',
      d: 'Separate galleries on the upper floors, with imperial kiln porcelain and neolithic jade.' },
    { n: 'The booking',
      d: 'Free but needs advance online reservation with passport details, and sells out days ahead in season.' }
  ],
  when: 'All year. Weekday mornings. Closed Mondays. Book as far ahead as the system allows.',
  stay: 'Three hours, which covers Ancient China and little else.',
  move: 'Metro to Tiananmen East. Entry on the east side with security screening.',
  eat: 'A cafe inside. Wangfujing is a fifteen-minute walk for anything better.'
},

'BJS-houhai': {
  intro: [
    'Houhai is one of a chain of lakes northwest of the Forbidden City, Qianhai, Houhai and Xihai together making up the Shichahai area, which was the northern end of the Grand Canal in the Yuan dynasty and became a district of princely mansions and courtyard houses.',
    'The lakes are the social space of old Beijing. People swim in them in summer and skate on them in winter, which is a genuine local activity rather than an organised one, and the banks are busy from early morning with exercise groups and from evening with bars. The southern end around Qianhai is loud and commercial; walk north up the west side of Houhai and it quietens within a few hundred metres.',
    'The surrounding hutongs hold the real interest. Prince Gong’s Mansion is the best surviving aristocratic courtyard complex in Beijing with a large garden. The Former Residence of Soong Ching-ling, the Drum and Bell Towers at the eastern end, and the Silver Ingot Bridge between the two lakes are all within a short walk. Yandai Xiejie and Nanluoguxiang nearby are the commercial hutong streets, the first better than the second.'
  ],
  see: [
    { n: 'The west bank of Houhai',
      d: 'Quiet within a few hundred metres of the bars, with willows, courtyard walls and people fishing.' },
    { n: 'Prince Gong’s Mansion',
      d: 'The best surviving aristocratic courtyard complex in Beijing, with a large garden and an opera stage.' },
    { n: 'Winter skating',
      d: 'The lakes freeze hard and people skate and push sleds on them, which is a local rather than a staged activity.' },
    { n: 'The Drum and Bell Towers',
      d: 'At the eastern end, climbable, with the drum performance and a view over the grey hutong roofs.' },
    { n: 'The Silver Ingot Bridge',
      d: 'Between Qianhai and Houhai, the old crossing point, and the pivot of the whole area.' },
    { n: 'Yandai Xiejie',
      d: 'The old pipe-stem street, short, commercial but still with the shape of a hutong lane.' }
  ],
  when: 'All year. Summer evenings for the lake life, January for the skating, autumn for the willows.',
  stay: 'An afternoon and evening.',
  move: 'Metro to Shichahai or Gulou Dajie. Walkable and best explored on a bicycle.',
  eat: 'Hutong courtyard restaurants, and the old Beijing places near the Drum Tower for noodles and offal soup.'
},

'BJS-peking-duck': {
  intro: [
    'Peking duck is a specific technique rather than just a roast bird. The duck is a particular breed, force-fed, then air is pumped between skin and flesh, the skin is scalded and glazed with maltose, and the bird is air-dried for hours before roasting, which is what makes the skin lacquered and separate from the meat.',
    'There are two roasting traditions and they are different. The hung oven, guakao, cooks the duck suspended over an open fruitwood fire and gives a smokier skin; Quanjude is the famous house for that. The closed oven, menlu, cooks it in a sealed chamber on residual heat from a straw fire and gives a more evenly rendered bird; Bianyifang, which dates to 1416, is the house for that one. Both are worth trying if you are here long enough.',
    'The duck is carved at the table and served as skin and meat with thin pancakes, scallion, cucumber and sweet bean sauce, and the right way to eat the first pieces of pure skin is with a little sugar rather than in a pancake. The carcass goes back to the kitchen and comes out as a soup. Siji Minfu and Dadong are the two places most people are sent to now; Dadong is leaner and more modern, Siji Minfu more traditional and needs booking well ahead.'
  ],
  see: [
    { n: 'The carving at the table',
      d: 'A hundred-odd slices, skin and meat separated, which is part of the service rather than kitchen work.' },
    { n: 'Skin with sugar',
      d: 'The first pieces of pure crisp skin eaten with a little sugar, not in a pancake. The point of the dish.' },
    { n: 'A hung oven house',
      d: 'Quanjude or similar, where the bird cooks over an open fruitwood fire for a smokier skin.' },
    { n: 'A closed oven house',
      d: 'Bianyifang, trading since 1416, using residual straw-fire heat in a sealed chamber.' },
    { n: 'The carcass soup',
      d: 'The bones come back as a milky soup at the end, which is included and is usually very good.' },
    { n: 'Booking',
      d: 'The good houses need reservations days ahead, and a whole duck feeds two to three people.' }
  ],
  when: 'All year. Lunch is easier to book than dinner.',
  stay: 'Two hours.',
  move: 'Siji Minfu has several branches, one by the Forbidden City east gate. Dadong and Bianyifang across the city.',
  eat: 'Order a whole duck, some vegetables and the carcass soup. Resist ordering much else.'
},

'SHX-city-wall': {
  intro: [
    'Xi’an has the most complete city wall in China: fourteen kilometres of Ming rampart from 1370, built on Tang foundations, twelve metres high and twelve to eighteen metres wide at the top, with a moat, four main gates and ninety-eight defensive towers, enclosing the whole old city.',
    'It is wide enough to cycle on, which is what to do. Bicycles and tandems are hired at the South Gate and the full circuit takes about an hour and three quarters at an easy pace, with the city on one side and the moat park on the other, and it is the best way anyone has found to get the shape of a Chinese walled city into your head.',
    'The South Gate is the restored ceremonial one with a drum performance and the barbican complex. The other three gates and the corner towers are quieter. The wall is lit at night and the night circuit is good, though the bicycle hire closes earlier. Within the wall are the Bell Tower, the Drum Tower, the Muslim Quarter and the Beilin stele museum; outside it the Big Wild Goose Pagoda and the Shaanxi History Museum. The wall is the orienting device for all of it.'
  ],
  see: [
    { n: 'The full cycle circuit',
      d: 'Fourteen kilometres on top of the wall, about an hour and three quarters. Bicycles hired at the gates.' },
    { n: 'The South Gate',
      d: 'The restored ceremonial gate with the barbican, drawbridge and a drum and ceremony performance.' },
    { n: 'The corner towers',
      d: 'Quieter than the gates, with the moat and the ring road below and the old city inside.' },
    { n: 'The wall at night',
      d: 'Lit along its length, with the walk quieter than the day and the city visible both sides.' },
    { n: 'The moat park',
      d: 'A continuous green strip outside the wall, used heavily by locals for exercise and dancing.' },
    { n: 'The Bell and Drum Towers',
      d: 'In the middle of the walled city, a pair of Ming structures with the Muslim Quarter behind.' }
  ],
  when: 'April to May and September to October. Summer on the wall is very hot with no shade.',
  stay: 'Two or three hours.',
  move: 'Metro to Yongningmen for the South Gate. Bicycle hire at the gates with a deposit.',
  eat: 'The Muslim Quarter, which is through the wall from the Drum Tower, for roujiamo and lamb paomo.'
},

'SHX-muslim-quarter': {
  intro: [
    'The Muslim Quarter in Xi’an is the district of the Hui, Chinese Muslims whose community here goes back to the Tang dynasty when this was the eastern end of the Silk Road and Arab and Persian merchants settled at the capital. Around sixty thousand Hui live in the city and this is their quarter.',
    'The Great Mosque, founded in 742 and rebuilt in the Ming, is the serious thing here and is unlike any mosque elsewhere: it is built as a Chinese temple complex with courtyards, timber halls, a pagoda-form minaret and Arabic calligraphy integrated into Chinese architectural forms, with no dome. It is working and the prayer hall is closed to non-Muslims, but the courtyards are open.',
    'The streets are a food district and have become extremely busy, with Beiyuanmen the main strip and the lanes off it better. The food is Hui cooking, which is lamb and beef, wheat rather than rice, and no pork: roujiamo, the shredded meat in a flatbread; yangrou paomo, torn bread soaked in mutton soup, which you tear yourself; liangpi cold noodles; and persimmon cakes fried on griddles. Go in the evening and go hungry.'
  ],
  see: [
    { n: 'The Great Mosque',
      d: 'Founded 742, built as a Chinese courtyard temple complex with a pagoda minaret and no dome.' },
    { n: 'Yangrou paomo',
      d: 'Flatbread torn by hand into a bowl and flooded with mutton soup. The defining dish of the quarter.' },
    { n: 'Roujiamo',
      d: 'Slow-cooked shredded beef or lamb in a baked flatbread, which is the ancestor of the sandwich here.' },
    { n: 'The side lanes',
      d: 'Off Beiyuanmen, where the food is better and the crowd thinner than the main strip.' },
    { n: 'The Hui community',
      d: 'Descended from Silk Road merchants who settled at the Tang capital, about sixty thousand in the city.' },
    { n: 'Persimmon cakes',
      d: 'Fried on griddles in the street in autumn, from the local persimmon crop.' }
  ],
  when: 'All year. Evenings for the food streets. Ramadan changes the rhythm of the quarter considerably.',
  stay: 'An evening.',
  move: 'Behind the Drum Tower in the walled city. Entirely on foot.',
  eat: 'Paomo, roujiamo, liangpi, lamb skewers and persimmon cakes. Share dishes and keep moving.'
},

'SHX-history-museum': {
  intro: [
    'The Shaanxi History Museum in Xi’an holds about a hundred and seventy thousand objects from the region that was the political centre of China for thirteen dynasties, including the Zhou, Qin, Han and Tang, which means it has the best material from the periods when this was the capital of the empire.',
    'The main galleries run chronologically from prehistory through the Tang across three halls, and the Tang material is the strength: gold and silver vessels, the Hejia village hoard, tomb murals, ceramics and the objects of a cosmopolitan capital that had Persian, Sogdian and Japanese residents. The bronze and jade from the Zhou and the Qin terracotta pieces are also substantial.',
    'The Tang tomb mural gallery is separately ticketed and is worth the extra: painted walls lifted from imperial tombs showing hunting parties, polo, envoys and court women, which are the best surviving images of Tang life. Admission to the main museum is free with advance online booking, which goes quickly. Half a day is the minimum and the labelling in English is good by Chinese museum standards.'
  ],
  see: [
    { n: 'The Tang galleries',
      d: 'Gold, silver, ceramics and the objects of a cosmopolitan capital. The strongest part of the collection.' },
    { n: 'The Tang tomb murals',
      d: 'Separately ticketed, painted walls lifted from imperial tombs. The best surviving images of Tang life.' },
    { n: 'The Hejia village hoard',
      d: 'A buried cache of Tang gold and silver vessels found in 1970, including pieces of Persian form.' },
    { n: 'The Zhou bronzes',
      d: 'Inscribed ritual vessels from the dynasty that set the pattern for Chinese statecraft.' },
    { n: 'The Qin material',
      d: 'Terracotta figures and bronze from the first unified empire, which is complementary to the pit site itself.' },
    { n: 'The booking',
      d: 'Free but needs advance online reservation with passport details, and slots go fast in season.' }
  ],
  when: 'All year. Weekday mornings. Closed Mondays.',
  stay: 'Half a day.',
  move: 'Metro line 2 to Xiaozhai then a walk, near the Big Wild Goose Pagoda. Book before you travel.',
  eat: 'The pagoda district nearby has restaurants. The Muslim Quarter is a better meal if you can wait.'
},

'SCH-sanxingdui': {
  intro: [
    'Sanxingdui is a Bronze Age site forty kilometres north of Chengdu that has produced the strangest material in Chinese archaeology: bronze heads with gold foil faces, a human figure two point six metres tall, a bronze tree nearly four metres high with birds on it, and masks with protruding eyes and enormous ears, from a culture of the twelfth to eleventh centuries BC that has no written record and no obvious relationship to the Shang in the Yellow River valley.',
    'The objects were found in sacrificial pits, deliberately broken and burned before burial, which nobody can fully explain. The scale and sophistication of the bronze casting is equal to anything from the Shang but the iconography is entirely different, and the discovery forced a rewriting of the assumption that Chinese civilisation grew from a single Yellow River centre.',
    'New pits were excavated from 2019 to 2022 and produced thousands more objects including a gold mask and further bronzes, and a new museum building opened in 2023 to hold them, which makes this a much better visit than it was a decade ago. The displays are well lit and well explained. Jinsha in Chengdu itself is a related and later site from the same cultural tradition and the two go together.'
  ],
  see: [
    { n: 'The bronze masks',
      d: 'Protruding eyes and enormous ears, in a style with no parallel anywhere else in Bronze Age China.' },
    { n: 'The standing figure',
      d: 'Two point six metres of bronze with oversized hands, apparently holding something now lost.' },
    { n: 'The bronze tree',
      d: 'Nearly four metres with birds and fruit on its branches, reconstructed from fragments.' },
    { n: 'The gold mask',
      d: 'From the 2019 to 2022 excavations, hammered gold, which is among the most striking of the new finds.' },
    { n: 'The new museum',
      d: 'Opened 2023 to hold the recent finds, well lit and well explained, and much better than the old one.' },
    { n: 'Jinsha',
      d: 'In Chengdu, a later site of the same tradition with the gold sun bird disc. The pair make sense together.' }
  ],
  when: 'All year. March to May and September to November for the weather in the basin.',
  stay: 'Half a day.',
  move: 'An hour from Chengdu by bus or train to Guanghan, then a local bus or taxi.',
  eat: 'Back in Chengdu. Guanghan has basic local restaurants near the station.'
},

'ZHJ-lingyin': {
  intro: [
    'Lingyin Temple on the western side of West Lake in Hangzhou was founded in 326 by an Indian monk and is one of the largest and wealthiest Buddhist monasteries in southern China. It has been destroyed and rebuilt perhaps sixteen times; the present halls are Qing and later, with the main hall rebuilt in the twentieth century.',
    'The approach matters more than the halls. The path in runs past Feilai Feng, a limestone outcrop honeycombed with caves and carved with about three hundred and forty Buddhist figures from the tenth to fourteenth centuries, which are the oldest things on the site and the most interesting: a laughing Maitreya with attendants in one grotto, reliefs along the rock face, and carvings inside the caves that you duck into.',
    'The main hall holds a twenty-four-and-a-half-metre camphor-wood Sakyamuni from 1956, and the Hall of the Five Hundred Arhats behind has life-size bronze figures in a cross-shaped hall. It is a working monastery with a large resident community and heavy incense use, and the separate ticket for the temple inside the Feilai Feng area catches people out. The vegetarian noodles at the monastery canteen are a local institution.'
  ],
  see: [
    { n: 'Feilai Feng',
      d: 'A limestone outcrop with about three hundred and forty carved figures from the tenth to fourteenth centuries.' },
    { n: 'The laughing Maitreya',
      d: 'In a grotto on the approach, Song, with attendants, and the most photographed carving here.' },
    { n: 'The main hall Sakyamuni',
      d: 'Twenty-four and a half metres of camphor wood, carved in 1956 on an older model.' },
    { n: 'The Five Hundred Arhats',
      d: 'Life-size bronze figures in a cross-shaped hall behind the main complex.' },
    { n: 'The working monastery',
      d: 'A large resident community with services through the day and a great deal of incense.' },
    { n: 'The vegetarian canteen',
      d: 'Monastery noodles, cheap and good, which locals come for on their own account.' }
  ],
  when: 'March to May and September to November. Early morning before the coaches.',
  stay: 'Two or three hours.',
  move: 'Bus or taxi from West Lake, about twenty minutes. Two tickets: the scenic area and then the temple.',
  eat: 'The monastery vegetarian noodles, or back toward the lake for Hangzhou dishes.'
},

'ZHJ-longjing': {
  intro: [
    'Longjing, dragon well, is a village in the hills southwest of West Lake and the origin of the most famous green tea in China. The tea is pan-fired by hand in a wok rather than steamed or rolled, which gives it flat sword-shaped leaves and a chestnut character, and the technique is the thing that distinguishes it.',
    'The terraces run over the hills around the village and are walkable on paths between them, and the walk from the lake up through Longjing to Meijiawu, another tea village, takes two or three hours past plantations, streams and tea houses. The picking is in late March and April, and the first flush before the Qingming festival, mingqian, is what commands the extreme prices.',
    'The village has the dragon well itself, a spring whose water was thought to make the best infusion, and the China National Tea Museum nearby, which is free and good on the processing and history. Farmers sell from their houses and will brew for you, with a wide range of quality and price and some straightforward tourist mark-up. The frying is done in the open in season and watching it is the best part of a visit.'
  ],
  see: [
    { n: 'The terraces',
      d: 'Over the hills around the village, walkable on paths, with picking in late March and April.' },
    { n: 'The hand frying',
      d: 'Leaves pan-fired in a wok by hand, done in the open in season, which is what makes this tea what it is.' },
    { n: 'The dragon well',
      d: 'The spring the tea is named after, whose water was held to make the best infusion.' },
    { n: 'The China National Tea Museum',
      d: 'Free, nearby, and genuinely useful on the processing, grading and history.' },
    { n: 'The walk to Meijiawu',
      d: 'Two or three hours from the lake through plantations and the second tea village. The best way to see it.' },
    { n: 'Tasting at a farmhouse',
      d: 'Farmers brew and sell from their houses. Quality and price vary widely; taste before buying.' }
  ],
  when: 'Late March to April for the picking and frying. September to November for walking without the crowd.',
  stay: 'Half a day.',
  move: 'Bus or taxi from West Lake, twenty minutes. Paths between the villages; walking is the point.',
  eat: 'Tea house food in the village, and Longjing shrimp down at the lake, which uses the leaves.'
},

'XZG-drepung': {
  intro: [
    'Drepung, five kilometres west of Lhasa, was founded in 1416 and was the largest monastery in the world: at its height it held somewhere between seven and ten thousand monks, organised into four colleges, and it functioned as a town with its own administration, printing house and granaries. Built up a hillside in white blocks, the name means rice heap, which is what it looks like from below.',
    'The site is far larger than visitors expect and walking it properly takes three or four hours up and down steep lanes between buildings. The Ganden Palace was the residence of the Dalai Lamas before the Potala was built and the second through fifth Dalai Lamas lived here. The main assembly hall is enormous, with a Maitreya and a library of scriptures in long cloth-wrapped bundles.',
    'The debating courtyards are what to try to catch: monks in pairs and groups arguing points of logic with a formalised clapping gesture, in the Gelug dialectical tradition, which happens on most afternoons and is not staged. The Nechung monastery, the seat of the state oracle, is a short walk below. Drepung also hosts the Shoton festival in late summer when an enormous thangka is unrolled down the hillside at dawn.'
  ],
  see: [
    { n: 'The main assembly hall',
      d: 'Enormous, with a Maitreya and a scripture library in cloth-wrapped bundles on the shelves.' },
    { n: 'The debating courtyards',
      d: 'Monks arguing logic in pairs with formalised clapping, most afternoons, and not staged for visitors.' },
    { n: 'The Ganden Palace',
      d: 'Residence of the second through fifth Dalai Lamas, before the Potala was built.' },
    { n: 'The scale',
      d: 'Up to ten thousand monks at its height, laid out as a town with its own printing house and granaries.' },
    { n: 'Nechung monastery',
      d: 'A short walk below, the seat of the state oracle, small and much darker in atmosphere.' },
    { n: 'The Shoton thangka',
      d: 'In late summer an enormous appliqué thangka is unrolled down the hillside at dawn.' }
  ],
  when: 'April to October. Shoton is in the sixth or seventh lunar month. Permits and a guide are required throughout Tibet.',
  stay: 'Half a day.',
  move: 'Bus or taxi from Lhasa, twenty minutes, then steep walking inside. Take it slowly at three thousand seven hundred metres.',
  eat: 'A monastery tea house serves butter tea and bread. Lhasa for anything more.'
},

'XZG-ganden': {
  intro: [
    'Ganden sits at four thousand three hundred metres on a ridge about forty-five kilometres east of Lhasa and was the first Gelug monastery, founded in 1409 by Tsongkhapa himself, which makes it the mother house of the school the Dalai Lamas belong to. The Ganden Tripa, its abbot, is the formal head of the Gelug order.',
    'It was almost completely destroyed in 1959 and again during the Cultural Revolution, shelled and dynamited, and what stands now is rebuilding from the 1980s onward, some of it still unfinished. That history is visible in the fabric and is part of what the place is; some of the ruined walls have been left.',
    'The setting is the other reason to come. The monastery is built round the rim of a natural amphitheatre with the Kyichu valley far below, and the kora, the pilgrim circuit, runs round the outside of the ridge for about an hour with prayer flags, rock paintings, sky burial sites and a long view. Tsongkhapa’s reliquary tomb is in the main hall. At this altitude the walk is harder than it looks and should not be a first-day activity.'
  ],
  see: [
    { n: 'The kora',
      d: 'An hour round the outside of the ridge, with prayer flags, rock paintings and the valley far below.' },
    { n: 'Tsongkhapa’s tomb',
      d: 'The reliquary of the founder of the Gelug school, in the main hall, rebuilt after 1959.' },
    { n: 'The amphitheatre setting',
      d: 'Buildings round the rim of a natural bowl at four thousand three hundred metres above the Kyichu valley.' },
    { n: 'The destruction and rebuilding',
      d: 'Shelled and dynamited in 1959 and again later; some ruined walls are deliberately left standing.' },
    { n: 'The assembly hall',
      d: 'With the Ganden Tripa’s throne, which is the formal seat of the head of the Gelug order.' },
    { n: 'The debating ground',
      d: 'Still used, and the monastery remains a teaching institution rather than only a monument.' }
  ],
  when: 'April to October. Winter is severe at this altitude. Permits and a guide are required throughout Tibet.',
  stay: 'Half a day including the kora.',
  move: 'Ninety minutes from Lhasa by road. Pilgrim buses leave early from the Barkhor.',
  eat: 'A small tea house on site. Carry water and food.'
},

'XZG-yamdrok': {
  intro: [
    'Yamdrok Tso is a sacred lake southwest of Lhasa at four thousand four hundred and forty-one metres, over seventy kilometres long and shaped like a branching coral or a scorpion, with a turquoise colour that comes from glacial silt and changes with light and season.',
    'It is reached over the Kamba La pass at four thousand seven hundred and ninety-four metres, and the standard stop is at the top of that pass, where the whole northern arm of the lake opens out below with snow peaks behind it. There are yaks and mastiffs for photographs and a line of stalls, which is unavoidable but does not spoil the view.',
    'The lake is on the Friendship Highway between Lhasa and Shigatse, so most people see it as part of that drive along with the Karo La glacier and Gyantse, which is the right way to do it rather than as a separate trip. Samding monastery on a peninsula is unusual in that it was historically headed by a female incarnation line. The lake is holy and has no outlet; local belief holds that if it dries, Tibet becomes uninhabitable.'
  ],
  see: [
    { n: 'The Kamba La pass',
      d: 'Four thousand seven hundred and ninety-four metres, with the whole northern arm of the lake below.' },
    { n: 'The colour',
      d: 'Turquoise from glacial silt, changing with cloud, season and the angle of the light.' },
    { n: 'Samding monastery',
      d: 'On a peninsula, historically headed by a female incarnation line, which is rare in Tibetan Buddhism.' },
    { n: 'The Karo La glacier',
      d: 'Further along the same road, a glacier tongue coming down almost to the roadside at five thousand metres.' },
    { n: 'The lakeside road',
      d: 'Running along the shore past villages and barley fields, which most tour buses drive past too fast.' },
    { n: 'Gyantse',
      d: 'Beyond the lake on the same highway, with the Kumbum stupa, which pairs with this in one day.' }
  ],
  when: 'April to October. The lake freezes in winter and the passes can close. Permits and a guide required.',
  stay: 'A stop of an hour or two on the Shigatse road.',
  move: 'On the Friendship Highway, three hours from Lhasa. Part of almost every Tibet itinerary.',
  eat: 'Noodles and tea at the pass stalls and in the lakeside villages.'
},

'XZG-gyantse': {
  intro: [
    'Gyantse is a small town on the road between Lhasa and Shigatse that was an important trading centre on the wool route to India and retains more of an old Tibetan townscape than anywhere else of its size, with low whitewashed houses under a dzong on a rock.',
    'The Palcho monastery is the reason to come and it is unusual: it housed Gelug, Sakya and Bu monks together in one compound, and its Kumbum is a stupa of nine tiers and seventy-seven chapels containing something over twenty-seven thousand painted and sculpted images, which you climb through chapel by chapel from the bottom to the top. It was built in the 1420s and much of the fifteenth-century mural painting survives.',
    'The dzong above the town was the site of the 1904 defence against the British Younghusband expedition, which took it with artillery against Tibetan matchlocks, and it can be climbed for a view of the whole valley. Gyantse is on the standard overland route to Everest Base Camp and makes a better overnight stop than Shigatse for most people, with the old town quieter and more intact.'
  ],
  see: [
    { n: 'The Kumbum',
      d: 'Nine tiers and seventy-seven chapels with over twenty-seven thousand images, climbed from bottom to top.' },
    { n: 'The fifteenth-century murals',
      d: 'Inside the Kumbum chapels, much of it original 1420s painting, which is very rare in Tibet.' },
    { n: 'Palcho monastery',
      d: 'Unusual in having housed three different schools in one compound, with a large assembly hall.' },
    { n: 'The dzong',
      d: 'On a rock above the town, site of the 1904 defence against the Younghusband expedition. Climbable.' },
    { n: 'The old town',
      d: 'Low whitewashed houses on lanes below the dzong, more intact than any comparable Tibetan town.' },
    { n: 'The Pala manor',
      d: 'Nearby, a preserved aristocratic estate house that shows the pre-1959 landholding system.' }
  ],
  when: 'April to October. Permits and a guide are required throughout Tibet.',
  stay: 'A night, on the way to or from Shigatse.',
  move: 'On the Friendship Highway, about five hours from Lhasa via Yamdrok. Walkable once there.',
  eat: 'Tibetan food: thukpa, momos and yak. A few Sichuanese restaurants on the main street.'
},

'XZG-shigatse': {
  intro: [
    'Shigatse is the second city of Tibet and the seat of the Panchen Lamas, whose monastery, Tashilhunpo, was founded in 1447 by the first Dalai Lama and became the Panchen seat from the seventeenth century. It is the one major Tibetan monastery that survived the Cultural Revolution largely undamaged.',
    'The Maitreya chapel holds the thing people come for: a twenty-six-metre seated Maitreya made in 1914 from about three hundred kilograms of gold and a hundred and fifteen tonnes of copper, which fills a purpose-built nine-storey hall and is seen from galleries at successive levels, so you walk up past the feet, the knees, the chest and the face.',
    'The tomb complex holds the gold and jewelled reliquaries of several Panchen Lamas, rebuilt in 1989 after the earlier ones were destroyed. The assembly hall, the kora round the outside, and the debating courtyard are the rest. The city itself is modern and functional and mostly a base; the old Tibetan quarter below the ruined dzong is small. Shigatse is the last real town on the overland route toward Everest.'
  ],
  see: [
    { n: 'The Maitreya',
      d: 'Twenty-six metres of gilt copper from 1914, seen from galleries at successive floors of a nine-storey hall.' },
    { n: 'The Panchen tombs',
      d: 'Gold and jewelled reliquaries of successive Panchen Lamas, rebuilt in 1989.' },
    { n: 'The kora',
      d: 'Round the outside of the monastery wall, an hour, with pilgrims and prayer wheels.' },
    { n: 'The assembly hall',
      d: 'Fifteenth century, with the Panchen throne, and in use by a large resident community.' },
    { n: 'The debating courtyard',
      d: 'Used on most afternoons, as at Drepung and Sera.' },
    { n: 'The old quarter',
      d: 'Below the reconstructed dzong, small but the only pre-modern fabric left in the city.' }
  ],
  when: 'April to October. Permits and a guide are required throughout Tibet.',
  stay: 'A night.',
  move: 'Train or road from Lhasa, five to six hours. The jumping-off point for the Everest road.',
  eat: 'Tibetan and Sichuanese restaurants. The monastery tea house for butter tea.'
},

'QHI-kumbum': {
  intro: [
    'Kumbum, Ta’er si in Chinese, is a large Gelug monastery twenty-five kilometres from Xining in Qinghai, built on the birthplace of Tsongkhapa, the founder of the school, which makes it one of the most important pilgrimage sites in Tibetan Buddhism outside Tibet proper. It was founded in 1583.',
    'It sits in a valley of about forty hectares with nine halls, white stupas and gilded roofs, and it is in Amdo, historically Tibetan but now in Qinghai province, which means pilgrims here are Tibetan, Mongolian and Han, and the atmosphere is a mix. Access is far easier than Tibet: no permit, no guide requirement, and an hour from a major city.',
    'The famous craft here is yak butter sculpture, coloured butter modelled into large tableaux of figures and scenes, kept in a refrigerated hall because they melt, and renewed each year for the Monlam festival. The Great Hall of Golden Roof over Tsongkhapa’s birth site, the eight stupas at the entrance, and the printing house with wooden blocks are the other things. The monastery is active, with several hundred monks, and prostrating pilgrims are a constant.'
  ],
  see: [
    { n: 'The butter sculptures',
      d: 'Large coloured tableaux modelled in yak butter, kept refrigerated, renewed each year for Monlam.' },
    { n: 'The Great Hall of Golden Roof',
      d: 'Over Tsongkhapa’s birth site, with a gilded roof and a silver-clad stupa inside.' },
    { n: 'The eight stupas',
      d: 'At the entrance, white with gold finials, which is the image of the monastery.' },
    { n: 'The pilgrims',
      d: 'Tibetan, Mongolian and Han, prostrating round the circuit, which is constant rather than occasional.' },
    { n: 'The printing house',
      d: 'Wooden block printing of scriptures, still done by hand on site.' },
    { n: 'The accessibility',
      d: 'An hour from Xining, no permit and no guide required, which Tibet proper does not allow.' }
  ],
  when: 'April to October. Monlam, in the first lunar month, is when the butter sculptures are new and the crowds largest.',
  stay: 'Half a day.',
  move: 'Bus or taxi from Xining, about an hour. Xining is on the Lhasa railway.',
  eat: 'Qinghai food, which is lamb and wheat, and the Hui restaurants in Xining.'
},

'QHI-qinghai-lake': {
  intro: [
    'Qinghai Lake is the largest lake in China, about four thousand three hundred square kilometres of saline water at three thousand two hundred metres on the northeastern edge of the Tibetan plateau, ringed by grassland and mountains, and it gives the province its name.',
    'The thing to time a visit for is July, when the rapeseed fields along the northern and eastern shores flower and produce a band of yellow between green grassland and blue water that runs for kilometres. The rest of the summer is grassland and herders’ tents, and the Tour of Qinghai Lake cycling race goes round it in July as well.',
    'Bird Island on the western side is a breeding site for bar-headed geese, cormorants and gulls, which arrive in spring; the island is now a peninsula as the lake level has fallen. The lake has no outlet, which is why it is salty, and it freezes solid from December to March, when the ice is a reason to come in its own right. Erlangjian on the eastern shore is the developed access point, and the circuit road round the whole lake is about three hundred and sixty kilometres and makes a good two-day drive or a serious cycle.'
  ],
  see: [
    { n: 'The July rapeseed',
      d: 'A band of yellow flowering fields between grassland and water along the northern and eastern shores.' },
    { n: 'Bird Island',
      d: 'On the western side, a breeding site for bar-headed geese and cormorants, best in spring.' },
    { n: 'The circuit drive',
      d: 'Three hundred and sixty kilometres round the lake, two days, through grassland and herding country.' },
    { n: 'The winter ice',
      d: 'Frozen solid from December to March, with ice formations at the shore and almost no visitors.' },
    { n: 'Chaka salt lake',
      d: 'West of here, a mirror-flat salt pan, which is usually combined with the lake in one trip.' },
    { n: 'The herders',
      d: 'Tibetan families with yaks and sheep on the grassland, with tents up through the summer.' }
  ],
  when: 'July for the rapeseed and the grassland. December to March for the ice. May and June for the birds.',
  stay: 'Two days for the circuit, one for a visit to the eastern shore.',
  move: 'Two hours from Xining to the eastern shore. A car is needed for the full circuit.',
  eat: 'Lakeside restaurants do the local scaleless carp, which is protected and often illegal, so better avoided. Lamb instead.'
},

'QHI-chaka': {
  intro: [
    'Chaka is a salt lake about three hundred kilometres west of Xining at three thousand one hundred metres, roughly a hundred and five square kilometres, and it has been worked for salt for three thousand years. It still produces, and the industrial salt railway runs out onto the pan.',
    'What brings visitors is the mirror effect. A thin film of brine over a hard white salt crust reflects the sky almost perfectly, so on a still day with cloud the horizon disappears and people walk out onto what looks like the surface of a reflection, which is why the place has become enormously popular with Chinese photographers. It is sometimes called the sky mirror.',
    'Practically: go early, before wind ruffles the surface and before the crowd, and bring sunglasses because the glare off white salt at this altitude is severe. Waterproof footwear or the rubber boots sold at the gate are needed, because you walk in a few centimetres of brine. There is a small train out onto the pan, salt sculptures and the usual development. The lake is usually visited on the way west toward Dunhuang or as a long day from Qinghai Lake.'
  ],
  see: [
    { n: 'The mirror',
      d: 'A film of brine over salt crust reflecting the sky, best on a still morning with cloud.' },
    { n: 'The salt railway',
      d: 'A working industrial line running out onto the pan, with a visitor train on part of it.' },
    { n: 'The salt crust',
      d: 'Hard white crystal underfoot, walkable, with brine a few centimetres deep over it.' },
    { n: 'Sunrise',
      d: 'Before the wind and the crowd, which is when the reflection is unbroken.' },
    { n: 'The salt sculptures',
      d: 'Carved from blocks on the shore, which is development rather than substance but makes a scale reference.' },
    { n: 'Qinghai Lake',
      d: 'East of here, usually combined in the same trip along the same road.' }
  ],
  when: 'May to September. Mornings. Winter freezes and the mirror effect is lost.',
  stay: 'Half a day.',
  move: 'Three hours west of Xining by road, or the train to Chaka station. Boots needed; sold at the gate.',
  eat: 'Basic food at the gate. Better in Xining or Delingha.'
},

'GSU-labrang': {
  intro: [
    'Labrang in Xiahe, southern Gansu, is one of the six great Gelug monasteries and the most important Tibetan Buddhist centre outside Tibet proper. Founded in 1709, it holds six colleges covering esoteric and exoteric Buddhism, medicine, astrology and law, and it was effectively a university with its own jurisdiction over a wide region of Amdo.',
    'It is in Amdo, which is culturally Tibetan, and Xiahe is a town where Tibetan, Hui and Han communities live side by side on one main street. Because it is in Gansu rather than Tibet, there is no permit requirement and no obligation to travel with a guide, which makes it the most accessible serious Tibetan monastery in China.',
    'The kora round the outside is three kilometres with over a thousand prayer wheels, walked by pilgrims from before dawn, and doing it at first light with them is the best thing here. The monastery tour, with an English-speaking monk at set times, gets you into the assembly hall, the printing house and the Buddhist medicine college. The Monlam festival in the first lunar month includes the unrolling of a giant thangka, masked cham dancing and a butter sculpture display. Sangke grassland, thirteen kilometres out, is where the nomad encampments are in summer.'
  ],
  see: [
    { n: 'The kora',
      d: 'Three kilometres round the outside with over a thousand prayer wheels, walked by pilgrims from before dawn.' },
    { n: 'The monk-led tour',
      d: 'At set times, in English, into the assembly hall, printing house and medicine college.' },
    { n: 'The six colleges',
      d: 'Esoteric and exoteric Buddhism, medicine, astrology and law, which made this effectively a university.' },
    { n: 'Monlam',
      d: 'First lunar month: a giant thangka unrolled on a hillside, masked cham dancing and butter sculpture.' },
    { n: 'The printing house',
      d: 'Wooden blocks and hand printing of scriptures, still working.' },
    { n: 'Sangke grassland',
      d: 'Thirteen kilometres out, with nomad encampments and horses through the summer.' }
  ],
  when: 'May to October. Monlam in February or March is the great event and the town fills completely.',
  stay: 'Two nights.',
  move: 'Four hours by bus from Lanzhou. No permit and no guide requirement, unlike Tibet.',
  eat: 'Tibetan thukpa and momos, Hui lamb noodles, and yoghurt from the grassland.'
},

'GSU-jiayuguan': {
  intro: [
    'Jiayuguan is the western end of the Ming Great Wall, a fort in the narrowest part of the Hexi Corridor between the Qilian mountains and the Black Mountains, built in 1372 and completed over more than a century. For the Ming it was the edge of the empire: beyond it was outside, and exile through this gate was a recognised punishment.',
    'The fort is substantial and intact, two walled enclosures with gate towers, a theatre, a temple and an inner citadel, set in flat gravel desert with snow peaks to the south, and it reads as a frontier installation in a way that the eastern wall sections do not. The Ming had a saying about the gate being the mouth of the empire.',
    'Two other sites belong with it. The Overhanging Great Wall, a few kilometres northwest, is a steep reconstructed section climbing a ridge of the Black Mountains with the desert on both sides. The First Beacon Tower of the Great Wall sits on a cliff above the Taolai river gorge at the other end. The Wei and Jin tombs north of the city have painted brick murals of daily life and one tomb is open. The city itself is industrial and not the point.'
  ],
  see: [
    { n: 'The fort',
      d: 'Two walled enclosures with gate towers and an inner citadel, intact, in flat gravel desert.' },
    { n: 'The Overhanging Great Wall',
      d: 'A steep reconstructed section climbing a ridge northwest of the fort, with desert on both sides.' },
    { n: 'The First Beacon Tower',
      d: 'On a cliff above the Taolai gorge, marking the western terminus of the wall line.' },
    { n: 'The Qilian view',
      d: 'Snow peaks to the south across the gravel, which is what makes the frontier geography legible.' },
    { n: 'The Wei and Jin tombs',
      d: 'North of the city, with painted brick murals of farming, hunting and banqueting. One tomb open.' },
    { n: 'The gate itself',
      d: 'Where exile from the empire began, which the Ming treated as the edge of the civilised world.' }
  ],
  when: 'May to June and September to October. Summer is very hot and winter severe with strong wind.',
  stay: 'A full day.',
  move: 'High-speed rail on the Lanzhou to Urumqi line. Taxis between the three sites, which are spread out.',
  eat: 'Hexi Corridor food: lamb, hand-pulled noodles and the Gansu beef noodle soup.'
},

'GSU-zhangye-danxia': {
  intro: [
    'The Zhangye Danxia landform in Gansu is a range of low hills striped in red, orange, yellow and white, formed from sandstone and conglomerate laid down over twenty-four million years with different mineral content in each layer, then tilted and eroded so that the bands run diagonally across the slopes.',
    'The colour is real but it is also sensitive to light and moisture. Late afternoon and the hour after rain are when the bands are strongest; flat midday sun washes them out, which is why the photographs people have seen often look different from what they find. There are four viewing platforms connected by shuttle bus, with the fourth generally held to be the best.',
    'It has become one of the most visited sites in Gansu and the boardwalks are busy, with the platforms genuinely crowded at sunset. The nearby Binggou Danxia is a separate ticket, less colourful but more dramatic in form, with castellated rock and canyons, and gets a fraction of the visitors. Zhangye itself has the Giant Buddha Temple with a thirty-five-metre reclining Buddha from 1098, which is the largest indoor clay reclining Buddha in China and worth an hour.'
  ],
  see: [
    { n: 'Platform four',
      d: 'Generally the best of the four viewpoints, and the one to be on for sunset.' },
    { n: 'The light',
      d: 'Late afternoon or just after rain. Flat midday sun washes the colour out almost completely.' },
    { n: 'The banding',
      d: 'Twenty-four million years of layers with different minerals, tilted so the stripes run diagonally.' },
    { n: 'Binggou Danxia',
      d: 'A separate ticket nearby, castellated rock and canyons, less colourful and far less crowded.' },
    { n: 'The Giant Buddha Temple',
      d: 'In Zhangye, a thirty-five-metre reclining clay Buddha from 1098, the largest of its kind in China.' },
    { n: 'The shuttle system',
      d: 'Buses between the four platforms, which is the only way to move inside the site.' }
  ],
  when: 'June to September. Late afternoon. The site is open year round but winter light is poor and it is cold.',
  stay: 'Half a day.',
  move: 'High-speed rail to Zhangye West, then forty minutes by bus or taxi to the gate.',
  eat: 'Zhangye for Gansu noodles and lamb. Basic food at the site entrance.'
},

'GXI-guilin': {
  intro: [
    'Guilin is the city at the northern end of the karst country, on the Li river, and for most visitors it is the base rather than the destination, with Yangshuo an hour and a half downstream being where people actually stay. But the city itself has enough for a day and the karst peaks come right into it.',
    'Elephant Trunk Hill, a limestone outcrop with an arch eroded through it at the river’s edge that looks like an elephant drinking, is the city emblem and is on the back of the twenty yuan note along with the Li river scenery. Fubo Hill and Diecai Hill both give climbs of a few hundred steps and views over the roofs to the surrounding peaks.',
    'The Reed Flute Cave is a large limestone cavern with heavily coloured lighting, which divides opinion but is genuinely impressive in scale. The two pagodas on Shan Lake, lit at night, and the connected lakes and canals walk through the centre make a good evening. Seven Star Park has caves, karst and a zoo. Guilin rice noodles, eaten for breakfast with pickles and fried soybeans and a dark broth, are the local dish and are everywhere.'
  ],
  see: [
    { n: 'Elephant Trunk Hill',
      d: 'A limestone outcrop with an eroded arch at the river’s edge, the city emblem, on the twenty yuan note.' },
    { n: 'The Reed Flute Cave',
      d: 'A large cavern with heavy coloured lighting. Divisive, but the scale is real.' },
    { n: 'Diecai Hill',
      d: 'A few hundred steps for the best view over the city roofs to the karst beyond.' },
    { n: 'The Sun and Moon pagodas',
      d: 'On Shan Lake, lit at night, with the connected lakes and canals walk round the centre.' },
    { n: 'Guilin rice noodles',
      d: 'The local breakfast, with pickles, fried soybeans and a dark broth. Everywhere and cheap.' },
    { n: 'The Li river cruise',
      d: 'Departs downstream from here to Yangshuo, four hours, which is why most people come to the city at all.' }
  ],
  when: 'April to October. Spring has the highest water for the river cruise. Summer is hot and wet.',
  stay: 'A night, with Yangshuo for longer.',
  move: 'Airport and high-speed rail. The cruise pier is outside the city; buses and taxis to Yangshuo.',
  eat: 'Guilin rice noodles for breakfast, beer fish on the river, and the local chilli sauce on everything.'
},

'GXI-yulong': {
  intro: [
    'The Yulong river is a tributary of the Li that runs through the karst south of Yangshuo, and it is the better river here. It is small, shallow and quiet, with no motor traffic, and the bamboo rafts that run on it drift between peaks and through bamboo and farmland with none of the scale of the Li cruise and much more of the atmosphere.',
    'The raft trip is about an hour and a half on a short section, poled or more often driven by a small motor, going over a series of low weirs which is the fun part, and it can be taken from Yima or Chaolong or several other points. It is cheap and heavily touted and the quality varies; agreeing the route and the price before boarding matters.',
    'The better way to see the valley is on a bicycle or an electric scooter along the lanes, which is what most independent visitors do: Yangshuo has hundreds of hire places, the roads are quiet, and the Yulong bridge, a Ming stone arch from 1412, Dragon Bridge and the villages between them make a loop of twenty or thirty kilometres through the best of the karst. Moon Hill, a peak with a natural arch through it, is on the same loop and climbable.'
  ],
  see: [
    { n: 'The bamboo raft',
      d: 'An hour and a half on a shallow quiet river between peaks, over low weirs. Agree the route and price first.' },
    { n: 'Cycling the lanes',
      d: 'Twenty or thirty kilometres through farmland and villages, which is the best way to see the valley.' },
    { n: 'Yulong bridge',
      d: 'A Ming stone arch from 1412 across the river, still in use, with the raft route passing under it.' },
    { n: 'Moon Hill',
      d: 'A peak with a natural arch through it, eight hundred steps up, and a climbing crag on its flanks.' },
    { n: 'The villages',
      d: 'Jima, Chaolong and others along the river, working farming settlements rather than show villages.' },
    { n: 'Rock climbing',
      d: 'Yangshuo is the best sport climbing area in China, with hundreds of bolted routes on the karst.' }
  ],
  when: 'April to October. Spring and early summer have the water. Avoid the national holidays.',
  stay: 'A day, with Yangshuo as the base.',
  move: 'Bicycle or electric scooter from Yangshuo, which is ten minutes away. Rafts at several points.',
  eat: 'Beer fish, stuffed Li river snails, and the Yangshuo rice noodles.'
},

'GXI-detian': {
  intro: [
    'The Detian falls sit on the border between Guangxi and Vietnam, where the Guichun river drops about seventy metres in three tiers across a front of more than two hundred metres, which makes it the largest transnational waterfall in Asia and the fourth largest of that kind in the world.',
    'The border runs through the middle, so the Chinese side is Detian and the Vietnamese side is Ban Gioc, and both are visited from their own countries with no crossing between them. Border marker 53, a French colonial stone from 1896, stands beside the water on the Chinese side and is a minor attraction in itself, with a small border market selling Vietnamese goods.',
    'Bamboo rafts take visitors to the base of the main drop and into the spray, there is a lift and a walkway on the Chinese side, and a viewing platform gives the full width. Flow peaks in the wet season from June to September and is much reduced by late winter. The surrounding area is karst and farmland and the drive from Nanning is about four hours through it. Tongling gorge, with a waterfall in a slot canyon, is nearby and quieter.'
  ],
  see: [
    { n: 'The falls',
      d: 'Seventy metres in three tiers over a front of more than two hundred, straddling the Vietnamese border.' },
    { n: 'Border marker 53',
      d: 'A French colonial stone from 1896 beside the water, with a small market selling Vietnamese goods.' },
    { n: 'The bamboo raft',
      d: 'To the base of the main drop and into the spray, which is the closest approach available.' },
    { n: 'The viewing platform',
      d: 'For the full width, which the close views do not give you.' },
    { n: 'The wet season flow',
      d: 'June to September, when the falls are at their widest and loudest. Much reduced by February.' },
    { n: 'Tongling gorge',
      d: 'Nearby, a waterfall in a slot canyon reached through a cave, and far quieter.' }
  ],
  when: 'June to October for flow. April to May and November are pleasanter but with less water.',
  stay: 'A full day, or a night at Shuolong.',
  move: 'Four hours by road from Nanning. Buses and tours; a car is easier for the surrounding sites.',
  eat: 'Guangxi border food with Vietnamese influence, and the local river fish.'
},

'CQG-hotpot': {
  intro: [
    'Chongqing hotpot is not a milder Sichuan hotpot. The broth is built on beef tallow, dried chilli and Sichuan pepper in quantity, and it is mala, which means hot and numbing at the same time, with the numbness from the pepper being the part that surprises people who have only had chilli heat before.',
    'It began with river porters at the Yangtze docks cooking cheap offal in shared pots of spiced broth divided into compartments so strangers could each use their own, which is where the nine-grid pot, jiugongge, comes from. The grid is still used and each square holds the heat differently: the middle boils hardest and is for quick-cooking things, the corners are gentler and are for the pieces that need time.',
    'What goes in is as important as the broth. Tripe, duck intestine and beef aorta are the classics and are dipped for seconds rather than minutes; luncheon meat, potato, lotus root, tofu skin and bean sprouts for the rest. The dipping bowl is sesame oil with garlic, scallion and coriander, not sesame paste, which is the northern version. Order a divided pot if you want an escape, drink the sour plum juice rather than beer, and accept that your clothes will smell of it for a day.'
  ],
  see: [
    { n: 'The nine-grid pot',
      d: 'Jiugongge, descended from porters sharing one pot, with each square holding heat differently.' },
    { n: 'Duck intestine and tripe',
      d: 'Dipped for seconds, not minutes. The classics, and the test of whether you are doing it right.' },
    { n: 'The oil dip',
      d: 'Sesame oil with garlic, scallion and coriander. Not sesame paste, which is the northern style.' },
    { n: 'An old-city shop',
      d: 'The good places are often scruffy, loud and under an overpass rather than polished.' },
    { n: 'Sour plum juice',
      d: 'Suanmeitang, which cuts the oil and the numbness better than beer does.' },
    { n: 'The mala',
      d: 'Hot and numbing together, from beef tallow, dried chilli and a great deal of Sichuan pepper.' }
  ],
  when: 'All year, and locals eat it in the worst of the summer heat on purpose.',
  stay: 'Two hours.',
  move: 'All over Chongqing. The riverside and old-quarter shops are better than the mall chains.',
  eat: 'Order a divided pot if you are unsure, and start with the gentler squares.'
},

'SXI-foguang': {
  intro: [
    'Foguang Temple sits in a valley on the edge of the Wutai range in Shanxi and its East Hall, built in 857, is one of only four surviving timber buildings in China from the Tang dynasty, and the largest and most important of them. Until it was identified in 1937 it was generally believed that no Tang timber architecture had survived anywhere in China.',
    'It was found by Liang Sicheng and Lin Huiyin, the architectural historians, who had been searching for years on the evidence of a Dunhuang cave painting showing the temple. They dated the hall from an inscription on a beam naming a donor and from a matching date on a stone pillar outside, and they did the survey in 1937 in the weeks before the Japanese invasion reached them.',
    'The hall itself is severe and powerful rather than decorative: seven bays wide, with enormous bracket sets carrying deep eaves, and the proportions of the structure are what makes it important. Inside are thirty-five original Tang clay sculptures on the altar platform, Tang wall painting fragments, and ink inscriptions on the beams. There is almost nobody here, no commercial development and no queue, which given what it is remains surprising.'
  ],
  see: [
    { n: 'The East Hall',
      d: 'Built 857, one of four surviving Tang timber buildings in China and the most important of them.' },
    { n: 'The bracket sets',
      d: 'Enormous dougong carrying deep eaves, which is the structural signature of Tang building.' },
    { n: 'The Tang sculpture',
      d: 'Thirty-five original clay figures on the altar platform inside, contemporary with the hall.' },
    { n: 'The beam inscriptions',
      d: 'Ink writing naming the donor, which is how Liang Sicheng dated the building in 1937.' },
    { n: 'The Manjusri Hall',
      d: 'From 1137, Jin dynasty, with a very wide span and no interior columns, which is its own achievement.' },
    { n: 'The quiet',
      d: 'No development, no queue and almost no visitors, which is unexpected for a building of this significance.' }
  ],
  when: 'May to October. The valley is high and winters close much of the access.',
  stay: 'Two hours.',
  move: 'A chartered car from Wutaishan or Taiyuan. Public transport does not reach it practically.',
  eat: 'Nothing on site. Doucun village nearby, or back in Wutaishan.'
},

'HEB-putuo-zongcheng': {
  intro: [
    'Putuo Zongcheng is a temple at Chengde built between 1767 and 1771 by the Qianlong emperor as a partial copy of the Potala Palace in Lhasa, on a hillside above the imperial summer retreat, and it is the largest of the eight outer temples there.',
    'The purpose was political. Chengde was where the Qing court received Mongol and Tibetan dignitaries, and building Tibetan, Mongolian and Uyghur-style temples around the summer palace was a way of accommodating those visitors and asserting that the Qing emperor was patron of all of them. The Panchen Lama stayed here in 1780 for Qianlong’s seventieth birthday.',
    'The complex rises in terraces to a red palace block with gilded roofs, and inside is the Wanfaguiyi hall with a roof of gilded copper tiles said to have used fifteen thousand taels of gold. The adjacent Puning Temple holds a twenty-two-metre standing Guanyin carved from five kinds of wood, which is the largest wooden statue of its kind. Chengde as a whole, with the Mountain Resort and the eight temples, is a day and a half and is reachable from Beijing in under two hours by train.'
  ],
  see: [
    { n: 'The red palace block',
      d: 'Rising on terraces with gilded roofs, a partial copy of the Potala built between 1767 and 1771.' },
    { n: 'The Wanfaguiyi hall',
      d: 'With a roof of gilded copper tiles, said to have taken fifteen thousand taels of gold.' },
    { n: 'The political purpose',
      d: 'Built to receive Mongol and Tibetan dignitaries and assert Qing patronage over all of them.' },
    { n: 'Puning Temple',
      d: 'Nearby, with a twenty-two-metre standing Guanyin carved from five woods, the largest of its kind.' },
    { n: 'The Mountain Resort',
      d: 'The imperial summer palace below, five hundred and sixty hectares of lake, grassland and pavilions.' },
    { n: 'The other outer temples',
      d: 'Tibetan, Mongolian and mixed styles ringing the resort, of which several are open.' }
  ],
  when: 'May to October. Chengde was a summer retreat for a reason; winters are cold and bare.',
  stay: 'A day and a half for Chengde as a whole.',
  move: 'High-speed rail from Beijing, under two hours. Taxis between the resort and the temples.',
  eat: 'Chengde imperial-style dishes and northern game cooking, plus the usual noodles.'
},

'SDG-qingdao': {
  intro: [
    'Qingdao was a German concession from 1898 to 1914, built from nothing as a model colonial port with cobbled streets, red-tiled roofs, a cathedral, a governor’s residence and a brewery, and the old town still reads as a German seaside town that happens to be in Shandong.',
    'The brewery is the part with the longest legacy. Tsingtao was founded by German and British investors in 1903 and the original building is now a museum with the old brewhouse, and the beer is still drunk locally in a way it is not elsewhere in China: sold by weight from barrels into plastic bags on street corners, which is a genuinely local practice and worth doing once.',
    'Beyond that there are the beaches, which are municipal and used heavily in summer, the pier at Zhanqiao that is the city emblem, St Michael’s cathedral of 1934, and the Badaguan villa district where each street is planted with a different tree. Laoshan, a Taoist mountain with temples and a spring, is forty minutes out. The seafood is the other reason to come: clams, razor shells and mantis shrimp eaten at street tables with the bagged beer.'
  ],
  see: [
    { n: 'The Tsingtao brewery',
      d: 'Founded 1903, with the original brewhouse as a museum and tasting at the end.' },
    { n: 'Beer from a bag',
      d: 'Sold by weight from barrels into plastic bags at street corners, which is a real local practice.' },
    { n: 'The old German town',
      d: 'Cobbled streets, red tile and the governor’s residence, built from nothing between 1898 and 1914.' },
    { n: 'Zhanqiao pier',
      d: 'The city emblem, on the Tsingtao label, with a pavilion at the end and the bay behind.' },
    { n: 'Badaguan',
      d: 'A villa district where each street is planted with a different species of tree, good for an hour’s walk.' },
    { n: 'The seafood streets',
      d: 'Clams, razor shells and mantis shrimp at street tables, eaten with the bagged beer.' }
  ],
  when: 'May to October. The international beer festival is in August and fills the city.',
  stay: 'Two nights.',
  move: 'High-speed rail and an airport. Metro and buses; the old town is walkable.',
  eat: 'Shandong seafood, jiaozi, and the beer. Pijiu by weight rather than by bottle.'
},

'SDG-laoshan': {
  intro: [
    'Laoshan rises to one thousand one hundred and thirty-two metres directly out of the sea forty kilometres east of Qingdao, which makes it the highest coastal mountain in China, and it is one of the cradles of Taoism, with the Quanzhen school having been based here from the twelfth century.',
    'The Taiqing Palace on the southern shore is the main temple, founded in the Western Han and rebuilt many times, sitting in a grove of ancient cypress and camellia with the sea immediately below it, which is an unusual setting for a Chinese temple complex. Pu Songling wrote part of his Strange Tales here.',
    'The mountain is a scenic area with several separate routes, each with its own gate and shuttle: Taiqing for the temple and the coast, Yangkou for the walking and the Dragon Pool waterfall, Jufeng for the summit and the cable car, and Beijiushui for a valley of pools and streams. Laoshan spring water is nationally known and is what Tsingtao beer is brewed with, and the Laoshan green tea grown on the lower slopes is the northernmost tea in China.'
  ],
  see: [
    { n: 'Taiqing Palace',
      d: 'The main Taoist temple on the southern shore, in old cypress and camellia with the sea below it.' },
    { n: 'The Jufeng summit',
      d: 'Eleven hundred and thirty-two metres with the sea on three sides, reached by cable car and stairs.' },
    { n: 'Beijiushui',
      d: 'A valley of streams and pools on the northern side, the best walking in the scenic area.' },
    { n: 'The Dragon Pool waterfall',
      d: 'On the Yangkou route, with a pool below it, at its best after summer rain.' },
    { n: 'Laoshan tea',
      d: 'Grown on the lower slopes, the northernmost tea in China, sold at the villages round the gates.' },
    { n: 'The spring water',
      d: 'Nationally known and the water Tsingtao is brewed with, which is why the brewery is where it is.' }
  ],
  when: 'April to June and September to November. Summer brings sea fog that hides the summit.',
  stay: 'A full day from Qingdao.',
  move: 'Buses from Qingdao to the separate gates, about an hour. Shuttles inside; the routes do not connect easily.',
  eat: 'Village restaurants at the gates do Laoshan tofu, mushrooms and local seafood.'
},

'FUJ-quanzhou': {
  intro: [
    'Quanzhou was the greatest port in the world in the thirteenth century, the Zayton of Marco Polo and Ibn Battuta, from which Chinese ships sailed to India, Arabia and East Africa, and the point where the maritime Silk Road reached China. It was listed by UNESCO in 2021 for exactly that.',
    'What makes it extraordinary is the religious archaeology left by that trade. The Qingjing mosque of 1009 is the oldest surviving mosque in China and is built in Levantine stone rather than Chinese timber. There are Hindu carvings reused in the walls of Kaiyuan Buddhist temple, Nestorian Christian and Manichaean remains, a Manichaean temple on Huabiao hill that is the only surviving one in the world, and Muslim and Hindu tomb inscriptions in the museum. No other Chinese city has this.',
    'Kaiyuan Temple, from 686, with its twin stone pagodas and a hall whose columns include Hindu pillars taken from a destroyed temple, is the central site. The Maritime Museum is good on the trade and holds a thirteenth-century shipwreck hull. The old town around West Street has intact lanes, ancestral halls and puppet theatres, and Quanzhou is far less visited than Xiamen two hours away, which is part of its appeal.'
  ],
  see: [
    { n: 'The Qingjing mosque',
      d: 'Built 1009 in Levantine stone, the oldest surviving mosque in China and unlike any other.' },
    { n: 'Kaiyuan Temple',
      d: 'From 686, with twin stone pagodas and reused Hindu columns in one of its halls.' },
    { n: 'The Manichaean temple',
      d: 'On Huabiao hill, the only surviving Manichaean temple anywhere in the world.' },
    { n: 'The Maritime Museum',
      d: 'On the trade that made the city, with a thirteenth-century shipwreck hull and foreign tomb inscriptions.' },
    { n: 'The old town',
      d: 'West Street and the lanes off it, with ancestral halls, temples and glove puppet theatres.' },
    { n: 'Luoyang bridge',
      d: 'A Song stone causeway bridge from 1053, over a kilometre long, built on oyster-cemented foundations.' }
  ],
  when: 'October to December and March to May. Summer is hot and humid and is typhoon season.',
  stay: 'Two nights.',
  move: 'High-speed rail to Quanzhou. Buses and taxis; the old town is walkable.',
  eat: 'Minnan food: oyster omelette, ginger duck, peanut soup and the local beef soup.'
},

'FUJ-xiamen': {
  intro: [
    'Xiamen is an island city on the Fujian coast, formerly Amoy, which was one of the first treaty ports and the point of departure for much of the Chinese emigration to Southeast Asia, and it is consistently rated one of the most liveable cities in China, with sea on all sides, old arcaded streets and a mild climate.',
    'Gulangyu, the small island fifteen minutes across the harbour, is the famous part and is covered separately: colonial villas, no cars and a piano museum. On the main island, the Nanputuo Temple at the foot of Wulao hill is a large working Buddhist complex with a vegetarian restaurant, and the hill behind it gives a climb and a view.',
    'Xiamen University next door has one of the prettiest campuses in China and is visitable with booking. The Zhongshan Road area has qilou arcaded shophouses of the sort built across Southeast Asia by emigrants from here. The Huandao Road coastal path runs for kilometres and is good for cycling, and Zengcuoan is a former fishing village turned café district. The food is Minnan with a strong Southeast Asian return influence: satay noodles, oyster omelette and peanut soup.'
  ],
  see: [
    { n: 'Gulangyu',
      d: 'Fifteen minutes by ferry, colonial villas and no cars, which is the reason most people come.' },
    { n: 'Nanputuo Temple',
      d: 'A large working Buddhist complex under Wulao hill, with a well-known vegetarian restaurant.' },
    { n: 'Xiamen University',
      d: 'One of the prettiest campuses in China, with a lake and 1920s buildings. Needs booking to enter.' },
    { n: 'Zhongshan Road',
      d: 'Qilou arcaded shophouses of the kind emigrants from here built across Southeast Asia.' },
    { n: 'The Huandao coastal road',
      d: 'Kilometres of seafront path and cycle route round the island, with beaches along it.' },
    { n: 'Satay noodles',
      d: 'Shacha mian, a peanut and spice broth brought back by returning emigrants. The local breakfast.' }
  ],
  when: 'October to December and March to May. Typhoon season runs July to September.',
  stay: 'Three nights.',
  move: 'Airport, high-speed rail and a metro. Ferries to Gulangyu need booking in advance.',
  eat: 'Satay noodles, oyster omelette, peanut soup, and the Minnan seafood at Zengcuoan.'
},

'FUJ-nanjing-tulou': {
  intro: [
    'Tianluokeng is the cluster of Hakka earth buildings that appears in nearly every photograph of Fujian: four circular tulou and one square one set in a hollow in the hills in Nanjing county, with the square building in the middle and the round ones round it, seen from a viewing platform on the road above.',
    'The arrangement is accidental rather than designed, built up over generations from the 1790s onward, and the local name for the view is four dishes and a soup. The buildings are of rammed earth with timber galleries inside facing a courtyard, three or four storeys high, each built for one extended clan with a single gate.',
    'They are still lived in, which is what makes a visit here more than architectural sightseeing: people dry tea and vegetables on the galleries, chickens are in the courtyards, and the ground floors hold kitchens and shops. Going inside one or two is the point, and the ticket covers several. The Yuchang lou with its visibly leaning internal structure and the Taxia village with its ancestral hall and stone forest of inscribed pillars are in the same cluster area and are usually done on the same ticket.'
  ],
  see: [
    { n: 'The view from above',
      d: 'Four round buildings round a square one in a hollow, which locals call four dishes and a soup.' },
    { n: 'Going inside',
      d: 'Timber galleries round a courtyard, with tea drying, chickens and kitchens. Still lived in.' },
    { n: 'Yuchang lou',
      d: 'In the same cluster, with an internal timber structure that leans visibly and has done for centuries.' },
    { n: 'Taxia village',
      d: 'With an ancestral hall, a stream through the middle and a forest of inscribed stone pillars.' },
    { n: 'The rammed earth',
      d: 'Walls of earth, lime, sand and bamboo over a metre thick, with no low windows, built for defence.' },
    { n: 'Staying the night',
      d: 'Guesthouse rooms inside the tulou, basic, and the reason to come rather than day-trip.' }
  ],
  when: 'October to December and March to May. Early morning for the view before the coaches.',
  stay: 'A night in the cluster.',
  move: 'Rail to Nanjing in Fujian or Longyan, then a bus or chartered car. The clusters are far apart.',
  eat: 'Hakka food in the villages: salt-baked chicken, stuffed tofu and preserved vegetable with pork.'
},

'JSU-nanjing-wall': {
  intro: [
    'Nanjing has the longest city wall ever built anywhere: thirty-five point three kilometres when complete, raised between 1366 and 1393 when the Hongwu emperor made the city his capital, of which about twenty-five kilometres survive, which still makes it the longest surviving city wall in the world.',
    'It was built without the geometric plan of Beijing, instead following the hills and the river, which is why its outline is irregular, and the engineering was serious: bricks were made across five provinces and each was stamped with the kiln, the county and the names of the officials and workers responsible, so that a failed brick could be traced to a person. Those stamps are visible all along the wall.',
    'About a dozen sections are open to walk, with the stretch from Zhonghua Gate to the Qinhuai river and the Jiming Temple section above Xuanwu Lake being the best. Zhonghua Gate itself is an enormous barbican with four successive gates, twenty-seven internal chambers for troops and horses, and ramps up to the top, and it is the most impressive single piece. The lake section at cherry blossom time, late March, is the most popular walk in the city.'
  ],
  see: [
    { n: 'Zhonghua Gate',
      d: 'A four-gate barbican with twenty-seven internal troop chambers and ramps to the top. The best single piece.' },
    { n: 'The brick stamps',
      d: 'Each brick marked with kiln, county and the names of the responsible officials and workers.' },
    { n: 'The Jiming Temple section',
      d: 'Above Xuanwu Lake, with the pagoda and the lake below, and cherry blossom in late March.' },
    { n: 'Xuanwu Lake',
      d: 'Immediately outside the wall on the north, with islands and a path all the way round.' },
    { n: 'The irregular plan',
      d: 'Following hills and river rather than a grid, which is why Nanjing looks nothing like Beijing on a map.' },
    { n: 'The Ming Palace ruins',
      d: 'Foundations and marble of the palace that was the model for the Forbidden City, mostly destroyed.' }
  ],
  when: 'March to May and September to November. Late March for the blossom on the lake section.',
  stay: 'Half a day on the wall.',
  move: 'Metro to Zhonghuamen or Jimingsi. Separate tickets for separate sections.',
  eat: 'Nanjing salted duck, duck blood soup and the Confucius Temple food streets on the Qinhuai.'
},

'JSU-nanjing-massacre': {
  intro: [
    'The Memorial Hall of the Victims in the Nanjing Massacre by Japanese Invaders stands on a mass grave site in the southwest of the city and commemorates the killings that followed the fall of Nanjing in December 1937, in which the Chinese official figure is three hundred thousand dead over six weeks.',
    'The building, by Qi Kang, is low and grey in a wedge-shaped plan, and the design does serious work: a gravel courtyard with no planting, a wall of names, a hall built over an excavated pit of bones left in situ, and a long underground exhibition that moves from the invasion through the occupation to the postwar trials. There is a chamber with twelve thousand photographs of victims and a dripping water sound counting one drop every twelve seconds.',
    'It is a hard visit and should be approached as such; two to three hours, with no photography in several sections. The casualty figure and the events are disputed by some in Japan, and the museum is explicit that it is also a statement in that argument, which is worth understanding as part of what you are seeing. Entry is free and requires advance booking. The site is quiet and visitors are expected to be.'
  ],
  see: [
    { n: 'The bone pit',
      d: 'An excavated mass grave left in place under a roof, which is the centre of the site.' },
    { n: 'The underground exhibition',
      d: 'From the invasion through the occupation to the postwar trials, long and documentary.' },
    { n: 'The photograph chamber',
      d: 'Twelve thousand portraits of victims, with a water drop sounding every twelve seconds.' },
    { n: 'The architecture',
      d: 'Qi Kang’s grey wedge and gravel courtyard, which is doing deliberate work on the visitor.' },
    { n: 'The wall of names',
      d: 'Carved with the identified dead, which is a fraction of the total figure.' },
    { n: 'The peace park',
      d: 'At the end of the route, which is the intended release after the exhibition.' }
  ],
  when: 'All year. Closed Mondays. December 13 is the national memorial day and the site is given over to ceremony.',
  stay: 'Two to three hours.',
  move: 'Metro line 2 to Yunjin Road. Free entry with advance online booking.',
  eat: 'Elsewhere, afterwards. There is nothing appropriate on site.'
},

'SHA-yu-garden': {
  intro: [
    'Yu Garden in the old city of Shanghai was laid out from 1559 by Pan Yunduan, an official, over nearly twenty years, as a private garden for his father, and it is the best surviving example of Ming southern garden design in the city: two hectares of pavilions, rockwork, pools and corridors arranged so that no view is complete from any one point.',
    'The pieces to look for are the Exquisite Jade Rock, a three-and-a-half-metre pierced boulder that was reputedly destined for an imperial garden and sank in the river on the way, the dragon walls whose ridges terminate in heads, the Nine-Zigzag Bridge over the pond, and the Hall of Heralding Spring, which was the headquarters of the Small Swords Society during their 1853 rising.',
    'The garden is adjacent to the Yuyuan Bazaar, a large and extremely crowded reconstructed market quarter which is not the garden and is often confused with it, with souvenir shops and the Nanxiang steamed bun shop whose xiaolongbao queue is a Shanghai institution. The garden itself requires a separate ticket, needs an early start to be bearable, and is at its best in the first hour after opening.'
  ],
  see: [
    { n: 'The Exquisite Jade Rock',
      d: 'A three-and-a-half-metre pierced boulder, said to have been meant for an imperial garden.' },
    { n: 'The dragon walls',
      d: 'Undulating walls with ridges ending in dragon heads, which divide the garden into separate scenes.' },
    { n: 'The Hall of Heralding Spring',
      d: 'Headquarters of the Small Swords Society in their 1853 rising against the Qing.' },
    { n: 'The Nine-Zigzag Bridge',
      d: 'Over the pond outside the garden wall, built with turns so that evil spirits cannot follow.' },
    { n: 'The composition',
      d: 'Arranged so no view is complete from any single point, which is the whole Ming garden principle.' },
    { n: 'Nanxiang xiaolongbao',
      d: 'In the bazaar outside, a long queue for soup dumplings, which is a city institution in its own right.' }
  ],
  when: 'March to May and September to November. The first hour after opening, before the bazaar crowd arrives.',
  stay: 'Two hours for the garden, more for the bazaar.',
  move: 'Metro line 10 to Yuyuan Garden. Separate ticket for the garden; the bazaar is free and crowded.',
  eat: 'Xiaolongbao in the bazaar, and the old city lanes just south for cheaper and better local food.'
},

'SHA-shanghai-food': {
  intro: [
    'Shanghai cooking, benbang cai, is sweeter and more soy-heavy than the cuisines around it, built on braising in soy, sugar and rice wine, which is what hongshao, red cooking, means. It is a young cuisine, developed in the nineteenth century as the city grew, drawing on Ningbo, Suzhou and Anhui cooking and then on everything that came through the port.',
    'The dishes to find are hongshao rou, pork belly braised until the fat is translucent; youbao xia, river shrimp flash-fried in the shell; drunken crab or drunken shrimp, raw and cured in rice wine; and the hairy crab in October and November, which is a short, obsessive and expensive season built around freshwater crabs from Yangcheng Lake.',
    'The street food is its own category and is the better reason to eat here. Shengjianbao, pan-fried pork buns with a crisp base and soup inside. Xiaolongbao, the steamed version, from Nanxiang or Jia Jia Tang Bao. Cong you bing, flaky scallion pancakes fried to order. Breakfast is the four warriors: soy milk, youtiao, a rice roll and a sesame flatbread. Wujiang Road, the lanes off Huanghe Road and the wet markets in the old city are where this is eaten, not in the restaurants on the Bund.'
  ],
  see: [
    { n: 'Shengjianbao',
      d: 'Pan-fried pork buns, crisp base and soup inside. Eaten standing up and worth the burn on the roof of the mouth.' },
    { n: 'Hongshao rou',
      d: 'Pork belly braised in soy, sugar and rice wine until the fat is translucent. The defining home dish.' },
    { n: 'Xiaolongbao',
      d: 'Steamed soup dumplings. Nanxiang in the bazaar for the famous queue, Jia Jia Tang Bao for the better version.' },
    { n: 'Hairy crab',
      d: 'October and November only, from Yangcheng Lake, a short expensive season taken very seriously.' },
    { n: 'The breakfast four',
      d: 'Soy milk, youtiao, rice roll and sesame flatbread, from street stalls early in the morning.' },
    { n: 'Drunken shrimp',
      d: 'Raw river shrimp cured in rice wine, served still moving, which is not for everyone.' }
  ],
  when: 'All year. October and November for hairy crab, which is the one genuinely seasonal thing.',
  stay: 'Spread across a stay.',
  move: 'Huanghe Road lanes, Wujiang Road and the old city wet markets. Avoid the Bund for local food.',
  eat: 'Breakfast from a stall, lunch from a bun shop, and one proper benbang cai dinner.'
},

'HKG-temple-street': {
  intro: [
    'Temple Street in Yau Ma Tei runs a few blocks north from Jordan and is the best-known night market in Hong Kong, named for the Tin Hau temple partway along it. Stalls go up in the late afternoon and run until around eleven, selling clothes, electronics, jade, luggage and a great deal that nobody needs.',
    'The market is not really the point any more; the surrounding streets are. Fortune tellers and Cantonese opera singers set up in the open space by the Tin Hau temple in the evening, which is one of the last places that happens in the open. The dai pai dong and clay pot rice restaurants along the street and in the lanes off it are the reason most locals come, and the seafood and claypot rice places at the northern end are good.',
    'North of here Mong Kok is denser again, with the Ladies’ Market on Tung Choi Street, the goldfish market, the flower market and the bird garden, each being a street of shops in one trade, which is how the district works. The Yau Ma Tei fruit market, a wholesale market in pre-war buildings, operates through the night and is the most atmospheric thing in the area.'
  ],
  see: [
    { n: 'The fortune tellers',
      d: 'By the Tin Hau temple, with Cantonese opera singers nearby, which is one of the last open-air survivals.' },
    { n: 'Claypot rice',
      d: 'Cooked over charcoal in individual pots in the lanes off the street, with a crust at the bottom.' },
    { n: 'The Tin Hau temple',
      d: 'Partway along, a working temple complex that the street is named for, open in the day.' },
    { n: 'The Yau Ma Tei fruit market',
      d: 'A wholesale market in pre-war buildings, operating overnight. The most atmospheric thing here.' },
    { n: 'The specialist streets',
      d: 'North in Mong Kok: goldfish, flowers, birds and sports shoes, each a whole street of one trade.' },
    { n: 'The dai pai dong',
      d: 'Open-air stalls with plastic stools, which is where the eating actually happens.' }
  ],
  when: 'All year, evenings from about six. October to December for the weather.',
  stay: 'An evening.',
  move: 'MTR to Jordan or Yau Ma Tei. Walkable north through to Mong Kok.',
  eat: 'Claypot rice, seafood, and the roast meat shops in the lanes. Not the market stalls themselves.'
},

'MAC-senado': {
  intro: [
    'Senado Square is the centre of Macau’s historic core, a wave-patterned Portuguese calçada pavement in black and white running between pastel colonial buildings, with the Leal Senado building at one end and the route up to St Paul’s at the other. The whole historic centre of Macau is a UNESCO site and this is its hinge.',
    'What makes Macau different from Hong Kong is four hundred and forty-two years of Portuguese administration, from 1557 to 1999, which produced an architecture, a cuisine and a Macanese community that exists nowhere else. The buildings round the square are genuinely Portuguese in form and colour, and the paving was laid by Portuguese workmen.',
    'The walk from here covers almost everything: St Dominic’s church, the Ruins of St Paul’s and Monte Fort, the Leal Senado with its library and courtyard, St Augustine’s Square and Dom Pedro V theatre, and down to A-Ma Temple at the far end. It is about two kilometres and can be done in half a day. The square itself is extremely crowded with mainland visitors in the middle of the day; early morning and evening are better.'
  ],
  see: [
    { n: 'The calçada paving',
      d: 'Black and white wave-patterned Portuguese stone, laid by Portuguese workmen, which sets the whole tone.' },
    { n: 'The Leal Senado',
      d: 'The old municipal building, with a tiled courtyard and a reading room upstairs that is still in use.' },
    { n: 'St Dominic’s church',
      d: 'Cream and green baroque, founded by Spanish Dominicans in 1587, with a small museum of sacred art.' },
    { n: 'The walk to A-Ma Temple',
      d: 'About two kilometres south through St Augustine’s Square and the theatre district to the oldest temple.' },
    { n: 'Macanese food',
      d: 'Minchi, African chicken and bacalhau, a Portuguese and Asian fusion that exists only here.' },
    { n: 'Early or late',
      d: 'The square is overwhelmed in the middle of the day and is a different place at either end of it.' }
  ],
  when: 'October to December. Summer is humid and typhoon season.',
  stay: 'Half a day for the historic centre.',
  move: 'Buses from the ferry terminals, or free casino shuttles. The centre is entirely on foot.',
  eat: 'Macanese restaurants in the lanes, egg tarts, and the pork chop bun from a side street cafe.'
},

'JXI-sanqingshan': {
  intro: [
    'Sanqingshan in northeastern Jiangxi is a granite mountain of needle peaks and pillars rising to one thousand eight hundred and nineteen metres, named for three summits said to resemble the three pure ones of Taoism, and it has been a Taoist mountain since the Jin dynasty. It was listed by UNESCO in 2008 for the geology.',
    'The granite here has weathered into forty-eight named pinnacles and eighty-nine columns, and because the mountain is frequently in cloud the pillars appear and disappear, which is the thing people come for. Two formations have become famous: the Oriental Goddess, a pillar that reads as a seated figure, and the Giant Python, a column over a hundred metres high.',
    'The walking is on plank paths bolted to cliff faces, and the two main high routes, the Western Sea Coastal Trail and the Sunshine Coastal Trail, are mostly level, which is unusual for a Chinese mountain and makes a long day feasible. Two cable cars get you to the ridge. The Sanqing Palace area on the eastern side has the Taoist architecture, laid out according to the Bagua, and gets a fraction of the visitors the pinnacle trails do. Overnight on the mountain is the way to get the dawn cloud sea.'
  ],
  see: [
    { n: 'The Western Sea Coastal Trail',
      d: 'A mostly level plank path bolted to the cliff face along the western side. The best walk here.' },
    { n: 'The Oriental Goddess',
      d: 'A granite pillar that reads as a seated figure, which is the mountain’s emblem.' },
    { n: 'The Giant Python',
      d: 'A column over a hundred metres high, the tallest of the pinnacles, best seen from the southern paths.' },
    { n: 'The cloud sea',
      d: 'Frequent, and at dawn from the ridge it fills the valleys below the pinnacles.' },
    { n: 'Sanqing Palace',
      d: 'The Taoist complex on the eastern side, laid out on Bagua principles, and much quieter.' },
    { n: 'The Sunshine Coastal Trail',
      d: 'The eastern equivalent of the Western Sea path, with the morning light on the pillars.' }
  ],
  when: 'April to June and September to November. Cloud is frequent and the paths close in ice.',
  stay: 'Two days with a night on the mountain.',
  move: 'High-speed rail to Yushan or Sanqingshan, then a bus to the gate and a cable car up.',
  eat: 'Jiangxi food at the gate villages and basic hotel food on the mountain. Carry water for the trails.'
},

'SCH-siguniang': {
  intro: [
    'Siguniangshan, the four sisters, is a group of four peaks west of Chengdu in the Qionglai range, the highest at six thousand two hundred and fifty metres, which makes it the highest in Sichuan outside the Daxue range. It is often called the Alps of the East, which undersells how Tibetan the valleys below it feel.',
    'Three valleys run up to the peaks and are the normal way to see them. Shuangqiao is the most developed, with a shuttle bus up twenty-five kilometres of road past lakes, meadows and larch forest, and is doable by anyone. Changping is a walk or horse ride of about twenty kilometres to the Muluozi camp under the big walls, which is the best day here. Haizi is the hardest and highest and sees few people.',
    'The base is Rilong town at about three thousand two hundred metres, which means altitude matters, and the pass on the road in from Chengdu goes over four thousand four hundred. Autumn, late September to late October, is the season: larch turning gold against snow and rock. The peaks themselves are serious mountaineering objectives; Yaomei Feng, the highest, was first climbed in 1981.'
  ],
  see: [
    { n: 'Changping valley',
      d: 'Twenty kilometres up to Muluozi under the big walls, on foot or horseback. The best day here.' },
    { n: 'Shuangqiao valley',
      d: 'Twenty-five kilometres of shuttle road past lakes, meadow and larch, accessible to anyone.' },
    { n: 'The autumn larch',
      d: 'Late September to late October, gold against snow and granite, which is the season to come.' },
    { n: 'The four peaks',
      d: 'The highest at six thousand two hundred and fifty metres, best seen from the Maobiliang viewpoint.' },
    { n: 'The Tibetan villages',
      d: 'Stone houses with prayer flags in the valleys, which is Gyarong Tibetan culture rather than Han.' },
    { n: 'Haizi valley',
      d: 'Higher, harder and almost empty, with alpine lakes at over four thousand metres.' }
  ],
  when: 'Late September to late October for the colour. May to June for flowers. Winter is cold but clear.',
  stay: 'Three nights at Rilong.',
  move: 'Four to five hours from Chengdu by bus over a four-thousand-four-hundred-metre pass.',
  eat: 'Rilong guesthouse food, Gyarong Tibetan dishes and Sichuan standards. Yak everything.'
},

'SCH-dujiangyan': {
  intro: [
    'Dujiangyan is an irrigation system begun in 256 BC under the Qin governor Li Bing that still works, and it is the oldest functioning water management scheme in the world. It divides the Min river to irrigate the Chengdu plain, and it is the reason Sichuan became the agricultural base that it is.',
    'The engineering is the interest. Rather than damming the river, Li Bing split it with an artificial island shaped like a fish’s mouth, Yuzui, which sends the inner channel toward the plain and the outer one onward as flood relief, with the proportion shifting automatically between wet and dry season because of the channel depths. A second structure, Feishayan, flings silt out of the inner channel by centrifugal force, and a cut through the rock, Baopingkou, limits the flow to what the plain can take.',
    'The rock cut was made before iron tools were available for the job, by heating the stone with fire and cracking it with water, over eight years. The site is a park now with the Anlan suspension bridge across the channels, the Erwang temple to Li Bing and his son on the hillside, and walking paths, and the Qingcheng mountain Taoist site is twenty minutes away and listed with it.'
  ],
  see: [
    { n: 'Yuzui',
      d: 'The fish-mouth island that splits the river, which shifts the proportion between channels automatically.' },
    { n: 'Baopingkou',
      d: 'The rock cut that limits flow to the plain, made by fire and water over eight years before iron tools.' },
    { n: 'Feishayan',
      d: 'The spillway that flings silt out of the inner channel by centrifugal force rather than by dredging.' },
    { n: 'The Anlan bridge',
      d: 'A suspension footbridge across the channels, bouncy, with the whole system below it.' },
    { n: 'Erwang temple',
      d: 'On the hillside to Li Bing and his son, with the best overall view of the works.' },
    { n: 'Qingchengshan',
      d: 'Twenty minutes away, a birthplace of Taoism with temples up a forested mountain, listed with this.' }
  ],
  when: 'March to June and September to November. Flow is highest in summer, which makes the system more legible.',
  stay: 'Half a day, or a full day with Qingchengshan.',
  move: 'Forty minutes from Chengdu by high-speed rail to Dujiangyan, then a short bus.',
  eat: 'Dujiangyan town for Sichuan food and the river fish.'
},

'SCH-kangding': {
  intro: [
    'Kangding sits at two thousand six hundred metres in a gorge at the historical boundary between Han China and Tibet, and it was the great tea-horse trade town where brick tea from Sichuan was exchanged for Tibetan horses and wool. Everything west of here is culturally Tibetan.',
    'The town itself is a long narrow strip of concrete along a loud river and is mostly a base, with the Anjue monastery and the hot springs. The reason to stop is what is around it: Mount Gongga, seven thousand five hundred and fifty-six metres, the highest in Sichuan, visible from the Zheduo pass, and the grasslands beyond.',
    'Tagong, an hour and a half northwest at three thousand seven hundred metres, is the real destination: a grassland town with a large monastery, a golden stupa field, nomad encampments through the summer and Yala mountain behind it. The horse festival there in summer draws Khampa riders from the surrounding grassland. The road on from here goes to Litang and Daocheng and this is the first stop on it.'
  ],
  see: [
    { n: 'Tagong grassland',
      d: 'An hour and a half northwest at three thousand seven hundred metres, with monastery, stupas and nomads.' },
    { n: 'Tagong monastery',
      d: 'Sakya school, with a golden stupa field beside it and Yala mountain behind.' },
    { n: 'Mount Gongga',
      d: 'Seven thousand five hundred and fifty-six metres, the highest in Sichuan, seen from the Zheduo pass.' },
    { n: 'The tea-horse history',
      d: 'Brick tea traded for Tibetan horses and wool, which is why a town exists in this gorge at all.' },
    { n: 'The horse festival',
      d: 'In summer at Tagong, with Khampa riders from the surrounding grassland. Dates move.' },
    { n: 'Mugecuo',
      d: 'A lake at three thousand seven hundred metres north of town, with hot springs on the way up.' }
  ],
  when: 'May to October. Winter is severe and the high passes can close.',
  stay: 'Two nights, with one at Tagong.',
  move: 'Seven hours from Chengdu by bus, or the new expressway in less. Shared taxis onward to Tagong.',
  eat: 'Tibetan food: yak, momos, tsampa and butter tea. Sichuanese restaurants in Kangding itself.'
},

'SCH-litang': {
  intro: [
    'Litang sits at four thousand and fourteen metres on the Tibetan plateau in western Sichuan, which makes it one of the highest towns in the world, and it is thoroughly Khampa Tibetan: the people, the dress, the language and the architecture have nothing to do with Han China.',
    'The Litang monastery, Gelug, founded in 1580 on the hill above the town, is the main site, with a large assembly hall and a view over the whole grassland basin. The seventh and tenth Dalai Lamas were born here. The old town below it is a grid of whitewashed stone houses with painted window frames, and walking it in the morning while people are moving about is the best thing to do here.',
    'The altitude is serious and visitors who come up fast from Kangding often have a bad first night. The sky burial site above the town is used and should not be visited without local guidance and ideally not at all. The Litang horse festival at the start of August brings riders and tents onto the grassland in numbers. The road on west crosses passes over four thousand seven hundred metres toward Daocheng and Yading.'
  ],
  see: [
    { n: 'Litang monastery',
      d: 'Gelug, founded 1580, on the hill above the town with the grassland basin below.' },
    { n: 'The old town',
      d: 'Whitewashed stone houses with painted frames, best walked early while people are out.' },
    { n: 'The Khampa dress',
      d: 'Fur-trimmed chuba, braided hair and coral, worn as everyday clothing rather than for show.' },
    { n: 'The horse festival',
      d: 'Early August, with riders and tent camps on the grassland outside the town.' },
    { n: 'The grassland',
      d: 'Open plateau at four thousand metres with yaks and nomad tents in every direction.' },
    { n: 'The altitude',
      d: 'Four thousand and fourteen metres. Come up slowly and expect a hard first night.' }
  ],
  when: 'June to October. Winter is extreme and the passes are unreliable.',
  stay: 'Two nights, more if acclimatising.',
  move: 'Long bus from Kangding or Shangri-La, or fly to Daocheng and come up. Permits are not needed in Sichuan.',
  eat: 'Tibetan: yak meat, momos, thukpa and butter tea. A few Sichuanese places on the main street.'
},

'SCH-langmusi': {
  intro: [
    'Langmusi, Taktsang Lhamo, sits at about three thousand three hundred metres on the border between Sichuan and Gansu, and it is a small Tibetan town with two large monasteries, one on each side of the provincial line, in a valley of grassland and conifer with limestone cliffs above it.',
    'Kirti monastery on the Sichuan side and Sertri on the Gansu side are both Gelug, both have several hundred monks, and both can be walked into. Sertri has a hall with a preserved body of a former abbot. The debating and chanting are audible across the valley in the morning and the monks are used to visitors without being commercial about them.',
    'The valley walking is the other half of it. The Namo gorge behind Kirti leads up past a cave shrine into a narrowing limestone canyon, and the Flower Grassland above the town is a half-day walk with views over the whole area. There is a sky burial site on the hill, which is in use and which visitors are asked to leave alone. Horse treks of a day or several into the grassland are easy to arrange and are the best thing available here.'
  ],
  see: [
    { n: 'Kirti monastery',
      d: 'On the Sichuan side, Gelug, several hundred monks, with the Namo gorge behind it.' },
    { n: 'Sertri monastery',
      d: 'On the Gansu side, with a hall holding the preserved body of a former abbot.' },
    { n: 'The Namo gorge',
      d: 'Up behind Kirti past a cave shrine into a narrowing limestone canyon. An easy half day.' },
    { n: 'A horse trek',
      d: 'A day or several into the grassland with local guides, which is the best thing to do from here.' },
    { n: 'The Flower Grassland',
      d: 'Above the town, a half-day walk with the whole valley and both monasteries below.' },
    { n: 'The morning chanting',
      d: 'Audible across the valley from both monasteries, and open to anyone who walks in quietly.' }
  ],
  when: 'May to October. The grassland flowers in July. Winters are cold and the roads difficult.',
  stay: 'Two or three nights.',
  move: 'Buses from Xiahe or Hezuo in Gansu, or from Songpan in Sichuan. Everything in town is walkable.',
  eat: 'Tibetan food, yak burgers at the traveller cafes, and Hui noodle shops.'
},

'YUN-kunming': {
  intro: [
    'Kunming sits at nineteen hundred metres on a plateau and is called the spring city because the altitude and the latitude together give it a climate that barely changes: mild, dry winters and summers that rarely get hot, which is unusual enough in China to be the main thing people say about it.',
    'The city is modern and has been heavily rebuilt, and the specific sights are modest: the Yuantong Temple, the twin Ming pagodas, Green Lake park where black-headed gulls winter in thousands from Siberia, and the Yunnan Provincial Museum, which is good on the twenty-five ethnic minorities of the province. The Golden Horse and Jade Rooster arches on Jinbi Road are the city emblem.',
    'What makes it worth time is that it is the gateway to Yunnan and has the province’s food in one place: crossing-the-bridge rice noodles, where a bowl of near-boiling broth under an oil film is brought with raw ingredients to drop in; Dai food from the south with lemongrass and sour flavours; wild mushrooms in the summer season, which is taken very seriously here; and goat cheese from the Bai areas. The Stone Forest, an hour and a half southeast, is the big day trip.'
  ],
  see: [
    { n: 'Crossing-the-bridge noodles',
      d: 'A bowl of near-boiling broth under an oil film, with raw ingredients to drop in at the table.' },
    { n: 'Green Lake park',
      d: 'Black-headed gulls wintering in thousands from Siberia, from November to March, fed by crowds.' },
    { n: 'The Yunnan Provincial Museum',
      d: 'Good on the twenty-five ethnic minorities of the province and on the Dian bronze culture.' },
    { n: 'The Stone Forest',
      d: 'An hour and a half southeast, karst pillars in a field, which is the main day trip from the city.' },
    { n: 'Wild mushrooms',
      d: 'In the summer season, June to September, which Yunnan treats as a serious annual event.' },
    { n: 'Yuantong Temple',
      d: 'The main Buddhist temple, over a thousand years old, with a Thai and a Burmese hall from donations.' }
  ],
  when: 'All year, which is the point. March to April for flowers, November to March for the gulls.',
  stay: 'Two nights as a base.',
  move: 'A major airport and rail hub, with the high-speed line to Vietnam and all of Yunnan.',
  eat: 'Crossing-the-bridge noodles, Dai food, wild mushroom hotpot in season and steam-pot chicken.'
},

'YUN-erhai': {
  intro: [
    'Erhai is a long lake beside Dali in western Yunnan, about forty kilometres north to south and roughly two hundred and fifty square kilometres, with the Cangshan range rising directly from its western shore to over four thousand metres and farmland and Bai villages round the rest of it.',
    'The Bai are the local people and the villages on the eastern and northern shores are where their architecture survives: whitewashed houses with grey tile, painted gable panels and carved marble screens, built round courtyards. Xizhou on the west shore has the best preserved merchant houses and a market on Thursdays. Shuanglang on the east shore was a fishing village and is now a guesthouse strip.',
    'The usual way to see the lake is the circuit, about a hundred and twenty kilometres, by electric scooter, bicycle or car over a day or two, which takes you past the villages, the rice and rapeseed fields, the lakeside ferry piers and the three pagodas at Chongsheng. Boats cross to Jinsuo island. Water quality has been a serious problem and lakeside building has been cleared in places, which is visible as you go round.'
  ],
  see: [
    { n: 'The lake circuit',
      d: 'About a hundred and twenty kilometres by scooter, bicycle or car, past the villages and fields.' },
    { n: 'Xizhou',
      d: 'The best preserved Bai merchant houses, with painted gables and carved marble, and a Thursday market.' },
    { n: 'Cangshan',
      d: 'Rising from the western shore to over four thousand metres, with a cable car and a high-level path.' },
    { n: 'The Three Pagodas',
      d: 'At Chongsheng temple near Dali old town, the tallest from the ninth century, reflected in a pool.' },
    { n: 'Shuanglang',
      d: 'On the eastern shore, a former fishing village now full of guesthouses, with the best lake views.' },
    { n: 'Bai architecture',
      d: 'Whitewashed walls, grey tile, painted gable panels and courtyard plans, in villages all round the lake.' }
  ],
  when: 'March to May and September to November. Rapeseed flowers in late winter and rice is green in summer.',
  stay: 'Two or three nights.',
  move: 'High-speed rail to Dali. Scooters and bicycles hired everywhere; buses round the lake.',
  eat: 'Bai food: raw pork salad for the brave, cured ham, goat cheese, and the lake fish casserole.'
},

'YUN-yulong': {
  intro: [
    'Yulong Xueshan, the Jade Dragon Snow Mountain, rises to five thousand five hundred and ninety-six metres directly above Lijiang, a ridge of thirteen peaks that has never been successfully climbed, and it is sacred to the Naxi people as the home of their protector god.',
    'The standard visit is the Glacier Park cable car, which goes to four thousand five hundred and six metres, the highest cable car in China, and then a boardwalk and stairs to a platform at four thousand six hundred and eighty. The jump from Lijiang at two thousand four hundred to four thousand six hundred in under an hour causes altitude problems for a lot of people, which is why oxygen canisters are sold at the base and are often actually needed.',
    'Two lower cable cars go to Spruce Meadow at three thousand two hundred and Yak Meadow at three thousand seven hundred, both easier and both good, with meadows, forest and the peaks above. Blue Moon Valley, a chain of travertine pools below the mountain, and Baishuihe are on the way up. The Impression Lijiang outdoor show, directed by Zhang Yimou, is performed at three thousand one hundred metres with the mountain as the backdrop.'
  ],
  see: [
    { n: 'The Glacier Park cable car',
      d: 'To four thousand five hundred and six metres, the highest in China, then stairs to four thousand six hundred.' },
    { n: 'Blue Moon Valley',
      d: 'Travertine pools below the mountain with water of a strong blue, on the way up.' },
    { n: 'Spruce Meadow',
      d: 'At three thousand two hundred, forest and meadow under the peaks, much easier than the glacier.' },
    { n: 'Yak Meadow',
      d: 'At three thousand seven hundred, the quietest of the three cable cars, with yaks and a small temple.' },
    { n: 'The Naxi significance',
      d: 'Home of the protector god of the Naxi, and never successfully climbed.' },
    { n: 'Impression Lijiang',
      d: 'Zhang Yimou’s outdoor show at three thousand one hundred metres with the mountain behind it.' }
  ],
  when: 'April to June and September to November. The glacier cable car closes in high wind and snow.',
  stay: 'A full day from Lijiang.',
  move: 'An hour from Lijiang by bus or car. Separate tickets for the park and each cable car; book the glacier one.',
  eat: 'Basic food at the base stations. Lijiang old town for anything better.'
},

'YUN-shangri-la': {
  intro: [
    'Shangri-La was called Zhongdian until 2001, when the county renamed itself after the valley in James Hilton’s novel in a successful bid for tourism, and it is a Tibetan town at three thousand two hundred metres in northwestern Yunnan, on the edge of the Kham cultural region.',
    'Songzanlin monastery, three kilometres north, is the largest Tibetan monastery in Yunnan, Gelug, built in 1679 and modelled on the Potala, with several hundred monks and a hill of white buildings with gilded roofs above a lake. It is the main reason to come and is genuinely impressive.',
    'The old town, Dukezong, burned in a 2014 fire that destroyed a large part of it and has been rebuilt, so what you see is mostly new work in traditional form, with the hilltop prayer wheel above it. Napa Hai, a seasonal wetland north of town, has black-necked cranes wintering from November to March and horses on the grassland in summer. Pudacuo national park has lakes and forest at over three thousand five hundred metres. The town is the staging point for the road north to Deqin and Meili.'
  ],
  see: [
    { n: 'Songzanlin monastery',
      d: 'The largest Tibetan monastery in Yunnan, 1679, white buildings and gilded roofs above a lake.' },
    { n: 'The great prayer wheel',
      d: 'On the hill above the old town, twenty-one metres and turned by hand by groups of people.' },
    { n: 'Napa Hai',
      d: 'A seasonal wetland with black-necked cranes from November to March and horses in summer.' },
    { n: 'Pudacuo',
      d: 'A national park of lakes and forest above three thousand five hundred metres, with boardwalks.' },
    { n: 'Dukezong old town',
      d: 'Largely rebuilt after a 2014 fire, so traditional in form but new in fabric.' },
    { n: 'The Deqin road',
      d: 'North from here toward Meili Snow Mountain, which is the serious trip from this base.' }
  ],
  when: 'April to October. Winter is cold and clear with the cranes on the wetland.',
  stay: 'Two nights.',
  move: 'Fly to Shangri-La, or four hours by bus from Lijiang. Buses and taxis to the monastery.',
  eat: 'Tibetan and Yunnan food: yak hotpot, matsutake mushrooms in season, and butter tea.'
},

'YUN-yuanyang': {
  intro: [
    'The Yuanyang terraces in southern Yunnan are rice terraces cut by the Hani people over more than a thousand years into hillsides between about seven hundred and eighteen hundred metres, covering around a hundred and seventy square kilometres, which makes them far larger than the better-known terraces at Longji.',
    'The system is a complete piece of land management: forest kept on the ridge tops to hold water, villages below the forest, terraces below the villages, and the river at the bottom, with channels distributing water down through all of it. It was listed by UNESCO in 2013 as a cultural landscape rather than a scenic one.',
    'The season matters enormously. From December to March the terraces are flooded and empty and reflect the sky, which is the state they are famous for and when the light at dawn and dusk through the mist is at its best; by summer they are green and much less photogenic. Duoyishu is the dawn viewpoint, Bada and Laohuzui are for sunset, and Qingkou is the Hani village to walk in. The mist is frequent and can hide everything for days, which is the risk of coming.'
  ],
  see: [
    { n: 'Duoyishu at dawn',
      d: 'The classic viewpoint, with mist in the valley and the flooded terraces catching the first light.' },
    { n: 'Laohuzui at sunset',
      d: 'Tiger’s mouth, the widest of the viewpoints, with the terraces in late light.' },
    { n: 'The flooded season',
      d: 'December to March, when the terraces hold water and reflect the sky. The reason to time a visit.' },
    { n: 'Qingkou village',
      d: 'A Hani village with mushroom-roofed houses, walkable, and a working settlement rather than a display.' },
    { n: 'The water system',
      d: 'Forest on the ridges, villages below, terraces below that, with channels distributing down through it all.' },
    { n: 'Bada',
      d: 'Another sunset viewpoint, with a different angle and usually fewer photographers.' }
  ],
  when: 'December to March for the flooded terraces. The mist can obscure everything, so allow two or three days.',
  stay: 'Two or three nights at Duoyishu or Shengcun.',
  move: 'Rail to Jianshui or Yuanyang then a bus up, five hours from Kunming. Minibuses between viewpoints.',
  eat: 'Hani food, local rice, and Yunnan dishes in the village guesthouses.'
},

'GZH-xijiang': {
  intro: [
    'Xijiang is the largest Miao village in China, about twelve hundred households on steep hillsides in southeastern Guizhou, built as wooden stilt houses, diaojiaolou, stacked up both sides of a valley so that the roofs of one row are at the floor level of the next.',
    'The Miao here are the Long Horn or Long Skirt branch, and the silver work is the thing: headdresses, collars and ornaments weighing several kilograms, worn at festivals and still made by village silversmiths. The embroidery and batik are similarly serious crafts. The Miao are one of the largest minority groups in China and Guizhou holds the biggest concentration.',
    'The village has been developed hard for tourism, with a ticket, a shuttle, performances twice a day and a great deal of commerce on the main lanes, and there is a reasonable argument that it has been overrun. The upper lanes away from the centre are still lived in normally, the viewpoints above the village at dusk when the lights come on are genuinely good, and the long-table banquet with rice wine is worth doing once. Langde, a smaller Miao village half an hour away, is quieter and gives a better sense of ordinary life.'
  ],
  see: [
    { n: 'The village at dusk',
      d: 'From the viewpoints above, with a thousand wooden houses lighting up on both sides of the valley.' },
    { n: 'The stilt houses',
      d: 'Diaojiaolou stacked up the hillside so one row’s roofs meet the next row’s floors.' },
    { n: 'Miao silver',
      d: 'Headdresses and collars weighing several kilograms, still made by village silversmiths.' },
    { n: 'The upper lanes',
      d: 'Away from the main commercial street, where people live normally rather than sell things.' },
    { n: 'The long-table banquet',
      d: 'Shared tables with rice wine poured in sequence, which is a real Miao practice even where it is staged.' },
    { n: 'Langde',
      d: 'A smaller Miao village half an hour away, far quieter and better for everyday life.' }
  ],
  when: 'March to June and September to November. The Miao New Year in late autumn and the Sisters Meal festival in spring.',
  stay: 'A night, which gets you the dusk and the dawn.',
  move: 'High-speed rail to Kaili then an hour by bus. Shuttle buses inside the village.',
  eat: 'Guizhou sour fish soup, Miao cured pork and the rice wine, which is stronger than it tastes.'
},

'GZH-zhaoxing': {
  intro: [
    'Zhaoxing is a Dong village in the far southeast of Guizhou, about eight hundred households in a valley, and it has five drum towers, which is more than anywhere else. The Dong are a distinct people from the Miao, with their own language, their own architecture and a tradition of polyphonic unaccompanied singing that is on the UNESCO intangible heritage list.',
    'The drum tower, gulou, is the Dong civic building: a timber tower of several tiers built without nails, with a fire pit at the bottom where the men of a clan sit, and a drum at the top historically used to call the village together. Zhaoxing has five because it has five clans. There are also wind and rain bridges, covered timber bridges with pavilions on them, which are the other Dong signature.',
    'It is much less visited than Xijiang and still works as a village: rice drying on racks, water buffalo in the lanes, old men round the drum tower fires and the singing happening because people sing rather than because a performance is scheduled. The Dong Grand Song, sung in parts by groups of women and men, is the thing to hear. Tang’an, a terraced Dong village an hour’s walk uphill, is the best half day from here.'
  ],
  see: [
    { n: 'The five drum towers',
      d: 'Timber towers built without nails, one for each clan, with fire pits where the men sit.' },
    { n: 'The Dong Grand Song',
      d: 'Polyphonic unaccompanied singing in parts, on the UNESCO list, and heard informally here.' },
    { n: 'The wind and rain bridges',
      d: 'Covered timber bridges with pavilions, the other Dong architectural signature.' },
    { n: 'Tang’an',
      d: 'A terraced Dong village an hour uphill, with rice terraces and almost no visitors.' },
    { n: 'Ordinary village life',
      d: 'Rice on drying racks, buffalo in the lanes, and nothing staged, which Xijiang has largely lost.' },
    { n: 'Jitang and Xiage',
      d: 'Neighbouring Dong villages within a short walk, each with its own drum tower.' }
  ],
  when: 'March to June and September to November. The rice harvest in late September is the best time.',
  stay: 'Two nights.',
  move: 'High-speed rail to Congjiang then an hour by bus. Walking between the nearby villages.',
  eat: 'Dong food: sour soup, glutinous rice, river fish grilled over fire and homemade rice wine.'
},

'GZH-libo': {
  intro: [
    'Libo in southern Guizhou is a karst landscape of forested cones and towers with rivers running through it, listed by UNESCO as part of the South China Karst, and it is unusual because the karst here is forested rather than bare, which makes it look quite different from Guilin.',
    'The Small Seven Holes area is the main site: a sequence of waterfalls, travertine pools, a sixty-eight-tier cascade and a submerged forest where trees grow out of clear flowing water, along a river gorge with boardwalks, over about seven kilometres with shuttle buses. The Large Seven Holes area, separate, has a natural bridge, a cave and a canyon.',
    'The water colour is the thing: a strong blue-green from dissolved limestone, running over pale travertine, with forest overhead. Flow is best from May to October and the pools can be thin in winter. Libo is also the gateway to the Shuiyao and Yao villages in the surrounding hills. It gets Chinese visitors in numbers but very few foreign ones, and high-speed rail has made it a straightforward stop between Guiyang and Guangxi.'
  ],
  see: [
    { n: 'The submerged forest',
      d: 'Trees growing out of clear flowing water in the Small Seven Holes gorge. The signature image here.' },
    { n: 'The sixty-eight-tier cascade',
      d: 'A long stepped waterfall down travertine, walked alongside on boardwalks.' },
    { n: 'The water colour',
      d: 'Strong blue-green from dissolved limestone over pale travertine, under forest cover.' },
    { n: 'Large Seven Holes',
      d: 'A separate area with a natural rock bridge, a cave and a canyon, and fewer people.' },
    { n: 'The forested karst',
      d: 'Cones and towers under full tree cover, which is what makes this different from the bare Guilin karst.' },
    { n: 'The Yao villages',
      d: 'In the hills around, with their own dress and crafts, reachable by local transport.' }
  ],
  when: 'May to October for water flow. April and November are quieter with less water.',
  stay: 'Two days for both areas.',
  move: 'High-speed rail to Libo, then buses to the gates. Shuttles inside; the two areas are separate tickets.',
  eat: 'Guizhou sour soup, local river fish and the rice wine.'
},

'ANH-xidi': {
  intro: [
    'Xidi is the other UNESCO-listed Huizhou village in southern Anhui, twenty minutes from Hongcun, settled from the eleventh century by the Hu family and built up by merchants who made money in salt, timber and pawnbroking in the Yangtze cities and came home to build houses.',
    'It is better preserved than Hongcun in terms of buildings: about a hundred and twenty-four Ming and Qing houses survive, arranged along three parallel lanes with a stream, and the carving in them is the point. Stone, brick and wood carving on the gateways, lintels, screens and window frames is Huizhou’s particular craft, and the quality of it here is the highest in the region.',
    'The entrance arch, the Hu Wenguang memorial gateway of 1578, is the only one of thirteen in the village that survived the Cultural Revolution. Lufu Hall, Zhuimu Hall and the Dafu Di house are the ones to go into, with couplets on the walls that are worth having translated: Huizhou merchant culture valued scholarship and the inscriptions are mostly about that tension between trade and learning. It gets fewer visitors than Hongcun and is the better village for architecture.'
  ],
  see: [
    { n: 'The Hu Wenguang gateway',
      d: 'From 1578, the only one of thirteen village arches to survive the Cultural Revolution.' },
    { n: 'The carving',
      d: 'Stone, brick and wood on gateways, lintels and screens, at the highest quality in the Huizhou region.' },
    { n: 'Lufu Hall',
      d: 'One of the grandest merchant houses, with the full courtyard sequence and a sky well.' },
    { n: 'The wall couplets',
      d: 'Inscriptions about trade and scholarship, which is the central tension of Huizhou merchant culture.' },
    { n: 'The three lanes',
      d: 'Parallel with a stream, with about a hundred and twenty-four Ming and Qing houses along them.' },
    { n: 'Hongcun',
      d: 'Twenty minutes away, the other listed village, with the water system and the ox plan.' }
  ],
  when: 'April to May and October to November. Early morning before the coach parties from Huangshan.',
  stay: 'Half a day, or a night in the village.',
  move: 'An hour from Huangshan city, or a bus from Tunxi. Cars park outside and the village is lanes.',
  eat: 'Anhui food: stinky mandarin fish, bamboo shoots, hairy tofu and the wild hill vegetables.'
},

'ANH-jiuhuashan': {
  intro: [
    'Jiuhuashan in southern Anhui is one of the four sacred Buddhist mountains and is dedicated to Dizang, the bodhisattva who vowed not to enter nirvana until all hells are empty, which makes it the mountain associated with the dead and with filial duty.',
    'Its particular history is a Korean prince, Kim Gyo-gak, who came here in the eighth century, lived as a monk for seventy-five years and was taken after his death to have been an incarnation of Dizang; his preserved body was enshrined and the mountain’s cult grew from that. There are now about ninety temples and several hundred monks and nuns.',
    'The character of the place is different from the scenic mountains. Jiuhua Street, a village at seven hundred metres, is a monastic settlement with temples among the houses, and the whole mountain is in religious use rather than in scenic use, with pilgrims rather than photographers. The Roushen Hall over the enshrined body, the Baisui Palace with another mummified monk, and the Tiantai summit at one thousand three hundred and six metres are the main points. Several temples hold mummified monks, which is a local tradition and is openly displayed.'
  ],
  see: [
    { n: 'Roushen Hall',
      d: 'Over the enshrined body of the Korean monk taken to be an incarnation of Dizang.' },
    { n: 'Jiuhua Street',
      d: 'A monastic village at seven hundred metres with temples among the houses and a working religious life.' },
    { n: 'Baisui Palace',
      d: 'Holding the mummified body of a Ming monk, reached by cable car or a long stair.' },
    { n: 'The Tiantai summit',
      d: 'One thousand three hundred and six metres, with a temple at the top and a long stair up.' },
    { n: 'The pilgrims',
      d: 'This is a mountain in religious use, with people here for the dead rather than for the view.' },
    { n: 'Huacheng Temple',
      d: 'The oldest on the mountain, now also a museum of the mountain’s history.' }
  ],
  when: 'April to June and September to November. Dizang’s birthday in the seventh lunar month fills the mountain.',
  stay: 'Two days with a night on the mountain.',
  move: 'Rail to Chizhou or Huangshan, then a bus. Cable cars to Baisui and Tiantai; a lot of stairs either way.',
  eat: 'Temple vegetarian food, which is the proper thing to eat here, and Anhui dishes in the village.'
},

'ZHJ-wuzhen': {
  intro: [
    'Wuzhen is a canal town on the Grand Canal between Hangzhou and Suzhou, with a history of about thirteen hundred years as a trading and silk town, and it is now the most professionally managed of the water towns: divided into two ticketed scenic zones, East and West, with the residents largely relocated and the buildings restored or rebuilt.',
    'That is a real objection and worth knowing, but the management has also produced something that works. The West Scenic Zone is open at night with the canals lit, which no other water town does as well, and staying inside it means having the lanes largely to yourself after the day visitors leave, which is the single best thing about Wuzhen.',
    'The East Zone has the workshops and the museums: an indigo dyeing yard with lengths of cloth hung to dry on tall frames, a shadow puppet theatre, a distillery making rice wine, a bed museum and a folk customs house. The Mao Dun former residence belongs to the writer who was born here. Wuzhen also hosts a serious annual theatre festival in October and a world internet conference, which is an odd pairing but has funded a good deal of the restoration.'
  ],
  see: [
    { n: 'The West Zone at night',
      d: 'Canals lit and lanes nearly empty after the day visitors leave. The reason to stay inside the gate.' },
    { n: 'The indigo dyeing yard',
      d: 'Lengths of blue and white cloth hung on tall drying frames, in the East Zone, and still worked.' },
    { n: 'The rice wine distillery',
      d: 'Working, with jars in the yard and tasting, which is the best of the East Zone workshops.' },
    { n: 'The shadow puppet theatre',
      d: 'Short performances through the day in a small hall, which is a genuine local tradition.' },
    { n: 'The Mao Dun residence',
      d: 'The writer’s birthplace, preserved, with his study and the family courtyard.' },
    { n: 'The theatre festival',
      d: 'In October, serious international programming in venues through the town, which transforms the place.' }
  ],
  when: 'March to May and September to November. Stay overnight; the day-trip experience is much worse.',
  stay: 'A night inside the West Zone.',
  move: 'An hour from Hangzhou or Suzhou by bus. Two separate zone tickets or a combined one.',
  eat: 'Zhejiang canal food: braised pork, river shrimp, sauce-marinated duck and the local rice wine.'
},

'JXI-wuyuan': {
  intro: [
    'Wuyuan is a county in northeastern Jiangxi of Huizhou villages scattered through hills and terraced fields, and it is known for the rapeseed flowering in late March and early April, when the terraces round the villages turn yellow and the whole county fills with photographers.',
    'The villages are the real substance and are spread across the county rather than concentrated, which means a car or a scooter and a couple of days. Likeng has a stream running down the middle of the village with houses either side. Wangkou has the best Qing merchant architecture. Xiaoqi has a Ming village and ancient camphor trees. Jiangling is the terraced viewpoint for the rapeseed. Sixi and Yancun have ancestral halls and carved screens.',
    'Autumn brings the other season: Shicheng village under tall maples with mist in the mornings, and the red leaves in November. Huangling, a hillside village with terraces and rows of hanging red lanterns and drying chillies, is heavily developed with a cable car but is photogenic. The tickets are sold as a county-wide pass covering a dozen villages, which is the sensible purchase if you are staying more than a day.'
  ],
  see: [
    { n: 'The rapeseed',
      d: 'Late March to early April, terraces of yellow round the villages, with Jiangling the viewpoint.' },
    { n: 'Likeng',
      d: 'A village with a stream down the middle and houses on both banks, best early in the morning.' },
    { n: 'Wangkou',
      d: 'The best Qing merchant houses in the county, with carved screens and courtyards.' },
    { n: 'Shicheng in autumn',
      d: 'A village under tall maples with mist at dawn, which is the November equivalent of the rapeseed.' },
    { n: 'Xiaoqi',
      d: 'A Ming village with ancient camphor trees and less development than the main circuit.' },
    { n: 'The county pass',
      d: 'One ticket covering a dozen villages, which is what to buy for a stay of more than a day.' }
  ],
  when: 'Late March to early April for rapeseed, November for autumn colour. The flowering weeks are very busy.',
  stay: 'Two or three nights.',
  move: 'High-speed rail to Wuyuan. A car, scooter or local buses; the villages are spread across the county.',
  eat: 'Jiangxi and Huizhou food: steamed dishes, bamboo, cured meat and the local mandarin fish.'
},

'GDG-kaiping': {
  intro: [
    'The Kaiping diaolou are fortified multi-storey towers in the farmland of western Guangdong, about eighteen hundred of them surviving from a peak of over three thousand, built mostly between the 1900s and 1930s by emigrants who had made money in North America, Australia and Southeast Asia and sent it home.',
    'They were built because the Pearl River delta countryside was lawless, with banditry and kidnapping of the families of known overseas earners, and because the land floods. So the towers are defensive: thick walls, iron doors and shutters, gun ports, a projecting top floor with machicolations, and living space stacked vertically above a secure ground floor.',
    'The architecture is the fascinating part. The returning emigrants brought back images rather than training, so the towers are reinforced concrete with Greek columns, Byzantine domes, baroque pediments and Portuguese balconies assembled from pattern books and memory onto a Chinese defensive form. Zili village has a group of nine in rice fields. Majianglong has towers among bamboo. Ruishi Lou at Jinjiangli is nine storeys and the tallest. Li Garden is a 1930s villa and garden built by one family. The sites are spread over a wide area and need a car.'
  ],
  see: [
    { n: 'Zili village',
      d: 'Nine towers standing in rice fields, several open inside with original furniture. The best single group.' },
    { n: 'Ruishi Lou',
      d: 'At Jinjiangli, nine storeys and the tallest of the diaolou, with a Byzantine dome on top.' },
    { n: 'Majianglong',
      d: 'Towers standing among bamboo groves, which is a completely different setting from the rice fields.' },
    { n: 'The architectural borrowing',
      d: 'Greek columns, domes and baroque pediments assembled from pattern books onto Chinese defensive forms.' },
    { n: 'Li Garden',
      d: 'A 1930s villa and garden built by one emigrant family, with canals and pavilions.' },
    { n: 'The defensive detail',
      d: 'Iron shutters, gun ports and machicolated top floors, built against banditry and kidnapping.' }
  ],
  when: 'October to December and March to April. Summer is hot, humid and typhoon season.',
  stay: 'A full day, two if thorough.',
  move: 'Two hours from Guangzhou. A chartered car is close to necessary; the sites are spread widely.',
  eat: 'Cantonese food in Kaiping town, and the local soy sauce chicken and rice dishes.'
},

'GDG-shamian': {
  intro: [
    'Shamian Island is a sandbank in the Pearl River at Guangzhou that was the foreign concession from 1861, divided between Britain and France, and before that the only place foreign traders were allowed to live and do business. It is the most intact piece of colonial-era Guangzhou.',
    'Before the concession, this is where the Thirteen Factories of the Canton System stood, the foreign trading houses through which all European trade with China passed before the Opium Wars. The island as it now stands is mostly late nineteenth and early twentieth century: banks, consulates, churches and merchant houses along tree-lined streets, with no through traffic.',
    'Our Lady of Lourdes chapel and Christ Church are both here, as is the former British consulate and the White Swan hotel, which was the first joint-venture hotel in China and became known as the place where American families stayed while adopting Chinese children, which gave the island a particular character for two decades. It is a quiet walk of an hour or two, with cafes and a riverside promenade, and makes a good contrast with the rest of Guangzhou. Qingping market and the Thirteen Factories site are just across the bridge.'
  ],
  see: [
    { n: 'The colonial streets',
      d: 'Tree-lined and free of through traffic, with banks, consulates and merchant houses from the concession era.' },
    { n: 'Our Lady of Lourdes',
      d: 'A small French chapel from 1892, still in use, on the former French side of the island.' },
    { n: 'Christ Church',
      d: 'The Anglican church of the British concession, red brick, from 1865.' },
    { n: 'The White Swan hotel',
      d: 'The first joint-venture hotel in China, and for two decades the base for American adoptive families.' },
    { n: 'The riverside promenade',
      d: 'Along the Pearl River, used by locals for exercise in the early morning and evening.' },
    { n: 'The Thirteen Factories site',
      d: 'Across the bridge, where all European trade with China passed before the Opium Wars.' }
  ],
  when: 'October to December and March to April. Summer is hot and humid.',
  stay: 'Two hours.',
  move: 'Metro to Huangsha, then across the footbridge. Entirely on foot.',
  eat: 'Cafes on the island, and Qingping and the Liwan district across the bridge for Cantonese food.'
},

'GDG-chaozhou': {
  intro: [
    'Chaozhou in eastern Guangdong is the home of Teochew culture, which has its own language, its own opera and one of the most distinctive cuisines in China, and which spread with emigration to Thailand, Singapore and Malaysia, where Teochew communities are large and influential.',
    'The old city is walled in part, with the Guangji gate on the Han river and the Paifang Street, a kilometre of reconstructed memorial arches over a shopping street, which is heavily rebuilt but gives the scale. The Kaiyuan Temple from 738 is a large Tang-founded Buddhist complex. The Han Wen Gong temple across the river commemorates the Tang official Han Yu, who was exiled here and reformed the place in eight months.',
    'The Guangji bridge is the real thing: a Song bridge of 1171 combining fixed stone spans at both ends with a central section of eighteen wooden pontoon boats that are moved aside to let river traffic through, which makes it one of the earliest openable bridges anywhere. The food is the other reason: Teochew is about broths, braises, raw marinated shellfish, beef balls, oyster omelettes and a tea culture of gongfu brewing in tiny cups that is a social obligation here.'
  ],
  see: [
    { n: 'The Guangji bridge',
      d: 'From 1171, with stone spans at both ends and a central section of eighteen pontoon boats moved aside daily.' },
    { n: 'Kaiyuan Temple',
      d: 'Founded in 738, a large Tang complex still in use, in the middle of the old city.' },
    { n: 'Paifang Street',
      d: 'A kilometre of memorial arches over a shopping street, reconstructed but on the original pattern.' },
    { n: 'Teochew food',
      d: 'Broths, braises, raw marinated shellfish, beef balls and oyster omelettes. A cuisine of its own.' },
    { n: 'Gongfu tea',
      d: 'Brewed strong in tiny cups and shared, which here is a social obligation rather than a ceremony.' },
    { n: 'The Han Wen Gong temple',
      d: 'Across the river, to the Tang official exiled here who reformed the region in eight months.' }
  ],
  when: 'October to December and March to April. Summer is hot and typhoon-prone.',
  stay: 'Two nights.',
  move: 'High-speed rail to Chaoshan station then a bus. The old city is walkable.',
  eat: 'Teochew: beef hotpot, oyster omelette, braised goose, rice porridge with cold dishes, and gongfu tea.'
},

'GDG-danxiashan': {
  intro: [
    'Danxiashan in northern Guangdong is the type locality for danxia landform, the red sandstone and conglomerate relief that is named after it and occurs across southern China: cliffs, pillars and plateaus of iron-stained sandstone eroded into blocks with vertical faces and flat tops.',
    'The site is about three hundred square kilometres with three main areas. Changlaofeng is the highest at four hundred and nine metres with a plateau top and a long view over the whole formation. Yangyuanshi and Bazhai are the lower areas with the river. Jinshiyan has a temple on a cliff ledge.',
    'The two most photographed formations are a pillar and a cleft given anatomical names by the local tourist industry, which is slightly wearying but has made the park famous domestically. The better reasons to come are the morning cloud sea from Changlaofeng, the bamboo raft on the Jinjiang river through the gorge, and the walking, which is extensive and includes some long stair sections and cliff-edge paths. Shaoguan is the nearest city and the park is a day trip from Guangzhou by high-speed rail.'
  ],
  see: [
    { n: 'Changlaofeng',
      d: 'Four hundred and nine metres with a plateau top, which is the full view of the formation.' },
    { n: 'The dawn cloud sea',
      d: 'From the Changlaofeng top, with the red pillars standing out of the cloud. Stay nearby to catch it.' },
    { n: 'The Jinjiang raft',
      d: 'A bamboo raft down the river through the gorge, with the cliffs on both sides.' },
    { n: 'Jinshiyan',
      d: 'A temple built on a cliff ledge, reached by stairs cut into the rock.' },
    { n: 'The type locality',
      d: 'This is the place that gave danxia landform its name, and the formation is textbook clear here.' },
    { n: 'Yangyuanshi',
      d: 'The lower area with the famous named pillar, the river and easier walking.' }
  ],
  when: 'October to December and March to May. Summer is hot and wet; typhoon rain closes paths.',
  stay: 'A night at the park to get the dawn.',
  move: 'High-speed rail to Shaoguan then an hour by bus. Shuttles and a cable car inside the park.',
  eat: 'Shaoguan and the park villages for Hakka and Cantonese food, and the river fish.'
},

'HAI-sanya': {
  intro: [
    'Sanya is on the southern tip of Hainan island at eighteen degrees north, which puts it in the tropics, and it is China’s domestic beach resort: a string of bays with high-rise hotels, a duty-free mall that is one of the largest in the world, and winter temperatures in the mid twenties when Beijing is below freezing.',
    'The bays differ. Yalong Bay is the long white-sand one with the international hotels and the clearest water. Dadonghai is the older, more crowded and much cheaper bay close to the town. Haitang Bay is the newest and has the duty-free mall and the biggest resorts. Sanya Bay is the long city beach with a coconut-palm promenade.',
    'Expectations should be set honestly: this is a large, developed, Chinese domestic resort rather than a quiet tropical escape, it is extremely busy from December to February and at Spring Festival, and prices in that season are high. What it does well is warm sea in the northern winter, good seafood markets where you buy and have it cooked, and diving and snorkelling at Wuzhizhou island. Wanning and Shimei Bay up the east coast are where the surfing is and are much quieter.'
  ],
  see: [
    { n: 'Yalong Bay',
      d: 'The long white-sand bay with the clearest water and the international hotels.' },
    { n: 'The seafood markets',
      d: 'Buy at the stalls and have it cooked at an adjoining restaurant, which is the local way to eat here.' },
    { n: 'Wuzhizhou island',
      d: 'Twenty minutes offshore, with the best snorkelling and diving in the area.' },
    { n: 'The duty-free mall',
      d: 'At Haitang Bay, one of the largest in the world, and a significant reason many domestic visitors come.' },
    { n: 'Shimei Bay',
      d: 'Up the east coast at Wanning, where the surfing is, and far quieter than Sanya itself.' },
    { n: 'The winter climate',
      d: 'Mid twenties in January at eighteen degrees north, which is the whole basis of the place.' }
  ],
  when: 'November to April for the weather. Avoid Spring Festival entirely. May to October is hot, wet and typhoon season.',
  stay: 'Four or five nights.',
  move: 'Fly to Sanya, or the high-speed ring railway round Hainan. Taxis and buses between bays.',
  eat: 'Hainan seafood, Wenchang chicken, coconut rice, and the market-and-cook arrangement.'
},

'GDG-shenzhen': {
  intro: [
    'Shenzhen was a county of fishing and farming villages of about thirty thousand people when it was designated China’s first Special Economic Zone in 1980, and it is now a city of over seventeen million and the centre of global consumer electronics manufacturing and design. Nowhere else has grown like this, and the growth itself is the thing to see.',
    'The Huaqiangbei electronics market is the one unmissable site: several multi-storey buildings of stalls selling components, chips, tools, phone parts and finished devices, where prototypes can be sourced and assembled in a day, and which is the physical backbone of the hardware industry. It is overwhelming and genuinely unlike anything elsewhere.',
    'Beyond that the city is modern architecture, parks and food. The Ping An Finance Centre at five hundred and ninety-nine metres has an observation deck. OCT Loft is a converted factory complex of galleries and cafes, and the Design Society museum at Shekou is by Fumihiko Maki. Dafen village is where a large share of the world’s hand-painted oil reproductions are made, street after street of painters. The old Hakka walled villages at Dapeng and Hehu survive at the edges and are the one link to what was here before.'
  ],
  see: [
    { n: 'Huaqiangbei',
      d: 'Multi-storey markets of electronic components and phone parts, the backbone of the hardware industry.' },
    { n: 'Dafen village',
      d: 'Streets of painters producing hand-painted oil reproductions for export, which has to be seen.' },
    { n: 'OCT Loft',
      d: 'A converted factory complex of galleries, bookshops and cafes, and the best of the city’s culture district.' },
    { n: 'Dapeng Fortress',
      d: 'A Ming walled town on the eastern coast, which is the city’s one substantial piece of pre-1980 fabric.' },
    { n: 'Ping An Finance Centre',
      d: 'Five hundred and ninety-nine metres with an observation deck, for the scale of the growth.' },
    { n: 'The eastern beaches',
      d: 'Xichong and Dongchong past Dapeng, which most visitors do not realise the city has.' }
  ],
  when: 'October to December and March to April. Summer is hot, humid and typhoon season.',
  stay: 'Two nights.',
  move: 'A huge metro network, high-speed rail, an airport, and the crossings into Hong Kong.',
  eat: 'Everything, since the population came from everywhere: Cantonese, Teochew, Hunan, Sichuan and Hakka.'
},

'HEN-luoyang': {
  intro: [
    'Luoyang was the capital of thirteen dynasties over something like fifteen hundred years, including the Eastern Han, the Western Jin, the Northern Wei and the Tang in part, which makes it one of the most historically layered places in China, though a great deal of that history is below ground rather than standing.',
    'The Longmen grottoes, ten kilometres south, are the main site and are covered separately. In the city, the Luoyang Museum is good and holds material from the surrounding capital sites. The White Horse Temple, founded in 68 AD, is traditionally the first Buddhist temple in China and the point of entry of the religion, and now has Indian, Thai and Burmese halls built by those countries alongside the Chinese ones.',
    'The Sui and Tang city site has a reconstructed Mingtang and Tiantang, large and frankly speculative buildings over excavated foundations, which divide opinion. Luoyang is also the peony city: the flower was cultivated here from the Tang and the peony festival in mid-April is a major event with gardens across the city in bloom. The local food specialty is shuixi, a banquet of twenty-four soups and broths served in sequence.'
  ],
  see: [
    { n: 'The Longmen grottoes',
      d: 'Ten kilometres south, over a hundred thousand Buddhist figures in cliff caves. The main reason to come.' },
    { n: 'The White Horse Temple',
      d: 'Founded 68 AD, traditionally the first Buddhist temple in China, with modern Indian and Thai halls.' },
    { n: 'The Luoyang Museum',
      d: 'Material from the surrounding capital sites of thirteen dynasties, well displayed and free.' },
    { n: 'The peony festival',
      d: 'Mid-April, with gardens across the city in bloom, cultivated here since the Tang.' },
    { n: 'The Sui and Tang city site',
      d: 'Reconstructed Mingtang and Tiantang over excavated foundations, large and speculative.' },
    { n: 'Shuixi',
      d: 'A banquet of twenty-four soups served in sequence, which is the local culinary institution.' }
  ],
  when: 'April for the peonies, otherwise March to May and September to November.',
  stay: 'Two nights.',
  move: 'High-speed rail to Luoyang Longmen. Buses to the grottoes and the temple.',
  eat: 'Shuixi soup banquet, Luoyang beef soup for breakfast, and the Henan noodles.'
},

'HEN-kaifeng': {
  intro: [
    'Kaifeng was the capital of the Northern Song from 960 to 1127 and at that point was probably the largest city in the world, with perhaps a million people, a cash economy, night markets and the restaurant culture depicted in the painting Along the River During the Qingming Festival. Then the Jin took it, and the Yellow River flooded it repeatedly.',
    'That flooding is why there is so little left: the Song city lies under several metres of silt, with successive cities built on top of each other, and the archaeology is largely inaccessible. What stands is mostly Qing and later, plus the Iron Pagoda of 1049, a fifty-six-metre brick tower faced in glazed tiles that survived both floods and wars, and the Youguosi pagoda.',
    'The modern city has rebuilt a good deal in Song style, including the Millennium City Park, which is a theme park reconstruction of the Qingming scroll, and the night market on Gulou Square, which is the real thing and one of the best street food markets in China. Kaifeng also had a Jewish community from the Song period for about eight hundred years, and a handful of descendants and a few stelae remain, which is a genuinely unusual thread of Chinese history.'
  ],
  see: [
    { n: 'The Gulou night market',
      d: 'On the drum tower square, one of the best street food markets in China, open every evening.' },
    { n: 'The Iron Pagoda',
      d: 'From 1049, fifty-six metres of brick faced in glazed tiles, which survived every flood and war since.' },
    { n: 'Millennium City Park',
      d: 'A reconstruction of the Qingming scroll as a park, which is a theme park but an interesting one.' },
    { n: 'The Jewish history',
      d: 'A community from the Song for about eight hundred years, with stelae and a handful of descendants left.' },
    { n: 'Daxiangguo Temple',
      d: 'Founded in 555, the great Song imperial temple, rebuilt in the Qing, with a thousand-armed Guanyin.' },
    { n: 'The buried city',
      d: 'Song Kaifeng lies metres below under river silt, with later cities stacked on top of it.' }
  ],
  when: 'March to May and September to November. The chrysanthemum festival is in October.',
  stay: 'A night, which gets the night market.',
  move: 'Half an hour from Zhengzhou by high-speed rail. The old city is compact and walkable.',
  eat: 'The night market: guantangbao soup dumplings, peanut cake, almond tea and spiced lamb.'
},

'HEN-songshan': {
  intro: [
    'Songshan in Henan is the central mountain of the five sacred mountains of Chinese tradition, rising to one thousand four hundred and ninety-two metres, and it has the densest concentration of significant historical architecture of any Chinese mountain, which is why the UNESCO listing covers eight sites here.',
    'The Shaolin Temple on its northern flank is the famous one and is covered separately. The others are less visited and in some cases more important. The Songyue Pagoda of 523 is the oldest surviving brick pagoda in China, twelve-sided and forty metres high. The Zhongyue Temple is a large Taoist complex, one of the oldest in the country. The Songyang Academy was one of the four great Song academies.',
    'The Observatory at Dengfeng, built in 1276 by Guo Shoujing, is a brick and stone astronomical instrument that was used to measure the solar year to an accuracy of within half a minute, and nearby a Tang gnomon from 723 marks the point taken as the centre of the earth in Chinese cosmology. The walking on the Taishi and Shaoshi sections is good, with long stair routes and a plank path, and gets a fraction of the Shaolin crowd.'
  ],
  see: [
    { n: 'The Songyue Pagoda',
      d: 'From 523, twelve-sided and forty metres, the oldest surviving brick pagoda in China.' },
    { n: 'The Dengfeng Observatory',
      d: 'Built 1276, a brick instrument used to measure the solar year to within half a minute.' },
    { n: 'The Zhongyue Temple',
      d: 'A large and very old Taoist complex at the foot of the mountain, with Song iron guardian figures.' },
    { n: 'The Songyang Academy',
      d: 'One of the four great Song academies, with two cypresses said to be over four thousand years old.' },
    { n: 'The Shaoshi plank path',
      d: 'A cliff walkway on the western section, with the best walking and almost nobody on it.' },
    { n: 'Shaolin Temple',
      d: 'On the northern flank, the martial arts monastery, which is where almost all the visitors are.' }
  ],
  when: 'April to June and September to November. Summer is hot in the Henan plain.',
  stay: 'Two days to do more than Shaolin.',
  move: 'High-speed rail to Zhengzhou or Luoyang then a bus to Dengfeng. Taxis between the scattered sites.',
  eat: 'Dengfeng for Henan food: noodles, lamb soup and the local flatbreads.'
},

'HEN-guoliang': {
  intro: [
    'Guoliang is a village on a plateau in the Taihang mountains of northern Henan that had no road access at all until 1977, when thirteen villagers began cutting a tunnel through the cliff by hand with hammers and chisels. It took five years, several men died, and the result is the Guoliang tunnel: one thousand two hundred and fifty metres through solid rock with thirty-odd window openings cut to the void.',
    'Driving or walking it is the reason to come. The tunnel is about four metres wide and five high, unlit except by the windows, with a drop of several hundred metres outside them, and it climbs through a series of bends. Buses use it, which is alarming, and there are passing places but not many.',
    'The village at the top is a stone settlement on a ledge with the Taihang cliffs around it, and it has become a base for film crews and art students, with guesthouses and painters set up along the lanes. Walking routes go out along the cliff rim, down to the Red Dragon valley and up to viewpoints over the plateau. The wider Wanxian Shan and Nanping areas have similar cliff scenery and other hand-cut roads, of which the Taihang region has several.'
  ],
  see: [
    { n: 'The tunnel',
      d: 'One thousand two hundred and fifty metres cut by hand over five years, with windows onto the drop.' },
    { n: 'The village',
      d: 'Stone houses on a ledge in the cliffs, with guesthouses, painters and film crews.' },
    { n: 'The cliff rim walks',
      d: 'Out along the plateau edge with the Taihang drop below, which is the best walking here.' },
    { n: 'The Red Dragon valley',
      d: 'Down from the village, a gorge with pools and a waterfall, a half-day round trip.' },
    { n: 'The tunnel history',
      d: 'Thirteen villagers with hammers and chisels from 1977, and several deaths during the work.' },
    { n: 'The other hand-cut roads',
      d: 'The Taihang region has several, at Xiyagou and elsewhere, if the first one is not enough.' }
  ],
  when: 'April to June and September to November. Autumn colour in the Taihang is good.',
  stay: 'A night in the village.',
  move: 'Rail to Xinxiang then buses to Huixian and up. The last stretch goes through the tunnel itself.',
  eat: 'Village guesthouse food: Henan noodles, mountain vegetables and local pork.'
},

'BJS-798': {
  intro: [
    'The 798 Art District occupies a decommissioned military electronics factory complex in northeastern Beijing, built in the early 1950s to a design by East German architects, which is why the halls are Bauhaus-derived: sawtooth north-facing roof lights, long clear spans and curved concrete shells, all of which happen to make excellent gallery space.',
    'Artists began moving into the empty halls from around 2001 because the rent was nothing, and by the mid 2000s the district was the centre of the Chinese contemporary art market. Success then did what success does: rents rose, commercial galleries and brand pop-ups moved in, and many of the original studios moved out to Caochangdi and elsewhere.',
    'What remains is still worth half a day. The Ullens Center for Contemporary Art is the serious institution and programmes well. There are dozens of commercial galleries of widely varying quality, the Pace and Faurschou spaces, good bookshops, and Maoist slogans still painted on the roof trusses of some halls, which the artists deliberately kept. It is best treated as a district to wander with a couple of specific galleries in mind rather than as a single destination.'
  ],
  see: [
    { n: 'The Ullens Center',
      d: 'The serious institution here, with ambitious programming and the best exhibitions in the district.' },
    { n: 'The Bauhaus halls',
      d: 'East German design from the early 1950s, with sawtooth roof lights that happen to be ideal for galleries.' },
    { n: 'The painted slogans',
      d: 'Maoist text still on the roof trusses in several halls, kept deliberately when the artists moved in.' },
    { n: 'The commercial galleries',
      d: 'Dozens, of widely varying quality. Check what is on before coming rather than wandering in blind.' },
    { n: 'The bookshops',
      d: 'Several good art and design bookshops, which are among the best in Beijing.' },
    { n: 'Caochangdi',
      d: 'Twenty minutes away, where many of the serious studios went when 798 rents rose.' }
  ],
  when: 'All year. Most galleries closed Mondays. Spring and autumn for walking between halls.',
  stay: 'Half a day.',
  move: 'Metro to Wangjing South or a taxi. The district is on foot once there.',
  eat: 'Cafes and restaurants inside the district, which are overpriced but convenient.'
},

'BJS-jingshan': {
  intro: [
    'Jingshan is an artificial hill immediately north of the Forbidden City, forty-five metres high, built from the earth dug out of the palace moat in the early fifteenth century, and the Wanchun pavilion on top gives the view that explains the whole city: the Forbidden City laid out below on the central axis, with the hills of the Western Hills behind it on a clear day.',
    'It is the single best thing to do after the Forbidden City and almost nobody plans for it. The palace from the ground is a sequence of courtyards too large to comprehend; from here it reads as one composition of gold roofs on an axis, and the Beijing city plan becomes legible for the first time.',
    'The hill has five pavilions, one on the summit and four on the flanks, and the park around it is used heavily by locals: choirs, badminton, taichi and ballroom dancing in the mornings and evenings, which is worth as much as the view. The last Ming emperor hanged himself from a tree on the eastern slope in 1644 as the rebels entered the city, and the spot is marked. Beihai Park is immediately west and the two go together.'
  ],
  see: [
    { n: 'The Wanchun pavilion view',
      d: 'The Forbidden City from above on its axis, which is what makes the whole city plan legible.' },
    { n: 'The morning choirs',
      d: 'Local groups singing, dancing and exercising in the park, which is the real life of the place.' },
    { n: 'The Chongzhen tree',
      d: 'On the eastern slope, marking where the last Ming emperor hanged himself in 1644.' },
    { n: 'The sunset timing',
      d: 'Late afternoon, with the light along the roofs and the Western Hills visible behind on a clear day.' },
    { n: 'The five pavilions',
      d: 'One on the summit and four on the flanks, each with a different angle on the city.' },
    { n: 'Beihai Park',
      d: 'Immediately west, with a lake, a white stupa on an island and boats in summer.' }
  ],
  when: 'All year. Late afternoon. Spring and autumn for clear air, which is not guaranteed.',
  stay: 'An hour and a half.',
  move: 'Immediately north of the Forbidden City’s north gate. Cheap ticket and a short climb.',
  eat: 'The hutongs north and east, or the Houhai lakes, which are a short walk.'
},

'BJS-nanluoguxiang': {
  intro: [
    'Nanluoguxiang is a hutong lane of about eight hundred metres running north to south in the Dongcheng district, laid out in the Yuan dynasty, and it is the most commercially developed hutong in Beijing: a continuous strip of souvenir shops, snack stalls and chains, extremely crowded at weekends.',
    'The lane itself is not the reason to come any more. The eight hutongs running east and west off it on each side are, and they are a few metres from the crowd and almost empty: grey brick courtyard walls, red doors with stone drum plinths, bicycles, cabbage stacked for winter, and people living ordinary lives in a very old street pattern.',
    'The specific things worth finding are on those side lanes: the Mao’er hutong with the former residence of Wan Rong, the last empress; Ju’er hutong with a courtyard housing experiment by the architect Wu Liangyong; and several siheyuan gateways with intact carved screens. The Drum and Bell Towers are at the northern end and the Houhai lakes just west. Go on a weekday morning and stay off the main lane and it is one of the better walks in Beijing.'
  ],
  see: [
    { n: 'The side hutongs',
      d: 'Eight lanes east and west off the main one, nearly empty, with ordinary courtyard life going on.' },
    { n: 'Mao’er hutong',
      d: 'With the former residence of Wan Rong, the last empress, and several intact courtyard gateways.' },
    { n: 'Ju’er hutong',
      d: 'With Wu Liangyong’s courtyard housing experiment, which tried to modernise the siheyuan form.' },
    { n: 'The gateway details',
      d: 'Stone drum plinths, carved lintels and door ranks, which encoded the owner’s status.' },
    { n: 'The Drum and Bell Towers',
      d: 'At the northern end, climbable, with a view over grey hutong roofs.' },
    { n: 'A weekday morning',
      d: 'The main lane is unbearable at weekends and tolerable early on a weekday.' }
  ],
  when: 'All year. Weekday mornings. Winter has the cabbage stacks and the coal deliveries.',
  stay: 'Two hours.',
  move: 'Metro to Nanluoguxiang. Entirely on foot, and best on a hired bicycle.',
  eat: 'Skip the main lane stalls. The side hutongs and the Drum Tower area have the real noodle and jianbing shops.'
},

'BJS-ming-tombs': {
  intro: [
    'The Ming Tombs are the burial complex of thirteen of the sixteen Ming emperors, spread across a valley north of Beijing chosen for its geomancy, with a seven-kilometre Spirit Way leading into it past stone animals and officials, and each tomb set against the hills at the head of its own spur.',
    'Three are open. Changling, the tomb of the Yongle emperor who built the Forbidden City, is the largest and has the great Hall of Eminent Favour standing on its original platform with thirty-two nanmu wood columns, each a single trunk. Dingling, the tomb of the Wanli emperor, is the only one excavated, in 1956, and the underground chamber can be entered, which is the main draw. Zhaoling is the smallest and quietest.',
    'The excavation of Dingling is a cautionary story: the dig was poorly prepared, silk and lacquer disintegrated on exposure, and the bodies and much of the remaining material were destroyed during the Cultural Revolution, after which the state stopped opening imperial tombs. The Spirit Way is the best part of a visit and is often skipped by tours, which drive straight to Dingling. It pairs with the Great Wall at Badaling or Mutianyu in one day.'
  ],
  see: [
    { n: 'The Spirit Way',
      d: 'Seven kilometres of approach with stone elephants, camels, officials and a marble archway. Often skipped.' },
    { n: 'Changling',
      d: 'The Yongle emperor’s tomb, with the Hall of Eminent Favour on thirty-two single-trunk nanmu columns.' },
    { n: 'Dingling’s underground chamber',
      d: 'The only excavated imperial Ming tomb, enterable, with the stone thrones and coffin platforms.' },
    { n: 'The excavation story',
      d: 'The 1956 dig destroyed much of what it found, after which no further imperial tombs were opened.' },
    { n: 'Zhaoling',
      d: 'The smallest of the three open tombs and much the quietest.' },
    { n: 'The valley siting',
      d: 'Each tomb at the head of its own spur with hills behind, which is the geomantic logic of the whole complex.' }
  ],
  when: 'April to June and September to November.',
  stay: 'Half a day.',
  move: 'Metro Changping line then a bus, or a chartered car. Usually combined with the Great Wall.',
  eat: 'Restaurants at Changling and in Changping. Nothing notable.'
},

'BJS-fragrant-hills': {
  intro: [
    'The Fragrant Hills, Xiangshan, are a forested park in the Western Hills on the edge of Beijing, a former imperial garden from the twelfth century onward, rising to Incense Burner Peak at five hundred and seventy-five metres, and the reason most people come is the autumn colour.',
    'The smoke trees here turn a deep red in late October and early November and the hillsides change completely, which has made the park a Beijing institution: on autumn weekends it is genuinely overwhelmed, with queues for the cable car and the paths full. Going on a weekday, early, in the shoulder of the season is the only sane approach.',
    'Beyond the leaves, the park holds the Biyun Temple with a Hall of Arhats containing five hundred wooden figures, the Shuangqing Villa where Mao lived briefly in 1949, and the Glazed Tile Pagoda. The walk up to the peak takes about an hour and a half on stone paths and is a real climb; the cable car cuts it. The Beijing Botanical Garden and the Temple of the Sleeping Buddha are next door, and the Badachu temples are a few kilometres south.'
  ],
  see: [
    { n: 'The autumn smoke trees',
      d: 'Deep red in late October and early November across the whole hillside. The reason the park is famous.' },
    { n: 'Incense Burner Peak',
      d: 'Five hundred and seventy-five metres, an hour and a half up on stone paths or a cable car.' },
    { n: 'The Biyun Temple',
      d: 'With a Hall of Arhats holding five hundred carved wooden figures, which is the best single building here.' },
    { n: 'Shuangqing Villa',
      d: 'Where Mao lived for several months in 1949 before moving into the city.' },
    { n: 'The Botanical Garden',
      d: 'Next door, with the Temple of the Sleeping Buddha and a large conservatory.' },
    { n: 'Going on a weekday',
      d: 'Autumn weekends here are among the most crowded days out in Beijing.' }
  ],
  when: 'Late October to early November for the colour, on a weekday. April to June for walking without crowds.',
  stay: 'Half a day.',
  move: 'Metro Xijiao line to Xiangshan, then a short walk. Cable car inside the park.',
  eat: 'Restaurants at the gates. Nothing worth planning around.'
},

'BJS-dashilan': {
  intro: [
    'Dashilan is a commercial lane just south of Qianmen that was the main shopping street of Qing Beijing, with businesses here going back to the Ming, several of which are still trading: Tongrentang the pharmacy from 1669, Neiliansheng the shoemaker from 1853, Ruifuxiang the silk merchant from 1893, and Zhangyiyuan for tea.',
    'The area was comprehensively redeveloped from 2005, and Qianmen Street itself north of it is a reconstructed pedestrian avenue of pastiche shopfronts that reads as a film set, which divides opinion sharply. The old brands have been preserved in it, so the shops are real even where the buildings are new.',
    'The interest is in the lanes behind: Yangmeizhu Xiejie, a diagonal lane with small bookshops, cafes and architecture studios in old shopfronts, which is the best of the redevelopment, and the hutongs south and west, which are run down and genuine. The Zhengyici Theatre, a Qing wooden opera house, still stages Peking opera. Liulichang, the antiquarian book and brush street, is a few minutes west. Qianmen is a fifteen-minute walk from Tiananmen.'
  ],
  see: [
    { n: 'The old firms',
      d: 'Tongrentang from 1669, Neiliansheng from 1853 and Ruifuxiang from 1893, all still trading.' },
    { n: 'Yangmeizhu Xiejie',
      d: 'A diagonal lane of bookshops, cafes and design studios in old shopfronts. The best part of the area.' },
    { n: 'Liulichang',
      d: 'The antiquarian book, brush and seal street, a few minutes west, quiet and genuinely interesting.' },
    { n: 'The Zhengyici Theatre',
      d: 'A Qing timber opera house still staging Peking opera, which very few survive to do.' },
    { n: 'The hutongs behind',
      d: 'South and west of the main lane, run down and undeveloped, which is where the old fabric is.' },
    { n: 'Qianmen Street',
      d: 'The reconstructed avenue to the north, a pastiche that is worth seeing to form your own opinion.' }
  ],
  when: 'All year. Mornings are quieter than afternoons.',
  stay: 'Two or three hours.',
  move: 'Metro to Qianmen, a short walk from Tiananmen Square. All on foot.',
  eat: 'Old Beijing food: baodu, douzhi for the brave, roast duck at the old houses and jianbing from stalls.'
},

'SXI-datong': {
  intro: [
    'Datong in northern Shanxi was the capital of the Northern Wei from 398 to 494 and later a Liao and Jin frontier city, which is why there is so much early Buddhist architecture here, and it was then a coal city for most of the twentieth century, which is why it was until recently a grim one.',
    'From 2008 the city rebuilt its entire Ming wall and a large part of the old city in historical style, demolishing a great deal in the process, which is one of the most drastic urban heritage projects in China and is extremely controversial. What exists now is a walled old city with reconstructed streets around a core of genuinely old temples.',
    'Those temples are the point. The Huayan Temple has a Liao hall of 1038 with original clay bodhisattvas, including one with hands together and a slight smile that is among the finest Buddhist sculptures in China. The Shanhua Temple has Jin halls and figures. The Nine Dragon Screen is a Ming glazed-tile wall. Datong is the base for the Yungang grottoes, the Hanging Temple and the Yingxian pagoda, which are the three reasons most people come.'
  ],
  see: [
    { n: 'The Huayan Temple',
      d: 'A Liao hall of 1038 with original clay bodhisattvas, among the finest Buddhist sculpture in China.' },
    { n: 'The Shanhua Temple',
      d: 'Jin dynasty halls with original figures, smaller and quieter than Huayan.' },
    { n: 'The Nine Dragon Screen',
      d: 'A Ming glazed-tile wall from a prince’s palace, forty-five metres long and in good condition.' },
    { n: 'The rebuilt old city',
      d: 'A whole walled quarter reconstructed from 2008, which is controversial and worth seeing to judge.' },
    { n: 'The Datong Museum',
      d: 'Good on the Northern Wei and the frontier, in a strong modern building.' },
    { n: 'The three sites around',
      d: 'Yungang, the Hanging Temple and the Yingxian pagoda, which is why the city is a base at all.' }
  ],
  when: 'May to June and September to October. Winters are severe; the city is at a thousand metres on the loess plateau.',
  stay: 'Two nights.',
  move: 'High-speed rail from Beijing, under two hours. Chartered cars for the surrounding sites.',
  eat: 'Shanxi noodles in many forms, knife-shaved and oat, plus the vinegar that Shanxi is known for.'
},

'SHX-wild-goose': {
  intro: [
    'The Big Wild Goose Pagoda in Xi’an was built in 652 to house the Buddhist scriptures that the monk Xuanzang brought back from a seventeen-year overland journey to India, and he translated them in the temple below it. It is one of the central objects of Chinese Buddhism.',
    'Xuanzang’s journey is the story worth knowing: he left without permission in 629, crossed Central Asia, studied at Nalanda for years, and returned in 645 with six hundred and fifty-seven texts, which he and a team then translated over nineteen years. His travel account is a primary source for the history of seventh-century India and Central Asia, and the novel Journey to the West is a fantastical version of the same trip.',
    'The pagoda is sixty-four metres and seven storeys, square and plain brick in the Tang manner, and it leans slightly. It is climbable by internal stairs with city views from the top. The Da Ci’en Temple around it is active. The square north of the pagoda has a large fountain show in the evenings that is popular with local families, and the Tang Paradise park nearby is a large and rather overdone reconstruction. The Small Wild Goose Pagoda, older and quieter, is across the city and gets almost no visitors.'
  ],
  see: [
    { n: 'The pagoda',
      d: 'Sixty-four metres and seven storeys of plain Tang brick from 652, climbable, and leaning slightly.' },
    { n: 'Xuanzang’s story',
      d: 'A seventeen-year overland journey to India and back with six hundred and fifty-seven texts.' },
    { n: 'Da Ci’en Temple',
      d: 'The active temple round the pagoda, where the translation work was done.' },
    { n: 'The evening fountain',
      d: 'On the north square, large and popular with local families, and free.' },
    { n: 'The Small Wild Goose Pagoda',
      d: 'Across the city, older, leaning more, and with almost nobody there.' },
    { n: 'The Tang Paradise',
      d: 'A large reconstructed Tang park nearby, overdone but lit well at night.' }
  ],
  when: 'April to May and September to October. Evenings for the fountain and the lit pagoda.',
  stay: 'Two hours.',
  move: 'Metro line 3 or 4 to Dayanta. The Shaanxi History Museum is a short walk.',
  eat: 'The pagoda district has many restaurants. The Muslim Quarter is a better meal if you can get there.'
},

'SHX-famen': {
  intro: [
    'Famen Temple, a hundred and twenty kilometres west of Xi’an, was an important Tang imperial temple, and in 1981 its pagoda partially collapsed in rain, which led to the discovery in 1987 of a sealed underground crypt that had been closed since 874 and never looted.',
    'What was in it is extraordinary: four reliquaries nested inside each other containing what is held to be a finger bone of the Buddha, one of the only such relics with a documented imperial provenance, together with over two thousand Tang objects placed as offerings, including gold and silver vessels, a complete set of tea-making implements, Byzantine and Islamic glass, and secret-colour Yue ware porcelain that had been known only from literary references until these pieces appeared.',
    'The museum holding the finds is the real reason to come and is one of the best Tang collections anywhere. A very large new temple complex was then built beside the old one in 2009, with a vast processional avenue and a gilded hall, which is architecturally overbearing and divides visitors, but the historic temple and the museum are intact behind it. The relic is displayed to the public only on certain days.'
  ],
  see: [
    { n: 'The crypt finds',
      d: 'Over two thousand Tang objects sealed in 874 and never looted, in the museum beside the temple.' },
    { n: 'The secret-colour Yue ware',
      d: 'Porcelain known only from literary references until these pieces were found, which settled a long argument.' },
    { n: 'The nested reliquaries',
      d: 'Four caskets inside each other, gold, silver, jade and sandalwood, holding the finger relic.' },
    { n: 'The Tang gold and silver',
      d: 'Vessels and a complete tea-making set, imperial-quality work and the best such group anywhere.' },
    { n: 'The old pagoda and temple',
      d: 'Behind the new complex, rebuilt after the 1981 collapse, with the crypt beneath it.' },
    { n: 'The 2009 complex',
      d: 'An enormous new processional avenue and gilded hall, which is overbearing but part of the visit.' }
  ],
  when: 'April to May and September to October. The relic is displayed only on certain days; check before going.',
  stay: 'Half a day.',
  move: 'Two hours west of Xi’an by bus or chartered car, often combined with the Qianling tombs.',
  eat: 'Basic restaurants at the site. Better back in Xi’an or in Baoji.'
},

'GSU-maijishan': {
  intro: [
    'Maijishan, the haystack mountain, near Tianshui in southeastern Gansu, is a red sandstone butte with a hundred and ninety-four caves cut into its vertical faces from the fourth century onward, reached by walkways and stairs bolted up the cliff, and it holds over seven thousand sculptures.',
    'What makes it different from Mogao or Yungang is the medium and the position. The sandstone is too soft for fine carving, so most of the figures are modelled in clay over wooden or stone armatures, which produces a softer and more human quality, and the caves are stacked up a cliff face eighty metres high so that the visit is a climb up external stairways with a drop below.',
    'The sculpture spans the Northern Wei to the Qing with the early work the best: Cave 133 holds the Smiling Buddha, a small Northern Wei figure that is one of the most reproduced images in Chinese art history, and Cave 4, the Upper Seven Buddhas, is a Northern Zhou terrace of large niches high on the face. The Eastern Cliff Great Buddha is fifteen metres of relief. Several of the best caves need a supplementary ticket and a guide with a key, which is worth arranging.'
  ],
  see: [
    { n: 'The Smiling Buddha',
      d: 'In Cave 133, a small Northern Wei figure that is among the most reproduced images in Chinese art.' },
    { n: 'The Upper Seven Buddhas',
      d: 'Cave 4, a Northern Zhou terrace of large niches high on the cliff face.' },
    { n: 'The clay modelling',
      d: 'Figures modelled over armatures rather than carved, because the sandstone is too soft, which softens them.' },
    { n: 'The cliff walkways',
      d: 'Stairs and galleries bolted up an eighty-metre face, which is how the whole site is visited.' },
    { n: 'The Eastern Cliff Great Buddha',
      d: 'Fifteen metres of relief on the outer face, visible from the approach.' },
    { n: 'The locked caves',
      d: 'Several of the best need a supplementary ticket and a guide with a key. Worth arranging in advance.' }
  ],
  when: 'May to October. The site closes paths in heavy rain, which is common in summer here.',
  stay: 'Half a day.',
  move: 'High-speed rail to Tianshui, then an hour by bus or taxi to the gate and a shuttle.',
  eat: 'Tianshui for Gansu noodles and the local guagua, a buckwheat jelly dish.'
},

'GSU-yumen': {
  intro: [
    'The Jade Gate, Yumenguan, is a square mud-brick fort in the desert northwest of Dunhuang that was the western gate of Han China, the point where the Silk Road left the empire, and where jade coming east from Khotan entered it, which is where the name comes from.',
    'What survives is a single hollow block of rammed earth about ten metres high standing in gravel desert with nothing around it, plus stretches of Han-period wall running west, built of layered reed bundles and mud, which is older than any of the Ming Great Wall and is in places two thousand years old. There are also beacon towers and the ruins of a granary.',
    'The second half of the trip is the Yadan national geopark, about eighty kilometres further on, where wind erosion has cut a lake bed into hundreds of isolated clay ridges and towers across a huge flat plain, which is shown on a shuttle bus route with several stops. Sunset there is the thing to time for. The whole outing is a long day from Dunhuang, mostly driving, through genuine desert with no services, and is best done with a car or a tour rather than independently.'
  ],
  see: [
    { n: 'The Yumenguan fort',
      d: 'A hollow rammed-earth block ten metres high in gravel desert, the western gate of Han China.' },
    { n: 'The Han wall',
      d: 'Stretches of two-thousand-year-old wall of layered reed and mud, older than any Ming construction.' },
    { n: 'The Yadan geopark',
      d: 'Hundreds of wind-carved clay ridges and towers across a dry lake bed, seen on a shuttle route.' },
    { n: 'Sunset at Yadan',
      d: 'When the clay takes colour and the formations throw long shadows. Worth timing the day for.' },
    { n: 'The beacon towers',
      d: 'Along the old wall line, part of the signal system that ran back to the capital.' },
    { n: 'The emptiness',
      d: 'Gravel desert with no services for a hundred kilometres, which is the condition the frontier was held in.' }
  ],
  when: 'May to June and September to October. Summer heat is extreme and winter very cold with wind.',
  stay: 'A full day from Dunhuang.',
  move: 'A chartered car or tour from Dunhuang, several hours of driving. Shuttle buses inside Yadan.',
  eat: 'Carry food and water. There is almost nothing out there. Dunhuang night market afterward.'
},

'XJG-turpan': {
  intro: [
    'Turpan sits in a depression a hundred and fifty-four metres below sea level, the second lowest point on earth after the Dead Sea, and it is the hottest place in China, with summer temperatures regularly over forty-five and a record above forty-nine. It is also, because of that heat and the meltwater from the Tianshan, the great grape oasis of Central Asia.',
    'The water comes through karez, underground channels dug from the mountain gravel beds to the fields, some of them tens of kilometres long with vertical access shafts every twenty metres, hand-dug over centuries and still functioning, which is an engineering system of the same order as Dujiangyan. A museum site lets you walk into one.',
    'The historical sites round the town are substantial. Jiaohe and Gaochang are ruined cities, the Bezeklik caves hold Buddhist murals damaged by both iconoclasm and European collectors, the Astana tombs have Tang burials, and the Emin minaret of 1777 is a tapering brick tower of Central Asian rather than Chinese form. The Flaming Mountains, red sandstone ridges that shimmer in the heat, run along the north. Everything here is better done early in the morning or in the evening.'
  ],
  see: [
    { n: 'The karez channels',
      d: 'Underground water tunnels dug from the mountain gravel, tens of kilometres long, still working.' },
    { n: 'The Emin minaret',
      d: 'From 1777, a tapering brick tower with patterned courses, Central Asian rather than Chinese in form.' },
    { n: 'The grape valley',
      d: 'Vine trellises over the lanes and drying houses of pierced brick, with the harvest in August and September.' },
    { n: 'The Flaming Mountains',
      d: 'Red sandstone ridges along the north that shimmer in the heat, from the Journey to the West episode.' },
    { n: 'The Bezeklik caves',
      d: 'Buddhist murals in a cliff gorge, damaged by iconoclasm and by early European collectors.' },
    { n: 'The depression',
      d: 'A hundred and fifty-four metres below sea level, the hottest place in China and the second lowest on earth.' }
  ],
  when: 'April to May and September to October. The grape harvest is late August to September. Summer is dangerous heat.',
  stay: 'Two nights.',
  move: 'High-speed rail from Urumqi, about an hour. A chartered car for the scattered sites.',
  eat: 'Uyghur food, laghman and kebabs, and the grapes and raisins, which are the best in China.'
},

'XJG-jiaohe': {
  intro: [
    'Jiaohe is a ruined city on a leaf-shaped plateau between two river gorges west of Turpan, occupied from about the second century BC as the capital of the Jushi kingdom and abandoned in the fourteenth century after Mongol campaigns. It is one of the best-preserved ancient cities in Central Asia.',
    'The remarkable thing is the construction method. Instead of building up, the inhabitants dug down: streets, courtyards, rooms, wells and a large Buddhist monastery were cut out of the loess plateau itself, so the city is subtractive architecture, carved rather than assembled. The extreme dryness of the Turpan depression is why it survives at the height it does.',
    'The site runs about one thousand six hundred and fifty metres long by three hundred wide, with a main street, a residential quarter, a government district, a monastery complex with a central stupa and a hundred small stupas round it, and a cemetery. Walking it takes two hours on marked routes. There is no shade and no water on the plateau, and in summer the ground temperature here is brutal, so early morning is the only sensible time. Gaochang, the other ruined city, is a short drive away and is larger but less intact.'
  ],
  see: [
    { n: 'The carved construction',
      d: 'Streets, rooms and wells dug down into the loess plateau rather than built up on it.' },
    { n: 'The monastery complex',
      d: 'With a central stupa and a hundred smaller ones around it, at the northern end of the main street.' },
    { n: 'The main street',
      d: 'A deep sunken avenue running the length of the plateau with walls on both sides.' },
    { n: 'The gorge setting',
      d: 'Two river valleys meeting round a leaf-shaped plateau, which is a natural fortification.' },
    { n: 'Early morning',
      d: 'No shade and no water on the plateau, and the summer ground heat is genuinely dangerous.' },
    { n: 'Gaochang',
      d: 'The other ruined city nearby, larger but less intact, usually visited on the same day.' }
  ],
  when: 'April to May and September to October. Early morning in any season.',
  stay: 'Two hours.',
  move: 'Ten kilometres west of Turpan by taxi or chartered car. Flat walking on the plateau.',
  eat: 'Nothing on site. Turpan for Uyghur food.'
},

'XJG-id-kah': {
  intro: [
    'The Id Kah mosque on the central square of Kashgar was founded in 1442 and is the largest mosque in China, with a courtyard and prayer halls that can hold several thousand, and it is the religious centre of the Uyghur population of southern Xinjiang.',
    'The architecture is Central Asian rather than Chinese: a yellow-tiled portal with flanking minarets, a wide courtyard with poplars, and long low prayer halls with painted wooden ceilings on carved columns, which feels much closer to Bukhara than to anywhere in eastern China.',
    'It functions as a working mosque and the surrounding square is the civic centre of the city, busiest in the late afternoon. Visitors can enter outside prayer times with modest dress, shoes off in the halls, and women should cover their heads. Photography inside the prayer halls is restricted. Religious practice in Xinjiang is tightly regulated and the security presence around the mosque and the square is heavy, which is part of what a visitor sees and is worth understanding before coming.'
  ],
  see: [
    { n: 'The portal',
      d: 'Yellow tile with flanking minarets, which is Central Asian rather than Chinese in form.' },
    { n: 'The prayer halls',
      d: 'Long and low with painted wooden ceilings on carved columns, more Bukhara than Beijing.' },
    { n: 'The courtyard',
      d: 'Wide, with poplars and a pool, used for overflow prayer on Fridays and at Eid.' },
    { n: 'The square outside',
      d: 'The civic centre of Kashgar, busiest in the late afternoon and early evening.' },
    { n: 'The visiting rules',
      d: 'Outside prayer times, modest dress, shoes off, heads covered, and limited photography inside.' },
    { n: 'The old city',
      d: 'Behind the mosque, largely state-rebuilt, with craft lanes and tea houses.' }
  ],
  when: 'May to June and September to October. Avoid prayer times and be aware of Ramadan and Eid.',
  stay: 'An hour.',
  move: 'On the central square of Kashgar, walkable from everywhere in the old city.',
  eat: 'Tea houses on the square, and the bread and kebab stalls on the lanes behind.'
},

'XJG-kashgar-bazaar': {
  intro: [
    'The Sunday bazaar at Kashgar is two separate markets and people often go to the wrong one. The Grand Bazaar in the city is a permanent covered market selling carpets, hats, instruments, knives, spices and textiles, open every day and busiest on Sunday. The livestock market, Mal Bazaar, is outside the city on the eastern edge and runs on Sunday only, and it is the one worth planning a trip around.',
    'The livestock market is a working trade. Uyghur and Kyrgyz farmers bring sheep, goats, cattle, donkeys, horses and the occasional camel in by truck and on foot from before dawn, and the day is spent in inspection, haggling by hand gestures, and the handshake that closes a deal. Animals are tested by being trotted up and down a lane. There is slaughter and butchery on site and stalls cooking what has just been killed.',
    'It is loud, dusty and entirely unselfconscious, and foreign visitors are not a factor in it. Go early, by seven or eight, and be prepared to be in the way of large animals. The food stalls do laghman, samsa baked in tandoor ovens and whole sheep’s heads, and the tea is served from samovars. Dress plainly, ask before photographing people, and expect the market to feel more like Central Asia than like China.'
  ],
  see: [
    { n: 'The livestock market',
      d: 'Sunday only, outside the city, with sheep, cattle and horses traded by Uyghur and Kyrgyz farmers.' },
    { n: 'The haggling',
      d: 'By hand gesture and handshake, with animals trotted up a lane for inspection.' },
    { n: 'The food stalls',
      d: 'Laghman, tandoor samsa and sheep’s head, cooked beside the pens with tea from samovars.' },
    { n: 'The Grand Bazaar',
      d: 'In the city, permanent and covered, with carpets, hats, knives and instruments. Open daily.' },
    { n: 'Going early',
      d: 'Seven or eight in the morning, when the trade is at its height and before the heat.' },
    { n: 'The instrument makers',
      d: 'In the city bazaar and the craft lanes, making rawap and dutar by hand to order.' }
  ],
  when: 'Sundays, year round. May to June and September to October for comfortable weather.',
  stay: 'A morning.',
  move: 'Taxi to the livestock market on the eastern edge. The Grand Bazaar is walkable from the centre.',
  eat: 'At the stalls. Laghman, samsa and kebabs, cooked and eaten on the spot.'
},

'HLJ-harbin': {
  intro: [
    'Harbin exists because of a railway. The Russians built it from 1898 as the administrative centre of the Chinese Eastern Railway, a shortcut for the Trans-Siberian across Manchuria, and the city they laid out has arcaded streets, a Russian Orthodox cathedral and an architecture that looks like nowhere else in China.',
    'St Sophia, finished in 1932, is a brick Orthodox church with a green onion dome, now a museum of the city’s architecture, and it is the landmark. Central Street, Zhongyang Dajie, is one and a half kilometres of cobbles and early twentieth-century shopfronts running down to the Songhua river. A large Jewish community lived here, up to twenty thousand at its peak, refugees from the Russian empire, and the synagogue and Jewish school buildings survive with a good museum in the main synagogue.',
    'Winter is what Harbin is for, with the ice festival from late December, and the cold is severe: minus nineteen average in January. Summer is pleasant and almost nobody visits. The darker history is at Unit 731 on the southern edge, the site of the Japanese biological warfare programme that conducted human experiments here from 1935 to 1945, now a museum in a building designed for the purpose, which is a serious and difficult visit.'
  ],
  see: [
    { n: 'St Sophia',
      d: 'A 1932 Orthodox brick church with a green dome, now a museum of the city’s architecture.' },
    { n: 'Central Street',
      d: 'One and a half kilometres of cobbles and early twentieth-century shopfronts down to the river.' },
    { n: 'The Jewish quarter',
      d: 'The main synagogue, now a good museum, and the school buildings from a community of up to twenty thousand.' },
    { n: 'Unit 731',
      d: 'The Japanese biological warfare site on the southern edge, now a museum. A difficult and important visit.' },
    { n: 'The ice festival',
      d: 'From late December, with Ice and Snow World and the Sun Island snow sculptures.' },
    { n: 'The Songhua river',
      d: 'Frozen hard in winter and walked on, with ice cutting for the festival in December.' }
  ],
  when: 'January for the ice, with minus nineteen average. June to September is mild and nearly empty of visitors.',
  stay: 'Three nights in winter.',
  move: 'Airport and high-speed rail, eight hours from Beijing. Metro and taxis; walking far outside is not viable in January.',
  eat: 'Guobaorou, red sausage, Russian bread and kvass, and the local dumplings.'
},

'JIL-rime': {
  intro: [
    'The Songhua river rime at Jilin city is a winter phenomenon produced by a dam. Water released from the Fengman reservoir upstream stays above freezing, so the river does not ice over, and the vapour rising off it freezes onto the trees along a stretch of bank, coating every twig in white crystal needles sometimes several centimetres long.',
    'It happens on perhaps sixty or seventy mornings a year, between December and February, when the air is cold enough, the humidity high and the wind calm, and it burns off by mid-morning once the sun is on it. So this is a dawn activity: out before sunrise, on the bank, in temperatures around minus twenty.',
    'The best stretch is Wusong Island, about forty kilometres downstream from the city, where the trees are denser and the formations heaviest, and local guesthouses there will wake you and drive you to the bank. The city embankment also gets it and is easier if you are not staying out. Jilin also has Beidahu, one of the better ski areas in China, forty minutes away, and the two are usually combined into one winter trip.'
  ],
  see: [
    { n: 'Wusong Island',
      d: 'Forty kilometres downstream, with the densest trees and the heaviest rime formations.' },
    { n: 'The dawn window',
      d: 'Out before sunrise; the rime burns off within a couple of hours of the sun reaching it.' },
    { n: 'The city embankment',
      d: 'Gets the rime too and is much easier to reach if you are staying in Jilin itself.' },
    { n: 'The cause',
      d: 'Warm water released from the Fengman dam keeps the river open, and the vapour freezes onto the trees.' },
    { n: 'The conditions',
      d: 'Cold, humid and still. It happens on perhaps sixty mornings a year, so allow several days.' },
    { n: 'Beidahu',
      d: 'Forty minutes away, one of the better ski areas in China, usually combined with this.' }
  ],
  when: 'Late December to February, on cold still mornings. Allow three or four days to catch a good one.',
  stay: 'Two or three nights, ideally at Wusong Island.',
  move: 'High-speed rail to Jilin. Guesthouses at Wusong Island arrange the dawn transfer.',
  eat: 'Northeastern food: stewed dishes, pickled cabbage, and the Jilin river fish.'
},

'JIL-beidahu': {
  intro: [
    'Beidahu is a ski resort in the hills south of Jilin city, built for the 2007 Asian Winter Games, and it has the largest vertical drop of any resort in China at about eight hundred and seventy metres, with around thirty runs and a decent spread of difficulty.',
    'Chinese skiing is young and the market is dominated by first-timers, which shapes the experience: the lower slopes are crowded with beginners, the lift queues can be long at weekends and in the Spring Festival period, and etiquette on the hill is variable. The upper mountain is much quieter and the long runs there are genuinely good.',
    'The snow is cold and dry because Jilin is cold and dry, which means consistent conditions through the season but limited natural snowfall, so most of the terrain is machine-made and groomed. The season runs from late November to early April, with January and February the coldest and best. Equipment hire is available and improving. Combining a few days here with the Songhua rime at dawn and the Harbin ice festival makes a coherent northeastern winter trip.'
  ],
  see: [
    { n: 'The vertical',
      d: 'About eight hundred and seventy metres, the largest in China, with long top-to-bottom runs.' },
    { n: 'The upper mountain',
      d: 'Much quieter than the base area, where the beginners are, and with the best of the terrain.' },
    { n: 'The dry cold',
      d: 'Consistent conditions through the season, though most snow is machine-made rather than natural.' },
    { n: 'Night skiing',
      d: 'On floodlit lower runs, which is popular with the domestic market and quiet by Chinese standards.' },
    { n: 'The Songhua rime',
      d: 'Forty minutes away at dawn, which is the natural pairing with a few days here.' },
    { n: 'Avoiding Spring Festival',
      d: 'The holiday period fills the resort completely and prices multiply.' }
  ],
  when: 'January and February for the best snow. Late November to early April for the season. Avoid Spring Festival.',
  stay: 'Three nights.',
  move: 'High-speed rail to Jilin then forty minutes by shuttle or taxi.',
  eat: 'Resort hotel restaurants, and northeastern food in Jilin city.'
},

'LNG-shenyang-palace': {
  intro: [
    'The Shenyang Imperial Palace was built from 1625 by Nurhaci and his son Hong Taiji as the capital of the Later Jin, which became the Qing, and it was from here that the Manchus took Beijing in 1644. It is the only other surviving imperial palace complex in China besides the Forbidden City, and it is a sixth of the size.',
    'What makes it interesting is that it is not a copy of a Chinese palace. The earliest part, the Dazheng Hall and the ten pavilions flanking it, is an octagonal throne hall with the tents of the eight Manchu banners represented as flanking buildings in a sequence, which is a nomadic military camp translated into architecture. The Manchu and Mongol influence in the detailing is visible throughout.',
    'The later parts, built after the court moved to Beijing and used for imperial visits to the ancestral capital, are more conventionally Chinese and include a library pavilion for a set of the Siku Quanshu. Manchu script appears on every plaque alongside Chinese. Shenyang also has the Fuling and Zhaoling tombs of the first two Qing rulers, listed with the palace, and the 918 Historical Museum on the Japanese occupation.'
  ],
  see: [
    { n: 'The Dazheng Hall',
      d: 'An octagonal throne hall with the ten banner pavilions flanking it, a military camp as architecture.' },
    { n: 'The banner pavilions',
      d: 'Representing the tents of the eight Manchu banners in a formal sequence either side of the hall.' },
    { n: 'The Manchu script',
      d: 'On every plaque alongside Chinese, which is the clearest mark of whose palace this was.' },
    { n: 'The Wensu Pavilion',
      d: 'A library built for a set of the Siku Quanshu, the Qing imperial encyclopaedia.' },
    { n: 'Fuling and Zhaoling',
      d: 'The tombs of Nurhaci and Hong Taiji, listed with the palace and in parkland in the city.' },
    { n: 'The 918 Museum',
      d: 'On the 1931 Mukden incident and the Japanese occupation of Manchuria that followed.' }
  ],
  when: 'May to October. Shenyang winters are long and very cold.',
  stay: 'Half a day for the palace, a full day for the city.',
  move: 'High-speed rail and a metro. The palace is in the city centre.',
  eat: 'Northeastern food, Shenyang dumplings, and the Xita Korean quarter, which is excellent.'
},

'LNG-dalian': {
  intro: [
    'Dalian is a port on the tip of the Liaodong peninsula that was built by Russia from 1898 as Dalny, taken by Japan in 1905 after the Russo-Japanese War and held until 1945, which has left it with a plan and an architecture unlike other Chinese cities: radiating avenues from circular plazas, Japanese and Russian public buildings, and a great deal of green space.',
    'Zhongshan Square is the centre, a circle with ten streets radiating off it ringed by Japanese colonial-era banks and hotels, several still in their original use. The Russian Street near the port is a restored strip of Russian-era buildings, heavily commercial. The trams, running since 1909 on lines 201 and 202, include original wooden cars in service, which is worth a ride.',
    'The coast is the other half of the city. The Binhai Road runs for about thirty kilometres round the southern headlands with cliffs, bays and walking paths, and the Fujiazhuang and Xinghai beaches are municipal and used heavily in summer. Lushun, the old Port Arthur, at the tip of the peninsula, has the Russo-Japanese War forts and a Russian naval cemetery and is a serious historical visit. The seafood here is among the best in northern China.'
  ],
  see: [
    { n: 'Zhongshan Square',
      d: 'A circle with ten radiating streets ringed by Japanese colonial banks and hotels, several still in use.' },
    { n: 'The old trams',
      d: 'Running since 1909, with original wooden cars still in service on line 201.' },
    { n: 'Binhai Road',
      d: 'Thirty kilometres of coast road and walking path round the southern headlands and bays.' },
    { n: 'Lushun',
      d: 'The old Port Arthur, with Russo-Japanese War forts, a Russian naval cemetery and a difficult history.' },
    { n: 'The seafood',
      d: 'Among the best in northern China: sea cucumber, scallops, clams and the cold-water fish.' },
    { n: 'Fujiazhuang beach',
      d: 'A pebble and sand bay below cliffs, which is the best of the city beaches.' }
  ],
  when: 'May to October. Summer is mild by Chinese standards, which is why northerners holiday here.',
  stay: 'Two or three nights.',
  move: 'Airport, high-speed rail and a metro. Trams, buses and a coastal bus along Binhai Road.',
  eat: 'Seafood, Dalian-style, and the northeastern dumpling and barbecue places.'
},

'HEB-shanhaiguan': {
  intro: [
    'Shanhaiguan is where the Great Wall meets the sea, at the eastern end of the Ming line, in a pass between the Yanshan mountains and the Bohai gulf that was the strategic gate between China proper and Manchuria. The fort was built in 1381 and the whole route through here was the only practical land corridor.',
    'The First Pass Under Heaven is the main gate tower of the walled town, with a two-storey gatehouse on the east wall carrying that inscription, and the wall and town fabric around it have been restored. The town inside the walls is a grid of lanes with some old houses and a good deal of reconstruction.',
    'Old Dragon Head, four kilometres south, is where the wall runs out into the sea on a stone platform, which is the image everyone comes for, though the present structure is a 1980s rebuild of the original destroyed in 1900. Jiaoshan, north of the town, is where the wall climbs the first mountain ridge and is the better walk, steep and unrestored in places with a cable car option. Beidaihe, the seaside resort used by the Party leadership for summer meetings, is just down the coast.'
  ],
  see: [
    { n: 'The First Pass Under Heaven',
      d: 'The main east gate tower of the walled town, carrying the inscription that names the pass.' },
    { n: 'Old Dragon Head',
      d: 'Where the wall runs into the sea on a stone platform. A 1980s rebuild of the structure destroyed in 1900.' },
    { n: 'Jiaoshan',
      d: 'North of the town, where the wall climbs the first ridge. Steep, partly unrestored, and the best walk here.' },
    { n: 'The walled town',
      d: 'A grid of lanes inside the restored Ming wall, with some old houses among the reconstruction.' },
    { n: 'The strategic geography',
      d: 'A narrow corridor between mountains and sea, which was the only practical land route from Manchuria.' },
    { n: 'Beidaihe',
      d: 'Down the coast, the seaside resort used for the Party leadership’s summer meetings.' }
  ],
  when: 'May to June and September to October. Summer brings domestic beach crowds to the whole coast.',
  stay: 'A full day, or a night.',
  move: 'High-speed rail to Shanhaiguan from Beijing, about two and a half hours. Taxis between the sites.',
  eat: 'Hebei coastal food, seafood at Old Dragon Head, and the local noodles in the walled town.'
},

'TJN-wudadao': {
  intro: [
    'Wudadao, the five great avenues, is a district of about one and a half square kilometres in Tianjin containing some two thousand buildings from the era when the city had nine separate foreign concessions, more than any other Chinese city, each with its own administration, police and architecture.',
    'The British concession is where Wudadao sits, and what was built here between the 1920s and 1930s is largely brick villas in a loose English manner, with Spanish, Italian and German variations, set on tree-lined streets. The residents were a mix of foreign merchants, Chinese politicians and retired warlords who found the concessions a safe place to keep their money, which is why there are so many substantial houses.',
    'Walking it is the activity, with information plaques on the significant houses, and a horse-drawn carriage tour if you want one. The former residences of Zhang Xueliang, the Manchurian warlord, and of the last emperor Puyi’s household are both here. Beyond Wudadao, the Italian concession across the river has a restored piazza and church, the Jiefang Bei road has the old banks, and the Porcelain House is a building covered entirely in broken ceramic, which has to be seen.'
  ],
  see: [
    { n: 'The avenues on foot',
      d: 'Two thousand buildings over one and a half square kilometres, with plaques on the significant ones.' },
    { n: 'Zhang Xueliang’s residence',
      d: 'The Manchurian warlord’s house, open, which is a direct line into Republican-era politics.' },
    { n: 'The Italian concession',
      d: 'Across the river, with a restored piazza, church and streets, which is the other best quarter.' },
    { n: 'The Porcelain House',
      d: 'A villa covered entirely in broken ceramic, millions of pieces, which is genuinely extraordinary.' },
    { n: 'Jiefang Bei road',
      d: 'The old financial street with the concession-era banks, several of which are open as lobbies.' },
    { n: 'The nine concessions',
      d: 'More than any other Chinese city, each with its own administration, which is why the architecture varies so widely.' }
  ],
  when: 'April to May and September to October. Tianjin summers are hot and humid.',
  stay: 'A full day.',
  move: 'High-speed rail from Beijing, thirty minutes. Metro and a walkable district.',
  eat: 'Tianjin goubuli steamed buns, jianbing guozi for breakfast, and the Nanshi food street.'
},

'HUB-wuhan': {
  intro: [
    'Wuhan is three cities joined, Wuchang, Hankou and Hanyang, at the confluence of the Yangtze and the Han, with a population of over eleven million, and it is the great river port and transport hub of central China. The Yangtze bridge of 1957 was the first across the river and was a national event.',
    'The Yellow Crane Tower on a hill in Wuchang is the city emblem, a 1981 reconstruction of a tower that existed in various forms from 223 AD and was the subject of some of the most famous poems in the Chinese language. The present building is concrete and five storeys and the view over the river and the bridge is the point.',
    'Hankou has the concession-era quarter along the river, with British, French, German, Russian and Japanese buildings on Yanjiang Avenue, which is the best architecture in the city. East Lake is six times the size of Hangzhou’s West Lake and has walking and cycling paths round it. The Hubei Provincial Museum holds the Marquis Yi of Zeng bronzes including a set of sixty-five bianzhong bells from 433 BC that is one of the great archaeological finds of the twentieth century. Wuhan is also where hot dry noodles, reganmian, are the universal breakfast.'
  ],
  see: [
    { n: 'The Marquis Yi bells',
      d: 'Sixty-five bronze bells from 433 BC in the Hubei Museum, tuned and playable, one of the great finds.' },
    { n: 'The Yellow Crane Tower',
      d: 'A 1981 reconstruction on the site of a tower from 223 AD, with the river and the bridge below.' },
    { n: 'The Hankou concessions',
      d: 'Yanjiang Avenue, with British, French, German, Russian and Japanese buildings. The best architecture here.' },
    { n: 'East Lake',
      d: 'Six times the size of Hangzhou’s West Lake, with paths and gardens, and plum blossom in spring.' },
    { n: 'Reganmian',
      d: 'Hot dry noodles with sesame paste, the universal Wuhan breakfast, eaten standing up.' },
    { n: 'The Yangtze bridge',
      d: 'From 1957, the first across the river, carrying road and rail, and walkable.' }
  ],
  when: 'March to May and September to November. Wuhan summers are among the hottest in China.',
  stay: 'Two or three nights.',
  move: 'A major rail hub with high-speed lines in every direction, plus a metro and river ferries.',
  eat: 'Reganmian for breakfast, doupi, and the Hubei river fish and lotus root soup.'
},

'HUB-three-gorges-dam': {
  intro: [
    'The Three Gorges Dam at Sandouping near Yichang is the largest power station in the world by installed capacity, twenty-two thousand five hundred megawatts, in a concrete wall two thousand three hundred and thirty-five metres long and a hundred and eighty-one high, completed in 2012 after seventeen years of construction.',
    'The numbers are the attraction and they are genuinely large: the reservoir is six hundred kilometres long, it raised water levels by up to a hundred and ten metres, one point three million people were resettled, and the thirty-two main turbines generate roughly a hundred terawatt hours a year. The five-stage ship lock lifts vessels a hundred and thirteen metres, and a ship lift carries smaller vessels in a single water-filled caisson.',
    'The visitor site has viewing platforms at Tanziling and at the lock, a model hall and a dam-top walkway, with shuttle buses between them and passport identification required at entry. It presents the project entirely as an achievement, with the resettlement, the submerged archaeology and the sedimentation and ecological consequences left largely unaddressed, which is worth knowing. Watching a convoy go through the locks is the most interesting thing on site.'
  ],
  see: [
    { n: 'The ship locks',
      d: 'Five stages lifting vessels a hundred and thirteen metres. Watching a convoy go through is the best part.' },
    { n: 'Tanziling viewpoint',
      d: 'The high platform with the full length of the dam and the reservoir behind it.' },
    { n: 'The ship lift',
      d: 'A single water-filled caisson that carries smaller vessels up in one movement rather than through locks.' },
    { n: 'The scale figures',
      d: 'Twenty-two and a half gigawatts, a six-hundred-kilometre reservoir, and one point three million resettled.' },
    { n: 'The model hall',
      d: 'Explains the engineering clearly, and is the official account of the project.' },
    { n: 'What is not shown',
      d: 'The resettlement, submerged archaeology and sedimentation problems are largely absent from the displays.' }
  ],
  when: 'April to June and September to November. Flow is highest in summer.',
  stay: 'Half a day.',
  move: 'An hour from Yichang, which is on the high-speed network. Passport needed; shuttles inside the site.',
  eat: 'Yichang for Hubei food and the river fish. Basic food at the site.'
},

'HUB-enshi': {
  intro: [
    'The Enshi grand canyon is a limestone gorge system in southwestern Hubei, in the Tujia and Miao autonomous prefecture, with a main canyon about a hundred and eight kilometres long and depths of over a thousand metres, and it is far less visited than Zhangjiajie three hours away despite being arguably better.',
    'The signature feature is the Yizhuxiang, one incense stick, a limestone pillar a hundred and fifty metres high and only four metres wide at its narrowest, standing free on a ridge, which is a remarkable thing to stand under. The Qixingzhai area has a long walkway system along cliff faces, up stairs cut into the rock and through a tunnel, which takes about four hours.',
    'The Tujia culture is the other half of the region: wooden stilt houses, their own language and a funeral dance tradition. The Tenglong cave nearby is one of the largest cave systems in Asia with chambers you could fit buildings into. The Yunlong Dihe gorge is a narrow slot canyon with a boardwalk down inside it. The region is reached by high-speed rail from Wuhan or Chongqing, which has opened it up considerably.'
  ],
  see: [
    { n: 'Yizhuxiang',
      d: 'A limestone pillar a hundred and fifty metres high and four metres wide at its narrowest. Free-standing.' },
    { n: 'The Qixingzhai walkway',
      d: 'Four hours of cliff galleries, rock-cut stairs and a tunnel along the canyon wall.' },
    { n: 'Tenglong cave',
      d: 'One of the largest cave systems in Asia, with chambers of a scale that is hard to photograph.' },
    { n: 'Yunlong Dihe',
      d: 'A narrow slot canyon with a boardwalk down inside it, which is a different experience from the main gorge.' },
    { n: 'Tujia villages',
      d: 'Wooden stilt houses and a distinct culture with its own language and funeral dance tradition.' },
    { n: 'The relative quiet',
      d: 'Comparable scenery to Zhangjiajie with a fraction of the visitors.' }
  ],
  when: 'April to June and September to November. Summer is humid and the walkways get slippery.',
  stay: 'Three nights.',
  move: 'High-speed rail to Enshi from Wuhan or Chongqing. Buses and chartered cars to the scattered sites.',
  eat: 'Tujia food: cured pork, sour radish, potato dishes and the local corn-based cooking.'
},

'HUB-shennongjia': {
  intro: [
    'Shennongjia is a forested mountain massif in western Hubei, rising to three thousand one hundred and six metres at Shennong Peak, the highest point in central China, and it is one of the richest temperate forest reserves in the world, listed by UNESCO for its biodiversity: around three thousand seven hundred plant species and a vertical sequence of forest zones from subtropical to subalpine.',
    'It is also the home of the Chinese wild man legend, the yeren, which has produced decades of expeditions, a research institute and a great deal of local tourism iconography. No evidence has ever been produced, and the better reason to come is the forest itself and the wildlife: golden snub-nosed monkeys, which are reliably seen at the Jinhouling feeding station, along with golden pheasants, musk deer and black bears.',
    'The reserve is laid out as several separate scenic areas along a road, with the Dajiuhu wetland of nine lakes and meadow at seventeen hundred metres being the most photographed, Shennong Valley with a cliff walkway, the Tianyan primeval forest with boardwalks, and the Shennong altar at the entrance. Distances inside are large and a car or the shuttle system is necessary. Autumn colour here is excellent and winter brings skiing at a small resort.'
  ],
  see: [
    { n: 'The golden snub-nosed monkeys',
      d: 'Reliably seen at the Jinhouling station, which is the best wildlife viewing in central China.' },
    { n: 'Dajiuhu',
      d: 'Nine lakes in high meadow at seventeen hundred metres, with boardwalks and mist at dawn.' },
    { n: 'The forest zones',
      d: 'A vertical sequence from subtropical to subalpine over two thousand metres of altitude.' },
    { n: 'Shennong Valley',
      d: 'A cliff walkway and a gorge, with a cable car, and the best of the walking.' },
    { n: 'The yeren legend',
      d: 'The Chinese wild man, with decades of expeditions behind it and no evidence, but a lot of local iconography.' },
    { n: 'The autumn colour',
      d: 'Late October, across a huge range of species, which is the best season here.' }
  ],
  when: 'May to October, with late October for colour. Winter closes parts of the road and brings snow.',
  stay: 'Three nights.',
  move: 'High-speed rail to Xingshan or a long drive from Yichang or Wuhan. A car or the shuttles inside.',
  eat: 'Mountain food: wild vegetables, cured pork, potatoes and honey. Guesthouses in Muyu town.'
},

'HUN-dehang': {
  intro: [
    'Dehang is a Miao village in western Hunan set in a basin surrounded by vertical sandstone towers and cliffs, about twenty kilometres from Jishou, and it is the kind of place that would be heavily developed if it were nearer a city. It is not, and remains a working village with walking out of it in several directions.',
    'The geology is the same red sandstone and quartzite as Zhangjiajie but arranged differently: a flat-floored basin with towers and buttresses ringing it and waterfalls coming off the rims, which means you walk on the level with the scenery above you rather than on stairs.',
    'Two routes are the substance of a visit. The Jiulong valley walk goes up a gorge past pools to the Liusha waterfall, which falls over two hundred metres in a thin ribbon against a dark cliff, and the Tianwen platform route climbs to a rim viewpoint over the whole basin. The village has stone houses, a covered bridge, a Miao market and homestays. Fenghuang old town and Furong town are both within a couple of hours and the three together make a good western Hunan trip.'
  ],
  see: [
    { n: 'The Liusha waterfall',
      d: 'Over two hundred metres in a thin ribbon against a dark cliff, at the head of the Jiulong valley.' },
    { n: 'The Tianwen platform',
      d: 'A rim viewpoint reached by a stair route, with the whole basin and its towers below.' },
    { n: 'The Jiulong valley walk',
      d: 'Up a gorge past pools on a level path, which is easy and the best walk here.' },
    { n: 'The village',
      d: 'Stone Miao houses, a covered bridge and a working market, with homestays rather than hotels.' },
    { n: 'The basin geology',
      d: 'Flat floor ringed by sandstone towers, so you walk on the level with the scenery overhead.' },
    { n: 'The Miao market',
      d: 'Held on a cycle, with textiles, silver and produce, and little catering to visitors.' }
  ],
  when: 'April to June and September to November. The waterfalls are strongest after summer rain.',
  stay: 'Two nights.',
  move: 'Rail to Jishou then a bus, about forty minutes. Walking from the village.',
  eat: 'Miao and Hunan food: sour fish, cured pork, chilli and the rice wine.'
},

'HUN-furong': {
  intro: [
    'Furong, the hibiscus town, is a Tujia town in western Hunan built on a cliff above the You river, with a waterfall falling directly through the middle of it, so that the lanes and stilt houses are stacked on ledges either side of the drop and you can walk behind the water.',
    'It was called Wangcun until the 1986 film Hibiscus Town was shot here, after which the town renamed itself, which is a pattern in Chinese tourism. The town is over two thousand years old and was a river trading post with a stone-paved street running down to the water.',
    'The waterfall is the thing: around sixty metres, with a walkway cut behind it so you pass between the rock and the falling water, and the stilt houses of the town visible either side. It is lit at night. The Tujia architecture, wooden diaojiaolou on stone footings, is intact along the main street, and the covered bridge and the Xisheng Lake walkway above the falls are the rest. It is quieter than Fenghuang two hours away and is a better overnight stop for it.'
  ],
  see: [
    { n: 'The waterfall',
      d: 'Around sixty metres through the middle of the town, with a walkway cut behind the water.' },
    { n: 'The stilt houses',
      d: 'Tujia diaojiaolou on stone footings stacked on ledges either side of the falls.' },
    { n: 'The night lighting',
      d: 'The falls and the town lit after dark, which is when most of the photographs are taken.' },
    { n: 'The stone street',
      d: 'Running down to the river, paved, from the town’s period as a trading post.' },
    { n: 'The film history',
      d: 'Renamed after the 1986 film shot here, which is a recurring pattern in Chinese tourist towns.' },
    { n: 'The quiet',
      d: 'Much less busy than Fenghuang two hours away, and better for an overnight stay.' }
  ],
  when: 'April to June and September to November. The falls are strongest after rain.',
  stay: 'A night.',
  move: 'Buses from Jishou or Zhangjiajie, about two hours. The town is lanes and stairs.',
  eat: 'Tujia and Hunan food: cured pork, sour fish, rice noodles and a great deal of chilli.'
},

'HUN-changsha': {
  intro: [
    'Changsha is the capital of Hunan, a city of about ten million that most foreign visitors pass through on the way to Zhangjiajie, and it has two genuinely significant things plus the best food in the region.',
    'The first is the Hunan Provincial Museum, which holds the Mawangdui finds: three Han tombs excavated in the early 1970s containing, among much else, the almost perfectly preserved body of Lady Xin Zhui, who died around 163 BC and whose skin and limbs remained pliable when found, along with lacquer, silk banners, a complete set of medical and philosophical manuscripts on silk, and the earliest known map of its kind in China.',
    'The second is Orange Isle in the Xiang river and the Yuelu Academy across it, one of the four great Song academies, still part of Hunan University, in a wooded setting on Yuelu mountain. Changsha is also where Mao went to school and his old normal college is preserved. Beyond that, the city is modern, loud, very hot in summer, and the eating is the main event: Hunan cooking is hotter and more sour than Sichuan and uses fresh chilli rather than numbing pepper.'
  ],
  see: [
    { n: 'The Mawangdui tombs',
      d: 'In the Hunan Museum, with Lady Xin Zhui’s preserved body, silk manuscripts and lacquer from about 163 BC.' },
    { n: 'The Yuelu Academy',
      d: 'One of the four great Song academies, on Yuelu mountain, still part of the university.' },
    { n: 'Orange Isle',
      d: 'A long island in the Xiang river with parkland, a vast Mao head and good views of the city.' },
    { n: 'Hunan food',
      d: 'Hotter and more sour than Sichuan, with fresh chilli rather than numbing pepper. Smoked pork and sour fish.' },
    { n: 'The First Normal School',
      d: 'Where Mao was a student, preserved, which is a significant site in official history.' },
    { n: 'Taiping Street',
      d: 'An old lane of shops and food stalls in the centre, commercial but busy and good for an evening.' }
  ],
  when: 'March to May and September to November. Changsha summers are extremely hot and humid.',
  stay: 'A night or two.',
  move: 'Airport, major high-speed rail hub and a metro. Buses and taxis to Yuelu and the museum.',
  eat: 'Smoked pork with chilli, steamed fish head, stinky tofu from a street stall, and crayfish in summer.'
},

'JSU-tongli': {
  intro: [
    'Tongli is a canal town about twenty kilometres from Suzhou, built on fifteen islets separated by waterways and joined by forty-nine stone bridges, and it has been inhabited since the Song. It is quieter than Zhouzhuang, which is twenty minutes away, and is the better of the two for that reason.',
    'The specific thing here is the Tuisi Garden, built in 1885 by a dismissed official, Ren Lansheng, whose name for it means retreat and reflect. It is a compact classical garden in three sections, residence, courtyard and garden, with a building that appears to float on the pond, and it is on the UNESCO list with the Suzhou gardens. It is one of the best small gardens in China.',
    'The rest of the town is bridges, water, old houses and the Chongben and Jiayin halls. The Three Bridges, three stone arches meeting at a junction of canals, are the photographic centre. There is also a sex culture museum, formerly in Shanghai and relocated here, which is a serious academic collection despite the premise. Boats can be taken along the canals. Staying the night is what makes the difference, as with all the water towns.'
  ],
  see: [
    { n: 'The Tuisi Garden',
      d: 'From 1885, a compact classical garden in three sections, with a hall that appears to float on the pond.' },
    { n: 'The Three Bridges',
      d: 'Three stone arches meeting at a canal junction, which is the centre of the town.' },
    { n: 'The forty-nine bridges',
      d: 'Across fifteen islets, which is the whole structure of the place.' },
    { n: 'Jiayin Hall',
      d: 'A merchant house with carved beams illustrating scenes from the Romance of the Three Kingdoms.' },
    { n: 'The sex culture museum',
      d: 'Relocated from Shanghai, a serious academic collection despite how it sounds.' },
    { n: 'Staying overnight',
      d: 'The town empties after the day trippers leave, which is the only way to see it properly.' }
  ],
  when: 'March to May and September to November. Weekdays; weekends bring Shanghai and Suzhou day trips.',
  stay: 'A night.',
  move: 'Bus from Suzhou, forty minutes, or from Shanghai in about ninety. All on foot inside.',
  eat: 'Jiangnan canal food: braised pork knuckle, river shrimp, and the local rice wine.'
},

'JSU-zhouzhuang': {
  intro: [
    'Zhouzhuang is the canal town that started the whole phenomenon. The painter Chen Yifei painted its Shuangqiao, the twin bridges, in 1984, the painting was given to Deng Xiaoping by Armand Hammer, and the resulting attention turned a declining water village into the model for every restored canal town in the Yangtze delta.',
    'It is founded in 1086 and was a prosperous trading town, with the Shen and Zhang family houses as the two major merchant complexes: the Shen house has over a hundred rooms across seven courtyards running back from the canal, which shows how these places actually worked, with a water gate at the front for goods.',
    'The consequence of being first is that it is the most commercialised and most crowded of the water towns, and in the middle of the day in season it is close to unbearable. The town is genuinely beautiful at six in the morning and after nine at night, when the lanes are empty and the water is still, and the only way to get that is to stay inside the gate. Tongli and Jinxi nearby are quieter if you would rather not fight for the view.'
  ],
  see: [
    { n: 'The twin bridges',
      d: 'Shuangqiao, the pair of bridges from the 1984 painting that made the town famous.' },
    { n: 'The Shen house',
      d: 'Over a hundred rooms in seven courtyards running back from a canal water gate.' },
    { n: 'The Zhang house',
      d: 'The other great merchant complex, with a canal running through the building itself.' },
    { n: 'Early morning',
      d: 'Six in the morning, before the coaches, when the lanes are empty and the water still.' },
    { n: 'The canal boats',
      d: 'Poled wooden boats with singing boatwomen, which is touristic but pleasant at the right hour.' },
    { n: 'Jinxi',
      d: 'Fifteen minutes away, a water town with almost no visitors, for comparison.' }
  ],
  when: 'March to May and September to November. Stay overnight; a daytime visit in season is miserable.',
  stay: 'A night.',
  move: 'Buses from Shanghai and Suzhou, about an hour and a half. All on foot inside.',
  eat: 'Wansan pork knuckle, which is the town’s dish, plus river fish and the rice wine.'
},

'ZHJ-xitang': {
  intro: [
    'Xitang is a canal town in northern Zhejiang, within reach of both Shanghai and Hangzhou, and its distinguishing feature is the covered walkways: about a kilometre of roofed arcade along the canal edges, built so that goods and people could move in rain, which no other water town has to this extent.',
    'There are also nine rivers through the town, over a hundred lanes, and twenty-seven stone bridges, plus the Shipi Lane, which is a hundred and sixty-eight metres long and less than a metre wide at points, running between two house walls, which is the narrowest lane of its kind.',
    'The town was a filming location for Mission Impossible III, which brought a wave of attention, and it has leaned into the evening economy: it is the liveliest water town after dark, with bars along one canal, lanterns and boats, which is either the attraction or the reason to go to Tongli instead. The Zhongfu hall, the button museum and the wine culture museum are the daytime sites. As always, staying inside the gate is the difference between a good visit and a bad one.'
  ],
  see: [
    { n: 'The covered walkways',
      d: 'About a kilometre of roofed arcade along the canals, which no other water town has at this scale.' },
    { n: 'Shipi Lane',
      d: 'A hundred and sixty-eight metres long and under a metre wide between two house walls.' },
    { n: 'The evening',
      d: 'The liveliest of the water towns after dark, with lanterns, bars and boats on the canal.' },
    { n: 'The stone bridges',
      d: 'Twenty-seven of them across nine waterways, with the Wolong bridge the best known.' },
    { n: 'The button museum',
      d: 'Oddly good, on a local industry, and the kind of small museum these towns do well.' },
    { n: 'The morning',
      d: 'Before the day trippers, when the arcades are empty and people are washing in the canal.' }
  ],
  when: 'March to May and September to November. Stay the night; the daytime is crowded.',
  stay: 'A night.',
  move: 'An hour from Shanghai or Hangzhou by bus or rail to Jiashan. All on foot inside.',
  eat: 'Zhejiang canal food, braised pork, river shrimp and the local eight-treasure rice wine.'
},

'SHA-zhujiajiao': {
  intro: [
    'Zhujiajiao is a canal town within the Shanghai municipality, about an hour from the centre by bus or metro, which makes it the water town you can see in half a day from the city without an overnight stay. It was a market town from the Song and a cloth and rice trading centre in the Ming and Qing.',
    'The Fangsheng bridge is the main structure: a five-arch stone bridge from 1571, seventy metres long, the largest in the Shanghai area, named for the practice of releasing captive fish from it as an act of merit, which people still do with fish bought at the foot of it.',
    'The town has thirty-six bridges, a long canal street under eaves, the Kezhi Garden with a four-storey pavilion, the Yuanjin monastery and a post office from 1903. It is crowded, particularly at weekends, and the main street is solid with stalls, but the lanes a block back are quiet and the canal boats are pleasant. Treated as a morning out from Shanghai rather than as a water-town destination in its own right, it works well.'
  ],
  see: [
    { n: 'The Fangsheng bridge',
      d: 'Five stone arches from 1571, seventy metres long, with fish still released from it for merit.' },
    { n: 'The canal street',
      d: 'Under continuous eaves along the water, which is the commercial spine of the town.' },
    { n: 'The Kezhi Garden',
      d: 'A private garden with a four-storey pavilion, the tallest building in the old town.' },
    { n: 'The back lanes',
      d: 'A block off the main street, where the stalls stop and people live normally.' },
    { n: 'The 1903 post office',
      d: 'One of the oldest surviving in the region, small and genuinely interesting.' },
    { n: 'The boats',
      d: 'Poled along the canals, cheap, and the best way to see the bridges from below.' }
  ],
  when: 'March to May and September to November. Weekday mornings; weekends are packed.',
  stay: 'Half a day.',
  move: 'Metro line 17 to Zhujiajiao, or a bus from central Shanghai, about an hour.',
  eat: 'Zongzi, which is the local speciality, plus river shrimp and braised pork on the canal street.'
},

'SHA-tianzifang': {
  intro: [
    'Tianzifang is a block of shikumen lane housing in the former French Concession in Shanghai, converted from the late 1990s into a warren of galleries, studios, shops and cafes, and it is the better preserved of the city’s two lane-conversion districts.',
    'Shikumen is the Shanghai housing type: two or three-storey brick terraces off a gated lane, with a stone gateway and a small front court, built in enormous numbers between the 1870s and 1930s for a mixed Chinese and foreign population, and most of it has been demolished. The lanes here survive at full density with residents still living above the shops, laundry overhead and the original brickwork and gateways intact.',
    'The commerce has become more generic over time, with souvenir shops displacing some of the studios, but there are still working artists, good design shops and the architecture itself, which is the point. Xintiandi, ten minutes away, is the other conversion: cleared of residents, rebuilt, higher-end and far less atmospheric. Tianzifang is best wandered without a plan, and the French Concession streets around it, Taikang, Jianguo and Shaoxing roads, are good walking.'
  ],
  see: [
    { n: 'The shikumen lanes',
      d: 'Brick terraces off gated lanes at full density, with residents still living above the shops.' },
    { n: 'The stone gateways',
      d: 'The shikumen itself, the carved stone door frame that gives the housing type its name.' },
    { n: 'The working studios',
      d: 'Artists and designers still occupying upper floors, which is what the conversion was for.' },
    { n: 'Xintiandi',
      d: 'Ten minutes away, the other conversion, cleared and rebuilt, for an instructive comparison.' },
    { n: 'The French Concession streets',
      d: 'Taikang, Jianguo and Shaoxing roads around it, plane-shaded and good for walking.' },
    { n: 'The roofscape',
      d: 'Laundry, air conditioners and tiles overhead in the narrow lanes, which is ordinary Shanghai life.' }
  ],
  when: 'All year. Weekday afternoons are best; weekends fill up.',
  stay: 'Two hours.',
  move: 'Metro line 9 to Dapuqiao. All on foot, and best combined with a walk round the concession.',
  eat: 'Cafes inside, and much better local food on the surrounding streets.'
},

'SHA-power-station': {
  intro: [
    'The Power Station of Art is China’s first state-run contemporary art museum, opened in 2012 in a converted power station on the south bank of the Huangpu, with a hundred and sixty-five metre chimney and about forty-one thousand square metres of floor area, which makes it one of the largest contemporary art spaces in Asia.',
    'The building was the Nanshi power plant, built in 1897 and rebuilt in the 1980s, then adapted for the 2010 World Expo before becoming the museum. The conversion kept the industrial volume: the main hall is enormous and vertical, with gantries and raw concrete, and the institution programmes work that needs that kind of space.',
    'It hosts the Shanghai Biennale, major international retrospectives and architecture exhibitions, and admission to the permanent collection is free with charges for the big shows. The quality varies but the ambition does not, and the chimney has been converted into a thermometer that displays data as a light installation. The riverside location means the walk along the Huangpu to the west is part of the visit. It pairs with the West Bund museums further upriver.'
  ],
  see: [
    { n: 'The main hall',
      d: 'An enormous vertical industrial volume with gantries and raw concrete, used for large installations.' },
    { n: 'The chimney',
      d: 'A hundred and sixty-five metres, converted into a thermometer that displays data as light.' },
    { n: 'The Shanghai Biennale',
      d: 'Held here, which is the main contemporary art event in the city.' },
    { n: 'The architecture exhibitions',
      d: 'A consistent strand of the programme, and often the best thing on.' },
    { n: 'The riverside walk',
      d: 'Along the Huangpu from the museum, which is part of the regenerated south bank.' },
    { n: 'The West Bund',
      d: 'Further upriver, with the Long Museum and the Yuz, which makes a full day of art.' }
  ],
  when: 'All year. Closed Mondays. Check what is on; the programme is uneven.',
  stay: 'Two or three hours.',
  move: 'Metro line 4 or 8 to Nanpu Bridge or Xizang South Road, then a walk.',
  eat: 'A cafe inside. The Old City and the South Bund are a short ride away.'
},

'SHA-west-bund': {
  intro: [
    'The West Bund is a stretch of the Huangpu’s west bank in Xuhui, a former industrial zone of docks, an aircraft factory and a cement works, redeveloped from around 2010 into a cluster of private museums and public riverside parkland that is now the densest concentration of contemporary art in China.',
    'The Long Museum West Bund, by Atelier Deshaus, is the architectural highlight: a structure of cantilevered concrete vaults built around a surviving coal-hopper unloading bridge, which is a genuinely good building and holds a large private collection of Chinese modern and contemporary work. The Yuz Museum occupies a former aircraft hangar. The Start Museum and the West Bund Museum, the latter a Shanghai partnership with the Centre Pompidou, are nearby.',
    'The riverside walk runs about eight kilometres with cycle paths, the preserved cement silos used as exhibition space, and the Longhua airport runway turned into a linear park. The West Bund Art and Design fair in November is the main art market event in the city. It is best done as a half day on foot or by bicycle along the river, choosing two museums rather than attempting all of them.'
  ],
  see: [
    { n: 'The Long Museum',
      d: 'Cantilevered concrete vaults by Atelier Deshaus built round a surviving coal-unloading bridge.' },
    { n: 'The Yuz Museum',
      d: 'In a former aircraft hangar, with a large private collection and ambitious temporary shows.' },
    { n: 'The West Bund Museum',
      d: 'A Shanghai partnership with the Centre Pompidou, showing work from the Paris collection.' },
    { n: 'The riverside walk',
      d: 'About eight kilometres of path and cycle route along the Huangpu with industrial remnants kept.' },
    { n: 'The cement silos',
      d: 'Preserved and used as exhibition space, which is the best of the industrial reuse here.' },
    { n: 'The November art fair',
      d: 'West Bund Art and Design, the main art market event in China.' }
  ],
  when: 'All year. Museums mostly closed Mondays. Spring and autumn for the riverside walk.',
  stay: 'Half a day.',
  move: 'Metro line 11 to Yunjin Road or Longyao Road. Bicycles along the riverside path.',
  eat: 'Museum cafes, and the restaurants in the Xuhui Riverside development.'
},

'JSU-ming-xiaoling': {
  intro: [
    'The Ming Xiaoling in Nanjing is the tomb of the Hongwu emperor, Zhu Yuanzhang, the founder of the Ming dynasty, who died in 1398, and it set the template that every later Ming and Qing imperial tomb followed: a spirit way, a stele pavilion, a sacrificial hall and a tumulus behind, laid out on a processional axis.',
    'What distinguishes it is that the spirit way curves rather than running straight, following the terrain round a hill, which later tombs did not copy. The sequence of stone animals along it, six species in pairs standing and kneeling, twenty-four in total, is the best of its kind: elephants, camels, lions, horses and two mythical beasts, carved in single blocks and worn smooth.',
    'The Square City and the Treasure Citadel behind it is a huge brick platform with a vaulted tunnel through it, and the tumulus beyond has never been excavated. The Sifangcheng stele pavilion holds a tablet that his son Yongle erected. The whole site is in the Purple Mountain scenic area with the Sun Yat-sen Mausoleum and the Linggu Temple nearby, and the plum blossom garden on the slope below the tomb is the largest in China, flowering in late February and March.'
  ],
  see: [
    { n: 'The spirit way',
      d: 'Curving round a hill rather than running straight, with twenty-four stone animals in six species.' },
    { n: 'The stone elephants',
      d: 'Carved in single blocks and worn smooth, the best surviving group of their kind in China.' },
    { n: 'The Treasure Citadel',
      d: 'A huge brick platform with a vaulted tunnel, behind which the unexcavated tumulus lies.' },
    { n: 'The Sifangcheng',
      d: 'The stele pavilion, with a tablet erected by the Yongle emperor to his father.' },
    { n: 'The plum blossom',
      d: 'The largest plum garden in China on the slope below, flowering in late February and March.' },
    { n: 'The Purple Mountain sites',
      d: 'The Sun Yat-sen Mausoleum and Linggu Temple nearby, which make a full day together.' }
  ],
  when: 'Late February to March for plum blossom, otherwise April to May and September to November.',
  stay: 'Half a day, a full day for Purple Mountain.',
  move: 'Metro line 2 to Minggugong or Muxuyuan, then a bus or the scenic area shuttle.',
  eat: 'Nanjing salted duck and duck blood soup in the city, after.'
},

'JSU-yangzhou': {
  intro: [
    'Yangzhou sits where the Grand Canal meets the Yangtze and was one of the richest cities in China for a thousand years on the back of the salt monopoly and the canal trade, which funded gardens, a distinctive cuisine and a school of painting. Marco Polo claimed to have administered it, which is disputed.',
    'Slender West Lake is the main site: a long narrow water garden with the Five Pavilion Bridge of 1757, a white stupa, pavilions and willows, designed to be seen in sequence from a boat or a path. It is one of the best Qing landscape gardens in China. The Geyuan and Heyuan gardens in the city are private merchant gardens, Geyuan built around bamboo and rockwork representing the four seasons.',
    'The Daming Temple has a memorial hall to the monk Jianzhen, who left here in 753 after five failed attempts and, blind by then, reached Japan and founded Toshodaiji in Nara, which makes this a pilgrimage site for Japanese Buddhists. Yangzhou cuisine is the Huaiyang school, one of the four great traditions, which is about knife work and restraint: the thousand-layer tofu, the crab roe dumplings, and the breakfast of steamed buns and shredded tofu soup.'
  ],
  see: [
    { n: 'Slender West Lake',
      d: 'A long narrow water garden with the Five Pavilion Bridge of 1757 and a white stupa, designed in sequence.' },
    { n: 'Geyuan',
      d: 'A merchant garden built around bamboo and four rockeries representing the seasons.' },
    { n: 'The Daming Temple',
      d: 'With the memorial hall to Jianzhen, who reached Japan blind in 753 and founded Toshodaiji.' },
    { n: 'Huaiyang breakfast',
      d: 'Steamed buns and shredded tofu soup cut to hair thinness, which is the local knife-work showpiece.' },
    { n: 'The Grand Canal',
      d: 'Still working through the city, with a museum on it and a long waterside path.' },
    { n: 'Dongguan Street',
      d: 'The old commercial lane, with shops, snack stalls and the city’s old gate at one end.' }
  ],
  when: 'Late March to April for the willows and blossom, which is the classic season. September to November also good.',
  stay: 'Two nights.',
  move: 'High-speed rail to Yangzhou, or an hour from Nanjing. Buses and taxis; the old town is walkable.',
  eat: 'Huaiyang food: crab roe dumplings, thousand-layer tofu, lion’s head meatballs and the tofu soup breakfast.'
},

'HEN-yin-xu': {
  intro: [
    'Yinxu at Anyang in northern Henan is the last capital of the Shang dynasty, occupied from about 1300 to 1046 BC, and its excavation from 1928 onward is the foundation of Chinese archaeology: it proved that the Shang, previously known only from later texts, had existed.',
    'The decisive finds were the oracle bones. Over a hundred and fifty thousand inscribed ox scapulae and turtle plastrons have been recovered from the site, used for divination by heating and reading the cracks, with the question and sometimes the outcome written on them in the earliest substantial body of Chinese writing, directly ancestral to the modern script. They are also the primary historical source for the dynasty.',
    'The site today has the palace and temple foundation area with a museum, reconstructed building platforms, chariot burials with horses in situ, and the tomb of Fu Hao, a royal consort and military commander whose intact burial produced over a thousand nine hundred objects including heavy bronzes bearing her name. The new Yinxu Museum, opened in 2024, holds the material properly for the first time. It is an archaeological rather than a scenic visit and is worth it for anyone interested in where Chinese writing came from.'
  ],
  see: [
    { n: 'The oracle bones',
      d: 'Inscribed scapulae and plastrons carrying the earliest substantial body of Chinese writing.' },
    { n: 'The tomb of Fu Hao',
      d: 'An intact royal consort burial with over nineteen hundred objects, including bronzes bearing her name.' },
    { n: 'The chariot burials',
      d: 'Chariots and horses left in situ in the pits, which is the clearest Shang material in the open.' },
    { n: 'The new Yinxu Museum',
      d: 'Opened 2024, which finally displays the site’s material at the scale it deserves.' },
    { n: 'The palace foundations',
      d: 'Rammed-earth building platforms marked out across the royal precinct.' },
    { n: 'The excavation history',
      d: 'Digging from 1928 proved the Shang existed, which founded modern Chinese archaeology.' }
  ],
  when: 'April to May and September to November. The Henan plain is very hot in summer.',
  stay: 'Half a day.',
  move: 'High-speed rail to Anyang East, then a taxi or bus to the site.',
  eat: 'Anyang for Henan food: noodles, lamb soup and flatbreads.'
},

'HEN-yuntaishan': {
  intro: [
    'Yuntaishan in northern Henan is a quartzite canyon park in the Taihang mountains, and its central feature is the Red Stone Gorge, a narrow slot canyon of deep red rock with a boardwalk running through it at water level for about two kilometres, which is one of the best short walks in China.',
    'The park also has the Yuntai waterfall, which at a claimed three hundred and fourteen metres is the highest single-drop fall in China, though flow varies enormously and in dry months it can be a trickle, a fact the ticketing does not advertise. The Tanpu gorge has a sequence of pools and small falls along a two-kilometre path and is reliably good.',
    'The park is extremely well developed, with a large bus network between the separate valleys, boardwalks throughout, and visitor numbers to match: it is one of the busiest scenic areas in China and the Red Stone Gorge in particular becomes a slow-moving queue in season. Early entry, which means being at the gate when it opens, is the difference between an excellent walk and a frustrating one. Autumn colour here is very good and the park is close enough to Zhengzhou to be a day trip.'
  ],
  see: [
    { n: 'The Red Stone Gorge',
      d: 'Two kilometres of narrow red slot canyon on a boardwalk at water level. The best thing here.' },
    { n: 'Tanpu gorge',
      d: 'A two-kilometre path past pools and small falls, reliably good whatever the season.' },
    { n: 'The Yuntai waterfall',
      d: 'Claimed at three hundred and fourteen metres, the highest in China, but flow varies enormously.' },
    { n: 'Early entry',
      d: 'At the gate when it opens, which is the difference between a walk and a queue in the gorge.' },
    { n: 'The autumn colour',
      d: 'Late October in the Taihang, with the red rock and the leaves together.' },
    { n: 'Zifang lake',
      d: 'A quieter valley in the park with a reservoir and easier walking, which most visitors skip.' }
  ],
  when: 'April to June and September to November. Water flow is best after summer rain. Avoid national holidays.',
  stay: 'A full day, or a night at Xiuwu to get the early entry.',
  move: 'Two hours from Zhengzhou by bus or car. An extensive shuttle network inside the park.',
  eat: 'Park restaurants and the villages at the gates, for Henan noodles and mountain vegetables.'
},

'YUN-stone-forest': {
  intro: [
    'The Stone Forest at Shilin, about ninety kilometres southeast of Kunming, is a karst field where limestone has eroded into tens of thousands of grey pillars and blades up to thirty metres high standing in close formation, over an area of around four hundred square kilometres with the main visitor section being a small part of it.',
    'The geology is two hundred and seventy million years of marine limestone lifted and dissolved along vertical joints, which is why the pillars are blade-like rather than rounded, and the effect at ground level is of walking through a maze of grey walls with sky overhead and paths squeezing between them.',
    'The Greater and Lesser Stone Forests are the main sections and are connected by paths and stairs; the Naigu black stone forest, a few kilometres away and included on some tickets, is darker rock and much quieter. The area is Sani Yi territory, a branch of the Yi people, and the Torch Festival in the sixth lunar month involves bullfighting, wrestling and bonfires. It is the standard day trip from Kunming, busy with domestic tour groups, and best walked away from the central cluster of viewpoints.'
  ],
  see: [
    { n: 'The Greater Stone Forest',
      d: 'The main section, with the densest pillars and the paths squeezing between grey limestone blades.' },
    { n: 'Naigu black forest',
      d: 'A few kilometres away, darker rock, fewer people, and in some ways more striking.' },
    { n: 'The Lesser Stone Forest',
      d: 'With the Ashima pillar, which Sani legend identifies as a transformed woman.' },
    { n: 'Getting off the main path',
      d: 'The side routes away from the central viewpoints are empty within a few minutes.' },
    { n: 'The Sani Yi',
      d: 'The local people, with their own dress and the Torch Festival in the sixth lunar month.' },
    { n: 'The geology',
      d: 'Two hundred and seventy million years of marine limestone dissolved along vertical joints.' }
  ],
  when: 'All year, which Kunming’s climate allows. Avoid national holidays and weekends.',
  stay: 'Half a day.',
  move: 'High-speed rail from Kunming to Shilin, under an hour, then a shuttle. Carts inside the park.',
  eat: 'Restaurants at the gate. Better back in Kunming.'
},

'YUN-cangshan': {
  intro: [
    'Cangshan is the range immediately west of Dali, nineteen peaks running about forty kilometres north to south with the highest at four thousand one hundred and twenty-two metres, rising almost two thousand metres directly above Erhai lake, and it is what makes the Dali setting what it is.',
    'The signature walk is the Jade Belt Road, a near-level path cut along the mountain at about two thousand six hundred metres running eleven kilometres between two cable car stations, with the lake, the town and the plain spread out below the whole way. It is one of the best easy walks in China: no significant climbing, continuous views, forest and streams, and three or four hours at an unhurried pace.',
    'The Gantong and Zhonghe cable cars give access at either end, and the Zhonghe one also serves a temple. Higher routes go up to the Xima Pond and the peaks, which need a full day and proper preparation; snow lies on the tops into May. The lower slopes have the Three Pagodas, the Dali marble quarries that gave Chinese the word for marble, and tea plantations. Weather changes fast and cloud often sits on the range when the lake is clear.'
  ],
  see: [
    { n: 'The Jade Belt Road',
      d: 'Eleven near-level kilometres at two thousand six hundred metres with the lake below the whole way.' },
    { n: 'The Zhonghe cable car',
      d: 'Access at the northern end, with a temple at the top station.' },
    { n: 'Xima Pond',
      d: 'A high tarn above the belt road, a hard climb, with snow around it into late spring.' },
    { n: 'The view over Erhai',
      d: 'Nearly two thousand metres of relief down to the lake, which is the whole point of the walk.' },
    { n: 'The marble',
      d: 'Quarried here, and the reason the Chinese word for marble is literally Dali stone.' },
    { n: 'The weather',
      d: 'Cloud sits on the range when the lake is clear, and conditions change within an hour.' }
  ],
  when: 'March to June and September to November. Snow on the tops into May; summer brings afternoon rain.',
  stay: 'A full day for the belt road.',
  move: 'Cable cars from Dali old town side. Buses to the base stations; the walk is one way between them.',
  eat: 'Carry food and water for the belt road. Dali old town afterward for Bai food.'
},

'YUN-baisha': {
  intro: [
    'Baisha is a Naxi village about ten kilometres north of Lijiang and was the Naxi capital before the Mu family moved the seat to what is now Lijiang old town in the Ming. It is the oldest settlement in the area and is almost entirely free of the commercial development that has overtaken Lijiang.',
    'The Baisha murals are the reason to come: about fifty paintings in several small temples, made between the fourteenth and nineteenth centuries, which combine Tibetan Buddhist, Chinese Buddhist, Taoist and Naxi Dongba iconography in single compositions, sometimes in a single figure. The Dabaoji Palace holds the best of them. Nothing else in China quite does this.',
    'The village itself is a square, a few lanes of mud-brick and timber houses, an embroidery institute, and the clinic of a Naxi doctor who treated visitors for decades and became a minor local institution. Shuhe, between here and Lijiang, is a larger restored Naxi town, more commercial than Baisha but far less so than Lijiang, with canals and a market square. Both are reachable by bicycle from Lijiang and are the best half day from there.'
  ],
  see: [
    { n: 'The Baisha murals',
      d: 'About fifty paintings mixing Tibetan, Chinese Buddhist, Taoist and Naxi Dongba iconography.' },
    { n: 'Dabaoji Palace',
      d: 'The main hall, holding the best of the murals, with a famous composition of a hundred figures.' },
    { n: 'The village square',
      d: 'With Yulong Snow Mountain directly behind it, and very little commerce.' },
    { n: 'The embroidery institute',
      d: 'Working Naxi embroidery, which is a serious craft here rather than a souvenir trade.' },
    { n: 'Shuhe',
      d: 'Between here and Lijiang, a larger restored Naxi town with canals and a market square.' },
    { n: 'Cycling from Lijiang',
      d: 'Ten kilometres on flat lanes through fields, which is the best way to come.' }
  ],
  when: 'March to June and September to November. The mountain is clearest in the mornings.',
  stay: 'Half a day, or a night for the quiet.',
  move: 'Bicycle or bus from Lijiang, about thirty minutes. The village is small and on foot.',
  eat: 'Naxi food in the village: baba flatbread, cured pork and the local trout.'
},

'XJG-hemu': {
  intro: [
    'Hemu is a Tuvan and Kazakh village in a valley on the edge of the Kanas reserve in the far north of Xinjiang, built of squared logs with shingle roofs and hay stacked on racks, and it looks like southern Siberia because that is effectively where it is, with the Russian and Mongolian borders a short distance away.',
    'The Tuvans here are a small Turkic-speaking group of a few thousand, historically herders, and the village still functions that way: horses are transport, cattle are driven through the lanes morning and evening, hay is cut by hand in August, and the smoke from the stoves sits in the valley in the cold.',
    'The thing to do is climb the hill on the western side before dawn, which takes forty minutes, and watch the mist fill the valley with the log roofs and the river below and the first light on the birch. It is the most photographed view in Xinjiang. Horse treks from the village go up the Hemu river and over toward Kanas lake, two days or more, and in autumn the birch and larch turn gold through late September. The road in is rough and the village is cut off by snow through the winter.'
  ],
  see: [
    { n: 'The dawn viewpoint',
      d: 'Forty minutes up the western hill before first light, with mist in the valley and the log roofs below.' },
    { n: 'The log architecture',
      d: 'Squared timber with shingle roofs and hay racks, which is Siberian rather than Chinese building.' },
    { n: 'The Tuvan village life',
      d: 'Horses as transport, cattle driven through the lanes, hay cut by hand in August.' },
    { n: 'The autumn birch',
      d: 'Gold through late September into early October, which is the peak season here.' },
    { n: 'A horse trek',
      d: 'Up the Hemu river and over toward Kanas lake, two days or more with local guides.' },
    { n: 'Kanas lake',
      d: 'The reserve’s main site, reachable from here on foot or by shuttle, with the blue-green water.' }
  ],
  when: 'June to early October. Mid-September for colour. Snow closes the road from late October to May.',
  stay: 'Two nights.',
  move: 'Fly to Kanas or Altay then three hours by road. Shuttle buses inside the reserve; private cars not allowed.',
  eat: 'Kazakh and Tuvan food: mutton, milk tea with salt, nan and dairy. Limited choice.'
},

'NMG-hulunbuir': {
  intro: [
    'Hulunbuir is grassland in the far northeast of Inner Mongolia, around a hundred thousand square kilometres of it, bordering Russia and Mongolia, and it is the best-preserved grassland in China: unploughed, used for grazing, with rivers meandering across it in enormous loops and very few fences.',
    'The season is short. The grass is green from June to August, with wildflowers in July, and the whole thing is brown or under snow from October to May. Summer is when the herding families move out to summer pasture and when the naadam festivals happen, with wrestling, horse racing and archery, which are real community events rather than performances in the smaller towns.',
    'The usual trip is a loop by car of several days from Hailar: north to Ergun and the Mordaga forest where the grassland meets Siberian taiga, through the Russian-descended Hua settlements where log houses and Orthodox traditions survive, east to the Genhe wetland with the meandering river, and south through the Chen Barag grassland to Manzhouli on the Russian border, which is a border trading city of odd Russian pastiche architecture. Yurt camps along the way vary from basic to resort.'
  ],
  see: [
    { n: 'The Genhe wetland',
      d: 'A river meandering in enormous loops across flat grassland, seen from a ridge. The image of Hulunbuir.' },
    { n: 'A naadam festival',
      d: 'Wrestling, horse racing and archery in summer, which in the smaller towns is a real community event.' },
    { n: 'The Mordaga forest',
      d: 'In the north, where the grassland meets Siberian taiga, with birch and larch.' },
    { n: 'The Hua villages',
      d: 'Russian-descended settlements with log houses and surviving Orthodox customs, near Ergun.' },
    { n: 'Manzhouli',
      d: 'The Russian border trading city, with pastiche architecture and a genuine mixed population.' },
    { n: 'Staying in a yurt',
      d: 'Camps across the grassland, from basic herder arrangements to resort versions.' }
  ],
  when: 'June to August for green grass, July for flowers and festivals. Winter is minus thirty and almost nothing is open.',
  stay: 'Five or six days for the loop.',
  move: 'Fly to Hailar. A chartered car and driver is effectively necessary; distances are large and roads are empty.',
  eat: 'Mongolian: roast lamb, hand-held mutton, milk tea with salt, and dairy curds.'
},

'NMG-xilamuren': {
  intro: [
    'Xilamuren is the nearest grassland to Hohhot, about ninety kilometres north over the Daqing mountains, and it is the one the day tours go to, which means it is developed, has a strip of yurt camps and offers horse riding, archery, lamb dinners and song-and-dance evenings on a set programme.',
    'Set expectations accordingly. This is managed grassland tourism rather than a wilderness, and the shows are shows. What it does give you, within a short drive of a provincial capital, is open grassland to the horizon, a sky that the Mongolian steppe does the way nowhere else does, decent horse riding if you ask for a longer ride rather than the short loop, and a reasonable lamb dinner.',
    'The better version is to go further. Gegentala and Huitengxile, both a few hours out, are less developed, and Huitengxile is higher with wildflowers in July and a hundred-odd volcanic craters nearby at Ulan Hada. The Kubuqi desert, two hours southwest of Hohhot, pairs well for the contrast. Hohhot itself has the Dazhao and Xilitu Zhao Tibetan Buddhist temples, the Five Pagoda Temple with a Mongolian star chart, and the Inner Mongolia Museum, which is good on the steppe empires.'
  ],
  see: [
    { n: 'The open grassland',
      d: 'Flat to the horizon with the steppe sky, which is the thing itself whatever the development around it.' },
    { n: 'A long horse ride',
      d: 'Ask for an hour or more rather than the standard short loop, which is where it becomes worth doing.' },
    { n: 'The lamb dinner',
      d: 'Roast whole lamb at the camps, which comes with a ceremony and is good food.' },
    { n: 'Huitengxile',
      d: 'A few hours further, higher and less developed, with July wildflowers and volcanic craters nearby.' },
    { n: 'The Kubuqi desert',
      d: 'Two hours southwest of Hohhot, with dunes and camels, which pairs well for the contrast.' },
    { n: 'Hohhot’s temples',
      d: 'Dazhao, Xilitu Zhao and the Five Pagoda Temple with a Mongolian star chart carved on the back.' }
  ],
  when: 'June to September. July for flowers. The grassland is brown or snow-covered the rest of the year.',
  stay: 'A night in a yurt camp.',
  move: 'Ninety minutes from Hohhot by tour bus or car. Hohhot is on the high-speed network from Beijing.',
  eat: 'Mongolian lamb, milk tea, dairy curds, and Hohhot’s Hui noodle shops.'
},

'GXI-huangyao': {
  intro: [
    'Huangyao is an old town in eastern Guangxi, founded in the Song and built up through the Ming and Qing as a trading stop on the Yaojiang river, and it has about three hundred surviving old buildings along cobbled lanes, with eight streets, a set of stone bridges and banyan trees growing over the water.',
    'It is far less visited than the Guangxi karst towns and has not been restored into a theme: the buildings are weathered, many are still lived in, shops sell groceries rather than souvenirs, and the paving is worn into hollows. There are ancestral halls, a Confucian temple, several stage buildings for opera, and old shop signs.',
    'The local products are the specific thing: Huangyao douchi, fermented black beans, which are made here in open jars and sold by weight, and the plum preserves. Gulong Cave and the Jiulong waterfall are nearby for walking. The town has a handful of guesthouses and is best overnight, because the morning when the mist is in the lanes and people are cooking is what you come for. Yangshuo is three hours away and Guilin four.'
  ],
  see: [
    { n: 'The cobbled lanes',
      d: 'Eight streets of weathered Ming and Qing buildings, still lived in, with shops that sell groceries.' },
    { n: 'The stone bridges',
      d: 'Several across the river and streams, with banyan roots growing over them.' },
    { n: 'Huangyao douchi',
      d: 'Fermented black beans made here in open jars and sold by weight, which is the town’s product.' },
    { n: 'The ancestral halls',
      d: 'Several, with carved screens and family records, and mostly open.' },
    { n: 'Early morning',
      d: 'Mist in the lanes, stoves lit and people washing at the river, which is the reason to stay the night.' },
    { n: 'The opera stages',
      d: 'Stage buildings in the squares, which show how the town entertained itself.' }
  ],
  when: 'October to December and March to May. Summer is hot and wet.',
  stay: 'A night.',
  move: 'Buses from Guilin or Yangshuo, three to four hours. The town is on foot.',
  eat: 'Guangxi food with the local black beans in everything, plus river fish and rice noodles.'
},

'GXI-mingshi': {
  intro: [
    'Mingshi is a karst valley in southwestern Guangxi near the Vietnamese border where the Mingshi river winds between limestone cones through paddy fields and villages, and it is what Yangshuo was twenty-five years ago: the same landscape, a fraction of the visitors and almost no development.',
    'The valley is sometimes marketed as the little Guilin and the comparison is fair on the scenery. What it has that Yangshuo has lost is quiet: lanes with water buffalo on them, farmers working the fields, a few guesthouses, bamboo rafts poled by the people who live there, and no bars, no touts and no coaches.',
    'Activities are simple. Cycling the lanes between the villages, a bamboo raft on the river, walking up to a viewpoint on one of the cones, and sitting still. It pairs naturally with the Detian falls, forty minutes away on the Vietnamese border, and with the Huashan cliff paintings on the Zuojiang river, a two-thousand-year-old rock art site on a cliff above the water that is UNESCO-listed and barely visited. Access is by bus from Nanning to Daxin and then local transport.'
  ],
  see: [
    { n: 'The valley',
      d: 'Limestone cones over paddy fields with a river winding through, and almost nobody in it.' },
    { n: 'Cycling the lanes',
      d: 'Flat roads between villages with buffalo on them, which is the best way to spend a day here.' },
    { n: 'A bamboo raft',
      d: 'Poled on the Mingshi river by local people rather than by an operation.' },
    { n: 'The Huashan rock art',
      d: 'Two-thousand-year-old paintings on a cliff above the Zuojiang, UNESCO-listed and barely visited.' },
    { n: 'The Detian falls',
      d: 'Forty minutes away on the Vietnamese border, which is the natural pairing.' },
    { n: 'The quiet',
      d: 'No bars, no touts and no coaches, which is the whole argument for coming here over Yangshuo.' }
  ],
  when: 'October to December and March to May. Summer is hot and wet but the fields are green.',
  stay: 'Two nights.',
  move: 'Bus from Nanning to Daxin, about three hours, then local transport. Bicycles from the guesthouses.',
  eat: 'Guesthouse food, Guangxi river fish and rice noodles.'
},

'GXI-sanjiang': {
  intro: [
    'Sanjiang in northern Guangxi is the centre of Dong country on the Guangxi side of the provincial border, and the Chengyang wind and rain bridge, built in 1912 without nails, is the largest and finest of the Dong covered bridges: sixty-four and a half metres long with five pavilions on it, stone piers and a multi-tiered timber roof.',
    'The bridge is a working crossing for the eight villages of the Chengyang group, which are set among rice terraces with drum towers, waterwheels and fish ponds in the paddies, and walking between them takes a morning. The Dong build in timber, without nails, using interlocking joinery, and their carpenters work from memory rather than drawings, which is a tradition on the UNESCO intangible heritage list.',
    'Sanjiang town also has a very large modern drum tower and the Dong museum. The Dong Grand Song, polyphonic unaccompanied singing, is performed here and sung informally in the villages. Zhaoxing, over the border in Guizhou, has more drum towers and less development and is two hours away; the two together make the best Dong trip available. Staying in a village guesthouse at Chengyang rather than in Sanjiang town is much better.'
  ],
  see: [
    { n: 'The Chengyang bridge',
      d: 'From 1912, sixty-four metres, five pavilions, built without nails. The finest Dong bridge there is.' },
    { n: 'The eight villages',
      d: 'Set in rice terraces round the bridge, with drum towers, waterwheels and fish in the paddies.' },
    { n: 'The nailless joinery',
      d: 'Dong carpentry worked from memory without drawings, on the UNESCO intangible heritage list.' },
    { n: 'The Dong Grand Song',
      d: 'Polyphonic unaccompanied singing, performed formally and sung informally in the villages.' },
    { n: 'Staying at Chengyang',
      d: 'Village guesthouses by the bridge, which is far better than the town.' },
    { n: 'Zhaoxing',
      d: 'Two hours over the Guizhou border, with five drum towers and less development.' }
  ],
  when: 'March to June and September to November. The rice harvest in late September is the best time.',
  stay: 'Two nights.',
  move: 'High-speed rail to Sanjiang South, then a bus to Chengyang. Walking between the villages.',
  eat: 'Dong food: sour soup, glutinous rice, river fish grilled over fire and oil tea.'
},

'HKG-dragons-back': {
  intro: [
    'The Dragon’s Back is a ridge walk on the southeastern corner of Hong Kong Island, part of stage eight of the Hong Kong Trail, running from Shek O Road over Shek O Peak at two hundred and eighty-four metres and down to Big Wave Bay, and it is the best short hike in the territory.',
    'It takes about two and a half hours at a steady pace, is well made and signposted, and climbs modestly. The ridge gives sea on both sides for most of its length: Shek O and the Tai Tam reservoirs on one side, Stanley and the outlying islands on the other, with the city invisible, which is what surprises people who assume Hong Kong is all towers.',
    'Big Wave Bay at the far end has a surf beach, showers and a row of restaurants, which makes it the correct direction to walk: finish with a swim and a meal. There are rock carvings of unknown date on the headland above the beach. Buses run to the start from Shau Kei Wan MTR and from the far end back. The ridge is exposed with little shade, which matters from May to September, and it gets busy at weekends.'
  ],
  see: [
    { n: 'The ridge',
      d: 'Sea on both sides for most of its length with the city out of sight, which is the surprise of the walk.' },
    { n: 'Shek O Peak',
      d: 'Two hundred and eighty-four metres, the high point, with the outlying islands laid out to the south.' },
    { n: 'Big Wave Bay',
      d: 'A surf beach at the end with showers and restaurants, which is why to walk in this direction.' },
    { n: 'The rock carvings',
      d: 'On the headland above the beach, of unknown date, and one of a handful of such sites in Hong Kong.' },
    { n: 'The Tai Tam reservoirs',
      d: 'Visible inland from the ridge, with the colonial-era waterworks structures round them.' },
    { n: 'A weekday',
      d: 'The ridge is busy at weekends and almost empty on a weekday morning.' }
  ],
  when: 'October to March. Summer is hot and humid with almost no shade on the ridge.',
  stay: 'Half a day.',
  move: 'Bus from Shau Kei Wan MTR to Shek O Road, and a bus back from Big Wave Bay.',
  eat: 'The restaurants at Big Wave Bay, or in Shek O village nearby.'
},

'HKG-cheung-chau': {
  intro: [
    'Cheung Chau is a dumbbell-shaped island about an hour southwest of Central by ferry, two and a half square kilometres, with no cars, around twenty-two thousand residents, and a working fishing harbour full of trawlers and sampans, which makes it the most lived-in of the outlying islands.',
    'The village is a dense grid of narrow lanes between the two headlands, with bicycle traffic, dried seafood shops, temples and small restaurants. Pak Tai Temple from 1783 is the religious centre and the focus of the Bun Festival in late spring, when towers of buns are built, children are carried on floats in the Piu Sik parade, and until 1978 climbers raced up the bun towers, a practice that was stopped after a collapse and later revived in a controlled form.',
    'The island also has Cheung Po Tsai cave, named for a pirate who operated here in the early nineteenth century, Tung Wan beach with windsurfing, and a mini Great Wall path along the southeastern cliffs. Walking the whole island takes two or three hours. Ferries run frequently from Central, fast and ordinary, and a day here is one of the best things to do in Hong Kong.'
  ],
  see: [
    { n: 'The harbour',
      d: 'A working fishing fleet of trawlers and sampans, with the catch landed and sold on the praya.' },
    { n: 'Pak Tai Temple',
      d: 'From 1783, the religious centre of the island and the focus of the Bun Festival.' },
    { n: 'The Bun Festival',
      d: 'Late spring, with bun towers, the Piu Sik float parade and a controlled revival of the tower climb.' },
    { n: 'The mini Great Wall',
      d: 'A cliff path along the southeastern shore with rock formations and sea views.' },
    { n: 'Cheung Po Tsai cave',
      d: 'Named for an early nineteenth-century pirate, a tight squeeze on the southern headland.' },
    { n: 'The car-free lanes',
      d: 'Bicycles and small service vehicles only, which is why the island feels as it does.' }
  ],
  when: 'October to March. The Bun Festival is in the fourth lunar month, usually May.',
  stay: 'A full day.',
  move: 'Ferry from Central pier 5, fast or ordinary, about thirty-five to sixty minutes. Bicycles for hire.',
  eat: 'Seafood on the praya, fish balls, mango mochi and the giant bun from the festival bakeries.'
},

'MAC-coloane': {
  intro: [
    'Coloane is the southern island of Macau, joined to Taipa by reclaimed land, and it is what the rest of Macau was before the casinos: a village on a harbour with pastel houses, a few churches, hills with walking trails and a couple of beaches, with almost nothing to do, which is the point.',
    'Coloane village has the Chapel of St Francis Xavier, a small 1928 baroque chapel on a square shaded by banyans, a Tam Kung temple at one end, shipyards on stilts along the waterfront, and Lord Stow’s Bakery, where the Portuguese egg tart in its Macanese form was created by an English pharmacist in 1989 and which has a queue most of the day.',
    'Hac Sa beach has black volcanic sand and Fernando’s, a long-standing Portuguese restaurant that takes no bookings and no credit cards. The Coloane trail network goes over the hills with views across to China. Taipa village next door has a row of restored colonial houses as a museum and a street of Macanese restaurants. The whole southern end of the territory is a half day and is the best antidote to the Cotai casino strip, which is visible across the water from most of it.'
  ],
  see: [
    { n: 'Coloane village',
      d: 'Pastel houses round a harbour with stilt shipyards, a banyan square and almost no traffic.' },
    { n: 'The Chapel of St Francis Xavier',
      d: 'A small 1928 baroque chapel on the shaded village square, which is the image of the island.' },
    { n: 'Lord Stow’s egg tarts',
      d: 'Where the Macanese version was created in 1989, with a queue most of the day.' },
    { n: 'Hac Sa beach',
      d: 'Black volcanic sand, with Fernando’s Portuguese restaurant at one end. No bookings, no cards.' },
    { n: 'The Coloane trails',
      d: 'Over the hills with views across the water to mainland China.' },
    { n: 'Taipa village',
      d: 'Next door, with restored colonial houses as a museum and a street of Macanese restaurants.' }
  ],
  when: 'October to December. Summer is humid and typhoon season.',
  stay: 'Half a day.',
  move: 'Buses from the Macau peninsula or the Cotai hotels, about thirty minutes. Walkable once there.',
  eat: 'Egg tarts, Fernando’s at Hac Sa, and the Macanese restaurants in Taipa village.'
},

'CQG-ciqikou': {
  intro: [
    'Ciqikou is an old town on the Jialing river in western Chongqing that was a porcelain shipping port from the Ming, which is what the name means, and it was a working river town until the 1950s. It is now the city’s main heritage attraction and is heavily commercialised.',
    'The main street is solid with snack stalls, souvenir shops and tea houses and is extremely crowded at weekends. What survives behind it is the point: steep stone lanes dropping toward the river, old timber shophouses, the Baolun Temple from the Tang with a Ming hall, and a street pattern that follows the slope rather than a grid, which is a Chongqing characteristic.',
    'The best things are the river frontage early in the morning before the stalls open, the traditional tea houses where storytellers and sichuan opera performers still work in the afternoons, and the twisted baked twists, mahua, which is the local product and is made in front of you. Go on a weekday, arrive by nine, and walk the back lanes rather than the main street. The Hongya Cave and the rest of the city are twenty minutes away by metro.'
  ],
  see: [
    { n: 'The back lanes',
      d: 'Steep stone streets dropping to the river, with old shophouses and almost nobody on them.' },
    { n: 'The tea houses',
      d: 'Traditional rooms where storytellers and Sichuan opera performers still work in the afternoons.' },
    { n: 'Baolun Temple',
      d: 'Tang foundation with a Ming hall, up a lane above the main street, and quiet.' },
    { n: 'Mahua',
      d: 'Twisted baked dough sticks, the local product, made and fried in front of you on the main street.' },
    { n: 'The river frontage',
      d: 'Early in the morning before the stalls open, with the Jialing and the city beyond.' },
    { n: 'The porcelain history',
      d: 'A shipping port for kiln ware from the Ming, which is what the town was for.' }
  ],
  when: 'March to April and October to November. Weekday mornings; weekends are overwhelming.',
  stay: 'Two or three hours.',
  move: 'Metro line 1 to Ciqikou. All on foot, and steep.',
  eat: 'Mahua, Chongqing noodles, and the small restaurants in the back lanes rather than on the main street.'
},

'CQG-wulong': {
  intro: [
    'Wulong is a karst area southeast of Chongqing, UNESCO-listed as part of the South China Karst, and it has three separate major features rather than one: the Three Natural Bridges, the Furong cave and the Houping giant doline group.',
    'The Three Natural Bridges are the headline. Three limestone arches stand in a row across a collapsed cave system, with the valley floor between them reached by a lift and a walkway, and the scale is hard to convey: the arches are over two hundred metres high and span over a hundred metres. Standing underneath them in the sunken valley is the experience. The Tianfu official courier station in the middle of it was a film location for a Zhang Yimou production and for a Transformers film.',
    'Furong cave is one of the better show caves in China, with large chambers and formations, reached by cable car across a gorge. The Longshuixia fissure gorge is a slot canyon with a boardwalk and waterfalls. The Xiannushan grassland above has horse riding in summer and a small ski area in winter. The whole area needs two days and the sites are spread out with their own shuttles.'
  ],
  see: [
    { n: 'The Three Natural Bridges',
      d: 'Three limestone arches over two hundred metres high across a collapsed cave system, walked beneath.' },
    { n: 'The sunken valley',
      d: 'The floor between the arches, reached by lift, with the Tianfu courier station building in it.' },
    { n: 'Furong cave',
      d: 'One of the better show caves in China, with large chambers, reached by cable car over a gorge.' },
    { n: 'Longshuixia fissure gorge',
      d: 'A slot canyon with a boardwalk and waterfalls, cool even in summer.' },
    { n: 'Xiannushan',
      d: 'Grassland above the karst, with horses in summer and a small ski area in winter.' },
    { n: 'The Houping dolines',
      d: 'A group of giant collapse sinkholes, which are the least visited part of the listing.' }
  ],
  when: 'April to June and September to November. Summer is hot in the Chongqing basin but cool in the gorges.',
  stay: 'Two days.',
  move: 'High-speed rail to Wulong from Chongqing, then buses to the separate sites. Shuttles inside each.',
  eat: 'Chongqing food in the town, with the local river fish and the usual quantity of chilli.'
},

'SCH-bipenggou': {
  intro: [
    'Bipenggou is a valley in the Qionglai mountains northwest of Chengdu, at between two thousand four hundred and four thousand metres, and it is primarily an autumn colour destination: larch, maple, birch and poplar turning through late October against conifer forest and snow peaks.',
    'The valley runs about thirty kilometres with a shuttle bus to the upper end and then walking routes along boardwalks past a chain of small lakes and streams, with the upper sections reaching alpine meadow and bare rock. Panyang lake and Hongshi, the red rock area, are the two main objectives.',
    'It is in Li county in the Aba Tibetan and Qiang autonomous prefecture, so the villages around are Qiang, a group with their own language and stone tower architecture, and Taoping Qiang village on the road in is worth a stop for its stone watchtowers. The area is less developed than Jiuzhaigou and much nearer Chengdu, about four hours, which makes it a popular domestic autumn weekend trip and means the colour weeks are busy. Winter brings snow and a small amount of skiing.'
  ],
  see: [
    { n: 'The autumn colour',
      d: 'Late October, larch and maple against conifer and snow, which is the reason to come.' },
    { n: 'Panyang lake',
      d: 'In the upper valley, reflecting the surrounding forest and peaks, reached by boardwalk.' },
    { n: 'Hongshi',
      d: 'The red rock area, where the boulders in the stream are coated in red algae.' },
    { n: 'The upper meadows',
      d: 'Above three thousand five hundred metres, with alpine plants and bare rock above the treeline.' },
    { n: 'Taoping Qiang village',
      d: 'On the road in, with stone watchtowers and the Qiang stone-building tradition.' },
    { n: 'The proximity to Chengdu',
      d: 'Four hours, which makes it far easier than Jiuzhaigou for a short trip.' }
  ],
  when: 'Mid to late October for colour. June to September for walking. Winter has snow and a small ski operation.',
  stay: 'Two nights.',
  move: 'Four hours from Chengdu by bus or car. Shuttle buses inside the valley.',
  eat: 'Guesthouse food in the valley, Qiang and Sichuan dishes, and cured pork.'
},

'SCH-hailuogou': {
  intro: [
    'Hailuogou is a glacier valley on the eastern side of Mount Gongga in western Sichuan, where a glacier descends to about two thousand eight hundred and fifty metres, which is unusually low for this latitude and makes it one of the most accessible glaciers in Asia.',
    'The valley is a developed scenic area with a shuttle bus road up through four camps, a cable car to a viewing platform at three thousand six hundred metres looking at the Gongga face and the great icefall, and walking routes down to the glacier tongue itself. Gongga, at seven thousand five hundred and fifty-six metres, is the highest peak in Sichuan and is visible from the upper platform when the cloud allows.',
    'The other feature is hot springs. Camp two has thermal pools at around fifty degrees at source, piped into bathing pools in forest, which is a good use of an afternoon. The forest in the lower valley is dense and subtropical in character and turns colour in late October. Cloud is frequent and the mountain is often invisible, so two days gives a better chance. A 2022 earthquake damaged parts of the area and some routes have changed, so current conditions are worth checking.'
  ],
  see: [
    { n: 'The glacier tongue',
      d: 'Descending to about two thousand eight hundred and fifty metres, among the most accessible in Asia.' },
    { n: 'The cable car viewpoint',
      d: 'Three thousand six hundred metres, looking at the Gongga face and the icefall.' },
    { n: 'Mount Gongga',
      d: 'Seven thousand five hundred and fifty-six metres, the highest in Sichuan, visible when cloud allows.' },
    { n: 'The hot springs',
      d: 'At camp two, fifty degrees at source, piped into forest bathing pools.' },
    { n: 'The autumn forest',
      d: 'Late October in the lower valley, which is dense and subtropical in character.' },
    { n: 'Staying two days',
      d: 'Cloud hides the mountain often enough that one day is a gamble.' }
  ],
  when: 'April to June and September to November. Check current access; a 2022 earthquake changed some routes.',
  stay: 'Two nights in the valley camps.',
  move: 'Seven to eight hours from Chengdu by bus or car. Shuttle buses between the camps inside.',
  eat: 'Camp guesthouse food, Sichuan dishes and yak. Limited choice at the upper camps.'
},

'ANH-chengkan': {
  intro: [
    'Chengkan is a Huizhou village in southern Anhui laid out on Bagua principles: the stream was diverted into an S-curve through the middle to make a taiji figure, the eight lanes correspond to the eight trigrams, and the whole plan was set out by a Song-era geomancer of the Luo family who still make up most of the village.',
    'It is far less visited than Hongcun and Xidi, which are twenty minutes away, and it has more surviving Ming buildings than either: around a hundred and fifty listed structures including the Baolun Hall, a Ming ancestral hall of 1542 with a hundred-odd timber columns, carved beams and a scale that is startling for a village.',
    'The village is genuinely lived in and partly dilapidated, with buildings propped and roofs patched, which is more interesting than a restored one and also means some are closed. The Luo Dongshu ancestral hall, the Zhongying Street, the stone bridges over the taiji stream and the carved gateways are the rest. It is a half day and makes a good third village after the two famous ones, or a better first one if you would rather see Huizhou architecture without crowds.'
  ],
  see: [
    { n: 'Baolun Hall',
      d: 'A Ming ancestral hall of 1542 with a hundred-odd timber columns and carved beams, at startling scale.' },
    { n: 'The Bagua plan',
      d: 'The stream diverted into a taiji S-curve and eight lanes set to the trigrams, laid out by a Song geomancer.' },
    { n: 'The Ming buildings',
      d: 'Around a hundred and fifty listed structures, more surviving Ming work than Hongcun or Xidi.' },
    { n: 'The lived-in condition',
      d: 'Propped beams and patched roofs rather than full restoration, which is more interesting and partly closed.' },
    { n: 'The taiji stream',
      d: 'Running through the middle with stone bridges over it, which is the organising element of the plan.' },
    { n: 'The quiet',
      d: 'Twenty minutes from the famous villages and visited by a fraction of the people.' }
  ],
  when: 'April to May and October to November.',
  stay: 'Half a day.',
  move: 'Twenty minutes from Huangshan city or from Hongcun by taxi or bus.',
  eat: 'Anhui food in the village: stinky mandarin fish, bamboo and hill vegetables.'
},

'GDG-foshan': {
  intro: [
    'Foshan, half an hour from Guangzhou by metro, is where southern Chinese martial arts come from: Wong Fei-hung, Ip Man and Bruce Lee’s ancestral village are all connected to the city, and Hung Ga and Wing Chun both developed here. It is also a ceramics town and a Cantonese opera centre.',
    'The Ancestral Temple, Zumiao, founded in 1078 and rebuilt in the Ming, is the central site and is much better than it sounds: a Taoist temple to the Northern Emperor with extraordinary roof ridges covered in Shiwan ceramic figures, carved stone, bronze work and a lion dance performance ground. The Wong Fei-hung and Ip Man memorial halls are in the same complex.',
    'Shiwan, the pottery district, has the Nanfeng Ancient Kiln, a dragon kiln that has been firing continuously since the Ming, which is one of the oldest continuously operating kilns in the world, with studios around it. The Liang Garden is a Qing scholar garden. Cantonese opera has a dedicated museum and the city still has performance venues. Foshan is also a serious food town for Cantonese cooking, with Shunde district nearby having a reputation as the best place to eat in Guangdong.'
  ],
  see: [
    { n: 'The Ancestral Temple',
      d: 'From 1078, with roof ridges covered in Shiwan ceramic figures, plus the martial arts memorial halls.' },
    { n: 'The Nanfeng kiln',
      d: 'A dragon kiln firing continuously since the Ming, one of the oldest working kilns anywhere.' },
    { n: 'The martial arts halls',
      d: 'Wong Fei-hung and Ip Man, in the temple complex, with demonstrations at set times.' },
    { n: 'Shunde',
      d: 'The neighbouring district with a reputation for the best Cantonese food in the province.' },
    { n: 'Liang Garden',
      d: 'A Qing scholar garden in the city, small and well restored.' },
    { n: 'The lion dance',
      d: 'Performed at the Ancestral Temple, which is the home of the southern lion tradition.' }
  ],
  when: 'October to December and March to April. Summer is hot and humid.',
  stay: 'A full day, or a night for the food.',
  move: 'Guangzhou metro line 1 connects to the Foshan line. Half an hour from central Guangzhou.',
  eat: 'Shunde Cantonese: raw fish slices, double-boiled soups, stir-fried milk and the fish congee.'
},

'YUN-xishuangbanna': {
  intro: [
    'Xishuangbanna is the southern tip of Yunnan where it meets Laos and Myanmar, and it is tropical: monsoon rainforest, rubber and tea plantations, stupas rather than pagodas, and a Dai population whose language, script, Theravada Buddhism and food belong to the Tai world of Thailand and Laos rather than to China.',
    'Jinghong is the capital, a river city on the Mekong with a night market and the Manting park, and it is the base. The Tropical Botanical Garden at Menglun, two hours east, is the serious attraction: eleven hundred hectares of collected tropical plants, run by the Chinese Academy of Sciences, with a patch of original rainforest attached, and it is one of the best botanical gardens in Asia.',
    'The Dai villages around Menghan and Ganlanba have stilt houses, temples and the Water Splashing Festival in mid-April, which is Songkran under another name and is the biggest event of the year here. Menglun and Mengla run down to the Laos border. The tea is Pu\'er, grown on the ancient tea mountains around Menghai and Yiwu, with old tree gardens and processing you can visit. The Wild Elephant Valley north of Jinghong is where the remaining wild Asian elephants are.'
  ],
  see: [
    { n: 'The Tropical Botanical Garden',
      d: 'Eleven hundred hectares at Menglun run by the Academy of Sciences, with original rainforest attached.' },
    { n: 'The Dai villages',
      d: 'Stilt houses and Theravada temples around Ganlanba and Menghan, with a Tai rather than Chinese culture.' },
    { n: 'The Water Splashing Festival',
      d: 'Mid-April, which is Songkran, and the largest event in the region.' },
    { n: 'The Pu’er tea mountains',
      d: 'Old tree gardens round Menghai and Yiwu, with processing and tasting at the villages.' },
    { n: 'Jinghong night market',
      d: 'Dai and Burmese food, grilled fish, pineapple rice and tropical fruit along the Mekong.' },
    { n: 'The Wild Elephant Valley',
      d: 'North of Jinghong, where the remaining wild Asian elephants in China live.' }
  ],
  when: 'November to April is the dry season and the best time. Mid-April for the festival. May to October is wet.',
  stay: 'Four or five nights.',
  move: 'Fly to Jinghong, or the China-Laos railway from Kunming in three hours. Buses to the villages.',
  eat: 'Dai food: grilled fish in banana leaf, pineapple rice, sour bamboo shoots and the chilli dips.'
},

'YUN-tengchong': {
  intro: [
    'Tengchong is in western Yunnan near the Myanmar border, on a volcanic field of about seventy cones with hot springs, and it was a jade and caravan trading town on the Burma route, which is why it has more money and more substantial architecture than its size suggests.',
    'Heshun, three kilometres out, is the reason to come: a village founded in the Ming by caravan traders and later by overseas Chinese who sent money back from Burma, with a stone-paved main street, washing pavilions along the stream, ancestral halls, a 1928 library that was one of the first rural libraries in China, and a general atmosphere of a place that was prosperous and literate.',
    'The volcanic field has the Dakongshan and Xiaokongshan cones, climbable in half an hour, and the Rehai geothermal area with a boiling pool and bathing complexes. The Beihai wetland is a floating grass mat you can walk on. The National Memorial Cemetery commemorates the Chinese Expeditionary Force who fought the Japanese here in 1944 in one of the hardest campaigns of the war in China, and the museum attached is serious. The jade market still trades Burmese stone.'
  ],
  see: [
    { n: 'Heshun village',
      d: 'A Ming caravan village with a stone street, washing pavilions and a 1928 rural library.' },
    { n: 'The volcanic cones',
      d: 'Dakongshan and Xiaokongshan, climbable in half an hour, in a field of about seventy.' },
    { n: 'Rehai',
      d: 'The geothermal area with a boiling pool and hot spring bathing complexes.' },
    { n: 'The war cemetery',
      d: 'To the Chinese Expeditionary Force who fought here in 1944, with a serious museum attached.' },
    { n: 'The Beihai wetland',
      d: 'A floating mat of grass over water that you can walk on, which is unusual and worth an hour.' },
    { n: 'The jade market',
      d: 'Still trading Burmese stone, which is what the town was built on.' }
  ],
  when: 'October to April is dry and clear. Rhododendrons and rapeseed in spring.',
  stay: 'Three nights.',
  move: 'Fly to Tengchong, or six hours by road from Dali. Buses and taxis to Heshun and the volcanic sites.',
  eat: 'Tengchong food: erkuai rice cakes, the local beef hotpot and Burmese-influenced dishes.'
},

'YUN-lugu': {
  intro: [
    'Lugu Lake sits at two thousand seven hundred metres on the border between Yunnan and Sichuan, about fifty square kilometres of clear water ringed by forested hills, and it is the home of the Mosuo, who are one of the few remaining matrilineal societies anywhere.',
    'Mosuo households are headed by women, property and family name pass through the female line, and the traditional arrangement called walking marriage means men visit their partners at night and return to their mother’s house in the morning, with children raised by the mother’s family and no shared household between partners. It is a genuinely different social structure and is often reduced to a tourist curiosity, which is worth resisting.',
    'The lake itself is the other attraction: a loop road of about eighty kilometres, pig-trough canoes poled out to the islands, the Lige and Luoshui villages on the shore, Gemu mountain above with a cable car, and the Caohai reed marsh at the eastern end with a wooden walkway bridge across it. Tourism has grown fast and Luoshui is now a guesthouse strip; Lige is quieter and the Sichuan side quieter still. Dawn on the water is worth getting up for.'
  ],
  see: [
    { n: 'The lake',
      d: 'Fifty square kilometres of clear water at two thousand seven hundred metres, with an eighty-kilometre loop road.' },
    { n: 'The Mosuo society',
      d: 'Matrilineal households with property and name through the female line, which is genuinely rare.' },
    { n: 'A pig-trough canoe',
      d: 'Poled out to the islands by Mosuo boatwomen, which is how the lake has always been crossed.' },
    { n: 'Gemu mountain',
      d: 'Above the lake with a cable car, sacred to the Mosuo as a goddess mountain.' },
    { n: 'The Caohai walkway',
      d: 'A long wooden bridge over the reed marsh at the eastern end, best at dawn.' },
    { n: 'Lige',
      d: 'A quieter village on a peninsula, better than the main Luoshui strip.' }
  ],
  when: 'March to May and September to November. Winter is cold and clear; summer brings rain.',
  stay: 'Two or three nights.',
  move: 'Buses from Lijiang, about seven hours, or from Xichang on the Sichuan side. Minibuses round the lake.',
  eat: 'Mosuo food: preserved pork, lake fish, buckwheat cakes and sulima wine.'
},

'YUN-nujiang': {
  intro: [
    'The Nujiang valley in northwestern Yunnan carries the Salween river south between the Gaoligong and Biluo ranges, in a gorge that runs for over three hundred kilometres with walls rising three thousand metres above the water, and it is one of the three parallel rivers of the UNESCO listing, alongside the Mekong and the Yangtze.',
    'It is remote and was until recently almost roadless. The population is Lisu, Nu, Dulong and Tibetan, and an unusual proportion are Christian, converted by French Catholic and later Protestant missionaries who reached the valley in the late nineteenth century, so there are churches in villages where you would not expect them and hymn singing in Lisu.',
    'The road runs north from Liuku through Fugong to Bingzhongluo, which is the end of the valley before Tibet and the usual destination: a village in a bowl with the First Bend of the Nu below it, a Catholic church, and walking routes up the side valleys. Along the way are the Stone Moon, a hole in a ridge high above the river, zip-line river crossings still in use in places, and the Dulong valley over a pass to the west, which has the tattooed-face Dulong women, now very few and very old. Roads are improving but journeys remain long.'
  ],
  see: [
    { n: 'Bingzhongluo',
      d: 'The village at the head of the valley with the First Bend of the Nu below it and a Catholic church.' },
    { n: 'The gorge',
      d: 'Walls rising three thousand metres above the river over more than three hundred kilometres.' },
    { n: 'The Christian villages',
      d: 'Churches and Lisu hymn singing from nineteenth-century French and later Protestant missions.' },
    { n: 'The Stone Moon',
      d: 'A natural hole through a ridge high above the river, visible from the road near Fugong.' },
    { n: 'The Dulong valley',
      d: 'Over a pass to the west, with the last of the tattooed-face Dulong women, very few and very old.' },
    { n: 'Walking the side valleys',
      d: 'Up from Bingzhongluo toward the Tibetan border, through terraced villages and forest.' }
  ],
  when: 'October to May is the dry season. Summer rain brings landslides that close the road.',
  stay: 'Four or five nights, given the travel times.',
  move: 'Fly to Baoshan or Lijiang then long bus journeys north. A chartered car is far more practical.',
  eat: 'Lisu and Nu food, cured pork, buckwheat and the local corn wine.'
},

'YUN-wild-elephant': {
  intro: [
    'The Wild Elephant Valley is a reserve about forty kilometres north of Jinghong in Xishuangbanna, and it is the most accessible place in China to be in the habitat of wild Asian elephants, of which perhaps three hundred remain in the country, almost all of them in this prefecture.',
    'Seeing a wild one is a matter of luck rather than planning: the herds move through a large area of forest and the reserve covers only part of it. What the site reliably offers is a cable car over the rainforest canopy, a long boardwalk through forest, a butterfly garden, a bird area, and captive elephants used in demonstrations, which are the usual elephant show arrangement and are worth skipping on welfare grounds.',
    'The reserve is honest about the odds on wild sightings and the canopy cable car is genuinely good, giving a view down into tropical forest that you cannot get from the ground. The wider story is more interesting than the site: elephant numbers in Yunnan have risen under protection while their forest has been fragmented by rubber plantations, so herds now move through farmland, which produced the much-reported 2021 journey of a herd that walked five hundred kilometres north toward Kunming before being guided home.'
  ],
  see: [
    { n: 'The canopy cable car',
      d: 'Over tropical rainforest, giving a view down into the canopy that the ground cannot.' },
    { n: 'The forest boardwalk',
      d: 'A long raised walk through the reserve, with good birding early in the morning.' },
    { n: 'The chance of wild elephants',
      d: 'Real but low. The herds range beyond the reserve and sightings are luck.' },
    { n: 'The butterfly garden',
      d: 'Well stocked, and Xishuangbanna has exceptional butterfly diversity.' },
    { n: 'The conservation story',
      d: 'Numbers rising under protection while forest fragments, which is why herds now cross farmland.' },
    { n: 'Skipping the shows',
      d: 'The captive elephant demonstrations are the standard arrangement and are better avoided.' }
  ],
  when: 'November to April, the dry season. Early morning for wildlife of any kind.',
  stay: 'Half a day.',
  move: 'Forty kilometres north of Jinghong by bus or taxi, about an hour.',
  eat: 'Basic food at the gate. Jinghong night market afterward.'
},

'HAI-yalong': {
  intro: [
    'Yalong Bay is the main resort bay at Sanya on Hainan, a crescent of about seven kilometres of white sand with clear water, backed by a line of international hotels, and it is the best beach in China by most measures of sand, water clarity and swimming conditions.',
    'The bay faces south and is sheltered, so the water is usually calm, and the sand is fine and pale, which is unlike most of the Chinese coast. It is public, so the hotel frontages are accessible along the beach, and there is a central public access point with showers and loungers for hire.',
    'The usual warnings apply: this is a developed resort bay rather than a wild beach, it is very busy from December to February and at Spring Festival, water sports touts operate along the sand, and prices in season are high. What makes it worth it is a January sea temperature around twenty-four degrees. The Yalong Bay Tropical Paradise Forest Park on the hill behind has walkways, a glass bridge and the view down over the bay, and the Wuzhizhou island snorkelling is twenty minutes up the coast.'
  ],
  see: [
    { n: 'The beach',
      d: 'Seven kilometres of fine pale sand with clear calm water, which is the best in China.' },
    { n: 'The January sea',
      d: 'Around twenty-four degrees when most of China is freezing, which is the whole point.' },
    { n: 'The Forest Park',
      d: 'On the hill behind, with walkways, a glass bridge and the view down the length of the bay.' },
    { n: 'Wuzhizhou island',
      d: 'Twenty minutes up the coast, with the best snorkelling and diving in the area.' },
    { n: 'The public access',
      d: 'The whole beach is public, with a central access point, showers and loungers for hire.' },
    { n: 'Avoiding Spring Festival',
      d: 'The holiday fills every hotel and multiplies prices across the island.' }
  ],
  when: 'November to April. May to October is hot, wet and typhoon season. Avoid Spring Festival.',
  stay: 'Four or five nights.',
  move: 'Twenty-five minutes from Sanya airport by taxi. Buses along the coast road.',
  eat: 'Hotel restaurants, or the Sanya seafood markets where you buy and have it cooked.'
},

'HAI-wuzhizhou': {
  intro: [
    'Wuzhizhou is a small island about two kilometres off the Hainan coast northeast of Sanya, roughly one and a half square kilometres, and it has the clearest water in the area, with visibility often over fifteen metres, which makes it the diving and snorkelling destination for the region.',
    'The island is run as a single managed attraction with a ticket covering the ferry, and it is busy: scheduled boats, a buggy circuit round the island, platforms for water sports and a lot of queueing at peak times. Going on the first ferry of the day avoids most of that.',
    'What it has is good reef in parts, a drop-off on the eastern side for diving, and a set of rocky coves and viewpoints round the perimeter path, with the Guanyin statue and the Lovers’ Bridge, which is a wooden pier that has become a photograph queue. Snorkelling and introductory dives are sold on the island, as is parasailing and the rest. Coral condition has suffered from visitor numbers and from warming, which is worth knowing. The island can be done in half a day from Sanya.'
  ],
  see: [
    { n: 'The water clarity',
      d: 'Often over fifteen metres of visibility, which is the best in the Sanya area.' },
    { n: 'Diving the eastern drop-off',
      d: 'The deeper side of the island, where the reef is in better condition.' },
    { n: 'The perimeter path',
      d: 'Round the island past rocky coves and viewpoints, walkable in about ninety minutes.' },
    { n: 'The first ferry',
      d: 'Before the day crowd, which makes a real difference to the experience.' },
    { n: 'The Lovers’ Bridge',
      d: 'A wooden pier on the northern shore that has become a photograph queue.' },
    { n: 'The coral condition',
      d: 'Degraded by visitor numbers and warming, which is visible in the shallows.' }
  ],
  when: 'November to April. Ferries suspend in rough weather and in typhoon season.',
  stay: 'Half a day.',
  move: 'Bus or taxi to Haitang Bay pier, then the ferry, which is included in the ticket.',
  eat: 'Restaurants on the island, overpriced. Sanya for seafood afterward.'
},

'HAI-wuzhishan': {
  intro: [
    'Wuzhishan, the five finger mountain, rises to one thousand eight hundred and sixty-seven metres in the interior of Hainan and is the highest point on the island, and the range around it holds the last substantial tropical rainforest in China outside Xishuangbanna.',
    'This is the Li and Miao heartland, and the interior is a different island from the coastal resorts: villages with thatched boat-shaped houses in a few preserved examples, rubber and betel plantations, rivers for rafting, and a climate that is cooler and far wetter than the coast.',
    'The summit climb is a real one: around five hours up and back from the trailhead on a rough path through forest, often wet, with leeches in the undergrowth in summer and a view that is frequently clouded out. The Wuzhishan Tropical Rainforest park has shorter boardwalk routes and a canopy walk. Rafting on the Changhua river is popular. The Hainan gibbon, the rarest primate in the world with a population in the low tens, survives in the Bawangling reserve to the west, which is not generally open but which the region is known for.'
  ],
  see: [
    { n: 'The summit climb',
      d: 'Five hours up and back on a rough forest path, often wet, with a frequently clouded summit.' },
    { n: 'The rainforest park',
      d: 'Boardwalk routes and a canopy walk through the best remaining lowland forest on the island.' },
    { n: 'The Li villages',
      d: 'With a few preserved boat-shaped thatched houses, and weaving and tattoo traditions among the oldest women.' },
    { n: 'River rafting',
      d: 'On the Changhua, which is the most popular activity in the interior.' },
    { n: 'The interior climate',
      d: 'Cooler and much wetter than the coast, which is why the forest is here.' },
    { n: 'The Hainan gibbon',
      d: 'The rarest primate in the world, in the Bawangling reserve west of here, with a population in the low tens.' }
  ],
  when: 'November to April. Summer is extremely wet and the trails become difficult.',
  stay: 'Two nights.',
  move: 'High-speed rail to Wuzhishan on the central line, or buses from Sanya, about two hours.',
  eat: 'Li food: bamboo rice, wild vegetables, mountain chicken and the local rice wine.'
},

'HAI-haikou': {
  intro: [
    'Haikou is the capital of Hainan at the northern end of the island, a city of about three million that most visitors fly over on the way to Sanya, and it is the more interesting of the two: a real working city with a colonial-era arcade quarter rather than a resort strip.',
    'The Qilou Old Street, around Zhongshan and Bo’ai roads, is several blocks of arcaded shophouses built from the 1870s onward by returning overseas Chinese from Southeast Asia, in a style that is Nanyang rather than Chinese, with deep five-foot ways, ornamental facades and a lot of surviving detail. Much of it has been restored and some is still decaying.',
    'The Hairui tomb and the Wugong Temple commemorate officials exiled here, which was Hainan’s role for most of Chinese history. The Volcanic Cluster Global Geopark south of the city has craters and lava tube caves. Xiuying has the Hainan Museum. The food is the real draw: Hainan chicken rice in its original form, Wenchang chicken, the Qingbuliang dessert, and the old tea houses where locals sit for hours. Haikou is also where the island’s coffee culture, brought back from Southeast Asia, is strongest.'
  ],
  see: [
    { n: 'Qilou Old Street',
      d: 'Blocks of arcaded Nanyang shophouses from the 1870s, built by returning overseas Chinese.' },
    { n: 'The old tea houses',
      d: 'Where locals sit for hours over tea and snacks, which is the social institution of the city.' },
    { n: 'The Volcanic Geopark',
      d: 'Craters and lava tube caves south of the city, walkable and little visited.' },
    { n: 'Wenchang chicken',
      d: 'The original of what became Hainanese chicken rice across Southeast Asia.' },
    { n: 'The Hainan Museum',
      d: 'Good on the island’s Li and Miao cultures and on its history as a place of exile.' },
    { n: 'The coffee',
      d: 'Brought back from Southeast Asia, and stronger here than anywhere else in China.' }
  ],
  when: 'November to April. Summer is hot, wet and typhoon season.',
  stay: 'Two nights.',
  move: 'Airport, and the high-speed ring railway round the island. Buses and taxis in the city.',
  eat: 'Wenchang chicken, Hainan rice noodles, qingbuliang, seafood, and coffee at an old tea house.'
},

'HAI-boao': {
  intro: [
    'Boao is a small town on the east coast of Hainan where three rivers meet the sea behind a long sand spit, and it is known in China as the venue for the Boao Forum for Asia, an annual conference held here since 2001, which funded a good deal of development.',
    'The geography is the attraction. The Wanquan river runs parallel to the coast behind a narrow strip of sand, the Yudai Beach, which separates fresh water from sea for several kilometres before the mouth, and walking that strip with river on one side and ocean on the other is the thing to do here.',
    'The town itself is low-rise and quiet out of conference season, with a few hotels, seafood restaurants on the river and boats out to the sandbar. The east coast either side has better and emptier beaches than Sanya: Shimei Bay and Riyue Bay to the south are the surf spots, with board hire and schools, and Shenzhou Peninsula has long empty sand. The whole east coast is accessible on the high-speed ring railway, which makes a beach-hopping trip straightforward.'
  ],
  see: [
    { n: 'Yudai Beach',
      d: 'A narrow sand strip with the Wanquan river on one side and the ocean on the other for several kilometres.' },
    { n: 'The river mouth',
      d: 'Where three rivers meet the sea, reached by boat from the town.' },
    { n: 'Riyue Bay',
      d: 'South of here, the main surf break on the island, with board hire and schools.' },
    { n: 'Shimei Bay',
      d: 'A long crescent with better surf than Sanya and far fewer people.' },
    { n: 'The Shenzhou Peninsula',
      d: 'Long empty sand north of Riyue, with little development.' },
    { n: 'The quiet',
      d: 'Out of conference season, a low-rise town with seafood restaurants and not much else.' }
  ],
  when: 'November to April. Surf is best from October to March. Summer is typhoon season.',
  stay: 'Two or three nights.',
  move: 'High-speed ring railway to Boao or Qionghai, then a short taxi. Buses along the coast.',
  eat: 'Hainan seafood on the river, Jiaji duck, which is the local dish, and coconut everything.'
},

'GXI-beihai': {
  intro: [
    'Beihai is a port on the Guangxi coast with a colonial-era quarter and a long beach, and it is the jumping-off point for Weizhou island, which is the largest and youngest volcanic island in China and the better part of a trip here.',
    'The city has the Beihai Old Street, one point five kilometres of arcaded shophouses from the 1880s onward built during the period when Beihai was a treaty port, with British, German and French consulates surviving nearby, and Silver Beach, a twenty-four kilometre stretch of fine pale sand that is heavily used in summer.',
    'Weizhou, an hour and a half by ferry, is a volcanic island of about twenty-five square kilometres with cliffs of layered tuff and basalt, black sand coves, coral in the shallows, a Gothic Catholic church built by French missionaries in 1869 from coral stone, and a banana and papaya farming population. The Crocodile Mountain geology, the Five Coloured Beach and the Dishui village sunset are the sights. Ferries sell out in season and the island caps daily visitors, so book ahead.'
  ],
  see: [
    { n: 'Weizhou island',
      d: 'A volcanic island with tuff cliffs, black sand coves and coral in the shallows, ninety minutes by ferry.' },
    { n: 'The coral stone church',
      d: 'Built by French missionaries in 1869 from coral blocks, Gothic, and still in use.' },
    { n: 'Beihai Old Street',
      d: 'One and a half kilometres of arcaded treaty-port shophouses from the 1880s.' },
    { n: 'Silver Beach',
      d: 'Twenty-four kilometres of fine pale sand, which is the city’s main summer draw.' },
    { n: 'The volcanic geology',
      d: 'Layered tuff and basalt cliffs on Weizhou, the youngest volcanic island in China.' },
    { n: 'The consulates',
      d: 'British, German and French buildings surviving from the treaty-port period.' }
  ],
  when: 'October to December and March to May. Ferries book out in season; summer is typhoon season.',
  stay: 'Three nights including two on Weizhou.',
  move: 'High-speed rail to Beihai. Ferries to Weizhou need booking ahead; the island caps daily visitors.',
  eat: 'Guangxi coastal food, oysters, and the Weizhou banana and seafood.'
},

'FUJ-fuzhou': {
  intro: [
    'Fuzhou is the capital of Fujian and is usually passed over for Xiamen, which is a mistake because of Sanfang Qixiang, three lanes and seven alleys, a quarter of forty hectares in the city centre holding over two hundred historic buildings and the former residences of a remarkable number of significant figures.',
    'The quarter was the residential district of the scholar-official class from the Tang onward, and the people who lived in those houses include Lin Zexu, the official who destroyed the opium stocks at Canton and triggered the first Opium War, Yan Fu, who translated Darwin, Huxley and Adam Smith into Chinese, and Shen Baozhen, who founded the Chinese navy. Several houses are open as museums.',
    'The restoration is heavy and the main lanes are commercial, with the usual snack and souvenir operation, but the side alleys have intact walls, carved gateways and courtyard houses, and the density of history is unusual. Beyond the quarter, Fuzhou has the Yushan and Wushan hills in the centre, the Xichan and Yongquan temples, and hot springs under the city. The food includes fish ball soup, Buddha jumps over the wall, which originated here, and the Fuzhou fish noodles.'
  ],
  see: [
    { n: 'Sanfang Qixiang',
      d: 'Three lanes and seven alleys of courtyard houses, with over two hundred historic buildings.' },
    { n: 'Lin Zexu’s residence',
      d: 'The official who destroyed the Canton opium stocks and triggered the first Opium War.' },
    { n: 'Yan Fu’s house',
      d: 'The translator who brought Darwin, Huxley and Adam Smith into Chinese.' },
    { n: 'The side alleys',
      d: 'Off the commercial main lanes, with intact walls, carved gateways and quiet courtyards.' },
    { n: 'Yongquan Temple',
      d: 'On Gushan east of the city, a large working monastery with a long stone stair approach.' },
    { n: 'The hot springs',
      d: 'Under the city itself, piped into bathhouses, which Fuzhou has had since the Tang.' }
  ],
  when: 'October to December and March to May. Summer is hot, humid and typhoon season.',
  stay: 'Two nights.',
  move: 'High-speed rail and an airport, with a metro. The quarter is central and on foot.',
  eat: 'Fish ball soup, Buddha jumps over the wall, lychee pork and the Fuzhou fish noodles.'
},

'FUJ-chongwu': {
  intro: [
    'Chongwu is a walled coastal town on a headland in Fujian with a Ming granite wall built in 1387 as a defence against Japanese pirates, about two and a half kilometres round, which is one of the best preserved stone town walls in China and is still walkable most of its length.',
    'Inside the wall the old town survives as lanes of stone houses with the local oyster-shell mortar, temples, and a working fishing community. The wall has four gates, towers and a sea frontage, and the view from the seaward side over the rocks and the beach is the best part.',
    'The other thing here is the Hui\'an women, from the surrounding villages, whose traditional dress is a short top leaving the midriff bare, wide black trousers, a silver belt and a headscarf under a yellow conical hat, and who historically did the heavy construction and fishing work while the men went to sea or emigrated. The dress is still worn by older women and at festivals. Chongwu also has a stone carving industry, which has produced a large and eccentric sculpture park along the shore. Quanzhou is forty minutes away.'
  ],
  see: [
    { n: 'The Ming wall',
      d: 'Two and a half kilometres of granite from 1387, built against Japanese pirates, and walkable.' },
    { n: 'The seaward frontage',
      d: 'Where the wall meets the rocks and the beach, which is the best section to walk.' },
    { n: 'The old town lanes',
      d: 'Stone houses with oyster-shell mortar, temples and a working fishing community.' },
    { n: 'The Hui’an women',
      d: 'A distinctive traditional dress, still worn by older women, from a community where women did the heavy work.' },
    { n: 'The stone carving',
      d: 'A local industry that has produced a large and eccentric sculpture park along the shore.' },
    { n: 'Quanzhou',
      d: 'Forty minutes away, the great medieval port, which is the natural pairing.' }
  ],
  when: 'October to December and March to May. Summer is hot and typhoon season.',
  stay: 'Half a day.',
  move: 'Bus from Quanzhou, about an hour. The town is small and on foot.',
  eat: 'Fujian coastal food: oysters, razor clams, fish noodles and the local seafood congee.'
},

'FUJ-pingtan': {
  intro: [
    'Pingtan is an island off the Fujian coast, the fifth largest in China, and it is the closest point in mainland China to Taiwan, about a hundred and twenty-six kilometres, which has shaped its history and its present as a designated experimental zone for cross-strait trade.',
    'What brings visitors now is two things. The stone villages, built of blocks of local granite in blue, grey and ochre with tiled roofs weighted down against typhoons, are unlike anything else on the coast, and the ones at Beigang and Bailu are the photographed ones. The other is the blue tears, a bioluminescent algal bloom that lights the surf at night from around April to June, which has become a major domestic draw.',
    'The island also has long sand beaches, the Tanyang and Longfengtou stretches being the main ones, surf at Longwangtou, and the Haitan Ancient City, which is a recent reconstruction. Bridges now connect the island to the mainland and a high-speed rail line reaches it, which has made it much easier to get to and considerably busier. The wind is constant, which is why the island is full of wind turbines and why the kitesurfing is good.'
  ],
  see: [
    { n: 'The stone villages',
      d: 'Granite blocks in blue, grey and ochre with weighted tiled roofs, at Beigang and Bailu.' },
    { n: 'The blue tears',
      d: 'Bioluminescent algae lighting the surf at night, roughly April to June, which draws large crowds.' },
    { n: 'The beaches',
      d: 'Long sand at Tanyang and Longfengtou, with surf and kitesurfing at Longwangtou.' },
    { n: 'The wind',
      d: 'Constant, which is why the island is covered in turbines and the kitesurfing is good.' },
    { n: 'The proximity to Taiwan',
      d: 'A hundred and twenty-six kilometres, the closest mainland point, which shapes the island’s politics.' },
    { n: 'Bantian Rock',
      d: 'A sea stack formation on the eastern shore, which is the island’s emblem.' }
  ],
  when: 'April to June for the blue tears. October to December for weather. Summer is typhoon season.',
  stay: 'Two nights.',
  move: 'High-speed rail to Pingtan from Fuzhou, under an hour, over the sea bridge. A car is useful on the island.',
  eat: 'Fujian seafood, the local fish balls and the island’s sweet potato dishes.'
},

'SHX-hanyangling': {
  intro: [
    'Hanyangling is the tomb of the Han emperor Jing, who died in 141 BC, north of Xi’an, and it is the best-presented archaeological site in the region because of how it is displayed: an underground museum built over the excavated burial pits with glass floors and walls, so you walk directly above the figures where they were found.',
    'The Han burial figures are a different thing from the Qin terracotta army. They are about a third life size, were made with movable wooden arms and dressed in silk clothing with miniature weapons, all of which has rotted away, leaving naked armless torsos in ranks. There are also thousands of animals, pigs, sheep, dogs, goats and oxen, and figures of officials, servants and eunuchs, which together depict a household and an economy rather than an army.',
    'The glass-floor presentation is unusual in China and genuinely effective: the pits are kept at controlled humidity, lit low, and you see the excavation as excavation. There is a separate exhibition hall with the best objects. The site gets a tiny fraction of the terracotta army’s visitors despite being a twenty-minute drive from the airport, and anyone with an afternoon in Xi’an should consider it over a second museum.'
  ],
  see: [
    { n: 'The glass-floor pits',
      d: 'Walking directly above the excavated figures where they were found, at controlled humidity.' },
    { n: 'The Han figures',
      d: 'A third life size, originally with wooden arms and silk clothing, now armless torsos in ranks.' },
    { n: 'The animal figures',
      d: 'Thousands of pigs, sheep, dogs and oxen, depicting an economy rather than an army.' },
    { n: 'The exhibition hall',
      d: 'Separate, with the best objects and clear explanation of Han burial practice.' },
    { n: 'The contrast with the Qin army',
      d: 'A household and a state rather than a military force, which is a different conception of the afterlife.' },
    { n: 'The quiet',
      d: 'A tiny fraction of the terracotta army’s visitors, twenty minutes from Xi’an airport.' }
  ],
  when: 'April to May and September to October. Closed Mondays in some seasons.',
  stay: 'Two hours.',
  move: 'Twenty minutes from Xi’an Xianyang airport, or forty minutes from the city by taxi.',
  eat: 'Nothing on site. Xi’an or Xianyang.'
},

'SHX-qianling': {
  intro: [
    'Qianling, eighty kilometres northwest of Xi’an, is the joint tomb of the Tang emperor Gaozong and the empress Wu Zetian, the only woman to rule China in her own right as emperor, who died in 705. The tomb itself is a natural hill, unexcavated, and is believed to be intact.',
    'The approach is the thing. A long spirit way climbs between two conical hills to the tomb mount, lined with pairs of stone columns, winged horses, birds, horses with grooms and officials, and then sixty-one headless statues of foreign envoys who attended Gaozong’s funeral, each originally labelled with a name and a kingdom, which is a remarkable document of Tang international reach. Why they are headless is unresolved.',
    'Two steles stand before the mount: the述聖記 praising Gaozong, written by Wu Zetian, and the Wordless Stele, left blank, whose emptiness has been read as everything from modesty to a deliberate refusal to let others judge her. Satellite tombs around the site have been excavated, and the tomb of Princess Yongtai has murals and a descending passage you can walk down, which is the best of them.'
  ],
  see: [
    { n: 'The spirit way',
      d: 'A long climb between two hills lined with stone columns, winged horses and officials.' },
    { n: 'The sixty-one envoys',
      d: 'Headless statues of foreign ambassadors at Gaozong’s funeral, each originally labelled by kingdom.' },
    { n: 'The Wordless Stele',
      d: 'Wu Zetian’s own monument, left entirely blank, which has been read a dozen ways.' },
    { n: 'The tomb mount',
      d: 'A natural hill, unexcavated and believed intact, which is the only Tang imperial tomb in that condition.' },
    { n: 'Princess Yongtai’s tomb',
      d: 'A satellite tomb with a descending passage you can walk down and surviving wall murals.' },
    { n: 'Zhaoling and the other satellites',
      d: 'Several excavated tombs of princes and officials in the surrounding fields.' }
  ],
  when: 'April to May and September to October.',
  stay: 'Half a day.',
  move: 'Eighty kilometres northwest of Xi’an, about ninety minutes by car. Usually combined with Famen Temple.',
  eat: 'Qianxian for the local guokui flatbread and noodles.'
},

'SHX-bell-tower': {
  intro: [
    'The Bell Tower and the Drum Tower stand a few hundred metres apart at the centre of the walled city of Xi’an, and they are the two structures that organise the old city: the Bell Tower sits at the intersection of the four main streets and the Drum Tower stands to its northwest at the entrance to the Muslim Quarter.',
    'The Bell Tower was built in 1384 and moved to its present position in 1582, thirty-six metres high on a brick base with a triple-eaved timber top, and it held the bell rung at dawn. The Drum Tower of 1380 held the drum beaten at dusk to signal the closing of the city gates, and it now has a collection of drums and performances through the day.',
    'Both are climbable and both have reasonable views over the old city, though the Bell Tower’s is better for the street axes. The square between them is a focal point of the city in the evening, lit and busy. The practical use is as an orientation point: the Bell Tower marks the centre of the grid, the Muslim Quarter runs north from behind the Drum Tower, and the city wall encloses all of it fourteen kilometres round.'
  ],
  see: [
    { n: 'The Bell Tower',
      d: 'From 1384, thirty-six metres on a brick base at the intersection of the four main streets.' },
    { n: 'The Drum Tower',
      d: 'From 1380, with a drum collection and performances, at the entrance to the Muslim Quarter.' },
    { n: 'The square between',
      d: 'Lit at night and the social focus of the old city in the evening.' },
    { n: 'The view from the Bell Tower',
      d: 'Along all four axes of the Ming street grid, which is how the city plan becomes clear.' },
    { n: 'The drum performances',
      d: 'Through the day in the Drum Tower, short and genuinely good.' },
    { n: 'The Muslim Quarter',
      d: 'Immediately behind the Drum Tower, which is where to go afterward.' }
  ],
  when: 'All year. Evenings for the lighting and the square.',
  stay: 'An hour and a half for both.',
  move: 'Metro to Zhonglou. Both towers are reached by underpasses from the surrounding streets.',
  eat: 'The Muslim Quarter, which starts behind the Drum Tower.'
},

'SXI-taiyuan': {
  intro: [
    'Taiyuan is the capital of Shanxi and is mostly a coal and industry city, but Jinci, twenty-five kilometres southwest, is one of the most important architectural sites in China and alone justifies a stop.',
    'Jinci is a temple complex at a spring, with buildings spanning a thousand years, and three things in it are exceptional. The Hall of the Holy Mother, built around 1023 to 1032, is a Song timber hall with a double-eaved roof and a front gallery of eight columns wound with carved wooden dragons, which is the only surviving example of that treatment. Inside are forty-three painted clay attendant figures from the same period, the finest Song sculpture in China, each individually characterised.',
    'The third is the Cross-shaped Bridge, Yuzhao Feiliang, a Song bridge over the pool in front of the hall in the form of a cross on stone piers, which is the only one of its kind. There are also cypresses over three thousand years old, the Zhou Cypress leaning at forty degrees on a prop, the Difficult Old Spring, and a Tang stele with an inscription by the emperor Taizong. The Shanxi Museum in Taiyuan itself is excellent on the province’s bronzes and Buddhist sculpture.'
  ],
  see: [
    { n: 'The Hall of the Holy Mother',
      d: 'A Song timber hall of about 1023, with eight front columns wound with carved wooden dragons.' },
    { n: 'The forty-three attendant figures',
      d: 'Painted Song clay sculpture, individually characterised, the finest of its kind in China.' },
    { n: 'The Cross-shaped Bridge',
      d: 'A Song bridge over the pool in the form of a cross on stone piers. The only one anywhere.' },
    { n: 'The Zhou Cypress',
      d: 'Over three thousand years old, leaning at forty degrees on a prop, and still alive.' },
    { n: 'The Shanxi Museum',
      d: 'In Taiyuan, excellent on the province’s bronzes and Buddhist sculpture.' },
    { n: 'The Tang stele',
      d: 'With an inscription written by the emperor Taizong, who launched his rebellion from here.' }
  ],
  when: 'May to June and September to October. Winters are cold and dry on the loess plateau.',
  stay: 'A night, with half a day at Jinci.',
  move: 'High-speed rail to Taiyuan. Bus 804 or a taxi to Jinci, about forty minutes.',
  eat: 'Shanxi noodles in every form, knife-shaved, oat and cat-ear, with the province’s vinegar.'
},

'SXI-qiao-family': {
  intro: [
    'The Qiao family compound at Qixian, south of Taiyuan, is a Qing merchant mansion of six large courtyards and three hundred and thirteen rooms built by a family who made their money in tea and banking, and it is the best surviving example of a Shanxi merchant house.',
    'Shanxi merchants ran the Chinese banking system in the Qing: the piaohao, draft banks, originated here and handled remittances across the empire and into Russia and Mongolia, and the money came home to Qixian and Pingyao and was built into compounds like this. The scale is domestic rather than official but the construction is as good as palace work.',
    'The compound is laid out as a double xi character, the symbol for happiness, when seen from above, with brick carving, wood screens, roof ridge decoration and a collection of household objects, lacquer and furniture. It was the filming location for Zhang Yimou’s Raise the Red Lantern, which is why most Chinese visitors know it. The Wang family compound at Lingshi, an hour away, is four times the size and less visited, and Pingyao, which is the walled banking town itself, is forty minutes south.'
  ],
  see: [
    { n: 'The courtyard plan',
      d: 'Six courtyards and three hundred and thirteen rooms, laid out as a double happiness character.' },
    { n: 'The brick and wood carving',
      d: 'Palace-quality work on a domestic building, which is what Shanxi merchant money bought.' },
    { n: 'The banking history',
      d: 'Shanxi draft banks ran remittances across the empire and into Russia from towns like this.' },
    { n: 'The household collection',
      d: 'Lacquer, furniture and domestic objects, which show how the family actually lived.' },
    { n: 'The Wang family compound',
      d: 'An hour away at Lingshi, four times the size and far less visited.' },
    { n: 'Pingyao',
      d: 'Forty minutes south, the walled banking town where the piaohao had their head offices.' }
  ],
  when: 'May to June and September to October. The courtyards are exposed and winters are cold.',
  stay: 'Two or three hours.',
  move: 'High-speed rail to Qixian or Pingyao, then a taxi. Usually combined with Pingyao.',
  eat: 'Shanxi noodles and the local vinegar-based dishes in Qixian.'
},

'SXI-mianshan': {
  intro: [
    'Mianshan in central Shanxi is a mountain of limestone cliffs with temples and monasteries built into caves and onto ledges up the rock face, and it is associated with Jie Zitui, a Spring and Autumn period retainer who refused office, hid on this mountain with his mother and died when a fire was set to drive him out.',
    'That story is the origin of the Cold Food Festival, when no fires were lit and only cold food eaten, which was absorbed into the Qingming tomb-sweeping festival, so the mountain has a specific place in the Chinese festival calendar and a steady pilgrim traffic at that time of year.',
    'The site itself is a sequence of fourteen separate areas up the mountain connected by a road with shuttle buses, which means it is far larger than it first appears and takes a full day or two. The best are the Dalo Temple complex built into an overhang with multiple storeys, the Yunfeng Temple caves, the Shuitao gorge with waterfalls and a hanging plank path, and the Zhengguo Temple, which holds a number of mummified monks in lacquered form. It is heavily developed but very large, and the upper areas are quiet.'
  ],
  see: [
    { n: 'The Dalo Temple',
      d: 'A multi-storey complex built into a rock overhang, which is the most striking construction here.' },
    { n: 'The Shuitao gorge',
      d: 'Waterfalls and a hanging plank path up a narrow valley, which is the best walking.' },
    { n: 'Zhengguo Temple',
      d: 'Holding several lacquered mummified monks, which is a Shanxi tradition and openly displayed.' },
    { n: 'The Yunfeng caves',
      d: 'Temple buildings set inside large natural caves in the cliff face.' },
    { n: 'The Jie Zitui story',
      d: 'The origin of the Cold Food Festival, which was absorbed into Qingming.' },
    { n: 'The upper areas',
      d: 'Fourteen separate zones connected by shuttle, with the higher ones nearly empty.' }
  ],
  when: 'April to June and September to October. Qingming in early April brings pilgrims.',
  stay: 'A full day, or a night on the mountain.',
  move: 'Rail to Jiexiu then a bus or taxi, about forty minutes. Shuttle buses between the zones.',
  eat: 'Shanxi food at the mountain restaurants and in Jiexiu.'
},

'SXI-mount-heng': {
  intro: [
    'Northern Hengshan near Datong is the northernmost of the five sacred mountains of Chinese tradition, rising to two thousand and sixteen metres, and it has been a Taoist mountain since the Han, with temple buildings scattered up the slopes and a long history as a frontier sacred site.',
    'Most visitors come for the Hanging Temple, which is in the gorge below the mountain and is covered separately, and then leave, which means the mountain itself sees relatively few people. The main temple complex, around the Hengzong Hall at about one thousand five hundred metres, is a group of Ming and Qing halls on terraces reached by a long stone stair or a cable car.',
    'The walking is the point if you come. A stair route climbs from the gorge through a sequence of small temples and shrines to the main complex and on toward the summit, taking three or four hours up and back, through pine and over open rock with the Shanxi plateau spread out below. The Taoist community is small but present. The mountain is best combined with the Hanging Temple, the Yingxian pagoda and Yungang as a Datong circuit of two or three days.'
  ],
  see: [
    { n: 'The Hengzong Hall',
      d: 'The main temple complex at about fifteen hundred metres, Ming and Qing halls on terraces.' },
    { n: 'The stair route',
      d: 'Three or four hours up and back through small shrines, pine and open rock.' },
    { n: 'The Hanging Temple',
      d: 'In the gorge below, built onto a cliff face on oak beams, which is why most people come.' },
    { n: 'The plateau view',
      d: 'From the upper slopes, over the loess plateau and the Datong basin.' },
    { n: 'The Taoist community',
      d: 'Small but present, with services in the main halls.' },
    { n: 'The quiet',
      d: 'Almost everyone goes to the Hanging Temple and leaves, so the mountain itself is empty.' }
  ],
  when: 'May to June and September to October. Winters are severe at this altitude and latitude.',
  stay: 'Half a day on the mountain.',
  move: 'Sixty-five kilometres south of Datong. A chartered car, combined with the Hanging Temple.',
  eat: 'Hunyuan town at the foot, for the local liangfen cold jelly, or back in Datong.'
},

'SHX-hukou': {
  intro: [
    'The Hukou falls are on the Yellow River where it is squeezed from a channel about three hundred metres wide into a slot twenty to thirty metres across and drops around twenty metres, and the name means kettle spout, which describes it exactly.',
    'This is the largest waterfall on the Yellow River and the second largest in China, and it is distinctive for being yellow: the river carries an enormous sediment load from the loess plateau, so the water is opaque ochre and the spray is brown. The sound and the volume rather than the height are what make it.',
    'Flow varies enormously. The peak is in the spring thaw in late March and April and again in the late summer flood from August to September, when the falls can run at thousands of cubic metres a second and the spray column rises well above the gorge. In winter the margins freeze into ice formations while the centre keeps running, which is a good time to come for a different reason. The site is on the Shanxi and Shaanxi border and can be visited from either side, with viewing platforms close enough to the water that you get wet.'
  ],
  see: [
    { n: 'The falls at flood',
      d: 'Late March to April and August to September, when the volume and the spray column are at their largest.' },
    { n: 'The yellow water',
      d: 'Opaque ochre from the loess sediment load, which makes this unlike any other large waterfall.' },
    { n: 'The slot',
      d: 'Three hundred metres of river squeezed into twenty or thirty, which is the whole mechanism.' },
    { n: 'The winter ice',
      d: 'Frozen margins and formations with the centre still running, which is a good reason to come in January.' },
    { n: 'The close platforms',
      d: 'Near enough to the water that you get wet, which the site does not discourage.' },
    { n: 'Both banks',
      d: 'Shanxi and Shaanxi sides, each with its own entrance and a slightly different angle.' }
  ],
  when: 'Late March to April and August to September for flow. January for the ice.',
  stay: 'Two or three hours.',
  move: 'From Linfen in Shanxi or Yan’an in Shaanxi, two to three hours by bus or car on either side.',
  eat: 'Basic restaurants at the site. Shanxi or Shaanxi noodles in the nearest towns.'
},

'SHX-yanan': {
  intro: [
    'Yan’an in northern Shaanxi was the base of the Communist Party from 1935 to 1947, after the Long March ended in the area, and it is where Mao consolidated control of the party, wrote most of his significant works and developed the political and military doctrine that won the civil war. It is the central site of Chinese revolutionary pilgrimage.',
    'The physical remains are cave dwellings, yaodong, cut into the loess hillsides, which is how most of the population lived and how the leadership lived too. Several sites preserve them: Yangjialing, Zaoyuan and Wangjiaping, each with the caves used as offices and residences by Mao, Zhou Enlai and others, furnished plainly, plus the assembly halls where the party congresses were held.',
    'The presentation is hagiographic and the site is visited by organised groups in red-tour uniform, which is itself the interesting thing to observe. The surrounding landscape is loess plateau, eroded into gullies and terraces, and the Baota pagoda on the hill above the city is the local landmark. The Hukou falls are two to three hours away and the two are often combined. Yan’an is also where the yangge drum dance and the paper-cutting tradition of northern Shaanxi are strongest.'
  ],
  see: [
    { n: 'Yangjialing',
      d: 'Cave dwellings used as offices and residences by the leadership, with the assembly hall.' },
    { n: 'Zaoyuan',
      d: 'The orchard compound with another set of leadership caves, quieter and better preserved.' },
    { n: 'The yaodong',
      d: 'Loess cave dwellings, which is how the whole population of the region lived, leadership included.' },
    { n: 'The red tourism',
      d: 'Organised groups in uniform, which is as much the experience here as the sites themselves.' },
    { n: 'The Baota pagoda',
      d: 'On the hill above the city, the local landmark and a good view over the loess gullies.' },
    { n: 'The Hukou falls',
      d: 'Two to three hours away on the Yellow River, usually combined with this.' }
  ],
  when: 'May to June and September to October. The loess plateau is cold in winter and hot and dusty in summer.',
  stay: 'A night.',
  move: 'High-speed rail to Yan’an from Xi’an, about two and a half hours. Buses and taxis between the sites.',
  eat: 'Northern Shaanxi food: millet, buckwheat noodles, mutton and the local flatbreads.'
},

'NXA-yinchuan': {
  intro: [
    'Yinchuan is the capital of Ningxia, a Hui autonomous region on the Yellow River between the Helan mountains and the Gobi, and it is one of the more interesting provincial capitals because of what sits around it: the Western Xia tombs, the Helan rock art, the river, the desert and a wine industry.',
    'The city has a Hui Muslim majority population, so mosques are common and the food is lamb, wheat and no pork, with hand-pulled noodles and lamb on the bone being the staples. The Nanguan mosque and the Ningxia Museum, which is good on the Western Xia and on Hui culture, are the main urban sites, with the Chengtiansi pagoda, the Haibao pagoda and the drum tower in the old centre.',
    'The real reasons to come are outside. The Western Xia tombs, thirty kilometres west, are nine conical earth mausoleums of a dynasty that the Mongols erased so thoroughly that its script had to be deciphered from scratch. The Helan mountain rock art has thousands of petroglyphs. Shapotou on the river has the dunes meeting the water. And Ningxia has become China’s best wine region, with vineyards along the eastern foot of the Helan range and several wineries taking visitors.'
  ],
  see: [
    { n: 'The Western Xia tombs',
      d: 'Nine conical earth mausoleums thirty kilometres west, of a dynasty the Mongols erased completely.' },
    { n: 'The Helan rock art',
      d: 'Thousands of petroglyphs in a mountain gorge, some several thousand years old.' },
    { n: 'The Ningxia Museum',
      d: 'Good on the Western Xia, their script and Hui culture in the region.' },
    { n: 'The Helan wineries',
      d: 'Along the eastern foot of the range, which is now China’s best wine region, with tastings.' },
    { n: 'Nanguan mosque',
      d: 'The main mosque in the city, with a green dome, in Central Asian rather than Chinese form.' },
    { n: 'Shapotou',
      d: 'Two hours south, where the Tengger dunes meet the Yellow River.' }
  ],
  when: 'May to June and September to October. Summer is hot and winter very cold with wind off the desert.',
  stay: 'Three nights.',
  move: 'Airport and high-speed rail. A chartered car for the tombs, rock art and wineries.',
  eat: 'Hui food: hand-pulled noodles, lamb on the bone, and the Ningxia goji berries in everything.'
},

'NXA-western-xia': {
  intro: [
    'The Western Xia tombs stand on gravel plain at the foot of the Helan mountains west of Yinchuan: nine imperial mausoleums and around two hundred and fifty subsidiary tombs of the Western Xia, a Tangut state that ruled this region from 1038 to 1227 and was destroyed by Genghis Khan’s armies.',
    'The destruction was unusually complete. The Mongols killed the ruling house, razed the cities and the state effectively vanished from the historical record; its language, Tangut, written in a script of its own devising that looks like Chinese but is not, had to be deciphered in the twentieth century from bilingual material. These tombs are the main physical remains of the whole civilisation.',
    'What stands now are conical rammed-earth mounds up to twenty metres high, eroded into ribbed shapes that have been described as the eastern pyramids, with the rubble of the surrounding walls, gates and pavilions around them. Tomb number three, the largest, is the one presented, with a walkway and an excellent museum nearby holding the architectural ceramics, carved stone and Tangut inscriptions. The setting, with the Helan range behind and nothing else for kilometres, is a large part of the effect.'
  ],
  see: [
    { n: 'Tomb number three',
      d: 'The largest mound, twenty metres of eroded rammed earth, presented with walkways.' },
    { n: 'The museum',
      d: 'Excellent, with architectural ceramics, carved stone and Tangut inscriptions from the site.' },
    { n: 'The Tangut script',
      d: 'A writing system invented for the state, deciphered only in the twentieth century from bilingual texts.' },
    { n: 'The setting',
      d: 'Gravel plain with the Helan range behind and nothing else for kilometres.' },
    { n: 'The erosion',
      d: 'The mounds have weathered into ribbed cones, which is why they are compared to pyramids.' },
    { n: 'The Helan rock art',
      d: 'Up a gorge in the mountains behind, usually visited on the same trip.' }
  ],
  when: 'May to June and September to October. No shade on the site; summer is hot and exposed.',
  stay: 'Half a day.',
  move: 'Thirty kilometres west of Yinchuan by taxi or chartered car, about forty minutes.',
  eat: 'Nothing on site beyond a cafe. Yinchuan for Hui food.'
},

'NXA-shapotou': {
  intro: [
    'Shapotou is where the Tengger desert meets the Yellow River in central Ningxia, with dunes up to a hundred metres high running right down to the water, and it is both a tourist resort and the site of one of the most successful desertification control projects in the world.',
    'The engineering story is the serious part. The Baotou to Lanzhou railway was built across the dune field in 1958 and the sand kept burying the line, so the Shapotou Desert Research Station developed a system of straw checkerboards, grids of straw pressed into the sand to break the wind at ground level, planted with drought-tolerant shrubs, which stabilised the dunes and has kept the railway open for over sixty years. The technique has been exported widely.',
    'The resort side is sand sliding down the dunes to the river, camel trains, dune buggies, a zip line across the Yellow River, and sheepskin raft rides, which are inflated sheepskins lashed to a frame and are the traditional craft of this river. It is busy and commercial but the setting, with the green river between yellow dunes and irrigated farmland, is genuinely striking and unlike anywhere else.'
  ],
  see: [
    { n: 'The dunes meeting the river',
      d: 'A hundred metres of sand running down to the green Yellow River, which is the image of the place.' },
    { n: 'The straw checkerboards',
      d: 'The desertification control grids that keep the railway open, visible across the dune field.' },
    { n: 'Sheepskin rafts',
      d: 'Inflated sheepskins lashed to a frame, which is the traditional craft of the upper Yellow River.' },
    { n: 'Sand sliding',
      d: 'Down the big dune to the river, which is the main resort activity and is good fun.' },
    { n: 'The camel trains',
      d: 'Out into the Tengger from the resort, short rides or longer desert trips.' },
    { n: 'The research station',
      d: 'The institution that developed the checkerboard method, which has been exported worldwide.' }
  ],
  when: 'May to June and September to October. Summer is very hot; winter is cold with wind.',
  stay: 'A full day, or a night at the resort.',
  move: 'Rail or bus from Yinchuan or Zhongwei, with Zhongwei twenty minutes away.',
  eat: 'Ningxia Hui food at the resort and in Zhongwei: lamb, noodles and goji.'
},

'NXA-xumishan': {
  intro: [
    'Xumishan is a Buddhist cave site in southern Ningxia, on a red sandstone massif split into several peaks, with a hundred and thirty-two caves cut from the Northern Wei through the Tang, and it is one of the least visited major grotto sites in China.',
    'The headline figure is cave five, a Tang Maitreya twenty point six metres high carved into the cliff with a pavilion that once enclosed it now gone, so the figure sits open to the weather with the valley below. It is one of the largest Tang rock-cut Buddhas in China and almost nobody sees it.',
    'The rest of the site runs across eight separate peaks connected by paths and bridges over gullies, with the Yuanguang, Xiangguo and Taohua groups holding the best of the earlier work: Northern Wei and Northern Zhou caves with central pillars, canopied niches and figures in the archaic style. Erosion has damaged a great deal, which gives the site a ruined quality that is part of its appeal. It is three hours from Yinchuan or two from Guyuan, and a visit takes most of a day on foot.'
  ],
  see: [
    { n: 'The Tang Maitreya',
      d: 'Twenty point six metres cut into the cliff in cave five, now open to the weather.' },
    { n: 'The Northern Wei caves',
      d: 'In the Yuanguang and Xiangguo groups, with central pillars and archaic-style figures.' },
    { n: 'The eight peaks',
      d: 'Connected by paths and bridges over gullies, which makes the site a walk rather than a viewing.' },
    { n: 'The erosion',
      d: 'Heavy, which has given the site a ruined quality that is part of what makes it affecting.' },
    { n: 'The emptiness',
      d: 'One of the least visited major grotto sites in China, with no queues at all.' },
    { n: 'The red sandstone',
      d: 'The massif itself, which is a striking setting and the reason the caves could be cut here.' }
  ],
  when: 'May to June and September to October. Winter is cold and the paths can ice.',
  stay: 'Most of a day.',
  move: 'Two hours from Guyuan, which is on the rail line, or three from Yinchuan by car.',
  eat: 'Nothing on site. Guyuan for Hui food.'
},

'NXA-shuidonggou': {
  intro: [
    'Shuidonggou east of Yinchuan is two things in one site: a Palaeolithic excavation of around thirty-four thousand years ago, dug from 1923 and significant in Chinese prehistory, and a Ming frontier defence complex of forts, walls, beacon towers and a tunnel system.',
    'The archaeology is presented in a museum with a reconstruction, and the finds, stone tools of a type related to Siberian and Mongolian industries, matter for what they say about movement across northern Asia. It is a serious site academically and is explained reasonably well.',
    'The Ming defences are the more visual half. The Hongshan fort stands on a ridge with rammed-earth walls, and below it is the Cangbiangou tunnel system: several kilometres of passages, chambers, traps and wells dug into the loess by the garrison, now lit and walkable, which is genuinely good and takes an hour. There is also a stretch of Ming wall, a gorge with camels and boats, and a reconstructed frontier village. The whole thing is a managed attraction with carts and boats between zones and is a reasonable half day from Yinchuan.'
  ],
  see: [
    { n: 'The Cangbiangou tunnels',
      d: 'Several kilometres of loess passages, chambers and traps dug by the Ming garrison, lit and walkable.' },
    { n: 'The Hongshan fort',
      d: 'Rammed-earth walls on a ridge above the gorge, with the frontier landscape around it.' },
    { n: 'The Palaeolithic museum',
      d: 'On the thirty-four-thousand-year-old excavation, with tools related to Siberian industries.' },
    { n: 'The Ming wall',
      d: 'A stretch of frontier wall in eroded rammed earth, quite unlike the stone sections near Beijing.' },
    { n: 'The gorge',
      d: 'Crossed by boat and cart as part of the site circuit, with eroded loess cliffs.' },
    { n: 'The combination',
      d: 'Prehistory and Ming military engineering on one ticket, which is an unusual pairing.' }
  ],
  when: 'May to June and September to October.',
  stay: 'Half a day.',
  move: 'Forty minutes east of Yinchuan by car or tour bus. Carts and boats between zones inside.',
  eat: 'Restaurants at the site. Yinchuan for better Hui food.'
},

'GSU-bingling': {
  intro: [
    'Binglingsi is a Buddhist cave site in a canyon on the Yellow River about eighty kilometres southwest of Lanzhou, with a hundred and eighty-three niches and around seven hundred sculptures cut from the Western Qin in 420 onward through the Tang and into the Ming, and the only practical way to reach it is by boat across the Liujiaxia reservoir.',
    'The boat trip is an hour and a half across a long reservoir between bare ochre hills, which is half the experience, and the site is on the far shore in a side canyon with red sandstone pinnacles above it. Water levels affect access and the boats do not run reliably in winter.',
    'The sculpture is the point. Cave 169 holds the earliest dated Buddhist wall inscription in China, from 420, with surviving paintings from the same period, and needs a supplementary ticket and a guide. The Great Buddha, twenty-seven metres of Tang relief, dominates the cliff. There are also Ming Tibetan-style additions, which reflect the site’s later use by the Gelug school. Beyond the caves, the upper canyon has a walking route to a Tibetan temple and the Shiqu gorge, which almost no visitors do.'
  ],
  see: [
    { n: 'The boat crossing',
      d: 'Ninety minutes across the Liujiaxia reservoir between bare ochre hills, which is half the visit.' },
    { n: 'Cave 169',
      d: 'With the earliest dated Buddhist inscription in China, from 420, and surviving paintings. Extra ticket.' },
    { n: 'The Great Buddha',
      d: 'Twenty-seven metres of Tang relief dominating the cliff above the canyon floor.' },
    { n: 'The Ming Tibetan additions',
      d: 'Later Gelug work layered onto the earlier site, which shows its continued use.' },
    { n: 'The upper canyon',
      d: 'A walking route past red sandstone pinnacles to a Tibetan temple, which few visitors take.' },
    { n: 'The setting',
      d: 'A side canyon off the Yellow River with pinnacles above and no road access at all.' }
  ],
  when: 'May to October. Boats are unreliable in winter and water levels affect access.',
  stay: 'A full day from Lanzhou.',
  move: 'Two hours by road from Lanzhou to Liujiaxia, then ninety minutes by boat. Speedboats are faster and dearer.',
  eat: 'Carry food. Basic stalls at the dock. Lanzhou beef noodles afterward.'
},

'GSU-lanzhou': {
  intro: [
    'Lanzhou is a long thin city stretched along the Yellow River between mountains in Gansu, and it has been the crossing point on the river for the route west since the Han, which is why it is here. It is an industrial city with poor air for much of the year and most travellers treat it as a transit point for the Hexi Corridor, Xiahe or Qinghai.',
    'The one thing everyone knows about it is the beef noodles. Lanzhou lamian are hand-pulled to order in a clear beef broth with white radish, chilli oil, coriander and the noodle thickness specified by the customer from thin wire to wide belt, and they are eaten for breakfast. The city has thousands of shops and the good ones are busy from six in the morning and often sold out by lunchtime.',
    'The riverside is the other reason to stop. The Zhongshan Bridge of 1909, built with German steel shipped overland, is the first permanent bridge across the Yellow River here, and the riverside park runs for kilometres with the Waterwheel Garden, a mother river sculpture and the sheepskin raft operators. Baitashan park on the north bank has a white pagoda and a view. The Gansu Provincial Museum holds the Han bronze Flying Horse of Wuwei and good Silk Road material.'
  ],
  see: [
    { n: 'Lanzhou beef noodles',
      d: 'Hand-pulled to order in clear beef broth, eaten for breakfast, with the thickness specified by you.' },
    { n: 'The Zhongshan Bridge',
      d: 'From 1909, German steel shipped overland, the first permanent bridge across the Yellow River here.' },
    { n: 'The Gansu Provincial Museum',
      d: 'With the Han bronze Flying Horse of Wuwei and strong Silk Road material.' },
    { n: 'The riverside park',
      d: 'Kilometres along the Yellow River, with waterwheels, sculpture and sheepskin raft operators.' },
    { n: 'Baitashan',
      d: 'A white pagoda on the north bank hill with a view back over the city and the river.' },
    { n: 'The sheepskin rafts',
      d: 'Inflated skins lashed to frames, the traditional craft of the river, still used for short trips.' }
  ],
  when: 'May to June and September to October. Winters are cold and the air is poor.',
  stay: 'A night, usually in transit.',
  move: 'Major rail hub for the Hexi Corridor, Qinghai and Xinjiang lines, with an airport and a metro.',
  eat: 'Beef noodles for breakfast, lamb skewers, and the Hui restaurants along Zhengning Road night market.'
},

'GSU-mati-si': {
  intro: [
    'Mati Si, the horse hoof temple, is a Buddhist cave complex in the Qilian mountains south of Zhangye, cut into a red sandstone cliff in a valley of grassland and conifer at about two thousand four hundred metres, and the name comes from a hoofprint in the rock said to have been left by a heavenly horse.',
    'The signature part is the Thousand Buddha Cave section, where seven storeys of chambers are cut into a vertical cliff face and connected by internal stairs and passages bored through the rock, so that you climb up inside the cliff and come out onto balconies at each level. It is claustrophobic in places, the stairs are steep and worn, and it is one of the most memorable cave sites in China.',
    'The complex has thirty-odd caves across several groups, with work from the Northern Liang in the fifth century onward and later Tibetan Buddhist additions, since this is a Yugur and Tibetan area and the temple has been in Tibetan use for centuries. The valley also has grassland, a Tibetan monastery and horse riding in summer, and the Qilian snow peaks behind. It is about an hour and a half from Zhangye and pairs with the Danxia landform.'
  ],
  see: [
    { n: 'The Thousand Buddha Cave',
      d: 'Seven storeys cut into a cliff face, climbed by stairs bored through the rock onto balconies.' },
    { n: 'The hoofprint',
      d: 'In the rock in the main temple, said to be from a heavenly horse, which gives the place its name.' },
    { n: 'The Tibetan additions',
      d: 'Later work layered onto fifth-century caves, since this has long been a Tibetan Buddhist site.' },
    { n: 'The valley',
      d: 'Grassland and conifer at two thousand four hundred metres with the Qilian snow peaks behind.' },
    { n: 'The Yugur community',
      d: 'A small Turkic-speaking group who live in this area and nowhere else.' },
    { n: 'The Zhangye Danxia',
      d: 'An hour and a half away, the striped sandstone hills, usually combined with this.' }
  ],
  when: 'May to October. The valley is high and snow closes access in winter.',
  stay: 'Half a day.',
  move: 'Ninety minutes south of Zhangye by bus or taxi. Shuttle inside the complex.',
  eat: 'Valley restaurants do Yugur and Tibetan food, lamb and noodles. Zhangye otherwise.'
},

'GSU-giant-buddha': {
  intro: [
    'The Giant Buddha Temple in Zhangye holds a reclining Buddha thirty-four point five metres long, built in 1098 under the Western Xia, made of clay over a wooden frame, and it is the largest indoor reclining Buddha in China.',
    'The scale is hard to take in from inside the hall, which is only just large enough to contain it: the head alone is nearly four metres and the walkway runs along the figure so that you see it in sections rather than whole. Ten disciples stand behind it and eighteen arhats along the walls, all of the same period or shortly after.',
    'The temple has a history attached to Marco Polo, who claimed to have stayed in Zhangye for a year, and to Kublai Khan, who was reputedly born in the city, both of which are traditional claims rather than established facts. The wooden frame and the Western Xia date make it one of the few substantial surviving pieces of that dynasty’s material culture, most of which the Mongols destroyed. Behind the hall is a Ming brick pagoda and a small museum of sutras printed in gold on blue paper.'
  ],
  see: [
    { n: 'The reclining Buddha',
      d: 'Thirty-four and a half metres of clay over wood from 1098, the largest indoor one in China.' },
    { n: 'The scale problem',
      d: 'The hall only just contains the figure, so you see it in sections from a walkway rather than whole.' },
    { n: 'The attendant figures',
      d: 'Ten disciples behind and eighteen arhats along the walls, of the same period or just after.' },
    { n: 'The Western Xia connection',
      d: 'One of the few substantial surviving pieces of a dynasty the Mongols otherwise erased.' },
    { n: 'The gold sutras',
      d: 'Printed in gold on blue paper, in the small museum behind the main hall.' },
    { n: 'The Ming pagoda',
      d: 'Brick, behind the temple, climbable in part, with a view over the old city.' }
  ],
  when: 'May to October. The temple is open year round but Zhangye winters are severe.',
  stay: 'An hour.',
  move: 'In central Zhangye, walkable. High-speed rail to Zhangye West.',
  eat: 'Zhangye for Gansu noodles, lamb and the local sesame flatbread.'
},

'QHI-xining': {
  intro: [
    'Xining sits at two thousand two hundred and seventy-five metres in a valley in Qinghai and is the only large city on the Tibetan plateau outside Lhasa, which makes it the acclimatisation stop and the staging point for the whole region: the Qinghai-Tibet railway starts here, as do the roads to Qinghai Lake, Yushu and the Silk Road north.',
    'The population is a mix of Han, Hui, Tibetan, Salar and Mongol, and the city reflects it: the Dongguan Grand Mosque, one of the largest in northwestern China, is the Hui centre, and Tibetan pilgrims pass through for Kumbum monastery twenty-five kilometres away. The food is Hui and Tibetan, lamb and wheat, with the Mojia Street night market being the place to eat.',
    'The Qinghai Provincial Museum and the Tibetan Medicine Museum, which holds a six-hundred-metre embroidered thangka said to be the longest in the world, are the two indoor sites. Beyond them, Beishan with its cliff temples above the city is a good walk and the Taer or Kumbum monastery is the main excursion. Xining is a pleasant summer city, around twenty degrees in July, which makes it a domestic escape from the heat elsewhere.'
  ],
  see: [
    { n: 'Kumbum monastery',
      d: 'Twenty-five kilometres out, Tsongkhapa’s birthplace, with the yak butter sculptures.' },
    { n: 'The Dongguan Grand Mosque',
      d: 'One of the largest in northwestern China and the centre of the city’s Hui community.' },
    { n: 'The Tibetan Medicine Museum',
      d: 'With a six-hundred-metre embroidered thangka, said to be the longest in the world.' },
    { n: 'Beishan',
      d: 'Cliff temples cut into the hill above the city, with a stair walk and a view over the valley.' },
    { n: 'Mojia Street night market',
      d: 'Hui and Tibetan food, lamb skewers, yoghurt and the Qinghai noodles.' },
    { n: 'The summer climate',
      d: 'Around twenty degrees in July at two thousand two hundred metres, which draws domestic visitors.' }
  ],
  when: 'May to October. July for Qinghai Lake. Winters are cold but the city functions normally.',
  stay: 'Two nights, including acclimatisation if heading higher.',
  move: 'Airport and the start of the Qinghai-Tibet railway. Buses to Kumbum and Qinghai Lake.',
  eat: 'Hui and Tibetan: lamb, hand-pulled noodles, yoghurt and the Qinghai beef.'
},

'QHI-bird-island': {
  intro: [
    'Bird Island is on the western side of Qinghai Lake, and despite the name it is now a peninsula rather than an island, because the lake level fell and connected it to the shore, which is itself a visible piece of the region’s hydrology.',
    'It is a breeding site for bar-headed geese, which are the birds that cross the Himalaya at extreme altitude on migration to India, along with great black-headed gulls, brown-headed gulls, cormorants and terns, in colonies that at peak can run to tens of thousands of birds on a small area of rock and sand.',
    'The season is the thing: the birds arrive from March, breed through April and May, and are largely gone by late summer, so a visit in July, which is when most people come to Qinghai Lake for the rapeseed, misses the point entirely. There are two observation areas, one for the cormorant cliff and one for the geese and gulls, with hides and glass. Access is restricted during the most sensitive breeding weeks and the reserve closes parts of the site. Binoculars are necessary; the viewing distances are long.'
  ],
  see: [
    { n: 'The bar-headed geese',
      d: 'The birds that cross the Himalaya on migration, breeding here in April and May.' },
    { n: 'The cormorant cliff',
      d: 'A rock face covered in nesting cormorants, viewed from a dedicated hide.' },
    { n: 'The gull colonies',
      d: 'Great black-headed and brown-headed gulls in tens of thousands on sand and rock.' },
    { n: 'The spring timing',
      d: 'March to May. A July visit for the rapeseed will find almost no birds.' },
    { n: 'The fallen lake level',
      d: 'Which turned the island into a peninsula, and is visible in the shoreline.' },
    { n: 'Binoculars',
      d: 'Necessary rather than optional; the hides are set well back from the colonies.' }
  ],
  when: 'April and May for the breeding season. Access to parts of the site is restricted at peak.',
  stay: 'Half a day.',
  move: 'On the western shore of Qinghai Lake, about four hours from Xining by car. A chartered car is needed.',
  eat: 'Carry food. Basic stalls at the gate.'
},

'QHI-qilian': {
  intro: [
    'Qilian county sits in a high valley on the northern edge of Qinghai at around two thousand eight hundred metres, between the Qilian mountains and the Qinghai plateau, and it is one of the least visited good landscapes in China: grassland, snow peaks, Tibetan and Yugur herders and a road over a four-thousand-metre pass.',
    'Zhuoer Shan, a few kilometres from the county town, is the main site: rolling green grassland on hills with grazing yaks and sheep, a backdrop of snow peaks and, in July, carpets of wildflowers, with walking and horse riding on it. It is often compared to Switzerland in Chinese travel writing, which is lazy but gets the general effect.',
    'The drive is as good as the destination. The road from Zhangye in Gansu crosses the Qilian range over the Biandukou pass at about three thousand seven hundred metres with glaciers visible, and the road south toward Qinghai Lake crosses more grassland and the Gangshika snow peak. Niuxin Shan, the cattle heart mountain, is a shapely cone above the town. The season is short, roughly June to September, and the altitude is enough to feel.'
  ],
  see: [
    { n: 'Zhuoer Shan',
      d: 'Rolling green grassland with yaks and snow peaks behind, and July wildflowers.' },
    { n: 'The Biandukou pass',
      d: 'Three thousand seven hundred metres on the road from Zhangye, with glaciers in view.' },
    { n: 'Niuxin Shan',
      d: 'A shapely cone above the county town, climbable in part.' },
    { n: 'The July flowers',
      d: 'Carpets across the grassland, which is the three or four weeks worth timing for.' },
    { n: 'The herders',
      d: 'Tibetan and Yugur families with yaks and sheep on summer pasture.' },
    { n: 'The emptiness',
      d: 'One of the least visited good landscapes in China, with almost no foreign visitors at all.' }
  ],
  when: 'June to September, with July best for flowers. Snow closes the passes from October to May.',
  stay: 'Two nights.',
  move: 'Four hours by road from Zhangye over the pass, or five from Xining. A car is effectively necessary.',
  eat: 'Tibetan and Hui food in the county town: lamb, noodles and milk tea.'
},

'QHI-yushu': {
  intro: [
    'Yushu, Jyekundo in Tibetan, sits at three thousand seven hundred metres in the far south of Qinghai in Kham, and it is a thoroughly Tibetan town. It was largely destroyed by an earthquake in April 2010 that killed around two thousand seven hundred people, and what stands now is a rebuilt town, which is itself part of what you see.',
    'The reason to come is Gyanak Mani, a few kilometres out: a mani stone wall that has accumulated over two and a half billion carved stones, forming mounds and walls covering several hectares, with a kora around it walked continuously by pilgrims and a workshop where carvers still cut new stones to order. It is the largest mani field in the world and it is genuinely extraordinary.',
    'The Yushu horse festival in late July brings thousands of Khampa riders and tent camps onto the grassland outside the town for racing, displays and trading, and is one of the great Tibetan gatherings. Princess Wencheng temple, in a gorge nearby, has eighth-century rock carvings. The Dzogchen monasteries of the region and the headwaters of the Yangtze and Mekong are further out. Altitude, distance and permits, since parts of the prefecture restrict access, all need planning.'
  ],
  see: [
    { n: 'Gyanak Mani',
      d: 'Over two and a half billion carved mani stones in walls and mounds across several hectares.' },
    { n: 'The stone carvers',
      d: 'Still cutting new mani stones to order at the edge of the field, which you can watch.' },
    { n: 'The horse festival',
      d: 'Late July, with thousands of Khampa riders and tent camps on the grassland.' },
    { n: 'Princess Wencheng temple',
      d: 'In a gorge nearby, with eighth-century rock carvings and a long kora.' },
    { n: 'The earthquake rebuilding',
      d: 'The 2010 quake killed around two thousand seven hundred people; the town you see is new.' },
    { n: 'The kora',
      d: 'Round the mani field, walked continuously by pilgrims, which is the thing to join.' }
  ],
  when: 'June to September. The horse festival is in late July. Winters are extreme at three thousand seven hundred metres.',
  stay: 'Three nights.',
  move: 'Fly to Yushu Batang from Xining or Chengdu, or a very long bus. Check access restrictions before travelling.',
  eat: 'Tibetan: yak, momos, thukpa and butter tea. Sichuanese restaurants in the town.'
},

'QHI-mengda': {
  intro: [
    'Mengda is a nature reserve in eastern Qinghai near the Gansu border, in Xunhua county, and it is an unexpected piece of landscape: a forested gorge with a lake at about two thousand three hundred metres, in a region that is otherwise bare loess and plateau.',
    'The reserve is sometimes called the Little Jiangnan of the plateau because the vegetation is so much denser than the surroundings, with over five hundred plant species in a small area, including species that are otherwise found much further east and south. Tianchi, the heavenly lake, is a small body of water in a bowl of forest at the top of the main walking route.',
    'The route up takes about two hours on stone paths and stairs through the gorge, past waterfalls and under cliffs, which is a straightforward walk at this altitude. Xunhua county is the home of the Salar, a Turkic-speaking Muslim group of around a hundred and thirty thousand who arrived from Central Asia in the fourteenth century and who live almost entirely in this one county, and their villages and the Jishi Gorge of the Yellow River are on the way in. It is three hours from Xining and almost no foreign visitors come.'
  ],
  see: [
    { n: 'Tianchi',
      d: 'A small lake in a bowl of forest at the top of the main route, about two hours up.' },
    { n: 'The gorge walk',
      d: 'Stone paths and stairs past waterfalls and under cliffs, straightforward at this altitude.' },
    { n: 'The vegetation',
      d: 'Over five hundred plant species in a small area, far denser than the surrounding plateau.' },
    { n: 'The Salar villages',
      d: 'A Turkic Muslim group of a hundred and thirty thousand who live almost entirely in this county.' },
    { n: 'The Jishi Gorge',
      d: 'Where the Yellow River cuts through on the way in, with viewpoints from the road.' },
    { n: 'The quiet',
      d: 'Three hours from Xining and visited by almost no foreign travellers.' }
  ],
  when: 'May to October. Autumn colour in the gorge is good in late September.',
  stay: 'Half a day, or a night in Xunhua.',
  move: 'Three hours from Xining by bus to Xunhua, then a taxi to the reserve gate.',
  eat: 'Salar and Hui food in Xunhua: lamb, noodles and the local walnuts and apricots.'
},

'NMG-hohhot': {
  intro: [
    'Hohhot is the capital of Inner Mongolia, a city of about three and a half million, and it has a more substantial old core than most people expect: a Tibetan Buddhist temple quarter from the period when this was the seat of the Tumed Mongols and later a Qing garrison town.',
    'Dazhao Temple, founded in 1580, holds a silver Sakyamuni and is the main Gelug temple, and the Xilitu Zhao next to it is the seat of a reincarnation lineage and is larger. The Five Pagoda Temple of 1732 has a brick tower faced in glazed tiles with over fifteen hundred small Buddha figures, and on the back wall is a Mongolian-language star chart, which is the only one of its kind in the world.',
    'The Inner Mongolia Museum is the best museum of the steppe anywhere in China, with Xiongnu, Khitan and Mongol material, dinosaur fossils from the Gobi and good ethnography. The old city around Dazhao has been restored into a commercial quarter. Hohhot is the base for the grasslands north, the Kubuqi desert southwest, and the Zhaojun tomb and Bai Pagoda nearby, and the food is Mongolian: lamb, milk tea with salt and millet, and dairy curds.'
  ],
  see: [
    { n: 'The Five Pagoda Temple',
      d: 'From 1732, glazed brick with fifteen hundred Buddha figures and a Mongolian star chart on the back wall.' },
    { n: 'The Inner Mongolia Museum',
      d: 'The best steppe museum in China, with Xiongnu, Khitan and Mongol material and Gobi fossils.' },
    { n: 'Dazhao Temple',
      d: 'Founded 1580, the main Gelug temple, with a silver Sakyamuni.' },
    { n: 'Xilitu Zhao',
      d: 'Next door, larger, the seat of a reincarnation lineage, and a working monastery.' },
    { n: 'The old city quarter',
      d: 'Restored around the temples into a commercial district, which is pleasant enough for an evening.' },
    { n: 'Milk tea with salt',
      d: 'Suutei tsai, with millet and dairy curds, which is the Mongolian breakfast and is everywhere.' }
  ],
  when: 'June to September for the grasslands. The city is cold and dry from November to March.',
  stay: 'Two nights.',
  move: 'High-speed rail from Beijing in under three hours, an airport and buses to the grasslands.',
  eat: 'Mongolian lamb and hot pot, milk tea, dairy curds, and the Hui noodle shops.'
},

'NMG-genghis-khan': {
  intro: [
    'The Genghis Khan Mausoleum at Ejin Horo in the Ordos region of Inner Mongolia is not a tomb: nobody knows where Genghis Khan is buried, which was deliberate, and this site is a shrine built in 1954 around a set of relics and the Eight White Yurts, portable shrines that the Darhad, a hereditary guardian clan, have maintained and moved for nearly eight hundred years.',
    'That continuity is the real substance. The Darhad have carried out sacrificial rituals for the Khan continuously since the thirteenth century, and they still do, four main ceremonies a year on the lunar calendar with the largest on the twenty-first day of the third month. The rituals, chants and objects are a genuine survival rather than a reconstruction.',
    'The modern buildings are three connected halls under Mongolian-style domes with a large statue, murals of the conquests and the relics in the rear chamber, and the whole thing is presented as national heritage in a way that flattens the complexity of how Genghis Khan is regarded in Mongolia, China and the countries he conquered. The Ordos Mongolian cultural park and the Resonant Sand Gorge are nearby, and Ordos city with its much-discussed Kangbashi district is an hour away.'
  ],
  see: [
    { n: 'The Eight White Yurts',
      d: 'Portable shrines maintained and moved by the hereditary Darhad clan for nearly eight hundred years.' },
    { n: 'The Darhad rituals',
      d: 'Four ceremonies a year on the lunar calendar, a genuine continuous survival rather than a revival.' },
    { n: 'The relic chamber',
      d: 'In the rear hall, holding the objects the Darhad have guarded since the thirteenth century.' },
    { n: 'The absent tomb',
      d: 'Nobody knows where he is buried, which was intentional, so this is a shrine and not a grave.' },
    { n: 'The main spring ceremony',
      d: 'On the twenty-first day of the third lunar month, which is the largest gathering of the year.' },
    { n: 'The Resonant Sand Gorge',
      d: 'Nearby in the Kubuqi desert, with dunes that make a sound when the sand slides.' }
  ],
  when: 'May to September. The spring ceremony is usually April or May on the Gregorian calendar.',
  stay: 'Half a day.',
  move: 'An hour from Ordos city, or four hours from Hohhot by road. A car is needed.',
  eat: 'Mongolian lamb and dairy at the site restaurants and in Ordos.'
},

'NMG-ordos': {
  intro: [
    'Ordos is in the Inner Mongolian desert and became internationally known for Kangbashi, a new district built from 2004 on coal money for a planned million people, which filled only slowly and was widely reported as a ghost city: wide empty boulevards, enormous public buildings and apartment blocks with nobody in them.',
    'That reporting is now substantially out of date. Kangbashi has a population in the low hundreds of thousands, the schools and hospitals fill, the streets are used, and it functions as a provincial administrative district, albeit one built at a scale that still feels three times too large for the people in it. Walking it is a genuinely strange urban experience and the architecture is worth seeing: the Ordos Museum by MAD Architects is a blobbish metal-clad object, the library is built as stacked books, and the central plaza has a pair of enormous bronze horses.',
    'The wider Ordos area has the Genghis Khan Mausoleum, the Resonant Sand Gorge in the Kubuqi desert, and the Ordos 100, an unbuilt project of a hundred villas by a hundred architects commissioned by Ai Weiwei and Herzog and de Meuron, of which the foundations and some shells stand abandoned in the desert, which is the most interesting ruin in modern China.'
  ],
  see: [
    { n: 'Kangbashi',
      d: 'A district built for a million, now in the low hundreds of thousands, at a scale that still feels empty.' },
    { n: 'The Ordos Museum',
      d: 'By MAD Architects, a metal-clad blob on a hill, and the best building in the city.' },
    { n: 'The Ordos 100',
      d: 'An abandoned project of a hundred villas by a hundred architects, with shells standing in the desert.' },
    { n: 'The library',
      d: 'Built as a row of stacked books, which is the kind of literalism the whole district runs on.' },
    { n: 'The Resonant Sand Gorge',
      d: 'In the Kubuqi desert nearby, with singing dunes and camel rides.' },
    { n: 'The Genghis Khan Mausoleum',
      d: 'An hour away at Ejin Horo, with the Darhad shrine and relics.' }
  ],
  when: 'May to September. Winters are very cold with wind off the desert.',
  stay: 'A night.',
  move: 'High-speed rail and an airport. Taxis within Kangbashi, which is too spread out to walk entirely.',
  eat: 'Mongolian lamb and hotpot, and the usual Chinese chains in the new district.'
},

'NMG-resonant-sand': {
  intro: [
    'The Resonant Sand Gorge is on the edge of the Kubuqi desert in Ordos, where a dune slope about a hundred and ten metres high and quite steep drops to a gully, and under the right dry conditions sliding down it produces a low booming or humming sound, which is a genuine acoustic phenomenon known from several desert sites worldwide.',
    'The sound depends on dry sand, grain size uniformity and the slope angle, so it works in dry weather and not after rain, which the site does not control for and visitors are sometimes disappointed by. When it works it is a deep droning note that you feel as much as hear.',
    'The site is a developed desert resort with a chairlift and cable car up the dune, sand sliding on boards, dune buggies, camel trains out into the Kubuqi, a small zoo, performances and a hotel. It is busy in summer and is squarely a domestic family attraction rather than a wilderness. The desert behind it is real, though, and longer camel or jeep trips out into the Kubuqi can be arranged, which gets you away from the operation. It is about an hour from Ordos city and two hours from Baotou.'
  ],
  see: [
    { n: 'The singing dune',
      d: 'A hundred and ten metres of steep sand that booms when you slide it, in dry conditions only.' },
    { n: 'Sand sliding',
      d: 'On boards down the main slope, which is both the activity and the way to produce the sound.' },
    { n: 'The camel trains',
      d: 'Out into the Kubuqi desert, short rides or longer trips away from the resort.' },
    { n: 'The cable car',
      d: 'Up the dune, which saves a hard climb in soft sand.' },
    { n: 'The Kubuqi',
      d: 'The desert itself behind the resort, reachable by jeep or camel for a proper look.' },
    { n: 'Going in dry weather',
      d: 'The acoustic effect does not work after rain, which disappoints a lot of visitors.' }
  ],
  when: 'May to September, in dry weather. Summer is very hot on the sand.',
  stay: 'Half a day.',
  move: 'An hour from Ordos, two from Baotou by bus or car.',
  eat: 'Resort restaurants, Mongolian lamb, and better food in Ordos or Baotou.'
},

'XJG-urumqi': {
  intro: [
    'Urumqi is the capital of Xinjiang and holds the record for the city in the world furthest from any ocean, around two thousand five hundred kilometres, which is a reasonable summary of where it is: a modern industrial city of about four million in a basin between the Tianshan and the Junggar desert.',
    'It is mostly a transit and acclimatisation point. The one unmissable thing is the Xinjiang Uygur Autonomous Region Museum, which holds the Tarim mummies, naturally desiccated bodies from desert burials between about 1800 BC and the early centuries AD, some with preserved clothing, hair and features, and whose Indo-European affinities have made them a significant and politically charged subject in Central Asian archaeology. The Loulan Beauty is the best known.',
    'The Grand Bazaar is a modern purpose-built complex rather than an old market and is heavily commercial, though the food court is genuinely good. The Erdaoqiao area around it has the Uyghur food streets. Hongshan park has a view over the city, and Tianchi, the heavenly lake, is a two-hour drive up into the Tianshan at nineteen hundred metres with Bogda Peak above it and is the main day trip. Travel across Xinjiang involves identity registration and security checks throughout.'
  ],
  see: [
    { n: 'The Tarim mummies',
      d: 'In the regional museum, desiccated desert burials with preserved clothing, hair and features.' },
    { n: 'Tianchi',
      d: 'A lake at nineteen hundred metres in the Tianshan with Bogda Peak above it, two hours out.' },
    { n: 'The Uyghur food streets',
      d: 'Around Erdaoqiao, with laghman, kebabs, nan and polo, which is the real reason to eat here.' },
    { n: 'The Grand Bazaar',
      d: 'A modern purpose-built complex, commercial, with a genuinely good food court.' },
    { n: 'Hongshan park',
      d: 'A hill in the middle of the city with a pagoda and the view over the basin.' },
    { n: 'The distance from the sea',
      d: 'Two and a half thousand kilometres, the furthest of any city in the world.' }
  ],
  when: 'May to June and September to October. Summer is very hot and winter severe with poor air.',
  stay: 'Two nights, usually in transit.',
  move: 'A major airport and the start of the Xinjiang rail network. Expect identity registration and checks.',
  eat: 'Uyghur food: laghman, polo, samsa, lamb kebabs and nan from tandoor ovens.'
},

'XJG-sayram': {
  intro: [
    'Sayram Lake lies at two thousand and seventy metres in the western Tianshan near the Kazakhstan border, about four hundred and sixty square kilometres of deep blue water with no outlet, ringed by grassland and snow peaks, and it is the largest and highest alpine lake in Xinjiang.',
    'It is on the road from Urumqi toward Yining and the Ili valley, which is the route most people take, so it is often seen as a stop rather than a destination, but it deserves a night. Kazakh herders bring flocks up to the lakeside pasture in summer and keep yurts there, some of which take guests, and the Guozigou valley just beyond the lake carries the road down through forest on a spectacular viaduct.',
    'Timing matters here more than anywhere else on the route. The lake freezes from roughly November to April and the grassland is only green from June, with wildflowers in late June and July. A circuit road of about ninety kilometres runs round the lake and is good by bicycle or car. The water is very cold and very clear and swimming is not a serious proposition. Ili and the Narat grassland are the natural continuation of a trip through here.'
  ],
  see: [
    { n: 'The lake',
      d: 'Four hundred and sixty square kilometres of deep blue at two thousand and seventy metres, with no outlet.' },
    { n: 'The circuit road',
      d: 'About ninety kilometres round the lake, with changing views of the water and the peaks.' },
    { n: 'Kazakh yurt stays',
      d: 'On the summer pasture at the lakeside, basic and the best way to spend a night here.' },
    { n: 'The Guozigou viaduct',
      d: 'Just beyond the lake, where the road drops through forest on a spectacular bridge.' },
    { n: 'The June and July flowers',
      d: 'Carpets on the lakeside grassland, which is the three or four weeks worth timing for.' },
    { n: 'The Ili valley',
      d: 'Continuing west, with the Narat grassland and the lavender fields at Huocheng.' }
  ],
  when: 'June to September. The lake is frozen from November to April and the grass is brown outside summer.',
  stay: 'A night at the lake.',
  move: 'On the road and rail line from Urumqi to Yining, five to six hours. A car for the circuit.',
  eat: 'Kazakh food at the yurts: mutton, milk tea, nan and dairy. Limited choice.'
},

'XJG-narat': {
  intro: [
    'The Narat grassland is in the Ili valley in western Xinjiang, a high plateau at around two thousand two hundred metres in the Tianshan, and it is considered the best grassland in China: rolling green hills with spruce forest in the gullies, snow peaks behind and Kazakh herding families on it through the summer.',
    'The combination of high pasture, forest and snow is what distinguishes it from the flatter Mongolian grasslands, and it photographs accordingly. Kazakh herders move up here in June and stay until September, with yurts, horses and flocks, and the horse riding on offer is real riding over long distances rather than a led circuit.',
    'The site is organised as a scenic area with shuttle buses on a road through the main valleys to several viewpoints, plus the Hanaisi and Baihuagou side valleys, and you can walk or ride between them. Yurt accommodation inside is available. The Ili valley around it has more: the Kalajun grassland, which is arguably as good and less developed, the lavender fields at Huocheng in late June, and Yining city with its Uyghur, Kazakh and Russian mix. It is a long way from anywhere and worth several days.'
  ],
  see: [
    { n: 'The grassland',
      d: 'Rolling green hills at two thousand two hundred metres with spruce in the gullies and snow peaks behind.' },
    { n: 'Horse riding',
      d: 'Long rides with Kazakh herders rather than led circuits, which is what to arrange here.' },
    { n: 'A yurt night',
      d: 'Inside the scenic area with herding families, which gets you the dawn and the quiet.' },
    { n: 'The Kalajun grassland',
      d: 'Nearby, arguably as good and considerably less developed.' },
    { n: 'The Huocheng lavender',
      d: 'In late June, large fields in the Ili valley, which is unexpected in Xinjiang.' },
    { n: 'Yining',
      d: 'The valley city, with a Uyghur, Kazakh and Russian-descended mix and good food.' }
  ],
  when: 'June to September. July for flowers. Snow closes the plateau from October to May.',
  stay: 'Three nights in the Ili valley.',
  move: 'Fly or take the train to Yining, then three hours by road. Shuttle buses inside the scenic area.',
  eat: 'Kazakh and Uyghur food: mutton, laghman, nan, milk tea and dairy.'
},

'XJG-tashkurgan': {
  intro: [
    'Tashkurgan sits at three thousand one hundred metres on the Pamir plateau in the far southwest of Xinjiang, the last town on the Karakoram Highway before the Khunjerab Pass into Pakistan, and it is the only county in China with a Tajik majority: Iranian-speaking, Ismaili Muslim and quite distinct from the Uyghur population to the north.',
    'The stone fort that gives the town its name, Tashkurgan meaning stone fort in Turkic, stands on a bluff above the town, a ruin of rammed earth and stone whose earliest fabric goes back around two thousand years, and it looks out over the Golden Grassland, a wide marshy meadow with a river braiding across it and the Pamirs behind. That view is the best thing here.',
    'The valley has Muztagh Ata to the north and the Kongur massif, and the road south climbs to Khunjerab at four thousand six hundred and ninety-three metres, the highest paved border crossing in the world, which can be visited with a permit even if you are not crossing. Tajik villages in the side valleys have their own architecture and festivals, and the eagle dance and flute music are living traditions. Permits, checkpoints and a guide requirement in places all apply, and conditions change.'
  ],
  see: [
    { n: 'The stone fort',
      d: 'A rammed-earth and stone ruin on a bluff, with fabric going back around two thousand years.' },
    { n: 'The Golden Grassland',
      d: 'A wide marshy meadow below the fort with a braided river and the Pamirs behind. The best view here.' },
    { n: 'The Tajik community',
      d: 'Iranian-speaking and Ismaili, the only Tajik-majority county in China, with their own music and dance.' },
    { n: 'The Khunjerab Pass',
      d: 'Four thousand six hundred and ninety-three metres, the highest paved border crossing in the world.' },
    { n: 'Muztagh Ata',
      d: 'Seven thousand five hundred and nine metres to the north, visible from the valley on clear days.' },
    { n: 'The side valleys',
      d: 'Tajik villages with distinct architecture, reachable by local transport with permits.' }
  ],
  when: 'June to September. Snow closes the Khunjerab Pass from roughly December to April.',
  stay: 'Two nights.',
  move: 'Five to six hours from Kashgar on the Karakoram Highway. Permits and checkpoints throughout.',
  eat: 'Tajik and Uyghur food: mutton, nan, dairy and milk tea. Limited choice at altitude.'
},

'XJG-emin': {
  intro: [
    'The Emin minaret at Turpan was built in 1777 by Suleiman, the local ruler, in memory of his father Emin Khoja, and it is the largest ancient minaret in China: forty-four metres of tapering sun-dried brick laid in fifteen different geometric patterns, with no two bands the same, beside a mosque with a timber-columned prayer hall.',
    'It is a Central Asian building in form and technique, closer to Bukhara or Samarkand than to anything in eastern China, and the brickwork is the thing to look at closely: diamond, chevron, flower and lattice courses rising round a tapering cylinder, all in the same mud brick, so the pattern is made by how the bricks are set rather than by colour. The minaret cannot be climbed.',
    'The Grape Valley, a few kilometres north in a gorge of the Flaming Mountains, is the other half of a Turpan day: vine trellises shading the lanes, drying houses of pierced brick that let the wind through to turn grapes into raisins, and farms selling fruit. The harvest is late August into September and the valley is at its best then. Turpan is below sea level and extremely hot, so both sites are morning or evening visits.'
  ],
  see: [
    { n: 'The minaret brickwork',
      d: 'Fifteen geometric bands in the same mud brick, patterned by how the bricks are laid rather than by colour.' },
    { n: 'The mosque prayer hall',
      d: 'Timber columns and a flat roof, Central Asian in form, open to visitors outside prayer.' },
    { n: 'The Grape Valley',
      d: 'Vine trellises over the lanes with pierced-brick drying houses, best in the late August harvest.' },
    { n: 'The drying houses',
      d: 'Brick structures with gaps in every course so the wind turns grapes into raisins.' },
    { n: 'The Flaming Mountains',
      d: 'The red sandstone ridges the valley cuts through, which shimmer in the heat.' },
    { n: 'Morning or evening',
      d: 'Turpan is below sea level and the hottest place in China, so midday is not viable.' }
  ],
  when: 'April to May and September to October. Late August to September for the grape harvest.',
  stay: 'Half a day for both.',
  move: 'A few kilometres from Turpan town by taxi. High-speed rail to Turpan from Urumqi in an hour.',
  eat: 'Uyghur food in Turpan, and grapes and raisins from the valley farms.'
},

'ZHJ-shaoxing': {
  intro: [
    'Shaoxing is an old canal town between Hangzhou and Ningbo with over two and a half thousand years of history, and it is known for three things: rice wine, the writer Lu Xun, and the calligraphy of Wang Xizhi.',
    'Shaoxing huangjiu, yellow wine, is fermented from glutinous rice and aged in clay jars, and it is drunk warm and used heavily in Chinese cooking; the Shaoxing wine museum and several working wineries can be visited, and the jars stacked in yards are a feature of the town. Lu Xun, the most significant Chinese writer of the early twentieth century, was born here and his family house, the Sanwei study where he was taught, and the Xianheng tavern from his stories are all preserved in one quarter.',
    'The Orchid Pavilion, Lanting, outside the town, is where Wang Xizhi wrote the preface to the Orchid Pavilion Collection in 353, which is the single most revered piece of calligraphy in Chinese history, and the site has a pavilion, a goose pond and stele. The old town has canals, stone bridges including the Bazi bridge from 1256, the Cangqiao street and black-awninged boats. Keyan and Anchang water town are nearby.'
  ],
  see: [
    { n: 'The Lu Xun quarter',
      d: 'His family house, the Sanwei study where he was taught and the Xianheng tavern from his stories.' },
    { n: 'The Orchid Pavilion',
      d: 'Where Wang Xizhi wrote the most revered piece of calligraphy in Chinese history in 353.' },
    { n: 'Shaoxing wine',
      d: 'Yellow rice wine aged in clay jars, with a museum and working wineries to visit.' },
    { n: 'Bazi bridge',
      d: 'From 1256, a stone bridge in the shape of the character for eight, and still in use.' },
    { n: 'The black-awninged boats',
      d: 'Wupeng chuan, poled with the feet, which is the traditional craft of these canals.' },
    { n: 'Anchang',
      d: 'A water town twenty minutes out, less restored than most and much quieter.' }
  ],
  when: 'March to May and September to November.',
  stay: 'Two nights.',
  move: 'High-speed rail from Hangzhou in twenty minutes. The old town is walkable.',
  eat: 'Shaoxing food: drunken chicken, stinky tofu, dried vegetable with pork, and the warm yellow wine.'
},

'ZHJ-nanxun': {
  intro: [
    'Nanxun is a canal town in northern Zhejiang that made its money in silk in the nineteenth and early twentieth centuries, and the difference between it and the other water towns is what that money built: the merchants here were wealthy on a different scale and travelled, so the houses mix Chinese courtyard planning with European rooms, coloured glass, stone balustrades and Italianate detail.',
    'The Zhang Shiming residence is the clearest example, a large compound with traditional halls at the front and a red-brick European wing behind, complete with imported Belgian glass and a ballroom. The Xiaolianzhuang is a garden and library complex with a lotus pond and a brick-built two-storey library, the Jiayetang, holding a collection that was among the most significant private libraries in China.',
    'Beyond the mansions, the town has the Baijianlou, a hundred-room riverside terrace built in the Ming for the servants of a single household, running along the canal under continuous eaves, which is a remarkable piece of vernacular building. There is also the Tongjin bridge, the silk museum and the usual canal frontage. It is less visited than Wuzhen an hour away and is the more interesting town of the two.'
  ],
  see: [
    { n: 'The Zhang Shiming residence',
      d: 'Chinese halls at the front and a red-brick European wing behind with Belgian glass and a ballroom.' },
    { n: 'Xiaolianzhuang',
      d: 'A garden and the Jiayetang library, which held one of the great private book collections in China.' },
    { n: 'Baijianlou',
      d: 'A hundred-room Ming riverside terrace under continuous eaves, built for one household’s servants.' },
    { n: 'The silk money',
      d: 'Which is what makes the architecture here different from every other water town.' },
    { n: 'Tongjin bridge',
      d: 'A high stone arch over the canal, with the best view along the waterfront.' },
    { n: 'The relative quiet',
      d: 'An hour from Wuzhen and visited by a fraction of the people.' }
  ],
  when: 'March to May and September to November.',
  stay: 'A night, or a long day.',
  move: 'An hour and a half from Hangzhou or Shanghai by bus. The town is on foot.',
  eat: 'Zhejiang canal food, braised pork, river shrimp and the local rice wine.'
},

'ZHJ-qiandao': {
  intro: [
    'Qiandao Lake, the thousand island lake, is a reservoir in western Zhejiang created in 1959 when the Xin’anjiang dam was built, and the islands are the tops of hills that were drowned, something over a thousand of them across about five hundred and seventy square kilometres of water.',
    'Two whole towns went under: Shicheng, founded in 208, and Hecheng, both abandoned and flooded in 1959 with a hundred and fifty thousand people resettled, and the buildings, walls, arches and carved stonework of Shicheng survive on the lake bed at around thirty metres because the still fresh water preserved the timber and stone. It is now a technical diving site, which is one of the more remarkable underwater archaeology propositions anywhere.',
    'For most visitors the lake is boats, islands and cycling. Ferries run circuits to several developed islands, Meifeng for the viewpoint over the island field, Monkey Island and Longshan among them. The eastern shore has a cycling route of about eighty kilometres with lake views. The water is clean enough to supply Hangzhou and is the source of Nongfu Spring bottled water. Thousand Island Lake fish head is the local dish and is served everywhere.'
  ],
  see: [
    { n: 'Meifeng island',
      d: 'The viewpoint island, with a climb to a platform over the field of drowned hilltops.' },
    { n: 'The sunken city',
      d: 'Shicheng, founded 208, intact at around thirty metres, now a technical diving site.' },
    { n: 'The eastern shore cycle route',
      d: 'About eighty kilometres with lake views, which is the best land-based way to see it.' },
    { n: 'The ferry circuits',
      d: 'Scheduled boats to several developed islands, which is how most visitors see the lake.' },
    { n: 'The water quality',
      d: 'Clean enough to supply Hangzhou, and the source of a national bottled water brand.' },
    { n: 'Fish head',
      d: 'Thousand Island Lake fish head soup, which is the local dish and is genuinely good.' }
  ],
  when: 'April to June and September to November. Summer is hot and busy with domestic holidaymakers.',
  stay: 'Two nights.',
  move: 'High-speed rail to Qiandaohu from Hangzhou in about ninety minutes. Ferries and bicycle hire at Chun’an.',
  eat: 'Lake fish, fish head soup, and Zhejiang mountain dishes.'
},

'ZHJ-tiantai': {
  intro: [
    'Tiantaishan in eastern Zhejiang is the birthplace of the Tiantai school of Buddhism, founded here by the monk Zhiyi in the sixth century, which became one of the major traditions of Chinese Buddhism and was transmitted to Japan as Tendai and to Korea as Cheontae, making this mountain a pilgrimage site for all three.',
    'Guoqing Temple at the foot is the principal monastery, founded in 598, rebuilt many times and now a large working complex in a valley of camphor and pine with a stream and a Sui-dynasty pagoda beside it. Japanese and Korean pilgrim groups come here in numbers and there is a memorial to the Japanese monk Saicho, who studied here in 804 and took the teaching home.',
    'The mountain itself rises to about eleven hundred metres with several separate scenic areas. Shiliang, the stone bridge, is a natural rock arch over a waterfall with a small temple on it, and is the most striking single site. The Huading summit area has a temple and long views. Qiongtai gorge has cliffs and a glass walkway. The poet-monk Hanshan, Cold Mountain, lived on this mountain, which gives the place a literary significance beyond the religious one.'
  ],
  see: [
    { n: 'Guoqing Temple',
      d: 'Founded 598, the principal monastery of the Tiantai school, with a Sui pagoda beside it.' },
    { n: 'Shiliang',
      d: 'A natural rock arch over a waterfall with a small temple built on the span.' },
    { n: 'The Saicho memorial',
      d: 'To the Japanese monk who studied here in 804 and founded Tendai Buddhism on what he learned.' },
    { n: 'The Huading summit',
      d: 'Around eleven hundred metres with a temple and long views over eastern Zhejiang.' },
    { n: 'Qiongtai gorge',
      d: 'Cliffs, a glass walkway and a gorge path, which is the scenic rather than religious part.' },
    { n: 'The Hanshan connection',
      d: 'The poet-monk Cold Mountain lived here, which gives the mountain a literary standing of its own.' }
  ],
  when: 'April to June and September to November.',
  stay: 'Two days.',
  move: 'High-speed rail to Tiantaishan station, then buses to the temple and the scenic areas.',
  eat: 'Temple vegetarian food at Guoqing, and Zhejiang mountain dishes in the town.'
},

'ZHJ-xianju': {
  intro: [
    'Xianju in eastern Zhejiang is a national park of rhyolite rock: flat-topped mesas, pillars and sheer walls over a terraced valley, which is geologically unusual and has produced a landscape that looks engineered. The name means where immortals live.',
    'What makes it worth the trip is the walkway system. Cliff-edge plank paths and suspension bridges have been built across the walls and between the summits, including a long glass-floored section and a bridge strung between two mesas with several hundred metres of air under it, and the engineering is genuinely impressive.',
    'The park has several entrances serving different sections, with cable cars at two of them, and the full circuit is a long day of walking. The Jingxing Rock area has the main cliff galleries, and the Shenxianju section has the glass bridges and the famous view of a flat-topped massif above terraced fields. It is about two hours from Taizhou or three from Hangzhou, gets almost no foreign visitors and is a serious landscape by any standard. The paths close in high wind, ice and heavy rain.'
  ],
  see: [
    { n: 'The cliff walkways',
      d: 'Plank paths cut and bolted along rhyolite walls, with long drops and well-made engineering.' },
    { n: 'The suspension bridges',
      d: 'Strung between mesas with several hundred metres of air below, including glass-floored sections.' },
    { n: 'Shenxianju',
      d: 'The main section, with the flat-topped massif above terraced fields that is the park’s image.' },
    { n: 'Jingxing Rock',
      d: 'The other main area, with the longest cliff galleries and a cable car.' },
    { n: 'The rhyolite geology',
      d: 'Flat-topped mesas and pillars, which is why the landscape looks constructed rather than eroded.' },
    { n: 'The quiet',
      d: 'A major landscape that almost no foreign visitors reach.' }
  ],
  when: 'April to June and September to November. Paths close in high wind, ice and heavy rain.',
  stay: 'Two days.',
  move: 'High-speed rail to Xianju or Taizhou, then buses to the park gates. Cable cars inside.',
  eat: 'Zhejiang mountain food in Xianju town, with bamboo and local pork.'
},

'ZHJ-ningbo': {
  intro: [
    'Ningbo is a large port city in Zhejiang with a long trading history, and the one thing in it that justifies a journey is the Tianyi Ge, the oldest surviving private library in China and one of the oldest in the world, founded in 1561 by Fan Qin, a retired official who built a purpose-designed building for his book collection.',
    'The design was serious. The library is a two-storey timber hall facing a pond for fire water, with a layout and a set of family rules governing access that were strict enough to keep the collection together for four hundred years: no book was to leave the building, no single branch of the family could enter alone, and the keys were split. The Qing emperor Qianlong had the building surveyed as the model for the imperial libraries built to hold the Siku Quanshu.',
    'The site is now a complex of gardens, halls and later collections, with about three hundred thousand volumes, including thirty thousand rare editions, and it is a working research library as well as a museum. Ningbo also has the Baoguo Temple, a Song timber hall from 1013 with a nail-free bracket structure, the Ningbo Museum by Wang Shu in rammed concrete and recycled brick, and the old Bund area along the river.'
  ],
  see: [
    { n: 'Tianyi Ge',
      d: 'Founded 1561, the oldest surviving private library in China, purpose-built with a fire pond in front.' },
    { n: 'The family rules',
      d: 'Split keys, no removals and no solo access, which kept the collection intact for four hundred years.' },
    { n: 'Baoguo Temple',
      d: 'A Song timber hall from 1013 with a nail-free bracket structure, outside the city.' },
    { n: 'The Ningbo Museum',
      d: 'By Wang Shu, in rammed concrete and recycled brick, and one of the best modern buildings in China.' },
    { n: 'The old Bund',
      d: 'Along the river, with consular and church buildings from the treaty-port period.' },
    { n: 'The imperial connection',
      d: 'Qianlong had the library surveyed as the model for the Siku Quanshu repositories.' }
  ],
  when: 'March to May and September to November. Summer is hot and humid with typhoons.',
  stay: 'A night.',
  move: 'High-speed rail and a metro. Taxis to Baoguo Temple, which is outside the city.',
  eat: 'Ningbo food: tangyuan rice balls, salted crab, yellow croaker and the local seafood.'
},

'JSU-wuxi': {
  intro: [
    'Wuxi sits on the northern shore of Lake Tai, the third largest freshwater lake in China at about two thousand two hundred and fifty square kilometres, and the city is mostly modern but the lake frontage and two or three specific sites make it a worthwhile stop between Suzhou and Nanjing.',
    'Lihu, a bay of Lake Tai inside the city, has the Turtle Head Isle park with lake views and a large cherry grove that flowers in late March, and the Xihui park with the Jichang Garden, a small Ming garden that the Qianlong emperor liked enough to have copied at the Summer Palace in Beijing.',
    'The Lingshan Grand Buddha south of the city is an eighty-eight-metre bronze standing Buddha from 1997, and the attached Brahma Palace is a very large and extremely elaborate modern Buddhist hall which is either magnificent or overwhelming depending on taste. Lake Tai is also the source of the Taihu stone used in classical gardens across the region, and the lake itself has had severe algal bloom problems from agricultural and industrial run-off, which is visible in summer and is part of the story of the region’s development.'
  ],
  see: [
    { n: 'Turtle Head Isle',
      d: 'A park on a promontory into Lake Tai with lake views and a cherry grove flowering in late March.' },
    { n: 'The Jichang Garden',
      d: 'A small Ming garden the Qianlong emperor had copied at the Summer Palace in Beijing.' },
    { n: 'The Lingshan Grand Buddha',
      d: 'Eighty-eight metres of bronze from 1997, with an elaborate modern Brahma Palace attached.' },
    { n: 'Lake Tai',
      d: 'Two thousand two hundred and fifty square kilometres, the source of the Taihu garden stone.' },
    { n: 'The algal blooms',
      d: 'A serious pollution problem from run-off, visible in summer, and part of the region’s development story.' },
    { n: 'Xihui park',
      d: 'With a pagoda on the hill and the second spring under heaven, which is a tea water source.' }
  ],
  when: 'Late March for cherry blossom. April to May and September to November otherwise.',
  stay: 'A night.',
  move: 'High-speed rail between Suzhou and Nanjing, with a metro. Buses and taxis to Lingshan.',
  eat: 'Wuxi spare ribs, which are famously sweet, and the Lake Tai whitebait and white shrimp.'
},

'JSU-xuzhou': {
  intro: [
    'Xuzhou in northern Jiangsu sits at a crossroads that has made it one of the most fought-over places in Chinese history, with more than two hundred recorded battles including the Huaihai campaign of 1948 to 1949, which decided the civil war in the north. It was also the home region of Liu Bang, who founded the Han dynasty.',
    'That Han connection is why the archaeology is here. The Han Dynasty Terracotta Army museum holds about four thousand small infantry and cavalry figures from the tomb of a Chu prince, which are a different proposition from the Qin army: smaller, simpler and in formation. The Guishan Han tomb nearby is cut a hundred metres into a hill with passages whose alignment is accurate to within a fraction of a degree over that distance, which is the impressive part.',
    'The Shizishan tomb produced a large jade burial suit, now displayed, and the Xuzhou Museum holds that and a great deal of Han jade, which this region is particularly rich in. The Han stone relief museum has carved tomb slabs with scenes of banquets, hunting and acrobatics. Together these make Xuzhou the best place in China for Han material, and almost nobody visits.'
  ],
  see: [
    { n: 'The Han terracotta army',
      d: 'About four thousand small infantry and cavalry figures in formation from a Chu prince’s tomb.' },
    { n: 'The Guishan tomb',
      d: 'Cut a hundred metres into a hill with passage alignment accurate to a fraction of a degree.' },
    { n: 'The jade burial suit',
      d: 'From the Shizishan tomb, in the Xuzhou Museum, with a great deal of other Han jade.' },
    { n: 'The Han stone reliefs',
      d: 'Carved tomb slabs with banquets, hunting and acrobatics, in a dedicated museum.' },
    { n: 'The Huaihai campaign memorial',
      d: 'On the 1948 to 1949 battle that decided the civil war in northern China.' },
    { n: 'The quiet',
      d: 'The best Han material in China, visited by almost nobody from outside the country.' }
  ],
  when: 'April to May and September to November. Summer on the northern Jiangsu plain is hot.',
  stay: 'A night.',
  move: 'High-speed rail, a major junction. Taxis and a metro between the scattered museums.',
  eat: 'Northern Jiangsu food: dog meat is a local tradition some will want to avoid, plus wheat dishes and lamb soup.'
},

'JSU-lianyungang': {
  intro: [
    'Lianyungang is a port city in the far north of Jiangsu, and the reason to stop is Yuntaishan, a coastal mountain range just inland, which is where Wu Cheng\'en, the author of Journey to the West, lived and which is traditionally identified with Mount Huaguo, the Monkey King’s home in the novel.',
    'The park plays that connection hard, with Monkey King statues and naming throughout, but the mountain itself is a good one: the highest point in Jiangsu at six hundred and twenty-five metres, with granite outcrops, a Water Curtain Cave that the novel describes, a Song temple complex at Sanyuan Gong, and views out to the Yellow Sea.',
    'The other substantial thing is the Jiangjunya petroglyphs, a group of rock carvings on a hillside that may date to the late neolithic, with faces, farming scenes and star patterns cut into granite, and which are among the oldest rock art in eastern China. The city also has the Huaguoshan ancient stele and the Lianyungang Museum. Beaches at Liandao island are used in summer. It is a straightforward high-speed rail stop between Qingdao and Shanghai.'
  ],
  see: [
    { n: 'Yuntaishan',
      d: 'The highest point in Jiangsu at six hundred and twenty-five metres, with granite outcrops and sea views.' },
    { n: 'The Water Curtain Cave',
      d: 'Behind a waterfall, which Journey to the West describes as the Monkey King’s home.' },
    { n: 'The Jiangjunya petroglyphs',
      d: 'Possibly late neolithic carvings of faces, farming and star patterns, among the oldest in eastern China.' },
    { n: 'Sanyuan Gong',
      d: 'A Song temple complex on the mountain, rebuilt, in a good setting.' },
    { n: 'The Wu Cheng’en connection',
      d: 'The author lived in this area and the mountain is traditionally identified with Mount Huaguo.' },
    { n: 'Liandao',
      d: 'An island with beaches, used by domestic visitors in summer.' }
  ],
  when: 'April to June and September to October.',
  stay: 'A night.',
  move: 'High-speed rail on the Qingdao to Shanghai line. Buses and taxis to the mountain.',
  eat: 'Northern Jiangsu coastal food, Yellow Sea seafood and wheat dishes.'
},

'SDG-jinan': {
  intro: [
    'Jinan is the capital of Shandong and is called the city of springs because there are over seven hundred artesian springs within it, fed by groundwater from the Taishan massif to the south hitting impermeable rock under the city and rising, which has shaped the city’s whole character.',
    'Baotu Spring is the principal one, a park built round a pool where water boils up visibly from the bed in three vents, and it has been a named site for over two thousand years. Black Tiger Spring discharges through three carved stone tiger heads into a pool where people fill containers, which they do in numbers, because the spring water is used for tea and drinking across the city.',
    'The Five Dragon Pool and the Pearl Spring are the other main groups, and Daming Lake in the centre is fed entirely by springs. Beyond the water, the Shandong Museum is good, the Thousand Buddha Mountain south of the city has Sui and Tang carvings and a stair walk, and the Lingyan Temple forty kilometres out has forty painted Song clay arhat figures that are among the best Buddhist sculpture in China. Taishan is an hour away by rail.'
  ],
  see: [
    { n: 'Baotu Spring',
      d: 'Water boiling up visibly from three vents in a pool, a named site for over two thousand years.' },
    { n: 'Black Tiger Spring',
      d: 'Discharging through three carved tiger heads, with locals filling containers for tea.' },
    { n: 'Lingyan Temple',
      d: 'Forty kilometres out, with forty painted Song clay arhats, among the finest sculpture in China.' },
    { n: 'Daming Lake',
      d: 'In the city centre, fed entirely by springs, with a path round it and willows.' },
    { n: 'Thousand Buddha Mountain',
      d: 'South of the city, with Sui and Tang rock carvings and a stair walk to the top.' },
    { n: 'The Shandong Museum',
      d: 'Strong on the province’s Longshan neolithic material, bronzes and Confucian history.' }
  ],
  when: 'April to May and September to October. Spring flow is highest after the summer rains.',
  stay: 'A night or two.',
  move: 'High-speed rail hub with a metro. An hour from Taishan and ninety minutes from Qufu.',
  eat: 'Shandong food, which is the oldest regional cuisine: braised dishes, sweet and sour carp, and wheat buns.'
},

'SDG-penglai': {
  intro: [
    'Penglai on the northern Shandong coast is the city of the mirage. In Chinese tradition Penglai is one of the isles of the immortals, and the identification with this place comes from the sea mirages that genuinely occur here: atmospheric refraction over the Bohai Strait that lifts the Changshan islands into the air and duplicates them, producing images of cities and towers over the water.',
    'The mirages are real and documented, happening most often in late spring and summer when warm air sits over cold water, and the city has records going back centuries. They are also unpredictable, and most visitors do not see one.',
    'Penglai Pavilion, the complex on the headland, is the main site: Song and later buildings on a cliff above the sea, with a temple to the sea goddess Mazu, the Water Fort, which is a Ming naval basin cut into the rock with a sea gate, and walls where the garrison watched for Japanese pirates. Qi Jiguang, the Ming general who reorganised coastal defence, was from here and has a memorial hall. Changdao, the island chain offshore, has cliffs and seabirds and is reachable by ferry.'
  ],
  see: [
    { n: 'Penglai Pavilion',
      d: 'Song and later buildings on a cliff above the sea, with the Mazu temple and the garrison walls.' },
    { n: 'The Water Fort',
      d: 'A Ming naval basin cut into the rock with a sea gate, built against Japanese pirates.' },
    { n: 'The mirages',
      d: 'Real atmospheric refraction over the Bohai Strait, most common in late spring and summer, and unpredictable.' },
    { n: 'Changdao',
      d: 'The island chain offshore, with cliffs and seabirds, reachable by ferry.' },
    { n: 'The Qi Jiguang memorial',
      d: 'To the Ming general from here who reorganised the whole coastal defence system.' },
    { n: 'The immortals tradition',
      d: 'Penglai as one of the isles of the immortals, which is why the place has the name it does.' }
  ],
  when: 'May to September. The mirages are most frequent in late spring and summer.',
  stay: 'A night.',
  move: 'High-speed rail to Yantai then an hour by bus, or direct rail to Penglai.',
  eat: 'Shandong coastal seafood, Penglai noodles with a seafood broth, and the local Changyu wine.'
},

'SDG-yantai': {
  intro: [
    'Yantai on the northern Shandong coast was a treaty port from 1861 as Chefoo, and it is where the modern Chinese wine industry began: Changyu Pioneer Wine was founded here in 1892 by Zhang Bishi, an overseas Chinese businessman, who imported European vines and built underground cellars that are still in use.',
    'The Changyu Wine Culture Museum is the site to visit, with the original 1890s cellars seven metres below ground, the old oak casks, the equipment and the company history, which is the history of Chinese wine as an industry. Tasting is included. Changyu is now one of the largest wine producers in the world by volume, which almost nobody outside China knows.',
    'The city also has the Yantai Hill former consular quarter, with British, American, Japanese and Danish buildings on a headland above the harbour and a lighthouse, and the Yantai Museum in a former guild hall with extraordinary carved stone and wood. The Penglai Pavilion is an hour west and Weihai an hour east. The coastline has beaches used heavily in summer, and northern Shandong seafood is the other reason to be here.'
  ],
  see: [
    { n: 'The Changyu cellars',
      d: 'From the 1890s, seven metres underground, with the original casks, and still in use.' },
    { n: 'The wine museum',
      d: 'The history of the Chinese wine industry, which effectively began at this company in 1892.' },
    { n: 'Yantai Hill',
      d: 'The former consular quarter on a headland, with British, American, Japanese and Danish buildings.' },
    { n: 'The Yantai Museum',
      d: 'In a former guild hall, with carved stone and wood of exceptional quality.' },
    { n: 'The beaches',
      d: 'Municipal sand along the city front, used heavily by domestic visitors in summer.' },
    { n: 'Penglai',
      d: 'An hour west, with the pavilion, the Ming water fort and the sea mirages.' }
  ],
  when: 'May to October. Summer is the beach season and busy.',
  stay: 'A night.',
  move: 'High-speed rail and an airport. Buses to Penglai and Weihai along the coast.',
  eat: 'Northern Shandong seafood, sea cucumber, and the local wine, which is better than its reputation.'
},

'SDG-weihai': {
  intro: [
    'Weihai on the eastern tip of Shandong was a British leased territory from 1898 to 1930, held as a naval station and summer retreat, and before that it was the base of the Qing Beiyang Fleet, which was destroyed here by the Japanese navy in 1895 in a defeat that effectively ended the Qing modernisation effort.',
    'Liugong Island, a few kilometres offshore, is where that history sits. The island holds the Beiyang Fleet headquarters, gun batteries, barracks and a serious museum on the First Sino-Japanese War, plus the British-era buildings from the lease period, and it is one of the most substantial military heritage sites in China. Ferries run from the city front and the island takes most of a day.',
    'The city itself has a long coastal road, beaches, the Happiness Gate and a restored British-era quarter, and it is consistently rated one of the most liveable cities in China on the strength of its air and its coast. Chengshantou, the easternmost point of Shandong, has cliffs and a lighthouse. Rongcheng nearby has the Swan Lake, where several thousand whooper swans winter from November to March, which is the other reason to come.'
  ],
  see: [
    { n: 'Liugong Island',
      d: 'The Beiyang Fleet headquarters, gun batteries and a serious museum on the 1895 defeat.' },
    { n: 'The Sino-Japanese War museum',
      d: 'On the island, on the battle that ended the Qing naval modernisation programme.' },
    { n: 'The wintering swans',
      d: 'Several thousand whooper swans at Rongcheng from November to March.' },
    { n: 'Chengshantou',
      d: 'The easternmost point of Shandong, with cliffs, a lighthouse and a Qin-era shrine site.' },
    { n: 'The British quarter',
      d: 'Buildings from the 1898 to 1930 lease period, restored, along the city front.' },
    { n: 'The coastal road',
      d: 'Long, well made and good for cycling, with beaches along it.' }
  ],
  when: 'May to October for the coast. November to March for the swans.',
  stay: 'Two nights.',
  move: 'High-speed rail to Weihai. Ferries to Liugong Island from the city front.',
  eat: 'Shandong seafood, sea cucumber, oysters and the local dumplings.'
},

'SDG-zibo': {
  intro: [
    'Zibo in central Shandong was the capital of the state of Qi, one of the most powerful of the Warring States, and the archaeology from that period is the serious reason to come, though the city became nationally famous in 2023 for its barbecue.',
    'The Qi material is at Linzi, now a district of Zibo. The Museum of Chinese Ancient Chariots is built over an excavated chariot pit on the line of a road, with ten chariots and thirty-two horses in situ from around the eighth century BC, which is the best such display in China. The Qi Culture Museum covers the state, and the sacrificial horse pit at the Duke Jing tomb holds the remains of around six hundred horses buried in ranks, of which a section is displayed.',
    'Zibo is also a historic ceramics centre, with a good Chinese ceramics museum, and the hometown of Pu Songling, who wrote Strange Tales from a Chinese Studio, with his house preserved. The barbecue phenomenon, in which the city became a viral domestic destination for small-grill lamb skewers eaten with flatbread and spring onion, has calmed from its peak but the barbecue streets are still busy and the food is good.'
  ],
  see: [
    { n: 'The chariot pit museum',
      d: 'Ten chariots and thirty-two horses excavated in situ from around the eighth century BC.' },
    { n: 'The horse sacrifice pit',
      d: 'Around six hundred horses buried in ranks at the Duke Jing tomb, with a section displayed.' },
    { n: 'The Qi Culture Museum',
      d: 'On the Warring States power whose capital this was, with good material and explanation.' },
    { n: 'The ceramics museum',
      d: 'Zibo has been a kiln centre for centuries and the collection is strong.' },
    { n: 'Pu Songling’s house',
      d: 'Where Strange Tales from a Chinese Studio was written, preserved as a small museum.' },
    { n: 'The barbecue',
      d: 'Small-grill lamb skewers with flatbread and spring onion, which made the city a viral destination in 2023.' }
  ],
  when: 'April to May and September to October.',
  stay: 'A night.',
  move: 'High-speed rail to Zibo, an hour from Jinan. Taxis to Linzi, which is a separate district.',
  eat: 'The barbecue, Shandong braised dishes, and the local wheat buns.'
},

'BJS-yuanmingyuan': {
  intro: [
    'Yuanmingyuan, the Garden of Perfect Brightness, was the main imperial residence of the Qing emperors from the eighteenth century, a complex of palaces, lakes, hills and gardens over three hundred and fifty hectares northwest of Beijing, far larger and far more lavish than the Forbidden City, which was used mainly for ceremony.',
    'In October 1860, during the Second Opium War, British and French troops looted it over several days and Lord Elgin then ordered it burned, as a punitive act for the torture and killing of a captured negotiating party. It burned for three days. It was looted again in 1900 and the stone was carried away for other buildings over subsequent decades, so what survives is foundations, fragments and the carved marble of the European-style palaces.',
    'The site is kept deliberately as a ruin, and it functions as a national memorial of humiliation at foreign hands, which is how it is presented and taught. The Haiyantang fountain remains, with its carved stone zodiac animal heads looted and now a live repatriation issue, and the maze has been rebuilt. The rest is lakes, paths and marked foundations across a very large park, which is a quiet and sobering walk, and a useful corrective to the triumphal register of most imperial sites.'
  ],
  see: [
    { n: 'The Western Palaces ruins',
      d: 'Carved marble fragments of the European-style buildings, which is the most substantial surviving fabric.' },
    { n: 'The Haiyantang fountain',
      d: 'Where the bronze zodiac animal heads stood, several of which are still an active repatriation issue.' },
    { n: 'The marked foundations',
      d: 'Platforms and outlines across the park showing the scale of what stood here.' },
    { n: 'The lakes and paths',
      d: 'A very large and quiet park, which most Beijing visitors never walk.' },
    { n: 'The 1860 history',
      d: 'Looted and burned on Lord Elgin’s order over three days, and deliberately kept as a ruin since.' },
    { n: 'The rebuilt maze',
      d: 'The one reconstruction on the site, from the European section, popular with families.' }
  ],
  when: 'April to June and September to November. The park is large and there is little shade.',
  stay: 'Two or three hours.',
  move: 'Metro line 4 to Yuanmingyuan Park. The Summer Palace is nearby and the two are often combined.',
  eat: 'Nothing notable on site. The university district nearby has plenty.'
},

'BJS-capital-museum': {
  intro: [
    'The Capital Museum is Beijing’s city museum, in a large purpose-built building from 2005 on Chang’an Avenue, and it is the best place to understand the city itself rather than the imperial institutions in it. Admission is free with advance booking.',
    'The permanent galleries cover the history of Beijing as a settlement, a frontier town, a Liao and Jin capital, the Yuan capital Dadu, and then the Ming and Qing city, with models showing how the plan developed, which makes sense of the axis, the walls and the hutong grid in a way that walking the city does not.',
    'The folk customs gallery is the other strong part: a reconstruction of a courtyard house wedding, with the objects, clothing and sequence of an old Beijing marriage, plus material on the hutong year. There are also good porcelain, bronze, jade and calligraphy galleries, and the building itself, with a tilted bronze cylinder containing the exhibition halls pushing through the facade, is one of the better museum buildings in China. It takes about three hours and is a good first stop in the city rather than a last one.'
  ],
  see: [
    { n: 'The Beijing history galleries',
      d: 'From frontier settlement through Liao, Jin, Yuan Dadu and the Ming and Qing city, with plan models.' },
    { n: 'The folk customs gallery',
      d: 'A reconstructed courtyard wedding with objects and sequence, plus material on the hutong year.' },
    { n: 'The porcelain collection',
      d: 'Strong on imperial kiln work from the Ming and Qing.' },
    { n: 'The building',
      d: 'A tilted bronze cylinder pushing through the facade, which is one of the better museum designs in China.' },
    { n: 'The city plan models',
      d: 'Which make the axis, the walls and the hutong grid legible in a way walking does not.' },
    { n: 'Going first',
      d: 'This is a better museum to visit at the start of a Beijing stay than at the end.' }
  ],
  when: 'All year. Closed Mondays. Free with advance online booking.',
  stay: 'Three hours.',
  move: 'Metro line 1 to Muxidi. On Chang’an Avenue west of the centre.',
  eat: 'A cafe inside. Financial Street nearby for restaurants.'
},

'BJS-olympic-park': {
  intro: [
    'The Olympic Park on the northern extension of Beijing’s central axis was built for the 2008 Games and reused for the 2022 Winter Olympics, which makes Beijing the only city to have hosted both, and it contains two of the most recognisable buildings of the last twenty-five years.',
    'The National Stadium, the Bird’s Nest, by Herzog and de Meuron with Ai Weiwei as artistic consultant, is a lattice of enormous steel members wrapped round a bowl, and it works better in person than in photographs because the structure is genuinely thick and the ambiguity between structure and cladding is the point. The National Aquatics Centre, the Water Cube, by PTW, is a steel space frame clad in ETFE pillows based on a soap bubble geometry, and it is lit from inside at night.',
    'Both can be entered on tickets; the Water Cube is now partly a water park. The park itself is a long axis of paving and planting, which is bleak in daylight and much better at dusk when the buildings light. The Olympic Forest Park to the north is a large green space with a man-made hill. The China Science and Technology Museum and the Chinese Ethnic Culture Park are also here, and the whole thing is a half day best timed for late afternoon into evening.'
  ],
  see: [
    { n: 'The Bird’s Nest',
      d: 'Herzog and de Meuron’s steel lattice stadium, which reads far better in person than in photographs.' },
    { n: 'The Water Cube',
      d: 'ETFE pillows on a soap-bubble space frame, lit from inside at night, now partly a water park.' },
    { n: 'Dusk',
      d: 'When both buildings light up, which is when the park stops being bleak.' },
    { n: 'The Olympic Forest Park',
      d: 'A large green space north of the venues with a man-made hill and a view down the axis.' },
    { n: 'The central axis',
      d: 'The park extends the Ming imperial axis north, which is the planning idea behind it.' },
    { n: 'The two Games',
      d: 'Beijing is the only city to have hosted both summer and winter Olympics, and both used this site.' }
  ],
  when: 'All year. Late afternoon into evening. Spring and autumn for the air.',
  stay: 'Half a day.',
  move: 'Metro line 8 to Olympic Sports Center or Olympic Green. The park is large and all on foot.',
  eat: 'Chains in the park. Better food in the nearby residential districts.'
},

'BJS-cbd-skyline': {
  intro: [
    'The Beijing CBD around Guomao in Chaoyang is where the city’s tall buildings are, and the one that matters is the CCTV Headquarters by OMA, completed in 2012: a loop of office floors forming a continuous tube that rises, cantilevers out, turns and comes back down, which is structurally a genuinely difficult building and visually unlike anything else.',
    'It is universally known in Beijing as the big pants, which the architects did not intend. The overhang is a seventy-five-metre cantilever and the diagonal bracing on the facade follows the stress pattern, so the pattern varies across the building and is not decorative. The adjacent TVCC building burned down during a 2009 fireworks accident and was rebuilt.',
    'Beside it, China Zun, the CITIC Tower, is five hundred and twenty-eight metres and the tallest in Beijing, with a profile based on an ancient ritual vessel. The best views of the cluster are from the Guomao Bridge area and from the observation deck in the China World Trade Center Tower III. Sanlitun, with the Taikoo Li development and the bar streets, is twenty minutes north, and the 798 art district is further out in the same direction.'
  ],
  see: [
    { n: 'The CCTV Headquarters',
      d: 'OMA’s continuous loop with a seventy-five-metre cantilever, structurally difficult and visually singular.' },
    { n: 'The facade bracing',
      d: 'Diagonals following the stress pattern, so the density varies across the building rather than repeating.' },
    { n: 'China Zun',
      d: 'Five hundred and twenty-eight metres, the tallest in Beijing, profiled on an ancient ritual vessel.' },
    { n: 'The observation deck',
      d: 'In China World Trade Center Tower III, for the view over the cluster and the city axis.' },
    { n: 'Guomao Bridge',
      d: 'The best street-level vantage point for the CCTV building and the towers around it.' },
    { n: 'Sanlitun',
      d: 'Twenty minutes north, with the Taikoo Li development and the city’s main bar district.' }
  ],
  when: 'All year. Evenings for the lighting. Spring and autumn for air clear enough to see the skyline.',
  stay: 'Two hours.',
  move: 'Metro lines 1 and 10 to Guomao. All on foot once there.',
  eat: 'Mall restaurants in the CBD, and much better eating in Sanlitun and the hutongs.'
},

'BJS-panjiayuan': {
  intro: [
    'Panjiayuan is Beijing’s antique and curio market in the southeast of the city, several thousand stalls across an open yard and surrounding buildings, selling everything from Cultural Revolution badges and old photographs to furniture, porcelain, jade, calligraphy, Tibetan ritual objects and a vast quantity of convincing reproduction.',
    'The weekend ghost market is the real event: from very early on Saturday and Sunday mornings, traders spread goods on cloths in the open yard, much of it brought in from the provinces, and the serious dealers and collectors are there at dawn with torches. By mid-morning the character changes and by afternoon it is a tourist market.',
    'Assume that anything presented as old is not, unless you know what you are doing. Prices start at several times what the seller will take and bargaining is expected and reasonably good-humoured. The things genuinely worth buying are the twentieth-century material, old propaganda posters and badges, printed matter, furniture fittings and the craft items that are honestly sold as new. The Beijing Curio City building nearby is the indoor and more expensive version.'
  ],
  see: [
    { n: 'The weekend dawn market',
      d: 'Saturday and Sunday from very early, with traders on cloths in the yard and dealers with torches.' },
    { n: 'The twentieth-century material',
      d: 'Badges, posters, printed matter and photographs, which are the things here that are usually genuine.' },
    { n: 'The furniture section',
      d: 'Old fittings, doors and screens, plus a great deal of new work in old styles.' },
    { n: 'The bargaining',
      d: 'Expected, good-humoured and necessary. Opening prices are several times the real one.' },
    { n: 'The reproductions',
      d: 'Most of the porcelain, bronze and jade. Assume new unless you genuinely know otherwise.' },
    { n: 'Beijing Curio City',
      d: 'Nearby, indoors, more expensive, and with more genuinely good pieces among the fakes.' }
  ],
  when: 'All year. Saturday and Sunday from dawn is the real market; weekdays are a reduced version.',
  stay: 'Two or three hours.',
  move: 'Metro line 10 to Panjiayuan. The market is a short walk from the station.',
  eat: 'Food stalls at the market, and the Chaoyang district restaurants around it.'
},

'SHA-nanjing-road': {
  intro: [
    'Nanjing Road has been Shanghai’s main shopping street since the 1850s, when it was Park Lane in the British settlement, and East Nanjing Road from the Bund to People’s Square is a pedestrianised strip of about a kilometre and a half that is one of the busiest commercial streets in the world.',
    'The historical interest is in the buildings rather than the shops. The four great department stores of the 1910s and 20s, Sincere, Wing On, Sun Sun and The Sun, were built by Chinese merchants returning from Australia and were the first modern department stores in China; all four buildings survive and three still trade as stores. The Peace Hotel at the Bund end, formerly the Cathay, is a 1929 art deco building with the old jazz band still playing.',
    'The street itself is extremely crowded, lined with chain stores and interrupted by touts, and it is not a shopping destination for anyone who knows the city. What it is good for is the walk from People’s Square to the Bund at dusk with the neon on, which is a genuine Shanghai experience, and the side streets off it, which have the older fabric. West Nanjing Road beyond People’s Square is the expensive modern retail strip.'
  ],
  see: [
    { n: 'The four department stores',
      d: 'Sincere, Wing On, Sun Sun and The Sun, from the 1910s and 20s, all surviving and three still trading.' },
    { n: 'The walk to the Bund at dusk',
      d: 'A kilometre and a half with the neon coming on, which is the real reason to be on this street.' },
    { n: 'The Peace Hotel',
      d: 'The 1929 Cathay, art deco, with the old jazz band still playing in the bar.' },
    { n: 'The side streets',
      d: 'Off the main strip, with older shophouses and the shops locals actually use.' },
    { n: 'The neon',
      d: 'Still substantial on this street, which most Chinese cities have lost to LED screens.' },
    { n: 'People’s Square',
      d: 'At the western end, with the Shanghai Museum and the Urban Planning Exhibition Centre.' }
  ],
  when: 'All year. Dusk and evening. Weekends and holidays are close to impassable.',
  stay: 'An hour and a half walking it.',
  move: 'Metro lines 1, 2 and 8 to People’s Square, or line 2 and 10 to East Nanjing Road.',
  eat: 'Skip the street itself. The lanes off it and Huanghe Road have the local food.'
},

'SHA-jing-an': {
  intro: [
    'Jing’an Temple sits among office towers in the middle of Shanghai, and the contrast is the point: a gilded Buddhist complex rebuilt from 1983 onward on a site with a history going back to the third century, now surrounded on all sides by the city’s commercial district.',
    'The present buildings are mostly new, finished in stages up to 2010, built in Song style with Burmese teak columns and a great deal of gold leaf, and they hold a fifteen-tonne silver Buddha and a three point eight metre jade Sakyamuni carved from a single block. A gilded pagoda rises above the complex. Whether it reads as authentic is a fair question; it is a working temple with a resident community and a constant flow of worshippers, and that part is not in doubt.',
    'The district round it is what makes a visit worthwhile. Jing’an is the best part of central Shanghai for walking: the former French Concession and International Settlement streets to the south and west, plane trees, 1920s and 30s apartment blocks and villas, lane housing behind the main streets, and Wukang Road and the Ferguson Lane area with cafes. The Jing’an Sculpture Park and the Shanghai Natural History Museum are adjacent.'
  ],
  see: [
    { n: 'The temple',
      d: 'A rebuilt Song-style complex in Burmese teak and gold leaf, with a silver Buddha and a jade Sakyamuni.' },
    { n: 'The contrast',
      d: 'Gilded roofs against glass towers on all four sides, which is the image of the district.' },
    { n: 'Wukang Road',
      d: 'Plane-shaded, with 1920s and 30s apartment blocks and villas, and the best street walking in the city.' },
    { n: 'The lane housing',
      d: 'Behind the main streets, where ordinary Shanghai life goes on a few metres from the retail.' },
    { n: 'The Natural History Museum',
      d: 'Next to the sculpture park, in a good modern building, and better than expected.' },
    { n: 'The worshippers',
      d: 'A constant flow through the day, which is the part of the temple that is not a reconstruction.' }
  ],
  when: 'All year. Spring and autumn for walking the surrounding streets.',
  stay: 'Half a day including the district.',
  move: 'Metro lines 2, 7 and 14 to Jing’an Temple. All on foot from there.',
  eat: 'The lanes off Wukang and Anfu roads for cafes, and the local shops on Yuyuan Road.'
},

'SHA-longhua': {
  intro: [
    'Longhua Temple in southern Shanghai is the oldest and largest temple complex in the city, traditionally founded in 242 though the present buildings are Qing, and it comes with a seven-storey brick and timber pagoda of 977 standing in front of it, which is the oldest structure in Shanghai.',
    'The temple is a full five-hall complex on the standard axis with a resident community, a bell tower whose New Year bell ringing is a Shanghai tradition, and a vegetarian restaurant. It is a working temple rather than a tourist site and is busiest on the first and fifteenth of the lunar month and at the Longhua temple fair in the third lunar month, which has been held for centuries.',
    'The pagoda cannot be climbed but is the thing to look at: four hundred years older than anything else standing in the city. Next to the temple is the Longhua Martyrs Cemetery, on the site of a Kuomintang garrison prison where Communist prisoners were executed in the 1920s and 30s, which is a large memorial park and museum and is a different kind of visit. The peach blossom in the temple grounds in late March is a local event.'
  ],
  see: [
    { n: 'The pagoda',
      d: 'From 977, seven storeys of brick and timber, and the oldest structure in Shanghai.' },
    { n: 'The five-hall complex',
      d: 'Qing buildings on the standard axis with a resident community and daily services.' },
    { n: 'The temple fair',
      d: 'In the third lunar month, held here for centuries, with stalls and performances.' },
    { n: 'The New Year bell',
      d: 'Rung at midnight on the solar new year, which is a Shanghai tradition.' },
    { n: 'The Martyrs Cemetery',
      d: 'Next door, on the site of a Kuomintang prison where executions were carried out in the 1920s and 30s.' },
    { n: 'The peach blossom',
      d: 'In the grounds in late March, which locals come for.' }
  ],
  when: 'All year. Late March for blossom. The temple fair is in the third lunar month.',
  stay: 'Two hours.',
  move: 'Metro line 11 or 12 to Longhua. The West Bund museums are nearby.',
  eat: 'The temple vegetarian restaurant, which is good and inexpensive.'
},

'SHA-moganshan': {
  intro: [
    'M50 is a gallery district in a former textile mill on Moganshan Road beside Suzhou Creek in northern Shanghai, occupied by artists from 2000 onward and now holding around a hundred galleries, studios and design offices in the old factory buildings.',
    'It is the smaller and scrappier counterpart to Beijing’s 798: less polished, less commercially successful, with a higher proportion of working studios and a quicker turnover of tenants. Quality varies enormously and the best approach is to go without a plan and look into whatever is open. The graffiti wall along the street outside has been a fixture for twenty years.',
    'The surrounding area is the more interesting half now. Suzhou Creek was Shanghai’s industrial waterway and is being redeveloped, with a continuous riverside walk, the restored Sihang Warehouse, where a Chinese battalion held out against the Japanese in 1937 in a battle fought in full view of the foreign concessions across the creek and now a very good museum with the shell damage preserved on the facade, and the Rockbund Art Museum and the old post office building further downstream toward the Bund.'
  ],
  see: [
    { n: 'The galleries',
      d: 'Around a hundred in the old mill buildings, of widely varying quality. Go without a plan.' },
    { n: 'The Sihang Warehouse',
      d: 'Where a Chinese battalion held out in 1937 in view of the concessions, with shell damage kept on the facade.' },
    { n: 'The Suzhou Creek walk',
      d: 'A continuous riverside path through the old industrial waterway down toward the Bund.' },
    { n: 'The graffiti wall',
      d: 'Along Moganshan Road outside, a fixture for twenty years and repainted constantly.' },
    { n: 'The working studios',
      d: 'A higher proportion than at 798, which is what gives the place its character.' },
    { n: 'The Rockbund',
      d: 'Downstream near the Bund, in a 1932 building, and the best contemporary art museum in the city.' }
  ],
  when: 'All year. Most galleries closed Mondays.',
  stay: 'Half a day with the creek walk.',
  move: 'Metro line 1 to Shanghai Railway Station, then a short walk. The creek walk leads toward the Bund.',
  eat: 'Cafes inside M50, and the shops along the creek redevelopment.'
},

'SHA-propaganda-museum': {
  intro: [
    'The Shanghai Propaganda Poster Art Centre is in the basement of a residential block in the former French Concession, and it holds a private collection of several thousand Chinese propaganda posters from the 1940s to the 1980s, assembled by one man, Yang Pei Ming, because nobody else was keeping them.',
    'That is the thing about it: the material was printed in enormous quantities and then discarded, so most of it is simply gone, and this collection exists because of one person’s decision to buy it when it was worthless. Around four hundred posters are displayed, roughly chronologically, from the Korean War and the Great Leap Forward through the Cultural Revolution to the early reform period.',
    'The quality of the graphic design is the surprise: Soviet-influenced early work, then a distinct Chinese style, then the Cultural Revolution idiom, and the shifts in subject and tone track the politics closely. There is also a room of 1930s Shanghai advertising calendar posters, which is a completely different visual world. The museum is small, takes about an hour, has a shop selling originals and reproductions, and requires finding: the guard at the gate hands out a card with directions to the basement.'
  ],
  see: [
    { n: 'The chronological display',
      d: 'Around four hundred posters from the Korean War through the Cultural Revolution to the reform era.' },
    { n: 'The Cultural Revolution room',
      d: 'The most intense section, where the idiom and the subject matter are at their most extreme.' },
    { n: 'The 1930s calendar posters',
      d: 'Shanghai advertising art in a completely different visual world from the rest.' },
    { n: 'The collection story',
      d: 'Assembled by one man when the material was worthless, which is why it survives at all.' },
    { n: 'The design shifts',
      d: 'Soviet influence, then a distinct Chinese style, tracking the politics closely.' },
    { n: 'The shop',
      d: 'Selling originals and reproductions, which is one of very few places to buy the real thing.' }
  ],
  when: 'All year. Check opening hours, which are limited. The entrance takes finding; the gate guard gives directions.',
  stay: 'An hour.',
  move: 'Metro line 10 or 11 to Jiaotong University, then a short walk into a residential compound.',
  eat: 'The French Concession streets around it, which are full of cafes and small restaurants.'
},

'SHA-sheshan': {
  intro: [
    'Sheshan, in Songjiang about forty kilometres southwest of central Shanghai, is a low hill with a basilica on top: the Sheshan Basilica, built between 1925 and 1935, which is the largest Catholic church in East Asia and a Marian pilgrimage site recognised by the Vatican.',
    'Chinese Catholicism in this region goes back to the seventeenth century, and the Jesuits established themselves here with a seminary and an observatory. The hill has a via dolorosa of fourteen stations climbing through trees to the basilica, a mid-hill chapel, and the basilica itself in brick with a bell tower and a statue of the Virgin and Child on top, visible from a distance.',
    'The May pilgrimage month brings Chinese Catholics in large numbers, with services and the stations walked in procession, which is the time to see the place as a working site of faith rather than as a park. The Sheshan Observatory, built by the Jesuits in 1900 with a forty-centimetre refracting telescope, is beside the basilica and is now a museum of astronomy, which is a genuinely interesting pairing. The surrounding Songjiang district has the Square Pagoda and the Zuibaichi garden.'
  ],
  see: [
    { n: 'The basilica',
      d: 'Built 1925 to 1935, the largest Catholic church in East Asia, in brick with a Virgin and Child on the tower.' },
    { n: 'The via dolorosa',
      d: 'Fourteen stations climbing through trees to the summit, walked in procession in May.' },
    { n: 'The May pilgrimage',
      d: 'Chinese Catholics in large numbers, which is when the site functions as what it is.' },
    { n: 'The Jesuit observatory',
      d: 'From 1900, with a forty-centimetre refractor, now an astronomy museum beside the basilica.' },
    { n: 'The mid-hill chapel',
      d: 'On the climb, older and smaller than the basilica above it.' },
    { n: 'Songjiang',
      d: 'The surrounding district, with the Song Square Pagoda and the Zuibaichi garden.' }
  ],
  when: 'May for the pilgrimage month. April to June and September to November otherwise.',
  stay: 'Half a day.',
  move: 'Metro line 9 to Sheshan, then a short bus or walk to the hill.',
  eat: 'Songjiang town for local Shanghai food, and basic restaurants at the foot of the hill.'
},

'TJN-italian-quarter': {
  intro: [
    'Tianjin had nine foreign concessions, and the Italian one, on the north bank of the Hai river, is the only substantial Italian concession ever established in Asia and the largest surviving piece of Italian colonial urbanism outside Italy.',
    'It was granted in 1902 and built out over the following three decades: a grid of streets round a central piazza, with villas and apartment blocks in a loose Italian manner, tile roofs, loggias, stucco and a church, Our Lady of the Rosary, in red brick. The quarter has been restored as a dining and nightlife district, which means the buildings are in good condition and the ground floors are restaurants, and it works well as an evening destination.',
    'Several buildings have specific histories: Puyi, the last emperor, lived in exile in a villa here, and the Liang Qichao residence, with his Yinbing study, is in the quarter and open as a museum. The Jiefang Bridge, a 1927 bascule bridge that still lifts, crosses the river to the old banking district, and the Tianjin Railway Station is at the quarter’s edge. The Wudadao district, the British concession, is across the river and the two together make a full day.'
  ],
  see: [
    { n: 'The piazza and grid',
      d: 'Italian colonial urbanism from 1902, the only substantial example in Asia, restored and in use.' },
    { n: 'Our Lady of the Rosary',
      d: 'The quarter’s church, in red brick with twin towers, still in use.' },
    { n: 'The Liang Qichao residence',
      d: 'With his Yinbing study, open as a museum, and a significant site in modern Chinese intellectual history.' },
    { n: 'Puyi’s villa',
      d: 'Where the last emperor lived in exile in the quarter, now open.' },
    { n: 'The Jiefang Bridge',
      d: 'A 1927 bascule bridge that still lifts, crossing to the old banking district.' },
    { n: 'The evening',
      d: 'The ground floors are restaurants and bars, and the quarter is best after dark.' }
  ],
  when: 'April to May and September to October. Evenings.',
  stay: 'An evening, or a day with Wudadao.',
  move: 'Walk from Tianjin Railway Station, which is at the edge of the quarter. Thirty minutes from Beijing by rail.',
  eat: 'Restaurants in the quarter itself, and Tianjin goubuli buns and jianbing guozi elsewhere in the city.'
},

'TJN-ancient-culture-street': {
  intro: [
    'Ancient Culture Street in Tianjin is a reconstructed Qing-style commercial lane of about six hundred metres near the Hai river, built in 1986 on the site of the old city’s commercial district, and it is where the city’s traditional crafts are sold.',
    'Three of those crafts are genuinely significant. Yangliuqing woodblock prints, made in a village outside the city since the Ming, are New Year prints with printed outlines and hand-painted colour. Clay Figure Zhang, a family workshop founded in the 1820s, makes painted clay portrait figures and has a dedicated shop and museum. Wei’s kites, from another family workshop, are folding silk and bamboo kites of a quality that puts them in museum collections.',
    'The Tianhou Palace in the middle of the street is the real thing: a temple to the sea goddess Mazu founded in 1326, which is the oldest surviving building in Tianjin and reflects the city’s origin as a port. The rest of the street is souvenir commerce and is crowded, but the craft workshops are worth the visit and the prices for good work are reasonable. The Drum Tower and the old city area are a short walk west.'
  ],
  see: [
    { n: 'The Tianhou Palace',
      d: 'A Mazu temple from 1326, the oldest surviving building in Tianjin, in the middle of the street.' },
    { n: 'Clay Figure Zhang',
      d: 'A family workshop since the 1820s making painted clay portrait figures, with a shop and museum.' },
    { n: 'Yangliuqing prints',
      d: 'New Year woodblock prints with printed outlines and hand-painted colour, made since the Ming.' },
    { n: 'Wei’s kites',
      d: 'Folding silk and bamboo kites of museum quality from another long-established family workshop.' },
    { n: 'The Drum Tower area',
      d: 'A short walk west, with the old city site and more craft shops.' },
    { n: 'The reconstruction',
      d: 'The street itself is 1986 Qing pastiche, which is worth knowing before you arrive.' }
  ],
  when: 'All year. The street is busiest around Chinese New Year, when the print trade peaks.',
  stay: 'Two hours.',
  move: 'Metro line 2 to Dongnanjiao, or a walk from the Italian quarter across the river.',
  eat: 'Tianjin snacks on the street, and goubuli buns and mahua twists nearby.'
},

'TJN-panshan': {
  intro: [
    'Panshan is a mountain about ninety kilometres north of Tianjin city in Jixian, rising to eight hundred and sixty-four metres, and it was an imperial retreat: the Qianlong emperor visited thirty-two times and left over a thousand poems and inscriptions carved into the rock, and he is supposed to have said that had he known of Panshan he would not have gone south.',
    'The mountain is divided traditionally into three tiers, upper, middle and lower, characterised as pines, rocks and water: pine forest at the top, granite boulders and outcrops in the middle, and streams and pools lower down. There is a cable car and a stair route, and the full walk up and down takes most of a day.',
    'What survives of the imperial presence is the carved inscriptions and the ruins of temples; the main complex, the Tianchengsi, was destroyed in the war with Japan and partly rebuilt. The Guayue Peak at the summit has a pagoda. Jixian also has the Dule Temple, which holds a Liao hall from 984 with a sixteen-metre standing Guanyin, the tallest surviving clay statue in China, which is a far more important building than Panshan and is almost always skipped.'
  ],
  see: [
    { n: 'The Dule Temple',
      d: 'In Jixian, a Liao hall from 984 with a sixteen-metre clay Guanyin, the tallest in China. Rarely visited.' },
    { n: 'The Qianlong inscriptions',
      d: 'Over a thousand poems and texts carved into the rock from thirty-two imperial visits.' },
    { n: 'The three tiers',
      d: 'Pines at the top, granite in the middle, water below, which is the traditional description.' },
    { n: 'Guayue Peak',
      d: 'The summit at eight hundred and sixty-four metres, with a pagoda and a long view.' },
    { n: 'The ruined temples',
      d: 'Destroyed in the war with Japan and partly rebuilt, with foundations and fragments throughout.' },
    { n: 'The stair route',
      d: 'A full day up and down, or a cable car for most of the climb.' }
  ],
  when: 'April to June and September to October. Autumn colour is good.',
  stay: 'A full day, including Dule Temple.',
  move: 'Ninety kilometres from Tianjin or a hundred from Beijing, by bus or car to Jixian.',
  eat: 'Jixian town for northern food, with the local chestnuts and mountain vegetables.'
},

'HEB-qingdong-tombs': {
  intro: [
    'The Eastern Qing Tombs at Zunhua in Hebei hold five emperors, fifteen empresses and well over a hundred concubines, princes and princesses across a valley of about eighty square kilometres, and they are the largest and best preserved imperial burial complex in China.',
    'Two are the reason to come. Yuling, the tomb of the Qianlong emperor, has an underground chamber that can be entered: a sequence of marble vaults with carved Buddhist figures, Sanskrit and Tibetan sutra text cut into the walls and doors of single marble slabs carved with bodhisattvas, which is the finest stone carving of the Qing period. Dingdongling, the tomb of the empress dowager Cixi, has a hall with gilded and carved decoration of extraordinary extravagance and a phoenix-above-dragon relief on the stair, reversing the usual order.',
    'Both tombs were looted in 1928 by a warlord’s troops who dynamited the chambers, which is why they are open and why the coffins were found disturbed. The approach to the whole site is a six-kilometre spirit way with a great gate, stone animals and a stele pavilion. The site is spread out, needs a car between tombs, and gets a fraction of the Ming Tombs’ visitors despite being considerably better.'
  ],
  see: [
    { n: 'Yuling',
      d: 'Qianlong’s underground chamber, with Sanskrit and Tibetan sutras and bodhisattvas cut into marble.' },
    { n: 'Dingdongling',
      d: 'Cixi’s tomb, with gilded carved halls and a phoenix-above-dragon stair reversing the usual order.' },
    { n: 'The spirit way',
      d: 'Six kilometres of approach with a great gate, stone animals and a stele pavilion.' },
    { n: 'The 1928 looting',
      d: 'Chambers dynamited by a warlord’s troops, which is why they can be entered at all.' },
    { n: 'The scale',
      d: 'Five emperors and over a hundred other burials across eighty square kilometres.' },
    { n: 'The quiet',
      d: 'Considerably better than the Ming Tombs and visited by a fraction of the people.' }
  ],
  when: 'April to June and September to October.',
  stay: 'A full day.',
  move: 'Two and a half hours from Beijing by car. A car is needed between the tombs; public transport is poor.',
  eat: 'Basic restaurants at the site and in Zunhua.'
},

'HEB-zhengding': {
  intro: [
    'Zhengding, half an hour north of Shijiazhuang in Hebei, is a small town with an unusual concentration of early Buddhist architecture: four pagodas of different types within a few streets, and the Longxing Temple, which holds several of the most important surviving Song buildings in China.',
    'The Longxing Temple has the Moni Hall of 1052, a square hall with a cruciform plan and gabled porches on all four sides, which is an arrangement known from paintings but surviving almost nowhere, and the Dabei Pavilion with a twenty-two-metre bronze Guanyin with multiple arms cast in 971, which is the tallest surviving bronze Buddhist statue in China. There is also a revolving sutra cabinet from the Song, a piece of mechanical joinery of a kind that survives in only a handful of places.',
    'The four pagodas are each of a different type and period: the Xumi from 636, square and Tang; the Hua from the Jin, with a strange sculpted upper section of elephants and lions; the Lingxiao, with a Tang base and a Jin timber-and-brick upper structure; and the Chengling, octagonal from 1109. Zhengding is a day trip from Shijiazhuang or Beijing and is one of the best architectural days in northern China.'
  ],
  see: [
    { n: 'The Moni Hall',
      d: 'From 1052, square with gabled porches on all four sides, an arrangement that survives almost nowhere else.' },
    { n: 'The bronze Guanyin',
      d: 'Twenty-two metres, cast in 971, the tallest surviving bronze Buddhist statue in China.' },
    { n: 'The revolving sutra cabinet',
      d: 'Song mechanical joinery of a kind surviving in only a handful of places.' },
    { n: 'The Hua Pagoda',
      d: 'Jin dynasty, with a sculpted upper section of elephants and lions unlike any other pagoda in China.' },
    { n: 'The Xumi Pagoda',
      d: 'From 636, square and Tang, the oldest of the four.' },
    { n: 'The four-pagoda walk',
      d: 'All within a few streets, each of a different type and period, which makes the town an architecture lesson.' }
  ],
  when: 'April to June and September to October.',
  stay: 'A full day.',
  move: 'Half an hour from Shijiazhuang by local train or bus, or two hours from Beijing by high-speed rail.',
  eat: 'Hebei food in the town, with noodles and the local donkey meat sandwich.'
},

'HEB-baiyangdian': {
  intro: [
    'Baiyangdian is the largest freshwater wetland in northern China, about three hundred and sixty square kilometres of shallow lakes, reed beds and channels in central Hebei, with villages built on islands and a population that has traditionally lived by fishing, reed cutting and duck farming.',
    'The reed beds are the defining feature: tens of thousands of hectares of them, cut in winter for matting and roofing and standing three or four metres high in summer, so that moving through the wetland is moving along channels with green walls on both sides. Boats are the transport and some villages have no road access at all.',
    'The lotus flowers from July to August across large areas, which is the peak visitor season. The wetland was also the base of a guerrilla unit during the war with Japan, the Yanling Dui, who fought from the reeds and are the subject of a well-known novel and film, and there is a museum on that. Xiong’an New Area, the new city being built from 2017 beside the wetland as a relief centre for Beijing, is immediately adjacent, which has brought enormous change and raised real questions about the wetland’s water supply and future.'
  ],
  see: [
    { n: 'The reed channels',
      d: 'Boats along waterways with reed walls three or four metres high on both sides.' },
    { n: 'The lotus',
      d: 'July to August across large areas of open water, which is the peak season.' },
    { n: 'The island villages',
      d: 'Some with no road access, reached only by boat, with fishing and reed cutting as the livelihood.' },
    { n: 'The guerrilla museum',
      d: 'On the Yanling Dui who fought the Japanese from the reeds, and the novel and film about them.' },
    { n: 'The winter reed cutting',
      d: 'Which is when the wetland looks completely different and the local economy is at work.' },
    { n: 'Xiong’an',
      d: 'The new city rising immediately beside the wetland, which is changing the whole area.' }
  ],
  when: 'July to August for lotus. Winter for the reed cutting and the frozen channels.',
  stay: 'A night.',
  move: 'High-speed rail to Baiyangdian station from Beijing in under an hour, then boats from the docks.',
  eat: 'Wetland food: lake fish, salted duck eggs, lotus root and the local crab.'
},

'LNG-lushun': {
  intro: [
    'Lushun, formerly Port Arthur, at the tip of the Liaodong peninsula, was the warm-water naval base that Russia leased in 1898 and that Japan took in 1905 after an eleven-month siege which was one of the bloodiest engagements of the Russo-Japanese War and a rehearsal for the trench warfare of 1914.',
    'The battlefield remains. Fort 203, the hill whose capture gave the Japanese artillery observation over the harbour, has its trenches, concrete emplacements and a Japanese memorial shell casing on the summit. The Dongjiguan fort has intact Russian underground works, tunnels and gun positions that can be walked. The scale of the casualties, around a hundred thousand in total, is what the sites convey.',
    'The town also has the Russo-Japanese prison, built by Russia and extended by Japan, where Chinese and Korean prisoners were held and executed, including the Korean independence activist Ahn Jung-geun, which makes it a significant site for Korean visitors. The old Russian street, the 1903 railway station and the naval harbour are also here. Parts of Lushun have been restricted military areas in the past and access rules have changed over time, so some sites may be closed.'
  ],
  see: [
    { n: 'Fort 203',
      d: 'The hill whose capture decided the siege, with trenches, emplacements and a Japanese memorial on top.' },
    { n: 'Dongjiguan fort',
      d: 'Intact Russian underground works with tunnels and gun positions that can be walked.' },
    { n: 'The Russo-Japanese prison',
      d: 'Built by Russia, extended by Japan, where Ahn Jung-geun and many others were executed.' },
    { n: 'The old Russian street',
      d: 'With the 1903 railway station and the surviving buildings of the lease period.' },
    { n: 'The naval harbour',
      d: 'The warm-water anchorage that the whole war was fought over, viewable from the hills.' },
    { n: 'The siege history',
      d: 'Eleven months and around a hundred thousand casualties, a rehearsal for the Western Front.' }
  ],
  when: 'May to October. Check current access; parts of the area have been restricted in the past.',
  stay: 'A full day from Dalian.',
  move: 'An hour from Dalian by bus or light rail. Taxis between the forts, which are spread out.',
  eat: 'Dalian seafood, or basic restaurants in Lushun town.'
},

'LNG-benxi': {
  intro: [
    'The Benxi Water Cave in eastern Liaoning is the longest navigable water-filled cave in Asia: a limestone cave with an underground river running through it, of which about three kilometres have been explored and around two point eight are open to visitors by boat.',
    'The boats are electric and the trip takes about forty minutes each way through chambers up to thirty-eight metres high, with formations lit along the route. The water is a constant seven or eight degrees and the air in the cave stays around ten all year, so warm clothing is provided and is necessary even in August.',
    'There is also a dry cave section with a walking route, and the limestone gorge outside with a river and walking paths. The cave is about thirty-five kilometres from Benxi city and two hours from Shenyang, and the surrounding area, Benxi county, has good autumn colour in October in the maple valleys, which is a regional draw. The site is a standard domestic attraction with the usual shuttle and queue arrangements, and the boat trip can involve a long wait at peak times.'
  ],
  see: [
    { n: 'The boat trip',
      d: 'Forty minutes each way on an underground river through chambers up to thirty-eight metres high.' },
    { n: 'The temperature',
      d: 'Ten degrees in the cave all year with water at seven or eight, so coats are provided and needed.' },
    { n: 'The dry cave',
      d: 'A separate walking section with formations, included on the ticket.' },
    { n: 'The gorge outside',
      d: 'Limestone walls, a river and walking paths, which most visitors skip.' },
    { n: 'The autumn maples',
      d: 'In the surrounding Benxi county valleys in October, which is a regional attraction in its own right.' },
    { n: 'Going early',
      d: 'The boat queue can be long at peak times, so the first hour is worth it.' }
  ],
  when: 'May to October, with October for the autumn colour outside.',
  stay: 'Half a day.',
  move: 'Two hours from Shenyang by bus or car, thirty-five kilometres from Benxi city.',
  eat: 'Northeastern food in Benxi, with stews, pickled cabbage and dumplings.'
},

'LNG-bingyu': {
  intro: [
    'Bingyu Valley in eastern Liaoning, about two hours from Dalian, is a river gorge with granite peaks and cliffs rising directly from the water, and it is marketed as the little Guilin of the north, which is the usual comparison and is not entirely unfair.',
    'The valley is visited by boat along the Yingna river between the peaks, then on foot along paths and up stairs to viewpoints, with a cable car on one section. The rock is granite rather than limestone, so the forms are blockier than Guilin’s and the valley is wooded rather than planted with rice, which makes the comparison inexact but the landscape good.',
    'Autumn, in early to mid October, is the season: the valley fills with colour and the water is low and clear. Summer brings rafting and swimming and is the busy domestic season. Winter freezes the river and the valley is used for ice climbing on the frozen waterfalls, which is a minor but genuine attraction. The site is well developed with shuttles and boardwalks and there are guesthouses at the gate, which makes an overnight and an early start worthwhile.'
  ],
  see: [
    { n: 'The boat trip',
      d: 'Along the Yingna river between granite peaks rising straight out of the water.' },
    { n: 'The autumn colour',
      d: 'Early to mid October, when the wooded valley turns and the water is low and clear.' },
    { n: 'The viewpoint stairs',
      d: 'Up from the valley floor to platforms over the river, with a cable car on one section.' },
    { n: 'Summer rafting',
      d: 'On the river, which is the busy domestic season activity.' },
    { n: 'The frozen waterfalls',
      d: 'Used for ice climbing in winter, which is a small but real draw.' },
    { n: 'Staying at the gate',
      d: 'Guesthouses outside the entrance, which makes an early start possible.' }
  ],
  when: 'Early to mid October for colour. June to August for water activities. Winter for ice.',
  stay: 'A night.',
  move: 'Two hours from Dalian by bus or car. Shuttles and boats inside the valley.',
  eat: 'Guesthouse food at the gate: northeastern stews, river fish and mountain vegetables.'
},

'HLJ-siberian-tigers': {
  intro: [
    'The Siberian Tiger Park at Harbin is a breeding centre for Amur tigers, holding several hundred animals across a large site, and it is the largest facility of its kind in the world. Its stated purpose is conservation breeding for eventual reintroduction.',
    'That purpose is contested and the visit is worth going into with clear eyes. Visitors are driven through enclosures in caged buses, live animals can be bought to be fed to the tigers in front of the vehicles, and the enclosures are bare. Critics, including conservation biologists, argue that captive-bred tigers of mixed and undocumented lineage are not suitable for reintroduction, that none have been released, and that facilities of this kind in China have been linked to the trade in tiger parts.',
    'The animals themselves are magnificent and the Amur tiger is genuinely endangered, with a wild population in the low hundreds across the Russian Far East and northeastern China. Visitors who want to see wild-living Amur tigers in China should look instead at the Northeast Tiger and Leopard National Park on the Jilin and Heilongjiang border, established in 2021, where a small resident wild population is monitored by camera trap, though sightings are not a realistic prospect for a visitor.'
  ],
  see: [
    { n: 'The tigers',
      d: 'Several hundred Amur tigers, the largest captive population of the subspecies anywhere.' },
    { n: 'The caged bus tour',
      d: 'Driven through the enclosures, which is how the whole site is visited.' },
    { n: 'The welfare questions',
      d: 'Live feeding, bare enclosures and no releases, which is worth knowing before buying a ticket.' },
    { n: 'The conservation argument',
      d: 'Biologists dispute that mixed-lineage captive tigers are suitable for reintroduction at all.' },
    { n: 'The wild population',
      d: 'In the low hundreds across the Russian Far East and northeastern China.' },
    { n: 'The national park alternative',
      d: 'The Northeast Tiger and Leopard park on the Jilin border, where wild animals are monitored.' }
  ],
  when: 'All year. The tigers are more active in the cold, so winter visits show them better.',
  stay: 'Two hours.',
  move: 'On the northern edge of Harbin, reachable by bus or taxi in about thirty minutes.',
  eat: 'Back in Harbin, on Central Street or in the Russian quarter.'
},

'HLJ-mohe': {
  intro: [
    'Mohe is the northernmost town in China, at fifty-three degrees north on the Heilongjiang river with Russia on the far bank, and it is marketed as the Arctic village, which is an exaggeration of about fifteen degrees of latitude but conveys the idea.',
    'It is cold. The record low is minus fifty-two point three degrees, recorded in 1969, and January averages around minus thirty, which is the main reason people come: to experience that, see the frozen river, and visit the northernmost point marker at Beijicun. Winter brings ice fog, frost-covered trees and days of six or seven hours.',
    'The other draw is summer, when the town has around seventeen hours of daylight around the solstice and white nights where the sky does not fully darken, plus an occasional faint aurora, which is the only place in China where the northern lights are seen at all, though sightings are rare and weak. The forests around are Siberian larch and birch, with good autumn colour in September. Mohe burned almost completely in the 1987 Great Black Dragon Fire, one of the largest forest fires of the twentieth century, and the town is largely rebuilt.'
  ],
  see: [
    { n: 'Beijicun',
      d: 'The northernmost point marker in China, on the Heilongjiang river with Russia opposite.' },
    { n: 'The winter cold',
      d: 'January around minus thirty, with a record of minus fifty-two, which is why most people come.' },
    { n: 'The white nights',
      d: 'Around seventeen hours of daylight at midsummer, with the sky not fully darkening.' },
    { n: 'The aurora',
      d: 'The only place in China where it is seen, though sightings are rare and faint.' },
    { n: 'The 1987 fire museum',
      d: 'On the Great Black Dragon Fire, one of the largest forest fires of the twentieth century.' },
    { n: 'The autumn larch',
      d: 'In September, across Siberian larch and birch forest, before the snow comes.' }
  ],
  when: 'Late December to February for the cold, June for the white nights, September for colour.',
  stay: 'Two or three nights.',
  move: 'Fly to Mohe, or a long train from Harbin. Proper cold-weather clothing is essential in winter.',
  eat: 'Northeastern food, river fish from the Heilongjiang, and Russian-influenced dishes.'
},

'HLJ-wudalianchi': {
  intro: [
    'Wudalianchi, the five connected lakes, in northern Heilongjiang is a volcanic field of fourteen cones with lava flows that dammed a river in 1719 and 1721, the most recent volcanic eruptions in mainland China, creating a chain of five lakes linked by channels.',
    'The lava is young enough to be bare and sharp, and the Shilong, the stone dragon, is a flow field of around sixty square kilometres of black ropy and blocky lava with almost no soil on it, crossed by boardwalks. Laoheishan, the most recent cone, can be climbed in about half an hour to a crater rim with the whole field below.',
    'The water is the other thing. The springs here are highly mineralised and have been drunk as a cure for a century, with bathhouses and drinking halls where people queue with containers, and the site is a designated health resort with a substantial domestic clientele coming for treatment rather than sightseeing. There are also ice caves where lava tubes hold ice year round. It is a UNESCO global geopark and is remote enough that foreign visitors are almost unknown.'
  ],
  see: [
    { n: 'The Shilong lava field',
      d: 'Sixty square kilometres of bare black ropy and blocky lava from the 1719 to 1721 eruptions.' },
    { n: 'Laoheishan',
      d: 'The most recent cone, climbable in half an hour, with a crater rim and the field below.' },
    { n: 'The mineral springs',
      d: 'Drunk as a cure for a century, with drinking halls where people queue with containers.' },
    { n: 'The five lakes',
      d: 'Formed when lava dammed a river, linked by channels, with boat trips in summer.' },
    { n: 'The ice caves',
      d: 'Lava tubes that hold ice all year, open to visitors with lights.' },
    { n: 'The health resort clientele',
      d: 'A substantial domestic population comes here for treatment rather than for the volcano.' }
  ],
  when: 'June to September. Winters are severe and much of the site closes.',
  stay: 'Two nights.',
  move: 'Train or bus to Wudalianchi or Bei’an from Harbin, five to six hours. Shuttles inside.',
  eat: 'Northeastern food, lake fish and the local tofu, which is made with the mineral water.'
},

'HLJ-yabuli': {
  intro: [
    'Yabuli is a ski resort about two hundred kilometres east of Harbin, the first major one built in China and the venue for the 1996 Asian Winter Games, with around twenty-five runs on a mountain of about fifteen hundred metres and a vertical of around five hundred and fifty.',
    'It has been through several owners and renovations and now operates as a large resort with hotels, a village, and a long alpine slide in summer. The season runs from late November to early April with reliable cold and almost entirely machine-made snow, since Heilongjiang is cold but dry.',
    'The skiing is middling by international standards but the conditions are consistent and the resort has the longest run in China at about five kilometres. It is predominantly a beginner market, which means crowded lower slopes, variable on-hill etiquette and long queues at weekends and in the Spring Festival period. It combines naturally with the Harbin ice festival and the Songhua rime at Jilin into a northeastern winter trip, and the train from Harbin takes about three hours.'
  ],
  see: [
    { n: 'The long run',
      d: 'About five kilometres top to bottom, which is the longest in China.' },
    { n: 'The consistent cold',
      d: 'Reliable conditions from late November to early April, with almost all snow machine-made.' },
    { n: 'The upper mountain',
      d: 'Quieter than the base, where the beginner market concentrates.' },
    { n: 'The summer alpine slide',
      d: 'A long track down the mountain, which is the off-season operation.' },
    { n: 'The Harbin pairing',
      d: 'Three hours from the ice festival, which is the obvious winter combination.' },
    { n: 'Avoiding Spring Festival',
      d: 'The holiday fills the resort and the queues become serious.' }
  ],
  when: 'January and February for the best snow. Late November to early April for the season.',
  stay: 'Three nights.',
  move: 'Train from Harbin, about three hours, or a resort transfer by road.',
  eat: 'Resort hotel restaurants, and northeastern food in the village.'
},

'JIL-jilin-city': {
  intro: [
    'Jilin city sits on a bend of the Songhua river in Jilin province and is mostly a base: for the river rime in winter, for Beidahu skiing, and for the Longtan and Beishan parks in the city itself. It is a pleasant northeastern river city that very few foreign visitors stop in.',
    'The one genuinely unusual museum is the Jilin Meteorite Museum, which holds the Jilin meteorite, the largest stony meteorite ever recovered: a shower fell on the city in March 1976 and the main mass weighs one thousand seven hundred and seventy kilograms, which is displayed along with many smaller fragments and the account of the fall, in which nobody was injured.',
    'Beishan park has temples on two hills with a long stair walk and good views, and is heavily used by locals. The Catholic church on the riverbank, built in 1917 in Gothic style, is a landmark. The Wen Miao Confucian temple is one of the better preserved in the northeast. Longtanshan has the remains of a Goguryeo-period mountain fortress, which links to the Ji’an sites further south. The riverside in winter, with the rime on the trees, is the reason most people come.'
  ],
  see: [
    { n: 'The Jilin meteorite',
      d: 'The largest stony meteorite ever recovered, at one thousand seven hundred and seventy kilograms, from a 1976 fall.' },
    { n: 'The river rime',
      d: 'On the Songhua banks on cold still mornings from December to February, which is the city’s main draw.' },
    { n: 'Beishan park',
      d: 'Temples on two hills with a long stair walk and views, heavily used by locals.' },
    { n: 'The Catholic church',
      d: 'From 1917, Gothic, on the riverbank, and the most distinctive building in the city.' },
    { n: 'The Wen Miao',
      d: 'One of the better preserved Confucian temples in northeastern China.' },
    { n: 'Longtanshan',
      d: 'With the remains of a Goguryeo mountain fortress, linking to the Ji’an sites to the south.' }
  ],
  when: 'December to February for the rime and skiing. June to September is mild and quiet.',
  stay: 'Two nights.',
  move: 'High-speed rail to Jilin. Buses and taxis in the city; Beidahu is forty minutes out.',
  eat: 'Northeastern food: stews, pickled cabbage, river fish and the Korean restaurants.'
},

'JIL-ji-an': {
  intro: [
    'Ji’an on the Yalu river in southern Jilin, with North Korea on the opposite bank, was the capital of Goguryeo from 3 to 427 AD, a kingdom that covered much of what is now northeastern China and northern Korea, and the tombs and city walls here are UNESCO-listed.',
    'The outstanding object is the Haotaiwang stele: a six-and-a-half-metre pillar of rough stone raised in 414, carved with about eighteen hundred characters recording the reign and campaigns of King Gwanggaeto, which is the single most important primary source for Goguryeo history and for early Korean and Japanese relations, and it is consequently a contested document in the historiography of all three countries.',
    'The General’s Tomb is a seven-tier stepped stone pyramid about thirteen metres high, built of dressed granite blocks, which is the best preserved of the royal tombs. The Wunu Mountain City and the Gungnae walled city are the fortress sites. Several painted tombs with murals exist but are closed for conservation. The whole site is politically sensitive, since whether Goguryeo is Chinese or Korean history is actively disputed, and the presentation here reflects the Chinese position.'
  ],
  see: [
    { n: 'The Haotaiwang stele',
      d: 'Six and a half metres of rough stone from 414 with eighteen hundred characters on Gwanggaeto’s reign.' },
    { n: 'The General’s Tomb',
      d: 'A seven-tier stepped granite pyramid thirteen metres high, the best preserved royal tomb.' },
    { n: 'The Gungnae city walls',
      d: 'The Goguryeo capital’s stone walls, substantial stretches of which survive in the modern town.' },
    { n: 'Wunu Mountain City',
      d: 'A fortress site on a hill, the earliest Goguryeo capital, a drive from Ji’an.' },
    { n: 'The Yalu river',
      d: 'With North Korea on the far bank, visible from the riverside road and walkway.' },
    { n: 'The historiography',
      d: 'Whether Goguryeo is Chinese or Korean history is actively disputed, and the presentation here takes a side.' }
  ],
  when: 'May to October. Winters are cold and some sites restrict access.',
  stay: 'Two nights.',
  move: 'Rail or bus from Tonghua or Shenyang. Taxis between the scattered sites.',
  eat: 'Northeastern and Korean-influenced food: cold noodles, grilled meat and river fish.'
},

'HUB-yellow-crane': {
  intro: [
    'The Yellow Crane Tower stands on Snake Hill above the Yangtze in Wuchang, and it is one of the most written-about buildings in Chinese literature: Li Bai, Cui Hao, Wang Wei and Mao all wrote poems referencing it, and Cui Hao’s is one of the most anthologised poems in the language.',
    'The building is not old. A tower has stood here in some form since 223 AD and has been destroyed and rebuilt perhaps a dozen times, most recently burning down in 1884; the present structure dates from 1981, is concrete, is five storeys and fifty-one metres, and stands about a kilometre from the original site because the railway bridge took the hill.',
    'Knowing that, it still works, because the view is the point: the Yangtze below, the 1957 bridge, and the city on both banks, which is what every poet who wrote about it was describing. The interior has murals and poetry displays on each floor and a bell to ring. The surrounding park has steles, a Buddhist pagoda and the old city wall fragment. It is best at dusk, and the Hubei Provincial Museum with the Marquis Yi bells is twenty minutes away.'
  ],
  see: [
    { n: 'The view',
      d: 'The Yangtze, the 1957 bridge and both banks of the city, which is what the poems describe.' },
    { n: 'The poetry displays',
      d: 'On each floor, with Cui Hao’s and Li Bai’s texts, which is why the building matters at all.' },
    { n: 'The rebuilding history',
      d: 'A tower since 223, destroyed perhaps a dozen times, with the present concrete one from 1981.' },
    { n: 'Dusk',
      d: 'When the river and the bridge light and the view is at its best.' },
    { n: 'The park',
      d: 'Steles, a Buddhist pagoda and a fragment of the old city wall around the tower.' },
    { n: 'The Hubei Museum',
      d: 'Twenty minutes away, with the Marquis Yi bronze bells, which is the better site of the two.' }
  ],
  when: 'March to May and September to November. Wuhan summers are among the hottest in China.',
  stay: 'Two hours.',
  move: 'Metro line 4 to Fuxing Road, then a walk. On the Wuchang side of the river.',
  eat: 'Wuchang for Hubei food, reganmian noodles and the river fish.'
},

'HUN-hengshan': {
  intro: [
    'Southern Hengshan in Hunan is the southernmost of the five sacred mountains of Chinese tradition, rising to one thousand three hundred metres at Zhurong Peak, and unlike the northern four it is heavily forested and green, which gives it a completely different character.',
    'It is also unusual in having Buddhist and Taoist establishments side by side throughout, in some cases in the same building, which is rare and reflects a long history of coexistence here. The Nanyue Grand Temple at the foot is the largest temple complex in southern China, with nine courtyards on an axis and both Buddhist and Taoist halls within the same walls.',
    'The mountain is a working pilgrimage site with heavy traffic, particularly at the eighth lunar month when the mountain’s birthday brings enormous numbers of worshippers. A road with shuttle buses and a cable car reach the upper temples, and a stair route of several hours climbs through forest past the Zhusheng, Fuyan and Xuandu temples. Zhurong Peak has a small stone temple on the summit and a sea of cloud below it in the early morning. The town of Nanyue at the foot is given over to the pilgrim trade.'
  ],
  see: [
    { n: 'The Nanyue Grand Temple',
      d: 'Nine courtyards at the foot, the largest temple complex in southern China, with both faiths inside one wall.' },
    { n: 'Zhurong Peak',
      d: 'Thirteen hundred metres with a small stone temple on the summit and cloud below at dawn.' },
    { n: 'The stair route',
      d: 'Several hours up through forest past the Zhusheng, Fuyan and Xuandu temples.' },
    { n: 'The two faiths together',
      d: 'Buddhist and Taoist establishments side by side, sometimes in the same building, which is rare.' },
    { n: 'The forest',
      d: 'Dense and green, which makes this quite unlike the bare northern sacred mountains.' },
    { n: 'The eighth lunar month',
      d: 'The mountain’s birthday, when pilgrim numbers are enormous and the whole town fills.' }
  ],
  when: 'April to June and September to November. Avoid the eighth lunar month unless you want the pilgrimage.',
  stay: 'Two days with a night on the mountain.',
  move: 'High-speed rail to Hengshan West, then a bus to Nanyue. Shuttles and a cable car on the mountain.',
  eat: 'Temple vegetarian food, and Hunan dishes in Nanyue town.'
},

'HUN-shaoshan': {
  intro: [
    'Shaoshan is the village in Hunan where Mao Zedong was born in 1893 and lived until he was sixteen, and it is the most visited site of Chinese revolutionary tourism, receiving millions of people a year, mostly in organised groups.',
    'The former residence is a mud-brick and tile farmhouse of thirteen rooms shared originally with another family, with the bedrooms, kitchen and farm equipment preserved, and it is instructive: the Mao family were comparatively prosperous peasants, not destitute, which is relevant to his later politics. The queue to walk through it can be an hour.',
    'The site also has a large bronze statue in a square where groups lay flowers and have photographs taken, a memorial museum covering his life in a conventional hagiographic register, the Mao family ancestral hall, and the school he attended. Watching the visitors is at least as interesting as the exhibits: tour groups in red uniforms, bussed in, singing revolutionary songs, buying memorabilia. It is a straightforward day trip from Changsha and is worth doing as an observation of contemporary Chinese political culture rather than for the buildings.'
  ],
  see: [
    { n: 'The former residence',
      d: 'A thirteen-room mud-brick farmhouse, preserved, which shows a prosperous peasant family rather than a poor one.' },
    { n: 'The bronze statue square',
      d: 'Where groups lay flowers and photograph themselves, which is the centre of the pilgrimage.' },
    { n: 'The memorial museum',
      d: 'A conventional hagiographic account of his life, which is worth seeing as a document of official history.' },
    { n: 'The visitors',
      d: 'Organised groups in red uniforms singing revolutionary songs, which is the real spectacle here.' },
    { n: 'The ancestral hall',
      d: 'The Mao family hall in the village, with the clan records.' },
    { n: 'The school',
      d: 'Where he was taught as a boy, preserved alongside the house.' }
  ],
  when: 'March to May and September to November. December 26, his birthday, brings the largest crowds.',
  stay: 'Half a day.',
  move: 'High-speed rail to Shaoshan South from Changsha, under an hour, then a shuttle.',
  eat: 'Hunan food in the village, with the inevitable Mao family braised pork.'
},

'HUN-yueyang': {
  intro: [
    'Yueyang in northern Hunan stands where Dongting Lake meets the Yangtze, and the Yueyang Tower on the lakeshore is one of the three great towers of southern China, famous because of a single essay: the Memorial to Yueyang Tower, written by Fan Zhongyan in 1046, which is one of the texts every Chinese schoolchild learns.',
    'Fan never visited; he wrote it from a painting at a friend’s request, and it contains the line about being concerned before the world is concerned and happy after the world is happy, which became a touchstone of Confucian public duty. The tower itself is a Qing timber building of three storeys with an unusual helmet-shaped roof built without a single nail, standing on a city wall section above the water.',
    'Dongting Lake behind it is the second largest freshwater lake in China and varies enormously with the season, from under three thousand square kilometres in the dry months to much more in the summer flood. Junshan Island, reachable by boat, has a bamboo forest and tombs. The lake is also the habitat of the Yangtze finless porpoise, of which around twelve hundred remain, and sightings from boats are possible. Wintering birds, including Siberian cranes, use the wetlands from November to March.'
  ],
  see: [
    { n: 'Yueyang Tower',
      d: 'A Qing timber building with a helmet-shaped roof built without nails, on the city wall above the lake.' },
    { n: 'The Fan Zhongyan essay',
      d: 'Written in 1046 from a painting, and one of the texts every Chinese schoolchild learns.' },
    { n: 'Dongting Lake',
      d: 'The second largest freshwater lake in China, varying enormously between dry season and summer flood.' },
    { n: 'The finless porpoise',
      d: 'Around twelve hundred remain in the Yangtze system, and sightings from lake boats are possible.' },
    { n: 'Junshan Island',
      d: 'Reachable by boat, with a bamboo forest and old tombs, and much quieter than the tower.' },
    { n: 'The wintering birds',
      d: 'Siberian cranes and large numbers of waterfowl on the wetlands from November to March.' }
  ],
  when: 'April to June and September to November. November to March for the birds.',
  stay: 'A night.',
  move: 'High-speed rail to Yueyang East, an hour from Changsha or Wuhan. Taxis to the tower and the docks.',
  eat: 'Hunan food and Dongting lake fish, with the local smoked and chilli dishes.'
},

'HUN-hongjiang': {
  intro: [
    'Hongjiang in western Hunan is a merchant town at the junction of two rivers that was a major trading port for tung oil, timber, opium and salt from the Ming through to the twentieth century, and about three hundred of its merchant compounds, guild halls, warehouses and shops survive on steep lanes above the water.',
    'It is not restored into a show town. The buildings are weathered and many are still occupied, with laundry on the balconies and shops in the ground floors, and the quarter has the feel of a place that simply stopped being important rather than one that has been curated. The compounds are built tall and tight with internal courtyards and sky wells, and several are open with displays on the trades carried on in them.',
    'The specific interest is the range of institutions: guild halls for traders from different provinces, banks, a newspaper office, an opium den, a brothel and several warehouse complexes, which together document a nineteenth-century river port in a way few Chinese towns do. It is about an hour from Huaihua, which is on the high-speed network, and is visited almost entirely by Chinese travellers.'
  ],
  see: [
    { n: 'The merchant compounds',
      d: 'Around three hundred surviving, tall and tight with internal sky wells, many still occupied.' },
    { n: 'The guild halls',
      d: 'Built by traders from different provinces, which shows how the port actually worked.' },
    { n: 'The trade displays',
      d: 'In the open compounds, on tung oil, timber, salt and opium, which were the town’s business.' },
    { n: 'The unrestored condition',
      d: 'Weathered and lived in rather than curated, which is the whole appeal.' },
    { n: 'The river junction',
      d: 'Where two rivers meet below the town, which is why the port was here.' },
    { n: 'The institutional range',
      d: 'Banks, a newspaper office, warehouses and worse, documenting a river port in unusual detail.' }
  ],
  when: 'March to June and September to November. Summer is hot and humid.',
  stay: 'A night.',
  move: 'An hour from Huaihua, which is on the high-speed network. The town is lanes and stairs.',
  eat: 'Hunan food: cured pork, sour fish, rice noodles and a great deal of chilli.'
},

'GZH-guiyang': {
  intro: [
    'Guiyang is the capital of Guizhou, at about eleven hundred metres on a karst plateau, and it is a pleasant and moderately interesting city that functions mainly as the hub for the province: high-speed rail now reaches most of Guizhou from here, which has transformed what used to be one of the most difficult provinces to travel in.',
    'The city itself has the Jiaxiu Pavilion, a three-storey timber tower on a rock in the Nanming river built in 1598 and reached by an arched stone bridge, which is the city emblem, and the Qianming Temple nearby. The Guizhou Provincial Museum is good on the eighteen ethnic minorities of the province, which is the highest concentration in China after Yunnan.',
    'Qingyan, thirty kilometres south, is the better half of a visit: a Ming garrison town with a stone wall, four gates, stone-paved lanes, temples, a Catholic church and ancestral halls, which was built in 1378 to hold the route south and is one of the best preserved small walled towns in China. It is commercialised on the main lanes and quiet elsewhere. Guiyang’s food is Guizhou food, which means sour rather than numbing, and the city also has a large night market culture.'
  ],
  see: [
    { n: 'Qingyan',
      d: 'A Ming garrison town thirty kilometres south with a stone wall, four gates and paved lanes.' },
    { n: 'Jiaxiu Pavilion',
      d: 'A timber tower from 1598 on a rock in the river, reached by an arched stone bridge.' },
    { n: 'The Guizhou Provincial Museum',
      d: 'Good on the eighteen ethnic minorities of the province, which is the best introduction to them.' },
    { n: 'The night markets',
      d: 'Substantial, with grilled fish, sour soup and the local chilli, which is the city’s real pleasure.' },
    { n: 'The rail hub',
      d: 'High-speed lines now reach most of Guizhou from here, which has opened up the whole province.' },
    { n: 'Guizhou food',
      d: 'Sour rather than numbing: fermented tomato fish soup, and chilli used differently from Sichuan.' }
  ],
  when: 'April to June and September to November. The plateau climate is mild year round.',
  stay: 'Two nights.',
  move: 'Airport and a major high-speed rail hub. Buses and taxis to Qingyan.',
  eat: 'Sour fish soup, grilled fish, siwawa spring rolls and the Guiyang night market.'
},

'GZH-anshun': {
  intro: [
    'Anshun in western Guizhou is the base for the Huangguoshu falls, but the more unusual thing in the area is the Tunpu: villages descended from Ming garrison soldiers sent here from Jiangnan in the 1380s to hold the southwest, whose descendants have kept a distinct identity for six hundred years.',
    'The Tunpu women still wear a dress of Ming derivation, with a long blue robe and a particular way of binding the hair, and the villages have Ming military architecture with stone walls, stone houses and stone roof slabs, laid out defensively with narrow lanes and gun ports. Yunshantun and Tianlong are the two main villages open to visitors.',
    'The other Tunpu survival is Dixi, ground opera: masked performances of military epics in open ground, with painted wooden masks worn on the forehead rather than the face and a black veil over the eyes, accompanied by gong and drum, performed at New Year and at harvest. It is on the UNESCO intangible heritage list and is genuinely a six-hundred-year continuity rather than a revival. Anshun also has the Longgong caves and the Getu river karst area.'
  ],
  see: [
    { n: 'Yunshantun',
      d: 'A Tunpu village of stone walls, houses and roof slabs, laid out defensively with gun ports.' },
    { n: 'Dixi ground opera',
      d: 'Masked military epics performed in the open with masks worn on the forehead and a veil over the eyes.' },
    { n: 'The Tunpu dress',
      d: 'Ming-derived blue robes and hair binding, still worn by older women after six hundred years.' },
    { n: 'Tianlong',
      d: 'The other main Tunpu village, more developed, with a school building and a temple.' },
    { n: 'Huangguoshu',
      d: 'The largest waterfall in China, an hour and a half away, which is why most people come.' },
    { n: 'The Getu river',
      d: 'A karst area with enormous cave arches, used for big-wall climbing and barely visited.' }
  ],
  when: 'April to June and September to November. Dixi opera is performed at New Year and harvest.',
  stay: 'Two nights.',
  move: 'High-speed rail to Anshun West. Buses and taxis to the villages and the falls.',
  eat: 'Guizhou food, sour soup, and the Anshun rice noodles and wo wo rice dishes.'
},

'GZH-zhenyuan': {
  intro: [
    'Zhenyuan in eastern Guizhou is an old town on the Wuyang river, which runs through it in an S-bend so that the town is built on both banks under steep hills, and it was a staging post on the water route between Hunan and Guizhou for over two thousand years.',
    'The river frontage is the thing: stone embankments, old houses with their feet in the water, several arched bridges and a riverside lane, all lit at night. Behind the frontage, the lanes climb steeply and the Shiping lane system, with stepped alleys and high stone walls, is the old fabric.',
    'Qinglong Dong, the black dragon cave complex, is the main site: a group of temples, pavilions and halls built onto and into a cliff face above the river across several levels, mixing Buddhist, Taoist and Confucian buildings with caves, walkways and a bridge, which is an extraordinary piece of construction and is reached by stairs from the riverside. The town has guild halls from the traders of different provinces, and the Wuyang gorge upstream can be taken by boat. It is a high-speed rail stop and makes a good break between Guiyang and Hunan.'
  ],
  see: [
    { n: 'Qinglong Dong',
      d: 'Temples and pavilions built onto a cliff across several levels, mixing three faiths with caves and walkways.' },
    { n: 'The river frontage',
      d: 'Stone embankments and old houses in the water on both banks of an S-bend, lit at night.' },
    { n: 'The Shiping lanes',
      d: 'Stepped alleys with high stone walls climbing the hill behind the frontage.' },
    { n: 'The guild halls',
      d: 'Built by traders from different provinces on the water route between Hunan and Guizhou.' },
    { n: 'The Wuyang gorge',
      d: 'Upstream by boat, with karst cliffs and quiet water.' },
    { n: 'The arched bridges',
      d: 'Several across the river, with the Zuyin bridge the oldest and best.' }
  ],
  when: 'March to June and September to November.',
  stay: 'A night.',
  move: 'High-speed rail to Zhenyuan. The town is on foot and steep.',
  eat: 'Guizhou food, sour soup, river fish and the local rice noodles.'
},

'GZH-jiabang': {
  intro: [
    'Jiabang in southeastern Guizhou is a set of rice terraces on steep hillsides in Congjiang county, worked by Miao and Dong farmers, and they are the quietest good terraces in China: no ticket office of any substance, no shuttle buses, no viewing platform queues, just a road along a ridge and farmers working the plots.',
    'The terraces are narrow and crowded onto very steep ground, which is different from the broad terraces at Longji, and they are set among forested hills with villages tucked into the folds. The visit is a walk or drive along the ridge road with viewpoints at intervals, and down into the villages on footpaths.',
    'The seasons work as everywhere: flooded and reflective from March to April, green through summer, gold in late September and early October, and bare with mist in winter. Dawn with mist in the valleys is the photograph everyone comes for, and because so few people come you will likely have the viewpoint to yourself. There are a handful of basic guesthouses on the ridge, which is what makes dawn possible. Congjiang is on the high-speed line and Zhaoxing is an hour away.'
  ],
  see: [
    { n: 'Dawn from the ridge',
      d: 'Mist in the valleys with the terraces above it, and usually nobody else there.' },
    { n: 'The flooded terraces',
      d: 'March to April, when they hold water and reflect the sky.' },
    { n: 'The autumn gold',
      d: 'Late September into early October before the harvest.' },
    { n: 'The villages',
      d: 'Miao and Dong settlements in the folds of the hills, reached on footpaths from the ridge.' },
    { n: 'The ridge road',
      d: 'With viewpoints at intervals and a few basic guesthouses, which is the whole infrastructure.' },
    { n: 'The quiet',
      d: 'Almost no development and almost no visitors, which is why to come here rather than Longji.' }
  ],
  when: 'March to April for flooding, late September for gold. Winter has mist and bare terraces.',
  stay: 'A night on the ridge.',
  move: 'High-speed rail to Congjiang, then a car or local transport up. A hire car is much easier.',
  eat: 'Guesthouse food: Guizhou sour soup, cured pork and glutinous rice.'
},

'JXI-lushan': {
  intro: [
    'Lushan in northern Jiangxi rises above the Yangtze and Poyang Lake to about fourteen hundred metres, and it has two quite separate histories: a thousand years as a retreat for poets, monks and scholars, and then a century as a hill station and political summer capital.',
    'The literary layer is deep. Li Bai, Su Shi and Bai Juyi all wrote about it, Tao Yuanming lived at its foot, the Donglin Temple at the base was a founding centre of Pure Land Buddhism, and the White Deer Cave Academy was one of the great Song academies. Mist is the mountain’s signature and almost every classical poem about it mentions cloud.',
    'The second layer is Guling town, a hill station built from the 1890s by Western missionaries and merchants with around six hundred stone villas, which then became the summer capital of Chiang Kai-shek’s government and later the site of the 1959 Lushan Conference, at which Mao purged Peng Dehuai over criticism of the Great Leap Forward. The Meilu villa, the conference hall and the museum cover that. The walking, on paths between viewpoints over the Yangtze plain and through gorges, is the other reason to come.'
  ],
  see: [
    { n: 'Guling town',
      d: 'A hill station of around six hundred stone villas, later the Nationalist summer capital.' },
    { n: 'The 1959 conference hall',
      d: 'Where Mao purged Peng Dehuai over criticism of the Great Leap Forward, now a museum.' },
    { n: 'The cloud',
      d: 'The mountain’s signature, which is what almost every classical poem about it describes.' },
    { n: 'The Meilu villa',
      d: 'Chiang Kai-shek and Song Meiling’s house, preserved with its furnishings.' },
    { n: 'Donglin Temple',
      d: 'At the foot, a founding centre of Pure Land Buddhism and still a working monastery.' },
    { n: 'The ridge walks',
      d: 'Paths between viewpoints over the Yangtze plain and Poyang Lake, and down into the gorges.' }
  ],
  when: 'May to October. The mountain is a summer escape, which is why the hill station exists.',
  stay: 'Two or three nights in Guling.',
  move: 'High-speed rail to Jiujiang or Lushan, then a bus up the mountain road or a cable car.',
  eat: 'Jiangxi food in Guling, with the local mountain vegetables and Poyang Lake fish.'
},

'JXI-longhushan': {
  intro: [
    'Longhushan in eastern Jiangxi is the birthplace of Zhengyi Taoism, the Celestial Masters tradition, where Zhang Daoling is said to have refined the elixir in the second century, and it was the seat of the Zhang lineage of Celestial Masters for over sixty generations, which makes it one of the most important Taoist sites in China.',
    'The landscape is danxia, red sandstone towers and cliffs with the Luxi river winding between them, and it is listed by UNESCO as part of the China Danxia serial site. A bamboo raft down the river between the formations is the best way to see it, about an hour, and is much calmer than the equivalent trips in Guangxi.',
    'The particular thing here is the cliff burials: hundreds of coffins placed in caves and ledges in the cliff faces up to a hundred metres above the river, dating from around twenty-five hundred years ago, belonging to the Guyue people. How they were placed is still debated, and the site stages a demonstration of one theory with a rope hoist, which is touristy but illustrates the problem. The Shangqing Palace and the Celestial Master’s Mansion in the village below are the Taoist sites.'
  ],
  see: [
    { n: 'The cliff burials',
      d: 'Hundreds of coffins in cliff ledges up to a hundred metres above the river, around twenty-five centuries old.' },
    { n: 'The bamboo raft',
      d: 'An hour down the Luxi between red sandstone towers, calm and unhurried.' },
    { n: 'The Celestial Master’s Mansion',
      d: 'In the village, the seat of the Zhang lineage for over sixty generations.' },
    { n: 'Shangqing Palace',
      d: 'The main Taoist temple complex, partly rebuilt, with excavated foundations of the earlier buildings.' },
    { n: 'The danxia formations',
      d: 'Red sandstone towers and cliffs, UNESCO-listed as part of the China Danxia site.' },
    { n: 'The hoist demonstration',
      d: 'Staged daily to illustrate one theory of how the coffins were placed, which is still debated.' }
  ],
  when: 'April to June and September to November.',
  stay: 'Two days.',
  move: 'High-speed rail to Yingtan, then a bus to the scenic area. Shuttles and rafts inside.',
  eat: 'Jiangxi food at the gate villages, with river fish and the local hot dishes.'
},

'JXI-nanchang': {
  intro: [
    'Nanchang is the capital of Jiangxi and is best known in China as the site of the 1 August 1927 uprising, which is treated as the founding of the People’s Liberation Army, and the Bayi Uprising Museum in the former hotel that served as headquarters is the central site of that story.',
    'The older layer is the Tengwang Pavilion, a tower on the Gan river first built in 653 and rebuilt twenty-nine times, most recently in 1989 in reinforced concrete at nine storeys. It is famous because of Wang Bo’s preface, written at a banquet there in 675, which is one of the most admired pieces of prose in the language and was supposedly composed on the spot by a twenty-six-year-old who then drowned shortly after.',
    'Nanchang also has the Bada Shanren memorial hall, dedicated to the seventeenth-century painter Zhu Da, a Ming prince who became a monk after the dynasty fell and produced some of the most radical ink painting in Chinese art, which is a serious and quiet museum in a garden setting. The Jiangxi Provincial Museum and the Haihunhou tomb museum, holding an extraordinarily rich Han royal burial excavated from 2011, are the other substantial sites.'
  ],
  see: [
    { n: 'The Haihunhou tomb museum',
      d: 'An exceptionally rich Han royal burial excavated from 2011, with gold, bronze and bamboo manuscripts.' },
    { n: 'The Bada Shanren hall',
      d: 'On the painter Zhu Da, a Ming prince turned monk whose ink painting was genuinely radical.' },
    { n: 'Tengwang Pavilion',
      d: 'First built 653 and rebuilt twenty-nine times, famous for Wang Bo’s preface of 675.' },
    { n: 'The Bayi Uprising Museum',
      d: 'In the former headquarters hotel, on the 1927 uprising treated as the founding of the army.' },
    { n: 'The Jiangxi Provincial Museum',
      d: 'With the province’s archaeology, including Shang bronzes from Xin’gan.' },
    { n: 'The Gan riverfront',
      d: 'With a long promenade and an evening light show on the towers across the water.' }
  ],
  when: 'March to May and September to November. Nanchang summers are extremely hot.',
  stay: 'A night or two.',
  move: 'High-speed rail hub and an airport, with a metro.',
  eat: 'Jiangxi food, which is hot and salty: braised dishes, bamboo, and the Nanchang mixed rice noodles.'
},

'ANH-tunxi': {
  intro: [
    'Tunxi is the district of Huangshan city that functions as the gateway to the whole southern Anhui region: the airport, the high-speed station and the bus connections to Huangshan mountain and to Hongcun, Xidi and the other villages are all here, which means most visitors pass through it.',
    'The reason to stop rather than transit is the Old Street, Laojie, a kilometre-long paved lane of Song origin with over three hundred Ming and Qing shopfronts, which was the commercial centre of the Huizhou merchant economy and the point where goods moved onto the river for the Yangtze. The architecture is the real thing even though most of the shops now sell souvenirs.',
    'What is worth buying here is genuine: Huizhou inkstones, She ink, Xuan paper and brushes, the four treasures of the Chinese scholar’s desk, which are all made in this region and sold by specialist shops on and off the Old Street, and the local tea, Huangshan Maofeng and Keemun black. The Chengkan, Qiyunshan and Tangmo villages are all within an hour, and the Anhui Provincial Museum branch in the city has good Huizhou material.'
  ],
  see: [
    { n: 'The Old Street',
      d: 'A kilometre of paved lane with over three hundred Ming and Qing shopfronts, the Huizhou commercial centre.' },
    { n: 'The four treasures',
      d: 'Inkstones, She ink, Xuan paper and brushes, all made in this region and sold by specialist shops.' },
    { n: 'The tea shops',
      d: 'Huangshan Maofeng and Keemun black, both from this area, sold loose and tasted before buying.' },
    { n: 'The side lanes',
      d: 'Off the main street, with the older fabric and far fewer souvenir shops.' },
    { n: 'The river frontage',
      d: 'Where goods moved onto the water for the Yangtze, which is why the street is where it is.' },
    { n: 'The village connections',
      d: 'Chengkan, Qiyunshan, Hongcun and Xidi all within an hour, which is what most people are here for.' }
  ],
  when: 'April to May and October to November.',
  stay: 'A night, usually at the start or end of a Huangshan trip.',
  move: 'Airport, high-speed rail and the bus hub for all of southern Anhui.',
  eat: 'Anhui food: stinky mandarin fish, hairy tofu, bamboo and the hill vegetables.'
},

'ANH-tachuan': {
  intro: [
    'Tachuan is a small village a few kilometres from Hongcun in southern Anhui, and it is an autumn destination: a stand of old maples, ginkgo and other broadleaf trees above and around the village that turn red and gold in mid to late November, with the Huizhou houses below them.',
    'It is a painters’ and photographers’ village rather than a sightseeing one. Art students from across China come here in the colour weeks and set up easels along the stream and on the terraces, and the village has guesthouses that cater to them. Outside the autumn window there is very little reason to come, which is worth knowing.',
    'The village itself is small, with a stream, a water wheel, a few ancestral halls and the usual whitewashed walls and grey tile. The walk up through the maples to the upper terraces gives the standard view down over the roofs with the colour above them. It is on the same ticket circuit as Hongcun and is twenty minutes away, so it is easily added, and in the right fortnight it is better than its more famous neighbour.'
  ],
  see: [
    { n: 'The autumn maples',
      d: 'Mid to late November, red and gold above the village, which is the only reason to come.' },
    { n: 'The view down over the roofs',
      d: 'From the upper terraces, with the colour above and the Huizhou houses below.' },
    { n: 'The painters',
      d: 'Art students from across China with easels along the stream in the colour weeks.' },
    { n: 'The stream and water wheel',
      d: 'Through the middle of the village, which is the standard foreground in every photograph.' },
    { n: 'Hongcun',
      d: 'Twenty minutes away on the same ticket circuit, with the water system and the ox plan.' },
    { n: 'The narrow window',
      d: 'Outside the November fortnight there is very little here, which is worth planning around.' }
  ],
  when: 'Mid to late November for the colour. Little reason to come otherwise.',
  stay: 'Half a day, or a night with Hongcun.',
  move: 'Twenty minutes from Hongcun by local transport or taxi, an hour from Huangshan city.',
  eat: 'Village guesthouse food: Anhui dishes, bamboo and cured pork.'
},

'ANH-qiyun': {
  intro: [
    'Qiyunshan in southern Anhui is a Taoist mountain of red danxia sandstone about thirty kilometres from Huangshan city, rising to around five hundred and eighty metres, and it is the counterpart to Huangshan in local tradition: the Taoist mountain to Huangshan’s Buddhist and scenic one.',
    'It is small enough to do in half a day and quiet enough that you may be nearly alone on it, which is a considerable contrast with Huangshan an hour away. A cable car goes most of the way up and a stone path runs along the plateau past temples, through a rock arch, past cliff inscriptions and to viewpoints over the Hengjiang river and the terraced fields below.',
    'The Taoist complex at Zhenxian Dong is built under a rock overhang with halls and shrines, and there are over three hundred carved inscriptions on the cliffs from the Song onward, including work by Zhu Xi and Tang Xianzu. The red rock, the pine and the river below make for good views, and in spring the rapeseed in the fields below is in flower. It is the obvious half day if you are in the Huangshan area and want to avoid crowds entirely.'
  ],
  see: [
    { n: 'Zhenxian Dong',
      d: 'A Taoist complex built under a rock overhang, with halls and shrines in the shelter of the cliff.' },
    { n: 'The cliff inscriptions',
      d: 'Over three hundred carved texts from the Song onward, including work by Zhu Xi.' },
    { n: 'The plateau path',
      d: 'Along the top past temples, a rock arch and viewpoints, easy walking after the cable car.' },
    { n: 'The view over the river',
      d: 'Down to the Hengjiang and the terraced fields, with rapeseed in flower in spring.' },
    { n: 'The red danxia rock',
      d: 'Which makes the mountain look completely different from the granite of Huangshan.' },
    { n: 'The quiet',
      d: 'An hour from Huangshan and visited by a tiny fraction of the people.' }
  ],
  when: 'March to May and September to November. Rapeseed flowers in late March and April.',
  stay: 'Half a day.',
  move: 'Thirty kilometres from Huangshan city by bus or taxi, then a cable car.',
  eat: 'Anhui food at the gate village and in Tunxi.'
},

'ANH-hefei': {
  intro: [
    'Hefei is the capital of Anhui, a city of about nine million that has grown very fast as a technology and research centre, and it is not a tourist destination: most visitors to Anhui go straight to Huangshan and the southern villages and never stop here.',
    'What it does have is three things of specific interest. The Anhui Provincial Museum is good, particularly on the province’s bronzes and on Huizhou material. The Lord Bao memorial park commemorates Bao Zheng, an eleventh-century magistrate who became the archetype of the incorruptible official in Chinese folklore and features in centuries of opera and fiction, and his tomb and a temple are in a lakeside park.',
    'The third is Sanhe, an old water town about forty kilometres south, with canals, stone bridges, Qing shopfronts and a working market, which is much less visited than the Jiangnan water towns and is a reasonable half day. Hefei also has the Three Kingdoms sites, since this was a contested frontier between Wei and Wu, and the Science Island research campus of the University of Science and Technology of China, which is why the city is what it is now.'
  ],
  see: [
    { n: 'The Anhui Provincial Museum',
      d: 'Strong on the province’s bronzes and on Huizhou material, and the best reason to stop.' },
    { n: 'The Lord Bao memorial',
      d: 'To Bao Zheng, the eleventh-century magistrate who became the archetype of the incorruptible official.' },
    { n: 'Sanhe',
      d: 'An old water town forty kilometres south with canals, bridges and a working market.' },
    { n: 'The Three Kingdoms sites',
      d: 'This was a contested frontier between Wei and Wu, with the Xiaoyaojin battlefield park in the city.' },
    { n: 'Baohe park',
      d: 'A large lakeside park through the middle of the city, with the Bao tomb in it.' },
    { n: 'Science Island',
      d: 'The research campus that has made Hefei a technology centre, which is why the city has grown as it has.' }
  ],
  when: 'March to May and September to November. Summers are hot and humid.',
  stay: 'A night, usually in transit.',
  move: 'Major high-speed rail hub with a metro and an airport.',
  eat: 'Anhui food, Hefei duck oil shaobing for breakfast, and the Lake Chao fish.'
},

'HEN-zhengzhou': {
  intro: [
    'Zhengzhou is the capital of Henan, a very large railway and industrial city, and the reason to stop is the Henan Museum, which holds the archaeology of the region that was the political centre of China from the Shang onward and is one of the two or three best provincial museums in the country.',
    'The collection’s strengths are the Shang and Zhou bronzes, which come from Anyang and from Zhengzhou itself, where a Shang city site underlies the modern one, and the neolithic and Xia-period material from Erlitou and elsewhere. The lotus and crane square pot from the Spring and Autumn period, the Jia Hu bone flutes from around seven thousand BC, which are among the oldest playable musical instruments in the world, and the Wu Zetian gold tablet are the signature objects.',
    'The museum also has a small ensemble that plays reconstructions of ancient instruments, which is worth timing a visit for. Beyond it, Zhengzhou has the Shang city wall, substantial rammed-earth sections running through the modern city, and the Erqi memorial tower. Shaolin and Songshan are ninety minutes away, Luoyang and the Longmen caves ninety minutes in the other direction, and Kaifeng thirty minutes, which makes the city a good base for all of them.'
  ],
  see: [
    { n: 'The Henan Museum',
      d: 'One of the best provincial collections in China, strongest on Shang and Zhou bronzes.' },
    { n: 'The Jia Hu bone flutes',
      d: 'From around seven thousand BC, among the oldest playable musical instruments in the world.' },
    { n: 'The lotus and crane pot',
      d: 'A Spring and Autumn bronze vessel with openwork lotus and a crane on the lid. The museum’s emblem.' },
    { n: 'The ancient music ensemble',
      d: 'Playing reconstructions of the instruments in the collection, at set times daily.' },
    { n: 'The Shang city wall',
      d: 'Substantial rammed-earth sections running through the modern city from the second millennium BC.' },
    { n: 'The base position',
      d: 'Shaolin, Luoyang, Longmen and Kaifeng are all within ninety minutes.' }
  ],
  when: 'April to May and September to October. Summer on the Henan plain is very hot.',
  stay: 'A night or two as a base.',
  move: 'One of the largest rail hubs in China, with a metro and an airport.',
  eat: 'Henan food: braised noodles, lamb soup, and the Zhengzhou hui mian.'
},

'SCH-zigong': {
  intro: [
    'Zigong in southern Sichuan has two unusual industries behind it: salt and dinosaurs. It was one of the great salt-producing centres of imperial China, drilling brine wells to extraordinary depths with bamboo cable percussion rigs from the eleventh century onward, and the Dafen quarry outside the city is one of the richest Jurassic dinosaur fossil beds in the world.',
    'The Shenhai well, drilled in 1835 to one thousand and one metres, was the first borehole in the world to pass a thousand metres and it still produces, with the original timber derrick, buffalo-powered winch and evaporation pans in operation as a working museum. The Zigong Salt History Museum, in a Qing guild hall, covers the whole technology, which anticipated modern drilling by centuries.',
    'The Zigong Dinosaur Museum is built directly over the quarry, so the display is an excavation in progress with articulated skeletons still partly in the rock, and the Middle Jurassic material here is globally significant. Zigong is also famous for its lantern festival, a very large annual display of silk and bamboo lanterns that tours internationally, and for its own branch of Sichuan cooking, which is hotter and heavier on rabbit than Chengdu’s.'
  ],
  see: [
    { n: 'The Shenhai well',
      d: 'Drilled in 1835 to a thousand metres, the first borehole in the world to do so, and still producing.' },
    { n: 'The Dinosaur Museum',
      d: 'Built over the quarry, with articulated Middle Jurassic skeletons still partly in the rock.' },
    { n: 'The Salt History Museum',
      d: 'In a Qing guild hall, on a drilling technology that anticipated modern methods by centuries.' },
    { n: 'The buffalo winch',
      d: 'At the Shenhai well, with the original derrick and evaporation pans in working order.' },
    { n: 'The lantern festival',
      d: 'A very large annual display of silk and bamboo lanterns, which tours internationally.' },
    { n: 'Zigong food',
      d: 'A hotter branch of Sichuan cooking with a great deal of rabbit, which is a local speciality.' }
  ],
  when: 'March to May and September to November. The lantern festival is around Chinese New Year.',
  stay: 'A night.',
  move: 'High-speed rail from Chengdu, about ninety minutes. Taxis between the scattered sites.',
  eat: 'Zigong Sichuan food: cold-dressed rabbit, hui guo rou and the salt-boiled dishes.'
},

'SCH-moxi': {
  intro: [
    'Moxi is a small town at about sixteen hundred metres at the mouth of the Hailuogou glacier valley in western Sichuan, and it is the base for that valley and the first Tibetan-influenced town on the road from Chengdu toward Kangding and the plateau.',
    'The town has one specific piece of history: the Catholic church, built by French missionaries in 1918, where Mao stayed in May 1935 during the Long March and held a meeting of the Politburo, and his room is preserved. A French mission church in a Tibetan borderland town used as a Communist command post is a fair summary of the region’s layered history.',
    'Beyond that, Moxi is a street of guesthouses, restaurants and outdoor shops serving the glacier park, with the old wooden houses of the original settlement behind it. The road beyond climbs to the Zheduo pass and on to Kangding, and the Gongga massif is to the west, with the Zimei pass offering one of the best viewpoints of its east face. Moxi is a stop rather than a destination, but a night here before going up the valley is the sensible way to do Hailuogou.'
  ],
  see: [
    { n: 'The French mission church',
      d: 'Built 1918, where Mao stayed and held a Politburo meeting in May 1935, with his room preserved.' },
    { n: 'The old town',
      d: 'Wooden houses of the original settlement behind the main guesthouse street.' },
    { n: 'The Hailuogou valley',
      d: 'Starting at the town, with the glacier descending to about two thousand eight hundred and fifty metres.' },
    { n: 'The Zimei pass',
      d: 'West of here, with one of the best viewpoints of the east face of Gongga.' },
    { n: 'The Tibetan threshold',
      d: 'The first town on the road where the culture shifts from Han Sichuan toward the plateau.' },
    { n: 'The hot springs',
      d: 'Up the valley at the camps, fifty degrees at source, piped into forest pools.' }
  ],
  when: 'April to June and September to November. Check current access after the 2022 earthquake.',
  stay: 'A night before going up the valley.',
  move: 'Seven to eight hours from Chengdu by bus or car, on the road toward Kangding.',
  eat: 'Sichuan food and yak dishes in the guesthouse street.'
},

'GDG-nanling': {
  intro: [
    'Nanling National Forest Park is in the mountains of northern Guangdong on the border with Hunan, and it protects the largest remaining area of broadleaf forest in the province, rising to Shikengkong at one thousand nine hundred and two metres, which is the highest point in Guangdong.',
    'It is a genuine forest rather than a landscaped park: subtropical evergreen broadleaf at lower levels giving way to mixed and then conifer forest higher up, with around two thousand plant species, and it is one of the better birding sites in southern China, with pheasants, laughingthrushes and the Cabot’s tragopan among the targets.',
    'The park has several separate walking areas: the Waterfall Valley with a chain of falls on a boardwalk route, the Primeval Forest route, the Rhododendron Ridge, which flowers in April, and the Shikengkong summit road. Autumn colour in late November is good and the park is one of very few places in Guangdong that gets frost and occasional snow, which draws domestic visitors in winter. It is about four hours from Guangzhou and sees almost no foreign visitors.'
  ],
  see: [
    { n: 'The Waterfall Valley',
      d: 'A chain of falls on a boardwalk route, which is the main walking area.' },
    { n: 'Shikengkong',
      d: 'One thousand nine hundred and two metres, the highest point in Guangdong, reached by road and path.' },
    { n: 'The birding',
      d: 'Pheasants, laughingthrushes and Cabot’s tragopan, which make this one of the better sites in the south.' },
    { n: 'Rhododendron Ridge',
      d: 'Flowering in April across the upper slopes.' },
    { n: 'The primeval forest route',
      d: 'Through the oldest stand of broadleaf forest left in the province.' },
    { n: 'The frost and snow',
      d: 'One of very few places in Guangdong that gets either, which draws domestic winter visitors.' }
  ],
  when: 'April for rhododendrons, late November for colour, December to January for frost. Summer is wet.',
  stay: 'Two nights.',
  move: 'Four hours from Guangzhou by car, or rail to Shaoguan then a bus. A car helps inside the park.',
  eat: 'Guesthouse food at the park: Hakka dishes, mountain vegetables and local chicken.'
},

'GDG-meizhou': {
  intro: [
    'Meizhou in northeastern Guangdong is the heartland of the Hakka, and the region around it holds the greatest concentration of Hakka architecture anywhere: not the circular tulou of Fujian but weilongwu, dragon-encircling houses, built as a semicircular arc of rooms wrapped round a central hall block on a slope, with a pond in front.',
    'The form is a clan house for an extended family, often several hundred people, laid out according to geomancy with the hall on the axis, the ancestral shrine at the centre and the arc of rooms stepping round behind it. The Taoyuan Weilongwu and the Lianfang Lou are among the open examples, and the countryside around Meixian and Dabu is full of them, many still occupied.',
    'Meizhou is also a major qiaoxiang, an emigrant home region: Hakka from here went to Southeast Asia, Taiwan and the Americas in large numbers, and the money came back as schools, ancestral halls and mansions, several of which are open. The Hakka Museum in the city covers the migrations and the culture. Hakka food is the other reason: salt-baked chicken, stuffed tofu, preserved vegetable with pork and the yellow wine.'
  ],
  see: [
    { n: 'The weilongwu',
      d: 'Semicircular arcs of rooms wrapped round a central hall block with a pond in front, for a whole clan.' },
    { n: 'Taoyuan Weilongwu',
      d: 'One of the best open examples, showing the geomantic layout and the ancestral shrine at the centre.' },
    { n: 'The Hakka Museum',
      d: 'In Meizhou, on the migrations from the north and the emigration out to Southeast Asia and beyond.' },
    { n: 'The emigrant mansions',
      d: 'Built with money sent home from Southeast Asia and the Americas, several of them open.' },
    { n: 'Dabu county',
      d: 'Full of weilongwu and old villages, and better than the city for architecture.' },
    { n: 'Hakka food',
      d: 'Salt-baked chicken, stuffed tofu, preserved vegetable with pork and the local yellow wine.' }
  ],
  when: 'October to December and March to May. Summer is hot and humid.',
  stay: 'Two nights.',
  move: 'High-speed rail to Meizhou West. A car is useful for the villages, which are spread out.',
  eat: 'Hakka food throughout, which is the best reason to be here after the architecture.'
},

'FUJ-taining': {
  intro: [
    'Taining in northwestern Fujian is a UNESCO global geopark of danxia landform, red sandstone eroded into narrow slot canyons, arches and cliffs, and what makes it different from other danxia sites is that the canyons are flooded: the Jinhu reservoir has backed water up into them, so you go through on a boat with walls a few metres apart on either side.',
    'The Zhaixia Grand Canyon is the main site, a boat trip of about ninety minutes through a sequence of slots, some of which the boat only just fits through, with side gorges reached on foot and the Yi Xian Tian, a one-line-of-sky cleft which is over two hundred metres long and at its narrowest about eighty centimetres wide.',
    'The Shangqing Creek area is a bamboo raft trip down a river through red cliffs. Mingyi Rock has a temple under an overhang. The Taining old town has a well-preserved Ming street, the Shangshudi, which is a compound of five parallel courtyard houses built for a Ming official in 1631 and is one of the best Ming residential complexes in southern China. The park is reached from Sanming or Wuyishan and is almost unknown outside China.'
  ],
  see: [
    { n: 'Zhaixia Grand Canyon',
      d: 'Ninety minutes by boat through flooded red sandstone slots, some barely wider than the boat.' },
    { n: 'Yi Xian Tian',
      d: 'A cleft over two hundred metres long and eighty centimetres wide at its narrowest, walked on foot.' },
    { n: 'Shangshudi',
      d: 'Five parallel courtyard houses built for a Ming official in 1631, among the best in southern China.' },
    { n: 'Shangqing Creek',
      d: 'A bamboo raft trip down a river between red cliffs, calmer and prettier than the canyon boat.' },
    { n: 'Mingyi Rock',
      d: 'A temple built under a rock overhang, reached by a stair path.' },
    { n: 'The flooded canyons',
      d: 'Which is what makes this different from every other danxia site in China.' }
  ],
  when: 'April to June and September to November. Summer is hot and wet.',
  stay: 'Two days.',
  move: 'High-speed rail to Taining. Shuttles and boats inside the geopark.',
  eat: 'Fujian mountain food: bamboo, mushrooms, cured pork and the local river fish.'
},

'GSU-zhagana': {
  intro: [
    'Zhagana is a Tibetan village in a natural stone amphitheatre in southern Gansu, at about three thousand metres, with limestone walls rising on three sides to over four thousand and timber houses on a terrace below them, and it is one of the most spectacular village settings in China.',
    'The name means stone box in Tibetan and that is literally what it is: a rock bowl with a single narrow entrance, with four hamlets inside it, barley fields on the floor, conifer forest on the lower slopes and pinnacles above. Joseph Rock, the botanist, came here in the 1920s and wrote that it was a place he would want to live.',
    'The walking is the point. Routes go up to the pass at the head of the bowl, along the ridges, and over into the next valley toward Diebu, with a two or three day trek possible, and the villages have guesthouses at a basic level. The population is Amdo Tibetan with a Bon and Gelug religious mix and a monastery in the bowl. It is six or seven hours from Lanzhou through Xiahe or Diebu, the road is slow, and that remoteness is what has kept it as it is, though it is becoming known domestically.'
  ],
  see: [
    { n: 'The stone amphitheatre',
      d: 'Limestone walls rising to over four thousand metres on three sides of a bowl with a single entrance.' },
    { n: 'The four hamlets',
      d: 'Timber Tibetan houses on terraces inside the bowl, with barley fields on the floor.' },
    { n: 'The pass walk',
      d: 'Up to the head of the bowl, which gives the whole village and the pinnacles from above.' },
    { n: 'The trek to Diebu',
      d: 'Two or three days over into the next valley, with basic village accommodation.' },
    { n: 'The monastery',
      d: 'In the bowl, Amdo Tibetan with a Bon and Gelug mix, and in regular use.' },
    { n: 'The Joseph Rock connection',
      d: 'The botanist came here in the 1920s and wrote that he would want to live in it.' }
  ],
  when: 'June to October. Snow and poor roads from November to April.',
  stay: 'Two or three nights.',
  move: 'Six or seven hours from Lanzhou via Xiahe or Diebu. A chartered car is much easier than buses.',
  eat: 'Guesthouse Tibetan food: yak, tsampa, momos and butter tea.'
},

'GXI-bama': {
  intro: [
    'Bama in northwestern Guangxi is a karst county on the Panyang river that is known as a longevity village: it has an unusually high number of residents reported as over a hundred, which has made it a destination for Chinese health tourism on a scale that has transformed the place.',
    'The claims deserve scepticism. Rural Chinese birth records from the early twentieth century are unreliable, demographers have questioned the figures, and the mechanisms offered locally, the river water, the negative ions in a particular cave, the magnetic field, the local hemp oil, are not supported by evidence. What is probably true is a traditional diet low in meat and high in maize and vegetables, lifelong physical work and a cohesive social structure.',
    'What a visitor finds is thousands of mostly elderly Chinese health migrants, many with chronic illnesses, living in rented rooms in the villages, queueing to drink from a spring, sitting in the Baimo cave for its air, and bathing in the river. It is a genuinely unusual social phenomenon and is the main thing to observe here. The karst scenery along the Panyang river is good, the Baimo and Shuijing caves are substantial, and the Bainiao Lake with its drowned karst towers is worth a boat trip.'
  ],
  see: [
    { n: 'The health migrants',
      d: 'Thousands of mostly elderly visitors living in village rooms, which is the real phenomenon here.' },
    { n: 'Baimo cave',
      d: 'A large cave where people sit for the air, which is both a tourist site and a treatment destination.' },
    { n: 'The Panyang river karst',
      d: 'Limestone towers along the river through the villages, which is genuinely good scenery.' },
    { n: 'Bainiao Lake',
      d: 'A reservoir with drowned karst towers, visited by boat, and the best landscape in the area.' },
    { n: 'The longevity claims',
      d: 'Worth approaching sceptically: the records are unreliable and the offered mechanisms are unsupported.' },
    { n: 'The traditional diet',
      d: 'Low in meat and high in maize and vegetables, which is the plausible part of the explanation.' }
  ],
  when: 'October to December and March to May. Summer is hot and wet.',
  stay: 'Two nights.',
  move: 'Buses from Nanning, five to six hours, or from Baise. Local transport between the villages.',
  eat: 'Guangxi mountain food, maize porridge, hemp oil dishes and river fish.'
},

'CQG-fengdu': {
  intro: [
    'Fengdu, on the Yangtze downstream from Chongqing, is known as the ghost city: a temple complex on Ming Mountain dedicated to the Chinese underworld, built up over about two thousand years as a place where the dead were judged, with halls, bridges and gates representing the stages of that judgement.',
    'The sequence is the interest. Visitors pass over the Bridge of Helplessness, through the Ghost Torturing Pass, past the Son of Heaven Palace and the Last Glance at Home Tower, with sculptures of demons, torments and the Ten Kings of Hell along the way, and there are three traditional tests at particular steps and stones which the staff still administer with a certain humour.',
    'The old town of Fengdu at the foot was submerged by the Three Gorges reservoir and the population was moved to a new town across the river, so the temple complex now stands above water that covers where its town used to be, which adds something to a site about the dead. Most visitors arrive on Yangtze cruise ships as a half-day stop. There is also a very large modern seated statue of the Ghost King carved into a hill nearby.'
  ],
  see: [
    { n: 'The judgement sequence',
      d: 'Bridges, gates and halls representing the stages of underworld judgement, walked in order.' },
    { n: 'The Ghost Torturing Pass',
      d: 'With sculptures of demons and torments, which is the most theatrical part of the complex.' },
    { n: 'The three tests',
      d: 'At particular steps and stones, still administered by the staff with some humour.' },
    { n: 'The Ten Kings of Hell',
      d: 'Depicted in the upper halls, which is the core of the Chinese underworld tradition.' },
    { n: 'The submerged old town',
      d: 'Under the reservoir below the temple, with the population moved across the river.' },
    { n: 'The Ghost King statue',
      d: 'A very large modern carving in a hill nearby, which is as odd as it sounds.' }
  ],
  when: 'April to June and September to November. Summer on the Yangtze is extremely hot and humid.',
  stay: 'Half a day.',
  move: 'A standard stop on Yangtze cruises, or three hours from Chongqing by road or rail.',
  eat: 'Chongqing food in the new town, and aboard if you are on a cruise.'
},

'YUN-jianshui': {
  intro: [
    'Jianshui in southern Yunnan was a Ming and Qing administrative and scholarly town on the route to Vietnam, and it has the second largest Confucian temple in China after Qufu, covering about seven and a half hectares, built from 1285 and expanded repeatedly, which is a remarkable thing to find in a small southern town.',
    'The reason for it is that Jianshui was the examination centre for the region and produced a disproportionate number of successful candidates, which brought status and money. The Zhu family garden, built in the 1880s by a wealthy merchant family, is the other major site: a compound of over two hundred rooms and forty-two courtyards with gardens, ponds and a theatre stage, which is the best Qing private complex in Yunnan.',
    'The town also has the Chaoyang Gate, a large Ming gate tower, the Twin Dragon Bridge with seventeen arches outside town, and the old wells that gave the town its name and are still used. The Jianshui to Mengzi stretch of the old French-built Yunnan railway runs a tourist train on metre gauge to the Tuanshan village and the bridge, which is a pleasant hour. The purple pottery of Jianshui is a recognised craft with workshops in the town.'
  ],
  see: [
    { n: 'The Confucian temple',
      d: 'Seven and a half hectares from 1285, the second largest in China after Qufu.' },
    { n: 'The Zhu family garden',
      d: 'Over two hundred rooms and forty-two courtyards from the 1880s, the best Qing complex in Yunnan.' },
    { n: 'The Twin Dragon Bridge',
      d: 'Seventeen stone arches outside town where two rivers meet, with pavilions on the span.' },
    { n: 'The old wells',
      d: 'Which gave the town its name and are still drawn from daily by residents.' },
    { n: 'The metre-gauge train',
      d: 'On the old French Yunnan railway line to Tuanshan village, about an hour each way.' },
    { n: 'Jianshui purple pottery',
      d: 'A recognised craft with workshops in the town, and the local steam-pot chicken vessels.' }
  ],
  when: 'October to April is dry and mild. The Yuanyang terraces are two hours away and pair with this.',
  stay: 'Two nights.',
  move: 'High-speed rail to Jianshui from Kunming, about three hours. The old town is walkable.',
  eat: 'Jianshui grilled tofu, steam-pot chicken and the Yunnan rice noodles.'
},

'GDG-zhuhai': {
  intro: [
    'Zhuhai sits on the western side of the Pearl River estuary next to Macau, and it is one of the original Special Economic Zones, laid out from 1980 with a long coastal road, parks and relatively low density, which has made it consistently one of the more liveable cities in the delta.',
    'The city itself has the Lovers’ Road along the sea, the Fisher Girl statue that is the city emblem, and the Zhuhai Opera House on an artificial island, a pair of white shell forms by the water that is the most photographed building in the city. The Hong Kong-Zhuhai-Macau Bridge, fifty-five kilometres of bridge and tunnel opened in 2018, lands here and is a significant piece of engineering to see.',
    'The islands are the better half. Zhuhai administers over a hundred of them and several are reachable by ferry: Dong\'ao and Wailingding have beaches and clear water and are the usual weekend destinations, Hebao is quieter, and Qi\'ao has mangroves and a Qing-era village with an opium war fort. The Guishan and Miaowan islands are further out. Beaches in the delta are not the clearest, but the outer islands are considerably better than anything on the Shenzhen or Guangzhou side.'
  ],
  see: [
    { n: 'Wailingding island',
      d: 'By ferry, with the clearest water and best beaches of the accessible Zhuhai islands.' },
    { n: 'The Zhuhai Opera House',
      d: 'A pair of white shell forms on an artificial island, the most photographed building in the city.' },
    { n: 'Lovers’ Road',
      d: 'A long seafront road and promenade, used for cycling and running, with the Fisher Girl statue.' },
    { n: 'The Hong Kong bridge',
      d: 'Fifty-five kilometres of bridge and tunnel from 2018, which lands here and is worth seeing.' },
    { n: 'Qi’ao island',
      d: 'With mangroves and a Qing village with an opium war fort, connected by bridge.' },
    { n: 'The Macau crossing',
      d: 'Gongbei border is in the city, which makes Zhuhai the land route into Macau.' }
  ],
  when: 'October to December and March to May. Summer is hot and typhoon season.',
  stay: 'Two nights.',
  move: 'High-speed rail to Zhuhai, a tram and buses. Ferries to the islands from Xiangzhou and Jiuzhou.',
  eat: 'Cantonese seafood, and the Macau food across the border at Gongbei.'
},

'GXI-weizhou': {
  intro: [
    'Nanning is the capital of Guangxi, a green subtropical city of about eight million on the Yong river, and it is the gateway to the Vietnamese border: the road and rail routes south to the Friendship Pass and Hanoi start here, and the city has a large Vietnamese trade and student population.',
    'The city itself is pleasant rather than compelling. Qingxiu Mountain park is a large hill park with pagodas, a palm garden and good views over the city. The Guangxi Museum of Nationalities covers the twelve ethnic groups of the province, with Zhuang material in particular, and has an outdoor section of reconstructed buildings including Dong drum towers. The Zhongshan Road night market is the eating destination.',
    'The border road south is the real trip. Pingxiang and the Friendship Pass, where the French colonial-era gate and the border crossing are, is three hours away, with the Zhennanguan fort and the Detian falls within reach. The route also passes the Huashan rock paintings on the Zuojiang river, a UNESCO-listed cliff art site, and Mingshi karst valley. Nanning is also the base for Weizhou island and the Beihai coast four hours south.'
  ],
  see: [
    { n: 'The Guangxi Museum of Nationalities',
      d: 'On the twelve ethnic groups of the province, with an outdoor section of reconstructed buildings.' },
    { n: 'Qingxiu Mountain',
      d: 'A large hill park with pagodas, a palm garden and views over the city.' },
    { n: 'The Friendship Pass',
      d: 'Three hours south at Pingxiang, with the colonial-era border gate and the Zhennanguan fort.' },
    { n: 'The Huashan rock paintings',
      d: 'On the Zuojiang river, UNESCO-listed cliff art, on the way south and barely visited.' },
    { n: 'The night market',
      d: 'Zhongshan Road, with Guangxi, Vietnamese and southeast Asian food.' },
    { n: 'The Vietnamese presence',
      d: 'A large trade and student population, which gives the city food and shops you find nowhere else in China.' }
  ],
  when: 'October to December and March to April. Summer is hot, humid and wet.',
  stay: 'A night or two as a base.',
  move: 'Airport, high-speed rail hub and a metro, with the rail line to Hanoi.',
  eat: 'Guangxi food: old friend noodles, rice noodle rolls, and Vietnamese pho and spring rolls.'
},

'GDG-zhanjiang': {
  intro: [
    'Zhanjiang is a port city on the Leizhou peninsula in the far southwest of Guangdong, across the strait from Hainan, and the reason to come is the mangroves: the Zhanjiang Mangrove National Nature Reserve protects around nine thousand hectares along the peninsula coast, which is the largest area of mangrove in China.',
    'The reserve is spread across several separate sections rather than one site, with the Techeng Island and Gaoqiao areas being the main ones for visitors. Boardwalks and boat routes run through the mangrove channels, and the ecological point is the bird life: this is a major stopover on the East Asian-Australasian flyway, with waders in numbers on the mudflats at low tide from autumn through spring.',
    'The peninsula also has volcanic geology, with the Huguangyan maar lake, a crater lake in a volcanic explosion basin that is a global geopark and has unusually complete sediment records used in climate research, and the Leizhou stone dog carvings, a local folk tradition of stone guardian dogs found in villages across the peninsula and collected in a museum. The coastline has beaches at Donghai Island and the food is southern Guangdong seafood, with oysters from here sold across the country.'
  ],
  see: [
    { n: 'The mangroves',
      d: 'Around nine thousand hectares along the peninsula, the largest area of mangrove in China.' },
    { n: 'The migratory waders',
      d: 'On the mudflats at low tide from autumn to spring, on the East Asian-Australasian flyway.' },
    { n: 'Huguangyan',
      d: 'A maar crater lake and global geopark whose sediments are used in climate research.' },
    { n: 'The Leizhou stone dogs',
      d: 'A folk tradition of carved stone guardian dogs in villages across the peninsula, with a museum.' },
    { n: 'Donghai Island',
      d: 'With long beaches, connected by causeway, and little developed.' },
    { n: 'The oysters',
      d: 'Farmed here and sold across China, eaten grilled with garlic at the harbour.' }
  ],
  when: 'October to April. Autumn through spring for the birds. Summer is hot and typhoon season.',
  stay: 'Two nights.',
  move: 'High-speed rail to Zhanjiang West, or fly. A car helps for the reserve sections and the peninsula.',
  eat: 'Southern Guangdong seafood: oysters, white-cut chicken and the Leizhou rice noodles.'
}
};

/* Look-up used by the place page. */
function cnGuide(id){ return CN_GUIDE[id] || null; }
function cnGuideCount(){ return Object.keys(CN_GUIDE).length; }
