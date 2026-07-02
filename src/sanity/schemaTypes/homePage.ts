import { defineField, defineType } from "sanity";

export default defineType({
  name: "homePage",
  title: "الصفحة الرئيسية",
  type: "document",
  groups: [
    { name: "arabic", title: "العربية" },
    { name: "english", title: "English" },
  ],
  fields: [
    defineField({
      name: "heroTag",
      title: "الوسم فوق العنوان",
      type: "string",
      group: "arabic",
    }),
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
      name: "heroTagEn",
      title: "Tag above title (English)",
      type: "string",
      group: "english",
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
      name: "heroBackgroundImage",
      title: "صورة خلفية الهيدر",
      type: "image",
    }),
    defineField({
      name: "heroSideImage",
      title: "صورة توضيحية جانبية",
      type: "image",
    }),
  ],
  preview: {
    prepare() {
      return { title: "الصفحة الرئيسية" };
    },
  },
});
