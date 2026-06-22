# Ethereum and Solidity Complete Guide — Learning Workspace

This repository is a hands-on Ethereum/Solidity learning workspace built while following a Solidity course.
It combines several formerly separate lesson projects into one publishable repository, moving from basic contract concepts to browser-connected and full-stack dApps.

## Status

Personal learning code, not production software. Some examples intentionally keep older Solidity/Web3/Next.js patterns for course compatibility.

## What is in this repository

- `inbox/`: first smart contract project (store/update a message)
- `lottery/`: Solidity lottery contract + tests + deployment script
- `lottery-react/`: React UI that talks to the deployed lottery contract through MetaMask
- `kickstart-full/`: full crowdfunding dApp (Solidity + Next.js + Web3)
- `solidity_example/`: simple Solidity syntax/practice contracts
- `kickstarter-remix/`: Remix-oriented contract experimentation

## Learning progression

1. Write simple stateful contracts (`Inbox`)
2. Compile/deploy/test contracts with Node.js scripts and Ganache
3. Build payable contracts and access control (`Lottery`)
4. Connect contracts to a browser UI with Web3 + MetaMask
5. Build a multi-contract architecture with a richer UI (`CampaignFactory` + `Campaign`)

## Solidity basics used in this project

### 1) Contract state and storage

State variables (for example `message`, `manager`, `players`) are stored on-chain.

- `public` state variables automatically generate getter functions
- Data in contract storage is persistent across transactions

### 2) Functions and visibility

You use several function types:

- `public`: callable externally and internally
- `view`: read-only function (no state changes)
- `payable`: function can receive ETH (`msg.value`)
- `private`: internal helper methods (for example lottery pseudo-random helper)

### 3) Global transaction context

Common built-ins used throughout:

- `msg.sender`: account calling the function
- `msg.value`: ETH sent with transaction
- `address(this).balance`: ETH held by the contract

### 4) Access control with modifiers

Projects use the `restricted` modifier pattern:

- manager is set at deployment time (`manager = msg.sender`)
- sensitive functions (for example `pickWinner`, `createRequest`, `finalizeRequest`) require manager permissions

### 5) `require(...)` checks

You validate invariants and permissions with `require`:

- minimum contribution checks
- only-manager checks
- duplicate approval prevention

If a `require` fails, the transaction reverts.

### 6) Transfers and payable addresses

For ETH movement, contracts use payable addresses and `transfer(...)`.

- Lottery pays the winner
- Campaign finalizes payment requests to recipients

## Tooling and stack

Across folders, these tools are used:

- Solidity compiler: `solc` (`0.8.x` in Inbox/Lottery, `0.4.17` in Kickstart)
- Local blockchain: `ganache` / `ganache-cli`
- Ethereum JS client: `web3`
- Test runner: `mocha` + `assert`
- Deployment: `@truffle/hdwallet-provider` + Infura (Sepolia)
- Frontend: React (CRA) and Next.js

## Prerequisites

- Node.js 20 (`.nvmrc` is included). These course-era dependencies were validated with Node 20; Node 26 currently breaks legacy Mocha/Yargs module loading.
- npm
- MetaMask for browser dApp examples
- Optional: Sepolia test ETH and a restricted Infura project for deployment practice

## Project structure

```text
.
├── inbox/              # first contract, compile/deploy/test flow
├── lottery/            # payable lottery contract and tests
├── lottery-react/      # CRA frontend for a deployed Lottery contract
├── kickstart-full/     # Next.js crowdfunding dApp + Solidity contracts
├── kickstarter-remix/  # Remix-oriented crowdfunding contract experiments
└── solidity_example/   # standalone Solidity syntax practice
```

## How the projects work (high-level flow)

1. Compile `.sol` source into ABI + bytecode
2. Deploy bytecode to local chain or Sepolia
3. Use ABI + deployed address to create a JS contract instance
4. Send transactions (`.send`) for writes, and calls (`.call`) for reads
5. In browser apps, MetaMask signs transactions from the connected account

## Configuration and secrets

No wallet mnemonic, private key, or Infura project value is committed.

Use each folder's `.env.example` as a template for local values:

- `MNEMONIC`: local test-wallet mnemonic for deployment scripts
- `INFURA_PROJECT_ID` or `INFURA_URL`: Sepolia provider for deployment scripts
- `REACT_APP_LOTTERY_ADDRESS`: deployed Lottery address for the CRA app
- `NEXT_PUBLIC_FACTORY_ADDRESS`: deployed CampaignFactory address for the Next.js app
- `NEXT_PUBLIC_INFURA_PROJECT_ID` or `NEXT_PUBLIC_INFURA_URL`: public/restricted provider fallback for the Next.js app

Treat browser-prefixed variables (`REACT_APP_*`, `NEXT_PUBLIC_*`) as public. Restrict provider keys by app/domain/network where possible.

Frontend tools load `.env.local` automatically, but the plain Node deployment scripts do not load dotenv. For `inbox/`, `lottery/`, and `kickstart-full/ethereum/deploy.js`, export variables in the shell before running `npm run deploy`.

The mnemonic that previously existed in local course files should be considered compromised and should not be reused.

## Generated files

Generated outputs are ignored and should be recreated locally:

- `kickstart-full/ethereum/build/*.json`: run `npm run compile` inside `kickstart-full/`
- `.next/`, `build/`, `coverage/`, logs, local deployed-address notes, and OS/editor files

Kickstart imports generated contract JSON artifacts, so run `npm run compile` before `npm test` or `npm run dev` in that folder.

## Important notes

- Kickstart uses old Solidity/Web3 syntax intentionally for course compatibility.
- Multiple subfolders are independent Node.js projects. Install dependencies and run commands per folder.

## Quick start

Run commands inside each project folder.

Example:

```bash
nvm use
cd inbox
npm install
npm test

# For deployment scripts, export env vars in the shell first.
export MNEMONIC="replace with a local test-wallet mnemonic"
export INFURA_PROJECT_ID="replace with an Infura project id"
npm run deploy
```

See each folder's `README.md` for exact details.

## Suggested GitHub topics

`ethereum`, `solidity`, `web3`, `smart-contracts`, `dapp`, `react`, `nextjs`, `ganache`, `blockchain-learning`, `learning-project`
