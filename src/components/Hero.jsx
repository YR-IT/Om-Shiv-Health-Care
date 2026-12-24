import React, { useState } from "react";
import WhatsApp from "./WhatsApp";
const slides = [
  [
    "Home care for the people you love",
    "If your parent needs a hand at home, tell us what an ordinary day looks like. We’ll help you explore the care options.",
    "supplied-hero",
    "A healthcare professional talking with a family at home",
    "/home-care/elder-care/",
    "Explore elder care",
  ],
  [
    "Getting home after hospital",
    "Plan who will be there for meals, personal care and those first trips around the house.",
    "paramakudi-checkup",
    "A clinician checking blood pressure in Paramakudi",
    "/home-care/patient-care/",
    "Plan patient care",
  ],
  [
    "Physiotherapy at home",
    "Talk to us about a therapist visit that fits your clinician’s recovery plan.",
    "kolkata-physiotherapy",
    "A physiotherapy session in Kolkata",
    "/caregivers/physiotherapist/",
    "Explore physiotherapy",
  ],
  [
    "Caring from another city",
    "Agree on a local contact and a time to talk, so your parent stays involved in decisions about their care.",
    "grandparents",
    "Grandparents playing with their grandchild",
    "/nri-family-care/",
    "Plan family support",
  ],
  [
    "Equipment for recovery",
    "Compare bed sizes, ask about setup and find out what will fit comfortably in your home.",
    "hospital-bed",
    "A hospital bed with side rails",
    "/equipment/",
    "Browse equipment",
  ],
];
export default function Hero() {
  const [index, set] = useState(0);
  return (
    <>
      <section className="reference-hero">
        <picture key={slides[index][2]}>
          <img
            fetchPriority="high"
            src={"/assets/editorial/" + slides[index][2] + ".jpg"}
            alt={slides[index][3]}
          />
        </picture>
        <div className="ref-copy" aria-live="polite">
          <h1 key={slides[index][0]}>{slides[index][0]}</h1>
          <p>{slides[index][1]}</p>
          <div className="ref-actions">
            <a href={slides[index][4]}>{slides[index][5]} →</a>
            <WhatsApp />
          </div>
        </div>
        <div className="ref-arrows">
          {[-1, 1].map((step) => (
            <button
              key={step}
              onClick={() =>
                set((index + step + slides.length) % slides.length)
              }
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
          <a href="tel:+917496802279">☎ (+91) 7496802279</a>
          <WhatsApp />
        </div>
      </div>
    </>
  );
}
