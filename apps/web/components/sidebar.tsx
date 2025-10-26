'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { cn } from '@/lib/utils';
import { DASHBOARD_NAV } from '@/constants/navigation';
import { GraduationCap, Users, ShieldCheck, BarChart, Bell } from 'lucide-react';

const icons = {
  ADMIN: ShieldCheck,
  FACULTY: Users,
  STUDENT: GraduationCap,
  GUARDIAN: Bell,
  SUPERADMIN: BarChart
};

type SidebarProps = {
  role: string;
};

export function Sidebar({ role }: SidebarProps) {
  const pathname = usePathname();
  const Icon = icons[role as keyof typeof icons] ?? ShieldCheck;

  return (
    <aside className="hidden h-full w-64 flex-col border-r border-white/10 bg-slate-950/70 px-4 py-6 backdrop-blur-lg md:flex">
      <div className="mb-8 flex items-center gap-3">
        <div className="rounded-full bg-white/10 p-3">
          <Icon className="h-5 w-5 text-primary" />
        </div>
        <div>
          <p className="text-xs uppercase tracking-widest text-muted-foreground">Dashboard</p>
          <p className="text-sm font-semibold text-white">{role} Hub</p>
        </div>
      </div>
      <nav className="flex flex-col gap-2">
        {DASHBOARD_NAV.map(item => (
          <Link
            key={item.href}
            href={item.href}
            className={cn(
              'rounded-lg px-3 py-2 text-sm font-medium text-muted-foreground transition-colors hover:bg-white/5 hover:text-white',
              pathname === item.href && 'bg-white/10 text-white'
            )}
          >
            {item.label}
          </Link>
        ))}
      </nav>
    </aside>
  );
}
