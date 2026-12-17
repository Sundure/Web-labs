import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { SneakersProvider } from './context/SneakersContext';
import { Header, Footer } from './components/Layout';
import { HomePage } from './pages/HomePage';
import { CatalogPage } from './pages/CatalogPage';
import { ItemPage } from './pages/ItemPage';
import './App.css';

export default function App() {
    return (
        <SneakersProvider>
            <Router>
                <div className="app-wrapper">
                    <Header />
                    <Routes>
                        <Route path="/" element={<HomePage />} />
                        <Route path="/catalog" element={<CatalogPage />} />
                        <Route path="/item/:id" element={<ItemPage />} />
                    </Routes>
                    <Footer />
                </div>
            </Router>
        </SneakersProvider>
    );
}
