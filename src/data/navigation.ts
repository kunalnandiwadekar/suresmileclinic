import { NavigationItem } from "@/types/navigation";

export const navigation: NavigationItem[] = [
  {
    id: "about",
    title: "About",
    href: "/about",
  },
  {
    id: "services",
    title: "Services",
    href: "/services",
  },
  {
    id: "doctors",
    title: "Doctors",
    href: "/doctors",
  },
  {
    id: "blog",
    title: "Blog",
    href: "/blog",
    showWhenHasPosts: true,
  },
  {
    id: "technology",
    title: "Technology",
    href: "#technology",
  },
  {
    id: "location",
    title: "Location",
    href: "#location",
  },
  {
    id: "contact",
    title: "Contact",
    href: "#contact",
  },
];
