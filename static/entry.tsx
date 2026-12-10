import React from 'react';
import { createRoot } from 'react-dom/client';
import App from '../src/App';
import { FileRouter } from './shim';

const host = document.getElementById('root');
if (host) {
    createRoot(host).render(
        <FileRouter>
            <App />
        </FileRouter>,
    );
}
