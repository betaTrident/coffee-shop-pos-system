import React, { useState, useEffect } from "react";
import Login from "./pages/Login";
import AdminInterface from "./pages/AdminInterface";
import { logout, subscribeToAuthState } from "@/services/authService";

function App() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [isAuthReady, setIsAuthReady] = useState(false);

  useEffect(() => {
    const unsubscribe = subscribeToAuthState((user) => {
      setIsAuthenticated(Boolean(user));
      setIsAuthReady(true);
    });

    return unsubscribe;
  }, []);

  const handleLogin = () => {
    setIsAuthenticated(true);
  };

  const handleLogout = async () => {
    await logout();
    setIsAuthenticated(false);
  };

  if (!isAuthReady) {
    return null;
  }

  return (
    <div>
      {isAuthenticated ? (
        <AdminInterface onLogout={handleLogout} />
      ) : (
        <Login onLogin={handleLogin} />
      )}
    </div>
  );
}

export default App;
