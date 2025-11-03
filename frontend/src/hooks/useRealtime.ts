import { useState, useEffect, useCallback, useRef } from 'react';
import { Proposal } from '../types';

// Define the interface for the EventService to provide better type safety
interface EventServiceInterface {
  connect(): Promise<void>;
  disconnect(): void;
  subscribeToProposalEvents(callback: (data: any) => void): void;
  subscribeToErrors(callback: (error: string) => void): void;
  subscribeToConnectionStatus(callback: (connected: boolean) => void): void;
  refreshProposals(): Promise<Proposal[]>;
  getConnectionStatus(): 'disconnected' | 'connecting' | 'connected' | 'error';
}

// We'll get the service instance in the hook itself
let cachedEventService: EventServiceInterface | null = null;

// Define the interface for the EventService to provide better type safety
interface EventServiceInterface {
  connect(): Promise<void>;
  disconnect(): void;
  subscribeToProposalEvents(callback: (data: any) => void): void;
  subscribeToErrors(callback: (error: string) => void): void;
  subscribeToConnectionStatus(callback: (connected: boolean) => void): void;
  refreshProposals(): Promise<Proposal[]>;
  getConnectionStatus(): 'disconnected' | 'connecting' | 'connected' | 'error';
}

interface RealtimeState {
  proposals: Proposal[];
  connected: boolean;
  error: string | null;
}

export const useRealtime = () => {
 const [state, setState] = useState<RealtimeState>({
    proposals: [],
    connected: false,
    error: null,
  });

  const [notifications, setNotifications] = useState<string[]>([]);
  const eventServiceRef = useRef<EventServiceInterface | null>(null);

  // Add notification
  const addNotification = useCallback((message: string) => {
    setNotifications(prev => [...prev, message]);
    // Auto-remove notification after 5 seconds
    setTimeout(() => {
      setNotifications(prev => prev.filter(n => n !== message));
    }, 5000);
  }, []);

  // Initialize event service and start listening
  useEffect(() => {
    const initEventService = async () => {
      try {
        // Initialize the event service by dynamically importing it
        if (!cachedEventService) {
          const module = await import('../services/eventService');
          cachedEventService = module.eventService as EventServiceInterface;
        }
        eventServiceRef.current = cachedEventService;
        
        // Connect to blockchain events
        if (eventServiceRef.current) {
          await eventServiceRef.current.connect();
        }
        
        setState(prev => ({ ...prev, connected: true, error: null }));
        
        // Subscribe to proposal events
        if (eventServiceRef.current) {
          eventServiceRef.current.subscribeToProposalEvents((eventData: any) => {
            setState(prev => ({
              ...prev,
              proposals: eventData.proposals || prev.proposals
            }));
            
            // Show notification based on event type
            switch (eventData.type) {
              case 'ProposalCreated':
                addNotification(`New proposal #${eventData.proposalId} created`);
                break;
              case 'Voted':
                addNotification(`Vote cast on proposal #${eventData.proposalId}`);
                break;
              case 'ProposalQueued':
                addNotification(`Proposal #${eventData.proposalId} queued for execution`);
                break;
              case 'ProposalExecuted':
                addNotification(`Proposal #${eventData.proposalId} executed successfully`);
                break;
              default:
                break;
            }
          });
          
          // Subscribe to connection errors
          eventServiceRef.current.subscribeToErrors((error: string) => {
            setState(prev => ({ ...prev, error, connected: false }));
            addNotification(`Connection error: ${error}`);
          });
          
          // Subscribe to connection status changes
          eventServiceRef.current.subscribeToConnectionStatus((connected: boolean) => {
            setState(prev => ({ ...prev, connected, error: connected ? null : prev.error }));
            if (connected) {
              addNotification('Connected to blockchain events');
            }
          });
        }
      } catch (err) {
        console.error('Failed to initialize event service:', err);
        setState(prev => ({ 
          ...prev, 
          error: err instanceof Error ? err.message : 'Unknown error',
          connected: false 
        }));
        addNotification(`Failed to connect: ${err instanceof Error ? err.message : 'Unknown error'}`);
      }
    };

    initEventService();

    // Cleanup function
    return () => {
      if (eventServiceRef.current) {
        eventServiceRef.current.disconnect();
      }
    };
  }, [addNotification]);

  return {
    ...state,
    notifications,
    refreshProposals: () => {
      if (eventServiceRef.current) {
        eventServiceRef.current.refreshProposals();
      }
    },
  };
};