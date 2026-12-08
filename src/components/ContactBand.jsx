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
              href="https://wa.me/916397828328?text=Hello%20Om%20Shiv%2C%20I%20would%20like%20to%20enquire%20about%20home%20care."
            >
              <WhatsAppIcon /> Message on WhatsApp{" "}
              <svg aria-hidden="true">
                <use href="#arrow" />
              </svg>
            </a>
          </div>
          <div className="phones">
            <small>Care team</small>
            <a href="tel:+916397828328">+91 63978 28328</a>
            <a href="tel:+919259076812">+91 92590 76812</a>
            <small>Doctor</small>
            <a href="tel:+917988948288">+91 79889 48288</a>
          </div>
        </div>
      </section>
    </>
  );
}
