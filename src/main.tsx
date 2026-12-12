import { createRoot } from 'react-dom/client';
import Praticas from './Praticas';
import './style.css';

const raiz = document.getElementById('exercicio');
if (raiz) createRoot(raiz).render(<Praticas />);
