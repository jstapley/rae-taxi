import Link from 'next/link';
import FAQAccordion from '@/components/FAQAccordion';

const faqs = [
  {
    question: 'How do I book a taxi in Antigua?',
    answer: 'The easiest way is to send Raymond a WhatsApp message at +1 (268) 734-5338 with your pickup location, destination, and date/time. You\'ll get a quote back within minutes. You can also fill in the booking form on our Taxi Service page.',
  },
  {
    question: 'Do you offer airport pickups at V.C. Bird International Airport?',
    answer: 'Yes — 24 hours a day, 7 days a week. Raymond will meet you at the airport and get you to your hotel, resort, or villa across Antigua. Just let us know your flight details and we\'ll be there.',
  },
  {
    question: 'How much does a taxi cost in Antigua?',
    answer: 'Fares are based on distance and destination. We offer fixed-rate airport transfers and quote-based fares for other trips. WhatsApp us with your route and we\'ll get you a price straight away — no obligation.',
  },
  {
    question: 'What vehicles are available to rent, and how much do they cost?',
    answer: 'Our fleet includes the Toyota RAV4, Honda Vezel, Subaru XV, and Honda CR-V — all well-maintained SUVs suited to Antigua\'s roads. Rates start from $70/day for 2+ day rentals. Visit our Car Rentals page for the full fleet and pricing.',
  },
  {
    question: 'Can I pay by card?',
    answer: 'Yes. We accept Visa, Mastercard and all major debit and credit cards, as well as cash in USD or Eastern Caribbean dollars (XCD).',
  },
  {
    question: 'Do you offer island tours?',
    answer: 'Absolutely. Raymond offers private tours to Shirley Heights, Nelson\'s Dockyard, Stingray City, Fig Tree Drive, and anywhere else on the island. Contact us to arrange a custom itinerary.',
  },
  {
    question: 'Is there WiFi in the taxi?',
    answer: 'Yes — complimentary WiFi is available on every taxi ride. Stay connected, stream, or navigate freely throughout your journey.',
  },
  {
    question: 'Can I get a rental car delivered to my hotel or the airport?',
    answer: 'Yes. We offer hotel delivery and airport pickup for all car rentals at no extra charge. Just let us know your location and preferred time when you book.',
  },
];

const faqSchema = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: faqs.map(({ question, answer }) => ({
    '@type': 'Question',
    name: question,
    acceptedAnswer: { '@type': 'Answer', text: answer },
  })),
};

export const metadata = {
  title: 'Peridot Transportation Antigua — Private Taxi & Car Rentals',
  description: "Antigua's trusted taxi & car rental service. Airport transfers, island tours & self-drive SUVs from $70/day. Book online or via WhatsApp — available 7 days.",
  alternates: { canonical: 'https://www.peridottransportationservices.com' },
};

export default function HomePage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
      {/* Hero — split service selector */}
      <section
        className="relative py-20 px-4 text-white text-center"
        style={{ background: 'linear-gradient(135deg, #14532D 0%, #166534 60%, #14532D 100%)' }}
      >
        <div className="absolute top-0 right-0 w-96 h-96 bg-[#CA8A04] opacity-10 rounded-full -translate-y-1/2 translate-x-1/2" />
        <div className="absolute bottom-0 left-0 w-64 h-64 bg-white opacity-5 rounded-full translate-y-1/2 -translate-x-1/2" />
        <div className="relative z-10 max-w-3xl mx-auto">
          <div className="inline-block bg-[#CA8A04] text-[#14532D] text-xs font-bold px-3 py-1 rounded-full uppercase tracking-widest mb-6">
            Antigua · Transportation Services
          </div>
          <h1 className="text-4xl md:text-5xl font-extrabold mb-4 leading-tight">
            Taxi & Car Rental Services<br />in Antigua
          </h1>
          <p className="text-green-200 text-lg mb-12">
            Choose the service that fits your needs — private taxi or self-drive car rental, we&apos;ve got you covered.
          </p>

          {/* Service cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 max-w-2xl mx-auto">
            {/* Taxi card */}
            <Link
              href="/taxi"
              className="group bg-white hover:bg-[#CA8A04] border-2 border-white/20 hover:border-[#CA8A04] rounded-2xl p-7 text-left transition-all duration-200 hover:scale-[1.02]"
            >
              <img src="/logo-taxi.png" alt="Peridot Taxi Services" className="w-32 h-32 mx-auto mb-4 object-contain" />
              <h2 className="text-xl font-extrabold mb-3 text-[#166534] group-hover:text-[#14532D]">
                Peridot Taxi Services
              </h2>
              <ul className="text-gray-600 group-hover:text-[#14532D]/80 text-sm leading-relaxed mb-4 space-y-1">
                <li>✈️ Airport Transfers</li>
                <li>🌴 Island Tours</li>
                <li>🍽️ Dinner Runs</li>
                <li>🛒 Grocery Shopping &amp; Errands</li>
                <li>⭐ Executive &amp; VIP Private Rides</li>
              </ul>
              <span className="inline-block bg-[#CA8A04] group-hover:bg-[#14532D] group-hover:text-white text-[#14532D] font-bold px-5 py-2 rounded-xl text-sm transition-colors">
                I need a taxi!
              </span>
            </Link>

            {/* Car rental card */}
            <Link
              href="/car-rental"
              className="group bg-white hover:bg-emerald-600 border-2 border-white/20 hover:border-emerald-600 rounded-2xl p-7 text-left transition-all duration-200 hover:text-white hover:scale-[1.02]"
            >
              <img src="/logo-carrental.png" alt="Peridot Car Rentals" className="w-32 h-32 mx-auto mb-4 object-contain" />
              <h2 className="text-xl font-extrabold mb-3 text-[#166534] group-hover:text-white">
                Peridot Car Rentals
              </h2>
              <ul className="text-gray-600 group-hover:text-white/90 text-sm leading-relaxed mb-4 space-y-1">
                <li>✈️ Airport Delivery</li>
                <li>🏨 Hotel Pick-Up &amp; Delivery</li>
                <li>💰 No Hidden Fees</li>
                <li>🚙 RAV4, Vezel, Subaru XV &amp; more</li>
                <li>⛽ Fuel Efficient Fleet</li>
              </ul>
              <span className="inline-block bg-emerald-600 group-hover:bg-white group-hover:text-emerald-700 text-white font-bold px-5 py-2 rounded-xl text-sm transition-colors">
                I need a car!
              </span>
            </Link>
          </div>
        </div>
      </section>

      {/* Quick contact strip */}
      <section className="bg-white py-6 px-4 border-b border-gray-100">
        <div className="max-w-4xl mx-auto flex flex-col sm:flex-row items-center justify-center gap-6 text-sm text-gray-600">
          <div className="flex items-center gap-2">
            <span className="font-semibold text-[#166534]">Taxi:</span>
            <a href="tel:+12687345338" className="hover:text-[#166534] font-medium">+1 (268) 734-5338</a>
            <span className="text-gray-300">|</span>
            <a href="https://wa.me/12687345338" target="_blank" rel="noopener noreferrer" className="text-[#16A34A] font-medium hover:underline">WhatsApp</a>
          </div>
          <div className="hidden sm:block w-px h-5 bg-gray-200" />
          <div className="flex items-center gap-2">
            <span className="font-semibold text-emerald-700">Car Rentals:</span>
            <a href="tel:+12687869093" className="hover:text-emerald-700 font-medium">+1 (268) 786-9093</a>
            <span className="text-gray-300">|</span>
            <a href="mailto:peridotcarrentals@gmail.com" className="text-emerald-700 font-medium hover:underline">Email Us</a>
          </div>
        </div>
      </section>

      {/* Blog CTA strip */}
      <section className="py-5 px-6 bg-[#CA8A04]">
        <div className="max-w-5xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-[#14532D] font-semibold text-sm sm:text-base text-center sm:text-left">
            🌴 <span className="font-bold">365 days of sunshine.</span> Shirley Heights sunsets, hidden beaches, Nelson&apos;s Dockyard, Stingray City &amp; more — your Antigua adventure starts here.
          </p>
          <Link
            href="/blog"
            className="shrink-0 bg-[#14532D] hover:bg-[#166534] text-white font-bold px-6 py-2.5 rounded-xl text-sm transition-colors whitespace-nowrap"
          >
            Explore Things To Do →
          </Link>
        </div>
      </section>

      {/* Features */}
      <section className="py-16 px-4 bg-[#F8FAFC]">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-center text-3xl font-bold text-[#166534] mb-10">Why Choose Us?</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { icon: '🌴', title: 'Local Expertise', desc: 'Born and raised in Antigua. We know every road, resort, and hidden gem on the island.' },
              { icon: '⚡', title: 'Fast Response', desc: 'Taxi quotes via WhatsApp usually within minutes. Car rental bookings confirmed same day.' },
              { icon: '✅', title: 'No Hidden Fees', desc: 'Transparent pricing on everything. What you see is what you pay — always.' },
            ].map((f) => (
              <div key={f.title} className="bg-white rounded-2xl p-8 text-center border border-gray-100 shadow-sm hover:shadow-md transition-shadow">
                <div className="text-5xl mb-4">{f.icon}</div>
                <h3 className="text-xl font-bold text-[#166534] mb-2">{f.title}</h3>
                <p className="text-gray-600 text-sm leading-relaxed">{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-16 px-4 bg-white border-t border-gray-100">
        <div className="max-w-3xl mx-auto">
          <h2 className="text-center text-3xl font-bold text-[#166534] mb-3">
            Frequently Asked Questions
          </h2>
          <p className="text-center text-gray-500 mb-10">
            Everything you need to know about getting around Antigua with Peridot.
          </p>
          <FAQAccordion faqs={faqs} />
          <p className="text-center text-sm text-gray-400 mt-8">
            Still have a question?{' '}
            <a href="https://wa.me/12687345338" target="_blank" rel="noopener noreferrer" className="text-[#16A34A] font-medium hover:underline">
              Message Raymond on WhatsApp
            </a>{' '}
            and he&apos;ll get back to you within minutes.
          </p>
        </div>
      </section>

      {/* WhatsApp CTA */}
      <section className="bg-[#16A34A] py-10 px-4">
        <div className="max-w-4xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6 text-white">
          <div>
            <h3 className="text-2xl font-bold mb-1">Not sure which service you need?</h3>
            <p className="text-green-100">Message us on WhatsApp and we&apos;ll point you in the right direction.</p>
          </div>
          <a
            href="https://wa.me/12687345338"
            target="_blank"
            rel="noopener noreferrer"
            className="bg-white text-[#16A34A] font-bold px-8 py-4 rounded-xl text-lg hover:bg-green-50 transition-colors flex items-center gap-3 whitespace-nowrap shadow"
          >
            <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
              <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
            </svg>
            Message Us on WhatsApp
          </a>
        </div>
      </section>
    </>
  );
}
