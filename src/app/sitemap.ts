import { MetadataRoute } from "next";
import { doctors } from "@/data/doctors";
import { servicesContent } from "@/data/servicesContent";
import { blogPosts, hasPosts } from "@/data/blogPosts";
import { isBlogVisible } from "@/lib/blogVisibility";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = "https://www.suresmileclinic.com";

  const sitemapEntries: MetadataRoute.Sitemap = [
    {
      url: baseUrl,
      lastModified: new Date(),
      changeFrequency: "weekly",
      priority: 1,
    },
    {
      url: `${baseUrl}/about`,
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `${baseUrl}/services`,
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 0.8,
    },
    ...doctors.map((doctor) => ({
      url: `${baseUrl}/doctors/${doctor.slug}`,
      lastModified: new Date(),
      changeFrequency: "monthly" as const,
      priority: 0.7,
    })),
    ...servicesContent.map((service) => ({
      url: `${baseUrl}/services/${service.slug}`,
      lastModified: new Date(),
      changeFrequency: "monthly" as const,
      priority: 0.8,
    })),
  ];

  if (isBlogVisible()) {
    sitemapEntries.push({
      url: `${baseUrl}/blog`,
      lastModified: new Date(),
      changeFrequency: "weekly",
      priority: 0.8,
    });
    sitemapEntries.push(
      ...blogPosts.map((post) => ({
        url: `${baseUrl}/blog/${post.slug}`,
        lastModified: new Date(post.updatedAt),
        changeFrequency: "weekly" as const,
        priority: 0.7,
      }))
    );
  }

  return sitemapEntries;
}
