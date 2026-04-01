import Link from 'next/link';
import { TOKENS } from '../lib/data';

const { bg, border, white, muted, red, yellow } = TOKENS;

export default function NotFound() {
  return (
    <div style={{ background: bg, color: white, fontFamily: 'var(--font-body)', minHeight: '100vh', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', textAlign: 'center', padding: 24 }}>
      <div style={{ fontFamily: 'var(--font-display)', fontSize: '20vw', lineHeight: 0.85, color: 'rgba(255,255,255,0.04)' }}>404</div>
      <div style={{ fontFamily: 'var(--font-display)', fontSize: 48, lineHeight: 0.9, marginTop: -40, position: 'relative' }}>
        PERDIDO<br /><span style={{ color: red }}>EN MADRID</span>
      </div>
      <p style={{ fontFamily: 'var(--font-mono)', fontSize: 12, color: muted, letterSpacing: '0.1em', marginTop: 20, maxWidth: 300, lineHeight: 1.7 }}>
        Denne siden finnes ikke. Det er kanskje som Medias Puri — du må finne veien selv.
      </p>
      <Link href="/" style={{ marginTop: 32, background: red, color: '#fff', padding: '12px 24px', borderRadius: 2, fontFamily: 'var(--font-mono)', fontSize: 11, letterSpacing: '0.15em', textTransform: 'uppercase' }}>
        Tilbake til base →
      </Link>
    </div>
  );
}
