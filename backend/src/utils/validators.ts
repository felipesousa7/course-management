// Validação de CPF
export function validateCPF(cpf: string): boolean {
  if (!cpf) return false;
  
  // Remove caracteres não numéricos
  cpf = cpf.replace(/[^\d]/g, '');
  
  // Verifica se CPF tem 11 dígitos
  if (cpf.length !== 11) return false;
  
  // Verifica CPFs inválidos (todos os dígitos iguais)
  if (/^(\d)\1{10}$/.test(cpf)) return false;
  
  // Validação do algoritmo do CPF
  let sum = 0;
  for (let i = 0; i < 9; i++) {
    sum += parseInt(cpf.charAt(i)) * (10 - i);
  }
  let remainder = (sum * 10) % 11;
  if (remainder === 10 || remainder === 11) remainder = 0;
  if (remainder !== parseInt(cpf.charAt(9))) return false;
  
  sum = 0;
  for (let i = 0; i < 10; i++) {
    sum += parseInt(cpf.charAt(i)) * (11 - i);
  }
  remainder = (sum * 10) % 11;
  if (remainder === 10 || remainder === 11) remainder = 0;
  if (remainder !== parseInt(cpf.charAt(10))) return false;
  
  return true;
}

// Validação de email
export function validateEmail(email: string): boolean {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
}

// Validação de data
export function validateDate(date: Date): boolean {
  if (!date) return true; // Data é opcional
  return date instanceof Date && !isNaN(date.getTime());
}

// Formatar CPF
export function formatCPF(cpf: string): string {
  if (!cpf) return '';
  const cleaned = cpf.replace(/[^\d]/g, '');
  return cleaned.replace(/(\d{3})(\d{3})(\d{3})(\d{2})/, '$1.$2.$3-$4');
}

// Determinar status do curso
export function getCourseStatus(startDate: Date, endDate: Date): 'upcoming' | 'active' | 'finished' {
  const now = new Date();
  const start = new Date(startDate);
  const end = new Date(endDate);

  if (now < start) {
    return 'upcoming'; // Próximo
  } else if (now >= start && now <= end) {
    return 'active'; // Ativo
  } else {
    return 'finished'; // Finalizado
  }
}
