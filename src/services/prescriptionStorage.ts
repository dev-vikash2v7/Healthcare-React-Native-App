import AsyncStorage from '@react-native-async-storage/async-storage';

export interface StoredPrescription {
  id: string;
  publicId: string;
  secureUrl: string;
  originalFilename: string;
  format: string;
  bytes: number;
  uploadDate: string;
  thumbnail?: string;
}

class PrescriptionStorageService {
  private storageKey = 'uploaded_prescriptions';

  async savePrescription(cloudinaryData: any): Promise<void> {
    try {
      const prescription: StoredPrescription = {
        id: `prescription_${Date.now()}`,
        publicId: cloudinaryData.public_id,
        secureUrl: cloudinaryData.secure_url,
        originalFilename: cloudinaryData.original_filename || 'prescription',
        format: cloudinaryData.format,
        bytes: cloudinaryData.bytes,
        uploadDate: new Date().toISOString(),
        thumbnail: cloudinaryData.secure_url // Use same URL for thumbnail for now
      };

      const existingPrescriptions = await this.getAllPrescriptions();
      const updatedPrescriptions = [prescription, ...existingPrescriptions];
      
      await AsyncStorage.setItem(
        this.storageKey, 
        JSON.stringify(updatedPrescriptions)
      );
    } catch (error) {
      console.error('Error saving prescription:', error);
      throw new Error('Failed to save prescription');
    }
  }

  async getAllPrescriptions(): Promise<StoredPrescription[]> {
    try {
      const stored = await AsyncStorage.getItem(this.storageKey);
      return stored ? JSON.parse(stored) : [];
    } catch (error) {
      console.error('Error getting prescriptions:', error);
      return [];
    }
  }

  async deletePrescription(id: string): Promise<void> {
    try {
      const prescriptions = await this.getAllPrescriptions();
      const filtered = prescriptions.filter(p => p.id !== id);
      await AsyncStorage.setItem(this.storageKey, JSON.stringify(filtered));
    } catch (error) {
      console.error('Error deleting prescription:', error);
      throw new Error('Failed to delete prescription');
    }
  }

  async clearAllPrescriptions(): Promise<void> {
    try {
      await AsyncStorage.removeItem(this.storageKey);
    } catch (error) {
      console.error('Error clearing prescriptions:', error);
      throw new Error('Failed to clear prescriptions');
    }
  }

  formatFileSize(bytes: number): string {
    if (bytes < 1024) return bytes + ' B';
    if (bytes < 1024 * 1024) return (bytes / 1024).toFixed(1) + ' KB';
    return (bytes / (1024 * 1024)).toFixed(1) + ' MB';
  }

  formatUploadDate(dateString: string): string {
    const date = new Date(dateString);
    return date.toLocaleDateString() + ' ' + date.toLocaleTimeString([], { 
      hour: '2-digit', 
      minute: '2-digit' 
    });
  }
}

export default new PrescriptionStorageService();
