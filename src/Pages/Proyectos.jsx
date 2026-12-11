import ProjectCard from '../components/ProjectCard.jsx';
import { proyectos } from '../data/proyectos.js';

export default function Proyectos() {
    return (
        <section className="projects-section" aria-labelledby="proyectos-titulo">
            <header className="projects-header">
                <h1 id="proyectos-titulo">Proyectos</h1>
                <p className="lead">
                    Una selección de lo que construí. Cada tarjeta te lleva a su repositorio en GitHub.
                </p>
            </header>

            <div className="projects-grid">
                {proyectos.map((proyecto, index) => (
                    <ProjectCard
                        key={proyecto.titulo}
                        titulo={proyecto.titulo}
                        descripcion={proyecto.descripcion}
                        stack={proyecto.stack}
                        link={proyecto.link}
                        demoLink={proyecto.demoLink}
                        demoLabel={proyecto.demoLabel}
                        visual={proyecto.visual}
                        index={index}
                    />
                ))}
            </div>
        </section>
    );
}
