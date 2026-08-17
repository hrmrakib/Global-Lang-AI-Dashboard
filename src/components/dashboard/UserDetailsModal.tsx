import React from 'react';
import { X, Search } from 'lucide-react';
import { Card } from '../ui/Card';
import { Badge } from '../ui/Badge';
import { Switch } from '../ui/Switch';
import { Button } from '../ui/Button';
import { User } from '@/lib/mock-data';

interface UserDetailsModalProps {
  user: User | null;
  onClose: () => void;
}

export function UserDetailsModal({ user, onClose }: UserDetailsModalProps) {
  const [apiAccess, setApiAccess] = React.useState(true);
  const [betaAccess, setBetaAccess] = React.useState(false);

  if (!user) return null;

  return (
    <div className="fixed inset-0 z-50 bg-slate-900/40 backdrop-blur-sm flex items-center justify-center p-4">
      <Card className="w-full max-w-md bg-white shadow-2xl animate-in fade-in zoom-in duration-200">
        <div className="flex items-center justify-between p-4 border-b border-slate-100">
          <h2 className="font-semibold text-slate-900">User Details</h2>
          <button 
            onClick={onClose}
            className="text-slate-400 hover:text-slate-700 transition-colors rounded-full p-1 hover:bg-slate-100"
          >
            <X size={20} />
          </button>
        </div>

        <div className="p-6 flex flex-col items-center">
          <div className="relative mb-4">
            <img 
              src={user.avatar} 
              alt={user.name} 
              className="h-20 w-20 rounded-full border-4 border-white shadow-sm"
            />
            {user.status === 'Active' && (
              <div className="absolute bottom-1 right-1 w-4 h-4 bg-emerald-500 border-2 border-white rounded-full"></div>
            )}
          </div>
          
          <h3 className="text-xl font-bold text-slate-900">{user.name}</h3>
          <p className="text-slate-500 text-sm mb-4">{user.email}</p>
          
          <div className="flex gap-2 mb-6">
            <Badge variant="secondary" className="bg-blue-50 text-blue-600 font-medium">
              {user.subscription}
            </Badge>
            <Badge variant="secondary" className="font-medium">
              {user.country}
            </Badge>
          </div>

          <div className="w-full bg-slate-50 rounded-2xl p-4 mb-6">
            <p className="text-center text-xs text-slate-500 mb-3 font-medium">
              Last Login - {user.lastLogin}
            </p>
            <div className="flex gap-4">
              <div className="flex-1 bg-white rounded-xl p-3 border border-slate-100 text-center">
                <p className="text-xs text-slate-500 mb-1">Total API Calls</p>
                <p className="font-bold text-blue-600 text-lg">{user.totalApiCalls}</p>
              </div>
              <div className="flex-1 bg-white rounded-xl p-3 border border-slate-100 text-center">
                <p className="text-xs text-slate-500 mb-1">Models Used</p>
                <p className="font-bold text-slate-900 text-lg">{user.modelsUsed}</p>
                <p className="text-[10px] text-slate-400 mt-1 truncate">Llama 3, GPT-4o+</p>
              </div>
            </div>
          </div>

          <div className="w-full space-y-4 mb-6 text-left">
            <p className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Management</p>
            
            <div className="flex items-center justify-between">
              <div>
                <p className="font-medium text-sm text-slate-900">API Access</p>
                <p className="text-xs text-slate-500">Allow user to generate API tokens</p>
              </div>
              <Switch checked={apiAccess} onCheckedChange={setApiAccess} />
            </div>
            
            <div className="flex items-center justify-between">
              <div>
                <p className="font-medium text-sm text-slate-900">Beta Feature Access</p>
                <p className="text-xs text-slate-500">Enable experimental language models</p>
              </div>
              <Switch checked={betaAccess} onCheckedChange={setBetaAccess} />
            </div>
          </div>

          <Button className="w-full text-base h-12">
            Make a Notification
          </Button>
        </div>
      </Card>
    </div>
  );
}
