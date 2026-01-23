import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import './index.css';
import { List } from './RenderingLists.jsx';
import App from './App.jsx';
import { PackingList } from './ConditionalRendering.jsx';
createRoot(document.getElementById('root')).render(
  <StrictMode>
    <List />
  </StrictMode>,
);
