# Kickstart Full — Crowdfunding dApp

`kickstart-full/` is the largest project in the workspace: a full-stack Ethereum crowdfunding app with Solidity contracts, contract tests, a deployment script, and a Next.js frontend.

## Learning goals

- Model a multi-contract dApp with a factory contract.
- Represent campaign contributions, approvers, spending requests, and finalization rules.
- Compile older Solidity `0.4.x` contracts and use generated ABI artifacts.
- Use Web3 from both server-side and browser-side JavaScript.
- Build route-driven dApp pages in Next.js.

## Smart contract model

File: `ethereum/contracts/Campaign.sol`

### `CampaignFactory`

- Deploys new `Campaign` contracts.
- Stores deployed campaign addresses.
- Exposes `getDeployedCampaigns()` for the frontend.

### `Campaign`

- `manager`: campaign creator.
- `minimumContribution`: minimum wei required to become an approver.
- `approvers`: contributors who can vote on spending requests.
- `requests`: proposed payments with descriptions, values, recipients, and approval counts.

Request lifecycle:

1. Manager creates a spending request.
2. Contributors approve the request.
3. Manager finalizes once approvals exceed 50%.
4. Contract transfers ETH to the recipient.

## File map

- `ethereum/contracts/Campaign.sol`: Solidity factory and campaign contracts.
- `ethereum/compile.js`: compiles Solidity and writes `ethereum/build/*.json`.
- `ethereum/deploy.js`: deploys the factory contract with env-based config.
- `ethereum/web3.js`: creates a browser MetaMask provider or fallback provider.
- `ethereum/factory.js`: factory contract instance using `NEXT_PUBLIC_FACTORY_ADDRESS`.
- `ethereum/campaign.js`: helper for a campaign instance at a given address.
- `pages/`: Next.js routes for campaign list/detail/request flows.
- `components/`: reusable UI pieces.
- `routes.js`: custom route definitions.
- `test/Campaign.test.js`: Ganache-backed contract tests.
- `.env.example`: safe template for local deployment/frontend config.

## Run locally

```bash
nvm use
npm install
npm run compile
npm test
```

For the web app:

```bash
cp .env.example .env.local
# edit .env.local and set NEXT_PUBLIC_FACTORY_ADDRESS
npm run dev
```

Open `http://localhost:3000`.

For deployment, use `.env.example` as a reference and export variables in your shell first. `ethereum/deploy.js` reads `process.env` directly and does not load dotenv files automatically. Set `MNEMONIC` and either `INFURA_URL` or `INFURA_PROJECT_ID` before running:

```bash
npm run deploy
```

## Generated artifacts

`ethereum/build/*.json` is generated and ignored. Run `npm run compile` before tests or local app startup when the build folder is missing.

## Compatibility notes

- This folder intentionally uses older stack versions (`solc@0.4.17`, `web3@1.x`, `next@12`) for course compatibility.
- Use Node.js 20. Newer Node versions may break legacy dependencies.
- Browser-exposed variables such as `NEXT_PUBLIC_FACTORY_ADDRESS` and `NEXT_PUBLIC_INFURA_PROJECT_ID` are public.
- Do not commit real wallet mnemonics, private keys, or unrestricted provider keys.

## What to study next

- Compare the factory pattern here with modern Solidity and Hardhat tooling.
- Add event indexing for campaign creation and request finalization.
- Improve frontend transaction/loading/error states.
- Add stronger tests for duplicate approvals and finalization edge cases.
- Consider a modernized version using ethers.js, wagmi, or viem.

## Status

Learning project only. Not audited and not production-ready.
