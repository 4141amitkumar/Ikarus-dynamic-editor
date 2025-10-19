import React from 'react';
const ColorPicker = ({ label, value, onChange }) => {
  return (
    <div style={{ marginBottom: '16px' }}>
      <label>{label}</label>
      <input
        type="color"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        style={{ height: '40px' }}
      />
    </div>
  );
};

export default ColorPicker;