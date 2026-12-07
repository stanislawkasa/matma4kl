# BRIEF v2 — kinowa prezentacja 3D („Średnia kłamie”)

Poprzednia wersja jest ODRZUCONA przez autora: wygląda tanio, jak strona z wykresami. Nowa wersja ma wyglądać jak praca grafika 3D przez kilka miesięcy — poziom stron produktowych Apple / nagradzanych stron na Awwwards. Liczby i treści matematyczne bierzesz z `docs/BRIEF.md` (sekcje 2–9) — są sprawdzone, NIE zmieniaj ich.

## Usuń
- Okno prelegenta (klawisz O, ?presenter), panel notatek (N), przełącznik „Prezentacja/Przewijanie”, wszystkie zakładki (Krok 1–5, Kostka/Loteria/Giełda, Per okres/Sklejony), wykresy Chart.js, edytowalną tabelę DCA, suwaki.
- Zwykłe przewijanie strony. To jest prezentacja.

## Koncepcja
- JEDNA ciągła scena 3D na cały ekran (react-three-fiber + @react-three/drei + @react-three/postprocessing). Każdy „krok” to ujęcie kamery w innym miejscu tej samej przestrzeni. Strzałka →/spacja = następny krok, ← = poprzedni. Przejście = płynny lot kamery (1,2–1,8 s, easing in-out) + animacja obiektów.
- Liniowa narracja, ok. 25–35 kroków. Każdy krok rozwiązania zadania to osobne ujęcie (np. zadanie główne: 24 uczniów → średnia → mediana → dominanta → warunkowe = 5+ ujęć).
- Tekst na szklanych panelach (glassmorphism: backdrop-filter blur, półprzezroczyste tło, cienka jasna krawędź, delikatny cień), wjeżdżających z animacją (framer-motion lub GSAP). Wzory KaTeX duże i czytelne.
- Mały, dyskretny wskaźnik postępu na dole (kropki/linia). Nic więcej z UI.

## Wygląd
- Ciemne tło z głębią (gradient/mgła), Environment z HDRI (drei), miękkie światło, Bloom, DepthOfField (subtelnie), ewentualnie lekki grain.
- Materiały: szkło z refrakcją (MeshTransmissionMaterial), satynowy metal, złoto dla miliardera. Akcent: zieleń; czerwień tylko do „kłamstwa średniej”.
- Obiekty delikatnie „oddychają” (Float), kamera ma lekki parallax od myszy.
- Typografia: Inter lub podobny, duże nagłówki, dużo powietrza.

## Ujęcia (kolejność)
1. Intro: tytuł „Średnia kłamie.” na szkle, w tle chmura szklanych żetonów/świec układająca się w histogram. Podpis: Stanisław Jasiński.
2. Zadanie główne (dane z BRIEF.md §2): szklane słupki 3D wyrastają z podłogi (1–6 pkt: 2,4,6,7,3,2); n = 24.
3. Średnia jako punkt równowagi: słupki stoją na belce wagi, belka balansuje na trójkątnym podparciu ustawionym w 83/24 ≈ 3,46. (Matematycznie: średnia = środek ciężkości.)
4. Mediana: 24 szklane żetony ustawiają się w jednym rzędzie rosnąco, 12. (=3) i 13. (=4) świecą → 3,5.
5. Dominanta: najwyższy słupek (4 pkt, 7 uczniów) rozświetla się.
6. Warunkowe: słupki 1 i 2 rozpadają się/odlatują („świat się zawęża” do 18), potem słupek 4 przygasa → 11/18 ≈ 0,61. Wzór P(A|B)=P(A∩B)/P(B).
7. Miliarder (BRIEF §3): waga z 10 żetonami (średnia 6 500, mediana 6 150), wjeżdża ogromna złota bryła → belka gwałtownie się przechyla, licznik średniej wystrzeliwuje do ≈ 915 000 zł, znacznik mediany przesuwa się tylko do 6 300 zł. Wniosek na szkle.
8. Średnia ważona / DCA (§4): trzy wieże monet (10 szt. po 100 zł, 30 po 80 zł, 10 po 120 zł); linia „zwykła średnia 100 zł” (czerwona) vs „ważona 92 zł” (zielona).
9. Dominanta — 3 mini-zestawy (§5) jako małe szklane wykresy 3D obok siebie.
10. Dwa zadania (§6) — każdy krok rozwiązania osobnym ujęciem, wzory na szkle.
11. Prawdopodobieństwo klasyczne (§7): duża szklana kostka 3D obraca się; definicja; własności jako panele; kostka: A∪B = {2,4,5,6} → 2/3.
12. Warunkowe (§8): kostka — nieparzyste ściany ciemnieją/odpadają → 2/3; loteria — 60 kart 3D, 4 wygrywające odlatują → 8/56 = 1/7; giełda — 20 kafli spółek, filtr dywidendy → 6/8 = 3/4 vs 11/20 = 0,55.
13. Paradoks Simpsona (§9): dwie pary wież (hossa/bessa), A wyższa w obu, potem wieże się „sklejają” w wynik łączny i kolejność się odwraca (28% vs 72%).
14. Ściąga: wszystkie wzory na szklanych kartach w siatce, kamera powoli odjeżdża. Cytat „Liczby nie kłamią — ale średnia potrafi.”

## Technicznie
- Vite + React + TS (możesz przebudować istniejący projekt). Biblioteki open source, nie pisz shaderów od zera, jeśli jest gotowiec.
- 60 fps na zwykłym laptopie: ogranicz liczbę świateł, instancing dla żetonów/monet, DPR max 1,5–2, wyłącz DepthOfField gdy spada fps.
- Działa w Chrome na 1440×900 i 1366×768. `prefers-reduced-motion` = skrócone przejścia.
- Zero błędów konsoli, `npm run build` przechodzi.

## Kontrola jakości przed oddaniem
Przejdź prezentację od początku do końca w przeglądarce. Każde ujęcie: czy wygląda premium, czy tekst czytelny, czy liczba zgadza się z BRIEF.md. Zrzut każdego ujęcia do `docs/raporty/img/004-NN.png`, raport `docs/raporty/ZADANIE-004.md`, status DO_REVIEW.
