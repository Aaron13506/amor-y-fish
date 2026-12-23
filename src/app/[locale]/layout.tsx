// next
import type { Metadata } from 'next';

// next-intl
import { NextIntlClientProvider } from 'next-intl';

// clsx
import clsx from 'clsx';

// tailwind styles
import '@/styles/globals.css';

// fonts
import { bitter } from '@/ui/fonts';

// olaclick
import { withOlaClickPrices, PRICE_REVALIDATE } from '@/utility/olaclick';

// vercel analytics
import { Analytics } from '@vercel/analytics/next';

// metadata
export const metadata: Metadata = {
  title: 'Amor & Fish Restaurante',
  description:
    'Amor & Fish Restaurante - Cocina Nikkei (japonesa-peruana) con calidez y corazón venezolano en Los Chaguaramos, Caracas. Sushi, ceviches, barcos y degustaciones.',
  keywords: [
    'sushi',
    'mariscos',
    'cocina nikkei',
    'restaurante',
    'restaurante de mariscos',
    'restaurante de sushi',
    'amor y fish',
    'los chaguaramos caracas',
  ],
  icons: { icon: '/images/favicon.png' },
  metadataBase: new URL('https://www.amoryfish.com'),
  openGraph: {
    type: 'website',
    locale: 'es_ES',
    url: '/',
    title: 'Amor & Fish Restaurante',
    siteName: 'Amor & Fish Restaurante',
    description:
      'Amor & Fish Restaurante - Cocina Nikkei (japonesa-peruana) con calidez y corazón venezolano en Los Chaguaramos, Caracas. Sushi, ceviches, barcos y degustaciones.',
    images: {
      url: '/images/screenshots/home.webp',
      alt: 'Amor & Fish Restaurante',
      width: 1200,
      height: 654,
      type: 'image/webp',
      secureUrl: '/images/screenshots/home.webp',
    },
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Amor & Fish Restaurante',
    description:
      'Amor & Fish Restaurante - Cocina Nikkei (japonesa-peruana) con calidez y corazón venezolano en Los Chaguaramos, Caracas.',
    images: '/images/screenshots/home.webp',
  },
};

export function generateStaticParams() {
  return [{ locale: 'es' }];
}

// la pagina se regenera cada hora para recoger los precios de OlaClick
export const revalidate = PRICE_REVALIDATE;

export default async function LocaleLayout({
  children,
  params: { locale },
}: {
  children: React.ReactNode;
  params: { locale: string };
}) {
  let messages;
  try {
    messages = (await import(`@/messages/${locale}.json`)).default;
    messages = await withOlaClickPrices(messages);
  } catch (error) {}
  return (
    <html lang={locale} className="scroll-smooth">
      <body className={clsx('bg-bgDarkGray text-brightWhite', bitter.className)}>
        <NextIntlClientProvider locale={locale} messages={messages}>
          {children}
        </NextIntlClientProvider>
        <Analytics />
      </body>
    </html>
  );
}
