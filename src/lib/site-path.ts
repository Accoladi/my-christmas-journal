const basePath = process.env.NODE_ENV === "production" ? "/my-christmas-journal" : "";

export function sitePath(path: string) {
  return `${basePath}${path}`;
}
