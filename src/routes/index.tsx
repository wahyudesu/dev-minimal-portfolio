import { createFileRoute } from "@tanstack/react-router";
import { SectionHeading } from "@/components/blocks";
import { BrandLink } from "@/components/brand-mark";
import { ArticleList } from "@/components/section/article-list";
import {
  ContributionGraph,
  FeaturedRepos,
} from "@/components/section/contribution-graph";
import { CredentialList } from "@/components/section/credential-list";
import { ExperienceFan } from "@/components/section/experience-fan";
import { ProfileConnections } from "@/components/section/profile-connections";
import { SpeakingList } from "@/components/section/speaking-list";
import { SuggestionBar } from "@/components/section/suggestion-bar";
import { WorkCarousel } from "@/components/section/work-carousel";
import { SiteFooter, SiteHeader } from "@/components/site-chrome";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Component as HoverLink } from "@/components/ui/hover-link-animation";
import { Separator } from "@/components/ui/separator";
import {
  currentCompany,
  previousCompanies,
  profile,
  sections,
} from "@/data/portfolio";
import { loadHomeData } from "@/server/portfolio";
import { loadWorkItems } from "@/server/work";

export const Route = createFileRoute("/")({
  loader: async () => {
    const [home, workItems] = await Promise.all([
      loadHomeData(),
      loadWorkItems(),
    ]);
    return { ...home, workItems };
  },
  component: HomePage,
});

function HomePage() {
  const { articles, contributions, socialCounts, workItems } =
    Route.useLoaderData();

  return (
    <div className="flex min-h-screen flex-col">
      <SiteHeader />

      <main className="flex-1">
        <div className="page-width pt-10 sm:pt-14">
          <section aria-label="Introduction" className="pb-6">
            <div className="flex items-center gap-4">
              <Avatar className="size-8 rounded-xl sm:size-12">
                <AvatarImage
                  src={profile.avatar}
                  alt={profile.name}
                  loading="eager"
                  decoding="async"
                />
                <AvatarFallback className="rounded-xl">WIM</AvatarFallback>
              </Avatar>
              <div className="min-w-0">
                <h1 className="font-heading text-lg tracking-normal text-foreground sm:text-xl">
                  {profile.name}
                </h1>
                <p className="text-xs font-medium text-muted-foreground">
                  {profile.role} · {profile.location}
                </p>
              </div>
            </div>
            <div className="mt-8 max-w-2xl space-y-7 leading-relaxed text-muted-foreground sm:mt-10">
              {profile.intro.map((paragraph) => (
                <p
                  key={paragraph.map((part) => part.text).join("")}
                  className="text-base"
                >
                  {paragraph.map((part) =>
                    "href" in part ? (
                      <HoverLink
                        key={part.text}
                        as="a"
                        href={part.href}
                        highlightColor="var(--background)"
                        className="text-foreground"
                      >
                        {part.text}
                      </HoverLink>
                    ) : (
                      <span key={part.text}>{part.text}</span>
                    ),
                  )}
                </p>
              ))}
            </div>
            <div className="mt-8 flex flex-col gap-4 text-sm text-muted-foreground sm:mt-10 sm:flex-row sm:items-start sm:justify-between sm:gap-8">
              <p className="flex flex-wrap items-center gap-x-2 gap-y-1.5">
                <span>{profile.currentLabel}</span>
                <BrandLink brand={currentCompany} size="xs" />
              </p>
              <p className="flex flex-wrap items-center gap-x-2 gap-y-1.5 sm:max-w-[26rem] sm:justify-end">
                <span>{profile.previousLabel}</span>
                {previousCompanies.map((company) => (
                  <BrandLink key={company.name} brand={company} size="xs" />
                ))}
              </p>
            </div>
          </section>

          <div className="my-6">
            <Separator />
          </div>

          <ProfileConnections counts={socialCounts} />

          <div className="mt-16 sm:mt-24">
            <SectionHeading
              title={sections.work.title}
              badge={<Badge variant="outline">In progress</Badge>}
            />

            <WorkCarousel items={workItems} />

            <div className="pt-16 sm:pt-24">
              <FeaturedRepos />
              <ContributionGraph data={contributions} />
            </div>
          </div>

          {/* Speaking spills wider than the page-width sections around it. */}
          <div className="-mx-5 overflow-x-clip pt-10 pb-10 sm:-mx-8 sm:pt-12 sm:pb-12">
            <ExperienceFan />
          </div>

          <SpeakingList />

          <CredentialList />

          <ArticleList articles={articles} />

          <SuggestionBar />
        </div>
      </main>

      <SiteFooter />
    </div>
  );
}
