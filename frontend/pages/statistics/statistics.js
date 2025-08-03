 // ===== DONNÉES DE STATISTIQUES =====

// Données d'occupation par salle
const occupationData = {
    'A101': { capacity: 30, reservations: 45, hours: 180, utilization: 75 },
    'B205': { capacity: 50, reservations: 38, hours: 152, utilization: 68 },
    'C301': { capacity: 15, reservations: 52, hours: 208, utilization: 85 },
    'AMPH-A': { capacity: 100, reservations: 25, hours: 100, utilization: 45 },
    'D102': { capacity: 30, reservations: 42, hours: 168, utilization: 72 },
    'E203': { capacity: 50, reservations: 35, hours: 140, utilization: 62 },
    'F104': { capacity: 15, reservations: 48, hours: 192, utilization: 78 },
    'G305': { capacity: 30, reservations: 40, hours: 160, utilization: 70 },
    'H201': { capacity: 50, reservations: 32, hours: 128, utilization: 58 },
    'I103': { capacity: 15, reservations: 55, hours: 220, utilization: 88 }
};

// Données de réservations par jour
const reservationsByDay = {
    'Lundi': 25,
    'Mardi': 32,
    'Mercredi': 28,
    'Jeudi': 35,
    'Vendredi': 22,
    'Samedi': 8,
    'Dimanche': 2
};

// Données d'équipements
const equipmentUsage = {
    'Projecteur': 85,
    'Tableau': 95,
    'WiFi': 78,
    'Climatisation': 65,
    'Ordinateurs': 45
};

// Variables pour les graphiques
let charts = {};

// Fonction pour nettoyer tous les graphiques
function destroyAllCharts() {
    Object.values(charts).forEach(chart => {
        if (chart && typeof chart.destroy === 'function') {
            chart.destroy();
        }
    });
    charts = {};
}

// ===== INITIALISATION =====

document.addEventListener('DOMContentLoaded', function() {
    initializeStatistics();
});

function initializeStatistics() {
    // Nettoyer les graphiques existants
    destroyAllCharts();
    
    loadMetricsCards();
    initializeCharts();
    loadStatisticsTable();
    setupEventListeners();
}

// ===== GESTION DES MÉTRIQUES =====

function loadMetricsCards() {
    const container = document.getElementById('metricsCards');
    
    // Calculer les métriques globales
    const totalReservations = Object.values(occupationData).reduce((sum, data) => sum + data.reservations, 0);
    const totalHours = Object.values(occupationData).reduce((sum, data) => sum + data.hours, 0);
    const avgUtilization = Object.values(occupationData).reduce((sum, data) => sum + data.utilization, 0) / Object.keys(occupationData).length;
    const totalCapacity = Object.values(occupationData).reduce((sum, data) => sum + data.capacity, 0);
    
    const metrics = [
        {
            title: 'Total réservations',
            value: totalReservations,
            icon: 'calendar-check',
            type: 'primary',
            change: 12
        },
        {
            title: 'Heures utilisées',
            value: totalHours,
            icon: 'clock',
            type: 'success',
            change: 8
        },
        {
            title: 'Taux d\'utilisation moyen',
            value: Math.round(avgUtilization) + '%',
            icon: 'percentage',
            type: 'warning',
            change: -3
        },
        {
            title: 'Capacité totale',
            value: totalCapacity + ' places',
            icon: 'users',
            type: 'info',
            change: 0
        }
    ];
    
    container.innerHTML = metrics.map(metric => 
        createStatsCard(metric.title, metric.value, metric.icon, metric.type, metric.change)
    ).join('');
}

// ===== GESTION DES GRAPHIQUES =====

function initializeCharts() {
    // Vérifier que Chart.js est disponible
    if (typeof Chart === 'undefined') {
        console.warn('Chart.js n\'est pas chargé. Les graphiques ne seront pas affichés.');
        return;
    }
    
    initializeOccupationChart();
    initializeUtilizationChart();
    initializeReservationsChart();
    initializeEquipmentChart();
}

function initializeOccupationChart() {
    if (typeof Chart === 'undefined') {
        console.warn('Chart.js non disponible pour occupationChart');
        return;
    }
    
    const canvas = document.getElementById('occupationChart');
    if (!canvas) {
        console.warn('Canvas occupationChart non trouvé');
        return;
    }
    
    const ctx = canvas.getContext('2d');
    
    // Détruire le graphique existant s'il existe
    if (charts.occupationChart) {
        charts.occupationChart.destroy();
    }
    
    const data = {
        labels: Object.keys(occupationData),
        datasets: [{
            label: 'Réservations',
            data: Object.values(occupationData).map(d => d.reservations),
            backgroundColor: 'rgba(37, 99, 235, 0.8)',
            borderColor: 'rgba(37, 99, 235, 1)',
            borderWidth: 2
        }]
    };
    
    charts.occupationChart = new Chart(ctx, {
        type: 'bar',
        data: data,
        options: {
            responsive: true,
            maintainAspectRatio: false,
            scales: {
                y: {
                    beginAtZero: true
                }
            },
            plugins: {
                legend: {
                    display: false
                }
            }
        }
    });
}

function initializeUtilizationChart() {
    if (typeof Chart === 'undefined') {
        console.warn('Chart.js non disponible pour utilizationChart');
        return;
    }
    
    const canvas = document.getElementById('utilizationChart');
    if (!canvas) {
        console.warn('Canvas utilizationChart non trouvé');
        return;
    }
    
    const ctx = canvas.getContext('2d');
    
    // Détruire le graphique existant s'il existe
    if (charts.utilizationChart) {
        charts.utilizationChart.destroy();
    }
    
    const data = {
        labels: Object.keys(occupationData),
        datasets: [{
            label: 'Taux d\'utilisation (%)',
            data: Object.values(occupationData).map(d => d.utilization),
            backgroundColor: 'rgba(16, 185, 129, 0.8)',
            borderColor: 'rgba(16, 185, 129, 1)',
            borderWidth: 2,
            fill: false
        }]
    };
    
    charts.utilizationChart = new Chart(ctx, {
        type: 'line',
        data: data,
        options: {
            responsive: true,
            maintainAspectRatio: false,
            scales: {
                y: {
                    beginAtZero: true,
                    max: 100,
                    ticks: {
                        callback: function(value) {
                            return value + '%';
                        }
                    }
                }
            },
            plugins: {
                legend: {
                    display: false
                }
            }
        }
    });
}

function initializeReservationsChart() {
    if (typeof Chart === 'undefined') {
        console.warn('Chart.js non disponible pour reservationsChart');
        return;
    }
    
    const canvas = document.getElementById('reservationsChart');
    if (!canvas) {
        console.warn('Canvas reservationsChart non trouvé');
        return;
    }
    
    const ctx = canvas.getContext('2d');
    
    // Détruire le graphique existant s'il existe
    if (charts.reservationsChart) {
        charts.reservationsChart.destroy();
    }
    
    const data = {
        labels: Object.keys(reservationsByDay),
        datasets: [{
            label: 'Réservations',
            data: Object.values(reservationsByDay),
            backgroundColor: 'rgba(245, 158, 11, 0.8)',
            borderColor: 'rgba(245, 158, 11, 1)',
            borderWidth: 2
        }]
    };
    
    charts.reservationsChart = new Chart(ctx, {
        type: 'bar',
        data: data,
        options: {
            responsive: true,
            maintainAspectRatio: false,
            scales: {
                y: {
                    beginAtZero: true
                }
            },
            plugins: {
                legend: {
                    display: false
                }
            }
        }
    });
}

function initializeEquipmentChart() {
    if (typeof Chart === 'undefined') {
        console.warn('Chart.js non disponible pour equipmentChart');
        return;
    }
    
    const canvas = document.getElementById('equipmentChart');
    if (!canvas) {
        console.warn('Canvas equipmentChart non trouvé');
        return;
    }
    
    const ctx = canvas.getContext('2d');
    
    // Détruire le graphique existant s'il existe
    if (charts.equipmentChart) {
        charts.equipmentChart.destroy();
    }
    
    const data = {
        labels: Object.keys(equipmentUsage),
        datasets: [{
            label: 'Utilisation (%)',
            data: Object.values(equipmentUsage),
            backgroundColor: [
                'rgba(37, 99, 235, 0.8)',
                'rgba(16, 185, 129, 0.8)',
                'rgba(245, 158, 11, 0.8)',
                'rgba(239, 68, 68, 0.8)',
                'rgba(139, 92, 246, 0.8)'
            ],
            borderColor: [
                'rgba(37, 99, 235, 1)',
                'rgba(16, 185, 129, 1)',
                'rgba(245, 158, 11, 1)',
                'rgba(239, 68, 68, 1)',
                'rgba(139, 92, 246, 1)'
            ],
            borderWidth: 2
        }]
    };
    
    charts.equipmentChart = new Chart(ctx, {
        type: 'doughnut',
        data: data,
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

// ===== GESTION DU TABLEAU DE DONNÉES =====

function loadStatisticsTable() {
    const tbody = document.getElementById('statisticsTableBody');
    
    tbody.innerHTML = Object.entries(occupationData).map(([room, data]) => `
        <tr data-room="${room}" data-capacity="${data.capacity}" data-reservations="${data.reservations}" data-hours="${data.hours}" data-utilization="${data.utilization}">
            <td>${room}</td>
            <td>${data.capacity} places</td>
            <td>${data.reservations}</td>
            <td>${data.hours} heures</td>
            <td>
                <div class="utilization-bar">
                    <div class="utilization-fill" style="width: ${data.utilization}%"></div>
                    <span>${data.utilization}%</span>
                </div>
            </td>
            <td>
                <span class="equipment-tag">Projecteur</span>
                <span class="equipment-tag">Tableau</span>
                <span class="equipment-tag">WiFi</span>
            </td>
        </tr>
    `).join('');
}

// ===== GESTION DES FILTRES =====

function setupEventListeners() {
    // Filtres
    document.getElementById('periodFilter').addEventListener('change', applyFilters);
    document.getElementById('roomFilter').addEventListener('change', applyFilters);
    document.getElementById('chartTypeFilter').addEventListener('change', applyFilters);
}

function applyFilters() {
    const period = document.getElementById('periodFilter').value;
    const room = document.getElementById('roomFilter').value;
    const chartType = document.getElementById('chartTypeFilter').value;
    
    // Mettre à jour les graphiques selon les filtres
    updateCharts(period, room, chartType);
    
    // Mettre à jour le tableau
    updateStatisticsTable(period, room);
}

function updateCharts(period, room, chartType) {
    // Simuler des données différentes selon la période
    const periodMultipliers = {
        'week': 0.25,
        'month': 1,
        'quarter': 3,
        'year': 12
    };
    
    const multiplier = periodMultipliers[period] || 1;
    
    // Mettre à jour le graphique d'occupation
    if (charts.occupationChart) {
        const filteredData = room === 'all' ? occupationData : { [room]: occupationData[room] };
        
        charts.occupationChart.data.labels = Object.keys(filteredData);
        charts.occupationChart.data.datasets[0].data = Object.values(filteredData).map(d => 
            Math.round(d.reservations * multiplier)
        );
        charts.occupationChart.update();
    }
    
    // Mettre à jour le type de graphique si nécessaire
    if (chartType && charts.occupationChart) {
        charts.occupationChart.config.type = chartType;
        charts.occupationChart.update();
    }
}

function updateStatisticsTable(period, room) {
    const rows = document.querySelectorAll('#statisticsTableBody tr');
    
    rows.forEach(row => {
        const roomName = row.dataset.room;
        const shouldShow = room === 'all' || roomName === room;
        
        row.style.display = shouldShow ? '' : 'none';
    });
}

// ===== FONCTIONS DE RAFRAÎCHISSEMENT =====

function refreshChart(chartId) {
    const chart = charts[chartId];
    if (chart) {
        // Simuler un rafraîchissement avec de nouvelles données
        const newData = chart.data.datasets[0].data.map(value => 
            Math.round(value * (0.8 + Math.random() * 0.4))
        );
        
        chart.data.datasets[0].data = newData;
        chart.update('active');
        
        showAlert('Graphique rafraîchi avec succès !', 'success');
    }
}

// ===== GESTION DES EXPORTS =====

function exportToPDF() {
    showExportModal('pdf');
}

function exportToExcel() {
    showExportModal('excel');
}

function showExportModal(defaultFormat = 'pdf') {
    document.getElementById('exportFormat').value = defaultFormat;
    document.getElementById('exportModal').classList.add('active');
    document.body.style.overflow = 'hidden';
}

function closeExportModal() {
    document.getElementById('exportModal').classList.remove('active');
    document.body.style.overflow = '';
}

function confirmExport() {
    const format = document.getElementById('exportFormat').value;
    const period = document.getElementById('exportPeriod').value;
    
    // Simulation d'export
    showLoading(document.getElementById('exportModal'));
    
    setTimeout(() => {
        hideLoading(document.getElementById('exportModal'));
        closeExportModal();
        
        const formatNames = {
            'pdf': 'PDF',
            'excel': 'Excel',
            'csv': 'CSV'
        };
        
        showAlert(`Export ${formatNames[format]} généré avec succès !`, 'success');
    }, 2000);
}

function exportTableData() {
    showAlert('Export des données du tableau en cours...', 'info');
    
    setTimeout(() => {
        showAlert('Données exportées avec succès !', 'success');
    }, 1500);
}

// ===== STYLES ADDITIONNELS =====

const additionalStyles = `
    .filters-section {
        display: flex;
        gap: 1rem;
        margin-bottom: 2rem;
        padding: 1.5rem;
        background: var(--white);
        border-radius: var(--radius-lg);
        box-shadow: var(--shadow-sm);
        flex-wrap: wrap;
        align-items: end;
    }
    
    .filter-group {
        display: flex;
        flex-direction: column;
        gap: 0.5rem;
    }
    
    .filter-label {
        font-weight: 500;
        color: var(--dark);
        font-size: 0.875rem;
    }
    
    .export-buttons {
        display: flex;
        gap: 0.5rem;
    }
    
    .utilization-bar {
        position: relative;
        width: 100%;
        height: 1.5rem;
        background-color: var(--light);
        border-radius: var(--radius-sm);
        overflow: hidden;
    }
    
    .utilization-fill {
        height: 100%;
        background: linear-gradient(90deg, var(--success), var(--primary));
        transition: width 0.3s ease;
    }
    
    .utilization-bar span {
        position: absolute;
        top: 50%;
        left: 50%;
        transform: translate(-50%, -50%);
        font-size: 0.75rem;
        font-weight: 600;
        color: var(--white);
        text-shadow: 0 1px 2px rgba(0, 0, 0, 0.3);
    }
    
    .export-options {
        display: flex;
        flex-direction: column;
        gap: 1rem;
    }
    
    .checkbox-group {
        display: flex;
        flex-direction: column;
        gap: 0.5rem;
    }
    
    .chart-controls button {
        padding: 0.5rem;
        min-width: auto;
    }
    
    @media (max-width: 768px) {
        .filters-section {
            flex-direction: column;
        }
        
        .export-buttons {
            flex-direction: column;
        }
    }
`;

// Injecter les styles
const styleSheet = document.createElement('style');
styleSheet.textContent = additionalStyles;
document.head.appendChild(styleSheet);