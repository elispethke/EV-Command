import { UsuarioAutenticado } from '@/features/authentication/types/autenticacao.tipos';
import { doc, getDoc, getFirestore, serverTimestamp, setDoc, updateDoc } from '@react-native-firebase/firestore';

// users/{uid}: só dados de perfil. Senhas ficam exclusivamente no Firebase Authentication.
export async function salvarPerfilUsuario(user: UsuarioAutenticado, extra: { fullName: string; provider: string }) {
  const ref = doc(getFirestore(), 'users', user.uid);
  const snap = await getDoc(ref);
  if (snap.exists()) {
    await updateDoc(ref, { updatedAt: serverTimestamp() });
    return;
  }
  await setDoc(ref, {
    uid: user.uid,
    fullName: extra.fullName,
    email: user.email ?? '',
    photoURL: user.photoURL ?? null,
    provider: extra.provider,
    createdAt: serverTimestamp(),
    updatedAt: serverTimestamp(),
  });
}
