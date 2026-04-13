// /cloudflare/worker.js

import { handleRequest } from "../src/shared/app.js";

export default {
  async fetch(request) {
    const html = handleRequest(request.url);

    return new Response(html, {
      headers: {
        "content-type": "text/html; charset=utf-8"
      }
    });
  }
};
