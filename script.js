// Modo Dark/Light
const themeToggle = document.getElementById('themeToggle');
const themeIcon = themeToggle.querySelector('i');

themeToggle.addEventListener('click', () => {
    document.body.classList.toggle('dark-mode');
    if (document.body.classList.contains('dark-mode')) {
        themeIcon.classList.remove('fa-moon');
        themeIcon.classList.add('fa-sun');
    } else {
        themeIcon.classList.remove('fa-sun');
        themeIcon.classList.add('fa-moon');
    }
});

// Gerar PDF melhorado
document.getElementById('pdfButton').addEventListener('click', function() {
    const downloadIndicator = document.getElementById('downloadIndicator');
    const originalContent = this.innerHTML;
    
    // Mostrar indicador
    downloadIndicator.style.display = 'flex';
    this.innerHTML = '<i class="fas fa-spinner fa-spin"></i>';
    
    // Criar uma cópia do conteúdo para PDF
    const element = document.getElementById('resumeContent').cloneNode(true);
    
    // Remover elementos desnecessários para PDF
    const socialLinks = element.querySelectorAll('.social-links');
    socialLinks.forEach(link => link.remove());
    
    // Configurações otimizadas para PDF
    const opt = {
        margin: [10, 10, 10, 10],
        filename: 'Lucas_Pizzol_Curriculo.pdf',
        image: { type: 'jpeg', quality: 0.98 },
        html2canvas: { 
            scale: 2,
            useCORS: true,
            logging: false,
            backgroundColor: '#ffffff'
        },
        jsPDF: { 
            unit: 'mm', 
            format: 'a4', 
            orientation: 'portrait',
            compress: true
        }
    };
    
    // Gerar PDF
    html2pdf().set(opt).from(element).save().then(() => {
        // Restaurar botão
        this.innerHTML = originalContent;
        downloadIndicator.style.display = 'none';
    }).catch(error => {
        console.error('Erro ao gerar PDF:', error);
        this.innerHTML = originalContent;
        downloadIndicator.style.display = 'none';
        alert('Erro ao gerar PDF. Tente novamente.');
    });
});

// Adicionar animação de entrada aos cards
document.addEventListener('DOMContentLoaded', function() {
    const cards = document.querySelectorAll('.card');
    cards.forEach((card, index) => {
        card.style.animation = `fadeInUp 0.5s ease-out ${index * 0.1}s forwards`;
    });
});

// Lógica para o botão de tradução
document.addEventListener('DOMContentLoaded', function() {
    const translateButton = document.getElementById('translateButton');
    if (translateButton) {
        translateButton.addEventListener('click', () => {
            // Encontra o dropdown de seleção de idioma do Google Translate
            // O seletor '.goog-te-combo' é o padrão para este elemento
            const googleTranslateDropdown = document.querySelector('.goog-te-combo');

            if (googleTranslateDropdown) {
                googleTranslateDropdown.value = 'en'; // Define o idioma alvo para inglês
                googleTranslateDropdown.dispatchEvent(new Event('change')); // Dispara o evento de mudança para aplicar a tradução
            } else {
                console.warn("Dropdown de tradução do Google Translate (.goog-te-combo) não encontrado. Certifique-se de que o script do Google Translate foi carregado e inicializado.");
            }
        });
    }
});

// --- LÓGICA DE TRADUÇÃO MANUAL ---

const translations = {
    en: {
        jobTitle: "Computer Science Student",
        foodTechnician: "<em>Food Technician</em>",
        contactTitle: "Contact",
        address: "Travessa 7 de Junho, 15<br>Coqueiral de Itaparica<br>Vila Velha, ES",
        age: "21 years old",
        techSkillsTitle: "Technical Skills",
        certificationsTitle: "Certifications",
        oracleCertDesc: "Database Foundations",
        viewCertificate: "View Certificate",
        languagesTitle: "Languages",
        langPortuguese: "Portuguese - Native",
        langEnglishLevel: "English - Advanced",
        langEnglishCourse: "Full course at Lotus English - São Gabriel da Palha",
        profileTitle: "Professional Profile",
        profileSummary: "Dedicated Computer Science student (4th period) at Vila Velha University (UVV), with a technical background from the Federal Institute of Espírito Santo (IFES). I have solid knowledge in programming, web development, databases, Artificial Intelligence, and experience in academic projects focused on system development and teamwork.",
        objectiveTitle: "Objective:",
        objectiveText: "Seeking an internship in Information Technology, focusing on software development (React, Node.js), data security, and AI, where I can apply my technical knowledge, contribute to challenging projects, and develop my professional skills in a dynamic and innovative environment.",
        educationTitle: "Academic Background",
        uvvStatus: "4th period - In Progress",
        uvvDescription: "Education focused on algorithms, data structures, object-oriented programming, web development, databases, AI, and software engineering.",
        tagIAML: "AI & Machine Learning",
        tagWebDev: "Web Development",
        tagDatabase: "Database",
        ifesCourse: "Food Technician - Itapina Campus",
        ifesDescription: "Technical training focused on quality control, industrial processes, food safety, and new product development in the food industry.",
        tagQualityControl: "Quality Control",
        tagFoodSafety: "Food Safety",
        tagIndustrialProcesses: "Industrial Processes",
        achievementsTitle: "Achievements and Recognitions",
        achieveBase27: "Project selected for presentation at the innovation hub",
        achieveOracle: "Database Foundations successfully completed",
        achieveHackathon: "Participation in a development competition",
        achieveCampusParty: "Participation in the largest technology event",
        medalsTitle: "Medals",
        medalTooltipBase27: "1st Place - UX Design at Base27 (Figma)",
        coreCompetenciesTitle: "Core Competencies",
        skillsCatLang: "Languages & Frameworks",
        skillsCatDb: "Database",
        skillsCatDesign: "Design & Modeling",
        skillsCatInterest: "Areas of Interest",
        interestAI: "Artificial Intelligence",
        interestDataSec: "Data Security",
        interestFullStack: "Full-Stack Development",
        interestDataAnalysis: "Data Analysis",
        experienceTitle: "Experience and Events",
        participant: "Participant",
        hackathonDescription: "Participated in the UVV Hackathon, developing an innovative technological solution as a team, applying knowledge in React, Node.js, and AI.",
        campusPartyDescription: "Participation in the world's largest technology and innovation event, with immersion in technological trends, lectures on AI, cybersecurity, and networking with professionals in the field.",
        tagInnovation: "Innovation",
        base27Subtitle: "Selected Project for Presentation",
        base27Description: "Selected to present an innovative project at Base27, an innovation and entrepreneurship hub in Espírito Santo. Developed prototypes and interfaces using Figma for concept validation.",
        tagEntrepreneurship: "Entrepreneurship",
        projectsTitle: "Featured Projects",
        project1Title: "Landing Page 'TechLaunch' (Custom)",
        project1Desc: "A professional and responsive landing page for a fictional tech company, featuring dark/light mode, smooth scroll, and animations.",
        project2Title: "Web Calculator",
        project2Desc: "A functional calculator built with pure JavaScript. The project involves DOM manipulation, event logic, and operation state management.",
        project3Title: "Landing Page Barber+",
        project3Desc: "A complete and interactive sales page for a barbershop management SaaS. Developed with HTML, modern CSS, and JavaScript, including charts and animations.",
        project4Title: "Interactive Virtual Resume",
        project4Desc: "A single-page web portfolio developed with HTML, CSS, and JavaScript to dynamically showcase my skills and experiences.",
        viewProject: "View Project"
    },
    pt: {
        jobTitle: "Estudante de Ciência da Computação",
        foodTechnician: "<em>Técnico em Alimentos</em>",
        contactTitle: "Contato",
        address: "Travessa 7 de Junho, 15<br>Coqueiral de Itaparica<br>Vila Velha, ES",
        age: "21 anos",
        techSkillsTitle: "Habilidades Técnicas",
        certificationsTitle: "Certificações",
        oracleCertDesc: "Fundamentos de Banco de Dados",
        viewCertificate: "Ver Certificado",
        languagesTitle: "Idiomas",
        langPortuguese: "Português - Nativo",
        langEnglishLevel: "Inglês - Avançado",
        langEnglishCourse: "Curso completo na Lotus English - São Gabriel da Palha",
        profileTitle: "Perfil Profissional",
        profileSummary: "Estudante dedicado de Ciência da Computação (4º período) na Universidade Vila Velha (UVV), com formação técnica no Instituto Federal do Espírito Santo (IFES). Possuo sólidos conhecimentos em programação, desenvolvimento web, banco de dados, Inteligência Artificial e experiência em projetos acadêmicos com foco em desenvolvimento de sistemas e trabalho em equipe.",
        objectiveTitle: "Objetivo:",
        objectiveText: "Busco estágio em Tecnologia da Informação, com foco em desenvolvimento de software (React, Node.js), segurança de dados e IA, onde possa aplicar meus conhecimentos técnicos, contribuir para projetos desafiadores e desenvolver minhas habilidades profissionais em um ambiente dinâmico e inovador.",
        educationTitle: "Formação Acadêmica",
        uvvStatus: "4º período - Cursando",
        uvvDescription: "Formação focada em algoritmos, estrutura de dados, programação orientada a objetos, desenvolvimento web, banco de dados, IA e engenharia de software.",
        tagIAML: "IA & Machine Learning",
        tagWebDev: "Desenvolvimento Web",
        tagDatabase: "Banco de Dados",
        ifesCourse: "Técnico em Alimentos - Campus Itapina",
        ifesDescription: "Formação técnica focada em controle de qualidade, processos industriais, segurança alimentar e desenvolvimento de novos produtos na indústria alimentícia.",
        tagQualityControl: "Controle de Qualidade",
        tagFoodSafety: "Segurança Alimentar",
        tagIndustrialProcesses: "Processos Industriais",
        achievementsTitle: "Conquistas e Reconhecimentos",
        achieveBase27: "Projeto escolhido para apresentação no hub de inovação",
        achieveOracle: "Database Foundations concluída com sucesso",
        achieveHackathon: "Participação em competição de desenvolvimento",
        achieveCampusParty: "Participação no maior evento de tecnologia",
        medalsTitle: "Medalhas",
        medalTooltipBase27: "1º Lugar - Trabalho de UX na Base27 (Figma)",
        coreCompetenciesTitle: "Competências Técnicas",
        skillsCatLang: "Linguagens & Frameworks",
        skillsCatDb: "Banco de Dados",
        skillsCatDesign: "Design & Modelagem",
        skillsCatInterest: "Áreas de Interesse",
        interestAI: "Inteligência Artificial",
        interestDataSec: "Segurança de Dados",
        interestFullStack: "Desenvolvimento Full-Stack",
        interestDataAnalysis: "Análise de Dados",
        experienceTitle: "Experiências e Eventos",
        participant: "Participante",
        hackathonDescription: "Participação no Hackathon da UVV desenvolvendo solução tecnológica inovadora em equipe, aplicando conhecimentos em React, Node.js e IA.",
        campusPartyDescription: "Participação no maior evento de tecnologia e inovação do mundo, com imersão em tendências tecnológicas, palestras sobre IA, segurança cibernética e networking com profissionais da área.",
        tagInnovation: "Inovação",
        base27Subtitle: "Projeto Selecionado para Apresentação",
        base27Description: "Selecionado para apresentar projeto inovador na Base27, hub de inovação e empreendedorismo no Espírito Santo. Desenvolvimento de protótipos e interfaces utilizando Figma para validação de conceitos.",
        tagEntrepreneurship: "Empreendedorismo",
        projectsTitle: "Projetos em Destaque",
        project1Title: "Landing Page \"TechLaunch\" (Autoral)",
        project1Desc: "Landing page profissional e responsiva para uma empresa de tecnologia fictícia, com modo claro/escuro, scroll suave e animações.",
        project2Title: "Calculadora Web",
        project2Desc: "Uma calculadora funcional construída com JavaScript puro. O projeto envolve manipulação do DOM, lógica de eventos e gerenciamento de estado das operações.",
        project3Title: "Landing Page Barber+",
        project3Desc: "Página de vendas completa e interativa para um SaaS de gestão de barbearias. Desenvolvida com HTML, CSS moderno e JavaScript, incluindo gráficos e animações.",
        project4Title: "Currículo Virtual Interativo",
        project4Desc: "Um portfólio web de página única desenvolvido com HTML, CSS e JavaScript para apresentar minhas habilidades e experiências de forma dinâmica.",
        viewProject: "Ver Projeto"
    }
};

let currentLanguage = localStorage.getItem('language') || 'pt';

function translatePage(lang) {
    const elementsToTranslate = document.querySelectorAll('[data-translate-key], [data-tooltip-key]');
    const modalTitle = document.querySelector('#projectModal .modal-header h2');
    
    const allElements = [...elementsToTranslate, modalTitle].filter(Boolean);

    allElements.forEach(element => element.classList.add('fade-out'));

    setTimeout(() => {
        allElements.forEach(element => {
            const key = element.getAttribute('data-translate-key');
            const tooltipKey = element.getAttribute('data-tooltip-key');

            if (key && translations[lang] && translations[lang][key]) {
                element.innerHTML = translations[lang][key];
            }

            if (tooltipKey && translations[lang] && translations[lang][tooltipKey]) {
                const tooltipText = translations[lang][tooltipKey] || '';
                element.setAttribute('data-tooltip', tooltipText);
            }

            element.classList.remove('fade-out');
            element.classList.add('fade-in');
        });

        setTimeout(() => {
            allElements.forEach(element => element.classList.remove('fade-in'));
        }, 150);

    }, 150); // Deve corresponder à duração da transição do fade-out

    document.documentElement.lang = lang === 'pt' ? 'pt-BR' : 'en';
    localStorage.setItem('language', lang); // Salva a preferência do usuário
}

function initializeTooltips(lang) {
    document.querySelectorAll('[data-tooltip-key]').forEach(element => {
        const tooltipKey = element.getAttribute('data-tooltip-key');
        const tooltipText = translations[lang][tooltipKey] || '';
        element.setAttribute('data-tooltip', tooltipText);
    });
}

document.addEventListener('DOMContentLoaded', () => {
    // Aplica a tradução inicial com base no que está salvo
    const buttonText = document.getElementById('translateButtonText');
    buttonText.textContent = currentLanguage === 'pt' ? 'EN' : 'PT';
    translatePage(currentLanguage); // Traduz a página inteira
    initializeTooltips(currentLanguage); // Garante que os tooltips sejam inicializados

    document.getElementById('translateButton').addEventListener('click', () => {
        currentLanguage = currentLanguage === 'pt' ? 'en' : 'pt';
        buttonText.textContent = currentLanguage === 'pt' ? 'EN' : 'PT';
        translatePage(currentLanguage);
    });

    // --- LÓGICA DO MODAL DE PROJETO ---
    // Generalizando a lógica do Modal
    const modal = document.getElementById('projectModal');
    const closeBtn = document.getElementById('closeModalBtn');
    const iframe = document.getElementById('projectFrame');
    const modalTitle = modal.querySelector('.modal-header h2');

    function openProjectInModal(url, titleKey) {
        const title = translations[currentLanguage][titleKey] || "Projeto";
        modalTitle.textContent = title;
        modalTitle.setAttribute('data-translate-key', titleKey); // Para futuras traduções com o modal aberto
        iframe.src = url;
        modal.style.display = 'block';
    }

    closeBtn.addEventListener('click', () => {
        modal.style.display = 'none';
        iframe.src = 'about:blank'; // Limpa o src para parar a execução da página
    });

    window.addEventListener('click', (event) => {
        if (event.target == modal) {
            modal.style.display = 'none';
            iframe.src = 'about:blank';
        }
    });

    // Lógica unificada para todos os botões "Ver Projeto"
    const projectButtons = document.querySelectorAll('.view-project-btn');
    const projectFiles = {
        techlaunch: { url: 'techlaunch.html', titleKey: 'project1Title' },
        calculator: { url: 'calculadora.html', titleKey: 'project2Title' },
        barberplus: { url: 'barberplus.html', titleKey: 'project3Title' },
        virtualresume: { url: 'curriculo-virtual.html', titleKey: 'project4Title' }
    };

    projectButtons.forEach(button => {
        button.addEventListener('click', () => {
            const projectName = button.getAttribute('data-project');
            const project = projectFiles[projectName];
            if (project) {
                openProjectInModal(project.url, project.titleKey);
            }
        });
    });
});

// Adicionando a animação no CSS para que o JS possa usá-la
const styleSheet = document.createElement("style");
styleSheet.type = "text/css";
styleSheet.innerText = `
@keyframes fadeInUp {
    from {
        opacity: 0;
        transform: translateY(20px);
    }
    to {
        opacity: 1;
        transform: translateY(0);
    }
}
`;
document.head.appendChild(styleSheet);