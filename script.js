// ============================================================
// REDES SOCIAIS DO RODAPÉ — preencha com os links oficiais da Orbis
// ============================================================
const INSTAGRAM_URL = "https://www.instagram.com/orbis.profissional/"; // já configurado
const TIKTOK_URL = "https://www.tiktok.com/@orbis.profissional"; // já configurado

document.addEventListener('DOMContentLoaded', () => {

    // --- 0. TELA DE CARREGAMENTO (LOADING SCREEN) ---
    const loadingScreen = document.getElementById('loadingScreen');
    if (loadingScreen) {
        // Trava a rolagem da página enquanto carrega
        document.body.classList.add('loading');
        
        const progressBar = document.getElementById('loadingProgressBar');
        const percentageText = document.getElementById('loadingPercentage');
        const messagesText = document.getElementById('loadingMessages');
        const particlesContainer = document.querySelector('.particles-container');
        
        const messages = [
            "Conectando talentos a oportunidades...",
            "Preparando sua experiência profissional...",
            "Carregando oportunidades...",
            "Construindo novas conexões..."
        ];
        const finalMessage = "Tudo pronto! Bem-vindo à Orbis.";
        
        // Gerar as partículas animadas dinamicamente
        if (particlesContainer) {
            for (let i = 0; i < 25; i++) {
                let particle = document.createElement('div');
                particle.classList.add('particle');
                particle.style.left = `${Math.random() * 100}%`;
                particle.style.animationDuration = `${Math.random() * 3 + 2}s`;
                particle.style.animationDelay = `${Math.random() * 2}s`;
                particlesContainer.appendChild(particle);
            }
        }

        let progress = 0;
        let messageIndex = 0;
        
        // Rotação suave de mensagens
        const messageInterval = setInterval(() => {
            messagesText.style.opacity = 0;
            setTimeout(() => {
                messageIndex = (messageIndex + 1) % messages.length;
                messagesText.textContent = messages[messageIndex];
                messagesText.style.opacity = 1;
            }, 300);
        }, 1200); // Troca a cada 1.2s

        // Simulação do progresso da barra
        const progressInterval = setInterval(() => { 
            // Simula o progresso até 90% e aguarda o carregamento real da página
            if (progress < 90) {
                progress += Math.random() * 5;
                if (progress > 90) progress = 90;

                progressBar.style.width = `${progress}%`;
                percentageText.textContent = `${Math.floor(progress)}%`;
            }
        }, 100);

        // Função para finalizar a animação e exibir o site
        const completeLoading = () => {
            // Garante que a função não seja executada múltiplas vezes
            if (loadingScreen.classList.contains('hidden')) return;

            clearInterval(progressInterval);
            clearInterval(messageInterval);

            // Força a barra a ir para 100%
            progressBar.style.width = '100%';
            percentageText.textContent = '100%';

            // Exibe a mensagem final
            messagesText.style.opacity = 0;
            setTimeout(() => {
                messagesText.textContent = finalMessage;
                messagesText.style.opacity = 1;
            }, 300);

            // Oculta a tela de carregamento após um breve momento
            setTimeout(() => {
                loadingScreen.classList.add('hidden');
                document.body.classList.remove('loading');
            }, 1200);
        };

        // O evento 'load' garante que todos os recursos (imagens, CSS) foram carregados
        window.addEventListener('load', completeLoading);

        // Adiciona um fallback para o caso de o evento 'load' demorar excessivamente
        setTimeout(completeLoading, 10000); // Timeout de 10 segundos
    }

    // --- INTEGRAÇÕES DO PROTÓTIPO ---

    // 1. Dark Mode Toggle
    const btnDarkMode = document.getElementById('dark-mode-toggle');
    const body = document.body;
    const imgLogo = document.getElementById('logo-evolutiva');
    const sunIcon = document.getElementById('sun-icon');
    const moonIcon = document.getElementById('moon-icon');

    function gerenciarTema(isDark) {
        if (isDark) {
            body.classList.add('dark-mode');
            if (sunIcon) sunIcon.style.display = 'inline';
            if (moonIcon) moonIcon.style.display = 'none';
        } else {
            body.classList.remove('dark-mode');
            if (sunIcon) sunIcon.style.display = 'none';
            if (moonIcon) moonIcon.style.display = 'inline';
        }
    }

    const temaSalvo = localStorage.getItem('theme') === 'dark';
    gerenciarTema(temaSalvo);

    if (btnDarkMode) {
        btnDarkMode.addEventListener('click', () => {
            const viraEscuro = !body.classList.contains('dark-mode');
            gerenciarTema(viraEscuro);
            localStorage.setItem('theme', viraEscuro ? 'dark' : 'light');
        });
    }

    // 3. Menu Hambúrguer Funcional e Suave
    const menuToggle = document.getElementById('menuToggle');
    const navMenu = document.getElementById('navMenu');
    if (menuToggle && navMenu) {
        menuToggle.addEventListener('click', () => {
            menuToggle.classList.toggle('active');
            navMenu.classList.toggle('active');
        });
        document.querySelectorAll('.navigation a').forEach(link => {
            link.addEventListener('click', () => {
                menuToggle.classList.remove('active');
                navMenu.classList.remove('active');
            });
        });
    }

    // 4. Carrossel Swiper
    if (typeof Swiper !== 'undefined') {
        new Swiper(".mySwiper", {
            slidesPerView: 1,
            spaceBetween: 20,
            loop: true,
            autoplay: { delay: 3200, disableOnInteraction: false, pauseOnMouseEnter: true },
            pagination: { el: ".swiper-pagination", clickable: true },
            navigation: { nextEl: ".swiper-button-next", prevEl: ".swiper-button-prev" },
            breakpoints: {
                768: { slidesPerView: 2, spaceBetween: 20 },
                1024: { slidesPerView: 3, spaceBetween: 30 }
            }
        });
    }

    // 5. Botão Voltar ao Topo e Rolagem Suave (Smooth Scroll)
    const btnTopo = document.getElementById('btnTopo');
    const headerOffset = 100;
    // Páginas de dashboard rolam dentro de .dash-main (não na janela), então o
    // botão de topo precisa observar/rolar o contêiner correto em cada caso.
    const topoScrollContainer = document.querySelector('.dash-main');
    const getTopoScrollTop = () => topoScrollContainer ? topoScrollContainer.scrollTop : window.scrollY;

    const scrollToSection = (targetId) => {
        const target = document.querySelector(targetId);
        if (!target) return;

        target.scrollIntoView({
            behavior: 'smooth',
            block: 'start'
        });
    };

    (topoScrollContainer || window).addEventListener('scroll', () => {
        if (btnTopo) btnTopo.style.display = getTopoScrollTop() > 300 ? 'flex' : 'none';
    });

    if (btnTopo) {
        btnTopo.addEventListener('click', () => {
            if (topoScrollContainer) {
                topoScrollContainer.scrollTo({ top: 0, behavior: 'smooth' });
            } else {
                window.scrollTo({ top: 0, behavior: 'smooth' });
            }
        });
    }

    // Botão "Voltar" reutilizável: retorna à página anterior do histórico,
    // com fallback para a Home quando não há histórico válido (acesso direto).
    document.querySelectorAll('.btn-back').forEach((btn) => {
        btn.addEventListener('click', () => {
            if (window.history.length > 1) {
                window.history.back();
            } else {
                window.location.href = 'index.html';
            }
        });
    });

    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const href = this.getAttribute('href');
            if (href && href !== '#') {
                scrollToSection(href);
            } else {
                window.scrollTo({ top: 0, behavior: 'smooth' });
            }
        });
    });

    document.querySelectorAll('[data-scroll-to]').forEach(element => {
        element.addEventListener('click', function (e) {
            const targetId = this.getAttribute('data-scroll-to');
            if (targetId) {
                e.preventDefault();
                scrollToSection(`#${targetId}`);
            }
        });
    });

    // 6. Reveal Scroll Animation
    const reveals = document.querySelectorAll('.reveal');
    function revealOnScroll() {
        const windowHeight = window.innerHeight;
        const elementVisible = 100;
        reveals.forEach(reveal => {
            const elementTop = reveal.getBoundingClientRect().top;
            if (elementTop < windowHeight - elementVisible) {
                reveal.classList.add('visivel');
            }
        });
    }
    window.addEventListener('scroll', revealOnScroll);
    revealOnScroll(); 

    // --- 7. SISTEMA DE AUTENTICAÇÃO E CADASTRO ---
    const btnOpenCadastro = document.getElementById('btnOpenCadastro');
    const btnStartNow = document.getElementById('btnStartNow');
    const formPage = document.getElementById('formCadastroPage');
    const loginForm = document.getElementById('loginForm');
    const btnForgotPassword = document.getElementById('btnForgotPassword');
    const formSettings = document.getElementById('formSettings');
    const settingsName = document.getElementById('settingsName');
    const settingsEmail = document.getElementById('settingsEmail');
    const settingsPhoto = document.getElementById('settingsPhoto');
    const settingsCV = document.getElementById('settingsCV');
    const settingsPassword = document.getElementById('settingsPassword');
    const settingsPasswordConfirm = document.getElementById('settingsPasswordConfirm');
    const profileCvLink = document.getElementById('profileCvLink');
    const companiesSection = document.getElementById('companiesDirectorySection');
    const jobResultsSection = document.getElementById('jobResultsSection');
    const supabaseClient = window.orbisSupabase || null;
    const jobListContainer = document.getElementById('jobListContainer');
    const jobFilters = document.getElementById('jobFilters');
    const jobSearch = document.getElementById('jobSearch');
    const jobAreaFilter = document.getElementById('jobAreaFilter');
    const jobCompanyFilter = document.getElementById('jobCompanyFilter');
    const jobTitleFilter = document.getElementById('jobTitleFilter');
    const jobModalityFilter = document.getElementById('jobModalityFilter');
    const jobLevelFilter = document.getElementById('jobLevelFilter');
    const jobLocationFilter = document.getElementById('jobLocationFilter');
    const jobSort = document.getElementById('jobSort');
    const clearJobFilters = document.getElementById('clearJobFilters');
    const jobResultsCount = document.getElementById('jobResultsCount');
    const jobDetailContainer = document.getElementById('jobDetailContainer');
    const myAppsContainer = document.getElementById('myAppsContainer');

    const APPLICATION_STATUS_LABELS = {
        sent: 'Enviada',
        review: 'Em análise',
        process: 'Em processo seletivo',
        interview: 'Entrevista',
        approved: 'Aprovada',
        closed: 'Encerrada'
    };

    function normalizeText(value) {
        return (value || '').toString().trim();
    }

    function normalizeEmail(value) {
        return normalizeText(value).toLowerCase();
    }

    function getStoredUserData() {
        const directUser = localStorage.getItem('orbis_user');
        if (!directUser) return null;

        try {
            const parsed = JSON.parse(directUser);
            if (parsed && parsed.email) return parsed;
        } catch (error) {
            console.warn('Usuário salvo em formato inválido:', error);
        }

        return null;
    }

    function saveUserData(userData) {
        const existingUser = getStoredUserData() || {};
        const normalizedUser = {
            nome: normalizeText(userData.nome || existingUser.nome || ''),
            email: normalizeEmail(userData.email || existingUser.email || ''),
            senha: normalizeText(userData.senha || existingUser.senha || ''),
            area: normalizeText(userData.area || existingUser.area || 'Indefinido'),
            foto: userData.foto != null ? userData.foto : (existingUser.foto || null),
            cvName: userData.cvName != null ? userData.cvName : (existingUser.cvName || null),
            cvData: userData.cvData != null ? userData.cvData : (existingUser.cvData || null)
        };

        localStorage.setItem('orbis_user', JSON.stringify(normalizedUser));
        localStorage.setItem('orbis_logged_in', 'true');

        const storedUsers = JSON.parse(localStorage.getItem('orbis_users') || '[]');
        const filteredUsers = storedUsers.filter((user) => normalizeEmail(user.email) !== normalizeEmail(normalizedUser.email));
        filteredUsers.push(normalizedUser);
        localStorage.setItem('orbis_users', JSON.stringify(filteredUsers));

        return normalizedUser;
    }

    function clearSession() {
        localStorage.removeItem('orbis_user');
        localStorage.removeItem('orbis_logged_in');
    }

    window.aceitarTermos = function() {
        localStorage.setItem('orbis_terms_accepted', 'true');
        addActionNotification('Termos aceitos', 'Você aceitou os Termos de Serviço.', 'success');
        window.location.href = 'index.html';
    };

    const jobListings = [
        { id: "cofco-1", title: "Analista de Comércio Exterior", company: "COFCO International", logo: "cofco.png", location: "Catanduva, SP", modality: "Presencial", type: "Comércio Exterior", city: "Catanduva", level: "Pleno", contractType: "CLT", publishedDate: "2026-06-02", description: "Gestão de exportações de grãos, documentação aduaneira e operações logísticas internacionais.", requirements: ["Ensino médio ou técnico na área correspondente", "Experiência prévia é um diferencial", "Disponibilidade para trabalho presencial"], benefits: ["Vale-transporte", "Vale-refeição ou vale-alimentação", "Assistência médica", "Convênio odontológico"], skills: ["Comércio Exterior", "Excel", "Inglês intermediário"], demo: true },
        { id: "usd-1", title: "Técnico Agrícola de Campo", company: "Usina São Domingos", logo: "usd.png", location: "Catanduva, SP", modality: "Presencial", type: "Agronegócio", city: "Catanduva", level: "Júnior", contractType: "CLT", publishedDate: "2026-06-09", description: "Acompanhamento de lavouras de cana-de-açúcar, manejo agrícola e controle de produtividade.", requirements: ["Ensino médio ou técnico na área correspondente", "Experiência prévia é um diferencial", "Disponibilidade para trabalho presencial"], benefits: ["Vale-transporte", "Vale-refeição ou vale-alimentação", "Assistência médica", "Convênio odontológico"], skills: ["Agronegócio", "Manejo agrícola", "Organização"], demo: true },
        { id: "tereos-1", title: "Analista de Planejamento Industrial", company: "Tereos Açúcar e Energia", logo: "tereos.png", location: "Bebedouro, SP", modality: "Presencial", type: "Engenharia e Produção", city: "Bebedouro", level: "Pleno", contractType: "CLT", publishedDate: "2026-06-16", description: "Planejamento da produção, análise de indicadores e melhoria contínua em operações sucroenergéticas.", requirements: ["Ensino médio ou técnico na área correspondente", "Experiência prévia é um diferencial", "Disponibilidade para trabalho presencial"], benefits: ["Vale-transporte", "Vale-refeição ou vale-alimentação", "Assistência médica", "Convênio odontológico"], skills: ["Planejamento industrial", "Excel", "Indicadores"], demo: true },
        { id: "santa-isabel-1", title: "Supervisor de Operações Agrícolas", company: "Usina Santa Isabel", logo: "usina-santa-isabel.png", location: "Novo Horizonte, SP", modality: "Presencial", type: "Agronegócio", city: "Novo Horizonte", level: "Sênior", contractType: "CLT", publishedDate: "2026-06-23", description: "Supervisão de equipes, máquinas e atividades do ciclo agrícola da cana-de-açúcar.", requirements: ["Ensino médio ou técnico na área correspondente", "Experiência prévia é um diferencial", "Disponibilidade para trabalho presencial"], benefits: ["Vale-transporte", "Vale-refeição ou vale-alimentação", "Assistência médica", "Convênio odontológico"], skills: ["Liderança", "Agronegócio", "Gestão de equipes"], demo: true },
        { id: "citrosuco-1", title: "Analista de Qualidade Industrial", company: "Citrosuco", logo: "citrosuco.png", location: "Catanduva, SP", modality: "Presencial", type: "Qualidade", city: "Catanduva", level: "Pleno", contractType: "CLT", publishedDate: "2026-06-30", description: "Controle de qualidade de sucos, análises de processo e atendimento a padrões de segurança de alimentos.", requirements: ["Ensino médio ou técnico na área correspondente", "Experiência prévia é um diferencial", "Disponibilidade para trabalho presencial"], benefits: ["Vale-transporte", "Vale-refeição ou vale-alimentação", "Assistência médica", "Convênio odontológico"], skills: ["Controle de qualidade", "Segurança de alimentos", "Análises laboratoriais"], demo: true },
        { id: "ventidelta-1", title: "Projetista Mecânico", company: "Venti-Delta", logo: "venti-delta.png", location: "Catanduva, SP", modality: "Presencial", type: "Engenharia", city: "Catanduva", level: "Pleno", contractType: "CLT", publishedDate: "2026-07-07", description: "Desenvolvimento de projetos e detalhamentos técnicos para sistemas de ventilação industrial.", requirements: ["Ensino médio ou técnico na área correspondente", "Experiência prévia é um diferencial", "Disponibilidade para trabalho presencial"], benefits: ["Vale-transporte", "Vale-refeição ou vale-alimentação", "Assistência médica", "Convênio odontológico"], skills: ["AutoCAD", "Projetos mecânicos", "Detalhamento técnico"], demo: true },
        { id: "lorensid-1", title: "Assistente de Produção", company: "Loren Sid", logo: "loren-sid.png", location: "Catanduva, SP", modality: "Presencial", type: "Produção", city: "Catanduva", level: "Júnior", contractType: "CLT", publishedDate: "2026-07-14", description: "Apoio às linhas de produção, organização de materiais e conferência de padrões operacionais.", requirements: ["Ensino médio ou técnico na área correspondente", "Experiência prévia é um diferencial", "Disponibilidade para trabalho presencial"], benefits: ["Vale-transporte", "Vale-refeição ou vale-alimentação", "Assistência médica", "Convênio odontológico"], skills: ["Organização", "Trabalho em equipe"], demo: true },
        { id: "tron-1", title: "Técnico de Manutenção Industrial", company: "TRON Ventilação", logo: "tron-ventilacao.png", location: "Catanduva, SP", modality: "Presencial", type: "Manutenção", city: "Catanduva", level: "Júnior", contractType: "CLT", publishedDate: "2026-07-21", description: "Manutenção preventiva e corretiva de equipamentos e sistemas de ventilação industrial.", requirements: ["Ensino médio ou técnico na área correspondente", "Experiência prévia é um diferencial", "Disponibilidade para trabalho presencial"], benefits: ["Vale-transporte", "Vale-refeição ou vale-alimentação", "Assistência médica", "Convênio odontológico"], skills: ["Manutenção industrial", "Leitura de manuais técnicos"], demo: true },
        { id: "solaster-1", title: "Desenhista de Projetos", company: "Solaster Ventilação", logo: "solaster-ventilacao.png", location: "Catanduva, SP", modality: "Híbrido", type: "Engenharia", city: "Catanduva", level: "Júnior", contractType: "CLT", publishedDate: "2026-07-28", description: "Elaboração de desenhos técnicos, especificações e apoio à engenharia de ventilação.", requirements: ["Ensino médio ou técnico na área correspondente", "Experiência prévia é um diferencial", "Disponibilidade para trabalho presencial"], benefits: ["Vale-transporte", "Vale-refeição ou vale-alimentação", "Assistência médica", "Convênio odontológico"], skills: ["AutoCAD", "Desenho técnico"], demo: true },
        { id: "matilat-1", title: "Analista de Qualidade", company: "Matilat Laticínios", logo: "matilat.jpg", location: "Catanduva, SP", modality: "Presencial", type: "Qualidade", city: "Catanduva", level: "Pleno", contractType: "CLT", publishedDate: "2026-08-04", description: "Análises laboratoriais e controle de conformidade em produtos lácteos e processos fabris.", requirements: ["Ensino médio ou técnico na área correspondente", "Experiência prévia é um diferencial", "Disponibilidade para trabalho presencial"], benefits: ["Vale-transporte", "Vale-refeição ou vale-alimentação", "Assistência médica", "Convênio odontológico"], skills: ["Controle de qualidade", "Análises laboratoriais"], demo: true },
        { id: "frucamp-1", title: "Operador de Câmara Fria", company: "Frucamp", logo: "frucamp.png", location: "Catanduva, SP", modality: "Presencial", type: "Logística", city: "Catanduva", level: "Iniciante", contractType: "CLT", publishedDate: "2026-08-11", description: "Armazenamento refrigerado, organização de estoque e expedição de frutas.", requirements: ["Ensino médio ou técnico na área correspondente", "Experiência prévia é um diferencial", "Disponibilidade para trabalho presencial"], benefits: ["Vale-transporte", "Vale-refeição ou vale-alimentação", "Assistência médica", "Convênio odontológico"], skills: ["Organização", "Logística"], demo: true },
        { id: "poty-1", title: "Analista de Processos Industriais", company: "Bebidas Poty", logo: "bebidas-poty.png", location: "São José do Rio Preto, SP", modality: "Presencial", type: "Engenharia e Produção", city: "São José do Rio Preto", level: "Pleno", contractType: "CLT", publishedDate: "2026-08-18", description: "Acompanhamento de indicadores, padronização e melhoria dos processos de fabricação de bebidas.", requirements: ["Ensino médio ou técnico na área correspondente", "Experiência prévia é um diferencial", "Disponibilidade para trabalho presencial"], benefits: ["Vale-transporte", "Vale-refeição ou vale-alimentação", "Assistência médica", "Convênio odontológico"], skills: ["Processos industriais", "Indicadores", "Excel"], demo: true },
        { id: "qualycon-1", title: "Engenheiro de Produção", company: "Qualycon Alimentos", logo: "qualyconalimentos_logo.jpg", location: "Catanduva, SP", modality: "Presencial", type: "Engenharia", city: "Catanduva", level: "Pleno", contractType: "CLT", publishedDate: "2026-06-02", description: "Otimização de processos produtivos, gestão de indicadores e projetos de melhoria em alimentos.", requirements: ["Ensino médio ou técnico na área correspondente", "Experiência prévia é um diferencial", "Disponibilidade para trabalho presencial"], benefits: ["Vale-transporte", "Vale-refeição ou vale-alimentação", "Assistência médica", "Convênio odontológico"], skills: ["Engenharia de produção", "Melhoria contínua", "Indicadores"], demo: true },
        { id: "animativa-1", title: "Supervisor de Produção", company: "Animativa (Grupo SD)", logo: "animativa.jpg", location: "Catanduva, SP", modality: "Presencial", type: "Produção", city: "Catanduva", level: "Sênior", contractType: "CLT", publishedDate: "2026-06-09", description: "Liderança de equipes, acompanhamento de metas e controle de qualidade na produção de papelaria.", requirements: ["Ensino médio ou técnico na área correspondente", "Experiência prévia é um diferencial", "Disponibilidade para trabalho presencial"], benefits: ["Vale-transporte", "Vale-refeição ou vale-alimentação", "Assistência médica", "Convênio odontológico"], skills: ["Liderança", "Gestão de equipes", "Controle de qualidade"], demo: true },
        { id: "padre-albino-1", title: "Assistente de Projetos Sociais", company: "Fundação Padre Albino", logo: "fundacao-padre-albino.png", location: "Catanduva, SP", modality: "Presencial", type: "Projetos Sociais", city: "Catanduva", level: "Júnior", contractType: "CLT", publishedDate: "2026-06-16", description: "Apoio no planejamento, execução e prestação de contas de projetos sociais e institucionais.", requirements: ["Ensino médio ou superior na área correspondente", "Boa comunicação", "Organização"], benefits: ["Vale-transporte", "Vale-alimentação", "Assistência médica"], skills: ["Organização", "Projetos sociais", "Excel"], demo: true },
        { id: "unimed-1", title: "Analista de Atendimento em Saúde", company: "Unimed Catanduva", logo: "unimed-catanduva.png", location: "Catanduva, SP", modality: "Presencial", type: "Saúde", city: "Catanduva", level: "Júnior", contractType: "CLT", publishedDate: "2026-06-23", description: "Atendimento a clientes, orientação sobre serviços e suporte às rotinas administrativas da operadora.", requirements: ["Ensino médio ou superior na área correspondente", "Boa comunicação", "Organização"], benefits: ["Vale-transporte", "Vale-alimentação", "Assistência médica"], skills: ["Atendimento", "Comunicação", "Organização"], demo: true },
        { id: "porecatu-1", title: "Encarregado de Loja", company: "Supermercados Porecatu", logo: "supermercados-porecatu.png", location: "Catanduva, SP", modality: "Presencial", type: "Varejo", city: "Catanduva", level: "Pleno", contractType: "CLT", publishedDate: "2026-06-30", description: "Organização da operação da loja, liderança de equipe e acompanhamento de atendimento e vendas.", requirements: ["Ensino médio completo", "Boa comunicação e atendimento ao público", "Disponibilidade de horários"], benefits: ["Vale-transporte", "Vale-alimentação", "Desconto em produtos da loja"], skills: ["Liderança", "Gestão de loja", "Atendimento"], demo: true },
        { id: "proenca-1", title: "Assistente de Prevenção de Perdas", company: "Supermercados Proença", logo: "supermercados-proenca.png", location: "Catanduva, SP", modality: "Presencial", type: "Varejo", city: "Catanduva", level: "Júnior", contractType: "CLT", publishedDate: "2026-07-07", description: "Acompanhamento de inventário, controles internos e prevenção de perdas nas operações de loja.", requirements: ["Ensino médio completo", "Boa comunicação e atendimento ao público", "Disponibilidade de horários"], benefits: ["Vale-transporte", "Vale-alimentação", "Desconto em produtos da loja"], skills: ["Controles internos", "Organização"], demo: true },
        { id: "tonin-1", title: "Analista de Compras", company: "Supermercados Tonin", logo: "supermercados-tonin.png", location: "Catanduva, SP", modality: "Presencial", type: "Compras", city: "Catanduva", level: "Pleno", contractType: "CLT", publishedDate: "2026-07-14", description: "Cotações, negociação com fornecedores e acompanhamento de pedidos para as lojas da rede.", requirements: ["Ensino médio completo", "Boa comunicação e atendimento ao público", "Disponibilidade de horários"], benefits: ["Vale-transporte", "Vale-alimentação", "Desconto em produtos da loja"], skills: ["Negociação", "Excel", "Gestão de fornecedores"], demo: true },
        { id: "infoeng-1", title: "Desenvolvedor Full Stack Jr", company: "InfoEng Soluções", logo: "infoeng.png", location: "Catanduva, SP", modality: "Híbrido", type: "Tecnologia", city: "Catanduva", level: "Júnior", contractType: "CLT", publishedDate: "2026-07-21", description: "Desenvolvimento e manutenção de soluções digitais para automação de operações e negócios.", requirements: ["Formação ou cursando na área de Tecnologia", "Conhecimentos básicos de programação", "Vontade de aprender"], benefits: ["Vale-transporte", "Vale-refeição ou vale-alimentação", "Assistência médica", "Convênio odontológico"], skills: ["JavaScript", "HTML/CSS", "Lógica de programação"], demo: true },
        { id: "usd-2", title: "Auxiliar Administrativo", company: "Usina São Domingos", logo: "usd.png", location: "Catanduva, SP", modality: "Presencial", type: "Administrativo", city: "Catanduva", level: "Iniciante", contractType: "CLT", publishedDate: "2026-07-28", description: "Apoio às rotinas administrativas, organização de documentos, atendimento interno e suporte aos processos do setor.", requirements: ["Ensino médio completo", "Conhecimentos básicos em pacote Office", "Organização e atenção a detalhes"], benefits: ["Vale-transporte", "Vale-refeição ou vale-alimentação", "Assistência médica", "Convênio odontológico"], skills: ["Excel", "Organização", "Atendimento"], demo: true },
        { id: "usd-3", title: "Assistente de Recursos Humanos", company: "Usina São Domingos", logo: "usd.png", location: "Catanduva, SP", modality: "Presencial", type: "Recursos Humanos", city: "Catanduva", level: "Júnior", contractType: "CLT", publishedDate: "2026-08-04", description: "Apoio em rotinas de recrutamento, admissão e controle de documentação de colaboradores.", requirements: ["Ensino médio ou superior em andamento", "Conhecimentos básicos em rotinas de RH", "Boa comunicação"], benefits: ["Vale-transporte", "Vale-refeição ou vale-alimentação", "Assistência médica", "Convênio odontológico"], skills: ["Recrutamento", "Excel", "Comunicação"], demo: true },
        { id: "usd-4", title: "Operador de Produção", company: "Usina São Domingos", logo: "usd.png", location: "Catanduva, SP", modality: "Presencial", type: "Produção", city: "Catanduva", level: "Iniciante", contractType: "CLT", publishedDate: "2026-08-11", description: "Atuação nas linhas de produção, seguindo procedimentos operacionais e normas de segurança do trabalho.", requirements: ["Ensino médio completo", "Disponibilidade para trabalho em turnos", "Atenção às normas de segurança"], benefits: ["Vale-transporte", "Vale-refeição ou vale-alimentação", "Assistência médica", "Convênio odontológico"], skills: ["Trabalho em equipe", "Atenção a detalhes"], demo: true },
        { id: "cofco-2", title: "Auxiliar Administrativo", company: "COFCO International", logo: "cofco.png", location: "Catanduva, SP", modality: "Presencial", type: "Administrativo", city: "Catanduva", level: "Iniciante", contractType: "CLT", publishedDate: "2026-08-18", description: "Apoio às rotinas administrativas, organização de documentos, atendimento interno e suporte aos processos do setor.", requirements: ["Ensino médio completo", "Conhecimentos básicos em pacote Office", "Organização e atenção a detalhes"], benefits: ["Vale-transporte", "Vale-refeição ou vale-alimentação", "Assistência médica", "Convênio odontológico"], skills: ["Excel", "Organização", "Atendimento"], demo: true },
        { id: "cofco-3", title: "Assistente de Logística", company: "COFCO International", logo: "cofco.png", location: "Catanduva, SP", modality: "Presencial", type: "Logística", city: "Catanduva", level: "Júnior", contractType: "CLT", publishedDate: "2026-06-02", description: "Apoio ao controle de estoque, recebimento de mercadorias e organização de rotinas logísticas.", requirements: ["Ensino médio completo", "Conhecimentos básicos em logística", "Organização"], benefits: ["Vale-transporte", "Vale-refeição ou vale-alimentação", "Assistência médica", "Convênio odontológico"], skills: ["Logística", "Excel", "Organização"], demo: true },
        { id: "cofco-4", title: "Analista de Processos", company: "COFCO International", logo: "cofco.png", location: "Catanduva, SP", modality: "Presencial", type: "Processos e Melhoria Contínua", city: "Catanduva", level: "Pleno", contractType: "CLT", publishedDate: "2026-06-09", description: "Análise e mapeamento de processos internos, identificação de melhorias e acompanhamento de indicadores.", requirements: ["Superior completo ou cursando em Administração/Engenharia", "Raciocínio analítico", "Excel intermediário"], benefits: ["Vale-transporte", "Vale-refeição ou vale-alimentação", "Assistência médica", "Convênio odontológico"], skills: ["Análise de processos", "Excel", "Melhoria contínua"], demo: true },
        { id: "padre-albino-2", title: "Auxiliar Administrativo", company: "Fundação Padre Albino", logo: "fundacao-padre-albino.png", location: "Catanduva, SP", modality: "Presencial", type: "Administrativo", city: "Catanduva", level: "Iniciante", contractType: "CLT", publishedDate: "2026-06-16", description: "Apoio às rotinas administrativas, organização de documentos, atendimento interno e suporte aos processos do setor.", requirements: ["Ensino médio completo", "Conhecimentos básicos em pacote Office", "Organização e atenção a detalhes"], benefits: ["Vale-transporte", "Vale-alimentação", "Assistência médica"], skills: ["Excel", "Organização", "Atendimento"], demo: true },
        { id: "padre-albino-3", title: "Recepcionista", company: "Fundação Padre Albino", logo: "fundacao-padre-albino.png", location: "Catanduva, SP", modality: "Presencial", type: "Atendimento", city: "Catanduva", level: "Iniciante", contractType: "CLT", publishedDate: "2026-06-23", description: "Recepção e atendimento ao público, controle de agenda e apoio administrativo à unidade.", requirements: ["Ensino médio completo", "Boa comunicação", "Postura profissional"], benefits: ["Vale-transporte", "Vale-alimentação", "Assistência médica"], skills: ["Atendimento", "Comunicação", "Organização"], demo: true },
        { id: "padre-albino-4", title: "Assistente de Recursos Humanos", company: "Fundação Padre Albino", logo: "fundacao-padre-albino.png", location: "Catanduva, SP", modality: "Presencial", type: "Recursos Humanos", city: "Catanduva", level: "Júnior", contractType: "CLT", publishedDate: "2026-06-30", description: "Apoio em rotinas de recrutamento, admissão e controle de documentação de colaboradores.", requirements: ["Ensino médio ou superior em andamento", "Conhecimentos básicos em rotinas de RH", "Boa comunicação"], benefits: ["Vale-transporte", "Vale-alimentação", "Assistência médica"], skills: ["Recrutamento", "Excel", "Comunicação"], demo: true },
        { id: "neomille-1", title: "Auxiliar Administrativo", company: "Neomille", logo: null, location: "Catanduva, SP", modality: "Presencial", type: "Administrativo", city: "Catanduva", level: "Iniciante", contractType: "CLT", publishedDate: "2026-07-07", description: "Apoio às rotinas administrativas, organização de documentos, atendimento interno e suporte aos processos do setor.", requirements: ["Ensino médio completo", "Conhecimentos básicos em pacote Office", "Organização e atenção a detalhes"], benefits: ["Vale-transporte", "Vale-refeição ou vale-alimentação", "Assistência médica", "Convênio odontológico"], skills: ["Excel", "Organização", "Atendimento"], demo: true },
        { id: "neomille-2", title: "Assistente de Produção", company: "Neomille", logo: null, location: "Catanduva, SP", modality: "Presencial", type: "Produção", city: "Catanduva", level: "Júnior", contractType: "CLT", publishedDate: "2026-07-14", description: "Apoio ao planejamento e acompanhamento das atividades da linha de produção.", requirements: ["Ensino médio completo", "Organização", "Disponibilidade para turnos"], benefits: ["Vale-transporte", "Vale-refeição ou vale-alimentação", "Assistência médica", "Convênio odontológico"], skills: ["Organização", "Trabalho em equipe"], demo: true },
        { id: "neomille-3", title: "Auxiliar de Logística", company: "Neomille", logo: null, location: "Catanduva, SP", modality: "Presencial", type: "Logística", city: "Catanduva", level: "Iniciante", contractType: "CLT", publishedDate: "2026-07-21", description: "Apoio às rotinas de recebimento, conferência e expedição de mercadorias.", requirements: ["Ensino médio completo", "Organização", "Disposição física"], benefits: ["Vale-transporte", "Vale-refeição ou vale-alimentação", "Assistência médica", "Convênio odontológico"], skills: ["Organização", "Logística"], demo: true },
        { id: "pacaembu-construtora-1", title: "Assistente Administrativo", company: "Pacaembu Construtora", logo: null, location: "Catanduva, SP", modality: "Presencial", type: "Administrativo", city: "Catanduva", level: "Júnior", contractType: "CLT", publishedDate: "2026-07-28", description: "Apoio administrativo a obras e escritório, controle de documentos e suporte a equipes de campo.", requirements: ["Ensino médio completo", "Conhecimentos básicos em Excel", "Organização"], benefits: ["Vale-transporte", "Vale-alimentação", "Seguro de vida"], skills: ["Excel", "Organização", "Documentação"], demo: true },
        { id: "pacaembu-construtora-2", title: "Auxiliar de Obras", company: "Pacaembu Construtora", logo: null, location: "Catanduva, SP", modality: "Presencial", type: "Construção Civil", city: "Catanduva", level: "Iniciante", contractType: "CLT", publishedDate: "2026-08-04", description: "Apoio às atividades de campo em obras, organização de materiais e cumprimento de normas de segurança.", requirements: ["Disponibilidade para trabalho externo", "Disposição física", "Atenção às normas de segurança do trabalho"], benefits: ["Vale-transporte", "Vale-alimentação", "Seguro de vida"], skills: ["Trabalho em equipe", "Segurança do trabalho"], demo: true },
        { id: "pacaembu-construtora-3", title: "Assistente Comercial", company: "Pacaembu Construtora", logo: null, location: "Catanduva, SP", modality: "Presencial", type: "Comercial", city: "Catanduva", level: "Júnior", contractType: "CLT", publishedDate: "2026-08-11", description: "Apoio à equipe comercial em propostas, contato com clientes e acompanhamento de negociações.", requirements: ["Ensino médio completo", "Boa comunicação", "Interesse em vendas e negociação"], benefits: ["Vale-transporte", "Vale-alimentação", "Seguro de vida"], skills: ["Atendimento", "Vendas", "Comunicação"], demo: true },
        { id: "magazine-luiza-1", title: "Assistente de Loja", company: "Magazine Luiza", logo: null, location: "Catanduva, SP", modality: "Presencial", type: "Varejo", city: "Catanduva", level: "Iniciante", contractType: "CLT", publishedDate: "2026-08-18", description: "Apoio ao atendimento ao cliente, organização da loja e reposição de produtos no ponto de venda.", requirements: ["Ensino médio completo", "Boa comunicação", "Gosto por atendimento ao público"], benefits: ["Vale-transporte", "Vale-alimentação", "Desconto em produtos da loja"], skills: ["Atendimento", "Vendas", "Organização"], demo: true },
        { id: "magazine-luiza-2", title: "Vendedor(a)", company: "Magazine Luiza", logo: null, location: "Catanduva, SP", modality: "Presencial", type: "Varejo", city: "Catanduva", level: "Iniciante", contractType: "CLT", publishedDate: "2026-06-02", description: "Atendimento e venda ao cliente, apresentação de produtos e apoio ao fechamento de vendas.", requirements: ["Ensino médio completo", "Experiência com vendas é um diferencial", "Boa comunicação"], benefits: ["Vale-transporte", "Vale-alimentação", "Desconto em produtos da loja"], skills: ["Vendas", "Atendimento", "Persuasão"], demo: true },
        { id: "magazine-luiza-3", title: "Auxiliar de Estoque", company: "Magazine Luiza", logo: null, location: "Catanduva, SP", modality: "Presencial", type: "Logística", city: "Catanduva", level: "Iniciante", contractType: "CLT", publishedDate: "2026-06-09", description: "Organização, conferência e controle de mercadorias no estoque, apoio ao recebimento e expedição.", requirements: ["Ensino médio completo", "Disposição para atividades físicas", "Organização"], benefits: ["Vale-transporte", "Vale-alimentação", "Desconto em produtos da loja"], skills: ["Organização", "Controle de estoque"], demo: true },
        { id: "americanas-1", title: "Assistente de Loja", company: "Americanas", logo: null, location: "Catanduva, SP", modality: "Presencial", type: "Varejo", city: "Catanduva", level: "Iniciante", contractType: "CLT", publishedDate: "2026-06-16", description: "Apoio ao atendimento ao cliente, organização da loja e reposição de produtos no ponto de venda.", requirements: ["Ensino médio completo", "Boa comunicação", "Gosto por atendimento ao público"], benefits: ["Vale-transporte", "Vale-alimentação", "Desconto em produtos da loja"], skills: ["Atendimento", "Vendas", "Organização"], demo: true },
        { id: "americanas-2", title: "Operador de Caixa", company: "Americanas", logo: null, location: "Catanduva, SP", modality: "Presencial", type: "Varejo", city: "Catanduva", level: "Iniciante", contractType: "CLT", publishedDate: "2026-06-23", description: "Atendimento no caixa, registro de vendas e conferência de valores ao final do turno.", requirements: ["Ensino médio completo", "Atenção e agilidade", "Boa comunicação"], benefits: ["Vale-transporte", "Vale-alimentação", "Desconto em produtos da loja"], skills: ["Atendimento", "Agilidade", "Organização"], demo: true },
        { id: "americanas-3", title: "Auxiliar de Estoque", company: "Americanas", logo: null, location: "Catanduva, SP", modality: "Presencial", type: "Logística", city: "Catanduva", level: "Iniciante", contractType: "CLT", publishedDate: "2026-06-30", description: "Organização, conferência e controle de mercadorias no estoque, apoio ao recebimento e expedição.", requirements: ["Ensino médio completo", "Disposição para atividades físicas", "Organização"], benefits: ["Vale-transporte", "Vale-alimentação", "Desconto em produtos da loja"], skills: ["Organização", "Controle de estoque"], demo: true },
        { id: "iquegami-supermercados-1", title: "Operador de Caixa", company: "Iquegami Supermercados", logo: null, location: "Catanduva, SP", modality: "Presencial", type: "Varejo", city: "Catanduva", level: "Iniciante", contractType: "CLT", publishedDate: "2026-07-07", description: "Atendimento no caixa, registro de vendas e conferência de valores ao final do turno.", requirements: ["Ensino médio completo", "Atenção e agilidade", "Boa comunicação"], benefits: ["Vale-transporte", "Vale-alimentação", "Desconto em produtos da loja"], skills: ["Atendimento", "Agilidade", "Organização"], demo: true },
        { id: "iquegami-supermercados-2", title: "Repositor(a)", company: "Iquegami Supermercados", logo: null, location: "Catanduva, SP", modality: "Presencial", type: "Varejo", city: "Catanduva", level: "Iniciante", contractType: "CLT", publishedDate: "2026-07-14", description: "Reposição e organização de produtos nas gôndolas, controle de validade e apoio à equipe de loja.", requirements: ["Ensino fundamental ou médio", "Disposição física", "Organização"], benefits: ["Vale-transporte", "Vale-alimentação", "Desconto em produtos da loja"], skills: ["Organização", "Agilidade"], demo: true },
        { id: "iquegami-supermercados-3", title: "Auxiliar de Estoque", company: "Iquegami Supermercados", logo: null, location: "Catanduva, SP", modality: "Presencial", type: "Logística", city: "Catanduva", level: "Iniciante", contractType: "CLT", publishedDate: "2026-07-21", description: "Organização, conferência e controle de mercadorias no estoque, apoio ao recebimento e expedição.", requirements: ["Ensino médio completo", "Disposição para atividades físicas", "Organização"], benefits: ["Vale-transporte", "Vale-alimentação", "Desconto em produtos da loja"], skills: ["Organização", "Controle de estoque"], demo: true },
        { id: "super-muffato-catanduva-1", title: "Operador de Caixa", company: "Super Muffato Catanduva", logo: null, location: "Catanduva, SP", modality: "Presencial", type: "Varejo", city: "Catanduva", level: "Iniciante", contractType: "CLT", publishedDate: "2026-07-28", description: "Atendimento no caixa, registro de vendas e conferência de valores ao final do turno.", requirements: ["Ensino médio completo", "Atenção e agilidade", "Boa comunicação"], benefits: ["Vale-transporte", "Vale-alimentação", "Desconto em produtos da loja"], skills: ["Atendimento", "Agilidade", "Organização"], demo: true },
        { id: "super-muffato-catanduva-2", title: "Repositor(a)", company: "Super Muffato Catanduva", logo: null, location: "Catanduva, SP", modality: "Presencial", type: "Varejo", city: "Catanduva", level: "Iniciante", contractType: "CLT", publishedDate: "2026-08-04", description: "Reposição e organização de produtos nas gôndolas, controle de validade e apoio à equipe de loja.", requirements: ["Ensino fundamental ou médio", "Disposição física", "Organização"], benefits: ["Vale-transporte", "Vale-alimentação", "Desconto em produtos da loja"], skills: ["Organização", "Agilidade"], demo: true },
        { id: "super-muffato-catanduva-3", title: "Auxiliar de Estoque", company: "Super Muffato Catanduva", logo: null, location: "Catanduva, SP", modality: "Presencial", type: "Logística", city: "Catanduva", level: "Iniciante", contractType: "CLT", publishedDate: "2026-08-11", description: "Organização, conferência e controle de mercadorias no estoque, apoio ao recebimento e expedição.", requirements: ["Ensino médio completo", "Disposição para atividades físicas", "Organização"], benefits: ["Vale-transporte", "Vale-alimentação", "Desconto em produtos da loja"], skills: ["Organização", "Controle de estoque"], demo: true },
        { id: "grupo-moreschi-supermercados-1", title: "Operador de Caixa", company: "Grupo Moreschi Supermercados", logo: null, location: "Catanduva, SP", modality: "Presencial", type: "Varejo", city: "Catanduva", level: "Iniciante", contractType: "CLT", publishedDate: "2026-08-18", description: "Atendimento no caixa, registro de vendas e conferência de valores ao final do turno.", requirements: ["Ensino médio completo", "Atenção e agilidade", "Boa comunicação"], benefits: ["Vale-transporte", "Vale-alimentação", "Desconto em produtos da loja"], skills: ["Atendimento", "Agilidade", "Organização"], demo: true },
        { id: "grupo-moreschi-supermercados-2", title: "Repositor(a)", company: "Grupo Moreschi Supermercados", logo: null, location: "Catanduva, SP", modality: "Presencial", type: "Varejo", city: "Catanduva", level: "Iniciante", contractType: "CLT", publishedDate: "2026-06-02", description: "Reposição e organização de produtos nas gôndolas, controle de validade e apoio à equipe de loja.", requirements: ["Ensino fundamental ou médio", "Disposição física", "Organização"], benefits: ["Vale-transporte", "Vale-alimentação", "Desconto em produtos da loja"], skills: ["Organização", "Agilidade"], demo: true },
        { id: "grupo-moreschi-supermercados-3", title: "Auxiliar de Estoque", company: "Grupo Moreschi Supermercados", logo: null, location: "Catanduva, SP", modality: "Presencial", type: "Logística", city: "Catanduva", level: "Iniciante", contractType: "CLT", publishedDate: "2026-06-09", description: "Organização, conferência e controle de mercadorias no estoque, apoio ao recebimento e expedição.", requirements: ["Ensino médio completo", "Disposição para atividades físicas", "Organização"], benefits: ["Vale-transporte", "Vale-alimentação", "Desconto em produtos da loja"], skills: ["Organização", "Controle de estoque"], demo: true },
        { id: "supermercados-antunes-1", title: "Operador de Caixa", company: "Supermercados Antunes", logo: null, location: "Catanduva, SP", modality: "Presencial", type: "Varejo", city: "Catanduva", level: "Iniciante", contractType: "CLT", publishedDate: "2026-06-16", description: "Atendimento no caixa, registro de vendas e conferência de valores ao final do turno.", requirements: ["Ensino médio completo", "Atenção e agilidade", "Boa comunicação"], benefits: ["Vale-transporte", "Vale-alimentação", "Desconto em produtos da loja"], skills: ["Atendimento", "Agilidade", "Organização"], demo: true },
        { id: "supermercados-antunes-2", title: "Repositor(a)", company: "Supermercados Antunes", logo: null, location: "Catanduva, SP", modality: "Presencial", type: "Varejo", city: "Catanduva", level: "Iniciante", contractType: "CLT", publishedDate: "2026-06-23", description: "Reposição e organização de produtos nas gôndolas, controle de validade e apoio à equipe de loja.", requirements: ["Ensino fundamental ou médio", "Disposição física", "Organização"], benefits: ["Vale-transporte", "Vale-alimentação", "Desconto em produtos da loja"], skills: ["Organização", "Agilidade"], demo: true },
        { id: "supermercados-antunes-3", title: "Auxiliar de Estoque", company: "Supermercados Antunes", logo: null, location: "Catanduva, SP", modality: "Presencial", type: "Logística", city: "Catanduva", level: "Iniciante", contractType: "CLT", publishedDate: "2026-06-30", description: "Organização, conferência e controle de mercadorias no estoque, apoio ao recebimento e expedição.", requirements: ["Ensino médio completo", "Disposição para atividades físicas", "Organização"], benefits: ["Vale-transporte", "Vale-alimentação", "Desconto em produtos da loja"], skills: ["Organização", "Controle de estoque"], demo: true },
        { id: "rede-de-supermercados-primo-1", title: "Operador de Caixa", company: "Rede de Supermercados Primo", logo: null, location: "Catanduva, SP", modality: "Presencial", type: "Varejo", city: "Catanduva", level: "Iniciante", contractType: "CLT", publishedDate: "2026-07-07", description: "Atendimento no caixa, registro de vendas e conferência de valores ao final do turno.", requirements: ["Ensino médio completo", "Atenção e agilidade", "Boa comunicação"], benefits: ["Vale-transporte", "Vale-alimentação", "Desconto em produtos da loja"], skills: ["Atendimento", "Agilidade", "Organização"], demo: true },
        { id: "rede-de-supermercados-primo-2", title: "Repositor(a)", company: "Rede de Supermercados Primo", logo: null, location: "Catanduva, SP", modality: "Presencial", type: "Varejo", city: "Catanduva", level: "Iniciante", contractType: "CLT", publishedDate: "2026-07-14", description: "Reposição e organização de produtos nas gôndolas, controle de validade e apoio à equipe de loja.", requirements: ["Ensino fundamental ou médio", "Disposição física", "Organização"], benefits: ["Vale-transporte", "Vale-alimentação", "Desconto em produtos da loja"], skills: ["Organização", "Agilidade"], demo: true },
        { id: "rede-de-supermercados-primo-3", title: "Auxiliar de Estoque", company: "Rede de Supermercados Primo", logo: null, location: "Catanduva, SP", modality: "Presencial", type: "Logística", city: "Catanduva", level: "Iniciante", contractType: "CLT", publishedDate: "2026-07-21", description: "Organização, conferência e controle de mercadorias no estoque, apoio ao recebimento e expedição.", requirements: ["Ensino médio completo", "Disposição para atividades físicas", "Organização"], benefits: ["Vale-transporte", "Vale-alimentação", "Desconto em produtos da loja"], skills: ["Organização", "Controle de estoque"], demo: true },
        { id: "rede-super-moreschi-1", title: "Operador de Caixa", company: "Rede Super Moreschi", logo: null, location: "Catanduva, SP", modality: "Presencial", type: "Varejo", city: "Catanduva", level: "Iniciante", contractType: "CLT", publishedDate: "2026-07-28", description: "Atendimento no caixa, registro de vendas e conferência de valores ao final do turno.", requirements: ["Ensino médio completo", "Atenção e agilidade", "Boa comunicação"], benefits: ["Vale-transporte", "Vale-alimentação", "Desconto em produtos da loja"], skills: ["Atendimento", "Agilidade", "Organização"], demo: true },
        { id: "rede-super-moreschi-2", title: "Repositor(a)", company: "Rede Super Moreschi", logo: null, location: "Catanduva, SP", modality: "Presencial", type: "Varejo", city: "Catanduva", level: "Iniciante", contractType: "CLT", publishedDate: "2026-08-04", description: "Reposição e organização de produtos nas gôndolas, controle de validade e apoio à equipe de loja.", requirements: ["Ensino fundamental ou médio", "Disposição física", "Organização"], benefits: ["Vale-transporte", "Vale-alimentação", "Desconto em produtos da loja"], skills: ["Organização", "Agilidade"], demo: true },
        { id: "rede-super-moreschi-3", title: "Auxiliar de Estoque", company: "Rede Super Moreschi", logo: null, location: "Catanduva, SP", modality: "Presencial", type: "Logística", city: "Catanduva", level: "Iniciante", contractType: "CLT", publishedDate: "2026-08-11", description: "Organização, conferência e controle de mercadorias no estoque, apoio ao recebimento e expedição.", requirements: ["Ensino médio completo", "Disposição para atividades físicas", "Organização"], benefits: ["Vale-transporte", "Vale-alimentação", "Desconto em produtos da loja"], skills: ["Organização", "Controle de estoque"], demo: true },
        { id: "ta-no-tacho-1", title: "Atendente", company: "Ta No Tacho", logo: null, location: "Catanduva, SP", modality: "Presencial", type: "Alimentação", city: "Catanduva", level: "Iniciante", contractType: "CLT", publishedDate: "2026-08-18", description: "Atendimento ao cliente no salão e/ou balcão, anotação de pedidos e apoio à operação do estabelecimento.", requirements: ["Ensino médio completo ou cursando", "Boa comunicação", "Simpatia no atendimento"], benefits: ["Vale-transporte", "Refeição no local", "Ambiente de trabalho colaborativo"], skills: ["Atendimento", "Comunicação"], demo: true },
        { id: "ta-no-tacho-2", title: "Auxiliar de Cozinha", company: "Ta No Tacho", logo: null, location: "Catanduva, SP", modality: "Presencial", type: "Alimentação", city: "Catanduva", level: "Iniciante", contractType: "CLT", publishedDate: "2026-06-02", description: "Apoio ao preparo de pratos, organização da cozinha e cumprimento das normas de higiene alimentar.", requirements: ["Experiência em cozinha é um diferencial", "Noções de higiene alimentar", "Disposição para trabalho em equipe"], benefits: ["Vale-transporte", "Refeição no local", "Ambiente de trabalho colaborativo"], skills: ["Organização", "Higiene alimentar", "Trabalho em equipe"], demo: true },
        { id: "ta-no-tacho-3", title: "Garçom/Garçonete", company: "Ta No Tacho", logo: null, location: "Catanduva, SP", modality: "Presencial", type: "Alimentação", city: "Catanduva", level: "Iniciante", contractType: "CLT", publishedDate: "2026-06-09", description: "Atendimento às mesas, anotação de pedidos e apoio ao bom funcionamento do salão.", requirements: ["Ensino médio", "Boa comunicação", "Simpatia e agilidade no atendimento"], benefits: ["Vale-transporte", "Refeição no local", "Ambiente de trabalho colaborativo"], skills: ["Atendimento", "Agilidade", "Comunicação"], demo: true },
        { id: "jeitinho-caseiro-e-marmitex-1", title: "Atendente", company: "Jeitinho Caseiro e Marmitex", logo: null, location: "Catanduva, SP", modality: "Presencial", type: "Alimentação", city: "Catanduva", level: "Iniciante", contractType: "CLT", publishedDate: "2026-06-16", description: "Atendimento ao cliente no salão e/ou balcão, anotação de pedidos e apoio à operação do estabelecimento.", requirements: ["Ensino médio completo ou cursando", "Boa comunicação", "Simpatia no atendimento"], benefits: ["Vale-transporte", "Refeição no local", "Ambiente de trabalho colaborativo"], skills: ["Atendimento", "Comunicação"], demo: true },
        { id: "jeitinho-caseiro-e-marmitex-2", title: "Auxiliar de Cozinha", company: "Jeitinho Caseiro e Marmitex", logo: null, location: "Catanduva, SP", modality: "Presencial", type: "Alimentação", city: "Catanduva", level: "Iniciante", contractType: "CLT", publishedDate: "2026-06-23", description: "Apoio ao preparo de pratos, organização da cozinha e cumprimento das normas de higiene alimentar.", requirements: ["Experiência em cozinha é um diferencial", "Noções de higiene alimentar", "Disposição para trabalho em equipe"], benefits: ["Vale-transporte", "Refeição no local", "Ambiente de trabalho colaborativo"], skills: ["Organização", "Higiene alimentar", "Trabalho em equipe"], demo: true },
        { id: "jeitinho-caseiro-e-marmitex-3", title: "Garçom/Garçonete", company: "Jeitinho Caseiro e Marmitex", logo: null, location: "Catanduva, SP", modality: "Presencial", type: "Alimentação", city: "Catanduva", level: "Iniciante", contractType: "CLT", publishedDate: "2026-06-30", description: "Atendimento às mesas, anotação de pedidos e apoio ao bom funcionamento do salão.", requirements: ["Ensino médio", "Boa comunicação", "Simpatia e agilidade no atendimento"], benefits: ["Vale-transporte", "Refeição no local", "Ambiente de trabalho colaborativo"], skills: ["Atendimento", "Agilidade", "Comunicação"], demo: true },
        { id: "restaurante-la-casa-1", title: "Atendente", company: "Restaurante La Casa", logo: null, location: "Catanduva, SP", modality: "Presencial", type: "Alimentação", city: "Catanduva", level: "Iniciante", contractType: "CLT", publishedDate: "2026-07-07", description: "Atendimento ao cliente no salão e/ou balcão, anotação de pedidos e apoio à operação do estabelecimento.", requirements: ["Ensino médio completo ou cursando", "Boa comunicação", "Simpatia no atendimento"], benefits: ["Vale-transporte", "Refeição no local", "Ambiente de trabalho colaborativo"], skills: ["Atendimento", "Comunicação"], demo: true },
        { id: "restaurante-la-casa-2", title: "Auxiliar de Cozinha", company: "Restaurante La Casa", logo: null, location: "Catanduva, SP", modality: "Presencial", type: "Alimentação", city: "Catanduva", level: "Iniciante", contractType: "CLT", publishedDate: "2026-07-14", description: "Apoio ao preparo de pratos, organização da cozinha e cumprimento das normas de higiene alimentar.", requirements: ["Experiência em cozinha é um diferencial", "Noções de higiene alimentar", "Disposição para trabalho em equipe"], benefits: ["Vale-transporte", "Refeição no local", "Ambiente de trabalho colaborativo"], skills: ["Organização", "Higiene alimentar", "Trabalho em equipe"], demo: true },
        { id: "restaurante-la-casa-3", title: "Garçom/Garçonete", company: "Restaurante La Casa", logo: null, location: "Catanduva, SP", modality: "Presencial", type: "Alimentação", city: "Catanduva", level: "Iniciante", contractType: "CLT", publishedDate: "2026-07-21", description: "Atendimento às mesas, anotação de pedidos e apoio ao bom funcionamento do salão.", requirements: ["Ensino médio", "Boa comunicação", "Simpatia e agilidade no atendimento"], benefits: ["Vale-transporte", "Refeição no local", "Ambiente de trabalho colaborativo"], skills: ["Atendimento", "Agilidade", "Comunicação"], demo: true },
        { id: "tio-pepe-restaurante-e-chopperia-1", title: "Atendente", company: "Tio Pepe Restaurante e Chopperia", logo: null, location: "Catanduva, SP", modality: "Presencial", type: "Alimentação", city: "Catanduva", level: "Iniciante", contractType: "CLT", publishedDate: "2026-07-28", description: "Atendimento ao cliente no salão e/ou balcão, anotação de pedidos e apoio à operação do estabelecimento.", requirements: ["Ensino médio completo ou cursando", "Boa comunicação", "Simpatia no atendimento"], benefits: ["Vale-transporte", "Refeição no local", "Ambiente de trabalho colaborativo"], skills: ["Atendimento", "Comunicação"], demo: true },
        { id: "tio-pepe-restaurante-e-chopperia-2", title: "Auxiliar de Cozinha", company: "Tio Pepe Restaurante e Chopperia", logo: null, location: "Catanduva, SP", modality: "Presencial", type: "Alimentação", city: "Catanduva", level: "Iniciante", contractType: "CLT", publishedDate: "2026-08-04", description: "Apoio ao preparo de pratos, organização da cozinha e cumprimento das normas de higiene alimentar.", requirements: ["Experiência em cozinha é um diferencial", "Noções de higiene alimentar", "Disposição para trabalho em equipe"], benefits: ["Vale-transporte", "Refeição no local", "Ambiente de trabalho colaborativo"], skills: ["Organização", "Higiene alimentar", "Trabalho em equipe"], demo: true },
        { id: "tio-pepe-restaurante-e-chopperia-3", title: "Garçom/Garçonete", company: "Tio Pepe Restaurante e Chopperia", logo: null, location: "Catanduva, SP", modality: "Presencial", type: "Alimentação", city: "Catanduva", level: "Iniciante", contractType: "CLT", publishedDate: "2026-08-11", description: "Atendimento às mesas, anotação de pedidos e apoio ao bom funcionamento do salão.", requirements: ["Ensino médio", "Boa comunicação", "Simpatia e agilidade no atendimento"], benefits: ["Vale-transporte", "Refeição no local", "Ambiente de trabalho colaborativo"], skills: ["Atendimento", "Agilidade", "Comunicação"], demo: true },
        { id: "terraco-da-minas-1", title: "Atendente", company: "Terraço da Minas", logo: null, location: "Catanduva, SP", modality: "Presencial", type: "Alimentação", city: "Catanduva", level: "Iniciante", contractType: "CLT", publishedDate: "2026-08-18", description: "Atendimento ao cliente no salão e/ou balcão, anotação de pedidos e apoio à operação do estabelecimento.", requirements: ["Ensino médio completo ou cursando", "Boa comunicação", "Simpatia no atendimento"], benefits: ["Vale-transporte", "Refeição no local", "Ambiente de trabalho colaborativo"], skills: ["Atendimento", "Comunicação"], demo: true },
        { id: "terraco-da-minas-2", title: "Auxiliar de Cozinha", company: "Terraço da Minas", logo: null, location: "Catanduva, SP", modality: "Presencial", type: "Alimentação", city: "Catanduva", level: "Iniciante", contractType: "CLT", publishedDate: "2026-06-02", description: "Apoio ao preparo de pratos, organização da cozinha e cumprimento das normas de higiene alimentar.", requirements: ["Experiência em cozinha é um diferencial", "Noções de higiene alimentar", "Disposição para trabalho em equipe"], benefits: ["Vale-transporte", "Refeição no local", "Ambiente de trabalho colaborativo"], skills: ["Organização", "Higiene alimentar", "Trabalho em equipe"], demo: true },
        { id: "terraco-da-minas-3", title: "Garçom/Garçonete", company: "Terraço da Minas", logo: null, location: "Catanduva, SP", modality: "Presencial", type: "Alimentação", city: "Catanduva", level: "Iniciante", contractType: "CLT", publishedDate: "2026-06-09", description: "Atendimento às mesas, anotação de pedidos e apoio ao bom funcionamento do salão.", requirements: ["Ensino médio", "Boa comunicação", "Simpatia e agilidade no atendimento"], benefits: ["Vale-transporte", "Refeição no local", "Ambiente de trabalho colaborativo"], skills: ["Atendimento", "Agilidade", "Comunicação"], demo: true },
    ];

    // ============================================================
    // ROTAÇÃO DE "VAGAS EM DESTAQUE"
    // As vagas demonstrativas são divididas em grupos e o grupo
    // exibido no carrossel da Home troca automaticamente a cada
    // FEATURED_ROTATION_DAYS dias. A troca é calculada comparando
    // a data/hora atual com o timestamp salvo no localStorage da
    // última rotação — não depende de a página ficar aberta nem
    // de setInterval de longo prazo, então funciona corretamente
    // mesmo se o usuário fechar e reabrir o navegador depois.
    // ============================================================
    const FEATURED_GROUP_SIZE = 8;
    const FEATURED_ROTATION_DAYS = 4;
    const FEATURED_ROTATION_PERIOD_MS = FEATURED_ROTATION_DAYS * 24 * 60 * 60 * 1000;
    const FEATURED_ROTATION_KEY = 'orbis_vagas_rotation';

    function getFeaturedRotationState() {
        const totalGroups = Math.max(1, Math.ceil(jobListings.length / FEATURED_GROUP_SIZE));
        const now = Date.now();

        let state = null;
        try {
            state = JSON.parse(localStorage.getItem(FEATURED_ROTATION_KEY) || 'null');
        } catch (error) {
            state = null;
        }

        if (!state || typeof state.startTimestamp !== 'number' || typeof state.groupIndex !== 'number') {
            state = { startTimestamp: now, groupIndex: 0 };
            localStorage.setItem(FEATURED_ROTATION_KEY, JSON.stringify(state));
            return state;
        }

        // Quantos períodos completos de N dias já se passaram desde a última rotação salva.
        const elapsed = now - state.startTimestamp;
        const periodsElapsed = Math.floor(elapsed / FEATURED_ROTATION_PERIOD_MS);

        if (periodsElapsed > 0) {
            state = {
                // Avança a âncora em blocos inteiros de N dias (não usa "now" diretamente,
                // para não acumular desvio de horário a cada checagem).
                startTimestamp: state.startTimestamp + (periodsElapsed * FEATURED_ROTATION_PERIOD_MS),
                groupIndex: (state.groupIndex + periodsElapsed) % totalGroups
            };
            localStorage.setItem(FEATURED_ROTATION_KEY, JSON.stringify(state));
        }

        return state;
    }

    function getFeaturedJobsGroup() {
        const totalGroups = Math.max(1, Math.ceil(jobListings.length / FEATURED_GROUP_SIZE));
        const state = getFeaturedRotationState();
        const groupIndex = ((state.groupIndex % totalGroups) + totalGroups) % totalGroups;
        const start = groupIndex * FEATURED_GROUP_SIZE;
        const group = jobListings.slice(start, start + FEATURED_GROUP_SIZE);
        return group.length ? group : jobListings.slice(0, FEATURED_GROUP_SIZE);
    }

    function buildFeaturedSlideHTML(job) {
        const initials = (job.company.match(/[A-Za-zÀ-ÿ]+/g) || ['?']).map(word => word[0]).join('').slice(0, 2).toUpperCase();
        const logoHtml = job.logo
            ? `<img src="${job.logo}" alt="${job.company}" onerror="this.style.display='none'; this.nextElementSibling.style.display='flex';"><span class="company-logo-fallback" style="display:none;">${initials}</span>`
            : `<span class="company-logo-fallback">${initials}</span>`;

        return `
            <div class="orbis-slide">
                <div class="card-top">
                    <div class="company-logo-badge">${logoHtml}</div>
                    <div class="company-brand">
                        <span class="company-name">${job.company}</span>
                        <span class="company-location">
                            <svg width="11" height="11" fill="currentColor" viewBox="0 0 16 16" aria-hidden="true"><path d="M8 16s6-5.686 6-10A6 6 0 0 0 2 6c0 4.314 6 10 6 10zm0-7a3 3 0 1 1 0-6 3 3 0 0 1 0 6z"/></svg>
                            ${job.city || job.location}
                        </span>
                    </div>
                </div>
                <div class="card-content">
                    <h3 class="slide-job-title">${job.title}</h3>
                    <p class="slide-desc">${job.description}</p>
                    <div class="slide-tags">
                        <span class="stag stag-green">
                            <svg width="12" height="12" fill="currentColor" viewBox="0 0 16 16"><path d="M4 2.5a.5.5 0 0 1 .5-.5h7a.5.5 0 0 1 .5.5v11a.5.5 0 0 1-.5.5h-7a.5.5 0 0 1-.5-.5v-11Zm1 .5v10h6V3H5Z"/><path d="M6 4.5h1v1H6v-1Zm2 0h1v1H8v-1Zm-2 2h1v1H6v-1Zm2 0h1v1H8v-1Zm-2 2h1v1H6v-1Zm2 0h1v1H8v-1Zm-2 2h1v1H6v-1Zm2 0h1v1H8v-1Z"/></svg>
                            ${job.modality}
                        </span>
                        <span class="stag stag-blue">
                            <svg width="12" height="12" fill="currentColor" viewBox="0 0 16 16"><path d="M4.5 9.5a.5.5 0 0 1 .5-.5h6a.5.5 0 0 1 0 1H5a.5.5 0 0 1-.5-.5zM4 11.5a.5.5 0 0 1 .5-.5h7a.5.5 0 0 1 0 1h-7a.5.5 0 0 1-.5-.5z"/><path d="M8 1a2 2 0 0 1 2 2v1h1.5A1.5 1.5 0 0 1 13 5.5v7a1.5 1.5 0 0 1-1.5 1.5h-7A1.5 1.5 0 0 1 3 12.5v-7A1.5 1.5 0 0 1 4.5 4H6V3a2 2 0 0 1 2-2zm0 1a1 1 0 0 0-1 1v1h2V3a1 1 0 0 0-1-1zM4.5 5a.5.5 0 0 0-.5.5v7a.5.5 0 0 0 .5.5h7a.5.5 0 0 0 .5-.5v-7a.5.5 0 0 0-.5-.5h-7z"/></svg>
                            ${job.contractType || 'CLT'}
                        </span>
                        <span class="stag stag-neutral">
                            <svg width="12" height="12" fill="currentColor" viewBox="0 0 16 16"><path d="M8 8a3 3 0 1 0 0-6 3 3 0 0 0 0 6M6 7a2 2 0 1 1 4 0 2 2 0 0 1-4 0m2 3c-4 0-6 3-6 4s2 1 6 1 6 0 6-1-2-4-6-4"/></svg>
                            ${job.level}
                        </span>
                    </div>
                </div>
                <a href="vaga-detalhe.html?id=${job.id}" class="slide-cta-btn">
                    <span>Ver oportunidade</span>
                    <svg width="14" height="14" fill="currentColor" viewBox="0 0 16 16"><path fill-rule="evenodd" d="M1 8a.5.5 0 0 1 .5-.5h11.793l-3.147-3.146a.5.5 0 0 1 .708-.708l4 4a.5.5 0 0 1 0 .708l-4 4a.5.5 0 0 1-.708-.708L13.293 8.5H1.5A.5.5 0 0 1 1 8z"/></svg>
                </a>
            </div>
        `;
    }

    function renderFeaturedCarousel() {
        const track = document.getElementById('orbisTrack');
        if (!track) return;
        const group = getFeaturedJobsGroup();
        track.innerHTML = group.map(buildFeaturedSlideHTML).join('');
    }

    function addActionNotification(title, desc, type = 'info') {
        notifications.unshift({ id: Date.now(), title, desc, time: 'Agora', read: false, type });
        notifications = notifications.slice(0, 10);
        saveNotifications();
        renderNotifications();
    }

    function getStoredApplications() {
        try {
            return JSON.parse(localStorage.getItem('orbis_applications') || '[]');
        } catch (error) {
            console.warn('Erro ao ler candidaturas:', error);
            return [];
        }
    }

    function saveApplications(applications) {
        localStorage.setItem('orbis_applications', JSON.stringify(applications));
    }

    function createApplication(jobId) {
        const userData = getStoredUserData();
        if (!userData) return null;
        const job = jobListings.find(item => item.id === jobId);
        if (!job) return null;

        const applications = getStoredApplications();
        const existing = applications.find(app => app.userEmail === userData.email && app.jobId === jobId);
        if (existing) return existing;

        const newApp = {
            id: `app-${Date.now()}`,
            jobId,
            userEmail: userData.email,
            title: job.title,
            company: job.company,
            location: job.location,
            modality: job.modality,
            date: new Date().toLocaleDateString('pt-BR'),
            status: 'sent'
        };
        applications.unshift(newApp);
        saveApplications(applications);
        addActionNotification('Candidatura enviada', `Sua inscrição para ${job.title} foi registrada.`, 'success');
        return newApp;
    }

    function findUserByCredentials(email, password) {
        const normalizedEmail = normalizeEmail(email);
        const normalizedPassword = normalizeText(password);

        const directUser = getStoredUserData();
        if (directUser && normalizeEmail(directUser.email) === normalizedEmail && normalizeText(directUser.senha) === normalizedPassword) {
            return directUser;
        }

        const savedUsers = localStorage.getItem('orbis_users');
        if (!savedUsers) return null;

        try {
            const parsedUsers = JSON.parse(savedUsers);
            if (!Array.isArray(parsedUsers)) return null;

            return parsedUsers.find((user) => normalizeEmail(user.email) === normalizedEmail && normalizeText(user.senha) === normalizedPassword) || null;
        } catch (error) {
            console.warn('Não foi possível validar a lista de usuários:', error);
            return null;
        }
    }
    
    // Validador de e-mail compartilhado (usado no Cadastro, Login e recuperação de senha)
    function isValidEmail(val) {
        return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test((val || '').trim());
    }

    // --- Lógica Avançada da Página de Cadastro ---
    if (formPage) {
        const cadNome = document.getElementById('cadNome');
        const cadEmail = document.getElementById('cadEmail');
        const cadTelefone = document.getElementById('cadTelefone');
        const cadSenha = document.getElementById('cadSenha');
        const cadConfirma = document.getElementById('cadConfirmaSenha');
        const cadTermos = document.getElementById('cadTermos');
        const btnSubmitCadastro = document.getElementById('btnSubmitCadastro');

        const groupNome = document.getElementById('groupCadNome');
        const groupEmail = document.getElementById('groupCadEmail');
        const groupTelefone = document.getElementById('groupCadTelefone');
        const groupSenha = document.getElementById('groupCadSenha');
        const groupConfirma = document.getElementById('groupCadConfirmaSenha');
        const groupTermos = document.getElementById('groupCadTermos');

        const reqLength = document.getElementById('reqLength');
        const reqUpper = document.getElementById('reqUpper');
        const reqNumber = document.getElementById('reqNumber');

        const seg1 = document.getElementById('seg1');
        const seg2 = document.getElementById('seg2');
        const seg3 = document.getElementById('seg3');
        const pwdStrengthText = document.getElementById('pwdStrengthText');

        // Estado de "tocado" para validação mais amigável
        const dirtyState = {
            nome: false,
            email: false,
            telefone: false,
            senha: false,
            confirma: false,
            termos: false
        };

        // Máscara inteligente para Telefone Brasileiro: (XX) XXXXX-XXXX ou (XX) XXXX-XXXX
        function formatBRPhone(value) {
            const digits = (value || '').replace(/\D/g, '').slice(0, 11);
            if (!digits.length) return '';
            if (digits.length <= 2) return `(${digits}`;
            if (digits.length <= 6) return `(${digits.slice(0, 2)}) ${digits.slice(2)}`;
            if (digits.length <= 10) return `(${digits.slice(0, 2)}) ${digits.slice(2, 6)}-${digits.slice(6)}`;
            return `(${digits.slice(0, 2)}) ${digits.slice(2, 7)}-${digits.slice(7, 11)}`;
        }

        if (cadTelefone) {
            cadTelefone.addEventListener('input', (e) => {
                const cursorPosition = e.target.selectionStart;
                const prevLength = e.target.value.length;
                e.target.value = formatBRPhone(e.target.value);
                dirtyState.telefone = true;
                validateField('telefone');
                checkFormValidity();
            });
        }

        // Funções de Validação de Campos
        function isValidNome(val) {
            return (val || '').trim().length >= 3;
        }

        function isValidTelefone(val) {
            const digits = (val || '').replace(/\D/g, '');
            return digits.length >= 10 && digits.length <= 11;
        }

        function checkPasswordRules(val) {
            const str = val || '';
            const hasLength = str.length >= 8;
            const hasUpper = /[A-Z]/.test(str);
            const hasNumber = /[0-9]/.test(str);

            return {
                hasLength,
                hasUpper,
                hasNumber,
                isValid: hasLength && hasUpper && hasNumber
            };
        }

        function isValidConfirma(val, passwordVal) {
            return Boolean(val) && val === passwordVal;
        }

        function updateFieldUI(groupElement, isValid, isDirty) {
            if (!groupElement) return;
            if (!isDirty) {
                groupElement.classList.remove('is-valid', 'is-invalid');
                return;
            }
            if (isValid) {
                groupElement.classList.remove('is-invalid');
                groupElement.classList.add('is-valid');
            } else {
                groupElement.classList.remove('is-valid');
                groupElement.classList.add('is-invalid');
            }
        }

        function updatePasswordUI(val) {
            const rules = checkPasswordRules(val);

            // Atualiza o checklist de requisitos (o ícone é resolvido via CSS a partir da classe "met")
            if (reqLength) reqLength.classList.toggle('met', rules.hasLength);
            if (reqUpper) reqUpper.classList.toggle('met', rules.hasUpper);
            if (reqNumber) reqNumber.classList.toggle('met', rules.hasNumber);

            // Calcula a força da senha
            let score = 0;
            if (rules.hasLength) score++;
            if (rules.hasUpper) score++;
            if (rules.hasNumber) score++;
            if (val && /[^a-zA-Z0-9]/.test(val)) score++;

            if (seg1 && seg2 && seg3 && pwdStrengthText) {
                seg1.className = 'cadastro-strength-seg';
                seg2.className = 'cadastro-strength-seg';
                seg3.className = 'cadastro-strength-seg';

                if (!val || val.length === 0) {
                    pwdStrengthText.textContent = 'Não informada';
                    pwdStrengthText.style.color = '#94a3b8';
                } else if (score <= 1) {
                    seg1.classList.add('weak');
                    pwdStrengthText.textContent = 'Fraca';
                    pwdStrengthText.style.color = '#ef4444';
                } else if (score === 2) {
                    seg1.classList.add('medium');
                    seg2.classList.add('medium');
                    pwdStrengthText.textContent = 'Média';
                    pwdStrengthText.style.color = '#f59e0b';
                } else {
                    seg1.classList.add('strong');
                    seg2.classList.add('strong');
                    seg3.classList.add('strong');
                    pwdStrengthText.textContent = 'Forte';
                    pwdStrengthText.style.color = '#10b981';
                }
            }

            return rules.isValid;
        }

        function validateField(fieldName) {
            switch (fieldName) {
                case 'nome':
                    if (cadNome) {
                        const valid = isValidNome(cadNome.value);
                        updateFieldUI(groupNome, valid, dirtyState.nome);
                        return valid;
                    }
                    return true;
                case 'email':
                    if (cadEmail) {
                        const valid = isValidEmail(cadEmail.value);
                        updateFieldUI(groupEmail, valid, dirtyState.email);
                        return valid;
                    }
                    return true;
                case 'telefone':
                    if (cadTelefone) {
                        const valid = isValidTelefone(cadTelefone.value);
                        updateFieldUI(groupTelefone, valid, dirtyState.telefone);
                        return valid;
                    }
                    return true;
                case 'senha':
                    if (cadSenha) {
                        const valid = updatePasswordUI(cadSenha.value);
                        updateFieldUI(groupSenha, valid, dirtyState.senha);
                        if (cadConfirma && dirtyState.confirma) {
                            validateField('confirma');
                        }
                        return valid;
                    }
                    return true;
                case 'confirma':
                    if (cadConfirma && cadSenha) {
                        const valid = isValidConfirma(cadConfirma.value, cadSenha.value);
                        updateFieldUI(groupConfirma, valid, dirtyState.confirma);
                        return valid;
                    }
                    return true;
                case 'termos':
                    if (cadTermos) {
                        const valid = cadTermos.checked;
                        if (groupTermos) {
                            if (dirtyState.termos && !valid) {
                                groupTermos.classList.add('is-invalid');
                            } else {
                                groupTermos.classList.remove('is-invalid');
                            }
                        }
                        return valid;
                    }
                    return true;
            }
            return true;
        }

        function checkFormValidity() {
            const vNome = cadNome ? isValidNome(cadNome.value) : true;
            const vEmail = cadEmail ? isValidEmail(cadEmail.value) : true;
            const vTelefone = cadTelefone ? isValidTelefone(cadTelefone.value) : true;
            const vSenha = cadSenha ? checkPasswordRules(cadSenha.value).isValid : true;
            const vConfirma = (cadConfirma && cadSenha) ? isValidConfirma(cadConfirma.value, cadSenha.value) : true;
            const vTermos = cadTermos ? cadTermos.checked : true;

            const allValid = vNome && vEmail && vTelefone && vSenha && vConfirma && vTermos;

            if (btnSubmitCadastro) {
                btnSubmitCadastro.disabled = !allValid;
            }

            return allValid;
        }

        // Listeners de Input e Blur
        if (cadNome) {
            cadNome.addEventListener('input', () => { dirtyState.nome = true; validateField('nome'); checkFormValidity(); });
            cadNome.addEventListener('blur', () => { dirtyState.nome = true; validateField('nome'); checkFormValidity(); });
        }
        if (cadEmail) {
            cadEmail.addEventListener('input', () => { dirtyState.email = true; validateField('email'); checkFormValidity(); });
            cadEmail.addEventListener('blur', () => { dirtyState.email = true; validateField('email'); checkFormValidity(); });
        }
        if (cadTelefone) {
            cadTelefone.addEventListener('blur', () => { dirtyState.telefone = true; validateField('telefone'); checkFormValidity(); });
        }
        if (cadSenha) {
            cadSenha.addEventListener('input', () => { dirtyState.senha = true; validateField('senha'); checkFormValidity(); });
            cadSenha.addEventListener('blur', () => { dirtyState.senha = true; validateField('senha'); checkFormValidity(); });
        }
        if (cadConfirma) {
            cadConfirma.addEventListener('input', () => { dirtyState.confirma = true; validateField('confirma'); checkFormValidity(); });
            cadConfirma.addEventListener('blur', () => { dirtyState.confirma = true; validateField('confirma'); checkFormValidity(); });
        }
        if (cadTermos) {
            cadTermos.addEventListener('change', () => { dirtyState.termos = true; validateField('termos'); checkFormValidity(); });
        }

        // Mostrar / Ocultar Senha (com ícone dinâmico)
        document.querySelectorAll('.btn-toggle-pwd').forEach(btn => {
            btn.addEventListener('click', function(e) {
                e.preventDefault();
                const targetId = this.getAttribute('data-target');
                const input = document.getElementById(targetId);
                if (!input) return;

                if (input.type === 'password') {
                    input.type = 'text';
                    this.innerHTML = '<svg width="18" height="18" fill="currentColor" viewBox="0 0 16 16"><path d="M10.79 12.912l-1.614-1.615a3.5 3.5 0 0 1-4.474-4.474l-2.06-2.06C.938 6.278 0 8 0 8s3 5.5 8 5.5a7.029 7.029 0 0 0 2.79-.588zM5.21 3.088A7.028 7.028 0 0 1 8 2.5c5 0 8 5.5 8 5.5s-.939 1.721-2.641 3.238l-2.062-2.062a3.5 3.5 0 0 0-4.474-4.474L5.21 3.089z"/><path d="M5.525 7.646a2.5 2.5 0 0 0 2.829 2.829l-2.83-2.829zm4.95.708l-2.829-2.83a2.5 2.5 0 0 1 2.829 2.829zm3.171 6l-12-12 .708-.708 12 12-.708.708z"/></svg>';
                } else {
                    input.type = 'password';
                    this.innerHTML = '<svg width="18" height="18" fill="currentColor" viewBox="0 0 16 16"><path d="M10.5 8a2.5 2.5 0 1 1-5 0 2.5 2.5 0 0 1 5 0z"/><path d="M0 8s3-5.5 8-5.5S16 8 16 8s-3 5.5-8 5.5S0 8 0 8zm8 3.5a3.5 3.5 0 1 0 0-7 3.5 3.5 0 0 0 0 7z"/></svg>';
                }
            });
        });

        // Submissão do Formulário de Cadastro
        formPage.addEventListener('submit', (e) => {
            e.preventDefault();

            // Marca todos como "dirty" para exibir eventuais erros
            Object.keys(dirtyState).forEach(k => { dirtyState[k] = true; });
            validateField('nome');
            validateField('email');
            validateField('telefone');
            validateField('senha');
            validateField('confirma');
            validateField('termos');

            if (!checkFormValidity()) {
                return;
            }

            const nomeVal = cadNome ? cadNome.value.trim() : '';
            const emailVal = cadEmail ? cadEmail.value.trim() : '';
            const telefoneVal = cadTelefone ? cadTelefone.value.trim() : '';
            const senhaVal = cadSenha ? cadSenha.value : '';

            // Estado de Carregamento no Botão
            if (btnSubmitCadastro) {
                btnSubmitCadastro.disabled = true;
                const btnText = btnSubmitCadastro.querySelector('.cadastro-btn-text');
                const spinner = btnSubmitCadastro.querySelector('.cadastro-spinner');
                if (btnText) btnText.textContent = 'Criando sua conta...';
                if (spinner) spinner.classList.remove('hidden');
            }

            // Cria a conta no Supabase quando a integração estiver configurada.
            setTimeout(async () => {
                const userData = {
                    nome: nomeVal,
                    email: emailVal,
                    telefone: telefoneVal,
                    senha: senhaVal,
                    area: 'Desenvolvimento Profissional',
                    foto: null
                };

                if (supabaseClient) {
                    const { error } = await supabaseClient.auth.signUp({
                        email: emailVal,
                        password: senhaVal,
                        options: {
                            data: { nome: nomeVal, telefone: telefoneVal, area: userData.area }
                        }
                    });

                    if (error) {
                        if (btnSubmitCadastro) {
                            btnSubmitCadastro.disabled = false;
                            const btnText = btnSubmitCadastro.querySelector('.cadastro-btn-text');
                            const spinner = btnSubmitCadastro.querySelector('.cadastro-spinner');
                            if (btnText) btnText.textContent = 'CRIAR MINHA CONTA';
                            if (spinner) spinner.classList.add('hidden');
                        }
                        window.alert(error.message);
                        return;
                    }

                    // A senha é enviada apenas ao Supabase e nunca é salva localmente.
                    userData.senha = '';
                }

                saveUserData(userData);
                updateProfileUI();

                // Preencher dados na tela de sucesso
                const successName = document.getElementById('successUserName');
                const successEmail = document.getElementById('successUserEmail');
                const successAvatar = document.getElementById('successUserAvatar');

                if (successName) successName.textContent = userData.nome;
                if (successEmail) successEmail.textContent = userData.email;
                if (successAvatar) successAvatar.textContent = userData.nome.charAt(0).toUpperCase() || 'U';

                // Transição suave para a tela de sucesso
                const authFormContainer = document.getElementById('authFormContainer');
                const authSuccessContainer = document.getElementById('authSuccessContainer');

                if (authFormContainer) authFormContainer.classList.add('hidden');
                if (authSuccessContainer) {
                    authSuccessContainer.classList.remove('hidden');
                    authSuccessContainer.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
                }

                addActionNotification('Conta criada', `Bem-vindo à Orbis, ${userData.nome}!`, 'success');
            }, 600);
        });
    }

    if (loginForm) {
        const loginEmail = document.getElementById('loginEmail');
        const loginPassword = document.getElementById('loginPassword');
        const groupEmail = document.getElementById('groupLoginEmail');
        const groupPassword = document.getElementById('groupLoginPassword');
        const errorEmail = document.getElementById('errorLoginEmail');
        const errorPassword = document.getElementById('errorLoginPassword');
        const loginErrorAlert = document.getElementById('loginErrorAlert');
        const loginErrorText = document.getElementById('loginErrorText');
        const btnSubmitLogin = document.getElementById('btnSubmitLogin');

        let isSubmitting = false;

        function validateEmailField() {
            if (!loginEmail || !groupEmail) return false;
            const val = loginEmail.value.trim();
            const valid = isValidEmail(val);

            if (!val) {
                groupEmail.classList.remove('is-valid', 'is-invalid');
                if (errorEmail) errorEmail.style.display = 'none';
                return false;
            }

            if (valid) {
                groupEmail.classList.remove('is-invalid');
                groupEmail.classList.add('is-valid');
                if (errorEmail) errorEmail.style.display = 'none';
                return true;
            } else {
                groupEmail.classList.remove('is-valid');
                groupEmail.classList.add('is-invalid');
                if (errorEmail) errorEmail.style.display = 'block';
                return false;
            }
        }

        function validatePasswordField() {
            if (!loginPassword || !groupPassword) return false;
            const val = loginPassword.value;

            if (!val) {
                groupPassword.classList.remove('is-valid', 'is-invalid');
                if (errorPassword) errorPassword.style.display = 'none';
                return false;
            }

            if (val.length > 0) {
                groupPassword.classList.remove('is-invalid');
                groupPassword.classList.add('is-valid');
                if (errorPassword) errorPassword.style.display = 'none';
                return true;
            } else {
                groupPassword.classList.remove('is-valid');
                groupPassword.classList.add('is-invalid');
                if (errorPassword) errorPassword.style.display = 'block';
                return false;
            }
        }

        function checkFormState() {
            const hasEmail = loginEmail && isValidEmail(loginEmail.value.trim());
            const hasPassword = loginPassword && loginPassword.value.length > 0;
            if (btnSubmitLogin && !isSubmitting) {
                btnSubmitLogin.disabled = !(hasEmail && hasPassword);
            }
        }

        if (loginEmail) {
            loginEmail.addEventListener('input', () => {
                validateEmailField();
                checkFormState();
                if (loginErrorAlert) loginErrorAlert.classList.add('hidden');
            });
            loginEmail.addEventListener('blur', () => {
                validateEmailField();
                checkFormState();
            });
        }

        if (loginPassword) {
            loginPassword.addEventListener('input', () => {
                validatePasswordField();
                checkFormState();
                if (loginErrorAlert) loginErrorAlert.classList.add('hidden');
            });
            loginPassword.addEventListener('blur', () => {
                validatePasswordField();
                checkFormState();
            });
        }

        // Estado inicial do botão
        checkFormState();

        loginForm.addEventListener('submit', (e) => {
            e.preventDefault();
            if (isSubmitting) return;

            const isEmailValid = validateEmailField();
            const isPasswordValid = validatePasswordField();

            if (!isEmailValid || !isPasswordValid) {
                if (loginErrorAlert && loginErrorText) {
                    loginErrorText.textContent = 'Por favor, preencha seu e-mail e senha corretamente.';
                    loginErrorAlert.classList.remove('hidden');
                }
                return;
            }

            const emailVal = normalizeEmail(loginEmail.value);
            const passwordVal = normalizeText(loginPassword.value);

            // Inicia feedback visual de carregamento
            isSubmitting = true;
            if (btnSubmitLogin) {
                btnSubmitLogin.disabled = true;
                const btnText = btnSubmitLogin.querySelector('.cadastro-btn-text');
                const btnSpinner = btnSubmitLogin.querySelector('.cadastro-spinner');
                if (btnText) btnText.textContent = 'ENTRANDO...';
                if (btnSpinner) btnSpinner.classList.remove('hidden');
            }

            setTimeout(async () => {
                let loggedUser = null;

                if (supabaseClient) {
                    const { data, error } = await supabaseClient.auth.signInWithPassword({
                        email: emailVal,
                        password: passwordVal
                    });

                    if (!error && data.user) {
                        const metadata = data.user.user_metadata || {};
                        loggedUser = {
                            nome: metadata.nome || data.user.email?.split('@')[0] || 'Usuário',
                            email: data.user.email || emailVal,
                            telefone: metadata.telefone || '',
                            area: metadata.area || 'Desenvolvimento Profissional',
                            foto: metadata.foto || null,
                            senha: ''
                        };
                    }
                } else {
                    loggedUser = findUserByCredentials(emailVal, passwordVal);
                }

                if (loggedUser) {
                    if (loginErrorAlert) loginErrorAlert.classList.add('hidden');

                    // Preencher dados na tela de sucesso
                    const successAvatar = document.getElementById('loginSuccessAvatar');
                    const successName = document.getElementById('loginSuccessName');
                    const successEmail = document.getElementById('loginSuccessEmail');

                    if (successName) successName.textContent = loggedUser.nome || 'Usuário';
                    if (successEmail) successEmail.textContent = loggedUser.email || emailVal;
                    if (successAvatar) {
                        if (loggedUser.foto) {
                            successAvatar.innerHTML = `<img src="${loggedUser.foto}" alt="${loggedUser.nome}" style="width:100%; height:100%; object-fit:cover; border-radius:50%;">`;
                        } else {
                            successAvatar.textContent = normalizeText(loggedUser.nome).charAt(0).toUpperCase() || 'U';
                        }
                    }

                    // Transição para tela de sucesso
                    const formContainer = document.getElementById('loginFormContainer');
                    const successContainer = document.getElementById('loginSuccessContainer');

                    if (formContainer) formContainer.classList.add('hidden');
                    if (successContainer) {
                        successContainer.classList.remove('hidden');
                        successContainer.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
                    }

                    saveUserData(loggedUser);
                    addActionNotification('Login realizado', `Bem-vindo de volta, ${loggedUser.nome}!`, 'success');

                    setTimeout(() => {
                        window.location.href = 'perfil.html';
                    }, 800);

                } else {
                    // Restaura estado do botão
                    isSubmitting = false;
                    if (btnSubmitLogin) {
                        btnSubmitLogin.disabled = false;
                        const btnText = btnSubmitLogin.querySelector('.cadastro-btn-text');
                        const btnSpinner = btnSubmitLogin.querySelector('.cadastro-spinner');
                        if (btnText) btnText.textContent = 'ENTRAR';
                        if (btnSpinner) btnSpinner.classList.add('hidden');
                    }

                    // Verifica se é uma conta criada via login social
                    const storedUsers = JSON.parse(localStorage.getItem('orbis_users') || '[]');
                    const socialUser = storedUsers.find(u => normalizeEmail(u.email) === emailVal && (u.provider === 'google' || u.provider === 'microsoft'));

                    if (loginErrorAlert && loginErrorText) {
                        if (socialUser && !socialUser.senha) {
                            loginErrorText.textContent = `Esta conta foi criada via ${socialUser.provider === 'google' ? 'Google' : 'Microsoft'}. Utilize o botão correspondente acima.`;
                        } else {
                            loginErrorText.textContent = 'E-mail ou senha incorretos. Verifique suas credenciais.';
                        }
                        loginErrorAlert.classList.remove('hidden');
                    }
                }
            }, 500);
        });
    }

    // Modal de Recuperação de Senha
    const forgotModal = document.getElementById('forgotPasswordModal');
    const closeForgotModal = document.getElementById('closeForgotModal');
    const btnCancelForgot = document.getElementById('btnCancelForgot');
    const formForgotPassword = document.getElementById('formForgotPassword');
    const forgotEmail = document.getElementById('forgotEmail');
    const forgotSuccessAlert = document.getElementById('forgotSuccessAlert');

    if (btnForgotPassword && forgotModal) {
        btnForgotPassword.addEventListener('click', (e) => {
            e.preventDefault();
            const emailField = document.getElementById('loginEmail');
            if (forgotEmail && emailField && emailField.value) {
                forgotEmail.value = emailField.value;
            }
            if (forgotSuccessAlert) forgotSuccessAlert.classList.add('hidden');
            forgotModal.classList.remove('hidden');
            if (forgotEmail) forgotEmail.focus();
        });
    }

    function hideForgotModal() {
        if (forgotModal) forgotModal.classList.add('hidden');
    }

    if (closeForgotModal) closeForgotModal.addEventListener('click', hideForgotModal);
    if (btnCancelForgot) btnCancelForgot.addEventListener('click', hideForgotModal);

    if (forgotModal) {
        forgotModal.addEventListener('click', (e) => {
            if (e.target === forgotModal) hideForgotModal();
        });
    }

    if (formForgotPassword) {
        formForgotPassword.addEventListener('submit', async (e) => {
            e.preventDefault();
            const email = forgotEmail ? forgotEmail.value.trim() : '';
            if (!isValidEmail(email)) {
                alert('Informe um endereço de e-mail válido.');
                return;
            }

            if (supabaseClient) {
                const { error } = await supabaseClient.auth.resetPasswordForEmail(email, {
                    redirectTo: `${window.location.origin}${window.location.pathname}`
                });
                if (error) {
                    alert(error.message);
                    return;
                }
            }

            if (forgotSuccessAlert) forgotSuccessAlert.classList.remove('hidden');
            addActionNotification('Recuperação de Senha', `Instruções enviadas para ${email}.`, 'info');

            setTimeout(() => {
                hideForgotModal();
            }, 1800);
        });
    }

    // --- 7.2 AUTENTICAÇÃO SOCIAL (GOOGLE & MICROSOFT OAUTH 2.0 / OPENID CONNECT) ---
    function initSocialAuth() {
        const btnGoogleAuth = document.getElementById('btnGoogleAuth');
        const btnMicrosoftAuth = document.getElementById('btnMicrosoftAuth');
        const socialAuthStatus = document.getElementById('socialAuthStatus');
        const socialAuthStatusText = document.getElementById('socialAuthStatusText');

        function showSocialStatus(message, isError = false) {
            if (!socialAuthStatus || !socialAuthStatusText) return;
            socialAuthStatusText.textContent = message;
            socialAuthStatus.classList.remove('hidden');
            if (isError) {
                socialAuthStatus.style.background = 'rgba(239, 68, 68, 0.08)';
                socialAuthStatus.style.color = '#ef4444';
                socialAuthStatus.style.borderColor = 'rgba(239, 68, 68, 0.2)';
            } else {
                socialAuthStatus.style.background = '';
                socialAuthStatus.style.color = '';
                socialAuthStatus.style.borderColor = '';
            }
        }

        function hideSocialStatus(delay = 4000) {
            if (!socialAuthStatus) return;
            setTimeout(() => {
                socialAuthStatus.classList.add('hidden');
            }, delay);
        }

        // Função de decodificação segura de JWT (ID Token do Google)
        function parseJwt(token) {
            try {
                const base64Url = token.split('.')[1];
                const base64 = base64Url.replace(/-/g, '+').replace(/_/g, '/');
                const jsonPayload = decodeURIComponent(
                    atob(base64)
                        .split('')
                        .map(c => '%' + ('00' + c.charCodeAt(0).toString(16)).slice(-2))
                        .join('')
                );
                return JSON.parse(jsonPayload);
            } catch (e) {
                console.error('Erro ao decodificar token JWT:', e);
                return null;
            }
        }

        // Processamento Centralizado de Usuário Social (Criação e Prevenção de Duplicidade)
        function processSocialUser(socialData) {
            const normalizedEmail = normalizeEmail(socialData.email);
            if (!normalizedEmail) {
                showSocialStatus("Não foi possível obter o e-mail da sua conta social.", true);
                hideSocialStatus(4000);
                return;
            }

            showSocialStatus("Login realizado com sucesso. Redirecionando...");

            // 1. Verifica se já existe um usuário com este e-mail
            const storedUsers = JSON.parse(localStorage.getItem('orbis_users') || '[]');
            let existingUser = storedUsers.find(u => normalizeEmail(u.email) === normalizedEmail);

            if (!existingUser) {
                const directUser = getStoredUserData();
                if (directUser && normalizeEmail(directUser.email) === normalizedEmail) {
                    existingUser = directUser;
                }
            }

            let finalUser;

            if (existingUser) {
                // Usuário já cadastrado previamente -> Vincula os dados do provedor e atualiza a foto se não possuir
                finalUser = {
                    ...existingUser,
                    nome: existingUser.nome || socialData.nome,
                    foto: existingUser.foto || socialData.foto || null,
                    provider: socialData.provider,
                    socialId: socialData.providerId || existingUser.socialId
                };
                saveUserData(finalUser);
                addActionNotification("Login social", `Bem-vindo de volta, ${finalUser.nome}!`, "success");
            } else {
                // Novo usuário -> Cria cadastro automático com os dados do provedor
                finalUser = {
                    nome: socialData.nome || 'Usuário Orbis',
                    email: normalizedEmail,
                    telefone: '',
                    senha: '', // Usuário de login social não armazena senha local
                    area: 'Desenvolvimento Profissional',
                    foto: socialData.foto || null,
                    provider: socialData.provider,
                    socialId: socialData.providerId,
                    cvName: null,
                    cvData: null
                };
                saveUserData(finalUser);
                addActionNotification("Conta criada", `Sua conta Orbis foi criada com sucesso via ${socialData.provider === 'google' ? 'Google' : 'Microsoft'}!`, "success");
            }

            updateProfileUI();

            // Redireciona para o Perfil
            setTimeout(() => {
                window.location.href = 'perfil.html';
            }, 800);
        }

        // --- 1. Integração Oficial Google Identity Services (GIS) ---
        function handleGoogleAuth() {
            const googleConfig = (window.ORBIS_AUTH_CONFIG && window.ORBIS_AUTH_CONFIG.google) || {};
            const clientId = googleConfig.clientId;

            if (!clientId || clientId.includes("SEU_GOOGLE_CLIENT_ID")) {
                showSocialStatus("Configuração necessária: Insira seu Google Client ID no arquivo auth-config.js.", true);
                hideSocialStatus(6000);
                return;
            }

            showSocialStatus("Conectando ao Google...");

            try {
                if (typeof google !== 'undefined' && google.accounts && google.accounts.oauth2) {
                    // Fluxo via Token Client com Popup oficial do Google
                    const tokenClient = google.accounts.oauth2.initTokenClient({
                        client_id: clientId,
                        scope: 'openid profile email',
                        callback: async (tokenResponse) => {
                            if (tokenResponse && tokenResponse.access_token) {
                                try {
                                    // Busca os dados do usuário autenticado no endpoint UserInfo do Google
                                    const userInfoRes = await fetch('https://www.googleapis.com/oauth2/v3/userinfo', {
                                        headers: { Authorization: `Bearer ${tokenResponse.access_token}` }
                                    });
                                    if (userInfoRes.ok) {
                                        const userInfo = await userInfoRes.json();
                                        processSocialUser({
                                            nome: userInfo.name || `${userInfo.given_name || ''} ${userInfo.family_name || ''}`.trim(),
                                            email: userInfo.email,
                                            foto: userInfo.picture,
                                            provider: 'google',
                                            providerId: userInfo.sub
                                        });
                                    } else {
                                        throw new Error('Falha ao obter informações do Google');
                                    }
                                } catch (err) {
                                    console.error('Erro ao buscar dados do Google:', err);
                                    showSocialStatus("Não foi possível concluir o login. Tente novamente.", true);
                                    hideSocialStatus();
                                }
                            } else {
                                showSocialStatus("Não foi possível concluir o login. Tente novamente.", true);
                                hideSocialStatus();
                            }
                        },
                        error_callback: (error) => {
                            console.error('Google OAuth Error:', error);
                            showSocialStatus("Não foi possível concluir o login com o Google. Tente novamente.", true);
                            hideSocialStatus();
                        }
                    });

                    tokenClient.requestAccessToken();
                } else if (typeof google !== 'undefined' && google.accounts && google.accounts.id) {
                    // Fallback para Google One Tap / Credential prompt
                    google.accounts.id.initialize({
                        client_id: clientId,
                        callback: (response) => {
                            if (response.credential) {
                                const payload = parseJwt(response.credential);
                                if (payload) {
                                    processSocialUser({
                                        nome: payload.name,
                                        email: payload.email,
                                        foto: payload.picture,
                                        provider: 'google',
                                        providerId: payload.sub
                                    });
                                }
                            }
                        }
                    });
                    google.accounts.id.prompt();
                } else {
                    showSocialStatus("Biblioteca do Google ainda está carregando. Tente novamente em instantes.", true);
                    hideSocialStatus();
                }
            } catch (err) {
                console.error("Erro ao inicializar Google Auth:", err);
                showSocialStatus("Não foi possível concluir o login. Tente novamente.", true);
                hideSocialStatus();
            }
        }

        // --- 2. Integração Oficial Microsoft Identity Platform (MSAL.js) ---
        let msalInstance = null;

        async function getMsalInstance() {
            if (msalInstance) return msalInstance;
            const msConfig = (window.ORBIS_AUTH_CONFIG && window.ORBIS_AUTH_CONFIG.microsoft) || {};
            const clientId = msConfig.clientId;

            if (!clientId || clientId.includes("SEU_MICROSOFT_CLIENT_ID")) {
                return null;
            }

            if (typeof msal === 'undefined') {
                return null;
            }

            const msalConfig = {
                auth: {
                    clientId: clientId,
                    authority: `https://login.microsoftonline.com/${msConfig.tenantId || 'common'}`,
                    redirectUri: msConfig.redirectUri || (window.location.origin + window.location.pathname)
                },
                cache: {
                    cacheLocation: "localStorage",
                    storeAuthStateInCookie: false
                }
            };

            msalInstance = new msal.PublicClientApplication(msalConfig);
            await msalInstance.initialize?.();
            return msalInstance;
        }

        async function handleMicrosoftAuth() {
            const msConfig = (window.ORBIS_AUTH_CONFIG && window.ORBIS_AUTH_CONFIG.microsoft) || {};
            const clientId = msConfig.clientId;

            if (!clientId || clientId.includes("SEU_MICROSOFT_CLIENT_ID")) {
                showSocialStatus("Configuração necessária: Insira seu Microsoft Client ID no arquivo auth-config.js.", true);
                hideSocialStatus(6000);
                return;
            }

            showSocialStatus("Conectando à Microsoft...");

            try {
                const instance = await getMsalInstance();
                if (!instance) {
                    showSocialStatus("Biblioteca da Microsoft não disponível no momento. Tente novamente.", true);
                    hideSocialStatus();
                    return;
                }

                const loginRequest = {
                    scopes: msConfig.scopes || ["user.read", "openid", "profile", "email"]
                };

                const response = await instance.loginPopup(loginRequest);
                if (response && response.account) {
                    const account = response.account;
                    const userName = account.name || account.username || 'Usuário Microsoft';
                    const userEmail = account.username || (account.idTokenClaims && account.idTokenClaims.email) || '';
                    const providerId = account.localAccountId || account.homeAccountId;

                    let userPhoto = null;

                    // Tenta obter a foto do perfil via Microsoft Graph API usando o accessToken
                    if (response.accessToken) {
                        try {
                            const photoRes = await fetch('https://graph.microsoft.com/v1.0/me/photo/$value', {
                                headers: { Authorization: `Bearer ${response.accessToken}` }
                            });
                            if (photoRes.ok) {
                                const blob = await photoRes.blob();
                                userPhoto = await new Promise((resolve) => {
                                    const reader = new FileReader();
                                    reader.onloadend = () => resolve(reader.result);
                                    reader.readAsDataURL(blob);
                                });
                            }
                        } catch (pErr) {
                            console.warn('Foto de perfil Microsoft não disponível ou sem permissão:', pErr);
                        }
                    }

                    processSocialUser({
                        nome: userName,
                        email: userEmail,
                        foto: userPhoto,
                        provider: 'microsoft',
                        providerId: providerId
                    });
                } else {
                    showSocialStatus("Não foi possível concluir o login. Tente novamente.", true);
                    hideSocialStatus();
                }
            } catch (err) {
                console.error("Erro no login Microsoft:", err);
                if (err.name === 'BrowserAuthError' && err.errorCode === 'user_cancelled') {
                    showSocialStatus("Autenticação cancelada pelo usuário.", true);
                } else {
                    showSocialStatus("Não foi possível concluir o login com a Microsoft. Tente novamente.", true);
                }
                hideSocialStatus();
            }
        }

        // Conectar eventos dos botões sociais
        if (btnGoogleAuth) {
            btnGoogleAuth.addEventListener('click', (e) => {
                e.preventDefault();
                handleGoogleAuth();
            });
        }

        if (btnMicrosoftAuth) {
            btnMicrosoftAuth.addEventListener('click', (e) => {
                e.preventDefault();
                handleMicrosoftAuth();
            });
        }
    }

    // Inicializa a autenticação social
    initSocialAuth();

    // --- 7.1 LÓGICA DE PERFIL E DROPDOWN ---
    const userProfileMenu = document.getElementById('userProfileMenu');
    const userNameDisplay = document.getElementById('userNameDisplay');
    const userAvatar = document.getElementById('userAvatar');
    const avatarTrigger = document.getElementById('avatarTrigger');
    const profileDropdown = document.getElementById('profileDropdown');
    const btnLogout = document.getElementById('btnLogout');
    const btnDashboardLogout = document.getElementById('btnDashboardLogout');

    function updateProfileUI() {
        const userData = getStoredUserData();
        if (userData) {
            if (btnOpenCadastro) btnOpenCadastro.classList.add('hidden');
            if (userProfileMenu) userProfileMenu.classList.remove('hidden');
            
            const firstName = normalizeText(userData.nome).split(' ')[0] || 'Usuário';
            if (userNameDisplay) userNameDisplay.textContent = firstName;
            
            if (userAvatar) {
                if (userData.foto) {
                    userAvatar.innerHTML = `<img src="${userData.foto}" alt="${firstName}">`;
                } else {
                    const initial = normalizeText(userData.nome).charAt(0).toUpperCase() || 'U';
                    userAvatar.innerHTML = `<span>${initial}</span>`;
                }
            }
        } else {
            // Restaura estado deslogado
            if (btnOpenCadastro) btnOpenCadastro.classList.remove('hidden');
            if (userProfileMenu) userProfileMenu.classList.add('hidden');
        }
    }

    // Toggle do menu suspenso
    if (avatarTrigger && profileDropdown) {
        avatarTrigger.addEventListener('click', (e) => {
            e.stopPropagation();
            profileDropdown.classList.toggle('active');
        });
        window.addEventListener('click', (e) => {
            if (!profileDropdown.contains(e.target) && !avatarTrigger.contains(e.target)) {
                profileDropdown.classList.remove('active');
            }
        });
    }

    function handleLogout(redirect = true) {
        if (supabaseClient) supabaseClient.auth.signOut();
        clearSession();
        updateProfileUI();
        if (profileDropdown) profileDropdown.classList.remove('active');
        if (redirect) window.location.assign('index.html');
    }

    // Fazer Logout
    if (btnLogout) {
        btnLogout.addEventListener('click', (e) => {
            e.preventDefault();
            handleLogout(true);
        });
    }

    if (btnDashboardLogout) {
        btnDashboardLogout.addEventListener('click', (e) => {
            e.preventDefault();
            handleLogout(true);
        });
    }

    // Checar estado ao carregar a página
    updateProfileUI();
    setupPageRenderers();

    function setupPageRenderers() {
        const storedUser = getStoredUserData();

        if (btnStartNow) {
            btnStartNow.addEventListener('click', (e) => {
                e.preventDefault();
                const currentUser = getStoredUserData();
                if (!currentUser || !currentUser.email) {
                    window.location.href = 'cadastro.html';
                    return;
                }
                window.location.href = 'empresas.html';
            });
        }

        if (formSettings && storedUser) {
            if (settingsName) settingsName.value = storedUser.nome || '';
            if (settingsEmail) settingsEmail.value = storedUser.email || '';

            formSettings.addEventListener('submit', (e) => {
                e.preventDefault();
                if (settingsPassword && settingsPasswordConfirm && settingsPassword.value !== settingsPasswordConfirm.value) {
                    showAccessToast('As senhas não coincidem.');
                    return;
                }

                const updatedData = {
                    nome: settingsName ? settingsName.value : storedUser.nome,
                    email: settingsEmail ? settingsEmail.value : storedUser.email,
                    area: storedUser.area || 'Indefinido',
                    senha: settingsPassword && settingsPassword.value ? settingsPassword.value : storedUser.senha,
                    foto: storedUser.foto || null,
                    cvName: storedUser.cvName || null,
                    cvData: storedUser.cvData || null
                };

                const loadFile = (input, callback) => {
                    if (!input || !input.files || input.files.length === 0) {
                        callback(null);
                        return;
                    }
                    const file = input.files[0];
                    const reader = new FileReader();
                    reader.onload = () => callback(reader.result);
                    reader.readAsDataURL(file);
                };

                loadFile(settingsPhoto, (photoData) => {
                    if (photoData) updatedData.foto = photoData;
                    loadFile(settingsCV, (cvData) => {
                        if (cvData) {
                            updatedData.cvData = cvData;
                            updatedData.cvName = settingsCV.files[0].name;
                        }
                        saveUserData(updatedData);
                        showAccessToast('Configurações salvas com sucesso.');
                        addActionNotification('Configurações salvas', 'Seus dados foram atualizados.', 'success');
                        updateProfileUI();
                        populateProfileExtras();
                    });
                });
            });
        }

        if (companiesSection || jobListContainer) {
            setupJobFilters();
            renderCompanies();
            renderCompanyDirectory();
        }

        if (jobDetailContainer) {
            renderJobDetail();
        }

        if (myAppsContainer) {
            renderMyApplications();
        }

        populateProfileExtras();
    }

    function createJobModalDOM() {
        if (document.getElementById('jobModalOverlay')) return;

        const overlay = document.createElement('div');
        overlay.id = 'jobModalOverlay';
        overlay.className = 'job-modal-overlay hidden';
        overlay.innerHTML = `
            <div class="job-modal-card">
                <button type="button" class="job-modal-close" id="jobModalCloseBtn" aria-label="Fechar modal">&times;</button>
                <div class="job-modal-header">
                    <div class="job-modal-brand">
                        <img id="jobModalLogo" src="orbis-jellyfish.png" alt="Empresa Logo" class="job-modal-logo">
                        <div class="job-modal-title-group">
                            <h2 id="jobModalTitle" class="job-modal-title">Título da Vaga</h2>
                            <span id="jobModalCompany" class="job-modal-company">Empresa</span>
                        </div>
                    </div>
                </div>
                <div class="job-modal-meta" id="jobModalMeta">
                    <span class="job-meta-chip" id="jobModalLocation"><svg width="14" height="14" fill="currentColor" viewBox="0 0 16 16" aria-hidden="true"><path d="M8 16s6-5.686 6-10A6 6 0 0 0 2 6c0 4.314 6 10 6 10zm0-7a3 3 0 1 1 0-6 3 3 0 0 1 0 6z"/></svg> Local</span>
                    <span class="job-meta-chip" id="jobModalModality"><svg width="14" height="14" fill="currentColor" viewBox="0 0 16 16" aria-hidden="true"><path d="M6.5 1A1.5 1.5 0 0 0 5 2.5V3H3.5A1.5 1.5 0 0 0 2 4.5v8A1.5 1.5 0 0 0 3.5 14h9a1.5 1.5 0 0 0 1.5-1.5v-8A1.5 1.5 0 0 0 12.5 3H11v-.5A1.5 1.5 0 0 0 9.5 1h-3zM6 3v-.5a.5.5 0 0 1 .5-.5h3a.5.5 0 0 1 .5.5V3H6zM3.5 4h9a.5.5 0 0 1 .5.5V6h-10V4.5a.5.5 0 0 1 .5-.5zM3 7h10v5.5a.5.5 0 0 1-.5.5h-9a.5.5 0 0 1-.5-.5V7z"/></svg> Modalidade</span>
                    <span class="job-meta-chip" id="jobModalType"><svg width="14" height="14" fill="currentColor" viewBox="0 0 16 16" aria-hidden="true"><path d="M4.5 9.5a.5.5 0 0 1 .5-.5h6a.5.5 0 0 1 0 1H5a.5.5 0 0 1-.5-.5zM4 11.5a.5.5 0 0 1 .5-.5h7a.5.5 0 0 1 0 1h-7a.5.5 0 0 1-.5-.5z"/><path d="M8 1a2 2 0 0 1 2 2v1h1.5A1.5 1.5 0 0 1 13 5.5v7a1.5 1.5 0 0 1-1.5 1.5h-7A1.5 1.5 0 0 1 3 12.5v-7A1.5 1.5 0 0 1 4.5 4H6V3a2 2 0 0 1 2-2zm0 1a1 1 0 0 0-1 1v1h2V3a1 1 0 0 0-1-1zM4.5 5a.5.5 0 0 0-.5.5v7a.5.5 0 0 0 .5.5h7a.5.5 0 0 0 .5-.5v-7a.5.5 0 0 0-.5-.5h-7z"/></svg> Área</span>
                    <span class="job-meta-chip" id="jobModalLevel"><svg width="14" height="14" fill="currentColor" viewBox="0 0 16 16" aria-hidden="true"><path d="M8 8a3 3 0 1 0 0-6 3 3 0 0 0 0 6M6 7a2 2 0 1 1 4 0 2 2 0 0 1-4 0m2 3c-4 0-6 3-6 4s2 1 6 1 6 0 6-1-2-4-6-4"/></svg> Nível</span>
                </div>
                <div class="job-modal-skills" id="jobModalSkills"></div>
                <div class="job-modal-body">
                    <div class="job-modal-section">
                        <h4><svg width="14" height="14" fill="currentColor" viewBox="0 0 16 16" aria-hidden="true"><path d="M2 2.5A1.5 1.5 0 0 1 3.5 1h9A1.5 1.5 0 0 1 14 2.5v11a.5.5 0 0 1-.757.429L8 10.93l-5.243 2.999A.5.5 0 0 1 2 13.5v-11zM3.5 2a.5.5 0 0 0-.5.5v10.14l4.752-2.716a.5.5 0 0 1 .496 0L13 12.64V2.5a.5.5 0 0 0-.5-.5h-9z"/></svg> Sobre a Vaga</h4>
                        <p id="jobModalDesc" class="job-modal-desc"></p>
                    </div>
                    <div class="job-modal-section" id="jobModalReqSection">
                        <h4><svg width="14" height="14" fill="currentColor" viewBox="0 0 16 16" aria-hidden="true"><path d="M8.211 2.047a.5.5 0 0 0-.422 0l-7.5 3.5a.5.5 0 0 0 0 .906L3 7.803v2.196c0 .63.37 1.22.951 1.487l3.5 1.615a1.25 1.25 0 0 0 1.098 0l3.5-1.615A1.64 1.64 0 0 0 13 9.999V7.803l1.5-.7V11a.5.5 0 0 0 1 0V6a.5.5 0 0 0-.289-.453l-7-3.5zM12 8.27v1.73c0 .237-.14.457-.358.558l-3.5 1.615a.25.25 0 0 1-.284 0l-3.5-1.615A.64.64 0 0 1 4 10V8.27l3.789 1.769a.5.5 0 0 0 .422 0L12 8.27z"/></svg> Requisitos e Qualificações</h4>
                        <ul id="jobModalReqs" class="job-modal-list"></ul>
                    </div>
                    <div class="job-modal-section" id="jobModalBenSection">
                        <h4><svg width="14" height="14" fill="currentColor" viewBox="0 0 16 16" aria-hidden="true"><path d="M2 4h12v10H2V4zm1 1v8h10V5H3z"/><path d="M8 4c-1.5 0-4-.32-4-2 0-1.1.9-2 2-2 1.313 0 2 1.344 2 3.5C8 1.344 8.687 0 10 0c1.1 0 2 .9 2 2 0 1.68-2.5 2-4 2zm-2-3a1 1 0 0 0-1 1c0 .46.75 1 2.5 1C7.5 1.25 6.75 1 6 1zm4 0c-.75 0-1.5.25-1.5 2C10.25 3 11 2.46 11 2a1 1 0 0 0-1-1zM1 4h14v1H1V4z"/></svg> Benefícios Oferecidos</h4>
                        <ul id="jobModalBens" class="job-modal-list"></ul>
                    </div>
                </div>
                <div class="job-modal-footer">
                    <div class="job-modal-confirm-box" id="jobModalConfirmBox"></div>
                </div>
            </div>
        `;
        document.body.appendChild(overlay);

        overlay.addEventListener('click', (e) => {
            if (e.target === overlay) closeJobModal();
        });

        const closeBtn = document.getElementById('jobModalCloseBtn');
        if (closeBtn) closeBtn.addEventListener('click', closeJobModal);

        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape' && !overlay.classList.contains('hidden')) {
                closeJobModal();
            }
        });
    }

    function closeJobModal() {
        const overlay = document.getElementById('jobModalOverlay');
        if (overlay) {
            overlay.classList.add('hidden');
            document.body.style.overflow = '';
        }
    }

    function openJobModal(jobId) {
        createJobModalDOM();
        const job = jobListings.find(item => item.id === jobId) || jobListings.find(item => item.id === String(jobId)) || {
            id: jobId,
            title: 'Vaga de Oportunidade',
            company: 'Empresa Parceira',
            location: 'Catanduva, SP',
            modality: 'Presencial',
            type: 'Geral',
            level: 'Não informado',
            skills: [],
            description: 'Excelente oportunidade de crescimento profissional com foco em desenvolvimento e resultados.',
            requirements: ['Formação na área correspondente', 'Disponibilidade imediata', 'Proatividade e bom trabalho em equipe'],
            benefits: ['Plano de Saúde', 'Vale Alimentação', 'Seguro de Vida', 'Vale Transporte'],
            demo: true
        };

        const overlay = document.getElementById('jobModalOverlay');
        const modalLogo = document.getElementById('jobModalLogo');
        const modalTitle = document.getElementById('jobModalTitle');
        const modalCompany = document.getElementById('jobModalCompany');
        const modalLoc = document.getElementById('jobModalLocation');
        const modalMod = document.getElementById('jobModalModality');
        const modalType = document.getElementById('jobModalType');
        const modalLevel = document.getElementById('jobModalLevel');
        const modalSkills = document.getElementById('jobModalSkills');
        const modalDesc = document.getElementById('jobModalDesc');
        const modalReqs = document.getElementById('jobModalReqs');
        const modalBens = document.getElementById('jobModalBens');
        const confirmBox = document.getElementById('jobModalConfirmBox');

        if (job.logo) {
            modalLogo.src = job.logo;
            modalLogo.style.display = 'block';
        } else {
            modalLogo.src = 'orbis-jellyfish.png';
            modalLogo.style.display = 'block';
        }

        modalTitle.textContent = job.title;
        modalCompany.textContent = job.company;

        modalLoc.innerHTML = `<svg width="14" height="14" fill="currentColor" viewBox="0 0 16 16" aria-hidden="true"><path d="M8 16s6-5.686 6-10A6 6 0 0 0 2 6c0 4.314 6 10 6 10zm0-7a3 3 0 1 1 0-6 3 3 0 0 1 0 6z"/></svg> ${job.location || job.city || 'Catanduva, SP'}`;
        modalMod.innerHTML = `<svg width="14" height="14" fill="currentColor" viewBox="0 0 16 16" aria-hidden="true"><path d="M6.5 1A1.5 1.5 0 0 0 5 2.5V3H3.5A1.5 1.5 0 0 0 2 4.5v8A1.5 1.5 0 0 0 3.5 14h9a1.5 1.5 0 0 0 1.5-1.5v-8A1.5 1.5 0 0 0 12.5 3H11v-.5A1.5 1.5 0 0 0 9.5 1h-3zM6 3v-.5a.5.5 0 0 1 .5-.5h3a.5.5 0 0 1 .5.5V3H6zM3.5 4h9a.5.5 0 0 1 .5.5V6h-10V4.5a.5.5 0 0 1 .5-.5zM3 7h10v5.5a.5.5 0 0 1-.5.5h-9a.5.5 0 0 1-.5-.5V7z"/></svg> ${job.modality || 'Presencial'}`;
        modalType.innerHTML = `<svg width="14" height="14" fill="currentColor" viewBox="0 0 16 16" aria-hidden="true"><path d="M4.5 9.5a.5.5 0 0 1 .5-.5h6a.5.5 0 0 1 0 1H5a.5.5 0 0 1-.5-.5zM4 11.5a.5.5 0 0 1 .5-.5h7a.5.5 0 0 1 0 1h-7a.5.5 0 0 1-.5-.5z"/><path d="M8 1a2 2 0 0 1 2 2v1h1.5A1.5 1.5 0 0 1 13 5.5v7a1.5 1.5 0 0 1-1.5 1.5h-7A1.5 1.5 0 0 1 3 12.5v-7A1.5 1.5 0 0 1 4.5 4H6V3a2 2 0 0 1 2-2zm0 1a1 1 0 0 0-1 1v1h2V3a1 1 0 0 0-1-1zM4.5 5a.5.5 0 0 0-.5.5v7a.5.5 0 0 0 .5.5h7a.5.5 0 0 0 .5-.5v-7a.5.5 0 0 0-.5-.5h-7z"/></svg> ${job.type || 'Oportunidade'}`;
        if (modalLevel) {
            modalLevel.innerHTML = `<svg width="14" height="14" fill="currentColor" viewBox="0 0 16 16" aria-hidden="true"><path d="M8 8a3 3 0 1 0 0-6 3 3 0 0 0 0 6M6 7a2 2 0 1 1 4 0 2 2 0 0 1-4 0m2 3c-4 0-6 3-6 4s2 1 6 1 6 0 6-1-2-4-6-4"/></svg> ${job.level || 'Não informado'}`;
        }

        if (modalSkills) {
            const skillList = job.skills || [];
            modalSkills.innerHTML = skillList.map(skill => `<span class="job-skill-chip">${skill}</span>`).join('');
            modalSkills.style.display = skillList.length ? 'flex' : 'none';
        }

        modalDesc.textContent = job.description || 'Confira os detalhes desta oportunidade e envie seu currículo diretamente para nossa equipe.';

        const reqList = job.requirements || [
            'Ensino Médio ou Superior na área correspondente',
            'Experiência prévia ou forte vontade de aprender',
            'Organização e boa comunicação interpessoal'
        ];
        modalReqs.innerHTML = reqList.map(req => `<li>${req}</li>`).join('');

        const benList = job.benefits || [
            'Plano de Saúde e Odontológico',
            'Vale Alimentação / Refeição',
            'Seguro de Vida em Grupo',
            'Oportunidade de crescimento interno'
        ];
        modalBens.innerHTML = benList.map(ben => `<li>${ben}</li>`).join('');

        const userData = getStoredUserData();
        const applications = getStoredApplications();
        const existingApp = userData ? applications.find(app => app.userEmail === userData.email && app.jobId === job.id) : null;

        if (existingApp) {
            confirmBox.innerHTML = `
                <div class="confirm-question-wrapper">
                    <div class="confirm-icon-badge" style="background:#166534;"><svg width="18" height="18" fill="currentColor" viewBox="0 0 16 16" aria-hidden="true"><path d="M12.736 3.97a.733.733 0 0 1 1.047 0c.286.289.29.756.01 1.05L7.88 12.01a.733.733 0 0 1-1.065.02L3.217 8.384a.757.757 0 0 1 0-1.06.733.733 0 0 1 1.047 0l3.052 3.093 5.4-6.425z"/></svg></div>
                    <div class="confirm-question-text">
                        <strong>Candidatura Registrada!</strong>
                        <p>Você já se candidatou a esta vaga em ${existingApp.date}. Acompanhe o status do processo seletivo em seu painel.</p>
                    </div>
                </div>
                <div class="job-modal-actions">
                    <a href="candidaturas.html" class="btn btn-primary">Ver Minhas Candidaturas</a>
                    <button type="button" class="btn btn-outline" onclick="window.closeJobModal()">Fechar</button>
                </div>
            `;
        } else if (userData) {
            confirmBox.innerHTML = `
                <div class="confirm-question-wrapper">
                    <div class="confirm-icon-badge"><svg width="18" height="18" fill="currentColor" viewBox="0 0 16 16" aria-hidden="true"><path d="M6.354 1.146a.5.5 0 0 1 .292.625l-.5 1.5a.5.5 0 0 1-.948-.316l.5-1.5a.5.5 0 0 1 .656-.309zM3.5 3.5a.5.5 0 0 1 .5.5v1.5a.5.5 0 0 1-1 0V4a.5.5 0 0 1 .5-.5zM1.146 6.354a.5.5 0 0 1 .625-.292l1.5.5a.5.5 0 1 1-.316.948l-1.5-.5a.5.5 0 0 1-.309-.656zM8 3c2.5 0 4.5 2 4.5 4.5 0 1.5-.75 2.75-1.75 3.75L8 14l-2.75-2.75C4.25 10.25 3.5 9 3.5 7.5 3.5 5 5.5 3 8 3zm0 1C6.052 4 4.5 5.552 4.5 7.5c0 1.167.583 2.167 1.457 3.043L8 12.586l2.043-2.043C10.917 9.667 11.5 8.667 11.5 7.5 11.5 5.552 9.948 4 8 4z"/></svg></div>
                    <div class="confirm-question-text">
                        <strong>Deseja se candidatar a esta vaga?</strong>
                        <p>Sua candidatura será enviada diretamente para a equipe de seleção de <strong>${job.company}</strong> usando os dados do seu perfil (<strong>${userData.nome || userData.email}</strong>).</p>
                    </div>
                </div>
                <div class="job-modal-actions">
                    <button type="button" class="btn btn-outline" onclick="window.closeJobModal()">Cancelar</button>
                    <button type="button" id="btnModalConfirmApply" class="btn btn-primary">Confirmar Candidatura</button>
                </div>
            `;
            setTimeout(() => {
                const btnConfirm = document.getElementById('btnModalConfirmApply');
                if (btnConfirm) {
                    btnConfirm.addEventListener('click', () => {
                        const app = createApplication(job.id);
                        if (app) {
                            if (typeof renderCompanies === 'function' && jobListContainer) renderCompanies();
                            if (typeof renderJobDetail === 'function' && jobDetailContainer) renderJobDetail();
                            confirmBox.innerHTML = `
                                <div class="job-modal-success-box">
                                    <div class="success-icon-check"><svg width="26" height="26" fill="currentColor" viewBox="0 0 16 16" aria-hidden="true"><path d="M12.736 3.97a.733.733 0 0 1 1.047 0c.286.289.29.756.01 1.05L7.88 12.01a.733.733 0 0 1-1.065.02L3.217 8.384a.757.757 0 0 1 0-1.06.733.733 0 0 1 1.047 0l3.052 3.093 5.4-6.425z"/></svg></div>
                                    <h3 style="margin:0; font-size:1.15rem; color:var(--primary-dark);">Candidatura Enviada com Sucesso!</h3>
                                    <p style="margin:0; font-size:0.85rem; color:var(--text-muted);">Sua inscrição para <strong>${job.title}</strong> na empresa <strong>${job.company}</strong> foi registrada.</p>
                                    <div style="display:flex; gap:0.75rem; margin-top:0.85rem; flex-wrap:wrap; justify-content:center;">
                                        <a href="candidaturas.html" class="btn btn-primary">Ir para Minhas Candidaturas</a>
                                        <button type="button" class="btn btn-outline" onclick="window.closeJobModal()">Fechar</button>
                                    </div>
                                </div>
                            `;
                        }
                    });
                }
            }, 50);
        } else {
            confirmBox.innerHTML = `
                <div class="confirm-question-wrapper">
                    <div class="confirm-icon-badge" style="background:#0284c7;"><svg width="18" height="18" fill="currentColor" viewBox="0 0 16 16" aria-hidden="true"><path d="M8 16A8 8 0 1 0 8 0a8 8 0 0 0 0 16zm.93-9.412-2.29.287-.082.381.45.083c.294.07.352.176.288.469l-.738 3.468c-.194.897.105 1.319.808 1.319.545 0 1.178-.252 1.465-.598l.088-.416c-.2.176-.492.246-.686.246-.275 0-.375-.193-.304-.533l1.001-4.706zM8 5.5A1 1 0 1 1 8 3.5a1 1 0 0 1 0 2z"/></svg></div>
                    <div class="confirm-question-text">
                        <strong>Deseja se candidatar a esta vaga?</strong>
                        <p>Para confirmar sua candidatura a esta oportunidade, faça login ou cadastre-se em nossa plataforma.</p>
                    </div>
                </div>
                <div class="job-modal-actions">
                    <button type="button" class="btn btn-outline" onclick="window.closeJobModal()">Cancelar</button>
                    <a href="cadastro.html" class="btn btn-outline-alt">Cadastrar-se</a>
                    <a href="login.html" class="btn btn-primary">Fazer Login</a>
                </div>
            `;
        }

        overlay.classList.remove('hidden');
        document.body.style.overflow = 'hidden';
    }

    window.openJobModal = openJobModal;
    window.closeJobModal = closeJobModal;

    document.addEventListener('click', (e) => {
        const trigger = e.target.closest('.slide-cta-btn, .btn-open-job-modal, [data-job-id]');
        if (trigger) {
            const jobId = trigger.getAttribute('data-job-id') || trigger.dataset.jobId;
            if (jobId) {
                e.preventDefault();
                openJobModal(jobId);
            }
        }
    });

    function renderCompanyDirectory() {
        const container = document.getElementById('companyDirectoryContainer');
        if (!container) return;

        const companiesMap = new Map();
        jobListings.forEach(job => {
            if (!companiesMap.has(job.company)) {
                companiesMap.set(job.company, { name: job.company, city: job.city, segment: job.type, count: 0 });
            }
            companiesMap.get(job.company).count += 1;
        });
        const companies = Array.from(companiesMap.values()).sort((a, b) => a.name.localeCompare(b.name, 'pt-BR'));

        container.innerHTML = companies.map(company => {
            const initials = (company.name.match(/[A-Za-zÀ-ÿ]+/g) || ['?']).map(word => word[0]).join('').slice(0, 2).toUpperCase();
            return `
                <article class="company-card">
                    <span class="company-avatar">${initials}</span>
                    <h3>${company.name}</h3>
                    <p class="company-meta"><i class="bi bi-geo-alt" aria-hidden="true"></i> ${company.city}</p>
                    <p class="company-meta"><i class="bi bi-briefcase" aria-hidden="true"></i> ${company.segment}</p>
                    <span class="company-count">${company.count} ${company.count === 1 ? 'oportunidade' : 'oportunidades'}</span>
                    <button type="button" class="btn btn-outline-alt btn-view-company" data-company="${company.name}">Ver oportunidades</button>
                </article>
            `;
        }).join('');

        container.querySelectorAll('.btn-view-company').forEach(btn => {
            btn.addEventListener('click', () => {
                const companyName = btn.getAttribute('data-company');
                if (jobCompanyFilter) {
                    jobCompanyFilter.value = companyName;
                    renderCompanies();
                }
                jobListContainer?.scrollIntoView({ behavior: 'smooth', block: 'start' });
            });
        });
    }

    function hasActiveJobFilters() {
        return Boolean(
            (jobSearch && jobSearch.value.trim())
            || (jobAreaFilter && jobAreaFilter.value)
            || (jobCompanyFilter && jobCompanyFilter.value)
            || (jobTitleFilter && jobTitleFilter.value)
            || (jobModalityFilter && jobModalityFilter.value)
            || (jobLevelFilter && jobLevelFilter.value)
            || (jobLocationFilter && jobLocationFilter.value)
        );
    }

    function updateCompaniesView() {
        const showResults = hasActiveJobFilters();
        if (companiesSection) companiesSection.classList.toggle('hidden', showResults);
        if (jobResultsSection) jobResultsSection.classList.toggle('hidden', !showResults);
    }

    function renderCompanies() {
        const listWrapper = jobListContainer || document.querySelector('#jobListContainer');
        if (!listWrapper) return;
        listWrapper.innerHTML = '';
        const filteredJobs = getFilteredJobs();
        updateCompaniesView();

        if (jobResultsCount) {
            jobResultsCount.textContent = `${filteredJobs.length} ${filteredJobs.length === 1 ? 'vaga encontrada' : 'vagas encontradas'}`;
        }

        if (!filteredJobs.length) {
            const emptyState = document.createElement('div');
            emptyState.className = 'job-empty-state';
            emptyState.innerHTML = '<strong>Nenhuma vaga encontrada.</strong><span>Tente remover ou alterar os filtros selecionados.</span>';
            listWrapper.appendChild(emptyState);
            return;
        }

        const currentUser = getStoredUserData();
        const myApplications = getStoredApplications();
        const appliedJobIds = new Set(
            currentUser ? myApplications.filter(app => app.userEmail === currentUser.email).map(app => app.jobId) : []
        );

        filteredJobs.forEach(job => {
            const item = document.createElement('article');
            item.className = 'vaga-card';
            const initials = (job.company.match(/[A-Za-zÀ-ÿ]+/g) || ['?']).map(word => word[0]).join('').slice(0, 2).toUpperCase();
            const logoHtml = job.logo
                ? `<img src="${job.logo}" alt="Logo da ${job.company}" style="width:38px; height:38px; object-fit:contain; border-radius:8px; border:1px solid #e2e8f0; background:#fff; padding:3px;" onerror="this.style.display='none'; this.nextElementSibling.style.display='flex';"><span class="vaga-logo" style="display:none;">${initials}</span>`
                : `<span class="vaga-logo">${initials}</span>`;
            const alreadyApplied = appliedJobIds.has(job.id);
            const applyButtonHtml = alreadyApplied
                ? `<button type="button" class="btn btn-outline-alt" disabled>Candidatura enviada</button>`
                : `<button type="button" class="btn btn-primary btn-open-job-modal" data-job-id="${job.id}">Candidatar-se</button>`;
            item.innerHTML = `
                <div class="vaga-header">
                    ${logoHtml}
                    <span class="vaga-time">${job.location}</span>
                </div>
                <h3>${job.title}</h3>
                <p class="vaga-empresa">${job.company}</p>
                <p class="vaga-desc">${job.description}</p>
                <div class="vaga-tags">
                    <span class="vaga-tag">${job.modality}</span>
                    <span class="vaga-tag">${job.city}</span>
                    <span class="vaga-tag">${job.level}</span>
                </div>
                <div class="vaga-actions">
                    ${applyButtonHtml}
                    <a href="vaga-detalhe.html?id=${job.id}" class="btn btn-outline-alt">Ver detalhes</a>
                </div>
            `;
            listWrapper.appendChild(item);
        });
    }

    function setupJobFilters() {
        if (!jobFilters || jobFilters.dataset.ready === 'true') return;

        const populateSelect = (select, values) => {
            if (!select) return;
            [...new Set(values)].filter(Boolean).sort((a, b) => a.localeCompare(b, 'pt-BR')).forEach(value => {
                const option = document.createElement('option');
                option.value = value;
                option.textContent = value;
                select.appendChild(option);
            });
        };

        populateSelect(jobAreaFilter, jobListings.map(job => job.type));
        populateSelect(jobCompanyFilter, jobListings.map(job => job.company));
        populateSelect(jobTitleFilter, jobListings.map(job => job.title));
        populateSelect(jobModalityFilter, jobListings.map(job => job.modality));
        populateSelect(jobLevelFilter, jobListings.map(job => job.level));
        populateSelect(jobLocationFilter, jobListings.map(job => job.city));

        jobFilters.addEventListener('submit', (event) => event.preventDefault());
        jobFilters.addEventListener('input', renderCompanies);
        jobFilters.addEventListener('change', renderCompanies);
        clearJobFilters?.addEventListener('click', () => {
            jobFilters.reset();
            renderCompanies();
        });
        document.getElementById('jobResultsBack')?.addEventListener('click', () => {
            jobFilters.reset();
            renderCompanies();
            companiesSection?.scrollIntoView({ behavior: 'smooth', block: 'start' });
        });
        jobFilters.dataset.ready = 'true';
    }

    function getFilteredJobs() {
        const searchTerm = normalizeText(jobSearch?.value).toLocaleLowerCase('pt-BR');
        const area = jobAreaFilter?.value || '';
        const company = jobCompanyFilter?.value || '';
        const title = jobTitleFilter?.value || '';
        const modality = jobModalityFilter?.value || '';
        const level = jobLevelFilter?.value || '';
        const location = jobLocationFilter?.value || '';
        const sortBy = jobSort?.value || 'default';

        const matches = jobListings.filter(job => {
            const searchableText = [job.title, job.company, job.description, job.type, job.city].join(' ').toLocaleLowerCase('pt-BR');
            return (!searchTerm || searchableText.includes(searchTerm))
                && (!area || job.type === area)
                && (!company || job.company === company)
                && (!title || job.title === title)
                && (!modality || job.modality === modality)
                && (!level || job.level === level)
                && (!location || job.city === location);
        });

        if (sortBy === 'title') return matches.sort((a, b) => a.title.localeCompare(b.title, 'pt-BR'));
        if (sortBy === 'company') return matches.sort((a, b) => a.company.localeCompare(b.company, 'pt-BR'));
        return matches;
    }

    function renderJobDetail() {
        const params = new URLSearchParams(window.location.search);
        const jobId = params.get('id');
        const job = jobListings.find(item => item.id === jobId);
        if (!job || !jobDetailContainer) {
            if (jobDetailContainer) jobDetailContainer.innerHTML = '<p>Vaga não encontrada.</p>';
            return;
        }
        const reqs = job.requirements || [];
        const bens = job.benefits || [];
        const skills = job.skills || [];
        const publishedLabel = job.publishedDate
            ? new Date(`${job.publishedDate}T00:00:00`).toLocaleDateString('pt-BR')
            : 'Não informada';
        const detailUser = getStoredUserData();
        const detailAlreadyApplied = detailUser
            ? getStoredApplications().some(app => app.userEmail === detailUser.email && app.jobId === job.id)
            : false;
        const detailApplyButtonHtml = detailAlreadyApplied
            ? `<button type="button" class="btn btn-outline-alt job-detail-apply-btn" disabled>Candidatura enviada</button>`
            : `<button id="btnApplyJob" class="btn btn-primary job-detail-apply-btn" data-job-id="${job.id}">Candidatar-se</button>`;

        const initials = (job.company.match(/[A-Za-zÀ-ÿ]+/g) || ['?']).map(word => word[0]).join('').slice(0, 2).toUpperCase();
        const logoHtml = job.logo
            ? `<img src="${job.logo}" alt="${job.company}" onerror="this.style.display='none'; this.nextElementSibling.style.display='flex';"><span class="company-logo-fallback" style="display:none;">${initials}</span>`
            : `<span class="company-logo-fallback">${initials}</span>`;

        jobDetailContainer.innerHTML = `
            <div class="job-detail-wrapper">
                <div class="job-detail-header">
                    <div class="job-detail-logo">${logoHtml}</div>
                    <div class="job-detail-heading">
                        <h1>${job.title}</h1>
                        <p class="job-detail-company-name">${job.company}</p>
                        <div class="job-detail-tags">
                            <span class="vaga-tag"><svg width="12" height="12" fill="currentColor" viewBox="0 0 16 16"><path d="M8 16s6-5.686 6-10A6 6 0 0 0 2 6c0 4.314 6 10 6 10zm0-7a3 3 0 1 1 0-6 3 3 0 0 1 0 6z"/></svg> ${job.location}</span>
                            <span class="vaga-tag"><svg width="12" height="12" fill="currentColor" viewBox="0 0 16 16"><path d="M6.5 1A1.5 1.5 0 0 0 5 2.5V3H3.5A1.5 1.5 0 0 0 2 4.5v8A1.5 1.5 0 0 0 3.5 14h9a1.5 1.5 0 0 0 1.5-1.5v-8A1.5 1.5 0 0 0 12.5 3H11v-.5A1.5 1.5 0 0 0 9.5 1h-3zM6 3v-.5a.5.5 0 0 1 .5-.5h3a.5.5 0 0 1 .5.5V3H6zM3.5 4h9a.5.5 0 0 1 .5.5V6h-10V4.5a.5.5 0 0 1 .5-.5zM3 7h10v5.5a.5.5 0 0 1-.5.5h-9a.5.5 0 0 1-.5-.5V7z"/></svg> ${job.modality}</span>
                            <span class="vaga-tag"><svg width="12" height="12" fill="currentColor" viewBox="0 0 16 16"><path d="M4.5 9.5a.5.5 0 0 1 .5-.5h6a.5.5 0 0 1 0 1H5a.5.5 0 0 1-.5-.5zM4 11.5a.5.5 0 0 1 .5-.5h7a.5.5 0 0 1 0 1h-7a.5.5 0 0 1-.5-.5z"/><path d="M8 1a2 2 0 0 1 2 2v1h1.5A1.5 1.5 0 0 1 13 5.5v7a1.5 1.5 0 0 1-1.5 1.5h-7A1.5 1.5 0 0 1 3 12.5v-7A1.5 1.5 0 0 1 4.5 4H6V3a2 2 0 0 1 2-2zm0 1a1 1 0 0 0-1 1v1h2V3a1 1 0 0 0-1-1zM4.5 5a.5.5 0 0 0-.5.5v7a.5.5 0 0 0 .5.5h7a.5.5 0 0 0 .5-.5v-7a.5.5 0 0 0-.5-.5h-7z"/></svg> ${job.contractType || 'Não informado'}</span>
                            <span class="vaga-tag"><svg width="12" height="12" fill="currentColor" viewBox="0 0 16 16"><path d="M3.5 0a.5.5 0 0 1 .5.5V1h8V.5a.5.5 0 0 1 1 0V1h.5A1.5 1.5 0 0 1 15 2.5v12a1.5 1.5 0 0 1-1.5 1.5h-11A1.5 1.5 0 0 1 1 14.5v-12A1.5 1.5 0 0 1 2.5 1H3V.5a.5.5 0 0 1 .5-.5zM2 4v10.5a.5.5 0 0 0 .5.5h11a.5.5 0 0 0 .5-.5V4H2z"/></svg> Publicada em ${publishedLabel}</span>
                        </div>
                    </div>
                </div>

                <div class="job-detail-layout">
                    <div class="job-detail-content">
                        <section class="job-detail-section">
                            <h3>Sobre a vaga</h3>
                            <p>${job.description}</p>
                        </section>
                        ${reqs.length ? `
                        <section class="job-detail-section">
                            <h3>Requisitos</h3>
                            <ul>${reqs.map(r => `<li>${r}</li>`).join('')}</ul>
                        </section>` : ''}
                        ${skills.length ? `
                        <section class="job-detail-section">
                            <h3>Competências desejadas</h3>
                            <div class="job-detail-chips">${skills.map(s => `<span class="job-skill-chip">${s}</span>`).join('')}</div>
                        </section>` : ''}
                        ${bens.length ? `
                        <section class="job-detail-section">
                            <h3>Benefícios</h3>
                            <ul>${bens.map(b => `<li>${b}</li>`).join('')}</ul>
                        </section>` : ''}
                        <section class="job-detail-section">
                            <h3>Informações adicionais</h3>
                            <ul>
                                <li><strong>Área:</strong> ${job.type}</li>
                                <li><strong>Nível:</strong> ${job.level || 'Não informado'}</li>
                            </ul>
                        </section>
                    </div>

                    <aside class="job-detail-sidebar">
                        <div class="job-detail-sidebar-card">
                            ${detailApplyButtonHtml}
                            <ul class="job-detail-summary-list">
                                <li><strong>Empresa</strong>${job.company}</li>
                                <li><strong>Local</strong>${job.location}</li>
                                <li><strong>Modalidade</strong>${job.modality}</li>
                                <li><strong>Tipo de contratação</strong>${job.contractType || 'Não informado'}</li>
                                <li><strong>Nível</strong>${job.level || 'Não informado'}</li>
                            </ul>
                        </div>
                    </aside>
                </div>
            </div>
        `;
        const btnApply = document.getElementById('btnApplyJob');
        if (btnApply) {
            btnApply.addEventListener('click', (e) => {
                e.preventDefault();
                openJobModal(job.id);
            });
        }
    }

    function renderApplicationStats(apps) {
        const statsContainer = document.getElementById('appStatsGrid');
        if (!statsContainer) return;
        const counts = {
            total: apps.length,
            sent: apps.filter(a => a.status === 'sent').length,
            review: apps.filter(a => a.status === 'review').length,
            interview: apps.filter(a => a.status === 'interview').length,
            approved: apps.filter(a => a.status === 'approved').length,
            closed: apps.filter(a => a.status === 'closed').length
        };
        const items = [
            { label: 'Total', value: counts.total },
            { label: 'Enviadas', value: counts.sent },
            { label: 'Em análise', value: counts.review },
            { label: 'Entrevistas', value: counts.interview },
            { label: 'Aprovadas', value: counts.approved },
            { label: 'Encerradas', value: counts.closed }
        ];
        statsContainer.innerHTML = items.map(item => `
            <div class="app-stat-card">
                <span class="app-stat-value">${item.value}</span>
                <span class="app-stat-label">${item.label}</span>
            </div>
        `).join('');
    }

    function renderMyApplications() {
        const container = myAppsContainer || document.querySelector('#myAppsContainer');
        if (!container) return;
        const apps = getStoredApplications().filter(app => {
            const user = getStoredUserData();
            return user && app.userEmail === user.email;
        });
        renderApplicationStats(apps);
        if (!apps.length) {
            container.innerHTML = '<div class="dash-card"><p>Você ainda não possui candidaturas. Explore vagas em <a href="empresas.html">Empresas</a>.</p></div>';
            return;
        }
        container.innerHTML = '';
        apps.forEach(app => {
            const status = APPLICATION_STATUS_LABELS[app.status] ? app.status : 'sent';
            const card = document.createElement('article');
            card.className = 'app-card';
            card.dataset.status = status;
            card.innerHTML = `
                <div class="app-info">
                    <h4>${app.title}</h4>
                    <div class="app-meta">
                        <span>${app.company}</span>
                        <span><svg width="14" height="14" fill="currentColor" viewBox="0 0 16 16" aria-hidden="true"><path d="M8 16s6-5.686 6-10A6 6 0 0 0 2 6c0 4.314 6 10 6 10zm0-7a3 3 0 1 1 0-6 3 3 0 0 1 0 6z"/></svg> ${app.location}</span>
                        <span><svg width="14" height="14" fill="currentColor" viewBox="0 0 16 16" aria-hidden="true"><path d="M3.5 0a.5.5 0 0 1 .5.5V1h8V.5a.5.5 0 0 1 1 0V1h.5A1.5 1.5 0 0 1 15 2.5v12a1.5 1.5 0 0 1-1.5 1.5h-11A1.5 1.5 0 0 1 1 14.5v-12A1.5 1.5 0 0 1 2.5 1H3V.5a.5.5 0 0 1 .5-.5zM2 4v10.5a.5.5 0 0 0 .5.5h11a.5.5 0 0 0 .5-.5V4H2z"/></svg> Inscrito em ${app.date}</span>
                    </div>
                </div>
                <div class="app-card-actions">
                    <div class="app-status status-${status}">${APPLICATION_STATUS_LABELS[status]}</div>
                    <a href="vaga-detalhe.html?id=${app.jobId}" class="btn btn-outline-alt">Ver detalhes</a>
                </div>
            `;
            container.appendChild(card);
        });
    }

    function populateProfileExtras() {
        const userData = getStoredUserData();
        if (!userData) return;
        if (profileCvLink) {
            if (userData.cvData && userData.cvName) {
                profileCvLink.href = userData.cvData;
                profileCvLink.download = userData.cvName;
                profileCvLink.textContent = `Baixar CV (${userData.cvName})`;
                profileCvLink.classList.remove('hidden');
            } else {
                profileCvLink.classList.add('hidden');
            }
        }
    }

    if (btnStartNow && !btnStartNow.dataset.bound) {
        btnStartNow.dataset.bound = 'true';
    }

    // --- 8. CHATBOT ORBIS ---
    const chatbotToggle = document.getElementById('chatbotToggle');
    const chatWindow = document.getElementById('chatWindow');
    const closeChat = document.getElementById('closeChat');
    const chatMessages = document.getElementById('chatMessages');
    const chatInput = document.getElementById('chatInput');
    const btnSendChat = document.getElementById('btnSendChat');

    if (chatbotToggle && chatWindow) {
        chatbotToggle.addEventListener('click', () => chatWindow.classList.toggle('active'));
        if (closeChat) closeChat.addEventListener('click', () => chatWindow.classList.remove('active'));

        const respostasBot = [
            { keys: ['candidatar', 'vaga', 'oportunidade', 'painel'], ans: "Escolha uma vaga no Painel de Oportunidades e clique em 'Candidatar-se'." },
            { keys: ['mentoria', 'orientação', 'currículo'], ans: "A mentoria oferece orientação profissional, revisão de currículo e preparação para entrevistas." },
            { keys: ['perfil', 'cadastrar', 'cadastro', 'criar'], ans: "Clique em 'Cadastre-se' no menu superior e preencha suas informações." },
            { keys: ['serviço', 'oferece', 'serviços'], ans: "Oferecemos mentoria, desenvolvimento profissional e uma comunidade para networking." },
            { keys: ['comunidade', 'entrar', 'networking', 'rede'], ans: "Acesse a seção Comunidade e clique em 'Entrar na Comunidade'." }
        ];

        function enviarMensagem() {
            const msg = chatInput.value.trim();
            if (!msg) return;
            chatMessages.innerHTML += `<div class="chat-bubble user-bubble">${msg}</div>`;
            chatInput.value = '';
            chatMessages.scrollTop = chatMessages.scrollHeight; // Auto-scroll
            setTimeout(() => {
                const resp = respostasBot.find(r => r.keys.some(k => msg.toLowerCase().includes(k)))?.ans || "Interessante! Você poderia me dar mais detalhes ou verificar a seção 'Serviços' para mais informações?";
                chatMessages.innerHTML += `<div class="chat-bubble bot-bubble">${resp}</div>`;
                chatMessages.scrollTop = chatMessages.scrollHeight;
            }, 700);
        }
        // Algumas páginas usam o chatbot via iframe e não possuem esses campos locais.
        if (btnSendChat && chatInput && chatMessages) {
            btnSendChat.addEventListener('click', enviarMensagem);
            chatInput.addEventListener('keypress', (e) => { if (e.key === 'Enter') enviarMensagem(); });
        }
    }

    // --- 8.5 LINKS SOCIAIS DO RODAPÉ (Instagram / TikTok) ---
    const footerInstagramLink = document.getElementById('footerInstagramLink');
    const footerTiktokLink = document.getElementById('footerTiktokLink');
    if (footerInstagramLink && INSTAGRAM_URL && INSTAGRAM_URL !== 'COLOCAR_LINK_AQUI') {
        footerInstagramLink.href = INSTAGRAM_URL;
    }
    if (footerTiktokLink && TIKTOK_URL && TIKTOK_URL !== 'COLOCAR_LINK_DO_TIKTOK_AQUI') {
        footerTiktokLink.href = TIKTOK_URL;
    }

    // --- 9. ACESSIBILIDADE: DALTONISMO ---
    const btnAccess = document.getElementById('btnAccessibility');
    const accessMenu = document.getElementById('accessibilityMenu');
    const closeAccessMenu = document.getElementById('closeAccessMenu');
    const toastNotification = document.getElementById('toastNotification');

    if (btnAccess && accessMenu) {
        btnAccess.addEventListener('click', (e) => {
            e.stopPropagation();
            accessMenu.classList.toggle('active');
        });
        window.addEventListener('click', (e) => {
            if (!accessMenu.contains(e.target) && !btnAccess.contains(e.target)) {
                accessMenu.classList.remove('active');
            }
        });
    }

    if (closeAccessMenu && accessMenu) {
        closeAccessMenu.addEventListener('click', () => {
            accessMenu.classList.remove('active');
        });
    }

    function showAccessToast(message) {
        if (!toastNotification) return;
        toastNotification.textContent = message;
        toastNotification.classList.add('show');
        setTimeout(() => { toastNotification.classList.remove('show'); }, 3000);
    }

    function setDaltonismMode(mode, modeName) {
        document.body.classList.remove('protanopia', 'deuteranopia', 'tritanopia');
        if (mode !== 'normal') { document.body.classList.add(mode); }
        localStorage.setItem('orbis_daltonism', mode);
        showAccessToast(`Modo: ${modeName} ativado.`);
        if (accessMenu) accessMenu.classList.remove('active');
    }

    const savedDaltonism = localStorage.getItem('orbis_daltonism');
    if (savedDaltonism && savedDaltonism !== 'normal') { document.body.classList.add(savedDaltonism); }

    // Configurando Eventos de clique para os botões do Menu
    const btnNormal = document.getElementById('btn-mode-normal');
    if (btnNormal) btnNormal.addEventListener('click', () => setDaltonismMode('normal', 'Normal'));
    if (document.getElementById('btn-mode-protanopia')) document.getElementById('btn-mode-protanopia').addEventListener('click', () => setDaltonismMode('protanopia', 'Protanopia'));
    if (document.getElementById('btn-mode-deuteranopia')) document.getElementById('btn-mode-deuteranopia').addEventListener('click', () => setDaltonismMode('deuteranopia', 'Deuteranopia'));
    if (document.getElementById('btn-mode-tritanopia')) document.getElementById('btn-mode-tritanopia').addEventListener('click', () => setDaltonismMode('tritanopia', 'Tritanopia'));

    // --- 9.1. TAMANHO DA FONTE ---
    const btnFontIncrease = document.getElementById('btnFontIncrease');
    const btnFontDecrease = document.getElementById('btnFontDecrease');
    const btnFontDefault = document.getElementById('btnFontDefault');
    const rootElement = document.documentElement; // tag html

    let currentFontScale = parseInt(localStorage.getItem('orbis_font_scale')) || 100;
    const MAX_FONT_SCALE = 130;
    const MIN_FONT_SCALE = 80;
    const FONT_STEP = 10;

    function applyFontScale(scale, showToast = true) {
        const isIncreasing = scale > currentFontScale;
        const isDecreasing = scale < currentFontScale;
        
        currentFontScale = scale;
        rootElement.style.fontSize = `${scale}%`;
        localStorage.setItem('orbis_font_scale', scale);
        
        if (showToast) {
            if (scale === 100) {
                showAccessToast("Fonte restaurada");
            } else if (isIncreasing) {
                showAccessToast("Fonte aumentada");
            } else if (isDecreasing) {
                showAccessToast("Fonte reduzida");
            }
        }
    }

    if (currentFontScale !== 100) {
        rootElement.style.fontSize = `${currentFontScale}%`;
    }

    if (btnFontIncrease) {
        btnFontIncrease.addEventListener('click', () => {
            if (currentFontScale < MAX_FONT_SCALE) applyFontScale(currentFontScale + FONT_STEP);
        });
    }
    if (btnFontDecrease) {
        btnFontDecrease.addEventListener('click', () => {
            if (currentFontScale > MIN_FONT_SCALE) applyFontScale(currentFontScale - FONT_STEP);
        });
    }
    if (btnFontDefault) {
        btnFontDefault.addEventListener('click', () => applyFontScale(100));
    }

    // --- 10. TEXT TO SPEECH (Leitura em Voz Alta) ---
    const btnTtsPlay = document.getElementById('btnTtsPlay');
    const btnTtsPause = document.getElementById('btnTtsPause');
    const btnTtsResume = document.getElementById('btnTtsResume');
    const btnTtsStop = document.getElementById('btnTtsStop');
    const ttsRate = document.getElementById('ttsRate');
    const ttsVolume = document.getElementById('ttsVolume');
    const ttsStatus = document.getElementById('ttsStatus');
    
    let synth = window.speechSynthesis;
    let ttsUtterances = [];

    // Carregar preferências salvas do TTS
    const savedRate = localStorage.getItem('orbis_tts_rate') || '1';
    const savedVolume = localStorage.getItem('orbis_tts_volume') || '1';
    if(ttsRate) ttsRate.value = savedRate;
    if(ttsVolume) ttsVolume.value = savedVolume;

    if(ttsRate) ttsRate.addEventListener('change', (e) => localStorage.setItem('orbis_tts_rate', e.target.value));
    if(ttsVolume) ttsVolume.addEventListener('change', (e) => localStorage.setItem('orbis_tts_volume', e.target.value));

    function getReadableElements() {
        const main = document.querySelector('main');
        if (!main) return [];
        // Pega todos os conteúdos semânticos principais
        return Array.from(main.querySelectorAll('h1, h2, h3, h4, p, li, .btn, a.terms-nav-link')).filter(el => {
            const style = window.getComputedStyle(el);
            return style.display !== 'none' && style.visibility !== 'hidden' && el.innerText.trim() !== '';
        });
    }

    function clearHighlight() {
        document.querySelectorAll('.tts-highlight').forEach(el => el.classList.remove('tts-highlight'));
    }

    function updateTtsStatus(text, show) {
        if (!ttsStatus) return;
        ttsStatus.textContent = text;
        if (show) ttsStatus.classList.remove('hidden');
        else ttsStatus.classList.add('hidden');
    }

    function playTTS() {
        synth.cancel(); // Para e limpa falas pendentes
        clearHighlight();
        ttsUtterances = [];
        
        const elements = getReadableElements();
        if (elements.length === 0) return;

        const rate = parseFloat(ttsRate ? ttsRate.value : 1);
        const volume = parseFloat(ttsVolume ? ttsVolume.value : 1);

        elements.forEach((el, index) => {
            const text = el.innerText.trim();
            if (text) {
                const utterance = new SpeechSynthesisUtterance(text);
                utterance.lang = 'pt-BR'; // Força sotaque brasileiro
                utterance.rate = rate;
                utterance.volume = volume;
                
                utterance.onstart = () => {
                    clearHighlight();
                    el.classList.add('tts-highlight');
                    const rect = el.getBoundingClientRect();
                    const isVisible = (rect.top >= 0 && rect.bottom <= (window.innerHeight || document.documentElement.clientHeight));
                    
                    // Rola a tela suavemente para acompanhar a leitura se o texto sumir da tela
                    if (!isVisible) el.scrollIntoView({ behavior: 'smooth', block: 'center' });
                };
                
                utterance.onend = () => {
                    el.classList.remove('tts-highlight');
                    if (index === elements.length - 1) { // Se for o último elemento
                        stopTTS();
                        showAccessToast('Leitura concluída.');
                    }
                };
                
                utterance.onerror = (e) => { el.classList.remove('tts-highlight'); };
                ttsUtterances.push(utterance);
            }
        });

        updateTtsStatus('Leitura em andamento...', true);
        if(ttsStatus) ttsStatus.style.animation = 'pulse 1.5s infinite';
        ttsUtterances.forEach(u => synth.speak(u));
    }

    function pauseTTS() { if (synth.speaking && !synth.paused) { synth.pause(); updateTtsStatus('Leitura pausada', true); if(ttsStatus) ttsStatus.style.animation = 'none'; } }
    function resumeTTS() { if (synth.paused) { synth.resume(); updateTtsStatus('Leitura em andamento...', true); if(ttsStatus) ttsStatus.style.animation = 'pulse 1.5s infinite'; } }
    function stopTTS() { synth.cancel(); clearHighlight(); updateTtsStatus('', false); }

    if(btnTtsPlay) btnTtsPlay.addEventListener('click', playTTS);
    if(btnTtsPause) btnTtsPause.addEventListener('click', pauseTTS);
    if(btnTtsResume) btnTtsResume.addEventListener('click', resumeTTS);
    if(btnTtsStop) btnTtsStop.addEventListener('click', stopTTS);

    // Segurança: se o usuário trocar de página durante a leitura, a voz não ficará rodando "fantasmas"
    window.addEventListener('beforeunload', stopTTS);

    // --- 11. SISTEMA DE NOTIFICAÇÕES ---
    const btnNotification = document.getElementById('btnNotification');
    const notificationMenu = document.getElementById('notificationMenu');
    const notificationBadge = document.getElementById('notificationBadge');
    const notificationList = document.getElementById('notificationList');
    const btnMarkAllRead = document.getElementById('btnMarkAllRead');

    // Notificações iniciais só a partir de ações do usuário
    const initialNotifications = [];

    // Carregar do Local Storage ou usar iniciais
    let notifications = JSON.parse(localStorage.getItem('orbis_notifications')) || initialNotifications;

    function saveNotifications() {
        localStorage.setItem('orbis_notifications', JSON.stringify(notifications));
    }

    function renderNotifications() {
        if (!notificationList) return;
        notificationList.innerHTML = '';
        let unreadCount = 0;

        notifications.forEach(notif => {
            if (!notif.read) unreadCount++;

            const item = document.createElement('div');
            item.className = `notif-item ${notif.read ? '' : 'unread'}`;
            item.innerHTML = `
                <span class="notif-title">${notif.title}</span>
                <span class="notif-desc">${notif.desc}</span>
                <span class="notif-time">${notif.time}</span>
            `;
            
            item.addEventListener('click', () => {
                if (!notif.read) {
                    notif.read = true;
                    saveNotifications();
                    renderNotifications();
                }
            });

            notificationList.appendChild(item);
        });

        if (notificationBadge && btnNotification) {
            if (unreadCount > 0) {
                notificationBadge.textContent = unreadCount;
                notificationBadge.classList.remove('hidden');
                btnNotification.classList.add('ringing');
            } else {
                notificationBadge.classList.add('hidden');
                btnNotification.classList.remove('ringing');
            }
        }
    }

    if (btnNotification && notificationMenu) {
        btnNotification.addEventListener('click', (e) => {
            e.stopPropagation();
            notificationMenu.classList.toggle('active');
            const profileDropdown = document.getElementById('profileDropdown');
            const accessMenu = document.getElementById('accessibilityMenu');
            if(profileDropdown) profileDropdown.classList.remove('active');
            if(accessMenu) accessMenu.classList.remove('active');
        });

        window.addEventListener('click', (e) => {
            if (!notificationMenu.contains(e.target) && !btnNotification.contains(e.target)) {
                notificationMenu.classList.remove('active');
            }
        });
    }

    if (btnMarkAllRead) {
        btnMarkAllRead.addEventListener('click', (e) => {
            e.stopPropagation();
            notifications.forEach(n => n.read = true);
            saveNotifications();
            renderNotifications();
        });
    }

    // Inicializar renderização na tela
    renderNotifications();

    // --- 12. LÓGICA DO PAINEL DO USUÁRIO (DASHBOARD) ---
    const dashWrapper = document.querySelector('.dashboard-wrapper');
    if (dashWrapper) {
        const userData = getStoredUserData();
        
        // Proteção: Redireciona para cadastro se não estiver logado
        if (!userData) {
            window.location.href = 'login.html';
        } else {
            // Preencher dados na página Perfil
            const pName = document.getElementById('dashProfileName');
            const pEmail = document.getElementById('dashProfileEmail');
            const pInitials = document.getElementById('dashProfileInitials');
            const pArea = document.getElementById('dashProfileArea');

            if (pName) pName.textContent = userData.nome;
            if (pEmail) pEmail.textContent = userData.email;
            if (pInitials) {
                if (userData.foto) {
                    pInitials.innerHTML = `<img src="${userData.foto}" alt="${userData.nome}" style="width:100%; height:100%; object-fit:cover; border-radius:50%;">`;
                } else {
                    pInitials.textContent = normalizeText(userData.nome).charAt(0).toUpperCase() || 'U';
                }
            }
            if (pArea) pArea.textContent = (normalizeText(userData.area).charAt(0).toUpperCase() + normalizeText(userData.area).slice(1)) || 'Não informado';
        }

        // Toggle do Menu Mobile do Dashboard
        const dashMenuToggle = document.getElementById('dashMenuToggle');
        const dashSidebar = document.getElementById('dashSidebar');
        if (dashMenuToggle && dashSidebar) {
            dashMenuToggle.addEventListener('click', () => { dashSidebar.classList.toggle('active'); });
            window.addEventListener('click', (e) => {
                if (!dashSidebar.contains(e.target) && !dashMenuToggle.contains(e.target)) {
                    dashSidebar.classList.remove('active');
                }
            });
        }

        // Logout pelo botão do Dashboard
        const btnDashboardLogout = document.getElementById('btnDashboardLogout');
        if (btnDashboardLogout) {
            btnDashboardLogout.addEventListener('click', (e) => {
                e.preventDefault();
                localStorage.removeItem('orbis_user');
                window.location.href = 'index.html';
            });
        }

        // Lógica de Filtros das Candidaturas
        const filterBtns = document.querySelectorAll('.filter-btn');
        filterBtns.forEach(btn => {
            btn.addEventListener('click', () => {
                filterBtns.forEach(b => b.classList.remove('active'));
                btn.classList.add('active');
                const filter = btn.getAttribute('data-filter');
                const appCards = document.querySelectorAll('.app-card');
                appCards.forEach(card => { card.style.display = (filter === 'all' || card.dataset.status === filter) ? 'flex' : 'none'; });
            });
        });
    }

    // ── ORBIS CAROUSEL (CLEAN & SQUARE DESIGN) ──────────────────
    const carousel     = document.getElementById('orbisCarousel');
    const track        = document.getElementById('orbisTrack');
    const prevBtn      = document.getElementById('orbisPrev');
    const nextBtn      = document.getElementById('orbisNext');
    const dotsWrapper  = document.getElementById('orbisDots');
    const vagasCard    = document.querySelector('.vagas-floating-card');

    // Renderiza o grupo de vagas em destaque do período atual ANTES de o
    // carrossel ler os slides do DOM (a lógica abaixo só lê `.orbis-slide`
    // que já existirem em `#orbisTrack` neste momento).
    renderFeaturedCarousel();

    if (carousel && track && prevBtn && nextBtn && dotsWrapper) {
        const slides       = Array.from(track.querySelectorAll('.orbis-slide'));
        const totalSlides  = slides.length;
        let currentIndex   = 0;
        let autoPlayTimer  = null;
        let isHovered      = false;
        let scrollAnimationFrame = null;

        /* ---- Slides visíveis de acordo com a largura da tela ---- */
        function getSlidesPerView() {
            const w = window.innerWidth;
            if (w <= 680)  return 1;
            if (w <= 1024) return 2;
            return 3;
        }

        /* ---- Máximo índice possível ---- */
        function maxIndex() {
            return Math.max(0, totalSlides - getSlidesPerView());
        }

        /* ---- Cálculo robusto da posição de deslocamento do slide ---- */
        function getSlideOffset(targetIndex) {
            if (!slides[targetIndex] || !slides[0]) return 0;
            const rawOffset = slides[targetIndex].offsetLeft - slides[0].offsetLeft;
            if (rawOffset > 0 || targetIndex === 0) {
                return rawOffset;
            }
            // Fallback robusto baseado no tamanho dos cards
            const firstRect = slides[0].getBoundingClientRect();
            const trackStyle = window.getComputedStyle(track);
            const gap = parseFloat(trackStyle.gap || trackStyle.gridGap || '20') || 20;
            return targetIndex * (firstRect.width + gap);
        }

        function animateCarouselTo(targetOffset) {
            if (scrollAnimationFrame) cancelAnimationFrame(scrollAnimationFrame);

            const initialOffset = carousel.scrollLeft;
            const distance = targetOffset - initialOffset;
            const duration = 450;
            const startTime = performance.now();
            const easeOutCubic = progress => 1 - Math.pow(1 - progress, 3);

            const step = now => {
                const progress = Math.min((now - startTime) / duration, 1);
                carousel.scrollLeft = initialOffset + distance * easeOutCubic(progress);
                if (progress < 1) scrollAnimationFrame = requestAnimationFrame(step);
                else scrollAnimationFrame = null;
            };

            scrollAnimationFrame = requestAnimationFrame(step);
        }

        /* ---- Mover para índice com suporte a loop circular infinito ---- */
        function goTo(idx) {
            const max = maxIndex();
            if (idx < 0) {
                currentIndex = max;
            } else if (idx > max) {
                currentIndex = 0;
            } else {
                currentIndex = idx;
            }

            const offset = getSlideOffset(currentIndex);
            // Usa a rolagem do próprio contêiner: evita que regras de layout
            // externas impeçam a transformação visual do trilho.
            track.style.transform = 'none';
            animateCarouselTo(offset);
            updateDots();
        }

        /* ---- Criar dots dinamicamente ---- */
        function buildDots() {
            dotsWrapper.innerHTML = '';
            const count = maxIndex() + 1;
            for (let i = 0; i < count; i++) {
                const dot = document.createElement('button');
                dot.type = 'button';
                dot.className = 'orbis-dot' + (i === currentIndex ? ' active' : '');
                dot.setAttribute('aria-label', `Ir para página ${i + 1} de vagas`);
                dot.addEventListener('click', (e) => {
                    e.preventDefault();
                    goTo(i);
                    if (!isHovered) restartAutoPlay();
                });
                dotsWrapper.appendChild(dot);
            }
        }

        /* ---- Atualizar estado ativo dos dots ---- */
        function updateDots() {
            const dots = dotsWrapper.querySelectorAll('.orbis-dot');
            dots.forEach((d, i) => d.classList.toggle('active', i === currentIndex));
        }

        /* ---- Auto-play estritamente pausado com mouse em cima ---- */
        function startAutoPlay() {
            if (autoPlayTimer) clearInterval(autoPlayTimer);
            if (isHovered) return;
            autoPlayTimer = setInterval(() => {
                if (!isHovered) {
                    goTo(currentIndex + 1);
                }
            }, 4500);
        }

        function stopAutoPlay() {
            if (autoPlayTimer) {
                clearInterval(autoPlayTimer);
                autoPlayTimer = null;
            }
        }

        function restartAutoPlay() {
            stopAutoPlay();
            if (!isHovered) startAutoPlay();
        }

        /* ---- Botão Anterior (Esquerda) com Loop Circular Incondicional ---- */
        prevBtn.addEventListener('click', (e) => {
            e.preventDefault();
            e.stopPropagation();
            goTo(currentIndex - 1);
            if (!isHovered) restartAutoPlay();
        });

        /* ---- Botão Próximo (Direita) com Loop Circular Incondicional ---- */
        nextBtn.addEventListener('click', (e) => {
            e.preventDefault();
            e.stopPropagation();
            goTo(currentIndex + 1);
            if (!isHovered) restartAutoPlay();
        });

        /* ---- Teclado (acessibilidade) ---- */
        carousel.setAttribute('tabindex', '0');
        carousel.addEventListener('keydown', e => {
            if (e.key === 'ArrowLeft')  { e.preventDefault(); goTo(currentIndex - 1); if (!isHovered) restartAutoPlay(); }
            if (e.key === 'ArrowRight') { e.preventDefault(); goTo(currentIndex + 1); if (!isHovered) restartAutoPlay(); }
        });

        /* ---- Pausa no hover garantida em toda a seção de vagas ---- */
        const hoverTarget = vagasCard || carousel;
        hoverTarget.addEventListener('mouseenter', () => {
            isHovered = true;
            stopAutoPlay();
        });

        hoverTarget.addEventListener('mouseleave', () => {
            isHovered = false;
            startAutoPlay();
        });

        /* ---- Touch / Swipe para Mobile ---- */
        let touchStartX = 0;
        let touchDeltaX = 0;

        carousel.addEventListener('touchstart', e => {
            touchStartX = e.touches[0].clientX;
            stopAutoPlay();
        }, { passive: true });

        carousel.addEventListener('touchmove', e => {
            touchDeltaX = e.touches[0].clientX - touchStartX;
        }, { passive: true });

        carousel.addEventListener('touchend', () => {
            if (Math.abs(touchDeltaX) > 40) {
                goTo(currentIndex + (touchDeltaX < 0 ? 1 : -1));
            }
            touchDeltaX = 0;
            if (!isHovered) startAutoPlay();
        });

        /* ---- Responsividade ao redimensionar tela ---- */
        let resizeTimer = null;
        window.addEventListener('resize', () => {
            clearTimeout(resizeTimer);
            resizeTimer = setTimeout(() => {
                buildDots();
                goTo(Math.min(currentIndex, maxIndex()));
            }, 80);
        });

        /* ---- Inicialização ---- */
        buildDots();
        goTo(0);
        startAutoPlay();
    }

    // ── DESENVOLVIMENTO DE HABILIDADES ──────────────────────────
    const skillProgressGrid = document.getElementById('skillProgressGrid');
    const skillCategoryGrids = document.querySelectorAll('[data-category-grid]');

    if (skillProgressGrid || skillCategoryGrids.length) {
        const SKILL_CATALOG = [
            { id: 'comunicacao-profissional', category: 'comunicacao', name: 'Comunicação profissional', level: 'basico', desc: 'Estruture ideias com clareza e adapte sua comunicação a diferentes públicos.', icon: '<path d="M5 8a1 1 0 1 1-2 0 1 1 0 0 1 2 0m4 0a1 1 0 1 1-2 0 1 1 0 0 1 2 0m3 1a1 1 0 1 0 0-2 1 1 0 0 0 0 2"/><path d="m2.165 15.803.02-.004c1.83-.363 2.948-.842 3.468-1.105A9 9 0 0 0 8 15c4.418 0 8-3.134 8-7s-3.582-7-8-7-8 3.134-8 7c0 1.76.743 3.37 1.97 4.6a10.4 10.4 0 0 1-.524 2.318l-.003.011a11 11 0 0 1-.244.637c-.079.186.074.394.273.362a22 22 0 0 0 .693-.125m.8-3.108a1 1 0 0 0-.287-.801C1.618 10.83 1 9.468 1 8c0-3.192 3.004-6 7-6s7 2.808 7 6-3.004 6-7 6a8 8 0 0 1-2.088-.272 1 1 0 0 0-.711.074c-.387.196-1.24.57-2.634.893a11 11 0 0 0 .398-2"/>' , detail: { why: 'Uma comunicação clara evita retrabalho e mal-entendidos, e fortalece sua imagem profissional.', how: 'Pratique resumir suas ideias em poucas frases antes de falar ou escrever, e peça feedback sobre sua clareza.', tip: 'Antes de enviar uma mensagem importante, releia pensando: a pessoa que vai ler tem todo o contexto que eu tenho?' }},
            { id: 'oratoria', category: 'comunicacao', name: 'Oratória', level: 'intermediario', desc: 'Desenvolva confiança e fluência para se expressar em apresentações e reuniões.', icon: '<path d="M3.5 6.5A.5.5 0 0 1 4 7v1a4 4 0 0 0 8 0V7a.5.5 0 0 1 1 0v1a5 5 0 0 1-4.5 4.975V15h3a.5.5 0 0 1 0 1h-7a.5.5 0 0 1 0-1h3v-2.025A5 5 0 0 1 3 8V7a.5.5 0 0 1 .5-.5"/><path d="M10 8a2 2 0 1 1-4 0V3a2 2 0 1 1 4 0zM8 0a3 3 0 0 0-3 3v5a3 3 0 0 0 6 0V3a3 3 0 0 0-3-3"/>' , detail: { why: 'Falar bem em público aumenta sua confiança e abre espaço para liderança e reconhecimento.', how: 'Grave-se falando sobre um tema e assista depois, ou pratique pequenas apresentações no dia a dia.', tip: 'Respire fundo antes de comecar e fale um pouco mais devagar do que parece necessario.' }},
            { id: 'escrita-profissional', category: 'comunicacao', name: 'Escrita profissional', level: 'basico', desc: 'Escreva e-mails, relatórios e mensagens de forma clara e objetiva.', icon: '<path d="M15.502 1.94a.5.5 0 0 1 0 .706L14.459 3.69l-2-2L13.502.646a.5.5 0 0 1 .707 0zm-1.75 2.456-2-2L4.939 9.21a.5.5 0 0 0-.121.196l-.805 2.414a.25.25 0 0 0 .316.316l2.414-.805a.5.5 0 0 0 .196-.12z"/><path fill-rule="evenodd" d="M1 13.5A1.5 1.5 0 0 0 2.5 15h11a1.5 1.5 0 0 0 1.5-1.5v-6a.5.5 0 0 0-1 0v6a.5.5 0 0 1-.5.5h-11a.5.5 0 0 1-.5-.5v-11a.5.5 0 0 1 .5-.5H9a.5.5 0 0 0 0-1H2.5A1.5 1.5 0 0 0 1 2.5z"/>' , detail: { why: 'E-mails e relatórios bem escritos economizam tempo e reduzem ruídos na comunicação com colegas e clientes.', how: 'Estruture seus textos com início (contexto), meio (informação principal) e fim (próximos passos).', tip: 'Releia sempre antes de enviar e corte frases que não agregam informação.' }},

            { id: 'organizacao', category: 'gestao', name: 'Organização', level: 'basico', desc: 'Estruture tarefas e prioridades para manter o controle da sua rotina.', icon: '<path fill-rule="evenodd" d="M2 2.5a.5.5 0 0 0-.5.5v1a.5.5 0 0 0 .5.5h1a.5.5 0 0 0 .5-.5V3a.5.5 0 0 0-.5-.5zM3 3H2v1h1z"/><path d="M5 3.5a.5.5 0 0 1 .5-.5h9a.5.5 0 0 1 0 1h-9a.5.5 0 0 1-.5-.5M5.5 7a.5.5 0 0 0 0 1h9a.5.5 0 0 0 0-1zm0 4a.5.5 0 0 0 0 1h9a.5.5 0 0 0 0-1z"/><path fill-rule="evenodd" d="M1.5 7a.5.5 0 0 1 .5-.5h1a.5.5 0 0 1 .5.5v1a.5.5 0 0 1-.5.5H2a.5.5 0 0 1-.5-.5zM2 7h1v1H2zm0 3.5a.5.5 0 0 0-.5.5v1a.5.5 0 0 0 .5.5h1a.5.5 0 0 0 .5-.5v-1a.5.5 0 0 0-.5-.5zm1 .5H2v1h1z"/>' , detail: { why: 'Manter tarefas organizadas reduz o estresse e evita que prazos importantes sejam esquecidos.', how: 'Liste suas tarefas diárias por prioridade e revise a lista no início e no fim do dia.', tip: 'Use uma regra simples: se leva menos de 2 minutos, faça na hora.' }},
            { id: 'gestao-do-tempo', category: 'gestao', name: 'Gestão do tempo', level: 'intermediario', desc: 'Planeje seu tempo com foco no que realmente importa.', icon: '<path d="M8.5 5.5a.5.5 0 0 0-1 0v3.362l-1.429 2.38a.5.5 0 1 0 .858.515l1.5-2.5A.5.5 0 0 0 8.5 9z"/><path d="M6.5 0a.5.5 0 0 0 0 1H7v1.07a7.001 7.001 0 0 0-3.273 12.474l-.602.602a.5.5 0 0 0 .707.708l.746-.746A6.97 6.97 0 0 0 8 16a6.97 6.97 0 0 0 3.422-.892l.746.746a.5.5 0 0 0 .707-.708l-.601-.602A7.001 7.001 0 0 0 9 2.07V1h.5a.5.5 0 0 0 0-1zm1.038 3.018a6 6 0 0 1 .924 0 6 6 0 1 1-.924 0M0 3.5c0 .753.333 1.429.86 1.887A8.04 8.04 0 0 1 4.387 1.86 2.5 2.5 0 0 0 0 3.5M13.5 1c-.753 0-1.429.333-1.887.86a8.04 8.04 0 0 1 3.527 3.527A2.5 2.5 0 0 0 13.5 1"/>' , detail: { why: 'Saber priorizar o que é importante evita a sensação de estar sempre correndo atrás do prazo.', how: 'Separe blocos de tempo no seu dia para as tarefas que exigem mais concentração.', tip: 'Evite abrir e-mail ou redes sociais logo ao começar uma tarefa importante.' }},
            { id: 'produtividade', category: 'gestao', name: 'Produtividade', level: 'intermediario', desc: 'Elimine distrações e aumente sua entrega com métodos práticos.', icon: '<path d="M8 4a.5.5 0 0 1 .5.5V6a.5.5 0 0 1-1 0V4.5A.5.5 0 0 1 8 4M3.732 5.732a.5.5 0 0 1 .707 0l.915.914a.5.5 0 1 1-.708.708l-.914-.915a.5.5 0 0 1 0-.707M2 10a.5.5 0 0 1 .5-.5h1.586a.5.5 0 0 1 0 1H2.5A.5.5 0 0 1 2 10m9.5 0a.5.5 0 0 1 .5-.5h1.5a.5.5 0 0 1 0 1H12a.5.5 0 0 1-.5-.5m.754-4.246a.39.39 0 0 0-.527-.02L7.547 9.31a.91.91 0 1 0 1.302 1.258l3.434-4.297a.39.39 0 0 0-.029-.518z"/><path fill-rule="evenodd" d="M0 10a8 8 0 1 1 15.547 2.661c-.442 1.253-1.845 1.602-2.932 1.25C11.309 13.488 9.475 13 8 13c-1.474 0-3.31.488-4.615.911-1.087.352-2.49.003-2.932-1.25A8 8 0 0 1 0 10m8-7a7 7 0 0 0-6.603 9.329c.203.575.923.876 1.68.63C4.397 12.533 6.358 12 8 12s3.604.532 4.923.96c.757.245 1.477-.056 1.68-.631A7 7 0 0 0 8 3"/>' , detail: { why: 'Produtividade não é fazer mais coisas, e sim entregar o que realmente importa com menos esforço desperdiçado.', how: 'Elimine distrações durante blocos de foco e revise periodicamente o que consome seu tempo sem necessidade.', tip: 'Experimente 25 minutos de foco seguidos de uma pequena pausa.' }},
            { id: 'planejamento', category: 'gestao', name: 'Planejamento', level: 'basico', desc: 'Defina metas claras e organize os passos para alcançá-las.', icon: '<path fill-rule="evenodd" d="M2 2.5a.5.5 0 0 0-.5.5v1a.5.5 0 0 0 .5.5h1a.5.5 0 0 0 .5-.5V3a.5.5 0 0 0-.5-.5zM3 3H2v1h1zm5.354.354a.5.5 0 0 0-.708-.708L6.5 4.793l-.646-.647a.5.5 0 1 0-.708.708l1 1a.5.5 0 0 0 .708 0zM2 6.5a.5.5 0 0 0-.5.5v1a.5.5 0 0 0 .5.5h1a.5.5 0 0 0 .5-.5v-1a.5.5 0 0 0-.5-.5zM3 7H2v1h1zm5.354.354a.5.5 0 1 0-.708-.708L6.5 8.793l-.646-.647a.5.5 0 1 0-.708.708l1 1a.5.5 0 0 0 .708 0zM2 10.5a.5.5 0 0 0-.5.5v1a.5.5 0 0 0 .5.5h1a.5.5 0 0 0 .5-.5v-1a.5.5 0 0 0-.5-.5zM3 11H2v1h1zm5.5-1a.5.5 0 0 0 0 1h5a.5.5 0 0 0 0-1zm0-4a.5.5 0 0 0 0 1h5a.5.5 0 0 0 0-1zm0-4a.5.5 0 0 0 0 1h5a.5.5 0 0 0 0-1z"/>' , detail: { why: 'Planejar seus passos evita retrabalho e ajuda a enxergar com clareza o caminho até um objetivo.', how: 'Divida metas grandes em etapas menores com prazos realistas.', tip: 'Revise seu plano semanalmente e ajuste o que não estiver funcionando.' }},
            { id: 'lideranca', category: 'gestao', name: 'Liderança', level: 'avancado', desc: 'Inspire e oriente equipes rumo a resultados consistentes.', icon: '<path d="M9.669.864 8 0 6.331.864l-1.858.282-.842 1.68-1.337 1.32L2.6 6l-.306 1.854 1.337 1.32.842 1.68 1.858.282L8 12l1.669-.864 1.858-.282.842-1.68 1.337-1.32L13.4 6l.306-1.854-1.337-1.32-.842-1.68zm1.196 1.193.684 1.365 1.086 1.072L12.387 6l.248 1.506-1.086 1.072-.684 1.365-1.51.229L8 10.874l-1.355-.702-1.51-.229-.684-1.365-1.086-1.072L3.614 6l-.25-1.506 1.087-1.072.684-1.365 1.51-.229L8 1.126l1.356.702z"/><path d="M4 11.794V16l4-1 4 1v-4.206l-2.018.306L8 13.126 6.018 12.1z"/>' , detail: { why: 'Boas lideranças criam equipes mais engajadas e resultados mais consistentes ao longo do tempo.', how: 'Pratique ouvir sua equipe antes de decidir e dê feedback claro e frequente.', tip: 'Reconheça publicamente um bom trabalho — isso motiva mais do que parece.' }},

            { id: 'trabalho-em-equipe', category: 'relacionamento', name: 'Trabalho em equipe', level: 'basico', desc: 'Colabore de forma efetiva, unindo pessoas em torno de um objetivo comum.', icon: '<path d="M15 14s1 0 1-1-1-4-5-4-5 3-5 4 1 1 1 1zm-7.978-1L7 12.996c.001-.264.167-1.03.76-1.72C8.312 10.629 9.282 10 11 10c1.717 0 2.687.63 3.24 1.276.593.69.758 1.457.76 1.72l-.008.002-.014.002zM11 7a2 2 0 1 0 0-4 2 2 0 0 0 0 4m3-2a3 3 0 1 1-6 0 3 3 0 0 1 6 0M6.936 9.28a6 6 0 0 0-1.23-.247A7 7 0 0 0 5 9c-4 0-5 3-5 4q0 1 1 1h4.216A2.24 2.24 0 0 1 5 13c0-1.01.377-2.042 1.09-2.904.243-.294.526-.569.846-.816M4.92 10A5.5 5.5 0 0 0 4 13H1c0-.26.164-1.03.76-1.724.545-.636 1.492-1.256 3.16-1.275ZM1.5 5.5a3 3 0 1 1 6 0 3 3 0 0 1-6 0m3-2a2 2 0 1 0 0 4 2 2 0 0 0 0-4"/>' , detail: { why: 'Empresas valorizam profissionais que somam com o grupo, não apenas resultados individuais.', how: 'Esteja aberto a ideias diferentes das suas e comunique dificuldades cedo, antes que virem problemas.', tip: 'Pergunte \'como posso ajudar?\' quando perceber um colega sobrecarregado.' }},
            { id: 'inteligencia-emocional', category: 'relacionamento', name: 'Inteligência emocional', level: 'intermediario', desc: 'Lide com estresse e desafios profissionais de forma mais equilibrada.', icon: '<path d="M2 6a6 6 0 1 1 10.174 4.31c-.203.196-.359.4-.453.619l-.762 1.769A.5.5 0 0 1 10.5 13a.5.5 0 0 1 0 1 .5.5 0 0 1 0 1l-.224.447a1 1 0 0 1-.894.553H6.618a1 1 0 0 1-.894-.553L5.5 15a.5.5 0 0 1 0-1 .5.5 0 0 1 0-1 .5.5 0 0 1-.46-.302l-.761-1.77a2 2 0 0 0-.453-.618A5.98 5.98 0 0 1 2 6m6-5a5 5 0 0 0-3.479 8.592c.263.254.514.564.676.941L5.83 12h4.342l.632-1.467c.162-.377.413-.687.676-.941A5 5 0 0 0 8 1"/>' , detail: { why: 'Lidar bem com pressão e emoções evita conflitos desnecessários e melhora suas relações no trabalho.', how: 'Perceba o que sente antes de reagir e busque entender o ponto de vista da outra pessoa.', tip: 'Antes de responder algo no calor do momento, respire e conte até 5.' }},

            { id: 'curriculo', category: 'carreira', name: 'Currículo', level: 'basico', desc: 'Construa um currículo claro, objetivo e alinhado ao mercado.', icon: '<path d="M5.5 7a.5.5 0 0 0 0 1h5a.5.5 0 0 0 0-1zM5 9.5a.5.5 0 0 1 .5-.5h5a.5.5 0 0 1 0 1h-5a.5.5 0 0 1-.5-.5m0 2a.5.5 0 0 1 .5-.5h2a.5.5 0 0 1 0 1h-2a.5.5 0 0 1-.5-.5"/><path d="M9.5 0H4a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h8a2 2 0 0 0 2-2V4.5zm0 1v2A1.5 1.5 0 0 0 11 4.5h2V14a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V2a1 1 0 0 1 1-1z"/>' , detail: { why: 'Um currículo claro é muitas vezes o primeiro contato entre você e uma oportunidade — ele precisa comunicar bem em poucos segundos.', how: 'Destaque resultados e responsabilidades reais, e adapte o currículo para cada vaga.', tip: 'Evite textos genéricos demais; seja específico sobre o que você fez.' }},
            { id: 'entrevistas', category: 'carreira', name: 'Entrevistas', level: 'intermediario', desc: 'Prepare-se para responder com confiança nos processos seletivos.', icon: '<path fill-rule="evenodd" d="M10.854 7.146a.5.5 0 0 1 0 .708l-3 3a.5.5 0 0 1-.708 0l-1.5-1.5a.5.5 0 1 1 .708-.708L7.5 9.793l2.646-2.647a.5.5 0 0 1 .708 0"/><path d="M4 1.5H3a2 2 0 0 0-2 2V14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V3.5a2 2 0 0 0-2-2h-1v1h1a1 1 0 0 1 1 1V14a1 1 0 0 1-1 1H3a1 1 0 0 1-1-1V3.5a1 1 0 0 1 1-1h1z"/><path d="M9.5 1a.5.5 0 0 1 .5.5v1a.5.5 0 0 1-.5.5h-3a.5.5 0 0 1-.5-.5v-1a.5.5 0 0 1 .5-.5zm-3-1A1.5 1.5 0 0 0 5 1.5v1A1.5 1.5 0 0 0 6.5 4h3A1.5 1.5 0 0 0 11 2.5v-1A1.5 1.5 0 0 0 9.5 0z"/>' , detail: { why: 'Uma boa entrevista mostra não só sua experiência, mas como você pensa e se comunica sob pressão.', how: 'Treine respostas para perguntas comuns e prepare exemplos reais de situações que viveu.', tip: 'Chegue com 2 ou 3 perguntas prontas para fazer ao entrevistador.' }},
            { id: 'linkedin', category: 'carreira', name: 'LinkedIn', level: 'basico', desc: 'Fortaleça seu perfil e sua presença profissional online.', icon: '<path d="M0 1.146C0 .513.526 0 1.175 0h13.65C15.474 0 16 .513 16 1.146v13.708c0 .633-.526 1.146-1.175 1.146H1.175C.526 16 0 15.487 0 14.854zm4.943 12.248V6.169H2.542v7.225zm-1.2-8.212c.837 0 1.358-.554 1.358-1.248-.015-.709-.52-1.248-1.342-1.248S2.4 3.226 2.4 3.934c0 .694.521 1.248 1.327 1.248zm4.908 8.212V9.359c0-.216.016-.432.08-.586.173-.431.568-.878 1.232-.878.869 0 1.216.662 1.216 1.634v3.865h2.401V9.25c0-2.22-1.184-3.252-2.764-3.252-1.274 0-1.845.7-2.165 1.193v.025h-.016l.016-.025V6.169h-2.4c.03.678 0 7.225 0 7.225z"/>' , detail: { why: 'Um perfil profissional bem cuidado aumenta suas chances de ser encontrado por recrutadores.', how: 'Mantenha experiências atualizadas e escreva um resumo claro sobre o que você busca.', tip: 'Interaja com publicações da sua área — isso aumenta sua visibilidade.' }},
            { id: 'networking', category: 'carreira', name: 'Networking', level: 'intermediario', desc: 'Construa e mantenha relações profissionais relevantes.', icon: '<path fill-rule="evenodd" d="M6 3.5A1.5 1.5 0 0 1 7.5 2h1A1.5 1.5 0 0 1 10 3.5v1A1.5 1.5 0 0 1 8.5 6v1H14a.5.5 0 0 1 .5.5v1a.5.5 0 0 1-1 0V8h-5v.5a.5.5 0 0 1-1 0V8h-5v.5a.5.5 0 0 1-1 0v-1A.5.5 0 0 1 2 7h5.5V6A1.5 1.5 0 0 1 6 4.5zM8.5 5a.5.5 0 0 0 .5-.5v-1a.5.5 0 0 0-.5-.5h-1a.5.5 0 0 0-.5.5v1a.5.5 0 0 0 .5.5zM0 11.5A1.5 1.5 0 0 1 1.5 10h1A1.5 1.5 0 0 1 4 11.5v1A1.5 1.5 0 0 1 2.5 14h-1A1.5 1.5 0 0 1 0 12.5zm1.5-.5a.5.5 0 0 0-.5.5v1a.5.5 0 0 0 .5.5h1a.5.5 0 0 0 .5-.5v-1a.5.5 0 0 0-.5-.5zm4.5.5A1.5 1.5 0 0 1 7.5 10h1a1.5 1.5 0 0 1 1.5 1.5v1A1.5 1.5 0 0 1 8.5 14h-1A1.5 1.5 0 0 1 6 12.5zm1.5-.5a.5.5 0 0 0-.5.5v1a.5.5 0 0 0 .5.5h1a.5.5 0 0 0 .5-.5v-1a.5.5 0 0 0-.5-.5zm4.5.5a1.5 1.5 0 0 1 1.5-1.5h1a1.5 1.5 0 0 1 1.5 1.5v1a1.5 1.5 0 0 1-1.5 1.5h-1a1.5 1.5 0 0 1-1.5-1.5zm1.5-.5a.5.5 0 0 0-.5.5v1a.5.5 0 0 0 .5.5h1a.5.5 0 0 0 .5-.5v-1a.5.5 0 0 0-.5-.5z"/>' , detail: { why: 'Muitas oportunidades surgem por indicação ou conexão, não apenas por candidaturas formais.', how: 'Mantenha contato genuíno com colegas e ex-colegas, sem esperar retorno imediato.', tip: 'Comece pequeno: reconecte com uma pessoa por semana.' }},
            { id: 'negociacao', category: 'carreira', name: 'Negociação', level: 'avancado', desc: 'Conduza conversas difíceis e chegue a acordos favoráveis para ambas as partes.', icon: '<path fill-rule="evenodd" d="M1 11.5a.5.5 0 0 0 .5.5h11.793l-3.147 3.146a.5.5 0 0 0 .708.708l4-4a.5.5 0 0 0 0-.708l-4-4a.5.5 0 0 0-.708.708L13.293 11H1.5a.5.5 0 0 0-.5.5m14-7a.5.5 0 0 1-.5.5H2.707l3.147 3.146a.5.5 0 1 1-.708.708l-4-4a.5.5 0 0 1 0-.708l4-4a.5.5 0 1 1 .708.708L2.707 4H14.5a.5.5 0 0 1 .5.5"/>' , detail: { why: 'Saber negociar ajuda tanto em propostas de trabalho quanto em decisões do dia a dia com colegas e fornecedores.', how: 'Prepare-se com dados antes de negociar e escute mais do que fale no início da conversa.', tip: 'Nunca aceite ou recuse uma proposta importante na hora; peça um tempo para pensar.' }},

            { id: 'ferramentas-digitais', category: 'tecnologia', name: 'Ferramentas digitais', level: 'basico', desc: 'Domine ferramentas essenciais para o dia a dia profissional.', icon: '<path d="M13.5 3a.5.5 0 0 1 .5.5V11H2V3.5a.5.5 0 0 1 .5-.5zm-11-1A1.5 1.5 0 0 0 1 3.5V12h14V3.5A1.5 1.5 0 0 0 13.5 2zM0 12.5h16a1.5 1.5 0 0 1-1.5 1.5h-13A1.5 1.5 0 0 1 0 12.5"/>' , detail: { why: 'Dominar as ferramentas do dia a dia aumenta sua produtividade e reduz erros no trabalho.', how: 'Explore atalhos e funções básicas das ferramentas que já usa antes de aprender novas.', tip: 'Reserve 15 minutos por semana para aprender um recurso novo de uma ferramenta que já usa.' }},
            { id: 'organizacao-de-arquivos', category: 'tecnologia', name: 'Organização de arquivos', level: 'basico', desc: 'Mantenha documentos e informações organizados e acessíveis.', icon: '<path d="M1 3.5A1.5 1.5 0 0 1 2.5 2h2.764c.958 0 1.76.56 2.311 1.184C7.985 3.648 8.48 4 9 4h4.5A1.5 1.5 0 0 1 15 5.5v7a1.5 1.5 0 0 1-1.5 1.5h-11A1.5 1.5 0 0 1 1 12.5zM2.5 3a.5.5 0 0 0-.5.5V6h12v-.5a.5.5 0 0 0-.5-.5H9c-.964 0-1.71-.629-2.174-1.154C6.374 3.334 5.82 3 5.264 3zM14 7H2v5.5a.5.5 0 0 0 .5.5h11a.5.5 0 0 0 .5-.5z"/>' , detail: { why: 'Arquivos bem organizados economizam tempo e evitam perda de informações importantes.', how: 'Crie uma estrutura simples de pastas e nomeie arquivos de forma padronizada.', tip: 'Revise e limpe suas pastas periodicamente, não deixe acumular.' }},
            { id: 'seguranca-digital', category: 'tecnologia', name: 'Segurança digital', level: 'intermediario', desc: 'Proteja seus dados e informações no ambiente digital.', icon: '<path d="M8 0c-.69 0-1.843.265-2.928.56-1.11.3-2.229.655-2.887.87a1.54 1.54 0 0 0-1.044 1.262c-.596 4.477.787 7.795 2.465 9.99a11.8 11.8 0 0 0 2.517 2.453c.386.273.744.482 1.048.625.28.132.581.24.829.24s.548-.108.829-.24a7 7 0 0 0 1.048-.625 11.8 11.8 0 0 0 2.517-2.453c1.678-2.195 3.061-5.513 2.465-9.99a1.54 1.54 0 0 0-1.044-1.263 63 63 0 0 0-2.887-.87C9.843.266 8.69 0 8 0m0 5a1.5 1.5 0 0 1 .5 2.914V9.5a.5.5 0 0 1-1 0V7.914A1.5 1.5 0 0 1 8 5"/>' , detail: { why: 'Proteger seus dados evita prejuízos pessoais e profissionais, especialmente em ambientes de trabalho remoto.', how: 'Use senhas diferentes para cada serviço e ative a autenticação em duas etapas sempre que possível.', tip: 'Desconfie de links e anexos inesperados, mesmo de contatos conhecidos.' }},
            { id: 'programacao', category: 'tecnologia', name: 'Programação', level: 'avancado', desc: 'Compreenda lógica de programação e ferramentas de desenvolvimento.', icon: '<path fill-rule="evenodd" d="M10.478 1.647a.5.5 0 1 0-.956-.294l-4 13a.5.5 0 0 0 .956.294zM4.854 4.146a.5.5 0 0 1 0 .708L1.707 8l3.147 3.146a.5.5 0 0 1-.708.708l-3.5-3.5a.5.5 0 0 1 0-.708l3.5-3.5a.5.5 0 0 1 .708 0m6.292 0a.5.5 0 0 0 0 .708L14.293 8l-3.147 3.146a.5.5 0 0 0 .708.708l3.5-3.5a.5.5 0 0 0 0-.708l-3.5-3.5a.5.5 0 0 0-.708 0"/>' , detail: { why: 'Entender lógica de programação abre portas em áreas de tecnologia e ajuda a automatizar tarefas repetitivas.', how: 'Comece com pequenos projetos práticos em vez de tentar aprender toda a teoria de uma vez.', tip: 'Pratique um pouco todos os dias — consistência importa mais que sessões longas e raras.' }},
            { id: 'design', category: 'tecnologia', name: 'Design', level: 'intermediario', desc: 'Aplique princípios visuais para comunicar ideias de forma clara e atraente.', icon: '<path d="M1 2.5A1.5 1.5 0 0 1 2.5 1h3A1.5 1.5 0 0 1 7 2.5v3A1.5 1.5 0 0 1 5.5 7h-3A1.5 1.5 0 0 1 1 5.5zM2.5 2a.5.5 0 0 0-.5.5v3a.5.5 0 0 0 .5.5h3a.5.5 0 0 0 .5-.5v-3a.5.5 0 0 0-.5-.5zm6.5.5A1.5 1.5 0 0 1 10.5 1h3A1.5 1.5 0 0 1 15 2.5v3A1.5 1.5 0 0 1 13.5 7h-3A1.5 1.5 0 0 1 9 5.5zm1.5-.5a.5.5 0 0 0-.5.5v3a.5.5 0 0 0 .5.5h3a.5.5 0 0 0 .5-.5v-3a.5.5 0 0 0-.5-.5zM1 10.5A1.5 1.5 0 0 1 2.5 9h3A1.5 1.5 0 0 1 7 10.5v3A1.5 1.5 0 0 1 5.5 15h-3A1.5 1.5 0 0 1 1 13.5zm1.5-.5a.5.5 0 0 0-.5.5v3a.5.5 0 0 0 .5.5h3a.5.5 0 0 0 .5-.5v-3a.5.5 0 0 0-.5-.5zm6.5.5A1.5 1.5 0 0 1 10.5 9h3a1.5 1.5 0 0 1 1.5 1.5v3a1.5 1.5 0 0 1-1.5 1.5h-3A1.5 1.5 0 0 1 9 13.5zm1.5-.5a.5.5 0 0 0-.5.5v3a.5.5 0 0 0 .5.5h3a.5.5 0 0 0 .5-.5v-3a.5.5 0 0 0-.5-.5z"/>', detail: { why: 'Boas escolhas visuais ajudam suas ideias a serem compreendidas e lembradas com mais facilidade.', how: 'Estude princípios básicos como hierarquia, espaçamento e contraste antes de partir para ferramentas.', tip: 'Observe designs que você admira e tente entender por que eles funcionam.' } }
        ];

        const LEVEL_LABELS = { basico: 'Básico', intermediario: 'Intermediário', avancado: 'Avançado' };
        const SKILLS_STORAGE_KEY = 'orbis_skills_selected';
        const PROGRESS_STORAGE_KEY = 'orbis_skill_progress';
        const DEFAULT_SKILL_PROGRESS = [
            { name: 'Comunicação', value: 75 },
            { name: 'Trabalho em equipe', value: 60 },
            { name: 'Organização', value: 85 },
            { name: 'Inteligência emocional', value: 55 }
        ];

        function getSelectedSkills() {
            try {
                return JSON.parse(localStorage.getItem(SKILLS_STORAGE_KEY) || '[]');
            } catch (error) {
                return [];
            }
        }

        function saveSelectedSkills(list) {
            localStorage.setItem(SKILLS_STORAGE_KEY, JSON.stringify(list));
        }

        function getSkillProgress() {
            try {
                const stored = JSON.parse(localStorage.getItem(PROGRESS_STORAGE_KEY) || 'null');
                if (Array.isArray(stored) && stored.length) return stored;
            } catch (error) { /* usa o padrão abaixo */ }
            localStorage.setItem(PROGRESS_STORAGE_KEY, JSON.stringify(DEFAULT_SKILL_PROGRESS));
            return DEFAULT_SKILL_PROGRESS;
        }

        function renderSkillProgress() {
            if (!skillProgressGrid) return;
            const progress = getSkillProgress();
            skillProgressGrid.innerHTML = progress.map(item => `
                <div class="habilidades-progress-item">
                    <div class="habilidades-progress-info">
                        <span>${item.name}</span>
                        <span class="value">${item.value}%</span>
                    </div>
                    <div class="habilidades-progress-track">
                        <div class="habilidades-progress-fill" style="width: ${item.value}%;"></div>
                    </div>
                </div>
            `).join('');
        }

        function updatePlanSummary() {
            const summaryEl = document.getElementById('skillPlanSummary');
            if (!summaryEl) return;
            const count = getSelectedSkills().length;
            summaryEl.innerHTML = count
                ? `Você tem <strong>${count}</strong> ${count === 1 ? 'competência' : 'competências'} na sua trilha de desenvolvimento.`
                : 'Clique em "Desenvolver" nas competências que fazem sentido para o seu momento de carreira.';
        }

        function renderSkillCatalog() {
            const selected = new Set(getSelectedSkills());
            skillCategoryGrids.forEach(grid => {
                const category = grid.getAttribute('data-category-grid');
                const items = SKILL_CATALOG.filter(skill => skill.category === category);
                grid.innerHTML = items.map(skill => {
                    const isAdded = selected.has(skill.id);
                    return `
                        <div class="habilidades-card">
                            <div class="habilidades-card-icon"><svg width="22" height="22" fill="currentColor" viewBox="0 0 16 16" aria-hidden="true">${skill.icon}</svg></div>
                            <h3>${skill.name}</h3>
                            <p class="habilidades-card-desc">${skill.desc}</p>
                            ${skill.detail ? `<button type="button" class="habilidades-card-link" data-detail-id="${skill.id}"><svg width="12" height="12" fill="currentColor" viewBox="0 0 16 16" aria-hidden="true"><path d="M8 15A7 7 0 1 1 8 1a7 7 0 0 1 0 14zm0 1A8 8 0 1 0 8 0a8 8 0 0 1 0 16z"/><path d="m8.93 6.588-2.29.287-.082.38.45.083c.294.07.352.176.288.469l-.738 3.468c-.194.897.105 1.319.808 1.319.545 0 1.178-.252 1.465-.598l.088-.416c-.2.176-.492.246-.686.246-.275 0-.375-.193-.304-.533L8.93 6.588zM9 4.5a1 1 0 1 1-2 0 1 1 0 0 1 2 0z"/></svg> Saiba mais</button>` : ''}
                            <span class="habilidades-card-level ${skill.level}">${LEVEL_LABELS[skill.level]}</span>
                            <button type="button" class="habilidades-card-btn${isAdded ? ' added' : ''}" data-skill-id="${skill.id}">
                                ${isAdded
                                    ? '<svg width="14" height="14" fill="currentColor" viewBox="0 0 16 16" aria-hidden="true"><path d="M12.736 3.97a.733.733 0 0 1 1.047 0c.286.289.29.756.01 1.05L7.88 12.01a.733.733 0 0 1-1.065.02L3.217 8.384a.757.757 0 0 1 0-1.06.733.733 0 0 1 1.047 0l3.052 3.093 5.4-6.425z"/></svg> Adicionado'
                                    : '<svg width="14" height="14" fill="currentColor" viewBox="0 0 16 16" aria-hidden="true"><path d="M8 0a.5.5 0 0 1 .5.5v7h7a.5.5 0 0 1 0 1h-7v7a.5.5 0 0 1-1 0v-7h-7a.5.5 0 0 1 0-1h7v-7A.5.5 0 0 1 8 0z"/></svg> Desenvolver'}
                            </button>
                        </div>
                    `;
                }).join('');
            });
        }

        skillCategoryGrids.forEach(grid => {
            grid.addEventListener('click', (e) => {
                const detailBtn = e.target.closest('.habilidades-card-link');
                if (detailBtn) {
                    openSkillDetailModal(detailBtn.getAttribute('data-detail-id'));
                    return;
                }
                const btn = e.target.closest('.habilidades-card-btn');
                if (!btn) return;
                const skillId = btn.getAttribute('data-skill-id');
                const selected = getSelectedSkills();
                const idx = selected.indexOf(skillId);
                if (idx >= 0) {
                    selected.splice(idx, 1);
                } else {
                    selected.push(skillId);
                }
                saveSelectedSkills(selected);
                renderSkillCatalog();
                updatePlanSummary();
            });
        });

        function createSkillDetailModalDOM() {
            if (document.getElementById('skillDetailOverlay')) return;
            const overlay = document.createElement('div');
            overlay.id = 'skillDetailOverlay';
            overlay.className = 'job-modal-overlay hidden';
            overlay.innerHTML = `
                <div class="job-modal-card skill-detail-card">
                    <button type="button" class="job-modal-close" id="skillDetailCloseBtn" aria-label="Fechar modal">&times;</button>
                    <div class="skill-detail-header">
                        <div class="skill-detail-icon" id="skillDetailIcon"></div>
                        <div class="skill-detail-title-group">
                            <h2 id="skillDetailTitle">Competência</h2>
                            <span class="habilidades-card-level" id="skillDetailLevel"></span>
                        </div>
                    </div>
                    <div class="skill-detail-body">
                        <div class="skill-detail-section">
                            <h4>O que é</h4>
                            <p id="skillDetailWhat"></p>
                        </div>
                        <div class="skill-detail-section">
                            <h4>Por que é importante</h4>
                            <p id="skillDetailWhy"></p>
                        </div>
                        <div class="skill-detail-section">
                            <h4>Como desenvolver</h4>
                            <p id="skillDetailHow"></p>
                        </div>
                        <div class="skill-detail-section tip">
                            <h4><svg width="14" height="14" fill="currentColor" viewBox="0 0 16 16" aria-hidden="true"><path d="M2 6a6 6 0 1 1 10.174 4.31c-.203.196-.359.4-.453.619l-.762 1.769A.5.5 0 0 1 10.5 13a.5.5 0 0 1 0 1 .5.5 0 0 1 0 1l-.224.447a1 1 0 0 1-.894.553H6.618a1 1 0 0 1-.894-.553L5.5 15a.5.5 0 0 1 0-1 .5.5 0 0 1 0-1 .5.5 0 0 1-.46-.302l-.761-1.77a2 2 0 0 0-.453-.618A5.98 5.98 0 0 1 2 6m6-5a5 5 0 0 0-3.479 8.592c.263.254.514.564.676.941L5.83 12h4.342l.632-1.467c.162-.377.413-.687.676-.941A5 5 0 0 0 8 1"/></svg> Dica prática</h4>
                            <p id="skillDetailTip"></p>
                        </div>
                    </div>
                </div>
            `;
            document.body.appendChild(overlay);
            overlay.addEventListener('click', (e) => { if (e.target === overlay) closeSkillDetailModal(); });
            document.getElementById('skillDetailCloseBtn').addEventListener('click', closeSkillDetailModal);
            document.addEventListener('keydown', (e) => {
                if (e.key === 'Escape' && !overlay.classList.contains('hidden')) closeSkillDetailModal();
            });
        }

        function closeSkillDetailModal() {
            const overlay = document.getElementById('skillDetailOverlay');
            if (overlay) { overlay.classList.add('hidden'); document.body.style.overflow = ''; }
        }

        function openSkillDetailModal(skillId) {
            const skill = SKILL_CATALOG.find(s => s.id === skillId);
            if (!skill || !skill.detail) return;
            createSkillDetailModalDOM();
            document.getElementById('skillDetailIcon').innerHTML = `<svg width="24" height="24" fill="currentColor" viewBox="0 0 16 16" aria-hidden="true">${skill.icon}</svg>`;
            document.getElementById('skillDetailTitle').textContent = skill.name;
            const levelEl = document.getElementById('skillDetailLevel');
            levelEl.textContent = LEVEL_LABELS[skill.level];
            levelEl.className = `habilidades-card-level ${skill.level}`;
            document.getElementById('skillDetailWhat').textContent = skill.desc;
            document.getElementById('skillDetailWhy').textContent = skill.detail.why;
            document.getElementById('skillDetailHow').textContent = skill.detail.how;
            document.getElementById('skillDetailTip').textContent = skill.detail.tip;
            const overlay = document.getElementById('skillDetailOverlay');
            overlay.classList.remove('hidden');
            document.body.style.overflow = 'hidden';
        }

        renderSkillProgress();
        renderSkillCatalog();
        updatePlanSummary();
    }
    // ── FIM DESENVOLVIMENTO DE HABILIDADES ──────────────────────

    // ── ORIENTAÇÃO DE CARREIRA ───────────────────────────────────
    const careerDiagnosisForm = document.getElementById('careerDiagnosisForm');
    const careerChecklist = document.getElementById('careerChecklist');

    if (careerDiagnosisForm) {
        const DIAGNOSIS_KEY = 'orbis_career_diagnosis';
        const diagInterestsWrap = document.getElementById('diagInterests');
        const diagObjectivesWrap = document.getElementById('diagObjectives');
        const diagFormHint = document.getElementById('diagFormHint');
        const btnResetDiagnosis = document.getElementById('btnResetDiagnosis');
        const profileSummarySection = document.getElementById('profileSummarySection');
        const profileSummaryGrid = document.getElementById('profileSummaryGrid');
        const nextStepSection = document.getElementById('nextStepSection');
        const nextStepText = document.getElementById('nextStepText');
        const nextStepTags = document.getElementById('nextStepTags');

        function setupChipGroup(wrapper) {
            if (!wrapper) return;
            wrapper.addEventListener('click', (e) => {
                const chip = e.target.closest('.orientacao-chip');
                if (!chip) return;
                chip.classList.toggle('selected');
            });
        }
        setupChipGroup(diagInterestsWrap);
        setupChipGroup(diagObjectivesWrap);

        function getSelectedChips(wrapper) {
            if (!wrapper) return [];
            return Array.from(wrapper.querySelectorAll('.orientacao-chip.selected')).map(chip => chip.getAttribute('data-value'));
        }

        function setSelectedChips(wrapper, values) {
            if (!wrapper) return;
            const set = new Set(values || []);
            wrapper.querySelectorAll('.orientacao-chip').forEach(chip => {
                chip.classList.toggle('selected', set.has(chip.getAttribute('data-value')));
            });
        }

        function buildRecommendation(answers) {
            const focus = [];
            const addFocus = (label) => { if (!focus.includes(label)) focus.push(label); };

            if (answers.objectives.includes('Primeiro emprego') || answers.objectives.includes('Estágio') || answers.experience === 'Sem experiência profissional') {
                addFocus('construção de currículo');
                addFocus('preparação para entrevistas');
            }
            if (answers.objectives.includes('Recolocação') || answers.recolocacao === 'Sim') {
                addFocus('posicionamento profissional');
                addFocus('atualização de currículo');
            }
            if (answers.objectives.includes('Mudança de carreira') || answers.mudanca === 'Sim') {
                addFocus('identificação de competências transferíveis');
                addFocus('posicionamento profissional');
            }
            if (answers.objectives.includes('Preparação para entrevistas')) addFocus('preparação para entrevistas');
            if (answers.objectives.includes('Desenvolvimento de habilidades')) addFocus('desenvolvimento de habilidades');
            if (answers.objectives.includes('Crescimento profissional')) addFocus('comunicação e liderança');

            if (!focus.length) {
                addFocus('comunicação');
                addFocus('preparação para entrevistas');
                addFocus('posicionamento profissional');
            }

            const shown = focus.slice(0, 4);
            const text = `Seu perfil indica que você pode se beneficiar de desenvolvimento em ${shown.join(', ')}.`;
            return { text, tags: shown };
        }

        function renderSummary(answers) {
            if (!profileSummaryGrid) return;
            const rows = [
                { label: 'Nível de experiência', value: answers.experience },
                { label: 'Área de interesse principal', value: answers.area },
                { label: 'Primeiro emprego', value: answers.firstJob },
                { label: 'Recolocação', value: answers.recolocacao },
                { label: 'Mudança de carreira', value: answers.mudanca }
            ];
            let html = rows.map(row => `
                <div class="orientacao-summary-item">
                    <span class="label">${row.label}</span>
                    <span class="value">${row.value || 'Não informado'}</span>
                </div>
            `).join('');

            if (answers.interests && answers.interests.length) {
                html += `
                    <div class="orientacao-summary-item wide">
                        <span class="label">Áreas de interesse</span>
                        <div class="value-tags">${answers.interests.map(i => `<span>${i}</span>`).join('')}</div>
                    </div>
                `;
            }
            if (answers.objectives && answers.objectives.length) {
                html += `
                    <div class="orientacao-summary-item wide">
                        <span class="label">Objetivos profissionais</span>
                        <div class="value-tags">${answers.objectives.map(o => `<span>${o}</span>`).join('')}</div>
                    </div>
                `;
            }
            profileSummaryGrid.innerHTML = html;
        }

        function renderNextStep(answers) {
            if (!nextStepText || !nextStepTags) return;
            const rec = buildRecommendation(answers);
            nextStepText.textContent = rec.text;
            nextStepTags.innerHTML = rec.tags.map(tag => `<span class="orientacao-tag">${tag}</span>`).join('');
        }

        function showResults(answers) {
            renderSummary(answers);
            renderNextStep(answers);
            if (profileSummarySection) profileSummarySection.classList.remove('hidden');
            if (nextStepSection) nextStepSection.classList.remove('hidden');
            if (btnResetDiagnosis) btnResetDiagnosis.classList.remove('hidden');
        }

        function readAnswersFromForm() {
            return {
                experience: document.getElementById('diagExperience').value,
                area: document.getElementById('diagArea').value,
                firstJob: document.getElementById('diagFirstJob').value,
                recolocacao: document.getElementById('diagRecolocacao').value,
                mudanca: document.getElementById('diagMudanca').value,
                interests: getSelectedChips(diagInterestsWrap),
                objectives: getSelectedChips(diagObjectivesWrap)
            };
        }

        function fillFormFromAnswers(answers) {
            if (!answers) return;
            document.getElementById('diagExperience').value = answers.experience || '';
            document.getElementById('diagArea').value = answers.area || '';
            document.getElementById('diagFirstJob').value = answers.firstJob || '';
            document.getElementById('diagRecolocacao').value = answers.recolocacao || '';
            document.getElementById('diagMudanca').value = answers.mudanca || '';
            setSelectedChips(diagInterestsWrap, answers.interests);
            setSelectedChips(diagObjectivesWrap, answers.objectives);
        }

        careerDiagnosisForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const answers = readAnswersFromForm();

            if (!answers.experience || !answers.area || !answers.firstJob || !answers.recolocacao || !answers.mudanca) {
                if (diagFormHint) diagFormHint.textContent = 'Responda todas as perguntas para gerar o seu diagnóstico.';
                return;
            }
            if (!answers.interests.length) {
                if (diagFormHint) diagFormHint.textContent = 'Selecione ao menos uma área de interesse.';
                return;
            }
            if (!answers.objectives.length) {
                if (diagFormHint) diagFormHint.textContent = 'Selecione ao menos um objetivo profissional.';
                return;
            }

            if (diagFormHint) diagFormHint.textContent = '';
            localStorage.setItem(DIAGNOSIS_KEY, JSON.stringify(answers));
            showResults(answers);

            if (profileSummarySection) profileSummarySection.scrollIntoView({ behavior: 'smooth', block: 'start' });
        });

        if (btnResetDiagnosis) {
            btnResetDiagnosis.addEventListener('click', () => {
                localStorage.removeItem(DIAGNOSIS_KEY);
                careerDiagnosisForm.reset();
                setSelectedChips(diagInterestsWrap, []);
                setSelectedChips(diagObjectivesWrap, []);
                if (profileSummarySection) profileSummarySection.classList.add('hidden');
                if (nextStepSection) nextStepSection.classList.add('hidden');
                btnResetDiagnosis.classList.add('hidden');
                if (diagFormHint) diagFormHint.textContent = '';
                careerDiagnosisForm.scrollIntoView({ behavior: 'smooth', block: 'start' });
            });
        }

        // Restaura diagnóstico salvo, se existir
        try {
            const saved = JSON.parse(localStorage.getItem(DIAGNOSIS_KEY) || 'null');
            if (saved) {
                fillFormFromAnswers(saved);
                showResults(saved);
            }
        } catch (error) {
            console.warn('Não foi possível restaurar o diagnóstico salvo:', error);
        }
    }

    if (careerChecklist) {
        const CHECKLIST_KEY = 'orbis_career_checklist';
        const checklistItems = Array.from(careerChecklist.querySelectorAll('input[type="checkbox"]'));
        const checklistBarFill = document.getElementById('checklistBarFill');
        const checklistProgressText = document.getElementById('checklistProgressText');

        const getChecklistState = () => {
            try {
                return JSON.parse(localStorage.getItem(CHECKLIST_KEY) || '{}');
            } catch (error) {
                return {};
            }
        };

        const updateChecklistProgress = () => {
            const total = checklistItems.length;
            const done = checklistItems.filter(item => item.checked).length;
            if (checklistBarFill) checklistBarFill.style.width = `${total ? (done / total) * 100 : 0}%`;
            if (checklistProgressText) checklistProgressText.textContent = `${done} de ${total} itens concluídos`;
        };

        const savedChecklistState = getChecklistState();
        checklistItems.forEach(item => {
            const key = item.getAttribute('data-item');
            item.checked = Boolean(savedChecklistState[key]);
            item.closest('.orientacao-checklist-item').classList.toggle('checked', item.checked);

            item.addEventListener('change', () => {
                const state = getChecklistState();
                state[key] = item.checked;
                localStorage.setItem(CHECKLIST_KEY, JSON.stringify(state));
                item.closest('.orientacao-checklist-item').classList.toggle('checked', item.checked);
                updateChecklistProgress();
            });
        });

        updateChecklistProgress();
    }
    // ── FIM ORIENTAÇÃO DE CARREIRA ───────────────────────────────

    // ── PREPARAÇÃO PARA ENTREVISTAS ───────────────────────────────

    // 1. Checklist interativo (com persistência em localStorage)
    const interviewChecklist = document.getElementById('interviewChecklist');
    if (interviewChecklist) {
        const PREP_CHECKLIST_KEY = 'orbis_interview_checklist';
        const prepChecklistItems = Array.from(interviewChecklist.querySelectorAll('input[type="checkbox"]'));
        const prepChecklistBarFill = document.getElementById('prepChecklistBarFill');
        const prepChecklistProgressText = document.getElementById('prepChecklistProgressText');

        const getPrepChecklistState = () => {
            try {
                return JSON.parse(localStorage.getItem(PREP_CHECKLIST_KEY) || '{}');
            } catch (error) {
                return {};
            }
        };

        const updatePrepChecklistProgress = () => {
            const total = prepChecklistItems.length;
            const done = prepChecklistItems.filter(item => item.checked).length;
            if (prepChecklistBarFill) prepChecklistBarFill.style.width = `${total ? (done / total) * 100 : 0}%`;
            if (prepChecklistProgressText) prepChecklistProgressText.textContent = `${done} de ${total} etapas concluídas`;
        };

        const savedPrepChecklistState = getPrepChecklistState();
        prepChecklistItems.forEach(item => {
            const key = item.getAttribute('data-item');
            item.checked = Boolean(savedPrepChecklistState[key]);
            item.closest('.prep-checklist-item').classList.toggle('checked', item.checked);

            item.addEventListener('change', () => {
                const state = getPrepChecklistState();
                state[key] = item.checked;
                localStorage.setItem(PREP_CHECKLIST_KEY, JSON.stringify(state));
                item.closest('.prep-checklist-item').classList.toggle('checked', item.checked);
                updatePrepChecklistProgress();
            });
        });

        updatePrepChecklistProgress();
    }

    // 2. Accordion de perguntas frequentes
    const prepAccordion = document.getElementById('prepAccordion');
    if (prepAccordion) {
        const prepAccordionTriggers = prepAccordion.querySelectorAll('.prep-accordion-trigger');
        prepAccordionTriggers.forEach(trigger => {
            trigger.addEventListener('click', () => {
                const item = trigger.closest('.prep-accordion-item');
                const isOpen = item.classList.toggle('open');
                trigger.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
            });
        });
    }

    // 3. Simulador de entrevista com avaliação por regras simples
    const prepSimQuestionText = document.getElementById('prepSimQuestionText');
    if (prepSimQuestionText) {
        const prepSimQuestions = [
            "Fale um pouco sobre você e sua trajetória profissional.",
            "Por que você se interessou por esta vaga?",
            "Conte sobre um desafio profissional que você enfrentou e como lidou com ele.",
            "Quais são seus principais pontos fortes?",
            "Como você lida com prazos apertados ou situações de pressão?",
            "Descreva uma situação em que trabalhou em equipe para atingir um resultado.",
            "Por que devemos contratar você para esta posição?",
            "Onde você se vê profissionalmente daqui a alguns anos?"
        ];

        const prepSimApp = document.getElementById('prepSimApp');
        const prepSimBadge = document.getElementById('prepSimBadge');
        const prepSimAnswer = document.getElementById('prepSimAnswer');
        const prepSimPrev = document.getElementById('prepSimPrev');
        const prepSimNext = document.getElementById('prepSimNext');
        const prepSimSummary = document.getElementById('prepSimSummary');
        const prepSimSummaryIntro = document.getElementById('prepSimSummaryIntro');
        const prepScoreList = document.getElementById('prepScoreList');
        const prepSimRestart = document.getElementById('prepSimRestart');

        let prepSimIndex = 0;
        let prepSimAnswers = new Array(prepSimQuestions.length).fill('');

        function renderPrepSimQuestion() {
            prepSimBadge.textContent = `Pergunta ${prepSimIndex + 1} de ${prepSimQuestions.length}`;
            prepSimQuestionText.textContent = prepSimQuestions[prepSimIndex];
            prepSimAnswer.value = prepSimAnswers[prepSimIndex];
            prepSimPrev.disabled = prepSimIndex === 0;
            prepSimNext.textContent = prepSimIndex === prepSimQuestions.length - 1 ? 'Finalizar' : 'Próxima pergunta';
        }

        function countMatches(text, phrases) {
            const lower = text.toLowerCase();
            return phrases.reduce((total, phrase) => {
                return total + (lower.includes(phrase) ? 1 : 0);
            }, 0);
        }

        function evaluatePrepSimulation(answers) {
            const hedgePhrases = ['acho que', 'não sei', 'talvez', 'meio que', 'tipo assim', 'não tenho certeza', 'sei lá'];
            const connectorPhrases = ['porque', 'por isso', 'então', 'como resultado', 'dessa forma', 'portanto', 'assim'];
            const keywordPhrases = ['resultado', 'experiência', 'equipe', 'projeto', 'desafio', 'aprendi', 'solução', 'objetivo', 'cliente', 'meta', 'entreguei', 'melhorei', 'reduzi', 'aumentei', 'organizei', 'liderei'];

            const filledAnswers = answers.filter(answer => answer.trim().length > 0);
            const filledCount = filledAnswers.length;
            const wordCounts = filledAnswers.map(answer => answer.trim().split(/\s+/).filter(Boolean).length);
            const totalWords = wordCounts.reduce((sum, count) => sum + count, 0);
            const avgWords = filledCount ? totalWords / filledCount : 0;

            let hedgeCount = 0, connectorCount = 0, keywordCount = 0;
            filledAnswers.forEach(answer => {
                hedgeCount += countMatches(answer, hedgePhrases);
                connectorCount += countMatches(answer, connectorPhrases);
                keywordCount += countMatches(answer, keywordPhrases);
            });

            const clamp = (value) => Math.max(0, Math.min(100, Math.round(value)));
            const levelOf = (score) => score >= 70 ? 'Alto' : score >= 40 ? 'Médio' : 'A desenvolver';

            let clarezaScore = 0, objetividadeScore = 0, comunicacaoScore = 0, confiancaScore = 0, adequacaoScore = 0;
            let objetividadeTip, clarezaTip, comunicacaoTip, confiancaTip, adequacaoTip;

            if (filledCount === 0) {
                clarezaTip = 'Responda pelo menos uma pergunta para receber sua avaliação.';
                objetividadeTip = clarezaTip;
                comunicacaoTip = clarezaTip;
                confiancaTip = clarezaTip;
                adequacaoTip = clarezaTip;
            } else {
                clarezaScore = clamp(50 + Math.min(connectorCount * 6, 24) + (filledCount >= 6 ? 10 : 0) - (avgWords < 10 ? 20 : 0) - (avgWords > 130 ? 10 : 0));
                clarezaTip = clarezaScore >= 70
                    ? 'Suas respostas estão bem encadeadas e fáceis de acompanhar.'
                    : 'Conecte melhor as ideias com palavras como "porque" e "como resultado" para dar mais clareza à resposta.';

                if (avgWords < 15) {
                    objetividadeScore = clamp(35);
                    objetividadeTip = 'Suas respostas foram bem curtas. Inclua mais contexto e o resultado alcançado.';
                } else if (avgWords <= 90) {
                    objetividadeScore = clamp(85);
                    objetividadeTip = 'Bom equilíbrio entre detalhe e objetividade nas respostas.';
                } else if (avgWords <= 140) {
                    objetividadeScore = clamp(65);
                    objetividadeTip = 'Respostas um pouco longas. Tente ser mais direto sem perder os pontos principais.';
                } else {
                    objetividadeScore = clamp(45);
                    objetividadeTip = 'Suas respostas foram muito longas. Procure ser mais objetivo.';
                }

                const completionRatio = filledCount / prepSimQuestions.length;
                comunicacaoScore = clamp(completionRatio * 70 + Math.min(totalWords / 8, 30));
                comunicacaoTip = completionRatio >= 1
                    ? 'Você respondeu todas as perguntas, demonstrando boa disposição para se comunicar.'
                    : 'Tente responder todas as perguntas da simulação para praticar sua comunicação por completo.';

                const hedgeRatio = hedgeCount / filledCount;
                confiancaScore = clamp(90 - hedgeRatio * 40);
                confiancaTip = confiancaScore >= 70
                    ? 'Suas respostas transmitem segurança.'
                    : 'Evite expressões como "acho que" ou "não sei" para transmitir mais confiança nas respostas.';

                adequacaoScore = clamp(30 + keywordCount * 10);
                adequacaoTip = adequacaoScore >= 70
                    ? 'Você conectou bem suas respostas a experiências e resultados concretos.'
                    : 'Cite experiências, projetos ou resultados concretos para conectar melhor suas respostas à vaga.';
            }

            return [
                { name: 'Clareza', score: clarezaScore, level: levelOf(clarezaScore), tip: clarezaTip },
                { name: 'Objetividade', score: objetividadeScore, level: levelOf(objetividadeScore), tip: objetividadeTip },
                { name: 'Comunicação', score: comunicacaoScore, level: levelOf(comunicacaoScore), tip: comunicacaoTip },
                { name: 'Confiança', score: confiancaScore, level: levelOf(confiancaScore), tip: confiancaTip },
                { name: 'Adequação à vaga', score: adequacaoScore, level: levelOf(adequacaoScore), tip: adequacaoTip }
            ];
        }

        function showPrepSimSummary() {
            const filledCount = prepSimAnswers.filter(answer => answer.trim().length > 0).length;
            prepSimSummaryIntro.textContent = `Você respondeu ${filledCount} de ${prepSimQuestions.length} perguntas. Veja abaixo como suas respostas se saíram em cada critério.`;

            const results = evaluatePrepSimulation(prepSimAnswers);
            prepScoreList.innerHTML = '';
            results.forEach(result => {
                const item = document.createElement('div');
                item.className = 'prep-score-item';
                item.innerHTML = `
                    <div class="prep-score-top">
                        <span class="name">${result.name}</span>
                        <span class="level">${result.level}</span>
                    </div>
                    <div class="prep-score-track"><div class="prep-score-fill" style="width:${result.score}%;"></div></div>
                    <p class="prep-score-tip">${result.tip}</p>
                `;
                prepScoreList.appendChild(item);
            });

            prepSimApp.classList.add('hidden');
            prepSimSummary.classList.remove('hidden');
            prepSimSummary.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }

        function resetPrepSimulation() {
            prepSimIndex = 0;
            prepSimAnswers = new Array(prepSimQuestions.length).fill('');
            prepSimSummary.classList.add('hidden');
            prepSimApp.classList.remove('hidden');
            renderPrepSimQuestion();
        }

        prepSimPrev.addEventListener('click', () => {
            prepSimAnswers[prepSimIndex] = prepSimAnswer.value;
            if (prepSimIndex > 0) {
                prepSimIndex--;
                renderPrepSimQuestion();
            }
        });

        prepSimNext.addEventListener('click', () => {
            prepSimAnswers[prepSimIndex] = prepSimAnswer.value;
            if (prepSimIndex < prepSimQuestions.length - 1) {
                prepSimIndex++;
                renderPrepSimQuestion();
            } else {
                showPrepSimSummary();
            }
        });

        if (prepSimRestart) {
            prepSimRestart.addEventListener('click', resetPrepSimulation);
        }

        renderPrepSimQuestion();
    }
    // ── FIM PREPARAÇÃO PARA ENTREVISTAS ───────────────────────────
    // ── FIM ORBIS CAROUSEL ──────────────────────────────────────
});


