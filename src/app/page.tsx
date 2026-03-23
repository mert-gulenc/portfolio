import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import ProjectsPreview from "@/components/ProjectsPreview";
import BlogSection from "@/components/BlogSection";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <ProjectsPreview />
        <BlogSection />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
