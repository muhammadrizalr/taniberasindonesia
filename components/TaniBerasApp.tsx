'use client';

import React, { useState } from 'react';
import { type RiceProduct } from '@/data/products';
import { Navbar } from './Navbar';
import { HeroSection } from './HeroSection';
import { AgricultureGallery } from './AgricultureGallery';
import { ImpactNumbers } from './ImpactNumbers';
import { ProductCatalog } from './ProductCatalog';
import { WhyChooseSection } from './WhyChooseSection';
import { FarmingProcess } from './FarmingProcess';
import { AboutSection } from './AboutSection';
import { ArticlesSection } from './ArticlesSection';
import { ServingMalangSection } from './ServingMalangSection';
import { ContactSection } from './ContactSection';
import { Footer } from './Footer';
import { WhatsAppOrderModal } from './WhatsAppOrderModal';
import { SearchModal } from './SearchModal';
import { FloatingWhatsApp } from './FloatingWhatsApp';

export function TaniBerasApp() {
  const [orderModalOpen, setOrderModalOpen] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState<RiceProduct | null>(
    null
  );
  const [selectedWeightKg, setSelectedWeightKg] = useState<number>(5);
  const [selectedQuantity, setSelectedQuantity] = useState<number>(1);
  const [searchModalOpen, setSearchModalOpen] = useState(false);

  const handleOpenOrder = (
    product: RiceProduct | null = null,
    weightKg = 5,
    quantityBags = 1
  ) => {
    setSelectedProduct(product);
    setSelectedWeightKg(weightKg);
    setSelectedQuantity(quantityBags);
    setOrderModalOpen(true);
  };

  return (
    <div className="min-h-screen flex flex-col bg-white text-[#171D18]">
      <Navbar
        onOpenSearch={() => setSearchModalOpen(true)}
        onOpenOrderModal={() => handleOpenOrder(null)}
      />

      <main className="flex-1">
        <HeroSection onOpenOrderModal={() => handleOpenOrder(null)} />
        <AgricultureGallery />
        <ImpactNumbers />
        <ProductCatalog onSelectProductForOrder={handleOpenOrder} />
        <WhyChooseSection />
        <FarmingProcess />
        <AboutSection onOpenOrderModal={() => handleOpenOrder(null)} />
        <ArticlesSection />
        <ServingMalangSection onOpenOrderModal={() => handleOpenOrder(null)} />
        <ContactSection onOpenOrderModal={() => handleOpenOrder(null)} />
      </main>

      <Footer />

      <FloatingWhatsApp onOpenOrderModal={() => handleOpenOrder(null)} />

      {orderModalOpen && (
        <WhatsAppOrderModal
          key={`${selectedProduct?.id ?? 'default'}-${selectedWeightKg}-${selectedQuantity}`}
          isOpen={orderModalOpen}
          initialProduct={selectedProduct}
          initialWeightKg={selectedWeightKg}
          initialQuantity={selectedQuantity}
          onClose={() => setOrderModalOpen(false)}
        />
      )}

      <SearchModal
        isOpen={searchModalOpen}
        onClose={() => setSearchModalOpen(false)}
        onOrderProduct={(product) => handleOpenOrder(product)}
      />
    </div>
  );
}
