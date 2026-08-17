'use client';

import React, { useState } from 'react';
import { Users as UsersIcon, UserPlus, Star, Zap, Search, Ban, Eye } from 'lucide-react';
import { StatCard } from '@/components/dashboard/StatCard';
import { Card } from '@/components/ui/Card';
import { Input } from '@/components/ui/Input';
import { Badge } from '@/components/ui/Badge';
import { UserDetailsModal } from '@/components/dashboard/UserDetailsModal';
import { usersData, User } from '@/lib/mock-data';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/Table"
import { Tabs, TabsList, TabsTrigger } from '@/components/ui/Tabs';

export default function UsersPage() {
  const [activeTab, setActiveTab] = useState('All');
  const [search, setSearch] = useState('');
  const [selectedUser, setSelectedUser] = useState<User | null>(null);

  const filteredUsers = usersData.filter(user => {
    if (activeTab !== 'All' && user.status !== activeTab) {
      if (activeTab === 'New' && user.status !== 'Active') return false; // mockup logic
      if (activeTab === 'Active' && user.status !== 'Active') return false;
      if (activeTab === 'Suspend' && user.status !== 'Suspend') return false;
    }
    
    if (search && !user.name.toLowerCase().includes(search.toLowerCase()) && !user.email.toLowerCase().includes(search.toLowerCase())) {
      return false;
    }
    return true;
  });

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-slate-900">Manage Users</h1>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard
          title="TOTAL USERS"
          value="1,248,302"
          trend="12%"
          icon={UsersIcon}
        />
        <StatCard
          title="New User"
          value="1,248,302"
          trend="12%"
          icon={UserPlus}
        />
        <StatCard
          title="Premium Users"
          value="1,248,302"
          trend="12%"
          icon={Star}
        />
        <StatCard
          title="Free Users"
          value="85,204,118"
          subtitle="Stable"
          icon={Zap}
        />
      </div>

      <Card className="p-6">
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-6">
          <Tabs defaultValue="All" value={activeTab} onValueChange={setActiveTab}>
            <TabsList>
              <TabsTrigger value="All">All</TabsTrigger>
              <TabsTrigger value="New">New</TabsTrigger>
              <TabsTrigger value="Active">Active</TabsTrigger>
              <TabsTrigger value="Suspend">Suspend</TabsTrigger>
            </TabsList>
          </Tabs>

          <div className="w-full sm:w-64">
            <Input 
              placeholder="Search Users" 
              icon={<Search className="h-4 w-4" />}
              className="h-10 bg-white border border-slate-200"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>
        </div>

        <Table>
          <TableHeader>
            <TableRow className="bg-slate-50 border-none rounded-t-xl hover:bg-slate-50">
              <TableHead className="w-12 rounded-tl-xl"></TableHead>
              <TableHead>Users</TableHead>
              <TableHead>Gmail</TableHead>
              <TableHead>Country</TableHead>
              <TableHead>Subscription</TableHead>
              <TableHead>Payment</TableHead>
              <TableHead>Status</TableHead>
              <TableHead className="text-right rounded-tr-xl">Action</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {filteredUsers.map((user, i) => (
              <TableRow key={user.id + i} className="group">
                <TableCell>
                  <input type="checkbox" className="rounded border-slate-300 text-blue-600 focus:ring-blue-600" />
                </TableCell>
                <TableCell>
                  <div className="flex items-center gap-3">
                    <img src={user.avatar} alt={user.name} className="w-10 h-10 rounded-full" />
                    <div>
                      <p className="font-semibold text-slate-900">{user.name}</p>
                      <p className="text-xs text-slate-500">{user.id}</p>
                    </div>
                  </div>
                </TableCell>
                <TableCell className="text-slate-600 font-medium">{user.email}</TableCell>
                <TableCell className="text-slate-600">{user.country}</TableCell>
                <TableCell className="text-slate-600">{user.subscription}</TableCell>
                <TableCell className="text-slate-600 font-medium">{user.payment}</TableCell>
                <TableCell>
                  <span className={user.status === 'Active' ? 'text-emerald-500 font-medium' : 'text-red-500 font-medium'}>
                    {user.status}
                  </span>
                </TableCell>
                <TableCell className="text-right">
                  <div className="flex items-center justify-end gap-2 text-slate-400">
                    <button className="hover:text-red-500 transition-colors p-1" title="Ban">
                      <Ban size={16} />
                    </button>
                    <button 
                      className="hover:text-blue-500 transition-colors p-1" 
                      title="View Details"
                      onClick={() => setSelectedUser(user)}
                    >
                      <Eye size={16} />
                    </button>
                  </div>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>

        <div className="flex items-center justify-center mt-6 gap-1">
          <button className="w-8 h-8 flex items-center justify-center rounded-lg text-slate-400 hover:bg-slate-100 transition-colors">
            ←
          </button>
          <button className="w-8 h-8 flex items-center justify-center rounded-lg bg-blue-100 text-blue-600 font-medium">
            1
          </button>
          <button className="w-8 h-8 flex items-center justify-center rounded-lg text-slate-600 hover:bg-slate-100 font-medium transition-colors">
            2
          </button>
          <button className="w-8 h-8 flex items-center justify-center rounded-lg text-slate-600 hover:bg-slate-100 font-medium transition-colors">
            3
          </button>
          <span className="w-8 h-8 flex items-center justify-center text-slate-400">...</span>
          <button className="w-8 h-8 flex items-center justify-center rounded-lg text-slate-600 hover:bg-slate-100 font-medium transition-colors">
            8
          </button>
          <button className="w-8 h-8 flex items-center justify-center rounded-lg text-slate-600 hover:bg-slate-100 font-medium transition-colors">
            9
          </button>
          <button className="w-8 h-8 flex items-center justify-center rounded-lg text-slate-600 hover:bg-slate-100 font-medium transition-colors">
            10
          </button>
          <button className="w-8 h-8 flex items-center justify-center rounded-lg text-slate-400 hover:bg-slate-100 transition-colors">
            →
          </button>
        </div>
      </Card>

      <UserDetailsModal user={selectedUser} onClose={() => setSelectedUser(null)} />
    </div>
  );
}
