import React from "react";
import { WhatsAppIcon } from "./WhatsApp";

export default function FamilyFeedback() {
  return (
    <>
      <section className="care-reasons" aria-labelledby="why-om-shiv">
        <div className="wrap">
          <h2 id="why-om-shiv">Why choose Om Shiv?</h2>
          <div className="reason-grid">
            <article>
              <h3>Talk directly to the team</h3>
              <p>
                Call or message someone about your locality, the hours you need
                and the tasks your family wants help with.
              </p>
              <a className="link" href="/contact/">
                Contact the care team
              </a>
            </article>
            <article>
              <h3>Plan care and equipment together</h3>
              <p>
                Preparing for a return from hospital? Explore nursing visits,
                bedside support and equipment in one catalogue.
              </p>
              <a className="link" href="/services/">
                Browse care options
              </a>
            </article>
            <article>
              <h3>Arrange support from afar</h3>
              <p>
                Planning for a parent from another city or country? Use our
                family guides to agree on a local contact and a convenient time
                for updates.
              </p>
              <a className="link" href="/nri-family-care/">
                Explore family support
              </a>
            </article>
          </div>
        </div>
      </section>
      <section
        className="family-feedback wrap"
        aria-labelledby="family-testimonials"
      >
        <div>
          <h2 id="family-testimonials">Family testimonials</h2>
          <p>
            Has your family arranged care through Om Shiv? We’d love to hear
            what helped and what we could do better.
          </p>
        </div>
        <a
          className="wa-chat"
          href="https://wa.me/916397828328?text=Hello%20Om%20Shiv%2C%20I%20would%20like%20to%20share%20feedback%20about%20my%20family%E2%80%99s%20experience."
        >
          <WhatsAppIcon />
          Share your experience
        </a>
      </section>
    </>
  );
}
