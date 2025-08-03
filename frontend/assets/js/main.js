// ===== FONCTIONS UTILITAIRES =====

// Gestion du sidebar mobile
function initSidebar() {
    const sidebarToggle = document.getElementById('sidebarToggle');
    const sidebar = document.getElementById('sidebar');
    
    if (sidebarToggle && sidebar) {
        sidebarToggle.addEventListener('click', () => {
            sidebar.classList.toggle('active');
        });
        
        // Fermer le sidebar en cliquant sur l'overlay
        document.addEventListener('click', (e) => {
            if (!sidebar.contains(e.target) && !sidebarToggle.contains(e.target)) {
                sidebar.classList.remove('active');
            }
        });
    }
}

// Gestion des modals
function initModals() {
    const modalTriggers = document.querySelectorAll('[data-modal]');
    const modalOverlays = document.querySelectorAll('.modal-overlay');
    
    // Ouvrir les modals
    modalTriggers.forEach(trigger => {
        trigger.addEventListener('click', (e) => {
            e.preventDefault();
            const modalId = trigger.getAttribute('data-modal');
            const modal = document.getElementById(modalId);
            if (modal) {
                modal.classList.add('active');
                document.body.style.overflow = 'hidden';
            }
        });
    });
    
    // Fermer les modals
    modalOverlays.forEach(overlay => {
        overlay.addEventListener('click', (e) => {
            if (e.target === overlay) {
                overlay.classList.remove('active');
                document.body.style.overflow = '';
            }
        });
        
        const closeBtn = overlay.querySelector('.modal-close');
        if (closeBtn) {
            closeBtn.addEventListener('click', () => {
                overlay.classList.remove('active');
                document.body.style.overflow = '';
            });
        }
    });
}

// Gestion des formulaires
function initForms() {
    const forms = document.querySelectorAll('form');
    
    forms.forEach(form => {
        form.addEventListener('submit', (e) => {
            e.preventDefault();
            handleFormSubmit(form);
        });
    });
}

function handleFormSubmit(form) {
    const formData = new FormData(form);
    const data = Object.fromEntries(formData);
    
    // Validation basique
    if (validateForm(data)) {
        // Simulation d'envoi
        showLoading(form);
        
        setTimeout(() => {
            hideLoading(form);
            showAlert('Formulaire envoyé avec succès !', 'success');
            form.reset();
        }, 1500);
    }
}

function validateForm(data) {
    const requiredFields = ['name', 'email'];
    
    for (let field of requiredFields) {
        if (!data[field] || data[field].trim() === '') {
            showAlert(`Le champ ${field} est requis.`, 'danger');
            return false;
        }
    }
    
    return true;
}

// Gestion des alertes
function showAlert(message, type = 'info') {
    const alertContainer = document.getElementById('alert-container') || createAlertContainer();
    
    const alert = document.createElement('div');
    alert.className = `alert alert-${type}`;
    alert.innerHTML = `
        <i class="fas fa-${getAlertIcon(type)}"></i>
        <span>${message}</span>
        <button class="alert-close" onclick="this.parentElement.remove()">
            <i class="fas fa-times"></i>
        </button>
    `;
    
    alertContainer.appendChild(alert);
    
    // Auto-remove après 5 secondes
    setTimeout(() => {
        if (alert.parentElement) {
            alert.remove();
        }
    }, 5000);
}

function createAlertContainer() {
    const container = document.createElement('div');
    container.id = 'alert-container';
    container.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        z-index: 10000;
        max-width: 400px;
    `;
    document.body.appendChild(container);
    return container;
}

function getAlertIcon(type) {
    const icons = {
        success: 'check-circle',
        warning: 'exclamation-triangle',
        danger: 'times-circle',
        info: 'info-circle'
    };
    return icons[type] || 'info-circle';
}

// Gestion du loading
function showLoading(element) {
    const loadingSpinner = document.createElement('div');
    loadingSpinner.className = 'loading-spinner';
    loadingSpinner.id = 'loading-spinner';
    
    element.appendChild(loadingSpinner);
    element.style.position = 'relative';
    element.style.opacity = '0.7';
    element.style.pointerEvents = 'none';
}

function hideLoading(element) {
    const spinner = element.querySelector('#loading-spinner');
    if (spinner) {
        spinner.remove();
    }
    element.style.opacity = '';
    element.style.pointerEvents = '';
}

// Gestion de la recherche
function initSearch() {
    const searchInputs = document.querySelectorAll('.search-input');
    
    searchInputs.forEach(input => {
        input.addEventListener('input', debounce((e) => {
            const query = e.target.value.toLowerCase();
            const items = document.querySelectorAll(e.target.dataset.target || '.searchable-item');
            
            items.forEach(item => {
                const text = item.textContent.toLowerCase();
                if (text.includes(query)) {
                    item.style.display = '';
                } else {
                    item.style.display = 'none';
                }
            });
        }, 300));
    });
}

// Debounce function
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

// Gestion des filtres
function initFilters() {
    const filterSelects = document.querySelectorAll('.filter-select');
    
    filterSelects.forEach(select => {
        select.addEventListener('change', (e) => {
            const filterValue = e.target.value;
            const items = document.querySelectorAll(e.target.dataset.target || '.filterable-item');
            
            items.forEach(item => {
                const itemValue = item.dataset.filter || '';
                if (filterValue === 'all' || itemValue === filterValue) {
                    item.style.display = '';
                } else {
                    item.style.display = 'none';
                }
            });
        });
    });
}

// Gestion des tableaux
function initTables() {
    const tables = document.querySelectorAll('.table');
    
    tables.forEach(table => {
        const headers = table.querySelectorAll('th[data-sort]');
        
        headers.forEach(header => {
            header.addEventListener('click', () => {
                const column = header.dataset.sort;
                const tbody = table.querySelector('tbody');
                const rows = Array.from(tbody.querySelectorAll('tr'));
                
                rows.sort((a, b) => {
                    const aValue = a.querySelector(`td[data-${column}]`).textContent;
                    const bValue = b.querySelector(`td[data-${column}]`).textContent;
                    
                    if (header.classList.contains('sort-desc')) {
                        return aValue.localeCompare(bValue);
                    } else {
                        return bValue.localeCompare(aValue);
                    }
                });
                
                // Toggle sort direction
                headers.forEach(h => h.classList.remove('sort-asc', 'sort-desc'));
                header.classList.toggle('sort-asc', !header.classList.contains('sort-desc'));
                header.classList.toggle('sort-desc', header.classList.contains('sort-asc'));
                
                // Reorder rows
                rows.forEach(row => tbody.appendChild(row));
            });
        });
    });
}

// Gestion des graphiques
function initCharts() {
    const chartContainers = document.querySelectorAll('.chart-container');
    
    chartContainers.forEach(container => {
        const canvas = container.querySelector('canvas');
        if (canvas && typeof Chart !== 'undefined') {
            const ctx = canvas.getContext('2d');
            const chartType = canvas.dataset.type || 'bar';
            const chartData = JSON.parse(canvas.dataset.chart || '{}');
            
            new Chart(ctx, {
                type: chartType,
                data: chartData,
                options: {
                    responsive: true,
                    maintainAspectRatio: false,
                    plugins: {
                        legend: {
                            position: 'bottom'
                        }
                    }
                }
            });
        }
    });
}

// Gestion des confirmations
function confirmAction(message, callback) {
    const modal = document.createElement('div');
    modal.className = 'modal-overlay active';
    modal.innerHTML = `
        <div class="modal">
            <div class="modal-header">
                <h3 class="modal-title">Confirmation</h3>
                <button class="modal-close">&times;</button>
            </div>
            <div class="modal-body">
                <p>${message}</p>
            </div>
            <div class="modal-footer">
                <button class="btn btn-secondary" onclick="this.closest('.modal-overlay').remove()">Annuler</button>
                <button class="btn btn-danger" onclick="this.closest('.modal-overlay').remove(); ${callback}()">Confirmer</button>
            </div>
        </div>
    `;
    
    document.body.appendChild(modal);
    
    // Fermer avec Escape
    const handleEscape = (e) => {
        if (e.key === 'Escape') {
            modal.remove();
            document.removeEventListener('keydown', handleEscape);
        }
    };
    document.addEventListener('keydown', handleEscape);
}

// Gestion de la navigation active
function setActiveNavItem() {
    const currentPath = window.location.pathname;
    const navItems = document.querySelectorAll('.nav-item a');
    
    navItems.forEach(item => {
        if (item.getAttribute('href') && currentPath.includes(item.getAttribute('href'))) {
            item.parentElement.classList.add('active');
        }
    });
}

// Gestion du thème (dark/light mode)
function initThemeToggle() {
    const themeToggle = document.getElementById('theme-toggle');
    
    if (themeToggle) {
        const currentTheme = localStorage.getItem('theme') || 'light';
        document.documentElement.setAttribute('data-theme', currentTheme);
        
        themeToggle.addEventListener('click', () => {
            const currentTheme = document.documentElement.getAttribute('data-theme');
            const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
            
            document.documentElement.setAttribute('data-theme', newTheme);
            localStorage.setItem('theme', newTheme);
        });
    }
}

// ===== INITIALISATION =====

document.addEventListener('DOMContentLoaded', function() {
    // Initialiser tous les composants
    initSidebar();
    initModals();
    initForms();
    initSearch();
    initFilters();
    initTables();
    initCharts();
    setActiveNavItem();
    initThemeToggle();
    
    // Gestion des erreurs globales
    window.addEventListener('error', (e) => {
        console.error('Erreur JavaScript:', e.error);
        // Ne pas afficher d'alerte pour les erreurs non critiques
        if (e.error && e.error.message && !e.error.message.includes('Chart')) {
            showAlert('Une erreur est survenue. Veuillez rafraîchir la page.', 'danger');
        }
    });
    
    // Gestion des clics sur les liens externes
    document.addEventListener('click', (e) => {
        if (e.target.tagName === 'A' && e.target.href && e.target.href.startsWith('http')) {
            e.preventDefault();
            if (confirm('Voulez-vous ouvrir ce lien dans un nouvel onglet ?')) {
                window.open(e.target.href, '_blank');
            }
        }
    });
});

// ===== FONCTIONS EXPORTÉES =====

// Fonction pour créer une carte de statistiques
function createStatsCard(title, value, icon, type = 'primary', change = null) {
    return `
        <div class="stats-card ${type}">
            <div class="stats-card-header">
                <div class="stats-card-icon ${type}">
                    <i class="fas fa-${icon}"></i>
                </div>
                <div class="stats-card-title">${title}</div>
            </div>
            <div class="stats-card-value">${value}</div>
            ${change ? `
                <div class="stats-card-change ${change > 0 ? 'positive' : 'negative'}">
                    <i class="fas fa-${change > 0 ? 'arrow-up' : 'arrow-down'}"></i>
                    <span>${Math.abs(change)}%</span>
                </div>
            ` : ''}
        </div>
    `;
}

// Fonction pour créer une carte de salle
function createRoomCard(room) {
    return `
        <div class="room-card">
            <div class="room-card-image">
                <i class="fas fa-door-open"></i>
            </div>
            <div class="room-card-content">
                <div class="room-card-header">
                    <h3 class="room-card-title">${room.name}</h3>
                    <span class="room-card-status ${room.status}">${room.status}</span>
                </div>
                <div class="room-card-details">
                    <div class="room-card-detail">
                        <i class="fas fa-users"></i>
                        <span>Capacité: ${room.capacity} places</span>
                    </div>
                    <div class="room-card-detail">
                        <i class="fas fa-map-marker-alt"></i>
                        <span>Étage: ${room.floor}</span>
                    </div>
                </div>
                <div class="room-card-equipment">
                    ${room.equipment.map(eq => `<span class="equipment-tag">${eq}</span>`).join('')}
                </div>
                <div class="room-card-actions">
                    <button class="btn btn-sm btn-primary" onclick="viewRoom('${room.id}')">
                        <i class="fas fa-eye"></i> Voir
                    </button>
                    <button class="btn btn-sm btn-outline" onclick="editRoom('${room.id}')">
                        <i class="fas fa-edit"></i> Modifier
                    </button>
                </div>
            </div>
        </div>
    `;
}

// Fonction pour afficher une modal
function showModal(title, content, buttons = []) {
    const modal = document.createElement('div');
    modal.className = 'modal-overlay active';
    modal.innerHTML = `
        <div class="modal">
            <div class="modal-header">
                <h3 class="modal-title">${title}</h3>
                <button class="modal-close">&times;</button>
            </div>
            <div class="modal-body">
                ${content}
            </div>
            ${buttons.length > 0 ? `
                <div class="modal-footer">
                    ${buttons.map(btn => `
                        <button class="btn btn-${btn.type || 'secondary'}" onclick="${btn.onclick}">
                            ${btn.text}
                        </button>
                    `).join('')}
                </div>
            ` : ''}
        </div>
    `;
    
    document.body.appendChild(modal);
    return modal;
}

// Fonction pour formater les dates
function formatDate(date, format = 'DD/MM/YYYY') {
    const d = new Date(date);
    const day = String(d.getDate()).padStart(2, '0');
    const month = String(d.getMonth() + 1).padStart(2, '0');
    const year = d.getFullYear();
    
    return format
        .replace('DD', day)
        .replace('MM', month)
        .replace('YYYY', year);
}

// Fonction pour formater les heures
function formatTime(time) {
    return time.substring(0, 5);
}

// Export des fonctions pour utilisation dans d'autres fichiers
window.AppUtils = {
    showAlert,
    showModal,
    confirmAction,
    createStatsCard,
    createRoomCard,
    formatDate,
    formatTime
}; 