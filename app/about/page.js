import Link from 'next/link';

export const metadata = {
  title: 'About Raymond Peters — Peridot Transportation Antigua',
  description: "Meet Raymond Peters, the man behind Peridot Transportation Antigua. Born and raised on the island, Raymond has been helping visitors and locals get around Antigua with a smile.",
  alternates: { canonical: 'https://www.peridottransportationservices.com/about' },
};

const personSchema = {
  '@context': 'https://schema.org',
  '@type': 'Person',
  name: 'Raymond Peters',
  jobTitle: 'Owner & Driver, Peridot Transportation Antigua',
  telephone: '+12687345338',
  email: 'rae.js.peters@gmail.com',
  address: {
    '@type': 'PostalAddress',
    addressLocality: "St. John's",
    addressRegion: 'Antigua',
    addressCountry: 'AG',
  },
  worksFor: {
    '@type': 'LocalBusiness',
    name: 'Peridot Transportation Antigua',
    url: 'https://www.peridottransportationservices.com',
  },
};

const stats = [
  { value: '24/7', label: 'Available' },
  { value: 'USD & XCD', label: 'Currencies Accepted' },
  { value: '2', label: 'Services — Taxi & Car Rental' },
  { value: 'Antigua', label: 'Born & Raised' },
];

const values = [
  {
    icon: '🌴',
    title: 'Local Knowledge You Can\'t Google',
    desc: 'Raymond was born and raised in Antigua. He knows every road, resort, hidden beach, and shortcut on the island — knowledge that no app can replicate.',
  },
  {
    icon: '⚡',
    title: 'Fast, Reliable Communication',
    desc: 'Book via WhatsApp and get a quote within minutes. No call centres, no waiting on hold — just a direct line to Raymond.',
  },
  {
    icon: '✅',
    title: 'Transparent Pricing',
    desc: 'No hidden fees, no surprises at the end of your trip. The price you\'re quoted is the price you pay.',
  },
  {
    icon: '💳',
    title: 'Flexible Payment',
    desc: 'Pay by card or cash in USD or Eastern Caribbean dollars. Visa, Mastercard and all major debit cards accepted.',
  },
];

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-[#F8FAFC]">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(personSchema) }}
      />

      {/* Hero */}
      <div
        className="text-white py-16 px-4 text-center"
        style={{ background: 'linear-gradient(135deg, #14532D 0%, #166534 50%, #14532D 100%)' }}
      >
        <div className="max-w-3xl mx-auto">
          <div className="inline-block bg-white/20 text-white text-xs font-bold px-3 py-1 rounded-full uppercase tracking-widest mb-5">
            About Us
          </div>
          <h1 className="text-4xl md:text-5xl font-extrabold mb-4">
            Meet Raymond Peters
          </h1>
          <p className="text-green-200 text-lg max-w-2xl mx-auto">
            The man behind Peridot Transportation — born and raised in Antigua,
            and dedicated to giving every passenger the best experience on the island.
          </p>
        </div>
      </div>

      {/* Main content */}
      <div className="max-w-5xl mx-auto px-4 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-start">

          {/* Photo */}
          <div className="flex flex-col items-center md:items-start">
            <div className="w-full max-w-sm rounded-3xl overflow-hidden shadow-lg bg-gradient-to-br from-[#14532D] to-[#166534] aspect-[3/4] flex items-center justify-center">
              {/* TODO: Replace with Raymond's photo */}
              <div className="text-center px-8">
                <div className="text-8xl mb-4">👤</div>
                <p className="text-green-200 text-sm font-medium">Photo coming soon</p>
              </div>
            </div>
            <div className="mt-6 bg-white rounded-2xl border border-gray-100 shadow-sm p-5 w-full max-w-sm">
              <h3 className="font-bold text-[#166534] mb-3">Get in Touch</h3>
              <div className="space-y-2 text-sm text-gray-600">
                <div className="flex items-center gap-2">
                  <span className="text-[#166534]">📞</span>
                  <a href="tel:+12687345338" className="hover:text-[#166534] font-medium">+1 (268) 734-5338</a>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-[#166534]">💬</span>
                  <a href="https://wa.me/12687345338" target="_blank" rel="noopener noreferrer" className="hover:text-[#166534] font-medium text-[#16A34A]">WhatsApp Raymond</a>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-[#166534]">📍</span>
                  <span>St. John&apos;s, Antigua</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-[#166534]">🕐</span>
                  <span>Available 24 hours, 7 days a week</span>
                </div>
              </div>
            </div>
          </div>

          {/* Story */}
          <div>
            <h2 className="text-3xl font-bold text-[#166534] mb-6">
              Antigua&apos;s Transportation Expert
            </h2>
            <div className="space-y-4 text-gray-600 leading-relaxed">
              <p>
                Raymond Peters has spent his life on the roads of Antigua. What started as a
                passion for his island has grown into <strong className="text-[#166534]">Peridot Transportation Antigua</strong> —
                a trusted private taxi and car rental service serving visitors and locals alike.
              </p>
              <p>
                Every taxi ride with Raymond is more than a transfer. Whether you&apos;re heading
                to a resort from V.C. Bird International Airport, planning a sunset tour of
                Shirley Heights, or exploring the historic Nelson&apos;s Dockyard, Raymond
                brings the kind of local insight that makes a good trip a great one.
              </p>
              <p>
                For those who prefer to explore at their own pace, Peridot Car Rentals offers
                a fleet of well-maintained SUVs — including the Toyota RAV4, Honda Vezel, and
                Subaru XV — available for self-drive island-wide from $70/day, with delivery
                to your hotel or the airport.
              </p>
              <p>
                Raymond built this business on three things: <strong className="text-[#166534]">reliability</strong>,
                <strong className="text-[#166534]"> honesty</strong>, and <strong className="text-[#166534]"> a genuine love for Antigua</strong>.
                Every passenger gets the same treatment — prompt, professional, and always with a smile.
              </p>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-2 gap-4 mt-8">
              {stats.map((s) => (
                <div key={s.label} className="bg-white rounded-2xl border border-gray-100 shadow-sm p-4 text-center">
                  <div className="text-xl font-extrabold text-[#166534]">{s.value}</div>
                  <div className="text-xs text-gray-500 mt-1">{s.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Values */}
        <div className="mt-20">
          <h2 className="text-center text-2xl font-bold text-[#166534] mb-10">
            Why Passengers Choose Peridot
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {values.map((v) => (
              <div key={v.title} className="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm flex items-start gap-4">
                <div className="text-3xl shrink-0">{v.icon}</div>
                <div>
                  <h3 className="font-bold text-[#166534] mb-1">{v.title}</h3>
                  <p className="text-gray-600 text-sm leading-relaxed">{v.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* CTA */}
      <div className="bg-[#166534] py-14 px-4 text-white text-center">
        <div className="max-w-2xl mx-auto">
          <h2 className="text-3xl font-bold mb-3">Ready to Explore Antigua?</h2>
          <p className="text-green-200 mb-8">
            Book a taxi, rent a car, or just send Raymond a message — he&apos;ll get you sorted.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/taxi"
              className="bg-[#CA8A04] hover:bg-yellow-500 text-[#14532D] font-bold px-8 py-4 rounded-xl text-lg transition-colors"
            >
              Book a Taxi
            </Link>
            <Link
              href="/car-rental"
              className="border-2 border-white text-white hover:bg-white hover:text-[#166534] font-bold px-8 py-4 rounded-xl text-lg transition-colors"
            >
              Rent a Car
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
