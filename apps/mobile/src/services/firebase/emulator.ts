import { connectAuthEmulator, getAuth } from '@react-native-firebase/auth';
import { connectFirestoreEmulator, getFirestore } from '@react-native-firebase/firestore';

// Só conecta quando o bundle foi gerado com EV_EMULATOR=1 (testes E2E). Em build normal é um no-op.
// O iOS Simulator enxerga o localhost do Mac, onde rodam os emuladores (auth: 9099, firestore: 8080).
let connected = false;
export function connectEmulatorsIfEnabled() {
  if (connected || process.env.EV_EMULATOR !== '1') return;
  connected = true;
  connectAuthEmulator(getAuth(), 'http://localhost:9099');
  connectFirestoreEmulator(getFirestore(), 'localhost', 8080);
  console.log('FIREBASE_EMULATORS_CONNECTED');
}
