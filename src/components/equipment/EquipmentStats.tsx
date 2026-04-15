import { Equipment } from '@/types';

interface EquipmentStatsProps {
  equipment: Equipment[];
}

export function EquipmentStats({ equipment }: EquipmentStatsProps) {
  const total = equipment.length;
  const available = equipment.filter((e) => e.status === 'available').length;
  const assigned = equipment.filter((e) => e.status === 'assigned').length;
  const maintenance = equipment.filter((e) => e.status === 'maintenance').length;

  const stats = [
    {
      label: 'Total equipos',
      value: total,
      icon: '📦',
      color: 'bg-gray-100 text-gray-700',
      ring: 'ring-gray-200',
    },
    {
      label: 'Disponibles',
      value: available,
      icon: '✅',
      color: 'bg-emerald-50 text-emerald-700',
      ring: 'ring-emerald-200',
    },
    {
      label: 'Asignados',
      value: assigned,
      icon: '👤',
      color: 'bg-blue-50 text-blue-700',
      ring: 'ring-blue-200',
    },
    {
      label: 'Mantenimiento',
      value: maintenance,
      icon: '🔧',
      color: 'bg-amber-50 text-amber-700',
      ring: 'ring-amber-200',
    },
  ];

  return (
    <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
      {stats.map((s) => (
        <div
          key={s.label}
          className={`flex items-center gap-3 rounded-xl p-4 ring-1 ${s.color} ${s.ring}`}
        >
          <span className="text-2xl" aria-hidden="true">
            {s.icon}
          </span>
          <div>
            <p className="text-2xl font-bold leading-none">{s.value}</p>
            <p className="mt-0.5 text-xs font-medium opacity-80">{s.label}</p>
          </div>
        </div>
      ))}
    </div>
  );
}
