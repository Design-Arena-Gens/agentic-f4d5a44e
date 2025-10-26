import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';

export type StatCardProps = {
  title: string;
  value: string | number;
  change?: string;
  icon?: React.ReactNode;
  accent?: string;
};

export function StatCard({ title, value, change, icon, accent }: StatCardProps) {
  return (
    <Card className="relative overflow-hidden">
      <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
        <CardTitle className="text-sm font-medium text-muted-foreground">{title}</CardTitle>
        {icon && <div className="text-primary/80">{icon}</div>}
      </CardHeader>
      <CardContent>
        <div className="text-3xl font-semibold text-white">{value}</div>
        {change && <CardDescription className="mt-2 text-emerald-400">{change}</CardDescription>}
      </CardContent>
      {accent && <div className={`pointer-events-none absolute inset-y-0 right-0 w-1 bg-gradient-to-b ${accent}`} />}
    </Card>
  );
}
