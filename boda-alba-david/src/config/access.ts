/**
 * Configuración del acceso a la web.
 *
 * Aquí se guarda el SHA-256 de la contraseña (no la contraseña en claro). La comparación ignora
 * mayúsculas y espacios en los extremos. Para cambiarla:
 *
 *   node scripts/hash-password.mjs "nueva contraseña"
 *
 * y pega el resultado en ACCESS_PASSWORD_HASH. Al cambiarla, las sesiones guardadas dejan de valer.
 *
 * Aviso: es un control del lado del cliente; sirve para que la web no sea de acceso libre, no como
 * seguridad fuerte (el hash viaja en el código de la página).
 *
 * Contraseña actual por defecto: AYD2027!
 */
export const ACCESS_PASSWORD_HASH = "7e266f1a0c275968506a5e891b3db8e63c9edb5341e7bf8eb4dc01a521c07c6d";

export const ACCESS_STORAGE_KEY = "wedding-access";
