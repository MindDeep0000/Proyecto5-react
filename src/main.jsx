import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import Plantilla1 from './Plantilla1.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <Plantilla1 tit="PROGRAMACION WEB II" nom="EL pepe"></Plantilla1>
  </StrictMode>,
)
