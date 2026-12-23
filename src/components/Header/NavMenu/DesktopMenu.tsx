// next-intl
import { useTranslations } from 'next-intl';

// clsx
import clsx from 'clsx';

// components
import OrderButton from './OrderButton';

// hover style
import { navHover } from '@/styles/navHover';

// menu items data
import menu from '@/data/navigation-menu.json';

const DesktopMenu = () => {
  const t = useTranslations('NavMenu');
  return (
    <nav className="hidden md:block">
      <h2 className="sr-only">{t('navigationMenu')}</h2>
      <ul className="flex items-center gap-4 lg:gap-5">
        {menu.map((item, i) => (
          <li key={i} className="flex items-center justify-center gap-4 lg:gap-5">
            <a
              href={`#${item}`}
              className={clsx(
                'relative text-[clamp(0.95rem,1.2vw,1.15rem)] text-brightWhite/90 transition-all duration-300 will-change-transform hover:text-accent',
                navHover,
              )}
            >
              {t(item)}
            </a>
            <div className="aspect-square w-1.5 select-none rounded-full bg-accent/80" />
          </li>
        ))}
        <li>
          <OrderButton />
        </li>
      </ul>
    </nav>
  );
};

export default DesktopMenu;
