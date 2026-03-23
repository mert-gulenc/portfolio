import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import ProductsPreview from "@/components/ProductsPreview";
import BlogSection from "@/components/BlogSection";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <ProductsPreview />
        <BlogSection />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
