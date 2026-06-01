/**
 * ReLivro - JavaScript Vanilla
 * Interatividade e Animações
 */

(function() {
    'use strict';

    // ============================================
    // ELEMENTOS DOM
    // ============================================
    const header = document.getElementById('header');
    const menuToggle = document.getElementById('menuToggle');
    const navList = document.getElementById('navList');
    const navLinks = document.querySelectorAll('.nav-link');
    const newsletterForm = document.getElementById('newsletterForm');
    const newsletterSuccess = document.getElementById('newsletterSuccess');
    const heroBg = document.querySelector('.hero-bg');
    const estatisticaNumeros = document.querySelectorAll('.estatistica-numero');
    const revealElements = document.querySelectorAll('.section-header, .categoria-card, .livro-card, .acessorio-card, .comunidade-card, .pais-card, .clube-content, .blog-card, .estatistica-item');

    // ============================================
    // HEADER SCROLL EFFECT
    // ============================================
    function handleHeaderScroll() {
        if (window.scrollY > 50) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    }

    // ============================================
    // MENU HAMBURGUER (Mobile)
    // ============================================
    function toggleMenu() {
        menuToggle.classList.toggle('active');
        navList.classList.toggle('active');
        document.body.style.overflow = navList.classList.contains('active') ? 'hidden' : '';
    }

    function closeMenu() {
        menuToggle.classList.remove('active');
        navList.classList.remove('active');
        document.body.style.overflow = '';
    }

    // ============================================
    // SMOOTH SCROLL PARA ÂNCORAS
    // ============================================
    function smoothScroll(e) {
        e.preventDefault();
        const targetId = this.getAttribute('href');
        if (targetId === '#') return;

        const targetSection = document.querySelector(targetId);
        if (targetSection) {
            const headerHeight = header.offsetHeight;
            const targetPosition = targetSection.offsetTop - headerHeight;

            window.scrollTo({
                top: targetPosition,
                behavior: 'smooth'
            });

            // Fechar menu mobile se estiver aberto
            closeMenu();

            // Atualizar link ativo
            navLinks.forEach(link => link.classList.remove('active'));
            this.classList.add('active');
        }
    }

    // ============================================
    // SCROLL REVEAL (Fade In + Slide Up)
    // ============================================
    function initScrollReveal() {
        revealElements.forEach(el => {
            el.classList.add('reveal');
        });
    }

    function checkReveal() {
        const triggerBottom = window.innerHeight * 0.88;

        revealElements.forEach(el => {
            const elTop = el.getBoundingClientRect().top;
            if (elTop < triggerBottom) {
                el.classList.add('active');
            }
        });
    }

    // ============================================
    // PARALLAX LEVE NO HERO
    // ============================================
    function handleParallax() {
        if (!heroBg || window.innerWidth < 768) return;
        const scrolled = window.scrollY;
        if (scrolled < window.innerHeight) {
            heroBg.style.transform = `translateY(${scrolled * 0.4}px)`;
        }
    }

    // ============================================
    // CONTADORES ANIMADOS
    // ============================================
    let contadoresIniciados = false;

    function animarContadores() {
        if (contadoresIniciados) return;

        const estatisticasSection = document.querySelector('.estatisticas');
        if (!estatisticasSection) return;

        const sectionTop = estatisticasSection.getBoundingClientRect().top;
        const windowBottom = window.innerHeight;

        if (sectionTop < windowBottom) {
            contadoresIniciados = true;

            estatisticaNumeros.forEach(numero => {
                const target = parseInt(numero.getAttribute('data-target'));
                const duracao = 2000; // 2 segundos
                const inicio = performance.now();

                function atualizarContador(tempoAtual) {
                    const tempoDecorrido = tempoAtual - inicio;
                    const progresso = Math.min(tempoDecorrido / duracao, 1);

                    // Easing ease-out
                    const easeOut = 1 - Math.pow(1 - progresso, 3);
                    const valorAtual = Math.floor(easeOut * target);

                    numero.textContent = valorAtual.toLocaleString('pt-BR');

                    if (progresso < 1) {
                        requestAnimationFrame(atualizarContador);
                    } else {
                        numero.textContent = target.toLocaleString('pt-BR');
                    }
                }

                requestAnimationFrame(atualizarContador);
            });
        }
    }

    // ============================================
    // NEWSLETTER VALIDAÇÃO
    // ============================================
    function handleNewsletterSubmit(e) {
        e.preventDefault();

        const emailInput = this.querySelector('input[type="email"]');
        const email = emailInput.value.trim();

        // Validação simples de e-mail
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        if (emailRegex.test(email)) {
            // Sucesso
            newsletterSuccess.classList.add('show');
            emailInput.value = '';

            // Esconder mensagem após 5 segundos
            setTimeout(() => {
                newsletterSuccess.classList.remove('show');
            }, 5000);
        } else {
            // Erro
            emailInput.style.borderColor = '#e74c3c';
            emailInput.placeholder = 'Digite um e-mail válido';

            setTimeout(() => {
                emailInput.style.borderColor = '';
                emailInput.placeholder = 'Digite seu e-mail';
            }, 3000);
        }
    }

    // ============================================
    // ACTIVE NAV LINK BASEADO NA SEÇÃO VISÍVEL
    // ============================================
    function updateActiveNavLink() {
        const scrollPosition = window.scrollY + header.offsetHeight + 100;

        const sections = document.querySelectorAll('section[id], footer[id]');
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.offsetHeight;
            const sectionId = section.getAttribute('id');

            if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
                navLinks.forEach(link => {
                    link.classList.remove('active');
                    if (link.getAttribute('href') === `#${sectionId}`) {
                        link.classList.add('active');
                    }
                });
            }
        });
    }

    // ============================================
    // BOTÕES "COMPRAR" - FEEDBACK VISUAL
    // ============================================
    function initBotoesComprar() {
        const botoesComprar = document.querySelectorAll('.btn-comprar');
        botoesComprar.forEach(botao => {
            botao.addEventListener('click', function() {
                const textoOriginal = this.textContent;
                this.textContent = 'Adicionado!';
                this.style.background = '#2E7D32';
                this.style.borderColor = '#2E7D32';

                setTimeout(() => {
                    this.textContent = textoOriginal;
                    this.style.background = '';
                    this.style.borderColor = '';
                }, 1500);
            });
        });
    }

    // ============================================
    // BOTÕES DE REAÇÃO DA COMUNIDADE
    // ============================================
    function initBotoesReacao() {
        const acaoBotoes = document.querySelectorAll('.acao-btn');
        acaoBotoes.forEach(botao => {
            botao.addEventListener('click', function() {
                const span = this.querySelector('span');
                const svg = this.querySelector('svg');
                let count = parseInt(span.textContent);

                if (this.classList.contains('ativo')) {
                    count--;
                    this.classList.remove('ativo');
                    svg.style.fill = '';
                    this.style.color = '';
                } else {
                    count++;
                    this.classList.add('ativo');
                    svg.style.fill = 'currentColor';
                    this.style.color = '#e74c3c';
                }

                span.textContent = count;
            });
        });
    }

    // ============================================
    // DEBOUNCE PARA PERFORMANCE
    // ============================================
    function debounce(func, wait) {
        let timeout;
        return function executedFunction(...args) {
            const later = () => {
                clearTimeout(timeout);
                func(...args);
            };
            clearTimeout(timeout);
            timeout = setTimeout(later, wait);
        };
    }

    // ============================================
    // INICIALIZAÇÃO
    // ============================================
    function init() {
        // Scroll reveal
        initScrollReveal();
        checkReveal();

        // Event listeners
        window.addEventListener('scroll', debounce(() => {
            handleHeaderScroll();
            handleParallax();
            checkReveal();
            animarContadores();
            updateActiveNavLink();
        }, 10));

        // Menu mobile
        menuToggle.addEventListener('click', toggleMenu);

        // Smooth scroll nos links de navegação
        navLinks.forEach(link => {
            link.addEventListener('click', smoothScroll);
        });

        // Newsletter
        newsletterForm.addEventListener('submit', handleNewsletterSubmit);

        // Botões comprar
        initBotoesComprar();

        // Botões reação
        initBotoesReacao();

        // Header inicial
        handleHeaderScroll();

        // Fechar menu ao clicar fora
        document.addEventListener('click', (e) => {
            if (!e.target.closest('.nav') && !e.target.closest('.menu-toggle')) {
                closeMenu();
            }
        });

        // Iniciar contadores se já estiverem visíveis
        animarContadores();
    }

    // Iniciar quando DOM estiver pronto
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', init);
    } else {
        init();
    }
})();