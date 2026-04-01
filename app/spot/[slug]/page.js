import Link from 'next/link';
import { notFound } from 'next/navigation';
import { SPOTS, CAT_COLORS, TOKENS, unsplashUrl } from '../../../lib/data';

const { bg, surface, card, border, white, muted, red, yellow } = TOKENS;

export async function generateStaticParams() {
  return SPOTS.map(s => ({ slug: s.slug }));
}

export async function generateMetadata({ params }) {
  const spot = SPOTS.find(s => s.slug === params.slug);
  if (!spot) return {};
  return { title: `${spot.name} — Madrid 2026`, description: spot.tagline };
}

export default function SpotPage({ params }) {
  const spot = SPOTS.find(s => s.slug === params.slug);
  if (!spot) notFound();

  const tc = CAT_COLORS[spot.cat] || muted;
  const relatedSpots = SPOTS.filter(s => s.slug !== spot.slug && (s.cat === spot.cat || s.days.some(d => spot.days.includes(d)))).slice(0, 3);

  // Multiple image variants for gallery
  const images = [
    unsplashUrl(spot.unsplashQuery, 1200, 675, 1),
    unsplashUrl(spot.unsplashQuery, 800, 600, 2),
    unsplashUrl(spot.unsplashQuery, 800, 600, 3),
    unsplashUrl(spot.unsplashQuery, 800, 600, 4),
    unsplashUrl(spot.unsplashQuery + ' interior', 800, 600, 5),
  ];

  return (
    <div style={{ background: bg, color: white, fontFamily: 'var(--font-body)', minHeight: '100vh' }}>

      {/* NAV */}
      <nav style={{ position: 'sticky', top: 0, zIndex: 100, background: 'rgba(14,14,14,0.94)', backdropFilter: 'blur(16px)', borderBottom: `1px solid ${border}`, padding: '0 24px' }}>
        <div style={{ maxWidth: 900, margin: '0 auto', display: 'flex', alignItems: 'center', height: 56, gap: 16 }}>
          <Link href="/" className="back-btn" style={{ fontFamily: 'var(--font-mono)', fontSize: 11, color: muted, letterSpacing: '0.1em', display: 'flex', alignItems: 'center', gap: 8 }}>
            ← HJEM
          </Link>
          <span style={{ color: border }}>|</span>
          <span style={{ fontFamily: 'var(--font-mono)', fontSize: 10, color: muted, letterSpacing: '0.1em', textTransform: 'uppercase' }}>{spot.area}</span>
          <span style={{ marginLeft: 'auto', fontFamily: 'var(--font-mono)', fontSize: 9, letterSpacing: '0.2em', textTransform: 'uppercase', color: tc, background: 'rgba(255,255,255,0.04)', padding: '3px 10px', borderRadius: 2, border: `1px solid ${tc}` }}>{spot.cat}</span>
        </div>
      </nav>

      {/* HERO IMAGE */}
      <div style={{ position: 'relative', height: '55vh', overflow: 'hidden', background: '#111' }}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={images[0]} alt={spot.name} style={{ width: '100%', height: '100%', objectFit: 'cover', filter: 'saturate(0.6) brightness(0.5)' }} />
        <div style={{ position: 'absolute', inset: 0, background: `linear-gradient(to top, ${bg} 0%, rgba(14,14,14,0.3) 60%, transparent 100%)` }} />
        <div style={{ position: 'absolute', bottom: 0, left: 0, right: 0, padding: '32px 24px' }}>
          <div style={{ maxWidth: 900, margin: '0 auto' }}>
            <div style={{ fontFamily: 'var(--font-mono)', fontSize: 10, color: tc, letterSpacing: '0.2em', textTransform: 'uppercase', marginBottom: 8 }}>[{spot.cat}] — {spot.area}</div>
            <h1 style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(48px,10vw,96px)', lineHeight: 0.88, marginBottom: 12 }}>{spot.name}</h1>
            <p style={{ fontFamily: 'var(--font-mono)', fontSize: 13, color: 'rgba(240,237,232,0.6)', letterSpacing: '0.05em' }}>{spot.tagline}</p>
          </div>
        </div>
      </div>

      {/* CONTENT */}
      <div style={{ maxWidth: 900, margin: '0 auto', padding: '40px 24px' }}>

        {/* META STRIP */}
        <div style={{ display: 'flex', gap: 1, marginBottom: 40, background: border, borderRadius: 4, overflow: 'hidden', flexWrap: 'wrap' }}>
          {[
            ['📍', 'Adresse', spot.address],
            ['🕐', 'Åpningstider', spot.hours],
            ['💸', 'Pris', spot.price],
          ].map(([icon, label, value], i) => (
            <div key={i} style={{ flex: '1 1 200px', background: surface, padding: '16px 20px' }}>
              <div style={{ fontFamily: 'var(--font-mono)', fontSize: 9, color: muted, letterSpacing: '0.15em', textTransform: 'uppercase', marginBottom: 4 }}>{icon} {label}</div>
              <div style={{ fontSize: 13, color: white, fontWeight: 500 }}>{value}</div>
            </div>
          ))}
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 340px', gap: 40 }}>

          {/* LEFT */}
          <div>
            {/* DESCRIPTION */}
            <div style={{ marginBottom: 40 }}>
              <Label>Om stedet</Label>
              <p style={{ fontSize: 15, color: 'rgba(240,237,232,0.7)', lineHeight: 1.75, fontWeight: 300 }}>{spot.desc}</p>
            </div>

            {/* TIPS */}
            <div style={{ marginBottom: 40 }}>
              <Label>Insider tips</Label>
              <div style={{ background: card, border: `1px solid ${border}`, borderRadius: 4, overflow: 'hidden' }}>
                {spot.tips.map((tip, i) => (
                  <div key={i} className="tip-item" style={{ padding: '14px 20px', borderBottom: i < spot.tips.length - 1 ? `1px solid ${border}` : 'none', display: 'flex', gap: 12, alignItems: 'flex-start' }}>
                    <span style={{ color: tc, fontSize: 8, marginTop: 6, flexShrink: 0 }}>◉</span>
                    <span style={{ fontSize: 13, color: 'rgba(240,237,232,0.65)', fontWeight: 300, lineHeight: 1.55 }}>{tip}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* MAP LINK */}
            <a href={spot.mapLink} target="_blank" rel="noopener noreferrer" style={{ display: 'inline-flex', alignItems: 'center', gap: 10, background: card, border: `1px solid ${border}`, borderRadius: 4, padding: '14px 20px', fontFamily: 'var(--font-mono)', fontSize: 11, color: white, letterSpacing: '0.1em', transition: 'border-color 0.2s' }} className="nav-link">
              📍 Åpne i Google Maps →
            </a>
          </div>

          {/* RIGHT — IMAGE GALLERY */}
          <div>
            <Label>Bilder</Label>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={images[1]} alt={spot.name} style={{ width: '100%', aspectRatio: '4/3', objectFit: 'cover', borderRadius: 4, filter: 'saturate(0.8) brightness(0.85)', border: `1px solid ${border}` }} />
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8 }}>
                {[2, 3].map(idx => (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img key={idx} src={images[idx]} alt={spot.name} style={{ width: '100%', aspectRatio: '1/1', objectFit: 'cover', borderRadius: 4, filter: 'saturate(0.8) brightness(0.85)', border: `1px solid ${border}` }} />
                ))}
              </div>
            </div>

            {/* DAYS BADGE */}
            <div style={{ marginTop: 20, background: card, border: `1px solid ${border}`, borderRadius: 4, padding: '16px 20px' }}>
              <div style={{ fontFamily: 'var(--font-mono)', fontSize: 9, color: muted, letterSpacing: '0.15em', textTransform: 'uppercase', marginBottom: 10 }}>Plan for dag</div>
              <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
                {spot.days.map(d => (
                  <Link key={d} href={`/dag/${d}`} style={{ background: surface, border: `1px solid ${border}`, borderRadius: 2, padding: '6px 14px', fontFamily: 'var(--font-mono)', fontSize: 10, color: white, letterSpacing: '0.1em', transition: 'border-color 0.2s' }} className="nav-link">
                    Dag {d}
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* RELATED */}
        {relatedSpots.length > 0 && (
          <div style={{ marginTop: 60, paddingTop: 40, borderTop: `1px solid ${border}` }}>
            <Label>Se også</Label>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill,minmax(220px,1fr))', gap: 12, marginTop: 16 }}>
              {relatedSpots.map((s, i) => {
                const stc = CAT_COLORS[s.cat] || muted;
                return (
                  <Link key={i} href={`/spot/${s.slug}`} className="spot-card" style={{ background: card, border: `1px solid ${border}`, borderRadius: 4, padding: '18px 20px', display: 'block', borderLeft: `3px solid ${stc}` }}>
                    <div style={{ fontFamily: 'var(--font-mono)', fontSize: 9, color: stc, letterSpacing: '0.15em', textTransform: 'uppercase', marginBottom: 6 }}>{s.cat}</div>
                    <div style={{ fontFamily: 'var(--font-display)', fontSize: 24, lineHeight: 0.95, marginBottom: 4 }}>{s.name}</div>
                    <div style={{ fontSize: 12, color: 'rgba(240,237,232,0.4)', fontWeight: 300 }}>{s.tagline}</div>
                  </Link>
                );
              })}
            </div>
          </div>
        )}
      </div>

      {/* FOOTER */}
      <footer style={{ padding: '32px 24px 48px', textAlign: 'center', borderTop: `1px solid ${border}`, marginTop: 40 }}>
        <Link href="/" style={{ fontFamily: 'var(--font-mono)', fontSize: 10, color: muted, letterSpacing: '0.15em' }} className="nav-link">← Tilbake til oversikten</Link>
      </footer>
    </div>
  );
}

function Label({ children }) {
  return (
    <div style={{ fontFamily: 'var(--font-mono)', fontSize: 10, color: red, letterSpacing: '0.25em', textTransform: 'uppercase', marginBottom: 14, display: 'flex', alignItems: 'center', gap: 10 }}>
      {children} <span style={{ flex: 1, height: 1, background: border, display: 'inline-block', maxWidth: 80 }} />
    </div>
  );
}
