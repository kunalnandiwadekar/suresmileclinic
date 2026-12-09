import { doctors } from "@/data/doctors";
import { SITE_CONFIG } from "@/constants/site";

export default function DoctorsStructuredData() {
  const schema = {
    "@context": "https://schema.org",
    "@graph": doctors.map((doctor) => ({
      "@type": "Person",
      "name": doctor.name,
      "jobTitle": doctor.experience.split(" · ")[1] || doctor.experience,
      "worksFor": {
        "@type": "Dentist",
        "name": SITE_CONFIG.name,
        "url": "https://www.suresmileclinic.com"
      },
      "hasCredential": doctor.qualification.split(", ").map((cred) => ({
        "@type": "EducationalOccupationalCredential",
        "credentialCategory": cred.split(" – ")[0],
        "educationalLevel": cred.includes(" – ") ? cred.split(" – ")[1] : cred
      })),
      "medicalSpecialty": doctor.tags,
      "description": doctor.bio
    }))
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
}
