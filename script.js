// Navigation mobile
const hamburger = document.querySelector('.hamburger');
const navMenu = document.querySelector('.nav-menu');

hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('active');
    navMenu.classList.toggle('active');
});

// Fermer le menu mobile en cliquant sur un lien
document.querySelectorAll('.nav-link').forEach(n => n.addEventListener('click', () => {
    hamburger.classList.remove('active');
    navMenu.classList.remove('active');
}));

// Défilement fluide pour les liens de navigation
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// Animation de la navbar au scroll
window.addEventListener('scroll', () => {
    const navbar = document.querySelector('.navbar');
    if (window.scrollY > 50) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }
});

// Carrousel automatique
function initCarousel() {
    const slides = document.querySelectorAll('.carousel-slide');
    const indicators = document.querySelectorAll('.indicator');
    let currentSlide = 0;

    function showSlide(index) {
        // Masquer toutes les slides
        slides.forEach(slide => slide.classList.remove('active'));
        indicators.forEach(indicator => indicator.classList.remove('active'));
        
        // Afficher la slide actuelle
        slides[index].classList.add('active');
        indicators[index].classList.add('active');
    }

    function nextSlide() {
        currentSlide = (currentSlide + 1) % slides.length;
        showSlide(currentSlide);
    }

    // Changer de slide toutes les 3 secondes
    setInterval(nextSlide, 3000);

    // Gestion des indicateurs cliquables
    indicators.forEach((indicator, index) => {
        indicator.addEventListener('click', () => {
            currentSlide = index;
            showSlide(currentSlide);
        });
    });

    // Afficher la première slide au chargement
    showSlide(0);
}

// Initialiser le carrousel quand la page est chargée
document.addEventListener('DOMContentLoaded', initCarousel);

// Bouton retour (un pas en arrière)
document.addEventListener('DOMContentLoaded', () => {
	const backBtn = document.getElementById('backButton');
	if (backBtn) {
		backBtn.addEventListener('click', (e) => {
			e.preventDefault();
			if (window.history.length > 1) {
				window.history.back();
			} else {
				window.location.href = 'index.html';
			}
		});
	}
});

// Animation des éléments au scroll
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

// Observer les éléments à animer
document.addEventListener('DOMContentLoaded', () => {
    const animatedElements = document.querySelectorAll('.skill-card, .project-card, .timeline-content');
    
    animatedElements.forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(30px)';
        el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(el);
    });

    // Gestion de la navigation active
    const currentPage = window.location.pathname.split('/').pop() || 'index.html';
    const navLinks = document.querySelectorAll('.nav-link');
    
    navLinks.forEach(link => {
        if (link.getAttribute('href') === currentPage || 
            (currentPage === 'index.html' && link.getAttribute('href').includes('index.html'))) {
            link.classList.add('active');
        }
    });
});

// Gestion du formulaire de contact
const contactForm = document.querySelector('.contact-form');
if (contactForm) {
    contactForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        // Récupération des données du formulaire
        const formData = new FormData(this);
        const name = this.querySelector('#name').value;
        const email = this.querySelector('#email').value;
        const phone = this.querySelector('#phone').value;
        const company = this.querySelector('#company').value;
        const subject = this.querySelector('#subject').value;
        const message = this.querySelector('#message').value;
        const privacy = this.querySelector('input[name="privacy"]').checked;
        
        // Validation avancée
        if (!name || !email || !subject || !message) {
            showNotification('Veuillez remplir tous les champs obligatoires', 'error');
            return;
        }
        
        if (!isValidEmail(email)) {
            showNotification('Veuillez entrer une adresse email valide', 'error');
            return;
        }
        
        if (!privacy) {
            showNotification('Veuillez accepter la politique de confidentialité', 'error');
            return;
        }
        
        // Animation du bouton de soumission
        const submitBtn = this.querySelector('.submit-btn');
        submitBtn.classList.add('loading');
        submitBtn.disabled = true;
        
        // Simulation d'envoi (remplacer par votre logique d'envoi)
        showNotification('Envoi en cours...', 'info');
        
        setTimeout(() => {
            showNotification('Message envoyé avec succès ! Je vous répondrai dans les plus brefs délais.', 'success');
            this.reset();
            submitBtn.classList.remove('loading');
            submitBtn.disabled = false;
        }, 3000);
    });
}

// Validation email
function isValidEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

// Système de notification
function showNotification(message, type = 'info') {
    // Supprimer les notifications existantes
    const existingNotifications = document.querySelectorAll('.notification');
    existingNotifications.forEach(notification => notification.remove());
    
    // Créer la notification
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.innerHTML = `
        <div class="notification-content">
            <span class="notification-message">${message}</span>
            <button class="notification-close">&times;</button>
        </div>
    `;
    
    // Styles de la notification
    notification.style.cssText = `
        position: fixed;
        top: 100px;
        right: 20px;
        background: ${type === 'success' ? '#10b981' : type === 'error' ? '#ef4444' : '#3b82f6'};
        color: white;
        padding: 1rem 1.5rem;
        border-radius: 8px;
        box-shadow: 0 4px 20px rgba(0, 0, 0, 0.15);
        z-index: 10000;
        transform: translateX(400px);
        transition: transform 0.3s ease;
        max-width: 400px;
    `;
    
    // Ajouter au DOM
    document.body.appendChild(notification);
    
    // Animation d'entrée
    setTimeout(() => {
        notification.style.transform = 'translateX(0)';
    }, 100);
    
    // Fermer la notification
    const closeBtn = notification.querySelector('.notification-close');
    closeBtn.addEventListener('click', () => {
        notification.style.transform = 'translateX(400px)';
        setTimeout(() => notification.remove(), 300);
    });
    
    // Auto-fermeture après 5 secondes
    setTimeout(() => {
        if (notification.parentNode) {
            notification.style.transform = 'translateX(400px)';
            setTimeout(() => notification.remove(), 300);
        }
    }, 5000);
}

// Animation des statistiques au scroll
function animateStats() {
    const stats = document.querySelectorAll('.stat-number');
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const target = entry.target;
                const finalValue = target.textContent;
                const numericValue = parseInt(finalValue.replace(/\D/g, ''));
                
                if (numericValue > 0) {
                    animateNumber(target, 0, numericValue, 2000);
                }
                observer.unobserve(target);
            }
        });
    }, { threshold: 0.5 });
    
    stats.forEach(stat => observer.observe(stat));
}

function animateNumber(element, start, end, duration) {
    const startTime = performance.now();
    const increment = end > start ? 1 : -1;
    
    function updateNumber(currentTime) {
        const elapsed = currentTime - startTime;
        const progress = Math.min(elapsed / duration, 1);
        
        const current = Math.floor(start + (end - start) * progress);
        element.textContent = current + (element.textContent.includes('+') ? '+' : '') + 
                            (element.textContent.includes('%') ? '%' : '');
        
        if (progress < 1) {
            requestAnimationFrame(updateNumber);
        }
    }
    
    requestAnimationFrame(updateNumber);
}

// Initialiser les animations
document.addEventListener('DOMContentLoaded', () => {
    animateStats();
});

// Effet de parallaxe léger pour la section hero
window.addEventListener('scroll', () => {
    const scrolled = window.pageYOffset;
    const heroImage = document.querySelector('.hero-image');
    
    if (heroImage) {
        const rate = scrolled * -0.5;
        heroImage.style.transform = `translateY(${rate}px)`;
    }
});

// Ajout de classes CSS pour les animations
document.addEventListener('DOMContentLoaded', () => {
    // Ajouter des classes pour les animations CSS
    const sections = document.querySelectorAll('section');
    
    const sectionObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animate-in');
            }
        });
    }, { threshold: 0.1 });
    
    sections.forEach(section => {
        sectionObserver.observe(section);
    });
});

// Gestion des erreurs de chargement des images
document.addEventListener('DOMContentLoaded', () => {
    const imagePlaceholders = document.querySelectorAll('.image-placeholder');
    
    imagePlaceholders.forEach(placeholder => {
        // Ajouter un effet de hover
        placeholder.addEventListener('mouseenter', () => {
            placeholder.style.transform = 'scale(1.05)';
        });
        
        placeholder.addEventListener('mouseleave', () => {
            placeholder.style.transform = 'scale(1)';
        });
    });
});

// Amélioration de l'accessibilité
document.addEventListener('DOMContentLoaded', () => {
    // Ajouter des attributs ARIA
    const navLinks = document.querySelectorAll('.nav-link');
    navLinks.forEach((link, index) => {
        link.setAttribute('aria-label', `Aller à la section ${link.textContent}`);
    });
    
    // Améliorer la navigation au clavier
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') {
            // Fermer le menu mobile avec la touche Échap
            hamburger.classList.remove('active');
            navMenu.classList.remove('active');
        }
    });
});

// Fonction pour afficher les détails des compétences avec SweetAlert2
function showSkillDetails(skillType) {
    const skillDetails = {
        'etudes-techniques': {
            title: 'Études Techniques et Préparation de Projet',
            icon: 'fas fa-drafting-compass',
            color: '#2563eb',
            gradient: 'linear-gradient(135deg, #2563eb, #1d4ed8)',
            content: `
                <div class="skill-modal-content">
                    <div class="skill-intro">
                        <div class="intro-badge">
                            <i class="fas fa-info-circle"></i>
                            <span>Phase Préparatoire</span>
                        </div>
                        <p class="intro-text">
                            Ici, il s'agit de tout le travail <strong>avant</strong> le début des travaux sur le terrain.
                        </p>
                    </div>
                    
                    <div class="skill-section">
                        <div class="section-header">
                            <div class="section-icon">
                                <i class="fas fa-search"></i>
                            </div>
                            <h4>Analyse complète des plans</h4>
                        </div>
                        <div class="section-content">
                            <div class="skill-item">
                                <span class="skill-badge">Architecture</span>
                                <strong>Plans architecturaux</strong>
                            </div>
                            <div class="skill-item">
                                <span class="skill-badge">Structure</span>
                                <strong>Plans structurels</strong>
                            </div>
                            <div class="skill-item">
                                <span class="skill-badge">VRD</span>
                                <strong>Plans VRD</strong> pour identifier les contraintes et les incohérences
                            </div>
                        </div>
                    </div>
                    
                    <div class="skill-section">
                        <div class="section-header">
                            <div class="section-icon">
                                <i class="fas fa-file-contract"></i>
                            </div>
                            <h4>Lecture et exploitation des documents contractuels</h4>
                        </div>
                        <div class="section-content">
                            <div class="skill-item">
                                <span class="skill-badge">CCTP</span>
                                <strong>Cahier des Clauses Techniques Particulières</strong>
                            </div>
                            <div class="skill-item">
                                <span class="skill-badge">BPU</span>
                                <strong>Bordereau des Prix Unitaires</strong>
                            </div>
                            <div class="skill-item">
                                <span class="skill-badge">DPGF</span>
                                <strong>Décomposition du Prix Global et Forfaitaire</strong>
                            </div>
                        </div>
                    </div>
                    
                    <div class="skill-section">
                        <div class="section-header">
                            <div class="section-icon">
                                <i class="fas fa-calculator"></i>
                            </div>
                            <h4>Réalisation du prédimensionnement</h4>
                        </div>
                        <div class="section-content">
                            <p class="skill-description">
                                Des éléments structurels (dalles, poutres, poteaux, semelles, murs de soutènement) 
                                en tenant compte des charges et normes marocaines.
                            </p>
                            <div class="norms-badges">
                                <span class="norm-badge">RPS 2011</span>
                                <span class="norm-badge">BAEL</span>
                            </div>
                        </div>
                    </div>
                    
                    <div class="skill-section">
                        <div class="section-header">
                            <div class="section-icon">
                                <i class="fas fa-drafting-compass"></i>
                            </div>
                            <h4>Création et modification de plans</h4>
                        </div>
                        <div class="section-content">
                            <p class="skill-description">
                                <strong>Plans de coffrage</strong> sur <strong>AutoCAD</strong> et <strong>Revit</strong> 
                                avec précision des dimensions, sections et détails techniques.
                            </p>
                            <div class="software-badges">
                                <span class="software-badge">AutoCAD</span>
                                <span class="software-badge">Revit</span>
                            </div>
                        </div>
                    </div>
                    
                    <div class="skill-section">
                        <div class="section-header">
                            <div class="section-icon">
                                <i class="fas fa-cogs"></i>
                            </div>
                            <h4>Élaboration de plans de ferraillage</h4>
                        </div>
                        <div class="section-content">
                            <p class="skill-description">
                                Sur <strong>ASD</strong> (Autodesk Structural Detailing) pour assurer la conformité 
                                aux calculs structurels.
                            </p>
                            <div class="software-badges">
                                <span class="software-badge">ASD</span>
                            </div>
                        </div>
                    </div>
                </div>
            `
        },
        'bim-modelisation': {
            title: 'Modélisation BIM et Extraction de Données',
            icon: 'fas fa-cube',
            color: '#7c3aed',
            gradient: 'linear-gradient(135deg, #7c3aed, #6d28d9)',
            content: `
                <div class="skill-modal-content">
                    <div class="skill-intro">
                        <div class="intro-badge">
                            <i class="fas fa-cube"></i>
                            <span>Modélisation 3D</span>
                        </div>
                        <p class="intro-text">
                            Maîtrise complète de la modélisation BIM pour une gestion optimale des projets.
                        </p>
                    </div>
                    
                    <div class="skill-section">
                        <div class="section-header">
                            <div class="section-icon">
                                <i class="fas fa-cube"></i>
                            </div>
                            <h4>Modélisation 3D sur Revit</h4>
                        </div>
                        <div class="section-content">
                            <div class="skill-item">
                                <span class="skill-badge">Architecture</span>
                                <strong>Revit Architecture</strong> pour la modélisation architecturale
                            </div>
                            <div class="skill-item">
                                <span class="skill-badge">Structure</span>
                                <strong>Revit Structure</strong> pour la modélisation structurelle
                            </div>
                            <div class="skill-item">
                                <span class="skill-badge">Coordination</span>
                                Coordination entre les différents modèles
                            </div>
                        </div>
                    </div>
                    
                    <div class="skill-section">
                        <div class="section-header">
                            <div class="section-icon">
                                <i class="fas fa-clock"></i>
                            </div>
                            <h4>Simulation 4D avec Navisworks</h4>
                        </div>
                        <div class="section-content">
                            <div class="skill-item">
                                <span class="skill-badge">Planning</span>
                                Intégration du planning dans le modèle 3D
                            </div>
                            <div class="skill-item">
                                <span class="skill-badge">Simulation</span>
                                Simulation de l'avancement des travaux
                            </div>
                            <div class="skill-item">
                                <span class="skill-badge">Détection</span>
                                Détection des conflits temporels
                            </div>
                        </div>
                    </div>
                    
                    <div class="skill-section">
                        <div class="section-header">
                            <div class="section-icon">
                                <i class="fas fa-database"></i>
                            </div>
                            <h4>Extraction automatique des quantités</h4>
                        </div>
                        <div class="section-content">
                            <div class="skill-item">
                                <span class="skill-badge">Métrés</span>
                                Génération automatique des métrés
                            </div>
                            <div class="skill-item">
                                <span class="skill-badge">Clash</span>
                                Détection des clashs entre disciplines
                            </div>
                            <div class="skill-item">
                                <span class="skill-badge">Rapports</span>
                                Rapports détaillés et visualisations
                            </div>
                        </div>
                    </div>
                    
                    <div class="software-showcase">
                        <h5>Logiciels maîtrisés</h5>
                        <div class="software-badges">
                            <span class="software-badge">Revit Architecture</span>
                            <span class="software-badge">Revit Structure</span>
                            <span class="software-badge">Navisworks</span>
                        </div>
                    </div>
                </div>
            `
        },
        'metre-estimation': {
            title: 'Métré et Estimation',
            icon: 'fas fa-calculator',
            color: '#059669',
            gradient: 'linear-gradient(135deg, #059669, #047857)',
            content: `
                <div class="skill-modal-content">
                    <div class="skill-intro">
                        <div class="intro-badge">
                            <i class="fas fa-calculator"></i>
                            <span>Calculs Précis</span>
                        </div>
                        <p class="intro-text">
                            Expertise en quantification et estimation pour optimiser les coûts de projet.
                        </p>
                    </div>
                    
                    <div class="skill-section">
                        <div class="section-header">
                            <div class="section-icon">
                                <i class="fas fa-ruler"></i>
                            </div>
                            <h4>Métrés quantitatifs et estimatifs</h4>
                        </div>
                        <div class="section-content">
                            <div class="skill-item">
                                <span class="skill-badge">Matériaux</span>
                                Calculs précis des quantités de matériaux
                            </div>
                            <div class="skill-item">
                                <span class="skill-badge">Main d'œuvre</span>
                                Estimation des coûts de main d'œuvre
                            </div>
                            <div class="skill-item">
                                <span class="skill-badge">Équipements</span>
                                Évaluation des coûts d'équipements
                            </div>
                        </div>
                    </div>
                    
                    <div class="skill-section">
                        <div class="section-header">
                            <div class="section-icon">
                                <i class="fas fa-chart-bar"></i>
                            </div>
                            <h4>Analyse des prix unitaires</h4>
                        </div>
                        <div class="section-content">
                            <div class="skill-item">
                                <span class="skill-badge">Marché</span>
                                Étude de marché des matériaux
                            </div>
                            <div class="skill-item">
                                <span class="skill-badge">Fournisseurs</span>
                                Comparaison des prix fournisseurs
                            </div>
                            <div class="skill-item">
                                <span class="skill-badge">Optimisation</span>
                                Optimisation des coûts
                            </div>
                        </div>
                    </div>
                    
                    <div class="skill-section">
                        <div class="section-header">
                            <div class="section-icon">
                                <i class="fas fa-tools"></i>
                            </div>
                            <h4>Outils de calcul</h4>
                        </div>
                        <div class="section-content">
                            <div class="skill-item">
                                <span class="skill-badge">Excel</span>
                                Calculs complexes et automatisés
                            </div>
                            <div class="skill-item">
                                <span class="skill-badge">CYPE</span>
                                Calculs structurels avancés
                            </div>
                            <div class="skill-item">
                                <span class="skill-badge">Covadis</span>
                                Métrés topographiques précis
                            </div>
                        </div>
                    </div>
                    
                    <div class="software-showcase">
                        <h5>Logiciels maîtrisés</h5>
                        <div class="software-badges">
                            <span class="software-badge">Excel</span>
                            <span class="software-badge">CYPE</span>
                            <span class="software-badge">Covadis</span>
                        </div>
                    </div>
                </div>
            `
        },
        'planification-delais': {
            title: 'Planification et Gestion des Délais',
            icon: 'fas fa-chart-line',
            content: `
                <div style="text-align: left; line-height: 1.6;">
                    <h4 style="color: #1f2937; margin-bottom: 15px;">
                        <i class="fas fa-calendar-alt" style="color: #2563eb; margin-right: 8px;"></i>
                        Plannings manuels détaillés
                    </h4>
                    <ul style="margin-left: 20px; color: #4b5563; margin-bottom: 20px;">
                        <li>Décomposition des tâches</li>
                        <li>Estimation des durées</li>
                        <li>Identification des dépendances</li>
                    </ul>
                    
                    <h4 style="color: #1f2937; margin-bottom: 15px;">
                        <i class="fas fa-project-diagram" style="color: #2563eb; margin-right: 8px;"></i>
                        MS Project pour suivi
                    </h4>
                    <ul style="margin-left: 20px; color: #4b5563; margin-bottom: 20px;">
                        <li>Création de diagrammes de Gantt</li>
                        <li>Suivi de l'avancement</li>
                        <li>Gestion des ressources</li>
                    </ul>
                    
                    <h4 style="color: #1f2937; margin-bottom: 15px;">
                        <i class="fas fa-route" style="color: #2563eb; margin-right: 8px;"></i>
                        Optimisation des délais
                    </h4>
                    <ul style="margin-left: 20px; color: #4b5563;">
                        <li>Identification du chemin critique</li>
                        <li>Intégration 4D avec le modèle BIM</li>
                        <li>Optimisation des séquences de travaux</li>
                    </ul>
                </div>
            `
        },
        'suivi-chantier': {
            title: 'Suivi et Contrôle de Chantier',
            icon: 'fas fa-hard-hat',
            content: `
                <div style="text-align: left; line-height: 1.6;">
                    <h4 style="color: #1f2937; margin-bottom: 15px;">
                        <i class="fas fa-shield-alt" style="color: #2563eb; margin-right: 8px;"></i>
                        Contrôle des ferraillages
                    </h4>
                    <ul style="margin-left: 20px; color: #4b5563; margin-bottom: 20px;">
                        <li>Vérification des diamètres et espacements</li>
                        <li>Contrôle des longueurs d'ancrage</li>
                        <li>Validation des plans de ferraillage</li>
                    </ul>
                    
                    <h4 style="color: #1f2937; margin-bottom: 15px;">
                        <i class="fas fa-clipboard-check" style="color: #2563eb; margin-right: 8px;"></i>
                        Vérification des quantités exécutées
                    </h4>
                    <ul style="margin-left: 20px; color: #4b5563; margin-bottom: 20px;">
                        <li>Mesures sur site</li>
                        <li>Comparaison avec les plans</li>
                        <li>Validation des situations mensuelles</li>
                    </ul>
                    
                    <h4 style="color: #1f2937; margin-bottom: 15px;">
                        <i class="fas fa-users" style="color: #2563eb; margin-right: 8px;"></i>
                        Réunions de chantier
                    </h4>
                    <ul style="margin-left: 20px; color: #4b5563;">
                        <li>Coordination avec les équipes</li>
                        <li>Application des normes de sécurité</li>
                        <li>Suivi de la qualité des travaux</li>
                    </ul>
                </div>
            `
        },
        'enactus': {
            title: 'Engagement Associatif et Entrepreneurial (Enactus)',
            icon: 'fas fa-users',
            content: `
                <div style="text-align: left; line-height: 1.6;">
                    <h4 style="color: #1f2937; margin-bottom: 15px;">
                        <i class="fas fa-leaf" style="color: #2563eb; margin-right: 8px;"></i>
                        Projets à impact social et environnemental
                    </h4>
                    <ul style="margin-left: 20px; color: #4b5563; margin-bottom: 20px;">
                        <li>Développement de solutions durables</li>
                        <li>Innovation dans le secteur BTP</li>
                        <li>Impact positif sur la communauté</li>
                    </ul>
                    
                    <h4 style="color: #1f2937; margin-bottom: 15px;">
                        <i class="fas fa-lightbulb" style="color: #2563eb; margin-right: 8px;"></i>
                        Solutions innovantes BTP
                    </h4>
                    <ul style="margin-left: 20px; color: #4b5563; margin-bottom: 20px;">
                        <li>Recherche de nouvelles technologies</li>
                        <li>Optimisation des processus</li>
                        <li>Réduction de l'impact environnemental</li>
                    </ul>
                    
                    <h4 style="color: #1f2937; margin-bottom: 15px;">
                        <i class="fas fa-handshake" style="color: #2563eb; margin-right: 8px;"></i>
                        Travail d'équipe pluridisciplinaire
                    </h4>
                    <ul style="margin-left: 20px; color: #4b5563;">
                        <li>Coordination de projets associatifs</li>
                        <li>Collaboration avec différents profils</li>
                        <li>Développement de compétences transversales</li>
                    </ul>
                </div>
            `
        }
    };

    const skill = skillDetails[skillType];
    
    if (skill) {
        Swal.fire({
            title: `<div class="swal-title-container">
                        <div class="swal-icon-container" style="background: ${skill.gradient || 'linear-gradient(135deg, #2563eb, #1d4ed8)'}">
                            ${skillType === 'etudes-techniques' ? 
                                '<img src="5d397e07d700000053eae9d0.jpg" alt="Études techniques" class="swal-icon-image">' : 
                                skillType === 'bim-modelisation' ?
                                '<img src="NavVis-scan-to-BIM-3-header.jpg" alt="Modélisation BIM" class="swal-icon-image">' :
                                skillType === 'metre-estimation' ?
                                '<img src="Métré et Estimation Des Prix.JPG" alt="Métré et estimation" class="swal-icon-image">' :
                                skillType === 'planification-delais' ?
                                '<img src="WhatsApp Image 2025-08-10 at 14.55.10.jpeg" alt="Planification et gestion des délais" class="swal-icon-image">' :
                                skillType === 'suivi-chantier' ?
                                '<img src="Untitlewwd.jpeg" alt="Suivi et contrôle de chantier" class="swal-icon-image">' :
                                skillType === 'enactus' ?
                                '<img src="Untiqqtled.jpeg" alt="Engagement associatif et entrepreneurial" class="swal-icon-image">' :
                                `<i class="${skill.icon}"></i>`
                            }
                        </div>
                        <div class="swal-title-content">
                            <h2>${skill.title}</h2>
                            <div class="swal-subtitle">Compétence technique avancée</div>
                        </div>
                        <div class="particles-container">
                            <div class="particle"></div>
                            <div class="particle"></div>
                            <div class="particle"></div>
                            <div class="particle"></div>
                            <div class="particle"></div>
                        </div>
                    </div>`,
            html: skill.content,
            width: '900px',
            showCloseButton: true,
            showConfirmButton: false,
            showDenyButton: false,
            customClass: {
                popup: 'swal-custom-popup',
                title: 'swal-custom-title',
                htmlContainer: 'swal-custom-content',
                closeButton: 'swal-custom-close'
            },
            background: '#ffffff',
            backdrop: 'rgba(0, 0, 0, 0.6)',
            allowOutsideClick: true,
            allowEscapeKey: true,
            customStyle: {
                '--skill-color': skill.color || '#2563eb',
                '--skill-gradient': skill.gradient || 'linear-gradient(135deg, #2563eb, #1d4ed8)'
            },
            didOpen: () => {
                // Animation des particules
                const particles = document.querySelectorAll('.particle');
                particles.forEach((particle, index) => {
                    particle.style.animationDelay = `${index * 0.5}s`;
                });
                
                // Animation d'entrée des sections
                const sections = document.querySelectorAll('.skill-section');
                sections.forEach((section, index) => {
                    section.style.opacity = '0';
                    section.style.transform = 'translateY(20px)';
                    setTimeout(() => {
                        section.style.transition = 'all 0.6s ease';
                        section.style.opacity = '1';
                        section.style.transform = 'translateY(0)';
                    }, index * 200);
                });
            }
        });
    }
} 

// Galerie SweetAlert2 pour les boutons "Voir les maquettes"
document.addEventListener('DOMContentLoaded', () => {
	function openGallery(title, images) {
		const html = `
			<div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(220px,1fr));gap:12px;">
				${images.map(src => `
					<div style=\"border-radius:12px;overflow:hidden;box-shadow:0 6px 18px rgba(0,0,0,0.12);\">\n<img src=\"${src}\" alt=\"Maquette\" style=\"width:100%;height:220px;object-fit:cover;display:block;\">\n</div>
				`).join('')}
			</div>
		`;
		Swal.fire({ title, html, width: '900px', showCloseButton: true, showConfirmButton: false, background: '#ffffff', backdrop: 'rgba(0,0,0,0.6)' });
	}

	// Empêche le handler de scroll des ancres d'interférer
	document.querySelectorAll('.open-gallery').forEach(btn => {
		btn.addEventListener('click', (e) => {
			e.preventDefault();
			e.stopPropagation();
			const gallery = btn.getAttribute('data-gallery');
			if (gallery === 'project1') {
				openGallery('Maquettes – Projet 1', ['pr1im1.jpeg','pr1im2.jpeg','pr1im4.jpeg']);
			} else if (gallery === 'project2') {
				openGallery('Maquettes – Projet 2', ['pr2image.jpeg']);
			}
		});
	});
}); 

// Event delegation for project galleries
document.addEventListener('DOMContentLoaded', () => {
	const projectsGrid = document.querySelector('#projets .projects-grid');
	if (!projectsGrid) return;

	projectsGrid.addEventListener('click', (e) => {
		const trigger = e.target.closest('.open-gallery');
		if (!trigger) return;
		e.preventDefault();
		e.stopPropagation();
		const title = trigger.getAttribute('data-title') || 'Maquettes';
		const imagesAttr = trigger.getAttribute('data-images') || '';
		const images = imagesAttr.split(',').map(s => s.trim()).filter(Boolean);
		if (images.length === 0) return;

		const html = `
			<div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(220px,1fr));gap:12px;">
				${images.map(src => `
					<div style=\"border-radius:12px;overflow:hidden;box-shadow:0 6px 18px rgba(0,0,0,0.12);\">\n<img src=\"${src}\" alt=\"Maquette\" style=\"width:100%;height:220px;object-fit:cover;display:block;\">\n</div>
				`).join('')}
			</div>`;
		Swal.fire({ title, html, width: '900px', showCloseButton: true, showConfirmButton: false, background: '#ffffff', backdrop: 'rgba(0,0,0,0.6)' });
	});
}); 