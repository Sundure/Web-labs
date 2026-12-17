import React from 'react';
import { PrimaryButton } from './UI';

export const ProductCard = ({ item }) => (
    <div className="card">
        <img src={item.image} alt={item.name} />
        <div className="card-info">
            <span className="card-badge">
                {item.brand} • {item.color}
            </span>
            <h3>{item.name}</h3>
            <p className="card-price">${item.price}</p>
            <PrimaryButton className="card-btn">
                Переглянути більше
            </PrimaryButton>
        </div>
    </div>
);
