import { defineCollection } from "astro:content";
import { file, glob } from "astro/loaders";
import { z } from "astro/zod";

const home = defineCollection({
  loader: glob({ base: "./src/content/home", pattern: "**/*.md" }),
  // daisyUI's text-rotate supports at most 6 items.
  schema: z.object({ roles: z.array(z.string()).min(1).max(6) }),
});

const jobs = defineCollection({
  loader: glob({ base: "./src/content/jobs", pattern: "**/*.md" }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    start_date: z.iso.date(),
    end_date: z.iso.date().optional(),
    order: z.number().int(),
    tag: z.object({
      label: z.string(),
      color: z.enum([
        "neutral",
        "primary",
        "secondary",
        "accent",
        "info",
        "success",
        "warning",
        "error",
      ]),
    }),
  }),
});

const projects = defineCollection({
  loader: glob({ base: "./src/content/projects", pattern: "**/*.md" }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      description: z.string(),
      image: image().optional(),
      link: z.url().optional(),
      code_link: z.url().optional(),
      tags: z.array(z.object({ label: z.string(), color: z.string() })).optional(),
      order: z.number().int(),
    }),
});

const legal = defineCollection({
  loader: glob({ base: "./src/content/legal", pattern: "**/*.mdx" }),
  schema: z.object({ title: z.string(), order: z.number().int() }),
});

const hexColor = z.string().regex(/^#[0-9a-f]{6}$/i);

const contactLinks = defineCollection({
  loader: file("./src/data/contact-links.json"),
  schema: z.object({
    id: z.string(),
    label: z.string(),
    url: z.url(),
    icon: z.string(),
    border: hexColor,
    background: hexColor,
    order: z.number().int(),
  }),
});

export const collections = { home, jobs, projects, legal, contactLinks };
