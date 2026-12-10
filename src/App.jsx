import { Routes, Route } from 'react-router-dom';

import Footer from './components/layout/Footer.jsx';
import HomePage from './Pages/HomePage.jsx';
import Proyectos from './pages/Proyectos.jsx';
import SobreMi from './pages/SobreMi.jsx';
import Contacto from './pages/Contacto.jsx';
import ImagenInteractiva from './components/img.jsx'

export default function App() {
    return (
        <>
            {/* <Header />
            <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/proyectos" element={<Proyectos />} />
                <Route path="/sobre-mi" element={<SobreMi />} />
                <Route path="/contacto" element={<Contacto />} />
                <Route path="/imagen" element={<ImagenInteractiva />} />
            </Routes>
            <Footer /> */}
                <ImagenInteractiva>
                    <HomePage />
                </ImagenInteractiva>
            
        </>
    );
}