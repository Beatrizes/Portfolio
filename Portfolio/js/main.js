// Smooth scrolling para links de navegação
// Animações de scroll e navegação
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        document.querySelector(this.getAttribute('href')).scrollIntoView({
            behavior: 'smooth'
        });
    });
});

// Animação de fade-in para seções
const sections = document.querySelectorAll('section');

const fadeInSection = (entries, observer) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = 1;
            entry.target.style.transform = 'translateY(0)';
            observer.unobserve(entry.target);
        }
    });
};

const sectionObserver = new IntersectionObserver(fadeInSection, {
    root: null,
    threshold: 0.1
});

sections.forEach(section => {
    section.style.opacity = 0;
    section.style.transform = 'translateY(50px)';
    section.style.transition = 'opacity 0.6s ease-out, transform 0.6s ease-out';
    sectionObserver.observe(section);
});

// Efeito de digitação na seção hero
const typeWriter = (text, element, speed = 100) => {
    let i = 0;
    element.textContent = '';
    const type = () => {
        if (i < text.length) {
            element.textContent += text.charAt(i);
            i++;
            setTimeout(type, speed);
        }
    };
    type();
};

const heroTitle = document.querySelector('.hero-section h2');
if (heroTitle) {
    const originalText = heroTitle.textContent;
    window.addEventListener('load', () => {
        typeWriter(originalText, heroTitle);
    });
}

// Animação para as skills
const skillItems = document.querySelectorAll('.skill-category li');
skillItems.forEach((item, index) => {
    item.style.opacity = 0;
    item.style.transform = 'translateX(-20px)';
    item.style.transition = 'all 0.3s ease-out';
    
    const delay = index * 100;
    setTimeout(() => {
        item.style.opacity = 1;
        item.style.transform = 'translateX(0)';
    }, delay);
});

// Menu mobile responsivo
const createMobileMenu = () => {
    const nav = document.querySelector('.nav');
    const burger = document.createElement('div');
    burger.className = 'burger';
    burger.innerHTML = '<div></div><div></div><div></div>';
    nav.appendChild(burger);

    const navLinks = document.querySelector('.nav-links');
    burger.addEventListener('click', () => {
        navLinks.classList.toggle('nav-active');
        burger.classList.toggle('toggle');
    });
};

createMobileMenu();

// Efeito de hover nas cards de experiência
const experienceCards = document.querySelectorAll('.experience-card');
experienceCards.forEach(card => {
    card.addEventListener('mouseenter', () => {
        card.style.transform = 'translateY(-5px)';
        card.style.boxShadow = '0 8px 20px rgba(0,0,0,0.2)';
    });

    card.addEventListener('mouseleave', () => {
        card.style.transform = 'translateY(0)';
        card.style.boxShadow = '0 5px 15px rgba(0,0,0,0.1)';
    });
});



// Header scroll effect
const header = document.querySelector('.header');
let lastScroll = 0;

window.addEventListener('scroll', () => {
    const currentScroll = window.pageYOffset;

    if (currentScroll <= 0) {
        header.style.boxShadow = 'none';
        return;
    }

    if (currentScroll > lastScroll) {
        header.style.transform = 'translateY(-100%)';
    } else {
        header.style.transform = 'translateY(0)';
        header.style.boxShadow = '0 2px 10px rgba(0,0,0,0.1)';
    }

    lastScroll = currentScroll;
});

// Implementação da troca de idioma
const translations = {
    pt: {
        sobre: "Sobre",
        experiencia: "Experiência",
        competencias: "Competências",
        contato: "Contatos",
        fullstack: "Desenvolvedora Full Stack",
        descricao: "Licenciada em Tecnologias de Informação com experiência em desenvolvimento de soluções empresariais e análise de dados.",
        expProfissional: "Experiência Profissional",
        compTecnicas: "Competências Técnicas",
        lingProg: "Linguagens de Programação",
        bancoDados: "Banco de Dados",
        direitos: "Todos os direitos reservados.",
        estagio: "Estágio curricular focado no desenvolvimento e implementação de processos ETL, integração com Business Intelligence e análise de dados empresariais.",
        periodo: "Fev 2025 - Jun 2025",
        web: "Web",
        projetos: 'Projetos',
        verProjeto: 'Ver Projeto',
        projetoType: 'Aplicação Desktop',
        projetoDesc: 'Esta é uma aplicação de Lista de Tarefas desenvolvida em Python utilizando Tkinter para a interface gráfica do usuário.',
        nomeProjeto: 'Lista de Tarefas'
    },
    en: {
        sobre: "About",
        experiencia: "Experience",
        competencias: "Skills",
        contato: "Contacts",
        fullstack: "Full Stack Developer",
        descricao: "Bachelor in Information Technology with experience in business solutions development and data analysis.",
        expProfissional: "Professional Experience",
        compTecnicas: "Technical Skills",
        lingProg: "Programming Languages",
        bancoDados: "Databases",
        direitos: "All rights reserved.",
        estagio: "Curricular internship focused on developing and implementing ETL processes, Business Intelligence integration, and business data analysis.",
        periodo: "Feb 2025 - Jun 2025",
        web: "Web",
        projetos: 'Projects',
        verProjeto: 'View Project',
        projetoType: 'Desktop Application',
        projetoDesc: 'This is a ToDo List application built with Python using Tkinter for the graphical user interface.',
        nomeProjeto: 'ToDo List'
    }
};

let currentLang = 'pt';

const languageToggle = document.getElementById('language-toggle');
const translatePage = () => {
    currentLang = currentLang === 'pt' ? 'en' : 'pt';
    languageToggle.textContent = currentLang === 'pt' ? 'EN' : 'PT';
    
    // Traduzir todos os elementos com data-translate
    document.querySelectorAll('[data-translate]').forEach(element => {
        const key = element.getAttribute('data-translate');
        if (translations[currentLang][key]) {
            element.textContent = translations[currentLang][key];
        }
    });
    
    // Atualizar navegação
    document.querySelector('a[href="#sobre"]').textContent = translations[currentLang].sobre;
    document.querySelector('a[href="#experiencia"]').textContent = translations[currentLang].experiencia;
    document.querySelector('a[href="#competencias"]').textContent = translations[currentLang].competencias;
    document.querySelector('a[href="#projetos"]').textContent = translations[currentLang].projetos;
    document.querySelector('a[href="#contato"]').textContent = translations[currentLang].contato;
    
    // Atualizar conteúdo principal
    document.querySelector('.hero-section h2').textContent = translations[currentLang].fullstack;
    document.querySelector('.hero-section p').textContent = translations[currentLang].descricao;
    
    // Experiência
    document.querySelector('#experiencia h2').textContent = translations[currentLang].expProfissional;
    document.querySelector('.experience-card p:not(.period)').textContent = translations[currentLang].estagio;
    document.querySelector('.period').textContent = translations[currentLang].periodo;
    
    // Competências
    document.querySelector('#competencias h2').textContent = translations[currentLang].compTecnicas;
    document.querySelectorAll('.skill-category').forEach(category => {
        const title = category.querySelector('h3');
        if (title.textContent.includes('Linguagens') || title.textContent.includes('Languages')) {
            title.textContent = translations[currentLang].lingProg;
        } else if (title.textContent.includes('Web')) {
            title.textContent = translations[currentLang].web;
        } else if (title.textContent.includes('Banco') || title.textContent.includes('Database')) {
            title.textContent = translations[currentLang].bancoDados;
        }
    });
    
    // Projetos
    document.querySelector('#projetos h2').textContent = translations[currentLang].projetos;
    
    // Footer
    document.querySelector('.footer p').textContent = 
        `© ${new Date().getFullYear()} Beatriz Lopes Estanislau. ${translations[currentLang].direitos}`;
};

languageToggle.addEventListener('click', translatePage);