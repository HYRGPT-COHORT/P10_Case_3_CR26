import { Navigate } from 'react-router-dom';
import { useContext } from 'react';
import { AuthContext } from '../../context/AuthContext';


const ProtectedRoute = ({children}) => {

  const { isAuthenticated } = useContext(AuthContext);;

  /* Not logged in at all - send to login */
  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }


  /* All checks passed - render the protected page */
  return children;
};

export default ProtectedRoute;
