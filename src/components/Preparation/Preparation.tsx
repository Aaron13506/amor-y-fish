// next
import Image from 'next/image';

// next-intl
import { useTranslations } from 'next-intl';

// components
import Reveal from '../common/Reveal';

const Preparation = () => {
  const t = useTranslations('Preparation');
  return (
    <section className="relative flex min-h-[380px] w-full items-center justify-center overflow-hidden py-16 sm:min-h-[440px] md:min-h-[70vh]">
      <h2 className="sr-only">{t('title')}</h2>
      <Image
        src="/images/preparation/bg.jpg"
        alt=""
        aria-hidden="true"
        fill
        sizes="100vw"
        className="object-cover object-left"
      />
      {/* movil: velo parejo sobre toda la foto */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-bgDarkGray/75 md:hidden"
      />
      {/* escritorio: velo tabaco oscuro a la derecha donde vive la frase */}
      <div
        aria-hidden="true"
        className="absolute inset-0 hidden bg-gradient-to-l from-bgDarkGray/95 via-tobaccoDark/75 to-transparent md:block"
      />
      <div className="relative flex w-[1296px] max-w-[92%] justify-center md:justify-end">
        <Reveal
          threshold={0.15}
          className="flex max-w-[620px] flex-col items-center gap-5 rounded-[28px] border border-borderGray/60 bg-bgDarkGray/45 p-7 text-center backdrop-blur-[2px] md:items-start md:p-10 md:text-left"
        >
          <div className="h-[2px] w-16 bg-accent" />
          <p className="text-[clamp(22px,10px_+_2.4vw,42px)] uppercase leading-[1.3] tracking-[0.04em] text-brightWhite drop-shadow-md">
            {t('preparation')}
          </p>
        </Reveal>
      </div>
    </section>
  );
};

export default Preparation;
