import AsyncStorage from '@react-native-async-storage/async-storage';

// Base URL for the API
const BASE_URL = 'https://kalkisena.sajilobookings.com';

const TOKEN_KEYS = [
  'token',
  'access_token',
  'accessToken',
  'auth_token',
  'authToken',
  'api_token',
  'apiToken',
  'bearer_token',
  'bearerToken',
];

/**
 * API Service - Handles all API calls
 */
class ApiService {
  extractTokenFromPayload(payload, depth = 0) {
    if (!payload || typeof payload !== 'object' || depth > 5) {
      return null;
    }

    for (const key of Object.keys(payload)) {
      if (TOKEN_KEYS.includes(key)) {
        const value = payload[key];
        if (typeof value === 'string' && value.trim().length > 0) {
          return value.trim();
        }
      }
    }

    for (const key of Object.keys(payload)) {
      const child = payload[key];
      if (child && typeof child === 'object') {
        const found = this.extractTokenFromPayload(child, depth + 1);
        if (found) {
          return found;
        }
      }
    }

    return null;
  }

  resolveAssetUrl(path) {
    if (!path || typeof path !== 'string') {
      return null;
    }

    if (path.startsWith('http://') || path.startsWith('https://')) {
      return path;
    }

    if (path.startsWith('/')) {
      return `${BASE_URL}${path}`;
    }

    return `${BASE_URL}/${path}`;
  }
  /**
   * Get auth token from storage
   */
  async getToken() {
    try {
      // Try primary key first
      let token = await AsyncStorage.getItem('authToken');
      
      if (token) {
        // Trim any whitespace that might have been accidentally saved
        const cleanedToken = token.trim();
        if (cleanedToken.length > 0) {
          return cleanedToken;
        }
      }
      
      // If not found, try alternative keys (for debugging and recovery)
      const alternativeKeys = ['token', 'access_token', 'auth_token', 'userToken'];
      for (const key of alternativeKeys) {
        token = await AsyncStorage.getItem(key);
        if (token && token.trim().length > 0) {
          console.warn(`Token found in alternative key: ${key}`);
          // Also save it to the primary key for consistency
          await AsyncStorage.setItem('authToken', token.trim());
          return token.trim();
        }
      }
      
      // Diagnostic: Log all AsyncStorage keys to help debug
      try {
        const allKeys = await AsyncStorage.getAllKeys();
        console.log('=== AsyncStorage Diagnostic ===');
        console.log('All keys in storage:', allKeys);
        const authKeys = allKeys.filter(key => 
          key.toLowerCase().includes('auth') || 
          key.toLowerCase().includes('token') ||
          key.toLowerCase().includes('user')
        );
        if (authKeys.length > 0) {
          console.log('Auth-related keys found:', authKeys);
          for (const key of authKeys) {
            const value = await AsyncStorage.getItem(key);
            console.log(`  ${key}: ${value ? (value.length > 50 ? value.substring(0, 50) + '...' : value) : 'null'}`);
          }
        } else {
          console.log('No auth-related keys found in storage');
        }
      } catch (diagError) {
        console.error('Error in diagnostic:', diagError);
      }
      
      return null;
    } catch (error) {
      console.error('Error getting token:', error);
      return null;
    }
  }

  /**
   * Save auth token to storage
   */
  async saveToken(token) {
    try {
      if (!token) {
        console.error('Cannot save empty token');
        return;
      }
      const cleanToken = token.trim();
      await AsyncStorage.setItem('authToken', cleanToken);
      console.log('Token saved to AsyncStorage with key: authToken');
      
      // Verify it was saved
      const saved = await AsyncStorage.getItem('authToken');
      if (saved === cleanToken) {
        console.log('✓ Token save verified');
      } else {
        console.error('✗ Token save verification failed!');
      }
    } catch (error) {
      console.error('Error saving token to AsyncStorage:', error);
    }
  }

  /**
   * Remove auth token from storage
   */
  async removeToken() {
    try {
      await AsyncStorage.removeItem('authToken');
    } catch (error) {
      console.error('Error removing token:', error);
    }
  }

  /**
   * Make API request
   */
  async request(endpoint, options = {}) {
    const token = await this.getToken();
    
    const headers = {
      'Content-Type': 'application/json',
      'Accept': 'application/json',
      ...options.headers,
    };

    // Add authorization header if token exists
    if (token) {
      headers['Authorization'] = `Bearer ${token}`;
    }

    const config = {
      ...options,
      headers,
    };

    try {
      const response = await fetch(`${BASE_URL}${endpoint}`, config);
      
      // Parse response
      const data = await response.json();
      
      // Handle non-2xx responses
      if (!response.ok) {
        // Extract error message from response
        const errorMessage = data.message || 
                            data.error || 
                            (data.errors ? JSON.stringify(data.errors) : null) ||
                            `Request failed with status ${response.status}`;
        
        return {
          success: false,
          error: errorMessage,
          status: response.status,
          data: data,
        };
      }

      return {
        success: true,
        data: data,
        status: response.status,
      };
    } catch (error) {
      console.error('API Request Error:', error);
      return {
        success: false,
        error: error.message || 'Network error. Please check your connection.',
      };
    }
  }

  /**
   * Register a new user
   */
  async register(userData) {
    const response = await this.request('/api/register', {
      method: 'POST',
      body: JSON.stringify({
        name: userData.name,
        email: userData.email,
        phone: userData.phone,
        gender: userData.gender,
        date_of_birth: userData.date_of_birth,
        password: userData.password,
        password_confirmation: userData.password_confirmation,
      }),
    });

    // Save token if provided (check multiple possible field names)
    if (response.success && response.data) {
      const token = this.extractTokenFromPayload(response.data);
      
      if (token) {
        // Trim token before saving to avoid whitespace issues
        const cleanToken = token.trim();
        await this.saveToken(cleanToken);
        console.log('Token saved after registration:', cleanToken.substring(0, 20) + '...');
      }
    }

    return response;
  }

  /**
   * Login user
   */
  async login(email, password) {
    const response = await this.request('/api/login', {
      method: 'POST',
      body: JSON.stringify({
        email,
        password,
      }),
    });

    // Save token if provided (check multiple possible field names)
    if (response.success) {
      const token =
        this.extractTokenFromPayload(response.data) ??
        this.extractTokenFromPayload(response);
      
      if (token) {
        // Trim token before saving to avoid whitespace issues
        const cleanToken = token.trim();
        await this.saveToken(cleanToken);
        console.log('=== API Service: Token saved after login ===');
        console.log('Token length:', cleanToken.length);
        console.log('Token preview:', cleanToken.substring(0, 30) + '...');
        
        // Verify it was saved
        const verifyToken = await this.getToken();
        if (verifyToken && verifyToken === cleanToken) {
          console.log('✓ Token verified in AsyncStorage');
        } else {
          console.error('✗ ERROR: Token verification failed!');
        }
      } else {
        console.warn('No token found in login response. Response structure:', JSON.stringify(response.data || response, null, 2));
      }
    }

    return response;
  }

  /**
   * Logout user
   */
  async logout() {
    const response = await this.request('/api/logout', {
      method: 'POST',
    });

    // Remove token regardless of API response
    await this.removeToken();
    await AsyncStorage.removeItem('userData');

    return response;
  }

  /**
   * Driver Registration - Upload with FormData
   */
  async driverRegistration(formData) {
    const token = await this.getToken();
    
    if (!token) {
      console.error('No authentication token found');
      return {
        success: false,
        error: 'Session expired. Please login again.',
        status: 401,
      };
    }
    
    // Trim token to remove any whitespace
    const cleanToken = token.trim();
    
    const headers = {
      'Accept': 'application/json',
      'Authorization': `Bearer ${cleanToken}`,
    };

    try {
      console.log('=== Driver Registration Debug ===');
      console.log('Token exists:', !!cleanToken);
      console.log('Token length:', cleanToken.length);
      console.log('Token preview:', cleanToken.substring(0, 20) + '...');
      console.log('Authorization header:', `Bearer ${cleanToken.substring(0, 20)}...`);
      console.log('URL:', `${BASE_URL}/api/driver-registration`);
      
      console.log('Making request with headers:', {
        'Accept': headers['Accept'],
        'Authorization': headers['Authorization'] ? `${headers['Authorization'].substring(0, 30)}...` : 'Not set'
      });
      
      const response = await fetch(`${BASE_URL}/api/driver-registration`, {
        method: 'POST',
        headers: headers,
        body: formData, // FormData object - don't set Content-Type, let browser set it with boundary
      });

      console.log('Response status:', response.status);
      console.log('Response headers:', Object.fromEntries(response.headers.entries()));

      // Parse response - handle empty response
      let data;
      const contentType = response.headers.get('content-type');
      
      if (contentType && contentType.includes('application/json')) {
        try {
          data = await response.json();
        } catch (parseError) {
          console.error('Error parsing JSON response:', parseError);
          data = { message: 'Invalid response from server' };
        }
      } else {
        const text = await response.text();
        console.log('Non-JSON response:', text);
        data = { message: text || 'Server error occurred' };
      }

      // Handle non-2xx responses
      if (!response.ok) {
        console.error('Driver registration failed:', {
          status: response.status,
          statusText: response.statusText,
          data: data,
          tokenExists: !!cleanToken,
          tokenLength: cleanToken ? cleanToken.length : 0,
        });
        
        // Extract error message from response
        let errorMessage = 'Registration failed. Please try again.';
        
        if (response.status === 401 || response.status === 403) {
          // Check if it's a session/token expiration issue
          const errorText = data.message || data.error || '';
          if (errorText.toLowerCase().includes('session') || 
              errorText.toLowerCase().includes('expired') ||
              errorText.toLowerCase().includes('token') ||
              errorText.toLowerCase().includes('unauthorized') ||
              errorText.toLowerCase().includes('authenticate')) {
            errorMessage = 'Your session has expired. Please logout and login again to refresh your session.';
            // Clear the invalid token so user can login fresh
            console.warn('Clearing invalid/expired token from storage');
            await this.removeToken();
          } else {
            errorMessage = 'Authentication failed. Please login again.';
          }
        } else if (data.message) {
          errorMessage = data.message;
        } else if (data.error) {
          errorMessage = data.error;
        } else if (data.errors) {
          // Handle validation errors
          if (typeof data.errors === 'object') {
            const errorMessages = Object.entries(data.errors)
              .map(([key, value]) => `${key}: ${Array.isArray(value) ? value.join(', ') : value}`)
              .join('\n');
            errorMessage = errorMessages || errorMessage;
          } else {
            errorMessage = JSON.stringify(data.errors);
          }
        }
        
        return {
          success: false,
          error: errorMessage,
          status: response.status,
          data: data,
        };
      }

      console.log('Driver registration successful:', data);
      return {
        success: true,
        data: data,
        status: response.status,
      };
    } catch (error) {
      console.error('Driver Registration API Error:', error);
      return {
        success: false,
        error: error.message || 'Network error. Please check your connection.',
      };
    }
  }

  /**
   * Fetch authenticated user profile from API (tries multiple common endpoints)
   */
  async fetchAuthenticatedUser() {
    const endpoints = ['/api/user', '/api/profile', '/api/me', '/api/auth/user', '/api/current-user'];

    for (const endpoint of endpoints) {
      try {
        const response = await this.request(endpoint, {
          method: 'GET',
        });

        if (response.success && response.data && Object.keys(response.data).length > 0) {
          return {
            success: true,
            data: response.data,
            endpoint,
          };
        }
      } catch (error) {
        console.warn(`fetchAuthenticatedUser error for ${endpoint}:`, error);
      }
    }

    return {
      success: false,
      error: 'Unable to fetch authenticated user profile from known endpoints.',
    };
  }
}

// Export singleton instance
export default new ApiService();

