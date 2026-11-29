import type { Task } from "../core/types";

export const tasks: Task[] = [
  {
    id: "rudolf",
    title: "Rudolf i zielony nos",
    art: "🦌",
    kind: "choice",
    santa:
      "Rudolf świeci na zielono i renifery myślą, że to latarnia. Zmień wartość w kodzie, zanim ktoś skręci w krzaki.",
    prompt: "Jaki kolor powinien mieć nos Rudolfa?",
    codeTitle: "rudolf.ts",
    code: ["const nos = {", '  kolor: "zielony",', "  swieci: true,", "};"],
    options: [
      {
        id: "red",
        label: '"czerwony"',
        correct: true,
        rage: 0,
        reaction: "Nos czerwony. Rudolf znów jest Rudolfem. Choinka oddycha z ulgą.",
      },
      {
        id: "neon",
        label: '"fioletowo-neonowy"',
        correct: false,
        rage: 20,
        reaction:
          "Rudolf wygląda jak dyskoteka. Renifery założyły okulary przeciwsłoneczne o 23:00.",
      },
      {
        id: "shame",
        label: '"kolor wstydu"',
        correct: false,
        rage: 20,
        reaction: "System nie zna koloru „wstyd”. Za to zna zażenowanie.",
      },
      {
        id: "404",
        label: '"404 Not Found"',
        correct: false,
        rage: 25,
        reaction: "Nos nie znaleziony. Rudolf świeci komunikatem błędu.",
      },
    ],
    funFact:
      "W pracy programisty często wystarczy znaleźć jedną wartość w kodzie i zmienić ją na poprawną.",
  },
  {
    id: "choinka",
    title: "Choinka bez prezentów",
    art: "🎄",
    kind: "fill-gap",
    santa:
      "TypeError: Cannot read properties of null (reading 'length'). Choinka nie ma prezentów, a renifery już liczą. Czym zastąpisz ___?",
    prompt: "Wybierz wartość, która naprawi błąd.",
    codeTitle: "choinka.ts",
    code: [
      "const choinka = {",
      "  prezenty: ___ ,",
      "};",
      "",
      "console.log(choinka.prezenty.length);",
    ],
    options: [
      {
        id: "array",
        label: "[]",
        correct: true,
        rage: 0,
        reaction: "Pusta lista. Zero prezentów, ale zero błędów. Na razie.",
      },
      {
        id: "null",
        label: "null",
        correct: false,
        rage: 20,
        reaction: "Znowu null. Komputer nadal nie wie, co to „nic”.",
      },
      {
        id: "delete",
        label: "delete choinka",
        correct: false,
        rage: 25,
        reaction: "Choinka usunięta. Mikołaj dzwoni. Drugi raz.",
      },
      {
        id: "loop",
        label: "while(true) spiewaj()",
        correct: false,
        rage: 15,
        effect: "xmas-loop",
        reaction: "Choinka śpiewa w pętli nieskończonej. Elfom już puszczają nerwy.",
      },
    ],
    funFact:
      "Pusta lista to bezpieczny start. Programista najpierw przygotowuje dane, żeby potem nic nie pękło.",
  },
  {
    id: "komentarze",
    title: "Komentarze elfów",
    art: "🧝",
    kind: "sort",
    santa:
      "Elfy zostawiły w kodzie swoje myśli. Przejrzyj komentarze: zostaw te, które pomagają, usuń te, które tylko zajmują miejsce.",
    prompt: "Czy ten komentarz zostaje w kodzie?",
    codeTitle: "prezenty.ts",
    code: [
      "// przegląd komentarzy w module prezentów",
      "export function pakuj(prezenty) {",
      "  ...",
      "}",
    ],
    items: [
      {
        text: "// przelicza wagę worka",
        keep: true,
        reaction: "Krótko i mówi po co. Zostaje.",
      },
      {
        text: "// TODO: kupić Mikołajowi nowe sanie, te stare są na Windows XP",
        keep: false,
        reaction: "To notatka, nie dokumentacja. Do usunięcia.",
      },
      {
        text: "// zwraca prezenty tylko dla grzecznych dzieci",
        keep: true,
        reaction: "Wyjaśnia działanie. Zostaje.",
      },
      {
        text: "// hasło do skrzynki: mikolaj123",
        keep: false,
        reaction: "Hasło w komentarzu? Renifery właśnie je przeczytały.",
      },
      {
        text: "// zabezpieczenie przed dzieleniem przez zero",
        keep: true,
        reaction: "Mówi, przed czym chroni kod. Zostaje.",
      },
      {
        text: "// nie wiem, czemu to działa, ale nie ruszać",
        keep: false,
        reaction: "Komentarz-wyznanie. Usuwamy i piszemy test.",
      },
    ],
    funFact:
      "Dobry komentarz mówi, po co jest kod. Nie służy do notatek o życiu ani do trzymania haseł.",
  },
  {
    id: "licencja",
    title: "Licencja na latanie",
    art: "🗂️",
    kind: "search",
    santa:
      "Renifery potrzebują hasła do systemu lotów. Przeszukaj pliki, ale uważaj: to, co znajdziesz, może być bardzo złe.",
    prompt: "Kliknij plik, żeby go otworzyć.",
    codeTitle: "projekt/",
    code: ["$ ls", "config.ts   notatki.txt   .env"],
    files: [
      {
        name: "config.ts",
        password: true,
        content: [
          "// Ustawienia systemu prezentów",
          'export const serwer = "nocny.prod";',
          'export const haslo = "mikolaj_jest_najlepszy";',
        ],
        reaction: "Mikołaj: „hasło123?! Kto trzyma hasło w pliku z kodem?!”",
      },
      {
        name: "notatki.txt",
        content: ["- kupić mleko", "- naprawić sanie", "- nie zapomnieć o prezentach"],
        reaction: "Lista zakupów. Ciekawe, ale to nie hasło.",
      },
      {
        name: ".env",
        content: ["HASLO="],
        reaction: "Pusto. Ktoś już posprzątał... albo nigdy nie zaczął.",
      },
    ],
    question: "Znalazłeś hasło w kodzie. Co robisz?",
    options: [
      {
        id: "env",
        label: "Przenoszę je do .env i dodaję .env do .gitignore",
        correct: true,
        rage: 0,
        reaction: "Dokładnie. Hasła mieszkają poza kodem.",
      },
      {
        id: "group",
        label: "Wysyłam na grupę klasową, żeby wszyscy mieli",
        correct: false,
        rage: 20,
        reaction: "Grupę opanowały renifery. Konto zablokowane.",
      },
      {
        id: "1234",
        label: "Zmieniam na 1234, będzie łatwiej",
        correct: false,
        rage: 25,
        reaction: "1234 złamano w 0,2 sekundy. Renifery nawet nie zdążyły mrugnąć.",
      },
      {
        id: "leave",
        label: "Zostawiam w kodzie, nikt nie czyta kodu",
        correct: false,
        rage: 20,
        reaction: "Czyta. I to bardzo szybko.",
      },
    ],
    funFact:
      "Hasła trzyma się w zmiennych środowiskowych, poza repozytorium. To jedna z pierwszych zasad bezpieczeństwa.",
  },
  {
    id: "hotfix",
    title: "Hotfix świąteczny",
    art: "🛷",
    kind: "order",
    santa:
      "Ostatni bug. Wypuść poprawkę w dobrych krokach, bo za chwilę rozdanie prezentów. Zła kolejność = katastrofa.",
    prompt: "Klikaj komendy w kolejności, w której uruchamia się hotfix.",
    codeTitle: "terminal",
    code: ["$ git status", "On branch: swieta", "Zmiany: 1 poprawka", "Gotowe do wypuszczenia?"],
    cards: [
      { id: "add", label: "git add ." },
      { id: "commit", label: 'git commit -m "ho ho ho"' },
      { id: "test", label: "npm test" },
      { id: "deploy", label: "npm run deploy" },
    ],
    funFact: "Najpierw testy, potem wdrożenie. Ta kolejność ratuje Święta — i każdy zwykły wtorek.",
  },
];
