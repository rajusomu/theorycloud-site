import { Nav } from "@/components/nav";
import { Footer } from "@/components/footer";

/* Chrome for the current marketing site. /new has its own header and footer. */
export default function SiteLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <>
      <Nav />
      <main>{children}</main>
      <Footer />
    </>
  );
}
