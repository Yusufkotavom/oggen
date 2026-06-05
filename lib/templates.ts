export type TemplateFieldType = "text" | "textarea" | "select";

export type TemplateField = {
  key: string;
  label: string;
  type?: TemplateFieldType;
  placeholder?: string;
  options?: string[];
};

export type TemplateDefinition = {
  id: string;
  name: string;
  description: string;
  path: string;
  fields: TemplateField[];
  defaults: Record<string, string>;
};

export const templateRegistry: TemplateDefinition[] = [
  {
    id: "default",
    name: "Default",
    description: "Brand card with title, subtitle, site, and theme.",
    path: "/api/og/default",
    fields: [
      { key: "title", label: "Title", placeholder: "My Awesome Project" },
      { key: "subtitle", label: "Subtitle", type: "textarea", placeholder: "Built with Next.js" },
      { key: "site", label: "Site", placeholder: "example.com" },
      { key: "theme", label: "Theme", type: "select", options: ["dark", "light"] },
      { key: "accent", label: "Accent", placeholder: "#0ea5e9" },
    ],
    defaults: {
      title: "My Awesome Project",
      subtitle: "Built with Next.js",
      site: "example.com",
      theme: "dark",
      accent: "#0ea5e9",
    },
  },
  {
    id: "blog",
    name: "Blog Post",
    description: "Editorial layout for article cards.",
    path: "/api/og/blog",
    fields: [
      { key: "title", label: "Title", type: "textarea", placeholder: "How to Build OGP Images" },
      { key: "author", label: "Author", placeholder: "John Doe" },
      { key: "date", label: "Date", placeholder: "2026-03-14" },
      { key: "category", label: "Category", placeholder: "Tutorial" },
      { key: "readTime", label: "Read time", placeholder: "5 min read" },
      { key: "accent", label: "Accent", placeholder: "#0ea5e9" },
    ],
    defaults: {
      title: "How to Build OGP Images",
      author: "John Doe",
      date: "2026-03-14",
      category: "Tutorial",
      readTime: "5 min read",
      accent: "#0ea5e9",
    },
  },
  {
    id: "social",
    name: "Social",
    description: "Bold gradient card for launches and promos.",
    path: "/api/og/social",
    fields: [
      { key: "title", label: "Title", placeholder: "Launch Day" },
      { key: "description", label: "Description", type: "textarea", placeholder: "We're live! Check it out." },
      { key: "emoji", label: "Emoji", placeholder: "🚀" },
      { key: "gradient", label: "Gradient", type: "select", options: ["blue", "green", "orange", "dark"] },
    ],
    defaults: {
      title: "Launch Day",
      description: "We're live! Check it out.",
      emoji: "🚀",
      gradient: "blue",
    },
  },
  {
    id: "product",
    name: "Product",
    description: "Feature card with CTA and badge.",
    path: "/api/og/product",
    fields: [
      { key: "title", label: "Title", placeholder: "OG Gen for Teams" },
      { key: "description", label: "Description", type: "textarea", placeholder: "Generate branded OG images from one API." },
      { key: "badge", label: "Badge", placeholder: "New" },
      { key: "cta", label: "CTA", placeholder: "Start now" },
      { key: "theme", label: "Theme", type: "select", options: ["dark", "light"] },
    ],
    defaults: {
      title: "OG Gen for Teams",
      description: "Generate branded OG images from one API.",
      badge: "New",
      cta: "Start now",
      theme: "dark",
    },
  },
  {
    id: "sanity-clean",
    name: "Sanity Clean",
    description: "Split Kotacom-style card inspired by sanity-clean.",
    path: "/api/og/sanity-clean",
    fields: [
      { key: "title", label: "Title", type: "textarea", placeholder: "Jasa Website & Software Custom" },
      { key: "description", label: "Description", type: "textarea", placeholder: "Solusi digital profesional untuk bisnis modern." },
      { key: "brand", label: "Brand", placeholder: "kotacom" },
      { key: "cta", label: "CTA", placeholder: "WA 085799520350 · kotacom.id" },
      { key: "badge", label: "Badge", placeholder: "website" },
      { key: "image", label: "Image URL", placeholder: "https://..." },
    ],
    defaults: {
      title: "Jasa Website & Software Custom",
      description: "Solusi digital profesional untuk bisnis modern.",
      brand: "kotacom",
      cta: "WA 085799520350 · kotacom.id",
      badge: "website",
      image: "https://cdn.sanity.io/images/b017f7tl/production/adbb1e64ffa7b2b719d8c705aff151901082526e-1024x1024.jpg?w=960&fm=webp&q=75&fit=crop",
    },
  },
];

export function getTemplateById(id: string) {
  return templateRegistry.find((template) => template.id === id);
}
