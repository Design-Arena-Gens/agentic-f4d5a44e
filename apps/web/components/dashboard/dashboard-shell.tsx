import { Sidebar } from '@/components/sidebar';
import { RoleBadge } from '@/components/role-badge';
import { ROLE_GRADIENTS, ROLE_LABELS } from '@/constants/roles';
import { cn } from '@/lib/utils';

interface DashboardShellProps {
  role: keyof typeof ROLE_LABELS;
  title: string;
  subtitle: string;
  actions?: React.ReactNode;
  children: React.ReactNode;
}

export function DashboardShell({ role, title, subtitle, actions, children }: DashboardShellProps) {
  const gradient = ROLE_GRADIENTS[role] ?? 'from-slate-500 to-slate-700';

  return (
    <div className="flex min-h-screen">
      <Sidebar role={role} />
      <div className="flex-1 bg-slate-950/90">
        <div className={cn('relative border-b border-white/10 bg-gradient-to-r p-10 shadow-glass', gradient)}>
          <div className="absolute inset-0 bg-black/20" />
          <div className="relative z-10 mx-auto flex max-w-6xl flex-col gap-6">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div>
                <div className="flex items-center gap-3">
                  <RoleBadge role={role} />
                  <p className="text-xs uppercase tracking-[0.4em] text-white/70">EduBloom Intelligence</p>
                </div>
                <h1 className="mt-4 text-3xl font-semibold text-white">{title}</h1>
                <p className="text-sm text-white/80">{subtitle}</p>
              </div>
              {actions}
            </div>
          </div>
        </div>
        <div className="mx-auto w-full max-w-6xl px-4 py-10">
          {children}
        </div>
      </div>
    </div>
  );
}
