import React, { useState, useEffect, useCallback } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Image,
  Alert,
  Dimensions,
  ActivityIndicator,
  RefreshControl,
} from 'react-native';
import PrescriptionStorage from '../services/prescriptionStorage';
import prescriptionStorage from '../services/prescriptionStorage';
import { useFocusEffect } from '@react-navigation/native';

interface Prescription {
  _id: string;
  userId: string;
  name: string;
  type: 'prescription' | 'lab-report' | 'x-ray' | 'medicine' | 'other';
  status: 'active' | 'completed' | 'expired';
  notes?: string;
  url: string;
  uploadDate: string;
  takingTime: string;
    startingDate: string;
    takingDays: number;
  bytes: number;
}

const ReminderScreen: React.FC = () => {
  const [prescriptions, setPrescriptions] = useState<Prescription[]>([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);

 
  useFocusEffect(
    useCallback(() => {
      loadPrescriptions();
    }, [])
  );

  const loadPrescriptions = async () => {
    try {
      setLoading(true);
      const data = await PrescriptionStorage.getAllPrescriptions();

      if(!data) {
        Alert.alert('Error', 'Failed to load prescriptions');
        return;
      } ;
      console.log('Fetched prescriptions:', data);
      setPrescriptions(data);

    } catch (error) {
      console.error('Error loading prescriptions:', error);
      Alert.alert('Error', 'Failed to load prescriptions');
    } finally {
      setLoading(false);
    }
  };

  const handleRefresh = async () => {
    setRefreshing(true);
    await loadPrescriptions();
    setRefreshing(false);
  };

  const getTypeIcon = (type: string) => {
    switch (type) {
      case 'medicine':
        return '💊';
      case 'prescription':
        return '📄';
      case 'lab-report':
        return '🩸';
      case 'x-ray':
        return '📷';
      default:
        return '📄';
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'active':
        return '#10B981';
      case 'completed':
        return '#3B82F6';
      case 'expired':
        return '#EF4444';
      default:
        return '#6B7280';
    }
  };

  const getStatusText = (status: string) => {
    switch (status) {
      case 'active':
        return 'Active';
      case 'completed':
        return 'Completed';
      case 'expired':
        return 'Expired';
      default:
        return 'Unknown';
    }
  };

 const handleDelete = (prescription : Prescription) => {
    Alert.alert(
      'Delete Prescription',
      `Are you sure you want to delete "${prescription.name}"?`,
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Delete',
          style: 'destructive',
          onPress: async () => {
            try {
              await prescriptionStorage.deletePrescription(prescription._id);
              loadPrescriptions();
            } catch (error) {
              Alert.alert('Error', 'Failed to delete prescription');
            }
          }
        }
      ]
    );
  };



  const PrescriptionCard: React.FC<{ prescription: Prescription }> = ({ prescription }) => (
    <View
      style={styles.prescriptionCard}
    >
       


      <View style={styles.cardHeader}>
        <View style={styles.typeContainer}>
          <Text style={styles.typeIcon}>{getTypeIcon(prescription.type)}</Text>
          <Text style={styles.typeText}>

            {prescription.type.charAt(0).toUpperCase() + prescription.type.slice(1).replace('-', ' ')}
          </Text>
        </View>
        <View style={[styles.statusBadge, { backgroundColor: getStatusColor(prescription.status) }]}>
          <Text style={styles.statusText}>{getStatusText(prescription.status)}</Text>
        </View>
      </View>

      <View style={styles.cardContent}>

        <Image
          source={{ uri: prescription.url }}
          style={{ width: '100%', height: 200, borderRadius: 12, marginBottom: 12 }}
          resizeMode="contain"
        />

<View style={{
  flexDirection:'row',
  justifyContent:'space-between',
  marginBottom:5
}}>
  <View>
        <Text style={styles.prescriptionName}>{prescription.name}</Text>

        <Text style={styles.notes} numberOfLines={2}>{prescription.notes}</Text>

        

        <Text style={styles.prescriptionDate}>Uploaded At: {prescriptionStorage.formatUploadDate(prescription.uploadDate)}</Text>

 <View style={{ flex: 1 }}>
         
          <Text style={{
            fontSize: 12,
            color: '#666',
            marginBottom: 2
          }}>
            {prescriptionStorage.formatFileSize(prescription.bytes)}
          </Text>
          <Text style={{
            fontSize: 12,
            color: '#999'
          }}>
          Uploaded On : {prescriptionStorage.formatUploadDate(prescription.uploadDate)}
          </Text>
        </View>

        </View>


   {prescription.type === 'medicine' && (
     <View style={{
     
     }}>
           <Text style={styles.reminderDate}>Start Date: { prescriptionStorage.formatUploadDate(prescription.startingDate)}</Text>
           <Text style={styles.reminderDate}>Taking Days: {  prescription.takingDays}</Text>
           <Text style={styles.reminderDate}>Taking Time: {  prescription.takingTime}</Text>
           </View>
   )}
      </View>

      <View style={styles.cardFooter}>

        <TouchableOpacity style={styles.editButton}>
          <Text style={styles.editButtonText}>Edit</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.deleteButton} onPress={() => handleDelete(prescription)}>
          <Text style={styles.deleteButtonText}>Delete</Text>
        </TouchableOpacity>


      </View>

      </View>
    </View>
  );

  const EmptyState: React.FC = () => (
    <View style={styles.emptyState}>
      <View style={styles.emptyIcon}>
        <Text style={styles.emptyIconText}>📋</Text>
      </View>
      <Text style={styles.emptyTitle}>No Prescriptions Yet</Text>
      <Text style={styles.emptySubtitle}>
        Upload your first prescription to start managing your health reminders
      </Text>
      
    </View>
  );

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>All Prescriptions</Text>
        <Text style={styles.headerSubtitle}>Manage your prescriptions records</Text>
      </View>


      <ScrollView 
        style={styles.scrollView} 
        showsVerticalScrollIndicator={false}
        refreshControl={
          <RefreshControl refreshing={refreshing} onRefresh={handleRefresh} />
        }
      >
        {loading ? (
          <View style={styles.loadingContainer}>
            <ActivityIndicator size="large" color="#3B82F6" />
            <Text style={styles.loadingText}>Loading prescriptions...</Text>
          </View>

        ) : prescriptions.length > 0 ? 
        (
          <View style={styles.prescriptionsList}>
            {prescriptions.map((prescription) => (
              <PrescriptionCard key={prescription._id} prescription={prescription} />
            ))}
          </View>
        ) : (
          <EmptyState />
        )}
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F8FAFC',
  },
  header: {
    backgroundColor: '#FFFFFF',
    paddingHorizontal: 20,
    paddingTop: 20,
    paddingBottom: 20,
    borderBottomWidth: 1,
    borderBottomColor: '#E2E8F0',
  },
  headerTitle: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#1E293B',
    marginBottom: 8,
  },
  headerSubtitle: {
    fontSize: 16,
    color: '#64748B',
    lineHeight: 22,
  },
  statsContainer: {
    flexDirection: 'row',
    paddingHorizontal: 20,
    paddingVertical: 20,
    gap: 12,
  },
  statCard: {
    flex: 1,
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 20,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 3,
  },
  statNumber: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#3B82F6',
    marginBottom: 8,
  },
  statLabel: {
    fontSize: 14,
    color: '#64748B',
    fontWeight: '500',
  },
  addButton: {
    backgroundColor: '#3B82F6',
    marginHorizontal: 20,
    marginBottom: 20,
    borderRadius: 12,
    paddingVertical: 16,
    alignItems: 'center',
    shadowColor: '#3B82F6',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 4,
  },
  addButtonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '600',
  },
  scrollView: {
    flex: 1,
  },
  prescriptionsList: {
    paddingHorizontal: 20,
    paddingBottom: 20,
  },
  prescriptionCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    marginBottom: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 3,
    overflow: 'hidden',
  },
  cardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#F1F5F9',
  },
  typeContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  typeIcon: {
    fontSize: 20,
    marginRight: 8,
  },
  typeText: {
    fontSize: 14,
    color: '#64748B',
    fontWeight: '500',
    textTransform: 'capitalize',
  },
  statusBadge: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 20,
  },
  statusText: {
    color: '#FFFFFF',
    fontSize: 12,
    fontWeight: '600',
  },
  cardContent: {
    padding: 16,
    paddingTop:5
  },
  prescriptionName: {
    fontSize: 18,
    fontWeight: '600',
    color: '#1E293B',
    marginBottom: 8,
  },
  prescriptionDate: {
    fontSize: 14,
    color: '#64748B',
    marginBottom: 4,
  },
  reminderDate: {
    fontSize: 14,
    color: '#3B82F6',
    fontWeight: '500',
    marginBottom: 2,
  },
  notes: {
    fontSize: 14,
    color: '#475569',
    lineHeight: 20,
    fontStyle: 'italic',
  },
  cardFooter: {
    flexDirection: 'row',
    padding: 16,
    paddingTop: 0,
    gap: 12,
    marginTop:10
  },
  deleteButton: {
    flex: 1,
    backgroundColor: '#6c1301ff',
    paddingVertical: 10,
    paddingHorizontal: 16,
    borderRadius: 8,
    alignItems: 'center',
  },
  deleteButtonText: {
    color: '#ffffffff',
    fontSize: 14,
    fontWeight: '500',
  },
  editButton: {
    flex: 1,
    backgroundColor: '#3B82F6',
    paddingVertical: 10,
    paddingHorizontal: 16,
    borderRadius: 8,
    alignItems: 'center',
  },
  editButtonText: {
    color: '#FFFFFF',
    fontSize: 14,
    fontWeight: '500',
  },
  emptyState: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 40,
    paddingVertical: 60,
  },
  emptyIcon: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: '#F1F5F9',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 24,
  },
  emptyIconText: {
    fontSize: 40,
  },
  emptyTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#1E293B',
    marginBottom: 12,
    textAlign: 'center',
  },
  emptySubtitle: {
    fontSize: 16,
    color: '#64748B',
    textAlign: 'center',
    lineHeight: 24,
    marginBottom: 32,
  },
  addFirstButton: {
    backgroundColor: '#3B82F6',
    paddingVertical: 16,
    paddingHorizontal: 32,
    borderRadius: 12,
  },
  addFirstButtonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '600',
  },
  loadingContainer: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 60,
  },
  loadingText: {
    fontSize: 16,
    color: '#64748B',
    marginTop: 16,
  },
});

export default ReminderScreen;
