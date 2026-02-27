import * as React from 'react';

type SubscriptionContextValue = {
  isSubscribed: boolean;
  setIsSubscribed: (value: boolean) => void;
};

const SubscriptionContext = React.createContext<SubscriptionContextValue | null>(null);

export function SubscriptionProvider({ children }: { children: React.ReactNode }) {
  const [isSubscribed, setIsSubscribed] = React.useState(false);

  const value = React.useMemo<SubscriptionContextValue>(
    () => ({ isSubscribed, setIsSubscribed }),
    [isSubscribed]
  );

  return <SubscriptionContext.Provider value={value}>{children}</SubscriptionContext.Provider>;
}

export function useSubscription() {
  const ctx = React.useContext(SubscriptionContext);
  if (!ctx) {
    throw new Error('useSubscription must be used within SubscriptionProvider');
  }
  return ctx;
}

