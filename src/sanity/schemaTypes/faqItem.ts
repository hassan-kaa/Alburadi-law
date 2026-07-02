import { defineField, defineType } from "sanity";

export default defineType({
  name: "faqItem",
  title: "الأسئلة الشائعة",
  type: "document",
  groups: [
    { name: "arabic", title: "العربية" },
    { name: "english", title: "English" },
  ],
  fields: [
    defineField({
      name: "question",
      title: "السؤال",
      type: "string",
      group: "arabic",
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "answer",
      title: "الإجابة",
      type: "text",
      rows: 5,
      group: "arabic",
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "questionEn",
      title: "Question (English)",
      type: "string",
      group: "english",
    }),
    defineField({
      name: "answerEn",
      title: "Answer (English)",
      type: "text",
      rows: 5,
      group: "english",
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
    select: { title: "question" },
  },
});
