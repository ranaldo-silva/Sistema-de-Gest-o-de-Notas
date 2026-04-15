import React, { useState } from 'react';
import { StyleSheet, Text, View, KeyboardAvoidingView, Platform, Alert, ScrollView } from 'react-native';
import { useRouter } from 'expo-router';
import { signInWithEmailAndPassword, createUserWithEmailAndPassword } from 'firebase/auth';
import { auth } from './services/firebase';
import { Input } from './components/Input';
import { Button } from './components/Button';

/**
 * TELA DE LOGIN
 * Primeira tela que o professor vê. Responsável por autenticar usuários 
 * ou criar novas contas utilizando E-mail e Senha.
 */

export default function LoginScreen() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [errorStatus, setErrorStatus] = useState<string | null>(null);
  const router = useRouter();

  // Função para entrar no sistema
  const handleLogin = async () => {
    console.log('Tentativa de login iniciada');
    setErrorStatus(null);
    if (!email || !password) {
      const msg = 'Por favor, preencha todos os campos.';
      setErrorStatus(msg);
      Alert.alert('Erro', msg);
      return;
    }

    setLoading(true);
    try {
      // Tenta autenticar no Firebase
      const userCredential = await signInWithEmailAndPassword(auth, email, password);
      console.log('Login realizado com sucesso:', userCredential.user.uid);
      router.replace('/home'); // Vai para a tela principal
    } catch (error: any) {
      console.error('Erro de Login:', error);
      let msg = 'Erro ao entrar. Tente novamente.';

      // Traduz os códigos de erro do Firebase para frases amigáveis
      switch (error.code) {
        case 'auth/invalid-credential':
          msg = 'E-mail ou senha incorretos.';
          break;
        case 'auth/user-not-found':
          msg = 'Usuário não encontrado.';
          break;
        case 'auth/wrong-password':
          msg = 'Senha incorreta.';
          break;
        case 'auth/invalid-email':
          msg = 'O formato do e-mail é inválido.';
          break;
        case 'auth/network-request-failed':
          msg = 'Falha na conexão. Verifique sua internet.';
          break;
        default:
          msg = error.message || 'Erro desconhecido';
      }

      setErrorStatus(msg);
      Alert.alert('Erro de Login', msg);
      if (Platform.OS === 'web') alert('Erro de Login: ' + msg);
    } finally {
      setLoading(false);
    }
  };

  // Função para criar uma nova conta de professor
  const handleSignUp = async () => {
    console.log('Iniciando cadastro de novo usuário');
    setErrorStatus(null);
    if (!email || !password) {
      const msg = 'Por favor, preencha todos os campos.';
      setErrorStatus(msg);
      Alert.alert('Erro', msg);
      return;
    }

    setLoading(true);
    try {
      // Tenta criar o usuário no Firebase Auth
      const userCredential = await createUserWithEmailAndPassword(auth, email, password);
      console.log('Conta criada com sucesso:', userCredential.user.uid);
      Alert.alert('Sucesso', 'Conta criada com sucesso!');
      if (Platform.OS === 'web') alert('Sucesso: Sua conta foi criada!');
      router.replace('/home');
    } catch (error: any) {
      console.error('Erro no cadastro:', error);
      let msg = 'Erro ao criar conta. Tente novamente.';
      
      // Tradução humanizada dos erros de cadastro
      switch (error.code) {
        case 'auth/email-already-in-use':
          msg = 'Este e-mail já está sendo usado por outro professor.';
          break;
        case 'auth/invalid-email':
          msg = 'O formato do e-mail digitado é inválido.';
          break;
        case 'auth/weak-password':
          msg = 'A senha é muito fraca. Digite ao menos 6 caracteres.';
          break;
        default:
          msg = error.message || 'Erro desconhecido';
      }

      setErrorStatus(msg);
      Alert.alert('Erro ao criar conta', msg);
      if (Platform.OS === 'web') alert('Erro ao criar conta: ' + msg);
    } finally {
      setLoading(false);
    }
  };

  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      style={styles.container}
    >
      <ScrollView contentContainerStyle={styles.scrollContent}>
        <View style={styles.header}>
          <Text style={styles.title}>Bem-vindo, Professor!</Text>
          <Text style={styles.subtitle}>Sistema de Gestão de Notas</Text>
        </View>

        <View style={styles.form}>
          {/* Mostra mensagem de erro se houver uma */}
          {errorStatus && (
            <View style={styles.errorContainer}>
              <Text style={styles.errorText}>{errorStatus}</Text>
            </View>
          )}

          <Input
            label="E-mail"
            placeholder="seu@email.com"
            value={email}
            onChangeText={setEmail}
            keyboardType="email-address"
            autoCapitalize="none"
          />
          <Input
            label="Senha"
            placeholder="Sua senha secreta"
            value={password}
            onChangeText={setPassword}
            secureTextEntry
          />

          <Button
            title={loading ? "Verificando..." : "Entrar no Sistema"}
            onPress={handleLogin}
            disabled={loading}
          />
          
          <View style={styles.footer}>
            <Text style={styles.footerText}>Novo por aqui?</Text>
            <Button
              title="Cadastrar-se Agora"
              variant="secondary"
              onPress={handleSignUp}
              disabled={loading}
              style={{ marginTop: 12 }}
            />
          </View>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#16213e',
  },
  scrollContent: {
    flexGrow: 1,
    justifyContent: 'center',
    padding: 24,
  },
  header: {
    alignItems: 'center',
    marginBottom: 48,
  },
  title: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#fff',
    letterSpacing: 1,
    textAlign: 'center',
  },
  subtitle: {
    fontSize: 16,
    color: '#94a3b8',
    marginTop: 8,
  },
  form: {
    width: '100%',
  },
  errorContainer: {
    backgroundColor: '#fee2e2',
    padding: 12,
    borderRadius: 8,
    marginBottom: 16,
    borderWidth: 1,
    borderColor: '#ef4444',
  },
  errorText: {
    color: '#b91c1c',
    fontSize: 14,
    textAlign: 'center',
  },
  footer: {
    marginTop: 32,
    alignItems: 'center',
  },
  footerText: {
    color: '#94a3b8',
    fontSize: 14,
  },
});
