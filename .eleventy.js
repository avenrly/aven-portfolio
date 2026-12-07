const fs = require("fs");
const path = require("path");

module.exports = function(eleventyConfig) {

  eleventyConfig.addPassthroughCopy({
    "./src/css": "css"
  });

  eleventyConfig.addPassthroughCopy({
    "./src/images": "images"
  });

  // Breadcrumb filter
  eleventyConfig.addFilter("breadcrumbs", function(url) {
    const parts = url.split("/").filter(Boolean);
    let current = "";

    return parts.map(part => {
      current += `/${part}`;

      return {
        name: decodeURIComponent(part)
          .replace(/-/g, " ")
          .trim(),
        url: current + "/"
      };
    });
  });

  // Folder images filter
  eleventyConfig.addFilter("folderImages", function(folder) {
    if (typeof folder !== "string" || !folder.trim()) {
      return [];
    }

    const imageFolder = path.join("src", folder);

    if (!fs.existsSync(imageFolder)) {
      return [];
    }

    return fs.readdirSync(imageFolder)
      .filter(file =>
        /\.(png|jpg|jpeg|webp|gif)$/i.test(file)
      )
      .map(file =>
        `/${folder}/${file}`
      );
  });

  // Portfolio collection
  eleventyConfig.addCollection("portfolio", function(collectionApi) {
    return collectionApi.getFilteredByTag("portfolio")
      .sort((a, b) => b.data.year - a.data.year);
  });

  return {
    pathPrefix: process.env.ELEVENTY_ENV === "production"
      ? "/aven-portfolio/"
      : "/",

    dir: {
      input: "src/content",
      output: "dist",
      layout: "../_includes/layouts",
      includes: "../_includes",
      data: "../_data",
    }
  };
};