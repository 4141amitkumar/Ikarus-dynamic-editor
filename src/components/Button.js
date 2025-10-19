import React from 'react';
const Button = ({ 
  label, 
  borderRadius, 
  shadow, 
  backgroundColor, 
  textColor 
}) => {

  const getShadow = (shadowValue) => {
    switch (shadowValue) {
      case 'small':
        return '0 2px 4px rgba(0,0,0,0.1)';
      case 'medium':
        return '0 5px 10px rgba(0,0,0,0.15)';
      case 'large':
        return '0 8px 16px rgba(0,0,0,0.2)';
      case 'none':
      default:
        return 'none';
    }
  };

  const style = {
    backgroundColor: backgroundColor,
    color: textColor,
    borderRadius: `${borderRadius}px`,
    boxShadow: getShadow(shadow),
    padding: '12px 24px',
    border: 'none',
    cursor: 'pointer',
    fontWeight: '500'
  };

  return (
    <button style={style}>
      {label}
    </button>
  );
};

export default Button;