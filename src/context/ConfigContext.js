import React, { createContext, useReducer, useContext } from 'react';
export const initialConfig = {
  typography: {
    fontFamily: 'Inter',
    fontWeight: 500,
    fontSize: 16,
    fontStyle: 'normal',
    color: '#374151',
  },
  button: {
    borderRadius: 8,
    shadow: 'small',
    alignment: 'left',
    backgroundColor: '#1E1E1E',
    textColor: '#FFFFFF',
  },
  gallery: {
    layout: 'row',
    alignment: 'center',
    spacing: 16,
    imageBorderRadius: 12,
    imageSize: 150,
    objectFit: 'cover',
  },
  layout: {
    cardCornerRadius: 10,
    containerPadding: 24,
    sectionBgColor: '#FFFFFF',
    currentLayout: 'layout-one',
  },
  stroke: {
    color: '#E0E0E0',
    weight: 1,
  },
  layoutTwoConfig: {
    cards: [
      { id: 1, title: 'Tony Stark - Iron Man', description: 'Genius, billionaire, playboy, philanthropist. The hero that started it all.', imgIndex: 0 },
      { id: 2, title: 'Thor Odinson', description: 'The God of Thunder. Wielder of Mjölnir and Stormbreaker.', imgIndex: 1 },
      { id: 3, title: 'Steve Rogers - Captain America', description: 'The First Avenger. A super-soldier with a heart of gold.', imgIndex: 2 },
    ]
  }
};

const configReducer = (state, action) => {
  switch (action.type) {
    case 'UPDATE_STYLE':
      const { section, key, value } = action.payload;
      return {
        ...state,
        [section]: {
          ...state[section],
          [key]: value,
        },
      };
    
    case 'RESET_STYLES':
      return initialConfig;

    case 'IMPORT_CONFIG':
      return {
        ...initialConfig,
        ...action.payload,
      };

    case 'ADD_CARD':
      const newCard = {
        id: Date.now(),
        title: 'New Hero',
        description: 'Add a description for this hero.',
        imgIndex: Math.floor(Math.random() * 5)
      };
      return {
        ...state,
        layoutTwoConfig: {
          ...state.layoutTwoConfig,
          cards: [...state.layoutTwoConfig.cards, newCard]
        }
      };
    
    case 'REMOVE_CARD':
      return {
        ...state,
        layoutTwoConfig: {
          ...state.layoutTwoConfig,
          cards: state.layoutTwoConfig.cards.filter(card => card.id !== action.payload.id)
        }
      };

    default:
      return state;
  }
};

const ConfigContext = createContext();
export const ConfigProvider = ({ children }) => {
  const [state, dispatch] = useReducer(configReducer, initialConfig);

  return (
    <ConfigContext.Provider value={{ config: state, dispatch }}>
      {children}
    </ConfigContext.Provider>
  );
};
export const useConfig = () => {
  const context = useContext(ConfigContext);
  if (!context) {
    throw new Error('useConfig must be used within a ConfigProvider');
  }
  return context;
};