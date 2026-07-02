import { defineQuery } from "next-sanity";

export const POSTS_QUERY = defineQuery(`
  *[_type == "post"] | order(publishedAt desc) {
    _id,
    title,
    titleEn,
    "slug": slug.current,
    excerpt,
    excerptEn,
    category,
    publishedAt,
    mainImage
  }
`);

export const POST_BY_SLUG_QUERY = defineQuery(`
  *[_type == "post" && slug.current == $slug][0] {
    _id,
    title,
    titleEn,
    "slug": slug.current,
    excerpt,
    excerptEn,
    category,
    publishedAt,
    mainImage,
    body,
    bodyEn
  }
`);

export const POST_SLUGS_QUERY = defineQuery(`
  *[_type == "post"] { "slug": slug.current }
`);

export const SERVICES_QUERY = defineQuery(`
  *[_type == "service"] | order(order asc) {
    _id,
    title,
    titleEn,
    "slug": slug.current,
    description,
    descriptionEn,
    icon,
    problem,
    problemEn,
    solution,
    solutionEn,
    steps,
    stepsEn
  }
`);

export const SERVICE_BY_SLUG_QUERY = defineQuery(`
  *[_type == "service" && slug.current == $slug][0] {
    _id,
    title,
    titleEn,
    "slug": slug.current,
    description,
    descriptionEn,
    icon,
    problem,
    problemEn,
    solution,
    solutionEn,
    steps,
    stepsEn
  }
`);

export const SERVICE_SLUGS_QUERY = defineQuery(`
  *[_type == "service"] { "slug": slug.current }
`);

export const TEAM_QUERY = defineQuery(`
  *[_type == "teamMember"] | order(order asc) {
    _id,
    name,
    nameEn,
    role,
    roleEn,
    bio,
    bioEn,
    tags,
    tagsEn,
    photo
  }
`);

export const TESTIMONIALS_QUERY = defineQuery(`
  *[_type == "testimonial"] | order(order asc) {
    _id,
    quote,
    quoteEn,
    author,
    authorEn,
    role,
    roleEn,
    avatar
  }
`);

export const SITE_SETTINGS_QUERY = defineQuery(`
  *[_type == "siteSettings"][0] {
    phone,
    email,
    address,
    addressEn,
    workingHours,
    workingHoursEn,
    footerDescription,
    footerDescriptionEn,
    logo,
    socialLinks
  }
`);

export const HOME_PAGE_QUERY = defineQuery(`
  *[_type == "homePage"][0] {
    heroTag,
    heroTagEn,
    heroTitle,
    heroTitleEn,
    heroSubtitle,
    heroSubtitleEn,
    heroBackgroundImage,
    heroSideImage
  }
`);

export const FAQS_QUERY = defineQuery(`
  *[_type == "faqItem"] | order(order asc) {
    _id,
    question,
    questionEn,
    answer,
    answerEn
  }
`);

export const MEDIA_SECTION_QUERY = defineQuery(`
  *[_type == "mediaSection"][0] {
    enabled,
    heading,
    headingEn,
    subtitle,
    subtitleEn,
    showName,
    showNameEn,
    quote,
    quoteEn,
    youtubeUrl,
    linkedinPosts
  }
`);

export const ABOUT_PAGE_QUERY = defineQuery(`
  *[_type == "aboutPage"][0] {
    heroTitle,
    heroTitleEn,
    heroSubtitle,
    heroSubtitleEn,
    heroImage,
    values
  }
`);
