import { createContext, useContext, useEffect, useState } from "react";

const rout = "http://localhost:3000";

type AuthContextType = {
  isLoggedIn: boolean;
  setIsLoggedIn: (val: boolean) => void;
  checkAuth: () => void;
  isUser: boolean;
  isCompany: boolean;
  setIsUser?: (val: boolean) => void;
  setIsCompany?: (val: boolean) => void;
};

const AuthContext = createContext<AuthContextType | null>(null);

export const AuthProvider = ({ children }: { children: React.ReactNode }) => {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [isUser, setIsUser] = useState(false);
  const [isCompany, setIsCompany] = useState(false);
  console.log("AuthProvider initialized, isLoggedIn:", isLoggedIn);
  const checkAuth = async () => {
    try {
      const res = await fetch(`${rout}/api/check_auth`, {
        method: "GET",
        credentials: "include",
      });
      const data = await res.json();
      setIsLoggedIn(data.loggedIn === true);
      setIsUser(data.type === "user");
      setIsCompany(data.type === "company");
      console.log("Auth check response:", data.loggedIn);
    } catch (err) {
      console.error("Auth ellenőrzési hiba:", err);
      setIsLoggedIn(false);
    }
  };

  useEffect(() => {
    checkAuth();
  }, []);

  return (
    <AuthContext.Provider value={{ isLoggedIn, setIsLoggedIn, checkAuth, isUser, isCompany, setIsUser, setIsCompany}}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) throw new Error("useAuth must be used within AuthProvider");
  return context;
};
