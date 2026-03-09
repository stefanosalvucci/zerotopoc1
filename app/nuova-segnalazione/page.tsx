'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { useStore } from '@/lib/store';
import { Animal, AnimalType } from '@/lib/types';

export default function NuovaSegnalazionePage() {
  const router = useRouter();
  const { dispatch } = useStore();

  const [form, setForm] = useState({
    nome: '',
    tipo: 'cane' as AnimalType,
    razza: '',
    zona: '',
    descrizione: '',
    contatto: '',
    foto: '',
    dataSmarrimento: new Date().toISOString().split('T')[0],
  });

  const [errori, setErrori] = useState<Record<string, string>>({});

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (errori[name]) {
      setErrori((prev) => {
        const next = { ...prev };
        delete next[name];
        return next;
      });
    }
  };

  const validate = () => {
    const newErrors: Record<string, string> = {};
    if (!form.nome.trim()) newErrors.nome = 'Il nome è obbligatorio';
    if (!form.razza.trim()) newErrors.razza = 'La razza è obbligatoria';
    if (!form.zona.trim()) newErrors.zona = 'La zona è obbligatoria';
    if (!form.contatto.trim()) newErrors.contatto = 'Il contatto è obbligatorio';
    if (!form.descrizione.trim()) newErrors.descrizione = 'La descrizione è obbligatoria';
    setErrori(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    const defaultPhotos: Record<string, string> = {
      cane: 'https://images.unsplash.com/photo-1587300003388-59208cc962cb?w=400&h=300&fit=crop',
      gatto: 'https://images.unsplash.com/photo-1574158622682-e40e69881006?w=400&h=300&fit=crop',
      cavallo: 'https://images.unsplash.com/photo-1553284965-83fd3e82fa5a?w=400&h=300&fit=crop',
    };

    const newAnimal: Animal = {
      id: Date.now().toString(),
      nome: form.nome.trim(),
      tipo: form.tipo,
      razza: form.razza.trim(),
      zona: form.zona.trim(),
      descrizione: form.descrizione.trim(),
      contatto: form.contatto.trim(),
      foto: form.foto.trim() || defaultPhotos[form.tipo],
      stato: 'smarrito',
      dataSmarrimento: form.dataSmarrimento,
    };

    dispatch({ type: 'ADD_ANIMAL', payload: newAnimal });
    router.push('/segnalazioni');
  };

  return (
    <div className="max-w-2xl mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold text-gray-900 mb-6">➕ Nuova segnalazione</h1>

      <form onSubmit={handleSubmit} className="bg-white rounded-xl border border-gray-200 p-6 shadow-sm">
        <div className="space-y-5">
          {/* Nome */}
          <div>
            <label htmlFor="nome" className="block text-sm font-medium text-gray-700 mb-1">
              Nome dell&apos;animale *
            </label>
            <input
              type="text"
              id="nome"
              name="nome"
              value={form.nome}
              onChange={handleChange}
              placeholder="Es. Luna, Rocky..."
              className={`w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-amber-400 focus:border-transparent ${errori.nome ? 'border-red-400' : 'border-gray-300'
                }`}
            />
            {errori.nome && <p className="text-red-500 text-xs mt-1">{errori.nome}</p>}
          </div>

          {/* Tipo e Razza */}
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label htmlFor="tipo" className="block text-sm font-medium text-gray-700 mb-1">
                Tipo *
              </label>
              <select
                id="tipo"
                name="tipo"
                value={form.tipo}
                onChange={handleChange}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-amber-400 bg-white"
              >
                <option value="cane">🐕 Cane</option>
                <option value="gatto">🐈 Gatto</option>
                <option value="cavallo">🐴 Cavallo</option>
              </select>
            </div>
            <div>
              <label htmlFor="razza" className="block text-sm font-medium text-gray-700 mb-1">
                Razza *
              </label>
              <input
                type="text"
                id="razza"
                name="razza"
                value={form.razza}
                onChange={handleChange}
                placeholder="Es. Labrador, Europeo..."
                className={`w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-amber-400 focus:border-transparent ${errori.razza ? 'border-red-400' : 'border-gray-300'
                  }`}
              />
              {errori.razza && <p className="text-red-500 text-xs mt-1">{errori.razza}</p>}
            </div>
          </div>

          {/* Zona */}
          <div>
            <label htmlFor="zona" className="block text-sm font-medium text-gray-700 mb-1">
              Zona di smarrimento *
            </label>
            <input
              type="text"
              id="zona"
              name="zona"
              value={form.zona}
              onChange={handleChange}
              placeholder="Es. Roma - Trastevere"
              className={`w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-amber-400 focus:border-transparent ${errori.zona ? 'border-red-400' : 'border-gray-300'
                }`}
            />
            {errori.zona && <p className="text-red-500 text-xs mt-1">{errori.zona}</p>}
          </div>

          {/* Data smarrimento */}
          <div>
            <label htmlFor="dataSmarrimento" className="block text-sm font-medium text-gray-700 mb-1">
              Data smarrimento
            </label>
            <input
              type="date"
              id="dataSmarrimento"
              name="dataSmarrimento"
              value={form.dataSmarrimento}
              onChange={handleChange}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-amber-400"
            />
          </div>

          {/* Descrizione */}
          <div>
            <label htmlFor="descrizione" className="block text-sm font-medium text-gray-700 mb-1">
              Descrizione *
            </label>
            <textarea
              id="descrizione"
              name="descrizione"
              value={form.descrizione}
              onChange={handleChange}
              rows={4}
              placeholder="Descrivi l'aspetto, il carattere, eventuali segni particolari..."
              className={`w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-amber-400 focus:border-transparent resize-none ${errori.descrizione ? 'border-red-400' : 'border-gray-300'
                }`}
            />
            {errori.descrizione && <p className="text-red-500 text-xs mt-1">{errori.descrizione}</p>}
          </div>

          {/* Contatto */}
          <div>
            <label htmlFor="contatto" className="block text-sm font-medium text-gray-700 mb-1">
              Contatto *
            </label>
            <input
              type="text"
              id="contatto"
              name="contatto"
              value={form.contatto}
              onChange={handleChange}
              placeholder="Es. Mario R. - 333 1234567"
              className={`w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-amber-400 focus:border-transparent ${errori.contatto ? 'border-red-400' : 'border-gray-300'
                }`}
            />
            {errori.contatto && <p className="text-red-500 text-xs mt-1">{errori.contatto}</p>}
          </div>

          {/* URL Foto */}
          <div>
            <label htmlFor="foto" className="block text-sm font-medium text-gray-700 mb-1">
              URL foto (opzionale)
            </label>
            <input
              type="url"
              id="foto"
              name="foto"
              value={form.foto}
              onChange={handleChange}
              placeholder="https://..."
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-amber-400 focus:border-transparent"
            />
            <p className="text-xs text-gray-400 mt-1">Se non inserita, verrà usata una foto predefinita</p>
          </div>

          {/* Submit */}
          <button
            type="submit"
            className="w-full bg-amber-500 hover:bg-amber-600 text-white font-semibold py-3 rounded-lg transition-colors shadow-sm text-lg"
          >
            🐾 Invia segnalazione
          </button>
        </div>
      </form>
    </div>
  );
}
