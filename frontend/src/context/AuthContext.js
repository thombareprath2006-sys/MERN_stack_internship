import { createContext, useState, useEffect, useContext } from "react";
import { jwtDecode } from "jwt-decode";
import { loginUser, registerUser } from "../services/api";
const AuthContext = createContext();
export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [token, setToken] = useState(localStorage.getItem("token"));
  const [loading, setloading] = useState(true);

  useEffect(() => {
    if (token) {
      const decodedToken = jwtDecode(token);
      setUser(decodedToken);
    }
    if (!token) {
      setUser(null);
    }
    setloading(false);
  }, [token]);

  const login = async (email, password) => {
    const res = await loginUser(email, password);
    localStorage.setItem("token", res.data.token);
    setToken(res.data.token);
  };
  const logout = () => {
    localStorage.removeItem("token");
    setToken(null);
  };
  if (loading) return null;

  return (
    <AuthContext.Provider value={{ user, token, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => useContext(AuthContext);
