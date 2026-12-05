import { db } from './firebase';

export const observarPerfil = (uid, callback) =>
  db.collection('users').doc(uid).onSnapshot((snap) => callback(snap.data() || null));

export const observarUsuarios = (callback) =>
  db.collection('users').onSnapshot((snap) =>
    callback(snap.docs.map((d) => ({ uid: d.id, ...d.data() })))
  );
