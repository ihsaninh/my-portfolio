import About from "@/src/features/portfolio/components/home/About";
import Hero from "@/src/features/portfolio/components/home/Hero";
import Work from "@/src/features/portfolio/components/home/Work";
import Writing from "@/src/features/portfolio/components/home/Writing";

export default function IndexPage() {
  return (
    <>
      <Hero />
      <Work />
      <About />
      <Writing />
    </>
  );
}
