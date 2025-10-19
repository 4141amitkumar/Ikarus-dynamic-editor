import React from 'react';

const ButtonGroup = ({ label, options, value, onChange }) => {
  const buttonStyle = {
    padding: '8px 12px',
    border: '1px solid #ddd',
    backgroundColor: '#fff',
    cursor: 'pointer',
    flex: 1,
  };

  const activeStyle = {
    ...buttonStyle,
    backgroundColor: '#1E1E1E',
    color: '#fff',
    borderColor: '#1E1E1E',
  };

  return (
    <div style={{ marginBottom: '16px' }}>
      <label>{label}</label>
      <div style={{ display: 'flex', borderRadius: '4px', overflow: 'hidden' }}>
        {options.map((option) => (
          <button
            key={option.value}
            style={value === option.value ? activeStyle : buttonStyle}
            onClick={() => onChange(option.value)}
          >
            {option.label}
          </button>
        ))}
      </div>
    </div>
  );
};
export default ButtonGroup;