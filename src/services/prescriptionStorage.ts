import Api from '../utils/api';

export interface StoredPrescription {
  _id: string;
  userId: string;
  name: string;
  type: 'prescription' | 'lab-report' | 'x-ray' | 'other';
  status: 'active' | 'completed' | 'expired';
  notes?: string;
  reminderDate: string;
  publicId: string;
  url: string;
  originalFilename?: string;
  format?: string;
  bytes?: number;
  uploadDate: string;
  createdAt: string;
  updatedAt: string;
}


class PrescriptionStorageService {
  
  async savePrescription(prescriptionData: {
    name: string;
    type: 'prescription' | 'lab-report' | 'x-ray' | 'other';
    status?: 'active' | 'completed' | 'expired';
    notes?: string;
    reminderDate: string;
    cloudinaryData: any;
  }): Promise<StoredPrescription> {
    try {
      const prescription = {
        name: prescriptionData.name,
        type: prescriptionData.type,
        status: prescriptionData.status || 'active',
        notes: prescriptionData.notes || '',
        reminderDate: prescriptionData.reminderDate,
        publicId: prescriptionData.cloudinaryData.public_id,
        url: prescriptionData.cloudinaryData.secure_url,
        originalFilename: prescriptionData.cloudinaryData.original_filename || 'prescription',
        format: prescriptionData.cloudinaryData.format,
        bytes: prescriptionData.cloudinaryData.bytes,
      };

      const response = await Api.post('/api/prescriptions', prescription);
      return response.data;

    } catch (error) {
      console.error('Error saving prescription:', error);
      throw new Error('Failed to save prescription');
    }
  }

  async getAllPrescriptions(): Promise<StoredPrescription[]> {
    try {
      const response = await Api.get('/api/prescriptions');
      return response.data;
    } catch (error) {
      console.error('Error getting prescriptions:', error);
      return [];
    }
  }

  async deletePrescription(id: string): Promise<void> {
    try {
      await Api.delete(`/api/prescriptions/${id}`);
    } catch (error) {
      console.error('Error deleting prescription:', error);
      throw new Error('Failed to delete prescription');
    }
  }

  async updatePrescription(id: string, updates: Partial<StoredPrescription>): Promise<StoredPrescription> {
    try {
      const response = await Api.put(`/api/prescriptions/${id}`, updates);
      return response.data;
    } catch (error) {
      console.error('Error updating prescription:', error);
      throw new Error('Failed to update prescription');
    }
  }

  async clearAllPrescriptions(): Promise<void> {
    try {
      // Get all prescriptions and delete them one by one
      const prescriptions = await this.getAllPrescriptions();
      await Promise.all(prescriptions.map(p => this.deletePrescription(p._id)));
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
