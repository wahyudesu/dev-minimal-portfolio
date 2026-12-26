import assert from "node:assert/strict";
import { test } from "node:test";
import {
  aboutPage,
  agentWhenToUse,
  buildOrganizationNode,
  contactPage,
  homeAbout,
  privacyPage,
  renderHomeMarkdown,
  renderNotFoundMarkdown,
  renderPageMarkdown,
} from "../src/lib/agent-docs.ts";

const homeInput = {
  name: "Wahyu Ikbal Maulana",
  role: "AI/ML Engineer",
  location: "Surabaya, Indonesia",
  intro: ["First paragraph.", "Second paragraph."],
  email: "why@wahyuikbal.com",
  links: [
    { label: "About", url: "https://wahyuikbal.com/about" },
    { label: "Contact", url: "https://wahyuikbal.com/contact" },
  ],
};

test("404 markdown explains the error and links to discovery files", () => {
  const body = renderNotFoundMarkdown("/some-path-that-does-not-exist");
  assert.ok(body.length >= 20, "body must be at least 20 characters");
  assert.match(body, /^# Page not found/);
  assert.match(body, /\/some-path-that-does-not-exist/);
  assert.match(body, /https:\/\/wahyuikbal\.com\/llms\.txt/);
  assert.match(body, /https:\/\/wahyuikbal\.com\/sitemap\.xml/);
});

test("404 markdown cannot break out of its code span", () => {
  const body = renderNotFoundMarkdown("/x`\n# injected");
  assert.ok(!body.includes("`\n# injected"));
  assert.match(body, /# Page not found/);
});

test("home markdown has one H1, the person, and the key links", () => {
  const body = renderHomeMarkdown(homeInput);
  const h1 = body.match(/^# /gm) ?? [];
  assert.equal(h1.length, 1, "exactly one H1");
  assert.match(body, /Wahyu Ikbal Maulana/);
  assert.match(body, /Surabaya, Indonesia/);
  assert.match(body, /## Key pages/);
  assert.match(body, /\]\(https:\/\/wahyuikbal\.com\/about\)/);
  assert.ok(!body.includes("<html"));
});

test("home markdown includes the long-form about content", () => {
  const body = renderHomeMarkdown(homeInput);
  for (const heading of [
    "Background",
    "Speaking and training",
    "How he works",
  ]) {
    assert.match(body, new RegExp(`## ${heading}`));
  }
  assert.ok(body.length > 2500, "long-form content is present");
});

test("page markdown keeps heading order and bullets", () => {
  const body = renderPageMarkdown(contactPage);
  assert.match(body, /^# Contact/);
  assert.match(body, /## What to include/);
  assert.match(body, /- The problem or outcome you have in mind\./);
  assert.ok(body.endsWith("\n"));
});

test("trust pages carry at least 500 characters of copy", () => {
  for (const page of [aboutPage, contactPage, privacyPage]) {
    const body = renderPageMarkdown(page);
    assert.ok(body.length >= 500, `${page.url} body is too short`);
  }
});

test("homepage about blocks are substantive", () => {
  const chars = homeAbout
    .flatMap((block) => [...block.body, ...(block.bullets ?? [])])
    .join(" ").length;
  assert.ok(chars >= 2000, `expected long-form copy, got ${chars}`);
});

test("agent guidance names concrete jobs and entry points", () => {
  assert.match(agentWhenToUse, /## When to use this site/);
  assert.match(agentWhenToUse, /RAG/);
  assert.match(agentWhenToUse, /speaker or trainer/);
  assert.match(agentWhenToUse, /Start with this file for the index/);
});

test("organization node has email, postal address, and a contact point", () => {
  const node = buildOrganizationNode({
    name: "Wahyu Ikbal Maulana — AI Engineering",
    url: "https://wahyuikbal.com",
    email: "why@wahyuikbal.com",
    locality: "Surabaya",
    region: "East Java",
    country: "ID",
    languages: ["en", "id"],
  });
  assert.equal(node["@type"], "Organization");
  assert.equal(node.email, "why@wahyuikbal.com");
  assert.equal(node.address["@type"], "PostalAddress");
  assert.equal(node.address.addressLocality, "Surabaya");
  assert.equal(node.contactPoint[0]["@type"], "ContactPoint");
  assert.equal(node.contactPoint[0].email, "why@wahyuikbal.com");
});
