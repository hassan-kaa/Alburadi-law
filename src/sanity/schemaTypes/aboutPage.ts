import { defineField, defineType } from "sanity";

const ICONS = ["Goal", "Eye", "ShieldCheck", "Award", "Handshake", "Scale"];

export default defineType({
  name: "aboutPage",
  title: "صفحة من نحن",
  type: "document",
  groups: [
    { name: "arabic", title: "العربية" },
    { name: "english", title: "English" },
  ],
  fields: [
    defineField({
      name: "heroTitle",
      title: "العنوان الرئيسي",
      type: "string",
      group: "arabic",
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "heroSubtitle",
      title: "الوصف الفرعي",
      type: "text",
      rows: 3,
      group: "arabic",
    }),
    defineField({
      name: "heroTitleEn",
      title: "Main title (English)",
      type: "string",
      group: "english",
    }),
    defineField({
      name: "heroSubtitleEn",
      title: "Subtitle (English)",
      type: "text",
      rows: 3,
      group: "english",
    }),
    defineField({
      name: "heroImage",
      title: "صورة خلفية الهيدر",
      type: "image",
    }),
    defineField({
      name: "values",
      title: "رسالتنا ورؤيتنا",
      type: "array",
      group: "arabic",
      of: [
        {
          type: "object",
          name: "value",
          fields: [
            defineField({ name: "title", title: "العنوان", type: "string", validation: (Rule) => Rule.required() }),
            defineField({ name: "body", title: "النص", type: "text", rows: 4, validation: (Rule) => Rule.required() }),
            defineField({
              name: "icon",
              title: "الأيقونة",
              type: "string",
              options: { list: ICONS.map((i) => ({ title: i, value: i })) },
              validation: (Rule) => Rule.required(),
            }),
            defineField({ name: "titleEn", title: "Title (English)", type: "string" }),
            defineField({ name: "bodyEn", title: "Body (English)", type: "text", rows: 4 }),
          ],
        },
      ],
    }),
  ],
  preview: {
    prepare() {
      return { title: "صفحة من نحن" };
    },
  },
});
