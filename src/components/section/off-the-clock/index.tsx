import {
  ArrowUpRight,
  BadgeCheck,
  BarChart3,
  Heart,
  MessageCircle,
  Repeat2,
} from "lucide-react";
import { SectionTitle } from "@/components/blocks";
import { offTheClock } from "@/data/portfolio";

/** Color wash standing in for a photo until real images are dropped in. */
function placeholder(tint: string) {
  return {
    backgroundColor: tint,
    backgroundImage:
      "radial-gradient(120% 120% at 18% 12%, oklch(1 0 0 / 0.22), transparent 55%), radial-gradient(90% 90% at 85% 88%, oklch(1 0 0 / 0.1), transparent 60%)",
  };
}

function TileArt({
  tint,
  image,
  className,
}: {
  tint: string;
  image?: string;
  className?: string;
}) {
  if (image) {
    return (
      <img
        src={image}
        alt=""
        loading="lazy"
        decoding="async"
        className={`absolute inset-0 size-full object-cover ${className ?? ""}`}
      />
    );
  }
  return (
    <div
      aria-hidden
      className={`absolute inset-0 ${className ?? ""}`}
      style={placeholder(tint)}
    />
  );
}

function Arrow() {
  return (
    <ArrowUpRight className="size-4 shrink-0 text-muted-foreground transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
  );
}

export function OffTheClock() {
  const { feature, playing, visited, quote, note } = offTheClock;

  return (
    <section id="off-the-clock" aria-label={offTheClock.label}>
      <SectionTitle title={offTheClock.label} />

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3 sm:gap-5">
        {/* Feature tile */}
        <div className="relative flex min-h-72 flex-col justify-end overflow-hidden rounded-2xl p-5 text-white sm:col-span-2 sm:row-span-2 sm:min-h-96">
          <TileArt tint={feature.tint} image={feature.image} />
          <div
            aria-hidden
            className="absolute inset-0 bg-linear-to-t from-black/75 via-black/20 to-transparent"
          />
          <div className="relative">
            <h3 className="text-base font-semibold sm:text-lg">
              {feature.title}
            </h3>
            <p className="mt-1 text-xs text-white/75 sm:text-sm">
              {feature.meta}
            </p>
          </div>
        </div>

        {/* Playing now */}
        <a
          href={playing.href}
          target="_blank"
          rel="noreferrer"
          className="group flex flex-col overflow-hidden rounded-2xl border border-border bg-card sm:col-start-3 sm:row-start-1"
        >
          <div className="relative aspect-[4/3] w-full overflow-hidden">
            <TileArt tint={playing.tint} image={playing.image} />
          </div>
          <div className="flex items-start justify-between gap-3 p-4">
            <div className="min-w-0">
              <p className="text-xs text-muted-foreground">{playing.label}</p>
              <h3 className="mt-0.5 truncate text-sm font-medium text-foreground">
                {playing.title}
              </h3>
            </div>
            <Arrow />
          </div>
        </a>

        {/* Visited */}
        <a
          href={visited.href}
          target="_blank"
          rel="noreferrer"
          className="group flex flex-col overflow-hidden rounded-2xl border border-border bg-card sm:col-start-3 sm:row-start-2"
        >
          <div className="relative aspect-[4/3] w-full overflow-hidden">
            <TileArt tint={visited.tint} image={visited.image} />
          </div>
          <div className="flex items-start justify-between gap-3 p-4">
            <div className="min-w-0">
              <h3 className="truncate text-sm font-medium text-foreground">
                {visited.title}
              </h3>
              <p className="text-xs text-muted-foreground">{visited.meta}</p>
            </div>
            <Arrow />
          </div>
        </a>

        {/* Quote card, styled like an embedded post */}
        <a
          href={quote.href}
          target="_blank"
          rel="noreferrer"
          className="group flex flex-col justify-between gap-4 rounded-2xl bg-[#0a0a0a] p-4 text-white sm:col-span-2 sm:row-start-3"
        >
          <div className="flex items-start gap-3">
            <span
              aria-hidden
              className="grid size-9 shrink-0 place-items-center rounded-full text-xs font-semibold text-white"
              style={{ backgroundColor: quote.avatarTint }}
            >
              {quote.author.charAt(0)}
            </span>
            <div className="min-w-0">
              <p className="flex items-center gap-1 text-sm font-semibold">
                {quote.author}
                <BadgeCheck className="size-3.5 fill-sky-500 text-[#0a0a0a]" />
              </p>
              <p className="text-xs text-white/55">
                {quote.handle} · {quote.date}
              </p>
            </div>
          </div>

          <div className="space-y-2.5 text-sm leading-relaxed text-white/90">
            {quote.body.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>

          <div className="flex items-center gap-5 text-xs text-white/55">
            <span className="inline-flex items-center gap-1.5">
              <MessageCircle className="size-3.5" />
              <span className="tabular-nums">{quote.stats.replies}</span>
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Repeat2 className="size-3.5" />
              <span className="tabular-nums">{quote.stats.reposts}</span>
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Heart className="size-3.5" />
              <span className="tabular-nums">{quote.stats.likes}</span>
            </span>
            <span className="inline-flex items-center gap-1.5">
              <BarChart3 className="size-3.5" />
              <span className="tabular-nums">{quote.stats.views}</span>
            </span>
          </div>
        </a>

        {/* Note */}
        <a
          href={note.href}
          target="_blank"
          rel="noreferrer"
          className="group flex flex-col justify-between gap-4 rounded-2xl bg-muted p-4 transition-colors duration-200 hover:bg-muted/70 sm:col-start-3 sm:row-start-3"
        >
          <div>
            <h3 className="text-sm font-semibold text-foreground">
              {note.title}
            </h3>
            <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">
              {note.description}
            </p>
          </div>
          <div className="flex items-end justify-between gap-3">
            <p className="text-xs text-muted-foreground">{note.kicker}</p>
            <Arrow />
          </div>
        </a>
      </div>
    </section>
  );
}
