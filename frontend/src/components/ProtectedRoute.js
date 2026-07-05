import { useAuth } from "../context/AuthContext";
import { Navigate } from "react-router-dom";

const ProtectedRoute = ({ children }) => {
  const { user } = useAuth();
  if (user) {
    return children;
  }
  if (!user) {
    return <Navigate to={"/login"} replace />;
  }
};
export default ProtectedRoute;
