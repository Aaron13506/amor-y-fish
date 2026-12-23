'use client';

// react
import { useState } from 'react';

// next
import Link from 'next/link';

// next-intl
import { useTranslations } from 'next-intl';

// react-icons
import { FaPaperPlane, FaPaperclip, FaEnvelope } from 'react-icons/fa6';

// components
import Reveal from '@/components/common/Reveal';

// links
import links from '@/data/links.json';

const WorkWithUs = () => {
  const t = useTranslations('WorkWithUs');
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [cvFileName, setCvFileName] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const fullName = `${firstName.trim()} ${lastName.trim()}`.trim();
    const subject = encodeURIComponent(
      `Postulación Trabaja con Nosotros - ${fullName || 'Candidato'}`,
    );
    const bodyLines = [
      'Hola equipo de Amor & Fish Restaurante,',
      '',
      'Me gustaría postularme para formar parte de su equipo. Adjunto mi Curriculum Vitae y comparto mis datos de contacto:',
      '',
      `Nombre: ${firstName.trim()}`,
      `Apellido: ${lastName.trim()}`,
      `Teléfono: ${phone.trim()}`,
      `Correo: ${email.trim()}`,
      cvFileName ? `Curriculum Vitae a adjuntar: ${cvFileName}` : '',
      '',
      '¡Muchas gracias!',
    ].filter((line, i, arr) => !(line === '' && arr[i - 1] === ''));

    const mailtoUrl = `mailto:${links.email}?subject=${subject}&body=${encodeURIComponent(bodyLines.join('\n'))}`;
    setSubmitted(true);
    window.location.href = mailtoUrl;
  };

  return (
    <section
      id="trabaja-con-nosotros"
      className="flex items-center justify-center bg-bgDarkGray py-[64px] md:py-[112px]"
    >
      <div className="mx-auto flex w-[1296px] max-w-[92%] flex-col items-center gap-10">
        <Reveal threshold={0.15}>
          <div className="flex max-w-[760px] flex-col items-center gap-3 text-center">
            <span className="text-xs uppercase tracking-[0.25em] text-accent md:text-sm">
              {t('eyebrow')}
            </span>
            <h2 className="text-[clamp(34px,18px_+_2.8vw,56px)] leading-[1.1] text-brightWhite">
              {t('title')}
            </h2>
            <div className="my-1 h-[2px] w-20 bg-gradient-to-r from-transparent via-accent to-transparent" />
            <p className="text-[clamp(15px,12px_+_0.5vw,19px)] leading-[1.7] text-brightWhite/80">
              {t('description')}
            </p>
          </div>
        </Reveal>

        <Reveal effect="fadeBTTS" threshold={0.1} className="w-full max-w-[820px]">
          <form
            onSubmit={handleSubmit}
            className="flex flex-col gap-6 rounded-[28px] border border-borderGray bg-tobaccoDark/90 p-7 md:p-10"
          >
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
              <label className="flex flex-col gap-2 text-sm text-brightWhite/85">
                <span>{t('firstName')} *</span>
                <input
                  type="text"
                  required
                  value={firstName}
                  onChange={(e) => setFirstName(e.target.value)}
                  placeholder={t('firstNamePlaceholder')}
                  className="rounded-xl border border-borderGray bg-bgDarkGray/80 px-4 py-3 text-base text-brightWhite placeholder:text-brightWhite/35 focus:border-accent focus:outline-none"
                />
              </label>

              <label className="flex flex-col gap-2 text-sm text-brightWhite/85">
                <span>{t('lastName')} *</span>
                <input
                  type="text"
                  required
                  value={lastName}
                  onChange={(e) => setLastName(e.target.value)}
                  placeholder={t('lastNamePlaceholder')}
                  className="rounded-xl border border-borderGray bg-bgDarkGray/80 px-4 py-3 text-base text-brightWhite placeholder:text-brightWhite/35 focus:border-accent focus:outline-none"
                />
              </label>

              <label className="flex flex-col gap-2 text-sm text-brightWhite/85">
                <span>{t('phone')} *</span>
                <input
                  type="tel"
                  required
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder={t('phonePlaceholder')}
                  className="rounded-xl border border-borderGray bg-bgDarkGray/80 px-4 py-3 text-base text-brightWhite placeholder:text-brightWhite/35 focus:border-accent focus:outline-none"
                />
              </label>

              <label className="flex flex-col gap-2 text-sm text-brightWhite/85">
                <span>{t('email')} *</span>
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder={t('emailPlaceholder')}
                  className="rounded-xl border border-borderGray bg-bgDarkGray/80 px-4 py-3 text-base text-brightWhite placeholder:text-brightWhite/35 focus:border-accent focus:outline-none"
                />
              </label>
            </div>

            <div className="flex flex-col gap-2">
              <span className="text-sm text-brightWhite/85">{t('cv')}</span>
              <label className="flex cursor-pointer items-center justify-between gap-4 rounded-xl border border-dashed border-tobacco bg-bgDarkGray/60 px-4 py-3.5 text-sm text-brightWhite/80 transition-colors hover:border-accent">
                <span className="flex items-center gap-3 truncate">
                  <FaPaperclip aria-hidden="true" className="flex-shrink-0 text-accent" />
                  <span className="truncate">
                    {cvFileName
                      ? t('cvSelected', { fileName: cvFileName })
                      : t('cvPlaceholder')}
                  </span>
                </span>
                <input
                  type="file"
                  accept=".pdf,.doc,.docx"
                  onChange={(e) => {
                    const file = e.target.files?.[0];
                    setCvFileName(file ? file.name : '');
                  }}
                  className="sr-only"
                />
              </label>
              <p className="text-xs leading-relaxed text-brightWhite/55">
                {t('cvNote', { email: links.email })}
              </p>
            </div>

            {submitted && (
              <div
                role="status"
                className="rounded-xl border border-accent/50 bg-accent/15 px-4 py-3 text-sm text-brightWhite"
              >
                {cvFileName
                  ? t('sentNotice', { email: links.email, fileName: cvFileName })
                  : t('sentNoticeNoFile', { email: links.email })}
              </div>
            )}

            <div className="flex flex-col items-center gap-4 pt-2">
              <button
                type="submit"
                className="inline-flex w-full items-center justify-center gap-3 rounded-full bg-accent px-8 py-4 text-base text-white transition-all duration-300 hover:bg-brightWhite hover:text-bgDarkGray sm:w-auto"
              >
                <FaPaperPlane aria-hidden="true" />
                {t('submit')}
              </button>

              <div className="flex flex-wrap items-center justify-center gap-2 text-sm text-brightWhite/70">
                <span>{t('directEmailLabel')}</span>
                <a
                  href={`mailto:${links.email}?subject=${encodeURIComponent('Postulación - Trabaja con Nosotros')}`}
                  className="inline-flex items-center gap-1.5 text-accent underline underline-offset-4 transition-colors hover:text-brightWhite"
                >
                  <FaEnvelope aria-hidden="true" className="text-xs" />
                  {links.email}
                </a>
              </div>

              <p className="text-center text-xs text-brightWhite/55">
                {t('privacyPrefix')}{' '}
                <Link
                  href="/politica-de-privacidad"
                  className="text-brightWhite/85 underline underline-offset-4 transition-colors hover:text-accent"
                >
                  {t('privacyLink')}
                </Link>
                .
              </p>
            </div>
          </form>
        </Reveal>
      </div>
    </section>
  );
};

export default WorkWithUs;
