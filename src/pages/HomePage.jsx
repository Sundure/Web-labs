import React from 'react';
import { useNavigate } from 'react-router-dom';
import { INITIAL_SNEAKERS } from '../data/mockData';
import { PrimaryButton } from '../components/UI';
import { ProductCard } from '../components/ProductCard';

export const HomePage = () => {
    const navigate = useNavigate();

    return (
        <main>
            <section className="hero-section">
                <div className="hero-content">
                    <h1>Знайди свою ідеальну пару кросівок</h1>
                    <p>
                        Найкращі моделі від Nike, Adidas, Puma та New Balance в одному місці.
                        Стиль, комфорт та перевірена якість.
                    </p>
                    <PrimaryButton onClick={() => navigate('/catalog')}>
                        Перейти до каталогу
                    </PrimaryButton>
                </div>
            </section>

            <section className="featured-section">
                <h2>Популярні моделі</h2>
                <div className="grid-container">
                    {INITIAL_SNEAKERS.slice(0, 3).map((item) => (
                        <ProductCard key={item.id} item={item} />
                    ))}
                </div>
            </section>

            <section className="info-section">
                <h2>Чому обирають SneakerShop?</h2>
                <div className="info-grid">
                    <div className="info-card">
                        <h3>Швидка доставка</h3>
                        <p>Відправляємо замовлення в день оформлення по всій країні.</p>
                    </div>
                    <div className="info-card">
                        <h3>Легке повернення</h3>
                        <p>14 днів на обмін або повернення, якщо розмір не підійшов.</p>
                    </div>
                </div>
            </section>
        </main>
    );
};
