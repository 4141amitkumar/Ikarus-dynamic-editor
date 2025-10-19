import React, { useState } from 'react';
import { useConfig } from '../../context/ConfigContext';
import Typography from '../Typography';
import Button from '../Button';
import ImageGallery from '../ImageGallery';

const ProjectCard = ({ card, config, dispatch, isFeatured }) => {
  const [isHovered, setIsHovered] = useState(false);

  const cardItemStyle = {
    border: `${config.stroke.weight}px solid ${config.stroke.color}`,
    borderRadius: `${config.layout.cardCornerRadius}px`,
    backgroundColor: config.layout.sectionBgColor,
    boxShadow: isHovered ? '0 10px 20px rgba(0,0,0,0.1)' : '0 4px 12px rgba(0,0,0,0.05)',
    display: 'flex',
    flexDirection: isFeatured ? 'row' : 'column',
    transition: 'all 0.3s ease',
    transform: isHovered ? 'translateY(-5px)' : 'translateY(0px)',
    position: 'relative',
    overflow: 'hidden',
  };
  
  const cardContentStyle = {
    padding: '24px',
    display: 'flex',
    flexDirection: 'column',
    flexGrow: 1,
    gap: '12px',
    flex: 1,
  };

  const imageWrapperStyle = {
    flex: isFeatured ? 1.5 : 1,
    minWidth: isFeatured ? '300px' : 'auto',
  };
  
  const buttonContainerStyle = {
    textAlign: config.button.alignment,
    marginTop: 'auto',
    paddingTop: '20px',
  };

  const handleRemove = (e) => {
    e.stopPropagation();
    if (window.confirm('Remove this card?')) {
      dispatch({ type: 'REMOVE_CARD', payload: { id: card.id } });
    }
  };

  return (
    <div 
      style={cardItemStyle}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <button onClick={handleRemove} style={{...removeButtonStyle, display: isHovered ? 'block' : 'none'}}>
        &times;
      </button>

      <div style={imageWrapperStyle}>
        <ImageGallery
          spacing={config.gallery.spacing}
          imageBorderRadius={0}
          layout="row"
          alignment="center"
          imageSize={config.gallery.imageSize}
          objectFit={config.gallery.objectFit}
          imageIndex={card.imgIndex}
          count={1}
          columns={1}
          aspectRatio={isFeatured ? '1/1' : '16/9'}
        />
      </div>

      <div style={cardContentStyle}>
        <Typography
          as="h3"
          text={card.title}
          fontFamily={config.typography.fontFamily}
          fontWeight={600}
          fontSize={20}
          color={config.typography.color}
        />
        <Typography
          as="p"
          text={card.description} 
          fontFamily={config.typography.fontFamily}
          fontWeight={config.typography.fontWeight}
          fontSize={15}
          color={config.typography.color}
        />
        <div style={buttonContainerStyle}>
          <Button
            label="View Profile"
            borderRadius={config.button.borderRadius}
            shadow={config.button.shadow}
            backgroundColor={config.button.backgroundColor}
            textColor={config.button.textColor}
          />
        </div>
      </div>
    </div>
  );
};

const LayoutTwo = () => {
  const { config, dispatch } = useConfig();
  
  const initialCards = [
    { id: 1, title: 'Tony Stark - Iron Man', description: 'Genius, billionaire, playboy, philanthropist. The hero that started it all.', imgIndex: 0 },
    { id: 2, title: 'Thor Odinson', description: 'The God of Thunder. Wielder of Mjölnir and Stormbreaker.', imgIndex: 1 },
    { id: 3, title: 'Steve Rogers - Captain America', description: 'The First Avenger. A super-soldier with a heart of gold.', imgIndex: 2 },
  ];
  
  const cards = (config.layoutTwoConfig && config.layoutTwoConfig.cards && config.layoutTwoConfig.cards.length > 0) 
    ? config.layoutTwoConfig.cards 
    : initialCards;
  
  const processedCards = cards.map(card => ({
    ...card,
    title: card.title || 'New Hero',
    description: card.description || 'Add a description for this hero.',
  }));

  const headerStyle = {
    textAlign: 'center',
    marginBottom: '40px',
  };

  const gridStyle = {
    display: 'grid',
    gridTemplateColumns: 'repeat(2, 1fr)',
    gap: '30px',
  };

  const featuredCardStyle = {
    gridColumn: '1 / -1',
  };

  return (
    <div>
      <div style={headerStyle}>
        <Typography
          as="h2"
          text="Avengers Initiative"
          fontFamily={config.typography.fontFamily}
          fontWeight={700}
          fontSize={36}
          color={config.typography.color}
        />
        <Typography
          as="p"
          text="This is Layout Two, showcasing key heroes. The first item is 'Featured'. Use the 'Add Card' button in the editor to add more heroes to the roster!"
          fontFamily={config.typography.fontFamily}
          fontWeight={config.typography.fontWeight}
          fontSize={config.typography.fontSize}
          color={config.typography.color}
        />
      </div>
      
      <div style={gridStyle}>
        {processedCards.map((card, index) => (
          <div key={card.id} style={index === 0 ? featuredCardStyle : {}}>
            <ProjectCard 
              card={card} 
              config={config} 
              dispatch={dispatch} 
              isFeatured={index === 0}
            />
          </div>
        ))}
      </div>
    </div>
  );
};

export default LayoutTwo;
const removeButtonStyle = {
  position: 'absolute',
  top: 12,
  right: 12,
  zIndex: 10,
  background: 'rgba(255, 0, 0, 0.7)',
  color: 'white',
  border: '2px solid white',
  borderRadius: '50%',
  width: 30,
  height: 30,
  cursor: 'pointer',
  fontSize: 18,
  lineHeight: '26px',
  padding: 0,
  fontWeight: 'bold',
  boxShadow: '0 2px 5px rgba(0,0,0,0.2)',
};