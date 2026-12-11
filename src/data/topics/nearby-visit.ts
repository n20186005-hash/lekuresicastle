import type { Locale } from '@/lib/site';

type VisitCopy = {
  advice: string;
  feature: string;
  cautions: string;
  stay: string;
  review: string;
  hours: string;
  admission: string;
};

type VisitFacts = {
  address: string;
  score: number;
  reviews: number;
  reviewSource: string;
  reviewProvider: 'Wanderlog' | 'Dyqani';
  hoursSource: string;
  admissionSource: string;
  copy: Record<Locale, VisitCopy>;
};

export const NEARBY_UPDATED = '2026-12-11';

const promenadeSource = 'https://akt.gov.al/en/attractions/the-city-promenade/';
const monasterySource = 'https://drtkvlore.com/en/manastiri-i-40-shenjtoreve/';
const ksamilSource = 'https://akt.gov.al/en/tourist_areas/Ksamil-beach/';
const butrintTickets = 'https://culturalsites.myticket.al/butrinti.php?lang=en';

export const NEARBY_VISITS: Record<string, VisitFacts> = {
  'nearby/saranda-promenade': {
    address: 'Shëtitorja Naim Frashëri / Rruga Jonianet, Sarandë',
    score: 4.6, reviews: 169,
    reviewSource: 'https://wanderlog.com/place/details/6268193/saranda-promenade',
    reviewProvider: 'Wanderlog',
    hoursSource: promenadeSource,
    admissionSource: promenadeSource,
    copy: {
      en: { advice: 'Allow 30–60 minutes for an out-and-back walk. Start from the port side for the easiest orientation.', feature: 'The paved bayfront gives you beach access, a clear view of the hillside and cafés along the town side.', cautions: 'Keep to the paved promenade and use marked crossings when you leave it. In the evening the busiest stretches are around the cafés.', stay: 'Stay by the ferry port if you have an early sailing. The centre gives you easy walking access to the beach and restaurants.', review: 'Visitors particularly mention the evening atmosphere and the easy walk past the beach, shops and cafés.', hours: 'Public waterfront. Visit in daylight for bay views or in the evening when the cafés are lit.', admission: 'Free to walk. Food, drinks and beach services are charged separately.' },
      sq: { advice: 'Lini 30–60 minuta për vajtje-ardhje. Nisuni nga ana e portit për t’u orientuar më lehtë.', feature: 'Bregu i shtruar ofron hyrje në plazh, pamje nga kodra dhe kafene nga ana e qytetit.', cautions: 'Qëndroni në shëtitore dhe përdorni vendkalimet e shënuara kur dilni prej saj. Në mbrëmje pjesët pranë kafeneve janë më të gjalla.', stay: 'Qëndroni pranë portit nëse keni traget herët. Nga qendra arrini në këmbë në plazh dhe restorante.', review: 'Vizitorët përmendin atmosferën e mbrëmjes dhe shëtitjen e lehtë pranë plazhit, dyqaneve dhe kafeneve.', hours: 'Bregdet publik. Vizitojeni ditën për pamjet e gjirit ose në mbrëmje për dritat e kafeneve.', admission: 'Ecja është falas. Ushqimi, pijet dhe shërbimet e plazhit tarifohen veçmas.' },
      zh: { advice: '往返预留 30–60 分钟。从渡轮港一侧起步，沿着海湾走，方向很好辨认。', feature: '铺装步道连接公共海滩和市区咖啡馆，沿途能看清城区向山坡展开的层次。', cautions: '离开步道进入城区时走标示的人行横道。傍晚咖啡馆一带人流较密，带孩子同行可贴步道内侧走。', stay: '搭早班渡轮可住在码头附近。以步行吃饭、看海为主，选市中心滨海一带更方便。', review: '游客常提到傍晚的气氛，以及沿途去海滩、店铺和咖啡馆都很方便。', hours: '公共滨水步道。白天看海湾，入夜可看沿岸灯光。', admission: '步道免费。餐饮和海滩服务另计。' },
      it: { advice: 'Calcola 30–60 minuti per andare e tornare. Parti dal lato del porto per orientarti facilmente.', feature: 'Il lungomare pavimentato dà accesso alla spiaggia e offre una vista sulla collina, con caffè sul lato della città.', cautions: 'Rimani sul percorso pavimentato e usa gli attraversamenti segnalati. La sera la zona dei caffè è la più frequentata.', stay: 'Scegli il porto se prendi un traghetto presto. In centro puoi raggiungere a piedi spiaggia e ristoranti.', review: 'I visitatori apprezzano l’atmosfera serale e la facilità di passeggiare tra spiaggia, negozi e caffè.', hours: 'Lungomare pubblico. Visitalo di giorno per la vista sulla baia o di sera per le luci dei caffè.', admission: 'Passeggiata gratuita. Ristorazione e servizi balneari a pagamento.' },
      fr: { advice: 'Prévois 30 à 60 minutes pour l’aller-retour. Pars du côté du port pour te repérer facilement.', feature: 'La promenade aménagée donne accès à la plage et offre une vue sur la colline, avec des cafés côté ville.', cautions: 'Reste sur la promenade et utilise les passages piétons en la quittant. Les abords des cafés sont les plus fréquentés le soir.', stay: 'Loge près du port pour prendre un ferry tôt. Le centre permet de rejoindre la plage et les restaurants à pied.', review: 'Les visiteurs apprécient l’ambiance du soir et la facilité de longer la plage, les boutiques et les cafés.', hours: 'Promenade publique. Visite-la de jour pour la vue sur la baie ou le soir pour les lumières des cafés.', admission: 'Promenade gratuite. Restauration et services de plage payants.' },
    },
  },
  'nearby/monastery-of-forty-saints': {
    address: 'Manastiri i 40 Shenjtorëve, Sarandë',
    score: 4.3, reviews: 205,
    reviewSource: 'https://wanderlog.com/place/details/751392/monast%C3%A8re-des-40-saints',
    reviewProvider: 'Wanderlog',
    hoursSource: monasterySource,
    admissionSource: monasterySource,
    copy: {
      en: { advice: 'Allow 30–45 minutes on site. Take a taxi from the waterfront and arrange a pickup separately from the castle.', feature: 'Look for the surviving church plan in the masonry and the way the walls follow the slope.', cautions: 'Wear shoes with grip. Follow the marked visitor route and stay out of closed lower areas.', stay: 'A base in central Sarandë keeps restaurants and onward transport close. Arrange uphill transport from your accommodation.', review: 'Reviewers value the history and view above town. The visit centres on ruins and the landscape.', hours: 'Summer: daily 09:00–19:00. Off-season: Tuesday–Saturday 09:00–16:00, Sunday 09:00–14:00, closed Monday.', admission: 'Standard admission: 100 ALL per person. The heritage directorate lists free and reduced categories.' },
      sq: { advice: 'Lini 30–45 minuta në sit. Merrni taksi nga bregu dhe caktoni kthimin veçmas nga vizita në kala.', feature: 'Dalloni planin e kishës te gurët e mbetur dhe mënyrën si muret ndjekin shpatin.', cautions: 'Vishni këpucë me taban që kap mirë. Ndiqni shtegun e shënuar dhe mos hyni në zonat e mbyllura poshtë.', stay: 'Nga qendra e Sarandës keni afër restorantet dhe transportin. Organizoni ngjitjen nga vendi ku qëndroni.', review: 'Vizitorët vlerësojnë historinë dhe pamjen mbi qytet. Vizita përqendrohet te rrënojat dhe peizazhi.', hours: 'Verë: çdo ditë 09:00–19:00. Jashtë sezonit: e martë–e shtunë 09:00–16:00, e diel 09:00–14:00, mbyllur të hënën.', admission: 'Bileta standarde: 100 lekë për person. Drejtoria e trashëgimisë liston kategoritë falas dhe me ulje.' },
      zh: { advice: '现场预留 30–45 分钟。从萨兰达海滨打车上山，和莱库雷西城堡分别安排接送。', feature: '沿保存下来的石墙辨认教堂平面，留意弧形墙体如何顺着山坡展开。', cautions: '穿防滑鞋，沿标示的参观路线走，下层封闭空间不要进入。', stay: '住萨兰达市中心，餐饮和后续交通都方便。出发前可请住宿方联系上山的车。', review: '游客看重这里的历史和俯瞰萨兰达的视野，游览重点是遗址与山坡景观。', hours: '夏季每天 09:00–19:00。淡季周二至周六 09:00–16:00，周日 09:00–14:00，周一闭馆。', admission: '标准票每人 100 阿尔巴尼亚列克。免费和折扣类别见文保部门公告。' },
      it: { advice: 'Calcola 30–45 minuti sul posto. Prendi un taxi dal lungomare e organizza il ritorno separatamente dalla visita al castello.', feature: 'Segui la pianta della chiesa nelle murature rimaste e osserva come i muri seguono il pendio.', cautions: 'Indossa scarpe con buona aderenza. Segui il percorso segnalato ed evita gli ambienti inferiori chiusi.', stay: 'A Saranda centro hai ristoranti e collegamenti vicini. Organizza da lì il tragitto in salita.', review: 'I visitatori apprezzano la storia e la vista sulla città. La visita ruota attorno alle rovine e al paesaggio.', hours: 'Estate: tutti i giorni 09:00–19:00. Bassa stagione: martedì–sabato 09:00–16:00, domenica 09:00–14:00, lunedì chiuso.', admission: 'Biglietto standard: 100 ALL a persona. La direzione del patrimonio elenca gratuità e riduzioni.' },
      fr: { advice: 'Prévois 30 à 45 minutes sur place. Prends un taxi depuis le front de mer et organise le retour séparément du château.', feature: 'Repère le plan de l’église dans les murs conservés et observe comment les maçonneries suivent la pente.', cautions: 'Porte des chaussures adhérentes. Suis le parcours balisé et laisse de côté les espaces inférieurs fermés.', stay: 'Le centre de Saranda facilite l’accès aux restaurants et aux transports. Organise la montée depuis ton hébergement.', review: 'Les visiteurs apprécient l’histoire et la vue sur la ville. La visite est centrée sur les ruines et le paysage.', hours: 'Été : tous les jours de 09 h à 19 h. Hors saison : mardi–samedi 09 h–16 h, dimanche 09 h–14 h, fermé lundi.', admission: 'Tarif normal : 100 ALL par personne. La direction du patrimoine publie les gratuités et les réductions.' },
    },
  },
  'nearby/ksamil': {
    address: 'Ksamil Beach, Q2H4+MPQ, Ksamil, Sarandë',
    score: 3.9, reviews: 306,
    reviewSource: 'https://dyqani.app/places/beach/ksamil-beach-ksamil',
    reviewProvider: 'Dyqani',
    hoursSource: ksamilSource,
    admissionSource: 'https://azht.gov.al/wp-content/uploads/2026/10/HARTA-E-PLANVENDOSJESVENDIM-NR-63-DATE-13.08.2026-B.-Sarande.pdf#page=1',
    copy: {
      en: { advice: 'Give the beach at least two hours. In summer arrive in the morning and choose one cove before setting up for the day.', feature: 'The cove opens towards low offshore islands, with rocky edges framing the shallow central beach.', cautions: 'Read the signs for the section you choose. Swim inside the marked swimming area and stay clear of jetties and boat traffic.', stay: 'Stay in central Ksamil for a short walk to the coast and an early start for Butrint. Sarandë works better if you also need the ferry or a wider choice of restaurants.', review: 'This score is for the beach at the listed pin. When reading reviews, look for the beach section, season and services used.', hours: 'Visit the shore in daylight. Beach stations and boat operators keep their own seasonal schedules.', admission: 'Check the sign at your chosen access. Sunbeds, umbrellas and boats have separate operator prices.' },
      sq: { advice: 'Lini të paktën dy orë për plazhin. Në verë mbërrini në mëngjes dhe zgjidhni një gji para se të sistemoheni.', feature: 'Gjiri hapet drejt ishujve të ulët, me skaje shkëmbore përreth plazhit qendror të cekët.', cautions: 'Lexoni tabelat për segmentin që zgjidhni. Notoni brenda zonës së shënuar dhe qëndroni larg molave e varkave.', stay: 'Qëndroni në qendër të Ksamilit për të shkuar në këmbë në breg dhe për t’u nisur herët drejt Butrintit. Saranda është praktike për tragetin dhe ka më shumë restorante.', review: 'Nota i përket plazhit në pikën e shënuar. Në komentet e vizitorëve shihni segmentin, sezonin dhe shërbimet që kanë përdorur.', hours: 'Vizitojeni bregun gjatë ditës. Stacionet e plazhit dhe operatorët e varkave kanë orare sezonale të veçanta.', admission: 'Shihni tabelën te hyrja që zgjidhni. Shezlongët, çadrat dhe varkat tarifohen veçmas nga operatorët.' },
      zh: { advice: '给海滩留至少两小时。夏天尽量早到，先选好一个海湾再安顿。', feature: '浅水沙滩两侧是低矮岩岬，向外能看到近岸小岛，换到湾口就有不同角度。', cautions: '先看所选岸段的告示，在标明的水域游泳，避开码头和船只通道。', stay: '住卡萨米尔中心可步行到海边，也方便一早去布特林特。搭渡轮或想要更多餐饮选择，可住萨兰达。', review: '评分对应地图标示的这处海滩。看评论时留意岸段、旺淡季和游客实际使用的服务。', hours: '白天适合游览海岸。海滩服务点和船家各有季节营业时间。', admission: '看所选入口的价目告示。躺椅、遮阳伞和船程由各经营方分别收费。' },
      it: { advice: 'Dedica almeno due ore alla spiaggia. In estate arriva al mattino e scegli una caletta prima di sistemarti.', feature: 'La cala si apre verso gli isolotti, con punte rocciose ai lati della spiaggia centrale poco profonda.', cautions: 'Leggi i cartelli della zona scelta. Nuota nell’area segnalata e tieniti lontano da moli e barche.', stay: 'Ksamil centro è comodo per raggiungere il mare a piedi e partire presto per Butrinto. Saranda è più pratica per il traghetto e offre più ristoranti.', review: 'La valutazione riguarda la spiaggia indicata sulla mappa. Nelle recensioni verifica il tratto di costa, la stagione e i servizi utilizzati.', hours: 'Visita la costa di giorno. Stabilimenti e barcaioli seguono ciascuno il proprio orario stagionale.', admission: 'Controlla i cartelli all’accesso scelto. Lettini, ombrelloni e barche hanno tariffe separate.' },
      fr: { advice: 'Consacre au moins deux heures à la plage. En été, arrive le matin et choisis une crique avant de t’installer.', feature: 'La crique s’ouvre vers les îlots, avec des pointes rocheuses de part et d’autre de la plage centrale peu profonde.', cautions: 'Lis les panneaux du secteur choisi. Nage dans la zone balisée, à distance des pontons et des bateaux.', stay: 'Le centre de Ksamil facilite l’accès à pied au rivage et un départ tôt vers Butrint. Saranda est pratique pour le ferry et le choix de restaurants.', review: 'La note concerne la plage indiquée sur la carte. Dans les avis, repère le secteur, la saison et les services utilisés.', hours: 'Visite le littoral de jour. Les plages aménagées et les bateaux ont leurs propres horaires saisonniers.', admission: 'Lis les tarifs à l’accès choisi. Transats, parasols et bateaux sont facturés séparément par les exploitants.' },
    },
  },
  'nearby/butrint-national-park': {
    address: 'Parku Arkeologjik i Butrintit, SH81, Kanali i Vivarit, Ksamil',
    score: 4.6, reviews: 14407,
    reviewSource: 'https://wanderlog.com/place/details/265067/butrint-national-archaeological-park',
    reviewProvider: 'Wanderlog',
    hoursSource: butrintTickets,
    admissionSource: 'https://bmf.al/archives/9739',
    copy: {
      en: { advice: 'Allow two to three hours for the archaeological loop. Go in the morning if you also plan to stop in Ksamil.', feature: 'The theatre, baptistery, basilica, gates and hilltop museum trace different periods on one wooded peninsula.', cautions: 'Bring water and shoes with grip. Keep to the signed route and allow extra time for the climb to the museum.', stay: 'Base yourself in Ksamil for the earliest start or in Sarandë for ferry connections and more evening options.', review: 'Visitors highlight the mix of ruins and woodland. Allow time to read the site plan and walk between the monuments.', hours: '1 April–31 October: 08:30–20:00, last entry 18:00. 1 November–31 March: 09:00–17:30, last entry 15:00.', admission: 'Through 31 December 2026: 1,000 ALL individual, 800 ALL per person for groups. From 1 January 2027: 1,200 ALL individual, 1,000 ALL per person for groups.' },
      sq: { advice: 'Lini dy deri në tre orë për qarkun arkeologjik. Shkoni në mëngjes nëse planifikoni të ndaloni edhe në Ksamil.', feature: 'Teatri, pagëzimorja, bazilika, portat dhe muzeu në majë tregojnë periudha të ndryshme në një gadishull të pyllëzuar.', cautions: 'Merrni ujë dhe këpucë me taban që kap mirë. Ndiqni itinerarin e shënuar dhe lini kohë për ngjitjen drejt muzeut.', stay: 'Qëndroni në Ksamil për t’u nisur herët ose në Sarandë për tragetin dhe më shumë mundësi në mbrëmje.', review: 'Vizitorët vlerësojnë ndërthurjen e rrënojave me pyllin. Lini kohë të lexoni hartën dhe të ecni mes monumenteve.', hours: '1 prill–31 tetor: 08:30–20:00, hyrja e fundit 18:00. 1 nëntor–31 mars: 09:00–17:30, hyrja e fundit 15:00.', admission: 'Deri më 31 dhjetor 2026: 1 000 lekë individuale, 800 lekë për person në grup. Nga 1 janari 2027: 1 200 lekë individuale, 1 000 lekë për person në grup.' },
      zh: { advice: '考古环线预留两到三小时。同一天还想去卡萨米尔的话，早晨先游遗址。', feature: '剧场、洗礼堂、大教堂、城门和山顶博物馆，把一座林木环绕的半岛上不同时代的遗迹串了起来。', cautions: '带水、穿防滑鞋，按标示路线走；计划登山顶博物馆时多留出上坡时间。', stay: '住卡萨米尔方便赶早场。若要衔接渡轮或夜间用餐，萨兰达更方便。', review: '游客常提到林间遗址的组合。留出读导览图和在各处遗迹之间步行的时间。', hours: '4 月 1 日至 10 月 31 日 08:30–20:00，最晚入场 18:00。11 月 1 日至 3 月 31 日 09:00–17:30，最晚入场 15:00。', admission: '截至 2026 年 12 月 31 日，散客 1,000 列克，团体每人 800 列克。2027 年 1 月 1 日起，散客 1,200 列克，团体每人 1,000 列克。' },
      it: { advice: 'Calcola due o tre ore per il circuito archeologico. Vai al mattino se vuoi fermarti anche a Ksamil.', feature: 'Teatro, battistero, basilica, porte e museo in cima alla collina raccontano epoche diverse sulla stessa penisola boscosa.', cautions: 'Porta acqua e scarpe con buona aderenza. Segui il percorso segnalato e considera il tempo della salita al museo.', stay: 'Scegli Ksamil per partire presto o Saranda per il traghetto e una maggiore scelta serale.', review: 'I visitatori apprezzano l’incontro tra rovine e bosco. Tieni tempo per leggere la mappa e spostarti tra i monumenti.', hours: '1 aprile–31 ottobre: 08:30–20:00, ultimo ingresso 18:00. 1 novembre–31 marzo: 09:00–17:30, ultimo ingresso 15:00.', admission: 'Fino al 31 dicembre 2026: 1.000 ALL individuale, 800 ALL a persona in gruppo. Dal 1º gennaio 2027: 1.200 ALL individuale, 1.000 ALL a persona in gruppo.' },
      fr: { advice: 'Prévois deux à trois heures pour le circuit archéologique. Va-y le matin si tu comptes aussi t’arrêter à Ksamil.', feature: 'Théâtre, baptistère, basilique, portes et musée au sommet retracent plusieurs époques sur une même péninsule boisée.', cautions: 'Emporte de l’eau et des chaussures adhérentes. Suis le circuit balisé et prends le temps de monter au musée.', stay: 'Choisis Ksamil pour partir tôt, ou Saranda pour le ferry et un plus grand choix en soirée.', review: 'Les visiteurs apprécient la rencontre entre ruines et bois. Prends le temps de lire le plan et de marcher entre les monuments.', hours: 'Du 1er avril au 31 octobre : 08 h 30–20 h, dernière entrée à 18 h. Du 1er novembre au 31 mars : 09 h–17 h 30, dernière entrée à 15 h.', admission: 'Jusqu’au 31 décembre 2026 : 1 000 ALL en individuel, 800 ALL par personne en groupe. Dès le 1er janvier 2027 : 1 200 ALL en individuel, 1 000 ALL par personne en groupe.' },
    },
  },
};

export const NEARBY_TAGLINES: Record<string, Record<Locale, string>> = {
  'nearby/saranda-promenade': {
    en: 'A level walk from the ferry port to the city beach', sq: 'Shëtitje e rrafshët nga porti te plazhi i qytetit',
    zh: '从渡轮码头到公共海滩的平缓滨海步道', it: 'Dal porto alla spiaggia cittadina, in piano', fr: 'Du port à la plage municipale, sur un parcours plat',
  },
  'nearby/monastery-of-forty-saints': {
    en: 'Early Byzantine ruins on the hillside above Sarandë', sq: 'Rrënoja të hershme bizantine në kodrën mbi Sarandë',
    zh: '萨兰达山坡上的早期拜占庭遗址', it: 'Rovine bizantine sulla collina di Saranda', fr: 'Ruines byzantines sur la colline de Saranda',
  },
  'nearby/ksamil': {
    en: 'A village beach looking out towards the Ksamil islands', sq: 'Plazhi i fshatit me pamje nga ishujt e Ksamilit',
    zh: '面向卡萨米尔近岸小岛的海湾沙滩', it: 'La spiaggia del paese di fronte agli isolotti', fr: 'La plage du village face aux îlots de Ksamil',
  },
  'nearby/butrint-national-park': {
    en: 'A UNESCO archaeological circuit beside the Vivari Channel', sq: 'Qark arkeologjik i UNESCO-s pranë kanalit të Vivarit',
    zh: '维瓦里海峡旁的世界遗产考古环线', it: 'Un circuito archeologico UNESCO sul canale di Vivari', fr: 'Un circuit archéologique UNESCO au bord du canal de Vivari',
  },
};
