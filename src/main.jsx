import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import App from './App.jsx';
import App2 from './v2/App2.jsx';
import v1css from './styles.css?inline';
import v2css from './v2/v2.css?inline';

/* Landing-page version: ?v=2 shows version 2, anything else version 1. */
const version = new URLSearchParams(window.location.search).get('v') === '2' ? 2 : 1;

const FONTS = {
  1: 'https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,500;0,600;0,700;1,500;1,600&family=Manrope:wght@400;500;600;700&display=swap',
  2: 'https://fonts.googleapis.com/css2?family=Source+Serif+4:opsz,wght@8..60,500..700&family=Hanken+Grotesk:wght@300..700&display=swap',
};

const font = document.createElement('link');
font.rel = 'stylesheet';
font.href = FONTS[version];
document.head.appendChild(font);

const style = document.createElement('style');
style.textContent = version === 2 ? v2css : v1css;
document.head.appendChild(style);

document.documentElement.classList.add(version === 2 ? 'lx' : 'js');
if (version === 2) document.title = 'Sattva Aaranya, Mysore Road | 3 & 4 BHK Residences | Living Homez';

createRoot(document.getElementById('root')).render(
  <StrictMode>
    {version === 2 ? <App2 /> : <App />}
  </StrictMode>,
);
