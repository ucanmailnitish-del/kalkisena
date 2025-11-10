import React, { createContext, useContext, useState, useEffect } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import api from '../services/api';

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

  const deriveUserId = (data) => {
    if (!data || typeof data !== 'object') {
      return null;
    }

    return (
      data.id ??
      data.user_id ??
      data.userId ??
      data?.profile?.id ??
      data?.profile?.user_id ??
      data?.data?.id ??
      data?.data?.user_id ??
      data?.user?.id ??
      data?.user?.user_id ??
      null
    );
  };

  const normalizeUser = (data, fallback = {}) => {
    const combined = { ...fallback, ...data };
    const id = deriveUserId(combined);
    return {
      ...combined,
      id: id ?? null,
      user_id: id ?? null,
      userId: id ?? null,
    };
  };

  const ensureUserWithId = async (baseUser = {}, { allowRemote = false } = {}) => {
    let normalizedUser = normalizeUser(baseUser);

    if (normalizedUser.id || !allowRemote) {
      return normalizedUser;
    }

    try {
      const profileResponse = await api.fetchAuthenticatedUser();
      if (profileResponse.success && profileResponse.data) {
        const profilePayload =
          profileResponse.data.user ??
          profileResponse.data.data ??
          profileResponse.data.profile ??
          profileResponse.data;

        normalizedUser = normalizeUser(profilePayload, normalizedUser);
        const finalUser = normalizeUser(normalizedUser);

        if (!finalUser.id) {
          console.warn('Authenticated user id could not be determined from stored or fetched data.');
        } else {
          console.log('User id obtained via profile fetch:', finalUser.id);
        }

        return finalUser;
      }
    } catch (error) {
      console.log('Error fetching authenticated user profile:', error);
    }

    const fallbackUser = normalizeUser(normalizedUser);
    if (!fallbackUser.id) {
      console.warn('Authenticated user id could not be determined from stored or fetched data.');
    }
    return fallbackUser;
  };

  // Check if user is already logged in on app start
  useEffect(() => {
    checkAuthState();
  }, []);

  const checkAuthState = async () => {
    try {
      const userData = await AsyncStorage.getItem('userData');
      let tokenInStorage = await api.getToken();
      await AsyncStorage.removeItem('hasCompletedOnboarding');

      if (userData) {
        try {
          const parsedUser = JSON.parse(userData);
          if (parsedUser && (parsedUser.email || deriveUserId(parsedUser))) {
            const hydratedUser = await ensureUserWithId(parsedUser, {
              allowRemote: !!tokenInStorage,
            });

            setUser(hydratedUser);
            await AsyncStorage.setItem('userData', JSON.stringify(hydratedUser));

            if (!tokenInStorage) {
              const candidateToken =
                api.extractTokenFromPayload(parsedUser) ??
                api.extractTokenFromPayload(hydratedUser);

              if (candidateToken) {
                const cleanToken =
                  typeof candidateToken === 'string'
                    ? candidateToken.trim()
                    : String(candidateToken);
                await api.saveToken(cleanToken);
                tokenInStorage = cleanToken;
              }
            }

            if (tokenInStorage) {
              setIsAuthenticated(true);
              return;
            }
          } else {
            await AsyncStorage.removeItem('userData');
            await api.removeToken();
            setUser(null);
            setIsAuthenticated(false);
            return;
          }
        } catch (parseError) {
          await AsyncStorage.removeItem('userData');
          await api.removeToken();
          setUser(null);
          setIsAuthenticated(false);
          return;
        }
      }

      if (tokenInStorage) {
        const fallbackUser = {
          id: user?.id ?? null,
          email: user?.email ?? null,
          name: user?.name ?? 'Member',
          token: tokenInStorage,
          ...user,
        };

        const hydratedFallback = await ensureUserWithId(fallbackUser, {
          allowRemote: true,
        });

        await AsyncStorage.setItem('userData', JSON.stringify(hydratedFallback));
        setUser(hydratedFallback);
        setIsAuthenticated(true);
        return;
      }

      setUser(null);
      setIsAuthenticated(false);
    } catch (error) {
      console.log('Error checking auth state:', error);
      // On error, clear everything to be safe
      try {
        await AsyncStorage.removeItem('userData');
        await api.removeToken();
      } catch (clearError) {
        console.log('Error clearing storage:', clearError);
      }
    } finally {
      setIsLoading(false);
    }
  };

  const login = async (email, password) => {
    try {
      // Trim email and ensure password is sent as-is (no trimming)
      const response = await api.login(email.trim(), password);
      console.log('Login response:', JSON.stringify(response, null, 2));
      
      if (response.success) {
        // Extract token from response - check multiple possible locations
        const token =
          api.extractTokenFromPayload(response.data) ??
          api.extractTokenFromPayload(response);
        
        let savedAuthToken = null;
        if (token) {
          const cleanToken = token.trim();
          await api.saveToken(cleanToken);
          savedAuthToken = cleanToken;
        }
        
        // Extract user data from response - handle different response formats
        let userData = null;
        
        const authPayload = response.data?.data ?? response.data;
        if (authPayload?.user) {
          userData = authPayload.user;
        } else if (response.data?.user) {
          userData = response.data.user;
        } else if (response.data) {
          userData = {
            id: response.data.id || response.data.user_id,
            email: response.data.email || email,
            name: response.data.name || response.data.user?.name || email.split('@')[0],
            phone: response.data.phone || response.data.user?.phone,
          };
        }
        
        if (userData) {
          if (!savedAuthToken) {
            const fallbackToken =
              authPayload?.token ??
              api.extractTokenFromPayload(response.data) ??
              api.extractTokenFromPayload(userData);

            if (fallbackToken) {
              await api.saveToken(fallbackToken);
              savedAuthToken = fallbackToken;
            }
          }

          if (!savedAuthToken) {
            console.warn('Login succeeded but no token provided. Session may not persist.');
          }

          const userRecordBase = savedAuthToken
            ? { ...userData, token: savedAuthToken }
            : userData;

          const hydratedUser = await ensureUserWithId(userRecordBase, {
            allowRemote: !!savedAuthToken,
          });

          if (savedAuthToken && !hydratedUser.token) {
            hydratedUser.token = savedAuthToken;
          }

          await AsyncStorage.setItem('userData', JSON.stringify(hydratedUser));
          setUser(hydratedUser);
          setIsAuthenticated(true);
          
          console.log('Login successful - User authenticated and token saved');
          
          return { 
            success: true, 
            message: response.data.message || 'Login successful!' 
          };
        } else {
          return { 
            success: false, 
            message: 'Login successful but user data not found' 
          };
        }
      } else {
        // Handle API error responses
        let errorMessage = response.error || 'Invalid email or password';
        
        // Check for validation errors in response
        if (response.data && response.data.errors) {
          const errors = response.data.errors;
          if (errors.email) {
            errorMessage = Array.isArray(errors.email) ? errors.email[0] : errors.email;
          } else if (errors.password) {
            errorMessage = Array.isArray(errors.password) ? errors.password[0] : errors.password;
          }
        } else if (response.data && response.data.message) {
          errorMessage = response.data.message;
        }
        
        return { 
          success: false, 
          message: errorMessage
        };
      }
    } catch (error) {
      console.log('Login error:', error);
      return { 
        success: false, 
        message: error.message || 'Login failed. Please try again.' 
      };
    }
  };

  const signup = async (userData) => {
    try {
      // Prepare user data for API
      const signupData = {
        name: userData.name,
        email: userData.email,
        phone: userData.phone || '',
        gender: userData.gender || 'male',
        date_of_birth: userData.date_of_birth || '',
        password: userData.password,
        password_confirmation: userData.password_confirmation || userData.password,
      };

      const response = await api.register(signupData);
      console.log('Signup response:', JSON.stringify(response, null, 2));
      
      if (response.success) {
        // Extract user data from response
        const signupPayload = response.data?.data ?? response.data;
        const newUser =
          signupPayload?.user ||
          response.data?.user || {
            id: response.data?.id ?? null,
            name: signupData.name,
            email: signupData.email,
            phone: signupData.phone,
          };

        const signupToken =
          signupPayload?.token ??
          api.extractTokenFromPayload(response.data) ??
          api.extractTokenFromPayload(newUser);

        if (signupToken) {
          await api.saveToken(signupToken);
        }

        const userRecordBase = signupToken
          ? { ...newUser, token: signupToken }
          : newUser;

        const hydratedUser = await ensureUserWithId(userRecordBase, {
          allowRemote: !!signupToken,
        });

        if (signupToken && !hydratedUser.token) {
          hydratedUser.token = signupToken;
        }
        
        // Save user data to AsyncStorage
        await AsyncStorage.setItem('userData', JSON.stringify(hydratedUser));
        setUser(hydratedUser);
        setIsAuthenticated(true);
        
        return { 
          success: true, 
          message: response.data.message || 'Account created successfully!' 
        };
      } else {
        // Handle validation errors
        let errorMessage = response.error || 'Signup failed. Please try again.';
        
        // If there are validation errors, format them
        if (response.data && response.data.errors) {
          const errors = response.data.errors;
          const errorMessages = Object.keys(errors).map(key => 
            `${key}: ${errors[key].join(', ')}`
          );
          errorMessage = errorMessages.join('\n');
        }
        
        return { 
          success: false, 
          message: errorMessage 
        };
      }
    } catch (error) {
      console.log('Signup error:', error);
      return { 
        success: false, 
        message: error.message || 'Signup failed. Please try again.' 
      };
    }
  };

  const logout = async () => {
    try {
      // Call API logout endpoint
      await api.logout();
      
      // Clear local state
      setUser(null);
      setIsAuthenticated(false);
      
      return { success: true, message: 'Logged out successfully' };
    } catch (error) {
      console.log('Logout error:', error);
      // Even on error, ensure we logout locally
      await AsyncStorage.removeItem('userData');
      await api.removeToken();
      setUser(null);
      setIsAuthenticated(false);
      return { success: true, message: 'Logged out successfully' };
    }
  };

  const forgotPassword = async (email) => {
    try {
      // For now, just return success
      // You can implement this endpoint later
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
