import React from 'react';

const Typography = ({ 
  as: Component = 'p', 
  text, 
  fontFamily, 
  fontWeight, 
  fontSize,
  fontStyle, 
  color,       
  ...rest     
}) => {

  const style = {
    fontFamily: fontFamily,
    fontWeight: fontWeight,
    fontSize: `${fontSize}px`,
    fontStyle: fontStyle,
    color: color,
    margin: 0,
    ...rest.style 
  };

  return (
    <Component style={style}>
      {text}
    </Component>
  );
};

export default Typography;