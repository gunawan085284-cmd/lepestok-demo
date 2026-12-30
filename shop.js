'use strict';

const products = [
  { id: 'blush', category: 'bouquets', name: 'Розовое утро', price: 4290, short: 'Садовые розы и розовые ранункулюсы', description: 'Пудровые розы с пышной сердцевиной и ранункулюсы с тонкими лепестками. Лёгкий букет в нежно-розовых тонах подойдёт для благодарности или тёплого поздравления.', note: 'Состав: садовые розы, ранункулюсы и сезонная зелень.', alt: 'Нежно-розовый букет в стеклянной вазе на подоконнике' },
  { id: 'ruby', category: 'bouquets', name: 'Гранатовый вечер', price: 5490, short: 'Малиновые розы и винные георгины', description: 'Насыщенные розы, крупные георгины и глубокие винные оттенки. Собираем букет свободно, чтобы каждый цветок был виден.', note: 'Состав: розы, георгины и сезонная зелень. Бумажная упаковка.', alt: 'Малиновые розы и бордовые георгины в тёмной упаковке' },
  { id: 'ivory', category: 'bouquets', name: 'Белый сад', price: 3690, short: 'Белые тюльпаны и воздушная эустома', description: 'Чистые оттенки слоновой кости и мягкая зелень. Тюльпаны раскрываются постепенно, а веточки эустомы придают букету объём.', note: 'Состав: тюльпаны и белая эустома.', alt: 'Белые цветы в вазе на льняной скатерти' },
  { id: 'apricot', category: 'bouquets', name: 'Абрикосовый свет', price: 3990, short: 'Персиковые розы и коралловые гвоздики', description: 'Тёплый букет с персиковыми и коралловыми оттенками. Кустовые розы дают несколько бутонов на ветке, а гвоздики добавляют фактуру.', note: 'Состав: кустовые розы, гвоздики и сезонная зелень.', alt: 'Персиковый букет на столике в тёплом интерьере' },
  { id: 'strawberries', category: 'sweets', name: 'Клубника в шоколаде', price: 2490, short: '12 ягод в молочном и белом шоколаде', description: 'Свежие ягоды в двух видах шоколада с тонкими полосками глазури. Подаём в подарочной коробке.', note: 'Содержит молоко. Возможны следы орехов.', alt: 'Клубника в шоколаде в открытой бордовой коробке' },
  { id: 'teddy', category: 'toys', name: 'Мишка Персик', price: 1890, short: 'Плюшевый мишка с лентой, 25 см', description: 'Мягкий кремовый мишка с винным бантом. Можно добавить к букету или подарить отдельно.', note: 'Высота 25 см. Текстиль, полиэстер.', alt: 'Кремовый плюшевый мишка в кресле' }
];
const byId = new Map(products.map(product => [product.id, product]));
const grid = document.querySelector('#products');
const detail = document.querySelector('#detail');
const cartDialog = document.querySelector('#cart');
const cartBody = document.querySelector('#cart-body');
const toast = document.querySelector('#toast');
const cart = new Map();
const rubles = new Intl.NumberFormat('ru-RU', { style: 'currency', currency: 'RUB', maximumFractionDigits: 0 });
const deliveryPrice = 390;
const storageKey = 'lepestok-demo-cart';
let toastTimer;
let stage = 'cart';
let delivery = 'courier';
let greeting = '';
let summary = null;

try {
  const saved = JSON.parse(localStorage.getItem(storageKey) || '[]');
  for (const [id, quantity] of saved) {
    if (byId.has(id) && Number.isInteger(quantity) && quantity > 0 && quantity <= 99) cart.set(id, quantity);
  }
} catch {
  // The storefront still works when browser storage is unavailable.
}

function productImage(product, lazy = true) {
  return `<img src="assets/${product.id}.webp" width="620" height="620" alt="${product.alt}" ${lazy ? 'loading="lazy"' : ''}>`;
}

function showCategory(category) {
  document.querySelectorAll('[data-filter]').forEach(button => {
    button.setAttribute('aria-pressed', String(button.dataset.filter === category));
  });
  const selected = products.filter(product => category === 'all' || product.category === category);
  grid.innerHTML = selected.map(product => `
    <article class="product">
      <button class="product-img" type="button" data-details="${product.id}" aria-label="Подробнее о товаре «${product.name}»">${productImage(product)}</button>
      <h3><button type="button" data-details="${product.id}">${product.name}</button></h3>
      <p>${product.short}</p>
      <div class="product-foot">
        <span class="price">${rubles.format(product.price)}</span>
        <button class="add" type="button" data-add="${product.id}" aria-label="Добавить в корзину «${product.name}»">+ В корзину</button>
      </div>
    </article>`).join('');
}

function showDetails(product) {
  document.querySelector('#detail-body').innerHTML = `
    <div class="detail-content">
      ${productImage(product, false)}
      <div class="detail-copy">
        <h2 id="detail-title">${product.name}</h2>
        <p>${product.description}</p>
        <p class="note">${product.note}</p>
        <div class="detail-buy"><span class="price">${rubles.format(product.price)}</span><button class="button" type="button" data-add="${product.id}">В корзину</button></div>
      </div>
    </div>`;
  detail.showModal();
}

function syncCount() {
  const total = [...cart.values()].reduce((sum, quantity) => sum + quantity, 0);
  document.querySelector('#cart-count').textContent = total;
  document.querySelector('#open-cart').setAttribute('aria-label', `Открыть корзину, товаров: ${total}`);
}

function setQuantity(id, quantity) {
  if (!byId.has(id)) return;
  if (quantity <= 0) cart.delete(id);
  else cart.set(id, Math.min(99, quantity));
  syncCount();
  try {
    localStorage.setItem(storageKey, JSON.stringify([...cart]));
  } catch {
    // The current selection stays available in memory.
  }
}

function announce(message, container = document.body) {
  if (toast.parentElement !== container) container.append(toast);
  toast.textContent = message;
  toast.classList.add('visible');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove('visible'), 1900);
}

function subtotal() {
  return [...cart].reduce((sum, [id, quantity]) => sum + byId.get(id).price * quantity, 0);
}

function checkoutTotal() {
  return subtotal() + (delivery === 'courier' ? deliveryPrice : 0);
}

function renderCart() {
  if (stage === 'done') {
    cartBody.innerHTML = `<div class="confirmation">
      <h3>Демо-заказ собран</h3>
      <p>Способ получения: ${summary.delivery === 'courier' ? 'доставка' : 'самовывоз'}.</p>
      <ul>${summary.items.map(([id, quantity]) => `<li>${byId.get(id).name} × ${quantity}</li>`).join('')}</ul>
      <p class="price">Итого ${rubles.format(summary.total)}</p>
      <p class="cart-note">Заказ создан только для презентации. Оплата не списывается.</p>
      <button type="button" class="button" data-close>Вернуться к каталогу</button>
    </div>`;
    if (summary.greeting) {
      const note = document.createElement('p');
      note.textContent = `Открытка: ${summary.greeting}`;
      cartBody.querySelector('ul').after(note);
    }
    return;
  }
  if (!cart.size) {
    cartBody.innerHTML = '<div class="confirmation"><p>Корзина пока пуста.</p><button class="button" type="button" data-close>К каталогу</button></div>';
    return;
  }
  if (stage === 'checkout') {
    cartBody.innerHTML = `<form class="form" id="checkout-form">
      <label>Как получить заказ<select id="delivery-method" name="delivery">
        <option value="courier">Доставка · ${rubles.format(deliveryPrice)}</option><option value="pickup">Самовывоз · бесплатно</option>
      </select></label>
      <label>Текст открытки<textarea name="greeting" rows="3" maxlength="180" placeholder="Например, «Обнимаю!»"></textarea></label>
      <div class="cart-total"><span>Итого</span><span id="checkout-total">${rubles.format(checkoutTotal())}</span></div>
      <p class="cart-note">Демонстрационное оформление без оплаты.</p>
      <button class="button" type="submit">Подтвердить демо-заказ</button>
      <button class="add" type="button" id="back-to-cart">← Назад в корзину</button>
    </form>`;
    document.querySelector('#delivery-method').value = delivery;
    cartBody.querySelector('textarea').value = greeting;
    return;
  }
  const lines = [...cart].map(([id, quantity]) => {
    const product = byId.get(id);
    return `<div class="cart-line">
      ${productImage(product, false)}
      <div><h3>${product.name}</h3>
        <div class="qty">
          <button type="button" data-change="-1" data-id="${id}" aria-label="Уменьшить количество «${product.name}»">−</button>
          <span>${quantity}</span>
          <button type="button" data-change="1" data-id="${id}" aria-label="Увеличить количество «${product.name}»">+</button>
        </div>
      </div>
      <span class="price">${rubles.format(product.price * quantity)}</span>
    </div>`;
  });
  cartBody.innerHTML = `${lines.join('')}
    <div class="cart-total"><span>Стоимость товаров</span><span>${rubles.format(subtotal())}</span></div>
    <button class="button" type="button" id="checkout">Оформить заказ</button>`;
}

document.addEventListener('click', event => {
  const control = event.target.closest('button, a');
  if (!control) return;
  if (control.dataset.filter) showCategory(control.dataset.filter);
  if (control.dataset.show) showCategory(control.dataset.show);
  if (control.dataset.details) showDetails(byId.get(control.dataset.details));
  if (control.dataset.add) {
    const id = control.dataset.add;
    setQuantity(id, (cart.get(id) || 0) + 1);
    announce(cart.get(id) === 99 ? 'В корзине максимум 99 единиц товара' : 'Добавлено в корзину', detail.open ? detail : document.body);
  }
  if (control.hasAttribute('data-close')) control.closest('dialog').close();
  if (control.id === 'open-cart') {
    stage = 'cart';
    renderCart();
    cartDialog.showModal();
  }
  if (control.dataset.change) {
    const id = control.dataset.id;
    setQuantity(id, (cart.get(id) || 0) + Number(control.dataset.change));
    renderCart();
    const next = cartBody.querySelector(`[data-id="${id}"][data-change="${control.dataset.change}"]`);
    (next || cartBody.querySelector('button'))?.focus();
  }
  if (control.id === 'checkout' || control.id === 'back-to-cart') {
    stage = control.id === 'checkout' ? 'checkout' : 'cart';
    renderCart();
    cartBody.querySelector('select, button')?.focus();
  }
});

cartBody.addEventListener('input', event => {
  if (event.target.name === 'greeting') greeting = event.target.value;
  if (event.target.name === 'delivery') {
    delivery = event.target.value;
    document.querySelector('#checkout-total').textContent = rubles.format(checkoutTotal());
  }
});

cartBody.addEventListener('submit', event => {
  if (event.target.id !== 'checkout-form' || !cart.size) return;
  event.preventDefault();
  summary = { items: [...cart], total: checkoutTotal(), delivery, greeting: greeting.trim() };
  for (const id of [...cart.keys()]) setQuantity(id, 0);
  greeting = '';
  stage = 'done';
  renderCart();
  cartBody.querySelector('button').focus();
});

for (const modal of [detail, cartDialog]) {
  modal.addEventListener('click', event => {
    if (event.target !== modal) return;
    const rect = modal.getBoundingClientRect();
    if (event.clientX < rect.left || event.clientX > rect.right || event.clientY < rect.top || event.clientY > rect.bottom) modal.close();
  });
}

showCategory('bouquets');
syncCount();
