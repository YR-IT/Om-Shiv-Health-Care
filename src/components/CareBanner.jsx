import React from "react";
import WhatsApp from "./WhatsApp";

export default function CareBanner({
  title,
  description,
  image,
  topic = "General enquiry",
  service,
  city,
}) {
  return (
    <section className="care-banner">
      <div className="wrap care-banner-inner">
        <div className="care-plan">
          <h1>{title}</h1>
          <p>{description}</p>
          <form action="/contact/#enquiry" method="get">
            {service && (
              <input
                type="hidden"
                name={topic === "Equipment" ? "item" : "service"}
                value={service}
              />
            )}
            <label>
              Enquiry topic
              <select name="topic" defaultValue={topic}>
                {[
                  "Elder care",
                  "Patient care",
                  "Daily assistance",
                  "Equipment",
                  "General enquiry",
                ].map((t) => (
                  <option key={t}>{t}</option>
                ))}
              </select>
            </label>
            <label>
              Locality
              <input
                name="area"
                defaultValue={city || ""}
                maxLength="120"
                placeholder="Where is care needed?"
              />
            </label>
            <button type="submit" className="button">
              Start an enquiry
            </button>
          </form>
          <div className="plan-contact">
            <a href="tel:+916397828328">☎ +91 63978 28328</a>
            <WhatsApp />
          </div>
        </div>
        <img
          className="care-banner-photo"
          src={"/assets/" + image + ".jpg"}
          alt=""
          fetchPriority="high"
        />
      </div>
    </section>
  );
}
