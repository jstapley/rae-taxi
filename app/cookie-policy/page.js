export const metadata = {
  title: 'Cookie Policy — Everyone Loves Raymond Taxi & Rentals',
  description: 'Cookie Policy for privateluxurytransportationantigua.com — what cookies we set and how to manage them.',
};

export default function CookiePolicyPage() {
  return (
    <div className="min-h-screen bg-[#F8FAFC]">

      {/* Hero */}
      <div className="bg-[#1B3A5C] text-white py-14 px-4">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-4xl font-extrabold mb-3">Cookie Policy</h1>
          <p className="text-blue-200 text-lg">Last updated: December 2026</p>
        </div>
      </div>

      {/* Content */}
      <div className="max-w-4xl mx-auto px-4 py-14 space-y-12">

        {/* What are cookies */}
        <section>
          <h2 className="text-2xl font-bold text-[#1B3A5C] mb-4">What Are Cookies?</h2>
          <p className="text-gray-600 leading-relaxed">
            Cookies are small text files placed on your device when you visit a website. They allow the site to remember your preferences and understand how you interact with it. This Site uses a minimal number of cookies — we do not use advertising cookies or tracking cookies that follow you across other websites.
          </p>
        </section>

        {/* Cookies we use */}
        <section>
          <h2 className="text-2xl font-bold text-[#1B3A5C] mb-5">Cookies We Use</h2>

          <h3 className="text-lg font-bold text-[#1B3A5C] mb-2">Necessary Cookies</h3>
          <p className="text-gray-600 text-sm mb-4">
            These cookies are required for the site to function. They are set without requiring your consent, as permitted by applicable law.
          </p>
          <div className="overflow-x-auto mb-8">
            <table className="w-full text-sm border-collapse">
              <thead>
                <tr className="bg-gray-100">
                  <th className="text-left p-3 border border-gray-200 font-semibold text-[#1B3A5C]">Name</th>
                  <th className="text-left p-3 border border-gray-200 font-semibold text-[#1B3A5C]">Provider</th>
                  <th className="text-left p-3 border border-gray-200 font-semibold text-[#1B3A5C]">Purpose</th>
                  <th className="text-left p-3 border border-gray-200 font-semibold text-[#1B3A5C]">Duration</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td className="p-3 border border-gray-200 font-mono text-xs">raetaxi_cookie_consent</td>
                  <td className="p-3 border border-gray-200">This Site</td>
                  <td className="p-3 border border-gray-200">Stores your cookie preference so the banner does not reappear</td>
                  <td className="p-3 border border-gray-200">1 year (localStorage)</td>
                </tr>
              </tbody>
            </table>
          </div>

          <h3 className="text-lg font-bold text-[#1B3A5C] mb-2">Analytics Cookies</h3>
          <p className="text-gray-600 text-sm">
            We do not currently use any analytics cookies or tracking scripts. If we introduce analytics in the future, this policy will be updated and you will be asked for consent via the cookie banner.
          </p>
        </section>

        {/* Managing cookies */}
        <section>
          <h2 className="text-2xl font-bold text-[#1B3A5C] mb-4">Managing Your Preferences</h2>

          <h3 className="text-lg font-bold text-[#1B3A5C] mb-2">On This Site</h3>
          <p className="text-gray-600 leading-relaxed mb-5">
            When you first visit the Site, a cookie banner will appear. You can choose <strong>Accept All</strong> or <strong>Necessary Only</strong>. To reset your preference, clear your browser&apos;s localStorage and reload the page — the banner will reappear.
          </p>

          <h3 className="text-lg font-bold text-[#1B3A5C] mb-3">In Your Browser</h3>
          <p className="text-gray-600 leading-relaxed mb-4">
            You can also control or delete cookies through your browser settings:
          </p>
          <div className="space-y-3">
            {[
              ['Google Chrome', 'Settings → Privacy and security → Cookies and other site data'],
              ['Mozilla Firefox', 'Settings → Privacy & Security → Cookies and Site Data'],
              ['Apple Safari', 'Settings → Privacy → Manage Website Data'],
              ['Microsoft Edge', 'Settings → Cookies and site permissions → Cookies and site data'],
            ].map(([browser, path]) => (
              <div key={browser} className="flex gap-3 items-start">
                <span className="text-[#F59E0B] font-bold shrink-0 mt-0.5">→</span>
                <p className="text-gray-600 text-sm"><span className="font-semibold">{browser}:</span> {path}</p>
              </div>
            ))}
          </div>
        </section>

        {/* More info */}
        <section>
          <h2 className="text-2xl font-bold text-[#1B3A5C] mb-4">More Information</h2>
          <p className="text-gray-600 leading-relaxed">
            For more details on how we handle your personal data, see our{' '}
            <a href="/privacy-policy" className="text-[#1B3A5C] hover:underline font-medium">Privacy Policy</a>.
            For questions about this Cookie Policy, contact us at{' '}
            <a href="mailto:rae.js.peters@gmail.com" className="text-[#1B3A5C] hover:underline">rae.js.peters@gmail.com</a>.
          </p>
        </section>

      </div>
    </div>
  );
}
