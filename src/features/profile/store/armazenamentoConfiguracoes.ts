import { create } from 'zustand';

// Estado de preferências do usuário (client state → Zustand). Nesta fase fica em memória;
// a persistência (AsyncStorage/API FastAPI) entra no milestone de backend.
export interface EstadoConfiguracoes {
  vehicle: { name: string; model: string; plate: string; chargeLimitPct: number };
  notifications: { charging: boolean; trips: boolean; alerts: boolean; promos: boolean };
  prefs: { units: 'km' | 'mi'; currency: 'EUR' | 'USD'; reduceMotion: boolean };
  security: { biometric: boolean; twoFactor: boolean; pin: string | null };
  setVehicle: (v: Partial<EstadoConfiguracoes['vehicle']>) => void;
  setNotification: (k: keyof EstadoConfiguracoes['notifications'], v: boolean) => void;
  setPref: <K extends keyof EstadoConfiguracoes['prefs']>(k: K, v: EstadoConfiguracoes['prefs'][K]) => void;
  setSecurity: <K extends keyof EstadoConfiguracoes['security']>(k: K, v: EstadoConfiguracoes['security'][K]) => void;
}

export const useArmazenamentoConfiguracoes = create<EstadoConfiguracoes>(set => ({
  vehicle: { name: 'My EV', model: 'Aurora GT Long Range', plate: 'AB-12-CD', chargeLimitPct: 90 },
  notifications: { charging: true, trips: true, alerts: true, promos: false },
  prefs: { units: 'km', currency: 'EUR', reduceMotion: false },
  security: { biometric: true, twoFactor: false, pin: null },
  setVehicle: v => set(s => ({ vehicle: { ...s.vehicle, ...v } })),
  setNotification: (k, v) => set(s => ({ notifications: { ...s.notifications, [k]: v } })),
  setPref: (k, v) => set(s => ({ prefs: { ...s.prefs, [k]: v } })),
  setSecurity: (k, v) => set(s => ({ security: { ...s.security, [k]: v } })),
}));
