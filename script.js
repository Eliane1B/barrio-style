// Dados dos produtos
const products = [
  { id: 1, name: "Camisa Xadrez Flanela Oversize", price: 189.90, icon: "👔" },
  { id: 2, name: "Calça Khaki Baggy Fit", price: 249.90, icon: "👖" },
  { id: 3, name: "Regata Branca Ribbed Heavy", price: 69.90, icon: "🎽" },
  { id: 4, name: "Bandana Clássica Estampada", price: 39.90, icon: "🧣" },
  { id: 5, name: "Boné Aba Reta Barrio", price: 119.90, icon: "🧢" },
  { id: 6, name: "Jaqueta Couro Padded Black", price: 399.90, icon: "🧥" }
];

let cartCount = 0;

// Renderiza os produtos na página
function renderProducts() {
  const grid = document.getElementById("product-grid");
  grid.innerHTML = "";

  products.forEach(product => {
    const card = document.createElement("div");
    card.className = "card";
    card.innerHTML = `
      <div class="card-img">${product.icon}</div>
      <div class="card-info">
        <h3 class="card-title">${product.name}</h3>
        <p class="card-price">R$ ${product.price.toFixed(2).replace('.', ',')}</p>
      </div>
      <button class="buy-btn" onclick="addToCart()">Adicionar ao Carrinho</button>
    `;
    grid.appendChild(card);
  });
}

// Adiciona itens ao carrinho e exibe notificação
function addToCart() {
  cartCount++;
  document.getElementById("cart-count").innerText = cartCount;

  const toast = document.getElementById("toast");
  toast.style.display = "block";
  setTimeout(() => {
    toast.style.display = "none";
  }, 2000);
}

// Exibe mensagem com o total do carrinho
function openCart() {
  alert(`Você tem ${cartCount} item(ns) no seu carrinho.`);
}

// Inicializa a renderização ao carregar o script
renderProducts();