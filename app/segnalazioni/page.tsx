'use client';

import { useState } from 'react';
import { useStore } from '@/lib/store';
import AnimalCard from '@/components/AnimalCard';
import Link from 'next/link';

export default function SegnalazioniPage() {
  const { state } = useStore();
  const [filtroTipo, setFiltroTipo] = useState<'tutti' | 'cane' | 'gatto' | 'cavallo'>('tutti');
  const [filtroStato, setFiltroStato] = useState<'tutti' | 'smarrito' | 'ritrovato'>('tutti');
  const [ricerca, setRicerca] = useState('');

  const animaliFiltrati = state.animals.filter((a) => {
    if (filtroTipo !== 'tutti' && a.tipo !== filtroTipo) return false;
    if (filtroStato !== 'tutti' && a.stato !== filtroStato) return false;
    if (ricerca) {
      const search = ricerca.toLowerCase();
      return (
        a.nome.toLowerCase().includes(search) ||
        a.razza.toLowerCase().includes(search) ||
        a.zona.toLowerCase().includes(search)
      );
    }
    return true;
  });

  return (
    <div className="max-w-6xl mx-auto px-4 py-8">
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-3xl font-bold text-gray-900">🔍 Segnalazioni</h1>
        <Link
          href="/nuova-segnalazione"
          className="bg-amber-500 hover:bg-amber-600 text-white font-semibold px-4 py-2 rounded-lg transition-colors text-sm"
        >
          ➕ Nuova segnalazione
        </Link>
      </div>

      {/* Filtri */}
      <div className="bg-white rounded-xl border border-gray-200 p-4 mb-6 shadow-sm">
        <div className="flex flex-col sm:flex-row gap-4">
          <div className="flex-1">
            <input
              type="text"
              placeholder="Cerca per nome, razza o zona..."
              value={ricerca}
              onChange={(e) => setRicerca(e.target.value)}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-amber-400 focus:border-transparent"
            />
          </div>
          <div className="flex gap-2">
            <select
              value={filtroTipo}
              onChange={(e) => setFiltroTipo(e.target.value as 'tutti' | 'cane' | 'gatto' | 'cavallo')}
              className="px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-amber-400 bg-white"
            >
              <option value="tutti">🐾 Tutti</option>
              <option value="cane">🐕 Cani</option>
              <option value="gatto">🐈 Gatti</option>
              <option value="cavallo">🐴 Cavalli</option>
            </select>
            <select
              value={filtroStato}
              onChange={(e) => setFiltroStato(e.target.value as 'tutti' | 'smarrito' | 'ritrovato')}
              className="px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-amber-400 bg-white"
            >
              <option value="tutti">📋 Tutti</option>
              <option value="smarrito">🔴 Smarriti</option>
              <option value="ritrovato">✅ Ritrovati</option>
            </select>
          </div>
        </div>
      </div>

      {/* Risultati */}
      <p className="text-sm text-gray-500 mb-4">
        {animaliFiltrati.length} risultat{animaliFiltrati.length === 1 ? 'o' : 'i'}
      </p>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {animaliFiltrati.map((animal) => (
          <AnimalCard key={animal.id} animal={animal} />
        ))}
      </div>

      {animaliFiltrati.length === 0 && (
        <div className="text-center py-12">
          <p className="text-gray-500 text-lg">Nessun risultato trovato</p>
          <p className="text-gray-400 text-sm mt-1">Prova a modificare i filtri di ricerca</p>
        </div>
      )}
    </div>
  );
}
