import { useEffect, useState } from 'react';
import HeroCarousel from '../components/HeroCarousel.jsx';
import profile from '../assets/img/profile-image.jpg';
import QuickButtons from '../components/ui/QuickButtons.jsx';
import { href } from 'react-router-dom';


const roles = ['Web Developer', 'Mobile Developer', 'UX/UI Designer'];

const TYPE_SPEED = 80;           // ms entre cada letra al escribir
const DELETE_SPEED = 40;         // ms entre cada letra al borrar
const PAUSE_AFTER_TYPE = 1800;   // ms de pausa con el texto completo antes de borrar
const itemsQuick = [
    {nombre : 'Mi trabajo', href : 'Proyectos'},
  {nombre : 'Hablemos', href : 'Contacto'}

]

export default function Home() {
    const [rol, setRol] = useState('');

    useEffect(() => {
        document.title = 'Juan - Portafolio';
    }, []);

    // Efecto máquina de escribir
    useEffect(() => {
        const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        if (prefersReducedMotion) {
            setRol(roles[0]); // sin animación, muestra el primer rol fijo
            return;
        }

        let roleIndex = 0;
        let charIndex = 0;
        let borrando = false;
        let timer;

        function tick() {
            const current = roles[roleIndex];

            if (!borrando) {
                charIndex++;
                setRol(current.slice(0, charIndex));
                if (charIndex === current.length) {
                    borrando = true;
                    timer = setTimeout(tick, PAUSE_AFTER_TYPE);
                } else {
                    timer = setTimeout(tick, TYPE_SPEED);
                }
            } else {
                charIndex--;
                setRol(current.slice(0, charIndex));
                if (charIndex === 0) {
                    borrando = false;
                    roleIndex = (roleIndex + 1) % roles.length;
                    timer = setTimeout(tick, TYPE_SPEED);
                } else {
                    timer = setTimeout(tick, DELETE_SPEED);
                }
            }
        }

        tick();
        return () => clearTimeout(timer);
    }, []);

    return (
        <section className="hero">
            <div className="hero-text">
                <h1 className="hero-title">
                    <span className="line-dim"></span>
                    <span className="line-gradient">Ignacio Linares</span>
                </h1>
                <br />
                <p className="hero-subtitle">
                    <span className="prompt-symbol">&gt;</span>
                    <span>{rol}</span>
                    <span className="cursor">|</span>
                </p>
                {/* fuera del flujo: no afecta el centrado del nombre */}
               
                <div className="hero-extra">
                    <p className="hero-intro">
                        <span className="intro-text">
                            Desarrollo aplicaciones web y móviles a medida, desde el <span className="accent">diseño UX/UI hasta su implementación. </span>
                            Trabajo con una planificación clara, comunicación constante y objetivos definidos desde el inicio.
                        </span>
                    </p>    
                     <QuickButtons items={itemsQuick}/>
                    <HeroCarousel />
                </div>
            </div>
       
        </section>
    );
}