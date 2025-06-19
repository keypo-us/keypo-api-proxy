"use client";

import React, { useState } from "react";
import { useWalletClient } from "../components/WalletClientProvider";
import { preProcess, encrypt, type EncryptConfig, getDataInfo } from "keypo-sdk";
import refs from "../../public/refs.json";
import { UploadPopup } from "./upload-popup";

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
}

export function UploadSecretsTab() {
  const { walletClient, authorization } = useWalletClient();
  const [state, setState] = useState<UploadState>({
    form: { name: "", value: "" },
    isUploading: false,
    showPopup: false,
    uploadData: null,
  });

  // Function to handle uploading the secret
  const uploadSecret = async (name: string, value: string) => {
    try {
      console.log("Starting upload process...");
      setState(prev => ({ ...prev, isUploading: true, showPopup: true }));
      
      if (!walletClient || !authorization) {
        throw new Error("Wallet client or authorization is not ready.");
      }
      // 1. Pre-process data
      console.log("Pre-processing data...");
      const { dataOut, metadataOut } = await preProcess(
        value,
        name,
        true,
        { fileUseType: "key" }
      );
      // 2. Get config
      const apiUrl = refs.KeypoApiUrl;
      const permissionsValidatorAddress = refs.DefaultValidationContractAddress;
      const permissionsRegistryContractAddress = refs.RegistryContractAddress;
      const bundlerRpcUrl = refs.BundlerRpcUrl;
      const config: EncryptConfig = {
        apiUrl: apiUrl || "",
        validatorAddress: permissionsValidatorAddress || "",
        registryContractAddress: permissionsRegistryContractAddress || "",
        bundlerRpcUrl: bundlerRpcUrl || "",
      };
      // 3. Encrypt data
      console.log("Encrypting data...");
      const result = await encrypt(
        dataOut,
        walletClient as any,
        metadataOut,
        authorization,
        config,
        true
      );

      // 4. Get data info
      const dataInfo = await getDataInfo(result.dataIdentifier, true, refs.KeypoApiUrl);

      setState(prev => ({
        ...prev,
        uploadData: {
          name,
          dataIdentifier: result.dataIdentifier,
          dataCid: result.dataCID,
          dataContractAddress: dataInfo.dataContractAddress,
        },
        form: { name: "", value: "" },
      }));
    } catch (err) {
      console.error("Upload secret error:", err);
      setState(prev => ({ ...prev, showPopup: false }));
    } finally {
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
            Secret Name
          </label>
          <input
            id="secret-name"
            type="text"
            value={state.form.name}
            onChange={e => setState(prev => ({ ...prev, form: { ...prev.form, name: e.target.value } }))}
            className="px-3 py-2 rounded border border-primary bg-black text-foreground focus:outline-none focus:ring-2 focus:ring-primary flex-grow min-w-0 max-w-full text-sm w-full"
            placeholder="Enter secret name"
            required
          />
        </div>
        <div className="flex items-center gap-2 w-full max-w-2xl">
          <label className="text-primary font-bold text-sm whitespace-nowrap w-40 flex-shrink-0 text-right" htmlFor="secret-value">
            Secret Value
          </label>
          <input
            id="secret-value"
            type="text"
            value={state.form.value}
            onChange={e => setState(prev => ({ ...prev, form: { ...prev.form, value: e.target.value } }))}
            className="px-3 py-2 rounded border border-primary bg-black text-foreground focus:outline-none focus:ring-2 focus:ring-primary flex-grow min-w-0 max-w-full text-sm w-full"
            placeholder="Enter secret value"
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
        onClose={() => setState(prev => ({ ...prev, showPopup: false, uploadData: null }))}
        isUploading={state.isUploading}
        uploadData={state.uploadData || undefined}
      />
    </div>
  );
} 