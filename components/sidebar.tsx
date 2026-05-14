'use client';

import { useState, useEffect } from 'react';
import { 
  LayoutDashboard, 
  BarChart2, 
  MessageSquare, 
  RefreshCw, 
  AlertTriangle, 
  Settings, 
  HelpCircle,
  PanelLeftClose,
  Menu,
  X
} from 'lucide-react';

export function Sidebar() {
  const [isMobileOpen, setIsMobileOpen] = useState(false);
  const [isDesktopCollapsed, setIsDesktopCollapsed] = useState(false);

  // Close mobile sidebar on resize to desktop
  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 1024) {
        setIsMobileOpen(false);
      }
    };
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const navItems = [
    { icon: LayoutDashboard, label: 'Dashboard', active: true },
    { icon: BarChart2, label: 'Analytics' },
    { icon: MessageSquare, label: 'WhatsApp Bot' },
    { icon: RefreshCw, label: 'Field Syncs' },
    { icon: AlertTriangle, label: 'Alerts' },
  ];

  const bottomItems = [
    { icon: Settings, label: 'Settings' },
    { icon: HelpCircle, label: 'Support' },
  ];

  return (
    <>
      {/* Mobile Menu Button - Fixed for mobile when sidebar is closed */}
      <button 
        onClick={() => setIsMobileOpen(true)}
        className="lg:hidden fixed top-5 left-4 z-40 p-2 hover:bg-surface-container-high rounded-lg text-primary"
      >
        <Menu size={24} />
      </button>

      {/* Overlay for Mobile Sidebar */}
      <div 
        onClick={() => setIsMobileOpen(false)}
        className={`fixed inset-0 bg-black/50 z-40 lg:hidden transition-opacity duration-300 ${
          isMobileOpen ? 'opacity-100' : 'opacity-0 pointer-events-none'
        }`}
      />

      <aside 
        className={`fixed lg:relative z-50 flex flex-col h-full py-unit px-4 gap-2 bg-surface-container-low border-r border-outline-variant transition-all duration-300 shadow-xl lg:shadow-none
          ${isDesktopCollapsed ? 'lg:w-[80px]' : 'lg:w-[256px]'}
          ${isMobileOpen ? 'translate-x-0 w-[256px]' : '-translate-x-full lg:translate-x-0'}
        `}
      >
        <div className="flex items-center justify-between px-2 py-6 mb-4 overflow-hidden h-[80px]">
          <div className={`whitespace-nowrap transition-opacity duration-200 ${isDesktopCollapsed ? 'lg:opacity-0 lg:hidden' : 'opacity-100'}`}>
            <span className="text-headline-md font-bold text-primary">Farmbetter</span>
            <p className="text-label-sm text-on-surface-variant uppercase tracking-wider mt-1">Global Insights</p>
          </div>
          
          <button 
            className="p-2 hover:bg-surface-container-high rounded-lg text-primary lg:hidden shrink-0" 
            onClick={() => setIsMobileOpen(false)}
          >
            <X size={20} />
          </button>
          
          <button 
            className="hidden lg:flex p-2 hover:bg-surface-container-high rounded-lg text-primary shrink-0" 
            onClick={() => setIsDesktopCollapsed(!isDesktopCollapsed)}
          >
            {isDesktopCollapsed ? <Menu size={20} /> : <PanelLeftClose size={20} />}
          </button>
        </div>

        <nav className="flex-1 flex flex-col gap-1 overflow-x-hidden">
          {navItems.map((item, idx) => (
            <a 
              key={idx}
              href="#" 
              className={`flex items-center gap-3 px-4 py-3 rounded-lg transition-all
              ${item.active 
                ? 'bg-primary-container text-on-primary-container font-bold scale-[0.98] shadow-soft-elevation' 
                : 'text-on-surface-variant hover:bg-surface-container-high'
              }
              ${isDesktopCollapsed ? 'lg:justify-center lg:px-0' : ''}
            `}
            >
              <item.icon size={20} className={`shrink-0 ${item.active ? 'fill-current' : ''}`} />
              <span className={`text-label-md whitespace-nowrap ${isDesktopCollapsed ? 'lg:hidden' : ''}`}>
                {item.label}
              </span>
            </a>
          ))}
        </nav>

        <div className="mt-auto border-t border-outline-variant pt-4 flex flex-col gap-1 overflow-x-hidden mb-6">
          {bottomItems.map((item, idx) => (
            <a 
              key={idx}
              href="#" 
              className={`flex items-center gap-3 px-4 py-3 text-on-surface-variant hover:bg-surface-container-high rounded-lg transition-all
               ${isDesktopCollapsed ? 'lg:justify-center lg:px-0' : ''}
              `}
            >
              <item.icon size={20} className="shrink-0" />
              <span className={`text-label-md whitespace-nowrap ${isDesktopCollapsed ? 'lg:hidden' : ''}`}>
                {item.label}
              </span>
            </a>
          ))}
        </div>
      </aside>
    </>
  );
}
