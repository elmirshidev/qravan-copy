import React, { useEffect } from 'react'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import Home from './pages/Home'
import PlacePage from './components/categorypage/PlacePage';
import Komanda from './pages/Footer/Komanda';
import AlətlərvəEndirimlər from './pages/Footer/AlətlərvəEndirimlər';
import TəlimatlarvəResurslar from './pages/Footer/TəlimatlarvəResurslar';
import ŞərtlərvəQaydalar from './pages/Footer/ŞərtlərvəQaydalar';
import AOS from 'aos';
import 'aos/dist/aos.css';

export const App = () => {
  
  useEffect(() => {
    AOS.init({
      duration: 1000, 
      once: true,     
    });
  }, []);

  return (
    <BrowserRouter>
        <Routes>
            <Route path='/' element={<Home/>}></Route>
            <Route path="/mekan/:mekanName" element={<PlacePage />} />
            <Route path='/komanda' element={<Komanda/>}></Route>
            <Route path='/alətlərvəendirimlər' element={<AlətlərvəEndirimlər/>}></Route>
            <Route path='/təlimatlarvəresurslar' element={<TəlimatlarvəResurslar/>}></Route>
            <Route path='/sərtlərvəqaydalar' element={<ŞərtlərvəQaydalar/>}></Route>
        </Routes>
    </BrowserRouter>
  )
}
