import React from 'react';

export const PrimaryButton = ({ children, onClick, type = 'button', className = '' }) => (
    <button type={type} onClick={onClick} className={`primary-btn ${className}`}>
        {children}
    </button>
);

export const Select = ({ label, value, onChange, options }) => (
    <div className="select-wrapper">
        {label && <label>{label}</label>}
        <select
            value={value}
            onChange={(e) => onChange(e.target.value)}
            className="custom-select"
        >
            {options.map((opt) => (
                <option key={opt.value} value={opt.value}>
                    {opt.label}
                </option>
            ))}
        </select>
    </div>
);
