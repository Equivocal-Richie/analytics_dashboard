import { Search, Calendar, Bell, UserCircle } from 'lucide-react';

export function Header() {
  return (
    <header className="sticky top-0 z-30 bg-surface border-b border-outline-variant h-20 flex items-center w-full px-margin-tablet lg:px-12 shadow-sm">
      <div className="flex justify-between items-center w-full max-w-container-max mx-auto">
        <div className="flex items-center gap-4 lg:gap-8 flex-1 pl-12 lg:pl-0">
          <span className="text-headline-md font-bold text-primary hidden lg:block">Farmbetter</span>
          
          {/* Search Bar */}
          <div className="hidden sm:flex items-center gap-2 px-4 py-2 bg-surface-container-low border border-outline-variant rounded-full w-full max-w-md focus-within:ring-2 focus-within:ring-primary/20 transition-all">
            <Search size={20} className="text-on-surface-variant" />
            <input 
              type="text" 
              placeholder="Search analytics, agents, or regions..." 
              className="bg-transparent border-none focus:ring-0 text-label-md w-full p-0 placeholder-on-surface-variant/60 outline-none"
            />
          </div>
        </div>

        <div className="flex items-center gap-6">
          <div className="hidden md:flex items-center gap-2 px-3 py-1.5 bg-primary-container/10 rounded-full border border-primary/20">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-primary"></span>
            </span>
            <span className="text-label-sm text-primary font-bold">Live</span>
          </div>
          
          <div className="flex items-center gap-5 text-on-surface-variant">
            <Calendar size={24} className="cursor-pointer hover:text-primary transition-colors" />
            <div className="relative flex items-center justify-center cursor-pointer group">
              <Bell size={24} className="group-hover:text-primary transition-colors" />
              <span className="absolute top-0 right-0 w-2.5 h-2.5 bg-error rounded-full border-2 border-surface translate-x-1 -translate-y-1"></span>
            </div>
            <UserCircle size={28} className="cursor-pointer hover:text-primary transition-colors" />
          </div>
        </div>
      </div>
    </header>
  );
}
