/**
 * Module d'authentification simplifié pour le back office admin.
 *
 * Identifiants en dur (démonstration uniquement).
 * L'état de connexion est stocké dans sessionStorage.
 */

const ADMIN_EMAIL = "admin@eventhq.fr";
const ADMIN_PASSWORD = "admin123";
const AUTH_KEY = "adminAuth";

export function login(email: string, password: string): boolean {
  if (email === ADMIN_EMAIL && password === ADMIN_PASSWORD) {
    if (typeof window !== "undefined") {
      sessionStorage.setItem(AUTH_KEY, "true");
    }
    return true;
  }
  return false;
}

export function logout(): void {
  if (typeof window !== "undefined") {
    sessionStorage.removeItem(AUTH_KEY);
  }
}

export function isAuthenticated(): boolean {
  if (typeof window === "undefined") return false;
  return sessionStorage.getItem(AUTH_KEY) === "true";
}
