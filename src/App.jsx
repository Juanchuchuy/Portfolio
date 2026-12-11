import { useEffect, useState } from 'react';

import HomePage from './Pages/HomePage.jsx';
import Proyectos from './Pages/Proyectos.jsx';
import SobreMi from './Pages/SobreMi.jsx';
import Contacto from './Pages/Contacto.jsx';
import ImagenInteractiva from './components/img.jsx';

export default function App() {
    const [activeSection, setActiveSection] = useState('inicio');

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

    useEffect(() => {
        const observer = new IntersectionObserver(
            (entries) => {
                const visible = entries
                    .filter((entry) => entry.isIntersecting)
                    .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
                if (visible) setActiveSection(visible.target.id);
            },
            { threshold: [0.2, 0.45, 0.7], rootMargin: '-12% 0px -22% 0px' }
        );
        document.querySelectorAll('.pagina[id]').forEach((section) => observer.observe(section));
        return () => observer.disconnect();
    }, []);

    return (
        <ImagenInteractiva>
            <nav className="mobile-nav" aria-label="Navegación principal">
                <a href="#inicio" aria-current={activeSection === 'inicio' ? 'page' : undefined}>
                    <svg viewBox="0 0 24 24" aria-hidden="true"><path d="m3.5 10 8.5-7 8.5 7v10a1 1 0 0 1-1 1h-5.5v-6h-4v6H4.5a1 1 0 0 1-1-1z" /></svg>
                    <span>Inicio</span>
                </a>
                <a href="#proyectos" aria-current={activeSection === 'proyectos' ? 'page' : undefined}>
                    <svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3.5" y="4" width="17" height="16" rx="2.5" /><path d="M3.5 9h17M8 6.5h.01M11 6.5h.01" /></svg>
                    <span>Proyectos</span>
                </a>
                <a href="#sobre-mi" aria-current={activeSection === 'sobre-mi' ? 'page' : undefined}>
                    <svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="8" r="3.5" /><path d="M5 20c.7-3.4 3.1-5.2 7-5.2s6.3 1.8 7 5.2" /></svg>
                    <span>Sobre mí</span>
                </a>
                <a href="#contacto" aria-current={activeSection === 'contacto' ? 'page' : undefined}>
                    <svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="5" width="18" height="14" rx="2.5" /><path d="m4 7 8 6 8-6" /></svg>
                    <span>Contacto</span>
                </a>
            </nav>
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
