import { useEffect } from 'react';

import HomePage from './Pages/HomePage.jsx';
import Proyectos from './Pages/Proyectos.jsx';
import SobreMi from './Pages/SobreMi.jsx';
import Contacto from './Pages/Contacto.jsx';
import ImagenInteractiva from './components/img.jsx';

export default function App() {
    // Cuando una página entra en pantalla, le agrega "visible" y su contenido baja en cascada
    useEffect(() => {
        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        entry.target.classList.add('visible');
                        observer.unobserve(entry.target);
                    }
                });
            },
            { threshold: 0.25 }
        );
        document.querySelectorAll('.reveal').forEach((el) => observer.observe(el));
        return () => observer.disconnect();
    }, []);

    return (
        <ImagenInteractiva>
            <div id="inicio" className="pagina">
                <HomePage />
            </div>
            <div id="proyectos" className="pagina reveal">
                <Proyectos />
            </div>
            <div id="sobre-mi" className="pagina reveal">
                <SobreMi />
            </div>
            <div id="contacto" className="pagina reveal">
                <Contacto />
            </div>
        </ImagenInteractiva>
    );
}