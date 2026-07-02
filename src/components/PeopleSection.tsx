import { getTranslations, getLocale } from "next-intl/server";
import PeopleCard from "@/components/PeopleCard";
import SectionHeading from "@/components/SectionHeading";
import { getTeam } from "@/sanity/content";
import { urlFor } from "@/sanity/image";
import { pick, type Locale } from "@/lib/locale";

export default async function PeopleSection() {
  const [team, tSections, locale] = await Promise.all([
    getTeam(),
    getTranslations("sections"),
    getLocale(),
  ]);
  const loc = locale as Locale;

  const members = team.map((member) => ({
    id: member._id,
    name: pick(loc, member.name, member.nameEn),
    role: pick(loc, member.role, member.roleEn),
    bio: pick(loc, member.bio, member.bioEn),
    tags: (loc === "en" && member.tagsEn?.length ? member.tagsEn : member.tags) ?? [],
    image: member.photo ? urlFor(member.photo).width(400).url() : undefined,
  }));

  return (
    <section className="px-6 lg:px-10 py-10 lg:py-20 max-w-7xl mx-auto">
      <SectionHeading title={tSections("teamTitle")} />

      {/* Mobile: single column */}
      <div className="flex flex-col gap-6 lg:hidden">
        {members.map((member) => (
          <PeopleCard key={member.id} {...member} />
        ))}
      </div>

      {/* Desktop: 3-column grid */}
      <div className="hidden lg:grid grid-cols-3 gap-8">
        {members.map((member) => (
          <PeopleCard key={member.id} {...member} />
        ))}
      </div>
    </section>
  );
}
