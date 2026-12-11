import type { Locale } from '@/lib/site';

type Place = {
  slug: string;
  names: Record<Locale, string>;
  mapQuery: string;
  image: { path: string; height: number; source: string; credit: string; license: string };
  authority: { en: string; sq: string; source: string };
};

export const NEARBY_PLACES: Place[] = [
  {
    slug: 'nearby/saranda-promenade',
    names: { en: 'Sarandë Promenade', sq: 'Shëtitorja e Sarandës', zh: '萨兰达海滨步道', it: 'Lungomare di Saranda', fr: 'Promenade de Saranda' },
    mapQuery: 'Shëtitorja Naim Frashëri, Sarandë, Albania',
    image: {
      path: '/nearby/saranda-promenade.jpg',
      height: 840,
      source: 'https://commons.wikimedia.org/wiki/File:Saranda_Promenade.jpg',
      credit: 'BBB2021',
      license: 'CC BY-SA 4.0',
    },
    authority: {
      en: 'Sarandë Municipality is the local authority for this public waterfront. The Albanian Development Fund managed the urban regeneration project for the Naim Frashëri promenade. The walkway links the city centre to the bay at water level.',
      sq: 'Bashkia Sarandë është autoriteti vendor për këtë bregdet publik. Fondi Shqiptar i Zhvillimit menaxhoi projektin e rigjenerimit të shëtitores Naim Frashëri. Shëtitorja lidh qendrën e qytetit me gjirin në nivelin e detit.',
      source: 'https://documents1.worldbank.org/curated/en/099525006102223990/pdf/P155875078911f0a60ac080eba1570cba7a.pdf#page=11',
    },
  },
  {
    slug: 'nearby/monastery-of-forty-saints',
    names: { en: 'Monastery of the Forty Saints', sq: 'Manastiri i Dyzet Shenjtorëve', zh: '四十圣徒修道院', it: 'Monastero dei Quaranta Santi', fr: 'Monastère des Quarante Saints' },
    mapQuery: 'Manastiri i 40 Shenjtorëve, Sarandë, Albania',
    image: {
      path: '/nearby/monastery-of-forty-saints.jpg',
      height: 896,
      source: 'https://commons.wikimedia.org/wiki/File:The_Monastery_of_the_40_Saints_(Sarand%C3%AB).jpg',
      credit: 'Antonio p96',
      license: 'CC BY-SA 4.0',
    },
    authority: {
      en: 'The Regional Directorate of Cultural Heritage in Vlorë (DRTK Vlorë) publishes visiting arrangements for the ruins. The national heritage register lists the monastery as a category I monument in Sarandë. Its dedication to the Forty Martyrs of Sebaste is connected with the name of the city.',
      sq: 'Drejtoria Rajonale e Trashëgimisë Kulturore Vlorë (DRTK Vlorë) publikon rregullat e vizitës në rrënoja. Regjistri kombëtar i trashëgimisë e rendit manastirin si monument të kategorisë I në Sarandë. Kushtimi ndaj Dyzet Martirëve të Sebastes lidhet me emrin e qytetit.',
      source: 'https://drtkvlore.com/en/manastiri-i-40-shenjtoreve/',
    },
  },
  {
    slug: 'nearby/ksamil',
    names: { en: 'Ksamil Beach', sq: 'Plazhi i Ksamilit', zh: '卡萨米尔海滩', it: 'Spiaggia di Ksamil', fr: 'Plage de Ksamil' },
    mapQuery: 'Ksamil Beach, Q2H4+MPQ, Ksamil, Sarandë, Albania',
    image: {
      path: '/nearby/ksamil.jpg',
      height: 843,
      source: 'https://commons.wikimedia.org/wiki/File:Ksamil_beach.jpg',
      credit: 'DieliAlla',
      license: 'CC0 1.0',
    },
    authority: {
      en: 'Ksamil falls within Sarandë Municipality. The national planning agency’s beach layout for the municipality identifies designated beach stations. Individual operators run their own facilities, so use the signs at your chosen cove for access and service charges.',
      sq: 'Ksamili bën pjesë në Bashkinë Sarandë. Harta e Agjencisë së Zhvillimit të Territorit për bashkinë përcakton stacionet e plazhit. Operatorët administrojnë shërbimet e tyre, ndaj shihni tabelat e gjirit që zgjidhni për hyrjen dhe çmimet.',
      source: 'https://azht.gov.al/wp-content/uploads/2026/10/HARTA-E-PLANVENDOSJESVENDIM-NR-63-DATE-13.08.2026-B.-Sarande.pdf#page=1',
    },
  },
  {
    slug: 'nearby/butrint-national-park',
    names: { en: 'Butrint Archaeological Site', sq: 'Parku Arkeologjik i Butrintit', zh: '布特林特考古遗址', it: 'Sito archeologico di Butrinto', fr: 'Site archéologique de Butrint' },
    mapQuery: 'Butrint Archaeological Site, Ksamil, Albania',
    image: {
      path: '/nearby/butrint-national-park.jpg',
      height: 747,
      source: 'https://commons.wikimedia.org/wiki/File:Butrint._theatre.jpg',
      credit: 'Zysko serhii',
      license: 'CC BY-SA 4.0',
    },
    authority: {
      en: 'The Butrint Management Foundation manages the archaeological site. The Ministry of Culture established the foundation in 2021 with the support of the Albanian-American Development Foundation. The foundation is the contact for the archaeological visit, including tickets and site information.',
      sq: 'Fondacioni për Menaxhimin e Butrintit administron sitin arkeologjik. Ministria e Kulturës e themeloi në vitin 2021 me mbështetjen e Fondacionit Shqiptaro-Amerikan për Zhvillim. Për biletat dhe informacionin mbi vizitën në sitin arkeologjik, drejtojuni fondacionit.',
      source: 'https://bmf.al/en/',
    },
  },
];

export function getNearbyPlace(slug: string) {
  return NEARBY_PLACES.find((place) => place.slug === slug);
}
