import { useState } from "react";
import { UserAuth } from "./AuthContext";

export const UserAuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  

  return (
    <UserAuth.Provider value={{ user, setUser }}>{children}</UserAuth.Provider>
  );
};
