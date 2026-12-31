'use strict';


const products = [
  { id: 'blush', category: 'bouquets', name: 'Розовое утро', price: 4290, short: 'Садовые розы и розовые ранункулюсы', description: 'Пудровые розы с пышной сердцевиной и ранункулюсы с тонкими лепестками. Лёгкий букет в нежно-розовых тонах подойдёт для благодарности или тёплого поздравления.', note: 'Состав: садовые розы, ранункулюсы и сезонная зелень.', alt: 'Нежно-розовый букет в стеклянной вазе на подоконнике' },
  { id: 'ruby', category: 'bouquets', name: 'Гранатовый вечер', price: 5490, short: 'Малиновые розы и винные георгины', description: 'Насыщенные розы, крупные георгины и глубокие винные оттенки. Собираем букет свободно, чтобы каждый цветок был виден.', note: 'Состав: розы, георгины и сезонная зелень. Бумажная упаковка.', alt: 'Малиновые розы и бордовые георгины в тёмной упаковке' },
  { id: 'ivory', category: 'bouquets', name: 'Белый сад', price: 3690, short: 'Белые тюльпаны и воздушная эустома', description: 'Чистые оттенки слоновой кости и мягкая зелень. Тюльпаны раскрываются постепенно, а веточки эустомы придают букету объём.', note: 'Состав: тюльпаны и белая эустома.', alt: 'Белые цветы в вазе на льняной скатерти' },
  { id: 'apricot', category: 'bouquets', name: 'Абрикосовый свет', price: 3990, short: 'Персиковые розы и коралловые гвоздики', description: 'Тёплый букет с персиковыми и коралловыми оттенками. Кустовые розы дают несколько бутонов на ветке, а гвоздики добавляют фактуру.', note: 'Состав: кустовые розы, гвоздики и сезонная зелень.', alt: 'Персиковый букет на столике в тёплом интерьере' },
  { id: 'strawberries', category: 'sweets', name: 'Клубника в шоколаде', price: 2490, short: '12 ягод в молочном и белом шоколаде', description: 'Свежие ягоды в двух видах шоколада с тонкими полосками глазури. Подаём в подарочной коробке.', note: 'Содержит молоко. Возможны следы орехов.', alt: 'Клубника в шоколаде в открытой бордовой коробке' },
  { id: 'teddy', category: 'toys', name: 'Мишка Персик', price: 1890, short: 'Плюшевый мишка с лентой, 25 см', description: 'Мягкий кремовый мишка с винным бантом. Можно добавить к букету или подарить отдельно.', note: 'Высота 25 см. Текстиль, полиэстер.', alt: 'Кремовый плюшевый мишка в кресле' }
];
const collections = {
  blush: [['Письмо на рассвете', '5 роз и 3 ранункулюса', 2890], ['Розовый шёпот', '7 роз и 3 ранункулюса', 3490], ['Нежный вторник', '7 роз, 5 ранункулюсов и эвкалипт', 4090], ['Сад в облаках', '9 роз и 5 ранункулюсов', 4790], ['Чайная роза', '9 роз, 7 ранункулюсов и маттиола', 5490], ['Пионовый свет', '11 пионовидных роз и 5 ранункулюсов', 6190], ['Пастельное небо', '13 роз и 7 ранункулюсов', 7390], ['Розовое утро Гранд', '17 роз, 9 ранункулюсов и эвкалипт', 9290]],
  ruby: [['Вишнёвый акцент', '5 малиновых роз и 3 георгина', 3290], ['Красный бархат', '7 роз и 3 георгина', 3890], ['Бургундия', '7 роз, 5 георгинов и веточки рускуса', 4590], ['Спелый гранат', '9 роз и 5 георгинов', 5190], ['Винная соната', '11 роз, 5 георгинов и ягоды гиперикума', 6190], ['Сумерки в саду', '13 роз и 7 георгинов', 7390], ['Бордо в полночь', '15 роз, 7 георгинов и эвкалипт', 8490], ['Гранатовый вечер Гранд', '19 роз и 9 георгинов', 10490]],
  ivory: [['Первый снег', '7 белых тюльпанов', 2190], ['Светлая пауза', '9 тюльпанов и 2 ветки эустомы', 2890], ['Лён и молоко', '11 тюльпанов и 3 ветки эустомы', 3390], ['Жемчужный час', '13 тюльпанов и 3 ветки эустомы', 4090], ['Утро у окна', '15 тюльпанов, 5 веток эустомы и зелень', 4890], ['Белая сирень', '15 тюльпанов, 5 веток эустомы и сирень', 5490], ['Облако над садом', '19 тюльпанов и 7 веток эустомы', 6390], ['Белый сад Гранд', '25 тюльпанов и 9 веток эустомы', 8190]],
  apricot: [['Тёплый луч', '3 ветки кустовой розы и 5 гвоздик', 2490], ['Коралловое утро', '5 веток кустовой розы и 5 гвоздик', 3090], ['Персиковый чай', '5 веток кустовой розы и 7 гвоздик', 3590], ['Летнее письмо', '7 веток кустовой розы, 7 гвоздик и зелень', 4490], ['Медовый свет', '9 веток кустовой розы и 7 гвоздик', 5190], ['Коралловый закат', '9 веток кустовой розы, 9 гвоздик и эвкалипт', 5890], ['Тёплый август', '11 веток кустовой розы и 11 гвоздик', 6790], ['Абрикосовый свет Гранд', '15 веток кустовой розы, 13 гвоздик и зелень', 8690]],
  strawberries: [['Шесть поцелуев', '6 ягод в молочном шоколаде', 1390], ['Белые облака', '6 ягод в белом шоколаде', 1390], ['Два шоколада', '8 ягод в белом и молочном шоколаде', 1690], ['Клубника и какао', '9 ягод в тёмном шоколаде', 1890], ['Кокосовый снег', '9 ягод в белом шоколаде с кокосом', 1990], ['Ягодный вечер', '12 ягод в тёмном шоколаде', 2490], ['Молочный дуэт', '14 ягод в молочном и карамельном шоколаде', 2890], ['Клубничное ассорти', '16 ягод в трёх видах шоколада', 3290], ['Шоколадный праздник', '20 ягод в трёх видах шоколада', 4090], ['Коробка для двоих', '24 ягоды в молочном и белом шоколаде', 4790], ['Большая ягодная коробка', '30 ягод в трёх видах шоколада', 5990]],
  teddy: [['Карманный Персик', 'Кремовый мишка с винным бантом, 12 см', 890], ['Мишка с запиской', 'Кремовый мишка, 15 см, с пустой мини-открыткой', 1190], ['Персик для объятий', 'Кремовый мишка с винной лентой, 20 см', 1490], ['Мишка в подарочном мешочке', 'Кремовый мишка, 20 см, в хлопковом мешочке', 1790], ['Тёплый привет', 'Кремовый мишка, 25 см, с подарочной коробкой', 2190], ['Персик с пледом', 'Кремовый мишка, 25 см, с мини-пледом', 2590], ['Мягкий дуэт', 'Комплект из двух кремовых мишек, 15 и 20 см', 2890], ['Мишка для больших объятий', 'Кремовый мишка с винной лентой, 35 см', 3290], ['Семья Персиков', 'Три кремовых мишки, 12, 15 и 25 см', 3990], ['Большой Персик', 'Кремовый мишка с винным бантом, 45 см', 4290], ['Персик Гранд', 'Кремовый мишка с винной лентой, 60 см', 5690]]
};

for (const base of [...products]) {
  collections[base.id].forEach(([name, short, price], index) => {
    products.push({
      id: `${base.id}-${index + 1}`,
      category: base.category,
      name,
      price,
      short,
      description: short + '.',
      note: base.category === 'sweets' ? 'Содержит молоко. Возможны следы орехов.' : '',
      alt: `${name} — ${short}`
    });
  });
}
const byId = new Map(products.map(product => [product.id, product]));
const occasions = {
  birthday: { title: 'День рождения', picks: ['apricot', 'blush-6', 'ruby-8', 'strawberries-6'] },
  romance: { title: 'С любовью', picks: ['ruby', 'blush', 'ruby-6', 'strawberries'] },
  thanks: { title: 'В знак благодарности', picks: ['ivory', 'apricot-2', 'ivory-5', 'strawberries-2'] }
};
const grid = document.querySelector('#products');
const budget = document.querySelector('#budget');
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
let checkoutStep = 1;
let delivery = 'courier';
const account = document.querySelector('#account');
const accountBody = document.querySelector('#account-body');
const search = document.querySelector('#search');
const sort = document.querySelector('#sort');
const draft = {};
const favorites = new Set(read('favorites', []));
let profile = read('profile', {});
let orders = read('orders', []);
let category = 'bouquets';
let visibleProducts = 12;
const more = document.querySelector('#catalog-more');
const catalogCount = document.querySelector('#catalog-count');

function read(key, fallback) {
  try {
    return JSON.parse(localStorage.getItem('lepestok-demo-' + key)) ?? fallback;
  } catch {
    return fallback;
  }
}

function save(key, value) {
  try {
    localStorage.setItem('lepestok-demo-' + key, JSON.stringify(value));
  } catch {
    announce('Не удалось сохранить изменения', document.querySelector('dialog[open]') || document.body);
  }
}

function escapeText(value) {
  const node = document.createElement('span');
  node.textContent = value ?? '';
  return node.innerHTML.replaceAll('"', '&quot;');
}

function favoriteButton(id) {
  const selected = favorites.has(id);
  return `<button class="favorite" type="button" data-favorite="${id}" aria-pressed="${selected}" aria-label="Избранное: ${byId.get(id).name}">${selected ? '♥' : '♡'}</button>`;
}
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

function showCategory(nextCategory = category, limit = 12, append = false) {
  visibleProducts = limit;
  category = nextCategory;
  document.querySelectorAll('[data-filter]').forEach(button => {
    button.setAttribute('aria-pressed', String(button.dataset.filter === category));
  });
  const occasion = Object.hasOwn(occasions, category) ? occasions[category] : null;
  document.querySelector('#catalog-title').textContent = occasion?.title ?? 'Каталог';
  const query = search.value.trim().toLocaleLowerCase('ru');
  const ceiling = Number(budget.value) || Infinity;
  const pool = occasion ? occasion.picks.map(id => byId.get(id)) : products;
  const selected = pool.filter(product => {
    const matchesCategory = occasion || (category === 'saved' ? favorites.has(product.id) : category === 'all' || product.category === category);
    return matchesCategory && product.price <= ceiling && `${product.name} ${product.short} ${product.note}`.toLocaleLowerCase('ru').includes(query);
  });
  if (sort.value) selected.sort((a, b) => (a.price - b.price) * (sort.value === 'asc' ? 1 : -1));
  more.hidden = selected.length <= limit;
  catalogCount.textContent = `Показано ${Math.min(limit, selected.length)} из ${selected.length} товаров`;
  const cards = selected.slice(append ? grid.children.length : 0, limit).map(product => `
    <article class="product">
      ${favoriteButton(product.id)}
      <button class="product-img" type="button" data-details="${product.id}" aria-label="Подробнее о товаре «${product.name}»">${productImage(product)}</button>
      <h3><button type="button" data-details="${product.id}">${product.name}</button></h3>
      <p>${product.short}</p>
      ${reviewScore(product.id)}
      <div class="product-foot">
        <span class="price">${rubles.format(product.price)}</span>
        <button class="add" type="button" data-add="${product.id}" aria-label="Добавить в корзину «${product.name}»">+ В корзину</button>
      </div>
    </article>`).join('');
  if (append) grid.insertAdjacentHTML('beforeend', cards);
  else grid.innerHTML = cards || `<div class="catalog-empty"><p>${category === 'saved' && !favorites.size ? 'Здесь будут ваши любимые товары.' : 'Товары не найдены.'}</p><button class="add" type="button" data-reset-catalog>Показать весь каталог</button></div>`;
}

function showDetails(product) {
  const family = product.id.replace(/-\d+$/, '');
  const related = products.filter(item => item.id !== product.id && item.id.replace(/-\d+$/, '') === family)
    .sort((a, b) => Math.abs(a.price - product.price) - Math.abs(b.price - product.price))
    .slice(0, 3);
  document.querySelector('#detail-body').innerHTML = `
    <div class="detail-content">
      ${productImage(product, false)}
      <div class="detail-copy">
        <h2 id="detail-title">${product.name}</h2>
        <p>${product.description}</p>
        ${product.note ? `<p class="note">${product.note}</p>` : ''}
        ${productReviews(product.id)}
        <section class="related" aria-label="В той же коллекции">
          <h3>В той же коллекции</h3>
          <div class="related-grid">${related.map(item => `<button type="button" data-details="${item.id}">${productImage(item)}<span>${item.name}</span><small>${rubles.format(item.price)}</small></button>`).join('')}</div>
        </section>
      </div>
    </div>`;
  document.querySelector('#detail-actions').innerHTML = `
    ${favoriteButton(product.id)}
    <div class="detail-price"><span class="price">${rubles.format(product.price)}</span><small data-detail-quantity></small></div>
    <button class="button" type="button" data-add="${product.id}">В корзину</button>`;
  syncDetailQuantity();
  if (!detail.open) detail.showModal();
  else detail.querySelector('[data-close]').focus({ preventScroll: true });
  detail.scrollTop = 0;
}

function syncDetailQuantity() {
  const label = detail.querySelector('[data-detail-quantity]');
  const id = detail.querySelector('#detail-actions [data-add]')?.dataset.add;
  if (label && id) label.textContent = cart.has(id) ? `В корзине: ${cart.get(id)}` : '';
}

function syncCount() {
  syncDetailQuantity();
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

const cashbackRate = 5;
const redemptionRate = 20;

function bonusBalance() {
  return orders.reduce((balance, order) => balance - (order.spent || 0) +
    (order.progress === 3 ? order.earned || 0 : 0), 0);
}

function availableRedemption() {
  return Math.min(bonusBalance(), Math.floor(subtotal() * redemptionRate / 100));
}

function trackingSteps(order) {
  return order.delivery === 'pickup'
    ? ['Принят', 'Собираем', 'Готов к выдаче', 'Получен']
    : ['Принят', 'Собираем', 'У курьера', 'Доставлен'];
}

function ratingData(id) {
  return orders.map(order => order.review).filter(review => review?.product === id);
}

function reviewScore(id) {
  const reviews = ratingData(id);
  if (!reviews.length) return '';
  const average = reviews.reduce((sum, review) => sum + review.rating, 0) / reviews.length;
  return `<span class="rating">★ ${average.toLocaleString('ru', { maximumFractionDigits: 1 })} · оценок: ${reviews.length}</span>`;
}

function productReviews(id) {
  const reviews = ratingData(id);
  if (!reviews.length) return '';
  return `<section class="product-reviews" aria-label="Демо-отзывы">
    <strong>Демо-отзывы ${reviewScore(id)}</strong>
    ${reviews.map(review => `<blockquote><b>${review.rating}/5</b> · ${escapeText(review.text)}</blockquote>`).join('')}
  </section>`;
}

function servicePanel(order) {
  const progress = order.progress || 0;
  const steps = trackingSteps(order);
  const messages = order.messages || [];
  const review = order.review;
  const preview = progress >= 1 ? order.items
    .map(([id]) => byId.get(id))
    .filter(Boolean) : [];
  return `<div class="order-services">
    <section>
      <h3>Отслеживание</h3>
      <ol class="timeline" aria-label="Статусы демо-заказа">${steps.map((step, index) =>
        `<li data-reached="${index <= progress}" ${index === progress ? 'aria-current="step"' : ''}>${step}</li>`).join('')}</ol>
      ${progress < 3 ? `<button class="add" type="button" data-advance="${order.id}" data-step="${progress}">Демо · ${steps[progress + 1]}</button>` : ''}
    </section>
    ${preview.length ? `<details class="order-preview">
      <summary>Фото позиций заказа</summary>
      <p class="cart-note">Демо · фото из каталога</p>
      <div class="order-preview-grid">${preview.map(product => `<figure>${productImage(product)}<figcaption>${product.name}</figcaption></figure>`).join('')}</div>
    </details>` : ''}
    <details class="order-chat">
      <summary>Чат со студией <small>Демо · автоматические ответы</small></summary>
      <div class="messages" role="log" aria-label="Переписка">
        <p><strong>Лепесток</strong><br>Здравствуйте! Чем помочь с вашим заказом?</p>
        ${messages.map(message => `<p class="${message.shop ? '' : 'my-message'}"><strong>${message.shop ? 'Лепесток · автоответ' : 'Вы'}</strong><br>${escapeText(message.text)}</p>`).join('')}
      </div>
      <form class="form" data-chat="${order.id}">
        <label>Сообщение<textarea name="message" rows="2" required maxlength="500"></textarea></label>
        <button class="add" type="submit">Отправить</button>
      </form>
    </details>
    ${progress === 3 ? `<section>
      <h3>Отзыв</h3>
      ${review ? `<p>★ ${review.rating}/5 · ${escapeText(review.text)}</p>` : `
        <form class="form" data-review="${order.id}">
          <label>Товар<select name="product" required>${order.items.filter(([id]) => byId.has(id)).map(([id]) =>
            `<option value="${id}">${byId.get(id).name}</option>`).join('')}</select></label>
          <label>Оценка<select name="rating" required><option value="">Выберите оценку</option><option>5</option><option>4</option><option>3</option><option>2</option><option>1</option></select></label>
          <label>Ваш отзыв<textarea name="text" rows="2" required maxlength="500"></textarea></label>
          <button class="add" type="submit">Оставить отзыв</button>
        </form>`}
    </section>` : ''}
  </div>`;
}

function findOrder(id) {
  return orders.find(order => String(order.id) === id);
}

function withCurrentOrders(action) {
  function run() {
    orders = read('orders', orders);
    action();
  }
  if (navigator.locks) return navigator.locks.request('lepestok-demo-orders', run);
  run();
}

function refreshOrder(order, focus) {
  save('orders', orders);
  const oldCard = accountBody.querySelector(`[data-order="${order.id}"]`);
  if (!oldCard) return;
  const chatOpen = oldCard.querySelector('.order-chat').open;
  const previewOpen = oldCard.querySelector('.order-preview')?.open ?? false;
  const draftMessage = oldCard.querySelector('[name=message]').value;
  oldCard.outerHTML = renderOrder(order, true);
  const card = accountBody.querySelector(`[data-order="${order.id}"]`);
  card.querySelector('.order-chat').open = chatOpen || focus === 'chat';
  const preview = card.querySelector('.order-preview');
  if (preview) preview.open = previewOpen;
  if (focus !== 'chat') card.querySelector('[name=message]').value = draftMessage;
  if (focus === 'chat') {
    const messages = card.querySelector('.messages');
    messages.scrollTop = messages.scrollHeight;
    card.querySelector('textarea').focus();
  } else {
    (card.querySelector('[data-advance]') || card.querySelector('summary')).focus();
  }
}

function checkoutTotal() {
  return subtotal() - (draft.useBonuses ? availableRedemption() : 0) + (delivery === 'courier' ? deliveryPrice : 0);
}

function renderCart() {
  if (stage === 'done') {
    cartBody.innerHTML = `<div class="confirmation">
      <h3>Демо-заказ № ${summary.id}</h3>
      <p>${escapeText(summary.date)} · ${escapeText(summary.slot)}</p>
      <p>Способ получения: ${summary.delivery === 'courier' ? 'доставка' : 'самовывоз'}.</p>
      <ul>${summary.items.map(([id, quantity]) => `<li>${byId.get(id).name} × ${quantity}</li>`).join('')}</ul>
      <p class="price">Итого ${rubles.format(summary.total)}</p>
      ${summary.spent ? `<p>Списано бонусов: ${summary.spent}</p>` : ''}
      ${summary.earned ? `<p>После получения: +${summary.earned} бонусов</p>` : ''}
      <p class="cart-note">Заказ создан только для презентации. Оплата не списывается.</p>
      <button type="button" class="button" data-orders>Перейти к заказам</button>
    </div>`;
    if (summary.greeting) {
      const note = document.createElement('p');
      note.textContent = `Открытка: ${summary.greeting}`;
      cartBody.querySelector('ul').after(note);
    }
    return;
  }
  if (!cart.size) {
    cartBody.innerHTML = '<div class="confirmation"><p>Корзина пока пуста.</p><button class="button" type="button" data-cart-catalog>К каталогу</button></div>';
    return;
  }
  if (stage === 'checkout') {
    cartBody.innerHTML = `<form class="form checkout-form" id="checkout-form" novalidate>
      <ol class="checkout-progress" aria-label="Шаги оформления">
        <li data-progress="1"><span>1</span> Получение</li>
        <li data-progress="2"><span>2</span> Контакты</li>
      </ol>
      <section class="checkout-step" data-checkout-step="1">
        <h3 tabindex="-1">Когда вручить подарок?</h3>
        <label>Способ получения<select id="delivery-method" name="delivery">
          <option value="courier">Доставка · ${rubles.format(deliveryPrice)}</option><option value="pickup">Самовывоз · бесплатно</option>
        </select></label>
        <fieldset><legend>Дата и время</legend>
          <label>Дата<input name="date" type="date" required></label>
          <label>Интервал<select name="slot" required><option value="">Выберите время</option><option>10:00–13:00</option><option>13:00–16:00</option><option>16:00–19:00</option><option>19:00–21:00</option></select></label>
        </fieldset>
      </section>
      <section class="checkout-step" data-checkout-step="2">
        <h3 tabindex="-1">Контакты и подтверждение</h3>
        <p class="checkout-recap" id="checkout-recap"></p>
        <fieldset><legend>Ваши контакты</legend>
          <label>Имя<input name="customer" required maxlength="80" autocomplete="name"></label>
          <label>Телефон<input name="phone" type="tel" required pattern="(?=(?:[^0-9]*[0-9]){7})[+0-9\\(\\) .\\-]{7,24}" autocomplete="tel"></label>
        </fieldset>
        <fieldset id="courier-fields"><legend>Кому доставить</legend>
          <label>Имя получателя<input name="recipient" required maxlength="80"></label>
          <label>Телефон получателя<input name="recipientPhone" type="tel" required pattern="(?=(?:[^0-9]*[0-9]){7})[+0-9\\(\\) .\\-]{7,24}"></label>
          <label class="check"><input type="checkbox" name="askAddress"> Уточнить адрес у получателя</label>
          <label id="address-field">Город, улица и дом<input name="address" required maxlength="180" autocomplete="street-address"></label>
          <label class="check"><input type="checkbox" name="anonymous"> Анонимный подарок</label>
          <label class="check"><input type="checkbox" name="photo"> Запросить фото перед отправкой</label>
        </fieldset>
        <details class="checkout-options">
          <summary>Открытка и комментарий</summary>
          <label>Текст открытки<textarea name="greeting" rows="2" maxlength="180" placeholder="Например, «Обнимаю!»"></textarea></label>
          <label>Комментарий к заказу<textarea name="comment" rows="2" maxlength="300"></textarea></label>
        </details>
        ${availableRedemption() ? `<label class="check"><input type="checkbox" name="useBonuses" value="${availableRedemption()}"> Списать ${availableRedemption()} бонусов</label>` : ''}
        <p class="cart-note">Демо-заказ. Используйте вымышленные контакты.</p>
      </section>
      <footer class="checkout-footer">
        <div class="cart-total"><span>Итого</span><strong id="checkout-total">${rubles.format(checkoutTotal())}</strong></div>
        <button class="button" type="submit" id="checkout-next">Далее</button>
        <button class="add" type="button" id="back-to-cart">← Назад в корзину</button>
      </footer>
    </form>`;
    document.querySelector('#delivery-method').value = delivery;
    const form = cartBody.querySelector('form');
    const today = new Date();
    today.setMinutes(today.getMinutes() - today.getTimezoneOffset());
    form.elements.date.min = today.toISOString().slice(0, 10);
    for (const [key, value] of Object.entries({ customer: profile.name, phone: profile.phone, address: profile.address, ...draft })) {
      const field = form.elements.namedItem(key);
      if (!field || value == null) continue;
      if (field.type === 'checkbox') field.checked = value;
      else field.value = value;
    }
    updateCheckout(form);
    showCheckoutStep(form, checkoutStep);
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
  const extras = [...cart.keys()].some(id => byId.get(id).category === 'bouquets')
    ? ['strawberries', 'teddy'].filter(id => !cart.has(id)).map(id => byId.get(id))
    : [];
  cartBody.innerHTML = `${lines.join('')}
    ${extras.length ? `<section class="gift-extras" aria-labelledby="gift-extras-title">
      <h3 id="gift-extras-title">К букету</h3>
      ${extras.map(product => `<div class="gift-extra">${productImage(product)}
        <div><strong>${product.name}</strong><span>${rubles.format(product.price)}</span></div>
        <button class="add" type="button" data-add="${product.id}" data-cart-extra aria-label="Добавить в корзину «${product.name}»">+</button>
      </div>`).join('')}
    </section>` : ''}
    <footer class="checkout-footer">
      <div class="cart-total"><span>Стоимость товаров</span><strong>${rubles.format(subtotal())}</strong></div>
      <button class="button" type="button" id="checkout">Оформить заказ</button>
    </footer>`;
}

function updateCheckout(form) {
  delivery = form.elements.delivery.value;
  const courier = form.querySelector('#courier-fields');
  courier.hidden = courier.disabled = delivery === 'pickup';
  const address = form.querySelector('#address-field');
  address.hidden = address.querySelector('input').disabled = form.elements.askAddress.checked;
  const now = new Date();
  const localMinutes = now.getHours() * 60 + now.getMinutes();
  const localDate = new Date(now.getTime() - now.getTimezoneOffset() * 60000).toISOString().slice(0, 10);
  const slot = form.elements.slot;
  for (const option of slot.options) {
    if (!option.value) continue;
    const [hour, minute] = option.value.split('–')[1].split(':').map(Number);
    option.disabled = form.elements.date.value === localDate && hour * 60 + minute <= localMinutes;
  }
  if (slot.selectedOptions[0]?.disabled) slot.value = '';
  form.querySelector('#checkout-total').textContent = rubles.format(checkoutTotal());
  const date = form.elements.date.value.split('-').reverse().join('.');
  form.querySelector('#checkout-recap').textContent = [
    delivery === 'courier' ? 'Доставка' : 'Самовывоз', date, slot.value
  ].filter(Boolean).join(' · ');
}

function showCheckoutStep(form, step, focus = false) {
  checkoutStep = step;
  const panel = form.querySelector(`[data-checkout-step="${step}"]`);
  for (const section of form.querySelectorAll('[data-checkout-step]')) section.hidden = section !== panel;
  for (const item of form.querySelectorAll('[data-progress]')) {
    if (Number(item.dataset.progress) === step) item.setAttribute('aria-current', 'step');
    else item.removeAttribute('aria-current');
  }
  form.querySelector('#checkout-next').textContent = step === 1 ? 'Далее · контакты' : 'Подтвердить демо-заказ';
  form.querySelector('#back-to-cart').textContent = step === 1 ? '← Назад в корзину' : '← Изменить получение';
  if (focus) {
    panel.querySelector('h3').focus({ preventScroll: true });
    cartDialog.scrollTop = 0;
  }
}

function renderAccount(panel) {
  orders = read('orders', orders);
  account.querySelectorAll('[data-panel]').forEach(button => {
    button.setAttribute('aria-pressed', String(button.dataset.panel === panel));
  });
  if (panel === 'profile') {
    accountBody.innerHTML = `<form class="form" id="profile-form">
      <p class="cart-note">Демо-профиль хранится в этом браузере. Для презентации используйте вымышленные контакты.</p>
      <label>Имя<input name="name" required maxlength="80" autocomplete="name" value="${escapeText(profile.name)}"></label>
      <label>Телефон<input name="phone" type="tel" pattern="(?=(?:[^0-9]*[0-9]){7})[+0-9\\(\\) .\\-]{7,24}" autocomplete="tel" value="${escapeText(profile.phone)}"></label>
      <label>Эл. почта<input name="email" type="email" maxlength="120" autocomplete="email" value="${escapeText(profile.email)}"></label>
      <label>Адрес доставки<input name="address" maxlength="180" autocomplete="street-address" value="${escapeText(profile.address)}"></label>
      <button class="button" type="submit">Сохранить профиль</button>
    </form>`;
    return;
  }
  if (panel === 'favorites') {
    accountBody.innerHTML = [...favorites].filter(id => byId.has(id)).map(id => {
      const product = byId.get(id);
      return `<article class="cart-line">${productImage(product)}
        <div><h3>${product.name}</h3><span>${rubles.format(product.price)}</span></div>
        <button class="add" type="button" data-add="${id}">В корзину</button>
      </article>`;
    }).join('') || '<p>Здесь появятся товары, отмеченные сердечком.</p>';
    return;
  }
  if (panel === 'bonuses') {
    const activity = orders.filter(order => order.earned || order.spent);
    accountBody.innerHTML = `<div class="bonus-card"><h3>${bonusBalance()} бонусов</h3>
      <p>За завершённый демо-заказ начисляется ${cashbackRate}% от стоимости товаров после списания. Один бонус равен одному рублю. Бонусами можно оплатить до ${redemptionRate}% стоимости товаров.</p></div>
      ${activity.map(order => `<p class="bonus-row">№ ${order.id}
        ${order.spent ? `<span>−${order.spent} списано</span>` : ''}
        ${order.earned ? `<span>+${order.earned} ${order.progress === 3 ? 'начислено' : 'после получения'}</span>` : ''}</p>`).join('')}`;
    return;
  }
  accountBody.innerHTML = orders.map(order => renderOrder(order)).join('') || '<p>Ваших заказов пока нет.</p>';
}

function renderOrder(order, open = false) {
  return `<details class="order" data-order="${order.id}" ${open ? 'open' : ''}>
    <summary>№ ${order.id} · ${rubles.format(order.total)} <small>${trackingSteps(order)[order.progress || 0]} · демо</small></summary>
    ${servicePanel(order)}
    <p>${order.delivery === 'pickup' ? 'Самовывоз' : 'Доставка'} · ${escapeText(order.date)} · ${escapeText(order.slot)}</p>
    <p>Заказчик · ${escapeText(order.customer)} · ${escapeText(order.phone)}</p>
    ${order.recipient ? `<p>Получатель · ${escapeText(order.recipient)} · ${escapeText(order.recipientPhone)}</p>` : ''}
    ${order.comment ? `<p>Комментарий · ${escapeText(order.comment)}</p>` : ''}
    ${order.address ? `<p>${escapeText(order.address)}</p>` : ''}
    ${order.askAddress ? '<p>Адрес уточняется у получателя</p>' : ''}
    ${order.anonymous ? '<p>Анонимный подарок</p>' : ''}
    ${order.photo ? '<p>Запрошено фото перед отправкой</p>' : ''}
    ${order.greeting ? `<p>Открытка · ${escapeText(order.greeting)}</p>` : ''}
    <ul>${order.items.map(([id, quantity]) => `<li>${byId.get(id)?.name || 'Товар из архива'} × ${quantity}</li>`).join('')}</ul>
    <button class="add" type="button" data-repeat="${order.id}">Повторить заказ</button>
  </details>`;
}

accountBody.addEventListener('submit', event => {
  event.preventDefault();
  const form = event.target;
  const values = new FormData(form);
  if (form.id === 'profile-form') {
    profile = Object.fromEntries(values);
    save('profile', profile);
    announce('Профиль сохранён', account);
    return;
  }
  withCurrentOrders(() => {
    if (form.dataset.chat) {
      const order = findOrder(form.dataset.chat);
      const text = values.get('message').trim();
      if (!text) return announce('Напишите сообщение', account);
      if (!order) return;
      order.messages ||= [];
      order.messages.push(
        { shop: false, text },
        { shop: true, text: `Статус вашего заказа: «${trackingSteps(order)[order.progress || 0]}». Это автоматический ответ витрины «Лепесток».` }
      );
      refreshOrder(order, 'chat');
      return;
    }
    const order = findOrder(form.dataset.review);
    const text = values.get('text').trim();
    if (!text) return announce('Напишите отзыв', account);
    if (!order || order.progress !== 3 || order.review) return;
    order.review = { product: values.get('product'), rating: Number(values.get('rating')), text };
    refreshOrder(order);
    showCategory(category, visibleProducts);
    announce('Демо-отзыв опубликован', account);
  });
});
more.addEventListener('click', () => {
  const firstNew = visibleProducts;
  showCategory(category, visibleProducts + 12, true);
  grid.children[firstNew]?.querySelector('button').focus({ preventScroll: true });
});
search.addEventListener('input', () => showCategory());
sort.addEventListener('change', () => showCategory());
budget.addEventListener('change', () => showCategory());

function openAccount(panel = 'profile') {
  if (cartDialog.open) cartDialog.close();
  renderAccount(panel);
  account.showModal();
}

function openCart() {
  stage = 'cart';
  checkoutStep = 1;
  renderCart();
  cartDialog.showModal();
  cartDialog.scrollTop = 0;
}

document.addEventListener('click', event => {
  const control = event.target.closest('button, a');
  if (!control) return;
  if (control.id === 'open-account' || control.hasAttribute('data-orders')) {
    openAccount(control.id === 'open-account' ? 'profile' : 'orders');
  }
  if (control.dataset.panel) renderAccount(control.dataset.panel);
  if (control.dataset.advance) {
    const id = control.dataset.advance;
    const displayedStep = Number(control.dataset.step);
    withCurrentOrders(() => {
      const order = findOrder(id);
      if (!order) return;
      if ((order.progress || 0) === displayedStep) order.progress = displayedStep + 1;
      refreshOrder(order);
      announce(trackingSteps(order)[order.progress], account);
    });
  }
  if (control.dataset.repeat) {
    const order = orders.find(item => String(item.id) === control.dataset.repeat);
    for (const [id, quantity] of order.items) setQuantity(id, (cart.get(id) || 0) + quantity);
    account.close();
    document.querySelector('#open-cart').click();
  }
  if (control.dataset.favorite) {
    const id = control.dataset.favorite;
    if (favorites.has(id)) favorites.delete(id);
    else favorites.add(id);
    save('favorites', [...favorites]);
    const inDetail = detail.contains(control);
    if (inDetail) {
      control.setAttribute('aria-pressed', String(favorites.has(id)));
      control.textContent = favorites.has(id) ? '♥' : '♡';
    }
    showCategory(category, visibleProducts);
    if (!inDetail) (grid.querySelector(`[data-favorite="${id}"]`) || document.querySelector('[data-filter="saved"]')).focus();
  }
  if (control.hasAttribute('data-reset-catalog')) {
    search.value = sort.value = budget.value = '';
    showCategory('all');
    document.querySelector('[data-filter=all]').focus();
  }
  if (control.dataset.filter) showCategory(control.dataset.filter);
  if (control.dataset.show) {
    search.value = sort.value = budget.value = '';
    showCategory(control.dataset.show);
  }
  if (control.dataset.details) showDetails(byId.get(control.dataset.details));
  if (control.dataset.add) {
    const id = control.dataset.add;
    const atLimit = cart.get(id) === 99;
    if (!atLimit) {
      setQuantity(id, (cart.get(id) || 0) + 1);
    }
    if (control.hasAttribute('data-cart-extra') && !atLimit) {
      renderCart();
      (cartBody.querySelector('[data-cart-extra]') || cartBody.querySelector('#checkout'))?.focus({ preventScroll: true });
    }
    announce(atLimit ? 'В корзине максимум 99 единиц товара' : 'Добавлено в корзину', document.querySelector('dialog[open]') || document.body);
  }
  if (control.hasAttribute('data-close')) control.closest('dialog').close();
  if (control.id === 'open-cart') openCart();
  if (control.hasAttribute('data-cart-catalog')) {
    cartDialog.close();
    location.hash = 'catalog';
    document.querySelector('#catalog').scrollIntoView();
  }
  if (control.dataset.change) {
    const id = control.dataset.id;
    setQuantity(id, (cart.get(id) || 0) + Number(control.dataset.change));
    renderCart();
    const next = cartBody.querySelector(`[data-id="${id}"][data-change="${control.dataset.change}"]`);
    (next || cartBody.querySelector('button'))?.focus();
  }
  if (control.id === 'checkout' || control.id === 'back-to-cart') {
    const form = control.form;
    if (form && checkoutStep === 2) {
      showCheckoutStep(form, 1, true);
      return;
    }
    orders = read('orders', orders);
    checkoutStep = 1;
    stage = control.id === 'checkout' ? 'checkout' : 'cart';
    renderCart();
    cartDialog.scrollTop = 0;
    (cartBody.querySelector('.checkout-step h3') || cartBody.querySelector('#checkout'))?.focus({ preventScroll: true });
  }
});

cartBody.addEventListener('input', event => {
  const field = event.target;
  if (!field.name) return;
  if (field.name !== 'delivery') draft[field.name] = field.type === 'checkbox' ? field.checked : field.value;
  updateCheckout(field.form);
});

cartBody.addEventListener('submit', event => {
  if (event.target.id !== 'checkout-form' || !cart.size) return;
  event.preventDefault();
  const form = event.target;
  updateCheckout(form);
  if (checkoutStep === 1) {
    const invalid = form.querySelector('[data-checkout-step="1"] :is(input, select):invalid');
    if (invalid) {
      invalid.reportValidity();
      return;
    }
    showCheckoutStep(form, 2, true);
    return;
  }
  withCurrentOrders(() => {
    if (!cart.size || !event.target.isConnected) return;
    updateCheckout(form);
    const invalidSchedule = form.querySelector('[data-checkout-step="1"] :is(input, select):invalid');
    if (invalidSchedule) {
      showCheckoutStep(form, 1, true);
      invalidSchedule.reportValidity();
      return;
    }
    if (!form.reportValidity()) return;
    const values = new FormData(event.target);
    const courier = delivery === 'courier';
    const spent = values.has('useBonuses') ? availableRedemption() : 0;
    const bonusToggle = event.target.elements.useBonuses;
    if (bonusToggle?.checked && spent !== Number(bonusToggle.value)) {
      delete draft.useBonuses;
      renderCart();
      announce('Баланс изменился. Проверьте сумму заказа.', cartDialog);
      return;
    }
    summary = {
      id: Math.max(Date.now(), (orders[0]?.id || 0) + 1),
      progress: 0,
      spent,
      earned: Math.floor((subtotal() - spent) * cashbackRate / 100),
      items: [...cart],
      total: checkoutTotal(),
      delivery,
      date: values.get('date'),
      slot: values.get('slot'),
      customer: values.get('customer'),
      phone: values.get('phone'),
      recipient: values.get('recipient'),
      recipientPhone: values.get('recipientPhone'),
      comment: values.get('comment').trim(),
      address: courier ? values.get('address') : null,
      askAddress: values.has('askAddress'),
      anonymous: values.has('anonymous'),
      photo: values.has('photo'),
      greeting: values.get('greeting').trim()
    };
    orders.unshift(summary);
    save('orders', orders);
    for (const id of [...cart.keys()]) setQuantity(id, 0);
    for (const key of Object.keys(draft)) delete draft[key];
    delivery = 'courier';
    stage = 'done';
    renderCart();
    cartBody.querySelector('button').focus({ preventScroll: true });
    cartDialog.scrollTop = 0;
  });
});

for (const modal of [detail, cartDialog, account]) {
  modal.addEventListener('click', event => {
    if (event.target !== modal) return;
    const rect = modal.getBoundingClientRect();
    if (event.clientX < rect.left || event.clientX > rect.right || event.clientY < rect.top || event.clientY > rect.bottom) modal.close();
  });
}

showCategory('bouquets');
syncCount();
