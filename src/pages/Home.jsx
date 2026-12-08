import { WhatsAppIcon } from "../components/WhatsApp";
import React from "react";
import ContactBand from "../components/ContactBand";
import Hero from "../components/Hero";
import { EquipmentCards } from "../components/Catalogue";
export default function Home() {
  return (
    <>
      <Hero />
      <div className="action-band">
        <div className="wrap">
          <a href="/services/">
            <svg aria-hidden="true">
              <use href="#heart" />
            </svg>{" "}
            Home care services
          </a>
          <a href="/equipment/">
            <svg aria-hidden="true">
              <use href="#home" />
            </svg>{" "}
            Equipment guide
          </a>
          <a href="tel:+917988948288">
            <svg aria-hidden="true">
              <use href="#call" />
            </svg>{" "}
            Speak to the doctor
          </a>
        </div>
      </div>
      <section className="directory-home wrap">
        <div className="section-heading">
          <div>
            <h2>Find care for your family</h2>
            <p className="desc">
              Explore visits, equipment and support for families arranging care
              from another city.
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
      <section id="care" className="care">
        <div className="wrap">
          <div className="section-heading">
            <div>
              <h2>Home healthcare services</h2>
              <p className="desc">
                Explore everyday support, companionship and care after a
                hospital stay.
              </p>
            </div>
            <a className="outline" href="/services/">
              View all services ↗
            </a>
          </div>
          <div className="cards">
            <article className="card">
              <img
                className="scene"
                loading="lazy"
                decoding="async"
                src="/assets/companionship.jpg"
                alt="A father and daughter sharing tea at home"
              />
              <h3>Elder care</h3>
              <p>
                Companionship and help with everyday routines for an ageing
                parent.
              </p>
              <div className="card-actions">
                <a
                  className="link"
                  href="https://wa.me/916397828328?text=Hello%20Om%20Shiv%2C%20I%20would%20like%20to%20ask%20about%20elder%20care%20options%20in%20my%20area."
                  aria-label="Ask about elder care on WhatsApp"
                >
                  <WhatsAppIcon /> WhatsApp
                </a>
                <a
                  className="button"
                  href="/contact/?topic=Elder%20care#enquiry"
                >
                  Enquire ↗
                </a>
              </div>
            </article>
            <article className="card">
              <img
                className="scene"
                loading="lazy"
                decoding="async"
                src="/assets/home-care.jpg"
                alt="An older woman sitting with a caregiver at home"
              />
              <h3>Patient care</h3>
              <p>
                Support for a loved one settling back home after a hospital
                stay.
              </p>
              <div className="card-actions">
                <a
                  className="link"
                  href="https://wa.me/916397828328?text=Hello%20Om%20Shiv%2C%20I%20would%20like%20to%20ask%20about%20patient%20care%20options%20in%20my%20area."
                  aria-label="Ask about patient care on WhatsApp"
                >
                  <WhatsAppIcon /> WhatsApp
                </a>
                <a
                  className="button"
                  href="/contact/?topic=Patient%20care#enquiry"
                >
                  Enquire ↗
                </a>
              </div>
            </article>
            <article className="card">
              <img
                className="scene"
                loading="lazy"
                decoding="async"
                src="/assets/routine.jpg"
                alt="An older man and a caregiver preparing breakfast together"
              />
              <h3>Daily assistance</h3>
              <p>
                A helping hand with the personal routines that shape each day.
              </p>
              <div className="card-actions">
                <a
                  className="link"
                  href="https://wa.me/916397828328?text=Hello%20Om%20Shiv%2C%20I%20would%20like%20to%20ask%20about%20daily%20assistance%20options%20in%20my%20area."
                  aria-label="Ask about daily assistance on WhatsApp"
                >
                  <WhatsAppIcon /> WhatsApp
                </a>
                <a
                  className="button"
                  href="/contact/?topic=Daily%20assistance#enquiry"
                >
                  Enquire ↗
                </a>
              </div>
            </article>
          </div>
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
        <div className="listings equip-preview">
          <EquipmentCards />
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
            Every household has its own rhythm. Tell us who you’re arranging
            care for, where they live, and what a typical day looks like. We can
            then discuss availability, timings and costs with you.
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
            src="/assets/planning.jpg"
            alt="A woman taking notes at home during a phone call"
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
      <ContactBand />
    </>
  );
}
