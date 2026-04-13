// /api/index.js

import { handleRequest } from "../src/shared/app.js";

export default function handler(req, res) {
  try {
    const host = req.headers.host || "localhost";
    const protocol = req.headers["x-forwarded-proto"] || "https";
    const requestUrl = `${protocol}://${host}${req.url}`;
    const html = handleRequest(requestUrl);

    res.setHeader("Content-Type", "text/html; charset=utf-8");
    res.status(200).send(html);
  } catch (error) {
    res.setHeader("Content-Type", "text/plain; charset=utf-8");
    res.status(500).send(`Server error: ${error.message}`);
  }
}
