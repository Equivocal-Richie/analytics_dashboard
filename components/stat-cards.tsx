'use client';

import { TrendingUp, AlertTriangle } from 'lucide-react';
import { useLiveStream } from '@/hooks/use-live-stream';

export function StatCards() {
  const { activeSyncs, botInquiries } = useLiveStream();

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-gutter mb-gutter">
      {/* Metric 1: Field Syncs */}
      <div className="bg-surface-container-lowest border border-outline-variant rounded-xl p-6 flex flex-col justify-between h-40 shadow-soft-elevation">
        <div className="flex justify-between items-start">
          <div>
            <p className="text-label-sm text-on-surface-variant uppercase tracking-wider">Active Field Syncs</p>
            <h3 className="text-headline-md text-primary mt-1">{activeSyncs.toLocaleString()}</h3>
          </div>
          {/* Animated mini-chart mock */}
          <div className="h-10 w-20 flex items-end gap-1">
            <div className="w-2 bg-primary-fixed-dim h-[30%] rounded-t-sm transition-all duration-500 hover:h-[40%]"></div>
            <div className="w-2 bg-primary-fixed-dim h-[50%] rounded-t-sm transition-all duration-500 hover:h-[60%]"></div>
            <div className="w-2 bg-primary h-[70%] rounded-t-sm transition-all duration-500 animate-pulse"></div>
            <div className="w-2 bg-primary-fixed-dim h-[40%] rounded-t-sm transition-all duration-500 hover:h-[50%]"></div>
            <div className="w-2 bg-primary h-[90%] rounded-t-sm transition-all duration-500 animate-pulse"></div>
          </div>
        </div>
        <p className="text-label-sm text-on-surface-variant">Farmers currently syncing data</p>
      </div>

      {/* Metric 2: AI Bot */}
      <div className="bg-surface-container-lowest border border-outline-variant rounded-xl p-6 flex flex-col justify-between h-40 shadow-soft-elevation">
        <div className="flex justify-between items-start">
          <div>
            <p className="text-label-sm text-on-surface-variant uppercase tracking-wider">AI Bot Inquiries (Today)</p>
            <h3 className="text-headline-md text-primary mt-1">{botInquiries.toLocaleString()}</h3>
          </div>
          <div className="bg-primary/10 text-primary px-2 py-1 rounded text-label-sm font-bold flex items-center gap-1">
            <TrendingUp size={14} />
            +12%
          </div>
        </div>
        <p className="text-label-sm text-on-surface-variant">Messages processed in 24h</p>
      </div>

      {/* Metric 3: Critical Alerts */}
      <div className="bg-error-container border border-error/10 rounded-xl p-6 flex flex-col justify-between h-40 md:col-span-2 lg:col-span-1 shadow-soft-elevation">
        <div className="flex justify-between items-start">
          <div>
            <p className="text-label-sm text-on-error-container uppercase tracking-wider">Critical Alerts</p>
            <h3 className="text-headline-md text-on-error-container mt-1">2 Active Alerts</h3>
          </div>
          <AlertTriangle size={32} className="text-error" />
        </div>
        <p className="text-label-sm text-on-error-container font-semibold">Pest outbreak detected in Region X</p>
      </div>
    </div>
  );
}
