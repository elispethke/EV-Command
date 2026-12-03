export const CHARGE_LIMITS = [70, 80, 90, 100];

export const FAQ = [
  { q: 'Why does charging slow down after 80%?', a: 'Batteries accept less power as they fill to protect their cells. Stopping at 80% is usually the fastest way to add range.' },
  { q: 'How is the estimated range calculated?', a: 'From your battery percentage and your recent average consumption. Cold weather and high speed reduce it.' },
  { q: 'Is the vehicle data real?', a: 'This is a portfolio demo: all telemetry is simulated, no real vehicle is connected.' },
];

export const SUPPORT_MAILTO = 'mailto:support@evcommand.app';

export const UNIT_OPTIONS = [{ value: 'km', label: 'Kilometers' }, { value: 'mi', label: 'Miles' }] as const;
export const CURRENCY_OPTIONS = [{ value: 'EUR', label: 'Euro (€)' }, { value: 'USD', label: 'Dollar ($)' }] as const;
