import Image from 'next/image';
import { Network } from 'lucide-react';

export function BentoContext() {
  return (
    <div className="flex flex-col gap-gutter">
      {/* Visual Context Card */}
      <div className="flex-1 bg-surface-container-lowest border border-outline-variant rounded-xl relative overflow-hidden group min-h-[200px] shadow-soft-elevation">
        <Image 
          src="https://picsum.photos/seed/farm/800/400" 
          alt="Agriculture fields"
          fill
          className="absolute inset-0 w-full h-full object-cover grayscale-[0.2] group-hover:scale-105 transition-transform duration-700" 
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent"></div>
        <div className="absolute bottom-0 left-0 p-6">
          <h4 className="text-on-primary font-bold text-headline-md">Regional Impact</h4>
          <p className="text-on-primary/80 text-label-sm mt-1">Monitoring 24,000+ hectares in real-time.</p>
        </div>
      </div>

      {/* Bot Precision Stat Block */}
      <div className="bg-primary p-6 rounded-xl text-on-primary shadow-soft-elevation">
        <div className="flex items-center gap-3 mb-4">
          <Network size={32} />
          <h4 className="font-bold text-label-md uppercase tracking-widest">Bot Precision</h4>
        </div>
        <h2 className="text-display-lg leading-tight">98.4%</h2>
        <p className="text-on-primary/70 text-label-sm mt-2">Accuracy in identifying regional crop diseases.</p>
      </div>
    </div>
  );
}
