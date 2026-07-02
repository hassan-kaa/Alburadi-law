import { defineArrayMember, defineType } from "sanity";

export default defineType({
  title: "Block Content",
  name: "blockContent",
  type: "array",
  of: [
    defineArrayMember({
      title: "Block",
      type: "block",
      styles: [
        { title: "عادي", value: "normal" },
        { title: "عنوان ثانوي", value: "h2" },
        { title: "عنوان ثالثي", value: "h3" },
        { title: "اقتباس", value: "blockquote" },
      ],
      marks: {
        decorators: [
          { title: "Bold", value: "strong" },
          { title: "Italic", value: "em" },
          { title: "Underline", value: "underline" },
        ],
        annotations: [
          {
            title: "رابط",
            name: "link",
            type: "object",
            fields: [
              {
                name: "href",
                title: "URL",
                type: "url",
              },
              {
                name: "blank",
                title: "فتح في نافذة جديدة",
                type: "boolean",
                initialValue: true,
              },
            ],
          },
        ],
      },
    }),
    defineArrayMember({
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
    defineArrayMember({
      type: "object",
      name: "youtube",
      title: "فيديو يوتيوب",
      fields: [
        {
          name: "url",
          title: "رابط الفيديو",
          type: "url",
          validation: (Rule) =>
            Rule.required().uri({ scheme: ["http", "https"] }),
        },
        {
          name: "caption",
          title: "تعليق (اختياري)",
          type: "string",
        },
      ],
      preview: {
        select: { title: "url" },
        prepare({ title }) {
          return { title: title || "فيديو يوتيوب", subtitle: "YouTube" };
        },
      },
    }),
  ],
});
