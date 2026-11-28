// Shared by the app (document titles) and scripts/build-meta.mjs (static per-route HTML),
// so a tab title and a link preview always say the same thing.

export const SITE_NAME = "Noor El Alfi";

export const HOME_TITLE = `${SITE_NAME}: AI & Security Engineer`;

export const HOME_DESCRIPTION =
  "AI & Security Engineer. I build and secure LLM agents, and research how models represent what they see; M.Sc. in AI and Cybersecurity at Queen's University. Projects with measured results.";

export const BLOG_TITLE = `Blog | ${SITE_NAME}`;

export const BLOG_DESCRIPTION =
  "Technical write-ups on personal projects: approach, what broke, and what actually worked.";

/** "Page title | Noor El Alfi" */
export function pageTitle(title) {
  return `${title} | ${SITE_NAME}`;
}
