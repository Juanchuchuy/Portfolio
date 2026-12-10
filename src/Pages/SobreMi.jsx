import { useEffect } from 'react';

const habilidades = [
    'PHP', 'Laravel', 'JavaScript', 'C#', 'SQL',
    'Git / GitHub', 'Leaflet.js', 'Axios', 'HTML/CSS',
];

export default function SobreMi() {
    useEffect(() => {
        document.title = 'Sobre mí - Juan';
    }, []);

    return (
        <section className="about-section">
            <span className="eyebrow">PERFIL</span>
            <h1>Sobre mí</h1>

            <p>
                Soy estudiante de Programación en <strong>UTN Tucumán</strong>, Argentina.
                Empecé a programar de forma autodidacta alrededor de 2020, y desde entonces
                fui profundizando mis conocimientos a través de la carrera y el estudio
                constante por mi cuenta.
            </p>

            <p>
                Además de cursar, trabajé como <strong>ayudante de cátedra voluntario</strong> en
                UTN, colaborando con estudiantes en sus primeros pasos con la programación.
            </p>

            <p>
                Hoy estoy buscando mi primera oportunidad como <strong>Junior Full Stack
                Developer</strong>, con ganas de seguir aprendiendo y aportar en un equipo real.
            </p>

            <h2>Stack</h2>
            <ul className="skills-list">
                {habilidades.map((skill) => <li key={skill}>{skill}</li>)}
            </ul>
        </section>
    );
}