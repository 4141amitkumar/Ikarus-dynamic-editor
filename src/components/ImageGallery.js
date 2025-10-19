import React from 'react';

const placeholderImages = [
  'https://t4.ftcdn.net/jpg/04/16/29/15/360_F_416291549_tlQRk0GnbRTdQ5m709t4Ub0MmFqr83Mr.jpg',
  'https://m.media-amazon.com/images/I/61SBk3gNINL._AC_UF894,1000_QL80_.jpg',
  'https://i.pinimg.com/736x/6a/2e/a1/6a2ea1039b9100aad4d47dacca5a8654.jpg',
  'https://wallpapers.com/images/featured/doctor-strange-pictures-6es4yutxrbl0nas9.jpg',
  'https://blog.playstation.com/tachyon/2022/06/0c3c20a8d8514501524a0859461f391572ea6e61.jpg?resize=1088%2C612&crop_strategy=smart',
];

const ImageGallery = ({ 
  spacing, 
  imageBorderRadius,
  layout,
  alignment,
  imageSize,
  objectFit,
  count = 5,
  columns = 3,
  aspectRatio = '1/1',
  imageIndex = 0
}) => {

  const isRow = layout === 'row';
  const getAlignSelf = (alignValue) => {
    if (isRow) return 'stretch'; 
    switch (alignValue) {
      case 'left':
        return 'flex-start';
      case 'right':
        return 'flex-end';
      case 'center':
      default:
        return 'center';
    }
  };
  const wrapperStyle = {
    alignSelf: getAlignSelf(alignment),
    width: isRow ? '100%' : 'auto', 
  };

  const galleryStyle = {
    display: 'grid',
    gap: `${spacing}px`,
    gridTemplateColumns: isRow ? `repeat(${columns}, 1fr)` : `repeat(${columns}, auto)`,
  };
  const imageStyle = {
    width: isRow ? '100%' : `${imageSize}px`, 
    objectFit: objectFit,
    height: 'auto',
    aspectRatio: aspectRatio,
    borderRadius: `${imageBorderRadius}px`,
  };

  const imagesToShow = placeholderImages.slice(imageIndex, imageIndex + count);

  return (
    <div style={wrapperStyle}> 
      <div style={galleryStyle}>
        {imagesToShow.map((src, index) => (
          <img 
            key={index} 
            src={src} 
            alt={`gallery item ${index + 1}`} 
            style={imageStyle} 
          />
        ))}
      </div>
    </div>
  );
};
export default ImageGallery;