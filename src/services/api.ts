import { Platform } from 'react-native';
import Constants from 'expo-constants';

const getBackendUrl = () => {
  if (process.env.EXPO_PUBLIC_API_URL) {
    return process.env.EXPO_PUBLIC_API_URL;
  }
  
  // Dynamically extract the IP address of the machine running Expo CLI Metro server
  const hostUri = Constants.expoConfig?.hostUri || (Constants as any).experienceUrl || '';
  if (hostUri) {
    const hostIp = hostUri.split(':')[0];
    if (hostIp && hostIp !== 'localhost' && hostIp !== '127.0.0.1') {
      return `http://${hostIp}:8000`;
    }
  }

  if (Platform.OS === 'android') {
    return 'http://10.0.2.2:8000';
  }

  // Fallback to active host LAN IP address
  return 'http://192.168.10.228:8000';
};

export const API_BASE_URL = getBackendUrl();
console.log('[API] Target API_BASE_URL:', API_BASE_URL);

// --- In-Memory Token Store (no extra dependencies) ---
let _accessToken: string | null = null;
let _refreshToken: string | null = null;

export async function getStoredToken(): Promise<string | null> {
  return _accessToken;
}

export async function getStoredRefreshToken(): Promise<string | null> {
  return _refreshToken;
}

export async function storeTokens(accessToken: string, refreshToken: string) {
  _accessToken = accessToken;
  _refreshToken = refreshToken;
}

export async function clearTokens() {
  _accessToken = null;
  _refreshToken = null;
}

// --- Types ---
export interface TokenResponse {
  access_token: string;
  refresh_token: string;
  token_type: string;
}

export interface UserResponse {
  id: string;
  email: string;
  auth_provider?: string;
}

export interface HealthDataPayload {
  blood_sugar?: number | null;
  sleep_duration_hours: number;
  sleep_quality: 'Poor' | 'Fair' | 'Good' | 'Excellent';
  heart_rate: number;
}

export interface PlannedAction {
  action_id: string;
  type: string;
  title: string;
  duration_minutes: number;
  reason: string;
  suggested_start_time: string;
}

export interface SkippedAction {
  type: string;
  reason: string;
}

export interface RecommendationResponse {
  date: string;
  health_summary: string;
  recommendations: PlannedAction[];
  skipped_interventions: SkippedAction[];
}

export interface SuccessResponse {
  status: string;
  message: string;
}

// --- API Client ---
class ApiError extends Error {
  status: number;
  constructor(message: string, status: number) {
    super(message);
    this.status = status;
    this.name = 'ApiError';
  }
}

async function apiFetch<T>(
  endpoint: string,
  options: RequestInit = {},
  authenticate = true
): Promise<T> {
  const headers: Record<string, string> = {
    'Content-Type': 'application/json',
    ...(options.headers as Record<string, string>),
  };

  if (authenticate) {
    const token = await getStoredToken();
    if (token) {
      headers['Authorization'] = `Bearer ${token}`;
    }
  }

  const response = await fetch(`${API_BASE_URL}${endpoint}`, {
    ...options,
    headers,
  });

  if (response.status === 401 && authenticate) {
    // Try to refresh token
    const refreshed = await tryRefreshToken();
    if (refreshed) {
      const newToken = await getStoredToken();
      headers['Authorization'] = `Bearer ${newToken}`;
      const retryResponse = await fetch(`${API_BASE_URL}${endpoint}`, {
        ...options,
        headers,
      });
      if (!retryResponse.ok) {
        const errorData = await retryResponse.json().catch(() => ({}));
        throw new ApiError(errorData.detail || 'Request failed', retryResponse.status);
      }
      return retryResponse.json();
    }
    throw new ApiError('Session expired. Please log in again.', 401);
  }

  if (!response.ok) {
    const errorData = await response.json().catch(() => ({}));
    throw new ApiError(errorData.detail || `Request failed with status ${response.status}`, response.status);
  }

  return response.json();
}

async function tryRefreshToken(): Promise<boolean> {
  const refreshToken = await getStoredRefreshToken();
  if (!refreshToken) return false;

  try {
    const response = await fetch(
      `${API_BASE_URL}/api/v1/auth/refresh?refresh_token=${encodeURIComponent(refreshToken)}`,
      { method: 'POST', headers: { 'Content-Type': 'application/json' } }
    );
    if (!response.ok) return false;

    const data: TokenResponse = await response.json();
    await storeTokens(data.access_token, data.refresh_token);
    return true;
  } catch {
    return false;
  }
}

// --- Auth API ---
export async function register(email: string, password: string): Promise<UserResponse> {
  return apiFetch<UserResponse>(
    '/api/v1/auth/register',
    {
      method: 'POST',
      body: JSON.stringify({ email, password }),
    },
    false
  );
}

export async function login(email: string, password: string): Promise<TokenResponse> {
  // The login endpoint expects form data (OAuth2PasswordRequestForm)
  const formData = new URLSearchParams();
  formData.append('username', email);
  formData.append('password', password);

  const response = await fetch(`${API_BASE_URL}/api/v1/auth/login`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
    body: formData.toString(),
  });

  if (!response.ok) {
    const errorData = await response.json().catch(() => ({}));
    throw new ApiError(errorData.detail || 'Login failed', response.status);
  }

  const data: TokenResponse = await response.json();
  await storeTokens(data.access_token, data.refresh_token);
  return data;
}

export async function getMe(): Promise<UserResponse> {
  return apiFetch<UserResponse>('/api/v1/auth/me');
}

export async function logout() {
  await clearTokens();
}

// --- Health Sync API ---
export async function syncHealthData(payload: HealthDataPayload): Promise<SuccessResponse> {
  return apiFetch<SuccessResponse>('/api/v1/sync/health', {
    method: 'POST',
    body: JSON.stringify(payload),
  });
}

export async function syncCalendar(): Promise<SuccessResponse> {
  return apiFetch<SuccessResponse>('/api/v1/sync/calendar', {
    method: 'POST',
    body: JSON.stringify({}),
  });
}

// --- Planner API ---
export async function generateRecommendations(
  currentState: Record<string, any>
): Promise<RecommendationResponse> {
  return apiFetch<RecommendationResponse>('/api/v1/planner/generate-recommendation', {
    method: 'POST',
    body: JSON.stringify({ current_state: currentState }),
  });
}

export async function acceptAction(
  actionId: string,
  recommendation: Record<string, any>
): Promise<SuccessResponse> {
  return apiFetch<SuccessResponse>('/api/v1/planner/accept-action', {
    method: 'POST',
    body: JSON.stringify({
      action_id: actionId,
      recommendation,
    }),
  });
}
