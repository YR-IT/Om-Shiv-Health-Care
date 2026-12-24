import React from "react";

export default function Address() {
  return (
    <>
      <section className="location-panel" aria-label="Office addresses">
        <div className="wrap location-grid">
          <div>
            <h2>Our offices</h2>
            <h3>Head office · Kurukshetra Haryana</h3>
            <address>
              Aggrsain chok, Mohan Nagar, Gaytari Market
              <br />
              Kurukshetra Haryana 136118
            </address>
            <h3>Office · Panipat Haryana</h3>
            <address>
              Gohana Mood, Khana Road, near Somveer hospital
              <br />
              Panipat Haryana 132103
            </address>
            <a className="link" href="mailto:Ravinderkumar91404@gmail.com">
              Ravinderkumar91404@gmail.com
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
