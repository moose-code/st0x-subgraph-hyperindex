import {
  V3PositionManager,
  CLPool,
  V2Pool,
  type V3PositionManagerIncreaseLiquidity,
  type V3PositionManagerDecreaseLiquidity,
  type V3PositionManagerTransfer,
  type CLPoolMint,
  type CLPoolBurn,
  type V2PoolTransfer,
  type V2PoolMint,
  type V2PoolBurn,
} from "generated";

// V3PositionManager handlers

V3PositionManager.IncreaseLiquidity.handler(async ({ event, context }) => {
  const entity: V3PositionManagerIncreaseLiquidity = {
    id: `${event.chainId}-${event.block.number}-${event.logIndex}`,
    block_number: BigInt(event.block.number),
    timestamp: BigInt(event.block.timestamp),
    contract_address: event.srcAddress,
    tokenId: event.params.tokenId,
    liquidity: event.params.liquidity,
    amount0: event.params.amount0,
    amount1: event.params.amount1,
  };
  context.V3PositionManagerIncreaseLiquidity.set(entity);
});

V3PositionManager.DecreaseLiquidity.handler(async ({ event, context }) => {
  const entity: V3PositionManagerDecreaseLiquidity = {
    id: `${event.chainId}-${event.block.number}-${event.logIndex}`,
    block_number: BigInt(event.block.number),
    timestamp: BigInt(event.block.timestamp),
    contract_address: event.srcAddress,
    tokenId: event.params.tokenId,
    liquidity: event.params.liquidity,
    amount0: event.params.amount0,
    amount1: event.params.amount1,
  };
  context.V3PositionManagerDecreaseLiquidity.set(entity);
});

V3PositionManager.Transfer.handler(async ({ event, context }) => {
  const entity: V3PositionManagerTransfer = {
    id: `${event.chainId}-${event.block.number}-${event.logIndex}`,
    block_number: BigInt(event.block.number),
    timestamp: BigInt(event.block.timestamp),
    contract_address: event.srcAddress,
    from: event.params.from,
    to: event.params.to,
    tokenId: event.params.tokenId,
  };
  context.V3PositionManagerTransfer.set(entity);
});

// CLPool handlers

CLPool.Mint.handler(async ({ event, context }) => {
  const entity: CLPoolMint = {
    id: `${event.chainId}-${event.block.number}-${event.logIndex}`,
    block_number: BigInt(event.block.number),
    timestamp: BigInt(event.block.timestamp),
    contract_address: event.srcAddress,
    sender: event.params.sender,
    owner: event.params.owner,
    tickLower: Number(event.params.tickLower),
    tickUpper: Number(event.params.tickUpper),
    amount: event.params.amount,
    amount0: event.params.amount0,
    amount1: event.params.amount1,
  };
  context.CLPoolMint.set(entity);
});

CLPool.Burn.handler(async ({ event, context }) => {
  const entity: CLPoolBurn = {
    id: `${event.chainId}-${event.block.number}-${event.logIndex}`,
    block_number: BigInt(event.block.number),
    timestamp: BigInt(event.block.timestamp),
    contract_address: event.srcAddress,
    owner: event.params.owner,
    tickLower: Number(event.params.tickLower),
    tickUpper: Number(event.params.tickUpper),
    amount: event.params.amount,
    amount0: event.params.amount0,
    amount1: event.params.amount1,
  };
  context.CLPoolBurn.set(entity);
});

// V2Pool handlers

V2Pool.Transfer.handler(async ({ event, context }) => {
  const entity: V2PoolTransfer = {
    id: `${event.chainId}-${event.block.number}-${event.logIndex}`,
    block_number: BigInt(event.block.number),
    timestamp: BigInt(event.block.timestamp),
    contract_address: event.srcAddress,
    from: event.params.from,
    to: event.params.to,
    value: event.params.value,
  };
  context.V2PoolTransfer.set(entity);
});

V2Pool.Mint.handler(async ({ event, context }) => {
  const entity: V2PoolMint = {
    id: `${event.chainId}-${event.block.number}-${event.logIndex}`,
    block_number: BigInt(event.block.number),
    timestamp: BigInt(event.block.timestamp),
    contract_address: event.srcAddress,
    sender: event.params.sender,
    amount0: event.params.amount0,
    amount1: event.params.amount1,
  };
  context.V2PoolMint.set(entity);
});

V2Pool.Burn.handler(async ({ event, context }) => {
  const entity: V2PoolBurn = {
    id: `${event.chainId}-${event.block.number}-${event.logIndex}`,
    block_number: BigInt(event.block.number),
    timestamp: BigInt(event.block.timestamp),
    contract_address: event.srcAddress,
    sender: event.params.sender,
    to: event.params.to,
    amount0: event.params.amount0,
    amount1: event.params.amount1,
  };
  context.V2PoolBurn.set(entity);
});
