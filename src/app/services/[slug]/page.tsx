import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { CheckCircle, ArrowRight, ArrowLeft } from "lucide-react";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import Container from "@/components/ui/Container";
import { SITE_CONFIG } from "@/constants/site";
import { servicesContent } from "@/data/servicesContent";
import { getPostsByServiceSlug, HAS_POSTS } from "@/data/blogPosts";
import ServiceFAQ from "@/components/ServiceFAQ";

export async function generateStaticParams() {
  return servicesContent.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const service = servicesContent.find((s) => s.slug === slug);
  if (!service) return {};

  return {
    title: service.metaTitle,
    description: service.metaDescription,
    alternates: {
      canonical: `https://www.suresmileclinic.com/services/${slug}`,
    },
    openGraph: {
      title: `${service.metaTitle} | ${SITE_CONFIG.name}`,
      description: service.metaDescription,
      url: `https://www.suresmileclinic.com/services/${slug}`,
    },
  };
}

export default async function ServicePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const service = servicesContent.find((s) => s.slug === slug);
  if (!service) notFound();

  const relatedPosts = getPostsByServiceSlug(slug);

  const schema = {
    "@context": "https://schema.org",
    "@type": "MedicalProcedure",
    "name": service.name,
    "description": service.metaDescription,
    "provider": {
      "@type": "Dentist",
      "name": SITE_CONFIG.name,
      "url": "https://www.suresmileclinic.com",
    },
  };

  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    "itemListElement": [
      {
        "@type": "ListItem",
        "position": 1,
        "name": "Home",
        "item": "https://www.suresmileclinic.com",
      },
      {
        "@type": "ListItem",
        "position": 2,
        "name": "Services",
        "item": "https://www.suresmileclinic.com/services",
      },
      {
        "@type": "ListItem",
        "position": 3,
        "name": service.name,
        "item": `https://www.suresmileclinic.com/services/${slug}`,
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <Navbar showBlog={HAS_POSTS} />
      <main className="min-h-screen bg-surface">
        <section data-location="service" className="pt-32 pb-16 lg:pt-40 lg:pb-24 px-margin-mobile lg:px-margin-desktop bg-surface-off-white">
        <a
          href="/#services"
          className="inline-flex items-center gap-2 text-primary font-nav-link text-sm font-semibold uppercase tracking-[0.1em] hover:gap-3 transition-all duration-300 mb-6"
        >
          <ArrowLeft size={16} />
          Back to Services
        </a>
        <Container className="max-w-3xl">
          <div className="flex items-center gap-2 mb-4">
            <span className="w-6 h-[2px] bg-primary" />
            <span className="font-nav-link text-[13px] font-bold text-primary uppercase tracking-[0.14em]">
              {service.name}
            </span>
          </div>

          <h1 className="font-display-hero text-[32px] sm:text-[42px] lg:text-[56px] leading-[1.1] text-deep-neutral mb-6">
            {service.name} in{" "}
            <em className="italic text-primary">Khar West, Mumbai</em>
          </h1>

          <p className="font-body-lg text-base lg:text-lg text-on-surface-variant mb-10 leading-relaxed">
            {service.heroIntro}
          </p>

          {service.sections.length > 0 && (
            <div className="mb-12 space-y-6">
              {service.sections.map((s) => (
                <div
                  key={s.heading}
                  className="pb-6 border-b border-border-mid last:border-b-0"
                >
                  <h2 className="font-display-hero text-lg lg:text-xl text-deep-neutral mb-1.5">
                    {s.heading}
                  </h2>
                  <p className="text-on-surface-variant text-sm lg:text-base">
                    {s.body}
                  </p>
                </div>
              ))}
            </div>
          )}

          {service.listSection && (
            <div className="mb-12">
              <h2 className="font-display-hero text-2xl lg:text-3xl text-deep-neutral mb-5">
                {service.listSection.heading}
              </h2>
              <div className="space-y-3">
                {service.listSection.items.map((item) => (
                  <div key={item} className="flex items-start gap-3">
                    <CheckCircle
                      size={20}
                      className="text-primary flex-shrink-0 mt-0.5"
                    />
                    <span className="text-on-background text-base">
                      {item}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {service.processSection && (
            <div className="mb-12">
              <h2 className="font-display-hero text-2xl lg:text-3xl text-deep-neutral mb-6">
                {service.processSection.heading}
              </h2>
              <div className="space-y-6">
                {service.processSection.steps.map((p) => (
                  <div
                    key={p.step}
                    className="pb-6 border-b border-border-mid last:border-b-0"
                  >
                    <h3 className="font-display-hero text-lg text-deep-neutral mb-1.5">
                      {p.step}
                    </h3>
                    <p className="text-on-surface-variant text-sm lg:text-base">
                      {p.desc}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          )}

          <div className="mb-12">
            <h2 className="font-display-hero text-2xl lg:text-3xl text-deep-neutral mb-4">
              {service.closingQuestion.heading}
            </h2>
            <p className="text-on-surface-variant text-base leading-relaxed">
              {service.closingQuestion.body}
            </p>
          </div>

          {service.faqs && service.faqs.length > 0 && <ServiceFAQ faqs={service.faqs} />}

          {relatedPosts.length > 0 && (
            <div className="mb-12 pt-8 border-t border-border-mid">
              <h2 className="font-display-hero text-2xl lg:text-3xl text-deep-neutral mb-6">
                Related Articles
              </h2>
              <div className="grid gap-4">
                {relatedPosts.map((post) => (
                  <a
                    key={post.slug}
                    href={`/blog/${post.slug}`}
                    className="flex items-center justify-between p-4 bg-surface rounded-xl border border-outline-variant/25 hover:border-primary/50 transition-all hover:shadow-lg hover:shadow-primary/10"
                  >
                    <div>
                      <h3 className="font-display-hero text-lg text-deep-neutral mb-1">
                        {post.title}
                      </h3>
                      <p className="text-on-surface-variant text-sm">
                        {post.description}
                      </p>
                    </div>
                    <ArrowRight size={20} className="text-primary" />
                  </a>
                ))}
              </div>
            </div>
          )}

          <div className="bg-deep-neutral rounded-2xl p-8 lg:p-10 text-center">
            <h2 className="font-display-hero text-2xl lg:text-3xl text-white mb-3">
              Ready to book your visit?
            </h2>
            <p className="text-white/70 mb-6 text-sm lg:text-base">
              Get in touch to learn more about {service.name.toLowerCase()}.
            </p>
            <a
              href={`https://wa.me/${SITE_CONFIG.whatsapp}?text=Hi%20Sure%20Smile!%20I%27d%20like%20to%20know%20more%20about%20${encodeURIComponent(
                service.name
              )}.`}
              target="_blank"
              rel="noopener noreferrer"
              className="bg-primary text-on-primary px-8 py-4 rounded-full text-base font-medium inline-flex items-center gap-2 hover:bg-primary-container transition-all"
            >
              Book a Consultation <ArrowRight size={18} />
            </a>
          </div>
        </Container>
      </section>
      </main>
      <Footer />
    </>
  );
}
