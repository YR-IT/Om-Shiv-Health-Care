import React from "react";
import Catalogue from "../components/Catalogue";
export default function MedicalEquipment() {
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
    </>
  );
}
