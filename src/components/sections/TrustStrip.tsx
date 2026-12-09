import { BadgeCheck, FlaskConical, Clock, Users } from "lucide-react";
import Container from "@/components/ui/Container";

const items = [
  { icon: BadgeCheck, bold: "23+ Years", rest: "Experience" },
  { icon: FlaskConical, bold: "Digital Dentistry", rest: "Specialists" },
  { icon: Clock, bold: "24-Hour", rest: "Crown Installations" },
  { icon: Users, bold: "10+", rest: "In-house Professionals" },
];

export default function TrustStrip() {
  return (
    <section className="bg-inverse-surface py-5 px-margin-desktop">
      <Container className="flex flex-wrap justify-center md:justify-between items-center gap-6">
        {items.map(({ icon: Icon, bold, rest }) => (
          <div
            key={bold + rest}
            className="flex items-center gap-2 text-[20px] text-white/80"
          >
            <Icon className="text-primary-fixed-dim" size={20} />
            <span>
              <strong className="text-tertiary-fixed-dim font-medium">
                {bold}
              </strong>{" "}
              {rest}
            </span>
          </div>
        ))}
      </Container>
    </section>
  );
}