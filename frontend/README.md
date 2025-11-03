# Autogov Frontend

The frontend for the Autogov DAO framework built on the Massa blockchain.

## Overview

This React-based frontend provides a user interface for interacting with the Autogov DAO framework. It allows users to create proposals, vote on proposals, view treasury information, and interact with the governance system.

## Features

- Dashboard view with DAO statistics
- Proposal listing and creation
- Treasury information
- Wallet connection via Massa Station
- Massa Web3 SDK integration

## Tech Stack

- React 18
- TypeScript
- Tailwind CSS
- React Router DOM
- Vite
- Massa Web3 SDK

## Setup

1. Install dependencies:
```bash
npm install
```

2. Start the development server:
```bash
npm run dev
```

3. Open your browser to http://localhost:3000

## Scripts

- `npm run dev` - Start the development server
- `npm run build` - Build the project for production
- `npm run preview` - Preview the production build

## Configuration

The application uses the Massa Web3 SDK to interact with the Massa blockchain. The configuration is handled in the `MassaWeb3Context` component.

## Components

- `App.tsx` - Main application component with routing
- `Header.tsx` - Navigation header with wallet connection
- `Dashboard.tsx` - Main dashboard view
- `Proposals.tsx` - List of all proposals
- `CreateProposal.tsx` - Form to create new proposals
- `Treasury.tsx` - Treasury information view
- `WalletContext.tsx` - Wallet connection management
- `MassaWeb3Context.tsx` - Massa Web3 SDK integration

## Environment

This frontend is designed to work with the Massa blockchain and is intended to be deployed as a DeWeb site on the Massa network.