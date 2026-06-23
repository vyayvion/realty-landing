// =============================================
// ДАННЫЕ КВАРТИР
// =============================================
const flats = [
  { id:1, rooms:1, area:42, floor:3,  floors:16, price:4200000, Image: 'images/1. 1-к.jpg' },
  { id:2, rooms:1, area:38, floor:7,  floors:16, price:3900000, Image: 'images/2. 1ком.jpg'},
  { id:3, rooms:2, area:64, floor:5,  floors:16, price:6100000, Image: 'images/1. 2ком.jpg'},
  { id:4, rooms:2, area:71, floor:12, floors:16, price:6800000, Image: 'images/2. 2ком.jpg'},
  { id:5, rooms:3, area:89, floor:2,  floors:16, price:8500000, Image: 'images/1. 3ком.jpg'},
  { id:6, rooms:3, area:95, floor:9,  floors:16, price:9100000, Image: 'images/2. 3ком.jpg'},
];

// =============================================
// ФУНКЦИИ КАРТОЧЕК
// =============================================
function formatPrice(price) {
  return (price / 1000000).toFixed(1) + ' млн ₽';
}

function createCard(flat) {
  const card = document.createElement('div');
  card.className = 'card';
  card.dataset.rooms = flat.rooms;
  card.innerHTML = `
    <div class='card-img'> <img src="${flat.Image}" alt="${flat.rooms}-комнатная квартира"></div>
    <div class='card-body'>
      <div class='card-title'>${flat.rooms}-комнатная квартира</div>
      <div class='card-meta'> Площадь: ${flat.area} м²</div>
      <div class='card-meta'> Этаж: ${flat.floor} из ${flat.floors}</div>
      <div class='card-price'>${formatPrice(flat.price)}</div>
    </div>
  `;
  return card;
}

function renderCards(filter = 'all') {
  const container = document.getElementById('cards');
  container.innerHTML = '';
  const filtered = filter === 'all'
    ? flats
    : flats.filter(f => f.rooms === Number(filter));

  if (filtered.length === 0) {
    container.innerHTML = '<p style="text-align:center;color:#999">Ничего не найдено</p>';
    return;
  }
  filtered.forEach(flat => container.appendChild(createCard(flat)));
}

// =============================================
// ФИЛЬТР
// =============================================
document.querySelectorAll('.filter-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    renderCards(btn.dataset.filter);
  });
});

// Первоначальный рендер
renderCards();

// ВАЛИДАЦИЯ ФОРМЫ
// =============================================
const nameInput    = document.getElementById('name');
const phoneInput   = document.getElementById('phone');
const nameError    = document.getElementById('nameError');
const phoneError   = document.getElementById('phoneError');
const successMsg   = document.getElementById('success');
const submitBtn    = document.getElementById('submitBtn');

function validateName(value) {
  if (!value.trim()) return 'Введите ваше имя';
  if (value.trim().length < 2) return 'Минимум 2 символа';
  return '';
}

function validatePhone(value) {
  const cleaned = value.replace(/[\s\-()]/g, '');
  const phoneRegex = /^(\+7|8)[0-9]{10}$/;
  if (!value.trim()) return 'Введите номер телефона';
  if (!phoneRegex.test(cleaned)) return 'Формат: +7 (999) 000-00-00';
  return '';
}


// Автосохранение черновика при вводе
nameInput.addEventListener('input', () => {
localStorage.setItem('draft_name', nameInput.value);
});
phoneInput.addEventListener('input', () => {
localStorage.setItem('draft_phone', phoneInput.value);
});
// Восстановить при загрузке страницы
nameInput.value = localStorage.getItem('draft_name') || '';
phoneInput.value = localStorage.getItem('draft_phone') || '';

// Очистить после успешной отправки
localStorage.removeItem('draft_name');
localStorage.removeItem('draft_phone');

// Форматирование телефона при вводе
phoneInput.addEventListener('input', (e) => {
  let val = e.target.value.replace(/\D/g, '');
  if (val.startsWith('8')) val = '7' + val.slice(1);
  if (val.length > 11) val = val.slice(0, 11);
  if (val.length === 0) { e.target.value = ''; return; }
  let formatted = '+' + val[0];
  if (val.length > 1) formatted += ' (' + val.slice(1, 4);
  if (val.length > 4) formatted += ') ' + val.slice(4, 7);
  if (val.length > 7) formatted += '-' + val.slice(7, 9);
  if (val.length > 9) formatted += '-' + val.slice(9, 11);
  e.target.value = formatted;
});

submitBtn.addEventListener('click', () => {
  const nErr = validateName(nameInput.value);
  const pErr = validatePhone(phoneInput.value);

  nameError.textContent  = nErr;
  phoneError.textContent = pErr;

  if (!nErr && !pErr) {
    submitBtn.style.display = 'none';
    successMsg.style.display = 'block';
    nameInput.value  = '';
    phoneInput.value = '';
    setTimeout(() => {
      successMsg.style.display = 'none';
      submitBtn.style.display  = 'inline-block';
    }, 5000);
  }
});

// =============================================
// БУРГЕР-МЕНЮ
// =============================================
const burger = document.getElementById('burger');
const nav    = document.getElementById('nav');

burger.addEventListener('click', () => {
  nav.classList.toggle('open');
  burger.textContent = nav.classList.contains('open') ? '✕' : '☰';
});

// Закрыть меню при клике на ссылку
nav.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => {
    nav.classList.remove('open');
    burger.textContent = '☰';
  });
});

// =============================================
// КНОПКА «НАВЕРХ»
// =============================================
const scrollTopBtn = document.getElementById('scrollTop');

window.addEventListener('scroll', () => {
  scrollTopBtn.classList.toggle('visible', window.scrollY > 400);
});

scrollTopBtn.addEventListener('click', () => {
  window.scrollTo({ top: 0, behavior: 'smooth' });
});
