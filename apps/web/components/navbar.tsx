'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Moon, Sun, Menu } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { DASHBOARD_NAV } from '@/constants/navigation';
import { useTheme } from 'next-themes';
import { useState } from 'react';

export function Navbar() {
  const pathname = usePathname();
  const { theme, setTheme } = useTheme();
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-white/10 bg-slate-900/70 backdrop-blur-xl">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-r from-sky-500 to-purple-500 text-xl font-bold text-white">
            🌸
          </div>
          <div>
            <p className="text-sm font-semibold uppercase tracking-widest text-primary/80">EduBloom</p>
            <p className="text-xs text-muted-foreground">Nurturing Growth Through Data-Driven Guidance</p>
          </div>
        </div>
        <nav className="hidden items-center gap-6 text-sm font-semibold md:flex">
          {DASHBOARD_NAV.map(item => (
            <Link key={item.href} href={item.href} className={pathname === item.href ? 'text-white' : 'text-muted-foreground hover:text-white'}>
              {item.label}
            </Link>
          ))}
        </nav>
        <div className="flex items-center gap-3">
          <Button
            variant="ghost"
            size="icon"
            aria-label="Toggle theme"
            onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
          >
            {theme === 'dark' ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
          </Button>
          <Button asChild>
            <Link href="/login">Login</Link>
          </Button>
          <Button
            variant="ghost"
            size="icon"
            className="md:hidden"
            aria-label="Toggle navigation"
            onClick={() => setOpen(value => !value)}
          >
            <Menu className="h-5 w-5" />
          </Button>
        </div>
      </div>
      {open && (
        <nav className="border-t border-white/10 bg-slate-900/90 px-4 py-3 md:hidden">
          <div className="flex flex-col gap-2">
            {DASHBOARD_NAV.map(item => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                className={pathname === item.href ? 'text-white' : 'text-muted-foreground hover:text-white'}
              >
                {item.label}
              </Link>
            ))}
          </div>
        </nav>
      )}
    </header>
  );
}
