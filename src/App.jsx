import React from 'react';
import { Header, Footer } from './components/Layout';
import { HomePage } from './pages/HomePage';
import './App.css';

export default function App() {
    return (
        <div className="app-wrapper">
            <Header />
            <HomePage />
            <Footer />
        </div>
    );
}
