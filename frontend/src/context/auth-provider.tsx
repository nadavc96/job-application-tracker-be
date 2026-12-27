import { refresh } from "@/lib/api/auth";
import { registerLogoutHandler, setStoredAccessToken } from "@/lib/auth-token";
import { type ReactNode, createContext, useEffect, useState } from "react";

interface AuthProviderProp {
  children: ReactNode;
}
type AuthContextType = {
  accessToken: string | null;
  setAccessToken: (token: string | null) => void;
  initializing: boolean;
};

export const AuthContext = createContext<AuthContextType | undefined>(
  undefined,
);

export function AuthProvider({ children }: AuthProviderProp) {
  const [accessToken, setAccessToken] = useState<string | null>(null);
  const [initializing, setInitializing] = useState(true);

  useEffect(() => {
    registerLogoutHandler(() => setAccessToken(null));
  }, []);

  useEffect(() => {
    (async () => {
      try {
        const token = await refresh();
        setStoredAccessToken(token);
        setAccessToken(token);
      } catch {
        setAccessToken(null);
      } finally {
        setInitializing(false);
      }
    })();
  }, []);

  useEffect(() => {
    setStoredAccessToken(accessToken);
  }, [accessToken]);

  return (
    <AuthContext.Provider value={{ accessToken, setAccessToken, initializing }}>
      {children}
    </AuthContext.Provider>
  );
}
