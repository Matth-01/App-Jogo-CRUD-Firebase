import { useEffect, useState } from 'react';
import { observarAutenticacao } from '../services/authService';

export function useAuth() {
  const [user, setUser] = useState(null);
  const [carregando, setCarregando] = useState(true);

  useEffect(() => {
    return observarAutenticacao((u) => {
      setUser(u);
      setCarregando(false);
    });
  }, []);

  return { user, carregando };
}
