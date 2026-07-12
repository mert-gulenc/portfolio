import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import ProductsPreview from "@/components/ProductsPreview";
// Blog temporarily disabled — re-enable to bring the blog back
// import BlogSection from "@/components/BlogSection";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <ProductsPreview />
        {/* Blog temporarily disabled — re-enable to bring the blog back */}
        {/* <BlogSection /> */}
        <Contact />
      </main>
      <Footer />
    </>
  );
}
