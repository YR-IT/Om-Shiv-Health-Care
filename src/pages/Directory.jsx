import CareBanner from "../components/CareBanner";
import React from "react";
import groups from "../data/directories.json";
const slug = (s) =>
  s
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
export default function Directory({ path }) {
  const [, group, entry] = path.split("/");
  const [title, groupImage, summary, items] = groups[group];
  const image = ({
    "/home-care/elder-care/": "editorial/supplied-elder",
    "/home-care/patient-care/": "editorial/supplied-patient",
    "/caregivers/physiotherapist/": "editorial/supplied-physio",
    "/caregivers/home-nurse/": "editorial/supplied-home-nursing",
  })[path] || groupImage;
  const url = (n) => "/" + group + "/" + slug(n) + "/";
  if (!entry)
    return (
      <>
        <CareBanner title={title} image={image} description={summary} />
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
    <>
      <CareBanner
        title={name}
        description={intro}
        image={image}
        topic={group === "medical-equipment" ? "Equipment" : "General enquiry"}
        service={group === "locations" ? undefined : name}
        city={group === "locations" ? name : undefined}
      />
      <section className="wrap topic-detail">
        <p className="crumb">
          <a href="/">Home</a> / <a href={"/" + group + "/"}>{title}</a>
        </p>
        <div className="topic-layout">
          <div>
            <h2>Before you enquire</h2>
            <p>{detail}</p>
            <div className="actions">
              <a className="button" href={"/contact/?" + params + "#enquiry"}>
                {group === "locations"
                  ? "Check availability"
                  : "Contact the team"}
              </a>
              <a className="link" href="tel:+917496802279">
                Call +91 74968 02279
              </a>
            </div>
          </div>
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
    </>
  );
}
