import React from 'react';

export const Header = () => (
    <header className="site-header">
        <div className="header-container">
            <a href="#home" className="logo">
                SneakerShop
            </a>
            <nav className="main-nav">
                <a href="#home" className="nav-link">
                    Головна
                </a>
                <a href="#catalog" className="nav-link">
                    Каталог
                </a>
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
