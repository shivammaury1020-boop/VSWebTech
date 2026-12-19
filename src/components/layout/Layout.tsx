import { useEffect, type ReactNode } from 'react';
import { useLocation } from 'react-router-dom';
import { AnnouncementBar } from '@/components/layout/AnnouncementBar';
import { FloatingWhatsApp } from '@/components/layout/FloatingWhatsApp';
import { Footer } from '@/components/layout/Footer';
import { Header } from '@/components/layout/Header';
import { trackPageView } from '@/lib/analytics';

export function Layout({ children }: { children: ReactNode }) {
  const location = useLocation();

  useEffect(() => {
    if (location.hash) {
      const targetId = location.hash.replace('#', '');
      const el = document.getElementById(targetId);
      if (el) {
        el.scrollIntoView({ behavior: 'smooth' });
      }
    } else {
      window.scrollTo({ top: 0, behavior: 'auto' });
    }
    trackPageView(`${location.pathname}${location.search}`, document.title);
  }, [location.pathname, location.search, location.hash]);

  return (
    <div className="relative flex min-h-screen flex-col bg-[#080D0B] text-[#9CA3AF]">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-lg focus:bg-[#B7FF45] focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-[#080D0B]"
      >
        Skip to main content
      </a>

      <AnnouncementBar />
      <Header />

      <main id="main-content" className="flex-1">
        {children}
      </main>

      <Footer />
      <FloatingWhatsApp />
    </div>
  );
}
