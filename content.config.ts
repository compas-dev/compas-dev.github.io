import { defineCollection, defineContentConfig, z } from "@nuxt/content";

const snippets = defineCollection({
  type: "page",
  source: "snippets/*.md",
});

const docs = defineCollection({
  type: "page",
  source: "docs/**/*.{md,yml}",
  schema: z.object({
    title: z.string(),
    description: z.string().optional(),
    headline: z.string().optional(),
  }),
});

const shadow = defineCollection({
  type: "page",
  source: "shadow/**/*.md",
  schema: z.object({
    title: z.string(),
    description: z.string().optional(),
    headline: z.string().optional(),
  }),
});

const navigation = defineCollection({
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
});

const social = defineCollection({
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
});

const branding = defineCollection({
  type: "data",
  source: "branding.yml",
  schema: z.object({
    title: z.string(),
    description: z.string(),
    logo: z.string().optional(),
    slogan: z.string().optional(),
    mission: z.string().optional(),
  }),
});

const association = defineCollection({
  type: "data",
  source: "association.yml",
  schema: z.object({
    title: z.string(),
    description: z.string(),
    headline: z.string().optional(),
    hero: z.object({
      title: z.string(),
      description: z.string(),
      links: z.array(z.object({
        label: z.string(),
        to: z.string(),
        color: z.string().optional(),
        size: z.string().optional(),
      })).optional(),
    }).optional(),
    mission: z.object({
      title: z.string(),
      items: z.array(z.string()),
    }).optional(),
    board: z.object({
      title: z.string(),
      description: z.string(),
      members: z.array(z.object({
        name: z.string(),
        role: z.string(),
        image: z.string().optional(),
      })),
    }).optional(),
    working_groups: z.object({
      title: z.string(),
      description: z.string(),
      groups: z.array(z.object({
        name: z.string(),
        description: z.string(),
        topics: z.array(z.string()).optional(),
        members: z.array(z.string()).optional(),
      })),
    }).optional(),
    institutions: z.object({
      title: z.string(),
      description: z.string(),
      founding: z.array(z.string()),
      regular: z.array(z.string()),
    }).optional(),
    members: z.object({
      title: z.string(),
      description: z.string(),
      founding: z.array(z.string()),
      regular: z.array(z.string()),
    }).optional(),
    membership: z.object({
      title: z.string(),
      description: z.string(),
      currency: z.string(),
      period: z.string(),
      tiers: z.array(z.object({
        name: z.string(),
        fee: z.number(),
        audience: z.string(),
        voting: z.boolean(),
        // Written to the MailerLite `member_type` number field on signup.
        code: z.number().int(),
        requires_organization: z.boolean().optional(),
      })),
      note: z.string().optional(),
    }).optional(),
    roster: z.object({
      title: z.string(),
      description: z.string(),
    }).optional(),
    signup: z.object({
      title: z.string(),
      description: z.string(),
    }).optional(),
  }),
});

const packages = defineCollection({
  type: "data",
  source: "packages/*.yml",
  schema: z.object({
    name: z.string(),
    description: z.string(),
    image: z.string().optional(),
    keywords: z.array(z.string()).optional(),
    repo: z.string(),
    org: z.string(),
    docs: z.string().url().optional(),
    tags: z.array(z.string()).optional(),
    category: z.string().optional(),
    type: z.enum(["framework", "extension"]),
    license: z.string().optional(),
    status: z.string().optional(),
    version: z.string().optional(),
  }),
});

const news = defineCollection({
  type: "page",
  // `_`-prefixed files are authoring templates, not posts.
  source: { include: "news/**/*.md", exclude: ["news/_*.md"] },
  schema: z.object({
    title: z.string(),
    description: z.string().optional(),
    date: z.string(),
    type: z.enum(["Release", "Event", "Announcement"]),
    image: z.string().optional(),
    author: z.string().optional(),
    featured: z.boolean().optional(),
    draft: z.boolean().optional(),
  }),
});

// ===========================================================================
// ===========================================================================
// Content Configuration
// ===========================================================================
// ===========================================================================

export default defineContentConfig({
  collections: {
    snippets: snippets,
    docs: docs,
    shadow: shadow,
    navigation: navigation,
    social: social,
    branding: branding,
    association: association,
    packages: packages,
    news: news,
  },
});
