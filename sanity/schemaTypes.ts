import { defineArrayMember, defineField, defineType } from "sanity";

const localizedString = (name: string, title: string) =>
  defineField({
    name,
    title,
    type: "string",
  });

export const conference = defineType({
  name: "conference",
  title: "Conference",
  type: "document",
  fields: [
    localizedString("titleEn", "Title (English)"),
    localizedString("titleZh", "Title (Traditional Chinese)"),
    localizedString("taglineEn", "Tagline (English)"),
    localizedString("taglineZh", "Tagline (Traditional Chinese)"),
    localizedString("dateLabel", "Date label"),
    localizedString("dateLabelZh", "Date label (Traditional Chinese)"),
    localizedString("venueEn", "Venue (English)"),
    localizedString("venueZh", "Venue (Traditional Chinese)"),
    defineField({
      name: "aboutEn",
      title: "About (English)",
      type: "text",
      rows: 4,
    }),
    defineField({
      name: "aboutZh",
      title: "About (Traditional Chinese)",
      type: "text",
      rows: 4,
    }),
    defineField({
      name: "themes",
      title: "Conference themes",
      type: "array",
      of: [
        defineArrayMember({
          type: "object",
          fields: [
            localizedString("titleEn", "Title (English)"),
            localizedString("titleZh", "Title (Traditional Chinese)"),
            defineField({
              name: "descriptionEn",
              title: "Description (English)",
              type: "text",
              rows: 3,
            }),
            defineField({
              name: "descriptionZh",
              title: "Description (Traditional Chinese)",
              type: "text",
              rows: 3,
            }),
          ],
          preview: {
            select: { title: "titleEn", subtitle: "titleZh" },
          },
        }),
      ],
    }),
    defineField({
      name: "news",
      title: "News and resources",
      type: "array",
      of: [
        defineArrayMember({
          type: "object",
          fields: [
            localizedString("labelEn", "Label (English)"),
            localizedString("labelZh", "Label (Traditional Chinese)"),
            localizedString("titleEn", "Title (English)"),
            localizedString("titleZh", "Title (Traditional Chinese)"),
            defineField({
              name: "url",
              title: "Link URL",
              type: "url",
              validation: (rule) => rule.uri({ allowRelative: true }),
            }),
          ],
          preview: {
            select: { title: "titleEn", subtitle: "labelEn" },
          },
        }),
      ],
    }),
    localizedString("organizerEn", "Organizer (English)"),
    localizedString("organizerZh", "Organizer (Traditional Chinese)"),
    localizedString("supporterEn", "Supporting organization (English)"),
    localizedString("supporterZh", "Supporting organization (Traditional Chinese)"),
  ],
  preview: {
    select: { title: "titleEn", subtitle: "dateLabel" },
  },
});

export const schemaTypes = [conference];
