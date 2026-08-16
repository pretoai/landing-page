function isFutureDated(data) {
  return Boolean(data.date) && new Date(data.date) > new Date();
}

export default {
  tags: ["blogPost"],
  eleventyComputed: {
    permalink: (data) =>
      data.draft || isFutureDated(data) ? false : data.permalink,
    eleventyExcludeFromCollections: (data) =>
      data.draft || isFutureDated(data) ? true : data.eleventyExcludeFromCollections,
  },
};
