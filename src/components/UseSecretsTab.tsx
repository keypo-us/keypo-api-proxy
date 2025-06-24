import React, { useState } from "react";

function CopyButton({ code }: { code: string }) {
  const [copied, setCopied] = useState(false);
  return (
    <button
      className="absolute top-3 right-3 px-2 py-1 rounded text-xs shadow z-10"
      style={{ background: 'rgb(var(--primary-foreground))', color: 'rgb(var(--primary))', border: 'none' }}
      onClick={async (e) => {
        e.preventDefault();
        await navigator.clipboard.writeText(code);
        setCopied(true);
        setTimeout(() => setCopied(false), 1200);
      }}
      type="button"
    >
      {copied ? "Copied!" : "Copy"}
    </button>
  );
}

export function UseSecretsTab() {
  const installCmd = "npm install -g @keypo/cli";
  const setupCmd = "keypo setup";
  const syncCmd = "keypo sync <input-file> <output-file>";
  const exampleCmd = `# config.txt\nAPI_KEY=${'{api_key}'}\nDATABASE_URL=${'{database_url}'}\n\nkeypo sync config.txt config-decrypted.txt\n\n# config-decrypted.txt will contain:\nAPI_KEY=actual_decrypted_api_key_value\nDATABASE_URL=actual_decrypted_database_url_value`;

  return (
    <div className="h-screen flex flex-col justify-start overflow-y-auto px-8 py-8">
      <h2 className="text-2xl font-bold mb-4">1. Installation</h2>
      <p className="mb-2 text-sm">Install the Keypo CLI globally using npm:</p>
      <div className="relative max-w-4xl mx-auto mb-8">
        <pre
          className="rounded p-4 text-sm relative"
          style={{ background: 'rgb(var(--primary))', color: 'rgb(var(--primary-foreground))' }}
        >
          <CopyButton code={installCmd} />
          <code>{installCmd}</code>
        </pre>
      </div>

      <h2 className="text-2xl font-bold mb-4">2. Setup</h2>
      <p className="mb-2 text-sm">
        Initialize and configure your Keypo CLI environment:
      </p>
      <div className="relative max-w-4xl mx-auto mb-2">
        <pre
          className="rounded p-4 text-sm relative"
          style={{ background: 'rgb(var(--primary))', color: 'rgb(var(--primary-foreground))' }}
        >
          <CopyButton code={setupCmd} />
          <code>{setupCmd}</code>
        </pre>
      </div>
      <p className="mb-8 text-sm">
        This will prompt you for your private key and RPC URL. <br/>
        <strong>Tip:</strong> You can retrieve your private key by pressing the <b>Export Private Key</b> button on the bottom left side of this page.
      </p>

      <h2 className="text-2xl font-bold mb-4">3. Sync</h2>
      <p className="mb-2 text-sm">
        Replace placeholders in your files with decrypted values from the Keypo network:
      </p>
      <div className="relative max-w-4xl mx-auto mb-2">
        <pre
          className="rounded p-4 text-sm relative"
          style={{ background: 'rgb(var(--primary))', color: 'rgb(var(--primary-foreground))' }}
        >
          <CopyButton code={syncCmd} />
          <code>{syncCmd}</code>
        </pre>
      </div>
      <p className="mb-2 text-sm">
        Example:
      </p>
      <div className="relative max-w-4xl mx-auto">
        <pre
          className="rounded p-4 text-sm relative"
          style={{ background: 'rgb(var(--primary))', color: 'rgb(var(--primary-foreground))' }}
        >
          <CopyButton code={exampleCmd} />
          <code>{exampleCmd}</code>
        </pre>
      </div>
    </div>
  );
} 