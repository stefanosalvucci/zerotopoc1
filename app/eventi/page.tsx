'use client';

import { useStore } from '@/lib/store';
import EventCard from '@/components/EventCard';

export default function EventiPage() {
  const { state } = useStore();

  return (
    <div className="max-w-6xl mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold text-gray-900 mb-2">📅 Eventi e Formazione</h1>
      <p className="text-gray-600 mb-6">
        Incontri con esperti del settore pet per imparare a prevenire smarrimenti e prenderti cura del tuo animale.
      </p>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {state.events.map((event) => (
          <EventCard key={event.id} event={event} />
        ))}
      </div>

      {state.events.length === 0 && (
        <div className="text-center py-12">
          <p className="text-gray-500 text-lg">Nessun evento in programma</p>
        </div>
      )}
    </div>
  );
}
