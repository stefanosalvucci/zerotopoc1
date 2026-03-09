import { AnimalStatus } from '@/lib/types';

interface StatusBadgeProps {
  stato: AnimalStatus;
  size?: 'sm' | 'md';
}

export default function StatusBadge({ stato, size = 'sm' }: StatusBadgeProps) {
  const base = 'inline-flex items-center font-semibold rounded-full';
  const sizeClass = size === 'sm' ? 'px-2.5 py-0.5 text-xs' : 'px-3 py-1 text-sm';
  const colorClass =
    stato === 'smarrito'
      ? 'bg-red-100 text-red-700'
      : 'bg-green-100 text-green-700';

  return (
    <span className={`${base} ${sizeClass} ${colorClass}`}>
      {stato === 'smarrito' ? '🔴 Smarrito' : '✅ Ritrovato'}
    </span>
  );
}
