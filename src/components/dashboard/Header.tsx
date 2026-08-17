'use client';

import React, { useState } from 'react';
import { Globe, Bell, ChevronDown, Menu } from 'lucide-react';
import { ProfileModal } from './ProfileModal';
import { NotificationDropdown } from './NotificationDropdown';

export function Header() {
  const [isProfileOpen, setIsProfileOpen] = useState(false);
  const [isNotifOpen, setIsNotifOpen] = useState(false);

  return (
    <header className="h-16 bg-white border-b border-slate-200 flex items-center justify-between px-6 relative">
      {/* Left side mobile menu trigger */}
      <div className="lg:hidden flex items-center">
        <button className="text-slate-500 hover:text-slate-900 focus:outline-none">
          <Menu size={24} />
        </button>
      </div>
      
      <div className="hidden lg:block">
        {/* Placeholder for left side elements if needed later */}
      </div>

      <div className="flex items-center gap-6 ml-auto relative">
        <div className="flex items-center gap-1.5 text-sm font-medium text-slate-600 cursor-pointer hover:text-slate-900 transition-colors">
          ENG <Globe size={16} /> <ChevronDown size={14} />
        </div>
        
        <button 
          onClick={() => setIsNotifOpen(!isNotifOpen)}
          className="relative text-slate-600 hover:text-slate-900 transition-colors focus:outline-none"
        >
          <Bell size={20} />
          <span className="absolute -top-1.5 -right-1.5 flex h-4 w-4 items-center justify-center rounded-full bg-red-500 text-[10px] font-bold text-white ring-2 ring-white">
            3
          </span>
        </button>
        <NotificationDropdown isOpen={isNotifOpen} onClose={() => setIsNotifOpen(false)} />
        
        <div 
          onClick={() => setIsProfileOpen(true)}
          className="flex items-center gap-3 pl-4 border-l border-slate-200 cursor-pointer"
        >
          <span className="text-sm font-bold text-slate-900 hidden sm:block">Aiden Max</span>
          <img 
            src="https://i.pravatar.cc/150?img=11" 
            alt="Aiden Max" 
            className="h-8 w-8 rounded-full border border-slate-200"
          />
        </div>
      </div>
      
      <ProfileModal isOpen={isProfileOpen} onClose={() => setIsProfileOpen(false)} />
    </header>
  );
}
