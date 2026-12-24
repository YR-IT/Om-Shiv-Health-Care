import CareBanner from "../components/CareBanner";
import React from "react";
import ContactBand from "../components/ContactBand";
import Catalogue from "../components/Catalogue";
export default function Services() {
  return (
    <>
      <CareBanner
        title="Home care services and medical equipment"
        description="Explore support for your family. Choose a topic to see what to discuss, then ask the team about availability, timings and cost in your locality."
        image="editorial/supplied-nursing"
        topic="General enquiry"
      />
      <Catalogue equipmentOnly={false} />
      <section className="handbook">
        <div className="wrap">
          <h2>Plan the hours around your day</h2>
          <p>
            A short description of the household routine helps the team
            understand what you are asking for.
          </p>
          <div className="notes">
            <article>
              <h3>Morning support</h3>
              <p>
                Describe the time between waking and breakfast. Mention which
                tasks your family already covers and where an extra pair of
                hands would help.
              </p>
            </article>
            <article>
              <h3>Company during the day</h3>
              <p>
                Explain when your loved one is usually alone, the language they
                prefer, and the activities they enjoy sharing.
              </p>
            </article>
            <article>
              <h3>Returning from hospital</h3>
              <p>
                Have the expected discharge date ready. If the hospital has
                requested nursing support, ask the team to confirm the specific
                service and qualifications before booking.
              </p>
            </article>
          </div>
          <a className="link" href="/contact/#enquiry">
            Start an enquiry
          </a>
        </div>
      </section>
      <section className="wrap related-hubs">
        <h2>Related directories</h2>
        <div className="actions">
          <a className="outline" href="/home-care/">
            Care at home
          </a>
          <a className="outline" href="/caregivers/">
            Caregiver directory
          </a>
          <a className="outline" href="/specialist-care/">
            Specialist care
          </a>
          <a className="outline" href="/diagnostics/">
            Diagnostics at home
          </a>
        </div>
      </section>
      <ContactBand />
    </>
  );
}
