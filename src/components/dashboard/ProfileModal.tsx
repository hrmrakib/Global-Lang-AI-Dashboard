import React, { useState } from 'react';
import { X, Camera, Eye, ChevronDown, ChevronUp } from 'lucide-react';
import { Card } from '../ui/Card';
import { Button } from '../ui/Button';

interface ProfileModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function ProfileModal({ isOpen, onClose }: ProfileModalProps) {
  const [openSection, setOpenSection] = useState<string | null>('picture'); // 'picture', 'name', 'password'

  if (!isOpen) return null;

  const toggleSection = (section: string) => {
    setOpenSection(openSection === section ? null : section);
  };

  return (
    <div className="fixed inset-0 z-50 bg-slate-900/20 backdrop-blur-sm flex items-center justify-center p-4">
      <Card className="w-full max-w-md bg-white shadow-2xl rounded-3xl animate-in fade-in zoom-in duration-200 border-2 border-emerald-500 overflow-hidden">
        <div className="flex items-center justify-between p-5 border-b border-slate-100">
          <h2 className="font-bold text-slate-900">Profile</h2>
          <button 
            onClick={onClose}
            className="text-slate-400 hover:text-slate-900 transition-colors rounded-full p-1 hover:bg-slate-100"
          >
            <X size={20} />
          </button>
        </div>

        <div className="p-4 space-y-3 max-h-[80vh] overflow-y-auto">
          {/* Change Profile Picture */}
          <div className="bg-slate-50/50 border border-slate-100 rounded-2xl overflow-hidden transition-all">
            <button 
              onClick={() => toggleSection('picture')}
              className="w-full flex items-center justify-between p-4 font-semibold text-slate-700 text-sm focus:outline-none"
            >
              Change Profile Picture
              {openSection === 'picture' ? <ChevronUp size={18} /> : <ChevronDown size={18} />}
            </button>
            {openSection === 'picture' && (
              <div className="p-4 pt-0 flex items-center justify-between gap-4 animate-in slide-in-from-top-2">
                <div className="relative">
                  <img src="https://i.pravatar.cc/150?img=11" alt="Profile" className="w-14 h-14 rounded-full border border-slate-200" />
                  <div className="absolute bottom-0 right-0 bg-white rounded-full p-1 border border-slate-200 shadow-sm cursor-pointer hover:bg-slate-50">
                    <Camera size={12} className="text-blue-600" />
                  </div>
                </div>
                <div className="flex gap-2">
                  <Button variant="outline" className="px-4 py-1.5 h-auto text-xs bg-white rounded-full border-slate-200 text-slate-600">Cancel</Button>
                  <Button className="px-4 py-1.5 h-auto text-xs rounded-full bg-amber-500 hover:bg-amber-600">Save</Button>
                </div>
              </div>
            )}
          </div>

          {/* Change Profile Name */}
          <div className="bg-slate-50/50 border border-slate-100 rounded-2xl overflow-hidden transition-all">
            <button 
              onClick={() => toggleSection('name')}
              className="w-full flex items-center justify-between p-4 font-semibold text-slate-700 text-sm focus:outline-none"
            >
              Change Profile Name
              {openSection === 'name' ? <ChevronUp size={18} /> : <ChevronDown size={18} />}
            </button>
            {openSection === 'name' && (
              <div className="p-4 pt-0 flex items-center gap-3 animate-in slide-in-from-top-2">
                <div className="relative flex-1">
                  <div className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2"></path><circle cx="12" cy="7" r="4"></circle></svg>
                  </div>
                  <input 
                    type="text" 
                    defaultValue="John Doe" 
                    className="w-full h-10 pl-9 pr-4 rounded-xl border border-slate-200 bg-white text-sm focus:outline-none focus:border-amber-500"
                  />
                </div>
                <div className="flex gap-2 shrink-0">
                  <Button variant="outline" className="px-3 py-1.5 h-auto text-xs bg-transparent border-none text-slate-500">Cancel</Button>
                  <Button className="px-4 py-1.5 h-auto text-xs rounded-full bg-amber-500 hover:bg-amber-600">Save</Button>
                </div>
              </div>
            )}
          </div>

          {/* Change Password */}
          <div className="bg-slate-50/50 border border-slate-100 rounded-2xl overflow-hidden transition-all">
            <button 
              onClick={() => toggleSection('password')}
              className="w-full flex items-center justify-between p-4 font-semibold text-slate-700 text-sm focus:outline-none"
            >
              Change Password
              {openSection === 'password' ? <ChevronUp size={18} /> : <ChevronDown size={18} />}
            </button>
            {openSection === 'password' && (
              <div className="p-4 pt-0 space-y-4 animate-in slide-in-from-top-2">
                <div className="space-y-3">
                  {['Old Password', 'New Password', 'Confirm Password'].map((label, i) => (
                    <div key={i} className="relative">
                      <span className="text-[10px] text-slate-400 absolute -top-2 left-3 bg-[#f8fafc] px-1 font-medium">{label}</span>
                      <div className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400">
                        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="11" width="18" height="11" rx="2" ry="2"></rect><path d="M7 11V7a5 5 0 0 1 10 0v4"></path></svg>
                      </div>
                      <input 
                        type="password" 
                        defaultValue="........" 
                        className="w-full h-11 pl-9 pr-10 rounded-xl border border-slate-200 bg-transparent text-sm focus:outline-none focus:border-amber-500 tracking-widest text-slate-600"
                      />
                      <button className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600">
                        <Eye size={16} />
                      </button>
                    </div>
                  ))}
                </div>
                <div className="flex gap-3 pt-2">
                  <Button variant="outline" className="flex-1 bg-slate-200/50 border-transparent text-slate-600 hover:bg-slate-200 rounded-full h-11 font-semibold">Cancel</Button>
                  <Button className="flex-1 rounded-full bg-amber-500 hover:bg-amber-600 h-11 font-semibold">Save</Button>
                </div>
              </div>
            )}
          </div>
        </div>
      </Card>
    </div>
  );
}
