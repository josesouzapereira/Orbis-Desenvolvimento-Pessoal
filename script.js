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
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                const offset = 80;
                const bodyRect = document.body.getBoundingClientRect().top;
                const elementRect = target.getBoundingClientRect().top;
                const elementPosition = elementRect - bodyRect;
                window.scrollTo({ top: elementPosition - offset, behavior: 'smooth' });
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

    // --- 7. SISTEMA DE CADASTRO (PÁGINA DEDICADA) ---
    const btnOpenCadastro = document.getElementById('btnOpenCadastro');
    const formPage = document.getElementById('formCadastroPage');
    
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
                area: areaSelect ? areaSelect.value : 'Indefinido',
                foto: null // Mock
            };
            localStorage.setItem('orbis_user', JSON.stringify(userData));
            
            document.getElementById('authFormContainer').classList.add('hidden');
            document.getElementById('authSuccessContainer').classList.remove('hidden');
        });
    }

    // --- 7.1 LÓGICA DE PERFIL E DROPDOWN ---
    const userProfileMenu = document.getElementById('userProfileMenu');
    const userNameDisplay = document.getElementById('userNameDisplay');
    const userAvatar = document.getElementById('userAvatar');
    const avatarTrigger = document.getElementById('avatarTrigger');
    const profileDropdown = document.getElementById('profileDropdown');
    const btnLogout = document.getElementById('btnLogout');

    function updateProfileUI() {
        const userDataStr = localStorage.getItem('orbis_user');
        if (userDataStr) {
            const userData = JSON.parse(userDataStr);
            if (btnOpenCadastro) btnOpenCadastro.classList.add('hidden');
            if (userProfileMenu) userProfileMenu.classList.remove('hidden');
            
            const firstName = userData.nome.split(' ')[0]; // Pega só o primeiro nome
            if (userNameDisplay) userNameDisplay.textContent = firstName;
            
            if (userData.foto) {
                userAvatar.innerHTML = `<img src="${userData.foto}" alt="${firstName}">`;
            } else {
                const initial = userData.nome.charAt(0).toUpperCase();
                userAvatar.innerHTML = `<span>${initial}</span>`;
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

    // Fazer Logout
    if (btnLogout) {
        btnLogout.addEventListener('click', (e) => {
            e.preventDefault();
            localStorage.removeItem('orbis_user');
            updateProfileUI();
            profileDropdown.classList.remove('active');
        });
    }

    // Checar estado ao carregar a página
    updateProfileUI();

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

    // Notificações fictícias base
    const initialNotifications = [
        { id: 1, title: 'Nova vaga disponível', desc: 'Vaga para Consultor de Carreira. Candidate-se agora!', time: 'Há 10 min', read: false },
        { id: 2, title: 'Perfil atualizado', desc: 'Seu perfil foi atualizado com sucesso.', time: 'Há 1 hora', read: false },
        { id: 3, title: 'Nova mentoria', desc: 'Nova sessão de mentoria disponível com especialistas.', time: 'Há 2 horas', read: false },
        { id: 4, title: 'Visualização de perfil', desc: 'Uma empresa de tecnologia visualizou seu perfil.', time: 'Ontem', read: false },
        { id: 5, title: 'Conteúdo na Comunidade', desc: 'Novo artigo sobre "O futuro do trabalho" publicado.', time: 'Ontem', read: false }
    ];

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
            // Fecha outros menus se estiverem abertos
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
        const userDataStr = localStorage.getItem('orbis_user');
        
        // Proteção: Redireciona para cadastro se não estiver logado
        if (!userDataStr) {
            window.location.href = 'cadastro.html';
        } else {
            const userData = JSON.parse(userDataStr);
            
            // Preencher dados na página Perfil
            const pName = document.getElementById('dashProfileName');
            const pEmail = document.getElementById('dashProfileEmail');
            const pInitials = document.getElementById('dashProfileInitials');
            const pArea = document.getElementById('dashProfileArea');

            if (pName) pName.textContent = userData.nome;
            if (pEmail) pEmail.textContent = userData.email;
            if (pInitials) pInitials.textContent = userData.nome.charAt(0).toUpperCase();
            if (pArea) pArea.textContent = (userData.area.charAt(0).toUpperCase() + userData.area.slice(1)) || 'Não informado';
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
        const appCards = document.querySelectorAll('.app-card');
        filterBtns.forEach(btn => {
            btn.addEventListener('click', () => {
                filterBtns.forEach(b => b.classList.remove('active'));
                btn.classList.add('active');
                const filter = btn.getAttribute('data-filter');
                
                appCards.forEach(card => { card.style.display = (filter === 'all' || card.getAttribute('data-status') === filter) ? 'flex' : 'none'; });
            });
        });
    }
});
