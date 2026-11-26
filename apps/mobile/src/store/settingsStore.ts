import { create } from 'zustand';

// Estado de preferências do usuário (client state → Zustand). Nesta fase fica em memória;
// a persistência (AsyncStorage/API FastAPI) entra no milestone de backend.
export interface SettingsState {
  user: { name: string; email: string };
  loggedIn: boolean;
  vehicle: { name: string; model: string; plate: string; chargeLimitPct: number };
  notifications: { charging: boolean; trips: boolean; alerts: boolean; promos: boolean };
  prefs: { units: 'km' | 'mi'; currency: 'EUR' | 'USD'; reduceMotion: boolean };
  security: { biometric: boolean; twoFactor: boolean; pin: string | null };
  setUser: (u: Partial<SettingsState['user']>) => void;
  setVehicle: (v: Partial<SettingsState['vehicle']>) => void;
  setNotification: (k: keyof SettingsState['notifications'], v: boolean) => void;
  setPref: <K extends keyof SettingsState['prefs']>(k: K, v: SettingsState['prefs'][K]) => void;
  setSecurity: <K extends keyof SettingsState['security']>(k: K, v: SettingsState['security'][K]) => void;
  login: (email: string) => void;
  logout: () => void;
}

export const useSettingsStore = create<SettingsState>((set) => ({
  user: { name: 'Elis Demo', email: 'demo@evcommand.app' },
  loggedIn: true,
  vehicle: { name: 'My EV', model: 'Aurora GT Long Range', plate: 'AB-12-CD', chargeLimitPct: 90 },
  notifications: { charging: true, trips: true, alerts: true, promos: false },
  prefs: { units: 'km', currency: 'EUR', reduceMotion: false },
  security: { biometric: true, twoFactor: false, pin: null },
  setUser: (u) => set((s) => ({ user: { ...s.user, ...u } })),
  setVehicle: (v) => set((s) => ({ vehicle: { ...s.vehicle, ...v } })),
  setNotification: (k, v) => set((s) => ({ notifications: { ...s.notifications, [k]: v } })),
  setPref: (k, v) => set((s) => ({ prefs: { ...s.prefs, [k]: v } })),
  setSecurity: (k, v) => set((s) => ({ security: { ...s.security, [k]: v } })),
  login: (email) => set((s) => ({ loggedIn: true, user: { ...s.user, email } })),
  logout: () => set({ loggedIn: false }),
}));
