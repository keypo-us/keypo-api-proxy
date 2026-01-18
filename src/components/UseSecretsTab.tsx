import React, { useState } from "react";

const CopyIcon = (
  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-5 h-5" style={{ color: 'rgb(var(--primary))' }}>
    <rect x="8" y="8" width="8" height="12" rx="2" className="fill-background" />
    <path strokeLinecap="round" strokeLinejoin="round" d="M16 8V6a2 2 0 0 0-2-2H8a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h6a2 2 0 0 0 2-2v-2" />
  </svg>
);

function CopyButton({ code }: { code: string }) {
  const [copied, setCopied] = useState(false);
  return (
    <div className="absolute top-3 right-3 flex flex-col items-center z-10">
      {copied && (
        <span className="mb-1 px-2 py-0.5 rounded text-xs font-bold text-white bg-black/80 shadow">Copied!</span>
      )}
      <button
        className="w-8 h-8 flex items-center justify-center rounded-full shadow"
        style={{ background: 'rgb(var(--primary-foreground))', border: 'none' }}
        onClick={async (e) => {
          e.preventDefault();
          await navigator.clipboard.writeText(code);
          setCopied(true);
          setTimeout(() => setCopied(false), 1200);
        }}
        type="button"
        title={copied ? 'Copied!' : 'Copy'}
        aria-label="Copy"
      >
        {CopyIcon}
      </button>
    </div>
  );
}

export function UseSecretsTab() {
  const [activeTab, setActiveTab] = useState<'openai' | 'zapper'>('openai');
  const [environment, setEnvironment] = useState<'browser' | 'node'>('browser');

  const browserImportCode = `import {
  proxyExecute,
  type ProxyExecuteConfig,
  init,
  } from "@keypo/typescript-sdk";
import { ethers } from "ethers";`;

  const nodeImportCode = `import {
  proxyExecuteServer,
  type ProxyExecuteConfig,
  init,
  } from "@keypo/typescript-sdk-server";
import { ethers } from "ethers";`;

  const importCode = environment === 'browser' ? browserImportCode : nodeImportCode;

  const setupCode = `const provider = new ethers.providers.JsonRpcProvider(RPC_URL);
const wallet = new ethers.Wallet(PK as string, provider);

const config = await init("https://api.keypo.io");

const DATA_IDENTIFIER = "place Data ID of encrypted API key here"`;

  const openaiApiCallCodeBrowser = `await proxyExecute(
  DATA_IDENTIFIER,
  wallet,
  {
    method: "POST",
    url: "https://api.openai.com/v1/chat/completions",
    headers: {
      "Content-Type": "application/json",
      "Authorization": "Bearer \${apiKey}" // This will be replaced with the actual API key
    },
    body: {
      model: "gpt-3.5-turbo",
      messages: [{ role: "user", content: "Write one sentence about a cat" }]
    }
  },
  config.proxyExecuteConfig as ProxyExecuteConfig,
  true
);`;

  const openaiApiCallCodeNode = `await proxyExecuteServer(
  DATA_IDENTIFIER,
  wallet,
  {
    method: "POST",
    url: "https://api.openai.com/v1/chat/completions",
    headers: {
      "Content-Type": "application/json",
      "Authorization": "Bearer \${apiKey}" // This will be replaced with the actual API key
    },
    body: {
      model: "gpt-3.5-turbo",
      messages: [{ role: "user", content: "Write one sentence about a cat" }]
    }
  },
  config.proxyExecuteConfig as ProxyExecuteConfig,
  true
);`;

  const zapperApiCallCodeBrowser = `const response = await proxyExecute(
      DATA_IDENTIFIER,
      wallet,
      {
        method: 'POST',
        url: 'https://public.zapper.xyz/graphql',
        headers: {
          'Content-Type': 'application/json',
          'x-zapper-api-key': '\${apiKey}', // The proxy will fill this in using your encrypted key
        },
        body: {
            query: \`
              query TokenBalances(\$addresses: [Address!]!) {
                portfolio(addresses: \$addresses) {
                  totals {
                    total
                    totalByNetwork {
                      network
                      total
                    }
                  }
                }
              }
            \`,
            variables: {
              addresses: [wallet.address]
            }
          }
      },
      config.proxyExecuteConfig as ProxyExecuteConfig,
      true
    );`;

  const zapperApiCallCodeNode = `const response = await proxyExecuteServer(
      DATA_IDENTIFIER,
      wallet,
      {
        method: 'POST',
        url: 'https://public.zapper.xyz/graphql',
        headers: {
          'Content-Type': 'application/json',
          'x-zapper-api-key': '\${apiKey}', // The proxy will fill this in using your encrypted key
        },
        body: {
            query: \`
              query TokenBalances(\$addresses: [Address!]!) {
                portfolio(addresses: \$addresses) {
                  totals {
                    total
                    totalByNetwork {
                      network
                      total
                    }
                  }
                }
              }
            \`,
            variables: {
              addresses: [wallet.address]
            }
          }
      },
      config.proxyExecuteConfig as ProxyExecuteConfig,
      true
    );`;

  const openaiApiCallCode = environment === 'browser' ? openaiApiCallCodeBrowser : openaiApiCallCodeNode;
  const zapperApiCallCode = environment === 'browser' ? zapperApiCallCodeBrowser : zapperApiCallCodeNode;

  return (
    <div className="h-screen flex flex-col justify-start overflow-y-auto px-8 py-8">
      {/* Environment Toggle */}
      <div className="max-w-4xl mx-auto w-full mb-6">
        <div className="text-sm text-center mb-2">Select your environment:</div>
        <div className="flex justify-center">
          <div className="inline-flex rounded-lg overflow-hidden" style={{ border: '1px solid rgb(var(--primary))' }}>
            <button
              className={`px-4 py-2 font-medium text-sm transition-colors duration-150 focus:outline-none ${
                environment === 'browser'
                  ? 'text-[rgb(var(--primary-foreground))] bg-[rgb(var(--primary))]'
                  : 'text-[rgb(var(--primary))] bg-transparent hover:bg-orange-100/20'
              }`}
              onClick={() => setEnvironment('browser')}
            >
              Browser
            </button>
            <button
              className={`px-4 py-2 font-medium text-sm transition-colors duration-150 focus:outline-none ${
                environment === 'node'
                  ? 'text-[rgb(var(--primary-foreground))] bg-[rgb(var(--primary))]'
                  : 'text-[rgb(var(--primary))] bg-transparent hover:bg-orange-100/20'
              }`}
              onClick={() => setEnvironment('node')}
            >
              Node.js
            </button>
          </div>
        </div>
        <div className="text-xs text-center mt-2 opacity-70">
          {environment === 'browser'
            ? 'Using @keypo/typescript-sdk for browser environments'
            : 'Using @keypo/typescript-sdk-server for Node.js environments'}
        </div>
      </div>

      <h2 className="text-2xl font-bold mb-4">1. Import required modules</h2>
      <div className="relative max-w-4xl mx-auto mb-8">
        <pre
          className="rounded p-4 pr-16 text-sm relative text-left"
          style={{ background: 'rgb(var(--primary))', color: 'rgb(var(--primary-foreground))' }}
        >
          <CopyButton code={importCode} />
          <code className="block">{importCode}</code>
        </pre>
      </div>

      <h2 className="text-2xl font-bold mb-4">2. Set up your wallet and Keypo configuration</h2>
      <div className="mb-2 w-full flex justify-center">
        <div className="text-sm max-w-xl mx-auto text-center">
          Tip: You can retrieve your private key by pressing the Export Private Key button on the bottom left side of this page.
        </div>
      </div>
      <div className="relative max-w-4xl mx-auto mb-8">
        <pre
          className="rounded p-4 pr-16 text-sm relative text-left"
          style={{ background: 'rgb(var(--primary))', color: 'rgb(var(--primary-foreground))' }}
        >
          <CopyButton code={setupCode} />
          <code className="block">{setupCode}</code>
        </pre>
      </div>

      <h2 className="text-2xl font-bold mb-4">3. Fire off API call</h2>
      <div className="text-sm max-w-xl mx-auto text-center">Keypo is compatible with any REST or GraphQL API. Below are a couple examples.</div>
      
      {/* Tab Navigation and Content as a single card */}
      <div className="max-w-4xl mx-auto w-full">
        <div className="flex w-full" style={{ background: 'rgb(var(--primary-foreground))', borderTopLeftRadius: '0.5rem', borderTopRightRadius: '0.5rem' }}>
          <button
            className={`flex-1 px-4 py-2 font-medium text-sm transition-colors duration-150 focus:outline-none ${
              activeTab === 'openai'
                ? 'text-[rgb(var(--primary-foreground))] bg-[rgb(var(--primary))]'
                : 'text-[rgb(var(--primary))] bg-[rgb(var(--primary-foreground))] hover:bg-orange-100'
            }`}
            style={{
              borderBottom: activeTab === 'openai' ? '2px solid rgb(var(--primary))' : 'none',
              borderTopLeftRadius: '0.5rem',
              borderTopRightRadius: '0.5rem',
            }}
            onClick={() => setActiveTab('openai')}
          >
            OpenAI (REST)
          </button>
          <button
            className={`flex-1 px-4 py-2 font-medium text-sm transition-colors duration-150 focus:outline-none ${
              activeTab === 'zapper'
                ? 'text-[rgb(var(--primary-foreground))] bg-[rgb(var(--primary))]'
                : 'text-[rgb(var(--primary))] bg-[rgb(var(--primary-foreground))] hover:bg-orange-100'
            }`}
            style={{
              borderBottom: activeTab === 'zapper' ? '2px solid rgb(var(--primary))' : 'none',
              borderTopLeftRadius: '0.5rem',
              borderTopRightRadius: '0.5rem',
            }}
            onClick={() => setActiveTab('zapper')}
          >
            Zapper (GraphQL)
          </button>
        </div>
        <div className="relative w-full" style={{ borderBottomLeftRadius: '0.5rem', borderBottomRightRadius: '0.5rem', overflow: 'hidden' }}>
          <pre
            className="p-4 pr-16 text-sm relative text-left"
            style={{ background: 'rgb(var(--primary))', color: 'rgb(var(--primary-foreground))', borderBottomLeftRadius: '0.5rem', borderBottomRightRadius: '0.5rem', marginTop: 0 }}
          >
            <CopyButton code={activeTab === 'openai' ? openaiApiCallCode : zapperApiCallCode} />
            <code className="block">{activeTab === 'openai' ? openaiApiCallCode : zapperApiCallCode}</code>
          </pre>
        </div>
      </div>
    </div>
  );
} 