"use client";

import React, { useState } from "react";
import { HudFrame } from "./hud-frame";

interface SharePopupProps {
  isOpen: boolean;
  onClose: () => void;
  onShare: (address: string) => void;
  isSharing: boolean;
  shareSuccess?: boolean;
  error?: string;
  selectedKey?: {
    keyName?: string;
    keyIdentifier?: string;
  };
}

export function SharePopup({ 
  isOpen, 
  onClose, 
  onShare, 
  isSharing, 
  shareSuccess, 
  error,
  selectedKey 
}: SharePopupProps) {
  const [address, setAddress] = useState("");

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (address.trim()) {
      onShare(address.trim());
      setAddress(""); // Reset the input after submission
    }
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <HudFrame className="w-full max-w-4xl mx-4">
        <div className="relative p-6">
          <button
            onClick={onClose}
            className="absolute top-2 right-2 text-primary hover:text-foreground"
            aria-label="Close"
          >
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-6 h-6">
              <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>

          <div className="text-center">
            {!isSharing && !shareSuccess && (
              <form onSubmit={handleSubmit} className="space-y-4">
                <h3 className="text-primary font-bold text-lg">Share Secret</h3>
                <div className="space-y-2 text-sm">
                  <div className="flex items-center gap-2">
                    <span className="font-bold text-primary whitespace-nowrap">Name:</span>
                    <span className="text-foreground">{selectedKey?.keyName}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="font-bold text-primary whitespace-nowrap">Data ID:</span>
                    <span className="text-foreground font-mono">{selectedKey?.keyIdentifier}</span>
                  </div>
                  <div>
                    <input
                      type="text"
                      value={address}
                      onChange={(e) => setAddress(e.target.value)}
                      className="w-full px-3 py-2 rounded border border-primary bg-black text-foreground text-sm focus:outline-none focus:ring-2 focus:ring-primary"
                      placeholder="Enter email address"
                      required
                    />
                  </div>
                </div>
                <button
                  type="submit"
                  className="px-4 py-2 bg-primary text-black font-bold rounded hover:bg-orange-400 transition-colors text-sm"
                >
                  Share
                </button>
              </form>
            )}
            
            {isSharing && (
              <div className="space-y-4">
                <h3 className="text-primary font-bold text-lg">Sharing secret</h3>
                <div className="dot-ellipsis">
                  <span>.</span>
                  <span>.</span>
                  <span>.</span>
                </div>
              </div>
            )}
            
            {!isSharing && shareSuccess && (
              <div className="space-y-4">
                <h3 className="text-green-400 font-bold text-lg">Share successful!</h3>
                <p className="text-foreground text-sm">The secret has been shared successfully.</p>
              </div>
            )}
            
            {!isSharing && error && (
              <div className="space-y-4">
                <h3 className="text-red-400 font-bold text-lg">Error</h3>
                <p className="text-red-400 text-sm">{error}</p>
              </div>
            )}
          </div>
        </div>
      </HudFrame>
    </div>
  );
} 