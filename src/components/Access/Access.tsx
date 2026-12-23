// next
import Image from 'next/image';

// next-intl
import { useTranslations } from 'next-intl';

// react-icons
import { FaMapLocationDot } from 'react-icons/fa6';

// components
import AccessInformation from './AccessInformation';
import Reveal from '@/components/common/Reveal';

// links
import links from '@/data/links.json';

const Access = () => {
  const t = useTranslations('Access');
  return (
    <section
      id="access"
      className="relative flex flex-col items-center justify-center border-y border-borderGray/60 bg-bgGray py-[64px] md:py-[112px]"
    >
      <Image
        src="/images/access/bg.jpg"
        alt=""
        aria-hidden="true"
        fill
        sizes="100vw"
        className="object-cover opacity-20"
      />
      <div className="relative mx-auto flex w-[1296px] max-w-[92%] flex-col items-center gap-12">
        <Reveal threshold={0.15}>
          <div className="flex flex-col items-center gap-3 text-center">
            <span className="text-xs uppercase tracking-[0.25em] text-accent md:text-sm">
              {t('eyebrow')}
            </span>
            <h2 className="text-[clamp(34px,18px_+_2.8vw,56px)] leading-[1.1] text-brightWhite">
              {t('title')}
            </h2>
            <div className="mt-1 h-[2px] w-20 bg-gradient-to-r from-transparent via-accent to-transparent" />
          </div>
        </Reveal>

        <div className="grid w-full grid-cols-1 items-stretch gap-8 lg:grid-cols-12">
          <Reveal effect="fadeRTL" threshold={0.15} className="flex lg:col-span-6">
            <AccessInformation />
          </Reveal>

          <Reveal effect="fadeLTR" threshold={0.15} className="flex lg:col-span-6">
            <div className="flex w-full flex-col justify-between gap-4 rounded-[28px] border border-borderGray bg-bgDarkGray/80 p-4 backdrop-blur-sm">
              <a
                href={links.directions}
                target="_blank"
                rel="noopener noreferrer"
                className="group relative block overflow-hidden rounded-[22px] border border-borderGray/70"
              >
                <Image
                  src="/images/access/map.png"
                  alt={t('mapAlt')}
                  width={700}
                  height={560}
                  sizes="(max-width: 1024px) 92vw, 45vw"
                  className="h-auto w-full object-cover transition-transform duration-500 group-hover:scale-[1.02]"
                />
              </a>
              <a
                href={links.directions}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex w-full items-center justify-center gap-3 rounded-full bg-accent px-6 py-3.5 text-base text-white transition-all duration-300 hover:bg-brightWhite hover:text-bgDarkGray"
              >
                <FaMapLocationDot aria-hidden="true" className="text-lg" />
                {t('googleMapsButton')}
              </a>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
};

export default Access;
