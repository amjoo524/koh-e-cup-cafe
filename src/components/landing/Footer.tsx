import Image from 'next/image';
import Link from 'next/link';
import { CAFE_INFO } from '@/lib/mock-data';

export function Footer() {
  return (
    <footer className="border-t border-stone-200 bg-stone-50">
      <div className="mx-auto grid max-w-5xl gap-8 px-4 py-10 sm:grid-cols-[1fr_auto]">
        <div>
          <div className="flex items-center gap-2">
            <Image
              src="/images/logo.png"
              alt=""
              width={32}
              height={32}
              className="h-8 w-8 rounded-full object-contain"
            />
            <p className="font-bold text-stone-900">{CAFE_INFO.name}</p>
          </div>
          <address className="mt-4 space-y-1 text-sm not-italic text-stone-600">
            <p>{CAFE_INFO.address}</p>
            <p>Today: {CAFE_INFO.todayHours}</p>
            <p>
              <a
                href={`tel:${CAFE_INFO.phone.replace(/\s/g, '')}`}
                className="font-medium text-amber-800 hover:underline"
              >
                {CAFE_INFO.phone}
              </a>
            </p>
          </address>
          <nav aria-label="Footer" className="mt-5 flex flex-wrap gap-x-5 gap-y-2 text-sm font-medium text-stone-700">
            <Link href="/menu" className="hover:underline">Menu</Link>
            <Link href="/order" className="hover:underline">Order</Link>
            <Link href="/visit" className="hover:underline">Visit</Link>
            <Link href="/admin/login" className="text-stone-500 hover:underline">Staff login</Link>
          </nav>
        </div>

        <Link
          href="/visit"
          className="group relative hidden h-32 w-56 overflow-hidden rounded-xl sm:block"
        >
          <Image
            src="/images/visit-cafe.jpg"
            alt=""
            fill
            sizes="224px"
            className="object-cover transition group-hover:scale-105"
          />
          <span className="absolute inset-0 bg-stone-900/45" />
          <span className="absolute bottom-3 left-3 text-sm font-semibold text-white">
            Plan your visit →
          </span>
        </Link>
      </div>
      <p className="border-t border-stone-200 py-4 text-center text-xs text-stone-500">
     © {CAFE_INFO.name}. All rights reserved.
      </p>
    </footer>
  );
}