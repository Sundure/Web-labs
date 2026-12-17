import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useSelector, useDispatch } from 'react-redux';
import { resolveImageUrl } from '../api/sneakersApi';
import {
    incrementQuantity,
    decrementQuantity,
    removeFromCart,
    clearCart,
} from '../redux/actions';
import { PrimaryButton } from '../components/UI';

export const CartPage = () => {
    const cartItems = useSelector((state) => state.cart.items);
    const dispatch = useDispatch();
    const navigate = useNavigate();

    const totalItems = cartItems.reduce((sum, item) => sum + item.quantity, 0);
    const totalAmount = cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0);

    if (cartItems.length === 0) {
        return (
            <main>
                <section className="cart-empty">
                    <h1>Кошик покупок</h1>
                    <p>Ваш кошик наразі порожній.</p>
                    <PrimaryButton onClick={() => navigate('/catalog')}>
                        Повернутися до каталогу
                    </PrimaryButton>
                </section>
            </main>
        );
    }

    return (
        <main>
            <section className="cart-page">
                <div className="cart-header">
                    <h1>Кошик покупок</h1>
                    <button
                        type="button"
                        className="danger-outline-btn"
                        onClick={() => dispatch(clearCart())}
                    >
                        Очистити кошик
                    </button>
                </div>

                <div className="cart-list">
                    {cartItems.map((item) => (
                        <div key={`${item.id}-${item.size}`} className="cart-item">
                            <img
                                src={resolveImageUrl(item.image)}
                                alt={item.name}
                                className="cart-item-img"
                            />

                            <div className="cart-item-info">
                                <span className="card-badge">
                                    {item.brand} • {item.color}
                                </span>
                                <Link to={`/item/${item.id}`} className="cart-item-title">
                                    {item.name}
                                </Link>
                                <p className="cart-item-meta">Розмір: {item.size} EU</p>
                                <p className="cart-item-unit-price">Ціна за пару: ${item.price}</p>
                            </div>

                            <div className="cart-item-controls">
                                <div className="qty-controls">
                                    <button
                                        type="button"
                                        className="qty-btn"
                                        aria-label="Зменшити кількість"
                                        onClick={() =>
                                            dispatch(decrementQuantity(item.id, item.size))
                                        }
                                    >
                                        −
                                    </button>
                                    <span className="qty-value">{item.quantity}</span>
                                    <button
                                        type="button"
                                        className="qty-btn"
                                        aria-label="Збільшити кількість"
                                        onClick={() =>
                                            dispatch(incrementQuantity(item.id, item.size))
                                        }
                                    >
                                        +
                                    </button>
                                </div>

                                <div className="cart-item-subtotal">
                                    ${item.price * item.quantity}
                                </div>

                                <button
                                    type="button"
                                    className="remove-btn"
                                    onClick={() => dispatch(removeFromCart(item.id, item.size))}
                                >
                                    Видалити
                                </button>
                            </div>
                        </div>
                    ))}
                </div>

                <div className="cart-summary">
                    <div className="cart-summary-details">
                        <p>
                            Товарів у кошику: <strong>{totalItems}</strong>
                        </p>
                        <p className="cart-total-amount">Загальна сума: ${totalAmount}</p>
                    </div>

                    <div className="cart-summary-actions">
                        <button
                            type="button"
                            className="secondary-btn"
                            onClick={() => navigate('/catalog')}
                        >
                            ← Продовжити покупки
                        </button>
                        <PrimaryButton
                            onClick={() =>
                                alert(
                                    `Дякуємо! Замовлення на ${totalItems} од. на суму $${totalAmount} прийнято до оформлення.`
                                )
                            }
                        >
                            Оформити замовлення
                        </PrimaryButton>
                    </div>
                </div>
            </section>
        </main>
    );
};
