import React from "react";
import type { Metadata } from "next";
import {
  ServiceProcedurePage,
  type ServicePageData,
} from "@/components/ServiceProcedurePage";

export const metadata: Metadata = {
  title:
    "Kahook Dual Blade (KDB) Glaucoma Surgery in Mumbai | Dr. Cyres K. Mehta",
  description:
    "Minimally invasive, implant-free Kahook Dual Blade (KDB) excisional goniotomy for open-angle glaucoma in Mumbai by Dr. Cyres K. Mehta.",
};

const kahookDualBladeData: ServicePageData = {
  slug: "/services/kahook-dual-blade",
  ratingText: "Excisional Goniotomy · Implant-Free MIGS · Mumbai",
  title: "Kahook Dual Blade Glaucoma Surgery",
  subtitle:
    "A precision, implant-free glaucoma procedure that cleanly removes a strip of blocked trabecular meshwork to restore natural eye drainage.",
  heroImage: "/images/migs/hero-migs-banner.jpg",
  heroAlt:
    "Precision ophthalmic microsurgery suite for Kahook Dual Blade glaucoma surgery",
  metrics: [
    {
      value: "0",
      label: "Permanent implants or\nmetal hardware left behind",
    },
    {
      value: "20–30%",
      label: "Typical IOP reduction in\npublished KDB clinical studies",
    },
    {
      value: "1.5 mm",
      label: "Self-sealing micro-incision\nwith rapid recovery & no bleb",
    },
  ],
  editorialStatement:
    "Kahook Dual Blade removes the clogged drainage tissue directly from inside the eye — lowering pressure naturally without leaving any implant behind.",
  overviewEyebrow: "WHAT IS KDB GONIOTOMY?",
  overviewHeading:
    "Clean Excision of Diseased Drainage Tissue Without an Implant",
  overviewParagraphs: [
    "In open-angle glaucoma, resistance builds in the trabecular meshwork — the microscopic filter lining the eye's natural drainage angle. When this filter stiffens, intraocular pressure (IOP) rises and gradually stresses the optic nerve.",
    "The Kahook Dual Blade® (KDB) is a precision ophthalmic micro-instrument engineered to lift and cleanly excise a targeted strip of trabecular meshwork from inside the eye (ab interno). Unlike simple incisions that can scar back together, the dual-blade design removes the obstructed strip completely to open direct flow into Schlemm's canal.",
    "At Dr. Cyres K. Mehta's International Eye Centre in Colaba, Mumbai, KDB surgery can be performed either as a standalone outpatient procedure or combined seamlessly with cataract surgery through the same tiny corneal opening.",
  ],
  overviewImage:
    "https://cyreseye.com/wp-content/uploads/2026/01/dr-cyres-mehta-international-eye-centre-apollo-bunder-mumbai-ophthalmologists-u5mpp88jg8.jpg",
  overviewImageAlt:
    "Dr. Cyres K. Mehta performing micro-incision glaucoma surgery at the surgical microscope",
  overviewCaption:
    "Dr. Cyres K. Mehta performing ab interno micro-incision glaucoma surgery under direct gonioscopic visualization in Mumbai.",
  stepsEyebrow: "HOW KDB SURGERY WORKS",
  stepsHeading: "Three Precise Steps Inside the Eye",
  steps: [
    {
      step: "Step 01",
      title: "Micro-Incision Access",
      description:
        "Under topical anesthesia and direct gonioscopic view, the KDB instrument enters through a tiny self-sealing corneal opening — with no conjunctival cuts or stitches.",
    },
    {
      step: "Step 02",
      title: "Dual-Blade Excision",
      description:
        "The tapered tip glides along Schlemm's canal while twin parallel blades cleanly lift and remove a 90°–120° strip of obstructed trabecular meshwork.",
    },
    {
      step: "Step 03",
      title: "Natural Outflow Restored",
      description:
        "Aqueous fluid flows directly into Schlemm's canal and natural collector channels, lowering intraocular pressure and often reducing daily eye-drop burden.",
    },
  ],
  whyEyebrow: "WHY KAHOOK DUAL BLADE",
  whyHeading: "Implant-Free Precision Built Around Your Eye",
  benefitsHeading: "Key Advantages of KDB Surgery",
  benefits: [
    "Completely implant-free — leaves no permanent metal stent or hardware inside the eye.",
    "Cleanly excises a strip of trabecular meshwork rather than merely slicing it, minimizing leaflet re-closure.",
    "Can be performed standalone or combined with cataract surgery in a single sitting.",
    "Preserves the outer wall of the eye (bleb-free), keeping all future glaucoma treatments open.",
    "Quick day-care outpatient procedure with gentle recovery.",
  ],
  candidatesHeading: "Who May Be a Good Candidate?",
  candidates: [
    "Patients with mild-to-moderate primary open-angle, pseudoexfoliation, or pigmentary glaucoma.",
    "Patients undergoing cataract surgery who also want to lower eye pressure and reduce glaucoma drops.",
    "Patients experiencing drop intolerance, ocular irritation, or difficulty keeping up with multiple daily drops.",
    "Patients who specifically prefer an implant-free minimally invasive glaucoma surgery option.",
    "Confirmed via IOP check, OCT optic nerve scan, and gonioscopy with Dr. Cyres K. Mehta.",
  ],
  clinicalNoteTitle: "Personalized Glaucoma Surgical Planning",
  clinicalNoteBody:
    "Because Dr. Cyres K. Mehta performs microstent MIGS (Hydrus® & iStent inject® W), Kahook Dual Blade (KDB), and Bent Ab Interno Needle Goniectomy (BANG), your procedure is chosen strictly for your eye's drainage anatomy and target pressure.",
  faqEyebrow: "KAHOOK DUAL BLADE FAQS",
  faqHeading: "Common Questions About KDB Surgery",
  faqs: [
    {
      question:
        "How is Kahook Dual Blade different from stent-based MIGS like iStent or Hydrus?",
      answer:
        "Stent-based MIGS places a microscopic titanium or nitinol scaffold to hold the drainage pathway open. Kahook Dual Blade (KDB) is completely implant-free: it excises a strip of the blocked trabecular meshwork so fluid drains directly into Schlemm's canal.",
    },
    {
      question: "Can Kahook Dual Blade surgery be done without cataract surgery?",
      answer:
        "Yes. KDB excisional goniotomy can be performed either as a standalone glaucoma procedure or combined with cataract surgery.",
    },
    {
      question: "Is the procedure painful, and how fast is recovery?",
      answer:
        "It is performed as a painless outpatient procedure under local/topical anesthesia and takes only a few minutes. Most patients resume light daily activities within a few days.",
    },
    {
      question: "Will I be able to stop my glaucoma eye drops afterward?",
      answer:
        "Many patients achieve lower eye pressure and reduce the number of daily glaucoma drops they need. Exact drop changes are guided carefully by follow-up IOP checks.",
    },
  ],
};

export default function KahookDualBladePage() {
  return <ServiceProcedurePage data={kahookDualBladeData} />;
}
