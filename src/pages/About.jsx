import React from "react";
import ContactBand from "../components/ContactBand";
export default function About() {
  return (
    <>
      <section className="pagelead">
        <div className="wrap visual-lead">
          <div>
            <h1>About Om Shiv.</h1>
            <p>
              Om Shiv Health Care Services at Home is led by Mr Rajiv Sharma,
              Founder and CEO.
            </p>
          </div>
          <img
            className="scene"
            fetchPriority="high"
            decoding="async"
            src="/assets/editorial/family-at-home.jpg"
            alt="A son smiling with his parents at home"
          />
        </div>
      </section>
      <section className="hero wrap about-story">
        <figure>
          <img
            src="/assets/editorial/family-terrace.jpg"
            alt="An older woman sitting with a girl on their terrace"
          />
        </figure>
        <div>
          <h2>Care that fits family life.</h2>
          <p>
            Your first conversation can be as simple as describing an ordinary
            day. When does your loved one feel most independent? Where would an
            extra pair of hands help?
          </p>
          <p>
            You can contact the team yourself or enquire on behalf of someone in
            your family.
          </p>
          <a className="link" href="/services/">
            Explore services
          </a>
        </div>
      </section>
      <section className="handbook">
        <div className="wrap">
          <h2>Include the person receiving care</h2>
          <p>
            When you contact Om Shiv on someone else’s behalf, these details
            help keep their wishes part of the conversation.
          </p>
          <div className="notes">
            <article>
              <h3>Their preferences</h3>
              <p>
                Ask how they like to be addressed and which language they are
                most comfortable speaking at home.
              </p>
            </article>
            <article>
              <h3>Their independence</h3>
              <p>
                Describe the things they enjoy doing for themselves and where
                they would welcome company or assistance.
              </p>
            </article>
            <article>
              <h3>Their point of contact</h3>
              <p>
                Agree together on the person who should receive scheduling
                calls. Share that choice with the team when you discuss a visit.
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
          <a className="outline" href="/family-resources/">
            Family resources
          </a>
          <a className="outline" href="/nri-family-care/">
            NRI and family care
          </a>
        </div>
      </section>
      <ContactBand />
    </>
  );
}
