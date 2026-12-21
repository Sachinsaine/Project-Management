/* eslint-disable react-hooks/set-state-in-effect */
import { useEffect, useState } from "react";
import { UserAuth } from "./AuthContext";

export const UserAuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [authLoading, setAuthLoading] = useState(true);

  const checkUser = async () => {
    try {
      const response = await fetch(
        `${import.meta.env.VITE_API_URL}/api/auth/me`,
        {
          method: "GET",
          credentials: "include",
          cache: "no-store",
        },
      );

      if (!response.ok) {
        setUser(null);
        return;
      }

      const result = await response.json();

      setUser(result.user);
    } catch (error) {
      console.log("Auth Error:", error.message);
      setUser(null);
    } finally {
      setAuthLoading(false);
    }
  };

  useEffect(() => {
    checkUser();
  }, []);

  return (
    <UserAuth.Provider value={{ user, setUser, authLoading, setAuthLoading }}>
      {children}
    </UserAuth.Provider>
  );
};
