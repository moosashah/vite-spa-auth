import type { AuthUser } from "@/types/auth";

const ACCESS_TOKEN_KEY = "accessToken";
const REFRESH_TOKEN_KEY = "refreshToken";
const USER_KEY = "authUser";

export const getAccessToken = (): string | null =>
  localStorage.getItem(ACCESS_TOKEN_KEY);

export const setAccessToken = (token: string): void =>
  localStorage.setItem(ACCESS_TOKEN_KEY, token);

export const removeAccessToken = (): void =>
  localStorage.removeItem(ACCESS_TOKEN_KEY);

export const getRefreshToken = (): string | null =>
  localStorage.getItem(REFRESH_TOKEN_KEY);

export const setRefreshToken = (token: string): void =>
  localStorage.setItem(REFRESH_TOKEN_KEY, token);

export const removeRefreshToken = (): void =>
  localStorage.removeItem(REFRESH_TOKEN_KEY);

export const getStoredUser = (): AuthUser | null => {
  const userStr = localStorage.getItem(USER_KEY);
  return userStr ? JSON.parse(userStr) : null;
};

export const setStoredUser = (user: AuthUser): void =>
  localStorage.setItem(USER_KEY, JSON.stringify(user));

export const removeStoredUser = (): void => localStorage.removeItem(USER_KEY);

export const isAuthenticated = (): boolean => !!getAccessToken();

export const validateToken = async (token: string): Promise<boolean> => {
  try {
    if (!token || token.length === 0) return false;

    const parts = token.split(".");
    if (parts.length !== 3) return false;

    const payload = JSON.parse(atob(parts[1]));
    const now = Math.floor(Date.now() / 1000);

    // Basic JWT validation
    if (payload.exp <= now) return false;

    // Verify token signature with public key from auth server
    try {
      const response = await fetch("http://localhost:3001/public-key");
      const publicKey = await response.text();

      // For now, just check if we can get the public key
      // Full JWT signature verification would require a crypto library
      // This is a placeholder for proper signature verification
      if (!publicKey.includes("BEGIN PUBLIC KEY")) {
        return false;
      }
    } catch {
      // If we can't verify the signature, still allow basic validation
      console.warn("Could not verify JWT signature");
    }

    return true;
  } catch {
    return false;
  }
};

export const loginWithCredentials = async (
  username: string,
  password: string,
) => {
  try {
    const response = await fetch("http://localhost:3001/login", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ username, password }),
    });

    if (!response.ok) {
      throw new Error("Login failed");
    }

    const data = await response.json();
    return {
      accessToken: data.accessToken,
      refreshToken: data.refreshToken,
    };
  } catch (error) {
    // console.error('Login error:', error)
    throw error;
  }
};

export const refreshAccessToken = async (
  refreshToken: string,
): Promise<{ accessToken: string; refreshToken?: string }> => {
  try {
    const response = await fetch("http://localhost:3001/refresh", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ refreshToken }),
    });

    if (!response.ok) {
      throw new Error("Token refresh failed");
    }

    const data = await response.json();

    // Store new refresh token if provided
    if (data.refreshToken) {
      setRefreshToken(data.refreshToken);
    }

    return {
      accessToken: data.accessToken,
      refreshToken: data.refreshToken,
    };
  } catch (error) {
    console.error("Token refresh error:", error);
    throw error;
  }
};

export const performLogout = (): void => {
  removeAccessToken();
  removeRefreshToken();
  removeStoredUser();
};

export const checkAndRefreshToken = async (): Promise<boolean> => {
  const token = getAccessToken();
  const refreshToken = getRefreshToken();
  
  if (token && await validateToken(token)) {
    return true;
  }
  
  if (refreshToken) {
    try {
      const result = await refreshAccessToken(refreshToken);
      setAccessToken(result.accessToken);
      return true;
    } catch (error) {
      console.error('Auto refresh failed:', error);
      performLogout();
      return false;
    }
  }
  
  performLogout();
  return false;
};

