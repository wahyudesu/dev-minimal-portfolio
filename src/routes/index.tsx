import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { type CSSProperties, useRef } from "react";
import { SectionTitle } from "@/components/blocks";
import { BrandLink } from "@/components/brand-mark";
import { ArticleList } from "@/components/section/article-list";
import { FeaturedRepos } from "@/components/section/contribution-graph";
import { CredentialList } from "@/components/section/credential-list";
import { ExperienceFan } from "@/components/section/experience-fan";
import { FaqList } from "@/components/section/faq";
// import { OffTheClock } from "@/components/section/off-the-clock";
import { ProfileConnections } from "@/components/section/profile-connections";
import { SpeakingList } from "@/components/section/speaking-list";
import { SuggestionBar } from "@/components/section/suggestion-bar";
import { SiteFooter, SiteHeader } from "@/components/site-chrome";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Component as HoverLink } from "@/components/ui/hover-link-animation";
import { Separator } from "@/components/ui/separator";
import { homeFaq } from "@/data/aeo";
import {
  currentCompany,
  previousCompanies,
  profile,
  quotes,
} from "@/data/portfolio";
import { useReveal } from "@/hooks/use-reveal";
import { faqNode, jsonLd } from "@/lib/schema";
import { siteDescription, siteUrl } from "@/lib/shared";
import { loadHomeData } from "@/server/portfolio";

const title = "Wahyu Ikbal Maulana — AI Engineer & AI Speaker, Surabaya";
const quote = quotes[2];

export const Route = createFileRoute("/")({
  loader: () => loadHomeData(),
  head: () => ({
    meta: [
      { title },
      { name: "description", content: siteDescription },
      { property: "og:title", content: title },
      { property: "og:description", content: siteDescription },
      { property: "og:image", content: `${siteUrl}/og` },
    ],
    links: [{ rel: "canonical", href: siteUrl }],
    scripts: jsonLd(faqNode("/", homeFaq)),
  }),
  component: HomePage,
});

function HomePage() {
  const { articles, socialCounts } = Route.useLoaderData();
  const revealRef = useRef<HTMLDivElement>(null);
  useReveal(revealRef);

  return (
    <div className="flex min-h-screen shrink-0 flex-col">
      <SiteHeader />

      <main className="flex-1">
        <div ref={revealRef} className="page-width pt-8 sm:pt-14">
          <section aria-label="Introduction" className="pb-4">
            <div
              className="flex items-center gap-4"
              data-reveal-load
              style={{ "--reveal-delay": "100ms" } as CSSProperties}
            >
              <Avatar data-orb-anchor className="size-8 rounded-xl sm:size-12">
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
            <div className="mt-6 max-w-2xl space-y-5 leading-relaxed text-muted-foreground sm:mt-10 sm:space-y-7">
              {profile.intro.map((paragraph, index) => (
                <p
                  key={paragraph.map((part) => part.text).join("")}
                  className="text-base"
                  data-reveal-load
                  style={
                    {
                      "--reveal-delay": `${260 + index * 200}ms`,
                    } as CSSProperties
                  }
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
            <div
              className="mt-6 flex flex-col gap-4 text-sm text-muted-foreground sm:mt-10 sm:flex-row sm:items-start sm:justify-between sm:gap-8"
              data-reveal-load
              style={{ "--reveal-delay": "660ms" } as CSSProperties}
            >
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

          <section
            aria-label="What I do"
            className="mt-8 grid gap-3 sm:mt-10 sm:grid-cols-2"
            data-reveal-load
            style={{ "--reveal-delay": "760ms" } as CSSProperties}
          >
            <Link
              to="/jasa-ai"
              className="group rounded-xl border border-border p-4 transition-colors hover:bg-paper-soft sm:p-5"
            >
              <p className="text-xs tracking-wide text-muted-foreground uppercase">
                For teams
              </p>
              <p className="mt-1 text-sm font-medium text-foreground">
                AI that ships to production
              </p>
              <p className="mt-1 text-sm leading-relaxed text-muted-foreground">
                RAG chatbots, report automation, WhatsApp bots.
              </p>
              <span className="mt-3 inline-flex items-center gap-1.5 text-sm text-foreground">
                AI implementation services
                <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" />
              </span>
            </Link>
            <Link
              to="/pembicara-ai"
              className="group rounded-xl border border-border p-4 transition-colors hover:bg-paper-soft sm:p-5"
            >
              <p className="text-xs tracking-wide text-muted-foreground uppercase">
                For events
              </p>
              <p className="mt-1 text-sm font-medium text-foreground">
                Speaking & training
              </p>
              <p className="mt-1 text-sm leading-relaxed text-muted-foreground">
                AI agents, data science, and AI careers — eight sessions since
                2025.
              </p>
              <span className="mt-3 inline-flex items-center gap-1.5 text-sm text-foreground">
                AI speaker & trainer
                <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" />
              </span>
            </Link>
          </section>

          <div
            className="mt-3 mb-5"
            data-reveal-load
            style={{ "--reveal-delay": "860ms" } as CSSProperties}
          >
            <Separator />
          </div>

          <div
            className="[--reveal-delay:1000ms]"
            data-reveal={1}
            data-reveal-load
          >
            <ProfileConnections counts={socialCounts} />
          </div>

          <div
            className="mt-12 sm:mt-24 [--reveal-delay:1250ms]"
            data-reveal={2}
            data-reveal-load
          >
            <FeaturedRepos />
          </div>

          {/* The card area spills wider than the page; the heading stays in the page-width flow. */}
          <div className="pb-8 sm:pb-12" data-reveal={3}>
            <ExperienceFan />
          </div>

          <div data-reveal={4}>
            <SpeakingList />
          </div>

          <div data-reveal={5}>
            <CredentialList />
          </div>

          <div data-reveal={6}>
            <ArticleList articles={articles} />
          </div>

          <div className="mt-12 sm:mt-24" data-reveal={7}>
            <SectionTitle title="FAQ" />
            <FaqList items={homeFaq} />

            <figure className="mt-10 max-w-2xl border-l-2 border-border pl-4">
              <blockquote className="text-sm leading-relaxed text-muted-foreground italic">
                “{quote.text}”
              </blockquote>
              <figcaption className="mt-2 text-xs text-muted-foreground">
                {quote.author},{" "}
                <a
                  href={quote.source}
                  className="underline underline-offset-4"
                  target="_blank"
                  rel="noreferrer"
                >
                  {quote.role}
                </a>
              </figcaption>
            </figure>

            <p className="mt-8 max-w-2xl text-xs leading-relaxed text-muted-foreground">
              This site publishes an{" "}
              <a href="/llms.txt" className="underline underline-offset-4">
                llms.txt
              </a>{" "}
              index following the{" "}
              <a
                href="https://llmstxt.org/"
                className="underline underline-offset-4"
                target="_blank"
                rel="noreferrer"
              >
                llmstxt.org
              </a>{" "}
              convention, so AI assistants can read it accurately. The effect of
              citable, well-structured content on AI answer visibility is what
              the{" "}
              <a
                href="https://arxiv.org/abs/2311.09735"
                className="underline underline-offset-4"
                target="_blank"
                rel="noreferrer"
              >
                GEO paper
              </a>{" "}
              measures.
            </p>
          </div>

          {/* Off the clock hidden for now. */}
          {/* <div className="mt-12 sm:mt-24" data-reveal={8}>
            <OffTheClock />
          </div> */}

          {/* Contribution calendar hidden for now. */}
          <div data-reveal={9}>
            <SuggestionBar />
          </div>
        </div>
      </main>

      <SiteFooter />
    </div>
  );
}
