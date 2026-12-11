export default function ProjectCard({ titulo, descripcion, stack, link, demoLink, demoLabel, visual, index }) {
    const ref = `REF-${String(index + 1).padStart(2, '0')}`;

    const seguirPuntero = (e) => {
        if (e.pointerType !== 'mouse') return;
        const r = e.currentTarget.getBoundingClientRect();
        e.currentTarget.style.setProperty('--mx', `${e.clientX - r.left}px`);
        e.currentTarget.style.setProperty('--my', `${e.clientY - r.top}px`);
    };

    return (
        <article className="project-card" onPointerMove={seguirPuntero}>
            <div className={`project-visual project-visual--${visual}`} aria-hidden="true">
                <span className="visual-orbit visual-orbit--one" />
                <span className="visual-orbit visual-orbit--two" />
                <span className="visual-window">
                    <span className="visual-window-top"><i /><i /><i /><b>{visual === 'api' ? 'API / v1' : titulo}</b></span>
                    <span className="visual-window-content">
                        {visual === 'ecobot' && <><span className="map-road map-road--one" /><span className="map-road map-road--two" /><span className="map-pin pin--one" /><span className="map-pin pin--two" /><span className="map-pin pin--three" /></>}
                        {visual === 'pampa' && <><span className="shop-product product--one" /><span className="shop-product product--two" /><span className="shop-product product--three" /></>}
                        {visual === 'api' && <><span className="api-line api-line--one" /><span className="api-line api-line--two" /><span className="api-line api-line--three" /><span className="api-line api-line--four" /></>}
                    </span>
                </span>
                <span className="visual-glint" />
            </div>
            <div className="project-card-heading">
                <span className="ref">{ref}</span>
                <span className={`demo-status${demoLink ? ' is-live' : ''}`}><i />{demoLink ? 'Demo en vivo' : 'Demo próximamente'}</span>
            </div>
            <h2>{titulo}</h2>
            <p>{descripcion}</p>
            <ul className="stack-list">
                {stack.map((tech) => <li key={tech}>{tech}</li>)}
            </ul>
            <div className="project-actions">
                {demoLink ? (
                    <a className="card-cta demo-cta" href={demoLink} target="_blank" rel="noreferrer" aria-label={`${demoLabel} (abre en una pestaña nueva)`}>
                        Ver demo <span className="flecha" aria-hidden="true">↗</span>
                    </a>
                ) : (
                    <span className="card-cta demo-cta is-unavailable" aria-disabled="true">Demo próximamente <span aria-hidden="true">◌</span></span>
                )}
                <a className="github-cta" href={link} target="_blank" rel="noreferrer" aria-label={`Ver ${titulo} en GitHub (abre en una pestaña nueva)`}>
                    GitHub <span className="flecha" aria-hidden="true">↗</span>
                </a>
            </div>
        </article>
    );
}
