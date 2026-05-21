import { createContext, useContext, useState } from "react";

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState({
    name: "Ravi Kumar",
    mobile: "8888888888",
    role: "supplier",
    businessName: "Ravi Traders",
    location: "Chennai",
    email: "ravi@ravitraders.com",
    joinedDate: "January 2024",
  });

  const logout = () => setUser(null);

  const updateUser = (updatedData) => {
    setUser((prev) => ({ ...prev, ...updatedData }));
  };

  return (
    <AuthContext.Provider value={{ user, logout, updateUser }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  return useContext(AuthContext);
}