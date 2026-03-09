interface StatsCardProps {
  icon: string;
  value: number;
  label: string;
  color?: string;
}

export default function StatsCard({ icon, value, label, color = 'bg-white' }: StatsCardProps) {
  return (
    <div className={`${color} rounded-xl border border-gray-200 p-5 shadow-sm`}>
      <div className="flex items-center gap-3">
        <span className="text-3xl">{icon}</span>
        <div>
          <p className="text-2xl font-bold text-gray-900">{value}</p>
          <p className="text-sm text-gray-500">{label}</p>
        </div>
      </div>
    </div>
  );
}
