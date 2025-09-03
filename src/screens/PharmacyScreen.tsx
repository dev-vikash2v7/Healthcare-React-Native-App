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
  FlatList,
} from 'react-native';
import FilePicker from '../utils/filePicker';
import CloudinaryService from '../services/cloudinaryService';
import PrescriptionModal from '../components/PrescriptionModal';
import PrescriptionStorage from '../services/prescriptionStorage';



interface HeaderProps {
  title: string;
  showBackButton?: boolean;
  onBackPress?: () => void;
}

interface PharmacyCardProps {
  name: string;
  distance: string;
  rating: string;
  reviewCount: string;
  imageUri: any;
  showRatingIcon?: boolean;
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
    <TouchableOpacity style={styles.pharmacyCard}>
      <Image
        source={ imageUri }
        style={styles.pharmacyCardImage}
        resizeMode="cover"
      />
      <View style={styles.pharmacyCardContent}>
        <Text style={styles.pharmacyCardName}>{name}</Text>
        <Text style={styles.pharmacyCardDistance}>{distance}</Text>
        <View style={styles.pharmacyCardRating}>
          {showRatingIcon && (
            <Image
              source={imageUri}
              style={styles.pharmacyCardStarIcon}
              resizeMode="contain"
            />
          )}
          <Text style={styles.pharmacyCardRatingText}>{rating}</Text>
          <Text style={styles.pharmacyCardReviewCount}>{reviewCount}</Text>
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
    imageUri: require('../assets/1.png'),
    showRatingIcon: true,
  },
  {
    id: 2,
    name: "24 pharmacy",
    distance: "5km Away",
    rating: "4.5",
    reviewCount: "(120 review)",
    imageUri: require('../assets/2.png'),
    showRatingIcon: true,
  },
  {
    id: 3,
    name: "Path lab pharmacy",
    distance: "5km Away",
    rating: "4.5",
    reviewCount: "(120 review)",
    imageUri: require('../assets/1.png'),
    showRatingIcon: false,
  },
  {
    id: 4,
    name: "24 pharmacy",
    distance: "5km Away",
    rating: "4.5",
    reviewCount: "(120 review)",
    imageUri: require('../assets/2.png'),
    showRatingIcon: false,
  },
];





 const PharmacyFinder: React.FC = () => {
  return (
    <View style={styles.pharmacyFinderContainer}>
      <ScrollView style={styles.pharmacyFinderScroll} showsVerticalScrollIndicator={false}>



        <View style={styles.pharmacyFinderList}>

              <FlatList 
              horizontal={true}
              data={pharmacyData}
              renderItem={({item}) => (
                <PharmacyCard
                  name={item.name}
                  distance={item.distance}
                  rating={item.rating}
              key={item.id}
              reviewCount={item.reviewCount}
              imageUri={item.imageUri}
              showRatingIcon={item.showRatingIcon}
            />
              )}
              keyExtractor={(item) => item.id.toString()}
              />
        </View>

      </ScrollView>

    </View>
  );
};




const PharmacyScreen = () => {
  const [isUploading, setIsUploading] = useState(false);
  const [uploadedFile, setUploadedFile] = useState<any>(null);
  const [uploadProgress, setUploadProgress] = useState<string>('');
  const [showPrescriptionModal, setShowPrescriptionModal] = useState(false);

  
  const uploadPrescription = async (file: any) => {
    const uploadResult = await CloudinaryService.uploadPrescription(file);

    if (uploadResult.success) {
      setUploadedFile(uploadResult.data);
      setUploadProgress('Upload successful!');
      setShowPrescriptionModal(true);
    } else {
      console.log('Camera/gallery upload failed:', uploadResult.error);
      Alert.alert('Upload Failed', uploadResult.error || 'Failed to upload file');
      setUploadProgress('');
    }

    return uploadResult;
  }



  const handleCameraAndGallery = async () => {
    try {
      setIsUploading(true);
      setUploadProgress('Selecting file...');

      console.log('Starting camera/gallery selection...');

      const fileResult = await FilePicker.pickPrescriptionFile();

      if (!fileResult.success) {
        if (!fileResult.cancelled) {
          console.log('Camera/gallery error:', fileResult.error);
          Alert.alert('Error', fileResult.error || 'Failed to select file');
        }
        return;
      }

      console.log('File selected from camera/gallery:', fileResult.file);
      setUploadProgress('Uploading to cloud...');
       await uploadPrescription(fileResult.file);

    
    } catch (error) {
      console.error('Camera/gallery error:', error);
      Alert.alert('Error', 'An unexpected error occurred');
      setUploadProgress('');
    } finally {
      setIsUploading(false);
    }
  };



  const handleSavePrescription = async (prescriptionData: {
    name: string;
    type: 'prescription' | 'lab-report' | 'x-ray' | 'other';
    status: 'active' | 'completed' | 'expired';
    notes: string;
    reminderDate: string;
  }) => {
    try {

      console.log('Saving prescription...', {
        ...prescriptionData,
        cloudinaryData: uploadedFile
      });
      setUploadProgress('Saving prescription...');
      
      await PrescriptionStorage.savePrescription({
        ...prescriptionData,
        cloudinaryData: uploadedFile
      });

      setUploadProgress('Prescription saved successfully!');
      setShowPrescriptionModal(false);
      setUploadedFile(null);
      
      Alert.alert(
        'Success',
        'Prescription saved successfully!',
        [{ text: 'OK', onPress: () => setUploadProgress('') }]
      );
    } catch (error) {
      console.error('Error saving prescription:', error);
      Alert.alert('Error', 'Failed to save prescription. Please try again.');
      setUploadProgress('');
    }
  };

  const handleUploadFile = async () => {
    try {
      setIsUploading(true);
      setUploadProgress('Opening file picker...');

      console.log('Starting file upload process...');
      const fileResult = await FilePicker.pickDocument();

      if (!fileResult.success) {
        if (!fileResult.cancelled) {
          console.log('File picker error:', fileResult.error);
          Alert.alert('Error', fileResult.error || 'Failed to select document');
        }
        return;
      }

      console.log('File selected:', fileResult.file);
      setUploadProgress('Uploading document...');

      const file = {
        uri: fileResult.file.uri,
        type: fileResult.file.type,
        fileName: fileResult.file.name,
        fileSize: fileResult.file.size
      };
      
       await uploadPrescription(file);

    
    } catch (error) {
      console.error('Upload error:', error);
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
              onPress={handleCameraAndGallery}
              disabled={isUploading}
            >
              <View style={styles.uploadIcon}>
                <View style={styles.documentIcon}>
                  <View style={styles.documentBody} />
                  <View style={styles.documentCorner} />
                  <Text style={styles.linkSymbol}>📷</Text>
                </View>
              </View>
              <Text style={styles.uploadOptionText}>Camera & Gallery</Text>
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

      {/* Prescription Modal */}
      <PrescriptionModal
        visible={showPrescriptionModal}
        onClose={() => setShowPrescriptionModal(false)}
        onSave={handleSavePrescription}
        uploadedImage={uploadedFile}
      />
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
  pharmacyCardOld: {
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
  // Pharmacy Card styles
  pharmacyCard: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 16,
    backgroundColor: '#FFFFFF',
    borderRadius: 8,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 2,
    marginBottom: 12,
    // marginHorizontal: 16,
  },
  pharmacyCardImage: {
    width: 64,
    height: 64,
    borderRadius: 8,
    marginRight: 16,
  },
  pharmacyCardContent: {
    flex: 1,
  },
  pharmacyCardName: {
    fontSize: 18,
    fontWeight: '600',
    color: '#111827',
    marginBottom: 4,
  },
  pharmacyCardDistance: {
    fontSize: 14,
    color: '#6B7280',
    marginBottom: 8,
  },
  pharmacyCardRating: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  pharmacyCardStarIcon: {
    width: 16,
    height: 16,
    marginRight: 4,
  },
  pharmacyCardRatingText: {
    fontSize: 14,
    fontWeight: '500',
    color: '#1F2937',
    marginRight: 4,
  },
  pharmacyCardReviewCount: {
    fontSize: 14,
    color: '#6B7280',
  },
  // Pharmacy Finder styles
  pharmacyFinderContainer: {
    flex: 1,
    backgroundColor: '#F9FAFB',
  },
  pharmacyFinderScroll: {
    flex: 1,
  },
  pharmacyFinderHeader: {
    paddingHorizontal: 16,
    paddingVertical: 16,
    backgroundColor: '#FFFFFF',
  },
  pharmacyFinderTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#111827',
  },
  pharmacyFinderList: {
    paddingVertical: 16,
    flexDirection:'row',
  
  },

});

export default PharmacyScreen;

const HeaderStyles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingTop: 10,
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
    fontSize: 35,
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
