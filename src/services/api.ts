import { ApiResponse, User, AnalysisResult, DashboardStats } from '../types';

const API_BASE = (import.meta as any).env?.VITE_API_BASE_URL || '/api';

export function getAuthToken(): string | null {
  return localStorage.getItem('token');
}

export function setAuthToken(token: string): void {
  localStorage.setItem('token', token);
}

export function removeAuthToken(): void {
  localStorage.removeItem('token');
}

async function request<T>(endpoint: string, options: RequestInit = {}): Promise<ApiResponse<T>> {
  const token = getAuthToken();
  const headers: Record<string, string> = {
    ...(options.headers as Record<string, string>),
  };

  if (token) {
    headers['Authorization'] = `Bearer ${token}`;
  }

  if (!(options.body instanceof FormData) && !headers['Content-Type']) {
    headers['Content-Type'] = 'application/json';
  }

  try {
    const response = await fetch(`${API_BASE}${endpoint}`, {
      ...options,
      headers,
    });

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.message || 'API Request failed');
    }

    return data;
  } catch (err: any) {
    throw new Error(err.message || 'Network error');
  }
}

export const api = {
  // Auth
  register: (name: string, email: string, password: string) =>
    request<{ token: string; user: User }>('/auth/register', {
      method: 'POST',
      body: JSON.stringify({ name, email, password }),
    }),

  login: (email: string, password: string) =>
    request<{ token: string; user: User }>('/auth/login', {
      method: 'POST',
      body: JSON.stringify({ email, password }),
    }),

  getMe: () => request<User>('/auth/me'),

  logout: () => request('/auth/logout', { method: 'POST' }),

  // Analysis
  analyzeScreenshot: (file: File) => {
    const formData = new FormData();
    formData.append('image', file);
    return request<AnalysisResult>('/analysis/analyze', {
      method: 'POST',
      body: formData,
    });
  },

  getHistory: () => request<AnalysisResult[]>('/analysis/history'),

  getAnalysisById: (id: string) => request<AnalysisResult>(`/analysis/${id}`),

  deleteAnalysis: (id: string) =>
    request(`/analysis/${id}`, {
      method: 'DELETE',
    }),

  // User Profile
  getProfile: () => request<{ user: User; stats: DashboardStats }>('/users/profile'),

  updateProfile: (name: string) =>
    request<User>('/users/profile', {
      method: 'PUT',
      body: JSON.stringify({ name }),
    }),
};
