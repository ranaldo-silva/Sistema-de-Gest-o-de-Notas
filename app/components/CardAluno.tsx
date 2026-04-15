import React from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

interface CardAlunoProps {
  name: string;
  media: number;
  onPress: () => void;
  onDelete: () => void;
}

export const CardAluno: React.FC<CardAlunoProps> = ({ name, media, onPress, onDelete }) => {
  const isApproved = media >= 6;

  return (
    <TouchableOpacity style={styles.card} onPress={onPress} activeOpacity={0.7}>
      <View style={styles.leftContent}>
        <View style={styles.avatar}>
          <Ionicons name="person-outline" size={24} color="#fff" />
        </View>
        <View style={styles.info}>
          <Text style={styles.name}>{name}</Text>
          <View style={styles.statusRow}>
            <Text style={styles.mediaLabel}>Média: {media.toFixed(1)}</Text>
            <View style={[styles.badge, isApproved ? styles.approvedBadge : styles.reprovedBadge]}>
              <Text style={styles.badgeText}>
                {isApproved ? 'APROVADO' : 'REPROVADO'}
              </Text>
            </View>
          </View>
        </View>
      </View>
      <TouchableOpacity onPress={onDelete} style={styles.deleteButton}>
        <Ionicons name="trash-outline" size={24} color="#ef4444" />
      </TouchableOpacity>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#1f2937',
    borderRadius: 20,
    padding: 16,
    marginBottom: 16,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    borderWidth: 1,
    borderColor: '#374151',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 10,
    elevation: 4,
  },
  leftContent: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  avatar: {
    backgroundColor: '#3b82f6',
    width: 48,
    height: 48,
    borderRadius: 24,
    justifyContent: 'center',
    alignItems: 'center',
  },
  info: {
    marginLeft: 16,
    flex: 1,
  },
  name: {
    color: '#fff',
    fontSize: 18,
    fontWeight: 'bold',
  },
  statusRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 4,
  },
  mediaLabel: {
    color: '#94a3b8',
    fontSize: 14,
    marginRight: 10,
  },
  badge: {
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: 6,
  },
  approvedBadge: {
    backgroundColor: 'rgba(16, 185, 129, 0.2)',
  },
  reprovedBadge: {
    backgroundColor: 'rgba(239, 68, 68, 0.2)',
  },
  badgeText: {
    fontSize: 10,
    fontWeight: 'bold',
    color: '#fff',
  },
  deleteButton: {
    padding: 8,
  },
});
