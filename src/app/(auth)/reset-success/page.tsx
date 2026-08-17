'use client';

import React from 'react';
import { useRouter } from 'next/navigation';
import { ShieldCheck } from 'lucide-react';
import { Button } from '@/components/ui/Button';

export default function ResetSuccessPage() {
  const router = useRouter();

  return (
    <div className="w-full">
      <div className="mb-8">
        <h1 className="text-4xl font-bold text-slate-900 mb-3">
          Password Reset Successful
        </h1>
        <p className="text-slate-500">
          Your password has been updated successfully. You can now sign in with your
          new password and continue using <span className="text-blue-600 font-medium">GlobalLang AI</span> securely.
        </p>
      </div>

      <div className="mb-8 rounded-2xl bg-blue-100/50 p-4 border border-blue-200/50 flex items-center justify-center space-x-3">
        <ShieldCheck className="h-6 w-6 text-teal-500" />
        <p className="text-sm font-medium text-slate-700 text-center">
          Your account is now protected with your<br/>new password.
        </p>
      </div>

      <Button
        className="w-full"
        onClick={() => router.push('/login')}
      >
        Sign In Now
      </Button>
    </div>
  );
}
