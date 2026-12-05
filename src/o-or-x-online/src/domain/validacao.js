export function validarLogin({ email, senha }) {
  if (!email.trim() || !senha) return 'Preencha e-mail e senha.';
  return null;
}

export function validarCadastro({ nome, email, senha }) {
  if (!nome.trim()) return 'Informe o nome.';
  if (!email.trim()) return 'Informe o e-mail.';
  if (senha.length < 6) return 'A senha deve ter no mínimo 6 caracteres.';
  return null;
}
