import { useEffect } from 'react';

const canales = [
    { label: 'Email', valor: 'tu-email@ejemplo.com', href: 'mailto:tu-email@ejemplo.com' },
    { label: 'GitHub', valor: 'github.com/Chuchuy-code', href: 'https://github.com/Chuchuy-code' },
    { label: 'LinkedIn', valor: 'tu-linkedin', href: '#' },
];

export default function Contacto() {
    useEffect(() => {
        document.title = 'Contacto - Juan';
    }, []);

    return (
        <section className="contact-section">
            <span className="eyebrow">CONTACTO</span>
            <h1>Hablemos</h1>
            <p className="lead">
                ¿Buscás sumar a alguien con ganas de aprender y aportar? Escribime por
                cualquiera de estos canales.
            </p>

            <ul className="contact-list">
                {canales.map((canal) => (
                    <li key={canal.label}>
                        <span className="label">{canal.label}</span>
                        <a href={canal.href} target="_blank" rel="noreferrer">{canal.valor}</a>
                    </li>
                ))}
            </ul>
        </section>
    );
}