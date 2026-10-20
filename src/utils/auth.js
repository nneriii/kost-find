
const AUTH_KEY = "kostfind_user";

export function isLoggedIn() {
  return Boolean(localStorage.getItem(AUTH_KEY));
}

// Akan dipakai nanti setelah autentikasi sungguhan tersedia.
export function getCurrentUser() {
  try {
    const user = localStorage.getItem(AUTH_KEY);
    return user ? JSON.parse(user) : null;
  } catch {
    return null;
  }
}
