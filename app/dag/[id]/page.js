import Link from 'next/link';
import { notFound } from 'next/navigation';
import { SPOTS, DAYS_DATA, CAT_COLORS, TOKENS, unsplashUrl } from '../../../lib/data';

const { bg, surface, card, border, white, muted, red, yellow } = TOKENS;

export async function generateStaticParams() {
  return DAYS_DATA.map(d => ({ id: String(d.id) }));
}

export async function generateMetadata({ params }) {
  const day = DAYS_DATA.find(d => d.id === Number(params.id));
  if (!day) return {};
  return { title: `${day.label} ${day.date} — Madrid 2026`, description: day.desc };
}

export default function DagPage({ params }) {
  const day = DAYS_DATA.find(d => d.id === Number(params.id));
  if (!day) notFound();

  const daySpots = SPOTS.filter(s => day.spotSlugs.includes(s.slug));
  const prevDay = DAYS_DATA.find(d => d.id === day.id - 1);
  const nextDay = DAYS_DATA.find(d => d.id === day.id + 1);

  return (
    <div style={{ background: bg, color: white, fontFamily: 'var(--font-body)', minHeight: '100vh' }}>

      {/* NAV */}
      <nav style={{ position: 'sticky', top: 0, zIndex: 100, background: 'rgba(14,14,14,0.94)', backdropFilter: 'blur(16px)', borderBottom: `1px solid ${border}`, padding: '0 24px' }}>
        <div style={{ maxWidth: 900, margin: '0 auto', display: 'flex', alignItems: 'center', height: 56, gap: 8 }}>
          <Link href="/" className="back-btn" style={{ fontFamily: 'var(--font-mono)', fontSize: 11, color: muted, letterSpacing: '0.1em', display: 'flex', alignItems: 'center', gap: 8 }}>← HJEM</Link>
          <span style={{ color: border }}>|</span>
          <div style={{ display: 'flex', gap: 4, overflowX: 'auto' }}>
            {DAYS_DATA.map(d => (
              <Link key={d.id} href={`/dag/${d.id}`} style={{ padding: '4px 12px', fontFamily: 'var(--font-mono)', fontSize: 10, color: d.id === day.id ? white : muted, letterSpacing: '0.1em', background: d.id === day.id ? 'rgba(255,77,77,0.15)' : 'none', border: `1px solid ${d.id === day.id ? red : 'transparent'}`, borderRadius: 2, whiteSpace: 'nowrap', transition: 'all 0.2s' }}>
                {d.shortLabel}
              </Link>
            ))}
          </div>
        </div>
      </nav>

      {/* HERO */}
      <section style={{ position: 'relative', padding: '60px 24px 48px', background: `radial-gradient(ellipse 70% 60% at 30% 0%, ${day.color}22 0%, transparent 60%), ${bg}`, overflow: 'hidden' }}>
        <div className="scanlines" />
        <div style={{ maxWidth: 900, margin: '0 auto', position: 'relative', zIndex: 1 }}>
          <div style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(120px,20vw,200px)', lineHeight: 0.85, color: 'rgba(255,255,255,0.03)', position: 'absolute', right: -10, top: -20, pointerEvents: 'none' }}>0{day.id}</div>
          <div style={{ fontFamily: 'var(--font-mono)', fontSize: 11, color: day.color, letterSpacing: '0.2em', textTransform: 'uppercase', marginBottom: 12, display: 'flex', alignItems: 'center', gap: 10 }}>
            <span style={{ width: 28, height: 1, background: day.color, display: 'inline-block' }} />
            DAG {day.id} AV {DAYS_DATA.length}
          </div>
          <h1 style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(56px,12vw,110px)', lineHeight: 0.88 }}>
            {day.titleLine1}<br /><span style={{ color: day.color }}>{day.titleLine2}</span>
          </h1>
          <p style={{ fontFamily: 'var(--font-mono)', fontSize: 12, color: muted, letterSpacing: '0.12em', marginTop: 12 }}>{day.label.toUpperCase()} · {day.date} · MADRID</p>
          <p style={{ fontSize: 15, color: 'rgba(240,237,232,0.55)', marginTop: 16, fontWeight: 300, maxWidth: 540, lineHeight: 1.7 }}>{day.desc}</p>
        </div>
      </section>

      {/* TIMELINE */}
      <div style={{ maxWidth: 900, margin: '0 auto', padding: '48px 24px' }}>
        <div style={{ fontFamily: 'var(--font-mono)', fontSize: 10, color: red, letterSpacing: '0.25em', textTransform: 'uppercase', marginBottom: 6, display: 'flex', alignItems: 'center', gap: 12 }}>
          Program <span style={{ flex: 1, height: 1, background: border, display: 'inline-block', maxWidth: 100 }} />
        </div>
        <h2 style={{ fontFamily: 'var(--font-display)', fontSize: 48, lineHeight: 0.92, marginBottom: 40 }}>FULL<br /><span style={{ color: day.color }}>DAGSPROGRAM</span></h2>

        <div style={{ position: 'relative' }}>
          {/* Timeline line */}
          <div style={{ position: 'absolute', left: 20, top: 0, bottom: 0, width: 1, background: border }} />

          <div style={{ display: 'flex', flexDirection: 'column', gap: 0 }}>
            {daySpots.map((spot, i) => {
              const tc = CAT_COLORS[spot.cat] || muted;
              return (
                <div key={i} style={{ display: 'flex', gap: 0, marginBottom: 32 }}>
                  {/* Timeline dot */}
                  <div style={{ flexShrink: 0, width: 41, display: 'flex', justifyContent: 'center', paddingTop: 20 }}>
                    <div style={{ width: 12, height: 12, borderRadius: '50%', background: tc, border: `2px solid ${bg}`, boxShadow: `0 0 0 2px ${tc}33` }} />
                  </div>
                  {/* Card */}
                  <Link href={`/spot/${spot.slug}`} className="spot-card" style={{ flex: 1, background: card, border: `1px solid ${border}`, borderRadius: 4, overflow: 'hidden', display: 'block', borderLeft: `3px solid ${tc}` }}>
                    {/* Image strip */}
                    <div style={{ height: 160, overflow: 'hidden', position: 'relative' }}>
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img src={unsplashUrl(spot.unsplashQuery, 900, 320, i + 10)} alt={spot.name} style={{ width: '100%', height: '100%', objectFit: 'cover', filter: 'saturate(0.65) brightness(0.55)' }} />
                      <div style={{ position: 'absolute', inset: 0, background: `linear-gradient(to right, rgba(0,0,0,0.6), transparent)` }} />
                      <div style={{ position: 'absolute', top: 16, left: 20 }}>
                        <span style={{ fontFamily: 'var(--font-mono)', fontSize: 9, letterSpacing: '0.2em', textTransform: 'uppercase', color: tc, background: 'rgba(0,0,0,0.8)', padding: '3px 8px', borderRadius: 2, border: `1px solid ${tc}` }}>{spot.cat}</span>
                      </div>
                      <div style={{ position: 'absolute', bottom: 16, right: 16, fontSize: 32 }}>{spot.emoji}</div>
                    </div>
                    <div style={{ padding: '20px 24px' }}>
                      <div style={{ fontFamily: 'var(--font-display)', fontSize: 36, lineHeight: 0.92, marginBottom: 8 }}>{spot.name}</div>
                      <p style={{ fontSize: 14, color: 'rgba(240,237,232,0.55)', lineHeight: 1.6, fontWeight: 300, marginBottom: 16 }}>{spot.desc}</p>
                      <div style={{ display: 'flex', gap: 20, flexWrap: 'wrap' }}>
                        <div>
                          <div style={{ fontFamily: 'var(--font-mono)', fontSize: 9, color: muted, letterSpacing: '0.15em', textTransform: 'uppercase', marginBottom: 3 }}>Adresse</div>
                          <div style={{ fontSize: 12, color: 'rgba(240,237,232,0.6)' }}>{spot.address}</div>
                        </div>
                        <div>
                          <div style={{ fontFamily: 'var(--font-mono)', fontSize: 9, color: muted, letterSpacing: '0.15em', textTransform: 'uppercase', marginBottom: 3 }}>Pris</div>
                          <div style={{ fontSize: 12, color: 'rgba(240,237,232,0.6)' }}>{spot.price}</div>
                        </div>
                      </div>
                      <div style={{ marginTop: 16, fontFamily: 'var(--font-mono)', fontSize: 11, color: red, letterSpacing: '0.08em' }}>Se mer info →</div>
                    </div>
                  </Link>
                </div>
              );
            })}

            {day.freeItems.map((item, i) => (
              <div key={`free-${i}`} style={{ display: 'flex', gap: 0, marginBottom: 32 }}>
                <div style={{ flexShrink: 0, width: 41, display: 'flex', justifyContent: 'center', paddingTop: 20 }}>
                  <div style={{ width: 12, height: 12, borderRadius: '50%', background: muted, border: `2px solid ${bg}`, boxShadow: `0 0 0 2px ${muted}33` }} />
                </div>
                <div style={{ flex: 1, background: card, border: `1px solid ${border}`, borderRadius: 4, padding: '20px 24px', borderLeft: `3px solid ${muted}` }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 10 }}>
                    <span style={{ fontFamily: 'var(--font-mono)', fontSize: 10, color: muted, letterSpacing: '0.1em' }}>{item.time}</span>
                    <span style={{ fontSize: 24 }}>{item.emoji}</span>
                  </div>
                  <div style={{ fontFamily: 'var(--font-display)', fontSize: 32, lineHeight: 0.93, marginBottom: 8 }}>{item.name}</div>
                  <p style={{ fontSize: 14, color: 'rgba(240,237,232,0.5)', lineHeight: 1.6, fontWeight: 300 }}>{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* PREV / NEXT */}
        <div style={{ display: 'flex', gap: 12, marginTop: 48, paddingTop: 40, borderTop: `1px solid ${border}` }}>
          {prevDay ? (
            <Link href={`/dag/${prevDay.id}`} style={{ flex: 1, background: card, border: `1px solid ${border}`, borderRadius: 4, padding: '16px 20px', display: 'block', transition: 'border-color 0.2s' }} className="nav-link">
              <div style={{ fontFamily: 'var(--font-mono)', fontSize: 9, color: muted, letterSpacing: '0.15em', textTransform: 'uppercase', marginBottom: 6 }}>← Forrige dag</div>
              <div style={{ fontFamily: 'var(--font-display)', fontSize: 24 }}>{prevDay.label}</div>
              <div style={{ fontFamily: 'var(--font-mono)', fontSize: 10, color: muted }}>{prevDay.date}</div>
            </Link>
          ) : <div style={{ flex: 1 }} />}

          {nextDay ? (
            <Link href={`/dag/${nextDay.id}`} style={{ flex: 1, background: card, border: `1px solid ${border}`, borderRadius: 4, padding: '16px 20px', textAlign: 'right', display: 'block', transition: 'border-color 0.2s' }} className="nav-link">
              <div style={{ fontFamily: 'var(--font-mono)', fontSize: 9, color: muted, letterSpacing: '0.15em', textTransform: 'uppercase', marginBottom: 6 }}>Neste dag →</div>
              <div style={{ fontFamily: 'var(--font-display)', fontSize: 24 }}>{nextDay.label}</div>
              <div style={{ fontFamily: 'var(--font-mono)', fontSize: 10, color: muted }}>{nextDay.date}</div>
            </Link>
          ) : <div style={{ flex: 1 }} />}
        </div>
      </div>

      <footer style={{ padding: '32px 24px 48px', textAlign: 'center', borderTop: `1px solid ${border}` }}>
        <Link href="/" style={{ fontFamily: 'var(--font-mono)', fontSize: 10, color: muted, letterSpacing: '0.15em' }} className="nav-link">← Tilbake til oversikten</Link>
      </footer>
    </div>
  );
}
