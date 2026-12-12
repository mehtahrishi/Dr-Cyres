export interface NavLink {
  label: string;
  href: string;
}

export interface NavServiceItem {
  label: string;
  description: string;
  href: string;
}

export interface MetricItem {
  value: string;
  label: string;
}

export interface OrbitImage {
  src: string;
  alt: string;
  objectPosition?: string;
}

export interface SpecialtyItem {
  title: string;
  image: string;
  alt: string;
  column: "left" | "right";
  size: "square" | "wide";
  fit?: "cover" | "contain";
  bgClass?: string;
}

export interface HowItWorksStep {
  step: string;
  title: string;
  description: string;
  illustration: string;
  alt: string;
}

export interface DoctorProfile {
  name: string;
  specialty: string;
  image: string;
  fit?: "cover" | "contain";
  bgClass?: string;
}

export interface TestimonialItem {
  stat: string;
  statLabel: string;
  quote: string;
  author: string;
  department: string;
  image: string;
  alt: string;
  fit?: "cover" | "contain";
  bgClass?: string;
}

export interface FaqItem {
  question: string;
  answer: string;
}

export interface FooterColumn {
  heading: string;
  links: NavLink[];
}

export interface TrustBadge {
  name: string;
  image: string;
  width: number;
  height: number;
}

export interface YouTubeVideoItem {
  videoId: string;
  title: string;
  category: string;
}

export const siteData = {
  brand: {
    name: "Dr. Cyres Eye Centre",
    logoSquare:
      "https://cyreseye.com/wp-content/uploads/2025/08/logo-2020.jpg",
    crossMark:
      "https://cyreseye.com/wp-content/uploads/2025/08/icon-02.png",
    title:
      "Glaucoma & MIGS Surgery in Mumbai | Dr. Cyres K. Mehta’s International Eye Centre",
    description:
      "Dedicated glaucoma care and Minimally Invasive Glaucoma Surgery (MIGS) in Mumbai using Hydrus® and iStent inject® W microstents, SLT Nano laser, and non-penetrating glaucoma surgery.",
  },

  nav: {
    services: [
      {
        label: "MIGS Surgery",
        description: "Hydrus® & iStent inject® W microstent implantation",
        href: "/services/migs-surgery",
      },
      {
        label: "Kahook Dual Blade Glaucoma Surgery",
        description: "Precision excisional goniotomy for natural drainage",
        href: "/services/kahook-dual-blade",
      },
      {
        label: "Bent Ab Interno Needle Goniectomy",
        description: "Implant-free BANG trabecular excision procedure",
        href: "/services/bent-ab-interno-needle-goniectomy",
      },
    ] as NavServiceItem[],
    links: [
      { label: "Home", href: "/" },
      { label: "Why Us", href: "/#why-us" },
      { label: "Videos", href: "/#videos" },
      { label: "Evidence", href: "/#reviews" },
    ] as NavLink[],
    cta: {
      label: "Book Glaucoma Consult",
      href: "/visit-us",
    },
  },

  hero: {
    ratingText: "MIGS · Kahook Dual Blade · Bent Ab Interno Needle Goniectomy",
    starCount: 5,
    heading: "Advanced Glaucoma Surgery in Mumbai",
    cta: {
      label: "Book a Glaucoma Consultation",
      href: "/visit-us",
    },
    backgroundImage: "/images/migs/hero-migs-banner.jpg",
    backgroundAlt:
      "Modern ophthalmic microsurgery suite with precision surgical microscope for MIGS glaucoma care",
    videoPreview: {
      thumbnail: "/images/migs/img1.jpeg",
      videoSrc: "/images/migs/video1.mp4",
      videoTitle: "Understanding MIGS",
      alt: "Understanding MIGS microstent video preview",
      caption:
        "Lowering eye pressure with an implant smaller than a grain of rice — through a micro-incision, with recovery measured in days.",
    },
  },

  metrics: [
    {
      value: "7.0",
      label: "mmHg mean unmedicated\nIOP reduction at 24 months",
    },
    {
      value: "59%",
      label: "Stent implantation\nmedication-free for 5 years",
    },
    {
      value: "55%",
      label: "Less need for further\nglaucoma surgery at 5 years",
    },
  ] as MetricItem[],

  about: {
    editorialStatement:
      "Glaucoma silently raises eye pressure. MIGS restores natural drainage from inside the eye — avoiding lifelong drops or major surgery.",
    heading: "Dr. Cyres K. Mehta — Pioneer in Non-Penetrating Glaucoma & MIGS",
    orbitImages: [
      {
        src: "https://cyreseye.com/wp-content/uploads/2026/02/dr-scaled-1.jpeg",
        alt: "Dr. Cyres K. Mehta — Surgical Chief, International Eye Centre",
        objectPosition: "center 18%",
      },
      {
        src: "https://cyreseye.com/wp-content/uploads/2026/01/doctor.webp",
        alt: "Dr. Cyres K. Mehta at the ophthalmic slit-lamp microscope",
        objectPosition: "80% 20%",
      },
      {
        src: "https://cyreseye.com/wp-content/uploads/2026/01/dr-cyres-mehta-international-eye-centre-apollo-bunder-mumbai-ophthalmologists-u5mpp88jg8.jpg",
        alt: "Dr. Cyres K. Mehta performing micro-incision eye surgery",
        objectPosition: "55% 20%",
      },
      {
        src: "https://cyreseye.com/wp-content/uploads/2026/02/doctor-1.webp",
        alt: "Dr. Cyres K. Mehta in clinic consultation suite",
        objectPosition: "center 12%",
      },
      {
        src: "https://cyreseye.com/wp-content/uploads/2026/01/banner-home04.jpg",
        alt: "Dr. Cyres K. Mehta at International Eye Centre, Mumbai",
        objectPosition: "75% 18%",
      },
      {
        src: "https://cyreseye.com/wp-content/uploads/2026/01/Global-Training-Pedigree.webp",
        alt: "Dr. Cyres K. Mehta consulting with a glaucoma patient",
        objectPosition: "18% 25%",
      },
    ] as OrbitImage[],
  },

  expertise: {
    eyebrow: "GLAUCOMA & MIGS EXPERTISE",
    heading: "Two Microstents, One Natural Outflow Goal",
    centerCard: {
      heading: "Work with the eye's drainage system, not around it",
      ctaLabel: "Book a Glaucoma Consult",
      ctaHref: "/visit-us",
    },
    specialties: [
      {
        title: "iStent inject® W",
        image: "/images/migs/processed.png",
        alt: "iStent inject W two titanium microstents",
        column: "left",
        size: "square",
        fit: "contain",
        bgClass: "bg-[#F2FAFC]",
      },
      {
        title: "Hydrus® Microstent",
        image: "/images/migs/img4.jpeg",
        alt: "Hydrus Microstent curved nitinol scaffold",
        column: "left",
        size: "square",
        fit: "contain",
        bgClass: "bg-[#F5FBFE]",
      },
      {
        title: "Natural Outflow Pathway",
        image:
          "https://cyreseye.com/wp-content/uploads/2026/01/the-human-eye-2.jpg",
        alt: "Macro human eye anatomy and natural drainage pathway",
        column: "left",
        size: "wide",
        fit: "cover",
      },
      {
        title: "Slit-Lamp & Gonioscopy",
        image: "/images/migs/banner-side.webp",
        alt: "Patient undergoing slit-lamp drainage-angle examination",
        column: "right",
        size: "square",
        fit: "cover",
      },
      {
        title: "Diagnostic Precision",
        image: "https://cyreseye.com/wp-content/uploads/2026/01/thumbs05.jpg",
        alt: "ZEISS VISUCAM 500 ophthalmic fundus and optic-nerve diagnostic imaging system",
        column: "right",
        size: "square",
        fit: "cover",
      },
      {
        title: "Glaucoma Management",
        image:
          "https://cyreseye.com/wp-content/uploads/2026/01/Glaucoma-Management-1.webp",
        alt: "Comprehensive glaucoma care at Dr. Cyres K. Mehta’s International Eye Centre",
        column: "right",
        size: "wide",
        fit: "cover",
      },
    ] as SpecialtyItem[],
  },

  howItWorks: {
    eyebrow: "HOW MIGS WORKS",
    heading: "How MIGS Lowers Eye Pressure",
    steps: [
      {
        step: "Step 01",
        title: "Bypass",
        description:
          "Creates a pathway through the trabecular meshwork via a 1.5 mm self-sealing micro-incision so aqueous fluid can reach Schlemm's canal.",
        illustration: "/images/migs/mnemonic-bypass.png",
        alt: "Bypass mnemonic illustration showing a micro-channel through the meshwork",
      },
      {
        step: "Step 02",
        title: "Restore",
        description:
          "Uses the eye's natural drainage route rather than creating an external filtration bleb, leaving the conjunctiva and sclera intact.",
        illustration: "/images/migs/mnemonic-restore.png",
        alt: "Restore mnemonic illustration showing restored natural aqueous outflow",
      },
      {
        step: "Step 03",
        title: "Maintain",
        description:
          "Flexible implants scaffold Schlemm's canal open over 90° to maintain steady outflow and preserve future glaucoma treatment options.",
        illustration: "/images/migs/mnemonic-maintain.png",
        alt: "Maintain mnemonic illustration showing a curved canal micro-scaffold",
      },
    ] as HowItWorksStep[],
  },

  whyClinicHub: {
    eyebrow: "WHY MIGS FOR GLAUCOMA",
    heading: "Lower Eye Pressure, Fewer Drops, Recovery In Days",
    bannerImage: "/images/migs/banner-why-migs-calm.jpg",
    bannerAlt: "Calm slate-teal dawn horizon symbolizing clarity of vision",
    cards: {
      awardDoctors: {
        title: "Pioneer in Glaucoma & MIGS",
        description:
          "Gold Medalist of the International Council of Glaucoma Surgeons (Switzerland) — specializing in MIGS, non-penetrating glaucoma surgery, canaloplasty, and SLT Nano laser.",
        featuredDoctor: {
          name: "Dr. Cyres K. Mehta",
          role: "Glaucoma & MIGS Pioneer",
          avatar:
            "https://cyreseye.com/wp-content/uploads/2026/02/dr-scaled-1.jpeg",
        },
      },
      easyBooking: {
        title: "Same-Day Procedure & Fast Recovery",
        description:
          "Performed under local anaesthetic in 15–20 minutes through a self-sealing 1.5 mm micro-incision — standalone or alongside cataract surgery — with routine activity resuming within days.",
        mockup: {
          dialogTitle: "Schedule Glaucoma Assessment",
          dialogSubtitle: "Colaba, Mumbai · IOP, OCT & Gonioscopy",
          dateValue: "Today",
          timeValue: "10:30 AM",
          confirmLabel: "Book Glaucoma Consult",
          cancelLabel: "Cancel",
          calendarMonth: "April 2026",
          selectedDay: 12,
        },
      },
      insurance: {
        title: "Preserves Future Options",
        description:
          "Because MIGS works from inside the eye and leaves the conjunctiva and sclera intact, future glaucoma treatments remain open if ever needed.",
        notification: {
          title: "Anatomy Preserved",
          time: "Internal approach",
          message:
            "Outer eye wall remains untouched — keeping all future options open…",
        },
      },
    },
  },

  doctors: {
    eyebrow: "SEE IT UP CLOSE",
    heading: "A Closer Look At MIGS Microstents",
    list: [
      {
        name: "iStent inject® W",
        specialty: "360 microns across",
        image: "/images/migs/img1.jpeg",
        fit: "contain",
        bgClass: "bg-black",
      },
      {
        name: "Actual Size",
        specialty: "Against a fingerprint ridge",
        image: "/images/migs/img2.jpeg",
        fit: "contain",
        bgClass: "bg-black",
      },
      {
        name: "True Scale",
        specialty: "Easy to miss — that is the point",
        image: "/images/migs/img3.jpeg",
        fit: "contain",
        bgClass: "bg-black",
      },
      {
        name: "Hydrus® Microstent",
        specialty: "Flexible 90° canal scaffold",
        image: "/images/migs/img4.jpeg",
        fit: "contain",
        bgClass: "bg-[#F5FBFE]",
      },
      {
        name: "Device Detail",
        specialty: "Inlet and side outlets",
        image: "/images/migs/processed.png",
        fit: "contain",
        bgClass: "bg-[#F2FAFC]",
      },
    ] as DoctorProfile[],
  },

  testimonials: {
    eyebrow: "CLINICAL GLAUCOMA EVIDENCE",
    heading: "What Published MIGS Trials Show",
    items: [
      {
        stat: "7.0 mmHg",
        statLabel: "Mean Unmedicated IOP Reduction",
        quote:
          "“Mean unmedicated intraocular pressure reduction at 24 months with iStent inject® in a 505-patient randomised multi-centre clinical trial — delivered through one micro-incision with multi-directional outflow.”",
        author: "iStent inject® W",
        department: "24-Month Randomised Trial",
        image: "/images/migs/image.png",
        alt: "iStent inject W actual size on fingertip clinical overview",
        fit: "contain",
        bgClass: "bg-[#15283B]",
      },
      {
        stat: "59%",
        statLabel: "Medication-Free for Five Years",
        quote:
          "“59% of stent implantation patients remained medication-free for five years in long-term clinical data, with serious adverse-event rates comparable to cataract surgery alone.”",
        author: "Stent Implantation",
        department: "5-Year Clinical Data",
        image: "/images/migs/img4.jpeg",
        alt: "Micro-stent glaucoma drainage implant",
        fit: "contain",
        bgClass: "bg-[#F5FBFE]",
      },
      {
        stat: "55%",
        statLabel: "Less Further Glaucoma Surgery",
        quote:
          "“55% relative reduction in further glaucoma surgery at five years with Hydrus® (2.4% vs 5.3%). Because MIGS preserves the outer wall of the eye, future glaucoma options stay open if ever needed.”",
        author: "Natural Outflow",
        department: "Anatomy Preserved",
        image:
          "https://cyreseye.com/wp-content/uploads/2026/01/Glaucoma-Management-1.webp",
        alt: "Glaucoma management and long-term optic nerve preservation",
        fit: "cover",
        bgClass: "bg-[#F2F5F5]",
      },
    ] as TestimonialItem[],
  },

  videos: {
    eyebrow: "WATCH & UNDERSTAND GLAUCOMA",
    heading: "Glaucoma & MIGS Videos By Dr. Cyres K. Mehta",
    subtitle:
      "Watch Dr. Cyres explain how MIGS microstents lower eye pressure, when glaucoma surgery is needed, and how to protect your optic nerve.",
    channelUrl: "https://youtube.com/@drcyresmehtaeyecentre",
    channelCtaLabel: "Watch More Glaucoma Videos on YouTube",
    categories: ["All Glaucoma", "MIGS & Microstents", "Glaucoma Education"],
    items: [
      {
        videoId: "x-4oyNOC5HE",
        title:
          "Glaucoma Surgery Has Changed! What is MIGS? | Explained by Dr Cyres Mehta",
        category: "MIGS & Microstents",
      },
      {
        videoId: "rME6-JPhLZc",
        title:
          "Discover How the Tiny iStent Can Make a Big Difference in Glaucoma Management",
        category: "MIGS & Microstents",
      },
      {
        videoId: "86VU1KByQnU",
        title: "Tired of Glaucoma Eye Drops? Discover MIGS",
        category: "MIGS & Microstents",
      },
      {
        videoId: "q1xFHTWDiT4",
        title: "Tiny Device. Big Impact. — MIGS Microstent Explained",
        category: "MIGS & Microstents",
      },
      {
        videoId: "OcRLCdMmHC0",
        title:
          "Glaucoma Treatment Explained: Eye Drops, Side Effects & When Surgery Is Needed",
        category: "Glaucoma Education",
      },
      {
        videoId: "JY-kgtiw22k",
        title:
          "Glaucoma: The Silent Threat to Your Vision — What You Need to Know",
        category: "Glaucoma Education",
      },
      {
        videoId: "3QqaeaBV8Gg",
        title:
          "काला मोतिया (Glaucoma) Awareness: Why Eye Pressure Checks Matter (Hindi)",
        category: "Glaucoma Education",
      },
    ] as YouTubeVideoItem[],
  },

  faq: {
    eyebrow: "GLAUCOMA & MIGS FAQ",
    heading: "Questions We Are Asked Most",
    ctaCard: {
      heading: "Book a glaucoma consultation",
      subtitle:
        "Gonioscopy, IOP readings, and OCT imaging at our Colaba, Mumbai centre help Dr. Cyres decide whether MIGS is right for your eyes.",
      buttonLabel: "Book a Visit",
      buttonHref: "/visit-us",
    },
    items: [
      {
        question: "Will I be able to stop my eye drops?",
        answer:
          "Many patients reduce their medicines and some come off them completely. The result depends on starting pressure and how the eye responds, with the longer-term picture becoming clearer over the following months.",
      },
      {
        question: "Does MIGS cure glaucoma?",
        answer:
          "No. MIGS lowers the pressure that drives damage and may reduce medication burden, but glaucoma is managed rather than cured.",
      },
      {
        question: "Is the procedure painful?",
        answer:
          "The eye is numbed with drops or a local injection. Most patients feel pressure during surgery and describe grittiness rather than significant pain afterwards.",
      },
      {
        question: "How long does it take?",
        answer:
          "On its own, MIGS usually takes about 15 to 20 minutes. When it is combined with cataract surgery, it adds only a few minutes to that operation. You go home the same day either way.",
      },
      {
        question: "Can both eyes be done together?",
        answer:
          "Usually they are treated separately, often a few weeks apart, so one eye can settle while the other recovers.",
      },
      {
        question: "What if MIGS does not bring my pressure down enough?",
        answer:
          "Other glaucoma treatments remain possible. Because MIGS preserves the outer wall of the eye, options such as trabeculectomy, tube shunt or laser may still be available.",
      },
      {
        question: "Can I have MIGS if I have already had cataract surgery?",
        answer:
          "Yes. Both implants can be considered in an eye that already has a lens implant, when clinically appropriate.",
      },
    ] as FaqItem[],
  },

  footer: {
    ctaHeading: "Protect Your Optic Nerve With Modern Glaucoma Care",
    ctaButtonLabel: "Book a Glaucoma Consult",
    ctaButtonHref: "/visit-us",
    columns: [
      {
        heading: "Explore",
        links: [
          { label: "Home", href: "/" },
          { label: "Our Glaucoma Surgeries", href: "/#services" },
          { label: "How Surgery Works", href: "/#how-it-works" },
          { label: "Clinical Evidence", href: "/#reviews" },
        ],
      },
      {
        heading: "Glaucoma Services",
        links: [
          { label: "MIGS Surgery", href: "/services/migs-surgery" },
          {
            label: "Kahook Dual Blade Surgery",
            href: "/services/kahook-dual-blade",
          },
          {
            label: "Bent Ab Interno Needle Goniectomy",
            href: "/services/bent-ab-interno-needle-goniectomy",
          },
          { label: "Book Consultation", href: "/visit-us" },
          { label: "Privacy Policy", href: "/privacy-policy" },
        ],
      },
      {
        heading: "Contact Colaba",
        links: [
          { label: "Call +91 98198 50971", href: "tel:+919819850971" },
          { label: "022-22040711", href: "tel:+912222040711" },
          { label: "cyresmehta@yahoo.com", href: "mailto:cyresmehta@yahoo.com" },
          { label: "Glaucoma FAQs", href: "/#faq" },
        ],
      },
    ] as FooterColumn[],
    trustLabel:
      "Consultant to Maharashtra Police since 2003 · Free glaucoma & eye care camps",
    trustBadges: [
      {
        name: "Mumbai Police Free Cataract & Glaucoma Initiative",
        image:
          "https://cyreseye.com/wp-content/uploads/2026/01/Mumbai_Police_logo.png",
        width: 50,
        height: 48,
      },
      {
        name: "ISO 9001 Certified",
        image:
          "https://framerusercontent.com/images/y5R3ZNnaDuy1KlEBbhlyKy51Qug.png?width=508&height=224",
        width: 109,
        height: 48,
      },
      {
        name: "HIPAA Compliant",
        image:
          "https://framerusercontent.com/images/9W1CV7YW6gpU5vsaREXM4raf2o.png?scale-down-to=512&width=704&height=224",
        width: 151,
        height: 48,
      },
    ] as TrustBadge[],
    disclaimer:
      "Dr. Cyres K. Mehta’s International Eye Centre — 202, Ramnimi Building, 2nd Floor, Mandlik Road, Opposite Colaba Police Station, Colaba, Mumbai – 400001. Medical information on this page is for patient education and is not a substitute for an examination or individualized medical advice. Trial averages do not predict an individual result; MIGS does not restore vision already lost and is not a cure for glaucoma.",
    copyrightPrefix:
      "© 2026 Dr. Cyres K. Mehta’s International Eye Centre. All rights reserved. ",
    creatorLabel: "cyreseye.com",
    creatorHref: "https://cyreseye.com/",
  },

  visitUs: {
    pageTitle:
      "Book a Glaucoma & MIGS Consultation | Dr. Cyres K. Mehta’s International Eye Centre",
    hero: {
      heading: "Book Your Glaucoma & MIGS Consultation",
      subtitle:
        "Call us on +91 98198 50971 or fill out the form to schedule your IOP, OCT, and gonioscopy suitability assessment in Colaba, Mumbai.",
      backgroundImage: "/images/migs/book-visit-consultation.jpg",
      backgroundAlt:
        "Dr. Cyres K. Mehta consulting with a patient at International Eye Centre, Mumbai",
      form: {
        fullNameLabel: "Full name *",
        fullNamePlaceholder: "Jane Smith",
        emailLabel: "Email address *",
        emailPlaceholder: "jane@gmail.com",
        phoneLabel: "Phone Number *",
        phonePlaceholder: "+91 98198 50971",
        dateLabel: "Preferred Date *",
        serviceLabel: "Select Glaucoma Consultation Type",
        servicePlaceholder: "Select…",
        services: [
          "MIGS — Hydrus® Microstent Assessment",
          "MIGS — iStent inject® W Assessment",
          "Kahook Dual Blade Glaucoma Surgery (KDB)",
          "Bent Ab Interno Needle Goniectomy (BANG)",
          "Comprehensive Glaucoma Evaluation (IOP, OCT & Gonioscopy)",
          "SLT Nano Laser for Glaucoma",
          "Non-Penetrating Glaucoma Surgery / Canaloplasty",
          "Combined MIGS + Cataract Assessment",
          "Glaucoma Second Opinion / Follow-Up",
        ],
        submitLabel: "Submit",
      },
      contactStrip: {
        emergencyLabel: "24/7 Emergency & WhatsApp",
        emergencyPhone: "+91 98198 50971",
        emergencyHref: "tel:+919819850971",
        hoursLabel: "Working Hours (Mon–Sat)",
        hoursValue: "9:00 AM – 8:00 PM",
      },
    },
    location: {
      eyebrow: "COLABA, MUMBAI",
      heading: "Dr. Cyres K. Mehta’s International Eye Centre",
      image:
        "https://cyreseye.com/wp-content/uploads/2026/02/WhatsApp-Image-2026-02-01-at-1.42.49-PM-1-947x710.jpeg",
      imageAlt:
        "Dr. Cyres K. Mehta’s International Eye Centre, Colaba, Mumbai",
      mapsLabel: "See on maps",
      mapsHref:
        "https://maps.google.com/?q=Dr.+Cyres+Mehta+International+Eye+Centre+Colaba+Mumbai",
      addressTitle: "Address",
      addressLines: [
        "202, Ramnimi Building, 2nd Floor, Mandlik Road,",
        "Opposite Colaba Police Station, Colaba, Mumbai – 400001",
      ],
      hoursTitle: "Hours & Direct Contact",
      hoursLines: [
        "Mon – Sat : 9:00 AM – 8:00 PM (Sun Closed · 24/7 Emergencies)",
        "+91 98198 50971 · +91 90764 35971 · 022-22040711 · cyresmehta@yahoo.com",
      ],
    },
  },
};
