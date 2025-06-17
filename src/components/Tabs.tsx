import React from "react";

type Tab = {
  key: string;
  label: string;
};

type TabsProps = {
  tabs: Tab[];
  selectedTab: string;
  setSelectedTab: (key: string) => void;
  HudFrame?: React.ComponentType<{ children: React.ReactNode }>;
};

export function Tabs({ tabs, selectedTab, setSelectedTab, HudFrame }: TabsProps) {
  return (
    <nav className="flex flex-col gap-2 w-full">
      {tabs.map((tab) => {
        const isActive = selectedTab === tab.key;
        const btn = (
          <button
            key={tab.key}
            onClick={() => setSelectedTab(tab.key)}
            className={`w-full px-4 py-2 rounded-md text-left bg-background tracking-wider font-bold
              ${isActive
                ? "text-primary border-none"
                : "text-foreground border-transparent hover:text-primary border"}
            `}
          >
            {tab.label}
          </button>
        );
        return isActive && HudFrame ? (
          <HudFrame key={tab.key}>{btn}</HudFrame>
        ) : (
          btn
        );
      })}
    </nav>
  );
} 