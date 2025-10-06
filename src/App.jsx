import { BrowserRouter, Route, Routes } from 'react-router-dom';
import './App.css'
import Home from './pages/Home';
import About from './pages/About';
import Header from './components/layout/Header';
import Footer from './components/layout/Footer';
import Work from './pages/Work';
import Services from './pages/Services';
import ProjectDetails from './pages/ProjectDetails';
import Lenis from 'lenis';
import { useEffect } from 'react';

function App() {
   useEffect(() => {
    const lenis = new Lenis({
      smooth: true,
      lerp: 0.1, // scroll speed (lower = smoother)
      duration: 1.2, // how long the scroll should take
    });

    function raf(time) {
      lenis.raf(time);
      requestAnimationFrame(raf);
    }

    requestAnimationFrame(raf);

    return () => {
      lenis.destroy();
    };
  }, []);

  return (
    <>
      <BrowserRouter>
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
