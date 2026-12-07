import { Inter } from 'next/font/google';
import './globals.css';
import Navbar from '@/components/Navbar';
import CookieBanner from '@/components/CookieBanner';

const inter = Inter({ subsets: ['latin'] });

export const metadata = {
  title: {
    default: "Everyone Loves Raymond — Private Luxury Transportation Antigua",
    template: "%s | Everyone Loves Raymond Antigua",
  },
  description:
    "Raymond's private luxury transportation service in Antigua. Airport transfers, private taxi, car rentals & island tours. Available 7 days a week.",
  keywords:
    'private luxury transportation Antigua, private taxi Antigua, airport transfer Antigua, car rental Antigua, taxi Antigua, Raymond Antigua, island tours Antigua',
  metadataBase: new URL('https://www.privateluxurytransportationantigua.com'),
  alternates: { canonical: '/' },
  openGraph: {
    title: "Everyone Loves Raymond — Private Luxury Transportation Antigua",
    description:
      "Raymond's private luxury transportation service in Antigua. Airport transfers, private taxi, car rentals & island tours.",
    url: 'https://www.privateluxurytransportationantigua.com',
    siteName: "Everyone Loves Raymond — Taxi & Rentals",
    locale: 'en_US',
    type: 'website',
    images: [{ url: '/vehicles/rav4.png', width: 1200, height: 630, alt: 'Everyone Loves Raymond — Taxi & Rentals Antigua' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: "Everyone Loves Raymond — Private Luxury Transportation Antigua",
    description: "Airport transfers, private taxi & car rentals in Antigua. Available 7 days a week.",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, 'max-image-preview': 'large' },
  },
  manifest: '/manifest.json',
  themeColor: '#1B3A5C',
  appleWebApp: {
    capable: true,
    statusBarStyle: 'black-translucent',
    title: 'RAE Taxi & Rentals',
  },
};

const localBusinessSchema = {
  '@context': 'https://schema.org',
  '@type': ['LocalBusiness', 'TaxiService'],
  name: 'Everyone Loves Raymond — Taxi & Rentals',
  alternateName: 'RAE Taxi & Rentals Antigua',
  description: "Raymond's private luxury transportation service in Antigua. Airport transfers, private taxi, car rentals & island tours.",
  url: 'https://www.privateluxurytransportationantigua.com',
  telephone: '+12687345338',
  email: 'rae.js.peters@gmail.com',
  address: {
    '@type': 'PostalAddress',
    addressLocality: "St. John's",
    addressRegion: 'Antigua',
    addressCountry: 'AG',
  },
  geo: {
    '@type': 'GeoCoordinates',
    latitude: 17.1274,
    longitude: -61.8468,
  },
  priceRange: '$$',
  currenciesAccepted: 'USD, XCD',
  paymentAccepted: 'Cash, Credit Card',
  openingHoursSpecification: {
    '@type': 'OpeningHoursSpecification',
    dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'],
    opens: '00:00',
    closes: '23:59',
  },
  areaServed: { '@type': 'AdministrativeArea', name: 'Antigua and Barbuda' },
  serviceType: ['Airport Transfer', 'Private Taxi', 'Car Rental', 'Island Tour', 'Private Shuttle'],
  image: 'https://www.privateluxurytransportationantigua.com/vehicles/rav4.png',
  hasMap: 'https://maps.google.com/?q=St+John%27s+Antigua',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className="h-full">
      <body className={`${inter.className} min-h-full flex flex-col bg-[#F8FAFC]`}>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(localBusinessSchema) }}
        />
        <Navbar />
        <main className="flex-1">{children}</main>
        <CookieBanner />
        <footer className="bg-[#1B3A5C] text-white py-10 mt-auto">
          <div className="max-w-6xl mx-auto px-4 grid grid-cols-1 md:grid-cols-3 gap-8">
            <div>
              <h3 className="text-xl font-bold mb-2">
                Everyone Loves Raymond <span className="text-[#F59E0B]">Taxi & Rentals</span>
              </h3>
              <p className="text-blue-200 text-sm">
                Antigua&apos;s private luxury transportation service. Airport transfers, private shuttle &amp; car rentals island-wide.
              </p>
            </div>
            <div>
              <h4 className="font-semibold mb-2 text-[#F59E0B]">Quick Links</h4>
              <ul className="space-y-1 text-blue-200 text-sm">
                <li><a href="/" className="hover:text-white transition-colors">Home</a></li>
                <li><a href="/taxi" className="hover:text-white transition-colors">Taxi Service</a></li>
                <li><a href="/car-rental" className="hover:text-white transition-colors">Car Rentals</a></li>
                <li><a href="/taxi" className="hover:text-white transition-colors">Taxi Service</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-2 text-[#F59E0B]">Contact Us</h4>
              <p className="text-blue-200 text-sm mb-2">Available 7 days a week</p>
              <a
                href={`https://wa.me/${process.env.NEXT_PUBLIC_OWNER_WHATSAPP}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-[#16A34A] hover:bg-green-700 text-white px-4 py-2 rounded-lg text-sm font-medium transition-colors"
              >
                <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
                </svg>
                WhatsApp Us
              </a>
            </div>
          </div>
          <div className="text-center text-blue-300 text-xs mt-8 border-t border-blue-800 pt-4">
            <p>&copy; {new Date().getFullYear()} Raymond Peters t/a Everyone Loves Raymond. Antigua &amp; Barbuda. All rights reserved.</p>
            <div className="flex flex-wrap justify-center gap-4 md:gap-6 mt-3 text-blue-400">
              <a href="/privacy-policy" className="hover:text-white transition-colors">Privacy Policy</a>
              <a href="/terms" className="hover:text-white transition-colors">Terms &amp; Conditions</a>
              <a href="/cookie-policy" className="hover:text-white transition-colors">Cookie Policy</a>
              <a href="mailto:rae.js.peters@gmail.com?subject=Data Request" className="hover:text-white transition-colors">Data Request</a>
            </div>
          </div>
        </footer>
      </body>
    </html>
  );
}
