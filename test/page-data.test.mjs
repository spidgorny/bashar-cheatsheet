import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";
import { test } from "node:test";

const page = JSON.parse(
  readFileSync(new URL("../public/page.json", import.meta.url), "utf8"),
);

test("the JSON includes the page's teaching sections and sources", () => {
  for (const section of [
    page.formula,
    page.fiveLaws,
    page.manifestation,
    page.motto,
    page.authenticity,
    page.beliefs,
    page.circuitry,
    page.circuits,
  ]) {
    assert.ok(section.title);
    for (const link of section.links ?? []) {
      assert.ok(link.label);
      assert.match(link.url, /^https:\/\//);
    }
  }
  assert.equal(page.formula.steps.length, 5);
  assert.equal(page.fiveLaws.laws.length, 5);
  assert.ok(page.fiveLaws.laws.every((law) => law.title && law.explanation));
  assert.equal(page.manifestation.steps.length, 7);
  assert.equal(page.circuitry.paragraphs.length, 2);
});

test("every circuit has a unique caption and a local image", () => {
  const { images } = page.circuits;
  assert.equal(images.length, 15);
  assert.equal(
    new Set(images.map((image) => image.caption)).size,
    images.length,
  );
  assert.equal(new Set(images.map((image) => image.src)).size, images.length);
  for (const image of images) {
    assert.ok(image.caption);
    assert.match(image.src, /^\d+\.png$/);
    assert.ok(existsSync(new URL(`../public/${image.src}`, import.meta.url)));
  }
});
