import { launchImageLibrary, launchCamera, ImagePickerResponse, MediaType } from 'react-native-image-picker';
import { Alert, Platform, PermissionsAndroid, Permission } from 'react-native';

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

 


}

export default new FilePicker();
