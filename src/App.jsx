import React from 'react';
import { Routes, Route } from 'react-router-dom';
import HomePage from '@/pages/HomePage.jsx';
import AboutPage from '@/pages/AboutPage.jsx';
import ContactPage from '@/pages/ContactPage.jsx';
import ListingsPage from '@/pages/ListingsPage.jsx';
import StudentGuidePage from '@/pages/StudentGuidePage.jsx';
import Header from '@/components/Header.jsx';
import Footer from '@/components/Footer.jsx';

function App() {
  return (
    <div className="flex flex-col min-h-screen">
      <Header />
      <main className="flex-grow">
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/contact" element={<ContactPage />} />
          <Route path="/listings" element={<ListingsPage />} />
          <Route path="/student-guide" element={<StudentGuidePage />} />
        </Routes>
      </main>
      <Footer />
    </div>
  );
}

export default App;