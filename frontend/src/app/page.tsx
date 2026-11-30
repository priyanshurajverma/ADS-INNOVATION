"use client";

import React, { useState } from "react";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import ServicesOverview from "@/components/ServicesOverview";
import IotLiveDashboard from "@/components/IotLiveDashboard";
import CatalogBrowser from "@/components/CatalogBrowser";
import ClientsShowcase from "@/components/ClientsShowcase";
import ContactSection from "@/components/ContactSection";
import Footer from "@/components/Footer";
import RFQModal from "@/components/RFQModal";
import { MessageSquare } from "lucide-react";

export default function Home() {
  const [rfqOpen, setRfqOpen] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState<string | undefined>(undefined);
  const [selectedCategory, setSelectedCategory] = useState<string | undefined>(undefined);

  const handleOpenRFQ = () => {
    setSelectedProduct(undefined);
    setSelectedCategory(undefined);
    setRfqOpen(true);
  };

  const handleOpenRFQWithProduct = (productName: string, categoryName: string) => {
    setSelectedProduct(productName);
    setSelectedCategory(categoryName);
    setRfqOpen(true);
  };

  return (
    <main className="min-h-screen bg-brand-dark-950 text-slate-100 flex flex-col">
      {/* Sticky Header */}
      <Navbar onOpenRFQ={handleOpenRFQ} />

      {/* Hero Section */}
      <Hero onOpenRFQ={handleOpenRFQ} />

      {/* Core Solutions & Services */}
      <ServicesOverview onOpenRFQ={handleOpenRFQ} />

      {/* Live Industrial IoT 5.0 Platform */}
      <IotLiveDashboard />

      {/* Comprehensive Catalog Browser (70+ items across 10 categories) */}
      <CatalogBrowser onOpenRFQWithProduct={handleOpenRFQWithProduct} />

      {/* Marquee Clients & Deployments (500+ machines, PPAP, Haier, Dixon, Titan, etc.) */}
      <ClientsShowcase />

      {/* Official Addresses & Contact Form */}
      <ContactSection />

      {/* Footer */}
      <Footer />

      {/* RFQ / Quote Modal */}
      <RFQModal
        isOpen={rfqOpen}
        onClose={() => setRfqOpen(false)}
        preselectedCategory={selectedCategory}
        preselectedProduct={selectedProduct}
      />

      {/* Floating Instant WhatsApp Button */}
      <a
        href="https://wa.me/919821039126?text=Hello%20ADS%20Innovation%20Team%2C%20I%20would%20like%20to%20discuss%20an%20industrial%20requirement."
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-6 right-6 z-40 bg-emerald-500 hover:bg-emerald-600 text-white p-3.5 sm:px-4 sm:py-3 rounded-full shadow-2xl flex items-center gap-2.5 transition-all hover:scale-105 border border-emerald-400/40"
        aria-label="Chat on WhatsApp"
      >
        <MessageSquare className="w-5 h-5 fill-white text-emerald-500" />
        <span className="hidden sm:inline-block text-xs font-bold tracking-wide">
          Chat on WhatsApp
        </span>
      </a>
    </main>
  );
}
