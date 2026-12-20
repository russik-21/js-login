export type Credentials = {
  email: string;
  password: string;
};

export const demo: Credentials = {
  email: 'student@example.com',
  password: 'Snow2026',
};

export function checkEmail(email: string): string {
  if (!email) return 'Введите почту';
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return 'Введите почту в формате name@example.com';
  }
  return '';
}

export function checkPassword(password: string): string {
  if (!password) return 'Введите пароль';
  if (password.length < 8) return 'Пароль должен содержать минимум 8 символов';
  return '';
}

export function canLogin(data: Credentials): boolean {
  return data.email === demo.email && data.password === demo.password;
}
