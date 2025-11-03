import React, { useEffect, useState } from 'react';
import { useRealtime } from '../hooks/useRealtime';

interface NotificationItem {
  id: string;
  message: string;
  timestamp: number;
}

const Notifications: React.FC = () => {
  const { notifications, connected, error } = useRealtime();
  const [displayedNotifications, setDisplayedNotifications] = useState<NotificationItem[]>([]);

  // Process notifications from the realtime hook
  useEffect(() => {
    if (notifications && Array.isArray(notifications)) {
      // Add new notifications with unique IDs
      const newNotifications = notifications
        .filter(msg => !displayedNotifications.some(n => n.message === msg))
        .map(msg => ({
          id: `notif-${Date.now()}-${Math.random()}`,
          message: msg,
          timestamp: Date.now()
        }));

      if (newNotifications.length > 0) {
        setDisplayedNotifications(prev => [...newNotifications, ...prev]);
      }
    }
  }, [notifications, displayedNotifications]);

  // Handle connection status as a special notification
  useEffect(() => {
    if (connected) {
      setDisplayedNotifications(prev => [
        { 
          id: 'conn-success', 
          message: 'Connected to blockchain events', 
          timestamp: Date.now() 
        },
        ...prev.filter(n => n.id !== 'conn-success')
      ]);
    } else if (error) {
      setDisplayedNotifications(prev => [
        { 
          id: 'conn-error', 
          message: `Connection error: ${error}`, 
          timestamp: Date.now() 
        },
        ...prev.filter(n => n.id !== 'conn-error')
      ]);
    }
  }, [connected, error]);

  // Auto-remove notifications after 5 seconds
  useEffect(() => {
    if (displayedNotifications.length > 0) {
      const timer = setTimeout(() => {
        setDisplayedNotifications(prev => {
          // Remove notifications older than 5 seconds
          const fiveSecondsAgo = Date.now() - 5000;
          return prev.filter(n => n.timestamp > fiveSecondsAgo);
        });
      }, 100);

      return () => clearTimeout(timer);
    }
 }, [displayedNotifications]);

  const closeNotification = (id: string) => {
    setDisplayedNotifications(prev => prev.filter(n => n.id !== id));
  };

  return (
    <div className="fixed top-4 right-4 z-50 space-y-2 w-80">
      {displayedNotifications.map((notification) => (
        <div 
          key={notification.id}
          className={`
            flex items-start justify-between p-4 rounded-lg shadow-lg
            bg-[var(--bg-secondary)] border border-gray-700 text-[var(--text-primary)]
            transform transition-all duration-300 ease-in-out
            animate-fadeIn
          `}
        >
          <div className="flex-1 min-w-0">
            <p className="text-sm font-medium truncate text-[var(--text-primary)]">{notification.message}</p>
            <p className="text-xs text-[var(--text-secondary)] mt-1">
              {new Date(notification.timestamp).toLocaleTimeString()}
            </p>
          </div>
          <button
            onClick={() => closeNotification(notification.id)}
            className="ml-2 text-[var(--text-secondary)] hover:text-[var(--text-primary)] focus:outline-none"
            aria-label="Close notification"
          >
            <svg className="h-5 w-5 flex-shrink-0 max-w-full max-h-full" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>
      ))}
      
      {/* Connection status indicator */}
      <div className={`flex items-center p-2 rounded ${connected ? 'text-[var(--accent-success)]' : 'text-[var(--accent-danger)]'}`}>
        <div className={`h-2 w-2 rounded-full mr-2 ${connected ? 'bg-[var(--accent-success)]' : 'bg-[var(--accent-danger)]'}`}></div>
        <span className="text-xs text-[var(--text-primary)]">
          {connected ? 'Connected to blockchain' : 'Disconnected from blockchain'}
        </span>
      </div>
    </div>
  );
};

export default Notifications;