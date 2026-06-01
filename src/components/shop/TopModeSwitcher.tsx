import React from 'react';

type TabType = 'categories' | 'reels' | 'discover' | 'shop';

interface TopModeSwitcherProps {
  activeTab: TabType;
  onTabChange: (tab: TabType) => void;
}

const TopModeSwitcher: React.FC<TopModeSwitcherProps> = ({ activeTab, onTabChange }) => {
  const tabs: { id: TabType; icon: React.ReactNode }[] = [
    {
      id: 'categories',
      icon: (
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <rect x="3" y="3" width="7" height="7" />
          <rect x="14" y="3" width="7" height="7" />
          <rect x="14" y="14" width="7" height="7" />
          <rect x="3" y="14" width="7" height="7" />
        </svg>
      ),
    },
    {
      id: 'reels',
      icon: (
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
          <path d="M10 8l6 4-6 4V8z" />
          <line x1="2" y1="7" x2="22" y2="7" />
          <line x1="2" y1="17" x2="22" y2="17" />
        </svg>
      ),
    },
    {
      id: 'discover',
      icon: (
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M17 2.1l4 2-4 2" />
          <path d="M3 12.2v-2l4-2 4 2v2l-4 2-4-2z" />
          <path d="M17 12.2l4 2-4 2" />
          <path d="M7 21.2l-4-2 4-2" />
          <path d="M11 2.2l4 2-4 2" />
          <path d="M11 12.2l4 2-4 2" />
        </svg>
      ),
    },
    {
      id: 'shop',
      icon: (
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4Z" />
          <line x1="3" y1="6" x2="21" y2="6" />
          <path d="M16 10a4 4 0 0 1-8 0" />
        </svg>
      ),
    },
  ];

  return (
    <div className="flex justify-around items-center bg-white border-b border-gray-100 py-2">
      {tabs.map((tab) => (
        <button
          key={tab.id}
          onClick={() => onTabChange(tab.id)}
          className={`flex flex-col items-center justify-center p-3 transition-all duration-200 relative ${
            activeTab === tab.id ? 'text-black' : 'text-gray-400'
          }`}
        >
          {tab.icon}
          {activeTab === tab.id && (
            <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-8 h-[3px] bg-black rounded-t-full" />
          )}
        </button>
      ))}
    </div>
  );
};

export default TopModeSwitcher;
