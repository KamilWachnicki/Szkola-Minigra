# Święty Kod i Zbuntowane Renifery

Świąteczna minigra przeglądarkowa o zawodzie **technik programista** — 5 bugów, 5–8 minut, jeden bardzo zmęczony Mikołaj.

## Uruchomienie

```bash
pnpm install
pnpm run dev      # http://localhost:5173
pnpm run build    # tsc --noEmit + vite build do dist/
pnpm run check    # oxlint + oxfmt --check + tsc --noEmit
```

Build używa `base: './'`, więc `dist/` działa w iframe i pod dowolną ścieżką na stronie szkoły.

## Konfiguracja

- **Link do szkoły:** `SCHOOL_URL` w `src/data/texts.pl.ts` (obecnie placeholder — podmień przed publikacją).
- **Treść zadań:** `src/tasks/index.ts` — każde zadanie to jeden obiekt, silnik sam go wyświetla.
- **Teksty interfejsu:** `src/data/texts.pl.ts`.

## Mechaniki

- Pasek „Wściekłość Świętego” (0–100). Zły wybór dodaje 15–25 punktów, bezczynność +1 co 6 s.
- ☕ Kawa obniża wściekłość o 15, 🐸 mem daje tarczę na jeden błąd. Max. 2 bonusy na zadanie.
- Przegrana = „Blue Screen of Christmas” i powrót do bieżącego zadania z wściekłością 60.
- Dyplom rysowany na `<canvas>`, do pobrania jako PNG. Imię nie jest nigdzie zapisywane.
- Dźwięk domyślnie wyłączony; muzyka i efekty startują po kliknięciu 🔊.

## Struktura

```
src/
  main.ts            # shell aplikacji, pasek wściekłości, przycisk dźwięku
  core/              # typy, stan gry, scene manager
  scenes/            # intro, task, result, game-over, finale, diploma
  tasks/             # dane 5 zadań
  ui/                # dialog, code view, pasek wściekłości, bonusy
  audio/sfx.ts       # Web Audio + muzyka
  data/texts.pl.ts   # teksty UI i link do szkoły
  styles/main.css    # retro IDE, responsywność, reduced motion
```

## Dostępność

Duże przyciski (min. 44 px), obsługa klawiatury, `aria-live` dla komunikatów, `prefers-reduced-motion`, układ na telefon.

## Zasoby

Zero zewnętrznych zapytań w czasie gry. Muzyka leży lokalnie w `public/audio/` — szczegóły i licencja w [CREDITS.md](CREDITS.md).
