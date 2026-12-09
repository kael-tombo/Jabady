/** PNG sizes the web app manifest lists; Android needs 192 and 512 to offer installation. */
export const MANIFEST_ICON_SIZES = [192, 512] as const;
/** iOS home-screen icon size; Safari ignores SVG for apple-touch-icon. */
export const APPLE_ICON_SIZE = 180;
/** Every size served by /app-icon/<size> (rendered by lib/brand-mark). */
export const APP_ICON_SIZES = [APPLE_ICON_SIZE, ...MANIFEST_ICON_SIZES] as const;
