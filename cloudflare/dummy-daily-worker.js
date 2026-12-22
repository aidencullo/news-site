export default {
  async fetch(request) {
    const url = new URL(request.url);
    const target = "https://aidencullo.github.io/news-site" + url.pathname + url.search;
    const res = await fetch(target, { headers: { "User-Agent": "DummyDaily-Proxy" } });
    const headers = new Headers(res.headers);
    headers.delete("content-encoding");
    headers.delete("content-length");
    return new Response(res.body, { status: res.status, headers });
  }
};
