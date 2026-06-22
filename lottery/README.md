# Lottery — Payable Contract and Access Control

`lottery/` builds on the Inbox example by adding ETH transfers, payable functions, manager-only actions, and a fuller Mocha test suite.

## Learning goals

- Practice `payable` functions and contract balances.
- Use `require(...)` to enforce entry fees and permissions.
- Model a dynamic list of participant addresses.
- Restrict sensitive contract functions with a modifier.
- Test both success paths and expected reverts.

## Contract model

File: `contracts/Lottery.sol`

- `manager`: deployer account that can pick a winner.
- `players`: entrants who sent enough ETH through `enter()`.
- `enter() payable`: requires more than `0.01 ether`.
- `pickWinner()`: manager-only, chooses a winner, transfers balance, resets players.
- `getPlayers()`: returns current entrants.

## File map

- `contracts/Lottery.sol`: Solidity lottery implementation.
- `compile.js`: compiles the contract and exports ABI + bytecode.
- `deploy.js`: deploys to Sepolia using environment variables.
- `test/Lottery.test.js`: Ganache-backed contract tests.
- `.env.example`: safe template for local deployment config.

## Important learning note: randomness

The contract uses block data and player data to produce pseudo-randomness. This is fine for course practice, but not secure for production. Real value-bearing contracts should use a verifiable randomness source such as Chainlink VRF or another audited pattern.

## Run locally

```bash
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

- Add events for entries and winner selection.
- Replace pseudo-randomness with a secure randomness design.
- Add frontend state refresh after transactions in `lottery-react/`.
- Explore how access-control mistakes can lock funds or allow unauthorized payouts.

## Status

Learning project only. Do not deploy with meaningful funds.
