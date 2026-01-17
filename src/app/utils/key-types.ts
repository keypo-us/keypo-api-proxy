import { type DecryptConfig, type EncryptConfig, type DeleteConfig, type ShareConfig, type EncryptForProxyConfig } from "@keypo/typescript-sdk";
import refs from "../../../public/refs.json";

const ONE_HOUR_FROM_NOW = new Date(
    Date.now() + 1000 * 60 * 60,
  ).toISOString();
  const apiUrl = refs.KeypoApiUrl;
  const permissionsValidatorAddress = refs.DefaultValidationContractAddress;
  const permissionsRegistryContractAddress = refs.RegistryContractAddress;
  const zeroDevProjectId = process.env.NEXT_PUBLIC_ZERODEV_PROJECT_ID;
  const bundlerRpcUrl = `${refs.BundlerRpcBaseUrl}/${zeroDevProjectId}/chain/${refs.ChainId}`;
  const proxyAddress = refs.DefaultLitActionCID;

export const decryptConfig: DecryptConfig = {
    registryContractAddress: permissionsRegistryContractAddress,
    chain: refs.Chain,
    expiration: ONE_HOUR_FROM_NOW,
    apiUrl: apiUrl,
  };

  export const encryptConfig: EncryptConfig = {
    apiUrl: apiUrl || "",
    validatorAddress: permissionsValidatorAddress || "",
    registryContractAddress: permissionsRegistryContractAddress || "",
    bundlerRpcUrl: bundlerRpcUrl || "",
};

export const encryptForProxyConfig: EncryptForProxyConfig = {
    apiUrl: apiUrl || "",
    validatorAddress: permissionsValidatorAddress || "",
    registryContractAddress: permissionsRegistryContractAddress || "",
    bundlerRpcUrl: bundlerRpcUrl || "",
    proxyAddress: proxyAddress || "",
};

export const deleteConfig: DeleteConfig = {
    permissionsRegistryContractAddress: permissionsRegistryContractAddress,
    bundlerRpcUrl: bundlerRpcUrl,
  };

export const shareConfig: ShareConfig = {
    permissionsRegistryContractAddress: permissionsRegistryContractAddress,
    bundlerRpcUrl: bundlerRpcUrl,
  };