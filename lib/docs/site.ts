export const site = {
  name: "orza",
  url: "https://orza.rwaft.live",
  github: "https://github.com/nios-x/orza",
  rwaft: "https://rwaft.live",
  author: "nios-x",
}

/** Link to a file in the repo on GitHub. */
export function sourceHref(path: string) {
  return `${site.github}/blob/main/${path}`
}
