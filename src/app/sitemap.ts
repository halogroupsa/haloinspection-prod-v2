import type { MetadataRoute } from "next";
import { allPaths, SITE_URL } from "@/lib/content";
import { IS_PRODUCTION_SITE } from "@/lib/deployment";
import { blogPosts, postUpdatedAt } from "@/lib/blog-posts";
export const dynamic = "force-static";
const latestPostDate = blogPosts.map(postUpdatedAt).sort().at(-1);

function blogDate(path: string) {
  const post = blogPosts.find(({ slug }) => `/blog/${slug}` === path);
  if (post) return postUpdatedAt(post);
  return path === "/blog" || path.startsWith("/blog/page/") ? latestPostDate : undefined;
}

export default function sitemap(): MetadataRoute.Sitemap {
  if (!IS_PRODUCTION_SITE) return [];
  return allPaths.map((path) => ({
    url: `${SITE_URL}${path}`,
    lastModified: new Date(
      blogDate(path) ??
        (path === "/" || path === "/inspection-tools" ? "2026-10-13" : "2026-10-12"),
    ),
    changeFrequency:
      path.includes("policy") || path.includes("terms")
        ? "yearly"
        : path.includes("services") ||
            path.includes("locations") ||
            path === "/"
          ? "weekly"
          : "monthly",
    priority:
      path === "/"
        ? 1
        : path === "/services" ||
            path === "/quote" ||
            ["/services/handover", "/services/pre-purchase"].includes(path)
          ? 0.9
          : path.includes("policy") || path.includes("terms")
            ? 0.3
            : 0.7,
  }));
}
