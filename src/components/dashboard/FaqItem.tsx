import React, { useState } from 'react';
import { Pencil, Trash2 } from 'lucide-react';
import { Button } from '../ui/Button';
import { cn } from '@/lib/utils';

interface FaqItemProps {
  id: string;
  initialQuestion: string;
  initialAnswer: string;
  onDelete?: () => void;
}

export function FaqItem({ id, initialQuestion, initialAnswer, onDelete }: FaqItemProps) {
  const [isEditing, setIsEditing] = useState(false);
  const [question, setQuestion] = useState(initialQuestion);
  const [answer, setAnswer] = useState(initialAnswer);

  const handleSave = () => {
    setIsEditing(false);
    // In a real app, you'd trigger a save callback here
  };

  const handleCancel = () => {
    setQuestion(initialQuestion);
    setAnswer(initialAnswer);
    setIsEditing(false);
  };

  if (isEditing) {
    return (
      <div className="bg-blue-50/50 p-6 rounded-2xl border border-blue-100 mb-4 animate-in fade-in">
        <div className="space-y-4 mb-6">
          <input
            type="text"
            value={question}
            onChange={(e) => setQuestion(e.target.value)}
            className="w-full h-12 px-4 rounded-xl border border-slate-200 bg-white font-semibold text-slate-900 focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
          <textarea
            value={answer}
            onChange={(e) => setAnswer(e.target.value)}
            rows={3}
            className="w-full p-4 rounded-xl border border-slate-200 bg-white text-slate-600 focus:outline-none focus:ring-2 focus:ring-blue-500 resize-none"
          />
        </div>
        <div className="flex items-center justify-between">
          <span className="text-sm text-slate-500 font-medium">Last Updated : 12 March, 2025</span>
          <div className="flex items-center gap-3">
            <Button variant="outline" onClick={handleCancel} className="bg-white rounded-full px-6 border-slate-200 text-slate-700 hover:bg-slate-50">
              Cancel
            </Button>
            <Button onClick={handleSave} className="rounded-full px-6">
              Save Changes
            </Button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="flex flex-col sm:flex-row sm:items-start justify-between p-6 bg-white border border-slate-200 rounded-2xl mb-4 group hover:border-slate-300 transition-colors">
      <div className="space-y-2 flex-1 pr-8">
        <h3 className="font-bold text-slate-900">Q : {question}</h3>
        <p className="text-slate-500 text-sm leading-relaxed">
          A : {answer}
        </p>
      </div>
      <div className="flex items-center gap-3 mt-4 sm:mt-0 opacity-0 group-hover:opacity-100 transition-opacity">
        <button 
          onClick={() => setIsEditing(true)}
          className="text-slate-400 hover:text-blue-600 transition-colors p-1"
        >
          <Pencil size={18} />
        </button>
        <button 
          onClick={onDelete}
          className="text-slate-400 hover:text-red-600 transition-colors p-1"
        >
          <Trash2 size={18} />
        </button>
      </div>
    </div>
  );
}
