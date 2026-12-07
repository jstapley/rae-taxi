'use client';

import { useState, useEffect } from 'react';
import { usePathname } from 'next/navigation';

const CONSENT_KEY = 'raetaxi_cookie_consent';

export default function CookieBanner() {
  const pathname = usePathname();
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    // Never show on admin routes
    if (pathname?.startsWith('/admin')) return;

    try {
      const saved = localStorage.getItem(CONSENT_KEY);
      if (!saved) {
        const timer = setTimeout(() => setVisible(true), 800);
        return () => clearTimeout(timer);
      }
    } catch (e) {}
  }, [pathname]);

  const accept = (level) => {
    try {
      localStorage.setItem(CONSENT_KEY, level);
    } catch (e) {}
    setVisible(false);
  };

  if (!visible) return null;

  return (
    <div className="fixed bottom-0 left-0 right-0 z-50 p-4 md:p-6">
      <div
        className="max-w-4xl mx-auto rounded-2xl shadow-2xl p-5 md:p-6"
        style={{ backgroundColor: '#1B3A5C', border: '1px solid rgba(255,255,255,0.1)' }}
      >
        <div className="flex flex-col md:flex-row items-start md:items-center gap-4">
          <div className="flex-1">
            <div className="flex items-center gap-2 mb-2">
              <span className="text-xl">🍪</span>
              <h3 className="font-bold text-white text-base">We use cookies</h3>
            </div>
            <p className="text-blue-200 text-sm leading-relaxed">
              This site uses necessary cookies to function correctly. See our{' '}
              <a href="/cookie-policy" className="text-[#F59E0B] hover:text-yellow-300 underline">
                Cookie Policy
              </a>{' '}
              and{' '}
              <a href="/privacy-policy" className="text-[#F59E0B] hover:text-yellow-300 underline">
                Privacy Policy
              </a>{' '}
              for details.
            </p>
          </div>
          <div className="flex-shrink-0 w-full md:w-auto flex flex-col sm:flex-row md:flex-col gap-2 min-w-[180px]">
            <button
              onClick={() => accept('all')}
              className="w-full px-6 py-3 rounded-xl font-semibold text-sm transition-colors whitespace-nowrap"
              style={{ backgroundColor: '#F59E0B', color: '#1B3A5C' }}
              onMouseOver={(e) => (e.currentTarget.style.backgroundColor = '#D97706')}
              onMouseOut={(e) => (e.currentTarget.style.backgroundColor = '#F59E0B')}
            >
              Accept All
            </button>
            <button
              onClick={() => accept('necessary')}
              className="w-full px-6 py-3 rounded-xl font-semibold text-sm transition-colors whitespace-nowrap"
              style={{ backgroundColor: 'rgba(255,255,255,0.1)', color: '#fff', border: '1px solid rgba(255,255,255,0.2)' }}
              onMouseOver={(e) => (e.currentTarget.style.backgroundColor = 'rgba(255,255,255,0.2)')}
              onMouseOut={(e) => (e.currentTarget.style.backgroundColor = 'rgba(255,255,255,0.1)')}
            >
              Necessary Only
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
