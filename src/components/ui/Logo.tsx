import React from 'react';
import { Globe2 } from 'lucide-react';
import { cn } from '@/lib/utils';

interface LogoProps {
  className?: string;
  dark?: boolean;
}

export function Logo({ className, dark = false }: LogoProps) {
  return (
    <div className={cn("flex items-center gap-2", className)}>
      <div className="relative flex items-center justify-center w-10 h-10 rounded-lg bg-blue-600 text-white">
        <Globe2 size={24} />
      </div>
      <span className={cn("text-xl font-bold tracking-tight", dark ? "text-slate-900" : "text-blue-600")}>
        GlobalLang AI
      </span>
    </div>
  );
}
