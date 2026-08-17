import React from 'react';
import { X, Trash2, Eye } from 'lucide-react';
import { Card } from '../ui/Card';
import { notificationsData } from '@/lib/mock-data';

interface NotificationDropdownProps {
  isOpen: boolean;
  onClose: () => void;
}

export function NotificationDropdown({ isOpen, onClose }: NotificationDropdownProps) {
  if (!isOpen) return null;

  return (
    <>
      <div 
        className="fixed inset-0 z-40"
        onClick={onClose}
      />
      <Card className="absolute top-14 right-0 md:right-16 z-50 w-80 sm:w-96 bg-white shadow-2xl rounded-2xl animate-in slide-in-from-top-2 border-2 border-emerald-500 overflow-hidden">
        <div className="flex items-center justify-between p-4 border-b border-slate-100">
          <h2 className="font-semibold text-slate-900">Notification</h2>
          <button 
            onClick={onClose}
            className="text-slate-400 hover:text-slate-900 transition-colors rounded-full p-1 hover:bg-slate-100"
          >
            <X size={16} />
          </button>
        </div>

        <div className="max-h-[400px] overflow-y-auto">
          {notificationsData.map((notif, idx) => (
            <div 
              key={notif.id} 
              className={`flex items-center justify-between p-4 hover:bg-slate-50 transition-colors ${idx !== notificationsData.length - 1 ? 'border-b border-slate-50' : ''}`}
            >
              <div className="flex items-center gap-3">
                <span className="text-[10px] font-semibold text-slate-400 bg-slate-100 px-1.5 py-0.5 rounded-md">
                  {notif.time}
                </span>
                <p className="text-sm text-slate-700">{notif.title}</p>
              </div>
              <div className="flex items-center gap-2 text-slate-400">
                <button className="hover:text-red-500 transition-colors" title="Delete">
                  <Trash2 size={16} />
                </button>
                <button className="hover:text-blue-500 transition-colors" title="View">
                  <Eye size={16} />
                </button>
              </div>
            </div>
          ))}
        </div>
      </Card>
    </>
  );
}
