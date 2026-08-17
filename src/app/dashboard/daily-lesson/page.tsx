'use client';

import React from 'react';
import Link from 'next/link';
import { Video } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';
import { LessonCard } from '@/components/dashboard/LessonCard';
import { dailyLessonsData } from '@/lib/mock-data';

export default function DailyLessonPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-slate-900">Daily Lesson Video</h1>
      </div>

      <Card className="p-4 flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-3 bg-slate-100/50 px-4 py-2.5 rounded-xl border border-slate-100">
          <Video size={18} className="text-blue-600" />
          <span className="text-sm text-slate-600">Total Uploaded</span>
          <span className="text-lg font-bold text-slate-900 ml-1">1,24</span>
        </div>
        <Link href="/dashboard/daily-lesson/new" className="w-full sm:w-auto">
          <Button className="w-full rounded-full px-6 bg-blue-600 hover:bg-blue-700">
            Add New Plan
          </Button>
        </Link>
      </Card>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {dailyLessonsData.map((lesson) => (
          <LessonCard key={lesson.id} {...lesson} />
        ))}
      </div>
    </div>
  );
}
