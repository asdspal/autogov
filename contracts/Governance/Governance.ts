import {
  Storage,
  generateEvent,
  callerHasWriteAccess,
} from "@massalabs/massa-as-sdk";
import { Args, stringToBytes } from "@massalabs/as-types";

// Proposal status enum
export enum ProposalStatus {
  Active,
  Succeeded,
  Defeated,
  Queued,
  Expired,
  Executed,
  Failed
}

// Proposal structure
export class Proposal {
  id: u64;
  proposer: string;
  target: string;
  callData: StaticArray<u8>;
  value: u64;
  startTime: u64;
  endTime: u64;
  forVotes: u64;
  againstVotes: u64;
  executed: bool;
  queueTimestamp: u64;
  status: ProposalStatus;

  constructor() {
    this.id = 0;
    this.proposer = "";
    this.target = "";
    this.callData = new StaticArray<u8>(0);
    this.value = 0;
    this.startTime = 0;
    this.endTime = 0;
    this.forVotes = 0;
    this.againstVotes = 0;
    this.executed = false;
    this.queueTimestamp = 0;
    this.status = ProposalStatus.Active;
  }
}

// DAO Configuration
class DAOConfig {
  governanceToken: string;
 votingPeriodInBlocks: u64;
  quorumPercentage: u8;
  timelockDurationInSeconds: u64;

  constructor(
    governanceToken: string,
    votingPeriodInBlocks: u64,
    quorumPercentage: u8,
    timelockDurationInSeconds: u64
  ) {
    this.governanceToken = governanceToken;
    this.votingPeriodInBlocks = votingPeriodInBlocks;
    this.quorumPercentage = quorumPercentage;
    this.timelockDurationInSeconds = timelockDurationInSeconds;
  }
}

export function constructor(binaryArgs: StaticArray<u8>): StaticArray<u8> {
  const args = new Args(binaryArgs);
  const executorAddress = args.nextString().unwrap();
 const treasuryAddress = args.nextString().unwrap();
  const governanceTokenAddress = args.nextString().unwrap();
  const votingPeriodInBlocks = args.nextU64().unwrap();
  const quorumPercentage = args.nextU8().unwrap();
 const timelockDurationInSeconds = args.nextU64().unwrap();

  // Store configuration
  Storage.set("executorAddress", executorAddress);
 Storage.set("treasuryAddress", treasuryAddress);
  Storage.set("governanceToken", governanceTokenAddress);
  Storage.set("votingPeriodInBlocks", votingPeriodInBlocks.toString());
  Storage.set("quorumPercentage", quorumPercentage.toString());
  Storage.set("timelockDurationInSeconds", timelockDurationInSeconds.toString());

  // Initialize proposal counter
  Storage.set("proposalCounter", "0");

  generateEvent(`Governance contract initialized with executor: ${executorAddress}, treasury: ${treasuryAddress}`);
  return [];
}

export function createProposal(binaryArgs: StaticArray<u8>): StaticArray<u8> {
  if (!callerHasWriteAccess()) {
    generateEvent("Callable only by the contract owner or token holders.");
    return [];
  }

  const args = new Args(binaryArgs);
  const target = args.nextString().unwrap();
  const callData = args.nextBytes().unwrap();
  const value = args.nextU64().unwrap();
  const description = args.nextString().unwrap();

  // Get current proposal counter
  let proposalId = 0;
  if (Storage.has("proposalCounter")) {
    const counterStr = Storage.get("proposalCounter");
    proposalId = u64(parseInt(counterStr)) + 1;
  } else {
    proposalId = 1;
  }

  // Create proposal
  const proposal = new Proposal();
  proposal.id = proposalId;
  proposal.proposer = "TODO_CALLER"; // In real implementation, get actual caller
  proposal.target = target;
  proposal.callData = callData;
  proposal.value = value;
  proposal.startTime = 0; // Would be current block in real implementation
  proposal.endTime = 0; // Would be startTime + votingPeriod
  proposal.forVotes = 0;
  proposal.againstVotes = 0;
  proposal.executed = false;
 proposal.queueTimestamp = 0;
  proposal.status = ProposalStatus.Active;

  // Store proposal - serialize the proposal data as a string
  const proposalData = proposal.target + "," + proposal.value.toString() + "," + proposal.status.toString();
  Storage.set("proposal_" + proposalId.toString(), proposalData);

  // Update proposal counter
  Storage.set("proposalCounter", proposalId.toString());

  generateEvent(`ProposalCreated(proposalId=${proposalId}, proposer=${proposal.proposer})`);
  return [];
}

export function vote(binaryArgs: StaticArray<u8>): StaticArray<u8> {
  if (!callerHasWriteAccess()) {
    generateEvent("Callable only by the contract owner or token holders.");
    return [];
  }

  const args = new Args(binaryArgs);
  const proposalId = args.nextU64().unwrap();
  const support = args.nextBool().unwrap();

  generateEvent(`Voted(proposalId=${proposalId}, voter=TODO_CALLER, support=${support})`);
  return [];
}

export function queueProposal(binaryArgs: StaticArray<u8>): StaticArray<u8> {
  if (!callerHasWriteAccess()) {
    generateEvent("Callable only by the contract owner.");
    return [];
  }

  const args = new Args(binaryArgs);
  const proposalId = args.nextU64().unwrap();

  generateEvent(`ProposalQueued(proposalId=${proposalId})`);
  return [];
}

export function markExecuted(binaryArgs: StaticArray<u8>): StaticArray<u8> {
  if (!callerHasWriteAccess()) {
    generateEvent("Callable only by the executor contract.");
    return [];
  }

  const args = new Args(binaryArgs);
  const proposalId = args.nextU64().unwrap();
  const status = args.nextU8().unwrap(); // Will be cast to ProposalStatus

  generateEvent(`ProposalExecuted(proposalId=${proposalId})`);
  return [];
}

export function getProposal(binaryArgs: StaticArray<u8>): StaticArray<u8> {
  const args = new Args(binaryArgs);
  const proposalId = args.nextU64().unwrap();

  if (Storage.has("proposal_" + proposalId.toString())) {
    const proposalData = Storage.get("proposal_" + proposalId.toString());
    return stringToBytes(proposalData);
  }
  
  return stringToBytes("");
}