'use client';

import React, { useState } from 'react';
import { Card } from '@/components/ui/Card';
import { Tabs, TabsList, TabsTrigger } from '@/components/ui/Tabs';
import { Button } from '@/components/ui/Button';
import { RichTextEditor } from '@/components/dashboard/RichTextEditor';

const policyContent = {
  about: `Welcome to GlobalLang AI—an intelligent multilingual communication platform built to connect people beyond language barriers. Our mission is to make global communication simple, accessible, and efficient through the power of artificial intelligence.

GlobalLang AI brings together real-time translation, voice-to-voice communication, AI writing assistance, document processing, and interactive learning tools into one seamless web platform. Whether you're a student, traveler, freelancer, business professional, or global organization, our solutions help you communicate confidently across different languages and cultures. We believe that language should never limit opportunities. That's why we're committed to building secure, innovative, and user-friendly AI solutions that empower people to learn, collaborate, and connect from anywhere in the world.

GlobalLang AI — Breaking Language Barriers with the Power of AI.`,
  privacy: `At GlobalLang AI, we respect your privacy and are committed to protecting your personal information. We collect only the data necessary to provide our AI-powered translation, writing, voice, document processing, and learning services. Your information is securely stored using industry-standard security measures and is never sold to third parties. Any content you upload is processed only to deliver the requested services and improve your experience. By using GlobalLang AI, you agree to the collection and use of your information as described in this Privacy Policy.`,
  terms: `By accessing or using GlobalLang AI, you agree to these Terms of Service. You are responsible for using the platform lawfully and keeping your account secure. AI-generated content is provided to assist you and should be reviewed before making important decisions or sharing it publicly. Premium features are available through paid subscriptions and are subject to the selected billing plan. GlobalLang AI reserves the right to modify, suspend, or terminate services or accounts that violate these terms. Continued use of the platform means you accept any future updates to these Terms of Service.`
};

export default function LegacyPolicyPage() {
  const [activeTab, setActiveTab] = useState('About GlobalLang AI');

  const getContent = () => {
    switch (activeTab) {
      case 'Privacy Policy':
        return { title: 'Privacy Policy', text: policyContent.privacy };
      case 'Terms & Service':
        return { title: 'Terms of Service', text: policyContent.terms };
      case 'About GlobalLang AI':
      default:
        return { title: 'About Us', text: policyContent.about };
    }
  };

  const { title, text } = getContent();

  return (
    <div className="space-y-6 max-w-5xl">
      <div>
        <h1 className="text-2xl font-bold text-slate-900">Legacy & Policy</h1>
      </div>

      <Card className="p-6">
        <div className="flex flex-col md:flex-row md:items-center justify-between mb-8 gap-4">
          <Tabs value={activeTab} onValueChange={setActiveTab} className="w-auto">
            <TabsList className="bg-transparent gap-4 p-0">
              <TabsTrigger 
                value="About GlobalLang AI" 
                className="data-[state=active]:bg-transparent data-[state=active]:text-amber-500 data-[state=active]:border-b-2 data-[state=active]:border-amber-500 rounded-none border-b-2 border-transparent px-0 pb-2 shadow-none"
              >
                About GlobalLang AI
              </TabsTrigger>
              <TabsTrigger 
                value="Privacy Policy"
                className="data-[state=active]:bg-transparent data-[state=active]:text-amber-500 data-[state=active]:border-b-2 data-[state=active]:border-amber-500 rounded-none border-b-2 border-transparent px-0 pb-2 shadow-none"
              >
                Privacy Policy
              </TabsTrigger>
              <TabsTrigger 
                value="Terms & Service"
                className="data-[state=active]:bg-transparent data-[state=active]:text-amber-500 data-[state=active]:border-b-2 data-[state=active]:border-amber-500 rounded-none border-b-2 border-transparent px-0 pb-2 shadow-none"
              >
                Terms & Service
              </TabsTrigger>
            </TabsList>
          </Tabs>

          <div className="flex items-center gap-3">
            <Button variant="outline" className="px-6 rounded-full border-slate-200 text-slate-700 hover:bg-slate-50">
              Cancel
            </Button>
            <Button className="px-6 rounded-full">
              Save Changes
            </Button>
          </div>
        </div>

        {/* Re-mount editor on tab change so it resets state */}
        <RichTextEditor key={activeTab} title={title} initialContent={text} />
      </Card>
    </div>
  );
}
