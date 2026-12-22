import React from "react";
import Address from "./Address";

export default function Footer() {
  return (
    <div className="full-footer">
      <section className="site-index">
        <div className="wrap">
          <h2>Explore Om Shiv</h2>
          <div className="directory-links">
            <a href="/home-care/">Care at home</a>
            <a href="/caregivers/">Caregiver directory</a>
            <a href="/medical-equipment/">Medical equipment directory</a>
            <a href="/diagnostics/">Diagnostics at home</a>
            <a href="/nri-family-care/">NRI and family care</a>
            <a href="/specialist-care/">Specialist care</a>
            <a href="/family-resources/">Family resources</a>
            <a href="/locations/">Check local availability</a>
            <a href="/faq/">FAQs</a>
            <a href="/family-resources/refer-a-family/">Refer a family</a>
            <a href="/family-resources/partner-with-om-shiv/">Partnerships</a>
          </div>
        </div>
      </section>
      <Address />
      <footer className="wrap">
        <div>
          <b>Om Shiv</b>
          <br />
          Health Care Services at Home
        </div>
        <div className="foot-links">
          <a href="/services/">Services</a>
          <a href="/equipment/">Equipment</a>
          <a href="/contact/#enquiry">Enquiry form</a>
          <a href="/assets/editorial/credits.txt">Photo credits</a>
          <a href="#top">Back to top ↑</a>
        </div>
      </footer>
    </div>
  );
}
