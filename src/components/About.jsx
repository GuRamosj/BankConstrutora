import { useEffect, useRef, useState } from 'react';

export default function About() {
    const sectionRef = useRef(null);
    const [isVisible, setIsVisible] = useState(false);

    useEffect(() => {
        const observer = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting) {
                    setIsVisible(true);
                    observer.disconnect();
                }
            },
            { threshold: 0.15 }
        );

        if (sectionRef.current) {
            observer.observe(sectionRef.current);
        }

        return () => observer.disconnect();
    }, []);

    return (
        <section id="sobre" ref={sectionRef} className={`sobre section-fade ${isVisible ? 'visible' : ''}`}>
            <div className="container-narrow">
                <h2 className="section-title">Sobre a Empresa</h2>

                <div className="sobre-grid">
                    <div className="sobre-text">
                        <p>
                            A <strong>Bank Construtora</strong> redefine o padrão de manutenção predial. Especialistas em
                            impermeabilização e reformas estruturais, combinamos técnica apurada com materiais de ponta.
                        </p>
                        <p>
                            Nosso compromisso não é apenas consertar, é <strong>valorizar o ativo</strong>. Atendimento direto,
                            executivo e sem intermediários.
                        </p>
                    </div>

                    <img src="/assets/logo_dark.png" alt="Bank Construtora Marca" />
                </div>
            </div>
        </section>
    );
}
