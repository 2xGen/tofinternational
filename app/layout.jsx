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
        'Youth tennis development tools, structured tennis methodology and practical coaching resources for tennis coaches, clubs and federations.',
      icons: siteIcons,
      openGraph: {
        title: 'TOF sports international',
        description:
          'Youth tennis development tools, structured tennis methodology and practical coaching resources for tennis coaches, clubs and federations.',
        type: 'website',
        locale: 'en',
      },
    }
  : {
      title: 'Youth Tennis Development Methodology | TOF Sports',
      description:
        'TOF Sports supports youth tennis development with a structured tennis methodology, practical coaching videos and digital tools for tennis coaches, clubs and federations.',
      icons: siteIcons,
      openGraph: {
        title: 'Youth Tennis Development Methodology | TOF Sports',
        description:
          'TOF Sports supports youth tennis development with a structured tennis methodology, practical coaching videos and digital tools for tennis coaches, clubs and federations.',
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
