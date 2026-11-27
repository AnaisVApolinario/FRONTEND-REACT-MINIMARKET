import { getSessionItem, setSessionItem, clearSession } from "../utils/helpers/sessionStorageUtil";
import React, { createContext, useState, useEffect, ReactNode, useContext } from "react";
import {SessionKeys} from "../domain/sessionKeyEnum"

// Define la forma del contexto
interface IUserContext {
  firstname: string | null;
  accessToken: string | null;
  login: (token: string, name: string) => void;
  logout: () => void;
}

// Crea el contexto
const UserContext = createContext<IUserContext| undefined>(undefined);

export const UserProvider:React.FC<{ children: ReactNode }>= ({ children }) => {
  const [firstname, setFirstname] = useState<string | null>(null);
  const [accessToken, setAccessToken] = useState<string | null>(null);

  // Inicializar firstname desde sessionStorage al montar
  useEffect(() => {
    const storedName = getSessionItem(SessionKeys.FIRST_NAME);
    const storedToken = getSessionItem(SessionKeys.ACCESS_TOKEN);
    if (storedName) setFirstname(storedName);
    if (storedToken) setAccessToken(storedToken);
  }, []);
  const login = (token: string, name: string) => {
    setSessionItem(SessionKeys.ACCESS_TOKEN, token);
    setSessionItem(SessionKeys.FIRST_NAME, name);
    setAccessToken(token);
    setFirstname(name);
  };

  const logout = () => {
    clearSession();
    setAccessToken("");
    setFirstname("");
  };

  return (
    <UserContext.Provider value={{ firstname, accessToken, login, logout  }}>
      {children}
    </UserContext.Provider>
  );
};
export const useUserContext = (): IUserContext => {
  const context = useContext(UserContext);
  if (!context) {
    throw new Error("useUserContext must be used within a UserProvider");
  }
  return context;
};
