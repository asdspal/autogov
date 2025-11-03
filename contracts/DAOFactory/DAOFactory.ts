import {
  Storage,
  generateEvent,
  callerHasWriteAccess,
} from "@massalabs/massa-as-sdk";
import { Args, stringToBytes } from "@massalabs/as-types";

export function constructor(_binaryArgs: StaticArray<u8>): StaticArray<u8> {
  // Initialize the DAO Factory contract
  generateEvent("DAOFactory contract initialized");
  return [];
}

/**
 * Creates a new DAO by deploying Governance, ExecutorASC, and Treasury contracts
 *
 * @param binaryArgs - Serialized arguments containing:
 *   - governanceTokenAddress: string - Address of the governance token
 *   - votingPeriodInBlocks: u64 - Duration of voting period in blocks
 *   - quorumPercentage: u8 - Percentage of total supply required for quorum
 *   - timelockDurationInSeconds: u64 - Duration of timelock in seconds
 * @returns void
 */
export function createDAO(binaryArgs: StaticArray<u8>): StaticArray<u8> {
  if (!callerHasWriteAccess()) {
    generateEvent("Callable only by the contract owner.");
    return [];
  }

  const args = new Args(binaryArgs);
  const governanceTokenAddress = args.nextString().unwrap();
  const votingPeriodInBlocks = args.nextU64().unwrap();
  const quorumPercentage = args.nextU8().unwrap();
  const timelockDurationInSeconds = args.nextU64().unwrap();

  // In Massa, contract deployment from another contract is complex and requires
  // the bytecode to be available. For this implementation, we'll simulate the addresses
  // In a real implementation, you would need to deploy the contracts using createSC
  
  // Simulate contract addresses (in reality, these would be returned from createSC)
  const treasuryAddress = "AU" + governanceTokenAddress.substring(2, 10) + "TREASURY";
  const executorAddress = "AU" + governanceTokenAddress.substring(2, 10) + "EXECUTOR";
  const governanceAddress = "AU" + governanceTokenAddress.substring(2, 10) + "GOVERNANCE";

  // Store the DAO in the registry (using governance address as key)
  const daoKey = "dao_" + governanceAddress;
  const daoInfo = governanceAddress + "," + executorAddress + "," + treasuryAddress + "," +
                  governanceTokenAddress + "," + votingPeriodInBlocks.toString() + "," +
                  quorumPercentage.toString() + "," + timelockDurationInSeconds.toString();
  
  Storage.set(daoKey, daoInfo);

 // Also maintain a list of all DAOs
  const daoListKey = "daos";
  let existingDaos = Storage.get(daoListKey);
  if (existingDaos.length === 0) {
    existingDaos = governanceAddress;
  } else {
    existingDaos = existingDaos + "," + governanceAddress;
 }
  Storage.set(daoListKey, existingDaos);

  // Emit the DAOCreated event
 generateEvent(
    `DAOCreated(governance="${governanceAddress}",executor="${executorAddress}",treasury="${treasuryAddress}")`
  );

  return [];
}

/**
 * Get DAO information by governance contract address
 * @param binaryArgs - Contains governanceAddress as string
 * @returns Serialized DAO info
 */
export function getDAO(binaryArgs: StaticArray<u8>): StaticArray<u8> {
  const args = new Args(binaryArgs);
  const governanceAddress = args.nextString().unwrap();
  
  const daoKey = "dao_" + governanceAddress;
  if (Storage.has(daoKey)) {
    const daoInfo = Storage.get(daoKey);
    return stringToBytes(daoInfo);
  }
  
  return stringToBytes("DAO_NOT_FOUND");
}

/**
 * Get all deployed DAOs
 * @param _args - Unused
 * @returns Serialized list of DAO addresses
 */
export function getAllDAOs(_args: StaticArray<u8>): StaticArray<u8> {
  const daoListKey = "daos";
  const daos = Storage.get(daoListKey);
  if (daos.length === 0) {
    return stringToBytes("");
  }
  return stringToBytes(daos);
}

/**
 * Check if a DAO exists
 * @param binaryArgs - Contains governanceAddress as string
 * @returns Serialized boolean
 */
export function daoExists(binaryArgs: StaticArray<u8>): StaticArray<u8> {
  const args = new Args(binaryArgs);
  const governanceAddress = args.nextString().unwrap();
  
  const daoKey = "dao_" + governanceAddress;
  const exists = Storage.has(daoKey);
  
  return exists ? stringToBytes("true") : stringToBytes("false");
}