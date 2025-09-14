import './index.css'
import React from 'react';
import App from './App.jsx'
import ReactDOM from 'react-dom/client'
import { RouterProvider,createBrowserRouter } from 'react-router-dom'
import CreateTrip from './create-trip/index.jsx';
import Header from './components/ui/custom/Header.jsx';
import { Toaster } from 'sonner';


const router=createBrowserRouter([
  {
    path:'/',
    element:<App/>
  },
  {
    path:'/create-trip',
    element:<CreateTrip/>

  }


])


ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <Header/>
   <Toaster/>
    <RouterProvider router={router} />
  </React.StrictMode>
);
