import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { useTheme } from '../context/ThemeContext';
import { CustomModal } from './CustomModal';
import { AppButton } from './AppButton';

interface ConfirmationDialogProps {
  visible: boolean;
  title: string;
  message: string;
  confirmLabel?: string;
  cancelLabel?: string;
  destructive?: boolean;
  onConfirm: () => void;
  onCancel: () => void;
}

export const ConfirmationDialog: React.FC<ConfirmationDialogProps> = ({
  visible,
  title,
  message,
  confirmLabel = 'Confirm',
  cancelLabel = 'Cancel',
  destructive = false,
  onConfirm,
  onCancel,
}) => {
  const { theme } = useTheme();

  return (
    <CustomModal visible={visible} onClose={onCancel} title={title}>
      <Text style={[theme.typography.body, { color: theme.colors.textSecondary, marginBottom: 20 }]}>
        {message}
      </Text>
      <View style={styles.actions}>
        <AppButton
          title={cancelLabel}
          onPress={onCancel}
          variant="outline"
          size="sm"
          style={styles.btn}
        />
        <AppButton
          title={confirmLabel}
          onPress={onConfirm}
          variant={destructive ? 'danger' : 'primary'}
          size="sm"
          style={styles.btn}
        />
      </View>
    </CustomModal>
  );
};

const styles = StyleSheet.create({
  actions: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
    gap: 10,
  },
  btn: {
    minWidth: 96,
  },
});
