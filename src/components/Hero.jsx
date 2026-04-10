import { useEffect, useState } from 'react';

export default function Hero() {
    const [isVisible, setIsVisible] = useState(false);

    useEffect(() => {
        // Simple mount animation
        const timer = setTimeout(() => setIsVisible(true), 50);
        return () => clearTimeout(timer);
    }, []);

    return (
        <section id="home" className="hero">
            <div className="hero-overlay"></div>

            <div className={`hero-content ${isVisible ? 'fade-in-up' : ''}`}>
                <h1>Especialistas em Telhados e Impermeabilização</h1>
                <p>Qualidade industrial e proteção absoluta para o seu patrimônio.</p>
                <a
                    href="https://wa.me/5511977728112?text=Olá!%20Gostaria%20de%20um%20orçamento."
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn"
                >
                    Solicitar Orçamento
                </a>
            </div>
        </section>
    );
}
