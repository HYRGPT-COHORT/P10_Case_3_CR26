import  { createContext, useState } from 'react';

export const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  //Run only once on initial load and on refresh
  const [user, setUser] = useState(() => {
    const savedUser = sessionStorage.getItem('user');
    return savedUser ? JSON.parse(savedUser) : null;
  });

  //using in LoginPage to set session storage
  const login = (userData) => {
    setUser(userData);
    sessionStorage.setItem('user', JSON.stringify(userData));
  };

  //using in navbar to clear session storage on logout
  const logout = () => {
    setUser(null);
    sessionStorage.removeItem('user');
  };
  // used in ProtectedRoute to check if user is authenticated
  const isAuthenticated = user !== null;

  const contextValue = {
    user,
    login,
    logout,
    isAuthenticated,
  };
  return (
    <AuthContext.Provider value={contextValue}>
      {children}
    </AuthContext.Provider>
  );
};
