# OneChain GameFi Smart Contracts

This project implements the Sui Move smart contracts for a high-performance racing game on OneChain. It was developed as part of the OneHack 3.0 hackathon.

## Core Modules

### 1. Car NFT (`car.move`)
Defines the `Car` object as a unique on-chain asset.
- **Attributes**: `speed`, `acceleration`, `handling`, `rarity`, `level`.
- **Admin Control**: uses `AdminCap` to restrict minting to authorized game managers.
- **Upgrades**: Players can improve their car stats through the `upgrade_car` function.

### 2. RXT Token (`rxt.move`)
Implements the game's native currency using the Sui `Coin` standard.
- **Token Details**: `RXT` (Race Token) with 9 decimals.
- **Treasury**: Uses a shared `TreasuryCap` to allow the racing module to mint rewards.

### 3. Racing Mechanics (`race.move`)
Manages the game loop and rewards distribution.
- **RaceRegistry**: A shared object tracking total races conducted.
- **Reward System**: Automatically mints and transfers RXT tokens to the race winner using the `TreasuryCap`.
- **Events**: Emits `RaceResult` for frontend indexing and leaderboards.

---

## Project Structure

- `Move.toml`: Package configuration with OneChain dependencies.
- `sources/car.move`: Car NFT module.
- `sources/rxt.move`: Race Token (RXT) currency module.
- `sources/race.move`: Racing logic and reward module.

---

## Getting Started

### Prerequisites
- OneChain / Sui CLI installed.
- OneWallet or valid OneChain account.

### Build and Deploy
1. **Build the package**:
   ```bash
   sui move build
   ```
2. **Publish to OneChain**:
   ```bash
   sui client publish --gas-budget 100000000
   ```

## Integration
Update your React frontend to interact with these contracts using the OneChain SDK. Fetch `Car` objects for the garage and call `complete_race` to record results and issue rewards.

---
*Developed for OneHack 3.0*
