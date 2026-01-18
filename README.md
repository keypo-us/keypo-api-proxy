# Keypo API Proxy

A Next.js application for secure API key and secret management using blockchain-based encryption. Upload, manage, and share encrypted secrets through a proxy architecture.

## Features

- Secure secret storage with Lit Protocol encryption
- Share secrets with other users by email or wallet address
- Embedded wallet authentication via Privy
- Account abstraction with ZeroDev (gasless transactions)

## Tech Stack

- Next.js 15 (App Router) / React 19 / TypeScript
- Privy for authentication
- Lit Protocol for encryption
- ZeroDev SDK for account abstraction
- Base Sepolia testnet

## Getting Started

### Prerequisites

- Node.js 18+
- Privy account (privy.io)
- ZeroDev account (zerodev.app)

### Setup

1. Clone the repository
2. Install dependencies: `npm install`
3. Copy `.env.example` to `.env` and fill in credentials
4. Run development server: `npm run dev`

## Environment Variables

See `.env.example` for required configuration.

## License

MIT
