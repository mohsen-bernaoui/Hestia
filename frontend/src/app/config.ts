export const API_URL: string = import.meta.env.VITE_API_URL || 'http://localhost:3001';

// Third-party sign-in stays hidden until the matching server settings exist.
export const GOOGLE_CLIENT_ID: string = import.meta.env.VITE_GOOGLE_CLIENT_ID || '';
export const GITHUB_SIGN_IN: boolean = import.meta.env.VITE_GITHUB_SIGN_IN === 'true';
