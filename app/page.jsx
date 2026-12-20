import IntroProvider from "@/components/IntroProvider";
import Intro from "@/components/Intro";
import Header from "@/components/Header";
import Hero from "@/components/Hero";
import Products from "@/components/Products";
import { Trust, Occasions, Colours, Steps, Craft, Faq, Cta, Footer } from "@/components/Sections";

export default function Page() {
  return (
    <IntroProvider>
      <Intro />
      <Header />
      <main className="overflow-x-hidden">
        <Hero />
        <Trust />
        <Products />
        <Occasions />
        <Colours />
        <Steps />
        <Craft />
        <Faq />
        <Cta />
      </main>
      <Footer />
    </IntroProvider>
  );
}
