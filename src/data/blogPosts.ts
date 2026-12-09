import { isBlogVisible } from '@/lib/blogVisibility';

export type BlogPost = {
  slug: string;
  title: string;
  description: string;
  publishedAt: string; // ISO date string
  updatedAt: string; // ISO date string
  author: string; // Doctor name from doctors.ts
  reviewedBy: string; // Doctor name from doctors.ts
  category: string;
  relatedServiceSlugs: string[];
  coverImage?: string; // Path to cover image
  coverAlt?: string; // Alt text for cover image
  steps?: { title: string; text: string }[]; // Optional steps for "How do you decide" section
  content: {
    heading: string;
    body: string;
    image?: {
      src: string;
      alt: string;
      caption?: string;
    };
  }[];
};

export const blogPosts: BlogPost[] = [
  {
    slug: "dental-implant-cost-mumbai",
    title: "Dental Implant Cost in Mumbai: What You Actually Pay For",
    description: "What affects the cost of a dental implant in Mumbai, what the price usually includes, and the questions to ask your dentist before you decide.",
    publishedAt: "2026-10-18T00:00:00Z",
    updatedAt: "2026-10-18T00:00:00Z",
    author: "Dr. Vishal Dhanjani",
    reviewedBy: "Dr. Vishal Dhanjani",
    category: "Dental Implants",
    relatedServiceSlugs: ["implants"],
    coverImage: "/images/blog/dental-implant-cost-mumbai.webp",
    coverAlt: "Dental implant illustration showing titanium post and crown",
    content: [
      {
        heading: "What affects the cost",
        body: "The implant brand and where it is made. Well-documented international systems usually cost more than basic ones.\n\nThe crown material (metal-ceramic, zirconia, or all-ceramic).\n\nWhether you need extra work first, such as a bone graft, sinus lift, or treating gum disease.\n\nScans and planning. A 3D scan (CBCT) helps place the implant safely.\n\nThe number of teeth being replaced and the type of restoration (single tooth, bridge, or full arch).\n\nThe dentist's training and experience with implant surgery.",
      },
      {
        heading: "Why do quotes differ?",
        body: "Quotes for a single-tooth implant can differ widely between clinics, depending on the implant system, the crown, and any extra procedures. A reliable figure is only possible after a clinical examination and scan.",
      },
      {
        heading: "What should the quote include?",
        body: "Ask whether the price covers: the implant post, the abutment, the crown, the scan and planning, follow-up visits, and any warranty. Ask for an itemised quote so you can see exactly what is and is not covered.",
      },
      {
        heading: "How long does treatment take?",
        body: "After the implant is placed, the bone usually needs a few months to bond with it before the final crown is fitted. Some cases allow faster timelines, but your dentist will decide this after assessing your bone and gums.",
      },
      {
        heading: "Is an implant right for everyone?",
        body: "Not always. Good gum health and enough bone are important. Smoking, uncontrolled diabetes, and some medical conditions can affect healing. A consultation and scan show whether an implant is suitable, or whether a bridge or denture is a better option.",
      },
      {
        heading: "Questions to ask before you decide",
        body: "Which implant brand will be used and what is the warranty?\n\nIs the crown included in the price?\n\nWill I need a bone graft or sinus lift, and what will that add?\n\nWho will perform the surgery, and how many implants have they placed?\n\nWhat follow-up care is included?",
      },
    ],
  },
  {
    slug: "braces-vs-clear-aligners",
    title: "Braces vs Clear Aligners: Which Is Right for You?",
    description: "How metal braces, ceramic braces and clear aligners differ in comfort, visibility, treatment and care, and how your dentist decides which suits you.",
    publishedAt: "2026-10-22T00:00:00Z",
    updatedAt: "2026-10-22T00:00:00Z",
    author: "Dr. Vishal Dhanjani",
    reviewedBy: "Dr. Vishal Dhanjani",
    category: "Orthodontics",
    relatedServiceSlugs: ["aligners"],
    coverImage: "/images/blog/braces-vs-clear-aligners.webp",
    coverAlt: "Comparison of metal braces and clear aligner trays",
    steps: [
      { title: "Examination", text: "Your teeth and bite are examined." },
      { title: "Scans or X-rays", text: "Scans or X-rays help explain which option suits your case." },
      { title: "Plan and cost", text: "Treatment time and cost are confirmed at consultation." },
    ],
    content: [
      {
        heading: "How braces work",
        body: "Brackets are fixed to the teeth and joined by a wire that your orthodontist adjusts at regular visits. Metal braces are the most common; ceramic braces blend with tooth colour. They are worn all the time and are suitable for a wide range of problems, including complex bite issues.",
      },
      {
        heading: "How clear aligners work",
        body: "Clear aligners are a series of removable, transparent trays made for your teeth. You change to a new tray every one to two weeks. They are less visible and can be taken out for eating and brushing.",
      },
      {
        heading: "Key differences",
        body: "Visibility: aligners are much less noticeable than metal braces.\n\nEating: aligners come out for meals; braces stay on, so some foods must be avoided.\n\nCleaning: aligners are removed to brush and floss normally; braces need extra care around brackets.\n\nDiscipline: aligners work only if worn about 20 to 22 hours a day; braces cannot be forgotten.\n\nComplexity: some severe cases are better treated with braces, though aligners can handle many mild to moderate cases.\n\nVisits: braces need regular adjustment appointments; aligner reviews depend on the plan.",
      },
      {
        heading: "How do you decide?",
        body: "Your orthodontist will examine your teeth and bite, take scans or X-rays, and explain which option is suitable for your case and what outcome is planned. Treatment time and cost depend on your case and are confirmed at consultation.",
      },
      {
        heading: "Questions to ask",
        body: "Can my case be treated with aligners, or do I need braces?\n\nHow long will treatment take?\n\nWhat does the quote include, and what happens if I need extra trays or adjustments?\n\nWhat retainers will I need afterwards?",
      },
    ],
  },
  {
    slug: "is-root-canal-painful",
    title: "Is a Root Canal Painful? What to Expect",
    description: "What a root canal feels like today, why it is done, how long recovery takes, and when to see a dentist.",
    publishedAt: "2026-10-22T00:00:00Z",
    updatedAt: "2026-10-22T00:00:00Z",
    author: "Dr. Vishal Dhanjani",
    reviewedBy: "Dr. Vishal Dhanjani",
    category: "Root Canal",
    relatedServiceSlugs: ["root-canal"],
    coverImage: "/images/blog/is-root-canal-painful.webp",
    coverAlt: "Dental tools for root canal treatment",
    content: [
      {
        heading: "Why a root canal is needed",
        body: "When the soft tissue inside a tooth (the pulp) becomes infected or inflamed, usually from deep decay, a crack, or an injury, the tooth can ache badly and an abscess may form. A root canal removes the damaged pulp, cleans the inside of the tooth, and seals it.",
      },
      {
        heading: "Does it hurt during treatment?",
        body: "The area is numbed with local anaesthetic. Many patients feel pressure rather than sharp pain, though experiences vary. If you feel any discomfort during the procedure, tell your dentist so the numbing can be topped up. Sometimes an infected tooth is harder to numb, and your dentist will manage that.",
      },
      {
        heading: "What about afterwards?",
        body: "Mild soreness or tenderness for a few days is common and is usually controlled with the pain relief your dentist advises. Severe or worsening pain, swelling, or fever should be reported to your dentist promptly.",
      },
      {
        heading: "How many visits does it take?",
        body: "Some teeth can be treated in one visit and others need two or more, depending on the infection and the tooth's anatomy. The tooth often needs a crown afterwards to protect it, especially back teeth.",
      },
      {
        heading: "Signs you should not wait",
        body: "Toothache that wakes you at night\n\nLingering pain with hot or cold\n\nSwelling or a pimple-like bump on the gum\n\nPain when biting",
      },
      {
        heading: "If you have these symptoms",
        body: "See a dentist for an examination.",
      },
    ],
  },
  {
    slug: "how-often-visit-dentist",
    title: "How Often Should You Visit the Dentist?",
    description: "How often to have a dental check-up and cleaning, who needs to go more often, and what happens at a routine visit.",
    publishedAt: "2026-10-22T00:00:00Z",
    updatedAt: "2026-10-22T00:00:00Z",
    author: "Dr. Vishal Dhanjani",
    reviewedBy: "Dr. Vishal Dhanjani",
    category: "General Dentistry",
    relatedServiceSlugs: ["general-dentistry"],
    coverImage: "/images/blog/how-often-visit-dentist.webp",
    coverAlt: "Dental examination with patient in chair",
    content: [
      {
        heading: "The usual advice",
        body: "For many adults, a check-up and professional cleaning every six months helps catch cavities and gum problems early, when they are easier to treat.",
      },
      {
        heading: "Who may need to visit more often",
        body: "People with gum disease or a history of it\n\nThose who get cavities frequently\n\nSmokers and tobacco users\n\nPeople with diabetes\n\nPatients with braces, aligners or implants\n\nPregnant women, as gum changes are common",
      },
      {
        heading: "Who may need fewer visits",
        body: "People with consistently healthy teeth and gums may be advised longer gaps. Your dentist will tell you what suits you.",
      },
      {
        heading: "What happens at a routine visit",
        body: "A check of teeth, gums and soft tissues\n\nX-rays when needed\n\nProfessional cleaning to remove plaque and tartar\n\nAdvice on brushing, flossing and diet",
      },
      {
        heading: "Do not wait for pain",
        body: "Cavities and gum disease often cause no pain at first. Regular visits can find problems early, before they need more complex treatment.",
      },
      {
        heading: "Between visits",
        body: "Brush twice a day with fluoride toothpaste, clean between your teeth daily, and limit sugary snacks and drinks.",
      },
    ],
  },
  {
    slug: "how-to-choose-dentist-khar-west",
    title: "How to Choose a Dentist in Khar West, Mumbai",
    description: "What to check before you pick a dental clinic in Khar West, from credentials to hygiene to how treatment is explained.",
    publishedAt: "2026-11-30T00:00:00Z",
    updatedAt: "2026-11-30T00:00:00Z",
    author: "Dr. Vishal Dhanjani",
    reviewedBy: "Dr. Vishal Dhanjani",
    category: "General Dentistry",
    relatedServiceSlugs: ["general-dentistry"],
    coverImage: "/images/blog/how-to-choose-dentist-khar-west.webp",
    coverAlt: "Dental clinic interior with modern equipment",
    content: [
      {
        heading: "Why the choice matters",
        body: "A dentist is a long-term relationship. Check-ups, fillings and larger treatments are easier when you trust the person treating you.",
      },
      {
        heading: "Start with credentials",
        body: "Look for the dentist's degree and qualifications. A good clinic shows these openly on its website and in the clinic.",
      },
      {
        heading: "Check how they explain things",
        body: "You should leave a consultation knowing what is wrong, what the options are, and what each option involves. If the plan is unclear, ask again.",
      },
      {
        heading: "Look at hygiene",
        body: "Sterilised instruments, single-use items and a clean treatment area are basic expectations. You can see most of this during your first visit.",
      },
      {
        heading: "Consider location and timing",
        body: "A clinic close to home or work is easier to return to. For treatments with several visits, such as braces, this matters even more.",
      },
      {
        heading: "Key differences: general dentist vs specialist",
        body: "General dentist: Handles check-ups, cleaning, fillings and routine care.\n\nOrthodontist: Specialises in braces, aligners and bite correction.\n\nEndodontist or implant specialist: Focuses on root canals or implants, often for complex cases.",
      },
      {
        heading: "Questions to ask before you book",
        body: "What are the dentist's qualifications and areas of focus?\n\nWhat will the treatment involve, step by step?\n\nHow many visits will I need?\n\nWhat happens if I have discomfort after treatment?\n\nHow is the cost explained before we begin?",
      },
    ],
  },
  {
    slug: "braces-cost-mumbai",
    title: "What Decides the Cost of Braces in Mumbai",
    description: "The factors behind braces pricing in Mumbai, and what to ask so there are no surprises.",
    publishedAt: "2026-11-30T00:00:00Z",
    updatedAt: "2026-11-30T00:00:00Z",
    author: "Dr. Vishal Dhanjani",
    reviewedBy: "Dr. Vishal Dhanjani",
    category: "Orthodontics",
    relatedServiceSlugs: ["aligners"],
    coverImage: "/images/blog/braces-cost-mumbai.webp",
    coverAlt: "Orthodontic braces on teeth model",
    content: [
      {
        heading: "No single price",
        body: "Braces cost varies because every mouth is different. Anyone quoting one fixed price without examining you is guessing.",
      },
      {
        heading: "Type of braces",
        body: "Metal, ceramic and clear aligners are priced differently because materials and lab work differ.",
      },
      {
        heading: "Complexity of your case",
        body: "Mild crowding takes less time than a significant bite problem. More complex cases need more adjustments.",
      },
      {
        heading: "Treatment length",
        body: "Longer treatment means more visits. Treatment visits start from ₹4,000; consultation ₹500.",
      },
      {
        heading: "What is included",
        body: "Ask whether scans, X-rays, retainers and follow-up visits are in the quote or charged separately.",
      },
      {
        heading: "Key differences: metal vs ceramic vs aligners",
        body: "Metal braces: Strong and widely used, most visible.\n\nCeramic braces: Tooth-coloured brackets, less noticeable, need careful cleaning.\n\nClear aligners: Removable and discreet, depend on wearing them as advised.",
      },
      {
        heading: "Questions to ask about cost",
        body: "What exactly is included in the quote?\n\nAre retainers and X-rays extra?\n\nWhat if the treatment takes longer than planned?\n\nCan the cost be explained in writing?",
      },
    ],
  },
  {
    slug: "teeth-whitening-guide",
    title: "Teeth Whitening: What to Know Before You Start",
    description: "How teeth whitening works, who it suits, and how clinic whitening differs from at-home products.",
    publishedAt: "2026-11-30T00:00:00Z",
    updatedAt: "2026-11-30T00:00:00Z",
    author: "Dr. Vishal Dhanjani",
    reviewedBy: "Dr. Vishal Dhanjani",
    category: "Cosmetic Dentistry",
    relatedServiceSlugs: ["cosmetic"],
    coverImage: "/images/blog/teeth-whitening-guide.webp",
    coverAlt: "Bright white smile showing teeth whitening results",
    content: [
      {
        heading: "What whitening does",
        body: "Whitening lightens stains on the tooth surface. It does not change the colour of crowns, veneers or fillings.",
      },
      {
        heading: "Who it suits",
        body: "Healthy teeth and gums respond best. Cavities or gum problems should be treated first.",
      },
      {
        heading: "Common reasons for stains",
        body: "Tea, coffee, tobacco and ageing all darken teeth over time.",
      },
      {
        heading: "Sensitivity",
        body: "Some people feel temporary sensitivity during or after whitening. Tell your dentist if you have sensitive teeth.",
      },
      {
        heading: "Results vary",
        body: "Results depend on the starting shade, the cause of staining and your habits afterwards.",
      },
      {
        heading: "Key differences: clinic vs at-home whitening",
        body: "Clinic whitening: Supervised, gums protected, shade checked by the dentist.\n\nStore-bought kits: Convenient, less controlled, more chance of uneven results.\n\nWhitening toothpaste: Removes surface stains only, no real lightening.",
      },
      {
        heading: "Questions to ask before whitening",
        body: "Are my teeth and gums healthy enough?\n\nWill my existing crowns or fillings match?\n\nHow long do results usually last?\n\nWhat can I do about sensitivity?",
      },
    ],
  },
  {
    slug: "24-hour-dental-crowns",
    title: "24-Hour Dental Crowns: How They Work",
    description: "How same-day dental crowns are made with digital scanning, and what to expect.",
    publishedAt: "2026-11-30T00:00:00Z",
    updatedAt: "2026-11-30T00:00:00Z",
    author: "Dr. Vishal Dhanjani",
    reviewedBy: "Dr. Vishal Dhanjani",
    category: "Restorative Dentistry",
    relatedServiceSlugs: ["crowns"],
    coverImage: "/images/blog/24-hour-dental-crowns.webp",
    coverAlt: "Digital dental scanner for crown impressions",
    content: [
      {
        heading: "What a crown is",
        body: "A crown is a cap that covers a damaged tooth to restore its shape and strength.",
      },
      {
        heading: "Why a tooth needs one",
        body: "Large fillings, root canal treated teeth and cracked teeth are the most common reasons.",
      },
      {
        heading: "How digital crowns are made",
        body: "A digital scan replaces messy moulds. The crown is designed on a computer and made to fit your tooth closely.",
      },
      {
        heading: "The timeline",
        body: "At Sure Smile, crowns can be ready in 24 hours in suitable cases. Your dentist will confirm this at the examination.",
      },
      {
        heading: "Aftercare",
        body: "Avoid very hard or sticky food for the first few days, and keep brushing and flossing as normal.",
      },
      {
        heading: "Key differences: digital vs traditional crowns",
        body: "Digital: Scanned impression, no moulds, shorter wait.\n\nTraditional: Mould impression, temporary crown, usually two visits.\n\nBoth: Need a healthy tooth structure and good gum care.",
      },
      {
        heading: "Questions to ask before getting a crown",
        body: "Is a crown the best option for my tooth?\n\nWhat material will be used?\n\nHow long should it last with good care?\n\nWhat should I do if it feels uncomfortable?",
      },
    ],
  },
];

export function getPostBySlug(slug: string): BlogPost | undefined {
  return blogPosts.find((post) => post.slug === slug);
}

export function getAllPosts(): BlogPost[] {
  return [...blogPosts].sort(
    (a, b) => new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime()
  );
}

export function getPostsByServiceSlug(serviceSlug: string): BlogPost[] {
  return getAllPosts().filter((post) =>
    post.relatedServiceSlugs.includes(serviceSlug)
  );
}

export function hasPosts(): boolean {
  return isBlogVisible() && blogPosts.length > 0;
}

export const HAS_POSTS = hasPosts();

export function getReadingTime(post: BlogPost): string {
  const wordCount = post.content.reduce((acc, section) => {
    return acc + section.body.split(/\s+/).length;
  }, 0);
  const minutes = Math.ceil(wordCount / 200);
  return `${minutes} min read`;
}

export function getCategoryIcon(category: string): string {
  const iconMap: Record<string, string> = {
    "Dental Implants": "Tooth",
    "Orthodontics": "Smile",
    "Root Canal": "Activity",
    "General Dentistry": "Heart",
    "Cosmetic Dentistry": "Sparkles",
    "Restorative Dentistry": "Shield",
  };
  return iconMap[category] || "FileText";
}
