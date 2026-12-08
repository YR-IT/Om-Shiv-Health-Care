import React from "react";
const examples = [
  {
    name: "Neha Joshi",
    quote:
      "Papa likes to have his tea on the balcony before breakfast. I was glad we could talk about little things like that when planning his morning help.",
  },
  {
    name: "Arjun Mehta",
    quote:
      "We nearly forgot about the narrow turn outside Ma’s bedroom. Having the bed measurements before bringing her home saved us a lot of rearranging.",
  },
  {
    name: "Farah Khan",
    quote:
      "I live in Pune and my parents are in Roorkee. We agreed that my brother would meet the caregiver and I’d take the evening calls. That made things simpler for all of us.",
  },
];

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
          <p>Fictional examples of family experiences.</p>
          <div className="testimonial-grid">
            {examples.map(({ name, quote }) => (
              <figure key={name}>
                <blockquote>“{quote}”</blockquote>
                <figcaption>{name}</figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
