// JavaScript para a apresentação interativa de Bananeiras/PB

// Dados para os gráficos
const scenarioData = {
    labels: ['ECONÔMICO', 'INTERMEDIÁRIO', 'CONFORTÁVEL', 'PREMIUM'],
    datasets: [{
        label: 'Total por Pessoa (R$)',
        data: [575, 923, 1358, 1915],
        backgroundColor: ['#1FB8CD', '#FFC185', '#B4413C', '#ECEBD5'],
        borderColor: ['#1FB8CD', '#FFC185', '#B4413C', '#ECEBD5'],
        borderWidth: 2
    }]
};

// Aguarda o carregamento do DOM
document.addEventListener('DOMContentLoaded', function() {
    initializeApp();
});

function initializeApp() {
    setupNavigation();
    setupFilters();
    setupCharts();
    setupScrollAnimations();
    setupMobileMenu();
    addScenarioInteractivity();
    addBackToTopButton();
    setTimeout(animateNumbers, 500);
}

// Configuração da navegação - CORRIGIDA
function setupNavigation() {
    // Smooth scrolling para links de navegação
    const navLinks = document.querySelectorAll('.nav-link');
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const href = this.getAttribute('href');
            if (href && href.startsWith('#')) {
                const targetId = href.substring(1);
                scrollToSection(targetId);
            }
        });
    });

    // Atualiza link ativo na navegação
    window.addEventListener('scroll', updateActiveNavLink);
}

// Função para scroll suave - CORRIGIDA
function scrollToSection(sectionId) {
    const section = document.getElementById(sectionId);
    if (section) {
        const navbar = document.getElementById('navbar');
        const navbarHeight = navbar ? navbar.offsetHeight : 80;
        const offsetTop = section.offsetTop - navbarHeight - 20;
        
        window.scrollTo({
            top: Math.max(0, offsetTop),
            behavior: 'smooth'
        });
    }
}

// Atualiza link ativo na navegação baseado na posição do scroll
function updateActiveNavLink() {
    const sections = document.querySelectorAll('section[id]');
    const navLinks = document.querySelectorAll('.nav-link');
    
    let currentSection = '';
    const scrollPosition = window.scrollY + 100;
    
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;
        
        if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
            currentSection = section.getAttribute('id');
        }
    });
    
    navLinks.forEach(link => {
        link.classList.remove('active');
        const href = link.getAttribute('href');
        if (href === `#${currentSection}`) {
            link.classList.add('active');
        }
    });
}

// Configuração dos filtros de hospedagem
function setupFilters() {
    const filterButtons = document.querySelectorAll('.filter-btn');
    const accommodationCards = document.querySelectorAll('.accommodation-card');

    filterButtons.forEach(button => {
        button.addEventListener('click', function() {
            const filter = this.getAttribute('data-filter');
            
            // Remove classe active de todos os botões
            filterButtons.forEach(btn => btn.classList.remove('active'));
            // Adiciona classe active ao botão clicado
            this.classList.add('active');
            
            // Filtra os cards
            accommodationCards.forEach(card => {
                const category = card.getAttribute('data-category');
                
                if (filter === 'all' || category === filter) {
                    card.style.display = 'block';
                    card.classList.remove('hidden');
                } else {
                    card.style.display = 'none';
                    card.classList.add('hidden');
                }
            });
        });
    });
}

// Configuração dos gráficos Chart.js
function setupCharts() {
    // Gráfico de comparação de custos
    const costsChartCanvas = document.getElementById('costsChart');
    if (costsChartCanvas) {
        const ctx = costsChartCanvas.getContext('2d');
        
        new Chart(ctx, {
            type: 'bar',
            data: {
                labels: ['Econômico', 'Intermediário', 'Confortável', 'Premium'],
                datasets: [{
                    label: 'Hospedagem',
                    data: [240, 448, 623, 900],
                    backgroundColor: '#1FB8CD'
                }, {
                    label: 'Alimentação',
                    data: [200, 260, 340, 450],
                    backgroundColor: '#FFC185'
                }, {
                    label: 'Atividades',
                    data: [110, 190, 370, 540],
                    backgroundColor: '#B4413C'
                }, {
                    label: 'Transporte',
                    data: [25, 25, 25, 25],
                    backgroundColor: '#ECEBD5'
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                scales: {
                    x: {
                        stacked: true,
                        grid: {
                            display: false
                        }
                    },
                    y: {
                        stacked: true,
                        beginAtZero: true,
                        ticks: {
                            callback: function(value) {
                                return 'R$ ' + value;
                            }
                        }
                    }
                },
                plugins: {
                    title: {
                        display: true,
                        text: 'Breakdown de Custos por Cenário (R$ por pessoa)'
                    },
                    legend: {
                        display: true,
                        position: 'bottom'
                    },
                    tooltip: {
                        callbacks: {
                            label: function(context) {
                                return context.dataset.label + ': R$ ' + context.parsed.y;
                            },
                            footer: function(tooltipItems) {
                                let total = 0;
                                tooltipItems.forEach(function(tooltipItem) {
                                    total += tooltipItem.parsed.y;
                                });
                                return 'Total: R$ ' + total;
                            }
                        }
                    }
                }
            }
        });
    }
}

// Configuração de animações no scroll
function setupScrollAnimations() {
    // Intersection Observer para animações
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animate-in');
            }
        });
    }, observerOptions);

    // Observa elementos que devem ser animados
    const animatedElements = document.querySelectorAll('.about-card, .transport-card, .accommodation-card, .restaurant-card, .activity-card, .scenario-card, .timeline-item, .tip-card');
    
    animatedElements.forEach(element => {
        observer.observe(element);
    });
}

// Configuração do menu mobile
function setupMobileMenu() {
    const navToggle = document.getElementById('nav-toggle');
    const navMenu = document.getElementById('nav-menu');
    
    if (navToggle && navMenu) {
        navToggle.addEventListener('click', function() {
            navMenu.classList.toggle('show');
            navToggle.classList.toggle('active');
        });

        // Fecha menu mobile ao clicar em um link
        const navLinks = navMenu.querySelectorAll('.nav-link');
        navLinks.forEach(link => {
            link.addEventListener('click', function() {
                navMenu.classList.remove('show');
                navToggle.classList.remove('active');
            });
        });
    }
}

// Função utilitária para formatar moeda
function formatCurrency(value) {
    return new Intl.NumberFormat('pt-BR', {
        style: 'currency',
        currency: 'BRL'
    }).format(value);
}

// Função para calcular custos personalizados
function calculateCustomCosts() {
    const scenarios = {
        economico: {
            hospedagem: 240,
            alimentacao: 200,
            transporte: 25,
            atividades: 110,
            total: 575
        },
        intermediario: {
            hospedagem: 448,
            alimentacao: 260,
            transporte: 25,
            atividades: 190,
            total: 923
        },
        confortavel: {
            hospedagem: 623,
            alimentacao: 340,
            transporte: 25,
            atividades: 370,
            total: 1358
        },
        premium: {
            hospedagem: 900,
            alimentacao: 450,
            transporte: 25,
            atividades: 540,
            total: 1915
        }
    };
    
    return scenarios;
}

// Função para adicionar interatividade aos cards de cenários
function addScenarioInteractivity() {
    const scenarioCards = document.querySelectorAll('.scenario-card');
    
    scenarioCards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-5px)';
            this.style.boxShadow = 'var(--shadow-lg)';
        });
        
        card.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0)';
            this.style.boxShadow = 'var(--shadow-sm)';
        });
    });
}

// Função para adicionar funcionalidade de compartilhamento
function addSharingFunctionality() {
    if (navigator.share) {
        const shareData = {
            title: 'Viagem a Bananeiras/PB',
            text: 'Confira este planejamento completo para uma viagem incrível a Bananeiras/PB!',
            url: window.location.href
        };
        
        window.shareTrip = function() {
            navigator.share(shareData);
        };
    }
}

// Função para mostrar/ocultar navbar baseado no scroll
function setupNavbarScroll() {
    let lastScrollTop = 0;
    const navbar = document.getElementById('navbar');
    
    window.addEventListener('scroll', function() {
        const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
        
        if (scrollTop > lastScrollTop && scrollTop > 100) {
            navbar.style.transform = 'translateY(-100%)';
        } else {
            navbar.style.transform = 'translateY(0)';
        }
        
        lastScrollTop = scrollTop;
    });
}

// Função para voltar ao topo
function scrollToTop() {
    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    });
}

// Adiciona botão de voltar ao topo
function addBackToTopButton() {
    const backToTopButton = document.createElement('button');
    backToTopButton.innerHTML = '↑';
    backToTopButton.className = 'back-to-top';
    backToTopButton.onclick = scrollToTop;
    
    backToTopButton.style.cssText = `
        position: fixed;
        bottom: 20px;
        right: 20px;
        width: 50px;
        height: 50px;
        border-radius: 50%;
        background: var(--color-primary);
        color: var(--color-btn-primary-text);
        border: none;
        cursor: pointer;
        font-size: 20px;
        display: none;
        z-index: 1000;
        transition: all 0.3s ease;
        box-shadow: var(--shadow-md);
    `;
    
    document.body.appendChild(backToTopButton);
    
    window.addEventListener('scroll', function() {
        if (window.scrollY > 300) {
            backToTopButton.style.display = 'block';
        } else {
            backToTopButton.style.display = 'none';
        }
    });
}

// Função para animar números (contador)
function animateNumbers() {
    const numbers = document.querySelectorAll('.stat-number, .transport-number');
    
    const observerCallback = (entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting && !entry.target.dataset.animated) {
                const element = entry.target;
                const text = element.textContent;
                const match = text.match(/\d+/);
                
                if (match) {
                    const finalNumber = parseInt(match[0]);
                    animateCounter(element, finalNumber, text);
                    element.dataset.animated = 'true';
                }
            }
        });
    };
    
    const observer = new IntersectionObserver(observerCallback, {
        threshold: 0.5
    });
    
    numbers.forEach(number => {
        observer.observe(number);
    });
}

function animateCounter(element, target, originalText) {
    let current = 0;
    const increment = target / 50;
    const timer = setInterval(() => {
        current += increment;
        if (current >= target) {
            current = target;
            clearInterval(timer);
        }
        
        const newText = originalText.replace(/\d+/, Math.floor(current).toString());
        element.textContent = newText;
    }, 30);
}

// Inicializações adicionais quando a página carrega
document.addEventListener('DOMContentLoaded', function() {
    addSharingFunctionality();
    setupNavbarScroll();
});

// Export functions for potential external use
window.BananeirasApp = {
    scrollToSection,
    formatCurrency,
    calculateCustomCosts,
    scrollToTop
};

// Função global para ser chamada pelo botão no HTML
window.scrollToSection = scrollToSection;