import React from 'react';
const Slider = ({ label, value, onChange, min = 0, max = 100, step = 1 }) => {
  return (
    <div style={{ marginBottom: '16px' }}>
      <label>{label}</label>
      <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
        <input
          type="range"
          min={min}
          max={max}
          step={step}
          value={value}
          onChange={(e) => onChange(Number(e.target.value))}
          style={{ flexGrow: 1 }}
        />
        <input
          type="number"
          min={min}
          max={max}
          step={step}
          value={value}
          onChange={(e) => onChange(Number(e.target.value))}
          style={{ width: '70px' }}
        />
      </div>
    </div>
  );
};

export default Slider;