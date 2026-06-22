# Solidity Examples — Syntax Practice

`solidity_example/` contains small standalone Solidity files used to compare syntax styles and build intuition before reading the larger projects.

## Learning goals

- Compare older and newer Solidity constructor syntax.
- Practice basic state variables and setters.
- Understand how course-era Solidity differs from modern Solidity.
- Keep tiny examples available as a reference while reading larger contracts.

## File map

- `ballot.sol`: modernized simple `Inbox`-style contract using `pragma ^0.8.19`.
- `ballot-org.sol`: older Solidity syntax version using `pragma ^0.4.17`.

## What this folder demonstrates

- Contract-level state storage.
- Public state variable getters.
- Constructor initialization.
- Basic setter functions.
- Solidity version migration concerns.

## Why this matters

The workspace mixes modern examples (`inbox/`, `lottery/`) with legacy course-compatible code (`kickstart-full/`, `kickstarter-remix/`). These small examples make it easier to recognize which syntax belongs to which Solidity era.

## Suggested learning exercise

1. Open both files side by side.
2. Identify constructor differences.
3. Identify pragma differences.
4. Compile each with an appropriate compiler version.
5. Rewrite the older version using modern Solidity syntax.

This folder does not require Node.js unless you choose to compile the examples locally.

## What to study next

- Add events to the example contract.
- Add validation with `require(...)`.
- Add a small test harness like the one in `inbox/`.
- Convert the example into a minimal Hardhat or Foundry project.

## Status

Learning reference only. These files are intentionally small and isolated.
