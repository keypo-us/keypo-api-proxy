import React, { createContext, useContext, useState, useEffect } from "react";
import { usePrivy, useSignAuthorization } from "@privy-io/react-auth";
import { getWalletClientAndAuthorization } from "../app/utils/wallet-utils";

export const WalletClientContext = createContext({
  walletClient: null,
  authorization: null,
});

export const useWalletClient = () => useContext(WalletClientContext);

export const WalletClientProvider = ({ children }: { children: React.ReactNode }) => {
  const { authenticated, user } = usePrivy();
  const [state, setState] = useState<{
    walletClient: any | null;
    authorization: any | null;
  }>({ walletClient: null, authorization: null });
  const { signAuthorization } = useSignAuthorization();

  useEffect(() => {
    const fetchData = async () => {
      if (authenticated && user) {
        // TODO: Replace with your actual signAuthorization function
        const result = await getWalletClientAndAuthorization(user.wallet, signAuthorization);
        setState({ walletClient: result.walletClient, authorization: result.authorization });
      } else {
        setState({ walletClient: null, authorization: null });
      }
    };
    fetchData();
  }, [authenticated, user, signAuthorization]);

  return (
    <WalletClientContext.Provider value={state}>
      {children}
    </WalletClientContext.Provider>
  );
}; 