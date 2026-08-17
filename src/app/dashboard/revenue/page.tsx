'use client';

import React from 'react';
import { Banknote, RefreshCw, Calendar, Trash2, Eye } from 'lucide-react';
import { StatCard } from '@/components/dashboard/StatCard';
import { AreaChart } from '@/components/dashboard/AreaChart';
import { Card } from '@/components/ui/Card';
import { chartData, recentTransactions } from '@/lib/mock-data';
import {
  Table,
  TableBody,
  TableCell,
  TableRow,
} from "@/components/ui/Table"

export default function RevenuePage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-slate-900">Revenue Console</h1>
        <p className="text-slate-500">Detailed performance tracking for enterprise language licensing.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <StatCard
          title="Total Revenue"
          value="$4,205,800"
          trend="12.5%"
          icon={Banknote}
          subtitle="Net growth vs. prev. 30d"
        />
        <StatCard
          title="Monthly Recurring (MRR)"
          value="$385,420"
          trend="8.2%"
          icon={RefreshCw}
          subtitle="52 new enterprise accounts"
        />
        <StatCard
          title="Annual Recurring (ARR)"
          value="$4,625,000"
          subtitle="Projected FY24: $5.2M"
          icon={Calendar}
          isPositive={true}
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
          <AreaChart data={chartData} dataKey="revenue" height={320} />
        </div>
      </Card>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card className="p-6">
          <h2 className="text-lg font-bold text-slate-900 mb-6">Revenue by Country</h2>
          <div className="space-y-4">
            {[
              { country: 'United States', val: '$1.8M' },
              { country: 'United Kingdom', val: '$640K' },
              { country: 'Germany', val: '$420K' },
              { country: 'Singapore', val: '$380K' }
            ].map((item, i) => (
              <div key={i} className="flex justify-between items-center text-sm">
                <div className="flex items-center gap-3 text-slate-600">
                  <div className="w-2 h-2 rounded-full bg-blue-500"></div>
                  <span className="font-medium">{item.country}</span>
                </div>
                <span className="font-bold text-slate-900">{item.val}</span>
              </div>
            ))}
          </div>
        </Card>

        <Card className="p-6">
          <h2 className="text-lg font-bold text-slate-900 mb-6">Payment Analytics</h2>
          <div className="flex gap-4 mb-6">
            <div className="flex-1 bg-emerald-50 rounded-xl p-4 border border-emerald-100/50 text-center">
              <p className="text-xs font-bold text-emerald-600 tracking-wider mb-1">SUCCESS</p>
              <p className="text-xl font-bold text-emerald-500">98.4%</p>
            </div>
            <div className="flex-1 bg-slate-50 rounded-xl p-4 border border-slate-100 text-center">
              <p className="text-xs font-bold text-slate-600 tracking-wider mb-1">FAILED</p>
              <p className="text-xl font-bold text-slate-900">1.2%</p>
            </div>
          </div>
          
          <div className="h-4 w-full bg-slate-100 rounded-full overflow-hidden flex">
            <div className="h-full bg-emerald-500" style={{ width: '98.4%' }}></div>
            <div className="h-full bg-amber-500" style={{ width: '1.2%' }}></div>
          </div>
          
          <div className="flex justify-between items-center mt-4 text-xs text-slate-500">
            <div className="flex items-center gap-1.5">
              <div className="w-4 h-4 rounded-full border-2 border-slate-300 flex items-center justify-center font-bold text-[10px]">i</div>
              Gateway: Stripe (Live Mode)
            </div>
            <span>Last updated 2m ago</span>
          </div>
        </Card>
      </div>
      
      <Card className="p-6">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-lg font-bold text-slate-900">Recent Transactions</h2>
          <div className="flex gap-2">
            <span className="text-xs font-semibold bg-slate-100 text-slate-600 px-3 py-1 rounded-full">Last 12 Months</span>
            <span className="text-xs font-semibold text-slate-500 px-3 py-1 hover:bg-slate-50 rounded-full cursor-pointer transition-colors">Export</span>
          </div>
        </div>
        
        <Table>
          <TableBody>
            {recentTransactions.map((tx, i) => (
              <TableRow key={tx.id + i} className="group border-b border-slate-100 hover:bg-slate-50/50">
                <TableCell className="w-12">
                  <input type="checkbox" className="rounded border-slate-300 text-blue-600 focus:ring-blue-600" />
                </TableCell>
                <TableCell>
                  <div className="flex items-center gap-3">
                    <img src={tx.avatar} alt={tx.name} className="w-8 h-8 rounded-full" />
                    <div>
                      <p className="font-semibold text-slate-900 text-sm">{tx.name}</p>
                      <p className="text-[10px] text-slate-500">{tx.id}</p>
                    </div>
                  </div>
                </TableCell>
                <TableCell className="text-slate-600 font-medium text-sm">{tx.email}</TableCell>
                <TableCell className="text-slate-600 text-sm">{tx.country}</TableCell>
                <TableCell className="text-slate-600 text-sm">{tx.subscription}</TableCell>
                <TableCell className="text-slate-900 font-bold text-sm">{tx.payment}</TableCell>
                <TableCell>
                  <span className={tx.status === 'Completed' ? 'text-emerald-500 font-medium text-sm' : 'text-red-500 font-medium text-sm'}>
                    {tx.status}
                  </span>
                </TableCell>
                <TableCell className="text-right">
                  <div className="flex items-center justify-end gap-3 text-slate-400">
                    <button className="hover:text-red-500 transition-colors" title="Delete">
                      <Trash2 size={16} />
                    </button>
                    <button className="hover:text-blue-500 transition-colors" title="View Details">
                      <Eye size={16} />
                    </button>
                  </div>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </Card>
    </div>
  );
}
