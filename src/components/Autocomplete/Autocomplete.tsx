import { useState, useRef, useEffect, useId,type KeyboardEvent } from "react";
import "./Autocomplete.css";

export interface AutocompleteItem {
  id: string;
  label: string;
}

export interface AutocompleteProps<T extends AutocompleteItem> {
  /** List of items to choose from */
  items: T[];
  /** Currently selected items */
  selected: T[];
  /** Called when selection changes */
  onChange: (selected: T[]) => void;
  /** How to display an item. Defaults to item.label */
  getLabel?: (item: T) => string;
  /** Input placeholder text */
  placeholder?: string;
  /** Allow creating new items not in the list. Defaults to true */
  allowCreate?: boolean;
  /** Maximum number of selected items */
  maxSelected?: number;
  /** Message shown when no results match */
  noResultsText?: string;
  /** Label for the create new item option */
  createText?: (value: string) => string;
  /** Custom item creation logic. If not provided, creates { id, label } */
  onCreateItem?: (label: string) => T;
  /** Custom filter logic. Useful for async search or fuzzy matching */
  filterItems?: (items: T[], query: string) => T[];
  /** Called on every input change. Useful for async/server-side search */
  onInputChange?: (value: string) => void;
  /** Disables the component */
  disabled?: boolean;
  /** ID for the input element, useful when paired with a <label> */
  id?: string;
}

export function Autocomplete<T extends AutocompleteItem>({
  items,
  selected,
  onChange,
  getLabel = (item) => item.label,
  placeholder = "Type to search...",
  allowCreate = true,
  maxSelected,
  noResultsText = "No results found",
  createText = (v) => `Add "${v}"`,
  onCreateItem,
  filterItems,
  onInputChange,
  disabled = false,
  id,
}: AutocompleteProps<T>) {
  const [inputValue, setInputValue] = useState("");
  const [isOpen, setIsOpen] = useState(false);
  const [activeIndex, setActiveIndex] = useState(-1);

  const inputRef = useRef<HTMLInputElement>(null);
  const listRef = useRef<HTMLUListElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const generatedId = useId();
  const listboxId = `${generatedId}-listbox`;

  const selectedIds = new Set(selected.map((s) => s.id));

  const filteredByQuery = filterItems
    ? filterItems(items, inputValue)
    : items.filter((item) =>
        getLabel(item).toLowerCase().includes(inputValue.toLowerCase())
      );

  const filtered = filteredByQuery.filter((item) => !selectedIds.has(item.id));

  const canCreate =
    allowCreate &&
    inputValue.trim().length > 0 &&
    !items.some(
      (item) =>
        getLabel(item).toLowerCase() === inputValue.trim().toLowerCase()
    ) &&
    !selected.some(
      (item) =>
        getLabel(item).toLowerCase() === inputValue.trim().toLowerCase()
    );

  const reachedMax =
    maxSelected !== undefined && selected.length >= maxSelected;

  const options = canCreate
    ? [...filtered, { __create: true } as unknown as T]
    : filtered;

  useEffect(() => {
    setActiveIndex(-1);
  }, [inputValue]);

  useEffect(() => {
    function handleClickOutside(e: MouseEvent) {
      if (
        containerRef.current &&
        !containerRef.current.contains(e.target as Node)
      ) {
        setIsOpen(false);
        setInputValue("");
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  function selectItem(item: T | { __create: true }) {
  if (reachedMax) return;
    if ("__create" in item) {
      const newItem = onCreateItem
        ? onCreateItem(inputValue.trim())
        : ({
            id: `created-${Date.now()}`,
            label: inputValue.trim(),
          } as unknown as T);
      onChange([...selected, newItem]);
    } else {
      onChange([...selected, item]);
    }
    setInputValue("");
    setActiveIndex(-1);
    inputRef.current?.focus();
  }

  function removeItem(id: string) {
    onChange(selected.filter((s) => s.id !== id));
  }

  function handleKeyDown(e: KeyboardEvent<HTMLInputElement>) {
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setIsOpen(true);
      setActiveIndex((i) => {
        const next = Math.min(i + 1, options.length - 1);
        const el = listRef.current?.children[next] as HTMLElement;
        el?.scrollIntoView({ block: "nearest" });
        return next;
      });
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setActiveIndex((i) => {
        const next = Math.max(i - 1, -1);
        if (next >= 0) {
          const el = listRef.current?.children[next] as HTMLElement;
          el?.scrollIntoView({ block: "nearest" });
        }
        return next;
      });
    } else if (e.key === "Enter") {
      e.preventDefault();
      if (activeIndex >= 0 && activeIndex < options.length) {
        selectItem(options[activeIndex]);
      }
    } else if (e.key === "Escape") {
      setIsOpen(false);
      setInputValue("");
      setActiveIndex(-1);
    } else if (
      e.key === "Backspace" &&
      inputValue === "" &&
      selected.length > 0
    ) {
      removeItem(selected[selected.length - 1].id);
    }
  }

  const activeOptionId =
    activeIndex >= 0 ? `${listboxId}-option-${activeIndex}` : undefined;

  return (
    <div className="ac-root" ref={containerRef}>
      <div
        className={`ac-field ${isOpen ? "ac-field--open" : ""} ${disabled ? "ac-field--disabled" : ""}`}
        onClick={() => {
          if (!disabled) {
            inputRef.current?.focus();
            setIsOpen(true);
          }
        }}
        role="group"
        aria-label="Autocomplete"
      >
        {selected.map((item) => (
          <span key={item.id} className="ac-tag">
            <span className="ac-tag__label">{getLabel(item)}</span>
            <button
              className="ac-tag__remove"
              onClick={(e) => {
                e.stopPropagation();
                removeItem(item.id);
              }}
              aria-label={`Remove ${getLabel(item)}`}
              type="button"
              disabled={disabled}
            >
              ×
            </button>
          </span>
        ))}

        <input
          ref={inputRef}
          id={id}
          className="ac-input"
          value={inputValue}
          onChange={(e) => {
            setInputValue(e.target.value);
            setIsOpen(true);
            onInputChange?.(e.target.value);
          }}
          onFocus={() => setIsOpen(true)}
          onKeyDown={handleKeyDown}
          placeholder={
            reachedMax
              ? "Type to add new..."
              : selected.length === 0
              ? placeholder
              : ""
          }
          aria-autocomplete="list"
          aria-expanded={isOpen}
          aria-controls={listboxId}
          aria-activedescendant={activeOptionId}
          role="combobox"
          autoComplete="off"
          disabled={disabled}
        />
      </div>

      {isOpen && options.length > 0 && (
        <ul
          className="ac-dropdown"
          id={listboxId}
          role="listbox"
          ref={listRef}
          aria-label="Suggestions"
        >
          {options.map((option, index) => {
            const isCreate = "__create" in option;
            const label = isCreate
              ? createText(inputValue)
              : getLabel(option as T);
            return (
              <li
                key={isCreate ? "__create" : (option as T).id}
                id={`${listboxId}-option-${index}`}
                className={`ac-option ${index === activeIndex ? "ac-option--active" : ""} ${isCreate ? "ac-option--create" : ""}`}
                role="option"
                aria-selected={index === activeIndex}
                onMouseDown={(e) => {
                  e.preventDefault();
                  selectItem(option);
                }}
                onMouseEnter={() => setActiveIndex(index)}
              >
                {isCreate && <span className="ac-option__icon">+</span>}
                {label}
              </li>
            );
          })}
        </ul>
      )}

      {isOpen && options.length === 0 && inputValue.length > 0 && (
        <div className="ac-empty" role="status">
          {noResultsText}
        </div>
      )}
    </div>
  );
}