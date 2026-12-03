const baseUrl = import.meta.env.BASE_URL

export function assetUrl(path) {
  return `${baseUrl}${path}`
}
