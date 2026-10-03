import { defineCollection, defineContentConfig, z } from "@nuxt/content";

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
      description: z.string().optional(),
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

const home = defineCollection({
  type: "data",
  source: "home.yml",
  schema: z.object({
    trusted_by: z.object({
      title: z.string(),
      items: z.array(z.object({
        name: z.string(),
        // A mask made by `node scripts/logo-mask.mjs`, relative to public/.
        logo: z.string(),
        // Width / height of the mask, printed by the same script.
        ratio: z.number().positive(),
        // Optical correction on top of the automatic sizing: below 1 for dense marks,
        // above 1 for lockups with fine type.
        scale: z.number().positive().optional(),
      })),
    }),
    projects: z.object({
      title: z.string(),
      description: z.string(),
      items: z.array(z.object({
        title: z.string(),
        place: z.string(),
        year: z.number().int(),
        by: z.string(),
        summary: z.string(),
        // Relative to app/assets/images. Run `npm run optimize:media` on the source first.
        image: z.string(),
        alt: z.string(),
        url: z.string().url(),
        credit: z.string().optional(),
      })),
    }),
    testimonials: z.object({
      title: z.string(),
      items: z.array(z.object({
        quote: z.string(),
        name: z.string(),
        organization: z.string(),
        // Relative to app/assets/images. Square crop, run through `npm run optimize:media`.
        portrait: z.string().optional(),
        url: z.string().url().optional(),
      })),
    }),
    sponsors: z.object({
      title: z.string(),
      description: z.string(),
      // Shown in every tier that has no sponsors yet, instead of placeholder logos.
      invitation_url: z.string().url(),
      tiers: z.array(z.object({
        name: z.string(),
        sponsors: z.array(z.object({
          name: z.string(),
          url: z.string().url().optional(),
          logo: z.string().optional(),
        })),
      })),
    }),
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
    docs: docs,
    shadow: shadow,
    navigation: navigation,
    social: social,
    branding: branding,
    association: association,
    home: home,
    packages: packages,
    news: news,
  },
});
