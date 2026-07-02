import { defineField, defineType } from "sanity";

const PLATFORMS = ["twitter", "instagram", "linkedin", "snapchat", "whatsapp", "tiktok"];

export default defineType({
  name: "siteSettings",
  title: "إعدادات الموقع",
  type: "document",
  groups: [
    { name: "arabic", title: "العربية" },
    { name: "english", title: "English" },
  ],
  fields: [
    defineField({
      name: "phone",
      title: "رقم الهاتف",
      type: "string",
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "email",
      title: "البريد الإلكتروني",
      type: "string",
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "address",
      title: "العنوان",
      type: "string",
      group: "arabic",
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "addressEn",
      title: "Address (English)",
      type: "string",
      group: "english",
    }),
    defineField({
      name: "workingHours",
      title: "ساعات العمل",
      type: "string",
      group: "arabic",
    }),
    defineField({
      name: "workingHoursEn",
      title: "Working hours (English)",
      type: "string",
      group: "english",
    }),
    defineField({
      name: "footerDescription",
      title: "وصف الفوتر",
      type: "text",
      rows: 3,
      group: "arabic",
    }),
    defineField({
      name: "footerDescriptionEn",
      title: "Footer description (English)",
      type: "text",
      rows: 3,
      group: "english",
    }),
    defineField({
      name: "logo",
      title: "الشعار",
      type: "image",
    }),
    defineField({
      name: "socialLinks",
      title: "روابط التواصل الاجتماعي",
      type: "array",
      of: [
        {
          type: "object",
          name: "socialLink",
          fields: [
            defineField({
              name: "platform",
              title: "المنصة",
              type: "string",
              options: { list: PLATFORMS.map((p) => ({ title: p, value: p })) },
              validation: (Rule) => Rule.required(),
            }),
            defineField({
              name: "url",
              title: "الرابط",
              type: "url",
              validation: (Rule) => Rule.required(),
            }),
          ],
        },
      ],
    }),
  ],
  preview: {
    prepare() {
      return { title: "إعدادات الموقع" };
    },
  },
});
