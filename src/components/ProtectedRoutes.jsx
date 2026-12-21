import { useContext } from "react";
import { UserAuth } from "../Context/AuthContext/AuthContext";
import { Navigate, Outlet } from "react-router-dom";

export const ProtectedRoutes = () => {
  const { user, authLoading } = useContext(UserAuth);

  if (authLoading) {
    return <h1>Loading...</h1>;
  }

  if (!user) {
    return <Navigate to="/signin" replace />;
  }

  return <Outlet />;
};
