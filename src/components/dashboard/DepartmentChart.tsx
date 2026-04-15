import { DepartmentCount } from '@/types/employee';

// Ordered palette — one colour per department slot
const BAR_COLOURS = [
  'bg-blue-500',
  'bg-indigo-500',
  'bg-violet-500',
  'bg-pink-500',
  'bg-orange-500',
  'bg-amber-500',
  'bg-emerald-500',
  'bg-teal-500',
];

const DOT_COLOURS = [
  'bg-blue-500',
  'bg-indigo-500',
  'bg-violet-500',
  'bg-pink-500',
  'bg-orange-500',
  'bg-amber-500',
  'bg-emerald-500',
  'bg-teal-500',
];

interface DepartmentChartProps {
  data: DepartmentCount[];
}

export function DepartmentChart({ data }: DepartmentChartProps) {
  const max = data[0]?.count ?? 1;

  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6 h-full">
      <h2 className="text-base font-semibold text-gray-900 mb-5">
        Distribución por departamento
      </h2>

      <div className="space-y-3">
        {data.map((item, idx) => (
          <div key={item.department}>
            <div className="flex items-center justify-between mb-1">
              <div className="flex items-center gap-2 min-w-0">
                <span
                  className={`flex-shrink-0 w-2.5 h-2.5 rounded-full ${DOT_COLOURS[idx % DOT_COLOURS.length]}`}
                />
                <span className="text-sm text-gray-700 truncate">{item.department}</span>
              </div>
              <div className="flex items-center gap-2 ml-3 flex-shrink-0">
                <span className="text-sm font-semibold text-gray-900">{item.count}</span>
                <span className="text-xs text-gray-400 w-9 text-right">{item.percentage}%</span>
              </div>
            </div>
            <div className="h-2 w-full bg-gray-100 rounded-full overflow-hidden">
              <div
                className={`h-full rounded-full ${BAR_COLOURS[idx % BAR_COLOURS.length]} transition-all duration-700`}
                style={{ width: `${(item.count / max) * 100}%` }}
              />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
