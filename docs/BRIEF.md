# BRIEF — „Średnia kłamie. Statystyka i prawdopodobieństwo dla inwestora”

Projekt na ustną maturę z matematyki (poziom rozszerzony, klasa 4 LO, Szkoła w Chmurze — egzamin online, prezentacja przez udostępnienie ekranu).
Zagadnienie 3: średnia arytmetyczna, średnia ważona, mediana, dominanta, prawdopodobieństwo klasyczne i jego własności, prawdopodobieństwo warunkowe.

Autor prezentuje stronę na żywo i omawia ją przed nauczycielem. Strona ma robić wrażenie (premium, animacje, 3D, wykresy zmieniające się na żywo), ale **każda liczba i każdy wzór muszą być matematycznie poprawne**. Liczby z tego briefu są policzone i sprawdzone — **nie zmieniaj ich**.

## Wymagania techniczne
- Statyczna strona (Vite + vanilla JS/TS albo React — Twój wybór), build do `dist/`, ma się otwierać lokalnie (`npm run dev` i `npm run preview`) i dać się wrzucić na hosting statyczny.
- 3D: Three.js (lub react-three-fiber). Wykresy: biblioteka open source (np. Chart.js, ECharts, D3) — animowane przejścia przy zmianie danych.
- Wzory renderowane przez KaTeX.
- Język: **polski**, poprawna polska typografia (przecinek dziesiętny: 3,46).
- **Tryb prezentacji**: sekcje pełnoekranowe, przechodzenie strzałkami ←/→ i spacją, pasek postępu, numer slajdu. Plus zwykłe przewijanie.
- Responsywność od 1280 px w górę jest najważniejsza (ekran udostępniany), ale nie może się rozsypać na laptopie 1366×768.
- `prefers-reduced-motion` respektowane.
- Wydajność: płynne 60 fps na zwykłym laptopie; scena 3D tylko tam, gdzie widoczna.

## Styl
- Premium, „fintech / terminal inwestorski”, spokojny i celowy. NIE „AI slop”: bez glassmorphismu wszędzie, bez tęczowych gradientów, bez emotek.
- Ciemne tło, jeden kolor akcentu (np. zieleń wzrostu) + czerwień tylko dla spadków/ostrzeżeń.
- Typografia: porządny krój (np. Inter / IBM Plex Sans + mono dla liczb).
- Animacje mają tłumaczyć matematykę (liczby „wjeżdżają” na swoje miejsca, punkty się sortują, zbiór się zawęża), a nie tylko dekorować.

## Sekcje (kolejność = kolejność prezentacji)

### 1. Hero
Tytuł: „Średnia kłamie”. Podtytuł: „Statystyka i prawdopodobieństwo oczami inwestora”. Scena 3D w tle: pole świec giełdowych (candlesticki) albo chmura punktów, która płynnie układa się w histogram. Podpis autora: Stanisław Jasiński.

### 2. Zadanie główne — test w klasie (interaktywny rozbiór)
Dane:

| Liczba punktów | 1 | 2 | 3 | 4 | 5 | 6 |
|---|---|---|---|---|---|---|
| Liczba uczniów | 2 | 4 | 6 | 7 | 3 | 2 |

Animowany histogram. Krok po kroku (przyciski „Dalej”):
1. Liczba uczniów: 2+4+6+7+3+2 = **24**.
2. Średnia (ważona liczbą uczniów): (1·2 + 2·4 + 3·6 + 4·7 + 5·3 + 6·2) / 24 = (2+8+18+28+15+12)/24 = **83/24 ≈ 3,46**. Na wykresie pionowa linia „średnia”.
3. Mediana: 24 wyniki ustawione rosnąco (animacja: 24 kropki ustawiają się w rzędzie), środkowe to 12. i 13. Skumulowane: 2, 6, 12, 19, 22, 24 → 12. wynik = 3, 13. wynik = 4 → mediana = (3+4)/2 = **3,5**. Podświetl kropki 12 i 13.
4. Dominanta: najczęstszy wynik = **4** (7 uczniów). Podświetl najwyższy słupek.
5. Prawdopodobieństwo warunkowe: „Losujemy ucznia. Jaka jest szansa, że jego wynik jest różny od dominanty, jeśli wiemy, że wynik > 2?”
   - B = wynik > 2 → 6+7+3+2 = **18** uczniów (animacja: słupki 1 i 2 gasną — „świat się zawęża”).
   - A ∩ B = wynik > 2 i ≠ 4 → 6+3+2 = **11**.
   - P(A|B) = P(A∩B)/P(B) = (11/24)/(18/24) = **11/18 ≈ 0,61**.

### 3. Średnia vs mediana — „Miliarder wchodzi do baru”
10 osób w barze, zarobki miesięczne (dane **przykładowe**, oznaczone jako przykładowe): 4 500, 5 000, 5 200, 5 800, 6 000, 6 300, 6 800, 7 500, 8 200, 9 700 zł.
- Średnia = 65 000 / 10 = **6 500 zł**, mediana = (6 000 + 6 300)/2 = **6 150 zł**.
- Przycisk „Wchodzi miliarder” dodaje 11. osobę z 10 000 000 zł/mies.: średnia = 10 065 000 / 11 ≈ **915 000 zł**, mediana = **6 300 zł** (11 wyników → 6. wynik).
- Animowane liczniki średniej i mediany + wykres. Wniosek na ekranie: „Średnia reaguje na skrajne wartości, mediana jest odporna. Dlatego przy zarobkach i cenach mieszkań patrz na medianę.”
- Opcjonalnie suwak „zarobki miliardera” — średnia i mediana liczone na żywo (mediana dla 11 osób zawsze 6 300 zł, o ile miliarder zarabia ≥ 6 300).

### 4. Średnia ważona — średnia cena zakupu akcji (DCA)
Inwestor kupuje akcje w 3 transakcjach (dane przykładowe):
| Transakcja | Cena za akcję | Liczba akcji |
|---|---|---|
| 1 | 100 zł | 10 |
| 2 | 80 zł | 30 |
| 3 | 120 zł | 10 |
- Średnia arytmetyczna cen = (100+80+120)/3 = **100 zł** — myląca.
- Średnia ważona = (100·10 + 80·30 + 120·10)/(10+30+10) = (1000+2400+1200)/50 = 4600/50 = **92 zł** — prawdziwa średnia cena zakupu.
- Interaktywnie: użytkownik edytuje ceny i liczby akcji (dodaj/usuń wiersz), obie średnie liczą się na żywo, wykres kursu z kropkami zakupów (wielkość kropki = liczba akcji) i poziomą linią średniej ważonej.
- Wzór: x̄_w = (w₁x₁ + w₂x₂ + … + wₙxₙ)/(w₁ + w₂ + … + wₙ).

### 5. Dominanta — czy zawsze istnieje?
Trzy mini-zestawy z wykresami słupkowymi:
- 2, 3, 3, 5, 7 → dominanta **3**.
- 1, 2, 3, 4, 5 → **brak dominanty** (każda wartość raz).
- 2, 2, 4, 4, 6 → **dwie dominanty: 2 i 4**.
Wniosek: dominanta nie zawsze istnieje i nie zawsze jest jedna. Przykład biznesowy: najczęstsza wartość koszyka w sklepie internetowym.

### 6. Dwa zadania „z życia”
Karty z animowanym rozwiązaniem krok po kroku:
- **Mediana z x**: liczby 1+x, 1+2x, 4+3x, 1 (x > 0), mediana = 10. Uporządkowane: 1 < 1+x < 1+2x < 4+3x. Mediana = ((1+x)+(1+2x))/2 = (2+3x)/2 = 10 → 3x = 18 → **x = 6**. Sprawdzenie: 1, 7, 13, 22 → (7+13)/2 = 10 ✓.
- **Nowy wspólnik** (wersja zadania o studentach): średnia wieku n studentów = 23, z opiekunem (39 lat) średnia = 24. Suma: 23n + 39 = 24(n+1) → 23n + 39 = 24n + 24 → **n = 15**.

### 7. Prawdopodobieństwo klasyczne i jego własności
- Definicja: P(A) = |A| / |Ω| (zdarzenia jednakowo prawdopodobne).
- Interaktywna kostka 3D (Three.js): rzut kostką, licznik wyników, histogram częstości zbliżający się do 1/6 przy wielu rzutach (przycisk „Rzuć 1000 razy”).
- Własności (karty): 0 ≤ P(A) ≤ 1; zdarzenie pewne P(Ω) = 1; niemożliwe P(∅) = 0; przeciwne P(A′) = 1 − P(A); suma: P(A ∪ B) = P(A) + P(B) − P(A ∩ B) (interaktywny diagram Venna — przesuwane koła, pole części wspólnej liczone „na żywo” jako ilustracja).
- Przykład kostka: A = parzyste {2,4,6}, B = więcej niż 3 {4,5,6}. P(A)=3/6, P(B)=3/6, A∩B = {4,6}, P(A∩B)=2/6, P(A∪B) = 3/6+3/6−2/6 = **4/6 = 2/3** (A∪B = {2,4,5,6}).

### 8. Prawdopodobieństwo warunkowe
- Wzór: P(A|B) = P(A ∩ B) / P(B), P(B) > 0. Intuicja: „wiem, że B zaszło → zawężam świat do B”.
- **Kostka**: wiemy, że wypadło parzyste {2,4,6}. Szansa, że więcej niż 3? {4,6} → **2/3**. Animacja: nieparzyste ścianki gasną.
- **Loteria**: 60 losów, 12 wygrywających. Przed nami kupiono 4 losy i wszystkie wygrywające. Zostało 56 losów, w tym 8 wygrywających → **8/56 = 1/7**. Animacja siatki 60 losów, 4 znikają.
- **Giełda (dane przykładowe)**: 20 spółek, tabela/siatka kafelków: 8 wypłaciło dywidendę, z nich 6 urosło w roku; z 12 bez dywidendy urosło 5. Klik „Pokaż tylko z dywidendą” filtruje siatkę. P(wzrost | dywidenda) = 6/8 = **3/4**, P(wzrost) = 11/20 = **0,55**. Wniosek: informacja zmienia prawdopodobieństwo.

### 9. Ciekawostka: paradoks Simpsona
Dwóch traderów, % trafionych transakcji (dane przykładowe):
| | Hossa | Bessa | Razem |
|---|---|---|---|
| Trader A | 8/10 = 80% | 20/90 ≈ 22,2% | 28/100 = **28%** |
| Trader B | 70/90 ≈ 77,8% | 2/10 = 20% | 72/100 = **72%** |
A jest lepszy w hossie i w bessie, a w sumie dużo gorszy. Powód: wynik łączny to **średnia ważona** — A grał głównie w trudnej bessie, B głównie w łatwej hossie. Animacja: słupki per okres, potem „sklejenie” w wynik łączny z wagami.

### 10. Ściąga / podsumowanie
Jedna plansza ze wszystkimi wzorami (KaTeX): średnia, średnia ważona, mediana (n nieparzyste/parzyste), dominanta, P(A)=|A|/|Ω|, P(A′)=1−P(A), P(A∪B), P(A|B). Zakończenie: „Liczby nie kłamią — ale średnia potrafi.”

## Kryterium „gotowe”
- `npm install && npm run dev` działa, `npm run build` przechodzi bez błędów.
- Wszystkie 10 sekcji, tryb prezentacji (strzałki), działające interakcje, zero błędów w konsoli.
- Liczby zgodne z tym briefem co do joty.
- Raport w `docs/raporty/ZADANIE-001.md`: co zrobione, zrzuty ekranu każdej sekcji, czego nie zrobiono.
