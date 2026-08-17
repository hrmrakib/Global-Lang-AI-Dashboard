export const chartData = [
  { name: 'Jan', revenue: 300, users: 400 },
  { name: 'Feb', revenue: 400, users: 900 },
  { name: 'Mar', revenue: 500, users: 400 },
  { name: 'Apr', revenue: 580, users: 900 },
  { name: 'May', revenue: 450, users: 850 },
  { name: 'Jun', revenue: 600, users: 1100 },
  { name: 'Jul', revenue: 500, users: 780 },
  { name: 'Aug', revenue: 600, users: 1100 }, // Marked peak point in mockup
  { name: 'Sep', revenue: 550, users: 900 },
  { name: 'Oct', revenue: 400, users: 450 },
  { name: 'Nov', revenue: 650, users: 900 },
  { name: 'Dec', revenue: 700, users: 400 },
];

export type UserStatus = 'Active' | 'Suspend';

export interface User {
  id: string;
  name: string;
  avatar: string;
  email: string;
  country: string;
  subscription: string;
  payment: string;
  status: UserStatus;
  lastLogin: string;
  totalApiCalls: string;
  modelsUsed: number;
}

export const usersData: User[] = Array(10).fill(null).map((_, i) => ({
  id: `#${12345 + i}`,
  name: i === 0 ? 'Elena Rodriguez' : 'Olivia Rhye',
  avatar: `https://i.pravatar.cc/150?u=${i}`,
  email: i === 0 ? 'elena.rod@techcorp.com' : 'Olivia123@gmail.com',
  country: i === 0 ? 'MADRID, ES' : 'Spain',
  subscription: 'Enterprise',
  payment: '$120',
  status: i === 1 ? 'Suspend' : 'Active',
  lastLogin: '25 mar, 2026 / Web',
  totalApiCalls: '1.2M',
  modelsUsed: 8,
}));

export const recentTransactions = Array(5).fill(null).map((_, i) => ({
  id: `#T${12345 + i}`,
  name: 'Olivia Rhye',
  avatar: `https://i.pravatar.cc/150?u=${i + 10}`,
  email: 'Olivia123@gmail.com',
  country: 'Spain',
  subscription: 'Enterprise',
  payment: '$120',
  status: i === 1 ? 'Failed' : 'Completed',
}));

export const supportTickets = Array(6).fill(null).map((_, i) => ({
  id: i.toString(),
  user: {
    name: 'Mr. John Smith',
    email: 'bulbulxyz@gmail.com',
    avatar: `https://i.pravatar.cc/150?u=${i + 20}`,
  },
  timestamp: '2024-03-09 - 10:30 AM',
  title: 'The Title',
  message: 'Hello Admin, we are unable to log into the dashboard. It shows an "Invalid credentials" error even after resetting the password.',
  attachment: 'xyz.pdf',
}));

export const faqData = [
  {
    id: '1',
    question: 'What is GlobalLang AI?',
    answer: 'GlobalLang AI is an AI-powered platform that provides multilingual translation, AI writing, document processing, voice translation, and learning tools in one place',
  },
  {
    id: '2',
    question: 'Who can use GlobalLang AI?',
    answer: 'Anyone can use GlobalLang AI, including students, businesses, freelancers, travelers, educators, and multilingual teams.',
  },
  {
    id: '3',
    question: 'Do I need to create an account?',
    answer: 'You can explore some features as a guest, but creating an account unlocks history, saved files, and personalized settings.',
  },
  {
    id: '4',
    question: 'Which languages are supported?',
    answer: 'GlobalLang AI currently supports English, Arabic, French, Spanish, and Hindi, with more languages coming soon.',
  },
];

export const notificationsData = [
  { id: '1', title: 'Change Profile Picture', time: '2mn' },
  { id: '2', title: 'A user upgraded to the Premium plan.', time: '2mn' },
  { id: '3', title: 'User account has been suspended.', time: '2mn' },
  { id: '4', title: 'I translation service is running normally.', time: '2mn' },
  { id: '5', title: 'New support ticket received.', time: '2mn' },
  { id: '6', title: 'Daily active users increased by 12%.', time: '2mn' },
];

export const dailyLessonsData = Array(3).fill(null).map((_, i) => ({
  id: i.toString(),
  thumbnail: 'https://images.unsplash.com/photo-1573164713988-8665fc963095?w=500&q=80',
  title: 'Business Meeting Etiquette',
  category: 'Advanced',
  duration: '25 mins',
  status: 'Not Started',
  objectives: [
    'Formal vs. Informal address protocols',
    'Interrupting and asking for clarity gracefully'
  ]
}));
