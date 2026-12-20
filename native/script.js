const demo = {
  email: 'student@example.com',
  password: 'Snow2026',
};

function checkEmail(email) {
  if (!email) return 'Введите почту';
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return 'Введите почту в формате name@example.com';
  }
  return '';
}

function checkPassword(password) {
  if (!password) return 'Введите пароль';
  if (password.length < 8) return 'Пароль должен содержать минимум 8 символов';
  return '';
}

function canLogin(data) {
  return data.email === demo.email && data.password === demo.password;
}

const form = document.querySelector('#login');
const email = document.querySelector('#email');
const password = document.querySelector('#password');
const remember = document.querySelector('#remember');
const show = document.querySelector('#show');
const title = document.querySelector('h1');
const account = document.querySelector('#account');
const message = document.querySelector('#message');
const snow = document.querySelector('#snow');
const key = 'sklon-email';

function showError(field, text) {
  document.getElementById(field.id + '-error').textContent = text;
  field.setAttribute('aria-invalid', String(Boolean(text)));
}

function openAccount(mail) {
  form.hidden = true;
  account.hidden = false;
  title.textContent = 'Вы вошли в аккаунт';
  document.getElementById('user').textContent = mail;
  title.focus();
}

function login(event) {
  event.preventDefault();
  message.textContent = '';
  const data = { email: email.value.trim(), password: password.value };
  const emailError = checkEmail(data.email);
  const passwordError = checkPassword(data.password);
  showError(email, emailError);
  showError(password, passwordError);

  if (emailError || passwordError) {
    if (emailError) email.focus();
    else password.focus();
    return;
  }

  if (!canLogin(data)) {
    message.textContent = 'Неверная почта или пароль';
    return;
  }

  try {
    const storage = remember.checked ? localStorage : sessionStorage;
    storage.setItem(key, data.email);
  } catch {
    message.textContent = 'Браузер запретил сохранение данных. Разрешите хранение данных сайта.';
    return;
  }

  password.value = '';
  openAccount(data.email);
}

function logout() {
  localStorage.removeItem(key);
  sessionStorage.removeItem(key);
  form.reset();
  password.type = 'password';
  show.setAttribute('aria-pressed', 'false');
  account.hidden = true;
  form.hidden = false;
  title.textContent = 'Вход в аккаунт';
  email.focus();
}

form.addEventListener('submit', login);
document.getElementById('logout').addEventListener('click', logout);

for (const field of [email, password]) {
  field.addEventListener('input', () => {
    showError(field, '');
    message.textContent = '';
  });
}

show.addEventListener('click', () => {
  const visible = password.type === 'text';
  password.type = visible ? 'password' : 'text';
  show.setAttribute('aria-pressed', String(!visible));
});

document.querySelectorAll('.social').forEach((button) => {
  button.addEventListener('click', () => {
    message.textContent = 'Вход через соцсети пока недоступен. Используйте почту и пароль.';
  });
});

document.getElementById('help').addEventListener('click', () => {
  document.getElementById('demo-email').textContent = demo.email;
  document.getElementById('demo-password').textContent = demo.password;
  document.querySelector('dialog').showModal();
});

snow.addEventListener('click', () => {
  const enabled = document.body.classList.toggle('snowing');
  snow.setAttribute('aria-pressed', String(enabled));
});

try {
  const savedEmail = localStorage.getItem(key) || sessionStorage.getItem(key);
  if (savedEmail === demo.email) openAccount(savedEmail);
} catch {
  message.textContent = 'Браузер запретил доступ к сохранённым данным.';
}
