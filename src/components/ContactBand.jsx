import { WhatsAppIcon } from "./WhatsApp";
import React from "react";

export default function ContactBand() {
  return (
    <>
      <section className="contact" id="contact">
        <div className="wrap contact-inner">
          <div>
            <h2>Let’s talk about care.</h2>
            <p>Call our team or start a conversation on WhatsApp.</p>
            <a
              className="button light"
              href="https://wa.me/917027150109?text=Hello%20Om%20Shiv%2C%20I%20would%20like%20to%20enquire%20about%20home%20care."
            >
              <WhatsAppIcon /> Message on WhatsApp{" "}
              <svg aria-hidden="true">
                <use href="#arrow" />
              </svg>
            </a>
          </div>
          <div className="phones">
            <small>Care team</small>
            <a href="tel:+917496802279">+91 74968 02279</a>
            <a href="tel:+918708372554">+91 87083 72554</a>
            <small>CEO &amp; Founder Mr Rajiv Sharma</small>
            <a href="tel:+917988948288">+91 79889 48288</a>
          </div>
        </div>
      </section>
    </>
  );
}
