"use client";

import React from "react";
import { HudFrame } from "../hud-frame";

interface ExplainerPopupProps {
  open: boolean;
  onClose: () => void;
}

export function ExplainerPopup({ open, onClose }: ExplainerPopupProps) {
  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/60"
      onClick={onClose}
    >
      <HudFrame
        className="relative max-w-2xl w-full py-8 px-8"
        onClick={(e: React.MouseEvent) => e.stopPropagation()}
      >
        <button
          className="absolute top-4 right-4 text-primary text-2xl font-bold hover:text-foreground focus:outline-none leading-none"
          onClick={onClose}
          aria-label="Close"
          type="button"
        >
          &times;
        </button>

        <h2 className="text-2xl font-bold text-primary mb-6">Why is this cool?</h2>

        <div className="flex flex-col gap-4 text-sm text-foreground/90 leading-relaxed">
          <div>
            <h3 className="text-primary font-bold mb-1">Sharing Secrets is Hard</h3>
            <p>
              Teams share API keys via Slack DMs and spreadsheets. &ldquo;Proper&rdquo; solutions like
              HashiCorp Vault mean vendor lock-in, recurring fees, and DevOps overhead.
            </p>
          </div>

          <div>
            <h3 className="text-primary font-bold mb-1">Even Harder with AI Agents</h3>
            <p>
              Agents need credentials for tool calling, but how do you trust them with your OpenAI key
              or database password? Traditional secret management wasn&apos;t built for autonomous agents.
            </p>
          </div>

          <div>
            <h3 className="text-primary font-bold mb-1">A Decentralized Alternative</h3>
            <p>
              Client-side encryption exists, but sharing requires centralized services. Our stack is 100%
              decentralized: smart contracts (and NFTs) to manage access control policies,{' '}
              <a href="https://www.litprotocol.com/" target="_blank" rel="noopener noreferrer" className="text-primary hover:underline">Lit Protocol</a>
              (a decentralized key management network) for enforcing those policies, and IPFS for storing
              encrypted data. You can share your credentials and revoke them. No central server, no
              recurring fees and no vendor lock-in.
            </p>
          </div>

          <div>
            <h3 className="text-primary font-bold mb-1">Built for AI Agents</h3>
            <p>
              Works with any TypeScript agent framework. Wrap tool calls, build MCP servers, integrate
              with LangChain or Vercel AI SDK. Give agents proxy access instead of raw credentials.
            </p>
          </div>
        </div>

        <div className="mt-6 pt-4 border-t border-primary/30 text-xs text-foreground/60">
          Built with <a href="https://www.keypo.io" target="_blank" rel="noopener noreferrer" className="text-primary hover:underline">Keypo</a> &mdash; decentralized credential management for humans and agents.
        </div>
      </HudFrame>
    </div>
  );
}
