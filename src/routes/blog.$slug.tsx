import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowLeft, Clock3 } from "lucide-react";
import { PublicLayout } from "@/components/layout/PublicLayout";
import { getPost } from "@/data/posts";
import { formatPostDate, usePublishedPost } from "@/lib/blog";

export const Route = createFileRoute("/blog/$slug")({
  // Las etiquetas para compartir usan los artículos del repositorio cuando existen; el contenido se lee de la base.
  loader: ({ params }) => ({ seed: getPost(params.slug) ?? null }),
  head: ({ loaderData }) => ({ meta: [
    { title: `${loaderData?.seed?.title ?? "Artículo"} | NODOTECH` },
    { name: "description", content: loaderData?.seed?.excerpt ?? "Artículo de NODOTECH." },
    { property: "og:title", content: loaderData?.seed?.title ?? "NODOTECH" },
    { property: "og:description", content: loaderData?.seed?.excerpt ?? "Artículo de NODOTECH." },
    { property: "og:type", content: "article" },
    ...(loaderData?.seed ? [{ property: "og:image", content: loaderData.seed.image }, { name: "twitter:image", content: loaderData.seed.image }] : []),
    { name: "twitter:card", content: "summary_large_image" },
  ] }),
  component: ArticlePage,
});

function ArticlePage() {
  const { slug } = Route.useParams();
  const query = usePublishedPost(slug);
  const post = query.data;
  if (query.isLoading) return <PublicLayout><div className="container-site max-w-4xl py-16 text-sm text-muted-foreground">Cargando artículo…</div></PublicLayout>;
  if (!post) return <PublicLayout><div className="container-site max-w-4xl py-16"><h1 className="text-3xl font-extrabold text-primary">Artículo no disponible</h1><p className="mt-3 text-muted-foreground">{query.error ? "No se pudo cargar el artículo. Intenta de nuevo en un momento." : "Este artículo no existe o ya no está publicado."}</p><Link to="/blog" className="mt-6 inline-flex min-h-11 items-center gap-2 text-teal underline"><ArrowLeft className="h-4 w-4" />Volver al blog</Link></div></PublicLayout>;
  return <PublicLayout><article><header className="bg-primary py-12 text-primary-foreground sm:py-16"><div className="container-site max-w-4xl"><Link to="/blog" className="inline-flex items-center gap-2 text-sm text-primary-foreground/65 hover:text-gold"><ArrowLeft className="h-4 w-4" />Volver al blog</Link>{post.category && <p className="mt-8 text-xs font-bold uppercase tracking-[0.16em] text-gold">{post.category}</p>}<h1 className="mt-4 text-balance text-4xl font-extrabold leading-tight sm:text-5xl">{post.title}</h1><p className="mt-5 max-w-2xl text-lg leading-8 text-primary-foreground/70">{post.excerpt}</p><div className="mt-6 flex flex-wrap gap-4 text-xs text-primary-foreground/55"><span>Por {post.author}</span><time dateTime={post.date}>{formatPostDate(post.date)}</time><span className="inline-flex items-center gap-1"><Clock3 className="h-3.5 w-3.5" />{post.readTime}</span></div></div></header><div className="container-site max-w-4xl py-10">{post.image && <img src={post.image} alt={post.imageAlt} className="aspect-[16/8] w-full rounded-2xl object-cover" />}<div className="mx-auto mt-10 max-w-2xl">{post.content.map((paragraph) => <p key={paragraph} className="mb-6 text-base leading-8 text-foreground/85">{paragraph}</p>)}<div className="mt-10 border-t pt-6 text-xs leading-5 text-muted-foreground">Contenido educativo general del Equipo NODOTECH. Verifica siempre la información técnica y las fuentes aplicables a tu caso.</div></div></div></article></PublicLayout>;
}
