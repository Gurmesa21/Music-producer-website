// Sanity CMS Schema Blueprint for ZEMA SOUND LAB
// Deploy Sanity Studio separately (e.g. Sanity-hosted Studio) and paste these
// document definitions into your Studio's `schemaTypes`. Every text object uses
// `en` (English), `am` (Amharic), and `om` (Afaan Oromoo).

const localizedString = (name: string, title: string) => ({
  name,
  title,
  type: 'object',
  fields: [
    { name: 'en', title: 'English', type: 'string' },
    { name: 'am', title: 'Amharic (አማርኛ)', type: 'string' },
    { name: 'om', title: 'Afaan Oromoo', type: 'string' },
  ],
});

const localizedText = (name: string, title: string) => ({
  name,
  title,
  type: 'object',
  fields: [
    { name: 'en', title: 'English', type: 'text', rows: 3 },
    { name: 'am', title: 'Amharic (አማርኛ)', type: 'text', rows: 3 },
    { name: 'om', title: 'Afaan Oromoo', type: 'text', rows: 3 },
  ],
});

export const schemaTypes = [
  {
    name: 'siteSettings',
    title: 'Site Settings',
    type: 'document',
    fields: [
      { name: 'name', title: 'Studio Name', type: 'string' },
      localizedString('tagline', 'Tagline'),
      localizedString('heroHeadline', 'Hero Headline'),
      localizedText('heroBody', 'Hero Supporting Copy'),
      { name: 'email', title: 'Contact Email', type: 'string' },
      { name: 'whatsappE164', title: 'WhatsApp Number (digits only)', type: 'string' },
      { name: 'locationLabel', title: 'Location Label', type: 'string' },
    ],
  },
  {
    name: 'service',
    title: 'Service',
    type: 'document',
    fields: [
      localizedString('title', 'Title'),
      { name: 'slug', title: 'Slug', type: 'slug', options: { source: 'title.en' } },
      localizedText('description', 'Description'),
      { name: 'image', title: 'Image', type: 'image', options: { hotspot: true } },
      { name: 'featured', title: 'Featured on Home', type: 'boolean', initialValue: false },
      { name: 'order', title: 'Display Order', type: 'number', initialValue: 0 },
    ],
  },
  {
    name: 'project',
    title: 'Project / Release',
    type: 'document',
    fields: [
      { name: 'title', title: 'Project Title', type: 'string' },
      { name: 'slug', title: 'Slug', type: 'slug', options: { source: 'title' } },
      { name: 'artist', title: 'Artist Name', type: 'string' },
      { name: 'genre', title: 'Genre', type: 'string' },
      { name: 'year', title: 'Release Year', type: 'number' },
      { name: 'services', title: 'Studio Roles', type: 'array', of: [{ type: 'string' }] },
      { name: 'credits', title: 'Credits', type: 'string' },
      localizedText('description', 'Summary'),
      { name: 'cover', title: 'Cover Artwork', type: 'image', options: { hotspot: true } },
      { name: 'audioPreview', title: 'Audio Preview MP3', type: 'file', options: { accept: 'audio/mpeg' } },
      { name: 'demo', title: 'Mark as Demo Concept', type: 'boolean', initialValue: true },
    ],
  },
  {
    name: 'artist',
    title: 'Artist',
    type: 'document',
    fields: [
      { name: 'name', title: 'Artist Name', type: 'string' },
      { name: 'slug', title: 'Slug', type: 'slug', options: { source: 'name' } },
      localizedString('role', 'Role'),
      { name: 'genres', title: 'Genres', type: 'array', of: [{ type: 'string' }] },
      { name: 'portrait', title: 'Portrait', type: 'image', options: { hotspot: true } },
      localizedText('bio', 'Short Bio'),
      { name: 'demo', title: 'Mark as Demo Profile', type: 'boolean', initialValue: true },
    ],
  },
  {
    name: 'testimonial',
    title: 'Testimonial',
    type: 'document',
    fields: [
      { name: 'name', title: 'Name', type: 'string' },
      { name: 'role', title: 'Role', type: 'string' },
      localizedText('quote', 'Quote'),
      { name: 'verified', title: 'Verified & Approved for Public Display', type: 'boolean', initialValue: false },
      { name: 'demo', title: 'Demo Placeholder', type: 'boolean', initialValue: true },
    ],
  },
  {
    name: 'faqItem',
    title: 'FAQ Item',
    type: 'document',
    fields: [
      localizedString('question', 'Question'),
      localizedText('answer', 'Answer'),
      { name: 'order', title: 'Display Order', type: 'number', initialValue: 0 },
    ],
  },
];
