# Święty Kod i Zbuntowane Renifery — plan gry

Świąteczna, absurdalna minigra przeglądarkowa o zawodzie **technik programista**, do sekcji „promocja szkoły" na stronie szkoły. Odbiorcy: uczniowie 8. klasy.

## 1. Fabuła

Mikołaj zamówił u technika programisty „System Dystrybucji Prezentów 2.0". Programista przypadkowo wgrał do kodu memy, koty i losowe komentarze z internetu. Renifery zamiast latać debugują kod, choinka wyświetla błędy, a Mikołaj dzwoni z pretensjami o „nieobsłużony wyjątek w worku".

Gracz wciela się w młodego technika programistę w świątecznym biurze IT **MikołajSoft**. Musi naprawić 5 absurdalnych bugów, zanim skończy się cierpliwość Mikołaja (pasek „Wściekłość Świętego").

## 2. Założenia

- **Platforma:** przeglądarka, TypeScript + DOM, bez frameworka i bez canvasa w samej grze (canvas tylko do dyplomu).
- **Czas gry:** 5–8 minut, 5 poziomów po ok. 1 minucie.
- **Odbiorcy:** 8. klasa, więc krótkie teksty, prosty żargon, brak frustracji. Przegrana to zawsze zabawna scena, nigdy kara.
- **Cel promocyjny:** po każdym zadaniu jedno zdanie „Tak wygląda to w pracy programisty", na końcu link do informacji o kierunku technik programista.
- **Termin:** koniec listopada.

## 3. Narzędzia

| Zadanie            | Narzędzie                                                     |
| ------------------ | ------------------------------------------------------------- |
| Dev server i build | Vite (szablon `vanilla-ts`), `base: './'` (działa w iframe)   |
| Lintowanie         | oxlint, config w `.oxlintrc.json`                             |
| Formatowanie       | oxfmt, config w `.oxfmtrc.json`                               |
| Typy               | `tsc --noEmit`, `"strict": true` (oxc sam nie sprawdza typów) |

```json
"scripts": {
  "dev": "vite",
  "build": "tsc --noEmit && vite build",
  "lint": "oxlint",
  "fmt": "oxfmt",
  "fmt:check": "oxfmt --check",
  "check": "npm run lint && npm run fmt:check && tsc --noEmit"
}
```

## 4. Architektura

Gra jest **sterowana danymi**: każde zadanie to obiekt, a silnik tylko go wyświetla. Dopisanie nowego zadania to jeden plik.

```
src/
  main.ts              // start, montowanie UI
  core/
    store.ts           // stan gry: rage, tarcza, kawy, aktualne zadanie
    scene-manager.ts   // przełączanie scen
    types.ts
  scenes/
    intro.ts  task.ts  result.ts  finale.ts  game-over.ts  diploma.ts
  tasks/
    01-rudolf.ts  02-choinka.ts  03-komentarze.ts  04-licencja.ts  05-hotfix.ts
  ui/
    rage-bar.ts  dialog.ts  code-view.ts  pickups.ts
  audio/sfx.ts         // dźwięki generowane przez Web Audio
  data/texts.pl.ts     // wszystkie teksty w jednym miejscu
  styles/main.css
```

Przykładowe typy:

```ts
type Option = {
  id: string;
  label: string;
  correct: boolean;
  rage: number; // ile dodać do wściekłości
  reaction: string; // śmieszny komentarz systemu
  effect?: "xmas-loop" | "blue-screen" | "dance";
};

type TaskKind = "choice" | "fill-gap" | "sort" | "search" | "order";

type Task = {
  id: string;
  title: string;
  kind: TaskKind;
  code: string[]; // linie kodu do wyświetlenia
  prompt: string;
  options: Option[];
  funFact: string; // „tak wygląda to w pracy"
};
```

Scena to prosty automat stanów:

`intro → task (1..5) → result → … → finale → diploma`

Każda scena ma `mount(root)` i `unmount()`.

## 5. Mechaniki

- **Wściekłość Świętego (0–100):** zły wybór dodaje 15–25 punktów, a ukończenie zadania go nie zeruje. Co kilka sekund bezczynności rośnie o 1, żeby był lekki nacisk czasowy.
- **Kawa:** −15 wściekłości.
- **Mem:** tarcza pochłaniająca jeden błąd.
- Kawy i memy pojawiają się jako klikalne ikonki w losowych miejscach na ok. 4 sekundy, maksymalnie 2 na zadanie.
- **Przegrana** (wściekłość = 100): scena „Blue Screen of Christmas" i przycisk „Spróbuj jeszcze raz", który wraca do bieżącego zadania ze wściekłością 60. Bez cofania na początek.
- **Wynik końcowy:** liczba błędów i zebranych bonusów decyduje o tytule na dyplomie („Junior Christmas Debugger", „Senior Panic Handler" itp.).

## 6. Zadania

### 1. Rudolf (wybór)

W kodzie widać `nos.kolor = "zielony"`. Cztery opcje: **czerwony** (poprawna), „fioletowo-neonowy" (Rudolf wygląda jak dyskoteka), „kolor wstydu", „404 Not Found".
Nauka: czytanie kodu i zmiana wartości.

### 2. Choinka (uzupełnianie luk)

Błąd `TypeError: prezenty is null`. Trzy linie do wyboru, np. `choinka.prezenty = []`, `delete choinka`, `while(true) spiewaj()`. Jedna opcja uruchamia pętlę „choinka śpiewa" z zabawnym dymkiem.
Nauka: wartości `null` i inicjalizacja.
Uwaga: błąd pokazujemy w stylu TS/JS, bo `NullPointerException` to Java i łatwo o pomyłkę.

### 3. Komentarze elfów (sortowanie)

Sześć komentarzy pojawia się po kolei, a gracz klika „zostaw" albo „usuń".

- Do usunięcia, np.: `// TODO: kupić Mikołajowi nowe sanie, te stare są na Windows XP`
- Do zostawienia, np.: `// przelicza wagę worka`

Nauka: po co są komentarze i że nie służą do notatek o życiu.

### 4. Licencja na latanie (szukanie)

Mini eksplorator plików z `config.ts`, `notatki.txt`, `.env`. Gracz szuka hasła, a po znalezieniu Mikołaj reaguje: „hasło123?!" (albo `mikolaj_jest_najlepszy`).
Nauka: nie trzyma się haseł w kodzie.

### 5. Hotfix Świąteczny (kolejność)

Cztery karty do ułożenia jak w terminalu: `git add`, `git commit`, `npm test`, `npm run deploy`.

- Poprawna kolejność: Mikołaj dostaje działający system.
- Zła kolejność: „Blue Screen of Christmas" i renifery tańczące makarenę, potem możliwość ponownej próby.

## 7. Elementy humoru

- Dialogi z prostymi żartami programistycznymi, zrozumiałymi dla 8. klasy.
- Systemowe podpowiedzi w stylu „Czy na pewno chcesz usunąć wszystkie prezenty? (T/N)".
- Każda zła odpowiedź ma własny, śmieszny komentarz systemu (`reaction`).

## 8. Dyplom i zakończenie

- Gracz wpisuje imię (limit 20 znaków, nigdzie nie zapisywane).
- Dyplom „Junior Christmas Debugger" rysowany na `<canvas>` z podpisem Mikołaja, przycisk „Pobierz PNG" zapisuje go lokalnie.
- Pod dyplomem: „Chcesz robić to naprawdę? Technik programista" + link do strony szkoły.

## 9. Oprawa i dostępność

- Estetyka „retro IDE": ciemne tło, monospace, świąteczne akcenty (czerwień, zieleń, złoto).
- Dźwięki generowane przez **Web Audio** (krótkie piknięcia, prosty jingle). **Bez prawdziwych piosenek** ze względu na prawa autorskie. Gag z „Last Christmas" robi sam tekst i dymek.
- Przycisk wyciszenia, domyślnie dźwięk wyłączony.
- Obsługa dotyku i układ responsywny (uczniowie będą grać na telefonach), duże przyciski, min. 44 px.
- Obsługa klawiatury (Tab/Enter) i `prefers-reduced-motion`.
- Brak zewnętrznych zasobów i zapytań sieciowych, więc gra działa offline na stronie szkoły.

## 10. Kolejność prac (MVP najpierw)

- [ ] **Fundament:** Vite, oxlint, oxfmt, `tsc`, store, scene manager, stylowanie
- [ ] **Grywalne MVP:** zadania 1, 2 i 5 + pasek wściekłości + ekran przegranej
- [ ] **Reszta zadań:** 3 i 4
- [ ] **Dyplom** i link do szkoły
- [ ] **Dodatki (jeśli zostanie czas):** kawy i memy, dźwięki, animacje
- [ ] **Wdrożenie:** `npm run build`, wrzucenie `dist/` na stronę szkoły, test w iframe (desktop + telefon)

## 11. Kryteria ukończenia

- Gra przechodzi się od początku do końca w 5–8 minut, na komputerze i na telefonie.
- `npm run check` przechodzi bez błędów.
- Oba zakończenia (szczęśliwe i „Blue Screen") działają.
- Dyplom da się pobrać jako PNG.
- Build działa w iframe ze ścieżkami względnymi.
