import ProductHighlights from "../components/ProductHighlights";
import Navbar from "../components/Navbar";
import HeroSection from "../components/HeroSection";
import DashboardPreview from "../components/DashboardPreview";

function Home({ financialData }) {
  return (
    <main className="min-h-screen bg-finwise-dark text-white">
      <section className="mx-auto flex min-h-screen max-w-7xl flex-col px-6 py-8">
        <Navbar />

        <div className="grid flex-1 items-center gap-10 py-16 lg:grid-cols-2">
          <HeroSection />
          <DashboardPreview financialData={financialData} />
        </div>

        <ProductHighlights />
      </section>
    </main>
  );
}

export default Home;