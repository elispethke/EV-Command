import { TranslationKey } from '@/shared/i18n';
import { ChargingStatus } from '@/features/charging/types/charging.types';

export const WIDTH = 260;
export const RING = 216;
export const STROKE = 12;
export const CENTER = WIDTH / 2;
export const RADIUS = (RING - STROKE) / 2 - 14; // margem >= metade do traço do halo (34/2) para ele não ser cortado
export const INNER = RADIUS - STROKE / 2 - 3;
export const CIRCUMFERENCE = 2 * Math.PI * RADIUS;

export const STATUS_KEYS = {
  charging: 'charging.status.charging',
  paused: 'charging.status.paused',
  completed: 'charging.status.completed',
} as const satisfies Record<ChargingStatus, TranslationKey>;
