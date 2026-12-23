// next
import Image from 'next/image';
import Link from 'next/link';

// next-intl
import { useTranslations } from 'next-intl';

// fonts
import { bitter } from '@/ui/fonts';

// components
import SocialMediaLinks from './SocialMediaLinks';

// links
import links from '@/data/links.json';

const Footer = () => {
  const tHeader = useTranslations('Header');
  const t = useTranslations('Footer');

  return (
    <footer className="flex items-center justify-center border-t border-borderGray bg-bgDarkGray py-10">
      <div className="flex w-[1296px] max-w-[92%] flex-col gap-8">
        <div className="flex flex-col items-center justify-between gap-6 lg:flex-row">
          <Link
            href="/"
            className="flex flex-shrink-0 items-center justify-center gap-4 transition-opacity hover:opacity-90"
          >
            <Image
              src="/images/logo.png"
              alt={tHeader('logo')}
              width={96}
              height={96}
              sizes="96px"
              className="w-[72px] lg:w-[88px]"
            />
            <div className="flex flex-col">
              <p className="text-[clamp(24px,16px_+_1.4vw,36px)] leading-tight text-brightWhite">
                {tHeader('title')}
              </p>
              <span className="text-xs uppercase tracking-[0.2em] text-accent">
                Restaurante
              </span>
            </div>
          </Link>

          <SocialMediaLinks />
        </div>

        <div className="h-[1px] w-full bg-borderGray/70" />

        <div
          className={`${bitter.variable} font-bitter flex flex-col items-center justify-between gap-4 text-center text-sm text-brightWhite/70 md:flex-row md:text-left`}
        >
          <div className="flex flex-col gap-1">
            <p>
              Copyright © 2026 {t('brand')} · {t('rights')}
            </p>
            <p className="text-xs text-brightWhite/50">{t('company')}</p>
          </div>

          <nav className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-sm">
            <a
              href={links.onlineOrder}
              target="_blank"
              rel="noopener noreferrer"
              className="transition-colors hover:text-accent"
            >
              {t('menu')}
            </a>
            <Link
              href="/#trabaja-con-nosotros"
              className="transition-colors hover:text-accent"
            >
              {t('careers')}
            </Link>
            <Link
              href="/politica-de-privacidad"
              className="transition-colors hover:text-accent"
            >
              {t('privacy')}
            </Link>
          </nav>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
