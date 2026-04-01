'use client';
import { useState, useRef, useEffect } from 'react';
import Link from 'next/link';
import { SPOTS, DAYS_DATA, CAT_COLORS, TOKENS, unsplashUrl } from '../lib/data';

const { bg, surface, card, border, white, muted, red, yellow } = TOKENS;

const VIBE_CARDS = [
  { cat: 'FOOD', title: 'Industrial\nGastronomi', sub: 'Sala de Despiece', emoji: '🍖', bg: '#1a0808', slug: 'sala-de-despiece' },
  { cat: 'CULTURE', title: 'San Isidro\nFestival', sub: 'Byens folkefest', emoji: '🎉', bg: '#081a0d', slug: 'san-isidro' },
  { cat: 'TECH', title: 'Robot\nMuseum', sub: 'AI & sci-fi vibes', emoji: '🤖', bg: '#0a0a1a', slug: 'robot-museum' },
  { cat: 'VIBES', title: 'Solnedgang\nMed Øl', sub: 'Templo de Debod', emoji: '🌅', bg: '#1a1200', slug: 'templo-de-debod' },
  { cat: 'PARTY', title: 'Secret\nClub', sub: 'Medias Puri', emoji: '🕺', bg: '#1a0814', slug: 'medias-puri' },
];

const HANGOVER = [
  { rank: '1', name: 'HanSo', desc: 'Australsk brunch. Eggs benny og kaffe som fungerer.', width: 92, emoji: '💥', slug: 'hanso' },
  { rank: '2', name: 'Federal Café', desc: 'Uformell og varm. Smoothies og frokostmenyer.', width: 75, emoji: '✨', slug: 'federal-cafe' },
  { rank: '3', name: 'Carmencita', desc: 'Klassisk taberna. Churros og chocolate.', width: 58, emoji: '🍫', slug: 'carmencita' },
];

function MeterBar({ width }) {
  const [w, setW] = useState(0);
  const ref = useRef();
  useEffect(() => {
    const obs = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) { setTimeout(() => setW(width), 300); obs.disconnect(); }
    }, { threshold: 0.3 });
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, []);
  return (
    <div ref={ref} style={{ height: 3, background: border, borderRadius: 2, marginTop: 8, overflow: 'hidden' }}>
      <div style={{ height: '100%', width: `${w}%`, background: `linear-gradient(90deg,${yellow},${red})`, borderRadius: 2, transition: 'width 1.2s cubic-bezier(0.34,1.56,0.64,1)' }} />
    </div>
  );
}

export default function Home() {
  const [activeDay, setActiveDay] = useState(1);
  const [carouselIdx, setCarouselIdx] = useState(0);
  const carouselRef = useRef();
  const day = DAYS_DATA.find(d => d.id === activeDay);
  const daySpots = SPOTS.filter(s => day.spotSlugs.includes(s.slug));

  const scrollToCard = (i) => {
    const el = carouselRef.current;
    if (!el) return;
    const c = el.querySelector('.vc');
    if (c) el.scrollTo({ left: i * (c.offsetWidth + 12), behavior: 'smooth' });
  };

  useEffect(() => {
    const el = carouselRef.current;
    if (!el) return;
    const fn = () => {
      const c = el.querySelector('.vc');
      if (c) setCarouselIdx(Math.round(el.scrollLeft / (c.offsetWidth + 12)));
    };
    el.addEventListener('scroll', fn, { passive: true });
    return () => el.removeEventListener('scroll', fn);
  }, []);

  return (
    <div style={{ background: bg, color: white, fontFamily: 'var(--font-body)', minHeight: '100vh', overflowX: 'hidden' }}>

      {/* TICKER */}
      <div style={{ overflow: 'hidden', background: red, padding: '9px 0' }}>
        <div style={{ display: 'flex', animation: 'ticker 22s linear infinite', whiteSpace: 'nowrap', fontFamily: 'var(--font-display)' }}>
          {[...Array(2)].map((_, rep) =>
            ['MADRID 2026', '7–10 MAI', 'MALASAÑA', 'SALA DE DESPIECE', 'MEDIAS PURI', 'ROBOT MUSEUM', 'SAN ISIDRO', 'TEMPLO DE DEBOD'].map((item, i) => (
              <span key={`${rep}-${i}`} style={{ fontSize: 15, color: '#fff', letterSpacing: '0.1em', padding: '0 20px', flexShrink: 0 }}>
                {item} <span style={{ opacity: 0.4 }}>✦</span>
              </span>
            ))
          )}
        </div>
      </div>

      {/* HERO */}
      <section style={{ position: 'relative', minHeight: '92vh', display: 'flex', flexDirection: 'column', justifyContent: 'flex-end', padding: '24px 24px 40px', overflow: 'hidden', background: `radial-gradient(ellipse 80% 55% at 50% 0%,rgba(255,77,77,0.18) 0%,transparent 65%),radial-gradient(ellipse 50% 40% at 85% 85%,rgba(255,204,0,0.1) 0%,transparent 60%),${bg}` }}>
        <div className="scanlines" />
        <div style={{ position: 'relative', zIndex: 1 }}>
          <div style={{ fontFamily: 'var(--font-mono)', fontSize: 11, color: yellow, letterSpacing: '0.22em', textTransform: 'uppercase', marginBottom: 14, display: 'flex', alignItems: 'center', gap: 12 }}>
            <span style={{ width: 32, height: 1, background: yellow, display: 'inline-block' }} />
            Buddy Trip · Vol. 01
          </div>
          <h1 style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(80px,18vw,160px)', lineHeight: 0.87, letterSpacing: -2 }}>
            <span style={{ color: red }}>MAD</span><br />
            <span style={{ WebkitTextStroke: `2px ${white}`, color: 'transparent' }}>RID</span><br />
            <span style={{ color: yellow }}>'26</span>
          </h1>
          <p style={{ fontFamily: 'var(--font-mono)', fontSize: 12, color: muted, letterSpacing: '0.14em', marginTop: 18 }}>MADRID, SPANIA — 7–10 MAI 2026</p>
          <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', marginTop: 24 }}>
            {DAYS_DATA.map((d, i) => (
              <span key={i} style={{ background: i === 0 ? red : 'rgba(255,255,255,0.05)', border: `1px solid ${i === 0 ? red : border}`, borderRadius: 2, padding: '6px 14px', fontFamily: 'var(--font-mono)', fontSize: 11, color: white, letterSpacing: '0.1em' }}>
                {d.shortLabel} {d.date}
              </span>
            ))}
          </div>
          <div style={{ marginTop: 32, display: 'flex', gap: 12 }}>
            <Link href="/praktisk" style={{ background: red, color: '#fff', padding: '12px 24px', borderRadius: 2, fontFamily: 'var(--font-mono)', fontSize: 11, letterSpacing: '0.15em', textTransform: 'uppercase', display: 'inline-block' }}>
              Praktisk Info →
            </Link>
          </div>
        </div>
        <div style={{ position: 'absolute', bottom: 32, right: 28, zIndex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 6, opacity: 0.35 }}>
          <span style={{ fontFamily: 'var(--font-mono)', fontSize: 9, letterSpacing: '0.2em', writingMode: 'vertical-rl', textTransform: 'uppercase' }}>Scroll</span>
          <div style={{ width: 1, height: 48, background: `linear-gradient(to bottom,transparent,${white})`, animation: 'scrollPulse 2s ease-in-out infinite' }} />
        </div>
      </section>

      {/* STATS */}
      <div style={{ display: 'flex', overflowX: 'auto', gap: 1, background: border }}>
        {[[4, yellow, 'Dager'], [3, red, 'Netter'], [SPOTS.length, white, 'Spots'], ['∞', yellow, 'Energi'], [1, red, 'Festival']].map(([n, c, l], i) => (
          <div key={i} style={{ flex: '0 0 auto', background: surface, padding: '20px 28px', textAlign: 'center', minWidth: 100 }}>
            <div style={{ fontFamily: 'var(--font-display)', fontSize: 44, lineHeight: 0.9, color: c }}>{n}</div>
            <div style={{ fontFamily: 'var(--font-mono)', fontSize: 9, color: muted, letterSpacing: '0.15em', textTransform: 'uppercase', marginTop: 5 }}>{l}</div>
          </div>
        ))}
      </div>

      {/* VIBE CAROUSEL */}
      <section style={{ padding: '48px 0 32px' }}>
        <SectionLabel>The Vibe</SectionLabel>
        <SectionTitle>HVA<br />VENTER?</SectionTitle>
        <div ref={carouselRef} style={{ display: 'flex', gap: 12, padding: '0 24px', overflowX: 'auto', scrollSnapType: 'x mandatory' }}>
          {VIBE_CARDS.map((c, i) => (
            <Link key={i} href={`/spot/${c.slug}`} className="vc" style={{ flex: '0 0 300px', aspectRatio: '3/4', scrollSnapAlign: 'start', borderRadius: 4, overflow: 'hidden', position: 'relative', background: c.bg, border: `1px solid ${border}`, display: 'block', transition: 'transform 0.2s' }}>
              <div style={{ position: 'absolute', fontSize: 120, opacity: 0.08, top: '50%', left: '50%', transform: 'translate(-50%,-50%)', userSelect: 'none' }}>{c.emoji}</div>
              <div style={{ position: 'absolute', bottom: 0, left: 0, right: 0, padding: 24, background: 'linear-gradient(to top,rgba(0,0,0,0.96),transparent)' }}>
                <div style={{ fontFamily: 'var(--font-mono)', fontSize: 9, letterSpacing: '0.2em', color: yellow, textTransform: 'uppercase', marginBottom: 6 }}>[{c.cat}]</div>
                <div style={{ fontFamily: 'var(--font-display)', fontSize: 32, lineHeight: 0.95, color: white }}>{c.title.replace('\n', ' ')}</div>
                <div style={{ fontSize: 12, color: 'rgba(240,237,232,0.5)', marginTop: 6, fontWeight: 300 }}>{c.sub}</div>
                <div style={{ marginTop: 12, fontFamily: 'var(--font-mono)', fontSize: 10, color: red, letterSpacing: '0.1em' }}>Les mer →</div>
              </div>
            </Link>
          ))}
        </div>
        <div style={{ display: 'flex', gap: 6, justifyContent: 'center', marginTop: 16 }}>
          {VIBE_CARDS.map((_, i) => (
            <div key={i} onClick={() => scrollToCard(i)} style={{ width: i === carouselIdx ? 32 : 20, height: 3, background: i === carouselIdx ? red : border, borderRadius: 1, cursor: 'pointer', transition: 'all 0.3s' }} />
          ))}
        </div>
      </section>

      {/* DAY SWITCHER */}
      <div style={{ position: 'sticky', top: 0, zIndex: 100, background: 'rgba(14,14,14,0.94)', backdropFilter: 'blur(16px)', borderBottom: `1px solid ${border}` }}>
        <div style={{ display: 'flex', overflowX: 'auto', padding: '0 16px', maxWidth: 900, margin: '0 auto' }}>
          {DAYS_DATA.map(d => (
            <button key={d.id} onClick={() => setActiveDay(d.id)} className="day-btn" style={{ flex: '0 0 auto', padding: '14px 20px 12px', color: activeDay === d.id ? white : muted, fontFamily: 'var(--font-body)', fontWeight: 600, fontSize: 13, letterSpacing: '0.05em', textTransform: 'uppercase', whiteSpace: 'nowrap', borderBottomColor: activeDay === d.id ? red : 'transparent' }}>
              {d.label}
              <span style={{ display: 'block', fontFamily: 'var(--font-mono)', fontSize: 9, fontWeight: 400, color: activeDay === d.id ? red : muted, letterSpacing: '0.1em', marginTop: 2 }}>{d.date}</span>
            </button>
          ))}
          <Link href={`/dag/${activeDay}`} style={{ marginLeft: 'auto', alignSelf: 'center', padding: '6px 14px', fontFamily: 'var(--font-mono)', fontSize: 10, color: muted, letterSpacing: '0.1em', border: `1px solid ${border}`, borderRadius: 2, whiteSpace: 'nowrap', transition: 'color 0.2s, border-color 0.2s' }} className="nav-link">
            Full dag →
          </Link>
        </div>
      </div>

      {/* DAY PANEL */}
      <div style={{ padding: '32px 24px', maxWidth: 900, margin: '0 auto' }} key={activeDay}>
        <div style={{ position: 'relative', marginBottom: 28 }}>
          <div style={{ fontFamily: 'var(--font-display)', fontSize: 120, lineHeight: 0.85, color: 'rgba(255,255,255,0.03)', position: 'absolute', right: 0, top: -20, pointerEvents: 'none' }}>0{activeDay}</div>
          <div style={{ fontFamily: 'var(--font-display)', fontSize: 48, lineHeight: 0.92 }}>
            {day.titleLine1}<br /><span style={{ color: day.color }}>{day.titleLine2}</span>
          </div>
          <div style={{ fontFamily: 'var(--font-mono)', fontSize: 11, color: muted, marginTop: 8, letterSpacing: '0.1em' }}>{day.dateLabel || `${day.label.toUpperCase()} · ${day.date}`}</div>
          <p style={{ fontSize: 14, color: 'rgba(240,237,232,0.5)', marginTop: 10, fontWeight: 300, maxWidth: 500 }}>{day.desc}</p>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill,minmax(280px,1fr))', gap: 12, marginBottom: 12 }}>
          {daySpots.map((spot, i) => {
            const tc = CAT_COLORS[spot.cat] || muted;
            return (
              <Link key={i} href={`/spot/${spot.slug}`} className="spot-card" style={{ background: card, border: `1px solid ${border}`, borderRadius: 4, padding: 20, borderLeft: `3px solid ${tc}`, display: 'block', animation: `fadeUp 0.28s ease ${i * 75}ms both` }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 10 }}>
                  <span style={{ fontFamily: 'var(--font-mono)', fontSize: 9, letterSpacing: '0.2em', textTransform: 'uppercase', color: tc, background: 'rgba(255,255,255,0.04)', padding: '3px 8px', borderRadius: 2, border: `1px solid ${tc}` }}>{spot.cat}</span>
                  <span style={{ fontSize: 20 }}>{spot.emoji}</span>
                </div>
                <div style={{ fontFamily: 'var(--font-display)', fontSize: 30, lineHeight: 0.93, marginBottom: 6 }}>{spot.name}</div>
                <div style={{ fontSize: 13, color: 'rgba(240,237,232,0.5)', lineHeight: 1.55, fontWeight: 300 }}>{spot.tagline}</div>
                <div style={{ marginTop: 14, display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                  <span style={{ fontFamily: 'var(--font-mono)', fontSize: 10, color: muted }}><span style={{ color: tc, fontSize: 8 }}>◉ </span>{spot.area}</span>
                  <span style={{ fontFamily: 'var(--font-mono)', fontSize: 10, color: red, letterSpacing: '0.08em' }}>Les mer →</span>
                </div>
              </Link>
            );
          })}
          {day.freeItems.map((item, i) => (
            <div key={`free-${i}`} style={{ background: card, border: `1px solid ${border}`, borderRadius: 4, padding: 20, borderLeft: `3px solid ${muted}`, animation: `fadeUp 0.28s ease ${(daySpots.length + i) * 75}ms both` }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 10 }}>
                <span style={{ fontFamily: 'var(--font-mono)', fontSize: 9, color: muted }}>{item.time}</span>
                <span style={{ fontSize: 20 }}>{item.emoji}</span>
              </div>
              <div style={{ fontFamily: 'var(--font-display)', fontSize: 28, lineHeight: 0.93, marginBottom: 6 }}>{item.name}</div>
              <div style={{ fontSize: 13, color: 'rgba(240,237,232,0.5)', lineHeight: 1.55, fontWeight: 300 }}>{item.desc}</div>
            </div>
          ))}
        </div>

        <Link href={`/dag/${activeDay}`} style={{ display: 'inline-flex', alignItems: 'center', gap: 8, marginTop: 8, fontFamily: 'var(--font-mono)', fontSize: 11, color: muted, letterSpacing: '0.1em', border: `1px solid ${border}`, borderRadius: 2, padding: '10px 18px', transition: 'color 0.2s, border-color 0.2s' }} className="nav-link">
          Se full dagsprogram →
        </Link>
      </div>

      {/* HANGOVER METER */}
      <section style={{ padding: '48px 24px', background: surface, borderTop: `1px solid ${border}`, borderBottom: `1px solid ${border}`, position: 'relative', overflow: 'hidden' }}>
        <div style={{ fontFamily: 'var(--font-display)', position: 'absolute', fontSize: 200, color: 'rgba(255,255,255,0.015)', right: -20, top: '50%', transform: 'translateY(-50%)', letterSpacing: -6, pointerEvents: 'none', whiteSpace: 'nowrap' }}>FROKOST</div>
        <div style={{ maxWidth: 900, margin: '0 auto', position: 'relative' }}>
          <SectionLabel>Frokost Guide</SectionLabel>
          <h2 style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(44px,8vw,72px)', lineHeight: 0.9, marginBottom: 6 }}>
            <span style={{ color: yellow }}>⚡</span> HANGOVER<br />METER
          </h2>
          <p style={{ fontFamily: 'var(--font-mono)', fontSize: 11, color: muted, marginBottom: 32, letterSpacing: '0.1em' }}>RANGERT ETTER REDNINGSKRAFT</p>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 12, maxWidth: 600 }}>
            {HANGOVER.map((h, i) => (
              <Link key={i} href={`/spot/${h.slug}`} style={{ background: card, border: `1px solid ${border}`, borderRadius: 4, padding: '18px 20px', display: 'flex', alignItems: 'center', gap: 16, transition: 'transform 0.15s, border-color 0.2s' }} className="spot-card">
                <div style={{ fontFamily: 'var(--font-display)', fontSize: 56, lineHeight: 1, color: i === 0 ? yellow : i === 1 ? 'rgba(255,204,0,0.45)' : 'rgba(255,204,0,0.2)', flexShrink: 0, width: 44, textAlign: 'center' }}>{h.rank}</div>
                <div style={{ flex: 1 }}>
                  <div style={{ fontFamily: 'var(--font-display)', fontSize: 28, lineHeight: 0.93, marginBottom: 4 }}>{h.name}</div>
                  <div style={{ fontSize: 13, color: 'rgba(240,237,232,0.4)', fontWeight: 300 }}>{h.desc}</div>
                  <MeterBar width={h.width} />
                </div>
                <div style={{ fontSize: 30, flexShrink: 0 }}>{h.emoji}</div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ALL SPOTS GRID */}
      <section style={{ padding: '48px 24px' }}>
        <div style={{ maxWidth: 900, margin: '0 auto' }}>
          <SectionLabel>Alle Steder</SectionLabel>
          <SectionTitle>SPOT<br /><span style={{ color: red }}>GUIDE</span></SectionTitle>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill,minmax(260px,1fr))', gap: 12, marginTop: 24 }}>
            {SPOTS.map((spot, i) => {
              const tc = CAT_COLORS[spot.cat] || muted;
              return (
                <Link key={i} href={`/spot/${spot.slug}`} className="spot-card" style={{ background: card, border: `1px solid ${border}`, borderRadius: 4, overflow: 'hidden', display: 'block' }}>
                  <div style={{ height: 140, background: `linear-gradient(135deg, #1a1a1a, #111)`, position: 'relative', overflow: 'hidden' }}>
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={unsplashUrl(spot.unsplashQuery, 400, 280, i + 1)} alt={spot.name} style={{ width: '100%', height: '100%', objectFit: 'cover', filter: 'saturate(0.7) brightness(0.6)' }} />
                    <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to top,rgba(0,0,0,0.7),transparent)' }} />
                    <div style={{ position: 'absolute', top: 12, left: 12 }}>
                      <span style={{ fontFamily: 'var(--font-mono)', fontSize: 9, letterSpacing: '0.2em', textTransform: 'uppercase', color: tc, background: 'rgba(0,0,0,0.7)', padding: '3px 8px', borderRadius: 2, border: `1px solid ${tc}` }}>{spot.cat}</span>
                    </div>
                    <div style={{ position: 'absolute', bottom: 12, right: 12, fontSize: 24 }}>{spot.emoji}</div>
                  </div>
                  <div style={{ padding: '16px 18px 18px', borderLeft: `3px solid ${tc}` }}>
                    <div style={{ fontFamily: 'var(--font-display)', fontSize: 24, lineHeight: 0.95, marginBottom: 5 }}>{spot.name}</div>
                    <div style={{ fontSize: 12, color: 'rgba(240,237,232,0.45)', fontWeight: 300 }}>{spot.tagline}</div>
                    <div style={{ marginTop: 10, fontFamily: 'var(--font-mono)', fontSize: 10, color: muted }}><span style={{ color: tc, fontSize: 8 }}>◉ </span>{spot.area}</div>
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* MAP */}
      <section style={{ padding: '48px 24px', background: surface, borderTop: `1px solid ${border}` }}>
        <div style={{ maxWidth: 900, margin: '0 auto' }}>
          <SectionLabel>Kart</SectionLabel>
          <h2 style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(44px,8vw,72px)', lineHeight: 0.92, marginBottom: 28 }}>BASE<br /><span style={{ color: red }}>CAMP</span></h2>
          <div style={{ borderRadius: 4, overflow: 'hidden', border: `1px solid ${border}`, height: 400, position: 'relative' }}>
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d6072!2d-3.705!3d40.4265!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0xd42287d88bf9957%3A0x2c45c7d1a888c8c7!2sMalasa%C3%B1a%2C%20Madrid!5e0!3m2!1sno!2ses!4v1715000000"
              width="100%" height="100%" style={{ border: 'none', filter: 'invert(1) hue-rotate(180deg) saturate(1.3) brightness(0.82)' }}
              allowFullScreen loading="lazy" referrerPolicy="no-referrer-when-downgrade"
            />
            <div style={{ position: 'absolute', bottom: 0, left: 0, right: 0, background: 'linear-gradient(to top,rgba(14,14,14,0.97),transparent)', padding: 24, pointerEvents: 'none', zIndex: 3 }}>
              <div style={{ fontFamily: 'var(--font-display)', fontSize: 32 }}>MALASAÑA</div>
              <div style={{ fontFamily: 'var(--font-mono)', fontSize: 10, color: muted, marginTop: 3, letterSpacing: '0.1em' }}>MADRID · 28004 · BASE CAMP</div>
            </div>
          </div>
          <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', marginTop: 16 }}>
            {SPOTS.map((s, i) => (
              <Link key={i} href={`/spot/${s.slug}`} style={{ background: card, border: `1px solid ${border}`, borderRadius: 2, padding: '5px 12px', fontFamily: 'var(--font-mono)', fontSize: 10, color: muted, display: 'flex', alignItems: 'center', gap: 5, transition: 'color 0.2s' }} className="nav-link">
                <span style={{ color: CAT_COLORS[s.cat], fontSize: 7 }}>●</span>{s.shortName}
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer style={{ padding: '40px 24px 60px', textAlign: 'center', borderTop: `1px solid ${border}` }}>
        <div style={{ fontFamily: 'var(--font-display)', fontSize: 64, lineHeight: 0.9, color: 'rgba(255,255,255,0.04)', marginBottom: 20 }}>MADRID<br />2026</div>
        <div style={{ fontFamily: 'var(--font-mono)', fontSize: 10, color: muted, letterSpacing: '0.15em', lineHeight: 2 }}>
          BUDDY TRIP · 7–10 MAI 2026<br />
          MALASAÑA, <span style={{ color: red }}>MADRID</span><br />
          ¡HASTA LUEGO!
        </div>
        <div style={{ marginTop: 24, display: 'flex', gap: 16, justifyContent: 'center' }}>
          <Link href="/praktisk" style={{ fontFamily: 'var(--font-mono)', fontSize: 10, color: muted, letterSpacing: '0.1em', transition: 'color 0.2s' }} className="nav-link">Praktisk Info</Link>
        </div>
      </footer>
    </div>
  );
}

function SectionLabel({ children }) {
  return (
    <div style={{ fontFamily: 'var(--font-mono)', fontSize: 10, color: red, letterSpacing: '0.25em', textTransform: 'uppercase', padding: '0 0 6px', display: 'flex', alignItems: 'center', gap: 12 }}>
      {children} <span style={{ flex: 1, height: 1, background: border, display: 'inline-block', maxWidth: 120 }} />
    </div>
  );
}

function SectionTitle({ children }) {
  return (
    <h2 style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(44px,8vw,80px)', lineHeight: 0.92, padding: '0 0 24px' }}>{children}</h2>
  );
}
