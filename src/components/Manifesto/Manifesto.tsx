// next-intl
import { useTranslations } from 'next-intl';

// components
import Reveal from '@/components/common/Reveal';

const PILLARS = ['pillar1', 'pillar2', 'pillar3', 'pillar4'] as const;

const Manifesto = () => {
  const t = useTranslations('Manifesto');

  return (
    <section
      id="manifesto"
      className="relative flex flex-col items-center justify-center border-y border-borderGray/60 bg-bgGray py-[64px] md:py-[112px]"
    >
      <div className="mx-auto flex w-[1296px] max-w-[92%] flex-col gap-12 md:gap-16">
        <Reveal threshold={0.15}>
          <div className="mx-auto flex max-w-[780px] flex-col items-center gap-3 text-center">
            <span className="text-xs uppercase tracking-[0.25em] text-accent md:text-sm">
              {t('eyebrow')}
            </span>
            <h2 className="text-[clamp(34px,18px_+_2.8vw,56px)] leading-[1.1] text-brightWhite">
              {t('title')}
            </h2>
            <div className="mt-1 h-[2px] w-20 bg-gradient-to-r from-transparent via-accent to-transparent" />
          </div>
        </Reveal>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:gap-8">
          {PILLARS.map((pillar, index) => (
            <Reveal
              key={pillar}
              effect="fadeBTTS"
              delay={index * 0.08}
              threshold={0.15}
              className="flex"
            >
              <article className="flex w-full flex-col gap-4 rounded-[28px] border border-borderGray bg-tobaccoDark/90 p-7 transition-colors duration-300 hover:border-tobacco md:p-9">
                <div className="flex items-center gap-4">
                  <span className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-full border border-accent/40 bg-accent/15 text-sm tracking-widest text-accent">
                    0{index + 1}
                  </span>
                  <h3 className="text-[clamp(20px,14px_+_1vw,26px)] leading-[1.25] text-brightWhite">
                    {t(`${pillar}Title`)}
                  </h3>
                </div>
                <p className="text-[clamp(15px,12px_+_0.45vw,18px)] leading-[1.8] text-brightWhite/80">
                  {t(`${pillar}Text`)}
                </p>
              </article>
            </Reveal>
          ))}
        </div>

        <Reveal threshold={0.15}>
          <div className="mx-auto max-w-[900px] rounded-[28px] border border-tobacco/60 bg-gradient-to-r from-tobaccoDark via-bgDarkGray to-tobaccoDark px-6 py-8 text-center md:px-12 md:py-10">
            <p className="text-[clamp(18px,12px_+_1vw,24px)] leading-[1.6] text-brightWhite/95">
              {t('closing')}
            </p>
          </div>
        </Reveal>
      </div>
    </section>
  );
};

export default Manifesto;
