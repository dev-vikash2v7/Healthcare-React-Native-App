import Api from '../utils/api';

// Authentication service using Node.js backend
interface LoginResponse {
  success: boolean;
  token?: string;
  user?: {
    id: string;
    email: string;
    name: string;
    role: string;
  };
  message?: string;
}

interface RegisterResponse {
  success: boolean;
  token?: string;
  user?: {
    id: string;
    email: string;
    name: string;
    role: string;
  };
  message?: string;
}

class AuthService {
  async login(email: string, password: string): Promise<LoginResponse> {
    try {
      const response = await Api.post('/auth/login', { email, password });
      return response;
    } catch (error) {
      console.error('Login error:', error);
      return {
        success: false,
        message: 'Network error',
      };
    }
  }
 

  async register(email: string, password: string, name: string): Promise<RegisterResponse> {
    try {
      const response = await Api.post('/auth/register', { email, password, name });
      return response;
    } catch (error) {
      console.error('Register error:', error);
      return {
        success: false,
        message: 'Network error',
      };
    }
  }

  async validateToken(token: string): Promise<any> {
    try {
      const response = await Api.post('/auth/validate', {}, {
        'Authorization': `Bearer ${token}`
      });
      return response.success ? response.user : null;
    } catch (error) {
      console.error('Token validation error:', error);
      return null;
    }
  }
}

export const authService = new AuthService();
