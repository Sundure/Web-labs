import React, { useState, createContext } from 'react';
import { INITIAL_SNEAKERS } from '../data/mockData';

export const SneakersContext = createContext();

export const SneakersProvider = ({ children }) => {
    const [sneakers, setSneakers] = useState(INITIAL_SNEAKERS);

    const addSneaker = (newItem) => {
        setSneakers((prev) => [...prev, newItem]);
    };

    return (
        <SneakersContext.Provider value={{ sneakers, addSneaker }}>
            {children}
        </SneakersContext.Provider>
    );
};
