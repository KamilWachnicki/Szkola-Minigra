# Święty Kod i Zbuntowane Renifery

Świąteczna minigra przeglądarkowa o zawodzie **technik programista** — 8 bugów, 5–8 minut, jeden bardzo zmęczony Mikołaj.

## Uruchomienie

```bash
pnpm install
pnpm run dev      # http://localhost:5173
pnpm run build    # tsc --noEmit + vite build do dist/
pnpm run check    # oxlint + oxfmt --check + tsc --noEmit
```

Build używa `base: './'`, więc `dist/` działa w iframe i pod dowolną ścieżką na stronie szkoły.
