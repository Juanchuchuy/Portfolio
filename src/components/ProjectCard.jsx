export default function ProjectCard({ titulo, descripcion, stack, link, index }) {
    const ref = `REF-${String(index + 1).padStart(2, '0')}`;

    return (
        <article className="project-card">
            <span className="ref">{ref}</span>
            <h2>{titulo}</h2>
            <p>{descripcion}</p>
            <ul className="stack-list">
                {stack.map((tech) => <li key={tech}>{tech}</li>)}
            </ul>
            <a href={link} target="_blank" rel="noreferrer">Ver en GitHub →</a>
        </article>
    );
}