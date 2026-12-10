export default function Footer() {
    const year = new Date().getFullYear();

    return (
        <footer className="site-footer">
            <p>&copy; {year} Juan. Todos los derechos reservados.</p>
            <a href="https://github.com/Chuchuy-code" target="_blank" rel="noreferrer">GitHub</a>
        </footer>
    );
}