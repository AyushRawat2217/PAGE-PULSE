const express = require("express");
const axios = require("axios");
const parseHTML = require("../utils/parser");

const router = express.Router();

router.get("/", async (req, res) => {

    const url = req.query.url;

    if (!url) {
        return res.status(400).json({
            error: "URL is required."
        });
    }

    try {

        const startTime = Date.now();

        const response = await axios.get(url, {
            timeout: 10000
        });

        const responseTime = Date.now() - startTime;

        const contentType = response.headers["content-type"];

        if (!contentType || !contentType.includes("text/html")) {
            return res.status(400).json({
                error: "The provided URL is not an HTML page."
            });
        }

        const report = parseHTML(response.data);

        res.json({
            url,
            status: response.status,
            responseTime,
            ...report
        });

    } catch (error) {

        console.error(error.message);

        if (error.code === "ECONNABORTED") {
            return res.status(408).json({
                error: "Request timed out."
            });
        }

        if (error.response) {
            return res.status(error.response.status).json({
                error: "Failed to fetch webpage."
            });
        }

        if (error.request) {
            return res.status(500).json({
                error: "Unable to reach the website."
            });
        }

        return res.status(500).json({
            error: "Internal server error."
        });
    }

});

module.exports = router;