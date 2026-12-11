const canales = [
    { label: 'Email', valor: 'juanignaciolinares2013@gmail.com', href: 'mailto:juanignaciolinares2013@gmail.com' },
    { label: 'GitHub', valor: 'github.com/Chuchuy-code', href: 'https://github.com/Chuchuy-code' },
    { label: 'LinkedIn', valor: 'linkedin.com/in/chuchuy-juan', href: 'https://www.linkedin.com/in/chuchuy-juan' },
];

export default function Contacto() {
    return (
        <section className="contact-section">
            <span className="eyebrow">CONTACTO</span>
            <p className="lead">
                ¿Buscás sumar a alguien con ganas de aprender y aportar? Escribime por
                cualquiera de estos canales.
            </p>
            <h1>Hablemos</h1>

            <ul className="contact-list">
                {canales.map((canal) => (
                    <li key={canal.label}>
                        <span className="label">{canal.label}</span>
                        <a
                            href={canal.href}
                            target={canal.href.startsWith('http') ? '_blank' : undefined}
                            rel={canal.href.startsWith('http') ? 'noreferrer' : undefined}
                        >
                            {canal.valor}
                        </a>
                    </li>
                ))}
            </ul>
        </section>
    );
}
