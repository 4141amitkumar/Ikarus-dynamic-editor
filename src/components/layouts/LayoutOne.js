import React from 'react';
import { useConfig } from '../../context/ConfigContext';
import Typography from '../Typography';
import Button from '../Button';
import ImageGallery from '../ImageGallery';

const LayoutOne = () => {
  const { config } = useConfig();

  const layoutStyle = {
    display: 'flex',
    flexDirection: 'column',
    gap: '40px',
  };
  const headerStyle = {
    display: 'flex',
    flexDirection: 'column',
    gap: '12px',
    borderBottom: `${config.stroke.weight}px solid ${config.stroke.color}`,
    paddingBottom: '32px',
    textAlign: 'center',
    alignItems: 'center',
  };

  const bodyStyle = {
    display: 'flex',
    flexDirection: 'column',
    gap: '24px',
  };

  const quoteStyle = {
    borderLeft: `4px solid ${config.stroke.color}`,
    paddingLeft: '20px',
    margin: '16px 0',
  };
  
  const buttonContainerStyle = {
    textAlign: config.button.alignment,
    width: '100%',
    paddingTop: '16px',
    borderTop: `${config.stroke.weight}px solid ${config.stroke.color}`,
    marginTop: '24px',
  };

  return (
    <div style={layoutStyle}>
      
      <div style={headerStyle}>
        <Typography
          as="h1"
          text="Inside the Marvel Cinematic Universe"
          fontFamily={config.typography.fontFamily}
          fontWeight={700}
          fontSize={36}
          color={config.typography.color}
        />
        <Typography
          as="p"
          text="This is Layout One. A complex, multi-paragraph layout. Every single text style, image, and button is controlled by the editor. Try changing the text color or font style."
          fontFamily={config.typography.fontFamily}
          fontWeight={config.typography.fontWeight}
          fontSize={config.typography.fontSize}
          color={config.typography.color}
          style={{ maxWidth: '700px' }}
        />
      </div>

      <ImageGallery
        spacing={config.gallery.spacing}
        imageBorderRadius={config.gallery.imageBorderRadius}
        layout="row"
        alignment="center"
        imageSize={config.gallery.imageSize}
        objectFit={config.gallery.objectFit}
        count={1}
        columns={1}
        aspectRatio="16/9"
        imageIndex={0}
      />

      <div style={bodyStyle}>
        <Typography
          as="h2"
          text="The Core Trinities"
          fontFamily={config.typography.fontFamily}
          fontWeight={600}
          fontSize={24}
          color={config.typography.color}
        />
        <Typography
          as="p"
          text="The MCU is built on its characters. The original trinity of Iron Man, Captain America, and Thor laid the groundwork. Their individual journeys and combined strength defined an era of filmmaking. This editor lets you customize how you present them."
          fontFamily={config.typography.fontFamily}
          fontWeight={config.typography.fontWeight}
          fontSize={config.typography.fontSize}
          color={config.typography.color}
        />
        
        <Typography
          as="blockquote"
          text="'Part of the journey is the end.' - Tony Stark. Use the 'Font Style' control to make this quote italic. It also uses the 'Stroke' color for its border."
          fontFamily={config.typography.fontFamily}
          fontWeight={config.typography.fontWeight}
          fontSize={config.typography.fontSize}
          color={config.typography.color}
          fontStyle={config.typography.fontStyle}
          style={quoteStyle}
        />
        <Typography
          as="p"
          text="Use the gallery controls to change the layout below. You can switch from a responsive 'Row' to a fixed 'Grid', and then align that grid left, center, or right. You can even change the image size and fit!"
          fontFamily={config.typography.fontFamily}
          fontWeight={config.typography.fontWeight}
          fontSize={config.typography.fontSize}
          color={config.typography.color}
        />
        <ImageGallery
          spacing={config.gallery.spacing}
          imageBorderRadius={config.gallery.imageBorderRadius}
          layout={config.gallery.layout}
          alignment={config.gallery.alignment}
          imageSize={config.gallery.imageSize}
          objectFit={config.gallery.objectFit}
          count={3}
          columns={3}
          aspectRatio="1/1"
          imageIndex={1}
        />
      </div>
            <div style={buttonContainerStyle}>
        <Button
          label="Explore More Heroes"
          borderRadius={config.button.borderRadius}
          shadow={config.button.shadow}
          backgroundColor={config.button.backgroundColor}
          textColor={config.button.textColor}
        />
      </div>
    </div>
  );
};
export default LayoutOne;