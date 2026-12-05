import * as firebaseNS from 'firebase';

const firebase = firebaseNS.default || firebaseNS;

if (!firebase.apps) {
  throw new Error('Firebase v8 não foi carregado. Confira o package.json.');
}

const firebaseConfig = {
    apiKey: "AIzaSyDpsQyOXPOKfntZCjo9TzPOvpOu_5IGoJM",
    authDomain: "jogo-da-velha-6c98f.firebaseapp.com",
    projectId: "jogo-da-velha-6c98f",
    storageBucket: "jogo-da-velha-6c98f.firebasestorage.app",
    messagingSenderId: "377207533992",
    appId: "1:377207533992:web:8adbc541916f9537132d9d"
  };

if (!firebase.apps.length) {
  firebase.initializeApp(firebaseConfig);
}

const auth = firebase.auth();
const db = firebase.firestore();
db.settings({ experimentalForceLongPolling: true, merge: true });

export { auth, db };