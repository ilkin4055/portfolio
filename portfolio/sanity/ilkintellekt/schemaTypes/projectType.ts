import {defineField, defineType} from 'sanity'

export const projectType = defineType({
  name: 'project',
  title: 'Project',
  type: 'document',
  fields: [
    defineField({
      name: 'num',
      title: 'Number',
      type: 'string',
      initialValue: '01',
    }),
    defineField({
      name: 'year',
      title: 'Year',
      type: 'string',
      initialValue: '2025',
    }),
    defineField({
      name: 'category',
      title: 'Category',
      type: 'string',
      options: {list: ['AI Video', 'Storyboard', 'Motion', 'Design', 'Campaign', 'Experiment']},
    }),
    defineField({
      name: 'media',
      title: 'Media Label',
      type: 'string',
    }),
    defineField({
      name: 'translations',
      title: 'Translations',
      type: 'object',
      fields: [
        defineField({
          name: 'en',
          title: 'English',
          type: 'object',
          fields: [
            defineField({name: 'title', type: 'string'}),
            defineField({name: 'client', type: 'string'}),
            defineField({name: 'agency', type: 'string'}),
            defineField({name: 'role', type: 'string'}),
            defineField({name: 'description', type: 'text'}),
            defineField({name: 'deliverables', type: 'string'}),
            defineField({name: 'collaborators', type: 'string'}),
          ],
        }),
        defineField({
          name: 'az',
          title: 'Azerbaijani',
          type: 'object',
          fields: [
            defineField({name: 'title', type: 'string'}),
            defineField({name: 'client', type: 'string'}),
            defineField({name: 'agency', type: 'string'}),
            defineField({name: 'role', type: 'string'}),
            defineField({name: 'description', type: 'text'}),
            defineField({name: 'deliverables', type: 'string'}),
            defineField({name: 'collaborators', type: 'string'}),
          ],
        }),
      ],
    }),
  ],
})
