import { useState, useCallback } from 'react';

/** Hook genérico de formulário: valores + setter por campo. */
export function useForm(valoresIniciais) {
  const [values, setValues] = useState(valoresIniciais);
  const setValue = useCallback((campo) => (texto) =>
    setValues((v) => ({ ...v, [campo]: texto })), []);
  return { values, setValue };
}
