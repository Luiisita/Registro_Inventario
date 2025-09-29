// --- Elementos del DOM ---
const openModalBtn = document.getElementById('open-modal-btn');
const closeModalBtn = document.getElementById('close-modal-btn');
const modalOverlay = document.getElementById('new-product-modal');
const registrationForm = document.getElementById('product-registration-form');
const inventoryScreen = document.querySelector('.inventory-fullscreen'); 
const modalQuantityInput = document.getElementById('modal-quantity');
const modalPriceInput = document.getElementById('modal-price');
const inventoryList = document.getElementById('inventory-list');

// --- Funciones de Control del Modal ---

/**
 * Muestra el modal de registro.
 */
function openModal() {
    modalOverlay.classList.remove('hidden'); // Hace visible el modal
    inventoryScreen.style.filter = 'blur(2px)'; // Efecto de desenfoque
}

/**
 * Oculta el modal.
 */
function closeModal() {
    modalOverlay.classList.add('hidden'); // Oculta el modal
    inventoryScreen.style.filter = 'none'; // Quita el desenfoque
    registrationForm.reset(); 
}

// --- Lógica del Formulario del Modal ---

function handleRegistrationSubmit(e) {
    e.preventDefault(); 
    
    // 1. Obtener datos (pedir el nombre que falta)
    const productName = prompt("Por favor, ingresa el nombre del nuevo producto:");
    if (!productName || productName.trim() === "") {
        alert("Registro cancelado.");
        return;
    }
    
    const quantity = parseInt(modalQuantityInput.value, 10);
    const price = parseFloat(modalPriceInput.value);

    // 2. Validación y Simulación de adición a la tabla principal
    if (isNaN(quantity) || quantity <= 0 || isNaN(price) || price <= 0) {
        alert("Por favor, ingresa Cantidad y Precio válidos.");
        return;
    }

    // Código para añadir la nueva fila a la tabla principal
    const newRow = document.createElement('tr');
    newRow.setAttribute('data-product', productName);
    newRow.innerHTML = `
        <td class="product-info">
            <i class="fas fa-box" style="font-size: 2.5em; color: #7b2c9a;"></i>
            <br><small>${productName}</small>
        </td>
        <td class="inventory-qty">${quantity}</td>
        <td class="actions">
            <span class="qty-btn add" data-action="add">+</span>
            <span class="qty-btn subtract" data-action="subtract">-</span>
        </td>
    `;
    
    // Insertar la nueva fila ANTES de la fila de entrada de producto
    const entryRow = document.querySelector('.new-product-entry');
    inventoryList.insertBefore(newRow, entryRow);

    alert(`Producto "${productName}" registrado e inventario actualizado.`);
    
    // 3. Cierra el modal y reasigna listeners
    closeModal();
    attachTableListeners();
}

// --- Funciones Auxiliares de la Tabla Principal ---

function handleQuantityChange(btn) {
    const row = btn.closest('tr');
    const qtyCell = row.querySelector('.inventory-qty');
    if (!qtyCell) return; 

    let currentQty = parseInt(qtyCell.textContent, 10);
    const action = btn.getAttribute('data-action');

    if (isNaN(currentQty)) currentQty = 0;

    if (action === 'add') {
        currentQty++; 
    } else if (action === 'subtract') {
        currentQty = Math.max(0, currentQty - 1); 
    }

    qtyCell.textContent = currentQty;
}

function attachTableListeners() {
    // Reasigna listeners a todos los botones + y - (incluyendo los nuevos)
    document.querySelectorAll('.inventory-table .qty-btn').forEach(btn => {
        btn.removeEventListener('click', handleQuantityChange); 
        btn.addEventListener('click', (event) => handleQuantityChange(event.currentTarget));
    });
}

// --- Inicialización ---

document.addEventListener('DOMContentLoaded', () => {
    // 1. Asignar listener para ABRIR el modal (botón de la pantalla principal)
    if (openModalBtn) {
        openModalBtn.addEventListener('click', openModal);
    }

    // 2. Asignar listener para CERRAR el modal (botón de flecha curva)
    if (closeModalBtn) {
        closeModalBtn.addEventListener('click', closeModal);
    }
    
    // 3. Asignar listener para AGREGAR PRODUCTO (botón del modal)
    if (registrationForm) {
        registrationForm.addEventListener('submit', handleRegistrationSubmit);
    }
    
    // 4. Asegurar que los botones + y - originales funcionen al cargar la página
    attachTableListeners(); 
});