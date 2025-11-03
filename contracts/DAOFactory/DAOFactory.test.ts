import {
  Storage,
  generateEvent,
  resetStorage
} from "@massalabs/massa-as-sdk";
import { bytesToString } from "@massalabs/as-types/assembly/serialization/strings";
import { Args } from "@massalabs/as-types";

// Import the contract functions
import {
  constructor,
  createDAO,
  getDAO,
  getAllDAOs,
  daoExists,
} from "./DAOFactory";

// Define assert function for AssemblyScript tests
export function assert(condition: bool, message: string = "Assertion failed"): void {
  if (!condition) {
    throw new Error(message);
  }
}

export function testDAOFactory(): void {
  // Reset storage for clean test
 resetStorage();
  
  // Initialize the contract
  const initArgs = new Args().serialize();
  constructor(initArgs);

  // Test 1: Create a DAO
 console.log("Testing DAO creation...");
  
  const governanceTokenAddress = "AU1234567890123456789012345678901234567890";
  const votingPeriodInBlocks = 1000;
 const quorumPercentage = 10; // 10%
  const timelockDurationInSeconds = 86400; // 24 hours

  const createArgs = new Args()
    .add(governanceTokenAddress)
    .add(votingPeriodInBlocks)
    .add(quorumPercentage)
    .add(timelockDurationInSeconds)
    .serialize();

  createDAO(createArgs);

  console.log("DAO created successfully");

  // Test 2: Check if DAO exists
 console.log("Testing daoExists...");
  
  const expectedGovernanceAddress = "AU" + governanceTokenAddress.substring(2, 10) + "GOVERNANCE";
  const existsArgs = new Args()
    .add(expectedGovernanceAddress)
    .serialize();

  const existsResult = daoExists(existsArgs);
  const exists = bytesToString(existsResult);
  
  console.log("DAO exists result: " + exists);
  
  assert(exists === "true", "DAO should exist after creation");
  console.log("✓ daoExists test passed");

  // Test 3: Get the created DAO
  console.log("Testing getDAO...");
  
  const getArgs = new Args()
    .add(expectedGovernanceAddress)
    .serialize();

  const daoInfoResult = getDAO(getArgs);
  const daoInfo = bytesToString(daoInfoResult);
  
  console.log("DAO info retrieved: " + daoInfo);
  
  assert(daoInfo !== "DAO_NOT_FOUND", "DAO should be found");
  console.log("✓ getDAO test passed");

  // Test 4: Get all DAOs
  console.log("Testing getAllDAOs...");
  
  const allDaosResult = getAllDAOs(new Array<u8>(0));
  const allDaos = bytesToString(allDaosResult);
  
  console.log("All DAOs: " + allDaos);
  
  assert(allDaos.length > 0, "Should have at least one DAO");
  console.log("✓ getAllDAOs test passed");

  // Test 5: Create another DAO to test multiple DAOs
 console.log("Testing multiple DAO creation...");
  
  const governanceTokenAddress2 = "AU9876543210987654321098765432109876543210";
  const votingPeriodInBlocks2 = 2000;
  const quorumPercentage2 = 20; // 20%
  const timelockDurationInSeconds2 = 172800; // 48 hours

  const createArgs2 = new Args()
    .add(governanceTokenAddress2)
    .add(votingPeriodInBlocks2)
    .add(quorumPercentage2)
    .add(timelockDurationInSeconds2)
    .serialize();

  createDAO(createArgs2);

  console.log("Second DAO created successfully");

  // Test 6: Get all DAOs again to see both DAOs
  console.log("Testing getAllDAOs with multiple DAOs...");
  
  const allDaosResult2 = getAllDAOs(new Array<u8>(0));
  const allDaos2 = bytesToString(allDaosResult2);
  
  console.log("All DAOs after second creation: " + allDaos2);
  
  assert(allDaos2.length > allDaos.length, "Should have more DAOs after second creation");
  console.log("✓ Multiple DAOs test passed");

  // Test 7: Test non-existent DAO
 console.log("Testing non-existent DAO...");
  
  const nonExistentArgs = new Args()
    .add("AUNONEXISTENTADDRESS123456789012345678901234567890")
    .serialize();

  const notFoundResult = getDAO(nonExistentArgs);
  const notFound = bytesToString(notFoundResult);
  
  assert(notFound === "DAO_NOT_FOUND", "Should return DAO_NOT_FOUND for non-existent DAO");
  console.log("✓ Non-existent DAO test passed");

  console.log("All tests completed successfully!");
}

// Run the tests
testDAOFactory();