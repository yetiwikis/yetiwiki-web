import { config, fields, collection } from '@keystatic/core';

export default config({
  storage: {
    kind: 'local',
  },

  collections: {
    wikis: collection({
      label: 'Wikis',
      slugField: 'title',
      path: 'src/content/wikis/*',
      format: 'yaml',
      columns: ['title', 'url'],
      schema: {
        title: fields.slug({
          name: { label: 'Title', validation: { isRequired: true } },
        }),
        url: fields.url({
          label: 'URL',
          validation: { isRequired: true },
        }),
        background: fields.text({
          label: 'Background',
          description: 'CSS background for the card, e.g. a linear-gradient(...) or url(/image.png) center / cover.',
          defaultValue:
            'linear-gradient(to right top, rgba(255, 234, 150, 1) 0%, rgba(233, 242, 120, 1) 100%)',
          validation: { isRequired: true },
        }),
        logo: fields.text({
          label: 'Logo',
          description: 'Optional logo image URL or path displayed in the center of the card.',
        }),
        order: fields.integer({
          label: 'Order',
          defaultValue: 0,
        }),
        hidden: fields.checkbox({
          label: 'Hidden',
          description: 'Hide this wiki from the home page.',
          defaultValue: false,
        }),
      },
    }),
    posts: collection({
      label: 'Posts',
      slugField: 'title',
      path: 'src/content/posts/*',
      format: { contentField: 'content' },
      schema: {
        title: fields.slug({ name: { label: 'Title' } }),
        author: fields.text({
          label: 'Author',
          defaultValue: 'Winter',
          validation: { isRequired: true },
        }),
        published: fields.datetime({
          label: 'Published',
          defaultValue: { kind: 'now' },
          validation: { isRequired: true },
        }),
        description: fields.text({
          label: 'OpenGraph description',
        }),
        keywords: fields.array(
          fields.text({
            label: 'Keyword',
            validation: { isRequired: true },
          }),
          {
            label: 'Keywords',
            itemLabel: (props) => props.value || 'New keyword',
          },
        ),
        content: fields.markdoc({
          label: 'Content',
          options: {
            image: {
              directory: 'public/images/posts',
              publicPath: '/images/posts/',
            },
          },
        }),
      },
    }),
  },
});
