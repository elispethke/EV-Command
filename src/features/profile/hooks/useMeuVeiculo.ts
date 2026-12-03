import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { useArmazenamentoConfiguracoes } from '@/features/profile/store/armazenamentoConfiguracoes';
import { FormularioVeiculo, esquemaVeiculo } from '@/features/profile/schemas/esquemasPerfil';

export function useMeuVeiculo() {
  const vehicle = useArmazenamentoConfiguracoes(s => s.vehicle);
  const setVehicle = useArmazenamentoConfiguracoes(s => s.setVehicle);
  const {
    control,
    handleSubmit,
    formState: { errors, isDirty },
  } = useForm<FormularioVeiculo>({ resolver: zodResolver(esquemaVeiculo), defaultValues: { name: vehicle.name, plate: vehicle.plate } });

  const save = handleSubmit(d => setVehicle(d));
  const setChargeLimit = (pct: number) => setVehicle({ chargeLimitPct: pct });

  return { vehicle, control, errors, isDirty, save, setChargeLimit };
}
