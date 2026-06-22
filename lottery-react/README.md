# Lottery React UI — Browser dApp Client

`lottery-react/` is a Create React App frontend for the `lottery/` smart contract. It demonstrates how a browser app connects to MetaMask, reads contract state, and sends user-signed transactions.

## Learning goals

- Connect a React UI to an Ethereum provider injected by MetaMask.
- Build a Web3 contract instance from an ABI and deployed address.
- Distinguish `.call()` reads from `.send()` transactions.
- Capture form input and send payable transactions from the browser.
- Understand why deployed contract addresses are configuration, not source code.

## App behavior

The UI can:

- Show the lottery manager address.
- Show current players and contract balance.
- Enter the lottery with a user-provided ETH amount.
- Trigger `pickWinner()` from the connected manager wallet.

## File map

- `src/App.js`: main UI state, forms, reads, and transactions.
- `src/web3.js`: creates a Web3 instance from `window.ethereum`.
- `src/lottery.js`: contract ABI and configured deployed address.
- `.env.example`: safe template for the required contract address.

## Required setup

- MetaMask installed and unlocked.
- Wallet connected to the same network as the deployed Lottery contract.
- Test ETH for transactions.
- `REACT_APP_LOTTERY_ADDRESS` set to a deployed Lottery address.
- Optional `REACT_APP_PROVIDER_URL` fallback when MetaMask is not available.

## Run locally

```bash
nvm use
npm install
cp .env.example .env.local
# edit .env.local and set REACT_APP_LOTTERY_ADDRESS
npm start
```

Then open `http://localhost:3000`.

## How the browser flow works

1. MetaMask injects `window.ethereum`.
2. The app requests account access.
3. Web3 wraps the provider.
4. `src/lottery.js` combines ABI + address into a contract instance.
5. Reads update UI state; writes ask MetaMask for a signature.

## What to study next

- Add network mismatch detection.
- Add loading, error, and transaction confirmation states.
- Refresh UI data automatically after `enter()` and `pickWinner()`.
- Replace raw ABI in source with generated artifacts or a shared package.

## Status

Learning project only. It assumes a course-era deployment flow and minimal UI safeguards.
