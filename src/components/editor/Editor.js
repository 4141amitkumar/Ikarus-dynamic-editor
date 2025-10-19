import React, { useRef } from 'react';
import { useConfig } from '../../context/ConfigContext';
import Slider from './Slider';
import ColorPicker from './ColorPicker';
import FontPicker from './FontPicker';
import ButtonGroup from './ButtonGroup';

const ioButtonStyle = {
  flex: 1,
  padding: '10px',
  backgroundColor: '#f0f0f0',
  border: '1px solid #ddd',
  borderRadius: '4px',
  cursor: 'pointer',
  fontSize: '14px',
  textAlign: 'center',
};

const resetButtonStyle = {
  ...ioButtonStyle,
  backgroundColor: '#fce8e6',
  color: '#a50e0e',
  borderColor: '#f5c6cb',
};

const Editor = ({ setViewport }) => {
  const { config, dispatch } = useConfig();
  const fileInputRef = useRef(null);
  const handleStyleChange = (section, key, value) => {
    dispatch({
      type: 'UPDATE_STYLE',
      payload: { section, key, value },
    });
  };
  const handleReset = () => {
    if (window.confirm('Are you sure you want to reset all styles?')) {
      dispatch({ type: 'RESET_STYLES' });
    }
  };

  const handleExport = () => {
    const jsonString = JSON.stringify(config, null, 2);
    const blob = new Blob([jsonString], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'ui-config.json';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  const handleImportClick = () => {
    fileInputRef.current.click();
  };

  const handleFileChange = (event) => {
    const file = event.target.files[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (e) => {
      try {
        const importedConfig = JSON.parse(e.target.result);
        dispatch({ type: 'IMPORT_CONFIG', payload: importedConfig });
      } catch (error) {
        alert('Error: Invalid JSON file.');
      }
    };
    reader.readAsText(file);
    event.target.value = null;
  };

  return (
    <div>
      <div className="control-group">
        <h3>Actions</h3>
        <label>Viewport Preview</label>
        <ButtonGroup
          label=""
          value={null} 
          onChange={(value) => setViewport(value)}
          options={[
            { label: 'Mobile', value: '420px' },
            { label: 'Tablet', value: '768px' },
            { label: 'Desktop', value: '100%' },
          ]}
        />

        <div style={{ display: 'flex', gap: '8px', marginBottom: '16px', marginTop: '16px' }}>
          <button style={ioButtonStyle} onClick={handleImportClick}>
            Import
          </button>
          <button style={ioButtonStyle} onClick={handleExport}>
            Export
          </button>
        </div>
        <button
          style={{ ...resetButtonStyle, width: '100%' }}
          onClick={handleReset}
        >
          Reset All Styles
        </button>
        <input
          type="file"
          ref={fileInputRef}
          onChange={handleFileChange}
          accept="application/json"
          style={{ display: 'none' }}
        />
      </div>

      <div className="control-group">
        <h3>Typography</h3>
        <FontPicker
          label="Font Family"
          value={config.typography.fontFamily}
          onChange={(value) => handleStyleChange('typography', 'fontFamily', value)}
        />
        <Slider
          label="Font Size (px)"
          min={10} max={30}
          value={config.typography.fontSize}
          onChange={(value) => handleStyleChange('typography', 'fontSize', value)}
        />
        <Slider
          label="Font Weight"
          min={100} max={900} step={100}
          value={config.typography.fontWeight}
          onChange={(value) => handleStyleChange('typography', 'fontWeight', value)}
        />
        <ColorPicker
          label="Text Color"
          value={config.typography.color}
          onChange={(value) => handleStyleChange('typography', 'color', value)}
        />
        <ButtonGroup
          label="Font Style"
          value={config.typography.fontStyle}
          onChange={(value) => handleStyleChange('typography', 'fontStyle', value)}
          options={[
            { label: 'Normal', value: 'normal' },
            { label: 'Italic', value: 'italic' },
          ]}
        />
      </div>

      <div className="control-group">
        <h3>Button</h3>
        <Slider
          label="Border Radius (px)"
          max={25}
          value={config.button.borderRadius}
          onChange={(value) => handleStyleChange('button', 'borderRadius', value)}
        />
        <ButtonGroup
          label="Shadow"
          value={config.button.shadow}
          onChange={(value) => handleStyleChange('button', 'shadow', value)}
          options={[
            { label: 'None', value: 'none' },
            { label: 'Small', value: 'small' },
            { label: 'Medium', value: 'medium' },
            { label: 'Large', value: 'large' },
          ]}
        />
        <ButtonGroup
          label="Alignment"
          value={config.button.alignment}
          onChange={(value) => handleStyleChange('button', 'alignment', value)}
          options={[
            { label: 'Left', value: 'left' },
            { label: 'Center', value: 'center' },
            { label: 'Right', value: 'right' },
          ]}
        />
        <ColorPicker
          label="Background Color"
          value={config.button.backgroundColor}
          onChange={(value) => handleStyleChange('button', 'backgroundColor', value)}
        />
        <ColorPicker
          label="Text Color"
          value={config.button.textColor}
          onChange={(value) => handleStyleChange('button', 'textColor', value)}
        />
      </div>

      <div className="control-group">
        <h3>Layout</h3>
        <Slider
          label="Container Padding (px)"
          max={50}
          value={config.layout.containerPadding}
          onChange={(value) => handleStyleChange('layout', 'containerPadding', value)}
        />
        <Slider
          label="Card Corner Radius (px)"
          max={25}
          value={config.layout.cardCornerRadius}
          onChange={(value) => handleStyleChange('layout', 'cardCornerRadius', value)}
        />
         <ColorPicker
          label="Section Background"
          value={config.layout.sectionBgColor}
          onChange={(value) => handleStyleChange('layout', 'sectionBgColor', value)}
        />
        <ButtonGroup
          label="Layout Design"
          value={config.layout.currentLayout}
          onChange={(value) => handleStyleChange('layout', 'currentLayout', value)}
          options={[
            { label: 'Design One', value: 'layout-one' },
            { label: 'Design Two', value: 'layout-two' },
          ]}
        />
      </div>
      
      <div className="control-group">
        <h3>Image Gallery</h3>
        <Slider
          label="Image Spacing (px)"
          max={40}
          value={config.gallery.spacing}
          onChange={(value) => handleStyleChange('gallery', 'spacing', value)}
        />
        <Slider
          label="Image Border Radius (px)"
          max={50}
          value={config.gallery.imageBorderRadius}
          onChange={(value) => handleStyleChange('gallery', 'imageBorderRadius', value)}
        />
        
        <ButtonGroup
          label="Gallery Layout"
          value={config.gallery.layout}
          onChange={(value) => handleStyleChange('gallery', 'layout', value)}
          options={[
            { label: 'Row (Responsive)', value: 'row' },
            { label: 'Grid (Fixed)', value: 'grid' },
          ]}
        />
        
        {config.gallery.layout === 'grid' && (
          <Slider
            label="Image Size (px)"
            min={50}
            max={250}
            value={config.gallery.imageSize}
            onChange={(value) => handleStyleChange('gallery', 'imageSize', value)}
          />
        )}

        <ButtonGroup
          label="Image Fit"
          value={config.gallery.objectFit}
          onChange={(value) => handleStyleChange('gallery', 'objectFit', value)}
          options={[
            { label: 'Cover', value: 'cover' },
            { label: 'Contain', value: 'contain' },
          ]}
        />

        {config.gallery.layout === 'grid' && (
          <ButtonGroup
            label="Grid Alignment"
            value={config.gallery.alignment}
            onChange={(value) => handleStyleChange('gallery', 'alignment', value)}
            options={[
              { label: 'Left', value: 'left' },
              { label: 'Center', value: 'center' },
              { label: 'Right', value: 'right' },
            ]}
          />
        )}
      </div>

      <div className="control-group">
        <h3>Stroke (Borders)</h3>
        <Slider
          label="Stroke Weight (px)"
          max={5}
          value={config.stroke.weight}
          onChange={(value) => handleStyleChange('stroke', 'weight', value)}
        />
        <ColorPicker
          label="Stroke Color"
          value={config.stroke.color}
          onChange={(value) => handleStyleChange('stroke', 'color', value)}
        />
      </div>

      <div className="control-group">
        <h3>Layout Two Content</h3>
        <button 
          style={{...ioButtonStyle, width: '100%'}}
          onClick={() => dispatch({ type: 'ADD_CARD' })}
        >
          Add New Hero Card
        </button>
      </div>

    </div>
  );
};

export default Editor;