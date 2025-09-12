import { defineCollection, defineContentConfig, z } from "@nuxt/content";

export default defineContentConfig({
  collections: {
    // Navigation links
    // ================
    navigation: defineCollection({
      type: "data",
      source: "navigation.yml",
      schema: z.object({
        title: z.string(),
        items: z.array(
          z.object({
            title: z.string(),
            to: z.string().url(),
            external: z.boolean().optional(),
            description: z.string().optional(),
            icon: z.string().optional(),
            items: z
              .array(
                z.object({
                  title: z.string(),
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
    // Navigation links
    // ================
    social: defineCollection({
      type: "data",
      source: "social.yml",
      schema: z.object({
        title: z.string(),
        items: z.array(
          z.object({
            title: z.string(),
            href: z.string().url(),
            icon: z.string().optional(),
          }),
        ),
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
      })
    })
  },
});
