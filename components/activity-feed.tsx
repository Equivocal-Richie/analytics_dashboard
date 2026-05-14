'use client';

import { useLiveStream } from '@/hooks/use-live-stream';

export function ActivityFeed() {
  const { recentEvents } = useLiveStream();

  return (
    <div className="lg:col-span-2 bg-surface-container-lowest border border-outline-variant rounded-xl overflow-hidden flex flex-col shadow-soft-elevation">
      <div className="px-6 py-4 border-b border-outline-variant bg-surface flex justify-between items-center">
        <h4 className="text-label-md font-bold text-on-surface uppercase">Live Event Feed</h4>
        <div className="flex items-center gap-2 text-label-sm text-primary">
          <span className="w-1.5 h-1.5 rounded-full bg-primary animate-pulse"></span>
          Streaming
        </div>
      </div>
      
      <div className="p-0 max-h-[400px] overflow-y-auto">
        {recentEvents.length === 0 && (
          <div className="p-8 text-center text-on-surface-variant text-label-md">
            Waiting for events...
          </div>
        )}
        
        {recentEvents.map((event) => (
          <div key={event.id} className="flex items-start gap-4 p-4 border-b border-outline-variant hover:bg-surface-container-low transition-colors">
            <span className="text-label-sm font-bold text-on-surface-variant shrink-0 mt-1">{event.time}</span>
            <div className="flex-1">
              <div className="flex items-center gap-2 mb-1">
                {event.type === 'critical' ? (
                  <span className="px-1.5 py-0.5 bg-error-container text-on-error-container text-[10px] font-bold rounded uppercase">Critical</span>
                ) : event.type === 'alert' ? (
                  <span className="px-1.5 py-0.5 bg-secondary-container text-on-secondary-container text-[10px] font-bold rounded uppercase">Alert</span>
                ) : (
                  <span className="px-1.5 py-0.5 bg-primary-container text-on-primary-container text-[10px] font-bold rounded uppercase">System</span>
                )}
                
                <h5 className={`text-label-md font-bold ${event.type === 'critical' ? 'text-error' : 'text-on-surface'}`}>
                  {event.title}
                </h5>
              </div>
              <p className="text-body-md text-on-surface-variant">{event.description}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
