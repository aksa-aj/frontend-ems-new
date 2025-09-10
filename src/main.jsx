// Entry point of your React app i.e main.jsx is the entry point for the React application logic.
// It renders the App component into the DOM.
import { BrowserRouter } from "react-router-dom";
import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
//import bootstrap css and js files
import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap/dist/js/bootstrap.bundle.min.js";
//if we are typing this here instead of in App.jsx, because in the case where we create another jsx file, 
//we have to type that there again, so by typing it in main, we don't need to type it again and again

//Mount the App into the #root element from index.html
createRoot(document.getElementById('root')).render(
 //Wrap App with Router
  <StrictMode>
     <BrowserRouter>
       <App />
    </BrowserRouter>
  </StrictMode>,
)
