import React from 'react';
import { Card } from '../ui/Card';
import { Button } from '../ui/Button';
import { CheckCircle2 } from 'lucide-react';

interface LessonCardProps {
  id: string;
  thumbnail: string;
  title: string;
  category: string;
  duration: string;
  status: string;
  objectives: string[];
}

export function LessonCard({ thumbnail, title, category, duration, status, objectives }: LessonCardProps) {
  return (
    <Card className="overflow-hidden flex flex-col p-4 border border-slate-100">
      <div className="relative h-40 rounded-xl overflow-hidden mb-4">
        <img src={thumbnail} alt={title} className="w-full h-full object-cover" />
        <div className="absolute top-3 right-3 bg-blue-100/90 text-blue-800 text-xs font-semibold px-2.5 py-1 rounded-full backdrop-blur-sm">
          {category}
        </div>
      </div>
      
      <div className="flex-1 flex flex-col">
        <div className="flex justify-between items-start mb-2 gap-2">
          <h3 className="font-bold text-slate-900 leading-tight">{title}</h3>
          <span className="text-xs text-slate-500 whitespace-nowrap">{duration}</span>
        </div>
        
        <div className="flex items-center gap-1.5 text-xs text-slate-500 mb-4">
          <CheckCircle2 size={14} className="text-slate-300" />
          <span>{status}</span>
        </div>

        <div className="mb-6 flex-1">
          <h4 className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2">Objectives</h4>
          <ul className="space-y-2">
            {objectives.map((obj, i) => (
              <li key={i} className="text-sm text-slate-600 flex items-start gap-2">
                <div className="w-1.5 h-1.5 rounded-full bg-blue-600 mt-1.5 shrink-0" />
                <span className="leading-snug">{obj}</span>
              </li>
            ))}
          </ul>
        </div>
        
        <div className="flex items-center gap-3 mt-auto">
          <Button variant="outline" className="flex-1 text-slate-500 border-slate-200 hover:bg-slate-50 rounded-full">
            Delete
          </Button>
          <Button variant="outline" className="flex-1 text-blue-600 border-slate-200 bg-blue-50/50 hover:bg-blue-100/50 rounded-full">
            Edit
          </Button>
        </div>
      </div>
    </Card>
  );
}
