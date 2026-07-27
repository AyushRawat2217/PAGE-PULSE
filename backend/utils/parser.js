const cheerio = require("cheerio");

function parseHTML(html) {

    const $ = cheerio.load(html);

    // Page Title
    const title = $("title").text().trim();

    // Meta Description
    const metaDescription =
        $('meta[name="description"]').attr("content")?.trim() || "";

    // H1 Count
    const h1Count = $("h1").length;

    // Images Missing Alt
    let imagesMissingAlt = 0;

    $("img").each((index, image) => {
        const alt = $(image).attr("alt");

        if (!alt || alt.trim() === "") {
            imagesMissingAlt++;
        }
    });

    // Approximate Word Count
    const text = $("body")
        .text()
        .replace(/\s+/g, " ")
        .trim();

    const wordCount = text
        ? text.split(" ").length
        : 0;

    return {
        title,
        metaDescription,
        h1Count,
        imagesMissingAlt,
        wordCount
    };
}

module.exports = parseHTML;