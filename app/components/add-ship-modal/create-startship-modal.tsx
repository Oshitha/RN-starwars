import { colors } from '@config/colors';
import { Starship } from '@models/startship';
import { apiService } from '@services/starship-api';
import { useState } from 'react';
import {
  Alert,
  KeyboardAvoidingView,
  Modal,
  Platform,
  ScrollView,
  Text,
  TextInput,
  TouchableOpacity,
  View
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import LoadingSpinner from '../loading-spinner';
import { styles } from './styles';

interface CreateStartshipModalProps {
  visible: boolean;
  onClose: () => void;
  onSuccess: (item: Starship) => void;
}

export default function CreateStartshipModal({ visible, onClose, onSuccess }: CreateStartshipModalProps) {

  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState<Starship>({} as Starship);

  const handleSubmit = async () => {
    if (!formData.name || formData.name.trim() === '') {
      Alert.alert('Name is required');
      return;
    }

    try {
      setLoading(true);
      let newItem: Starship;

      newItem = await apiService.createStarship(formData as Starship);

      onSuccess(newItem);
      setFormData({} as Starship);
    } catch (error) {
      Alert.alert('Error', 'Failed to create item');
    } finally {
      setLoading(false);
    }
  };

  const handleClose = () => {
    setFormData({} as Starship);
    onClose();
  };

  return (
    <Modal visible={visible} animationType="slide" transparent={true}>
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        style={{ flex: 1 }}
        keyboardVerticalOffset={Platform.OS === 'ios' ? 0 : 20}
      >
        <SafeAreaView style={styles.modalOverlay} edges={['top', 'bottom']}>
          <View style={styles.modalContent}>
            <View style={styles.modalHeader}>
              <Text style={styles.modalTitle}>
                Create New Starship
              </Text>
              <TouchableOpacity onPress={handleClose} style={styles.closeButton}>
                <Text style={styles.closeButtonText}></Text>
              </TouchableOpacity>
            </View>

            <ScrollView
              style={styles.formContainer}
              showsVerticalScrollIndicator={false}
              keyboardShouldPersistTaps="handled"
              contentContainerStyle={{ paddingBottom: 20 }}
            >
              <View style={styles.inputGroup}>
                <Text style={styles.label}>Name *</Text>
                <TextInput
                  style={styles.input}
                  placeholder="Enter name"
                  placeholderTextColor={colors.dark_gray}
                  value={formData.name || ''}
                  onChangeText={(text) => setFormData({ ...formData, name: text })}
                />
              </View>

              <>
                <View style={styles.inputGroup}>
                  <Text style={styles.label}>Model</Text>
                  <TextInput
                    style={styles.input}
                    placeholder="Enter model"
                    placeholderTextColor={colors.dark_gray}
                    value={(formData as Starship).model || ''}
                    onChangeText={(text) => setFormData({ ...formData, model: text })}
                  />
                </View>
                <View style={styles.inputGroup}>
                  <Text style={styles.label}>Manufacturer</Text>
                  <TextInput
                    style={styles.input}
                    placeholder="Enter manufacturer"
                    placeholderTextColor={colors.dark_gray}
                    value={(formData as Starship).manufacturer || ''}
                    onChangeText={(text) => setFormData({ ...formData, manufacturer: text })}
                  />
                </View>
              </>

            </ScrollView>

            <View style={styles.buttonContainer}>
              <TouchableOpacity
                style={[styles.button, styles.cancelButton]}
                onPress={handleClose}
                disabled={loading}
              >
                <Text style={styles.cancelButtonText}>Cancel</Text>
              </TouchableOpacity>
              <TouchableOpacity
                style={[styles.button, styles.submitButton]}
                onPress={handleSubmit}
                disabled={loading}
              >
                {loading ? (
                  <LoadingSpinner size="small" color="#000" />
                ) : (
                  <Text style={styles.submitButtonText}>Create</Text>
                )}
              </TouchableOpacity>
            </View>
          </View>
        </SafeAreaView>
      </KeyboardAvoidingView>
    </Modal>
  );
}


