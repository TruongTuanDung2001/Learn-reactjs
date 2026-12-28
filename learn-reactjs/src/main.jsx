import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import App from './App.jsx'
import ToDoList from './ToDoList.jsx'
import DigitalClock from './DigitalClock.jsx'
import ComponentA from './ComponentA.jsx'
import MyComponent4 from './MyComponent4.jsx'
import StopWatch from './StopWatch.jsx'

// import './index.css';

createRoot(document.getElementById('root')).render(
  <StrictMode>
    {/* <ToDoList /> */}
    {/* <App /> */}
    {/* { <DigitalClock />} */}
    {/* {<ComponentA />} */}
    {/* {<MyComponent4 />} */}
    {<StopWatch />}
  </StrictMode>,
)
