'use client';

import { MoreVertical } from 'lucide-react';
import { useLiveStream } from '@/hooks/use-live-stream';
import { 
  AreaChart, 
  Area, 
  XAxis, 
  YAxis, 
  Tooltip, 
  ResponsiveContainer 
} from 'recharts';

export function MainChart() {
  const { chartData } = useLiveStream();

  return (
    <div className="grid grid-cols-1 lg:grid-cols-5 gap-gutter mb-gutter">
      {/* Chart 1: Intent Analysis */}
      <div className="lg:col-span-2 bg-surface-container-lowest border border-outline-variant rounded-xl p-6 shadow-soft-elevation">
        <div className="flex justify-between items-center mb-6">
          <h4 className="text-label-md font-bold text-on-surface uppercase">WhatsApp AI Intent Analysis</h4>
          <MoreVertical size={20} className="text-on-surface-variant cursor-pointer" />
        </div>
        
        <div className="space-y-6">
          <div>
            <div className="flex justify-between text-label-sm mb-1.5">
              <span>Weather Queries</span>
              <span className="font-bold">45%</span>
            </div>
            <div className="w-full bg-surface-container-high h-2.5 rounded-full overflow-hidden">
              <div className="bg-primary h-full w-[45%]"></div>
            </div>
          </div>
          <div>
            <div className="flex justify-between text-label-sm mb-1.5">
              <span>Market Prices</span>
              <span className="font-bold">30%</span>
            </div>
            <div className="w-full bg-surface-container-high h-2.5 rounded-full overflow-hidden">
              <div className="bg-secondary-container h-full w-[30%]"></div>
            </div>
          </div>
          <div>
            <div className="flex justify-between text-label-sm mb-1.5">
              <span>Crop Disease</span>
              <span className="font-bold">25%</span>
            </div>
            <div className="w-full bg-surface-container-high h-2.5 rounded-full overflow-hidden">
              <div className="bg-tertiary-container h-full w-[25%]"></div>
            </div>
          </div>
        </div>

        <div className="mt-8 pt-6 border-t border-outline-variant flex gap-4 overflow-hidden">
          <div className="flex items-center gap-2 shrink-0">
            <div className="w-3 h-3 rounded-full bg-primary"></div>
            <span className="text-label-sm">Weather</span>
          </div>
          <div className="flex items-center gap-2 shrink-0">
            <div className="w-3 h-3 rounded-full bg-secondary-container"></div>
            <span className="text-label-sm">Market</span>
          </div>
          <div className="flex items-center gap-2 shrink-0">
            <div className="w-3 h-3 rounded-full bg-tertiary-container"></div>
            <span className="text-label-sm">Disease</span>
          </div>
        </div>
      </div>

      {/* Chart 2: Real-time Sync */}
      <div className="lg:col-span-3 bg-surface-container-lowest border border-outline-variant rounded-xl p-6 shadow-soft-elevation flex flex-col">
        <div className="flex justify-between items-center mb-4">
          <div>
            <h4 className="text-label-md font-bold text-on-surface uppercase">Real-time Sync Volume</h4>
            <p className="text-label-sm text-on-surface-variant mt-1">Live data packet stream (Hz)</p>
          </div>
          <div className="flex items-center gap-2">
            <span className="px-2 py-1 bg-surface-container text-label-sm rounded">1m</span>
            <span className="px-2 py-1 bg-primary text-on-primary text-label-sm rounded">Live</span>
          </div>
        </div>

        <div className="relative flex-1 w-full mt-4 bg-surface-container-low/30 rounded overflow-hidden pt-4 -ml-4">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={chartData}>
              <defs>
                <linearGradient id="colorSync" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#465743" stopOpacity={0.3}/>
                  <stop offset="95%" stopColor="#465743" stopOpacity={0}/>
                </linearGradient>
              </defs>
              <XAxis 
                dataKey="time" 
                tick={{fontSize: 12, fill: '#747871', fontFamily: 'var(--font-hanken-grotesk)'}}
                axisLine={false}
                tickLine={false}
                style={{textTransform: 'uppercase'}}
              />
              <YAxis hide domain={[0, 100]} />
              <Tooltip 
                contentStyle={{ 
                  backgroundColor: '#2f3131', 
                  color: '#fff', 
                  borderRadius: '4px',
                  border: 'none',
                  fontSize: '12px'
                }}
                itemStyle={{ color: '#fff' }}
              />
              <Area 
                type="monotone" 
                dataKey="syncHz" 
                stroke="#465743" 
                strokeWidth={2}
                fillOpacity={1} 
                fill="url(#colorSync)"
                isAnimationActive={false} // Disable animation to prevent jumpiness on push
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
}
