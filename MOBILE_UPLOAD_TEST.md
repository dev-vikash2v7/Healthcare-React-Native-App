# Mobile File Upload Testing Guide

This guide explains how to test the mobile file upload functionality in your React Native Healthcare app.

## Current Upload Options

### 1. Camera & Gallery
- **Function**: `handleCameraAndGallery()`
- **File Picker**: `FilePicker.pickPrescriptionFile()`
- **Upload Method**: `CloudinaryService.uploadPrescription()`
- **Features**: 
  - Camera capture
  - Gallery selection
  - Document picker
  - File validation

### 2. Upload File
- **Function**: `handleUploadFile()`
- **File Picker**: `FilePicker.pickDocument()`
- **Upload Method**: `CloudinaryService.uploadDocument()`
- **Features**:
  - Direct document selection
  - File type validation
  - Size validation

## Testing Steps

### 1. Prerequisites
- Ensure you have valid Cloudinary credentials in `src/config/appConfig.ts`
- Test on a physical device (file picker may not work in simulator)
- Ensure device has camera and file storage access

### 2. Test Camera & Gallery
1. Tap "Camera & Gallery" button
2. Choose from the options:
   - **Camera**: Take a new photo
   - **Gallery**: Select existing image
   - **Document**: Pick PDF or other documents
3. Verify file selection works
4. Check upload progress
5. Verify success/error handling

### 3. Test Upload File
1. Tap "Upload File" button
2. Select a document from device storage
3. Verify file picker opens correctly
4. Check upload process
5. Verify file appears in uploaded files section

### 4. Debug Information
The app now includes console logging for debugging:

```javascript
// File selection
console.log('Starting camera/gallery selection...');
console.log('File selected from camera/gallery:', fileResult.file);

// Upload process
console.log('Validating file:', file);
console.log('Preparing form data for upload...');
console.log('Uploading to Cloudinary...');
console.log('Response status:', response.status);
console.log('Response result:', result);
```

## Common Issues & Solutions

### 1. File Picker Not Opening
- **Cause**: Missing permissions or simulator issue
- **Solution**: Test on physical device, check permissions

### 2. Upload Fails
- **Cause**: Invalid Cloudinary credentials
- **Solution**: Update credentials in `appConfig.ts`

### 3. File Type Not Supported
- **Cause**: File not in allowed types
- **Solution**: Ensure file is PNG, JPEG, JPG, or PDF

### 4. File Too Large
- **Cause**: File exceeds 10MB limit
- **Solution**: Compress or resize file

## File Validation

### Supported Types
- `image/png`
- `image/jpeg` 
- `image/jpg`
- `application/pdf`

### Size Limits
- Maximum: 10MB
- Recommended: Under 5MB for better performance

## Testing Checklist

- [ ] Camera & Gallery button responds
- [ ] File picker opens correctly
- [ ] File selection works
- [ ] Upload progress shows
- [ ] Success message appears
- [ ] File details display correctly
- [ ] Error handling works
- [ ] Console logs appear

## Next Steps

1. Test with different file types
2. Test with various file sizes
3. Test error scenarios (no internet, invalid files)
4. Verify Cloudinary dashboard shows uploads
5. Test on different devices and OS versions
