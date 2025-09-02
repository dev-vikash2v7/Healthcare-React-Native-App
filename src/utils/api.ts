// API utility for making HTTP requests
import {BASE_URL} from '@env';
// console.log(BASE_URL);
// const BASE_URL = process.env.BASE_URL;

interface ApiResponse<T = any> {
  success: boolean;
  data?: T;
  message?: string;
  token?: string;
  user?: any;
}

class Api {
  static async post<T = any>(url: string, body: any, headers?: Record<string, string>): Promise<ApiResponse<T>> {
    try {
      console.log(`${BASE_URL}${url}`);

      const response = await fetch(`${BASE_URL}${url}`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          ...headers,
        },
        body: JSON.stringify(body),
      });

      console.log(response)
      const data = await response.json();
      console.log(data);


      return data;


    } catch (error) {
      console.error('API Error:', error);
      return {
        success: false,
        message: 'Network error',
      };
    }
  }

  static async get<T = any>(url: string, headers?: Record<string, string>): Promise<ApiResponse<T>> {
    try {
      const response = await fetch(`${BASE_URL}${url}`, {
        method: 'GET',
        headers: {
          'Content-Type': 'application/json',
          ...headers,
        },
      });

      const data = await response.json();
      return data;
    } catch (error) {
      console.error('API Error:', error);
      return {
        success: false,
        message: 'Network error',
      };
    }
  }

  static async put<T = any>(url: string, body: any, headers?: Record<string, string>): Promise<ApiResponse<T>> {
    try {
      const response = await fetch(`${BASE_URL}${url}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          ...headers,
        },
        body: JSON.stringify(body),
      });

      const data = await response.json();
      return data;
    } catch (error) {
      console.error('API Error:', error);
      return {
        success: false,
        message: 'Network error',
      };
    }
  }

  static async delete<T = any>(url: string, headers?: Record<string, string>): Promise<ApiResponse<T>> {
    try {
      const response = await fetch(`${BASE_URL}${url}`, {
        method: 'DELETE',
        headers: {
          'Content-Type': 'application/json',
          ...headers,
        },
      });

      const data = await response.json();
      return data;
    } catch (error) {
      console.error('API Error:', error);
      return {
        success: false,
        message: 'Network error',
      };
    }
  }
}

export default Api;
