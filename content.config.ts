import { defineCollection, defineContentConfig, z } from '@nuxt/content'

const createBaseSchema = () => z.object({
  title: z.string(),
  description: z.string()
})

const createButtonSchema = () => z.object({
  label: z.string(),
  icon: z.string().optional(),
  to: z.string().optional(),
  color: z.enum(['primary', 'neutral', 'success', 'warning', 'error', 'info']).optional(),
  size: z.enum(['xs', 'sm', 'md', 'lg', 'xl']).optional(),
  variant: z.enum(['solid', 'outline', 'subtle', 'soft', 'ghost', 'link']).optional(),
  target: z.enum(['_blank', '_self']).optional()
})

const createImageSchema = () => z.object({
  src: z.string().editor({ input: 'media' }),
  alt: z.string()
})

const createAuthorSchema = () => z.object({
  name: z.string(),
  description: z.string().optional(),
  username: z.string().optional(),
  twitter: z.string().optional(),
  to: z.string().optional(),
  avatar: createImageSchema().optional()
})

const createTestimonialSchema = () => z.object({
  quote: z.string(),
  author: createAuthorSchema()
})

export default defineContentConfig({
  collections: {
    index_en: defineCollection({
      type: 'page',
      source: 'en/index.yml',
      schema: z.object({
        role: z.string().optional(),
        hero: z.object({
          links: z.array(createButtonSchema()),
          images: z.array(createImageSchema())
        }),
        about: createBaseSchema(),
        education: createBaseSchema().extend({
          items: z.array(z.object({
            date: z.string(),
            title: z.string(),
            description: z.string(),
            icon: z.string(),
            institution: z.object({
              name: z.string(),
              url: z.string(),
              logo: z.string().editor({ input: 'icon' }),
              color: z.string(),
              rounded: z.boolean().optional()
            })
          }))
        }),
        experience: createBaseSchema().extend({
          items: z.array(z.object({
            date: z.string(),
            title: z.string(),
            description: z.string(),
            icon: z.string(),
            company: z.object({
              name: z.string(),
              url: z.string(),
              logo: z.string().editor({ input: 'icon' }),
              color: z.string(),
              rounded: z.boolean().optional()
            })
          }))
        }),
        video: createBaseSchema().extend({
          youtubeId: z.string(),
          image: createImageSchema()
        }),
        testimonials: z.array(createTestimonialSchema()),
        blog: createBaseSchema(),
        faq: createBaseSchema().extend({
          categories: z.array(
            z.object({
              title: z.string().nonempty(),
              questions: z.array(
                z.object({
                  label: z.string().nonempty(),
                  content: z.string().nonempty()
                })
              )
            }))
        })
      })
    }),
    index_es: defineCollection({
      type: 'page',
      source: 'es/index.yml',
      schema: z.object({
        role: z.string().optional(),
        hero: z.object({
          links: z.array(createButtonSchema()),
          images: z.array(createImageSchema())
        }),
        about: createBaseSchema(),
        experience: createBaseSchema().extend({
          items: z.array(z.object({
            date: z.string(),
            title: z.string(),
            description: z.string(),
            icon: z.string(),
            company: z.object({
              name: z.string(),
              url: z.string(),
              logo: z.string().editor({ input: 'icon' }),
              color: z.string(),
              rounded: z.boolean().optional()
            })
          }))
        }),
        education: createBaseSchema().extend({
          items: z.array(z.object({
            date: z.string(),
            title: z.string(),
            description: z.string(),
            icon: z.string(),
            institution: z.object({
              name: z.string(),
              url: z.string(),
              logo: z.string().editor({ input: 'icon' }),
              color: z.string(),
              rounded: z.boolean().optional()
            })
          }))
        }),
        video: createBaseSchema().extend({
          youtubeId: z.string(),
          image: createImageSchema()
        }),
        testimonials: z.array(createTestimonialSchema()),
        blog: createBaseSchema(),
        faq: createBaseSchema().extend({
          categories: z.array(
            z.object({
              title: z.string().nonempty(),
              questions: z.array(
                z.object({
                  label: z.string().nonempty(),
                  content: z.string().nonempty()
                })
              )
            }))
        })
      })
    }),
    projects_en: defineCollection({
      type: 'page',
      source: 'en/projects/*.md',
      schema: z.object({
        title: z.string().nonempty(),
        description: z.string().nonempty(),
        image: z.string().nonempty().editor({ input: 'media' }),
        url: z.string().optional(),
        github: z.string().optional(),
        repository: z.string().optional(),
        tags: z.array(z.string()),
        date: z.string(),
        stack: z.array(z.string()).optional(),
        owners: z.array(z.string()).optional(),
        owner: z.string().optional(),
        company: z.string().optional(),
        seo: z.object({
          title: z.string().optional(),
          description: z.string().optional()
        }).optional()
      })
    }),
    projects_es: defineCollection({
      type: 'page',
      source: 'es/projects/*.md',
      schema: z.object({
        title: z.string().nonempty(),
        description: z.string().nonempty(),
        image: z.string().nonempty().editor({ input: 'media' }),
        url: z.string().optional(),
        github: z.string().optional(),
        repository: z.string().optional(),
        tags: z.array(z.string()),
        date: z.string(),
        stack: z.array(z.string()).optional(),
        owners: z.array(z.string()).optional(),
        owner: z.string().optional(),
        company: z.string().optional(),
        seo: z.object({
          title: z.string().optional(),
          description: z.string().optional()
        }).optional()
      })
    }),
    blog_en: defineCollection({
      type: 'page',
      source: 'en/blog/*.md',
      schema: z.object({
        minRead: z.number(),
        date: z.date(),
        image: z.string().nonempty().editor({ input: 'media' }),
        author: createAuthorSchema()
      })
    }),
    blog_es: defineCollection({
      type: 'page',
      source: 'es/blog/*.md',
      schema: z.object({
        minRead: z.number(),
        date: z.date(),
        image: z.string().nonempty().editor({ input: 'media' }),
        author: createAuthorSchema()
      })
    }),
    pages_en: defineCollection({
      type: 'page',
      source: [
        { include: 'en/projects.yml' },
        { include: 'en/blog.yml' }
      ],
      schema: z.object({
        links: z.array(createButtonSchema())
      })
    }),
    pages_es: defineCollection({
      type: 'page',
      source: [
        { include: 'es/projects.yml' },
        { include: 'es/blog.yml' }
      ],
      schema: z.object({
        links: z.array(createButtonSchema())
      })
    }),
    about_en: defineCollection({
      type: 'page',
      source: 'en/about.yml',
      schema: z.object({
        content: z.object({}),
        images: z.array(createImageSchema())
      })
    }),
    about_es: defineCollection({
      type: 'page',
      source: 'es/about.yml',
      schema: z.object({
        content: z.object({}),
        images: z.array(createImageSchema())
      })
    })
  }
})
