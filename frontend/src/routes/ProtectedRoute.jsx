import { Navigate, Outlet, useLocation } from "react-router";

import useAuth from "../hooks/useAuth";

const ProtectedRoute = ({ children }) => {
  const { autenticado } = useAuth();
  const location = useLocation();

  if (!autenticado) {
    return (
      <Navigate
        to="/login"
        replace
        state={{ from: location.pathname }}
      />
    );
  }

  return children || <Outlet />;
};

export default ProtectedRoute;
