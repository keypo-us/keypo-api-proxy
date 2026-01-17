"use client";

import React, { useState, useRef, useEffect } from "react";
import { useWalletClient } from "./auth/WalletClientProvider";
import { preProcess, encryptForProxy, getDataInfo } from "@keypo/typescript-sdk";
import { getKeyDataByUser } from "../app/utils/key-utils";
import refs from "../../public/refs.json";
import { UploadPopup } from "./popups/upload-popup";
import { useWallets, usePrivy } from "@privy-io/react-auth";
import { encryptForProxyConfig } from "../app/utils/key-types";

interface KeyData {
  keyIdentifier: string;
  keyContractAddress: string;
  keyName?: string;
  owner?: string;
  id?: string;
  keyCID?: string;
  keyMetadata?: string;
}

interface UploadState {
  form: { name: string; value: string };
  isUploading: boolean;
  showPopup: boolean;
  uploadData: {
    name: string;
    dataIdentifier?: string;
    dataCid?: string;
    dataContractAddress?: string;
  } | null;
  error?: string;
}

export function UploadSecretsTab() {
  const { walletClient, authorization } = useWalletClient();
  const { wallets } = useWallets();
  const { authenticated, login } = usePrivy();
  const userWallet = wallets.find(
    (wallet) => wallet.walletClientType === "privy"
  );
  const [state, setState] = useState<UploadState>({
    form: { name: "", value: "" },
    isUploading: false,
    showPopup: false,
    uploadData: null,
  });

  // Ref to store pending upload when user needs to login first
  const pendingUploadRef = useRef<{ name: string; value: string } | null>(null);

  // Auto-upload after login completes
  useEffect(() => {
    if (authenticated && walletClient && authorization && pendingUploadRef.current) {
      const { name, value } = pendingUploadRef.current;
      pendingUploadRef.current = null;
      uploadSecret(name, value);
    }
  }, [authenticated, walletClient, authorization]);

  // Function to handle uploading the secret
  const uploadSecret = async (name: string, value: string) => {
    console.log("=== UPLOAD SECRET START ===");
    console.log("Input parameters:", { name, valueLength: value?.length || 0 });

    // Prompt login if not authenticated, store pending upload
    if (!authenticated) {
      pendingUploadRef.current = { name, value };
      login();
      return;
    }

    try {
      setState(prev => ({ ...prev, isUploading: true, showPopup: true, error: undefined }));

      console.log("Checking wallet client and authorization...");
      console.log("walletClient exists:", !!walletClient);
      console.log("authorization exists:", !!authorization);
      console.log("userWallet exists:", !!userWallet);
      console.log("userWallet address:", userWallet?.address);
      
      if (!walletClient || !authorization || !userWallet?.address) {
        const missingItems = [];
        if (!walletClient) missingItems.push("walletClient");
        if (!authorization) missingItems.push("authorization");
        if (!userWallet?.address) missingItems.push("userWallet.address");
        console.error("Missing required items:", missingItems);
        throw new Error("Wallet client or authorization or user wallet address is not ready.");
      }

      console.log("All wallet components ready, checking existing keys...");
      
      // Check if name already exists
      const existingKeys = await getKeyDataByUser(userWallet?.address);
      console.log("Existing keys:", existingKeys);
      const nameExists = existingKeys.some((key: KeyData) => 
        key.keyName === name && 
        key.owner === "Me"
      );
      
      console.log("Name exists check:", { name, nameExists });
      
      if (nameExists) {
        throw new Error(`A secret with the name "${name}" already exists. Please choose a different name.`);
      }

      console.log("Starting preProcess...");
      // 1. Pre-process data
      const { dataOut, metadataOut } = await preProcess(
        value,
        name,
        true,
        { fileUseType: "proxy-key" }
      );
      console.log("preProcess completed:", { 
        dataOutLength: dataOut?.length || 0, 
        metadataOut: metadataOut 
      });
      
      console.log("Starting encryptForProxy...");
      console.log("encryptForProxyConfig:", encryptForProxyConfig);
      console.log("walletClient type:", typeof walletClient);
      console.log("authorization type:", typeof authorization);
      console.log("dataOut type:", typeof dataOut);
      console.log("metadataOut type:", typeof metadataOut);
      
      // 3. Encrypt data
      const result = await encryptForProxy(
        dataOut,
        walletClient as any,
        metadataOut,
        encryptForProxyConfig,
        authorization,
        true
      );
      console.log("encryptForProxy completed:", { 
        dataIdentifier: result.dataIdentifier,
        dataCID: result.dataCID,
        resultKeys: Object.keys(result)
      });

      console.log("Getting data info...");
      // 4. Get data info
      const dataInfo = await getDataInfo(result.dataIdentifier, true, refs.KeypoApiUrl);
      console.log("getDataInfo completed:", { 
        dataContractAddress: dataInfo?.dataContractAddress,
        dataInfoKeys: dataInfo ? Object.keys(dataInfo) : null
      });

      console.log("Setting final state...");
      setState(prev => ({
        ...prev,
        uploadData: {
          name,
          dataIdentifier: result.dataIdentifier,
          dataCid: result.dataCID,
          dataContractAddress: dataInfo?.dataContractAddress,
        },
        form: { name: "", value: "" },
      }));
      
      console.log("=== UPLOAD SECRET SUCCESS ===");
    } catch (err) {
      console.error("=== UPLOAD SECRET ERROR ===");
      console.error("Error type:", err?.constructor?.name);
      console.error("Error message:", (err as Error)?.message);
      console.error("Error stack:", (err as Error)?.stack);
      console.error("Full error object:", err);
      
      setState(prev => ({ 
        ...prev, 
        showPopup: true, 
        error: err instanceof Error ? err.message : "An error occurred while uploading the secret." 
      }));
    } finally {
      console.log("Setting isUploading to false");
      setState(prev => ({ ...prev, isUploading: false }));
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    uploadSecret(state.form.name, state.form.value);
  };

  return (
    <div className="flex items-center justify-center h-full w-full">
      <form onSubmit={handleSubmit} className="flex flex-col gap-4 items-center w-full max-w-full px-2">
        <div className="flex items-center gap-2 w-full max-w-2xl">
          <label className="text-primary font-bold text-sm whitespace-nowrap w-40 flex-shrink-0 text-right" htmlFor="secret-name">
            API Key Name
          </label>
          <input
            id="secret-name"
            type="text"
            value={state.form.name}
            onChange={e => setState(prev => ({ ...prev, form: { ...prev.form, name: e.target.value } }))}
            className="px-3 py-2 rounded border border-primary bg-black text-foreground focus:outline-none focus:ring-2 focus:ring-primary flex-grow min-w-0 max-w-full text-sm w-full"
            placeholder="Enter API key name"
            required
          />
        </div>
        <div className="flex items-center gap-2 w-full max-w-2xl">
          <label className="text-primary font-bold text-sm whitespace-nowrap w-40 flex-shrink-0 text-right" htmlFor="secret-value">
            API Key Value
          </label>
          <input
            id="secret-value"
            type="text"
            value={state.form.value}
            onChange={e => setState(prev => ({ ...prev, form: { ...prev.form, value: e.target.value } }))}
            className="px-3 py-2 rounded border border-primary bg-black text-foreground focus:outline-none focus:ring-2 focus:ring-primary flex-grow min-w-0 max-w-full text-sm w-full"
            placeholder="Enter API key value"
            required
          />
        </div>
        <button
          type="submit"
          className="mt-2 px-4 py-2 rounded bg-primary text-black font-bold hover:bg-orange-400 transition-colors mx-auto"
        >
          Upload Secret
        </button>
      </form>

      <UploadPopup
        isOpen={state.showPopup}
        onClose={() => setState(prev => ({ ...prev, showPopup: false, uploadData: null, error: undefined }))}
        isUploading={state.isUploading}
        uploadData={state.uploadData || undefined}
        error={state.error}
      />
    </div>
  );
} 