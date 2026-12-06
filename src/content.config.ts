import { defineCollection, z } from "astro:content";
import { glob } from "astro/loaders";

const projects = defineCollection({
  loader: glob({ pattern: "**/*.md", base: "./src/content/projects" }),
  schema: z.object({
    title: z.string(),
    kind: z.enum(["build", "guide-project", "retrospective"]),
    status: z.enum(["idea", "planned", "in-progress", "done"]),
    topics: z.array(z.string()).min(1),
    goal: z.string(),
    outcome: z.string().optional(),
    repo: z.string().optional(),
    featured: z.boolean().default(false),
  }),
});

const library = defineCollection({
  loader: glob({ pattern: "**/*.md", base: "./src/content/library" }),
  schema: z.object({
    title: z.string(),
    topics: z.array(z.string()).min(1),
  }),
});

const archive = defineCollection({
  loader: glob({ pattern: "**/*.md", base: "./src/content/archive" }),
  schema: z.object({
    title: z.string(),
    topics: z.array(z.string()).default([]),
  }),
});

export const collections = { projects, library, archive };