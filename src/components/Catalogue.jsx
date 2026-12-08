import React, { useState } from "react";
import items from "../data/catalogue.json";
function Card({ item }) {
  const { kind, category, name, image, description, details } = item;
  const equipment = kind === "equipment";
  const params = new URLSearchParams(
    equipment
      ? { topic: "Equipment", item: name }
      : {
          topic: category === "Senior care" ? "Elder care" : "Patient care",
          service: name,
        },
  );
  return (
    <article
      id={kind + "-" + image}
      className="listing"
      data-group={kind}
      data-category={category}
    >
      <div className="listing-art">
        <img
          width="720"
          height="480"
          src={item.photo ? `/assets/editorial/${item.photo}.jpg` : `/assets/catalogue/${image}.jpg`}
          alt={item.photoAlt || name + " illustration"}
          loading="lazy"
        />
        <small>{category}</small>
      </div>
      <div className="listing-body">
        <h3>{name}</h3>
        <p>{description}</p>
        <details>
          <summary>{equipment ? "Compare features" : "Visit details"}</summary>
          {equipment ? (
            <ul>
              {details.split(" • ").map((text) => (
                <li key={text}>{text}</li>
              ))}
            </ul>
          ) : (
            <p>{details}</p>
          )}
        </details>
        <a className="button" href={"/contact/?" + params + "#enquiry"}>
          {equipment ? "Ask about rental or purchase" : "Enquire about care"}
        </a>
      </div>
    </article>
  );
}
export function EquipmentCards() {
  return items
    .filter((i) => i.kind === "equipment")
    .map((item) => <Card key={item.image} item={item} />);
}
export default function Catalogue({ equipmentOnly }) {
  const [view, setView] = useState(equipmentOnly ? "equipment" : "care"),
    [query, setQuery] = useState(""),
    [category, setCategory] = useState("All");
  const group = items.filter((i) => i.kind === view);
  const filtered = group.filter(
    (i) =>
      (category === "All" || category === i.category) &&
      [i.name, i.description, i.category, i.details]
        .join(" ")
        .toLowerCase()
        .includes(query.trim().toLowerCase()),
  );
  function reset(next) {
    setView(next);
    setQuery("");
    setCategory("All");
  }
  return (
    <section className="catalog-surface">
      <div className="wrap">
        {!equipmentOnly && (
          <div className="catalog-switch">
            {["care", "equipment"].map((k) => (
              <button
                key={k}
                data-view={k}
                aria-pressed={k === view}
                onClick={() => reset(k)}
              >
                {k === "care" ? "Care services" : "Medical equipment"} (
                {items.filter((i) => i.kind === k).length})
              </button>
            ))}
          </div>
        )}
        <div className="catalog-tools">
          <label>
            Search catalogue
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search by service or equipment"
            />
          </label>
          <div id="categories" role="group" aria-label="Filter by category">
            {["All", ...new Set(group.map((i) => i.category))].map((c) => (
              <button
                key={c}
                aria-pressed={category === c}
                onClick={() => setCategory(c)}
              >
                {c}
              </button>
            ))}
          </div>
        </div>
        <h2 className="result-title" aria-live="polite">
          {filtered.length}{" "}
          {view === "care" ? "care service" : "equipment item"}
          {filtered.length !== 1 ? "s" : ""}
        </h2>
        <div className="listings">
          {filtered.map((item) => (
            <Card key={item.image} item={item} />
          ))}
        </div>
        {!filtered.length && (
          <div className="no-results">
            <p>No matching items. Try another term or clear your filters.</p>
            <button className="outline" onClick={() => reset(view)}>
              Clear filters
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
