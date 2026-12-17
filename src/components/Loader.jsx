import React from 'react';

export const Loader = ({ text = 'Завантаження...' }) => (
    <div className="loader-container" role="status" aria-live="polite">
        <div className="loader-spinner" />
        {text && <p className="loader-text">{text}</p>}
    </div>
);
