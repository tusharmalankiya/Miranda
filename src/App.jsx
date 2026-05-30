import { BrowserRouter, Route, Routes } from 'react-router-dom';
import './App.css'
import Home from './pages/Home';
import About from './pages/About';
import Header from './components/layout/Header';
import Footer from './components/layout/Footer';
import Work from './pages/Work';
import Services from './pages/Services';
import ProjectDetails from './pages/ProjectDetails';
import { useEffect, useState } from 'react';
import ScrollToTop from './ScrollToTop';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

function App() {
  const [fontsReady, setFontsReady] = useState(false);

  useEffect(() => {
    document.fonts.ready.then(() => {
      setFontsReady(true);
    });
  }, []);

  // useEffect(()=>{

    let resizeTimeout;
    new ResizeObserver(() => {
      clearTimeout(resizeTimeout);
      resizeTimeout = setTimeout(() => ScrollTrigger.refresh(), 150);
    }).observe(document.body);
  // }, [])
    
  if (!fontsReady) return null;

  return (
    <>
      <BrowserRouter>
        <ScrollToTop />
        <Header />
        <Routes>
          <Route path='/' element={<Home />} />
          <Route path='/about' element={<About />} />
          <Route path='/work' element={<Work />} />
          <Route path='/services' element={<Services />} />
          <Route path='/project-details' element={<ProjectDetails />} />
          <Route path="*" element={<h1>Page doesn't found</h1>} />
        </Routes>
        <Footer />
      </BrowserRouter>
    </>
  )
}

export default App
