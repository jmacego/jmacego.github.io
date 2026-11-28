import test from "node:test";
import assert from "node:assert/strict";
import { getExcerpt, getExcerptText, getScriptStats } from "../src/utils/content.ts";

test("excerpt is the markdown before <!--more--> rendered to HTML", () => {
  assert.equal(getExcerpt("Hello *world*\n\n<!--more-->\n\nrest"), "<p>Hello <em>world</em></p>\n");
  assert.equal(getExcerptText("Hello *world*\n\n<!--more-->\n\nrest"), "Hello world");
});

test("an entry without a body has an empty excerpt and no script", () => {
  assert.equal(getExcerpt(undefined), "");
  assert.equal(getExcerptText(undefined), "");
  assert.deepEqual(getScriptStats(undefined), { words: 0, minutes: 0 });
});
