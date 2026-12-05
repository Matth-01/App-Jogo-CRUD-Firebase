import { auth, db } from './firebase';

const MENSAGENS = {
  'auth/email-already-in-use': 'E-mail já cadastrado.',
  'auth/invalid-email': 'E-mail inválido.',
  'auth/invalid-credential': 'E-mail ou senha inválidos.',
  'auth/wrong-password': 'E-mail ou senha inválidos.',
  'auth/user-not-found': 'E-mail ou senha inválidos.',
};

async function traduzirErro(promessa) {
  try {
    return await promessa;
  } catch (e) {
    throw new Error(MENSAGENS[e.code] || e.message);
  }
}

export const observarAutenticacao = (callback) => auth.onAuthStateChanged(callback);

export const entrar = ({ email, senha }) =>
  traduzirErro(auth.signInWithEmailAndPassword(email.trim(), senha));

export async function cadastrar({ nome, email, senha }) {
  const cred = await traduzirErro(auth.createUserWithEmailAndPassword(email.trim(), senha));
  await db.collection('users').doc(cred.user.uid).set({ nome: nome.trim(), pontos: 0 });
}

export const sair = () => auth.signOut();
