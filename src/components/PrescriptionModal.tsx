import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  Modal,
  TouchableOpacity,
  TextInput,
  ScrollView,
  Image,
  Alert,
  Dimensions,
  Button,
} from 'react-native';
import { Picker } from '@react-native-picker/picker';
import DatePicker from 'react-native-date-picker';


const { width } = Dimensions.get('window');

interface PrescriptionModalProps {
  visible: boolean;
  onClose: () => void;
  onSave: (prescriptionData: {
    name: string;
    type: 'prescription' | 'lab-report' | 'x-ray' | 'medicine' | 'other';
    status: 'active' | 'completed' | 'expired';
    notes: string;
    takingTime: string;
    startingDate: Date;
    takingDays: number;
  }) => void;
  uploadedImage: any;
}

const PrescriptionModal: React.FC<PrescriptionModalProps> = ({
  visible,
  onClose,
  onSave,
  uploadedImage,
}) => {
  const [name, setName] = useState('');
  const [type, setType] = useState<'prescription' | 'lab-report' | 'x-ray' | 'medicine' | 'other'>('prescription');
  const [status, setStatus] = useState<'active' | 'completed' | 'expired'>('active');
  const [notes, setNotes] = useState('');
  const [startingDate, setStartingDate] = useState(new Date());
  const [takingTime, setTakingTime] = useState('');
  const [takingDays, setTakingDays] = useState(1);  

  const [showStartingDatePicker, setShowStartingDatePicker] = useState(false);
  const [showTimePicker, setShowTimePicker] = useState(false);

  const handleSave = () => {
    if (!name.trim()) {
      Alert.alert('Error', 'Please enter a prescription name');
      return;
    }

   

    onSave({
      name: name.trim(),
      type,
      status,
      notes: notes.trim(),
      takingTime,
      startingDate , 
      takingDays
    });

    handleClose();
  };

  const handleClose = () => {
    // Reset form when closing
    setName('');
    setType('prescription');
    setStatus('active');
    setNotes('');
      setTakingTime('');
    setStartingDate(new Date());
    setTakingDays(0);
    onClose();
  };

  return (
    <Modal
      visible={visible}
      animationType="slide"
      transparent={true}
      onRequestClose={handleClose}
    >
      <View style={styles.overlay}>
        <View style={styles.modalContainer}>
          <View style={styles.modalHeader}>
            <Text style={styles.modalTitle}>Prescription Details</Text>
            <TouchableOpacity onPress={handleClose} style={styles.closeButton}>
              <Text style={styles.closeButtonText}>✕</Text>
            </TouchableOpacity>
          </View>

          <ScrollView style={styles.modalContent} showsVerticalScrollIndicator={false}>
            {/* Uploaded Image Preview */}
            {uploadedImage && (
              <View style={styles.imageContainer}>
                <Image
                  source={{ uri: uploadedImage.secure_url }}
                  style={styles.uploadedImage}
                  resizeMode="contain"
                />
                <Text style={styles.imageLabel}>Uploaded Image</Text>
              </View>
            )}

            {/* Form Fields */}
            <View style={styles.formGroup}>
              <Text style={styles.label}>Prescription Name *</Text>
              <TextInput
                style={styles.textInput}
                value={name}
                onChangeText={setName}
                placeholder="Enter prescription name"
                placeholderTextColor="#9CA3AF"
              />
            </View>

            <View style={styles.formGroup}>
              <Text style={styles.label}>Note</Text>
              <TextInput
                style={[styles.textInput, styles.textArea]}
                value={notes}
                onChangeText={setNotes}
                placeholder="Enter any additional notes"
                placeholderTextColor="#9CA3AF"
                multiline
                numberOfLines={4}
                textAlignVertical="top"
              />
            </View>

            <View style={styles.formGroup}>
              <Text style={styles.label}>Type </Text>
              <View style={styles.pickerContainer}>
                <Picker
                  selectedValue={type}
                  onValueChange={(itemValue) => setType(itemValue)}
                  style={styles.picker}
                >
                  <Picker.Item label="Medicine" value="medicine" />
                  <Picker.Item label="Prescription" value="prescription" />
                  <Picker.Item label="Lab Report" value="lab-report" />
                  <Picker.Item label="X-Ray" value="x-ray" />
                  <Picker.Item label="Other" value="other" />
                </Picker>
              </View>
            </View>

            <View style={styles.formGroup}>
              <Text style={styles.label}>Status</Text>
              <View style={styles.pickerContainer}>
                <Picker
                  selectedValue={status}
                  onValueChange={(itemValue) => setStatus(itemValue)}
                  style={styles.picker}
                >
                  <Picker.Item label="Active" value="active" />
                  <Picker.Item label="Completed" value="completed" />
                  <Picker.Item label="Expired" value="expired" />
                </Picker>
              </View>
            </View>

{type === 'medicine' && (
  <>
            <View style={styles.formGroup}>
      <Button  title="Set Starting & Taking Time" onPress={() => setShowStartingDatePicker(true)} />
      <DatePicker
        modal
        open={showStartingDatePicker}
        date={startingDate}
        onConfirm={(date) => {
          setShowStartingDatePicker(false)
          setStartingDate(date)
          setTakingTime(date.getHours() + ':' + date.getMinutes())
        }}
        onCancel={() => {
          setShowStartingDatePicker(false)
        }}
      />
    </View>

           
    </>)}

          </ScrollView>

          <View style={styles.modalFooter}>
            <TouchableOpacity style={styles.cancelButton} onPress={handleClose}>
              <Text style={styles.cancelButtonText}>Cancel</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.saveButton} onPress={handleSave}>
              <Text style={styles.saveButtonText}>Save Prescription</Text>
            </TouchableOpacity>
          </View>
        </View>
      </View>
    </Modal>
  );
};

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  modalContainer: {
    width: width * 0.9,
    maxHeight: '80%',
    backgroundColor: '#FFFFFF',
    borderRadius: 20,
    overflow: 'hidden',
  },
  modalHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 20,
    borderBottomWidth: 1,
    borderBottomColor: '#E5E7EB',
  },
  modalTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#1F2937',
  },
  closeButton: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: '#F3F4F6',
    alignItems: 'center',
    justifyContent: 'center',
  },
  closeButtonText: {
    fontSize: 18,
    color: '#6B7280',
  },
  modalContent: {
    padding: 20,
  },
  imageContainer: {
    alignItems: 'center',
    marginBottom: 20,
  },
  uploadedImage: {
    width: 200,
    height: 150,
    borderRadius: 12,
    marginBottom: 8,
  },
  imageLabel: {
    fontSize: 14,
    color: '#6B7280',
    fontWeight: '500',
  },
  formGroup: {
    marginBottom: 20,
  },
  label: {
    fontSize: 16,
    fontWeight: '600',
    color: '#374151',
    marginBottom: 8,
  },
  textInput: {
    borderWidth: 1,
    borderColor: '#D1D5DB',
    borderRadius: 8,
    padding: 12,
    fontSize: 16,
    color: '#1F2937',
    backgroundColor: '#FFFFFF',
  },
  textArea: {
    height: 100,
  },
  pickerContainer: {
    borderWidth: 1,
    borderColor: '#D1D5DB',
    borderRadius: 8,
    backgroundColor: '#FFFFFF',
  },
  picker: {
    height: 50,
    color: '#000',
  },
  modalFooter: {
    flexDirection: 'row',
    padding: 20,
    borderTopWidth: 1,
    borderTopColor: '#E5E7EB',
    gap: 12,
  },
  cancelButton: {
    flex: 1,
    backgroundColor: '#F3F4F6',
    paddingVertical: 14,
    borderRadius: 8,
    alignItems: 'center',
  },
  cancelButtonText: {
    color: '#374151',
    fontSize: 16,
    fontWeight: '600',
  },
  saveButton: {
    flex: 1,
    backgroundColor: '#3B82F6',
    paddingVertical: 14,
    borderRadius: 8,
    alignItems: 'center',
  },
  saveButtonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '600',
  },
});

export default PrescriptionModal;
