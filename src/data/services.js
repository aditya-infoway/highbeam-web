// src/data/services.js
import {
    serviceDetailsData,
    acServiceData,
    batteryData,
    tyreData,
    carPaintingData,
    detailingData,
    spaData,
    inspectionAndOthersData,
    glassAndLightData,
    SuspensionFitmentData,
    clutchBodyCustomData,
    insuranceAndInspectionData,
    sosserviceData
} from "./serviceDetailsData"

import s1 from "../assets/services/s1.png";
import s2 from "../assets/services/s2.png";
import s3 from "../assets/services/s3.png";
import s4 from "../assets/services/s4.png";
import s5 from "../assets/services/s5.png";
import s6 from "../assets/services/s6.png";
import s7 from "../assets/services/s7.png";
import s8 from "../assets/services/s8.png";
import s9 from "../assets/services/s9.png";

const services = [
  { name: "Periodic Service", slug: "car-services", icon: s1 },
  { name: "Car Spa & Cleaning", slug: "car-spa-cleaning", icon: s2 },
  { name: "AC Service & Repair", slug: "ac-service", icon: s3 },
  { name: "Detailing Services", slug: "detailing", icon: s4 },
  { name: "Windshields & Lights", slug: "windshields-lights", icon: s5 },
  { name: "Batteries", slug: "batteries", icon: s6 },
  { name: "Car Inspections", slug: "car-inspections", icon: s7 },
  { name: "Clutch & Body Parts", slug: "clutch-body-parts", icon: s8 },
  { name: "Denting & Painting", slug: "denting", icon: s9 },
  { name: "Insurance Claims", slug: "insurance-claims", icon: s9 },
  { name: "SOS Service", slug: "sos-service", icon: s9 },
];


export default services;
