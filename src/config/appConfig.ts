import {CLOUDINARY_CLOUD_NAME , CLOUDINARY_API_KEY , CLOUDINARY_API_SECRET } from '@env';

export const AppConfig = {
 
  api: {
    // baseUrl: "https://41080b89b544.ngrok-free.app/api",
    baseUrl: "https://healthcare-react-native-app.vercel.app/api",
    timeout: 10000,
    retryAttempts: 3,
  },

  cloudinary: {
    cloudName: CLOUDINARY_CLOUD_NAME, 
    apiKey: CLOUDINARY_API_KEY, 
    apiSecret: CLOUDINARY_API_SECRET, 
    uploadUrl: 'https://api.cloudinary.com/v1_1',
CLOUDINARY_URL : `cloudinary:/${CLOUDINARY_API_KEY}:${CLOUDINARY_API_SECRET}@${CLOUDINARY_CLOUD_NAME}`,

    allowedFileTypes: ['image/png', 'image/jpeg', 'image/jpg', 'application/pdf'],
    maxFileSize: 10 * 1024 * 1024, 
  },
  
 
  
};

export default AppConfig;
