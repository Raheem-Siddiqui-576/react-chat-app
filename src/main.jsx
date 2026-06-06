import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import './index.css'
import App from './App.jsx'
import { ToastContainer } from "react-toastify";
import { ContextApi } from './context-api/context.jsx'


createRoot(document.getElementById('root')).render(
  <StrictMode>
    <ContextApi>
    <BrowserRouter>
    <ToastContainer/>  
    <App />
    </BrowserRouter>
    </ContextApi>
  </StrictMode>,
)
