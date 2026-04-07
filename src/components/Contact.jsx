import { useEffect, useRef, useState } from 'react';

export default function Contact() {
    const sectionRef = useRef(null);
    const [isVisible, setIsVisible] = useState(false);

    const [formData, setFormData] = useState({
        nome: '',
        telefone: '',
        servico: '',
        mensagem: ''
    });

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

    const handleChange = (e) => {
        const { id, value } = e.target;
        setFormData(prev => ({ ...prev, [id]: value }));
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        const { nome, telefone, servico, mensagem } = formData;

        const texto = `*NOVA SOLICITAÇÃO - SITE*%0A%0A` +
            `👤 *Nome:* ${encodeURIComponent(nome)}%0A` +
            `📱 *Telefone:* ${encodeURIComponent(telefone)}%0A` +
            `🛠 *Serviço:* ${encodeURIComponent(servico)}%0A` +
            `📝 *Mensagem:* ${encodeURIComponent(mensagem)}`;

        const url = `https://wa.me/5511977728112?text=${texto}`;
        window.open(url, "_blank", "noopener,noreferrer");
    };

    return (
        <section id="contato" ref={sectionRef} className={`contato section-fade ${isVisible ? 'visible' : ''}`}>
            <div className="container-narrow">
                <h2 className="section-title">Inicie Seu Projeto</h2>

                <form id="formOrcamento" onSubmit={handleSubmit}>
                    <label htmlFor="nome" className="sr-only">Seu Nome</label>
                    <input
                        type="text"
                        id="nome"
                        placeholder="Nome completo"
                        required
                        aria-label="Nome completo"
                        value={formData.nome}
                        onChange={handleChange}
                    />

                    <label htmlFor="telefone" className="sr-only">Seu Telefone</label>
                    <input
                        type="tel"
                        id="telefone"
                        placeholder="Telefone / WhatsApp"
                        required
                        aria-label="Telefone"
                        value={formData.telefone}
                        onChange={handleChange}
                    />

                    <label htmlFor="servico" className="sr-only">Serviço de Interesse</label>
                    <input
                        type="text"
                        id="servico"
                        placeholder="Serviço de interesse (Ex: Telhado)"
                        required
                        aria-label="Serviço"
                        value={formData.servico}
                        onChange={handleChange}
                    />

                    <label htmlFor="mensagem" className="sr-only">Detalhes do Projeto</label>
                    <textarea
                        id="mensagem"
                        placeholder="Descreva sua necessidade..."
                        rows="4"
                        aria-label="Mensagem"
                        value={formData.mensagem}
                        onChange={handleChange}
                    ></textarea>

                    <button type="submit" className="btn">Solicitar via WhatsApp</button>
                </form>
            </div>
        </section>
    );
}
