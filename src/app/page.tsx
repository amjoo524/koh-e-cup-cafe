import Image from 'next/image';
import Link from 'next/link';
import { CAFE_INFO, MOCK_ZONES } from '@/lib/mock-data';
import { PulseCard } from '@/components/pulse/PulseCard';
import { Navbar } from '@/components/landing/Navbar';
import { Footer } from '@/components/landing/Footer';
import { ZoneGallery } from '@/components/landing/ZoneGallery';
import { ScrollStory } from '@/components/landing/ScrollStory';

function Hero() {
  return (
    <section
      aria-labelledby="hero-title"
      className="relative isolate flex min-h-[88svh] items-end overflow-hidden bg-stone-900"
    >
      <Image
        src="/images/hero-cafe.jpg"
        alt="Inside Koh-e-Cup Cafe"
        fill
        priority
        sizes="100vw"
        className="object-cover"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-stone-950/90 via-stone-900/45 to-stone-900/25" />

      <div className="relative mx-auto w-full max-w-xl px-4 pb-10 pt-24 text-white">
        <div className="flex flex-wrap items-center gap-2 text-xs font-medium">
          <span className="rounded-full bg-white/15 px-3 py-1">{CAFE_INFO.locationLabel}</span>
          <span className="rounded-full bg-white/15 px-3 py-1">Today: {CAFE_INFO.todayHours}</span>
        </div>

        <h1 id="hero-title" className="mt-4 text-4xl font-bold tracking-tight sm:text-5xl">
          {CAFE_INFO.name}
        </h1>
        <p className="mt-3 max-w-md text-sm leading-relaxed text-stone-200 sm:text-base">
          {CAFE_INFO.tagline}
        </p>

        <div className="mt-6 flex flex-col gap-2.5 sm:flex-row">
          <Link
            href="/menu"
            className="flex-1 rounded-xl bg-amber-800 px-4 py-3 text-center text-sm font-semibold text-white transition hover:bg-amber-900"
          >
            Browse Menu
          </Link>
          <Link
            href="/order"
            className="flex-1 rounded-xl border border-white/60 bg-white px-4 py-3 text-center text-sm font-semibold text-stone-900 transition hover:bg-stone-100"
          >
            Order + Hold Seat
          </Link>
        </div>

        <a
          href="#chapter-origin"
          className="mt-6 inline-block text-xs font-medium text-stone-300 hover:text-white"
        >
          Scroll: follow the cup from bean to seat ↓
        </a>
      </div>
    </section>
  );
}

function OrderBanner() {
  return (
    <section aria-labelledby="order-banner-title" className="mx-auto max-w-xl px-4 py-10">
      <div className="relative isolate overflow-hidden rounded-2xl">
        <Image
          src="/images/order-pickup.jpg"
          alt=""
          fill
          sizes="(min-width: 640px) 576px, 100vw"
          className="object-cover"
        />
        <div className="absolute inset-0 bg-stone-900/65" />
        <div className="relative p-6 text-white">
          <h2 id="order-banner-title" className="text-2xl font-bold tracking-tight">
            Order ahead. Skip the wait.
          </h2>
          <p className="mt-2 text-sm text-stone-200">
            Pick your pickup time, choose a zone, and we hold your seat while your drink is made.
          </p>
          <div className="mt-5 flex flex-col gap-2.5 sm:flex-row">
            <Link
              href="/order"
              className="flex-1 rounded-xl bg-amber-800 px-4 py-3 text-center text-sm font-semibold text-white transition hover:bg-amber-900"
            >
              Order + Hold Seat
            </Link>
            <Link
              href="/menu"
              className="flex-1 rounded-xl border border-white/60 px-4 py-3 text-center text-sm font-semibold text-white transition hover:bg-white/10"
            >
              Browse Menu
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}

export default function HomePage() {
  return (
    <>
      <Navbar />
      <main className="bg-stone-100 text-stone-900">
        <Hero />

        <ScrollStory>
          <section
            id="pulse"
            aria-label="Live cafe status"
            className="mx-auto max-w-xl space-y-8 px-4 pb-6 pt-2"
          >
            <PulseCard zones={MOCK_ZONES} orderHref="/order" />
            <ZoneGallery zones={MOCK_ZONES} />
          </section>
        </ScrollStory>

        <OrderBanner />
      </main>
      <Footer />
    </>
  );
}