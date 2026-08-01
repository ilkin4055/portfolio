import {defineArrayMember, defineField, defineType} from 'sanity'

export const homeType = defineType({
  name: 'home',
  title: 'Home Content',
  type: 'document',
  fields: [
    defineField({
      name: 'title',
      title: 'Hero Title',
      type: 'string',
      description: 'Used for the home hero headline',
    }),
    defineField({
      name: 'subtitle',
      title: 'Hero Subtitle',
      type: 'string',
    }),
    defineField({
      name: 'content',
      title: 'Page Content',
      type: 'object',
      fields: [
        defineField({name: 'tagline', type: 'string'}),
        defineField({name: 'heroKicker', type: 'string'}),
        defineField({name: 'heroA', type: 'string'}),
        defineField({name: 'heroEm', type: 'string'}),
        defineField({name: 'heroB', type: 'string'}),
        defineField({name: 'heroSub', type: 'string'}),
        defineField({name: 'ctaWork', type: 'string'}),
        defineField({name: 'ctaCreate', type: 'string'}),
        defineField({name: 'scroll', type: 'string'}),
        defineField({name: 's1label', type: 'string'}),
        defineField({name: 's1title', type: 'string'}),
        defineField({name: 'allWorks', type: 'string'}),
        defineField({name: 's2label', type: 'string'}),
        defineField({name: 's2title', type: 'string'}),
        defineField({name: 'fullServices', type: 'string'}),
        defineField({name: 's3label', type: 'string'}),
        defineField({name: 'aboutLead', type: 'string'}),
        defineField({name: 'aboutBody', type: 'string'}),
        defineField({name: 'readProfile', type: 'string'}),
        defineField({name: 'portraitStudio', type: 'string'}),
        defineField({name: 'brandLabel', type: 'string'}),
        defineField({name: 's4label', type: 'string'}),
        defineField({name: 's4title', type: 'string'}),
        defineField({name: 'allArticles', type: 'string'}),
        defineField({name: 'aboutKicker', type: 'string'}),
        defineField({name: 'aboutHeroLead', type: 'string'}),
        defineField({name: 'aboutP1', type: 'string'}),
        defineField({name: 'aboutP2', type: 'string'}),
        defineField({name: 'aboutQuote', type: 'string'}),
        defineField({name: 'downloadCV', type: 'string'}),
        defineField({name: 'workWithMe', type: 'string'}),
        defineField({name: 'academyKicker', type: 'string'}),
        defineField({name: 'academyTitle', type: 'string'}),
        defineField({name: 'academyLead', type: 'string'}),
        defineField({name: 'joinWaitlist', type: 'string'}),
        defineField({name: 'registerInterest', type: 'string'}),
        defineField({name: 'faqLabel', type: 'string'}),
        defineField({name: 'journalLabel', type: 'string'}),
        defineField({name: 'articlesTitle', type: 'string'}),
        defineField({name: 'contactKicker', type: 'string'}),
        defineField({name: 'contactTitle', type: 'string'}),
        defineField({name: 'contactLead', type: 'string'}),
        defineField({name: 'startProject', type: 'string'}),
        defineField({
          name: 'servicesPreview',
          type: 'array',
          of: [
            defineArrayMember({
              type: 'object',
              fields: [
                defineField({name: 'num', type: 'string'}),
                defineField({name: 'title', type: 'string'}),
                defineField({name: 'desc', type: 'string'}),
              ],
            }),
          ],
        }),
        defineField({
          name: 'servicesData',
          type: 'array',
          of: [
            defineArrayMember({
              type: 'object',
              fields: [
                defineField({name: 'group', type: 'string'}),
                defineField({name: 'items', type: 'array', of: [defineArrayMember({type: 'string'})]}),
              ],
            }),
          ],
        }),
        defineField({
          name: 'articles',
          type: 'array',
          of: [
            defineArrayMember({
              type: 'object',
              fields: [
                defineField({name: 'cat', type: 'string'}),
                defineField({name: 'read', type: 'string'}),
                defineField({name: 'date', type: 'string'}),
                defineField({name: 'title', type: 'string'}),
                defineField({name: 'summary', type: 'string'}),
              ],
            }),
          ],
        }),
        defineField({
          name: 'academyPaths',
          type: 'array',
          of: [
            defineArrayMember({
              type: 'object',
              fields: [
                defineField({name: 'tag', type: 'string'}),
                defineField({name: 'title', type: 'string'}),
                defineField({name: 'desc', type: 'string'}),
                defineField({name: 'items', type: 'array', of: [defineArrayMember({type: 'string'})]}),
              ],
            }),
          ],
        }),
        defineField({
          name: 'academyFaq',
          type: 'array',
          of: [
            defineArrayMember({
              type: 'object',
              fields: [
                defineField({name: 'q', type: 'string'}),
                defineField({name: 'a', type: 'string'}),
              ],
            }),
          ],
        }),
        defineField({
          name: 'aboutCols',
          type: 'array',
          of: [
            defineArrayMember({
              type: 'object',
              fields: [
                defineField({name: 'label', type: 'string'}),
                defineField({name: 'items', type: 'array', of: [defineArrayMember({type: 'string'})]}),
              ],
            }),
          ],
        }),
        defineField({
          name: 'contacts',
          type: 'array',
          of: [
            defineArrayMember({
              type: 'object',
              fields: [
                defineField({name: 'label', type: 'string'}),
                defineField({name: 'value', type: 'string'}),
                defineField({name: 'href', type: 'string'}),
              ],
            }),
          ],
        }),
      ],
    }),
  ],
})