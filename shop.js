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
const account = document.querySelector('#account');
const accountBody = document.querySelector('#account-body');
const search = document.querySelector('#search');
const sort = document.querySelector('#sort');
const draft = {};
const favorites = new Set(read('favorites', []));
let profile = read('profile', {});
const orders = read('orders', []);
let category = 'bouquets';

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
    announce('Браузер не смог сохранить изменения', document.querySelector('dialog[open]') || document.body);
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

function showCategory(nextCategory = category) {
  category = nextCategory;
  document.querySelectorAll('[data-filter]').forEach(button => {
    button.setAttribute('aria-pressed', String(button.dataset.filter === category));
  });
  const query = search.value.trim().toLocaleLowerCase('ru');
  const selected = products.filter(product => {
    const matchesCategory = category === 'saved' ? favorites.has(product.id) : category === 'all' || product.category === category;
    return matchesCategory && `${product.name} ${product.short} ${product.note}`.toLocaleLowerCase('ru').includes(query);
  });
  if (sort.value) selected.sort((a, b) => (a.price - b.price) * (sort.value === 'asc' ? 1 : -1));
  grid.innerHTML = selected.map(product => `
    <article class="product">
      ${favoriteButton(product.id)}
      <button class="product-img" type="button" data-details="${product.id}" aria-label="Подробнее о товаре «${product.name}»">${productImage(product)}</button>
      <h3><button type="button" data-details="${product.id}">${product.name}</button></h3>
      <p>${product.short}</p>
      <div class="product-foot">
        <span class="price">${rubles.format(product.price)}</span>
        <button class="add" type="button" data-add="${product.id}" aria-label="Добавить в корзину «${product.name}»">+ В корзину</button>
      </div>
    </article>`).join('') || '<p class="catalog-empty">Товары не найдены.</p>';
}

function showDetails(product) {
  document.querySelector('#detail-body').innerHTML = `
    <div class="detail-content">
      ${productImage(product, false)}
      <div class="detail-copy">
        <h2 id="detail-title">${product.name}</h2>
        <p>${product.description}</p>
        <p class="note">${product.note}</p>
        <div class="detail-buy">${favoriteButton(product.id)}<span class="price">${rubles.format(product.price)}</span><button class="button" type="button" data-add="${product.id}">В корзину</button></div>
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
      <h3>Демо-заказ № ${summary.id}</h3>
      <p>${escapeText(summary.date)} · ${escapeText(summary.slot)}</p>
      <p>Способ получения: ${summary.delivery === 'courier' ? 'доставка' : 'самовывоз'}.</p>
      <ul>${summary.items.map(([id, quantity]) => `<li>${byId.get(id).name} × ${quantity}</li>`).join('')}</ul>
      <p class="price">Итого ${rubles.format(summary.total)}</p>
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
    cartBody.innerHTML = '<div class="confirmation"><p>Корзина пока пуста.</p><button class="button" type="button" data-close>К каталогу</button></div>';
    return;
  }
  if (stage === 'checkout') {
    cartBody.innerHTML = `<form class="form" id="checkout-form">
      <label>Как получить заказ<select id="delivery-method" name="delivery">
        <option value="courier">Доставка · ${rubles.format(deliveryPrice)}</option><option value="pickup">Самовывоз · бесплатно</option>
      </select></label>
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
      <fieldset><legend>Дата и время</legend>
        <label>Дата<input name="date" type="date" required></label>
        <label>Интервал<select name="slot" required><option value="">Выберите время</option><option>10:00–13:00</option><option>13:00–16:00</option><option>16:00–19:00</option><option>19:00–21:00</option></select></label>
      </fieldset>
      <label>Текст открытки<textarea name="greeting" rows="2" maxlength="180" placeholder="Например, «Обнимаю!»"></textarea></label>
      <label>Комментарий к заказу<textarea name="comment" rows="2" maxlength="300"></textarea></label>
      <div class="cart-total"><span>Итого</span><span id="checkout-total">${rubles.format(checkoutTotal())}</span></div>
      <p class="cart-note">Демо-заказ сохраняется в этом браузере. Используйте вымышленные контакты.</p>
      <button class="button" type="submit">Подтвердить демо-заказ</button>
      <button class="add" type="button" id="back-to-cart">← Назад в корзину</button>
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
}

function renderAccount(panel) {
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
  accountBody.innerHTML = orders.map(order => `<details class="order">
    <summary>№ ${order.id} · ${rubles.format(order.total)} <small>Демо-заказ принят</small></summary>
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
  </details>`).join('') || '<p>Ваших заказов пока нет.</p>';
}

accountBody.addEventListener('submit', event => {
  event.preventDefault();
  profile = Object.fromEntries(new FormData(event.target));
  save('profile', profile);
  announce('Профиль сохранён', account);
});
search.addEventListener('input', () => showCategory());
sort.addEventListener('change', () => showCategory());

document.addEventListener('click', event => {
  const control = event.target.closest('button, a');
  if (!control) return;
  if (control.id === 'open-account' || control.hasAttribute('data-orders')) {
    if (cartDialog.open) cartDialog.close();
    renderAccount(control.id === 'open-account' ? 'profile' : 'orders');
    account.showModal();
  }
  if (control.dataset.panel) renderAccount(control.dataset.panel);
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
    showCategory();
    if (!inDetail) (grid.querySelector(`[data-favorite="${id}"]`) || document.querySelector('[data-filter="saved"]')).focus();
  }
  if (control.dataset.filter) showCategory(control.dataset.filter);
  if (control.dataset.show) showCategory(control.dataset.show);
  if (control.dataset.details) showDetails(byId.get(control.dataset.details));
  if (control.dataset.add) {
    const id = control.dataset.add;
    setQuantity(id, (cart.get(id) || 0) + 1);
    announce(cart.get(id) === 99 ? 'В корзине максимум 99 единиц товара' : 'Добавлено в корзину', document.querySelector('dialog[open]') || document.body);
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
  const field = event.target;
  if (!field.name) return;
  if (field.name !== 'delivery') draft[field.name] = field.type === 'checkbox' ? field.checked : field.value;
  updateCheckout(field.form);
});

cartBody.addEventListener('submit', event => {
  if (event.target.id !== 'checkout-form' || !cart.size) return;
  event.preventDefault();
  updateCheckout(event.target);
  if (!event.target.reportValidity()) return;
  const values = new FormData(event.target);
  const courier = delivery === 'courier';
  summary = {
    id: Date.now(),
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
  cartBody.querySelector('button').focus();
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
