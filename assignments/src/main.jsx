import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './components/01-ProfileCard'
import Counter from './components/02-incrementDecrement'
import InputUser from './components/03-inputUseRef'


createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
    <Counter />
    <InputUser />
  </StrictMode>,
)
