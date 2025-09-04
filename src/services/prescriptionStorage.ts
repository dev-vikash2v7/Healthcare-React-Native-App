import AsyncStorage from '@react-native-async-storage/async-storage';
import Api from '../utils/api';

export interface StoredPrescription {
  _id: string;
  userId: string;
  name: string;
  type: 'prescription' | 'lab-report' | 'x-ray' | 'other';
  status: 'active' | 'completed' | 'expired';
  notes?: string;
  reminderDate: string;
  url: string;
  format?: string;
  bytes: number;
  uploadDate: string;
  createdAt: string;
  updatedAt: string;

  startingDate: string;
  takingDays: number;
  takingTime: string;

}


class PrescriptionStorageService {
  
  async savePrescription(prescriptionData: {
    name: string;
    type: 'prescription' | 'lab-report' | 'x-ray' |'medicine'| 'other';
    status?: 'active' | 'completed' | 'expired';
    notes?: string;
    cloudinaryData: any;
    takingTime: string;
    startingDate: Date;
    takingDays: number;
  }): Promise<StoredPrescription> {
    try {
      const prescription = {
        name: prescriptionData.name,
        type: prescriptionData.type,
        status: prescriptionData.status || 'active',
        notes: prescriptionData.notes || '',
        startingDate: prescriptionData.startingDate.toDateString(),
        takingDays: prescriptionData.takingDays,
        takingTime: prescriptionData.takingTime,

        url: prescriptionData.cloudinaryData.secure_url,
        format: prescriptionData.cloudinaryData.format,
        bytes: prescriptionData.cloudinaryData.bytes,
      };
      // console.log('Saving prescription:', prescription);

      const response = await Api.post('/prescriptions', prescription , {
        'Authorization': `Bearer ${await AsyncStorage.getItem('authToken')}`
      });

      if (response.success == false) {
        throw new Error(response.message || 'Failed to save prescription');
      }

      console.log('Save prescription response:', response);
      return response.data;

    } catch (error) {
      console.error('Error saving prescription:', error);
      throw new Error('Failed to save prescription');
    }
  }

  async getAllPrescriptions( ): Promise<StoredPrescription[]> {
    const token = await AsyncStorage.getItem('authToken');
    try {
      const response = await Api.get('/prescriptions' , {
        'Authorization': `Bearer ${token}`
      });
      console.log('Get prescriptions response:', response);
      return response.data;
    } catch (error) {
      console.error('Error getting prescriptions:', error);
      return [];
    }

  }

  async deletePrescription(prescriptionId: string): Promise<void> {
    const token = await AsyncStorage.getItem('authToken');
    try {
      const response = await Api.delete(`/prescriptions/${prescriptionId}` , {
        'Authorization': `Bearer ${token}`
      });
      console.log('Delete prescription response:', response);
      if (response.success == false) {
        throw new Error(response.message || 'Failed to delete prescription');
      }
    } catch (error) {
      console.error('Error deleting prescriptions:', error);
      throw new Error('Failed to delete prescription');
    }
  }


  formatFileSize(bytes: number): string {
    if (bytes < 1024) return bytes + ' B';
    if (bytes < 1024 * 1024) return (bytes / 1024).toFixed(1) + ' KB';
    return (bytes / (1024 * 1024)).toFixed(1) + ' MB';
  }

  formatUploadDate(dateString: string): string {
    const date = new Date(dateString);
    return date.toLocaleDateString() ;
  }
  formatUploadTime(dateString: string): string {
    const date = new Date(dateString);
    return date.toLocaleTimeString([], { 
      hour: '2-digit', 
      minute: '2-digit' 
    });
  }
}

export default new PrescriptionStorageService();
