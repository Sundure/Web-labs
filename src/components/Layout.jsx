import React from 'react';
import { Link } from 'react-router-dom';

export const Header = () => (
    <header className="site-header">
        <div className="header-container">
            <Link to="/" className="logo">
                SneakerShop
            </Link>
            <nav className="main-nav">
                <Link to="/" className="nav-link">
                    Головна
                </Link>
                <Link to="/catalog" className="nav-link">
                    Каталог
                </Link>
            </nav>
        </div>
    </header>
);

export const Footer = () => (
    <footer className="site-footer">
        <p>© {new Date().getFullYear()} SneakerShop. Усі права захищено.</p>
        <p className="footer-sub">Оригінальні кросівки з доставкою по всій Україні</p>
    </footer>
);
