'use client';

import React from 'react';
import Link from 'next/link';
import { Video } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';

export default function NewDailyLessonPage() {
  return (
    <div className="space-y-6 max-w-4xl mx-auto lg:mx-0">
      <div>
        <h1 className="text-2xl font-bold text-slate-900">Daily Lesson Video</h1>
      </div>

      <Card className="p-4 flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-3 bg-slate-100/50 px-4 py-2.5 rounded-xl border border-slate-100">
          <Video size={18} className="text-blue-600" />
          <span className="text-sm text-slate-600">Total Uploaded</span>
          <span className="text-lg font-bold text-slate-900 ml-1">1,24</span>
        </div>
        <div className="w-full sm:w-auto flex gap-3">
          <Link href="/dashboard/daily-lesson" className="flex-1 sm:flex-none">
            <Button variant="outline" className="w-full rounded-full px-6 border-slate-200">
              Cancel
            </Button>
          </Link>
          <Button className="flex-1 sm:flex-none rounded-full px-6 bg-blue-600 hover:bg-blue-700">
            Save Now
          </Button>
        </div>
      </Card>

      <Card className="p-6 md:p-8 border border-slate-100">
        <form className="space-y-6">
          <div className="space-y-2">
            <label className="text-sm font-semibold text-slate-700">Category</label>
            <input 
              type="text" 
              placeholder="e.g. Advanced"
              className="w-full h-12 px-4 rounded-xl border-transparent bg-slate-100/70 text-slate-900 focus:outline-none focus:ring-2 focus:ring-blue-500 placeholder:text-slate-400"
            />
          </div>

          <div className="space-y-2">
            <label className="text-sm font-semibold text-slate-700">Title</label>
            <input 
              type="text" 
              placeholder="e.g. Business Meeting Etiquette"
              className="w-full h-12 px-4 rounded-xl border-transparent bg-slate-100/70 text-slate-900 focus:outline-none focus:ring-2 focus:ring-blue-500 placeholder:text-slate-400"
            />
          </div>

          <div className="space-y-2">
            <label className="text-sm font-semibold text-slate-700">Objective</label>
            <textarea 
              rows={4}
              placeholder="- Enter objective..."
              className="w-full p-4 rounded-xl border-transparent bg-slate-100/70 text-slate-900 focus:outline-none focus:ring-2 focus:ring-blue-500 placeholder:text-slate-400 resize-none"
            />
          </div>

          <div className="space-y-2">
            <label className="text-sm font-semibold text-slate-700">Duration</label>
            <input 
              type="text" 
              placeholder="e.g. 25 Mnt"
              className="w-full h-12 px-4 rounded-xl border-transparent bg-slate-100/70 text-slate-900 focus:outline-none focus:ring-2 focus:ring-blue-500 placeholder:text-slate-400"
            />
          </div>

          <div className="space-y-2">
            <label className="text-sm font-semibold text-slate-700 block mb-2">Video</label>
            <div className="w-full sm:w-[280px] h-40 rounded-2xl border-2 border-dashed border-blue-200 bg-blue-50/50 flex flex-col items-center justify-center cursor-pointer hover:bg-blue-100/50 transition-colors group">
              <Video size={32} className="text-blue-500 mb-2 group-hover:scale-110 transition-transform" />
              <span className="text-sm font-medium text-blue-600">Tap here to upload</span>
            </div>
          </div>
        </form>
      </Card>
    </div>
  );
}
