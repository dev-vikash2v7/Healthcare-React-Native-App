# Cloudinary Setup for Prescription Upload

This document explains how to set up Cloudinary for uploading prescriptions (PNG, JPEG, JPG, PDF) in your React Native Healthcare app.

## Prerequisites

1. A Cloudinary account (sign up at [cloudinary.com](https://cloudinary.com))
2. Your Cloudinary credentials (Cloud Name, API Key, API Secret)

## Configuration Steps

### 1. Get Your Cloudinary Credentials

1. Log in to your Cloudinary dashboard
2. Go to the "Dashboard" section
3. Copy your:
   - **Cloud Name**
   - **API Key**
   - **API Secret**

### 2. Update Configuration

Open `src/config/appConfig.ts` and update the Cloudinary configuration:

```typescript
// Cloudinary Configuration
cloudinary: {
  cloudName: 'your_actual_cloud_name', // Replace with your actual cloud name
  apiKey: 'your_actual_api_key', // Replace with your actual API key
  apiSecret: 'your_actual_api_secret', // Replace with your actual API secret
  uploadUrl: 'https://api.cloudinary.com/v1_1',
  allowedFileTypes: ['image/png', 'image/jpeg', 'image/jpg', 'application/pdf'],
  maxFileSize: 10 * 1024 * 1024, // 10MB
},
```

### 3. Security Considerations

**⚠️ IMPORTANT**: In a production environment, never expose your API Secret in the client-side code. Instead:

1. **Use a backend server** to handle Cloudinary uploads
2. **Generate signatures on the server** side
3. **Store credentials securely** using environment variables

### 4. Alternative: Backend Integration

For production use, consider creating a backend endpoint that handles Cloudinary uploads:

```typescript
// Example backend endpoint
POST /api/upload-prescription
{
  "file": "base64_encoded_file_or_url",
  "type": "file_or_url"
}
```

## Features

The current implementation supports:

- **File Upload**: Select files from device storage
- **Camera Capture**: Take photos directly with camera
- **Link Upload**: Upload documents from URLs
- **File Validation**: Checks file type and size
- **Progress Tracking**: Shows upload progress
- **Error Handling**: Comprehensive error messages

## Supported File Types

- PNG images
- JPEG/JPG images  
- PDF documents
- Maximum file size: 10MB

## Usage

1. **Take Photo**: Use device camera to capture prescription
2. **Upload File**: Select existing files from device
3. **Upload Link**: Provide a direct URL to the document

## Testing

1. Update the configuration with your credentials
2. Test with small image files first
3. Verify uploads appear in your Cloudinary dashboard
4. Check that the uploaded file URL is returned correctly

## Troubleshooting

### Common Issues

1. **"Invalid signature" error**: Check your API credentials
2. **"File type not allowed"**: Ensure file is PNG, JPEG, JPG, or PDF
3. **"File too large"**: Reduce file size below 10MB
4. **Network errors**: Check internet connection and Cloudinary service status

### Debug Mode

Enable console logging in the CloudinaryService to see detailed error information.

## Next Steps

1. Set up proper backend integration for production
2. Implement file compression for large images
3. Add support for more file types if needed
4. Implement retry logic for failed uploads
5. Add upload progress visualization
