import Link from 'next/link';

export default function Footer() {
  return (
    <footer className="bg-white border-t border-gray-200 mt-16">
      <div className="max-w-6xl mx-auto px-4 py-10">
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-8">
          {/* Brand */}
          <div>
            <Link href="/" className="flex items-center gap-2 font-bold text-lg text-amber-600 mb-3">
              <span className="text-xl">🐾</span>
              <span>PetFinder Italia</span>
            </Link>
            <p className="text-sm text-gray-500 leading-relaxed">
              Aiutiamo a ritrovare cani e gatti smarriti in tutta Italia. Segnala, cerca, ritrova.
            </p>
          </div>

          {/* Link */}
          <div>
            <h3 className="font-semibold text-gray-900 mb-3">Navigazione</h3>
            <ul className="space-y-2 text-sm">
              <li><Link href="/" className="text-gray-500 hover:text-amber-600 transition-colors">Home</Link></li>
              <li><Link href="/segnalazioni" className="text-gray-500 hover:text-amber-600 transition-colors">Segnalazioni</Link></li>
              <li><Link href="/nuova-segnalazione" className="text-gray-500 hover:text-amber-600 transition-colors">Nuova segnalazione</Link></li>
              <li><Link href="/eventi" className="text-gray-500 hover:text-amber-600 transition-colors">Eventi</Link></li>
            </ul>
          </div>

          {/* Contatti */}
          <div>
            <h3 className="font-semibold text-gray-900 mb-3">Contatti</h3>
            <ul className="space-y-2 text-sm text-gray-500">
              <li className="font-medium text-gray-700">Pet Saver SRL</li>
              <li>📍 Via del Corso 100, Roma</li>
              <li>📧 info@petsaver.it</li>
              <li>📞 800 123 456</li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-100 mt-8 pt-6 text-center text-xs text-gray-400">
          © {new Date().getFullYear()} Pet Saver SRL — Tutti i diritti riservati
        </div>
      </div>
    </footer>
  );
}
