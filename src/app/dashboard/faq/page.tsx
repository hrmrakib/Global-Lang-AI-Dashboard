'use client';

import React, { useState } from 'react';
import { FaqItem } from '@/components/dashboard/FaqItem';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';
import { faqData } from '@/lib/mock-data';

export default function FaqPage() {
  const [faqs, setFaqs] = useState(faqData);

  const handleDelete = (id: string) => {
    setFaqs(faqs.filter(f => f.id !== id));
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-slate-900">FAQ</h1>
      </div>

      <Card className="p-6">
        <div className="flex items-center justify-between mb-8">
          <h2 className="font-semibold text-slate-900">{faqs.length} FAQ Added</h2>
          <Button className="px-6 rounded-full font-semibold">
            Add New
          </Button>
        </div>

        <div className="space-y-4">
          {faqs.map((faq) => (
            <FaqItem
              key={faq.id}
              id={faq.id}
              initialQuestion={faq.question}
              initialAnswer={faq.answer}
              onDelete={() => handleDelete(faq.id)}
            />
          ))}
        </div>
      </Card>
    </div>
  );
}
