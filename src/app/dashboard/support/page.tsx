'use client';

import React, { useState } from 'react';
import { SupportTicketCard } from '@/components/dashboard/SupportTicketCard';
import { supportTickets } from '@/lib/mock-data';

export default function SupportPage() {
  const [tickets, setTickets] = useState(supportTickets);

  const removeTicket = (id: string) => {
    setTickets(tickets.filter(t => t.id !== id));
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-slate-900">Support</h1>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {tickets.map((ticket) => (
          <SupportTicketCard
            key={ticket.id}
            {...ticket}
            onClose={() => removeTicket(ticket.id)}
          />
        ))}
      </div>

      {tickets.length === 0 && (
        <div className="text-center py-20 bg-white rounded-2xl border border-slate-200">
          <p className="text-slate-500">No support tickets found.</p>
        </div>
      )}
    </div>
  );
}
