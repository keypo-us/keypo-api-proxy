"use client";

import React, { useState } from "react";
import { HudFrame } from "./hud-frame";

type KeyData = {
  keyName?: string;
  keyIdentifier?: string;
  owner?: string;
};

interface UpdatePopupProps {
  isOpen: boolean;
  onClose: () => void;
  onUpdate: (value: string, key: KeyData) => Promise<void>;
  isUpdating: boolean;
  updateSuccess?: boolean;
  error?: string;
  selectedKey: KeyData;
}

export function UpdatePopup({ isOpen, onClose, onUpdate, isUpdating, updateSuccess, error, selectedKey }: UpdatePopupProps) {
  const [newValue, setNewValue] = useState("");

  if (!isOpen) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (newValue.trim()) {
      await onUpdate(newValue.trim(), selectedKey);
      setNewValue(""); // Reset the input after successful update
    }
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <HudFrame className="w-full max-w-2xl mx-4">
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
            {!isUpdating && !updateSuccess && (
              <form onSubmit={handleSubmit} className="space-y-4">
                <h3 className="text-primary font-bold text-lg">Update Secret</h3>
                <div>
                  <input
                    type="text"
                    value={newValue}
                    onChange={(e) => setNewValue(e.target.value)}
                    className="w-full px-3 py-2 rounded border border-primary bg-black text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
                    placeholder="Enter new value"
                    required
                  />
                </div>
                <button
                  type="submit"
                  className="px-4 py-2 bg-primary text-black font-bold rounded hover:bg-orange-400 transition-colors"
                >
                  Update
                </button>
              </form>
            )}
            
            {isUpdating && (
              <div className="space-y-4">
                <h3 className="text-primary font-bold text-lg">Update in progress</h3>
                <div className="dot-ellipsis">
                  <span>.</span>
                  <span>.</span>
                  <span>.</span>
                </div>
              </div>
            )}
            
            {!isUpdating && updateSuccess && (
              <div className="space-y-4">
                <h3 className="text-green-400 font-bold text-lg">Update complete!</h3>
              </div>
            )}
            
            {!isUpdating && error && (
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