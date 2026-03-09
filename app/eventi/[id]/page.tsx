'use client';

import { useParams } from 'next/navigation';
import { useStore } from '@/lib/store';
import Link from 'next/link';
import { useState } from 'react';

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

export default function DettaglioEventoPage() {
  const { id } = useParams();
  const { state, dispatch } = useStore();
  const [iscritto, setIscritto] = useState(false);

  const event = state.events.find((e) => e.id === id);

  if (!event) {
    return (
      <div className="max-w-6xl mx-auto px-4 py-8 text-center">
        <p className="text-gray-500 text-lg">Evento non trovato</p>
        <Link href="/eventi" className="text-amber-600 hover:text-amber-700 mt-4 inline-block">
          ← Torna agli eventi
        </Link>
      </div>
    );
  }

  const postiDisponibili = event.postiTotali - event.iscritti;
  const percentualeOccupata = Math.round((event.iscritti / event.postiTotali) * 100);

  const handleIscrizione = () => {
    if (postiDisponibili > 0 && !iscritto) {
      dispatch({ type: 'REGISTER_EVENT', payload: { eventId: event.id } });
      setIscritto(true);
    }
  };

  return (
    <div className="max-w-4xl mx-auto px-4 py-8">
      <Link href="/eventi" className="text-amber-600 hover:text-amber-700 text-sm mb-4 inline-block">
        ← Torna agli eventi
      </Link>

      <div className="bg-white rounded-xl border border-gray-200 overflow-hidden shadow-sm">
        <div className="relative h-64 sm:h-80">
          <img
            src={event.immagine}
            alt={event.titolo}
            className="w-full h-full object-cover"
          />
          <div className="absolute top-4 right-4">
            <span className={`inline-flex items-center gap-1 px-3 py-1 text-sm font-semibold rounded-full ${categoryColors[event.categoria]}`}>
              {categoryIcons[event.categoria]} {event.categoria}
            </span>
          </div>
        </div>

        <div className="p-6">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">{event.titolo}</h1>
          <p className="text-gray-500 mb-6">👨‍🏫 {event.esperto}</p>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-6">
            <div className="bg-gray-50 rounded-lg p-4">
              <p className="text-sm text-gray-500 mb-1">📅 Data</p>
              <p className="font-medium text-gray-900">
                {new Date(event.data).toLocaleDateString('it-IT', {
                  weekday: 'long',
                  year: 'numeric',
                  month: 'long',
                  day: 'numeric',
                })}
              </p>
            </div>
            <div className="bg-gray-50 rounded-lg p-4">
              <p className="text-sm text-gray-500 mb-1">🕐 Ora</p>
              <p className="font-medium text-gray-900">{event.ora}</p>
            </div>
            <div className="bg-gray-50 rounded-lg p-4">
              <p className="text-sm text-gray-500 mb-1">📍 Luogo</p>
              <p className="font-medium text-gray-900">{event.luogo}</p>
            </div>
          </div>

          <div className="mb-6">
            <h2 className="text-lg font-semibold text-gray-900 mb-2">Descrizione</h2>
            <p className="text-gray-600 leading-relaxed">{event.descrizione}</p>
          </div>

          {/* Barra posti */}
          <div className="mb-6">
            <div className="flex items-center justify-between text-sm mb-2">
              <span className="text-gray-600">Posti occupati</span>
              <span className="font-medium text-gray-900">{event.iscritti}/{event.postiTotali}</span>
            </div>
            <div className="w-full bg-gray-200 rounded-full h-3">
              <div
                className={`h-3 rounded-full transition-all ${percentualeOccupata > 80 ? 'bg-red-500' : percentualeOccupata > 50 ? 'bg-amber-500' : 'bg-green-500'
                  }`}
                style={{ width: `${percentualeOccupata}%` }}
              />
            </div>
          </div>

          {/* Pulsante iscrizione */}
          {iscritto ? (
            <div className="w-full bg-green-100 text-green-700 font-semibold py-3 rounded-lg text-center text-lg">
              ✅ Iscrizione confermata!
            </div>
          ) : postiDisponibili > 0 ? (
            <button
              onClick={handleIscrizione}
              className="w-full bg-amber-500 hover:bg-amber-600 text-white font-semibold py-3 rounded-lg transition-colors shadow-sm text-lg"
            >
              📝 Iscriviti all&apos;evento ({postiDisponibili} posti rimasti)
            </button>
          ) : (
            <div className="w-full bg-gray-100 text-gray-500 font-semibold py-3 rounded-lg text-center text-lg">
              ❌ Evento al completo
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
