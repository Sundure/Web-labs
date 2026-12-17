import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { getSneakerById, resolveImageUrl } from '../api/sneakersApi';
import { PrimaryButton, Select } from '../components/UI';
import { Loader } from '../components/Loader';

export const ItemPage = () => {
    const { id } = useParams();
    const navigate = useNavigate();

    const [item, setItem] = useState(null);
    const [loading, setLoading] = useState(true);
    const [selectedSize, setSelectedSize] = useState('42');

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
                        onChange={setSelectedSize}
                        options={[
                            { value: '40', label: '40 EU' },
                            { value: '41', label: '41 EU' },
                            { value: '42', label: '42 EU' },
                            { value: '43', label: '43 EU' },
                            { value: '44', label: '44 EU' },
                        ]}
                    />

                    <div className="item-actions">
                        <PrimaryButton
                            onClick={() =>
                                alert(`Товар "${item.name}" (розмір ${selectedSize}) додано до кошика!`)
                            }
                        >
                            Купити зараз
                        </PrimaryButton>
                        <button className="secondary-btn" onClick={() => navigate(-1)}>
                            ← Назад
                        </button>
                    </div>
                </div>
            </div>
        </main>
    );
};
