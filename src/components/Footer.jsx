export default function Footer() {
    return (
        <footer>
            <div className="container-narrow">
                <p>© {new Date().getFullYear()} Bank Construtora | Manutenção e Impermeabilização.</p>
                <div className="social">
                    <a
                        href="https://www.instagram.com/bankconstrutora/"
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label="Instagram"
                    >
                        Instagram
                    </a>
                    <a
                        href="https://wa.me/5511977728112"
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label="WhatsApp"
                    >
                        WhatsApp
                    </a>
                </div>
            </div>
        </footer>
    );
}
