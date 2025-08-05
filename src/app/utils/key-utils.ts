import { list } from "@keypo/typescript-sdk";
import refs from "../../../public/refs.json";

export const getKeyDataByUser = async (
    minterAddress: string
  ): Promise<
    {
      keyIdentifier: string;
      keyContractAddress: string;
      id?: string;
      keyCID?: string;
      keyName?: string;
      keyMetadata?: string;
    }[]
  > => {
    console.log("=== getKeyDataByUser START ===");
    console.log("minterAddress:", minterAddress);
    console.log("KeypoApiUrl:", refs.KeypoApiUrl);
    
    try {
      const dataInfoMap = await list(minterAddress, true, refs.KeypoApiUrl);
      console.log("getKeyDataByUser dataInfoMap", dataInfoMap);
      console.log("dataInfoMap keys:", Object.keys(dataInfoMap || {}));
      console.log("dataInfoMap length:", Object.keys(dataInfoMap || {}).length);
      
      const keyList = Object.values(dataInfoMap || {})
        .filter((file: any) => {
          try {
            console.log("Processing file:", { 
              dataIdentifier: file.dataIdentifier,
              hasUserMetaData: !!file.dataMetadata?.userMetaData 
            });
            
            const userMeta = file.dataMetadata?.userMetaData ? JSON.parse(file.dataMetadata.userMetaData) : null;
            console.log("Parsed userMeta:", userMeta);
            
            const isProxyKey = userMeta && userMeta.fileUseType === "proxy-key";
            console.log("Is proxy key:", isProxyKey);
            
            return isProxyKey;
          } catch (parseError) {
            console.error("Error parsing userMetaData:", parseError);
            return false;
          }
        })
        .map((file: any) => ({
          keyIdentifier: file.dataIdentifier,
          keyContractAddress: file.dataContractAddress,
          keyCID: file.cid,
          keyName: file.dataMetadata.name,
          owner: file.owner,
          ownerAddress: file.owner,
        }));
      console.log("getKeyDataByUser keyList", keyList);
      console.log("=== getKeyDataByUser SUCCESS ===");
      return keyList;
    } catch (error) {
      console.error("=== getKeyDataByUser ERROR ===");
      console.error("Error in getKeyDataByUser:", error);
      console.error("Error type:", error?.constructor?.name);
      console.error("Error message:", (error as Error)?.message);
      console.error("Error stack:", (error as Error)?.stack);
      throw error;
    }
  };