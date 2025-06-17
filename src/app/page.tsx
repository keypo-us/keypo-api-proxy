'use client';
import { useState } from "react";
import { Tabs } from "../components/Tabs";
import { Header } from "../components/Header";
import { Footer } from "../components/Footer";
import { UploadSecretsTab } from "../components/UploadSecretsTab";
import { ManageSecretsTab } from "../components/ManageSecretsTab";
import { UseSecretsTab } from "../components/UseSecretsTab";
import { ConnectWalletButton } from "../components/auth/connect-wallet-button";

const TABS = [
  { key: "upload", label: "Upload Secrets", component: <UploadSecretsTab /> },
  { key: "manage", label: "Manage Secrets", component: <ManageSecretsTab /> },
  { key: "use", label: "Use Secrets in Your Code", component: <UseSecretsTab /> },
];

export default function Home() {
  const [selectedTab, setSelectedTab] = useState(TABS[0].key);
  const currentTab = TABS.find((tab) => tab.key === selectedTab);

  return (
    <div className="flex min-h-screen bg-gradient">
      <Header bottom={<ConnectWalletButton />}>
        <Tabs tabs={TABS} selectedTab={selectedTab} setSelectedTab={setSelectedTab} />
      </Header>
      <div className="flex-1 ml-56 flex flex-col min-h-screen">
        <main className="flex-1 flex items-center justify-center">
          <div className="min-w-[320px] max-w-lg w-full text-center text-lg text-foreground font-bold tracking-wider">
            {currentTab?.component}
          </div>
        </main>
        <Footer />
      </div>
    </div>
  );
}
