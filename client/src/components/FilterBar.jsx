import { CATEGORIES, SORT_OPTIONS } from "../constants.js";

// Search box + sort menu + aisle (category) buttons.
// It does not filter anything itself: it shows the current values (props)
// and tells the parent page when the user changes something (onChange props).
export default function FilterBar({ search, onSearchChange, category, onCategoryChange, sortBy, onSortChange }) {
  return (
    <section className="filters" aria-label="Search, filter and sort products">
      <div className="filters__row">
        <div className="field">
          <label htmlFor="search">Search products</label>
          <input
            id="search"
            type="search"
            placeholder="Try “milk” or “apples”"
            value={search}
            onChange={(event) => onSearchChange(event.target.value)}
          />
        </div>

        <div className="field">
          <label htmlFor="sort">Sort by</label>
          <select id="sort" value={sortBy} onChange={(event) => onSortChange(event.target.value)}>
            {SORT_OPTIONS.map((option) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>
        </div>
      </div>

      <fieldset className="aisle-filter">
        <legend>Aisle</legend>
        <div className="aisle-filter__list">
          <button
            type="button"
            className="aisle-chip"
            aria-pressed={category === "All"}
            onClick={() => onCategoryChange("All")}
          >
            <span className="aisle-chip__num">★</span>
            All
          </button>
          {CATEGORIES.map((aisle) => (
            <button
              key={aisle.name}
              type="button"
              className="aisle-chip"
              aria-pressed={category === aisle.name}
              onClick={() => onCategoryChange(aisle.name)}
            >
              <span className="aisle-chip__num">{aisle.number}</span>
              {aisle.name}
            </button>
          ))}
        </div>
      </fieldset>
    </section>
  );
}
