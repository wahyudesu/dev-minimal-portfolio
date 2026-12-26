import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { FaqList } from "@/components/section/faq";
import { SiteFooter, SiteHeader } from "@/components/site-chrome";
import { Separator } from "@/components/ui/separator";
import { speakingFaq, speakingFormats, speakingTopics } from "@/data/aeo";
import { profile, talks } from "@/data/portfolio";
import {
  breadcrumbNode,
  eventNodes,
  faqNode,
  jsonLd,
  serviceNodes,
} from "@/lib/schema";
import { siteUrl, workPublished } from "@/lib/shared";

const path = "/pembicara-ai";
const title =
  "AI Speaker Surabaya — Pembicara & Trainer AI | Wahyu Ikbal Maulana";
const description =
  "AI speaker dan trainer di Surabaya. 8 sesi untuk kampus, komunitas teknologi, dan perusahaan — topik AI agent, data science, dan membangun produk AI yang dipakai.";

export const Route = createFileRoute("/pembicara-ai")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:type", content: "website" },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:url", content: `${siteUrl}${path}` },
      { property: "og:image", content: `${siteUrl}/og` },
      { property: "og:locale", content: "id_ID" },
    ],
    links: [
      { rel: "canonical", href: `${siteUrl}${path}` },
      ...(workPublished
        ? [
            {
              rel: "alternate",
              type: "text/markdown",
              href: `${siteUrl}/llms-full.txt`,
              title: "Full site as markdown",
            },
          ]
        : []),
    ],
    scripts: jsonLd(
      breadcrumbNode([
        { name: "Beranda", path: "/" },
        { name: "AI Speaker", path },
      ]),
      faqNode(path, speakingFaq),
      ...serviceNodes(path, [
        {
          id: "speaking",
          name: "AI speaking & training",
          description:
            "Tech talk, workshop hands-on, dan corporate training tentang AI agent, data science, dan AI engineering.",
        },
      ]),
      ...eventNodes(talks),
    ),
  }),
  component: SpeakingPage,
});

function SpeakingPage() {
  return (
    <div className="flex min-h-screen shrink-0 flex-col">
      <SiteHeader />

      <main className="flex-1">
        <div className="page-width py-8 sm:py-14">
          <nav
            aria-label="Breadcrumb"
            className="mb-4 flex items-center gap-2 text-xs text-muted-foreground"
          >
            <Link to="/" className="hover:text-foreground">
              Beranda
            </Link>
            <span aria-hidden="true">/</span>
            <span aria-current="page">AI Speaker</span>
          </nav>

          <p className="text-xs font-medium tracking-wide text-muted-foreground uppercase">
            AI Speaker · Surabaya
          </p>
          <h1 className="mt-2 max-w-3xl font-heading text-2xl leading-tight font-normal tracking-normal text-balance text-foreground sm:text-4xl">
            AI Speaker & Trainer untuk Event, Kampus, dan Perusahaan
          </h1>
          <div className="mt-4 max-w-2xl space-y-3 text-base leading-relaxed text-muted-foreground">
            <p>
              Wahyu Ikbal Maulana — AI/ML Engineer di Surabaya yang sudah
              mengisi 8 sesi sebagai pembicara dan trainer sejak 2025. Materinya
              soal AI agent, data science, dan cara membangun produk AI yang
              benar-benar dipakai.
            </p>
            <p>
              Audiensnya beragam: mahasiswa, komunitas teknologi, dan tim
              perusahaan. Semua sesi memakai studi kasus nyata dari pekerjaan
              sehari-hari sebagai ML Engineer di Insignia.ai.
            </p>
          </div>

          <div className="mt-8">
            <Separator />
          </div>

          <section aria-labelledby="topik" className="mt-10 sm:mt-14">
            <h2
              id="topik"
              className="font-heading text-xl font-normal tracking-normal text-foreground sm:text-2xl"
            >
              Topik yang dibawakan
            </h2>
            <ul className="mt-6 grid gap-4 sm:grid-cols-2 sm:gap-6">
              {speakingTopics.map((topic) => (
                <li
                  key={topic.title}
                  className="rounded-xl border border-border p-5"
                >
                  <h3 className="text-sm font-medium text-foreground">
                    {topic.title}
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">
                    {topic.description}
                  </p>
                  <p className="mt-3 text-xs text-muted-foreground">
                    {topic.event}
                  </p>
                </li>
              ))}
            </ul>
          </section>

          <section aria-labelledby="riwayat" className="mt-12 sm:mt-16">
            <h2
              id="riwayat"
              className="font-heading text-xl font-normal tracking-normal text-foreground sm:text-2xl"
            >
              Riwayat mengisi acara
            </h2>
            <p className="mt-2 max-w-2xl text-sm leading-relaxed text-muted-foreground">
              Delapan sesi, tujuh penyelenggara, 2025–2026. Setiap baris
              menautkan ke pengumuman atau rekaman acaranya.
            </p>
            <ul className="mx-auto mt-6 max-w-2xl divide-y divide-border border-t border-border">
              {talks.map((talk) => (
                <li
                  key={talk.image}
                  className="flex flex-col gap-1 py-4 sm:flex-row sm:items-baseline sm:justify-between sm:gap-10 sm:py-5"
                >
                  <div className="min-w-0">
                    <h3 className="text-sm leading-snug text-foreground">
                      {talk.href ? (
                        <a
                          href={talk.href}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex items-center gap-1 underline-offset-4 hover:underline"
                        >
                          {talk.title}
                          <ArrowUpRight className="size-3.5 shrink-0" />
                        </a>
                      ) : (
                        talk.title
                      )}
                    </h3>
                    <p className="text-sm text-muted-foreground">
                      {talk.community}
                    </p>
                  </div>
                  <p className="shrink-0 text-xs tabular-nums text-muted-foreground">
                    {talk.date}
                  </p>
                </li>
              ))}
            </ul>
          </section>

          <section aria-labelledby="format" className="mt-12 sm:mt-16">
            <h2
              id="format"
              className="font-heading text-xl font-normal tracking-normal text-foreground sm:text-2xl"
            >
              Format sesi
            </h2>
            <dl className="mt-6 grid gap-4 sm:grid-cols-2 sm:gap-6">
              {speakingFormats.map((format) => (
                <div
                  key={format.name}
                  className="rounded-xl border border-border p-5"
                >
                  <dt className="text-sm font-medium text-foreground">
                    {format.name}
                  </dt>
                  <dd className="mt-1.5 text-sm leading-relaxed text-muted-foreground">
                    {format.detail}
                  </dd>
                </div>
              ))}
            </dl>
          </section>

          <section aria-labelledby="faq" className="mt-12 sm:mt-16">
            <h2
              id="faq"
              className="font-heading text-xl font-normal tracking-normal text-foreground sm:text-2xl"
            >
              Pertanyaan yang sering muncul
            </h2>
            <div className="mt-5">
              <FaqList items={speakingFaq} />
            </div>
          </section>

          <section
            aria-labelledby="undang"
            className="mt-12 rounded-xl border border-border bg-paper-soft p-6 sm:mt-16 sm:p-8"
          >
            <h2
              id="undang"
              className="font-heading text-xl font-normal tracking-normal text-foreground sm:text-2xl"
            >
              Undang untuk acara berikutnya
            </h2>
            <p className="mt-2 max-w-2xl text-sm leading-relaxed text-muted-foreground">
              Sertakan tanggal, durasi, audiens, dan topik yang diinginkan. Jika
              topiknya belum ada di daftar, materi bisa disusun dari nol sesuai
              kebutuhan acara.
            </p>
            <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-3 text-sm">
              <a
                href={profile.email}
                className="inline-flex items-center gap-2 rounded-full bg-primary px-4 py-2 font-medium text-primary-foreground transition-colors hover:bg-primary/85"
              >
                {profile.email.replace(/^mailto:/, "")}
              </a>
              <Link
                to="/jasa-ai"
                className="inline-flex items-center gap-1.5 text-foreground underline underline-offset-4"
              >
                Lihat layanan implementasi AI
                <ArrowRight className="size-4" />
              </Link>
            </div>
          </section>

          <p className="mt-10 text-xs leading-relaxed text-muted-foreground">
            Halaman ini juga tersedia untuk mesin pencari AI melalui{" "}
            <a href="/llms.txt" className="underline underline-offset-4">
              /llms.txt
            </a>
            .
          </p>
        </div>
      </main>

      <SiteFooter />
    </div>
  );
}
