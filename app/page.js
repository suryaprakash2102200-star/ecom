'use client';

import { useState, useEffect } from 'react';
import Header from '../components/Header';
import Hero from '../components/Hero';
import DynamicOfferBanner from '../components/DynamicOfferBanner';
import ProductGrid from '../components/ProductGrid';
import TrustedBrands from '../components/TrustedBrands';
import CustomerTestimonials from '../components/CustomerTestimonials';
import OurStory from '../components/OurStory';
import BioEnzymeBenefits from '../components/BioEnzymeBenefits';
import Newsletter from '../components/Newsletter';
import Footer from '../components/Footer';
import LoadingSpinner from '../components/LoadingSpinner';

export default function Home() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      const productsRes = await fetch('/api/products?limit=8');
      const productsData = await productsRes.json();
      setProducts(productsData.products || []);
    } catch (error) {
      console.error('Error fetching data:', error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return <LoadingSpinner />;
  }

  return (
    <div className="min-h-screen bg-white">
      <Header />
      <main>
        <Hero />
        <DynamicOfferBanner />
        <ProductGrid products={products} title="Featured Products" />
        <TrustedBrands />
        <CustomerTestimonials />
        <OurStory />
        <BioEnzymeBenefits />
        <Newsletter />
      </main>
      <Footer />
    </div>
  );
}
