'use client';

import React from 'react';
import { Users, Award, Banknote, Zap } from 'lucide-react';
import { StatCard } from '@/components/dashboard/StatCard';
import { AreaChart } from '@/components/dashboard/AreaChart';
import { BarChart } from '@/components/dashboard/BarChart';
import { Card } from '@/components/ui/Card';
import { chartData } from '@/lib/mock-data';

export default function OverviewPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-slate-900">Learning</h1>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard
          title="Total Users"
          value="1,248,302"
          trend="12%"
          icon={Users}
        />
        <StatCard
          title="Premium Users"
          value="450,210"
          trend="5.4%"
          icon={Award}
        />
        <StatCard
          title="Revenue"
          value="$2,410,500"
          trend="8%"
          icon={Banknote}
        />
        <StatCard
          title="AI Requests"
          value="85,204,118"
          subtitle="Stable"
          icon={Zap}
        />
      </div>

      <Card className="p-6">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h2 className="text-lg font-bold text-slate-900">Revenue Overview</h2>
            <p className="text-sm text-slate-500">Monthly fiscal performance and growth metrics.</p>
          </div>
          <div className="flex gap-2">
            <span className="text-xs font-semibold bg-slate-100 text-slate-600 px-3 py-1 rounded-full">Last 12 Months</span>
            <span className="text-xs font-semibold text-slate-500 px-3 py-1 hover:bg-slate-50 rounded-full cursor-pointer transition-colors">Export</span>
          </div>
        </div>
        <div className="w-full">
          {/* Note: I'm adding a specific height so the chart isn't constrained to 0 */}
          <AreaChart data={chartData} dataKey="revenue" height={320} />
        </div>
      </Card>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <Card className="p-6 lg:col-span-2 flex flex-col h-full">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-lg font-bold text-slate-900">User Growth</h2>
            <div className="flex gap-4">
              <span className="text-sm font-semibold text-amber-500 cursor-pointer">Last Year</span>
              <span className="text-sm font-semibold text-slate-400 cursor-pointer">Last Month</span>
            </div>
          </div>
          <div className="flex-1 w-full flex items-end">
             <BarChart data={chartData} dataKey="users" height={250} />
          </div>
        </Card>

        <Card className="p-6 lg:col-span-1 h-full">
          <div className="mb-6">
            <h2 className="text-lg font-bold text-slate-900">API Usage</h2>
            <p className="text-sm text-slate-500">Distribution by endpoint</p>
          </div>
          
          <div className="space-y-6 mt-8">
            <div className="space-y-2">
              <div className="flex justify-between text-sm">
                <span className="font-medium text-slate-700">Translate</span>
                <span className="font-bold text-slate-900">65%</span>
              </div>
              <div className="h-2 w-full bg-slate-100 rounded-full overflow-hidden">
                <div className="h-full bg-blue-600 rounded-full" style={{ width: '65%' }}></div>
              </div>
            </div>
            
            <div className="space-y-2">
              <div className="flex justify-between text-sm">
                <span className="font-medium text-slate-700">Detect</span>
                <span className="font-bold text-slate-900">22%</span>
              </div>
              <div className="h-2 w-full bg-slate-100 rounded-full overflow-hidden">
                <div className="h-full bg-blue-300 rounded-full" style={{ width: '22%' }}></div>
              </div>
            </div>
            
            <div className="space-y-2">
              <div className="flex justify-between text-sm">
                <span className="font-medium text-slate-700">Dictionary</span>
                <span className="font-bold text-slate-900">13%</span>
              </div>
              <div className="h-2 w-full bg-slate-100 rounded-full overflow-hidden">
                <div className="h-full bg-blue-200 rounded-full" style={{ width: '13%' }}></div>
              </div>
            </div>
          </div>
        </Card>
      </div>
    </div>
  );
}
