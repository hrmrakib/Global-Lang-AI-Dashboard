import React from 'react';
import { Card } from '../ui/Card';
import { cn } from '@/lib/utils';
import { LucideIcon } from 'lucide-react';

interface StatCardProps {
  title: string;
  value: string;
  trend?: string;
  isPositive?: boolean;
  icon: LucideIcon;
  subtitle?: string;
  className?: string;
}

export function StatCard({
  title,
  value,
  trend,
  isPositive = true,
  icon: Icon,
  subtitle,
  className,
}: StatCardProps) {
  return (
    <Card className={cn("p-6 flex flex-col justify-between", className)}>
      <div className="flex items-start justify-between">
        <div className="flex flex-col gap-1">
          <div className="flex items-center gap-2 text-blue-600">
            <Icon size={20} />
          </div>
          <span className="text-xs font-medium uppercase text-slate-500 mt-2">
            {title}
          </span>
        </div>
        {trend && (
          <div
            className={cn(
              "flex items-center gap-1 text-xs font-semibold rounded-full px-2 py-0.5",
              isPositive ? "bg-emerald-50 text-emerald-600" : "bg-red-50 text-red-600"
            )}
          >
            {isPositive ? '↗' : '↘'} {trend}
          </div>
        )}
        {!trend && subtitle && (
          <div className="text-xs font-medium text-slate-400 bg-slate-100 rounded-full px-2 py-0.5">
            {subtitle}
          </div>
        )}
      </div>
      <div className="mt-4">
        <h3 className="text-3xl font-bold text-slate-900">{value}</h3>
      </div>
    </Card>
  );
}
