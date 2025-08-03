// ===== DONNÉES DE TEST =====

// Données des salles
const roomsData = [
    {
        id: '1',
        name: 'Salle A101',
        number: 'A101',
        capacity: 30,
        floor: 1,
        status: 'available',
        equipment: ['projecteur', 'tableau', 'wifi'],
        description: 'Salle de cours standard'
    },
    {
        id: '2',
        name: 'Salle B205',
        number: 'B205',
        capacity: 50,
        floor: 2,
        status: 'occupied',
        equipment: ['projecteur', 'tableau', 'wifi', 'climatisation'],
        description: 'Grande salle de cours'
    },
    {
        id: '3',
        name: 'Salle C301',
        number: 'C301',
        capacity: 15,
        floor: 3,
        status: 'available',
        equipment: ['tableau', 'wifi'],
        description: 'Petite salle de TD'
    },
    {
        id: '4',
        name: 'Amphithéâtre A',
        number: 'AMPH-A',
        capacity: 100,
        floor: 0,
        status: 'maintenance',
        equipment: ['projecteur', 'tableau', 'wifi', 'climatisation', 'ordinateurs'],
        description: 'Grand amphithéâtre'
    },
    {
        id: '5',
        name: 'Salle D102',
        number: 'D102',
        capacity: 30,
        floor: 1,
        status: 'available',
        equipment: ['projecteur', 'tableau'],
        description: 'Salle de cours'
    },
    {
        id: '6',
        name: 'Salle E203',
        number: 'E203',
        capacity: 50,
        floor: 2,
        status: 'occupied',
        equipment: ['projecteur', 'wifi', 'climatisation'],
        description: 'Salle de cours avec équipements'
    },
    {
        id: '7',
        name: 'Salle F104',
        number: 'F104',
        capacity: 15,
        floor: 1,
        status: 'available',
        equipment: ['tableau'],
        description: 'Petite salle de TD'
    },
    {
        id: '8',
        name: 'Salle G305',
        number: 'G305',
        capacity: 30,
        floor: 3,
        status: 'available',
        equipment: ['projecteur', 'tableau', 'wifi'],
        description: 'Salle de cours standard'
    },
    {
        id: '9',
        name: 'Salle H201',
        number: 'H201',
        capacity: 50,
        floor: 2,
        status: 'occupied',
        equipment: ['projecteur', 'tableau', 'wifi', 'climatisation'],
        description: 'Grande salle de cours'
    },
    {
        id: '10',
        name: 'Salle I103',
        number: 'I103',
        capacity: 15,
        floor: 1,
        status: 'available',
        equipment: ['tableau', 'wifi'],
        description: 'Petite salle de TD'
    }
];

// Données des réservations récentes
const recentReservations = [
    {
        id: '1',
        room: 'Salle A101',
        date: '2024-01-15',
        time: '09:00-11:00',
        status: 'confirmée'
    },
    {
        id: '2',
        room: 'Salle B205',
        date: '2024-01-15',
        time: '14:00-16:00',
        status: 'en cours'
    },
    {
        id: '3',
        room: 'Salle C301',
        date: '2024-01-16',
        time: '10:00-12:00',
        status: 'confirmée'
    },
    {
        id: '4',
        room: 'Amphithéâtre A',
        date: '2024-01-16',
        time: '13:00-15:00',
        status: 'annulée'
    },
    {
        id: '5',
        room: 'Salle D102',
        date: '2024-01-17',
        time: '08:00-10:00',
        status: 'confirmée'
    }
];

// ===== FONCTIONS D'INITIALISATION =====

document.addEventListener('DOMContentLoaded', function() {
    initializeDashboard();
});

function initializeDashboard() {
    loadStatsCards();
    loadRecentReservations();
    loadAvailableRooms();
    initializeOccupationChart();
    setupEventListeners();
}

// ===== GESTION DES CARTES DE STATISTIQUES =====

function loadStatsCards() {
    const statsContainer = document.getElementById('statsCards');
    
    // Calculer les statistiques
    const totalRooms = roomsData.length;
    const occupiedRooms = roomsData.filter(room => room.status === 'occupied').length;
    const availableRooms = roomsData.filter(room => room.status === 'available').length;
    const todayReservations = recentReservations.filter(res => res.date === '2024-01-15').length;
    
    const statsCards = [
        {
            title: 'Total des salles',
            value: totalRooms,
            icon: 'door-open',
            type: 'primary',
            change: 0
        },
        {
            title: 'Salles occupées',
            value: occupiedRooms,
            icon: 'users',
            type: 'warning',
            change: 5
        },
        {
            title: 'Salles disponibles',
            value: availableRooms,
            icon: 'check-circle',
            type: 'success',
            change: -2
        },
        {
            title: 'Réservations aujourd\'hui',
            value: todayReservations,
            icon: 'calendar-check',
            type: 'primary',
            change: 12
        }
    ];
    
    statsContainer.innerHTML = statsCards.map(card => 
        createStatsCard(card.title, card.value, card.icon, card.type, card.change)
    ).join('');
}

// ===== GESTION DES RÉSERVATIONS RÉCENTES =====

function loadRecentReservations() {
    const tbody = document.getElementById('recentReservations');
    
    tbody.innerHTML = recentReservations.map(reservation => `
        <tr>
            <td>${reservation.room}</td>
            <td>${formatDate(reservation.date)}</td>
            <td>${reservation.time}</td>
            <td>
                <span class="status-badge status-${getStatusClass(reservation.status)}">
                    ${reservation.status}
                </span>
            </td>
        </tr>
    `).join('');
}

function getStatusClass(status) {
    const statusMap = {
        'confirmée': 'success',
        'en cours': 'warning',
        'annulée': 'danger'
    };
    return statusMap[status] || 'info';
}

// ===== GESTION DES SALLES DISPONIBLES =====

function loadAvailableRooms() {
    const container = document.getElementById('availableRooms');
    const availableRooms = roomsData.filter(room => room.status === 'available');
    
    container.innerHTML = availableRooms.map(room => createRoomCard(room)).join('');
}

// ===== GESTION DU GRAPHIQUE D'OCCUPATION =====

let occupationChart;

function initializeOccupationChart() {
    const ctx = document.getElementById('occupationChart').getContext('2d');
    
    const data = {
        labels: ['8h-10h', '10h-12h', '12h-14h', '14h-16h', '16h-18h'],
        datasets: [{
            label: 'Salles occupées',
            data: [65, 80, 45, 75, 60],
            backgroundColor: 'rgba(37, 99, 235, 0.8)',
            borderColor: 'rgba(37, 99, 235, 1)',
            borderWidth: 2
        }, {
            label: 'Salles disponibles',
            data: [35, 20, 55, 25, 40],
            backgroundColor: 'rgba(16, 185, 129, 0.8)',
            borderColor: 'rgba(16, 185, 129, 1)',
            borderWidth: 2
        }]
    };
    
    occupationChart = new Chart(ctx, {
        type: 'bar',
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
                    position: 'bottom'
                }
            }
        }
    });
    
    // Gestion du filtre
    document.getElementById('occupationFilter').addEventListener('change', function(e) {
        updateOccupationChart(e.target.value);
    });
}

function updateOccupationChart(period) {
    const dataMap = {
        'today': {
            labels: ['8h-10h', '10h-12h', '12h-14h', '14h-16h', '16h-18h'],
            occupied: [65, 80, 45, 75, 60],
            available: [35, 20, 55, 25, 40]
        },
        'week': {
            labels: ['Lun', 'Mar', 'Mer', 'Jeu', 'Ven'],
            occupied: [70, 75, 65, 80, 60],
            available: [30, 25, 35, 20, 40]
        },
        'month': {
            labels: ['Sem 1', 'Sem 2', 'Sem 3', 'Sem 4'],
            occupied: [72, 68, 75, 70],
            available: [28, 32, 25, 30]
        }
    };
    
    const data = dataMap[period];
    
    occupationChart.data.labels = data.labels;
    occupationChart.data.datasets[0].data = data.occupied;
    occupationChart.data.datasets[1].data = data.available;
    occupationChart.update();
}

// ===== GESTION DES ÉVÉNEMENTS =====

function setupEventListeners() {
    // Filtre de capacité
    document.getElementById('capacityFilter').addEventListener('change', function(e) {
        filterAvailableRooms(e.target.value);
    });
}

function filterAvailableRooms(capacity) {
    const container = document.getElementById('availableRooms');
    let filteredRooms = roomsData.filter(room => room.status === 'available');
    
    if (capacity !== 'all') {
        filteredRooms = filteredRooms.filter(room => room.capacity == capacity);
    }
    
    container.innerHTML = filteredRooms.map(room => createRoomCard(room)).join('');
}

// ===== FONCTIONS D'ACTIONS RAPIDES =====

function addNewRoom() {
    document.getElementById('addRoomModal').classList.add('active');
    document.body.style.overflow = 'hidden';
}

function closeModal(modalId) {
    document.getElementById(modalId).classList.remove('active');
    document.body.style.overflow = '';
}

function submitAddRoom() {
    const form = document.getElementById('addRoomForm');
    const formData = new FormData(form);
    
    // Validation
    if (!formData.get('roomName') || !formData.get('roomNumber') || !formData.get('capacity')) {
        showAlert('Veuillez remplir tous les champs obligatoires.', 'danger');
        return;
    }
    
    // Simulation d'ajout
    showLoading(form);
    
    setTimeout(() => {
        hideLoading(form);
        
        // Créer la nouvelle salle
        const newRoom = {
            id: Date.now().toString(),
            name: formData.get('roomName'),
            number: formData.get('roomNumber'),
            capacity: parseInt(formData.get('capacity')),
            floor: parseInt(formData.get('floor')),
            status: 'available',
            equipment: formData.getAll('equipment'),
            description: formData.get('description') || ''
        };
        
        // Ajouter à la liste
        roomsData.push(newRoom);
        
        // Mettre à jour l'affichage
        loadStatsCards();
        loadAvailableRooms();
        
        // Fermer la modal
        closeModal('addRoomModal');
        form.reset();
        
        showAlert('Salle ajoutée avec succès !', 'success');
    }, 1500);
}

function createReservation() {
    showModal('Nouvelle réservation', `
        <p>Fonctionnalité de création de réservation à implémenter.</p>
        <p>Cette fonctionnalité permettra de créer de nouvelles réservations pour les salles.</p>
    `, [
        {
            text: 'Fermer',
            type: 'secondary',
            onclick: 'this.closest(".modal-overlay").remove()'
        }
    ]);
}

function generateReport() {
    showModal('Générer un rapport', `
        <p>Fonctionnalité de génération de rapport à implémenter.</p>
        <p>Cette fonctionnalité permettra de générer des rapports PDF ou Excel.</p>
    `, [
        {
            text: 'Fermer',
            type: 'secondary',
            onclick: 'this.closest(".modal-overlay").remove()'
        }
    ]);
}

function viewStatistics() {
    window.location.href = '../statistics/statistics.html';
}

function viewAllReservations() {
    showModal('Toutes les réservations', `
        <p>Fonctionnalité de visualisation complète des réservations à implémenter.</p>
        <p>Cette fonctionnalité permettra de voir toutes les réservations avec filtres et recherche.</p>
    `, [
        {
            text: 'Fermer',
            type: 'secondary',
            onclick: 'this.closest(".modal-overlay").remove()'
        }
    ]);
}

// ===== FONCTIONS UTILITAIRES =====

function viewRoom(roomId) {
    const room = roomsData.find(r => r.id === roomId);
    if (room) {
        showModal(`Détails de ${room.name}`, `
            <div class="room-details">
                <h4>Informations générales</h4>
                <p><strong>Nom:</strong> ${room.name}</p>
                <p><strong>Numéro:</strong> ${room.number}</p>
                <p><strong>Capacité:</strong> ${room.capacity} places</p>
                <p><strong>Étage:</strong> ${room.floor}</p>
                <p><strong>Statut:</strong> <span class="status-badge status-${room.status}">${room.status}</span></p>
                
                <h4>Équipements</h4>
                <div class="equipment-list">
                    ${room.equipment.map(eq => `<span class="equipment-tag">${eq}</span>`).join('')}
                </div>
                
                <h4>Description</h4>
                <p>${room.description}</p>
            </div>
        `, [
            {
                text: 'Fermer',
                type: 'secondary',
                onclick: 'this.closest(".modal-overlay").remove()'
            },
            {
                text: 'Modifier',
                type: 'primary',
                onclick: `editRoom('${roomId}'); this.closest(".modal-overlay").remove()`
            }
        ]);
    }
}

function editRoom(roomId) {
    const room = roomsData.find(r => r.id === roomId);
    if (room) {
        showModal(`Modifier ${room.name}`, `
            <p>Fonctionnalité de modification de salle à implémenter.</p>
            <p>Cette fonctionnalité permettra de modifier les informations de la salle.</p>
        `, [
            {
                text: 'Fermer',
                type: 'secondary',
                onclick: 'this.closest(".modal-overlay").remove()'
            }
        ]);
    }
}

// ===== STYLES ADDITIONNELS =====

// Ajouter des styles pour les nouveaux éléments
const additionalStyles = `
    .quick-actions-grid {
        display: grid;
        grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
        gap: 1rem;
    }
    
    .quick-action-btn {
        display: flex;
        flex-direction: column;
        align-items: center;
        gap: 0.5rem;
        padding: 1.5rem;
        background: var(--white);
        border: 2px solid var(--light);
        border-radius: var(--radius-lg);
        cursor: pointer;
        transition: var(--transition);
        text-decoration: none;
        color: var(--dark);
    }
    
    .quick-action-btn:hover {
        border-color: var(--primary);
        transform: translateY(-2px);
        box-shadow: var(--shadow-md);
    }
    
    .quick-action-btn i {
        font-size: 2rem;
        color: var(--primary);
    }
    
    .quick-action-btn span {
        font-weight: 500;
        text-align: center;
    }
    
    .status-badge {
        padding: 0.25rem 0.75rem;
        border-radius: var(--radius-sm);
        font-size: 0.75rem;
        font-weight: 500;
        text-transform: uppercase;
    }
    
    .status-success {
        background-color: #dcfce7;
        color: var(--success);
    }
    
    .status-warning {
        background-color: #fef3c7;
        color: var(--warning);
    }
    
    .status-danger {
        background-color: #fee2e2;
        color: var(--danger);
    }
    
    .equipment-checkboxes {
        display: grid;
        grid-template-columns: repeat(auto-fit, minmax(150px, 1fr));
        gap: 0.5rem;
    }
    
    .checkbox-label {
        display: flex;
        align-items: center;
        gap: 0.5rem;
        cursor: pointer;
    }
    
    .checkbox-label input[type="checkbox"] {
        width: auto;
    }
    
    .room-details h4 {
        margin: 1rem 0 0.5rem 0;
        color: var(--dark);
        font-size: 1.1rem;
    }
    
    .room-details p {
        margin-bottom: 0.5rem;
    }
    
    .equipment-list {
        display: flex;
        flex-wrap: wrap;
        gap: 0.5rem;
        margin-bottom: 1rem;
    }
`;

// Injecter les styles
const styleSheet = document.createElement('style');
styleSheet.textContent = additionalStyles;
document.head.appendChild(styleSheet); 