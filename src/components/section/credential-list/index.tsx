import { ArrowUpRight } from "lucide-react";
import { SectionHeading } from "@/components/blocks";
import { type Credential, credentials, sections } from "@/data/portfolio";

function CredentialRow({ credential }: { credential: Credential }) {
  const className =
    "relative -mx-3 flex flex-col gap-2 px-3 py-5 sm:grid sm:grid-cols-[10rem_minmax(0,1fr)_auto] sm:items-start sm:gap-10 sm:py-6";

  const content = (
    <>
      <p className="order-2 text-xs tabular-nums text-muted-foreground sm:order-1">
        {credential.date}
      </p>
      <div className="order-1 min-w-0 sm:order-2">
        <h3 className="text-base leading-snug font-semibold sm:text-lg">
          {credential.title}
        </h3>
        <p className="mt-1.5 text-sm text-muted-foreground">
          {credential.issuer}
        </p>
      </div>
      {credential.href ? (
        <ArrowUpRight className="order-3 absolute right-3 top-5 size-4 shrink-0 text-muted-foreground transition-[color,transform] duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-foreground sm:static sm:mt-0 sm:size-5" />
      ) : null}
    </>
  );

  if (credential.href) {
    return (
      <a
        href={credential.href}
        target="_blank"
        rel="noreferrer"
        className={`${className} group transition-colors hover:bg-muted/60`}
      >
        {content}
      </a>
    );
  }
  return <div className={className}>{content}</div>;
}

export function CredentialList() {
  return (
    <section
      id="credentials"
      aria-label={sections.credentials.title}
      className="py-12 sm:py-16"
    >
      <SectionHeading title={sections.credentials.title} />
      <div className="divide-y divide-border border-t border-border">
        {credentials.map((credential) => (
          <CredentialRow key={credential.title} credential={credential} />
        ))}
      </div>
    </section>
  );
}
