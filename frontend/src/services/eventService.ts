import { Proposal } from '../types';
import { daoService } from './daoService';

type EventCallback = (data: any) => void;
type ErrorCallback = (error: string) => void;
type ConnectionCallback = (connected: boolean) => void;

class EventService {
  private isListening: boolean = false;
  private eventCallbacks: { [key: string]: EventCallback[] } = {
    'ProposalCreated': [],
    'Voted': [],
    'ProposalQueued': [],
    'ProposalExecuted': [],
    'ProposalUpdated': [], // General update for any proposal change
  };
  private errorCallbacks: ErrorCallback[] = [];
  private connectionCallbacks: ConnectionCallback[] = [];
  private connectionStatus: 'disconnected' | 'connecting' | 'connected' | 'error' = 'disconnected';
  private pollingInterval: number = 1000; // 10 seconds
  private pollingTimer: NodeJS.Timeout | null = null;
  private lastKnownProposals: Proposal[] = [];

  async connect(): Promise<void> {
    this.setConnectionStatus('connecting');
    
    try {
      // Initialize by fetching current proposals
      this.lastKnownProposals = await daoService.getRecentProposals(20);
      this.setConnectionStatus('connected');
      
      // Start polling for updates
      this.startPolling();
    } catch (error) {
      console.error('Failed to connect to event service:', error);
      this.setConnectionStatus('error');
      this.errorCallbacks.forEach(callback => callback(
        error instanceof Error ? error.message : 'Failed to connect to blockchain'
      ));
    }
  }

  disconnect(): void {
    this.isListening = false;
    if (this.pollingTimer) {
      clearInterval(this.pollingTimer);
      this.pollingTimer = null;
    }
    this.setConnectionStatus('disconnected');
  }

  subscribeToProposalEvents(callback: EventCallback): void {
    // Subscribe to all proposal-related events
    ['ProposalCreated', 'Voted', 'ProposalQueued', 'ProposalExecuted', 'ProposalUpdated'].forEach(eventType => {
      if (!this.eventCallbacks[eventType]) {
        this.eventCallbacks[eventType] = [];
      }
      this.eventCallbacks[eventType].push(callback);
    });
  }

  subscribeToErrors(callback: ErrorCallback): void {
    this.errorCallbacks.push(callback);
  }

  subscribeToConnectionStatus(callback: ConnectionCallback): void {
    this.connectionCallbacks.push(callback);
  }

  private setConnectionStatus(status: 'disconnected' | 'connecting' | 'connected' | 'error'): void {
    this.connectionStatus = status;
    this.connectionCallbacks.forEach(callback => callback(status === 'connected'));
  }

  private startPolling(): void {
    if (this.isListening) return;
    this.isListening = true;

    const poll = async () => {
      if (!this.isListening) return;

      try {
        // Fetch latest proposals
        const currentProposals = await daoService.getRecentProposals(20);
        
        // Compare with last known proposals to detect changes
        const changes = this.detectChanges(this.lastKnownProposals, currentProposals);
        
        if (changes.length > 0) {
          // Update our cache
          this.lastKnownProposals = currentProposals;
          
          // Trigger appropriate events based on changes
          changes.forEach(change => {
            // Notify subscribers about the specific change
            if (change.type) {
              this.eventCallbacks[change.type]?.forEach(callback => {
                callback({
                  type: change.type,
                  proposalId: change.proposalId,
                  proposals: currentProposals,
                  ...change.data
                });
              });
            }
            
            // Also notify about general updates
            this.eventCallbacks['ProposalUpdated']?.forEach(callback => {
              callback({
                type: 'ProposalUpdated',
                proposals: currentProposals,
                change: change
              });
            });
          });
        }
      } catch (error) {
        console.error('Error during polling:', error);
        this.errorCallbacks.forEach(callback => callback(
          error instanceof Error ? error.message : 'Error during polling'
        ));
        
        // Attempt to reconnect after a delay
        setTimeout(() => {
          if (this.isListening) {
            this.connect().catch(reconnectError => {
              console.error('Reconnection failed:', reconnectError);
            });
          }
        }, 5000);
      }
    };

    // Run immediately then start interval
    poll();
    this.pollingTimer = setInterval(poll, this.pollingInterval);
  }

  private detectChanges(oldProposals: Proposal[], newProposals: Proposal[]): Array<{type: string, proposalId: number, data?: any}> {
    const changes: Array<{type: string, proposalId: number, data?: any}> = [];

    // Check for new proposals
    newProposals.forEach(newProposal => {
      const oldProposal = oldProposals.find(p => p.id === newProposal.id);
      if (!oldProposal) {
        changes.push({
          type: 'ProposalCreated',
          proposalId: newProposal.id,
          data: { proposal: newProposal }
        });
      }
    });

    // Check for updated proposals (status changes, vote changes, etc.)
    newProposals.forEach(newProposal => {
      const oldProposal = oldProposals.find(p => p.id === newProposal.id);
      if (oldProposal) {
        // Check if status changed
        if (oldProposal.status !== newProposal.status) {
          // Determine the specific event type based on status change
          if (newProposal.status === 'Queued') {
            changes.push({
              type: 'ProposalQueued',
              proposalId: newProposal.id,
              data: { proposal: newProposal }
            });
          } else if (newProposal.status === 'Executed') {
            changes.push({
              type: 'ProposalExecuted',
              proposalId: newProposal.id,
              data: { proposal: newProposal }
            });
          } else {
            changes.push({
              type: 'ProposalUpdated',
              proposalId: newProposal.id,
              data: { 
                oldStatus: oldProposal.status, 
                newStatus: newProposal.status,
                proposal: newProposal 
              }
            });
          }
        }
        
        // Check if vote counts changed
        if (oldProposal.forVotes !== newProposal.forVotes || oldProposal.againstVotes !== newProposal.againstVotes) {
          changes.push({
            type: 'Voted',
            proposalId: newProposal.id,
            data: { 
              oldForVotes: oldProposal.forVotes,
              oldAgainstVotes: oldProposal.againstVotes,
              newForVotes: newProposal.forVotes,
              newAgainstVotes: newProposal.againstVotes,
              proposal: newProposal 
            }
          });
        }
      }
    });

    return changes;
  }

  // Method to manually refresh proposals
  async refreshProposals(): Promise<Proposal[]> {
    try {
      this.lastKnownProposals = await daoService.getRecentProposals(20);
      // Notify subscribers about the refresh
      this.eventCallbacks['ProposalUpdated']?.forEach(callback => {
        callback({
          type: 'ProposalUpdated',
          proposals: this.lastKnownProposals,
          refresh: true
        });
      });
      return this.lastKnownProposals;
    } catch (error) {
      console.error('Error refreshing proposals:', error);
      throw error;
    }
  }

  // Get current connection status
  getConnectionStatus(): 'disconnected' | 'connecting' | 'connected' | 'error' {
    return this.connectionStatus;
  }
}

export const eventService = new EventService();