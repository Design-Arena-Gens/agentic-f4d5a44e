import { Badge } from '@/components/ui/badge';
import { ROLE_GRADIENTS, ROLE_LABELS } from '@/constants/roles';
import { cn } from '@/lib/utils';

type RoleBadgeProps = {
  role: keyof typeof ROLE_LABELS;
};

export function RoleBadge({ role }: RoleBadgeProps) {
  const gradient = ROLE_GRADIENTS[role] ?? 'from-slate-600 to-slate-800';
  return (
    <Badge
      variant="outline"
      className={cn(
        'border-0 bg-gradient-to-r text-xs font-semibold uppercase tracking-wide text-white shadow-glass',
        gradient
      )}
    >
      {ROLE_LABELS[role]}
    </Badge>
  );
}
