import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { useTheme } from '../../context/ThemeContext';
import { useAuth } from '../../context/AuthContext';
import { useAppData } from '../../context/AppDataContext';
import { AppButton, AppCard, AppHeader, AppTextInput, CustomModal, EmptyState } from '../../components';
import { formatDisplayDate } from '../../utils/dateUtils';
import { JournalEntry } from '../../types';

export const JournalScreen: React.FC<{ navigation: any }> = ({ navigation }) => {
  const { theme } = useTheme();
  const { user } = useAuth();
  const { journalEntries, addJournalEntry, updateJournalEntry, deleteJournalEntry } = useAppData();

  const [modalVisible, setModalVisible] = useState(false);
  const [editing, setEditing] = useState<JournalEntry | null>(null);
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');

  const openNew = () => {
    setEditing(null);
    setTitle('');
    setContent('');
    setModalVisible(true);
  };

  const openEdit = (entry: JournalEntry) => {
    setEditing(entry);
    setTitle(entry.title);
    setContent(entry.content);
    setModalVisible(true);
  };

  const handleSave = async () => {
    if (!user || !title.trim() || !content.trim()) return;
    const now = new Date().toISOString();
    if (editing) {
      await updateJournalEntry({ ...editing, title: title.trim(), content: content.trim(), updatedAt: now });
    } else {
      await addJournalEntry({
        id: `jrn_${Date.now()}`,
        userId: user.id,
        title: title.trim(),
        content: content.trim(),
        createdAt: now,
        updatedAt: now,
      });
    }
    setModalVisible(false);
  };

  return (
    <SafeAreaView style={[styles.safe, { backgroundColor: theme.colors.background }]}>
      <AppHeader
        title="Private Journal"
        subtitle="Never included in shared reports"
        onBack={() => navigation.goBack()}
        rightAction={<AppButton title="New" size="sm" onPress={openNew} />}
      />
      <ScrollView contentContainerStyle={styles.scroll}>
        {journalEntries.length === 0 ? (
          <EmptyState
            icon="book-outline"
            title="Your private space"
            description="Write reflections on your day, boundaries, or what helped you recharge."
            actionLabel="Write First Entry"
            onAction={openNew}
          />
        ) : (
          journalEntries.map((entry) => (
            <AppCard key={entry.id} style={styles.card}>
              <View style={styles.topRow}>
                <Text style={[theme.typography.subtitle, { color: theme.colors.textPrimary, flex: 1 }]}>
                  {entry.title}
                </Text>
                <View style={styles.icons}>
                  <TouchableOpacity onPress={() => openEdit(entry)} style={{ marginRight: 12 }}>
                    <Ionicons name="create-outline" size={18} color={theme.colors.primary} />
                  </TouchableOpacity>
                  <TouchableOpacity onPress={() => deleteJournalEntry(entry.id)}>
                    <Ionicons name="trash-outline" size={18} color={theme.colors.highRisk} />
                  </TouchableOpacity>
                </View>
              </View>
              <Text style={[theme.typography.small, { color: theme.colors.textSecondary, marginBottom: 6 }]}>
                {formatDisplayDate(entry.createdAt)}
              </Text>
              <Text style={[theme.typography.body, { color: theme.colors.textPrimary }]}>
                {entry.content}
              </Text>
            </AppCard>
          ))
        )}
      </ScrollView>

      <CustomModal
        visible={modalVisible}
        onClose={() => setModalVisible(false)}
        title={editing ? 'Edit Reflection' : 'New Reflection'}
      >
        <AppTextInput label="Title" placeholder="Today's reflection" value={title} onChangeText={setTitle} />
        <AppTextInput
          label="Reflection"
          placeholder="Write freely..."
          value={content}
          onChangeText={setContent}
          multiline
        />
        <AppButton title="Save Entry" onPress={handleSave} />
      </CustomModal>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safe: { flex: 1 },
  scroll: { padding: 16, paddingBottom: 32 },
  card: { marginBottom: 12 },
  topRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  icons: { flexDirection: 'row', alignItems: 'center' },
});
