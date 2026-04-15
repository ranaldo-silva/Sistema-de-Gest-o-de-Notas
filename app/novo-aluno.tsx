import React, { useState, useCallback } from 'react';
import { StyleSheet, View, Text, Alert, KeyboardAvoidingView, Platform, ScrollView } from 'react-native';
import { useRouter } from 'expo-router';
import { collection, addDoc } from 'firebase/firestore';
import { db } from './services/firebase';
import { useAuth } from './auth/AuthContext';
import { Input } from './components/Input';
import { Button } from './components/Button';

/**
 * TELA DE CADASTRO DE NOVO ALUNO
 * Aqui o professor insere o nome de um aluno para começar a gerenciar suas notas.
 */

export default function NovoAlunoScreen() {
  const [name, setName] = useState('');
  const [loading, setLoading] = useState(false);
  const [errorStatus, setErrorStatus] = useState<string | null>(null);
  const { user } = useAuth();
  const router = useRouter();

  // Função disparada ao clicar em "Criar Aluno"
  const handleCreate = useCallback(async () => {
    console.log('Iniciando cadastro de aluno no banco');
    setErrorStatus(null);

    // Validação básica de nome
    if (!name.trim()) {
      const msg = 'Ei, professor! Você esqueceu de digitar o nome do aluno.';
      setErrorStatus(msg);
      Alert.alert('Ops!', msg);
      return;
    }

    // Segurança: Precisamos garantir que o professor está logado
    if (!user) {
      const msg = 'Sessão expirada. Por favor, faça login novamente.';
      setErrorStatus(msg);
      Alert.alert('Atenção', msg);
      return;
    }

    setLoading(true);
    try {
      console.log('Salvando na coleção "alunos" para o professor:', user.uid);
      
      // Criamos um novo documento com as notas zeradas por padrão
      const docRef = await addDoc(collection(db, 'alunos'), {
        name: name.trim(),
        userId: user.uid, // Vincula o aluno ao professor atual
        cp1: 0,
        cp2: 0,
        cp3: 0,
        media: 0,
        createdAt: new Date(),
      });
      console.log('Aluno criado com sucesso! ID:', docRef.id);
      
      Alert.alert('Sucesso!', 'O aluno foi adicionado à sua lista.');
      if (Platform.OS === 'web') alert('Sucesso: Aluno cadastrado com sucesso!');
      
      router.back(); // Volta para a lista de alunos
    } catch (error: any) {
      console.error('Erro ao adicionar aluno:', error);
      const msg = 'Não conseguimos salvar o aluno agora. Verifique as regras do banco de dados.';
      setErrorStatus(msg);
      Alert.alert('Erro', msg);
      if (Platform.OS === 'web') alert('Erro: ' + msg);
    } finally {
      setLoading(false);
    }
  }, [name, user, router]);

  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      style={styles.container}
    >
      <ScrollView contentContainerStyle={styles.scrollContent}>
        <View style={styles.card}>
          {/* Mensagem de erro humanizada */}
          {errorStatus && (
            <View style={styles.errorContainer}>
              <Text style={styles.errorText}>{errorStatus}</Text>
            </View>
          )}

          <Text style={styles.instructions}>
            Preencha o nome do aluno abaixo para incluí-lo no seu sistema de gestão.
          </Text>
          
          <Input
            label="Nome Completo do Aluno"
            placeholder="Ex: Maria Oliveira"
            value={name}
            onChangeText={setName}
            autoFocus // Já abre o teclado direto no campo
          />

          <Button
            title={loading ? "Salvando..." : "Cadastrar Aluno"}
            onPress={handleCreate}
            disabled={loading}
            style={{ marginTop: 12 }}
          />

          <Button
            title="Cancelar e Voltar"
            variant="secondary"
            onPress={() => router.back()}
            disabled={loading}
            style={{ marginTop: 12 }}
          />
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
    padding: 24,
    justifyContent: 'center',
  },
  card: {
    backgroundColor: '#1f2937',
    borderRadius: 24,
    padding: 24,
    borderWidth: 1,
    borderColor: '#374151',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.3,
    shadowRadius: 20,
    elevation: 10,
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
  instructions: {
    color: '#94a3b8',
    fontSize: 16,
    marginBottom: 24,
    textAlign: 'center',
    lineHeight: 24,
  },
});
