// next-intl
import { useTranslations } from 'next-intl';

// react-icons
import { FaUtensils, FaWhatsapp } from 'react-icons/fa6';

// components
import Reveal from '@/components/common/Reveal';

// data
import phone from '@/data/phone.json';
import links from '@/data/links.json';

const Reservation = () => {
  const t = useTranslations('Reservation');
  return (
    <section
      id="reservations"
      className="flex flex-col items-center justify-center bg-bgDarkGray py-[64px] md:py-[112px]"
    >
      <div className="mx-auto flex w-[1296px] max-w-[92%] flex-col items-center gap-12">
        <Reveal threshold={0.15}>
          <div className="flex max-w-[780px] flex-col items-center gap-3 text-center">
            <span className="text-xs uppercase tracking-[0.25em] text-accent md:text-sm">
              {t('eyebrow')}
            </span>
            <h2 className="text-[clamp(34px,18px_+_2.8vw,56px)] leading-[1.1] text-brightWhite">
              {t('title')}
            </h2>
            <div className="my-1 h-[2px] w-20 bg-gradient-to-r from-transparent via-accent to-transparent" />
            <p className="text-[clamp(16px,12px_+_0.55vw,20px)] leading-[1.7] text-brightWhite/80">
              {t('description')}
            </p>
          </div>
        </Reveal>

        <div className="grid w-full grid-cols-1 gap-6 md:grid-cols-2 lg:gap-8">
          {/* Nuestro Menu */}
          <Reveal effect="fadeRTL" threshold={0.15} className="flex">
            <div className="flex w-full flex-col items-center justify-between gap-7 rounded-[28px] border border-borderGray bg-tobaccoDark/90 p-8 text-center md:p-10">
              <div className="flex flex-col items-center gap-4">
                <div className="flex h-14 w-14 items-center justify-center rounded-full border border-accent/40 bg-accent/15 text-2xl text-accent">
                  <FaUtensils aria-hidden="true" />
                </div>
                <h3 className="text-[clamp(24px,14px_+_1.4vw,34px)] text-brightWhite">
                  {t('menuCardTitle')}
                </h3>
                <p className="max-w-[440px] text-[clamp(15px,12px_+_0.45vw,18px)] leading-[1.7] text-brightWhite/80">
                  {t('menuCardDescription')}
                </p>
              </div>
              <a
                href={links.onlineOrder}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex w-full max-w-[340px] items-center justify-center gap-3 rounded-full bg-accent px-8 py-4 text-lg text-white transition-all duration-300 hover:bg-brightWhite hover:text-bgDarkGray"
              >
                <FaUtensils aria-hidden="true" />
                {t('buttonText')}
              </a>
            </div>
          </Reveal>

          {/* Reservaciones por WhatsApp */}
          <Reveal effect="fadeLTR" delay={0.1} threshold={0.15} className="flex">
            <div className="flex w-full flex-col items-center justify-between gap-7 rounded-[28px] border border-tobacco/70 bg-gradient-to-b from-tobaccoDark to-bgGray p-8 text-center md:p-10">
              <div className="flex flex-col items-center gap-4">
                <div className="flex h-14 w-14 items-center justify-center rounded-full border border-accent/40 bg-accent/15 text-2xl text-accent">
                  <FaWhatsapp aria-hidden="true" />
                </div>
                <h3 className="text-[clamp(24px,14px_+_1.4vw,34px)] text-brightWhite">
                  {t('reserveCardTitle')}
                </h3>
                <p className="max-w-[440px] text-[clamp(15px,12px_+_0.45vw,18px)] leading-[1.7] text-brightWhite/80">
                  {t('reserveCardDescription')}
                </p>
              </div>
              <div className="flex w-full flex-col items-center gap-3">
                <a
                  href={links.whatsapp}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex w-full max-w-[340px] items-center justify-center gap-3 rounded-full border border-accent bg-accent px-8 py-4 text-lg text-white transition-all duration-300 hover:bg-brightWhite hover:text-bgDarkGray"
                >
                  <FaWhatsapp aria-hidden="true" className="text-xl" />
                  {t('whatsappButton')}
                </a>
                <a
                  href={links.whatsapp}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-base tracking-wide text-brightWhite/80 transition-colors hover:text-accent"
                >
                  {t('phoneTitle')}:{' '}
                  <span className="text-brightWhite">{phone.phoneNumber}</span>
                </a>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
};

export default Reservation;
