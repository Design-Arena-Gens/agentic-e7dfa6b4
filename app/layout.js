import './globals.css';

export const metadata = {
  title: 'Meisterhafte Dönerproduktion | Anatolia Genusswerk',
  description:
    'Anatolia Genusswerk produziert hochwertige Döner-Varianten aus Rind, Pute und Hähnchen. Entdecken Sie unsere Manufaktur-Qualität und maßgeschneiderte Lösungen für Ihre Gastronomie.',
  alternates: {
    canonical: 'https://agentic-e7dfa6b4.vercel.app'
  }
};

export default function RootLayout({ children }) {
  return (
    <html lang="de">
      <body>{children}</body>
    </html>
  );
}
