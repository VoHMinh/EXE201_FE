export const ACCESS_TOKEN_KEY = "lastbite.accessToken";

export function getStoredAccessToken() {
  if (typeof window === "undefined") return "";
  return window.localStorage.getItem(ACCESS_TOKEN_KEY) ?? "";
}

export function setStoredAccessToken(token: string) {
  if (typeof window === "undefined") return;
  window.localStorage.setItem(ACCESS_TOKEN_KEY, token);
}

export function clearStoredAccessToken() {
  if (typeof window === "undefined") return;
  window.localStorage.removeItem(ACCESS_TOKEN_KEY);
}

export function redirectPathForRole(role: string) {
  if (role === "MERCHANT_OWNER") return "/merchant";
  if (role === "MANAGER" || role === "STAFF") return "/store-workspace";
  if (role === "ADMIN") return "/admin/stores";
  return "/customer";
}
