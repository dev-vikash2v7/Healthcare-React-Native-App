import React, { useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  SafeAreaView,
  ScrollView,
  Image,
} from 'react-native';
import Header from '../components/Header';


interface NavigationItemProps {
  title: string;
  iconUri: any;
  onPress?: () => void;
}

const NavigationItem: React.FC<NavigationItemProps> = ({ title, iconUri, onPress }) => (
  <TouchableOpacity onPress={onPress} style={styles.navigationItem}>
      <Text style={styles.navigationText}>{title}</Text>

    <View style={styles.navigationIconContainer}>
      <Image
        source={iconUri}
        style={styles.navigationIcon}
        resizeMode="contain"
      />
    </View>
  </TouchableOpacity>
);

 const NavigationGrid: React.FC<{navigation : any}> = ({navigation}) => {
  return (
    <View style={styles.navigationGrid}>
  
      <View style={styles.navigationRow}>
        <NavigationItem
          title="Questions"
          iconUri={require("../assets/question.png")}
        />
        <NavigationItem
          title="Reminders"
          iconUri={require("../assets/remainder.png")}
          onPress={() => navigation.navigate("Records")}
        />
      
      </View>

      <View style={styles.navigationRowBottom}>
        <NavigationItem
          title="Messages"
          iconUri={require("../assets/message.png")}
        />
        <NavigationItem
          title="Calendar"
          iconUri={require("../assets/calender.png")}
        />
      </View>
    </View>
  );
};


 const MedicalService: React.FC = () => {
  return (
    <View style={styles.medicalServiceContainer}>
      <View style={styles.medicalServiceRow}>
        <View style={styles.medicalServiceContent}>
          <View style={styles.medicalServiceTitleContainer}>
            <Text style={styles.medicalServiceTitle}>
              Get the Best{'\n'}Medical Service
            </Text>
          </View>
          <Text style={styles.medicalServiceDescription}>
            Rem illum facere quo corporis Quis in saepe itaque ut quos pariatur. 
          </Text>
        </View>
        <View style={styles.medicalServiceImageContainer}>
          <Image
            source={require("../assets/doctor.png")}
            style={styles.medicalServiceImage}
            resizeMode="contain"
          />
        </View>
      </View>
    </View>
  );
};



 const HealthProductsBanner: React.FC = () => {
  return (
    <View style={styles.healthProductsBanner}>
      <View style={styles.healthProductsRow}>
        <View style={styles.healthProductsContent}>
          <Text style={styles.healthProductsPercentage}>
            80 %
          </Text>
          <Text style={styles.healthProductsText}>
            On Health Products
          </Text>
          <TouchableOpacity style={styles.healthProductsButton}>
            <Text style={styles.healthProductsButtonText}>
              SHOP NOW
            </Text>
          </TouchableOpacity>
        </View>
        <View style={styles.healthProductsImageContainer}>
          <Image
            source={require("../assets/goli.png")}
            style={styles.healthProductsImage}
            resizeMode="contain"
          />
        </View>
      </View>
    </View>
  );
};


const HomeScreen: React.FC<  {navigation:any}> = ({navigation} ) => {

   


  return (
    <View style={styles.container}>
      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        {/* Header Section */}

        <Header/>

       
       <NavigationGrid navigation={navigation}/>
      
        {/* Upload Prescription Section */}
        <View style={styles.prescriptionSection}>
          <Text style={styles.prescriptionTitle}>UPLOAD PRESCRIPTION</Text>
          <Text style={styles.prescriptionDescription}>
            Upload a Prescription and Tell Us What you Need. We do the Rest. !
          </Text>
          <View style={styles.prescriptionActions}>
            <Text style={styles.discountText}>Flat 25% OFF ON MEDICINES</Text>
            <TouchableOpacity style={styles.orderButton}>
              <Text style={styles.orderButtonText}>ORDER NOW</Text>
            </TouchableOpacity>
          </View>
        </View>

        <MedicalService/>
        <HealthProductsBanner/>


      </ScrollView>

      
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFF',
  },
  content: {
    flex: 1,
  },
  // Navigation styles
  navigationItem: {
    borderWidth:1,
    borderBlockColor:'black',
    flex: 1,
    alignItems: 'center',
    display:'flex',
    flexDirection:'row',
    columnGap:4,
    marginBottom:8,
    marginRight:16,
    borderRadius:10,
    paddingHorizontal:10,
    justifyContent:'space-between',
    paddingTop:5
  },
  navigationIconContainer: {
    marginBottom: 8,
  },
  navigationIcon: {
    width: 40,
    height: 40,
  },
  navigationText: {
    fontSize: 16,
    color: '#374151',
    textAlign: 'center',
  },
  navigationGrid: {
    paddingHorizontal: 16,
    paddingVertical: 15,
  },
  navigationRow: {
    flexDirection: 'row',
    marginBottom: 8,
  },
  navigationLeft: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
  },
  navigationDivider: {
    width: 32,
    height: 32,
    marginRight: 12,
  },
  navigationLine: {
    flex: 1,
    height: 1,
    backgroundColor: '#E5E7EB',
  },
  navigationCenterIcon: {
    width: 32,
    height: 32,
    marginHorizontal: 16,
    alignSelf: 'center',
  },
  navigationRowBottom: {
    flexDirection: 'row',
    marginTop: 16,
  },
  // Medical Service styles
  medicalServiceContainer: {
    // paddingHorizontal: 16,
    // paddingVertical: 32,
    backgroundColor: '#C8F5C4',
    margin:20,
    padding:10,
    borderRadius:10,
    paddingTop:25,
    paddingLeft:20
    // padding:40
  },
  medicalServiceRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  medicalServiceContent: {
    flex: 1,
    paddingRight: 16,
  },
  medicalServiceTitleContainer: {
    marginBottom: 16,
  },
  medicalServiceTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#1F2937',
    lineHeight: 32,
  },
  medicalServiceDescription: {
    color: '#6B7280',
    fontSize: 14,
    lineHeight: 20,
    marginBottom: 24,
  },
  medicalServiceImageContainer: {
    width: 128,
  },
  medicalServiceImage: {
    width: '100%',
    height: 128,
  },
  healthProductsBanner: {
    marginHorizontal: 16,
    marginVertical: 16,
    backgroundColor: '#FEF3C7',
    borderRadius: 8,
    overflow: 'hidden',
  },
  healthProductsRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  healthProductsContent: {
    flex: 1,
    padding: 24,
  },
  healthProductsPercentage: {
    fontSize: 30,
    fontWeight: 'bold',
    color: '#EA580C',
    marginBottom: 4,
  },
  healthProductsText: {
    color: '#374151',
    fontSize: 14,
    marginBottom: 16,
  },
  healthProductsButton: {
    backgroundColor: '#F97316',
    borderRadius: 6,
    paddingHorizontal: 16,
    paddingVertical: 8,
    alignSelf: 'flex-start',
  },
  healthProductsButtonText: {
    color: '#FFFFFF',
    fontWeight: '600',
    fontSize: 14,
  },
  healthProductsImageContainer: {
    width: 128,
  },
  healthProductsImage: {
    width: '100%',
    height: 96,
  },
  menuGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    paddingHorizontal: 20,
    marginTop: 8,
  },
  menuItem: {
    width: 177,
    height: 52,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: '#6C6060',
    margin: 6.5,
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 15,
  },
  menuIconPlaceholder: {
    width: 34,
    height: 34,
    backgroundColor: '#E0E0E0',
    borderRadius: 17,
    marginRight: 15,
  },
  menuText: {
    fontFamily: 'Baloo Thambi 2',
    fontSize: 20,
    fontWeight: '500',
    color: '#6C6060',
  },
  prescriptionSection: {
    paddingHorizontal: 31,
    marginTop: 5,
    marginBottom:20
  },
  prescriptionTitle: {
    fontFamily: 'Baloo Thambi 2',
    fontSize: 20,
    fontWeight: '700',
    color: '#3A3A3A',
    marginBottom: 8,
  },
  prescriptionDescription: {
    fontFamily: 'Baloo Thambi 2',
    fontSize: 14,
    fontWeight: '700',
    color: '#3A3A3A',
    width: 335,
    marginBottom: 20,
  },
  prescriptionActions: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  discountText: {
    fontFamily: 'Baloo Thambi 2',
    fontSize: 14,
    fontWeight: '700',
    color: '#4A4A4A',
    width: 123,
  },
  orderButton: {
    width: 159,
    height: 44,
    borderRadius: 10,
    backgroundColor: '#1C82DF',
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 4,
    },
    shadowOpacity: 0.25,
    shadowRadius: 4,
    elevation: 4,
  },
  orderButtonText: {
    fontFamily: 'Baloo Thambi 2',
    fontSize: 20,
    fontWeight: '700',
    color: '#FFF',
  },
  serviceCard: {
    width: 385,
    height: 178,
    borderRadius: 15,
    backgroundColor: '#C8F5C4',
    marginHorizontal: 22,
    marginTop: 30,
    flexDirection: 'row',
    padding: 25,
  },
  serviceContent: {
    flex: 1,
    paddingRight: 20,
  },
  serviceTitle: {
    fontFamily: 'Baloo Thambi 2',
    fontSize: 20,
    fontWeight: '700',
    color: '#3A3A3A',
    marginBottom: 15,
  },
  serviceDescription: {
    fontFamily: 'Baloo Thambi 2',
    fontSize: 12,
    fontWeight: '700',
    color: '#3A3A3A',
    textAlign: 'justify',
    lineHeight: 16,
  },
  serviceImagePlaceholder: {
    width: 66,
    height: 157,
    backgroundColor: '#E0E0E0',
    borderRadius: 10,
  },
  discountCard: {
    width: 385,
    height: 178,
    borderRadius: 15,
    backgroundColor: '#D7D0FF',
    marginHorizontal: 22,
    marginTop: 16,
    position: 'relative',
  },
  discountContent: {
    padding: 26,
  },
  discountTextContainer: {
    width: 156,
    position: 'relative',
  },
  discountPercentage: {
    fontFamily: 'Baloo Thambi 2',
    fontSize: 40,
    fontWeight: '700',
    color: '#000',
    position: 'absolute',
    left: 31,
    top: 0,
  },
  discountUpto: {
    fontFamily: 'Baloo Thambi 2',
    fontSize: 20,
    fontWeight: '700',
    color: '#000',
    transform: [{rotate: '-90.741deg'}],
    position: 'absolute',
    left: 0,
    top: 18,
  },
  discountOffer: {
    fontFamily: 'Baloo Thambi 2',
    fontSize: 20,
    fontWeight: '700',
    color: '#000',
    position: 'absolute',
    left: 33,
    top: 50,
  },
  discountProducts: {
    fontFamily: 'Baloo Thambi 2',
    fontSize: 16,
    fontWeight: '700',
    color: '#000',
    position: 'absolute',
    left: 16,
    top: 82,
  },
  shopButton: {
    width: 137,
    height: 38,
    borderRadius: 10,
    backgroundColor: '#1C82DF',
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 98,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 4,
    },
    shadowOpacity: 0.25,
    shadowRadius: 4,
    elevation: 4,
  },
  shopButtonText: {
    fontFamily: 'Baloo Thambi 2',
    fontSize: 20,
    fontWeight: '700',
    color: '#FFF',
  },
  discountImagePlaceholder: {
    width: 107,
    height: 111,
    backgroundColor: '#E0E0E0',
    borderRadius: 10,
    position: 'absolute',
    right: 14,
    top: 32,
  },
  bottomSpacing: {
    height: 100,
  },
  bottomNavigation: {
    width: '100%',
    height: 57,
    backgroundColor: '#D9D9D9',
    borderTopLeftRadius: 15,
    borderTopRightRadius: 15,
    flexDirection: 'row',
    justifyContent: 'space-around',
    alignItems: 'center',
    paddingHorizontal: 30,
  },
  navItem: {
    width: 26,
    height: 26,
    justifyContent: 'center',
    alignItems: 'center',
  },
});

export default HomeScreen;
