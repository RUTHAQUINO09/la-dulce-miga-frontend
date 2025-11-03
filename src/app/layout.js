import { Poppins } from 'next/font/google';
import './globals.css';

const poppins = Poppins({
  weight: ['400', '600', '700'],
  subsets: ['latin'],
  variable: '--font-poppins',
  display: 'swap',
});

// Componente del header grande con logo (Simulando el diseño que te gusta)
// Lo mantenemos en el layout como un componente simple para el banner.
const HeroHeader = () => (
    <header className="hero-header">
        <div className="logo-container">
            {/* El icono del pastel */}
            <span style={{ fontSize: '50px', lineHeight: '100px', display: 'block', color: 'var(--brand-brown)' }}>
                🍰
            </span>
        </div>
        <h1>LA DULCE MIGA</h1>
        <p> “Endulza tu día, un bocado a la vez.”</p>
    </header>
);

export const metadata = {
  title: 'La Dulce Miga - Gestión de Menú',
  description: 'Sistema CRUD para pastelería artesanal.',
};

export default function RootLayout({ children }) {
  return (
    <html lang="es">
      <body className={poppins.className}>
        <HeroHeader />
        {/*
          *** LÍNEA ELIMINADA: Aquí estaba el componente <CategoryBar /> ***
          Al quitarlo, eliminamos la barra de bienvenida.
        */}
        {children}
      </body>
    </html>
  );
}