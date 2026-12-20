import { describe, expect, it } from 'vitest';
import { canLogin, checkEmail, checkPassword } from './auth';

describe('Проверка почты', () => {
  it('принимает корректную почту', () => {
    expect(checkEmail('user@mail.ru')).toBe('');
  });

  it.each(['', 'user', 'a@b', 'a b@mail.ru', 'a@@mail.ru'])('отклоняет «%s»', (email) => {
    expect(checkEmail(email)).not.toBe('');
  });
});

describe('Проверка пароля', () => {
  it('сообщает о пустом поле', () => {
    expect(checkPassword('')).toBe('Введите пароль');
  });

  it('отклоняет 7 символов', () => {
    expect(checkPassword('1234567')).not.toBe('');
  });

  it('принимает 8 символов', () => {
    expect(checkPassword('12345678')).toBe('');
  });
});

describe('Вход', () => {
  it('принимает тестовые данные', () => {
    expect(canLogin({ email: 'student@example.com', password: 'Snow2026' })).toBe(true);
  });

  it('отклоняет другую почту', () => {
    expect(canLogin({ email: 'user@mail.ru', password: 'Snow2026' })).toBe(false);
  });

  it('учитывает регистр пароля', () => {
    expect(canLogin({ email: 'student@example.com', password: 'snow2026' })).toBe(false);
  });
});
