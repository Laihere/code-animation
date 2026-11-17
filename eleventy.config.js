import { readFileSync } from "node:fs";
import path from "node:path";
import { HtmlBasePlugin } from "@11ty/eleventy";

// GitHub Pages serves project sites from /<repo>/; user sites (<name>.github.io) from /.
// GITHUB_REPOSITORY is set automatically inside GitHub Actions.
function pathPrefix() {
  if (process.env.PATH_PREFIX) return process.env.PATH_PREFIX;
  const repo = (process.env.GITHUB_REPOSITORY || "").split("/")[1];
  if (!repo || repo.endsWith(".github.io")) return "/";
  return `/${repo}/`;
}

export default function (eleventyConfig) {
  eleventyConfig.addPlugin(HtmlBasePlugin);

  eleventyConfig.addPassthroughCopy("src/assets");
  // The sketches themselves: served next to their page so the page can run them,
  // and so anyone can download the exact file shown on the page.
  eleventyConfig.addPassthroughCopy("src/animations/**/*.js");
  eleventyConfig.addPassthroughCopy("src/animations/**/*.py");

  // Read a sketch's source so the page can show it (path relative to src/).
  eleventyConfig.addFilter("source", (file) => readFileSync(path.join("src", file), "utf8"));

  // Every animation, live or planned, in learning order.
  eleventyConfig.addCollection("animations", (api) =>
    api.getFilteredByGlob("src/animations/*/index.md").sort((a, b) => a.data.order - b.data.order),
  );

  return {
    dir: { input: "src", output: "_site", includes: "_includes", data: "_data" },
    markdownTemplateEngine: "njk",
    pathPrefix: pathPrefix(),
  };
}
