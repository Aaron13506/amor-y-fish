// next
import Image from 'next/image';

// next-intl
import { useTranslations } from 'next-intl';

// components
import Reveal from '@/components/common/Reveal';

const OurStory = () => {
  const t = useTranslations('Story');

  return (
    <section
      id="story"
      className="relative flex items-center justify-center bg-bgDarkGray py-[64px] md:py-[112px]"
    >
      <div className="mx-auto grid w-[1296px] max-w-[92%] grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-14">
        <Reveal effect="fadeRTL" threshold={0.15} className="lg:col-span-5">
          <div className="relative overflow-hidden rounded-[28px] border border-borderGray bg-tobaccoDark shadow-2xl">
            <div className="relative aspect-square w-full">
              <Image
                src="/images/gallery/barco-12-completo.jpg"
                alt={t('imageAlt')}
                fill
                sizes="(max-width: 1024px) 92vw, 42vw"
                className="object-cover"
              />
              <div
                aria-hidden="true"
                className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-bgDarkGray/90 via-bgDarkGray/40 to-transparent"
              />
              <span className="absolute left-5 top-5 rounded-full border border-tobacco/80 bg-bgDarkGray/80 px-4 py-1 text-xs uppercase tracking-[0.2em] text-brightWhite backdrop-blur-sm">
                Est. 2021
              </span>
              <p className="absolute bottom-5 left-5 right-5 text-sm tracking-wide text-brightWhite/90">
                {t('caption')}
              </p>
            </div>
          </div>
        </Reveal>

        <Reveal
          effect="fadeLTR"
          delay={0.15}
          threshold={0.15}
          className="lg:col-span-7"
        >
          <div className="flex flex-col gap-6">
            <div className="flex flex-col gap-3">
              <span className="text-xs uppercase tracking-[0.25em] text-accent md:text-sm">
                {t('eyebrow')}
              </span>
              <h2 className="text-[clamp(34px,18px_+_2.8vw,56px)] leading-[1.1] text-brightWhite">
                {t('title')}
              </h2>
              <div className="mt-1 h-[2px] w-20 bg-gradient-to-r from-accent to-tobacco" />
            </div>

            <div className="flex flex-col gap-5 text-[clamp(16px,12px_+_0.55vw,19px)] leading-[1.85] text-brightWhite/85">
              <p>{t('p1')}</p>
              <p>{t('p2')}</p>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
};

export default OurStory;
