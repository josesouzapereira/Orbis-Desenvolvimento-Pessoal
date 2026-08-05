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

    const scrollToSection = (targetId) => {
        const target = document.querySelector(targetId);
        if (!target) return;

        target.scrollIntoView({
            behavior: 'smooth',
            block: 'start'
        });
    };

    window.addEventListener('scroll', () => {
        if (btnTopo) btnTopo.style.display = window.scrollY > 300 ? 'flex' : 'none';
    });

    if (btnTopo) {
        btnTopo.addEventListener('click', () => {
            window.scrollTo({ top: 0, behavior: 'smooth' });
        });
    }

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
    const companiesSection = document.getElementById('companiesSection');
    const jobListContainer = document.getElementById('jobListContainer');
    const jobDetailContainer = document.getElementById('jobDetailContainer');
    const myAppsContainer = document.getElementById('myAppsContainer');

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
        { id: '1', title: 'Social Media Jr.', company: 'Orbis Tech', location: 'São Paulo, SP', modality: 'Presencial', type: 'Marketing', city: 'São Paulo', description: 'Criação de conteúdo, gestão de redes sociais e apoio em campanhas digitais.', status: 'open' },
        { id: '2', title: 'Consultor de Carreira', company: 'Grupo HR+', location: '100% Remoto', modality: 'Remoto', type: 'Recursos Humanos', city: 'Brasil', description: 'Mentoria profissional, orientação de carreira e análise de perfil para clientes.', status: 'open' },
        { id: '3', title: 'Estágio em Recursos Humanos', company: 'Talent Co.', location: 'Campinas, SP', modality: 'Híbrido', type: 'Recursos Humanos', city: 'Campinas', description: 'Apoio em recrutamento, triagem de currículos e contato com candidatos.', status: 'open' },
        { id: '4', title: 'Analista de Marketing Digital', company: 'NovaMídia', location: 'São Paulo, SP', modality: 'Presencial', type: 'Marketing', city: 'São Paulo', description: 'Estratégias de mídias pagas, análise de performance e relatórios de campanhas.', status: 'open' },
        { id: '5', title: 'Designer UI/UX', company: 'FlowLabs', location: 'Curitiba, PR', modality: 'Remoto', type: 'Design', city: 'Curitiba', description: 'Desenho de interfaces, prototipagem e testes de usabilidade para produtos digitais.', status: 'open' },
        { id: '6', title: 'Analista de Dados Jr.', company: 'Insight Analytics', location: 'Belo Horizonte, MG', modality: 'Híbrido', type: 'Tecnologia', city: 'Belo Horizonte', description: 'Rotinas de extração de dados, dashboards e suporte às áreas de negócio.', status: 'open' },
        { id: '7', title: 'Coordenador Comercial', company: 'TradeUp', location: 'Rio de Janeiro, RJ', modality: 'Presencial', type: 'Vendas', city: 'Rio de Janeiro', description: 'Gestão de equipe comercial, metas e relacionamento com clientes.', status: 'open' },
        { id: '8', title: 'Mentor de Carreira', company: 'Bright Future', location: '100% Remoto', modality: 'Remoto', type: 'Mentoria', city: 'Brasil', description: 'Atendimento individual e grupo, desenvolvimento de trilhas de carreira.', status: 'open' },
        { id: '9', title: 'Analista Financeiro', company: 'CapitalOne', location: 'Campinas, SP', modality: 'Presencial', type: 'Financeiro', city: 'Campinas', description: 'Controle de fluxo de caixa, conciliação bancária e relatórios gerenciais.', status: 'open' },
        { id: '10', title: 'Copywriter', company: 'StoryLab', location: 'São Paulo, SP', modality: 'Híbrido', type: 'Marketing', city: 'São Paulo', description: 'Produção de textos para blogs, anúncios e campanhas digitais.', status: 'open' },
        { id: '11', title: 'Assistente de RH', company: 'Empatia RH', location: 'Porto Alegre, RS', modality: 'Presencial', type: 'Recursos Humanos', city: 'Porto Alegre', description: 'Apoio em admissões, treinamentos e rotina de departamento pessoal.', status: 'open' },
        { id: '12', title: 'Estágio em Tecnologia', company: 'TechBridge', location: 'São Paulo, SP', modality: 'Remoto', type: 'Tecnologia', city: 'São Paulo', description: 'Desenvolvimento de software, testes e suporte técnico interno.', status: 'open' },
        { id: '13', title: 'Especialista em Eventos', company: 'Impact Events', location: 'Curitiba, PR', modality: 'Presencial', type: 'Comunicação', city: 'Curitiba', description: 'Planejamento e execução de workshops, palestras e ações de employer branding.', status: 'open' },
        { id: '14', title: 'Coordenador de Projetos', company: 'Nexus Consulting', location: 'Belo Horizonte, MG', modality: 'Híbrido', type: 'Gestão', city: 'Belo Horizonte', description: 'Gerenciamento de projetos, cronogramas e comunicação com stakeholders.', status: 'open' },
        { id: '15', title: 'Analista de Recrutamento', company: 'TalentMap', location: 'Brasília, DF', modality: 'Remoto', type: 'Recursos Humanos', city: 'Brasília', description: 'Triagem de perfis, entrevistas iniciais e apoio na seleção de candidatos.', status: 'open' }
    ];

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
            status: 'review'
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
    
    // Lógica da Página de Cadastro
    if (formPage) {
        const cadSenha = document.getElementById('cadSenha');
        const cadConfirma = document.getElementById('cadConfirmaSenha');
        const pwdMatchError = document.getElementById('pwdMatchError');
        
        // Mostrar/Ocultar Senha
        document.querySelectorAll('.btn-toggle-pwd').forEach(btn => {
            btn.addEventListener('click', function(e) {
                e.preventDefault();
                const targetId = this.getAttribute('data-target');
                const input = document.getElementById(targetId);
                if(input.type === 'password') {
                    input.type = 'text';
                    this.innerHTML = '<svg width="18" height="18" fill="currentColor" viewBox="0 0 16 16"><path d="M10.79 12.912l-1.614-1.615a3.5 3.5 0 0 1-4.474-4.474l-2.06-2.06C.938 6.278 0 8 0 8s3 5.5 8 5.5a7.029 7.029 0 0 0 2.79-.588zM5.21 3.088A7.028 7.028 0 0 1 8 2.5c5 0 8 5.5 8 5.5s-.939 1.721-2.641 3.238l-2.062-2.062a3.5 3.5 0 0 0-4.474-4.474L5.21 3.089z"/><path d="M5.525 7.646a2.5 2.5 0 0 0 2.829 2.829l-2.83-2.829zm4.95.708l-2.829-2.83a2.5 2.5 0 0 1 2.829 2.829zm3.171 6l-12-12 .708-.708 12 12-.708.708z"/></svg>';
                } else {
                    input.type = 'password';
                    this.innerHTML = '<svg width="18" height="18" fill="currentColor" viewBox="0 0 16 16"><path d="M10.5 8a2.5 2.5 0 1 1-5 0 2.5 2.5 0 0 1 5 0z"/><path d="M0 8s3-5.5 8-5.5S16 8 16 8s-3 5.5-8 5.5S0 8 0 8zm8 3.5a3.5 3.5 0 1 0 0-7 3.5 3.5 0 0 0 0 7z"/></svg>';
                }
            });
        });

        // Indicador de Força da Senha
        const seg1 = document.getElementById('seg1'), seg2 = document.getElementById('seg2'), seg3 = document.getElementById('seg3');
        const pwdStrengthText = document.getElementById('pwdStrengthText');
        
        cadSenha.addEventListener('input', (e) => {
            const val = e.target.value;
            let strength = 0;
            if (val.length >= 6) strength++;
            if (val.length >= 8 && /[0-9]/.test(val) && /[a-zA-Z]/.test(val)) strength++;
            if (val.length >= 8 && /[^a-zA-Z0-9]/.test(val)) strength++;
            
            seg1.className = 'pwd-segment'; seg2.className = 'pwd-segment'; seg3.className = 'pwd-segment';
            if (val.length === 0) { pwdStrengthText.textContent = ''; } 
            else if (strength === 1) { seg1.classList.add('weak'); pwdStrengthText.textContent = 'Fraca'; pwdStrengthText.style.color = '#ef4444'; } 
            else if (strength === 2) { seg1.classList.add('medium'); seg2.classList.add('medium'); pwdStrengthText.textContent = 'Média'; pwdStrengthText.style.color = '#f59e0b'; } 
            else { seg1.classList.add('strong'); seg2.classList.add('strong'); seg3.classList.add('strong'); pwdStrengthText.textContent = 'Forte'; pwdStrengthText.style.color = '#10b981'; }
        });

        // Validação em Tempo Real (Confirmação)
        cadConfirma.addEventListener('input', () => {
            if(cadConfirma.value !== cadSenha.value && cadConfirma.value.length > 0) {
                pwdMatchError.classList.remove('hidden');
            } else {
                pwdMatchError.classList.add('hidden');
            }
        });

        // Submissão do Formulário
        formPage.addEventListener('submit', (e) => {
            e.preventDefault();
            if (cadSenha.value !== cadConfirma.value) {
                pwdMatchError.classList.remove('hidden');
                return;
            }

            const areaSelect = document.getElementById('cadArea');
            const userData = {
                nome: document.getElementById('cadNome').value,
                email: document.getElementById('cadEmail').value,
                senha: document.getElementById('cadSenha').value,
                area: areaSelect ? areaSelect.value : 'Indefinido',
                foto: null // Mock
            };
            saveUserData(userData);
            
            document.getElementById('authFormContainer').classList.add('hidden');
            document.getElementById('authSuccessContainer').classList.remove('hidden');
        });
    }

    if (loginForm) {
        const loginEmail = document.getElementById('loginEmail');
        const loginPassword = document.getElementById('loginPassword');
        const loginError = document.getElementById('loginError');

        loginForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const loggedUser = findUserByCredentials(loginEmail.value, loginPassword.value);

            if (loggedUser) {
                saveUserData(loggedUser);
                loginError.classList.add('hidden');
                window.location.href = 'perfil.html';
            } else {
                loginError.classList.remove('hidden');
            }
        });
    }

    if (btnForgotPassword) {
        btnForgotPassword.addEventListener('click', () => {
            const emailField = document.getElementById('loginEmail');
            const emailValue = emailField ? normalizeEmail(emailField.value) : '';
            if (emailValue) {
                alert(`Seus dados de recuperação de senha foram enviados para ${emailValue}.`);
            } else {
                alert('Informe seu e-mail para receber instruções de recuperação.');
            }
        });
    }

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
            renderCompanies();
        }

        if (jobDetailContainer) {
            renderJobDetail();
        }

        if (myAppsContainer) {
            renderMyApplications();
        }

        populateProfileExtras();
    }

    function renderCompanies() {
        const listWrapper = jobListContainer || document.querySelector('#jobListContainer');
        if (!listWrapper) return;
        listWrapper.innerHTML = '';
        jobListings.forEach(job => {
            const item = document.createElement('article');
            item.className = 'vaga-card';
            item.innerHTML = `
                <div class="vaga-header">
                    <div class="vaga-logo">${job.company.split(' ').map(w => w[0]).join('').slice(0,2).toUpperCase()}</div>
                    <span class="vaga-time">${job.location}</span>
                </div>
                <h3>${job.title}</h3>
                <p class="vaga-empresa">${job.company}</p>
                <p class="vaga-desc">${job.description}</p>
                <div class="vaga-tags">
                    <span class="vaga-tag">${job.modality}</span>
                    <span class="vaga-tag">${job.city}</span>
                </div>
                <a href="vaga-detalhe.html?id=${job.id}" class="btn btn-outline-alt w-100 mt-auto">Ver Detalhes</a>
            `;
            listWrapper.appendChild(item);
        });
    }

    function renderJobDetail() {
        const params = new URLSearchParams(window.location.search);
        const jobId = params.get('id');
        const job = jobListings.find(item => item.id === jobId);
        if (!job || !jobDetailContainer) {
            if (jobDetailContainer) jobDetailContainer.innerHTML = '<p>Vaga não encontrada.</p>';
            return;
        }
        jobDetailContainer.innerHTML = `
            <div class="dash-card">
                <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:1rem;">
                    <div>
                        <h1>${job.title}</h1>
                        <p class="text-muted">${job.company} • ${job.city} • ${job.modality}</p>
                    </div>
                    <button id="btnApplyJob" class="btn btn-primary">Candidatar-se</button>
                </div>
                <div style="margin-top:1.5rem; display:grid; grid-template-columns: 1fr 1fr; gap:1.5rem;">
                    <div>
                        <h3>Sobre a vaga</h3>
                        <p>${job.description}</p>
                    </div>
                    <div>
                        <h3>Detalhes</h3>
                        <ul style="display:grid; gap:0.5rem; list-style:none; padding:0; margin:0;">
                            <li><strong>Empresa:</strong> ${job.company}</li>
                            <li><strong>Local:</strong> ${job.location}</li>
                            <li><strong>Modalidade:</strong> ${job.modality}</li>
                            <li><strong>Cidade:</strong> ${job.city}</li>
                            <li><strong>Área:</strong> ${job.type}</li>
                        </ul>
                    </div>
                </div>
            </div>
        `;
        const btnApply = document.getElementById('btnApplyJob');
        if (btnApply) {
            btnApply.addEventListener('click', () => {
                const app = createApplication(job.id);
                if (app) {
                    btnApply.textContent = 'Candidatura enviada';
                    btnApply.disabled = true;
                    setTimeout(() => window.location.href = 'candidaturas.html', 900);
                } else {
                    showAccessToast('Faça login para candidatar-se.');
                    window.location.href = 'login.html';
                }
            });
        }
    }

    function renderMyApplications() {
        const container = myAppsContainer || document.querySelector('#myAppsContainer');
        if (!container) return;
        const apps = getStoredApplications().filter(app => {
            const user = getStoredUserData();
            return user && app.userEmail === user.email;
        });
        if (!apps.length) {
            container.innerHTML = '<div class="dash-card"><p>Você ainda não possui candidaturas. Explore vagas em <a href="empresas.html">Empresas</a>.</p></div>';
            return;
        }
        container.innerHTML = '';
        apps.forEach(app => {
            const card = document.createElement('article');
            card.className = 'app-card';
            card.dataset.status = app.status;
            card.innerHTML = `
                <div class="app-info">
                    <h4>${app.title}</h4>
                    <div class="app-meta">
                        <span>${app.company}</span>
                        <span>📍 ${app.location}</span>
                        <span>📅 Inscrito em ${app.date}</span>
                    </div>
                </div>
                <div class="app-status ${app.status === 'review' ? 'status-review' : app.status === 'interview' ? 'status-interview' : app.status === 'approved' ? 'status-approved' : 'status-rejected'}">${app.status === 'review' ? 'Em Análise' : app.status === 'interview' ? 'Entrevista' : app.status === 'approved' ? 'Aprovado' : 'Finalizada'}</div>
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

    // --- 7.2 SIMULADOR DE ENTREVISTA (EMBEDDED NA PÁGINA) ---
    const simQuestionText = document.getElementById('simQuestionText');
    if (simQuestionText) {
        const simQuestions = [
            { q: "Fale sobre você.", tip: "Foque na sua trajetória profissional, experiências relevantes e como elas se conectam com a vaga. Evite se estender demais sobre detalhes muito pessoais." },
            { q: "Quais são seus pontos fortes?", tip: "Mencione habilidades comportamentais ou técnicas que a vaga exige. Seja estratégico: dê sempre um exemplo prático." },
            { q: "Onde você se vê em cinco anos?", tip: "Mostre ambição saudável e alinhamento com a área de atuação da empresa." },
            { q: "Por que devemos contratar você?", tip: "Conecte claramente as suas habilidades aos desafios específicos da vaga. Mostre entusiasmo genuíno." }
        ];
        let currentSimIndex = 0;
        const simBadge = document.getElementById('simBadge');
        const btnShowTip = document.getElementById('btnShowTip');
        const simTipBox = document.getElementById('simTipBox');
        const btnSimPrev = document.getElementById('btnSimPrev');
        const btnSimNext = document.getElementById('btnSimNext');

        function updateSimUI() {
            const data = simQuestions[currentSimIndex];
            simQuestionText.textContent = data.q;
            simBadge.textContent = `Pergunta ${currentSimIndex + 1}/${simQuestions.length}`;
            simTipBox.classList.add('hidden');
            simTipBox.innerHTML = `<strong>Dica de Ouro:</strong> ${data.tip}`;
            btnSimPrev.disabled = currentSimIndex === 0;
            if (currentSimIndex === simQuestions.length - 1) {
                btnSimNext.textContent = "Finalizar";
                btnSimNext.classList.replace('btn-primary', 'btn-dark');
            } else {
                btnSimNext.textContent = "Próxima";
                btnSimNext.classList.replace('btn-dark', 'btn-primary');
            }
        }

        btnShowTip.addEventListener('click', () => simTipBox.classList.remove('hidden'));
        btnSimPrev.addEventListener('click', () => { if (currentSimIndex > 0) { currentSimIndex--; updateSimUI(); }});
        btnSimNext.addEventListener('click', () => {
            if (currentSimIndex < simQuestions.length - 1) { currentSimIndex++; updateSimUI(); }
            else { showAccessToast("Treinamento finalizado! Boa sorte."); currentSimIndex = 0; updateSimUI(); }
        });
        
        updateSimUI();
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
        closeChat.addEventListener('click', () => chatWindow.classList.remove('active'));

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
        btnSendChat.addEventListener('click', enviarMensagem);
        chatInput.addEventListener('keypress', (e) => { if (e.key === 'Enter') enviarMensagem(); });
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
            if (pInitials) pInitials.textContent = normalizeText(userData.nome).charAt(0).toUpperCase() || 'U';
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
});
