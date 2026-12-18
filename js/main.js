// S2DTech Main Interactions & Navigation
document.addEventListener('DOMContentLoaded', () => {
    // 1. Header scroll effect
    const header = document.querySelector('.site-header');
    const handleScroll = () => {
        if (window.scrollY > 40) {
            header?.classList.add('scrolled');
        } else {
            header?.classList.remove('scrolled');
        }
    };
    window.addEventListener('scroll', handleScroll);
    handleScroll();

    // 2. Interactive Global Mouse Spotlight & 3D Card Tracking
    const cursorGlow = document.getElementById('cursorSpotlight');
    let mouseX = window.innerWidth / 2;
    let mouseY = window.innerHeight / 2;

    window.addEventListener('mousemove', (e) => {
        mouseX = e.clientX;
        mouseY = e.clientY;
        if (cursorGlow) {
            cursorGlow.style.transform = `translate3d(${mouseX}px, ${mouseY}px, 0)`;
        }
    });

    // Interactive Card Spotlight & 3D Tilt
    const interactiveCards = document.querySelectorAll('.service-card, .stat-card, .feature-item, .sandbox-controls-card, .sandbox-blueprint-card, .pillar-card, .article-card');
    
    interactiveCards.forEach(card => {
        card.addEventListener('mousemove', (e) => {
            const rect = card.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;

            // Set CSS variables for radial spotlight
            card.style.setProperty('--mouse-x', `${x}px`);
            card.style.setProperty('--mouse-y', `${y}px`);

            // Calculate 3D tilt
            const centerX = rect.width / 2;
            const centerY = rect.height / 2;
            const rotateX = ((y - centerY) / centerY) * -6; // max 6 deg
            const rotateY = ((x - centerX) / centerX) * 6; // max 6 deg

            card.style.transform = `perspective(1000px) rotateX(${rotateX.toFixed(2)}deg) rotateY(${rotateY.toFixed(2)}deg) translateZ(4px)`;
        });

        card.addEventListener('mouseleave', () => {
            card.style.transform = 'perspective(1000px) rotateX(0deg) rotateY(0deg) translateZ(0px)';
        });
    });

    // 3. Mobile Menu Toggle
    const mobileToggle = document.getElementById('mobileMenuToggle');
    const navMenu = document.getElementById('primaryNav');

    if (mobileToggle && navMenu) {
        mobileToggle.addEventListener('click', () => {
            const isOpen = navMenu.classList.contains('active');
            if (isOpen) {
                navMenu.classList.remove('active');
                mobileToggle.setAttribute('aria-expanded', 'false');
            } else {
                navMenu.classList.add('active');
                mobileToggle.setAttribute('aria-expanded', 'true');
            }
        });

        // Close menu on nav link click
        navMenu.querySelectorAll('a.nav-link').forEach(link => {
            link.addEventListener('click', () => {
                navMenu.classList.remove('active');
                mobileToggle.setAttribute('aria-expanded', 'false');
            });
        });
    }

    // 4. Language Selector Dropdown
    const langDropdownBtn = document.getElementById('langDropdownBtn');
    const langMenu = document.getElementById('langMenu');

    if (langDropdownBtn && langMenu) {
        langDropdownBtn.addEventListener('click', (e) => {
            e.stopPropagation();
            langMenu.classList.toggle('show');
        });

        document.addEventListener('click', (e) => {
            if (!langDropdownBtn.contains(e.target) && !langMenu.contains(e.target)) {
                langMenu.classList.remove('show');
            }
        });

        langMenu.querySelectorAll('[data-lang]').forEach(item => {
            item.addEventListener('click', (e) => {
                e.preventDefault();
                const selectedLang = item.getAttribute('data-lang');
                if (window.setLanguage) {
                    window.setLanguage(selectedLang);
                }
                langMenu.classList.remove('show');
            });
        });
    }

    // 5. Smooth scrolling for anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;
            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                e.preventDefault();
                const headerOffset = 80;
                const elementPosition = targetElement.getBoundingClientRect().top;
                const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

                window.scrollTo({
                    top: offsetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });

    // 6. Active section link highlighting
    const sections = document.querySelectorAll('section[id]');
    const navLinks = document.querySelectorAll('.nav-link[href^="#"]');

    const highlightNav = () => {
        let scrollY = window.pageYOffset;
        sections.forEach(current => {
            const sectionHeight = current.offsetHeight;
            const sectionTop = current.offsetTop - 120;
            const sectionId = current.getAttribute('id');

            if (scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
                navLinks.forEach(link => {
                    link.classList.remove('active');
                    if (link.getAttribute('href') === `#${sectionId}`) {
                        link.classList.add('active');
                    }
                });
            }
        });
    };

    window.addEventListener('scroll', highlightNav);

    // 7. Interactive Architecture Sandbox State Logic
    const sandboxData = {
        web: {
            name: "SaaS & Web App",
            chips: ["Next.js / React", "Node.js / Java", "PostgreSQL / Redis", "AWS CloudFront", "REST & GraphQL"],
            flow: [
                { step: "Frontend", detail: "Interface reativa responsiva com Next.js & TypeScript" },
                { step: "Backend API", detail: "API RESTful resiliente com autenticação JWT e microsserviços" },
                { step: "Infraestrutura", detail: "Deploy automatizado em AWS / Vercel com CDN Global" }
            ]
        },
        mobile: {
            name: "App Mobile (iOS & Android)",
            chips: ["Flutter / React Native", "Firebase Auth", "Push Notifications", "Apple / Play Store CI/CD", "Offline First"],
            flow: [
                { step: "Interface Mobile", detail: "App nativo fluido com suporte a modo escuro e biometria" },
                { step: "Sincronização", detail: "Sync em tempo real de dados com suporte a operação offline" },
                { step: "Publicação", detail: "Automação de testes e publicação direta nas lojas" }
            ]
        },
        cloud: {
            name: "Cloud & Microsserviços",
            chips: ["Docker & Kubernetes", "AWS Lambda / ECS", "RabbitMQ / Kafka", "Terraform IaC", "Grafana Monitoring"],
            flow: [
                { step: "Arquitetura", detail: "Desacoplamento de microsserviços por contexto de domínio" },
                { step: "Orquestração", detail: "Auto-scaling horizontal via Kubernetes e balanceamento de carga" },
                { step: "Segurança", detail: "Criptografia fim a fim e monitoramento contínuo de logs" }
            ]
        },
        ai: {
            name: "IA & Automação",
            chips: ["Python & PyTorch", "OpenAI / LLM Integration", "Pinecone Vector DB", "LangChain Workflow", "FastAPI"],
            flow: [
                { step: "Ingestão de Dados", detail: "Processamento e estruturação de documentos/dados em tempo real" },
                { step: "Motor de IA", detail: "Agentes inteligentes customizados e busca semântica RAG" },
                { step: "Integração", detail: "Conexão direta aos seus sistemas legados via API acelerada" }
            ]
        }
    };

    let selectedType = 'web';
    let selectedScale = 'startup';

    const typeBtns = document.querySelectorAll('[data-sandbox-type]');
    const scaleBtns = document.querySelectorAll('[data-sandbox-scale]');
    const chipContainer = document.getElementById('sandboxChips');
    const flowContainer = document.getElementById('sandboxFlow');
    const sandboxTitle = document.getElementById('sandboxTitleDisplay');
    const sandboxCta = document.getElementById('sandboxCta');

    function updateSandboxUI() {
        const typeConfig = sandboxData[selectedType] || sandboxData.web;
        
        // Update Title
        if (sandboxTitle) {
            sandboxTitle.textContent = `${typeConfig.name} - ${selectedScale.toUpperCase()}`;
        }

        // Update Chips
        if (chipContainer) {
            chipContainer.innerHTML = typeConfig.chips
                .map(chip => `<span class="tech-chip"><i class="fa-solid fa-microchip"></i> ${chip}</span>`)
                .join('');
        }

        // Update Flow
        if (flowContainer) {
            flowContainer.innerHTML = typeConfig.flow
                .map(node => `
                    <div class="flow-node">
                        <div>
                            <strong>${node.step}:</strong> ${node.detail}
                        </div>
                        <i class="fa-solid fa-arrow-right"></i>
                    </div>
                `).join('');
        }

        // Update WhatsApp CTA Message
        if (sandboxCta) {
            const message = encodeURIComponent(`Olá S2DTech! Montei uma arquitetura no simulador para um projeto de ${typeConfig.name} (${selectedScale.toUpperCase()}). Gostaria de um orçamento!`);
            sandboxCta.href = `https://wa.me/5541997289086?text=${message}`;
        }
    }

    typeBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            typeBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            selectedType = btn.getAttribute('data-sandbox-type');
            updateSandboxUI();
        });
    });

    scaleBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            scaleBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            selectedScale = btn.getAttribute('data-sandbox-scale');
            updateSandboxUI();
        });
    });

    // Initial trigger
    updateSandboxUI();

    // 8. Contact Form -> Structured WhatsApp Brief Launcher
    const contactForm = document.getElementById('contactForm');
    const formFeedback = document.getElementById('formFeedback');

    if (contactForm && formFeedback) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const name = (document.getElementById('contactName')?.value || '').trim();
            const company = (document.getElementById('contactCompany')?.value || '').trim();
            const topic = (document.getElementById('contactTopic')?.value || '').trim();
            const message = (document.getElementById('contactMessage')?.value || '').trim();

            if (!name || !message) {
                formFeedback.style.display = 'block';
                formFeedback.textContent = 'Por favor, informe seu nome e descreva brevemente o projeto antes de continuar.';
                return;
            }

            const lines = [
                'Olá S2D Tech! Vim pelo site s2dtech.com.br.',
                `Nome: ${name}`,
                company ? `Empresa/Projeto: ${company}` : null,
                topic ? `Assunto: ${topic}` : null,
                `Mensagem: ${message}`
            ].filter(Boolean);

            const waUrl = `https://wa.me/5541997289086?text=${encodeURIComponent(lines.join('\n'))}`;

            formFeedback.style.display = 'block';
            formFeedback.innerHTML = `Briefing preparado! Abrindo o WhatsApp da S2D Tech (+55 41 99728-9086). Caso não abra automaticamente, <a href="${waUrl}" target="_blank" rel="noopener noreferrer" style="color:#FFFFFF;text-decoration:underline;">clique aqui para enviar</a>.`;

            window.open(waUrl, '_blank', 'noopener,noreferrer');
        });
    }
});
