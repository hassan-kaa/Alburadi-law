import { defineField, defineType } from "sanity";

export default defineType({
  name: "teamMember",
  title: "الفريق",
  type: "document",
  groups: [
    { name: "arabic", title: "العربية" },
    { name: "english", title: "English" },
  ],
  fields: [
    defineField({
      name: "name",
      title: "الاسم",
      type: "string",
      group: "arabic",
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "role",
      title: "المسمى الوظيفي",
      type: "string",
      group: "arabic",
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "bio",
      title: "نبذة تعريفية",
      type: "text",
      rows: 4,
      group: "arabic",
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "tags",
      title: "مجالات التخصص",
      type: "array",
      group: "arabic",
      of: [{ type: "string" }],
    }),
    defineField({
      name: "nameEn",
      title: "Name (English)",
      type: "string",
      group: "english",
    }),
    defineField({
      name: "roleEn",
      title: "Role (English)",
      type: "string",
      group: "english",
    }),
    defineField({
      name: "bioEn",
      title: "Bio (English)",
      type: "text",
      rows: 4,
      group: "english",
    }),
    defineField({
      name: "tagsEn",
      title: "Specialties (English)",
      type: "array",
      group: "english",
      of: [{ type: "string" }],
    }),
    defineField({
      name: "photo",
      title: "الصورة الشخصية",
      type: "image",
      options: { hotspot: true },
      fields: [
        { name: "alt", type: "string", title: "النص البديل" },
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
    select: { title: "name", subtitle: "role", media: "photo" },
  },
});
