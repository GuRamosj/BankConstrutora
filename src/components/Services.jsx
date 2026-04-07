import { useEffect, useRef, useState } from 'react';

export default function Services() {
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
        <section id="servicos" ref={sectionRef} className={`servicos section-fade ${isVisible ? 'visible' : ''}`}>
            <div className="container-narrow">
                <h2 className="section-title">Nossos Serviços</h2>

                <div className="cards">
                    <div className="card">
                        <img src="/assets/telhado.png" alt="Exemplo de Telhado Residencial" />
                        <div className="card-body">
                            <h3>Telhados e Coberturas</h3>
                            <p>Instalação técnica e manutenção de telhados com precisão de engenharia.</p>
                        </div>
                    </div>

                    <div className="card">
                        <img src="/assets/manta_preta.png" alt="Aplicação de Manta Asfáltica" />
                        <div className="card-body">
                            <h3>Impermeabilização</h3>
                            <p>Blindagem contra infiltrações utilizando materiais de alta performance.</p>
                        </div>
                    </div>

                    <div className="card">
                        <img src="/assets/rufos_calhas.png" alt="Instalação de Calhas Metálicas" />
                        <div className="card-body">
                            <h3>Calhas e Rufos</h3>
                            <p>Sistemas de drenagem eficientes, focados em durabilidade e vazão.</p>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
