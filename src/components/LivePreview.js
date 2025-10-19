import React from 'react';
import { useConfig } from '../context/ConfigContext';
import LayoutOne from './layouts/LayoutOne';
import LayoutTwo from './layouts/LayoutTwo';

const LivePreview = () => {
  const { config } = useConfig();
  const cardStyle = {
    backgroundColor: config.layout.sectionBgColor,
    padding: `${config.layout.containerPadding}px`,
    borderRadius: `${config.layout.cardCornerRadius}px`,
    boxShadow: '0 4px 12px rgba(0,0,0,0.05)',
    border: `${config.stroke.weight}px solid ${config.stroke.color}`,
    transition: 'all 0.3s cubic-bezier(0.25, 0.8, 0.25, 1)',
    maxWidth: '800px',
    margin: '40px auto',
    border: `${config.stroke.weight}px solid ${config.stroke.color}`,
  };

  const renderLayout = () => {
    switch (config.layout.currentLayout) {
      case 'layout-one':
        return <LayoutOne />;
      case 'layout-two':
        return <LayoutTwo />;
      default:
        return <LayoutOne />;
    }
  };

  return (
    <div style={cardStyle}>
      {renderLayout()}
    </div>
  );
};

export default LivePreview;