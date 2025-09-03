import { launchImageLibrary, launchCamera, ImagePickerResponse, MediaType } from 'react-native-image-picker';
import DocumentPicker from 'react-native-document-picker';
import { Alert, Platform, PermissionsAndroid } from 'react-native';

export interface FilePickerResult {
  success: boolean;
  file?: any;
  error?: string;
  cancelled?: boolean;
}

class FilePicker {
  private async requestCameraPermission(): Promise<boolean> {
    if (Platform.OS === 'android') {
      try {
        const granted = await PermissionsAndroid.request(
          PermissionsAndroid.PERMISSIONS.CAMERA,
          {
            title: 'Camera Permission',
            message: 'This app needs access to camera to take prescription photos',
            buttonNeutral: 'Ask Me Later',
            buttonNegative: 'Cancel',
            buttonPositive: 'OK',
          },
        );
        return granted === PermissionsAndroid.RESULTS.GRANTED;
      } catch (err) {
        console.warn(err);
        return false;
      }
    }
    return true;
  }

  async pickImageFromCamera(): Promise<FilePickerResult> {
    try {
      const hasPermission = await this.requestCameraPermission();
      if (!hasPermission) {
        return {
          success: false,
          error: 'Camera permission denied'
        };
      }

      return new Promise((resolve) => {
        launchCamera(
          {
            mediaType: 'photo' as MediaType,
            quality: 0.8,
            maxWidth: 1200,
            maxHeight: 1200,
            includeBase64: false,
          },
          (response: ImagePickerResponse) => {
            if (response.didCancel) {
              resolve({
                success: false,
                cancelled: true
              });
            } else if (response.errorMessage) {
              resolve({
                success: false,
                error: response.errorMessage
              });
            } else if (response.assets && response.assets[0]) {
              resolve({
                success: true,
                file: response.assets[0]
              });
            } else {
              resolve({
                success: false,
                error: 'No image captured'
              });
            }
          }
        );
      });
    } catch (error) {
      return {
        success: false,
        error: 'Failed to open camera'
      };
    }
  }

  async pickImageFromGallery(): Promise<FilePickerResult> {
    try {
      return new Promise((resolve) => {
        launchImageLibrary(
          {
            mediaType: 'photo' as MediaType,
            quality: 0.8,
            maxWidth: 1200,
            maxHeight: 1200,
            includeBase64: false,
          },
          (response: ImagePickerResponse) => {
            if (response.didCancel) {
              resolve({
                success: false,
                cancelled: true
              });
            } else if (response.errorMessage) {
              resolve({
                success: false,
                error: response.errorMessage
              });
            } else if (response.assets && response.assets[0]) {
              resolve({
                success: true,
                file: response.assets[0]
              });
            } else {
              resolve({
                success: false,
                error: 'No image selected'
              });
            }
          }
        );
      });
    } catch (error) {
      return {
        success: false,
        error: 'Failed to open gallery'
      };
    }
  }

  async pickDocument(): Promise<FilePickerResult> {
    try {
      const result = await DocumentPicker.pick({
        type: [
          DocumentPicker.types.images,
          DocumentPicker.types.pdf,
        ],
        copyTo: 'cachesDirectory',
      });

      console.log('DocumentPicker result:', result);

      if (result && result.length > 0) {
        const file = result[0];
        return {
          success: true,
          file: {
            uri:   file.uri,
            type: file.type,
            name: file.name,
            size: file.size,
          }
        };
      } else {
        return {
          success: false,
          cancelled: true
        };
      }
    } catch (error) {
      console.log(error)
      if ((error)) {
        return {
          success: false,
          cancelled: true
        };
      } else {
        return {
          success: false,
          error: 'Failed to pick document'
        };
      }
    }
  }

  showImageSourceAlert(): Promise<FilePickerResult> {
    return new Promise((resolve) => {
      Alert.alert(
        'Select Image Source',
        'Choose how you want to add your prescription image',
        [
          {
            text: 'Camera',
            onPress: async () => {
              const result = await this.pickImageFromCamera();
              resolve(result);
            }
          },
          {
            text: 'Gallery',
            onPress: async () => {
              const result = await this.pickImageFromGallery();
              resolve(result);
            }
          },
          {
            text: 'Cancel',
            style: 'cancel',
            onPress: () => resolve({
              success: false,
              cancelled: true
            })
          }
        ]
      );
    });
  }

  async pickPrescriptionFile(): Promise<FilePickerResult> {
    return new Promise((resolve) => {
      Alert.alert(
        'Upload Prescription',
        'Select how you want to upload your prescription',
        [
          {
            text: 'Take Photo',
            onPress: async () => {
              const result = await this.pickImageFromCamera();
              resolve(result);
            }
          },
          {
            text: 'Choose from Gallery',
            onPress: async () => {
              const result = await this.pickImageFromGallery();
              resolve(result);
            }
          },
          {
            text: 'Select Document',
            onPress: async () => {
              const result = await this.pickDocument();
              resolve(result);
            }
          },
          {
            text: 'Cancel',
            style: 'cancel',
            onPress: () => resolve({
              success: false,
              cancelled: true
            })
          }
        ]
      );
    });
  }
}

export default new FilePicker();
