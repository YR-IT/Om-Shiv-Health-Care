import FamilyFeedback from "../components/FamilyFeedback";
import { HomeServices, CareImpact } from "../components/HomeCareOverview";
import React from "react";
import ContactBand from "../components/ContactBand";
import Hero from "../components/Hero";
import catalogue from "../data/catalogue.json";
export default function Home() {
  return (
    <>
      <Hero />
      <HomeServices />
      <CareImpact />
      <section className="directory-home wrap">
        <div className="section-heading">
          <div>
            <h2>Plan the next step</h2>
            <p className="desc">
              Choose a guide for the questions you want to ask before booking.
            </p>
          </div>
        </div>
        <div className="hub-grid">
          <a className="hub-card" href="/home-care/">
            <h3>Care at home</h3>
            <p>
              Find the right kind of help by starting with the tasks your family
              wants support with.
            </p>
            <span aria-hidden="true">↗</span>
          </a>
          <a className="hub-card" href="/caregivers/">
            <h3>Caregiver directory</h3>
            <p>
              Compare the roles involved in home support and discuss the right
              match for the tasks you need.
            </p>
            <span aria-hidden="true">↗</span>
          </a>
          <a className="hub-card" href="/medical-equipment/">
            <h3>Medical equipment directory</h3>
            <p>
              Browse mobility, bedside and respiratory equipment. Ask the team
              about availability, rental or purchase terms and setup.
            </p>
            <span aria-hidden="true">↗</span>
          </a>
          <a className="hub-card" href="/diagnostics/">
            <h3>Diagnostics at home</h3>
            <p>
              Prepare an enquiry about a prescribed test, home collection or a
              visit from a diagnostic provider.
            </p>
            <span aria-hidden="true">↗</span>
          </a>
          <a className="hub-card" href="/nri-family-care/">
            <h3>NRI and family care</h3>
            <p>
              Coordinate support for a relative in India while keeping their
              preferences central to the arrangement.
            </p>
            <span aria-hidden="true">↗</span>
          </a>
          <a className="hub-card" href="/specialist-care/">
            <h3>Specialist care</h3>
            <p>
              Use your treating clinician’s plan to discuss the skills,
              equipment and visits you may need at home.
            </p>
            <span aria-hidden="true">↗</span>
          </a>
          <a className="hub-card" href="/family-resources/">
            <h3>Family resources</h3>
            <p>
              Practical guides for choosing care, arranging a visit and
              contacting Om Shiv.
            </p>
            <span aria-hidden="true">↗</span>
          </a>
          <a className="hub-card" href="/locations/">
            <h3>Check local availability</h3>
            <p>
              Choose the city where help is needed. The team will confirm
              coverage for your locality, dates and requested service.
            </p>
            <span aria-hidden="true">↗</span>
          </a>
        </div>
      </section>
      <section className="equip-catalog wrap">
        <div className="section-heading">
          <div>
            <h2>Equipment for care at home</h2>
            <p className="desc">
              Check availability, dimensions and delivery arrangements before
              you book.
            </p>
          </div>
          <a className="outline" href="/equipment/">
            View equipment ↗
          </a>
        </div>
        <div className="home-equipment">
          <img
            src="/assets/editorial/hospital-bed.jpg"
            alt="An empty hospital bed with side rails"
            loading="lazy"
          />
          <div>
            {catalogue
              .filter((item) => item.kind === "equipment")
              .map((item) => (
                <a
                  href={"/equipment/#equipment-" + item.image}
                  key={item.image}
                >
                  {item.name}
                  <span aria-hidden="true">↗</span>
                </a>
              ))}
          </div>
        </div>
      </section>
      <section className="about wrap ruled" id="about">
        <div>
          <small>About Om Shiv</small>
          <h2>
            A conversation
            <br />
            comes first.
          </h2>
        </div>
        <div>
          <p>
            Tell us who you’re arranging care for, where they live, and what a
            typical day looks like. We can then discuss availability, timings
            and costs with you.
          </p>
          <p className="founder">
            <strong>Mr Rajiv Sharma</strong>
            <br />
            Founder &amp; CEO, Om Shiv
          </p>
          <a className="link more" href="/about/">
            About Om Shiv
          </a>
        </div>
      </section>
      <section className="family-guide">
        <div className="wrap photo-story">
          <div>
            <h2>Planning care from another city?</h2>
            <p>
              Start by asking your parent which part of the day they would most
              like help with. A visit around breakfast may be more useful to
              them than an afternoon check-in.
            </p>
            <p>
              Before you call, agree on a local contact, the best time to visit
              and who should receive updates. Keep those details together so
              everyone is working from the same plan.
            </p>
            <a className="link" href="/contact/">
              Prepare for your first call
            </a>
          </div>
          <img
            className="scene"
            loading="lazy"
            decoding="async"
            src="/assets/editorial/family-call.jpg"
            alt="An older couple speaking with family by video call"
          />
        </div>
      </section>
      <section className="wrap guide">
        <h2>Questions families ask</h2>
        <details>
          <summary>Can I arrange care for a parent from another city?</summary>
          <p>
            You can make the initial enquiry by phone or WhatsApp. Share your
            parent’s locality and agree on a family contact who can coordinate
            any visit.
          </p>
        </details>
        <details>
          <summary>How do I check availability and pricing?</summary>
          <p>
            Give the team your locality, preferred start date and hours of
            support. Request an itemised quote and confirm the arrangements
            before booking.
          </p>
        </details>
        <details>
          <summary>What should I ask before arranging equipment?</summary>
          <p>
            Ask about availability for your dates, rental or purchase terms,
            delivery, installation, collection and any refundable deposit.
          </p>
        </details>
      </section>
      <section className="handbook">
        <div className="wrap">
          <h2>Before the first visit</h2>
          <p>
            A few decisions made together can make the first day feel more
            familiar.
          </p>
          <div className="notes">
            <article>
              <h3>Ask what matters most</h3>
              <p>
                Invite your loved one to choose the routine they want to keep,
                whether that is breakfast at the table or an evening walk with
                company.
              </p>
            </article>
            <article>
              <h3>Choose a family contact</h3>
              <p>
                Agree who will discuss timings with the team and who will be at
                home to welcome a visitor.
              </p>
            </article>
            <article>
              <h3>Write down the arrangement</h3>
              <p>
                Keep the agreed tasks, visit time, price and contact number in
                one place that your family can find.
              </p>
            </article>
          </div>
          <a className="link" href="/contact/#enquiry">
            Start an enquiry
          </a>
        </div>
      </section>
      <FamilyFeedback />
      <ContactBand />
    </>
  );
}
