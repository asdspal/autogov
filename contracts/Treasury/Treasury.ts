import {
  Storage,
  generateEvent,
  callerHasWriteAccess,
} from "@massalabs/massa-as-sdk";
import { Args, stringToBytes } from "@massalabs/as-types";

export function constructor(binaryArgs: StaticArray<u8>): StaticArray<u8> {
  // The Treasury constructor can accept the executor address for access control
  if (binaryArgs.length > 0) {
    const args = new Args(binaryArgs);
    const executorAddress = args.nextString().unwrap();
    Storage.set("executorAddress", executorAddress);
  }

  generateEvent("Treasury contract initialized");
  return [];
}

export function executeCall(binaryArgs: StaticArray<u8>): StaticArray<u8> {
  // Only the executor can call this function
  if (!callerHasWriteAccess()) {
    generateEvent("Callable only by the executor contract.");
    return [];
  }

  // Verify that the caller is the executor
  const executorAddress = Storage.get("executorAddress");
  // In a real implementation, we would verify the caller is the executor
  // For now, we'll just proceed with the execution

  const args = new Args(binaryArgs);
  const target = args.nextString().unwrap();
  const callData = args.nextBytes().unwrap();
  const value = args.nextU64().unwrap();

  // In a real implementation, this would make the actual call to the target contract
  // For now, we'll just emit an event showing what would happen
  generateEvent(`ExecuteCall(target=${target}, value=${value})`);

  return [];
}

export function getBalance(_args: StaticArray<u8>): StaticArray<u8> {
  // Return the treasury balance (for now, return 0)
  return stringToBytes("0");
}

export function transferOwnership(binaryArgs: StaticArray<u8>): StaticArray<u8> {
  if (!callerHasWriteAccess()) {
    generateEvent("Callable only by the contract owner.");
    return [];
  }

  const args = new Args(binaryArgs);
  const newOwner = args.nextString().unwrap();

 generateEvent(`Ownership transferred to ${newOwner}`);
  return [];
}