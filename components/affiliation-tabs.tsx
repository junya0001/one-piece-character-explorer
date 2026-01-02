'use client';

import { AffiliationGroup } from '@/types/character';

type AffiliationTabsProps = {
  activeTab: AffiliationGroup;
  onTabChange: (tab: AffiliationGroup) => void;
};

const tabs = [
  { id: 'all' as AffiliationGroup, label: 'All' },
  { id: 'succession' as AffiliationGroup, label: '王位継承戦' },
  { id: 'troupe' as AffiliationGroup, label: '幻影旅団' },
  { id: 'mafia' as AffiliationGroup, label: 'マフィア' },
  { id: 'hunter' as AffiliationGroup, label: 'ハンター協会' },
];

export function AffiliationTabs({ activeTab, onTabChange }: AffiliationTabsProps) {
  return (
    <div className="mb-8">
      <div className="flex flex-wrap gap-2 justify-center">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            onClick={() => onTabChange(tab.id)}
            className={`px-4 py-2 rounded-lg font-medium transition-all duration-200 ${
              activeTab === tab.id
                ? 'bg-cyan-500 text-white shadow-lg shadow-cyan-500/50'
                : 'bg-zinc-800/50 text-cyan-100/70 hover:bg-zinc-700/70 hover:text-cyan-50'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>
    </div>
  );
}
