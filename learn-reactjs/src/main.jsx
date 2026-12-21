import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import App from './App.jsx'
import ToDoList from './ToDoList.jsx'
import DigitalClock from './DigitalClock.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    {/* <ToDoList /> */}
    {/* <App /> */}
    { <DigitalClock />}
  </StrictMode>,
)
