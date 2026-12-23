import type { ReactNode } from "react";
import { PublicHeader } from "./PublicHeader";
import { PublicFooter } from "./PublicFooter";
import { PreviewTourBar } from "./PreviewTourBar";

export function PublicLayout({ children }: { children: ReactNode }) {
  return (
    <div className="min-h-screen">
      <PreviewTourBar />
      <PublicHeader />
      <main>{children}</main>
      <PublicFooter />
    </div>
  );
}
