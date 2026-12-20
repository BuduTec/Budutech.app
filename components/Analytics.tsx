'use client';

import Script from 'next/script';
import { useEffect, useState } from 'react';
import { usePathname } from 'next/navigation';

declare global { interface Window { dataLayer?: Record<string, unknown>[]; gtag?: (...args: unknown[]) => void } }

// GA4: same NEXT_PUBLIC_GA_ID on blog.budutech.app and www.budutech.app.
// Subdomains of one root domain share the GA cookie automatically; in GA4
// Admin also add budutech.app under Configure your domains to prevent
// self-referrals. No ID hard-coded, no personal data in events.
// Consent Mode advanced: defaults denied, banner updates the choice.
export default function Analytics() {
  const gaId = process.env.NEXT_PUBLIC_GA_ID;
  const pathname = usePathname();
  const [choice, setChoice] = useState<string | null>('pending');
  useEffect(() => { setChoice(localStorage.getItem('budutech-consent')); }, []);
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      const a = (e.target as HTMLElement).closest('a');
      if (!a || !window.gtag) return;
      const href = a.getAttribute('href') || '';
      const label = a.dataset.analyticsLabel || a.textContent?.trim().slice(0, 80) || href;
      if (/wa\.me|whatsapp/i.test(href)) window.gtag('event', 'whatsapp_click', { link_url: href, link_text: label, page_path: location.pathname });
      else if (a.dataset.analyticsCta) window.gtag('event', 'cta_click', { cta_name: a.dataset.analyticsCta, link_url: href, link_text: label, page_path: location.pathname });
      else if (href.startsWith('tel:')) window.gtag('event', 'phone_click', { link_text: label, page_path: location.pathname });
      else if (href.startsWith('mailto:')) window.gtag('event', 'email_click', { link_text: label, page_path: location.pathname });
    };
    document.addEventListener('click', onClick);
    return () => document.removeEventListener('click', onClick);
  }, []);
  if (pathname?.startsWith('/annual-returns/interested') || pathname?.startsWith('/admin')) return null;
  if (!gaId || !/^G-[A-Z0-9]+$/.test(gaId)) return null;
  const decide = (v: string) => {
    localStorage.setItem('budutech-consent', v); setChoice(v);
    window.gtag?.('consent', 'update', { analytics_storage: v === 'granted' ? 'granted' : 'denied', ad_storage: 'denied', ad_user_data: 'denied', ad_personalization: 'denied' });
  };
  return (
    <>
      <Script strategy="afterInteractive" src={`https://www.googletagmanager.com/gtag/js?id=${gaId}`} />
      <Script id="gtag-init" strategy="afterInteractive" dangerouslySetInnerHTML={{ __html: `
        window.dataLayer = window.dataLayer || [];
        function gtag(){dataLayer.push(arguments);}
        window.gtag = gtag;
        var saved = null; try { saved = localStorage.getItem('budutech-consent'); } catch(e) {}
        gtag('consent', 'default', { ad_storage: 'denied', ad_user_data: 'denied', ad_personalization: 'denied', analytics_storage: saved === 'granted' ? 'granted' : 'denied', wait_for_update: 500 });
        gtag('js', new Date());
        gtag('config', '${gaId}', { anonymize_ip: true, cookie_domain: 'budutech.app' });
      ` }} />
      {choice === 'granted' && (
        <Script id="fb-pixel" strategy="afterInteractive" dangerouslySetInnerHTML={{ __html: `
          !function(f,b,e,v,n,t,s){if(f.fbq)return;n=f.fbq=function(){n.callMethod?n.callMethod.apply(n,arguments):n.queue.push(arguments)};if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';n.queue=[];t=b.createElement(e);t.async=!0;t.src=v;s=b.getElementsByTagName(e)[0];s.parentNode.insertBefore(t,s)}(window,document,'script','https://connect.facebook.net/en_US/fbevents.js');
          fbq('init','1915513149012218'); fbq('track','PageView');
        ` }} />
      )}
      {choice === null && (
        <div role="dialog" aria-label="Cookie consent" style={{ position: 'fixed', left: 16, right: 16, bottom: 16, zIndex: 60, maxWidth: 520, margin: '0 auto', background: '#0b1f3a', color: '#fff', borderRadius: 12, padding: 16, boxShadow: '0 8px 30px rgba(0,0,0,.3)', fontSize: 14 }}>
          <p style={{ margin: '0 0 12px' }}>We use analytics cookies to understand visits and improve BuduTech. No advertising cookies.</p>
          <div style={{ display: 'flex', gap: 8 }}>
            <button onClick={() => decide('granted')} style={{ background: '#16a34a', color: '#fff', border: 0, borderRadius: 8, padding: '8px 16px', cursor: 'pointer' }}>Accept</button>
            <button onClick={() => decide('denied')} style={{ background: 'transparent', color: '#fff', border: '1px solid #fff', borderRadius: 8, padding: '8px 16px', cursor: 'pointer' }}>Decline</button>
          </div>
        </div>
      )}
    </>
  );
}
