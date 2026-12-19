import { createContext, useState, useContext, useEffect } from "react";
import {
  registerRequest,
  loginRequest,
  loginDemoRequest,
  verifyTokenRequest,
  logoutRequest,
} from "../api/auth.js";
import Cookies from "js-cookie";

export const AuthContext = createContext();

export const useAuth = () => {
  const context = useContext(AuthContext);

  if (!context) {
    throw new Error("useAuth must be used within a AuthProvider");
  }
  return context;
};

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [errors, setErrors] = useState([]);
  const [loading, setLoading] = useState(true);

  const signup = async (user) => {
    try {
      const res = await registerRequest(user);
      if (res.data.token) localStorage.setItem("token", res.data.token);
      setUser(res.data.user);
      setIsAuthenticated(true);
    } catch (error) {
      setErrors(error.response?.data || ["An error occurred during signup"]);
    }
  };

  const iniciarSesion = async (peticion) => {
    try {
      const res = await peticion();
      if (res.data.token) localStorage.setItem("token", res.data.token);
      setIsAuthenticated(true);
      setUser(res.data.user);
    } catch (error) {
      if (error.response && Array.isArray(error.response.data)) {
        return setErrors(error.response.data);
      }
      setErrors([error.response?.data?.message || "Error al iniciar sesión"]);
    }
  };

  const signin = (user) => iniciarSesion(() => loginRequest(user));

  const signinDemo = () => iniciarSesion(loginDemoRequest);

  const logout = () => {
    logoutRequest();
    Cookies.remove("token");
    localStorage.removeItem("token");
    setIsAuthenticated(false);
    setUser(null);
  };

  useEffect(() => {
    if (errors.length > 0) {
      const timer = setTimeout(() => {
        setErrors([]);
      }, 5000);
      return () => clearTimeout(timer);
    }
  }, [errors]);

  useEffect(() => {
    async function checkLogin() {
      const token = localStorage.getItem("token");
      if (!token) {
        setIsAuthenticated(false);
        setLoading(false);
        setUser(null);
        return;
      }

      try {
        const res = await verifyTokenRequest();
        
        if (res.data && res.data.user) {
          setIsAuthenticated(true);
          setUser(res.data.user);
        } else {
          setIsAuthenticated(false);
          setUser(null);
        }
      } catch (error) {
        if (error.response && error.response.status === 403) {
          setErrors([error.response.data.message]);
        }
        setIsAuthenticated(false);
        setUser(null);
      } finally {
        setLoading(false);
      }
    }
    checkLogin();
  }, []);

  return (
    <AuthContext.Provider
      value={{
        signup,
        signin,
        signinDemo,
        logout,
        loading,
        user,
        setUser,
        isAuthenticated,
        errors,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};
