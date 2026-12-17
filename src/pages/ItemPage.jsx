import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useDispatch } from 'react-redux';
import { getSneakerById, resolveImageUrl } from '../api/sneakersApi';
import { addToCart } from '../redux/actions';
import { PrimaryButton, Select } from '../components/UI';
import { Loader } from '../components/Loader';

export const ItemPage = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const dispatch = useDispatch();

    const [item, setItem] = useState(null);
    const [loading, setLoading] = useState(true);
    const [selectedSize, setSelectedSize] = useState('42');
    const [addedNotice, setAddedNotice] = useState('');

    useEffect(() => {
        let isMounted = true;

        const loadItem = async () => {
            setLoading(true);
            try {
                const data = await getSneakerById(id);
                if (isMounted) {
                    setItem(data);
                    if (data.size) {
                        setSelectedSize(String(data.size));
                    }
                }
            } catch {
                if (isMounted) {
                    setItem(null);
                }
            } finally {
                if (isMounted) {
                    setLoading(false);
                }
            }
        };

        loadItem();
        return () => {
            isMounted = false;
        };
    }, [id]);

    const handleAddToCart = () => {
        if (!item) return;
        dispatch(addToCart(item, selectedSize));
        setAddedNotice(`Товар "${item.name}" (розмір ${selectedSize} EU) додано до кошика!`);
    };

    if (loading) {
        return (
            <main>
                <Loader text="Завантаження інформації про товар..." />
            </main>
        );
    }

    if (!item) {
        return (
            <main className="item-not-found">
                <h2>Товар не знайдено</h2>
                <PrimaryButton onClick={() => navigate('/catalog')}>
                    Повернутися до каталогу
                </PrimaryButton>
            </main>
        );
    }

    return (
        <main>
            <div className="item-page-container">
                <div className="item-image-box">
                    <img src={resolveImageUrl(item.image)} alt={item.name} />
                </div>

                <div className="item-details-box">
                    <span className="card-badge">{item.brand}</span>
                    <h1>{item.name}</h1>
                    <p className="item-price">${item.price}</p>
                    <p className="item-description">{item.description}</p>

                    <div className="item-specs">
                        <p>
                            <strong>Колір:</strong> {item.color}
                        </p>
                        <p>
                            <strong>Артикул:</strong> #{item.id}
                        </p>
                    </div>

                    <Select
                        label="Оберіть розмір (EU):"
                        value={selectedSize}
                        onChange={(val) => {
                            setSelectedSize(val);
                            setAddedNotice('');
                        }}
                        options={[
                            { value: '40', label: '40 EU' },
                            { value: '41', label: '41 EU' },
                            { value: '42', label: '42 EU' },
                            { value: '43', label: '43 EU' },
                            { value: '44', label: '44 EU' },
                        ]}
                    />

                    <div className="item-actions">
                        <PrimaryButton onClick={handleAddToCart}>
                            Додати до кошика
                        </PrimaryButton>
                        <button className="secondary-btn" onClick={() => navigate(-1)}>
                            ← Назад
                        </button>
                    </div>

                    {addedNotice && (
                        <div className="cart-added-banner">
                            <span>{addedNotice}</span>
                            <button
                                type="button"
                                className="cart-banner-link"
                                onClick={() => navigate('/cart')}
                            >
                                Перейти до кошика →
                            </button>
                        </div>
                    )}
                </div>
            </div>
        </main>
    );
};
