// next-intl
import { useTranslations } from 'next-intl';

// react-icons
import {
  FaLocationDot,
  FaClock,
  FaWhatsapp,
  FaEnvelope,
} from 'react-icons/fa6';

// data
import phone from '@/data/phone.json';
import links from '@/data/links.json';

const AccessInformation = () => {
  const t = useTranslations('Access');
  return (
    <div className="flex w-full flex-col justify-center gap-7 rounded-[28px] border border-borderGray bg-tobaccoDark/90 p-7 backdrop-blur-sm md:p-10">
      <div className="flex items-start gap-4">
        <FaLocationDot
          aria-hidden="true"
          className="mt-1.5 flex-shrink-0 text-xl text-accent"
        />
        <div className="flex flex-col gap-1">
          <h3 className="text-xs uppercase tracking-[0.2em] text-accent md:text-sm">
            {t('addressTitle')}
          </h3>
          <p className="text-[clamp(16px,12px_+_0.55vw,20px)] leading-[1.6] text-brightWhite/90">
            {t('addressText')}
          </p>
        </div>
      </div>

      <div className="h-[1px] w-full bg-borderGray/70" />

      <div className="flex items-start gap-4">
        <FaClock
          aria-hidden="true"
          className="mt-1.5 flex-shrink-0 text-xl text-accent"
        />
        <div className="flex flex-col gap-1">
          <h3 className="text-xs uppercase tracking-[0.2em] text-accent md:text-sm">
            {t('accessTitle')}
          </h3>
          <p className="text-[clamp(16px,12px_+_0.55vw,20px)] leading-[1.6] text-brightWhite/90">
            {t('accessText')}
          </p>
        </div>
      </div>

      <div className="h-[1px] w-full bg-borderGray/70" />

      <div className="flex items-start gap-4">
        <FaWhatsapp
          aria-hidden="true"
          className="mt-1.5 flex-shrink-0 text-xl text-accent"
        />
        <div className="flex flex-col gap-1">
          <h3 className="text-xs uppercase tracking-[0.2em] text-accent md:text-sm">
            {t('enquiryTitle')}
          </h3>
          <a
            href={links.whatsappDirect}
            target="_blank"
            rel="noopener noreferrer"
            className="text-[clamp(18px,13px_+_0.6vw,22px)] text-brightWhite transition-colors hover:text-accent"
          >
            {phone.phoneNumber}
          </a>
        </div>
      </div>

      <div className="h-[1px] w-full bg-borderGray/70" />

      <div className="flex items-start gap-4">
        <FaEnvelope
          aria-hidden="true"
          className="mt-1.5 flex-shrink-0 text-xl text-accent"
        />
        <div className="flex flex-col gap-1">
          <h3 className="text-xs uppercase tracking-[0.2em] text-accent md:text-sm">
            {t('emailTitle')}
          </h3>
          <a
            href={`mailto:${links.email}`}
            className="break-all text-[clamp(16px,12px_+_0.55vw,20px)] text-brightWhite transition-colors hover:text-accent"
          >
            {links.email}
          </a>
        </div>
      </div>
    </div>
  );
};

export default AccessInformation;
