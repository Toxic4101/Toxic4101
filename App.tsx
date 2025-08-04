import React, { useState, useEffect } from 'react';
import { LoginScreen } from './components/LoginScreen';
import { Dashboard } from './components/Dashboard';
import { User } from './types';
import { api, setDeveloperMode } from './services/apiService';

const App: React.FC = () => {
  const [user, setUser] = useState<User | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [developerMode, setDevMode] = useState<boolean>(() => {
    const savedMode = localStorage.getItem('developerMode');
    return savedMode !== 'false'; // Default to true (developer mode on)
  });

  useEffect(() => {
    setDeveloperMode(developerMode);
    localStorage.setItem('developerMode', String(developerMode));
  }, [developerMode]);


  const handleLogin = (username: string, password_DO_NOT_USE: string) => {
    setError(null);

    // Optimistically set user to switch to Dashboard immediately
    setUser({ name: username, token: 'authenticating', walletBalance: 0 });

    // Perform actual login in the background
    const performLogin = async () => {
      try {
        const loggedInUser = await api.login(username, password_DO_NOT_USE);
        setUser(loggedInUser);
      } catch (err) {
        // On failure, revert to login screen with the error message
        setUser(null); 
        setError((err as Error).message);
      }
    };

    performLogin();
  };

  const handleLogout = () => {
    // In a real app, we would also call an api.logout() function
    // to invalidate the session/token on the server.
    setUser(null);
  };
  
  const handleBalanceUpdate = (newBalance: number) => {
    if(user){
      setUser({...user, walletBalance: newBalance});
    }
  };

  return (
    <div className="flex flex-col h-screen bg-gray-900 text-gray-200 font-sans">
      {!user ? (
        <LoginScreen onLogin={handleLogin} error={error} />
      ) : (
        <Dashboard 
          user={user} 
          onLogout={handleLogout} 
          onBalanceUpdate={handleBalanceUpdate}
          developerMode={developerMode}
          onToggleDeveloperMode={() => setDevMode(prev => !prev)}
        />
      )}
    </div>
  );
};

export default App;