import {
  User,
  createUserWithEmailAndPassword,
  onAuthStateChanged,
  signInWithEmailAndPassword,
  signOut,
} from 'firebase/auth';
import { FirebaseError } from 'firebase/app';

import { auth } from '../config/firebaseConfig';

export async function loginWithEmail(
  email: string,
  password: string,
): Promise<User> {
  try {
    const credential = await signInWithEmailAndPassword(
      auth,
      email.trim(),
      password,
    );

    return credential.user;
  } catch (error) {
    throw new Error(getAuthErrorMessage(error));
  }
}

export async function registerWithEmail(
  email: string,
  password: string,
): Promise<User> {
  try {
    const credential = await createUserWithEmailAndPassword(
      auth,
      email.trim(),
      password,
    );

    return credential.user;
  } catch (error) {
    throw new Error(getAuthErrorMessage(error));
  }
}

export async function logoutFromFirebase(): Promise<void> {
  try {
    await signOut(auth);
  } catch (error) {
    throw new Error(getAuthErrorMessage(error));
  }
}

export function subscribeToAuthChanges(
  onUserChange: (user: User | null) => void,
): () => void {
  return onAuthStateChanged(auth, onUserChange);
}

function getAuthErrorMessage(error: unknown): string {
  if (!(error instanceof FirebaseError)) {
    return 'Ocurrió un error inesperado con la autenticación.';
  }

  const errorMessages: Record<string, string> = {
    'auth/invalid-email': 'El correo electrónico no tiene un formato válido.',
    'auth/user-disabled': 'La cuenta de usuario se encuentra deshabilitada.',
    'auth/user-not-found': 'No existe una cuenta registrada con este correo.',
    'auth/wrong-password': 'La contraseña ingresada es incorrecta.',
    'auth/invalid-credential': 'Las credenciales ingresadas no son válidas.',
    'auth/email-already-in-use': 'Ya existe una cuenta registrada con este correo.',
    'auth/weak-password': 'La contraseña debe tener al menos 6 caracteres.',
    'auth/missing-password': 'La contraseña es obligatoria.',
    'auth/network-request-failed': 'No se pudo conectar con Firebase. Revisa tu conexión.',
    'auth/too-many-requests': 'Demasiados intentos. Intenta nuevamente más tarde.',
    'auth/operation-not-allowed': 'El proveedor Email/Password no está habilitado en Firebase Authentication.',
    'auth/configuration-not-found': 'No se encontró la configuración de Authentication para este proyecto Firebase.',
    'auth/invalid-api-key': 'La API Key configurada no es válida.',
    'auth/app-not-authorized': 'La aplicación no está autorizada para usar Firebase Authentication.',
  };

  console.log('Firebase Auth error code:', error.code);
  console.log('Firebase Auth error message:', error.message);

  return (
    errorMessages[error.code] ??
    `No se pudo completar la autenticación. Código: ${error.code}`
  );
}