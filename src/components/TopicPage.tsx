import Image from 'next/image';
import { getNearbyPlace } from '@/data/topics/places';
import JsonLd from './JsonLd';
import {
  breadcrumbSchema,
  faqSchema,
  localeUrl,
  MAPS_URL,
  SOURCES,
  webPageSchema,
} from '@/lib/site';
import type { Locale } from '@/lib/site';
import {
  getTopicContent,
  groupLabel,
  publishedLocales,
  relatedTopics,
  topicUi,
  HUB_PATH,
  type Topic,
  type TopicTranslation,
} from '@/data/topics';

type Props = {
  topic: Topic;
  content: TopicTranslation;
  locale: Locale;
};

export default function TopicPage({ topic, content, locale }: Props) {
  const ui = topicUi(locale);
  const path = `/${topic.slug}`;
  const url = localeUrl(locale, path);
  const homeUrl = localeUrl(locale);
  const hubUrl = localeUrl(locale, HUB_PATH);
  const related = relatedTopics(topic);
  const published = publishedLocales(topic.slug);
  const place = getNearbyPlace(topic.slug);
  const mapUrl = place
    ? `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(place.mapQuery)}`
    : MAPS_URL;
  const isAlbanian = locale === 'sq';

  const jsonLd = [
    webPageSchema({ url, name: content.metaTitle, description: content.metaDescription, locale }),
    breadcrumbSchema([
      { name: ui.home, url: homeUrl },
      { name: ui.breadcrumbGuides, url: hubUrl },
      { name: content.h1, url },
    ]),
    faqSchema(content.faqs),
  ];

  return (
    <div className="min-h-screen" style={{ background: 'var(--bg-primary)' }}>
      <JsonLd data={jsonLd} />

      <header
        className="sticky top-0 z-40"
        style={{ background: 'var(--bg-secondary)', borderBottom: '1px solid var(--border-color)' }}
      >
        <div className="max-w-5xl mx-auto px-4 sm:px-6 h-14 flex items-center justify-between gap-3">
          <a href={homeUrl} className="font-display text-base sm:text-lg font-semibold truncate" style={{ color: 'var(--text-primary)' }}>
            Lëkurësi Castle
          </a>
          <div className="flex items-center gap-3 sm:gap-5 text-sm shrink-0">
            <a href={hubUrl} className="hover:underline" style={{ color: 'var(--accent)' }}>
              {ui.breadcrumbGuides}
            </a>
            <a href={`${homeUrl}#map`} className="hidden sm:inline hover:underline" style={{ color: 'var(--text-secondary)' }}>
              {ui.home}
            </a>
          </div>
        </div>
      </header>

      <main className="max-w-4xl mx-auto px-4 sm:px-6 py-10 sm:py-14">
        <nav aria-label="Breadcrumb" className="text-sm mb-8 flex flex-wrap items-center gap-2" style={{ color: 'var(--text-muted)' }}>
          <a href={homeUrl} className="hover:underline" style={{ color: 'var(--accent)' }}>{ui.home}</a>
          <span aria-hidden="true">/</span>
          <a href={hubUrl} className="hover:underline" style={{ color: 'var(--accent)' }}>{ui.breadcrumbGuides}</a>
          <span aria-hidden="true">/</span>
          <span aria-current="page">{content.h1}</span>
        </nav>

        <article>
          <div className="flex flex-wrap items-center gap-3 mb-5">
            <span
              className="text-xs font-semibold px-3 py-1 rounded-full"
              style={{ background: 'var(--tag-bg)', color: 'var(--tag-text)' }}
            >
              {groupLabel(topic.group, locale)}
            </span>
            <span className="text-xs" style={{ color: 'var(--text-muted)' }}>
              {ui.verified}
            </span>
          </div>

          <h1
            className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold leading-tight mb-5"
            style={{ color: 'var(--text-primary)' }}
          >
            {content.h1}
          </h1>
          <p className="text-lg sm:text-xl leading-relaxed mb-7" style={{ color: 'var(--text-secondary)' }}>
            {content.lead}
          </p>

          <div className="flex flex-wrap gap-3 mb-10">
            <a
              href={mapUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg text-sm font-semibold text-white"
              style={{ background: 'var(--accent)' }}
            >
              {place ? `${ui.mapCta} · ${place.names[locale]}` : ui.mapCta}
            </a>
            <a
              href={hubUrl}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg text-sm font-semibold"
              style={{ background: 'var(--bg-tertiary)', color: 'var(--text-primary)', border: '1px solid var(--border-color)' }}
            >
              {ui.allGuides}
            </a>
          </div>

          {place && (
            <>
              <figure className="mb-8">
                <Image
                  src={place.image.path}
                  alt={place.names[locale]}
                  width={1120}
                  height={place.image.height}
                  unoptimized
                  className="w-full max-h-96 rounded-xl object-cover"
                />
                <figcaption className="mt-2 text-xs" style={{ color: 'var(--text-muted)' }}>
                  <a href={place.image.source} className="underline">{place.image.credit}</a>
                  {' · '}
                  <a className="underline" href={place.image.license === 'CC0 1.0'
                    ? 'https://creativecommons.org/publicdomain/zero/1.0/'
                    : 'https://creativecommons.org/licenses/by-sa/4.0/'}>{place.image.license}</a>
                  {' · '}
                  {isAlbanian ? 'Foto e përshtatur për ueb' : 'Photo adapted for the web'}
                </figcaption>
              </figure>
              <section className="rounded-xl p-6 mb-10" style={{ background: 'var(--bg-secondary)', border: '1px solid var(--border-color)' }} aria-labelledby="place-management">
                <h2 id="place-management" className="font-display text-2xl font-semibold mb-3">
                  {isAlbanian ? `Rreth vendit: ${place.names.sq}` : `About ${place.names.en}`}
                </h2>
                <p className="leading-relaxed mb-3">{isAlbanian ? place.authority.sq : place.authority.en}</p>
                <a href={place.authority.source} className="text-sm underline" style={{ color: 'var(--accent)' }}>
                  {isAlbanian ? 'Burimi për administrimin' : 'Source for site management'}
                </a>
              </section>
            </>
          )}

          {content.sections.map((section, index) => (
            <section key={index} className="mb-10">
              <h2
                className="font-display text-2xl font-semibold mb-4"
                style={{ color: 'var(--text-primary)' }}
              >
                {section.heading}
              </h2>
              {section.paragraphs?.map((paragraph, pIndex) => (
                <p key={pIndex} className="leading-relaxed mb-4" style={{ color: 'var(--text-secondary)' }}>
                  {paragraph}
                </p>
              ))}
              {section.steps && (
                <ol className="list-decimal pl-5 space-y-2 leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
                  {section.steps.map((step) => <li key={step}>{step}</li>)}
                </ol>
              )}
              {section.bullets && section.bullets.length > 0 && (
                <ul className="space-y-2 mb-2">
                  {section.bullets.map((bullet, bIndex) => (
                    <li key={bIndex} className="flex gap-3 leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
                      <span aria-hidden="true" style={{ color: 'var(--accent)' }}>•</span>
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>
              )}
            </section>
          ))}

          <section className="mb-12" id="faq">
            <h2 className="font-display text-2xl font-semibold mb-5" style={{ color: 'var(--text-primary)' }}>
              {ui.faqTitle}
            </h2>
            <div className="space-y-3">
              {content.faqs.map((faq, index) => (
                <details
                  key={index}
                  className="rounded-xl p-5"
                  style={{ background: 'var(--bg-tertiary)', border: '1px solid var(--border-color)' }}
                >
                  <summary className="font-semibold cursor-pointer" style={{ color: 'var(--text-primary)' }}>
                    {faq.q}
                  </summary>
                  <p className="mt-3 leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
                    {faq.a}
                  </p>
                </details>
              ))}
            </div>
          </section>
        </article>

        {related.length > 0 && (
          <section className="mb-12">
            <h2 className="font-display text-2xl font-semibold mb-5" style={{ color: 'var(--text-primary)' }}>
              {ui.relatedTitle}
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {related.map((item) => {
                const itemLocales = publishedLocales(item.slug);
                const itemLocale: Locale = itemLocales.includes(locale) ? locale : 'en';
                const itemContent = getTopicContent(item.slug, itemLocale) ?? item.en;
                return (
                  <a
                    key={item.slug}
                    href={localeUrl(itemLocale, `/${item.slug}`)}
                    hrefLang={itemLocale}
                    lang={itemLocale !== locale ? itemLocale : undefined}
                    className="block rounded-xl p-5 transition-colors"
                    style={{ background: 'var(--bg-secondary)', border: '1px solid var(--border-color)' }}
                  >
                    <h3 className="font-display text-lg font-semibold mb-2" style={{ color: 'var(--text-primary)' }}>
                      {itemContent.cardTitle}{itemLocale !== locale && isAlbanian ? ' (anglisht)' : ''}
                    </h3>
                    <p className="text-sm leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
                      {itemContent.cardText}
                    </p>
                  </a>
                );
              })}
            </div>
          </section>
        )}

        {place && (
          <section className="mb-12" aria-labelledby="place-map">
            <h2 id="place-map" className="font-display text-2xl font-semibold mb-3">
              {isAlbanian ? 'Vendndodhja dhe harta' : 'Location and map'}
            </h2>
            <a href={mapUrl} target="_blank" rel="noopener noreferrer" className="underline" style={{ color: 'var(--accent)' }}>
              {place.names[locale]} · {ui.mapCta}
            </a>
          </section>
        )}

        <section className="mb-12">
          <h2 className="font-display text-2xl font-semibold mb-4" style={{ color: 'var(--text-primary)' }}>
            {ui.sourcesTitle}
          </h2>
          <ul className="space-y-2 mb-5">
            {topic.sources.map((key) => {
              const source = SOURCES[key as keyof typeof SOURCES];
              if (!source) return null;
              return (
                <li key={key}>
                  <a
                    href={source.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm hover:underline"
                    style={{ color: 'var(--accent)' }}
                  >
                    {source.label}
                  </a>
                </li>
              );
            })}
          </ul>
          <p className="text-xs" style={{ color: 'var(--text-muted)' }}>{ui.verified}</p>
        </section>

        <div
          className="rounded-xl p-5 mb-8"
          style={{ background: 'var(--bg-tertiary)', border: '1px solid var(--border-color)' }}
        >
          <p className="text-sm leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
            {ui.disclaimer}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-4 text-sm">
          <a href={homeUrl} className="hover:underline" style={{ color: 'var(--accent)' }}>
            {ui.backHome}
          </a>
          <a href={hubUrl} className="hover:underline" style={{ color: 'var(--accent)' }}>
            {ui.allGuides}
          </a>
          {published.length > 1 && (
            <span className="text-xs" style={{ color: 'var(--text-muted)' }}>
              {ui.languageLabel}:{' '}
              {published.map((loc, index) => (
                <span key={loc}>
                  {index > 0 && ', '}
                  <a href={localeUrl(loc, path)} className="hover:underline" style={{ color: 'var(--accent)' }}>
                    {loc === 'en' ? 'English' : 'Shqip'}
                  </a>
                </span>
              ))}
            </span>
          )}
        </div>
      </main>

      <footer
        className="py-8 px-4 sm:px-6 text-center text-xs leading-relaxed"
        style={{ background: 'var(--bg-tertiary)', borderTop: '1px solid var(--border-color)', color: 'var(--text-muted)' }}
      >
        <div className="max-w-3xl mx-auto">
          <p>{ui.disclaimer}</p>
          <p className="mt-3">{ui.verified}</p>
        </div>
      </footer>
    </div>
  );
}
