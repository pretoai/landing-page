export default {
  tags: ["blogPost"],
  eleventyComputed: {
    permalink: (data) =>
      data.draft ? false : data.permalink,
    eleventyExcludeFromCollections: (data) =>
      data.draft ? true : data.eleventyExcludeFromCollections,
  },
};
