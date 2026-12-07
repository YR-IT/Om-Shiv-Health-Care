import React from "react";
import ContactBand from "../components/ContactBand";
import Catalogue from "../components/Catalogue";
export default function Equipment() {
  return (
    <>
      <section className="catalog-head wrap">
        <p className="crumb">
          <a href="/">Home</a> / Equipment
        </p>
        <h1>Medical equipment for home care</h1>
        <p>
          Browse ten equipment types and compare features. Ask the team to
          confirm the model, rental or purchase options, local availability and
          setup.
        </p>
      </section>
      <Catalogue equipmentOnly={true} />
      <section className="care">
        <div className="wrap">
          <h2>Before arranging delivery</h2>
          <p>
            Confirm the dimensions, total charge, setup arrangements and
            collection date. For equipment specified by a clinician, check that
            the offered model matches their instructions.
          </p>
        </div>
      </section>
      <section className="handbook">
        <div className="wrap">
          <h2>Questions to settle before booking</h2>
          <p>
            Use these prompts when you compare an equipment quote with the space
            and budget you have at home.
          </p>
          <div className="notes">
            <article>
              <h3>Will it fit?</h3>
              <p>
                Measure the narrowest doorway on the delivery route. Ask for the
                item’s overall width and length, including any handles or
                footrests.
              </p>
            </article>
            <article>
              <h3>What does the quote include?</h3>
              <p>
                Ask for delivery, installation, accessories and collection to be
                listed separately. For rentals, check the minimum period and
                deposit terms.
              </p>
            </article>
            <article>
              <h3>Who handles a problem?</h3>
              <p>
                Ask for a service contact and clarify the process if the item
                arrives damaged, stops working or needs collecting earlier than
                planned.
              </p>
            </article>
          </div>
          <a className="link" href="/contact/?topic=Equipment#enquiry">
            Start an enquiry
          </a>
        </div>
      </section>
      <section className="wrap related-hubs">
        <h2>Related directories</h2>
        <div className="actions">
          <a className="outline" href="/medical-equipment/">
            Medical equipment directory
          </a>
          <a className="outline" href="/locations/">
            Check local availability
          </a>
        </div>
      </section>
      <ContactBand />
    </>
  );
}
