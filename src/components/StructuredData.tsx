import { SITE_CONFIG } from "@/constants/site";

export default function StructuredData() {
  const schema = {
    "@context": "https://schema.org",
    "@type": "Dentist",
    "name": SITE_CONFIG.name,
    "alternateName": SITE_CONFIG.shortName,
    "image": "https://www.suresmileclinic.com/images/logo/SuresmileFooterLogo.webp",
    "url": "https://www.suresmileclinic.com",
    "telephone": SITE_CONFIG.phone,
    "address": {
      "@type": "PostalAddress",
      "streetAddress": SITE_CONFIG.address,
      "addressLocality": SITE_CONFIG.city,
      "addressRegion": SITE_CONFIG.state,
      "postalCode": "400052",
      "addressCountry": "IN"
    },
    "geo": {
      "@type": "GeoCoordinates",
      "latitude": 19.07075420995928,
      "longitude": 72.83358011349297
    },
    "openingHoursSpecification": [
      {
        "@type": "OpeningHoursSpecification",
        "dayOfWeek": ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
        "opens": "10:00",
        "closes": "13:30"
      },
      {
        "@type": "OpeningHoursSpecification",
        "dayOfWeek": ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
        "opens": "16:30",
        "closes": "20:00"
      }
    ],
    "medicalSpecialty": ["Dentistry", "Orthodontics"],
    "availableService": [
      { "@type": "MedicalProcedure", "name": "Cosmetic Smile Design" },
      { "@type": "MedicalProcedure", "name": "Dental Implants" },
      { "@type": "MedicalProcedure", "name": "Braces & Aligners" },
      { "@type": "MedicalProcedure", "name": "24-Hour Crowns" },
      { "@type": "MedicalProcedure", "name": "TMJ Disorder Treatment" },
      { "@type": "MedicalProcedure", "name": "Gum Care" },
      { "@type": "MedicalProcedure", "name": "Root Canal Treatment" },
      { "@type": "MedicalProcedure", "name": "Laser Dentistry" },
      { "@type": "MedicalProcedure", "name": "General Dentistry" }
    ],
    "sameAs": [
      "https://wa.me/917900029367",
      "https://www.instagram.com/suresmileclinic/",
      "https://www.practo.com/mumbai/clinic/sure-smile-clinic-khar-west",
      "https://www.justdial.com/Mumbai/Sure-Smile-Dental-Clinic-Orthodontic-Centre-Near-Khatwari-Darbar-And-Behind-Spykar-Showroom-Khar-West/022PXX22-XX22-141225122920-Z3Y8_BZDET",
      "https://www.google.com/search?kgmid=/g/11x9p0xqz"
    ]
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
}
