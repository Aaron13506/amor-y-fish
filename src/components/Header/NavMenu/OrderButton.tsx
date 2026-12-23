// next-intl
import { useTranslations } from 'next-intl';

// react-icons
import { FaUtensils } from 'react-icons/fa6';

// clsx
import clsx from 'clsx';

// links
import links from '@/data/links.json';

const OrderButton = ({ className }: { className?: string }) => {
  const t = useTranslations('NavMenu');
  return (
    <a
      href={links.onlineOrder}
      target="_blank"
      rel="noopener noreferrer"
      className={clsx(
        'flex items-center justify-center gap-2 rounded-full bg-accent px-4 py-1.5 text-[clamp(0.9rem,1.2vw,1.05rem)] text-white transition-all duration-300 hover:bg-brightWhite hover:text-bgDarkGray md:px-5',
        className,
      )}
    >
      <FaUtensils aria-hidden="true" className="text-[0.85em]" />
      {t('order')}
    </a>
  );
};

export default OrderButton;
