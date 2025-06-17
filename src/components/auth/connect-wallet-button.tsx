import React from "react";
import { disconnectWeb3 } from "@lit-protocol/auth-browser";
import { usePrivy } from "@privy-io/react-auth";

export function ConnectWalletButton() {
  const { ready, authenticated, login, logout, user } = usePrivy();

  // Wait until the Privy client is ready before taking any actions
  if (!ready) {
    return null;
  }

  return (
    <div className="flex flex-col items-center w-full">
      {authenticated ? (
        <>
          <button
            className="w-full px-4 py-2 rounded-md text-left text-primary font-bold tracking-wider border-none bg-transparent cursor-pointer overflow-hidden text-ellipsis whitespace-nowrap hover:text-foreground focus:outline-none"
            disabled
            title={user?.email?.address || "Connected"}
            style={{ maxWidth: '100%' }}
          >
            {user?.email?.address || "Connected"}
          </button>
          <button
            onClick={async () => {
              disconnectWeb3();
              await logout();
            }}
            className="w-full px-4 py-2 rounded-md text-left text-primary font-bold tracking-wider border-none bg-transparent cursor-pointer hover:text-foreground focus:outline-none"
          >
            Log Out
          </button>
        </>
      ) : (
        <button
          onClick={login}
          className="w-full px-4 py-2 rounded-md text-left text-primary font-bold tracking-wider border-none bg-transparent cursor-pointer hover:text-foreground focus:outline-none"
        >
          Log In
        </button>
      )}
    </div>
  );
}
