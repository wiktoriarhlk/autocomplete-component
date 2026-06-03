import { useState } from "react";
import { Autocomplete, type AutocompleteItem } from "./components/Autocomplete/Autocomplete";
import "./App.css";

const TAGS: AutocompleteItem[] = [
  { id: "1", label: "JavaScript" },
  { id: "2", label: "TypeScript" },
  { id: "3", label: "React" },
  { id: "4", label: "CSS" },
  { id: "5", label: "HTML" },
  { id: "6", label: "Node.js" },
  { id: "7", label: "Python" },
  { id: "8", label: "GraphQL" },
  { id: "9", label: "REST API" },
  { id: "10", label: "Docker" },
];

interface CityItem extends AutocompleteItem {
  country: string;
}

const CITIES: CityItem[] = [
  { id: "c1", label: "Warsaw", country: "Poland" },
  { id: "c2", label: "Kraków", country: "Poland" },
  { id: "c3", label: "Berlin", country: "Germany" },
  { id: "c4", label: "Paris", country: "France" },
  { id: "c5", label: "London", country: "United Kingdom" },
  { id: "c6", label: "Amsterdam", country: "Netherlands" },
];

function Section({ title, description, children }: {
  title: string;
  description: string;
  children: React.ReactNode;
}) {
  return (
    <div style={{ marginBottom: 48 }}>
      <h2 style={{ fontSize: 16, fontWeight: 600, marginBottom: 4 }}>{title}</h2>
      <p style={{ fontSize: 13, color: "#6b7280", marginBottom: 12 }}>{description}</p>
      {children}
    </div>
  );
}

export default function App() {
  const [tags, setTags] = useState<AutocompleteItem[]>([]);
  const [cities, setCities] = useState<CityItem[]>([]);
  const [limited, setLimited] = useState<AutocompleteItem[]>([]);
  const [noCreate, setNoCreate] = useState<AutocompleteItem[]>([]);

  return (
    <div style={{ maxWidth: 560, margin: "60px auto", padding: "0 24px" }}>
      <h1 style={{ fontSize: 24, fontWeight: 700, marginBottom: 8 }}>
        Autocomplete — demo
      </h1>
      <p style={{ color: "#6b7280", fontSize: 14, marginBottom: 40 }}>
        Generic autocomplete component for React + TypeScript.
      </p>

      <Section
        title="1. Basic — tags"
        description="Select from predefined list or create new tags. Press Backspace to remove last tag."
      >
        <Autocomplete
          items={TAGS}
          selected={tags}
          onChange={setTags}
          placeholder="Search tags..."
          allowCreate={true}
        />
        {tags.length > 0 && (
          <p style={{ marginTop: 8, fontSize: 12, color: "#9ca3af" }}>
            Selected: {tags.map((t) => t.label).join(", ")}
          </p>
        )}
      </Section>

      <Section
        title="2. Custom data type — cities"
        description="Works with any data type. Uses getLabel to display city name, stores full object with country."
      >
        <Autocomplete
          items={CITIES}
          selected={cities}
          onChange={setCities}
          getLabel={(city) => `${city.label}, ${city.country}`}
          placeholder="Search cities..."
          allowCreate={false}
          noResultsText="No cities found"
        />
        {cities.length > 0 && (
          <p style={{ marginTop: 8, fontSize: 12, color: "#9ca3af" }}>
            Selected: {cities.map((c) => `${c.label} (${c.country})`).join(", ")}
          </p>
        )}
      </Section>

      <Section
        title="3. Max 3 selections"
        description="maxSelected prop limits how many items can be selected."
      >
        <Autocomplete
          items={TAGS}
          selected={limited}
          onChange={setLimited}
          placeholder="Pick up to 3 tags..."
          allowCreate={true}
          maxSelected={3}
        />
        <p style={{ marginTop: 8, fontSize: 12, color: "#9ca3af" }}>
          {limited.length}/3 selected
        </p>
      </Section>

      <Section
        title="4. No create — allowCreate=false"
        description="User can only pick from the predefined list, cannot add new items."
      >
        <Autocomplete
          items={TAGS}
          selected={noCreate}
          onChange={setNoCreate}
          placeholder="Search tags..."
          allowCreate={false}
        />
      </Section>

      <Section
        title="5. Disabled"
        description="disabled prop disables the entire component."
      >
        <Autocomplete
          items={TAGS}
          selected={[{ id: "1", label: "JavaScript" }]}
          onChange={() => {}}
          placeholder="Disabled..."
          disabled={true}
        />
      </Section>
    </div>
  );
}