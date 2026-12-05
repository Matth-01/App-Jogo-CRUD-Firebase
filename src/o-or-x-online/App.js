import React, { useState } from 'react';
import { View, ActivityIndicator, SafeAreaView, StyleSheet } from 'react-native';
import { useAuth } from './src/hooks/useAuth';
import { useUserProfile } from './src/hooks/useUserProfile';
import { sair } from './src/services/authService';
import LoginScreen from './src/screens/LoginScreen';
import RegisterScreen from './src/screens/RegisterScreen';
import GameScreen from './src/screens/GameScreen';
import RankingScreen from './src/screens/RankingScreen';
import TopBar from './src/components/TopBar';
import TabBar from './src/components/TabBar';

const ABAS = [
  { chave: 'jogo', titulo: 'Jogo' },
  { chave: 'ranking', titulo: 'Ranking' },
];

export default function App() {
  const { user, carregando } = useAuth();
  const perfil = useUserProfile(user?.uid);
  const [aba, setAba] = useState('jogo');
  const [cadastrando, setCadastrando] = useState(false);

  if (carregando) {
    return <View style={st.centro}><ActivityIndicator size="large" /></View>;
  }

  if (!user) {
    return cadastrando
      ? <RegisterScreen voltar={() => setCadastrando(false)} />
      : <LoginScreen irCadastro={() => setCadastrando(true)} />;
  }

  return (
    <SafeAreaView style={st.container}>
      <TopBar nome={perfil?.nome || '...'} pontos={perfil?.pontos ?? 0} onSair={sair} />
      <View style={{ flex: 1 }}>
        {aba === 'jogo'
          ? <GameScreen user={user} perfil={perfil} />
          : <RankingScreen user={user} />}
      </View>
      <TabBar abas={ABAS} ativa={aba} onChange={setAba} />
    </SafeAreaView>
  );
}

const st = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fff', paddingTop: 30 },
  centro: { flex: 1, alignItems: 'center', justifyContent: 'center' },
});