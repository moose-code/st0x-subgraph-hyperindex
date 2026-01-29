# ST0X HyperIndex Indexer

Envio HyperIndex indexer for the ST0X protocol on Base - tracking LP token attribution across V2 and V3 pools.

## Overview

This indexer tracks liquidity events from:

- **V3PositionManager**: NFT position manager for concentrated liquidity (V3) pools
  - `IncreaseLiquidity`, `DecreaseLiquidity`, `Transfer` events
- **CLPool**: Concentrated liquidity pools (Velodrome/Aerodrome style)
  - `Mint`, `Burn` events
- **V2Pool**: AMM pools (Uniswap V2 style)
  - `Transfer`, `Mint`, `Burn` events

## Boilerplate Status

This is a **boilerplate indexer** that captures all raw event data. Handlers save event parameters directly to entities without complex business logic. You can extend the handlers to:

- Track LP token attribution per user
- Calculate deposited balances
- Implement proportional withdrawal logic

## Quick Start

1. Get a HyperSync API key from https://envio.dev/app/api-tokens

2. Install dependencies and run:

```bash
pnpm i
pnpm codegen
pnpm dev
```

## Documentation

- [Envio HyperIndex Docs](https://docs.envio.dev)
- [Original Subgraph](https://github.com/Siddharth2207/st0x-subgraph)
