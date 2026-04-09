import { TrendingUp, TrendingDown } from "lucide-react";
import type { LucideIcon } from "lucide-react";

interface KpiCardProps {
  title: string;
  value: string;
  trend: number;
  icon: LucideIcon;
  delay?: number;
}

export function KpiCard({ title, value, trend, icon: Icon, delay = 0 }: KpiCardProps) {
  const isPositive = trend >= 0;

  return (
    <div
      className="card-glow card-hover rounded-xl bg-card p-5 opacity-0 animate-fade-in"
      style={{ animationDelay: `${delay}ms` }}
    >
      <div className="flex items-center justify-between mb-3">
        <span className="text-xs font-medium text-muted-foreground uppercase tracking-wider">
          {title}
        </span>
        <div className="h-8 w-8 rounded-lg bg-primary/10 flex items-center justify-center">
          <Icon className="h-4 w-4 text-primary" />
        </div>
      </div>
      <div className="text-2xl font-bold text-foreground mb-1">{value}</div>
      <div className={`flex items-center gap-1 text-xs font-medium ${isPositive ? "text-success" : "text-destructive"}`}>
        {isPositive ? <TrendingUp className="h-3 w-3" /> : <TrendingDown className="h-3 w-3" />}
        <span>{isPositive ? "+" : ""}{trend}%</span>
        <span className="text-muted-foreground font-normal ml-1">vs mes anterior</span>
      </div>
    </div>
  );
}
