import { AppConfig } from '../config/appConfig';

interface CloudinaryResponse {
  public_id: string;
  secure_url: string;
  original_filename: string;
  format: string;
  bytes: number;
}

interface UploadResult {
  success: boolean;
  data?: CloudinaryResponse;
  error?: string;
}

class CloudinaryService {

  private cloudName = AppConfig.cloudinary.cloudName;
  private apiKey = AppConfig.cloudinary.apiKey;
  // private apiSecret = AppConfig.cloudinary.apiSecret;
  private uploadUrl =   `https://api.cloudinary.com/v1_1/${this.cloudName}/auto/upload`;



  private validateFile(file: any): { isValid: boolean; error?: string } {
    const allowedTypes = AppConfig.cloudinary.allowedFileTypes;
    const maxSize = AppConfig.cloudinary.maxFileSize;

    if (!allowedTypes.includes(file.type)) {
      return {
        isValid: false,
        error: `Only ${allowedTypes.join(', ')} files are allowed`
      };
    }

    if (file.fileSize && file.fileSize > maxSize) {
      return {
        isValid: false,
        error: `File size must be less than ${Math.round(maxSize / (1024 * 1024))}MB`
      };
    }

    return { isValid: true };
  }

 

  async uploadPrescription(file: any): Promise<UploadResult> {
    try {
      console.log('Validating file:', file);

      const validation = this.validateFile(file);

      if (!validation.isValid) {
        console.log('File validation failed:', validation.error);
        return {
          success: false,
          error: validation.error
        };
      }

      
      console.log('Preparing form data for upload...');

      const formData = new FormData();

      formData.append('file', {
        uri: file.uri,
        type: file.type,
        name: file.fileName || file.name || 'prescription'
      } as any);
      
      formData.append("upload_preset", "ml_default");
      formData.append('cloud_name', this.cloudName);
     
      console.log('Uploading to Cloudinary...');


      const response = await fetch(this.uploadUrl, {
        method: 'POST',
        headers: {
          'Content-Type': 'multipart/form-data',
        },
        body: formData,
      });

      console.log('Response status:', response.status);
      const result = await response.json();
      console.log('Response result:', result);

      if (response.ok) {
        return {
          success: true,
          data: result
        };
      } else {
        return {
          success: false,
          error: result.error?.message || 'Upload failed'
        };
      }
    } catch (error) {
      console.error('Cloudinary upload error:', error);
      return {
        success: false,
        error: 'Network error occurred'
      };
    }
  }





}

export default new CloudinaryService();
