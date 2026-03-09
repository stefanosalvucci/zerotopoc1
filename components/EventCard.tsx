import Link from 'next/link';
import { PetEvent } from '@/lib/types';

interface EventCardProps {
  event: PetEvent;
}

const categoryColors: Record<string, string> = {
  prevenzione: 'bg-blue-100 text-blue-700',
  formazione: 'bg-purple-100 text-purple-700',
  salute: 'bg-green-100 text-green-700',
  comportamento: 'bg-amber-100 text-amber-700',
};

const categoryIcons: Record<string, string> = {
  prevenzione: '🛡️',
  formazione: '📚',
  salute: '🏥',
  comportamento: '🧠',
};

export default function EventCard({ event }: EventCardProps) {
  const postiDisponibili = event.postiTotali - event.iscritti;
  const quasiPieno = postiDisponibili <= 5;

  return (
    <Link href={`/eventi/${event.id}`} className="block group">
      <div className="bg-white rounded-xl border border-gray-200 overflow-hidden shadow-sm hover:shadow-md transition-shadow">
        <div className="relative h-40 overflow-hidden">
          <img
            src={event.immagine}
            alt={event.titolo}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
          />
          <div className="absolute top-3 right-3">
            <span className={`inline-flex items-center gap-1 px-2.5 py-0.5 text-xs font-semibold rounded-full ${categoryColors[event.categoria]}`}>
              {categoryIcons[event.categoria]} {event.categoria}
            </span>
          </div>
        </div>
        <div className="p-4">
          <h3 className="font-bold text-gray-900 mb-1 line-clamp-2">{event.titolo}</h3>
          <p className="text-sm text-gray-500 mb-3">👨‍🏫 {event.esperto}</p>
          <div className="flex items-center justify-between text-sm">
            <div className="flex items-center gap-1 text-gray-600">
              <span>📅</span>
              <span>{new Date(event.data).toLocaleDateString('it-IT')} • {event.ora}</span>
            </div>
          </div>
          <div className="flex items-center justify-between mt-2">
            <div className="flex items-center gap-1 text-sm text-gray-600">
              <span>📍</span>
              <span className="truncate max-w-[180px]">{event.luogo}</span>
            </div>
            <span className={`text-xs font-medium ${quasiPieno ? 'text-red-600' : 'text-gray-500'}`}>
              {postiDisponibili > 0 ? `${postiDisponibili} posti` : 'Sold out'}
            </span>
          </div>
        </div>
      </div>
    </Link>
  );
}
