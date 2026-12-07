export const metadata = {
  title: 'Privacy Policy — Everyone Loves Raymond Taxi & Rentals',
  description: 'Privacy Policy for privateluxurytransportationantigua.com under the Antigua & Barbuda Data Protection Act 2013.',
};

export default function PrivacyPolicyPage() {
  return (
    <div className="min-h-screen bg-[#F8FAFC]">

      {/* Hero */}
      <div className="bg-[#1B3A5C] text-white py-14 px-4">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-4xl font-extrabold mb-3">Privacy Policy</h1>
          <p className="text-blue-200 text-lg">
            Last updated: December 2026 — Antigua &amp; Barbuda Data Protection Act 2013
          </p>
        </div>
      </div>

      {/* Content */}
      <div className="max-w-4xl mx-auto px-4 py-14 space-y-12">

        {/* 1. Data Controller */}
        <section>
          <h2 className="text-2xl font-bold text-[#1B3A5C] mb-4">1. Data Controller</h2>
          <p className="text-gray-600 leading-relaxed mb-4">The data controller responsible for your personal information is:</p>
          <div className="bg-blue-50 border border-blue-200 rounded-2xl p-5 text-gray-800 space-y-1">
            <p className="font-semibold text-[#1B3A5C]">Raymond Peters t/a Everyone Loves Raymond</p>
            <p>St. John&apos;s, Antigua and Barbuda</p>
            <p>Email: <a href="mailto:rae.js.peters@gmail.com" className="text-[#1B3A5C] hover:underline font-medium">rae.js.peters@gmail.com</a></p>
            <p>Phone: <a href="tel:+12687345338" className="text-[#1B3A5C] hover:underline">+1 (268) 734-5338</a></p>
          </div>
        </section>

        {/* 2. Data collected */}
        <section>
          <h2 className="text-2xl font-bold text-[#1B3A5C] mb-4">2. Personal Data We Collect</h2>
          <p className="text-gray-600 leading-relaxed mb-5">
            We collect only the information necessary to provide our services, in accordance with the data minimisation principle (DPA 2013, Schedule 1, Principle 3).
          </p>
          <div className="space-y-4">
            <div className="bg-white border border-gray-200 rounded-2xl p-5 shadow-sm">
              <h3 className="font-bold text-[#1B3A5C] mb-1">Contact Enquiries</h3>
              <p className="text-gray-600 text-sm">Full name, email address (optional), phone / WhatsApp number (optional), message.</p>
            </div>
            <div className="bg-white border border-gray-200 rounded-2xl p-5 shadow-sm">
              <h3 className="font-bold text-[#1B3A5C] mb-1">Car Rental Bookings</h3>
              <p className="text-gray-600 text-sm">
                Full name, phone number, email address (optional), <strong>driver&apos;s licence number and issuing country</strong> (government-issued identifier — required by law for vehicle rental), selected vehicle, pickup and drop-off dates, insurance option chosen, estimated total amount, and any special notes.
              </p>
              <p className="text-gray-500 text-xs mt-2">
                Your driver&apos;s licence details are collected solely for the purpose of verifying your eligibility to rent a vehicle. They are stored securely and not shared with third parties beyond what is required to process your booking.
              </p>
            </div>
            <div className="bg-white border border-gray-200 rounded-2xl p-5 shadow-sm">
              <h3 className="font-bold text-[#1B3A5C] mb-1">Taxi Quote Requests</h3>
              <p className="text-gray-600 text-sm">Full name, phone / WhatsApp number, pickup location, drop-off location, date and time (optional), number of passengers, notes.</p>
            </div>
          </div>
        </section>

        {/* 3. Purpose and legal basis */}
        <section>
          <h2 className="text-2xl font-bold text-[#1B3A5C] mb-4">3. Purpose and Legal Basis</h2>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border-collapse">
              <thead>
                <tr className="bg-gray-100">
                  <th className="text-left p-3 border border-gray-200 font-semibold text-[#1B3A5C]">Data Type</th>
                  <th className="text-left p-3 border border-gray-200 font-semibold text-[#1B3A5C]">Purpose</th>
                  <th className="text-left p-3 border border-gray-200 font-semibold text-[#1B3A5C]">Legal Basis (DPA 2013)</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td className="p-3 border border-gray-200">Contact enquiry data</td>
                  <td className="p-3 border border-gray-200">To respond to your enquiry</td>
                  <td className="p-3 border border-gray-200">Consent; Legitimate interest</td>
                </tr>
                <tr className="bg-gray-50">
                  <td className="p-3 border border-gray-200">Car rental booking data</td>
                  <td className="p-3 border border-gray-200">To process and confirm your vehicle rental</td>
                  <td className="p-3 border border-gray-200">Contract performance; Consent</td>
                </tr>
                <tr>
                  <td className="p-3 border border-gray-200">Driver&apos;s licence details</td>
                  <td className="p-3 border border-gray-200">To verify eligibility to rent a vehicle, as required by law</td>
                  <td className="p-3 border border-gray-200">Legal obligation; Contract performance</td>
                </tr>
                <tr className="bg-gray-50">
                  <td className="p-3 border border-gray-200">Taxi quote request data</td>
                  <td className="p-3 border border-gray-200">To provide a taxi quote and arrange transportation</td>
                  <td className="p-3 border border-gray-200">Contract performance; Consent</td>
                </tr>
              </tbody>
            </table>
          </div>
        </section>

        {/* 4. Retention */}
        <section>
          <h2 className="text-2xl font-bold text-[#1B3A5C] mb-4">4. How Long We Keep Your Data</h2>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border-collapse">
              <thead>
                <tr className="bg-gray-100">
                  <th className="text-left p-3 border border-gray-200 font-semibold text-[#1B3A5C]">Data Type</th>
                  <th className="text-left p-3 border border-gray-200 font-semibold text-[#1B3A5C]">Retention Period</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td className="p-3 border border-gray-200">Contact messages</td>
                  <td className="p-3 border border-gray-200">2 years from submission, or until the matter is resolved</td>
                </tr>
                <tr className="bg-gray-50">
                  <td className="p-3 border border-gray-200">Car rental bookings (incl. licence details)</td>
                  <td className="p-3 border border-gray-200">7 years from rental date, as required for business records</td>
                </tr>
                <tr>
                  <td className="p-3 border border-gray-200">Taxi quote requests</td>
                  <td className="p-3 border border-gray-200">2 years from submission</td>
                </tr>
              </tbody>
            </table>
          </div>
        </section>

        {/* 5. Third-party processors */}
        <section>
          <h2 className="text-2xl font-bold text-[#1B3A5C] mb-4">5. Third-Party Data Processors</h2>
          <p className="text-gray-600 leading-relaxed mb-5">
            We share data with the following processors only as necessary to deliver our services. Each is bound by their own data processing agreements.
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border-collapse">
              <thead>
                <tr className="bg-gray-100">
                  <th className="text-left p-3 border border-gray-200 font-semibold text-[#1B3A5C]">Provider</th>
                  <th className="text-left p-3 border border-gray-200 font-semibold text-[#1B3A5C]">Purpose</th>
                  <th className="text-left p-3 border border-gray-200 font-semibold text-[#1B3A5C]">Location</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td className="p-3 border border-gray-200 font-medium">Supabase Inc.</td>
                  <td className="p-3 border border-gray-200">Database storage for bookings, messages and taxi requests</td>
                  <td className="p-3 border border-gray-200">USA</td>
                </tr>
                <tr className="bg-gray-50">
                  <td className="p-3 border border-gray-200 font-medium">Resend Inc.</td>
                  <td className="p-3 border border-gray-200">Transactional email notifications to the business</td>
                  <td className="p-3 border border-gray-200">USA</td>
                </tr>
                <tr>
                  <td className="p-3 border border-gray-200 font-medium">Vercel Inc.</td>
                  <td className="p-3 border border-gray-200">Website hosting, CDN, serverless functions</td>
                  <td className="p-3 border border-gray-200">USA / Global</td>
                </tr>
              </tbody>
            </table>
          </div>
        </section>

        {/* 6. Data subject rights */}
        <section>
          <h2 className="text-2xl font-bold text-[#1B3A5C] mb-4">6. Your Data Subject Rights</h2>
          <p className="text-gray-600 leading-relaxed mb-5">
            Under the Antigua and Barbuda Data Protection Act 2013, you have the following rights:
          </p>
          <div className="space-y-3 mb-6">
            {[
              ['Right of Access', 'Request a copy of the personal data we hold about you.'],
              ['Right to Correction', 'Ask us to correct inaccurate or incomplete data.'],
              ['Right to Erasure', 'Ask us to delete your personal data where there is no longer a lawful basis to retain it.'],
              ['Right to Object', 'Object to processing carried out on the basis of legitimate interest.'],
              ['Right to Withdraw Consent', 'Where processing is based on consent, you may withdraw it at any time — this does not affect the lawfulness of prior processing.'],
            ].map(([title, desc]) => (
              <div key={title} className="flex gap-3">
                <span className="text-[#F59E0B] font-bold mt-0.5 shrink-0">✓</span>
                <p className="text-gray-600 text-sm"><span className="font-semibold text-[#1B3A5C]">{title}:</span> {desc}</p>
              </div>
            ))}
          </div>
          <div className="bg-blue-50 border border-blue-200 rounded-2xl p-5">
            <p className="text-gray-800">
              To exercise any of these rights, email{' '}
              <a href="mailto:rae.js.peters@gmail.com?subject=Data Request" className="text-[#1B3A5C] font-semibold hover:underline">
                rae.js.peters@gmail.com
              </a>{' '}
              with the subject line <strong>&ldquo;Data Request&rdquo;</strong>. We will respond within 30 days.
            </p>
          </div>
        </section>

        {/* 7. Security */}
        <section>
          <h2 className="text-2xl font-bold text-[#1B3A5C] mb-4">7. Security</h2>
          <p className="text-gray-600 leading-relaxed">
            We implement appropriate technical and organisational measures to protect your personal data against unauthorised access, accidental loss, or destruction, in accordance with Section 20 of the Data Protection Act 2013. All data is transmitted over encrypted HTTPS connections. Database access is restricted to authorised systems only. Driver&apos;s licence numbers, as sensitive government-issued identifiers, are stored with the same access controls as all other booking data and are not shared beyond what is required to process your rental.
          </p>
        </section>

        {/* 8. Cookies */}
        <section>
          <h2 className="text-2xl font-bold text-[#1B3A5C] mb-4">8. Cookies</h2>
          <p className="text-gray-600 leading-relaxed">
            We use a minimal number of cookies to operate this site. See our{' '}
            <a href="/cookie-policy" className="text-[#1B3A5C] hover:underline font-medium">Cookie Policy</a>{' '}
            for full details and how to manage your preferences.
          </p>
        </section>

        {/* 9. Supervisory authority */}
        <section>
          <h2 className="text-2xl font-bold text-[#1B3A5C] mb-4">9. Supervisory Authority</h2>
          <p className="text-gray-600 leading-relaxed">
            If you believe your data protection rights have not been respected, you have the right to lodge a complaint with the{' '}
            <strong>Office of the Information Commissioner, Antigua and Barbuda</strong>. We would, however, appreciate the opportunity to address your concerns directly — please contact us first at{' '}
            <a href="mailto:rae.js.peters@gmail.com" className="text-[#1B3A5C] hover:underline">rae.js.peters@gmail.com</a>.
          </p>
        </section>

        {/* 10. Contact */}
        <section>
          <h2 className="text-2xl font-bold text-[#1B3A5C] mb-4">10. Contact</h2>
          <p className="text-gray-600 leading-relaxed mb-4">For all privacy-related queries or data requests:</p>
          <div className="bg-white border border-gray-200 rounded-2xl p-5 shadow-sm text-gray-800 space-y-1">
            <p className="font-semibold text-[#1B3A5C]">Raymond Peters t/a Everyone Loves Raymond</p>
            <p>St. John&apos;s, Antigua and Barbuda</p>
            <p>Email: <a href="mailto:rae.js.peters@gmail.com?subject=Data Request" className="text-[#1B3A5C] hover:underline">rae.js.peters@gmail.com</a></p>
            <p>Phone: <a href="tel:+12687345338" className="text-[#1B3A5C] hover:underline">+1 (268) 734-5338</a></p>
          </div>
        </section>

      </div>
    </div>
  );
}
