import type { Locale, SourceKey } from '@/lib/site';

type LocalizedTitle = Record<Exclude<Locale, 'en'>, string>;

export const nearbySourceTitles: Partial<Record<SourceKey, LocalizedTitle>> = {
  promenade: { sq: 'Agjencia Kombëtare e Turizmit · Shëtitorja e qytetit', zh: '阿尔巴尼亚国家旅游局 · 萨兰达海滨步道', it: 'Agenzia nazionale del turismo · Lungomare di Saranda', fr: 'Agence nationale du tourisme · Promenade de Saranda' },
  aktSarande: { sq: 'Agjencia Kombëtare e Turizmit · Saranda', zh: '阿尔巴尼亚国家旅游局 · 萨兰达', it: 'Agenzia nazionale del turismo · Saranda', fr: 'Agence nationale du tourisme · Saranda' },
  sarandaInfo: { sq: 'Informacioni turistik i Sarandës', zh: '萨兰达旅游资讯', it: 'Informazioni turistiche di Saranda', fr: 'Informations touristiques de Saranda' },
  municipality: { sq: 'Bashkia Sarandë', zh: '萨兰达市政府', it: 'Comune di Saranda', fr: 'Municipalité de Saranda' },
  vloreMonuments: { sq: 'IKTK · Regjistri i monumenteve të kulturës në Vlorë', zh: '阿尔巴尼亚国家文化遗产研究所 · 弗洛拉文化古迹名录', it: 'IKTK · Registro dei monumenti culturali di Valona', fr: 'IKTK · Registre des monuments culturels de Vlorë' },
  heritage: { sq: 'Instituti Kombëtar i Trashëgimisë Kulturore', zh: '阿尔巴尼亚国家文化遗产研究所', it: 'Istituto nazionale albanese del patrimonio culturale', fr: 'Institut national du patrimoine culturel d’Albanie' },
  ksamilBeach: { sq: 'Agjencia Kombëtare e Turizmit · Plazhi i Ksamilit', zh: '阿尔巴尼亚国家旅游局 · 卡萨米尔海滩', it: 'Agenzia nazionale del turismo · Spiaggia di Ksamil', fr: 'Agence nationale du tourisme · Plage de Ksamil' },
  ksamilHistory: { sq: 'Banka Botërore · Projekti i rigjenerimit urban të Ksamilit', zh: '世界银行 · 卡萨米尔城市更新方案', it: 'Banca mondiale · Progetto di rigenerazione urbana di Ksamil', fr: 'Banque mondiale · Projet de régénération urbaine de Ksamil' },
  butrint: { sq: 'UNESCO · Butrinti në Trashëgiminë Botërore', zh: '联合国教科文组织 · 布特林特世界遗产', it: 'UNESCO · Butrinto patrimonio mondiale', fr: 'UNESCO · Butrint au patrimoine mondial' },
};

export const nearbyRelatedTitles: Partial<Record<string, LocalizedTitle>> = {
  'itineraries/saranda-half-day': { sq: 'Gjysmë dite në Sarandë', zh: '萨兰达半日游', it: 'Mezza giornata a Saranda', fr: 'Une demi-journée à Saranda' },
  'itineraries/saranda-one-day': { sq: 'Një ditë në Sarandë', zh: '萨兰达一日游', it: 'Una giornata a Saranda', fr: 'Une journée à Saranda' },
  'comparisons/lekuresi-vs-saranda-waterfront': { sq: 'Kalaja e Lëkurësit dhe bregu i Sarandës', zh: '莱库雷西城堡与萨兰达海滨怎么选', it: 'Castello di Lëkurës o lungomare di Saranda', fr: 'Château de Lëkurës ou promenade de Saranda' },
  'guides/how-to-get-there': { sq: 'Si të shkoni në Kalanë e Lëkurësit', zh: '怎么去莱库雷西城堡', it: 'Come raggiungere il castello di Lëkurës', fr: 'Comment rejoindre le château de Lëkurës' },
  'history/saranda-fortifications': { sq: 'Fortifikimet e Sarandës', zh: '萨兰达的历史防御工事', it: 'Le fortificazioni di Saranda', fr: 'Les fortifications de Saranda' },
  'guides/how-long-to-spend': { sq: 'Sa kohë të lini për Kalanë e Lëkurësit', zh: '莱库雷西城堡游览时长', it: 'Quanto tempo dedicare al castello di Lëkurës', fr: 'Combien de temps prévoir au château de Lëkurës' },
  'guides/best-time-to-visit': { sq: 'Koha më e mirë për të vizituar Kalanë e Lëkurësit', zh: '莱库雷西城堡的最佳游览时间', it: 'Quando visitare il castello di Lëkurës', fr: 'Quand visiter le château de Lëkurës' },
};

export const targetLanguageLabels: Record<Locale, string> = {
  en: 'In English',
  sq: 'Në anglisht',
  zh: '英文指南',
  it: 'In inglese',
  fr: 'En anglais',
};
