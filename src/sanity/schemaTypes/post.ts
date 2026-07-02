import { defineField, defineType } from "sanity";

const CATEGORIES = [
  "القانون التجاري",
  "الأحوال الشخصية",
  "العقارات",
  "قانون العمل",
  "الملكية الفكرية",
  "التقاضي والتحكيم",
  "نصائح قانونية",
  "أخبار قانونية",
];

export default defineType({
  name: "post",
  title: "مقالات المدونة",
  type: "document",
  groups: [
    { name: "arabic", title: "العربية" },
    { name: "english", title: "English" },
  ],
  fields: [
    defineField({
      name: "title",
      title: "عنوان المقال",
      type: "string",
      group: "arabic",
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "slug",
      title: "الرابط (Slug)",
      type: "slug",
      options: { source: "title", maxLength: 96 },
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "excerpt",
      title: "مقتطف (ملخص قصير)",
      type: "text",
      rows: 3,
      group: "arabic",
      validation: (Rule) => Rule.required().max(300),
    }),
    defineField({
      name: "category",
      title: "التصنيف",
      type: "string",
      options: {
        list: CATEGORIES.map((c) => ({ title: c, value: c })),
      },
    }),
    defineField({
      name: "publishedAt",
      title: "تاريخ النشر",
      type: "datetime",
      initialValue: () => new Date().toISOString(),
    }),
    defineField({
      name: "mainImage",
      title: "الصورة الرئيسية",
      type: "image",
      options: { hotspot: true },
      fields: [
        {
          name: "alt",
          type: "string",
          title: "النص البديل",
        },
      ],
    }),
    defineField({
      name: "body",
      title: "محتوى المقال",
      type: "blockContent",
      group: "arabic",
    }),
    defineField({
      name: "titleEn",
      title: "Title (English)",
      type: "string",
      group: "english",
    }),
    defineField({
      name: "excerptEn",
      title: "Excerpt (English)",
      type: "text",
      rows: 3,
      group: "english",
    }),
    defineField({
      name: "bodyEn",
      title: "Body (English)",
      type: "blockContent",
      group: "english",
    }),
  ],
  preview: {
    select: {
      title: "title",
      subtitle: "category",
      media: "mainImage",
    },
  },
  orderings: [
    {
      title: "تاريخ النشر (الأحدث أولاً)",
      name: "publishedAtDesc",
      by: [{ field: "publishedAt", direction: "desc" }],
    },
  ],
});
