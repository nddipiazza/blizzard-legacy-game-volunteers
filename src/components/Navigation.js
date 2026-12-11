'use client';

import { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useSession, signOut } from 'next-auth/react';
import { Bars3Icon, XMarkIcon } from '@heroicons/react/24/outline';

const primary = [
  { name: 'Ladder integrity', href: '/ladder-integrity' },
  { name: 'Co-op commanders', href: '/coop' },
  { name: 'Opportunities', href: '/opportunities' },
  { name: 'About', href: '/about' },
];

export default function Navigation() {
  const pathname = usePathname();
  const { data: session } = useSession();
  const [open, setOpen] = useState(false);

  const linkClass = (href) =>
    `text-sm transition-colors ${
      pathname === href || pathname.startsWith(href + '/') ? 'text-white' : 'text-slate-400 hover:text-white'
    }`;

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-slate-800/80 bg-slate-950/80 backdrop-blur">
      <nav className="mx-auto flex h-16 max-w-6xl items-center justify-between px-6">
        <Link href="/" className="flex items-center gap-2 text-white">
          <span className="grid h-7 w-7 place-items-center rounded-md bg-sky-500 font-mono text-xs font-bold text-slate-950">
            F2
          </span>
          <span className="font-semibold tracking-tight">FixSC2</span>
        </Link>

        <div className="hidden items-center gap-8 md:flex">
          {primary.map((item) => (
            <Link key={item.href} href={item.href} className={linkClass(item.href)}>
              {item.name}
            </Link>
          ))}
        </div>

        <div className="hidden items-center gap-3 md:flex">
          {session ? (
            <>
              <Link href="/dashboard" className={linkClass('/dashboard')}>
                Dashboard
              </Link>
              <button onClick={() => signOut()} className="text-sm text-slate-400 hover:text-white">
                Sign out
              </button>
            </>
          ) : (
            <>
              <Link href="/login" className="text-sm text-slate-400 hover:text-white">
                Sign in
              </Link>
              <Link
                href="/register"
                className="rounded-md bg-white px-3.5 py-1.5 text-sm font-medium text-slate-950 hover:bg-slate-200"
              >
                Volunteer
              </Link>
            </>
          )}
        </div>

        <button
          type="button"
          className="rounded-md p-2 text-slate-400 hover:text-white md:hidden"
          aria-controls="mobile-menu"
          aria-expanded={open}
          onClick={() => setOpen(!open)}
        >
          <span className="sr-only">Toggle menu</span>
          {open ? <XMarkIcon className="h-6 w-6" /> : <Bars3Icon className="h-6 w-6" />}
        </button>
      </nav>

      {open && (
        <div id="mobile-menu" className="border-t border-slate-800 bg-slate-950 px-6 py-4 md:hidden">
          <div className="flex flex-col gap-4">
            {primary.map((item) => (
              <Link key={item.href} href={item.href} className={linkClass(item.href)} onClick={() => setOpen(false)}>
                {item.name}
              </Link>
            ))}
            {session ? (
              <>
                <Link href="/dashboard" className={linkClass('/dashboard')} onClick={() => setOpen(false)}>
                  Dashboard
                </Link>
                <button onClick={() => signOut()} className="text-left text-sm text-slate-400 hover:text-white">
                  Sign out
                </button>
              </>
            ) : (
              <>
                <Link href="/login" className={linkClass('/login')} onClick={() => setOpen(false)}>
                  Sign in
                </Link>
                <Link href="/register" className={linkClass('/register')} onClick={() => setOpen(false)}>
                  Volunteer
                </Link>
              </>
            )}
          </div>
        </div>
      )}
    </header>
  );
}
