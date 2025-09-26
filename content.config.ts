import { defineCollection, defineContentConfig, z } from "@nuxt/content";

export default defineContentConfig({
  collections: {
    snippets: defineCollection({
      type: "page",
      source: "snippets/*.md",
    }),
    test: defineCollection({
      type: "page",
      source: "test.md",
    }),
    // Navigation links
    // ================
    navigation: defineCollection({
      type: "data",
      source: "navigation.yml",
      schema: z.object({
        title: z.string(),
        items: z.array(
          z.object({
            label: z.string(),
            to: z.string().url(),
            external: z.boolean().optional(),
            description: z.string().optional(),
            icon: z.string().optional(),
            children: z
              .array(
                z.object({
                  label: z.string(),
                  to: z.string().url(),
                  external: z.boolean().optional(),
                  description: z.string().optional(),
                  icon: z.string().optional(),
                }),
              )
              .optional(),
          }),
        ),
      }),
    }),
    // Social links
    // ============
    social: defineCollection({
      type: "data",
      source: "social.yml",
      schema: z.object({
        title: z.string(),
        items: z.array(
          z.object({
            label: z.string(),
            to: z.string().url(),
            icon: z.string().optional(),
          }),
        ),
      }),
    }),
    // Branding
    // ========
    branding: defineCollection({
      type: "data",
      source: "branding.yml",
      schema: z.object({
        title: z.string(),
        description: z.string(),
        logo: z.string().optional(),
        slogan: z.string().optional(),
        mission: z.string().optional(),
      }),
    }),
    // Framework : Packages
    // ====================
    corePackages: defineCollection({
      type: "data",
      source: "framework/packages/*.yml",
      schema: z.object({
        title: z.string(),
        description: z.string().optional(),
        image: z.string().optional(),
        status: z.string().optional(),
        version: z.string().optional(),
        repo: z.string().url().optional(),
        docs: z.string().url().optional(),
      }),
    }),
  },
});
