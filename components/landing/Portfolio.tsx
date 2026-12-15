'use client';

import { useRef, useState, useEffect } from 'react';
import { motion, useInView, AnimatePresence } from 'framer-motion';
import ScrollArrow from './ScrollArrow';

const slow = { duration: 1.4, ease: [0.16, 1, 0.3, 1] as const };

interface Project {
    number: string;
    name: string;
    subtitle: string;
    shortDescription: string;
    longDescription: string;
    features: string[];
    url: string;
    action: string;
    tags: string[];
    images: string[];
}

const projects: Project[] = [
    {
        number: '01',
        name: 'MAFEVA',
        subtitle: 'Cobranza en campo',
        shortDescription: 'Organiza las visitas del día según los saldos pendientes de cada cliente.',
        longDescription:
            'MAFEVA convierte las cuentas por cobrar en una ruta de trabajo. El equipo consulta las facturas pendientes antes de cada visita y registra los acuerdos al terminar. El acceso es para personal autorizado.',
        features: [
            'Cartera y facturas vencidas',
            'Rutas diarias por cobrador',
            'Seguimiento de visitas y acuerdos',
        ],
        url: 'https://mafeva.artesanosdigitales.tech/',
        action: 'Ver acceso a MAFEVA',
        tags: ['Cobranza', 'Rutas'],
        images: ['/portfolio/mafeva.jpg'],
    },
    {
        number: '02',
        name: 'TierraPay',
        subtitle: 'Venta de terrenos',
        shortDescription: 'Explora un fraccionamiento y compara lotes disponibles en el plano.',
        longDescription:
            'En el sitio de Baja Home puedes recorrer los desarrollos, consultar la superficie de cada lote y compartir una opción con quien te ayuda a decidir.',
        features: [
            'Plano interactivo de lotes',
            'Filtros de disponibilidad',
            'Fichas con superficie y precio',
        ],
        url: 'https://tierrapay.artesanosdigitales.tech/explorar',
        action: 'Explorar terrenos',
        tags: ['Inmobiliaria', 'Mapas'],
        images: ['/portfolio/tierrapay.jpg'],
    },
    {
        number: '03',
        name: 'POS',
        subtitle: 'Punto de venta Trama',
        shortDescription: 'Prueba una venta en una tienda, un restaurante o una farmacia.',
        longDescription:
            'Elige un giro en Trama y prueba el punto de venta con datos ficticios. Puedes recorrer el proceso de cobro y consultar cómo se refleja una venta en el inventario y la caja.',
        features: [
            'Perfiles para distintos giros',
            'Ventas e inventario',
            'Cortes de caja y reportes',
        ],
        url: 'https://pos.artesanosdigitales.tech/demo',
        action: 'Probar el punto de venta',
        tags: ['Comercio', 'Inventario'],
        images: ['/portfolio/pos.jpg'],
    },
    {
        number: '04',
        name: 'DeepRead',
        subtitle: 'Lectura digital',
        shortDescription: 'Lee a tu ritmo y alterna entre páginas, palabras y grupos de frases.',
        longDescription:
            'Prueba varias formas de leer el mismo texto. DeepRead permite abrir libros y artículos, marcar pasajes y retomar la lectura donde la dejaste.',
        features: [
            'Lectura de PDF, EPUB y artículos web',
            'Presentación por palabras o frases',
            'Subrayado y vocabulario personal',
        ],
        url: 'https://deepread.site/',
        action: 'Probar DeepRead',
        tags: ['Lectura', 'Educación'],
        images: ['/portfolio/deepread.jpg'],
    },
];

interface ProjectModalProps {
    project: Project | null;
    onClose: () => void;
}

function ProjectModal({ project, onClose }: ProjectModalProps) {
    const [imageIndex, setImageIndex] = useState(0);

    useEffect(() => {
        if (!project) return;
        setImageIndex(0);
        document.body.style.overflow = 'hidden';
        const handleKey = (e: KeyboardEvent) => {
            if (e.key === 'Escape') onClose();
            if (e.key === 'ArrowLeft') setImageIndex((i) => (i - 1 + project.images.length) % project.images.length);
            if (e.key === 'ArrowRight') setImageIndex((i) => (i + 1) % project.images.length);
        };
        window.addEventListener('keydown', handleKey);
        return () => {
            document.body.style.overflow = '';
            window.removeEventListener('keydown', handleKey);
        };
    }, [project, onClose]);

    return (
        <AnimatePresence>
            {project && (
                <motion.div
                    className="project-modal-backdrop"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.3 }}
                    onClick={onClose}
                >
                    <motion.div
                        className="project-modal"
                        initial={{ opacity: 0, y: 40, scale: 0.96 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: 40, scale: 0.96 }}
                        transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                        onClick={(e) => e.stopPropagation()}
                    >
                        <button className="project-modal-close" onClick={onClose} aria-label="Cerrar">
                            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                                <path d="M6 6l12 12M18 6L6 18" />
                            </svg>
                        </button>

                        <div className="project-modal-gallery">
                            <AnimatePresence mode="wait">
                                <motion.img
                                    key={imageIndex}
                                    src={project.images[imageIndex]}
                                    alt={`Captura de ${project.name} ${imageIndex + 1}`}
                                    className="project-modal-image"
                                    initial={{ opacity: 0, scale: 1.05 }}
                                    animate={{ opacity: 1, scale: 1 }}
                                    exit={{ opacity: 0, scale: 0.98 }}
                                    transition={{ duration: 0.4 }}
                                />
                            </AnimatePresence>
                            {project.images.length > 1 && (
                                <>
                                    <button
                                        className="project-modal-arrow project-modal-arrow-left"
                                        onClick={() => setImageIndex((i) => (i - 1 + project.images.length) % project.images.length)}
                                        aria-label="Imagen anterior"
                                    >
                                        <svg width="20" height="20" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.8">
                                            <path d="M13 4l-6 6 6 6" />
                                        </svg>
                                    </button>
                                    <button
                                        className="project-modal-arrow project-modal-arrow-right"
                                        onClick={() => setImageIndex((i) => (i + 1) % project.images.length)}
                                        aria-label="Imagen siguiente"
                                    >
                                        <svg width="20" height="20" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.8">
                                            <path d="M7 4l6 6-6 6" />
                                        </svg>
                                    </button>
                                    <div className="project-modal-dots">
                                        {project.images.map((_, i) => (
                                            <button
                                                key={i}
                                                className={`project-modal-dot ${i === imageIndex ? 'active' : ''}`}
                                                onClick={() => setImageIndex(i)}
                                                aria-label={`Imagen ${i + 1}`}
                                            />
                                        ))}
                                    </div>
                                </>
                            )}
                        </div>

                        <div className="project-modal-content">
                            <span className="project-modal-number">{project.number}</span>
                            <div className="project-modal-tags">
                                {project.tags.map((tag) => (
                                    <span className="portfolio-tag" key={tag}>{tag}</span>
                                ))}
                            </div>
                            <h3 className="project-modal-title serif-display">{project.name}</h3>
                            <span className="project-modal-subtitle">{project.subtitle}</span>
                            <p className="project-modal-description">{project.longDescription}</p>
                            <div className="project-modal-features">
                                <span className="eyebrow" style={{ color: 'var(--accent-green)' }}>Características</span>
                                <ul>
                                    {project.features.map((f) => (
                                        <li key={f}>{f}</li>
                                    ))}
                                </ul>
                            </div>
                            <a
                                href={project.url}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="btn-solid project-modal-demo"
                            >
                                {project.action} →
                            </a>
                        </div>
                    </motion.div>
                </motion.div>
            )}
        </AnimatePresence>
    );
}

export default function Portfolio() {
    const ref = useRef<HTMLElement>(null);
    const trackRef = useRef<HTMLDivElement>(null);
    const inView = useInView(ref, { once: true, amount: 0.15 });
    const [selectedProject, setSelectedProject] = useState<Project | null>(null);
    const [activeIndex, setActiveIndex] = useState(0);

    useEffect(() => {
        const track = trackRef.current;
        if (!track) return;
        const handleScroll = () => {
            const cards = track.querySelectorAll<HTMLElement>('.portfolio-card');
            if (!cards.length) return;
            const trackRect = track.getBoundingClientRect();
            const trackCenter = trackRect.left + trackRect.width / 2;
            let closest = 0;
            let minDist = Infinity;
            cards.forEach((card, i) => {
                const rect = card.getBoundingClientRect();
                const center = rect.left + rect.width / 2;
                const dist = Math.abs(center - trackCenter);
                if (dist < minDist) {
                    minDist = dist;
                    closest = i;
                }
            });
            setActiveIndex(closest);
        };
        track.addEventListener('scroll', handleScroll, { passive: true });
        handleScroll();
        return () => track.removeEventListener('scroll', handleScroll);
    }, []);

    const scrollToIndex = (index: number) => {
        const track = trackRef.current;
        if (!track) return;
        const cards = track.querySelectorAll<HTMLElement>('.portfolio-card');
        const target = cards[index];
        if (!target) return;
        const trackRect = track.getBoundingClientRect();
        const cardRect = target.getBoundingClientRect();
        const delta = (cardRect.left + cardRect.width / 2) - (trackRect.left + trackRect.width / 2);
        track.scrollBy({ left: delta, behavior: 'smooth' });
    };

    const prev = () => scrollToIndex(Math.max(0, activeIndex - 1));
    const next = () => scrollToIndex(Math.min(projects.length - 1, activeIndex + 1));

    return (
        <section className="portfolio" id="portfolio" ref={ref}>
            <div className="portfolio-top">
                <motion.div
                    className="portfolio-header"
                    initial={{ opacity: 0, x: -80 }}
                    animate={inView ? { opacity: 1, x: 0 } : {}}
                    transition={{ ...slow, delay: 0.1 }}
                >
                    <span className="eyebrow">Portafolio</span>
                    <h2 className="portfolio-heading serif-display">
                        Nuestras <i>demos</i>
                    </h2>
                    <p className="portfolio-subtitle">
                        Elige un proyecto para ver cómo funciona y abrir su sitio.
                    </p>
                </motion.div>

                <motion.div
                    className="portfolio-controls"
                    initial={{ opacity: 0, x: 40 }}
                    animate={inView ? { opacity: 1, x: 0 } : {}}
                    transition={{ ...slow, delay: 0.2 }}
                >
                    <button
                        type="button"
                        className="portfolio-nav"
                        onClick={prev}
                        disabled={activeIndex === 0}
                        aria-label="Proyecto anterior"
                    >
                        <svg width="20" height="20" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.5">
                            <path d="M13 4l-6 6 6 6" />
                        </svg>
                    </button>
                    <div className="portfolio-progress">
                        <span className="portfolio-progress-current">{projects[activeIndex]?.number}</span>
                        <span className="portfolio-progress-divider">/</span>
                        <span className="portfolio-progress-total">{projects[projects.length - 1].number}</span>
                    </div>
                    <button
                        type="button"
                        className="portfolio-nav"
                        onClick={next}
                        disabled={activeIndex === projects.length - 1}
                        aria-label="Proyecto siguiente"
                    >
                        <svg width="20" height="20" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.5">
                            <path d="M7 4l6 6-6 6" />
                        </svg>
                    </button>
                </motion.div>
            </div>

            <motion.div
                className="portfolio-carousel"
                initial={{ opacity: 0, y: 40 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ ...slow, delay: 0.3 }}
            >
                <div className="portfolio-track" ref={trackRef}>
                    {projects.map((project) => (
                        <button
                            type="button"
                            onClick={() => setSelectedProject(project)}
                            className="portfolio-card portfolio-card-button"
                            key={project.number}
                        >
                            <div className="portfolio-card-image">
                                {/* Keep public captures available in the static export without an image server. */}
                                {/* eslint-disable-next-line @next/next/no-img-element */}
                                <img src={project.images[0]} alt={project.name} loading="lazy" />
                                <span className="portfolio-card-number">{project.number}</span>
                            </div>
                            <div className="portfolio-card-body">
                                <div className="portfolio-tags">
                                    {project.tags.map((tag) => (
                                        <span className="portfolio-tag" key={tag}>{tag}</span>
                                    ))}
                                </div>
                                <h3 className="portfolio-name serif-display">{project.name}</h3>
                                <span className="portfolio-subtitle-text">{project.subtitle}</span>
                                <p className="portfolio-desc">{project.shortDescription}</p>
                            </div>
                            <div className="portfolio-card-footer">
                                <span className="portfolio-link">Ver Detalles</span>
                                <span className="portfolio-arrow">&rarr;</span>
                            </div>
                        </button>
                    ))}
                </div>

                <div className="portfolio-dots">
                    {projects.map((p, i) => (
                        <button
                            key={p.number}
                            type="button"
                            className={`portfolio-dot ${i === activeIndex ? 'active' : ''}`}
                            onClick={() => scrollToIndex(i)}
                            aria-label={`Ir al proyecto ${p.name}`}
                        />
                    ))}
                </div>
            </motion.div>

            <ScrollArrow to="testimonials" light />

            <ProjectModal project={selectedProject} onClose={() => setSelectedProject(null)} />
        </section>
    );
}
