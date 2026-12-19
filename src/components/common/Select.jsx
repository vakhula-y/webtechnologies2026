import React from 'react';
import './Select.css';

export const Select = ({ label, options = [], value, onChange, name }) => {
  return (
    <div className="select-container">
      {label && <label className="select-label">{label}</label>}
      <select name={name} value={value} onChange={onChange} className="custom-select">
        {options.map((option, idx) => (
          <option key={idx} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>
    </div>
  );
};