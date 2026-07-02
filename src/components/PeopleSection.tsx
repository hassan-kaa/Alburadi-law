import { getTranslations, getLocale } from "next-intl/server";
import PeopleCard from "@/components/PeopleCard";
import SectionHeading from "@/components/SectionHeading";
import Reveal from "@/components/Reveal";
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

  if (team.length === 0) return null;

  const members = team.map((member) => ({
    id: member._id,
    name: pick(loc, member.name, member.nameEn),
    role: pick(loc, member.role, member.roleEn),
    bio: pick(loc, member.bio, member.bioEn),
    tags: (loc === "en" && member.tagsEn?.length ? member.tagsEn : member.tags) ?? [],
    image: member.photo ? urlFor(member.photo).width(600).url() : undefined,
  }));

  return (
    <section id="team" className="bg-ink py-20 lg:py-28">
      <div className="px-6 lg:px-10 max-w-7xl mx-auto">
        <Reveal>
          <SectionHeading title={tSections("teamTitle")} />
        </Reveal>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {members.map((member, i) => (
            <Reveal key={member.id} delay={(i % 3) * 120}>
              <PeopleCard {...member} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
