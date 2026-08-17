'use client';

import React, { useState, useRef, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { Button } from '@/components/ui/Button';
import { Label } from '@/components/ui/Label';

export default function VerifyOtpPage() {
  const router = useRouter();
  const [otp, setOtp] = useState(['', '', '', '', '', '']);
  const [isLoading, setIsLoading] = useState(false);
  const [countdown, setCountdown] = useState(59);
  const inputRefs = useRef<(HTMLInputElement | null)[]>([]);

  useEffect(() => {
    const timer = setInterval(() => {
      setCountdown((prev) => (prev > 0 ? prev - 1 : 0));
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const handleChange = (index: number, value: string) => {
    if (value.length > 1) {
      value = value.slice(-1);
    }

    const newOtp = [...otp];
    newOtp[index] = value;
    setOtp(newOtp);

    // Move to next input if there's a value
    if (value && index < 5) {
      inputRefs.current[index + 1]?.focus();
    }
  };

  const handleKeyDown = (
    index: number,
    e: React.KeyboardEvent<HTMLInputElement>
  ) => {
    if (e.key === 'Backspace' && !otp[index] && index > 0) {
      inputRefs.current[index - 1]?.focus();
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const otpValue = otp.join('');
    if (otpValue.length !== 6) return;

    setIsLoading(true);
    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 1500));
    console.log('Verifying OTP:', otpValue);
    setIsLoading(false);
    router.push('/reset-password');
  };

  return (
    <div className="w-full">
      <div className="mb-8">
        <h1 className="text-4xl font-bold text-slate-900 mb-3">
          OTP Verification
        </h1>
        <p className="text-slate-500">
          We've sent a 6-digit verification code to your registered email address.
          Enter the code below to continue.
        </p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-8">
        <div className="space-y-3">
          <Label>Enter OTP</Label>
          <div className="flex gap-2 sm:gap-4 justify-between">
            {otp.map((digit, index) => (
              <input
                key={index}
                type="text"
                inputMode="numeric"
                autoComplete="one-time-code"
                pattern="\d{1}"
                maxLength={1}
                value={digit}
                onChange={(e) => handleChange(index, e.target.value)}
                onKeyDown={(e) => handleKeyDown(index, e)}
                ref={(el) => {
                  inputRefs.current[index] = el;
                }}
                disabled={isLoading}
                className="h-12 w-12 sm:h-14 sm:w-14 rounded-xl border-transparent bg-[#eef4fc] text-center text-xl font-semibold text-slate-900 shadow-sm transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-500 disabled:opacity-50"
              />
            ))}
          </div>
        </div>

        <Button
          type="submit"
          className="w-full"
          isLoading={isLoading}
          disabled={otp.join('').length !== 6}
        >
          Verify Code
        </Button>

        <p className="text-center text-sm text-slate-600">
          Didn't receive the code?{' '}
          <button
            type="button"
            disabled={countdown > 0 || isLoading}
            className="font-medium text-blue-600 hover:text-blue-500 disabled:opacity-50 disabled:hover:text-blue-600"
            onClick={() => setCountdown(59)}
          >
            Resend Code {countdown > 0 && `(0:${countdown.toString().padStart(2, '0')})`}
          </button>
        </p>
      </form>
    </div>
  );
}
