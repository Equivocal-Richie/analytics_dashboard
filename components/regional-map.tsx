import { Plus, Minus, Locate } from 'lucide-react';

export function RegionalMap() {
  return (
    <div className="mb-gutter">
      <div className="bg-surface-container-lowest border border-outline-variant rounded-xl overflow-hidden shadow-soft-elevation">
        <div className="px-6 py-4 border-b border-outline-variant bg-surface-container-low/30 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 flex-wrap">
          <div>
            <h4 className="text-label-md font-bold text-on-surface uppercase tracking-wider">Real-time Regional Activity Map</h4>
            <p className="text-label-sm text-on-surface-variant mt-1">Global field synchronization hotspots and agent density</p>
          </div>
          
          {/* Map Legend & Controls */}
          <div className="flex items-center gap-4 flex-wrap">
            <div className="flex items-center gap-4 bg-surface/50 p-2 rounded-lg border border-outline-variant flex-wrap">
              <div className="flex items-center gap-2">
                <div className="w-2.5 h-2.5 rounded-full bg-primary map-hotspot"></div>
                <span className="text-label-sm text-on-surface-variant">High</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-2.5 h-2.5 rounded-full bg-primary/40"></div>
                <span className="text-label-sm text-on-surface-variant">Med</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-2.5 h-2.5 rounded-full bg-primary/20"></div>
                <span className="text-label-sm text-on-surface-variant">Low</span>
              </div>
            </div>
            
            <div className="flex items-center gap-3 bg-surface/50 p-2 rounded-lg border border-outline-variant">
              <span className="text-label-sm font-bold text-on-surface-variant uppercase tracking-wider">Heatmap</span>
              <label className="relative inline-flex items-center cursor-pointer">
                <input type="checkbox" defaultChecked className="sr-only peer" />
                <div className="w-9 h-5 bg-surface-container-high peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full rtl:peer-checked:after:-translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:start-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-4 after:w-4 after:transition-all peer-checked:bg-primary"></div>
              </label>
            </div>
          </div>
        </div>
        
        <div className="relative h-[300px] sm:h-[450px] bg-[#f0f4ef] w-full overflow-hidden">
          {/* SVG World Map */}
          <svg className="w-full h-full opacity-60 fill-outline-variant/40" preserveAspectRatio="xMidYMid slice" viewBox="0 0 1000 500">
            <path d="M280,250 Q300,300 280,450 Q250,480 200,430 Q180,350 200,280 Z"></path>
            <path d="M450,150 Q550,150 580,250 Q580,400 500,480 Q450,450 420,350 Q400,250 450,150 Z"></path>
            <path d="M650,50 Q850,50 950,150 Q900,350 750,400 Q650,350 650,200 Z"></path>
          </svg>

          {/* Hotspots Overlay */}
          <div className="absolute top-[55%] left-[48%] group cursor-pointer">
            <div className="w-6 h-6 bg-primary rounded-full map-hotspot"></div>
            <div className="absolute top-8 left-1/2 -translate-x-1/2 hidden group-hover:block bg-inverse-surface text-inverse-on-surface text-label-sm py-1 px-3 rounded whitespace-nowrap z-10 shadow-lg">
              Kenya Cluster: 412 Syncs
            </div>
          </div>
          
          <div className="absolute top-[35%] left-[78%] group cursor-pointer">
            <div className="w-6 h-6 bg-primary rounded-full map-hotspot"></div>
            <div className="absolute top-8 left-1/2 -translate-x-1/2 hidden group-hover:block bg-inverse-surface text-inverse-on-surface text-label-sm py-1 px-3 rounded whitespace-nowrap z-10 shadow-lg">
              Vietnam (Mekong): 512 Syncs
            </div>
          </div>

          {/* Map UI Controls */}
          <div className="absolute bottom-6 right-6 flex flex-col gap-2">
            <button className="w-10 h-10 bg-surface-container-lowest border border-outline-variant rounded-lg shadow-soft-elevation flex items-center justify-center hover:bg-surface-container-low transition-colors">
              <Plus size={20} className="text-on-surface" />
            </button>
            <button className="w-10 h-10 bg-surface-container-lowest border border-outline-variant rounded-lg shadow-soft-elevation flex items-center justify-center hover:bg-surface-container-low transition-colors">
              <Minus size={20} className="text-on-surface" />
            </button>
            <button className="w-10 h-10 bg-surface-container-lowest border border-outline-variant rounded-lg shadow-soft-elevation flex items-center justify-center hover:bg-surface-container-low transition-colors">
              <Locate size={20} className="text-on-surface" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
