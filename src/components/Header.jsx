import React, { useEffect, useRef } from "react";

import directories from "../data/directories.json";

function topicLinks(group) {
  return directories[group][3].map(([name]) => [
    name,
    "/" +
      group +
      "/" +
      name
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, "-")
        .replace(/^-|-$/g, "") +
      "/",
  ]);
}
const menus = [
  [
    "Home",
    [
      ["Home", "/"],
      ["About us", "/about/"],
      ["Locations", "/locations/"],
      ["Contact us", "/contact/"],
    ],
  ],
  [
    "Home care",
    [
      ["Care services", "/services/"],
      ["Care at home", "/home-care/"],
      ["Our caregivers", "/caregivers/"],
      ...topicLinks("home-care"),
      ...topicLinks("caregivers"),
    ],
  ],
  [
    "Medical equipment",
    [
      ["Equipment catalogue", "/equipment/"],
      ["Equipment directory", "/medical-equipment/"],
      ...topicLinks("medical-equipment"),
    ],
  ],
  [
    "Diagnostics",
    [["Diagnostics at home", "/diagnostics/"], ...topicLinks("diagnostics")],
  ],
  [
    "NRI care services",
    [
      ["NRI and family care", "/nri-family-care/"],
      ...topicLinks("nri-family-care"),
    ],
  ],
  [
    "Specialized care",
    [
      ["Specialist care directory", "/specialist-care/"],
      ...topicLinks("specialist-care"),
    ],
  ],
  [
    "Resources",
    [
      ["Family resources", "/family-resources/"],
      ["Questions and answers", "/faq/"],
    ],
  ],
];
export default function Header({ path }) {
  const explore = useRef(null);
  useEffect(() => {
    const desktop = matchMedia("(min-width:701px)");
    const close = () => explore.current?.close();
    desktop.addEventListener("change", close);
    window.addEventListener("pageshow", close);
    return () => {
      desktop.removeEventListener("change", close);
      window.removeEventListener("pageshow", close);
    };
  }, []);
  return (
    <>
      <svg
        xmlns="http://www.w3.org/2000/svg"
        className="symbols"
        aria-hidden="true"
      >
        <defs>
          <symbol id="call" viewBox="0 0 24 24">
            <path d="m6 3 3 5-2 2q2 4 7 7l2-2 5 3q-1 6-7 3Q5 17 2.5 8 1 4 6 3Z" />
          </symbol>
          <symbol id="arrow" viewBox="0 0 24 24">
            <path d="M4 12h15m-6-6 6 6-6 6" />
          </symbol>
          <symbol id="heart" viewBox="0 0 24 24">
            <path d="M12 20 4 12C-2 5 7-1 12 6 17-1 26 5 20 12Z" />
          </symbol>
          <symbol id="home" viewBox="0 0 24 24">
            <path d="m2 11 10-8 10 8M5 10v11h14V10m-10 11v-7h6v7" />
          </symbol>
          <symbol id="equipment-icon" viewBox="0 0 24 24">
            <rect x="3" y="7" width="18" height="14" rx="3" />
            <path d="M8 7V4h8v3m-4 4v6m-3-3h6" />
          </symbol>
          <symbol id="explore-icon" viewBox="0 0 24 24">
            <path d="M3 6h18M3 12h18M3 18h18" />
          </symbol>
          <symbol id="leaf" viewBox="0 0 24 24">
            <path d="M4 18C1 6 14 7 21 3c1 11-5 18-14 15m-4 4c2-5 6-8 12-12" />
          </symbol>
        </defs>
      </svg>
      <a className="skip" href="#main">
        Skip to content
      </a>
      <aside className="ref-top">
        <a href="/family-resources/refer-a-family/">
          Refer a loved one in need
        </a>
        <a href="mailto:Ravinderkumar91404@gmail.com">
          Ravinderkumar91404@gmail.com
        </a>
        <a href="/family-resources/partner-with-om-shiv/">Partner with us</a>
      </aside>
      <header className="ref-header">
        <div className="ref-brandrow wrap">
          <a className="brand" href="/">
            <img src="/assets/logo.png?v=20261219b" alt="" />
            <span>
              <b>Om Shiv</b>
              <small>Health Care Services at Home</small>
            </span>
          </a>
          <div className="ref-numbers">
            <a href="tel:+917496802279">
              <span>Care team</span> 74968 02279
            </a>
            <a href="tel:+918708372554">
              <span>Care team</span> 87083 72554
            </a>
          </div>
          <a className="callback" href="/contact/#enquiry">
            Request a callback
          </a>
        </div>
        <nav className="ref-nav" aria-label="Care navigation">
          {menus.map(([label, links]) => (
            <details key={label} name="main-menu">
              <summary>{label}</summary>
              <div>
                {links.map(([name, url]) => (
                  <a href={url} key={url}>
                    {name}
                  </a>
                ))}
              </div>
            </details>
          ))}
          <a className="nav-contact" href="/contact/">
            Contact us
          </a>
        </nav>
      </header>
      <div className="ref-mobilebar">
        <a href="/services/">
          <svg aria-hidden="true">
            <use href="#home" />
          </svg>
          <small>Home care</small>
        </a>
        <a href="/equipment/">
          <svg aria-hidden="true">
            <use href="#equipment-icon" />
          </svg>
          <small>Equipment</small>
        </a>
        <a
          className="mobile-call"
          href="tel:+917496802279"
          aria-label="Call the care team"
        >
          <svg aria-hidden="true">
            <use href="#call" />
          </svg>
        </a>
        <a href="/home-care/assisted-living/">
          <svg aria-hidden="true">
            <use href="#heart" />
          </svg>
          <small>Assisted living</small>
        </a>
        <button
          className="explore-trigger"
          type="button"
          aria-haspopup="dialog"
          aria-controls="explore-menu"
          onClick={() => explore.current.showModal()}
        >
          <svg aria-hidden="true">
            <use href="#explore-icon" />
          </svg>
          <small>Explore</small>
        </button>
        <dialog
          ref={explore}
          id="explore-menu"
          aria-labelledby="explore-title"
          onClick={(e) => {
            if (e.target === e.currentTarget) explore.current.close();
          }}
        >
          <div className="explore-sheet">
            <div className="explore-title">
              <h2 id="explore-title">Explore Om Shiv</h2>
              <button
                autoFocus
                type="button"
                onClick={() => explore.current.close()}
                aria-label="Close Explore menu"
              >
                ×
              </button>
            </div>
            <div className="explore-links">
              {menus.map(([label, links]) => (
                <section key={label}>
                  <h3>{label}</h3>
                  {links.map(([name, url]) => (
                    <a
                      key={url}
                      href={url}
                      onClick={() => explore.current.close()}
                    >
                      {name}
                    </a>
                  ))}
                </section>
              ))}
            </div>
          </div>
        </dialog>
      </div>
    </>
  );
}
