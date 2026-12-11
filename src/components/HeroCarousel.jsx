import { useEffect, useRef } from 'react';

const tecnologias = [
    { nombre: 'React y React Native', slug: 'react/react-original' },
    { nombre: 'TypeScript', slug: 'typescript/typescript-original' },
    { nombre: 'Kotlin', slug: 'kotlin/kotlin-original' },
    { nombre: 'MySQL', slug: 'mysql/mysql-original' },
    { nombre: 'MongoDB', slug: 'mongodb/mongodb-original' },
];

// Con pocos íconos, una sola copia no alcanza para llenar el ancho:
// repetimos la lista 4 veces (dos mitades iguales) para que el loop siga continuo
const items = [...tecnologias, ...tecnologias];

export default function HeroCarousel() {
    const wrapperRef = useRef(null);
    const trackRef = useRef(null);

    useEffect(() => {
        const wrapper = wrapperRef.current;
        const track = trackRef.current;
        const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        const isTouch = window.matchMedia('(pointer: coarse)').matches;
        if (!wrapper || !track || prefersReducedMotion || isTouch) return;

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
                            loading="lazy"
                        />
                    </div>
                ))}
            </div>
        </div>
    );
}
