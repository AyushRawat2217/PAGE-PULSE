# 📄 Page Pulse

# 📄 Page Pulse

A lightweight full-stack website auditing tool built with React, Express, Axios, and Cheerio.

## Live Demo

**Frontend:** https://page-pulse-lboy.vercel.app/

**Backend:** https://page-pulse-k3ay.onrender.com

## GitHub Repository

https://github.com/AyushRawat2217/PAGE-PULSE

This project was built as part of the **Digital Heroes Software Development Internship Task**.

---

## Features

- Audit any public webpage
- Measure HTTP response time
- Extract page title
- Extract meta description
- Count H1 tags
- Count images missing alt text
- Calculate approximate word count
- Handle invalid URLs
- Handle timeouts
- Handle non-HTML responses
- Clean React frontend
- REST API using Express

---

## Tech Stack

### Frontend

- React
- Axios
- Vite

### Backend

- Node.js
- Express.js
- Axios
- Cheerio

### Testing

- Jest

---

## Project Structure

page-pulse/
├── backend/
│ ├── routes/
│ ├── tests/
│ ├── utils/
│ └── server.js
│
├── frontend/
│ └── src/
│
└── README.md

---

## Installation

### Backend

```bash
cd backend
npm install
npm start
```

### Frontend

```bash
cd frontend
npm install
npm run dev
```

---

## API Contract

### GET

```text
/api/audit?url=https://example.com
```

### Success Response

```json
{
  "url": "...",
  "status": 200,
  "responseTime": 145,
  "title": "...",
  "metaDescription": "...",
  "h1Count": 1,
  "imagesMissingAlt": 2,
  "wordCount": 300
}
```

### Error Response

```json
{
  "error": "URL is required."
}
```

---

## Design Decisions

### 1. Separate HTML parsing into `parser.js`

Keeping the HTML parsing logic separate from the route handler makes the code easier to maintain, easier to test, and keeps each file focused on a single responsibility.

### 2. Use Cheerio instead of regular expressions

HTML is not reliable to parse using regular expressions. Cheerio provides a simple and robust way to traverse HTML using familiar CSS selectors.

### 3. Timeout external requests

External websites may be slow or unavailable. A timeout prevents the server from waiting indefinitely and allows the API to return a meaningful error to the user.

---

## Testing

The parser logic is tested using Jest.

Tests include:

- Successful HTML parsing
- Missing title
- Missing meta description

---

## AI Usage

I used ChatGPT to understand Express.js concepts, discuss project structure, and review parts of the implementation. I implemented, tested, and refactored the project myself, including separating the parser into its own module, adding routing, and writing the final tests.

---

## Future Improvements

- Ignore navigation, footer, and hidden elements while calculating word count.
- Add Lighthouse-style performance metrics.
- Export audit reports as PDF.
- Cache repeated requests.