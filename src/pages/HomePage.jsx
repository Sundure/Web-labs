import React, { useState, useEffect, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import { getSneakers } from '../api/sneakersApi';
import { EXTRA_NEWS } from '../data/mockData';
import { PrimaryButton } from '../components/UI';
import { ProductCard } from '../components/ProductCard';
import { Loader } from '../components/Loader';

export const HomePage = () => {
    const [sneakers, setSneakers] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');
    const [showMoreInfo, setShowMoreInfo] = useState(false);
    const navigate = useNavigate();

    const loadFeatured = useCallback(async () => {
        setLoading(true);
        setError('');
        try {
            const data = await getSneakers();
            setSneakers(data);
        } catch {
            setError('Не вдалося завантажити популярні моделі з сервера.');
        } finally {
            setLoading(false);
        }
    }, []);

    useEffect(() => {
        loadFeatured();
    }, [loadFeatured]);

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
                {loading ? (
                    <Loader text="Завантаження популярних моделей..." />
                ) : error ? (
                    <div className="error-state">
                        <p>{error}</p>
                        <PrimaryButton onClick={loadFeatured}>Спробувати ще раз</PrimaryButton>
                    </div>
                ) : (
                    <div className="grid-container">
                        {sneakers.slice(0, 3).map((item) => (
                            <ProductCard key={item.id} item={item} />
                        ))}
                    </div>
                )}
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
                    {showMoreInfo &&
                        EXTRA_NEWS.map((news) => (
                            <div key={news.id} className="info-card">
                                <h3>{news.title}</h3>
                                <p>{news.text}</p>
                            </div>
                        ))}
                </div>

                <div className="center-btn-box">
                    <PrimaryButton onClick={() => setShowMoreInfo((prev) => !prev)}>
                        {showMoreInfo ? 'Згорнути інформацію' : 'Переглянути більше'}
                    </PrimaryButton>
                </div>
            </section>
        </main>
    );
};
