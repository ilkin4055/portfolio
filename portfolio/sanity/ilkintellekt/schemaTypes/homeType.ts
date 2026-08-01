import {defineField, defineType} from 'sanity'

export const homeType = defineType({
  name: 'home',
  title: 'Home',
  type: 'document',

  fields: [
    defineField({
      name: 'title',
      title: 'Title',
      type: 'string'
    }),

    defineField({
      name: 'subtitle',
      title: 'Subtitle',
      type: 'string'
    })
  ]
})