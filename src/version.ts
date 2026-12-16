// The version the app shows in "حول التطبيق". static/build.mjs injects it from
// package.json so it can never lag behind the build; the fallback only covers
// running the sources without that build step.
declare const __APP_VERSION__: string | undefined;

export const APP_VERSION = typeof __APP_VERSION__ === 'string' ? __APP_VERSION__ : '٣٫٦';
