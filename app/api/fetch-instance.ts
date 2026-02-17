import { SWAPI_BASE_URL } from '../config/constants';

interface FetchOptions extends RequestInit {
  baseUrl?: string;
  ignoreError?: boolean;
}

class FetchInstance {
  private baseUrl: string;

  constructor(baseUrl: string = SWAPI_BASE_URL || '') {
    this.baseUrl = baseUrl;
  }

  async get<T>(url: string, options: FetchOptions = {}): Promise<T> {
    const { baseUrl, ignoreError, ...fetchOptions } = options;
    const fullUrl = baseUrl !== undefined || url.startsWith('http://') || url.startsWith('https://') 
      ? url 
      : `${this.baseUrl}${url}`;

    try {
      const response = await fetch(fullUrl, {
        ...fetchOptions,
        method: 'GET',
        headers: {
          'Content-Type': 'application/json',
          ...fetchOptions.headers,
        },
      });

      if (!response.ok && !ignoreError) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      return await response.json();
    } catch (error) {
      if (ignoreError) {
        return {} as T;
      }
      throw error;
    }
  }

  async post<T>(url: string, data?: unknown, options: FetchOptions = {}): Promise<T> {
    const { baseUrl, ignoreError, ...fetchOptions } = options;
    const fullUrl = baseUrl !== undefined || url.startsWith('http://') || url.startsWith('https://') 
      ? url 
      : `${this.baseUrl}${url}`;

    try {
      const response = await fetch(fullUrl, {
        ...fetchOptions,
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          ...fetchOptions.headers,
        },
        body: data ? JSON.stringify(data) : undefined,
      });

      if (!response.ok && !ignoreError) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      return await response.json();
    } catch (error) {
      if (ignoreError) {
        return {} as T;
      }
      throw error;
    }
  }
}

export const fetchInstance = new FetchInstance();
