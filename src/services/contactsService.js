import { sendToBackend } from './googleSheets';

export const CONTACTS_SPREADSHEET_ID = "1g4z2pTCLoQy2I5Jfwanv7yCJsFrBX36D-qxwLBbd1yo";

// ─── Oficjalna Baza Starostów Samorządu WSKZ (SSOT Seed) ────────────────────
// Model danych przechowuje ZAWSZE pełne dane teleadresowe.
// Maskowanie i ochrona prywatności (RODO) realizowane są dynamicznie w widoku (View Layer).
export const SEED_STAROSTOWIE = [
  {
    id: "ST-001",
    category: "starostowie",
    name: "Marta Szewczyk",
    role: "Starosta Grupy",
    field: "Administracja",
    mode: "Niestacjonarne (I stopnia)",
    year: "III rok",
    semester: "Semestr 5",
    group: "5-1",
    phone: "+48 690 919 059",
    emailUczelniany: "",
    emailPrywatny: "martas1313@wp.pl",
    email: "martas1313@wp.pl",
    rodoStatus: "Zgoda aktywna",
    startDate: "2026-10-25",
    endDate: "",
    notes: "Zgłoszenie z dokumentu Starosta grupy 5.1.pdf; alt. e-mail: adm_wskk2025@wp.pl"
  },
  {
    id: "ST-002",
    category: "starostowie",
    name: "Tomasz Ryszanek",
    role: "Starosta Grupy",
    field: "Administracja publiczna",
    mode: "Niestacjonarne (II stopnia)",
    year: "II rok",
    semester: "Semestr 5",
    group: "5-2",
    phone: "+48 723 375 339",
    emailUczelniany: "",
    emailPrywatny: "andzwek@o2.pl",
    email: "andzwek@o2.pl",
    rodoStatus: "Zgoda aktywna",
    startDate: "2026-10-24",
    endDate: "",
    notes: "Zgłoszenie z dokumentu Starosta grupy 5.2.pdf"
  },
  {
    id: "ST-003",
    category: "starostowie",
    name: "Karolina Mruzik",
    role: "Starosta Grupy",
    field: "Administracja",
    mode: "Niestacjonarne (I stopnia)",
    year: "II rok",
    semester: "Semestr 3",
    group: "Grupa administracyjna",
    phone: "+48 486 861 468",
    emailUczelniany: "",
    emailPrywatny: "karolina.mruzik34@gmail.com",
    email: "karolina.mruzik34@gmail.com",
    rodoStatus: "Zgoda aktywna",
    startDate: "2026-10-24",
    endDate: "",
    notes: "Zgłoszenie ze zdjęcia oświadczenia"
  },
  {
    id: "ST-004",
    category: "starostowie",
    name: "Aleksandra Gadalińska",
    role: "Starosta Grupy",
    field: "Psychologia (psychologia sądowa)",
    mode: "Niestacjonarne (I stopnia)",
    year: "III rok",
    semester: "Semestr 6",
    group: "PS_PS 6-1 26_27Z",
    phone: "+48 792 264 509",
    emailUczelniany: "",
    emailPrywatny: "",
    email: "",
    rodoStatus: "Oczekuje na podpis",
    startDate: "",
    endDate: "",
    notes: "Zgłoszenie e-mail; Psychologia sądowa (licencjackie, ostatni semestr, sygn. DK/2026/10/27)"
  },
  {
    id: "ST-005",
    category: "starostowie",
    name: "Beata Bytof-Szpera",
    role: "Starosta Grupy",
    field: "Administracja i Turystyka",
    mode: "Niestacjonarne (I stopnia)",
    year: "III rok",
    semester: "Semestr 5",
    group: "ADM_TiR 5-1 26_27Z",
    phone: "+48 502 268 072",
    emailUczelniany: "",
    emailPrywatny: "beata.bytof.szpera@gmail.com",
    email: "beata.bytof.szpera@gmail.com",
    rodoStatus: "Oczekuje na podpis",
    startDate: "",
    endDate: "",
    notes: "Zgłoszenie przekazane przez dr Katarzynę Majchrzak (sygn. DK/2026/10/21)"
  },
  {
    id: "ST-006",
    category: "starostowie",
    name: "Natalia Wiśniewska",
    role: "Starosta Grupy",
    field: "Administracja i Turystyka",
    mode: "Niestacjonarne (I stopnia)",
    year: "III rok",
    semester: "Semestr 6",
    group: "ADM_TiR 6-1 26_27Z",
    phone: "",
    emailUczelniany: "",
    emailPrywatny: "natalia.wisniewska@o2.pl",
    email: "natalia.wisniewska@o2.pl",
    rodoStatus: "Oczekuje na podpis",
    startDate: "",
    endDate: "",
    notes: "Zgłoszenie przekazane przez dr Katarzynę Majchrzak (sygn. DK/2026/10/20)"
  },
  {
    id: "ST-007",
    category: "starostowie",
    name: "Paula Bereś",
    role: "Starosta Grupy",
    field: "Zarządzanie",
    mode: "Niestacjonarne (I stopnia)",
    year: "I rok",
    semester: "Semestr 1",
    group: "ZR1-6",
    phone: "+48 574 260 102",
    emailUczelniany: "",
    emailPrywatny: "beres.paula91@gmail.com",
    email: "beres.paula91@gmail.com",
    rodoStatus: "Zgoda aktywna",
    startDate: "2026-10-17",
    endDate: "",
    notes: "Zgłoszenie z dokumentu Oświadczenie starosty gr ZR1-6 P. Paula.pdf"
  },
  {
    id: "ST-008",
    category: "starostowie",
    name: "Michał Worek",
    role: "Starosta Grupy",
    field: "Zarządzanie / Finanse i rachunkowość",
    mode: "Niestacjonarne (I stopnia)",
    year: "I rok",
    semester: "Semestr 1",
    group: "ZR1-5",
    phone: "+48 798 681 297",
    emailUczelniany: "",
    emailPrywatny: "tempname1322.24@anet.pl",
    email: "tempname1322.24@anet.pl",
    rodoStatus: "Zgoda aktywna",
    startDate: "2026-10-17",
    endDate: "",
    notes: "Zgłoszenie z dokumentu Oświadczenie starosty gr ZR1-5 P. Michał.pdf"
  },
  {
    id: "ST-009",
    category: "starostowie",
    name: "Maja Piecka",
    role: "Starosta Grupy",
    field: "Turystyka i rekreacja",
    mode: "Niestacjonarne (I stopnia)",
    year: "I rok",
    semester: "Semestr 1",
    group: "TiR 1",
    phone: "+48 431 807 856",
    emailUczelniany: "",
    emailPrywatny: "maja.piecka2@gmail.com",
    email: "maja.piecka2@gmail.com",
    rodoStatus: "Zgoda aktywna",
    startDate: "2026-10-18",
    endDate: "",
    notes: "Zgłoszenie z dokumentu M_Piecka AMD.pdf"
  },
  {
    id: "ST-010",
    category: "starostowie",
    name: "Marcin Chodara",
    role: "Starosta Grupy",
    field: "Zarządzanie",
    mode: "Niestacjonarne (I stopnia)",
    year: "I rok",
    semester: "",
    group: "",
    phone: "+48 516 458 960",
    emailUczelniany: "",
    emailPrywatny: "marcinchodara10@gmail.com",
    email: "marcinchodara10@gmail.com",
    rodoStatus: "Zgoda aktywna",
    startDate: "2026-11-08",
    endDate: "",
    notes: "img20261109_14295563.pdf"
  },
  {
    id: "ST-011",
    category: "starostowie",
    name: "Martyna Bajer",
    role: "Starosta Grupy",
    field: "Administracja",
    mode: "Niestacjonarne (I stopnia)",
    year: "III rok",
    semester: "",
    group: "",
    phone: "+48 514 338 878",
    emailUczelniany: "",
    emailPrywatny: "martynabajer@gmail.com",
    email: "martynabajer@gmail.com",
    rodoStatus: "Zgoda aktywna",
    startDate: "2026-11-07",
    endDate: "",
    notes: "8_11.tiff"
  },
  {
    id: "ST-012",
    category: "starostowie",
    name: "Monika Brzezicha",
    role: "Starosta Grupy",
    field: "Administracja",
    mode: "Niestacjonarne (I stopnia)",
    year: "I rok",
    semester: "",
    group: "",
    phone: "+48 607 367 311",
    emailUczelniany: "",
    emailPrywatny: "mika13586@interia.pl",
    email: "mika13586@interia.pl",
    rodoStatus: "Zgoda aktywna",
    startDate: "2026-11-08",
    endDate: "",
    notes: "8_11_B.tiff"
  },
  {
    id: "ST-013",
    category: "starostowie",
    name: "Jan Matuszak",
    role: "Starosta Roku",
    field: "Informatyka (Sztuczna inteligencja i ML)",
    mode: "Niestacjonarne (I stopnia)",
    year: "I rok",
    semester: "Semestr 1",
    group: "1-2",
    phone: "+48 577 750 584",
    emailUczelniany: "",
    emailPrywatny: "jan.matuszak@gmail.com",
    email: "jan.matuszak@gmail.com",
    rodoStatus: "Zgoda aktywna",
    startDate: "2026-10-25",
    endDate: "",
    notes: "Wydział Administracji, Zarządzania i Informatyki (WAZI). Oświadczenie z 25.10.2026 r. (Wrocław), Załącznik nr 1 (plik 1-2 Matuszak Jan.pdf)"
  },
  {
    id: "ST-014",
    category: "starostowie",
    name: "Igor Sikorski",
    role: "Starosta Roku",
    field: "Bazy danych, data science i analityka biznesowa",
    mode: "Niestacjonarne (I stopnia)",
    year: "I rok",
    semester: "Semestr 1",
    group: "1-3",
    phone: "+48 515 352 393",
    emailUczelniany: "",
    emailPrywatny: "i.sikorski@o2.pl",
    email: "i.sikorski@o2.pl",
    rodoStatus: "Zgoda aktywna",
    startDate: "2026-10-25",
    endDate: "",
    notes: "Wydział Administracji, Zarządzania i Informatyki (WAZI). Oświadczenie z 25.10.2026 r. (Wrocław), Załącznik nr 1 (plik 1-3 Sikorski Igor.pdf)"
  },
  {
    id: "ST-015",
    category: "starostowie",
    name: "Dawid Tobias",
    role: "Starosta Roku",
    field: "Administracja",
    mode: "Niestacjonarne (I stopnia)",
    year: "I rok",
    semester: "Semestr 1",
    group: "",
    phone: "+48 577 349 308",
    emailUczelniany: "",
    emailPrywatny: "dawid.tobias@onet.eu",
    email: "dawid.tobias@onet.eu",
    rodoStatus: "Zgoda aktywna",
    startDate: "2026-11-14",
    endDate: "",
    notes: "Wydział Administracji, Zarządzania i Informatyki (WAZI). Oświadczenie z 14.11.2026 r. (Wrocław), Załącznik nr 1. Alt. tel: +49 174 373 4826"
  },
  {
    id: "ST-016",
    category: "starostowie",
    name: "Krzysztof Malesa",
    role: "Starosta Roku",
    field: "Administracja",
    mode: "Niestacjonarne (I stopnia)",
    year: "I rok",
    semester: "Semestr 1",
    group: "1-12-26/27Z",
    phone: "+48 695 908 258",
    emailUczelniany: "",
    emailPrywatny: "krzysztof.malesa@gmail.com",
    email: "krzysztof.malesa@gmail.com",
    rodoStatus: "Zgoda aktywna",
    startDate: "2026-11-15",
    endDate: "",
    notes: "Wydział Administracji, Zarządzania i Informatyki (WAZI). Oświadczenie z 15.11.2026 r. (Wrocław), Załącznik nr 1 (adnotacja: 1-12-26/27Z)"
  },
  {
    id: "ST-017",
    category: "starostowie",
    name: "Adam Grześkowiak",
    role: "Starosta Roku",
    field: "Administracja publiczna",
    mode: "Niestacjonarne (I stopnia)",
    year: "II rok",
    semester: "",
    group: "ADM 3-2",
    phone: "+48 533 133 287",
    emailUczelniany: "",
    emailPrywatny: "adam.grzeskowiak24@gmail.com",
    email: "adam.grzeskowiak24@gmail.com",
    rodoStatus: "Zgoda aktywna",
    startDate: "2026-11-07",
    endDate: "",
    notes: "Oświadczenie z 07.11.2026 r. (Wrocław), Załącznik nr 1, grupa ADM 3-2"
  },
  {
    id: "ST-018",
    category: "starostowie",
    name: "Maja Stanisz",
    role: "Starosta Roku",
    field: "Administracja",
    mode: "Niestacjonarne (I stopnia)",
    year: "II rok",
    semester: "",
    group: "ADM 3-4",
    phone: "+48 795 343 074",
    emailUczelniany: "",
    emailPrywatny: "moskinaski.s@wp.pl",
    email: "moskinaski.s@wp.pl",
    rodoStatus: "Zgoda aktywna",
    startDate: "2026-11-07",
    endDate: "",
    notes: "Oświadczenie z 07.11.2026 r., Załącznik nr 1, grupa ADM 3-4 (do weryfikacji pisowni nazwiska i e-maila ze skanu odręcznego)"
  },
  {
    id: "ST-019",
    category: "starostowie",
    name: "Konrad Drabik",
    role: "Starosta Roku",
    field: "Administracja Publiczna",
    mode: "Niestacjonarne (I stopnia)",
    year: "I rok",
    semester: "Semestr 1",
    group: "",
    phone: "+48 519 519 094",
    emailUczelniany: "",
    emailPrywatny: "k543dr@gmail.com",
    email: "k543dr@gmail.com",
    rodoStatus: "Zgoda aktywna",
    startDate: "2026-12-08",
    endDate: "",
    notes: "Oświadczenie z 08.12.2026 r. (Opoczno), Załącznik nr 1"
  },
  {
    id: "ST-020",
    category: "starostowie",
    name: "Katarzyna Machała",
    role: "Starosta Roku",
    field: "Prawo w biznesie",
    mode: "Niestacjonarne (I stopnia)",
    year: "I rok",
    semester: "",
    group: "PRB 2-8",
    phone: "+48 603 870 272",
    emailUczelniany: "",
    emailPrywatny: "machala.katarzyna26@gmail.com",
    email: "machala.katarzyna26@gmail.com",
    rodoStatus: "Zgoda aktywna",
    startDate: "2026-11-22",
    endDate: "",
    notes: "Oświadczenie z 22.11.2026 r. (Wrocław), Załącznik nr 1, grupa PRB 2-8"
  },
  {
    id: "ST-021",
    category: "starostowie",
    name: "Krystian Pawlik",
    role: "Starosta Roku",
    field: "Prawo w biznesie",
    mode: "Niestacjonarne (I stopnia)",
    year: "II rok",
    semester: "",
    group: "PRB 3-10",
    phone: "+48 503 554 566",
    emailUczelniany: "",
    emailPrywatny: "Pawlik.krystian.1988@gmail.com",
    email: "Pawlik.krystian.1988@gmail.com",
    rodoStatus: "Zgoda aktywna",
    startDate: "2026-11-21",
    endDate: "",
    notes: "Oświadczenie z 21.11.2026 r. (Wrocław), Załącznik nr 1, grupa PRB 3-10"
  },
  {
    id: "ST-022",
    category: "starostowie",
    name: "Natanael Brewczyński",
    role: "Starosta Grupy",
    field: "Administracja",
    mode: "Niestacjonarne (I stopnia)",
    year: "I rok",
    semester: "Semestr 1",
    group: "ADM 1-7 26_27Z",
    phone: "+48 789 089 032",
    emailUczelniany: "",
    emailPrywatny: "natbre.student@gmail.com",
    email: "natbre.student@gmail.com",
    rodoStatus: "Zgoda aktywna",
    startDate: "2026-11-07",
    endDate: "",
    notes: "Oświadczenie odręczne z 07.11.2026 r. (Wrocław), grupa ADM 1-7 26_27Z (DK/2026/12/04)"
  },
  {
    id: "ST-023",
    category: "starostowie",
    name: "Monika Wnuk",
    role: "Starosta Grupy",
    field: "Administracja",
    mode: "Niestacjonarne (I stopnia)",
    year: "I rok",
    semester: "",
    group: "ADM 1-7 26-27Z",
    phone: "+48 508 214 538",
    emailUczelniany: "",
    emailPrywatny: "monikawnuk2@wp.pl",
    email: "monikawnuk2@wp.pl",
    rodoStatus: "Zgoda aktywna",
    startDate: "2026-11-07",
    endDate: "",
    notes: "Oświadczenie odręczne z 07.11.2026 r. (Wrocław). Na skanie wpisana grupa ADM 1-7 26-27Z (w mailu DK/2026/12/04 wskazana grupa ADM 3-3)"
  },
  {
    id: "ST-024",
    category: "starostowie",
    name: "Tomasz Kopacz",
    role: "Starosta Roku",
    field: "Kryminalistyka i zwalczanie przestępczości",
    mode: "Niestacjonarne (I stopnia)",
    year: "I rok",
    semester: "Semestr 1",
    group: "",
    phone: "+48 663 547 705",
    emailUczelniany: "",
    emailPrywatny: "tomasz.kopacz.kontakt@wp.pl",
    email: "tomasz.kopacz.kontakt@wp.pl",
    rodoStatus: "Zgoda aktywna",
    startDate: "2026-11-28",
    endDate: "",
    notes: "Oświadczenie z 28.11.2026 r. (Wrocław), Załącznik nr 1"
  },
  {
    id: "ST-025",
    category: "starostowie",
    name: "Agnieszka Walczyk",
    role: "Starosta Roku",
    field: "Informatyka",
    mode: "Niestacjonarne (I stopnia)",
    year: "II rok",
    semester: "",
    group: "",
    phone: "+48 668 182 739",
    emailUczelniany: "",
    emailPrywatny: "agnieszkawalczyk.sc@gmail.com",
    email: "agnieszkawalczyk.sc@gmail.com",
    rodoStatus: "Zgoda aktywna",
    startDate: "2026-11-14",
    endDate: "",
    notes: "Oświadczenie z 14.11.2026 r. (Wrocław), Załącznik nr 1"
  },
  {
    id: "ST-026",
    category: "starostowie",
    name: "Piotr Rudnicki",
    role: "Starosta Roku",
    field: "Mechatronika",
    mode: "Niestacjonarne (I stopnia)",
    year: "II rok",
    semester: "",
    group: "",
    phone: "+48 503 745 910",
    emailUczelniany: "",
    emailPrywatny: "piotrrudnicki42@gmail.com",
    email: "piotrrudnicki42@gmail.com",
    rodoStatus: "Zgoda aktywna",
    startDate: "2026-11-14",
    endDate: "",
    notes: "Oświadczenie z 14.11.2026 r. (Wrocław), Załącznik nr 1"
  },
  {
    id: "ST-027",
    category: "starostowie",
    name: "Wiktoria Jaśkiewicz",
    role: "Starosta Grupy",
    field: "Informatyka (Programowanie i AI)",
    mode: "Niestacjonarne (I stopnia)",
    year: "I rok",
    semester: "Semestr 1",
    group: "INF 1-10 26-27Z",
    phone: "+48 536 581 944",
    emailUczelniany: "",
    emailPrywatny: "wiktoria.cieszkowska1@gmail.com",
    email: "wiktoria.cieszkowska1@gmail.com",
    rodoStatus: "Zgoda aktywna",
    startDate: "2026-11-28",
    endDate: "",
    notes: "Oświadczenie z 28.11.2026 r. (Wrocław), Załącznik nr 1, grupa INF 1-10 26-27Z (do weryfikacji pisowni nazwiska ze skanu odręcznego)"
  },
  {
    id: "ST-028",
    category: "starostowie",
    name: "Sebastian Buhk",
    role: "Starosta Grupy",
    field: "Informatyka",
    mode: "Niestacjonarne (I stopnia)",
    year: "I rok",
    semester: "Semestr 1",
    group: "INF 1-9 26-27Z",
    phone: "+48 732 793 828",
    emailUczelniany: "",
    emailPrywatny: "b.komp.serwis@gmail.com",
    email: "b.komp.serwis@gmail.com",
    rodoStatus: "Zgoda aktywna",
    startDate: "2026-11-28",
    endDate: "",
    notes: "Oświadczenie z 28.11.2026 r. (Wrocław), Załącznik nr 1, grupa INF 1-9 26-27Z"
  }
];

// ─── Oficjalna Baza Władz Uczelni, Dziekanatów i Instytutów WSKZ ─────────────
export const SEED_FACULTY_CONTACTS = [
  {
    id: "FAC-001",
    category: "faculty",
    name: "dr Bogna Bartosz",
    title: "Prorektor ds. Studenckich",
    unit: "Rektorat WSKZ",
    email: "bogna.bartosz@wskz.pl",
    phone: "+48 71 395 84 00",
    officeHours: "Środy 12:00 - 14:00 (po uprzednim zapisie)",
    relatedFields: "Wszystkie wydziały i kierunki studiów",
    notes: "Nadzór nad sprawami studenckimi, stypendiami i samorządem"
  },
  {
    id: "FAC-002",
    category: "faculty",
    name: "dr Łukasz Cymbaluk",
    title: "Prodziekan ds. Studenckich",
    unit: "Wydział Administracji, Zarządzania i Informatyki (WAZI)",
    email: "lukasz.cymbaluk@wskz.pl",
    phone: "+48 739 152 840",
    officeHours: "Czwartki 14:00 - 16:00 / soboty zjazdowe",
    relatedFields: "Administracja, Zarządzanie, Informatyka",
    notes: "Bezpośredni kontakt dla Samorządu i Starostów WAZI"
  },
  {
    id: "FAC-003",
    category: "faculty",
    name: "dr Krzysztof Siuda",
    title: "Prodziekan ds. Jakości Kształcenia",
    unit: "Wydział Psychologii",
    email: "krzysztof.siuda@wskz.pl",
    phone: "+48 71 395 84 15",
    officeHours: "Wtorki 10:00 - 12:00",
    relatedFields: "Psychologia (jednolite magisterskie, licencjat, specjalności)",
    notes: "Opiniowanie wniosków o urlopy dziekańskie i indywidualną organizację studiów"
  },
  {
    id: "FAC-004",
    category: "faculty",
    name: "dr Sylwia Zakrzewska",
    title: "Prodziekan",
    unit: "Wydział Prawa, Bezpieczeństwa i Kryminologii (WPBik)",
    email: "sylwia.zakrzewska@wskz.pl",
    phone: "+48 71 395 84 20",
    officeHours: "Poniedziałki 11:00 - 13:00",
    relatedFields: "Prawo, Bezpieczeństwo wewnętrzne, Kryminologia",
    notes: "Uzgodnienia dotyczące harmonogramów i informatorów studenckich"
  },
  {
    id: "FAC-005",
    category: "faculty",
    name: "dr Magdalena El Ghamari",
    title: "Prodziekan WPBik",
    unit: "Wydział Prawa, Bezpieczeństwa i Kryminologii (WPBik)",
    email: "magdalena.elghamari@wskz.pl",
    phone: "+48 71 395 84 22",
    officeHours: "Piątki 13:00 - 15:00",
    relatedFields: "Kryminologia, Peacebuilding, Bezpieczeństwo",
    notes: "Koordynacja programów międzynarodowych i wykładów otwartych"
  },
  {
    id: "FAC-006",
    category: "faculty",
    name: "dr Kamil Stępniak",
    title: "Dziekan Wydziału",
    unit: "Wydział Nauk Społecznych i Technicznych (WNS)",
    email: "kamil.stepniak@wskz.pl",
    phone: "+48 71 395 84 05",
    officeHours: "Do uzgodnienia przez sekretariat",
    relatedFields: "Kierunki społeczne i humanistyczne WNS",
    notes: "Procedury wyborcze, ordynacja wyborcza starostów"
  },
  {
    id: "FAC-007",
    category: "faculty",
    name: "dr Katarzyna Majchrzak",
    title: "Adiunkt / Koordynator",
    unit: "Instytut Administracji i Nauk o Polityce",
    email: "katarzyna.majchrzak@wskz.pl",
    phone: "",
    officeHours: "Dyżury zjazdowe",
    relatedFields: "Administracja i Turystyka",
    notes: "Koordynacja zgłoszeń starostów kierunku Administracja i Turystyka"
  },
  {
    id: "FAC-008",
    category: "faculty",
    name: "Biuro Dziekana Wydz. AdmZarzInf",
    title: "Biuro Dziekana (WAZI)",
    unit: "Wydział Administracji, Zarządzania i Informatyki",
    email: "biuro.dziekanawazi@wskz.pl",
    phone: "+48 71 395 84 10",
    officeHours: "Pn-Pt 08:00 - 16:00, Sob-Ndz zjazdowe 08:00 - 15:00",
    relatedFields: "Administracja, Zarządzanie, Informatyka",
    notes: "Oficjalny kanał kancelaryjny dziekanatu WAZI"
  },
  {
    id: "FAC-009",
    category: "faculty",
    name: "Biuro Dziekana Wydz. PrBezpKrym",
    title: "Biuro Dziekana (WPBik)",
    unit: "Wydział Prawa, Bezpieczeństwa i Kryminologii",
    email: "biuro.dziekanawpbik@wskz.pl",
    phone: "+48 71 395 84 12",
    officeHours: "Pn-Pt 08:00 - 16:00, Sob-Ndz zjazdowe 08:00 - 15:00",
    relatedFields: "Prawo, Bezpieczeństwo wewnętrzne, Kryminologia",
    notes: "Oficjalny kanał kancelaryjny dziekanatu WPBik"
  },
  {
    id: "FAC-010",
    category: "faculty",
    name: "Dziekanat Wydziału Psychologii",
    title: "Dziekanat Psychologii",
    unit: "Wydział Psychologii WSKZ",
    email: "dziekanat.psychologia@wskz.pl",
    phone: "+48 71 395 84 14",
    officeHours: "Pn-Pt 08:00 - 16:00, Sob-Ndz zjazdowe 08:00 - 15:00",
    relatedFields: "Psychologia",
    notes: "Obsługa toku studiów psychologicznych"
  },
  {
    id: "FAC-011",
    category: "faculty",
    name: "Dział Wsparcia IT WSKZ",
    title: "Helpdesk IT",
    unit: "Dział IT / Platforma E-learningowa",
    email: "it@wskz.pl",
    phone: "+48 71 395 84 50",
    officeHours: "Pn-Pt 07:00 - 20:00, Sob-Ndz 08:00 - 18:00",
    relatedFields: "Wszystkie kierunki (platforma, konta studenckie, testy)",
    notes: "Zgłoszenia awarii technicznych, dostępów i platformy e-learningowej"
  }
];

// ─── Oficjalna Baza Kół Naukowych WSKZ (18 Kół) ──────────────────────────────
export const SEED_CLUBS_CONTACTS = [
  {
    id: "KN-001",
    category: "clubs",
    name: "SKN Psychologii Klinicznej",
    faculty: "Wydział Psychologii",
    supervisor: "mgr Tymoteusz Czerhoniak",
    email: "skn.kliniczna@wskz.pl",
    description: "Diagnoza psychologiczna, nozologia zaburzeń psychicznych, metody pomocy psychologicznej oraz studia przypadków klinicznych.",
    status: "Aktywne",
    notes: ""
  },
  {
    id: "KN-002",
    category: "clubs",
    name: "SKN Psychotraumatologii - Integrum",
    faculty: "Wydział Psychologii",
    supervisor: "dr hab. Grażyna Dolińska-Zygmunt",
    email: "kolo.integrum@wskz.pl",
    description: "Badania nad traumą psychiczną, PTSD i CPTSD, interwencja kryzysowa, seminaria psychotraumatologii klinicznej oraz psychoedukacja.",
    status: "Aktywne",
    notes: ""
  },
  {
    id: "KN-003",
    category: "clubs",
    name: "SKN Psychoterapii",
    faculty: "Wydział Psychologii",
    supervisor: "dr Agnieszka Turkiewicz-Maligranda",
    email: "kolo.psychoterapia@gmail.com",
    description: "Rozwój warsztatu terapeutycznego, praca kliniczna w różnych nurtach psychoterapii, studia przypadków i warsztaty praktyczne.",
    status: "Zawieszone",
    notes: "Działalność koła zawieszona"
  },
  {
    id: "KN-004",
    category: "clubs",
    name: "SKN Psychologii Kryminalnej",
    faculty: "Wydział Psychologii",
    supervisor: "Wakat (w trakcie powoływania)",
    email: "skn.kryminalna@wskz.pl",
    description: "Profilowanie sprawców, wiktymologia, psychologia zeznań świadków, motywacja zachowań przestępczych oraz psychologia sądowa.",
    status: "Aktywne",
    notes: ""
  },
  {
    id: "KN-005",
    category: "clubs",
    name: "SKN Psychologii Zachowań Ryzykownych i Uzależnień",
    faculty: "Wydział Psychologii",
    supervisor: "Wakat (w trakcie powoływania)",
    email: "skn.uzaleznienia@wskz.pl",
    description: "Mechanizmy uzależnień behawioralnych i chemicznych, profilaktyka zachowań ryzykownych oraz strategie redukcji szkód.",
    status: "Aktywne",
    notes: ""
  },
  {
    id: "KN-006",
    category: "clubs",
    name: "SKN Psychologii Społecznej i Ewolucyjnej",
    faculty: "Wydział Psychologii",
    supervisor: "dr Wiktoria Jędryczka",
    email: "skn.spoleczna@wskz.pl",
    description: "Badanie mechanizmów wpływu społecznego, psychologia ewolucyjna zachowań interpersonalnych, procesy grupowe i normy kulturowe.",
    status: "Aktywne",
    notes: "Nowy opiekun: dr Wiktoria Jędryczka"
  },
  {
    id: "KN-007",
    category: "clubs",
    name: "SKN Psychoonkologii",
    faculty: "Wydział Psychologii",
    supervisor: "mgr Joanna Głowacka",
    email: "skn.psychoonkologia@wskz.pl",
    description: "Wsparcie psychologiczne pacjentów onkologicznych i ich rodzin, adaptacja do choroby przewlekłej oraz profilaktyka wypalenia.",
    status: "Aktywne",
    notes: ""
  },
  {
    id: "KN-008",
    category: "clubs",
    name: "SKN Psychofizjologii",
    faculty: "Wydział Psychologii",
    supervisor: "Wakat (w trakcie powoływania)",
    email: "skn.psychofizjologia@wskz.pl",
    description: "Biologiczne podstawy procesów psychicznych, biofeedback, neuroobrazowanie oraz reakcje fizjologiczne na stres i emocje.",
    status: "Aktywne",
    notes: ""
  },
  {
    id: "KN-009",
    category: "clubs",
    name: "SKN Psychologii Zdrowia i Środowiska",
    faculty: "Wydział Psychologii",
    supervisor: "mgr Joanna Głowacka",
    email: "psychologia.zdrowia@wskz.pl",
    description: "Wpływ środowiska i stresu na zdrowie psychosomatyczne, profilaktyka zdrowia psychicznego, psychologia ekologiczna i dobrostan.",
    status: "Aktywne",
    notes: ""
  },
  {
    id: "KN-010",
    category: "clubs",
    name: "SKN Seksuologii",
    faculty: "Wydział Psychologii",
    supervisor: "dr Martyna Dziekan, dr Ewa Skupińska",
    email: "kn.seksuologii@wskz.pl",
    description: "Badania nad seksualnością, zdrowiem psychoseksualnym i terapią par (EBP); organizacja konferencji, warsztatów naukowych i Journal Club.",
    status: "Aktywne",
    notes: "Opiekunowie: dr M. Dziekan, dr E. Skupińska"
  },
  {
    id: "KN-011",
    category: "clubs",
    name: "SKN Psychologii Rozwoju Dzieci i Młodzieży",
    faculty: "Wydział Psychologii",
    supervisor: "Wakat (w trakcie powoływania)",
    email: "skn.rozwoj@wskz.pl",
    description: "Prawidłowości i zaburzenia rozwoju poznawczo-emocjonalnego dzieci i młodzieży, metody wsparcia oraz psychologia wychowawcza.",
    status: "Aktywne",
    notes: "Pierwsze spotkanie 13.11"
  },
  {
    id: "KN-012",
    category: "clubs",
    name: "SKN Warsztat Krytycznego Myślenia",
    faculty: "Wydział Psychologii",
    supervisor: "mgr Liwiusz Piurko",
    email: "warsztat.krytycznego@wskz.pl",
    description: "Krytyczna analiza informacji, weryfikacja źródeł naukowych, Journal Club, Klub Książki oraz zwalczanie dezinformacji.",
    status: "Aktywne",
    notes: "Nowy opiekun: mgr Liwiusz Piurko"
  },
  {
    id: "KN-013",
    category: "clubs",
    name: "SKN Reklamy, PR i Marketingu",
    faculty: "Wydział Psychologii",
    supervisor: "Wakat (w trakcie powoływania)",
    email: "kolo.pr@wskz.pl",
    description: "Psychologia w reklamie i marketingu, zachowania konsumenckie, employer branding, wizerunek w social mediach i etyka komunikacji.",
    status: "Aktywne",
    notes: ""
  },
  {
    id: "KN-014",
    category: "clubs",
    name: "KN Geopolitica",
    faculty: "Wydział Nauk Społecznych i Technicznych (WNS)",
    supervisor: "dr Łukasz Cymbaluk",
    email: "geopolitica@wskz.pl",
    description: "Analiza procesów geopolitycznych, bezpieczeństwa międzynarodowego, dyplomacji i konfliktów na świecie; debaty eksperckie oraz seminaria.",
    status: "Aktywne",
    notes: "Opiekun: dr Łukasz Cymbaluk"
  },
  {
    id: "KN-015",
    category: "clubs",
    name: "KN Cyber-AI / Human-AI - Fusion",
    faculty: "Wydział Nauk Społecznych i Technicznych (WNS)",
    supervisor: "Wakat (w trakcie powoływania)",
    email: "cyber.ai@wskz.pl",
    description: "Wpływ sztucznej inteligencji na człowieka i społeczeństwo, interakcja człowiek-komputer (HCI), etyka AI oraz cyberbezpieczeństwo.",
    status: "Aktywne",
    notes: ""
  },
  {
    id: "KN-016",
    category: "clubs",
    name: "KN Prawa Karnego",
    faculty: "Wydział Nauk Społecznych i Technicznych (WNS)",
    supervisor: "Wakat (w trakcie powoływania)",
    email: "kolo.pk@wskz.pl",
    description: "Materialne i procesowe prawo karne, kryminalistyka, symulacje rozpraw sądowych (moot court) oraz analiza orzecznictwa.",
    status: "Aktywne",
    notes: ""
  },
  {
    id: "KN-017",
    category: "clubs",
    name: "KN Administracji Samorządowej",
    faculty: "Wydział Nauk Społecznych i Technicznych (WNS)",
    supervisor: "Wakat (w trakcie powoływania)",
    email: "kolo.ansso@wskz.pl",
    description: "Funkcjonowanie jednostek samorządu terytorialnego, prawo administracyjne, rozwój lokalny i partycypacja obywatelska.",
    status: "Aktywne",
    notes: ""
  },
  {
    id: "KN-018",
    category: "clubs",
    name: "KN HR Next",
    faculty: "Wydział Nauk Społecznych i Technicznych (WNS)",
    supervisor: "Wakat (w trakcie powoływania)",
    email: "hrnext@wskz.pl",
    description: "Nowoczesne zarządzanie zasobami ludzkimi, rekrutacja i talent management, psychologia pracy oraz narzędzia People Analytics.",
    status: "Aktywne",
    notes: ""
  }
];

// ─── Pamięć lokalna (LocalStorage) ──────────────────────────────────────────
const STORAGE_KEY_STAROSTOWIE = 'kanc_contacts_starostowie_v2';
const STORAGE_KEY_FACULTY = 'kanc_contacts_faculty_v1';
const STORAGE_KEY_CLUBS = 'kanc_contacts_clubs_v1';

export function getLocalContacts() {
  try {
    const rawStarostowie = localStorage.getItem(STORAGE_KEY_STAROSTOWIE);
    const rawFaculty = localStorage.getItem(STORAGE_KEY_FACULTY);
    const rawClubs = localStorage.getItem(STORAGE_KEY_CLUBS);

    let starostowie = rawStarostowie ? JSON.parse(rawStarostowie) : SEED_STAROSTOWIE;
    const faculty = rawFaculty ? JSON.parse(rawFaculty) : SEED_FACULTY_CONTACTS;
    const clubs = rawClubs ? JSON.parse(rawClubs) : SEED_CLUBS_CONTACTS;

    // Auto-migracja: jeśli w localStorage znalazły się zamaskowane wartości "•••" ze starej wersji,
    // przywracamy pełne numery telefonów i maile z SEED_STAROSTOWIE
    if (Array.isArray(starostowie)) {
      let migrated = false;
      starostowie = starostowie.map(st => {
        if (st && (String(st.phone || '').includes('•••') || String(st.email || '').includes('@samorzad.wskz.pl'))) {
          const original = SEED_STAROSTOWIE.find(s => s.id === st.id);
          if (original) {
            migrated = true;
            return {
              ...st,
              phone: original.phone,
              email: original.email,
              emailPrywatny: original.emailPrywatny,
              emailUczelniany: original.emailUczelniany,
            };
          }
        }
        return st;
      });
      // Auto-migracja: dołączanie nowych rekordów z SEED_STAROSTOWIE, jeśli jeszcze ich nie ma w pamięci podręcznej
      const existingIds = new Set(starostowie.map(st => st.id));
      const missingSeeds = SEED_STAROSTOWIE.filter(seed => !existingIds.has(seed.id));
      if (missingSeeds.length > 0) {
        starostowie = [...starostowie, ...missingSeeds];
        migrated = true;
      }

      if (migrated) {
        try {
          localStorage.setItem(STORAGE_KEY_STAROSTOWIE, JSON.stringify(starostowie));
        } catch {}
      }
    }

    return { starostowie, faculty, clubs };
  } catch (e) {
    console.warn("Błąd odczytu kontaktów z localStorage:", e);
    return {
      starostowie: SEED_STAROSTOWIE,
      faculty: SEED_FACULTY_CONTACTS,
      clubs: SEED_CLUBS_CONTACTS,
    };
  }
}

export function saveLocalContact(category, contact) {
  const current = getLocalContacts();
  let key = STORAGE_KEY_STAROSTOWIE;
  let list = [...current.starostowie];

  if (category === 'faculty') {
    key = STORAGE_KEY_FACULTY;
    list = [...current.faculty];
  } else if (category === 'clubs') {
    key = STORAGE_KEY_CLUBS;
    list = [...current.clubs];
  }

  const existingIdx = list.findIndex(c => c.id === contact.id);
  if (existingIdx >= 0) {
    list[existingIdx] = { ...list[existingIdx], ...contact };
  } else {
    list.unshift(contact);
  }

  try {
    localStorage.setItem(key, JSON.stringify(list));
  } catch (e) {
    console.warn("Błąd zapisu kontaktu do localStorage:", e);
  }

  // Wyślij w tle do Google Apps Script
  sendToBackend({
    action: "zapisz_kontakt",
    kategoria: category,
    kontakt: contact
  }).catch(err => {
    console.warn("Zapis kontaktu do chmury nie powiódł się (zapisano lokalnie):", err);
  });

  return list;
}

// ─── Pomocnik autouzupełniania dla Dziennika Korespondencji ──────────────────
export function getAddressBookAutocompleteOptions() {
  const { starostowie, faculty, clubs } = getLocalContacts();
  const options = [];

  // Władze i Administracja
  faculty.forEach(f => {
    options.push({
      label: `${f.name} (${f.title})`,
      searchStr: `${f.name} ${f.title} ${f.unit} ${f.email}`.toLowerCase(),
      recipientName: `${f.name} (${f.title})`,
      institution: f.unit || "Wyższa Szkoła Kształcenia Zawodowego we Wrocławiu",
      email: f.email,
      phone: f.phone,
      type: "faculty",
      badge: "Władze / Administracja"
    });
  });

  // Starostowie
  starostowie.forEach(s => {
    const groupStr = s.group ? `gr. ${s.group}` : '';
    const fieldStr = s.field ? s.field : '';
    const label = `${s.name} (${s.role || 'Starosta'}${groupStr ? `, ${groupStr}` : ''}${fieldStr ? `, ${fieldStr}` : ''})`;
    options.push({
      label,
      searchStr: `${s.name} ${s.role} ${s.field} ${s.group} ${s.email || ''} ${s.phone || ''}`.toLowerCase(),
      recipientName: label,
      institution: `Wyższa Szkoła Kształcenia Zawodowego • ${s.field || 'Student'}`,
      email: s.email || s.emailPrywatny || s.emailUczelniany,
      phone: s.phone,
      type: "starosta",
      badge: "Starosta"
    });
  });

  // Koła Naukowe
  clubs.forEach(c => {
    const supervisorStr = c.supervisor ? `opiekun: ${c.supervisor}` : '';
    const label = `${c.name} (${supervisorStr || c.faculty})`;
    options.push({
      label,
      searchStr: `${c.name} ${c.supervisor || ''} ${c.faculty || ''} ${c.email || ''}`.toLowerCase(),
      recipientName: label,
      institution: `Koło Naukowe WSKZ • ${c.faculty || ''}`,
      email: c.email,
      type: "club",
      badge: "Koło Naukowe"
    });
  });

  return options;
}
