import { useEffect, useRef } from 'react';

const tecnologias = [
    { nombre: 'HTML5', slug: 'html5/html5-original' },
    { nombre: 'CSS', slug: 'css3/css3-original' },
    { nombre: 'JavaScript', slug: 'javascript/javascript-original' },
    { nombre: 'TypeScript', slug: 'typescript/typescript-original' },
    { nombre: 'PHP', slug: 'php/php-original' },
    { nombre: 'C#', slug: 'csharp/csharp-original' },
    { nombre: 'MySQL', slug: 'mysql/mysql-original' },
    { nombre: 'React', slug: 'react/react-original' },
    { nombre: 'Astro', slug: 'astro/astro-original' },
    { nombre: 'Node.js', slug: 'nodejs/nodejs-original' },
    { nombre: 'GitHub', slug: 'github/github-original', invertir: true },
];

// Duplicamos la lista para que el loop sea continuo sin salto visible
const items = [...tecnologias, ...tecnologias];

export default function TechCarousel() {
    const wrapperRef = useRef(null);
    const trackRef = useRef(null);

    useEffect(() => {
        const wrapper = wrapperRef.current;
        const track = trackRef.current;
        const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        if (!wrapper || !track || prefersReducedMotion) return;

        let frameId;

        function updateScale() {
            const wrapperRect = wrapper.getBoundingClientRect();
            const centerX = wrapperRect.left + wrapperRect.width / 2;
            const falloff = wrapperRect.width * 0.22;

            for (const icon of track.children) {    
                const iconRect = icon.getBoundingClientRect();
                const iconCenterX = iconRect.left + iconRect.width / 2;
                const distance = Math.abs(centerX - iconCenterX);

                const proximity = Math.max(0, 1 - distance / falloff);
                const scale = 0.8 + proximity * 0.7;

                icon.style.transform = `scale(${scale})`;
            }

            frameId = requestAnimationFrame(updateScale);
        }

        frameId = requestAnimationFrame(updateScale);
        return () => cancelAnimationFrame(frameId);
    }, []);

    return (
        <div className="carousel-wrapper" ref={wrapperRef}>
            <div className="carousel-track" ref={trackRef}>
                {items.map((tech, i) => (
                    <div className="tech-icon" key={i}>
                        <img
                            src={`https://cdn.jsdelivr.net/gh/devicons/devicon/icons/${tech.slug}.svg`}
                            alt={tech.nombre}
                            className={tech.invertir ? 'invert' : ''}
                            loading="lazy"
                        />
                    </div>
                ))}
            </div>
        </div>
    );
}