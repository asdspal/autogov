# DAO Factory Contract

## Overview
The DAO Factory contract is responsible for deploying new DAOs by creating three core contracts:
- Governance Contract: Manages proposals and voting
- ExecutorASC: Autonomous contract that executes queued proposals
- Treasury Contract: Holds DAO assets and executes transactions

## Contract Functions

### `createDAO(governanceTokenAddress: string, votingPeriodInBlocks: u64, quorumPercentage: u8, timelockDurationInSeconds: u64)`
Creates a new DAO with the specified parameters and deploys all three core contracts.

### `getDAO(governanceAddress: string)`
Retrieves information about a specific DAO.

### `getAllDAOs()`
Returns a list of all deployed DAOs.

### `daoExists(governanceAddress: string)`
Checks if a DAO exists.

## Deployment Commands

### Compile the contracts:
```bash
cd autogov
npm run build
```

### Deploy the DAO Factory:
```bash
# Deploy the factory contract first
massa-client -d deploy_standalone autogov/build/DAOFactory.wasm
```

### Create a new DAO:
```bash
# Call createDAO with parameters
massa-client -d call_function "DAO_FACTORY_ADDRESS" "createDAO" "governance_token_address,u64:voting_period_blocks,u8:quorum_percentage,u64:timelock_seconds"
```

Example:
```bash
massa-client -d call_function "AU1234567890123456789012345678901234567890" "createDAO" "AU9876543210987654321098765432109876543210,u64:1000,u8:10,u64:86400"
```

## Expected Output

When creating a DAO, you should see:
- An event: `DAOCreated(governance="GOV_ADDR",executor="EXEC_ADDR",treasury="TREAS_ADDR")`
- Three new contracts deployed on the Massa network
- The DAO registered in the factory's registry

## Testing

Run the tests:
```bash
npm test
```

The tests verify:
- DAO creation functionality
- DAO registry operations
- Contract linking mechanism
- Multiple DAO deployment support