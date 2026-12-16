import { BrandLink } from "@/components/brand-mark";
import { SocialGlyph } from "@/components/social-icons";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  HoverCard,
  HoverCardContent,
  HoverCardTrigger,
} from "@/components/ui/hover-card";
import {
  collaborations,
  profile,
  type Social,
  socials,
} from "@/data/portfolio";
import type { SocialCounts } from "@/lib/social-data";

/** One channel: a small badge with icon + follower count. */
function SocialButton({
  social,
  followers,
}: {
  social: Social;
  followers: string;
}) {
  const badgeElement = social.href ? (
    <Button
      variant="outline"
      size="xs"
      className="rounded-full border-transparent bg-muted hover:bg-muted/80 dark:bg-muted dark:hover:bg-muted/80"
      aria-label={`${social.label} · ${followers} followers`}
      render={<a href={social.href} target="_blank" rel="noreferrer" />}
    >
      <SocialGlyph
        name={social.icon}
        className="size-3 text-muted-foreground"
      />
      <span className="tabular-nums">{followers}</span>
    </Button>
  ) : (
    <Badge
      variant="outline"
      className="h-6 gap-1.5 border-transparent bg-muted py-0 opacity-60"
    >
      <SocialGlyph
        name={social.icon}
        className="size-3 text-muted-foreground"
      />
      <span className="tabular-nums">{followers}</span>
    </Badge>
  );

  if (!social.username) return badgeElement;

  return (
    <HoverCard>
      <HoverCardTrigger render={badgeElement} />
      <HoverCardContent
        align="start"
        sideOffset={6}
        className="w-auto px-3 py-2 text-xs"
      >
        <span className="block font-semibold">{social.label}</span>
        <span className="block text-muted-foreground">{social.username}</span>
      </HoverCardContent>
    </HoverCard>
  );
}

/** Socials on the left, featured brands on the right. */
export function ProfileConnections({ counts }: { counts: SocialCounts }) {
  return (
    <div className="flex flex-col gap-4 sm:grid sm:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] sm:items-start sm:gap-2">
      <div>
        <p className="mb-2 text-xs font-medium text-muted-foreground">
          Connect with me
        </p>
        <div className="flex flex-wrap gap-1">
          {socials.map((social) => (
            <SocialButton
              key={social.label}
              social={social}
              followers={counts[social.label] ?? social.followers}
            />
          ))}
        </div>
      </div>

      <div className="sm:min-w-0 sm:text-right">
        <p className="text-xs text-muted-foreground">
          {profile.collaborationLabel}
        </p>
        <div className="mt-2 flex flex-wrap items-center gap-x-1.5 gap-y-1 sm:justify-end">
          {collaborations.map((collaboration) =>
            collaboration.href ? (
              <BrandLink
                key={collaboration.name}
                brand={collaboration}
                size="xs"
                className="gap-1 text-xs text-muted-foreground [&_[data-slot=avatar]]:size-3.5"
              />
            ) : (
              <HoverCard key={collaboration.name}>
                <HoverCardTrigger
                  render={<span className="text-xs text-muted-foreground" />}
                >
                  {collaboration.name}
                </HoverCardTrigger>
                <HoverCardContent
                  sideOffset={6}
                  className="w-auto px-3 py-2 text-xs"
                >
                  {collaboration.name}: link coming soon
                </HoverCardContent>
              </HoverCard>
            ),
          )}
        </div>
      </div>
    </div>
  );
}
