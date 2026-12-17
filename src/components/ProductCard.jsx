import React from 'react';
import { useNavigate } from 'react-router-dom';
import { resolveImageUrl } from '../api/sneakersApi';
import { PrimaryButton } from './UI';

export const ProductCard = ({ item }) => {
    const navigate = useNavigate();

    return (
        <div className="card">
            <img src={resolveImageUrl(item.image)} alt={item.name} />
            <div className="card-info">
                <span className="card-badge">
                    {item.brand} • {item.color}
                </span>
                <h3>{item.name}</h3>
                <p className="card-price">${item.price}</p>
                <PrimaryButton
                    onClick={() => navigate(`/item/${item.id}`)}
                    className="card-btn"
                >
                    Переглянути більше
                </PrimaryButton>
            </div>
        </div>
    );
};
