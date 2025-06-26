'use client';
import { useState, useEffect } from "react";
import { Tabs } from "../components/Tabs";
import { Header } from "../components/Header";
import { UploadSecretsTab } from "../components/UploadSecretsTab";
import { ManageSecretsTab } from "../components/ManageSecretsTab";
import { UseSecretsTab } from "../components/UseSecretsTab";
import { ConnectWalletButton } from "../components/auth/connect-wallet-button";
import { usePrivy } from "@privy-io/react-auth";
import { LoginPopup } from "../components/popups/login-popup";

const TABS = [
  { key: "upload", label: "Upload API Keys", component: <UploadSecretsTab /> },
  { key: "manage", label: "Manage API Keys", component: <ManageSecretsTab /> },
  { key: "use", label: "Access Secure Proxy in Your Code", component: <UseSecretsTab /> },
];

export default function Home() {
  const { authenticated, isModalOpen } = usePrivy();
  const [state, setState] = useState({
    selectedTab: TABS[0].key,
    isLoggedIn: authenticated,
  });
  const currentTab = TABS.find((tab) => tab.key === state.selectedTab);

  // Keep isLoggedIn in sync with authenticated
  useEffect(() => {
    setState((s) => ({ ...s, isLoggedIn: authenticated }));
  }, [authenticated]);

  return (
    <div className="flex min-h-screen h-screen bg-gradient">
      {!state.isLoggedIn && !isModalOpen && <LoginPopup />}
      <Header bottom={<ConnectWalletButton />}>
        <Tabs
          tabs={TABS}
          selectedTab={state.selectedTab}
          setSelectedTab={key => setState(s => ({ ...s, selectedTab: key }))}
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
