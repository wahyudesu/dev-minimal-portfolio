import { BrandLink } from "@/components/brand-mark";
import { SocialGlyph } from "@/components/social-icons";
import { HelpPopover } from "@/components/ui/help-popover";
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
  const label = `${social.label} · ${followers} followers`;
  const badge =
    "inline-flex items-center gap-1.5 rounded-full border border-border bg-background px-2.5 py-1 text-xs text-muted-foreground transition-colors hover:text-foreground";
  const content = (
    <>
      <SocialGlyph name={social.icon} className="size-3" />
      <span className="tabular-nums">{followers}</span>
    </>
  );

  const badgeElement = social.href ? (
    <a
      href={social.href}
      target="_blank"
      rel="noreferrer"
      className={badge}
      aria-label={label}
    >
      {content}
    </a>
  ) : (
    <span className={`${badge} opacity-60`}>{content}</span>
  );

  if (!social.username) return badgeElement;

  return (
    <HelpPopover
      title={social.label}
      description={social.username}
      align="start"
    >
      {badgeElement}
    </HelpPopover>
  );
}

/** Socials on the left, featured brands on the right. */
export function ProfileConnections({ counts }: { counts: SocialCounts }) {
  return (
    <div className="flex flex-col gap-5 sm:flex-row sm:items-start sm:justify-between sm:gap-8">
      <div className="max-w-[19rem]">
        <p className="mb-2 text-xs font-medium text-muted-foreground">
          Connect with me
        </p>
        <div className="flex flex-wrap gap-1.5">
          {socials.map((social) => (
            <SocialButton
              key={social.label}
              social={social}
              followers={counts[social.label] ?? social.followers}
            />
          ))}
        </div>
      </div>

      <div className="sm:max-w-[45%] sm:text-right">
        <p className="text-xs text-muted-foreground">
          {profile.collaborationLabel}
        </p>
        <div className="mt-2 flex flex-wrap items-center gap-x-3 gap-y-1.5 sm:justify-end">
          {collaborations.map((collaboration) =>
            collaboration.href ? (
              <BrandLink
                key={collaboration.name}
                brand={collaboration}
                size="xs"
                className="gap-1 text-xs text-muted-foreground hover:text-foreground"
              />
            ) : (
              <span
                key={collaboration.name}
                className="text-xs text-muted-foreground/60"
                title={`${collaboration.name}: link coming soon`}
              >
                {collaboration.name}
              </span>
            ),
          )}
        </div>
      </div>
    </div>
  );
}
