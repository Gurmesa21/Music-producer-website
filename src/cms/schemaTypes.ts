import { defineField, defineType } from 'sanity';

const localizedString = (name: string, title: string) =>
  defineField({
    name,
    title,
    type: 'object',
    fields: [
      { name: 'en', title: 'English', type: 'string' },
      { name: 'am', title: 'Amharic (አማርኛ)', type: 'string' },
      { name: 'om', title: 'Afaan Oromoo', type: 'string' },
    ],
  });

const localizedText = (name: string, title: string, rows = 3) =>
  defineField({
    name,
    title,
    type: 'object',
    fields: [
      { name: 'en', title: 'English', type: 'text', rows },
      { name: 'am', title: 'Amharic (አማርኛ)', type: 'text', rows },
      { name: 'om', title: 'Afaan Oromoo', type: 'text', rows },
    ],
  });

export const siteSettings = defineType({
  name: 'siteSettings',
  title: 'Site Settings',
  type: 'document',
  fields: [
    defineField({ name: 'name', title: 'Studio Name', type: 'string' }),
    localizedString('tagline', 'Tagline'),
    localizedString('heroHeadline', 'Hero Headline'),
    localizedText('heroBody', 'Hero Supporting Copy'),
    defineField({ name: 'email', title: 'Contact Email', type: 'string' }),
    defineField({
      name: 'whatsappE164',
      title: 'WhatsApp Number (digits only, e.g. 2519XXXXXXXX)',
      type: 'string',
    }),
    defineField({ name: 'locationLabel', title: 'Location Label', type: 'string' }),
  ],
});

export const service = defineType({
  name: 'service',
  title: 'Service',
  type: 'document',
  fields: [
    localizedString('title', 'Title'),
    defineField({
      name: 'slug',
      title: 'Slug',
      type: 'slug',
      options: { source: 'title.en' },
      validation: (rule) => rule.required(),
    }),
    localizedText('description', 'Description'),
    defineField({ name: 'image', title: 'Image', type: 'image', options: { hotspot: true } }),
    defineField({
      name: 'featured',
      title: 'Featured on Home',
      type: 'boolean',
      initialValue: false,
    }),
    defineField({
      name: 'order',
      title: 'Display Order',
      type: 'number',
      initialValue: 0,
    }),
  ],
  preview: {
    select: {
      title: 'title.en',
      subtitle: 'slug.current',
      media: 'image',
    },
  },
});

export const project = defineType({
  name: 'project',
  title: 'Project / Release',
  type: 'document',
  fields: [
    defineField({
      name: 'title',
      title: 'Project Title',
      type: 'string',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'slug',
      title: 'Slug',
      type: 'slug',
      options: { source: 'title' },
      validation: (rule) => rule.required(),
    }),
    defineField({ name: 'artist', title: 'Artist Name', type: 'string' }),
    defineField({ name: 'genre', title: 'Genre', type: 'string' }),
    defineField({ name: 'year', title: 'Release Year', type: 'number' }),
    defineField({
      name: 'services',
      title: 'Studio Roles',
      type: 'array',
      of: [{ type: 'string' }],
    }),
    defineField({ name: 'credits', title: 'Credits', type: 'string' }),
    localizedText('description', 'Summary'),
    localizedText('brief', 'Project Story / Brief', 4),
    defineField({ name: 'cover', title: 'Cover Artwork', type: 'image', options: { hotspot: true } }),
    defineField({
      name: 'audioPreview',
      title: 'Audio Preview (MP3)',
      type: 'file',
      options: { accept: 'audio/mpeg' },
    }),
    defineField({
      name: 'demo',
      title: 'Mark as Demo Concept',
      type: 'boolean',
      initialValue: false,
    }),
  ],
  preview: {
    select: {
      title: 'title',
      subtitle: 'artist',
      media: 'cover',
    },
  },
});

export const artist = defineType({
  name: 'artist',
  title: 'Artist',
  type: 'document',
  fields: [
    defineField({
      name: 'name',
      title: 'Artist Name',
      type: 'string',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'slug',
      title: 'Slug',
      type: 'slug',
      options: { source: 'name' },
      validation: (rule) => rule.required(),
    }),
    localizedString('role', 'Role'),
    defineField({
      name: 'genres',
      title: 'Genres',
      type: 'array',
      of: [{ type: 'string' }],
    }),
    defineField({ name: 'portrait', title: 'Portrait', type: 'image', options: { hotspot: true } }),
    localizedText('bio', 'Short Bio'),
    defineField({
      name: 'demo',
      title: 'Mark as Demo Profile',
      type: 'boolean',
      initialValue: false,
    }),
  ],
  preview: {
    select: {
      title: 'name',
      subtitle: 'role.en',
      media: 'portrait',
    },
  },
});

export const testimonial = defineType({
  name: 'testimonial',
  title: 'Testimonial',
  type: 'document',
  fields: [
    defineField({ name: 'name', title: 'Name', type: 'string' }),
    defineField({ name: 'role', title: 'Role', type: 'string' }),
    localizedText('quote', 'Quote'),
    defineField({
      name: 'verified',
      title: 'Verified & Approved for Public Display',
      type: 'boolean',
      initialValue: false,
    }),
    defineField({
      name: 'demo',
      title: 'Demo Placeholder',
      type: 'boolean',
      initialValue: false,
    }),
  ],
  preview: {
    select: {
      title: 'name',
      subtitle: 'role',
    },
  },
});

export const faqItem = defineType({
  name: 'faqItem',
  title: 'FAQ Item',
  type: 'document',
  fields: [
    localizedString('question', 'Question'),
    localizedText('answer', 'Answer'),
    defineField({ name: 'order', title: 'Display Order', type: 'number', initialValue: 0 }),
  ],
  preview: {
    select: {
      title: 'question.en',
    },
  },
});

export const journalPost = defineType({
  name: 'journalPost',
  title: 'Journal Article',
  type: 'document',
  fields: [
    localizedString('title', 'Title'),
    defineField({
      name: 'slug',
      title: 'Slug',
      type: 'slug',
      options: { source: 'title.en' },
      validation: (rule) => rule.required(),
    }),
    localizedText('excerpt', 'Excerpt'),
    defineField({
      name: 'body',
      title: 'Body Paragraphs',
      type: 'array',
      of: [
        {
          type: 'object',
          fields: [
            { name: 'en', title: 'English', type: 'text', rows: 4 },
            { name: 'am', title: 'Amharic (አማርኛ)', type: 'text', rows: 4 },
            { name: 'om', title: 'Afaan Oromoo', type: 'text', rows: 4 },
          ],
        },
      ],
    }),
    defineField({ name: 'category', title: 'Category', type: 'string' }),
    defineField({ name: 'author', title: 'Author', type: 'string' }),
    defineField({ name: 'date', title: 'Publication Date', type: 'date' }),
    defineField({ name: 'readMinutes', title: 'Read Time (minutes)', type: 'number', initialValue: 3 }),
    defineField({ name: 'cover', title: 'Cover Image', type: 'image', options: { hotspot: true } }),
    defineField({ name: 'demo', title: 'Mark as Demo Article', type: 'boolean', initialValue: false }),
  ],
  preview: {
    select: {
      title: 'title.en',
      subtitle: 'category',
      media: 'cover',
    },
  },
});

export const schemaTypes = [
  siteSettings,
  service,
  project,
  artist,
  testimonial,
  faqItem,
  journalPost,
];
