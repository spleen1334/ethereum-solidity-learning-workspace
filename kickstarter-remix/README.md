# Kickstarter Remix — Contract Playground

`kickstarter-remix/` contains a Remix-oriented crowdfunding contract experiment. It is useful for manually compiling, deploying, and calling contract functions in the Remix IDE without the full local Node.js/Next.js setup from `kickstart-full/`.

## Learning goals

- Practice reading and editing Solidity directly in Remix.
- Understand the same crowdfunding domain without frontend or test harness noise.
- Compare quick manual experimentation with scripted local testing.
- Study legacy Solidity `^0.4.17` syntax used in the course.

## File map

- `ballot.sol`: `CampaignFactory` and `Campaign` contracts for Remix experiments.

## What this folder demonstrates

- Factory pattern: one contract deploys many campaign contracts.
- Minimum contributions and approver tracking.
- Spending requests that need contributor approval.
- Manager-restricted actions.
- Majority-based request finalization.

## How to use in Remix

1. Open <https://remix.ethereum.org/>.
2. Create a file and paste `ballot.sol`.
3. Select a compatible Solidity compiler version for the pragma.
4. Deploy `CampaignFactory`.
5. Call `createCampaign(...)`, then inspect deployed campaign addresses.
6. Interact with `Campaign` instances manually from the Remix UI.

This folder does not require Node.js unless you choose to build separate local tooling around it.

## Relationship to `kickstart-full/`

Use `kickstart-full/ethereum/contracts/Campaign.sol` as the canonical tested implementation. This folder is a scratchpad for learning and manual experiments, so inconsistencies here are useful prompts for comparison rather than production guidance.

## What to study next

- Diff this contract against `kickstart-full/ethereum/contracts/Campaign.sol`.
- Fix any typos/inconsistencies and observe compiler diagnostics.
- Manually simulate contribution/request/finalization flows in Remix.
- Port the pattern to a modern Solidity compiler.

## Status

Learning playground only. Not tested by the workspace's automated test suite.
