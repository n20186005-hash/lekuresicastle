import Image from 'next/image';
import type { ReactNode } from 'react';
import { getTopicContent, publishedLocales, relatedTopics, type Topic, type TopicSection, type TopicTranslation } from '@/data/topics';
import { NEARBY_PLACES, getNearbyPlace } from '@/data/topics/places';
import { NEARBY_AUTHORITIES } from '@/data/topics/nearby-translations';
import { nearbyRelatedTitles, nearbySourceTitles, targetLanguageLabels } from '@/data/topics/nearby-link-labels';
import { NEARBY_TAGLINES, NEARBY_UPDATED, NEARBY_VISITS } from '@/data/topics/nearby-visit';
import { localeUrl, SOURCES, type Locale } from '@/lib/site';

const labels = {
  en: { home: 'Home', nearby: 'Explore nearby', intro: 'Discover the area', advice: 'Planning your visit', features: 'What to look for', about: 'About and management', details: 'Basic information', hours: 'Opening hours', entry: 'Admission and prices', cautions: 'Visitor information', stay: 'Where to stay', reviews: 'Visitor reviews', map: 'Address and directions', openMap: 'Open in Google Maps', faq: 'Frequently asked questions', sources: 'Sources', updated: 'Sources checked', image: 'Photo adapted for the web', rating: 'ratings', google: 'Google ratings via', name: 'Place', address: 'Address', adviceSource: 'Visitor information source', managementSource: 'Management source', languages: 'Languages', related: 'Related guides' },
  sq: { home: 'Kreu', nearby: 'Eksploroni përreth', intro: 'Zbuloni zonën', advice: 'Planifikoni vizitën', features: 'Çfarë të shihni', about: 'Rreth vendit dhe administrimit', details: 'Informacion bazë', hours: 'Orari', entry: 'Biletat dhe çmimet', cautions: 'Informacion për vizitorët', stay: 'Ku të qëndroni', reviews: 'Vlerësimet e vizitorëve', map: 'Adresa dhe orientimi', openMap: 'Hape në Google Maps', faq: 'Pyetje të shpeshta', sources: 'Burimet', updated: 'Burimet u kontrolluan më', image: 'Foto e përshtatur për ueb', rating: 'vlerësime', google: 'Vlerësime nga Google, nëpërmjet', name: 'Vendi', address: 'Adresa', adviceSource: 'Burimi për vizitën', managementSource: 'Burimi për administrimin', languages: 'Gjuhët', related: 'Udhëzues të lidhur' },
  zh: { home: '首页', nearby: '更多周边专页', intro: '探索景点', advice: '游览建议', features: '景区特色', about: '关于景点与管理主体', details: '基础信息', hours: '开放时间', entry: '门票与费用', cautions: '游览须知', stay: '住宿建议', reviews: '游客评价', map: '交通指南与地图', openMap: '在 Google Maps 打开', faq: '常见问题', sources: '资料来源', updated: '资料查阅日期', image: '图片已按网页尺寸处理', rating: '条评价', google: 'Google 评分，转引自', name: '景点', address: '地址', adviceSource: '到访资料来源', managementSource: '管理主体资料', languages: '其他语言', related: '相关指南' },
  it: { home: 'Pagina iniziale', nearby: 'Esplora i dintorni', intro: 'Scopri il luogo', advice: 'Pianifica la visita', features: 'Cosa osservare', about: 'Il sito e la sua gestione', details: 'Informazioni essenziali', hours: 'Orari di apertura', entry: 'Ingresso e tariffe', cautions: 'Informazioni per la visita', stay: 'Dove soggiornare', reviews: 'Recensioni dei visitatori', map: 'Indirizzo e indicazioni', openMap: 'Apri in Google Maps', faq: 'Domande frequenti', sources: 'Fonti', updated: 'Fonti consultate il', image: 'Foto adattata per il web', rating: 'valutazioni', google: 'Valutazioni Google via', name: 'Luogo', address: 'Indirizzo', adviceSource: 'Fonte per la visita', managementSource: 'Fonte sulla gestione', languages: 'Lingue', related: 'Guide correlate' },
  fr: { home: 'Accueil', nearby: 'Découvrir les environs', intro: 'Découvrir le site', advice: 'Préparer la visite', features: 'À observer', about: 'Le site et sa gestion', details: 'Informations essentielles', hours: 'Horaires d’ouverture', entry: 'Entrée et tarifs', cautions: 'Conseils de visite', stay: 'Où loger', reviews: 'Avis des visiteurs', map: 'Adresse et itinéraire', openMap: 'Ouvrir dans Google Maps', faq: 'Questions fréquentes', sources: 'Sources', updated: 'Sources consultées le', image: 'Photo adaptée pour le web', rating: 'avis', google: 'Avis Google via', name: 'Lieu', address: 'Adresse', adviceSource: 'Source des informations de visite', managementSource: 'Source sur la gestion', languages: 'Langues', related: 'Guides associés' },
} satisfies Record<Locale, Record<string, string>>;

const languageNames: Record<Locale, string> = { en: 'English', sq: 'Shqip', zh: '简体中文', it: 'Italiano', fr: 'Français' };

function Section({ heading, children, id }: { heading: string; children: ReactNode; id?: string }) {
  return (
    <section className="mb-10" id={id}>
      <h2 className="font-display text-2xl font-semibold mb-3">{heading}</h2>
      <div className="space-y-3 leading-relaxed" style={{ color: 'var(--text-secondary)' }}>{children}</div>
    </section>
  );
}

function ExistingSection({ section }: { section: TopicSection }) {
  return (
    <Section heading={section.heading}>
      {section.paragraphs?.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
      {section.steps && <ol className="list-decimal pl-6 space-y-2">{section.steps.map((step) => <li key={step}>{step}</li>)}</ol>}
      {section.bullets && <ul className="list-disc pl-6 space-y-2">{section.bullets.map((bullet) => <li key={bullet}>{bullet}</li>)}</ul>}
    </Section>
  );
}

type Props = {
  place: NonNullable<ReturnType<typeof getNearbyPlace>>;
  topic: Topic;
  content: TopicTranslation;
  locale: Locale;
};

export default function NearbyGuide({ place, topic, content, locale }: Props) {
  const ui = labels[locale];
  const facts = NEARBY_VISITS[topic.slug];
  const copy = facts.copy[locale];
  const [history, walk, transit, photo] = content.sections;
  const authority = locale === 'en' || locale === 'sq'
    ? place.authority[locale]
    : NEARBY_AUTHORITIES[locale][topic.slug];
  const mapUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(place.mapQuery)}`;
  const number = new Intl.NumberFormat(locale);
  const reviewScore = `${number.format(facts.score)} / 5 · ${number.format(facts.reviews)} ${ui.rating}`;
  const tagline = NEARBY_TAGLINES[topic.slug][locale];
  const reviewed = new Intl.DateTimeFormat(locale, { dateStyle: 'long', timeZone: 'UTC' }).format(new Date(NEARBY_UPDATED));
  const home = localeUrl(locale);

  return (
    <article>
      <h1 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold leading-tight mb-5">{content.h1}</h1>
      <p className="text-lg sm:text-xl leading-relaxed mb-4" style={{ color: 'var(--text-secondary)' }}>{tagline}</p>
      <p className="mb-2 font-semibold"><a className="underline" href={facts.reviewSource}>{reviewScore}</a></p>
      <p className="mb-4"><a className="underline" href="#opening-hours">{copy.hours}</a></p>
      <a href={mapUrl} target="_blank" rel="noopener noreferrer" className="inline-flex rounded-lg px-5 py-2.5 text-sm font-semibold text-white mb-6" style={{ background: 'var(--accent)' }}>
        {ui.openMap} · {place.names[locale]}
      </a>
      <figure className="mb-8">
        <Image src={place.image.path} alt={place.names[locale]} width={1120} height={place.image.height} unoptimized className="w-full max-h-96 rounded-xl object-cover" />
        <figcaption className="mt-2 text-xs" style={{ color: 'var(--text-muted)' }}>
          <a href={place.image.source} className="underline">{place.image.credit}</a>
          {' · '}
          <a className="underline" href={place.image.license === 'CC0 1.0' ? 'https://creativecommons.org/publicdomain/zero/1.0/' : 'https://creativecommons.org/licenses/by-sa/4.0/'}>{place.image.license}</a>
          {' · '}{ui.image}
        </figcaption>
      </figure>

      <Section heading={ui.intro}><p>{content.lead}</p></Section>
      <Section heading={ui.advice}><p>{copy.advice}</p></Section>
      <Section heading={ui.features}><p>{copy.feature}</p></Section>
      <div className="rounded-xl p-6 mb-10" style={{ background: 'var(--bg-secondary)', border: '1px solid var(--border-color)' }}>
        <h2 id="place-management" className="font-display text-2xl font-semibold mb-3">{ui.about}</h2>
        <p className="mb-3 leading-relaxed">{authority}</p>
        <a className="underline text-sm" href={place.authority.source}>{ui.managementSource}</a>
      </div>
      <Section heading={ui.details}>
        <div className="rounded-xl px-3 sm:px-5" style={{ background: 'var(--bg-secondary)', border: '1px solid var(--border-color)' }}>
          <table className="w-full text-left">
            <tbody className="divide-y">
              {[[ui.name, place.names[locale]], [ui.address, facts.address], [ui.hours, copy.hours], [ui.entry, copy.admission]].map(([title, value]) => (
                <tr key={title}>
                  <th scope="row" className="w-1/4 py-3 pr-3 font-semibold align-top">{title}</th>
                  <td className="py-3">{value}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Section>
      <Section heading={ui.hours} id="opening-hours"><p>{copy.hours}</p><a href={facts.hoursSource} className="underline">{ui.adviceSource}</a></Section>
      <Section heading={ui.entry}><p>{copy.admission}</p><a href={facts.admissionSource} className="underline">{ui.adviceSource}</a></Section>
      <ExistingSection section={transit} />
      <ExistingSection section={history} />
      <ExistingSection section={walk} />
      <Section heading={ui.cautions}><p>{copy.cautions}</p></Section>
      <ExistingSection section={photo} />
      <Section heading={ui.stay}><p>{copy.stay}</p></Section>
      <Section heading={ui.reviews}>
        <p className="font-semibold">{reviewScore}</p>
        <p>{copy.review}</p>
        <p className="text-sm">{ui.google} <a className="underline" href={facts.reviewSource}>{facts.reviewProvider}</a> · {ui.updated} <time dateTime={NEARBY_UPDATED}>{reviewed}</time></p>
      </Section>
      <Section heading={ui.map}>
        <address className="not-italic">{facts.address}</address>
        <a className="underline" href={mapUrl} target="_blank" rel="noopener noreferrer">{ui.openMap} · {place.names[locale]}</a>
      </Section>

      <Section heading={ui.faq} id="faq">
        {content.faqs.map(({ q, a }) => (
          <details key={q} className="rounded-xl p-4" style={{ background: 'var(--bg-secondary)', border: '1px solid var(--border-color)' }}>
            <summary className="cursor-pointer font-semibold">{q}</summary>
            <p className="mt-3">{a}</p>
          </details>
        ))}
      </Section>
      <Section heading={ui.nearby}>
        <ul className="grid gap-3 sm:grid-cols-2">
          {NEARBY_PLACES.filter((item) => item.slug !== place.slug).map((item) => (
            <li key={item.slug}>
              <a href={localeUrl(locale, `/${item.slug}`)} className="block rounded-xl p-4 underline" style={{ background: 'var(--bg-secondary)' }}>{item.names[locale]}</a>
            </li>
          ))}
        </ul>
      </Section>
      <Section heading={ui.related}>
        <ul className="space-y-2">
          {relatedTopics(topic).filter((item) => !NEARBY_VISITS[item.slug]).map((item) => {
            const target = publishedLocales(item.slug).includes(locale) ? locale : 'en';
            const title = getTopicContent(item.slug, locale)?.cardTitle
              ?? (locale !== 'en' ? nearbyRelatedTitles[item.slug]?.[locale] : undefined);
            return (
              <li key={item.slug}>
                <a href={localeUrl(target, `/${item.slug}`)} hrefLang={target} className="underline">
                  {title ?? <span lang={target}>{item.en.cardTitle}</span>}
                  {target !== locale && ` · ${targetLanguageLabels[locale]}`}
                </a>
              </li>
            );
          })}
        </ul>
      </Section>
      <Section heading={ui.sources}>
        <ul className="space-y-2">
          {topic.sources.map((key) => {
            const source = SOURCES[key];
            const title = locale === 'en' ? source.label : nearbySourceTitles[key]?.[locale];
            return <li key={key}><a href={source.url} className="underline" lang={title ? undefined : 'en'}>{title ?? source.label}</a></li>;
          })}
        </ul>
        <p><time dateTime={NEARBY_UPDATED}>{reviewed}</time></p>
      </Section>
      <p><a className="underline" href={localeUrl(locale, '/saranda-travel-map')}>
        {{ en: 'Sarandë travel map', sq: 'Harta e Sarandës', it: 'Mappa di Saranda', fr: 'Carte de Saranda', zh: '萨兰达旅行地图' }[locale]}
      </a></p>
      <nav aria-label={ui.languages} className="flex flex-wrap gap-4 text-sm">
        <a className="underline" href={home}>{ui.home}</a>
        {publishedLocales(topic.slug).map((language) => (
          <a key={language} className="underline" href={localeUrl(language, `/${topic.slug}`)} hrefLang={language} lang={language} aria-current={language === locale ? 'page' : undefined}>
            {languageNames[language]}
          </a>
        ))}
      </nav>
    </article>
  );
}

export { labels as NEARBY_GUIDE_LABELS };
