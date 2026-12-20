import assert from "node:assert/strict";
import { test } from "node:test";
import { renderToStaticMarkup } from "react-dom/server";
import Home from "../src/app/page";

test("the home page renders the project heading", () => {
  const html = renderToStaticMarkup(<Home />);
  assert.match(html, /<h1>AI Learning Ecosystem<\/h1>/);
});
