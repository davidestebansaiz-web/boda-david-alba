/** SHA-256 en hexadecimal de la contraseña normalizada (sin espacios en los extremos y en minúsculas). */
export async function hashPassword(password: string): Promise<string> {
  const data = new TextEncoder().encode(password.trim().toLowerCase());
  const digest = await crypto.subtle.digest("SHA-256", data);
  return Array.from(new Uint8Array(digest), (byte) => byte.toString(16).padStart(2, "0")).join("");
}
