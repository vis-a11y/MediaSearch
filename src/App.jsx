// import React from 'react'

import { Routes ,Route } from "react-router-dom";
import HomePage from "./pages/HomePage";
import CollectionPage from "./pages/CollectionPage"
import Navbar from './components/Navbar'
import {ToastContainer} from 'react-toastify'

const App = () => {
  return (
    <div className="min-h-screen text-secondary-900 dark:text-white w-full gradient-bg transition-colors duration-500 relative overflow-hidden">
      {/* Ambient Background Glows */}
      <div className="fixed top-[-10%] left-[-10%] w-[40vw] h-[40vw] rounded-full bg-primary-500/20 blur-[120px] animate-pulse pointer-events-none z-0" />
      <div className="fixed bottom-[-10%] right-[-10%] w-[40vw] h-[40vw] rounded-full bg-accent-500/20 blur-[120px] animate-pulse pointer-events-none z-0" style={{ animationDelay: '2s' }} />
      <div className="fixed top-[40%] left-[60%] w-[30vw] h-[30vw] rounded-full bg-secondary-500/10 blur-[100px] animate-pulse pointer-events-none z-0" style={{ animationDelay: '1s' }} />

      {/* Main Content */}
      <div className="relative z-10 flex flex-col min-h-screen">
        <Navbar/>
        <Routes>
          <Route path ="/" element ={<HomePage/>}/>
          <Route path="/collection" element={<CollectionPage/>} />
        </Routes>
        <ToastContainer/>
      </div>
    </div>
  )
}

export default App

