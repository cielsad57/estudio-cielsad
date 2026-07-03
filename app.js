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
        tag: "Mais Vendido",
        supplierLink: "https://shopee.com.br/search?keyword=calca%20pantalona%20duna"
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
        tag: "Exclusivo",
        supplierLink: "https://shopee.com.br/search?keyword=blazer%20feminino%20slim"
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
        tag: "Tendência",
        supplierLink: "https://shopee.com.br/search?keyword=colete%20alfaiataria%20feminino"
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

// Depoimentos realistas para Prova Social
const PRODUCT_REVIEWS = {
    "calca_pantalona": [
        { name: "Alessandra M.", text: "Gente, a calça é perfeita! O tecido Duna realmente não amassa. Comprei tamanho M e o caimento ficou lindo, não fica transparente no corpo.", date: "15/06/2026", stars: 5 },
        { name: "Juliana R.", text: "Veste muito bem e o elástico na cintura dá um conforto maravilhoso. Com certeza vou comprar outras cores. Minha melhor compra do ano!", date: "22/06/2026", stars: 5 },
        { name: "Carla S.", text: "Ótima qualidade e acabamento impecável. O tecido é super leve e fluido, perfeito para os dias mais quentes de trabalho.", date: "28/06/2026", stars: 4 }
    ],
    "blazer_slim": [
        { name: "Mariana T.", text: "O blazer tem um corte maravilhoso, fica bem acinturado. Os botões encapados dão um toque super elegante. Amei a peça!", date: "18/06/2026", stars: 5 },
        { name: "Patrícia P.", text: "Qualidade de alfaiataria de shopping por um preço muito menor. A estrutura nos ombros é perfeita. Recomendo de olhos fechados.", date: "25/06/2026", stars: 5 }
    ],
    "colete_alfaiataria": [
        { name: "Fernanda G.", text: "Uso como blusa única e fica chiquérrimo! Os botões têm ótimo acabamento e o tecido é encorpado de verdade.", date: "20/06/2026", stars: 5 },
        { name: "Camila V.", text: "Tecido excelente. Comprei a cor Bege e combina com tudo no meu armário. Chegou rápido.", date: "27/06/2026", stars: 4 }
    ]
};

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
    abandonedCarts: JSON.parse(localStorage.getItem("se_abandoned")) || [],
    coupons: JSON.parse(localStorage.getItem("se_coupons")) || [
        { code: "BEMVINDA10", type: "percent", value: 10 },
        { code: "FRETEGRATIS", type: "shipping", value: 0 }
    ],
    activeView: "client", // 'client' | 'admin'
    activeAdminTab: "dashboard", // 'dashboard' | 'orders' | 'abandoned' | 'products' | 'coupons' | 'tiktok'
    selectedCheckoutItems: [],
    selectedCheckoutShipping: 0,
    activePaymentMethod: "pix", // 'pix' | 'card'
    selectedFulfillmentOrderId: null,
    appliedCoupon: null
};

// Salvar no localStorage
function saveState() {
    localStorage.setItem("se_products", JSON.stringify(state.products));
    localStorage.setItem("se_orders", JSON.stringify(state.orders));
    localStorage.setItem("se_cart", JSON.stringify(state.cart));
    localStorage.setItem("se_visits", state.visits);
    localStorage.setItem("se_abandoned", JSON.stringify(state.abandonedCarts));
    localStorage.setItem("se_coupons", JSON.stringify(state.coupons));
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
    updateAbandonedBadge();

    // Aplicar automaticamente cupom vindo da URL (ex: ?coupon=BEMVINDA10)
    const couponFromUrl = urlParams.get('coupon');
    if (couponFromUrl) {
        const couponObj = state.coupons.find(c => c.code.toUpperCase() === couponFromUrl.toUpperCase());
        if (couponObj) {
            state.appliedCoupon = couponObj;
            setTimeout(() => {
                const input = document.getElementById("couponCodeInput");
                if (input) input.value = couponFromUrl.toUpperCase();
                applyCouponCode();
            }, 500);
        }
    }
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
    } else if (tabName === 'abandoned') {
        document.getElementById("adminPanelAbandoned").classList.add("active");
        renderAdminAbandonedCarts();
    } else if (tabName === 'products') {
        document.getElementById("adminPanelProducts").classList.add("active");
        renderAdminProducts();
    } else if (tabName === 'coupons') {
        document.getElementById("adminPanelCoupons").classList.add("active");
        renderAdminCoupons();
    } else if (tabName === 'tiktok') {
        document.getElementById("adminPanelTiktok").classList.add("active");
        populateTiktokDropdowns();
    }
    
    // Marcar item de navegação ativo
    const activeIndex = ['dashboard', 'orders', 'abandoned', 'products', 'coupons', 'tiktok'].indexOf(tabName);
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

    // Depoimentos (Prova Social)
    let reviewsHtml = "";
    const reviews = PRODUCT_REVIEWS[productId] || [];
    reviews.forEach(r => {
        let starsHtml = "";
        for(let i=0; i<5; i++) {
            starsHtml += `<svg class="star-icon" style="width:10px; height:10px; fill:${i < r.stars ? 'var(--accent-gold)' : 'var(--border-color)'}" viewBox="0 0 24 24"><path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z"/></svg>`;
        }
        const avatarLetter = r.name.charAt(0);
        reviewsHtml += `
            <div class="review-item">
                <div class="review-header">
                    <div class="reviewer-info">
                        <div class="reviewer-avatar">${avatarLetter}</div>
                        <span class="reviewer-name">${r.name}</span>
                    </div>
                    <span class="review-date">${r.date}</span>
                </div>
                <div class="product-rating" style="margin-bottom:0.25rem; gap:1px;">${starsHtml}</div>
                <p class="review-content">${r.text}</p>
            </div>
        `;
    });

    content.innerHTML = `
        <div class="product-modal-grid">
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

            <!-- Prova Social no modal -->
            <div class="product-reviews-container">
                <h3>
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" style="color:var(--accent-gold);"><circle cx="12" cy="12" r="10"></circle><path d="M8 14s1.5 2 4 2 4-2 4-2"></path><line x1="9" y1="9" x2="9.01" y2="9"></line><line x1="15" y1="9" x2="15.01" y2="9"></line></svg>
                    Opiniões das Clientes (${reviews.length})
                </h3>
                <div class="reviews-list">
                    ${reviewsHtml || '<p style="color:var(--text-muted); font-size:0.8rem; text-align:center; padding:1rem;">Nenhuma avaliação para este produto ainda.</p>'}
                </div>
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
    
    // Calcular desconto de cupom se houver
    let discount = 0;
    if (state.appliedCoupon) {
        if (state.appliedCoupon.type === "percent") {
            discount = subtotal * (state.appliedCoupon.value / 100);
        } else if (state.appliedCoupon.type === "fixed") {
            discount = state.appliedCoupon.value;
        } else if (state.appliedCoupon.type === "shipping") {
            discount = shipping;
        }
    }

    const total = Math.max(0, subtotal + shipping - discount);
    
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

    // Salvar como carrinho abandonado antes de prosseguir
    saveAbandonedCart();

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
    
    // Calcular desconto de cupom
    let discount = 0;
    if (state.appliedCoupon) {
        if (state.appliedCoupon.type === "percent") {
            discount = subtotal * (state.appliedCoupon.value / 100);
        } else if (state.appliedCoupon.type === "fixed") {
            discount = state.appliedCoupon.value;
        } else if (state.appliedCoupon.type === "shipping") {
            discount = state.selectedCheckoutShipping;
        }
    }

    const totalOrderValue = Math.max(0, subtotal + state.selectedCheckoutShipping - discount);
    const orderId = state.orders.length > 0 ? state.orders[state.orders.length - 1].id + 1 : 1001;

    // Criar objeto do pedido rateando desconto
    const finalItems = state.selectedCheckoutItems.map(item => {
        const itemShare = (item.price * item.qty) / subtotal;
        const itemDiscount = discount * itemShare;
        return {
            ...item,
            price: parseFloat((item.price - (itemDiscount / item.qty)).toFixed(2))
        };
    });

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
        items: finalItems,
        shipping: Math.max(0, state.selectedCheckoutShipping - (state.appliedCoupon?.type === "shipping" ? discount : 0)),
        total: totalOrderValue,
        paymentMethod: paymentMethodUsed,
        status: "Pendente",
        trackingCode: "",
        couponApplied: state.appliedCoupon ? state.appliedCoupon.code : null
    };

    // Adicionar pedido
    state.orders.push(newOrder);
    
    // Remover dos carrinhos abandonados
    state.abandonedCarts = state.abandonedCarts.filter(c => c.email.toLowerCase() !== email.toLowerCase());

    // Esvaziar carrinho e resetar cupom
    state.cart = [];
    state.selectedCheckoutShipping = 0;
    state.appliedCoupon = null;

    // Limpar campos de cupom na UI
    const cpInput = document.getElementById("couponCodeInput");
    if (cpInput) cpInput.value = "";
    const cpMsg = document.getElementById("couponDiscountMsg");
    if (cpMsg) cpMsg.innerText = "";

    saveState();
    updateCartCount();
    updateAbandonedBadge();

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

    // Link do Fornecedor na Shopee
    const shopeeLink = (product && product.supplierLink) ? product.supplierLink : `https://shopee.com.br/search?keyword=${encodeURIComponent(item.title)}`;
    const linkEl = document.getElementById("fSupplierLink");
    if (linkEl) {
        linkEl.href = shopeeLink;
    }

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
            <div class="margin-card-header" style="margin-bottom:0.5rem;">
                <div class="margin-card-img">
                    <img src="${p.image}" alt="${p.title}" onerror="this.src='https://images.unsplash.com/photo-1594633312681-425c7b97ccd1?q=80&w=200&auto=format&fit=crop'">
                </div>
                <div class="margin-card-header-info">
                    <span style="font-size:0.7rem; color:var(--text-muted);">ID: ${p.id}</span>
                    ${p.tag ? `<span class="product-tag" style="font-size:0.65rem; padding:2px 6px; margin-top:2px; display:inline-block;">${p.tag}</span>` : ''}
                </div>
            </div>
            
            <!-- Nome editável -->
            <div class="form-group" style="margin-bottom: 0.5rem;">
                <label style="font-size:0.7rem; font-weight:600; color:var(--text-muted); display:block; margin-bottom:2px;">Nome da Peça:</label>
                <div style="display:flex; gap:0.5rem; align-items:center;">
                    <input type="text" id="inputName-${p.id}" value="${p.title}" style="font-size:0.8rem; padding:0.4rem; flex:1; border:1px solid var(--border-color); border-radius:var(--radius-sm);">
                    <button onclick="updateProductName('${p.id}')" style="padding:0.4rem 0.6rem; font-size:0.75rem; background:var(--accent-gold); color:var(--dark-charcoal); border:none; border-radius:var(--radius-sm); cursor:pointer; font-weight:600; white-space:nowrap;">✓</button>
                </div>
            </div>

            <!-- Botão de Upload da Imagem do Computador -->
            <div class="upload-photo-btn-wrapper" style="margin-bottom:0.5rem;">
                <button class="upload-photo-btn">Carregar Foto do PC 📷</button>
                <input type="file" accept="image/*" onchange="uploadProductImage(event, '${p.id}')">
            </div>

            <div class="margin-stats" style="margin-top: 0.5rem;">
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
            
            <div class="margin-edit-form" style="margin-top:0.5rem; gap:0.5rem;">
                <input type="number" step="0.01" id="inputPrice-${p.id}" value="${p.retailPrice}" placeholder="Novo Preço (R$)">
                <button onclick="updateProductPrice('${p.id}')">Salvar Preço</button>
            </div>
            
            <div class="form-group" style="margin-top: 0.5rem;">
                <label style="font-size:0.7rem; font-weight:600; color:var(--text-muted); display:block; margin-bottom: 2px;">Link do Fornecedor Shopee:</label>
                <input type="text" id="inputLink-${p.id}" value="${p.supplierLink || ''}" placeholder="Link do produto na Shopee" style="font-size: 0.8rem; padding: 0.4rem; width:100%; border:1px solid var(--border-color); border-radius:var(--radius-sm);" onchange="saveProductSupplierLink('${p.id}', this.value)">
            </div>

            <!-- Ações do produto -->
            <div style="display:flex; gap:0.5rem; margin-top:0.75rem; border-top:1px solid var(--border-color); padding-top:0.75rem;">
                <button onclick="editProduct('${p.id}')" style="flex:1; padding:0.4rem; font-size:0.75rem; background:transparent; border:1px solid var(--accent-gold); color:var(--accent-gold-dark); border-radius:var(--radius-sm); cursor:pointer; font-weight:600;">✏️ Editar Completo</button>
                <button onclick="deleteProduct('${p.id}')" style="padding:0.4rem 0.7rem; font-size:0.75rem; background:transparent; border:1px solid var(--danger); color:var(--danger); border-radius:var(--radius-sm); cursor:pointer;" title="Remover da loja">🗑️</button>
            </div>
        `;
        grid.appendChild(card);
    });
}

function updateProductName(productId) {
    const inputVal = document.getElementById(`inputName-${productId}`).value.trim();
    if (!inputVal) {
        alert("O nome da peça não pode ficar em branco.");
        return;
    }
    const index = state.products.findIndex(p => p.id === productId);
    if (index === -1) return;

    state.products[index].title = inputVal;
    saveState();
    renderAdminProducts();
    renderStorefront();
    populateTiktokDropdowns();
    showToast(`Nome atualizado para "${inputVal}"!`);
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
// MODAL ADICIONAR / EDITAR PRODUTO
// ==========================================

let _addProductImageBase64 = null; // imagem temporária do modal

function openAddProductModal() {
    _addProductImageBase64 = null;
    document.getElementById("addProductModalTitle").innerText = "Nova Roupa na Loja";
    document.getElementById("formAddProduct").reset();
    document.getElementById("editProductId").value = "";
    document.getElementById("addProductSizes").value = "P, M, G, GG";
    
    const preview = document.getElementById("addProductImgPreview");
    preview.innerHTML = `<span style="color:var(--text-muted); font-size:0.8rem;">Nenhuma foto selecionada</span>`;
    
    toggleModal("addProductModal", true);
}

function closeAddProductModal(event) {
    if (event && event.target !== document.getElementById("addProductModal")) return;
    toggleModal("addProductModal", false);
}

function previewAddProductImage(event) {
    const file = event.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = function(e) {
        _addProductImageBase64 = e.target.result;
        const preview = document.getElementById("addProductImgPreview");
        preview.innerHTML = `<img src="${_addProductImageBase64}" style="width:100%; height:100%; object-fit:cover;">`;
    };
    reader.readAsDataURL(file);
}

function handleSaveProduct(e) {
    e.preventDefault();
    
    const editId = document.getElementById("editProductId").value;
    const title = document.getElementById("addProductTitle").value.trim();
    const desc = document.getElementById("addProductDesc").value.trim();
    const fabric = document.getElementById("addProductFabric").value.trim();
    const price = parseFloat(document.getElementById("addProductPrice").value);
    const cost = parseFloat(document.getElementById("addProductCost").value);
    const tag = document.getElementById("addProductTag").value;
    const sizesRaw = document.getElementById("addProductSizes").value;
    const supplierLink = document.getElementById("addProductSupplierLink").value.trim();

    const sizes = sizesRaw.split(",").map(s => s.trim()).filter(Boolean);
    
    if (editId) {
        // EDITAR produto existente
        const index = state.products.findIndex(p => p.id === editId);
        if (index === -1) return;

        state.products[index].title = title;
        state.products[index].description = desc;
        state.products[index].fabric = fabric || state.products[index].fabric;
        state.products[index].retailPrice = price;
        state.products[index].supplierCost = cost;
        state.products[index].tag = tag || null;
        state.products[index].sizes = sizes;
        state.products[index].supplierLink = supplierLink;
        if (_addProductImageBase64) {
            state.products[index].image = _addProductImageBase64;
        }
        showToast(`Peça "${title}" atualizada com sucesso!`);
    } else {
        // CRIAR novo produto
        const defaultImage = _addProductImageBase64 || "https://images.unsplash.com/photo-1594633312681-425c7b97ccd1?q=80&w=800&auto=format&fit=crop";
        const newProduct = {
            id: "prod_" + Date.now(),
            title,
            description: desc,
            fabric: fabric || "Tecido Premium",
            retailPrice: price,
            supplierCost: cost,
            tag: tag || null,
            sizes,
            colors: ["Preto", "Branco"],
            image: defaultImage,
            supplierLink: supplierLink || "",
            rating: 4.9,
            reviews: 0
        };
        state.products.push(newProduct);
        showToast(`Nova peça "${title}" adicionada à loja!`);
    }

    saveState();
    renderAdminProducts();
    renderStorefront();
    populateTiktokDropdowns();
    toggleModal("addProductModal", false);
}

function editProduct(productId) {
    const p = state.products.find(prod => prod.id === productId);
    if (!p) return;

    _addProductImageBase64 = null;
    document.getElementById("addProductModalTitle").innerText = "Editar Peça: " + p.title;
    document.getElementById("editProductId").value = p.id;
    document.getElementById("addProductTitle").value = p.title;
    document.getElementById("addProductDesc").value = p.description || "";
    document.getElementById("addProductFabric").value = p.fabric || "";
    document.getElementById("addProductPrice").value = p.retailPrice;
    document.getElementById("addProductCost").value = p.supplierCost;
    document.getElementById("addProductTag").value = p.tag || "";
    document.getElementById("addProductSizes").value = (p.sizes || []).join(", ");
    document.getElementById("addProductSupplierLink").value = p.supplierLink || "";

    const preview = document.getElementById("addProductImgPreview");
    preview.innerHTML = `<img src="${p.image}" style="width:100%; height:100%; object-fit:cover;" onerror="this.parentElement.innerHTML='<span style=color:var(--text-muted);font-size:0.8rem>Imagem atual não disponível</span>'">`;
    
    toggleModal("addProductModal", true);
}

function deleteProduct(productId) {
    const p = state.products.find(prod => prod.id === productId);
    if (!p) return;
    if (!confirm(`Tem certeza que deseja remover "${p.title}" da loja? Esta ação não pode ser desfeita.`)) return;

    state.products = state.products.filter(prod => prod.id !== productId);
    // Limpar carrinho dos itens deste produto
    state.cart = state.cart.filter(item => item.productId !== productId);
    saveState();
    renderAdminProducts();
    renderStorefront();
    updateCartCount();
    populateTiktokDropdowns();
    showToast(`"${p.title}" removida da loja.`);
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

// ==========================================
// EXPANSÃO PREMIUM: MAPEAR SHOPEE, UPLOADS E CUPONS
// ==========================================

function saveProductSupplierLink(productId, value) {
    const index = state.products.findIndex(p => p.id === productId);
    if (index === -1) return;
    state.products[index].supplierLink = value;
    saveState();
    showToast("Link do fornecedor Shopee atualizado!");
}

function uploadProductImage(event, productId) {
    const file = event.target.files[0];
    if (!file) return;
    
    const reader = new FileReader();
    reader.onload = function(e) {
        const base64Image = e.target.result;
        const index = state.products.findIndex(p => p.id === productId);
        if (index === -1) return;

        state.products[index].image = base64Image;
        saveState();
        
        renderAdminProducts();
        renderStorefront();
        showToast("Imagem do produto atualizada com sucesso!");
    };
    reader.readAsDataURL(file);
}

// ==========================================
// EXPANSÃO PREMIUM: CARRINHOS ABANDONADOS
// ==========================================

function saveAbandonedCart() {
    const name = document.getElementById("custName").value.trim();
    const email = document.getElementById("custEmail").value.trim();
    const phone = document.getElementById("custPhone").value.trim();
    const cep = document.getElementById("custCep").value.trim();
    const address = document.getElementById("custStreet").value.trim();
    const num = document.getElementById("custNumber").value.trim();
    const comp = document.getElementById("custComplement").value.trim();
    const city = document.getElementById("custCity").value.trim();
    
    if (!name || !phone || !email) return;

    const items = state.selectedCheckoutItems;
    if (!items || items.length === 0) return;

    const subtotal = items.reduce((acc, item) => acc + (item.price * item.qty), 0);
    const shipping = state.selectedCheckoutShipping;
    
    // Calcular desconto se houver cupom
    let discount = 0;
    if (state.appliedCoupon) {
        if (state.appliedCoupon.type === "percent") {
            discount = subtotal * (state.appliedCoupon.value / 100);
        } else if (state.appliedCoupon.type === "fixed") {
            discount = state.appliedCoupon.value;
        } else if (state.appliedCoupon.type === "shipping") {
            discount = shipping;
        }
    }
    const finalTotal = Math.max(0, subtotal + shipping - discount);

    // Formatar nomes dos itens
    const itemsText = items.map(i => {
        const prod = state.products.find(p => p.id === i.productId);
        const nameShort = prod ? prod.title.split(' ')[0] : 'Roupa';
        return `${i.qty}x ${nameShort} (${i.size}/${i.color})`;
    }).join(", ");

    const idx = state.abandonedCarts.findIndex(c => c.email.toLowerCase() === email.toLowerCase());
    const cartEntry = {
        id: idx !== -1 ? state.abandonedCarts[idx].id : Date.now(),
        date: new Date().toISOString(),
        name,
        email,
        phone,
        itemsText,
        total: finalTotal,
        addressFull: `${address}, ${num} ${comp ? '- ' + comp : ''} (${cep})`
    };

    if (idx !== -1) {
        state.abandonedCarts[idx] = cartEntry;
    } else {
        state.abandonedCarts.push(cartEntry);
    }

    saveState();
    updateAbandonedBadge();
}

function updateAbandonedBadge() {
    const badge = document.getElementById("abandonedTabBadge");
    if (!badge) return;
    const count = state.abandonedCarts.length;
    if (count > 0) {
        badge.innerText = count;
        badge.style.display = "inline-block";
    } else {
        badge.style.display = "none";
    }
}

function renderAdminAbandonedCarts() {
    const tbody = document.getElementById("adminAbandonedTableBody");
    if (!tbody) return;
    tbody.innerHTML = "";

    if (state.abandonedCarts.length === 0) {
        tbody.innerHTML = `<tr><td colspan="6" style="text-align:center; color:var(--text-muted); padding:2rem;">Nenhum carrinho abandonado registrado.</td></tr>`;
        return;
    }

    const sorted = [...state.abandonedCarts].sort((a, b) => new Date(b.date) - new Date(a.date));

    sorted.forEach(c => {
        const dateStr = new Date(c.date).toLocaleString('pt-BR');
        const tr = document.createElement("tr");
        tr.innerHTML = `
            <td>${dateStr}</td>
            <td>
                <strong>${c.name}</strong><br>
                <span style="font-size:0.75rem; color:var(--text-muted);">${c.email}</span>
            </td>
            <td>${c.phone}</td>
            <td style="font-size:0.8rem; max-width:250px; overflow:hidden; text-overflow:ellipsis; white-space:nowrap;" title="${c.itemsText}">${c.itemsText}</td>
            <td>${formatCurrency(c.total)}</td>
            <td>
                <button class="btn-action-sm success" onclick="recoverAbandonedCart('${c.phone}', '${c.name}', '${c.itemsText}')" style="display:inline-flex; align-items:center; gap:0.25rem;">
                    Recuperar Whats 💬
                </button>
                <button class="btn-action-sm danger" onclick="deleteAbandonedCart(${c.id})" style="margin-left:0.25rem;">Excluir</button>
            </td>
        `;
        tbody.appendChild(tr);
    });
}

function recoverAbandonedCart(phone, name, itemsText) {
    const cleanPhone = phone.replace(/\D/g, "");
    const formattedPhone = cleanPhone.startsWith("55") ? cleanPhone : "55" + cleanPhone;

    const msg = `Olá ${name}! Tudo bem? 🌸

Aqui é da equipe do Estúdio Cielsad. Vimos que você se interessou pelas nossas peças:
🛍️ *${itemsText}*

Mas acabou não concluindo seu pedido. 

Separamos o seu carrinho com muito carinho e geramos um cupom especial de *10% de desconto* exclusivo para você finalizar agora:
Código do Cupom: *BEMVINDA10*

Clique no link abaixo para finalizar com o desconto aplicado automaticamente:
👉 https://estudio-cielsad.onrender.com/?coupon=BEMVINDA10

Qualquer dúvida sobre tamanhos ou caimento, estou à disposição por aqui! 😘`;

    const url = `https://api.whatsapp.com/send?phone=${formattedPhone}&text=${encodeURIComponent(msg)}`;
    window.open(url, "_blank");
}

function deleteAbandonedCart(cartId) {
    state.abandonedCarts = state.abandonedCarts.filter(c => c.id !== cartId);
    saveState();
    renderAdminAbandonedCarts();
    updateAbandonedBadge();
    showToast("Registro de carrinho abandonado excluído.");
}

// ==========================================
// EXPANSÃO PREMIUM: CUPONS DE DESCONTO
// ==========================================

function applyCouponCode() {
    const input = document.getElementById("couponCodeInput");
    const msg = document.getElementById("couponDiscountMsg");
    if (!input || !msg) return;

    const code = input.value.trim().toUpperCase();
    if (!code) {
        msg.innerText = "Digite um código de cupom.";
        msg.style.color = "var(--danger)";
        return;
    }

    const coupon = state.coupons.find(c => c.code.toUpperCase() === code);
    if (!coupon) {
        msg.innerText = "Cupom inválido ou expirado.";
        msg.style.color = "var(--danger)";
        state.appliedCoupon = null;
        
        // Recalcular
        const subtotal = state.cart.reduce((total, item) => total + (item.price * item.qty), 0);
        updateCartTotals(subtotal);
        return;
    }

    state.appliedCoupon = coupon;
    
    // Recalcular subtotal e total
    const subtotal = state.cart.reduce((total, item) => total + (item.price * item.qty), 0);
    updateCartTotals(subtotal);

    if (coupon.type === "percent") {
        msg.innerText = `Cupom ${coupon.code} aplicado: ${coupon.value}% de desconto!`;
    } else if (coupon.type === "fixed") {
        msg.innerText = `Cupom ${coupon.code} aplicado: ${formatCurrency(coupon.value)} de desconto!`;
    } else if (coupon.type === "shipping") {
        msg.innerText = `Cupom ${coupon.code} aplicado: Frete Grátis!`;
    }
    msg.style.color = "var(--success)";
    showToast(`Cupom ${coupon.code} aplicado!`);
}

function renderAdminCoupons() {
    const tbody = document.getElementById("adminCouponsTableBody");
    if (!tbody) return;
    tbody.innerHTML = "";

    if (state.coupons.length === 0) {
        tbody.innerHTML = `<tr><td colspan="4" style="text-align:center; color:var(--text-muted); padding:1.5rem;">Nenhum cupom ativo registrado.</td></tr>`;
        return;
    }

    state.coupons.forEach(c => {
        let discountDesc = "";
        let typeDesc = "";
        if (c.type === "percent") {
            typeDesc = "Porcentagem";
            discountDesc = `${c.value}%`;
        } else if (c.type === "fixed") {
            typeDesc = "Fixo (R$)";
            discountDesc = formatCurrency(c.value);
        } else if (c.type === "shipping") {
            typeDesc = "Frete Grátis";
            discountDesc = "Isento";
        }

        const tr = document.createElement("tr");
        tr.innerHTML = `
            <td><strong>${c.code}</strong></td>
            <td>${typeDesc}</td>
            <td>${discountDesc}</td>
            <td>
                <button class="btn-delete-coupon" onclick="deleteCoupon('${c.code}')" style="background:none; border:none; cursor:pointer;">Excluir</button>
            </td>
        `;
        tbody.appendChild(tr);
    });
}

function toggleCouponValueInput() {
    const type = document.getElementById("couponType").value;
    const valueGroup = document.getElementById("couponValueGroup");
    const valInput = document.getElementById("couponValue");
    
    if (type === "shipping") {
        valueGroup.style.display = "none";
        valInput.required = false;
        valInput.value = "0";
    } else {
        valueGroup.style.display = "block";
        valInput.required = true;
        valInput.value = "";
    }
}

function handleCreateCoupon(e) {
    e.preventDefault();
    const code = document.getElementById("couponCode").value.trim().toUpperCase();
    const type = document.getElementById("couponType").value;
    const value = parseFloat(document.getElementById("couponValue").value) || 0;

    if (!code) {
        alert("Insira um código de cupom.");
        return;
    }

    // Verificar se já existe
    if (state.coupons.some(c => c.code === code)) {
        alert("Já existe um cupom ativo com este código!");
        return;
    }

    const newCoupon = { code, type, value };
    state.coupons.push(newCoupon);
    saveState();

    renderAdminCoupons();
    document.getElementById("formCreateCoupon").reset();
    toggleCouponValueInput();
    showToast(`Cupom ${code} criado com sucesso!`);
}

function deleteCoupon(code) {
    state.coupons = state.coupons.filter(c => c.code !== code);
    saveState();
    renderAdminCoupons();
    showToast(`Cupom ${code} excluído.`);
}

