import React from "react";
import catalogue from "../data/catalogue.json";
import directories from "../data/directories.json";

const services = [
  [
    "Elder care",
    "Help with dressing, meals and moving around the house, while keeping the routines your parent enjoys.",
    "elder-care",
    "A woman helping an older man rise from his chair",
    "/home-care/elder-care/",
  ],
  [
    "Patient care",
    "Coming home from hospital? Talk through bedside support, personal care and the first few days at home.",
    "care-at-home",
    "A healthcare worker accompanying a patient in a wheelchair",
    "/home-care/patient-care/",
  ],
  [
    "Physiotherapy",
    "If your doctor has recommended rehabilitation, ask about a therapist who can visit you at home.",
    "recovery",
    "A physiotherapist supporting a patient during rehabilitation",
    "/caregivers/physiotherapist/",
  ],
  [
    "Home nursing",
    "Ask about a nurse for a prescribed dressing change, an injection or a scheduled check after discharge.",
    "nursing",
    "A health professional measuring a patient’s blood pressure",
    "/caregivers/home-nurse/",
  ],
];
export function HomeServices() {
  return (
    <section className="home-services wrap" id="care">
      <div className="home-section-head">
        <div>
          <h2>How can we help at home?</h2>
          <p>Start with the kind of help your family needs.</p>
        </div>
        <a className="outline" href="/services/">
          View all services ↗
        </a>
      </div>
      <div className="service-photo-grid">
        {services.map(([name, copy, photo, alt, url]) => (
          <a className="service-photo-card" key={name} href={url}>
            <img
              src={"/assets/editorial/" + photo + ".jpg"}
              alt={alt}
              width="600"
              height="400"
              loading="lazy"
            />
            <div>
              <h3>{name}</h3>
              <p>{copy}</p>
              <span>Explore {name.toLowerCase()} →</span>
            </div>
          </a>
        ))}
      </div>
    </section>
  );
}
export function CareImpact() {
  const metrics = [
    [
      catalogue.filter((i) => i.kind === "care").length,
      "Home care services",
      "From daily assistance to nursing visits.",
      "/services/",
    ],
    [
      catalogue.filter((i) => i.kind === "equipment").length,
      "Equipment types",
      "Compare options for your space at home.",
      "/equipment/",
    ],
    [
      directories.diagnostics[3].length,
      "Diagnostic enquiries",
      "Find out how to arrange a prescribed test.",
      "/diagnostics/",
    ],
  ];
  return (
    <section className="care-impact">
      <div className="wrap">
        <h2>Care with impact</h2>
        <p>
          One place to plan the visits, equipment and tests your family needs.
        </p>
        <div className="impact-grid">
          {metrics.map(([count, label, copy, url]) => (
            <a key={label} href={url}>
              <strong>{count}</strong>
              <h3>{label}</h3>
              <span>{copy}</span>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
