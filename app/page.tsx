'use client';

import { Sidebar } from '@/components/sidebar';
import { Header } from '@/components/header';
import { StatCards } from '@/components/stat-cards';
import { RegionalMap } from '@/components/regional-map';
import { MainChart } from '@/components/main-chart';
import { ActivityFeed } from '@/components/activity-feed';
import { BentoContext } from '@/components/bento-context';
import { Plus } from 'lucide-react';

export default function Page() {
  return (
    <div className="flex h-screen overflow-hidden">
      <Sidebar />
      
      {/* Main Content Wrapper */}
      <div className="flex-1 flex flex-col overflow-y-auto">
        <Header />

        {/* Dashboard Canvas */}
        <main className="flex-1 p-margin-mobile md:p-margin-tablet lg:p-margin-desktop max-w-container-max mx-auto w-full">
          
          {/* Section Header */}
          <div className="mb-8 flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div>
              <h1 className="text-headline-lg text-on-surface">Global Dashboard</h1>
              <p className="text-body-md text-on-surface-variant mt-1">Real-time agricultural intelligence across active regions.</p>
            </div>
            
            {/* Regional Filter Tabs */}
            <div className="flex items-center p-1 bg-surface-container-low rounded-xl border border-outline-variant shadow-soft-elevation self-start">
              <button className="px-4 py-2 bg-primary text-on-primary rounded-lg text-label-md font-bold transition-all shadow-sm">Africa</button>
              <button className="px-4 py-2 text-on-surface-variant hover:text-primary rounded-lg text-label-md transition-all">Asia</button>
              <button className="px-4 py-2 text-on-surface-variant hover:text-primary rounded-lg text-label-md transition-all">South America</button>
            </div>
          </div>

          {/* Components */}
          <StatCards />
          <RegionalMap />
          <MainChart />
          
          {/* Bottom Row: Feed & Bento */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-gutter">
            <ActivityFeed />
            <BentoContext />
          </div>

        </main>

        {/* Footer */}
        <footer className="p-margin-mobile md:p-margin-tablet lg:p-margin-desktop border-t border-outline-variant bg-surface-container-lowest mt-auto">
          <div className="max-w-container-max mx-auto flex flex-col md:flex-row justify-between items-center gap-4 text-label-sm text-on-surface-variant">
            <p>© 2024 Farmbetter Global Intelligence.</p>
            <div className="flex gap-8">
              <a href="#" className="hover:text-primary transition-colors">Privacy</a>
              <a href="#" className="hover:text-primary transition-colors">API</a>
              <a href="#" className="hover:text-primary transition-colors">Status</a>
            </div>
          </div>
        </footer>
      </div>

      {/* Floating Action Button */}
      <button className="fixed bottom-8 right-8 md:bottom-12 md:right-12 bg-primary text-on-primary w-14 h-14 rounded-full shadow-lg flex items-center justify-center hover:scale-105 active:scale-95 transition-transform z-[100]">
        <Plus size={24} />
      </button>
    </div>
  );
}
