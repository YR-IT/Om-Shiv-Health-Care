import React, { useState } from "react";
const features = [
  [
    "Home healthcare.",
    "On familiar ground.",
    "Arrange nursing visits, everyday assistance or recovery equipment for someone you love. Start with a conversation about what they need.",
    "Discuss your care needs",
    "/contact/#enquiry",
    "catalogue/nursing",
    "A nurse checking a patient’s blood pressure at home",
  ],
  [
    "Daily support.",
    "At your pace.",
    "From breakfast to evening company, start with the part of the day when an extra pair of hands would help.",
    "Explore services",
    "/services/",
    "routine",
    "A caregiver and an older man preparing breakfast together",
  ],
  [
    "Room to move.",
    "Space to recover.",
    "Plan for mobility aids and bedside equipment with practical questions about fit, delivery and setup.",
    "Explore equipment",
    "/equipment/",
    "mobility",
    "A wheelchair beside a sofa in a bright living room",
  ],
];
export default function Hero() {
  const [index, setIndex] = useState(0);
  const [heading, accent, copy, action, href, photo, alt] = features[index];
  return (
    <section className="spotlight" aria-label="Explore home care">
      <div className="spot-shell wrap">
        <div className="spot-copy">
          <div id="spot-story" aria-live="polite">
            <h1>
              {heading}
              <br />
              <em>{accent}</em>
            </h1>
            <p>{copy}</p>
          </div>
          <div className="actions">
            <a id="spot-link" className="button" href={href}>
              {action}
            </a>
            <a className="spot-call" href="tel:+916397828328">
              <svg aria-hidden="true">
                <use href="#call" />
              </svg>{" "}
              Call the care team
            </a>
            <a className="spot-message" href="https://wa.me/916397828328">
              WhatsApp ↗
            </a>
          </div>
        </div>
        <div className="spot-photo">
          <img
            id="spot-image"
            src={"/assets/" + photo + ".jpg"}
            alt={alt}
            fetchPriority="high"
          />
        </div>
      </div>
      <div className="hero-controls wrap">
        <div className="slider-arrows">
          <button
            type="button"
            onClick={() => setIndex((index + 2) % 3)}
            aria-label="Previous topic"
          >
            ‹
          </button>
          <button
            type="button"
            onClick={() => setIndex((index + 1) % 3)}
            aria-label="Next topic"
          >
            ›
          </button>
        </div>
        <div className="spot-choices wrap" aria-label="Choose a featured topic">
          <button
            type="button"
            onClick={() => setIndex(0)}
            aria-pressed={index === 0}
          >
            Home care
          </button>
          <button
            type="button"
            onClick={() => setIndex(1)}
            aria-pressed={index === 1}
          >
            Daily support
          </button>
          <button
            type="button"
            onClick={() => setIndex(2)}
            aria-pressed={index === 2}
          >
            Equipment
          </button>
        </div>
      </div>
    </section>
  );
}
