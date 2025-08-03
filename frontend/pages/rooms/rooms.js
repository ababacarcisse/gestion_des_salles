 // ===== DONNÉES DES SALLES =====

let roomsData = [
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

// Variables de pagination
let currentPage = 1;
const itemsPerPage = 9;
let filteredRooms = [...roomsData];

// Variables pour les modals
let editingRoomId = null;
let deletingRoomId = null;

// ===== INITIALISATION =====

document.addEventListener('DOMContentLoaded', function() {
    initializeRoomsPage();
});

function initializeRoomsPage() {
    loadRooms();
    setupFilters();
    updatePagination();
}

// ===== GESTION DE L'AFFICHAGE DES SALLES =====

function loadRooms() {
    const container = document.getElementById('roomsGrid');
    const startIndex = (currentPage - 1) * itemsPerPage;
    const endIndex = startIndex + itemsPerPage;
    const roomsToShow = filteredRooms.slice(startIndex, endIndex);
    
    container.innerHTML = roomsToShow.map(room => createRoomCard(room)).join('');
    updatePaginationInfo();
}

function createRoomCard(room) {
    return `
        <div class="room-card" data-filter="${room.status}" data-capacity="${room.capacity}" data-equipment="${room.equipment.join(',')}">
            <div class="room-card-image">
                <i class="fas fa-door-open"></i>
            </div>
            <div class="room-card-content">
                <div class="room-card-header">
                    <h3 class="room-card-title">${room.name}</h3>
                    <span class="room-card-status ${room.status}">${getStatusText(room.status)}</span>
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
                    <div class="room-card-detail">
                        <i class="fas fa-hashtag"></i>
                        <span>Numéro: ${room.number}</span>
                    </div>
                </div>
                <div class="room-card-equipment">
                    ${room.equipment.map(eq => `<span class="equipment-tag">${getEquipmentText(eq)}</span>`).join('')}
                </div>
                <div class="room-card-actions">
                    <button class="btn btn-sm btn-primary" onclick="viewRoom('${room.id}')">
                        <i class="fas fa-eye"></i> Voir
                    </button>
                    <button class="btn btn-sm btn-outline" onclick="editRoom('${room.id}')">
                        <i class="fas fa-edit"></i> Modifier
                    </button>
                    <button class="btn btn-sm btn-danger" onclick="deleteRoom('${room.id}')">
                        <i class="fas fa-trash"></i> Supprimer
                    </button>
                </div>
            </div>
        </div>
    `;
}

function getStatusText(status) {
    const statusMap = {
        'available': 'Disponible',
        'occupied': 'Occupée',
        'maintenance': 'Maintenance'
    };
    return statusMap[status] || status;
}

function getEquipmentText(equipment) {
    const equipmentMap = {
        'projecteur': 'Projecteur',
        'tableau': 'Tableau',
        'wifi': 'WiFi',
        'climatisation': 'Climatisation',
        'ordinateurs': 'Ordinateurs'
    };
    return equipmentMap[equipment] || equipment;
}

// ===== GESTION DES FILTRES =====

function setupFilters() {
    // Filtre par statut
    document.getElementById('statusFilter').addEventListener('change', function(e) {
        applyFilters();
    });
    
    // Filtre par capacité
    document.getElementById('capacityFilter').addEventListener('change', function(e) {
        applyFilters();
    });
    
    // Filtre par équipement
    document.getElementById('equipmentFilter').addEventListener('change', function(e) {
        applyFilters();
    });
}

function applyFilters() {
    const statusFilter = document.getElementById('statusFilter').value;
    const capacityFilter = document.getElementById('capacityFilter').value;
    const equipmentFilter = document.getElementById('equipmentFilter').value;
    
    filteredRooms = roomsData.filter(room => {
        // Filtre par statut
        if (statusFilter !== 'all' && room.status !== statusFilter) {
            return false;
        }
        
        // Filtre par capacité
        if (capacityFilter !== 'all' && room.capacity != capacityFilter) {
            return false;
        }
        
        // Filtre par équipement
        if (equipmentFilter !== 'all' && !room.equipment.includes(equipmentFilter)) {
            return false;
        }
        
        return true;
    });
    
    currentPage = 1;
    loadRooms();
    updatePagination();
}

// ===== GESTION DE LA PAGINATION =====

function updatePagination() {
    const totalPages = Math.ceil(filteredRooms.length / itemsPerPage);
    const paginationNumbers = document.getElementById('paginationNumbers');
    const prevBtn = document.getElementById('prevBtn');
    const nextBtn = document.getElementById('nextBtn');
    
    // Mettre à jour les boutons précédent/suivant
    prevBtn.disabled = currentPage === 1;
    nextBtn.disabled = currentPage === totalPages;
    
    // Générer les numéros de page
    let paginationHTML = '';
    const maxVisiblePages = 5;
    let startPage = Math.max(1, currentPage - Math.floor(maxVisiblePages / 2));
    let endPage = Math.min(totalPages, startPage + maxVisiblePages - 1);
    
    if (endPage - startPage + 1 < maxVisiblePages) {
        startPage = Math.max(1, endPage - maxVisiblePages + 1);
    }
    
    for (let i = startPage; i <= endPage; i++) {
        paginationHTML += `
            <button class="btn btn-sm ${i === currentPage ? 'btn-primary' : 'btn-outline'}" 
                    onclick="goToPage(${i})">${i}</button>
        `;
    }
    
    paginationNumbers.innerHTML = paginationHTML;
}

function updatePaginationInfo() {
    const startIndex = (currentPage - 1) * itemsPerPage + 1;
    const endIndex = Math.min(currentPage * itemsPerPage, filteredRooms.length);
    const totalItems = filteredRooms.length;
    
    document.getElementById('paginationInfo').textContent = 
        `Affichage ${startIndex}-${endIndex} sur ${totalItems} salles`;
}

function goToPage(page) {
    currentPage = page;
    loadRooms();
    updatePagination();
}

function previousPage() {
    if (currentPage > 1) {
        goToPage(currentPage - 1);
    }
}

function nextPage() {
    const totalPages = Math.ceil(filteredRooms.length / itemsPerPage);
    if (currentPage < totalPages) {
        goToPage(currentPage + 1);
    }
}

// ===== GESTION DES MODALS =====

function addNewRoom() {
    editingRoomId = null;
    document.getElementById('modalTitle').textContent = 'Ajouter une nouvelle salle';
    document.getElementById('submitBtn').textContent = 'Ajouter';
    document.getElementById('roomForm').reset();
    clearEquipmentCheckboxes();
    openRoomModal();
}

function editRoom(roomId) {
    const room = roomsData.find(r => r.id === roomId);
    if (room) {
        editingRoomId = roomId;
        document.getElementById('modalTitle').textContent = `Modifier ${room.name}`;
        document.getElementById('submitBtn').textContent = 'Modifier';
        
        // Remplir le formulaire
        document.getElementById('roomId').value = room.id;
        document.getElementById('roomName').value = room.name;
        document.getElementById('roomNumber').value = room.number;
        document.getElementById('capacity').value = room.capacity;
        document.getElementById('floor').value = room.floor;
        document.getElementById('status').value = room.status;
        document.getElementById('description').value = room.description;
        
        // Cocher les équipements
        clearEquipmentCheckboxes();
        room.equipment.forEach(eq => {
            const checkbox = document.getElementById(`equipment-${eq}`);
            if (checkbox) checkbox.checked = true;
        });
        
        openRoomModal();
    }
}

function openRoomModal() {
    document.getElementById('roomModal').classList.add('active');
    document.body.style.overflow = 'hidden';
}

function closeRoomModal() {
    document.getElementById('roomModal').classList.remove('active');
    document.body.style.overflow = '';
    editingRoomId = null;
}

function clearEquipmentCheckboxes() {
    const checkboxes = document.querySelectorAll('input[name="equipment"]');
    checkboxes.forEach(checkbox => checkbox.checked = false);
}

function submitRoomForm() {
    const form = document.getElementById('roomForm');
    const formData = new FormData(form);
    
    // Validation
    if (!formData.get('roomName') || !formData.get('roomNumber') || !formData.get('capacity')) {
        showAlert('Veuillez remplir tous les champs obligatoires.', 'danger');
        return;
    }
    
    // Récupérer les équipements sélectionnés
    const equipment = [];
    const equipmentCheckboxes = document.querySelectorAll('input[name="equipment"]:checked');
    equipmentCheckboxes.forEach(checkbox => equipment.push(checkbox.value));
    
    const roomData = {
        id: editingRoomId || Date.now().toString(),
        name: formData.get('roomName'),
        number: formData.get('roomNumber'),
        capacity: parseInt(formData.get('capacity')),
        floor: parseInt(formData.get('floor')),
        status: formData.get('status'),
        equipment: equipment,
        description: formData.get('description') || ''
    };
    
    // Simulation d'enregistrement
    showLoading(form);
    
    setTimeout(() => {
        hideLoading(form);
        
        if (editingRoomId) {
            // Modification
            const index = roomsData.findIndex(r => r.id === editingRoomId);
            if (index !== -1) {
                roomsData[index] = roomData;
            }
            showAlert('Salle modifiée avec succès !', 'success');
        } else {
            // Ajout
            roomsData.push(roomData);
            showAlert('Salle ajoutée avec succès !', 'success');
        }
        
        // Mettre à jour l'affichage
        applyFilters();
        closeRoomModal();
    }, 1000);
}

// ===== GESTION DE LA SUPPRESSION =====

function deleteRoom(roomId) {
    const room = roomsData.find(r => r.id === roomId);
    if (room) {
        deletingRoomId = roomId;
        document.getElementById('deleteRoomName').textContent = room.name;
        openDeleteModal();
    }
}

function openDeleteModal() {
    document.getElementById('deleteModal').classList.add('active');
    document.body.style.overflow = 'hidden';
}

function closeDeleteModal() {
    document.getElementById('deleteModal').classList.remove('active');
    document.body.style.overflow = '';
    deletingRoomId = null;
}

function confirmDeleteRoom() {
    if (deletingRoomId) {
        // Simulation de suppression
        showLoading(document.getElementById('deleteModal'));
        
        setTimeout(() => {
            hideLoading(document.getElementById('deleteModal'));
            
            // Supprimer de la liste
            roomsData = roomsData.filter(r => r.id !== deletingRoomId);
            
            // Mettre à jour l'affichage
            applyFilters();
            closeDeleteModal();
            
            showAlert('Salle supprimée avec succès !', 'success');
        }, 1000);
    }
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
                <p><strong>Statut:</strong> <span class="status-badge status-${room.status}">${getStatusText(room.status)}</span></p>
                
                <h4>Équipements</h4>
                <div class="equipment-list">
                    ${room.equipment.map(eq => `<span class="equipment-tag">${getEquipmentText(eq)}</span>`).join('')}
                </div>
                
                <h4>Description</h4>
                <p>${room.description || 'Aucune description disponible.'}</p>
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

// ===== STYLES ADDITIONNELS =====

const additionalStyles = `
    .page-header {
        display: flex;
        justify-content: space-between;
        align-items: flex-start;
        margin-bottom: 2rem;
    }
    
    .page-header-left h2 {
        margin-bottom: 0.5rem;
        color: var(--dark);
    }
    
    .page-header-left p {
        color: var(--secondary);
        margin: 0;
    }
    
    .form-row {
        display: grid;
        grid-template-columns: 1fr 1fr;
        gap: 1rem;
    }
    
    .pagination-container {
        display: flex;
        justify-content: space-between;
        align-items: center;
        margin-top: 2rem;
        padding: 1rem 0;
    }
    
    .pagination-controls {
        display: flex;
        align-items: center;
        gap: 0.5rem;
    }
    
    .pagination-numbers {
        display: flex;
        gap: 0.25rem;
    }
    
    .pagination-info {
        color: var(--secondary);
        font-size: 0.875rem;
    }
    
    .text-warning {
        color: var(--warning);
        font-weight: 500;
    }
    
    .btn-danger {
        background-color: var(--danger);
        color: var(--white);
    }
    
    .btn-danger:hover {
        background-color: #dc2626;
    }
    
    @media (max-width: 768px) {
        .page-header {
            flex-direction: column;
            gap: 1rem;
        }
        
        .form-row {
            grid-template-columns: 1fr;
        }
        
        .pagination-container {
            flex-direction: column;
            gap: 1rem;
        }
    }
`;

// Injecter les styles
const styleSheet = document.createElement('style');
styleSheet.textContent = additionalStyles;
document.head.appendChild(styleSheet);