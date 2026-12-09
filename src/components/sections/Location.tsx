import { MapPin, MessageCircle, Phone } from "lucide-react";
import Container from "@/components/ui/Container";
import { SITE_CONFIG } from "@/constants/site";

export default function Location() {
  return (
    <section
      id="location"
      aria-labelledby="location-heading"
      className="py-16 lg:py-section-padding-v-desktop px-margin-mobile lg:px-margin-desktop bg-surface-off-white"
    >
      <Container>
        <div className="mb-8 lg:mb-12">
          <div className="flex items-center gap-2 mb-3 lg:mb-4">
            <span className="w-6 h-[2px] bg-primary" />
            <span className="font-nav-link text-[13px] lg:text-[28px] font-bold text-primary uppercase tracking-[0.14em]">
              Find Us
            </span>
          </div>
          <h2
            id="location-heading"
            className="font-display-hero text-[32px] sm:text-[42px] lg:text-[64px] leading-[1.15] lg:leading-[1.1] text-deep-neutral"
          >
            Located in <em className="italic text-primary">Khar West</em>
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-start">
          <div className="rounded-2xl overflow-hidden h-[260px] sm:h-[340px] lg:h-[420px] border border-border-mid relative shadow-xl shadow-pink-tint/30">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3769.8476!2d72.8321!3d19.0760!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3be7c89f5f5f5f5f%3A0x5f5f5f5f5f5f5f5f!2sSai%20Sangeet%20Building%2C%20Linking%20Rd%2C%20Khar%20West%2C%20Mumbai%2C%20Maharashtra%20400052!5e0!3m2!1sen!2sin!4v1234567890"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Sure Smile Dental Clinic Location"
            />
          </div>

          <div className="flex flex-col">
            <div className="pb-5 lg:pb-6 border-b border-border-mid">
              <p className="font-nav-link text-[12px] lg:text-[14px] font-bold text-primary mb-2 uppercase tracking-[0.1em]">
                Address
              </p>
              <p className="font-body-lg text-base lg:text-lg text-on-background">
                {SITE_CONFIG.address}
              </p>
            </div>

            <div className="py-5 lg:py-6 border-b border-border-mid">
              <p className="font-nav-link text-[12px] lg:text-[14px] font-bold text-primary mb-2 uppercase tracking-[0.1em]">
                Phone &amp; WhatsApp
              </p>
              <p className="font-body-lg text-base lg:text-lg text-on-background">
                {SITE_CONFIG.phone}
              </p>
            </div>

            <div className="py-5 lg:py-6 border-b border-border-mid">
              <p className="font-nav-link text-[12px] lg:text-[14px] font-bold text-primary mb-3 lg:mb-4 uppercase tracking-[0.1em]">
                Clinic Hours
              </p>
              <div className="flex justify-between items-baseline mb-2">
                <span className="font-body-lg text-sm lg:text-lg text-on-background font-medium">
                  Monday – Saturday
                </span>
                <div className="text-right text-on-surface-variant text-xs lg:text-base">
                  <div>10:00 AM – 1:30 PM</div>
                  <div>4:30 PM – 8:00 PM</div>
                </div>
              </div>
              <div className="flex justify-between items-baseline">
                <span className="font-body-lg text-sm lg:text-lg text-on-background font-medium">
                  Sunday
                </span>
                <span className="text-primary text-xs lg:text-base">Closed</span>
              </div>
            </div>

            <div className="flex flex-col gap-3 pt-5 lg:pt-6">
              <a
                href={`https://wa.me/${SITE_CONFIG.whatsapp}`}
                className="bg-success-green text-white px-6 py-3.5 lg:px-8 lg:py-4 rounded-full font-nav-link text-base lg:text-lg flex items-center justify-center gap-2 hover:bg-opacity-90 transition-opacity shadow-lg shadow-success-green/20"
              >
                <MessageCircle size={17} /> Book via WhatsApp
              </a>
              <a
                href={`tel:${SITE_CONFIG.phone}`}
                className="bg-surface-gray-light text-on-background px-6 py-3.5 lg:px-8 lg:py-4 rounded-full font-nav-link text-base lg:text-lg flex items-center justify-center gap-2 hover:bg-pink-tint hover:text-primary transition-colors"
              >
                <Phone size={17} /> Call {SITE_CONFIG.phoneDisplay}
              </a>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}