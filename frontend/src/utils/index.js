export function timeout (ms) {
  return new Promise(resolve => setTimeout(resolve, ms));
}

export function extractOffset(url) {
  let params = new URLSearchParams(url.substring(url.indexOf("?")));
  let offset = Number(params.get("offset"));
  return offset;
}