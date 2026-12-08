import React from "react";

export default function Header({ path }) {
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
          <symbol id="leaf" viewBox="0 0 24 24">
            <path d="M4 18C1 6 14 7 21 3c1 11-5 18-14 15m-4 4c2-5 6-8 12-12" />
          </symbol>
        </defs>
      </svg>
      <a className="skip" href="#main">
        Skip to content
      </a>
      <aside className="utility">
        <div className="wrap">
          <span>Om Shiv Health Care Services at Home</span>
          <a className="utility-extra" href="/family-resources/refer-a-family/">
            Refer a family
          </a>
          <a
            className="utility-extra"
            href="/family-resources/partner-with-om-shiv/"
          >
            Partner with us
          </a>
          <a href="tel:+917988948288">Doctor &nbsp; +91 79889 48288</a>
          <a href="tel:+916397828328">Care team &nbsp; +91 63978 28328</a>
        </div>
      </aside>
      <header>
        <div className="bar wrap">
          <a className="brand" href="/" aria-label="Om Shiv home">
            <img src="/assets/logo.png" alt="" />
            <span>
              <b>Om Shiv</b>
              <small>Health Care Services at Home</small>
            </span>
          </a>
          <nav aria-label="Main navigation">
            <a href="/" aria-current={path === "/" ? "page" : undefined}>
              Home
            </a>
            <a
              href="/services/"
              aria-current={path === "/services/" ? "page" : undefined}
            >
              Services
            </a>
            <a
              href="/equipment/"
              aria-current={path === "/equipment/" ? "page" : undefined}
            >
              Equipment
            </a>
            <a
              href="/about/"
              aria-current={path === "/about/" ? "page" : undefined}
            >
              About us
            </a>
            <a
              href="/contact/"
              aria-current={path === "/contact/" ? "page" : undefined}
            >
              Contact
            </a>
          </nav>
          <a className="button top" href="/contact/#enquiry">
            Enquire now <span aria-hidden="true">↗</span>
          </a>
        </div>
        <div className="care-nav">
          <div className="wrap">
            <a href="/home-care/">Home care</a>
            <a href="/caregivers/">Caregivers</a>
            <a href="/medical-equipment/">Medical equipment</a>
            <a href="/diagnostics/">Diagnostics</a>
            <a href="/nri-family-care/">NRI family care</a>
            <a href="/specialist-care/">Specialist care</a>
            <a href="/locations/">Locations</a>
          </div>
        </div>
        <div className="directory-nav">
          <details className="wrap">
            <summary>Browse care and equipment</summary>
            <div className="directory-links">
              <a href="/home-care/">Care at home</a>
              <a href="/caregivers/">Caregiver directory</a>
              <a href="/medical-equipment/">Medical equipment directory</a>
              <a href="/diagnostics/">Diagnostics at home</a>
              <a href="/nri-family-care/">NRI and family care</a>
              <a href="/specialist-care/">Specialist care</a>
              <a href="/family-resources/">Family resources</a>
              <a href="/locations/">Check local availability</a>
              <a href="/faq/">Frequently asked questions</a>
            </div>
          </details>
        </div>
      </header>
    </>
  );
}
