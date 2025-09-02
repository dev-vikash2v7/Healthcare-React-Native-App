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
  private apiSecret = AppConfig.cloudinary.apiSecret;
  private uploadUrl = `${AppConfig.cloudinary.uploadUrl}/${this.cloudName}/upload`;

  private generateSignature(params: Record<string, any>): string {
    const sortedParams = Object.keys(params)
      .sort()
      .map(key => `${key}=${params[key]}`)
      .join('&');
    
    // Note: In production, signature generation should be done on server
    // This is a simplified version for demo purposes
    // Using a simple hash for demo - in production use proper crypto
    return this.simpleHash(sortedParams + this.apiSecret).substring(0, 40);
  }

  private simpleHash(str: string): string {
    let hash = 0;
    for (let i = 0; i < str.length; i++) {
      const char = str.charCodeAt(i);
      hash = ((hash << 5) - hash) + char;
      hash = hash & hash; // Convert to 32bit integer
    }
    return Math.abs(hash).toString(36);
  }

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

  private validateUrl(url: string): { isValid: boolean; error?: string } {
    try {
      // Basic URL format validation
      new URL(url);
      
      const allowedTypes = AppConfig.cloudinary.allowedFileTypes;
      const allowedExtensions = allowedTypes.map(type => {
        if (type.startsWith('image/')) {
          return '.' + type.split('/')[1];
        } else if (type === 'application/pdf') {
          return '.pdf';
        }
        return '';
      }).filter(ext => ext);
      
      const hasValidExtension = allowedExtensions.some(ext => 
        url.toLowerCase().includes(ext)
      );
      
      if (!hasValidExtension) {
        return {
          isValid: false,
          error: `URL must point to a ${allowedTypes.join(', ')} file`
        };
      }

      return { isValid: true };
    } catch (error) {
      return {
        isValid: false,
        error: 'Invalid URL format'
      };
    }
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

      const timestamp = Math.round(Date.now() / 1000);
      const folder = 'prescriptions';
      
      console.log('Preparing form data for upload...');
      const formData = new FormData();
      formData.append('file', {
        uri: file.uri,
        type: file.type,
        name: file.fileName || file.name || 'prescription'
      } as any);
      
      formData.append('api_key', this.apiKey);
      formData.append('timestamp', timestamp.toString());
      formData.append('folder', folder);
      formData.append('resource_type', 'auto');
      
      // Generate signature
      const signatureParams = {
        timestamp,
        folder,
        resource_type: 'auto'
      };
      formData.append('signature', this.generateSignature(signatureParams));

      console.log('Uploading to Cloudinary...');
      console.log('Upload URL:', this.uploadUrl);
      console.log('Form data prepared with file, api_key, timestamp, folder, resource_type, and signature');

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

  async uploadFromUrl(url: string): Promise<UploadResult> {
    try {
      const validation = this.validateUrl(url);
      if (!validation.isValid) {
        return {
          success: false,
          error: validation.error
        };
      }

      const timestamp = Math.round(Date.now() / 1000);
      const folder = 'prescriptions';
      
      const formData = new FormData();
      formData.append('file', url);
      formData.append('api_key', this.apiKey);
      formData.append('timestamp', timestamp.toString());
      formData.append('folder', folder);
      formData.append('resource_type', 'auto');
      
      // Generate signature
      const signatureParams = {
        timestamp,
        folder,
        resource_type: 'auto'
      };
      formData.append('signature', this.generateSignature(signatureParams));

      const response = await fetch(this.uploadUrl, {
        method: 'POST',
        headers: {
          'Content-Type': 'multipart/form-data',
        },
        body: formData,
      });

      const result = await response.json();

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

  async uploadFromCamera(imageData: any): Promise<UploadResult> {
    const file = {
      uri: imageData.uri,
      type: imageData.type || 'image/jpeg',
      fileName: imageData.fileName || 'camera_prescription.jpg',
      fileSize: imageData.fileSize
    };

    return this.uploadPrescription(file);
  }

  async uploadDocument(documentData: any): Promise<UploadResult> {
    const file = {
      uri: documentData.uri,
      type: documentData.type,
      fileName: documentData.name,
      fileSize: documentData.size
    };

    return this.uploadPrescription(file);
  }
}

export default new CloudinaryService();
