import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import {
  Outlet,
  Link,
  createRootRouteWithContext,
  useRouter,
  HeadContent,
  Scripts,
  type ErrorComponentProps,
} from "@tanstack/react-router";
import { useEffect, type ReactNode } from "react";
import { Toaster } from "@/components/ui/sonner";
import { db as supabase } from "@/integrations/db/client";
import appCss from "../styles.css?url";
import { reportLovableError } from "../lib/lovable-error-reporting";

function NotFoundComponent() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-mist px-5">
      <div className="max-w-md text-center">
        <p className="font-heading text-7xl font-extrabold text-teal">404</p>
        <h1 className="mt-4 text-3xl font-extrabold text-primary">Esta página no está en el mapa</h1>
        <p className="mt-3 text-muted-foreground">Puede que el enlace haya cambiado. Volvamos al inicio para seguir explorando.</p>
        <Link to="/" className="mt-7 inline-flex rounded-lg bg-primary px-5 py-3 text-sm font-bold text-primary-foreground">Volver al inicio</Link>
      </div>
    </main>
  );
}

function ErrorComponent({ error, reset }: ErrorComponentProps) {
  console.error(error);
  const router = useRouter();
  useEffect(() => {
    reportLovableError(error, { boundary: "tanstack_root_error_component" });
  }, [error]);

  return (
    <main className="flex min-h-screen items-center justify-center bg-mist px-5">
      <div className="max-w-md text-center">
        <h1 className="text-2xl font-extrabold text-primary">No pudimos cargar esta página</h1>
        <p className="mt-3 text-muted-foreground">Intenta de nuevo o regresa al inicio.</p>
        <div className="mt-6 flex justify-center gap-3">
          <button onClick={() => { void router.invalidate(); reset(); }} className="rounded-lg bg-primary px-5 py-3 text-sm font-bold text-primary-foreground">Intentar de nuevo</button>
          <a href="/" className="rounded-lg border bg-background px-5 py-3 text-sm font-bold text-primary">Ir al inicio</a>
        </div>
      </div>
    </main>
  );
}

export const Route = createRootRouteWithContext<{ queryClient: QueryClient }>()({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { title: "NODOTECH | Formación digital gratuita en Cartagena" },
      { name: "description", content: "Programas y cursos gratuitos para residentes de Cartagena de Indias." },
      { name: "author", content: "NODOTECH" },
      { property: "og:title", content: "NODOTECH" },
      { property: "og:description", content: "El conocimiento abre caminos. Formación digital gratuita en Cartagena." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [
      { rel: "stylesheet", href: appCss },
      { rel: "icon", href: "/favicon.ico", type: "image/x-icon" },
      { rel: "preconnect", href: "https://fonts.googleapis.com" },
      { rel: "preconnect", href: "https://fonts.gstatic.com", crossOrigin: "anonymous" },
      { rel: "stylesheet", href: "https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=JetBrains+Mono:wght@400;500&family=Plus+Jakarta+Sans:wght@500;600;700;800&display=swap" },
    ],
  }),
  shellComponent: RootShell,
  component: RootComponent,
  notFoundComponent: NotFoundComponent,
  errorComponent: ErrorComponent,
});

function RootShell({ children }: { children: ReactNode }) {
  return (
    <html lang="es">
      <head><HeadContent /></head>
      <body>{children}<Scripts /></body>
    </html>
  );
}

function RootComponent() {
  const { queryClient } = Route.useRouteContext();
  const router = useRouter();

  useEffect(() => {
    const { data } = supabase.auth.onAuthStateChange((event, session) => {
      if (event !== "SIGNED_IN" && event !== "SIGNED_OUT" && event !== "USER_UPDATED") return;
      setTimeout(() => {
        if (event === "SIGNED_OUT") queryClient.setQueryData(["auth-user"], null);
        else queryClient.setQueryData(["auth-user"], session?.user ?? null);
        void router.invalidate();
        if (event !== "SIGNED_OUT") void queryClient.invalidateQueries();
      }, 0);
    });
    return () => data.subscription.unsubscribe();
  }, [queryClient, router]);

  return (
    <QueryClientProvider client={queryClient}>
      <Outlet />
      <Toaster richColors position="top-right" />
    </QueryClientProvider>
  );
}
