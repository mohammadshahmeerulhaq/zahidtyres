import Hero from "@/components/Hero";
import BrandLogos from "@/components/BrandLogos";
import QuickQuoteForm from "@/components/QuickQuoteForm";
import ProductCategories from "@/components/ProductCategories";
import WhyChooseUs from "@/components/WhyChooseUs";
import { Helmet } from "react-helmet";

const Home = () => {
  return (
    <>
      <Helmet>
        <title>Zahid Tyres - Premium Off-Road & Industrial Tyres Since 1960 | Pakistan</title>
        <meta name="description" content="Authorized distributor of BKT, Solideal, Trelleborg & Aichi tyres in Pakistan. Specialists in off-road, industrial, and solid rubber tyres since 1960." />
      </Helmet>
      
      <main>
        <Hero />
        <BrandLogos />
        <ProductCategories />
        <QuickQuoteForm />
        <WhyChooseUs />
      </main>
    </>
  );
};

export default Home;
