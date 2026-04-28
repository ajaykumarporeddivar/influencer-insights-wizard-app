'use client';

import AppSidebar from '@/components/layout/AppSidebar';
import AppHeader from '@/components/layout/AppHeader';
import DemoBanner from '@/components/layout/DemoBanner';
import { FiHome, FiUser, FiBriefcase, FiDollarSign, FiMessageSquare } from 'lucide-react';
import { clsx } from 'clsx';

const navItems = [
  { label: 'Dashboard', icon: <FiHome />, href: '/dashboard' },
  { label: 'Influencer Profiles', icon: <FiUser />, href: '/influencers' },
  { label: 'Campaigns', icon: <FiBriefcase />, href: '/campaigns' },
  { label: 'Partnerships', icon: <FiDollarSign />, href: '/partnerships' },
  { label: 'Messages', icon: <FiMessageSquare />, href: '/messages' },
];

function DashboardLayout({ children }) {
  return (
    <div className="flex h-screen">
      <AppSidebar navItems={navItems} />
      <div className="flex-1 overflow-y-auto">
        <AppHeader>
          <h1 className="text-2xl font-bold">Influencer Insights Wizard</h1>
          <div className="bg-orange-500 text-white p-2 rounded-lg text-xs">Demo Mode</div>
        </AppHeader>
        <DemoBanner />
        <main>{children}</main>
      </div>
    </div>
  );
}

export default DashboardLayout;