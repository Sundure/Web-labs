import React, { useState } from 'react';
import { INITIAL_SNEAKERS } from '../data/mockData';
import { PrimaryButton, Select } from '../components/UI';
import { ProductCard } from '../components/ProductCard';

export const CatalogPage = () => {
    const [brandFilter, setBrandFilter] = useState('ALL');
    const [colorFilter, setColorFilter] = useState('ALL');

    const brandOptions = [
        { value: 'ALL', label: 'Усі бренди' },
        ...Array.from(new Set(INITIAL_SNEAKERS.map((s) => s.brand))).map((b) => ({
            value: b,
            label: b,
        })),
    ];

    const colorOptions = [
        { value: 'ALL', label: 'Усі кольори' },
        ...Array.from(new Set(INITIAL_SNEAKERS.map((s) => s.color))).map((c) => ({
            value: c,
            label: c,
        })),
    ];

    return (
        <main>
            <section className="controls">
                <input
                    type="text"
                    placeholder="Пошук за назвою, брендом, кольором..."
                    readOnly
                />

                <Select value={brandFilter} onChange={setBrandFilter} options={brandOptions} />
                <Select value={colorFilter} onChange={setColorFilter} options={colorOptions} />

                <PrimaryButton>Сортувати за ціною</PrimaryButton>
            </section>

            <section className="grid-container">
                {INITIAL_SNEAKERS.map((item) => (
                    <ProductCard key={item.id} item={item} />
                ))}
            </section>
        </main>
    );
};
