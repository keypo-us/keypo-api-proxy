# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Build and Development Commands

```bash
npm run dev      # Start development server (http://localhost:3000)
npm run build    # Production build
npm run start    # Start production server
npm run lint     # Run ESLint
```

## Architecture Overview

This is a **Next.js 15 App Router** application (React 19, TypeScript) for secure API key/secret management using blockchain-based encryption. Users can upload, manage, and share encrypted secrets through a proxy architecture.

### Core Technology Stack
- **Authentication**: Privy (embedded wallets on Base Sepolia testnet)
- **Encryption**: Lit Protocol (v7.2.0) via `@keypo/typescript-sdk`
- **Account Abstraction**: ZeroDev SDK (Kernel v3.3)
- **Blockchain**: viem for wallet client, ethers v5 for utilities

### Provider Hierarchy (src/app/layout.tsx)
```
PrivyWrapper (authentication + embedded wallets)
  └── WalletClientProvider (viem client + authorization tokens)
      └── App components
```

### Key Patterns

**Wallet Context**: `WalletClientProvider` extracts Privy's embedded wallet, creates a viem wallet client, and signs authorization tokens. Access via `useWalletClient()` hook.

**Keypo SDK Operations**: All cryptographic operations use `@keypo/typescript-sdk`:
- `preProcess()` - Prepare data with metadata
- `encryptForProxy()` - Encrypt secrets with proxy access
- `deleteData()` - Remove secrets
- `shareData()` - Share with other wallet addresses
- `getDataInfo()` - Retrieve metadata
- `list()` - Fetch user's stored secrets

**API Routes** (src/app/api/): Bridge frontend to Privy Auth API for user lookup/creation:
- `POST /api/preGenerate` - Create user with embedded wallet via email
- `POST /api/getEmail` - Look up wallet address by email
- `GET|POST /api/getWallets` - Resolve email from wallet address

### Directory Structure
- `src/app/` - Next.js App Router pages and API routes
- `src/app/utils/` - SDK configuration (`key-types.ts`), secret fetching (`key-utils.ts`), wallet setup (`wallet-utils.ts`)
- `src/components/` - React components organized by function
- `src/components/auth/` - Authentication providers and wallet connection
- `src/components/popups/` - Modal dialogs for user feedback
- `public/refs.json` - Configuration references (API URLs, contract addresses)

### Environment Variables
Required in `.env` or `.env.development`:
- Privy app credentials for authentication
- Base Sepolia testnet configuration
