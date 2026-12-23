'use client';

// next
import dynamic from 'next/dynamic';

// loading component
import Loading from '@/components/common/Loading';
const loading = () => <Loading />;

// components / sections
import Header from '@/components/Header/Header';
const ScrollToTop = dynamic(() => import('@/components/common/ScrollToTop'));
const OurStory = dynamic(() => import('@/components/Story/OurStory'), {
  loading,
});
const Manifesto = dynamic(() => import('@/components/Manifesto/Manifesto'), {
  loading,
});
const Preparation = dynamic(
  () => import('@/components/Preparation/Preparation'),
  {
    loading,
  },
);
const SushiTypes = dynamic(() => import('@/components/SushiTypes/SushiTypes'), {
  loading,
});
const Testimonials = dynamic(
  () => import('@/components/Testimonials/Testimonials'),
  {
    loading,
  },
);
const Reservation = dynamic(
  () => import('@/components/Reservation/Reservation'),
  {
    loading,
  },
);
const Access = dynamic(() => import('@/components/Access/Access'), {
  loading,
});
const WorkWithUs = dynamic(() => import('@/components/WorkWithUs/WorkWithUs'), {
  loading,
});
const Footer = dynamic(() => import('@/components/Footer/Footer'), {
  loading,
});

export default function Home() {
  return (
    <>
      <Header />
      {/* clip: las animaciones de entrada (Reveal) desplazan los bloques ±50px
          y en movil eso desbordaria el ancho de la pagina */}
      <main className="overflow-x-clip">
        <OurStory />
        <Manifesto />
        <Preparation />
        <SushiTypes />
        <Testimonials />
        <Reservation />
        <Access />
        <WorkWithUs />
      </main>
      <Footer />
      <ScrollToTop />
    </>
  );
}
