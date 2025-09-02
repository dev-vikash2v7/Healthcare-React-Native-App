import React, { useState } from 'react';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  StyleSheet,
  Image,
  Alert,
  ActivityIndicator,
} from 'react-native';
import FilePicker from '../utils/filePicker';
import CloudinaryService from '../services/cloudinaryService';



interface HeaderProps {
  title: string;
  showBackButton?: boolean;
  onBackPress?: () => void;
}

const Header: React.FC<HeaderProps> = ({ 
  title, 
  showBackButton = false, 
  onBackPress 
}) => {
  return (
    <View style={HeaderStyles.container}>
      <View style={HeaderStyles.leftSection}>
        {showBackButton && (
          <TouchableOpacity onPress={onBackPress} style={HeaderStyles.backButton}>
            <Text style={HeaderStyles.backArrow}>←</Text>
          </TouchableOpacity>
        )}
        <View style={HeaderStyles.locationContainer}>
          <View style={HeaderStyles.locationPin}>
            <View style={HeaderStyles.pinOuter}>
              <View style={HeaderStyles.pinInner} />
            </View>
          </View>
          <Text style={HeaderStyles.locationText}>{title}</Text>
        </View>
      </View>
    </View>
  );
};




 const PharmacyCard: React.FC<PharmacyCardProps> = ({
  name,
  distance,
  rating,
  reviewCount,
  imageUri,
  showRatingIcon = true,
}) => {
  return (
    <TouchableOpacity className="flex-row items-center p-4 bg-white rounded-lg shadow-sm mb-3 mx-4">
      <Image
        source={{ uri: imageUri }}
        className="w-16 h-16 rounded-lg mr-4"
        resizeMode="cover"
      />
      <View className="flex-1">
        <Text className="text-lg font-semibold text-gray-900 mb-1">{name}</Text>
        <Text className="text-sm text-gray-600 mb-2">{distance}</Text>
        <View className="flex-row items-center">
          {showRatingIcon && (
            <Image
              source={{
                uri: "https://api.builder.io/api/v1/image/assets/TEMP/09a917b2f278ab0b9e6da58e6450e8c665a92f0b?placeholderIfAbsent=true&apiKey=6e0bb11149a544a2a1b515d233ddad16",
              }}
              className="w-4 h-4 mr-1"
              resizeMode="contain"
            />
          )}
          <Text className="text-sm font-medium text-gray-800 mr-1">{rating}</Text>
          <Text className="text-sm text-gray-500">{reviewCount}</Text>
        </View>
      </View>
    </TouchableOpacity>
  );
};


const pharmacyData = [
  {
    id: 1,
    name: "Path lab pharmacy",
    distance: "5km Away",
    rating: "4.5",
    reviewCount: "(120 review)",
    imageUri: "https://api.builder.io/api/v1/image/assets/TEMP/d2c1b24a7a5e483d3c5a5d57cec11c27c8fd1973?placeholderIfAbsent=true&apiKey=6e0bb11149a544a2a1b515d233ddad16",
    showRatingIcon: true,
  },
  {
    id: 2,
    name: "24 pharmacy",
    distance: "5km Away",
    rating: "4.5",
    reviewCount: "(120 review)",
    imageUri: "https://api.builder.io/api/v1/image/assets/TEMP/ff38195f4489304330ca8a825f7f794761cd7ed6?placeholderIfAbsent=true&apiKey=6e0bb11149a544a2a1b515d233ddad16",
    showRatingIcon: true,
  },
  {
    id: 3,
    name: "Path lab pharmacy",
    distance: "5km Away",
    rating: "4.5",
    reviewCount: "(120 review)",
    imageUri: "https://api.builder.io/api/v1/image/assets/TEMP/8559cde1d85afa8752521dd1ea31d0054ba77f05?placeholderIfAbsent=true&apiKey=6e0bb11149a544a2a1b515d233ddad16",
    showRatingIcon: false,
  },
  {
    id: 4,
    name: "24 pharmacy",
    distance: "5km Away",
    rating: "4.5",
    reviewCount: "(120 review)",
    imageUri: "https://api.builder.io/api/v1/image/assets/TEMP/8559cde1d85afa8752521dd1ea31d0054ba77f05?placeholderIfAbsent=true&apiKey=6e0bb11149a544a2a1b515d233ddad16",
    showRatingIcon: false,
  },
];





 const PharmacyFinder: React.FC = () => {
  return (
    <View className="flex-1 bg-gray-50">
      <ScrollView className="flex-1" showsVerticalScrollIndicator={false}>

        <View className="px-4 py-4 bg-white">
          <Text className="text-2xl font-bold text-gray-900">Pharmacy Nearby</Text>
        </View>

        <View className="py-4">
          {pharmacyData.map((pharmacy) => (
            <PharmacyCard
              key={pharmacy.id}
              name={pharmacy.name}
              distance={pharmacy.distance}
              rating={pharmacy.rating}
              reviewCount={pharmacy.reviewCount}
              imageUri={pharmacy.imageUri}
              showRatingIcon={pharmacy.showRatingIcon}
            />
          ))}
        </View>

        {/* <UploadPrescription /> */}
      </ScrollView>

      {/* <BottomNavigation /> */}
    </View>
  );
};




const PharmacyScreen = () => {
  const [isUploading, setIsUploading] = useState(false);
  const [uploadedFile, setUploadedFile] = useState<any>(null);
  const [uploadProgress, setUploadProgress] = useState<string>('');




  const handleUploadLink = async () => {
    try {
      setIsUploading(true);
      setUploadProgress('Selecting file...');

      const fileResult = await FilePicker.pickPrescriptionFile();

      if (!fileResult.success) {
        if (!fileResult.cancelled) {
          Alert.alert('Error', fileResult.error || 'Failed to select file');
        }
        return;
      }

      setUploadProgress('Uploading to cloud...');
      const uploadResult = await CloudinaryService.uploadPrescription(fileResult.file);

      if (uploadResult.success) {
        setUploadedFile(uploadResult.data);
        setUploadProgress('Upload successful!');
        Alert.alert(
          'Success',
          'Prescription uploaded successfully!',
          [{ text: 'OK', onPress: () => setUploadProgress('') }]
        );
      } else {
        Alert.alert('Upload Failed', uploadResult.error || 'Failed to upload file');
        setUploadProgress('');
      }
    } catch (error) {
      Alert.alert('Error', 'An unexpected error occurred');
      setUploadProgress('');
    } finally {
      setIsUploading(false);
    }
  };

  const handleUploadFile = async () => {
    try {
      setIsUploading(true);
      setUploadProgress('Opening file picker...');

      const fileResult = await FilePicker.pickDocument();

      if (!fileResult.success) {
        if (!fileResult.cancelled) {
          Alert.alert('Error', fileResult.error || 'Failed to select document');
        }
        return;
      }

      setUploadProgress('Uploading document...');
      const uploadResult = await CloudinaryService.uploadDocument(fileResult.file);

      if (uploadResult.success) {
        setUploadedFile(uploadResult.data);
        setUploadProgress('Upload successful!');
        Alert.alert(
          'Success',
          'Document uploaded successfully!',
          [{ text: 'OK', onPress: () => setUploadProgress('') }]
        );
      } else {
        Alert.alert('Upload Failed', uploadResult.error || 'Failed to upload document');
        setUploadProgress('');
      }
    } catch (error) {
      Alert.alert('Error', 'An unexpected error occurred');
      setUploadProgress('');
    } finally {
      setIsUploading(false);
    }
  };

  const handleContinue = () => {
    if (uploadedFile) {
      Alert.alert('Continue', `Proceeding with uploaded file: ${uploadedFile.original_filename}`);
    } else {
      Alert.alert('No File', 'Please upload a prescription first');
    }
  };

  return (
    <View style={styles.container}>
      <Header 
        title="Mohali" 
        showBackButton={true} 
      />
      
      <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
        <Text style={styles.sectionTitle}>Pharmacy Nearby</Text>
        
        <PharmacyFinder/>

        <View style={styles.uploadSection}>
          <Text style={styles.uploadTitle}>Upload Prescription</Text>
          <Text style={styles.uploadSubtitle}>
            We will show the pharmacy that fits as per your prescription.
          </Text>

          {isUploading && (
            <View style={styles.progressContainer}>
              <ActivityIndicator size="small" color="#4ECDC4" />
              <Text style={styles.progressText}>{uploadProgress}</Text>
            </View>
          )}

          {uploadedFile && (
            <View style={styles.uploadedFileContainer}>
              <Text style={styles.uploadedFileText}>
                ✅ Uploaded: {uploadedFile.original_filename}
              </Text>
              <Text style={styles.uploadedFileSize}>
                {Math.round(uploadedFile.bytes / 1024)} KB
              </Text>
            </View>
          )}

          <View style={styles.uploadOptionsContainer}>
            <TouchableOpacity
              style={[
                styles.uploadOption,
                isUploading && styles.uploadOptionDisabled
              ]}
              onPress={handleUploadLink}
              disabled={isUploading}
            >
              <View style={styles.uploadIcon}>
                <View style={styles.documentIcon}>
                  <View style={styles.documentBody} />
                  <View style={styles.documentCorner} />
                  <Text style={styles.linkSymbol}>📷</Text>
                </View>
              </View>
              <Text style={styles.uploadOptionText}>Take Photo</Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={[
                styles.uploadOption,
                isUploading && styles.uploadOptionDisabled
              ]}
              onPress={handleUploadFile}
              disabled={isUploading}
            >
              <View style={styles.uploadIcon}>
                <View style={styles.fileUploadIcon}>
                  <View style={styles.uploadArrow} />
                  <View style={styles.uploadBase} />
                </View>
              </View>
              <Text style={styles.uploadOptionText}>Upload File</Text>
            </TouchableOpacity>
          </View>
        </View>

        <TouchableOpacity style={styles.continueButton} onPress={handleContinue}>
          <Text style={styles.continueButtonText}>Continue</Text>
        </TouchableOpacity>
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFFFFF',
  },
  scrollView: {
    flex: 1,
    paddingHorizontal: 20,
  },
  sectionTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#000000',
    marginBottom: 20,
    marginTop: 10,
  },
  pharmacyContainer: {
    marginBottom: 30,
  },
  pharmacyCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 15,
    marginBottom: 15,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 4,
    overflow: 'hidden',
  },
  pharmacyImageContainer: {
    height: 120,
    backgroundColor: '#F8F8F8',
  },
  pharmacyImagePlaceholder: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#E8F4FD',
  },
  doctorIllustration: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  doctorFigure: {
    width: 40,
    height: 50,
    backgroundColor: '#4A90E2',
    borderRadius: 20,
    marginRight: 10,
  },
  patientFigure: {
    width: 35,
    height: 45,
    backgroundColor: '#8B4A6B',
    borderRadius: 18,
  },
  pharmacistIllustration: {
    alignItems: 'center',
  },
  pharmacistFigure: {
    width: 40,
    height: 50,
    backgroundColor: '#F5E6D3',
    borderRadius: 20,
  },
  shelfBackground: {
    position: 'absolute',
    width: 80,
    height: 30,
    backgroundColor: '#E0E0E0',
    borderRadius: 5,
    top: 60,
  },
  pharmacyInfo: {
    padding: 15,
  },
  pharmacyName: {
    fontSize: 18,
    fontWeight: '600',
    color: '#000000',
    marginBottom: 5,
  },
  pharmacyDistance: {
    fontSize: 14,
    color: '#666666',
    marginBottom: 8,
  },
  ratingContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  star: {
    fontSize: 16,
    marginRight: 5,
  },
  rating: {
    fontSize: 14,
    color: '#666666',
  },
  uploadSection: {
    marginBottom: 30,
  },
  uploadTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#000000',
    marginBottom: 10,
    textAlign: 'center',
  },
  uploadSubtitle: {
    fontSize: 16,
    color: '#666666',
    textAlign: 'center',
    marginBottom: 25,
    lineHeight: 22,
  },
  uploadOptionsContainer: {
    backgroundColor: '#F8F8F8',
    borderRadius: 15,
    padding: 20,
    flexDirection: 'row',
    justifyContent: 'space-around',
  },
  uploadOption: {
    alignItems: 'center',
    flex: 1,
  },
  uploadIcon: {
    marginBottom: 15,
  },
  documentIcon: {
    width: 50,
    height: 60,
    position: 'relative',
  },
  documentBody: {
    width: 40,
    height: 50,
    backgroundColor: '#FFFFFF',
    borderWidth: 2,
    borderColor: '#000000',
    borderRadius: 5,
  },
  documentCorner: {
    position: 'absolute',
    top: 0,
    right: 0,
    width: 12,
    height: 12,
    backgroundColor: '#000000',
  },
  linkSymbol: {
    position: 'absolute',
    bottom: 15,
    left: 12,
    fontSize: 16,
    color: '#4ECDC4',
  },
  fileUploadIcon: {
    width: 50,
    height: 60,
    alignItems: 'center',
    justifyContent: 'center',
  },
  uploadArrow: {
    width: 0,
    height: 0,
    borderLeftWidth: 10,
    borderRightWidth: 10,
    borderBottomWidth: 15,
    borderStyle: 'solid',
    borderLeftColor: 'transparent',
    borderRightColor: 'transparent',
    borderBottomColor: '#4ECDC4',
    marginBottom: 5,
  },
  uploadBase: {
    width: 30,
    height: 4,
    backgroundColor: '#4ECDC4',
    borderRadius: 2,
  },
  uploadOptionText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#000000',
  },
  uploadOptionDisabled: {
    opacity: 0.5,
  },
  progressContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 15,
    paddingVertical: 10,
  },
  progressText: {
    fontSize: 14,
    color: '#666666',
    marginLeft: 10,
  },
  uploadedFileContainer: {
    backgroundColor: '#E8F8F5',
    borderRadius: 10,
    padding: 15,
    marginBottom: 15,
    borderLeftWidth: 4,
    borderLeftColor: '#4ECDC4',
  },
  uploadedFileText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#2D8A57',
    marginBottom: 5,
  },
  uploadedFileSize: {
    fontSize: 12,
    color: '#666666',
  },
  continueButton: {
    backgroundColor: '#4ECDC4',
    borderRadius: 25,
    paddingVertical: 18,
    alignItems: 'center',
    marginBottom: 30,
  },
  continueButtonText: {
    fontSize: 18,
    fontWeight: '600',
    color: '#FFFFFF',
  },
});

export default PharmacyScreen;

const HeaderStyles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingVertical: 15,
    paddingTop: 50,
    backgroundColor: '#FFFFFF',
  },
  leftSection: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  backButton: {
    marginRight: 15,
    padding: 5,
  },
  backArrow: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#000000',
  },
  locationContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  locationPin: {
    marginRight: 8,
  },
  pinOuter: {
    width: 20,
    height: 20,
    borderRadius: 10,
    borderWidth: 2,
    borderColor: '#FF6B6B',
    alignItems: 'center',
    justifyContent: 'center',
  },
  pinInner: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: '#FF6B6B',
  },
  locationText: {
    fontSize: 18,
    fontWeight: '600',
    color: '#000000',
  },
});
