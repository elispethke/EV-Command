import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { useSettingsStore } from '@/features/profile/store/settingsStore';
import { VehicleForm, vehicleSchema } from '@/features/profile/schemas/profileSchemas';

export function useMyVehicle() {
  const vehicle = useSettingsStore(s => s.vehicle);
  const setVehicle = useSettingsStore(s => s.setVehicle);
  const {
    control,
    handleSubmit,
    formState: { errors, isDirty },
  } = useForm<VehicleForm>({ resolver: zodResolver(vehicleSchema), defaultValues: { name: vehicle.name, plate: vehicle.plate } });

  const save = handleSubmit(d => setVehicle(d));
  const setChargeLimit = (pct: number) => setVehicle({ chargeLimitPct: pct });

  return { vehicle, control, errors, isDirty, save, setChargeLimit };
}
