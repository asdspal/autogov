import {
  Storage,
  setDeployContext,
 resetStorage
} from "@massalabs/massa-as-sdk";
import { Args } from "@massalabs/as-types";
import {
  constructor,
  autonomousExecute
} from "./ExecutorASC";

// Mock governance and treasury addresses for testing
const MOCK_GOVERNANCE_ADDRESS: string = "AU_GOVERNANCE_MOCK_ADDRESS";
const MOCK_TREASURY_ADDRESS: string = "AU_TREASURY_MOCK_ADDRESS";

// Define assert function for AssemblyScript tests
export function assert(condition: bool, message: string = "Assertion failed"): void {
  if (!condition) {
    throw new Error(message);
  }
}

export function testInitializeWithCorrectAddresses(): void {
  resetStorage();

  // Test constructor functionality
  const args = new Args()
    .add(MOCK_GOVERNANCE_ADDRESS)
    .add(MOCK_TREASURY_ADDRESS);
  
  const result = constructor(args.serialize());
  
  // Verify addresses are stored correctly
  const governanceAddress = Storage.get("governanceAddress");
  const treasuryAddress = Storage.get("treasuryAddress");
  
  // Use direct comparison with string values
  if (governanceAddress != MOCK_GOVERNANCE_ADDRESS) {
    throw new Error("Governance address not stored correctly");
  }
  
  if (treasuryAddress != MOCK_TREASURY_ADDRESS) {
    throw new Error("Treasury address not stored correctly");
  }
}

export function testExecuteWithoutErrorsWhenProperlyInitialized(): void {
  resetStorage();

  // Initialize with mock addresses
  Storage.set("governanceAddress", MOCK_GOVERNANCE_ADDRESS);
  Storage.set("treasuryAddress", MOCK_TREASURY_ADDRESS);
  
  // Test the autonomous execution function
  // This should run without throwing errors
  autonomousExecute();
  assert(true, "Execution should complete without errors when properly initialized");
}

export function testHandleExecutionWhenAddressesNotProperlySet(): void {
  resetStorage();

  // Test execution with empty addresses (should handle gracefully)
  Storage.set("governanceAddress", "");
  Storage.set("treasuryAddress", "");
  
  // This should handle the error gracefully
  autonomousExecute();
  assert(true, "Execution should handle missing addresses gracefully");
}