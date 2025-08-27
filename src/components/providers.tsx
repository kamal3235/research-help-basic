"use client";

import { createContext, useContext, ReactNode } from "react";

interface AppContextType {
  isReady: boolean;
}

const AppContext = createContext<AppContextType>({
  isReady: true,
});

export const useApp = () => useContext(AppContext);

// Simple user hook that always returns a default user (no auth needed)
export const useUser = () => ({
  user: { 
    id: "local-user", 
    name: "Researcher",
    email: "researcher@local.dev",
    picture: "https://via.placeholder.com/100x100/3B82F6/FFFFFF?text=R"
  },
  isLoading: false,
  signIn: () => console.log("No authentication required"),
  signOut: () => console.log("No authentication required"),
  isSignedIn: true,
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
