import React from 'react';
import { Logo } from '@/components/ui/Logo';

export default function AuthLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="flex min-h-screen bg-white">
      {/* Left side - Branding/Illustration (Hidden on smaller screens) */}
      <div className="hidden w-1/2 lg:flex flex-col relative bg-[#eef4fc]">
        <div className="absolute top-8 left-8">
          <Logo />
        </div>
        
        {/* Placeholder for illustration */}
        <div className="flex-1 flex items-center justify-center relative overflow-hidden">
          {/* Decorative background elements */}
          <div className="absolute w-96 h-96 bg-blue-100 rounded-full mix-blend-multiply filter blur-3xl opacity-70 animate-blob"></div>
          <div className="absolute w-96 h-96 bg-cyan-100 rounded-full mix-blend-multiply filter blur-3xl opacity-70 animate-blob animation-delay-2000 top-20 right-20"></div>
          <div className="absolute w-96 h-96 bg-indigo-100 rounded-full mix-blend-multiply filter blur-3xl opacity-70 animate-blob animation-delay-4000 -bottom-8 left-20"></div>
          
          <div className="relative z-10 w-3/4 max-w-lg aspect-square bg-white/40 backdrop-blur-sm rounded-3xl border border-white/50 shadow-2xl flex items-center justify-center p-8">
            {/* Abstract representation of the dashboard */}
            <div className="w-full h-full border-2 border-dashed border-blue-200 rounded-xl flex items-center justify-center bg-blue-50/50">
               <span className="text-blue-300 font-medium text-lg">Dashboard Illustration</span>
            </div>
          </div>
        </div>
      </div>

      {/* Right side - Form Container */}
      <div className="flex w-full flex-col lg:w-1/2">
        {/* Mobile Logo */}
        <div className="flex items-center justify-center p-8 lg:hidden bg-[#eef4fc]">
          <Logo />
        </div>

        <div className="flex flex-1 items-center justify-center px-4 py-12 sm:px-6 lg:px-20 xl:px-24">
          <div className="mx-auto w-full max-w-sm lg:max-w-md">
            {children}
          </div>
        </div>
      </div>
    </div>
  );
}
