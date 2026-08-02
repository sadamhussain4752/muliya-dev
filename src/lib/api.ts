export function getImageUrl(path?: string | null) {
  if (!path) {
    return "";
  }

  if (/^https?:\/\//i.test(path) || path.startsWith("/")) {
    return path;
  }

  const apiUrl = process.env.NEXT_PUBLIC_API_URL || "https://muliya.ourapi.co.in/api";
  const origin = apiUrl.replace(/\/api\/?$/, "");

  return `${origin}/${path.replace(/^\/+/, "")}`;
}
