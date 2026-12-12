import { Analytics } from '@vercel/analytics/next';
import { Poppins } from 'next/font/google';
import ConditionalNavbar from '@/components/ConditionalNavbar';
import ConditionalFooter from '@/components/ConditionalFooter';
import ConditionalCookieConsent from '@/components/ConditionalCookieConsent';
import Providers from '@/components/Providers';
import HtmlLang from '@/components/HtmlLang';
import { Toaster } from '@/components/ui/toaster';
import { MAINTENANCE_MODE } from '@/config/site';
import './globals.css';

const poppins = Poppins({
  subsets: ['latin'],
  weight: ['400', '600'],
  variable: '--font-poppins',
  display: 'swap',
});

const siteIcons = {
  icon: 'https://toftennis.nl/wp-content/uploads/2024/04/TOF-logo.svg',
  shortcut: 'https://toftennis.nl/wp-content/uploads/2024/04/TOF-logo.svg',
  apple: 'https://toftennis.nl/wp-content/uploads/2024/04/TOF-logo.svg',
};

export const metadata = MAINTENANCE_MODE
  ? {
      title: 'TOF sports international',
      description:
        'Practical tools, structured development methods and engaging activities for tennis and padel coaches, clubs and academies.',
      icons: siteIcons,
      openGraph: {
        title: 'TOF sports international',
        description:
          'Practical tools, structured development methods and engaging activities for tennis and padel coaches, clubs and academies.',
        type: 'website',
        locale: 'en',
      },
    }
  : {
      title: 'TOF sports international — Structured development. Engaging coaching.',
      description:
        'TOF Sports brings structure to player development through a proven coaching methodology, clear learning objectives and practical training tools.',
      icons: siteIcons,
      openGraph: {
        title: 'TOF sports international — Structured development. Engaging coaching.',
        description:
          'TOF Sports brings structure to player development through a proven coaching methodology, clear learning objectives and practical training tools.',
        type: 'website',
        locale: 'en',
      },
    };

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={poppins.variable}>
      <body className="flex min-h-screen flex-col bg-tof-indigo font-sans font-normal text-white">
        <Providers>
          <HtmlLang />
          {!MAINTENANCE_MODE && <ConditionalNavbar />}
          <main className="flex-grow">{children}</main>
          {!MAINTENANCE_MODE && <ConditionalFooter />}
          {!MAINTENANCE_MODE && <ConditionalCookieConsent />}
          {!MAINTENANCE_MODE && <Toaster />}
        </Providers>
        <Analytics />
      </body>
    </html>
  );
}
