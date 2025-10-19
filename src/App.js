import React from 'react';
import LivePreview from './components/LivePreview';
import Editor from './components/editor/Editor'; 
import { ConfigProvider } from './context/ConfigContext';
import './App.css';

function App() {
  return (
    <ConfigProvider>
      <div className="App-container"> 
        <div className="editor-panel">
          <Editor />
        </div>
        <div className="preview-panel">
          <LivePreview />
        </div>
      </div>
    </ConfigProvider>
  );
}
export default App;