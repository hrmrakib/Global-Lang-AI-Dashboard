'use client';

import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { LayoutDashboard, Users, Cpu, LifeBuoy, CreditCard, LogOut, List, FileText, Video } from 'lucide-react';
import { Logo } from '../ui/Logo';
import { cn } from '@/lib/utils';

const navItems = [
  { name: 'Overview', href: '/dashboard/overview', icon: LayoutDashboard },
  { name: 'Users', href: '/dashboard/users', icon: Users },
  { name: 'Ai Model', href: '/dashboard/ai-model', icon: Cpu },
  { name: 'Daily Lesson', href: '/dashboard/daily-lesson', icon: Video },
  { name: 'Support', href: '/dashboard/support', icon: LifeBuoy },
  { name: 'Revenue', href: '/dashboard/revenue', icon: CreditCard },
  { name: 'FAQ', href: '/dashboard/faq', icon: List },
  { name: 'Legacy & Policy', href: '/dashboard/legacy-policy', icon: FileText },
];

export function Sidebar() {
  const pathname = usePathname();

  return (
    <aside className="w-64 border-r border-slate-200 bg-white flex flex-col h-full">
      <div className="h-16 flex items-center px-6">
        <Logo />
      </div>

      <nav className="flex-1 px-4 py-8 space-y-2">
        {navItems.map((item) => {
          const isActive = pathname === item.href;
          return (
            <Link
              key={item.name}
              href={item.href}
              className={cn(
                "flex items-center gap-3 px-4 py-2.5 rounded-lg text-sm font-medium transition-colors relative",
                isActive 
                  ? "text-blue-600 bg-blue-50/50" 
                  : "text-slate-600 hover:text-slate-900 hover:bg-slate-50"
              )}
            >
              <item.icon size={20} className={isActive ? "text-blue-600" : "text-slate-400"} />
              {item.name}
              {isActive && (
                <div className="absolute right-0 top-1/2 -translate-y-1/2 w-1 h-8 bg-blue-600 rounded-l-full" />
              )}
            </Link>
          );
        })}
      </nav>

      <div className="p-4 border-t border-slate-200">
        <Link
          href="/login"
          className="flex items-center gap-3 px-4 py-2 text-sm font-medium text-red-500 hover:bg-red-50 rounded-lg transition-colors"
        >
          <LogOut size={20} />
          Logout
        </Link>
      </div>
    </aside>
  );
}
