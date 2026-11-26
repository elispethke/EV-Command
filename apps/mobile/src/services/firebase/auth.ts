import {
  GoogleAuthProvider, User, createUserWithEmailAndPassword, getAuth, onAuthStateChanged, sendPasswordResetEmail,
  signInWithCredential, signInWithEmailAndPassword, signOut as fbSignOut, updateProfile,
} from '@react-native-firebase/auth';
import { GoogleSignin } from '@react-native-google-signin/google-signin';
import { upsertUserProfile } from './firestore';

export type AuthUser = User;

// No iOS o Google Sign-In lê CLIENT_ID do GoogleService-Info.plist automaticamente.
let googleConfigured = false;
function ensureGoogle() {
  if (!googleConfigured) { GoogleSignin.configure({}); googleConfigured = true; }
}

export const onAuthChanged = (cb: (u: AuthUser | null) => void) => onAuthStateChanged(getAuth(), cb);

export async function signUpWithEmail(fullName: string, email: string, password: string) {
  const cred = await createUserWithEmailAndPassword(getAuth(), email.trim(), password);
  await updateProfile(cred.user, { displayName: fullName.trim() });
  await upsertUserProfile(cred.user, { fullName: fullName.trim(), provider: 'password' });
  return cred.user;
}

export async function signInWithEmail(email: string, password: string) {
  const cred = await signInWithEmailAndPassword(getAuth(), email.trim(), password);
  return cred.user;
}

export async function signInWithGoogle() {
  ensureGoogle();
  const res = await GoogleSignin.signIn();
  const idToken = res.data?.idToken;
  if (!idToken) throw Object.assign(new Error('cancelled'), { code: 'google/cancelled' });
  const cred = await signInWithCredential(getAuth(), GoogleAuthProvider.credential(idToken));
  await upsertUserProfile(cred.user, { fullName: cred.user.displayName ?? '', provider: 'google.com' });
  return cred.user;
}

export const sendResetEmail = (email: string) => sendPasswordResetEmail(getAuth(), email.trim());

export async function signOut() {
  try { await GoogleSignin.signOut(); } catch { /* sem sessão Google */ }
  await fbSignOut(getAuth());
}

// Traduz códigos do Firebase para mensagens claras (sem revelar se o e-mail existe).
export function authErrorMessage(e: unknown): string {
  const code = (e as { code?: string })?.code ?? '';
  switch (code) {
    case 'auth/invalid-credential':
    case 'auth/wrong-password':
    case 'auth/user-not-found': return 'Incorrect email or password.';
    case 'auth/email-already-in-use': return 'This email is already registered.';
    case 'auth/weak-password': return 'Choose a stronger password.';
    case 'auth/invalid-email': return 'Enter a valid email address.';
    case 'auth/too-many-requests': return 'Too many attempts. Try again later.';
    case 'auth/network-request-failed': return 'No connection. Check your internet.';
    case 'auth/operation-not-allowed': return 'This sign-in method is not enabled.';
    case 'google/cancelled': return 'Sign-in was cancelled.';
    default: return 'Something went wrong. Please try again.';
  }
}
