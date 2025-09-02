import React from 'react';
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
  iconUri: string;
  onPress?: () => void;
}

const NavigationItem: React.FC<NavigationItemProps> = ({ title, iconUri, onPress }) => (
  <TouchableOpacity onPress={onPress} className="flex-1 items-center">
    <View className="mb-2">
      <Image
        source={{ uri: iconUri }}
        className="w-12 h-12"
        resizeMode="contain"
      />
    </View>
    <Text className="text-sm text-gray-700 text-center">{title}</Text>
  </TouchableOpacity>
);

export const NavigationGrid: React.FC = () => {
  return (
    <View className="px-4 py-6">
      <View className="flex-row mb-4">
        <View className="flex-1 flex-row items-center">
          <Image
            source={{
              uri: "https://api.builder.io/api/v1/image/assets/TEMP/ebf7ae90f3c570de70c6aa3f594e03b261d1fb8d?placeholderIfAbsent=true&apiKey=6e0bb11149a544a2a1b515d233ddad16",
            }}
            className="w-8 h-8 mr-3"
            resizeMode="contain"
          />
          <View className="flex-1 h-px bg-gray-200" />
        </View>
        <NavigationItem
          title="Questions"
          iconUri="https://api.builder.io/api/v1/image/assets/TEMP/c55ce8161d88625b562bdbf362a687a3af23ad50?placeholderIfAbsent=true&apiKey=6e0bb11149a544a2a1b515d233ddad16"
        />
      </View>

      <View className="flex-row">
        <NavigationItem
          title="Reminders"
          iconUri="https://api.builder.io/api/v1/image/assets/TEMP/9ddf382945f19694bdb4e20309ea2ab518f8b731?placeholderIfAbsent=true&apiKey=6e0bb11149a544a2a1b515d233ddad16"
        />
        <Image
          source={{
            uri: "https://api.builder.io/api/v1/image/assets/TEMP/4b33abecf8261c250fdf3aa80c7f5719df2f4f98?placeholderIfAbsent=true&apiKey=6e0bb11149a544a2a1b515d233ddad16",
          }}
          className="w-8 h-8 mx-4 self-center"
          resizeMode="contain"
        />
      </View>

      <View className="flex-row mt-4">
        <NavigationItem
          title="Messages"
          iconUri="https://api.builder.io/api/v1/image/assets/TEMP/5c6bbc54e4e3ab3c0b2e4ee71bea37899b2b55fc?placeholderIfAbsent=true&apiKey=6e0bb11149a544a2a1b515d233ddad16"
        />
        <NavigationItem
          title="Calendar"
          iconUri="https://api.builder.io/api/v1/image/assets/TEMP/2c31f698330f391cf2135e6b16be69e1331b4bca?placeholderIfAbsent=true&apiKey=6e0bb11149a544a2a1b515d233ddad16"
        />
      </View>
    </View>
  );
};

const HomeScreen: React.FC = () => {
  return (
    <View style={styles.container}>
      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        {/* Header Section */}

        <Header/>

       
       <NavigationGrid/>
        {/* Menu Grid */}
        {/* <View style={styles.menuGrid}>
          <TouchableOpacity style={styles.menuItem}>
            <Text style={styles.menuText}>Questions</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.menuItem}>
            <Text style={styles.menuText}>Reminders</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.menuItem}>
            <Text style={styles.menuText}>Messages</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.menuItem}>
            <Text style={styles.menuText}>Calendar</Text>
          </TouchableOpacity>
        </View> */}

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

        {/* Medical Service Card */}
        <View className="w-full h-full bg-red-500">
          <View style={styles.serviceContent}>
            <Text style={styles.serviceTitle}>Get the Best {'\n'}Medical Service</Text>
            <Text style={styles.serviceDescription}>
              Rem illum facere quo corporis Quis in saepe itaque ut quos pariatur. Qui numquam rerum hic repudiandae rerum id amet tempore nam molestias omnis qui earum voluptatem!
            </Text>
          </View>
          <View style={styles.serviceImagePlaceholder} />
        </View>

        {/* Discount Offer Card */}
        <View style={styles.discountCard}>
          <View style={styles.discountContent}>
            <View style={styles.discountTextContainer}>
              <Text style={styles.discountPercentage}>80 %</Text>
              <Text style={styles.discountUpto}>UPTO</Text>
              <Text style={styles.discountOffer}>offer</Text>
              <Text style={styles.discountProducts}>On Health Products</Text>
            </View>
            <TouchableOpacity style={styles.shopButton}>
              <Text style={styles.shopButtonText}>SHOP NOW</Text>
            </TouchableOpacity>
          </View>
          <View style={styles.discountImagePlaceholder} />
        </View>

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
    marginTop: 40,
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
