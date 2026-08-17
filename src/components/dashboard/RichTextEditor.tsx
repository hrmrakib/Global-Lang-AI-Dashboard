import React from 'react';
import { 
  Undo, Redo, Bold, Italic, Underline, Strikethrough, 
  AlignLeft, AlignCenter, AlignRight, AlignJustify,
  List, ListOrdered, CheckSquare, Link2, Type, ChevronDown
} from 'lucide-react';

interface RichTextEditorProps {
  title: string;
  initialContent: string;
}

export function RichTextEditor({ title, initialContent }: RichTextEditorProps) {
  return (
    <div className="w-full bg-blue-50/40 rounded-3xl overflow-hidden border border-slate-100">
      {/* Editor Toolbar */}
      <div className="flex flex-wrap items-center gap-2 p-4 bg-blue-100/50 border-b border-blue-200/50 text-slate-700">
        <div className="flex items-center gap-1">
          <button className="p-2 hover:bg-blue-200/50 rounded-lg transition-colors"><Undo size={18} /></button>
          <button className="p-2 hover:bg-blue-200/50 rounded-lg transition-colors"><Redo size={18} /></button>
        </div>
        
        <div className="w-px h-6 bg-slate-300 mx-2"></div>
        
        <button className="flex items-center gap-1 px-3 py-1.5 hover:bg-blue-200/50 rounded-lg text-sm font-medium transition-colors">
          100% <ChevronDown size={14} />
        </button>
        
        <button className="flex items-center gap-1 px-3 py-1.5 bg-white rounded-lg text-sm font-medium border border-slate-200 shadow-sm transition-colors">
          Arial <ChevronDown size={14} />
        </button>

        <div className="flex items-center gap-2 px-3 py-1.5 bg-white rounded-lg border border-slate-200 shadow-sm text-sm">
          <button className="hover:text-blue-600">-</button>
          <span className="font-medium">00</span>
          <button className="hover:text-blue-600">+</button>
        </div>

        <div className="w-px h-6 bg-slate-300 mx-2 hidden sm:block"></div>
        
        <div className="flex items-center gap-1">
          <button className="p-2 hover:bg-blue-200/50 rounded-lg transition-colors font-bold font-serif"><Bold size={18} /></button>
          <button className="p-2 hover:bg-blue-200/50 rounded-lg transition-colors italic font-serif"><Italic size={18} /></button>
          <button className="p-2 hover:bg-blue-200/50 rounded-lg transition-colors underline font-serif"><Underline size={18} /></button>
          <button className="p-2 hover:bg-blue-200/50 rounded-lg transition-colors line-through font-serif"><Strikethrough size={18} /></button>
          <button className="p-2 hover:bg-blue-200/50 rounded-lg transition-colors flex items-center justify-center">
             <div className="w-4 h-4 bg-blue-600 rounded-sm"></div>
          </button>
          <button className="p-2 hover:bg-blue-200/50 rounded-lg transition-colors"><Type size={18} /> <ChevronDown size={12} className="inline ml-0.5" /></button>
        </div>
        
        <div className="w-px h-6 bg-slate-300 mx-2 hidden md:block"></div>

        <div className="flex items-center gap-1">
          <button className="p-2 hover:bg-blue-200/50 rounded-lg transition-colors"><Link2 size={18} /></button>
          <button className="p-2 hover:bg-blue-200/50 rounded-lg transition-colors"><List size={18} /> <ChevronDown size={12} className="inline ml-0.5" /></button>
          <button className="p-2 hover:bg-blue-200/50 rounded-lg transition-colors"><ListOrdered size={18} /> <ChevronDown size={12} className="inline ml-0.5" /></button>
          <button className="p-2 hover:bg-blue-200/50 rounded-lg transition-colors"><CheckSquare size={18} /> <ChevronDown size={12} className="inline ml-0.5" /></button>
        </div>

        <div className="flex items-center gap-1 ml-auto">
          <button className="p-2 hover:bg-blue-200/50 rounded-lg transition-colors"><AlignLeft size={18} /></button>
          <button className="p-2 hover:bg-blue-200/50 rounded-lg transition-colors"><AlignCenter size={18} /></button>
          <button className="p-2 hover:bg-blue-200/50 rounded-lg transition-colors"><AlignRight size={18} /></button>
          <button className="p-2 hover:bg-blue-200/50 rounded-lg transition-colors"><AlignJustify size={18} /></button>
        </div>
      </div>

      {/* Editor Content Area */}
      <div className="p-8 min-h-[400px] bg-white/50 focus-within:bg-white transition-colors">
        <h2 className="text-xl font-bold text-slate-900 mb-6">{title}</h2>
        <textarea 
          className="w-full h-full min-h-[300px] bg-transparent resize-none focus:outline-none text-slate-600 leading-relaxed"
          defaultValue={initialContent}
        />
      </div>
    </div>
  );
}
