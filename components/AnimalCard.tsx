import Link from 'next/link';
import { Animal } from '@/lib/types';
import StatusBadge from './StatusBadge';

interface AnimalCardProps {
  animal: Animal;
}

export default function AnimalCard({ animal }: AnimalCardProps) {
  return (
    <Link href={`/segnalazioni/${animal.id}`} className="block group">
      <div className="bg-white rounded-xl border border-gray-200 overflow-hidden shadow-sm hover:shadow-md transition-shadow">
        <div className="relative h-48 overflow-hidden">
          <img
            src={animal.foto}
            alt={animal.nome}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
          />
          <div className="absolute top-3 right-3">
            <StatusBadge stato={animal.stato} />
          </div>
        </div>
        <div className="p-4">
          <div className="flex items-center justify-between mb-1">
            <h3 className="font-bold text-lg text-gray-900">{animal.nome}</h3>
            <span className="text-xs text-gray-500 capitalize bg-gray-100 px-2 py-0.5 rounded-full">
              {animal.tipo === 'cane' ? '🐕 Cane' : animal.tipo === 'gatto' ? '🐈 Gatto' : '🐴 Cavallo'}
            </span>
          </div>
          <p className="text-sm text-gray-500 mb-2">{animal.razza}</p>
          <div className="flex items-center gap-1 text-sm text-gray-600">
            <span>📍</span>
            <span>{animal.zona}</span>
          </div>
          <div className="flex items-center gap-1 text-xs text-gray-400 mt-1">
            <span>📅</span>
            <span>Smarrito il {new Date(animal.dataSmarrimento).toLocaleDateString('it-IT')}</span>
          </div>
        </div>
      </div>
    </Link>
  );
}
