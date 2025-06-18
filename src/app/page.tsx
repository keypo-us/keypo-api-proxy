'use client';
import { useState, useEffect } from "react";
import { Tabs } from "../components/Tabs";
import { Header } from "../components/Header";
import { Footer } from "../components/Footer";
import { UploadSecretsTab } from "../components/UploadSecretsTab";
import { ManageSecretsTab } from "../components/ManageSecretsTab";
import { UseSecretsTab } from "../components/UseSecretsTab";
import { ConnectWalletButton } from "../components/auth/connect-wallet-button";
import { usePrivy } from "@privy-io/react-auth";
import { LoginPopup } from "../components/login-popup";

const TABS = [
  { key: "upload", label: "Upload Secrets", component: <UploadSecretsTab /> },
  { key: "manage", label: "Manage Secrets", component: <ManageSecretsTab /> },
  { key: "use", label: "Use Secrets in Your Code", component: <UseSecretsTab /> },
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
    <div className="flex min-h-screen h-screen bg-gradient relative">
      {!state.isLoggedIn && !isModalOpen && <LoginPopup />}
      <Header bottom={<ConnectWalletButton />}>
        <Tabs tabs={TABS} selectedTab={state.selectedTab} setSelectedTab={key => setState(s => ({ ...s, selectedTab: key }))} />
      </Header>
      <div className="flex-1 flex flex-col h-full w-full ml-72">
        <main className="flex-1 flex flex-col items-stretch justify-center h-full w-full">
          <div className="flex-1 w-full h-full text-center text-lg text-foreground font-bold tracking-wider p-0 m-0">
            {currentTab?.component}
          </div>
        </main>
        <Footer />
      </div>
    </div>
  );
}
