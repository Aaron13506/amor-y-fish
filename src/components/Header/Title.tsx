// next-intl
import { useTranslations } from 'next-intl';

// react-icons
import { FaWhatsapp, FaUtensils } from 'react-icons/fa6';

// links
import links from '@/data/links.json';

const Title = () => {
  const t = useTranslations('Header');
  const tNav = useTranslations('NavMenu');
  const tRes = useTranslations('Reservation');

  return (
    <div className="pointer-events-none absolute left-[5%] right-[5%] top-1/2 z-[1] flex max-w-[780px] -translate-y-1/2 select-none flex-col items-start gap-3 text-brightWhite drop-shadow-md md:left-[8%] md:right-auto md:top-[48%] md:gap-5">
      <span className="rounded-full border border-tobacco/70 bg-bgDarkGray/75 px-4 py-1.5 text-[11px] uppercase tracking-[0.22em] text-brightWhite/90 backdrop-blur-sm md:text-xs">
        {t('eyebrow')}
      </span>
      <h1 className="rounded-[28px] bg-[linear-gradient(to_right,rgba(15,13,13,0.72),rgba(15,13,13,0.25),transparent)] px-5 py-2 text-[clamp(2.2rem,1.4rem_+_4.5vw,5.25rem)] leading-[1.02] first-letter:text-[1.25em] first-letter:text-accent md:px-8 md:py-3">
        {t('title')}
      </h1>
      <p className="max-w-[640px] rounded-[24px] bg-[linear-gradient(to_right,rgba(15,13,13,0.72),rgba(15,13,13,0.2),transparent)] px-5 py-2 text-[clamp(1rem,0.65rem_+_1.4vw,1.85rem)] leading-[1.35] text-brightWhite/95 md:ml-4 md:px-7">
        {t('subTitle')}
      </p>
      <div className="pointer-events-auto mt-2 flex flex-wrap items-center gap-3 md:ml-4 md:gap-4">
        <a
          href={links.onlineOrder}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2.5 rounded-full bg-accent px-6 py-3 text-sm font-medium tracking-wide text-white shadow-lg transition-all duration-300 hover:bg-accentHover md:px-7 md:py-3.5 md:text-base"
        >
          <FaUtensils aria-hidden="true" className="text-[0.95em]" />
          {tNav('order')}
        </a>
        <a
          href={links.whatsapp}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2.5 rounded-full border border-brightWhite/40 bg-bgDarkGray/75 px-6 py-3 text-sm font-medium tracking-wide text-brightWhite backdrop-blur-sm transition-all duration-300 hover:border-accent hover:bg-tobaccoDark md:px-7 md:py-3.5 md:text-base"
        >
          <FaWhatsapp aria-hidden="true" className="text-[1.15em] text-accent" />
          {tRes('whatsappButton')}
        </a>
      </div>
    </div>
  );
};

export default Title;
