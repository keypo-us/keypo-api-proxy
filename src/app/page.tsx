'use client';
import { useState, useEffect } from "react";
import { Tabs } from "../components/Tabs";
import { Header } from "../components/Header";
import { UploadSecretsTab } from "../components/UploadSecretsTab";
import { ManageSecretsTab } from "../components/ManageSecretsTab";
import { UseSecretsTab } from "../components/UseSecretsTab";
import { ConnectWalletButton } from "../components/auth/connect-wallet-button";

const TABS = [
  { key: "upload", label: "Upload API Keys", component: <UploadSecretsTab /> },
  { key: "manage", label: "Manage API Keys", component: <ManageSecretsTab /> },
  { key: "use", label: "Access Secure Proxy in Your Code", component: <UseSecretsTab /> },
];

export default function Home() {
  const [isClient, setIsClient] = useState(false);
  const [selectedTab, setSelectedTab] = useState(TABS[0].key);
  const currentTab = TABS.find((tab) => tab.key === selectedTab);

  useEffect(() => {
    setIsClient(true);
  }, []);

  // Don't render until client-side to prevent hydration errors
  if (!isClient) {
    return <div className="flex min-h-screen h-screen bg-gradient" />;
  }

  return (
    <div className="flex min-h-screen h-screen bg-gradient">
      <Header bottom={<ConnectWalletButton />}>
        <Tabs
          tabs={TABS}
          selectedTab={selectedTab}
          setSelectedTab={setSelectedTab}
        />
      </Header>
      <main className="flex-1 min-w-0 flex flex-col">
        <div className="flex-1 w-full h-full text-center text-lg text-foreground font-bold tracking-wider p-0 m-0 min-h-0">
          {currentTab?.component}
        </div>
      </main>
    </div>
  );
}
