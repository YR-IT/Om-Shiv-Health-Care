import React from "react";
import ContactBand from "../components/ContactBand";
import Address from "../components/Address";
import EnquiryForm from "../components/EnquiryForm";
export default function Contact() {
  return (
    <>
      <section className="pagelead">
        <div className="wrap visual-lead">
          <div>
            <h1>Contact our team.</h1>
            <p>
              Tell us where care is needed and when you would like to begin. A
              family member is welcome to make the first call.
            </p>
            <a className="button" href="#enquiry">
              Fill in the enquiry form
            </a>
          </div>
          <img
            className="scene"
            fetchPriority="high"
            decoding="async"
            src="/assets/editorial/grandparents.jpg"
            alt="Grandparents playing with their grandchild"
          />
        </div>
      </section>
      <section id="enquiry" className="wrap enquiry">
        <div>
          <h2>Send an enquiry</h2>
          <p>
            For service availability, equipment or pricing, tell the care team
            what you need. You’ll review your message in WhatsApp before sending
            it.
          </p>
          <p>
            To speak to CEO and Founder Mr Rajiv Sharma, call{" "}
            <a className="link" href="tel:+917988948288">
              +91 79889 48288
            </a>
            .
          </p>
        </div>
        <EnquiryForm />
        <noscript>
          <a href="https://wa.me/917027150109">Enquire directly on WhatsApp</a>
        </noscript>
      </section>
      <Address />
      <ContactBand />
      <section className="wrap guide">
        <h2>What to have ready</h2>
        <ul>
          <li>Your locality and preferred start date.</li>
          <li>
            The tasks you need help with, or the equipment you are asking about.
          </li>
          <li>
            Your preferred days, hours and a convenient time for a follow-up
            call.
          </li>
        </ul>
      </section>
    </>
  );
}
