import type { Faq } from "@/data/aeo";

/**
 * Semantic Q&A. Rendered as a definition list so the question and answer are
 * both in the HTML — no accordion, no client JS.
 */
export function FaqList({ items }: { items: Faq[] }) {
  return (
    <dl className="divide-y divide-border border-t border-border">
      {items.map((item) => (
        <div key={item.q} className="py-4 sm:py-5">
          <dt className="text-sm font-medium text-foreground">{item.q}</dt>
          <dd className="mt-1.5 max-w-2xl text-sm leading-relaxed text-muted-foreground">
            {item.a}
          </dd>
        </div>
      ))}
    </dl>
  );
}
