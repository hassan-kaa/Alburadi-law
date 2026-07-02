import { client } from "./client";
import { isSanityConfigured } from "./env";
import {
  SERVICES_QUERY,
  SERVICE_BY_SLUG_QUERY,
  SERVICE_SLUGS_QUERY,
  TEAM_QUERY,
  TESTIMONIALS_QUERY,
  SITE_SETTINGS_QUERY,
  HOME_PAGE_QUERY,
  ABOUT_PAGE_QUERY,
  FAQS_QUERY,
  MEDIA_SECTION_QUERY,
} from "./queries";

export type Step = { title: string; description: string };

export type SanityService = {
  _id: string;
  title: string;
  titleEn?: string;
  slug: string;
  description: string;
  descriptionEn?: string;
  icon: string;
  problem: string;
  problemEn?: string;
  solution: string;
  solutionEn?: string;
  steps: Step[];
  stepsEn?: Step[];
};

export type SanityTeamMember = {
  _id: string;
  name: string;
  nameEn?: string;
  role: string;
  roleEn?: string;
  bio: string;
  bioEn?: string;
  tags?: string[];
  tagsEn?: string[];
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  photo?: any;
};

export type SanityTestimonial = {
  _id: string;
  quote: string;
  quoteEn?: string;
  author: string;
  authorEn?: string;
  role?: string;
  roleEn?: string;
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  avatar?: any;
};

export type SocialLink = { platform: string; url: string };

export type SiteSettings = {
  phone: string;
  email: string;
  address: string;
  addressEn?: string;
  workingHours?: string;
  workingHoursEn?: string;
  footerDescription?: string;
  footerDescriptionEn?: string;
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  logo?: any;
  socialLinks?: SocialLink[];
};

export type HomePageContent = {
  heroTag?: string;
  heroTagEn?: string;
  heroTitle: string;
  heroTitleEn?: string;
  heroSubtitle?: string;
  heroSubtitleEn?: string;
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  heroBackgroundImage?: any;
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  heroSideImage?: any;
};

export type AboutValue = {
  title: string;
  titleEn?: string;
  body: string;
  bodyEn?: string;
  icon: string;
};

export type AboutPageContent = {
  heroTitle: string;
  heroTitleEn?: string;
  heroSubtitle?: string;
  heroSubtitleEn?: string;
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  heroImage?: any;
  values?: AboutValue[];
};

export type SanityFaq = {
  _id: string;
  question: string;
  questionEn?: string;
  answer: string;
  answerEn?: string;
};

export type LinkedinPost = {
  title: string;
  titleEn?: string;
  url: string;
};

export type MediaSectionContent = {
  enabled?: boolean;
  heading?: string;
  headingEn?: string;
  subtitle?: string;
  subtitleEn?: string;
  showName?: string;
  showNameEn?: string;
  quote?: string;
  quoteEn?: string;
  youtubeUrl?: string;
  linkedinPosts?: LinkedinPost[];
};

export const DEFAULT_SITE_SETTINGS: SiteSettings = {
  phone: "+966 500 000 000",
  email: "info@albaradi-law.com",
  address: "الرياض، حي المروج، طريق الملك فهد",
  addressEn: "Al-Muruj District, King Fahd Road, Riyadh",
  workingHours: "الأحد – الخميس: 9 ص – 5 م",
  workingHoursEn: "Sunday – Thursday: 9 AM – 5 PM",
  footerDescription:
    "مكتب رائد في تقديم الخدمات القانونية والاستشارية في المملكة العربية السعودية، نسعى للتميز والعدالة.",
  footerDescriptionEn:
    "A leading firm providing legal and advisory services across Saudi Arabia, committed to excellence and justice.",
  socialLinks: [],
};

export const DEFAULT_HOME_PAGE: HomePageContent = {
  heroTag: "شريككم القانوني الموثوق",
  heroTagEn: "Your trusted legal partner",
  heroTitle: "نخبة من المستشارين القانونيين لحماية مصالحكم",
  heroTitleEn: "Elite legal counsel to protect your interests",
  heroSubtitle:
    "نقدم حلولاً قانونية متكاملة تضمن حماية حقوقكم ومصالحكم بأعلى معايير المهنية والاحترافية العالمية، من خلال نخبة من المستشارين القانونيين.",
  heroSubtitleEn:
    "We provide comprehensive legal solutions that safeguard your rights and interests to the highest standards of professionalism, delivered by an elite team of legal consultants.",
};

export const DEFAULT_ABOUT_PAGE: AboutPageContent = {
  heroTitle: "نحن هنا لمساعدتك",
  heroTitleEn: "We're here to help",
  heroSubtitle: "تعرف على مكتب عبدالله البرادي للمحاماة والاستشارات القانونية",
  heroSubtitleEn: "Get to know Abdullah Al-Buradi Law Firm & Legal Consultancy",
  values: [
    {
      title: "رسالتنا",
      titleEn: "Our Mission",
      body: "تقديم خدمات قانونية متكاملة تجمع بين الاحترافية والنزاهة، وضمان حصول كل موكل على تمثيل قانوني عادل وفاعل يحفظ حقوقه ويحقق مصالحه وفقاً لأحكام الشريعة الإسلامية والأنظمة المعمول بها في المملكة العربية السعودية.",
      bodyEn:
        "To deliver comprehensive legal services that combine professionalism and integrity, ensuring every client receives fair and effective representation that protects their rights and interests in accordance with Islamic Sharia and the laws of Saudi Arabia.",
      icon: "Goal",
    },
    {
      title: "رؤيتنا",
      titleEn: "Our Vision",
      body: "أن نكون المرجع القانوني الأول في المملكة العربية السعودية، ونموذجاً يُحتذى به في تقديم الخدمات القانونية المتميزة. نسعى إلى بناء علاقات طويلة الأمد مع موكلينا قائمة على الثقة والاحترام المتبادل وتحقيق العدالة.",
      bodyEn:
        "To be the leading legal reference in Saudi Arabia and a model for excellence in legal services. We strive to build long-term relationships with our clients grounded in trust, mutual respect, and justice.",
      icon: "Eye",
    },
  ],
};

export async function getServices(): Promise<SanityService[]> {
  if (!isSanityConfigured) return [];
  try {
    return await client.fetch(SERVICES_QUERY);
  } catch {
    return [];
  }
}

export async function getServiceBySlug(
  slug: string
): Promise<SanityService | null> {
  if (!isSanityConfigured) return null;
  try {
    return await client.fetch(SERVICE_BY_SLUG_QUERY, { slug });
  } catch {
    return null;
  }
}

export async function getServiceSlugs(): Promise<{ slug: string }[]> {
  if (!isSanityConfigured) return [];
  try {
    return await client.fetch(SERVICE_SLUGS_QUERY);
  } catch {
    return [];
  }
}

export async function getTeam(): Promise<SanityTeamMember[]> {
  if (!isSanityConfigured) return [];
  try {
    return await client.fetch(TEAM_QUERY);
  } catch {
    return [];
  }
}

export async function getTestimonials(): Promise<SanityTestimonial[]> {
  if (!isSanityConfigured) return [];
  try {
    return await client.fetch(TESTIMONIALS_QUERY);
  } catch {
    return [];
  }
}

export async function getSiteSettings(): Promise<SiteSettings | null> {
  if (!isSanityConfigured) return null;
  try {
    return await client.fetch(SITE_SETTINGS_QUERY);
  } catch {
    return null;
  }
}

export async function getHomePage(): Promise<HomePageContent | null> {
  if (!isSanityConfigured) return null;
  try {
    return await client.fetch(HOME_PAGE_QUERY);
  } catch {
    return null;
  }
}

export async function getAboutPage(): Promise<AboutPageContent | null> {
  if (!isSanityConfigured) return null;
  try {
    return await client.fetch(ABOUT_PAGE_QUERY);
  } catch {
    return null;
  }
}

export async function getFaqs(): Promise<SanityFaq[]> {
  if (!isSanityConfigured) return [];
  try {
    return await client.fetch(FAQS_QUERY);
  } catch {
    return [];
  }
}

export async function getMediaSection(): Promise<MediaSectionContent | null> {
  if (!isSanityConfigured) return null;
  try {
    return await client.fetch(MEDIA_SECTION_QUERY);
  } catch {
    return null;
  }
}
