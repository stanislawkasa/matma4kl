# KANAŁ — zadania

## ZADANIE-001 — zbudować stronę wg docs/BRIEF.md
Status: ZAMKNIĘTE (przegląd Claude: build OK, 0 błędów konsoli, liczby zgodne z briefem)
Gotowe gdy: spełnione „Kryterium gotowe” z briefu + raport w docs/raporty/ZADANIE-001.md.

## ZADANIE-002 — poprawki po przeglądzie + notatki prelegenta
Status: ZAMKNIĘTE (przegląd Claude: 5 poprawek OK, notatki zgodne z briefem)
Poprawki:
1. Wzory w podtytułach (np. P(A)=|A|/|Ω| na slajdzie 07, P(A|B) na slajdzie 08) są za małe — renderuj je większe (\dfrac, displayMode lub większa czcionka KaTeX), czytelne przy udostępnianiu ekranu.
2. Ściąga (slajd 10), mediana: indeksy dolne są mikroskopijne. Użyj \dfrac w indeksach albo zapisu słownego, większa czcionka całej formuły. Ogólnie wszystkie wzory na ściądze o ~25% większe.
3. Slajd 07 przy 1366×768: dół (diagram Venna + suwak) dotyka krawędzi ekranu — zmieść całość z marginesem.
4. Slajd 04 (DCA): linia wykresu ma tension → wygina się poniżej najniższej ceny zakupu i sugeruje ceny, których nie ma w danych. Ustaw tension: 0 (proste odcinki).
5. Usuń folder docs/raporty/_review (pomocniczy, z przeglądu).
Nowa funkcja — notatki prelegenta:
6. Klawisz N włącza/wyłącza panel notatek (widoczny tylko gdy włączony, domyślnie ukryty). Dla każdego slajdu 3–6 punktów: co powiedzieć, prostym językiem, po polsku, w pierwszej osobie. Treść i liczby wyłącznie z docs/BRIEF.md — nie dodawaj nowych twierdzeń matematycznych ani nowych liczb. Dla slajdów z rozbiorem krok po kroku: jedno zdanie na każdy krok.
Gotowe gdy: build OK, 0 błędów konsoli, zrzuty po poprawkach (1440×900 i 1366×768) w docs/raporty/img/002-*.png, raport docs/raporty/ZADANIE-002.md, status DO_REVIEW.

## ZADANIE-003 — okno prelegenta (notatki niewidoczne dla publiczności)
Status: ZAMKNIĘTE (przegląd Claude: popup O, synchronizacja w obie strony, 0 błędów konsoli)
Problem: prezentacja jest pokazywana przez udostępnienie ekranu, więc panel notatek (N) na stronie widzi też nauczyciel.
1. Klawisz O (i przycisk w TopBar „Okno prelegenta”) otwiera osobne okno przeglądarki (window.open, np. ?presenter=1) z: notatkami bieżącego slajdu (duża czcionka), podglądem tytułu następnego slajdu, zegarem od startu i numerem slajdu.
2. Synchronizacja przez BroadcastChannel w obie strony: zmiana slajdu w oknie głównym przełącza notatki; strzałki w oknie prelegenta też przełączają slajdy w oknie głównym.
3. Panel N zostaje jako awaryjny.
4. Usuń foldery docs/raporty/_review i docs/raporty/_review2.
Gotowe gdy: build OK, 0 błędów konsoli, zrzut okna prelegenta w docs/raporty/img/003-*.png, raport docs/raporty/ZADANIE-003.md, status DO_REVIEW.

## ZADANIE-004 — przebudowa na kinową prezentację 3D wg docs/BRIEF-3D.md
Status: ZAMKNIĘTE (częściowo — poprawki w ZADANIE-005)
Poprzednia wersja odrzucona przez autora (wygląda tanio). Zrób od nowa wg docs/BRIEF-3D.md; liczby z docs/BRIEF.md. Usuń okno prelegenta, notatki, zakładki, wykresy.
Gotowe gdy: wszystkie ujęcia z BRIEF-3D.md, płynne przejścia kamery, build OK, 0 błędów konsoli, zrzuty docs/raporty/img/004-NN.png, raport docs/raporty/ZADANIE-004.md, status DO_REVIEW.

## ZADANIE-005 — poprawki wersji 3D po przeglądzie Claude
Status: DO_REVIEW
Przegląd: szklane panele i typografia są dobre, build OK, 0 błędów konsoli, liczby OK. Ale scena 3D w większości ujęć nie pokazuje tego, o czym mówi panel:
1. KADROWANIE: w każdym z 26 ujęć obiekt danej stacji ma być w całości widoczny i wyśrodkowany w wolnej części ekranu (panel zajmuje ok. 35% szerokości po jednej stronie, obiekt w pozostałych ~60%). Teraz panel zasłania obiekty albo obiekty są poza kadrem/ucięte (np. ujęcia 03, 07, 17, 20, 23).
2. Ujęcia 02–07 (zadanie główne): zamiast losowych świec pokaż PRAWDZIWE dane — 6 szklanych słupków o wysokościach 2,4,6,7,3,2 z etykietami „1 pkt”…„6 pkt” i liczbą uczniów nad słupkiem. Świece z intro mają zniknąć (fade/rozpad) przy przejściu do ujęcia 02.
3. Ujęcie „Średnia jako środek ciężkości”: waga musi być widoczna — belka, słupki na belce, trójkątne podparcie dokładnie pod 3,46 z etykietą.
4. Mediana: rząd 24 żetonów w kadrze, 12. i 13. świecą.
5. Kostka 3D duża i widoczna w ujęciach prawdopodobieństwa klasycznego i warunkowego (kostka), 60 kart loterii w ujęciu loterii, 20 kafli spółek w ujęciu giełdy.
6. Otoczenie: szara płaska podłoga wygląda tanio. Daj ciemną odbijającą podłogę (drei MeshReflectorMaterial, blur, niska siła odbić), mgłę, gradientowe tło, Environment HDRI (preset np. „city” lub „studio”) tak, żeby szkło wyglądało jak szkło (odbicia, refrakcja), Bloom na zielonych akcentach.
7. QA rób skryptem Playwright (headless, sekwencja strzałek, zrzut po zakończeniu lotu kamery), nie agentem przeglądarkowym — poprzedni agent przeglądarkowy zawisł na 40 min.
Gotowe gdy: punkty 1–6 spełnione w KAŻDYM ujęciu, zrzuty wszystkich ujęć docs/raporty/img/005-NN.png (1440×900), raport docs/raporty/ZADANIE-005.md, status DO_REVIEW.
