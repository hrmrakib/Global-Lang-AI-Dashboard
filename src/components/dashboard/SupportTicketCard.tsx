import React from 'react';
import { Card } from '../ui/Card';
import { X, CornerUpRight, ArrowDown } from 'lucide-react';

interface SupportTicketProps {
  id: string;
  user: {
    name: string;
    email: string;
    avatar: string;
  };
  timestamp: string;
  title: string;
  message: string;
  attachment?: string;
  onClose?: () => void;
}

export function SupportTicketCard({
  user,
  timestamp,
  title,
  message,
  attachment,
  onClose,
}: SupportTicketProps) {
  return (
    <Card className="p-6 relative">
      <button 
        onClick={onClose}
        className="absolute top-4 right-4 text-slate-400 hover:text-slate-700 transition-colors"
      >
        <X size={20} />
      </button>

      <div className="flex items-start gap-3 mb-4">
        <img src={user.avatar} alt={user.name} className="w-10 h-10 rounded-full" />
        <div>
          <div className="flex flex-wrap items-center gap-2">
            <span className="font-semibold text-sm text-blue-600 bg-blue-50 px-2 py-0.5 rounded-md">
              {user.name}
            </span>
            <span className="text-sm text-slate-500">{user.email}</span>
            <CornerUpRight size={16} className="text-slate-400 ml-1" />
          </div>
          <div className="flex items-center gap-1.5 mt-1 text-xs text-slate-400">
            <span>{timestamp}</span>
          </div>
        </div>
      </div>

      <div className="space-y-2">
        <h3 className="font-bold text-slate-900">{title}</h3>
        <p className="text-sm text-slate-500 leading-relaxed">
          {message}
        </p>
      </div>

      {attachment && (
        <div className="mt-4">
          <button className="flex flex-col items-center justify-center p-3 rounded-xl border border-slate-200 hover:bg-slate-50 transition-colors w-20 text-slate-500 hover:text-blue-600">
            <div className="w-8 h-8 rounded-full bg-slate-100 flex items-center justify-center mb-1 group-hover:bg-blue-100">
              <ArrowDown size={16} />
            </div>
            <span className="text-xs font-medium">{attachment}</span>
          </button>
        </div>
      )}
    </Card>
  );
}
