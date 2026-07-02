import { defineField, defineType } from "sanity";

export default defineType({
  name: "testimonial",
  title: "آراء العملاء",
  type: "document",
  groups: [
    { name: "arabic", title: "العربية" },
    { name: "english", title: "English" },
  ],
  fields: [
    defineField({
      name: "quote",
      title: "نص الشهادة",
      type: "text",
      rows: 4,
      group: "arabic",
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "author",
      title: "اسم العميل",
      type: "string",
      group: "arabic",
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "role",
      title: "المسمى الوظيفي / الشركة",
      type: "string",
      group: "arabic",
    }),
    defineField({
      name: "quoteEn",
      title: "Quote (English)",
      type: "text",
      rows: 4,
      group: "english",
    }),
    defineField({
      name: "authorEn",
      title: "Client name (English)",
      type: "string",
      group: "english",
    }),
    defineField({
      name: "roleEn",
      title: "Role / Company (English)",
      type: "string",
      group: "english",
    }),
    defineField({
      name: "avatar",
      title: "الصورة الشخصية",
      type: "image",
      options: { hotspot: true },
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
    select: { title: "author", subtitle: "role", media: "avatar" },
  },
});
