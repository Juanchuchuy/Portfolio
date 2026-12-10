import { useEffect } from 'react';
import ProjectCard from '../components/ProjectCard.jsx';
import { proyectos } from '../data/proyectos.js';

export default function Proyectos() {
    useEffect(() => {
        document.title = 'Proyectos - Juan';
    }, []);

    return (
        <section className="projects-section">
            <h1>Proyectos</h1>
            <div className="projects-grid">
                {proyectos.map((proyecto, index) => (
                    <ProjectCard
                        key={proyecto.titulo}
                        titulo={proyecto.titulo}
                        descripcion={proyecto.descripcion}
                        stack={proyecto.stack}
                        link={proyecto.link}
                        index={index}
                    />
                ))}
            </div>
        </section>
    );
}