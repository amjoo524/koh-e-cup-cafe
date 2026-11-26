import { CAFE_INFO, MOCK_ZONES } from '@/lib/mock-data';
import { inter, montserrat } from '@/lib/fonts';
import { Navbar } from '@/components/landing/Navbar';
import { Footer } from '@/components/landing/Footer';
import { LandingShell } from '@/components/landing/LandingShell';
import { PulseCard } from '@/components/pulse/PulseCard';

export default function HomePage() {
  return (
    <div className={`${montserrat.variable} ${inter.variable} kc-landing`}>
      <Navbar />
      <main>
        <LandingShell cafeInfo={CAFE_INFO}>
          <PulseCard zones={MOCK_ZONES} orderHref="/order" />
        </LandingShell>
      </main>
      <Footer />
    </div>
  );
}
