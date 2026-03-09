'use client';

import { useParams, useRouter } from 'next/navigation';
import { useStore } from '@/lib/store';
import StatusBadge from '@/components/StatusBadge';
import Link from 'next/link';

export default function DettaglioAnimalePage() {
  const { id } = useParams();
  const router = useRouter();
  const { state, dispatch } = useStore();

  const animal = state.animals.find((a) => a.id === id);

  if (!animal) {
    return (
      <div className="max-w-6xl mx-auto px-4 py-8 text-center">
        <p className="text-gray-500 text-lg">Animale non trovato</p>
        <Link href="/segnalazioni" className="text-amber-600 hover:text-amber-700 mt-4 inline-block">
          ← Torna alle segnalazioni
        </Link>
      </div>
    );
  }

  const handleMarkFound = () => {
    dispatch({ type: 'MARK_FOUND', payload: { id: animal.id } });
  };

  return (
    <div className="max-w-4xl mx-auto px-4 py-8">
      <Link href="/segnalazioni" className="text-amber-600 hover:text-amber-700 text-sm mb-4 inline-block">
        ← Torna alle segnalazioni
      </Link>

      <div className="bg-white rounded-xl border border-gray-200 overflow-hidden shadow-sm">
        <div className="relative h-64 sm:h-80">
          <img
            src={animal.foto}
            alt={animal.nome}
            className="w-full h-full object-cover"
          />
          <div className="absolute top-4 right-4">
            <StatusBadge stato={animal.stato} size="md" />
          </div>
        </div>

        <div className="p-6">
          <div className="flex items-start justify-between mb-4">
            <div>
              <h1 className="text-3xl font-bold text-gray-900 mb-1">{animal.nome}</h1>
              <p className="text-gray-500">
                {animal.tipo === 'cane' ? '🐕 Cane' : animal.tipo === 'gatto' ? '🐈 Gatto' : '🐴 Cavallo'} • {animal.razza}
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-6">
            <div className="bg-gray-50 rounded-lg p-4">
              <p className="text-sm text-gray-500 mb-1">📍 Zona</p>
              <p className="font-medium text-gray-900">{animal.zona}</p>
            </div>
            <div className="bg-gray-50 rounded-lg p-4">
              <p className="text-sm text-gray-500 mb-1">📅 Data smarrimento</p>
              <p className="font-medium text-gray-900">
                {new Date(animal.dataSmarrimento).toLocaleDateString('it-IT', {
                  weekday: 'long',
                  year: 'numeric',
                  month: 'long',
                  day: 'numeric',
                })}
              </p>
            </div>
            <div className="bg-gray-50 rounded-lg p-4">
              <p className="text-sm text-gray-500 mb-1">📞 Contatto</p>
              <p className="font-medium text-gray-900">{animal.contatto}</p>
            </div>
            {animal.dataRitrovamento && (
              <div className="bg-green-50 rounded-lg p-4">
                <p className="text-sm text-green-600 mb-1">✅ Data ritrovamento</p>
                <p className="font-medium text-green-800">
                  {new Date(animal.dataRitrovamento).toLocaleDateString('it-IT', {
                    weekday: 'long',
                    year: 'numeric',
                    month: 'long',
                    day: 'numeric',
                  })}
                </p>
              </div>
            )}
          </div>

          <div className="mb-6">
            <h2 className="text-lg font-semibold text-gray-900 mb-2">Descrizione</h2>
            <p className="text-gray-600 leading-relaxed">{animal.descrizione}</p>
          </div>

          {animal.stato === 'smarrito' && (
            <button
              onClick={handleMarkFound}
              className="w-full bg-green-500 hover:bg-green-600 text-white font-semibold py-3 rounded-lg transition-colors shadow-sm text-lg"
            >
              ✅ Segna come ritrovato
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
