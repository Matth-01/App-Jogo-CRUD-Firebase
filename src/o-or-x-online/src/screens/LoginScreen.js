import React from 'react';
import { Alert } from 'react-native';
import FormContainer from '../components/FormContainer';
import TextField from '../components/TextField';
import Button from '../components/Button';
import LinkText from '../components/LinkText';
import { useForm } from '../hooks/useForm';
import { useAsyncAction } from '../hooks/useAsyncAction';
import { validarLogin } from '../domain/validacao';
import { entrar } from '../services/authService';

export default function LoginScreen({ irCadastro }) {
  const { values, setValue } = useForm({ email: '', senha: '' });
  const { executar, loading } = useAsyncAction(entrar, 'Erro ao entrar');

  function onEntrar() {
    const erro = validarLogin(values);
    if (erro) return Alert.alert('Atenção', erro);
    executar(values);
  }

  return (
    <FormContainer titulo="Jogo da Velha">
      <TextField placeholder="E-mail" autoCapitalize="none" keyboardType="email-address"
        value={values.email} onChangeText={setValue('email')} />
      <TextField placeholder="Senha" secureTextEntry
        value={values.senha} onChangeText={setValue('senha')} />
      <Button titulo="Entrar" onPress={onEntrar} loading={loading} />
      <LinkText titulo="Não tem conta? Cadastre-se" onPress={irCadastro} />
    </FormContainer>
  );
}
