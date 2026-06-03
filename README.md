# Autocomplete Component

A generic, accessible autocomplete component built with React and TypeScript — recruitment assignment for NoA Ignite 2026.

## Getting Started

### Requirements

- [Node.js](https://nodejs.org) v18 or higher
- npm (included with Node.js)

### Installation

```bash
npm install
```

### Running locally

```bash
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) in your browser.

The demo page shows 5 different usage examples of the component.

### Building for production

```bash
npm run build
```

## Features

- Select one or more items from a predefined list
- Create new items dynamically if not found in the list
- Keyboard navigation: Arrow Up / Arrow Down / Enter / Escape / Backspace
- Selected items displayed as removable tags
- Fully generic - works with any data type (tags, addresses, cities, etc.)
- ARIA accessible: combobox, listbox, aria-activedescendant, roles

## Component API

```tsx
import { Autocomplete } from "./components/Autocomplete/Autocomplete";
```

### Props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `items` | `T[]` | required | Predefined list of items to choose from |
| `selected` | `T[]` | required | Currently selected items |
| `onChange` | `(selected: T[]) => void` | required | Called when selection changes |
| `getLabel` | `(item: T) => string` | `item.label` | How to extract display label from item |
| `placeholder` | `string` | `"Type to search..."` | Input placeholder text |
| `allowCreate` | `boolean` | `true` | Allow creating new items not in the list |
| `maxSelected` | `number` | `undefined` | Maximum number of selected items |
| `noResultsText` | `string` | `"No results found"` | Message when no results match |
| `createText` | `(value: string) => string` | `Add "..."` | Label for the create new item option |
| `onCreateItem` | `(label: string) => T` | `undefined` | Custom item creation logic |
| `filterItems` | `(items: T[], query: string) => T[]` | `undefined` | Custom filter logic, useful for fuzzy search or server-side search |
| `onInputChange` | `(value: string) => void` | `undefined` | Called on every input change, useful for async search |
| `disabled` | `boolean` | `false` | Disables the entire component |
| `id` | `string` | `undefined` | ID for the input element, useful when paired with a `<label>` |

### Basic usage

```tsx
import { useState } from "react";
import { Autocomplete, type AutocompleteItem } from "./components/Autocomplete/Autocomplete";

const TAGS: AutocompleteItem[] = [
  { id: "1", label: "React" },
  { id: "2", label: "TypeScript" },
  { id: "3", label: "CSS" },
];

function App() {
  const [selected, setSelected] = useState<AutocompleteItem[]>([]);

  return (
    <Autocomplete
      items={TAGS}
      selected={selected}
      onChange={setSelected}
      placeholder="Search tags..."
      allowCreate={true}
    />
  );
}
```

### Custom data type

The component is fully generic — it works with any object type that has `id` and `label` fields:

```tsx
interface CityItem extends AutocompleteItem {
  country: string;
}

const CITIES: CityItem[] = [
  { id: "c1", label: "Warsaw", country: "Poland" },
  { id: "c2", label: "Kraków", country: "Poland" },
];

<Autocomplete
  items={CITIES}
  selected={selectedCities}
  onChange={setSelectedCities}
  getLabel={(city) => `${city.label}, ${city.country}`}
  allowCreate={false}
/>
```

### Server-side search

```tsx
<Autocomplete
  items={results}
  selected={selected}
  onChange={setSelected}
  onInputChange={(query) => fetchFromServer(query)}
  filterItems={(items) => items}
/>
```

## Keyboard Navigation

| Key | Action |
|-----|--------|
| `Arrow Down` | Move to next option |
| `Arrow Up` | Move to previous option |
| `Enter` | Select highlighted option |
| `Escape` | Close dropdown |
| `Backspace` | Remove last selected tag (when input is empty) |

## Accessibility

- `role="combobox"` on input
- `role="listbox"` on dropdown
- `role="option"` on each item
- `aria-expanded` reflects dropdown state
- `aria-activedescendant` tracks highlighted option
- `aria-selected` on active option
- `aria-label` on remove buttons

## AI Usage

AI tools were used during development. See [ai-logs.md](./ai-logs.md) for full details.