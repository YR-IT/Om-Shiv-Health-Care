import React, { useState } from "react";
import WhatsApp from "./WhatsApp";
const slides = [
  [
    "Home Healthcare Services",
    "Elder care, home nursing, physiotherapy and medical equipment. Talk to Om Shiv about support for your loved one at home.",
    "catalogue/doctor",
    "A doctor visiting a family at home",
  ],
  [
    "Recovery after hospital",
    "Plan bedside support and equipment around the day your family member returns home.",
    "catalogue/patient",
    "A recovering patient receiving bedside support",
  ],
  [
    "Home nursing",
    "Ask about nursing visits for the tasks requested by your clinician.",
    "catalogue/nursing",
    "A nurse checking blood pressure at home",
  ],
  [
    "Elder care and companionship",
    "Find support for familiar routines, personal care and company at home.",
    "companionship",
    "A father and daughter sharing tea",
  ],
  [
    "Care for families overseas",
    "Coordinate care in India with a local family contact.",
    "planning",
    "A family member arranging care by phone",
  ],
  [
    "Support for ageing parents",
    "Discuss the help your parent would welcome throughout the day.",
    "routine",
    "A caregiver helping prepare breakfast",
  ],
  [
    "Medical equipment at home",
    "Explore hospital beds, wheelchairs and respiratory equipment.",
    "catalogue/bed",
    "An adjustable hospital bed for home care",
  ],
];
export default function Hero() {
  const [index, set] = useState(0);
  return (
    <>
      <section className="reference-hero">
        <picture>
          <img
            fetchPriority="high"
            src={"/assets/" + slides[index][2] + ".jpg"}
            alt={slides[index][3]}
          />
        </picture>
        <div className="ref-copy" aria-live="polite">
          <h1>{slides[index][0]}</h1>
          <p>{slides[index][1]}</p>
          <div className="ref-actions">
            <a href="tel:+916397828328">☎ (+91) 6397828328</a>
            <WhatsApp />
          </div>
        </div>
        <div className="ref-arrows">
          {[-1, 1].map((step) => (
            <button
              key={step}
              onClick={() => set((index + step + 7) % 7)}
              aria-label={step < 0 ? "Previous slide" : "Next slide"}
            >
              {step < 0 ? "‹" : "›"}
            </button>
          ))}
        </div>
        <div className="ref-dots">
          {slides.map(([title], i) => (
            <button
              key={title}
              aria-label={title}
              aria-pressed={i === index}
              onClick={() => set(i)}
            />
          ))}
        </div>
      </section>
      <div className="ref-strip">
        <div>
          <a href="/caregivers/">Home caregivers</a>
          <a href="/services/">Nursing &amp; patient care</a>
          <a href="/equipment/">Medical equipment</a>
          <a href="/contact/">Roorkee, Uttarakhand</a>
        </div>
        <div className="ref-actions">
          <a href="tel:+916397828328">☎ (+91) 6397828328</a>
          <WhatsApp />
        </div>
      </div>
    </>
  );
}
