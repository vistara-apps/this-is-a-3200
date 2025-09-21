import { useState, useEffect } from 'react';

export function useAuth() {
  const [user, setUser] = useState(null);

  useEffect(() => {
    // Check for existing user in localStorage
    const savedUser = localStorage.getItem('ideaspark_user');
    if (savedUser) {
      setUser(JSON.parse(savedUser));
    }
  }, []);

  const login = (email, password) => {
    // Simulate login - in a real app, this would authenticate with a backend
    const userData = {
      userId: Date.now().toString(),
      email,
      subscriptionTier: 'free',
      interests: [],
      savedIdeas: []
    };
    
    setUser(userData);
    localStorage.setItem('ideaspark_user', JSON.stringify(userData));
    return userData;
  };

  const register = (name, email, password) => {
    // Simulate registration - in a real app, this would create a new user
    const userData = {
      userId: Date.now().toString(),
      name,
      email,
      subscriptionTier: 'free',
      interests: [],
      savedIdeas: []
    };
    
    setUser(userData);
    localStorage.setItem('ideaspark_user', JSON.stringify(userData));
    return userData;
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('ideaspark_user');
  };

  return {
    user,
    login,
    register,
    logout
  };
}