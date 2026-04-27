import { createContext, useEffect, useState } from "react";

export const AuthContext = createContext();
export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState();
  const [isLoading, setIsLoading] = useState(false);
  const [isError, setIsError] = useState(false);

  const getMe = async () => {
    try {
      setIsLoading(true);
      let res = await fetch("http://localhost:9000/api/user/getMe", {
        method: "GET",
        credentials: "include",
      });

      if (res.ok) {
        setIsLoading(false);

        res = await res.json();
        // console.log(res);
        setUser(res.user);
        setIsError(false);
      }
    } catch (error) {
      setIsError(true);
      console.log(error);
    }
  };

  useEffect(() => {
    getMe();
  }, []);

  return (
    <AuthContext.Provider value={{ user, setUser, isLoading, isError }}>
      {children}
    </AuthContext.Provider>
  );
};
