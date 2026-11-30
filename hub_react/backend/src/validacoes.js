/**
 * Regras de validação puras (sem banco nem Express), fáceis de testar.
 * Issue #3: a senha de usuário deve ter pelo menos 8 caracteres
 * e conter ao menos uma letra e um número.
 */
export const SENHA_MINIMA = 8;

export function senhaAtendePolitica(senha) {
  const texto = String(senha ?? '');
  return texto.length >= SENHA_MINIMA && /[A-Za-zÀ-ÿ]/.test(texto) && /\d/.test(texto);
}
