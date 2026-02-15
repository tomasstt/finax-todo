# Finax Todo - Tomáš Takács

Todo aplikácia vytvorená ako technické zadanie pre Finax. Pri dizajne som sa inšpiroval vaším brandingom
snažil som sa použiť farby a estetiku Finaxu, aby výsledok nevyzeral ako typické generické cvičenie.

## Tech Stack

- **Vue 3** s Composition API
- **Pinia** na správu stavu
- **Axios** na volania API
- **Tailwind CSS v4** na štýlovanie
- **Vite** ako build nástroj
- **LocalStorage** na ukladanie todos a eventov

## Ako to spustiť

Potrebuješ Node.js `^20.19.0` alebo `>=22.12.0`.

```bash
git clone https://github.com/tomasstt/finax-todo.git
cd finax-todo
npm install
npm run dev
```

Aplikácia beží na `http://localhost:5173`.

```bash
npm run build    # produkčný build
npm run preview  # náhľad buildu
npm run lint     # lint + autofix
npm run format   # formátovanie kódu
```

## Štruktúra projektu

```
src/
├── assets/
│   └── fonts/
│       └── SF-Pro-Display-Medium.otf
├── components/
│   ├── TodoAlert.vue       # chybová hláška ktorú môžeš zatvoriť
│   ├── TodoBackground.vue  # animovaná SVG kresba na pozadí
│   ├── TodoFilters.vue     # prepínanie filtra all / completed / uncompleted
│   ├── TodoForm.vue        # input na pridanie nového todo
│   ├── TodoHeader.vue      # nadpis + tlačidlo na reset
│   ├── TodoItem.vue        # jeden todo riadok s možnosťou inline úpravy
│   ├── TodoList.vue        # zoznam s pagination a skeleton loaderom
│   └── TodoStats.vue       # Total / Done / Todo
├── stores/
│   └── todo.js             # Pinia store — stav, akcie a gettery
├── App.vue
├── index.css
└── main.js
```

## Čo aplikácia vie

- Načíta všetkých 200 todos z JSONPlaceholder API
- Todos môžeš pridávať, upravovať inline, mazať a označovať ako hotové
- Filter podľa stavu — all, completed, uncompleted
- Pagination po 20 todos
- Všetko sa priebežne ukladá do LocalStorage, takže po obnovení stránky sa nič nestratí
- Tlačidlo na manuálny reset a opätovné načítanie dát z API (užitočné pri testovaní alebo ak chce používateľ obnoviť pôvodný stav todos)

### Pár UX vecí ktoré som pridal navyše

- Skeleton loader kým sa načítavajú dáta
- Prázdny stav keď žiadne todo nezodpovedá filtru
- Validácia vstupu — názov musí mať aspoň 3 znaky
- `Enter` prida todo a uloží úpravu, `Escape` ju zruší
- Chybová hláška keď API nefunguje, dá sa zatvoriť
- Responzívny dizajn — funguje aj na mobile

## Prečo som sa rozhodol takto

**Pinia setup() štýl** — Píšem store rovnakým spôsobom ako komponenty, teda cez `ref` a `computed`. Je to konzistentnejšie a lepšie sa v tom orientujem.

**LocalStorage pri každej zmene** — Jednoduchšie ako riešiť syncing dodatočne. Každá akcia zavolá `saveToLocal()` a hotovo.

**Pagination namiesto infinite scroll** — Pre 200 fixných položiek je pagination prehľadnejší. Používateľ vždy vie na ktorej stránke sa nachádza a môže sa ľahko vrátiť.

**UI stav v komponentoch, nie v store** — Veci ako `editing` alebo `inputError` sú lokálne záležitosti konkrétneho komponentu, nič iné ich nepotrebuje vedieť. Do store patrí iba to čo zdieľajú viaceré komponenty, alebo čo sa musí uložiť.

**Tailwind CSS** — Rýchle na prácu a výsledok je konzistentný bez toho aby som musel riešiť naming pre každú triedu. Vlastné CSS som potreboval iba pre font a SVG animáciu.

## Čo by som pridal s viac časom

- Unit testy cez Vitest pre store akcie a computed hodnoty
- Drag-and-drop zoraďovanie todos
- Termíny splnenia s možnosťou zoradenia
- Podpora tmavého režimu
- Hľadanie / fulltextový filter nad názvami todos
- Optimistic UI updates s možnosťou vrátenia akcie (undo)
