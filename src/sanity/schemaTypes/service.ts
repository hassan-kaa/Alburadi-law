import { defineField, defineType } from "sanity";

const ICONS = [
  "TrendingUp",
  "Users",
  "Building2",
  "Scale",
  "Briefcase",
  "Lightbulb",
  "Gavel",
  "FileText",
  "Landmark",
  "ShieldCheck",
];

export default defineType({
  name: "service",
  title: "الخدمات",
  type: "document",
  groups: [
    { name: "arabic", title: "العربية" },
    { name: "english", title: "English" },
  ],
  fields: [
    defineField({
      name: "title",
      title: "عنوان الخدمة",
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
      name: "description",
      title: "وصف مختصر (لبطاقة الخدمة)",
      type: "text",
      rows: 3,
      group: "arabic",
      validation: (Rule) => Rule.required().max(220),
    }),
    defineField({
      name: "icon",
      title: "الأيقونة",
      type: "string",
      options: { list: ICONS.map((i) => ({ title: i, value: i })) },
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "problem",
      title: "المشكلة",
      type: "text",
      rows: 5,
      group: "arabic",
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "solution",
      title: "الحل الذي نقدمه",
      type: "text",
      rows: 5,
      group: "arabic",
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "steps",
      title: "خطوات العمل",
      type: "array",
      group: "arabic",
      of: [
        {
          type: "object",
          name: "step",
          fields: [
            defineField({ name: "title", title: "العنوان", type: "string", validation: (Rule) => Rule.required() }),
            defineField({ name: "description", title: "الوصف", type: "text", rows: 2, validation: (Rule) => Rule.required() }),
          ],
        },
      ],
      validation: (Rule) => Rule.min(1),
    }),
    defineField({
      name: "titleEn",
      title: "Title (English)",
      type: "string",
      group: "english",
    }),
    defineField({
      name: "descriptionEn",
      title: "Short description (English)",
      type: "text",
      rows: 3,
      group: "english",
    }),
    defineField({
      name: "problemEn",
      title: "The problem (English)",
      type: "text",
      rows: 5,
      group: "english",
    }),
    defineField({
      name: "solutionEn",
      title: "Our solution (English)",
      type: "text",
      rows: 5,
      group: "english",
    }),
    defineField({
      name: "stepsEn",
      title: "Steps (English)",
      type: "array",
      group: "english",
      of: [
        {
          type: "object",
          name: "stepEn",
          fields: [
            defineField({ name: "title", title: "Title", type: "string" }),
            defineField({ name: "description", title: "Description", type: "text", rows: 2 }),
          ],
        },
      ],
    }),
    defineField({
      name: "order",
      title: "ترتيب العرض",
      type: "number",
      initialValue: 0,
    }),
  ],
  orderings: [
    {
      title: "ترتيب العرض",
      name: "orderAsc",
      by: [{ field: "order", direction: "asc" }],
    },
  ],
  preview: {
    select: { title: "title", subtitle: "description" },
  },
});
