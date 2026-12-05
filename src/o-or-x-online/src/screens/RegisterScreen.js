import React from 'react';
import { Alert } from 'react-native';
import FormContainer from '../components/FormContainer';
import TextField from '../components/TextField';
import Button from '../components/Button';
import LinkText from '../components/LinkText';
import { useForm } from '../hooks/useForm';
import { useAsyncAction } from '../hooks/useAsyncAction';
import { validarCadastro } from '../domain/validacao';
import { cadastrar } from '../services/authService';

export default function RegisterScreen({ voltar }) {
  const { values, setValue } = useForm({ nome: '', email: '', senha: '' });
  const { executar, loading } = useAsyncAction(cadastrar, 'Erro no cadastro');

  function onCadastrar() {
    const erro = validarCadastro(values);
    if (erro) return Alert.alert('Atenção', erro);
    executar(values);
  }

  return (
    <FormContainer titulo="Cadastro">
      <TextField placeholder="Nome" value={values.nome} onChangeText={setValue('nome')} />
      <TextField placeholder="E-mail" autoCapitalize="none" keyboardType="email-address"
        value={values.email} onChangeText={setValue('email')} />
      <TextField placeholder="Senha (mín. 6 caracteres)" secureTextEntry
        value={values.senha} onChangeText={setValue('senha')} />
      <Button titulo="Cadastrar" onPress={onCadastrar} loading={loading} />
      <LinkText titulo="Voltar ao login" onPress={voltar} />
    </FormContainer>
  );
}
