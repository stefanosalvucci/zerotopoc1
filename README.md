# 🐾 PetFinder Italia

> **Progetto realizzato durante [Zero to POC](https://www.stefanosalvucci.com/it/webinar/zero-to-poc)** — il webinar live di [Stefano Salvucci](https://www.stefanosalvucci.com) dove un'idea viene trasformata in un prototipo funzionante, in diretta, con l'AI.

## L'idea

Un'app italiana per segnalare animali domestici smarriti (cani, gatti, cavalli), contrassegnarli come ritrovati e consultare eventi formativi con esperti del settore pet.

## Funzionalità

- **📋 Segnala smarrimento** — Form per inserire nome, tipo, razza, zona, descrizione, contatto e foto
- **🔍 Cerca animale** — Lista con filtri per tipo animale, stato (smarrito/ritrovato) e ricerca testuale
- **✅ Segna come ritrovato** — Aggiorna lo stato dell'animale con data di ritrovamento
- **📅 Eventi formativi** — Lista eventi con esperti su prevenzione, comportamento, salute e formazione
- **📝 Iscrizione eventi** — Barra posti in tempo reale e conferma iscrizione
- **💾 Persistenza** — Dati salvati in localStorage

## Tech Stack

- **Next.js 16** (App Router)
- **React 19** + TypeScript
- **Tailwind CSS 4**
- Nessun database — stato in-memory con React Context + localStorage
- Nessun backend separato

## Quick Start

```bash
npm install
npm run dev
# → http://localhost:3000
```

## Struttura

```
app/
├── page.tsx                  # Home / Dashboard
├── segnalazioni/
│   ├── page.tsx              # Lista segnalazioni + filtri
│   └── [id]/page.tsx         # Dettaglio animale
├── nuova-segnalazione/
│   └── page.tsx              # Form nuova segnalazione
├── eventi/
│   ├── page.tsx              # Lista eventi
│   └── [id]/page.tsx         # Dettaglio evento + iscrizione
└── simulatore/               # Simulatore
components/                   # Navbar, Footer, Card, Badge
lib/                          # Tipi, store, dati mock
```

## Cos'è Zero to POC?

**Zero to POC** è un webinar live dove:

1. 📩 I partecipanti propongono un'idea di progetto
2. 🎲 Un progetto viene estratto a caso tra le proposte
3. 🔨 Viene costruito da zero, in diretta, con l'AI

L'iscrizione è gratuita → [**Riserva il tuo posto**](https://www.stefanosalvucci.com/it/webinar/zero-to-poc)

---

*Built live by [Stefano Salvucci](https://www.stefanosalvucci.com) · © 2026*
