import React, { createContext, useContext, useState, useEffect } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';

const AuthContext = createContext();

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

export const AuthProvider = ({ children }) => {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [user, setUser] = useState(null);

  // Check if user is already logged in on app start
  useEffect(() => {
    checkAuthState();
  }, []);

  const checkAuthState = async () => {
    try {
      const userData = await AsyncStorage.getItem('userData');
      if (userData) {
        const parsedUser = JSON.parse(userData);
        setUser(parsedUser);
        setIsAuthenticated(true);
      }
    } catch (error) {
      console.log('Error checking auth state:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const login = async (email, password) => {
    try {
      // For now, using hardcoded credentials
      if (email === 'admin@gmail.com' && password === 'admin') {
        const userData = {
          id: '1',
          email: email,
          name: 'Admin User',
          loginTime: new Date().toISOString(),
        };
        
        await AsyncStorage.setItem('userData', JSON.stringify(userData));
        setUser(userData);
        setIsAuthenticated(true);
        return { success: true, message: 'Login successful!' };
      } else {
        return { success: false, message: 'Invalid email or password' };
      }
    } catch (error) {
      console.log('Login error:', error);
      return { success: false, message: 'Login failed. Please try again.' };
    }
  };

  const signup = async (userData) => {
    try {
      // For now, just store the user data
      const newUser = {
        id: Date.now().toString(),
        ...userData,
        loginTime: new Date().toISOString(),
      };
      
      await AsyncStorage.setItem('userData', JSON.stringify(newUser));
      setUser(newUser);
      setIsAuthenticated(true);
      return { success: true, message: 'Account created successfully!' };
    } catch (error) {
      console.log('Signup error:', error);
      return { success: false, message: 'Signup failed. Please try again.' };
    }
  };

  const logout = async () => {
    try {
      await AsyncStorage.removeItem('userData');
      setUser(null);
      setIsAuthenticated(false);
    } catch (error) {
      console.log('Logout error:', error);
    }
  };

  const forgotPassword = async (email) => {
    try {
      // For now, just return success
      return { success: true, message: `Password reset instructions sent to ${email}` };
    } catch (error) {
      console.log('Forgot password error:', error);
      return { success: false, message: 'Failed to send reset instructions.' };
    }
  };

  const value = {
    isAuthenticated,
    isLoading,
    user,
    login,
    signup,
    logout,
    forgotPassword,
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
};
