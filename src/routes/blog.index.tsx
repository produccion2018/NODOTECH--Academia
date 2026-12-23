import { createFileRoute, Link } from "@tanstack/react-router";
import { PublicLayout } from "@/components/layout/PublicLayout";
import { PageHero } from "@/components/site/PageHero";
import { formatPostDate, usePublishedPosts } from "@/lib/blog";

export const Route = createFileRoute("/blog/")({
  head: () => ({ meta: [
    { title: "Actualidad y oportunidades | NODOTECH" },
    { name: "description", content: "Ideas, guías y aprendizajes sobre tecnología, IA, seguridad digital y desarrollo profesional en Cartagena." },
    { property: "og:title", content: "Actualidad y oportunidades | NODOTECH" },
    { property: "og:description", content: "Ideas prácticas para seguir aprendiendo en el mundo digital." },
    { property: "og:type", content: "website" }, { name: "twitter:card", content: "summary" },
  ] }),
  component: BlogPage,
});

function BlogPage() {
  const posts = usePublishedPosts();
  return <PublicLayout><PageHero eyebrow="Blog de NODOTECH" title="Ideas para aprender mejor y avanzar con intención" description="Guías sencillas sobre tecnología, proyectos, seguridad y oportunidades de desarrollo digital." /><section className="py-16 sm:py-20"><div className="container-site">
    {posts.isLoading ? <p className="text-sm text-muted-foreground">Cargando artículos…</p> : posts.error ? <p className="text-sm text-destructive">No se pudieron cargar los artículos. Intenta de nuevo en un momento.</p> : (posts.data ?? []).length === 0 ? <p className="text-sm text-muted-foreground">Todavía no hay artículos publicados.</p> : null}
    <div className="grid gap-x-7 gap-y-12 md:grid-cols-2 lg:grid-cols-3">{(posts.data ?? []).map((post) => <article key={post.slug} className="group">{post.image && <Link to="/blog/$slug" params={{ slug: post.slug }} className="block overflow-hidden rounded-2xl"><img src={post.image} alt={post.imageAlt} className="aspect-[16/10] w-full object-cover transition duration-500 group-hover:scale-105" /></Link>}<div className="mt-5 flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-teal">{post.category && <><span>{post.category}</span><span className="text-muted-foreground">·</span></>}<span className="text-muted-foreground">{post.readTime}</span></div><h2 className="mt-3 text-2xl font-extrabold leading-snug text-primary"><Link to="/blog/$slug" params={{ slug: post.slug }}>{post.title}</Link></h2><p className="mt-3 text-sm leading-6 text-muted-foreground">{post.excerpt}</p><time className="mt-4 block text-xs text-muted-foreground" dateTime={post.date}>{formatPostDate(post.date)}</time></article>)}</div></div></section></PublicLayout>;
}
