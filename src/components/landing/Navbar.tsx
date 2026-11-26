import Image from 'next/image';
import Link from 'next/link';
import { CAFE_INFO } from '@/lib/mock-data';

export function Navbar() {
  return (
    <header className="sticky top-0 z-50 border-b border-stone-200 bg-stone-100/95">
      <nav
        aria-label="Main"
        className="mx-auto flex h-14 max-w-5xl items-center justify-between gap-2 px-4"
      >
        <Link
          href="/"
          aria-label={`${CAFE_INFO.name} home`}
          className="flex items-center gap-2 font-bold tracking-tight text-stone-900"
        >
          <Image
            src="/images/logo.png"
            alt=""
            width={32}
            height={32}
            className="h-8 w-8 rounded-full object-contain"
          />
          <span className="hidden text-sm min-[480px]:inline">{CAFE_INFO.name}</span>
        </Link>

        <div className="flex items-center gap-1 text-sm font-medium">
          <Link href="/menu" className="rounded-lg px-2.5 py-1.5 text-stone-700 hover:bg-stone-200">
            Menu
          </Link>
          <Link href="/visit" className="rounded-lg px-2.5 py-1.5 text-stone-700 hover:bg-stone-200">
            Visit
          </Link>
          <Link
            href="/order"
            className="rounded-lg bg-amber-800 px-3 py-1.5 text-white transition hover:bg-amber-900"
          >
            Order
          </Link>
          <Link
            href="/admin/login"
            className="ml-1 px-1.5 py-1.5 text-xs text-stone-500 hover:text-stone-800"
          >
            Staff
          </Link>
        </div>
      </nav>
    </header>
  );
}