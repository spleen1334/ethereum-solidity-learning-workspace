# Inbox — First Solidity Contract

`inbox/` is the first end-to-end smart contract project in this workspace. It teaches the smallest useful Ethereum development loop: write a contract, compile it, deploy it, and test reads/writes against a local chain.

## Learning goals

- Understand how a Solidity contract stores state on-chain.
- See the difference between read-only calls and state-changing transactions.
- Practice compiling Solidity from a Node.js script.
- Deploy bytecode with Web3 and `@truffle/hdwallet-provider`.
- Test contract behavior with Mocha and Ganache.

## Contract model

File: `contracts/Inbox.sol`

- `message`: public string stored in contract storage.
- Constructor: sets the initial message during deployment.
- `setMessage(string)`: updates the stored message through a transaction.

Because `message` is `public`, Solidity generates a `message()` getter automatically.

## File map

- `contracts/Inbox.sol`: Solidity source.
- `compile.js`: compiles the contract and exports ABI + bytecode.
- `deploy.js`: deploys to Sepolia using environment variables.
- `test/Inbox.test.js`: deploys to Ganache and verifies behavior.
- `.env.example`: safe template for local deployment config.

## How the pieces connect

1. `compile.js` reads Solidity source and passes it to `solc`.
2. The test/deploy scripts create `new web3.eth.Contract(abi)`.
3. Deployment sends bytecode with `.deploy(...).send(...)`.
4. Reads use `.call()` and do not cost gas on a local query.
5. Writes use `.send()` and create transactions.

## Run locally

```bash
nvm use
npm install
npm test
```

For Sepolia deployment, use `.env.example` as a reference and export variables in your shell first. This script reads `process.env` directly and does not load dotenv files automatically:

```bash
export MNEMONIC="replace with a local test-wallet mnemonic"
export INFURA_PROJECT_ID="replace with an Infura project id"
npm run deploy
```

You can also set `INFURA_URL` directly instead of `INFURA_PROJECT_ID`.

## What to study next

- Add events when `message` changes.
- Compare Solidity `0.8.x` syntax here with the older `0.4.x` examples elsewhere in the workspace.
- Build a tiny frontend that reads `message()` and calls `setMessage(...)`.

## Status

Learning project only. Do not use real wallets or production secrets with these scripts.
