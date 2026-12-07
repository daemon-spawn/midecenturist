import type { Metadata } from 'next';
import type { ReactNode } from 'react';
import '@fontsource/poppins/300.css';
import '@fontsource/poppins/400.css';
import '@fontsource/poppins/500.css';
import '@fontsource/poppins/600.css';
import 'lenis/dist/lenis.css';
import './globals.css';
import { StoreProvider } from '@/context/StoreContext';
import { SmoothScroll } from '@/components/layout/SmoothScroll';
import { Header } from '@/components/layout/Header';
import { MenuOverlay } from '@/components/layout/MenuOverlay';
import { CartDrawer } from '@/components/layout/CartDrawer';
import { Cursor } from '@/components/layout/Cursor';
import { Footer } from '@/components/layout/Footer';

export const metadata: Metadata = {
  title: { default: 'Midcenturist SA — Objects that carry decades of story', template: '%s — Midcenturist SA' },
  description: 'Mid-century modern furniture and home décor. Curated, restored, and ready for your space.',
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body>
        <StoreProvider>
          <SmoothScroll>
            <Cursor />
            <MenuOverlay />
            <CartDrawer />
            <Header />
            <main>{children}</main>
            <Footer />
          </SmoothScroll>
        </StoreProvider>
      </body>
    </html>
  );
}
