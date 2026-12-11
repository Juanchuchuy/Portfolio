import profileImage from '../assets/img/profile-image.jpg';

const tecnologias = [
    { grupo: 'Mobile', items: ['Kotlin', 'React Native'] },
    { grupo: 'Frontend', items: ['JavaScript', 'React', 'HTML & CSS'] },
    { grupo: 'Backend y bases de datos', items: ['PHP', 'Laravel', 'C#', 'SQL', 'MySQL'] },
    { grupo: 'En exploración', items: ['Python', 'IA aplicada'] },
];

export default function SobreMi() {
    return (
        <section className="about-section" aria-labelledby="about-title">
            <div className="about-copy">
                <span className="eyebrow">PERFIL</span>
                <h1 id="about-title">Sobre mí</h1>
                <p>
                    Soy desarrollador <strong>Full Stack</strong> y estoy en la etapa final de la
                    carrera de Programación en <strong>UTN Tucumán</strong>, Argentina. Empecé a
                    programar de forma autodidacta alrededor de 2020 y fui ampliando mi formación
                    con proyectos propios y aprendizaje continuo.
                </p>
                <p>
                    En el último tiempo profundicé especialmente en desarrollo <strong>mobile</strong>:
                    construí aplicaciones nativas para Android con Kotlin y aplicaciones para iOS y
                    Android con React Native. También me interesa el diseño UI/UX y cómo convertir
                    una necesidad en una experiencia clara y cuidada.
                </p>
                <p>
                    Además, fui <strong>ayudante de cátedra voluntario</strong> en UTN, acompañando a
                    estudiantes en sus primeros pasos con programación. Hoy busco mi primera
                    oportunidad profesional como developer para aportar en un equipo y seguir
                    creciendo entre producto, diseño y desarrollo.
                </p>
                <div className="about-note">
                    <span className="about-note-mark" aria-hidden="true">✳</span>
                    <p><strong>Mi enfoque</strong><br />Diseñar y desarrollar productos digitales de punta a punta, generando experiencias accesibles y seguras en apliaciones mobile y web que resuelvan necesidades reales.</p>
                </div>
            </div>

            <aside className="about-aside" aria-label="Perfil y tecnologías">
                <figure className="about-photo-card">
                    <img src={profileImage} alt="Ignacio Chuchuy" />
                    <figcaption>
                        <span className="about-photo-label">IGNACIO CHUCHUY</span>
                        <span className="about-photo-role"><i /> Full Stack · Mobile Developer</span>
                    </figcaption>
                </figure>

                <div className="about-tech-card">
                    <div className="about-tech-heading">
                        <div>
                            <span className="about-card-kicker">HERRAMIENTAS</span>
                            <h2>Tecnologías que uso</h2>
                        </div>
                        <span className="about-tech-symbol" aria-hidden="true">⌘</span>
                    </div>
                    {tecnologias.map(({ grupo, items }) => (
                        <div className="tech-group" key={grupo}>
                            <h3>{grupo}</h3>
                            <ul className="skills-list">
                                {items.map((skill) => <li key={skill}>{skill}</li>)}
                            </ul>
                        </div>
                    ))}
                    <p className="about-tech-footnote">Python e IA aplicada: áreas que estoy explorando y sumando a mi formación.</p>
                </div>
            </aside>
        </section>
    );
}
