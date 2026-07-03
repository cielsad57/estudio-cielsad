// ==========================================
// BANCO DE DADOS INICIAL E GERENCIAMENTO DE ESTADO
// ==========================================

const INITIAL_PRODUCTS = [
    {
        id: "calca_pantalona",
        title: "Calça Pantalona Elegante em Tecido Duna com Elástico",
        desc: "A nossa Calça Pantalona em Tecido Duna une perfeitamente a sofisticação da alfaiataria com o conforto que o seu dia a dia exige. Com modelagem fluida e caimento impecável, ela alonga a silhueta e transita facilmente do look de trabalho ao passeio de fim de semana.",
        fabric: "Tecido Duna Premium (leve, fluido e não amassa)",
        retailPrice: 79.90,
        supplierCost: 28.50,
        image: "assets/calca_pantalona.png",
        sizes: ["M", "G", "GG"],
        colors: [
            { name: "Bege Nude", hex: "#D4C3B3" },
            { name: "Preto Macio", hex: "#1A1A1A" },
            { name: "Off White", hex: "#F5F2EE" }
        ],
        rating: 4.9,
        reviewsCount: 142,
        tag: "Mais Vendido"
    },
    {
        id: "blazer_slim",
        title: "Blazer Feminino Slim Alongado Alfaiataria",
        desc: "O blazer slim alongado é o terceiro elemento que transforma qualquer look básico em uma produção elegante e profissional. Com forro interno suave, lapela estruturada e botões encapados, ele modela a cintura de forma sutil.",
        fabric: "Crepe Alfaiataria Premium (estruturado, com elastano)",
        retailPrice: 129.90,
        supplierCost: 42.00,
        image: "assets/blazer_slim.png",
        sizes: ["M", "G", "GG"],
        colors: [
            { name: "Preto Clássico", hex: "#111111" },
            { name: "Bege Areia", hex: "#E3D5C5" },
            { name: "Rosa Chique", hex: "#E8C2C2" }
        ],
        rating: 4.8,
        reviewsCount: 98,
        tag: "Exclusivo"
    },
    {
        id: "colete_alfaiataria",
        title: "Colete de Alfaiataria Feminino Premium",
        desc: "Uma super tendência da moda casual elegante, o colete de alfaiataria pode ser usado como blusa única ou sobreposição. Fechamento frontal em botões de design exclusivo, proporcionando uma silhueta alinhada e moderna.",
        fabric: "Alfaiataria Premium Encorpada",
        retailPrice: 89.90,
        supplierCost: 25.00,
        image: "assets/colete_alfaiataria.png",
        sizes: ["M", "G", "GG"],
        colors: [
            { name: "Off White", hex: "#FCFAF7" },
            { name: "Bege Nude", hex: "#D4C3B3" },
            { name: "Preto Elegante", hex: "#1A1A1A" }
        ],
        rating: 4.7,
        reviewsCount: 76,
        tag: "Tendência"
    }
];

const INITIAL_ORDERS = [
    {
        id: 1001,
        date: "2026-07-01T14:32:00-03:00",
        customer: {
            name: "Mariana Silva Souza",
            email: "mariana.silva@email.com",
            phone: "(11) 99887-6543",
            cep: "01311-200",
            city: "São Paulo - SP",
            address: "Avenida Paulista, 1000",
            complement: "Apto 42 Bloco B"
        },
        items: [
            {
                productId: "calca_pantalona",
                title: "Calça Pantalona Elegante em Tecido Duna com Elástico",
                price: 79.90,
                cost: 28.50,
                qty: 1,
                size: "M",
                color: "Bege Nude"
            }
        ],
        shipping: 9.90,
        total: 89.80,
        paymentMethod: "Pix",
        status: "Enviado",
        trackingCode: "BR987654321BR"
    },
    {
        id: 1002,
        date: "2026-07-02T10:15:00-03:00",
        customer: {
            name: "Juliana Costa Rezende",
            email: "juliana.rezende@gmail.com",
            phone: "(21) 98765-4321",
            cep: "22041-011",
            city: "Rio de Janeiro - RJ",
            address: "Rua Barata Ribeiro, 450",
            complement: "Apto 901"
        },
        items: [
            {
                productId: "blazer_slim",
                title: "Blazer Feminino Slim Alongado Alfaiataria",
                price: 129.90,
                cost: 42.00,
                qty: 1,
                size: "G",
                color: "Preto Clássico"
            }
        ],
        shipping: 14.90,
        total: 144.80,
        paymentMethod: "Cartão de Crédito",
        status: "Processado",
        trackingCode: ""
    },
    {
        id: 1003,
        date: "2026-07-02T18:45:00-03:00",
        customer: {
            name: "Aline Rodrigues Mendes",
            email: "aline.mendes@outlook.com",
            phone: "(31) 98855-1234",
            cep: "30140-061",
            city: "Belo Horizonte - MG",
            address: "Rua Sergipe, 800",
            complement: ""
        },
        items: [
            {
                productId: "colete_alfaiataria",
                title: "Colete de Alfaiataria Feminino Premium",
                price: 89.90,
                cost: 25.00,
                qty: 1,
                size: "M",
                color: "Off White"
            }
        ],
        shipping: 14.90,
        total: 104.80,
        paymentMethod: "Pix",
        status: "Pendente",
        trackingCode: ""
    }
];

// Nomes aleatórios para geração de vendas simuladas
const RANDOM_NAMES = ["Gabriela Santos", "Beatriz Oliveira", "Carolina Rocha", "Camila Lima", "Isabella Martins", "Fernanda Souza", "Larissa Ferreira", "Amanda Alves", "Vanessa Pereira", "Luana Gomes"];
const RANDOM_CITIES = ["São Paulo - SP", "Rio de Janeiro - RJ", "Belo Horizonte - MG", "Porto Alegre - RS", "Curitiba - PR", "Salvador - BA", "Fortaleza - CE", "Brasília - DF", "Goiânia - GO", "Campinas - SP"];
const RANDOM_STREETS = ["Avenida Brasil", "Rua das Flores", "Avenida Getúlio Vargas", "Rua XV de Novembro", "Rua Castro Alves", "Avenida Copacabana", "Rua Bahia", "Avenida Amazonas"];

// ==========================================
// INICIALIZAÇÃO DA APLICAÇÃO
// ==========================================

let state = {
    products: JSON.parse(localStorage.getItem("se_products")) || INITIAL_PRODUCTS,
    orders: JSON.parse(localStorage.getItem("se_orders")) || INITIAL_ORDERS,
    cart: JSON.parse(localStorage.getItem("se_cart")) || [],
    visits: parseInt(localStorage.getItem("se_visits")) || 428,
    activeView: "client", // 'client' | 'admin'
    activeAdminTab: "dashboard", // 'dashboard' | 'orders' | 'products' | 'tiktok'
    selectedCheckoutItems: [],
    selectedCheckoutShipping: 0,
    activePaymentMethod: "pix", // 'pix' | 'card'
    selectedFulfillmentOrderId: null
};

// Salvar no localStorage
function saveState() {
    localStorage.setItem("se_products", JSON.stringify(state.products));
    localStorage.setItem("se_orders", JSON.stringify(state.orders));
    localStorage.setItem("se_cart", JSON.stringify(state.cart));
    localStorage.setItem("se_visits", state.visits);
}

// Inicializar elementos do DOM ao carregar a página
window.addEventListener("DOMContentLoaded", () => {
    // Verificar se o acesso é de administrador pelo parâmetro URL (?admin=true)
    const urlParams = new URLSearchParams(window.location.search);
    const isAdmin = urlParams.get('admin') === 'true';

    if (isAdmin) {
        document.body.classList.add("admin-mode-active");
    } else {
        document.body.classList.remove("admin-mode-active");
        // Forçar visualização do cliente caso acesse pelo link padrão
        switchMode('client');
    }

    // Configurar data atual no admin
    const dateOptions = { day: 'numeric', month: 'long', year: 'numeric' };
    document.getElementById("adminCurrentDate").innerText = new Date().toLocaleDateString('pt-BR', dateOptions);

    renderStorefront();
    renderCart();
    renderAdminProducts();
    renderAdminOrders();
    updateAdminKPIs();
    populateTiktokDropdowns();
    updatePendingBadge();
});

// ==========================================
// ROTEAMENTO & NAVEGAÇÃO
// ==========================================

function switchMode(mode) {
    state.activeView = mode;
    
    const clientView = document.getElementById("clientView");
    const adminView = document.getElementById("adminView");
    const btnClient = document.getElementById("btnModeClient");
    const btnAdmin = document.getElementById("btnModeAdmin");
    const modeLabel = document.getElementById("currentModeLabel");

    if (mode === "client") {
        clientView.classList.add("view-active");
        clientView.classList.remove("view-inactive");
        adminView.classList.add("view-inactive");
        adminView.classList.remove("view-active");
        
        btnClient.classList.add("active");
        btnAdmin.classList.remove("active");
        modeLabel.innerHTML = "Visualização: <strong>Modo Cliente (Loja)</strong>";
        
        renderStorefront();
    } else {
        clientView.classList.add("view-inactive");
        clientView.classList.remove("view-active");
        adminView.classList.add("view-active");
        adminView.classList.remove("view-inactive");
        
        btnClient.classList.remove("active");
        btnAdmin.classList.add("active");
        modeLabel.innerHTML = "Visualização: <strong>Painel Administrador (Dropshipping)</strong>";
        
        updateAdminKPIs();
        renderAdminOrders();
        renderAdminProducts();
    }
}

function switchAdminTab(tabName) {
    state.activeAdminTab = tabName;
    
    // Ocultar todos os painéis admin
    const panels = document.querySelectorAll(".admin-tab-panel");
    panels.forEach(p => p.classList.remove("active"));
    
    // Remover classe ativa dos itens da sidebar
    const navItems = document.querySelectorAll(".admin-nav-item");
    navItems.forEach(item => item.classList.remove("active"));

    // Mostrar painel ativo
    if (tabName === 'dashboard') {
        document.getElementById("adminPanelDashboard").classList.add("active");
        updateAdminKPIs();
    } else if (tabName === 'orders') {
        document.getElementById("adminPanelOrders").classList.add("active");
        renderAdminOrders();
    } else if (tabName === 'products') {
        document.getElementById("adminPanelProducts").classList.add("active");
        renderAdminProducts();
    } else if (tabName === 'tiktok') {
        document.getElementById("adminPanelTiktok").classList.add("active");
        populateTiktokDropdowns();
    }
    
    // Marcar item de navegação ativo
    const activeIndex = ['dashboard', 'orders', 'products', 'tiktok'].indexOf(tabName);
    if (activeIndex !== -1) {
        navItems[activeIndex].classList.add("active");
    }
}

// ==========================================
// TOAST NOTIFICATIONS (ALERTAS FLUTUANTES)
// ==========================================

function showToast(message, duration = 4000) {
    const toast = document.getElementById("toastNotification");
    toast.innerHTML = `
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" style="color:var(--accent-gold);"><circle cx="12" cy="12" r="10"></circle><line x1="12" y1="16" x2="12" y2="12"></line><line x1="12" y1="8" x2="12.01" y2="8"></line></svg>
        <span>${message}</span>
    `;
    toast.classList.add("show");
    
    setTimeout(() => {
        toast.classList.remove("show");
    }, duration);
}

// ==========================================
// STOREFRONT: RENDERIZAÇÃO & DETALHES DE PRODUTOS
// ==========================================

function renderStorefront() {
    const productsGrid = document.getElementById("storeProductsGrid");
    productsGrid.innerHTML = "";

    state.products.forEach(p => {
        const ratingStars = getRatingStarsHtml(p.rating);
        const hasTag = p.tag ? `<span class="badge-tag">${p.tag}</span>` : "";
        const formattedPrice = formatCurrency(p.retailPrice);
        const installmentPrice = formatCurrency(p.retailPrice / 3);

        const card = document.createElement("div");
        card.className = "product-card";
        card.innerHTML = `
            ${hasTag}
            <div class="product-img-box">
                <img src="${p.image}" alt="${p.title}" onerror="this.src='https://images.unsplash.com/photo-1594633312681-425c7b97ccd1?q=80&w=300&auto=format&fit=crop'">
            </div>
            <div class="product-details">
                <div class="product-rating">
                    ${ratingStars}
                    <span style="font-size:0.7rem; color:var(--text-muted); margin-left:4px;">(${p.reviewsCount})</span>
                </div>
                <h3>${p.title}</h3>
                <div class="product-price-box">
                    <span class="retail-price">${formattedPrice}</span>
                    <span class="installment-label">ou 3x de ${installmentPrice} sem juros</span>
                </div>
                <div class="product-card-footer">
                    <button class="btn-view-details" onclick="openProductModal('${p.id}')">Ver Detalhes</button>
                    <button class="btn-add-to-cart" onclick="quickAddToCart('${p.id}')">Comprar</button>
                </div>
            </div>
        `;
        productsGrid.appendChild(card);
    });
}

function getRatingStarsHtml(rating) {
    let stars = "";
    const fullStars = Math.floor(rating);
    for (let i = 0; i < 5; i++) {
        if (i < fullStars) {
            stars += `<svg class="star-icon" viewBox="0 0 24 24"><path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z"/></svg>`;
        } else {
            stars += `<svg class="star-icon" style="fill:var(--border-color);" viewBox="0 0 24 24"><path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z"/></svg>`;
        }
    }
    return stars;
}

function openProductModal(productId) {
    const product = state.products.find(p => p.id === productId);
    if (!product) return;

    const modal = document.getElementById("productModal");
    const content = document.getElementById("productModalContent");

    const formattedPrice = formatCurrency(product.retailPrice);
    
    // Opções de tamanhos
    let sizesHtml = "";
    product.sizes.forEach((s, idx) => {
        sizesHtml += `<button class="size-btn ${idx === 0 ? 'active' : ''}" onclick="selectModalSize(this, '${s}')">${s}</button>`;
    });

    // Opções de cores
    let colorsHtml = "";
    product.colors.forEach((c, idx) => {
        colorsHtml += `
            <button class="color-btn ${idx === 0 ? 'active' : ''}" style="background-color: transparent;" onclick="selectModalColor(this, '${c.name}')" title="${c.name}">
                <div class="color-btn-inner" style="background-color: ${c.hex};"></div>
            </button>
        `;
    });

    content.innerHTML = `
        <div class="product-modal-gallery">
            <img src="${product.image}" id="modalProductImage" alt="${product.title}" onerror="this.src='https://images.unsplash.com/photo-1594633312681-425c7b97ccd1?q=80&w=300&auto=format&fit=crop'">
        </div>
        <div class="product-modal-info">
            <h2>${product.title}</h2>
            <div class="product-rating" style="margin-bottom:1rem;">
                ${getRatingStarsHtml(product.rating)}
                <span style="font-size:0.8rem; color:var(--text-muted); margin-left:4px;">(${product.reviewsCount} avaliações reais)</span>
            </div>
            <div class="retail-price">${formattedPrice}</div>
            
            <div class="product-modal-desc">
                <p>${product.desc}</p>
                <p><strong>Composição/Tecido:</strong> ${product.fabric}</p>
                <ul>
                    <li>Caimento elegante de alfaiataria</li>
                    <li>Modela a silhueta com suavidade</li>
                    <li>Excelente costura e acabamento interno</li>
                </ul>
            </div>

            <!-- Seletores de Variante -->
            <div class="selection-group">
                <span class="selection-label">Selecione o Tamanho:</span>
                <div class="size-options" id="modalSizesGrid">
                    ${sizesHtml}
                </div>
            </div>

            <div class="selection-group">
                <span class="selection-label">Selecione a Cor:</span>
                <div class="color-options" id="modalColorsGrid">
                    ${colorsHtml}
                </div>
            </div>

            <!-- Dados Ocultos de Estado da Variante -->
            <input type="hidden" id="selectedModalSizeValue" value="${product.sizes[0]}">
            <input type="hidden" id="selectedModalColorValue" value="${product.colors[0].name}">

            <div class="product-modal-action">
                <button class="btn-primary" style="flex-grow:1;" onclick="addModalItemToCart('${product.id}')">Adicionar ao Carrinho</button>
            </div>
        </div>
    `;

    toggleModal("productModal", true);
}

function closeProductModal(e) {
    if (e.target.id === "productModal") {
        toggleModal("productModal", false);
    }
}

function selectModalSize(btn, size) {
    const parent = btn.parentElement;
    parent.querySelectorAll(".size-btn").forEach(b => b.classList.remove("active"));
    btn.classList.add("active");
    document.getElementById("selectedModalSizeValue").value = size;
}

function selectModalColor(btn, colorName) {
    const parent = btn.parentElement;
    parent.querySelectorAll(".color-btn").forEach(b => b.classList.remove("active"));
    btn.classList.add("active");
    document.getElementById("selectedModalColorValue").value = colorName;
}

function toggleModal(modalId, show) {
    const modal = document.getElementById(modalId);
    if (show) {
        modal.classList.add("active");
    } else {
        modal.classList.remove("active");
    }
}

// ==========================================
// GESTÃO DO CARRINHO (CLIENTE)
// ==========================================

function toggleCart(show) {
    const overlay = document.getElementById("cartDrawerOverlay");
    const drawer = document.getElementById("cartDrawer");
    
    if (show) {
        overlay.classList.add("active");
        drawer.classList.add("active");
        renderCart();
    } else {
        overlay.classList.remove("active");
        drawer.classList.remove("active");
    }
}

function quickAddToCart(productId) {
    const product = state.products.find(p => p.id === productId);
    if (!product) return;

    // Tamanho e cor padrão
    const defaultSize = product.sizes[0];
    const defaultColor = product.colors[0].name;

    addItemToCart(productId, product.title, product.retailPrice, product.supplierCost, 1, defaultSize, defaultColor, product.image);
    toggleCart(true);
    showToast(`Adicionado ao carrinho: ${product.title} (${defaultSize} / ${defaultColor})`);
}

function addModalItemToCart(productId) {
    const product = state.products.find(p => p.id === productId);
    if (!product) return;

    const size = document.getElementById("selectedModalSizeValue").value;
    const color = document.getElementById("selectedModalColorValue").value;

    addItemToCart(productId, product.title, product.retailPrice, product.supplierCost, 1, size, color, product.image);
    toggleModal("productModal", false);
    toggleCart(true);
    showToast(`Adicionado ao carrinho: ${product.title} (${size} / ${color})`);
}

function addItemToCart(productId, title, price, cost, qty, size, color, image) {
    // Verificar se item idêntico (mesma variação) já está no carrinho
    const existingIndex = state.cart.findIndex(item => 
        item.productId === productId && item.size === size && item.color === color
    );

    if (existingIndex !== -1) {
        state.cart[existingIndex].qty += qty;
    } else {
        state.cart.push({
            productId,
            title,
            price,
            cost,
            qty,
            size,
            color,
            image
        });
    }
    
    saveState();
    updateCartCount();
}

function updateCartCount() {
    const count = state.cart.reduce((total, item) => total + item.qty, 0);
    document.getElementById("cartCount").innerText = count;
}

function renderCart() {
    const list = document.getElementById("cartItemsList");
    const footer = document.getElementById("cartDrawerFooter");
    
    updateCartCount();
    list.innerHTML = "";

    if (state.cart.length === 0) {
        list.innerHTML = `
            <div class="cart-empty-state">
                <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><circle cx="9" cy="21" r="1"></circle><circle cx="20" cy="21" r="1"></circle><path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"></path></svg>
                <p>Seu carrinho está vazio.</p>
                <p style="font-size:0.8rem; margin-top:0.5rem; color:var(--text-muted);">Adicione peças elegantes da coleção para começar.</p>
            </div>
        `;
        footer.style.display = "none";
        return;
    }

    footer.style.display = "block";
    let subtotal = 0;

    state.cart.forEach((item, index) => {
        subtotal += item.price * item.qty;
        const itemTotal = formatCurrency(item.price * item.qty);

        const cartItemDiv = document.createElement("div");
        cartItemDiv.className = "cart-item";
        cartItemDiv.innerHTML = `
            <div class="cart-item-img">
                <img src="${item.image}" alt="${item.title}" onerror="this.src='https://images.unsplash.com/photo-1594633312681-425c7b97ccd1?q=80&w=300&auto=format&fit=crop'">
            </div>
            <div class="cart-item-info">
                <h4>${item.title}</h4>
                <div class="cart-item-variant">Tamanho: ${item.size} | Cor: ${item.color}</div>
                <div class="cart-item-price-row">
                    <div class="cart-qty-control">
                        <button onclick="changeCartQty(${index}, -1)">-</button>
                        <span>${item.qty}</span>
                        <button onclick="changeCartQty(${index}, 1)">+</button>
                    </div>
                    <span class="cart-item-price">${itemTotal}</span>
                </div>
                <button class="btn-remove-item" onclick="removeCartItem(${index})">Remover</button>
            </div>
        `;
        list.appendChild(cartItemDiv);
    });

    document.getElementById("cartSubtotal").innerText = formatCurrency(subtotal);
    
    // Atualizar Frete e Total
    updateCartTotals(subtotal);
}

function changeCartQty(index, change) {
    state.cart[index].qty += change;
    if (state.cart[index].qty <= 0) {
        state.cart.splice(index, 1);
    }
    saveState();
    renderCart();
}

function removeCartItem(index) {
    state.cart.splice(index, 1);
    saveState();
    renderCart();
}

function calculateShipping() {
    const cepInput = document.getElementById("shippingCep").value.trim();
    const resultSpan = document.getElementById("shippingValueResult");
    
    if (cepInput.length < 8) {
        resultSpan.style.color = "var(--danger)";
        resultSpan.innerText = "Insira um CEP válido.";
        return;
    }

    let shippingCost = 14.90;
    
    // Simular frete grátis se o subtotal for acima de R$ 150
    const subtotal = state.cart.reduce((total, item) => total + (item.price * item.qty), 0);
    
    if (subtotal >= 150) {
        shippingCost = 0;
        resultSpan.style.color = "var(--success)";
        resultSpan.innerText = "Frete Grátis ativado para este pedido!";
    } else {
        // Cálculo básico simulado
        if (cepInput.startsWith("0")) {
            shippingCost = 9.90; // Região metropolitana de SP
        } else if (cepInput.startsWith("1") || cepInput.startsWith("2")) {
            shippingCost = 14.90;
        } else {
            shippingCost = 19.90;
        }
        resultSpan.style.color = "var(--text-secondary)";
        resultSpan.innerText = `Frete via PAC Correios: ${formatCurrency(shippingCost)}`;
    }

    state.selectedCheckoutShipping = shippingCost;
    updateCartTotals(subtotal);
}

function updateCartTotals(subtotal) {
    const shipping = state.selectedCheckoutShipping;
    const total = subtotal + shipping;
    
    document.getElementById("cartTotal").innerText = formatCurrency(total);
}

// ==========================================
// PROCESSO DE CHECKOUT (CLIENTE)
// ==========================================

function openCheckoutModal() {
    if (state.cart.length === 0) return;
    
    // Fechar o carrinho lateral
    toggleCart(false);

    // Preparar dados do checkout
    state.selectedCheckoutItems = [...state.cart];
    
    // Resetar passos do checkout
    document.getElementById("checkoutStep1").classList.add("active");
    document.getElementById("checkoutStep2").classList.remove("active");
    document.getElementById("checkoutStep3").classList.remove("active");
    
    document.getElementById("stepIndicator1").classList.add("active");
    document.getElementById("stepIndicator2").classList.remove("active");
    document.getElementById("stepIndicator3").classList.remove("active");

    // Limpar campos de formulário (opcional)
    document.getElementById("formCheckoutDetails").reset();

    toggleModal("checkoutModal", true);
}

function closeCheckoutModal(e) {
    if (e.target.id === "checkoutModal") {
        toggleModal("checkoutModal", false);
    }
}

function handleCheckoutStep1(e) {
    e.preventDefault();

    // Validar CEP
    const cep = document.getElementById("custCep").value.trim();
    if (cep.length < 8) {
        alert("Insira um CEP válido para calcular a entrega.");
        return;
    }

    // Avançar para pagamento
    document.getElementById("checkoutStep1").classList.remove("active");
    document.getElementById("checkoutStep2").classList.add("active");
    
    document.getElementById("stepIndicator1").classList.remove("active");
    document.getElementById("stepIndicator2").classList.add("active");
    
    switchPaymentMethod("pix"); // Pix por padrão
}

function goBackToStep1() {
    document.getElementById("checkoutStep2").classList.remove("active");
    document.getElementById("checkoutStep1").classList.add("active");
    
    document.getElementById("stepIndicator2").classList.remove("active");
    document.getElementById("stepIndicator1").classList.add("active");
}

function switchPaymentMethod(method) {
    state.activePaymentMethod = method;
    const tabPix = document.getElementById("tabPix");
    const tabCard = document.getElementById("tabCard");
    const detailsPix = document.getElementById("paymentDetailsPix");
    const detailsCard = document.getElementById("paymentDetailsCard");

    if (method === "pix") {
        tabPix.classList.add("active");
        tabCard.classList.remove("active");
        detailsPix.classList.add("active");
        detailsCard.classList.remove("active");
    } else {
        tabPix.classList.remove("active");
        tabCard.classList.add("active");
        detailsPix.classList.remove("active");
        detailsCard.classList.add("active");
    }
}

function copyPixCode() {
    const input = document.getElementById("pixCodeString");
    input.select();
    document.execCommand("copy");
    showToast("Código Pix copiado! Cole no app do seu banco.");
}

function handleCardPayment(e) {
    e.preventDefault();
    completePurchase("Cartão de Crédito");
}

function completePurchase(paymentMethodUsed) {
    // Coleta dos dados preenchidos
    const name = document.getElementById("custName").value;
    const email = document.getElementById("custEmail").value;
    const phone = document.getElementById("custPhone").value;
    const cep = document.getElementById("custCep").value;
    const city = document.getElementById("custCity").value;
    const street = document.getElementById("custStreet").value;
    const number = document.getElementById("custNumber").value;
    const complement = document.getElementById("custComplement").value;

    const subtotal = state.selectedCheckoutItems.reduce((total, item) => total + (item.price * item.qty), 0);
    const totalOrderValue = subtotal + state.selectedCheckoutShipping;

    const orderId = state.orders.length > 0 ? state.orders[state.orders.length - 1].id + 1 : 1001;

    // Criar objeto do pedido
    const newOrder = {
        id: orderId,
        date: new Date().toISOString(),
        customer: {
            name,
            email,
            phone,
            cep,
            city,
            address: `${street}, ${number}`,
            complement
        },
        items: state.selectedCheckoutItems,
        shipping: state.selectedCheckoutShipping,
        total: totalOrderValue,
        paymentMethod: paymentMethodUsed,
        status: "Pendente",
        trackingCode: ""
    };

    // Adicionar pedido
    state.orders.push(newOrder);
    
    // Esvaziar carrinho
    state.cart = [];
    state.selectedCheckoutShipping = 0;
    saveState();
    updateCartCount();

    // Exibir na tela de sucesso
    document.getElementById("successTotalValue").innerText = formatCurrency(totalOrderValue);
    
    document.getElementById("checkoutStep2").classList.remove("active");
    document.getElementById("checkoutStep3").classList.add("active");
    
    document.getElementById("stepIndicator2").classList.remove("active");
    document.getElementById("stepIndicator3").classList.add("active");

    // Sincronizar badges e painéis
    updatePendingBadge();
    showToast(`Novo pedido #${orderId} recebido no Estúdio Cielsad!`);
}

function closeAndSwitchToAdmin() {
    toggleModal("checkoutModal", false);
    switchMode("admin");
    switchAdminTab("orders");
}

// ==========================================
// PAINEL ADMIN: DASHBOARD & CONTROLES
// ==========================================

function updateAdminKPIs() {
    let totalRevenue = 0;
    let totalCost = 0;
    let totalProfit = 0;
    
    state.orders.forEach(order => {
        // O faturamento bruto é o total dos itens de todos os pedidos pagos
        totalRevenue += order.total - order.shipping; // Faturamento apenas do produto

        // O custo e lucro dependem se o pedido foi enviado (pago na Shopee) ou não
        let orderCost = order.items.reduce((sum, item) => sum + (item.cost * item.qty), 0);
        
        totalCost += orderCost;
        
        // Lucro real no bolso é Venda - Custo
        totalProfit += (order.total - order.shipping) - orderCost;
    });

    document.getElementById("kpiRevenue").innerText = formatCurrency(totalRevenue);
    document.getElementById("kpiCost").innerText = formatCurrency(totalCost);
    document.getElementById("kpiProfit").innerText = formatCurrency(totalProfit);
    document.getElementById("kpiVisits").innerText = state.visits;

    // Calcular conversão
    const totalOrders = state.orders.length;
    const conversion = state.visits > 0 ? ((totalOrders / state.visits) * 100).toFixed(1) : 0;
    document.getElementById("kpiConversionRate").innerText = `Conversão: ${conversion}%`;

    // Atualizar gráfico de rosca (SVG) e porcentagens de origem de tráfego baseadas nos acessos
    updateTrafficChart();
    
    // Atualizar altura da barra "Hoje" no gráfico de tendência
    updateTrendChart(totalRevenue);
}

function updatePendingBadge() {
    const pendings = state.orders.filter(o => o.status === "Pendente").length;
    const badge1 = document.getElementById("adminPendingBadge");
    const badge2 = document.getElementById("ordersTabBadge");

    if (pendings > 0) {
        badge1.style.display = "flex";
        badge1.innerText = pendings;
        
        badge2.style.display = "inline-block";
        badge2.innerText = pendings;
    } else {
        badge1.style.display = "none";
        badge2.style.display = "none";
    }
}

function updateTrafficChart() {
    // Mapeamento dinâmico
    const totalOrders = state.orders.length;
    
    // Definir proporções fixas aproximadas ou simuladas
    let tiktokPct = 65;
    let instagramPct = 25;
    let directPct = 10;

    document.getElementById("legendTiktokPct").innerText = `${tiktokPct}%`;
    document.getElementById("legendInstaPct").innerText = `${instagramPct}%`;
    document.getElementById("legendDirectPct").innerText = `${directPct}%`;

    // Ajustar fatias do círculo SVG
    // Circunferência = 2 * PI * r = 2 * 3.14159 * 60 = 377
    const circleCircumference = 377;
    
    const sliceTiktok = document.getElementById("chartPieTiktok");
    const sliceInsta = document.getElementById("chartPieInstagram");
    const sliceDirect = document.getElementById("chartPieDirect");

    // TikTok é 65%: offset = circunferência * (1 - 0.65) = 377 * 0.35 = 131.95
    const offsetTiktok = circleCircumference * (1 - (tiktokPct / 100));
    sliceTiktok.setAttribute("stroke-dashoffset", offsetTiktok);

    // Instagram é 25%: dasharray = 377, offset = circunferência * (1 - 0.25) = 282.75
    const offsetInsta = circleCircumference * (1 - (instagramPct / 100));
    sliceInsta.setAttribute("stroke-dashoffset", offsetInsta);

    // Direto é 10%: offset = circunferência * (1 - 0.10) = 339.3
    const offsetDirect = circleCircumference * (1 - (directPct / 100));
    sliceDirect.setAttribute("stroke-dashoffset", offsetDirect);
}

function updateTrendChart(todayRevenue) {
    const todayBar = document.getElementById("todayChartBar");
    
    // Altura máxima da barra é 120px para faturamentos acima de R$ 500
    let barHeight = Math.min(120, (todayRevenue / 500) * 120);
    
    if (barHeight < 10 && todayRevenue > 0) barHeight = 15; // Mínimo visível se vendeu
    
    todayBar.setAttribute("height", barHeight);
    
    // Y começa do topo, logo y = 160 (base) - altura
    todayBar.setAttribute("y", 160 - barHeight);
}

// ==========================================
// PAINEL ADMIN: LISTA E PROCESSAMENTO DE PEDIDOS
// ==========================================

function renderAdminOrders() {
    const tbody = document.getElementById("adminOrdersTableBody");
    tbody.innerHTML = "";

    // Ordenar pedidos por id decrescente (mais recentes primeiro)
    const sortedOrders = [...state.orders].sort((a,b) => b.id - a.id);

    if (sortedOrders.length === 0) {
        tbody.innerHTML = `<tr><td colspan="8" style="text-align:center; color:var(--text-muted); padding:2rem;">Nenhum pedido recebido.</td></tr>`;
        return;
    }

    sortedOrders.forEach(o => {
        const formattedDate = new Date(o.date).toLocaleDateString('pt-BR', {day:'2-digit', month:'2-digit', hour:'2-digit', minute:'2-digit'});
        
        let statusBadge = "";
        let actionBtn = "";

        if (o.status === "Pendente") {
            statusBadge = `<span class="badge badge-pending">Pendente</span>`;
            actionBtn = `<button class="btn-action-sm primary" onclick="openDropshippingModal(${o.id})">Enviar Dropshipping</button>`;
        } else if (o.status === "Processado") {
            statusBadge = `<span class="badge badge-processed">Processado</span>`;
            actionBtn = `<button class="btn-action-sm" onclick="alert('Pedido já processado. Aguardando atualização de frete pelo fornecedor.')">Rastrear</button>`;
        } else if (o.status === "Enviado") {
            statusBadge = `<span class="badge badge-shipped">Enviado</span>`;
            actionBtn = `<div style="font-size:0.75rem; color:var(--text-muted); font-weight:500;">Cód: <strong>${o.trackingCode}</strong></div>`;
        }

        const itemsSummary = o.items.map(item => `${item.qty}x ${item.title.split(' ')[0]} (${item.size}/${item.color})`).join("<br>");
        const costPrice = o.items.reduce((sum, item) => sum + (item.cost * item.qty), 0);
        const estProfit = (o.total - o.shipping) - costPrice;

        const row = document.createElement("tr");
        row.innerHTML = `
            <td>#${o.id}</td>
            <td>
                <strong>${o.customer.name}</strong><br>
                <span style="font-size:0.75rem; color:var(--text-secondary);">${o.customer.city}</span>
            </td>
            <td style="font-size:0.8rem; line-height:1.4;">${itemsSummary}</td>
            <td><strong>${formatCurrency(o.total)}</strong><br><span style="font-size:0.7rem; color:var(--text-muted);">${o.paymentMethod}</span></td>
            <td style="color:var(--text-secondary);">${formatCurrency(costPrice)}</td>
            <td style="color:var(--success); font-weight:600;">${formatCurrency(estProfit)}</td>
            <td>${statusBadge}</td>
            <td>${actionBtn}</td>
        `;
        tbody.appendChild(row);
    });
}

// ==========================================
// MODAL DE PROCESSAMENTO DE DROPSHIPPING (FULFILLMENT)
// ==========================================

function openDropshippingModal(orderId) {
    const order = state.orders.find(o => o.id === orderId);
    if (!order) return;

    state.selectedFulfillmentOrderId = orderId;
    
    // Pedido
    document.getElementById("fulfillmentOrderId").innerText = `Pedido #${order.id}`;

    // Cliente
    document.getElementById("fCustName").value = order.customer.name;
    document.getElementById("fCustPhone").value = order.customer.phone;
    document.getElementById("fCustCep").value = order.customer.cep;
    
    const complementText = order.customer.complement ? `, ${order.customer.complement}` : "";
    document.getElementById("fCustAddressFull").value = `${order.customer.name}\n${order.customer.address}${complementText}\nCEP: ${order.customer.cep}\n${order.customer.city}`;

    // Item (considerando o primeiro item para simulação)
    const item = order.items[0];
    const product = state.products.find(p => p.id === item.productId);
    
    document.getElementById("fProductName").innerText = item.title;
    document.getElementById("fProductVariant").innerText = `${item.size} / ${item.color}`;
    document.getElementById("fPriceCharged").innerText = formatCurrency(item.price * item.qty);
    
    const supplierCostTotal = item.cost * item.qty;
    document.getElementById("fCostSupplier").innerText = formatCurrency(supplierCostTotal);
    document.getElementById("fCostSupplierBtn").innerText = supplierCostTotal.toFixed(2);
    
    // Lucro estimado
    const profit = (item.price * item.qty) - supplierCostTotal;
    document.getElementById("fNetProfit").innerText = formatCurrency(profit);

    // Imagem do fornecedor
    document.getElementById("fProductImg").innerHTML = `<img src="${item.image}" alt="${item.title}" style="width:100%; height:100%; object-fit:cover;">`;

    toggleModal("dropshippingModal", true);
}

function closeDropshippingModal(e) {
    if (e.target.id === "dropshippingModal") {
        toggleModal("dropshippingModal", false);
    }
}

function copyToClipboard(inputId, successMsg) {
    const el = document.getElementById(inputId);
    el.select();
    document.execCommand("copy");
    showToast(successMsg);
}

function executeFulfillment() {
    const orderId = state.selectedFulfillmentOrderId;
    const orderIndex = state.orders.findIndex(o => o.id === orderId);
    
    if (orderIndex === -1) return;

    // Simular o fulfillment
    state.orders[orderIndex].status = "Enviado";
    
    // Gerar código de rastreamento fictício brasileiro
    const randomDigits = Math.floor(100000000 + Math.random() * 900000000);
    state.orders[orderIndex].trackingCode = `BR${randomDigits}BR`;

    saveState();
    
    toggleModal("dropshippingModal", false);
    renderAdminOrders();
    updateAdminKPIs();
    updatePendingBadge();

    showToast(`Sucesso! Pedido #${orderId} pago ao fornecedor Shopee e enviado para a cliente.`);
}

// ==========================================
// PAINEL ADMIN: GESTÃO DE PRODUTOS E PREÇOS
// ==========================================

function renderAdminProducts() {
    const grid = document.getElementById("adminProductsGrid");
    grid.innerHTML = "";

    state.products.forEach((p, idx) => {
        const currentMarginValue = p.retailPrice - p.supplierCost;
        const currentMarginPct = ((currentMarginValue / p.retailPrice) * 100).toFixed(0);

        const card = document.createElement("div");
        card.className = "margin-card";
        card.innerHTML = `
            <div class="margin-card-header">
                <div class="margin-card-img">
                    <img src="${p.image}" alt="${p.title}">
                </div>
                <div class="margin-card-header-info">
                    <h3>${p.title.split(' ')[0]}...</h3>
                    <span>ID: ${p.id}</span>
                </div>
            </div>
            <div class="margin-stats">
                <div class="margin-stat-box">
                    <span>Custo Shopee</span>
                    <strong style="color:var(--text-secondary);">${formatCurrency(p.supplierCost)}</strong>
                </div>
                <div class="margin-stat-box">
                    <span>Venda Loja</span>
                    <strong style="color:var(--text-primary);">${formatCurrency(p.retailPrice)}</strong>
                </div>
                <div class="margin-stat-box">
                    <span>Lucro Unit.</span>
                    <strong style="color:var(--success);">${formatCurrency(currentMarginValue)} (${currentMarginPct}%)</strong>
                </div>
            </div>
            <div class="margin-edit-form">
                <input type="number" step="0.01" id="inputPrice-${p.id}" value="${p.retailPrice}" placeholder="Novo Preço (R$)">
                <button onclick="updateProductPrice('${p.id}')">Atualizar Preço</button>
            </div>
        `;
        grid.appendChild(card);
    });
}

function updateProductPrice(productId) {
    const inputVal = parseFloat(document.getElementById(`inputPrice-${productId}`).value);
    
    if (isNaN(inputVal) || inputVal <= 0) {
        alert("Insira um valor numérico de preço válido.");
        return;
    }

    const index = state.products.findIndex(p => p.id === productId);
    if (index === -1) return;

    state.products[index].retailPrice = inputVal;
    
    // Atualizar no carrinho dinamicamente se houver itens
    state.cart.forEach(item => {
        if (item.productId === productId) {
            item.price = inputVal;
        }
    });

    saveState();
    renderAdminProducts();
    showToast(`Preço do produto '${productId}' atualizado para ${formatCurrency(inputVal)}!`);
}

// ==========================================
// PAINEL ADMIN: TIKTOK CREATIVE ASSISTANT
// ==========================================

function populateTiktokDropdowns() {
    const select = document.getElementById("tiktokProductSelect");
    select.innerHTML = "";

    state.products.forEach(p => {
        const option = document.createElement("option");
        option.value = p.id;
        option.innerText = p.title;
        select.appendChild(option);
    });
}

function generateTikTokScript() {
    const productId = document.getElementById("tiktokProductSelect").value;
    const angle = document.getElementById("tiktokAngleSelect").value;
    const output = document.getElementById("tiktokScriptOutput");

    const product = state.products.find(p => p.id === productId);
    if (!product) return;

    let hook = "";
    let body = "";
    let caption = "";
    let audio = "";
    let hashtags = "";

    const cleanTitle = product.title.split(' ')[0].toLowerCase(); // calça, blazer, colete

    if (angle === "viral") {
        hook = `"POV: Você finalmente achou a ${cleanTitle} de alfaiataria com o caimento perfeito, que não amassa e custa menos de 90 reais..."`;
        body = `
            <strong>0:00 - 0:03 (Gancho):</strong> Mostrar a modelo vestindo a peça, andando em câmera lenta. Texto grande e elegante na tela (fonte minimalista).<br><br>
            <strong>0:03 - 0:08 (Desejo):</strong> Close nos detalhes das costuras, o tecido duna fluido em movimento, e a cintura se ajustando perfeitamente ao corpo.<br><br>
            <strong>0:08 - 0:12 (Chamada para Ação):</strong> Vídeo curto dela sorrindo, com o link da loja destacado na tela com frete grátis hoje.
        `;
        caption = `A calça pantalona que vai salvar o seu look de trabalho e do final de semana. Não amassa e veste como luva! ✨ Clique no link da bio para garantir a sua com cupom de primeira compra.`;
        audio = "Som viral de Lo-Fi suave ou batida clássica de jazz (estética Clean Girl)";
        hashtags = `#modafeminina #alfaiataria #pantalona #looktrabalho #achadosshopee #clean-girl`;
    } else if (angle === "objection") {
        hook = `"A calça que você compra por R$ 79,90 e parece que custou R$ 300 no shopping. Deixa eu te mostrar o segredo..."`;
        body = `
            <strong>0:00 - 0:03 (Curiosidade):</strong> Pegar a peça diretamente do pacote (unboxing rápido), mostrando a textura macia do tecido duna e amassando na mão para provar que volta sem rugas.<br><br>
            <strong>0:03 - 0:08 (Especificação):</strong> Mostrar a grade do M ao GG. Vestir a calça para mostrar que o elástico na cintura se adapta sem apertar e que o tecido DUNA premium não é transparente.<br><br>
            <strong>0:08 - 0:12 (Fechamento):</strong> Colocar um blazer e bolsa para formar o look completo corporativo, provando a versatilidade.
        `;
        caption = `Será que amassa mesmo? Prova real de que o tecido duna premium economiza seu tempo de passar roupa todos os dias! Veste super bem do M ao GG. Compre no link da bio 📦`;
        audio = "Áudio falado explicativo ou música acelerada animada com batida forte";
        hashtags = `#dropshippingbrasil #lookdodia #alfaiatariafeminina #dicasdemoda #roupasqueamassam #vestibem`;
    } else {
        hook = `"Melhor achado nacional na Shopee de 2026! Essa ${cleanTitle} salvou meu guarda-roupa."`;
        body = `
            <strong>0:00 - 0:03 (Urgência):</strong> Captura de tela rápida da busca por pantalonas e em seguida a transição para a calça real no corpo da modelo.<br><br>
            <strong>0:03 - 0:08 (Valorização):</strong> Comparar o preço com lojas de departamento de shopping (R$ 199 vs R$ 79,90 na sua loja). Listar os diferenciais de costura premium e o fato de ser fabricada no Brás nacionalmente.<br><br>
            <strong>0:08 - 0:12 (Chamada):</strong> Indicar que o estoque está acabando e que o link com frete grátis está disponível no perfil.
        `;
        caption = `Por que gastar muito no shopping se você tem alfaiataria de alta qualidade enviada direto de polo industrial? 🇧🇷 Estoque limitado na loja. Clique no link da bio!`;
        audio = "Som de tendência rápida do TikTok (Pop instrumental / Upbeat)";
        hashtags = `#shopee #achadinhos #achadosdasemana #compras #cupomshopee #modabarata`;
    }

    output.innerHTML = `
        <div class="script-section">
            <h4>1. Gancho Visual (Texto na Tela nos primeiros 3s)</h4>
            <p>${hook}</p>
        </div>
        <div class="script-section">
            <h4>2. Roteiro de Gravação (Cenas)</h4>
            <p>${body}</p>
        </div>
        <div class="script-section">
            <h4>3. Legenda Sugerida (Copie e Cole)</h4>
            <p>${caption}</p>
        </div>
        <div class="script-section">
            <h4>4. Vibe do Áudio/Música recomendada</h4>
            <p>${audio}</p>
        </div>
        <div class="script-section">
            <h4>5. Hashtags Virais Recomendadas</h4>
            <p>${hashtags}</p>
        </div>
        <button class="btn-script-copy" onclick="copyGeneratedScript()">Copiar Script Completo</button>
    `;
}

function copyGeneratedScript() {
    const output = document.getElementById("tiktokScriptOutput");
    
    // Obter apenas o texto plano
    const plainText = output.innerText.replace("Copiar Script Completo", "");
    
    const textarea = document.createElement("textarea");
    textarea.value = plainText;
    document.body.appendChild(textarea);
    textarea.select();
    document.execCommand("copy");
    document.body.removeChild(textarea);

    showToast("Script do TikTok copiado para a Área de Trabalho!");
}

// ==========================================
// SIMULADORES DE FLUXO (DASHBOARD MARKETING)
// ==========================================

function triggerTrafficSimulation() {
    // Simular tráfego gerado por viral no TikTok
    let addedVisits = Math.floor(150 + Math.random() * 250);
    state.visits += addedVisits;
    
    saveState();
    updateAdminKPIs();

    showToast(`O seu vídeo viralizou! Você ganhou +${addedVisits} visitas orgânicas vindas do TikTok.`);

    // 40% de chance de gerar uma venda imediata devido ao tráfego
    if (Math.random() < 0.6) {
        setTimeout(() => {
            simulateRandomOrder();
        }, 1500);
    }
}

function simulateRandomOrder() {
    // Gerar um pedido de teste completo aleatório
    const randomCust = RANDOM_NAMES[Math.floor(Math.random() * RANDOM_NAMES.length)];
    const randomCity = RANDOM_CITIES[Math.floor(Math.random() * RANDOM_CITIES.length)];
    const randomStreet = RANDOM_STREETS[Math.floor(Math.random() * RANDOM_STREETS.length)];
    
    const randomProduct = state.products[Math.floor(Math.random() * state.products.length)];
    const randomSize = randomProduct.sizes[Math.floor(Math.random() * randomProduct.sizes.length)];
    const randomColor = randomProduct.colors[Math.floor(Math.random() * randomProduct.colors.length)].name;

    const qty = 1;
    const shipping = Math.random() > 0.5 ? 9.90 : 14.90;
    const subtotal = randomProduct.retailPrice * qty;
    const total = subtotal + shipping;

    const orderId = state.orders.length > 0 ? state.orders[state.orders.length - 1].id + 1 : 1001;

    const newOrder = {
        id: orderId,
        date: new Date().toISOString(),
        customer: {
            name: `${randomCust} (Simulada)`,
            email: `${randomCust.toLowerCase().replace(' ', '.')}@email.com`,
            phone: `(11) 99${Math.floor(1000-9999)}`,
            cep: "01311-200",
            city: randomCity,
            address: `${randomStreet}, ${Math.floor(10 + Math.random() * 900)}`,
            complement: ""
        },
        items: [
            {
                productId: randomProduct.id,
                title: randomProduct.title,
                price: randomProduct.retailPrice,
                cost: randomProduct.supplierCost,
                qty: qty,
                size: randomSize,
                color: randomColor,
                image: randomProduct.image
            }
        ],
        shipping: shipping,
        total: total,
        paymentMethod: Math.random() > 0.5 ? "Pix" : "Cartão de Crédito",
        status: "Pendente",
        trackingCode: ""
    };

    state.orders.push(newOrder);
    saveState();
    
    // Atualizar UI
    if (state.activeView === "admin") {
        renderAdminOrders();
        updateAdminKPIs();
    }
    
    updatePendingBadge();
    showToast(`Nova venda gerada! #${orderId} - ${randomCust} comprou 1x ${randomProduct.title.split(' ')[0]}.`);
}

// ==========================================
// IMPORTAR PEDIDOS VIA PLANILHA CSV NUVEMSHOP
// ==========================================

function importNuvemshopCsv(event) {
    const file = event.target.files[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = function(e) {
        const text = e.target.result;
        // Dividir por linhas
        const lines = text.split(/\r?\n/).filter(line => line.trim().length > 0);
        
        if (lines.length < 2) {
            showToast("Erro: Planilha vazia ou inválida.");
            return;
        }

        // Detectar separador (; ou ,)
        const firstLine = lines[0];
        const semicolons = (firstLine.match(/;/g) || []).length;
        const commas = (firstLine.match(/,/g) || []).length;
        const separator = semicolons > commas ? ';' : ',';

        // Helper para limpar aspas nas células
        const cleanVal = val => val ? val.replace(/^["']|["']$/g, '').trim() : '';

        const headers = firstLine.split(separator).map(h => cleanVal(h).toLowerCase());

        // Mapear índices dinamicamente por palavras-chave
        const getIndex = (keywords) => {
            return headers.findIndex(h => keywords.some(keyword => h.includes(keyword)));
        };

        const idxId = getIndex(['pedido', 'número', 'numero', 'id']);
        const idxDate = getIndex(['data', 'criado']);
        const idxName = getIndex(['nome', 'comprador', 'cliente']);
        const idxEmail = getIndex(['e-mail', 'email']);
        const idxPhone = getIndex(['telefone', 'celular', 'whatsapp']);
        const idxCep = getIndex(['cep']);
        const idxCity = getIndex(['cidade', 'municipio']);
        const idxAddress = getIndex(['endereço', 'endereco', 'rua', 'logradouro']);
        const idxNumber = getIndex(['número', 'numero', 'nº']);
        const idxComplement = getIndex(['complemento']);
        const idxProduct = getIndex(['produto', 'item', 'nome do produto']);
        const idxPrice = getIndex(['preço', 'preco', 'valor', 'total']);
        const idxQty = getIndex(['quantidade', 'quant', 'qtd', 'qty']);
        const idxStatus = getIndex(['status', 'envio']);
        const idxPayment = getIndex(['pagamento', 'meio']);

        let importedCount = 0;
        let newOrders = [];

        for (let i = 1; i < lines.length; i++) {
            const cols = lines[i].split(separator).map(cleanVal);
            if (cols.length < headers.length / 2) continue; // Pular linhas inválidas

            // Obter ID do Pedido
            const orderIdVal = idxId !== -1 ? cols[idxId] : '';
            const orderId = orderIdVal ? parseInt(orderIdVal.replace(/\D/g, '')) : (state.orders.length + newOrders.length + 1001);
            if (isNaN(orderId)) continue;

            // Evitar duplicados
            if (state.orders.some(o => o.id === orderId) || newOrders.some(o => o.id === orderId)) {
                continue;
            }

            const customerName = idxName !== -1 ? cols[idxName] : 'Cliente Importado';
            const customerEmail = idxEmail !== -1 ? cols[idxEmail] : 'importado@email.com';
            const customerPhone = idxPhone !== -1 ? cols[idxPhone] : '(00) 00000-0000';
            const customerCep = idxCep !== -1 ? cols[idxCep] : '00000-000';
            const customerCity = idxCity !== -1 ? cols[idxCity] : 'Cidade - UF';
            const customerStreet = idxAddress !== -1 ? cols[idxAddress] : 'Endereço';
            const customerNum = idxNumber !== -1 ? cols[idxNumber] : 'S/N';
            const customerComp = idxComplement !== -1 ? cols[idxComplement] : '';

            const productName = idxProduct !== -1 ? cols[idxProduct] : 'Produto Elegante';
            
            let priceVal = idxPrice !== -1 ? cols[idxPrice] : '89.90';
            priceVal = parseFloat(priceVal.replace(/[^\d.,]/g, '').replace(',', '.'));
            if (isNaN(priceVal)) priceVal = 89.90;

            let qtyVal = idxQty !== -1 ? cols[idxQty] : '1';
            const qty = parseInt(qtyVal.replace(/\D/g, '')) || 1;

            const paymentMethod = idxPayment !== -1 ? cols[idxPayment] : 'Pix';
            const rawStatus = idxStatus !== -1 ? cols[idxStatus].toLowerCase() : '';
            
            let status = 'Pendente';
            if (rawStatus.includes('enviado') || rawStatus.includes('shipped') || rawStatus.includes('entregue')) {
                status = 'Enviado';
            } else if (rawStatus.includes('pago') || rawStatus.includes('processado') || rawStatus.includes('paid')) {
                status = 'Processado';
            }

            const orderDate = idxDate !== -1 ? cols[idxDate] : new Date().toISOString();

            // Mapear produto localmente para custos e imagem
            let matchedProduct = state.products.find(p => 
                productName.toLowerCase().includes(p.id.split('_')[0]) || 
                productName.toLowerCase().includes('calça') || 
                productName.toLowerCase().includes('blazer') || 
                productName.toLowerCase().includes('colete')
            );

            let productId = "calca_pantalona";
            let supplierCost = 28.50;
            let image = "assets/calca_pantalona.png";

            if (matchedProduct) {
                productId = matchedProduct.id;
                supplierCost = matchedProduct.supplierCost;
                image = matchedProduct.image;
            } else {
                supplierCost = parseFloat((priceVal * 0.35).toFixed(2));
            }

            const newOrder = {
                id: orderId,
                date: orderDate,
                customer: {
                    name: customerName,
                    email: customerEmail,
                    phone: customerPhone,
                    cep: customerCep,
                    city: customerCity,
                    address: `${customerStreet}, ${customerNum}`,
                    complement: customerComp
                },
                items: [
                    {
                        productId: productId,
                        title: productName,
                        price: priceVal,
                        cost: supplierCost,
                        qty: qty,
                        size: "M", 
                        color: "Bege Nude", 
                        image: image
                    }
                ],
                shipping: 0, 
                total: priceVal * qty,
                paymentMethod: paymentMethod,
                status: status,
                trackingCode: ""
            };

            newOrders.push(newOrder);
            importedCount++;
        }

        if (importedCount > 0) {
            state.orders = [...state.orders, ...newOrders];
            saveState();
            
            renderAdminOrders();
            updateAdminKPIs();
            updatePendingBadge();
            
            showToast(`Sucesso! ${importedCount} pedidos reais da Nuvemshop foram importados.`);
        } else {
            showToast("Nenhum pedido novo encontrado na planilha.");
        }
    };
    reader.readAsText(file);
    
    // Resetar input
    event.target.value = '';
}

// ==========================================
// UTILITÁRIOS GERAIS
// ==========================================

function formatCurrency(value) {
    return new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(value);
}
