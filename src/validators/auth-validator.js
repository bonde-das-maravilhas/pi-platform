import { validateMember } from './member-validator.js';


export function validateLogin(data) {
  const email = typeof data.email === 'string' ? data.email.trim().toLowerCase() : '';
  const password = typeof data.password === 'string' ? data.password : '';

  if (!email || !password || email.length > 150) {
    return { error: 'Informe o email e a senha' };
  }

  return { value: { email, password } };
}

export function validateRegistration(data) {
  const member = validateMember({
    name: data.name,
    email: data.email,
    password: data.password,
    role: 'customer',
  });

  if (member.error) {
    return member;
  }

  if (!member.value.password) {
    return { error: 'A senha é obrigatória' };
  }

  const confirmEmail =
    typeof data.confirmEmail === 'string' ? data.confirmEmail.trim().toLowerCase() : '';
  if (member.value.email !== confirmEmail) {
    return { error: 'Os emails não conferem' };
  }

  if (member.value.password !== data.confirmPassword) {
    return { error: 'As senhas não conferem' };
  }

  return { value: member.value };
}
