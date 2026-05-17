import { Navbar }      from "@/components/layout/Navbar";
import { Footer }      from "@/components/layout/Footer";
import { Hero }        from "@/components/home/Hero";
import { About }       from "@/components/home/About";
import { Features }    from "@/components/home/Features";
import { WhyChooseUs } from "@/components/home/WhyChooseUs";
import { Testimonials }from "@/components/home/Testimonials";
import { FAQ }         from "@/components/home/FAQ";
import { CTA }         from "@/components/home/CTA";
import { ScrollProgress } from "@/components/ui/ScrollProgress";
import { Providers }      from "@/components/ui/Providers";

export default function Home() {
  return (
    <Providers>
      {/* Fixed scroll progress bar */}
      <ScrollProgress />

      <div className="relative min-h-screen bg-background text-foreground flex flex-col">
        <Navbar />

        <main className="flex-1" id="main-content">
          <Hero />
          <About />
          <Features />
          <WhyChooseUs />
          <Testimonials />
          <FAQ />
          <CTA />
        </main>

        <Footer />
      </div>
    </Providers>
  );
}
