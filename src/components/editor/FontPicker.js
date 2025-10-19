import React from 'react';

const FontPicker = ({ label, value, onChange }) => {
  const fonts = ['Inter', 'Roboto', 'Poppins', 'Georgia', 'Verdana'];

  return (
    <div style={{ marginBottom: '16px' }}>
      <label>{label}</label>
      <select value={value} onChange={(e) => onChange(e.target.value)}>
        {fonts.map((font) => (
          <option key={font} value={font}>
            {font}
          </option>
        ))}
      </select>
    </div>
  );
};

export default FontPicker;