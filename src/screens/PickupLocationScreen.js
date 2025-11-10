import React, { useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  StatusBar,
  ScrollView,
  TextInput,
  Image,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useNavigation } from '@react-navigation/native';

const courierLocations = [
  {
    id: '1',
    name: 'Nepal Courier – Baneshwor Branch',
    distance: '1.2 Km away',
    timing: '9 AM - 6 PM',
  },
  {
    id: '2',
    name: 'Nepal Courier – Gwarko Branch',
    distance: '3.5 Km away',
    timing: '9 AM - 7 PM',
  },
  {
    id: '3',
    name: 'Nepal Courier – Chabahil Branch',
    distance: '4.1 Km away',
    timing: '8 AM - 5 PM',
  },
];

export const PickupLocationScreen = () => {
  const navigation = useNavigation();
  const [selectedLocation, setSelectedLocation] = useState(courierLocations[0].id);
  const [searchText, setSearchText] = useState('');

  const handleConfirm = () => {
    navigation.goBack();
  };

  const filteredLocations = courierLocations.filter((location) =>
    location.name.toLowerCase().includes(searchText.toLowerCase()),
  );

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle='light-content' backgroundColor='#040b18' />
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backButton}>
          <Text style={styles.backIcon}>←</Text>
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Kalki E-Book</Text>
        <View style={{ width: 36 }} />
      </View>

      <View style={styles.searchSection}>
        <TextInput
          style={styles.searchInput}
          value={searchText}
          onChangeText={setSearchText}
          placeholder='Search courier offices by area or city'
          placeholderTextColor='#6B7280'
        />
      </View>

      <ScrollView
        style={styles.content}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingBottom: 120 }}
      >
        <TouchableOpacity activeOpacity={0.8} style={styles.pickupInfo}>
          <Text style={styles.pickupIcon}>🌐</Text>
          <Text style={styles.pickupText}>Select Your Pickup Location</Text>
        </TouchableOpacity>

        <Image
          source={{
            uri: 'https://static-maps.yandex.ru/1.x/?lang=en_US&ll=85.333,27.717&z=13&size=600,300&l=map&pt=85.342,27.700,pmblm~85.336,27.705,pmblm',
          }}
          style={styles.mapImage}
        />

        <View style={styles.locationList}>
          {filteredLocations.map((location) => {
            const isActive = location.id === selectedLocation;
            return (
              <TouchableOpacity
                key={location.id}
                style={[styles.locationCard, isActive && styles.locationCardActive]}
                onPress={() => setSelectedLocation(location.id)}
                activeOpacity={0.85}
              >
                <View style={styles.locationIconWrapper}>
                  <Text style={styles.locationIcon}>📍</Text>
                </View>
                <View style={styles.locationContent}>
                  <Text style={styles.locationTitle}>{location.name}</Text>
                  <Text style={styles.locationMeta}>
                    {location.distance}  /  {location.timing}
                  </Text>
                </View>
              </TouchableOpacity>
            );
          })}
        </View>
      </ScrollView>

      <View style={styles.bottomBar}>
        <TouchableOpacity style={styles.confirmButton} onPress={handleConfirm}>
          <Text style={styles.confirmButtonText}>Confirm Pickup Location</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#040b18',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    paddingVertical: 16,
  },
  backButton: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: '#0c1529',
    alignItems: 'center',
    justifyContent: 'center',
  },
  backIcon: {
    color: '#FFFFFF',
    fontSize: 18,
  },
  headerTitle: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '600',
  },
  searchSection: {
    paddingHorizontal: 20,
    paddingBottom: 16,
  },
  searchInput: {
    backgroundColor: '#0c1529',
    borderRadius: 16,
    paddingHorizontal: 16,
    paddingVertical: 12,
    color: '#FFFFFF',
    fontSize: 14,
  },
  content: {
    flex: 1,
    paddingHorizontal: 20,
  },
  pickupInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 16,
  },
  pickupIcon: {
    fontSize: 20,
    marginRight: 12,
    color: '#3B82F6',
  },
  pickupText: {
    color: '#3B82F6',
    fontSize: 15,
    fontWeight: '600',
  },
  mapImage: {
    width: '100%',
    height: 180,
    borderRadius: 16,
    marginBottom: 20,
  },
  locationList: {
    gap: 12,
  },
  locationCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#0c1529',
    borderRadius: 20,
    paddingHorizontal: 16,
    paddingVertical: 18,
  },
  locationCardActive: {
    borderWidth: 1,
    borderColor: '#3B82F6',
  },
  locationIconWrapper: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#1E293B',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 16,
  },
  locationIcon: {
    color: '#3B82F6',
    fontSize: 18,
  },
  locationContent: {
    flex: 1,
  },
  locationTitle: {
    color: '#FFFFFF',
    fontSize: 15,
    fontWeight: '600',
    marginBottom: 6,
  },
  locationMeta: {
    color: '#94A3B8',
    fontSize: 13,
  },
  bottomBar: {
    position: 'absolute',
    left: 0,
    right: 0,
    bottom: 0,
    paddingHorizontal: 24,
    paddingVertical: 20,
    backgroundColor: '#040b18',
    borderTopWidth: StyleSheet.hairlineWidth,
    borderTopColor: '#1F2937',
  },
  confirmButton: {
    backgroundColor: '#3B82F6',
    borderRadius: 24,
    paddingVertical: 16,
    alignItems: 'center',
  },
  confirmButtonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '600',
  },
});


