const parseHTML = require("../utils/parser");

describe("parseHTML", () => {

    test("should correctly parse a valid HTML page", () => {

        const html = `
            <html>
                <head>
                    <title>My Website</title>
                    <meta name="description" content="A sample website">
                </head>

                <body>

                    <h1>Welcome</h1>
                    <h1>About</h1>

                    <img src="a.jpg" alt="logo">
                    <img src="b.jpg">

                    <p>Hello world from Page Pulse</p>

                </body>
            </html>
        `;

        const report = parseHTML(html);

        expect(report.title).toBe("My Website");
        expect(report.metaDescription).toBe("A sample website");
        expect(report.h1Count).toBe(2);
        expect(report.imagesMissingAlt).toBe(1);
        expect(report.wordCount).toBeGreaterThan(0);

    });

    test("should return empty title when title tag is missing", () => {

        const html = `
            <html>
                <body>
                    <h1>Hello</h1>
                </body>
            </html>
        `;

        const report = parseHTML(html);

        expect(report.title).toBe("");

    });

    test("should return empty meta description when meta tag is missing", () => {

        const html = `
            <html>
                <head>
                    <title>Test Page</title>
                </head>

                <body>
                    <h1>Hello</h1>
                </body>
            </html>
        `;

        const report = parseHTML(html);

        expect(report.metaDescription).toBe("");

    });

});