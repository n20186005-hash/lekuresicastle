import { publishedLocales } from '@/data/topics';
import { NEARBY_PLACES } from '@/data/topics/places';
import { localeUrl, type Locale } from '@/lib/site';

const headings = {
  en: ['Explore nearby', 'English guide'],
  sq: ['Eksploroni përreth', 'Udhëzues në anglisht'],
  zh: ['周边游览', '英文指南'],
  it: ['Esplora i dintorni', 'Guida in inglese'],
  fr: ['Découvrir les environs', 'Guide en anglais'],
} satisfies Record<Locale, [string, string]>;

export default function NearbyPlaces({ locale }: { locale: Locale }) {
  const [heading, englishLabel] = headings[locale];

  return (
    <section id="nearby" aria-labelledby="nearby-title" className="py-16 px-4 sm:px-6 scroll-mt-16" style={{ background: 'var(--bg-secondary)' }}>
      <div className="max-w-5xl mx-auto">
        <h2 id="nearby-title" className="font-display text-3xl sm:text-4xl font-semibold mb-5" style={{ color: 'var(--text-primary)' }}>
          {heading}
        </h2>
        <ul className="grid gap-3 sm:grid-cols-2">
          {NEARBY_PLACES.map((place) => {
            const guideLocale = publishedLocales(place.slug).includes(locale) ? locale : 'en';
            return (
              <li key={place.slug}>
                <a
                  href={localeUrl(guideLocale, `/${place.slug}`)}
                  hrefLang={guideLocale}
                  className="flex h-full flex-wrap items-baseline justify-between gap-2 rounded-xl p-5 hover:underline"
                  style={{ background: 'var(--bg-tertiary)', color: 'var(--text-primary)', border: '1px solid var(--border-color)' }}
                >
                  <span className="font-semibold">{place.names[locale]}</span>
                  {guideLocale !== locale && <span className="text-sm" style={{ color: 'var(--text-secondary)' }}>{englishLabel}</span>}
                </a>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
