import { createRoot } from 'react-dom/client'
import App from './App.tsx'
import './index.css'
import '@/lib/pwaRegister'

createRoot(document.getElementById("root")!).render(<App />);
