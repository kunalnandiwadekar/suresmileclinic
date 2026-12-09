export const SITE_CONFIG = {
  name: "Sure Smile Dental Clinic and Orthodontic Centre",
  shortName: "Sure Smile",

  description:
    "Premium Dental & Orthodontic Care in Khar West, Mumbai.",

  url: "https://example.com",

  phone: "+917900029367",
  phoneDisplay: "+91 79000 29367",

  whatsapp: "917900029367",

  email: "",

  address: "6, Sai Sangeet, Ground Floor, 368 Linking Rd, Khar, Khar West, Mumbai, Maharashtra 400052",
  landmark: "Khatwari Darbar, behind Spykar Showroom",

  city: "Mumbai",

  state: "Maharashtra",

  country: "India",

  appointmentLabel: "Book Appointment",
};

export const DOCTOR_CREDENTIALS = {
  maitreyee: {
    name: "Dr. Maitreyee Dhanjani",
    qualification: "[QUALIFICATION]",
    regNo: "[REG_NO]",
  },
  vishal: {
    name: "Dr. Vishal Dhanjani",
    qualification: "MDS, Orthodontics & Dentofacial Orthopaedics",
    regNo: "[REG_NO]",
  },
};

export function hasRealCredentials(doctor: keyof typeof DOCTOR_CREDENTIALS): boolean {
  const creds = DOCTOR_CREDENTIALS[doctor];
  if (!creds) return false;
  if (!creds.qualification || !creds.regNo) return false;
  if (creds.qualification.includes("[") || creds.qualification.includes("]")) return false;
  if (creds.regNo.includes("[") || creds.regNo.includes("]")) return false;
  return true;
}
