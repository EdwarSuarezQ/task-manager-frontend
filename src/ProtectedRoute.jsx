import { Navigate, Outlet } from "react-router-dom";
import { useAuth } from "./context/AuthContext";
import { EsqueletoPagina } from "./components/Esqueleto";

function ProtecteRoute() {
  const { loading, isAuthenticated } = useAuth();

  if (loading) return <EsqueletoPagina />;

  if (!loading && !isAuthenticated) return <Navigate to='/login' replace />

  return <Outlet />;
}

export default ProtecteRoute;
