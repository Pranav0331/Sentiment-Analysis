import React from 'react';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { 
  Home, 
  BarChart3, 
  Cloud, 
  FileText, 
  Activity, 
  Info 
} from 'lucide-react';
import type { PageType } from '@/App';

interface NavigationProps {
  currentPage: PageType;
  onNavigate: (page: PageType) => void;
}

const navItems = [
  { id: 'home' as PageType, label: 'Home', icon: Home },
  { id: 'sentiment' as PageType, label: 'Sentiment Analysis', icon: BarChart3 },
  { id: 'wordcloud' as PageType, label: 'Word Cloud', icon: Cloud },
  { id: 'summary' as PageType, label: 'AI Summary', icon: FileText },
  { id: 'live' as PageType, label: 'Live Analysis', icon: Activity },
  { id: 'about' as PageType, label: 'About/Contact', icon: Info },
];

export function Navigation({ currentPage, onNavigate }: NavigationProps) {
  const handleNavClick = (page: PageType) => {
    if (page === currentPage) return;
    onNavigate(page);
  };

  return (
    <motion.nav 
      className="fixed top-0 left-0 right-0 z-50 bg-white/95 backdrop-blur-md border-b border-slate-200 shadow-sm"
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <motion.div 
            className="flex-shrink-0 flex items-center"
            whileHover={{ scale: 1.05 }}
          >
            <div className="w-8 h-8 bg-gradient-to-r from-blue-500 to-indigo-600 rounded-lg flex items-center justify-center">
              <BarChart3 className="w-5 h-5 text-white" />
            </div>
            <span className="ml-3 text-xl font-bold bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">
              eConsult AI
            </span>
          </motion.div>

          <div className="hidden md:block">
            <div className="ml-10 flex items-baseline space-x-1">
              {navItems.map((item) => {
                const Icon = item.icon;
                const isActive = currentPage === item.id;
                
                return (
                  <motion.div key={item.id} whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                    <Button
                      variant={isActive ? "default" : "ghost"}
                      size="sm"
                      onClick={() => handleNavClick(item.id)}
                      className={`
                        relative flex items-center space-x-2 px-3 py-2 rounded-lg font-medium transition-all duration-200
                        ${isActive 
                          ? 'bg-gradient-to-r from-blue-500 to-indigo-600 text-white shadow-lg' 
                          : 'text-blue-600 hover:text-blue-700 hover:bg-blue-50'
                        }
                      `}
                    >
                      <Icon className={`w-4 h-4 ${isActive ? 'text-white' : ''}`} />
                      <span className="hidden lg:block">{item.label}</span>
                      {isActive && (
                        <motion.div
                          className="absolute bottom-0 left-0 right-0 h-0.5 bg-white rounded-full"
                          layoutId="activeTab"
                        />
                      )}
                    </Button>
                  </motion.div>
                );
              })}
            </div>
          </div>

          <div className="md:hidden">
            <Button variant="ghost" size="sm">
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            </Button>
          </div>
        </div>
      </div>
    </motion.nav>
  );
}