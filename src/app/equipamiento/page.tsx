import type { Metadata } from 'next';
import { EquipmentProvider } from '@/lib/equipment-store';
import { EquipmentManager } from '@/components/equipment/EquipmentManager';

export const metadata: Metadata = {
  title: 'Gestión de equipamiento · TestAgentsV2',
  description: 'Administra el inventario de equipos y su asignación a empleados.',
};

export default function EquipamientoPage() {
  return (
    <EquipmentProvider>
      <EquipmentManager />
    </EquipmentProvider>
  );
}
