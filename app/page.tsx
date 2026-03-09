'use client';

import { useStore } from '@/lib/store';
import StatsCard from '@/components/StatsCard';
import AnimalCard from '@/components/AnimalCard';
import EventCard from '@/components/EventCard';
import Link from 'next/link';

export default function Home() {
  const { state } = useStore();

  const totSmarriti = state.animals.filter((a) => a.stato === 'smarrito').length;
  const totRitrovati = state.animals.filter((a) => a.stato === 'ritrovato').length;
  const totEventi = state.events.length;
  const totSegnalazioni = state.animals.length;

  const ultimiSmarriti = state.animals
    .filter((a) => a.stato === 'smarrito')
    .slice(0, 4);

  const prossimiEventi = state.events.slice(0, 3);

  return (
    <div className="max-w-6xl mx-auto px-4 py-8">
      {/* Hero */}
      <div className="text-center mb-10">
        <h1 className="text-4xl font-bold text-gray-900 mb-3">
          🐾 PetFinder Italia
        </h1>
        <p className="text-lg text-gray-600 max-w-2xl mx-auto">
          Aiutiamo a ritrovare cani, gatti e cavalli smarriti in tutta Italia.
          Segnala, cerca, ritrova.
        </p>
        <div className="flex justify-center gap-3 mt-6">
          <Link
            href="/nuova-segnalazione"
            className="bg-amber-500 hover:bg-amber-600 text-white font-semibold px-6 py-3 rounded-lg transition-colors shadow-sm"
          >
            ➕ Segnala smarrimento
          </Link>
          <Link
            href="/segnalazioni"
            className="bg-white hover:bg-gray-50 text-gray-700 font-semibold px-6 py-3 rounded-lg border border-gray-300 transition-colors"
          >
            🔍 Cerca animale
          </Link>
        </div>
      </div>

      {/* Statistiche */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-10">
        <StatsCard icon="📋" value={totSegnalazioni} label="Segnalazioni totali" />
        <StatsCard icon="🔴" value={totSmarriti} label="Ancora smarriti" color="bg-red-50" />
        <StatsCard icon="✅" value={totRitrovati} label="Ritrovati" color="bg-green-50" />
        <StatsCard icon="📅" value={totEventi} label="Eventi in programma" color="bg-blue-50" />
      </div>

      {/* Ultimi smarriti */}
      <section className="mb-10">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-2xl font-bold text-gray-900">🆘 Ultimi smarrimenti</h2>
          <Link href="/segnalazioni" className="text-amber-600 hover:text-amber-700 text-sm font-medium">
            Vedi tutti →
          </Link>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {ultimiSmarriti.map((animal) => (
            <AnimalCard key={animal.id} animal={animal} />
          ))}
        </div>
        {ultimiSmarriti.length === 0 && (
          <p className="text-center text-gray-500 py-8">Nessun animale smarrito al momento 🎉</p>
        )}
      </section>

      {/* Prossimi eventi */}
      <section>
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-2xl font-bold text-gray-900">📅 Prossimi eventi</h2>
          <Link href="/eventi" className="text-amber-600 hover:text-amber-700 text-sm font-medium">
            Vedi tutti →
          </Link>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {prossimiEventi.map((event) => (
            <EventCard key={event.id} event={event} />
          ))}
        </div>
      </section>
    </div>
  );
}
