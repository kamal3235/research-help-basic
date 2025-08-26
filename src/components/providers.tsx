"use client";

import { createContext, useContext, ReactNode } from "react";

// Simple context that always assumes user is "logged in"
interface AppContextType {
  isReady: boolean;
}

const AppContext = createContext<AppContextType>({
  isReady: true,
});

export const useApp = () => useContext(AppContext);

// For backward compatibility, create a simple user hook
export const useUser = () => ({
  user: { id: "local-user", name: "Researcher" },
  setUser: () => {},
  isLoading: false,
});

interface ProvidersProps {
  children: ReactNode;
}

export function Providers({ children }: ProvidersProps) {
  return (
    <AppContext.Provider value={{ isReady: true }}>
      {children}
    </AppContext.Provider>
  );
}
