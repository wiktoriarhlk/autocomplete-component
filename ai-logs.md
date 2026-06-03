# AI Usage Log

This file documents the use of AI tools (Claude by Anthropic) during the development of this assignment.

## Summary

AI was used in a pair-programming style throughout the development process — helping scaffold the project structure, design the component API, and think through implementation details. All suggestions were reviewed, discussed and adjusted before being included in the final code.

---


### Prompt 1

> Mam zadanie rekrutacyjne: napisać generyczny komponent autocomplete w React + TypeScript. Komponent ma przyjmować listę itemów, pozwalać wybierać wiele, usuwać wybrane, tworzyć nowe dynamicznie i obsługiwać klawiaturę. Jak podejść do tego zadania i jak zaplanować strukturę?

**Odpowiedź AI (skrót):**
Zaproponowano podział na: typy/interfejsy, stan wewnętrzny komponentu, logikę filtrowania, obsługę klawiatury, renderowanie tagów i dropdownu. Omówiono controlled component pattern — trzymanie stanu `selected` na zewnątrz i przekazywanie przez `onChange`. Zasugerowano strukturę folderów z osobnym plikiem CSS.

---

### Prompt 2

> Zaprojektuj API komponentu — jakie propsy i callbacki powinien mieć żeby był naprawdę generyczny i API-first?

**Odpowiedź AI (skrót):**
Zaproponowano interfejs z propsami: `items`, `selected`, `onChange`, `getLabel` (generyczność dla różnych typów danych), `allowCreate`, `maxSelected`, `placeholder`, `noResultsText`, `createText`. Następnie omówiono bardziej zaawansowane propsy: `onCreateItem` (własna logika tworzenia), `filterItems` (własne filtrowanie, przydatne do async/fuzzy search), `onInputChange` (callback do server-side search), `disabled`, `id`.

---

### Prompt 3

> Jak zaimplementować obsługę klawiatury — ArrowUp, ArrowDown, Enter, Escape, Backspace?

**Odpowiedź AI (skrót):**
Wyjaśniono podejście z `activeIndex` w stanie — liczba wskazująca który element jest podświetlony. Opisano logikę każdego klawisza: strzałki zmieniają index z clampingiem do granic listy, Enter wywołuje `selectItem`, Escape zamyka dropdown i czyści input, Backspace przy pustym inpucie usuwa ostatni tag.

---

### Prompt 4

> Jak zapewnić dostępność (ARIA) dla komponentu autocomplete?

**Odpowiedź AI (skrót):**
Omówiono wzorzec ARIA combobox: `role="combobox"` na inpucie, `aria-expanded`, `aria-controls` wskazujący na listbox, `aria-activedescendant` z ID aktywnej opcji. Na liście `role="listbox"`, na każdej opcji `role="option"` z `aria-selected`. Na przyciskach usuwania tagów `aria-label` z nazwą usuwanego itemu. Zasugerowano użycie `useId` do generowania unikalnych ID.

---

### Prompt 5

> Jak pokazać generyczność komponentu w demo? Zadanie mówi o tagach ale też adresach itp.

**Odpowiedź AI (skrót):**
Zaproponowano stworzenie kilku sekcji demo: podstawowe tagi, niestandardowy typ danych z dodatkowym polem (np. miasto z krajem) i własnym `getLabel`, przykład z `maxSelected`, przykład z `allowCreate=false`, przykład z `disabled`. Każda sekcja pokazuje inny aspekt API.

---

### Prompt 6

> Napisz README.md dla tego projektu — powinno zawierać opis, instrukcję uruchomienia, tabelę propsów z opisami i przykłady użycia.

**Odpowiedź AI (skrót):**
Wygenerowano README z sekcjami: Getting Started (wymagania, instalacja, uruchomienie, build), Features, Component API z tabelą wszystkich propsów, przykłady użycia (basic, custom data type, server-side search), tabela keyboard navigation, sekcja accessibility.

---

### Prompt 7

> Napisz plik ai-logs.md dokumentujący użycie AI podczas tego projektu. 

**Odpowiedź AI (skrót):**
Wygenerowano plik ai-logs.md z podsumowaniem sposobu użycia AI, chronologiczną listą promptów dotyczących planowania struktury, projektowania API, implementacji klawiatury, dostępności i demo. Dodano sekcję opisującą co nie było generowane przez AI.

---

## What was NOT AI-generated

- Finalne decyzje dotyczące kształtu API i nazewnictwa propsów
- Wybór CSS — stylowanie tagów jako pill, kolorystyka, animacje focus
- Decyzja o tym jak obsługiwać tworzenie nowych itemów gdy wszystkie predefiniowane są już wybrane
- Testowanie i weryfikacja każdej funkcji w przeglądarce
- Dobór konkretnych danych w demo