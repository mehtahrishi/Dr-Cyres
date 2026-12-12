import React from "react";
import type { Metadata } from "next";
import {
  ServiceProcedurePage,
  type ServicePageData,
} from "@/components/ServiceProcedurePage";

export const metadata: Metadata = {
  title:
    "Bent Ab Interno Needle Goniectomy (BANG) in Mumbai | Dr. Cyres K. Mehta",
  description:
    "Implant-free, cost-effective Bent Ab Interno Needle Goniectomy (BANG) minimally invasive glaucoma surgery in Mumbai by Dr. Cyres K. Mehta.",
};

const bangData: ServicePageData = {
  slug: "/services/bent-ab-interno-needle-goniectomy",
  ratingText: "BANG Procedure · Implant-Free MIGS · Mumbai",
  title: "Bent Ab Interno Needle Goniectomy",
  subtitle:
    "An innovative, implant-free minimally invasive glaucoma surgery (BANG) using a precision-angled micro-needle to excise blocked trabecular tissue and lower eye pressure naturally.",
  heroImage: "/images/migs/hero-migs-banner.jpg",
  heroAlt:
    "Ophthalmic microsurgery suite for Bent Ab Interno Needle Goniectomy (BANG) glaucoma surgery",
  metrics: [
    {
      value: "0",
      label: "Permanent implants or\nforeign hardware left behind",
    },
    {
      value: "20–25%",
      label: "Mean IOP lowering shown in\npeer-reviewed BANG studies",
    },
    {
      value: "Bleb-Free",
      label: "Preserves conjunctiva &\nfuture surgical options",
    },
  ],
  editorialStatement:
    "Bent Ab Interno Needle Goniectomy opens your eye's natural drainage canal with surgical precision — implant-free, bleb-free, and cost-effective.",
  overviewEyebrow: "WHAT IS THE BANG PROCEDURE?",
  overviewHeading:
    "Accessible, Precision Ab Interno Goniectomy Without Permanent Hardware",
  overviewParagraphs: [
    "Bent Ab Interno Needle Goniectomy — known as BANG — is a modern, minimally invasive glaucoma surgery designed to relieve outflow resistance in open-angle glaucoma without leaving behind any permanent stent or implant.",
    "During the procedure, a fine-gauge sterile surgical needle is precision-angled at its bevel to form a microscopic goniectome. Working entirely from inside the eye under direct gonioscopic view, the surgeon gently enters Schlemm's canal and excises a clean arc of diseased trabecular meshwork so aqueous fluid drains freely into natural collector channels.",
    "Because BANG achieves true excisional goniectomy without costly proprietary single-use devices, it offers patients at Dr. Cyres K. Mehta's International Eye Centre in Mumbai a safe, effective, and highly accessible MIGS option — standalone or combined with cataract surgery.",
  ],
  overviewImage:
    "https://cyreseye.com/wp-content/uploads/2026/01/doctor.webp",
  overviewImageAlt:
    "Dr. Cyres K. Mehta evaluating glaucoma drainage anatomy at the slit-lamp microscope",
  overviewCaption:
    "Dr. Cyres K. Mehta assessing anterior chamber angle anatomy prior to tailored minimally invasive glaucoma surgery in Colaba, Mumbai.",
  stepsEyebrow: "HOW BANG WORKS",
  stepsHeading: "Three Micro-Surgical Steps Inside the Eye",
  steps: [
    {
      step: "Step 01",
      title: "Micro-Bevel Preparation",
      description:
        "A sterile fine-gauge needle is bent at a calibrated angle toward its bevel to create a precision micro-goniectome for clean trabecular excision.",
    },
    {
      step: "Step 02",
      title: "Trabecular Excision",
      description:
        "Through a 1.5–2 mm clear-corneal incision under direct gonioscopic view, the micro-bevel enters Schlemm's canal and removes 90°–120° of blocked trabecular meshwork.",
    },
    {
      step: "Step 03",
      title: "Direct Natural Outflow",
      description:
        "With the primary drainage barrier removed and no hardware left behind, fluid drains freely into Schlemm's canal — lowering pressure with fast, sutureless recovery.",
    },
  ],
  whyEyebrow: "WHY CHOOSE BANG",
  whyHeading: "Safe, Effective, and Cost-Conscious Glaucoma Care",
  benefitsHeading: "Key Advantages of the BANG Procedure",
  benefits: [
    "100% implant-free — zero metal microstents or permanent hardware left inside the eye.",
    "Highly cost-effective MIGS option compared to proprietary single-use blades and stents.",
    "Performs true trabecular excision under direct visualization to open Schlemm's canal.",
    "Can be performed standalone or seamlessly paired with cataract surgery through the same incision.",
    "Bleb-free and conjunctiva-sparing, keeping all future glaucoma options intact.",
  ],
  candidatesHeading: "Who May Be a Good Candidate?",
  candidates: [
    "Patients with mild-to-moderate primary open-angle glaucoma, ocular hypertension, or secondary open-angle glaucoma.",
    "Patients scheduled for cataract surgery who want simultaneous, implant-free eye-pressure lowering.",
    "Patients looking for a safe, effective, and economical alternative to microstent implants.",
    "Patients struggling with glaucoma drop side effects or rising eye pressure despite drops.",
    "Confirmed via IOP measurement, OCT nerve scan, visual fields, and gonioscopy with Dr. Cyres K. Mehta.",
  ],
  clinicalNoteTitle: "Choosing Between BANG, KDB, and Microstent MIGS",
  clinicalNoteBody:
    "Every eye is unique. During your consultation in Colaba, Mumbai, Dr. Cyres K. Mehta evaluates your drainage angle, optic nerve health, and target pressure to recommend whether BANG, Kahook Dual Blade, or Hydrus® / iStent inject® W microstents fit best.",
  faqEyebrow: "BANG PROCEDURE FAQS",
  faqHeading: "Common Questions About BANG Surgery",
  faqs: [
    {
      question:
        "How does Bent Ab Interno Needle Goniectomy (BANG) compare to Kahook Dual Blade (KDB)?",
      answer:
        "Both BANG and KDB are implant-free ab interno excisional goniotomy procedures that remove a strip of obstructed trabecular meshwork to open Schlemm's canal. KDB uses a factory-engineered dual blade, whereas BANG uses a precision-bent sterile micro-needle at a lower consumable cost.",
    },
    {
      question: "Is BANG safe when combined with cataract surgery?",
      answer:
        "Yes. BANG is frequently performed alongside micro-incision cataract surgery through the exact same corneal opening, adding only a few minutes with a safety profile comparable to cataract surgery alone.",
    },
    {
      question: "What is recovery like after BANG?",
      answer:
        "Most patients go home the same day with minimal discomfort. Brief mild hazy vision from microscopic blood reflux (microhyphema) can occasionally occur for a few days as the drainage pathway opens, clearing quickly with standard drops.",
    },
    {
      question: "Does BANG cure glaucoma permanently?",
      answer:
        "Like all glaucoma treatments, BANG manages glaucoma by lowering intraocular pressure to protect the optic nerve rather than curing glaucoma or restoring already lost vision. Regular follow-up checks remain essential.",
    },
  ],
};

export default function BangSurgeryPage() {
  return <ServiceProcedurePage data={bangData} />;
}
