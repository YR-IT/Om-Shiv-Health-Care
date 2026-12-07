import React from "react";
import groups from "../data/directories.json";
const slug = (s) =>
  s
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
export default function Directory({ path }) {
  const [, group, entry] = path.split("/");
  const [title, image, summary, items] = groups[group];
  const url = (n) => "/" + group + "/" + slug(n) + "/";
  if (!entry)
    return (
      <>
        <section className="catalog-head wrap">
          <p className="crumb">
            <a href="/">Home</a> / Care directory
          </p>
          <h1>{title}</h1>
          <p>{summary}</p>
        </section>
        <section className="topic-surface">
          <div className="wrap topic-grid">
            {items.map(([name, intro]) => (
              <a className="topic-card" key={name} href={url(name)}>
                <h3>{name}</h3>
                <p>{intro}</p>
                <span aria-hidden="true">↗</span>
              </a>
            ))}
          </div>
        </section>
      </>
    );
  const [name, intro, detail] = items.find(([n]) => slug(n) === entry);
  const params = new URLSearchParams(
    group === "locations"
      ? { topic: "General enquiry", area: name }
      : group === "medical-equipment"
        ? { topic: "Equipment", item: name }
        : { topic: "General enquiry", service: name },
  );
  return (
    <section className="wrap topic-detail">
      <p className="crumb">
        <a href="/">Home</a> / <a href={"/" + group + "/"}>{title}</a>
      </p>
      <div className="topic-layout">
        <div>
          <h1>{name}</h1>
          <p className="topic-intro">{intro}</p>
          <h2>Before you enquire</h2>
          <p>{detail}</p>
          <div className="actions">
            <a className="button" href={"/contact/?" + params + "#enquiry"}>
              {group === "locations"
                ? "Check availability"
                : "Contact the team"}
            </a>
            <a className="link" href="tel:+916397828328">
              Call +91 63978 28328
            </a>
          </div>
        </div>
        <img className="scene" src={"/assets/" + image + ".jpg"} alt="" />
      </div>
      <details className="related">
        <summary>More in {title.toLowerCase()}</summary>
        <div className="directory-links">
          {items
            .filter(([n]) => n !== name)
            .map(([n]) => (
              <a href={url(n)} key={n}>
                {n}
              </a>
            ))}
        </div>
      </details>
    </section>
  );
}
