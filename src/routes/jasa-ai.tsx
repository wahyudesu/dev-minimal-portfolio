import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { FaqList } from "@/components/section/faq";
import { SiteFooter, SiteHeader } from "@/components/site-chrome";
import { Separator } from "@/components/ui/separator";
import { proofStats, serviceSteps, services, servicesFaq } from "@/data/aeo";
import { profile } from "@/data/portfolio";
import { breadcrumbNode, faqNode, jsonLd, serviceNodes } from "@/lib/schema";
import { siteUrl, workPublished } from "@/lib/shared";

const path = "/jasa-ai";
const title = "Jasa AI Engineer Surabaya — Implementasi AI, RAG & Automation";
const description =
  "Jasa implementasi AI di Surabaya: RAG chatbot untuk dokumen internal, otomasi laporan, WhatsApp bot, dashboard UMKM, dan pelatihan data science untuk tim.";

export const Route = createFileRoute("/jasa-ai")({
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
        { name: "Jasa AI", path },
      ]),
      faqNode(path, servicesFaq),
      ...serviceNodes(path, services),
    ),
  }),
  component: ServicesPage,
});

function ServicesPage() {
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
            <span aria-current="page">Jasa AI</span>
          </nav>

          <p className="text-xs font-medium tracking-wide text-muted-foreground uppercase">
            Jasa AI · Surabaya
          </p>
          <h1 className="mt-2 max-w-3xl font-heading text-2xl leading-tight font-normal tracking-normal text-balance text-foreground sm:text-4xl">
            Jasa Implementasi AI & AI Engineer di Surabaya
          </h1>
          <div className="mt-4 max-w-2xl space-y-3 text-base leading-relaxed text-muted-foreground">
            <p>
              Wahyu Ikbal Maulana — AI/ML Engineer yang berbasis di Surabaya.
              Membantu perusahaan membangun sistem AI yang benar-benar dipakai:
              RAG chatbot, otomasi laporan, WhatsApp bot, dan dashboard
              analitik.
            </p>
            <p>
              Pendekatannya production-first. Setiap sistem diukur kualitas
              jawabannya, diberi dokumentasi, dan diserahkan dengan pengetahuan
              yang tetap ada di tim — bukan demo yang berhenti setelah
              presentasi.
            </p>
          </div>

          <div className="mt-8">
            <Separator />
          </div>

          <section aria-labelledby="layanan" className="mt-10 sm:mt-14">
            <h2
              id="layanan"
              className="font-heading text-xl font-normal tracking-normal text-foreground sm:text-2xl"
            >
              Layanan
            </h2>
            <p className="mt-2 max-w-2xl text-sm leading-relaxed text-muted-foreground">
              Setiap layanan di bawah ini sudah pernah dibangun sebagai proyek
              nyata, bukan sekadar daftar kemampuan.
            </p>
            <ul className="mt-6 grid gap-4 sm:grid-cols-2 sm:gap-6">
              {services.map((service) => (
                <li
                  key={service.id}
                  className="rounded-xl border border-border p-5"
                >
                  <h3 className="text-sm font-medium text-foreground">
                    {service.name}
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">
                    {service.description}
                  </p>
                </li>
              ))}
            </ul>
          </section>

          <section aria-labelledby="cara-kerja" className="mt-12 sm:mt-16">
            <h2
              id="cara-kerja"
              className="font-heading text-xl font-normal tracking-normal text-foreground sm:text-2xl"
            >
              Cara kerja
            </h2>
            <ol className="mt-6 grid gap-4 sm:grid-cols-2 sm:gap-6">
              {serviceSteps.map((step, index) => (
                <li
                  key={step.name}
                  className="rounded-xl border border-border p-5"
                >
                  <p className="text-xs font-medium tabular-nums text-muted-foreground">
                    0{index + 1}
                  </p>
                  <h3 className="mt-1 text-sm font-medium text-foreground">
                    {step.name}
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">
                    {step.detail}
                  </p>
                </li>
              ))}
            </ol>
          </section>

          <section aria-labelledby="bukti" className="mt-12 sm:mt-16">
            <h2
              id="bukti"
              className="font-heading text-xl font-normal tracking-normal text-foreground sm:text-2xl"
            >
              Bukti
            </h2>
            <p className="mt-2 max-w-2xl text-sm leading-relaxed text-muted-foreground">
              Angka di bawah ini bisa dicek langsung di GitHub dan akun publik
              yang tertaut dari halaman ini.
            </p>
            <dl className="mt-6 grid grid-cols-2 gap-4 sm:grid-cols-4 sm:gap-6">
              {proofStats.map((stat) => (
                <div
                  key={stat.label}
                  className="rounded-xl border border-border p-4"
                >
                  <dt className="text-xs leading-relaxed text-muted-foreground">
                    {stat.label}
                  </dt>
                  <dd className="mt-2 font-heading text-xl text-foreground tabular-nums">
                    {stat.value}
                  </dd>
                </div>
              ))}
            </dl>
            {workPublished && (
              <p className="mt-4 text-sm">
                <Link
                  to="/work"
                  className="inline-flex items-center gap-1.5 text-foreground underline underline-offset-4"
                >
                  Lihat studi kasus yang sudah dikerjakan
                  <ArrowRight className="size-4" />
                </Link>
              </p>
            )}
          </section>

          <section aria-labelledby="faq" className="mt-12 sm:mt-16">
            <h2
              id="faq"
              className="font-heading text-xl font-normal tracking-normal text-foreground sm:text-2xl"
            >
              Pertanyaan yang sering muncul
            </h2>
            <div className="mt-5">
              <FaqList items={servicesFaq} />
            </div>
          </section>

          <section
            aria-labelledby="kontak"
            className="mt-12 rounded-xl border border-border bg-paper-soft p-6 sm:mt-16 sm:p-8"
          >
            <h2
              id="kontak"
              className="font-heading text-xl font-normal tracking-normal text-foreground sm:text-2xl"
            >
              Mulai dari masalahnya
            </h2>
            <p className="mt-2 max-w-2xl text-sm leading-relaxed text-muted-foreground">
              Ceritakan singkat masalah, data yang tersedia, dan tenggatnya.
              Balasan pertama berisi estimasi cakupan dan tahapan — bukan
              penawaran harga yang belum jelas isinya.
            </p>
            <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-3 text-sm">
              <a
                href={profile.email}
                className="inline-flex items-center gap-2 rounded-full bg-primary px-4 py-2 font-medium text-primary-foreground transition-colors hover:bg-primary/85"
              >
                {profile.email.replace(/^mailto:/, "")}
              </a>
              <Link
                to="/pembicara-ai"
                className="inline-flex items-center gap-1.5 text-foreground underline underline-offset-4"
              >
                Butuh speaker atau training?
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
