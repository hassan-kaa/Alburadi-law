import { defineField, defineType } from "sanity";

export default defineType({
  name: "mediaSection",
  title: "الحضور الإعلامي",
  type: "document",
  groups: [
    { name: "arabic", title: "العربية" },
    { name: "english", title: "English" },
    { name: "media", title: "الوسائط" },
  ],
  fields: [
    defineField({
      name: "enabled",
      title: "إظهار القسم في الصفحة الرئيسية",
      type: "boolean",
      initialValue: true,
    }),
    defineField({
      name: "heading",
      title: "عنوان القسم",
      type: "string",
      group: "arabic",
    }),
    defineField({
      name: "subtitle",
      title: "نص تعريفي",
      type: "text",
      rows: 3,
      group: "arabic",
    }),
    defineField({
      name: "showName",
      title: "اسم البرنامج / القناة",
      type: "string",
      group: "arabic",
    }),
    defineField({
      name: "quote",
      title: "اقتباس من المشاركة",
      type: "text",
      rows: 3,
      group: "arabic",
    }),
    defineField({
      name: "headingEn",
      title: "Heading (English)",
      type: "string",
      group: "english",
    }),
    defineField({
      name: "subtitleEn",
      title: "Subtitle (English)",
      type: "text",
      rows: 3,
      group: "english",
    }),
    defineField({
      name: "showNameEn",
      title: "Show / Channel name (English)",
      type: "string",
      group: "english",
    }),
    defineField({
      name: "quoteEn",
      title: "Quote (English)",
      type: "text",
      rows: 3,
      group: "english",
    }),
    defineField({
      name: "youtubeUrl",
      title: "رابط فيديو يوتيوب",
      description: "رابط المشاركة التلفزيونية على يوتيوب",
      type: "url",
      group: "media",
    }),
    defineField({
      name: "linkedinPosts",
      title: "منشورات لينكدإن",
      description: "روابط منشورات مختارة من لينكدإن",
      type: "array",
      group: "media",
      of: [
        {
          type: "object",
          name: "linkedinPost",
          title: "منشور",
          fields: [
            defineField({
              name: "title",
              title: "عنوان المنشور",
              type: "string",
              validation: (Rule) => Rule.required(),
            }),
            defineField({
              name: "titleEn",
              title: "Title (English)",
              type: "string",
            }),
            defineField({
              name: "url",
              title: "الرابط",
              type: "url",
              validation: (Rule) => Rule.required(),
            }),
          ],
          preview: {
            select: { title: "title", subtitle: "url" },
          },
        },
      ],
    }),
  ],
  preview: {
    prepare: () => ({ title: "الحضور الإعلامي" }),
  },
});
