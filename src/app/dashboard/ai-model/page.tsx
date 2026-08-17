'use client';

import React, { useState } from 'react';
import { Network, SlidersHorizontal, Mic, BarChart2 } from 'lucide-react';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Switch } from '@/components/ui/Switch';
import { Slider } from '@/components/ui/Slider';
import { cn } from '@/lib/utils';

export default function AiModelPage() {
  const [temperature, setTemperature] = useState(0.7);
  const [maxTokens, setMaxTokens] = useState(4096);
  const [autoPlay, setAutoPlay] = useState(false);
  const [quality, setQuality] = useState<'STANDARD' | 'HIGH' | 'ULTRA'>('HIGH');

  return (
    <div className="space-y-6 max-w-5xl mx-auto lg:mx-0">
      <div>
        <h1 className="text-2xl font-bold text-slate-900">Model Settings</h1>
        <p className="text-slate-500">
          Configure global orchestration defaults, inference parameters, and usage quotas for enterprise language models.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-6">
          <Card className="p-6 border-slate-100">
            <div className="flex items-center gap-2 mb-6 text-slate-900">
              <Network size={20} className="text-blue-600" />
              <h2 className="text-lg font-bold">Global Model Defaults</h2>
            </div>
            
            <div className="space-y-3">
              <label className="text-sm font-medium text-slate-700">Primary Inference engine</label>
              <select className="w-full h-12 px-4 rounded-xl border-transparent bg-slate-100 text-slate-900 focus:ring-2 focus:ring-blue-600 appearance-none bg-[url('data:image/svg+xml;charset=US-ASCII,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%2224%22%20height%3D%2224%22%20viewBox%3D%220%200%24%2024%22%20fill%3D%22none%22%20stroke%3D%22%2364748b%22%20stroke-width%3D%222%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%3E%3Cpolyline%20points%3D%226%209%2012%2015%2018%209%22%3E%3C%2Fpolyline%3E%3C%2Fsvg%3E')] bg-[length:20px_20px] bg-[right_16px_center] bg-no-repeat pr-10">
                <option>GPT-4o (Omni) - Recommended</option>
                <option>Claude 3.5 Sonnet</option>
                <option>Llama 3 70B</option>
              </select>
              <p className="text-xs text-slate-500">
                Default model used for all translation and generation tasks unless specified via API.
              </p>
            </div>
          </Card>

          <Card className="p-6 border-slate-100">
            <div className="flex items-center gap-2 mb-8 text-slate-900">
              <SlidersHorizontal size={20} className="text-blue-600" />
              <h2 className="text-lg font-bold">Parameter Configuration</h2>
            </div>
            
            <div className="space-y-8">
              <div>
                <div className="flex justify-between items-start mb-4">
                  <div>
                    <label className="text-sm font-medium text-slate-900 block mb-1">Temperature</label>
                    <p className="text-xs text-slate-400">Controls randomness (0.0 = Deterministic, 1.0 = Creative)</p>
                  </div>
                  <span className="bg-slate-100 text-slate-900 font-bold px-3 py-1 rounded-lg text-sm">
                    {temperature.toFixed(1)}
                  </span>
                </div>
                <Slider 
                  min={0} max={1} step={0.1} 
                  value={temperature} 
                  onValueChange={setTemperature} 
                />
              </div>

              <div>
                <div className="flex justify-between items-start mb-4">
                  <div>
                    <label className="text-sm font-medium text-slate-900 block mb-1">Max Response Lenth</label>
                    <p className="text-xs text-slate-400">Token limit per completion</p>
                  </div>
                  <span className="bg-slate-100 text-slate-900 font-bold px-3 py-1 rounded-lg text-sm flex items-center gap-2">
                    {maxTokens} <span className="text-xs font-normal text-slate-500">TOKENS</span>
                  </span>
                </div>
                <Slider 
                  min={256} max={8192} step={256} 
                  value={maxTokens} 
                  onValueChange={setMaxTokens} 
                />
              </div>

              <div>
                <label className="text-sm font-medium text-slate-900 block mb-4">Translation Quality / Level</label>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  {[
                    { id: 'STANDARD', title: 'STANDARD', desc: 'Fastest Inference' },
                    { id: 'HIGH', title: 'HIGH', desc: 'Balanced Performance' },
                    { id: 'ULTRA', title: 'ULTRA', desc: 'Complex Context' }
                  ].map((level) => (
                    <button
                      key={level.id}
                      type="button"
                      onClick={() => setQuality(level.id as any)}
                      className={cn(
                        "relative flex flex-col items-center justify-center p-4 rounded-2xl border transition-all h-24",
                        quality === level.id 
                          ? "border-blue-200 bg-blue-50/50" 
                          : "border-slate-200 hover:border-slate-300 bg-white"
                      )}
                    >
                      {quality === level.id && (
                        <span className="absolute -top-3 bg-blue-600 text-white text-[10px] font-bold px-2 py-0.5 rounded-full uppercase tracking-wider">
                          Active
                        </span>
                      )}
                      <span className={cn("text-sm font-bold mb-1", quality === level.id ? "text-blue-600" : "text-slate-900")}>
                        {level.title}
                      </span>
                      <span className={cn("text-xs", quality === level.id ? "text-blue-600/70" : "text-slate-500")}>
                        {level.desc}
                      </span>
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </Card>
        </div>

        <div className="space-y-6">
          <Card className="p-6 border-slate-100">
            <div className="flex items-center gap-2 mb-6 text-slate-900">
              <Mic size={20} className="text-blue-600" />
              <h2 className="text-lg font-bold">Voice & Audio</h2>
            </div>

            <div className="space-y-6">
              <div className="space-y-2">
                <label className="text-sm font-medium text-slate-700">TTS Engine</label>
                <select className="w-full h-10 px-4 rounded-xl border border-slate-200 bg-white text-slate-900 text-sm focus:ring-2 focus:ring-blue-600 appearance-none bg-[url('data:image/svg+xml;charset=US-ASCII,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%2216%22%20height%3D%2216%22%20viewBox%3D%220%200%24%2024%22%20fill%3D%22none%22%20stroke%3D%22%2364748b%22%20stroke-width%3D%222%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%3E%3Cpolyline%20points%3D%226%209%2012%2015%2018%209%22%3E%3C%2Fpolyline%3E%3C%2Fsvg%3E')] bg-[length:16px_16px] bg-[right_12px_center] bg-no-repeat pr-10">
                  <option>ElevenLabs V2 (High Fidelity)</option>
                  <option>OpenAI TTS-1</option>
                </select>
              </div>

              <div className="flex items-center justify-between p-4 bg-slate-50 rounded-xl">
                <span className="font-medium text-sm text-slate-900">Auto-play Response</span>
                <Switch checked={autoPlay} onCheckedChange={setAutoPlay} />
              </div>
            </div>
          </Card>

          <Card className="p-6 border-slate-100 bg-slate-50/50">
            <div className="flex items-center gap-2 mb-6 text-slate-900">
              <BarChart2 size={20} className="text-blue-600" />
              <h2 className="text-lg font-bold">Usage & Quotas</h2>
            </div>

            <div className="space-y-6">
              <div>
                <div className="flex justify-between text-sm mb-2">
                  <span className="font-medium text-slate-700">Monthly api quota</span>
                  <span className="font-bold text-slate-900">78%</span>
                </div>
                <div className="h-2 w-full bg-slate-200 rounded-full overflow-hidden mb-2">
                  <div className="h-full bg-blue-600 rounded-full" style={{ width: '78%' }}></div>
                </div>
                <p className="text-xs text-slate-500">1.2M / 1.5M tokens consumed</p>
              </div>

              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 rounded-full bg-emerald-500"></div>
                  <span className="text-xs font-medium text-slate-600">API Status</span>
                </div>
                <span className="text-xs text-slate-500">24ms Latency</span>
              </div>

              <div className="bg-white border border-slate-200 rounded-xl p-4 relative overflow-hidden">
                <div className="absolute left-0 top-0 bottom-0 w-1 bg-blue-600"></div>
                <div className="flex items-start justify-between mb-2">
                  <span className="font-bold text-sm text-slate-900">Auto-scaling</span>
                  <Switch checked={true} onCheckedChange={() => {}} />
                </div>
                <p className="text-xs text-slate-500 leading-relaxed">
                  System will automatically upgrade tier if monthly quota is exceeded by 5%.
                </p>
              </div>
            </div>
          </Card>
          
          <div className="flex gap-3 justify-end mt-8">
            <Button variant="outline" className="bg-slate-100 border-transparent w-full sm:w-auto hover:bg-slate-200">
              Cancel
            </Button>
            <Button className="w-full sm:w-auto px-8">
              Save Changes
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
