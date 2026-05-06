// Catálogo de produtos com imagens reais
const produtos = [
  {
    id: 1,
    nome: "Vestido Floral Verão",
    categoria: "feminino",
    preco: 149.90,
    imagem: "https://images.unsplash.com/photo-1612336307429-8a898d10e223?w=400&h=500&fit=crop"
  },
  {
    id: 2,
    nome: "Camisa Polo Premium",
    categoria: "masculino",
    preco: 89.90,
    imagem: "https://images.unsplash.com/photo-1596755094514-f87e34085b2c?w=400&h=500&fit=crop"
  },
  {
    id: 3,
    nome: "Jaqueta Jeans Moderna",
    categoria: "feminino",
    preco: 199.90,
    imagem: "https://images.unsplash.com/photo-1541099649105-f69ad21f3246?w=400&h=500&fit=crop"
  },
  {
    id: 4,
    nome: "Tênis Casual Runner",
    categoria: "esportivo",
    preco: 259.90,
    imagem: "https://images.unsplash.com/photo-1549298916-b41d501d3772?w=400&h=500&fit=crop"
  },
  {
    id: 5,
    nome: "Bolsa de Couro",
    categoria: "acessorios",
    preco: 179.90,
    imagem: "https://images.unsplash.com/photo-1584917865442-de89df76afd3?w=400&h=500&fit=crop"
  },
  {
    id: 6,
    nome: "Relógio Esportivo",
    categoria: "acessorios",
    preco: 329.90,
    imagem: "https://images.unsplash.com/photo-1524805444758-089113d48a6d?w=400&h=500&fit=crop"
  },
  {

    id: 8,
    nome: "Calça Jeans Skinny",
    categoria: "feminino",
    preco: 159.90,
    imagem: "https://images.unsplash.com/photo-1541099649105-f69ad21f3246?w=400&h=500&fit=crop"
  },
  {
    id: 9,
    nome: "Blusa de Tricô",
    categoria: "feminino",
    preco: 119.90,
    imagem: "https://images.unsplash.com/photo-1434389677669-e08b4cac3105?w=400&h=500&fit=crop"
  },
  {
    id: 10,
    nome: "Mochila Executiva",
    categoria: "acessorios",
    preco: 99.90,
    imagem: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=400&h=500&fit=crop"
  }
];

let carrinho = [];
let filtroAtivo = "all";

// Carregar carrinho do localStorage
function carregarCarrinhoSalvo() {
  const salvo = localStorage.getItem("stylepwa_carrinho");
  if (salvo) {
    carrinho = JSON.parse(salvo);
    atualizarInterfaceCarrinho();
  }
}

function salvarCarrinho() {
  localStorage.setItem("stylepwa_carrinho", JSON.stringify(carrinho));
  atualizarInterfaceCarrinho();
}

function atualizarInterfaceCarrinho() {
  const quantidadeTotal = carrinho.reduce((total, item) => total + item.quantidade, 0);
  document.getElementById("cart-count").innerText = quantidadeTotal;
  
  const totalValor = carrinho.reduce((total, item) => total + (item.preco * item.quantidade), 0);
  document.getElementById("cart-total-value").innerText = `R$ ${totalValor.toFixed(2)}`;
  
  renderizarListaCarrinho();
}

function renderizarListaCarrinho() {
  const container = document.getElementById("cart-items-list");
  if (!container) return;
  
  if (carrinho.length === 0) {
    container.innerHTML = '<div style="text-align:center;padding:2rem;">🛒 Seu carrinho está vazio</div>';
    return;
  }
  
  container.innerHTML = carrinho.map(item => `
    <div class="cart-item">
      <div class="cart-item-info">
        <div class="cart-item-name">${item.nome}</div>
        <div class="cart-item-price">R$ ${item.preco.toFixed(2)}</div>
      </div>
      <div class="cart-item-actions">
        <button onclick="alterarQuantidade(${item.id}, -1)">-</button>
        <span style="min-width: 30px; text-align: center;">${item.quantidade}</span>
        <button onclick="alterarQuantidade(${item.id}, 1)">+</button>
        <button onclick="removerItemCompleto(${item.id})" style="background:#ff7675;">🗑️</button>
      </div>
    </div>
  `).join('');
}

function alterarQuantidade(id, delta) {
  const index = carrinho.findIndex(item => item.id === id);
  if (index !== -1) {
    const novoQtd = carrinho[index].quantidade + delta;
    if (novoQtd <= 0) {
      carrinho.splice(index, 1);
    } else {
      carrinho[index].quantidade = novoQtd;
    }
    salvarCarrinho();
    renderizarProdutos(); // Re-render para atualizar botões
  }
}

function removerItemCompleto(id) {
  carrinho = carrinho.filter(item => item.id !== id);
  salvarCarrinho();
  renderizarProdutos();
}

function adicionarAoCarrinho(produto) {
  const existente = carrinho.find(item => item.id === produto.id);
  if (existente) {
    existente.quantidade++;
  } else {
    carrinho.push({ ...produto, quantidade: 1 });
  }
  salvarCarrinho();
  renderizarProdutos();
  
  // Feedback visual
  const btn = event.target;
  const textoOriginal = btn.innerText;
  btn.innerText = "✓ Adicionado!";
  setTimeout(() => btn.innerText = textoOriginal, 1000);
}

function renderizarProdutos() {
  const grid = document.getElementById("produtos-grid");
  const produtosFiltrados = filtroAtivo === "all" 
    ? produtos 
    : produtos.filter(p => p.categoria === filtroAtivo);
  
  grid.innerHTML = produtosFiltrados.map(produto => {
    const noCarrinho = carrinho.find(item => item.id === produto.id);
    const quantidade = noCarrinho ? noCarrinho.quantidade : 0;
    
    return `
      <div class="produto-card">
        <img class="produto-imagem" src="${produto.imagem}" alt="${produto.nome}" loading="lazy">
        <div class="produto-info">
          <div class="produto-categoria">${produto.categoria.toUpperCase()}</div>
          <div class="produto-nome">${produto.nome}</div>
          <div class="produto-preco">R$ ${produto.preco.toFixed(2)}</div>
          ${quantidade > 0 ? `<small style="color:#00b894;">📦 ${quantidade} no carrinho</small><br>` : ''}
          <button class="btn-add" onclick="adicionarAoCarrinho(${JSON.stringify(produto).replace(/"/g, '&quot;')})">
            ${quantidade > 0 ? '➕ Adicionar mais' : '🛒 Adicionar ao Carrinho'}
          </button>
        </div>
      </div>
    `;
  }).join('');
}

// Modal functions
function abrirModal() {
  const modal = document.getElementById("cart-modal");
  modal.style.display = "flex";
}

function fecharModal() {
  const modal = document.getElementById("cart-modal");
  modal.style.display = "none";
}

function finalizarCompra() {
  if (carrinho.length === 0) {
    alert("Seu carrinho está vazio!");
    return;
  }
  
  const total = carrinho.reduce((sum, item) => sum + (item.preco * item.quantidade), 0);
  alert(`🎉 Pedido finalizado com sucesso!\n\nTotal: R$ ${total.toFixed(2)}\n\nObrigado por comprar na StylePWA!`);
  
  carrinho = [];
  salvarCarrinho();
  renderizarProdutos();
  fecharModal();
}

// Event listeners
function configurarEventos() {
  document.getElementById("cart-icon").addEventListener("click", abrirModal);
  document.querySelector(".close-modal").addEventListener("click", fecharModal);
  document.getElementById("finalizar-compra").addEventListener("click", finalizarCompra);
  
  // Fechar modal clicando fora
  window.addEventListener("click", (e) => {
    const modal = document.getElementById("cart-modal");
    if (e.target === modal) fecharModal();
  });
  
  // Filtros
  document.querySelectorAll(".cat-btn").forEach(btn => {
    btn.addEventListener("click", () => {
      document.querySelectorAll(".cat-btn").forEach(b => b.classList.remove("active"));
      btn.classList.add("active");
      filtroAtivo = btn.getAttribute("data-cat");
      renderizarProdutos();
    });
  });
}

// Inicializar
carregarCarrinhoSalvo();
renderizarProdutos();
configurarEventos();