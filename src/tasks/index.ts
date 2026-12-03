import type { Task } from "../core/types";

export const tasks: Task[] = [
  {
    id: "rudolf",
    title: "Rudolf i zielony nos",
    art: "rudolf",
    kind: "choice",
    santa:
      "Rudolf świeci na zielono i inne renifery myślą, że to sygnalizacja świetlna! Zmień wartość w kodzie, zanim ktoś skręci w krzaki.",
    prompt: "Jaki kolor powinien mieć nos Rudolfa?",
    codeTitle: "rudolf.ts",
    code: ["const nos = {", '  kolor: "zielony",', "  swieci: true,", "};"],
    options: [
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
        reaction: "Komputer nie zna takiego koloru. Za to Mikołaj zna zażenowanie.",
      },
      {
        id: "red",
        label: '"czerwony"',
        correct: true,
        rage: 0,
        reaction: "Nos czerwony! Rudolf znów jest Rudolfem, a sanie lecą prosto.",
      },
      {
        id: "404",
        label: '"404 Brak nosa"',
        correct: false,
        rage: 25,
        reaction: "Nos nie znaleziony. Rudolf świeci komunikatem błędu.",
      },
    ],
    funFact:
      "W pracy programisty często wystarczy znaleźć jedną błędną wartość w kodzie i zmienić ją na poprawną.",
  },
  {
    id: "choinka",
    title: "Choinka bez prezentów",
    art: "choinka",
    kind: "fill-gap",
    santa:
      "Program się zawiesił! Próbuje policzyć, ile prezentów leży pod choinką, ale zamiast listy dostał pustkę (null). Czym zastąpisz ___, żeby program zadziałał?",
    prompt: "Wybierz wartość, którą wstawisz w miejsce ___:",
    codeTitle: "choinka.ts",
    code: [
      "const choinka = {",
      "  prezenty: ___ , // tu powinna być pusta lista",
      "};",
      "",
      "// liczy, ile prezentów jest na liście:",
      "console.log(choinka.prezenty.length);",
    ],
    options: [
      {
        id: "null",
        label: "null  (brak danych)",
        correct: false,
        rage: 20,
        reaction: "Znowu null. Komputer nadal nie potrafi policzyć długości z „niczego”.",
      },
      {
        id: "delete",
        label: "delete choinka  (usuń choinkę)",
        correct: false,
        rage: 25,
        reaction: "Usunąłeś całą choinkę! Mikołaj dzwoni. Drugi raz.",
      },
      {
        id: "loop",
        label: "while(true) spiewaj()  (pętla bez końca)",
        correct: false,
        rage: 15,
        effect: "xmas-loop",
        reaction: "Choinka śpiewa w nieskończoność. Elfom już puszczają nerwy.",
      },
      {
        id: "array",
        label: "[]  (pusta lista)",
        correct: true,
        rage: 0,
        reaction: "Pusta lista! Zero prezentów, ale program działa bez żadnego błędu.",
      },
    ],
    funFact:
      "Pusta lista [] to bezpieczny start. Programista najpierw przygotowuje odpowiednie dane, żeby potem nic nie pękło.",
  },
  {
    id: "komentarze",
    title: "Komentarze elfów",
    art: "komentarze",
    kind: "sort",
    santa:
      "Elfy zostawiły w kodzie swoje komentarze (linijki zaczynające się od //). Przejrzyj je po kolei: zostaw te, które wyjaśniają jak działa program, a usuń żarty, notatki i tajne hasła!",
    prompt: "Czy ten komentarz powinien zostać w kodzie?",
    codeTitle: "prezenty.ts",
    code: [
      "// Komentarze (//) komputer ignoruje — są tylko dla ludzi.",
      "// Dobry komentarz wyjaśnia, co robi dany fragment kodu.",
      "function pakujPrezenty(worek) {",
      "  // ...poniżej sprawdzasz wpisy zostawione przez elfy",
      "}",
    ],
    items: [
      {
        text: "// przelicza łączną wagę worka z prezentami",
        keep: true,
        reaction: "Krótko i jasno mówi, co robi kod. Zostaje!",
      },
      {
        text: "// TODO: kupić Mikołajowi nowe sanie, te stare są na Windows XP",
        keep: false,
        reaction: "To prywatna notatka i żart, a nie opis kodu. Do usunięcia.",
      },
      {
        text: "// wybiera prezenty tylko dla grzecznych dzieci",
        keep: true,
        reaction: "Wyjaśnia działanie funkcji. Zostaje!",
      },
      {
        text: "// hasło do skrzynki Mikołaja: mikolaj123",
        keep: false,
        reaction: "Hasło w komentarzu?! Każdy może je tu przeczytać. Usuwamy!",
      },
      {
        text: "// zabezpieczenie przed dzieleniem przez zero",
        keep: true,
        reaction: "Mówi, przed jakim błędem chroni ten fragment. Zostaje!",
      },
      {
        text: "// nie wiem, czemu to działa, ale lepiej nie ruszać",
        keep: false,
        reaction: "Takie wyznania nie pomagają w pracy. Usuwamy!",
      },
    ],
    funFact:
      "Dobry komentarz mówi, po co jest kod. Nie służy do prywatnych notatek ani do zapisywania haseł.",
  },
  {
    id: "licencja",
    title: "Wyciek hasła",
    art: "licencja",
    kind: "search",
    santa:
      "Renifery potrzebują hasła do systemu lotów, ale ktoś chyba zapisał je w złym miejscu. Otwórz pliki po kolei i sprawdź, co jest w środku.",
    prompt: "Wybierz plik z listy, żeby zobaczyć jego zawartość.",
    codeTitle: "folder-projektu/",
    code: ["$ ls -la", "config.ts   notatki.txt   .env   .gitignore"],
    files: [
      {
        name: "config.ts",
        password: true,
        content: [
          "// Ustawienia systemu prezentów",
          'export const serwer = "nocny.prod";',
          'export const haslo = "mikolaj_jest_najlepszy";',
        ],
        reaction: "Mikołaj: „mikolaj_jest_najlepszy?! Kto wpisał hasło prosto w kod programu?!”",
      },
      {
        name: "notatki.txt",
        content: ["- kupić mleko", "- naprawić sanie", "- nie zapomnieć o prezentach"],
        reaction: "Zwykła lista zakupów. Ciekawe, ale to nie hasło.",
      },
      {
        name: ".env",
        content: ["# Tu powinny trafić tajne hasła", "HASLO="],
        reaction: "Pusto. Ktoś już przygotował bezpieczny plik na hasło, ale go nie użył.",
      },
      {
        name: ".gitignore",
        content: ["# Pliki pomijane przy wysyłaniu kodu do internetu", "node_modules/", ".env"],
        reaction:
          "Dobry trop! .gitignore pomaga zapobiec przypadkowemu dodaniu pliku .env do repozytorium.",
      },
    ],
    question: "Znalazłeś tajne hasło zapisane wprost w pliku z kodem. Co robisz?",
    options: [
      {
        id: "group",
        label: "Wysyłam hasło na grupę klasową, żeby wszyscy mieli",
        correct: false,
        rage: 20,
        reaction: "Grupę przejęły zbuntowane renifery. Konto zablokowane!",
      },
      {
        id: "env",
        label: "Zmieniam ujawnione hasło i trzymam nowe w pliku .env poza repozytorium",
        correct: true,
        rage: 0,
        reaction: "Dokładnie! Ujawnione hasło trzeba zmienić, a nowe przechowywać poza kodem.",
      },
      {
        id: "1234",
        label: "Zmieniam hasło na 1234, będzie łatwiejsze",
        correct: false,
        rage: 25,
        reaction: "Hasło 1234 złamano w 0,2 sekundy. Renifery nawet nie zdążyły mrugnąć.",
      },
      {
        id: "leave",
        label: "Zostawiam w kodzie — przecież nikt tam nie zagląda",
        correct: false,
        rage: 20,
        reaction: "Zagląda. I to bardzo szybko — kod często trafia do internetu.",
      },
    ],
    funFact:
      "Ujawnione hasło należy unieważnić. W lokalnym projekcie nowe hasło można trzymać w pliku .env, który nie trafia do repozytorium.",
  },
  {
    id: "petla",
    title: "Sanie kręcą się w kółko",
    art: "petla",
    kind: "fill-gap",
    santa:
      "Sanie krążą w nieskończoność nad tym samym kominem! Elfy napisały pętlę, która nigdy nie chce się zatrzymać. Czym zastąpisz ___, żeby odwiedzić każdy dom dokładnie raz?",
    prompt: "Wybierz poprawny warunek zakończenia pętli:",
    codeTitle: "petla.ts",
    code: [
      "const domy = ['Kraków', 'Gdańsk', 'Poznań'];",
      "for (let i = 0; i < ___ ; i++) {",
      "  zostawPrezent(domy[i]);",
      "}",
    ],
    options: [
      {
        id: "len",
        label: "domy.length  (tyle razy, ile jest domów)",
        correct: true,
        rage: 0,
        reaction: "Pętla wykonuje się dokładnie 3 razy i kończy pracę. Sanie lecą dalej!",
      },
      {
        id: "inf",
        label: "Infinity  (w nieskończoność)",
        correct: false,
        rage: 20,
        effect: "xmas-loop",
        reaction: "Sanie wpadły w nieskończoną pętlę! W kominie jest już 400 prezentów.",
      },
      {
        id: "neg",
        label: "-1  (ani razu)",
        correct: false,
        rage: 20,
        reaction: "Pętla nie wykonała się ani razu. Nikt nie dostał prezentu!",
      },
      {
        id: "self",
        label: "i + 1  (warunek zawsze prawdziwy)",
        correct: false,
        rage: 25,
        reaction: "i zawsze będzie mniejsze niż i + 1. Pętla nigdy się nie skończy!",
      },
    ],
    funFact:
      "Pętla for pozwala powtórzyć czynność dokładnie tyle razy, ile trzeba — bez ręcznego kopiowania tego samego kodu.",
  },
  {
    id: "warunek",
    title: "Grzeczne czy niegrzeczne?",
    art: "warunek",
    kind: "choice",
    santa:
      "Robot pakujący prezenty oszalał! Daje rózgi grzecznym dzieciom, a prezenty tym, które rozrabiały. Sprawdź warunek w kodzie i znajdź błąd.",
    prompt: "Co trzeba poprawić w tym warunku?",
    codeTitle: "grzecznosc.ts",
    code: ["if (punktyGrzecznosci < 50) {", "  dajPrezent();", "} else {", "  dajRozge();", "}"],
    options: [
      {
        id: "zero",
        label: "Zmienić < na == 0 (prezent tylko przy 0 punktów)",
        correct: false,
        rage: 20,
        reaction: "Teraz prezent dostaje tylko ten, kto ma okrągłe zero punktów.",
      },
      {
        id: "del",
        label: "Usunąć else i rozdawać same prezenty",
        correct: false,
        rage: 20,
        reaction: "Renifery popierają, ale Mikołaj mówi, że zasady muszą być!",
      },
      {
        id: "ge",
        label: "Zmienić < na >= (prezent od 50 punktów w górę)",
        correct: true,
        rage: 0,
        reaction: "Brawo! Ktoś odwrócił znak większości. Teraz grzeczni dostają prezenty.",
      },
      {
        id: "sleep",
        label: "Zamienić dajPrezent() na idzSpac()",
        correct: false,
        rage: 25,
        reaction: "Robot poszedł spać o 23:55. W magazynie cisza jak makiem zasiał.",
      },
    ],
    funFact:
      "Odwrócony znak < zamiast >= to jeden z najczęstszych błędów początkujących programistów. Jeden symbol zmienia cały program.",
  },
  {
    id: "trasa",
    title: "Pierwszy dom na trasie",
    art: "trasa",
    kind: "fill-gap",
    santa:
      "Nawigacja ominęła pierwszy dom z listy i poleciała od razu pod drugi adres! Pamiętaj, od jakiej liczby programiści zaczynają liczenie elementów na liście.",
    prompt: "Co wpisać w miejsce ___, żeby wybrać pierwszy dom?",
    codeTitle: "trasa.ts",
    code: [
      'const domy = ["ul. Śnieżna 1", "ul. Choinkowa 5", "ul. Piernikowa 8"];',
      "const pierwszyDom = domy[___];",
    ],
    options: [
      {
        id: "one",
        label: "1  (jak w zwykłym liczeniu)",
        correct: false,
        rage: 20,
        reaction: "domy[1] to już drugi adres („ul. Choinkowa 5”)!",
      },
      {
        id: "zero",
        label: "0  (programiści liczą od zera)",
        correct: true,
        rage: 0,
        reaction: "Dokładnie! domy[0] to „ul. Śnieżna 1”. Pierwszy prezent dostarczony!",
      },
      {
        id: "three",
        label: "3  (poza listą)",
        correct: false,
        rage: 25,
        reaction: "Poza listą! Nawigacja wyliczyła adres na środku oceanu.",
      },
      {
        id: "minus",
        label: "-1  (zły indeks)",
        correct: false,
        rage: 20,
        reaction: "W tym języku -1 nie działa. Nawigacja kręci głową.",
      },
    ],
    funFact:
      "W większości języków programowania (JavaScript, Python, C++) numerowanie elementów listy zaczyna się od 0, a nie od 1.",
  },
  {
    id: "hotfix",
    title: "Szybka poprawka przed startem",
    art: "hotfix",
    kind: "order",
    santa:
      "Ostatnia usterka! Masz już naprawiony kod na komputerze. Ułóż kroki w dobrej kolejności: najpierw przygotuj i zapisz zmiany, potem je przetestuj, a na końcu wyślij na sanie Mikołaja.",
    prompt: "Klikaj kroki od pierwszego do ostatniego:",
    codeTitle: "terminal",
    code: ["Status: 1 naprawiony plik na komputerze", "Cel: bezpiecznie wysłać poprawkę na sanie"],
    cards: [
      { id: "commit", label: 'git commit -m "naprawa"  (zapisz zmiany w historii)' },
      { id: "add", label: "git add .  (zaznacz naprawione pliki)" },
      { id: "deploy", label: "npm run deploy  (wyślij program na sanie)" },
      { id: "test", label: "npm test  (sprawdź, czy wszystko działa)" },
    ],
    correctOrder: ["add", "commit", "test", "deploy"],
    funFact:
      "Najpierw zapis zmian, potem testy, a na końcu wysłanie programu. Ta kolejność ratuje Święta — i każdy zwykły dzień w pracy programisty.",
  },
];
