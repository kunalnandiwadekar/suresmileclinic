export type ServiceContent = {
  slug: string;
  name: string;
  metaTitle: string;
  metaDescription: string;
  heroIntro: string;
  sections: { heading: string; body: string }[];
  listSection?: { heading: string; items: string[] };
  processSection?: { heading: string; steps: { step: string; desc: string }[] };
  closingQuestion: { heading: string; body: string };
  faqs?: { q: string; a: string }[];
};

export const servicesContent: ServiceContent[] = [
  {
    slug: "implants",
    name: "Dental Implants",
    metaTitle: "Dental Implants in Khar West, Mumbai",
    metaDescription:
      "Permanent, natural-looking dental implants at Sure Smile, Khar West, Mumbai. Modern digital planning, experienced dentists, and lasting results for missing teeth.",
    heroIntro:
      "A missing tooth doesn't just affect your smile — it can affect how you chew, speak, and feel confident day to day. At Sure Smile, we replace missing teeth with dental implants: a permanent, natural-looking solution that functions just like a real tooth, planned and placed using modern digital diagnostic tools for precision and comfort.",
    listSection: {
      heading: "Why choose a dental implant?",
      items: [
        "Looks, feels, and functions like a natural tooth",
        "Preserves jawbone structure and prevents shifting of nearby teeth",
        "Long-lasting — implants are designed to last decades with proper care",
        "No impact on healthy adjacent teeth, unlike a traditional bridge",
      ],
    },
    processSection: {
      heading: "What to expect: the implant process",
      steps: [
        { step: "1. Consultation & Digital Assessment", desc: "We evaluate your jawbone density and oral health using digital X-rays and scans to plan the exact implant position." },
        { step: "2. Implant Placement", desc: "The titanium implant post is placed into the jawbone under local anaesthesia, acting as an artificial tooth root." },
        { step: "3. Healing Period", desc: "The implant fuses with the jawbone over several weeks — a process called osseointegration — creating a stable foundation." },
        { step: "4. Crown Placement", desc: "Once healed, a custom-matched crown is fitted on top, completing a natural-looking, fully functional tooth." },
      ],
    },
    sections: [],
    closingQuestion: {
      heading: "Is a dental implant right for me?",
      body: "Most adults with adequate jawbone density and good general oral health are good candidates for implants. During your consultation, we'll assess your specific case using digital X-rays and discuss whether an implant, bridge, or another restoration option is the best fit for you.",
    },
    faqs: [
      {
        q: "What is a dental implant?",
        a: "An implant is a small titanium post placed in the jawbone to hold a crown, bridge or denture in place of a missing tooth.",
      },
      {
        q: "Who is suitable for an implant?",
        a: "People with enough healthy jawbone and healthy gums. An examination and X-ray or scan decides this.",
      },
      {
        q: "How long does the implant process take?",
        a: "It is done in stages and often takes a few months, depending on healing and whether bone support is needed.",
      },
      {
        q: "Does an implant hurt?",
        a: "Local anaesthetic is used during placement. Some soreness and swelling afterwards is common and usually settles within a few days.",
      },
      {
        q: "How long do implants last?",
        a: "With good cleaning and regular check-ups, many implants last for many years. Gum health and habits such as smoking affect this.",
      },
      {
        q: "How much does an implant cost?",
        a: "It depends on how many teeth are replaced, your bone health and the type of crown. Consultation ₹500; treatment visits start from ₹4,000. Your plan is confirmed after examination.",
      },
    ],
  },
  {
    slug: "cosmetic",
    name: "Cosmetic Smile Design",
    metaTitle: "Cosmetic Smile Design in Khar West, Mumbai",
    metaDescription:
      "Veneers, teeth whitening, and complete smile makeovers at Sure Smile, Khar West, Mumbai. Tailored cosmetic dentistry for a natural, confident smile.",
    heroIntro:
      "Your smile is often the first thing people notice — and small changes can make a meaningful difference in how confident you feel. At Sure Smile, cosmetic smile design is tailored to your individual features, not a one-size-fits-all template, combining aesthetic goals with genuine dental health.",
    sections: [
      { heading: "Porcelain Veneers", body: "Thin, custom-shaped shells bonded to the front of teeth to correct chips, gaps, discoloration, or shape — a long-lasting way to redesign your smile." },
      { heading: "Professional Teeth Whitening", body: "In-clinic whitening treatments carried out under dental supervision, with the shade checked and the gums protected." },
      { heading: "Smile Makeovers", body: "A combination approach — veneers, whitening, contouring, or alignment — planned together for a complete, natural-looking transformation." },
    ],
    listSection: {
      heading: "Why patients choose Sure Smile for cosmetic dentistry",
      items: [
        "Treatment plans tailored to your face shape and facial features, not a generic template",
        "Natural-looking results that complement your existing smile",
        "Combines cosmetic goals with underlying dental health — form and function together",
        "Options for subtle enhancement or full smile transformation, based on your goals",
      ],
    },
    closingQuestion: {
      heading: "How do I know which option is right for me?",
      body: "Every smile is different, so we start with a consultation to understand your goals, examine your dental health, and discuss which treatment — or combination of treatments — will give you the most natural, lasting result.",
    },
  },
  {
    slug: "aligners",
    name: "Braces & Aligners",
    metaTitle: "Braces & Aligners in Khar West, Mumbai",
    metaDescription:
      "Metal, ceramic, and invisible aligners in Khar West, Mumbai. Orthodontic care for teens, adults, and working professionals.",
    heroIntro:
      "Straighter teeth aren't just about appearance — proper alignment improves how you bite, chew, and clean your teeth long-term. At Sure Smile, we offer metal, ceramic, and invisible aligner options suited to different lifestyles, schedules, and budgets.",
    sections: [
      { heading: "Metal Braces", body: "A time-tested orthodontic option, suited to a wide range of alignment concerns, with modern brackets and wires designed for comfort." },
      { heading: "Ceramic Braces", body: "Function like metal braces but with tooth-colored brackets that blend in more discreetly — a popular choice for teens and adults who want a lower profile." },
      { heading: "Invisible (Clear) Aligners", body: "Removable, virtually invisible trays that gradually shift teeth into place — well suited to working professionals who prefer a discreet treatment option." },
    ],
    listSection: {
      heading: "Orthodontic care for every lifestyle",
      items: [
        "Options for teens, adults, and working professionals",
        "Treatment planning suited to short-visit patients, including NRIs visiting Mumbai",
        "Digital 3D planning to preview your treatment outcome before starting",
        "Regular follow-ups to track progress and adjust as needed",
      ],
    },
    closingQuestion: {
      heading: "Am I too old for braces or aligners?",
      body: "No — adult orthodontic treatment is common at any age. During a consultation, we assess your bite and alignment goals to recommend the option that fits your timeline and lifestyle.",
    },
    faqs: [
      {
        q: "How long does treatment with braces or aligners take?",
        a: "It depends on your case. Many treatments take between 12 and 24 months, and your dentist confirms the timeline after examining your teeth and bite.",
      },
      {
        q: "Are clear aligners suitable for everyone?",
        a: "Not always. Mild to moderate crowding and spacing often suit aligners, while more complex bite problems may need braces. An examination decides this.",
      },
      {
        q: "What is the difference between metal braces, ceramic braces and aligners?",
        a: "Metal braces are strong and widely used. Ceramic braces are tooth-coloured and less noticeable. Aligners are clear and removable, but only work if worn as advised.",
      },
      {
        q: "Do braces or aligners hurt?",
        a: "You may feel pressure or soreness for a few days after fitting or an adjustment. This usually settles, and your dentist can advise if it continues.",
      },
      {
        q: "Can adults get braces or aligners?",
        a: "Yes. Adults can have orthodontic treatment if their teeth and gums are healthy. Any gum or decay problems are treated first.",
      },
      {
        q: "How much does orthodontic treatment cost?",
        a: "The cost depends on the type of treatment, the complexity of your case and its length. Consultation ₹500; treatment visits start from ₹4,000. The full plan and cost are confirmed after examination.",
      },
    ],
  },
  {
    slug: "crowns",
    name: "24-Hour Crowns",
    metaTitle: "24-Hour Dental Crowns in Khar West, Mumbai",
    metaDescription:
      "Dental crowns using CAD/CAM digital impressions in Khar West, Mumbai. Precise fit, no molds, ready in 24 hours.",
    heroIntro:
      "Traditional crowns can mean multiple visits, messy physical molds, and days of waiting with a temporary crown. At Sure Smile, our CAD/CAM digital impression technology allows most crowns to be designed and fitted within 24 hours.",
    sections: [
      { heading: "Digital Impressions, Not Messy Molds", body: "We use an intraoral digital scanner to capture a precise 3D model of your tooth — faster, more comfortable, and more accurate than traditional putty impressions." },
      { heading: "Same-Day Design & Fit", body: "Once scanned, your crown is digitally designed and milled, often allowing placement in a single visit instead of the traditional two-to-three-week wait." },
    ],
    listSection: {
      heading: "Benefits of digital same-day crowns",
      items: [
        "No uncomfortable physical impressions",
        "No temporary crown needed in most cases",
        "Precise digital fit reduces adjustment visits",
        "Ideal for patients on a tight schedule or visiting from out of town",
      ],
    },
    closingQuestion: {
      heading: "What can a crown fix?",
      body: "Crowns are commonly used to protect a cracked or weakened tooth, restore a tooth after a root canal, or cover a large filling. We'll assess your specific situation during your visit and recommend the right restoration.",
    },
    faqs: [
      {
        q: "What is a dental crown?",
        a: "A crown is a cap that covers a damaged tooth to restore its shape, strength and appearance.",
      },
      {
        q: "Can a crown be ready in 24 hours?",
        a: "In suitable cases, digital scanning lets a crown be made and fitted within 24 hours. Your dentist confirms this after examining your tooth.",
      },
      {
        q: "How long does a crown last?",
        a: "It depends on the material, your bite and how well you look after your teeth. Many crowns last for years, and your dentist can advise for your tooth.",
      },
      {
        q: "Does getting a crown hurt?",
        a: "Local anaesthetic is used for comfort while the tooth is prepared. Some sensitivity afterwards is common and usually settles.",
      },
      {
        q: "What are crowns made from?",
        a: "Common materials are ceramic, zirconia and metal-ceramic. Your dentist recommends one based on the tooth's position and your bite.",
      },
      {
        q: "How much does a crown cost?",
        a: "It depends on the material and the tooth. Consultation ₹500; treatment visits start from ₹4,000. The full cost is confirmed after examination.",
      },
    ],
  },
  {
    slug: "tmj",
    name: "TMJ Disorder",
    metaTitle: "TMJ Disorder Treatment in Khar West, Mumbai",
    metaDescription:
      "Diagnosis and personalised treatment for TMJ (jaw joint) disorder at Sure Smile, Khar West, Mumbai. Relief from jaw pain, clicking, and discomfort.",
    heroIntro:
      "TMJ (temporomandibular joint) disorder affects the joint connecting your jaw to your skull, and can cause pain, clicking sounds, or difficulty opening your mouth fully. At Sure Smile, we diagnose the underlying cause and build a personalised treatment plan to relieve discomfort.",
    sections: [
      { heading: "Common TMJ Symptoms", body: "Jaw pain or tenderness, clicking or popping sounds when chewing, difficulty opening the mouth wide, and frequent headaches can all be signs of TMJ disorder." },
      { heading: "Diagnosis & Treatment Approach", body: "We examine your bite, jaw movement, and any contributing habits (like teeth grinding) to identify the cause, then recommend a treatment plan — which may include a night guard, bite adjustment, or other therapy." },
    ],
    closingQuestion: {
      heading: "When should I see a dentist about jaw pain?",
      body: "If jaw pain, clicking, or difficulty chewing persists for more than a week or two, it's worth getting evaluated — early diagnosis generally makes TMJ disorder easier to manage.",
    },
  },
  {
    slug: "gum-care",
    name: "GumCare",
    metaTitle: "Gum Care & Treatment in Khar West, Mumbai",
    metaDescription:
      "Advanced gum care and periodontal treatment at Sure Smile, Khar West, Mumbai — protecting healthy gums for life.",
    heroIntro:
      "Healthy gums are the foundation of a healthy smile — gum disease is one of the leading causes of tooth loss in adults, but it's also highly preventable and treatable when caught early. At Sure Smile, we offer advanced solutions to keep your gums healthy for life.",
    sections: [
      { heading: "Gum Disease Prevention", body: "Regular cleanings and checkups help catch early gum inflammation (gingivitis) before it progresses to more serious periodontal disease." },
      { heading: "Periodontal Treatment", body: "For patients with existing gum disease, we offer deep cleaning and treatment plans designed to restore gum health and prevent further damage." },
    ],
    closingQuestion: {
      heading: "What are early signs of gum disease?",
      body: "Bleeding gums during brushing, persistent bad breath, and gum sensitivity are common early signs. If you're noticing any of these, it's worth scheduling a checkup.",
    },
  },
  {
    slug: "root-canal",
    name: "Root Canals",
    metaTitle: "Root Canal Treatment in Khar West, Mumbai",
    metaDescription:
      "Root canal treatment (RCT) using modern techniques in Khar West, Mumbai. Local anaesthetic is used, and your dentist explains each step.",
    heroIntro:
      "Root canal treatment has a reputation for being painful — but modern techniques and anaesthesia have changed that significantly. At Sure Smile, we perform root canal treatment (RCT) designed for minimal discomfort, relieving pain rather than causing it.",
    sections: [
      { heading: "Why a Root Canal Might Be Needed", body: "When the inner pulp of a tooth becomes infected or inflamed — often due to deep decay or a crack — a root canal removes the damaged tissue and saves the natural tooth." },
      { heading: "Modern, Comfortable Technique", body: "Local anaesthetic is used during the procedure, and your dentist explains each step so you know what to expect." },
    ],
    closingQuestion: {
      heading: "Does a root canal hurt?",
      body: "Local anaesthetic is used during the procedure, and some soreness afterwards is common. A root canal treats the infection causing the tooth pain. Your dentist will explain what to expect at your visit.",
    },
    faqs: [
      {
        q: "What is a root canal treatment?",
        a: "The infected or inflamed tissue inside a tooth is removed, the space is cleaned and sealed, and the tooth is protected.",
      },
      {
        q: "How do I know if I need a root canal?",
        a: "Lingering pain with hot or cold, pain when biting, swelling or a darkened tooth can be signs. Only an examination and X-ray can confirm.",
      },
      {
        q: "Is a root canal painful?",
        a: "Local anaesthetic is used. Some soreness afterwards is common and can be managed with medicines your dentist advises.",
      },
      {
        q: "How many visits does it take?",
        a: "Some teeth need one visit and others need more. Your dentist confirms after examining the tooth.",
      },
      {
        q: "Do I need a crown after a root canal?",
        a: "Often yes, especially for back teeth, because the tooth is weaker afterwards. Your dentist advises.",
      },
      {
        q: "How much does a root canal cost?",
        a: "It depends on the tooth and how complex it is. Consultation ₹500; treatment visits start from ₹4,000. The full cost is confirmed after examination.",
      },
    ],
  },
  {
    slug: "general",
    name: "Laser Dentistry & General Dental Care",
    metaTitle: "Laser Dentistry & General Dental Care in Khar West, Mumbai",
    metaDescription:
      "Advanced laser dentistry and treatment techniques at Sure Smile, Khar West, Mumbai — comfort-focused care for every procedure.",
    heroIntro:
      "Fear of pain keeps many people from visiting the dentist regularly — but it doesn't have to. At Sure Smile, we use advanced laser dentistry and modern techniques designed to minimize discomfort across nearly every procedure we offer.",
    sections: [
      { heading: "Laser Dentistry", body: "Soft-tissue laser technology allows many minor procedures to be performed with no drill and minimal anaesthesia, resulting in less discomfort and faster healing." },
      { heading: "Comfort-First Approach", body: "From digital anaesthesia delivery to careful pacing during procedures, our goal is to make every visit as comfortable as possible, for anxious patients and routine visits alike." },
    ],
    closingQuestion: {
      heading: "I'm nervous about dental visits — can you help?",
      body: "Absolutely — let us know about any anxiety before your appointment. We can walk you through the procedure beforehand and adjust our approach to help you feel as comfortable as possible.",
    },
  },
  {
    slug: "general-dentistry",
    name: "General Dentistry",
    metaTitle: "General & Family Dentistry in Khar West, Mumbai",
    metaDescription:
      "Routine cleanings, fillings, and preventive dental care for the whole family at Sure Smile, Khar West, Mumbai.",
    heroIntro:
      "Good oral health starts with consistent, routine care — regular cleanings, timely fillings, and preventive checkups catch small issues before they become bigger problems. At Sure Smile, we provide general dentistry for every member of the family.",
    sections: [
      { heading: "Routine Cleanings & Checkups", body: "Regular professional cleanings remove plaque and tartar buildup that brushing alone can't reach, while checkups catch early signs of decay or gum issues." },
      { heading: "Fillings & Preventive Care", body: "From cavity fillings to preventive sealants, we focus on treating issues early and helping you avoid more invasive treatment down the line." },
    ],
    closingQuestion: {
      heading: "How often should I visit for a checkup?",
      body: "Most patients benefit from a checkup and cleaning every six months, though your dentist may recommend a different schedule based on your specific oral health needs.",
    },
  },
  {
    slug: "osa",
    name: "Obstructive Sleep Apnea (OSA)",
    metaTitle: "Obstructive Sleep Apnea (OSA) — Screening & Appliance Therapy in Khar West, Mumbai",
    metaDescription:
      "OSA screening and custom oral appliance therapy at Sure Smile, Khar West, Mumbai. A dentist-fitted device that keeps the airway open during sleep, often as an alternative to CPAP for mild-to-moderate cases.",
    heroIntro:
      "Snoring and disrupted sleep can be signs of a treatable airway issue. Sure Smile offers OSA screening and custom oral appliance therapy — a dentist-fitted device that keeps the airway open during sleep, often as an alternative to CPAP for mild-to-moderate cases.",
    sections: [
      { heading: "What the screening involves", body: "A review of symptoms (loud snoring, daytime fatigue, witnessed pauses in breathing) and referral for a sleep study when indicated." },
      { heading: "How appliance therapy works", body: "A custom-fitted oral device repositions the jaw slightly to keep the airway clear overnight, worn like a retainer." },
      { heading: "Is this right for me?", body: "Best suited for mild-to-moderate OSA or for CPAP-intolerant patients; a formal diagnosis guides the right treatment path." },
    ],
    closingQuestion: {
      heading: "Is this right for me?",
      body: "Best suited for mild-to-moderate OSA or for CPAP-intolerant patients; a formal diagnosis guides the right treatment path.",
    },
  },
];
