// Define the Proposal type based on the structure from daoService.ts
export interface Proposal {
  id: number;
  proposer: string;
  target: string;
  callData: string;
  value: number;
  startTime: number;
  endTime: number;
  forVotes: number;
  againstVotes: number;
  executed: boolean;
  queueTimestamp: number;
  status: 'Active' | 'Succeeded' | 'Defeated' | 'Queued' | 'Expired' | 'Executed' | 'Failed';
  description: string;
}

// Define event types
export interface BlockchainEvent {
  type: string;
  data: any;
  timestamp: number;
}

// Define notification types
export interface Notification {
  id: string;
  message: string;
  type: 'info' | 'success' | 'warning' | 'error';
  timestamp: number;
}

// Define connection status
export type ConnectionStatus = 'disconnected' | 'connecting' | 'connected' | 'error';