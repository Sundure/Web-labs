import React from 'react';
import { Link } from 'react-router-dom';
import { useSelector } from 'react-redux';

export const Header = () => {
    const cartItems = useSelector((state) => state.cart.items);
    const totalCount = cartItems.reduce((sum, item) => sum + item.quantity, 0);

    return (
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
                    <Link to="/cart" className="nav-link nav-cart-link">
                        Кошик
                        {totalCount > 0 && <span className="cart-badge">{totalCount}</span>}
                    </Link>
                </nav>
            </div>
        </header>
    );
};

export const Footer = () => (
    <footer className="site-footer">
        <p>© {new Date().getFullYear()} SneakerShop. Усі права захищено.</p>
        <p className="footer-sub">Оригінальні кросівки з доставкою по всій Україні</p>
    </footer>
);
