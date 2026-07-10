import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App.jsx';

// Tạo root và render component App vào thẻ có id là 'root' trong tệp index.html
const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);