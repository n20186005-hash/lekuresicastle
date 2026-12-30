import { HTML_LANG, isLocale, localeUrl, locales, sharedPathLanguages } from '@/lib/site';
import copy from './copy.json';

const privacyTitles = {
  "en": "Privacy Policy",
  "sq": "Politika e Privatësisë",
  "it": "Informativa sulla Privacy",
  "fr": "Politique de confidentialité",
  "zh": "隐私政策"
};
const path = '/saranda-travel-map';
const colors = ['#993823','#146742','#175aa0','#752b86','#815303'];
const durations = ['2–3','4–6','6–9','1–2','3–5'];
// Transfer allowance followed by time at the stop, in minutes.
const budgets = [
  ['0 → 15–20','5–10 → 25–35','10–25 → 35–50'],
  ['45–75 → 15–20','25–40 → 10–15','15–25 → 10–15'],
  ['10–25 → 25–40','35–60 → 120–160','10–25 → 75–120'],
  ['0 → 10–15','5–10 → 15–25','2–5 → 15–25'],
  ['20–35 → 15–20','10–20 → 60–90','15–30 → 20–30'],
];
const promenade = '/nearby/saranda-promenade';
const park = '/nearby/butrint-national-park';
const links = [
  ['https://akt.gov.al/en/site-arkeologjike/sinagoga-e-sarandes/', promenade, '/'],
  [park,park,park],
  ['/',park,'/nearby/ksamil'],
  [promenade,promenade,'https://www.visitsaranda.net/see/saranda-beach/'],
  ['https://www.visitsaranda.net/see/phoenice-archaeological-park/',
   'https://drtkvlore.com/en/parku-arkeologjik-finiq/',
   'https://www.visitsaranda.net/see/st-nicholas-monastery-church/'],
];
const tour = 'https://www.viator.com/tours/Saranda/Atlas-Tours-Kalaja-Lekursit-Ksamil-Butrint/d50197-5488108P3?pid=P00339361&amp;mcid=42383&amp;medium=link&amp;campaign=lekuresicastle-com';

// A standalone document avoids loading the analytics scripts in the locale layout.
export async function GET(_request: Request, { params }: { params: Promise<{locale: string}> }) {
  const {locale} = await params;
  if (!isLocale(locale)) return new Response(null, {status: 404});
  const c = copy[locale];
  const url = localeUrl(locale, path);
  const languages = sharedPathLanguages(path);
  const letters = 'ABCDE';
  const html = `<!doctype html>
<html lang="${HTML_LANG[locale]}"><head>
<meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<meta name="google-adsense-account" content="ca-pub-9279583389810634" />
<template data-adsense-disabled=""><script async src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-9279583389810634" crossorigin="anonymous"></script></template>
<title>${c.title}</title><meta name="description" content="${c.description}">
<link rel="canonical" href="${url}">
${Object.entries(languages).map(([lang,href])=>`<link rel="alternate" hreflang="${lang}" href="${href}">`).join('\n')}
<style>
*{box-sizing:border-box}body{margin:auto;padding:1rem;max-width:68rem;background:#faf8f1;color:#173637;font:1.06rem/1.6 system-ui,sans-serif;overflow-wrap:anywhere}
a{color:#075454;text-underline-offset:.2em}a:focus-visible{outline:4px solid #ad4519;outline-offset:4px}
nav,footer{display:flex;flex-wrap:wrap;gap:1rem}nav a,footer a{padding:.5rem 0}
h1,h2{font-family:Georgia,serif;line-height:1.15}h1{font-size:clamp(2rem,5vw,3.8rem)}
main{display:grid;gap:2rem}figure{margin:0}img{display:block;width:100%;height:auto;border-radius:1rem}
figcaption,small{font-size:.93rem}section{padding:1rem 0;border-top:4px solid var(--tone,#173637)}
ol{padding:0;list-style:none}li{padding:1rem;background:white;margin:.6rem 0;border-radius:.6rem}
li p{margin:.4rem 0}small{display:block}aside{background:#e1efec;padding:1rem;border-radius:.6rem}
.book{display:flex;align-items:center;justify-content:center;min-height:64px;width:100%;text-align:center;padding:.7rem;background:#073b3c;color:white;font-weight:bold;border-radius:.5rem}
.key{display:block;color:var(--tone);padding:.45rem 0;font-weight:bold}
@media(min-width:49rem){main{grid-template-columns:40% 1fr}figure{position:sticky;top:1rem;align-self:start}figure img{max-height:72vh;object-fit:contain}}
</style></head><body>
<nav><a href="${localeUrl(locale)}">${c.home}</a>${locales.map(l=>`<a href="${localeUrl(l,path)}" hreflang="${HTML_LANG[l]}" aria-current="${locale===l?'page':'false'}">${l.toUpperCase()}</a>`).join('')}</nav>
<h1>${c.title}</h1><p>${c.intro}</p>
<main><figure><img width="420" height="500" src="/saranda-travel-map.svg" alt="${c.title}"><figcaption>${c.caption}</figcaption></figure>
<div><nav aria-label="${c.routes}" style="display:block">
${c.trips.map((t,i)=>`<a class="key" style="--tone:${colors[i]}" href="#${letters[i]}">${letters[i]} · ${t.name} · ${durations[i]} ${c.h}</a>`).join('')}
</nav>
<h2>${c.tips[0]}</h2><p>${c.tips[1]}</p>
${c.trips.map((t,i)=>`<section id="${letters[i]}" style="--tone:${colors[i]}">
<h2>${letters[i]} · ${t.name}</h2><p>${t.plan}</p>
<ol>${t.stops.map(([name,note],j)=>{
  const target = links[i][j];
  const href = target.startsWith('/') ? localeUrl(locale,target==='/'?'':target) : target;
  return `<li><strong>${letters[i]}${j+1} · <a href="${href}">${name}</a></strong>
  <small>${budgets[i][j]} ${c.min}</small><p>${note}</p></li>`;
}).join('')}</ol>
${i===2?`<aside>${c.offer}<p>${c.disclosure}</p><a class="book" rel="sponsored noopener noreferrer" href="${tour}">${c.book}</a></aside>`:''}
</section>`).join('')}
<section><h2>${c.faq}</h2>${c.questions.map(([q,a])=>`<h3>${q}</h3><p>${a}</p>`).join('')}</section>
<h2>${c.sources} · 2026</h2>
<footer>
<a href="https://butrint.al/en/visitor-information/">Sarandë → Ksamil → Butrint</a>
<a href="https://butrint.al/wp-content/uploads/2026/07/ButrintGuide-EN.pdf">Butrint · PDF</a>
<a href="https://albanianhorizons.com/things-to-do/lekuresi-castle/">Lëkurësi</a>
<a href="https://www.gov.uk/foreign-travel-advice/albania/getting-help">112</a>
<a href="${localeUrl(locale, '/privacy-policy')}">${privacyTitles[locale]}</a>
<a href="https://www.viator.com/support/privacyPolicy">Viator · ${privacyTitles[locale]}</a>
</footer></div></main></body></html>`;
  return new Response(html, {headers:{'Content-Type':'text/html; charset=utf-8'}});
}
