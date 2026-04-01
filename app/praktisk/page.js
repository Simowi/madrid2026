import Link from 'next/link';
import { TOKENS } from '../../lib/data';

const { bg, surface, card, border, white, muted, red, yellow } = TOKENS;

export const metadata = {
  title: 'Praktisk Info — Madrid 2026',
  description: 'Alt du trenger å vite om transport, penger og tips for Madrid-turen.',
};

const SECTIONS = [
  {
    icon: '✈️',
    title: 'Fly & Transport',
    color: '#6C63FF',
    items: [
      { q: 'Flyplass', a: 'Adolfo Suárez Madrid–Barajas (MAD) — ca. 20 min med t-bane (linje 8) til sentrum.' },
      { q: 'T-bane', a: 'Madrid Metro er rask, billig og enkel. Kjøp et 10-klipp kort (Metrobus) — sparer masse tid og penger.' },
      { q: 'Taxi / Bolt', a: 'Bolt og Cabify fungerer utmerket i Madrid. Billigere enn taxi, ingen kontant nødvendig.' },
      { q: 'Gange', a: 'Malasaña er kompakt — de fleste steder nås til fots på 10–20 minutter.' },
    ]
  },
  {
    icon: '💸',
    title: 'Penger',
    color: yellow,
    items: [
      { q: 'Valuta', a: 'Euro (€). Ikke veksle på flyplassen — bruk Revolut, Wise eller ta ut i minibank.' },
      { q: 'Kort', a: 'Visa og Mastercard aksepteres nesten overalt. Ha litt cash for markeder og små barer.' },
      { q: 'Budsjett', a: 'Madrid er billig for en europeisk storby. Lunsj: €8–15, Middag: €20–35, Øl: €2–4.' },
      { q: 'Tips', a: 'Ikke forventet i Spania, men 5–10% på restaurant er hyggelig. Avrunding er vanlig.' },
    ]
  },
  {
    icon: '🌤️',
    title: 'Vær i Mai',
    color: '#FF8C42',
    items: [
      { q: 'Temperatur', a: 'Typisk 20–26°C på dagtid, kan bli varmere. Kvelder er fine — ta med et lett ytterplagg.' },
      { q: 'Sol', a: 'Madrid er en av Europas solrikeste byer. Solkrem er ikke dumt selv i mai.' },
      { q: 'Klær', a: 'Lette klær på dagtid. For klubber: det folk tror er fancy men egentlig er casual.' },
    ]
  },
  {
    icon: '🗣️',
    title: 'Språk & Kultur',
    color: '#00F5A0',
    items: [
      { q: 'Spansk', a: 'Castellansk spansk. Folk i Malasaña snakker ofte engelsk, spesielt i barer og restauranter.' },
      { q: 'Nyttige fraser', a: '"Una cerveza, por favor" (en øl takk), "La cuenta" (regningen), "¿Dónde está...?" (hvor er...?)' },
      { q: 'Spisetider', a: 'Spanjolene spiser sent. Lunsj 14:00–16:00, middag 21:00–23:00. Still klokken.' },
      { q: 'Siesta', a: 'Noen butikker stenger 14:00–17:00. Bruk det til hvile — det er vakkert.' },
    ]
  },
  {
    icon: '📱',
    title: 'Apps & Nyttig',
    color: '#C4A3FF',
    items: [
      { q: 'Maps', a: 'Google Maps fungerer bra. Last ned Madrid offline på forhånd — sparer data.' },
      { q: 'Transport', a: 'Metro de Madrid-appen for t-bane. Bolt for taxi.' },
      { q: 'Mat', a: 'TheFork (El Tenedor) for bordreservasjon. Google Maps-anmeldelser er pålitelige.' },
      { q: 'Nødsituasjon', a: 'Nødnummer: 112. Politi: 091. Turistpoliti i sentrum hjelper på engelsk.' },
    ]
  },
  {
    icon: '🏨',
    title: 'Malasaña: Basen',
    color: '#FF4D8F',
    items: [
      { q: 'Hvorfor Malasaña?', a: 'Madrids hippeste bydel — street art, uavhengige butikker, de beste barene og et autentisk lokalt liv.' },
      { q: 'Gatene å kjenne', a: 'Calle del Pez, Calle de la Palma, Calle Manuela Malasaña, Plaza del Dos de Mayo.' },
      { q: 'Rundt hjørnet', a: 'Chueca (LGBTQ+-distriktet) og Conde Duque er 5 min unna — mer å utforske.' },
      { q: 'Naboer', a: 'Chamberí (lokal og rolig), Lavapiés (bohemsk og billig), La Latina (tapas og søndagsmarked).' },
    ]
  },
];

export default function PraktiskPage() {
  return (
    <div style={{ background: bg, color: white, fontFamily: 'var(--font-body)', minHeight: '100vh' }}>

      {/* NAV */}
      <nav style={{ position: 'sticky', top: 0, zIndex: 100, background: 'rgba(14,14,14,0.94)', backdropFilter: 'blur(16px)', borderBottom: `1px solid ${border}`, padding: '0 24px' }}>
        <div style={{ maxWidth: 900, margin: '0 auto', display: 'flex', alignItems: 'center', height: 56, gap: 16 }}>
          <Link href="/" className="back-btn" style={{ fontFamily: 'var(--font-mono)', fontSize: 11, color: muted, letterSpacing: '0.1em', display: 'flex', alignItems: 'center', gap: 8 }}>← HJEM</Link>
          <span style={{ color: border }}>|</span>
          <span style={{ fontFamily: 'var(--font-mono)', fontSize: 10, color: muted, letterSpacing: '0.1em' }}>PRAKTISK INFO</span>
        </div>
      </nav>

      {/* HERO */}
      <section style={{ padding: '60px 24px 48px', background: `radial-gradient(ellipse 70% 50% at 20% 0%, rgba(255,204,0,0.12) 0%, transparent 60%), ${bg}`, position: 'relative', overflow: 'hidden' }}>
        <div className="scanlines" />
        <div style={{ maxWidth: 900, margin: '0 auto', position: 'relative', zIndex: 1 }}>
          <div style={{ fontFamily: 'var(--font-mono)', fontSize: 11, color: yellow, letterSpacing: '0.2em', textTransform: 'uppercase', marginBottom: 12, display: 'flex', alignItems: 'center', gap: 12 }}>
            <span style={{ width: 28, height: 1, background: yellow, display: 'inline-block' }} /> Reiseguide
          </div>
          <h1 style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(56px,12vw,110px)', lineHeight: 0.88, marginBottom: 16 }}>
            PRAKTISK<br /><span style={{ color: yellow }}>INFO</span>
          </h1>
          <p style={{ fontSize: 15, color: 'rgba(240,237,232,0.55)', fontWeight: 300, maxWidth: 520, lineHeight: 1.7 }}>
            Alt du trenger å vite før og under turen — transport, penger, kultur og tips fra folk som faktisk har vært der.
          </p>
        </div>
      </section>

      {/* QUICK FACTS */}
      <div style={{ background: surface, borderTop: `1px solid ${border}`, borderBottom: `1px solid ${border}` }}>
        <div style={{ maxWidth: 900, margin: '0 auto', padding: '24px', display: 'flex', overflowX: 'auto', gap: 1, background: border, borderRadius: 0 }}>
          {[
            ['📅', '7–10 MAI', '2026'],
            ['🌡️', '20–26°C', 'Typisk mai'],
            ['💶', 'Euro', 'Valuta'],
            ['🕐', 'UTC+2', 'Tidssone (CEST)'],
            ['✈️', 'MAD', 'Flyplass'],
            ['🗣️', 'Spansk', 'Språk'],
          ].map(([icon, val, label], i) => (
            <div key={i} style={{ flex: '0 0 auto', background: surface, padding: '16px 24px', textAlign: 'center', minWidth: 110 }}>
              <div style={{ fontSize: 20, marginBottom: 4 }}>{icon}</div>
              <div style={{ fontFamily: 'var(--font-display)', fontSize: 22, lineHeight: 1, color: white, marginBottom: 2 }}>{val}</div>
              <div style={{ fontFamily: 'var(--font-mono)', fontSize: 9, color: muted, letterSpacing: '0.12em', textTransform: 'uppercase' }}>{label}</div>
            </div>
          ))}
        </div>
      </div>

      {/* SECTIONS */}
      <div style={{ maxWidth: 900, margin: '0 auto', padding: '48px 24px' }}>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill,minmax(380px,1fr))', gap: 24 }}>
          {SECTIONS.map((sec, si) => (
            <div key={si} style={{ background: card, border: `1px solid ${border}`, borderRadius: 4, overflow: 'hidden' }}>
              <div style={{ padding: '20px 24px 16px', borderBottom: `1px solid ${border}`, display: 'flex', alignItems: 'center', gap: 12 }}>
                <span style={{ fontSize: 24 }}>{sec.icon}</span>
                <div style={{ fontFamily: 'var(--font-display)', fontSize: 26, lineHeight: 1, color: sec.color }}>{sec.title}</div>
              </div>
              <div>
                {sec.items.map((item, ii) => (
                  <div key={ii} style={{ padding: '14px 24px', borderBottom: ii < sec.items.length - 1 ? `1px solid ${border}` : 'none' }}>
                    <div style={{ fontFamily: 'var(--font-mono)', fontSize: 10, color: sec.color, letterSpacing: '0.1em', textTransform: 'uppercase', marginBottom: 4 }}>{item.q}</div>
                    <div style={{ fontSize: 13, color: 'rgba(240,237,232,0.65)', lineHeight: 1.6, fontWeight: 300 }}>{item.a}</div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* EMERGENCY CARD */}
        <div style={{ marginTop: 32, background: 'rgba(255,77,77,0.08)', border: `1px solid rgba(255,77,77,0.3)`, borderRadius: 4, padding: '20px 24px' }}>
          <div style={{ fontFamily: 'var(--font-display)', fontSize: 24, color: red, marginBottom: 8 }}>🚨 Nødnummer</div>
          <div style={{ display: 'flex', gap: 24, flexWrap: 'wrap' }}>
            {[['112', 'Nødsituasjon (EU)'], ['091', 'Spansk politi'], ['061', 'Ambulanse'], ['+47 23 95 00 00', 'Norsk UD-vakt']].map(([num, label]) => (
              <div key={num}>
                <div style={{ fontFamily: 'var(--font-display)', fontSize: 20, color: red }}>{num}</div>
                <div style={{ fontFamily: 'var(--font-mono)', fontSize: 10, color: muted, letterSpacing: '0.1em' }}>{label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <footer style={{ padding: '32px 24px 48px', textAlign: 'center', borderTop: `1px solid ${border}` }}>
        <Link href="/" style={{ fontFamily: 'var(--font-mono)', fontSize: 10, color: muted, letterSpacing: '0.15em' }} className="nav-link">← Tilbake til oversikten</Link>
      </footer>
    </div>
  );
}
