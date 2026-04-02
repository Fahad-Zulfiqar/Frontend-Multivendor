import { useSelector } from "react-redux";
import { RootState } from "@/store/store";
import { ReactNode } from "react";
import { ROUTES } from "@/constants/routes";
import { Navigate } from "react-router-dom";

interface AuthProps {
  children: ReactNode;
  requiredRole?: string | null;
}

const ProtectedRoute = ({ children, requiredRole = null }: AuthProps) => {
  const { userInfo } = useSelector(
    (state: RootState) => state.persistedState.auth,
  );

  // Check user logged in
  if (!userInfo) {
    return <Navigate to={ROUTES.SIGN_IN} replace />;
  }

  // Check user role matches required role
  if (requiredRole && userInfo?.user.role !== requiredRole) {
    return <Navigate to={ROUTES.HOME} replace />;
  }

  return children;
};

export default ProtectedRoute;
