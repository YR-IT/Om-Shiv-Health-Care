import CareBanner from "../components/CareBanner";
import React from "react";
import Catalogue from "../components/Catalogue";
export default function MedicalEquipment() {
  return (
    <>
      <CareBanner
        title="Medical equipment for home care"
        description="Browse ten equipment types and compare features. Ask the team to confirm the model, rental or purchase options, local availability and setup."
        image="editorial/hospital-bed"
        topic="Equipment"
      />
      <Catalogue equipmentOnly={true} />
    </>
  );
}
