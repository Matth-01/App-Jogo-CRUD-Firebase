import { useEffect, useState } from 'react';
import { observarPerfil } from '../services/userService';

export function useUserProfile(uid) {
  const [perfil, setPerfil] = useState(null);

  useEffect(() => {
    if (!uid) { setPerfil(null); return; }
    return observarPerfil(uid, setPerfil);
  }, [uid]);

  return perfil;
}
