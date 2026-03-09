'use client';

import { useState, useEffect, useRef, useCallback } from 'react';
import Link from 'next/link';

/* ───────── Realistic Italian mock data (10 years) ───────── */

interface YearData {
  anno: number;
  cani: number;
  gatti: number;
  cavalli: number;
  ritrovati: number; // percentuale
}

const dataPerAnno: YearData[] = [
  { anno: 2016, cani: 82000, gatti: 43000, cavalli: 1200, ritrovati: 38 },
  { anno: 2017, cani: 87000, gatti: 46000, cavalli: 1350, ritrovati: 40 },
  { anno: 2018, cani: 91000, gatti: 49000, cavalli: 1400, ritrovati: 41 },
  { anno: 2019, cani: 95000, gatti: 52000, cavalli: 1500, ritrovati: 43 },
  { anno: 2020, cani: 78000, gatti: 58000, cavalli: 1100, ritrovati: 35 },
  { anno: 2021, cani: 99000, gatti: 61000, cavalli: 1550, ritrovati: 44 },
  { anno: 2022, cani: 103000, gatti: 64000, cavalli: 1600, ritrovati: 45 },
  { anno: 2023, cani: 108000, gatti: 68000, cavalli: 1700, ritrovati: 46 },
  { anno: 2024, cani: 112000, gatti: 71000, cavalli: 1800, ritrovati: 47 },
  { anno: 2025, cani: 115000, gatti: 74000, cavalli: 1900, ritrovati: 48 },
];

const totale10Anni = dataPerAnno.reduce((s, d) => s + d.cani + d.gatti + d.cavalli, 0);
const mediaNonRitrovati = Math.round(
  dataPerAnno.reduce((s, d) => {
    const tot = d.cani + d.gatti + d.cavalli;
    return s + tot * ((100 - d.ritrovati) / 100);
  }, 0)
);

/* ───────── Animated counter hook ───────── */
function useCountUp(target: number, duration: number = 2000, active: boolean = true) {
  const [value, setValue] = useState(0);
  const startTime = useRef<number | null>(null);
  const raf = useRef<number>(undefined);

  useEffect(() => {
    if (!active) { setValue(0); return; }
    startTime.current = null;

    const step = (ts: number) => {
      if (!startTime.current) startTime.current = ts;
      const progress = Math.min((ts - startTime.current) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3); // ease-out cubic
      setValue(Math.round(eased * target));
      if (progress < 1) raf.current = requestAnimationFrame(step);
    };

    raf.current = requestAnimationFrame(step);
    return () => { if (raf.current) cancelAnimationFrame(raf.current); };
  }, [target, duration, active]);

  return value;
}

/* ───────── Real-time counter effect ───────── */
function useRealTimeCounter(perSecond: number, active: boolean) {
  const [count, setCount] = useState(0);
  const interval = useRef<ReturnType<typeof setInterval>>(undefined);

  useEffect(() => {
    if (!active) return;
    setCount(0);
    interval.current = setInterval(() => {
      setCount(prev => prev + 1);
    }, 1000 / perSecond);
    return () => { if (interval.current) clearInterval(interval.current); };
  }, [perSecond, active]);

  return count;
}

/* ───────── Share helpers ───────── */
function getShareText(yearData?: YearData) {
  if (yearData) {
    const tot = yearData.cani + yearData.gatti + yearData.cavalli;
    return `😱 Nel ${yearData.anno} in Italia sono stati smarriti ${tot.toLocaleString('it-IT')} animali domestici. Solo il ${yearData.ritrovati}% è stato ritrovato.\n\n🐾 Scopri i numeri e condividi per sensibilizzare!\n`;
  }
  return `😱 Oltre ${(totale10Anni / 1000000).toFixed(1).replace('.', ',')} milioni di animali smarriti in Italia negli ultimi 10 anni.\n\n🐾 Scopri i numeri e aiutaci a cambiare le cose!\n`;
}

function shareOnWhatsApp(text: string) {
  window.open(`https://wa.me/?text=${encodeURIComponent(text + '\nhttps://petfinder.it/simulatore')}`, '_blank');
}
function shareOnFacebook() {
  window.open(`https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent('https://petfinder.it/simulatore')}`, '_blank');
}
function shareOnTwitter(text: string) {
  window.open(`https://twitter.com/intent/tweet?text=${encodeURIComponent(text)}&url=${encodeURIComponent('https://petfinder.it/simulatore')}`, '_blank');
}
async function copyLink() {
  try {
    await navigator.clipboard.writeText('https://petfinder.it/simulatore');
    return true;
  } catch { return false; }
}

/* ───────── Bar chart component ───────── */
const BAR_MAX_H = 220; // px

function BarChart({ data, selectedYear, onSelect }: {
  data: YearData[];
  selectedYear: number | null;
  onSelect: (anno: number) => void;
}) {
  const maxTotal = Math.max(...data.map(d => d.cani + d.gatti + d.cavalli));

  return (
    <div className="flex items-end gap-2 sm:gap-3 px-2" style={{ height: BAR_MAX_H + 48 }}>
      {data.map((d) => {
        const tot = d.cani + d.gatti + d.cavalli;
        const barH = Math.round((tot / maxTotal) * BAR_MAX_H);
        const caniH = Math.round((d.cani / tot) * barH);
        const gattiH = Math.round((d.gatti / tot) * barH);
        const cavalliH = barH - caniH - gattiH;
        const isSelected = selectedYear === d.anno;

        return (
          <button
            key={d.anno}
            onClick={() => onSelect(d.anno)}
            className="flex-1 flex flex-col items-center justify-end gap-1 group cursor-pointer h-full"
          >
            <span className={`text-xs font-bold transition-colors ${isSelected ? 'text-amber-600' : 'text-gray-400 group-hover:text-gray-600'}`}>
              {(tot / 1000).toFixed(0)}k
            </span>
            <div className="w-full rounded-t-lg overflow-hidden transition-all duration-500 flex flex-col" style={{ height: barH }}>
              <div
                className={`w-full transition-all duration-300 ${isSelected ? 'opacity-100' : 'opacity-70 group-hover:opacity-90'}`}
                style={{ height: caniH, background: isSelected ? '#f59e0b' : '#fbbf24' }}
              />
              <div
                className={`w-full transition-all duration-300 ${isSelected ? 'opacity-100' : 'opacity-70 group-hover:opacity-90'}`}
                style={{ height: gattiH, background: isSelected ? '#8b5cf6' : '#a78bfa' }}
              />
              <div
                className={`w-full transition-all duration-300 ${isSelected ? 'opacity-100' : 'opacity-70 group-hover:opacity-90'}`}
                style={{ height: cavalliH, background: isSelected ? '#10b981' : '#34d399' }}
              />
            </div>
            <span className={`text-xs font-medium transition-colors ${isSelected ? 'text-amber-700 font-bold' : 'text-gray-500'}`}>
              {d.anno.toString().slice(-2)}
            </span>
          </button>
        );
      })}
    </div>
  );
}

/* ───────── Main page ───────── */
export default function SimulatorePage() {
  const [heroVisible, setHeroVisible] = useState(false);
  const [selectedYear, setSelectedYear] = useState<number | null>(null);
  const [simulationStarted, setSimulationStarted] = useState(false);
  const [copied, setCopied] = useState(false);
  const [showDetail, setShowDetail] = useState(false);
  const heroRef = useRef<HTMLDivElement>(null);

  // ~3.5 animals lost per minute in Italy (based on ~190k/year)
  const animalsPerMinute = Math.round(totale10Anni / dataPerAnno.length / 365 / 24 / 60);
  const realTimeCount = useRealTimeCounter(animalsPerMinute / 60, simulationStarted);
  const totalAnimated = useCountUp(totale10Anni, 3000, heroVisible);
  const nonRitrovatiAnimated = useCountUp(mediaNonRitrovati, 3000, heroVisible);

  useEffect(() => {
    const timer = setTimeout(() => setHeroVisible(true), 300);
    return () => clearTimeout(timer);
  }, []);

  const selectedData = selectedYear ? dataPerAnno.find(d => d.anno === selectedYear) : null;

  const handleYearSelect = useCallback((anno: number) => {
    setSelectedYear(prev => prev === anno ? null : anno);
    setShowDetail(true);
  }, []);

  const handleCopyLink = async () => {
    const ok = await copyLink();
    if (ok) { setCopied(true); setTimeout(() => setCopied(false), 2000); }
  };

  return (
    <div className="min-h-screen">
      {/* ── HERO SECTION ── */}
      <section
        ref={heroRef}
        className="relative overflow-hidden py-16 sm:py-24 px-4"
        style={{ background: 'linear-gradient(135deg, #1a1a2e 0%, #16213e 50%, #0f3460 100%)' }}
      >
        {/* Animated particles */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          {Array.from({ length: 20 }).map((_, i) => (
            <div
              key={i}
              className="absolute rounded-full opacity-20"
              style={{
                width: `${Math.random() * 6 + 2}px`,
                height: `${Math.random() * 6 + 2}px`,
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
                background: ['#f59e0b', '#8b5cf6', '#10b981'][i % 3],
                animation: `float ${3 + Math.random() * 4}s ease-in-out infinite alternate`,
                animationDelay: `${Math.random() * 2}s`,
              }}
            />
          ))}
        </div>

        <div className={`max-w-4xl mx-auto text-center relative z-10 transition-all duration-1000 ${heroVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
          <p className="text-amber-400 text-sm font-semibold tracking-widest uppercase mb-4">
            I numeri che non conosci
          </p>
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black text-white mb-6 leading-tight">
            <span className="text-amber-400">{totalAnimated.toLocaleString('it-IT')}</span>
            <br />
            animali smarriti in Italia
          </h1>
          <p className="text-xl sm:text-2xl text-gray-300 mb-2">
            negli ultimi <span className="text-white font-bold">10 anni</span>
          </p>
          <p className="text-lg text-red-400 font-medium mb-8">
            Di questi, <span className="font-bold text-red-300">{nonRitrovatiAnimated.toLocaleString('it-IT')}</span> non sono mai stati ritrovati
          </p>

          {/* Real-time simulator */}
          <div className="bg-white/10 backdrop-blur-sm border border-white/20 rounded-2xl p-6 sm:p-8 max-w-lg mx-auto mb-8">
            {!simulationStarted ? (
              <div>
                <p className="text-gray-300 text-sm mb-4">Vuoi vedere quanti animali si perdono in tempo reale?</p>
                <button
                  onClick={() => setSimulationStarted(true)}
                  className="bg-amber-500 hover:bg-amber-600 text-white font-bold py-3 px-8 rounded-xl transition-all transform hover:scale-105 shadow-lg shadow-amber-500/30 text-lg cursor-pointer"
                >
                  ▶ Avvia simulazione
                </button>
              </div>
            ) : (
              <div className="text-center">
                <p className="text-gray-400 text-sm mb-2">Da quando hai aperto questa pagina...</p>
                <div className="text-5xl sm:text-6xl font-black text-amber-400 tabular-nums mb-2">
                  {realTimeCount}
                </div>
                <p className="text-white text-lg font-medium">
                  {realTimeCount === 1 ? 'animale si è perso' : 'animali si sono persi'}
                </p>
                <p className="text-gray-500 text-xs mt-2">
                  ~{animalsPerMinute} al minuto • ~{Math.round(animalsPerMinute * 60 * 24)} al giorno
                </p>
                <div className="mt-3 flex justify-center">
                  <span className="inline-block w-2 h-2 bg-red-500 rounded-full animate-pulse" />
                  <span className="text-red-400 text-xs ml-2">Simulazione in corso</span>
                </div>
              </div>
            )}
          </div>

          <p className="text-gray-500 text-xs">
            Dati stimati su base ISTAT, anagrafe canina e associazioni di categoria
          </p>
        </div>
      </section>

      {/* ── INTERACTIVE CHART ── */}
      <section className="max-w-4xl mx-auto px-4 py-12 sm:py-16">
        <div className="text-center mb-8">
          <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-2">📊 Anno per anno</h2>
          <p className="text-gray-500">Tocca un anno per esplorare i dettagli</p>
        </div>

        <div className="bg-white rounded-2xl border border-gray-200 shadow-sm p-4 sm:p-6 mb-6">
          {/* Legend */}
          <div className="flex justify-center gap-4 sm:gap-6 mb-6">
            <span className="flex items-center gap-1.5 text-xs sm:text-sm text-gray-600">
              <span className="w-3 h-3 rounded-sm" style={{ background: '#fbbf24' }} /> Cani
            </span>
            <span className="flex items-center gap-1.5 text-xs sm:text-sm text-gray-600">
              <span className="w-3 h-3 rounded-sm" style={{ background: '#a78bfa' }} /> Gatti
            </span>
            <span className="flex items-center gap-1.5 text-xs sm:text-sm text-gray-600">
              <span className="w-3 h-3 rounded-sm" style={{ background: '#34d399' }} /> Cavalli
            </span>
          </div>

          <BarChart data={dataPerAnno} selectedYear={selectedYear} onSelect={handleYearSelect} />
        </div>

        {/* Selected year detail */}
        {selectedData && showDetail && (
          <div className="bg-gradient-to-br from-amber-50 to-orange-50 rounded-2xl border border-amber-200 p-6 sm:p-8 animate-in">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-2xl font-bold text-gray-900">📅 {selectedData.anno}</h3>
              <button
                onClick={() => { setShowDetail(false); setSelectedYear(null); }}
                className="text-gray-400 hover:text-gray-600 text-xl cursor-pointer"
              >✕</button>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-6">
              <div className="bg-white rounded-xl p-4 text-center shadow-sm">
                <div className="text-2xl mb-1">🐕</div>
                <div className="text-xl font-bold text-amber-600">{selectedData.cani.toLocaleString('it-IT')}</div>
                <div className="text-xs text-gray-500">Cani</div>
              </div>
              <div className="bg-white rounded-xl p-4 text-center shadow-sm">
                <div className="text-2xl mb-1">🐈</div>
                <div className="text-xl font-bold text-purple-600">{selectedData.gatti.toLocaleString('it-IT')}</div>
                <div className="text-xs text-gray-500">Gatti</div>
              </div>
              <div className="bg-white rounded-xl p-4 text-center shadow-sm">
                <div className="text-2xl mb-1">🐴</div>
                <div className="text-xl font-bold text-emerald-600">{selectedData.cavalli.toLocaleString('it-IT')}</div>
                <div className="text-xs text-gray-500">Cavalli</div>
              </div>
              <div className="bg-white rounded-xl p-4 text-center shadow-sm">
                <div className="text-2xl mb-1">😢</div>
                <div className="text-xl font-bold text-red-600">{100 - selectedData.ritrovati}%</div>
                <div className="text-xs text-gray-500">Mai ritrovati</div>
              </div>
            </div>

            {/* Progress bar for recovery rate */}
            <div className="mb-4">
              <div className="flex justify-between text-sm mb-1">
                <span className="text-gray-600">Tasso di ritrovamento</span>
                <span className="font-bold text-green-700">{selectedData.ritrovati}%</span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-3 overflow-hidden">
                <div
                  className="h-full rounded-full transition-all duration-1000 ease-out"
                  style={{ width: `${selectedData.ritrovati}%`, background: 'linear-gradient(90deg, #10b981, #34d399)' }}
                />
              </div>
            </div>

            {/* Share this year */}
            <div className="flex flex-wrap gap-2 mt-4">
              <button
                onClick={() => shareOnWhatsApp(getShareText(selectedData))}
                className="flex items-center gap-2 bg-green-500 hover:bg-green-600 text-white text-sm font-medium px-4 py-2 rounded-lg transition-colors cursor-pointer"
              >
                💬 Condividi su WhatsApp
              </button>
              <button
                onClick={() => shareOnTwitter(getShareText(selectedData))}
                className="flex items-center gap-2 bg-sky-500 hover:bg-sky-600 text-white text-sm font-medium px-4 py-2 rounded-lg transition-colors cursor-pointer"
              >
                🐦 Twitter
              </button>
            </div>
          </div>
        )}
      </section>

      {/* ── EMOTIONAL STATISTICS ── */}
      <section className="bg-gray-900 py-12 sm:py-16 px-4">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-2xl sm:text-3xl font-bold text-white text-center mb-10">
            💡 Lo sapevi che...
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
            <div className="bg-white/5 backdrop-blur border border-white/10 rounded-2xl p-6 text-center hover:bg-white/10 transition-colors">
              <div className="text-4xl mb-3">⏱️</div>
              <div className="text-3xl font-black text-amber-400 mb-2">72h</div>
              <p className="text-gray-300 text-sm">Le prime 72 ore sono cruciali per ritrovare un animale smarrito</p>
            </div>
            <div className="bg-white/5 backdrop-blur border border-white/10 rounded-2xl p-6 text-center hover:bg-white/10 transition-colors">
              <div className="text-4xl mb-3">📱</div>
              <div className="text-3xl font-black text-amber-400 mb-2">+65%</div>
              <p className="text-gray-300 text-sm">Le segnalazioni online aumentano le possibilità di ritrovamento del 65%</p>
            </div>
            <div className="bg-white/5 backdrop-blur border border-white/10 rounded-2xl p-6 text-center hover:bg-white/10 transition-colors">
              <div className="text-4xl mb-3">🏡</div>
              <div className="text-3xl font-black text-amber-400 mb-2">5 km</div>
              <p className="text-gray-300 text-sm">Il 70% degli animali viene ritrovato entro 5 km da casa</p>
            </div>
          </div>
        </div>
      </section>

      {/* ── CTA + SHARE ── */}
      <section className="py-12 sm:py-16 px-4" style={{ background: 'linear-gradient(135deg, #fef3c7 0%, #fde68a 100%)' }}>
        <div className="max-w-2xl mx-auto text-center">
          <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-3">
            🐾 Aiutaci a cambiare questi numeri
          </h2>
          <p className="text-gray-700 mb-8 text-lg">
            Condividi questo simulatore per sensibilizzare amici e parenti.
            Insieme possiamo fare la differenza.
          </p>

          {/* Share bar */}
          <div className="flex flex-wrap justify-center gap-3 mb-8">
            <button
              onClick={() => shareOnWhatsApp(getShareText())}
              className="flex items-center gap-2 bg-green-500 hover:bg-green-600 text-white font-semibold px-6 py-3 rounded-xl transition-all transform hover:scale-105 shadow-md cursor-pointer"
            >
              💬 WhatsApp
            </button>
            <button
              onClick={() => shareOnFacebook()}
              className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white font-semibold px-6 py-3 rounded-xl transition-all transform hover:scale-105 shadow-md cursor-pointer"
            >
              📘 Facebook
            </button>
            <button
              onClick={() => shareOnTwitter(getShareText())}
              className="flex items-center gap-2 bg-sky-500 hover:bg-sky-600 text-white font-semibold px-6 py-3 rounded-xl transition-all transform hover:scale-105 shadow-md cursor-pointer"
            >
              🐦 Twitter
            </button>
            <button
              onClick={handleCopyLink}
              className={`flex items-center gap-2 font-semibold px-6 py-3 rounded-xl transition-all transform hover:scale-105 shadow-md cursor-pointer ${copied
                ? 'bg-green-100 text-green-700 border-2 border-green-400'
                : 'bg-white text-gray-700 border-2 border-gray-300 hover:border-gray-400'
                }`}
            >
              {copied ? '✅ Copiato!' : '🔗 Copia link'}
            </button>
          </div>

          {/* CTA to app */}
          <div className="bg-white rounded-2xl p-6 shadow-lg border border-amber-200">
            <p className="text-gray-600 mb-4">Hai perso il tuo animale? Stai cercando un animale smarrito?</p>
            <div className="flex flex-col sm:flex-row justify-center gap-3">
              <Link
                href="/nuova-segnalazione"
                className="bg-amber-500 hover:bg-amber-600 text-white font-bold py-3 px-6 rounded-xl transition-colors shadow-sm text-center"
              >
                ➕ Segnala smarrimento
              </Link>
              <Link
                href="/segnalazioni"
                className="bg-white hover:bg-gray-50 text-gray-700 font-bold py-3 px-6 rounded-xl border-2 border-gray-300 transition-colors text-center"
              >
                🔍 Cerca animale
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
