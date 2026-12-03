const ROLES = ['admin', 'customer'];



export function validateMember(data) {
  
  const name = typeof data.name === 'string' ? data.name.trim() : '';

  if (!name) {
    return { error: 'O nome é obrigatório' };
  }

  if (name.length > 100) {
    return { error: 'O nome deve ter no máximo 100 caracteres' };
  }

  
  const email = typeof data.email === 'string' ? data.email.trim().toLowerCase() : '';

  if (!email) {
    return { error: 'O email é obrigatório' };
  }

  if (email.length > 150) {
    return { error: 'O email deve ter no máximo 150 caracteres' };
  }

  
  const atIndex = email.indexOf('@');
  const hasDotAfterAt = email.indexOf('.', atIndex) > atIndex + 1;

  if (atIndex < 1 || !hasDotAfterAt || email.includes(' ')) {
    return { error: 'O email não tem um formato válido' };
  }

  
  if (!ROLES.includes(data.role)) {
    return { error: 'Nível de acesso inválido' };
  }

  
  
  const password = typeof data.password === 'string' ? data.password : '';

  if (password && password.length < 6) {
    return { error: 'A senha deve ter de 6 a 72 caracteres' };
  }

  return {
    value: { name, email, role: data.role, password: password || null },
  };
}
