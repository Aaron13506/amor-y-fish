'use client';

// next
import Image from 'next/image';
import Link from 'next/link';

// next-intl
import { useTranslations } from 'next-intl';

// react-icons
import { FaArrowLeft } from 'react-icons/fa6';

// components
import Footer from '@/components/Footer/Footer';

// links
import links from '@/data/links.json';

const PrivacyPolicyContent = () => {
  const t = useTranslations('PrivacyPolicy');
  const tHeader = useTranslations('Header');

  return (
    <div className="flex min-h-screen flex-col bg-bgDarkGray text-brightWhite">
      <header className="sticky top-0 z-40 border-b border-borderGray/60 bg-bgDarkGray/90 backdrop-blur-md">
        <div className="mx-auto flex w-[1296px] max-w-[92%] items-center justify-between py-4">
          <Link
            href="/"
            className="flex items-center gap-3 transition-opacity hover:opacity-90"
          >
            <Image
              src="/images/logo.png"
              alt={tHeader('logo')}
              width={48}
              height={48}
              sizes="48px"
              className="w-11"
            />
            <span className="text-xl text-brightWhite">{tHeader('title')}</span>
          </Link>

          <Link
            href="/"
            className="inline-flex items-center gap-2 rounded-full border border-borderGray bg-tobaccoDark px-5 py-2 text-sm text-brightWhite transition-colors hover:border-accent hover:text-accent"
          >
            <FaArrowLeft aria-hidden="true" className="text-xs" />
            {t('backHome')}
          </Link>
        </div>
      </header>

      <main className="mx-auto w-[920px] max-w-[92%] flex-1 py-14 md:py-20">
        <div className="mb-10 flex flex-col gap-3">
          <span className="text-xs uppercase tracking-[0.25em] text-accent md:text-sm">
            {t('eyebrow')}
          </span>
          <h1 className="text-[clamp(32px,18px_+_2.4vw,52px)] leading-[1.1] text-brightWhite">
            {t('title')}
          </h1>
          <div className="mt-1 h-[2px] w-20 bg-gradient-to-r from-accent to-tobacco" />
        </div>

        <article className="flex flex-col gap-8 rounded-[28px] border border-borderGray bg-tobaccoDark/80 p-7 text-[clamp(15px,12px_+_0.4vw,17px)] leading-[1.85] text-brightWhite/85 md:p-12">
          <p>{t('intro')}</p>

          <section className="flex flex-col gap-3">
            <h2 className="text-xl text-accent md:text-2xl">
              {t('section1Title')}
            </h2>
            <p>{t('section1Body')}</p>
          </section>

          <section className="flex flex-col gap-3">
            <h2 className="text-xl text-accent md:text-2xl">
              {t('section2Title')}
            </h2>
            <p>{t('section2Body')}</p>
          </section>

          <section className="flex flex-col gap-4">
            <h2 className="text-xl text-accent md:text-2xl">
              {t('section3Title')}
            </h2>
            <p>{t('section3Body')}</p>

            <dl className="grid grid-cols-1 gap-4 rounded-2xl border border-borderGray bg-bgDarkGray/70 p-6 sm:grid-cols-3">
              <div className="flex flex-col gap-1">
                <dt className="text-xs uppercase tracking-[0.18em] text-accent">
                  {t('serverHostLabel')}
                </dt>
                <dd className="text-sm text-brightWhite">
                  {t('serverHostValue')}
                </dd>
              </div>
              <div className="flex flex-col gap-1">
                <dt className="text-xs uppercase tracking-[0.18em] text-accent">
                  {t('serverLocationLabel')}
                </dt>
                <dd className="text-sm text-brightWhite">
                  {t('serverLocationValue')}
                </dd>
              </div>
              <div className="flex flex-col gap-1">
                <dt className="text-xs uppercase tracking-[0.18em] text-accent">
                  {t('serverWebLabel')}
                </dt>
                <dd className="text-sm text-brightWhite">
                  {t('serverWebValue')}
                </dd>
              </div>
            </dl>
          </section>

          <p className="border-t border-borderGray/70 pt-6 text-sm text-brightWhite/70">
            {t('contactPrompt')}{' '}
            <a
              href={`mailto:${links.email}`}
              className="text-accent underline underline-offset-4 hover:text-brightWhite"
            >
              {links.email}
            </a>
            .
          </p>
        </article>
      </main>

      <Footer />
    </div>
  );
};

export default PrivacyPolicyContent;
