import React from 'react';
import { createRoot } from 'react-dom/client';
import { App } from './app/App.js';
import { UiReference } from './ui/UiReference.js';
import './ui/tokens.css';
import './ui/ui.css';

const root = document.getElementById('root');
if (!root) throw new Error('Elemento root não encontrado.');
const reference = new URLSearchParams(window.location.search).get('preview') === 'ui';
createRoot(root).render(<React.StrictMode>{reference ? <UiReference /> : <App />}</React.StrictMode>);
