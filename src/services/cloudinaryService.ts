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
  private cloudName = 'dnnjtrcj7';
  private apiKey = '333414933467284';
  private apiSecret = 'Q5GquTsCvrplkRUVoBrBn-rSbL0';
  private uploadUrl = `https://api.cloudinary.com/v1_1/${this.cloudName}/upload`;

  private generateSignature(params: Record<string, any>): string {
    const sortedParams = Object.keys(params)
      .sort()
      .map(key => `${key}=${params[key]}`)
      .join('&');
    
    // Note: In production, signature generation should be done on server
    // This is a simplified version for demo purposes
    return btoa(sortedParams + this.apiSecret).substring(0, 40);
  }

  private validateFile(file: any): { isValid: boolean; error?: string } {
    const allowedTypes = ['image/png', 'image/jpeg', 'image/jpg', 'application/pdf'];
    const maxSize = 10 * 1024 * 1024; // 10MB

    if (!allowedTypes.includes(file.type)) {
      return {
        isValid: false,
        error: 'Only PNG, JPEG, JPG, and PDF files are allowed'
      };
    }

    if (file.fileSize && file.fileSize > maxSize) {
      return {
        isValid: false,
        error: 'File size must be less than 10MB'
      };
    }

    return { isValid: true };
  }

  async uploadPrescription(file: any): Promise<UploadResult> {
    try {
      const validation = this.validateFile(file);
      if (!validation.isValid) {
        return {
          success: false,
          error: validation.error
        };
      }

      const timestamp = Math.round(Date.now() / 1000);
      const folder = 'prescriptions';
      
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
