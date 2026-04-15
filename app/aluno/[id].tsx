import React, { useEffect, useState, useCallback, useMemo } from 'react';
import { StyleSheet, View, Text, Alert, KeyboardAvoidingView, Platform, ScrollView, ActivityIndicator } from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { doc, getDoc, updateDoc } from 'firebase/firestore';
import { db } from '../services/firebase';
import { Input } from '../components/Input';
import { Button } from '../components/Button';

/**
 * TELA DE GESTÃO DE NOTAS (DETALHES DO ALUNO)
 * Onde o professor pode visualizar, editar o nome e gerenciar os CheckPoints.
 * Calcula a média automaticamente e exibe o status de aprovação.
 */

export default function AlunoGradesScreen() {
  const { id } = useLocalSearchParams<{ id: string }>(); // Pega o ID do aluno da URL
  const [name, setName] = useState('');
  const [cp1, setCp1] = useState('0');
  const [cp2, setCp2] = useState('0');
  const [cp3, setCp3] = useState('0');
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const router = useRouter();

  // Busca as informações do aluno assim que entramos na tela
  useEffect(() => {
    const fetchAluno = async () => {
      if (!id) return;
      try {
        console.log('Buscando detalhes do aluno no banco...');
        const docRef = doc(db, 'alunos', id);
        const docSnap = await getDoc(docRef);
        
        if (docSnap.exists()) {
          const data = docSnap.data();
          setName(data.name);
          setCp1(String(data.cp1 || 0));
          setCp2(String(data.cp2 || 0));
          setCp3(String(data.cp3 || 0));
        } else {
          Alert.alert('Erro', 'Este aluno parece não existir no sistema.');
          router.back();
        }
      } catch (error) {
        console.error('Erro ao buscar aluno:', error);
        Alert.alert('Erro', 'Não conseguimos carregar os dados deste aluno.');
      } finally {
        setLoading(false);
      }
    };

    fetchAluno();
  }, [id, router]);

  /**
   * CÁLCULO DE MÉDIA DINÂMICO
   * O 'useMemo' garante que a média seja recalculada instantaneamente 
   * sempre que o professor mudar qualquer valor de CP.
   */
  const media = useMemo(() => {
    const n1 = parseFloat(cp1) || 0;
    const n2 = parseFloat(cp2) || 0;
    const n3 = parseFloat(cp3) || 0;
    return ((n1 + n2 + n3) / 3).toFixed(2); // Retorna com 2 casas decimais
  }, [cp1, cp2, cp3]);

  // Regra de Aprovação: Média 6.0 ou superior
  const isApproved = parseFloat(media) >= 6;

  // Salva as alterações (Nome e Notas) no Firebase
  const handleSave = useCallback(async () => {
    if (!id) return;
    
    // Validação de nome
    if (!name.trim()) {
      Alert.alert('Atenção', 'O nome do aluno não pode ficar em branco.');
      return;
    }

    setSaving(true);
    try {
      console.log('Atualizando dados no Firestore...');
      const docRef = doc(db, 'alunos', id);
      await updateDoc(docRef, {
        name: name.trim(),
        cp1: parseFloat(cp1) || 0,
        cp2: parseFloat(cp2) || 0,
        cp3: parseFloat(cp3) || 0,
        media: parseFloat(media),
      });
      
      Alert.alert('Sucesso!', 'Os dados do aluno foram atualizados.');
      if (Platform.OS === 'web') alert('Sucesso: Aluno atualizado com sucesso!');
      
      router.back();
    } catch (error: any) {
      console.error('Erro ao salvar notas:', error);
      Alert.alert('Erro', 'Houve um problema ao salvar as alterações.');
      if (Platform.OS === 'web') alert('Erro ao salvar: ' + error.message);
    } finally {
      setSaving(false);
    }
  }, [id, name, cp1, cp2, cp3, media, router]);

  if (loading) {
    return (
      <View style={styles.center}>
        <ActivityIndicator size="large" color="#3b82f6" />
      </View>
    );
  }

  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      style={styles.container}
    >
      <ScrollView contentContainerStyle={styles.scrollContent}>
        <View style={styles.header}>
          <Text style={styles.subtitle}>Gerencie o nome e as notas de cada CheckPoint</Text>
        </View>

        <View style={styles.card}>
          <Input
            label="Nome do Aluno"
            placeholder="Nome Completo"
            value={name}
            onChangeText={setName}
          />
          
          <View style={styles.divider} />

          {/* Campos para entrada dos CheckPoints */}
          <Input
            label="Check Point 1"
            placeholder="0.0"
            value={cp1}
            onChangeText={setCp1}
            keyboardType="numeric"
          />
          <Input
            label="Check Point 2"
            placeholder="0.0"
            value={cp2}
            onChangeText={setCp2}
            keyboardType="numeric"
          />
          <Input
            label="Check Point 3"
            placeholder="0.0"
            value={cp3}
            onChangeText={setCp3}
            keyboardType="numeric"
          />

          {/* Resultado da Média e Status de Aprovação */}
          <View style={styles.statusContainer}>
             <View style={styles.mediaRow}>
                <Text style={styles.mediaLabel}>Média Final:</Text>
                <Text style={[styles.mediaValue, isApproved ? styles.success : styles.error]}>
                  {media}
                </Text>
             </View>
             
             {/* Badge Visual: Verde para Aprovado, Vermelho para Reprovado */}
             <View style={[styles.statusBadge, isApproved ? styles.successBg : styles.errorBg]}>
                <Text style={styles.statusText}>
                  {isApproved ? 'ALUNO APROVADO' : 'ALUNO REPROVADO'}
                </Text>
             </View>
          </View>

          <Button
            title={saving ? "Ficando salvo..." : "Salvar Alterações"}
            onPress={handleSave}
            disabled={saving}
            style={{ marginTop: 24 }}
          />

          <Button
            title="Voltar sem Salvar"
            variant="secondary"
            onPress={() => router.back()}
            disabled={saving}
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
  center: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#16213e',
  },
  scrollContent: {
    flexGrow: 1,
    padding: 24,
  },
  header: {
    marginBottom: 24,
    alignItems: 'center',
  },
  subtitle: {
    fontSize: 16,
    color: '#94a3b8',
    textAlign: 'center',
    lineHeight: 22,
  },
  card: {
    backgroundColor: '#1f2937',
    borderRadius: 24,
    padding: 24,
    borderWidth: 1,
    borderColor: '#374151',
  },
  divider: {
    height: 1,
    backgroundColor: '#374151',
    marginVertical: 16,
  },
  statusContainer: {
    marginTop: 16,
    paddingTop: 16,
    borderTopWidth: 1,
    borderTopColor: '#374151',
    alignItems: 'center',
  },
  mediaRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    width: '100%',
    alignItems: 'center',
    marginBottom: 12,
  },
  mediaLabel: {
    fontSize: 18,
    color: '#fff',
    fontWeight: '600',
  },
  mediaValue: {
    fontSize: 28,
    fontWeight: 'bold',
  },
  statusBadge: {
    width: '100%',
    padding: 12,
    borderRadius: 12,
    alignItems: 'center',
  },
  statusText: {
    color: '#fff',
    fontWeight: 'bold',
    fontSize: 14,
    letterSpacing: 1,
  },
  success: {
    color: '#10b981',
  },
  error: {
    color: '#ef4444',
  },
  successBg: {
    backgroundColor: '#10b981',
  },
  errorBg: {
    backgroundColor: '#ef4444',
  },
});
