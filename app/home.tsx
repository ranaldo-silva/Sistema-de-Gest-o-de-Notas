import React, { useEffect, useState, useCallback } from 'react';
import { StyleSheet, Text, View, FlatList, Alert, TouchableOpacity, ActivityIndicator } from 'react-native';
import { useRouter } from 'expo-router';
import { collection, onSnapshot, query, deleteDoc, doc, where } from 'firebase/firestore';
import { db, auth } from './services/firebase';
import { CardAluno } from './components/CardAluno';
import { Ionicons } from '@expo/vector-icons';
import { useAuth } from './auth/AuthContext';
import { Platform } from 'react-native';

/**
 * TELA INICIAL (LISTA DE ALUNOS)
 * Exibe todos os alunos cadastrados pelo professor logado.
 * Os dados são atualizados em tempo real do banco de dados (Firestore).
 */

interface Aluno {
  id: string;
  name: string;
  media: number;
}

export default function HomeScreen() {
  const [alunos, setAlunos] = useState<Aluno[]>([]);
  const [loading, setLoading] = useState(true);
  const { user } = useAuth();
  const router = useRouter();

  // Busca os alunos no banco de dados assim que o professor loga
  useEffect(() => {
    if (!user) return;

    // Criamos uma consulta para pegar apenas os alunos deste professor (UID)
    const q = query(
      collection(db, 'alunos'),
      where('userId', '==', user.uid)
    );

    // Escutamos o banco de dados em tempo real
    const unsubscribe = onSnapshot(q, (snapshot) => {
      const data: Aluno[] = [];
      snapshot.forEach((doc) => {
        data.push({ id: doc.id, ...doc.data() } as Aluno);
      });
      setAlunos(data);
      setLoading(false);
    }, (error) => {
      console.error('Erro ao buscar alunos:', error);
      Alert.alert('Erro', 'Não foi possível carregar sua lista de alunos.');
      setLoading(false);
    });

    return unsubscribe;
  }, [user]);

  // Função para deletar um aluno (com confirmação)
  const handleDelete = useCallback((id: string, name: string) => {
    console.log('Pedido de exclusão para:', name);

    const performDelete = async () => {
      try {
        console.log('Removendo do Firestore...');
        await deleteDoc(doc(db, 'alunos', id));
        console.log('Aluno removido com sucesso');
      } catch (error: any) {
        console.error('Erro ao excluir:', error);
        Alert.alert('Erro', 'Ocorreu um problema ao tentar remover o aluno.');
        if (Platform.OS === 'web') alert('Erro ao deletar: ' + error.message);
      }
    };

    // Uso de confirmação nativa dependendo da plataforma (Web ou Mobile)
    if (Platform.OS === 'web') {
      const confirm = window.confirm(`Deseja realmente remover o aluno ${name}?`);
      if (confirm) performDelete();
    } else {
      Alert.alert(
        'Remover Aluno',
        `Tem certeza que deseja remover ${name}? esta ação não pode ser desfeita.`,
        [
          { text: 'Agora não', style: 'cancel' },
          { 
            text: 'Sim, remover', 
            onPress: performDelete,
            style: 'destructive'
          },
        ]
      );
    }
  }, []);

  // Navega para a tela de notas do aluno selecionado
  const handleAlunoPress = useCallback((id: string) => {
    router.push(`/aluno/${id}`);
  }, [router]);

  // Função para deslogar do app
  const handleLogout = useCallback(() => {
    auth.signOut();
    router.replace('/');
  }, [router]);

  if (loading) {
    return (
      <View style={styles.center}>
        <ActivityIndicator size="large" color="#3b82f6" />
      </View>
    );
  }

  return (
    <View style={styles.container}>
      {/* Cabeçalho com título e botão de sair */}
      <View style={styles.header}>
        <Text style={styles.title}>Meus Alunos</Text>
        <TouchableOpacity onPress={handleLogout} style={styles.logoutBtn}>
          <Ionicons name="log-out-outline" size={24} color="#94a3b8" />
          <Text style={styles.logoutText}>Sair</Text>
        </TouchableOpacity>
      </View>

      {/* Lista infinita de alunos */}
      <FlatList
        data={alunos}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <CardAluno
            name={item.name}
            media={item.media || 0}
            onPress={() => handleAlunoPress(item.id)}
            onDelete={() => handleDelete(item.id, item.name)}
          />
        )}
        ListEmptyComponent={
          <View style={styles.emptyContainer}>
            <Ionicons name="school-outline" size={64} color="#374151" />
            <Text style={styles.emptyText}>Você ainda não cadastrou nenhum aluno.</Text>
          </View>
        }
        contentContainerStyle={styles.list}
      />

      {/* Botão Flutuante (FAB) para adicionar novo aluno */}
      <TouchableOpacity
        style={styles.fab}
        onPress={() => router.push('/novo-aluno')}
        activeOpacity={0.8}
      >
        <Ionicons name="add" size={32} color="#fff" />
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#16213e',
  },
  center: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#16213e',
  },
  header: {
    padding: 24,
    paddingTop: 40,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#fff',
  },
  logoutBtn: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  logoutText: {
    color: '#94a3b8',
    marginLeft: 4,
    fontSize: 14,
  },
  list: {
    padding: 20,
    paddingBottom: 100,
  },
  emptyContainer: {
    alignItems: 'center',
    marginTop: 80,
  },
  emptyText: {
    color: '#94a3b8',
    textAlign: 'center',
    marginTop: 20,
    fontSize: 16,
    paddingHorizontal: 40,
  },
  fab: {
    position: 'absolute',
    bottom: 30,
    right: 30,
    backgroundColor: '#3b82f6',
    width: 64,
    height: 64,
    borderRadius: 32,
    justifyContent: 'center',
    alignItems: 'center',
    elevation: 8,
    shadowColor: '#3b82f6',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
  },
});
