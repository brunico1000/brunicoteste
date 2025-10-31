// Dados dos produtos - ATUALIZADO para streetwear
const produtos = [
    {
        id: 1,
        nome: "Camiseta Oversized",
        preco: 89.90,
        categoria: "camisetas",
        imagem: "images/produto1.png",
        destaque: true
    },
    {
        id: 2,
        nome: "Moletom Capuz",
        preco: 159.90,
        categoria: "moletons",
        imagem: "images/produto2.png",
        destaque: true
    },
    {
        id: 3,
        nome: "Calça Jogger",
        preco: 129.90,
        categoria: "calcas",
        imagem: "images/produto3.png",
        destaque: true
    },
    {
        id: 4,
        nome: "Jaqueta Corta Vento",
        preco: 199.90,
        categoria: "jaquetas",
        imagem: "images/produto4.png"
    },
    {
        id: 5,
        nome: "Boné Trucker",
        preco: 69.90,
        categoria: "acessorios",
        imagem: "images/produto5.png"
    },
    {
        id: 6,
        nome: "Tênis Skate",
        preco: 249.90,
        categoria: "tenis",
        imagem: "images/produto6.png"
    }
];

// ... (o resto do script.js permanece igual ao anterior que funcionava)
// Carrinho
let carrinho = JSON.parse(localStorage.getItem('carrinho')) || [];

// Elementos DOM
const mobileMenu = document.querySelector('.mobile-menu');
const nav = document.querySelector('nav');
const cartCount = document.querySelector('.cart-count');

// Menu mobile
if (mobileMenu) {
    mobileMenu.addEventListener('click', () => {
        nav.classList.toggle('active');
    });
}

// Atualizar contador do carrinho
function atualizarCarrinho() {
    const totalItens = carrinho.reduce((total, item) => total + item.quantidade, 0);
    if (cartCount) {
        cartCount.textContent = totalItens;
    }
    localStorage.setItem('carrinho', JSON.stringify(carrinho));
}

// Adicionar ao carrinho
// ... (código anterior permanece)

// Tornar a função global para funcionar no onclick
window.adicionarAoCarrinho = function(produto) {
    const itemExistente = carrinho.find(item => item.id === produto.id);
    
    if (itemExistente) {
        itemExistente.quantidade++;
    } else {
        carrinho.push({
            id: produto.id,
            nome: produto.nome,
            preco: produto.preco,
            imagem: produto.imagem,
            quantidade: 1
        });
    }
    
    atualizarCarrinho();
    
    // Feedback visual
    if (event && event.target) {
        const botao = event.target;
        const textoOriginal = botao.textContent;
        botao.textContent = 'Adicionado!';
        botao.style.backgroundColor = '#00FF88';
        botao.style.color = '#1A1A1A';
        
        setTimeout(() => {
            botao.textContent = textoOriginal;
            botao.style.backgroundColor = '';
            botao.style.color = '';
        }, 1500);
    }
}

// ... (restante do código permanece)

// Renderizar produtos
function renderizarProdutos(produtosParaRenderizar, containerId = 'products-grid') {
    const container = document.getElementById(containerId) || document.querySelector('.products-grid');
    
    if (!container) return;
    
    container.innerHTML = produtosParaRenderizar.map(produto => `
        <div class="product-card" data-category="${produto.categoria}">
            <div class="product-img">
                <img src="${produto.imagem}" alt="${produto.nome}">
            </div>
            <div class="product-info">
                <h3>${produto.nome}</h3>
                <p class="product-price">R$ ${produto.preco.toFixed(2)}</p>
                <button class="add-to-cart" onclick="adicionarAoCarrinho(${JSON.stringify(produto).replace(/"/g, '&quot;')})">
                    Adicionar ao Carrinho
                </button>
            </div>
        </div>
    `).join('');
}

// Filtros de produtos
function inicializarFiltros() {
    const filterBtns = document.querySelectorAll('.filter-btn');
    
    filterBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            filterBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            
            const filter = btn.dataset.filter;
            filtrarProdutos(filter);
        });
    });
}

function filtrarProdutos(categoria) {
    const produtosParaFiltrar = window.location.pathname.includes('produtos.html') ? 
        produtos : produtos.filter(p => p.destaque);
    
    const produtosFiltrados = categoria === 'all' ? 
        produtosParaFiltrar : produtosParaFiltrar.filter(p => p.categoria === categoria);
    
    renderizarProdutos(produtosFiltrados);
}

// Funções para o carrinho - CORRIGIDAS
function renderizarCarrinho() {
    const cartItems = document.getElementById('cartItems');
    const cartSummary = document.getElementById('cartSummary');
    const emptyCart = document.getElementById('emptyCart');
    
    if (!cartItems) return;
    
    if (carrinho.length === 0) {
        if (emptyCart) emptyCart.style.display = 'block';
        if (cartSummary) cartSummary.style.display = 'none';
        if (cartItems) cartItems.innerHTML = '';
        return;
    }
    
    if (emptyCart) emptyCart.style.display = 'none';
    if (cartSummary) cartSummary.style.display = 'block';
    
    cartItems.innerHTML = carrinho.map((item, index) => `
        <div class="cart-item" data-product-id="${item.id}">
            <div class="cart-item-image">
                <img src="${item.imagem}" alt="${item.nome}">
            </div>
            <div class="cart-item-details">
                <h3>${item.nome}</h3>
                <p class="cart-item-price">R$ ${item.preco.toFixed(2)}</p>
                <div class="cart-item-controls">
                    <div class="quantity-controls">
                        <button class="quantity-btn" onclick="alterarQuantidade(${item.id}, -1)">-</button>
                        <span class="quantity-display">${item.quantidade}</span>
                        <button class="quantity-btn" onclick="alterarQuantidade(${item.id}, 1)">+</button>
                    </div>
                    <button class="remove-btn" onclick="removerDoCarrinho(${item.id})">Remover</button>
                </div>
            </div>
        </div>
    `).join('');
    
    atualizarResumoCarrinho();
}

// Funções globais para o carrinho - CORRIGIDAS
window.alterarQuantidade = function(productId, change) {
    const itemIndex = carrinho.findIndex(item => item.id === productId);
    
    if (itemIndex !== -1) {
        carrinho[itemIndex].quantidade += change;
        
        if (carrinho[itemIndex].quantidade <= 0) {
            removerDoCarrinho(productId);
        } else {
            // Atualizar localStorage
            localStorage.setItem('carrinho', JSON.stringify(carrinho));
            
            // Atualizar contador no header
            atualizarCarrinho();
            
            // Atualizar display de quantidade
            const cartItem = document.querySelector(`.cart-item[data-product-id="${productId}"]`);
            if (cartItem) {
                const quantityDisplay = cartItem.querySelector('.quantity-display');
                if (quantityDisplay) {
                    quantityDisplay.textContent = carrinho[itemIndex].quantidade;
                }
            }
            
            // Atualizar resumo
            atualizarResumoCarrinho();
        }
    }
}

window.removerDoCarrinho = function(productId) {
    // Encontrar o índice do item
    const itemIndex = carrinho.findIndex(item => item.id === productId);
    
    if (itemIndex !== -1) {
        // Remover o item do array
        carrinho.splice(itemIndex, 1);
        
        // Atualizar localStorage
        localStorage.setItem('carrinho', JSON.stringify(carrinho));
        
        // Atualizar contador no header
        atualizarCarrinho();
        
        // Remover o elemento visual do DOM imediatamente
        const cartItem = document.querySelector(`.cart-item[data-product-id="${productId}"]`);
        if (cartItem) {
            cartItem.remove();
        }
        
        // Atualizar resumo
        atualizarResumoCarrinho();
        
        // Se carrinho ficou vazio, mostrar mensagem
        if (carrinho.length === 0) {
            const emptyCart = document.getElementById('emptyCart');
            const cartSummary = document.getElementById('cartSummary');
            if (emptyCart) emptyCart.style.display = 'block';
            if (cartSummary) cartSummary.style.display = 'none';
        }
    }
}

function atualizarResumoCarrinho() {
    const subtotal = carrinho.reduce((total, item) => total + (item.preco * item.quantidade), 0);
    const shipping = subtotal > 200 ? 0 : 15;
    const total = subtotal + shipping;
    
    if (document.getElementById('subtotal')) {
        document.getElementById('subtotal').textContent = `R$ ${subtotal.toFixed(2)}`;
    }
    if (document.getElementById('shipping')) {
        document.getElementById('shipping').textContent = `R$ ${shipping.toFixed(2)}`;
    }
    if (document.getElementById('total')) {
        document.getElementById('total').textContent = `R$ ${total.toFixed(2)}`;
    }
}

function renderizarSugestoes() {
    const suggestionsGrid = document.getElementById('suggestionsGrid');
    
    if (!suggestionsGrid) return;
    
    const sugestoes = produtos.filter(p => !carrinho.some(item => item.id === p.id)).slice(0, 4);
    
    if (sugestoes.length > 0) {
        suggestionsGrid.innerHTML = sugestoes.map(produto => `
            <div class="product-card">
                <div class="product-img">
                    <img src="${produto.imagem}" alt="${produto.nome}">
                </div>
                <div class="product-info">
                    <h3>${produto.nome}</h3>
                    <p class="product-price">R$ ${produto.preco.toFixed(2)}</p>
                    <button class="add-to-cart" onclick="adicionarAoCarrinho(${JSON.stringify(produto).replace(/"/g, '&quot;')})">
                        Adicionar ao Carrinho
                    </button>
                </div>
            </div>
        `).join('');
    }
}

// Formulário de contato
function inicializarFormularioContato() {
    const contactForm = document.getElementById('contactForm');
    
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            alert('Mensagem enviada com sucesso! Entraremos em contato em breve.');
            this.reset();
        });
    }
}

// Finalizar compra
function inicializarCheckout() {
    const checkoutBtn = document.getElementById('checkoutBtn');
    
    if (checkoutBtn) {
        checkoutBtn.addEventListener('click', function() {
            if (carrinho.length === 0) {
                alert('Seu carrinho está vazio!');
                return;
            }
            
            alert('Compra finalizada com sucesso! Em breve você receberá um e-mail com os detalhes do pedido.');
            
            // Limpar carrinho
            carrinho = [];
            localStorage.removeItem('carrinho');
            atualizarCarrinho();
            renderizarCarrinho();
        });
    }
}

// Tornar a função global
window.adicionarAoCarrinho = adicionarAoCarrinho;

// Inicialização
document.addEventListener('DOMContentLoaded', function() {
    // Carregar carrinho do localStorage
    const carrinhoSalvo = localStorage.getItem('carrinho');
    if (carrinhoSalvo) {
        carrinho = JSON.parse(carrinhoSalvo);
    }
    
    // Atualizar contador do carrinho
    atualizarCarrinho();
    
    // Renderizar produtos na página inicial (destaques)
    if (window.location.pathname.endsWith('index.html') || window.location.pathname === '/') {
        const produtosDestaque = produtos.filter(p => p.destaque);
        renderizarProdutos(produtosDestaque);
    }
    
    // Renderizar todos os produtos na página de produtos
    if (window.location.pathname.includes('produtos.html')) {
        renderizarProdutos(produtos);
        inicializarFiltros();
    }
    
    // Página do carrinho
    if (window.location.pathname.includes('carrinho.html')) {
        renderizarCarrinho();
        renderizarSugestoes();
        inicializarCheckout();
    }
    
    // Página de contato
    if (window.location.pathname.includes('contato.html')) {
        inicializarFormularioContato();
    }
    
    // Smooth scroll para links internos
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            
            const targetId = this.getAttribute('href');
            if(targetId === '#') return;
            
            const targetElement = document.querySelector(targetId);
            if(targetElement) {
                window.scrollTo({
                    top: targetElement.offsetTop - 80,
                    behavior: 'smooth'
                });
                
                if(window.innerWidth <= 768) {
                    nav.classList.remove('active');
                }
            }
        });
    });
    
    // Newsletter form
    const newsletterForm = document.querySelector('.newsletter-form');
    if (newsletterForm) {
        newsletterForm.addEventListener('submit', function(e) {
            e.preventDefault();
            const email = this.querySelector('input[type="email"]').value;
            alert(`Obrigado por se cadastrar! Enviaremos nossas promoções para: ${email}`);
            this.reset();
        });
    }
});