import rss from "@11ty/eleventy-plugin-rss";
import navigation from "@11ty/eleventy-navigation";

export default function(eleventyConfig) {
  eleventyConfig.addPlugin(rss);
  eleventyConfig.addPlugin(navigation);

  // Human-readable date filter: "March 24, 2026"
  eleventyConfig.addFilter("readableDate", (dateObj) => {
    return new Date(dateObj).toLocaleDateString("en-US", {
      year: "numeric", month: "long", day: "numeric", timeZone: "UTC",
    });
  });

  // ISO date string for <time> elements: "2026-03-24"
  eleventyConfig.addFilter("htmlDateString", (dateObj) => {
    return new Date(dateObj).toISOString().slice(0, 10);
  });

  // Pass through all static assets — copy public/ contents to _site/ root
  eleventyConfig.addPassthroughCopy({ "public": "." });

  // Blog posts collection sorted newest-first (requires articleTag to exclude index/feed pages)
  eleventyConfig.addCollection("blogPosts", (api) =>
    api.getFilteredByGlob("src/blog/*.{njk,md}")
       .filter(p => !p.data.draft && p.data.articleTag)
       .sort((a, b) => b.date - a.date)
  );

  return {
    dir: {
      input: "src",
      output: "_site",
      includes: "_includes",
      data: "_data",
    },
    htmlTemplateEngine: "njk",
    markdownTemplateEngine: "njk",
  };
}
