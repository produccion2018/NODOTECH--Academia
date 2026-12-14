import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { ArrowLeft, Clock3 } from "lucide-react";
import { PublicLayout } from "@/components/layout/PublicLayout";
import { getPost } from "@/data/posts";

export const Route = createFileRoute("/blog/$slug")({
  loader: ({ params }) => {
    const post = getPost(params.slug);
    if (!post) throw notFound();
    return { post };
  },
  head: ({ loaderData }) => ({ meta: [
    { title: `${loaderData?.post.title ?? "Artículo"} | NODOTECH` },
    { name: "description", content: loaderData?.post.excerpt ?? "Artículo de NODOTECH." },
    { property: "og:title", content: loaderData?.post.title ?? "NODOTECH" },
    { property: "og:description", content: loaderData?.post.excerpt ?? "Artículo de NODOTECH." },
    { property: "og:type", content: "article" },
    ...(loaderData ? [{ property: "og:image", content: loaderData.post.image }, { name: "twitter:image", content: loaderData.post.image }] : []),
    { name: "twitter:card", content: "summary_large_image" },
  ] }),
  component: ArticlePage,
});

function ArticlePage() {
  const { post } = Route.useLoaderData();
  return <PublicLayout><article><header className="bg-primary py-12 text-primary-foreground sm:py-16"><div className="container-site max-w-4xl"><Link to="/blog" className="inline-flex items-center gap-2 text-sm text-primary-foreground/65 hover:text-gold"><ArrowLeft className="h-4 w-4" />Volver al blog</Link><p className="mt-8 text-xs font-bold uppercase tracking-[0.16em] text-gold">{post.category}</p><h1 className="mt-4 text-balance text-4xl font-extrabold leading-tight sm:text-5xl">{post.title}</h1><p className="mt-5 max-w-2xl text-lg leading-8 text-primary-foreground/70">{post.excerpt}</p><div className="mt-6 flex flex-wrap gap-4 text-xs text-primary-foreground/55"><span>Por Equipo NODOTECH</span><time dateTime={post.date}>{new Intl.DateTimeFormat("es-CO", { dateStyle: "long", timeZone: "UTC" }).format(new Date(`${post.date}T00:00:00Z`))}</time><span className="inline-flex items-center gap-1"><Clock3 className="h-3.5 w-3.5" />{post.readTime}</span></div></div></header><div className="container-site max-w-4xl py-10"><img src={post.image} alt="" className="aspect-[16/8] w-full rounded-2xl object-cover" /><div className="mx-auto mt-10 max-w-2xl">{post.content.map((paragraph) => <p key={paragraph} className="mb-6 text-base leading-8 text-foreground/85">{paragraph}</p>)}<div className="mt-10 border-t pt-6 text-xs leading-5 text-muted-foreground">Contenido educativo general del Equipo NODOTECH. Verifica siempre la información técnica y las fuentes aplicables a tu caso.</div></div></div></article></PublicLayout>;
}
