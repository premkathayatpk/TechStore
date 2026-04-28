import { createContext, useEffect, useState } from "react";

export const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);

  // IMPORTANT: start as true to avoid reload flicker
  const [isLoading, setIsLoading] = useState(true);

  const [isError, setIsError] = useState(false);

  /* =========================
     GET CURRENT USER (SESSION CHECK)
  ========================= */
  const getMe = async () => {
    try {
      const res = await fetch("http://localhost:9000/api/user/getMe", {
        method: "GET",
        credentials: "include",
      });

      const data = await res.json();

      if (res.ok) {
        setUser(data.user);
        setIsError(false);
      } else {
        setUser(null);
        setIsError(true);
      }
    } catch (error) {
      console.log(error);
      setUser(null);
      setIsError(true);
    } finally {
      setIsLoading(false);
    }
  };

  /* =========================
     LOGOUT
  ========================= */
  const logout = async () => {
    try {
      const res = await fetch("http://localhost:9000/api/user/logout", {
        method: "GET",
        credentials: "include",
      });

      const data = await res.json();

      if (res.ok) {
        setUser(null);
        alert(data.message);
      }
    } catch (error) {
      console.log(error);
    }
  };

  /* =========================
     RUN ON APP LOAD
  ========================= */
  useEffect(() => {
    getMe();
  }, []);

  return (
    <AuthContext.Provider
      value={{
        user,
        setUser,
        isLoading,
        isError,
        logout,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};
