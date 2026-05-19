import Navbar from "../components/Navbar";
import HeroSection from "../components/HeroSection";
import DashboardPreview from "../components/DashboardPreview";
import ProductHighlights from "../components/ProductHighlights";
import { useFinancialStore } from "../store/useFinancialStore";

function Home() {
    const financialData = useFinancialStore((state) => state.financialData);

    return (
        <main className="relative min-h-screen overflow-hidden bg-finwise-dark text-white">
            <div className="pointer-events-none absolute -left-32 top-40 h-96 w-96 rounded-full bg-finwise-green/10 blur-3xl" />
            <div className="pointer-events-none absolute -right-32 top-10 h-96 w-96 rounded-full bg-finwise-blue/10 blur-3xl" />
            <div className="pointer-events-none absolute bottom-0 left-1/2 h-80 w-80 -translate-x-1/2 rounded-full bg-cyan-500/5 blur-3xl" />

            <section className="relative z-10 mx-auto flex min-h-screen max-w-7xl flex-col px-6 py-8">
                <Navbar />

                <div className="grid flex-1 items-center gap-12 py-16 lg:grid-cols-[1fr_0.95fr]">
                    <HeroSection />
                    <DashboardPreview financialData={financialData} />
                </div>

                <ProductHighlights />
            </section>
        </main>
    );
}

export default Home;