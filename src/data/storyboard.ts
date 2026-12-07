export type HudAlign = 'left' | 'right' | 'center' | 'bottom';

export interface FormulaBlock {
  tex: string;
  tone?: 'neutral' | 'accent' | 'danger';
}

export interface StatChip {
  label: string;
  value: string;
  tone?: 'neutral' | 'accent' | 'danger';
}

export interface ShotSpec {
  id: number;
  code: string;
  station: number;
  kicker: string;
  kickerTone?: 'accent' | 'danger';
  sampleTag?: string;
  title: string;
  subtitle?: string;
  body?: string;
  formulas?: FormulaBlock[];
  stats?: StatChip[];
  note?: string;
  econ?: { label: string; title: string; text: string; source?: string };
  noteTone?: 'accent' | 'danger';
  isHero?: boolean;
  isCheatsheet?: boolean;
  align: HudAlign;
  camPos: [number, number, number];
  camTarget: [number, number, number];
}

export const SHOTS: ShotSpec[] = [
  // 01. Intro (Station 0 at x=0)
  {
    id: 0,
    code: '01',
    station: 0,
    kicker: 'MATURA ROZSZERZONA // ZAGADNIENIE 3',
    title: 'Średnia kłamie.',
    subtitle: 'Statystyka w ekonomii, na rynku pracy i na giełdzie',
    body: 'Stanisław Jasiński',
    isHero: true,
    econ: { label: 'O CZYM TO JEST', title: 'Liczby, którymi rządzi gospodarka', text: '„Średnia krajowa”, inflacja, indeksy giełdowe, wyniki funduszy — każda z tych liczb to średnia, mediana albo prawdopodobieństwo. Pokażę, kiedy mówią prawdę, a kiedy wprowadzają w błąd.' },
    align: 'left',
    camPos: [-3.4, 2.4, 14.5],
    camTarget: [-3.2, 1.3, 0],
  },

  // 02. Zadanie główne: n = 24 (Station 1 at x=40)
  {
    id: 1,
    code: '02',
    station: 1,
    kicker: 'TEST W KLASIE // KROK 1',
    title: 'Liczba uczniów: n = 24',
    body: 'Rozkład punktów od 1 do 6 (2, 4, 6, 7, 3, 2 uczniów) tworzy sześć szklanych kolumn.',
    formulas: [{ tex: String.raw`n = 2 + 4 + 6 + 7 + 3 + 2 = 24`, tone: 'accent' }],
    stats: [{ label: 'Wszystkich uczniów |Ω|', value: '24', tone: 'accent' }],
    econ: { label: 'W GOSPODARCE', title: 'Rozkład to podstawa każdej analizy', text: 'Tak samo jak tu liczymy uczniów z każdym wynikiem, GUS dzieli pracowników na przedziały płac, a sklep internetowy klientów według liczby gwiazdek w opiniach.' },
    align: 'left',
    camPos: [36.4, 3.6, 15.2],
    camTarget: [36.6, 1.7, 0],
  },

  // 03. Zadanie główne: średnia jako punkt równowagi (Station 1 at x=40)
  {
    id: 2,
    code: '03',
    station: 1,
    kicker: 'TEST W KLASIE // KROK 2',
    title: 'Średnia jako środek ciężkości',
    body: 'Słupki stoją na belce wagi. Trójkątne podparcie wypada dokładnie w 83/24 ≈ 3,46.',
    formulas: [
      {
        tex: String.raw`\begin{aligned}\bar{x} &= \dfrac{1\cdot 2 + 2\cdot 4 + 3\cdot 6 + 4\cdot 7 + 5\cdot 3 + 6\cdot 2}{24} \\ &= \dfrac{83}{24} \approx 3{,}46\end{aligned}`,
        tone: 'accent',
      },
    ],
    stats: [{ label: 'Średnia ważona liczbą uczniów', value: '83/24 ≈ 3,46', tone: 'accent' }],
    econ: { label: 'W GOSPODARCE', title: 'Ocena produktu 4,6★ to ta sama średnia ważona', text: 'Średnia ocena w sklepie = suma (gwiazdki × liczba opinii) / liczba opinii. Dokładnie tak, jak tu liczymy 83/24.' },
    align: 'right',
    camPos: [43.6, 2.7, 15.4],
    camTarget: [43.4, 1.6, 0],
  },

  // 04. Zadanie główne: mediana (24 tokens row at z=3.6)
  {
    id: 3,
    code: '04',
    station: 1,
    kicker: 'TEST W KLASIE // KROK 3',
    title: 'Mediana: 24 wyniki w rzędzie',
    body: 'Skumulowane liczebności: 2, 6, 12, 19, 22, 24. Środkowe żetony to 12. (= 3) oraz 13. (= 4).',
    formulas: [{ tex: String.raw`\text{Me} = \dfrac{x_{12} + x_{13}}{2} = \dfrac{3 + 4}{2} = 3{,}5`, tone: 'accent' }],
    stats: [
      { label: '12. i 13. wynik', value: '3 oraz 4' },
      { label: 'Mediana', value: '3,5', tone: 'accent' },
    ],
    econ: { label: 'W GOSPODARCE', title: 'Dlaczego GUS podaje medianę płac', text: 'Mediana dzieli pracowników na dwie równe połowy. W październiku 2024 r. mediana płac wyniosła 6 856,75 zł brutto, a przeciętne wynagrodzenie 8 363,69 zł — mediana była o 18% niższa.', source: 'GUS, rozkład wynagrodzeń, październik 2024' },
    align: 'left',
    camPos: [36.4, 3.2, 16.0],
    camTarget: [36.6, 1.0, 3.6],
  },

  // 05. Zadanie główne: dominanta
  {
    id: 4,
    code: '05',
    station: 1,
    kicker: 'TEST W KLASIE // KROK 4',
    title: 'Dominanta: najczęstszy wynik',
    body: 'Najwyższa szklana kolumna odpowiada wynikowi 4 punkty — uzyskało go 7 uczniów.',
    formulas: [{ tex: String.raw`D = 4 \quad (\text{liczebność: } 7)`, tone: 'accent' }],
    stats: [{ label: 'Dominanta (moda)', value: '4 pkt', tone: 'accent' }],
    econ: { label: 'W GOSPODARCE', title: 'Dominanta w handlu', text: 'Sklep nie zamawia „średniego” rozmiaru butów, tylko najczęściej kupowany. Dominanta mówi, czego trzymać najwięcej w magazynie.' },
    align: 'right',
    camPos: [43.6, 3.8, 15.2],
    camTarget: [43.4, 1.7, 0],
  },

  // 06. Zadanie główne: warunkowe (świat się zawęża)
  {
    id: 5,
    code: '06',
    station: 1,
    kicker: 'TEST W KLASIE // KROK 5A',
    title: 'Świat się zawęża: wynik > 2',
    body: 'Słupki 1 i 2 odlatują ze sceny. Pozostają wyłącznie uczniowie, którzy zdobyli ponad 2 punkty.',
    formulas: [{ tex: String.raw`B = \{\text{wynik} > 2\} \implies |B| = 6 + 7 + 3 + 2 = 18`, tone: 'accent' }],
    stats: [{ label: 'Zawężona przestrzeń |B|', value: '18 uczniów', tone: 'accent' }],
    econ: { label: 'W GOSPODARCE', title: 'Warunek zmienia ryzyko', text: 'Bank nie pyta „jaka jest szansa, że ktoś spłaci kredyt”, tylko „jaka jest szansa, POD WARUNKIEM że ma taką historię w BIK”. Scoring kredytowy to prawdopodobieństwo warunkowe.' },
    align: 'left',
    camPos: [36.4, 3.6, 15.2],
    camTarget: [36.6, 1.7, 0],
  },

  // 07. Zadanie główne: warunkowe P(A|B) = 11/18
  {
    id: 6,
    code: '07',
    station: 1,
    kicker: 'TEST W KLASIE // KROK 5B',
    title: 'Szansa, że wynik ≠ dominanta',
    body: 'Z 18 uczniów wygaszamy słupek 4 (dominantę). Zostają wyniki 3, 5 i 6 (6 + 3 + 2 = 11 osób).',
    formulas: [
      {
        tex: String.raw`P(A \mid B) = \dfrac{P(A \cap B)}{P(B)} = \dfrac{11/24}{18/24} = \dfrac{11}{18} \approx 0{,}61`,
        tone: 'accent',
      },
    ],
    stats: [
      { label: '|A ∩ B|', value: '11' },
      { label: 'P(A | B)', value: '11/18 ≈ 0,61', tone: 'accent' },
    ],
    econ: { label: 'W GOSPODARCE', title: 'Segmentacja klientów', text: 'Marketing robi to samo: zawęża grupę (np. klienci, którzy już kupili) i liczy szansę zakupu tylko wśród nich. Informacja o kliencie zmienia prawdopodobieństwo.' },
    align: 'right',
    camPos: [43.6, 3.6, 15.2],
    camTarget: [43.4, 1.7, 0],
  },

  // 08. Miliarder w barze: 10 osób (Station 2 at x=80)
  {
    id: 7,
    code: '08',
    station: 2,
    kicker: 'ŚREDNIA VS MEDIANA',
    sampleTag: 'Dane przykładowe',
    title: '10 osób w barze',
    body: 'Zarobki: 4 500, 5 000, 5 200, 5 800, 6 000, 6 300, 6 800, 7 500, 8 200, 9 700 zł. Waga jest w równowadze.',
    formulas: [
      { tex: String.raw`\bar{x} = \dfrac{65\,000}{10} = 6\,500\text{ zł}` },
      { tex: String.raw`\text{Me} = \dfrac{6\,000 + 6\,300}{2} = 6\,150\text{ zł}`, tone: 'accent' },
    ],
    stats: [
      { label: 'Średnia', value: '6 500 zł' },
      { label: 'Mediana', value: '6 150 zł', tone: 'accent' },
    ],
    econ: { label: 'W GOSPODARCE', title: 'Średnia płaca a „typowy” pracownik', text: 'Średnia sumuje wszystkie pensje, więc kilka bardzo wysokich ciągnie ją w górę. Dlatego większość ludzi słysząc „średnia krajowa” mówi: „ja tyle nie zarabiam”.' },
    align: 'left',
    camPos: [76.4, 3.2, 15.2],
    camTarget: [76.6, 1.4, 0],
  },

  // 09. Miliarder wchodzi do baru (Station 2 at x=80)
  {
    id: 8,
    code: '09',
    station: 2,
    kicker: 'KŁAMSTWO ŚREDNIEJ',
    kickerTone: 'danger',
    sampleTag: 'Dane przykładowe',
    title: 'Wchodzi miliarder (10 000 000 zł)',
    body: 'Złota bryła przeważa belkę. Średnia wystrzeliwuje w górę, a mediana przesuwa się tylko na 6. wynik.',
    formulas: [
      { tex: String.raw`\bar{x} = \dfrac{10\,065\,000}{11} \approx 915\,000\text{ zł}`, tone: 'danger' },
      { tex: String.raw`\text{Me} = 6\,300\text{ zł} \quad (\text{6. wynik z 11})`, tone: 'accent' },
    ],
    note: 'Średnia reaguje na skrajne wartości, mediana jest odporna. Dlatego przy zarobkach i cenach mieszkań patrz na medianę.',
    econ: { label: 'PRAWDZIWE DANE', title: 'Polska, październik 2024', text: 'Przeciętne wynagrodzenie: 8 363,69 zł. Mediana: 6 856,75 zł. Skoro mediana jest niższa od średniej, to ponad połowa pracowników zarabia mniej niż „średnia krajowa”.', source: 'GUS, rozkład wynagrodzeń, październik 2024' },
    align: 'right',
    camPos: [83.8, 3.3, 15.8],
    camTarget: [83.5, 1.4, 0],
  },

  // 10. DCA: zwykła średnia 100 zł (Station 3 at x=120)
  {
    id: 9,
    code: '10',
    station: 3,
    kicker: 'ŚREDNIA WAŻONA (DCA) // PUŁAPKA',
    kickerTone: 'danger',
    sampleTag: 'Dane przykładowe',
    title: 'Trzy zakupy akcji — myląca średnia',
    body: 'Inwestor kupił 10 akcji po 100 zł, 30 po 80 zł i 10 po 120 zł. Zwykła średnia samych cen ignoruje wielkość pozycji.',
    formulas: [{ tex: String.raw`\bar{x} = \dfrac{100 + 80 + 120}{3} = 100\text{ zł}`, tone: 'danger' }],
    stats: [{ label: 'Zwykła średnia cen (myląca)', value: '100 zł', tone: 'danger' }],
    econ: { label: 'NA GIEŁDZIE', title: 'Uśrednianie ceny zakupu (DCA)', text: 'Inwestor kupujący co miesiąc ETF za stałą kwotę kupuje więcej jednostek, gdy jest tanio, i mniej, gdy jest drogo. Jego prawdziwa cena zakupu to średnia ważona, nie zwykła średnia cen.' },
    align: 'left',
    camPos: [116.6, 3.4, 14.5],
    camTarget: [116.8, 1.7, 0],
  },

  // 11. DCA: prawdziwa średnia ważona 92 zł (Station 3 at x=120)
  {
    id: 10,
    code: '11',
    station: 3,
    kicker: 'ŚREDNIA WAŻONA (DCA) // PRAWDA',
    sampleTag: 'Dane przykładowe',
    title: 'Prawdziwa średnia cena zakupu: 92 zł',
    body: 'Każdą cenę ważymy liczbą kupionych akcji. Zielona linia pokazuje rzeczywisty próg rentowności portfela.',
    formulas: [
      {
        tex: String.raw`\bar{x}_w = \dfrac{100\cdot 10 + 80\cdot 30 + 120\cdot 10}{10 + 30 + 10} = \dfrac{4600}{50} = 92\text{ zł}`,
        tone: 'accent',
      },
      { tex: String.raw`\bar{x}_w = \dfrac{w_1 x_1 + w_2 x_2 + \dots + w_n x_n}{w_1 + w_2 + \dots + w_n}` },
    ],
    stats: [
      { label: 'Zwykła średnia', value: '100 zł', tone: 'danger' },
      { label: 'Średnia ważona', value: '92 zł', tone: 'accent' },
    ],
    econ: { label: 'NA GIEŁDZIE', title: 'Próg rentowności', text: 'Średnia ważona 92 zł to cena, powyżej której cała pozycja jest na plusie. Zwykła średnia 100 zł zawyżyłaby próg o 8 zł na akcji.' },
    align: 'right',
    camPos: [123.6, 3.4, 14.5],
    camTarget: [123.3, 1.7, 0],
  },

  // 12. Dominanta — 3 mini-zestawy (Station 4 at x=160)
  {
    id: 11,
    code: '12',
    station: 4,
    kicker: 'DOMINANTA (MODA)',
    title: 'Czy dominanta zawsze istnieje?',
    body: 'Trzy zestawy: (2, 3, 3, 5, 7) → D = 3; (1, 2, 3, 4, 5) → brak dominanty; (2, 2, 4, 4, 6) → D = 2 i 4.',
    stats: [
      { label: 'Zestaw 1 / Zestaw 3', value: 'D = 3  |  D = 2, 4', tone: 'accent' },
      { label: 'Zestaw 2', value: 'Brak dominanty', tone: 'danger' },
    ],
    note: 'Dominanta nie zawsze istnieje i nie zawsze jest jedna. Przykład biznesowy: najczęstsza wartość koszyka w sklepie internetowym.',
    econ: { label: 'W GOSPODARCE', title: 'Rynek ma swoje „ulubione” wartości', text: 'Najczęstsza wartość koszyka, najczęściej wybierany plan abonamentu, najpopularniejszy rozmiar — firmy planują ceny i zapasy pod dominantę, bo średnia może wypaść tam, gdzie nikt nie kupuje.' },
    align: 'bottom',
    camPos: [160.0, 3.6, 16.5],
    camTarget: [160.0, -0.8, 0],
  },

  // 13. Zadanie z życia 1 — Krok 1 (Station 5 left cluster at x=194)
  {
    id: 12,
    code: '13',
    station: 5,
    kicker: 'RYNEK PRACY // ROZKŁAD PŁAC',
    title: 'Płace nie rozkładają się równo',
    body: 'Większość pracowników zarabia w okolicach środka, a nieliczne bardzo wysokie pensje tworzą długi „ogon” w prawo. Taki rozkład nazywamy prawostronnie skośnym.',
    stats: [{ label: 'Kształt rozkładu', value: 'skośny w prawo', tone: 'accent' }],
    econ: { label: 'DLACZEGO TO WAŻNE', title: 'Ogon ciągnie średnią', text: 'Przy rozkładzie skośnym w prawo średnia jest zawsze wyżej niż mediana. To dlatego „średnia krajowa” wydaje się większości ludzi zawyżona.' },
    align: 'left',
    camPos: [190.8, 3.2, 13.8],
    camTarget: [191.0, 1.6, 0],
  },


  // 14. Zadanie z życia 1 — Krok 2 (Station 5 left cluster at x=194)
  {
    id: 13,
    code: '14',
    station: 5,
    kicker: 'RYNEK PRACY // ŚREDNIA VS MEDIANA',
    title: 'Mediana 18% poniżej średniej',
    body: 'W Polsce w październiku 2024 r. połowa pracowników zarabiała mniej niż 6 856,75 zł brutto. Przeciętne wynagrodzenie wyniosło 8 363,69 zł.',
    stats: [{ label: 'Średnia', value: '8 363,69 zł', tone: 'danger' }, { label: 'Mediana', value: '6 856,75 zł', tone: 'accent' }],
    econ: { label: 'PRAWDZIWE DANE', title: 'Różnica: 1 506,94 zł', text: 'Tyle wynosi przepaść między „średnią krajową” a pensją typowego pracownika. Mediana lepiej pokazuje, ile zarabia przeciętny Kowalski.', source: 'GUS, rozkład wynagrodzeń, październik 2024' },
    align: 'right',
    camPos: [197.2, 3.2, 13.8],
    camTarget: [197.0, 1.6, 0],
  },


  // 15. Zadanie z życia 1 — Krok 3 (Station 5 left cluster at x=194)
  {
    id: 14,
    code: '15',
    station: 5,
    kicker: 'RYNEK PRACY // BRANŻE',
    title: 'IT: mediana 11 000 zł',
    body: 'W branży „Informacja i komunikacja” mediana płac wyniosła 11 000 zł, a przeciętne wynagrodzenie 13 641,63 zł. Nawet w najlepiej płatnej branży średnia jest wyraźnie nad medianą.',
    stats: [{ label: 'Średnia IT', value: '13 641,63 zł', tone: 'danger' }, { label: 'Mediana IT', value: '11 000 zł', tone: 'accent' }],
    econ: { label: 'WNIOSEK', title: 'Porównuj medianę z medianą', text: 'Wybierając zawód czy negocjując pensję, patrz na medianę dla branży — średnią zawyżają pojedyncze bardzo wysokie płace.', source: 'GUS, rozkład wynagrodzeń, październik 2024' },
    align: 'left',
    camPos: [190.8, 3.4, 14.0],
    camTarget: [191.0, 1.7, 0],
  },


  // 16. Zadanie z życia 2 — Krok 1 (Station 5 right cluster at x=212)
  {
    id: 15,
    code: '16',
    station: 5,
    kicker: 'INFLACJA // ŚREDNIA WAŻONA',
    title: 'Inflacja to średnia ważona cen',
    body: 'GUS liczy inflację jako średnią ważoną zmian cen. Wagą jest udział danej kategorii w wydatkach gospodarstw domowych (tzw. koszyk inflacyjny).',
    formulas: [{ tex: String.raw`\text{CPI} = \dfrac{\sum w_i \cdot \text{zmiana ceny}_i}{\sum w_i}`, tone: 'accent' }],
    stats: [{ label: 'Żywność', value: 'ok. 26%', tone: 'accent' }, { label: 'Mieszkanie i energia', value: '20,35%', tone: 'neutral' }],
    econ: { label: 'PRZYKŁAD', title: 'Żywność drożeje o 10%', text: 'Jeśli drożeje tylko żywność (waga ok. 26%), a reszta stoi w miejscu, inflacja wzrośnie o ok. 0,26 · 10% ≈ 2,6 punktu procentowego. Waga decyduje o wpływie.', source: 'GUS / Parkiet, koszyk inflacyjny 2026' },
    align: 'right',
    camPos: [215.4, 3.4, 14.0],
    camTarget: [215.2, 1.4, 0],
  },


  // 17. Zadanie z życia 2 — Krok 2 (Station 5 right cluster at x=212)
  {
    id: 16,
    code: '17',
    station: 5,
    kicker: 'GIEŁDA // INDEKSY',
    title: 'Indeks giełdowy to średnia ważona',
    body: 'WIG20 czy S&P 500 to średnie ważone kapitalizacją: duża spółka porusza indeksem bardziej niż mała. Gdy nowa spółka wchodzi do indeksu, zmieniają się wagi wszystkich pozostałych.',
    stats: [{ label: 'Waga spółki', value: 'kapitalizacja', tone: 'accent' }],
    econ: { label: 'CIEKAWOSTKA', title: 'Kilku gigantów = cały rynek', text: 'Gdy kilka największych spółek mocno rośnie, indeks rośnie, nawet jeśli większość spółek stoi w miejscu — tak jak jedna złota kula przesuwa średnią.' },
    align: 'left',
    camPos: [208.8, 3.4, 14.0],
    camTarget: [209.0, 1.4, 0],
  },


  // 18. Prawdopodobieństwo klasyczne: definicja + duża kostka 3D (Station 6 at x=240)
  {
    id: 17,
    code: '18',
    station: 6,
    kicker: 'PRAWDOPODOBIEŃSTWO KLASYCZNE // DEFINICJA',
    title: 'Szklana kostka i miara szansy',
    body: 'Dla zdarzeń jednakowo prawdopodobnych dzielimy liczbę wyników sprzyjających przez wszystkie możliwe.',
    formulas: [{ tex: String.raw`P(A) = \dfrac{|A|}{|\Omega|}`, tone: 'accent' }],
    econ: { label: 'W GOSPODARCE', title: 'Lotto: P(A) = |A| / |Ω|', text: 'Szóstkę w Lotto trafia jeden zestaw liczb z 13 983 816 możliwych. Szansa na jednym kuponie to więc 1 : 13 983 816 — klasyczne prawdopodobieństwo w czystej postaci.' },
    align: 'left',
    camPos: [236.8, 3.0, 12.6],
    camTarget: [237.0, 2.0, 0],
  },

  // 19. Własności prawdopodobieństwa (Station 6 at x=240)
  {
    id: 18,
    code: '19',
    station: 6,
    kicker: 'PRAWDOPODOBIEŃSTWO KLASYCZNE // WŁASNOŚCI',
    title: 'Pięć podstawowych własności',
    body: 'Prawdopodobieństwo mieści się między zdarzeniem niemożliwym a pewnym. Zdarzenie przeciwne dopełnia całość do 1.',
    formulas: [
      { tex: String.raw`0 \le P(A) \le 1, \quad P(\Omega) = 1, \quad P(\emptyset) = 0` },
      { tex: String.raw`P(A') = 1 - P(A)`, tone: 'accent' },
      { tex: String.raw`P(A \cup B) = P(A) + P(B) - P(A \cap B)` },
    ],
    econ: { label: 'W GOSPODARCE', title: 'Zdarzenie przeciwne w ryzyku', text: 'Analityk ryzyka często liczy łatwiej „szansę, że nic złego się nie stanie”, a potem odejmuje od 1. Ubezpieczyciel wycenia polisę, znając szansę szkody.' },
    align: 'right',
    camPos: [243.4, 3.2, 14.0],
    camTarget: [243.2, 1.9, 0],
  },

  // 20. Przykład kostka: A ∪ B = {2,4,5,6} → 2/3 (Station 6 at x=240)
  {
    id: 19,
    code: '20',
    station: 6,
    kicker: 'PRAWDOPODOBIEŃSTWO KLASYCZNE // PRZYKŁAD',
    title: 'Suma zdarzeń na kostce: 2/3',
    body: 'A = parzyste {2, 4, 6}, B = więcej niż 3 {4, 5, 6}. Część wspólna {4, 6} nie może być policzona dwa razy.',
    formulas: [
      { tex: String.raw`P(A) = \dfrac{3}{6},\quad P(B) = \dfrac{3}{6},\quad P(A \cap B) = \dfrac{2}{6}` },
      { tex: String.raw`P(A \cup B) = \dfrac{3}{6} + \dfrac{3}{6} - \dfrac{2}{6} = \dfrac{4}{6} = \dfrac{2}{3}`, tone: 'accent' },
    ],
    stats: [{ label: 'A ∪ B = {2, 4, 5, 6}', value: '4/6 = 2/3', tone: 'accent' }],
    econ: { label: 'NA GIEŁDZIE', title: '„A lub B” w portfelu', text: 'Szansa, że spadnie spółka A lub B, to nie suma ich szans — trzeba odjąć sytuację, gdy spadają obie naraz. W kryzysie spółki często spadają razem, więc część wspólna jest duża.' },
    align: 'left',
    camPos: [236.4, 3.5, 14.5],
    camTarget: [236.8, 1.4, 1.2],
  },

  // 21. Warunkowe: Kostka (2/3) (Station 7 sub-cluster A at x=264)
  {
    id: 20,
    code: '21',
    station: 7,
    kicker: 'PRAWDOPODOBIEŃSTWO WARUNKOWE // KOSTKA',
    title: 'Wiem, że B zaszło → zawężam świat',
    body: 'Wiemy, że wypadło parzyste {2, 4, 6} — nieparzyste ścianki ciemnieją. Szansa na więcej niż 3 to {4, 6} z trzech ścian.',
    formulas: [
      { tex: String.raw`P(A \mid B) = \dfrac{P(A \cap B)}{P(B)}, \quad P(B) > 0` },
      { tex: String.raw`P(\text{>3} \mid \text{parzyste}) = \dfrac{2}{3}`, tone: 'accent' },
    ],
    econ: { label: 'NA GIEŁDZIE', title: 'Czy fundusz pobije rynek?', text: 'W 2024 r. 65% aktywnych funduszy dużych spółek USA wypadło gorzej niż indeks S&P 500. W 15-letnim okresie do końca 2024 r. w żadnej kategorii większość zarządzających nie pobiła indeksu.', source: 'S&P Dow Jones Indices, SPIVA U.S. Year-End 2024' },
    align: 'left',
    camPos: [260.4, 3.1, 13.5],
    camTarget: [260.8, 1.6, 0],
  },

  // 22. Warunkowe: Loteria (60 losów -> 8/56 = 1/7) (Station 7 sub-cluster B at x=286)
  {
    id: 21,
    code: '22',
    station: 7,
    kicker: 'PRAWDOPODOBIEŃSTWO WARUNKOWE // LOTERIA',
    title: '60 losów, 4 wygrywające odlatują',
    body: 'Z 60 losów było 12 wygrywających. Przed nami kupiono 4 wygrywające — zostało 56 losów, w tym 8 wygrywających.',
    formulas: [{ tex: String.raw`P(\text{wygrana} \mid B) = \dfrac{8}{56} = \dfrac{1}{7}`, tone: 'accent' }],
    stats: [
      { label: 'Pozostałe losy', value: '56 (8 wygr.)' },
      { label: 'Nowa szansa', value: '8/56 = 1/7', tone: 'accent' },
    ],
    econ: { label: 'W GOSPODARCE', title: 'Informacja ma cenę', text: 'Tu wiedza o sprzedanych losach zmieniła szansę z 12/60 = 1/5 na 1/7. Na rynku działa to tak samo: nowa informacja (raport, decyzja banku centralnego) natychmiast zmienia ceny.' },
    align: 'right',
    camPos: [289.4, 3.2, 13.8],
    camTarget: [289.2, 1.7, 0],
  },

  // 23. Warunkowe: Giełda (20 spółek) (Station 7 sub-cluster C at x=308)
  {
    id: 22,
    code: '23',
    station: 7,
    kicker: 'PRAWDOPODOBIEŃSTWO WARUNKOWE // GIEŁDA',
    sampleTag: 'Dane przykładowe',
    title: 'Informacja o dywidendzie zmienia szansę',
    body: 'Z 20 spółek 8 wypłaciło dywidendę (6 urosło), a z 12 bez dywidendy urosło 5. Filtrujemy rynek do dywidendowych.',
    formulas: [
      { tex: String.raw`P(\text{wzrost}) = \dfrac{11}{20} = 0{,}55` },
      { tex: String.raw`P(\text{wzrost} \mid \text{dywidenda}) = \dfrac{6}{8} = \dfrac{3}{4}`, tone: 'accent' },
    ],
    note: 'Informacja zmienia prawdopodobieństwo.',
    econ: { label: 'NA GIEŁDZIE', title: 'Warunek = strategia', text: 'Inwestorzy dywidendowi pytają dokładnie o to: jaka jest szansa wzrostu POD WARUNKIEM, że spółka płaci dywidendę? (Dane na slajdzie są przykładowe.)' },
    align: 'left',
    camPos: [304.6, 3.1, 13.4],
    camTarget: [305.0, 1.6, 0],
  },

  // 24. Paradoks Simpsona — per okres (Station 8 at x=340)
  {
    id: 23,
    code: '24',
    station: 8,
    kicker: 'CIEKAWOSTKA // PARADOKS SIMPSONA',
    sampleTag: 'Dane przykładowe',
    title: 'Trader A lepszy w hossie i w bessie',
    body: 'W hossie: A trafia 8/10 (80%), B 70/90 (≈ 77,8%). W bessie: A trafia 20/90 (≈ 22,2%), B 2/10 (20%).',
    stats: [
      { label: 'Hossa (A vs B)', value: '80% vs 77,8%', tone: 'accent' },
      { label: 'Bessa (A vs B)', value: '22,2% vs 20%', tone: 'accent' },
    ],
    econ: { label: 'W GOSPODARCE', title: 'Paradoks Simpsona w raportach', text: 'Ten sam efekt pojawia się w wynikach firm: produkt może mieć lepszą marżę w każdym regionie, a gorszą łącznie, jeśli sprzedaje się głównie w słabszym regionie. Zawsze pytaj o wagi.' },
    align: 'left',
    camPos: [336.0, 3.6, 15.8],
    camTarget: [336.4, 1.8, 0],
  },

  // 25. Paradoks Simpsona — sklejenie wagami (28% vs 72%) (Station 8 at x=340)
  {
    id: 24,
    code: '25',
    station: 8,
    kicker: 'PARADOKS SIMPSONA // SKLEJENIE WAGAMI',
    kickerTone: 'danger',
    sampleTag: 'Dane przykładowe',
    title: 'W sumie kolejność się odwraca: 28% vs 72%',
    body: 'Po sklejeniu wież w wynik łączny (100 transakcji) A spada do 28/100 = 28%, a B wygrywa z 72/100 = 72%.',
    stats: [
      { label: 'Trader A razem', value: '28/100 = 28%', tone: 'danger' },
      { label: 'Trader B razem', value: '72/100 = 72%', tone: 'accent' },
    ],
    note: 'Wynik łączny to średnia ważona — A grał głównie w trudnej bessie (90 transakcji), a B głównie w łatwej hossie (90 transakcji).',
    econ: { label: 'NA GIEŁDZIE', title: 'Wynik łączny to średnia ważona', text: 'Tak samo jest z wynikiem funduszu: łączna stopa zwrotu zależy od tego, ile kapitału było w każdym okresie, a nie tylko od wyników w poszczególnych latach.' },
    align: 'right',
    camPos: [343.6, 3.5, 14.8],
    camTarget: [343.2, 1.7, 0],
  },

  // 26. Ściąga / Finał (Station 9 at x=380)
  {
    id: 25,
    code: '26',
    station: 9,
    kicker: 'PODSUMOWANIE // ŚCIĄGA',
    title: 'Liczby nie kłamią — ale średnia potrafi.',
    isCheatsheet: true,
    econ: { label: 'PODSUMOWANIE', title: 'Gdzie to wszystko widać', text: 'Średnia ważona: inflacja i indeksy giełdowe. Mediana: płace i ceny mieszkań. Dominanta: handel. Prawdopodobieństwo warunkowe: kredyty, ubezpieczenia, inwestowanie.' },
    align: 'center',
    camPos: [380.0, 4.0, 13.0],
    camTarget: [380.0, 2.0, 0],
  },
];
