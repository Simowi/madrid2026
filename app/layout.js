import './globals.css';

export const metadata = {
  title: 'Madrid 2026 — Buddy Trip',
  description: 'Buddy trip til Madrid, 7–10 mai 2026. Malasaña, tapas, klubber og sol.',
  openGraph: {
    title: 'Madrid 2026 — Buddy Trip',
    description: '4 dager i Madrids hippeste bydel.',
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="no">
      <body>{children}</body>
    </html>
  );
}
