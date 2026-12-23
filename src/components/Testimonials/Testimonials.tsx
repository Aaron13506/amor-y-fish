// next-intl
import { useTranslations } from 'next-intl';

// react-icons
import { FaStar, FaMapLocationDot } from 'react-icons/fa6';

// components
import Reveal from '@/components/common/Reveal';

// data
import testimonials from '@/data/testimonials.json';
import links from '@/data/links.json';

// iniciales del nombre, p. ej. "Jenny Nielsen" -> "JN"
const initials = (name: string) =>
  name
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((word) => word[0])
    .join('')
    .toUpperCase();

const Testimonials = () => {
  const t = useTranslations('Testimonials');
  return (
    <section
      id="reviews"
      className="flex flex-col items-center justify-center border-y border-borderGray/60 bg-bgGray py-[64px] md:py-[104px]"
    >
      <div className="mx-auto flex w-[1296px] max-w-[92%] flex-col items-center gap-[48px]">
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

        <div className="mt-10 flex w-full flex-col items-center justify-evenly gap-[72px] md:flex-row md:items-stretch md:gap-[20px] xl:justify-center xl:gap-[36px]">
          {testimonials.map((testimonial, i) => (
            <Reveal
              key={testimonial.id}
              effect={i === 0 ? 'fadeRTL' : i === 1 ? 'fadeIn' : 'fadeLTR'}
              delay={i === 1 ? 0 : 0.25}
              threshold={0.15}
              className="flex w-full max-w-[400px]"
            >
              <article className="mt-[-56px] flex w-full flex-col items-center">
                <div
                  aria-hidden="true"
                  className="relative z-[1] flex h-[112px] w-[112px] translate-y-1/2 select-none items-center justify-center rounded-full border border-tobacco bg-bgDarkGray text-[38px] leading-none text-accent shadow-lg"
                >
                  {initials(t(`${testimonial.id}Name`))}
                </div>
                <div className="flex h-full w-full flex-col items-center gap-6 rounded-[28px] border border-borderGray bg-tobaccoDark/90 px-8 pb-10 pt-20">
                  <div className="flex flex-col items-center justify-center gap-1.5">
                    <h3 className="text-[20px] text-brightWhite">
                      {t(`${testimonial.id}Name`)}
                    </h3>
                    <div
                      role="img"
                      aria-label={t('rating', { rating: testimonial.rating })}
                      className="flex gap-1 text-[17px] text-[#e0b34d]"
                    >
                      {[...Array(testimonial.rating)].map((_, s) => (
                        <FaStar key={s} />
                      ))}
                    </div>
                  </div>
                  <p className="text-center text-[clamp(15px,11px_+_0.5vw,17px)] leading-[1.7] text-brightWhite/85">
                    {t(`${testimonial.id}Testimonial`)}
                  </p>
                </div>
              </article>
            </Reveal>
          ))}
        </div>

        <Reveal threshold={0.15}>
          <div className="flex flex-col items-center gap-4 text-center">
            <p className="text-sm text-brightWhite/60">{t('source')}</p>
            <a
              href={links.reviews}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-3 rounded-full border border-accent/70 bg-accent/15 px-7 py-3 text-base text-brightWhite transition-all duration-300 hover:bg-accent hover:text-white"
            >
              <FaMapLocationDot aria-hidden="true" className="text-lg" />
              {t('googleMapsCta')}
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
};

export default Testimonials;
