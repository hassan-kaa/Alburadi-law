import { defineField, defineType } from "sanity";

export default defineType({
  name: "consultationRequest",
  title: "رسائل التواصل",
  type: "document",
  fields: [
    defineField({
      name: "name",
      title: "الاسم",
      type: "string",
    }),
    defineField({
      name: "phone",
      title: "رقم الهاتف",
      type: "string",
    }),
    defineField({
      name: "serviceType",
      title: "نوع الاستشارة",
      type: "string",
    }),
    defineField({
      name: "message",
      title: "تفاصيل الطلب",
      type: "text",
      rows: 4,
    }),
    defineField({
      name: "submittedAt",
      title: "تاريخ التقديم",
      type: "datetime",
    }),
    defineField({
      name: "status",
      title: "الحالة",
      type: "string",
      options: {
        list: [
          { title: "جديد", value: "new" },
          { title: "تم التواصل", value: "contacted" },
          { title: "مغلق", value: "closed" },
        ],
        layout: "radio",
      },
      initialValue: "new",
    }),
  ],
  preview: {
    select: {
      title: "name",
      subtitle: "serviceType",
    },
  },
  orderings: [
    {
      title: "الأحدث أولاً",
      name: "submittedAtDesc",
      by: [{ field: "submittedAt", direction: "desc" }],
    },
  ],
});
