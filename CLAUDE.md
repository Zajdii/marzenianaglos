# Projekt: Marzenia na Głos - strona zespołu muzycznego

## 1. Cel, charakter i architektura projektu
Wielostronicowa (w stylu multi-page static site), lekka strona dla 7-osobowego zespołu muzycznego **Marzenia na Głos** (3 wokale żeńskie, klawisz, gitara, bas, perkusja + okazjonalnie inne instrumenty ad hoc).

Zespół wykonuje znane utwory w nowych, autorskich aranżacjach, dzieląc działalność na trzy repertuary:
1. **Repertuar bajkowy**: piosenki ze znanych bajek dla dzieci.
2. **Repertuar świąteczny**: bożonarodzeniowe przeboje i kolędy.
3. **Repertuar rozrywkowy**: znane kawałki popowe i rockowe w świeżych aranżacjach.

Hosting: **GitHub Pages** (statyczny HTML + CSS + opcjonalny lekki JS). Bez zależności wymagających serwera czy skomplikowanego budowania.
- Wszystkie ścieżki do plików (`./assets/...`, `./style.css`, linki do podstron `./o-nas.html`, `./rider.html` itd.) muszą być względne, aby działały poprawnie zarówno lokalnie, jak i na `https://zajdii.github.io/marzenia-na-glos/` oraz docelowo na własnej domenie.
- Wspólne elementy (nawigacja, stopka, zmienne design systemu) utrzymuj spójnie na wszystkich stronach, najlepiej w jednym wspólnym arkuszu stylów (`style.css`) i lekkim skrypcie (`main.js`, np. do obsługi menu mobilnego czy prostego podglądu zdjęć).

---

## 2. Samodzielne dopracowanie i utrzymanie Design Systemu przez Claude Code
Przy pierwszym uruchomieniu na tym projekcie **nie poprzestawaj na surowym przepisaniu kolorów: przygotuj i uporządkuj w projekcie praktyczny, roboczy design system (tokeny CSS, skale typografii, odstępów i komponentów), na którym będziesz mógł wygodnie pracować w kolejnych iteracjach**.
- Zdefiniuj czytelne zmienne CSS (`--bg-*`, `--text-*`, `--accent-*`, `--border-*`, `--space-*`, `--radius-*`, `--font-*`).
- Stwórz spójne, reużywalne klasy komponentów (przyciski, karty, nagłówki sekcji, siatki galerii, listy, bloki informacyjne), aby każda kolejna podstrona i każda nowa partia zdjęć dodawana w kolejnych promptach wyglądała tak samo spójnie i nie wymagała przepisywania stylów od zera.
- Jeśli w trakcie dalszej pracy (np. przy dokładaniu galerii z koncertów czy rozbudowie ridera) pojawią się nowe wzorce UI, aktualizuj je spójnie w `style.css` oraz opisz krótko w sekcji notatek roboczych na końcu tego pliku `CLAUDE.md` (jeśli będzie to pomocne przy kolejnych sesjach).

---

## 3. Estetyka i Design System: Japandi / Ziemia / Pastelowa Oliwka

### Paleta kolorów (baza jasna + pastelowa oliwka)
- `--bg-primary`: `#F6F4EF` (ciepły, niebielony papier / jasny len: główne tło)
- `--bg-secondary`: `#EDE9DF` (ciepły piasek / surowa glina: karty, wydzielone sekcje)
- `--text-primary`: `#262522` (głęboki węgiel drzewny: główny tekst i nagłówki)
- `--text-secondary`: `#5C5952` (ciepły grafit / kamień: opisy, podpisy, metadane)
- `--accent-olive`: `#7A896B` (pastelowa, przygaszona oliwka: główny kolor przewodni, przyciski, aktywne elementy, akcenty)
- `--accent-olive-hover`: `#647256` (przyciemniona oliwka po najechaniu)
- `--accent-olive-soft`: `#E3E7DC` (jasna szałwiowo-oliwkowa mgiełka: delikatne etykiety/tagi)
- `--border-subtle`: `#DDD7CA` (cienkie linie `1px` do porządkowania układu)

### Typografia (Google Fonts z pełnymi polskimi znakami)
- Nowoczesny, spokojny font sans-serif (np. `Plus Jakarta Sans` lub `DM Sans`, z polskimi znakami `ą, ć, ę, ł, ń, ó, ś, ź, ż`).
- **ZAKAZ używania CAPS LOCKA (`text-transform: uppercase`)** w nagłówkach, przyciskach, menu i etykietach. Stosuj naturalną wielkość liter (Sentence case).
- Dużo światła (whitespace), czytelne interlinie, spokojna hierarchia.

### Antywzorce (czego absolutnie NIE robić)
- **Zero gradientów** (w tłach, przyciskach, kartach, nagłówkach).
- **Zero typowych „AI-owych” ozdobników:** żadnych neonów, szklanych kart (`backdrop-blur`), sztucznych świecących poświat, wyskakujących/podskakujących bajerów i generycznych ikon w kolorowych kółkach.
- **Zero ciężkich cieni (`box-shadow`)**: zamiast cieni używaj subtelnych linii `1px` i różnic w odcieniach tła.
- **Zero kolorowych pasków po lewej stronie boksów** (`border-left` w kolorze akcentu, „callouty” z belką z boku). Bloki wyróżniamy tłem i pełną cienką ramką `1px` w kolorze `--border-subtle`.
- Zaokrąglenia subtelne, organiczne (np. `8px`-`12px`), bez przesadnych „pigułek” na dużych blokach.

---

## 4. Struktura strony i wymagane podstrony

### A. Strona główna (`index.html`)
- **Nawigacja:** logotyp zespołu (`./assets/logo.*` z eleganckim fallbackiem tekstowym „Marzenia na Głos”) oraz czytelne przejścia do strony głównej i podstron (`O nas`, `Repertuar`, `Rider`, `Kontakt`).
- **Sekcja otwierająca (Hero):** duże, szerokie zdjęcie zespołu (`./assets/zespol.*` z sensownym placeholderem, jeśli plik nie jest jeszcze podmieniony), nazwa/tożsamość zespołu, krótki opis charakteru grania i szybkie odnośniki.
- **Krótkie bio:** zwięzłe wprowadzenie o zespole (3 wokale żeńskie, klawisz, gitara, bas, perkusja + okazjonalne instrumenty ad hoc; znane utwory w nowych aranżacjach).
- **Trzy repertuary:** przejrzyste karty/sekcje prowadzące do podstron poszczególnych repertuarów wraz z galeriami zdjęć z koncertów:
  - **Repertuar bajkowy** (piosenki ze znanych bajek dla dzieci)
  - **Repertuar świąteczny** (bożonarodzeniowe piosenki i kolędy)
  - **Repertuar rozrywkowy** (znane kawałki popowe i rockowe w nowych aranżacjach)
- **Kontakt i social media:** wyraźny, klikalny numer telefonu (`tel:...`), linki do social mediów oraz miejsce na social/kontakt z łatwą podmianą danych przez użytkownika.

### B. Podstrona „O nas” (`o-nas.html`)
- Szersze przedstawienie zespołu i podejścia do muzyki.
- **Skład zespołu:** miejsce na zdjęcie oraz krótki opis **każdego członka zespołu** (przejrzysta, gotowa do uzupełnienia struktura dla 7 osób + wzmianka o okazjonalnych gościach/instrumentach ad hoc, z czytelnymi placeholderami na imiona, role i opisy).

### C. Podstrony repertuarów (z galeriami zdjęć z koncertów)
- Osobne podstrony: `repertuar-bajkowy.html`, `repertuar-swiateczny.html`, `repertuar-rozrywkowy.html`.
- Każda zawiera opis danego repertuaru oraz **dedykowaną galerię zdjęć z koncertów w tym repertuarze**, zaprojektowaną tak, aby zdjęcia dostarczane w kolejnych promptach można było łatwo dodawać i podpisywać bez psucia układu.

### D. Podstrona „Rider” (`rider.html`)
- Przejrzysta podstrona z riderem (technicznym i organizacyjnym): skład/stanowiska na scenie, nagłośnienie/odsłuchy, zasilanie, przestrzeń/garderoba/zaplecze oraz łatwe do edycji pola na konkretne wymagania zespołu i kontakt techniczny.

---

## 5. Zasady pracy z użytkownikiem
- W pierwszej iteracji zbuduj spójny fundament (design system / `style.css` + `index.html` + podstrony `o-nas.html`, `rider.html` oraz trzy podstrony repertuarów z gotowymi miejscami na galerie koncertowe).
- Zdjęcia koncertowe do poszczególnych repertuarów użytkownik będzie dosyłał w kolejnych promptach: galerie mają pozwalać łatwo dopinać nowe fotografie.
- Komentuj kluczowe miejsca w kodzie po polsku (gdzie podmienić telefon, linki social, teksty, zdjęcia i pozycje ridera).

---

## 6. Notatki robocze (dla kolejnych sesji)

### Pliki
- `style.css`: cały design system (tokeny na górze, potem komponenty, na końcu style druku).
- `main.js`: menu mobilne, fallback logo, placeholdery brakujących zdjęć, lightbox galerii, przycisk drukowania ridera, rok w stopce.
- Strony (7): `index.html`, `o-nas.html`, trzy `repertuar-*.html`, `rider.html` (dla klubów i domów kultury), `wspolpraca.html` (zasady współpracy: ZAiKS, nagłośnienie wg ridera, wynagrodzenie, kontakt do lidera).
- Menu: Strona główna, O nas, Repertuar, Rider, Współpraca, Kontakt. Menu mobilne włącza się poniżej 960 px.
- Nagłówek i stopka są **skopiowane w każdym z 7 plików HTML** (brak builda). Zmiana w nawigacji lub stopce = zmiana we wszystkich plikach. Na każdej stronie aktywny link ma `aria-current="page"`.

### Dane kontaktowe (powtarzają się w każdym pliku HTML)
- Główny kontakt (koncerty, współpraca): **Mateusz Krasny, lider zespołu**, `+48 694 511 638` / `tel:+48694511638`. Jest w sekcjach kontaktu, stopce, przyciskach „Zadzwoń” i na jego karcie w O nas.
- Kontakt techniczny (tylko na dole `rider.html`): Marcin Hajduk, `+48 604 204 591` / `tel:+48604204591`.
- E-mail: `marzenianaglos@gmail.com`.
- Social: `https://www.facebook.com/MarzeniaNaGlos`, `https://www.youtube.com/@marzenianaglos`, `https://www.instagram.com/marzenia_na_glos/` (bez parametru śledzącego `igsh`). Instagram jest w stopce wszystkich stron i w listach kontaktowych (index, współpraca), ikona `#instagram`.
- Każdy tekst do uzupełnienia jest w `<span class="fill">[...]</span>`: podświetla się na stronie, więc łatwo go znaleźć. Po wpisaniu treści usuń span.

### Logo i zdjęcia (struktura `assets/`)
- `assets/logo.jpg`: pełne logo (ciemne tło), pokazywane w stopce.
- `assets/logo-znak.png`: wycięty znak (nuta w okręgu) do nagłówka.
- `assets/logo-napis.svg`: napis „Marzenia na Głos” w nagłówku obok znaku (`img.brand__wordmark`, wysokość 2,25 rem). To ciemna wersja (#262522) oryginału użytkownika, który miał jasny gradient. W komentarzach SVG nie używaj „--” (psuje plik).
- Sygnet w przeglądarce (ten sam znak): `assets/favicon-32.png`, `assets/favicon.png` (192 px), `assets/apple-touch-icon.png` (180 px). Linki w `<head>` każdej strony.
- `assets/rider/marzenia-na-glos-rider-techniczny.pdf`: rider do pobrania. Nowa wersja = podmień plik i zaktualizuj `rider.html`.
- `assets/zespol.jpg`: zdjęcie w hero strony głównej (proporcje 16:9, min. 2000 px szerokości).
- `assets/sklad/<imie-nazwisko>.jpg`: portrety składu (4:5): `asia-falkowska`, `lidia-plociennik`, `ania-wlodarczyk`, `mateusz-krasny`, `marcin-hajduk`, `krzysiek-kudla`, `michal-bartos`.
- Każda osoba ma dwa zdjęcia: `<imie-nazwisko>.jpg` (prywatne, domyślnie widoczne) i `<imie-nazwisko>-instrument.jpg` (z instrumentem). Karta `.flip` > `.flip__inner` > dwa `.media.flip__face` (tył: `--back`) obraca się po najechaniu (dotyk: stuknięcie, klawiatura: fokus). `main.js` włącza obrót (`.is-flippable`) tylko, gdy oba pliki istnieją. Przy `prefers-reduced-motion` zdjęcia podmieniają się bez obrotu. Gotowe: Marcin Hajduk (zdjęcia przeskalowane do 1200 x 1600). Brakujące portrety pokazują neutralne „Zdjęcie wkrótce” (bez ścieżki pliku, bo to widzą odwiedzający). Siatki składu mają `.member-grid`: na telefonie (do 600 px) 2 kolumny.
- Skład w O nas jest podzielony na grupy „Wokal” (3 osoby) i „Instrumenty” (4 osoby). Zespół to amatorzy z pasji (każdy pracuje na co dzień): tak o sobie mówią, bez przesadnego akcentu na „autorskie aranżacje”.
- `assets/galeria/<repertuar>/01.jpg`, `02.jpg` ...: galerie (`bajkowy`, `swiateczny`, `rozrywkowy`). Pierwsze zdjęcie (`01.jpg`) jest też okładką karty repertuaru na stronie głównej.
- Brakujące zdjęcie nie psuje układu: `main.js` dodaje klasę `.is-empty`, a CSS pokazuje tekst z atrybutu `data-placeholder`.

### Wzorce UI (klasy)
- Układ: `.container`, `.container--narrow`, `.section`, `.section--alt` (tło piaskowe), `.section-head`, `.split` (2 kolumny), `.grid` + `.grid--2/3/4`, `.stack` (pionowe odstępy).
- Tekst: `.lead`, `.muted`, `.fill` (placeholder). **Nie używamy nadtytułów `.eyebrow`** nad nagłówkami (decyzja użytkownika: usunięte ze wszystkich stron; klasa została w CSS, ale nie wracaj do niej).
- O nas, sekcja „Gramy z pasji”: zdjęcie `assets/o-nas.jpg` (4:3, `.media--photo`) pod nagłówkiem.
- Akcje: `.btn` + `.btn--primary` / `.btn--secondary` / `.btn--text`, `.btn-row`.
- Treść: `.card` (+ `.card--link`, `.card__media`, `.card__body`, `.card__title`, `.card__text`, `.card__more`), `.tag`, `.facts` (lista definicji klucz-wartość), `.note` (blok informacyjny: tło + pełna ramka 1px, bez paska z boku), `.song-list`, `.member`, `.member-group__title` (nagłówek grupy w składzie), `.facts--compact`.
- Przełącznik dwóch wariantów: `.segmented` (`data-version-switch`) z przyciskami `.segmented__btn[data-version]` + panele `[data-version-panel]` w tej samej sekcji (main.js). Bez JS widać oba panele; na wydruku też oba.
- `.spec-grid` > `.spec` to ogólny wzorzec krótkich bloków (rider, zasady współpracy).
- Media: `.media` + proporcje `.media--hero` (16:9), `.media--photo` (4:3), `.media--portrait` (4:5), `.media--wide` (3:2).
- Galeria: `.gallery` > `figure.gallery__item` > `a.gallery__link.media` + `figcaption.gallery__caption`. Lightbox działa automatycznie dla każdego `.gallery__link`.
- Rider (dane z PDF zespołu: wersje optimum i minimum): `.toc` (spis treści), `.rider-section`, `.version-card` (+ `--primary`) ze `.stats`, `.spec-grid` > `.spec`, `.note--highlight` + `.note__big`, `.table-wrap` + `.table` (+ `--compact`, `.center`, `.dot` / `.dot--off`), `.table-note`, `.h-with-tag`.
- Stage plot w HTML: `.stage-wrap` > `.stage` > `.stage__grid` > `.stage__item` (`--back` = tylny rząd) z `.stage__box`, `.stage__power` (230 V), `.stage__monitor` (`--shared`, `--none`); `.stage__audience`, `.stage__legend`.
- Podstrony: `.page-hero` (nagłówek podstrony), `.subnav` (przełącznik repertuarów), `.cta` (pas z zaproszeniem do kontaktu).

### Ikony
- Sprite `assets/icons.svg` (ścieżki w stylu Lucide, licencja ISC). Użycie: `<svg class="icon" aria-hidden="true"><use href="./assets/icons.svg#ID"></use></svg>` przed tekstem.
- Dostępne ID: clock, users, user, map-pin, phone, mail, facebook, youtube, music, list-music, mic, star, snowflake, building, speaker, sliders, headphones, plug, file-text, wallet, calendar, download, play, video. Nowa ikona = nowy `<symbol>` w sprite.
- Rozmiary i kolor: `.icon` (1em, kolor tekstu), `--sm`, `--lg`, `--accent` (oliwka). `.with-icon` = tekst z ikoną w linii. Ikony mają być **dyskretne**: cienka linia, bez kółek i tła (decyzja użytkownika).
- Gdzie są: etykiety `.facts dt`, `.spec__label`, `.contact-list__label`, `.subnav`, `.card__icon` na kartach repertuarów, przyciski telefonu i PDF.
- Wyjątek: `facebook`, `instagram`, `youtube` to pełne, jednokolorowe logotypy serwisów (własne `fill`), w kolorze oliwki. Są w listach kontaktowych i w stopce (stopka: telefon, e-mail i social z ikonami, klasa `.with-icon`).
- Numer telefonu w sekcjach kontaktu (`.contact-phone`) jest średniej wielkości (`--font-size-lg`) z ikoną telefonu przed numerem.
- Przypisanie repertuarów: bajkowy = star, świąteczny = snowflake, rozrywkowy = mic.

### Repertuary (ustalenia z zespołem)
- Bajkowy: dla dzieci i dorosłych, ok. 60 minut, głównie domy kultury i inne instytucje kultury.
- Świąteczny: dla każdego, ok. 60 minut, domy kultury i kluby.
- Rozrywkowy: dla każdego, 45-90 minut (długość do ustalenia), głównie kluby.
- O składzie (czasem powiększony o dodatkowych muzyków) piszemy **tylko** przy bajkowym i świątecznym.
- Zamiast list piosenek pokazujemy nagrania z koncertów: `.video-list` > `figure.video` > `.video__frame` (iframe youtube-nocookie, `loading="lazy"`) + `figcaption.video__caption` (`.video__title`, `.video__meta`). Brak nagrania = `.video__frame--empty` z tekstem `.fill`. Przykład: koncert świąteczny MCK Płońsk 2025 (`5fsm0rRKS_o`, od początku: bez parametru start, decyzja użytkownika). Skład w O nas: obie grupy w `.grid.member-grid` (auto-fill), żeby portrety wokalistek i instrumentalistów miały tę samą wielkość.
- Zespół **nie gra wesel, imprez firmowych i podobnych wydarzeń** (zapisane na `wspolpraca.html`). Nie wspominaj o nich nigdzie jako o ofercie.

### Dostępność i kontrast
- Tekst biały na `--accent-olive` (#7A896B) ma kontrast ok. 3,7:1 (poniżej WCAG AA 4,5:1). Dlatego przyciski i linki tekstowe używają `--accent-olive-strong` (#647256, kontrast 5,1:1), a jaśniejsza oliwka służy do linii, podkreśleń i akcentów dekoracyjnych.
