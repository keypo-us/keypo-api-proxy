"use client";

import React, { useState } from "react";
import { useWalletClient } from "../components/WalletClientProvider";
import { preProcess, encrypt, type EncryptConfig } from "keypo-sdk";
import refs from "../../public/refs.json";

export function UploadSecretsTab() {
  const { walletClient, authorization } = useWalletClient();
  const [form, setForm] = useState({ name: "", value: "" });

  // Function to handle uploading the secret
  const uploadSecret = async (name: string, value: string) => {
    try {
      if (!walletClient || !authorization) {
        throw new Error("Wallet client or authorization is not ready.");
      }
      // 1. Pre-process data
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
      const result = await encrypt(
        dataOut,
        walletClient as any,
        metadataOut,
        authorization,
        config,
        true
      );
      console.log("result", result);
    } catch (err) {
      console.error("Upload secret error:", err);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    uploadSecret(form.name, form.value);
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
            value={form.name}
            onChange={e => setForm(f => ({ ...f, name: e.target.value }))}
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
            value={form.value}
            onChange={e => setForm(f => ({ ...f, value: e.target.value }))}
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
    </div>
  );
} 