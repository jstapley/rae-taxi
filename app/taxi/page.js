'use client';

import { useState } from 'react';
import Link from 'next/link';

const faqSchema = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: [
    {
      '@type': 'Question',
      name: 'How do I book a taxi in Antigua?',
      acceptedAnswer: { '@type': 'Answer', text: 'Send a WhatsApp message to +1 (268) 734-5338 with your pickup location, destination, and date/time. Raymond will respond with a quote usually within minutes.' },
    },
    {
      '@type': 'Question',
      name: 'Do you offer airport transfers in Antigua?',
      acceptedAnswer: { '@type': 'Answer', text: 'Yes. We provide 24/7 airport pickup and drop-off services from V.C. Bird International Airport to any hotel, resort, or villa in Antigua.' },
    },
    {
      '@type': 'Question',
      name: 'How much does a taxi cost in Antigua?',
      acceptedAnswer: { '@type': 'Answer', text: 'Taxi fares in Antigua are based on distance and destination. We offer fixed-rate airport transfers and quote-based fares for island tours and other trips. WhatsApp us for a fast quote.' },
    },
    {
      '@type': 'Question',
      name: 'Can I pay by card in the taxi?',
      acceptedAnswer: { '@type': 'Answer', text: 'Yes. We accept Visa, Mastercard and all major debit and credit cards, as well as cash in USD or XCD.' },
    },
    {
      '@type': 'Question',
      name: 'Do you offer island tours in Antigua?',
      acceptedAnswer: { '@type': 'Answer', text: 'Yes. We offer private island tours to Shirley Heights, Nelson\'s Dockyard, Stingray City, Fig Tree Drive, and more. Contact us to arrange a custom tour itinerary.' },
    },
  ],
};

export default function TaxiPage() {
  const [formData, setFormData] = useState({
    customer_name: '',
    customer_phone: '',
    customer_email: '',
    pickup_location: '',
    dropoff_location: '',
    pickup_datetime: '',
    passengers: '1',
    notes: '',
  });
  const [consentGiven, setConsentGiven] = useState(false);
  const [consentError, setConsentError] = useState(false);

  function handleChange(e) {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  }

  function buildWhatsAppMessage() {
    const lines = [
      "Hi Raymond! I'd like to request a taxi quote.",
      `Name: ${formData.customer_name}`,
      `Phone: ${formData.customer_phone}`,
      `Pickup: ${formData.pickup_location}`,
      `Drop-off: ${formData.dropoff_location}`,
      `Date/Time: ${formData.pickup_datetime || 'To be confirmed'}`,
      `Passengers: ${formData.passengers}`,
      formData.notes ? `Notes: ${formData.notes}` : '',
    ]
      .filter(Boolean)
      .join('\n');
    return lines;
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setConsentError(false);

    if (!consentGiven) {
      setConsentError(true);
      return;
    }

    // Save to DB (best effort)
    try {
      await fetch('/api/taxi', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...formData,
          passengers: parseInt(formData.passengers, 10),
          price_quoted: null,
          pickup_datetime: formData.pickup_datetime || null,
        }),
      });
    } catch {
      // Don't block WhatsApp if DB fails
    }

    // Open WhatsApp
    const message = buildWhatsAppMessage();
    const encoded = encodeURIComponent(message);
    window.open(`https://wa.me/12687345338?text=${encoded}`, '_blank');
  }

  return (
    <div className="min-h-screen bg-[#F8FAFC]">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
      {/* Hero */}
      <div
        className="text-white py-16 px-4 text-center"
        style={{ background: 'linear-gradient(135deg, #14532D 0%, #166534 50%, #14532D 100%)' }}
      >
        <div className="max-w-3xl mx-auto">
          <div className="inline-block bg-white/20 text-white text-xs font-bold px-3 py-1 rounded-full uppercase tracking-widest mb-5">
            Antigua · Taxi Service
          </div>
          <img src="/logo-taxi.png" alt="Peridot Taxi Services" className="w-36 h-36 mx-auto mb-4 object-contain" />
          <h1 className="text-4xl md:text-5xl font-extrabold mb-4">
            Peridot Taxi Services
          </h1>
          <p className="text-green-200 text-lg mb-8 max-w-2xl mx-auto">
            Professional taxi service across Antigua. Airport pickups, hotel transfers,
            island tours — prompt, reliable, always with a smile.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="tel:+12687345338"
              className="bg-white text-[#166534] hover:bg-green-50 font-bold px-8 py-4 rounded-xl text-lg transition-colors shadow-lg"
            >
              📞 Call +1 (268) 734-5338
            </a>
            <a
              href="https://wa.me/12687345338"
              target="_blank"
              rel="noopener noreferrer"
              className="border-2 border-white text-white hover:bg-white hover:text-[#166534] font-bold px-8 py-4 rounded-xl text-lg transition-colors"
            >
              WhatsApp Us
            </a>
          </div>
        </div>
      </div>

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

      {/* How it works */}
      <section className="py-10 px-4 bg-white border-b border-gray-100">
        <div className="max-w-3xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-6 text-center">
          {[
            { step: '1', label: 'Fill in your details', desc: 'Tell us where you need to go and when.' },
            { step: '2', label: 'We send a quote', desc: 'Raymond will respond via WhatsApp with your price.' },
            { step: '3', label: 'Confirm & ride', desc: 'Approve the quote and Raymond will be there.' },
          ].map((s) => (
            <div key={s.step} className="flex flex-col items-center gap-2">
              <div className="w-10 h-10 rounded-full bg-[#CA8A04] text-[#14532D] font-extrabold text-lg flex items-center justify-center">
                {s.step}
              </div>
              <div className="font-semibold text-[#166534]">{s.label}</div>
              <div className="text-sm text-gray-500">{s.desc}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Perks & Rates */}
      <section className="py-12 px-4 bg-[#F8FAFC]">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-center text-2xl font-bold text-[#166534] mb-8">More Reasons to Ride with Peridot</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            <div className="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm flex items-start gap-4">
              <div className="text-3xl shrink-0">📶</div>
              <div>
                <h3 className="font-bold text-[#166534] mb-1">Free WiFi On Board</h3>
                <p className="text-gray-600 text-sm leading-relaxed">Stay connected on the go. Complimentary WiFi available in every ride — stream, message, or navigate freely.</p>
              </div>
            </div>
            <div className="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm flex items-start gap-4">
              <div className="text-3xl shrink-0">💳</div>
              <div>
                <h3 className="font-bold text-[#166534] mb-1">Pay by Card</h3>
                <p className="text-gray-600 text-sm leading-relaxed">We accept Visa, Mastercard and all major debit &amp; credit cards. No need to worry about carrying cash.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Booking Form */}
      <section className="py-14 px-4 bg-[#F8FAFC]">
        <div className="max-w-2xl mx-auto">
          <h2 className="text-2xl font-bold text-[#166534] mb-2">Request a Quote</h2>
          <p className="text-gray-500 mb-6">
            Fill in the details below and Raymond will send you a price via WhatsApp — usually within minutes.
          </p>

          <form onSubmit={handleSubmit} className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6 space-y-5">
            {/* Name + Phone */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Your Name <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  name="customer_name"
                  required
                  value={formData.customer_name}
                  onChange={handleChange}
                  placeholder="John Smith"
                  className="w-full border border-gray-300 rounded-xl px-4 py-2.5 focus:outline-none focus:ring-2 focus:ring-[#CA8A04] focus:border-transparent"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Phone / WhatsApp <span className="text-red-500">*</span>
                </label>
                <input
                  type="tel"
                  name="customer_phone"
                  required
                  value={formData.customer_phone}
                  onChange={handleChange}
                  placeholder="+1 268 555 0000"
                  className="w-full border border-gray-300 rounded-xl px-4 py-2.5 focus:outline-none focus:ring-2 focus:ring-[#CA8A04] focus:border-transparent"
                />
              </div>
            </div>

            {/* Email */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Email Address <span className="text-gray-400 font-normal">(optional)</span>
              </label>
              <input
                type="email"
                name="customer_email"
                value={formData.customer_email}
                onChange={handleChange}
                placeholder="john@example.com"
                className="w-full border border-gray-300 rounded-xl px-4 py-2.5 focus:outline-none focus:ring-2 focus:ring-[#CA8A04] focus:border-transparent"
              />
            </div>

            {/* Pickup Location */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Pickup Location <span className="text-red-500">*</span>
              </label>
              <input
                type="text"
                name="pickup_location"
                required
                value={formData.pickup_location}
                onChange={handleChange}
                placeholder="e.g. V.C. Bird International Airport, hotel name, address..."
                className="w-full border border-gray-300 rounded-xl px-4 py-2.5 focus:outline-none focus:ring-2 focus:ring-[#CA8A04] focus:border-transparent"
              />
            </div>

            {/* Drop-off Location */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Drop-off Location <span className="text-red-500">*</span>
              </label>
              <input
                type="text"
                name="dropoff_location"
                required
                value={formData.dropoff_location}
                onChange={handleChange}
                placeholder="e.g. Jolly Beach Resort, English Harbour, hotel name..."
                className="w-full border border-gray-300 rounded-xl px-4 py-2.5 focus:outline-none focus:ring-2 focus:ring-[#CA8A04] focus:border-transparent"
              />
            </div>

            {/* Date/Time + Passengers */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Date &amp; Time of Pickup
                </label>
                <input
                  type="datetime-local"
                  name="pickup_datetime"
                  value={formData.pickup_datetime}
                  onChange={handleChange}
                  className="w-full border border-gray-300 rounded-xl px-4 py-2.5 focus:outline-none focus:ring-2 focus:ring-[#CA8A04] focus:border-transparent"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Number of Passengers
                </label>
                <select
                  name="passengers"
                  value={formData.passengers}
                  onChange={handleChange}
                  className="w-full border border-gray-300 rounded-xl px-4 py-2.5 focus:outline-none focus:ring-2 focus:ring-[#CA8A04] focus:border-transparent bg-white"
                >
                  {[1, 2, 3, 4, 5, 6, 7, 8].map((n) => (
                    <option key={n} value={n}>{n} passenger{n > 1 ? 's' : ''}</option>
                  ))}
                </select>
              </div>
            </div>

            {/* Notes */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Notes / Special Requests
              </label>
              <textarea
                name="notes"
                value={formData.notes}
                onChange={handleChange}
                rows={3}
                placeholder="Flight number, arrival time, luggage count, special requirements..."
                className="w-full border border-gray-300 rounded-xl px-4 py-2.5 focus:outline-none focus:ring-2 focus:ring-[#CA8A04] focus:border-transparent resize-none"
              />
            </div>

            {/* DPA consent checkbox */}
            <div>
              <label className="flex items-start gap-3 cursor-pointer">
                <input
                  type="checkbox"
                  checked={consentGiven}
                  onChange={(e) => { setConsentGiven(e.target.checked); setConsentError(false); }}
                  required
                  className="mt-1 w-5 h-5 shrink-0 accent-[#CA8A04]"
                />
                <span className="text-sm text-gray-600">
                  I consent to Raymond Peters t/a Everyone Loves Raymond collecting and storing my personal information to process my taxi quote request, in accordance with their{' '}
                  <a href="/privacy-policy" className="text-[#166534] hover:underline font-medium" target="_blank" rel="noopener noreferrer">
                    Privacy Policy
                  </a>. *
                </span>
              </label>
              {consentError && (
                <p className="text-red-500 text-sm mt-2">Please tick the consent checkbox before continuing.</p>
              )}
            </div>

            {/* Submit */}
            <button
              type="submit"
              className="w-full bg-[#16A34A] hover:bg-green-700 text-white font-bold px-8 py-4 rounded-xl text-lg transition-colors flex items-center justify-center gap-3 shadow-md"
            >
              <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
              </svg>
              Request a Quote via WhatsApp
            </button>

            <p className="text-xs text-gray-400 text-center">
              This will open WhatsApp with your details pre-filled. Raymond will reply with your price.
            </p>
          </form>
        </div>
      </section>
    </div>
  );
}
