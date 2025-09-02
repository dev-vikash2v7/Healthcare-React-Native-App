import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Image,
  Alert,
  Dimensions,
} from 'react-native';

const { width } = Dimensions.get('window');

interface Prescription {
  id: string;
  name: string;
  date: string;
  type: 'prescription' | 'lab-report' | 'x-ray' | 'other';
  status: 'active' | 'completed' | 'expired';
  reminderDate: string;
  notes?: string;
  imageUrl?: string;
}

const ReminderScreen: React.FC = () => {
  const [prescriptions, setPrescriptions] = useState<Prescription[]>([
    {
      id: '1',
      name: 'Blood Pressure Medication',
      date: '2024-01-15',
      type: 'prescription',
      status: 'active',
      reminderDate: '2024-01-22',
      notes: 'Take 1 tablet daily in the morning',
      imageUrl: require('../assets/doctor.png'),
    },
    {
      id: '2',
      name: 'Diabetes Management',
      date: '2024-01-10',
      type: 'prescription',
      status: 'active',
      reminderDate: '2024-01-25',
      notes: 'Monitor blood sugar levels twice daily',
      imageUrl: require('../assets/doctor.png'),
    },
    {
      id: '3',
      name: 'Lab Report - Blood Test',
      date: '2024-01-08',
      type: 'lab-report',
      status: 'completed',
      reminderDate: '2024-01-15',
      notes: 'Results are normal, follow up in 3 months',
      imageUrl: require('../assets/doctor.png'),
    },
    {
      id: '4',
      name: 'Chest X-Ray',
      date: '2024-01-05',
      type: 'x-ray',
      status: 'completed',
      reminderDate: '2024-01-12',
      notes: 'No abnormalities detected',
      imageUrl: require('../assets/doctor.png'),
    },
  ]);

  const getTypeIcon = (type: string) => {
    switch (type) {
      case 'prescription':
        return '💊';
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

  const handlePrescriptionPress = (prescription: Prescription) => {
    Alert.alert(
      prescription.name,
      `Date: ${prescription.date}\nReminder: ${prescription.reminderDate}\n\nNotes: ${prescription.notes || 'No notes available'}`,
      [{ text: 'OK' }]
    );
  };

  const handleAddReminder = () => {
    Alert.alert('Add Reminder', 'This will open the prescription upload screen');
  };

  const PrescriptionCard: React.FC<{ prescription: Prescription }> = ({ prescription }) => (
    <TouchableOpacity
      style={styles.prescriptionCard}
      onPress={() => handlePrescriptionPress(prescription)}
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
        <Text style={styles.prescriptionName}>{prescription.name}</Text>
        <Text style={styles.prescriptionDate}>Uploaded: {prescription.date}</Text>
        <Text style={styles.reminderDate}>Reminder: {prescription.reminderDate}</Text>
        
        {prescription.notes && (
          <Text style={styles.notes} numberOfLines={2}>
            {prescription.notes}
          </Text>
        )}
      </View>

      <View style={styles.cardFooter}>
        <TouchableOpacity style={styles.viewButton}>
          <Text style={styles.viewButtonText}>View Details</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.editButton}>
          <Text style={styles.editButtonText}>Edit</Text>
        </TouchableOpacity>
      </View>
    </TouchableOpacity>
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
      <TouchableOpacity style={styles.addFirstButton} onPress={handleAddReminder}>
        <Text style={styles.addFirstButtonText}>Upload First Prescription</Text>
      </TouchableOpacity>
    </View>
  );

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>All Prescriptions</Text>
        <Text style={styles.headerSubtitle}>Manage your prescriptions records</Text>
      </View>


      <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
        {prescriptions.length > 0 ? (
          <View style={styles.prescriptionsList}>
            {prescriptions.map((prescription) => (
              <PrescriptionCard key={prescription.id} prescription={prescription} />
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
    marginBottom: 12,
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
  },
  viewButton: {
    flex: 1,
    backgroundColor: '#F1F5F9',
    paddingVertical: 10,
    paddingHorizontal: 16,
    borderRadius: 8,
    alignItems: 'center',
  },
  viewButtonText: {
    color: '#475569',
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
});

export default ReminderScreen;
