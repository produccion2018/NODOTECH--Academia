import { useQuery } from "@tanstack/react-query";
import { db, usesNeon } from "@/integrations/db/client";
import { getPost, posts as staticPosts, type BlogPost } from "@/data/posts";

/** Fila de public.blog_posts (migración 008). */
export type BlogRow = {
  id: string;
  slug: string;
  title: string;
  excerpt: string;
  category_slug: string | null;
  content: string;
  image_url: string | null;
  image_alt: string;
  status: "draft" | "published" | "archived";
  publish_at: string | null;
  author_label: string;
  read_minutes: number;
  created_at: string;
  updated_at: string;
};
export type BlogCategory = { slug: string; name: string };

export type PublicPost = BlogPost & { imageAlt: string; author: string };

function toPublic(row: BlogRow, categories: BlogCategory[]): PublicPost {
  return {
    slug: row.slug,
    title: row.title,
    excerpt: row.excerpt,
    category: categories.find((c) => c.slug === row.category_slug)?.name ?? "",
    date: (row.publish_at ?? row.created_at).slice(0, 10),
    readTime: `${row.read_minutes} min`,
    image: row.image_url ?? "",
    imageAlt: row.image_alt ?? "",
    author: row.author_label || "Equipo NODOTECH",
    content: row.content
      .split(/\n\s*\n/)
      .map((p) => p.trim())
      .filter(Boolean),
  };
}

const fromStatic = (p: BlogPost): PublicPost => ({ ...p, imageAlt: "", author: "Equipo NODOTECH" });

export function useBlogCategories() {
  return useQuery({
    queryKey: ["blog-categories"],
    enabled: usesNeon,
    queryFn: async () => {
      const { data, error } = await db.from("blog_categories").select("slug,name").order("name");
      if (error) throw error;
      return (data ?? []) as BlogCategory[];
    },
  });
}

/**
 * Artículos publicados. La base solo devuelve los publicados con fecha cumplida (la regla está en la base,
 * no en esta pantalla). Sin Neon configurado se usan los artículos del repositorio.
 */
export function usePublishedPosts() {
  return useQuery({
    queryKey: ["blog-public"],
    queryFn: async (): Promise<PublicPost[]> => {
      if (!usesNeon) return staticPosts.map(fromStatic);
      const [rows, cats] = await Promise.all([
        db
          .from("blog_posts")
          .select("*")
          .eq("status", "published")
          .lte("publish_at", new Date().toISOString())
          .order("publish_at", { ascending: false }),
        db.from("blog_categories").select("slug,name"),
      ]);
      if (rows.error) throw rows.error;
      const categories = (cats.data ?? []) as BlogCategory[];
      return ((rows.data ?? []) as BlogRow[]).map((r) => toPublic(r, categories));
    },
  });
}

export function usePublishedPost(slug: string) {
  return useQuery({
    queryKey: ["blog-public", slug],
    queryFn: async (): Promise<PublicPost | null> => {
      if (!usesNeon) {
        const p = getPost(slug);
        return p ? fromStatic(p) : null;
      }
      const [row, cats] = await Promise.all([
        db.from("blog_posts").select("*").eq("slug", slug).eq("status", "published").maybeSingle(),
        db.from("blog_categories").select("slug,name"),
      ]);
      if (row.error) throw row.error;
      if (!row.data) return null;
      const r = row.data as BlogRow;
      if (r.publish_at && new Date(r.publish_at) > new Date()) return null;
      return toPublic(r, (cats.data ?? []) as BlogCategory[]);
    },
  });
}

export function formatPostDate(date: string) {
  return new Intl.DateTimeFormat("es-CO", { dateStyle: "long", timeZone: "UTC" }).format(
    new Date(`${date}T00:00:00Z`),
  );
}

export function slugify(text: string) {
  return text
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 80);
}
