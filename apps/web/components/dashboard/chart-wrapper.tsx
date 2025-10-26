import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

type ChartWrapperProps = {
  title: string;
  description?: string;
  children: React.ReactNode;
};

export function ChartWrapper({ title, description, children }: ChartWrapperProps) {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-base font-semibold text-white">{title}</CardTitle>
        {description && <p className="text-sm text-muted-foreground">{description}</p>}
      </CardHeader>
      <CardContent className="h-64 w-full">{children}</CardContent>
    </Card>
  );
}
