import React, { useState, useEffect } from 'react';
import { 
  View, 
  Text, 
  FlatList, 
  Image, 
  TouchableOpacity, 
  Alert, 
  ActivityIndicator,
  RefreshControl 
} from 'react-native';
import prescriptionStorage, { StoredPrescription } from '../services/prescriptionStorage';

interface PrescriptionListProps {
  onClose: () => void;
}

const PrescriptionList: React.FC<PrescriptionListProps> = ({ onClose }) => {
  const [prescriptions, setPrescriptions] = useState<StoredPrescription[]>([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);

  const loadPrescriptions = async () => {
    try {
      const data = await prescriptionStorage.getAllPrescriptions();
      setPrescriptions(data);
    } catch (error) {
      Alert.alert('Error', 'Failed to load prescriptions');
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  };

  useEffect(() => {
    loadPrescriptions();
  }, []);

  const onRefresh = () => {
    setRefreshing(true);
    loadPrescriptions();
  };

  const handleDelete = (prescription: StoredPrescription) => {
    Alert.alert(
      'Delete Prescription',
      `Are you sure you want to delete "${prescription.originalFilename}"?`,
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Delete',
          style: 'destructive',
          onPress: async () => {
            try {
              await prescriptionStorage.deletePrescription(prescription.id);
              loadPrescriptions();
            } catch (error) {
              Alert.alert('Error', 'Failed to delete prescription');
            }
          }
        }
      ]
    );
  };

  const handleViewPrescription = (prescription: StoredPrescription) => {
    Alert.alert(
      'Prescription Details',
      `File: ${prescription.originalFilename}\n` +
      `Size: ${prescriptionStorage.formatFileSize(prescription.bytes)}\n` +
      `Uploaded: ${prescriptionStorage.formatUploadDate(prescription.uploadDate)}\n` +
      `Format: ${prescription.format.toUpperCase()}`,
      [
        { text: 'Close', style: 'cancel' },
        {
          text: 'Open',
          onPress: () => {
            // In a real app, you might open the image in a full-screen viewer
            Alert.alert('Info', 'Would open prescription in full screen viewer');
          }
        }
      ]
    );
  };

  const renderPrescriptionItem = ({ item }: { item: StoredPrescription }) => (
    <TouchableOpacity
      style={{
        backgroundColor: '#F8F8F8',
        borderRadius: 12,
        padding: 15,
        marginBottom: 12,
        borderWidth: 1,
        borderColor: '#E0E0E0',
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 4,
        elevation: 3,
      }}
      onPress={() => handleViewPrescription(item)}
    >
      <View style={{ flexDirection: 'row', alignItems: 'center' }}>
        <View style={{
          width: 60,
          height: 60,
          backgroundColor: '#E8E8E8',
          borderRadius: 8,
          marginRight: 15,
          alignItems: 'center',
          justifyContent: 'center',
          overflow: 'hidden'
        }}>
          {item.format && ['jpg', 'jpeg', 'png'].includes(item.format.toLowerCase()) ? (
            <Image
              source={{ uri: item.secureUrl }}
              style={{ width: 60, height: 60 }}
              resizeMode="cover"
            />
          ) : (
            <View style={{
              width: 40,
              height: 40,
              backgroundColor: '#1C82DF',
              borderRadius: 8,
              alignItems: 'center',
              justifyContent: 'center'
            }}>
              <Text style={{ color: 'white', fontSize: 12, fontWeight: 'bold' }}>
                {item.format.toUpperCase()}
              </Text>
            </View>
          )}
        </View>

        <View style={{ flex: 1 }}>
          <Text style={{
            fontSize: 16,
            fontWeight: '600',
            color: '#333',
            marginBottom: 4
          }}>
            {item.originalFilename}
          </Text>
          <Text style={{
            fontSize: 12,
            color: '#666',
            marginBottom: 2
          }}>
            {prescriptionStorage.formatFileSize(item.bytes)}
          </Text>
          <Text style={{
            fontSize: 12,
            color: '#999'
          }}>
            {prescriptionStorage.formatUploadDate(item.uploadDate)}
          </Text>
        </View>

        <TouchableOpacity
          style={{
            padding: 10,
            backgroundColor: '#FF5757',
            borderRadius: 8
          }}
          onPress={() => handleDelete(item)}
        >
          <Text style={{ color: 'white', fontSize: 12, fontWeight: 'bold' }}>
            Delete
          </Text>
        </TouchableOpacity>
      </View>
    </TouchableOpacity>
  );

  const EmptyState = () => (
    <View style={{
      alignItems: 'center',
      justifyContent: 'center',
      paddingVertical: 60
    }}>
      <View style={{
        width: 80,
        height: 80,
        backgroundColor: '#F0F0F0',
        borderRadius: 40,
        alignItems: 'center',
        justifyContent: 'center',
        marginBottom: 20
      }}>
        <Text style={{ fontSize: 30, color: '#CCC' }}>📋</Text>
      </View>
      <Text style={{
        fontSize: 18,
        fontWeight: '600',
        color: '#666',
        marginBottom: 8
      }}>
        No Prescriptions Yet
      </Text>
      <Text style={{
        fontSize: 14,
        color: '#999',
        textAlign: 'center',
        paddingHorizontal: 40
      }}>
        Upload your first prescription using the "Upload Prescription" section above
      </Text>
    </View>
  );

  if (loading) {
    return (
      <View style={{
        flex: 1,
        backgroundColor: 'white',
        alignItems: 'center',
        justifyContent: 'center'
      }}>
        <ActivityIndicator size="large" color="#1C82DF" />
        <Text style={{ marginTop: 10, color: '#666' }}>Loading prescriptions...</Text>
      </View>
    );
  }

  return (
    <View style={{ flex: 1, backgroundColor: 'white' }}>
      {/* Header */}
      <View style={{
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        paddingHorizontal: 20,
        paddingVertical: 15,
        borderBottomWidth: 1,
        borderBottomColor: '#E0E0E0'
      }}>
        <Text style={{
          fontSize: 20,
          fontWeight: '700',
          color: '#333'
        }}>
          Uploaded Prescriptions
        </Text>
        <TouchableOpacity
          onPress={onClose}
          style={{
            padding: 8,
            backgroundColor: '#F0F0F0',
            borderRadius: 20
          }}
        >
          <Text style={{ fontSize: 16, color: '#666' }}>✕</Text>
        </TouchableOpacity>
      </View>

      {/* Prescription List */}
      <FlatList
        data={prescriptions}
        renderItem={renderPrescriptionItem}
        keyExtractor={(item) => item.id}
        contentContainerStyle={{ 
          padding: 20,
          flexGrow: 1
        }}
        ListEmptyComponent={EmptyState}
        refreshControl={
          <RefreshControl
            refreshing={refreshing}
            onRefresh={onRefresh}
            colors={['#1C82DF']}
          />
        }
        showsVerticalScrollIndicator={false}
      />
    </View>
  );
};

export default PrescriptionList;
