import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';
import CustomeThemeProvider from './theme/ThemeContext';
import ErrorBoundary from './ErrorBoundary';

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
    <ErrorBoundary>
      <CustomeThemeProvider>
        <App />
      </CustomeThemeProvider>
    </ErrorBoundary>
);
