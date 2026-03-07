import React, { useEffect } from 'react';
import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom';

import Navbar from './components/Navbar';

import Footer from './components/Footer';

// Pages
import Home from './pages/Home';

import OpsIQ from './pages/products/OpsIQ';
import BatchGenius from './pages/products/BatchGenius';
import IntelliLabs from './pages/products/IntelliLabs';
import IntelliAsset from './pages/products/IntelliAsset';
import EWS from './pages/products/EWS';
import APQR from './pages/products/APQR';
import PharmIntelAI from './pages/products/PharmIntelAI';
import NexAAI from './pages/products/NexAAI';

import DataMigration from './pages/services/DataMigration';
import DataEngineering from './pages/services/DataEngineering';
import AiMachineLearning from './pages/services/AiMachineLearning';

import Pharma from './pages/industries/Pharma';
import SpecialtyChemicals from './pages/industries/SpecialtyChemicals';
import FmcgFood from './pages/industries/FmcgFood';
import Manufacturing from './pages/industries/Manufacturing';
import HealthcareLifeSciences from './pages/industries/HealthcareLifeSciences';
import FinancialServices from './pages/industries/FinancialServices';

import ContactUs from './pages/ContactUs';
import AboutUs from './pages/AboutUs';

const ScrollToTop = () => {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return null;
};

function App() {
  return (
    <BrowserRouter>
      <ScrollToTop />
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        
        <Route path="/products/opsiq" element={<OpsIQ />} />
        <Route path="/products/batchgenius" element={<BatchGenius />} />
        <Route path="/products/intellilabs" element={<IntelliLabs />} />
        <Route path="/products/intelliasset" element={<IntelliAsset />} />
        <Route path="/products/ews" element={<EWS />} />
        <Route path="/products/apqr" element={<APQR />} />
        <Route path="/products/pharmintel-ai" element={<PharmIntelAI />} />
        <Route path="/products/nexa-ai" element={<NexAAI />} />

        <Route path="/services/data-migration" element={<DataMigration />} />
        <Route path="/services/data-engineering" element={<DataEngineering />} />
        <Route path="/services/ai-machine-learning" element={<AiMachineLearning />} />

        <Route path="/industries/pharma" element={<Pharma />} />
        <Route path="/industries/specialty-chemicals" element={<SpecialtyChemicals />} />
        <Route path="/industries/fmcg-food" element={<FmcgFood />} />
        <Route path="/industries/manufacturing" element={<Manufacturing />} />
        <Route path="/industries/healthcare-life-sciences" element={<HealthcareLifeSciences />} />
        <Route path="/industries/financial-services" element={<FinancialServices />} />

        <Route path="/contact" element={<ContactUs />} />
        <Route path="/about" element={<AboutUs />} />
      </Routes>
      <Footer />
    </BrowserRouter>
  );
}

export default App;
