import { useEffect, useMemo, useState } from 'react';
import { observarUsuarios } from '../services/userService';
import { ordenarRanking, janelaDoRanking } from '../domain/rankingRules';

export function useRanking(uid) {
  const [usuarios, setUsuarios] = useState(null);

  useEffect(() => observarUsuarios(setUsuarios), []);

  const linhas = useMemo(
    () => (usuarios ? janelaDoRanking(ordenarRanking(usuarios), uid) : []),
    [usuarios, uid]
  );

  return { linhas, carregando: usuarios === null };
}
