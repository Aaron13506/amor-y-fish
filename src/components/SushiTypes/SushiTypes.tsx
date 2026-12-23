// next
import Image from 'next/image';

// next-intl
import { useTranslations } from 'next-intl';

// clsx
import clsx from 'clsx';

// components
import Reveal from '@/components/common/Reveal';

// data
import sushiTypes from '@/data/sushi-types.json';
import gallery from '@/data/gallery.json';

const SushiTypes = () => {
  const t = useTranslations('SushiTypes');
  return (
    <section
      id="especialidades"
      className="flex flex-col items-center justify-center gap-[32px] bg-bgDarkGray py-[64px] md:gap-[56px] md:py-[104px]"
    >
      <Reveal threshold={0.15} className="w-[1296px] max-w-[92%]">
        <div className="flex flex-col items-center justify-center gap-3 pb-2 text-center">
          <span className="text-xs uppercase tracking-[0.25em] text-accent md:text-sm">
            {t('eyebrow')}
          </span>
          <h2 className="text-[clamp(34px,18px_+_2.8vw,56px)] leading-[1.1] text-brightWhite">
            {t('title')}
          </h2>
          <div className="my-1 h-[2px] w-20 bg-gradient-to-r from-transparent via-accent to-transparent" />
          <p className="max-w-[820px] text-[clamp(16px,12px_+_0.6vw,21px)] leading-[1.7] text-brightWhite/75">
            {t('intro')}
          </p>
        </div>
      </Reveal>

      <div className="flex w-[1296px] max-w-[92%] flex-col gap-[24px] md:gap-[36px]">
        {sushiTypes.map((item, i) => (
          <article
            className={clsx(
              'flex w-full flex-col gap-[20px] md:gap-[36px]',
              i % 2 ? 'md:flex-row' : 'md:flex-row-reverse',
            )}
            key={item.title}
          >
            <Reveal threshold={0.15}>
              <div className="relative aspect-[4/3] h-auto w-full flex-shrink-0 overflow-hidden rounded-[28px] border border-borderGray bg-tobaccoDark md:aspect-square md:w-[240px] xl:w-[300px]">
                <Image
                  src={item.image}
                  alt={t(`${item.title}Title`)}
                  fill
                  sizes="(max-width: 768px) 92vw, 300px"
                  className="h-full w-full object-cover transition-transform duration-700 hover:scale-105"
                />
              </div>
            </Reveal>
            <Reveal
              delay={0.15}
              threshold={0.15}
              effect={i % 2 ? 'fadeLTR' : 'fadeRTL'}
              className="flex flex-1"
            >
              <div className="flex w-full flex-col items-center justify-center gap-3 rounded-[28px] border border-borderGray bg-tobaccoDark/85 p-8 md:items-start md:px-10 lg:px-14">
                <h3 className="text-[clamp(26px,12px_+_1.8vw,38px)] text-accent">
                  {t(`${item.title}Title`)}
                </h3>
                <p className="text-center text-[clamp(16px,11px_+_0.75vw,22px)] leading-[1.7] text-brightWhite/85 md:text-left">
                  {t(`${item.title}Description`)}
                </p>
              </div>
            </Reveal>
          </article>
        ))}
      </div>

      {/* Galeria de Barcos y Degustaciones */}
      <div className="mt-8 flex w-[1296px] max-w-[92%] flex-col gap-8 md:mt-12 md:gap-10">
        <Reveal threshold={0.15}>
          <div className="flex flex-col items-center gap-3 text-center">
            <span className="text-xs uppercase tracking-[0.25em] text-accent md:text-sm">
              {t('galleryEyebrow')}
            </span>
            <h3 className="text-[clamp(28px,14px_+_2.2vw,44px)] leading-[1.15] text-brightWhite">
              {t('galleryTitle')}
            </h3>
            <p className="max-w-[720px] text-[clamp(15px,12px_+_0.5vw,19px)] leading-[1.65] text-brightWhite/75">
              {t('gallerySubtitle')}
            </p>
          </div>
        </Reveal>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 lg:gap-6">
          {gallery.map((photo, index) => (
            <Reveal
              key={photo.id}
              effect="scaleUpS"
              delay={index * 0.06}
              threshold={0.1}
            >
              <figure className="group relative aspect-square overflow-hidden rounded-[24px] border border-borderGray bg-tobaccoDark">
                <Image
                  src={photo.image}
                  alt={t(`gallery.${photo.id}`)}
                  fill
                  sizes="(max-width: 640px) 92vw, (max-width: 1024px) 46vw, 30vw"
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <figcaption className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-bgDarkGray/90 via-bgDarkGray/55 to-transparent px-5 pb-4 pt-12 text-sm text-brightWhite/95">
                  {t(`gallery.${photo.id}`)}
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
};

export default SushiTypes;
