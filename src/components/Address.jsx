import React from "react";

export default function Address() {
  return (
    <>
      <section className="location-panel" aria-label="Office address">
        <div className="wrap location-grid">
          <div>
            <h2>Find us in Roorkee</h2>
            <address>
              Ganeshpur Choke, near Shiv Mandir
              <br />
              Railway Road, Roorkee
              <br />
              Haridwar, Uttarakhand 247667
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
