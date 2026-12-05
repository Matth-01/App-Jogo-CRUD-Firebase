import { useState, useCallback } from 'react';
import { Alert } from 'react-native';

/** Executa uma ação assíncrona controlando loading e exibindo erros. */
export function useAsyncAction(acao, tituloErro = 'Erro') {
  const [loading, setLoading] = useState(false);

  const executar = useCallback(async (...args) => {
    setLoading(true);
    try {
      return await acao(...args);
    } catch (e) {
      Alert.alert(tituloErro, e.message);
    } finally {
      setLoading(false);
    }
  }, [acao, tituloErro]);

  return { executar, loading };
}
