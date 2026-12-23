// next
import type { Metadata } from 'next';

// components
import PrivacyPolicyContent from '@/components/PrivacyPolicy/PrivacyPolicyContent';

export const metadata: Metadata = {
  title: 'Política de Privacidad | Amor & Fish Restaurante',
  description:
    'Política de Privacidad de Soluciones Aquatech, C.A. (Amor & Fish Restaurante) sobre el tratamiento de datos personales en www.amoryfish.com.',
};

export default function PrivacyPolicyPage() {
  return <PrivacyPolicyContent />;
}
