import assert from "node:assert/strict";
import { after, test } from "node:test";
import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { createServer } from "vite";

// Exercise the rendered React page, not a second hand-maintained copy of it.
const server = await createServer({
  server: { middlewareMode: true },
  appType: "custom",
});
after(() => server.close());
const { default: App } = await server.ssrLoadModule("/src/App.tsx");
const { experience, contact, person } = await server.ssrLoadModule(
  "/src/data/content.ts",
);
const { career, publicWork } = await server.ssrLoadModule(
  "/src/data/portfolio.ts",
);
const markup = renderToStaticMarkup(createElement(App));

test("public copy does not contain long dashes", () => {
  assert.doesNotMatch(markup.replace(/<[^>]*>/g, ""), /[—–]/);
});

test("the main content identifies the owner without relying on the footer", () => {
  const main = markup.split("<main")[1].split("</main>")[0];
  assert.ok(main.includes(person.fullName));
});

test("production experience precedes personal projects and includes the complete career", () => {
  assert.ok(
    markup.indexOf('id="experience"') < markup.indexOf('id="projects"'),
  );
  assert.equal(
    (markup.match(/class="career-role"/g) ?? []).length,
    experience.length,
  );
  for (const role of experience) {
    assert.ok(
      markup.includes(role.company),
      `Missing employer: ${role.company}`,
    );
    assert.ok(
      markup.includes(role.periodLabel),
      `Missing dates: ${role.company}`,
    );
    const presentation = career.find((item) => item.id === role.id);
    assert.ok(
      presentation.summary.length > 0,
      `Missing impact: ${role.company}`,
    );
  }
  for (const delivery of [
    "APEL",
    "Nigerian Ports Authority",
    "Africanstreams",
    "SwitchHRM",
    "Edo State Ministry of Health",
  ]) {
    assert.ok(
      markup.includes(delivery),
      `Missing production delivery: ${delivery}`,
    );
  }
});

test("public work is explicitly separated from production and links to code, not unverified demos", () => {
  const projectMarkup = markup.split('id="projects"')[1].split('id="about"')[0];
  assert.ok(projectMarkup.includes("not finished products"));
  assert.ok(projectMarkup.includes(`href="${contact.github}?tab=repositories"`));
  assert.equal(
    (projectMarkup.match(/class="project-card"/g) ?? []).length,
    publicWork.length,
  );
  for (const work of publicWork) {
    assert.match(work.repoUrl, /^https:\/\/github\.com\/Destinez\//);
    assert.ok(projectMarkup.includes(work.repoUrl));
    assert.ok(projectMarkup.includes(work.caveat));
  }
  assert.doesNotMatch(projectMarkup, /href="https?:\/\/(?!github\.com\/)/);
});

test("all internal navigation links resolve to unique targets", () => {
  const ids = [...markup.matchAll(/\bid="([^"]+)"/g)].map((match) => match[1]);
  assert.equal(ids.length, new Set(ids).size, "Duplicate HTML IDs");
  for (const [, target] of markup.matchAll(/href="#([^"]+)"/g)) {
    assert.ok(ids.includes(target), `Broken section link: #${target}`);
  }
  assert.equal((markup.match(/<h1\b/g) ?? []).length, 1);
  assert.match(markup, /aria-expanded="false" aria-controls="main-navigation"/);
});

test("contact links retain the verified addresses and external links have safe new-tab behavior", () => {
  assert.ok(markup.includes(`href="mailto:${contact.email}"`));
  assert.ok(markup.includes(`href="${contact.github}"`));
  assert.ok(markup.includes(`href="${contact.linkedin}"`));
  for (const [anchor] of markup.matchAll(/<a\b[^>]*target="_blank"[^>]*>/g)) {
    assert.match(anchor, /rel="noreferrer"/);
  }
});
