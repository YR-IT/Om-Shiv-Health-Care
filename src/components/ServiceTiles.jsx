import React from "react";
const topics = [
  ["Elder care", "elder-care", "/home-care/elder-care/"],
  ["Patient care", "patient-care", "/home-care/patient-care/"],
  ["Critical care at home", "icu-care", "/home-care/critical-care-at-home/"],
  ["Hospital beds", "patient-bed-on-rent-near-me", "/equipment/"],
  ["Respiratory equipment", "bipap", "/equipment/"],
  [
    "Wheelchairs",
    "wheelchair-on-rent-near-me",
    "/medical-equipment/wheelchairs/",
  ],
  ["Physiotherapy", "physio-visit", "/caregivers/physiotherapist/"],
  ["Doctor at home", "healthcare-packages", "/caregivers/doctor-visit/"],
  ["ECG and Holter tests", "ecg", "/diagnostics/"],
  ["Sleep studies", "sleep-study-test", "/diagnostics/sleep-study/"],
  ["NRI family care", "nri-care", "/nri-family-care/"],
  [
    "Assisted living",
    "assisted-living-facility",
    "/home-care/assisted-living/",
  ],
];
export default function ServiceTiles() {
  return (
    <section className="ref-tiles wrap">
      <h2>Home Care Services</h2>
      <div>
        {topics.map(([title, image, url]) => (
          <a href={url} key={image}>
            <img
              src={"/assets/reference/" + image + ".webp"}
              loading="lazy"
              alt=""
            />
            <strong>{title}</strong>
          </a>
        ))}
      </div>
    </section>
  );
}
