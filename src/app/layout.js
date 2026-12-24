import Providers from './providers';
import Navbar from './components/layout/Navbar';
import Footer from './components/layout/Footer';
import './globals.css';

export const metadata = {
  title: 'Ever Green Fresh Flowers',
  description:
    'Discover beautiful flowers and thoughtful gifts for every special occasion.',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <Providers>
          <Navbar />

          {children}

          <Footer />
        </Providers>
      </body>
    </html>
  );
}
