import Footer from "@/src/shared/components/Footer";
import Header from "@/src/shared/components/Header";
import PageTransition from "@/src/shared/components/PageTransition";

interface PortfolioLayoutProps {
  children: React.ReactNode;
}

export default function PortfolioLayout({ children }: PortfolioLayoutProps) {
  return (
    <div className="portfolio flex min-h-screen flex-col">
      <PageTransition />
      <Header />
      <main className="flex-1 text-base leading-relaxed lg:text-lg lg:leading-relaxed">{children}</main>
      <Footer />
    </div>
  );
}
