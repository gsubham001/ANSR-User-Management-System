import { Navigate } from "react-router-dom";

const PrivateRoute = ({ children }) => {
  // Gate private screens when no JWT exists in local storage.
  const token = localStorage.getItem("token");

  if (!token) {
    return <Navigate to="/login" replace />;
  }

  return children;
};

export default PrivateRoute;
