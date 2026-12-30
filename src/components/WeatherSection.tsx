import { useTranslations } from 'next-intl';

export default function WeatherSection() {
  const t = useTranslations('weather');

  return (
    <section className="section-padding" style={{ background: 'var(--bg-tertiary)' }}>
      <div className="max-w-6xl mx-auto">
        <h2
          className="font-display text-3xl sm:text-4xl font-semibold mb-6"
          style={{ color: 'var(--text-primary)' }}
        >
          {t('title')}
        </h2>
        <div className="w-12 h-0.5 mb-3" style={{ background: 'var(--accent)' }} />
        <p className="mb-8" style={{ color: 'var(--text-secondary)' }}>
          {t('subtitle')}
        </p>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 mb-4">
          <div
            className="lg:col-span-2 rounded-xl p-6"
            style={{ background: 'var(--bg-primary)', border: '1px solid var(--border-color)' }}
          >
            <a
              className="inline-flex min-h-12 items-center font-semibold underline underline-offset-4"
              style={{ color: 'var(--text-primary)' }}
              href="https://www.geo.edu.al/MonitoringForecast/Hydrologic_Meteorological_Forecast/Bulletin_on_Natural_Hazards/"
              rel="noreferrer"
            >
              {t('bulletin')}
            </a>
            <p className="text-sm mt-3" style={{ color: 'var(--text-secondary)' }}>
              {t('external')}
            </p>
          </div>
          <div
            className="rounded-xl p-6 flex flex-col justify-between"
            style={{ background: 'var(--bg-primary)', border: '1px solid var(--accent)' }}
          >
            <p className="text-xs uppercase font-semibold mb-1" style={{ color: 'var(--text-muted)' }}>
              {t('sunset')}
            </p>
            <p className="text-sm" style={{ color: 'var(--text-secondary)' }}>
              {t('sunsetTip')}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
