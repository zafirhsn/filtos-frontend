// A small fetch wrapper that replaces vue-resource's this.$http. Like vue-resource,
// it resolves with { status, body } and rejects with { status, body } when the
// response isn't 2xx, so callers can keep checking e.status (for example 429).
// Requests always send cookies (vue-resource's withCredentials: true).

async function request(method, url, data) {
  const options = { method, credentials: "include", headers: {} };
  if (data !== undefined) {
    options.headers["Content-Type"] = "application/json";
    options.body = JSON.stringify(data);
  }

  const res = await fetch(url, options);
  const text = await res.text();
  let body = text;
  try {
    body = text ? JSON.parse(text) : text;
  } catch (e) {
    // Not JSON: keep the text
  }

  const response = { status: res.status, body };
  if (!res.ok) throw response;
  return response;
}

export default {
  get: (url) => request("GET", url),
  post: (url, data) => request("POST", url, data)
};
