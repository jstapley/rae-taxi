export const metadata = {
  title: 'Terms & Conditions — Everyone Loves Raymond Taxi & Rentals',
  description: 'Terms and Conditions for using privateluxurytransportationantigua.com.',
};

export default function TermsPage() {
  return (
    <div className="min-h-screen bg-[#F8FAFC]">

      {/* Hero */}
      <div className="bg-[#1B3A5C] text-white py-14 px-4">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-4xl font-extrabold mb-3">Terms &amp; Conditions</h1>
          <p className="text-blue-200 text-lg">Last updated: December 2026 — Governing law: Antigua and Barbuda</p>
        </div>
      </div>

      {/* Content */}
      <div className="max-w-4xl mx-auto px-4 py-14 space-y-12">

        {/* 1. Acceptance */}
        <section>
          <h2 className="text-2xl font-bold text-[#1B3A5C] mb-4">1. Acceptance of Terms</h2>
          <p className="text-gray-600 leading-relaxed">
            By accessing or using this website (&ldquo;Site&rdquo;), operated by <strong>Raymond Peters t/a Everyone Loves Raymond</strong> (&ldquo;we&rdquo;, &ldquo;us&rdquo;, &ldquo;Raymond&rdquo;), you agree to be bound by these Terms &amp; Conditions. If you do not agree, please do not use the Site. We may update these terms from time to time — continued use of the Site after any changes constitutes acceptance of the revised terms.
          </p>
        </section>

        {/* 2. Description of service */}
        <section>
          <h2 className="text-2xl font-bold text-[#1B3A5C] mb-4">2. Description of Service</h2>
          <p className="text-gray-600 leading-relaxed">
            This Site allows visitors to request taxi quotes, enquire about car rental availability, and contact the business directly. We offer private luxury transportation services across Antigua and Barbuda, including airport transfers, island tours, private shuttles, and vehicle rentals.
          </p>
        </section>

        {/* 3. Acceptable use */}
        <section>
          <h2 className="text-2xl font-bold text-[#1B3A5C] mb-4">3. Acceptable Use</h2>
          <p className="text-gray-600 leading-relaxed mb-4">When using this Site you agree <strong>not</strong> to:</p>
          <ul className="space-y-2 text-gray-600 text-sm">
            {[
              'Submit false, fraudulent, or misleading information in any form.',
              'Impersonate any person or business.',
              'Scrape or systematically extract content from this Site without prior written consent.',
              'Use automated bots or scripts to interact with any form or booking system.',
              'Use the Site for any unlawful purpose or in violation of applicable Antiguan law.',
            ].map((item) => (
              <li key={item} className="flex gap-3">
                <span className="text-red-400 font-bold shrink-0 mt-0.5">✗</span>
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </section>

        {/* 4. Booking disclaimer */}
        <section>
          <h2 className="text-2xl font-bold text-[#1B3A5C] mb-4">4. Booking Requests — Not a Binding Contract</h2>
          <p className="text-gray-600 leading-relaxed mb-4">
            Submitting a taxi quote request or car rental booking form through this Site is a <strong>request only</strong> — it does not constitute a confirmed booking or binding agreement. All bookings are subject to availability and must be confirmed by Raymond directly via WhatsApp or email before they are considered accepted.
          </p>
          <p className="text-gray-600 leading-relaxed">
            For car rentals, your booking is confirmed only when Raymond has verified your driver&apos;s licence details, confirmed vehicle availability, and communicated acceptance to you. We reserve the right to decline any booking request at our discretion.
          </p>
        </section>

        {/* 5. Car rental conditions */}
        <section>
          <h2 className="text-2xl font-bold text-[#1B3A5C] mb-4">5. Car Rental Conditions</h2>
          <p className="text-gray-600 leading-relaxed mb-3">By submitting a car rental booking, you confirm that:</p>
          <ul className="space-y-2 text-gray-600 text-sm">
            {[
              'You hold a valid driver\'s licence for the vehicle category requested.',
              'The licence details you provide are accurate and genuine.',
              'You will return the vehicle in the same condition it was provided.',
              'You accept responsibility for any damage, traffic violations, or fuel costs during the rental period beyond what is covered by your chosen insurance option.',
            ].map((item) => (
              <li key={item} className="flex gap-3">
                <span className="text-[#F59E0B] font-bold shrink-0 mt-0.5">✓</span>
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </section>

        {/* 6. Intellectual property */}
        <section>
          <h2 className="text-2xl font-bold text-[#1B3A5C] mb-4">6. Intellectual Property</h2>
          <p className="text-gray-600 leading-relaxed">
            All content on this Site — including but not limited to text, photographs, vehicle listings, and design — is the property of Raymond Peters t/a Everyone Loves Raymond and is protected by applicable copyright law. You may not reproduce, distribute, or use our content without prior written consent.
          </p>
        </section>

        {/* 7. Limitation of liability */}
        <section>
          <h2 className="text-2xl font-bold text-[#1B3A5C] mb-4">7. Limitation of Liability</h2>
          <p className="text-gray-600 leading-relaxed mb-3">
            To the fullest extent permitted by law, Raymond Peters t/a Everyone Loves Raymond shall not be liable for any indirect, incidental, or consequential damages arising from use of this Site or any service provided through it. This includes disruptions caused by third-party services such as Supabase, Resend, or Vercel.
          </p>
          <p className="text-gray-600 leading-relaxed">
            Transportation services are provided in good faith. We are not responsible for delays caused by traffic, weather, flight schedule changes, or other circumstances beyond our reasonable control.
          </p>
        </section>

        {/* 8. Privacy */}
        <section>
          <h2 className="text-2xl font-bold text-[#1B3A5C] mb-4">8. Privacy</h2>
          <p className="text-gray-600 leading-relaxed">
            Your use of this Site is also governed by our{' '}
            <a href="/privacy-policy" className="text-[#1B3A5C] hover:underline font-medium">Privacy Policy</a>,
            which is incorporated into these Terms by reference. By submitting any form on this Site, you consent to the collection and use of your personal data as described in the Privacy Policy.
          </p>
        </section>

        {/* 9. Governing law */}
        <section>
          <h2 className="text-2xl font-bold text-[#1B3A5C] mb-4">9. Governing Law</h2>
          <p className="text-gray-600 leading-relaxed">
            These Terms &amp; Conditions are governed by and construed in accordance with the laws of <strong>Antigua and Barbuda</strong>. Any disputes arising from your use of this Site or our services shall be subject to the exclusive jurisdiction of the courts of Antigua and Barbuda.
          </p>
        </section>

        {/* 10. Contact */}
        <section>
          <h2 className="text-2xl font-bold text-[#1B3A5C] mb-4">10. Contact</h2>
          <p className="text-gray-600 leading-relaxed mb-4">For questions about these Terms &amp; Conditions:</p>
          <div className="bg-white border border-gray-200 rounded-2xl p-5 shadow-sm text-gray-800 space-y-1">
            <p className="font-semibold text-[#1B3A5C]">Raymond Peters t/a Everyone Loves Raymond</p>
            <p>St. John&apos;s, Antigua and Barbuda</p>
            <p>Email: <a href="mailto:rae.js.peters@gmail.com" className="text-[#1B3A5C] hover:underline">rae.js.peters@gmail.com</a></p>
            <p>WhatsApp: <a href="https://wa.me/12687345338" className="text-[#1B3A5C] hover:underline">+1 (268) 734-5338</a></p>
          </div>
        </section>

      </div>
    </div>
  );
}
